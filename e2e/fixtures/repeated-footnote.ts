import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { splitMarkdownFences } from "../../lib/markdown-fences";

// Exercise a real article through RSC, while allowing editorial citation IDs to change.
export function repeatedFootnoteArticle() {
  for (const domain of readdirSync("content").sort()) {
    const directory = join("content", domain, "frontier");
    if (!existsSync(directory)) continue;
    for (const file of readdirSync(directory)
      .filter((name) => name.endsWith(".md"))
      .sort()) {
      const prose = splitMarkdownFences(readFileSync(join(directory, file), "utf8"))
        .filter((part) => !part.fenced)
        .map((part) => part.text)
        .join("\n");
      const defined = new Set([...prose.matchAll(/^\[\^([\w-]+)\]:/gm)].map((match) => match[1]!));
      const counts = new Map<string, number>();
      for (const match of prose.matchAll(/\[\^([\w-]+)\](?!:)/g)) {
        const id = match[1]!;
        counts.set(id, (counts.get(id) ?? 0) + 1);
      }
      const repeated = [...counts].find(([id, count]) => defined.has(id) && count > 1);
      if (repeated)
        return {
          url: `/${domain}/frontier/${file.slice(0, -3)}`,
          id: `fn-${repeated[0]}`,
          count: repeated[1],
        };
    }
  }
  throw new Error(
    "Repeated-footnote browser regression needs a published frontier article with repeated citations"
  );
}
