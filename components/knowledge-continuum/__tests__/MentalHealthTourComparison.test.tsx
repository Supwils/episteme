// @vitest-environment happy-dom
import React from "react";
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MentalHealthTourComparison } from "@/components/knowledge-continuum/MentalHealthTourComparison";
import { resetMentalHealthComparisonRecord } from "@/lib/mental-health-tour-comparison-store";

vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a href={typeof href === "string" ? href : undefined} {...props}>
      {children}
    </a>
  ),
}));

const STORAGE_KEY = "uk-mental-health-tour-comparison-v1";

function saveFromAnotherTab(checkedIds: string[]): string {
  const value = JSON.stringify({ schemaVersion: 1, checkedIds, updatedAt: "2026-11-25T00:00:00Z" });
  window.localStorage.setItem(STORAGE_KEY, value);
  return value;
}

beforeEach(() => {
  window.localStorage.clear();
  resetMentalHealthComparisonRecord();
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("MentalHealthTourComparison", () => {
  it("filters shared anchors and opens their real article and route steps", () => {
    render(<MentalHealthTourComparison />);

    expect(
      screen.getByRole("heading", {
        name: "个体照护与青少年支持系统，双路线核对",
      })
    ).toBeDefined();
    expect(screen.getByTestId("mental-health-route-comparison-diagram")).toBeDefined();

    fireEvent.click(screen.getByRole("button", { name: "共同锚点" }));
    expect(screen.getAllByRole("button", { name: /^选择比较检查点：/ })).toHaveLength(3);
    fireEvent.click(screen.getByRole("button", { name: "选择比较检查点：连续照护" }));

    const comparison = screen.getByTestId("mental-health-tour-comparison");
    expect(within(comparison).getAllByRole("link", { name: "阅读正文 →" })).toHaveLength(2);
    expect(
      within(comparison).getAllByRole("link", { name: "阅读正文 →" })[0]?.getAttribute("href")
    ).toBe("/medicine/public-health/community-mental-health-access-continuity");
    expect(
      within(comparison).getAllByRole("link", { name: "定位路线步骤 →" })[0]?.getAttribute("href")
    ).toContain("tourId=from-distress-to-rights-based-mental-health-care");
    expect(
      within(comparison).getAllByRole("link", { name: "定位路线步骤 →" })[1]?.getAttribute("href")
    ).toContain("tourId=from-adolescent-development-to-continuous-support");
  });

  it("persists versioned comparison evidence without marking mastery", async () => {
    const { unmount } = render(<MentalHealthTourComparison />);

    fireEvent.click(screen.getByRole("button", { name: "共同锚点" }));
    fireEvent.click(screen.getByRole("button", { name: "选择比较检查点：权利与主体性" }));
    fireEvent.click(screen.getByRole("checkbox", { name: "已核对这个共同锚点" }));

    const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "{}");
    expect(stored).toMatchObject({
      schemaVersion: 1,
      checkedIds: ["rights-and-agency"],
    });
    expect(stored.updatedAt).toMatch(/^\d{4}-\d{2}-\d{2}T/);
    expect(window.localStorage.getItem("uk-knowledge-profile-v1")).toBeNull();

    unmount();
    render(<MentalHealthTourComparison />);
    fireEvent.click(screen.getByRole("button", { name: "共同锚点" }));
    fireEvent.click(screen.getByRole("button", { name: "选择比较检查点：权利与主体性" }));
    await waitFor(() =>
      expect(
        (
          screen.getByRole("checkbox", {
            name: "已核对这个共同锚点",
          }) as HTMLInputElement
        ).checked
      ).toBe(true)
    );
  });

  it("keeps unseen checks from another tab and respects the state the reader clicked", () => {
    render(<MentalHealthTourComparison />);
    saveFromAnotherTab(["unit-of-analysis", "rights-and-agency"]);

    const checkbox = screen.getByRole("checkbox") as HTMLInputElement;
    expect(checkbox.checked).toBe(false);
    fireEvent.click(checkbox);
    expect(checkbox.checked).toBe(true);
    expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY)!).checkedIds).toEqual([
      "unit-of-analysis",
      "rights-and-agency",
    ]);

    window.localStorage.clear();
    act(() => window.dispatchEvent(new StorageEvent("storage")));
    expect(checkbox.checked).toBe(false);
  });

  it("keeps a local check while storage reads fail and merges it after recovery", () => {
    render(<MentalHealthTourComparison />);
    const stored = saveFromAnotherTab(["rights-and-agency"]);
    const read = vi.spyOn(window.localStorage, "getItem").mockImplementation(() => {
      throw new Error("Storage read unavailable");
    });
    fireEvent.click(screen.getByRole("checkbox"));
    expect(screen.getByText("已核对 1/7")).toBeDefined();
    read.mockRestore();
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe(stored);

    act(() => window.dispatchEvent(new StorageEvent("storage", { key: STORAGE_KEY })));
    expect(screen.getByText("已核对 2/7")).toBeDefined();
    fireEvent.click(screen.getByRole("checkbox"));
    expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY)!).checkedIds).toEqual([
      "rights-and-agency",
    ]);
  });

  it("retains local checks after a failed write when a different tab saves", () => {
    render(<MentalHealthTourComparison />);
    const write = vi.spyOn(window.localStorage, "setItem").mockImplementation(() => {
      throw new Error("Storage write unavailable");
    });
    fireEvent.click(screen.getByRole("checkbox"));
    write.mockRestore();
    expect(screen.queryByRole("alert")?.textContent).toContain("尚未保存");
    saveFromAnotherTab(["rights-and-agency"]);
    act(() => window.dispatchEvent(new StorageEvent("storage", { key: STORAGE_KEY })));
    expect(screen.getByText("已核对 2/7")).toBeDefined();

    act(() => resetMentalHealthComparisonRecord());
    expect(screen.getByText("已核对 0/7")).toBeDefined();
    expect(window.localStorage.getItem(STORAGE_KEY)).toBeNull();
  });
});
