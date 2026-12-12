import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { relative } from "node:path";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import sitemap from "../app/sitemap";
import {
  EventDetailPages,
  EventFacts,
  EventLongDesc,
  EventQuote,
  EventReferences,
} from "../app/human-history/events/[slug]/EventDetailSections";
import { KATEX_OPTIONS } from "../components/markdown/katex-options";
import { PRODUCTION_SITE_URL } from "../lib/constants";
import { parseMatter } from "../lib/content-article";
import { DOMAIN_IDENTITIES } from "../lib/domain-identity";
import { collectArticleSources } from "../lib/search/article-sources";
import { CUISINE_SECTION, CUISINE_TITLE } from "../lib/world-cuisine-identity";
import { getTierContent, tierFromSlug } from "../subjects/cosmology/lib/tiers";
import { ERAS } from "../subjects/history/lib/eras";
import { getEventRouteRecord } from "../subjects/history/lib/event-route-data";
import { getFigureRouteRecord } from "../subjects/history/lib/figure-route-data";
import { getTimelineEventById } from "../subjects/life-science/lib/timeline-events";
import { tierFromRoutePath } from "../subjects/physics/lib/section";
import { loadTierContent } from "../subjects/physics/lib/tier-content";

type Article = {
  id: string;
  path: string;
  file?: string;
  earlier: boolean;
};

type Review = { note: string; hash: string; base: string; fullReview: boolean };

// A shared source file may supply hundreds of pages. Hash the record the route reads.
async function structuredSource(path: string) {
  const slug = decodeURIComponent(path.split("/").at(-1)!);
  if (path.startsWith("/human-history/events/")) return getEventRouteRecord(slug);
  if (path.startsWith("/human-history/figures/")) return getFigureRouteRecord(slug);
  if (path.startsWith("/human-history/eras/")) return ERAS.find((era) => era.id === slug);
  if (path.startsWith("/life-science/timeline/")) return getTimelineEventById(slug);
  if (path.startsWith("/cosmology/universe/")) {
    const tier = tierFromSlug(slug);
    return tier && getTierContent(tier);
  }
  const tier = tierFromRoutePath(path);
  return tier && loadTierContent(tier);
}

function readReviewRows(section: string) {
  return new Map(
    Array.from(
      section.matchAll(/^\| `([AP]\d+)` \| (.+) \| `([a-f0-9]{64})` \|$/gm),
      ([, id, note, hash]) => [id!, { note: note!, hash: hash! }] as const
    )
  );
}

