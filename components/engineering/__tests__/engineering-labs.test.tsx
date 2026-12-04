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
    const before = screen.getByText("最高线路负载率").nextElementSibling?.textContent;
    fireEvent.change(screen.getByLabelText("风电出力"), { target: { value: "90" } });
    const after = screen.getByText("最高线路负载率").nextElementSibling?.textContent;
    expect(after).not.toBe(before);
    expect(screen.getByRole("img", { name: /五节点教学电网.*六条线路都在运行/ })).toBeDefined();
  });

  it("displays a reversed and overloaded flow next to its baseline for a line outage", () => {
    render(<GridFlowSimulator />);
    fireEvent.change(screen.getByRole("combobox", { name: "线路状态" }), {
      target: { value: "1-2" },
    });
    expect(screen.getByRole("table", { name: "相同出力和负荷下的线路对照" })).toBeTruthy();
    const affected = screen.getByRole("rowheader", { name: "城市负荷—工业负荷" }).parentElement!;
    expect(affected.textContent).toContain("城市负荷 → 工业负荷 6.5 MW");
    expect(affected.textContent).toContain("工业负荷 → 城市负荷 55.0 MW");
    expect(affected.textContent).toContain("110.0% · 过载");
    expect(screen.getByRole("img", { name: /火电—城市负荷停用/ })).toBeTruthy();
    expect(screen.getByRole("cell", { name: "停用" })).toBeTruthy();
  });

  it("moves the peak moment with the load position", () => {
    render(<StructureLoadLab />);
    expect(screen.getByRole("img", { name: /简支梁荷载、剪力和弯矩图/ })).toBeDefined();
    const load = screen.getByRole("slider", {
      name: "集中力",
      description: "箭头处施加的竖向力",
    });
    const position = screen.getByRole("slider", {
      name: "集中力位置",
      description: "从左支座量起",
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
    fireEvent.change(screen.getByRole("slider", { name: "集中力位置" }), {
      target: { value: "4.1" },
    });

    expect(screen.getByText("最大弯矩").nextElementSibling?.textContent).toBe("181.4 kN·m");
    expect(screen.getByText("在 4.10 m 达到")).toBeTruthy();
    expect(screen.getByText(/^峰值高于参考线 1\.4[23] kN·m$/)).toBeTruthy();

    const chart = screen.getByRole("img", { name: /181.4 千牛米，位置 4.10 米/ });
    const peak = chart.querySelector('circle[r="4"]')!;
    const curve = chart.querySelector('path[stroke-width="2.25"]')?.getAttribute("d");
    expect(curve).toContain(` ${peak.getAttribute("cx")} ${peak.getAttribute("cy")}`);
  });

  it("retains the side of the threshold when the peak rounds to the reference value", () => {
    render(<StructureLoadLab />);
    fireEvent.click(screen.getByRole("button", { name: "两种叠加" }));
    fireEvent.change(screen.getByRole("slider", { name: "集中力位置" }), {
      target: { value: "2" },
    });
    fireEvent.change(screen.getByRole("slider", { name: "均布荷载强度" }), {
      target: { value: "9" },
    });
    fireEvent.change(screen.getByRole("slider", { name: "均布荷载起点" }), {
      target: { value: "0.2" },
    });
    fireEvent.change(screen.getByRole("slider", { name: "均布荷载终点" }), {
      target: { value: "5.3" },
    });
    expect(screen.getByText("最大弯矩").nextElementSibling?.textContent).toBe("180.0 kN·m");
    expect(screen.getByText("峰值高于参考线 0.0395 kN·m")).toBeTruthy();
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
