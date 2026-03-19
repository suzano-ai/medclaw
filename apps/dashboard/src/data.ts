import type { Message } from '@medclaw/types';
import type { DashboardAgent, DashboardSession } from './types';

const now = new Date('2026-03-19T20:00:00Z').toISOString();

export const agents: DashboardAgent[] = [
  {
    id: 'triage-gp',
    name: 'Primary Care Triage',
    description: 'Screens patient complaints, flags urgency, and prepares a visit summary for general practitioners.',
    domain: 'medical',
    version: '0.9.2',
    model: 'gpt-4.5',
    temperature: 0.2,
    systemPrompt: 'You are a careful clinical intake assistant.',
    maxTokens: 2000,
    tools: ['symptom-checker', 'ehr-writeback', 'calendar'],
    status: 'active',
    owner: 'Ops',
    sessions: 128,
    avgResponseTime: '1.8s',
    lastRun: '5 min ago',
  },
  {
    id: 'follow-up-rn',
    name: 'Post-Visit Follow-up',
    description: 'Automates discharge instructions, medication reminders, and escalation for nurse teams.',
    domain: 'medical',
    version: '0.8.0',
    model: 'claude-sonnet',
    temperature: 0.4,
    systemPrompt: 'You are a post-visit care coordination assistant.',
    maxTokens: 2500,
    tools: ['sms', 'email', 'tasks'],
    status: 'active',
    owner: 'Care Team',
    sessions: 76,
    avgResponseTime: '2.4s',
    lastRun: '22 min ago',
  },
  {
    id: 'billing-audit',
    name: 'Billing Audit Helper',
    description: 'Reviews encounter notes for coding completeness before claims submission.',
    domain: 'medical',
    version: '0.3.1',
    model: 'gpt-4.1-mini',
    temperature: 0.1,
    systemPrompt: 'You help identify missing billing documentation.',
    maxTokens: 1500,
    tools: ['cpt-lookup', 'claim-export'],
    status: 'draft',
    owner: 'Finance',
    sessions: 19,
    avgResponseTime: '1.1s',
    lastRun: '2 days ago',
  },
];

const sessionMessages = (agentId: string): Message[] => [
  {
    id: 'msg-1',
    role: 'system',
    content: `Session started for agent ${agentId}.`,
    timestamp: now,
  },
  {
    id: 'msg-2',
    role: 'user',
    content: 'Patient reports chest tightness and shortness of breath after climbing stairs.',
    timestamp: now,
  },
  {
    id: 'msg-3',
    role: 'assistant',
    content: 'Escalate for same-day clinical review. Capture vitals, onset timing, and prior cardiac history.',
    timestamp: now,
  },
];

export const sessions: DashboardSession[] = [
  {
    id: 'sess-1001',
    agentId: 'triage-gp',
    patientName: 'Jamie L.',
    summary: 'Chest discomfort triaged to urgent same-day review.',
    riskLevel: 'high',
    createdAt: now,
    updatedAt: now,
    messages: sessionMessages('triage-gp'),
    metadata: { channel: 'web', assignedClinician: 'Dr. Omar' },
  },
  {
    id: 'sess-1002',
    agentId: 'follow-up-rn',
    patientName: 'Sarah P.',
    summary: '48-hour discharge follow-up for blood pressure medication adherence.',
    riskLevel: 'medium',
    createdAt: now,
    updatedAt: now,
    messages: [
      {
        id: 'msg-4',
        role: 'user',
        content: 'I forgot whether I should take the evening dose with food.',
        timestamp: now,
      },
      {
        id: 'msg-5',
        role: 'assistant',
        content: 'Take the evening dose with food if it causes stomach upset, and confirm the prescribed schedule in the discharge plan.',
        timestamp: now,
      },
    ],
    metadata: { channel: 'sms', assignedClinician: 'Nurse Laura' },
  },
  {
    id: 'sess-1003',
    agentId: 'billing-audit',
    patientName: 'Encounter #44018',
    summary: 'Missing duration note for telehealth consultation.',
    riskLevel: 'low',
    createdAt: now,
    updatedAt: now,
    messages: [
      {
        id: 'msg-6',
        role: 'assistant',
        content: 'Documentation gap detected: total visit duration not present for telehealth coding support.',
        timestamp: now,
      },
    ],
    metadata: { channel: 'internal', assignedClinician: 'Billing Queue' },
  },
];
