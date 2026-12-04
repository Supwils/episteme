"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { SpeciesCatalogEntry } from "@/lib/species-catalog";
import { truncateSearchQuery } from "@/lib/search/query";
import {
  COMPARISON_LIMIT,
  DEFAULT_CATALOG_VIEW,
  readCatalogView,
  SPECIES_ERAS,
  SPECIES_FILTERS,
  writeCatalogView,
  type CatalogView,
} from "./catalog-view";
import SpeciesComparison from "./SpeciesComparison";

const ERA_ACCENTS: Readonly<Record<string, string>> = {
  太古宙: "#e8a840",
  元古宙: "#c678dd",
  古生代: "#5a9ad8",
  中生代: "#98c379",
  新生代: "#c8a45a",
  第四纪: "#a88adf",
  全新世: "#d19a66",
};

function normalizeName(text: string): string {
  return text.normalize("NFKC").toLowerCase().trim();
}

export default function SpeciesClient({ entries }: { entries: SpeciesCatalogEntry[] }) {
  const [view, setView] = useState(DEFAULT_CATALOG_VIEW);
  const searchRef = useRef<HTMLInputElement>(null);
  const entriesBySlug = useMemo(
    () => new Map(entries.map((entry) => [entry.slug, entry])),
    [entries]
  );
  const searchable = useMemo(
    () =>
      entries.map((entry) => ({
        entry,
        text: normalizeName(
          [entry.title, entry.titleEn, entry.latinName, entry.slug, ...(entry.aliases ?? [])].join(
            " "
          )
        ),
      })),
    [entries]
  );
  const eraOptions = SPECIES_ERAS.filter(({ names }) =>
    names.some((name) => entries.some((entry) => entry.era === name))
  );
  const selectedEra = SPECIES_ERAS.find(({ key }) => key === view.era);
  const terms = normalizeName(view.query).split(/\s+/).filter(Boolean);
  const matching = searchable.filter(
    ({ entry, text }) =>
      (!selectedEra || selectedEra.names.some((name) => name === entry.era)) &&
      terms.every((term) => text.includes(term))
  );
  const selectedFilter = SPECIES_FILTERS.find(({ key }) => key === view.filter)!;
  const visible = matching.filter(({ entry }) => selectedFilter.includes(entry));
  const essayCount = useMemo(() => entries.filter(({ hasEssay }) => hasEssay).length, [entries]);

  useEffect(() => {
    const restore = () =>
      setView(readCatalogView(new URLSearchParams(window.location.search), entriesBySlug));
    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, [entriesBySlug]);

  function updateView(next: CatalogView) {
    setView(next);
    const url = new URL(window.location.href);
    writeCatalogView(url.searchParams, next);
    if (url.href !== window.location.href) window.history.replaceState(null, "", url);
  }

  function toggleComparison(slug: string) {
    if (view.comparison.includes(slug)) {
      updateView({ ...view, comparison: view.comparison.filter((value) => value !== slug) });
    } else if (view.comparison.length < COMPARISON_LIMIT) {
      updateView({ ...view, comparison: [...view.comparison, slug] });
    }
  }

  return (
    <div className="mx-auto w-full max-w-[90rem] px-5 py-10 sm:px-10 sm:py-16 lg:px-16">
      <header className="border-border-faint mb-9 border-b pb-8 sm:mb-12">
        <h1 className="font-display text-fg-primary text-[2.4rem] leading-tight tracking-tight md:text-[3.2rem]">
          物种<em className="text-accent-green italic">图鉴</em>
        </h1>
        <p className="text-fg-secondary mt-3 max-w-xl text-sm leading-relaxed">
          {entries.length} 条物种与演化记录，其中 {essayCount} 条可读专题正文。
        </p>
      </header>

      <SpeciesComparison
        entries={entriesBySlug}
        selection={view.comparison}
        onChange={(comparison) => updateView({ ...view, comparison })}
      />

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="border-border-faint bg-bg-near focus-within:border-accent-green/60 flex min-h-11 w-full min-w-0 items-center gap-3 border px-3 sm:max-w-xs">
          <input
            ref={searchRef}
            type="search"
            aria-label="搜索图鉴"
            value={view.query}
            onChange={(event) =>
              updateView({ ...view, query: truncateSearchQuery(event.target.value) })
            }
            className="text-fg-primary placeholder:text-fg-muted w-full min-w-0 bg-transparent text-sm outline-none [&::-webkit-search-cancel-button]:hidden"
            placeholder="搜索中文名、英文名或学名"
          />
          {view.query ? (
            <button
              type="button"
              aria-label="清除图鉴搜索"
              className="text-fg-muted hover:text-fg-primary focus-visible:outline-accent-green flex size-8 shrink-0 items-center justify-center focus-visible:outline-2"
              onClick={() => {
                updateView({ ...view, query: "" });
                searchRef.current?.focus();
              }}
            >
              <span aria-hidden="true" className="text-xl leading-none">
                ×
              </span>
            </button>
          ) : null}
        </div>
        <label className="text-fg-secondary flex min-h-11 items-center gap-2 text-sm">
          <span>年代</span>
          <select
            className="border-border-faint bg-bg-near text-fg-primary focus-visible:outline-accent-green min-h-11 border px-2 text-sm focus-visible:outline-2"
            value={view.era}
            onChange={(event) => {
              const era = SPECIES_ERAS.find(({ key }) => key === event.target.value)?.key ?? "all";
              updateView({ ...view, era });
            }}
          >
            <option value="all">全部年代</option>
            {eraOptions.map(({ key, label }) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <div role="group" aria-label="图鉴筛选" className="flex flex-wrap gap-2 sm:ml-auto">
          {SPECIES_FILTERS.map((option) => (
            <button
              key={option.key}
              type="button"
              aria-pressed={view.filter === option.key}
              onClick={() => updateView({ ...view, filter: option.key })}
              className={`focus-visible:outline-accent-green min-h-9 border px-3 py-1.5 text-xs focus-visible:outline-2 focus-visible:outline-offset-2 motion-safe:transition-colors ${
                view.filter === option.key
                  ? "border-accent-green/40 bg-accent-green/10 text-fg-primary"
                  : "border-border-faint bg-bg-near text-fg-muted hover:text-fg-primary"
              }`}
            >
              {option.label}
              <span className="ml-1.5 font-mono tabular-nums">
                {matching.filter(({ entry }) => option.includes(entry)).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      <p role="status" className="text-fg-muted mb-3 text-xs tabular-nums">
        {visible.length} 条结果
      </p>
      {visible.length ? (
        <ul
          role="list"
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {visible.map(({ entry }) => (
            <SpeciesCard
              key={entry.slug}
              entry={entry}
              selected={view.comparison.includes(entry.slug)}
              comparisonFull={view.comparison.length === COMPARISON_LIMIT}
              onToggle={() => toggleComparison(entry.slug)}
            />
          ))}
        </ul>
      ) : (
        <div className="border-border-faint bg-bg-near text-fg-secondary flex flex-wrap items-center gap-3 border p-6 text-sm">
          <p>当前筛选无匹配记录。</p>
          <button
            type="button"
            className="text-accent-green focus-visible:outline-accent-green min-h-9 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2"
            onClick={() => {
              updateView({ ...DEFAULT_CATALOG_VIEW, comparison: view.comparison });
              searchRef.current?.focus();
            }}
          >
            清除全部筛选
          </button>
        </div>
      )}
    </div>
  );
}

function SpeciesCard({
  entry,
  selected,
  comparisonFull,
  onToggle,
}: {
  entry: SpeciesCatalogEntry;
  selected: boolean;
  comparisonFull: boolean;
  onToggle: () => void;
}) {
  const accent = ERA_ACCENTS[entry.era] ?? "#4a9e6f";
  const titleId = `species-${entry.slug}-title`;
  const lifeStatus = entry.extinct === undefined ? null : entry.extinct ? "已灭绝" : "现存";
  const eraLabel = [entry.era, entry.period].filter(Boolean).join(" · ");
  const subtitle = entry.latinName || entry.titleEn;

  return (
    <li className="border-border-faint bg-bg-near flex min-w-0 flex-col border">
      <Link
        href={`/life-science/species/${entry.slug}`}
        aria-labelledby={titleId}
        className="group hover:bg-bg-elevated focus-visible:outline-accent-green flex min-h-48 flex-1 flex-col gap-3 p-5 focus-visible:outline-2 focus-visible:outline-offset-2 motion-safe:transition-colors"
      >
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[11px]">
          <span className="text-fg-secondary flex min-w-0 items-center gap-2">
            <span
              aria-hidden="true"
              className="size-1.5 shrink-0 rounded-full"
              style={{ backgroundColor: accent }}
            />
            {entry.category}
          </span>
          {lifeStatus ? <span className="text-fg-muted">{lifeStatus}</span> : null}
        </div>
        <div className="flex min-w-0 items-start justify-between gap-3">
          <div className="min-w-0">
            <h2
              id={titleId}
              className="font-display text-fg-primary group-hover:text-accent-green text-xl leading-snug font-semibold motion-safe:transition-colors"
            >
              {entry.title}
            </h2>
            {subtitle ? (
              <p className="text-fg-muted mt-1 font-mono text-[11px] break-words italic">
                {subtitle}
              </p>
            ) : null}
          </div>
          <span aria-hidden="true" className="text-fg-muted group-hover:text-accent-green shrink-0">
            ↗
          </span>
        </div>
        <p className="text-fg-secondary flex-1 text-sm leading-relaxed">{entry.summary}</p>
        {eraLabel || entry.hasEssay ? (
          <div className="text-fg-muted border-border-faint flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t pt-2 text-xs">
            {eraLabel ? <span>{eraLabel}</span> : null}
            {entry.hasEssay ? <span className="ml-auto">专题正文</span> : null}
          </div>
        ) : null}
      </Link>
      <div className="border-border-faint flex items-center justify-between gap-1 border-t px-4">
        <button
          type="button"
          aria-label={`对照 ${entry.title}`}
          aria-pressed={selected}
          disabled={comparisonFull && !selected}
          className="text-fg-secondary hover:text-fg-primary focus-visible:outline-accent-green aria-pressed:text-accent-green min-h-11 px-1 text-xs focus-visible:outline-2 disabled:opacity-50"
          onClick={onToggle}
        >
          {selected ? "✓ 已选对照" : "＋ 加入对照"}
        </button>
        {selected ? (
          <a
            href="#species-comparison"
            className="text-accent-green focus-visible:outline-accent-green inline-flex min-h-11 items-center px-1 text-xs underline underline-offset-4 focus-visible:outline-2"
          >
            查看对照
          </a>
        ) : null}
      </div>
    </li>
  );
}
