#!/usr/bin/env node
/**
 * Bundle size checker.
 *
 * Audits JS and CSS against the budgets in `docs/工程原则.md`.
 * `pnpm bundle-check` starts a Next production build.
 * `pnpm bundle-check -- --skip-build` requires an existing production build.
 */
import { spawnSync } from "node:child_process";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, dirname, extname, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { brotliCompressSync } from "node:zlib";
import {
  createAssetGzipSizer,
  analyzeJsAssetOwnership,
  analyzeRouteAssets,
  findTailwindEntrypoints,
  analyzeCssDelivery,
  graphSnapshotPairError,
  isGenericArticleRoute,
} from "../performance/bundle-budget.mjs";

// ---------------------------------------------------------------------------
// Paths
// ---------------------------------------------------------------------------
const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..", "..");
const NEXT_DIR = join(ROOT, process.env.NEXT_DIST_DIR || ".next");
const measureGzip = createAssetGzipSizer(NEXT_DIR);
const CHUNKS_DIR = join(NEXT_DIR, "static", "chunks");
const HOMEPAGE_HTML = join(NEXT_DIR, "server", "app", "index.html");
const HOMEPAGE_RSC = join(NEXT_DIR, "server", "app", "index.rsc");
const GRAPH_WIRE_VERSION = 4;
const GRAPH_DATA_BODY = join(
  NEXT_DIR,
  "server",
  "app",
  "knowledge-graph",
  `graph-data-v${GRAPH_WIRE_VERSION}.body`
);
const GRAPH_DESCRIPTIONS_BODY = join(
  NEXT_DIR,
  "server",
  "app",
  "knowledge-graph",
  `graph-descriptions-v${GRAPH_WIRE_VERSION}.body`
);

// ---------------------------------------------------------------------------
// Thresholds (gzipped bytes) — from docs/工程原则.md
//
// `sharedInitialJs` is the bytes loaded on every route — Next.js's
// "First Load JS shared by all" minus per-route page chunk. We read it
// from .next/build-manifest.json's rootMainFiles + polyfillFiles.
//
// `singleChunkMax` is the gzip cap on any single chunk. Three.js + R3F
// inevitably ship one ~200 KB gzip chunk; cap is set above that so it
// passes while still flagging accidental new mega-chunks.
// ---------------------------------------------------------------------------
// Budgets measure what a reader pays: brotli for anything the CDN compresses
// (CSS, HTML, RSC, JSON — Vercel serves all of it as br), gzip for JS by
// convention and because JS cost is parse/execute more than transfer.
// Rationale and triggers: 任务清单 决策记录 #15 (2026-09-23).
const BUDGET = {
  sharedInitialJs: 180 * 1024, // 180 KB gzip — root+polyfill shared by every route
  genericArticleJs: 220 * 1024,
  historyTimelineShell: 12 * 1024,
  historyTimelineCatalog: 32 * 1024,
  css: {
    // The site-wide sheet (Tailwind entry + shared components): fetched on the
    // first page, cached immutable afterwards. Page-only styles belong in a
    // stylesheet imported by that page's components, not here.
    sharedBrotli: 30 * 1024,
    // What one page adds on top (domain sheet, KaTeX, portal styles). A second
    // Tailwind compilation would add ~25 KB and trip this at once.
    routeIncrementalBrotli: 10 * 1024,
    // Worst first visit: render-blocking CSS before any text paints.
    routeTotalBrotli: 40 * 1024,
  },
  // The homepage document including its inline RSC payload, as transferred.
  homepageDocumentBrotli: 40 * 1024,
  // The RSC payload a client-side navigation to "/" fetches.
  homepageRscBrotli: 20 * 1024,
  singleChunkMax: 285 * 1024, // 285 KB — accommodates the Three.js / R3F vendor chunk
  // public/search-index.json, fetched into a Worker the first time a reader
  // opens search. Raised from 640 KB on 2026-09-18 per decision record #14:
  // indexing ~300 curiosity hooks as first-class hits measured 717 KB brotli.
  // A 10x jump would still mean article bodies leaked into the index.
  searchIndexBrotli: 800 * 1024,
  // public/summit-layout.json. Measured 2026-10-28 at 13696 brotli / 77325 raw
  // (13.4 KB / 75.5 KB) for 3634 nodes. Coordinates only; titles live in summit-cards.json.
  // 80 KB brotli is the headroom the reader path was approved with.
  summitLayoutRaw: 200 * 1024,
  summitLayoutBrotli: 80 * 1024,
  // public/summit-cards.json is fetched with the solid view, not with the
  // document. 2026-10-28 later measured 152261 brotli / 514085 raw, past
  // 500 KiB raw while brotli stayed under 180 KB. Decision 34 raises raw to 640 KB.
  summitCardsRaw: 640 * 1024,
  summitCardsBrotli: 200 * 1024,
  // /knowledge-graph payload, wire v3: what must arrive before the graph draws,
  // then the node descriptions fetched afterwards. Raw covers both files
  // because both are JSON.parse'd on the main thread.
  graphDataRaw: 5 * 1024 * 1024,
  graphDataBrotli: 350 * 1024,
  graphDescriptionsBrotli: 400 * 1024,
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

/**
 * Recursively collect files matching an extension predicate.
 * @param {string} dir
 * @param {(ext: string) => boolean} predicate
 * @returns {string[]}
 */
function collectFiles(dir, predicate) {
  /** @type {string[]} */
  const files = [];
  if (!statSync(dir, { throwIfNoEntry: false })) return files;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectFiles(full, predicate));
    } else if (predicate(extname(entry.name))) {
      files.push(full);
    }
  }
  return files;
}

