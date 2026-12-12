// @vitest-environment happy-dom

import { Profiler } from "react";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { GraphRenderer } from "@/lib/graph-engine";
import { ALL_EDGES, ALL_NODES } from "../../data/graph-data";
import type { GraphEdge, GraphNode } from "../../data/types";
import { KnowledgeGraph } from "../KnowledgeGraph";
import { POINTER_X_VAR, POINTER_Y_VAR } from "../../lib/constants";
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
  const cancelFocusRef = { current: null };
  return {
    useGraphRenderer: (...[nodes, , , , , , , , , , deps]: Parameters<typeof useGraphRenderer>) => {
      const { positionsRef, rendererRef, setIsLoading } = deps;
      useLayoutEffect(() => {
        positionsRef.current = new Map(nodes.map(({ id }) => [id, { x: 1, y: 1 }]));
        rendererRef.current = renderer;
        setIsLoading(false);
      }, [nodes, positionsRef, rendererRef, setIsLoading]);
      return { pushRenderData, cancelFocusRef };
    },
  };
});

const PHYSICS_DIAGNOSTIC = "domain=physics&source=terrain-diagnostic";

function mountGraph(query = PHYSICS_DIAGNOSTIC, nodes = ALL_NODES, edges = ALL_EDGES) {
  params = new URLSearchParams(query);
  const graph = () => <KnowledgeGraph nodes={nodes} edges={edges} />;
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
    expect(fireEvent.keyDown(canvas, { key: "ArrowLeft", altKey: true })).toBe(true);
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

it("opens a learning trace step after restoring the hidden domain it belongs to", () => {
  mountGraph("path=mechanics-symmetry&level=5&layout=cognitive");
  expect(detailName()).toBe("诺特定理 详情");
  fireEvent.click(screen.getByRole("button", { name: "隐藏宇宙物理领域" }));
  expect(screen.getByRole("button", { name: "显示宇宙物理领域", pressed: false })).toBeTruthy();

  const detail = within(screen.getByRole("complementary", { name: "诺特定理 详情" }));
  fireEvent.click(detail.getByRole("button", { name: "拉格朗日与哈密顿力学" }));
  expect(detailName()).toBe("拉格朗日与哈密顿力学 详情");
  expect(screen.getByRole("button", { name: "隐藏宇宙物理领域", pressed: true })).toBeTruthy();
});

it("clears the keyboard canvas tooltip on moving to an unrelated control", () => {
  const { canvas } = mountGraph();
  act(() => canvas.focus());
  expect(screen.getByRole("tooltip")).toBeTruthy();
  const filters = screen.getByRole("combobox", { name: "节点类型筛选" });
  act(() => filters.focus());
  expect(screen.queryByRole("tooltip")).toBeNull();
});

it("moves the hover tooltip with the pointer without re-rendering the graph page", () => {
  params = new URLSearchParams(PHYSICS_DIAGNOSTIC);
  const commits = vi.fn();
  render(
    <Profiler id="graph" onRender={commits}>
      <KnowledgeGraph nodes={ALL_NODES} edges={ALL_EDGES} />
    </Profiler>
  );
  act(() => screen.getByRole("img", { name: /使用方向键浏览节点/ }).focus());
  expect(screen.getByRole("tooltip")).toBeTruthy();
  const viewport = screen.getByRole("application");
  commits.mockClear();

  fireEvent.mouseMove(viewport, { clientX: 320, clientY: 180 });
  fireEvent.mouseMove(viewport, { clientX: 340, clientY: 200 });

  expect(commits).not.toHaveBeenCalled();
  expect(viewport.style.getPropertyValue(POINTER_X_VAR)).toBe("340px");
  expect(viewport.style.getPropertyValue(POINTER_Y_VAR)).toBe("200px");
  expect(viewport.contains(screen.getByRole("tooltip"))).toBe(true);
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

it("keeps mobile endpoints while opening filters and reports when the only path disappears", () => {
  const matchMedia = window.matchMedia.bind(window);
  const mobile = vi.spyOn(window, "matchMedia").mockImplementation((query) => {
    const result = matchMedia(query);
    if (query === "(max-width: 768px)") Object.defineProperty(result, "matches", { value: true });
    return result;
  });
  const start: GraphNode = {
    id: "start",
    slug: "start",
    label: "惯性",
    domain: "physics",
    type: "concept",
    tags: [],
    description: "",
    knowledgeLevel: 2,
  };
  const end = { ...start, id: "end", label: "质量" };
  const middle: GraphNode = { ...start, id: "bridge", label: "骨骼负荷", domain: "medicine" };
  const edges: GraphEdge[] = [
    { source: start.id, target: middle.id, type: "domain-link" },
    { source: middle.id, target: end.id, type: "domain-link" },
  ];

  try {
    mountGraph("", [start, middle, end], edges);
    const opener = screen.getByRole("button", { name: "连接引擎" });
    fireEvent.click(opener);
    const panel = within(screen.getByRole("region", { name: "连接引擎面板" }));
    const startInput = panel.getByRole<HTMLInputElement>("combobox", { name: "起点" });
    act(() => startInput.focus());
    fireEvent.keyDown(startInput, { key: "ArrowDown" });
    const active = panel.getByRole("option", { name: /惯性/, selected: true });
    expect(startInput.getAttribute("aria-activedescendant")).toBe(active.id);
    fireEvent.keyDown(startInput, { key: "Enter", isComposing: true });
    expect(startInput.value).toBe("");
    fireEvent.keyDown(startInput, { key: "Enter" });
    expect(startInput.value).toBe("惯性");

    fireEvent.click(screen.getByRole("button", { name: "筛选" }));
    expect(panel.getByRole("combobox", { name: "起点" })).toBe(startInput);
    expect(startInput.value).toBe("惯性");
    const endInput = panel.getByRole<HTMLInputElement>("combobox", { name: "终点" });
    act(() => endInput.focus());
    expect(panel.queryByRole("option", { name: /惯性/ })).toBeNull();
    fireEvent.change(endInput, { target: { value: "质量" } });
    fireEvent.keyDown(endInput, { key: "Enter" });
    fireEvent.click(panel.getByRole("button", { name: "查找路径" }));
    expect(panel.getByText("3 个节点 · 2 段关系")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "隐藏医学与公共卫生领域" }));
    expect(panel.queryByText("骨骼负荷")).toBeNull();
    expect(panel.getByText(/当前筛选下找不到连接路径/)).toBeTruthy();
    fireEvent.click(panel.getByRole("button", { name: "清除" }));
    expect(panel.queryByText(/找不到连接路径/)).toBeNull();
    expect(startInput.value).toBe("");
    expect(endInput.value).toBe("");
    fireEvent.keyDown(endInput, { key: "Escape" });
    expect(opener.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(opener);
  } finally {
    mobile.mockRestore();
  }
});

it("announces keyboard navigation before readers commit to opening details", () => {
  const { canvas } = mountGraph();
  act(() => canvas.focus());
  fireEvent.keyDown(canvas, { key: "ArrowRight" });
  expect(screen.getAllByRole("status").some((el) => el.textContent?.includes("可见宇宙"))).toBe(
    true
  );
});

it("keeps slash inside a modal graph detail", () => {
  const matchMedia = window.matchMedia.bind(window);
  const mobile = vi.spyOn(window, "matchMedia").mockImplementation((query) => {
    const result = matchMedia(query);
    if (query === "(max-width: 768px)") Object.defineProperty(result, "matches", { value: true });
    return result;
  });
  try {
    const { canvas } = mountGraph();
    act(() => canvas.focus());
    fireEvent.keyDown(canvas, { key: "Enter" });
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "/" });
    expect(screen.queryByRole("combobox", { name: "搜索知识图谱节点" })).toBeNull();
  } finally {
    mobile.mockRestore();
  }
});

it("clears a conflicting type when site search locates an article on the same graph", () => {
  const { canvas, navigate } = mountGraph("");
  const filter = screen.getByRole("combobox", { name: "节点类型筛选" });
  fireEvent.change(filter, { target: { value: "event" } });
  expect(filter).toHaveProperty("value", "event");
  act(() => canvas.focus());
  navigate("at=%2Fphilosophy%2Fthinkers%2Fsocrates&source=search");
  expect(router.replace).toHaveBeenCalledWith(expect.stringContaining("focus="), { scroll: false });
  expect(filter).toHaveProperty("value", "");
});
