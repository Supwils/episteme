// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import PhysicsError from "../error";

const refresh = vi.hoisted(() => vi.fn());
vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh }) }));
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  refresh.mockClear();
});

it.each([
  "Failed to load chunk /_next/static/scene.js",
  "Failed to fetch dynamically imported module: scene.js",
])("retries a cached runtime rejection with a new document for %s", (message) => {
  const reload = vi.spyOn(window.location, "reload").mockImplementation(() => {});
  const reset = vi.fn();
  render(<PhysicsError error={new Error(message)} reset={reset} />);
  fireEvent.click(screen.getByRole("button", { name: "重试" }));
  expect(reload).toHaveBeenCalledOnce();
  expect(reset).not.toHaveBeenCalled();
});

it("still refreshes a normal server failure without reloading the document", () => {
  const reset = vi.fn();
  render(<PhysicsError error={new Error("server failed")} reset={reset} />);
  fireEvent.click(screen.getByRole("button", { name: "重试" }));
  expect(refresh).toHaveBeenCalledOnce();
  expect(reset).toHaveBeenCalledOnce();
});
