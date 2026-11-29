import { mkdtempSync, mkdirSync, rmSync, symlinkSync, truncateSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { auditFunctionAssets } from "./function-assets-audit.mjs";

const catalogTraces = [
  "api/learning-targets/route.js.nft.json",
  "api/knowledge-continuum/planner/route.js.nft.json",
];

describe("server function asset budgets", () => {
  let root;
  let directory;
  beforeEach(() => {
    root = mkdtempSync(join(tmpdir(), "episteme-function-assets-"));
    directory = join(root, "server/app/example");
    mkdirSync(directory, { recursive: true });
    for (const name of catalogTraces) {
      const manifest = join(root, "server/app", name);
      trace(manifest, ["catalog.js"]);
      writeFileSync(join(dirname(manifest), "catalog.js"), "x");
    }
  });
  afterEach(() => rmSync(root, { recursive: true, force: true }));

  function trace(path, files) {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, JSON.stringify({ version: 1, files }));
  }

  function exampleTrace(files) {
    trace(join(directory, "page.js.nft.json"), files);
  }

  it("counts a shared target once while retaining its runtime data", () => {
    writeFileSync(join(directory, "article.mdx"), "article");
    symlinkSync("article.mdx", join(directory, "alias.mdx"));
    exampleTrace(["article.mdx", "alias.mdx"]);
    const result = auditFunctionAssets(root, 10);
    expect(result.errors).toEqual([]);
    expect(result.entries[0].bytes).toBe(7);
  });

  it("rejects an oversized uncompressed payload even when it compresses well", () => {
    writeFileSync(join(directory, "payload.bin"), Buffer.alloc(2048));
    exampleTrace(["payload.bin"]);
    expect(auditFunctionAssets(root, 1024).errors[0]).toContain("exceeds");
  });

  it("rejects a missing runtime file", () => {
    exampleTrace(["missing.mdx"]);
    expect(auditFunctionAssets(root, 1024).errors[0]).toContain("missing traced file");
  });

  it("prevents lightweight catalogs from regressing to a full source-content trace", () => {
    const catalog = join(root, "server/app", catalogTraces[0]);
    const file = join(dirname(catalog), "catalog.bin");
    writeFileSync(file, "");
    truncateSync(file, 13 * 1024 * 1024);
    trace(catalog, ["catalog.bin"]);
    expect(auditFunctionAssets(root).errors.join("\n")).toContain("12.00 MiB trace budget");
  });

  it.each(catalogTraces)("requires the catalog trace %s", (name) => {
    exampleTrace([]);
    rmSync(join(root, "server/app", name));
    expect(auditFunctionAssets(root).errors).toEqual([`${name}: missing required function trace`]);
  });

  it.each(catalogTraces)("rejects an empty required catalog trace %s", (name) => {
    exampleTrace([]);
    trace(join(root, "server/app", name), []);
    expect(auditFunctionAssets(root).errors).toEqual([`${name}: required function trace is empty`]);
  });

  it.each([{ files: "" }, { files: [""] }, { files: [42] }])(
    "rejects an invalid trace file list %j",
    ({ files }) => {
      exampleTrace(files);
      expect(auditFunctionAssets(root).errors).toEqual([
        "example/page.js.nft.json: invalid traced file list",
      ]);
    }
  );

  it("reports unreadable trace JSON as a trace error", () => {
    writeFileSync(join(directory, "page.js.nft.json"), "{");
    expect(auditFunctionAssets(root).errors).toEqual([
      "example/page.js.nft.json: cannot read function trace JSON",
    ]);
  });

  it("rejects traced directories and directory symlinks", () => {
    mkdirSync(join(directory, "asset"));
    symlinkSync("asset", join(directory, "asset-link"), "dir");
    exampleTrace(["asset", "asset-link"]);
    expect(auditFunctionAssets(root).errors).toEqual([
      "example/page.js.nft.json: traced path is not a file asset",
      "example/page.js.nft.json: traced path is not a file asset-link",
    ]);
  });

  it("rejects a build without function traces", () => {
    for (const name of catalogTraces) rmSync(join(root, "server/app", name));
    expect(auditFunctionAssets(root).errors).toContain("No server function traces found");
  });
});
