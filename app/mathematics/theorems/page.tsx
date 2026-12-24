import type { Metadata } from "next";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { extractExcerpt } from "@/lib/content-utils";
import { formatYear, MATHEMATICS_ACCENT } from "@/subjects/mathematics/lib/constants";
import { mathematicianDisplayName } from "@/subjects/mathematics/lib/mathematician-label";
import { getAllTheorems } from "@/subjects/mathematics/lib/theorems";

export const metadata: Metadata = {
  title: "定理 — Episteme · 格致",
  description: "从勾股定理到费马大定理，探索数学中最优美、最深刻的定理",
  openGraph: {
    title: "定理 — Episteme · 格致",
    description: "从勾股定理到费马大定理，探索数学中最优美、最深刻的定理",
    type: "website",
  },
};

export default function TheoremsPage() {
  const theorems = getAllTheorems();

  return (
    <CatalogPage
      domain="mathematics"
      section="theorems"
      title="定理"
      description={`${theorems.length} 个数学定理，讲它们说了什么、为什么成立，以及证明的思路。每条都标出难度。`}
      accent={MATHEMATICS_ACCENT}
      entries={theorems.map((theorem) => ({
        slug: theorem.slug,
        title: theorem.title,
        titleEn: theorem.title_en,
        excerpt: theorem.summary ?? extractExcerpt(theorem.content, 120),
        tags: theorem.tags,
        category: theorem.field,
        info0: [theorem.year !== null && `${formatYear(theorem.year)} 年`, theorem.difficulty]
          .filter(Boolean)
          .join(" · "),
        keywords: [theorem.mathematician],
        people: mathematicianDisplayName(theorem.mathematician),
      }))}
      unit="个"
    />
  );
}
