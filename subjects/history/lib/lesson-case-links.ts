import type { LessonCase } from "@/content/human-history/data/lessons.js";
import { SCHOLARLY_TITLES } from "@/content/human-history/data/scholarly-titles.js";
import { getHistoryEventSummary, getHistoryFigureSummary } from "./history-catalog";
import { scholarlyReadingUrl } from "./scholarly-reading-url";

interface LessonLink {
  kind: "figure" | "event" | "lecture";
  title: string;
  href: string;
}

export function lessonCaseLinks({ relatedEvents, relatedFigures }: LessonCase) {
  const links: LessonLink[] = [];
  for (const title of relatedFigures) {
    if (getHistoryFigureSummary(title)) {
      links.push({
        kind: "figure",
        title,
        href: `/human-history/figures/${encodeURIComponent(title)}`,
      });
    }
  }
  for (const title of relatedEvents) {
    if (getHistoryEventSummary(title)) {
      links.push({
        kind: "event",
        title,
        href: `/human-history/events/${encodeURIComponent(title)}`,
      });
    }
    if (SCHOLARLY_TITLES.has(title)) {
      links.push({ kind: "lecture", title, href: scholarlyReadingUrl(title) });
    }
  }
  return links;
}