/**
 * Return the gzipped size of a file in bytes.
 * @param {string} filePath
 * @returns {number}
 */
function gzipSize(filePath) {
  return measureGzip(relative(NEXT_DIR, filePath));
}

/**
 * Format bytes as a human-readable string (KB with one decimal).
 * @param {number} bytes
 * @returns {string}
 */
function fmt(bytes) {
  return (bytes / 1024).toFixed(1) + " KB";
}

/**
 * Find built chunks containing every marker. Marker combinations identify
 * generated history assets without relying on unstable content hashes.
 * @param {string[]} markers
 * @returns {{ path: string; raw: number; gzip: number }[]}
 */
function findJsEntriesContaining(markers) {
  return jsEntries.filter((entry) => {
    const content = readFileSync(join(ROOT, entry.path));
    return markers.every((marker) => content.includes(Buffer.from(marker)));
  });
}

// ---------------------------------------------------------------------------
// 1. Build explicitly or require an existing production build with --skip-build.
// ---------------------------------------------------------------------------
function hasReusableProductionBuild() {
  const buildManifestPath = join(NEXT_DIR, "build-manifest.json");
  if (!statSync(join(NEXT_DIR, "BUILD_ID"), { throwIfNoEntry: false })) return false;
  if (!statSync(buildManifestPath, { throwIfNoEntry: false })) return false;
  const manifest = JSON.parse(readFileSync(buildManifestPath, "utf-8"));
  return !(manifest.lowPriorityFiles ?? []).some((file) => file.includes("/development/"));
}
const skipBuild = process.argv.includes("--skip-build");

console.log("");
console.log("=".repeat(70));
console.log("  BUNDLE SIZE CHECK");
console.log("=".repeat(70));
console.log("");

if (skipBuild) {
  if (!hasReusableProductionBuild()) {
    console.error(`  ✗ --skip-build requires a reusable production build in ${NEXT_DIR}.`);
    process.exit(1);
  }
  console.log(`  Reusing existing production build in ${NEXT_DIR}.`);
  console.log("");
} else {
  console.log("  Running `next build` …");
  console.log("");
  const build = spawnSync("pnpm", ["exec", "next", "build", "--turbopack"], {
    cwd: ROOT,
    stdio: "pipe",
    encoding: "utf-8",
    env: { ...process.env, NODE_ENV: "production" },
  });

  if (build.status !== 0) {
    console.error("  ✗ Build failed. Output:\n");
    console.error(build.stderr || build.stdout);
    process.exit(1);
  }

  // Print a condensed version of the build output (last 40 lines).
  const buildLines = (build.stdout || "").split("\n").filter(Boolean);
  const tail = buildLines.slice(-40);
  for (const line of tail) {
    console.log("  " + line);
  }
  console.log("");
}

// ---------------------------------------------------------------------------
// 2. Analyse chunks
// ---------------------------------------------------------------------------
if (!statSync(CHUNKS_DIR, { throwIfNoEntry: false })) {
  console.error("  ✗ .next/static/chunks/ not found — did the build succeed?");
  process.exit(1);
}

