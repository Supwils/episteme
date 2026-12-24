import { notFound } from "next/navigation";
import { withCanonicalPath } from "@/lib/article-canonical";
import { extractExcerpt } from "@/lib/content-utils";
import { ECONOMICS_ACCENT } from "@/subjects/economics/lib/constants";
import { getKnowledgeBaseBySlug, getAllKnowledgeBase } from "@/subjects/economics/lib/mdx";
import { SidebarCard, SidebarFacts } from "@/components/article/SidebarCard";
import { ArticleLayout } from "@/components/ArticleLayout";
import { TableOfContents } from "@/components/TableOfContents";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";

export function generateStaticParams() {
  // On-demand ISR: not prerendered at build (dynamicParams defaults to true); renders
  // on first request and is cached. Keeps build output small as content grows.
  return [];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getKnowledgeBaseBySlug(slug);
  if (!article) notFound();
  return withCanonicalPath(`/economics/knowledge-base/${slug}`, {
    title: `${article.title} — 知识库 — 经济学`,
    description: article.summary ?? extractExcerpt(article.content),
  });
}

export default async function KnowledgeBaseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getKnowledgeBaseBySlug(slug);
  if (!article) notFound();

  const allArticles = getAllKnowledgeBase();
  const currentIndex = allArticles.findIndex((a) => a.slug === slug);
  const prev = currentIndex > 0 ? allArticles[currentIndex - 1] : null;
  const next = currentIndex < allArticles.length - 1 ? allArticles[currentIndex + 1] : null;

  return (
    <ArticleLayout
      backHref="/economics/knowledge-base"
      url={`/economics/knowledge-base/${slug}`}
      backLabel="← 返回知识库"
      accent={ECONOMICS_ACCENT}
      eyebrow={article.category}
      title={article.title}
      titleEn={article.title_en}
      lede={article.summary}
      content={article.content}
      tags={article.tags}
      prev={prev ? { href: `/economics/knowledge-base/${prev.slug}`, title: prev.title } : null}
      next={next ? { href: `/economics/knowledge-base/${next.slug}`, title: next.title } : null}
      sidebar={
        <>
          <TableOfContents accentColor={ECONOMICS_ACCENT} />
          <SidebarCard title="文章信息">
            <SidebarFacts
              rows={[
                { label: "分类", value: article.category },
                ...(article.updated ? [{ label: "更新日期", value: article.updated }] : []),
              ]}
            />
          </SidebarCard>
        </>
      }
    >
      <MarkdownRenderer
        domain="economics"
        content={article.content}
        accentColor={ECONOMICS_ACCENT}
      />
    </ArticleLayout>
  );
}
