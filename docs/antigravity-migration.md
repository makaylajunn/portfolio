# Migrate this portfolio from Cursor to Google Antigravity

**Goal:** Keep **GitHub + Vercel + makaylajun.com** as source of truth. Move editor/agent context into the repo and Antigravity’s import flow so you do not lose landing specs or rules.

---

## Before you leave Cursor

### 1. Land or note open pull requests

| PR | What | Suggested action |
|----|------|------------------|
| [#3](https://github.com/makaylajunn/portfolio-v01/pull/3) | Desktop Florian-style `data-scene` hero/work scroll | Merge to `main` when QA passes, or continue branch in Antigravity |
| [#4](https://github.com/makaylajunn/portfolio-v01/pull/4) | Mobile hero (portrait-first, icons, viewport) | Merge to `main` when QA passes |

**Production today:** `main` has merged landing (#1) + Next security (#2). #3 and #4 are preview-only until merged.

### 2. Clone repo locally (if you have not already)

```bash
git clone https://github.com/makaylajunn/portfolio-v01.git
cd portfolio-v01
npm install
npm run dev
```

Antigravity should open this folder as the workspace.

### 3. Copy Project Library into the repo

These files live in **Cursor’s Project store** today. After sync into `docs/` in the repo (see below), attach or @-mention them in Antigravity:

- `docs/landing-spec.md` — hero, scroll, mobile/desktop behavior, Figma nodes
- `docs/prompting-scroll-and-motion.md` — glossary + prompt templates
- `docs/florian-scroll-analysis.md` — reference for desktop scene pattern (optional)
- `docs/antigravity-migration.md` — this file

**Already in the repo (no migration needed):**

- `AGENTS.md` — Next.js agent rules (works in Antigravity as-is)
- `.cursor/rules/design-system.mdc` — import via Antigravity migration (see below)

---

## In Antigravity (official Cursor import)

Docs: [Migrate from Cursor](https://antigravity.google/docs/migration/cursor/)

1. Open Antigravity with **`portfolio-v01`** as the workspace.
2. Run migration in any of these ways:
   - Home → **Bring over my setup from other Agentic Developer Tools**, or
   - Chat: **`/migrate-agent-settings`**, or
   - Say: **“Import my setup from Cursor into Antigravity.”**
3. Confirm import of:
   - **MCP** from `~/.cursor/mcp.json` and/or `.cursor/mcp.json`
   - **Rules** from `.cursor/rules/*.mdc` → converted to plugin rules (non-destructive; `.cursor/` unchanged)
4. Fill in **plugin variables** for any MCP secrets on the Plugins page, then enable the plugin.

**Carries over without conversion:**

- `AGENTS.md` at repo root (both tools read it)
- `.agents/skills/` if you add skills later

**Does *not* auto-migrate:**

- Cursor **user rules** from the UI (copy important ones into `AGENTS.md` or `.agents/rules/` manually)
- This Project’s **Library** (unless copied into `docs/` in git)
- **Figma MCP** — re-auth in Antigravity after MCP import

---

## Day-one workflow in Antigravity

1. **Model:** Pick Gemini (or your preferred model) in Antigravity settings.
2. **First message template** for landing work:

```
Read AGENTS.md and docs/landing-spec.md. Touch-only change: …
Desktop only (hover: hover): …
Figma: OrQnC0sAwZ1qEf5ws64wMZ node …
```

3. **Dev loop:** `npm run dev` → edit → `npm run build` → `git push` → Vercel deploys `main`.
4. **Element references:** local DevTools outerHTML / class names; Figma links; `docs/prompting-scroll-and-motion.md` for scroll vocabulary.

---

## What you are leaving behind (Cursor-only)

| Cursor | Replacement |
|--------|-------------|
| Grok Build cloud agents / this Project chat | Antigravity agent + local git |
| Project Library store | `docs/` in GitHub |
| Worker PR automation | You merge PRs on GitHub (or Antigravity + `gh`) |
| Try Live / preview from agent VM | Vercel preview per branch + local dev |

---

## Checklist (printable)

- [ ] Merge or consciously defer PR #3 and #4
- [ ] `docs/` synced in repo from Library
- [ ] Antigravity: `/migrate-agent-settings` with repo open
- [ ] Figma MCP authorized in Antigravity
- [ ] `npm run dev` works locally
- [ ] Paste critical Cursor **user rules** into `AGENTS.md` if any are not in repo
- [ ] Bookmark Figma file + key node ids from `landing-spec.md`

---

## Support links

- Repo: https://github.com/makaylajunn/portfolio-v01  
- Production: https://makaylajun.com (Vercel, branch `main`)  
- Antigravity migration: https://antigravity.google/docs/migration/cursor/