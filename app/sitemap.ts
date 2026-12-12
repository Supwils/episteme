import type { MetadataRoute } from "next";
import { getQuestionBySlug, getQuestionSlugs, getThinkerBySlug, getThinkerSlugs } from "@/lib/mdx";
import { getSchoolBySlug, getSchoolSlugs } from "@/lib/schools";
import { getIsmBySlug, getIsmSlugs } from "@/lib/isms";
import { getExperimentBySlug, getExperimentSlugs } from "@/lib/experiments";
import {
  getConceptBySlug as getPhiloConceptBySlug,
  getConceptSlugs as getPhiloConceptSlugs,
} from "@/lib/concepts";
import {
  getDialogueBySlug as getPhiloDialogueBySlug,
  getDialogueSlugs as getPhiloDialogueSlugs,
} from "@/lib/dialogues";
import { getMathParadoxBySlug, getMathParadoxSlugs } from "@/subjects/mathematics/lib/paradoxes";
import {
  getDialogueBySlug as getLifeDialogueBySlug,
  getDialogueSlugs as getLifeDialogueSlugs,
} from "@/subjects/life-science/lib/dialogues";
import { getAllScientists } from "@/subjects/life-science/lib/scientists";
import { getSpeciesCatalog } from "@/lib/species-catalog";
import { getScientistArticle } from "@/subjects/life-science/lib/scientist-article";
import { getAllExtinctions } from "@/subjects/life-science/lib/extinctions";
import { getAllTimelineEvents } from "@/subjects/life-science/lib/timeline-events";
import { getAllDomains as getLifeTreeDomains } from "@/subjects/life-science/lib/tree-data";
import { getAllArticles } from "@/lib/knowledge-base";
import type { KnowledgeBase } from "@/lib/generic-kb";
import { universePhysicsKB } from "@/lib/universe-physics-kb";
import { cosmologyKB } from "@/lib/cosmology-kb";
import { mathematicsKB } from "@/lib/mathematics-kb";
import { lifeScienceKB } from "@/lib/life-science-kb";
import { universePhysicsDialogues } from "@/lib/universe-physics-dialogues";
import { cosmologyDialogues } from "@/lib/cosmology-dialogues";
import { SITE_URL } from "@/lib/constants";
import {
  CUISINES,
  CUISINE_ROOT,
  DISHES,
  REGIONS,
  cuisineHref,
  dishHref,
  regionHref,
} from "@/lib/world-cuisine";
import { cuisineGuides } from "@/lib/world-cuisine-guides";
import { articleDateOnly } from "@/lib/content-utils";
import { summitRouteDomains } from "@/lib/summit-catalog";
import {
  getMathematicianBySlug,
  getMathematicianSlugs,
} from "@/subjects/mathematics/lib/mathematicians";
import { getTheoremBySlug, getTheoremSlugs } from "@/subjects/mathematics/lib/theorems";
import { getMathConceptBySlug, getMathConceptSlugs } from "@/subjects/mathematics/lib/concepts";
import { getMathDialogueBySlug, getMathDialogueSlugs } from "@/subjects/mathematics/lib/dialogues";
import {
  getEconomistBySlug,
  getEconomistSlugs,
  getTheoryBySlug as getEconTheoryBySlug,
  getTheorySlugs as getEconTheorySlugs,
  getConceptBySlug as getEconConceptBySlug,
  getConceptSlugs as getEconConceptSlugs,
  getCaseStudyBySlug,
  getCaseStudySlugs,
  getSchoolBySlug as getEconSchoolBySlug,
  getSchoolSlugs as getEconSchoolSlugs,
  getDebateBySlug as getEconDebateBySlug,
  getDebateSlugs as getEconDebateSlugs,
  getDialogueBySlug as getEconDialogueBySlug,
  getDialogueSlugs as getEconDialogueSlugs,
  getKnowledgeBaseBySlug as getEconKnowledgeBaseBySlug,
  getKnowledgeBaseSlugs as getEconKnowledgeBaseSlugs,
} from "@/subjects/economics/lib/mdx";
import {
  getTheoristBySlug,
  getTheoristSlugs,
  getExperimentBySlug as getPsyExperimentBySlug,
  getExperimentSlugs as getPsyExperimentSlugs,
  getSchoolBySlug as getPsySchoolBySlug,
  getSchoolSlugs as getPsySchoolSlugs,
  getDisorderBySlug,
  getDisorderSlugs,
  getDebateBySlug as getPsyDebateBySlug,
  getDebateSlugs as getPsyDebateSlugs,
  getDialogueBySlug as getPsyDialogueBySlug,
  getDialogueSlugs as getPsyDialogueSlugs,
  getKnowledgeBaseBySlug as getPsyKnowledgeBaseBySlug,
  getKnowledgeBaseSlugs as getPsyKnowledgeBaseSlugs,
} from "@/subjects/psychology/lib/mdx";
import {
  getPhenomenonBySlug,
  getPhenomenonSlugs,
  publishedPhenomenonLastModified,
} from "@/subjects/psychology/lib/mdx/phenomena";
import { createKnowledgeSection } from "@/lib/knowledge-domain";
import { createFrontier, FRONTIER_DOMAINS } from "@/lib/frontier";
import { EXTENSION_DOMAINS, KNOWLEDGE_DOMAINS } from "@/lib/new-domains";
import { VISUAL_READING_PATH } from "@/lib/visual-reading-path";
import { READING_PATHS } from "@/lib/reading-paths";
import { CURATED_KNOWLEDGE_CONFLUENCES } from "@/subjects/knowledge-graph/data/curated-confluences";
import {
  HISTORY_EVENT_CATALOG,
  HISTORY_FIGURE_CATALOG,
} from "@/subjects/history/lib/history-catalog";
import { ERAS } from "@/subjects/history/lib/eras";
import { SCHOLARLY_TITLES } from "@/content/human-history/data/scholarly-titles.js";
import { scholarlyReadingUrl } from "@/subjects/history/lib/scholarly-reading-url";
import { LAB_GROUPS } from "@/lib/lab-catalog";

