/**
 * Builds the authoritative set of valid app routes from the filesystem +
 * content data — the source of truth for route-integrity checks (cross-domain
 * refs and search-index URLs). Reads from process.cwd() via node:fs and imports
 * the life-science registries; consumed by the vitest route-integrity test
 * (uses @/ aliases, so run under vitest — never import from client code).
 */
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join, relative } from "node:path";
// Life-science list cards are registry-driven; species *detail* pages also
// serve essay-only MDX via getSpeciesProse, so valid routes union both.
import { getAllSpecies } from "@/subjects/life-science/lib/species";
import { getAllScientists } from "@/subjects/life-science/lib/scientists";
import { getAllExtinctions } from "@/subjects/life-science/lib/extinctions";
import { getAllTimelineEvents } from "@/subjects/life-science/lib/timeline-events";
import { getAllDomains as getLifeTreeDomains } from "@/subjects/life-science/lib/tree-data";
import { KNOWLEDGE_DOMAINS } from "@/lib/new-domains";
import { getAllArticles as getHistoryKnowledgeArticles } from "@/lib/knowledge-base";
import { READING_PATHS } from "@/lib/reading-paths";
import { summitRouteDomains } from "@/lib/summit-catalog";
import {
  CUISINES,
  DISHES,
  REGIONS,
  cuisineHref,
  dishHref,
  guideHref,
  regionHref,
} from "@/lib/world-cuisine";
import { cuisineGuides } from "@/lib/world-cuisine-guides";
import { ERAS } from "@/content/human-history/data/eras.js";
import { CURATED_KNOWLEDGE_CONFLUENCES } from "@/subjects/knowledge-graph/data/curated-confluences";
import { SCHOLARLY_TITLES } from "@/content/human-history/data/scholarly-titles.js";
import { scholarlyReadingUrl } from "@/subjects/history/lib/scholarly-reading-url";
import { EVENT_CATALOG } from "@/content/human-history/data/generated/event-catalog.js";
import { FIGURE_CATALOG } from "@/content/human-history/data/generated/figure-catalog.js";

const ROOT = process.cwd();
const CONTENT = join(ROOT, "content");
const APP = join(ROOT, "app");

const DOMAINS = [
  "universe-physics",
  "human-history",
  "philosophy",
  "life-science",
  "cosmology",
  "mathematics",
  "economics",
  "psychology",
  ...Object.keys(KNOWLEDGE_DOMAINS),
];

function dirSlugs(rel: string): string[] {
  const dir = join(CONTENT, rel);
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"))
    .map((f) => f.replace(/\.mdx?$/, ""));
}

function walkRel(dir: string): string[] {
  if (!existsSync(dir)) return [];
  const out: string[] = [];
  const walk = (d: string) => {
    for (const entry of readdirSync(d)) {
      const full = join(d, entry);
      if (statSync(full).isDirectory()) walk(full);
      else if (/\.mdx?$/.test(entry)) out.push(relative(dir, full).replace(/\.mdx?$/, ""));
    }
  };
  walk(dir);
  return out;
}

function dataSlugs(relFile: string): string[] {
  const file = join(CONTENT, relFile);
  if (!existsSync(file)) return [];
  const text = readFileSync(file, "utf8");
  return [...text.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]!);
}

/** Every static (non-dynamic, non-api) page route, discovered from app/. */
function staticRoutes(): string[] {
  const out: string[] = [];
  const walk = (dir: string, segs: string[]) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        const name = entry.name;
        if (name === "api" || name.startsWith("_") || (segs.length === 1 && name === "practice"))
          continue;
        // Route groups `(group)` don't contribute a URL segment.
        const next = name.startsWith("(") && name.endsWith(")") ? segs : [...segs, name];
        walk(join(dir, name), next);
      } else if (entry.name === "page.tsx" && !segs.some((s) => s.includes("["))) {
        out.push(segs.length === 0 ? "/" : "/" + segs.join("/"));
      }
    }
  };
  if (existsSync(APP)) walk(APP, []);
  return out;
}

