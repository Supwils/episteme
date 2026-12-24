// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("framer-motion", () => import("./motion-stub"));
vi.mock("@/lib/use-prefers-reduced-motion", () => ({
  usePrefersReducedMotion: vi.fn(() => false),
}));

import BuridansAss from "../BuridansAss";
import ChineseRoom from "../ChineseRoom";
import PlatosCave from "../PlatosCave";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.mocked(usePrefersReducedMotion).mockReturnValue(false);
});

const loops = (container: HTMLElement) => container.querySelectorAll("[data-motion-loop]").length;

function renderStarvedDonkey() {
  vi.useFakeTimers();
  const view = render(<BuridansAss />);
  fireEvent.click(screen.getByRole("button", { name: "让驴做决定" }));
  act(() => {
    vi.advanceTimersByTime(1200);
  });
  return view;
}

function renderBusyRoom() {
  const view = render(<ChineseRoom />);
  fireEvent.change(screen.getByPlaceholderText("输入中文..."), { target: { value: "爱" } });
  fireEvent.click(screen.getByRole("button", { name: "翻译" }));
  return view;
}

describe.each([
  ["PlatosCave", () => render(<PlatosCave />), 2],
  ["BuridansAss", renderStarvedDonkey, 1],
  ["ChineseRoom", renderBusyRoom, 2],
] as const)("%s infinite opacity loops", (_name, renderActive, loopCount) => {
  it("run by default", () => {
    expect(loops(renderActive().container)).toBe(loopCount);
  });

  it("are switched off when the user prefers reduced motion", () => {
    vi.mocked(usePrefersReducedMotion).mockReturnValue(true);
    expect(loops(renderActive().container)).toBe(0);
  });
});
