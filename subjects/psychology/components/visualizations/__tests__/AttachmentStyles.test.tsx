// @vitest-environment happy-dom
import type { ReactNode } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import AttachmentStyles from "../AttachmentStyles";

vi.mock("framer-motion", async (importOriginal) => ({
  ...(await importOriginal<typeof import("framer-motion")>()),
  AnimatePresence: ({ children }: { children: ReactNode }) => children,
}));

// happy-dom has no SVG geometry; an identity transform makes client coordinates the viewBox's.
beforeEach(() => {
  const svg = SVGSVGElement.prototype as unknown as Record<string, unknown>;
  svg.createSVGPoint = () => ({
    x: 0,
    y: 0,
    matrixTransform() {
      return { x: this.x, y: this.y };
    },
  });
  svg.getScreenCTM = () => ({ inverse: () => ({}) });
  (Element.prototype as unknown as Record<string, unknown>).setPointerCapture = () => {};
});

afterEach(cleanup);

const quadrant = (name: string) => screen.getByRole("button", { name });
const startPlacement = () => fireEvent.click(screen.getByRole("button", { name: "你在哪里？" }));

it("moves the self-placement along both axes from the keyboard", () => {
  render(<AttachmentStyles />);
  startPlacement();
  expect(screen.getByText("你的位置：安全型")).toBeTruthy();

  const avoidance = screen.getByRole<HTMLInputElement>("slider", { name: "回避程度" });
  const anxiety = screen.getByRole<HTMLInputElement>("slider", { name: "焦虑程度" });
  expect([avoidance.value, anxiety.value]).toEqual(["25", "25"]);

  fireEvent.change(avoidance, { target: { value: "80" } });
  expect(screen.getByText("你的位置：回避型")).toBeTruthy();
  fireEvent.change(anxiety, { target: { value: "80" } });
  expect(screen.getByText("你的位置：恐惧型")).toBeTruthy();
  fireEvent.change(avoidance, { target: { value: "20" } });
  expect(screen.getByText("你的位置：焦虑型")).toBeTruthy();

  // The dot follows the sliders: low avoidance sits left, high anxiety sits at the top.
  const dot = screen.getByRole("group", { name: "依恋类型二维矩阵" }).querySelector("circle")!;
  expect([dot.getAttribute("cx"), dot.getAttribute("cy")]).toEqual(["136", "136"]);
});

it("keeps the sliders in step with a placement made by pointer", () => {
  render(<AttachmentStyles />);
  startPlacement();
  fireEvent.pointerDown(quadrant("恐惧型 (Fearful-avoidant)"), { clientX: 440, clientY: 60 });
  expect(screen.getByRole<HTMLInputElement>("slider", { name: "回避程度" }).value).toBe("100");
  expect(screen.getByRole<HTMLInputElement>("slider", { name: "焦虑程度" }).value).toBe("100");
});

it("shows the placement readout on every placement click", () => {
  render(<AttachmentStyles />);
  startPlacement();
  const anxious = quadrant("焦虑型 (Anxious-preoccupied)");
  for (let click = 0; click < 3; click++) {
    fireEvent.pointerDown(anxious, { clientX: 120, clientY: 120 });
    fireEvent.pointerUp(anxious);
    fireEvent.click(anxious);
    expect(screen.getByText("你的位置：焦虑型")).toBeTruthy();
    expect(screen.queryByText("核心特征")).toBeNull();
  }
});

it("places the dot instead of opening details when a quadrant is activated by key", () => {
  render(<AttachmentStyles />);
  startPlacement();
  fireEvent.keyDown(quadrant("回避型 (Dismissive-avoidant)"), { key: "Enter" });
  expect(screen.getByText("你的位置：回避型")).toBeTruthy();
  expect(screen.queryByText("核心特征")).toBeNull();
});

it("replaces an open quadrant description with the placement readout", () => {
  render(<AttachmentStyles />);
  fireEvent.click(quadrant("恐惧型 (Fearful-avoidant)"));
  expect(screen.getByText("核心特征")).toBeTruthy();
  startPlacement();
  expect(screen.getByText("你的位置：安全型")).toBeTruthy();
  expect(screen.queryByText("核心特征")).toBeNull();
});

it("still opens quadrant details when self-placement is off", () => {
  render(<AttachmentStyles />);
  expect(screen.queryByRole("slider")).toBeNull();
  const secure = quadrant("安全型 (Secure)");
  fireEvent.click(secure);
  expect(screen.getByText("核心特征")).toBeTruthy();
  fireEvent.click(secure);
  expect(screen.queryByText("核心特征")).toBeNull();
});

it("names the high-anxiety, high-avoidance quadrant fearful and places the popular name", () => {
  render(<AttachmentStyles />);
  expect(screen.queryByRole("button", { name: /Disorganized/ })).toBeNull();
  fireEvent.click(quadrant("恐惧型 (Fearful-avoidant)"));
  const note = screen.getByText(/Main & Solomon/).textContent!;
  expect(note).toContain("混乱型");
  expect(note).toContain("婴儿");
  // The infant category must not surface as a heading or as a placement result.
  expect(screen.queryByRole("heading", { name: /混乱型/ })).toBeNull();
  startPlacement();
  const avoidance = screen.getByRole("slider", { name: "回避程度" });
  const anxiety = screen.getByRole("slider", { name: "焦虑程度" });
  fireEvent.change(avoidance, { target: { value: "80" } });
  fireEvent.change(anxiety, { target: { value: "80" } });
  expect(screen.getByText("你的位置：恐惧型")).toBeTruthy();
  expect(screen.getByText(/Main & Solomon/)).toBeTruthy();
});

it("credits the categories and the two axes to the papers they come from", () => {
  render(<AttachmentStyles />);
  const categories = screen.getByText(/Bartholomew & Horowitz, 1991/).textContent!;
  for (const name of ["Secure", "Preoccupied", "Dismissing", "Fearful", "自我模型 × 他人模型"]) {
    expect(categories).toContain(name);
  }
  expect(categories).not.toMatch(/焦虑|回避|Brennan/);
  const axes = screen.getByText(/Brennan, Clark & Shaver, 1998/).textContent!;
  expect(axes).toContain("焦虑 × 回避");
  expect(axes).not.toContain("Bartholomew");
});

it("does not revive a closed assessment after pointer cancellation", () => {
  render(<AttachmentStyles />);
  startPlacement();
  const matrix = screen.getByRole("group", { name: "依恋类型二维矩阵" });
  fireEvent.pointerDown(matrix, { clientX: 120, clientY: 120 });
  fireEvent.pointerCancel(matrix);
  fireEvent.click(screen.getByRole("button", { name: "关闭评估" }));
  fireEvent.pointerMove(matrix, { clientX: 240, clientY: 240, buttons: 0 });
  expect(screen.queryAllByRole("slider")).toHaveLength(0);
});
