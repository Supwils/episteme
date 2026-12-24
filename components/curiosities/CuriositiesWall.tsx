"use client";

import { PAGE_LEDE_CLASS, PAGE_TITLE_CLASS } from "@/components/chrome/page-frame";
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { SpritePlate } from "@/components/design/SpriteSeal";
import { isSealDomain } from "@/lib/design/seals";
import {
  CURIOSITY_SUBJECTS,
  curiosityArticleHref,
  curiosityCardId,
  isCrossDomainCuriosity,
  type CuriosityWithSubject,
} from "@/lib/curiosities";
import { seededRandom } from "@/lib/plates/random";
import {
  CuriosityFilterSync,
  writeWallView,
  type WallFilter,
  type WallView,
} from "./CuriosityFilterSync";
import "./curiosities-wall.css";

/** Cards unfolded at a time: the whole wall is over 160,000 px tall on a phone. */
const PAGE_SIZE = 40;

function arranged(items: CuriosityWithSubject[], seed: number | null) {
  if (seed === null) return items;
  const copy = [...items];
  const random = seededRandom(seed);
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j]!, copy[i]!];
  }
  return copy;
}

function belongs(item: CuriosityWithSubject, filter: WallFilter) {
  return (
    filter === "all" ||
    (filter === "cross-domain" ? isCrossDomainCuriosity(item) : item.subject === filter)
  );
}

function CuriosityCard({
  item,
  illustrated,
  later = false,
}: {
  item: CuriosityWithSubject;
  illustrated: boolean;
  /** Past the current batch: folded away by the stylesheet, but only where scripts run. */
  later?: boolean;
}) {
  const meta = CURIOSITY_SUBJECTS[item.subject];
  const domain = meta.href.slice(1);
  const id = curiosityCardId(item);
  const href = curiosityArticleHref(item.url);
  const titleId = `${id}-title`;
  const body = (
    <>
      <div className="curiosity-card__copy">
        <p className="curiosity-card__subject">
          {meta.label}
          {isCrossDomainCuriosity(item) && " · 跨学科巧合"}
        </p>
        <h3 id={titleId}>{item.title}</h3>
        <p className="curiosity-card__detail">{item.detail}</p>
        {item.source && (
          <p className="curiosity-card__source">
            <span>来源</span> {item.source}
          </p>
        )}
        {href && (
          <span aria-hidden="true" className="curiosity-card__follow">
            深入了解 →
          </span>
        )}
      </div>
      {illustrated && isSealDomain(domain) && (
        <div className="curiosity-card__art">
          <SpritePlate fit="meet" domain={domain} accent={meta.accent} />
        </div>
      )}
    </>
  );
  const props = {
    id,
    className: `curiosity-card${illustrated ? " curiosity-card--illustrated" : ""}${later ? " curiosity-card--later" : ""}`,
    style: { "--curiosity-accent": meta.accent } as React.CSSProperties,
    "aria-labelledby": titleId,
  };
  return href ? (
    <Link {...props} href={href} prefetch={false}>
      {body}
    </Link>
  ) : (
    <article {...props} tabIndex={-1}>
      {body}
    </article>
  );
}

type FilterItem = { value: WallFilter; label: string; count: number };
function filterItems(items: CuriosityWithSubject[]): FilterItem[] {
  const counts = new Map<string, number>();
  for (const item of items) {
    counts.set(item.subject, (counts.get(item.subject) ?? 0) + 1);
    if (isCrossDomainCuriosity(item))
      counts.set("cross-domain", (counts.get("cross-domain") ?? 0) + 1);
  }
  return [
    { value: "all" as const, label: "全部", count: items.length },
    { value: "cross-domain" as const, label: "跨学科巧合", count: counts.get("cross-domain") ?? 0 },
    ...Object.entries(CURIOSITY_SUBJECTS).map(([value, meta]) => ({
      value: value as WallFilter,
      label: meta.label,
      count: counts.get(value) ?? 0,
    })),
  ].filter((option) => option.count > 0);
}

