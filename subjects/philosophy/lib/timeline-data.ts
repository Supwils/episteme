export type TimelineEvent = {
  year: number;
  title: string;
  description: string;
  era: "古代" | "近代" | "现代" | "当代";
  category: "思想" | "著作" | "事件" | "学派";
  figures: string[];
  significance: 1 | 2 | 3;
};

import { ANCIENT_EVENTS } from "./timeline-data-ancient";
import { MODERN_EVENTS } from "./timeline-data-modern";

export const TIMELINE: TimelineEvent[] = [...ANCIENT_EVENTS, ...MODERN_EVENTS].sort(
  (a, b) => a.year - b.year
);

export const ERA_ORDER = ["古代", "近代", "现代", "当代"] as const;

export type TimelineEra = (typeof ERA_ORDER)[number];

export const ERA_LABELS: Record<TimelineEra, string> = {
  古代: "古典时代",
  近代: "中世纪与近代",
  现代: "现代哲学",
  当代: "当代哲学",
};

export const ERA_RANGES: Record<TimelineEra, string> = {
  古代: "公元前 600 年—公元 500 年",
  近代: "500—1800 年",
  现代: "1800—1950 年",
  当代: "1950—2025 年",
};

export function formatYear(year: number): string {
  return year < 0 ? `公元前 ${Math.abs(year)} 年` : `${year} 年`;
}
