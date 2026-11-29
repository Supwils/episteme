import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { collectArticleSources } from "../article-sources";
import { collectArticles } from "../articles";

vi.mock("node:fs", async (importOriginal) => {
  const original = await importOriginal<typeof import("node:fs")>();
  return { ...original, readFileSync: vi.fn(original.readFileSync) };
});

afterEach(() => vi.mocked(readFileSync).mockReset());

describe("public article validation", () => {
  it("only includes the extensions served by singular and plural frontier routes", () => {
    const root = mkdtempSync(join(tmpdir(), "episteme-article-sources-"));
    try {
      for (const section of ["frontier", "frontiers"]) {
        const route = join(root, "app", "engineering", section, "[slug]");
        const content = join(root, "content", "engineering", section);
        mkdirSync(route, { recursive: true });
        mkdirSync(content, { recursive: true });
        writeFileSync(join(route, "page.tsx"), "");
        writeFileSync(join(content, "markdown.md"), "");
        writeFileSync(join(content, "mdx.mdx"), "");
      }
      const urls = collectArticleSources(root).map(({ url }) => url);
      expect(urls.sort()).toEqual([
        "/engineering/frontier/markdown",
        "/engineering/frontiers/markdown",
        "/engineering/frontiers/mdx",
      ]);
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });

  it("rejects malformed frontmatter instead of generating a slug-titled article", async () => {
    const original = await vi.importActual<typeof import("node:fs")>("node:fs");
    vi.mocked(readFileSync).mockImplementation((file, options) =>
      String(file).endsWith("chemistry/methods/thermal-analysis.mdx")
        ? "---\ntitle: Broken: YAML\n---\n# A heading cannot repair metadata\n"
        : original.readFileSync(file, options)
    );
    expect(() => collectArticles()).toThrow(/thermal-analysis/);
  });
});
