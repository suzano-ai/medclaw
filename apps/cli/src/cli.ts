#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import { AgentConfig, TemplateConfig } from '@medclaw/types';
import { FileStorage, getSkill, getSkillsByCategory, SkillCategory } from '@medclaw/utils';
import { ClawFramework } from '@medclaw/framework';
import { OpenClawAdapter } from '@medclaw/gateway';
import * as fs from 'fs';
import * as path from 'path';
import * as vm from 'vm';

const program = new Command();
const repoRoot = path.resolve(__dirname, '../../..');
const dataDir = path.join(repoRoot, 'data');
const storage = new FileStorage(dataDir);

function loadTemplate(templateName: string): TemplateConfig {
  const templatePath = path.join(repoRoot, 'templates', `${templateName}.template.json5`);
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Template not found: ${templateName}`);
  }

  const raw = fs.readFileSync(templatePath, 'utf-8');
  const sanitized = raw
    .replace(/^\s*\/\/.*$/gm, '')
    .replace(/,\s*([}\]])/g, '$1');

  return vm.runInNewContext(`(${sanitized})`) as TemplateConfig;
}

function createAgentConfig(template: TemplateConfig, customName?: string, customDomain?: string): AgentConfig {
  const base = template.agentConfig;
  const name = customName || base.name;
  const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  return {
    ...base,
    id,
    name,
    domain: customDomain || base.domain || template.domain,
    metadata: {
      template: template.name,
      createdAt: new Date().toISOString(),
    },
  };
}

program.name('medclaw').description('MedClaw - Domain-specific AI agent framework').version('0.1.0');

program.command('create <template>')
  .description('Create a new agent from a template')
  .option('-n, --name <name>', 'Agent name')
  .option('-d, --domain <domain>', 'Domain (medical, legal, finance, sports)')
  .action((template, options) => {
    const templateConfig = loadTemplate(template);
    const agentConfig = createAgentConfig(templateConfig, options.name, options.domain);
    storage.saveAgent(agentConfig.id, agentConfig);

    console.log(chalk.blue(`📦 Creating agent from template: ${template}`));
    console.log(chalk.gray(`   Domain: ${agentConfig.domain}`));
    console.log(chalk.gray(`   Name: ${agentConfig.name}`));
    console.log(chalk.gray(`   ID: ${agentConfig.id}`));
    console.log(chalk.green('✓ Agent created and persisted'));
  });

program.command('list')
  .description('List all agents')
  .action(() => {
    const agentIds = storage.listAgents();
    console.log(chalk.blue('📋 Agents:'));
    if (agentIds.length === 0) {
      console.log(chalk.gray('   No agents yet. Run: medclaw create medical/gp --name "Dr. Test"'));
      return;
    }

    for (const agentId of agentIds) {
      const agent = storage.loadAgent(agentId);
      if (!agent) continue;
      console.log(chalk.white(`   - ${agent.id}`));
      console.log(chalk.gray(`     ${agent.name} · ${agent.domain} · model=${agent.model}`));
    }
  });

program.command('sessions <agentId>')
  .description('List persisted sessions for an agent')
  .action((agentId) => {
    const agent = storage.loadAgent(agentId);
    if (!agent) {
      console.log(chalk.red(`Agent not found: ${agentId}`));
      process.exitCode = 1;
      return;
    }

    const sessions = storage.listSessionSummaries(agentId);
    console.log(chalk.blue(`🗂️  Sessions for ${agentId}:`));

    if (sessions.length === 0) {
      console.log(chalk.gray('   No sessions yet. Run: medclaw run <agentId> --message "..."'));
      return;
    }

    for (const session of sessions) {
      console.log(chalk.white(`   - ${session.id}`));
      console.log(chalk.gray(`     ${session.messageCount} messages · updated ${session.updatedAt}`));
      if (session.lastMessage) {
        console.log(chalk.gray(`     last ${session.lastMessage.role}: ${session.lastMessage.content.slice(0, 120)}`));
      }
    }
  });

program.command('run <agentId>')
  .description('Run an agent session')
  .option('-m, --message <message>', 'Initial message')
  .option('-s, --session <sessionId>', 'Reuse an existing session ID')
  .action(async (agentId, options) => {
    const agent = storage.loadAgent(agentId);
    if (!agent) {
      console.log(chalk.red(`Agent not found: ${agentId}`));
      process.exitCode = 1;
      return;
    }

    const framework = new ClawFramework(agent, dataDir);
    const sessionId = options.session || `session_${Date.now()}`;
    const existing = framework.getSession(sessionId);
    const session = existing || framework.createSession(sessionId);

    console.log(chalk.blue(`▶️  Starting agent: ${agentId}`));
    console.log(chalk.gray(`   Session: ${session.id}`));
    console.log(chalk.gray(`   Messages persisted: ${session.messages.length}`));

    if (options.message) {
      const response = await framework.processMessage(sessionId, options.message);
      console.log(chalk.green('\nAssistant response:'));
      console.log(response);
      return;
    }

    console.log(chalk.green('✓ Session ready'));
  });

program.command('templates')
  .description('List available templates')
  .action(() => {
    console.log(chalk.blue('📚 Available Templates:'));
    console.log(chalk.gray('   - medical/gp (General Practitioner)'));
    console.log(chalk.gray('   - legal/contract-review'));
    console.log(chalk.gray('   - finance/tax-advisor'));
    console.log(chalk.gray('   - sports/performance-coach'));
  });

const gateway = program.command('gateway').description('Manage the OpenClaw gateway adapter');

gateway.command('status')
  .description('Show OpenClaw gateway adapter status')
  .action(async () => {
    const adapter = new OpenClawAdapter();
    const status = await adapter.getStatus();
    console.log(chalk.blue('🌐 OpenClaw gateway adapter'));
    console.log(chalk.gray(`   Base URL: ${status.baseUrl}`));
    console.log(chalk.gray(`   Enabled: ${status.enabled ? 'yes' : 'no'}`));
    console.log(chalk.gray(`   Reachable: ${status.reachable ? 'yes' : 'no'}`));
  });

gateway.command('start')
  .description('Start OpenClaw gateway if it is not already running')
  .action(async () => {
    const adapter = new OpenClawAdapter();
    const result = await adapter.start();
    if (result.started) {
      console.log(chalk.green('✓ OpenClaw gateway started'));
    } else {
      console.log(chalk.green('✓ OpenClaw gateway already running'));
    }
    console.log(chalk.gray(`   Base URL: ${result.status.baseUrl}`));
    console.log(chalk.gray(`   Reachable: ${result.status.reachable ? 'yes' : 'no'}`));
  });

const skills = program.command('skills').description('Manage OpenClaw medical skills');

skills.command('list')
  .description('List all available skills by category')
  .action(() => {
    console.log(chalk.blue('Available Medical Skills (OpenClaw-Medical-Skills)\n'));
    const categories: SkillCategory[] = ['clinical', 'research', 'patient-facing', 'administrative', 'developer'];
    for (const category of categories) {
      const categorySkills = getSkillsByCategory(category);
      if (categorySkills.length === 0) continue;
      console.log(chalk.yellow(`  ${category.toUpperCase()}`));
      for (const skill of categorySkills) {
        console.log(chalk.white(`    ${skill.name}`));
        console.log(chalk.gray(`      ${skill.description}`));
      }
      console.log();
    }
    console.log(chalk.gray('  Run "medclaw skills info <name>" for details'));
  });

skills.command('info <name>')
  .description('Show details about a skill')
  .action((name: string) => {
    const skill = getSkill(name);
    if (!skill) {
      console.log(chalk.red(`Skill not found: ${name}`));
      console.log(chalk.gray('Run "medclaw skills list" to see available skills'));
      return;
    }
    console.log(chalk.blue(`\n  ${skill.name} v${skill.version}\n`));
    console.log(chalk.white(`  ${skill.description}\n`));
    console.log(chalk.gray(`  Category:  ${skill.category}`));
    console.log(chalk.gray(`  Tags:      ${skill.tags.join(', ')}`));
    console.log(chalk.gray(`  Source:    ${skill.source}\n`));
  });

skills.command('install <name>')
  .description('Install a skill from the OpenClaw registry')
  .action((name: string) => {
    const skill = getSkill(name);
    if (!skill) {
      console.log(chalk.red(`Skill not found: ${name}`));
      return;
    }
    console.log(chalk.blue(`Installing skill: ${name}...`));
    console.log(chalk.gray(`  Source: ${skill.source}`));
    console.log(chalk.green(`Skill "${name}" installed successfully (stub)`));
  });

program.command('config')
  .description('Manage configuration')
  .action(() => {
    console.log(chalk.blue('Config management'));
    console.log(chalk.gray('   Subcommands: view, set, reset'));
  });

program.parseAsync(process.argv);

if (!process.argv.slice(2).length) {
  program.outputHelp();
}
