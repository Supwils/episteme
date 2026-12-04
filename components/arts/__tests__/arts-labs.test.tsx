// @vitest-environment happy-dom
import React from "react";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";
import DetailComparatorPage, { metadata } from "@/app/arts/detail-comparator/page";
import SpaceExplorerPage, { metadata as spaceMetadata } from "@/app/arts/space-explorer/page";
import { ArtExchangeMap } from "../ArtExchangeMap";
import { PerspectiveLab } from "../PerspectiveLab";
import { PigmentProfile } from "../PigmentProfile";

afterEach(cleanup);

describe("arts labs", () => {
  it("describes the movable observation frame in the page and slider", () => {
    const markup = renderToStaticMarkup(<DetailComparatorPage />);
    expect(markup).toContain("移动观察框");
    expect(metadata.description).toContain("观察框");

    render(<DetailComparatorPage />);
    const slider = screen.getByRole<HTMLInputElement>("slider", { name: "横向位置" });
    fireEvent.change(slider, { target: { value: "70" } });
    expect(slider.value).toBe("70");
    fireEvent.change(screen.getByRole("slider", { name: "纵向位置" }), {
      target: { value: "100" },
    });
    const outline = screen.getByRole("img", { name: "轮廓优先局部放大" });
    const mass = screen.getByRole("img", { name: "色块优先局部放大" });
    expect(outline.getAttribute("viewBox")).toBe("102 78 44 44");
    expect(mass.getAttribute("viewBox")).toBe("102 78 44 44");
    expect(outline.querySelector("ellipse")?.getAttribute("rx")).toBe(
      mass.querySelector("ellipse")?.getAttribute("rx")
    );

    fireEvent.click(screen.getByRole("button", { name: "桌面边缘" }));
    expect(outline.getAttribute("viewBox")).toBe("66 78 44 44");
    expect(mass.getAttribute("viewBox")).toBe("66 78 44 44");
    expect(screen.getByText(/怎样被瓶身遮住/)).toBeTruthy();
  });

  it("moves the vanishing point", () => {
    render(<PerspectiveLab />);
    const control = screen.getByRole<HTMLInputElement>("slider", { name: "灭点左右" });
    fireEvent.change(control, { target: { value: "200" } });
    expect(control.value).toBe("200");
  });

  it("moves both vanishing points along the shared horizon and toggles the guides", () => {
    render(<PerspectiveLab />);
    fireEvent.click(screen.getByRole("button", { name: "两点透视" }));
    const graph = screen.getByRole("img", { name: "两点透视箱体" });
    fireEvent.change(screen.getByRole("slider", { name: "视平线高度" }), {
      target: { value: "148" },
    });
    fireEvent.change(screen.getByRole("slider", { name: "左灭点位置" }), {
      target: { value: "80" },
    });
    const points = [...graph.querySelectorAll("circle")].map((point) => [
      point.getAttribute("cx"),
      point.getAttribute("cy"),
    ]);
    expect(points).toEqual([
      ["80", "32"],
      ["232", "32"],
    ]);
    fireEvent.click(screen.getByRole("button", { name: "显示辅助线" }));
    expect(graph.querySelector("circle")).toBeNull();
    expect(graph.querySelectorAll("polygon")).toHaveLength(3);
  });

  it("selects a pigment layer", () => {
    render(<PigmentProfile />);
    fireEvent.click(screen.getByRole("button", { name: "光油" }));
    expect(screen.getByRole("button", { name: "光油" }).getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText(/最外层保护膜/)).toBeDefined();
  });

  it("keeps svg layer names distinct from chips", () => {
    render(<PigmentProfile />);
    fireEvent.click(screen.getByRole("button", { name: "光油层位" }));
    expect(screen.getByRole("button", { name: "光油层位" }).getAttribute("aria-pressed")).toBe(
      "true"
    );
  });

  it("selects an exchange route", () => {
    render(<ArtExchangeMap />);
    fireEvent.click(screen.getByRole("button", { name: "瓷器与模仿" }));
    expect(screen.getByText(/景德镇瓷器/)).toBeDefined();
  });

  it("keeps svg route names distinct from chips", () => {
    render(<ArtExchangeMap />);
    expect(screen.getByRole("button", { name: "瓷器与模仿路径" })).toBeDefined();
  });

  it("selects the closest route when another route receives the pointer click", () => {
    render(<ArtExchangeMap />);
    const map = screen.getByRole("group", { name: /全球艺术交流示意/ });
    Object.defineProperty(map, "getScreenCTM", {
      value: () => ({ inverse: () => ({ a: 0.5, b: 0, c: 0, d: 0.5, e: -12.5, f: -7.5 }) }),
    });
    const silkRoute = screen.getByRole("button", { name: "丝路与颜料路径" });
    const porcelainRoute = screen.getByRole("button", { name: "瓷器与模仿路径" });

    fireEvent.click(screen.getByRole("button", { name: "瓷器与模仿" }));
    expect(porcelainRoute.getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(porcelainRoute, { detail: 1, clientX: 294, clientY: 79 });
    expect(silkRoute.getAttribute("aria-pressed")).toBe("true");
    expect(porcelainRoute.getAttribute("aria-pressed")).toBe("false");
    expect(screen.getByText(/群青的原料/)).toBeTruthy();

    fireEvent.keyDown(porcelainRoute, { key: "Enter" });
    expect(porcelainRoute.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText(/景德镇瓷器/)).toBeTruthy();
  });

  it("distinguishes site comparisons from movement and links the relevant source", () => {
    render(<ArtExchangeMap />);
    fireEvent.click(screen.getByRole("button", { name: "几何纹样" }));
    expect(screen.getByText("泰尔詹 ↔ 伊斯法罕")).toBeTruthy();
    expect(screen.getByRole("link", { name: /建筑镶嵌纹样对照图/ }).getAttribute("href")).toContain(
      "LuSteinhardt2007.pdf"
    );
    fireEvent.click(screen.getByRole("button", { name: "浮世绘与再创作" }));
    expect(screen.getByText("江户 → 巴黎")).toBeTruthy();
    expect(
      screen.getByRole("link", { name: /歌川广重原版与梵高油画/ }).getAttribute("href")
    ).toContain("vangoghmuseum.nl");
  });

  it("describes the features shown in each architectural drawing", () => {
    const markup = renderToStaticMarkup(<SpaceExplorerPage />);
    expect(markup).toContain("先从平面选一处剖切位置");
    expect(markup).toContain("轴测图把剖切面放回整座建筑");
    expect(spaceMetadata.description).toContain("观察开间、屋面和空间轮廓");

    render(<SpaceExplorerPage />);
    expect(screen.getByRole("img", { name: "三开间厅堂的平面" })).toBeDefined();
    expect(screen.getByText(/正面中央的缺口标出入口/)).toBeDefined();

    fireEvent.click(screen.getByRole("button", { name: "剖面" }));
    expect(screen.getByRole("img", { name: "三开间厅堂的剖面" })).toBeDefined();
    expect(screen.getByText(/屋面从两侧向屋脊升高/)).toBeDefined();
    expect(screen.getByText(/剖切线通过正面的落地开口/)).toBeDefined();

    fireEvent.click(screen.getByRole("button", { name: "轴测" }));
    expect(screen.getByRole("img", { name: "三开间厅堂的轴测" })).toBeDefined();
    expect(screen.getByText(/同时辨认厅堂的进深和高度/)).toBeDefined();
  });

  it("moves the same cut across all views and shows an opening only in the center section", () => {
    render(<SpaceExplorerPage />);
    fireEvent.click(screen.getByRole("button", { name: "右间" }));
    expect(screen.getByText("右间剖切线")).toBeDefined();
    expect(screen.getByText(/10 米.*正面切到实体墙/)).toBeDefined();

    fireEvent.click(screen.getByRole("button", { name: "剖面" }));
    const section = within(screen.getByRole("img", { name: "三开间厅堂的剖面" }));
    expect(section.queryByText("入口", { exact: true })).toBeNull();
    expect(section.getByText("6.8 m")).toBeDefined();
    expect(screen.getByRole("button", { name: "右间" }).getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(screen.getByRole("button", { name: "中间" }));
    expect(section.getByText("入口", { exact: true })).toBeDefined();

    fireEvent.click(screen.getByRole("button", { name: "轴测" }));
    const axon = screen.getByRole("img", { name: "三开间厅堂的轴测" });
    const originalCut = axon.querySelector("polygon[stroke-dasharray]")?.getAttribute("points");
    expect(originalCut).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "左间" }));
    expect(axon.querySelector("polygon[stroke-dasharray]")?.getAttribute("points")).not.toBe(
      originalCut
    );
  });
});
