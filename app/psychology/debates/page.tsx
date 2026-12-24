import type { Metadata } from "next";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { extractExcerpt } from "@/lib/content-utils";
import { readerKeyFigureLabel } from "@/lib/reader-key-figure-label";
import { subjectAccent } from "@/lib/design/domain-accent";
import { getAllDebates } from "@/subjects/psychology/lib/mdx";

export const metadata: Metadata = {
  title: "经典论辩 — Episteme · 格致",
  description: "先天vs后天、自由意志vs决定论等心理学核心争论",
};

export default function DebatesPage() {
  const entries = getAllDebates().map((debate) => ({
    slug: debate.slug,
    title: debate.title,
    excerpt: debate.summary ?? extractExcerpt(debate.content),
    tags: debate.tags,
    category: "大争论",
    info0: debate.topic,
    people: debate.key_figures.map((name) => readerKeyFigureLabel(debate.content, name)).join("、"),
  }));

  return (
    <CatalogPage
      domain="psychology"
      section="debates"
      title="大争论"
      description={`${entries.length} 场心理学争论。每篇列出双方的证据，说明分歧在哪里、现在有没有定论。`}
      accent={subjectAccent("psychology")}
      unit="场"
      entries={entries}
    />
  );
}
