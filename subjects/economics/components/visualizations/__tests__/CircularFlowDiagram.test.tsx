// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { CircularFlowDiagram } from "../CircularFlowDiagram";

afterEach(cleanup);

it("starts and ends flow arrows outside the sector boxes", () => {
  render(<CircularFlowDiagram />);
  const diagram = screen.getByRole("group", { name: "经济循环流动图" });
  const arrows = diagram.querySelectorAll("path[marker-end]");
  expect(arrows).toHaveLength(10);
  expect(diagram.querySelector("animate")).toBeNull();
  const boxes = within(diagram)
    .getAllByRole("button")
    .map((button) => {
      const box = button.querySelector("rect")!;
      return {
        left: Number(box.getAttribute("x")),
        top: Number(box.getAttribute("y")),
        width: Number(box.getAttribute("width")),
        height: Number(box.getAttribute("height")),
      };
    });

  for (const arrow of arrows) {
    const coordinates = arrow
      .getAttribute("d")!
      .match(/-?\d+(?:\.\d+)?/g)!
      .map(Number);
    const [startX, startY, , , endX, endY] = coordinates;
    for (const [x, y] of [
      [startX!, startY!],
      [endX!, endY!],
    ]) {
      expect(
        boxes.some(
          ({ left, top, width, height }) =>
            x! > left && x! < left + width && y! > top && y! < top + height
        )
      ).toBe(false);
    }
  }
});

it("lists the same procurement flow for the government and product market disclosures", () => {
  render(<CircularFlowDiagram />);
  const government = screen.getByRole("button", { name: "政府详情" });
  fireEvent.keyDown(government, { key: "Enter" });
  expect(government.getAttribute("aria-expanded")).toBe("true");
  const panel = document.getElementById(government.getAttribute("aria-controls")!)!;
  expect(within(panel).getByText("政府 → 产品市场 · 政府采购")).toBeTruthy();

  const productMarket = screen.getByRole("button", { name: "产品市场详情" });
  fireEvent.click(productMarket);
  expect(government.getAttribute("aria-expanded")).toBe("false");
  expect(within(panel).getByText("政府 → 产品市场 · 政府采购")).toBeTruthy();
});
