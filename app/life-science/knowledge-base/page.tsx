import type { Metadata } from "next";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { lifeScienceKB } from "@/lib/life-science-kb";

const DESCRIPTION = "分子生物学、遗传学、生物技术、进化机制、医学、生态学——生命科学的深度专题文章";

export const metadata: Metadata = {
  title: "生命科学知识库 — Episteme · 格致",
  description: DESCRIPTION,
  openGraph: {
    title: "生命科学知识库 — Episteme · 格致",
    description: DESCRIPTION,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "生命科学知识库 — Episteme · 格致",
    description: DESCRIPTION,
  },
};

export default function LifeScienceKnowledgeBasePage() {
  const articles = lifeScienceKB.getAllArticles();

  return (
    <CatalogPage
      domain="life-science"
      section="knowledge-base"
      title="知识库"
      description={`${articles.length} 篇专题文章，从分子、细胞和遗传讲到进化、医学和生态，按主题分组。`}
      accent="#5b9e52"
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
