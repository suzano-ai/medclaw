#!/usr/bin/env node
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const commander_1 = require("commander");
const chalk_1 = __importDefault(require("chalk"));
const utils_1 = require("@medclaw/utils");
const framework_1 = require("@medclaw/framework");
const gateway_1 = require("@medclaw/gateway");
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const vm = __importStar(require("vm"));
const program = new commander_1.Command();
const repoRoot = path.resolve(__dirname, '../../..');
const dataDir = path.join(repoRoot, 'data');
const storage = new utils_1.FileStorage(dataDir);
function loadTemplate(templateName) {
    const templatePath = path.join(repoRoot, 'templates', `${templateName}.template.json5`);
    if (!fs.existsSync(templatePath)) {
        throw new Error(`Template not found: ${templateName}`);
    }
    const raw = fs.readFileSync(templatePath, 'utf-8');
    const sanitized = raw
        .replace(/^\s*\/\/.*$/gm, '')
        .replace(/,\s*([}\]])/g, '$1');
    return vm.runInNewContext(`(${sanitized})`);
}
function createAgentConfig(template, customName, customDomain) {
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
    console.log(chalk_1.default.blue(`📦 Creating agent from template: ${template}`));
    console.log(chalk_1.default.gray(`   Domain: ${agentConfig.domain}`));
    console.log(chalk_1.default.gray(`   Name: ${agentConfig.name}`));
    console.log(chalk_1.default.gray(`   ID: ${agentConfig.id}`));
    console.log(chalk_1.default.green('✓ Agent created and persisted'));
});
program.command('list')
    .description('List all agents')
    .action(() => {
    const agentIds = storage.listAgents();
    console.log(chalk_1.default.blue('📋 Agents:'));
    if (agentIds.length === 0) {
        console.log(chalk_1.default.gray('   No agents yet. Run: medclaw create medical/gp --name "Dr. Test"'));
        return;
    }
    for (const agentId of agentIds) {
        const agent = storage.loadAgent(agentId);
        if (!agent)
            continue;
        console.log(chalk_1.default.white(`   - ${agent.id}`));
        console.log(chalk_1.default.gray(`     ${agent.name} · ${agent.domain} · model=${agent.model}`));
    }
});
program.command('sessions <agentId>')
    .description('List persisted sessions for an agent')
    .action((agentId) => {
    const agent = storage.loadAgent(agentId);
    if (!agent) {
        console.log(chalk_1.default.red(`Agent not found: ${agentId}`));
        process.exitCode = 1;
        return;
    }
    const sessions = storage.listSessionSummaries(agentId);
    console.log(chalk_1.default.blue(`🗂️  Sessions for ${agentId}:`));
    if (sessions.length === 0) {
        console.log(chalk_1.default.gray('   No sessions yet. Run: medclaw run <agentId> --message "..."'));
        return;
    }
    for (const session of sessions) {
        console.log(chalk_1.default.white(`   - ${session.id}`));
        console.log(chalk_1.default.gray(`     ${session.messageCount} messages · updated ${session.updatedAt}`));
        if (session.lastMessage) {
            console.log(chalk_1.default.gray(`     last ${session.lastMessage.role}: ${session.lastMessage.content.slice(0, 120)}`));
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
        console.log(chalk_1.default.red(`Agent not found: ${agentId}`));
        process.exitCode = 1;
        return;
    }
    const framework = new framework_1.ClawFramework(agent, dataDir);
    const sessionId = options.session || `session_${Date.now()}`;
    const existing = framework.getSession(sessionId);
    const session = existing || framework.createSession(sessionId);
    console.log(chalk_1.default.blue(`▶️  Starting agent: ${agentId}`));
    console.log(chalk_1.default.gray(`   Session: ${session.id}`));
    console.log(chalk_1.default.gray(`   Messages persisted: ${session.messages.length}`));
    if (options.message) {
        const response = await framework.processMessage(sessionId, options.message);
        console.log(chalk_1.default.green('\nAssistant response:'));
        console.log(response);
        return;
    }
    console.log(chalk_1.default.green('✓ Session ready'));
});
program.command('templates')
    .description('List available templates')
    .action(() => {
    console.log(chalk_1.default.blue('📚 Available Templates:'));
    console.log(chalk_1.default.gray('   - medical/gp (General Practitioner)'));
    console.log(chalk_1.default.gray('   - legal/contract-review'));
    console.log(chalk_1.default.gray('   - finance/tax-advisor'));
    console.log(chalk_1.default.gray('   - sports/performance-coach'));
});
const gateway = program.command('gateway').description('Manage the OpenClaw gateway adapter');
gateway.command('status')
    .description('Show OpenClaw gateway adapter status')
    .action(async () => {
    const adapter = new gateway_1.OpenClawAdapter();
    const status = await adapter.getStatus();
    console.log(chalk_1.default.blue('🌐 OpenClaw gateway adapter'));
    console.log(chalk_1.default.gray(`   Base URL: ${status.baseUrl}`));
    console.log(chalk_1.default.gray(`   Enabled: ${status.enabled ? 'yes' : 'no'}`));
    console.log(chalk_1.default.gray(`   Reachable: ${status.reachable ? 'yes' : 'no'}`));
});
gateway.command('start')
    .description('Start OpenClaw gateway if it is not already running')
    .action(async () => {
    const adapter = new gateway_1.OpenClawAdapter();
    const result = await adapter.start();
    if (result.started) {
        console.log(chalk_1.default.green('✓ OpenClaw gateway started'));
    }
    else {
        console.log(chalk_1.default.green('✓ OpenClaw gateway already running'));
    }
    console.log(chalk_1.default.gray(`   Base URL: ${result.status.baseUrl}`));
    console.log(chalk_1.default.gray(`   Reachable: ${result.status.reachable ? 'yes' : 'no'}`));
});
const skills = program.command('skills').description('Manage OpenClaw medical skills');
skills.command('list')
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
skills.command('info <name>')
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
skills.command('install <name>')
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
program.command('config')
    .description('Manage configuration')
    .action(() => {
    console.log(chalk_1.default.blue('Config management'));
    console.log(chalk_1.default.gray('   Subcommands: view, set, reset'));
});
program.parseAsync(process.argv);
if (!process.argv.slice(2).length) {
    program.outputHelp();
}
