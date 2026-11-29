// @vitest-environment happy-dom
import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { DomainError } from "@/components/domain/DomainError";
import { DomainNotFound } from "@/components/domain/DomainNotFound";
import { queryFromPath } from "@/components/chrome/UnchartedSearch";
import DailyError from "@/app/daily/error";

const refresh = vi.hoisted(() => vi.fn());
vi.mock("next/navigation", async (importOriginal) => ({
  ...(await importOriginal<typeof import("next/navigation")>()),
  useRouter: () => ({ refresh }),
}));

afterEach(() => {
  cleanup();
});

describe("DomainError", () => {
  it("does not render a raw error.message and retries from the button", () => {
    const reset = vi.fn();
    render(<DomainError homeHref="/philosophy" homeLabel="哲学思想" reset={reset} />);
    expect(screen.queryByText(/ENOENT|TypeError|stack/i)).toBeNull();
    expect(screen.getByRole("heading", { name: "出了点问题" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "重试" }));
    expect(refresh).toHaveBeenCalledTimes(1);
    expect(reset).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("link", { name: "返回哲学思想" }).getAttribute("href")).toBe(
      "/philosophy"
    );
  });

  it("offers a way back to the homepage when daily knowledge cannot load", () => {
    render(<DailyError error={new Error("Unavailable")} reset={vi.fn()} />);
    expect(screen.getByRole("button", { name: "重试" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "返回首页" }).getAttribute("href")).toBe("/");
  });
});

describe("DomainNotFound", () => {
  it("keeps the reader inside the current surface", () => {
    render(<DomainNotFound homeHref="/curiosities" homeLabel="奇趣知识" />);
    expect(screen.getByRole("heading", { name: "页面未找到" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "返回奇趣知识" }).getAttribute("href")).toBe(
      "/curiosities"
    );
  });

  it("offers a working search form and exactly three ways on", () => {
    render(<DomainNotFound homeHref="/" homeLabel="首页" />);
    const form = screen.getByRole("search");
    expect(form.getAttribute("action")).toBe("/search");
    expect(screen.getByLabelText("搜索全站").getAttribute("maxlength")).toBe("120");
    const links = screen.getAllByRole("link").map((link) => link.getAttribute("href"));
    expect(links).toEqual(["/", "/knowledge-graph", "/random"]);
  });

  it("prefills the search with the words of the missing address", () => {
    expect(queryFromPath("/philosophy/thinkers/soc-rates")).toBe("soc rates");
    expect(queryFromPath("/law/%E6%B3%95%E6%B2%BB")).toBe("法治");
    expect(queryFromPath("/%E0%A4%A")).toBe("");
    expect(queryFromPath("/")).toBe("");
    expect(queryFromPath(`/missing/${"a".repeat(200)}`)).toHaveLength(120);
  });
});
