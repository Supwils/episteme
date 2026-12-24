import type { Metadata } from "next";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { extractExcerpt } from "@/lib/content-utils";
import { ECONOMICS_ACCENT } from "@/subjects/economics/lib/constants";
import { getAllCaseStudies } from "@/subjects/economics/lib/mdx";
import type { CaseStudy } from "@/subjects/economics/lib/types";

export const metadata: Metadata = {
  title: "经济案例 — Episteme · 格致",
  description: "大萧条、金融危机、日本泡沫——真实经济事件的深度分析",
};

/** Events group by period; the yearly country diagnoses are a series of their own. */
function caseGroup({ category, year }: CaseStudy): string {
  if (/^(?:国家|区域)/.test(category)) return "国家与地区诊断";
  if (year < 1945) return "1945 年以前";
  if (year < 1990) return "1945–1989";
  if (year < 2010) return "1990–2009";
  return "2010 年以后";
}

export default function CaseStudiesPage() {
  // The loader sorts by year, which also puts the periods in order.
  const caseStudies = getAllCaseStudies();

  return (
    <CatalogPage
      domain="economics"
      section="case-studies"
      title="案例"
      description={`${caseStudies.length} 个真实的经济事件，按年代排列。每篇说清当时发生了什么、为什么会这样，以及后来的人学到了什么。`}
      accent={ECONOMICS_ACCENT}
      entries={caseStudies.map((cs) => ({
        slug: cs.slug,
        title: cs.title,
        titleEn: cs.title_en,
        excerpt: cs.summary ?? extractExcerpt(cs.content, 120),
        tags: cs.tags,
        category: caseGroup(cs),
        info0: [`${cs.year} 年`, cs.region, cs.category].filter(Boolean).join(" · "),
      }))}
      unit="个"
    />
  );
}
