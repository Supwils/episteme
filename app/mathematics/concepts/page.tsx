import type { Metadata } from "next";
import { CatalogAction } from "@/components/chrome/CatalogAction";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { extractExcerpt } from "@/lib/content-utils";
import { getAllMathConcepts } from "@/subjects/mathematics/lib/concepts";
import { MATHEMATICS_ACCENT } from "@/subjects/mathematics/lib/constants";
import { mathFigureLabel } from "@/subjects/mathematics/lib/mathematician-label";

const FIELD_ORDER = [
  "逻辑与基础",
  "代数",
  "几何与拓扑",
  "分析",
  "数论与离散数学",
  "概率与统计",
  "应用数学",
];

export const metadata: Metadata = {
  title: "数学概念 — Episteme · 格致",
  description: "从群论到拓扑，探索数学中最核心的概念与思想工具",
  openGraph: {
    title: "数学概念 — Episteme · 格致",
    description: "从群论到拓扑，探索数学中最核心的概念与思想工具",
    type: "website",
  },
};

export default function MathConceptsPage() {
  const concepts = getAllMathConcepts().toSorted(
    (a, b) => FIELD_ORDER.indexOf(a.field) - FIELD_ORDER.indexOf(b.field)
  );

  return (
    <CatalogPage
      domain="mathematics"
      section="concepts"
      title="概念"
      description={`${concepts.length} 个数学概念，涵盖代数、几何、分析、数论等分支。有几个概念配了可以动手的演示。`}
      actions={
        <>
          <CatalogAction href="/mathematics/concepts/probability">概率模拟</CatalogAction>
          <CatalogAction href="/mathematics/concepts/matrix-transformer">矩阵变换</CatalogAction>
          <CatalogAction href="/mathematics/concepts/number-line">数轴概念</CatalogAction>
        </>
      }
      accent={MATHEMATICS_ACCENT}
      entries={concepts.map((concept) => ({
        slug: concept.slug,
        title: concept.title,
        titleEn: concept.title_en,
        excerpt: concept.summary ?? extractExcerpt(concept.content, 120),
        tags: concept.tags,
        category: concept.field,
        keywords: concept.key_figures,
        people: concept.key_figures
          .slice(0, 3)
          .map((id) => mathFigureLabel(id, concept.content))
          .join("、"),
      }))}
      unit="个"
    />
  );
}
