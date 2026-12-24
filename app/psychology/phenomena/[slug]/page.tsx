import { notFound } from "next/navigation";
import { withCanonicalPath } from "@/lib/article-canonical";
import { extractExcerpt } from "@/lib/content-utils";
import { bibliographyToJsonLd } from "@/lib/citations";
import { SITE_URL } from "@/lib/constants";
import { createArticleJsonLd, serializeJsonLd } from "@/lib/jsonld";
import { readerKeyFigureLabel } from "@/lib/reader-key-figure-label";
import {
  getAllPhenomena,
  getPhenomenonBySlug,
  publishedPhenomenonLastModified,
} from "@/subjects/psychology/lib/mdx/phenomena";
import { DomainLabInvite } from "@/components/domain/DomainLabInvite";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { ArticleLayout } from "@/components/ArticleLayout";
import { SidebarCard, SidebarFacts, SidebarLinks } from "@/components/article/SidebarCard";
import { TableOfContents } from "@/components/TableOfContents";
import { AttachmentStyles, SequenceExperiment } from "./PhenomenonInteractives";
import { subjectAccent } from "@/lib/design/domain-accent";

const ACCENT = subjectAccent("psychology");

export function generateStaticParams() {
  // On-demand ISR: not prerendered at build (dynamicParams defaults to true); renders
  // on first request and is cached. Keeps build output small as content grows.
  return [];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const phenomenon = getPhenomenonBySlug(slug);
  if (!phenomenon) notFound();
  return withCanonicalPath(`/psychology/phenomena/${slug}`, {
    title: `${phenomenon.title} — 心理现象`,
    description: phenomenon.summary ?? extractExcerpt(phenomenon.content),
  });
}

export default async function PhenomenonDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const phenomenon = getPhenomenonBySlug(slug);
  if (!phenomenon) notFound();

  const allPhenomena = getAllPhenomena();
  const related = allPhenomena
    .filter(
      (p) =>
        p.slug !== slug &&
        (p.category === phenomenon.category ||
          p.key_figures.some((f) => phenomenon.key_figures.includes(f)))
    )
    .slice(0, 4);

  const jsonLd = createArticleJsonLd({
    title: phenomenon.title,
    description: phenomenon.summary ?? extractExcerpt(phenomenon.content),
    url: `${SITE_URL}/psychology/phenomena/${slug}`,
    dateModified: publishedPhenomenonLastModified(phenomenon),
    keywords: phenomenon.tags,
    citations: bibliographyToJsonLd(phenomenon.content),
  });

  return (
    <ArticleLayout
      backHref="/psychology/phenomena"
      url={`/psychology/phenomena/${slug}`}
      backLabel="← 返回心理现象"
      accent={ACCENT}
      eyebrow={phenomenon.category}
      title={phenomenon.title}
      titleEn={phenomenon.title_en}
      lede={phenomenon.summary}
      content={phenomenon.content}
      meta={
        phenomenon.key_figures.length > 0 ? (
          <>
            关键人物：
            {phenomenon.key_figures
              .map((name) => readerKeyFigureLabel(phenomenon.content, name))
              .join("、")}
          </>
        ) : undefined
      }
      tags={phenomenon.tags}
      sidebar={
        <>
          <TableOfContents accentColor={ACCENT} />
          <SidebarCard title="现象信息">
            <SidebarFacts
              rows={[
                { label: "类别", value: phenomenon.category },
                ...(phenomenon.key_figures.length > 0
                  ? [
                      {
                        label: "关键人物",
                        value: phenomenon.key_figures
                          .map((name) => readerKeyFigureLabel(phenomenon.content, name))
                          .join("、"),
                      },
                    ]
                  : []),
              ]}
            />
          </SidebarCard>
          {related.length > 0 && (
            <SidebarCard title="相关现象">
              <SidebarLinks
                links={related.map((p) => ({
                  href: `/psychology/phenomena/${p.slug}`,
                  title: p.title,
                }))}
              />
            </SidebarCard>
          )}
        </>
      }
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      {slug === "attachment-styles" && <AttachmentStyles />}
      <MarkdownRenderer
        domain="psychology"
        content={phenomenon.content}
        accentColor={ACCENT}
        afterOpeningSection={slug === "confirmation-bias" ? <SequenceExperiment /> : undefined}
      />
      <DomainLabInvite domain="psychology" section="phenomena" slug={slug} />
    </ArticleLayout>
  );
}