const jsFiles = collectFiles(CHUNKS_DIR, (ext) => ext === ".js");
const cssFiles = collectFiles(CHUNKS_DIR, (ext) => ext === ".css");

/** @type {{ path: string; raw: number; gzip: number }[]} */
const jsEntries = jsFiles.map((f) => ({
  path: f.replace(ROOT, ""),
  raw: statSync(f).size,
  gzip: gzipSize(f),
}));

/** @type {{ path: string; raw: number; gzip: number }[]} */
const cssEntries = cssFiles.map((f) => ({
  path: f.replace(ROOT, ""),
  raw: statSync(f).size,
  gzip: gzipSize(f),
}));

const totalJsGzip = jsEntries.reduce((s, e) => s + e.gzip, 0);
const totalCssGzip = cssEntries.reduce((s, e) => s + e.gzip, 0);
const routeEntries = analyzeRouteAssets(NEXT_DIR, measureGzip);
const jsOwnership = analyzeJsAssetOwnership(NEXT_DIR, routeEntries, measureGzip);
const tailwindEntrypoints = findTailwindEntrypoints(join(ROOT, "app"));
const topRoutesByJs = [...routeEntries].sort((a, b) => b.jsGzip - a.jsGzip).slice(0, 10);
const topRoutesByCss = [...routeEntries].sort((a, b) => b.cssGzip - a.cssGzip).slice(0, 10);
const largestRouteJs = topRoutesByJs[0] ?? null;
const largestRouteCss = topRoutesByCss[0] ?? null;
const genericArticleRoutes = routeEntries.filter((entry) => isGenericArticleRoute(entry.route));
const largestGenericArticle =
  [...genericArticleRoutes].sort((a, b) => b.jsGzip - a.jsGzip)[0] ?? null;
const historyTimelineShellChunks = findJsEntriesContaining([
  "timeline-page",
  "timeline-detail-loading",
]);
const historyTimelineCatalogChunks = findJsEntriesContaining([
  "控制用火",
  "星际文明雏形",
  "detailPageCount",
]);
const historyTimelineShell = historyTimelineShellChunks[0] ?? null;
const historyTimelineCatalog = historyTimelineCatalogChunks[0] ?? null;
// Match the export registration; the async loader also reads this identifier.
const historyTimelineDetailChunks = findJsEntriesContaining(['["TIMELINE_DETAIL_RECORDS",']);

/**
 * Sum the gzip size of the chunks listed under `rootMainFiles` +
 * `polyfillFiles` in build-manifest.json — these are loaded on every
 * route, so their sum is the real "shared initial JS" figure.
 */
function sharedInitialJsGzip() {
  const manifestPath = join(NEXT_DIR, "build-manifest.json");
  if (!statSync(manifestPath, { throwIfNoEntry: false })) return null;
  const manifest = JSON.parse(readFileSync(manifestPath, "utf-8"));
  let total = 0;
  for (const key of ["rootMainFiles", "polyfillFiles"]) {
    for (const asset of manifest[key] ?? []) {
      const path = join(NEXT_DIR, asset);
      if (!statSync(path, { throwIfNoEntry: false })?.isFile()) {
        throw new Error(`${manifestPath}: ${key} references a missing or non-file asset: ${asset}`);
      }
      total += gzipSize(path);
    }
  }
  return total;
}

const sharedJsGzip = sharedInitialJsGzip();
const homepageHtmlRaw = statSync(HOMEPAGE_HTML, { throwIfNoEntry: false })?.size ?? null;
const homepageHtmlGzip = homepageHtmlRaw === null ? null : gzipSize(HOMEPAGE_HTML);
const homepageRscRaw = statSync(HOMEPAGE_RSC, { throwIfNoEntry: false })?.size ?? null;
const brotliFile = (file) => brotliCompressSync(readFileSync(file)).length;
const homepageDocumentBrotli = homepageHtmlRaw === null ? null : brotliFile(HOMEPAGE_HTML);
const homepageRscBrotli = homepageRscRaw === null ? null : brotliFile(HOMEPAGE_RSC);
const cssDelivery = analyzeCssDelivery(NEXT_DIR, routeEntries);
const worstCssIncrement = [...cssDelivery.routes].sort(
  (a, b) => b.incrementalBrotli - a.incrementalBrotli
)[0];
const worstCssTotal = [...cssDelivery.routes].sort((a, b) => b.totalBrotli - a.totalBrotli)[0];

