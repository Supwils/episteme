// @vitest-environment happy-dom
import { render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import GraphPage from "./page";

vi.mock("@/subjects/history/lib/graph-data", () => {
  throw new Error("chunk unavailable");
});
vi.mock("./GraphWrapper", () => import("./GraphClient"));

it("keeps the reading link and offers a reload when graph data fails", async () => {
  render(<GraphPage />);
  expect((await screen.findByRole("alert")).textContent).toContain("数据未能载入");
  expect(screen.getByRole("button", { name: "重新载入" })).toBeTruthy();
  expect(screen.getByRole("link", { name: "按关系查阅事件与人物" }).getAttribute("href")).toBe(
    "/human-history/reading/graph"
  );
});
