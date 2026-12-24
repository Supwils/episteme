import type { Metadata } from "next";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { extractExcerpt } from "@/lib/content-utils";
import { thinkerDisplayName } from "@/lib/mdx";
import { getAllSchools } from "@/lib/schools";
import { subjectAccent } from "@/lib/design/domain-accent";

// A few schools span eras and store a free-form range instead of one of these.
const ERAS = new Set<string>(["古代", "中世纪", "近代", "现代", "当代"]);

export const metadata: Metadata = {
  title: "哲学流派 — Episteme · 格致",
  description: "跨越东西方的哲学流派，从柏拉图学院到当代分析哲学与后现代思潮",
  openGraph: {
    title: "哲学流派 — Episteme · 格致",
    description: "跨越东西方的哲学流派，从柏拉图学院到当代分析哲学与后现代思潮",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "哲学流派 — Episteme · 格致",
    description: "跨越东西方的哲学流派，从柏拉图学院到当代分析哲学与后现代思潮",
  },
};

export default function SchoolsPage() {
  const entries = getAllSchools().map((school) => {
    const founder = school.founder ?? school.philosopher;
    return {
      slug: school.slug,
      title: school.title,
      excerpt: school.summary ?? extractExcerpt(school.content),
      tags: school.tags,
      category: ERAS.has(school.era) ? school.era : "跨时代",
      info0: school.period ?? (ERAS.has(school.era) ? undefined : school.era),
      keywords: school.key_figures,
      people: [
        founder && founder !== "综合" ? `创始人：${founder}` : "",
        (school.key_figures ?? []).map(thinkerDisplayName).join("、"),
      ]
        .filter(Boolean)
        .join(" · "),
    };
  });

  return (
    <CatalogPage
      domain="philosophy"
      section="schools"
      title="流派"
      description={`${entries.length} 个东西方哲学流派，按时代排列。每篇讲这一派共同的主张、代表人物和内部分歧。`}
      accent={subjectAccent("philosophy")}
      unit="个"
      entries={entries}
    />
  );
}