// Static assets are served pre-compressed, so brotli is what a reader downloads.
const SEARCH_INDEX = join(ROOT, "public", "search-index.json");
const searchIndexBrotli = statSync(SEARCH_INDEX, { throwIfNoEntry: false })
  ? brotliCompressSync(readFileSync(SEARCH_INDEX)).length
  : null;
const SUMMIT_LAYOUT = join(ROOT, "public", "summit-layout.json");
const summitLayoutRaw = statSync(SUMMIT_LAYOUT, { throwIfNoEntry: false })?.size ?? null;
const summitLayoutBrotli = summitLayoutRaw === null ? null : brotliFile(SUMMIT_LAYOUT);
const SUMMIT_CARDS = join(ROOT, "public", "summit-cards.json");
const summitCardsRaw = statSync(SUMMIT_CARDS, { throwIfNoEntry: false })?.size ?? null;
const summitCardsBrotli = summitCardsRaw === null ? null : brotliFile(SUMMIT_CARDS);
const graphDescriptionsBody = statSync(GRAPH_DESCRIPTIONS_BODY, { throwIfNoEntry: false })?.isFile()
  ? readFileSync(GRAPH_DESCRIPTIONS_BODY)
  : null;
const graphDescriptionsBrotli =
  graphDescriptionsBody === null ? null : brotliCompressSync(graphDescriptionsBody).length;
const graphDataBody = statSync(GRAPH_DATA_BODY, { throwIfNoEntry: false })?.isFile()
  ? readFileSync(GRAPH_DATA_BODY)
  : null;
const graphDataRaw =
  graphDataBody === null || graphDescriptionsBody === null
    ? null
    : graphDataBody.length + graphDescriptionsBody.length;
const graphDataBrotli = graphDataBody === null ? null : brotliCompressSync(graphDataBody).length;

// ---------------------------------------------------------------------------
// 3. Report
// ---------------------------------------------------------------------------
console.log("-".repeat(70));
console.log("  JS CHUNKS (top 15 by gzipped size):");
console.log("-".repeat(70));
const topJs = [...jsEntries].sort((a, b) => b.gzip - a.gzip).slice(0, 15);
for (const e of topJs) {
  console.log(
    `    ${fmt(e.gzip).padStart(10)}  gzip  |  ${fmt(e.raw).padStart(10)}  raw  ${e.path}`
  );
}
console.log("");
console.log(`    Total JS gzip: ${fmt(totalJsGzip)}`);
console.log("");

if (cssEntries.length > 0) {
  console.log("-".repeat(70));
  console.log("  CSS FILES (top 15 by gzipped size):");
  console.log("-".repeat(70));
  const topCss = [...cssEntries].sort((a, b) => b.gzip - a.gzip).slice(0, 15);
  for (const e of topCss) {
    console.log(
      `    ${fmt(e.gzip).padStart(10)}  gzip  |  ${fmt(e.raw).padStart(10)}  raw  ${e.path}`
    );
  }
  console.log("");
  console.log(`    Total CSS gzip: ${fmt(totalCssGzip)}`);
  console.log("");
}

console.log("-".repeat(70));
console.log("  ROUTES (top 10 by gzipped JS / CSS):");
console.log("-".repeat(70));
for (const entry of topRoutesByJs) {
  console.log(`    JS  ${fmt(entry.jsGzip).padStart(10)}  ${entry.route}`);
}
console.log("");
for (const entry of topRoutesByCss) {
  console.log(`    CSS ${fmt(entry.cssGzip).padStart(10)}  ${entry.route}`);
}
console.log("");

