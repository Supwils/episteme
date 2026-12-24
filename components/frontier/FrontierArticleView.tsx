import { subjectAccent } from "@/lib/design/domain-accent";
import { notFound } from "next/navigation";
import { createFrontier, FRONTIER_DOMAIN_CONFIG, type FrontierDomain } from "@/lib/frontier";
import { ArticleLayout } from "@/components/ArticleLayout";
import { SidebarCard, SidebarFacts } from "@/components/article/SidebarCard";
import { TableOfContents } from "@/components/TableOfContents";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import RelatedContent from "@/components/RelatedContent";
import { DomainLabInvite } from "@/components/domain/DomainLabInvite";
import type { Domain } from "@/lib/cross-domain-refs";
import { SITE_URL } from "@/lib/constants";
import { serializeJsonLd, createArticleJsonLd } from "@/lib/jsonld";
import { bibliographyToJsonLd } from "@/lib/citations";

/** Domains that participate in the cross-domain reference graph. */
const CROSS_DOMAINS = new Set<string>([
  "universe-physics",
  "cosmology",
  "mathematics",
  "life-science",
  "philosophy",
  "economics",
  "psychology",
  "human-history",
  "computer-science",
  "political-science",
  "earth-science",
  "medicine",
  "chemistry",
  "arts",
  "literature",
  "law",
  "engineering",
  "sociology",
  "linguistics",
  "religion",
  "anthropology",
  "education",
]);

export function FrontierArticleView({ domain, slug }: { domain: FrontierDomain; slug: string }) {
  const config = FRONTIER_DOMAIN_CONFIG[domain];
  const frontier = createFrontier(domain);
  const article = frontier.getArticleBySlug(slug);
  if (!article) notFound();

  const all = frontier.getAllArticles();
  const currentIndex = all.findIndex((a) => a.slug === article.slug);
  const prev = currentIndex > 0 ? all[currentIndex - 1] : null;
  const next = currentIndex >= 0 && currentIndex < all.length - 1 ? all[currentIndex + 1] : null;
  const accent = subjectAccent(domain);
  const url = `/${domain}/frontier/${article.slug}`;

  const jsonLd = createArticleJsonLd({
    title: article.title,
    description: article.excerpt.trim() || article.titleEn || article.title,
    url: `${SITE_URL}${url}`,
    dateModified: article.updated || undefined,
    keywords: [article.title, article.category, ...article.tags].filter((k): k is string =>
      Boolean(k)
    ),
    citations: bibliographyToJsonLd(article.content),
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <ArticleLayout
        domain={domain}
        backHref={`/${domain}/frontier`}
        url={url}
        backLabel="← 返回研究前沿"
        accent={accent}
        eyebrow={article.category}
        eyebrowMeta={article.horizon ? [article.horizon] : undefined}
        title={article.title}
        titleEn={article.titleEn || undefined}
        content={article.content}
        lede={article.summary}
        tags={article.tags}
        prev={prev ? { href: `/${domain}/frontier/${prev.slug}`, title: prev.title } : null}
        next={next ? { href: `/${domain}/frontier/${next.slug}`, title: next.title } : null}
        sidebar={
          <>
            <TableOfContents accentColor={accent} />
            <SidebarCard title="前沿信息">
              <SidebarFacts
                rows={[
                  { label: "方向", value: article.category },
                  { label: "时间跨度", value: article.horizon },
                  { label: "代表性研究者 / 团队", value: article.researchers.join("、") },
                  { label: "机构 / 实验", value: article.institutions.join("、") },
                  { label: "更新日期", value: article.updated },
                ].filter((row) => row.value)}
              />
            </SidebarCard>
          </>
        }
      >
        <MarkdownRenderer content={article.content} accentColor={accent} domain={domain} />
        <DomainLabInvite domain={domain} section="frontier" slug={article.slug} />
        {CROSS_DOMAINS.has(domain) && (
          <RelatedContent slug={article.slug} domain={domain as Domain} entityId={article.slug} />
        )}
      </ArticleLayout>
    </>
  );
}
