// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { CacheLocalityLab } from "../CacheLocalityLab";

afterEach(cleanup);

it("shows how changing associativity changes the same access", () => {
  render(<CacheLocalityLab />);
  fireEvent.click(screen.getByRole("button", { name: "反复交替两块" }));
  fireEvent.click(screen.getByRole("button", { name: /第 3 次访问/ }));
  expect(screen.getByRole("status").textContent).toContain("冲突未命中。替换块 4。");
  fireEvent.click(screen.getByRole("button", { name: "两路组相联" }));
  expect(screen.getByRole("status").textContent).toContain("第 3 / 8 次");
  expect(screen.getByRole("status").textContent).toContain("命中。");
  expect(screen.getByRole("status").textContent).not.toContain("替换");
  const firstSet = screen.getByRole("list", { name: /组 0 内从最久/ });
  expect(
    within(firstSet)
      .getAllByRole("listitem")
      .map((item) => item.textContent)
  ).toEqual(["块 4", "块 0"]);
});

it("keeps the step selector in bounds when switching to a shorter trace", () => {
  render(<CacheLocalityLab />);
  fireEvent.click(screen.getByRole("button", { name: /第 16 次访问/ }));
  expect(screen.getByRole("button", { name: "后一次" }).getAttribute("aria-disabled")).toBe("true");
  fireEvent.click(screen.getByRole("button", { name: "8" }));
  expect(screen.getByRole("status").textContent).toContain("第 1 / 2 次");
  fireEvent.click(screen.getByRole("button", { name: "后一次" }));
  expect(screen.getByRole("status").textContent).toContain("地址 8");
});
