# MedClaw Implementation — Week 1 Kickoff

**Status:** ✅ Monorepo initialized  
**Date:** March 17, 2026  
**Owner:** Kai  
**Target Completion:** March 23, 2026

---

## What's Built So Far

### ✅ Project Structure
- Monorepo with `pnpm` workspaces
- Proper package organization:
  - `frameworks/claw/` — Core framework
  - `apps/cli/` — Command-line interface
  - `apps/dashboard/` — React dashboard (next)
  - `packages/types/` — Shared TypeScript types
  - `packages/utils/` — Utilities
  - `packages/gateway/` — OpenClaw integration
  - `templates/medical/` — Medical domain templates

### ✅ Core Types (`@medclaw/types`)
- `AgentConfig` — Agent configuration
- `SessionState` — Session management
- `Message` — Message data
- `TemplateConfig` — Template configuration
- `ToolDefinition` — Tool definitions
- `ApiResponse` — Standard API responses

### ✅ Framework Core (`@medclaw/framework`)
- `ClawFramework` class — Main agent runtime
  - Session creation and management
  - Message handling
  - Config management
- `TemplateFactory` — Template-based agent creation
- Stub for OpenClaw gateway integration

### ✅ CLI (`@medclaw/cli`)
- `medclaw create <template>` — Create agents
- `medclaw list` — List agents
- `medclaw run <agentId>` — Run agent
- `medclaw templates` — List templates
- `medclaw config` — Config management

### ✅ Medical Template
- `gp.template.json5` — General Practitioner template
  - System prompt for medical assistant
  - Patient info schema
  - Diagnostic tools
  - UI schema for dashboard

---

## This Week's Remaining Work

### Priority 1: Get CLI Working
- [ ] Install dependencies: `pnpm install`
- [ ] Build all packages: `pnpm build`
- [ ] Test CLI: `npm link` + run commands
- [ ] Create stub agent storage (JSON files)
- [ ] Create stub session storage (JSONL files)

### Priority 2: Build Dashboard MVP
- [ ] Set up React app (`create-react-app` or Vite)
- [ ] Agent list view
- [ ] Create agent form (template selector)
- [ ] Session browser
- [ ] Message chat UI
- [ ] Connect to CLI backend (REST API)

### Priority 3: OpenClaw Integration
- [ ] Study OpenClaw gateway API
- [ ] Build gateway adapter (`packages/gateway`)
- [ ] Connect framework to OpenClaw
- [ ] Route agent calls through OpenClaw
- [ ] Get LLM responses working

### Priority 4: Testing & Polish
- [ ] Write unit tests for framework
- [ ] Test end-to-end: template → agent → session → message
- [ ] Documentation
- [ ] Cleanup code

---

## Definition of Done (March 23)

Success = Can do this:

```bash
# 1. Create a medical agent from template
medclaw create medical/gp --name "Dr. Smith"

# 2. Start a session
medclaw run gp-assistant

# 3. Send a message
> "I have a fever and sore throat"

# 4. Get response (from OpenClaw)
< "[medical] Differential diagnosis: Strep throat, viral pharyngitis, ..."
```

---

## Tech Stack Locked In

| Component | Choice | Reason |
|-----------|--------|--------|
| **Monorepo** | pnpm workspaces | Monolithic, no build overhead |
| **Types** | TypeScript | Type-safe framework |
| **Framework** | Node.js/Deno-agnostic | Portable |
| **CLI** | Commander.js | Standard CLI pattern |
| **Dashboard** | React (TBD: CRA vs Vite) | Familiar, component-based |
| **API** | Express (or none if CLI-only MVP) | Simple REST |
| **Storage** | File-based (JSON + JSONL) | No external DB |
| **OpenClaw Integration** | Gateway API | Standard OpenClaw pattern |

---

## Next Steps (TODAY)

1. Run `pnpm install` in monorepo root
2. Try `pnpm build`
3. Test CLI stub: `npm link` in `apps/cli`, then `medclaw templates`
4. If working → create agent storage system
5. If blocked → debug build issues

---

## Questions for Aymane

- [ ] Dashboard framework preference? (React CRA, Vite, Next.js)
- [ ] REST API needed or CLI-only MVP?
- [ ] Priority: medical template or multi-domain?

---

## Risk Log

| Risk | Probability | Mitigation |
|------|-------------|-----------|
| **OpenClaw API complexity** | Medium | Study source code early |
| **Dashboard complexity** | Medium | Start simple (list view), iterate |
| **TypeScript build issues** | Low | pnpm handles well |
| **Time pressure** | Medium | Scope ruthlessly (no EHR integration) |

---

**Next Review:** March 20 (3 days)  
**Blockers:** None yet  
**Confidence:** 85%

