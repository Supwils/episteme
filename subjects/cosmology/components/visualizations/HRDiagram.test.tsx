// @vitest-environment happy-dom
import React from "react";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { HRDiagram } from "./HRDiagram";

afterEach(cleanup);

describe("H–R diagram interaction", () => {
  it("compares sourced stars across classes and keeps stable native controls when filtering", () => {
    render(<HRDiagram />);
    const view = screen.getByRole<HTMLSelectElement>("combobox", { name: "查看恒星" });
    const reference = screen.getByRole<HTMLSelectElement>("combobox", { name: "对照恒星" });
    fireEvent.change(reference, { target: { value: "sirius-b" } });
    const table = screen.getByRole("table", { name: "两颗恒星的参数" });
    expect(within(table).getByRole("cell", { name: "0.0081" })).toBeTruthy();
    expect(screen.getByRole("status").textContent).toContain("123 倍");
    const dwarfs = screen.getByRole("button", { name: "白矮星" });
    dwarfs.focus();
    fireEvent.click(dwarfs);
    expect(document.activeElement).toBe(dwarfs);
    expect(view.value).toBe("sirius-b");
    expect(reference.value).toBe("sun");
    expect(screen.queryByRole("button", { name: "图中恒星 织女星" })).toBeNull();
    expect(screen.getByRole("status").textContent).toContain("0.0081 倍");
  });

  it("exposes the radius guides toggle and lets the plot be used by keyboard", () => {
    render(<HRDiagram />);
    expect(screen.getByText("1 R☉", { selector: "text" })).toBeTruthy();
    fireEvent.click(screen.getByRole("checkbox", { name: "显示等半径线" }));
    expect(screen.queryByText("1 R☉", { selector: "text" })).toBeNull();
    fireEvent.keyDown(screen.getByRole("button", { name: "图中恒星 织女星" }), { key: "Enter" });
    expect(screen.getByRole("heading", { name: "织女星" })).toBeTruthy();
    expect(screen.getByText("赤道半径")).toBeTruthy();
    expect(screen.getByText("球面等效半径")).toBeTruthy();
  });
});
