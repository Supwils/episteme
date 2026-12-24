import { notFound } from "next/navigation";
import { withCanonicalPath } from "@/lib/article-canonical";
import { getEconomistBySlug, getAllEconomists } from "@/subjects/economics/lib/mdx";
import { ECONOMICS_ACCENT } from "@/subjects/economics/lib/constants";
import { SidebarCard, SidebarFacts, SidebarLinks } from "@/components/article/SidebarCard";
import { ArticleLayout } from "@/components/ArticleLayout";
import { TableOfContents } from "@/components/TableOfContents";
import RelatedContent from "@/components/RelatedContent";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";

export function generateStaticParams() {
  // On-demand ISR: not prerendered at build (dynamicParams defaults to true); renders
  // on first request and is cached. Keeps build output small as content grows.
  return [];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const economist = getEconomistBySlug(slug);
  if (!economist) notFound();
  return withCanonicalPath(`/economics/economists/${slug}`, {
    title: `${economist.title} — 经济学家`,
    description:
      economist.summary ??
      `${economist.title}（${economist.name_en}）：${economist.school}。${economist.tags.join("、")}`,
  });
}

export default async function EconomistDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const economist = getEconomistBySlug(slug);
  if (!economist) notFound();

  const allEconomists = getAllEconomists();
  const currentIndex = allEconomists.findIndex((e) => e.slug === slug);
  const prev = currentIndex > 0 ? allEconomists[currentIndex - 1] : null;
  const next = currentIndex < allEconomists.length - 1 ? allEconomists[currentIndex + 1] : null;

  const related = allEconomists
    .filter(
      (e) =>
        e.slug !== slug &&
        (e.era === economist.era ||
          e.school === economist.school ||
          economist.related.includes(e.slug))
    )
    .slice(0, 4);

  return (
    <ArticleLayout
      backHref="/economics/economists"
      url={`/economics/economists/${slug}`}
      backLabel="← 返回经济学家"
      accent={ECONOMICS_ACCENT}
      eyebrow={economist.era}
      eyebrowMeta={[economist.years]}
      title={economist.title}
      titleEn={economist.name_en}
      lede={economist.summary}
      content={economist.content}
      meta={
        <>
          <p>{[economist.school, economist.nobel && "诺贝尔奖"].filter(Boolean).join(" · ")}</p>
          {economist.key_contributions.length > 0 && (
            <div className="mt-4">
              <p className="text-fg-muted mb-2 text-sm">主要贡献</p>
              <ul className="text-fg-secondary list-inside list-disc space-y-1 text-sm">
                {economist.key_contributions.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          )}
        </>
      }
      tags={economist.tags}
      prevLabel="上一位"
      nextLabel="下一位"
      prev={prev ? { href: `/economics/economists/${prev.slug}`, title: prev.title } : null}
      next={next ? { href: `/economics/economists/${next.slug}`, title: next.title } : null}
      sidebar={
        <>
          <TableOfContents accentColor={ECONOMICS_ACCENT} />
          <SidebarCard title="经济学家信息">
            <SidebarFacts
              rows={[
                { label: "时代", value: economist.era },
                { label: "学派", value: economist.school },
                { label: "生卒年", value: economist.years },
              ]}
            />
          </SidebarCard>
          {related.length > 0 && (
            <SidebarCard title="相关经济学家">
              <SidebarLinks
                links={related.map(({ slug: relatedSlug, title }) => ({
                  href: `/economics/economists/${relatedSlug}`,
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
        content={economist.content}
        accentColor={ECONOMICS_ACCENT}
      />
      <RelatedContent slug={slug} domain="economics" entityId={slug} />
    </ArticleLayout>
  );
}
