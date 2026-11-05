#!/usr/bin/env bash
# Verify the existing build; never regenerate it between validation and deployment.
set -euo pipefail
cd "$(cd "$(dirname "$0")/.." && pwd)"

pnpm audit-rendering
pnpm audit-og-assets
pnpm audit-function-assets
pnpm bundle-check -- --skip-build

LH_PORT="${LH_PORT:-3069}"
LH_LOG="${TMPDIR:-/tmp}/episteme-verify-production-${LH_PORT}.log"
if command -v lsof >/dev/null 2>&1 && lsof -nP -iTCP:"$LH_PORT" -sTCP:LISTEN >/dev/null 2>&1; then
  echo "FAIL: port $LH_PORT is already in use"
  exit 1
fi
pnpm exec next start -p "$LH_PORT" >"$LH_LOG" 2>&1 &
server_pid=$!
cleanup() { kill "$server_pid" 2>/dev/null || true; wait "$server_pid" 2>/dev/null || true; }
trap cleanup EXIT
ready=0
for _ in $(seq 1 30); do
  if ! kill -0 "$server_pid" 2>/dev/null; then
    cat "$LH_LOG"
    exit 1
  fi
  if curl --fail --silent "http://127.0.0.1:${LH_PORT}" >/dev/null; then
    ready=1
    break
  fi
  sleep 1
done
if [ "$ready" != 1 ]; then
  cat "$LH_LOG"
  echo "FAIL: next start did not become ready"
  exit 1
fi
LH_BASE="http://127.0.0.1:${LH_PORT}" pnpm lighthouse
cleanup
trap - EXIT
CI=1 pnpm test:e2e:smoke
