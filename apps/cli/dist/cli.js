#!/usr/bin/env node
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const commander_1 = require("commander");
const chalk_1 = __importDefault(require("chalk"));
const utils_1 = require("@medclaw/utils");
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
// Skills commands
const skills = program
    .command('skills')
    .description('Manage OpenClaw medical skills');
skills
    .command('list')
    .description('List all available skills by category')
    .action(() => {
    console.log(chalk_1.default.blue('Available Medical Skills (OpenClaw-Medical-Skills)\n'));
    const categories = ['clinical', 'research', 'patient-facing', 'administrative', 'developer'];
    for (const category of categories) {
        const categorySkills = (0, utils_1.getSkillsByCategory)(category);
        if (categorySkills.length === 0)
            continue;
        console.log(chalk_1.default.yellow(`  ${category.toUpperCase()}`));
        for (const skill of categorySkills) {
            console.log(chalk_1.default.white(`    ${skill.name}`));
            console.log(chalk_1.default.gray(`      ${skill.description}`));
        }
        console.log();
    }
    console.log(chalk_1.default.gray('  Run "medclaw skills info <name>" for details'));
});
skills
    .command('info <name>')
    .description('Show details about a skill')
    .action((name) => {
    const skill = (0, utils_1.getSkill)(name);
    if (!skill) {
        console.log(chalk_1.default.red(`Skill not found: ${name}`));
        console.log(chalk_1.default.gray('Run "medclaw skills list" to see available skills'));
        return;
    }
    console.log(chalk_1.default.blue(`\n  ${skill.name} v${skill.version}\n`));
    console.log(chalk_1.default.white(`  ${skill.description}\n`));
    console.log(chalk_1.default.gray(`  Category:  ${skill.category}`));
    console.log(chalk_1.default.gray(`  Tags:      ${skill.tags.join(', ')}`));
    console.log(chalk_1.default.gray(`  Source:    ${skill.source}\n`));
});
skills
    .command('install <name>')
    .description('Install a skill from the OpenClaw registry')
    .action((name) => {
    const skill = (0, utils_1.getSkill)(name);
    if (!skill) {
        console.log(chalk_1.default.red(`Skill not found: ${name}`));
        return;
    }
    console.log(chalk_1.default.blue(`Installing skill: ${name}...`));
    console.log(chalk_1.default.gray(`  Source: ${skill.source}`));
    console.log(chalk_1.default.green(`Skill "${name}" installed successfully (stub)`));
});
// Config commands
program
    .command('config')
    .description('Manage configuration')
    .action(() => {
    console.log(chalk_1.default.blue('Config management'));
    console.log(chalk_1.default.gray('   Subcommands: view, set, reset'));
});
program.parse(process.argv);
if (!process.argv.slice(2).length) {
    program.outputHelp();
}
