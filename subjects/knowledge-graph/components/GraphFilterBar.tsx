"use client";

import type { EdgeLabelLookup } from "../hooks/useGraphState";
import { isInOpenDialog } from "@/components/interaction/dialog-events";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ALL_DOMAINS, NODE_TYPE_LABELS } from "../lib/constants";
import { DOMAIN_META } from "./detail-panel/constants";
import { clsx } from "clsx";
import { DomainFilters } from "./DomainFilters";
import { GraphLayoutModeControl } from "./GraphLayoutModeControl";
import { CuratedPathSelect } from "./CuratedPathSelect";
import { CrossDomainToggle } from "./CrossDomainToggle";
import { ZoomControls } from "./ZoomControls";
import { GraphSearch } from "./GraphSearch";
import { PathFinder } from "./PathFinder";
import type { SearchMatchField, GroupedSearchResult } from "./GraphSearch";
import type { GraphNode as FullGraphNode } from "../data/types";
import type { ThoughtTour } from "../data/thought-tours";
import { KNOWLEDGE_LEVELS, type KnowledgeLevel } from "@/lib/knowledge-levels";
import type { GraphNodeType } from "../data/types";
import type { GraphLayoutMode } from "../lib/cognitive-layout";
import type { CuratedLearningPath } from "../data/curated-learning-paths";
import type { KnowledgeFrontierStatus, KnowledgeFrontierSummary } from "@/lib/knowledge-frontier";
import { LearningFrontierFilter } from "./LearningFrontierFilter";

export type { SearchMatchField, GroupedSearchResult };
export type { FullGraphNode as GraphNode };

type GraphFilterBarProps = {
  activeDomains: Set<string>;
  onDomainToggle: (domain: string) => void;
  selectedType: GraphNodeType | null;
  onTypeChange: (type: GraphNodeType | null) => void;
  knowledgeLevel: KnowledgeLevel | null;
  onKnowledgeLevelChange: (level: KnowledgeLevel | null) => void;
  frontierStatus: KnowledgeFrontierStatus | null;
  frontierSummary: KnowledgeFrontierSummary;
  onFrontierStatusChange: (status: KnowledgeFrontierStatus | null) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  searchResults: GroupedSearchResult[];
  onSearchSelect: (nodeId: string) => void;
  zoom: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFitToScreen: () => void;
  layoutMode: GraphLayoutMode;
  onLayoutModeChange: (mode: GraphLayoutMode) => void;
  curatedPaths: readonly CuratedLearningPath[];
  activeCuratedPathId: string | null;
  onCuratedPathChange: (pathId: string | null) => void;
  crossDomainOnly: boolean;
  onCrossDomainToggle: () => void;
  isMobile?: boolean;
  nodes: FullGraphNode[];
  pathStartId: string | null;
  pathEndId: string | null;
  pathEndpointsVisible: boolean;
  pathResult: string[] | null;
  onPathFind: (startId: string, endId: string) => void;
  onPathClear: () => void;
  nodeMap: Map<string, FullGraphNode>;
  edgeLabelMap: EdgeLabelLookup;
  tours: ThoughtTour[];
  onTourSelect: (waypoints: string[]) => void;
  onTourStepSelect: (nodeId: string) => void;
  isGraphReady: boolean;
  detailPanelOpen: boolean;
};

