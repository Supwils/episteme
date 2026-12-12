// @vitest-environment happy-dom
import React from "react";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AtlasGrid } from "../chrome/AtlasGrid";
import { AtlasMenu } from "../chrome/AtlasMenu";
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
    function DelayedGrid(props: React.ComponentProps<typeof AtlasGrid>) {
      const [ready, setReady] = React.useState(!gridLoad.pending);
      React.useEffect(() => {
        void gridLoad.pending?.then(() => setReady(true));
      }, []);
      return ready ? <AtlasGrid {...props} /> : null;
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

  it("opens from a cluster button and returns focus to it on Escape", async () => {
    render(<AtlasMenu triggers="clusters" />);
    const trigger = screen.getByRole("button", { name: "历史与文明" });
    trigger.focus();
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    expect(trigger.getAttribute("aria-expanded")).toBe("true");
    await screen.findByRole("link", { name: /人类历史/ });
    await act(async () => {
      fireEvent.keyDown(document, { key: "Escape" });
    });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(trigger);
  });

  it("focuses the requested column even when the grid mounts after 35 frames", async () => {
    const grid = delayGrid();
    render(<AtlasMenu triggers="clusters" />);
    const trigger = screen.getByRole("button", { name: "历史与文明" });
    trigger.focus();
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    grid.frames(35);
    expect(screen.queryByRole("link", { name: /人类历史/ })).toBeNull();
    await grid.release();
    const history = await screen.findByRole("link", { name: /人类历史/ });
    await waitFor(() => expect(document.activeElement).toBe(history));
  });

  it("dismisses a trigger-opened atlas when keyboard focus leaves the header", () => {
    render(
      <>
        <AtlasMenu triggers="clusters" />
        <button>正文</button>
      </>
    );
    const trigger = screen.getByRole("button", { name: "宇宙与自然" });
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
    render(<AtlasMenu triggers="clusters" />);
    const trigger = screen.getByRole("button", { name: "宇宙与自然" });
    fireEvent.click(trigger, { detail: 1 });
    act(() => {
      media.dispatchEvent(Object.assign(new Event("change"), { matches: false }));
    });
    expect(trigger.getAttribute("aria-expanded")).toBe("false");
  });

  it.each(["focus change", "Escape", "routing", "pointer switch"])(
    "does not apply an old keyboard focus request after %s",
    async (reason) => {
      const grid = delayGrid();
      const tree = () => (
        <>
          <AtlasMenu triggers="clusters" />
          <button type="button">面板之外</button>
        </>
      );
      const view = render(tree());
      const history = screen.getByRole("button", { name: "历史与文明" });
      const society = screen.getByRole("button", { name: "社会与制度" });
      history.focus();
      fireEvent.keyDown(history, { key: "ArrowDown" });

      let expectedFocus = history;
      if (reason === "focus change") {
        expectedFocus = screen.getByRole("button", { name: "面板之外" });
        act(() => expectedFocus.focus());
      } else if (reason === "pointer switch") {
        fireEvent.pointerEnter(society);
        expect(society.getAttribute("aria-expanded")).toBe("true");
      } else {
        if (reason === "Escape") fireEvent.keyDown(history, { key: "Escape" });
        else {
          pathname = "/daily";
          view.rerender(tree());
        }
        expect(history.getAttribute("aria-expanded")).toBe("false");
        fireEvent.click(society, { detail: 1 });
      }

      await grid.release();
      if (reason === "focus change") {
        expect(history.getAttribute("aria-expanded")).toBe("false");
      } else {
        await screen.findByRole("link", { name: /人类历史/ });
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
