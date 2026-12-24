import { subjectAccent } from "@/lib/design/domain-accent";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { withCanonicalPath } from "@/lib/article-canonical";
import { getDialogueBySlug, getAllDialogues } from "@/subjects/life-science/lib/dialogues";
import { dialogueParticipantLabel } from "@/subjects/life-science/lib/dialogue-label";
import { getScientistById } from "@/subjects/life-science/lib/scientists";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { ArticleLayout } from "@/components/ArticleLayout";
import { SidebarCard, SidebarFacts, SidebarLinks } from "@/components/article/SidebarCard";
import { TableOfContents } from "@/components/TableOfContents";
import { SITE_URL } from "@/lib/constants";
import { serializeJsonLd, createArticleJsonLd } from "@/lib/jsonld";

const ACCENT = subjectAccent("life-science");

export function generateStaticParams() {
  // On-demand ISR: not prerendered at build (dynamicParams defaults to true); renders
  // on first request and is cached. Keeps build output small as content grows.
  return [];
}

function participantName(
  id: string,
  participants: readonly string[],
  title: string,
  articleText: string
): string {
  return dialogueParticipantLabel(id, participants, title, articleText);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dialogue = getDialogueBySlug(slug);
  if (!dialogue) notFound();
  const names = dialogue.participants
    .map((id) => participantName(id, dialogue.participants, dialogue.title, dialogue.body))
    .join("、");
  const description = dialogue.summary ?? (dialogue.question || `${names}的对话`);
  const ogImage = `${SITE_URL}/api/og?title=${encodeURIComponent(dialogue.title)}&section=life-science&description=${encodeURIComponent(description)}`;
  return withCanonicalPath(`/life-science/dialogues/${slug}`, {
    title: `${dialogue.title} — 生命科学对话`,
    description,
    openGraph: {
      title: `${dialogue.title} — 生命科学对话`,
      description,
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
  });
}

export default async function LifeScienceDialoguePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dialogue = getDialogueBySlug(slug);
  if (!dialogue) notFound();

  const all = getAllDialogues();
  const i = all.findIndex((d) => d.slug === slug);
  const prev = (i > 0 ? all[i - 1] : null) ?? null;
  const next = (i >= 0 && i < all.length - 1 ? all[i + 1] : null) ?? null;

  const related = all
    .filter(
      (o) =>
        o.slug !== slug &&
        (o.field === dialogue.field ||
          o.participants.some((p) => dialogue.participants.includes(p)))
    )
    .slice(0, 4);

  const names = dialogue.participants.map((id) =>
    participantName(id, dialogue.participants, dialogue.title, dialogue.body)
  );

  const jsonLd = createArticleJsonLd({
    title: dialogue.title,
    description: dialogue.question || `${names.join("、")}的对话`,
    url: `${SITE_URL}/life-science/dialogues/${slug}`,
    keywords: [dialogue.title, dialogue.field, ...names, ...dialogue.tags],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <ArticleLayout
        backHref="/life-science/dialogues"
        url={`/life-science/dialogues/${slug}`}
        backLabel="← 返回生命科学对话"
        accent={ACCENT}
        eyebrow={dialogue.field}
        title={dialogue.title}
        lede={dialogue.summary}
        content={dialogue.body}
        meta={
          <>
            {dialogue.question && (
              <p className="text-fg-secondary mt-3 max-w-2xl text-base leading-relaxed">
                {dialogue.question}
              </p>
            )}
            <div className="mt-5">
              <p className="text-fg-muted mb-2 text-sm">对话者</p>
              <div className="flex flex-wrap gap-2">
                {dialogue.participants.map((p) => {
                  const sc = getScientistById(p);
                  const label = participantName(
                    p,
                    dialogue.participants,
                    dialogue.title,
                    dialogue.body
                  );
                  return sc ? (
                    <Link
                      key={p}
                      href={`/life-science/scientists/${p}`}
                      className="border-border-strong text-fg-primary hover:border-brass inline-flex min-h-11 items-center border px-4 text-sm transition-colors"
                    >
                      {label}
                    </Link>
                  ) : (
                    <span
                      key={p}
                      className="border-border-faint text-fg-secondary inline-flex min-h-11 items-center border px-4 text-sm"
                    >
                      {label}
                    </span>
                  );
                })}
              </div>
            </div>
          </>
        }
        tags={dialogue.tags}
        prev={prev ? { href: `/life-science/dialogues/${prev.slug}`, title: prev.title } : null}
        next={next ? { href: `/life-science/dialogues/${next.slug}`, title: next.title } : null}
        sidebar={
          <>
            <TableOfContents accentColor={ACCENT} />
            <SidebarCard title="对话信息">
              <SidebarFacts
                rows={[
                  { label: "领域", value: dialogue.field },
                  { label: "对话者", value: names.join("、") },
                ]}
              />
            </SidebarCard>
            {related.length > 0 && (
              <SidebarCard title="相关对话">
                <SidebarLinks
                  links={related.map((other) => ({
                    href: `/life-science/dialogues/${other.slug}`,
                    title: other.title,
                  }))}
                />
              </SidebarCard>
            )}
          </>
        }
      >
        <MarkdownRenderer domain="life-science" content={dialogue.body} accentColor={ACCENT} />
      </ArticleLayout>
    </>
  );
}
