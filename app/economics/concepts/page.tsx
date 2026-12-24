import type { Metadata } from "next";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { extractExcerpt } from "@/lib/content-utils";
import { ECONOMICS_ACCENT, orderConceptCategories } from "@/subjects/economics/lib/constants";
import { economicsFigureLabel } from "@/subjects/economics/lib/figure-label";
import { getAllConcepts } from "@/subjects/economics/lib/mdx";

export const metadata: Metadata = {
  title: "经济学概念 — Episteme · 格致",
  description: "GDP、通货膨胀、边际效用、机会成本等基础与进阶经济学概念",
};

export default function ConceptsPage() {
  const concepts = getAllConcepts();
  const order = orderConceptCategories(concepts.map((concept) => concept.category));
  const sorted = concepts.toSorted((a, b) => order.indexOf(a.category) - order.indexOf(b.category));

  return (
    <CatalogPage
      domain="economics"
      section="concepts"
      title="概念"
      description={`${concepts.length} 个经济学概念，从供需、机会成本这样的入门概念，到市场设计和宏观模型。`}
      accent={ECONOMICS_ACCENT}
      entries={sorted.map((concept) => ({
        slug: concept.slug,
        title: concept.title,
        titleEn: concept.title_en,
        excerpt: concept.summary ?? extractExcerpt(concept.content, 120),
        tags: concept.tags,
        category: concept.category,
        keywords: concept.key_figures,
        people: concept.key_figures
          .slice(0, 3)
          .map((name) => economicsFigureLabel(name, concept.content))
          .join("、"),
      }))}
      unit="个"
    />
  );
}
