// @vitest-environment happy-dom
import type { AnchorHTMLAttributes } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SearchResultItem } from "../SearchResultItem";
import type { SearchResult } from "../types";

vi.mock("next/link", () => ({
  default: (props: AnchorHTMLAttributes<HTMLAnchorElement>) => <a {...props} />,
}));
afterEach(cleanup);

function setup(overrides: Partial<SearchResult> = {}) {
  const onClick = vi.fn();
  render(
    <SearchResultItem
      result={{
        title: "苏格拉底",
        subtitle: "",
        url: "/philosophy/thinkers/socrates",
        section: "philosophy",
        kind: "thinker",
        ...overrides,
      }}
      query="苏格拉底"
      isActive={false}
      onClick={onClick}
      onMouseEnter={() => {}}
    />
  );
  return { onClick, link: screen.getByRole("option") };
}

describe("search result link navigation", () => {
  it("delegates an ordinary click exactly once and prevents duplicate link navigation", () => {
    const { link, onClick } = setup();
    const event = new MouseEvent("click", { bubbles: true, cancelable: true });
    fireEvent(link, event);
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onClick).toHaveBeenCalledWith("/philosophy/thinkers/socrates");
    expect(event.defaultPrevented).toBe(true);
  });

  it("does not navigate for a click that was already canceled", () => {
    const { link, onClick } = setup();
    const event = new MouseEvent("click", { bubbles: true, cancelable: true });
    event.preventDefault();
    fireEvent(link, event);
    expect(onClick).not.toHaveBeenCalled();
  });

  it.each([
    "//external.example/",
    "/another-article",
    "#",
    "#\n:~:text=oracle",
    "#bad%",
    "#%E0%A4",
    "#\ud800",
  ])("keeps the article when a cached body hit carries an invalid fragment %j", (passageHash) => {
    const url = "/philosophy/concepts/delphi#history";
    const { link, onClick } = setup({ url, snippet: "oracle", passageHash });
    expect(link.getAttribute("href")).toBe(url);
    fireEvent.click(link);
    expect(onClick).toHaveBeenCalledWith(url);
  });

  it("leaves a modified click on a valid passage link to the browser", () => {
    const { link, onClick } = setup({ snippet: "oracle", passageHash: "#:~:text=oracle" });
    const event = new MouseEvent("click", { bubbles: true, cancelable: true, metaKey: true });
    fireEvent(link, event);
    expect(onClick).not.toHaveBeenCalled();
    expect(event.defaultPrevented).toBe(false);
    expect(link.getAttribute("href")).toBe("/philosophy/thinkers/socrates#:~:text=oracle");
  });

  it("labels body hits with the knowledge domain", () => {
    render(
      <SearchResultItem
        result={{
          title: "德尔斐神谕",
          subtitle: "",
          url: "/philosophy/concepts/delphi",
          section: "philosophy",
          kind: "concept",
          snippet: "神庙上刻着认识你自己这句箴言",
          matchStart: 4,
        }}
        query="认识你自己"
        isActive={false}
        onClick={() => {}}
        onMouseEnter={() => {}}
        showSectionLabel
      />
    );
    expect(screen.getByRole("option").textContent).toContain("哲学思想");
  });

  it("marks only the located body match when it is shorter than the query", () => {
    render(
      <SearchResultItem
        result={{
          title: "单位",
          subtitle: "",
          url: "/life-science/knowledge-base/进化机制--自然选择",
          section: "philosophy",
          kind: "concept",
          snippet: "自然选择是作用的单位",
          matchStart: 2,
          matchLength: 2,
        }}
        query="自然选择的单位"
        isActive={false}
        onClick={() => {}}
        onMouseEnter={() => {}}
      />
    );
    expect(screen.getByRole("option").querySelector("mark")?.textContent).toBe("选择");
  });

  it.each([
    { metaKey: true },
    { ctrlKey: true },
    { shiftKey: true },
    { altKey: true },
    { button: 1 },
  ])("preserves native navigation for %j", (modifiers) => {
    const { link, onClick } = setup();
    const event = new MouseEvent("click", { bubbles: true, cancelable: true, ...modifiers });
    fireEvent(link, event);
    expect(onClick).not.toHaveBeenCalled();
    expect(event.defaultPrevented).toBe(false);
    expect(link.getAttribute("href")).toBe("/philosophy/thinkers/socrates");
  });

  it("does not render an option for a protocol-relative or script URL", () => {
    const { container } = render(
      <SearchResultItem
        result={{
          title: "钓鱼",
          subtitle: "",
          url: "//evil.example/phish",
          section: "philosophy",
          kind: "concept",
        }}
        query="钓鱼"
        isActive={false}
        onClick={() => {}}
        onMouseEnter={() => {}}
      />
    );
    expect(container.querySelector("[role='option']")).toBeNull();
    expect(container.querySelector("a")).toBeNull();
  });
});
