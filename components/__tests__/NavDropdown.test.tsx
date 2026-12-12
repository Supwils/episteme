// @vitest-environment happy-dom
import React from "react";
import { render, screen, fireEvent, cleanup, act } from "@testing-library/react";
import { describe, it, expect, vi, afterEach } from "vitest";
import { NavDropdown } from "../NavDropdown";
import { SubjectHeader } from "../SubjectHeader";
import type { NavGroup } from "../nav-data";
import { getSubjectNav } from "@/lib/subject-nav";

vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: any) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

let pathname = "/";
vi.mock("next/navigation", () => ({ usePathname: () => pathname }));

const GROUP: NavGroup = {
  label: "自然与数理",
  en: "Nature & Math",
  sections: [
    {
      label: "自然与数理",
      en: "Nature & Math",
      items: [
        { href: "/universe-physics", label: "物理学", en: "Physics", color: "#6a6fd0" },
        { href: "/cosmology", label: "宇宙学", en: "Cosmology", color: "#4f7fd0" },
        { href: "/mathematics", label: "数学与逻辑", en: "Mathematics", color: "#c9a23e" },
      ],
    },
  ],
};

// The server shell (chrome/DomainHeader) resolves this in production.
const ARTS_NAV = getSubjectNav("arts")!;

afterEach(() => {
  cleanup();
  pathname = "/";
});

