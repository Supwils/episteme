import { FIGURE_EVENT_LINKS } from "@/content/human-history/data/figure-event-links";
import { ERAS } from "@/content/human-history/data/eras";
import { EVENT_CATALOG } from "@/content/human-history/data/generated/event-catalog.js";
import { FIGURE_CATALOG } from "@/content/human-history/data/generated/figure-catalog.js";
import { CROSS_LINKS } from "@/lib/cross-links/api";

type HistoryNode = {
  id: string;
  label: string;
  domain: "history";
  type: "event" | "figure" | "era";
  slug: string;
  era?: string;
  year?: number;
  tags: string[];
  description: string;
};

type HistoryEdge = {
  source: string;
  target: string;
  relationship: string;
  type: "temporal" | "hierarchy" | "cross-reference";
};

interface EraRecord {
  id: string;
  name: string;
  startYear: number;
  endYear: number;
  desc: string;
  highlights: string[];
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
const events = EVENT_CATALOG as unknown as EventRecord[];
const figures = FIGURE_CATALOG as unknown as FigureRecord[];

const ERA_NAMES: Record<string, string> = {};
for (const era of eras) {
  ERA_NAMES[era.id] = era.name;
}

const eraNodes: HistoryNode[] = eras.map((era: EraRecord) => ({
  id: eraNodeId(era.id),
  label: era.name,
  domain: "history" as const,
  type: "era" as const,
  slug: ERA_ID_MAP[era.id] ?? era.id,
  tags: era.highlights ?? [],
  description: era.desc ?? "",
}));

const eventNodes: HistoryNode[] = events.map((ev: EventRecord) => ({
  id: toId("event", ev.title),
  label: ev.title,
  domain: "history" as const,
  type: "event" as const,
  slug: slugify(ev.title),
  era: ERA_ID_MAP[ev.era] ?? ev.era,
  year: ev.year,
  tags: [ev.cat, ev.region, ...(ev.references ?? [])],
  description: ev.desc ?? "",
}));

const figureNodes: HistoryNode[] = figures.map((fig: FigureRecord) => ({
  id: toId("figure", fig.name),
  label: fig.name,
  domain: "history" as const,
  type: "figure" as const,
  slug: slugify(fig.name),
  era: ERA_ID_MAP[fig.era] ?? fig.era,
  year: fig.birth,
  tags: [fig.domain, fig.region, ...(fig.impact ?? []).slice(0, 3)],
  description: fig.desc ?? "",
}));

export const HISTORY_NODES: HistoryNode[] = [...eraNodes, ...eventNodes, ...figureNodes];

const nodeIds = new Set(HISTORY_NODES.map((n) => n.id));

function buildHierarchyEdges(): HistoryEdge[] {
  const edges: HistoryEdge[] = [];

  for (const ev of events) {
    const eid = eraNodeId(ev.era);
    const eventId = toId("event", ev.title);
    if (nodeIds.has(eid) && nodeIds.has(eventId)) {
      edges.push({
        source: eid,
        target: eventId,
        relationship: `${ERA_NAMES[ev.era] ?? ev.era} → ${ev.title}`,
        type: "hierarchy",
      });
    }
  }

  for (const fig of figures) {
    const eid = eraNodeId(fig.era);
    const figureId = toId("figure", fig.name);
    if (nodeIds.has(eid) && nodeIds.has(figureId)) {
      edges.push({
        source: eid,
        target: figureId,
        relationship: `${ERA_NAMES[fig.era] ?? fig.era} → ${fig.name}`,
        type: "hierarchy",
      });
    }
  }

  return edges;
}

function buildFigureEventEdges(): HistoryEdge[] {
  const edges: HistoryEdge[] = [];

  for (const link of FIGURE_EVENT_LINKS) {
    const figureId = toId("figure", link.figure);
    const eventId = toId("event", link.eventTitle);
    if (nodeIds.has(figureId) && nodeIds.has(eventId)) {
      edges.push({
        source: figureId,
        target: eventId,
        relationship: `${link.figure} ↔ ${link.eventTitle}`,
        type: "hierarchy",
      });
    }
  }

  return edges;
}

function buildTemporalEdges(): HistoryEdge[] {
  const edges: HistoryEdge[] = [];
  const YEAR_THRESHOLD = 50;

  const eventsByRegion: Record<string, EventRecord[]> = {};
  for (const ev of events) {
    if (!eventsByRegion[ev.region]) eventsByRegion[ev.region] = [];
    eventsByRegion[ev.region]!.push(ev);
  }

  for (const region of Object.keys(eventsByRegion)) {
    const regionEvents = eventsByRegion[region]!.sort((a, b) => a.year - b.year);
    for (let i = 0; i < regionEvents.length; i++) {
      for (let j = i + 1; j < regionEvents.length; j++) {
        const a = regionEvents[i]!;
        const b = regionEvents[j]!;
        const diff = b.year - a.year;
        if (diff > YEAR_THRESHOLD) break;
        if (a.era === b.era) {
          const aId = toId("event", a.title);
          const bId = toId("event", b.title);
          if (nodeIds.has(aId) && nodeIds.has(bId)) {
            edges.push({
              source: aId,
              target: bId,
              relationship: `${a.title} ↔ ${b.title} (${region})`,
              type: "temporal",
            });
          }
        }
      }
    }
  }

  return edges;
}

function buildCrossReferenceEdges(): HistoryEdge[] {
  const edges: HistoryEdge[] = [];

  for (const link of CROSS_LINKS) {
    if (link.sourceApp !== "human-history" && link.targetApp !== "human-history") continue;

    const historySide = link.sourceApp === "human-history" ? "source" : "target";
    const otherSide = historySide === "source" ? "target" : "source";
    const otherApp = link[`${otherSide}App` as keyof typeof link] as string;

    if (otherApp !== "philosophy" && otherApp !== "universe-physics" && otherApp !== "life-science")
      continue;

    const historyRawId = link[`${historySide}Id` as keyof typeof link] as string;
    const historyId = toId("event", historyRawId);
    if (!nodeIds.has(historyId)) continue;

    const otherRawId = link[`${otherSide}Id` as keyof typeof link] as string;
    const otherDomainPrefix = otherApp === "universe-physics" ? "physics" : otherApp;
    const otherId = `${otherDomainPrefix}:${otherRawId}`;

    edges.push({
      source: historyId,
      target: otherId,
      relationship: link.relationship,
      type: "cross-reference",
    });
  }

  return edges;
}

function deduplicateEdges(edges: HistoryEdge[]): HistoryEdge[] {
  const seen = new Set<string>();
  const result: HistoryEdge[] = [];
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

export const HISTORY_EDGES: HistoryEdge[] = deduplicateEdges([
  ...buildHierarchyEdges(),
  ...buildFigureEventEdges(),
  ...buildTemporalEdges(),
  ...buildCrossReferenceEdges(),
]);
