import type { Metadata } from "next";
import { CatalogAction } from "@/components/chrome/CatalogAction";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { getAllConcepts } from "@/lib/concepts";
import { extractExcerpt } from "@/lib/content-utils";
import { thinkerDisplayName } from "@/lib/mdx";
import { subjectAccent } from "@/lib/design/domain-accent";
import { groupByField } from "@/subjects/philosophy/lib/field-groups";

export const metadata: Metadata = {
  title: "哲学概念 — Episteme · 格致",
  description: "从形而上学到逻辑学，探索哲学中最核心的概念与思想工具",
};

export default function ConceptsPage() {
  const entries = groupByField(getAllConcepts()).map(({ item, category, note }) => ({
    slug: item.slug,
    title: item.title,
    titleEn: item.title_en,
    excerpt: item.summary ?? extractExcerpt(item.content),
    tags: item.tags,
    category,
    info0: note,
    people: item.key_figures.map(thinkerDisplayName).join("、"),
  }));

  return (
    <CatalogPage
      domain="philosophy"
      section="concepts"
      title="概念"
      description={`${entries.length} 个读懂哲学论证要先掌握的概念。每篇讲清一个词的意思、来历和争论。`}
      actions={
        <>
          <CatalogAction href="/philosophy/concepts/ethics-spectrum">伦理学光谱</CatalogAction>
          <CatalogAction href="/philosophy/concepts/map">概念图谱</CatalogAction>
          <CatalogAction href="/philosophy/concepts/dialectic-triangle">辩证三角</CatalogAction>
          <CatalogAction href="/philosophy/concepts/virtue-radar">美德雷达</CatalogAction>
          <CatalogAction href="/philosophy/concepts/quiz">哲学测试</CatalogAction>
        </>
      }
      accent={subjectAccent("philosophy")}
      unit="个"
      entries={entries}
    />
  );
}
