"use client";

import { CatalogView } from "@/components/CatalogView";
import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { SearchQueryInput } from "@/components/search/SearchQueryInput";
import { isPlainSearchLinkClick } from "@/components/search/link-click";
import { truncateSearchQuery } from "@/lib/search/query";
import "./section-browser.css";

export type SectionListEntry = {
  slug: string;
  title: string;
  titleEn?: string;
  excerpt: string;
  tags: readonly string[];
  category: string;
  /** Short fact above the title: years, period, field. */
  info0?: string;
  /** People or positions named on the card; searchable. */
  people?: string;
  /** Other names a reader may search by; never shown. */
  keywords?: readonly string[];
};

export type SectionListBadge = {
  colors: string[];
  count: number;
  names: string;
};

const MAX_CHIPS = 7;

export function DomainSectionListBrowser({
  domain,
  section,
  accent,
  entries,
  badges,
  unit = "篇",
  lead,
}: {
  domain: string;
  section: string;
  accent: string;
  entries: SectionListEntry[];
  badges: Record<string, SectionListBadge>;
  /** Counter word: 篇, 位, 个… */
  unit?: string;
  /** Opens the unfiltered list; a search answers with matches only. */
  lead?: ReactNode;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const pending = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const categories = useMemo(
    () => Array.from(new Set(entries.map((entry) => entry.category))),
    [entries]
  );
  const index = useMemo(
    () =>
      entries.map((entry) => ({
        entry,
        text: [
          entry.title,
          entry.titleEn,
          entry.excerpt,
          entry.category,
          entry.info0,
          entry.people,
          ...entry.tags,
          ...(entry.keywords ?? []),
        ]
          .filter(Boolean)
          .join("\n")
          .toLowerCase(),
      })),
    [entries]
  );

  // Static HTML contains the complete catalogue. Restore the reader's location
  // on hydration and when returning from an article through browser history.
  useEffect(() => {
    function restore() {
      clearTimeout(pending.current);
      const params = new URLSearchParams(window.location.search);
      const restoredQuery = truncateSearchQuery(params.get("q") ?? "");
      const restoredCategory = params.get("category") ?? "";
      setQuery(restoredQuery);
      setCategory(categories.includes(restoredCategory) ? restoredCategory : "");
      if (input.current) input.current.value = restoredQuery;
    }
    restore();
    window.addEventListener("popstate", restore);
    return () => {
      clearTimeout(pending.current);
      window.removeEventListener("popstate", restore);
    };
  }, [domain, section, categories]);

  function writeFilters(nextQuery: string, nextCategory: string) {
    clearTimeout(pending.current);
    const url = new URL(window.location.href);
    if (nextQuery.trim()) url.searchParams.set("q", nextQuery.trim());
    else url.searchParams.delete("q");
    if (nextCategory) url.searchParams.set("category", nextCategory);
    else url.searchParams.delete("category");
    if (url.href !== window.location.href) window.history.replaceState(null, "", url);
  }

  function updateQuery(value: string) {
    setQuery(value);
    clearTimeout(pending.current);
    pending.current = setTimeout(() => writeFilters(value, category), 250);
  }

  function chooseCategory(value: string) {
    setCategory(value);
    writeFilters(query, value);
  }

  function reset() {
    setQuery("");
    setCategory("");
    writeFilters("", "");
    if (input.current) {
      input.current.value = "";
      input.current.focus();
    }
  }

  const matches = useMemo(() => {
    const text = query.trim().toLowerCase();
    const groups = new Map<string, SectionListEntry[]>();
    for (const item of index) {
      if (text && !item.text.includes(text)) continue;
      const group = groups.get(item.entry.category);
      if (group) group.push(item.entry);
      else groups.set(item.entry.category, [item.entry]);
    }
    return groups;
  }, [index, query]);
  const grouped = [...matches].filter(([key]) => !category || key === category);
  // Categories of one or two articles would print a heading over a mostly empty
  // row; name the category on the card instead and keep the filter.
  const flat = categories.length > 1 && entries.length / categories.length < 3;
  const shown: [string, SectionListEntry[]][] = flat
    ? [["", grouped.flatMap(([, items]) => items)]]
    : grouped;
  const visible = grouped.reduce((sum, [, items]) => sum + items.length, 0);
  const filtering = Boolean(query.trim() || category);
  const showChips = categories.length <= MAX_CHIPS;

  return (
    <div className="section-browser" style={{ "--section-accent": accent } as CSSProperties}>
      {!filtering && lead}
      <div className="section-browser__tools">
        <div className="section-browser__search">
          <label htmlFor="section-search">搜索本板块</label>
          <SearchQueryInput
            ref={input}
            id="section-search"
            type="search"
            placeholder="输入标题、关键词或标签"
            onQueryChange={updateQuery}
            onBlur={() => writeFilters(query, category)}
          />
        </div>
        {categories.length > 1 && (
          <div className="section-browser__categories" data-chips={showChips || undefined}>
            <label className="section-browser__select">
              按分类筛选
              <select value={category} onChange={(event) => chooseCategory(event.target.value)}>
                <option value="">全部分类</option>
                {categories.map((name) => (
                  <option key={name} value={name}>
                    {name}（{matches.get(name)?.length ?? 0}）
                  </option>
                ))}
              </select>
            </label>
            {showChips && (
              <div role="group" aria-label="按分类筛选" className="section-browser__chips">
                {["", ...categories].map((name) => (
                  <button
                    key={name}
                    type="button"
                    aria-pressed={category === name}
                    onClick={() => chooseCategory(category === name ? "" : name)}
                  >
                    {name || "全部"}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="section-browser__bar">
        <p role="status" aria-atomic="true">
          {filtering ? (
            <>
              <span aria-hidden="true">
                {visible}/{entries.length}
              </span>
              <span className="sr-only">
                显示 {visible} {unit}，共 {entries.length} {unit}
              </span>
            </>
          ) : (
            `共 ${entries.length} ${unit}`
          )}
        </p>
        {filtering && visible > 0 && (
          <button type="button" onClick={reset}>
            清除筛选
          </button>
        )}
        {entries.length > 1 && (
          <CatalogView
            id="section"
            label="文章显示方式"
            full="摘要"
            compact="目录"
            className="section-browser__view"
          />
        )}
      </div>
      {shown.map(([name, items]) => (
        <section key={name} className="section-browser__group">
          {categories.length > 1 && !flat && (
            <div className="section-browser__heading">
              <h2>{name}</h2>
              <span>
                {items.length} {unit}
              </span>
            </div>
          )}
          <ul className="section-browser__entries">
            {items.map((entry) => {
              const badge = badges[entry.slug];
              return (
                <li key={entry.slug}>
                  <Link
                    href={`/${domain}/${section}/${entry.slug}`}
                    prefetch={false}
                    className="section-browser__card"
                    aria-labelledby={`entry-${entry.slug}`}
                    onClick={(event) => {
                      if (isPlainSearchLinkClick(event)) writeFilters(query, category);
                    }}
                  >
                    {(flat || entry.info0) && (
                      <span className="section-browser__info">
                        {[flat && entry.category, entry.info0].filter(Boolean).join(" · ")}
                      </span>
                    )}
                    <h3 id={`entry-${entry.slug}`}>{entry.title}</h3>
                    {entry.titleEn && (
                      <p lang="en" className="section-browser__en">
                        {entry.titleEn}
                      </p>
                    )}
                    {entry.people && <p className="section-browser__people">{entry.people}</p>}
                    {entry.excerpt && <p className="section-browser__excerpt">{entry.excerpt}</p>}
                    {entry.tags.length > 0 && (
                      <p className="section-browser__tags">{entry.tags.slice(0, 3).join(" · ")}</p>
                    )}
                    {badge && (
                      <p className="section-browser__badge">
                        <span aria-hidden="true">
                          {badge.colors.slice(0, 5).map((color, i) => (
                            <i key={i} style={{ backgroundColor: color }} />
                          ))}
                        </span>
                        被 {badge.count} 个领域引用
                        <span className="sr-only">（{badge.names}）</span>
                      </p>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      {visible === 0 && (
        <div className="section-browser__empty">
          <h2>没有匹配的条目</h2>
          {category && matches.size > 0 ? (
            <p>
              其他分类中仍有匹配。
              <button
                type="button"
                onClick={() => {
                  chooseCategory("");
                  input.current?.focus();
                }}
              >
                查看所有分类的结果
              </button>
            </p>
          ) : (
            <p>试试更短的关键词，或查看其他学科的内容。</p>
          )}
          <div>
            <button type="button" onClick={reset}>
              清除筛选
            </button>
            {query.trim() && (
              <Link href={`/search?${new URLSearchParams({ q: query.trim() })}`}>在全站搜索</Link>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
