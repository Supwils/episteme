import type { Metadata } from "next";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import type { SectionListEntry } from "@/components/domain/DomainSectionListBrowser";
import { getAllArticles, orderedEraKeys, type KBArticle } from "@/lib/knowledge-base";
import { HISTORY_ACCENT } from "../accent";

export const metadata: Metadata = {
  title: "知识库 — Episteme · 格致",
  description: "人类历史知识库，涵盖从远古到当代的重大事件、文明与人物",
  openGraph: {
    title: "知识库 — Episteme · 格致",
    description: "人类历史知识库，涵盖从远古到当代的重大事件、文明与人物",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "知识库 — Episteme · 格致",
    description: "人类历史知识库，涵盖从远古到当代的重大事件、文明与人物",
  },
};

function toEntry(article: KBArticle): SectionListEntry {
  // An era folder may hold region folders (古典时期/亚洲/…); without one, the
  // loader's category is only the file name again.
  const region = article.filePath.split("/").length > 2 ? article.category : undefined;
  return {
    slug: article.slug,
    title: article.title,
    excerpt: article.excerpt,
    tags: article.tags,
    category: article.era,
    info0: [article.period, region].filter(Boolean).join(" · ") || undefined,
  };
}

export default function KnowledgePage() {
  const articles = getAllArticles();
  const order = orderedEraKeys(articles.map((article) => article.era));
  const entries = order.flatMap((era) =>
    articles.filter((article) => article.era === era).map(toEntry)
  );

  return (
    <CatalogPage
      domain="human-history"
      section="knowledge"
      title="知识库"
      description="从人类起源到当代世界的长文。先按时代排列，再按制度、思想、科技等专题排列。"
      accent={HISTORY_ACCENT}
      entries={entries}
    />
  );
}
