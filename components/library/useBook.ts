import { useEffect, useState } from "react";
import type { Entry } from "@/app/new/book/route";

export function useBook<T>(domain: string, article?: string | null) {
  const params = new URLSearchParams({ domain });
  if (article) params.set("article", article);
  const url = article === null ? null : `/new/book?${params}`;
  const [attempt, setAttempt] = useState(0);
  const [response, setResponse] = useState<{ url: string; value: T[] | null } | null>(null);
  useEffect(() => {
    if (!url) return;
    const controller = new AbortController();
    const { signal } = controller;
    fetch(url, { signal })
      .then(async (result) => {
        if (!result.ok) throw new Error("Book unavailable");
        const value: T[] = await result.json();
        if (!signal.aborted) setResponse({ url, value });
      })
      .catch(() => {
        if (!signal.aborted) setResponse({ url, value: null });
      });
    return () => controller.abort();
  }, [url, attempt]);
  return {
    value: response?.url === url ? response?.value : undefined,
    retry: () => {
      setResponse(null);
      setAttempt((n) => n + 1);
    },
  };
}

export function filterEntries(entries: Entry[], query: string) {
  const term = query.trim().toLowerCase();
  return term ? entries.filter(({ title }) => title.toLowerCase().includes(term)) : entries;
}
