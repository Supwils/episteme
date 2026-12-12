// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { AnchorHTMLAttributes } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { ReadingShelf } from "@/components/portal/ReadingShelf";
import { ReadingPathBar } from "@/components/ReadingPathBar";
import { READING_GUIDES } from "@/lib/reading-guides";
import { READING_PATHS } from "@/lib/reading-paths";
import { RouteFinder } from "../RouteFinder";
import { metadata as indexMetadata } from "../layout";
import ReadingPathPage, { generateMetadata } from "../[slug]/page";
import FilteredReadingPage from "../find/page";

const nav = vi.hoisted(() => ({ pathname: "/", params: new URLSearchParams() }));
vi.mock("next/navigation", () => ({
  usePathname: () => nav.pathname,
  useSearchParams: () => nav.params,
}));
vi.mock("@/lib/fonts", () => ({ spaceGrotesk: { variable: "" }, plexMono: { variable: "" } }));
vi.mock("next/link", () => ({
  default: ({
    prefetch: _prefetch,
    ...props
  }: AnchorHTMLAttributes<HTMLAnchorElement> & { prefetch?: boolean }) => <a {...props} />,
}));
afterEach(cleanup);

function checkArticle(href: string | null, route: string) {
  const url = new URL(href!, "https://example.org");
  const path = READING_PATHS.find((p) => p.slug === route)!;
  const step = Number(url.searchParams.get("step"));
  expect(url.searchParams.get("path")).toBe(route);
  expect(path.steps[step - 1]?.href).toBe(decodeURI(url.pathname));
  return step;
}

