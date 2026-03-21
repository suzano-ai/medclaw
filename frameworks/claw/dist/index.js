/**
 * MedClaw Framework Core
 * Extends OpenClaw with domain-specific capabilities
 */
import { FileStorage } from '@medclaw/utils';
import { OpenClawAdapter } from '@medclaw/gateway';
export class ClawFramework {
    constructor(config, storageDir, gateway) {
        this.sessions = new Map();
        this.config = config;
        this.storage = new FileStorage(storageDir || './data');
        this.gateway = gateway ?? new OpenClawAdapter();
        this.storage.saveAgent(config.id, config);
        console.log(`[MedClaw] Initialized agent: ${config.name}`);
    }
    createSession(sessionId) {
        const existing = this.storage.loadSession(sessionId);
        if (existing) {
            this.sessions.set(sessionId, existing);
            return existing;
        }
        const session = {
            id: sessionId,
            agentId: this.config.id,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            messages: [],
            metadata: {
                agentName: this.config.name,
                gatewayEnabled: this.gateway.isEnabled(),
            },
        };
        this.sessions.set(sessionId, session);
        this.storage.saveSession(sessionId, session);
        return session;
    }
    addMessage(sessionId, role, content) {
        const session = this.getOrLoadSession(sessionId);
        if (!session)
            throw new Error(`Session ${sessionId} not found`);
        const message = {
            id: `msg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
            role,
            content,
            timestamp: new Date().toISOString(),
        };
        session.messages.push(message);
        session.updatedAt = message.timestamp;
        this.sessions.set(sessionId, session);
        this.storage.saveSession(sessionId, session);
        return message;
    }
    getSession(sessionId) {
        return this.getOrLoadSession(sessionId);
    }
    listSessions() {
        return this.storage.listSessions(this.config.id);
    }
    getConfig() {
        return this.config;
    }
    getGateway() {
        return this.gateway;
    }
    getOrLoadSession(sessionId) {
        const inMemory = this.sessions.get(sessionId);
        if (inMemory)
            return inMemory;
        const persisted = this.storage.loadSession(sessionId) ?? undefined;
        if (persisted) {
            this.sessions.set(sessionId, persisted);
        }
        return persisted;
    }
    async processMessage(sessionId, userMessage) {
        const session = this.getOrLoadSession(sessionId) ?? this.createSession(sessionId);
        this.addMessage(sessionId, 'user', userMessage);
        const result = await this.gateway.run(this.config, session.messages);
        const response = result.response || `[${this.config.domain}] No response returned by gateway.`;
        this.addMessage(sessionId, 'assistant', response);
        return response;
    }
}
export class TemplateFactory {
    static createFromTemplate(template, storageDir) {
        return new ClawFramework(template.agentConfig, storageDir);
    }
}
export * from '@medclaw/types';
export { FileStorage } from '@medclaw/utils';
export { OpenClawAdapter } from '@medclaw/gateway';
