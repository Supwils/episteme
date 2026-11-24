import { contentPolicy } from "./inventory.ts";
import {
  CommonArticleSchema,
  DOMAIN_SCHEMAS,
  FrontierSchema,
  PracticeArticleSchema,
} from "./schemas.ts";
import { MIN_CJK_CHARS, MIN_LINES, depthIssue } from "./depth.ts";
import type { AuditArticle, Issue } from "./types.ts";

const TODO_PATTERN = /(?:^|[\s([{<])(?:TODO|FIXME|HACK|XXX)(?:\s*[:：)\]}>\-]|$)|待补|待完善/;
const BIBLIOGRAPHY =
  /延伸阅读|进一步阅读|参考书目|参考文献|参考资料|参考来源|推荐阅读|推荐阅读书目/;

function metadataIssues(article: AuditArticle): Issue[] {
  const policy = contentPolicy(article);
  if (policy === "legacy") return [];
  const schema =
    article.section === "practice"
      ? PracticeArticleSchema
      : policy === "frontier"
        ? FrontierSchema
        : CommonArticleSchema;
  const specialized =
    policy === "structured" ? DOMAIN_SCHEMAS[article.domain]?.[article.section] : undefined;
  const messages = new Set<string>();
  for (const contract of specialized ? [schema, specialized] : [schema]) {
    const result = contract.safeParse(article.frontmatter);
    if (!result.success)
      for (const issue of result.error.issues)
        messages.add(`frontmatter: ${issue.path.join(".") || "(root)"} — ${issue.message}`);
  }
  return [...messages].map((message) => ({ type: "error", message }));
}

function editorialIssues(article: AuditArticle): Issue[] {
  const issues: Issue[] = [];
  const policy = contentPolicy(article);
  if (!article.body.trim()) return [{ type: "error", message: "Article body is empty" }];
  if (policy === "legacy") return issues;
  const minLines = policy === "frontier" ? 60 : MIN_LINES[article.section];
  const minChars = policy === "frontier" ? 1800 : MIN_CJK_CHARS[article.section];
  const depth = minLines ? depthIssue(article.body, minLines, minChars ?? 2200) : null;
  if (depth) issues.push({ type: "warning", message: depth });
  if (policy === "structured" && !/^##\s+/m.test(article.body))
    issues.push({ type: "warning", message: "No ## heading found in body" });
  if (!BIBLIOGRAPHY.test(article.body))
    issues.push({ type: "warning", message: "No 延伸阅读/参考书目 section found" });
  if (article.frontmatter.status === "published")
    article.body.split("\n").forEach((line, index) => {
      if (TODO_PATTERN.test(line))
        issues.push({
          type: "warning",
          message: "TODO/FIXME found in published file",
          line: index + 1,
        });
    });
  return issues;
}

export function checkArticleMetadata(
  article: AuditArticle,
  allSlugs: ReadonlySet<string>
): Issue[] {
  const issues = [...metadataIssues(article), ...editorialIssues(article)];
  const related = article.frontmatter.related ?? article.frontmatter.related_thinkers;
  if (contentPolicy(article) !== "legacy" && Array.isArray(related))
    for (const ref of related) {
      if (typeof ref === "string" && !allSlugs.has(ref))
        issues.push({
          type: "warning",
          message: `Broken related link: "${ref}" not found in any content directory`,
        });
    }
  return issues;
}
