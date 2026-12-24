import type { Metadata } from "next";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { extractExcerpt } from "@/lib/content-utils";
import { thinkerDisplayName } from "@/lib/mdx";
import { getAllDialogues } from "@/lib/dialogues";
import { subjectAccent } from "@/lib/design/domain-accent";

export const metadata: Metadata = {
  title: "哲学对话 — Episteme · 格致",
  description: "从柏拉图到休谟，哲学家们用对话来探索真理——这些跨越千年的思辨交锋",
};

export default function DialoguesPage() {
  const entries = getAllDialogues().map((dialogue) => ({
    slug: dialogue.slug,
    title: dialogue.title,
    titleEn: dialogue.title_en,
    excerpt: dialogue.summary ?? extractExcerpt(dialogue.content),
    tags: dialogue.tags,
    category: dialogue.era,
    info0: dialogue.field,
    people: dialogue.participants.map(thinkerDisplayName).join("、"),
  }));

  return (
    <CatalogPage
      domain="philosophy"
      section="dialogues"
      title="对话"
      description={`${entries.length} 篇对话，按时代排列。有的来自柏拉图等人的原著，有的让不同时代的人就同一个问题交锋。`}
      accent={subjectAccent("philosophy")}
      unit="篇"
      entries={entries}
    />
  );
}