// ---------------------------------------------------------------------------
// 4. Check thresholds
// ---------------------------------------------------------------------------
console.log("-".repeat(70));
console.log("  BUDGETS:");
console.log("-".repeat(70));
console.log(
  `    Shared initial JS  : ${
    sharedJsGzip === null ? "n/a" : fmt(sharedJsGzip)
  }   (budget ${fmt(BUDGET.sharedInitialJs)})`
);
console.log(
  `    Homepage document  : ${fmt(homepageDocumentBrotli ?? 0)} brotli   (budget ${fmt(BUDGET.homepageDocumentBrotli)})   [${fmt(homepageHtmlRaw ?? 0)} raw / ${fmt(homepageHtmlGzip ?? 0)} gzip]`
);
console.log(
  `    Homepage RSC       : ${fmt(homepageRscBrotli ?? 0)} brotli   (budget ${fmt(BUDGET.homepageRscBrotli)})   [${fmt(homepageRscRaw ?? 0)} raw]`
);
console.log(
  `    Shared CSS         : ${fmt(cssDelivery.sharedBrotli)} brotli   (budget ${fmt(BUDGET.css.sharedBrotli)})   [${cssDelivery.shared.length} sheet(s)]`
);
console.log(
  `    Route CSS added    : ${fmt(worstCssIncrement?.incrementalBrotli ?? 0)} brotli   (budget ${fmt(BUDGET.css.routeIncrementalBrotli)})  ${worstCssIncrement?.route ?? ""}`
);
console.log(
  `    Route CSS total    : ${fmt(worstCssTotal?.totalBrotli ?? 0)} brotli   (budget ${fmt(BUDGET.css.routeTotalBrotli)})  ${worstCssTotal?.route ?? ""}   [largest ${fmt(largestRouteCss?.cssGzip ?? 0)} gzip]`
);
console.log(
  `    Largest route JS   : ${fmt(largestRouteJs?.jsGzip ?? 0)}   (informational)${largestRouteJs ? `  ${largestRouteJs.route}` : ""}`
);
console.log(
  `    Generic article JS : ${fmt(largestGenericArticle?.jsGzip ?? 0)}   (budget ${fmt(BUDGET.genericArticleJs)})${largestGenericArticle ? `  ${largestGenericArticle.route}` : ""}`
);
console.log(
  `    History timeline shell: ${historyTimelineShell ? fmt(historyTimelineShell.gzip) : "n/a"}   (budget ${fmt(BUDGET.historyTimelineShell)})`
);
console.log(
  `    History timeline catalog: ${historyTimelineCatalog ? fmt(historyTimelineCatalog.gzip) : "n/a"}   (budget ${fmt(BUDGET.historyTimelineCatalog)})`
);
console.log(`    Total CSS (all)    : ${fmt(totalCssGzip)}   (informational)`);
console.log(
  `    Search index       : ${searchIndexBrotli === null ? "n/a" : fmt(searchIndexBrotli)} brotli   (budget ${fmt(BUDGET.searchIndexBrotli)})`
);
console.log(
  `    Summit layout      : ${summitLayoutBrotli === null ? "n/a" : fmt(summitLayoutBrotli)} brotli / ${summitLayoutRaw === null ? "n/a" : fmt(summitLayoutRaw)} raw   (budget ${fmt(BUDGET.summitLayoutBrotli)} / ${fmt(BUDGET.summitLayoutRaw)})`
);
console.log(
  `    Summit cards       : ${summitCardsBrotli === null ? "n/a" : fmt(summitCardsBrotli)} brotli / ${summitCardsRaw === null ? "n/a" : fmt(summitCardsRaw)} raw   (budget ${fmt(BUDGET.summitCardsBrotli)} / ${fmt(BUDGET.summitCardsRaw)})`
);
console.log(
  `    Graph data         : ${graphDataBrotli === null ? "n/a" : fmt(graphDataBrotli)} brotli first paint + ${graphDescriptionsBrotli === null ? "n/a" : fmt(graphDescriptionsBrotli)} deferred / ${graphDataRaw === null ? "n/a" : fmt(graphDataRaw)} raw   (budgets ${fmt(BUDGET.graphDataBrotli)} + ${fmt(BUDGET.graphDescriptionsBrotli)} / ${fmt(BUDGET.graphDataRaw)})`
);
console.log(
  `    Largest single chunk: ${fmt(topJs[0]?.gzip ?? 0)}   (budget ${fmt(BUDGET.singleChunkMax)})`
);
console.log(
  `    Route-referenced JS : ${fmt(jsOwnership.routeReferenced.gzip)} across ${jsOwnership.routeReferenced.assets.length} unique chunks`
);
console.log(
  `    Deferred-only JS    : ${fmt(jsOwnership.deferredOnly.gzip)} across ${jsOwnership.deferredOnly.assets.length} unique chunks`
);
console.log(`    Total chunks (all)  : ${fmt(totalJsGzip)}   (inventory only)`);
console.log(`    Tailwind entries    : ${tailwindEntrypoints.join(", ") || "none"}`);
console.log("");

