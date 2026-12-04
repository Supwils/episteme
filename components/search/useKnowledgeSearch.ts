"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createSearchClient } from "@/lib/search/client";
import type { SearchResult } from "./types";
import { normalizeSearchQuery } from "@/lib/search/query";
import { isSafeInternalPath } from "@/lib/urls";

const TITLE_LIMIT = 30;
const BODY_LIMIT = 20;
// Leave room for title matches that will be removed before showing the body results.
const BODY_REQUEST_LIMIT = BODY_LIMIT + TITLE_LIMIT;
const BODY_DEBOUNCE_MS = 180;
export const BODY_SEARCH_TIMEOUT_MS = 8000;
const EMPTY_RESULTS: SearchResult[] = [];

function isBodyHit(value: unknown): value is SearchResult {
  if (!value || typeof value !== "object") return false;
  const hit = value as Partial<SearchResult>;
  return (
    typeof hit.title === "string" &&
    typeof hit.url === "string" &&
    isSafeInternalPath(hit.url) &&
    typeof hit.section === "string" &&
    typeof hit.kind === "string" &&
    (hit.subtitle === undefined || typeof hit.subtitle === "string") &&
    (hit.snippet === undefined || typeof hit.snippet === "string") &&
    (hit.matchStart === undefined || Number.isInteger(hit.matchStart)) &&
    (hit.matchLength === undefined || Number.isInteger(hit.matchLength)) &&
    (hit.graphAvailable === undefined || typeof hit.graphAvailable === "boolean")
  );
}

async function fetchBodyHits(query: string, signal: AbortSignal): Promise<SearchResult[] | null> {
  const response = await fetch(
    `/api/search?q=${encodeURIComponent(query)}&limit=${BODY_REQUEST_LIMIT}`,
    { signal }
  );
  if (!response.ok || signal.aborted) return null;
  const payload: { query?: unknown; hits?: unknown; bodyAvailable?: unknown } | null =
    await response.json();
  if (signal.aborted || payload?.query !== query) return null;
  if (payload.bodyAvailable !== undefined && payload.bodyAvailable !== true) return null;
  const hits = payload.hits;
  return Array.isArray(hits) && hits.every(isBodyHit) ? hits : null;
}

interface SearchResponse {
  query: string;
  available: boolean;
  hits: SearchResult[];
}

export interface KnowledgeSearch {
  query: string;
  setQuery(value: string): void;
  /** Matches on an article's title or section headings, answered in-browser. */
  titleResults: SearchResult[];
  /** Matches found in article prose, answered by /api/search. */
  bodyResults: SearchResult[];
  searching: boolean;
  hasSettledResults: boolean;
  titleUnavailable: boolean;
  bodyUnavailable: boolean;
  /** Begin loading the index before the first keystroke (call on overlay open). */
  warmup(): void;
}

/**
 * Drives both search tiers. The title tier answers in-browser as the reader
 * types; the body tier is a debounced request, because scanning article
 * prose is worth a round trip but not worth one per keystroke.
 */
export function useKnowledgeSearch(): KnowledgeSearch {
  const [query, setQuery] = useState("");
  const [titleResponse, setTitleResponse] = useState<SearchResponse | null>(null);
  const [bodyResponse, setBodyResponse] = useState<SearchResponse | null>(null);

  // Created inside the effect so StrictMode's mount→cleanup→mount cycle gets a
  // live client again; disposing a render-time singleton left every dev search
  // on the main-thread fallback and hid Worker bugs until production.
  const client = useRef<ReturnType<typeof createSearchClient> | null>(null);
  useEffect(() => {
    const created = createSearchClient();
    client.current = created;
    return () => {
      created.dispose();
      if (client.current === created) client.current = null;
    };
  }, []);

  const trimmed = normalizeSearchQuery(query);

  useEffect(() => {
    setTitleResponse(null);
    const searchClient = client.current;
    if (!trimmed || !searchClient) return;
    let current = true;
    let available = true;
    const controller = new AbortController();
    void searchClient
      .search(trimmed, TITLE_LIMIT, {
        signal: controller.signal,
        onUnavailable: () => {
          available = false;
        },
      })
      .catch(() => {
        available = false;
        return [];
      })
      .then((hits) => {
        if (current) setTitleResponse({ query: trimmed, available, hits });
      });
    return () => {
      current = false;
      controller.abort();
    };
  }, [trimmed]);

  useEffect(() => {
    setBodyResponse(null);
    if (!trimmed) return;
    const controller = new AbortController();
    let deadline: ReturnType<typeof setTimeout>;
    const finish = (hits: SearchResult[] | null) => {
      setBodyResponse({ query: trimmed, available: hits !== null, hits: hits ?? EMPTY_RESULTS });
    };
    const timer = setTimeout(() => {
      deadline = setTimeout(() => {
        controller.abort();
        finish(null);
      }, BODY_SEARCH_TIMEOUT_MS);
      void fetchBodyHits(trimmed, controller.signal)
        .catch(() => null)
        .then((hits) => {
          clearTimeout(deadline);
          if (!controller.signal.aborted) finish(hits);
        });
    }, BODY_DEBOUNCE_MS);

    return () => {
      clearTimeout(timer);
      clearTimeout(deadline);
      controller.abort();
    };
  }, [trimmed]);

  // A query can change before its effects run and clear the previous response.
  const currentTitle = titleResponse?.query === trimmed ? titleResponse : null;
  const currentBody = bodyResponse?.query === trimmed ? bodyResponse : null;
  const titleResults = currentTitle?.hits ?? EMPTY_RESULTS;
  const bodyHits = currentBody?.hits ?? EMPTY_RESULTS;
  const bodyResults = useMemo(() => {
    const titleArticleUrls = new Set(
      titleResults.filter((hit) => hit.kind !== "curiosity").map((hit) => hit.url)
    );
    return bodyHits.filter((hit) => !titleArticleUrls.has(hit.url)).slice(0, BODY_LIMIT);
  }, [bodyHits, titleResults]);

  return {
    query,
    setQuery: useCallback((value: string) => setQuery(value), []),
    titleResults,
    bodyResults,
    searching: Boolean(trimmed) && (!currentTitle || !currentBody),
    hasSettledResults: currentTitle?.available === true && currentBody?.available === true,
    titleUnavailable: currentTitle?.available === false,
    bodyUnavailable: currentBody?.available === false,
    warmup: useCallback(() => client.current?.warmup?.(), []),
  };
}
