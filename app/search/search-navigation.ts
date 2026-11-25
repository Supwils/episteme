export function parseSearchPage(value?: string | string[]) {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw || !/^[1-9]\d*$/.test(raw)) return 1;
  const page = Number(raw);
  return Number.isSafeInteger(page) ? page : 1;
}

export function searchPageHref(query: string, domain?: string, page = 1) {
  const params = new URLSearchParams({ q: query });
  if (domain) params.set("domain", domain);
  if (page > 1) params.set("page", String(page));
  return `/search?${params}`;
}

// A regular cross-document navigation lets supporting browsers scroll to and
// highlight the indexed words. An existing article/section URL is the fallback.
export function passageHref(url: string, snippet: string, start: number, length: number) {
  const words = snippet.slice(start, start + length);
  const separator = url.includes("#") ? ":~:" : "#:~:";
  return `${url}${separator}text=${encodeURIComponent(words).replace(/-/g, "%2D")}`;
}
