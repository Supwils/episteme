import { getAllSpecies } from "@/subjects/life-science/lib/species";
import { mergedArticleTarget } from "./merged-article-paths";
import { featuredSpeciesDate, getSpeciesProse, getSpeciesProseSlugs } from "./species-prose";

export type SpeciesCatalogEntry = {
  slug: string;
  title: string;
  titleEn: string;
  latinName?: string;
  aliases?: string[];
  category: string;
  era: string;
  period?: string;
  summary: string;
  extinct?: boolean;
  hasEssay: boolean;
  updated?: string;
};

const SPECIES_PATH = "/life-science/species";

export function getSpeciesCatalog(): SpeciesCatalogEntry[] {
  const essays = new Map(
    getSpeciesProseSlugs().flatMap((slug) => {
      if (mergedArticleTarget(`${SPECIES_PATH}/${slug}`)) return [];
      const prose = getSpeciesProse(slug);
      return prose ? [[slug, prose] as const] : [];
    })
  );

  const entries: SpeciesCatalogEntry[] = [];
  for (const species of getAllSpecies()) {
    if (mergedArticleTarget(`${SPECIES_PATH}/${species.id}`)) continue;
    const prose = essays.get(species.id);
    entries.push({
      slug: species.id,
      title: species.name,
      titleEn: species.nameEn,
      latinName: prose?.latinName,
      aliases: prose?.aliases,
      category: prose?.category || (species.taxonomy.phylum ?? species.taxonomy.kingdom),
      ...featuredSpeciesDate(species, prose),
      summary: prose?.summary ?? species.keyTraits.join(" · "),
      extinct: species.extinct,
      hasEssay: Boolean(prose),
      updated: prose?.updated,
    });
    essays.delete(species.id);
  }
  for (const [slug, prose] of essays) {
    entries.push({
      slug,
      title: prose.title,
      titleEn: prose.titleEn,
      latinName: prose.latinName,
      aliases: prose.aliases,
      category: prose.category,
      era: prose.era,
      period: prose.period,
      summary: prose.summary ?? prose.tags.join(" · "),
      extinct: prose.extinct,
      hasEssay: true,
      updated: prose.updated,
    });
  }
  return entries;
}
