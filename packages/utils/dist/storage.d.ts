/**
 * File-based storage for agents and sessions
 */
import { AgentConfig, Message, SessionState, SessionSummary } from '@medclaw/types';
export interface StorageConfig {
    dataDir: string;
    agentsDir: string;
    sessionsDir: string;
}
export declare class FileStorage {
    private config;
    constructor(baseDir?: string);
    private init;
    private getAgentPath;
    private getSessionPath;
    saveAgent(agentId: string, config: AgentConfig): void;
    loadAgent(agentId: string): AgentConfig | null;
    listAgents(): string[];
    saveSession(sessionId: string, session: SessionState): void;
    loadSession(sessionId: string): SessionState | null;
    appendToSession(sessionId: string, message: Message): void;
    listSessions(agentId?: string): string[];
    listSessionSummaries(agentId?: string): SessionSummary[];
    private summarizeSession;
    private serializeSession;
}
