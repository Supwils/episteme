import { notFound } from "next/navigation";
import { withCanonicalPath } from "@/lib/article-canonical";
import { readerKeyFigureLabel } from "@/lib/reader-key-figure-label";
import { getDebateBySlug, getAllDebates } from "@/subjects/psychology/lib/mdx";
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
  const debate = getDebateBySlug(slug);
  if (!debate) notFound();
  const description =
    debate.summary ?? `${debate.topic}。关键人物：${debate.key_figures.join("、")}`;
  return withCanonicalPath(`/psychology/debates/${slug}`, {
    title: `${debate.title} — 经典论辩`,
    description,
    openGraph: { title: `${debate.title} — 经典论辩`, description },
  });
}

export default async function DebateDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const debate = getDebateBySlug(slug);
  if (!debate) notFound();

  const allDebates = getAllDebates();
  const related = allDebates
    .filter((d) => d.slug !== slug && d.tags.some((tag) => debate.tags.includes(tag)))
    .slice(0, 4);

  return (
    <ArticleLayout
      backHref="/psychology/debates"
      url={`/psychology/debates/${slug}`}
      backLabel="← 返回经典论辩"
      accent={ACCENT}
      eyebrow={debate.era}
      title={debate.title}
      lede={debate.summary}
      content={debate.content}
      meta={
        <>
          {debate.topic && <p className="text-sm">{debate.topic}</p>}
          {debate.key_figures.length > 0 && (
            <p className="mt-3">
              关键人物：
              {debate.key_figures
                .map((name) => readerKeyFigureLabel(debate.content, name))
                .join("、")}
            </p>
          )}
        </>
      }
      tags={debate.tags}
      sidebar={
        <>
          <TableOfContents accentColor={ACCENT} />
          <SidebarCard title="论辩信息">
            <SidebarFacts
              rows={[
                { label: "时代", value: debate.era },
                ...(debate.topic ? [{ label: "核心论题", value: debate.topic }] : []),
                ...(debate.key_figures.length > 0
                  ? [
                      {
                        label: "关键人物",
                        value: debate.key_figures
                          .map((name) => readerKeyFigureLabel(debate.content, name))
                          .join("、"),
                      },
                    ]
                  : []),
              ]}
            />
          </SidebarCard>
          {related.length > 0 && (
            <SidebarCard title="相关论辩">
              <SidebarLinks
                links={related.map((d) => ({
                  href: `/psychology/debates/${d.slug}`,
                  title: d.title,
                }))}
              />
            </SidebarCard>
          )}
        </>
      }
    >
      <MarkdownRenderer domain="psychology" content={debate.content} accentColor={ACCENT} />
    </ArticleLayout>
  );
}
