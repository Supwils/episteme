import { describe, expect, it, vi } from "vitest";
import * as corpusStore from "../corpus-store";
import { searchEverything } from "../server";

describe("searchEverything", () => {
  it("returns nothing for a blank query", async () => {
    const result = await searchEverything("");
    expect(result.titleResults).toEqual([]);
    expect(result.bodyResults).toEqual([]);
    expect(result.total).toBe(0);
  });

  it("finds articles whose title matches mid-word", async () => {
    const { titleResults } = await searchEverything("热力学");
    expect(titleResults.length).toBeGreaterThan(0);
    expect(titleResults.every((r) => r.url.startsWith("/"))).toBe(true);
  });

  it.each(["熵", "AI"])(
    "keeps titles without loading the corpus for short queries: %s",
    async (query) => {
      const loadCorpus = vi.spyOn(corpusStore, "getPhraseCorpus");
      try {
        const result = await searchEverything(query);
        expect(result.titleResults.some(({ title }) => title.includes(query))).toBe(true);
        expect(result.bodyResults).toEqual([]);
        expect(result.bodyAvailable).toBe(true);
        expect(loadCorpus).not.toHaveBeenCalled();
      } finally {
        loadCorpus.mockRestore();
      }
    }
  );

  it("finds articles that only mention the phrase in their prose", async () => {
    const { bodyResults } = await searchEverything("热力学第二定律");
    expect(bodyResults.length).toBeGreaterThan(0);
    expect(bodyResults.every((r) => typeof r.snippet === "string")).toBe(true);
  });

  it("returns an exact passage for a mixed-script term in the published corpus", async () => {
    const { bodyResults } = await searchEverything("DNA 序列");
    expect(bodyResults.some((hit) => hit.snippet?.includes("DNA 序列"))).toBe(true);
  });

  it("never lists the same article in both tiers", async () => {
    const query = "欧拉恒等式";
    const url = "/mathematics/theorems/euler-identity";
    const { titleResults, bodyResults } = await searchEverything(query, "mathematics");
    expect(titleResults).toContainEqual(expect.objectContaining({ url, title: query }));
    expect(bodyResults.some((hit) => hit.url === url)).toBe(false);
  });

  it("keeps a published article's passage alongside a curiosity pointing to the same URL", async () => {
    // Must appear in both the curiosity title and the article's prose.
    const query = "五个重要的数";
    const url = "/mathematics/theorems/euler-identity";
    const { titleResults, bodyResults, total } = await searchEverything(query, "mathematics");
    expect(titleResults).toContainEqual(expect.objectContaining({ url, kind: "curiosity" }));
    expect(bodyResults).toContainEqual(
      expect.objectContaining({
        url,
        title: "欧拉恒等式",
        fragment: expect.objectContaining({ text: query }),
      })
    );
    expect(total).toBe(bodyResults.length + titleResults.length);
  });

  it("restricts results to one domain when asked", async () => {
    const { titleResults, bodyResults } = await searchEverything("演化", "life-science");
    expect(titleResults.length + bodyResults.length).toBeGreaterThan(0);
    for (const hit of [...titleResults, ...bodyResults]) {
      expect(hit.section).toBe("life-science");
    }
  });

  it("counts how many results each domain has, for the facet list", async () => {
    const { facets } = await searchEverything("科学");
    expect(facets.length).toBeGreaterThan(0);
    expect(facets.every((f) => f.count > 0)).toBe(true);
    // Sorted so the richest domain leads.
    expect(facets.map((f) => f.count)).toEqual(
      [...facets.map((f) => f.count)].sort((a, b) => b - a)
    );
  });

  it("reports facet counts for the whole query, not just the filtered domain", async () => {
    const all = await searchEverything("科学");
    const filtered = await searchEverything("科学", "philosophy");
    expect(filtered.facets).toEqual(all.facets);
  });

  it("makes fallback-only domains reachable from the whole-query facets", async () => {
    const all = await searchEverything("市场经济");
    const psychology = await searchEverything("市场经济", "psychology");
    expect(psychology.bodyResults.length).toBeGreaterThan(0);
    expect(all.facets.find((facet) => facet.section === "psychology")?.count).toBe(
      psychology.total
    );
    expect(psychology.facets).toEqual(all.facets);
  });

  it("filters to a domain before capping, so a narrow domain is not starved by the global top-N", async () => {
    const all = await searchEverything("博弈");
    const economics = all.facets.find((f) => f.section === "economics")?.count ?? 0;
    const filtered = await searchEverything("博弈", "economics");
    expect(filtered.total).toBe(economics);
    const pages = await Promise.all(
      Array.from({ length: filtered.pageCount }, (_, i) =>
        searchEverything("博弈", "economics", i + 1)
      )
    );
    const hits = pages.flatMap((p) => [...p.titleResults, ...p.bodyResults]);
    expect(hits).toHaveLength(economics);
    expect(new Set(hits.map((hit) => JSON.stringify(hit))).size).toBe(economics);
    expect(pages.every((p) => p.titleResults.length <= 12 && p.bodyResults.length <= 20)).toBe(
      true
    );
  });

  it("reports the uncapped total even when the lists are capped", async () => {
    const result = await searchEverything("博弈");
    expect(result.total).toBe(result.facets.reduce((n, f) => n + f.count, 0));
    expect(result.total).toBeGreaterThan(result.titleResults.length + result.bodyResults.length);
  });
});