function WallFilters({
  options,
  selected,
  onSelect,
  onShuffle,
  onReset,
}: {
  options: FilterItem[];
  selected: WallFilter;
  onSelect(filter: WallFilter): void;
  onShuffle(): void;
  onReset?: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const rail = useRef<HTMLDivElement>(null);
  const shuffle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const list = rail.current;
    const active = list?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (!list || !active) return;
    const bounds = list.getBoundingClientRect();
    const selected = active.getBoundingClientRect();
    if (list.scrollWidth > list.clientWidth) {
      if (selected.left < bounds.left) list.scrollLeft += selected.left - bounds.left;
      else if (selected.right > bounds.right) list.scrollLeft += selected.right - bounds.right;
    }
    if (list.scrollHeight > list.clientHeight) {
      if (selected.top < bounds.top) list.scrollTop += selected.top - bounds.top;
      else if (selected.bottom > bounds.bottom) list.scrollTop += selected.bottom - bounds.bottom;
    }
  }, [selected, expanded]);
  return (
    <aside className="curiosity-filters" role="group" aria-label="学科筛选">
      <div className="curiosity-filters__head">
        <h2>按学科浏览</h2>
        <button
          type="button"
          className="curiosity-filter-toggle"
          aria-expanded={expanded}
          aria-controls="curiosity-subjects"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "收起学科" : "展开学科"}
        </button>
      </div>
      <div
        ref={rail}
        id="curiosity-subjects"
        className="curiosity-filters__rail"
        data-expanded={expanded}
      >
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected === option.value}
            onClick={() => {
              setExpanded(false);
              onSelect(option.value);
            }}
          >
            {option.label} <span>{option.count}</span>
          </button>
        ))}
      </div>
      <div className="curiosity-sort">
        <button ref={shuffle} type="button" onClick={onShuffle}>
          换个顺序
        </button>
        {onReset && (
          <button
            type="button"
            onClick={(event) => {
              if (document.activeElement === event.currentTarget) shuffle.current?.focus();
              onReset();
            }}
          >
            恢复原序
          </button>
        )}
      </div>
    </aside>
  );
}

