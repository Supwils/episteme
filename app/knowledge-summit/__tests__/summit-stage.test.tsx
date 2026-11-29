// @vitest-environment happy-dom
import { readFileSync } from "node:fs";
import Link from "next/link";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SUMMIT_GRID, SUMMIT_SPAN } from "@/lib/summit-layout";
import { SummitStage } from "../SummitStage";
import { mountSummitScene } from "../summit-scene";

vi.mock("../summit-scene", () => ({ mountSummitScene: vi.fn() }));

const layout = {
  v: 1,
  revision: "test",
  scale: 1,
  grid: SUMMIT_GRID,
  span: SUMMIT_SPAN,
  nodes: [193, 45, -870, 1, 0, 0],
  height: Array<number>(SUMMIT_GRID ** 2).fill(0),
  beacons: [],
};
const cards = { v: 1, revision: "test", l: ["节点"], u: ["/article"], n: [""], p: [""], d: {} };

function delayedAssets(revision: string | null = "test") {
  const pending: Array<{ signal: AbortSignal; cache: RequestCache; finish: () => void }> = [];
  vi.stubGlobal(
    "fetch",
    (url: string, { signal, cache }: { signal: AbortSignal; cache: RequestCache }) =>
      new Promise<Response>((resolve) => {
        pending.push({
          signal,
          cache,
          // An already fulfilled response body or a dynamic import may outlive cancellation.
          finish: () =>
            resolve(
              Response.json({
                ...(url.includes("layout") ? layout : cards),
                revision: revision ?? undefined,
              })
            ),
        });
      })
  );
  return pending;
}

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

