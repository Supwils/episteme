import { mkdtempSync, mkdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { auditVercelOutput } from "./vercel-output-audit.mjs";

describe("the actual Vercel deployment payload", () => {
  let root;
  let output;
  // The caller's NEXT_DIST_DIR must not redirect this self-contained fixture.
  function audit(budget) {
    return auditVercelOutput(root, output, budget, join(root, ".next"));
  }
  function write(name, value) {
    const path = join(root, name);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, typeof value === "string" ? value : JSON.stringify(value));
  }
  function configure(route, filePathMap) {
    const directory = `.vercel/output/functions/${route}.func`;
    write(`${directory}/index.js`, "exports.handler = () => {};");
    write(`${directory}/.vc-config.json`, {
      runtime: "nodejs22.x",
      handler: "index.js",
      filePathMap,
    });
  }
  beforeEach(() => {
    root = mkdtempSync(join(tmpdir(), "episteme-vercel-output-"));
    output = join(root, ".vercel/output");
    write(".vercel/output/config.json", { version: 3, routes: [] });
    write("public/sw.js", "worker");
    write(".vercel/output/static/sw.js", "worker");
    write(".next/static/chunks/app.js", "application");
    write(".vercel/output/static/_next/static/chunks/app.js", "application");
    write("generated/corpus.txt", "正文");
    write("generated/corpus-meta.json", "{}");
    const corpus = {
      "generated/corpus.txt": "generated/corpus.txt",
      "generated/corpus-meta.json": "generated/corpus-meta.json",
    };
    configure("api/search", corpus);
    symlinkSync("api/search.func", join(output, "functions/search.func"));
    write("assets/og/fonts.json", [{ file: "font.ttf", license: "LICENSE.txt" }]);
    write("assets/og/font.ttf", "font bytes");
    write("assets/og/LICENSE.txt", "license");
    write("node_modules/@resvg/resvg-wasm/index_bg.wasm", "wasm");
    write("node_modules/harfbuzzjs/hb.wasm", "shaping wasm");
    write("node_modules/harfbuzzjs/LICENSE", "shaping license");
    configure(
      "api/og",
      Object.fromEntries(
        [
          "assets/og/font.ttf",
          "assets/og/LICENSE.txt",
          "node_modules/@resvg/resvg-wasm/index_bg.wasm",
          "node_modules/harfbuzzjs/hb.wasm",
          "node_modules/harfbuzzjs/LICENSE",
        ].map((name) => [name, name])
      )
    );
  });
  afterEach(() => rmSync(root, { recursive: true, force: true }));

  it("accepts function aliases and hydrates upload-time filePathMap sources", () => {
    const result = audit();
    expect(result.errors).toEqual([]);
    expect(result.functionCount).toBe(3);
    expect(result.uniqueFunctions).toBe(2);
    expect(audit().fingerprint).toBe(result.fingerprint);
  });

  it("fingerprints pre-rendered pages, fallback files and routing metadata", () => {
    const initial = audit().fingerprint;
    write(".vercel/output/static/article.html", "<h1>Published article</h1>");
    const page = audit().fingerprint;
    expect(page).not.toBe(initial);
    write(".vercel/output/functions/article.prerender-fallback.html", "fallback");
    const fallback = audit().fingerprint;
    expect(fallback).not.toBe(page);
    write(".vercel/output/functions/article.prerender-config.json", { expiration: false });
    const metadata = audit().fingerprint;
    expect(metadata).not.toBe(fallback);
    write(".vercel/output/static/article.html", "<h1>Changed article</h1>");
    const changedPage = audit().fingerprint;
    expect(changedPage).not.toBe(metadata);
    write(".vercel/output/static/examples.func/data.json", { value: 1 });
    expect(audit().fingerprint).not.toBe(changedPage);
  });

  it("reports directory cycles without recursing indefinitely", () => {
    mkdirSync(join(output, "functions/nested"));
    symlinkSync("..", join(output, "functions/nested/parent"));
    expect(audit().errors.some((error) => error.includes("directory cycle"))).toBe(true);
  });

  it("rejects runtime data omitted from the upload map even though the source exists", () => {
    configure("api/search", {});
    expect(audit().errors).toContain(
      "api/search: required runtime asset differs or is missing: generated/corpus.txt"
    );
  });

  it("rejects missing mapped bytes rather than counting only the launcher", () => {
    rmSync(join(root, "generated/corpus.txt"));
    expect(audit().errors).toContain("api/search.func: missing packaged file generated/corpus.txt");
  });

  it("counts mapped runtime bytes against the final function budget", () => {
    write("generated/corpus.txt", "x".repeat(2048));
    expect(
      audit(1024).errors.some((error) => /api\/search\.func: packaged bytes/.test(error))
    ).toBe(true);
  });

  it("keeps the complete OG payload budget separate from its NFT input budget", () => {
    const config = JSON.parse(
      readFileSync(join(output, "functions/api/og.func/.vc-config.json"), "utf8")
    );
    write("generated/corpus.txt", "x".repeat(21 * 1024 * 1024));
    configure("api/search", {
      ...config.filePathMap,
      "generated/corpus.txt": "generated/corpus.txt",
      "generated/corpus-meta.json": "generated/corpus-meta.json",
    });
    rmSync(join(output, "functions/api/og.func"), { recursive: true });
    symlinkSync("search.func", join(output, "functions/api/og.func"));
    const result = audit(22 * 1024 * 1024);
    expect(result.errors).toEqual([]);
    expect(result.uniqueFunctions).toBe(1);
    expect(result.ogBytes).toBeGreaterThan(20 * 1024 * 1024);
    expect(audit(20 * 1024 * 1024).errors).toContain(
      `api/og.func: packaged bytes ${result.ogBytes} exceed ${20 * 1024 * 1024}`
    );
  });

  it("rejects stale deployed chunks and worker bytes", () => {
    write(".vercel/output/static/sw.js", "old worker");
    write(".vercel/output/static/_next/static/chunks/app.js", "old app");
    expect(audit().errors).toEqual([
      "Packaged static asset differs: sw.js",
      "Packaged static asset differs: _next/static/chunks/app.js",
    ]);
  });

  it("rejects a missing entrypoint and a changed OG runtime", () => {
    const path = ".vercel/output/functions/api/og.func/.vc-config.json";
    const config = JSON.parse(readFileSync(join(root, path), "utf8"));
    write(path, { ...config, runtime: "edge", entrypoint: "missing.js" });
    const result = audit();
    expect(
      result.errors.some((error) => error.includes("Function entrypoint is not packaged"))
    ).toBe(true);
    expect(result.errors).toContain("Packaged OG function must use Node");
  });
});
