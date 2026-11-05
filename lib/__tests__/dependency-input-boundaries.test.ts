import { expect, it } from "vitest";
import { z } from "zod";

it("rejects oversized bounded collections before walking their elements", () => {
  let visited = 0;
  const entry = z.preprocess((value) => {
    visited += 1;
    return value;
  }, z.string());
  for (const schema of [z.array(entry).max(8), z.set(entry).max(8)]) {
    const input =
      schema instanceof z.ZodSet
        ? new Set(Array.from({ length: 1000 }, (_, i) => i))
        : Array(1000).fill(0);
    const result = schema.safeParse(input);
    expect(result.success).toBe(false);
    expect(result.error?.issues).toHaveLength(1);
  }
  expect(visited).toBe(0);
  expect(z.array(entry).max(8).parse(["valid"])).toEqual(["valid"]);
  expect(visited).toBe(1);
});
