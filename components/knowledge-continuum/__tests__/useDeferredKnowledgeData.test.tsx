// @vitest-environment happy-dom
import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useDeferredKnowledgeData } from "../useDeferredKnowledgeData";

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("useDeferredKnowledgeData", () => {
  it("starts code and data loading together only after activation", async () => {
    const preload = vi.fn();
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ value: 42 }),
    });
    vi.stubGlobal("fetch", fetchMock);

    const { result } = renderHook(() =>
      useDeferredKnowledgeData<{ value: number }>("/api/deferred", preload)
    );

    expect(fetchMock).not.toHaveBeenCalled();
    expect(preload).not.toHaveBeenCalled();
    expect(result.current.status).toBe("idle");

    act(() => result.current.activate());
    expect(preload).toHaveBeenCalledOnce();

    await waitFor(() => expect(result.current.status).toBe("ready"));
    expect(fetchMock).toHaveBeenCalledWith("/api/deferred", { signal: expect.any(AbortSignal) });
    expect(result.current.data).toEqual({ value: 42 });
  });

  it("can retry a failed request without discarding the deferred boundary", async () => {
    const preload = vi.fn();
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({ ok: false, status: 503 })
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve({ value: 7 }) });
    vi.stubGlobal("fetch", fetchMock);

    const { result } = renderHook(() =>
      useDeferredKnowledgeData<{ value: number }>("/api/deferred", preload)
    );
    act(() => result.current.activate());
    await waitFor(() => expect(result.current.status).toBe("error"));

    act(() => result.current.retry());
    await waitFor(() => expect(result.current.status).toBe("ready"));
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(result.current.data).toEqual({ value: 7 });
  });

  it("expires a hanging response body and keeps an explicit retry usable", async () => {
    vi.useFakeTimers();
    let finishOld!: (value: { value: number }) => void;
    const oldBody = new Promise<{ value: number }>((resolve) => (finishOld = resolve));
    const requests: RequestInit[] = [];
    const fetchMock = vi.fn(async (_url: string, init: RequestInit) => {
      requests.push(init);
      return {
        ok: true,
        json: () => (requests.length === 1 ? oldBody : Promise.resolve({ value: 7 })),
      };
    });
    vi.stubGlobal("fetch", fetchMock);
    const preload = vi.fn();
    const { result } = renderHook(() =>
      useDeferredKnowledgeData<{ value: number }>("/api/knowledge-continuum/spine", preload)
    );

    await act(async () => result.current.activate());
    await act(async () => vi.advanceTimersByTimeAsync(29_999));
    expect(result.current.status).toBe("loading");
    expect(requests[0]?.signal?.aborted).toBe(false);
    await act(async () => vi.advanceTimersByTimeAsync(1));
    expect(result.current.status).toBe("error");
    expect(requests[0]?.signal?.aborted).toBe(true);

    await act(async () => result.current.retry());
    expect(result.current.data).toEqual({ value: 7 });
    await act(async () => finishOld({ value: 42 }));
    expect(result.current.status).toBe("ready");
    expect(result.current.data).toEqual({ value: 7 });
  });

  it("keeps a body that finishes as the timeout fires", async () => {
    vi.useFakeTimers();
    let finishBody!: (value: { value: number }) => void;
    const body = new Promise<{ value: number }>((resolve) => (finishBody = resolve));
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => ({
        ok: true,
        json: () => body,
      }))
    );
    const { result } = renderHook(() =>
      useDeferredKnowledgeData<{ value: number }>("/api/deferred", vi.fn())
    );

    await act(async () => result.current.activate());
    await act(async () => {
      finishBody({ value: 42 });
      await vi.advanceTimersByTimeAsync(30_000);
    });
    expect(result.current.status).toBe("ready");
    expect(result.current.data).toEqual({ value: 42 });
  });
});
