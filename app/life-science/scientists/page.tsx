import type { Metadata } from "next";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { getScientistLine } from "@/subjects/life-science/lib/scientist-quotes";
import { getAllScientists } from "@/subjects/life-science/lib/scientists";

export const metadata: Metadata = {
  title: "科学家 — Episteme · 格致",
  description: "改变我们理解生命的伟大科学家，从达尔文到珍·古道尔",
  openGraph: {
    title: "科学家 — Episteme · 格致",
    description: "改变我们理解生命的伟大科学家，从达尔文到珍·古道尔",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "科学家 — Episteme · 格致",
    description: "改变我们理解生命的伟大科学家，从达尔文到珍·古道尔",
  },
};

function cardText(id: string, contribution: string) {
  const line = getScientistLine(id);
  if (!line) return contribution;
  return `${contribution}。${line.kind === "quote" ? `「${line.text}」` : line.text}`;
}

export default function ScientistsPage() {
  const scientists = getAllScientists();

  return (
    <CatalogPage
      domain="life-science"
      section="scientists"
      title="科学家"
      description={`${scientists.length} 位生物学家，按生活的年代分组。点开可以读到他们的核心贡献和代表著作。`}
      accent="#5b9e52"
      unit="位"
      entries={scientists.map((scientist) => ({
        slug: scientist.id,
        title: scientist.name,
        titleEn: scientist.nameEn,
        excerpt: cardText(scientist.id, scientist.keyContribution),
        tags: [scientist.field],
        category: scientist.era,
        info0: `${scientist.birthYear}–${scientist.deathYear ?? "今"}`,
      }))}
    />
  );
}
