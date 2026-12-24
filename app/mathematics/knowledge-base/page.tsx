import type { Metadata } from "next";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { mathematicsKB } from "@/lib/mathematics-kb";
import { MATHEMATICS_ACCENT } from "@/subjects/mathematics/lib/constants";

const DESCRIPTION =
  "从证明、无穷与非欧几何，到信息论、复杂系统和因果推断：以问题史和应用脉络理解数学。";

export const metadata: Metadata = {
  title: "数学深度阅读 — Episteme · 格致",
  description: DESCRIPTION,
};

export default function MathematicsKnowledgeBasePage() {
  // The loader sorts by category, then title.
  const articles = mathematicsKB.getAllArticles();

  return (
    <CatalogPage
      domain="mathematics"
      section="knowledge-base"
      title="深度阅读"
      description={DESCRIPTION}
      accent={MATHEMATICS_ACCENT}
      entries={articles.map(({ slug, title, excerpt, tags, category }) => ({
        slug,
        title,
        excerpt,
        tags,
        category,
      }))}
    />
  );
}
