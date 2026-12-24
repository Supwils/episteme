import { notFound } from "next/navigation";
import { withCanonicalPath } from "@/lib/article-canonical";
import { getDialogueBySlug, getAllDialogues } from "@/subjects/psychology/lib/mdx";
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
  const dialogue = getDialogueBySlug(slug);
  if (!dialogue) notFound();
  const description =
    dialogue.summary ?? `${dialogue.participants.join("、")}的对话：${dialogue.question}`;
  return withCanonicalPath(`/psychology/dialogues/${slug}`, {
    title: `${dialogue.title} — 思想对话`,
    description,
    openGraph: { title: `${dialogue.title} — 思想对话`, description },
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
  const prevDialogue = (currentIndex > 0 ? allDialogues[currentIndex - 1] : null) ?? null;
  const nextDialogue =
    (currentIndex < allDialogues.length - 1 ? allDialogues[currentIndex + 1] : null) ?? null;
  const related = allDialogues
    .filter(
      (d) =>
        d.slug !== slug &&
        (d.tags.some((tag) => dialogue.tags.includes(tag)) ||
          d.participants.some((p) => dialogue.participants.includes(p)))
    )
    .slice(0, 4);

  return (
    <ArticleLayout
      backHref="/psychology/dialogues"
      url={`/psychology/dialogues/${slug}`}
      backLabel="← 返回思想对话"
      accent={ACCENT}
      eyebrow="思想对话"
      title={dialogue.title}
      titleEn={dialogue.title_en}
      lede={dialogue.summary}
      content={dialogue.content}
      meta={
        <>
          <p>对话者：{dialogue.participants.join("、")}</p>
          {dialogue.question && <p className="mt-4 text-sm leading-relaxed">{dialogue.question}</p>}
        </>
      }
      tags={dialogue.tags}
      prev={
        prevDialogue
          ? { href: `/psychology/dialogues/${prevDialogue.slug}`, title: prevDialogue.title }
          : null
      }
      next={
        nextDialogue
          ? { href: `/psychology/dialogues/${nextDialogue.slug}`, title: nextDialogue.title }
          : null
      }
      sidebar={
        <>
          <TableOfContents accentColor={ACCENT} />
          <SidebarCard title="对话信息">
            <SidebarFacts rows={[{ label: "对话者", value: dialogue.participants.join("、") }]} />
          </SidebarCard>
          {related.length > 0 && (
            <SidebarCard title="相关对话">
              <SidebarLinks
                links={related.map((d) => ({
                  href: `/psychology/dialogues/${d.slug}`,
                  title: d.title,
                }))}
              />
            </SidebarCard>
          )}
        </>
      }
    >
      <MarkdownRenderer domain="psychology" content={dialogue.content} accentColor={ACCENT} />
    </ArticleLayout>
  );
}
