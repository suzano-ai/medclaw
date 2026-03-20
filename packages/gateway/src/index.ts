import { AgentConfig, Message } from '@medclaw/types';

export interface OpenClawGatewayConfig {
  baseUrl?: string;
  apiKey?: string;
  enabled: boolean;
  timeoutMs: number;
}

export interface GatewayRunResult {
  response: string;
  metadata: Record<string, unknown>;
}

export class OpenClawAdapter {
  readonly config: OpenClawGatewayConfig;

  constructor(config: Partial<OpenClawGatewayConfig> = {}) {
    this.config = {
      baseUrl: config.baseUrl ?? process.env.OPENCLAW_GATEWAY_URL ?? 'http://localhost:7331',
      apiKey: config.apiKey ?? process.env.OPENCLAW_GATEWAY_API_KEY,
      enabled: config.enabled ?? Boolean(process.env.OPENCLAW_GATEWAY_URL),
      timeoutMs: config.timeoutMs ?? Number(process.env.OPENCLAW_GATEWAY_TIMEOUT_MS ?? 30000),
    };
  }

  isEnabled(): boolean {
    return this.config.enabled;
  }

  async run(agent: AgentConfig, messages: Message[]): Promise<GatewayRunResult> {
    if (!this.isEnabled()) {
      return {
        response: `[${agent.domain}] OpenClaw gateway adapter ready. Configure OPENCLAW_GATEWAY_URL to enable live responses. Last user message: ${(() => { const userMessages = messages.filter((m) => m.role === 'user'); return userMessages.length > 0 ? userMessages[userMessages.length - 1].content : ''; })()}`,
        metadata: {
          provider: 'mock',
          configured: false,
        },
      };
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), this.config.timeoutMs);

    try {
      const response = await fetch(`${this.config.baseUrl}/api/medclaw/run`, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          ...(this.config.apiKey ? { authorization: `Bearer ${this.config.apiKey}` } : {}),
        },
        body: JSON.stringify({
          agent,
          messages,
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(`Gateway request failed: ${response.status} ${response.statusText}`);
      }

      const payload = (await response.json()) as { response?: string; metadata?: Record<string, unknown> };
      return {
        response: payload.response ?? '',
        metadata: payload.metadata ?? { provider: 'openclaw' },
      };
    } finally {
      clearTimeout(timeout);
    }
  }
}
