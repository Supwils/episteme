import type { Metadata } from "next";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { extractExcerpt } from "@/lib/content-utils";
import { formatLifespan, MATHEMATICS_ACCENT } from "@/subjects/mathematics/lib/constants";
import { getAllMathematicians } from "@/subjects/mathematics/lib/mathematicians";

export const metadata: Metadata = {
  title: "数学家 — Episteme · 格致",
  description: "从欧几里得到陶哲轩，探索伟大数学家的生平、贡献与遗产",
  openGraph: {
    title: "数学家 — Episteme · 格致",
    description: "从欧几里得到陶哲轩，探索伟大数学家的生平、贡献与遗产",
    type: "website",
  },
};

export default function MathematiciansPage() {
  // The loader sorts by era: 古代, 中世纪, 近代, 现代, 当代.
  const mathematicians = getAllMathematicians();

  return (
    <CatalogPage
      domain="mathematics"
      section="mathematicians"
      title="数学家"
      description={`${mathematicians.length} 位数学家的生平和工作，按时代排列。每篇说清他们解决了什么问题，又给后人留下了什么。`}
      accent={MATHEMATICS_ACCENT}
      entries={mathematicians.map((person) => ({
        slug: person.slug,
        title: person.title,
        titleEn: person.name,
        excerpt: person.summary ?? extractExcerpt(person.content, 120),
        tags: person.tags,
        category: person.era,
        info0: [
          formatLifespan(person.birthYear, person.deathYear),
          person.nationality,
          person.field,
        ]
          .filter(Boolean)
          .join(" · "),
      }))}
      unit="位"
    />
  );
}
