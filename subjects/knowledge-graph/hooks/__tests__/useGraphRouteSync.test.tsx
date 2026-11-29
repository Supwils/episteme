// @vitest-environment happy-dom
import { act, cleanup, renderHook } from "@testing-library/react";
import { useSearchParams } from "next/navigation";
import { afterEach, describe, expect, it, vi } from "vitest";
import { COGNITIVE_NODES } from "@/lib/cognitive-nodes";
import {
  getCuratedConfluenceNodeIds,
  getCuratedConfluenceTargetNodeId,
  getCuratedKnowledgeConfluence,
} from "../../data/curated-confluences";
import { CURATED_LEARNING_PATHS } from "../../data/curated-learning-paths";
import type { GraphEdge } from "../../data/types";
import { ALL_DOMAINS } from "../../lib/constants";
import { useGraphRouteNormalization } from "../useGraphRouteSync";
import { useGraphSelection } from "../useGraphSelection";
import { useGraphState } from "../useGraphState";
import { useGraphViewState } from "../useGraphViewState";

let params = new URLSearchParams();
const router = { replace: vi.fn() };
vi.mock("next/navigation", () => ({
  usePathname: () => "/knowledge-graph",
  useRouter: () => router,
  useSearchParams: () => params,
}));

const path = CURATED_LEARNING_PATHS.find(({ id }) => id === "patterns-computation")!;
const target = path.steps.at(-1)!;
const confluence = getCuratedKnowledgeConfluence("ai-governance")!;
const confluenceIds = new Set(getCuratedConfluenceNodeIds(confluence));
const fixtureIds = new Set([
  ...path.steps.map(({ nodeId }) => nodeId),
  ...confluenceIds,
  "physics:P8",
  "medicine:adolescent-mental-health-school-community-services",
]);
const nodes = COGNITIVE_NODES.filter(({ id }) => fixtureIds.has(id));
const edges: GraphEdge[] = [];

function openGraph(initial = "") {
  params = new URLSearchParams(initial);
  const { result, rerender } = renderHook(() => {
    const state = useGraphState(nodes, edges, false);
    const selection = useGraphSelection(nodes, useSearchParams());
    const view = useGraphViewState("force");
    const { clearAppliedDomain } = useGraphRouteNormalization({
      nodes,
      selection,
      requestedGraphView: view.requestedGraphView,
      setLayoutMode: view.setLayoutMode,
      activeDomains: state.activeDomains,
      setActiveDomains: state.setActiveDomains,
    });
    return { state, selection, clearAppliedDomain };
  });
  const navigate = (url: string) => {
    params = new URLSearchParams(url);
    rerender();
  };
  return { result, navigate };
}

afterEach(() => {
  cleanup();
  router.replace.mockClear();
});

describe("graph domain URL ownership", () => {
  it("reveals the actual AI path after leaving the physics diagnostic filter and restores Back states", () => {
    const diagnostic = "domain=physics&source=terrain-diagnostic";
    const { result, navigate } = openGraph();
    navigate(diagnostic);
    expect(result.current.state.activeDomains).toEqual(new Set(["physics"]));
    expect(result.current.state.filteredNodes.some(({ id }) => id === target.nodeId)).toBe(false);

    navigate(`path=${path.id}&level=${target.level}&source=curated-path&layout=cognitive`);
    expect(result.current.selection.activeCuratedPath?.id).toBe(path.id);
    expect(result.current.state.filteredNodes.some(({ id }) => id === target.nodeId)).toBe(true);
    expect(result.current.state.activeDomains).toEqual(new Set(ALL_DOMAINS));

    navigate(diagnostic);
    expect(result.current.state.activeDomains).toEqual(new Set(["physics"]));
    navigate("");
    expect(result.current.state.activeDomains).toEqual(new Set(ALL_DOMAINS));
  });

  it("restores the preexisting manual selection after successive explicit domain URLs", () => {
    const { result, navigate } = openGraph();
    const manual = new Set(["physics", "mathematics"]);
    act(() => result.current.state.setActiveDomains(manual));

    navigate("domain=medicine&source=terrain-diagnostic");
    expect(result.current.state.activeDomains).toEqual(new Set(["medicine"]));
    navigate("domain=physics&source=terrain-diagnostic");
    expect(result.current.state.activeDomains).toEqual(new Set(["physics"]));
    navigate("");
    expect(result.current.state.activeDomains).toEqual(manual);
  });

  it("lets a manual toggle replace a route-owned filter before its URL update completes", () => {
    const { result, navigate } = openGraph("domain=physics&source=terrain-diagnostic");
    const manual = new Set(["physics", "medicine"]);
    act(() => {
      result.current.state.setActiveDomains(manual);
      result.current.clearAppliedDomain();
    });
    expect(result.current.state.activeDomains).toEqual(manual);
    navigate("");
    expect(result.current.state.activeDomains).toEqual(manual);
    navigate("domain=physics&source=terrain-diagnostic");
    expect(result.current.state.activeDomains).toEqual(new Set(["physics"]));
  });

  it("lets the real AI governance confluence take over the previous URL filter", () => {
    const { result, navigate } = openGraph("domain=physics&source=terrain-diagnostic");
    const focus = encodeURIComponent(getCuratedConfluenceTargetNodeId(confluence)!);
    navigate(`confluence=ai-governance&focus=${focus}&level=5&layout=cognitive`);

    expect(result.current.selection.activeConfluence?.id).toBe("ai-governance");
    const domains = nodes.filter(({ id }) => confluenceIds.has(id)).map(({ domain }) => domain);
    expect(result.current.state.activeDomains).toEqual(new Set(domains));
    expect(domains).toContain("computer-science");
    expect(domains).not.toContain("physics");
    expect(router.replace).not.toHaveBeenCalled();
  });
});
