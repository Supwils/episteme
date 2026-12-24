import type { Metadata } from "next";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { extractExcerpt } from "@/lib/content-utils";
import { ECONOMICS_ACCENT } from "@/subjects/economics/lib/constants";
import { economicsFigureLabel } from "@/subjects/economics/lib/figure-label";
import { getAllDialogues } from "@/subjects/economics/lib/mdx";

export const metadata: Metadata = {
  title: "经济学对话 — Episteme · 格致",
  description: "跨越时代的经济学思想交锋与对话",
};

export default function DialoguesPage() {
  const dialogues = getAllDialogues();

  return (
    <CatalogPage
      domain="economics"
      section="dialogues"
      title="对话"
      description="如果让两位经济学家坐在一起，他们会怎么争？这些对话是依据各自著作写成的虚构作品，台词不是原话。"
      accent={ECONOMICS_ACCENT}
      entries={dialogues.map((dialogue) => ({
        slug: dialogue.slug,
        title: dialogue.title,
        titleEn: dialogue.title_en,
        excerpt: dialogue.summary ?? extractExcerpt(dialogue.content, 120),
        tags: dialogue.tags,
        category: "对话",
        keywords: dialogue.key_figures,
        people: dialogue.key_figures
          .map((name) => economicsFigureLabel(name, dialogue.content))
          .join("、"),
      }))}
    />
  );
}
