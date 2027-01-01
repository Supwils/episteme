// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useContext, useEffect } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { GraphDescriptionsContext } from "@/subjects/knowledge-graph/lib/graph-descriptions-context";
import {
  GRAPH_DESCRIPTIONS_URL,
  GRAPH_WIRE_VERSION,
  packGraphData,
} from "@/subjects/knowledge-graph/lib/graph-wire";
import { FullGraph } from "../KnowledgeGraphClient";

let reportGraphReady = false;
const viewportRender = vi.fn();

vi.mock("next/dynamic", () => ({
  default: () =>
    function MockGraph({
      data,
      onReady,
    }: {
      data: { nodes: { id: string; label: string }[] } | null;
      onReady: () => void;
    }) {
      viewportRender();
      const descriptions = useContext(GraphDescriptionsContext);
      useEffect(() => {
        if (data && reportGraphReady) onReady();
      }, [data, onReady]);
      const node = data?.nodes[0];
      return (
        <>
          <p>{node?.label}</p>
          {node && <p>{descriptions?.get(node.id)}</p>}
        </>
      );
    },
}));

const initialUrl = window.location.href;

function graphResponse() {
  return Response.json(
    packGraphData(
      [
        {
          id: "physics:T6",
          label: "太阳系",
          domain: "physics",
          type: "cosmos-tier",
          slug: "solar-system",
          tags: [],
          description: "",
        },
      ],
      [],
      "test"
    )
  );
}

afterEach(() => {
  cleanup();
  reportGraphReady = false;
  viewportRender.mockClear();
  window.history.replaceState(null, "", initialUrl);
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("graph data recovery", () => {
  it("starts loading the graph viewport while its data response is pending", () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() => new Promise(() => {}))
    );

    render(<FullGraph />);

    expect(viewportRender).toHaveBeenCalled();
  });

  it("revalidates an older description revision once and keeps matching reads single", async () => {
    reportGraphReady = true;
    function descriptionResponse(revision: string, descriptions: string[]) {
      const json = JSON.stringify({ v: GRAPH_WIRE_VERSION, revision, descriptions });
      return new Response(new Uint8Array(Buffer.from(json, "utf16le")));
    }
    for (const cached of [true, false]) {
      const fetcher = vi.fn().mockResolvedValueOnce(graphResponse());
      if (cached) {
        fetcher.mockResolvedValueOnce(descriptionResponse("older", ["旧说明", "已删除节点"]));
      }
      fetcher.mockResolvedValueOnce(descriptionResponse("test", ["当前说明"]));
      vi.stubGlobal("fetch", fetcher);
      const view = render(<FullGraph />);
      expect(await screen.findByText("当前说明")).toBeTruthy();
      expect(screen.queryByText("旧说明")).toBeNull();
      expect(fetcher.mock.calls.slice(1).map(([url, options]) => [url, options.cache])).toEqual(
        cached
          ? [
              [GRAPH_DESCRIPTIONS_URL, "default"],
              [GRAPH_DESCRIPTIONS_URL, "no-cache"],
            ]
          : [[GRAPH_DESCRIPTIONS_URL, "default"]]
      );
      view.unmount();
    }
  });

  it("retries descriptions once when the first read fails", async () => {
    reportGraphReady = true;
    const json = JSON.stringify({
      v: GRAPH_WIRE_VERSION,
      revision: "test",
      descriptions: ["当前说明"],
    });
    const fetcher = vi
      .fn()
      .mockResolvedValueOnce(graphResponse())
      .mockResolvedValueOnce(new Response(null, { status: 503 }))
      .mockResolvedValueOnce(new Response(new Uint8Array(Buffer.from(json, "utf16le"))));
    vi.stubGlobal("fetch", fetcher);
    render(<FullGraph />);
    expect(await screen.findByText("当前说明")).toBeTruthy();
    expect(fetcher.mock.calls.slice(1).map(([url, options]) => [url, options.cache])).toEqual([
      [GRAPH_DESCRIPTIONS_URL, "default"],
      [GRAPH_DESCRIPTIONS_URL, "no-cache"],
    ]);
  });

  it("retries the data without reloading the selected graph URL", async () => {
    window.history.replaceState(
      null,
      "",
      "/knowledge-graph?focus=physics%3AT6&level=2#knowledge-graph"
    );
    const url = window.location.href;
    const fetcher = vi
      .fn()
      .mockResolvedValueOnce(new Response(null, { status: 503 }))
      .mockImplementation(async () => graphResponse());
    vi.stubGlobal("fetch", fetcher);
    render(<FullGraph />);
    await screen.findByRole("alert");
    fireEvent.click(screen.getByRole("button", { name: "重试" }));
    expect(await screen.findByText("太阳系")).toBeTruthy();
    expect(window.location.href).toBe(url);
    expect(fetcher).toHaveBeenCalledTimes(2);
    expect(fetcher).toHaveBeenLastCalledWith(
      "/knowledge-graph/graph-data-v4",
      expect.objectContaining({
        cache: "no-cache",
      })
    );
  });

  it("offers retry after a stalled response body and ignores its late result", async () => {
    vi.useFakeTimers();
    let respond: (payload: unknown) => void = () => {};
    const fetcher = vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: () =>
          new Promise((resolve) => {
            respond = resolve;
          }),
      })
      .mockImplementation(async () => graphResponse());
    vi.stubGlobal("fetch", fetcher);
    render(<FullGraph />);
    await act(async () => vi.advanceTimersByTimeAsync(30_000));
    expect(fetcher.mock.calls[0]?.[1].signal.aborted).toBe(true);
    expect(screen.getByRole("alert")).toBeTruthy();
    await act(async () => {
      respond(await graphResponse().json());
    });
    expect(screen.queryByText("太阳系")).toBeNull();

    await act(async () => fireEvent.click(screen.getByRole("button", { name: "重试" })));
    expect(screen.getByText("太阳系")).toBeTruthy();
  });

  it("keeps a graph payload that finishes as the timeout fires", async () => {
    vi.useFakeTimers();
    let respond: (payload: unknown) => void = () => {};
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: () =>
          new Promise((resolve) => {
            respond = resolve;
          }),
      })
    );
    render(<FullGraph />);
    await act(async () => {
      await Promise.resolve();
      respond(await graphResponse().json());
    });
    await act(async () => {
      await vi.advanceTimersByTimeAsync(30_000);
    });
    expect(screen.getByText("太阳系")).toBeTruthy();
    expect(screen.queryByRole("alert")).toBeNull();
  });
});
