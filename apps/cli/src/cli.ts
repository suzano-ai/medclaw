#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import { AgentConfig, TemplateConfig } from '@medclaw/types';
import { getAllSkills, getSkill, getSkillsByCategory, SkillCategory } from '@medclaw/utils';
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

// Skills commands
const skills = program
  .command('skills')
  .description('Manage OpenClaw medical skills');

skills
  .command('list')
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

skills
  .command('info <name>')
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

skills
  .command('install <name>')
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

// Config commands
program
  .command('config')
  .description('Manage configuration')
  .action(() => {
    console.log(chalk.blue('Config management'));
    console.log(chalk.gray('   Subcommands: view, set, reset'));
  });

program.parse(process.argv);

if (!process.argv.slice(2).length) {
  program.outputHelp();
}
