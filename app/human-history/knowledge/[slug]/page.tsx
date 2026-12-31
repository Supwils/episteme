import { withCanonicalPath } from "@/lib/article-canonical";
import { serializeJsonLd } from "@/lib/jsonld";
import { notFound } from "next/navigation";
import { getAllArticles, getArticleBySlug } from "@/lib/knowledge-base";
import { SITE_URL } from "@/lib/constants";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { ArticleLayout } from "@/components/ArticleLayout";
import { SidebarCard, SidebarFacts } from "@/components/article/SidebarCard";
import { TableOfContents } from "@/components/TableOfContents";
import { redirectIfMerged } from "@/lib/merged-articles";
import { HISTORY_ACCENT } from "../../accent";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return []; // On-demand SSG: build on first request, then cache until the next deployment
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  redirectIfMerged("/human-history/knowledge", slug);
  const article = getArticleBySlug(slug);
  if (!article) notFound();
  const description = article.summary ?? article.excerpt;
  const ogImage = `${SITE_URL}/api/og?title=${encodeURIComponent(article.title)}&section=human-history&description=${encodeURIComponent(description)}`;
  return withCanonicalPath(`/human-history/knowledge/${slug}`, {
    title: `${article.title} — 知识库`,
    description,
    openGraph: {
      title: `${article.title} — 知识库`,
      description,
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
  });
}

/** Rewrites the corpus's file-relative `.md` links to routes; an unknown target keeps its label. */
function resolveFileLinks(content: string, resolveLink: (target: string) => string | null) {
  return content.replace(
    /(?<!!)\[([^\]]+)\]\(((?!https?:)[^)\s]+\.md)\)/g,
    (_, label: string, target: string) => {
      const href = resolveLink(target);
      return href ? `[${label}](${href})` : label;
    }
  );
}

export default async function KnowledgeArticlePage({ params }: Props) {
  const { slug } = await params;
  redirectIfMerged("/human-history/knowledge", slug);
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const allSlugs = new Set(getAllArticles().map((a) => a.slug));
  const currentDir = article.filePath.includes("/")
    ? article.filePath.slice(0, article.filePath.lastIndexOf("/"))
    : "";
  const resolveLink = (target: string): string | null => {
    const stack = currentDir ? currentDir.split("/") : [];
    for (const seg of target.replace(/\.md$/, "").split("/")) {
      if (seg === "..") stack.pop();
      else if (seg && seg !== ".") stack.push(seg);
    }
    const exact = stack.join("--");
    if (allSlugs.has(exact)) return `/human-history/knowledge/${exact}`;
    const base = target.replace(/\.md$/, "").split("/").pop()!;
    const matches = [...allSlugs].filter((s) => s === base || s.endsWith(`--${base}`));
    return matches.length === 1 ? `/human-history/knowledge/${matches[0]}` : null;
  };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary ?? article.excerpt,
    url: `${SITE_URL}/human-history/knowledge/${slug}`,
    author: {
      "@type": "Organization",
      name: "Episteme · 格致",
    },
    publisher: {
      "@type": "Organization",
      name: "Episteme · 格致",
      url: SITE_URL,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/human-history/knowledge/${slug}`,
    },
    ...(article.updated ? { dateModified: article.updated } : {}),
    keywords: article.tags?.join(", ") || "",
  };

  const inRegionFolder = article.filePath.split("/").length > 2;
  const facts = [
    { label: "分类", value: article.eraLabel },
    { label: "时期", value: article.period },
    { label: "地区", value: inRegionFolder ? article.category : undefined },
    { label: "更新日期", value: article.updated },
  ].filter((row) => row.value);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleJsonLd) }}
      />
      <ArticleLayout
        backHref="/human-history/knowledge"
        backLabel="← 返回知识库"
        url={`/human-history/knowledge/${article.slug}`}
        accent={HISTORY_ACCENT}
        eyebrow={article.eraLabel}
        eyebrowMeta={article.period ? [article.period] : undefined}
        title={article.title}
        lede={article.summary}
        content={article.content}
        tags={article.tags}
        sidebar={
          <>
            <TableOfContents accentColor={HISTORY_ACCENT} />
            <SidebarCard title="条目信息">
              <SidebarFacts rows={facts} />
            </SidebarCard>
          </>
        }
      >
        <MarkdownRenderer
          domain="human-history"
          content={resolveFileLinks(article.content, resolveLink)}
          accentColor={HISTORY_ACCENT}
        />
      </ArticleLayout>
    </>
  );
}
