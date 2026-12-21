---
name: vercel-preview
description: >-
  Publish changes from a remote/cloud Antigravity session to a feature branch and
  GitHub PR, wait for Vercel to finish building the latest commit, and deliver
  the live Vercel Preview URL as a clickable preview card instead of
  localhost:3000. Use whenever completing or updating user-visible changes in a
  cloud session on this repository.
---

# Vercel Preview Workflow (Cloud Sessions)

Use this workflow after verifying changes (lint, typecheck, and internal browser
checks) whenever you are running in a remote/cloud session where the user cannot
reach `http://localhost:3000`.

## Rules

- **Never** bookmark or send `http://localhost:3000` as a user preview in a
  remote/cloud session.
- **Never** push directly to `main`. Always use a descriptive feature branch and
  a Pull Request targeting `main`.
- Wait for the Vercel deployment of the latest pushed `HEAD` commit to reach
  `success` before handing the preview link to the user.

## Steps

1. **Ensure you are on a feature branch** (create one from latest `origin/main`
   if currently on `main`):

   ```bash
   git checkout -b <type>/<short-topic>
   ```

2. **Commit and push** your verified changes:

   ```bash
   git add <files>
   git commit -m "<concise commit message>"
   git push -u origin "$(git branch --show-current)"
   ```

3. **Create or reuse the Pull Request** for the current branch:

   ```bash
   gh pr view --json number,url 2>/dev/null || \
     gh pr create --base main --head "$(git branch --show-current)" \
       --title "<PR title>" --body "<short summary>"
   ```

   *(If `gh pr create` returns HTTP 403 due to read-only GraphQL egress, fall
   back to the REST API: `gh api -X POST repos/{owner}/{repo}/pulls -f title="..." -f body="..." -f head="<branch>" -f base=main`.)*

4. **Wait for Vercel deployment and retrieve the live Preview URL** using the
   bundled helper script:

   ```bash
   .agents/skills/vercel-preview/scripts/vercel-preview.sh
   ```

   The script auto-detects the open PR for the current branch (or accepts a PR
   number as its first argument), polls GitHub commit statuses for `HEAD` until
   Vercel reports `success`, extracts the exact `https://*.vercel.app` URL from
   the `vercel[bot]` PR comment (with Deployments API fallback), and prints:

   ```text
   STATUS=ready
   PR_URL=https://github.com/...
   PREVIEW_URL=https://...vercel.app
   INSPECTOR_URL=https://vercel.com/...
   ```

   If `STATUS=failed`, inspect the build error (and run `npm run build` locally
   to reproduce and fix) before pushing again.

5. **Deliver clickable preview cards to the user**:
   - Create/update a `.url.json` artifact with `UserFacing: true` pointing to
     `PREVIEW_URL` (e.g., `Vercel Live Preview.url.json`).
   - Create/update a `.url.json` artifact with `UserFacing: true` pointing to
     `PR_URL` (e.g., `GitHub Pull Request.url.json`).
   - Remove any `localhost` `.url.json` bookmark if one exists.

## Follow-up Edits on the Same PR

When the user requests tweaks in the same chat:

1. Commit and push to the same feature branch.
2. Re-run `.agents/skills/vercel-preview/scripts/vercel-preview.sh` so it waits
   for the **new** commit SHA's Vercel deployment to finish.
3. Confirm in chat that the live Vercel preview has updated (and update the
   preview `.url.json` if the URL changed).
