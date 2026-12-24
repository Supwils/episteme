import { notFound } from "next/navigation";
import { withCanonicalPath } from "@/lib/article-canonical";
import { extractExcerpt } from "@/lib/content-utils";
import Link from "next/link";
import { getIsmBySlug, buildSlugByTitleMap, getAllIsms } from "@/lib/isms";
import RelatedContent from "@/components/RelatedContent";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { SITE_URL } from "@/lib/constants";
import { ArticleLayout } from "@/components/ArticleLayout";
import { SidebarCard, SidebarFacts, SidebarLinks } from "@/components/article/SidebarCard";
import { TableOfContents } from "@/components/TableOfContents";
import { serializeJsonLd, createArticleJsonLd } from "@/lib/jsonld";
import { subjectAccent } from "@/lib/design/domain-accent";

const ACCENT = subjectAccent("philosophy");

export function generateStaticParams() {
  // On-demand ISR: not prerendered at build (dynamicParams defaults to true); renders
  // on first request and is cached. Keeps build output small as content grows.
  return [];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ism = getIsmBySlug(slug);
  if (!ism) notFound();
  return withCanonicalPath(`/philosophy/isms/${slug}`, {
    title: `${ism.title}（${ism.title_en}）— 哲学主义`,
    description: ism.summary ?? extractExcerpt(ism.content),
  });
}

export default async function IsmDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ism = getIsmBySlug(slug);
  if (!ism) notFound();

  const slugMap = buildSlugByTitleMap();

  const allIsms = getAllIsms();
  const relatedIsms = allIsms
    .filter(
      (other) =>
        other.slug !== ism.slug && other.key_figures.some((fig) => ism.key_figures.includes(fig))
    )
    .slice(0, 4);

  const jsonLd = createArticleJsonLd({
    title: `${ism.title}（${ism.title_en}）`,
    description: extractExcerpt(ism.content),
    url: `${SITE_URL}/philosophy/isms/${slug}`,
    keywords: [ism.title, ism.title_en, ism.category, ...ism.key_figures],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <ArticleLayout
        backHref="/philosophy/isms"
        url={`/philosophy/isms/${slug}`}
        backLabel="← 返回主义列表"
        accent={ACCENT}
        eyebrow={ism.category}
        eyebrowMeta={[ism.era]}
        title={ism.title}
        titleEn={ism.title_en}
        lede={ism.summary}
        content={ism.content}
        meta={ism.key_figures.length > 0 ? <>关键人物：{ism.key_figures.join("、")}</> : undefined}
        sidebar={
          <>
            <TableOfContents accentColor={ACCENT} />
            <SidebarCard title="主义信息">
              <SidebarFacts
                rows={[
                  { label: "分类", value: ism.category },
                  { label: "时代", value: ism.era },
                  ...(ism.key_figures.length > 0
                    ? [{ label: "关键人物", value: ism.key_figures.join("、") }]
                    : []),
                ]}
              />
            </SidebarCard>
            {relatedIsms.length > 0 && (
              <SidebarCard title="相关主义">
                <SidebarLinks
                  links={relatedIsms.map((other) => ({
                    href: `/philosophy/isms/${other.slug}`,
                    title: other.title,
                  }))}
                />
              </SidebarCard>
            )}
          </>
        }
      >
        <MarkdownRenderer domain="philosophy" content={ism.content} accentColor={ACCENT} />

        {ism.opposing.length > 0 && (
          <section className="border-border-faint mt-12 border-t pt-8">
            <h2 className="text-fg-primary mb-4 text-lg font-semibold">对立立场</h2>
            <div className="flex flex-wrap gap-3 text-sm">
              {ism.opposing.map((name) => {
                const oppSlug = slugMap.get(name);
                return oppSlug ? (
                  <Link
                    key={name}
                    href={`/philosophy/isms/${oppSlug}`}
                    className="border-border-strong text-fg-primary hover:border-brass inline-flex min-h-11 items-center border px-4 transition-colors"
                  >
                    {name}
                  </Link>
                ) : (
                  <span
                    key={name}
                    className="border-border-faint text-fg-muted inline-flex min-h-11 items-center border px-4"
                  >
                    {name}
                  </span>
                );
              })}
            </div>
          </section>
        )}

        <RelatedContent slug={slug} domain="philosophy" entityId={slug} />
      </ArticleLayout>
    </>
  );
}
