import type { SummitPanelLink, SummitPanelNode } from "@/lib/summit-cards";
import type { KnowledgeLevel } from "@/lib/knowledge-levels";
import { summitAnchor } from "@/lib/summit-anchor";

/**
 * Relation targets that are not in this page's directory, keyed by scene index:
 * [node id, route domain, label, article href]. Targets on the page are read
 * from their own element, so each name and path is sent once per page.
 */
export type SummitOffPageLinks = Readonly<
  Record<string, readonly [id: string, domain: string, label: string, href: string | null]>
>;

const ANCHOR_PREFIX = summitAnchor("");
const DOMAIN_PREFIX = "summit-domain-";

/** `data-links` on a directory entry: prerequisite indexes, a bar, neighbour indexes. */
export function packSummitRelations(
  prereq: readonly number[],
  neighbors: readonly number[]
): string | undefined {
  if (prereq.length === 0 && neighbors.length === 0) return undefined;
  return `${prereq.join(" ")}|${neighbors.join(" ")}`;
}

export function summitNodeElement(index: number): HTMLElement | null {
  if (!Number.isInteger(index) || index < 0) return null;
  return document.querySelector<HTMLElement>(`[data-summit-index="${index}"]`);
}

/** The numeric alias belongs to the published list item; its child carries today's scene index. */
export function summitIndexFromHash(hash: string): number | null {
  let id: string;
  try {
    id = decodeURIComponent(hash.slice(1));
  } catch {
    return null;
  }
  const anchor = document.getElementById(id);
  const entry = /^summit-node-\d+$/.test(id)
    ? anchor?.querySelector<HTMLElement>("[data-summit-index]")
    : id.startsWith("summit-id-")
      ? anchor
      : null;
  if (!entry?.dataset.summitIndex) return null;
  return Number(entry.dataset.summitIndex);
}

export function summitNodeLabel(index: number): string {
  return summitNodeElement(index)?.textContent?.trim() || "";
}

export function revealSummitNode(index: number) {
  let parent = summitNodeElement(index)?.parentElement ?? null;
  while (parent) {
    if (parent instanceof HTMLDetailsElement) parent.open = true;
    parent = parent.parentElement;
  }
}

/** 学科页上的节点。data-links 只写序号；不在本页的邻域条目从 offPage 里取名字和链接。 */
export function panelNodeFromElement(
  index: number,
  offPage: SummitOffPageLinks = {}
): SummitPanelNode | null {
  const node = summitNodeElement(index);
  if (!node) return null;
  const levelValue = Number(node.dataset.level);
  const [prereq = "", neighbors = ""] = (node.dataset.links ?? "").split("|");
  return {
    index,
    label: node.textContent?.trim() || "未命名",
    level: asLevel(levelValue),
    domainId: domainOf(node),
    dek: node.dataset.dek || null,
    href: node.getAttribute("href"),
    prereq: relationLinks(prereq, offPage),
    neighbors: relationLinks(neighbors, offPage),
  };
}

function relationLinks(indexes: string, offPage: SummitOffPageLinks): SummitPanelLink[] {
  return indexes.split(" ").flatMap((part) => {
    if (!/^\d+$/.test(part)) return [];
    const index = Number(part);
    const onPage = summitNodeElement(index);
    if (onPage) return onPageLink(index, onPage);
    return offPageLink(index, offPage[part]);
  });
}

function onPageLink(index: number, element: HTMLElement): SummitPanelLink[] {
  if (!element.id.startsWith(ANCHOR_PREFIX)) return [];
  return [
    {
      index,
      nodeId: element.id.slice(ANCHOR_PREFIX.length),
      domain: domainOf(element),
      label: element.textContent?.trim() || "",
      href: internalHref(element.getAttribute("href")),
    },
  ];
}

function offPageLink(index: number, entry: unknown): SummitPanelLink[] {
  if (!Array.isArray(entry)) return [];
  const [nodeId, domain, label, href] = entry as unknown[];
  if (typeof nodeId !== "string" || typeof domain !== "string" || typeof label !== "string")
    return [];
  return [{ index, nodeId, domain, label, href: internalHref(href) }];
}

function domainOf(element: HTMLElement): string {
  return element.closest(`[id^='${DOMAIN_PREFIX}']`)?.id.slice(DOMAIN_PREFIX.length) ?? "";
}

function internalHref(value: unknown): string | null {
  return typeof value === "string" && value.startsWith("/") ? value : null;
}

function asLevel(value: number): KnowledgeLevel {
  if (value === 1 || value === 2 || value === 3 || value === 4 || value === 5) return value;
  return 1;
}
