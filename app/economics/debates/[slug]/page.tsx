import { notFound } from "next/navigation";
import { withCanonicalPath } from "@/lib/article-canonical";
import { extractExcerpt } from "@/lib/content-utils";
import { getDebateBySlug, getAllDebates } from "@/subjects/economics/lib/mdx";
import { ECONOMICS_ACCENT, formatPeriod } from "@/subjects/economics/lib/constants";
import { economicsFigureLabel } from "@/subjects/economics/lib/figure-label";
import { SidebarCard, SidebarLinks } from "@/components/article/SidebarCard";
import { ArticleLayout } from "@/components/ArticleLayout";
import { TableOfContents } from "@/components/TableOfContents";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";

export function generateStaticParams() {
  // On-demand ISR: not prerendered at build (dynamicParams defaults to true); renders
  // on first request and is cached. Keeps build output small as content grows.
  return [];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const debate = getDebateBySlug(slug);
  if (!debate) notFound();
  return withCanonicalPath(`/economics/debates/${slug}`, {
    title: `${debate.title} — 经济学辩论`,
    description: debate.summary ?? extractExcerpt(debate.content),
  });
}

export default async function DebateDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const debate = getDebateBySlug(slug);
  if (!debate) notFound();

  const allDebates = getAllDebates();
  const currentIndex = allDebates.findIndex((d) => d.slug === slug);
  const prev = currentIndex > 0 ? allDebates[currentIndex - 1] : null;
  const next = currentIndex < allDebates.length - 1 ? allDebates[currentIndex + 1] : null;
  const others = allDebates.filter((d) => d.slug !== slug).slice(0, 4);

  return (
    <ArticleLayout
      backHref="/economics/debates"
      url={`/economics/debates/${slug}`}
      backLabel="← 返回大争论"
      accent={ECONOMICS_ACCENT}
      eyebrow="大争论"
      eyebrowMeta={[formatPeriod(debate.period)]}
      title={debate.title}
      titleEn={debate.title_en}
      lede={debate.summary}
      content={debate.content}
      meta={
        debate.key_figures.length > 0
          ? `关键人物：${debate.key_figures.map((name) => economicsFigureLabel(name, debate.content)).join("、")}`
          : undefined
      }
      prevLabel="上一场"
      nextLabel="下一场"
      prev={prev ? { href: `/economics/debates/${prev.slug}`, title: prev.title } : null}
      next={next ? { href: `/economics/debates/${next.slug}`, title: next.title } : null}
      sidebar={
        <>
          <TableOfContents accentColor={ECONOMICS_ACCENT} />
          {others.length > 0 && (
            <SidebarCard title="其他争论">
              <SidebarLinks
                links={others.map(({ slug: otherSlug, title }) => ({
                  href: `/economics/debates/${otherSlug}`,
                  title,
                }))}
              />
            </SidebarCard>
          )}
        </>
      }
    >
      <MarkdownRenderer
        domain="economics"
        content={debate.content}
        accentColor={ECONOMICS_ACCENT}
      />
    </ArticleLayout>
  );
}
