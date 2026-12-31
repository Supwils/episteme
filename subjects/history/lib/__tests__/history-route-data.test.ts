import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Children, isValidElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { EVENTS } from "@/content/human-history/data/events.js";
import { FIGURES } from "@/content/human-history/data/figures.js";
import {
  HISTORY_EVENT_CATALOG,
  HISTORY_FIGURE_CATALOG,
  HISTORY_TIMELINE_CATALOG,
  getHistoryEventSummary,
  getHistoryFigureSummary,
} from "@/subjects/history/lib/history-catalog";
import { getEventRouteRecord } from "@/subjects/history/lib/event-route-data";
import { getFigureRouteRecord } from "@/subjects/history/lib/figure-route-data";
import { loadTimelineDetail } from "@/subjects/history/lib/timeline-detail-loader";
import { resolveNodeUrl } from "@/subjects/history/components/history-graph/useHistoryGraphState";
import type { HistoryGraphNode } from "@/subjects/history/lib/graph-data";
import { ArticleLayout } from "@/components/ArticleLayout";

const ROOT = process.cwd();

describe("human-history route data split", () => {
  it("distinguishes future scenarios and shows their sources in the article", async () => {
    const { RecordReferences } = await import("@/app/human-history/components/HistoryRecord");
    const scenarios = HISTORY_EVENT_CATALOG.filter((event) => event.era === "future");
    expect(scenarios.length).toBeGreaterThan(0);
    for (const item of scenarios) {
      const event = await getEventRouteRecord(item.title);
      if (!event) throw new Error(item.title);
      expect(item.desc).toContain("情景");
      expect(event.detail?.pages.length).toBeGreaterThan(0);
      expect(event.resolvedReferences.length).toBeGreaterThan(0);
      const html = renderToStaticMarkup(RecordReferences({ references: event.resolvedReferences }));
      expect(html).toContain('href="https://');
    }
  });

  it("keeps lightweight catalogs synchronized with canonical sources", () => {
    expect(HISTORY_EVENT_CATALOG).toHaveLength(EVENTS.length);
    expect(HISTORY_FIGURE_CATALOG).toHaveLength(FIGURES.length);
    expect(HISTORY_EVENT_CATALOG[0]).not.toHaveProperty("longDesc");
    expect(HISTORY_FIGURE_CATALOG[0]).not.toHaveProperty("longDesc");
    expect(HISTORY_FIGURE_CATALOG[0]).not.toHaveProperty("achievements");
  });

  it("deduplicates the combined timeline while preserving broad coverage", () => {
    const titles = HISTORY_TIMELINE_CATALOG.map((event) => event.title);
    expect(new Set(titles).size).toBe(titles.length);
    expect(HISTORY_TIMELINE_CATALOG).toHaveLength(281);
    expect(new Set(HISTORY_TIMELINE_CATALOG.map((event) => event.era))).toEqual(
      new Set([
        "prehistoric",
        "classical",
        "medieval",
        "earlyModern",
        "modern",
        "contemporary",
        "future",
      ])
    );
  });

  it("loads only the selected era record for event and figure detail routes", async () => {
    const eventSummary = getHistoryEventSummary("工业革命");
    const figureSummary = getHistoryFigureSummary("孔子");
    expect(eventSummary?.era).toBe("earlyModern");
    expect(figureSummary?.era).toBe("classical");

    const event = await getEventRouteRecord("工业革命");
    const figure = await getFigureRouteRecord("孔子");
    expect(event?.title).toBe("工业革命");
    expect(event?.resolvedReferences.length).toBeGreaterThan(0);
    expect(figure?.name).toBe("孔子");
    expect(figure?.longDesc.length).toBeGreaterThan(100);
  });

  it("loads timeline prose on demand from the event's era shard", async () => {
    const record = await loadTimelineDetail("prehistoric", "农业革命");
    expect(record?.detail?.pages.length).toBeGreaterThan(0);
    expect(record?.longDesc.length).toBeGreaterThan(100);
  });

  it.each([
    ["events", "工业革命", () => import("@/app/human-history/events/[slug]/page")],
    ["figures", "孔子", () => import("@/app/human-history/figures/[slug]/page")],
    [
      "knowledge",
      "近代--美洲--海地革命",
      () => import("@/app/human-history/knowledge/[slug]/page"),
    ],
  ] as const)("prepares %s details for offline reading", async (section, slug, load) => {
    const Page = (await load()).default;
    const article = await Page({ params: Promise.resolve({ slug }) });
    // ArticleLayout registers its own url for offline reading.
    const layout = [article, ...Children.toArray(article.props.children)].find(
      (child) => isValidElement(child) && child.type === ArticleLayout
    );
    expect(isValidElement<{ url: string }>(layout) && layout.props.url).toBe(
      `/human-history/${section}/${slug}`
    );
  });

  it("keeps published history citations clickable", async () => {
    const { default: Page } = await import("@/app/human-history/knowledge/[slug]/page");
    const article = await Page({ params: Promise.resolve({ slug: "文明--美索不达米亚" }) });
    const html = renderToStaticMarkup(article);

    expect(html).toContain('href="https://www.metmuseum.org/art/collection/search/327384"');
    expect(html).toMatch(/search\/327384"[^>]*>[^<]*1988\.433\.2<\/a>/);
  });

  it("draws a timeline block as a timeline, not as code", async () => {
    const { default: Page } = await import("@/app/human-history/knowledge/[slug]/page");
    const article = await Page({ params: Promise.resolve({ slug: "事件--二战" }) });
    const html = renderToStaticMarkup(article);
    expect(html).toContain('class="kit-timeline"');
    expect(html).not.toContain("<pre");
  });

  it("gives repeated section titles separate anchors on the modern history overview", async () => {
    const { default: Page } = await import("@/app/human-history/knowledge/[slug]/page");
    const article = await Page({ params: Promise.resolve({ slug: "现代--概述" }) });
    const html = renderToStaticMarkup(article);
    expect(html).toMatch(/<h2[^>]+id="两次世界大战"[^>]*>两次世界大战<\/h2>/);
    expect(html).toMatch(/<h3[^>]+id="两次世界大战-2"[^>]*>两次世界大战<\/h3>/);
    expect(html.match(/<pre\b/g)).toHaveLength(1);
    expect(html).toMatch(/<pre\b[\s\S]+?<code\b[\s\S]+?<\/code>/);
  });

  // Read from the article itself: the date moves whenever the text is edited.
  const editorialDate = (file: string) =>
    /^updated: "?(\d{4}-\d{2}-\d{2})/m.exec(
      readFileSync(join(ROOT, "content/human-history/knowledge-base", file), "utf8")
    )?.[1];

  it.each([
    ["近代--美洲--海地革命", editorialDate("近代/美洲/海地革命.md")],
    ["远古时期--大洋洲--波利尼西亚航海", undefined],
  ])("uses the editorial date in structured data for %s", async (slug, updated) => {
    const { default: Page } = await import("@/app/human-history/knowledge/[slug]/page");
    const article = await Page({ params: Promise.resolve({ slug }) });
    const script = Children.toArray(article.props.children).find(
      (child) => isValidElement(child) && child.type === "script"
    );
    expect(isValidElement(script)).toBe(true);
    if (!isValidElement<{ dangerouslySetInnerHTML: { __html: string } }>(script)) return;

    const schema = JSON.parse(script.props.dangerouslySetInnerHTML.__html);
    expect(schema).not.toHaveProperty("datePublished");
    if (updated) expect(schema).toHaveProperty("dateModified", updated);
    else expect(schema).not.toHaveProperty("dateModified");
  });

  it("keeps full prose modules out of the timeline shell and graph catalogs", () => {
    const timelineSource = readFileSync(
      join(ROOT, "subjects/history/page-renderers/timeline.js"),
      "utf8"
    );
    const historyGraphSource = readFileSync(
      join(ROOT, "subjects/history/lib/graph-data.ts"),
      "utf8"
    );
    const globalGraphSource = readFileSync(
      join(ROOT, "subjects/knowledge-graph/data/history-nodes.ts"),
      "utf8"
    );

    for (const source of [timelineSource, historyGraphSource, globalGraphSource]) {
      expect(source).not.toContain("data/event-details");
      expect(source).not.toContain("data/figures.js");
      expect(source).not.toContain("data/events.js");
    }
    expect(timelineSource).toContain("loadTimelineDetail");
  });

  it("keeps full lecture prose out of the scholarly grid chunk", () => {
    const scholarlySource = readFileSync(
      join(ROOT, "subjects/history/page-renderers/scholarly.js"),
      "utf8"
    );
    const scholarlyModalSource = readFileSync(
      join(ROOT, "subjects/history/components/history/scholarly-modal.js"),
      "utf8"
    );

    expect(scholarlySource).not.toContain("data/scholarly-index");
    expect(scholarlySource).not.toContain("data/scholarly/scholarly-batch");
    expect(scholarlySource).not.toContain("data/events.js");
    expect(scholarlySource).toContain("SCHOLARLY_SUMMARIES");
    // The modal may only reach lecture prose through the per-batch loader.
    expect(scholarlyModalSource).not.toContain("data/scholarly-index");
    expect(scholarlyModalSource).not.toContain("data/scholarly/scholarly-batch");
    expect(scholarlyModalSource).toContain("loadScholarlyDetail");
  });
});

describe("human-history graph article links", () => {
  function node(type: HistoryGraphNode["type"], label: string, slug: string): HistoryGraphNode {
    return {
      id: `history:${type}-${slug}`,
      label,
      type,
      slug,
      tags: [],
      description: "",
    };
  }

  it("links event and figure nodes to their exact readable detail pages", () => {
    expect(resolveNodeUrl(node("event", "工业革命", "工业革命"))).toBe(
      `/human-history/events/${encodeURIComponent("工业革命")}`
    );
    expect(resolveNodeUrl(node("figure", "孔子", "孔子"))).toBe(
      `/human-history/figures/${encodeURIComponent("孔子")}`
    );
    expect(resolveNodeUrl(node("era", "近代", "early-modern"))).toBe(
      "/human-history/eras/earlyModern"
    );
  });
});
