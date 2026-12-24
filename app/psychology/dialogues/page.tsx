import type { Metadata } from "next";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { extractExcerpt } from "@/lib/content-utils";
import { subjectAccent } from "@/lib/design/domain-accent";
import { getAllDialogues } from "@/subjects/psychology/lib/mdx";

export const metadata: Metadata = {
  title: "思想对话 — Episteme · 格致",
  description: "跨越时代的思想交锋与虚拟对话",
};

export default function DialoguesPage() {
  const entries = getAllDialogues().map((dialogue) => ({
    slug: dialogue.slug,
    title: dialogue.title,
    titleEn: dialogue.title_en,
    excerpt: dialogue.question || dialogue.summary || extractExcerpt(dialogue.content),
    tags: dialogue.tags,
    category: "对话",
    people: dialogue.participants.join("、"),
  }));

  return (
    <CatalogPage
      domain="psychology"
      section="dialogues"
      title="对话"
      description={`${entries.length} 篇虚构对话，让立场不同的心理学家就同一个问题争论。`}
      accent={subjectAccent("psychology")}
      unit="篇"
      entries={entries}
    />
  );
}
