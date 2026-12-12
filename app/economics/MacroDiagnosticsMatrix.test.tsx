// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { MacroDiagnosticsMatrix } from "./MacroDiagnosticsMatrix";

afterEach(cleanup);

it("moves focus into details and returns it to the same economy on cancel", () => {
  render(<MacroDiagnosticsMatrix />);
  const trigger = screen.getAllByRole("button", { name: "查看" })[1]!;
  trigger.focus();
  fireEvent.click(trigger);
  const dialog = screen.getByRole("dialog");
  expect(document.activeElement === screen.getByRole("button", { name: "关闭详情" })).toBe(true);
  expect(document.documentElement.style.overflowY).toBe("hidden");
  fireEvent(dialog, new Event("cancel", { cancelable: true }));
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(document.activeElement === trigger).toBe(true);
  expect(document.documentElement.style.overflowY).toBe("");
});
