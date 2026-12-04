import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { brotliCompressSync, gzipSync } from "node:zlib";

function collectManifestFiles(dir) {
  const files = [];
  if (!statSync(dir, { throwIfNoEntry: false })) return files;

  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectManifestFiles(fullPath));
    } else if (entry.name === "app-build-manifest.json") {
      files.push(fullPath);
    }
  }

  return files;
}

function collectCssFiles(dir) {
  const files = [];
  if (!statSync(dir, { throwIfNoEntry: false })) return files;

  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectCssFiles(fullPath));
    } else if (entry.name.endsWith(".css")) {
      files.push(fullPath);
    }
  }

  return files;
}

function collectJsFiles(dir) {
  const files = [];
  if (!statSync(dir, { throwIfNoEntry: false })) return files;

  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectJsFiles(fullPath));
    } else if (entry.name.endsWith(".js")) {
      files.push(fullPath);
    }
  }

  return files;
}

export function createAssetGzipSizer(nextDir) {
  const sizes = new Map();
  return (asset) => {
    if (sizes.has(asset)) return sizes.get(asset);
    const assetPath = join(nextDir, asset);
    if (!statSync(assetPath, { throwIfNoEntry: false })) {
      throw new Error(`Route manifest references a missing asset: ${asset}`);
    }
    const size = gzipSync(readFileSync(assetPath)).length;
    sizes.set(asset, size);
    return size;
  };
}

export function analyzeRouteAssets(nextDir, measureGzip = createAssetGzipSizer(nextDir)) {
  const manifests = collectManifestFiles(join(nextDir, "server", "app"));
  const assetsByRoute = new Map();

  for (const manifestPath of manifests) {
    const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
    for (const [route, assets] of Object.entries(manifest.pages ?? {})) {
      const routeAssets = assetsByRoute.get(route) ?? new Set();
      for (const asset of assets) {
        if (asset.endsWith(".js") || asset.endsWith(".css")) routeAssets.add(asset);
      }
      assetsByRoute.set(route, routeAssets);
    }
  }

  return [...assetsByRoute.entries()]
    .map(([route, assets]) => {
      const js = [...assets].filter((asset) => asset.endsWith(".js"));
      const css = [...assets].filter((asset) => asset.endsWith(".css"));
      return {
        route,
        js,
        css,
        jsGzip: js.reduce((total, asset) => total + measureGzip(asset), 0),
        cssGzip: css.reduce((total, asset) => total + measureGzip(asset), 0),
      };
    })
    .sort((a, b) => a.route.localeCompare(b.route));
}

export function analyzeJsAssetOwnership(
  nextDir,
  routeEntries,
  measureGzip = createAssetGzipSizer(nextDir)
) {
  const routeReferencedAssets = new Set(routeEntries.flatMap((entry) => entry.js));
  const allAssets = collectJsFiles(join(nextDir, "static", "chunks")).map((file) =>
    relative(nextDir, file)
  );
  const summarize = (assets) => ({
    assets: assets.sort(),
    gzip: assets.reduce((total, asset) => total + measureGzip(asset), 0),
  });

  return {
    routeReferenced: summarize(allAssets.filter((asset) => routeReferencedAssets.has(asset))),
    deferredOnly: summarize(allAssets.filter((asset) => !routeReferencedAssets.has(asset))),
  };
}

export function graphSnapshotPairError(graphBody, descriptionsBody, wireVersion) {
  let graph;
  try {
    graph = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(graphBody));
  } catch {
    return "Knowledge graph data is not valid UTF-8 JSON";
  }

  let descriptions;
  try {
    descriptions = JSON.parse(
      new TextDecoder("utf-16le", { fatal: true }).decode(descriptionsBody)
    );
  } catch {
    return "Knowledge graph descriptions are not valid UTF-16LE JSON";
  }

  if (graph?.v !== wireVersion || descriptions?.v !== wireVersion) {
    return `Knowledge graph artifacts must both use wire version ${wireVersion}`;
  }
  if (
    typeof graph.revision !== "string" ||
    !graph.revision ||
    graph.revision !== descriptions.revision
  ) {
    return "Knowledge graph artifacts have different or missing revisions";
  }
  if (
    !Array.isArray(graph.nodes) ||
    !Array.isArray(descriptions.descriptions) ||
    descriptions.descriptions.length !== graph.nodes.length ||
    !descriptions.descriptions.every((description) => typeof description === "string")
  ) {
    return "Knowledge graph descriptions must contain one string per node";
  }
  return null;
}

function brotliAsset(nextDir, asset) {
  return brotliCompressSync(readFileSync(join(nextDir, asset))).length;
}

// A stylesheet referenced by at least this share of pages is the site-wide
// sheet: fetched on a reader's first page, then cached (immutable) for the rest.
const SHARED_CSS_PAGE_SHARE = 0.9;

/**
 * CSS as a reader pays for it: brotli (what the CDN serves), split into the
 * site-wide sheet and each page's own additions, plus the first-visit total.
 */
export function analyzeCssDelivery(nextDir, routeEntries) {
  const pages = routeEntries.filter((entry) => entry.route.endsWith("/page"));
  const pageCount = new Map();
  for (const page of pages) {
    for (const asset of page.css) pageCount.set(asset, (pageCount.get(asset) ?? 0) + 1);
  }
  const brotli = new Map(
    [...pageCount.keys()].map((asset) => [asset, brotliAsset(nextDir, asset)])
  );
  const sum = (assets) => assets.reduce((total, asset) => total + brotli.get(asset), 0);
  const shared = [...pageCount]
    .filter(([, count]) => count >= pages.length * SHARED_CSS_PAGE_SHARE)
    .map(([asset]) => asset)
    .sort();

  return {
    shared: shared.map((asset) => ({ asset, brotli: brotli.get(asset) })),
    sharedBrotli: sum(shared),
    routes: pages.map((page) => ({
      route: page.route,
      incrementalBrotli: sum(page.css.filter((asset) => !shared.includes(asset))),
      totalBrotli: sum(page.css),
    })),
  };
}

export function findTailwindEntrypoints(appDir) {
  return collectCssFiles(appDir)
    .filter((file) => /^\s*@import\s+["']tailwindcss["'];/m.test(readFileSync(file, "utf8")))
    .map((file) => relative(appDir, file))
    .sort();
}

const GENERIC_ARTICLE_DOMAINS = [
  "chemistry",
  "computer-science",
  "earth-science",
  "linguistics",
  "medicine",
  "political-science",
  "sociology",
];

export function isGenericArticleRoute(route) {
  return (
    route.endsWith("/[slug]/page") &&
    ((!route.includes("/frontier/") &&
      GENERIC_ARTICLE_DOMAINS.some((domain) => route.startsWith(`/${domain}/`))) ||
      route.startsWith("/psychology/methods/"))
  );
}
