// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { loadLinkPreviews } from "@/lib/link-preview-client";
import { SearchPreview } from "../SearchPreview";
import type { SearchResult } from "../types";
import type { LinkPreview } from "@/lib/link-preview-shards";

vi.mock("@/lib/link-preview-client", () => ({ loadLinkPreviews: vi.fn() }));

const result: SearchResult = {
  title: "量子退相干",
  subtitle: "量子物理",
  url: "/universe-physics/knowledge-base/量子物理--quantum-decoherence",
  section: "physics",
  kind: "knowledgeBase",
};

beforeEach(() => {
  vi.mocked(loadLinkPreviews).mockReset();
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() }))
  );
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("search result previews", () => {
  it("preserves Alt clicks and clicks already canceled on the preview destination", () => {
    const onNavigate = vi.fn();
    render(<SearchPreview result={{ ...result, snippet: "正文" }} onNavigate={onNavigate} />);
    const link = screen.getByRole("link", { name: "打开 ↵" });
    let canceledBySearch: boolean | undefined;
    window.addEventListener(
      "click",
      (event) => {
        canceledBySearch = event.defaultPrevented;
        event.preventDefault();
      },
      { once: true }
    );
    fireEvent.click(link, { altKey: true });
    expect(canceledBySearch).toBe(false);

    const canceled = new MouseEvent("click", { bubbles: true, cancelable: true });
    canceled.preventDefault();
    fireEvent(link, canceled);
    expect(onNavigate).not.toHaveBeenCalled();
    fireEvent.click(link);
    expect(onNavigate).toHaveBeenCalledTimes(1);
    expect(onNavigate).toHaveBeenCalledWith(result.url);
  });

  it("offers graph location only for hits with a verified target", () => {
    const view = render(
      <SearchPreview
        result={{ ...result, graphAvailable: true, snippet: "正文", passageHash: "#section" }}
        onNavigate={vi.fn()}
      />
    );
    expect(screen.getByRole("link", { name: "在图谱中定位" }).getAttribute("href")).toBe(
      `/knowledge-graph?at=${encodeURIComponent(result.url)}&source=search`
    );
    expect(screen.getByRole("link", { name: "打开 ↵" }).getAttribute("href")).toBe(
      `${result.url}#section`
    );
    view.rerender(
      <SearchPreview result={{ ...result, snippet: "无图谱目标" }} onNavigate={vi.fn()} />
    );
    expect(screen.queryByRole("link", { name: "在图谱中定位" })).toBeNull();
    expect(screen.getByRole("link", { name: "打开 ↵" }).getAttribute("href")).toBe(result.url);
  });

  it("loads an article lead alongside its classification", async () => {
    vi.mocked(loadLinkPreviews).mockResolvedValue({
      [result.url]: {
        t: result.title,
        e: "退相干使干涉难以观测，却没有选出唯一结果。",
        d: "universe-physics",
      },
    });
    render(<SearchPreview result={result} onNavigate={vi.fn()} />);
    expect(await screen.findByText("退相干使干涉难以观测，却没有选出唯一结果。")).toBeTruthy();
    expect(screen.getByRole("link", { name: "打开 ↵" }).getAttribute("href")).toBe(result.url);
  });

  it("shows the interactive description directly and opens the exact anchor", () => {
    const url = "/computer-science/algorithms/graph-traversal#article-interactive-graph-traversal";
    const onNavigate = vi.fn();
    render(
      <SearchPreview
        result={{
          ...result,
          title: "图遍历实验",
          url,
          kind: "experiment",
          section: "computer-science",
          preview: "对照 BFS 最短路径和 DFS 回溯。",
        }}
        onNavigate={onNavigate}
      />
    );
    expect(screen.getByText("对照 BFS 最短路径和 DFS 回溯。")).toBeTruthy();
    expect(loadLinkPreviews).not.toHaveBeenCalled();
    const link = screen.getByRole("link", { name: "打开 ↵" });
    expect(link.getAttribute("href")).toBe(url);
    fireEvent.click(link);
    expect(onNavigate).toHaveBeenCalledWith(url);
  });

  it("looks up an older result by its article path without dropping its navigation fragment", async () => {
    vi.mocked(loadLinkPreviews).mockResolvedValue({
      [result.url]: { t: result.title, e: "资料导语", d: "universe-physics" },
    });
    const url = `${result.url}?view=reading#experiment`;
    render(<SearchPreview result={{ ...result, url }} onNavigate={vi.fn()} />);
    expect(await screen.findByText("资料导语")).toBeTruthy();
    expect(loadLinkPreviews).toHaveBeenCalledWith(result.url);
    expect(screen.getByRole("link", { name: "打开 ↵" }).getAttribute("href")).toBe(url);
  });

  it("does not let a late shard replace the newly selected result", async () => {
    let finishOld!: (preview: Record<string, LinkPreview>) => void;
    vi.mocked(loadLinkPreviews).mockReturnValueOnce(
      new Promise((resolve) => {
        finishOld = resolve;
      })
    );
    const next = {
      ...result,
      title: "信息论",
      url: "/computer-science/theory/information-theory",
      section: "computer-science",
    };
    vi.mocked(loadLinkPreviews).mockResolvedValueOnce({
      [next.url]: { t: next.title, e: "这是新选中文章的导语。", d: "computer-science" },
    });
    const view = render(<SearchPreview result={result} onNavigate={vi.fn()} />);
    view.rerender(<SearchPreview result={next} onNavigate={vi.fn()} />);
    await screen.findByText("这是新选中文章的导语。");
    await act(async () =>
      finishOld({
        [result.url]: { t: result.title, e: "这是迟到的旧导语。", d: "universe-physics" },
      })
    );
    expect(screen.queryByText("这是迟到的旧导语。")).toBeNull();
    expect(screen.getByText("这是新选中文章的导语。")).toBeTruthy();
  });

  it("uses existing body context without downloading a shard", () => {
    render(
      <SearchPreview
        result={{ ...result, snippet: "系统与环境纠缠后，干涉效应消失。" }}
        onNavigate={vi.fn()}
      />
    );
    expect(loadLinkPreviews).not.toHaveBeenCalled();
    expect(screen.getByText(/系统与环境纠缠/)).toBeTruthy();
  });

  it("does not fetch a preview hidden on a narrow viewport", () => {
    vi.stubGlobal(
      "matchMedia",
      vi.fn(() => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() }))
    );
    render(<SearchPreview result={result} onNavigate={vi.fn()} />);
    expect(loadLinkPreviews).not.toHaveBeenCalled();
  });
});
