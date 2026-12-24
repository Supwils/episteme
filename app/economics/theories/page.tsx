import type { Metadata } from "next";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { extractExcerpt } from "@/lib/content-utils";
import { ECONOMICS_ACCENT, formatPeriod } from "@/subjects/economics/lib/constants";
import { economicsFigureLabel } from "@/subjects/economics/lib/figure-label";
import { getAllTheories } from "@/subjects/economics/lib/mdx";

export const metadata: Metadata = {
  title: "经济理论 — Episteme · 格致",
  description: "微观、宏观、国际、发展、行为经济学等核心理论体系",
};

/** Frontmatter uses both 制度 and 制度经济学 for one branch; match on the stem. */
const BRANCHES = ["微观", "宏观", "国际", "发展", "行为", "博弈论", "制度"];

function branchRank(category: string): number {
  const rank = BRANCHES.findIndex((stem) => category.startsWith(stem));
  return rank === -1 ? BRANCHES.length : rank;
}

function branchLabel(category: string): string {
  const stem = BRANCHES[branchRank(category)];
  if (!stem) return category;
  return stem === "博弈论" ? stem : `${stem}经济学`;
}

export default function TheoriesPage() {
  const theories = getAllTheories().toSorted(
    (a, b) => branchRank(a.category) - branchRank(b.category)
  );

  return (
    <CatalogPage
      domain="economics"
      section="theories"
      title="理论"
      description={`${theories.length} 个经济理论，说明它们想解释什么问题、依靠哪些假设，以及在什么地方失效。`}
      accent={ECONOMICS_ACCENT}
      entries={theories.map((theory) => ({
        slug: theory.slug,
        title: theory.title,
        titleEn: theory.title_en,
        excerpt: theory.summary ?? extractExcerpt(theory.content, 120),
        tags: theory.tags,
        category: branchLabel(theory.category),
        info0: formatPeriod(theory.period),
        keywords: theory.key_figures,
        people: theory.key_figures
          .slice(0, 3)
          .map((name) => economicsFigureLabel(name, theory.content))
          .join("、"),
      }))}
      unit="个"
    />
  );
}
