import type { Metadata } from "next";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { extractExcerpt } from "@/lib/content-utils";
import { MATHEMATICS_ACCENT } from "@/subjects/mathematics/lib/constants";
import { getAllMathDialogues } from "@/subjects/mathematics/lib/dialogues";
import { mathFigureLabel } from "@/subjects/mathematics/lib/mathematician-label";

export const metadata: Metadata = {
  title: "数学对话 — Episteme · 格致",
  description: "数学家之间的思想交锋——从欧拉与达朗贝尔到希尔伯特与布劳威尔",
  openGraph: {
    title: "数学对话 — Episteme · 格致",
    description: "数学家之间的思想交锋——从欧拉与达朗贝尔到希尔伯特与布劳威尔",
    type: "website",
  },
};

export default function MathDialoguesPage() {
  const dialogues = getAllMathDialogues();

  return (
    <CatalogPage
      domain="mathematics"
      section="dialogues"
      title="对话"
      description={`${dialogues.length} 篇虚构的对话。两位数学家就同一个问题各说各的理由，分歧来自他们真实的著作和立场。`}
      accent={MATHEMATICS_ACCENT}
      entries={dialogues.map((dialogue) => ({
        slug: dialogue.slug,
        title: dialogue.title,
        titleEn: dialogue.title_en,
        excerpt: dialogue.summary ?? extractExcerpt(dialogue.content, 120),
        tags: dialogue.tags,
        category: "对话",
        info0: dialogue.field,
        keywords: dialogue.participants,
        people: dialogue.participants.map((id) => mathFigureLabel(id, dialogue.content)).join("、"),
      }))}
    />
  );
}
