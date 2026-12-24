import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Fragment } from "react";
import { PAGE_FRAME_CLASS, PAGE_TITLE_CLASS } from "@/components/chrome/page-frame";
import { parseSearchDomain, parseSearchPage, searchPageHref } from "./search-navigation";
import { PassageExcerpt } from "./PassageExcerpt";
import { SearchResultSummary } from "./SearchResultSummary";
import SEARCH_STATS from "@/generated/search-stats.json";
import { searchEverything, TITLE_LIMIT, BODY_LIMIT } from "@/lib/search/server";
import { normalizeSearchQuery } from "@/lib/search/query";
import { SearchQueryInput } from "@/components/search/SearchQueryInput";
import { DOMAINS } from "@/lib/data";
import { SpriteSeal } from "@/components/design/SpriteSeal";
import { pigmentVar } from "@/lib/design/palette";
import { isSealDomain } from "@/lib/design/seals";
import { articleSummary } from "@/lib/search/article-summaries";
import {
  SEARCH_NO_RESULTS_EXITS,
  SECTION_META,
  TYPE_LABELS,
  type Section,
} from "@/components/search/types";
import { isSafeInternalPath } from "@/lib/urls";

// Reads ?q. The homepage's SearchAction schema has always pointed here.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "搜索 — Episteme · 格致",
  description: `在 ${DOMAINS.length} 个学科的全部文章中检索标题、小标题与正文。`,
  robots: { index: false, follow: true },
};

function sectionLabel(section: string): string {
  return SECTION_META[section as Section]?.label ?? section;
}

function sectionColor(section: string): string | undefined {
  return SECTION_META[section as Section]?.color;
}

