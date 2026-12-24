import { notFound } from "next/navigation";
import { withCanonicalPath } from "@/lib/article-canonical";
import { getTheoristBySlug, getAllTheorists } from "@/subjects/psychology/lib/mdx";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { ArticleLayout } from "@/components/ArticleLayout";
import { SidebarCard, SidebarFacts, SidebarLinks } from "@/components/article/SidebarCard";
import { TableOfContents } from "@/components/TableOfContents";
import { MaslowHierarchy } from "./TheoristInteractives";
import { subjectAccent } from "@/lib/design/domain-accent";

const ACCENT = subjectAccent("psychology");

export function generateStaticParams() {
  // On-demand ISR: not prerendered at build (dynamicParams defaults to true); renders
  // on first request and is cached. Keeps build output small as content grows.
  return [];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const theorist = getTheoristBySlug(slug);
  if (!theorist) notFound();
  const description = theorist.summary ?? `${theorist.school}。${theorist.tags.join("、")}`;
  return withCanonicalPath(`/psychology/theorists/${slug}`, {
    title: `${theorist.title} — 心理学`,
    description,
    openGraph: { title: `${theorist.title} — 心理学`, description },
  });
}

export default async function TheoristDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const theorist = getTheoristBySlug(slug);
  if (!theorist) notFound();

  const allTheorists = getAllTheorists();
  const related = allTheorists
    .filter((t) => t.slug !== slug && (t.era === theorist.era || t.school === theorist.school))
    .slice(0, 4);

  return (
    <ArticleLayout
      backHref="/psychology/theorists"
      url={`/psychology/theorists/${slug}`}
      backLabel="← 返回心理学家"
      accent={ACCENT}
      eyebrow={theorist.era}
      eyebrowMeta={theorist.years ? [theorist.years] : undefined}
      title={theorist.title}
      titleEn={theorist.name_en}
      lede={theorist.summary}
      content={theorist.content}
      meta={
        <>
          <p className="text-sm">{theorist.school}</p>
          {theorist.key_contributions.length > 0 && (
            <div className="mt-4">
              <p className="text-fg-muted mb-2 text-sm">主要贡献</p>
              <ul className="text-fg-secondary list-inside list-disc space-y-1 text-sm">
                {theorist.key_contributions.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          )}
        </>
      }
      tags={theorist.tags}
      sidebar={
        <>
          <TableOfContents accentColor={ACCENT} />
          <SidebarCard title="人物信息">
            <SidebarFacts
              rows={[
                { label: "时代", value: theorist.era },
                { label: "学派", value: theorist.school },
                ...(theorist.years ? [{ label: "生卒年", value: theorist.years }] : []),
              ]}
            />
          </SidebarCard>
          {related.length > 0 && (
            <SidebarCard title="相关心理学家">
              <SidebarLinks
                links={related.map((t) => ({
                  href: `/psychology/theorists/${t.slug}`,
                  title: t.title,
                }))}
              />
            </SidebarCard>
          )}
        </>
      }
    >
      {slug === "abraham-maslow" && <MaslowHierarchy />}
      <MarkdownRenderer domain="psychology" content={theorist.content} accentColor={ACCENT} />
    </ArticleLayout>
  );
}
