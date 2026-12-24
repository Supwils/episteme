"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { clsx } from "clsx";
import type { GraphNode as FullGraphNode } from "../data/types";
import { DOMAIN_COLORS, nodeTypeLabel } from "../lib/constants";
import { DOMAIN_META } from "./detail-panel/constants";

type GraphNode = Pick<FullGraphNode, "id" | "label" | "domain" | "type">;

export type SearchMatchField =
  | "label-exact"
  | "label-substring"
  | "tag"
  | "description"
  | "label-fuzzy";

export type GroupedSearchResult = {
  domain: FullGraphNode["domain"];
  items: {
    node: GraphNode;
    score: number;
    matchField: SearchMatchField;
  }[];
};

function highlightMatch(text: string, query: string): React.ReactNode {
  if (!query.trim()) return text;
  const lower = text.toLowerCase();
  const qLower = query.toLowerCase().trim();
  const idx = lower.indexOf(qLower);
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="text-fg-primary bg-accent-gold/20 rounded-sm px-0.5">
        {text.slice(idx, idx + qLower.length)}
      </mark>
      {text.slice(idx + qLower.length)}
    </>
  );
}

type GraphSearchProps = {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  searchResults: GroupedSearchResult[];
  onSearchSelect: (nodeId: string) => void;
  searchInputRef?: React.RefObject<HTMLInputElement | null>;
};

