import { notFound } from "next/navigation";
import { withCanonicalPath } from "@/lib/article-canonical";
import { extractExcerpt } from "@/lib/content-utils";
import { getDisorderBySlug, getAllDisorders } from "@/subjects/psychology/lib/mdx";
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
  const disorder = getDisorderBySlug(slug);
  if (!disorder) notFound();
  return withCanonicalPath(`/psychology/disorders/${slug}`, {
    title: `${disorder.title} — 心理障碍`,
    description: disorder.summary ?? extractExcerpt(disorder.content),
  });
}

export default async function DisorderDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const disorder = getDisorderBySlug(slug);
  if (!disorder) notFound();

  const allDisorders = getAllDisorders();
  const related = allDisorders
    .filter((d) => d.slug !== slug && d.category === disorder.category)
    .slice(0, 4);

  return (
    <ArticleLayout
      backHref="/psychology/disorders"
      url={`/psychology/disorders/${slug}`}
      backLabel="← 返回心理障碍"
      accent={ACCENT}
      eyebrow={disorder.category}
      eyebrowMeta={disorder.dsm_code ? [disorder.dsm_code] : undefined}
      title={disorder.title}
      titleEn={disorder.title_en}
      lede={disorder.summary}
      content={disorder.content}
      meta={
        disorder.key_symptoms.length > 0 ? (
          <>核心症状：{disorder.key_symptoms.join("、")}</>
        ) : undefined
      }
      tags={disorder.tags}
      sidebar={
        <>
          <TableOfContents accentColor={ACCENT} />
          <SidebarCard title="障碍信息">
            <SidebarFacts
              rows={[
                { label: "分类", value: disorder.category },
                ...(disorder.dsm_code ? [{ label: "DSM 编码", value: disorder.dsm_code }] : []),
                ...(disorder.key_symptoms.length > 0
                  ? [{ label: "核心症状", value: disorder.key_symptoms.join("、") }]
                  : []),
              ]}
            />
          </SidebarCard>
          {related.length > 0 && (
            <SidebarCard title="相关障碍">
              <SidebarLinks
                links={related.map((d) => ({
                  href: `/psychology/disorders/${d.slug}`,
                  title: d.title,
                }))}
              />
            </SidebarCard>
          )}
        </>
      }
    >
      <MarkdownRenderer domain="psychology" content={disorder.content} accentColor={ACCENT} />
    </ArticleLayout>
  );
}
