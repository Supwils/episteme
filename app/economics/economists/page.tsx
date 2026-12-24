import type { Metadata } from "next";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { extractExcerpt } from "@/lib/content-utils";
import { ECONOMICS_ACCENT } from "@/subjects/economics/lib/constants";
import { getAllEconomists } from "@/subjects/economics/lib/mdx";

export const metadata: Metadata = {
  title: "经济学家 — Episteme · 格致",
  description: "从亚当·斯密到现代诺贝尔奖得主，经济学巨匠的生平、思想与遗产",
};

export default function EconomistsPage() {
  // The loader sorts by era: 古典, 新古典, 现代, 当代.
  const economists = getAllEconomists();

  return (
    <CatalogPage
      domain="economics"
      section="economists"
      title="经济学家"
      description={`${economists.length} 位经济学家的生平、主要贡献和后人的批评，从亚当·斯密到当代的诺贝尔奖得主。`}
      accent={ECONOMICS_ACCENT}
      entries={economists.map((economist) => ({
        slug: economist.slug,
        title: economist.title,
        titleEn: economist.name_en,
        excerpt: economist.summary ?? extractExcerpt(economist.content, 120),
        tags: economist.tags,
        category: economist.era,
        info0: [economist.years, economist.school, economist.nobel && "诺贝尔奖"]
          .filter(Boolean)
          .join(" · "),
        people:
          economist.key_contributions.length > 0
            ? `主要贡献：${economist.key_contributions.slice(0, 2).join("、")}`
            : undefined,
      }))}
      unit="位"
    />
  );
}
