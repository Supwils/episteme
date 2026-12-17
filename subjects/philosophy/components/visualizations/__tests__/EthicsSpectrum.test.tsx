// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("framer-motion", () => import("../../experiments/__tests__/motion-stub"));

import EthicsSpectrum from "../EthicsSpectrum";

afterEach(cleanup);

const POSITIONS = ["功利主义", "义务论", "美德伦理", "关怀伦理", "社会契约论", "存在主义伦理"];

describe("EthicsSpectrum trolley dialog", () => {
  it("opens over the viewport, lists every position, and returns focus on Escape", () => {
    render(<EthicsSpectrum />);
    const open = screen.getByRole("button", { name: "道德困境" });
    open.focus();
    fireEvent.click(open);

    const dialog = screen.getByRole("dialog", { name: "电车难题" });
    expect(dialog.parentElement?.parentElement).toBe(document.body);
    expect(dialog.parentElement?.className).toContain("fixed");
    expect(dialog.className).toContain("100dvh");
    expect(dialog.closest(".overflow-hidden")).toBeNull();
    for (const name of POSITIONS) expect(within(dialog).getByText(name)).toBeDefined();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "关闭" }));

    fireEvent.click(dialog);
    expect(screen.getByRole("dialog", { name: "电车难题" })).toBeDefined();

    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.activeElement).toBe(open);
  });
});
