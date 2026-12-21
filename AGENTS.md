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

## Cloud preview workflow (Vercel)

When running in a remote/cloud Antigravity session (not on the user's local computer):

- **Never** send or bookmark `http://localhost:3000` (`.url.json` or chat link) as a preview for the user—their browser cannot reach the remote VM's `localhost`. Keep `localhost:3000` strictly for internal agent verification (e.g. via the browser subagent).
- **Always deliver a live Vercel Preview link** after completing and verifying changes so the user can test live in their browser:
  1. Work on a feature branch (never push directly to `main`), commit your changes, and push (`git push -u origin <branch>`).
  2. Open a GitHub Pull Request against `main` (or reuse the existing open PR for the current branch).
  3. Run `.agents/skills/vercel-preview/scripts/vercel-preview.sh` (see `.agents/skills/vercel-preview/SKILL.md`) to wait for Vercel to finish deploying the latest commit and retrieve the exact `https://*.vercel.app` Preview URL.
  4. Bookmark the live **Vercel Preview URL** (and the PR URL) as user-facing `.url.json` artifacts (`UserFacing: true`) so the user gets a clickable preview card right in chat.
  5. On follow-up edits in the same conversation, push to the same branch and re-run the script so the user knows when the updated Vercel preview is live.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
