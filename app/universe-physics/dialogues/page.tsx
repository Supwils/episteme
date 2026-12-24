import { subjectAccent } from "@/lib/design/domain-accent";
import type { Metadata } from "next";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { universePhysicsDialogues } from "@/lib/universe-physics-dialogues";

const DESCRIPTION =
  "跨越时代的物理学家对话——爱因斯坦与康德、玻尔与海森堡、特斯拉与爱迪生，在思想交锋中理解物理学的核心争论";

export const metadata: Metadata = {
  title: "物理学对话 — Episteme · 格致",
  description: DESCRIPTION,
  openGraph: {
    title: "物理学对话 — Episteme · 格致",
    description: DESCRIPTION,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "物理学对话 — Episteme · 格致",
    description: DESCRIPTION,
  },
};

export default function PhysicsDialoguesPage() {
  const dialogues = universePhysicsDialogues.getAll();

  return (
    <CatalogPage
      domain="universe-physics"
      section="dialogues"
      title="对话"
      description={`${dialogues.length} 篇虚构对话，让物理学家和哲学家就同一个问题各讲各的道理。立场取自他们的论文、著作和通信，台词是重写的。`}
      accent={subjectAccent("universe-physics")}
      entries={dialogues.map((dialogue) => ({
        slug: dialogue.slug,
        title: dialogue.title,
        excerpt: dialogue.description || dialogue.summary || "",
        tags: dialogue.tags,
        category: "对话",
      }))}
    />
  );
}