export function GraphFilterBar({
  activeDomains,
  onDomainToggle,
  selectedType,
  onTypeChange,
  knowledgeLevel,
  onKnowledgeLevelChange,
  frontierStatus,
  frontierSummary,
  onFrontierStatusChange,
  searchQuery,
  onSearchChange,
  searchResults,
  onSearchSelect,
  zoom,
  onZoomIn,
  onZoomOut,
  onFitToScreen,
  layoutMode,
  onLayoutModeChange,
  curatedPaths,
  activeCuratedPathId,
  onCuratedPathChange,
  crossDomainOnly,
  onCrossDomainToggle,
  isMobile = false,
  nodes,
  pathStartId,
  pathEndId,
  pathEndpointsVisible,
  pathResult,
  onPathFind,
  onPathClear,
  nodeMap,
  edgeLabelMap,
  tours,
  onTourSelect,
  onTourStepSelect,
  isGraphReady,
  detailPanelOpen,
}: GraphFilterBarProps) {
  const [mobileExpanded, setMobileExpanded] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const opener = useRef<"search" | "filters" | null>(null);
  const searchButton = useRef<HTMLButtonElement>(null);
  const filterButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    if (!isMobile || !opener.current) return;
    const search = opener.current === "search";
    if (mobileExpanded) {
      (search ? searchInputRef : closeButton).current?.focus();
    } else {
      (search ? searchButton : filterButton).current?.focus();
      opener.current = null;
    }
  }, [isMobile, mobileExpanded]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key !== "/" || e.defaultPrevented || e.isComposing || e.keyCode === 229) return;
      if (e.metaKey || e.ctrlKey || e.altKey || isInOpenDialog(e.target)) return;
      const target = e.target;
      if (
        target instanceof HTMLElement &&
        (target.matches("input, textarea, select") ||
          target.isContentEditable ||
          target.closest('[aria-modal="true"]'))
      )
        return;
      e.preventDefault();
      if (searchInputRef.current) searchInputRef.current.focus();
      else {
        opener.current = "search";
        setMobileExpanded(true);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  function expand(trigger: "search" | "filters") {
    opener.current = trigger;
    setMobileExpanded(true);
  }

  const compact = isMobile && !mobileExpanded;
  const singleDomain = activeDomains.size === 1 && ALL_DOMAINS.find((id) => activeDomains.has(id));

  return (
    <div
      className={clsx(
        "flex flex-wrap items-center gap-2",
        !compact &&
          "border-border-faint bg-bg-floating rounded-xl border px-3 py-2 shadow-[0_8px_24px_-16px_rgba(0,0,0,0.45)] sm:gap-3 sm:px-4 sm:py-2.5",
        isMobile ? "w-full max-w-full min-w-0" : "backdrop-blur-xl"
      )}
    >
      {compact ? (
        <>
          <button
            type="button"
            ref={searchButton}
            onClick={() => expand("search")}
            className="border-border-faint bg-bg-floating/80 text-fg-muted hover:text-fg-primary flex h-9 w-9 items-center justify-center rounded-lg border backdrop-blur-xl transition-colors"
            aria-label="搜索"
          >
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="h-4 w-4"
            >
              <circle cx="7" cy="7" r="4.5" />
              <path d="M10.5 10.5L14 14" strokeLinecap="round" />
            </svg>
          </button>
          <button
            type="button"
            ref={filterButton}
            onClick={() => expand("filters")}
            className="border-border-faint bg-bg-floating/80 text-fg-muted hover:text-fg-primary flex h-9 w-9 items-center justify-center rounded-lg border backdrop-blur-xl transition-colors"
            aria-label="筛选"
          >
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="h-4 w-4"
            >
              <path d="M2 4h12M4 8h8M6 12h4" strokeLinecap="round" />
            </svg>
          </button>
        </>
      ) : (
        <>
          <DomainFilters
            activeDomains={activeDomains}
            onDomainToggle={onDomainToggle}
            isMobile={isMobile}
            showCloseButton={isMobile}
            closeButtonRef={closeButton}
            onClose={() => setMobileExpanded(false)}
          />

          <div className="hidden h-5 w-px bg-[var(--hover-bg)] sm:block" aria-hidden="true" />

          <select
            aria-label="节点类型筛选"
            value={selectedType ?? ""}
            onChange={(event) => onTypeChange((event.target.value || null) as GraphNodeType | null)}
            className="border-border-faint bg-bg-floating text-fg-muted h-8 max-w-full rounded-lg border px-2 text-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
          >
            <option value="">全部类型</option>
            {Object.entries(NODE_TYPE_LABELS).map(([type, label]) => (
              <option key={type} value={type}>
                {label}
              </option>
            ))}
          </select>

          <KnowledgeLevelSelect
            value={knowledgeLevel}
            onChange={onKnowledgeLevelChange}
            isMobile={isMobile}
          />

          <LearningFrontierFilter
            value={frontierStatus}
            summary={frontierSummary}
            onChange={onFrontierStatusChange}
            isMobile={isMobile}
          />

          <div className="hidden h-5 w-px bg-[var(--hover-bg)] sm:block" aria-hidden="true" />

          <GraphLayoutModeControl value={layoutMode} onChange={onLayoutModeChange} />

          <CuratedPathSelect
            paths={curatedPaths}
            value={activeCuratedPathId}
            onChange={onCuratedPathChange}
            isMobile={isMobile}
          />

          <CrossDomainToggle
            active={crossDomainOnly}
            onToggle={onCrossDomainToggle}
            isMobile={isMobile}
          />

          <div className="hidden h-5 w-px bg-[var(--hover-bg)] sm:block" aria-hidden="true" />

          <GraphSearch
            searchQuery={searchQuery}
            onSearchChange={onSearchChange}
            searchResults={searchResults}
            onSearchSelect={onSearchSelect}
            searchInputRef={searchInputRef}
          />

          <div className="hidden h-5 w-px bg-[var(--hover-bg)] sm:block" aria-hidden="true" />
        </>
      )}

      <PathFinder
        nodes={nodes}
        pathStartId={pathStartId}
        pathEndId={pathEndId}
        pathEndpointsVisible={pathEndpointsVisible}
        pathResult={pathResult}
        onPathFind={onPathFind}
        onPathClear={onPathClear}
        nodeMap={nodeMap}
        edgeLabelMap={edgeLabelMap}
        tours={tours}
        onTourSelect={onTourSelect}
        onTourStepSelect={onTourStepSelect}
        isGraphReady={isGraphReady}
        detailPanelOpen={detailPanelOpen}
        isMobile={isMobile}
      />

      {compact ? (
        <div className="ml-auto flex flex-wrap items-center gap-2">
          {selectedType ? (
            <span className="border-border-faint text-fg-muted rounded border px-2 py-1 text-[10px]">
              {NODE_TYPE_LABELS[selectedType]}
            </span>
          ) : null}
          {knowledgeLevel ? (
            <span className="border-border-faint text-fg-muted border px-2 py-1 font-mono text-[10px]">
              L{knowledgeLevel}
            </span>
          ) : null}
          {frontierStatus ? (
            <span className="border-border-faint text-fg-muted border px-2 py-1 font-mono text-[10px]">
              {frontierStatus === "mastered"
                ? "已掌握"
                : frontierStatus === "ready"
                  ? "可学习"
                  : "被阻塞"}
            </span>
          ) : null}
          <span className="text-fg-muted text-xs">
            {singleDomain
              ? DOMAIN_META[singleDomain].label
              : activeDomains.size === ALL_DOMAINS.length
                ? "全部学科"
                : `已选 ${activeDomains.size} 科`}
          </span>
        </div>
      ) : (
        <>
          <div className="flex-1" />

          <ZoomControls
            zoom={zoom}
            onZoomIn={onZoomIn}
            onZoomOut={onZoomOut}
            onFitToScreen={onFitToScreen}
          />
        </>
      )}
    </div>
  );
}

function KnowledgeLevelSelect({
  value,
  onChange,
  isMobile,
}: {
  value: KnowledgeLevel | null;
  onChange: (level: KnowledgeLevel | null) => void;
  isMobile: boolean;
}) {
  return (
    <label className="text-fg-muted">
      <span className="sr-only">认知阶段筛选</span>
      <select
        value={value ?? ""}
        onChange={(event) => {
          const next = Number(event.target.value);
          onChange(next >= 1 && next <= 5 ? (next as KnowledgeLevel) : null);
        }}
        className="border-border-faint bg-bg-floating text-fg-muted h-8 border px-2 text-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366f1]"
        aria-label="认知阶段筛选"
      >
        <option value="">{isMobile ? "全部阶段" : "认知阶段：全部"}</option>
        {KNOWLEDGE_LEVELS.map((level) => (
          <option key={level.id} value={level.id}>
            L{level.id} · {level.label}
          </option>
        ))}
      </select>
    </label>
  );
}
