/**
 * File-based storage for agents and sessions
 */

import * as fs from 'fs';
import * as path from 'path';
import { AgentConfig, Message, SessionState } from '@medclaw/types';

export interface StorageConfig {
  dataDir: string;
  agentsDir: string;
  sessionsDir: string;
}

type SessionRecord =
  | { type: 'session.meta'; sessionId: string; agentId: string; createdAt: string; updatedAt: string; metadata?: Record<string, any> }
  | { type: 'message'; sessionId: string; message: Message };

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
    const lines: string[] = [];

    const meta: SessionRecord = {
      type: 'session.meta',
      sessionId,
      agentId: session.agentId,
      createdAt: session.createdAt,
      updatedAt: session.updatedAt,
      metadata: session.metadata,
    };
    lines.push(JSON.stringify(meta));

    for (const message of session.messages) {
      const record: SessionRecord = { type: 'message', sessionId, message };
      lines.push(JSON.stringify(record));
    }

    fs.writeFileSync(filePath, `${lines.join('\n')}\n`);
  }

  loadSession(sessionId: string): SessionState | null {
    const filePath = this.getSessionPath(sessionId);
    if (!fs.existsSync(filePath)) return null;

    const lines = fs.readFileSync(filePath, 'utf-8').split('\n').map((line) => line.trim()).filter(Boolean);
    if (lines.length === 0) return null;

    let meta: Extract<SessionRecord, { type: 'session.meta' }> | null = null;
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

    const existingLines = fs.readFileSync(filePath, 'utf-8').split('\n').map((line) => line.trim()).filter(Boolean);
    const meta = JSON.parse(existingLines[0]) as Extract<SessionRecord, { type: 'session.meta' }>;
    meta.updatedAt = message.timestamp;
    existingLines[0] = JSON.stringify(meta);
    existingLines.push(JSON.stringify({ type: 'message', sessionId, message } satisfies SessionRecord));
    fs.writeFileSync(filePath, `${existingLines.join('\n')}\n`);
  }

  listSessions(agentId?: string): string[] {
    if (!fs.existsSync(this.config.sessionsDir)) return [];

    const sessionIds = fs.readdirSync(this.config.sessionsDir).filter((f) => f.endsWith('.jsonl')).map((f) => f.replace('.jsonl', ''));

    if (!agentId) return sessionIds;

    return sessionIds.filter((sessionId) => this.loadSession(sessionId)?.agentId === agentId);
  }
}
