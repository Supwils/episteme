// @vitest-environment happy-dom
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import Breadcrumb from "../Breadcrumb";

afterEach(cleanup);

describe("Breadcrumb", () => {
  it("keeps the medical page location and every parent link available", () => {
    render(
      <Breadcrumb
        items={[
          { label: "医学与公共卫生", href: "/medicine" },
          { label: "公共卫生与卫生系统", href: "/medicine/public-health" },
          { label: "卫生经济学与优先排序" },
        ]}
      />
    );
    const nav = screen.getByRole("navigation", { name: "当前位置" });
    const list = within(nav).getByRole("list");
    expect(list.classList.contains("flex-wrap")).toBe(true);
    expect(within(list).getAllByRole("listitem")).toHaveLength(4);
    expect(
      within(list).getByRole("link", { name: "公共卫生与卫生系统" }).getAttribute("href")
    ).toBe("/medicine/public-health");
    expect(within(list).getByText("卫生经济学与优先排序").getAttribute("aria-current")).toBe(
      "page"
    );
  });

  it("keeps the legacy category path and identifies the current page", () => {
    render(<Breadcrumb category="thinkers" currentTitle="苏格拉底" />);
    const nav = screen.getByRole("navigation", { name: "当前位置" });
    expect(within(nav).getByRole("link", { name: "哲学家" }).getAttribute("href")).toBe(
      "/philosophy/thinkers"
    );
    expect(within(nav).getByText("苏格拉底").getAttribute("aria-current")).toBe("page");
  });
});
