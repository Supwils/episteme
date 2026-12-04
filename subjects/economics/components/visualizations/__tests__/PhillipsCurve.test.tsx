// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { PhillipsCurve } from "../PhillipsCurve";

afterEach(cleanup);

it("shows how shifting inflation expectations changes model inflation at the same unemployment rate", () => {
  render(<PhillipsCurve />);
  const shift = screen.getByRole("slider", { name: "通胀预期偏移" });
  fireEvent.change(shift, { target: { value: "-5" } });
  expect(screen.getByText("−5.0 个百分点")).toBeTruthy();
  expect(screen.getByText("自然失业率 5.5% 下的模型通胀率为 2.5%。")).toBeTruthy();

  fireEvent.change(shift, { target: { value: "5" } });
  expect(screen.getByText("+5.0 个百分点")).toBeTruthy();
  expect(screen.getByText("自然失业率 5.5% 下的模型通胀率为 12.5%。")).toBeTruthy();
});

it("opens and closes an example using its accessible button", () => {
  render(<PhillipsCurve />);
  const stagflation = screen.getByRole("button", { name: /1970s/ });
  expect(stagflation.getAttribute("aria-pressed")).toBe("false");
  fireEvent.click(stagflation);
  expect(stagflation.getAttribute("aria-pressed")).toBe("true");
  expect(
    document.getElementById(stagflation.getAttribute("aria-controls")!)?.textContent
  ).toContain("石油危机引发滞胀");
  fireEvent.click(stagflation);
  expect(stagflation.getAttribute("aria-pressed")).toBe("false");
  expect(screen.queryByText(/石油危机引发滞胀/)).toBeNull();
});
