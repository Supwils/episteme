import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { importClosure, isClientModule, moduleReferences } from "./module-graph";

const roots: string[] = [];
afterEach(() => {
  for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true });
});

describe("runtime dependency analysis", () => {
  it("recognizes client directives after comments and earlier directives", () => {
    const copyright = `/* ${"license ".repeat(100)} */\n`;
    expect(isClientModule(`${copyright}'use strict'; 'use client'; export {};`)).toBe(true);
    expect(isClientModule(`import './value'; 'use client';`)).toBe(false);
    expect(isClientModule(`const example = 'use client';`)).toBe(false);
  });

  it("distinguishes runtime imports and re-exports from type-only bindings", () => {
    expect(
      moduleReferences(`
      import type { A } from './type-import';
      import { type B } from './inline-type';
      export type { A } from './type-export';
      export { type B } from './inline-type-export';
      import {} from './side-effect-import';
      export {} from './side-effect-export';
      export { type B, value } from './mixed';
      import('./dynamic'); require('./required');
      new Worker(new URL('./worker.ts', import.meta.url));
      new URL('./navigation', window.location.href);
    `)
    ).toEqual([
      "./side-effect-import",
      "./side-effect-export",
      "./mixed",
      "./dynamic",
      "./required",
      "./worker.ts",
    ]);
  });

  it("parses TypeScript generics using the module's own extension", () => {
    expect(
      moduleReferences(`const identity = <T>(value: T) => value; import('./late');`, "module.ts")
    ).toEqual(["./late"]);
  });

  it("follows aliases, barrels, workers and cycles without treating data as code", () => {
    const root = mkdtempSync(join(tmpdir(), "episteme-module-graph-"));
    roots.push(root);
    function write(file: string, source: string) {
      const path = join(root, file);
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, source);
    }
    write("components/client.tsx", `'use client'; import '@/lib/barrel'; import './data.json';`);
    write("components/data.json", JSON.stringify({ example: "import '@/lib/false-positive'" }));
    write("lib/barrel.ts", `export * from './middle.js'; export { type A } from './type-only';`);
    write(
      "lib/middle.ts",
      `import './barrel'; new Worker(new URL('./worker.ts', import.meta.url));`
    );
    write("lib/worker.ts", `import './backlinks-index';`);
    write("lib/backlinks-index.ts", "export const data = {};");
    write("lib/type-only.ts", "export type A = string;");
    write("lib/false-positive.ts", "throw new Error('data is not code');");
    expect([...importClosure(join(root, "components/client.tsx"), root)].sort()).toEqual(
      [
        "components/client.tsx",
        "components/data.json",
        "lib/backlinks-index.ts",
        "lib/barrel.ts",
        "lib/middle.ts",
        "lib/worker.ts",
      ]
        .map((file) => join(root, file))
        .sort()
    );
  });
});
