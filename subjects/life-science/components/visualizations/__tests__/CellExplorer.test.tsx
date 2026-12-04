// @vitest-environment happy-dom
import React from "react";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { CellExplorer } from "../CellExplorer";

afterEach(cleanup);

describe("CellExplorer accessibility", () => {
  it("uses the shared readable text color for scale and empty-state guidance", () => {
    render(<CellExplorer />);

    expect(screen.getByText(/常见直径约/).classList.contains("text-fg-muted")).toBe(true);
    expect(screen.getByText(/从图中或上方列表选择/).classList.contains("text-fg-muted")).toBe(true);
  });

  it("starts with the requested cell, keeps shared structures selected, and clears hidden ones", () => {
    render(<CellExplorer initialType="plant" />);
    expect(screen.getByRole("button", { name: "植物细胞", pressed: true })).toBeTruthy();
    expect(screen.getByRole("img", { name: "植物细胞结构图" })).toBeTruthy();
    expect(screen.queryByRole("button", { name: "溶酶体" })).toBeNull();
    expect(screen.getByRole("button", { name: "液泡" })).toBeTruthy();
    const details = within(screen.getByRole("region", { name: "细胞器详情" }));

    fireEvent.click(screen.getByRole("button", { name: "细胞核" }));
    fireEvent.click(screen.getByRole("button", { name: "动物细胞" }));
    expect(screen.getByRole("button", { name: "细胞核", pressed: true })).toBeTruthy();
    expect(details.getByRole("heading", { name: "细胞核" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "溶酶体" }));
    expect(details.getByRole("heading", { name: "溶酶体" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "植物细胞" }));
    expect(details.queryByRole("heading", { name: "溶酶体" })).toBeNull();
  });

  it("returns focus from a closed description to its organelle control", () => {
    render(<CellExplorer />);
    const nucleus = screen.getByRole("button", { name: "细胞核" });
    fireEvent.click(nucleus);
    const close = screen.getByRole("button", { name: "关闭详情" });
    close.focus();
    fireEvent.click(close);
    expect(document.activeElement).toBe(nucleus);
    expect(nucleus.getAttribute("aria-pressed")).toBe("false");
  });

  it("opens the same organelle from its diagram label and its button", () => {
    render(<CellExplorer initialType="plant" />);
    const diagram = screen.getByRole("img", { name: "植物细胞结构图" });
    const label = [...diagram.querySelectorAll("text")].find((el) => el.textContent === "核糖体")!;
    fireEvent.click(label);
    expect(screen.getByRole("button", { name: "核糖体", pressed: true })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "核糖体" })).toBeTruthy();
  });
});
