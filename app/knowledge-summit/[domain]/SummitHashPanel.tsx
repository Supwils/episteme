"use client";

import { useCallback, useEffect, useState } from "react";
import { SummitPanel } from "../SummitPanel";
import { panelNodeFromElement, revealSummitNode, summitIndexFromHash } from "../summit-dom";
import { summitNodeHref } from "@/lib/summit-anchor";
import type { SummitPanelLink } from "@/lib/summit-cards";

/** 学科页不载三维。哈希能打开侧栏，因为条目已经在这页的目录里。 */
export function SummitHashPanel({ domain }: { domain: string }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [missing, setMissing] = useState(false);
  const close = useCallback(() => setSelected(null), []);

  useEffect(() => {
    const apply = () => {
      const hash = window.location.hash;
      const index = summitIndexFromHash(hash);
      setMissing(index === null && /^#summit-(id|node)-/.test(hash));
      if (index !== null) revealSummitNode(index);
      setSelected(index);
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  if (missing) return <p role="status">这条链接对应的条目已不在本学科目录中。</p>;
  if (selected === null) return null;
  const node = panelNodeFromElement(selected);
  if (!node) return null;
  return (
    <SummitPanel
      node={node}
      onClose={close}
      onOpen={(link) => openLink(domain, link, setSelected)}
    />
  );
}

function openLink(domain: string, link: SummitPanelLink, select: (index: number) => void) {
  if (!link.nodeId) return;
  const href = summitNodeHref(link.domain, link.nodeId);
  if (link.domain === domain) {
    revealSummitNode(link.index);
    select(link.index);
    window.history.replaceState(window.history.state, "", href);
    return;
  }
  window.location.assign(href);
}
