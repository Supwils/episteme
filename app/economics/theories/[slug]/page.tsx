import { notFound } from "next/navigation";
import { withCanonicalPath } from "@/lib/article-canonical";
import { getTheoryBySlug, getAllTheories } from "@/subjects/economics/lib/mdx";
import { ECONOMICS_ACCENT, formatPeriod } from "@/subjects/economics/lib/constants";
import { economicsFigureLabel } from "@/subjects/economics/lib/figure-label";
import { SidebarCard, SidebarFacts, SidebarLinks } from "@/components/article/SidebarCard";
import { ArticleLayout } from "@/components/ArticleLayout";
import { TableOfContents } from "@/components/TableOfContents";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { EconomicsSimulationLinks } from "../../EconomicsSimulationLinks";

export function generateStaticParams() {
  // On-demand ISR: not prerendered at build (dynamicParams defaults to true); renders
  // on first request and is cached. Keeps build output small as content grows.
  return [];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const theory = getTheoryBySlug(slug);
  if (!theory) notFound();
  return withCanonicalPath(`/economics/theories/${slug}`, {
    title: `${theory.title} — 经济理论`,
    description:
      theory.summary ?? `${theory.title}（${theory.title_en}）：${theory.key_figures.join("、")}`,
  });
}

export default async function TheoryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const theory = getTheoryBySlug(slug);
  if (!theory) notFound();

  const period = formatPeriod(theory.period);
  const allTheories = getAllTheories();
  const currentIndex = allTheories.findIndex((t) => t.slug === slug);
  const prev = currentIndex > 0 ? allTheories[currentIndex - 1] : null;
  const next = currentIndex < allTheories.length - 1 ? allTheories[currentIndex + 1] : null;

  const related = allTheories
    .filter(
      (t) => t.slug !== slug && (t.category === theory.category || theory.related.includes(t.slug))
    )
    .slice(0, 4);

  return (
    <ArticleLayout
      backHref="/economics/theories"
      url={`/economics/theories/${slug}`}
      backLabel="← 返回理论列表"
      accent={ECONOMICS_ACCENT}
      eyebrow={theory.category}
      eyebrowMeta={period ? [period] : undefined}
      title={theory.title}
      titleEn={theory.title_en}
      lede={theory.summary}
      content={theory.content}
      meta={
        theory.key_figures.length > 0
          ? `代表人物：${theory.key_figures.map((name) => economicsFigureLabel(name, theory.content)).join("、")}`
          : undefined
      }
      tags={theory.tags}
      prev={prev ? { href: `/economics/theories/${prev.slug}`, title: prev.title } : null}
      next={next ? { href: `/economics/theories/${next.slug}`, title: next.title } : null}
      sidebar={
        <>
          <TableOfContents accentColor={ECONOMICS_ACCENT} />
          <SidebarCard title="理论信息">
            <SidebarFacts
              rows={[
                { label: "分类", value: theory.category },
                ...(period ? [{ label: "时期", value: period }] : []),
              ]}
            />
          </SidebarCard>
          {related.length > 0 && (
            <SidebarCard title="相关理论">
              <SidebarLinks
                links={related.map(({ slug: relatedSlug, title }) => ({
                  href: `/economics/theories/${relatedSlug}`,
                  title,
                }))}
              />
            </SidebarCard>
          )}
        </>
      }
    >
      <EconomicsSimulationLinks articlePath={`/economics/theories/${slug}`} />
      <MarkdownRenderer
        domain="economics"
        content={theory.content}
        accentColor={ECONOMICS_ACCENT}
      />
    </ArticleLayout>
  );
}
