import type { MetadataRoute } from "next";
import { getThinkerSlugs, getQuestionSlugs } from "@/lib/mdx";
import { getSchoolSlugs } from "@/lib/schools";
import { getIsmSlugs } from "@/lib/isms";
import { getExperimentSlugs } from "@/lib/experiments";
import { getConceptSlugs as getPhiloConceptSlugs } from "@/lib/concepts";
import { getDialogueSlugs as getPhiloDialogueSlugs } from "@/lib/dialogues";
import { getMathParadoxSlugs } from "@/subjects/mathematics/lib/paradoxes";
import { getDialogueSlugs as getLifeDialogueSlugs } from "@/subjects/life-science/lib/dialogues";
import { getAllSpecies } from "@/subjects/life-science/lib/species";
import { getAllScientists } from "@/subjects/life-science/lib/scientists";
import { getAllExtinctions } from "@/subjects/life-science/lib/extinctions";
import { getAllTimelineEvents } from "@/subjects/life-science/lib/timeline-events";
import { getAllDomains as getLifeTreeDomains } from "@/subjects/life-science/lib/tree-data";
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { getAllArticles } from "@/lib/knowledge-base";
import { universePhysicsKB } from "@/lib/universe-physics-kb";
import { cosmologyKB } from "@/lib/cosmology-kb";
import { mathematicsKB } from "@/lib/mathematics-kb";
import { lifeScienceKB } from "@/lib/life-science-kb";
import { universePhysicsDialogues } from "@/lib/universe-physics-dialogues";
import { cosmologyDialogues } from "@/lib/cosmology-dialogues";
import { SITE_URL } from "@/lib/constants";
import { summitRouteDomains } from "@/lib/summit-catalog";
import { getMathematicianSlugs } from "@/subjects/mathematics/lib/mathematicians";
import { getTheoremSlugs } from "@/subjects/mathematics/lib/theorems";
import { getMathConceptSlugs } from "@/subjects/mathematics/lib/concepts";
import { getMathDialogueSlugs } from "@/subjects/mathematics/lib/dialogues";
import {
  getEconomistSlugs,
  getTheorySlugs as getEconTheorySlugs,
  getConceptSlugs as getEconConceptSlugs,
  getCaseStudySlugs,
  getSchoolSlugs as getEconSchoolSlugs,
  getDebateSlugs as getEconDebateSlugs,
  getDialogueSlugs as getEconDialogueSlugs,
  getKnowledgeBaseSlugs as getEconKnowledgeBaseSlugs,
} from "@/subjects/economics/lib/mdx";
import {
  getTheoristSlugs,
  getExperimentSlugs as getPsyExperimentSlugs,
  getPhenomenonSlugs,
  getSchoolSlugs as getPsySchoolSlugs,
  getDisorderSlugs,
  getDebateSlugs as getPsyDebateSlugs,
  getDialogueSlugs as getPsyDialogueSlugs,
  getKnowledgeBaseSlugs as getPsyKnowledgeBaseSlugs,
} from "@/subjects/psychology/lib/mdx";
import { createKnowledgeSection } from "@/lib/knowledge-domain";
import { createFrontier, FRONTIER_DOMAINS } from "@/lib/frontier";
import { DOMAIN_IDENTITIES } from "@/lib/domain-identity";
import { EXTENSION_DOMAINS, KNOWLEDGE_DOMAINS, PRACTICE_SECTION } from "@/lib/new-domains";
import { READING_PATHS } from "@/lib/reading-paths";
import { CURATED_KNOWLEDGE_CONFLUENCES } from "@/subjects/knowledge-graph/data/curated-confluences";
import {
  HISTORY_EVENT_CATALOG,
  HISTORY_FIGURE_CATALOG,
} from "@/subjects/history/lib/history-catalog";
import { ERAS } from "@/subjects/history/lib/eras";