/** @type {string[]} */
const violations = [];
/** @type {string[]} */
const warnings = [];

if (tailwindEntrypoints.length !== 1 || tailwindEntrypoints[0] !== "globals.css") {
  violations.push(
    `Tailwind must be compiled only by app/globals.css; found: ${tailwindEntrypoints.join(", ") || "none"}`
  );
}

if (routeEntries.length === 0) {
  violations.push("No App Router manifests found; route JS/CSS budgets cannot be verified");
}

if (genericArticleRoutes.length === 0) {
  violations.push("No generic article routes found; article JS budget cannot be verified");
}

if (historyTimelineShellChunks.length !== 1) {
  violations.push(
    `Expected one human-history timeline shell chunk; found ${historyTimelineShellChunks.length}`
  );
} else if (historyTimelineShell.gzip > BUDGET.historyTimelineShell) {
  violations.push(
    `History timeline shell (${fmt(historyTimelineShell.gzip)}) exceeds budget (${fmt(BUDGET.historyTimelineShell)})`
  );
}

if (historyTimelineCatalogChunks.length !== 1) {
  violations.push(
    `Expected one human-history timeline catalog chunk; found ${historyTimelineCatalogChunks.length}`
  );
} else if (historyTimelineCatalog.gzip > BUDGET.historyTimelineCatalog) {
  violations.push(
    `History timeline catalog (${fmt(historyTimelineCatalog.gzip)}) exceeds budget (${fmt(BUDGET.historyTimelineCatalog)})`
  );
}

if (
  historyTimelineShell &&
  historyTimelineCatalog &&
  historyTimelineShell.path === historyTimelineCatalog.path
) {
  violations.push("History timeline shell and catalog must remain separate chunks");
}

if (historyTimelineDetailChunks.length === 0) {
  violations.push("No human-history timeline detail chunks found; deferred prose cannot be verified");
}

for (const entry of historyTimelineDetailChunks) {
  if (entry === historyTimelineShell || entry === historyTimelineCatalog) {
    violations.push(`History long-form prose leaked into initial chunk ${entry.path}`);
  }
}

if (searchIndexBrotli === null) {
  violations.push("public/search-index.json is missing; run pnpm gen-search-index");
} else if (searchIndexBrotli > BUDGET.searchIndexBrotli) {
  violations.push(
    `Search index (${fmt(searchIndexBrotli)} brotli) exceeds budget (${fmt(BUDGET.searchIndexBrotli)})`
  );
}

if (summitLayoutRaw === null || summitLayoutBrotli === null) {
  violations.push("public/summit-layout.json is missing; run pnpm gen-summit-layout");
} else {
  if (summitLayoutRaw > BUDGET.summitLayoutRaw) {
    violations.push(
      `Summit layout (${fmt(summitLayoutRaw)} raw) exceeds budget (${fmt(BUDGET.summitLayoutRaw)})`
    );
  }
  if (summitLayoutBrotli > BUDGET.summitLayoutBrotli) {
    violations.push(
      `Summit layout (${fmt(summitLayoutBrotli)} brotli) exceeds budget (${fmt(BUDGET.summitLayoutBrotli)})`
    );
  }
}

if (summitCardsRaw === null || summitCardsBrotli === null) {
  violations.push("public/summit-cards.json is missing; run pnpm gen-summit-layout");
} else {
  if (summitCardsRaw > BUDGET.summitCardsRaw) {
    violations.push(
      `Summit cards (${fmt(summitCardsRaw)} raw) exceed budget (${fmt(BUDGET.summitCardsRaw)})`
    );
  }
  if (summitCardsBrotli > BUDGET.summitCardsBrotli) {
    violations.push(
      `Summit cards (${fmt(summitCardsBrotli)} brotli) exceed budget (${fmt(BUDGET.summitCardsBrotli)})`
    );
  }
}

