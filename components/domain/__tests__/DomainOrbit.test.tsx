// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { DomainOrbit } from "../DomainOrbit";
import type { OrbitPayload } from "@/lib/domain-orbit";

const router = vi.hoisted(() => ({ push: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => router }));

const orbit: OrbitPayload = {
  nodes: [
    { level: 5, label: "开放问题", url: "/law/frontier/example", spine: false },
    { level: 1, label: "直觉", url: "/law/concepts/example", spine: true },
  ],
  edges: [[0, 1]],
};

function setupOrbit() {
  vi.spyOn(document, "hidden", "get").mockReturnValue(false);
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  vi.spyOn(window, "matchMedia").mockReturnValue(motion);
  Object.defineProperty(motion, "matches", { configurable: true, value: false });
  vi.spyOn(HTMLCanvasElement.prototype, "getBoundingClientRect").mockReturnValue(
    new DOMRect(0, 0, 400, 400)
  );
  const ctx = {
    setTransform() {},
    clearRect() {},
    beginPath() {},
    arc() {},
    stroke() {},
    moveTo() {},
    lineTo() {},
    fill() {},
    fillRect() {},
    fillText() {},
    measureText: () => ({ width: 36 }),
  };
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
    ctx as unknown as CanvasRenderingContext2D
  );
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(private callback: (entries: { isIntersecting: boolean }[]) => void) {}
      observe() {
        this.callback([{ isIntersecting: true }]);
      }
      unobserve() {}
      disconnect() {}
    }
  );
  return motion;
}

afterEach(() => {
  cleanup();
  router.push.mockReset();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("domain orbit", () => {
  it("navigates from the actual click coordinates and exposes each destination as a link", () => {
    setupOrbit();
    const { container } = render(<DomainOrbit payload={orbit} accent="#808080" />);
    const canvas = container.querySelector("canvas")!;
    fireEvent.click(canvas, { clientX: 370, clientY: 200 });
    expect(router.push).toHaveBeenCalledWith(orbit.nodes[0]!.url);
    fireEvent.click(canvas, { clientX: 0, clientY: 0 });
    expect(router.push).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByText("按层级浏览星轨文章"));
    expect(screen.getByRole("link", { name: "开放问题" }).getAttribute("href")).toBe(
      orbit.nodes[0]!.url
    );
    expect(screen.getByRole("link", { name: "直觉（主线）" }).getAttribute("href")).toBe(
      orbit.nodes[1]!.url
    );
  });

  it("stops scheduling motion when paused or when the system preference changes", () => {
    const motion = setupOrbit();
    const frames = vi.fn(() => 12);
    const cancel = vi.fn();
    vi.stubGlobal("requestAnimationFrame", frames);
    vi.stubGlobal("cancelAnimationFrame", cancel);
    render(<DomainOrbit payload={orbit} accent="#808080" />);
    expect(frames).toHaveBeenCalled();
    frames.mockClear();
    fireEvent.click(screen.getByRole("button", { name: "暂停星轨转动" }));
    expect(cancel).toHaveBeenCalledWith(12);
    expect(frames).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "继续星轨转动" }));
    expect(frames).toHaveBeenCalled();
    frames.mockClear();
    Object.defineProperty(motion, "matches", { configurable: true, value: true });
    act(() => motion.dispatchEvent(new Event("change")));
    expect(frames).not.toHaveBeenCalled();
  });
});
