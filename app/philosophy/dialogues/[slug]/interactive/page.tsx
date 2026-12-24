import { notFound, redirect } from "next/navigation";
import { withCanonicalPath } from "@/lib/article-canonical";
import Link from "next/link";
import { CatalogAction } from "@/components/chrome/CatalogAction";
import { PageHeader } from "@/components/chrome/PageHeader";
import { getDialogueBySlug } from "@/lib/dialogues";
import { thinkerDisplayName } from "@/lib/mdx";
import { parseDialogueTurns } from "@/subjects/philosophy/lib/dialogue-turns";
import InteractiveDialogue from "@/subjects/philosophy/components/InteractiveDialogue";
import { SITE_URL } from "@/lib/constants";

export function generateStaticParams() {
  // On-demand ISR: not prerendered at build (dynamicParams defaults to true); renders
  // on first request and is cached. Keeps build output small as content grows.
  return [];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const dialogue = getDialogueBySlug(slug);
  if (!dialogue) return {};
  const description = `以交互式方式探索${dialogue.participants.join("、")}的对话：${dialogue.title_en}`;
  const siteUrl = SITE_URL;
  const ogImage = `${siteUrl}/api/og?title=${encodeURIComponent(dialogue.title)}&section=philosophy&description=${encodeURIComponent(description)}`;
  return withCanonicalPath(`/philosophy/dialogues/${slug}/interactive`, {
    title: `交互式阅读 — ${dialogue.title}`,
    description,
    openGraph: {
      title: `交互式阅读 — ${dialogue.title}`,
      description,
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
  });
}

const PARTICIPANT_COLORS = ["#c8a45a", "#61afef", "#e06c75", "#98c379", "#c678dd", "#56b6c2"];

export default async function InteractiveDialoguePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dialogue = getDialogueBySlug(slug);
  if (!dialogue) notFound();

  const names = dialogue.participants.map(thinkerDisplayName);
  const turns = parseDialogueTurns(dialogue.content, names);
  if (turns.length === 0) redirect(`/philosophy/dialogues/${slug}`);

  const participants = names.map((name, i) => ({
    name,
    color: PARTICIPANT_COLORS[i % PARTICIPANT_COLORS.length]!,
  }));

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pt-6 pb-10 sm:px-6 sm:pt-10 sm:pb-14">
      <Link
        href={`/philosophy/dialogues/${slug}`}
        className="text-fg-secondary hover:text-fg-primary mb-2 inline-flex min-h-11 items-center text-sm transition-colors"
      >
        ← 返回{dialogue.title}
      </Link>
      <PageHeader
        domain="philosophy"
        title={dialogue.title}
        description={
          <>
            {dialogue.title_en && (
              <span lang="en" className="text-fg-muted block italic">
                {dialogue.title_en}
              </span>
            )}
            交互式阅读：一次展开一段，跟着对话往下走。
          </>
        }
      />

      <InteractiveDialogue
        participants={participants}
        turns={turns}
        question={dialogue.question ?? dialogue.summary}
      />

      <nav className="border-border-faint mt-12 flex justify-center border-t pt-8">
        <CatalogAction href={`/philosophy/dialogues/${slug}`}>返回普通阅读模式</CatalogAction>
      </nav>
    </div>
  );
}
