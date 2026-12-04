// @vitest-environment happy-dom
import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { SpacingLab } from "../SpacingLab";
import { ClassroomTalkLab } from "../ClassroomTalkLab";
import { ScoreDecomposer } from "../ScoreDecomposer";
import { AdaptivePathLab } from "../AdaptivePathLab";

afterEach(cleanup);

describe("education labs", () => {
  it("compares measured study conditions, retaining a gap only while that group exists", () => {
    render(<SpacingLab />);
    const summary = screen.getByRole("status");
    expect(summary.textContent).toContain("第 0 天复习，第 7 天测验");
    expect(summary.textContent).toContain("60 人");

    fireEvent.click(screen.getByRole("button", { name: "间隔 21 天" }));
    const delay70 = screen.getByRole("button", { name: "测验延迟 70 天" });
    delay70.focus();
    fireEvent.click(delay70);
    expect(document.activeElement).toBe(delay70);
    expect(delay70.getAttribute("aria-pressed")).toBe("true");
    expect(summary.textContent).toContain("第 21 天复习，第 91 天测验");
    expect(summary.textContent).toContain("49 人");
    expect(summary.textContent).toContain("拟合正确率为 52.1%");
    expect(screen.getByText(/相对提高 111%/)).toBeTruthy();
    expect(screen.getByRole("img").getAttribute("aria-label")).toContain("选中复习间隔 21 天");

    fireEvent.click(screen.getByRole("button", { name: "间隔 14 天" }));
    fireEvent.click(screen.getByRole("button", { name: "测验延迟 350 天" }));
    expect(screen.queryByRole("button", { name: "间隔 14 天" })).toBeNull();
    expect(screen.getByRole("button", { name: "间隔 0 天" }).getAttribute("aria-pressed")).toBe(
      "true"
    );
    expect(summary.textContent).toContain("第 0 天复习，第 350 天测验");
  });

  it("selects a wait-time classroom turn", () => {
    render(<ClassroomTalkLab />);
    fireEvent.click(screen.getByRole("button", { name: "长等待" }));
    fireEvent.click(screen.getByRole("button", { name: "空白：等待" }));
    expect(screen.getByRole("button", { name: "空白：等待" }).getAttribute("aria-pressed")).toBe(
      "true"
    );
    expect(screen.getByText(/不被打断/)).toBeDefined();
  });

  it("decomposes a schematic score into language medium", () => {
    render(<ScoreDecomposer />);
    fireEvent.click(screen.getByRole("button", { name: "示意分数乙" }));
    fireEvent.click(screen.getByRole("button", { name: "语言介质，约 22" }));
    expect(screen.getByText(/证书处作废/)).toBeDefined();
  });

  it("reads the green light as a model inference", () => {
    render(<AdaptivePathLab />);
    fireEvent.click(screen.getByRole("button", { name: "系统记录" }));
    fireEvent.click(screen.getByRole("button", { name: "绿灯" }));
    expect(screen.getByRole("button", { name: "绿灯" }).getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText(/不是已经学会的照片/)).toBeDefined();
  });
});
