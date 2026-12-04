// @vitest-environment happy-dom
import React from "react";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";
import ChronologyScalePage from "@/app/anthropology/chronology-scale/page";
import { KinshipDiagram } from "../KinshipDiagram";
import { MaterialCultureMap } from "../MaterialCultureMap";
import { ReciprocityLab } from "../ReciprocityLab";

afterEach(cleanup);

describe("anthropology labs", () => {
  it("switches to the Iroquois kinship type", () => {
    render(<KinshipDiagram />);
    fireEvent.click(screen.getByRole("button", { name: "易洛魁型" }));
    expect(screen.getByRole("button", { name: "易洛魁型" }).getAttribute("aria-pressed")).toBe(
      "true"
    );
    expect(screen.getByText(/另成一类/)).toBeDefined();
  });

  it("keeps svg kinship names distinct from chips", () => {
    render(<KinshipDiagram />);
    fireEvent.click(screen.getByRole("button", { name: "生父称谓位置" }));
    expect(screen.getByRole("button", { name: "生父称谓位置" }).getAttribute("aria-pressed")).toBe(
      "true"
    );
  });

  it("merges both sides of the family under the Eskimo type", () => {
    render(<KinshipDiagram />);
    const termAt = (position: string) => {
      fireEvent.click(screen.getByRole("button", { name: `${position}称谓位置` }));
      return screen.getByText(/选中位置在此系统里叫/).textContent?.match(/「(.+?)」/)?.[1];
    };
    expect(termAt("父之兄弟")).toBe(termAt("母之兄弟"));
    expect(termAt("父之姊妹")).toBe(termAt("母之姊妹"));
    expect(termAt("平行表亲")).toBe(termAt("交叉表亲"));
    expect(termAt("父之兄弟")).not.toBe(termAt("生父"));
  });

  it("selects a schematic material region", () => {
    render(<MaterialCultureMap />);
    fireEvent.click(screen.getByRole("button", { name: "西非铜铸示意位置" }));
    expect(screen.getByText(/贝宁铜饰板/)).toBeDefined();
  });

  it("explains superposition and keeps the selected layer when switching to absolute dating", () => {
    const markup = renderToStaticMarkup(<ChronologyScalePage />);
    expect(markup.includes("上层覆盖下层，先沉积的在下")).toBe(true);

    render(<ChronologyScalePage />);
    const layers = within(screen.getByRole("group", { name: "史前年代标尺" }));
    const upper = layers.getByRole("button", { name: "上层" });
    const middle = layers.getByRole("button", { name: "中层" });
    const lower = layers.getByRole("button", { name: "下层" });
    expect(middle.getAttribute("aria-pressed")).toBe("true");
    expect(upper.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(lower);

    fireEvent.click(screen.getByRole("button", { name: "绝对测年" }));
    expect(screen.getByRole("button", { name: "绝对测年" }).getAttribute("aria-pressed")).toBe(
      "true"
    );
    expect(lower.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText(/碳十四/)).toBeDefined();
    expect(screen.getByText(/更老的样品仍可能被后期坑打破/)).toBeDefined();
  });

  it("selects balanced reciprocity", () => {
    render(<ReciprocityLab />);
    fireEvent.click(screen.getByRole("button", { name: "均衡互惠" }));
    expect(screen.getByRole("button", { name: "均衡互惠" }).getAttribute("aria-pressed")).toBe(
      "true"
    );
    expect(screen.getByText(/库拉圈/)).toBeDefined();
  });
});