export function GraphSearch({
  searchQuery,
  onSearchChange,
  searchResults,
  onSearchSelect,
  searchInputRef,
}: GraphSearchProps) {
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();

  const flatResults = useMemo(() => searchResults.flatMap((group) => group.items), [searchResults]);
  const hasQuery = searchQuery.trim().length > 0;
  const showAutocomplete = isSearchFocused && hasQuery && flatResults.length > 0;
  const activeIndex = activeNodeId
    ? flatResults.findIndex(({ node }) => node.id === activeNodeId)
    : -1;
  const activeOptionId =
    showAutocomplete && activeIndex >= 0 ? `${listId}-${activeNodeId}` : undefined;

  function closeSuggestions() {
    setIsSearchFocused(false);
    setActiveNodeId(null);
  }

  useEffect(() => {
    if (activeOptionId) {
      document.getElementById(activeOptionId)?.scrollIntoView({ block: "nearest" });
    }
  }, [activeOptionId]);

  function handleSearchSelect(nodeId: string) {
    onSearchSelect(nodeId);
    closeSuggestions();
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing || event.keyCode === 229) return;
    if (event.key === "Escape" && isSearchFocused && searchQuery) {
      event.preventDefault();
      event.stopPropagation();
      onSearchChange("");
      closeSuggestions();
      return;
    }
    if (!showAutocomplete) return;

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const index =
        event.key === "ArrowDown"
          ? (activeIndex + 1) % flatResults.length
          : activeIndex > 0
            ? activeIndex - 1
            : flatResults.length - 1;
      setActiveNodeId(flatResults[index]!.node.id);
    } else if (event.key === "Enter") {
      event.preventDefault();
      handleSearchSelect(flatResults[Math.max(activeIndex, 0)]!.node.id);
    }
  }

  return (
    <div
      className={clsx("relative max-w-[280px] min-w-[140px] flex-1", isSearchFocused && "z-[55]")}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeSuggestions();
      }}
    >
      <div
        className={clsx(
          "flex items-center gap-2 rounded-lg border px-2.5 py-1.5 transition-all duration-200",
          isSearchFocused
            ? "border-accent-gold/40 shadow-[0_0_0_2px_rgba(195,154,69,0.1)]"
            : "border-border-faint hover:border-border-subtle"
        )}
      >
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-fg-muted h-3.5 w-3.5 shrink-0"
        >
          <circle cx="7" cy="7" r="4.5" />
          <path d="M10.5 10.5L14 14" strokeLinecap="round" />
        </svg>
        <input
          type="text"
          ref={(el) => {
            inputRef.current = el;
            if (searchInputRef) searchInputRef.current = el;
          }}
          value={searchQuery}
          onChange={(event) => {
            setIsSearchFocused(true);
            setActiveNodeId(null);
            onSearchChange(event.target.value);
          }}
          onFocus={() => setIsSearchFocused(true)}
          onKeyDown={handleKeyDown}
          placeholder="搜索节点…… (按 / 聚焦)"
          className="text-fg-secondary placeholder:text-fg-disabled w-full bg-transparent text-xs outline-none"
          aria-label="搜索知识图谱节点"
          role="combobox"
          aria-expanded={showAutocomplete}
          aria-controls={showAutocomplete ? listId : undefined}
          aria-activedescendant={activeOptionId}
          aria-autocomplete="list"
          autoComplete="off"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => {
              onSearchChange("");
              setActiveNodeId(null);
              inputRef.current?.focus();
            }}
            className="text-fg-muted hover:text-fg-primary shrink-0 transition-colors duration-150"
            aria-label="清除搜索"
          >
            <svg
              viewBox="0 0 10 10"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="h-2.5 w-2.5"
            >
              <path d="M2 2l6 6M8 2l-6 6" />
            </svg>
          </button>
        )}
        {!isSearchFocused && (
          <kbd className="border-border-faint text-fg-disabled hidden items-center gap-0.5 rounded border bg-[var(--input-bg)] px-1 py-0.5 text-[0.6rem] sm:inline-flex">
            /
          </kbd>
        )}
      </div>

      <div role="status">
        {isSearchFocused && hasQuery && !showAutocomplete ? (
          <p className="border-border-faint bg-bg-floating text-fg-muted absolute inset-x-0 top-full z-50 mt-1 rounded-lg border px-3 py-2 text-xs">
            当前筛选下没有匹配的节点。
          </p>
        ) : null}
      </div>
      {showAutocomplete ? (
        <motion.div
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
          animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.15 }}
          className="border-border-faint bg-bg-floating absolute top-full right-0 left-0 z-50 mt-1 max-h-[280px] overflow-y-auto overscroll-contain rounded-lg border shadow-[0_8px_32px_rgba(0,0,0,0.4)] backdrop-blur-xl"
          id={listId}
          role="listbox"
          aria-label="搜索结果"
        >
          {searchResults.map((group) => {
            const domainColor = DOMAIN_COLORS[group.domain] ?? "#9ca3af";
            const domainLabel = DOMAIN_META[group.domain].label;
            return (
              <div key={group.domain} role="group" aria-label={domainLabel}>
                <div className="flex items-center gap-1.5 px-3 pt-2 pb-1" aria-hidden="true">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: domainColor }}
                  />
                  <span className="text-fg-muted text-[0.6rem] font-medium tracking-wider uppercase">
                    {domainLabel}
                  </span>
                </div>
                {group.items.map((item) => {
                  const isActive = item.node.id === activeNodeId;
                  return (
                    <button
                      key={item.node.id}
                      id={`${listId}-${item.node.id}`}
                      type="button"
                      role="option"
                      tabIndex={-1}
                      aria-selected={isActive}
                      onClick={() => handleSearchSelect(item.node.id)}
                      onMouseDown={(event) => event.preventDefault()}
                      onMouseEnter={() => setActiveNodeId(item.node.id)}
                      className={clsx(
                        "flex w-full items-center gap-2 px-3 py-2 text-left text-xs transition-colors duration-100",
                        isActive ? "bg-[var(--hover-bg)]" : "hover:bg-[var(--hover-bg)]"
                      )}
                    >
                      <span className="text-fg-secondary flex-1 truncate">
                        {highlightMatch(item.node.label, searchQuery)}
                      </span>
                      <span className="text-fg-disabled shrink-0 text-[0.65rem]">
                        {nodeTypeLabel(item.node)}
                      </span>
                    </button>
                  );
                })}
              </div>
            );
          })}
          <div className="border-border-faint flex items-center justify-between border-t px-3 py-1.5">
            <span className="text-fg-disabled text-[0.6rem]">{flatResults.length} 个结果</span>
            <span className="text-fg-disabled text-[0.6rem]">↑↓ 导航 · Enter 选择</span>
          </div>
        </motion.div>
      ) : null}
    </div>
  );
}
