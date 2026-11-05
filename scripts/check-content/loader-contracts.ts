import { createKnowledgeBase } from "../../lib/generic-kb.ts";
import { createDialogues } from "../../lib/generic-dialogues.ts";
import { COSMOLOGY_KB_DATA } from "../../content/cosmology/knowledge-base-data.ts";
import { COSMOLOGY_DIALOGUES_DATA } from "../../content/cosmology/dialogues-data.ts";
import { countCjkChars } from "./depth.ts";
import type { CheckResult } from "./types.ts";

function checkKnowledgeBases(): CheckResult[] {
  const results: CheckResult[] = [];
  for (const domain of ["cosmology", "life-science", "mathematics", "universe-physics"]) {
    const kb = createKnowledgeBase(domain);
    for (const slug of kb.getSlugs()) {
      const file = `${domain}/knowledge-base/${slug}`;
      const article = kb.getArticleBySlug(encodeURIComponent(slug));
      if (!article?.content.trim())
        results.push({
          file,
          issues: [{ type: "error", message: "Article does not resolve after URL encoding (404)" }],
        });
      else if (domain === "mathematics" && countCjkChars(article.content) < 2200)
        results.push({
          file,
          issues: [{ type: "error", message: "Mathematics KB article needs 2200 CJK chars" }],
        });
    }
  }
  return results;
}

function checkDialogues(): CheckResult[] {
  const results: CheckResult[] = [];
  for (const domain of ["cosmology", "universe-physics"]) {
    const dialogues = createDialogues(domain);
    for (const slug of dialogues.getSlugs()) {
      if (!dialogues.getBySlug(slug))
        results.push({
          file: `${domain}/dialogues/${slug}`,
          issues: [{ type: "error", message: "Dialogue does not resolve (404)" }],
        });
    }
  }
  return results;
}

function checkMirrors(): CheckResult[] {
  const kb = createKnowledgeBase("cosmology");
  const dialogues = createDialogues("cosmology");
  return [
    ...COSMOLOGY_KB_DATA.filter(({ slug }) => !kb.getArticleBySlug(slug)).map(
      ({ slug }) => `cosmology/knowledge-base/${slug}`
    ),
    ...COSMOLOGY_DIALOGUES_DATA.filter(({ slug }) => !dialogues.getBySlug(slug)).map(
      ({ slug }) => `cosmology/dialogues/${slug}`
    ),
  ].map((file) => ({
    file,
    issues: [{ type: "warning", message: "Search mirror points to a missing article" }],
  }));
}

export function checkLoaderContracts(): CheckResult[] {
  return [...checkKnowledgeBases(), ...checkDialogues(), ...checkMirrors()];
}
