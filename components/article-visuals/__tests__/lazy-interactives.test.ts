import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const read = (file: string) => readFileSync(join(process.cwd(), file), "utf8");

// next/dynamic splits a chunk only when a client module calls it. Called from
// a server module, or imported there directly, a one-article interactive is
// bundled into the JS of every article on the route.
const SERVER_MODULES = [
  "app/mathematics/concepts/[slug]/page.tsx",
  "app/psychology/phenomena/[slug]/page.tsx",
  "components/article-visuals/GaloisFigure.tsx",
];

const CLIENT_WRAPPERS: [file: string, interactives: string[]][] = [
  [
    "app/mathematics/concepts/[slug]/ConceptInteractives.tsx",
    [
      "@/subjects/mathematics/components/visualizations/ProbabilityVisualizer",
      "@/components/article-visuals/SlidingPuzzleControls",
    ],
  ],
  [
    "app/psychology/phenomena/[slug]/PhenomenonInteractives.tsx",
    ["@/subjects/psychology/components/visualizations/SequenceExperiment"],
  ],
  ["components/article-visuals/GaloisControlsLazy.tsx", ["./GaloisControls"]],
];

describe("one-article interactives", () => {
  it.each(SERVER_MODULES)("%s reaches them only through a client wrapper", (file) => {
    const source = read(file);
    expect(source).not.toMatch(/^["']use client["']/);
    expect(source).not.toContain("next/dynamic");
    expect(source).not.toMatch(
      /(?:ProbabilityVisualizer|SequenceExperiment|SlidingPuzzleControls|GaloisControls)["']\)?;?$/m
    );
  });

  it.each(CLIENT_WRAPPERS)(
    "%s loads them on demand behind a reserved-height status placeholder",
    (file, interactives) => {
      const source = read(file);
      expect(source).toMatch(/^"use client";/);
      expect(source).toContain('from "next/dynamic"');
      expect(source).not.toContain("ssr: false");
      expect(source).toContain('role="status"');
      expect(source).toContain("示意正在载入");
      for (const specifier of interactives) {
        expect(source).toContain(`import("${specifier}")`);
        const options = source.slice(source.indexOf(`import("${specifier}")`)).split(");")[0];
        expect(options).toMatch(/loading:[^]*min-h-\[/);
      }
    }
  );
});
