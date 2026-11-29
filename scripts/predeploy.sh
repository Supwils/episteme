#!/usr/bin/env bash
# Local mirror of CI `quality` + `build` (not Vercel deploy).
# The release check requires a clean checkout; --working-tree also accepts local edits.
# Not a husky hook: production build + Lighthouse + Playwright are too
# heavy (and TBT too runner-sensitive) to block every local push.
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
cd "$root"

step() { printf '\n▶ %s\n' "$1"; }

require_clean_worktree() {
  local status
  status=$(git status --porcelain --untracked-files=all)
  if [ -n "$status" ]; then
    printf '%s\n' "$status"
    printf 'FAIL: %s\n' "$1"
    exit 1
  fi
}

if [ "$#" -eq 0 ]; then
  require_clean_worktree "release verification requires a clean working tree."
  step "Generated indexes are current in the release checkout"
  pnpm gen-all
  require_clean_worktree "pnpm gen-all changed the working tree."
elif [ "$#" -eq 1 ] && [ "$1" = "--working-tree" ]; then
  step "Generated indexes match the current working tree"
  node scripts/check-generated-worktree.mjs
else
  echo "Usage: bash scripts/predeploy.sh [--working-tree]" >&2
  exit 2
fi

step "Quality (pnpm prepush)"
pnpm prepush

step "Production build"
EPISTEME_CHECK_GENERATED_WORKTREE=1 pnpm build

step "Verify the production build"
bash scripts/verify-production-build.sh

printf '\nPASS: local quality and production build checks passed.\n'
