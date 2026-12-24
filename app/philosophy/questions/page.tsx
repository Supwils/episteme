import type { Metadata } from "next";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { extractExcerpt } from "@/lib/content-utils";
import { getAllQuestions, thinkerDisplayName } from "@/lib/mdx";
import { subjectAccent } from "@/lib/design/domain-accent";
import { groupByField } from "@/subjects/philosophy/lib/field-groups";

export const metadata: Metadata = {
  title: "哲学大问题 — Episteme · 格致",
  description: "贯穿哲学史的根本问题，从古希腊到当代前沿",
};

export default function QuestionsPage() {
  const entries = groupByField(getAllQuestions()).map(({ item, category, note }) => ({
    slug: item.slug,
    title: item.title,
    excerpt: item.summary ?? extractExcerpt(item.content),
    tags: item.tags,
    category,
    info0: note,
    people: item.key_figures.map(thinkerDisplayName).join("、"),
  }));

  return (
    <CatalogPage
      domain="philosophy"
      section="questions"
      title="大问题"
      description={`${entries.length} 个哲学反复追问的问题。每篇摆出几种有分量的回答，以及它们各自的代价。`}
      accent={subjectAccent("philosophy")}
      unit="个"
      entries={entries}
    />
  );
}
