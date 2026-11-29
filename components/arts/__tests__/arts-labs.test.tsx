// @vitest-environment happy-dom
import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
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
    const slider = screen.getByRole<HTMLInputElement>("slider", { name: "观察框位置" });
    fireEvent.change(slider, { target: { value: "70" } });
    expect(slider.value).toBe("70");
  });

  it("moves the vanishing point", () => {
    render(<PerspectiveLab />);
    fireEvent.change(screen.getByLabelText("灭点左右"), { target: { value: "200" } });
    expect((screen.getByLabelText("灭点左右") as HTMLInputElement).value).toBe("200");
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

  it("describes the features shown in each architectural drawing", () => {
    const markup = renderToStaticMarkup(<SpaceExplorerPage />);
    expect(markup.includes("剖面显示屋面轮廓与开口位置")).toBe(true);
    expect(markup.includes("轴测把底部轮廓与竖向线条画在一起")).toBe(true);
    expect(spaceMetadata.description).toContain("观察开间、屋面和空间轮廓");

    render(<SpaceExplorerPage />);
    expect(screen.getByRole("img", { name: "三开间厅堂的平面" })).toBeDefined();
    expect(screen.getByText(/红点标出正面中央的位置/)).toBeDefined();

    fireEvent.click(screen.getByRole("button", { name: "剖面" }));
    expect(screen.getByRole("img", { name: "三开间厅堂的剖面" })).toBeDefined();
    expect(screen.getByText(/屋面从两侧向屋脊升高/)).toBeDefined();
    expect(screen.getByText(/落地开口的位置/)).toBeDefined();

    fireEvent.click(screen.getByRole("button", { name: "轴测" }));
    expect(screen.getByRole("img", { name: "三开间厅堂的轴测" })).toBeDefined();
    expect(screen.getByText(/同时辨认厅堂的进深和高度/)).toBeDefined();
  });
});
