import type { SpeciesCatalogEntry } from "@/lib/species-catalog";
import { normalizeSearchQuery, truncateSearchQuery } from "@/lib/search/query";

export const SPECIES_FILTERS = [
  { key: "all", label: "全部", includes: () => true },
  {
    key: "extinct",
    label: "已灭绝",
    includes: (entry: SpeciesCatalogEntry) => entry.extinct === true,
  },
  {
    key: "extant",
    label: "现存",
    includes: (entry: SpeciesCatalogEntry) => entry.extinct === false,
  },
  { key: "essays", label: "有专题正文", includes: (entry: SpeciesCatalogEntry) => entry.hasEssay },
] as const;

// Group the source records under the eon or era of the featured evidence.
// Contemporary observations have their own group and retain their original labels on cards.
export const SPECIES_ERAS = [
  { key: "archean", label: "太古宙", names: ["太古宙", "太古宙至今"] },
  { key: "proterozoic", label: "元古宙", names: ["元古宙", "埃迪卡拉纪"] },
  { key: "paleozoic", label: "古生代", names: ["古生代", "寒武纪"] },
  { key: "mesozoic", label: "中生代", names: ["中生代"] },
  { key: "cenozoic", label: "新生代", names: ["新生代", "第四纪", "全新世"] },
  { key: "modern", label: "现代记录", names: ["现代"] },
] as const satisfies ReadonlyArray<{ key: string; label: string; names: readonly string[] }>;

export type CatalogView = {
  query: string;
  filter: (typeof SPECIES_FILTERS)[number]["key"];
  era: (typeof SPECIES_ERAS)[number]["key"] | "all";
  comparison: string[];
};

export const COMPARISON_LIMIT = 3;

export const DEFAULT_CATALOG_VIEW: CatalogView = {
  query: "",
  filter: "all",
  era: "all",
  comparison: [],
};

export function readCatalogView(
  params: URLSearchParams,
  entries: ReadonlyMap<string, SpeciesCatalogEntry>
): CatalogView {
  const comparison = [...new Set(params.getAll("compare"))]
    .filter((slug) => entries.has(slug))
    .slice(0, COMPARISON_LIMIT);
  return {
    query: truncateSearchQuery(params.get("q") ?? ""),
    filter: SPECIES_FILTERS.find(({ key }) => key === params.get("filter"))?.key ?? "all",
    era: SPECIES_ERAS.find(({ key }) => key === params.get("era"))?.key ?? "all",
    comparison,
  };
}

export function writeCatalogView(params: URLSearchParams, view: CatalogView): void {
  const query = normalizeSearchQuery(view.query);
  if (query) params.set("q", query);
  else params.delete("q");
  if (view.filter === "all") params.delete("filter");
  else params.set("filter", view.filter);
  if (view.era === "all") params.delete("era");
  else params.set("era", view.era);
  params.delete("compare");
  for (const slug of view.comparison) params.append("compare", slug);
}
