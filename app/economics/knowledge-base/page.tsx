import type { Metadata } from "next";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { extractExcerpt } from "@/lib/content-utils";
import { ECONOMICS_ACCENT } from "@/subjects/economics/lib/constants";
import { getAllKnowledgeBase } from "@/subjects/economics/lib/mdx";

export const metadata: Metadata = {
  title: "知识库 — 经济学 — Episteme · 格致",
  description: "外汇、股票、债券、房产、退休规划等实用经济学知识指南",
};

export default function KnowledgeBasePage() {
  const articles = getAllKnowledgeBase().toSorted((a, b) =>
    a.category.localeCompare(b.category, "zh-Hans-CN")
  );

  return (
    <CatalogPage
      domain="economics"
      section="knowledge-base"
      title="知识库"
      description={`${articles.length} 篇贴近日常的经济与金融知识，包括外汇、股票、债券、央行和个人理财。`}
      accent={ECONOMICS_ACCENT}
      entries={articles.map((article) => ({
        slug: article.slug,
        title: article.title,
        titleEn: article.title_en,
        excerpt: article.summary ?? extractExcerpt(article.content, 120),
        tags: article.tags,
        category: article.category,
      }))}
    />
  );
}
