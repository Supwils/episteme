import { DOMAINS } from "@/lib/data";
import { DOMAIN_SHORT_NAME } from "@/lib/domain-short-name";
import { graphDomainId } from "@/lib/domain-spine";
import { DOMAIN_WEDGES, polarToXY } from "@/lib/knowledge-geometry";
import { pigmentVar } from "@/lib/design/palette";
import { getDomainStats } from "@/lib/site-stats";

/** Node centres sit on this circle, in SVG units. */
const RING_RADIUS = 178;
const MIN_RADIUS = 18;
const MAX_RADIUS = 24;

type SubjectLink = { domain: string; links: number; via: { title: string; url: string } };

export type SubjectMapNode = {
  id: string;
  title: string;
  short: string;
  question: string;
  pigment: string;
  /** Opens the full graph on this subject alone. */
  graphHref: string;
  nodes: number;
  x: number;
  y: number;
  r: number;
  /** Strongest first. */
  links: SubjectLink[];
  hubs: { label: string; url: string }[];
};

export type SubjectMapChord = { from: string; to: string; links: number; d: string };

export type SubjectMapData = { nodes: SubjectMapNode[]; chords: SubjectMapChord[] };

const round = (value: number) => Number(value.toFixed(1));

/** The 22 subjects on the site's ring, joined by how often their articles cite each other. */
export function subjectMap(): SubjectMapData {
  const largest = Math.max(...DOMAINS.map(({ id }) => getDomainStats(id).graphNodes));
  const nodes = DOMAIN_WEDGES.map(({ domain, cluster, centerDeg }) => {
    const meta = DOMAINS.find(({ id }) => id === domain)!;
    const stats = getDomainStats(domain);
    const { x, y } = polarToXY(centerDeg, RING_RADIUS);
    return {
      id: domain,
      title: meta.title,
      short: DOMAIN_SHORT_NAME[domain]!,
      question: meta.question,
      pigment: pigmentVar(cluster),
      graphHref: `/knowledge-graph?domain=${graphDomainId(domain)}`,
      nodes: stats.graphNodes,
      x: round(x),
      y: round(y),
      r: round(MIN_RADIUS + (MAX_RADIUS - MIN_RADIUS) * Math.sqrt(stats.graphNodes / largest)),
      links: stats.bridges.filter((bridge) => bridge.domain in DOMAIN_SHORT_NAME),
      hubs: stats.hubs.slice(0, 5).map(({ label, url }) => ({ label, url })),
    };
  });

  const byId = new Map(nodes.map((node) => [node.id, node]));
  const chords = new Map<string, SubjectMapChord>();
  for (const node of nodes) {
    for (const { domain, links } of node.links) {
      const [from, to] = [node.id, domain].sort() as [string, string];
      const key = `${from}|${to}`;
      if (chords.has(key)) continue;
      const a = byId.get(from)!;
      const b = byId.get(to)!;
      // Pulled toward the centre, so neighbours arc clear of the nodes between them.
      const d = `M${a.x} ${a.y}Q${round((a.x + b.x) * 0.18)} ${round((a.y + b.y) * 0.18)} ${b.x} ${b.y}`;
      chords.set(key, { from, to, links, d });
    }
  }
  return { nodes, chords: [...chords.values()].sort((a, b) => a.links - b.links) };
}
