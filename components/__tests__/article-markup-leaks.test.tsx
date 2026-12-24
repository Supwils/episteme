import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";

// A book title and two genetic-algorithm schemata really contain these characters.
const LITERAL = ["Ratf**ked", "1****", "1***1"];
const LEAK = /.{0,20}(?:\$[^\d\s]|\d°?\$|\\[a-zA-Z(\[]|\*\*|\]\((?:https?:|\/)).{0,30}/g;

function visibleText(source: string): string {
  const body = source.replace(/^---[\s\S]*?\n---/, "").replace(/```[\s\S]*?```/g, "");
  return LITERAL.reduce(
    (text, literal) => text.replaceAll(literal, ""),
    renderToStaticMarkup(<MarkdownRenderer content={body} />)
      .replace(/<code[\s\S]*?<\/code>/g, "")
      .replace(/<span[^>]*class="katex-mathml"[\s\S]*?<\/math><\/span>/g, "")
      .replace(/<style[\s\S]*?<\/style>/g, "")
      .replace(/<[^>]+>/g, "")
  );
}

describe("published articles", () => {
  it("shows the reader no TeX source or Markdown marks", () => {
    const files = execFileSync("git", ["ls-files", "-z", "--", "content"], {
      encoding: "utf8",
      maxBuffer: 16 * 1024 * 1024,
    })
      .split("\0")
      .filter((file) => /\.mdx?$/.test(file) && existsSync(file));
    expect(files.length).toBeGreaterThan(1000);
    const leaks = files.flatMap((file) =>
      (visibleText(readFileSync(file, "utf8")).match(LEAK) ?? []).map((text) => `${file}: ${text}`)
    );
    expect(leaks).toEqual([]);
  }, 60_000);
});
