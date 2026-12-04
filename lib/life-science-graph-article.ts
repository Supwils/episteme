import { getExtinctionById } from "@/subjects/life-science/lib/extinctions";
import { getSpeciesById } from "@/subjects/life-science/lib/species";
import { getTimelineEventById } from "@/subjects/life-science/lib/timeline-events";
import { getSpeciesProse } from "./species-prose";

const SPECIES_ARTICLE_ALIASES: Readonly<Partial<Record<string, string>>> = {
  "tyrannosaurus-rex": "tyrannosaurus",
  "homo-neanderthalensis": "neanderthalensis",
  mammuthus: "mammoth",
  "australopithecus-afarensis": "australopithecus",
};

const EXTINCTION_ARTICLE_ALIASES: Readonly<Partial<Record<string, string>>> = {
  "end-ordovician": "ordovician",
  "end-devonian": "devonian",
  "end-permian": "permian",
  "end-triassic": "triassic-jurassic",
  "end-cretaceous": "cretaceous",
};

export function lifeScienceGraphArticleHref(
  type: "species" | "extinction" | "event",
  graphSlug: string
): string | undefined {
  if (type === "species") {
    const slug = SPECIES_ARTICLE_ALIASES[graphSlug] ?? graphSlug;
    return getSpeciesById(slug) || getSpeciesProse(slug)
      ? `/life-science/species/${slug}`
      : undefined;
  }

  // The significance section and the full essay already have distinct graph nodes.
  if (type === "event") {
    return graphSlug === "great-oxidation" && getTimelineEventById(graphSlug)
      ? `/life-science/timeline/${graphSlug}#significance`
      : undefined;
  }
  const slug = EXTINCTION_ARTICLE_ALIASES[graphSlug] ?? graphSlug;
  return getExtinctionById(slug) ? `/life-science/extinctions/${slug}` : undefined;
}
