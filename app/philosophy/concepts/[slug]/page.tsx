import { notFound } from "next/navigation";
import { withCanonicalPath } from "@/lib/article-canonical";
import { extractExcerpt } from "@/lib/content-utils";
import { getConceptBySlug, getAllConcepts } from "@/lib/concepts";
import { thinkerDisplayName } from "@/lib/mdx";
import RelatedContent from "@/components/RelatedContent";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { SITE_URL } from "@/lib/constants";
import { ArticleLayout } from "@/components/ArticleLayout";
import { SidebarCard, SidebarFacts, SidebarLinks } from "@/components/article/SidebarCard";
import { TableOfContents } from "@/components/TableOfContents";
import { serializeJsonLd, createDefinedTermJsonLd } from "@/lib/jsonld";
import { getNarration } from "@/lib/narration";
import { NarrationButton } from "@/components/narration/NarrationButton";
import { subjectAccent } from "@/lib/design/domain-accent";

const ACCENT = subjectAccent("philosophy");

export function generateStaticParams() {
  return []; // On-demand SSG: build on first request, then cache until the next deployment
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const concept = getConceptBySlug(slug);
  if (!concept) notFound();
  return withCanonicalPath(`/philosophy/concepts/${slug}`, {
    title: `${concept.title}${concept.title_en ? `（${concept.title_en}）` : ""} — 哲学概念`,
    description: concept.summary ?? extractExcerpt(concept.content),
  });
}

export default async function ConceptDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const concept = getConceptBySlug(slug);
  if (!concept) notFound();

  const narration = getNarration("philosophy", "concepts", slug);

  const allConcepts = getAllConcepts();
  const relatedConcepts = allConcepts
    .filter(
      (other) =>
        other.slug !== concept.slug &&
        (other.field === concept.field ||
          other.key_figures.some((fig) => concept.key_figures.includes(fig)))
    )
    .slice(0, 4);

  const jsonLd = createDefinedTermJsonLd({
    name: `${concept.title}${concept.title_en ? `（${concept.title_en}）` : ""}`,
    description: `${concept.field}：${concept.key_figures.join("、")}`,
    url: `${SITE_URL}/philosophy/concepts/${slug}`,
    inDefinedTermSet: "Philosophy Concepts",
    keywords: [
      concept.title,
      concept.title_en,
      concept.field,
      ...concept.key_figures,
      ...concept.tags,
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <ArticleLayout
        backHref="/philosophy/concepts"
        url={`/philosophy/concepts/${slug}`}
        backLabel="← 返回概念列表"
        accent={ACCENT}
        eyebrow={concept.field}
        title={concept.title}
        titleEn={concept.title_en}
        lede={concept.summary}
        content={concept.content}
        meta={
          concept.key_figures.length > 0 ? (
            <>关键人物：{concept.key_figures.map(thinkerDisplayName).join("、")}</>
          ) : undefined
        }
        tags={concept.tags}
        sidebar={
          <>
            <TableOfContents accentColor={ACCENT} />
            <SidebarCard title="概念信息">
              <SidebarFacts
                rows={[
                  { label: "领域", value: concept.field },
                  ...(concept.key_figures.length > 0
                    ? [
                        {
                          label: "关键人物",
                          value: concept.key_figures.map(thinkerDisplayName).join("、"),
                        },
                      ]
                    : []),
                ]}
              />
            </SidebarCard>
            {relatedConcepts.length > 0 && (
              <SidebarCard title="相关概念">
                <SidebarLinks
                  links={relatedConcepts.map((other) => ({
                    href: `/philosophy/concepts/${other.slug}`,
                    title: other.title,
                  }))}
                />
              </SidebarCard>
            )}
          </>
        }
      >
        {narration && (
          <NarrationButton
            id={`philosophy/concepts/${slug}`}
            title={narration.title}
            script={narration.script}
            audioUrl={narration.audioUrl}
            accent={ACCENT}
          />
        )}
        <MarkdownRenderer domain="philosophy" content={concept.content} accentColor={ACCENT} />
        <RelatedContent slug={slug} domain="philosophy" entityId={slug} />
      </ArticleLayout>
    </>
  );
}
