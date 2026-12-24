import { notFound } from "next/navigation";
import { withCanonicalPath } from "@/lib/article-canonical";
import { extractExcerpt } from "@/lib/content-utils";
import Link from "next/link";
import { thinkerDisplayName } from "@/lib/mdx";
import { parseDialogueTurns } from "@/subjects/philosophy/lib/dialogue-turns";
import { getDialogueBySlug, getAllDialogues } from "@/lib/dialogues";
import RelatedContent from "@/components/RelatedContent";
import SafeRender from "@/components/SafeRender";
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
  const dialogue = getDialogueBySlug(slug);
  if (!dialogue) notFound();
  return withCanonicalPath(`/philosophy/dialogues/${slug}`, {
    title: `${dialogue.title} — 哲学对话`,
    description: dialogue.summary ?? extractExcerpt(dialogue.content),
  });
}

export default async function DialogueDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dialogue = getDialogueBySlug(slug);
  if (!dialogue) notFound();

  const names = dialogue.participants.map(thinkerDisplayName);
  const hasTurns = parseDialogueTurns(dialogue.content, names).length > 0;

  const allDialogues = getAllDialogues();
  const currentIndex = allDialogues.findIndex((d) => d.slug === slug);
  const prevDialogue = (currentIndex > 0 ? allDialogues[currentIndex - 1] : null) ?? null;
  const nextDialogue =
    (currentIndex < allDialogues.length - 1 ? allDialogues[currentIndex + 1] : null) ?? null;

  const relatedDialogues = allDialogues
    .filter(
      (other) =>
        other.slug !== slug &&
        (other.field === dialogue.field ||
          other.participants.some((p) => dialogue.participants.includes(p)))
    )
    .slice(0, 4);

  const jsonLd = createArticleJsonLd({
    title: `${dialogue.title}（${dialogue.title_en}）`,
    description: `${dialogue.participants.join("、")}的对话：${dialogue.title_en}`,
    url: `${SITE_URL}/philosophy/dialogues/${slug}`,
    keywords: [
      dialogue.title,
      dialogue.title_en,
      dialogue.field,
      ...dialogue.participants,
      ...dialogue.tags,
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <ArticleLayout
        backHref="/philosophy/dialogues"
        url={`/philosophy/dialogues/${slug}`}
        backLabel="← 返回哲学对话"
        accent={ACCENT}
        eyebrow={dialogue.field}
        eyebrowMeta={[dialogue.era]}
        title={dialogue.title}
        titleEn={dialogue.title_en}
        lede={dialogue.summary}
        content={dialogue.content}
        meta={
          <>
            <p>对话者：{names.join("、")}</p>
            {hasTurns && (
              <Link
                href={`/philosophy/dialogues/${slug}/interactive`}
                className="border-border-strong text-fg-primary hover:border-brass mt-4 inline-flex min-h-11 items-center border px-4 text-sm transition-colors"
              >
                逐段阅读
              </Link>
            )}
          </>
        }
        tags={dialogue.tags}
        prev={
          prevDialogue
            ? { href: `/philosophy/dialogues/${prevDialogue.slug}`, title: prevDialogue.title }
            : null
        }
        next={
          nextDialogue
            ? { href: `/philosophy/dialogues/${nextDialogue.slug}`, title: nextDialogue.title }
            : null
        }
        sidebar={
          <>
            <TableOfContents accentColor={ACCENT} />
            <SidebarCard title="对话信息">
              <SidebarFacts
                rows={[
                  { label: "领域", value: dialogue.field },
                  { label: "时代", value: dialogue.era },
                  { label: "对话者", value: names.join("、") },
                ]}
              />
            </SidebarCard>
            {relatedDialogues.length > 0 && (
              <SidebarCard title="相关对话">
                <SidebarLinks
                  links={relatedDialogues.map((other) => ({
                    href: `/philosophy/dialogues/${other.slug}`,
                    title: other.title,
                  }))}
                />
              </SidebarCard>
            )}
          </>
        }
      >
        <MarkdownRenderer domain="philosophy" content={dialogue.content} accentColor={ACCENT} />
        <SafeRender>
          <RelatedContent slug={slug} domain="philosophy" entityId={slug} />
        </SafeRender>
      </ArticleLayout>
    </>
  );
}
