import type { Metadata } from "next";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { extractExcerpt } from "@/lib/content-utils";
import { ECONOMICS_ACCENT, formatPeriod } from "@/subjects/economics/lib/constants";
import { economicsFigureLabel } from "@/subjects/economics/lib/figure-label";
import { getAllSchools } from "@/subjects/economics/lib/mdx";
import type { School } from "@/subjects/economics/lib/types";

export const metadata: Metadata = {
  title: "经济学派 — Episteme · 格致",
  description: "古典、新古典、凯恩斯、奥地利、行为经济学等思想流派",
};

function schoolPeople({ founder, key_figures, content }: School): string {
  const figures = key_figures.slice(0, 3).map((name) => economicsFigureLabel(name, content));
  return [
    founder && `创始人：${economicsFigureLabel(founder, content)}`,
    figures.length > 0 && `代表人物：${figures.join("、")}`,
  ]
    .filter(Boolean)
    .join("；");
}

export default function SchoolsPage() {
  // The loader sorts by era: 古典, 新古典, 现代, 当代.
  const schools = getAllSchools();

  return (
    <CatalogPage
      domain="economics"
      section="schools"
      title="学派"
      description={`${schools.length} 个经济学派，按出现的时代排列。它们对市场、政府和人的行为有不同的看法。`}
      accent={ECONOMICS_ACCENT}
      entries={schools.map((school) => ({
        slug: school.slug,
        title: school.title,
        titleEn: school.title_en,
        excerpt: school.summary ?? extractExcerpt(school.content, 120),
        tags: school.tags,
        category: school.era,
        info0: formatPeriod(school.period),
        keywords: [school.founder ?? "", ...school.key_figures],
        people: schoolPeople(school),
      }))}
      unit="个"
    />
  );
}