export function CuriositiesWall({
  items,
  domainCountText,
  initialFilter = "all",
}: {
  items: CuriosityWithSubject[];
  domainCountText: string;
  initialFilter?: WallFilter;
}) {
  const [view, setView] = useState<WallView>({ filter: initialFilter, seed: null, reader: null });
  const restore = useCallback((next: WallView) => {
    setView((previous) =>
      previous.filter === next.filter &&
      previous.seed === next.seed &&
      previous.reader === next.reader
        ? previous
        : next
    );
  }, []);
  const options = useMemo(() => filterItems(items), [items]);
  const ordered = useMemo(() => arranged(items, view.seed), [items, view.seed]);
  const visible = useMemo(
    () => ordered.filter((item) => belongs(item, view.filter)),
    [ordered, view.filter]
  );
  const reading = view.reader !== null && visible.length > 0;
  const index = Math.max(
    0,
    visible.findIndex((item) => curiosityCardId(item) === view.reader)
  );
  const current = visible[index];
  const [limit, setLimit] = useState(PAGE_SIZE);
  const readerHead = useRef<HTMLDivElement>(null);

  const lastRead = useRef<string | null>(null);
  const openedFromList = useRef<Pick<WallView, "filter" | "seed"> | null>(null);

  useEffect(() => {
    if (reading && current) {
      const id = curiosityCardId(current);
      lastRead.current = id;
      if (view.reader !== id) {
        const canonical = { ...view, reader: id };
        writeWallView(canonical);
        restore(canonical);
      }
      return;
    }
    const id = lastRead.current ?? window.location.hash.slice(1);
    const place = visible.findIndex((item) => curiosityCardId(item) === id);
    if (place >= limit) {
      // The effect runs again once the linked card is on the page.
      setLimit(Math.ceil((place + 1) / PAGE_SIZE) * PAGE_SIZE);
      return;
    }
    lastRead.current = null;
    openedFromList.current = null;
    if (!id.startsWith("curiosity-")) return;
    const target = document.getElementById(id) ?? readerHead.current;
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [current, limit, reading, restore, view, visible]);

  useEffect(() => {
    if (reading) {
      readerHead.current?.focus({ preventScroll: true });
      readerHead.current?.scrollIntoView({ block: "nearest", behavior: "instant" });
    }
  }, [reading]);

  function update(next: WallView, anchor?: string) {
    const opening = view.reader === null && next.reader !== null;
    if (opening) openedFromList.current = { filter: view.filter, seed: view.seed };
    setView(next);
    writeWallView(next, anchor, opening);
  }

  function toggleReader() {
    if (!current) return;
    if (!reading) {
      turn(0);
      return;
    }
    const origin = openedFromList.current;
    if (origin && origin.filter === view.filter && origin.seed === view.seed) {
      window.history.back();
    } else {
      update({ ...view, reader: null }, curiosityCardId(current));
    }
  }
  function showMore() {
    const url = new URL(window.location.href);
    if (url.hash.startsWith("#curiosity-")) {
      // Otherwise the linked card would pull the reader back up.
      url.hash = "";
      window.history.replaceState(null, "", url);
    }
    setLimit((value) => value + PAGE_SIZE);
  }
  function selectFilter(filter: WallFilter) {
    setLimit(PAGE_SIZE);
    const first = ordered.find((item) => belongs(item, filter));
    update({ ...view, filter, reader: reading && first ? curiosityCardId(first) : null });
  }
  function mix(seed: number | null) {
    const first = arranged(items, seed).find((item) => belongs(item, view.filter));
    update({ ...view, seed, reader: reading && first ? curiosityCardId(first) : null });
  }
  function turn(i: number) {
    const item = visible[i];
    if (item) update({ ...view, reader: curiosityCardId(item) });
  }
  const activeLabel = options.find((option) => option.value === view.filter)?.label ?? "全部";
  return (
    <div className="curiosity-wall">
      <Suspense fallback={null}>
        <CuriosityFilterSync initialFilter={initialFilter} onChange={restore} />
      </Suspense>
      <header className="mb-7">
        <h1 className={PAGE_TITLE_CLASS}>奇趣知识</h1>
        <p className={PAGE_LEDE_CLASS}>
          让人说一声「原来如此」的冷知识和跨学科巧合，来自{domainCountText}个学科，共 {items.length}{" "}
          条。
        </p>
      </header>
      <div className="curiosity-layout">
        <WallFilters
          options={options}
          selected={view.filter}
          onSelect={selectFilter}
          onShuffle={() => mix(Math.floor(Math.random() * 0x100000000))}
          onReset={view.seed === null ? undefined : () => mix(null)}
        />
        <section className="curiosity-results" aria-labelledby="curiosity-results-title">
          <div className="curiosity-results__head" ref={readerHead} tabIndex={-1}>
            <h2 id="curiosity-results-title">
              {activeLabel} <small>{visible.length} 条</small>
            </h2>
            {current && (
              <button type="button" onClick={toggleReader}>
                {reading ? "回到列表" : "逐条阅读"}
              </button>
            )}
          </div>
          {reading && current ? (
            <div className="curiosity-reader">
              <div className="curiosity-reader__controls">
                <button type="button" aria-disabled={index === 0} onClick={() => turn(index - 1)}>
                  ← 上一条
                </button>
                <span role="status" aria-atomic="true">
                  {index + 1} / {visible.length}
                  <span className="sr-only"> · {current.title}</span>
                </span>
                <button
                  type="button"
                  aria-disabled={index === visible.length - 1}
                  onClick={() => turn(index + 1)}
                >
                  下一条 →
                </button>
              </div>
              <CuriosityCard item={current} illustrated />
            </div>
          ) : (
            <>
              <div className="curiosity-grid">
                {visible.map((item, i) => (
                  <CuriosityCard
                    item={item}
                    key={curiosityCardId(item)}
                    illustrated={i === 0}
                    later={i >= limit}
                  />
                ))}
              </div>
              {visible.length > limit && (
                <button type="button" className="curiosity-more" onClick={showMore}>
                  再看 {Math.min(PAGE_SIZE, visible.length - limit)} 条
                  <span>还有 {visible.length - limit} 条</span>
                </button>
              )}
            </>
          )}
          {!visible.length && (
            <p>
              当前学科暂无条目。
              <button type="button" onClick={() => selectFilter("all")}>
                查看全部
              </button>
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
