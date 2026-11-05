import { readFileSync } from "node:fs";
import { basename } from "node:path";
import { importClosure, isClientModule, sourceModules } from "@/scripts/analysis/module-graph";
import { describe, expect, it } from "vitest";

const ROOTS = ["app", "components", "subjects"];
const HEAVY_MODULES = ["backlinks-index", "wiki-link-index"];

/**
 * The generated link indexes are ~275 KB and ~205 KB of data. Reading one from
 * a `"use client"` module drags the whole thing into the browser bundle (it
 * cost every article page ~40 KB gzip before <Backlinks> moved to the server),
 * and nothing about that failure is visible without inspecting the chunks.
 */
describe("generated link indexes stay server-side", () => {
  const clientModules = ROOTS.flatMap(sourceModules).filter((file) =>
    isClientModule(readFileSync(file, "utf8"), file)
  );

  it("finds client modules to check (guard against a vacuous pass)", () => {
    expect(clientModules.length).toBeGreaterThan(0);
  });

  it("keeps the backlink and wiki-link indexes out of every client module", () => {
    const offenders = clientModules.flatMap((file) => {
      const hits = [...importClosure(file)].filter((dependency) =>
        HEAVY_MODULES.some((module) => basename(dependency) === `${module}.ts`)
      );
      return hits.map((hit) => `${file} -> ${hit}`);
    });
    expect(offenders).toEqual([]);
  });
});
