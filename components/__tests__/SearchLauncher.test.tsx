// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { SearchLauncher } from "../SearchLauncher";

vi.mock("next/dynamic", () => ({ default: () => () => <div role="dialog">搜索</div> }));

afterEach(cleanup);

it("leaves the lazy search unopened on repeat while blocking the browser shortcut", () => {
  render(<SearchLauncher />);
  expect(fireEvent.keyDown(document, { key: "k", ctrlKey: true, repeat: true })).toBe(false);
  expect(screen.queryByRole("dialog")).toBeNull();

  expect(fireEvent.keyDown(document, { key: "k", ctrlKey: true })).toBe(false);
  expect(screen.getByRole("dialog")).toBeDefined();
});
