import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleLayout } from "@/components/ArticleLayout";
import { GuideVisual } from "@/components/world-cuisine/GuideVisual";
import { TableOfContents } from "@/components/TableOfContents";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { AtlasBreadcrumb } from "@/components/world-cuisine/AtlasNavigation";
import { bibliographyToJsonLd } from "@/lib/citations";
import { articleDateOnly } from "@/lib/content-utils";
import { SITE_URL } from "@/lib/constants";
import { createArticleJsonLd, serializeJsonLd } from "@/lib/jsonld";
import { buildArticleMetadata } from "@/lib/article-metadata";
import { CUISINE_ACCENT, CUISINE_ROOT, CUISINE_TITLE, guideHref } from "@/lib/world-cuisine";
import { cuisineGuides } from "@/lib/world-cuisine-guides";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const item = cuisineGuides.getBySlug((await params).slug);
  if (!item) return {};
  return buildArticleMetadata({
    path: guideHref(item.slug),
    title: item.title,
    titleTrail: [CUISINE_TITLE],
    description: item.excerpt,
    domain: "world-cuisine",
  });
}

export default async function CuisineGuidePage({ params }: PageProps) {
  const item = cuisineGuides.getBySlug((await params).slug);
  if (!item) notFound();
  const url = guideHref(item.slug);
  const guideIndex = `${CUISINE_ROOT}/guides`;
  const jsonLd = createArticleJsonLd({
    title: item.title,
    description: item.excerpt,
    url: `${SITE_URL}${url}`,
    dateModified: articleDateOnly(item.updated),
    keywords: item.tags,
    citations: bibliographyToJsonLd(item.content),
  });
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <ArticleLayout
        backHref={guideIndex}
        backLabel="← 返回专题文章与食谱"
        breadcrumb={
          <AtlasBreadcrumb
            items={[{ href: guideIndex, label: "专题文章与食谱" }, { label: item.title }]}
          />
        }
        url={url}
        accent={CUISINE_ACCENT}
        eyebrow={item.category}
        title={item.title}
        titleEn={item.titleEn || undefined}
        lede={item.summary}
        content={item.content}
        sidebar={<TableOfContents accentColor={CUISINE_ACCENT} />}
      >
        <MarkdownRenderer
          content={item.content}
          accentColor={CUISINE_ACCENT}
          domain="world-cuisine"
          afterOpeningSection={<GuideVisual slug={item.slug} />}
        />
      </ArticleLayout>
    </>
  );
}
