// @vitest-environment happy-dom
import React, { useLayoutEffect } from "react";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AtlasGrid } from "../chrome/AtlasGrid";
import { HeaderMenu } from "../chrome/HeaderMenu";
import { HeaderPanels } from "../chrome/HeaderPanels";
import { ATLAS, ATLAS_LINES } from "@/lib/atlas";
import { DOMAINS } from "@/lib/data";
import { getDomainStats } from "@/lib/site-stats";

vi.mock("next/link", () => ({
  default: ({ children, href, prefetch: _prefetch, ...props }: any) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

let pathname = "/law/foundations";
vi.mock("next/navigation", () => ({ usePathname: () => pathname }));

const gridLoad = vi.hoisted(() => ({ pending: null as Promise<void> | null }));
vi.mock("next/dynamic", () => ({
  default: () =>
    function DelayedPanels(props: React.ComponentProps<typeof HeaderPanels>) {
      const [ready, setReady] = React.useState(!gridLoad.pending);
      React.useEffect(() => {
        void gridLoad.pending?.then(() => setReady(true));
      }, []);
      return ready ? <HeaderPanels {...props} /> : null;
    },
}));

afterEach(() => {
  cleanup();
  pathname = "/law/foundations";
  gridLoad.pending = null;
  vi.unstubAllGlobals();
});

const cell = (col: number, row: number) =>
  document.querySelector<HTMLElement>(`[data-col="${col}"][data-row="${row}"]`)!;

function delayGrid() {
  let release!: () => void;
  gridLoad.pending = new Promise<void>((resolve) => {
    release = resolve;
  });
  const frames: FrameRequestCallback[] = [];
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => frames.push(callback));
  return {
    release: () => act(async () => release()),
    frames: (count: number) => {
      for (let frame = 0; frame < count; frame++) {
        frames.splice(0).forEach((callback) => callback(frame * 16));
      }
    },
  };
}

describe("atlas data", () => {
  it("lists every domain once, in its cluster, with a short line and a count", () => {
    const ids = ATLAS.flatMap((cluster) => cluster.domains.map((d) => d.id));
    expect([...ids].sort()).toEqual(DOMAINS.map((d) => d.id).sort());
    for (const cluster of ATLAS) {
      for (const domain of cluster.domains) {
        expect(domain.articles, domain.id).toBeGreaterThan(0);
        expect([...ATLAS_LINES[domain.id]].length, domain.id).toBeLessThanOrEqual(16);
      }
    }
  });
});

describe("atlas counts", () => {
  // lib/atlas reads the 464-byte upstream file so the menu chunk does not carry
  // the whole statistics file; the number printed must stay the site's own.
  it("prints the article count the rest of the site prints for each domain", () => {
    for (const domain of ATLAS.flatMap((cluster) => cluster.domains)) {
      expect(domain.articles, domain.id).toBe(getDomainStats(domain.id).articles);
    }
  });
});

describe("atlas panel keyboard", () => {
  it("moves across columns and wraps within a column", () => {
    render(<AtlasGrid variant="panel" />);
    cell(0, 0).focus();
    fireEvent.keyDown(cell(0, 0), { key: "ArrowRight" });
    expect(document.activeElement).toBe(cell(1, 0));
    fireEvent.keyDown(cell(1, 0), { key: "ArrowUp" });
    const lastRow = ATLAS[1]!.domains.length - 1;
    expect(document.activeElement).toBe(cell(1, lastRow));
    // Moving right from a row the next column lacks clamps to its last row.
    fireEvent.keyDown(cell(1, lastRow), { key: "ArrowRight" });
    expect(document.activeElement).toBe(cell(2, ATLAS[2]!.domains.length - 1));
    fireEvent.keyDown(document.activeElement!, { key: "Home" });
    expect(document.activeElement).toBe(cell(2, 0));
    fireEvent.keyDown(cell(2, 0), { key: "ArrowLeft" });
    fireEvent.keyDown(cell(1, 0), { key: "ArrowLeft" });
    fireEvent.keyDown(cell(0, 0), { key: "ArrowLeft" });
    expect(document.activeElement).toBe(cell(ATLAS.length - 1, 0));
  });

  it.each([
    ["/law/foundations", "location"],
    ["/law", "page"],
  ] as const)("marks %s as the current %s", (route, current) => {
    pathname = route;
    render(<AtlasGrid variant="panel" />);
    expect(screen.getByRole("link", { current }).getAttribute("href")).toBe("/law");
  });

  it("locks page scroll and closes when the dimmed backdrop is pressed", async () => {
    render(<HeaderMenu menus={["subjects", "read", "explore"]} />);
    const trigger = screen.getByRole("button", { name: "学科" });
    fireEvent.click(trigger, { detail: 1 });
    await screen.findByRole("link", { name: "物理学" });
    expect(document.documentElement.style.overflowY).toBe("hidden");

    const scrim = document.querySelector(".header-scrim");
    expect(scrim).toBeTruthy();
    fireEvent.pointerDown(scrim!);
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(document.documentElement.style.overflowY).toBe("");
  });

  it("opens from a header button and returns focus to it on Escape", async () => {
    render(<HeaderMenu menus={["subjects", "read", "explore"]} />);
    const trigger = screen.getByRole("button", { name: "学科" });
    trigger.focus();
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    await screen.findByRole("link", { name: "物理学" });
    await act(async () => {
      fireEvent.keyDown(document, { key: "Escape" });
    });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(trigger);
  });

  it("focuses the first subject even when the panel mounts after 35 frames", async () => {
    const grid = delayGrid();
    render(<HeaderMenu menus={["subjects", "read", "explore"]} />);
    const trigger = screen.getByRole("button", { name: "学科" });
    trigger.focus();
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    grid.frames(35);
    expect(screen.queryByRole("link", { name: "物理学" })).toBeNull();
    await grid.release();
    const first = await screen.findByRole("link", { name: "物理学" });
    await waitFor(() => expect(document.activeElement).toBe(first));
  });

  it("dismisses a trigger-opened panel when keyboard focus leaves the header", () => {
    render(
      <>
        <HeaderMenu menus={["subjects", "read", "explore"]} />
        <button>正文</button>
      </>
    );
    const trigger = screen.getByRole("button", { name: "学科" });
    trigger.focus();
    fireEvent.click(trigger, { detail: 1 });
    const outside = screen.getByRole("button", { name: "正文" });
    act(() => outside.focus());
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(outside);
  });

  it("closes the desktop panel when the mobile navigation takes over", () => {
    const media = new EventTarget();
    vi.stubGlobal("matchMedia", () => media);
    render(<HeaderMenu menus={["subjects", "read", "explore"]} />);
    const trigger = screen.getByRole("button", { name: "学科" });
    fireEvent.click(trigger, { detail: 1 });
    act(() => {
      media.dispatchEvent(Object.assign(new Event("change"), { matches: false }));
    });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
  });

  it("keeps a sheet the reader opened before the header's effects first ran", () => {
    // Layout effects run ahead of the header's own effects, as an early key press can.
    function PressEarly() {
      useLayoutEffect(() => {
        fireEvent.keyDown(screen.getByRole("button", { name: "学科" }), { key: "ArrowDown" });
      }, []);
      return null;
    }
    render(
      <>
        <HeaderMenu menus={["subjects", "read", "explore"]} />
        <PressEarly />
      </>
    );
    expect(screen.getByRole("button", { name: "学科" }).getAttribute("aria-expanded")).toBe("true");
  });

  it.each(["focus change", "Escape", "routing", "pointer switch"])(
    "does not apply an old keyboard focus request after %s",
    async (reason) => {
      const grid = delayGrid();
      const tree = () => (
        <>
          <HeaderMenu menus={["subjects", "read", "explore"]} />
          <button type="button">面板之外</button>
        </>
      );
      const view = render(tree());
      const subjects = screen.getByRole("button", { name: "学科" });
      const reading = screen.getByRole("button", { name: "阅读" });
      subjects.focus();
      fireEvent.keyDown(subjects, { key: "ArrowDown" });

      let expectedFocus = subjects;
      if (reason === "focus change") {
        expectedFocus = screen.getByRole("button", { name: "面板之外" });
        act(() => expectedFocus.focus());
      } else if (reason === "pointer switch") {
        fireEvent.pointerEnter(reading);
        expect(reading.getAttribute("aria-expanded")).toBe("true");
      } else {
        if (reason === "Escape") fireEvent.keyDown(subjects, { key: "Escape" });
        else {
          pathname = "/daily";
          view.rerender(tree());
        }
        expect(subjects.getAttribute("aria-expanded")).toBe("false");
        fireEvent.click(reading, { detail: 1 });
      }

      await grid.release();
      if (reason === "focus change") {
        expect(subjects.getAttribute("aria-expanded")).toBe("false");
      } else {
        await screen.findByRole("link", { name: /阅读路线/ });
      }
      grid.frames(1);
      expect(document.activeElement).toBe(expectedFocus);
    }
  );
});

describe("atlas sheet", () => {
  it("opens the reader's own cluster and folds the rest", () => {
    render(<AtlasGrid variant="sheet" />);
    const society = screen.getByRole("button", { name: /社会与制度/ });
    const cosmos = screen.getByRole("button", { name: /宇宙与自然/ });
    expect(society.getAttribute("aria-expanded")).toBe("true");
    expect(cosmos.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(cosmos);
    expect(cosmos.getAttribute("aria-expanded")).toBe("true");
    expect(society.getAttribute("aria-expanded")).toBe("false");
  });
});
