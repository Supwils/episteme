import { readdirSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import type { ArticleSource } from "../../lib/search/article-sources.ts";
import type { CheckResult } from "./types.ts";

export const NON_PUBLIC_PROSE: Readonly<Record<string, string>> = {
  "cosmology/textures/planets/CREDITS.md": "Texture attribution, not an article.",
  "universe-physics/textures/planets/CREDITS.md": "Texture attribution, not an article.",
  "human-history/assets/maps/README.md": "Map source documentation.",
  "human-history/knowledge-base/内容深度规范.md":
    "Editorial standard excluded by the history loader.",
  "human-history/knowledge-base/审校工作台.md":
    "Editorial workspace excluded by the history loader.",
  "human-history/knowledge-base/工程守则.md": "Editorial standard excluded by the history loader.",
  "human-history/knowledge-base/开发规范.md": "Editorial standard excluded by the history loader.",
  "human-history/knowledge-base/索引.md": "Editorial index excluded by the history loader.",
  "human-history/knowledge-base/项目规划.md": "Editorial plan excluded by the history loader.",
};

// Independently walk the disk, rather than comparing two consumers of the same
// collector. New sections and nested files must be routed or explicitly explained.
function proseFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = join(directory, entry.name);
    if (entry.isDirectory()) return proseFiles(file);
    return /\.mdx?$/.test(entry.name) && !entry.name.endsWith(".narration.md") ? [file] : [];
  });
}

export function checkInventoryCoverage(
  root: string,
  sources: readonly ArticleSource[]
): CheckResult[] {
  const content = join(root, "content");
  const covered = new Set(sources.map((source) => resolve(source.file)));
  return proseFiles(content).flatMap((file) => {
    const key = relative(content, file).split("\\").join("/");
    return covered.has(resolve(file)) || NON_PUBLIC_PROSE[key]
      ? []
      : [
          {
            file,
            issues: [
              {
                type: "error" as const,
                message:
                  "Uncovered prose file: no public route or registered route alias; register the route mapping or an explicit non-public reason",
              },
            ],
          },
        ];
  });
}
