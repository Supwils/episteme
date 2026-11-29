// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { CaseProcedurePath } from "../CaseProcedurePath";

afterEach(cleanup);

it("keeps the chosen step until the reader actually changes case type", () => {
  render(<CaseProcedurePath />);
  const tracks = within(screen.getByRole("group", { name: "案件类型" }));
  const thirdStep = screen.getByRole("button", { name: /第 3 步/ });
  fireEvent.click(thirdStep);
  fireEvent.click(tracks.getByRole("button", { name: "刑事案件", pressed: true }));
  expect(thirdStep.getAttribute("aria-pressed")).toBe("true");
  fireEvent.click(tracks.getByRole("button", { name: "民事案件", pressed: false }));
  expect(screen.getByRole("button", { name: /第 1 步：起诉与受理/, pressed: true })).toBeTruthy();
});
