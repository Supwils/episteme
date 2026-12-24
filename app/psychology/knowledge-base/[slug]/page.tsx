import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { withCanonicalPath } from "@/lib/article-canonical";
import { extractExcerpt } from "@/lib/content-utils";
import { getKnowledgeBaseBySlug, getAllKnowledgeBase } from "@/subjects/psychology/lib/mdx";
import { ArticleLayout } from "@/components/ArticleLayout";
import { SidebarCard, SidebarFacts } from "@/components/article/SidebarCard";
import { TableOfContents } from "@/components/TableOfContents";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { SITE_URL } from "@/lib/constants";
import { serializeJsonLd, createArticleJsonLd } from "@/lib/jsonld";
import { subjectAccent } from "@/lib/design/domain-accent";

const ACCENT = subjectAccent("psychology");

export function generateStaticParams() {
  // On-demand ISR: not prerendered at build (dynamicParams defaults to true); renders
  // on first request and is cached. Keeps build output small as content grows.
  return [];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getKnowledgeBaseBySlug(slug);
  if (!article) notFound();
  return withCanonicalPath(`/psychology/knowledge-base/${slug}`, {
    title: `${article.title} — 知识库 — 心理学`,
    description: article.summary ?? extractExcerpt(article.content),
  });
}

export default async function PsychologyKnowledgeBaseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getKnowledgeBaseBySlug(slug);
  if (!article) notFound();

  const all = getAllKnowledgeBase();
  const i = all.findIndex((a) => a.slug === slug);
  const prev = i > 0 ? all[i - 1]! : null;
  const next = i >= 0 && i < all.length - 1 ? all[i + 1]! : null;

  const jsonLd = createArticleJsonLd({
    title: article.title,
    description: article.title_en || article.title,
    url: `${SITE_URL}/psychology/knowledge-base/${slug}`,
    keywords: [article.title, article.title_en, article.category, ...article.tags],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <ArticleLayout
        backHref="/psychology/knowledge-base"
        url={`/psychology/knowledge-base/${slug}`}
        backLabel="← 返回知识库"
        accent={ACCENT}
        eyebrow={article.category}
        title={article.title}
        titleEn={article.title_en}
        lede={article.summary}
        content={article.content}
        tags={article.tags}
        prev={prev ? { href: `/psychology/knowledge-base/${prev.slug}`, title: prev.title } : null}
        next={next ? { href: `/psychology/knowledge-base/${next.slug}`, title: next.title } : null}
        sidebar={
          <>
            <TableOfContents accentColor={ACCENT} />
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
        <MarkdownRenderer domain="psychology" content={article.content} accentColor={ACCENT} />
      </ArticleLayout>
    </>
  );
}
