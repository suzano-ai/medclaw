/**
 * MedClaw Framework Types
 * Shared type definitions for all domain agents
 */

// Agent Configuration
export interface AgentConfig {
  id: string;
  name: string;
  description: string;
  domain: "medical" | "legal" | "finance" | "sports" | string;
  version: string;
  model: string;
  temperature?: number;
  systemPrompt: string;
  maxTokens?: number;
  tools?: string[];
  knowledge?: KnowledgeSource[];
  metadata?: Record<string, any>;
}

// Knowledge Source (Domain-specific data)
export interface KnowledgeSource {
  type: "file" | "url" | "database" | "embedding";
  path?: string;
  url?: string;
  embedding?: string;
  metadata?: Record<string, any>;
}

// Session State
export interface SessionState {
  id: string;
  agentId: string;
  createdAt: string;
  updatedAt: string;
  messages: Message[];
  metadata?: Record<string, any>;
}

// Message in Session
export interface Message {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: string;
  metadata?: Record<string, any>;
}

export interface SessionSummary {
  id: string;
  agentId: string;
  createdAt: string;
  updatedAt: string;
  messageCount: number;
  lastMessage?: Message;
  metadata?: Record<string, any>;
}

// Template Configuration
export interface TemplateConfig {
  name: string;
  domain: string;
  version: string;
  description: string;
  agentConfig: AgentConfig;
  knowledgeFiles?: string[];
  tools?: ToolDefinition[];
  uiSchema?: Record<string, any>;
}

// Tool Definition
export interface ToolDefinition {
  name: string;
  description: string;
  parameters?: Record<string, any>;
  action?: string;
}

// API Response
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: string;
}
