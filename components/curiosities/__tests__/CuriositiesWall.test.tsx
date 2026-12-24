// @vitest-environment happy-dom
import { StrictMode } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CuriositiesWall } from "../CuriositiesWall";
import type { CuriosityWithSubject } from "@/lib/curiosities";

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(window.location.search),
}));

const items: CuriosityWithSubject[] = [
  {
    id: "hook",
    title: "一条钩子",
    detail: "细节",
    subject: "physics",
    url: "/universe-physics/physics/thermodynamics",
  },
  {
    id: "coincidence",
    title: "一条巧合",
    detail: "细节",
    subject: "chemistry",
    tags: ["cross-domain"],
    url: "/chemistry/concepts/chirality",
  },
];

const wallProps = { items, domainCountText: "两个" };

beforeEach(() => window.history.replaceState(null, "", "/curiosities"));
afterEach(() => {
  cleanup();
  window.history.replaceState(null, "", "/");
});

describe("CuriositiesWall subject filter", () => {
  it("exposes the active subject as a pressed toggle", () => {
    render(<CuriositiesWall {...wallProps} />);
    const group = screen.getByRole("group", { name: "学科筛选" });
    expect(group).toBeTruthy();
    expect(screen.getByRole("button", { name: /全部/ }).getAttribute("aria-pressed")).toBe("true");
    fireEvent.click(screen.getByRole("button", { name: /宇宙物理/ }));
    expect(screen.getByRole("button", { name: /宇宙物理/ }).getAttribute("aria-pressed")).toBe(
      "true"
    );
    expect(screen.getByRole("button", { name: /全部/ }).getAttribute("aria-pressed")).toBe("false");
  });

  it("exposes a coincidence filter that is not a domain chip", () => {
    render(<CuriositiesWall {...wallProps} />);
    const coincidence = screen.getByRole("button", { name: /跨学科巧合/ });
    fireEvent.click(coincidence);
    expect(coincidence.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText("一条巧合")).toBeTruthy();
    expect(screen.queryByText("一条钩子")).toBeNull();
  });

  it("can open already filtered to coincidences", () => {
    render(<CuriositiesWall {...wallProps} initialFilter="cross-domain" />);
    expect(screen.getByRole("button", { name: /跨学科巧合/ }).getAttribute("aria-pressed")).toBe(
      "true"
    );
    expect(screen.getByText("一条巧合")).toBeTruthy();
    expect(screen.queryByText("一条钩子")).toBeNull();
  });

  it("records a subject in the address so it survives a remount", () => {
    const view = render(<CuriositiesWall {...wallProps} />);
    fireEvent.click(screen.getByRole("button", { name: /宇宙物理/ }));
    expect(new URLSearchParams(window.location.search).get("filter")).toBe("physics");
    view.unmount();
    render(<CuriositiesWall {...wallProps} />);
    expect(screen.getByRole("button", { name: /宇宙物理/ }).getAttribute("aria-pressed")).toBe(
      "true"
    );
    expect(screen.queryByText("一条巧合")).toBeNull();
  });

  it.each([
    { filter: "cross-domain", label: /跨学科巧合/, title: "一条巧合" },
    { filter: "physics", label: /宇宙物理/, title: "一条钩子" },
  ])("opens the $filter URL with the matching cards", ({ filter, label, title }) => {
    window.history.replaceState(null, "", `/curiosities?filter=${filter}`);
    render(<CuriositiesWall {...wallProps} />);
    expect(screen.getByRole("button", { name: label }).getAttribute("aria-pressed")).toBe("true");
    expect(screen.getAllByRole("heading", { level: 3 }).map((node) => node.textContent)).toEqual([
      title,
    ]);
  });

  it("follows URL changes and clearing without writing its own old selection back", () => {
    const view = render(<CuriositiesWall {...wallProps} />);
    fireEvent.click(screen.getByRole("button", { name: /宇宙物理/ }));
    window.history.replaceState(null, "", "/curiosities?filter=cross-domain");
    view.rerender(<CuriositiesWall {...wallProps} />);
    expect(screen.getByRole("button", { name: /跨学科巧合/ }).getAttribute("aria-pressed")).toBe(
      "true"
    );
    expect(screen.queryByText("一条钩子")).toBeNull();
    window.history.replaceState(null, "", "/curiosities");
    view.rerender(<CuriositiesWall {...wallProps} />);
    expect(screen.getByRole("button", { name: /全部/ }).getAttribute("aria-pressed")).toBe("true");
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(items.length);
    expect(window.location.search).toBe("");
  });

  it.each(["unknown", "constructor", "__proto__", "toString", ""])(
    "falls back to all cards for the invalid filter %j",
    (filter) => {
      window.history.replaceState(null, "", `/curiosities?filter=${filter}`);
      render(<CuriositiesWall {...wallProps} />);
      expect(screen.getByRole("button", { name: /全部/ }).getAttribute("aria-pressed")).toBe(
        "true"
      );
      expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(items.length);
    }
  );

  it("preserves other parameters and the fragment when choosing and clearing a filter", () => {
    window.history.replaceState(null, "", "/curiosities?from=daily&filter=cross-domain#wall");
    render(<CuriositiesWall {...wallProps} />);
    fireEvent.click(screen.getByRole("button", { name: /宇宙物理/ }));
    expect(window.location.search).toBe("?from=daily&filter=physics");
    expect(window.location.hash).toBe("#wall");
    fireEvent.click(screen.getByRole("button", { name: /全部/ }));
    expect(window.location.search).toBe("?from=daily");
    expect(window.location.hash).toBe("#wall");
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(items.length);
  });

  it("keeps the URL selection through StrictMode replay", () => {
    window.history.replaceState(null, "", "/curiosities?filter=physics");
    render(
      <StrictMode>
        <CuriositiesWall {...wallProps} initialFilter="cross-domain" />
      </StrictMode>
    );
    expect(screen.getByRole("button", { name: /宇宙物理/ }).getAttribute("aria-pressed")).toBe(
      "true"
    );
    expect(screen.queryByText("一条巧合")).toBeNull();
  });

  it("turns a page, reopens the same item from its URL and returns to it in the list", () => {
    const view = render(<CuriositiesWall {...wallProps} />);
    fireEvent.click(screen.getByRole("button", { name: "逐条阅读" }));
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(1);
    fireEvent.click(screen.getByRole("button", { name: /下一条/ }));
    expect(window.location.hash).toBe("#curiosity-chemistry-coincidence");
    view.unmount();
    render(<CuriositiesWall {...wallProps} />);
    expect(screen.getByRole("button", { name: /下一条/ }).getAttribute("aria-disabled")).toBe(
      "true"
    );
    expect(screen.getByRole("heading", { level: 3 }).textContent).toBe("一条巧合");
    fireEvent.click(screen.getByRole("button", { name: "回到列表" }));
    expect(new URLSearchParams(window.location.search).has("view")).toBe(false);
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(2);
    expect(document.activeElement?.id).toBe("curiosity-chemistry-coincidence");
  });

  it("recovers a shuffled deck from its address and restores catalog order", () => {
    const view = render(<CuriositiesWall {...wallProps} />);
    const titles = () => screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
    fireEvent.click(screen.getByRole("button", { name: "换个顺序" }));
    expect(new URLSearchParams(window.location.search).get("mix")).toMatch(/^\d+$/);
    const order = titles();
    view.unmount();
    render(<CuriositiesWall {...wallProps} />);
    expect(titles()).toEqual(order);
    fireEvent.click(screen.getByRole("button", { name: "恢复原序" }));
    expect(new URLSearchParams(window.location.search).has("mix")).toBe(false);
    expect(titles()).toEqual(items.map((item) => item.title));
  });
});