describe("summit scene ownership", () => {
  it("opens the actual layout when the optional card body never settles", async () => {
    vi.useFakeTimers();
    const actualLayout = JSON.parse(readFileSync("public/summit-layout.json", "utf8"));
    const actualCards = JSON.parse(readFileSync("public/summit-cards.json", "utf8"));
    const layoutBody = vi.fn(async () => actualLayout);
    let finishCards: (cards: unknown) => void = () => {};
    const cardBody = vi.fn(() => new Promise((resolve) => (finishCards = resolve)));
    const signals = new Map<string, AbortSignal>();
    vi.stubGlobal("fetch", (resource: string, { signal }: { signal: AbortSignal }) => {
      signals.set(resource, signal);
      return Promise.resolve({
        ok: true,
        json: resource === "/summit-layout.json" ? layoutBody : cardBody,
      });
    });
    vi.mocked(mountSummitScene).mockReturnValue({
      setLens: vi.fn(),
      setSelected: vi.fn(),
      dispose: vi.fn(),
    });
    const { container } = render(
      <SummitStage revision={actualLayout.revision}>平面目录</SummitStage>
    );
    const start = screen.queryByRole("button", { name: "看立体" });
    if (start) fireEvent.click(start);

    await act(() => vi.advanceTimersByTimeAsync(4_999));
    expect(cardBody).toHaveBeenCalledOnce();
    expect(layoutBody).toHaveBeenCalledOnce();
    expect(mountSummitScene).not.toHaveBeenCalled();
    await act(() => vi.advanceTimersByTimeAsync(1));
    expect(container.querySelector(".summit-stage")?.getAttribute("data-mode")).toBe("solid");
    expect(screen.getByRole("status").textContent).toContain("节点说明暂不可用");
    expect(signals.get("/summit-cards.json")?.aborted).toBe(true);
    expect(signals.get("/summit-layout.json")?.aborted).toBe(false);

    await act(async () => finishCards(actualCards));
    expect(mountSummitScene).toHaveBeenCalledOnce();
    expect(vi.mocked(mountSummitScene).mock.calls[0]![3](0)).toBe("");
  });

  it("times out a stalled required layout body and safely retries the actual layout", async () => {
    vi.useFakeTimers();
    const actualLayout = JSON.parse(readFileSync("public/summit-layout.json", "utf8"));
    const actualCards = JSON.parse(readFileSync("public/summit-cards.json", "utf8"));
    const layoutSignals: AbortSignal[] = [];
    let finishFirstLayout: (value: unknown) => void = () => {};
    vi.stubGlobal("fetch", (resource: string, { signal }: { signal: AbortSignal }) => {
      if (resource !== "/summit-layout.json") return Promise.resolve(Response.json(actualCards));
      layoutSignals.push(signal);
      if (layoutSignals.length > 1) return Promise.resolve(Response.json(actualLayout));
      return Promise.resolve({
        ok: true,
        json: () => new Promise((resolve) => (finishFirstLayout = resolve)),
      });
    });
    vi.mocked(mountSummitScene).mockReturnValue({
      setLens: vi.fn(),
      setSelected: vi.fn(),
      dispose: vi.fn(),
    });
    const { container } = render(
      <SummitStage revision={actualLayout.revision}>平面目录</SummitStage>
    );
    const start = screen.queryByRole("button", { name: "看立体" });
    if (start) fireEvent.click(start);

    await act(() => vi.advanceTimersByTimeAsync(29_999));
    expect(screen.getByRole("button", { name: "取消载入立体图" })).toBeTruthy();
    expect(layoutSignals[0]?.aborted).toBe(false);
    await act(() => vi.advanceTimersByTimeAsync(1));
    expect(screen.getByRole("status").textContent).toContain("立体图没有载入");
    expect(screen.getByText("平面目录")).toBeTruthy();
    expect(layoutSignals[0]?.aborted).toBe(true);

    fireEvent.click(screen.getByRole("button", { name: "看立体" }));
    await act(() => vi.advanceTimersByTimeAsync(0));
    expect(container.querySelector(".summit-stage")?.getAttribute("data-mode")).toBe("solid");
    expect(layoutSignals[1]?.aborted).toBe(false);
    expect(vi.mocked(mountSummitScene).mock.calls[0]![3](0)).toBe(actualCards.l[0]);

    await act(async () => finishFirstLayout(actualLayout));
    expect(mountSummitScene).toHaveBeenCalledOnce();
  });

  it("ignores a late first attempt after switching to the plan and reopening the scene", async () => {
    const requests = delayedAssets();
    const scene = { setLens: vi.fn(), setSelected: vi.fn(), dispose: vi.fn() };
    vi.mocked(mountSummitScene).mockReturnValue(scene);
    const view = render(<SummitStage revision="test">平面目录</SummitStage>);
    if (requests.length === 0) fireEvent.click(screen.getByRole("button", { name: "看立体" }));
    expect(requests).toHaveLength(2);
    fireEvent.click(screen.getByRole("button", { name: "取消载入立体图" }));
    expect(requests.every((request) => request.signal.aborted)).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "看立体" }));
    expect(requests).toHaveLength(4);
    await act(async () => requests.slice(2).forEach((request) => request.finish()));
    await waitFor(() => expect(mountSummitScene).toHaveBeenCalledTimes(1));
    await act(async () => requests.slice(0, 2).forEach((request) => request.finish()));
    expect(mountSummitScene).toHaveBeenCalledTimes(1);
    expect(scene.dispose).not.toHaveBeenCalled();
    view.unmount();
    expect(scene.dispose).toHaveBeenCalledTimes(1);
  });

  it("keeps the plan available until a 3D scene is ready", async () => {
    const requests = delayedAssets();
    const scene = { setLens: vi.fn(), setSelected: vi.fn(), dispose: vi.fn() };
    vi.mocked(mountSummitScene).mockReturnValue(scene);
    render(
      <SummitStage revision="test">
        <Link href="/knowledge-summit/universe-physics">物理学</Link>
      </SummitStage>
    );
    if (requests.length === 0) fireEvent.click(screen.getByRole("button", { name: "看立体" }));
    const plan = screen.getByRole("link", { name: "物理学" });
    const stage = plan.closest(".summit-stage");
    const canvas = screen.getByRole("img");
    expect(stage?.getAttribute("data-mode")).toBe("loading");
    expect(canvas.tabIndex).toBe(-1);
    expect(screen.getByRole("status").textContent).toContain("正在载入立体图");

    await act(async () => requests.forEach((request) => request.finish()));
    await waitFor(() => expect(stage?.getAttribute("data-mode")).toBe("solid"));
    expect(canvas.tabIndex).toBe(0);
    expect(screen.queryByRole("status")).toBeNull();
  });

  it("keeps focus on the canvas while browsing and resumes at the opened node", async () => {
    const nodes = [...layout.nodes, ...layout.nodes, ...layout.nodes, 0, 0, 0, 1, 1, 0];
    const detailCards = {
      ...cards,
      l: ["甲", "乙", "丙", "丁"],
      u: ["", "", "", ""],
      n: ["", "", "", ""],
      p: ["", "", "", ""],
    };
    vi.stubGlobal("fetch", (url: string) =>
      Promise.resolve(Response.json(url.includes("layout") ? { ...layout, nodes } : detailCards))
    );
    const scene = { setLens: vi.fn(), setSelected: vi.fn(), dispose: vi.fn() };
    vi.mocked(mountSummitScene).mockReturnValue(scene);
    render(<SummitStage revision="test">平面目录</SummitStage>);
    const start = screen.queryByRole("button", { name: "看立体" });
    if (start) fireEvent.click(start);
    const level = await screen.findByRole("radio", { name: "按阶段" });
    fireEvent.click(level);
    expect(scene.setLens).toHaveBeenLastCalledWith("level");
    const canvas = screen.getByRole("img");
    canvas.focus();
    fireEvent.keyDown(canvas, { key: "ArrowDown" });
    fireEvent.keyDown(canvas, { key: "ArrowDown" });
    expect(document.activeElement).toBe(canvas);
    expect(screen.getByRole("status").textContent).toBe("乙");
    fireEvent.keyDown(canvas, { key: "Enter" });
    expect(screen.getByRole("dialog", { name: "乙" })).toBeTruthy();
    fireEvent.keyDown(document.activeElement!, { key: "Escape" });
    expect(document.activeElement).toBe(canvas);
    fireEvent.keyDown(canvas, { key: "ArrowDown" });
    expect(screen.getByRole("status").textContent).toBe("丙");
    fireEvent.keyDown(canvas, { key: "ArrowRight" });
    expect(screen.getByRole("status").textContent).toBe("丁");
    fireEvent.click(screen.getByRole("button", { name: "看平面" }));
    expect(screen.queryByRole("radio")).toBeNull();
  });

  it("cancels pending assets on navigation and never mounts the detached canvas", async () => {
    const requests = delayedAssets();
    const view = render(<SummitStage revision="test">平面目录</SummitStage>);
    if (requests.length === 0) fireEvent.click(screen.getByRole("button", { name: "看立体" }));
    expect(requests).toHaveLength(2);
    view.unmount();
    expect(requests.every((request) => request.signal.aborted)).toBe(true);
    await act(async () => requests.forEach((request) => request.finish()));
    expect(mountSummitScene).not.toHaveBeenCalled();
  });

  it("mounts each reopened scene on a fresh canvas", async () => {
    const requests = delayedAssets();
    const firstScene = { setLens: vi.fn(), setSelected: vi.fn(), dispose: vi.fn() };
    const secondScene = { setLens: vi.fn(), setSelected: vi.fn(), dispose: vi.fn() };
    vi.mocked(mountSummitScene).mockReturnValueOnce(firstScene).mockReturnValueOnce(secondScene);
    const view = render(<SummitStage revision="test">平面目录</SummitStage>);
    if (requests.length === 0) fireEvent.click(screen.getByRole("button", { name: "看立体" }));
    await act(async () => requests.slice(0, 2).forEach((request) => request.finish()));
    await waitFor(() => expect(mountSummitScene).toHaveBeenCalledTimes(1));
    const firstCanvas = vi.mocked(mountSummitScene).mock.calls[0]![0];

    fireEvent.click(screen.getByRole("button", { name: "看平面" }));
    expect(firstScene.dispose).toHaveBeenCalledTimes(1);
    expect(firstCanvas.isConnected).toBe(false);
    fireEvent.click(screen.getByRole("button", { name: "看立体" }));
    await act(async () => requests.slice(2).forEach((request) => request.finish()));
    await waitFor(() => expect(mountSummitScene).toHaveBeenCalledTimes(2));
    const secondCanvas = vi.mocked(mountSummitScene).mock.calls[1]![0];
    expect(secondCanvas).not.toBe(firstCanvas);
    expect(secondCanvas.isConnected).toBe(true);
    expect(secondScene.dispose).not.toHaveBeenCalled();
    view.unmount();
    expect(firstScene.dispose).toHaveBeenCalledTimes(1);
    expect(secondScene.dispose).toHaveBeenCalledTimes(1);
  });

  it.each(["previous", null])(
    "rejects two matching assets from an older page (%s)",
    async (oldRevision) => {
      const requests = delayedAssets(oldRevision);
      render(<SummitStage revision="test">平面目录</SummitStage>);
      if (requests.length === 0) fireEvent.click(screen.getByRole("button", { name: "看立体" }));
      expect(requests.map((request) => request.cache)).toEqual(["no-cache", "no-cache"]);
      await act(async () => requests.forEach((request) => request.finish()));
      expect(screen.getByText("立体图没有载入。平面图和目录仍然可用。")).toBeTruthy();
      expect(mountSummitScene).not.toHaveBeenCalled();
    }
  );

  it.each([
    ["network failure", () => Promise.reject(new TypeError("offline"))],
    ["invalid JSON", () => Promise.resolve(new Response("<html>"))],
    [
      "a previous revision",
      () => Promise.resolve(Response.json({ ...cards, revision: "previous" })),
    ],
    [
      "a mismatched index",
      () =>
        Promise.resolve(
          Response.json({ ...cards, l: ["甲", "乙"], u: ["", ""], p: ["", ""], n: ["", ""] })
        ),
    ],
  ] as const)("keeps the map usable without detail cards after %s", async (_label, respond) => {
    vi.stubGlobal("fetch", (url: string) =>
      url.includes("layout") ? Promise.resolve(Response.json(layout)) : respond()
    );
    const scene = { setLens: vi.fn(), setSelected: vi.fn(), dispose: vi.fn() };
    vi.mocked(mountSummitScene).mockReturnValue(scene);
    const { container } = render(<SummitStage revision="test">平面目录</SummitStage>);
    const button = screen.queryByRole("button", { name: "看立体" });
    if (button) fireEvent.click(button);
    await waitFor(() =>
      expect(container.querySelector(".summit-stage")?.getAttribute("data-mode")).toBe("solid")
    );
    expect(screen.getByRole("status").textContent).toContain("节点说明暂不可用");
    expect(vi.mocked(mountSummitScene).mock.calls[0]?.[3](0)).toBe("");
  });
});
