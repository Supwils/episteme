import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { lstatSync, readFileSync, readlinkSync } from "node:fs";

function gitPaths(...args) {
  const output = execFileSync("git", ["ls-files", "-z", ...args], { maxBuffer: 32 * 1024 * 1024 });
  return new TextDecoder("utf-8", { fatal: true }).decode(output).split("\0").filter(Boolean);
}

function snapshot() {
  const entries = new Map();
  // Deleted tracked paths may now sit beneath a replacement symlink.
  const deleted = new Set(gitPaths("--deleted"));
  for (const path of gitPaths("--cached", "--others", "--exclude-standard")) {
    if (deleted.has(path)) continue;
    const stat = lstatSync(path);
    if (stat.isSymbolicLink()) {
      entries.set(path, `link:${readlinkSync(path, { encoding: "hex" })}`);
    } else if (stat.isFile()) {
      const digest = createHash("sha256").update(readFileSync(path)).digest("hex");
      entries.set(path, `${stat.mode & 0o100 ? "100755" : "100644"}:${digest}`);
    } else {
      throw new Error(`Cannot check non-file Git entry: ${path}`);
    }
  }
  return entries;
}

const args = process.argv.slice(2);
const prebuild = args[0] === "--prebuild";
if (args.length > 1 || (args.length === 1 && !prebuild)) {
  console.error("Usage: node scripts/check-generated-worktree.mjs [--prebuild]");
  process.exit(2);
}

const check = !prebuild || process.env.EPISTEME_CHECK_GENERATED_WORKTREE === "1";
const before = check ? snapshot() : null;
execFileSync("pnpm", ["gen-all"], { stdio: "inherit" });

if (before) {
  const after = snapshot();
  const changed = [...new Set([...before.keys(), ...after.keys()])].filter(
    (path) => before.get(path) !== after.get(path)
  );
  if (changed.length) {
    console.error("FAIL: pnpm gen-all changed the working tree. Review the regenerated files:");
    for (const path of changed.sort()) console.error(JSON.stringify(path));
    process.exitCode = 1;
  }
}
