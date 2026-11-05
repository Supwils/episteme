// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import DistributionExplorer from "../DistributionExplorer";

afterEach(cleanup);

describe("DistributionExplorer parameter constraints", () => {
  it("moves the upper bound with a lower bound that passes it", () => {
    render(<DistributionExplorer />);
    fireEvent.click(screen.getByRole("button", { name: "均匀分布" }));
    fireEvent.change(screen.getByRole("slider", { name: "a" }), { target: { value: "3" } });
    const upper = screen.getByRole("slider", { name: "b" }) as HTMLInputElement;
    expect(Number(upper.value)).toBeGreaterThan(3);
    expect(upper.parentElement?.textContent).toContain("3.1");
    expect(screen.getByText("3.050")).toBeTruthy();
  });
});
