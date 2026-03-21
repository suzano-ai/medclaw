/**
 * MedClaw Framework Core
 * Extends OpenClaw with domain-specific capabilities
 */
import { AgentConfig, SessionState, Message, TemplateConfig } from '@medclaw/types';
import { OpenClawAdapter } from '@medclaw/gateway';
export declare class ClawFramework {
    private config;
    private sessions;
    private storage;
    private gateway;
    constructor(config: AgentConfig, storageDir?: string, gateway?: OpenClawAdapter);
    createSession(sessionId: string): SessionState;
    addMessage(sessionId: string, role: 'user' | 'assistant' | 'system', content: string): Message;
    getSession(sessionId: string): SessionState | undefined;
    listSessions(): string[];
    getConfig(): AgentConfig;
    getGateway(): OpenClawAdapter;
    private getOrLoadSession;
    processMessage(sessionId: string, userMessage: string): Promise<string>;
}
export declare class TemplateFactory {
    static createFromTemplate(template: TemplateConfig, storageDir?: string): ClawFramework;
}
export * from '@medclaw/types';
export { FileStorage } from '@medclaw/utils';
export { OpenClawAdapter } from '@medclaw/gateway';
