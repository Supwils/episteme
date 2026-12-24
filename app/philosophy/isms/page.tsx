import type { Metadata } from "next";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { extractExcerpt } from "@/lib/content-utils";
import { getIsmsByCategory, getOrderedCategories } from "@/lib/isms";
import { subjectAccent } from "@/lib/design/domain-accent";

export const metadata: Metadata = {
  title: "哲学主义 — Episteme · 格致",
  description: "从本体论到伦理学，探索哲学中最重要的主义与立场",
};

export default function IsmsPage() {
  const grouped = getIsmsByCategory();
  const entries = getOrderedCategories().flatMap((category) =>
    (grouped[category] ?? []).map((ism) => ({
      slug: ism.slug,
      title: ism.title,
      titleEn: ism.title_en,
      excerpt: ism.summary ?? extractExcerpt(ism.content),
      tags: ism.tags,
      category,
      info0: ism.era,
      people: ism.key_figures.join("、"),
    }))
  );

  return (
    <CatalogPage
      domain="philosophy"
      section="isms"
      title="主义"
      description={`${entries.length} 种哲学立场，从唯物主义到存在主义。每篇讲它主张什么、反对什么，争论卡在哪里。`}
      accent={subjectAccent("philosophy")}
      unit="个"
      entries={entries}
    />
  );
}
