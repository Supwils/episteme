import { ESLint } from "eslint";
import { readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";

const eslint = new ESLint();
const subjects = readdirSync("subjects", { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

describe("resolved subject boundaries", () => {
  it.each(subjects)("protects %s against every supported import form", async (subject) => {
    const target = subject === "history" ? "medicine" : "history";
    const specifiers = [`@/subjects/${target}/private`, `../${target}/private`];
    for (const specifier of specifiers) {
      for (const code of [
        `import { value } from '${specifier}';`,
        `export * from '${specifier}';`,
        `import('${specifier}');`,
        `require('${specifier}');`,
        `new Worker(new URL('${specifier}', import.meta.url));`,
      ]) {
        const [result] = await eslint.lintText(code, { filePath: `subjects/${subject}/probe.ts` });
        expect(
          result!.messages.filter((m) => m.ruleId === "architecture/domain-boundaries"),
          code
        ).toHaveLength(1);
      }
    }
  });

  it("allows same-subject, shared and explicitly isolated test dependencies", async () => {
    for (const [filePath, code] of [
      [
        "subjects/medicine/probe.ts",
        "import '@/subjects/medicine/private'; import '@/lib/shared';",
      ],
      ["subjects/medicine/probe.test.ts", "import '@/subjects/history/private';"],
      ["subjects/medicine/probe.ts", "new URL('../history/events', window.location.href);"],
    ]) {
      const [result] = await eslint.lintText(code!, { filePath });
      expect(result!.messages.filter((m) => m.ruleId === "architecture/domain-boundaries")).toEqual(
        []
      );
    }
  });

  it.each(["public/sw.js", "public/sw-reading.js"])(
    "checks the owned worker %s",
    async (filePath) => {
      expect(await eslint.isPathIgnored(filePath)).toBe(false);
      const [result] = await eslint.lintText("const broken = ;", { filePath });
      expect(result!.fatalErrorCount).toBe(1);
    }
  );
});
