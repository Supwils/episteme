// @vitest-environment happy-dom
import type { AnchorHTMLAttributes } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { WikiLinkPreview } from "../MarkdownInteractions";

vi.mock("next/link", () => ({
  default: (props: AnchorHTMLAttributes<HTMLAnchorElement>) => <a {...props} />,
}));
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("wiki preview retry after transient failure", () => {
  it.each(["network", "http", "json", "shape"])(
    "retries %s failures but keeps successful shards shared",
    async (failure) => {
      vi.useFakeTimers();
      const domain = `retry-${failure}`;
      const href = `/${domain}/concepts/example`;
      const fetchMock = vi.fn();
      if (failure === "network") fetchMock.mockRejectedValueOnce(new Error("offline"));
      else if (failure === "shape")
        fetchMock.mockResolvedValueOnce({
          ok: true,
          json: async () => ({ [href]: { t: "未校验", e: 42, d: domain } }),
        });
      else
        fetchMock.mockResolvedValueOnce({
          ok: failure === "json",
          json: () => Promise.reject(new Error("invalid JSON")),
        });
      fetchMock.mockResolvedValue({
        ok: true,
        json: async () => ({ [href]: { t: "已恢复", e: "摘要", d: domain } }),
      });
      vi.stubGlobal("fetch", fetchMock);
      render(<WikiLinkPreview href={href} label="预览条目" />);
      const link = screen.getByRole("link");
      fireEvent.focus(link);
      await act(async () => vi.advanceTimersByTimeAsync(200));
      expect(screen.queryByRole("tooltip")).toBeNull();
      fireEvent.blur(link);
      fireEvent.focus(link);
      await act(async () => vi.advanceTimersByTimeAsync(200));
      expect(fetchMock).toHaveBeenCalledTimes(2);
      expect(screen.getByRole("tooltip").textContent).toContain("已恢复");
      fireEvent.blur(link);
      fireEvent.focus(link);
      await act(async () => vi.advanceTimersByTimeAsync(200));
      expect(fetchMock).toHaveBeenCalledTimes(2);
    }
  );

  it("lets later previews retry when a shard response body never finishes", async () => {
    vi.useFakeTimers();
    const href = "/retry-timeout/concepts/example";
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({ ok: true, json: () => new Promise(() => {}) })
      .mockResolvedValue({
        ok: true,
        json: async () => ({ [href]: { t: "已恢复", e: "摘要", d: "retry-timeout" } }),
      });
    vi.stubGlobal("fetch", fetchMock);
    render(<WikiLinkPreview href={href} label="预览条目" />);
    const link = screen.getByRole("link");

    fireEvent.focus(link);
    await act(async () => vi.advanceTimersByTimeAsync(8200));
    expect(screen.queryByRole("tooltip")).toBeNull();
    expect(fetchMock.mock.calls[0]?.[1]?.signal?.aborted).toBe(true);

    fireEvent.blur(link);
    fireEvent.focus(link);
    await act(async () => vi.advanceTimersByTimeAsync(200));
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(screen.getByRole("tooltip").textContent).toContain("已恢复");
  });
});
