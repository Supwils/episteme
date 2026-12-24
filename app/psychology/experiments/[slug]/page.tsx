import { notFound } from "next/navigation";
import { withCanonicalPath } from "@/lib/article-canonical";
import { extractExcerpt } from "@/lib/content-utils";
import { getExperimentBySlug, getAllExperiments } from "@/subjects/psychology/lib/mdx";
import { AschFigure } from "@/components/article-visuals/AschFigure";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { ArticleLayoutWithPlate } from "@/components/article-visuals/ArticleLayoutWithPlate";
import { SidebarCard, SidebarFacts, SidebarLinks } from "@/components/article/SidebarCard";
import { TableOfContents } from "@/components/TableOfContents";
import { getNarration } from "@/lib/narration";
import { NarrationButton } from "@/components/narration/NarrationButton";
import { subjectAccent } from "@/lib/design/domain-accent";

const ACCENT = subjectAccent("psychology");

export function generateStaticParams() {
  // On-demand ISR: not prerendered at build (dynamicParams defaults to true); renders
  // on first request and is cached. Keeps build output small as content grows.
  return [];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const experiment = getExperimentBySlug(slug);
  if (!experiment) notFound();
  return withCanonicalPath(`/psychology/experiments/${slug}`, {
    title: `${experiment.title} — 经典实验`,
    description: experiment.summary ?? extractExcerpt(experiment.content),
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

  const narration = getNarration("psychology", "experiments", slug);
  const allExperiments = getAllExperiments();
  const related = allExperiments
    .filter(
      (e) =>
        e.slug !== slug && (e.field === experiment.field || e.researcher === experiment.researcher)
    )
    .slice(0, 4);

  return (
    <ArticleLayoutWithPlate
      backHref="/psychology/experiments"
      url={`/psychology/experiments/${slug}`}
      backLabel="← 返回经典实验"
      accent={ACCENT}
      eyebrow={experiment.field}
      eyebrowMeta={[formatYear(experiment.year)]}
      title={experiment.title}
      titleEn={experiment.title_en}
      lede={experiment.summary}
      content={experiment.content}
      meta={<span className="text-sm">{experiment.researcher}</span>}
      tags={experiment.tags}
      sidebar={
        <>
          <TableOfContents accentColor={ACCENT} />
          <SidebarCard title="实验信息">
            <SidebarFacts
              rows={[
                { label: "领域", value: experiment.field },
                { label: "研究者", value: experiment.researcher },
                { label: "年份", value: formatYear(experiment.year) },
              ]}
            />
          </SidebarCard>
          {related.length > 0 && (
            <SidebarCard title="相关实验">
              <SidebarLinks
                links={related.map((e) => ({
                  href: `/psychology/experiments/${e.slug}`,
                  title: e.title,
                }))}
              />
            </SidebarCard>
          )}
        </>
      }
    >
      {narration && (
        <NarrationButton
          id={`psychology/experiments/${slug}`}
          title={narration.title}
          script={narration.script}
          audioUrl={narration.audioUrl}
          accent={ACCENT}
        />
      )}
      <MarkdownRenderer
        domain="psychology"
        content={experiment.content}
        accentColor={ACCENT}
        afterOpeningSection={slug === "asch-conformity" ? <AschFigure /> : undefined}
      />
    </ArticleLayoutWithPlate>
  );
}
