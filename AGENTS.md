<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Design system

Before creating or editing UI, read `.cursor/rules/design-system.mdc` (typography, hierarchy, icon sizes, color, spacing, motion, responsive and accessibility standards). Tokens live in `app/globals.css`.

## Cursor Cloud specific instructions

Cloud agents use `.cursor/environment.json`: `npm ci` on build and a shared dev server on port 3000 (`npm run dev -- --hostname 0.0.0.0 --port 3000`).

- After UI changes, run `npm run lint` and spot-check in the forwarded dev server when possible.
- `npm run build` may stop on a Next.js security advisory nudge; run it once more if that happens, or run lint + dev preview instead for small changes.
- No `.env` secrets are required for local/cloud dev (Google Analytics ID is in code).
- Commit paths for case studies live under `public/work/` and components under `components/case-study/`.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
