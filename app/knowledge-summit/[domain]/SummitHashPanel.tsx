"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SummitPanel } from "../SummitPanel";
import {
  panelNodeFromElement,
  revealSummitNode,
  summitIndexFromHash,
  type SummitOffPageLinks,
} from "../summit-dom";
import { summitNodeHref } from "@/lib/summit-anchor";
import type { SummitPanelLink } from "@/lib/summit-cards";

/** 学科页不载三维。哈希能打开侧栏，因为条目已经在这页的目录里。 */
export function SummitHashPanel({
  domain,
  offPage,
}: {
  domain: string;
  /** Names and paths of related entries that live on other subject pages. */
  offPage?: SummitOffPageLinks;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [missing, setMissing] = useState(false);
  const panelHash = useRef("");
  const close = useCallback(() => {
    if (panelHash.current && window.location.hash === panelHash.current) replaceHash("");
    panelHash.current = "";
    setSelected(null);
  }, []);

  useEffect(() => {
    const apply = () => {
      const hash = window.location.hash;
      const index = summitIndexFromHash(hash);
      panelHash.current = index === null ? "" : hash;
      setMissing(index === null && /^#summit-(id|node)-/.test(hash));
      if (index !== null) revealSummitNode(index);
      setSelected(index);
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  function openLink(link: SummitPanelLink) {
    if (!link.nodeId) return;
    const href = summitNodeHref(link.domain, link.nodeId);
    if (link.domain !== domain) {
      window.location.assign(href);
      return;
    }
    const { hash } = new URL(href, window.location.origin);
    replaceHash(hash);
    panelHash.current = hash;
    revealSummitNode(link.index);
    setSelected(link.index);
  }

  if (missing) return <p role="status">这条链接对应的条目已不在本学科目录中。</p>;
  if (selected === null) return null;
  const node = panelNodeFromElement(selected, offPage);
  if (!node) return null;
  return <SummitPanel node={node} onClose={close} onOpen={openLink} />;
}

function replaceHash(hash: string) {
  if (window.location.hash === hash) return;
  const url = new URL(window.location.href);
  url.hash = hash;
  window.history.replaceState(window.history.state, "", url);
}
