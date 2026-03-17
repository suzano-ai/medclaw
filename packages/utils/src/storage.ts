/**
 * File-based storage for agents and sessions
 */

import * as fs from 'fs';
import * as path from 'path';
import { AgentConfig, SessionState } from '@medclaw/types';

export interface StorageConfig {
  dataDir: string;
  agentsDir: string;
  sessionsDir: string;
}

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

  /**
   * Save agent config
   */
  saveAgent(agentId: string, config: AgentConfig): void {
    const filePath = path.join(this.config.agentsDir, `${agentId}.json`);
    fs.writeFileSync(filePath, JSON.stringify(config, null, 2));
  }

  /**
   * Load agent config
   */
  loadAgent(agentId: string): AgentConfig | null {
    const filePath = path.join(this.config.agentsDir, `${agentId}.json`);
    if (!fs.existsSync(filePath)) return null;
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
  }

  /**
   * List all agents
   */
  listAgents(): string[] {
    const dir = this.config.agentsDir;
    if (!fs.existsSync(dir)) return [];
    return fs
      .readdirSync(dir)
      .filter((f) => f.endsWith('.json'))
      .map((f) => f.replace('.json', ''));
  }

  /**
   * Save session (append-only JSONL)
   */
  saveSession(sessionId: string, session: SessionState): void {
    const filePath = path.join(this.config.sessionsDir, `${sessionId}.jsonl`);
    // For now, just write the whole session as JSON
    // TODO: Implement append-only JSONL format
    fs.writeFileSync(filePath, JSON.stringify(session) + '\n');
  }

  /**
   * Load session
   */
  loadSession(sessionId: string): SessionState | null {
    const filePath = path.join(this.config.sessionsDir, `${sessionId}.jsonl`);
    if (!fs.existsSync(filePath)) return null;
    const data = fs.readFileSync(filePath, 'utf-8').trim();
    return JSON.parse(data);
  }

  /**
   * Append message to session
   */
  appendToSession(sessionId: string, message: any): void {
    const filePath = path.join(this.config.sessionsDir, `${sessionId}.jsonl`);
    fs.appendFileSync(filePath, JSON.stringify(message) + '\n');
  }

  /**
   * List all sessions for an agent
   */
  listSessions(agentId: string): string[] {
    const dir = this.config.sessionsDir;
    if (!fs.existsSync(dir)) return [];
    // For now, return all sessions
    // TODO: Filter by agentId metadata
    return fs
      .readdirSync(dir)
      .filter((f) => f.endsWith('.jsonl'))
      .map((f) => f.replace('.jsonl', ''));
  }
}
