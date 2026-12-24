"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { SearchQueryInput } from "@/components/search/SearchQueryInput";
import { normalizeSearchQuery } from "@/lib/search/query";

const RouteMatches = lazy(() =>
  import("./RouteMatches").catch(() => ({ default: RouteSearchFallback }))
);

function RouteSearchFallback({ query }: { query: string }) {
  return (
    <p role="status" className="text-fg-secondary text-sm">
      路线目录暂时无法载入。{" "}
      <a className="text-brass-ink underline" href={`/read?q=${encodeURIComponent(query)}`}>
        打开「{query}」的路线结果页
      </a>
    </p>
  );
}

function RouteQuerySync({ restore }: { restore: (value: string) => void }) {
  const term = useSearchParams().get("q") ?? "";
  useEffect(() => restore(normalizeSearchQuery(term)), [term, restore]);
  useEffect(() => {
    // Distinct history entries can share q while the input holds an unsaved draft.
    const onTraversal = () =>
      restore(normalizeSearchQuery(new URLSearchParams(location.search).get("q") ?? ""));
    window.addEventListener("popstate", onTraversal);
    return () => window.removeEventListener("popstate", onTraversal);
  }, [restore]);
  return null;
}

// Only the search island needs the full chapter catalog. Keep the regular
// directory and its anchors server-rendered, including before hydration.
export function RouteFinder({
  children,
  initialQuery = "",
  initialResults,
}: {
  children: ReactNode;
  initialQuery?: string;
  initialResults?: ReactNode;
}) {
  const [query, setQuery] = useState(initialQuery);
  const input = useRef<HTMLInputElement>(null);
  const restore = useCallback((value: string) => {
    setQuery(value);
    if (input.current) input.current.value = value;
  }, []);

  function remember(value: string) {
    const url = new URL(window.location.href);
    const term = value.trim();
    if ((url.searchParams.get("q") ?? "") === term) return;
    if (term) url.searchParams.set("q", term);
    else url.searchParams.delete("q");
    url.hash = "route-finder";
    window.history.replaceState(null, "", url);
  }

  const term = query.trim();
  let content = children;
  if (term) {
    content =
      term === initialQuery && initialResults ? (
        initialResults
      ) : (
        <Suspense
          fallback={
            <p role="status" className="text-fg-muted">
              正在读取路线目录…
            </p>
          }
        >
          <RouteMatches query={term} />
        </Suspense>
      );
  }

  return (
    <>
      <Suspense fallback={null}>
        <RouteQuerySync restore={restore} />
      </Suspense>
      <form
        id="route-finder"
        action="/read#route-finder"
        role="search"
        aria-label="查找阅读路线"
        className="mb-6 max-w-3xl scroll-mt-20"
        onSubmit={(event) => {
          event.preventDefault();
          const value = normalizeSearchQuery(input.current?.value ?? query);
          restore(value);
          remember(value);
        }}
      >
        <label htmlFor="route-query" className="text-fg-secondary block text-sm">
          查找路线、章节或问题
        </label>
        <div className="relative mt-2">
          <SearchQueryInput
            id="route-query"
            ref={input}
            type="search"
            name="q"
            defaultValue={initialQuery}
            onQueryChange={setQuery}
            onBlur={() => remember(query)}
            placeholder="试试「记忆」「图灵」或「地球」"
            className="bg-bg-elevated border-border-subtle text-fg-primary min-h-11 w-full min-w-0 rounded-md border pr-16 pl-3 text-base [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              data-script-only
              type="button"
              className="text-brass-ink absolute inset-y-0 right-1 min-h-11 px-3 text-sm"
              onClick={() => {
                setQuery("");
                remember("");
                if (input.current) {
                  input.current.value = "";
                  input.current.focus();
                }
              }}
            >
              清除
            </button>
          )}
        </div>
        <noscript>
          <button type="submit" className="text-brass-ink min-h-11 underline">
            查找路线
          </button>
          {initialQuery && (
            <Link href="/read#route-finder" prefetch={false} className="ml-4 underline">
              清除
            </Link>
          )}
        </noscript>
      </form>
      {content}
    </>
  );
}
