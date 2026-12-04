import path from "node:path";
import type { Species } from "@/subjects/life-science/lib/types";
import { readContentBySlug } from "./content-article";
import { getDomainContentDir, listContentSlugs } from "./content-paths";
import { articleDateOnly, authorSummary, decodeSlug, stripLeadingHeading } from "./content-utils";

/**
 * The species detail route is data-driven (taxonomy/traits from
 * subjects/life-science/lib/species), but `content/life-science/species/*.mdx`
 * holds long-form, source-cited essays for a curated subset. This loader bridges
 * the two so an essay actually renders on the page — whether the species also has
 * a structured record (essay appended) or is essay-only (prose page).
 */
export interface SpeciesProse {
  slug: string;
  title: string;
  titleEn: string;
  latinName: string;
  category: string;
  era: string;
  period?: string;
  aliases: string[];
  tags: string[];
  content: string;
  summary?: string;
  updated?: string;
  extinct?: boolean;
}

const speciesRoot = path.join(getDomainContentDir("life-science"), "species");
const SPECIES_EXTENSIONS = [".mdx", ".md"] as const;

export function getSpeciesProseSlugs(): string[] {
  return [...new Set(listContentSlugs(speciesRoot, SPECIES_EXTENSIONS))].sort();
}

function str(value: unknown, fallback = ""): string {
  return typeof value === "string" && value ? value : fallback;
}

function strings(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string" && item.trim() !== "")
    : [];
}

export function getSpeciesProse(slug: string): SpeciesProse | null {
  const wanted = decodeSlug(slug).normalize("NFC");
  const entry = readContentBySlug(speciesRoot, wanted, SPECIES_EXTENSIONS, "safe");
  if (!entry) return null;
  const data = entry.frontmatter;
  return {
    slug: wanted,
    title: str(data.title, wanted),
    titleEn: str(data.titleEn),
    latinName: str(data.latinName),
    category: str(data.category, "物种"),
    era: str(data.era),
    period: str(data.period).trim() || undefined,
    aliases: strings(data.aliases),
    tags: strings(data.tags),
    content: stripLeadingHeading(entry.content),
    summary: authorSummary(data),
    updated: data.status === "published" ? articleDateOnly(data.updated) : undefined,
    extinct: typeof data.extinct === "boolean" ? data.extinct : undefined,
  };
}

/** An essay can concern living members of a lineage whose collection record is fossil-dated. */
export function featuredSpeciesDate(
  species: Pick<Species, "era" | "period">,
  prose: SpeciesProse | null | undefined
) {
  const era = prose?.era.trim() || species.era;
  const period =
    prose?.period ?? (era === species.era && species.period ? species.period : undefined);
  return { era, period };
}
