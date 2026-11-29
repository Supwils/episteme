// @vitest-environment happy-dom

import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { GraphRenderer } from "@/lib/graph-engine";
import { ALL_EDGES, ALL_NODES } from "../../data/graph-data";
import { KnowledgeGraph } from "../KnowledgeGraph";
import type { useGraphRenderer } from "../../hooks/useGraphRenderer";

let params = new URLSearchParams();
const router = { push: vi.fn(), replace: vi.fn() };
vi.mock("next/navigation", () => ({
  usePathname: () => "/knowledge-graph",
  useRouter: () => router,
  useSearchParams: () => params,
}));

vi.mock("../../hooks/useGraphRenderer", async () => {
  const { useLayoutEffect } = await import("react");
  const renderer = {
    render: vi.fn(),
    setTransform: vi.fn(),
    screenToWorld: (x: number, y: number) => ({ x, y }),
  } as unknown as GraphRenderer;
  const pushRenderData = vi.fn();
  return {
    useGraphRenderer: (...[nodes, , , , , , , , , , deps]: Parameters<typeof useGraphRenderer>) => {
      const { positionsRef, rendererRef } = deps;
      useLayoutEffect(() => {
        positionsRef.current = new Map(nodes.map(({ id }) => [id, { x: 1, y: 1 }]));
        rendererRef.current = renderer;
      }, [nodes, positionsRef, rendererRef]);
      return { pushRenderData };
    },
  };
});

const PHYSICS_DIAGNOSTIC = "domain=physics&source=terrain-diagnostic";

function mountGraph(query = PHYSICS_DIAGNOSTIC) {
  params = new URLSearchParams(query);
  const graph = () => <KnowledgeGraph nodes={ALL_NODES} edges={ALL_EDGES} />;
  const { rerender } = render(graph());
  const canvas = screen.getByRole("img", { name: /使用方向键浏览节点/ });
  const navigate = (nextQuery: string) => {
    params = new URLSearchParams(nextQuery);
    rerender(graph());
    expect(document.activeElement).toBe(canvas);
  };
  return { canvas, navigate };
}

const detailName = () =>
  screen.queryByRole("complementary", { name: / 详情$/ })?.getAttribute("aria-label");

afterEach(() => {
  cleanup();
});

describe("knowledge graph keyboard during URL filter changes", () => {
  it("describes the current node and edge filters on the keyboard canvas", () => {
    const { canvas } = mountGraph();
    const physicsIds = new Set(
      ALL_NODES.filter((node) => node.domain === "physics").map((node) => node.id)
    );
    const edges = ALL_EDGES.filter(
      ({ source, target }) => physicsIds.has(source) && physicsIds.has(target)
    );
    expect(edges.length).toBeGreaterThan(0);
    expect(canvas.getAttribute("aria-label")).toContain(
      `${physicsIds.size} 个节点和 ${edges.length} 条边`
    );
    fireEvent.click(screen.getByRole("button", { name: "只看跨学科连接" }));
    expect(canvas.getAttribute("aria-label")).toContain(`${physicsIds.size} 个节点和 0 条边`);
  });

  it("opens the focused physics node after its position changes on return to the full graph", () => {
    const { canvas, navigate } = mountGraph();
    act(() => canvas.focus());
    fireEvent.keyDown(canvas, { key: "ArrowRight" });
    navigate("");
    fireEvent.keyDown(canvas, { key: "Enter" });
    expect(detailName()).toBe("可见宇宙 详情");
  });

  it("clears a hidden node and resumes on the first node of the new domain", () => {
    const { canvas, navigate } = mountGraph();
    act(() => canvas.focus());
    fireEvent.keyDown(canvas, { key: "ArrowRight" });
    navigate("domain=medicine&source=terrain-diagnostic");
    fireEvent.keyDown(canvas, { key: "Enter" });
    expect(detailName()).toBeUndefined();
    fireEvent.keyDown(canvas, { key: "ArrowRight" });
    fireEvent.keyDown(canvas, { key: "Enter" });
    const firstMedicine = ALL_NODES.find((node) => node.domain === "medicine")!;
    expect(detailName()).toBe(`${firstMedicine.label} 详情`);
  });

  it("continues to open the second experiment when the scene is filtered by type", () => {
    const { canvas } = mountGraph("");
    const filter = screen.getByRole("combobox", { name: "节点类型筛选" });
    fireEvent.change(filter, { target: { value: "experiment" } });
    const experiments = ALL_NODES.filter((node) => node.type === "experiment");
    expect(experiments.length).toBeGreaterThan(1);
    expect(canvas.getAttribute("aria-label")).toContain(
      `当前筛选包含 ${experiments.length} 个节点`
    );
    act(() => canvas.focus());
    fireEvent.keyDown(canvas, { key: "ArrowRight" });
    fireEvent.keyDown(canvas, { key: "Enter" });
    expect(detailName()).toBe(`${experiments[1]!.label} 详情`);
  });
});

it("uses slash for node search and leaves the sitewide shortcut alone", () => {
  const { canvas: controls } = mountGraph();
  const select = screen.getByRole("combobox", { name: "节点类型筛选" });
  act(() => controls.focus());
  expect(fireEvent.keyDown(controls, { key: "k", ctrlKey: true })).toBe(true);
  expect(document.activeElement).toBe(controls);
  expect(fireEvent.keyDown(controls, { key: "/", isComposing: true })).toBe(true);
  expect(document.activeElement).toBe(controls);
  act(() => select.focus());
  expect(fireEvent.keyDown(select, { key: "/" })).toBe(true);
  expect(document.activeElement).toBe(select);

  act(() => controls.focus());
  expect(fireEvent.keyDown(controls, { key: "/" })).toBe(false);
  expect(document.activeElement).toBe(screen.getByRole("combobox", { name: "搜索知识图谱节点" }));
});

it("opens mobile search directly and returns focus to the originating action", () => {
  const matchMedia = window.matchMedia.bind(window);
  const mobile = vi.spyOn(window, "matchMedia").mockImplementation((query) => {
    const result = matchMedia(query);
    if (query === "(max-width: 768px)") Object.defineProperty(result, "matches", { value: true });
    return result;
  });
  try {
    const { canvas } = mountGraph("domain=medicine&source=terrain-diagnostic");
    expect(screen.getByText("医学与公共卫生", { selector: "span.text-xs" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "搜索" }));
    const search = screen.getByRole("combobox", { name: "搜索知识图谱节点" });
    expect(document.activeElement).toBe(search);
    fireEvent.click(screen.getByRole("button", { name: "收起筛选栏" }));
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "搜索" }));
    fireEvent.keyDown(canvas, { key: "/" });
    expect(document.activeElement).toBe(screen.getByRole("combobox", { name: "搜索知识图谱节点" }));
  } finally {
    mobile.mockRestore();
  }
});
