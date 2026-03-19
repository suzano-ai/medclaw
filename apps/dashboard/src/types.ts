import type { AgentConfig, SessionState } from '@medclaw/types';

export interface DashboardAgent extends AgentConfig {
  status: 'active' | 'draft' | 'paused';
  owner: string;
  sessions: number;
  avgResponseTime: string;
  lastRun: string;
}

export interface DashboardSession extends SessionState {
  patientName: string;
  summary: string;
  riskLevel: 'low' | 'medium' | 'high';
}