export function buildValidRoutes(): Set<string> {
  const valid = new Set<string>(staticRoutes());
  const add = (prefix: string, slugs: string[]) =>
    slugs.forEach((s) => valid.add(`${prefix}/${s}`));

  // Human-history detail routes are registry-driven on-demand SSG.
  for (const title of SCHOLARLY_TITLES) valid.add(scholarlyReadingUrl(title));
  add(
    "/human-history/events",
    (EVENT_CATALOG as { title: string }[]).map((event) => encodeURIComponent(event.title))
  );
  add(
    "/human-history/figures",
    (FIGURE_CATALOG as { name: string }[]).map((figure) => encodeURIComponent(figure.name))
  );
  add(
    "/human-history/eras",
    (ERAS as { id: string }[]).map((era) => era.id)
  );

  // Philosophy
  add("/philosophy/thinkers", dirSlugs("philosophy/thinkers"));
  add("/philosophy/schools", dataSlugs("philosophy/schools-data.ts"));
  add("/philosophy/concepts", dataSlugs("philosophy/concepts-data.ts"));
  add("/philosophy/isms", dataSlugs("philosophy/isms-data.ts"));
  add("/philosophy/questions", dataSlugs("philosophy/questions-data.ts"));
  add("/philosophy/dialogues", dataSlugs("philosophy/dialogues/index.ts"));
  add("/philosophy/experiments", dirSlugs("philosophy/experiments"));

  // Mathematics
  add("/mathematics/mathematicians", dirSlugs("mathematics/mathematicians"));
  add("/mathematics/concepts", dirSlugs("mathematics/concepts"));
  add("/mathematics/theorems", dirSlugs("mathematics/theorems"));
  add("/mathematics/paradoxes", dirSlugs("mathematics/paradoxes"));
  add("/mathematics/dialogues", dirSlugs("mathematics/dialogues"));
  add(
    "/mathematics/knowledge-base",
    walkRel(join(CONTENT, "mathematics", "knowledge-base")).map((slug) => slug.replace(/\//g, "--"))
  );

  // Life science: the species *list* is registry-driven, but detail pages also
  // serve essay-only MDX (`getSpeciesProse`) that never entered the registry.
  add("/life-science/species", [
    ...new Set([...getAllSpecies().map((s) => s.id), ...dirSlugs("life-science/species")]),
  ]);
  add(
    "/life-science/scientists",
    getAllScientists().map((s) => s.id)
  );
  add(
    "/life-science/extinctions",
    getAllExtinctions().map((e) => e.id)
  );
  add(
    "/life-science/timeline",
    getAllTimelineEvents().map((e) => e.id)
  );
  add("/life-science/dialogues", dirSlugs("life-science/dialogues"));
  add(
    "/life-science/tree",
    getLifeTreeDomains().map((d) => d.id)
  );

  // Economics (routes serve both .md and .mdx)
  add("/economics/economists", dirSlugs("economics/economists"));
  add("/economics/concepts", dirSlugs("economics/concepts"));
  add("/economics/case-studies", dirSlugs("economics/case-studies"));
  add("/economics/theories", dirSlugs("economics/theories"));
  add("/economics/schools", dirSlugs("economics/schools"));
  add("/economics/debates", dirSlugs("economics/debates"));
  add("/economics/dialogues", dirSlugs("economics/dialogues"));
  add("/economics/policy-analyses", dirSlugs("economics/policy-analyses"));
  add("/human-history/source-analyses", dirSlugs("human-history/source-analyses"));

  // Psychology
  add("/psychology/theorists", dirSlugs("psychology/theorists"));
  add("/psychology/experiments", dirSlugs("psychology/experiments"));
  add("/psychology/phenomena", dirSlugs("psychology/phenomena"));
  add("/psychology/schools", dirSlugs("psychology/schools"));
  add("/psychology/disorders", dirSlugs("psychology/disorders"));
  add("/psychology/debates", dirSlugs("psychology/debates"));
  add("/psychology/dialogues", dirSlugs("psychology/dialogues"));
  add("/psychology/knowledge-base", dirSlugs("psychology/knowledge-base"));

  // Cosmology KB
  add("/cosmology/knowledge-base", dataSlugs("cosmology/knowledge-base-data.ts"));

  // Universe-physics + cosmology dialogues (fs-backed, .mdx).
  add("/universe-physics/dialogues", dirSlugs("universe-physics/dialogues"));
  add("/cosmology/dialogues", dirSlugs("cosmology/dialogues"));

  // Generic-domain sections are derived from lib/new-domains.ts so route tests
  // follow new subject registrations instead of needing a second whitelist.
  for (const domain of Object.keys(KNOWLEDGE_DOMAINS)) {
    const root = join(CONTENT, domain);
    if (!existsSync(root)) continue;
    for (const section of readdirSync(root)) {
      if (!statSync(join(root, section)).isDirectory()) continue;
      if (section === "knowledge-base" || section === "frontier" || section === "practice")
        continue;
      add(`/${domain}/${section}`, walkRel(join(root, section)));
    }
  }

  // Frontier + KB for every domain (KB slug = relative path with "/" → "--").
  for (const domain of DOMAINS) {
    for (const slug of walkRel(join(CONTENT, domain, "frontier"))) {
      valid.add(`/${domain}/frontier/${slug.replace(/\//g, "--")}`);
    }
    if (domain !== "human-history") {
      for (const slug of walkRel(join(CONTENT, domain, "knowledge-base"))) {
        valid.add(`/${domain}/knowledge-base/${slug.replace(/\//g, "--")}`);
      }
    }
  }

  // Cosmology tiers share one dynamic route. Physics tiers are discovered from app/.
  const tiers = [
    "observable",
    "cosmic-web",
    "laniakea",
    "local-group",
    "milky-way",
    "stellar-neighborhood",
    "solar-system",
    "earth",
  ];
  for (const t of tiers) {
    valid.add(`/cosmology/universe/${t}`);
  }
  // The history catalog serves only its public articles under /human-history/knowledge.
  add(
    "/human-history/knowledge",
    getHistoryKnowledgeArticles().map(({ slug }) => slug)
  );
  for (const d of DOMAINS) valid.add(`/${d}`);

  add(
    "/read",
    READING_PATHS.map(({ slug }) => slug)
  );
  add("/knowledge-summit", summitRouteDomains());
  add(
    "/knowledge-confluence",
    CURATED_KNOWLEDGE_CONFLUENCES.map((confluence) => confluence.id)
  );

  for (const { slug } of REGIONS) valid.add(regionHref(slug));
  for (const { slug } of CUISINES) valid.add(cuisineHref(slug));
  for (const { slug } of DISHES) valid.add(dishHref(slug));
  for (const slug of cuisineGuides.getSlugs()) valid.add(guideHref(slug));
  return valid;
}

/** Normalize a URL for membership testing: strip origin, query, hash, trailing slash. */
export function normalizeRoute(url: string): string {
  const withoutOrigin = url.replace(/^https?:\/\/[^/?#]+/, "");
  let u = withoutOrigin.split(/[?#]/)[0]!;
  if (!u && withoutOrigin !== url) return "/";
  if (u.length > 1 && u.endsWith("/")) u = u.slice(0, -1);
  // Event/figure catalogs are registered with encodeURIComponent; search and
  // daily catalogs often store the raw CJK slug. Knowledge-base slugs stay UTF-8.
  if (
    u.startsWith("/human-history/figures/") ||
    u.startsWith("/human-history/events/") ||
    u.startsWith("/human-history/reading/scholarly/")
  ) {
    const parts = u.split("/");
    const last = parts.at(-1);
    if (last) {
      try {
        parts[parts.length - 1] = encodeURIComponent(decodeURIComponent(last));
      } catch {
        parts[parts.length - 1] = encodeURIComponent(last);
      }
      return parts.join("/");
    }
  }
  try {
    return decodeURI(u);
  } catch {
    return u;
  }
}
