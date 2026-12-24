import { subjectAccent } from "@/lib/design/domain-accent";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { withCanonicalPath } from "@/lib/article-canonical";
import { SidebarCard, SidebarLinks } from "@/components/article/SidebarCard";
import { getAllScientists, getScientistById } from "@/subjects/life-science/lib/scientists";
import { getScientistLine } from "@/subjects/life-science/lib/scientist-quotes";
import { getScientistArticle } from "@/subjects/life-science/lib/scientist-article";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { FadeInSection } from "@/components/FadeInSection";
import { SITE_URL } from "@/lib/constants";
import { serializeJsonLd, createPersonJsonLd } from "@/lib/jsonld";
import SafeRender from "@/components/SafeRender";
import RelatedContent from "@/components/RelatedContent";
import { TableOfContents } from "@/components/TableOfContents";
import { ArticleLayoutWithPlate } from "@/components/article-visuals/ArticleLayoutWithPlate";

type Props = { params: Promise<{ slug: string }> };

const ACCENT = subjectAccent("life-science");

export function generateStaticParams() {
  // On-demand ISR: not prerendered at build (dynamicParams defaults to true); renders
  // on first request and is cached. Keeps build output small as content grows.
  return [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const scientist = getScientistById(slug);
  if (!scientist) notFound();
  const articleLead = getScientistArticle(slug)?.summary;
  const description = articleLead ?? `${scientist.field}。${scientist.keyContribution}`;
  const ogImage = `${SITE_URL}/api/og?title=${encodeURIComponent(scientist.name)}&section=life-science&description=${encodeURIComponent(description)}`;
  return withCanonicalPath(`/life-science/scientists/${slug}`, {
    title: `${scientist.name}（${scientist.nameEn}） — 生命科学`,
    description,
    openGraph: {
      title: `${scientist.name}（${scientist.nameEn}） — 生命科学`,
      description,
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
  });
}

export default async function ScientistDetailPage({ params }: Props) {
  const { slug } = await params;
  const scientist = getScientistById(slug);
  if (!scientist) notFound();

  const line = getScientistLine(scientist.id);
  const article = getScientistArticle(scientist.id);
  const articleBody = article?.body ?? null;
  const allScientists = getAllScientists();
  const related = allScientists
    .filter(
      (s) => s.id !== scientist.id && (s.era === scientist.era || s.field === scientist.field)
    )
    .slice(0, 6);

  const lifespan = scientist.deathYear
    ? `${scientist.birthYear}—${scientist.deathYear}`
    : `${scientist.birthYear}—至今`;

  const jsonLd = createPersonJsonLd({
    name: scientist.name,
    description: article?.summary ?? `${scientist.field}。${scientist.keyContribution}`,
    url: `${SITE_URL}/life-science/scientists/${slug}`,
    birthDate: `${scientist.birthYear}`,
    deathDate: scientist.deathYear ? `${scientist.deathYear}` : undefined,
    jobTitle: scientist.field,
    knowsAbout: [scientist.field, scientist.famousWork],
  });

  return (
    <ArticleLayoutWithPlate
      backHref="/life-science/scientists"
      url={`/life-science/scientists/${slug}`}
      backLabel="← 返回科学家"
      accent={ACCENT}
      eyebrow={scientist.field}
      eyebrowMeta={[scientist.era]}
      title={scientist.name}
      titleEn={scientist.nameEn}
      lede={article?.summary}
      content={articleBody ?? ""}
      meta={<>{lifespan}</>}
      sidebar={
        <>
          <TableOfContents accentColor={ACCENT} />
          {related.length > 0 && (
            <SidebarCard title="相关科学家">
              <SidebarLinks
                links={related.map((other) => ({
                  href: `/life-science/scientists/${other.id}`,
                  title: other.name,
                  note: other.nameEn,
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

      <FadeInSection className="mb-12">
        <h2
          className="font-display text-fg-primary mb-4 text-xl font-semibold"
          id="key-contribution"
        >
          核心贡献
        </h2>
        <p className="text-fg-secondary leading-relaxed">{scientist.keyContribution}</p>
      </FadeInSection>

      <FadeInSection className="mb-12">
        <h2 className="font-display text-fg-primary mb-4 text-xl font-semibold" id="famous-work">
          代表著作
        </h2>
        <p className="text-fg-secondary leading-relaxed">{scientist.famousWork}</p>
      </FadeInSection>

      {articleBody && (
        <FadeInSection className="mb-12">
          <MarkdownRenderer domain="life-science" content={articleBody} accentColor={ACCENT} />
        </FadeInSection>
      )}

      {line && (
        <FadeInSection className="mb-12">
          {line.kind === "paraphrase" ? (
            <p className="text-fg-secondary border-border-strong border-l-2 py-2 pl-6 text-lg leading-relaxed">
              {line.text}
            </p>
          ) : (
            <blockquote className="border-border-strong border-l-2 py-2 pl-6">
              <p className="text-fg-secondary text-lg leading-relaxed">&ldquo;{line.text}&rdquo;</p>
            </blockquote>
          )}
        </FadeInSection>
      )}

      <SafeRender>
        <RelatedContent slug={slug} domain="life-science" entityId={slug} />
      </SafeRender>
    </ArticleLayoutWithPlate>
  );
}
