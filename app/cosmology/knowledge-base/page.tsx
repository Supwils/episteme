import type { Metadata } from "next";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { cosmologyKB } from "@/lib/cosmology-kb";

const DESCRIPTION =
  "大爆炸、宇宙微波背景、暗物质与暗能量、引力波天文学、恒星核合成、系外行星探测——宇宙学的深度专题文章";

export const metadata: Metadata = {
  title: "宇宙学知识库 — Episteme · 格致",
  description: DESCRIPTION,
  openGraph: {
    title: "宇宙学知识库 — Episteme · 格致",
    description: DESCRIPTION,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "宇宙学知识库 — Episteme · 格致",
    description: DESCRIPTION,
  },
};

export default function CosmologyKnowledgeBasePage() {
  const articles = cosmologyKB.getAllArticles();

  return (
    <CatalogPage
      domain="cosmology"
      section="knowledge-base"
      title="知识库"
      description={`${articles.length} 篇专题文章，讲大爆炸、宇宙微波背景、暗物质、引力波和恒星的一生，也讲天文学家怎样得到这些结论。`}
      accent="#4f7fd0"
      entries={articles.map((article) => ({
        slug: article.slug,
        title: article.title,
        excerpt: article.excerpt,
        tags: article.tags,
        category: article.category,
      }))}
    />
  );
}
