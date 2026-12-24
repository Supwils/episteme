import type { Metadata } from "next";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { extractExcerpt } from "@/lib/content-utils";
import { MATHEMATICS_ACCENT } from "@/subjects/mathematics/lib/constants";
import { mathFigureLabel } from "@/subjects/mathematics/lib/mathematician-label";
import { getAllMathParadoxes } from "@/subjects/mathematics/lib/paradoxes";

export const metadata: Metadata = {
  title: "数学悖论 — Episteme · 格致",
  description: "从芝诺到巴拿赫-塔斯基，探索数学中最深刻、最反直觉的悖论",
  openGraph: {
    title: "数学悖论 — Episteme · 格致",
    description: "从芝诺到巴拿赫-塔斯基，探索数学中最深刻、最反直觉的悖论",
    type: "website",
  },
};

export default function MathParadoxesPage() {
  const paradoxes = getAllMathParadoxes();

  return (
    <CatalogPage
      domain="mathematics"
      section="paradoxes"
      title="悖论"
      description={`${paradoxes.length} 个和直觉相反的数学结论。有的只是直觉错了，有的让数学家重新检查了自己的基础。`}
      accent={MATHEMATICS_ACCENT}
      entries={paradoxes.map((paradox) => ({
        slug: paradox.slug,
        title: paradox.title,
        titleEn: paradox.title_en,
        excerpt: paradox.summary ?? extractExcerpt(paradox.content, 120),
        tags: paradox.tags,
        category: paradox.field,
        keywords: paradox.key_figures,
        people: paradox.key_figures
          .slice(0, 3)
          .map((id) => mathFigureLabel(id, paradox.content))
          .join("、"),
      }))}
      unit="个"
    />
  );
}
