"use client";

import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { SearchQueryInput } from "@/components/search/SearchQueryInput";
import { truncateSearchQuery } from "@/lib/search/query";

const RouteMatches = lazy(() => import("./RouteMatches"));

// Only the search island needs the full chapter catalog. Keep the regular
// directory and its anchors server-rendered, including before hydration.
export function RouteFinder({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const restore = () => {
      const term = truncateSearchQuery(new URL(window.location.href).searchParams.get("q") ?? "");
      setQuery(term);
      if (input.current) input.current.value = term;
    };
    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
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

  return (
    <>
      <form
        id="route-finder"
        action="/search"
        role="search"
        aria-label="查找阅读路线"
        className="mb-6 scroll-mt-20"
        onSubmit={(event) => {
          event.preventDefault();
          remember(query);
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
            onQueryChange={setQuery}
            onBlur={() => remember(query)}
            placeholder="试试「记忆」「图灵」或「地球」"
            className="bg-bg-elevated border-border-subtle text-fg-primary min-h-11 w-full min-w-0 rounded-md border pr-16 pl-3 text-base [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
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
      </form>
      {query.trim() ? (
        <Suspense
          fallback={
            <p role="status" className="text-fg-muted">
              正在读取路线目录…
            </p>
          }
        >
          <RouteMatches query={query.trim()} />
        </Suspense>
      ) : (
        children
      )}
    </>
  );
}
