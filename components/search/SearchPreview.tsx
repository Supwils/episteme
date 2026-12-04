"use client";

import { useEffect, useState } from "react";
import { loadLinkPreviews } from "@/lib/link-preview-client";
import { isSafeInternalPath } from "@/lib/urls";
import { isPlainSearchLinkClick } from "./link-click";
import { searchResultHref } from "./result-navigation";
import { SectionMark } from "./SectionMark";
import { SECTION_META, TYPE_LABELS, type SearchResult, type Section } from "./types";

// Kinds that are cards or site pages rather than knowledge nodes.
const WITHOUT_ARTICLE_PREVIEW = new Set(["curiosity", "page"]);

/** Where the graph resolves an article URL to its node (see KnowledgeGraph `at`). */
export function graphLocateHref(url: string): string {
  return `/knowledge-graph?at=${encodeURIComponent(url)}&source=search`;
}

/**
 * ⌘K 的桌面预览栏（T-DESIGN-03e）：当前高亮结果的领域印、体裁、标题、副题与
 * 命中片段，外加两个去处——打开，或在知识图谱里定位它。
 */
export function SearchPreview({
  result,
  onNavigate,
}: {
  result: SearchResult | undefined;
  onNavigate: (url: string) => void;
}) {
  const url = result?.url;
  const articlePath = url?.split(/[?#]/u, 1)[0];
  const loadable = Boolean(
    result &&
    isSafeInternalPath(result.url) &&
    !result.snippet &&
    !result.preview &&
    !WITHOUT_ARTICLE_PREVIEW.has(result.kind)
  );
  const [loaded, setLoaded] = useState<{ path: string; excerpt: string } | null>(null);

  useEffect(() => {
    if (!articlePath || !loadable || !isSafeInternalPath(articlePath)) return;
    let active = true;
    const viewport = window.matchMedia("(min-width: 960px)");
    const load = () => {
      if (!viewport.matches) return;
      void loadLinkPreviews(articlePath).then((previews) => {
        if (active) setLoaded({ path: articlePath, excerpt: previews[articlePath]?.e ?? "" });
      });
    };
    load();
    viewport.addEventListener("change", load);
    return () => {
      active = false;
      viewport.removeEventListener("change", load);
    };
  }, [articlePath, loadable]);

  if (!result || !isSafeInternalPath(result.url)) {
    return <aside className="gs-preview" aria-hidden />;
  }
  const section = SECTION_META[result.section as Section];
  const kind = TYPE_LABELS[result.kind];
  const href = searchResultHref(result);
  const excerpt = result.preview || (loaded && loaded.path === articlePath ? loaded.excerpt : "");
  const follow = (href: string) => (event: React.MouseEvent) => {
    if (!isPlainSearchLinkClick(event)) return;
    event.preventDefault();
    onNavigate(href);
  };
  return (
    <aside className="gs-preview" aria-label="结果预览">
      <p className="gs-preview-meta">
        <SectionMark section={result.section} size={18} />
        {section?.label}
        {kind && <span className="gs-preview-kind">{kind}</span>}
      </p>
      <h3 className="gs-preview-title">{result.title}</h3>
      {result.subtitle && <p className="gs-preview-subtitle">{result.subtitle}</p>}
      {result.snippet && <p className="gs-preview-snippet">…{result.snippet}…</p>}
      {!result.snippet && excerpt && <p className="gs-preview-snippet">{excerpt}</p>}
      <div className="gs-preview-actions">
        <a href={href} className="gs-preview-action" data-primary onClick={follow(href)}>
          打开 <kbd className="gs-kbd-sm">↵</kbd>
        </a>
        {result.graphAvailable && (
          <a
            href={graphLocateHref(result.url)}
            className="gs-preview-action"
            onClick={follow(graphLocateHref(result.url))}
          >
            在图谱中定位
          </a>
        )}
      </div>
    </aside>
  );
}
