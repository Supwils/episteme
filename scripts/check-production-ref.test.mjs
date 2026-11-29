import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

const guard = fileURLToPath(new URL("./check-production-ref.mjs", import.meta.url));
const currentSha = "a".repeat(40);
const olderSha = "b".repeat(40);
const originMain = `${currentSha}\trefs/heads/main\n`;

describe("production commit guard", () => {
  let bin;

  beforeEach(() => {
    bin = mkdtempSync(join(tmpdir(), "episteme-deploy-ref-"));
    writeFileSync(
      join(bin, "git"),
      `#!/bin/sh
[ "$*" = 'ls-remote --exit-code --refs origin refs/heads/main' ] || exit 99
printf '%s' "$TEST_ORIGIN_OUTPUT"
exit "$TEST_ORIGIN_STATUS"
`,
      { mode: 0o755 }
    );
  });

  afterEach(() => rmSync(bin, { recursive: true, force: true }));

  function check({ sha = currentSha, output = originMain, status = 0 } = {}) {
    return spawnSync(process.execPath, [guard], {
      env: {
        ...process.env,
        PATH: `${bin}:${process.env.PATH}`,
        GITHUB_SHA: sha,
        TEST_ORIGIN_OUTPUT: output,
        TEST_ORIGIN_STATUS: String(status),
      },
      encoding: "utf8",
    });
  }

  it("accepts the checked-out commit when it is the remote main tip", () => {
    const result = check();
    expect(result.status).toBe(0);
    expect(result.stdout).toContain(`Verified production commit ${currentSha}`);
  });

  it("rejects a rerun for a superseded commit", () => {
    const result = check({ sha: olderSha });
    expect(result.status).toBe(1);
    expect(result.stderr).toContain(`this run is for ${olderSha}`);
    expect(result.stderr).toContain(`is ${currentSha}`);
  });

  it("fails closed when the remote lookup exits nonzero", () => {
    const result = check({ status: 128 });
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("could not read origin refs/heads/main");
  });

  it("rejects a response that reports a different ref", () => {
    const result = check({ output: `${currentSha}\trefs/heads/release\n` });
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("did not return a valid SHA");
  });

  it("rejects a missing run SHA", () => {
    const result = check({ sha: "" });
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("GITHUB_SHA must be the full commit SHA");
  });
});