describe("reading journeys", () => {
  it("sets the directory and route detail's own canonical and social cards", async () => {
    const slug = "from-learning-to-comparison";
    const route = await generateMetadata({ params: Promise.resolve({ slug }) });
    for (const [meta, url] of [
      [indexMetadata, "/read"],
      [route, `/read/${slug}`],
    ] as const) {
      expect(meta).toMatchObject({
        alternates: { canonical: url },
        openGraph: { url, title: meta.title },
        twitter: { title: meta.title, description: meta.description, card: "summary_large_image" },
      });
    }
  });
  it("recovers a shared search, opens the matching chapter and clears back to the directory", async () => {
    window.history.replaceState(null, "", "/read?q=教育学%20评估&view=compact");
    nav.params = new URLSearchParams(window.location.search);
    const view = render(
      <RouteFinder>
        <nav aria-label="完整路线目录" />
      </RouteFinder>
    );
    const chapter = await view.findByRole("link", { name: /第 6 章 · 评估即推断/ });
    expect(checkArticle(chapter.getAttribute("href"), "from-learning-to-comparison")).toBe(6);
    const input = view.getByRole("searchbox");
    fireEvent.change(input, { target: { value: "unmatched-route-title" } });
    fireEvent.blur(input);
    expect(view.getByRole("status").textContent).toContain("没有找到");
    expect(view.getByRole("link", { name: /在全站搜索/ }).getAttribute("href")).toBe(
      "/search?q=unmatched-route-title"
    );
    expect(new URL(window.location.href).searchParams.get("q")).toBe("unmatched-route-title");
    fireEvent.click(view.getByRole("button", { name: "清除" }));
    expect(view.getByRole("navigation", { name: "完整路线目录" })).toBeTruthy();
    expect(new URL(window.location.href).search).toBe("?view=compact");
    window.history.replaceState(null, "", "/");
  });

  it("returns matching chapters in the HTML requested by the native form", async () => {
    const html = renderToStaticMarkup(
      await FilteredReadingPage({ searchParams: Promise.resolve({ q: " 教育学 评估 " }) })
    );
    const doc = new DOMParser().parseFromString(html, "text/html");
    expect(doc.querySelector("form")?.getAttribute("action")).toBe("/read#route-finder");
    expect(doc.querySelector("input[name=q]")?.getAttribute("value")).toBe("教育学 评估");
    expect(html).toContain("第 6 章");
    const expected = READING_PATHS.find((path) => path.slug === "from-learning-to-comparison")!;
    expect(html).toContain(`${expected.steps[5]!.href}?path=${expected.slug}&amp;step=6`);
  });

  it("clears the input and results when a same-page link removes the query", async () => {
    nav.params = new URLSearchParams({ q: "图灵" });
    const directory = (
      <RouteFinder>
        <nav aria-label="完整路线目录" />
      </RouteFinder>
    );
    const view = render(directory);
    await view.findByRole("region", { name: "路线查找结果" });
    nav.params = new URLSearchParams();
    view.rerender(
      <RouteFinder>
        <nav aria-label="完整路线目录" />
      </RouteFinder>
    );
    expect((view.getByRole("searchbox") as HTMLInputElement).value).toBe("");
    expect(view.getByRole("navigation", { name: "完整路线目录" })).toBeTruthy();
    const input = view.getByRole("searchbox") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "未提交的搜索" } });
    window.history.replaceState(null, "", "/read#route-finder");
    act(() => window.dispatchEvent(new PopStateEvent("popstate")));
    expect(input.value).toBe("");
    expect(view.getByRole("navigation", { name: "完整路线目录" })).toBeTruthy();
  });

  it("offers each route by subject and opens the preview chapters in sequence", () => {
    window.history.replaceState(
      null,
      "",
      "/?book=from-learning-to-comparison&via=reader#shelf-title"
    );
    const view = render(<ReadingShelf />);
    expect(view.getByRole("heading", { name: "从学会到国际比较" })).toBeTruthy();
    const select = view.getByRole("combobox", { name: "按学科选书" });
    for (const path of READING_PATHS) {
      const option = view.getByRole("option", { name: path.title });
      expect(option.parentElement?.getAttribute("label")).toBe(path.domainLabel);
      fireEvent.change(select, { target: { value: path.slug } });
      expect(view.getByText(READING_GUIDES[path.slug]!.question)).toBeTruthy();
      expect(new URL(window.location.href).searchParams.get("book")).toBe(path.slug);
      expect(new URL(window.location.href).searchParams.get("via")).toBe("reader");
      const chapters = view.getByRole("list", { name: `《${path.title}》开篇章节` });
      const links = within(chapters).getAllByRole("link");
      expect(links.length).toBe(Math.min(4, path.steps.length));
      links.forEach((link, i) =>
        expect(checkArticle(link.getAttribute("href"), path.slug)).toBe(i + 1)
      );
    }
  });

  it("opens both editorial entries in their chapter context and returns to that contents row", async () => {
    for (const path of READING_PATHS) {
      const guide = READING_GUIDES[path.slug]!;
      const page = render(await ReadingPathPage({ params: Promise.resolve({ slug: path.slug }) }));
      const choices = within(page.getByRole("navigation", { name: "按问题选章" })).getAllByRole(
        "link"
      );
      expect(choices.length).toBe(2);
      expect(guide.entries[0].chapter).not.toBe(guide.entries[1].chapter);
      for (const [i, link] of choices.entries()) {
        const choice = guide.entries[i]!;
        expect(link.textContent).toContain(choice.question);
        const href = link.getAttribute("href");
        const step = checkArticle(href, path.slug);
        expect(path.steps[step - 1]!.href).toBe(choice.chapter);
        expect(step).toBeGreaterThan(1);
        const url = new URL(href!, "https://example.org");
        nav.pathname = url.pathname;
        nav.params = url.searchParams;
        const bar = render(<ReadingPathBar />);
        const directory = within(bar.container).getByRole("link", { name: /目录，第/ });
        expect(directory.getAttribute("href")).toBe(`/read/${path.slug}#chapter-${step}`);
        const row = page.container.querySelector(`#chapter-${step} a`);
        expect(row?.getAttribute("href")).toBe(href);
        bar.unmount();
      }
      page.unmount();
    }
  });

  it("takes the final chapter to a real next route and explains the connection", async () => {
    expect(Object.keys(READING_GUIDES).sort()).toEqual(READING_PATHS.map((p) => p.slug).sort());
    for (const path of READING_PATHS) {
      const guide = READING_GUIDES[path.slug]!;
      nav.pathname = encodeURI(path.steps.at(-1)!.href);
      nav.params = new URLSearchParams({ path: path.slug, step: String(path.steps.length) });
      const bar = render(<ReadingPathBar />);
      expect(bar.getByRole("link", { name: /最后一章.*接着读/ }).getAttribute("href")).toBe(
        `/read/${path.slug}#continue-reading`
      );
      bar.unmount();
      const page = render(await ReadingPathPage({ params: Promise.resolve({ slug: path.slug }) }));
      const section = page.getByRole("region", { name: "接下来读什么？" });
      expect(section.id).toBe("continue-reading");
      expect(section.textContent).toContain(guide.continuation.reason);
      expect(guide.continuation.route).not.toBe(path.slug);
      const href = within(section)
        .getByRole("link", { name: /第 \d+ 章/ })
        .getAttribute("href");
      checkArticle(href, guide.continuation.route);
      expect(decodeURI(new URL(href!, "https://example.org").pathname)).toBe(
        guide.continuation.chapter
      );
      page.unmount();
    }
  });
});
