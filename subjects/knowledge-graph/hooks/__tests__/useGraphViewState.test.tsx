// @vitest-environment happy-dom
import { act, cleanup, renderHook, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { COGNITIVE_NODES } from "@/lib/cognitive-nodes";
import { KNOWLEDGE_THREADS } from "@/lib/knowledge-continuum";
import { buildContinuumGraphHref } from "@/lib/knowledge-continuum-graph";
import { ADOLESCENT_MENTAL_HEALTH_TOUR } from "../../data/adolescent-mental-health-tour";
import { buildSpatialGraphProjection } from "../../lib/spatial-layout";
import { useGraphViewState, useSpatialGraphViewSync } from "../useGraphViewState";

let params = new URLSearchParams();
vi.mock("next/navigation", () => ({
  useSearchParams: () => params,
  usePathname: () => "/knowledge-graph",
}));

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
  window.history.replaceState(null, "", "/");
  params = new URLSearchParams();
});

const schoolService = "medicine:adolescent-mental-health-school-community-services";

function startSpatialRotation() {
  params = new URLSearchParams({
    layout: "spatial",
    tourId: ADOLESCENT_MENTAL_HEALTH_TOUR.id,
    step: "7",
    focus: schoolService,
    source: "adolescent-service-lab",
  });
  window.history.pushState(null, "", `/knowledge-graph?${params}`);
  const node = COGNITIVE_NODES.find(({ id }) => id === schoolService)!;
  const projection = buildSpatialGraphProjection([node], [], 0);
  const { result } = renderHook(() => {
    const view = useGraphViewState("force");
    useSpatialGraphViewSync(view, projection, false);
    return view;
  });
  act(() => result.current.setSpatialRotation(57));
  return projection;
}

describe("graph view URL ownership", () => {
  it.each([
    {
      view: "continuum",
      previous: buildContinuumGraphHref(KNOWLEDGE_THREADS[0]!.nodes[2]!),
    },
    {
      view: "another spatial angle and stage",
      previous:
        "/knowledge-graph?layout=spatial&spatialAngle=-45&spatialLevel=3&focus=medicine%3Acommunity-mental-health-access-continuity#graph-index-life-mind",
    },
  ])(
    "leaves a newer browser history entry intact before React catches up: $view",
    ({ previous }) => {
      vi.useFakeTimers();
      window.history.pushState(null, "", previous);
      startSpatialRotation();

      act(() => {
        window.history.back();
        vi.advanceTimersByTime(0);
      });
      const restored = new URL(previous, window.location.href);
      expect(window.location.href).toBe(restored.href);

      act(() => vi.advanceTimersByTime(160));
      expect(window.location.href).toBe(restored.href);
    }
  );

  it("keeps a newer step, fragment and other query values during a same-view write", () => {
    vi.useFakeTimers();
    const projection = startSpatialRotation();
    const next = new URLSearchParams(params);
    next.set("step", "9");
    next.set("focus", "medicine:community-mental-health-access-continuity");
    next.set("view", "compact");
    const fragment = "#graph-index-life-mind";
    window.history.pushState(null, "", `/knowledge-graph?${next}${fragment}`);

    act(() => vi.advanceTimersByTime(160));

    expect(Object.fromEntries(new URLSearchParams(window.location.search))).toEqual({
      ...Object.fromEntries(next),
      spatialAngle: "57",
      spatialFront: projection.frontDomainId,
    });
    expect(window.location.hash).toBe(fragment);
  });

  it.each(["#graph-index-life-mind", "#"])(
    "keeps the existing fragment during spatial view sync: %s",
    async (fragment) => {
      const node = COGNITIVE_NODES.find(
        ({ id }) => id === "medicine:adolescent-mental-health-school-community-services"
      )!;
      params = new URLSearchParams({
        layout: "spatial",
        tourId: "from-adolescent-development-to-continuous-support",
        step: "7",
        focus: node.id,
        source: "adolescent-service-lab",
      });
      window.history.replaceState(null, "", `/knowledge-graph?${params}${fragment}`);
      const replace = vi.spyOn(window.history, "replaceState");
      const projection = buildSpatialGraphProjection([node], [], 0);
      renderHook(() => useSpatialGraphViewSync(useGraphViewState("force"), projection, true));

      await waitFor(() => expect(replace).toHaveBeenCalledTimes(1));
      const query = new URLSearchParams(window.location.search);
      expect(Object.fromEntries(query)).toEqual({
        ...Object.fromEntries(params),
        spatialAngle: "0",
        spatialFront: projection.frontDomainId,
      });
      expect(window.location.href.endsWith(fragment)).toBe(true);
      expect(replace).toHaveBeenCalledWith(null, "", `/knowledge-graph?${query}${fragment}`);
    }
  );

  it("does not let a delayed local navigation restore an older rotation", () => {
    params = new URLSearchParams("layout=cognitive");
    const { result, rerender } = renderHook(() => useGraphViewState("force"));
    const next = new URLSearchParams("layout=spatial&spatialAngle=0");
    act(() => {
      result.current.setLayoutMode("spatial");
      result.current.markAppliedView(next);
    });
    act(() => result.current.setSpatialRotation(90));
    params = next;
    rerender();
    expect(result.current.layoutMode).toBe("spatial");
    expect(result.current.spatialRotation).toBe(90);
    params = new URLSearchParams("layout=spatial&spatialAngle=-45&spatialLevel=3");
    rerender();
    expect(result.current.spatialRotation).toBe(-45);
    expect(result.current.spatialLevel).toBe(3);
    params = new URLSearchParams("layout=force");
    rerender();
    expect(result.current.layoutMode).toBe("force");
    expect(result.current.spatialLevel).toBeNull();
  });
});
