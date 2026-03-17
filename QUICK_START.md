# MedClaw Quick Start

## Working Directory
```bash
cd /Users/suzano/.openclaw/workspace-kai/medclaw
```

## Build & Test
```bash
# Install all packages
pnpm install

# Build all packages
pnpm build

# Test CLI
node apps/cli/dist/cli.js templates
node apps/cli/dist/cli.js create medical/gp --name "Dr. Smith"
```

## Project Structure
```
medclaw/
├── frameworks/claw/          # Core runtime (ClawFramework class)
├── apps/
│   ├── cli/                  # Command-line tool (@medclaw/cli)
│   └── dashboard/            # React app (skeleton)
├── packages/
│   ├── types/                # TypeScript types (@medclaw/types)
│   ├── utils/                # Storage layer (@medclaw/utils)
│   └── gateway/              # OpenClaw adapter (placeholder)
├── templates/
│   └── medical/gp.template.json5  # Medical template
├── pnpm-workspace.yaml       # Monorepo config
└── package.json              # Root package.json
```

## Key Files to Edit
- **Framework:** `frameworks/claw/src/index.ts`
- **CLI:** `apps/cli/src/cli.ts`
- **Storage:** `packages/utils/src/storage.ts`
- **Types:** `packages/types/src/index.ts`
- **Template:** `templates/medical/gp.template.json5`

## Next Steps (Priority Order)
1. Connect CLI `create` command to FileStorage
2. Connect CLI `run` command to ClawFramework
3. Implement OpenClaw gateway adapter
4. Wire up React dashboard
5. End-to-end testing

## Git
```bash
# Check status
git status

# Commit progress
git add -A
git commit -m "feat: [description]"

# View log
git log --oneline
```

## Troubleshooting
- **TypeScript errors?** → `pnpm build` shows detailed errors
- **Build stuck?** → `rm -rf node_modules && pnpm install`
- **CLI not working?** → Make sure `pnpm build` passes first
- **Module not found?** → Check workspace references in package.json

## Reference
- OpenClaw source: `/opt/homebrew/lib/node_modules/openclaw/`
- Docs: `/opt/homebrew/lib/node_modules/openclaw/docs/`
- Architecture: `MEDCLAW_ARCHITECTURE.md` (parent dir)
- Implementation plan: `IMPLEMENTATION_START.md`
