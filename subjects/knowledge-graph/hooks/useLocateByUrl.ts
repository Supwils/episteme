"use client";

import { useEffect, type Dispatch, type SetStateAction } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { articleHrefVariants, normalizeArticleHref } from "@/lib/article-path";
import { mergedArticleTarget } from "@/lib/merged-article-paths";
import type { GraphNode } from "../data/types";
import { resolveNodeUrl } from "../components/detail-panel/constants";

/**
 * `?at=<article url>` → `?focus=<node id>`. Callers outside the graph (the ⌘K
 * preview's 「在图谱中定位」) know an article's URL but not its node id; the
 * graph owns that mapping. An URL with no node simply opens the graph unfocused.
 */
export function findNodeIdByUrl(nodes: readonly GraphNode[], url: string): string | null {
  const findByPath = (href: string) => {
    const paths = articleHrefVariants(href);
    const hashIndex = href.indexOf("#");
    if (hashIndex >= 0) {
      const fragment = href.slice(hashIndex);
      const sectionPaths = paths.map((path) => `${path}${fragment}`);
      const section = nodes.find((node) => sectionPaths.includes(resolveNodeUrl(node) ?? ""));
      if (section) return section.id;
    }
    return nodes.find((node) => paths.includes(resolveNodeUrl(node) ?? ""))?.id ?? null;
  };
  const directId = findByPath(url);
  if (directId) return directId;
  const mergedPath = mergedArticleTarget(normalizeArticleHref(url));
  return mergedPath ? findByPath(mergedPath) : null;
}

export function useLocateByUrl(
  nodes: readonly GraphNode[],
  setType: Dispatch<SetStateAction<GraphNode["type"] | null>>
) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const at = searchParams.get("at");

  useEffect(() => {
    if (!at || nodes.length === 0) return;
    const next = new URLSearchParams(searchParams.toString());
    next.delete("at");
    const nodeId = findNodeIdByUrl(nodes, at);
    if (nodeId) {
      const type = nodes.find((node) => node.id === nodeId)?.type;
      setType((current) => (current === type ? current : null));
      next.set("focus", nodeId);
    }
    const query = next.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }, [at, nodes, pathname, router, searchParams, setType]);
}
