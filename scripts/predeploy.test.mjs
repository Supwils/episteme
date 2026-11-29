import { execFileSync, spawnSync } from "node:child_process";
import {
  chmodSync,
  copyFileSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

describe("local CI generation gate", () => {
  let temp, root, bin, log;
  const write = (name, content) => writeFileSync(join(root, name), content);
  const git = (...args) => execFileSync("git", args, { cwd: root });
  const run = (command, ...args) =>
    spawnSync(command, args, {
      cwd: root,
      encoding: "utf8",
      env: {
        ...process.env,
        PATH: `${bin}:${process.env.PATH}`,
        CALLS: log,
        EPISTEME_CHECK_GENERATED_WORKTREE: "",
      },
    });
  const check = (...flags) => run("bash", "scripts/predeploy.sh", ...flags);

  beforeEach(() => {
    temp = mkdtempSync(join(tmpdir(), "episteme CI "));
    root = join(temp, "repo");
    bin = join(temp, "bin");
    log = join(temp, "calls");
    mkdirSync(join(root, "scripts"), { recursive: true });
    mkdirSync(bin);
    git("init", "--quiet");
    for (const name of ["predeploy.sh", "check-generated-worktree.mjs"])
      copyFileSync(new URL(name, import.meta.url), join(root, "scripts", name));
    write("scripts/verify-production-build.sh", 'echo verify >> "$CALLS"\n');
    writeFileSync(
      join(bin, "pnpm"),
      `#!/bin/sh
set -eu
echo "$1" >> "$CALLS"
case "$1" in
  gen-all) sh generate.sh ;;
  build)
    node scripts/check-generated-worktree.mjs --prebuild
    echo compile >> "$CALLS"
    printf 'generated Next types' > next-env.d.ts
    ;;
esac
`
    );
    chmodSync(join(bin, "pnpm"), 0o755);
    write(".gitignore", "/generated/\n");
    write("old index", "version 1");
    write("next-env.d.ts", "existing Next types");
    git("add", ".");
    // Already-dirty tracked and untracked inputs must participate in both snapshots.
    write("old index", "version 2");
    write("未提交 entry", "pending");
    symlinkSync("old index", join(root, "link"));
    write("generate.sh", "mkdir -p generated\necho rebuilt > generated/ignored\n");
  });
  afterEach(() => rmSync(temp, { recursive: true, force: true }));

  it("accepts ready local changes and preserves the exact Git index", () => {
    const index = readFileSync(join(root, ".git", "index"));
    expect(check("--working-tree").status).toBe(0);
    expect(readFileSync(log, "utf8")).toBe("gen-all\nprepush\nbuild\ngen-all\ncompile\nverify\n");
    expect(readFileSync(join(root, "next-env.d.ts"), "utf8")).toBe("generated Next types");
    expect(readFileSync(join(root, ".git", "index"))).toEqual(index);
  });

  it("stops before quality on byte, mode, deletion, addition or symlink drift", () => {
    write("executable", "same content");
    write(
      "generate.sh",
      `printf 'version 3' > 'old index'
rm '未提交 entry'
touch 'new index'
chmod +x executable
rm link && ln -s 'new index' link
`
    );
    const result = check("--working-tree");
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("FAIL: pnpm gen-all changed the working tree.");
    for (const path of ["old index", "未提交 entry", "new index", "executable", "link"])
      expect(result.stderr).toContain(JSON.stringify(path));
    expect(readFileSync(log, "utf8")).toBe("gen-all\n");
  });

  it("stops before compilation when prebuild regenerates an index differently", () => {
    write(
      "generate.sh",
      `mkdir -p generated
if [ -f generated/first-run ]; then printf 'version 3' > 'old index'; fi
touch generated/first-run
`
    );
    const result = check("--working-tree");
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("FAIL: pnpm gen-all changed the working tree.");
    expect(result.stderr).toContain(JSON.stringify("old index"));
    expect(readFileSync(log, "utf8")).toBe("gen-all\nprepush\nbuild\ngen-all\n");
  });

  it("allows a plain build to refresh stale indexes", () => {
    write("generate.sh", "printf 'version 3' > 'old index'\n");
    expect(run("pnpm", "build").status).toBe(0);
    expect(readFileSync(log, "utf8")).toBe("build\ngen-all\ncompile\n");
    expect(readFileSync(join(root, "old index"), "utf8")).toBe("version 3");
  });

  it("rejects unsupported commands without invoking pnpm", () => {
    const result = run(process.execPath, "scripts/check-generated-worktree.mjs", "lint");
    expect(result.status).toBe(2);
    expect(result.stderr).toContain(
      "Usage: node scripts/check-generated-worktree.mjs [--prebuild]"
    );
    expect(existsSync(log)).toBe(false);
  });

  it("rejects a dirty release checkout before running generation", () => {
    write("generate.sh", "printf 'version 3' > 'old index'\n");
    const result = check();
    expect(result.status).toBe(1);
    expect(result.stdout).toContain("FAIL: release verification requires a clean working tree.");
    expect(existsSync(log)).toBe(false);
    expect(readFileSync(join(root, "old index"), "utf8")).toBe("version 2");
  });
});
