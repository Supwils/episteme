import { subjectAccent } from "@/lib/design/domain-accent";
import type { Metadata } from "next";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { dialogueParticipantLabel } from "@/subjects/life-science/lib/dialogue-label";
import { getAllDialogues } from "@/subjects/life-science/lib/dialogues";

export const metadata: Metadata = {
  title: "生命科学对话 — Episteme · 格致",
  description:
    "达尔文与莱尔、孟德尔与达尔文……跨越时代的生物学思想交锋，用对话照亮进化、遗传与生命起源的关键问题。",
  openGraph: {
    title: "生命科学对话 — Episteme · 格致",
    description: "跨越时代的生物学思想交锋，用对话照亮进化、遗传与生命起源的关键问题。",
    type: "website",
  },
};

export default function LifeScienceDialoguesPage() {
  const dialogues = getAllDialogues();

  return (
    <CatalogPage
      domain="life-science"
      section="dialogues"
      title="对话"
      description={`${dialogues.length} 篇虚构对话，让不同时代的人就进化、遗传和生命起源当面争论。立场取自他们的著作和通信，台词是重写的。`}
      accent={subjectAccent("life-science")}
      entries={dialogues.map((dialogue) => ({
        slug: dialogue.slug,
        title: dialogue.title,
        excerpt: dialogue.question || dialogue.summary || "",
        tags: dialogue.tags,
        category: "对话",
        info0: dialogue.field || undefined,
        people:
          dialogue.participants
            .map((id) =>
              dialogueParticipantLabel(id, dialogue.participants, dialogue.title, dialogue.body)
            )
            .join(" · ") || undefined,
      }))}
    />
  );
}
