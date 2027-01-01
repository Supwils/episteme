// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { TableOfContents } from "../TableOfContents";
import { lockDocumentScroll } from "../interaction/scroll-lock";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  document.body.style.removeProperty("overflow-y");
  document.documentElement.style.removeProperty("font-size");
});

describe("table of contents reading position", () => {
  it("tracks nearby chapters without measuring the full article on every scroll", async () => {
    document.body.innerHTML = `<main>${Array.from(
      { length: 80 },
      (_, index) => `<h2 id="chapter-${index}">章节 ${index}</h2>`
    ).join("")}</main>`;
    const measure = vi.fn();
    vi.stubGlobal("scrollY", 0);
    document.querySelectorAll("h2").forEach((heading, index) => {
      vi.spyOn(heading, "getBoundingClientRect").mockImplementation(() => {
        measure();
        return new DOMRect(0, 100 + index * 200 - window.scrollY, 360, 40);
      });
    });
    render(<TableOfContents />);
    const third = await screen.findByRole("link", { name: "章节 2" });
    measure.mockClear();
    vi.stubGlobal("scrollY", 420);
    fireEvent.scroll(window);
    await waitFor(() => expect(third.getAttribute("aria-current")).toBe("location"));
    expect(measure.mock.calls.length).toBeLessThan(10);
  });

  it("marks the last short section current at the bottom of the reading surface", async () => {
    document.body.innerHTML = `<main data-reading-scroll-container>
      <h2 id="early">开篇</h2><h2 id="last">结语</h2>
    </main>`;
    const surface = document.querySelector("main")!;
    Object.defineProperty(surface, "clientHeight", { value: 500 });
    Object.defineProperty(surface, "scrollHeight", { value: 1000 });
    surface.scrollTop = 500;
    vi.spyOn(document.getElementById("last")!, "getBoundingClientRect").mockReturnValue(
      new DOMRect(0, 400, 320, 40)
    );
    render(<TableOfContents />);
    const last = await screen.findByRole("link", { name: "结语" });
    expect(last.getAttribute("aria-current")).toBe("location");
  });

  it.each([
    { surface: "the document", embedded: false, rootFontSize: 16 },
    { surface: "a dedicated reading container", embedded: true, rootFontSize: 32 },
  ])(
    "tracks the active heading on $surface without intersection events",
    async ({ embedded, rootFontSize }) => {
      vi.stubGlobal(
        "IntersectionObserver",
        class {
          observe() {}
          disconnect() {}
        }
      );
      vi.stubGlobal("innerWidth", 1280);
      vi.stubGlobal("innerHeight", 800);
      document.documentElement.style.fontSize = `${rootFontSize}px`;
      document.body.innerHTML = `
      <main ${embedded ? "data-reading-scroll-container" : ""}>
        <h2 id="reading-first">第一章</h2>
        <h3 id="reading-next">第二章</h3>
      </main>
    `;
      const container = document.querySelector("main")!;
      const containerTop = embedded ? 160 : 0;
      vi.spyOn(container, "getBoundingClientRect").mockReturnValue(
        new DOMRect(0, containerTop, 1280, 800)
      );
      const scrolled = () => (embedded ? container.scrollTop : window.scrollY);
      for (const [id, position] of [
        ["reading-first", 120],
        ["reading-next", 450],
      ] as const) {
        vi.spyOn(document.getElementById(id)!, "getBoundingClientRect").mockImplementation(
          () => new DOMRect(0, containerTop + position - scrolled(), 640, 40)
        );
      }
      if (embedded) container.scrollTop = 120;
      else vi.stubGlobal("scrollY", 120);

      render(<TableOfContents />);
      const nav = screen.getByRole("navigation", { name: "目录" });
      const first = within(nav).getByRole("link", { name: "第一章" });
      const second = within(nav).getByRole("link", { name: "第二章" });
      expect(first.getAttribute("aria-current")).toBe("location");

      const nextScroll = 450 - rootFontSize * 6 + 12;
      if (embedded) container.scrollTop = nextScroll;
      else vi.stubGlobal("scrollY", nextScroll);
      fireEvent.scroll(embedded ? container : window);
      await waitFor(() => expect(second.getAttribute("aria-current")).toBe("location"));
      expect(first.getAttribute("aria-current")).toBeNull();
    }
  );
});

let desktop: MediaQueryList;
beforeEach(() => {
  desktop = window.matchMedia("(min-width: 64rem)");
  Object.defineProperty(desktop, "matches", { configurable: true, value: false });
  vi.spyOn(window, "matchMedia").mockReturnValue(desktop);
  document.body.innerHTML = `
    <main>
      <h2 id="one">第一</h2>
      <h3 id="two">第二</h3>
    </main>
  `;
});

