import type { Metadata } from "next";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { extractExcerpt } from "@/lib/content-utils";
import { getAllThinkers } from "@/lib/mdx";
import { subjectAccent } from "@/lib/design/domain-accent";

export const metadata: Metadata = {
  title: "哲学家 — Episteme · 格致",
  description: "东西方哲学家的生平、思想与遗产，从苏格拉底到维特根斯坦",
  openGraph: {
    title: "哲学家 — Episteme · 格致",
    description: "东西方哲学家的生平、思想与遗产，从苏格拉底到维特根斯坦",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "哲学家 — Episteme · 格致",
    description: "东西方哲学家的生平、思想与遗产，从苏格拉底到维特根斯坦",
  },
};

export default function ThinkersPage() {
  const entries = getAllThinkers().map((thinker) => ({
    slug: thinker.slug,
    title: thinker.title,
    titleEn: thinker.philosopher,
    excerpt: thinker.summary ?? extractExcerpt(thinker.content),
    tags: thinker.tags,
    category: thinker.era,
    info0: thinker.school,
  }));

  return (
    <CatalogPage
      domain="philosophy"
      section="thinkers"
      title="哲学家"
      description={`${entries.length} 位东西方哲学家，按时代排列。每篇讲他在回答什么问题、提出了什么主张，以及后人怎样反驳。`}
      accent={subjectAccent("philosophy")}
      unit="位"
      entries={entries}
    />
  );
}
