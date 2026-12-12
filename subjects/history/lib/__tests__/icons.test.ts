import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { ICON_PATHS } from "../icon-paths";
import { icon } from "../icons";
import { CAT_ICONS, DETAIL_ICONS } from "../icon-names";
import { timelineIcon } from "../timeline-icons";
import { ERA_SUMMARY } from "@/content/human-history/data/generated/era-summary";

const SCANNED_DIRS = ["subjects/history", "app/human-history", "content/human-history"];
const SCANNED_EXTENSIONS = new Set([".js", ".jsx", ".ts", ".tsx", ".mjs", ".json", ".md", ".mdx"]);
// The map defines every name it holds, and this file names icons on purpose.
const NOT_A_REFERENCE = new Set([
  path.normalize("subjects/history/lib/icon-paths.ts"),
  path.normalize("subjects/history/lib/timeline-icon-paths.ts"),
  path.normalize("subjects/history/lib/__tests__/icons.test.ts"),
]);
const ICON_NAME = /\bmdi:[a-z0-9]+(?:-[a-z0-9]+)*/g;
// Catches a name from another icon set, which ICON_NAME would not see:
// `icon: "set:name"` / `emoji: "set:name"` data fields and `icon("set:name")`.
const NAMED_ICON = /(?:\b(?:icon|emoji)"?:\s*|\bicon\(\s*)["']([a-z0-9-]+:[a-z0-9-]+)["']/g;

function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(file);
    if (!SCANNED_EXTENSIONS.has(path.extname(entry.name)) || NOT_A_REFERENCE.has(file)) return [];
    return [file];
  });
}

const sources = SCANNED_DIRS.flatMap(sourceFiles).map((file) => ({
  file,
  text: readFileSync(file, "utf-8"),
}));

describe("human-history icons", () => {
  it("has local path data for every icon name the code and content reference", () => {
    const missing = sources.flatMap(({ file, text }) =>
      [...new Set(text.match(ICON_NAME))]
        .filter((name) => !(name in ICON_PATHS))
        .map((name) => `${name} (${file})`)
    );
    expect(missing).toEqual([]);
    // Guards the scan itself: an empty walk would pass the assertion above.
    expect(sources.filter(({ text }) => text.match(ICON_NAME)).length).toBeGreaterThan(3);
  });

  it("has no data field or icon() call that names an icon from another set", () => {
    const named = sources.flatMap(({ file, text }) =>
      [...text.matchAll(NAMED_ICON)].map((match) => ({ file, name: match[1]! }))
    );
    // Lessons, eras, region tabs and the literal icon() calls all land here.
    expect(named.length).toBeGreaterThan(30);
    expect(
      named.filter(({ name }) => !(name in ICON_PATHS)).map(({ name, file }) => `${name} (${file})`)
    ).toEqual([]);
  });

  it("holds only path data, since each value is written into innerHTML", () => {
    for (const [name, d] of Object.entries(ICON_PATHS)) {
      expect(d, name).toMatch(/^[Mm][MmLlHhVvCcSsQqTtAaZz0-9 .,-]+$/);
    }
  });

  it("does not fall back to the remote Iconify web component", () => {
    const remote = sources
      .filter(({ text }) => /<iconify-icon|iconify\.design/.test(text))
      .map(({ file }) => file);
    expect(remote).toEqual([]);
  });

  it("renders an inline, decorative svg at the requested size", () => {
    const html = icon("mdi:close", 16);
    expect(html).toContain(`<path d="${ICON_PATHS["mdi:close"]}"/>`);
    expect(html).toContain('viewBox="0 0 24 24" width="16" height="16"');
    expect(html).toContain('fill="currentColor" aria-hidden="true"');
    expect(html).toContain("display:inline-block;vertical-align:middle");
    expect(icon("mdi:account", "1em", "baseline")).toContain('width="1em" height="1em"');
  });

  it("renders the timeline's era, category, region and detail icons with local paths", () => {
    const timelineSource = readFileSync("subjects/history/page-renderers/timeline.js", "utf-8");
    const cardSource = readFileSync(
      "subjects/history/page-renderers/timeline-paginated-card.js",
      "utf-8"
    );
    const sprite = readFileSync("public/icons/history-timeline.svg", "utf-8");
    const names = [
      ...ERA_SUMMARY.map((era) => era.icon),
      ...Object.values(CAT_ICONS),
      DETAIL_ICONS.facts,
      DETAIL_ICONS.quote,
      DETAIL_ICONS.expand,
      ...(timelineSource.match(ICON_NAME) ?? []),
      ...(cardSource.match(ICON_NAME) ?? []),
    ];
    for (const name of new Set(names)) {
      expect(timelineIcon(name), name).toContain(
        `<use href="/icons/history-timeline.svg#${name}"/>`
      );
      expect(sprite, name).toContain(
        `<symbol id="${name}" viewBox="0 0 24 24"><path d="${ICON_PATHS[name]}"/></symbol>`
      );
    }
  });
});
