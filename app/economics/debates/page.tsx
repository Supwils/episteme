import type { Metadata } from "next";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { extractExcerpt } from "@/lib/content-utils";
import { ECONOMICS_ACCENT, formatPeriod } from "@/subjects/economics/lib/constants";
import { economicsFigureLabel } from "@/subjects/economics/lib/figure-label";
import { getAllDebates } from "@/subjects/economics/lib/mdx";

export const metadata: Metadata = {
  title: "经济学辩论 — Episteme · 格致",
  description: "政府干预 vs 自由市场、供给 vs 需求侧等经典经济学论战",
};

export default function DebatesPage() {
  const debates = getAllDebates();

  return (
    <CatalogPage
      domain="economics"
      section="debates"
      title="大争论"
      description={`${debates.length} 场至今没有定论的经济学争论。每篇列出双方的理由和证据，也说明分歧究竟在哪里。`}
      accent={ECONOMICS_ACCENT}
      entries={debates.map((debate) => ({
        slug: debate.slug,
        title: debate.title,
        titleEn: debate.title_en,
        excerpt: debate.summary ?? extractExcerpt(debate.content, 120),
        tags: debate.tags,
        category: "大争论",
        info0: formatPeriod(debate.period),
        keywords: debate.key_figures,
        people: debate.key_figures
          .slice(0, 4)
          .map((name) => economicsFigureLabel(name, debate.content))
          .join("、"),
      }))}
      unit="场"
    />
  );
}