describe("NavDropdown keyboard support", () => {
  it("identifies the current arts tool in the real subject menu", () => {
    pathname = "/arts/space-explorer";
    const view = render(<SubjectHeader nav={ARTS_NAV} />);
    const trigger = screen.getByRole("button", { name: "更多" });
    fireEvent.click(trigger);

    const current = screen.getByRole("menuitem", { name: "建筑空间探索器" });
    expect(current.getAttribute("href")).toBe(pathname);
    expect(current.getAttribute("aria-current")).toBe("page");
    expect(
      screen.getByRole("menuitem", { name: "作品细节比较器" }).getAttribute("aria-current")
    ).toBeNull();

    pathname = "/arts/architecture/building-as-structure";
    view.rerender(<SubjectHeader nav={ARTS_NAV} />);
    expect(screen.queryByRole("menu")).toBeNull();
    expect(screen.getByRole("link", { name: "建筑与空间" }).getAttribute("aria-current")).toBe(
      "location"
    );
  });

  it("closes an open menu when history changes the route", () => {
    const view = render(<NavDropdown group={GROUP} />);
    const trigger = screen.getByRole("button", { name: /自然与数理/ });
    fireEvent.click(trigger);
    expect(screen.getByRole("menu")).toBeTruthy();

    pathname = "/cosmology";
    view.rerender(<NavDropdown group={GROUP} />);

    expect(screen.queryByRole("menu")).toBeNull();
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
  });

  it("cancels a pending hover opening when the route changes", () => {
    vi.useFakeTimers();
    try {
      const view = render(<NavDropdown group={GROUP} />);
      const trigger = screen.getByRole("button", { name: /自然与数理/ });
      fireEvent.mouseEnter(trigger.parentElement!);

      pathname = "/cosmology";
      view.rerender(<NavDropdown group={GROUP} />);
      act(() => vi.advanceTimersByTime(100));

      expect(screen.queryByRole("menu")).toBeNull();
      expect(trigger.getAttribute("aria-expanded")).toBe("false");
    } finally {
      vi.useRealTimers();
    }
  });

  it("keeps the menu open when rerendered on the same route", () => {
    const view = render(<NavDropdown group={GROUP} />);
    fireEvent.click(screen.getByRole("button", { name: /自然与数理/ }));
    view.rerender(<NavDropdown group={GROUP} />);

    expect(screen.getByRole("menu")).toBeTruthy();
  });

  it("opens with ArrowDown on the trigger and focuses the first item", async () => {
    render(<NavDropdown group={GROUP} />);
    const trigger = screen.getByRole("button", { name: /自然与数理/ });
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    await act(async () => {});
    const first = screen.getByRole("menuitem", { name: /物理学/ });
    expect(screen.getByRole("menu")).toBeTruthy();
    expect(document.activeElement).toBe(first);
  });

  it("cycles items with arrows and wraps at both ends", async () => {
    render(<NavDropdown group={GROUP} />);
    const trigger = screen.getByRole("button", { name: /自然与数理/ });
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    await act(async () => {});
    const menu = screen.getByRole("menu");
    fireEvent.keyDown(menu, { key: "ArrowDown" });
    expect(document.activeElement).toBe(screen.getByRole("menuitem", { name: /宇宙学/ }));
    fireEvent.keyDown(menu, { key: "ArrowUp" });
    expect(document.activeElement).toBe(screen.getByRole("menuitem", { name: /物理学/ }));
    fireEvent.keyDown(menu, { key: "ArrowUp" });
    expect(document.activeElement).toBe(screen.getByRole("menuitem", { name: /数学与逻辑/ }));
    fireEvent.keyDown(menu, { key: "Home" });
    expect(document.activeElement).toBe(screen.getByRole("menuitem", { name: /物理学/ }));
    fireEvent.keyDown(menu, { key: "End" });
    expect(document.activeElement).toBe(screen.getByRole("menuitem", { name: /数学与逻辑/ }));
  });

  it("returns focus to the trigger on Escape", async () => {
    render(<NavDropdown group={GROUP} />);
    const trigger = screen.getByRole("button", { name: /自然与数理/ });
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    await act(async () => {});
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("menu")).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it("keeps keyboard focus in the menu when the pointer leaves", async () => {
    render(<NavDropdown group={GROUP} />);
    const trigger = screen.getByRole("button", { name: GROUP.label });
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    await act(async () => {});
    const first = screen.getByRole("menuitem", { name: /物理学/ });
    expect(document.activeElement).toBe(first);
    vi.useFakeTimers();
    try {
      fireEvent.mouseLeave(trigger.parentElement!);
      act(() => vi.advanceTimersByTime(150));
      expect(document.activeElement).toBe(first);
      expect(screen.queryByRole("menu")).toBeTruthy();
    } finally {
      vi.useRealTimers();
    }
  });

  it("dismisses a hovered menu on Escape without taking focus from the page", () => {
    vi.useFakeTimers();
    try {
      render(
        <>
          <NavDropdown group={GROUP} />
          <input aria-label="文章搜索" />
        </>
      );
      const input = screen.getByRole("textbox", { name: "文章搜索" });
      const trigger = screen.getByRole("button", { name: /自然与数理/ });
      input.focus();
      fireEvent.mouseEnter(trigger.parentElement!);
      act(() => vi.advanceTimersByTime(100));
      expect(screen.getByRole("menu")).toBeTruthy();

      fireEvent.keyDown(input, { key: "Escape" });

      expect(screen.queryByRole("menu")).toBeNull();
      expect(document.activeElement).toBe(input);
    } finally {
      vi.useRealTimers();
    }
  });

  it("keeps a hover-opened panel open when the trigger is then clicked", () => {
    vi.useFakeTimers();
    try {
      render(<NavDropdown group={GROUP} />);
      const trigger = screen.getByRole("button", { name: /自然与数理/ });
      fireEvent.mouseEnter(trigger.parentElement!);
      act(() => {
        vi.advanceTimersByTime(100);
      });
      expect(trigger.getAttribute("aria-expanded")).toBe("true");
      fireEvent.click(trigger);
      expect(trigger.getAttribute("aria-expanded")).toBe("true");
      fireEvent.click(trigger);
      expect(trigger.getAttribute("aria-expanded")).toBe("false");
    } finally {
      vi.useRealTimers();
    }
  });

  it("cancels an old pointer-leave timeout when the keyboard reopens the menu", () => {
    vi.useFakeTimers();
    try {
      render(<NavDropdown group={GROUP} />);
      const trigger = screen.getByRole("button", { name: /自然与数理/ });
      trigger.focus();
      fireEvent.click(trigger);
      fireEvent.mouseLeave(trigger.parentElement!);
      fireEvent.keyDown(trigger, { key: "Escape" });
      fireEvent.click(trigger, { detail: 0 });

      act(() => vi.advanceTimersByTime(120));

      expect(screen.getByRole("menu")).toBeTruthy();
    } finally {
      vi.useRealTimers();
    }
  });

  it("still toggles with a click that arrives before the hover delay (touch)", () => {
    vi.useFakeTimers();
    try {
      render(<NavDropdown group={GROUP} />);
      const trigger = screen.getByRole("button", { name: /自然与数理/ });
      fireEvent.mouseEnter(trigger.parentElement!);
      fireEvent.click(trigger);
      act(() => {
        vi.advanceTimersByTime(100);
      });
      expect(trigger.getAttribute("aria-expanded")).toBe("true");
      fireEvent.click(trigger);
      expect(trigger.getAttribute("aria-expanded")).toBe("false");
    } finally {
      vi.useRealTimers();
    }
  });
});
