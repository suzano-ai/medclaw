# Pulse Desktop (Electron)

Electron wrapper for the MedClaw dashboard.

## Scripts

- `pnpm --filter @medclaw/pulse-desktop dev` — run the dashboard inside Electron in development
- `pnpm --filter @medclaw/pulse-desktop build` — build the renderer bundle and Electron main process
- `pnpm --filter @medclaw/pulse-desktop start` — launch Electron against the latest build

## Architecture

- Reuses `apps/dashboard` as the renderer UI
- Electron main process lives in `src-electron/`
- Production renderer output is emitted to `dist-renderer/`
- Electron main process output is emitted to `dist-electron/`
