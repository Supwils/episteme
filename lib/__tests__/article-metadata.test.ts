import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import type { Metadata } from "next";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { generateMetadata as thinkerMetadata } from "@/app/philosophy/thinkers/[slug]/page";
import PhenomenonDetailPage from "@/app/psychology/phenomena/[slug]/page";
import { DomainArticle } from "@/components/domain/DomainArticle";
import { FrontierArticleView } from "@/components/frontier/FrontierArticleView";
import { engineArticleMetadata, frontierArticleMetadata } from "@/lib/article-canonical";
import * as contentArticle from "@/lib/content-article";
import { getDomainContentDir } from "@/lib/content-paths";
import { articleDateOnly } from "@/lib/content-utils";
import { createFrontier } from "@/lib/frontier";
import { createKnowledgeSection } from "@/lib/knowledge-domain";
import { getDomainConfig } from "@/lib/new-domains";
import * as phenomena from "@/subjects/psychology/lib/mdx/phenomena";

function card(meta: Metadata) {
  const og = meta.openGraph as { title?: string; description?: string; images?: unknown };
  const twitter = meta.twitter as { card?: string; title?: string; description?: string };
  return { og, twitter, imageUrl: JSON.stringify(og?.images ?? "") };
}

function renderDomainStructuredData(domain: string, section: string, slug: string) {
  const markup = renderToStaticMarkup(createElement(DomainArticle, { domain, section, slug }));
  const json = markup.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)?.[1];
  return JSON.parse(json ?? "{}");
}

it("accepts real editorial days and rejects dates that roll into another month", () => {
  expect(articleDateOnly("2024-02-29")).toBe("2024-02-29");
  expect(articleDateOnly(new Date("2024-02-29T00:00:00Z"))).toBe("2024-02-29");
  expect(articleDateOnly("2025-02-29")).toBeUndefined();
  expect(articleDateOnly("2026-13-01")).toBeUndefined();
  expect(articleDateOnly("2026-04-31")).toBeUndefined();
});

describe("article share metadata", () => {
  it("gives an engine article its own og and twitter card, not the domain's", () => {
    const meta = engineArticleMetadata("law", "foundations", "why-law-exists");
    const { og, twitter, imageUrl } = card(meta);
    expect(meta.description).toBeTruthy();
    expect(og.description).toBe(meta.description);
    expect(og.description).not.toBe(getDomainConfig("law")?.tagline);
    expect(twitter.card).toBe("summary_large_image");
    expect(twitter.title).toContain("法律为什么存在");
    expect(twitter.description).toBe(meta.description);
    expect(imageUrl).toContain("/api/og?");
    expect(imageUrl).toContain("section=law");
  });

  it("gives a philosophy thinker a twitter card that mirrors its og card", async () => {
    const meta = await thinkerMetadata({ params: Promise.resolve({ slug: "plato" }) });
    const { og, twitter, imageUrl } = card(meta);
    expect(og.title).toContain("柏拉图");
    expect(twitter.card).toBe("summary_large_image");
    expect(twitter.title).toBe(og.title);
    expect(twitter.description).toBe(og.description);
    expect(imageUrl).toContain("section=philosophy");
    expect(imageUrl).not.toContain("episteme.vercel.app");
  });

  it("keeps an unquoted frontier date in article metadata", () => {
    const domain = "engineering";
    const slug = "low-carbon-cement-circularity";
    const frontierDir = path.join(getDomainContentDir(domain), "frontier");
    const parsed = contentArticle.readContentBySlug(frontierDir, slug, [".md"]);
    const updated = parsed?.frontmatter.updated;
    expect(updated).toBeInstanceOf(Date);
    expect(createFrontier(domain).getArticleBySlug(slug)?.updated).toBe(
      (updated as Date).toISOString().slice(0, 10)
    );
  });

  it("uses the frontier article description in its structured data", () => {
    const domain = "engineering";
    const slug = "low-carbon-cement-circularity";
    const { description } = frontierArticleMetadata(domain, slug);
    const markup = renderToStaticMarkup(createElement(FrontierArticleView, { domain, slug }));
    const json = markup.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)?.[1];

    expect(description).toBeTruthy();
    expect(JSON.parse(json ?? "{}")).toMatchObject({ description });
  });
});

