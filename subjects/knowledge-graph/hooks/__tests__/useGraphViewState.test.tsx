// @vitest-environment happy-dom
import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useGraphViewState } from "../useGraphViewState";

let params = new URLSearchParams();
vi.mock("next/navigation", () => ({
  useSearchParams: () => params,
  usePathname: () => "/knowledge-graph",
}));

afterEach(() => {
  cleanup();
  params = new URLSearchParams();
});

describe("graph view URL ownership", () => {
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
