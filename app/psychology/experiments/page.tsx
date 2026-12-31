import type { Metadata } from "next";
import { CatalogAction } from "@/components/chrome/CatalogAction";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { extractExcerpt } from "@/lib/content-utils";
import { subjectAccent } from "@/lib/design/domain-accent";
import StroopEffect from "@/subjects/psychology/components/visualizations/StroopEffect";
import { getAllExperiments } from "@/subjects/psychology/lib/mdx";

export const metadata: Metadata = {
  title: "经典实验 — Episteme · 格致",
  description: "改变心理学进程的里程碑实验与发现",
};

const MIN_PER_PERIOD = 3;
const decadeOf = (year: number) => Math.floor(year / 10) * 10;

/** Decade labels, with the sparse early decades joined so no heading stands over one card. */
function periodLabels(years: number[]): Map<number, string> {
  const labels = new Map<number, string>();
  const decades = [...new Set(years.map(decadeOf))].sort((a, b) => a - b);
  let period: number[] = [];
  for (const decade of decades) {
    period.push(decade);
    const size = years.filter((year) => period.includes(decadeOf(year))).length;
    if (size < MIN_PER_PERIOD && decade !== decades.at(-1)) continue;
    const label = period.length > 1 ? `${period[0]}–${period.at(-1)} 年代` : `${period[0]} 年代`;
    for (const member of period) labels.set(member, label);
    period = [];
  }
  return labels;
}

export default function ExperimentsPage() {
  const experiments = getAllExperiments();
  const periods = periodLabels(experiments.map(({ year }) => year));
  const entries = experiments.map((experiment) => ({
    slug: experiment.slug,
    title: experiment.title,
    titleEn: experiment.title_en,
    excerpt: experiment.summary ?? extractExcerpt(experiment.content),
    tags: experiment.tags,
    category: periods.get(decadeOf(experiment.year))!,
    info0: [`${experiment.year} 年`, experiment.field].filter(Boolean).join(" · "),
    people: experiment.researcher,
  }));

  return (
    <CatalogPage
      domain="psychology"
      section="experiments"
      title="经典实验"
      description={`${entries.length} 项心理学实验，按年代排列。每篇讲怎么做的、得出了什么，后来能不能重复。`}
      actions={
        <>
          <CatalogAction href="#experiment-catalog">跳至实验目录</CatalogAction>
        </>
      }
      accent={subjectAccent("psychology")}
      unit="项"
      entries={entries}
    >
      <div className="mb-12">
        <StroopEffect />
      </div>
      <h2
        id="experiment-catalog"
        tabIndex={-1}
        className="font-display text-fg-primary mb-4 scroll-mt-24 text-2xl font-semibold"
      >
        实验目录
      </h2>
    </CatalogPage>
  );
}
