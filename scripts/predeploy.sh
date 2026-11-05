#!/usr/bin/env bash
# Local mirror of CI `quality` + `build` (not Vercel deploy).
# Run on the committed tree you are about to push to main.
# Not a husky hook: production build + Lighthouse + Playwright are too
# heavy (and TBT too runner-sensitive) to block every local push.
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
cd "$root"

step() { printf '\n▶ %s\n' "$1"; }

step "Generated indexes are current"
pnpm gen-all
if [ -n "$(git status --porcelain)" ]; then
  git status --short
  git diff --exit-code || true
  echo "FAIL: pnpm gen-all left a dirty tree. Commit the generated files, then re-run."
  exit 1
fi

step "Quality (pnpm prepush)"
pnpm prepush

step "Production build"
pnpm build

step "Verify the production build"
bash scripts/verify-production-build.sh

printf '\nPASS: local quality + build gates match CI. Safe to push main.\n'
