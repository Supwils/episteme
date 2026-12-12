import { withCanonicalPath } from "@/lib/article-canonical";
import { bibliographyToJsonLd } from "@/lib/citations";
import { serializeJsonLd } from "@/lib/jsonld";
import { notFound } from "next/navigation";
import { cosmologyKB } from "@/lib/cosmology-kb";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { TableOfContents } from "@/components/TableOfContents";
import { ArticleLayoutWithPlate } from "@/components/article-visuals/ArticleLayoutWithPlate";
import Breadcrumb from "@/components/Breadcrumb";
import { SITE_URL } from "@/lib/constants";
import { redirectIfMerged } from "@/lib/merged-articles";
import { LabInviteCard } from "@/components/domain/LabInviteCard";

interface Props {
  params: Promise<{ slug: string }>;
}

const ACCENT = "#6ea8d8";
const RELATED_LABS = {
  "stellar-evolution": {
    href: "/cosmology/stellar-evolution",
    label: "恒星演化赫罗图",
    tease: "对照两颗恒星的温度和光度，再读它们的等效半径。",
  },
  "宇宙学观测--宇宙距离阶梯": {
    href: "/cosmology/distance-ladder#redshift-distances",
    label: "宇宙距离阶梯实验",
    tease: "改变红移，比较光度距离、角直径距离、共动距离和回溯时间。",
  },
} as const;

export function generateStaticParams() {
  return []; // On-demand SSG: build on first request, then cache until the next deployment
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  redirectIfMerged("/cosmology/knowledge-base", slug);
  const article = cosmologyKB.getArticleBySlug(slug);
  if (!article) notFound();
  const ogImage = `${SITE_URL}/api/og?title=${encodeURIComponent(article.title)}&section=cosmology&description=${encodeURIComponent(article.excerpt)}`;
  return withCanonicalPath(`/cosmology/knowledge-base/${article.slug}`, {
    title: `${article.title} — 宇宙学知识库`,
    description: article.summary ?? article.excerpt,
    openGraph: {
      title: `${article.title} — 宇宙学知识库`,
      description: article.summary ?? article.excerpt,
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
  });
}

export default async function CosmologyKnowledgeArticlePage({ params }: Props) {
  const { slug } = await params;
  redirectIfMerged("/cosmology/knowledge-base", slug);
  const article = cosmologyKB.getArticleBySlug(slug);
  if (!article) notFound();

  const articles = cosmologyKB.getAllArticles();
  const currentIndex = articles.findIndex((item) => item.slug === article.slug);
  const prev = currentIndex > 0 ? articles[currentIndex - 1] : null;
  const next =
    currentIndex >= 0 && currentIndex < articles.length - 1 ? articles[currentIndex + 1] : null;
  const url = `/cosmology/knowledge-base/${article.slug}`;
  const citations = bibliographyToJsonLd(article.content);
  const lab = Object.hasOwn(RELATED_LABS, article.slug)
    ? RELATED_LABS[article.slug as keyof typeof RELATED_LABS]
    : undefined;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    url: `${SITE_URL}${url}`,
    author: { "@type": "Organization", name: "Episteme · 格致" },
    publisher: { "@type": "Organization", name: "Episteme · 格致", url: SITE_URL },
    keywords: article.tags.join(", "),
    ...(citations.length > 0 && { citation: citations }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <ArticleLayoutWithPlate
        domain="cosmology"
        backHref="/cosmology/knowledge-base"
        backLabel="← 返回知识库"
        url={url}
        breadcrumb={
          <Breadcrumb
            items={[
              { label: "宇宙学", href: "/cosmology" },
              { label: "知识库", href: "/cosmology/knowledge-base" },
              { label: article.title },
            ]}
          />
        }
        accent={ACCENT}
        eyebrow={article.category}
        title={article.title}
        lede={article.summary}
        content={article.content}
        tags={article.tags}
        prev={prev ? { href: `/cosmology/knowledge-base/${prev.slug}`, title: prev.title } : null}
        next={next ? { href: `/cosmology/knowledge-base/${next.slug}`, title: next.title } : null}
        sidebar={<TableOfContents accentColor={ACCENT} />}
      >
        <MarkdownRenderer domain="cosmology" content={article.content} accentColor={ACCENT} />
        {lab && <LabInviteCard {...lab} />}
      </ArticleLayoutWithPlate>
    </>
  );
}
