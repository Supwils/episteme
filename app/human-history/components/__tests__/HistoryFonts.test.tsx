// @vitest-environment happy-dom
import { cleanup, render } from "@testing-library/react";
import type { DetachedWindowAPI } from "happy-dom";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import HistoryFonts, { HISTORY_FONT_CSS } from "../HistoryFonts";

const fontSheets = () =>
  document.head.querySelectorAll<HTMLLinkElement>(
    'link[rel="stylesheet"][href*="fonts.googleapis"]'
  );

function cssFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) return cssFiles(file);
    return entry.name.endsWith(".css") ? [file] : [];
  });
}

describe("human-history web fonts", () => {
  beforeEach(() => {
    // happy-dom would otherwise fetch the appended stylesheet over the network.
    const { settings } = (window as unknown as { happyDOM: DetachedWindowAPI }).happyDOM;
    settings.disableCSSFileLoading = true;
    settings.handleDisabledFileLoadingAsSuccess = true;
  });

  afterEach(() => {
    cleanup();
    document.head.innerHTML = "";
  });

  it("keeps the stylesheet out of the server HTML, so first paint cannot wait on it", () => {
    const html = renderToString(<HistoryFonts />);
    expect(html).not.toContain('rel="stylesheet"');
  });

  it("attaches one stylesheet for the three families once mounted", () => {
    render(<HistoryFonts />);
    render(<HistoryFonts />);
    const sheets = fontSheets();
    expect(sheets).toHaveLength(1);
    expect(sheets[0]!.href).toBe(HISTORY_FONT_CSS);
    for (const family of ["Noto+Serif+SC", "Noto+Sans+SC", "Ma+Shan+Zheng", "display=swap"]) {
      expect(HISTORY_FONT_CSS).toContain(family);
    }
  });

  it("has no remote @import in the section's stylesheets", () => {
    const files = cssFiles("app/human-history");
    expect(files.length).toBeGreaterThan(5);
    const chained = files.filter((file) =>
      /@import\s+(?:url\()?\s*["']?(?:https?:)?\/\//.test(readFileSync(file, "utf-8"))
    );
    expect(chained).toEqual([]);
  });
});
