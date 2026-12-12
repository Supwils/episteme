// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ReadingModeControls } from "../ReadingModeControls";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  window.localStorage.clear();
  delete document.documentElement.dataset.readingMode;
});

describe("focus reading mode scroll surfaces", () => {
  it.each([
    { surface: "document", insideContainer: false, nextParagraphTop: 390 },
    { surface: "physics container", insideContainer: true, nextParagraphTop: 450 },
  ])(
    "follows the $surface and releases the current paragraph on exit",
    async ({ insideContainer, nextParagraphTop }) => {
      vi.stubGlobal("innerHeight", 1000);
      render(
        <>
          <div className="md-prose" data-testid="unrelated-prose" />
          <section
            data-testid="reading-host"
            data-reading-scroll-container={insideContainer ? "" : undefined}
          >
            <article className="article-reading-surface">
              <ReadingModeControls />
              <div className="md-prose" data-testid="article-prose">
                <p className="md-p">第一段</p>
              </div>
              <div className="md-prose" data-testid="second-section">
                <p className="md-p">第二段</p>
              </div>
            </article>
          </section>
        </>
      );

      const host = screen.getByTestId("reading-host");
      const prose = screen.getByTestId("article-prose");
      const first = screen.getByText("第一段");
      const second = screen.getByText("第二段");
      Object.defineProperty(host, "clientHeight", { value: 400 });
      vi.spyOn(host, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 300, 360, 400));
      vi.spyOn(first, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 350, 360, 50));
      const secondRect = vi
        .spyOn(second, "getBoundingClientRect")
        .mockReturnValue(new DOMRect(0, 500, 360, 50));

      const target = insideContainer ? host : window;
      const removeListener = vi.spyOn(target, "removeEventListener");
      fireEvent.click(screen.getByRole("button", { name: "专注阅读模式" }));
      expect(prose.hasAttribute("data-focus-active")).toBe(true);
      expect(screen.getByTestId("unrelated-prose").hasAttribute("data-focus-active")).toBe(false);
      expect(first.hasAttribute("data-reading")).toBe(true);

      secondRect.mockReturnValue(new DOMRect(0, nextParagraphTop, 360, 50));
      fireEvent.scroll(target);
      await waitFor(() => expect(second.hasAttribute("data-reading")).toBe(true));
      expect(first.hasAttribute("data-reading")).toBe(false);
      const secondSection = screen.getByTestId("second-section");
      expect(secondSection.hasAttribute("data-focus-active")).toBe(true);

      fireEvent.click(screen.getByRole("button", { name: "标准阅读模式" }));
      expect(removeListener).toHaveBeenCalledWith("scroll", expect.any(Function));
      expect(prose.hasAttribute("data-focus-active")).toBe(false);
      expect(secondSection.hasAttribute("data-focus-active")).toBe(false);
      expect(second.hasAttribute("data-reading")).toBe(false);
    }
  );
});

describe("reading mode storage boundary", () => {
  it("restores a supported saved mode", () => {
    window.localStorage.setItem("episteme-reading-mode", "focus");
    render(<ReadingModeControls />);
    expect(screen.getByRole("button", { name: "专注阅读模式" }).getAttribute("aria-pressed")).toBe(
      "true"
    );
    expect(document.documentElement.dataset.readingMode).toBe("focus");
  });

  it("ignores unsupported stored modes", () => {
    window.localStorage.setItem("episteme-reading-mode", "unknown");
    render(<ReadingModeControls />);
    expect(document.documentElement.dataset.readingMode).toBe("standard");
  });

  it("keeps the standard mode when reading storage throws", () => {
    vi.spyOn(window.localStorage, "getItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    expect(() => render(<ReadingModeControls />)).not.toThrow();
    expect(document.documentElement.dataset.readingMode).toBe("standard");
  });

  it("preserves a mode already applied to the document when storage becomes unreadable", () => {
    const first = render(<ReadingModeControls />);
    fireEvent.click(screen.getByRole("button", { name: "宽松阅读模式" }));
    first.unmount();
    vi.spyOn(window.localStorage, "getItem").mockImplementation(() => {
      throw new Error("blocked");
    });

    render(<ReadingModeControls />);
    expect(document.documentElement.dataset.readingMode).toBe("spacious");
    expect(screen.getByRole("button", { name: "宽松阅读模式" }).getAttribute("aria-pressed")).toBe(
      "true"
    );
  });

  it("remains usable even when accessing localStorage itself throws", () => {
    vi.spyOn(window, "localStorage", "get").mockImplementation(() => {
      throw new Error("disabled");
    });
    const view = render(<ReadingModeControls />);
    fireEvent.click(screen.getByRole("button", { name: "专注阅读模式" }));
    view.unmount();
    render(<ReadingModeControls />);

    expect(document.documentElement.dataset.readingMode).toBe("focus");
    expect(screen.getByRole("button", { name: "专注阅读模式" }).getAttribute("aria-pressed")).toBe(
      "true"
    );
  });

  it("updates the current mode when persisting it fails", () => {
    vi.spyOn(window.localStorage, "setItem").mockImplementation(() => {
      throw new Error("quota exceeded");
    });
    render(<ReadingModeControls />);
    const onError = vi.fn((event: ErrorEvent) => event.preventDefault());
    window.addEventListener("error", onError);
    try {
      fireEvent.click(screen.getByRole("button", { name: "宽松阅读模式" }));
      expect(onError).not.toHaveBeenCalled();
    } finally {
      window.removeEventListener("error", onError);
    }
    expect(document.documentElement.dataset.readingMode).toBe("spacious");
    expect(screen.getByRole("button", { name: "宽松阅读模式" }).getAttribute("aria-pressed")).toBe(
      "true"
    );
  });

  it("prefers an unsaved selection over an old saved mode when the controls remount", () => {
    window.localStorage.setItem("episteme-reading-mode", "focus");
    const write = vi.spyOn(window.localStorage, "setItem").mockImplementation(() => {
      throw new Error("quota exceeded");
    });
    const first = render(<ReadingModeControls />);
    fireEvent.click(screen.getByRole("button", { name: "宽松阅读模式" }));
    first.unmount();
    const second = render(<ReadingModeControls />);

    expect(window.localStorage.getItem("episteme-reading-mode")).toBe("focus");
    expect(document.documentElement.dataset.readingMode).toBe("spacious");
    expect(screen.getByRole("button", { name: "宽松阅读模式" }).getAttribute("aria-pressed")).toBe(
      "true"
    );

    write.mockRestore();
    fireEvent.click(screen.getByRole("button", { name: "标准阅读模式" }));
    second.unmount();
    render(<ReadingModeControls />);
    expect(window.localStorage.getItem("episteme-reading-mode")).toBe("standard");
    expect(document.documentElement.dataset.readingMode).toBe("standard");
  });
});
