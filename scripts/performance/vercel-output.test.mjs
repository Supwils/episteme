import { mkdtempSync, mkdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { auditVercelOutput } from "./vercel-output-audit.mjs";

describe("the actual Vercel deployment payload", () => {
  let root;
  let output;
  const corpus = {
    "generated/corpus.txt": "generated/corpus.txt",
    "generated/corpus-meta.json": "generated/corpus-meta.json",
  };
  const titleIndex = "public/search-index.json";
  const imageManifest = "public/images/manifest.json";
  const articleWorker = "arts/foundations/[slug]";
  const learningTargets = "api/learning-targets";
  const learningWorker = "api/daily/home";
  const learningModule = `.next/server/app/${learningTargets}/route.js`;
  const spriteRoutes = ["sprites/seals.svg", "sprites/plates.svg"];
  // The caller's NEXT_DIST_DIR must not redirect this self-contained fixture.
  function audit(budget, nextFolder = ".next") {
    return auditVercelOutput(root, output, budget, join(root, nextFolder));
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
  function prerenderFallback(route, fsPath = `${basename(route)}.prerender-fallback.body`) {
    write(`.vercel/output/functions/${route}.prerender-config.json`, {
      type: "Prerender",
      expiration: false,
      fallback: { type: "FileFsRef", fsPath },
    });
  }
  beforeEach(() => {
    root = mkdtempSync(join(tmpdir(), "episteme-vercel-output-"));
    output = join(root, ".vercel/output");
    write(".vercel/output/config.json", { version: 3, routes: [] });
    write("public/sw.js", "worker");
    write(".vercel/output/static/sw.js", "worker");
    write(titleIndex, { docs: [] });
    write(".vercel/output/static/search-index.json", { docs: [] });
    configure("daily", { [titleIndex]: titleIndex });
    symlinkSync("daily.func", join(output, "functions/random.func"));
    write(learningModule, "compiled learning targets handler");
    configure(learningWorker, { [learningModule]: learningModule });
    symlinkSync("daily/home.func", join(output, `functions/${learningTargets}.func`));
    for (const [route, body] of [
      ["robots.txt", "User-Agent: *\nAllow: /\n"],
      ["sitemap.xml", "<urlset><url><loc>https://example.com/</loc></url></urlset>"],
    ]) {
      write(`.next/server/app/${route}.body`, body);
      write(`.vercel/output/functions/${route}.prerender-fallback.body`, body);
      symlinkSync("daily.func", join(output, `functions/${route}.func`));
      prerenderFallback(route);
    }
    for (const route of spriteRoutes) {
      const id = basename(route, "s.svg");
      const body = `<svg><symbol id="${id}-philosophy"/></svg>`;
      write(`.next/server/app/${route}.body`, body);
      write(`.vercel/output/functions/${route}.prerender-fallback.body`, body);
      symlinkSync("../daily.func", join(output, `functions/${route}.func`));
      prerenderFallback(route);
    }
    const images = { wave: { width: 1200, height: 800 } };
    write(imageManifest, images);
    write(".vercel/output/static/images/manifest.json", images);
    configure(articleWorker, { [imageManifest]: imageManifest });
    write(".vercel/output/functions/arts/methods/[slug].prerender-config.json", {
      expiration: false,
    });
    symlinkSync("../foundations/[slug].func", join(output, "functions/arts/methods/[slug].func"));
    write(".next/static/chunks/app.js", "application");
    write(".vercel/output/static/_next/static/chunks/app.js", "application");
    write("generated/corpus.txt", "正文");
    write("generated/corpus-meta.json", "{}");
    configure("api/search", { ...corpus, [titleIndex]: titleIndex });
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
    expect(result.functionCount).toBe(13);
    expect(result.uniqueFunctions).toBe(5);
    expect(audit().fingerprint).toBe(result.fingerprint);
  });

  it("changes the fingerprint when two aliases swap packaged targets", () => {
    const first = join(output, "functions/first.func");
    const second = join(output, "functions/second.func");
    symlinkSync("api/search.func", first);
    symlinkSync("api/og.func", second);
    const original = audit();
    expect(original.errors).toEqual([]);
    expect(audit().fingerprint).toBe(original.fingerprint);

    rmSync(first);
    rmSync(second);
    symlinkSync("api/og.func", first);
    symlinkSync("api/search.func", second);
    const swapped = audit();
    expect(swapped.errors).toEqual([]);
    expect(swapped.uniqueFunctions).toBe(original.uniqueFunctions);
    expect(swapped.fingerprint).not.toBe(original.fingerprint);
  });

  it("requires the learning targets module in its packaged alias", () => {
    expect(audit().errors).toEqual([]);
    const alias = join(output, `functions/${learningTargets}.func`);
    rmSync(alias);
    const error = `${learningTargets}: required runtime asset differs or is missing: ${learningModule}`;
    expect(audit().errors).toEqual([error]);
    symlinkSync("../daily.func", alias);
    expect(audit().errors).toEqual([error]);
  });

  it("rejects stale packaged bytes for the learning targets module", () => {
    write("stale-learning-targets.js", "previous learning targets handler");
    configure(learningWorker, { [learningModule]: "stale-learning-targets.js" });
    expect(audit().errors).toEqual([
      `${learningTargets}: required runtime asset differs or is missing: ${learningModule}`,
    ]);
  });

  it("uses the selected Next output directory for the learning targets module", () => {
    const folder = ".next-selected";
    symlinkSync(".next", join(root, folder));
    const selectedModule = `${folder}/server/app/${learningTargets}/route.js`;
    configure(learningWorker, { [selectedModule]: selectedModule });
    expect(audit(undefined, folder).errors).toEqual([]);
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

  it("requires referenced prerender bodies in ordinary page and API packages", () => {
    for (const [route, file] of [
      ["index", "index.prerender-fallback.html"],
      ["api/knowledge-continuum/coverage", "coverage.prerender-fallback.body"],
    ]) {
      prerenderFallback(route, file);
      expect(audit().errors.join("\n")).toContain(
        route + ": cannot verify packaged prerender fallback"
      );
      write(`.vercel/output/functions/${dirname(route)}/${file}`, "prerendered response");
    }
    write(".vercel/output/functions/no-static-response.prerender-config.json", {
      type: "Prerender",
      fallback: null,
    });
    expect(audit().errors).toEqual([]);
  });

  it("compares the referenced packaged metadata fallback with the Next body", () => {
    const body = readFileSync(join(root, ".next/server/app/sitemap.xml.body"), "utf8");
    write(".vercel/output/functions/sitemap.xml.prerender-fallback.body", "<urlset />");
    expect(audit().errors).toContain("sitemap.xml: packaged metadata fallback differs from Next");
    write(".vercel/output/functions/active-sitemap.body", body);
    prerenderFallback("sitemap.xml", "active-sitemap.body");
    expect(audit().errors).toEqual([]);
  });

  it("rejects missing and dangling packaged metadata fallbacks", () => {
    rmSync(join(output, "functions/sitemap.xml.prerender-fallback.body"));
    symlinkSync("missing.body", join(output, "functions/robots-active.body"));
    prerenderFallback("robots.txt", "robots-active.body");
    expect(audit().errors).toEqual(
      expect.arrayContaining([
        expect.stringContaining("sitemap.xml: cannot verify packaged metadata fallback"),
        expect.stringContaining("robots.txt: cannot verify packaged metadata fallback"),
      ])
    );
  });

  it("rejects packaged metadata fallback paths outside the Vercel output", () => {
    const robots = ".next/server/app/robots.txt.body";
    prerenderFallback("robots.txt", join(root, robots));
    expect(audit().errors).toContain(
      "robots.txt: cannot verify packaged metadata fallback: expected a relative file reference"
    );
    const outside = `../../../${robots}`;
    prerenderFallback("robots.txt", outside);
    expect(audit().errors).toContain(
      "robots.txt: cannot verify packaged metadata fallback: path escapes the Vercel output"
    );
    symlinkSync(outside, join(output, "functions/robots-active.body"));
    prerenderFallback("robots.txt", "robots-active.body");
    expect(audit().errors).toContain(
      "robots.txt: cannot verify packaged metadata fallback: path escapes the Vercel output"
    );
  });

  it("requires the packaged metadata route even when its fallback remains", () => {
    rmSync(join(output, "functions/robots.txt.func"));
    expect(audit().errors).toContain("robots.txt: missing packaged metadata function");
  });

  it.each(spriteRoutes)("requires the packaged sprite route and fallback for %s", (route) => {
    const alias = join(output, `functions/${route}.func`);
    rmSync(alias);
    expect(audit().errors).toEqual([`${route}: missing packaged sprite function`]);
    symlinkSync("../daily.func", alias);
    rmSync(join(output, `functions/${route}.prerender-fallback.body`));
    expect(audit().errors).toEqual([
      expect.stringContaining(`${route}: cannot verify packaged sprite fallback`),
    ]);
  });

  it("compares nested sprite fallback bytes and rejects swapped symbols", () => {
    const [seals, plates] = spriteRoutes;
    prerenderFallback(seals, `${basename(plates)}.prerender-fallback.body`);
    expect(audit().errors).toEqual([`${seals}: packaged sprite fallback differs from Next`]);

    const body = readFileSync(join(root, `.next/server/app/${seals}.body`), "utf8");
    write(".vercel/output/functions/sprites/active-seals.body", body);
    prerenderFallback(seals, "active-seals.body");
    expect(audit().errors).toEqual([]);
  });

  it("rejects a nested sprite fallback symlink outside the Vercel output", () => {
    const [route] = spriteRoutes;
    symlinkSync(
      `../../../../.next/server/app/${route}.body`,
      join(output, "functions/sprites/active-seals.body")
    );
    prerenderFallback(route, "active-seals.body");
    expect(audit().errors).toEqual([
      `${route}: cannot verify packaged sprite fallback: path escapes the Vercel output`,
    ]);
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

  it("requires the title index in the search page without requiring it in the search API", () => {
    configure("api/search", corpus);
    expect(audit().errors).toEqual([
      `search: required runtime asset differs or is missing: ${titleIndex}`,
    ]);
  });

  it("rejects a stale title index inside the search function", () => {
    write("stale-search-index.json", { docs: [{ title: "old title" }] });
    configure("api/search", { ...corpus, [titleIndex]: "stale-search-index.json" });
    expect(audit().errors).toEqual([
      `search: required runtime asset differs or is missing: ${titleIndex}`,
    ]);
  });

  it("requires the random article index even with valid static and search copies", () => {
    configure("daily", {});
    expect(audit().errors).toEqual([
      `random: required runtime asset differs or is missing: ${titleIndex}`,
    ]);
  });

  it("rejects a stale random article index on its shared worker", () => {
    write("stale-random-index.json", { docs: [{ title: "old article" }] });
    configure("daily", { [titleIndex]: "stale-random-index.json" });
    expect(audit().errors).toEqual([
      `random: required runtime asset differs or is missing: ${titleIndex}`,
    ]);
  });

  it("requires the image manifest in the article worker even with a valid static copy", () => {
    configure(articleWorker, {});
    expect(audit().errors).toEqual([
      `arts/methods/[slug]: required runtime asset differs or is missing: ${imageManifest}`,
    ]);
  });

  it("rejects a stale image manifest in the article worker", () => {
    write(`.vercel/output/functions/${articleWorker}.func/${imageManifest}`, {});
    configure(articleWorker, {});
    expect(audit().errors).toEqual([
      `arts/methods/[slug]: required runtime asset differs or is missing: ${imageManifest}`,
    ]);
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
      ...corpus,
      [titleIndex]: titleIndex,
    });
    rmSync(join(output, "functions/api/og.func"), { recursive: true });
    symlinkSync("search.func", join(output, "functions/api/og.func"));
    const result = audit(22 * 1024 * 1024);
    expect(result.errors).toEqual([]);
    expect(result.uniqueFunctions).toBe(4);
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
