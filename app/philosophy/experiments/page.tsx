import type { Metadata } from "next";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { extractExcerpt } from "@/lib/content-utils";
import { getAllExperiments } from "@/lib/experiments";
import { subjectAccent } from "@/lib/design/domain-accent";
import { groupByField } from "@/subjects/philosophy/lib/field-groups";
import { ThoughtExperimentSection } from "./ThoughtExperimentSection";

function formatYear(year: number): string {
  return year < 0 ? `公元前 ${Math.abs(year)} 年` : `${year} 年`;
}

export const metadata: Metadata = {
  title: "思想实验 — Episteme · 格致",
  description: "哲学家们用思想实验来检验概念、挑战直觉、揭示悖论",
};

export default function ExperimentsPage() {
  const entries = groupByField(getAllExperiments()).map(({ item, category, note }) => ({
    slug: item.slug,
    title: item.title,
    titleEn: item.title_en,
    excerpt: item.summary ?? extractExcerpt(item.content),
    tags: item.tags,
    category,
    info0: [formatYear(item.year), note].filter(Boolean).join(" · "),
    people: item.philosopher,
  }));

  return (
    <CatalogPage
      domain="philosophy"
      section="experiments"
      title="思想实验"
      description={`${entries.length} 个虚构的情境，用来检验概念和直觉。先在下面的决策树里替电车难题做一次选择，再挑一篇读。`}
      accent={subjectAccent("philosophy")}
      unit="个"
      entries={entries}
    >
      <section className="mb-12" aria-label="电车难题决策树">
        <ThoughtExperimentSection />
      </section>
    </CatalogPage>
  );
}
