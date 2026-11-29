#!/usr/bin/env bash
# Verify the existing build; never regenerate it between validation and deployment.
set -euo pipefail
cd "$(cd "$(dirname "$0")/.." && pwd)"

pnpm audit-rendering
pnpm audit-og-assets
pnpm audit-function-assets
pnpm bundle-check -- --skip-build

LH_PORT="${LH_PORT:-3069}"
if command -v lsof >/dev/null 2>&1 && lsof -nP -iTCP:"$LH_PORT" -sTCP:LISTEN >/dev/null 2>&1; then
  echo "FAIL: port $LH_PORT is already in use"
  exit 1
fi
if [ -n "${LH_ARTIFACT_DIR:-}" ]; then
  mkdir -p -- "$LH_ARTIFACT_DIR"
  LH_LOG="$LH_ARTIFACT_DIR/next-server.log"
else
  LH_LOG=$(mktemp "${TMPDIR:-/tmp}/episteme-verify-production.XXXXXX")
fi

server_pid=""
server_job_active() {
  # A signal trap can inherit a temporary IFS from the interrupted command.
  local job_pid IFS=$'\n'
  for job_pid in $(jobs -pr; jobs -ps); do
    [ "$job_pid" = "$1" ] && return 0
  done
  return 1
}

stop_server() {
  local pid="$server_pid"
  [ -n "$pid" ] || return 0
  local attempt
  if server_job_active "$pid"; then
    kill -TERM "$pid" 2>/dev/null || true
    for attempt in 1 2 3 4 5; do
      server_job_active "$pid" || break
      sleep 1
    done
  fi
  if server_job_active "$pid"; then
    printf 'Next.js server %s did not stop after SIGTERM; sending SIGKILL.\n' "$pid" >&2
    kill -KILL "$pid" 2>/dev/null || true
    sleep 1
  fi
  if server_job_active "$pid"; then
    printf 'FAIL: Next.js server %s is still active.\n' "$pid" >&2
    return 1
  fi
  wait "$pid" 2>/dev/null || true
  server_pid=""
}

finish() {
  local status=$?
  trap '' INT TERM
  if ! stop_server && [ "$status" -eq 0 ]; then status=1; fi
  if [ -z "${LH_ARTIFACT_DIR:-}" ]; then
    if [ "$status" -eq 0 ]; then
      rm -f -- "$LH_LOG" || true
    else
      printf 'Next.js server log: %s\n' "$LH_LOG" >&2
    fi
  fi
  exit "$status"
}
trap finish EXIT
trap 'exit 130' INT
trap 'exit 143' TERM

# Wait for Next itself; pnpm can exit before the child finishes shutting down.
# Clear any previous readiness marker before the background launch.
: >"$LH_LOG"
NO_COLOR=1 ./node_modules/.bin/next start -H 127.0.0.1 -p "$LH_PORT" >>"$LH_LOG" 2>&1 &
server_pid=$!
ready=0
for _ in $(seq 1 30); do
  if ! kill -0 "$server_pid" 2>/dev/null; then
    cat "$LH_LOG" >&2
    exit 1
  fi
  # Next logs readiness after binding its own listener and initializing its handlers.
  if grep -Eq '^ ✓ Ready in [0-9]+([.][0-9]+)?(ms|s)$' "$LH_LOG" &&
    curl --fail --silent --connect-timeout 1 --max-time 2 --noproxy '*' "http://127.0.0.1:${LH_PORT}" >/dev/null &&
    kill -0 "$server_pid" 2>/dev/null; then
    ready=1
    break
  fi
  sleep 1
done
if [ "$ready" != 1 ]; then
  cat "$LH_LOG" >&2
  echo "FAIL: next start did not become ready" >&2
  exit 1
fi
LH_BASE="http://127.0.0.1:${LH_PORT}" pnpm lighthouse
stop_server
CI=1 pnpm test:e2e:smoke
