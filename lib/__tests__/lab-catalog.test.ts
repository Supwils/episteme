import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { getMathConceptBySlug } from "@/subjects/mathematics/lib/concepts";
import { findLabs, LAB_GROUPS } from "../lab-catalog";
import { indexLabs } from "../search-index/lab-index";
import { ARTICLE_INTERACTIVES, articleInteractiveAnchor } from "../article-interactives";
import { DOMAIN_IDENTITIES } from "../domain-identity";
import { createKnowledgeSection } from "../knowledge-domain";
import { loadEngine } from "../search/engine";
import type { SearchIndexArtifact } from "../search/types";

function labPaths(groups: ReturnType<typeof findLabs>) {
  return groups.flatMap(({ labs }) => labs.map(({ href }) => href));
}

describe("interactive lab directory", () => {
  it("filters by the real subject and normalized terms from title, description, and aliases", () => {
    expect(labPaths(findLabs("mathematics", "ＣＤＦ 正态"))).toEqual([
      "/mathematics/distributions",
    ]);
    expect(labPaths(findLabs("universe-physics", "驻波"))).toContain(
      "/universe-physics/experiments?experiment=wave-visualizer"
    );
    expect(labPaths(findLabs("computer-science", "缓存 组相联"))).toEqual([
      "/computer-science/cache-locality-lab",
    ]);
    expect(findLabs("human-history", "矩阵")).toEqual([]);
  });

  it("uses unique public addresses that resolve to actual interactive pages", () => {
    const labs = LAB_GROUPS.flatMap((group) => group.labs);
    expect(new Set(labs.map(({ href }) => href)).size).toBe(labs.length);
    for (const { href } of labs) {
      const path = href.split(/[?#]/)[0]!;
      if (path === "/mathematics/concepts/probability") {
        expect(getMathConceptBySlug("probability")).toBeDefined();
        expect(href).toContain("#probability-sampling");
      } else if (!href.includes("#article-interactive-")) {
        expect(existsSync(join(process.cwd(), "app", path, "page.tsx")), href).toBe(true);
      }
    }
  });

  it("lists the ordinary public article interactives across all 22 domains", () => {
    expect(LAB_GROUPS.map(({ id }) => id)).toEqual(DOMAIN_IDENTITIES.map(({ id }) => id));
    for (const { id, domain, section, slug, title } of ARTICLE_INTERACTIVES) {
      const article = createKnowledgeSection(domain, section).getBySlug(slug);
      const path = `/${domain}/${section}/${slug}`;
      expect(article?.interactive, path).toBe(id);
      expect(existsSync(join(process.cwd(), "app", domain, section, "[slug]", "page.tsx"))).toBe(
        true
      );
      const matches = labPaths(findLabs(domain, title));
      expect(matches).toContain(`${path}#${articleInteractiveAnchor(id)}`);
    }
  });

  it("includes the newly discoverable tools while preserving the rich legacy experiment index entries", () => {
    const docs = indexLabs();
    expect(docs.find(({ url }) => url === "/psychology/signal-detection-lab")).toMatchObject({
      section: "psychology",
      type: "experiment",
      aliases: expect.stringContaining("ROC"),
    });
    expect(
      docs.find(({ url }) => url === "/economics/simulations?sim=nash-equilibrium")
    ).toMatchObject({
      section: "economics",
      type: "simulation",
    });
    expect(docs.every(({ section }) => section !== "physics" && section !== "history")).toBe(true);
  });

  it("finds every listed lab by its exact title in the shipped index with its catalog description", () => {
    const artifact = JSON.parse(
      readFileSync("public/search-index.json", "utf8")
    ) as SearchIndexArtifact;
    const engine = loadEngine(artifact);

    for (const { labs } of LAB_GROUPS) {
      for (const { title, href, description } of labs) {
        expect(engine.search(title, 1)[0], title).toMatchObject({
          url: href,
          preview: description,
        });
      }
    }
  });
});
