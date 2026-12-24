// @vitest-environment happy-dom
import React from "react";
import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { describe, it, expect, afterEach } from "vitest";
import { DomainSectionListBrowser } from "../domain/DomainSectionListBrowser";
import type { SectionListEntry } from "../domain/DomainSectionListBrowser";

const entries: SectionListEntry[] = [
  {
    slug: "social-capital",
    title: "社会资本",
    titleEn: "Social Capital",
    excerpt: "关系网络中的信任、互惠与机会。",
    tags: ["网络", "信任"],
    category: "核心概念",
    info0: "L2",
  },
  {
    slug: "emile-durkheim",
    title: "涂尔干",
    excerpt: "社会事实、分工与自杀研究。",
    tags: ["社会事实"],
    category: "思想家",
    info0: "19世纪",
  },
  {
    slug: "anomie",
    title: "失范",
    excerpt: "规范失效时的社会状态。",
    tags: [],
    category: "核心概念",
  },
];

afterEach(() => {
  cleanup();
  window.history.replaceState(null, "", "/");
});

function renderBrowser() {
  return render(
    <DomainSectionListBrowser
      domain="sociology"
      section="concepts"
      accent="#7a8f5a"
      entries={entries}
      badges={{}}
    />
  );
}

describe("DomainSectionListBrowser", () => {
  it("renders every entry grouped by category", () => {
    renderBrowser();
    expect(screen.getByText("社会资本")).toBeTruthy();
    expect(screen.getByText("涂尔干")).toBeTruthy();
    expect(screen.getByText("失范")).toBeTruthy();
  });

  it("filters by free-text query across title, excerpt and tags", () => {
    renderBrowser();
    fireEvent.change(screen.getByLabelText("搜索本板块"), {
      target: { value: "信任" },
    });
    expect(screen.queryByText("社会资本")).toBeTruthy();
    expect(screen.queryByText("涂尔干")).toBeNull();
    expect(screen.getByText("1/3")).toBeTruthy();
  });

  it("filters by category chip and toggles back to all", () => {
    renderBrowser();
    fireEvent.click(screen.getByRole("button", { name: "思想家" }));
    expect(screen.queryByText("涂尔干")).toBeTruthy();
    expect(screen.queryByText("社会资本")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "全部" }));
    expect(screen.queryByText("社会资本")).toBeTruthy();
  });

  it("shows an empty state with a reset action when nothing matches", () => {
    renderBrowser();
    fireEvent.change(screen.getByLabelText("搜索本板块"), {
      target: { value: "不存在的条目" },
    });
    expect(screen.getByText("没有匹配的条目")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "清除筛选" }));
    expect(screen.queryByText("社会资本")).toBeTruthy();
    expect(document.activeElement).toBe(screen.getByLabelText("搜索本板块"));
  });

  it("finds an entry by a hidden keyword without printing it", () => {
    render(
      <DomainSectionListBrowser
        domain="economics"
        section="concepts"
        accent="#7a8f5a"
        entries={[{ ...entries[0]!, keywords: ["Ronald Coase"] }, entries[2]!]}
        badges={{}}
      />
    );
    expect(screen.queryByText(/Coase/)).toBeNull();
    fireEvent.change(screen.getByLabelText("搜索本板块"), { target: { value: "coase" } });
    expect(screen.getByRole("link", { name: "社会资本" })).toBeTruthy();
    expect(screen.queryByRole("link", { name: "失范" })).toBeNull();
  });

  it("names the category on the card when categories are too many to head groups", () => {
    render(
      <DomainSectionListBrowser
        domain="economics"
        section="concepts"
        accent="#7a8f5a"
        entries={Array.from({ length: 9 }, (_, i) => ({
          ...entries[2]!,
          slug: `entry-${i}`,
          title: `条目 ${i}`,
          category: `分类 ${i}`,
        }))}
        badges={{}}
      />
    );
    expect(screen.queryByRole("heading", { level: 2 })).toBeNull();
    expect(screen.getByText("分类 3")).toBeTruthy();
    fireEvent.change(screen.getByLabelText(/按分类筛选/), { target: { value: "分类 3" } });
    expect(screen.getAllByRole("listitem")).toHaveLength(1);
  });

  it("restores a shared search and can widen its category without losing the query", () => {
    const params = new URLSearchParams({ q: "信任", category: "思想家", from: "read" });
    window.history.replaceState(null, "", `/sociology/concepts?${params}`);
    renderBrowser();
    const input = screen.getByRole<HTMLInputElement>("searchbox", { name: "搜索本板块" });
    expect(input.value).toBe("信任");
    fireEvent.click(screen.getByRole("button", { name: "查看所有分类的结果" }));
    expect(screen.getByRole("link", { name: "社会资本" })).toBeTruthy();
    expect(document.activeElement).toBe(input);
    expect(new URLSearchParams(window.location.search).get("q")).toBe("信任");
    expect(new URLSearchParams(window.location.search).get("from")).toBe("read");
    expect(new URLSearchParams(window.location.search).has("category")).toBe(false);
  });

  it("preserves a fresh filter when opening an article without first blurring the search", () => {
    const sectionPath = "/computer-science/systems";
    const articlePath = `${sectionPath}/chord-2001`;
    window.history.replaceState(null, "", `${sectionPath}?from=atlas`);
    const renderSystems = () =>
      render(
        <DomainSectionListBrowser
          domain="computer-science"
          section="systems"
          accent="#7a8f5a"
          entries={[
            { ...entries[0]!, slug: "chord-2001", title: "Chord", tags: ["手指表"] },
            { ...entries[1]!, slug: "chubby-2006", title: "Chubby" },
          ]}
          badges={{}}
        />
      );
    const list = renderSystems();
    const input = screen.getByRole<HTMLInputElement>("searchbox");
    input.focus();
    fireEvent.change(input, { target: { value: "手指表" } });
    const article = screen.getByRole("link", { name: "Chord" });
    expect(article.getAttribute("href")).toBe(articlePath);
    const preventNavigation = (event: MouseEvent) => event.preventDefault();
    document.addEventListener("click", preventNavigation);
    try {
      fireEvent.click(article, { ctrlKey: true });
      expect(new URLSearchParams(window.location.search).has("q")).toBe(false);
      fireEvent.click(article, { detail: 0 });
      expect(document.activeElement).toBe(input);
      expect(new URLSearchParams(window.location.search).get("q")).toBe("手指表");
      expect(new URLSearchParams(window.location.search).get("from")).toBe("atlas");
    } finally {
      document.removeEventListener("click", preventNavigation);
    }
    list.unmount();
    renderSystems();
    expect(screen.getByRole<HTMLInputElement>("searchbox").value).toBe("手指表");
    expect(screen.queryByRole("link", { name: "Chubby" })).toBeNull();
  });

  it("renders precomputed cross-domain badge data without the server index", () => {
    render(
      <DomainSectionListBrowser
        domain="sociology"
        section="concepts"
        accent="#7a8f5a"
        entries={entries.slice(0, 1)}
        badges={{
          "social-capital": { colors: ["#fff", "#000"], count: 2, names: "心理学、经济学" },
        }}
      />
    );
    expect(screen.getByText("被 2 个领域引用")).toBeTruthy();
  });
});