describe("CuriositiesWall batches", () => {
  const many: CuriosityWithSubject[] = Array.from({ length: 95 }, (_, index) => ({
    id: `item-${index}`,
    title: `第 ${index} 条`,
    detail: "细节",
    subject: "physics",
    url: "/universe-physics/physics/thermodynamics",
  }));
  const shown = () =>
    document.querySelectorAll(".curiosity-card:not(.curiosity-card--later)").length;

  it("unfolds cards in batches while the markup always holds every card", () => {
    render(<CuriositiesWall items={many} domainCountText="一个" />);
    expect(shown()).toBe(40);
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(95);
    fireEvent.click(screen.getByRole("button", { name: /再看 40 条/ }));
    expect(shown()).toBe(80);
    fireEvent.click(screen.getByRole("button", { name: /再看 15 条/ }));
    expect(shown()).toBe(95);
    expect(screen.queryByRole("button", { name: /再看/ })).toBeNull();
  });

  it("loads far enough to show a linked card, and drops the link when asked for more", () => {
    window.history.replaceState(null, "", "/curiosities#curiosity-physics-item-60");
    render(<CuriositiesWall items={many} domainCountText="一个" />);
    const linked = document.getElementById("curiosity-physics-item-60")!;
    expect(linked.classList.contains("curiosity-card--later")).toBe(false);
    expect(shown()).toBe(80);
    fireEvent.click(screen.getByRole("button", { name: /再看 15 条/ }));
    expect(window.location.hash).toBe("");
    expect(shown()).toBe(95);
  });
});
