import { notFound } from "next/navigation";
import { withCanonicalPath } from "@/lib/article-canonical";
import { getQuestionBySlug, getAllQuestions, thinkerDisplayName } from "@/lib/mdx";
import RelatedContent from "@/components/RelatedContent";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { SITE_URL } from "@/lib/constants";
import { serializeJsonLd, createArticleJsonLd } from "@/lib/jsonld";
import { ArticleLayout } from "@/components/ArticleLayout";
import { SidebarCard, SidebarFacts, SidebarLinks } from "@/components/article/SidebarCard";
import { TableOfContents } from "@/components/TableOfContents";
import { subjectAccent } from "@/lib/design/domain-accent";

const ACCENT = subjectAccent("philosophy");

export function generateStaticParams() {
  // On-demand ISR: not prerendered at build (dynamicParams defaults to true); renders
  // on first request and is cached. Keeps build output small as content grows.
  return [];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const question = getQuestionBySlug(slug);
  if (!question) notFound();
  const description =
    question.summary ??
    `${question.field}：${question.key_figures.map(thinkerDisplayName).join("、")}`;
  const ogImage = `${SITE_URL}/api/og?title=${encodeURIComponent(question.title)}&section=philosophy&description=${encodeURIComponent(description)}`;
  return withCanonicalPath(`/philosophy/questions/${slug}`, {
    title: `${question.title} — 哲学大问题`,
    description,
    openGraph: {
      title: `${question.title} — 哲学大问题`,
      description,
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
  });
}

export default async function QuestionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const question = getQuestionBySlug(slug);
  if (!question) notFound();

  const keyFigureNames = question.key_figures.map(thinkerDisplayName);

  const allQuestions = getAllQuestions();
  const relatedQuestions = allQuestions
    .filter(
      (other) =>
        other.slug !== question.slug &&
        (other.field === question.field ||
          other.key_figures.some((fig) => question.key_figures.includes(fig)))
    )
    .slice(0, 3);

  const jsonLd = createArticleJsonLd({
    title: question.title,
    description: `${question.field}：${keyFigureNames.join("、")}`,
    url: `${SITE_URL}/philosophy/questions/${slug}`,
    keywords: [question.title, question.field, ...keyFigureNames],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <ArticleLayout
        backHref="/philosophy/questions"
        url={`/philosophy/questions/${slug}`}
        backLabel="← 返回哲学大问题"
        accent={ACCENT}
        eyebrow={question.field}
        title={question.title}
        lede={question.summary}
        content={question.content}
        meta={keyFigureNames.length > 0 ? <>关键人物：{keyFigureNames.join("、")}</> : undefined}
        sidebar={
          <>
            <TableOfContents accentColor={ACCENT} />
            <SidebarCard title="问题信息">
              <SidebarFacts
                rows={[
                  { label: "领域", value: question.field },
                  ...(question.key_figures.length > 0
                    ? [{ label: "关键人物", value: keyFigureNames.join("、") }]
                    : []),
                ]}
              />
            </SidebarCard>
            {relatedQuestions.length > 0 && (
              <SidebarCard title="相关问题">
                <SidebarLinks
                  links={relatedQuestions.map((other) => ({
                    href: `/philosophy/questions/${other.slug}`,
                    title: other.title,
                  }))}
                />
              </SidebarCard>
            )}
          </>
        }
      >
        <MarkdownRenderer domain="philosophy" content={question.content} accentColor={ACCENT} />
        <RelatedContent slug={slug} domain="philosophy" entityId={slug} />
      </ArticleLayout>
    </>
  );
}
