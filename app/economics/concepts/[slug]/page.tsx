import { notFound } from "next/navigation";
import { withCanonicalPath } from "@/lib/article-canonical";
import { extractExcerpt } from "@/lib/content-utils";
import { getConceptBySlug, getAllConcepts } from "@/subjects/economics/lib/mdx";
import { ECONOMICS_ACCENT } from "@/subjects/economics/lib/constants";
import { economicsFigureLabel } from "@/subjects/economics/lib/figure-label";
import { SidebarCard, SidebarLinks } from "@/components/article/SidebarCard";
import { ArticleLayout } from "@/components/ArticleLayout";
import { TableOfContents } from "@/components/TableOfContents";
import RelatedContent from "@/components/RelatedContent";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { SupplyDemandChart } from "@/subjects/economics/components/visualizations/SupplyDemandChart";
import { GDPChartSection } from "./GDPChartSection";
import { LorenzCurveSection } from "./LorenzCurveSection";
import { EconomicsSimulationLinks } from "../../EconomicsSimulationLinks";

export function generateStaticParams() {
  // On-demand ISR: not prerendered at build (dynamicParams defaults to true); renders
  // on first request and is cached. Keeps build output small as content grows.
  return [];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const concept = getConceptBySlug(slug);
  if (!concept) notFound();
  return withCanonicalPath(`/economics/concepts/${slug}`, {
    title: `${concept.title} — 经济学概念`,
    description: concept.summary ?? extractExcerpt(concept.content),
  });
}

export default async function ConceptDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const concept = getConceptBySlug(slug);
  if (!concept) notFound();

  const allConcepts = getAllConcepts();
  const currentIndex = allConcepts.findIndex((c) => c.slug === slug);
  const prev = currentIndex > 0 ? allConcepts[currentIndex - 1] : null;
  const next = currentIndex < allConcepts.length - 1 ? allConcepts[currentIndex + 1] : null;
  const others = allConcepts.filter((c) => c.slug !== slug);
  // The article's own choices first; the category only fills what they leave open.
  const related = [
    ...others.filter((c) => concept.related.includes(c.slug)),
    ...others.filter((c) => c.category === concept.category && !concept.related.includes(c.slug)),
  ].slice(0, 4);

  return (
    <ArticleLayout
      backHref="/economics/concepts"
      url={`/economics/concepts/${slug}`}
      backLabel="← 返回概念列表"
      accent={ECONOMICS_ACCENT}
      eyebrow={concept.category}
      title={concept.title}
      titleEn={concept.title_en}
      lede={concept.summary}
      content={concept.content}
      meta={
        concept.key_figures.length > 0
          ? `相关人物：${concept.key_figures.map((name) => economicsFigureLabel(name, concept.content)).join("、")}`
          : undefined
      }
      tags={concept.tags}
      prev={prev ? { href: `/economics/concepts/${prev.slug}`, title: prev.title } : null}
      next={next ? { href: `/economics/concepts/${next.slug}`, title: next.title } : null}
      sidebar={
        <>
          <TableOfContents accentColor={ECONOMICS_ACCENT} />
          {related.length > 0 && (
            <SidebarCard title="相关概念">
              <SidebarLinks
                links={related.map(({ slug: relatedSlug, title }) => ({
                  href: `/economics/concepts/${relatedSlug}`,
                  title,
                }))}
              />
            </SidebarCard>
          )}
        </>
      }
    >
      {slug === "gdp" && <GDPChartSection />}
      {slug === "gini-coefficient" && <LorenzCurveSection />}
      {slug === "elasticity" && (
        <section className="border-border-faint bg-bg-panel mb-12 border p-6">
          <h2 className="text-fg-primary font-display mb-1 text-lg font-semibold tracking-tight">
            交互式供需模型
          </h2>
          <p className="text-fg-secondary mb-6 text-sm">拖动滑块模拟需求/供给冲击，观察均衡变化</p>
          <SupplyDemandChart />
        </section>
      )}
      <EconomicsSimulationLinks articlePath={`/economics/concepts/${slug}`} />
      <MarkdownRenderer
        domain="economics"
        content={concept.content}
        accentColor={ECONOMICS_ACCENT}
      />
      <RelatedContent slug={slug} domain="economics" entityId={slug} />
    </ArticleLayout>
  );
}
