import { notFound } from "next/navigation";
import { withCanonicalPath } from "@/lib/article-canonical";
import { extractExcerpt } from "@/lib/content-utils";
import { getDialogueBySlug, getAllDialogues } from "@/subjects/economics/lib/mdx";
import { ECONOMICS_ACCENT } from "@/subjects/economics/lib/constants";
import { economicsFigureLabel } from "@/subjects/economics/lib/figure-label";
import { SidebarCard, SidebarLinks } from "@/components/article/SidebarCard";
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
  const dialogue = getDialogueBySlug(slug);
  if (!dialogue) notFound();
  return withCanonicalPath(`/economics/dialogues/${slug}`, {
    title: `${dialogue.title} — 经济学对话`,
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

  const allDialogues = getAllDialogues();
  const currentIndex = allDialogues.findIndex((d) => d.slug === slug);
  const prev = currentIndex > 0 ? allDialogues[currentIndex - 1] : null;
  const next = currentIndex < allDialogues.length - 1 ? allDialogues[currentIndex + 1] : null;
  const others = allDialogues.filter((d) => d.slug !== slug).slice(0, 4);

  return (
    <ArticleLayout
      backHref="/economics/dialogues"
      url={`/economics/dialogues/${slug}`}
      backLabel="← 返回对话列表"
      accent={ECONOMICS_ACCENT}
      eyebrow="虚构对话"
      title={dialogue.title}
      titleEn={dialogue.title_en}
      lede={dialogue.summary}
      content={dialogue.content}
      meta={
        dialogue.key_figures.length > 0
          ? `对话者：${dialogue.key_figures.map((name) => economicsFigureLabel(name, dialogue.content)).join("、")}`
          : undefined
      }
      tags={dialogue.tags}
      prev={prev ? { href: `/economics/dialogues/${prev.slug}`, title: prev.title } : null}
      next={next ? { href: `/economics/dialogues/${next.slug}`, title: next.title } : null}
      sidebar={
        <>
          <TableOfContents accentColor={ECONOMICS_ACCENT} />
          {others.length > 0 && (
            <SidebarCard title="其他对话">
              <SidebarLinks
                links={others.map(({ slug: otherSlug, title }) => ({
                  href: `/economics/dialogues/${otherSlug}`,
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
        content={dialogue.content}
        accentColor={ECONOMICS_ACCENT}
      />
    </ArticleLayout>
  );
}
