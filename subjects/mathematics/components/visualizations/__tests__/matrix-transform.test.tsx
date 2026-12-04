// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import MatrixTransformer from "../MatrixTransformer";
import { describeMatrix, multiplyMatrices, parseMatrix, rotationDraft } from "../matrix-transform";

afterEach(cleanup);

describe("matrix transformation model", () => {
  it("distinguishes exact dependence, a small invertible determinant, and rank zero", () => {
    expect(describeMatrix(parseMatrix(["0.3", "0.6", "0.1", "0.2"])!)).toMatchObject({
      determinant: "0",
      rank: 1,
    });
    expect(describeMatrix(parseMatrix(["1", "0", "0", "0.001"])!)).toMatchObject({
      determinant: "0.001",
      rank: 2,
    });
    expect(describeMatrix(parseMatrix(["0", "0", "-0", "0e10000"])!)).toMatchObject({
      determinant: "0",
      rank: 0,
    });
    expect(describeMatrix(parseMatrix(["1e-200", "0", "0", "1e-200"])!)).toMatchObject({
      determinant: "1e-400",
      rank: 2,
    });
    expect(describeMatrix(parseMatrix(["1.99e-200", "0", "0", "1e-130"])!)).toMatchObject({
      determinant: "1.99e-330",
      area: "1.99e-330",
    });
    expect(describeMatrix(parseMatrix(["3e-200", "0", "0", "1e-124"])!)).toMatchObject({
      determinant: "3e-324",
      area: "3e-324",
    });
  });

  it("uses the rightmost matrix first and preserves the sign separately from area", () => {
    const a = parseMatrix(["2", "0", "0", "1"])!;
    const b = parseMatrix(["1", "1", "0", "1"])!;
    expect(describeMatrix(multiplyMatrices(a, b))).toMatchObject({ basis2: ["2", "1"], area: "2" });
    expect(describeMatrix(multiplyMatrices(b, a))).toMatchObject({ basis2: ["1", "1"], area: "2" });
    expect(describeMatrix(parseMatrix(["0", "1", "1", "0"])!)).toMatchObject({
      determinant: "-1",
      area: "1",
      direction: -1,
    });
    expect(describeMatrix(parseMatrix(rotationDraft(90))!)).toMatchObject({
      determinant: "1",
      basis1: ["0", "1"],
      basis2: ["-1", "0"],
    });
  });

  it("rejects an unfinished decimal and a coefficient beyond the supported range", () => {
    expect(parseMatrix(["-", "0", "0", "1"])).toBeNull();
    expect(parseMatrix(["1e71", "0", "0", "1"])).toBeNull();
    expect(parseMatrix(["1e-400", "0", "0", "1"])).toBeNull();
  });
});

describe("matrix transformation lab", () => {
  it("changes the second basis image when a learner reverses the two steps", () => {
    render(<MatrixTransformer />);
    fireEvent.click(screen.getByRole("button", { name: "试试剪切与拉伸" }));
    expect(screen.getByRole("img", { name: /线性变换 AB/ })).toBeDefined();
    expect(screen.getByText("(2, 1)")).toBeDefined();
    expect(screen.getByText(/第一步 B/)).toBeDefined();
    fireEvent.click(screen.getByRole("button", { name: "先 A，再 B" }));
    expect(screen.getByRole("img", { name: /线性变换 BA/ })).toBeDefined();
    expect(screen.getByText("(1, 1)")).toBeDefined();
    expect(screen.getByText(/第一步 A/)).toBeDefined();

    fireEvent.click(screen.getByRole("button", { name: "编辑 B" }));
    const factor = screen.getByRole("group", { name: "矩阵 B" });
    expect(
      within(factor).getByRole<HTMLInputElement>("textbox", { name: /第 1 行第 2 列/ }).value
    ).toBe("1");
  });

  it("keeps an unfinished entry editable and automatically fits a large transform", () => {
    render(<MatrixTransformer />);
    const coefficient = screen.getByRole<HTMLInputElement>("textbox", {
      name: "矩阵 A 第 1 行第 1 列",
    });
    fireEvent.change(coefficient, { target: { value: "-" } });
    expect(coefficient.value).toBe("-");
    expect(screen.getByRole("status").textContent).toContain("输入有效");
    fireEvent.change(coefficient, { target: { value: "-80" } });
    expect(screen.queryByRole("status")).toBeNull();
    expect(screen.getByText("视窗 ±100")).toBeDefined();
    expect(screen.getByText(/翻转朝向/)).toBeDefined();
  });
});
