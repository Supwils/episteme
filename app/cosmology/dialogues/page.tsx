import { subjectAccent } from "@/lib/design/domain-accent";
import type { Metadata } from "next";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { cosmologyDialogues } from "@/lib/cosmology-dialogues";

const DESCRIPTION =
  "宇宙学家的思想对话——哈勃与勒梅特、彭罗斯与霍金、泰森与萨根，在交锋中理解宇宙膨胀、奇点与暗物质的核心争论";

export const metadata: Metadata = {
  title: "宇宙学对话 — Episteme · 格致",
  description: DESCRIPTION,
  openGraph: {
    title: "宇宙学对话 — Episteme · 格致",
    description: DESCRIPTION,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "宇宙学对话 — Episteme · 格致",
    description: DESCRIPTION,
  },
};

export default function CosmologyDialoguesPage() {
  const dialogues = cosmologyDialogues.getAll();

  return (
    <CatalogPage
      domain="cosmology"
      section="dialogues"
      title="对话"
      description={`${dialogues.length} 篇虚构对话，围绕宇宙膨胀、奇点和暗物质的争论展开。立场取自当事人的论文、著作和通信，台词是重写的。`}
      accent={subjectAccent("cosmology")}
      entries={dialogues.map((dialogue) => ({
        slug: dialogue.slug,
        title: dialogue.title,
        excerpt: dialogue.description || dialogue.summary || "",
        tags: dialogue.tags,
        category: "对话",
        people: dialogue.participants.join(" · ") || undefined,
      }))}
    />
  );
}
