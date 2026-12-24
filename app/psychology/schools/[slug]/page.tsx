import { notFound } from "next/navigation";
import { withCanonicalPath } from "@/lib/article-canonical";
import { extractExcerpt } from "@/lib/content-utils";
import { readerKeyFigureLabel } from "@/lib/reader-key-figure-label";
import { getSchoolBySlug, getAllSchools } from "@/subjects/psychology/lib/mdx";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { ArticleLayout } from "@/components/ArticleLayout";
import { SidebarCard, SidebarFacts, SidebarLinks } from "@/components/article/SidebarCard";
import { TableOfContents } from "@/components/TableOfContents";
import { subjectAccent } from "@/lib/design/domain-accent";

const ACCENT = subjectAccent("psychology");

export function generateStaticParams() {
  // On-demand ISR: not prerendered at build (dynamicParams defaults to true); renders
  // on first request and is cached. Keeps build output small as content grows.
  return [];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const school = getSchoolBySlug(slug);
  if (!school) notFound();
  return withCanonicalPath(`/psychology/schools/${slug}`, {
    title: `${school.title} — 心理学流派`,
    description: school.summary ?? extractExcerpt(school.content),
  });
}

export default async function SchoolDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const school = getSchoolBySlug(slug);
  if (!school) notFound();

  const allSchools = getAllSchools();
  const related = allSchools.filter((s) => s.slug !== slug && s.era === school.era).slice(0, 4);

  return (
    <ArticleLayout
      backHref="/psychology/schools"
      url={`/psychology/schools/${slug}`}
      backLabel="← 返回流派列表"
      accent={ACCENT}
      eyebrow={school.era}
      eyebrowMeta={school.period ? [school.period] : undefined}
      title={school.title}
      lede={school.summary}
      content={school.content}
      meta={
        <>
          {school.founder && (
            <p className="text-base">
              创始人：<span className="text-fg-primary font-medium">{school.founder}</span>
            </p>
          )}
          {school.key_figures.length > 0 && (
            <p className="mt-3">
              代表人物：
              {school.key_figures
                .map((name) => readerKeyFigureLabel(school.content, name))
                .join("、")}
            </p>
          )}
        </>
      }
      tags={school.tags}
      sidebar={
        <>
          <TableOfContents accentColor={ACCENT} />
          <SidebarCard title="流派信息">
            <SidebarFacts
              rows={[
                ...(school.founder ? [{ label: "创始人", value: school.founder }] : []),
                ...(school.period ? [{ label: "时期", value: school.period }] : []),
                { label: "时代", value: school.era },
              ]}
            />
          </SidebarCard>
          {related.length > 0 && (
            <SidebarCard title="相关流派">
              <SidebarLinks
                links={related.map((s) => ({
                  href: `/psychology/schools/${s.slug}`,
                  title: s.title,
                }))}
              />
            </SidebarCard>
          )}
        </>
      }
    >
      <MarkdownRenderer domain="psychology" content={school.content} />
    </ArticleLayout>
  );
}
