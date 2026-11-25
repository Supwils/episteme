import { describe, it, expect } from "vitest";
import { resolveWikiLink } from "@/lib/wiki-link-index";
import { buildValidRoutes } from "@/scripts/valid-routes";
import {
  getAllTheorists,
  getAllExperiments,
  getAllPhenomena,
  getTheoristSlugs,
  getExperimentSlugs,
  getPhenomenonSlugs,
} from "../mdx";

describe("psychology data integrity", () => {
  const validRoutes = buildValidRoutes();
  describe.each([
    { kind: "theorist", getArticles: getAllTheorists, getSlugs: getTheoristSlugs },
    { kind: "experiment", getArticles: getAllExperiments, getSlugs: getExperimentSlugs },
    { kind: "phenomenon", getArticles: getAllPhenomena, getSlugs: getPhenomenonSlugs },
  ])("$kind related links", ({ getArticles, getSlugs }) => {
    it("resolves every related slug to a published route across subjects", () => {
      for (const article of getArticles()) {
        for (const related of article.related) {
          const url = resolveWikiLink(related, "psychology");
          expect(url && validRoutes.has(url), `${article.slug} → ${related}`).toBe(true);
        }
      }
    });

    it("no duplicate slugs", () => {
      const slugs = getSlugs();
      expect(new Set(slugs).size).toBe(slugs.length);
    });
  });
});
