import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import { importClosure, isClientModule, sourceModules } from "@/scripts/analysis/module-graph";
import { describe, expect, it } from "vitest";

/**
 * The root layout mounts ClientShell and the site header on every route. Data
 * they import statically is downloaded by every reader, whichever page they
 * open, and nothing but the chunk size shows it. These modules may reach that
 * data only through `import()`, at the moment a bar or a menu needs it.
 */
const cwd = process.cwd();
const file = (relative: string) => path.resolve(cwd, relative);

function resolveLocal(from: string, specifier: string): string | null {
  const base = specifier.startsWith("@/")
    ? path.resolve(cwd, specifier.slice(2))
    : specifier.startsWith(".")
      ? path.resolve(path.dirname(from), specifier)
      : null;
  if (!base) return null;
  return (
    ["", ".ts", ".tsx", "/index.ts", "/index.tsx"]
      .map((suffix) => base + suffix)
      .find((candidate) => fs.existsSync(candidate) && fs.statSync(candidate).isFile()) ?? null
  );
}

/** What a module's own chunk carries: its `import` declarations, not its `import()` calls. */
function eagerClosure(entry: string): Set<string> {
  const source = ts.createSourceFile(
    entry,
    fs.readFileSync(file(entry), "utf8"),
    ts.ScriptTarget.Latest,
    true
  );
  const closure = new Set([file(entry)]);
  for (const statement of source.statements) {
    if (!ts.isImportDeclaration(statement) || statement.importClause?.isTypeOnly) continue;
    if (!ts.isStringLiteralLike(statement.moduleSpecifier)) continue;
    const target = resolveLocal(file(entry), statement.moduleSpecifier.text);
    if (target) for (const reached of importClosure(target)) closure.add(reached);
  }
  return closure;
}

describe("reading routes load on demand", () => {
  const catalog = file("lib/reading-paths-data.ts");

  it("reaches the route catalog through the bar (guard against a vacuous pass)", () => {
    expect(eagerClosure("components/ReadingPathBar.tsx")).toContain(catalog);
    expect(importClosure("components/ClientShell.tsx")).toContain(catalog);
  });

  // Whether the shell asks for the bar at all is behaviour: see ClientShell.test.tsx.
  it("keeps the bar and its route catalog out of the shell's own chunk", () => {
    const closure = eagerClosure("components/ClientShell.tsx");
    expect(closure).not.toContain(catalog);
    expect(closure).not.toContain(file("components/ReadingPathBar.tsx"));
  });
});

describe("the atlas menu carries counts, not the site statistics", () => {
  const statistics = [file("generated/site-stats.json"), file("lib/site-stats.ts")];
  const clientModules = ["app", "components", "subjects", "lib"]
    .flatMap(sourceModules)
    .filter((source) => isClientModule(fs.readFileSync(source, "utf8"), source));

  it("checks the atlas grid (guard against a vacuous pass)", () => {
    expect(clientModules).toContain("components/chrome/AtlasGrid.tsx");
    expect(importClosure("components/chrome/AtlasGrid.tsx")).toContain(file("lib/atlas.ts"));
    expect(importClosure("components/chrome/HeaderMenu.tsx")).toContain(file("lib/atlas.ts"));
  });

  // Hubs, bridges and recent articles for all subjects: 40 KB that only server pages print.
  it("keeps the full statistics out of every client module, lazy ones included", () => {
    const offenders = clientModules.flatMap((source) => {
      const closure = importClosure(source);
      return statistics
        .filter((target) => closure.has(target))
        .map((target) => `${source} -> ${path.relative(cwd, target)}`);
    });
    expect(offenders).toEqual([]);
  });

  it.each(["components/chrome/HeaderMenu.tsx", "components/MobileNav.tsx"])(
    "keeps the atlas grid and its seals out of the chunk of %s",
    (entry) => {
      const closure = eagerClosure(entry);
      expect(closure).not.toContain(file("lib/atlas.ts"));
      expect(closure).not.toContain(file("components/chrome/AtlasGrid.tsx"));
    }
  );
});
