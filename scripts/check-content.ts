import { readAuditInventory, contentPolicy } from "./check-content/inventory.ts";
import { checkArticleMetadata } from "./check-content/frontmatter.ts";
import { checkProse } from "./check-content/prose.ts";
import { checkWikiLinks } from "./check-content/links.ts";
import { checkLoaderContracts } from "./check-content/loader-contracts.ts";
import { reportContentChecks } from "./check-content/report.ts";

const { articles, failures, total } = readAuditInventory();
const coverage: Record<string, number> = {
  structured: 0,
  frontier: 0,
  legacy: 0,
  parseFailure: failures.length,
};
const allSlugs = new Set(articles.flatMap((article) => article.keys));
const results = articles.map((article) => {
  const policy = contentPolicy(article);
  coverage[policy] = (coverage[policy] ?? 0) + 1;
  return {
    file: article.file,
    issues: [...checkArticleMetadata(article, allSlugs), ...checkProse(article.body)],
  };
});

// A parse error is already actionable; loaders must not obscure the report.
const integrity = failures.length ? [] : [...checkWikiLinks(articles), ...checkLoaderContracts()];
process.exitCode = reportContentChecks(total, coverage, [...failures, ...results, ...integrity]);