function SearchExits() {
  return (
    <>
      <p className="text-fg-secondary mt-6 text-sm">也可以从这些入口继续探索：</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {SEARCH_NO_RESULTS_EXITS.map((exit) => (
          <li key={exit.href}>
            <Link
              href={exit.href}
              className="border-border-subtle text-fg-secondary hover:border-fg-primary hover:text-fg-primary inline-block rounded-full border px-3 py-1 text-sm"
            >
              {exit.label}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

const FACET_CLASS =
  "border-border-subtle data-[active=true]:border-fg-primary data-[active=true]:font-semibold max-lg:rounded-full border px-3 py-1 text-sm lg:border-0 lg:border-l-2 lg:border-transparent lg:py-1.5 lg:hover:bg-[var(--hover-bg)]";

const RESULT_CLASS = "grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-4 py-5";

/** The subject's seal; pages outside the 22 subjects keep the empty column. */
function ResultSeal({ url }: { url: string }) {
  const domain = DOMAINS.find(({ id }) => id === url.split("/")[1]);
  if (!domain || !isSealDomain(domain.id)) return <span aria-hidden="true" />;
  return (
    <SpriteSeal
      domain={domain.id}
      size={28}
      color={pigmentVar(domain.cluster)}
      className="mt-0.5"
    />
  );
}

function ResultSummary({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <p className="text-fg-secondary mt-1.5 line-clamp-2 text-[0.9375rem] leading-relaxed">{text}</p>
  );
}

function ResultRange({
  page,
  perPage,
  count,
  total,
}: {
  page: number;
  perPage: number;
  count: number;
  total: number;
}) {
  const offset = (page - 1) * perPage;
  return (
    <span className="text-fg-muted ml-2 font-normal">
      第 {offset + 1}–{offset + count} 条 / 共 {total} 条
    </span>
  );
}

interface SearchPageProps {
  searchParams: Promise<{
    q?: string | string[];
    domain?: string | string[];
    page?: string | string[];
  }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  // Match URLSearchParams.get(): repeated keys use their first value.
  const rawQuery = Array.isArray(params.q) ? params.q[0] : params.q;
  const query = normalizeSearchQuery(rawQuery ?? "");
  const domain = parseSearchDomain(params.domain);
  const page = parseSearchPage(params.page);
  const {
    titleAvailable,
    bodyAvailable,
    titleResults: rawTitleResults,
    bodyResults: rawBodyResults,
    facets,
    total,
    pageCount,
    titleTotal,
  } = await searchEverything(query, domain, page);
  const complete = titleAvailable && bodyAvailable;
  const pageInRange = page <= pageCount;
  if (complete && !pageInRange) redirect(searchPageHref(query, domain, pageCount));
  const titleResults = rawTitleResults.filter((result) => isSafeInternalPath(result.url));
  const bodyResults = rawBodyResults.filter((result) => isSafeInternalPath(result.url));

  const shown = titleResults.length + bodyResults.length;
  const unavailable = titleAvailable ? "正文" : bodyAvailable ? "标题与主题" : "标题与正文";
  const pageNumbers = [...new Set([1, page - 1, page, page + 1, pageCount])].filter(
    (number) => number >= 1 && number <= pageCount
  );

  return (
    <div className={PAGE_FRAME_CLASS}>
      <div className="mx-auto max-w-[1080px] [overflow-wrap:anywhere]">
        <h1 className={PAGE_TITLE_CLASS}>搜索</h1>

        {domain && (
          <div className="text-fg-secondary mt-4 flex flex-wrap items-center gap-x-3 text-sm">
            <span>搜索范围 · {sectionLabel(domain)}</span>
            <Link
              href={searchPageHref(query)}
              className="text-brass-ink inline-flex min-h-11 items-center underline underline-offset-4"
            >
              切换为全站搜索
            </Link>
          </div>
        )}
        <form
          action="/search"
          role="search"
          aria-label={domain ? `搜索${sectionLabel(domain)}` : "全站搜索"}
          className="mt-6 flex gap-2 sm:gap-3"
        >
          {domain && <input type="hidden" name="domain" value={domain} />}
          <label className="sr-only" htmlFor="search-q">
            搜索关键词
          </label>
          <SearchQueryInput
            key={query}
            id="search-q"
            name="q"
            type="search"
            defaultValue={query}
            placeholder="输入标题关键词，或你记得的一句话"
            className="border-border-subtle bg-bg-elevated text-fg-primary placeholder:text-fg-muted focus:border-accent min-w-0 flex-1 rounded-md border px-4 py-3.5 text-lg outline-none"
          />
          <button
            type="submit"
            className="bg-fg-primary text-bg-base rounded-md px-7 py-3 transition-opacity hover:opacity-85"
          >
            搜索
          </button>
        </form>

        {!query && (
          <div className="mt-8" data-testid="search-idle">
            <p className="text-fg-muted">
              可检索标题、章节标题和主题描述，也可在 {SEARCH_STATS.articles} 篇文章中查找原文。
            </p>
            <SearchExits />
          </div>
        )}

        {query && (
          <>
            <SearchResultSummary query={query} domain={domain} page={page}>
              「{query}」{complete ? "共" : "当前有"} {total} 条{complete ? "结果" : "可用结果"}
              {domain ? `（已筛选：${sectionLabel(domain)}）` : ""}
              {pageInRange && pageCount > 1
                ? `，第 ${page} / ${pageCount} 页，本页 ${shown} 条`
                : ""}
              {!complete && (
                <span className="text-fg-secondary mt-2 block">
                  {unavailable}检索暂时不可用。
                  {!pageInRange && `当前无法显示第 ${page} 页。`}
                </span>
              )}
            </SearchResultSummary>

            {!complete && (
              <div className="text-accent mt-2 flex flex-wrap gap-x-4 text-sm">
                <a
                  href={searchPageHref(query, domain, page)}
                  className="inline-flex min-h-11 items-center underline underline-offset-4"
                >
                  重试搜索
                </a>
                {!pageInRange && total > 0 && (
                  <Link
                    href={searchPageHref(query, domain)}
                    className="inline-flex min-h-11 items-center underline underline-offset-4"
                  >
                    查看可用{titleAvailable ? "标题" : "正文"}结果
                  </Link>
                )}
              </div>
            )}

            <div
              className={
                facets.length > 0
                  ? "mt-6 gap-x-12 lg:grid lg:grid-cols-[12rem_minmax(0,1fr)] lg:items-start"
                  : undefined
              }
            >
              {facets.length > 0 && (
                <nav
                  className="flex flex-wrap gap-2 lg:sticky lg:top-20 lg:flex-col lg:flex-nowrap lg:gap-0.5"
                  aria-label="按学科筛选"
                >
                  <Link
                    href={searchPageHref(query)}
                    aria-current={!domain ? "page" : undefined}
                    data-active={!domain}
                    className={`${FACET_CLASS} text-fg-primary`}
                  >
                    全部 {facets.reduce((n, f) => n + f.count, 0)}
                  </Link>
                  {facets.map((facet) => (
                    <Link
                      key={facet.section}
                      href={searchPageHref(query, facet.section)}
                      aria-current={domain === facet.section ? "page" : undefined}
                      data-active={domain === facet.section}
                      style={{
                        color: `color-mix(in oklab, ${sectionColor(facet.section)} 42%, var(--color-fg-primary))`,
                      }}
                      className={FACET_CLASS}
                    >
                      {sectionLabel(facet.section)} {facet.count}
                    </Link>
                  ))}
                </nav>
              )}

              <div className="min-w-0">
                {total === 0 && (
                  <div className="mt-10" data-testid={complete ? "search-empty" : undefined}>
                    {complete && (
                      <p className="text-fg-muted">
                        没有找到结果。试试更短的关键词，或直接输入你记得的一句原文。
                      </p>
                    )}
                    <SearchExits />
                  </div>
                )}

                {titleResults.length > 0 && (
                  <section className="max-lg:mt-10" data-testid="title-results">
                    <h2 className="text-fg-secondary text-sm font-semibold">
                      标题与主题匹配
                      {pageCount > 1 && (
                        <ResultRange
                          page={page}
                          perPage={TITLE_LIMIT}
                          count={titleResults.length}
                          total={titleTotal}
                        />
                      )}
                    </h2>
                    <ul className="divide-border-faint mt-3 divide-y">
                      {titleResults.map((result, index) => (
                        // Curiosity hooks share one URL and kind, so only position is unique.
                        <li key={`${index}:${result.kind}:${result.url}`} className={RESULT_CLASS}>
                          <ResultSeal url={result.url} />
                          <div className="min-w-0">
                            <Link href={result.url} prefetch={false} className="group block">
                              <span className="font-display text-fg-primary group-hover:text-brass-ink text-lg font-semibold transition-colors">
                                {result.title}
                              </span>
                              {result.subtitle && (
                                <span className="text-fg-muted ml-2 text-sm">
                                  {result.subtitle}
                                </span>
                              )}
                              <span className="text-fg-muted ml-2 text-xs">
                                {sectionLabel(result.section)}
                                {TYPE_LABELS[result.kind] ? ` · ${TYPE_LABELS[result.kind]}` : ""}
                              </span>
                            </Link>
                            <ResultSummary
                              // A curiosity shares its article's URL, and that article is listed itself.
                              text={
                                result.preview ??
                                (result.kind === "curiosity"
                                  ? undefined
                                  : articleSummary(result.url))
                              }
                            />
                          </div>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}

                {bodyResults.length > 0 && (
                  <section className="mt-12 first:lg:mt-0" data-testid="body-results">
                    <h2 className="text-fg-secondary text-sm font-semibold">
                      正文中提到
                      {pageCount > 1 && (
                        <ResultRange
                          page={page}
                          perPage={BODY_LIMIT}
                          count={bodyResults.length}
                          total={total - titleTotal}
                        />
                      )}
                    </h2>
                    <ul className="divide-border-faint mt-3 divide-y">
                      {bodyResults.map((result) => (
                        <li key={result.url} className={RESULT_CLASS}>
                          <ResultSeal url={result.url} />
                          <div className="min-w-0">
                            <Link href={result.url} prefetch={false} className="group block">
                              <span className="font-display text-fg-primary group-hover:text-brass-ink text-lg font-semibold transition-colors">
                                {result.title}
                              </span>
                              <span className="text-fg-muted ml-2 text-xs">
                                {sectionLabel(result.section)}
                              </span>
                            </Link>
                            {result.snippet && <PassageExcerpt result={result} />}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
                {pageInRange && pageCount > 1 && (
                  <nav
                    aria-label="搜索结果分页"
                    className="border-border-subtle mt-10 flex flex-wrap items-center justify-between gap-3 border-t pt-4"
                  >
                    {page > 1 && (
                      <Link
                        className="text-accent inline-flex min-h-11 items-center"
                        rel="prev"
                        href={searchPageHref(query, domain, page - 1)}
                      >
                        上一页
                      </Link>
                    )}
                    <div className="flex flex-wrap items-center gap-1">
                      {pageNumbers.map((number, index) => (
                        <Fragment key={number}>
                          {index > 0 && number > pageNumbers[index - 1]! + 1 && (
                            <span aria-hidden="true" className="text-fg-muted text-sm">
                              …
                            </span>
                          )}
                          {number === page ? (
                            <span
                              aria-current="page"
                              className="border-border-subtle text-fg-primary inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border px-2 text-sm font-semibold"
                            >
                              <span className="sr-only">第 </span>
                              {number}
                              <span className="sr-only"> 页</span>
                            </span>
                          ) : (
                            <Link
                              aria-label={`第 ${number} 页`}
                              className="text-accent hover:bg-bg-elevated inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg px-2 text-sm"
                              href={searchPageHref(query, domain, number)}
                            >
                              {number}
                            </Link>
                          )}
                        </Fragment>
                      ))}
                    </div>
                    {page < pageCount && (
                      <Link
                        className="text-accent inline-flex min-h-11 items-center"
                        rel="next"
                        href={searchPageHref(query, domain, page + 1)}
                      >
                        下一页
                      </Link>
                    )}
                  </nav>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
