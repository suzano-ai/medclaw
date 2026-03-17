/**
 * MedClaw Framework Core
 * Extends OpenClaw with domain-specific capabilities
 */
import { AgentConfig, SessionState, Message, TemplateConfig } from '@medclaw/types';
export declare class ClawFramework {
    private config;
    private sessions;
    private storage;
    constructor(config: AgentConfig, storageDir?: string);
    /**
     * Create a new session
     */
    createSession(sessionId: string): SessionState;
    /**
     * Add message to session
     */
    addMessage(sessionId: string, role: 'user' | 'assistant' | 'system', content: string): Message;
    /**
     * Get session
     */
    getSession(sessionId: string): SessionState | undefined;
    /**
     * Get agent config
     */
    getConfig(): AgentConfig;
    /**
     * Process user message (stub for OpenClaw integration)
     */
    processMessage(sessionId: string, userMessage: string): Promise<string>;
}
/**
 * Template-based agent factory
 */
export declare class TemplateFactory {
    static createFromTemplate(template: TemplateConfig): ClawFramework;
}
export * from '@medclaw/types';
export { FileStorage } from '@medclaw/utils';
