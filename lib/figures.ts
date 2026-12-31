import fs from "node:fs";
import path from "node:path";

/**
 * 文章示意图：content-assets/figures/<id>.svg，服务端内联，随明暗主题换色。
 * 画法与检查见 docs/图像管线指南.md「示意图」。
 */
export const FIGURES_DIR = path.join(process.cwd(), "content-assets", "figures");

/** Colour words an SVG source may use, so one drawing works in both themes. */
export const FIGURE_COLORS: Record<string, string> = {
  "@ink": "var(--color-fg-primary)",
  "@soft": "var(--color-fg-secondary)",
  "@line": "var(--color-border-strong)",
  "@panel": "var(--color-bg-panel)",
  "@accent": "var(--figure-accent)",
  "@brass": "var(--brass-ink)",
  "@warn": "var(--cinnabar-ink)",
};

type Figure = {
  /** What the drawing shows, for readers who cannot see it. */
  alt: string;
  viewBox: string;
  body: string;
};

export function loadFigure(id: string): Figure | undefined {
  const file = path.join(FIGURES_DIR, `${id}.svg`);
  if (!/^[a-z0-9-]+$/.test(id) || !fs.existsSync(file)) return undefined;
  const source = fs.readFileSync(file, "utf8");
  const [, viewBox, content] = source.match(/<svg[^>]*viewBox="([^"]+)"[^>]*>([\s\S]*)<\/svg>/)!;
  const alt = content!.match(/<title>([\s\S]*?)<\/title>/)![1]!.trim();
  const body = content!
    .replace(/<title>[\s\S]*?<\/title>/, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/@[a-z]+/g, (word) => FIGURE_COLORS[word] ?? word)
    .replace(/>\s+</g, "><")
    .trim();
  return { alt, viewBox: viewBox!, body };
}
