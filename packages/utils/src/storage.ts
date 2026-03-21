/**
 * File-based storage for agents and sessions
 */

import * as fs from 'fs';
import * as path from 'path';
import { AgentConfig, Message, SessionState, SessionSummary } from '@medclaw/types';

export interface StorageConfig {
  dataDir: string;
  agentsDir: string;
  sessionsDir: string;
}

type SessionMetaRecord = {
  type: 'session.meta';
  sessionId: string;
  agentId: string;
  createdAt: string;
  updatedAt: string;
  metadata?: Record<string, any>;
};

type SessionMessageRecord = {
  type: 'message';
  sessionId: string;
  message: Message;
};

type SessionRecord = SessionMetaRecord | SessionMessageRecord;

export class FileStorage {
  private config: StorageConfig;

  constructor(baseDir: string = './data') {
    this.config = {
      dataDir: baseDir,
      agentsDir: path.join(baseDir, 'agents'),
      sessionsDir: path.join(baseDir, 'sessions'),
    };
    this.init();
  }

  private init(): void {
    for (const dir of Object.values(this.config)) {
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
    }
  }

  private getAgentPath(agentId: string): string {
    return path.join(this.config.agentsDir, `${agentId}.json`);
  }

  private getSessionPath(sessionId: string): string {
    return path.join(this.config.sessionsDir, `${sessionId}.jsonl`);
  }

  saveAgent(agentId: string, config: AgentConfig): void {
    fs.writeFileSync(this.getAgentPath(agentId), JSON.stringify(config, null, 2));
  }

  loadAgent(agentId: string): AgentConfig | null {
    const filePath = this.getAgentPath(agentId);
    if (!fs.existsSync(filePath)) return null;
    return JSON.parse(fs.readFileSync(filePath, 'utf-8')) as AgentConfig;
  }

  listAgents(): string[] {
    if (!fs.existsSync(this.config.agentsDir)) return [];
    return fs.readdirSync(this.config.agentsDir).filter((f) => f.endsWith('.json')).map((f) => f.replace('.json', ''));
  }

  saveSession(sessionId: string, session: SessionState): void {
    const filePath = this.getSessionPath(sessionId);
    const lines = this.serializeSession(sessionId, session);
    fs.writeFileSync(filePath, `${lines.join('\n')}\n`);
  }

  loadSession(sessionId: string): SessionState | null {
    const filePath = this.getSessionPath(sessionId);
    if (!fs.existsSync(filePath)) return null;

    const lines = fs.readFileSync(filePath, 'utf-8').split('\n').map((line) => line.trim()).filter(Boolean);
    if (lines.length === 0) return null;

    let meta: SessionMetaRecord | null = null;
    const messages: Message[] = [];

    for (const line of lines) {
      const record = JSON.parse(line) as SessionRecord | SessionState | Message;

      if ('type' in record) {
        if (record.type === 'session.meta') {
          meta = record;
        } else if (record.type === 'message') {
          messages.push(record.message);
        }
        continue;
      }

      if ('messages' in record) {
        return record as SessionState;
      }

      if ('role' in record && 'content' in record) {
        messages.push(record as Message);
      }
    }

    if (!meta) {
      return null;
    }

    return {
      id: sessionId,
      agentId: meta.agentId,
      createdAt: meta.createdAt,
      updatedAt: messages.length > 0 ? messages[messages.length - 1].timestamp : meta.updatedAt,
      messages,
      metadata: meta.metadata,
    };
  }

  appendToSession(sessionId: string, message: Message): void {
    const filePath = this.getSessionPath(sessionId);
    const session = this.loadSession(sessionId);

    if (!session) {
      throw new Error(`Session ${sessionId} not found`);
    }

    session.messages.push(message);
    session.updatedAt = message.timestamp;
    this.saveSession(sessionId, session);

    if (!fs.existsSync(filePath)) {
      throw new Error(`Failed to persist session ${sessionId}`);
    }
  }

  listSessions(agentId?: string): string[] {
    return this.listSessionSummaries(agentId).map((session) => session.id);
  }

  listSessionSummaries(agentId?: string): SessionSummary[] {
    if (!fs.existsSync(this.config.sessionsDir)) return [];

    const sessionIds = fs.readdirSync(this.config.sessionsDir)
      .filter((f) => f.endsWith('.jsonl'))
      .map((f) => f.replace('.jsonl', ''));

    const summaries = sessionIds
      .map((sessionId) => this.summarizeSession(sessionId))
      .filter((summary): summary is SessionSummary => Boolean(summary));

    return summaries
      .filter((summary) => !agentId || summary.agentId === agentId)
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  }

  private summarizeSession(sessionId: string): SessionSummary | null {
    const session = this.loadSession(sessionId);
    if (!session) return null;

    return {
      id: session.id,
      agentId: session.agentId,
      createdAt: session.createdAt,
      updatedAt: session.updatedAt,
      messageCount: session.messages.length,
      lastMessage: session.messages[session.messages.length - 1],
      metadata: session.metadata,
    };
  }

  private serializeSession(sessionId: string, session: SessionState): string[] {
    const meta: SessionMetaRecord = {
      type: 'session.meta',
      sessionId,
      agentId: session.agentId,
      createdAt: session.createdAt,
      updatedAt: session.updatedAt,
      metadata: session.metadata,
    };

    const messageRecords = session.messages.map((message) => JSON.stringify({
      type: 'message',
      sessionId,
      message,
    } satisfies SessionMessageRecord));

    return [JSON.stringify(meta), ...messageRecords];
  }
}
