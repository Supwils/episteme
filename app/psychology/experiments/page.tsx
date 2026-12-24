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

export default function ExperimentsPage() {
  const entries = getAllExperiments().map((experiment) => ({
    slug: experiment.slug,
    title: experiment.title,
    titleEn: experiment.title_en,
    excerpt: experiment.summary ?? extractExcerpt(experiment.content),
    tags: experiment.tags,
    category: `${Math.floor(experiment.year / 10) * 10} 年代`,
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
