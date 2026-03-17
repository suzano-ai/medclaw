#!/usr/bin/env node
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const commander_1 = require("commander");
const chalk_1 = __importDefault(require("chalk"));
const program = new commander_1.Command();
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
    console.log(chalk_1.default.blue(`📦 Creating agent from template: ${template}`));
    console.log(chalk_1.default.gray(`   Domain: ${options.domain || 'auto-detect'}`));
    console.log(chalk_1.default.gray(`   Name: ${options.name || 'unnamed'}`));
    console.log(chalk_1.default.green('✓ Agent created (stub)'));
});
// List agents
program
    .command('list')
    .description('List all agents')
    .action(() => {
    console.log(chalk_1.default.blue('📋 Agents:'));
    console.log(chalk_1.default.gray('   No agents yet. Run: medclaw create medical'));
});
// Run agent
program
    .command('run <agentId>')
    .description('Run an agent session')
    .option('-m, --message <message>', 'Initial message')
    .action((agentId, options) => {
    console.log(chalk_1.default.blue(`▶️  Starting agent: ${agentId}`));
    console.log(chalk_1.default.gray(`   Message: ${options.message || '(waiting for input)'}`));
    console.log(chalk_1.default.green('✓ Session ready (stub)'));
});
// Templates list
program
    .command('templates')
    .description('List available templates')
    .action(() => {
    console.log(chalk_1.default.blue('📚 Available Templates:'));
    console.log(chalk_1.default.gray('   - medical/gp (General Practitioner)'));
    console.log(chalk_1.default.gray('   - legal/contract-review'));
    console.log(chalk_1.default.gray('   - finance/tax-advisor'));
    console.log(chalk_1.default.gray('   - sports/performance-coach'));
});
// Config commands
program
    .command('config')
    .description('Manage configuration')
    .action(() => {
    console.log(chalk_1.default.blue('⚙️  Config management'));
    console.log(chalk_1.default.gray('   Subcommands: view, set, reset'));
});
program.parse(process.argv);
if (!process.argv.slice(2).length) {
    program.outputHelp();
}
