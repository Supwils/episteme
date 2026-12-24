import type { Metadata } from "next";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { extractExcerpt } from "@/lib/content-utils";
import { subjectAccent } from "@/lib/design/domain-accent";
import { getAllTheorists } from "@/subjects/psychology/lib/mdx";

export const metadata: Metadata = {
  title: "心理学家 — Episteme · 格致",
  description: "从弗洛伊德到卡尼曼，心理学巨匠的生平、理论与贡献",
};

export default function TheoristsPage() {
  const entries = getAllTheorists().map((theorist) => ({
    slug: theorist.slug,
    title: theorist.title,
    titleEn: theorist.name_en,
    excerpt: theorist.summary ?? extractExcerpt(theorist.content),
    tags: theorist.tags,
    category: theorist.era,
    info0: [theorist.years, theorist.school].filter(Boolean).join(" · "),
  }));

  return (
    <CatalogPage
      domain="psychology"
      section="theorists"
      title="心理学家"
      description={`${entries.length} 位心理学家，按时代排列。每篇讲他做了什么研究、提出了什么理论，以及后来的证据怎么看。`}
      accent={subjectAccent("psychology")}
      unit="位"
      entries={entries}
    />
  );
}
