import type { Metadata } from "next";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { extractExcerpt } from "@/lib/content-utils";
import { subjectAccent } from "@/lib/design/domain-accent";
import { getAllKnowledgeBase } from "@/subjects/psychology/lib/mdx";

export const metadata: Metadata = {
  title: "知识库 — 心理学 — Episteme · 格致",
  description: "CBT 自助、正念科学、情绪智力、决策心理学等实用心理学指南。",
  openGraph: {
    title: "知识库 — 心理学 — Episteme · 格致",
    description: "CBT 自助、正念科学、情绪智力、决策心理学等实用心理学指南。",
    type: "website",
  },
};

export default function PsychologyKnowledgeBasePage() {
  const articles = getAllKnowledgeBase();
  const categories = [...new Set(articles.map((article) => article.category || "其他"))].sort();
  const entries = categories.flatMap((category) =>
    articles
      .filter((article) => (article.category || "其他") === category)
      .map((article) => ({
        slug: article.slug,
        title: article.title,
        titleEn: article.title_en,
        excerpt: article.summary ?? extractExcerpt(article.content),
        tags: article.tags,
        category,
      }))
  );

  return (
    <CatalogPage
      domain="psychology"
      section="knowledge-base"
      title="知识库"
      description={`${entries.length} 篇心理学专题，从决策、合作到情绪管理，按分支排列。每篇把研究结论和日常做法放在一起讲。`}
      accent={subjectAccent("psychology")}
      unit="篇"
      entries={entries}
    />
  );
}
