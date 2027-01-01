// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { LoadingSpinner } from "../LoadingSpinner";

afterEach(cleanup);

it("spins only when the reader has not asked to reduce motion", () => {
  render(<LoadingSpinner label="正在加载" />);
  const spinner = screen.getByRole("status", { name: "正在加载" });
  expect(spinner.className).toContain("motion-safe:animate-spin");
  expect(spinner.className.split(/\s+/)).not.toContain("animate-spin");
});