describe("mobile table of contents sheet", () => {
  it("offers to reload the current page after a chunk failure", async () => {
    vi.doMock("../TocSheetContents", () => {
      throw new Error("Chunk failed to load");
    });
    try {
      const reload = vi.spyOn(window.location, "reload").mockImplementation(() => {});
      render(<TableOfContents />);
      const trigger = await screen.findByRole("button", { name: "目录" });
      trigger.focus();
      fireEvent.click(trigger);
      const recovery = await screen.findByRole("button", { name: /重新载入本页/ });
      expect(document.activeElement).toBe(recovery);
      expect(document.body.style.overflowY).toBe("");
      expect(reload).not.toHaveBeenCalled();
      fireEvent.click(recovery);
      expect(reload).toHaveBeenCalledOnce();
    } finally {
      vi.doUnmock("../TocSheetContents");
    }
  });

  it("leaves focus and the scroll lock with a modal opened while the sheet was loading", async () => {
    render(<TableOfContents />);
    const trigger = await screen.findByRole("button", { name: "目录" });
    const other = document.createElement("dialog");
    const field = document.createElement("input");
    other.append(field);
    document.body.append(other);
    document.body.style.overflowY = "scroll";
    fireEvent.click(trigger);
    other.showModal();
    const unlock = lockDocumentScroll(document);
    field.focus();
    try {
      await act(async () => vi.dynamicImportSettled());
      expect(document.getElementById("mobile-toc-sheet")).toBeNull();
      expect(trigger.hasAttribute("inert")).toBe(false);
      expect(document.activeElement).toBe(field);
      expect(document.body.style.overflowY).toBe("hidden");
    } finally {
      other.close();
      other.remove();
      unlock();
    }
    expect(document.body.style.overflowY).toBe("scroll");
    fireEvent.click(trigger);
    const sheet = await screen.findByRole("dialog", { name: "目录" });
    fireEvent.click(within(sheet).getByRole("button", { name: "关闭目录" }));
    expect(document.activeElement).toBe(trigger);
    expect(document.body.style.overflowY).toBe("scroll");
  });

  it("keeps the trigger usable until the native modal is ready and restores focus on cancel", async () => {
    render(<TableOfContents />);
    const trigger = await screen.findByRole("button", { name: "目录" });
    trigger.focus();
    fireEvent.click(trigger);
    expect(trigger.hasAttribute("inert")).toBe(false);
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(trigger);
    expect(document.body.style.overflowY).toBe("");

    const dialog = await screen.findByRole("dialog", { name: "目录" });
    expect(dialog).toBeInstanceOf(HTMLDialogElement);
    expect((dialog as HTMLDialogElement).open).toBe(true);
    expect(document.body.style.overflowY).toBe("hidden");
    expect(trigger.hasAttribute("inert")).toBe(true);

    const close = within(dialog).getByRole("button", { name: "关闭目录" });
    expect(document.activeElement).toBe(close);

    fireEvent(dialog, new Event("cancel", { cancelable: true }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(document.activeElement).toBe(trigger);
    expect(document.body.style.overflowY).toBe("");
  });

  it("filters article headings and returns from a filtered result to the matching paragraph", async () => {
    document.body.innerHTML = `<main>
      <article class="article-reading-surface">
        ${Array.from({ length: 11 }, (_, i) => `<h2 id="topic-${i}">章节 ${i}</h2>`).join("")}
        <h3 id="formula#1">ＡＢＣ 公式</h3>
      </article>
      <aside><h2 id="more">相关文章</h2></aside>
    </main>`;
    render(<TableOfContents />);
    fireEvent.click(await screen.findByRole("button", { name: "目录" }));
    const sheet = within(await screen.findByRole("dialog"));
    expect(sheet.queryByRole("link", { name: "相关文章" })).toBeNull();
    const field = sheet.getByRole("searchbox", { name: "查找章节标题" });
    fireEvent.change(field, { target: { value: "没有此标题" } });
    expect(sheet.getByRole("status").textContent).toContain("0 个标题");
    fireEvent.click(sheet.getByRole("button", { name: /清除搜索/ }));
    expect(document.activeElement).toBe(field);
    expect(sheet.getAllByRole("link")).toHaveLength(12);
    fireEvent.change(field, { target: { value: "abc" } });
    const result = sheet.getByRole("link", { name: "ＡＢＣ 公式" });
    expect(result.getAttribute("href")).toBe("#formula%231");
    fireEvent.click(result);
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.activeElement?.id).toBe("formula#1");
  });

  it("releases its scroll lock at the desktop breakpoint", async () => {
    document.body.style.overflowY = "scroll";
    render(<TableOfContents />);
    const trigger = await screen.findByRole("button", { name: "目录" });
    trigger.focus();
    fireEvent.click(trigger);
    await screen.findByRole("dialog");
    expect(document.documentElement.style.overflowY).toBe("hidden");
    const focusTrigger = vi.spyOn(trigger, "focus");
    Object.defineProperty(desktop, "matches", { configurable: true, value: true });
    act(() => desktop.dispatchEvent(new Event("change")));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(focusTrigger).not.toHaveBeenCalled();
    expect(document.body.style.overflowY).toBe("scroll");
    expect(document.documentElement.style.overflowY).toBe("");
  });

  it.each([
    { surface: "the document", embedded: false, rootFontSize: 16 },
    { surface: "the document", embedded: false, rootFontSize: 32 },
    { surface: "a dedicated reading container", embedded: true, rootFontSize: 16 },
    { surface: "a dedicated reading container", embedded: true, rootFontSize: 32 },
  ])(
    "closes before jumping on $surface at root size $rootFontSize px",
    async ({ embedded, rootFontSize }) => {
      window.history.replaceState(null, "", window.location.pathname);
      document.documentElement.style.fontSize = `${rootFontSize}px`;
      const readingContainer = document.querySelector("main")!;
      const viewportOffset = embedded ? 160 : 0;
      if (embedded) {
        readingContainer.setAttribute("data-reading-scroll-container", "");
        readingContainer.style.overflowY = "auto";
        readingContainer.scrollTop = 50;
        vi.spyOn(readingContainer, "getBoundingClientRect").mockReturnValue(
          new DOMRect(0, viewportOffset, 1280, 800)
        );
      } else {
        vi.stubGlobal("scrollY", 50);
      }
      const heading = document.getElementById("two")!;
      vi.spyOn(heading, "getBoundingClientRect").mockReturnValue(
        new DOMRect(0, viewportOffset + 640, 640, 40)
      );
      render(<TableOfContents />);
      fireEvent.click(await screen.findByRole("button", { name: "目录" }));
      const dialog = (await screen.findByRole("dialog")) as HTMLDialogElement;
      expect(document.body.style.overflowY).toBe("hidden");
      if (embedded) expect(readingContainer.style.overflowY).toBe("hidden");
      const scrollTo = vi.spyOn(embedded ? readingContainer : window, "scrollTo");
      const originalFocus = heading.focus.bind(heading);
      vi.spyOn(heading, "focus").mockImplementation((options) => {
        expect(dialog.open).toBe(false);
        expect(document.body.style.overflowY).toBe("");
        expect(readingContainer.style.overflowY).toBe(embedded ? "auto" : "");
        originalFocus(options);
      });

      fireEvent.click(within(dialog).getByRole("link", { name: "第二" }));
      expect(screen.queryByRole("dialog")).toBeNull();
      expect(document.activeElement).toBe(heading);
      expect(document.activeElement?.getAttribute("tabindex")).toBe("-1");
      expect(window.location.hash).toBe("#two");
      expect(scrollTo).toHaveBeenCalledWith({ top: 690 - rootFontSize * 6, behavior: "instant" });
    }
  );

  it("closes on backdrop clicks but keeps the panel open for its own clicks", async () => {
    render(<TableOfContents />);
    fireEvent.click(await screen.findByRole("button", { name: "目录" }));
    const dialog = await screen.findByRole("dialog");
    fireEvent.click(within(dialog).getByText("目录"));
    expect(screen.getByRole("dialog")).toBe(dialog);
    fireEvent.click(dialog);
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("keeps the directory open when a different dialog cancels", async () => {
    render(<TableOfContents />);
    fireEvent.click(await screen.findByRole("button", { name: "目录" }));
    const directory = (await screen.findByRole("dialog")) as HTMLDialogElement;
    const nested = document.createElement("dialog");
    directory.append(nested);
    nested.showModal();
    fireEvent(nested, new Event("cancel", { cancelable: true }));
    nested.close();
    nested.remove();
    expect(directory.open).toBe(true);
    expect(document.body.style.overflowY).toBe("hidden");
  });
});

describe("table of contents labels", () => {
  it("prefers the heading's plain data-toc-label over its rendered math text", async () => {
    document.body.innerHTML = `
      <main>
        <h2 id="zeta" data-toc-label="ζ 函数"><span>ζ\\zetaζ</span> 函数<a data-heading-anchor>#</a></h2>
      </main>
    `;
    render(<TableOfContents />);
    fireEvent.click(await screen.findByRole("button", { name: "目录" }));
    const dialog = await screen.findByRole("dialog");
    expect(within(dialog).getByRole("link", { name: "ζ 函数" })).toBeTruthy();
  });
});
