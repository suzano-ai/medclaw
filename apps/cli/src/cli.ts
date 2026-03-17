#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import { AgentConfig, TemplateConfig } from '@medclaw/types';
import * as fs from 'fs';
import * as path from 'path';

const program = new Command();

program
  .name('medclaw')
  .description('MedClaw - Domain-specific AI agent framework')
  .version('0.1.0');

// Create agent from template
program
  .command('create <template>')
  .description('Create a new agent from a template')
  .option('-n, --name <name>', 'Agent name')
  .option('-d, --domain <domain>', 'Domain (medical, legal, finance, sports)')
  .action((template, options) => {
    console.log(chalk.blue(`📦 Creating agent from template: ${template}`));
    console.log(chalk.gray(`   Domain: ${options.domain || 'auto-detect'}`));
    console.log(chalk.gray(`   Name: ${options.name || 'unnamed'}`));
    console.log(chalk.green('✓ Agent created (stub)'));
  });

// List agents
program
  .command('list')
  .description('List all agents')
  .action(() => {
    console.log(chalk.blue('📋 Agents:'));
    console.log(chalk.gray('   No agents yet. Run: medclaw create medical'));
  });

// Run agent
program
  .command('run <agentId>')
  .description('Run an agent session')
  .option('-m, --message <message>', 'Initial message')
  .action((agentId, options) => {
    console.log(chalk.blue(`▶️  Starting agent: ${agentId}`));
    console.log(chalk.gray(`   Message: ${options.message || '(waiting for input)'}`));
    console.log(chalk.green('✓ Session ready (stub)'));
  });

// Templates list
program
  .command('templates')
  .description('List available templates')
  .action(() => {
    console.log(chalk.blue('📚 Available Templates:'));
    console.log(chalk.gray('   - medical/gp (General Practitioner)'));
    console.log(chalk.gray('   - legal/contract-review'));
    console.log(chalk.gray('   - finance/tax-advisor'));
    console.log(chalk.gray('   - sports/performance-coach'));
  });

// Config commands
program
  .command('config')
  .description('Manage configuration')
  .action(() => {
    console.log(chalk.blue('⚙️  Config management'));
    console.log(chalk.gray('   Subcommands: view, set, reset'));
  });

program.parse(process.argv);

if (!process.argv.slice(2).length) {
  program.outputHelp();
}
