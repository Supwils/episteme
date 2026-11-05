// These articles render inside existing timeline detail routes, not /events/[slug].
// Runtime loading and build inventory must agree on the same mapping.
export const LIFE_SCIENCE_EVENT_ARTICLES: Readonly<Record<string, string>> = {
  "cambrian-explosion": "cambrian-explosion-detail",
  "great-oxidation": "oxygen-catastrophe",
  "permian-extinction": "permian-extinction-detail",
  "snowball-earth": "snowball-earth-detail",
  "plant-landing": "colonization-of-land",
  "kpg-extinction": "cretaceous-paleogene-extinction",
};
