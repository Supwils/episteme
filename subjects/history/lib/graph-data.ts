import { FIGURE_EVENT_LINKS } from "@/content/human-history/data/figure-event-links";
import { ERAS } from "@/content/human-history/data/eras";
import {
  HISTORY_EVENT_CATALOG,
  HISTORY_FIGURE_CATALOG,
} from "@/subjects/history/lib/history-catalog";

export type HistoryNodeType = "event" | "figure" | "era";

export type HistoryGraphNode = {
  id: string;
  label: string;
  type: HistoryNodeType;
  slug: string;
  era?: string;
  year?: number;
  tags: string[];
  description: string;
  region?: string;
};

export type HistoryGraphEdge = {
  source: string;
  target: string;
  type: "figure-event" | "era-event" | "era-figure" | "temporal" | "era-seq";
  label?: string;
};

interface EraRecord {
  id: string;
  name: string;
  startYear: number;
  endYear: number;
  desc: string;
  highlights: string[];
  color?: string;
}

interface EventRecord {
  year: number;
  title: string;
  desc: string;
  era: string;
  region: string;
  cat: string;
  references?: string[];
}

interface FigureRecord {
  name: string;
  birth: number;
  death: number | null;
  desc: string;
  era: string;
  region: string;
  domain: string;
  impact: string[];
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\u4e00-\u9fff]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function toId(type: string, name: string): string {
  return `history:${type}-${slugify(name)}`;
}

const ERA_ID_MAP: Record<string, string> = {
  prehistoric: "prehistoric",
  classical: "classical",
  medieval: "medieval",
  earlyModern: "early-modern",
  modern: "modern",
  contemporary: "contemporary",
  future: "future",
};

function eraNodeId(eraId: string): string {
  return `history:era-${ERA_ID_MAP[eraId] ?? eraId}`;
}

const eras = ERAS as unknown as EraRecord[];
const events = HISTORY_EVENT_CATALOG as unknown as EventRecord[];
const figures = HISTORY_FIGURE_CATALOG as unknown as FigureRecord[];

const ERA_NAMES: Record<string, string> = {};
for (const era of eras) {
  ERA_NAMES[era.id] = era.name;
}

const ERA_COLORS: Record<string, string> = {};
for (const era of eras) {
  ERA_COLORS[era.id] = era.color ?? "#c8a951";
}

export const ERA_ID_MAP_EXPORT = ERA_ID_MAP;

export function getEraColor(eraId: string): string {
  return ERA_COLORS[eraId] ?? "#c8a951";
}

export function buildHistoryNodes(): HistoryGraphNode[] {
  const eraNodes: HistoryGraphNode[] = eras.map((era) => ({
    id: eraNodeId(era.id),
    label: era.name,
    type: "era" as const,
    era: ERA_ID_MAP[era.id] ?? era.id,
    slug: ERA_ID_MAP[era.id] ?? era.id,
    tags: era.highlights ?? [],
    description: era.desc ?? "",
  }));

  const eventNodes: HistoryGraphNode[] = events.map((ev) => ({
    id: toId("event", ev.title),
    label: ev.title,
    type: "event" as const,
    slug: slugify(ev.title),
    era: ERA_ID_MAP[ev.era] ?? ev.era,
    year: ev.year,
    tags: [ev.cat, ev.region, ...(ev.references ?? [])],
    description: ev.desc ?? "",
    region: ev.region,
  }));

  const figureNodes: HistoryGraphNode[] = figures.map((fig) => ({
    id: toId("figure", fig.name),
    label: fig.name,
    type: "figure" as const,
    slug: slugify(fig.name),
    era: ERA_ID_MAP[fig.era] ?? fig.era,
    year: fig.birth,
    tags: [fig.domain, fig.region, ...(fig.impact ?? []).slice(0, 3)],
    description: fig.desc ?? "",
    region: fig.region,
  }));

  return [...eraNodes, ...eventNodes, ...figureNodes];
}

export function buildHistoryEdges(): HistoryGraphEdge[] {
  const nodeIds = new Set(buildHistoryNodes().map((n) => n.id));
  const edges: HistoryGraphEdge[] = [];

  for (const ev of events) {
    const eid = eraNodeId(ev.era);
    const eventId = toId("event", ev.title);
    if (nodeIds.has(eid) && nodeIds.has(eventId)) {
      edges.push({ source: eid, target: eventId, type: "era-event" });
    }
  }

  for (const fig of figures) {
    const eid = eraNodeId(fig.era);
    const figureId = toId("figure", fig.name);
    if (nodeIds.has(eid) && nodeIds.has(figureId)) {
      edges.push({ source: eid, target: figureId, type: "era-figure" });
    }
  }

  for (const link of FIGURE_EVENT_LINKS) {
    const figureId = toId("figure", link.figure);
    const eventId = toId("event", link.eventTitle);
    if (nodeIds.has(figureId) && nodeIds.has(eventId)) {
      edges.push({
        source: figureId,
        target: eventId,
        type: "figure-event",
        label: `${link.figure} → ${link.eventTitle}`,
      });
    }
  }

  for (let i = 0; i < eras.length - 1; i++) {
    const currentId = eraNodeId(eras[i]!.id);
    const nextId = eraNodeId(eras[i + 1]!.id);
    if (nodeIds.has(currentId) && nodeIds.has(nextId)) {
      edges.push({ source: currentId, target: nextId, type: "era-seq" });
    }
  }

  const eventsByRegion: Record<string, EventRecord[]> = {};
  for (const ev of events) {
    if (!eventsByRegion[ev.region]) eventsByRegion[ev.region] = [];
    eventsByRegion[ev.region]!.push(ev);
  }

  const YEAR_THRESHOLD = 50;
  for (const region of Object.keys(eventsByRegion)) {
    const regionEvents = eventsByRegion[region]!.sort((a, b) => a.year - b.year);
    for (let i = 0; i < regionEvents.length; i++) {
      for (let j = i + 1; j < regionEvents.length; j++) {
        const a = regionEvents[i]!;
        const b = regionEvents[j]!;
        if (b.year - a.year > YEAR_THRESHOLD) break;
        if (a.era === b.era) {
          const aId = toId("event", a.title);
          const bId = toId("event", b.title);
          if (nodeIds.has(aId) && nodeIds.has(bId)) {
            edges.push({ source: aId, target: bId, type: "temporal" });
          }
        }
      }
    }
  }

  return deduplicateEdges(edges);
}

function deduplicateEdges(edges: HistoryGraphEdge[]): HistoryGraphEdge[] {
  const seen = new Set<string>();
  const result: HistoryGraphEdge[] = [];
  for (const edge of edges) {
    const key = `${edge.source}|${edge.target}|${edge.type}`;
    const reverseKey = `${edge.target}|${edge.source}|${edge.type}`;
    if (!seen.has(key) && !seen.has(reverseKey)) {
      seen.add(key);
      result.push(edge);
    }
  }
  return result;
}

export function getUniqueRegions(): string[] {
  const regions = new Set<string>();
  for (const ev of events) regions.add(ev.region);
  for (const fig of figures) regions.add(fig.region);
  return [...regions].sort();
}

export function getUniqueEras(): { id: string; name: string }[] {
  return eras.map((era) => ({ id: ERA_ID_MAP[era.id] ?? era.id, name: era.name }));
}

export function getUniqueCategories(): string[] {
  const cats = new Set<string>();
  for (const ev of events) cats.add(ev.cat);
  return [...cats].sort();
}
