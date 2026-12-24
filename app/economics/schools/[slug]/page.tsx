import { notFound } from "next/navigation";
import { withCanonicalPath } from "@/lib/article-canonical";
import { getSchoolBySlug, getAllSchools } from "@/subjects/economics/lib/mdx";
import { ECONOMICS_ACCENT, formatPeriod } from "@/subjects/economics/lib/constants";
import { economicsFigureLabel } from "@/subjects/economics/lib/figure-label";
import { SidebarCard, SidebarFacts, SidebarLinks } from "@/components/article/SidebarCard";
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
  const school = getSchoolBySlug(slug);
  if (!school) notFound();
  return withCanonicalPath(`/economics/schools/${slug}`, {
    title: `${school.title} — 经济学派`,
    description: school.summary ?? `${school.title}（${school.title_en}）· ${school.period}`,
  });
}

export default async function SchoolDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const school = getSchoolBySlug(slug);
  if (!school) notFound();

  const allSchools = getAllSchools();
  const currentIndex = allSchools.findIndex((s) => s.slug === slug);
  const prev = currentIndex > 0 ? allSchools[currentIndex - 1] : null;
  const next = currentIndex < allSchools.length - 1 ? allSchools[currentIndex + 1] : null;
  const related = allSchools
    .filter(
      (s) =>
        s.slug !== slug &&
        (s.era === school.era || s.key_figures?.some((f) => school.key_figures.includes(f)))
    )
    .slice(0, 4);

  return (
    <ArticleLayout
      backHref="/economics/schools"
      url={`/economics/schools/${slug}`}
      backLabel="← 返回学派列表"
      accent={ECONOMICS_ACCENT}
      eyebrow={school.era}
      eyebrowMeta={[formatPeriod(school.period)]}
      title={school.title}
      titleEn={school.title_en}
      lede={school.summary}
      content={school.content}
      meta={
        school.key_figures.length > 0
          ? `代表人物：${school.key_figures.map((name) => economicsFigureLabel(name, school.content)).join("、")}`
          : undefined
      }
      prevLabel="上一派"
      nextLabel="下一派"
      prev={prev ? { href: `/economics/schools/${prev.slug}`, title: prev.title } : null}
      next={next ? { href: `/economics/schools/${next.slug}`, title: next.title } : null}
      sidebar={
        <>
          <TableOfContents accentColor={ECONOMICS_ACCENT} />
          <SidebarCard title="学派信息">
            <SidebarFacts
              rows={[
                { label: "时代", value: school.era },
                { label: "时期", value: formatPeriod(school.period) },
                ...(school.founder
                  ? [
                      {
                        label: "创始人",
                        value: economicsFigureLabel(school.founder, school.content),
                      },
                    ]
                  : []),
              ]}
            />
          </SidebarCard>
          {related.length > 0 && (
            <SidebarCard title="相关学派">
              <SidebarLinks
                links={related.map(({ slug: relatedSlug, title }) => ({
                  href: `/economics/schools/${relatedSlug}`,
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
        content={school.content}
        accentColor={ECONOMICS_ACCENT}
      />
    </ArticleLayout>
  );
}
