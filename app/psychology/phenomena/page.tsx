import type { Metadata } from "next";
import { CatalogAction } from "@/components/chrome/CatalogAction";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { extractExcerpt } from "@/lib/content-utils";
import { subjectAccent } from "@/lib/design/domain-accent";
import BiasTaxonomy from "@/subjects/psychology/components/visualizations/BiasTaxonomy";
import BrainRegions from "@/subjects/psychology/components/visualizations/BrainRegions";
import DecisionMatrix from "@/subjects/psychology/components/visualizations/DecisionMatrix";
import MemoryCurve from "@/subjects/psychology/components/visualizations/MemoryCurve";
import { getAllPhenomena } from "@/subjects/psychology/lib/mdx";

const CATEGORY_ORDER = ["认知", "社会心理学", "发展心理学", "情绪与人格", "神经科学", "精神分析"];

export const metadata: Metadata = {
  title: "心理现象 — Episteme · 格致",
  description: "认知偏差、社会效应与令人惊奇的心理规律",
};

export default function PhenomenaPage() {
  const phenomena = getAllPhenomena();
  const present = [...new Set(phenomena.map((phenomenon) => phenomenon.category))];
  const categories = [
    ...CATEGORY_ORDER.filter((category) => present.includes(category)),
    ...present.filter((category) => !CATEGORY_ORDER.includes(category)),
  ];
  const entries = categories.flatMap((category) =>
    phenomena
      .filter((phenomenon) => phenomenon.category === category)
      .map((phenomenon) => ({
        slug: phenomenon.slug,
        title: phenomenon.title,
        titleEn: phenomenon.title_en,
        excerpt: phenomenon.summary ?? extractExcerpt(phenomenon.content),
        tags: phenomenon.tags,
        category,
      }))
  );

  return (
    <CatalogPage
      domain="psychology"
      section="phenomena"
      title="心理现象"
      description={`${entries.length} 种心理现象，包括认知偏差、社会影响和记忆规律。每篇讲它怎样被发现、什么时候会出现。`}
      actions={
        <>
          <CatalogAction href="#phenomenon-catalog">跳至现象目录</CatalogAction>
        </>
      }
      accent={subjectAccent("psychology")}
      unit="种"
      entries={entries}
    >
      <div className="mb-12 space-y-12">
        <div className="max-w-4xl">
          <BrainRegions />
        </div>
        <BiasTaxonomy />
        <MemoryCurve />
        <DecisionMatrix />
      </div>
      <h2
        id="phenomenon-catalog"
        tabIndex={-1}
        className="font-display text-fg-primary mb-4 scroll-mt-24 text-2xl font-semibold"
      >
        现象目录
      </h2>
    </CatalogPage>
  );
}
