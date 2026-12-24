import { describe, it, expect } from "vitest";
import { buildValidRoutes, normalizeRoute } from "@/scripts/valid-routes";
import { CROSS_REFERENCES, DOMAIN_ROUTES } from "@/lib/cross-domain-refs";
import { collectEntityDocuments, getSearchIndex } from "@/lib/search-index";
import { APP_URLS, SECTION_SHELL_PREFIXES } from "@/lib/urls";
import {
  HISTORY_EVENT_CATALOG,
  HISTORY_FIGURE_CATALOG,
} from "@/subjects/history/lib/history-catalog";
import { PHYSICS_TIER_ROUTES } from "@/subjects/physics/lib/physics-tier";

const valid = buildValidRoutes();

it("discovers all real physics tiers from their static routes", () => {
  for (const tier of Object.values(PHYSICS_TIER_ROUTES)) {
    expect(valid.has(`/universe-physics/physics/${tier}`), tier).toBe(true);
  }
  expect(valid.has("/universe-physics/physics/particle-physics")).toBe(false);
});

describe("route integrity: registry-driven history pages", () => {
  it("includes exact event, figure, and era detail routes", () => {
    expect(valid.has(`/human-history/events/${encodeURIComponent("洞窟壁画")}`)).toBe(true);
    expect(valid.has(`/human-history/figures/${encodeURIComponent("孔子")}`)).toBe(true);
    expect(valid.has("/human-history/eras/earlyModern")).toBe(true);
  });

  it("excludes historical knowledge-base editorial documents from the public route catalog", () => {
    const editorialSlugs = [
      "索引",
      "工程守则",
      "审校工作台",
      "开发规范",
      "内容深度规范",
      "项目规划",
    ];
    for (const section of ["knowledge", "knowledge-base"]) {
      for (const slug of editorialSlugs) {
        const href = `/human-history/${section}/${slug}`;
        expect(valid.has(normalizeRoute(encodeURI(href))), href).toBe(false);
      }
    }
    expect(valid.has("/human-history/knowledge/近代--大西洋奴隶贸易")).toBe(true);
  });

  it("registers historical articles under the actual knowledge prefix", () => {
    const slug = "中世纪--亚洲--吴哥王朝";
    expect(valid.has(`/human-history/knowledge/${slug}`)).toBe(true);
    expect(valid.has(`/human-history/knowledge-base/${slug}`)).toBe(false);
  });
});

describe("normalizeRoute", () => {
  it("encodes CJK figure and event slugs to match the catalog", () => {
    const encoded = `/human-history/figures/${encodeURIComponent("孔子")}`;
    expect(normalizeRoute("/human-history/figures/孔子")).toBe(encoded);
    expect(normalizeRoute(encoded)).toBe(encoded);
    expect(normalizeRoute("/human-history/events/洞窟壁画")).toBe(
      `/human-history/events/${encodeURIComponent("洞窟壁画")}`
    );
    expect(valid.has(normalizeRoute("/human-history/figures/孔子"))).toBe(true);
  });

  it("does not encode knowledge-base or history-knowledge CJK slugs", () => {
    const kb = "/life-science/knowledge-base/进化专题--眼睛的进化";
    const history = "/human-history/knowledge/近代--俄罗斯帝国";
    expect(normalizeRoute(kb)).toBe(kb);
    expect(normalizeRoute(history)).toBe(history);
    expect(normalizeRoute(`https://example.com${encodeURI(kb)}`)).toBe(kb);
    expect(normalizeRoute(encodeURI(history))).toBe(history);
    expect(valid.has(kb)).toBe(true);
    expect(valid.has(history)).toBe(true);
  });

  it("keeps encoded path delimiters and recognizes the canonical home URL", () => {
    expect(normalizeRoute("/read%2Fcosmos-story")).toBe("/read%2Fcosmos-story");
    expect(normalizeRoute("https://example.com")).toBe("/");
  });

  it("does not throw on a malformed percent in a figure slug", () => {
    expect(() => normalizeRoute("/human-history/figures/孔子%")).not.toThrow();
    expect(normalizeRoute("/human-history/figures/孔子%")).toBe(
      `/human-history/figures/${encodeURIComponent("孔子%")}`
    );
  });

  it("strips origin, query, hash, and a trailing slash", () => {
    expect(normalizeRoute("https://example.com/philosophy/thinkers/plato/?x=1#top")).toBe(
      "/philosophy/thinkers/plato"
    );
  });
});

describe("route integrity: cross-domain references", () => {
  it("every cross-domain ref resolves to a real route (both directions)", () => {
    const broken: string[] = [];
    for (const ref of CROSS_REFERENCES) {
      const fromRoute = ref.fromPath ?? `${DOMAIN_ROUTES[ref.fromDomain]}/${ref.fromId}`;
      const toRoute = ref.toPath ?? `${DOMAIN_ROUTES[ref.toDomain]}/${ref.toId}`;
      if (!valid.has(fromRoute)) broken.push(`[${ref.fromId}→${ref.toId}] from ${fromRoute}`);
      if (!valid.has(toRoute)) broken.push(`[${ref.fromId}→${ref.toId}] to ${toRoute}`);
    }
    expect(broken).toEqual([]);
  });
});

describe("route integrity: search index URLs", () => {
  it("keeps separate searchable destinations for registered history events and figures", async () => {
    const documents = await collectEntityDocuments();
    const history = documents.filter(
      (doc) => doc.section === "history" && (doc.type === "event" || doc.type === "figure")
    );
    // The title-index generator keeps one entity per URL.
    const urls = new Set(history.map((doc) => doc.url));
    const expected = [
      ...HISTORY_EVENT_CATALOG.map(
        ({ title }) => `/human-history/events/${encodeURIComponent(title)}`
      ),
      ...HISTORY_FIGURE_CATALOG.map(
        ({ name }) => `/human-history/figures/${encodeURIComponent(name)}`
      ),
    ];
    expect(urls.size).toBe(new Set(expected).size);
    expect(expected.filter((url) => !urls.has(url) || !valid.has(url))).toEqual([]);
  });

  it("every search result links to a real route", async () => {
    const { documents } = await getSearchIndex();
    // Sanity: the index actually built (guards against vacuous pass on import failure).
    expect(documents.length).toBeGreaterThan(1000);

    const broken = new Map<string, string>(); // route → example doc id
    for (const doc of documents) {
      const route = normalizeRoute(doc.url);
      if (!valid.has(route)) broken.set(route, doc.id);
    }
    expect([...broken.entries()].map(([r, id]) => `${r} (e.g. ${id})`)).toEqual([]);
  }, 60_000);
});

describe("section shell suppression", () => {
  // Every domain rendering its own DomainShell must suppress the portal nav/footer.
  // The law, arts and engineering launches each shipped without updating the
  // formerly hand-copied prefix lists, which produced duplicated navigation and
  // a portal header rendering dark-theme foreground tokens on a light page.
  it("covers every registered domain landing route", () => {
    const uncovered = Object.values(APP_URLS).filter(
      (url) => !SECTION_SHELL_PREFIXES.some((prefix) => url.startsWith(prefix))
    );
    expect(uncovered).toEqual([]);
  });

  it("does not swallow the portal itself", () => {
    for (const route of ["/", "/daily", "/search", "/read", "/curiosities"]) {
      expect(
        SECTION_SHELL_PREFIXES.some((prefix) => route.startsWith(prefix)),
        route
      ).toBe(false);
    }
  });
});
