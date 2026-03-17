# MedClaw Implementation — Next Steps (Mar 18+)

**Current Status:** Framework built, CLI working, ready for persistence  
**Target:** Agent + Session persistence by March 19

---

## March 18 — Agent Persistence

### Priority 1: Wire CLI `create` to FileStorage
**File:** `apps/cli/src/cli.ts`

```typescript
// Current (stub):
.action((template, options) => {
  console.log(`📦 Creating agent from template: ${template}`);
});

// Target: Load template, save agent
.action((template, options) => {
  // 1. Load template from `templates/${template}.template.json5`
  // 2. Merge options (--name, --domain override template values)
  // 3. Create ClawFramework instance
  // 4. Call storage.saveAgent(agentId, config)
  // 5. Output success with agent ID
});
```

### Priority 2: Implement `list` command
**File:** `apps/cli/src/cli.ts`

```typescript
.action(() => {
  // 1. Get agents from FileStorage.listAgents()
  // 2. Load each agent config
  // 3. Display table: ID | Name | Domain | Created
});
```

### Priority 3: Test agent persistence
```bash
# Test flow:
medclaw create medical/gp --name "Dr. Smith"
medclaw create medical/gp --name "Dr. Johnson"
medclaw list

# Verify: Agents appear in list, files exist in ./data/agents/
```

---

## March 19 — Session Persistence

### Priority 1: Wire CLI `run` to ClawFramework + Storage
**File:** `apps/cli/src/cli.ts` + `frameworks/claw/src/index.ts`

```typescript
// CLI `run` action:
.action(async (agentId) => {
  // 1. Load agent from storage
  // 2. Create ClawFramework instance
  // 3. Create new session
  // 4. Start REPL loop
  //    - Read user input
  //    - Call framework.processMessage()
  //    - Display response
  //    - Save session
});
```

### Priority 2: Test session persistence
```bash
# Test flow:
medclaw run gp-assistant
> "I have a fever"
< "[medical] Processing: I have a fever..."
> exit

# Verify: Session file exists in ./data/sessions/
# Load session in another run, verify messages persisted
```

### Priority 3: Implement JSONL format properly
**File:** `packages/utils/src/storage.ts`

Currently uses placeholder JSON format. Switch to proper JSONL:
```
{"id":"msg_1","role":"user","content":"fever","timestamp":"..."}
{"id":"msg_2","role":"assistant","content":"...","timestamp":"..."}
```

---

## March 20-21 — OpenClaw Integration

### Priority 1: Study OpenClaw Gateway API
**Source:** `/opt/homebrew/lib/node_modules/openclaw/`

Explore:
- How agents are spawned
- How sessions work
- How messages are sent/received
- What the gateway expects

### Priority 2: Create Gateway Adapter
**File:** `packages/gateway/src/index.ts` (new)

```typescript
export class OpenClawAdapter {
  // Connect to OpenClaw gateway
  // Route agent calls through OpenClaw
  // Get LLM responses back
}
```

### Priority 3: Wire into Framework
**File:** `frameworks/claw/src/index.ts`

Connect `processMessage()` to OpenClaw:
```typescript
async processMessage(sessionId: string, userMessage: string): Promise<string> {
  // 1. Add user message
  // 2. Call OpenClaw adapter
  // 3. Get LLM response
  // 4. Add assistant message
  // 5. Return response
}
```

---

## March 22 — React Dashboard Skeleton

### Priority 1: Set up React
Choose between:
- **Vite** — Faster, modern, opinionated
- **Create React App** — Stable, community standard

Create app in `apps/dashboard/`

### Priority 2: Build Components
- Agent list view (fetch from CLI or API)
- Create agent form (template dropdown, name input)
- Session browser (list sessions, timestamps)
- Chat UI (messages, input, send button)

### Priority 3: Connect to Backend
HTTP API or direct module consumption from CLI

---

## March 23 — E2E Testing

### Full Workflow Test
```bash
# Clean slate
rm -rf ./data

# Create agent
medclaw create medical/gp --name "Dr. Smith"

# Start session
medclaw run gp-assistant

# Simulate user
> "I have a fever and sore throat"

# Expected response from OpenClaw
< "[medical] Differential diagnosis: Strep throat, viral pharyngitis..."

# Verify persistence
# - Agent config saved: ./data/agents/gp-assistant.json
# - Session messages saved: ./data/sessions/{sessionId}.jsonl
# - Both can be reloaded in new run
```

### Dashboard Test
- Dashboard shows agent list
- Can create agent from dashboard
- Can click session, see message history
- Messages reflect CLI usage

---

## Blocked By

- [ ] None currently

## Questions Needing Answers

- [ ] React framework choice (Vite vs CRA)?
- [ ] API or direct module consumption?
- [ ] Knowledge data source (public API or fixtures)?

---

## Git Workflow

```bash
# Track progress with commits
git add -A
git commit -m "feat: agent persistence wiring"

# Review progress
git log --oneline

# Push when ready (no remote configured yet)
```

---

## Testing Strategy

### Manual Testing
- CLI commands (create, list, run, templates)
- Agent persistence (create 3 agents, list, verify files)
- Session persistence (run, add messages, reload, verify)
- E2E workflow (create → run → message → response)

### Code Review
- Check for errors in stdout/stderr
- Verify file structure in `./data/`
- Spot-check JSON/JSONL formatting
- Review TypeScript compilation

### Integration Testing
- CLI → Framework → Storage
- Framework → OpenClaw → LLM response
- Dashboard → API/modules → Framework

---

## Files to Edit

| File | Purpose | Status |
|------|---------|--------|
| `apps/cli/src/cli.ts` | Implement `create`, `list`, `run` | Stub → Wired |
| `frameworks/claw/src/index.ts` | Add processMessage impl | Stub → OpenClaw |
| `packages/utils/src/storage.ts` | Implement JSONL format | Placeholder → Full |
| `packages/gateway/src/index.ts` | NEW: OpenClaw adapter | N/A → Create |
| `apps/dashboard/package.json` | NEW: React app | N/A → Create |

---

## Success Criteria by Date

**March 19 (Agent + Session Persistence)**
- [ ] Agent creation saves to disk
- [ ] Agents show in `list` command
- [ ] Session messages save to JSONL
- [ ] Sessions can be reloaded
- [ ] All CLI commands working (not stubs)

**March 20 (OpenClaw Integration)**
- [ ] Gateway adapter created
- [ ] Framework connected to OpenClaw
- [ ] `processMessage()` gets real LLM response
- [ ] Full flow: CLI → OpenClaw → response

**March 23 (E2E Working)**
- [ ] Create agent → Session → Message → LLM response → Persist
- [ ] Dashboard shows agents and messages
- [ ] All components working together
- [ ] Git history clean

---

## Reference Documents

- Architecture: `MEDCLAW_ARCHITECTURE.md` (parent dir)
- Week plan: `IMPLEMENTATION_START.md`
- Progress: `MEDCLAW_WEEK1_PROGRESS.md`
- Quick ref: `QUICK_START.md`
- Day 1 summary: `MEDCLAW_DAY1_SUMMARY.md` (parent dir)

---

**Last Updated:** March 17, 2026
**Next Review:** March 20, 2026
