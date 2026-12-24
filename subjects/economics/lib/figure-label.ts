import { readerKeyFigureLabel } from "@/lib/reader-key-figure-label";
import { getEconomistBySlug } from "./mdx";

/** Reader-facing name for a cited figure: their own page first, then the article text. */
export function economicsFigureLabel(name: string, articleText: string): string {
  const economist = getEconomistBySlug(name.toLowerCase().replace(/[\s.]+/g, "-"));
  if (economist) return economist.title;
  const label = readerKeyFigureLabel(articleText, name);
  // Some frontmatter stores a slug ("satoshi-nakamoto") where others store the name.
  if (!/^[a-z]+(?:-[a-z]+)+$/.test(label)) return label;
  return label.replace(
    /(^|-)([a-z])/g,
    (_, dash: string, letter: string) => `${dash && " "}${letter.toUpperCase()}`
  );
}
