/**
 * File-based storage for agents and sessions
 */
import { AgentConfig, SessionState } from '@medclaw/types';
export interface StorageConfig {
    dataDir: string;
    agentsDir: string;
    sessionsDir: string;
}
export declare class FileStorage {
    private config;
    constructor(baseDir?: string);
    private init;
    /**
     * Save agent config
     */
    saveAgent(agentId: string, config: AgentConfig): void;
    /**
     * Load agent config
     */
    loadAgent(agentId: string): AgentConfig | null;
    /**
     * List all agents
     */
    listAgents(): string[];
    /**
     * Save session (append-only JSONL)
     */
    saveSession(sessionId: string, session: SessionState): void;
    /**
     * Load session
     */
    loadSession(sessionId: string): SessionState | null;
    /**
     * Append message to session
     */
    appendToSession(sessionId: string, message: any): void;
    /**
     * List all sessions for an agent
     */
    listSessions(agentId: string): string[];
}