if (graphDescriptionsBrotli !== null && graphDescriptionsBrotli > BUDGET.graphDescriptionsBrotli) {
  violations.push(
    `Knowledge graph descriptions (${fmt(graphDescriptionsBrotli)} brotli) exceed budget (${fmt(BUDGET.graphDescriptionsBrotli)})`
  );
}
if (graphDataRaw === null || graphDataBrotli === null) {
  violations.push("Knowledge graph data artifact is missing; run pnpm build");
} else {
  if (graphDataRaw > BUDGET.graphDataRaw) {
    violations.push(
      `Knowledge graph data (${fmt(graphDataRaw)} raw) exceeds budget (${fmt(BUDGET.graphDataRaw)})`
    );
  } else {
    const error = graphSnapshotPairError(graphDataBody, graphDescriptionsBody, GRAPH_WIRE_VERSION);
    if (error) violations.push(error);
  }
  if (graphDataBrotli > BUDGET.graphDataBrotli) {
    violations.push(
      `Knowledge graph data (${fmt(graphDataBrotli)} brotli) exceeds budget (${fmt(BUDGET.graphDataBrotli)})`
    );
  }
}

if (sharedJsGzip !== null && sharedJsGzip > BUDGET.sharedInitialJs) {
  violations.push(
    `Shared initial JS (${fmt(sharedJsGzip)}) exceeds budget (${fmt(BUDGET.sharedInitialJs)})`
  );
}

if (homepageDocumentBrotli === null || homepageRscBrotli === null) {
  violations.push("Homepage build artifacts are missing; document/RSC budgets cannot be verified");
} else {
  if (homepageDocumentBrotli > BUDGET.homepageDocumentBrotli) {
    violations.push(
      `Homepage document (${fmt(homepageDocumentBrotli)} brotli) exceeds budget (${fmt(BUDGET.homepageDocumentBrotli)})`
    );
  }
  if (homepageRscBrotli > BUDGET.homepageRscBrotli) {
    violations.push(
      `Homepage RSC (${fmt(homepageRscBrotli)} brotli) exceeds budget (${fmt(BUDGET.homepageRscBrotli)})`
    );
  }
}

if (cssDelivery.sharedBrotli > BUDGET.css.sharedBrotli) {
  violations.push(
    `Shared CSS (${fmt(cssDelivery.sharedBrotli)} brotli) exceeds budget (${fmt(BUDGET.css.sharedBrotli)}) — move page-only styles next to their components`
  );
}
const cssOverruns = cssDelivery.routes.flatMap((route) => [
  ...(route.incrementalBrotli > BUDGET.css.routeIncrementalBrotli
    ? [
        `Route CSS added by ${route.route} (${fmt(route.incrementalBrotli)} brotli) exceeds budget (${fmt(BUDGET.css.routeIncrementalBrotli)})`,
      ]
    : []),
  ...(route.totalBrotli > BUDGET.css.routeTotalBrotli
    ? [
        `Route CSS total ${route.route} (${fmt(route.totalBrotli)} brotli) exceeds budget (${fmt(BUDGET.css.routeTotalBrotli)})`,
      ]
    : []),
]);
violations.push(...cssOverruns.slice(0, 10));
if (cssOverruns.length > 10) {
  violations.push(`${cssOverruns.length - 10} additional route CSS overruns`);
}

for (const entry of genericArticleRoutes.filter(
  (route) => route.jsGzip > BUDGET.genericArticleJs
)) {
  violations.push(
    `Generic article JS ${entry.route} (${fmt(entry.jsGzip)}) exceeds budget (${fmt(BUDGET.genericArticleJs)})`
  );
}

const largeChunks = jsEntries.filter((e) => e.gzip > BUDGET.singleChunkMax);
for (const chunk of largeChunks) {
  violations.push(
    `Single chunk ${chunk.path} = ${fmt(chunk.gzip)} > ${fmt(BUDGET.singleChunkMax)}`
  );
}

console.log("-".repeat(70));
if (violations.length === 0 && warnings.length === 0) {
  console.log("  ✓ All bundle sizes within budget.");
} else if (violations.length === 0) {
  console.log(`  ⚠ ${warnings.length} warning(s) (non-fatal):`);
  for (const w of warnings) console.log(`    • ${w}`);
} else {
  console.log(`  ✗ ${violations.length} violation(s):`);
  for (const v of violations) console.log(`    • ${v}`);
  if (warnings.length) {
    console.log(`  ⚠ ${warnings.length} additional warning(s):`);
    for (const w of warnings) console.log(`    • ${w}`);
  }
}
console.log("=".repeat(70));
console.log("");

process.exit(violations.length > 0 ? 1 : 0);
