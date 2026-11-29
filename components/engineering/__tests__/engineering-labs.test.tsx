// @vitest-environment happy-dom
import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ChipProcessFlow } from "../ChipProcessFlow";
import { GridFlowSimulator } from "../GridFlowSimulator";
import { MaterialsProfile } from "../MaterialsProfile";
import { StructureLoadLab } from "../StructureLoadLab";

afterEach(cleanup);

describe("engineering labs", () => {
  it("lists line flows and updates when wind rises", () => {
    render(<GridFlowSimulator />);
    const before = screen.getByText(/最重走廊负载率/).nextElementSibling?.textContent;
    fireEvent.change(screen.getByLabelText("风电出力"), { target: { value: "90" } });
    const after = screen.getByText(/最重走廊负载率/).nextElementSibling?.textContent;
    expect(after).not.toBe(before);
    expect(screen.getByLabelText("五节点直流潮流教学电网，线路颜色表示负载率")).toBeDefined();
  });

  it("moves the peak moment with the load position", () => {
    render(<StructureLoadLab />);
    expect(screen.getByLabelText("简支梁弯矩图")).toBeDefined();
    const load = screen.getByRole("slider", {
      name: "集中力",
      description: "向下的教学荷载，不是施工吊重",
    });
    const position = screen.getByRole("slider", {
      name: "作用位置",
      description: "跨度 10 m 简支梁，从左支座量起",
    });
    expect(load.getAttribute("aria-valuetext")).toBe("80 kN");
    expect(position.getAttribute("aria-valuetext")).toBe("4.0 m");
    const before = screen.getByText(/最大弯矩/).nextElementSibling?.textContent;
    fireEvent.change(position, { target: { value: "5" } });
    const after = screen.getByText(/最大弯矩/).nextElementSibling?.textContent;
    expect(after).not.toBe(before);
    expect(position.getAttribute("aria-valuetext")).toBe("5.0 m");
  });

  it("plots an off-grid beam peak above the teaching threshold", () => {
    render(<StructureLoadLab />);
    fireEvent.change(screen.getByRole("slider", { name: "集中力" }), { target: { value: "75" } });
    fireEvent.change(screen.getByRole("slider", { name: "作用位置" }), {
      target: { value: "4.1" },
    });

    expect(screen.getByText("最大弯矩").nextElementSibling?.textContent).toBe("181 kN·m");
    expect(screen.getByText("约在 4.1 m")).toBeTruthy();
    expect(screen.getByText("已越过虚线")).toBeTruthy();

    const chart = screen.getByRole("img", { name: "简支梁弯矩图" });
    const loadLine = chart.querySelector('line[stroke-dasharray="2 3"]')!;
    const peak = `L ${loadLine.getAttribute("x1")} ${loadLine.getAttribute("y1")}`;
    expect(
      chart
        .querySelector("path")
        ?.getAttribute("d")
        ?.split(/ (?=[ML] )/)
    ).toContain(peak);
  });

  it("switches the materials profile", () => {
    render(<MaterialsProfile />);
    expect(screen.getByRole("button", { name: "结构钢" }).getAttribute("aria-pressed")).toBe(
      "true"
    );
    fireEvent.click(screen.getByRole("button", { name: "铝合金" }));
    expect(screen.getByRole("button", { name: "铝合金" }).getAttribute("aria-pressed")).toBe(
      "true"
    );
    expect(screen.getByText(/6061-T6/)).toBeDefined();
  });

  it("opens each chip process stage", () => {
    render(<ChipProcessFlow />);
    fireEvent.click(screen.getByRole("button", { name: "8. 封装测试" }));
    expect(screen.getByRole("heading", { name: /封装测试/ })).toBeDefined();
    expect(screen.getByText(/不写具体键合图/)).toBeDefined();
  });
});
