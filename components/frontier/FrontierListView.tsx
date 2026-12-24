import { subjectAccent } from "@/lib/design/domain-accent";
import { CatalogPage } from "@/components/chrome/CatalogPage";
import { createFrontier, FRONTIER_DOMAIN_CONFIG, type FrontierDomain } from "@/lib/frontier";

export function FrontierListView({ domain }: { domain: FrontierDomain }) {
  const config = FRONTIER_DOMAIN_CONFIG[domain];
  const entries = createFrontier(domain)
    .getAllArticles()
    .map((article) => ({
      slug: article.slug,
      title: article.title,
      titleEn: article.titleEn || undefined,
      excerpt: article.excerpt,
      tags: article.tags,
      category: article.category || "研究前沿",
      info0: article.horizon || undefined,
      people: article.researchers.slice(0, 3).join(" · ") || undefined,
    }));

  return (
    <CatalogPage
      domain={domain}
      section="frontier"
      title="研究前沿"
      description={`${config.label}里还没有定论的问题：谁在研究，近年有什么进展，哪些部分仍然未知。`}
      accent={subjectAccent(domain)}
      entries={entries}
    />
  );
}
