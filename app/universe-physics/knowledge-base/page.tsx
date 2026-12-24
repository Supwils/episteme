import type { Metadata } from "next";
import { CatalogAction } from "@/components/chrome/CatalogAction";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { universePhysicsKB } from "@/lib/universe-physics-kb";

const DESCRIPTION =
  "经典力学、电磁学、热力学、相对论、量子物理与前沿物理——从牛顿到标准模型的深度专题文章";

export const metadata: Metadata = {
  title: "物理学知识库 — Episteme · 格致",
  description: DESCRIPTION,
  openGraph: {
    title: "物理学知识库 — Episteme · 格致",
    description: DESCRIPTION,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "物理学知识库 — Episteme · 格致",
    description: DESCRIPTION,
  },
};

export default function PhysicsKnowledgeBasePage() {
  const articles = universePhysicsKB.getAllArticles();

  return (
    <CatalogPage
      domain="universe-physics"
      section="knowledge-base"
      title="知识库"
      description={`${articles.length} 篇专题文章，从力学、电磁学和热学讲到相对论、量子物理，按主题分组。`}
      actions={<CatalogAction href="/universe-physics/frontier">研究前沿</CatalogAction>}
      accent="#6a6fd0"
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
