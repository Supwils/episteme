import { notFound } from "next/navigation";
import { withCanonicalPath } from "@/lib/article-canonical";
import { getExperimentBySlug, getAllExperiments } from "@/lib/experiments";
import RelatedContent from "@/components/RelatedContent";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { SITE_URL } from "@/lib/constants";
import { serializeJsonLd, createArticleJsonLd } from "@/lib/jsonld";
import { ArticleLayout } from "@/components/ArticleLayout";
import { SidebarCard, SidebarFacts, SidebarLinks } from "@/components/article/SidebarCard";
import { TableOfContents } from "@/components/TableOfContents";
import { subjectAccent } from "@/lib/design/domain-accent";

const ACCENT = subjectAccent("philosophy");

export function generateStaticParams() {
  // On-demand ISR: not prerendered at build (dynamicParams defaults to true); renders
  // on first request and is cached. Keeps build output small as content grows.
  return [];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const experiment = getExperimentBySlug(slug);
  if (!experiment) notFound();
  const description =
    experiment.summary ?? `${experiment.philosopher} 的思想实验：${experiment.title_en}`;
  const ogImage = `${SITE_URL}/api/og?title=${encodeURIComponent(experiment.title)}&section=philosophy&description=${encodeURIComponent(description)}`;
  return withCanonicalPath(`/philosophy/experiments/${slug}`, {
    title: `${experiment.title} — 思想实验`,
    description,
    openGraph: {
      title: `${experiment.title} — 思想实验`,
      description,
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
  });
}

function formatYear(year: number): string {
  if (year < 0) return `公元前 ${Math.abs(year)} 年`;
  return `${year} 年`;
}

export default async function ExperimentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const experiment = getExperimentBySlug(slug);
  if (!experiment) notFound();

  const allExperiments = getAllExperiments();
  const relatedExperiments = allExperiments
    .filter(
      (other) =>
        other.slug !== slug &&
        (other.field === experiment.field || other.philosopher === experiment.philosopher)
    )
    .slice(0, 4);

  const jsonLd = createArticleJsonLd({
    title: `${experiment.title}（${experiment.title_en}）`,
    description: `${experiment.philosopher} 的思想实验：${experiment.title_en}`,
    url: `${SITE_URL}/philosophy/experiments/${slug}`,
    keywords: [
      experiment.title,
      experiment.title_en,
      experiment.field,
      experiment.philosopher,
      ...experiment.tags,
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <ArticleLayout
        backHref="/philosophy/experiments"
        url={`/philosophy/experiments/${slug}`}
        backLabel="← 返回思想实验"
        accent={ACCENT}
        eyebrow={experiment.field}
        eyebrowMeta={[formatYear(experiment.year)]}
        title={experiment.title}
        titleEn={experiment.title_en}
        lede={experiment.summary}
        content={experiment.content}
        meta={<span className="text-sm">{experiment.philosopher}</span>}
        tags={experiment.tags}
        sidebar={
          <>
            <TableOfContents accentColor={ACCENT} />
            <SidebarCard title="实验信息">
              <SidebarFacts
                rows={[
                  { label: "领域", value: experiment.field },
                  { label: "提出者", value: experiment.philosopher },
                  { label: "年份", value: formatYear(experiment.year) },
                ]}
              />
            </SidebarCard>
            {relatedExperiments.length > 0 && (
              <SidebarCard title="相关实验">
                <SidebarLinks
                  links={relatedExperiments.map((other) => ({
                    href: `/philosophy/experiments/${other.slug}`,
                    title: other.title,
                  }))}
                />
              </SidebarCard>
            )}
          </>
        }
      >
        <MarkdownRenderer domain="philosophy" content={experiment.content} accentColor={ACCENT} />
        <RelatedContent slug={slug} domain="philosophy" entityId={slug} />
      </ArticleLayout>
    </>
  );
}
