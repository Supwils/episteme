// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { SearchTrigger } from "../SearchTrigger";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it("shows Ctrl+K on a non-Apple platform", () => {
  vi.spyOn(navigator, "platform", "get").mockReturnValue("Win32");
  vi.spyOn(navigator, "userAgent", "get").mockReturnValue("Mozilla/5.0 (Windows NT 10.0)");
  render(<SearchTrigger />);
  expect(screen.getByText("Ctrl+K")).toBeTruthy();
});

it("keeps the Command shortcut on Apple platforms", () => {
  vi.spyOn(navigator, "platform", "get").mockReturnValue("MacIntel");
  vi.spyOn(navigator, "userAgent", "get").mockReturnValue("Mozilla/5.0 (Macintosh)");
  render(<SearchTrigger />);
  expect(screen.getByText("⌘K")).toBeTruthy();
});
