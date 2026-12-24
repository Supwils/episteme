import { notFound } from "next/navigation";
import { withCanonicalPath } from "@/lib/article-canonical";
import { extractExcerpt } from "@/lib/content-utils";
import { getSchoolBySlug, getAllSchools } from "@/lib/schools";
import { thinkerDisplayName } from "@/lib/mdx";
import RelatedContent from "@/components/RelatedContent";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { KeyFiguresSection, RelatedSchoolsSection } from "@/components/school-detail/Sections";
import { SITE_URL } from "@/lib/constants";
import { TableOfContents } from "@/components/TableOfContents";
import { ArticleLayout } from "@/components/ArticleLayout";
import { SidebarCard, SidebarFacts, SidebarLinks } from "@/components/article/SidebarCard";
import { serializeJsonLd, createArticleJsonLd } from "@/lib/jsonld";
import { subjectAccent } from "@/lib/design/domain-accent";

const ACCENT = subjectAccent("philosophy");

export function generateStaticParams() {
  // On-demand ISR: not prerendered at build (dynamicParams defaults to true); renders
  // on first request and is cached. Keeps build output small as content grows.
  return [];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const school = getSchoolBySlug(slug);
  if (!school) notFound();
  return withCanonicalPath(`/philosophy/schools/${slug}`, {
    title: `${school.title} — 哲学流派`,
    description: school.summary ?? extractExcerpt(school.content),
  });
}

export default async function SchoolDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const school = getSchoolBySlug(slug);
  if (!school) notFound();

  const founder = school.founder ?? school.philosopher ?? "";
  const period = school.period ?? "";
  const keyFigures = school.key_figures ?? [];
  const keyFigureLabels = keyFigures.map(thinkerDisplayName);

  const allSchools = getAllSchools();
  const relatedSchools = allSchools
    .filter(
      (other) =>
        other.slug !== slug &&
        (other.era === school.era || other.key_figures?.some((fig) => keyFigures.includes(fig)))
    )
    .slice(0, 4);

  const jsonLd = createArticleJsonLd({
    title: school.title,
    description: extractExcerpt(school.content),
    url: `${SITE_URL}/philosophy/schools/${slug}`,
    keywords: [school.title, school.school ?? "", ...keyFigures, ...school.tags],
  });

  return (
    <ArticleLayout
      backHref="/philosophy/schools"
      url={`/philosophy/schools/${slug}`}
      backLabel="← 返回流派列表"
      accent={ACCENT}
      eyebrow={school.era}
      eyebrowMeta={period ? [period] : undefined}
      title={school.title}
      lede={school.summary}
      content={school.content}
      meta={
        founder || keyFigureLabels.length > 0 ? (
          <>
            {founder ? `创始人：${founder}` : ""}
            {founder && keyFigureLabels.length > 0 ? " · " : ""}
            {keyFigureLabels.join("、")}
          </>
        ) : undefined
      }
      tags={school.tags}
      sidebar={
        <>
          <TableOfContents accentColor={ACCENT} />
          <SidebarCard title="流派信息">
            <SidebarFacts
              rows={[
                ...(founder ? [{ label: "创始人", value: founder }] : []),
                ...(period ? [{ label: "时期", value: period }] : []),
                { label: "时代", value: school.era },
              ]}
            />
          </SidebarCard>

          {relatedSchools.length > 0 && (
            <SidebarCard title="相关流派">
              <SidebarLinks
                links={relatedSchools.map((other) => ({
                  href: `/philosophy/schools/${other.slug}`,
                  title: other.title,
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
      <MarkdownRenderer domain="philosophy" content={school.content} />

      {keyFigures.length > 0 && <KeyFiguresSection figures={keyFigureLabels} />}

      <RelatedSchoolsSection currentSlug={slug} era={school.era} />

      <RelatedContent slug={slug} domain="philosophy" entityId={slug} />
    </ArticleLayout>
  );
}
