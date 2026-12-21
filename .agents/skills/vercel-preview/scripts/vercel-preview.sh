#!/usr/bin/env bash
set -euo pipefail

# Wait for the Vercel preview deployment of the current branch's PR (or given PR number)
# and print STATUS, PR_URL, PREVIEW_URL, and INSPECTOR_URL.
#
# Usage:
#   .agents/skills/vercel-preview/scripts/vercel-preview.sh [pr-number] [--timeout SECONDS]

PR_NUMBER=""
TIMEOUT_SECONDS=180
POLL_INTERVAL=5

while [[ $# -gt 0 ]]; do
  case "$1" in
    --timeout)
      TIMEOUT_SECONDS="${2:-180}"
      shift 2
      ;;
    --interval)
      POLL_INTERVAL="${2:-5}"
      shift 2
      ;;
    -h|--help)
      sed -n '3,9p' "$0"
      exit 0
      ;;
    *)
      if [[ -z "$PR_NUMBER" ]]; then
        PR_NUMBER="$1"
      fi
      shift
      ;;
  esac
done

REPO="$(gh repo view --json nameWithOwner --jq .nameWithOwner)"
BRANCH="$(git branch --show-current)"
HEAD_SHA="$(git rev-parse HEAD)"

if [[ -z "$PR_NUMBER" ]]; then
  PR_NUMBER="$(gh pr list --head "$BRANCH" --state open --limit 1 --json number --jq '.[0].number // empty')"
fi

if [[ -z "$PR_NUMBER" ]]; then
  echo "STATUS=error"
  echo "MESSAGE=No open pull request found for branch '${BRANCH}'. Create a PR first." >&2
  exit 1
fi

PR_URL="$(gh pr view "$PR_NUMBER" --json url --jq .url)"
DEADLINE=$(( $(date +%s) + TIMEOUT_SECONDS ))

extract_preview_url() {
  local comments_json
  comments_json="$(gh api "repos/${REPO}/issues/${PR_NUMBER}/comments" --paginate 2>/dev/null || echo '[]')"

  # Primary: extract [Preview](https://...vercel.app) from the Vercel bot PR comment.
  local url
  url="$(printf '%s' "$comments_json" | jq -r '
    [.[] | select((.user.login // "") | test("^vercel(\\[bot\\])?$"; "i")) | .body]
    | last // ""
  ' | grep -oE '\[Preview\]\(https://[^)]+\)' | head -n 1 | sed -E 's/^\[Preview\]\((.*)\)$/\1/' || true)"

  if [[ -n "$url" ]]; then
    printf '%s' "$url"
    return 0
  fi

  # Fallback: check GitHub Deployments for this commit SHA.
  local dep_id
  dep_id="$(gh api "repos/${REPO}/deployments?sha=${HEAD_SHA}&per_page=10" \
    --jq '[.[] | select((.environment // "") | test("Preview"; "i"))][0].id // empty' 2>/dev/null || true)"
  if [[ -n "$dep_id" ]]; then
    url="$(gh api "repos/${REPO}/deployments/${dep_id}/statuses?per_page=5" \
      --jq '.[0].environment_url // empty' 2>/dev/null || true)"
    if [[ -n "$url" ]]; then
      printf '%s' "$url"
      return 0
    fi
  fi

  return 1
}

while true; do
  STATUS_JSON="$(gh api "repos/${REPO}/commits/${HEAD_SHA}/statuses" 2>/dev/null || echo '[]')"
  VERCEL_STATE="$(printf '%s' "$STATUS_JSON" | jq -r '[.[] | select(.context == "Vercel")][0].state // "waiting"')"
  INSPECTOR_URL="$(printf '%s' "$STATUS_JSON" | jq -r '[.[] | select(.context == "Vercel")][0].target_url // ""')"
  VERCEL_DESC="$(printf '%s' "$STATUS_JSON" | jq -r '[.[] | select(.context == "Vercel")][0].description // ""')"

  if [[ "$VERCEL_STATE" == "failure" || "$VERCEL_STATE" == "error" ]]; then
    echo "STATUS=failed"
    echo "PR_URL=${PR_URL}"
    echo "INSPECTOR_URL=${INSPECTOR_URL}"
    echo "DESCRIPTION=${VERCEL_DESC}"
    exit 1
  fi

  if [[ "$VERCEL_STATE" == "success" ]]; then
    PREVIEW_URL="$(extract_preview_url || true)"
    if [[ -n "$PREVIEW_URL" ]]; then
      echo "STATUS=ready"
      echo "PR_URL=${PR_URL}"
      echo "PREVIEW_URL=${PREVIEW_URL}"
      echo "INSPECTOR_URL=${INSPECTOR_URL}"
      exit 0
    fi
  fi

  NOW="$(date +%s)"
  if (( NOW >= DEADLINE )); then
    PREVIEW_URL="$(extract_preview_url || true)"
    echo "STATUS=timeout"
    echo "VERCEL_STATE=${VERCEL_STATE}"
    echo "PR_URL=${PR_URL}"
    echo "PREVIEW_URL=${PREVIEW_URL}"
    echo "INSPECTOR_URL=${INSPECTOR_URL}"
    exit 2
  fi

  sleep "$POLL_INTERVAL"
done
