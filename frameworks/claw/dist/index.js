/**
 * MedClaw Framework Core
 * Extends OpenClaw with domain-specific capabilities
 */
import { FileStorage } from '@medclaw/utils';
export class ClawFramework {
    constructor(config, storageDir) {
        this.sessions = new Map();
        this.config = config;
        this.storage = new FileStorage(storageDir || './data');
        console.log(`[MedClaw] Initialized agent: ${config.name}`);
    }
    /**
     * Create a new session
     */
    createSession(sessionId) {
        const session = {
            id: sessionId,
            agentId: this.config.id,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            messages: [],
        };
        this.sessions.set(sessionId, session);
        this.storage.saveSession(sessionId, session);
        return session;
    }
    /**
     * Add message to session
     */
    addMessage(sessionId, role, content) {
        const session = this.sessions.get(sessionId);
        if (!session)
            throw new Error(`Session ${sessionId} not found`);
        const message = {
            id: `msg_${Date.now()}`,
            role,
            content,
            timestamp: new Date().toISOString(),
        };
        session.messages.push(message);
        session.updatedAt = new Date().toISOString();
        // Persist to storage
        this.storage.appendToSession(sessionId, message);
        return message;
    }
    /**
     * Get session
     */
    getSession(sessionId) {
        return this.sessions.get(sessionId);
    }
    /**
     * Get agent config
     */
    getConfig() {
        return this.config;
    }
    /**
     * Process user message (stub for OpenClaw integration)
     */
    async processMessage(sessionId, userMessage) {
        this.addMessage(sessionId, 'user', userMessage);
        // TODO: Connect to OpenClaw gateway
        // TODO: Invoke LLM
        // TODO: Return response
        const response = `[${this.config.domain}] Processing: ${userMessage.substring(0, 50)}...`;
        this.addMessage(sessionId, 'assistant', response);
        return response;
    }
}
/**
 * Template-based agent factory
 */
export class TemplateFactory {
    static createFromTemplate(template) {
        return new ClawFramework(template.agentConfig);
    }
}
export * from '@medclaw/types';
export { FileStorage } from '@medclaw/utils';
