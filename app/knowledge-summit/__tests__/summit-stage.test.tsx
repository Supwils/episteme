// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SummitStage } from "../SummitStage";
import { mountSummitScene } from "../summit-scene";

vi.mock("../summit-scene", () => ({ mountSummitScene: vi.fn() }));

const layout = { v: 1, revision: "test", scale: 1, grid: 1, nodes: [], height: [], beacons: [] };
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
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

describe("summit scene ownership", () => {
  it("ignores a late first attempt after switching to the plan and reopening the scene", async () => {
    const requests = delayedAssets();
    const scene = { setLens: vi.fn(), setSelected: vi.fn(), dispose: vi.fn() };
    vi.mocked(mountSummitScene).mockReturnValue(scene);
    const view = render(<SummitStage revision="test">平面目录</SummitStage>);
    if (requests.length === 0) fireEvent.click(screen.getByRole("button", { name: "看立体" }));
    expect(requests).toHaveLength(2);
    fireEvent.click(screen.getByRole("button", { name: "看平面" }));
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
});
