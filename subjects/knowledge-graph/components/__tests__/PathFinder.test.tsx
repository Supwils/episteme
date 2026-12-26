// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { GraphNode } from "../../data/types";
import type { ThoughtTour } from "../../data/thought-tours";
import { PathFinder } from "../PathFinder";

let search = "";
const router = { push: vi.fn(), replace: vi.fn() };

vi.mock("next/navigation", () => ({
  usePathname: () => "/knowledge-graph",
  useRouter: () => router,
  useSearchParams: () => new URLSearchParams(search),
}));

const node = (id: string, label: string, domain: GraphNode["domain"]): GraphNode => ({
  id,
  label,
  domain,
  type: "concept",
  slug: id,
  tags: [],
  description: "",
});
const nodes = [
  node("a", "甲", "physics"),
  node("b", "乙", "mathematics"),
  node("c", "丙", "philosophy"),
];
const nodeMap = new Map(nodes.map((item) => [item.id, item]));
const tours: ThoughtTour[] = [
  { id: "x", title: "测试之线", subtitle: "三个节点", waypoints: ["a", "b", "c"] },
];
const edgeLabelMap = { get: () => undefined };
const onTourSelect = vi.fn();
const onTourStepSelect = vi.fn();
const onPathClear = vi.fn();

function pathFinder(overrides: { nodeMap?: Map<string, GraphNode>; isGraphReady?: boolean } = {}) {
  return (
    <PathFinder
      nodes={nodes}
      pathStartId={null}
      pathEndId={null}
      pathEndpointsVisible
      pathResult={null}
      onPathFind={vi.fn()}
      onPathClear={onPathClear}
      nodeMap={overrides.nodeMap ?? nodeMap}
      edgeLabelMap={edgeLabelMap}
      tours={tours}
      onTourSelect={onTourSelect}
      onTourStepSelect={onTourStepSelect}
      isGraphReady={overrides.isGraphReady ?? true}
      detailPanelOpen={false}
    />
  );
}

const opener = () => screen.getByRole("button", { name: "连接引擎" });

beforeEach(() => {
  search = "";
  vi.clearAllMocks();
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

it("applies the tour step in the URL once across unrelated URL and filter changes", () => {
  search = "tourId=x&step=2";
  const view = render(pathFinder());

  expect(onTourStepSelect).toHaveBeenCalledTimes(1);
  expect(onTourStepSelect).toHaveBeenLastCalledWith("b");
  expect(opener().getAttribute("aria-expanded")).toBe("true");

  fireEvent.keyDown(opener(), { key: "Escape" });
  expect(opener().getAttribute("aria-expanded")).toBe("false");

  // The spatial view writes its angle into the URL shortly after a rotation.
  search = "tourId=x&step=2&spatialAngle=30";
  view.rerender(pathFinder());
  expect(onTourStepSelect).toHaveBeenCalledTimes(1);
  expect(opener().getAttribute("aria-expanded")).toBe("false");

  // A node-type filter hands the panel a new map of the nodes left in the scene.
  view.rerender(pathFinder({ nodeMap: new Map(nodeMap) }));
  expect(onTourStepSelect).toHaveBeenCalledTimes(1);
  expect(opener().getAttribute("aria-expanded")).toBe("false");
  expect(screen.getByText("测试之线 · 2/3")).toBeTruthy();
});

it("follows a step change in the URL and a tour leaving it", () => {
  search = "tourId=x&step=2";
  const view = render(pathFinder());
  fireEvent.keyDown(opener(), { key: "Escape" });

  search = "tourId=x&step=3&spatialAngle=30";
  view.rerender(pathFinder());
  expect(onTourStepSelect).toHaveBeenCalledTimes(2);
  expect(onTourStepSelect).toHaveBeenLastCalledWith("c");
  expect(opener().getAttribute("aria-expanded")).toBe("true");
  expect(screen.getByText("测试之线 · 3/3")).toBeTruthy();

  search = "spatialAngle=30";
  view.rerender(pathFinder());
  expect(onPathClear).toHaveBeenCalledTimes(1);

  // Back to the same step: it became the URL's tour state again.
  search = "tourId=x&step=3&spatialAngle=30";
  view.rerender(pathFinder());
  expect(onTourStepSelect).toHaveBeenCalledTimes(3);
  expect(onTourStepSelect).toHaveBeenLastCalledWith("c");
});

it("focuses the URL step when the graph becomes ready, and not again on a re-layout", () => {
  search = "tourId=x&step=1";
  const view = render(pathFinder({ isGraphReady: false }));
  expect(onTourStepSelect).not.toHaveBeenCalled();
  expect(screen.getByText("测试之线 · 1/3")).toBeTruthy();

  view.rerender(pathFinder({ isGraphReady: true }));
  expect(onTourStepSelect).toHaveBeenCalledTimes(1);
  expect(onTourStepSelect).toHaveBeenLastCalledWith("a");

  view.rerender(pathFinder({ isGraphReady: false }));
  view.rerender(pathFinder({ isGraphReady: true }));
  expect(onTourStepSelect).toHaveBeenCalledTimes(1);
});

it("plays the next step without asking the server for the page again", () => {
  vi.useFakeTimers();
  const replaceState = vi.spyOn(window.history, "replaceState").mockImplementation(() => {});
  search = "tourId=x&step=1";
  render(pathFinder());
  fireEvent.click(screen.getByRole("button", { name: "播放路线" }));
  act(() => vi.advanceTimersByTime(4_500));

  expect(onTourStepSelect).toHaveBeenLastCalledWith("b");
  expect(replaceState.mock.calls).toEqual([[null, "", "/knowledge-graph?tourId=x&step=2"]]);
  expect(router.replace).not.toHaveBeenCalled();
  replaceState.mockRestore();
});

it("pauses playback when the panel is closed", () => {
  vi.useFakeTimers();
  search = "tourId=x&step=1";
  render(pathFinder());
  fireEvent.click(screen.getByRole("button", { name: "播放路线" }));
  expect(screen.getByRole("button", { name: "暂停路线" })).toBeTruthy();

  fireEvent.keyDown(opener(), { key: "Escape" });
  act(() => vi.advanceTimersByTime(10_000));

  expect(onTourStepSelect).toHaveBeenCalledTimes(1);
  expect(router.replace).not.toHaveBeenCalled();
  fireEvent.click(opener());
  expect(screen.getByRole("button", { name: "播放路线" })).toBeTruthy();
});

it("focuses a step hidden by the filters once its node returns", () => {
  search = "tourId=x&step=2";
  const withoutStepNode = new Map(nodeMap);
  withoutStepNode.delete("b");
  const view = render(pathFinder({ nodeMap: withoutStepNode }));
  onTourStepSelect.mockClear();

  view.rerender(pathFinder({ nodeMap: new Map(nodeMap) }));
  expect(onTourStepSelect).toHaveBeenCalledTimes(1);
  expect(onTourStepSelect).toHaveBeenLastCalledWith("b");

  view.rerender(pathFinder({ nodeMap: new Map(nodeMap) }));
  expect(onTourStepSelect).toHaveBeenCalledTimes(1);
});
