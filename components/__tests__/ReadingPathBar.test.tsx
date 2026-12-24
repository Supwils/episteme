// @vitest-environment happy-dom
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

const nav = vi.hoisted(() => ({
  pathname: "/",
  params: new URLSearchParams(),
}));

vi.mock("next/navigation", () => ({
  usePathname: () => nav.pathname,
  useSearchParams: () => nav.params,
}));

vi.mock("next/link", () => ({
  default: ({
    children,
    href,
    ...props
  }: {
    children: React.ReactNode;
    href: string;
    [key: string]: unknown;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

import { ReadingPathBar } from "../ReadingPathBar";
import { ArticleExits } from "../article/ArticleExits";
import ReadingPathPage from "@/app/read/[slug]/page";
import EraDetailPage from "@/app/human-history/eras/[slug]/page";

afterEach(() => {
  cleanup();
  window.history.replaceState(null, "", "/");
});

describe("ReadingPathBar", () => {
  it("invites a chapter article into its path without query params", () => {
    nav.pathname = "/education/learning-foundations/what-is-learning";
    nav.params = new URLSearchParams();
    render(<ReadingPathBar />);
    expect(screen.getByRole("navigation", { name: "阅读路线" })).toBeDefined();
    const enter = screen.getByRole("link", { name: /从学会到国际比较/ });
    expect(enter.getAttribute("href")).toContain("path=from-learning-to-comparison");
    expect(enter.getAttribute("href")).toContain("step=1");
  });

  it.each(["footer", "floating"])("joins from the %s at the latest article section", (entry) => {
    nav.pathname = "/education/learning-foundations/what-is-learning";
    nav.params = new URLSearchParams("tag=a&tag=b&path=obsolete&step=9");
    window.history.replaceState(null, "", `${nav.pathname}?${nav.params}#first`);
    render(
      entry === "footer" ? <ArticleExits url={nav.pathname} content="" /> : <ReadingPathBar />
    );
    const invite = screen.getByRole<HTMLAnchorElement>("link", { name: /^从学会到国际比较/ });
    window.history.replaceState(null, "", "#second");

    // Observe the framework handler before the browser opens the modified click.
    const observeClick = vi.fn((event: Event) => {
      const intercepted = event.defaultPrevented;
      event.preventDefault();
      return intercepted;
    });
    document.addEventListener("click", observeClick, { once: true });
    fireEvent.click(invite, { metaKey: true });
    expect(observeClick).toHaveReturnedWith(false);
    const destination = new URL(nav.pathname, window.location.origin);
    destination.search = "tag=a&tag=b&path=from-learning-to-comparison&step=1";
    destination.hash = "#second";
    expect(invite.href).toBe(destination.href);
    expect(window.location.search).toContain("path=obsolete");

    window.history.replaceState(null, "", "#third");
    expect(fireEvent.click(invite)).toBe(false);
    destination.hash = "#third";
    expect(window.location.href).toBe(destination.href);
  });

  it("shows prev and next once the path query is active", () => {
    nav.pathname = "/education/cognition-and-memory/memory-spacing-and-transfer";
    nav.params = new URLSearchParams("path=from-learning-to-comparison&step=3");
    render(<ReadingPathBar />);
    expect(screen.getByRole("navigation", { name: "阅读路线" })).toBeDefined();
    expect(
      screen.getByRole("link", { name: "从学会到国际比较 目录，第 3 章，共 7 章" })
    ).toBeDefined();
    expect(screen.getByRole("link", { name: "上一篇：教学不是灌输" })).toBeDefined();
    expect(screen.getByRole("link", { name: "下一篇：课堂是被组织的时间" })).toBeDefined();
  });

  it("keeps the route active on a percent-encoded Chinese chapter pathname", () => {
    nav.pathname = new URL("/cosmology/knowledge-base/大爆炸理论", "https://example.com").pathname;
    nav.params = new URLSearchParams("path=cosmos-story&step=1");
    render(<ReadingPathBar />);
    expect(screen.getByRole("link", { name: "下一篇：宇宙暴胀" }).getAttribute("href")).toBe(
      "/cosmology/knowledge-base/cosmic-inflation?path=cosmos-story&step=2"
    );
  });

  it("exits at the latest section and preserves unrelated query values", () => {
    nav.pathname = new URL("/cosmology/knowledge-base/大爆炸理论", window.location.href).pathname;
    nav.params = new URLSearchParams("path=cosmos-story&step=1&via=search&tag=天文&tag=物理");
    window.history.replaceState(null, "", `${nav.pathname}?${nav.params}#previous`);
    render(<ReadingPathBar />);
    window.history.pushState(null, "", "#宇宙年龄");
    const destination = new URL(window.location.href);

    fireEvent.click(screen.getByRole("button", { name: "退出阅读路线" }));

    expect(window.location.pathname).toBe(destination.pathname);
    expect(window.location.hash).toBe(destination.hash);
    expect([...new URLSearchParams(window.location.search)]).toEqual([
      ["via", "search"],
      ["tag", "天文"],
      ["tag", "物理"],
    ]);
  });

  it("uses the current article as the step even if the query disagrees", () => {
    nav.pathname = "/education/cognition-and-memory/memory-spacing-and-transfer";
    nav.params = new URLSearchParams("path=from-learning-to-comparison&step=1");
    render(<ReadingPathBar />);
    expect(screen.getByRole("link", { name: "上一篇：教学不是灌输" })).toBeDefined();
    expect(screen.getByRole("link", { name: "下一篇：课堂是被组织的时间" })).toBeDefined();
  });

  it("stays out of the way on pages that are not chapters", () => {
    nav.pathname = "/education/spacing-lab";
    nav.params = new URLSearchParams("path=from-learning-to-comparison&step=1");
    const { container } = render(<ReadingPathBar />);
    expect(container.innerHTML).toBe("");
  });
});

it("renders directory and onward links without JavaScript on articles and history eras", async () => {
  function noScriptLinks(page: React.ReactElement) {
    const html = renderToStaticMarkup(page);
    const fallback = document.createElement("div");
    fallback.innerHTML = html.match(/<noscript>([\s\S]*?)<\/noscript>/)?.[1] ?? "";
    return Array.from(fallback.querySelectorAll("a"), (link) => link.getAttribute("href"));
  }

  const article = (
    <ArticleExits url="/education/learning-foundations/what-is-learning" content="" />
  );
  expect(noScriptLinks(article)).toEqual(
    expect.arrayContaining([
      "/read/from-learning-to-comparison#chapter-1",
      "/education/learning-foundations/teaching-is-not-pouring?path=from-learning-to-comparison&step=2",
    ])
  );
  const eraPage = (slug: string) => EraDetailPage({ params: Promise.resolve({ slug }) });
  expect(noScriptLinks(await eraPage("classical"))).toEqual([
    "/read/human-civilization#chapter-2",
    "/human-history/eras/medieval?path=human-civilization&step=3",
  ]);
  expect(noScriptLinks(await eraPage("future"))).toEqual([
    "/read/human-civilization#chapter-7",
    "/read/human-civilization#continue-reading",
  ]);
});

it("renders the directory as chapter list items with one spoken chapter number", async () => {
  render(
    await ReadingPathPage({ params: Promise.resolve({ slug: "from-learning-to-comparison" }) })
  );
  const list = screen.getByRole("list", { name: "章节目录" });
  expect(Array.from(list.children)).toEqual(within(list).getAllByRole("listitem"));
  const firstChapter = within(list).getByRole("link", { name: /^第 1 章：\s*什么是学习/ });
  expect(firstChapter.getAttribute("href")).toBe(
    "/education/learning-foundations/what-is-learning?path=from-learning-to-comparison&step=1"
  );
});
