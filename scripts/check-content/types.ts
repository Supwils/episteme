import type { ArticleSource } from "../../lib/search/article-sources.ts";

export interface Issue {
  type: "error" | "warning";
  message: string;
  line?: number;
}

export interface CheckResult {
  file: string;
  issues: Issue[];
}

export interface AuditArticle extends ArticleSource {
  frontmatter: Record<string, unknown>;
  body: string;
}
