import Link from "next/link";
import { notFound } from "next/navigation";
import { withCanonicalPath } from "@/lib/article-canonical";
import {
  mathematicianDisplayName,
  mathematicianPageHref,
} from "@/subjects/mathematics/lib/mathematician-label";
import { getTheoremBySlug, getAllTheorems } from "@/subjects/mathematics/lib/theorems";
import { formatYear, MATHEMATICS_ACCENT } from "@/subjects/mathematics/lib/constants";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { SITE_URL } from "@/lib/constants";
import { serializeJsonLd, createDefinedTermJsonLd } from "@/lib/jsonld";
import SafeRender from "@/components/SafeRender";
import RelatedContent from "@/components/RelatedContent";
import { SidebarCard, SidebarFacts } from "@/components/article/SidebarCard";
import { TableOfContents } from "@/components/TableOfContents";
import { ArticleLayoutWithPlate } from "@/components/article-visuals/ArticleLayoutWithPlate";

export function generateStaticParams() {
  // On-demand ISR: not prerendered at build (dynamicParams defaults to true); renders
  // on first request and is cached. Keeps build output small as content grows.
  return [];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const theorem = getTheoremBySlug(slug);
  if (!theorem) notFound();
  const description =
    theorem.summary ?? `${theorem.title_en}：${theorem.field}。${theorem.tags.join("、")}`;
  const ogImage = `${SITE_URL}/api/og?title=${encodeURIComponent(theorem.title)}&section=mathematics&description=${encodeURIComponent(description)}`;
  return withCanonicalPath(`/mathematics/theorems/${slug}`, {
    title: `${theorem.title} — 数学定理`,
    description,
    openGraph: {
      title: `${theorem.title} — 数学定理`,
      description,
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
  });
}

export default async function TheoremDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const theorem = getTheoremBySlug(slug);
  if (!theorem) notFound();

  const allTheorems = getAllTheorems();
  const currentIndex = allTheorems.findIndex((t) => t.slug === slug);
  const prevTheorem = (currentIndex > 0 ? allTheorems[currentIndex - 1] : null) ?? null;
  const nextTheorem =
    (currentIndex < allTheorems.length - 1 ? allTheorems[currentIndex + 1] : null) ?? null;

  const year = theorem.year === null ? null : `${formatYear(theorem.year)} 年`;
  const hasPerson = theorem.mathematician.length > 0;
  const personLabel = hasPerson ? mathematicianDisplayName(theorem.mathematician) : "";
  const personHref = hasPerson ? mathematicianPageHref(theorem.mathematician) : null;
  const person = personHref ? (
    <Link href={personHref} className="hover:text-accent-indigo underline-offset-2 hover:underline">
      {personLabel}
    </Link>
  ) : (
    personLabel
  );

  const jsonLd = createDefinedTermJsonLd({
    name: `${theorem.title}（${theorem.title_en}）`,
    description:
      theorem.summary ?? `${theorem.title_en}：${theorem.field}。${theorem.tags.join("、")}`,
    url: `${SITE_URL}/mathematics/theorems/${slug}`,
    inDefinedTermSet: "Mathematical Theorems",
    keywords: [
      theorem.title,
      theorem.title_en,
      theorem.field,
      ...(hasPerson ? [personLabel] : []),
      ...theorem.tags,
    ],
  });

  return (
    <ArticleLayoutWithPlate
      backHref="/mathematics/theorems"
      url={`/mathematics/theorems/${slug}`}
      backLabel="← 返回定理"
      accent={MATHEMATICS_ACCENT}
      eyebrow={theorem.field}
      eyebrowMeta={[theorem.difficulty]}
      title={theorem.title}
      titleEn={theorem.title_en}
      lede={theorem.summary}
      content={theorem.content}
      meta={
        hasPerson || year ? (
          <>
            {hasPerson ? person : null}
            {year ? `${hasPerson ? " · " : ""}${year}` : ""}
          </>
        ) : undefined
      }
      tags={theorem.tags}
      sidebar={
        <>
          <TableOfContents accentColor={MATHEMATICS_ACCENT} />
          <SidebarCard title="定理信息">
            <SidebarFacts
              rows={[
                { label: "领域", value: theorem.field },
                { label: "难度", value: theorem.difficulty },
                ...(hasPerson ? [{ label: "相关人物", value: person }] : []),
                ...(year ? [{ label: "年份", value: year }] : []),
              ]}
            />
          </SidebarCard>
        </>
      }
      prev={
        prevTheorem && {
          href: `/mathematics/theorems/${prevTheorem.slug}`,
          title: prevTheorem.title,
        }
      }
      next={
        nextTheorem && {
          href: `/mathematics/theorems/${nextTheorem.slug}`,
          title: nextTheorem.title,
        }
      }
      prevLabel="上一个"
      nextLabel="下一个"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      {theorem.content ? (
        <MarkdownRenderer
          content={theorem.content}
          accentColor={MATHEMATICS_ACCENT}
          domain="mathematics"
        />
      ) : (
        <div className="border-border-faint bg-bg-panel border p-8 text-center">
          <p className="text-fg-muted text-sm">详细内容正在编写中。</p>
        </div>
      )}

      <SafeRender>
        <RelatedContent slug={slug} domain="mathematics" entityId={slug} />
      </SafeRender>
    </ArticleLayoutWithPlate>
  );
}
