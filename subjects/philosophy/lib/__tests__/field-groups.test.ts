import { expect, it } from "vitest";
import { groupByField } from "../field-groups";

it("groups by the first field named and folds one-card groups into 其他主题", () => {
  const fields = [
    "归纳与确证",
    "语言哲学",
    "认识论 / 社会哲学",
    "语言哲学 · 逻辑学",
    "形而上学",
    "",
  ];
  const rows = groupByField(fields.map((field) => ({ field })));

  expect(rows.map(({ category, note }) => [category, note])).toEqual([
    ["形而上学", undefined],
    ["认识论", "认识论 / 社会哲学"],
    ["语言哲学", undefined],
    ["语言哲学", "语言哲学 · 逻辑学"],
    ["其他主题", "归纳与确证"],
    ["其他主题", undefined],
  ]);
});
