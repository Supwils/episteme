import { SECTION_META } from "@/components/search/types";
import { SECTION_BY_DOMAIN } from "@/lib/search/article-meta";

export function parseSearchDomain(value?: string | string[]) {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) return undefined;
  const section = Object.hasOwn(SECTION_BY_DOMAIN, raw) ? SECTION_BY_DOMAIN[raw]! : raw;
  return Object.hasOwn(SECTION_META, section) ? section : undefined;
}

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