// Index paths that only redirect (/random, /universe-physics/universe,
// /human-history/events …) are left out: crawlers report them as "page with
// redirect", and their targets are listed in their own right.
const STATIC_ROUTES: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  // Daily
  { path: "/daily", priority: 0.8 },
  { path: "/search", priority: 0.8 },
  // Reading paths
  { path: "/read", priority: 0.7 },
  // Curiosities
  { path: "/curiosities", priority: 0.7 },
  // Molecule gallery
  { path: "/molecules", priority: 0.7 },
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
  { path: "/universe-physics/universe/handwritten", priority: 0.6 },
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
  { path: "/human-history/graph", priority: 0.7 },
  { path: "/human-history/figures", priority: 0.7 },
  { path: "/human-history/civilizations", priority: 0.7 },
  { path: "/human-history/map", priority: 0.7 },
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
function articleLastModified(updated: string): { lastModified?: string } {
  return /^\d{4}-\d{2}-\d{2}$/.test(updated) ? { lastModified: updated } : {};
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "weekly" as const,
    priority,
  }));

  const thinkerEntries: MetadataRoute.Sitemap = getThinkerSlugs().map((slug) => ({
    url: `${SITE_URL}/philosophy/thinkers/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const schoolEntries: MetadataRoute.Sitemap = getSchoolSlugs().map((slug) => ({
    url: `${SITE_URL}/philosophy/schools/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const ismEntries: MetadataRoute.Sitemap = getIsmSlugs().map((slug) => ({
    url: `${SITE_URL}/philosophy/isms/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const experimentEntries: MetadataRoute.Sitemap = getExperimentSlugs().map((slug) => ({
    url: `${SITE_URL}/philosophy/experiments/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const questionEntries: MetadataRoute.Sitemap = getQuestionSlugs().map((slug) => ({
    url: `${SITE_URL}/philosophy/questions/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const philoConceptEntries: MetadataRoute.Sitemap = getPhiloConceptSlugs().map((slug) => ({
    url: `${SITE_URL}/philosophy/concepts/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const philoDialogueEntries: MetadataRoute.Sitemap = getPhiloDialogueSlugs().map((slug) => ({
    url: `${SITE_URL}/philosophy/dialogues/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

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
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // KB detail slugs are a single `--`-joined segment with CJK characters;
  // encode the whole segment so the sitemap emits valid URLs.
  const physicsKbEntries: MetadataRoute.Sitemap = universePhysicsKB.getSlugs().map((slug) => ({
    url: `${SITE_URL}/universe-physics/knowledge-base/${encodeURIComponent(slug)}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const cosmologyKbEntries: MetadataRoute.Sitemap = cosmologyKB.getSlugs().map((slug) => ({
    url: `${SITE_URL}/cosmology/knowledge-base/${encodeURIComponent(slug)}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // Dialogue slugs are ASCII filenames (tesla-edison, hubble-lemaitre).
  const physicsDialogueEntries: MetadataRoute.Sitemap = universePhysicsDialogues
    .getSlugs()
    .map((slug) => ({
      url: `${SITE_URL}/universe-physics/dialogues/${slug}`,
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

  const mathematicianEntries: MetadataRoute.Sitemap = getMathematicianSlugs().map((slug) => ({
    url: `${SITE_URL}/mathematics/mathematicians/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const theoremEntries: MetadataRoute.Sitemap = getTheoremSlugs().map((slug) => ({
    url: `${SITE_URL}/mathematics/theorems/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const mathConceptEntries: MetadataRoute.Sitemap = getMathConceptSlugs().map((slug) => ({
    url: `${SITE_URL}/mathematics/concepts/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const mathDialogueEntries: MetadataRoute.Sitemap = getMathDialogueSlugs().map((slug) => ({
    url: `${SITE_URL}/mathematics/dialogues/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const mathParadoxEntries: MetadataRoute.Sitemap = getMathParadoxSlugs().map((slug) => ({
    url: `${SITE_URL}/mathematics/paradoxes/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const mathKnowledgeBaseEntries: MetadataRoute.Sitemap = mathematicsKB.getSlugs().map((slug) => ({
    url: `${SITE_URL}/mathematics/knowledge-base/${encodeURIComponent(slug)}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const lifeScienceKbEntries: MetadataRoute.Sitemap = lifeScienceKB.getSlugs().map((slug) => ({
    url: `${SITE_URL}/life-science/knowledge-base/${encodeURIComponent(slug)}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const lifeDialogueEntries: MetadataRoute.Sitemap = getLifeDialogueSlugs().map((slug) => ({
    url: `${SITE_URL}/life-science/dialogues/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const speciesMdxSlugs = readdirSync(join(process.cwd(), "content/life-science/species"))
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"))
    .map((file) => file.replace(/\.mdx?$/, ""));
  const lifeSpeciesEntries: MetadataRoute.Sitemap = [
    ...new Set([...getAllSpecies().map((s) => s.id), ...speciesMdxSlugs]),
  ].map((slug) => ({
    url: `${SITE_URL}/life-science/species/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const lifeScientistEntries: MetadataRoute.Sitemap = getAllScientists().map((s) => ({
    url: `${SITE_URL}/life-science/scientists/${s.id}`,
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

  const economistEntries: MetadataRoute.Sitemap = getEconomistSlugs().map((slug) => ({
    url: `${SITE_URL}/economics/economists/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const econTheoryEntries: MetadataRoute.Sitemap = getEconTheorySlugs().map((slug) => ({
    url: `${SITE_URL}/economics/theories/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const econConceptEntries: MetadataRoute.Sitemap = getEconConceptSlugs().map((slug) => ({
    url: `${SITE_URL}/economics/concepts/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const caseStudyEntries: MetadataRoute.Sitemap = getCaseStudySlugs().map((slug) => ({
    url: `${SITE_URL}/economics/case-studies/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const econSchoolEntries: MetadataRoute.Sitemap = getEconSchoolSlugs().map((slug) => ({
    url: `${SITE_URL}/economics/schools/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const econDebateEntries: MetadataRoute.Sitemap = getEconDebateSlugs().map((slug) => ({
    url: `${SITE_URL}/economics/debates/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const econDialogueEntries: MetadataRoute.Sitemap = getEconDialogueSlugs().map((slug) => ({
    url: `${SITE_URL}/economics/dialogues/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const econKnowledgeBaseEntries: MetadataRoute.Sitemap = getEconKnowledgeBaseSlugs().map(
    (slug) => ({
      url: `${SITE_URL}/economics/knowledge-base/${encodeURIComponent(slug)}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })
  );

  // ── Psychology dynamic entries ──────────────────────────────────────

  const theoristEntries: MetadataRoute.Sitemap = getTheoristSlugs().map((slug) => ({
    url: `${SITE_URL}/psychology/theorists/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const psyExperimentEntries: MetadataRoute.Sitemap = getPsyExperimentSlugs().map((slug) => ({
    url: `${SITE_URL}/psychology/experiments/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const phenomenonEntries: MetadataRoute.Sitemap = getPhenomenonSlugs().map((slug) => ({
    url: `${SITE_URL}/psychology/phenomena/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const psySchoolEntries: MetadataRoute.Sitemap = getPsySchoolSlugs().map((slug) => ({
    url: `${SITE_URL}/psychology/schools/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const disorderEntries: MetadataRoute.Sitemap = getDisorderSlugs().map((slug) => ({
    url: `${SITE_URL}/psychology/disorders/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const psyDebateEntries: MetadataRoute.Sitemap = getPsyDebateSlugs().map((slug) => ({
    url: `${SITE_URL}/psychology/debates/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const psyDialogueEntries: MetadataRoute.Sitemap = getPsyDialogueSlugs().map((slug) => ({
    url: `${SITE_URL}/psychology/dialogues/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const psyKnowledgeBaseEntries: MetadataRoute.Sitemap = getPsyKnowledgeBaseSlugs().map((slug) => ({
    url: `${SITE_URL}/psychology/knowledge-base/${encodeURIComponent(slug)}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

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
    for (const slug of createFrontier(domain).getSlugs()) {
      frontierEntries.push({
        url: `${SITE_URL}/${domain}/frontier/${encodeURIComponent(slug)}`,
        changeFrequency: "monthly" as const,
        priority: 0.6,
      });
    }
  }

  const practiceEntries: MetadataRoute.Sitemap = DOMAIN_IDENTITIES.flatMap(({ id }) => {
    const base = `/${id}/${PRACTICE_SECTION.key}`;
    return [
      { url: `${SITE_URL}${base}` },
      ...createKnowledgeSection(id, PRACTICE_SECTION.key)
        .getAll()
        .map((item) => ({
          url: `${SITE_URL}${base}/${encodeURIComponent(item.slug)}`,
          ...articleLastModified(item.updated),
        })),
    ];
  });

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
    ...readingPathEntries,
    ...knowledgeConfluenceEntries,
    ...newDomainEntries,
    ...extensionEntries,
    ...frontierEntries,
    ...practiceEntries,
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
  ];

  // Hand-listed pages overlap the generated ones (/psychology, the two math
  // concept labs); the first listing wins.
  const seen = new Set<string>();
  return entries.filter((entry) => !seen.has(entry.url) && Boolean(seen.add(entry.url)));
}
