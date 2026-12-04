import { existsSync } from "node:fs";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import sitemap from "@/app/sitemap";
import { SITE_URL } from "@/lib/constants";
import { cosmologyDialogues } from "@/lib/cosmology-dialogues";
import { readParsedFile } from "@/lib/content-article";
import { getDomainContentDir } from "@/lib/content-paths";
import { createFrontier } from "@/lib/frontier";
import { collectArticleSources } from "@/lib/search/article-sources";
import { getSubjectNav } from "@/lib/subject-nav";
import { DOMAIN_IDENTITIES } from "@/lib/domain-identity";
import { LAB_GROUPS } from "@/lib/lab-catalog";
import { getSpeciesCatalog } from "@/lib/species-catalog";
import { getSectionConfig } from "@/lib/new-domains";
import { getThinkerSlugs } from "@/lib/mdx";
import { universePhysicsDialogues } from "@/lib/universe-physics-dialogues";
import { buildValidRoutes, normalizeRoute } from "@/scripts/valid-routes";
import * as lifeDialogues from "@/subjects/life-science/lib/dialogues";
import { getPhenomenonSlugs } from "@/subjects/psychology/lib/mdx/phenomena";

describe("sitemap emission", () => {
  it("excludes archived practice from site maps, navigation and generator inputs in every domain", () => {
    const practice = /^\/[^/]+\/practice(?:\/|$)/;
    expect(sitemap().some(({ url }) => practice.test(new URL(url).pathname))).toBe(false);
    expect([...buildValidRoutes()].some((url) => practice.test(url))).toBe(false);
    expect(collectArticleSources().some(({ section }) => section === "practice")).toBe(false);
    for (const { id } of DOMAIN_IDENTITIES) {
      expect(getSectionConfig(id, "practice")).toBeNull();
      expect(getSubjectNav(id)?.items.some(({ href }) => practice.test(href))).toBe(false);
    }
  });

  it("returns the App Router 404 for the former practice index and article", async () => {
    const [{ default: Index }, { default: Article }] = await Promise.all([
      import("@/app/mathematics/practice/page"),
      import("@/app/mathematics/practice/[slug]/page"),
    ]);
    const article = await Article({
      params: Promise.resolve({ slug: "stitch-a-one-way-inspection-route" }),
    });
    expect(() => renderToStaticMarkup(Index())).toThrow("NEXT_HTTP_ERROR_FALLBACK;404");
    expect(() => renderToStaticMarkup(article)).toThrow("NEXT_HTTP_ERROR_FALLBACK;404");
  });
  it("lists only registered routes, including the reading and mountain directories", () => {
    const routes = buildValidRoutes();
    expect(routes.has("/search")).toBe(true);
    const unknown = sitemap()
      .map(({ url }) => normalizeRoute(url))
      .filter((url) => !routes.has(url));
    expect(unknown).toEqual([]);
  });

  it("emits exploration routes and encoded CJK knowledge URLs", () => {
    const urls = new Set(sitemap().map((entry) => entry.url));
    for (const path of [
      "/curiosities",
      "/molecules",
      "/philosophy/tree",
      "/life-science/food-web",
      "/cosmology/stellar-evolution",
      "/mathematics/distributions",
      "/economics/knowledge-base",
      "/medicine/simulator",
      "/human-history/civilizations",
      "/life-science/knowledge-base/griffith-1928-transformation",
      `/mathematics/knowledge-base/${encodeURIComponent("代数--群论与对称")}`,
    ]) {
      expect(urls.has(`${SITE_URL}${path}`), path).toBe(true);
    }
    expect(urls.has(`${SITE_URL}/life-science/tree/bacteria`)).toBe(true);
    expect(urls.has(`${SITE_URL}/life-science/species/naked-mole-rat`)).toBe(true);
    expect(
      [...urls].some(
        (url) =>
          url.includes("/economics/knowledge-base/") &&
          url !== `${SITE_URL}/economics/knowledge-base`
      )
    ).toBe(true);
    const encodedHistoryKb = [...urls].filter(
      (url) => url.includes("/human-history/knowledge/") && url.includes("%")
    );
    expect(encodedHistoryKb.length).toBeGreaterThan(10);
  });

  it("omits the noindexed search page", () => {
    expect(sitemap().some(({ url }) => url === `${SITE_URL}/search`)).toBe(false);
  });

  it("lists each URL once and leaves out index paths that only redirect", () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(new Set(urls).size).toBe(urls.length);
    for (const redirecting of [
      "/random",
      "/universe-physics/universe",
      "/universe-physics/universe/handwritten",
      "/universe-physics/physics",
      "/human-history/events",
      "/human-history/eras",
      "/cosmology/universe",
    ]) {
      expect(urls).not.toContain(`${SITE_URL}${redirecting}`);
    }
  });

  it("lists every lab that has a page of its own", () => {
    const urls = new Set(sitemap().map((entry) => entry.url));
    const standalone = LAB_GROUPS.flatMap((group) => group.labs)
      .map((lab) => lab.href)
      .filter((href) => !/[?#]/.test(href));
    expect(standalone.length).toBeGreaterThan(30);
    expect(standalone.filter((href) => !urls.has(`${SITE_URL}${href}`))).toEqual([]);
    expect([...urls].filter((url) => /[?#]/.test(url))).toEqual([]);
  });

  it("lists the history event, figure and era detail pages", () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toContain(
      `${SITE_URL}/human-history/figures/${encodeURIComponent("亚伯拉罕·林肯")}`
    );
    expect(urls.filter((url) => url.includes("/human-history/events/")).length).toBeGreaterThan(50);
    expect(urls).toContain(`${SITE_URL}/human-history/eras/classical`);
  });

  it("publishes the last updated date for a frontier article", () => {
    const domain = "engineering";
    const slug = "low-carbon-cement-circularity";
    const base = `${SITE_URL}/${domain}/frontier`;
    const updated = createFrontier(domain).getArticleBySlug(slug)?.updated;
    const entries = sitemap();

    expect(updated).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(entries.find(({ url }) => url === `${base}/${slug}`)?.lastModified).toBe(updated);
    expect(entries.find(({ url }) => url === base)).not.toHaveProperty("lastModified");
  });

  it("emits editorial dates for published knowledge base articles", () => {
    const entries = sitemap();
    for (const [domain, file] of [
      ["universe-physics", "原子物理/compton-scattering-experiment.md"],
      ["cosmology", "多信使天文学/sn1987a-neutrinos-before-visible-light.md"],
      ["life-science", "spontaneous-generation.mdx"],
    ] as const) {
      const source = readParsedFile(join(getDomainContentDir(domain), "knowledge-base", file));
      const updated = source?.data.updated;
      const expected = updated instanceof Date ? updated.toISOString().slice(0, 10) : updated;
      expect(source?.data.status).toBe("published");
      expect(expected).toMatch(/^\d{4}-\d{2}-\d{2}$/);

      const slug = file.replace(/\.mdx?$/, "").replaceAll("/", "--");
      const url = `${SITE_URL}/${domain}/knowledge-base/${encodeURIComponent(slug)}`;
      expect(entries.find((entry) => entry.url === url)).toEqual({
        url,
        lastModified: expected,
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }
  });

  it("leaves the date absent for an undated knowledge base article", () => {
    const slug = encodeURIComponent("数学基础--证明的艺术");
    const url = `${SITE_URL}/mathematics/knowledge-base/${slug}`;
    expect(sitemap().find((entry) => entry.url === url)).toEqual({
      url,
      changeFrequency: "monthly",
      priority: 0.6,
    });
  });

  it("uses editorial dates only for marked published history knowledge articles", () => {
    const entries = sitemap();
    const historyDir = join(getDomainContentDir("human-history"), "knowledge-base");
    const published = readParsedFile(join(historyDir, "近代/美洲/海地革命.md"))?.data;
    const unmarked = readParsedFile(join(historyDir, "近代/概述.md"))?.data;
    const undated = readParsedFile(join(historyDir, "远古时期/大洋洲/波利尼西亚航海.md"))?.data;
    const historyEntry = (slug: string) =>
      entries.find(
        ({ url }) => url === `${SITE_URL}/human-history/knowledge/${encodeURIComponent(slug)}`
      );

    expect(published?.status).toBe("published");
    const updated = published?.updated;
    const expected = updated instanceof Date ? updated.toISOString().slice(0, 10) : updated;
    expect(expected).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(historyEntry("近代--美洲--海地革命")).toMatchObject({
      lastModified: expected,
      priority: 0.6,
      changeFrequency: "monthly",
    });
    expect(unmarked?.status).toBeUndefined();
    expect(unmarked?.updated).toBeInstanceOf(Date);
    expect(historyEntry("近代--概述")).toBeDefined();
    expect(historyEntry("近代--概述")).not.toHaveProperty("lastModified");
    expect(undated).toBeDefined();
    expect(undated?.updated).toBeUndefined();
    expect(historyEntry("远古时期--大洋洲--波利尼西亚航海")).toBeDefined();
    expect(historyEntry("远古时期--大洋洲--波利尼西亚航海")).not.toHaveProperty("lastModified");
  });

  it("uses published physics dialogue dates in slug order", () => {
    const base = `${SITE_URL}/universe-physics/dialogues/`;
    const entries = sitemap().filter(({ url }) => url.startsWith(base));
    const slugOrder = universePhysicsDialogues.getSlugs();
    expect(entries.map(({ url }) => url)).toEqual(slugOrder.map((slug) => `${base}${slug}`));

    const dir = join(getDomainContentDir("universe-physics"), "dialogues");
    for (const [i, slug] of slugOrder.entries()) {
      const data = readParsedFile(join(dir, `${slug}.mdx`))?.data;
      const updated = data?.updated;
      const date = updated instanceof Date ? updated.toISOString().slice(0, 10) : updated;
      expect(entries[i]).toMatchObject({ priority: 0.6, changeFrequency: "monthly" });
      if (
        data?.status === "published" &&
        typeof date === "string" &&
        /^\d{4}-\d{2}-\d{2}$/.test(date)
      ) {
        expect(entries[i]).toHaveProperty("lastModified", date);
      } else {
        expect(entries[i]).not.toHaveProperty("lastModified");
      }
    }
  });

  it("uses existing philosophy thinker dates while keeping the route order", () => {
    const base = `${SITE_URL}/philosophy/thinkers/`;
    const entries = sitemap().filter(({ url }) => url.startsWith(base));
    const slugs = getThinkerSlugs();
    const directory = join(getDomainContentDir("philosophy"), "thinkers");
    expect(entries.map(({ url }) => url)).toEqual(slugs.map((slug) => `${base}${slug}`));

    const socrates = entries.find(({ url }) => url === `${base}socrates`);
    expect(socrates).toMatchObject({
      lastModified: expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/),
      changeFrequency: "monthly",
      priority: 0.6,
    });
    for (const [index, slug] of slugs.entries()) {
      const data = readParsedFile(join(directory, `${slug}.mdx`))?.data;
      const updated = data?.updated;
      if (data?.status !== "published" || !updated) {
        expect(entries[index]).not.toHaveProperty("lastModified");
        continue;
      }
      expect(entries[index]?.lastModified).toBe(
        updated instanceof Date ? updated.toISOString().slice(0, 10) : updated
      );
    }
  });

  it("uses editorial dates across the remaining philosophy sections", () => {
    const entries = sitemap();
    for (const [section, slug] of [
      ["schools", "african-philosophy"],
      ["isms", "absolutism"],
      ["experiments", "austin-1962-how-to-do-things"],
      ["questions", "am-i-still-me-personal-identity"],
      ["concepts", "absurd"],
      ["dialogues", "apology"],
    ] as const) {
      const base = `${SITE_URL}/philosophy/${section}`;
      const source = readParsedFile(
        join(getDomainContentDir("philosophy"), section, `${slug}.mdx`)
      )?.data;
      const updated = source?.updated;
      const date = updated instanceof Date ? updated.toISOString().slice(0, 10) : updated;
      expect(source?.status).toBe("published");
      expect(date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(entries.find(({ url }) => url === `${base}/${slug}`)).toMatchObject({
        lastModified: date,
        changeFrequency: "monthly",
        priority: 0.6,
      });
      expect(entries.find(({ url }) => url === base)).not.toHaveProperty("lastModified");
    }
  });

  it("uses existing dates for the five mathematics article sections", () => {
    const entries = sitemap();
    for (const [section, slug] of [
      ["mathematicians", "abel"],
      ["theorems", "banach-fixed-point"],
      ["concepts", "absolute-versus-conditional"],
      ["dialogues", "bourbaki-poincare"],
      ["paradoxes", "banach-tarski"],
    ] as const) {
      const base = `${SITE_URL}/mathematics/${section}`;
      const source = readParsedFile(
        join(getDomainContentDir("mathematics"), section, `${slug}.mdx`)
      )?.data;
      const updated = source?.updated;
      const expected = updated instanceof Date ? updated.toISOString().slice(0, 10) : updated;
      expect(source?.status).toBe("published");
      expect(expected).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(entries.find(({ url }) => url === `${base}/${slug}`)).toMatchObject({
        lastModified: expected,
        changeFrequency: "monthly",
        priority: 0.6,
      });
      expect(entries.find(({ url }) => url === base)).not.toHaveProperty("lastModified");
    }
  });

  it("keeps the editorial dates of mathematics articles that also have named lab entries", () => {
    const entries = sitemap();
    for (const slug of ["number-line", "probability"]) {
      const source = readParsedFile(
        join(getDomainContentDir("mathematics"), "concepts", `${slug}.mdx`)
      )?.data;
      const updated = source?.updated;
      const expected = updated instanceof Date ? updated.toISOString().slice(0, 10) : updated;
      const matching = entries.filter(
        ({ url }) => url === `${SITE_URL}/mathematics/concepts/${slug}`
      );
      expect(expected).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(matching).toHaveLength(1);
      expect(matching[0]).toMatchObject({
        lastModified: expected,
        changeFrequency: "weekly",
        priority: 0.6,
      });
    }
    expect(
      entries.find(({ url }) => url === `${SITE_URL}/mathematics/concepts/matrix-transformer`)
    ).not.toHaveProperty("lastModified");
  });

  it("adds economics article dates from the existing published metadata", () => {
    const entries = sitemap();
    const base = `${SITE_URL}/economics`;
    for (const [section, slug] of [
      ["economists", "adam-smith"],
      ["theories", "african-development-economics"],
      ["concepts", "adverse-selection"],
      ["case-studies", "2008-financial-crisis"],
      ["schools", "austrian-school"],
      ["debates", "basic-income-vs-job-guarantee"],
      ["dialogues", "friedman-kaldor-monetarism"],
      ["knowledge-base", "behavioral-economics-daily"],
    ] as const) {
      const metadata = readParsedFile(
        join(getDomainContentDir("economics"), section, `${slug}.mdx`)
      )?.data;
      const updated = metadata?.updated;
      const expected = updated instanceof Date ? updated.toISOString().slice(0, 10) : updated;
      expect(metadata?.status).toBe("published");
      expect(expected).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(entries.find(({ url }) => url === `${base}/${section}/${slug}`)).toMatchObject({
        lastModified: expected,
      });
    }
    expect(
      entries.find(({ url }) => url === `${base}/knowledge-base/forex-basics`)
    ).not.toHaveProperty("lastModified");
  });

  it("adds psychology article dates outside the existing phenomena section", () => {
    const entries = sitemap();
    for (const [section, slug] of [
      ["theorists", "aaron-beck"],
      ["experiments", "arkes-blumer-1985"],
      ["schools", "behaviorism"],
      ["disorders", "addiction"],
      ["debates", "adhd-diagnosis-debate"],
      ["dialogues", "bowlby-psychoanalysis"],
      ["knowledge-base", "attachment-theory"],
    ] as const) {
      const metadata = readParsedFile(
        join(getDomainContentDir("psychology"), section, `${slug}.mdx`)
      )?.data;
      const updated = metadata?.updated;
      const expected = updated instanceof Date ? updated.toISOString().slice(0, 10) : updated;
      expect(metadata?.status).toBe("published");
      expect(expected).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(
        entries.find(({ url }) => url === `${SITE_URL}/psychology/${section}/${slug}`)
      ).toMatchObject({ lastModified: expected });
    }
  });

  it("uses editorial dates for life science prose attached to registry details", () => {
    const entries = sitemap();
    for (const [section, slug] of [
      ["species", "axolotl"],
      ["scientists", "crick"],
    ] as const) {
      const metadata = readParsedFile(
        join(getDomainContentDir("life-science"), section, `${slug}.mdx`)
      )?.data;
      const updated = metadata?.updated;
      const expected = updated instanceof Date ? updated.toISOString().slice(0, 10) : updated;
      expect(metadata?.status).toBe("published");
      expect(expected).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(
        entries.find(({ url }) => url === `${SITE_URL}/life-science/${section}/${slug}`)
      ).toMatchObject({ lastModified: expected });
    }
    // A registry-only species (no prose file) carries no editorial date. Picked
    // from the catalog so the check survives the next species feature.
    const registryOnly = getSpeciesCatalog().find(
      ({ slug }) => !existsSync(join(getDomainContentDir("life-science"), "species", `${slug}.mdx`))
    );
    expect(registryOnly).toBeDefined();
    expect(
      entries.find(({ url }) => url === `${SITE_URL}/life-science/species/${registryOnly!.slug}`)
    ).not.toHaveProperty("lastModified");
  });

  it("retains the cosmology dialogue entries without synthesizing dates", () => {
    const base = `${SITE_URL}/cosmology/dialogues/`;
    expect(sitemap().filter(({ url }) => url.startsWith(base))).toEqual(
      cosmologyDialogues.getSlugs().map((slug) => ({
        url: `${base}${slug}`,
        priority: 0.6,
        changeFrequency: "monthly",
      }))
    );
  });

  it("emits published psychology phenomenon update dates in existing slug order", () => {
    const base = `${SITE_URL}/psychology/phenomena/`;
    const entries = sitemap().filter(({ url }) => url.startsWith(base));
    const slugOrder = getPhenomenonSlugs();
    expect(entries.map(({ url }) => url)).toEqual(slugOrder.map((slug) => `${base}${slug}`));

    const slug = "anchoring-bias";
    const path = join(getDomainContentDir("psychology"), "phenomena", `${slug}.mdx`);
    const frontmatter = readParsedFile(path)?.data;
    const updated = frontmatter?.updated;
    const expected = updated instanceof Date ? updated.toISOString().slice(0, 10) : updated;
    expect(frontmatter?.status).toBe("published");
    expect(expected).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(entries.find(({ url }) => url === `${base}${slug}`)).toMatchObject({
      lastModified: expected,
      priority: 0.6,
      changeFrequency: "monthly",
    });
  });

  it("emits published life-science dialogue dates in existing slug order", () => {
    const base = `${SITE_URL}/life-science/dialogues/`;
    const entries = sitemap().filter(({ url }) => url.startsWith(base));
    const slugs = lifeDialogues.getDialogueSlugs();
    expect(entries.map(({ url }) => url)).toEqual(slugs.map((slug) => `${base}${slug}`));

    const dir = join(getDomainContentDir("life-science"), "dialogues");
    for (const [i, slug] of slugs.entries()) {
      const data = readParsedFile(join(dir, `${slug}.mdx`))?.data;
      const updated = data?.updated;
      const date = updated instanceof Date ? updated.toISOString().slice(0, 10) : updated;
      expect(entries[i]).toMatchObject({ priority: 0.6, changeFrequency: "monthly" });
      if (
        data?.status === "published" &&
        typeof date === "string" &&
        /^\d{4}-\d{2}-\d{2}$/.test(date)
      ) {
        expect(entries[i]).toHaveProperty("lastModified", date);
      } else {
        expect(entries[i]).not.toHaveProperty("lastModified");
      }
    }
  });

  it("retains a life-science dialogue URL without inventing a date", () => {
    const slug = "darwin-lyell";
    const url = `${SITE_URL}/life-science/dialogues/${slug}`;
    const lookup = lifeDialogues.getDialogueBySlug;
    const original = lookup(slug)!;
    const undated = vi
      .spyOn(lifeDialogues, "getDialogueBySlug")
      .mockImplementation((value) =>
        value === slug ? { ...original, updated: undefined } : lookup(value)
      );
    try {
      expect(sitemap().find((entry) => entry.url === url)).toEqual({
        url,
        priority: 0.6,
        changeFrequency: "monthly",
      });
    } finally {
      undated.mockRestore();
    }
  });
});
