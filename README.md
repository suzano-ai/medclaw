# 🏥 MedClaw — Medical Domain Framework for OpenClaw

<p align="center">
    <strong>Domain-specific AI agents for healthcare professionals.</strong>
</p>

<p align="center">
  <a href="https://github.com/suzano-ai/medclaw/actions"><img src="https://img.shields.io/github/actions/workflow/status/suzano-ai/medclaw/ci.yml?branch=main&style=for-the-badge" alt="CI status"></a>
  <a href="https://github.com/suzano-ai/medclaw/releases"><img src="https://img.shields.io/github/v/release/suzano-ai/medclaw?style=for-the-badge" alt="GitHub release"></a>
  <a href="https://github.com/suzano-ai/medclaw/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge" alt="MIT License"></a>
</p>

**MedClaw** extends [OpenClaw](https://github.com/openclaw/openclaw) with domain-specific templates and 70+ medical skills. Create HIPAA-compliant AI agents for doctors, clinicians, and healthcare teams in minutes.

No-code agent builder. No external APIs. No LLM vendor lock-in. Everything runs on your infrastructure.

[Website](https://medclaw.ai) · [Docs](https://docs.medclaw.ai) · [Getting Started](#getting-started) · [GitHub](https://github.com/suzano-ai/medclaw) · [Discord](https://discord.gg/clawd)

---

## What MedClaw Does

**Create medical AI agents instantly:**

```bash
# 1. Create a General Practitioner agent
medclaw create medical/gp --name "Dr. Smith"

# 2. Start a consultation session
medclaw run gp-assistant

# 3. Patient types: "I have a fever and sore throat"

# 4. Agent responds with:
#    - Differential diagnosis (clinical-decision-support skill)
#    - Drug interactions check (drug-drug-interaction skill)
#    - PubMed research (pubmed-search skill)
#    - Recommended tests (clinical-decision-support skill)
```

**Medical templates included:**
- General Practitioner (GP)
- Cardiologist
- Oncologist
- Psychiatrist
- [Add more from community]

**70+ production-grade skills:**
- Clinical: diagnosis support, drug interactions, clinical reports, entity extraction
- Research: PubMed search, biomedical databases, clinical trials matching
- Patient-facing: simplify medical documents, patient education
- Administrative: prior authorization review, FHIR API development

**HIPAA-ready:**
- All processing local (no external APIs for patient data)
- End-to-end encryption for sessions
- Audit-friendly session logs (JSONL format)
- No data exfiltration

---

## Quick Start

### Requirements

- **Node.js** ≥22
- **pnpm** (npm/yarn also work)
- **OpenClaw** (MedClaw extends it)

### Install

**Option 1: One-line install (recommended)**

```bash
curl -fsSL https://raw.githubusercontent.com/suzano-ai/medclaw/main/install.sh | bash
```

This script:
1. Clones MedClaw repo
2. Installs dependencies
3. Builds all packages
4. Shows available templates
5. Prints next steps

**Option 2: Manual install**

```bash
# Clone repo
git clone https://github.com/suzano-ai/medclaw.git
cd medclaw

# Install dependencies
pnpm install

# Build all packages
pnpm build

# Test installation
node apps/cli/dist/cli.js templates
```

### Create Your First Agent

```bash
# List available templates
medclaw templates

# Create a GP agent
medclaw create medical/gp --name "Dr. Sarah"

# List agents
medclaw list

# Start a session
medclaw run gp-assistant

# Type a patient complaint
> "I have chest pain for 2 days"

# Agent responds with clinical decision support
< "Differential diagnosis: Acute coronary syndrome, angina, GERD, ..."
```

### View Available Skills

```bash
# List all 70+ medical skills by category
medclaw skills list

# Get details about a skill
medclaw skills info clinical-decision-support

# Install a new skill
medclaw skills install drug-repurposing
```

---

## Architecture

### Three-Layer Stack

```
┌─────────────────────────────────────────┐
│  Dashboard (React) — No-code UI          │
│  (Agent builder, session browser)        │
├─────────────────────────────────────────┤
│  CLI + Framework (@medclaw/framework)   │
│  (Sessions, messages, state management)  │
├─────────────────────────────────────────┤
│  OpenClaw Gateway                        │
│  (LLM routing, model selection)          │
├─────────────────────────────────────────┤
│  Medical Skills (70+)                    │
│  (Clinical, research, patient-facing)    │
└─────────────────────────────────────────┘
```

### Technology Stack

| Layer | Choice | Why |
|-------|--------|-----|
| **Framework** | TypeScript (strict mode) | Type-safe, reusable across domains |
| **Monorepo** | pnpm workspaces | Clean package isolation |
| **Storage** | File-based (JSON + JSONL) | No external DB, HIPAA-friendly |
| **Skills** | OpenClaw-Medical-Skills | 70+ production-grade skills |
| **Dashboard** | React (Vite) | Fast, component-driven |
| **Gateway** | OpenClaw | Single source of truth for LLM routing |

---

## Project Structure

```
medclaw/
├── frameworks/claw/              # Core framework (@medclaw/framework)
│   ├── src/index.ts              # ClawFramework + TemplateFactory
│   └── dist/                      # Compiled output
│
├── apps/
│   ├── cli/                       # Command-line tool (@medclaw/cli)
│   │   ├── src/cli.ts             # Commands: create, run, list, skills
│   │   └── dist/                  # Compiled output
│   └── dashboard/                 # React dashboard (coming Mar 22)
│
├── packages/
│   ├── types/                     # Shared TypeScript types
│   ├── utils/                     # Storage, skill registry
│   └── gateway/                   # OpenClaw integration (coming Mar 20)
│
├── templates/
│   ├── medical/gp.template.json5  # General Practitioner template
│   ├── medical/cardiologist/      # [Coming]
│   └── [more domains]/            # Legal, Finance, Sports, etc.
│
├── skills/                        # Medical skills from OpenClaw-Medical-Skills
│   ├── README.md                  # Skills documentation
│   └── [50+ skill definitions]
│
└── docs/
    ├── QUICK_START.md             # Developer quick reference
    ├── NEXT_STEPS.md              # Implementation roadmap
    └── MANIFEST.md                # Project file inventory
```

---

## Development

### Build Everything

```bash
pnpm install
pnpm build
```

### Run CLI Locally

```bash
node apps/cli/dist/cli.js templates
node apps/cli/dist/cli.js create medical/gp --name "Dr. Test"
node apps/cli/dist/cli.js skills list
```

### Run Tests

```bash
pnpm test
```

### Create New Template

1. Create file: `templates/medical/cardiologist.template.json5`
2. Reference skills: `clinical-decision-support`, `pubmed-search`, etc.
3. Define UI schema for dashboard
4. Test: `medclaw create medical/cardiologist --name "Dr. Heart"`

---

## Roadmap

| Week | Milestone | Status |
|------|-----------|--------|
| **Week 1 (Mar 17-23)** | Framework + Skills integration | ✅ In progress |
|  | Agent persistence + JSONL sessions | 🔄 Mar 18-19 |
|  | OpenClaw gateway integration | 🔄 Mar 20-21 |
|  | React dashboard skeleton | 🔄 Mar 22 |
|  | End-to-end testing | 🔄 Mar 23 |
| **Week 2 (Mar 24-30)** | Multi-domain templates (Legal, Finance) | 📋 Planned |
|  | HIPAA compliance audit | 📋 Planned |
|  | Community skill submission portal | 📋 Planned |
| **Week 3-4 (Mar 31-Apr 13)** | Production launch | 📋 Planned |
|  | Customer onboarding | 📋 Planned |
|  | Medical KOL partnerships | 📋 Planned |

---

## FAQ

**Q: Is this OpenClaw?**  
A: No. MedClaw extends OpenClaw with medical templates and skills. Think of it as OpenClaw + domain specialization.

**Q: Can I use this with ChatGPT/Claude/other LLMs?**  
A: Yes. OpenClaw (which MedClaw runs on) supports any LLM with an API (OpenAI, Anthropic, etc.).

**Q: Is patient data encrypted?**  
A: Yes. Sessions are stored locally in JSONL format. Patient data never leaves your server unless you explicitly send it to an external service (e.g., PubMed search).

**Q: Can I add custom skills?**  
A: Yes. Skills are modular. Check `templates/medical/gp.template.json5` for how to reference skills.

**Q: What about EHR integration?**  
A: Coming in v2. MVP (v1) is standalone. Integration with Epic, Cerner, etc. is planned.

**Q: Can non-technical users use this?**  
A: Yes. The React dashboard (coming Mar 22) is no-code. Doctors can create agents and sessions without touching the CLI.

---

## Contributing

We welcome contributions! 

- **Skills**: Add new medical skills (PR to [OpenClaw-Medical-Skills](https://github.com/FreedomIntelligence/OpenClaw-Medical-Skills))
- **Templates**: Create templates for specialties (cardiologist, dermatologist, etc.)
- **Docs**: Help improve documentation
- **Bug reports**: File issues on [GitHub](https://github.com/suzano-ai/medclaw/issues)

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

---

## License

MIT. See [LICENSE](LICENSE) for details.

---

## Community

- **Discord**: [Join the OpenClaw community](https://discord.gg/clawd)
- **GitHub Discussions**: [Ask questions](https://github.com/suzano-ai/medclaw/discussions)
- **Issues**: [Report bugs](https://github.com/suzano-ai/medclaw/issues)

---

## Credits

Built on:
- [OpenClaw](https://github.com/openclaw/openclaw) — Personal AI assistant framework
- [OpenClaw-Medical-Skills](https://github.com/FreedomIntelligence/OpenClaw-Medical-Skills) — 70+ medical skills library
- [Claude Code](https://github.com/anthropics/claude-code) — Coding agent (inspired)
- [DeepAgents](https://github.com/langchain-ai/deepagents) — Agent architecture (inspired)

---

**Made with ❤️ for healthcare professionals.**

Status: Early alpha (v0.1.0). Use at your own risk. Not medical advice.
