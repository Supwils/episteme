import path from "node:path";
import { loadContentBySlug } from "@/lib/content-article";
import { getDomainContentDir } from "@/lib/content-paths";
import { articleDateOnly, authorSummary } from "@/lib/content-utils";
import { LIFE_SCIENCE_EVENT_ARTICLES } from "@/lib/search/article-route-aliases";

/**
 * Long-form deep-dive articles for major life-history events
 * (content/life-science/events/*.mdx). They had no route; instead of an orphan
 * section, each is surfaced inline on its matching timeline event page.
 * Server-only (fs).
 */
const EVENTS_DIR = path.join(getDomainContentDir("life-science"), "events");

export interface EventDetail {
  title: string;
  body: string;
  summary?: string;
  updated?: string;
}

const eventDetailCache = new Map<string, EventDetail | null>();

export function getEventDetailForTimeline(timelineEventId: string): EventDetail | null {
  const slug = LIFE_SCIENCE_EVENT_ARTICLES[timelineEventId];
  if (!slug) return null;
  const article = loadContentBySlug(
    EVENTS_DIR,
    slug,
    eventDetailCache,
    (data, content): EventDetail => ({
      title: typeof data.title === "string" ? data.title : "深入详解",
      body: content.replace(/^\s*#\s+.+\n+/, "").trim(),
      summary: authorSummary(data),
      updated: articleDateOnly(data.updated),
    })
  );
  if (!article || !article.body) return null;
  return article;
}
