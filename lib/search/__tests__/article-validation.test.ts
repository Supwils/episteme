import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import { collectArticles } from "../articles";

vi.mock("node:fs", async (importOriginal) => {
  const original = await importOriginal<typeof import("node:fs")>();
  return { ...original, readFileSync: vi.fn(original.readFileSync) };
});

afterEach(() => vi.mocked(readFileSync).mockReset());

describe("public article validation", () => {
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