// Index paths that only redirect (/random, /universe-physics/universe,
// /human-history/events …) are left out: crawlers report them as "page with
// redirect", and their targets are listed in their own right.
const STATIC_ROUTES: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  // Daily
  { path: "/daily", priority: 0.8 },
  // Reading paths
  { path: "/read", priority: 0.7 },
  { path: "/labs", priority: 0.7 },
  { path: VISUAL_READING_PATH, priority: 0.7 },
  // Curiosities
  { path: "/curiosities", priority: 0.7 },
  // Molecule gallery
  { path: "/molecules", priority: 0.7 },
  { path: CUISINE_ROOT, priority: 0.7 },
  { path: `${CUISINE_ROOT}/guides`, priority: 0.6 },
  ...REGIONS.map(({ slug }) => ({ path: regionHref(slug), priority: 0.6 })),
  ...CUISINES.map(({ slug }) => ({ path: cuisineHref(slug), priority: 0.6 })),
  ...DISHES.map(({ slug }) => ({ path: dishHref(slug), priority: 0.5 })),
  // Universe Physics
  { path: "/universe-physics", priority: 0.8 },
  { path: "/universe-physics/universe/observable", priority: 0.6 },
  { path: "/universe-physics/universe/laniakea", priority: 0.6 },
  { path: "/universe-physics/universe/local-group", priority: 0.6 },
  { path: "/universe-physics/universe/milky-way", priority: 0.6 },
  { path: "/universe-physics/universe/solar-system", priority: 0.6 },
  { path: "/universe-physics/universe/stellar-neighborhood", priority: 0.6 },
  { path: "/universe-physics/universe/earth", priority: 0.6 },
  { path: "/universe-physics/universe/cosmic-web", priority: 0.6 },
  { path: "/universe-physics/universe/handwritten/observable", priority: 0.5 },
  { path: "/universe-physics/universe/handwritten/laniakea", priority: 0.5 },
  { path: "/universe-physics/universe/handwritten/local-group", priority: 0.5 },
  { path: "/universe-physics/universe/handwritten/milky-way", priority: 0.5 },
  { path: "/universe-physics/universe/handwritten/solar-system", priority: 0.5 },
  { path: "/universe-physics/universe/handwritten/stellar-neighborhood", priority: 0.5 },
  { path: "/universe-physics/universe/handwritten/earth", priority: 0.5 },
  { path: "/universe-physics/universe/handwritten/cosmic-web", priority: 0.5 },
  { path: "/universe-physics/physics/classical-mechanics", priority: 0.6 },
  { path: "/universe-physics/physics/thermodynamics", priority: 0.6 },
  { path: "/universe-physics/physics/electromagnetism", priority: 0.6 },
  { path: "/universe-physics/physics/relativity", priority: 0.6 },
  { path: "/universe-physics/physics/quantum-mechanics", priority: 0.6 },
  { path: "/universe-physics/physics/atomic-molecular", priority: 0.6 },
  { path: "/universe-physics/physics/nuclear-particle", priority: 0.6 },
  { path: "/universe-physics/physics/standard-model", priority: 0.6 },
  { path: "/universe-physics/physics/frontier", priority: 0.6 },
  { path: "/universe-physics/experiments", priority: 0.7 },
  { path: "/universe-physics/knowledge-base", priority: 0.7 },
  { path: "/universe-physics/dialogues", priority: 0.7 },
  // Human History
  { path: "/human-history", priority: 0.8 },
  { path: "/human-history/timeline", priority: 0.7 },
  { path: "/human-history/atlas", priority: 0.7 },
  { path: "/human-history/reading/atlas", priority: 0.6 },
  ...["civilizations", "lessons", "scholarly", "timeline"].map((section) => ({
    path: `/human-history/reading/${section}`,
    priority: 0.6,
  })),
  ...Array.from(SCHOLARLY_TITLES, (title) => ({ path: scholarlyReadingUrl(title), priority: 0.6 })),
  { path: "/human-history/graph", priority: 0.7 },
  { path: "/human-history/reading/graph", priority: 0.6 },
  { path: "/human-history/figures", priority: 0.7 },
  { path: "/human-history/civilizations", priority: 0.7 },
  { path: "/human-history/map", priority: 0.7 },
  { path: "/human-history/reading/map", priority: 0.6 },
  { path: "/human-history/scholarly", priority: 0.7 },
  { path: "/human-history/lessons", priority: 0.7 },
  { path: "/human-history/simulations", priority: 0.7 },
  { path: "/human-history/knowledge", priority: 0.7 },
  // Philosophy
  { path: "/philosophy", priority: 0.8 },
  { path: "/philosophy/thinkers", priority: 0.7 },
  { path: "/philosophy/schools", priority: 0.7 },
  { path: "/philosophy/isms", priority: 0.7 },
  { path: "/philosophy/concepts", priority: 0.7 },
  { path: "/philosophy/concepts/map", priority: 0.6 },
  { path: "/philosophy/concepts/quiz", priority: 0.6 },
  { path: "/philosophy/concepts/dialectic-triangle", priority: 0.6 },
  { path: "/philosophy/concepts/ethics-spectrum", priority: 0.6 },
  { path: "/philosophy/concepts/virtue-radar", priority: 0.6 },
  { path: "/philosophy/dialogues", priority: 0.7 },
  { path: "/philosophy/experiments", priority: 0.7 },
  { path: "/philosophy/questions", priority: 0.7 },
  { path: "/philosophy/timeline", priority: 0.7 },
  { path: "/philosophy/tree", priority: 0.7 },
  // Life Science
  { path: "/life-science", priority: 0.8 },
  { path: "/life-science/tree", priority: 0.7 },
  { path: "/life-science/species", priority: 0.7 },
  { path: "/life-science/scientists", priority: 0.7 },
  { path: "/life-science/extinctions", priority: 0.7 },
  { path: "/life-science/timeline", priority: 0.7 },
  { path: "/life-science/food-web", priority: 0.7 },
  { path: "/life-science/knowledge-base", priority: 0.7 },
  { path: "/life-science/dialogues", priority: 0.7 },
  // Mathematics
  { path: "/mathematics", priority: 0.8 },
  { path: "/mathematics/mathematicians", priority: 0.7 },
  { path: "/mathematics/theorems", priority: 0.7 },
  { path: "/mathematics/concepts", priority: 0.7 },
  { path: "/mathematics/concepts/probability", priority: 0.6 },
  { path: "/mathematics/concepts/matrix-transformer", priority: 0.6 },
  { path: "/mathematics/concepts/number-line", priority: 0.6 },
  { path: "/mathematics/distributions", priority: 0.7 },
  { path: "/mathematics/paradoxes", priority: 0.7 },
  { path: "/mathematics/dialogues", priority: 0.7 },
  { path: "/mathematics/knowledge-base", priority: 0.7 },
  { path: "/mathematics/timeline", priority: 0.7 },
  // Interactive medicine teaching labs
  { path: "/medicine/adolescent-service-lab", priority: 0.7 },
  { path: "/medicine/mental-health-access", priority: 0.7 },
  { path: "/medicine/priority-setting", priority: 0.7 },
  { path: "/medicine/simulator", priority: 0.7 },
  // Knowledge Graph
  { path: "/knowledge-graph", priority: 0.7 },
  { path: "/knowledge-summit", priority: 0.7 },
  ...summitRouteDomains().map((domain) => ({ path: `/knowledge-summit/${domain}`, priority: 0.5 })),
  // Cosmology
  { path: "/cosmology", priority: 0.8 },
  { path: "/cosmology/universe/observable", priority: 0.6 },
  { path: "/cosmology/universe/cosmic-web", priority: 0.6 },
  { path: "/cosmology/universe/laniakea", priority: 0.6 },
  { path: "/cosmology/universe/local-group", priority: 0.6 },
  { path: "/cosmology/universe/milky-way", priority: 0.6 },
  { path: "/cosmology/universe/stellar-neighborhood", priority: 0.6 },
  { path: "/cosmology/universe/solar-system", priority: 0.6 },
  { path: "/cosmology/universe/earth", priority: 0.6 },
  { path: "/cosmology/timeline", priority: 0.7 },
  { path: "/cosmology/stellar-evolution", priority: 0.7 },
  { path: "/cosmology/distance-ladder", priority: 0.7 },
  { path: "/cosmology/knowledge-base", priority: 0.7 },
  { path: "/cosmology/dialogues", priority: 0.7 },
  // Economics
  { path: "/economics", priority: 0.8 },
  { path: "/economics/economists", priority: 0.7 },
  { path: "/economics/theories", priority: 0.7 },
  { path: "/economics/concepts", priority: 0.7 },
  { path: "/economics/case-studies", priority: 0.7 },
  { path: "/economics/schools", priority: 0.7 },
  { path: "/economics/debates", priority: 0.7 },
  { path: "/economics/dialogues", priority: 0.7 },
  { path: "/economics/knowledge-base", priority: 0.7 },
  { path: "/economics/simulations", priority: 0.7 },
  // Psychology
  { path: "/psychology", priority: 0.8 },
  { path: "/psychology/theorists", priority: 0.7 },
  { path: "/psychology/experiments", priority: 0.7 },
  { path: "/psychology/phenomena", priority: 0.7 },
  { path: "/psychology/schools", priority: 0.7 },
  { path: "/psychology/disorders", priority: 0.7 },
  { path: "/psychology/debates", priority: 0.7 },
  { path: "/psychology/dialogues", priority: 0.7 },
  { path: "/psychology/knowledge-base", priority: 0.7 },
];

