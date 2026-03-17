/**
 * MedClaw Framework Core
 * Extends OpenClaw with domain-specific capabilities
 */

import { AgentConfig, SessionState, Message, TemplateConfig } from '@medclaw/types';
import { FileStorage } from '@medclaw/utils';

export class ClawFramework {
  private config: AgentConfig;
  private sessions: Map<string, SessionState> = new Map();
  private storage: FileStorage;

  constructor(config: AgentConfig, storageDir?: string) {
    this.config = config;
    this.storage = new FileStorage(storageDir || './data');
    console.log(`[MedClaw] Initialized agent: ${config.name}`);
  }

  /**
   * Create a new session
   */
  createSession(sessionId: string): SessionState {
    const session: SessionState = {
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
  addMessage(
    sessionId: string,
    role: 'user' | 'assistant' | 'system',
    content: string
  ): Message {
    const session = this.sessions.get(sessionId);
    if (!session) throw new Error(`Session ${sessionId} not found`);

    const message: Message = {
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
  getSession(sessionId: string): SessionState | undefined {
    return this.sessions.get(sessionId);
  }

  /**
   * Get agent config
   */
  getConfig(): AgentConfig {
    return this.config;
  }

  /**
   * Process user message (stub for OpenClaw integration)
   */
  async processMessage(sessionId: string, userMessage: string): Promise<string> {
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
  static createFromTemplate(template: TemplateConfig): ClawFramework {
    return new ClawFramework(template.agentConfig);
  }
}

export * from '@medclaw/types';
export { FileStorage } from '@medclaw/utils';