function readLedger() {
  const ledger = readFileSync("docs/文章逐篇审查进度.md", "utf8");
  const [inventory, results] = ledger.split("## 逐篇审查结果");
  assert(inventory && results, "The article review ledger is missing a section");

  const reviews = new Map<string, Review>();
  const rounds = results.split(/^## \d{4}-\d{2}-\d{2} 内容深化[ \t]*$/m).slice(1);
  for (const round of rounds) {
    const [current = "", full = ""] = round.split(/\n## 全文复核记录\n/);
    const base = current.match(/本轮差异对照版本为 `([a-f0-9]{40})`/)?.[1];
    assert(base, "An article review round is missing its Git baseline");
    for (const [id, row] of readReviewRows(current))
      reviews.set(id, { ...row, base, fullReview: false });
    for (const [id, row] of readReviewRows(full))
      reviews.set(id, { ...row, base, fullReview: true });
  }

  const files = Array.from(
    inventory.matchAll(/^- \[([ x])\] `(A\d+)` `([^`]+)` `([^`]+)` `[a-f0-9]{64}`$/gm),
    ([, checked, id, file, path]) => ({
      id: id!,
      path: path!,
      file: file!,
      earlier: checked === "x",
    })
  );
  const structured = Array.from(
    inventory.matchAll(/^- \[([ x])\] `(P\d+)` `([^`]+)` · 结构化正文(?:已审|待审)$/gm),
    ([, checked, id, path]) => ({ id: id!, path: path!, earlier: checked === "x" })
  );
  assert(
    files.length && structured.length && reviews.size,
    "The article review ledger is incomplete"
  );
  return { files, structured, reviews };
}

function readChanges(base: string, files: string[]) {
  const counts = new Map<string, { added: number; removed: number }>();
  const patches = new Map<string, string>();
  // Bound both the Git argument list and output as the review ledger grows.
  const batchSize = 64;
  for (let offset = 0; offset < files.length; offset += batchSize) {
    const batch = files.slice(offset, offset + batchSize);
    const git = (...args: string[]) =>
      execFileSync(
        "git",
        [
          "--literal-pathspecs",
          "-c",
          "core.quotePath=false",
          "diff",
          "--no-ext-diff",
          "--no-textconv",
          "--no-renames",
          "--no-color",
          "--diff-algorithm=myers",
          "--indent-heuristic",
          ...args,
          base,
          "--",
          ...batch,
        ],
        {
          encoding: "utf8",
          maxBuffer: 8 * 1024 * 1024,
        }
      );
    for (const row of git("--numstat", "-z").split("\0").filter(Boolean)) {
      const [added, removed, file] = row.split("\t");
      assert(file && /^\d+$/.test(added ?? "") && /^\d+$/.test(removed ?? ""), row);
      counts.set(file, { added: Number(added), removed: Number(removed) });
    }
    const diff = git("--unified=1", "--inter-hunk-context=0", "--src-prefix=a/", "--dst-prefix=b/");
    for (const patch of diff.split(/^diff --git /m).slice(1)) {
      const file = patch.match(/^\+\+\+ b\/(.+)$/m)?.[1];
      const start = patch.indexOf("\n@@ ");
      if (file && start !== -1) patches.set(file, patch.slice(start + 1).replace(/\n$/, ""));
    }
  }
  return { counts, patches };
}

async function importArticleRenderer() {
  const markdownDirectory = new URL("../components/markdown/", import.meta.url).href;
  // This CLI supplies preview styles in the standalone HTML template.
  const cssHook = registerHooks({
    load(url, context, nextLoad) {
      if (url.startsWith(markdownDirectory) && url.endsWith(".css")) {
        return { format: "module", source: "", shortCircuit: true };
      }
      return nextLoad(url, context);
    },
  });
  try {
    Object.assign(globalThis, { React });
    // Native MathML is sufficient for an offline preview without KaTeX fonts.
    Object.assign(KATEX_OPTIONS, { output: "mathml" });
    return (await import("../components/MarkdownRenderer")).MarkdownRenderer;
  } finally {
    cssHook.deregister();
  }
}

async function main() {
  const { files, structured, reviews } = readLedger();
  const filesByBase = new Map<string, string[]>();
  for (const { id, file } of files) {
    const review = reviews.get(id);
    if (!review) continue;
    const paths = filesByBase.get(review.base) ?? [];
    paths.push(file);
    filesByBase.set(review.base, paths);
  }
  const changes = new Map(
    Array.from(filesByBase, ([base, paths]) => [base, readChanges(base, paths)])
  );
  const MarkdownRenderer = await importArticleRenderer();
  const sources = new Map(
    collectArticleSources().map(({ file, url }) => [relative(process.cwd(), file), url])
  );
  const normalize = (path: string) => new URL(path, PRODUCTION_SITE_URL).pathname;
  const publishedPaths = new Set((await sitemap()).map(({ url }) => new URL(url).pathname));
  const searchIndex: { docs: { u: string; t: string; s?: string; k: string }[] } = JSON.parse(
    readFileSync("public/search-index.json", "utf8")
  );
  const titles = new Map(
    searchIndex.docs
      .filter(({ u, k }) => !u.includes("#") && k !== "curiosity")
      .map(({ u, t, s }) => [normalize(u), { title: t, subtitle: s }])
  );
  for (const { id, name } of ERAS)
    titles.set(`/human-history/eras/${id}`, { title: name, subtitle: undefined });
  const domains = [
    ...DOMAIN_IDENTITIES.map(({ id, title }) => ({ id, title })),
    { id: CUISINE_SECTION, title: CUISINE_TITLE },
  ];
  const checkedReviews = new Set<string>();
  const structuredHashes = new Map<string, string>();
  const eventPreviews = new Map<string, string>();
  for (const { id, path } of structured) {
    const record = await structuredSource(path);
    assert(record, `No structured source for ${id} ${path}`);
    const hash = createHash("sha256").update(JSON.stringify(record)).digest("hex");
    structuredHashes.set(id, hash);
    if (reviews.get(id)?.hash === hash && "relatedEvents" in record && "figureLinks" in record) {
      eventPreviews.set(
        id,
        renderToStaticMarkup(
          React.createElement(
            React.Fragment,
            null,
            React.createElement("p", null, record.desc),
            ...[EventQuote, EventDetailPages, EventLongDesc, EventFacts, EventReferences].map(
              (section) => React.createElement(section, { event: record })
            )
          )
        )
      );
    }
  }

  const articles = ([...files, ...structured] as Article[]).map(({ id, path, file, earlier }) => {
    const canonical = normalize(path);
    assert(publishedPaths.has(canonical), `No sitemap route for ${id} ${canonical}`);
    if (file) {
      const source = sources.get(file);
      assert(source && normalize(source) === canonical, `Article source route differs: ${file}`);
      sources.delete(file);
    }
    const label = titles.get(canonical);
    assert(label?.title, `No article title for ${canonical}`);
    const domain = path.split("/")[1];
    assert(
      domains.some(({ id }) => id === domain),
      `Unknown domain: ${canonical}`
    );
    const review = reviews.get(id);
    const fullReview = review?.fullReview ?? false;
    const comparison = review && changes.get(review.base);
    const change = file && comparison ? comparison.counts.get(file) : undefined;
    const patch = file && comparison ? comparison.patches.get(file) : undefined;
    const raw = file && review ? readFileSync(file, "utf8") : undefined;
    const sourceHash =
      raw === undefined ? structuredHashes.get(id) : createHash("sha256").update(raw).digest("hex");
    const verified = review ? sourceHash === review.hash : undefined;
    const localBody =
      raw !== undefined && verified
        ? renderToStaticMarkup(
            React.createElement(MarkdownRenderer, {
              content: parseMatter(raw).content,
              domain,
            })
          )
        : eventPreviews.get(id);
    if (review) {
      assert(!file || fullReview || (change && patch), `Missing Git diff for ${id}`);
      checkedReviews.add(id);
    }
    return {
      id,
      path,
      url: new URL(path, PRODUCTION_SITE_URL).href,
      domain,
      ...label,
      earlier,
      note: review?.note,
      fullReview: fullReview && verified,
      verified,
      structuredHash: structuredHashes.get(id),
      change,
      patch,
      localBody,
    };
  });

  assert.equal(sources.size, 0, "Some article sources are missing from the ledger");
  assert.equal(
    checkedReviews.size,
    reviews.size,
    "Some reviews are missing from the article inventory"
  );
  assert.equal(
    new Set(articles.map(({ id }) => id)).size,
    articles.length,
    "Duplicate article IDs"
  );
  assert.equal(
    new Set(articles.map(({ url }) => url)).size,
    articles.length,
    "Duplicate article URLs"
  );
  const data = JSON.stringify({ articles, domains })
    .replaceAll("<", "\\u003c")
    .replaceAll("&", "\\u0026");
  const template = readFileSync(new URL("./article-review.html", import.meta.url), "utf8");
  process.stdout.write(template.replace("__ARTICLE_REVIEW_DATA__", () => data));
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