describe("domain article dates in structured data", () => {
  it("publishes the update date of a dated article", () => {
    const domain = "earth-science";
    const section = "concepts";
    const slug = "tides";
    const updated = createKnowledgeSection(domain, section).getBySlug(slug)?.updated;

    expect(updated).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(renderDomainStructuredData(domain, section, slug)).toHaveProperty(
      "dateModified",
      updated
    );
  });

  it("omits the date for an article without an updated field", () => {
    const domain = "political-science";
    const section = "concepts";
    const slug = "undated-article";
    const root = mkdtempSync(path.join(tmpdir(), "episteme-article-date-"));
    const sourceDir = path.join(getDomainContentDir(domain), section);
    const readContent = contentArticle.readContentBySlug;
    const readArticle = vi
      .spyOn(contentArticle, "readContentBySlug")
      .mockImplementation((dir, requestedSlug, ...options) =>
        readContent(
          dir === sourceDir && requestedSlug === slug ? root : dir,
          requestedSlug,
          ...options
        )
      );
    try {
      writeFileSync(
        path.join(root, `${slug}.mdx`),
        "---\ntitle: Undated article\nstatus: published\n---\n\nThis article has no update date.\n"
      );

      const structuredData = renderDomainStructuredData(domain, section, slug);
      expect(structuredData).toHaveProperty("headline", "Undated article");
      expect(structuredData).not.toHaveProperty("dateModified");
    } finally {
      readArticle.mockRestore();
      rmSync(root, { recursive: true, force: true });
    }
  });
});

describe("psychology phenomenon dates in structured data", () => {
  const slug = "anchoring-bias";

  async function renderPhenomenonStructuredData() {
    const markup = renderToStaticMarkup(
      await PhenomenonDetailPage({ params: Promise.resolve({ slug }) })
    );
    const json = markup.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)?.[1];
    return JSON.parse(json ?? "{}");
  }

  it("outputs the published phenomenon's editorial day without a time", async () => {
    const file = path.join(getDomainContentDir("psychology"), "phenomena", `${slug}.mdx`);
    const frontmatter = contentArticle.readParsedFile(file)?.data;
    const updated = frontmatter?.updated;
    const expected = updated instanceof Date ? updated.toISOString().slice(0, 10) : updated;

    expect(frontmatter?.status).toBe("published");
    expect(expected).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(phenomena.getPhenomenonBySlug(slug)?.updated).toBe(expected);
    expect(await renderPhenomenonStructuredData()).toHaveProperty("dateModified", expected);
  });

  it.each([
    { label: "published phenomenon without an update date", override: { updated: "" } },
    { label: "draft phenomenon with an update date", override: { status: "draft" as const } },
  ])("omits the date of a $label", async ({ override }) => {
    const record = phenomena.getPhenomenonBySlug(slug)!;
    const getPhenomenon = phenomena.getPhenomenonBySlug;
    const lookup = vi
      .spyOn(phenomena, "getPhenomenonBySlug")
      .mockImplementation((requested) =>
        requested === slug ? { ...record, ...override } : getPhenomenon(requested)
      );
    try {
      const structuredData = await renderPhenomenonStructuredData();
      expect(structuredData).toHaveProperty("headline", record.title);
      expect(structuredData).not.toHaveProperty("dateModified");
      expect(structuredData).not.toHaveProperty("datePublished");
    } finally {
      lookup.mockRestore();
    }
  });
});

it("links the Permian extinction from the sixth extinction article body", async () => {
  const { default: Page } = await import("@/app/life-science/knowledge-base/[slug]/page");
  const article = await Page({ params: Promise.resolve({ slug: "当代议题--第六次大灭绝" }) });
  const html = renderToStaticMarkup(article);
  expect(
    html.match(
      /<a\b[^>]*\bhref="\/life-science\/knowledge-base\/关键事件--二叠纪大灭绝"[^>]*>二叠纪灭绝<\/a>/
    )
  ).not.toBeNull();
});
