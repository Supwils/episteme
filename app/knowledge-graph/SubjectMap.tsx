"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { preload } from "react-dom";
import { useEffect, useState, type CSSProperties, type MouseEvent } from "react";
import { SpriteSeal } from "@/components/design/SpriteSeal";
import {
  PAGE_FRAME_CLASS,
  PAGE_LEDE_CLASS,
  PAGE_TITLE_CLASS,
} from "@/components/chrome/page-frame";
import { isPlainSearchLinkClick } from "@/components/search/link-click";
import type { SealDomain } from "@/lib/design/seals";
import type { SubjectMapData, SubjectMapNode } from "@/lib/subject-map";
import { GRAPH_DATA_URL } from "@/subjects/knowledge-graph/lib/graph-wire";
import "./subject-map.css";

const TOP_PAIRS = 5;
/** Links per subject drawn before one is chosen; the rest appear on selection. */
const QUIET_BELOW = 150;

const strokeWidth = (links: number) => Number((Math.sqrt(links) / 4).toFixed(2));

/**
 * The graph's front page: 22 subjects instead of every article at once. The first
 * press on a subject shows what it connects to; the second opens its articles.
 */
export function SubjectMap({
  map: { nodes, chords },
  totalNodes,
}: {
  map: SubjectMapData;
  totalNodes: number;
}) {
  const router = useRouter();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const byId = new Map(nodes.map((node) => [node.id, node]));
  const selected = selectedId ? byId.get(selectedId) : undefined;
  const activeId = hoveredId ?? selected?.id;
  const active = activeId ? byId.get(activeId) : undefined;
  const linked = new Set(
    chords.flatMap(({ from, to }) => (from === activeId ? [to] : to === activeId ? [from] : []))
  );

  // The choice lives in the address, so coming back from an article restores it.
  useEffect(() => {
    const restore = () => setSelectedId(new URL(window.location.href).searchParams.get("subject"));
    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);

  function choose(id: string | null) {
    setSelectedId(id);
    const url = new URL(window.location.href);
    if (id) url.searchParams.set("subject", id);
    else url.searchParams.delete("subject");
    window.history.replaceState(null, "", url);
    // The next press opens the graph, so fetch its data while the reader looks.
    if (id) preload(GRAPH_DATA_URL, { as: "fetch", crossOrigin: "anonymous" });
  }

  function press(event: MouseEvent, node: SubjectMapNode) {
    if (!isPlainSearchLinkClick(event)) return;
    event.preventDefault();
    if (node.id === selected?.id) router.push(node.graphHref);
    else choose(node.id);
  }

  return (
    <div className={`${PAGE_FRAME_CLASS} subject-map`}>
      <header>
        <h1 className={PAGE_TITLE_CLASS}>知识图谱</h1>
        <p className={PAGE_LEDE_CLASS}>
          先看 {nodes.length}{" "}
          个学科怎样相连：线越粗，两科的文章互相引用得越多。点一个学科，再展开里面的文章。
        </p>
      </header>

      <svg
        viewBox="-206 -206 412 412"
        className="subject-map__ring"
        role="group"
        aria-label={`${nodes.length} 个学科和它们之间的联系`}
        data-active={active ? "" : undefined}
      >
        <g aria-hidden="true" fill="none">
          {chords.map((chord) => {
            const on = chord.from === activeId || chord.to === activeId;
            if (!on && chord.links < QUIET_BELOW) return null;
            return (
              <path
                key={`${chord.from}-${chord.to}`}
                d={chord.d}
                className="subject-map__chord"
                data-on={on || undefined}
                strokeWidth={strokeWidth(chord.links)}
                style={on ? { stroke: active!.pigment } : undefined}
              />
            );
          })}
        </g>
        {nodes.map((node) => (
          <a
            key={node.id}
            href={node.graphHref}
            className="subject-map__node"
            data-state={
              node.id === activeId ? "active" : active && !linked.has(node.id) ? "quiet" : undefined
            }
            aria-label={`${node.title}，${node.nodes} 个节点`}
            aria-current={node.id === selected?.id || undefined}
            style={{ "--pigment": node.pigment } as CSSProperties}
            onClick={(event) => press(event, node)}
            onPointerEnter={(event) => event.pointerType === "mouse" && setHoveredId(node.id)}
            onPointerLeave={() => setHoveredId(null)}
          >
            <circle cx={node.x} cy={node.y} r={node.r} />
            <text x={node.x} y={node.y} dy="0.36em">
              {node.short}
            </text>
          </a>
        ))}
      </svg>

      <section className="subject-map__panel" aria-live="polite">
        {selected ? (
          <>
            <div className="subject-map__name">
              <SpriteSeal domain={selected.id as SealDomain} size={40} color={selected.pigment} />
              <h2>{selected.title}</h2>
              <button type="button" onClick={() => choose(null)}>
                取消选择
              </button>
            </div>
            <p className="subject-map__question">{selected.question}</p>
            <Link href={selected.graphHref} prefetch={false} className="subject-map__open">
              展开这一科的 {selected.nodes} 个节点
            </Link>
            <h3>和它联系最多的学科</h3>
            <ul className="subject-map__links">
              {selected.links.slice(0, TOP_PAIRS).map(({ domain, links, via }) => (
                <li key={domain}>
                  <button type="button" onClick={() => choose(domain)}>
                    {byId.get(domain)!.title}
                  </button>
                  <span>{links} 处引用</span>
                  <Link href={via.url} prefetch={false}>
                    {via.title}
                  </Link>
                </li>
              ))}
            </ul>
            <h3>连接最多的文章</h3>
            <ul className="subject-map__hubs">
              {selected.hubs.map(({ label, url }) => (
                <li key={url}>
                  <Link href={url} prefetch={false}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            <h2>联系最紧的五对学科</h2>
            <ol className="subject-map__links">
              {chords
                .slice(-TOP_PAIRS)
                .reverse()
                .map(({ from, to, links }) => {
                  const { via } = byId.get(from)!.links.find(({ domain }) => domain === to)!;
                  return (
                    <li key={`${from}-${to}`}>
                      <button type="button" onClick={() => choose(from)}>
                        {byId.get(from)!.title}与{byId.get(to)!.title}
                      </button>
                      <span>{links} 处引用</span>
                      <Link href={via.url} prefetch={false}>
                        {via.title}
                      </Link>
                    </li>
                  );
                })}
            </ol>
            <Link
              href="/knowledge-graph?layout=force"
              prefetch={false}
              className="subject-map__all"
            >
              一次看全部 {totalNodes} 个节点
            </Link>
          </>
        )}
      </section>
    </div>
  );
}
