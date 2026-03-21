import { execFile } from 'child_process';
import { promisify } from 'util';
import { AgentConfig, Message } from '@medclaw/types';

const execFileAsync = promisify(execFile);

export interface OpenClawGatewayConfig {
  baseUrl?: string;
  apiKey?: string;
  enabled: boolean;
  timeoutMs: number;
  autoStart: boolean;
}

export interface GatewayStatus {
  enabled: boolean;
  configured: boolean;
  reachable: boolean;
  baseUrl: string;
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
      enabled: config.enabled ?? true,
      timeoutMs: config.timeoutMs ?? Number(process.env.OPENCLAW_GATEWAY_TIMEOUT_MS ?? 30000),
      autoStart: config.autoStart ?? (process.env.OPENCLAW_GATEWAY_AUTOSTART !== 'false'),
    };
  }

  isEnabled(): boolean {
    return this.config.enabled;
  }

  async getStatus(): Promise<GatewayStatus> {
    const reachable = await this.checkHealth();
    return {
      enabled: this.isEnabled(),
      configured: Boolean(this.config.baseUrl),
      reachable,
      baseUrl: this.config.baseUrl ?? 'http://localhost:7331',
    };
  }

  async start(): Promise<{ started: boolean; status: GatewayStatus; stdout?: string; stderr?: string }> {
    const before = await this.getStatus();
    if (before.reachable) {
      return { started: false, status: before };
    }

    const { stdout, stderr } = await execFileAsync('openclaw', ['gateway', 'start']);
    const status = await this.waitForHealthy();
    return {
      started: true,
      status,
      stdout: stdout?.trim(),
      stderr: stderr?.trim(),
    };
  }

  async run(agent: AgentConfig, messages: Message[]): Promise<GatewayRunResult> {
    if (!this.isEnabled()) {
      return this.mockResponse(agent, messages, 'disabled');
    }

    let reachable = await this.checkHealth();
    if (!reachable && this.config.autoStart) {
      try {
        await this.start();
        reachable = true;
      } catch {
        reachable = false;
      }
    }

    if (!reachable) {
      return this.mockResponse(agent, messages, 'unreachable');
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
    } catch (error) {
      return this.mockResponse(agent, messages, error instanceof Error ? error.message : 'gateway-error');
    } finally {
      clearTimeout(timeout);
    }
  }

  private async checkHealth(): Promise<boolean> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), Math.min(this.config.timeoutMs, 5000));

    try {
      const response = await fetch(`${this.config.baseUrl}/health`, {
        signal: controller.signal,
      });
      return response.ok;
    } catch {
      return false;
    } finally {
      clearTimeout(timeout);
    }
  }

  private async waitForHealthy(): Promise<GatewayStatus> {
    const deadline = Date.now() + this.config.timeoutMs;

    while (Date.now() < deadline) {
      const status = await this.getStatus();
      if (status.reachable) {
        return status;
      }
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }

    throw new Error(`OpenClaw gateway did not become healthy within ${this.config.timeoutMs}ms`);
  }

  private mockResponse(agent: AgentConfig, messages: Message[], reason: string): GatewayRunResult {
    const userMessages = messages.filter((message) => message.role === 'user');
    const lastUserMessage = userMessages.length > 0 ? userMessages[userMessages.length - 1].content : '';

    return {
      response: `[${agent.domain}] OpenClaw gateway adapter ready (${reason}). Last user message: ${lastUserMessage}`,
      metadata: {
        provider: 'mock',
        configured: Boolean(this.config.baseUrl),
        reason,
      },
    };
  }
}
