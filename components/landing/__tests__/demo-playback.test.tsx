// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useInView } from "framer-motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { BlackHoleVisualizer } from "@/subjects/cosmology/components/visualizations/BlackHoleVisualizer";
import { ScaleOfUniverse } from "@/subjects/cosmology/components/visualizations/ScaleOfUniverse";
import DNAHelix from "@/subjects/life-science/components/visualizations/DNAHelix";

vi.mock("framer-motion", async (original) => ({
  ...(await original<typeof import("framer-motion")>()),
  useInView: vi.fn(),
}));
vi.mock("@/lib/use-prefers-reduced-motion", () => ({ usePrefersReducedMotion: vi.fn() }));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

describe("学科首页的动态图", () => {
  it("updates the open object's details when the reader moves the scale slider", () => {
    render(<ScaleOfUniverse />);
    fireEvent.click(screen.getByRole("button", { name: "查看人体详情" }));
    expect(screen.getByRole("heading", { name: "人体" })).toBeTruthy();
    const slider = screen.getByRole<HTMLInputElement>("slider", { name: "宇宙尺度滑块" });
    fireEvent.change(slider, { target: { value: "-35" } });
    expect(screen.getByRole("heading", { name: "普朗克长度" })).toBeTruthy();
    expect(screen.queryByText("数量级对比")).toBeNull();
    fireEvent.keyDown(slider, { key: "ArrowRight", shiftKey: true });
    expect(slider.value).toBe("-30");
  });

  it("only rotates the black hole in view and preserves a reader's pause across scrolling", () => {
    vi.mocked(useInView).mockReturnValue(false);
    const view = render(<BlackHoleVisualizer />);
    const diagram = screen.getByRole("img", { name: /黑洞结构/ });
    expect(diagram.getAttribute("data-rotating")).toBe("false");
    vi.mocked(useInView).mockReturnValue(true);
    view.rerender(<BlackHoleVisualizer />);
    expect(diagram.getAttribute("data-rotating")).toBe("true");
    fireEvent.click(screen.getByRole("button", { name: "暂停旋转" }));
    vi.mocked(useInView).mockReturnValue(false);
    view.rerender(<BlackHoleVisualizer />);
    vi.mocked(useInView).mockReturnValue(true);
    view.rerender(<BlackHoleVisualizer />);
    expect(diagram.getAttribute("data-rotating")).toBe("false");
    fireEvent.click(screen.getByRole("button", { name: "继续旋转" }));
    expect(diagram.getAttribute("data-rotating")).toBe("true");
  });

  it("starts and cancels helix frames with visibility and resumes after deselecting a base pair", () => {
    const frame = vi.fn(() => 42);
    const cancel = vi.fn();
    vi.stubGlobal("requestAnimationFrame", frame);
    vi.stubGlobal("cancelAnimationFrame", cancel);
    vi.mocked(useInView).mockReturnValue(false);
    vi.mocked(usePrefersReducedMotion).mockReturnValue(false);
    const view = render(<DNAHelix />);
    expect(frame).not.toHaveBeenCalled();
    vi.mocked(useInView).mockReturnValue(true);
    view.rerender(<DNAHelix />);
    expect(frame).toHaveBeenCalledTimes(1);
    const picker = screen.getByRole<HTMLSelectElement>("combobox", { name: "碱基对" });
    const firstPair = screen.getByRole("img").querySelector("g.cursor-pointer")!;
    fireEvent.click(firstPair);
    expect(picker.value).toBe("0");
    expect(cancel).toHaveBeenCalledWith(42);
    fireEvent.click(firstPair);
    expect(picker.value).toBe("");
    expect(screen.getByRole("button", { name: "暂停旋转" })).toBeTruthy();
    fireEvent.change(picker, { target: { value: "1" } });
    expect(screen.getByRole("button", { name: "继续旋转" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "继续旋转" }));
    const cancellations = cancel.mock.calls.length;
    vi.mocked(useInView).mockReturnValue(false);
    view.rerender(<DNAHelix />);
    expect(cancel.mock.calls.length).toBe(cancellations + 1);
  });

  it("shows the complete replication fork without running a timer under reduced motion", () => {
    vi.mocked(useInView).mockReturnValue(true);
    vi.mocked(usePrefersReducedMotion).mockReturnValue(true);
    const interval = vi.spyOn(globalThis, "setInterval");
    try {
      render(<DNAHelix />);
      fireEvent.click(screen.getByRole("button", { name: "复制" }));
      expect(screen.getByText(/复制叉 replication fork/)).toBeTruthy();
      expect(document.querySelectorAll('line[stroke-dasharray="3 2"]').length).toBeGreaterThan(1);
      expect(interval).not.toHaveBeenCalled();
    } finally {
      interval.mockRestore();
    }
  });
});
