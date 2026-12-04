import Link from "next/link";
import { summitAnchor } from "@/lib/summit-anchor";
import publishedNodeIds from "@/lib/summit-legacy-ac228317.json";
import type { SummitClusterGroup } from "@/lib/summit-catalog";
import type { SummitNodeRecord } from "@/lib/summit-model";
import { availableScientistArticleHref } from "@/lib/scientist-article-href";
import { packSummitRelations, type SummitOffPageLinks } from "./summit-dom";

// Frozen from the graph shipped in ac228317. Its positions were public URLs.
const publishedIndexes = new Map(publishedNodeIds.map((id, index) => [id, index]));

/** 山体页：簇、领域名、五条汇流。文章在学科页。 */
export function SummitOverview({
  groups,
  beacons,
}: {
  groups: readonly SummitClusterGroup[];
  beacons: readonly { id: string; title: string }[];
}) {
  return (
    <div className="summit-directory">
      <BeaconList beacons={beacons} />
      <h2 id="summit-catalog-title">按学科查阅</h2>
      {groups.map((cluster) => (
        <details key={cluster.id} className="summit-cluster">
          <summary>{cluster.label}</summary>
          <ul>
            {cluster.domains.map((domain) => (
              <li key={domain.id}>
                <Link id={`summit-domain-${domain.id}`} href={`/knowledge-summit/${domain.id}`}>
                  {domain.seal} {domain.name}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  );
}

/** 一个学科的文章。没有脚本也能顺着链接读下去。 */
export function SummitDirectory({
  groups,
  nodes,
}: {
  groups: readonly SummitClusterGroup[];
  nodes: readonly SummitNodeRecord[];
}) {
  return (
    <div className="summit-directory">
      <h2 id="summit-catalog-title">按层级查阅</h2>
      {groups.map((cluster) => (
        <details key={cluster.id} className="summit-cluster" open>
          <summary>{cluster.label}</summary>
          {cluster.domains.map((domain) => (
            <details
              key={domain.id}
              id={`summit-domain-${domain.id}`}
              className="summit-domain"
              open
            >
              <summary>
                {domain.seal} {domain.name}
              </summary>
              {domain.levels.map((level) => (
                <section key={level.level} aria-label={`L${level.level} ${level.label}`}>
                  <h3>
                    L{level.level} {level.label}
                  </h3>
                  <ul>
                    {level.nodes.map((node) => (
                      <li
                        key={node.id}
                        id={
                          publishedIndexes.has(node.id)
                            ? `summit-node-${publishedIndexes.get(node.id)}`
                            : undefined
                        }
                      >
                        <NodeLink node={node} nodes={nodes} />
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </details>
          ))}
        </details>
      ))}
    </div>
  );
}

function BeaconList({ beacons }: { beacons: readonly { id: string; title: string }[] }) {
  return (
    <section aria-labelledby="summit-beacons-title">
      <h2 id="summit-beacons-title">汇流</h2>
      <ul>
        {beacons.map((beacon) => (
          <li key={beacon.id}>
            <Link href={`/knowledge-confluence/${beacon.id}`}>{beacon.title}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function NodeLink({ node, nodes }: { node: SummitNodeRecord; nodes: readonly SummitNodeRecord[] }) {
  const href = availableScientistArticleHref(node.url);
  // Absent keys stay out of the flight payload; an undefined one is written as "$undefined".
  const extras = {
    id: summitAnchor(node.id),
    "data-summit-index": node.index,
    "data-level": node.level,
    ...(node.dek ? { "data-dek": node.dek } : null),
    ...relationAttribute(node, nodes),
  };
  if (!href) return <span {...extras}>{node.label}</span>;
  return (
    <Link {...extras} href={href}>
      {node.label}
    </Link>
  );
}

function relationAttribute(node: SummitNodeRecord, nodes: readonly SummitNodeRecord[]) {
  const links = packSummitRelations(
    relationTargets(node.prereq, nodes).map((target) => target.index),
    relationTargets(node.neighbors, nodes).map((target) => target.index)
  );
  return links ? { "data-links": links } : null;
}

function relationTargets(
  indexes: readonly number[],
  nodes: readonly SummitNodeRecord[]
): SummitNodeRecord[] {
  return indexes.flatMap((index) => nodes[index] ?? []);
}

/**
 * The entries a directory points at but does not list. Pass the result to
 * SummitHashPanel: as a client prop it is sent once, where the same names
 * inside every entry's attribute were sent per reference and again in the
 * flight payload.
 */
export function summitOffPageLinks(
  groups: readonly SummitClusterGroup[],
  nodes: readonly SummitNodeRecord[]
): SummitOffPageLinks {
  const listed = groups.flatMap((cluster) =>
    cluster.domains.flatMap((domain) => domain.levels.flatMap((level) => level.nodes))
  );
  const onPage = new Set(listed.map((node) => node.index));
  const links: Record<string, SummitOffPageLinks[string]> = {};
  for (const node of listed) {
    for (const target of relationTargets([...node.prereq, ...node.neighbors], nodes)) {
      if (onPage.has(target.index)) continue;
      links[target.index] = [
        target.id,
        target.routeDomain,
        target.label,
        availableScientistArticleHref(target.url),
      ];
    }
  }
  return links;
}