/** Only real dates go out: a `lastModified` of "now" on every URL at every
 *  build tells crawlers nothing and devalues the field for the pages that do
 *  carry a frontmatter `updated`. */
function articleLastModified(updated?: string): { lastModified?: string } {
  const lastModified = articleDateOnly(updated);
  return lastModified ? { lastModified } : {};
}

function knowledgeBaseEntries(domain: string, kb: KnowledgeBase): MetadataRoute.Sitemap {
  // Nested KB slugs are one `--`-joined segment, sometimes with CJK characters.
  return kb.getAllArticles().map(({ slug, updated }) => ({
    url: `${SITE_URL}/${domain}/knowledge-base/${encodeURIComponent(slug)}`,
    ...articleLastModified(updated),
    changeFrequency: "monthly",
    priority: 0.6,
  }));
}

function publishedArticleEntries(
  path: string,
  slugs: readonly string[],
  getArticle: (slug: string) => { status?: string; updated?: string } | null,
  formatSlug = (slug: string) => slug
): MetadataRoute.Sitemap {
  return slugs.map((slug) => {
    const article = getArticle(slug);
    return {
      url: `${SITE_URL}${path}/${formatSlug(slug)}`,
      ...articleLastModified(article?.status === "published" ? article.updated : undefined),
      changeFrequency: "monthly",
      priority: 0.6,
    };
  });
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "weekly" as const,
    priority,
  }));

  const thinkerEntries = publishedArticleEntries(
    "/philosophy/thinkers",
    getThinkerSlugs(),
    getThinkerBySlug
  );
  const schoolEntries = publishedArticleEntries(
    "/philosophy/schools",
    getSchoolSlugs(),
    getSchoolBySlug
  );
  const ismEntries = publishedArticleEntries("/philosophy/isms", getIsmSlugs(), getIsmBySlug);
  const experimentEntries = publishedArticleEntries(
    "/philosophy/experiments",
    getExperimentSlugs(),
    getExperimentBySlug
  );
  const questionEntries = publishedArticleEntries(
    "/philosophy/questions",
    getQuestionSlugs(),
    getQuestionBySlug
  );
  const philoConceptEntries = publishedArticleEntries(
    "/philosophy/concepts",
    getPhiloConceptSlugs(),
    getPhiloConceptBySlug
  );
  const philoDialogueEntries = publishedArticleEntries(
    "/philosophy/dialogues",
    getPhiloDialogueSlugs(),
    getPhiloDialogueBySlug
  );

  // Event and figure slugs are their Chinese titles and names.
  const historyDetailEntries: MetadataRoute.Sitemap = [
    ...HISTORY_EVENT_CATALOG.map(
      (event) => `/human-history/events/${encodeURIComponent(event.title)}`
    ),
    ...HISTORY_FIGURE_CATALOG.map(
      (figure) => `/human-history/figures/${encodeURIComponent(figure.name)}`
    ),
    ...ERAS.map((era) => `/human-history/eras/${era.id}`),
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const knowledgeEntries: MetadataRoute.Sitemap = getAllArticles().map((article) => ({
    url: `${SITE_URL}/human-history/knowledge/${encodeURIComponent(article.slug)}`,
    ...articleLastModified(article.updated),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const physicsKbEntries = knowledgeBaseEntries("universe-physics", universePhysicsKB);
  const cosmologyKbEntries = knowledgeBaseEntries("cosmology", cosmologyKB);

  // Dialogue slugs are ASCII filenames (tesla-edison, hubble-lemaitre).
  const physicsDialogueDates = new Map(
    universePhysicsDialogues.getAll().map(({ slug, updated }) => [slug, updated])
  );
  const physicsDialogueEntries: MetadataRoute.Sitemap = universePhysicsDialogues
    .getSlugs()
    .map((slug) => ({
      url: `${SITE_URL}/universe-physics/dialogues/${slug}`,
      ...articleLastModified(physicsDialogueDates.get(slug)),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

  const cosmologyDialogueEntries: MetadataRoute.Sitemap = cosmologyDialogues
    .getSlugs()
    .map((slug) => ({
      url: `${SITE_URL}/cosmology/dialogues/${slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

  const mathematicianEntries = publishedArticleEntries(
    "/mathematics/mathematicians",
    getMathematicianSlugs(),
    getMathematicianBySlug
  );
  const theoremEntries = publishedArticleEntries(
    "/mathematics/theorems",
    getTheoremSlugs(),
    getTheoremBySlug
  );
  const mathConceptEntries = publishedArticleEntries(
    "/mathematics/concepts",
    getMathConceptSlugs(),
    getMathConceptBySlug
  );
  const mathDialogueEntries = publishedArticleEntries(
    "/mathematics/dialogues",
    getMathDialogueSlugs(),
    getMathDialogueBySlug
  );
  const mathParadoxEntries = publishedArticleEntries(
    "/mathematics/paradoxes",
    getMathParadoxSlugs(),
    getMathParadoxBySlug
  );

  const mathKnowledgeBaseEntries = knowledgeBaseEntries("mathematics", mathematicsKB);
  const lifeScienceKbEntries = knowledgeBaseEntries("life-science", lifeScienceKB);

  const lifeDialogueEntries: MetadataRoute.Sitemap = getLifeDialogueSlugs().map((slug) => ({
    url: `${SITE_URL}/life-science/dialogues/${slug}`,
    ...articleLastModified(getLifeDialogueBySlug(slug)?.updated),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const lifeSpeciesEntries: MetadataRoute.Sitemap = getSpeciesCatalog().map(
    ({ slug, updated }) => ({
      url: `${SITE_URL}/life-science/species/${slug}`,
      ...articleLastModified(updated),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })
  );

  const lifeScientistEntries: MetadataRoute.Sitemap = getAllScientists().map((s) => ({
    url: `${SITE_URL}/life-science/scientists/${s.id}`,
    ...articleLastModified(getScientistArticle(s.id)?.updated),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const lifeExtinctionEntries: MetadataRoute.Sitemap = getAllExtinctions().map((e) => ({
    url: `${SITE_URL}/life-science/extinctions/${e.id}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const lifeTimelineEntries: MetadataRoute.Sitemap = getAllTimelineEvents().map((e) => ({
    url: `${SITE_URL}/life-science/timeline/${e.id}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const lifeTreeDomainEntries: MetadataRoute.Sitemap = getLifeTreeDomains().map((d) => ({
    url: `${SITE_URL}/life-science/tree/${d.id}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // ── Economics dynamic entries ───────────────────────────────────────

  const economistEntries = publishedArticleEntries(
    "/economics/economists",
    getEconomistSlugs(),
    getEconomistBySlug
  );

  const econTheoryEntries = publishedArticleEntries(
    "/economics/theories",
    getEconTheorySlugs(),
    getEconTheoryBySlug
  );

  const econConceptEntries = publishedArticleEntries(
    "/economics/concepts",
    getEconConceptSlugs(),
    getEconConceptBySlug
  );

  const caseStudyEntries = publishedArticleEntries(
    "/economics/case-studies",
    getCaseStudySlugs(),
    getCaseStudyBySlug
  );

  const econSchoolEntries = publishedArticleEntries(
    "/economics/schools",
    getEconSchoolSlugs(),
    getEconSchoolBySlug
  );

  const econDebateEntries = publishedArticleEntries(
    "/economics/debates",
    getEconDebateSlugs(),
    getEconDebateBySlug
  );

  const econDialogueEntries = publishedArticleEntries(
    "/economics/dialogues",
    getEconDialogueSlugs(),
    getEconDialogueBySlug
  );

  const econKnowledgeBaseEntries = publishedArticleEntries(
    "/economics/knowledge-base",
    getEconKnowledgeBaseSlugs(),
    getEconKnowledgeBaseBySlug,
    encodeURIComponent
  );

  // ── Psychology dynamic entries ──────────────────────────────────────

  const theoristEntries = publishedArticleEntries(
    "/psychology/theorists",
    getTheoristSlugs(),
    getTheoristBySlug
  );

  const psyExperimentEntries = publishedArticleEntries(
    "/psychology/experiments",
    getPsyExperimentSlugs(),
    getPsyExperimentBySlug
  );

  const phenomenonEntries: MetadataRoute.Sitemap = getPhenomenonSlugs().map((slug) => ({
    url: `${SITE_URL}/psychology/phenomena/${slug}`,
    ...articleLastModified(publishedPhenomenonLastModified(getPhenomenonBySlug(slug))),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const psySchoolEntries = publishedArticleEntries(
    "/psychology/schools",
    getPsySchoolSlugs(),
    getPsySchoolBySlug
  );

  const disorderEntries = publishedArticleEntries(
    "/psychology/disorders",
    getDisorderSlugs(),
    getDisorderBySlug
  );

  const psyDebateEntries = publishedArticleEntries(
    "/psychology/debates",
    getPsyDebateSlugs(),
    getPsyDebateBySlug
  );

  const psyDialogueEntries = publishedArticleEntries(
    "/psychology/dialogues",
    getPsyDialogueSlugs(),
    getPsyDialogueBySlug
  );

  const psyKnowledgeBaseEntries = publishedArticleEntries(
    "/psychology/knowledge-base",
    getPsyKnowledgeBaseSlugs(),
    getPsyKnowledgeBaseBySlug,
    encodeURIComponent
  );

  const newDomainEntries: MetadataRoute.Sitemap = [];
  for (const config of Object.values(KNOWLEDGE_DOMAINS)) {
    newDomainEntries.push({
      url: `${SITE_URL}/${config.domain}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    });
    for (const section of config.sections) {
      newDomainEntries.push({
        url: `${SITE_URL}/${config.domain}/${section.key}`,
        changeFrequency: "weekly" as const,
        priority: 0.7,
      });
      for (const item of createKnowledgeSection(config.domain, section.key).getAll()) {
        newDomainEntries.push({
          url: `${SITE_URL}/${config.domain}/${section.key}/${encodeURIComponent(item.slug)}`,
          ...articleLastModified(item.updated),
          changeFrequency: "monthly" as const,
          priority: 0.6,
        });
      }
    }
  }

  // Labs with a page of their own. Entries that open a tab or a section of
  // another page (`?sim=`, `#anchor`) are covered by that page's listing.
  const standaloneLabEntries: MetadataRoute.Sitemap = LAB_GROUPS.flatMap((group) =>
    group.labs
      .filter((lab) => !/[?#]/.test(lab.href))
      .map((lab) => ({
        url: `${SITE_URL}${lab.href}`,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      }))
  );

  const extensionEntries: MetadataRoute.Sitemap = [];
  for (const config of Object.values(EXTENSION_DOMAINS)) {
    for (const section of config.sections) {
      extensionEntries.push({
        url: `${SITE_URL}/${config.domain}/${section.key}`,
        changeFrequency: "weekly" as const,
        priority: 0.7,
      });
      for (const item of createKnowledgeSection(config.domain, section.key).getAll()) {
        extensionEntries.push({
          url: `${SITE_URL}/${config.domain}/${section.key}/${encodeURIComponent(item.slug)}`,
          ...articleLastModified(item.updated),
          changeFrequency: "monthly" as const,
          priority: 0.6,
        });
      }
    }
  }

  const frontierEntries: MetadataRoute.Sitemap = [];
  for (const domain of FRONTIER_DOMAINS) {
    frontierEntries.push({
      url: `${SITE_URL}/${domain}/frontier`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    });
    for (const { slug, updated } of createFrontier(domain).getAllArticles()) {
      frontierEntries.push({
        url: `${SITE_URL}/${domain}/frontier/${encodeURIComponent(slug)}`,
        ...articleLastModified(updated),
        changeFrequency: "monthly" as const,
        priority: 0.6,
      });
    }
  }

  const readingPathEntries: MetadataRoute.Sitemap = READING_PATHS.map((p) => ({
    url: `${SITE_URL}/read/${p.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const knowledgeConfluenceEntries: MetadataRoute.Sitemap = CURATED_KNOWLEDGE_CONFLUENCES.map(
    (confluence) => ({
      url: `${SITE_URL}/knowledge-confluence/${confluence.id}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })
  );

  const entries: MetadataRoute.Sitemap = [
    ...staticEntries,
    ...publishedArticleEntries(`${CUISINE_ROOT}/guides`, cuisineGuides.getSlugs(), (slug) => {
      const item = cuisineGuides.getBySlug(slug);
      return item && { status: "published" as const, updated: item.updated };
    }),
    ...readingPathEntries,
    ...knowledgeConfluenceEntries,
    ...newDomainEntries,
    ...extensionEntries,
    ...frontierEntries,
    ...thinkerEntries,
    ...schoolEntries,
    ...ismEntries,
    ...experimentEntries,
    ...questionEntries,
    ...philoConceptEntries,
    ...philoDialogueEntries,
    ...knowledgeEntries,
    ...physicsKbEntries,
    ...cosmologyKbEntries,
    ...physicsDialogueEntries,
    ...cosmologyDialogueEntries,
    ...mathematicianEntries,
    ...theoremEntries,
    ...mathConceptEntries,
    ...mathParadoxEntries,
    ...mathDialogueEntries,
    ...mathKnowledgeBaseEntries,
    ...lifeScienceKbEntries,
    ...lifeDialogueEntries,
    ...lifeSpeciesEntries,
    ...lifeScientistEntries,
    ...lifeExtinctionEntries,
    ...lifeTimelineEntries,
    ...lifeTreeDomainEntries,
    ...economistEntries,
    ...econTheoryEntries,
    ...econConceptEntries,
    ...caseStudyEntries,
    ...econSchoolEntries,
    ...econDebateEntries,
    ...econDialogueEntries,
    ...econKnowledgeBaseEntries,
    ...theoristEntries,
    ...psyExperimentEntries,
    ...phenomenonEntries,
    ...psySchoolEntries,
    ...disorderEntries,
    ...psyDebateEntries,
    ...psyDialogueEntries,
    ...psyKnowledgeBaseEntries,
    ...historyDetailEntries,
    ...standaloneLabEntries,
  ];

  // Preserve the first listing's position and settings, and use an editorial
  // date from a later listing when it describes the same URL.
  const unique = new Map<string, MetadataRoute.Sitemap[number]>();
  for (const entry of entries) {
    const first = unique.get(entry.url);
    if (!first) unique.set(entry.url, entry);
    else if (!first.lastModified && entry.lastModified) {
      unique.set(entry.url, { ...first, lastModified: entry.lastModified });
    }
  }
  return [...unique.values()];
}
