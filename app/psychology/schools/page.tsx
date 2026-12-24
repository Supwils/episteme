import type { Metadata } from "next";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { extractExcerpt } from "@/lib/content-utils";
import { subjectAccent } from "@/lib/design/domain-accent";
import { getAllSchools } from "@/subjects/psychology/lib/mdx";

export const metadata: Metadata = {
  title: "心理学流派 — Episteme · 格致",
  description: "从精神分析到认知革命，心理学的主要流派与理论范式",
};

export default function SchoolsPage() {
  const entries = getAllSchools().map((school) => ({
    slug: school.slug,
    title: school.title,
    excerpt: school.summary ?? extractExcerpt(school.content),
    tags: school.tags,
    category: school.era,
    info0: school.period,
    people: school.founder && `创始人：${school.founder}`,
  }));

  return (
    <CatalogPage
      domain="psychology"
      section="schools"
      title="学派"
      description={`${entries.length} 个心理学学派，从精神分析到认知革命，按时代排列。每篇讲它怎样解释人的心理，又留下了哪些问题。`}
      accent={subjectAccent("psychology")}
      unit="个"
      entries={entries}
    />
  );
}
