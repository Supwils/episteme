import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import type { KnowledgeLevel } from "@/lib/knowledge-levels";
import type { GraphLayoutMode } from "../lib/cognitive-layout";
import type { SpatialGraphProjection } from "../lib/spatial-layout";
import {
  graphViewUrlKey,
  parseGraphViewUrlState,
  writeGraphViewUrlState,
} from "../lib/graph-view-url-state";

export function useGraphViewState(defaultLayoutMode: GraphLayoutMode) {
  const searchParams = useSearchParams();
  const requestedGraphView = useMemo(() => {
    const params = new URLSearchParams(searchParams.toString());
    return {
      key: graphViewUrlKey(params),
      state: parseGraphViewUrlState(params),
    };
  }, [searchParams]);
  const [layoutMode, setLayoutMode] = useState<GraphLayoutMode>(
    () => requestedGraphView.state.layoutMode ?? defaultLayoutMode
  );
  const [spatialRotation, setSpatialRotation] = useState(
    () => requestedGraphView.state.spatialRotation
  );
  const [spatialLevel, setSpatialLevel] = useState<KnowledgeLevel | null>(
    () => requestedGraphView.state.spatialLevel
  );
  const appliedGraphViewKeyRef = useRef(requestedGraphView.key);

  useEffect(() => {
    if (appliedGraphViewKeyRef.current === requestedGraphView.key) return;
    appliedGraphViewKeyRef.current = requestedGraphView.key;
    setLayoutMode(requestedGraphView.state.layoutMode ?? defaultLayoutMode);
    if (requestedGraphView.state.layoutMode === "spatial") {
      setSpatialRotation(requestedGraphView.state.spatialRotation);
      setSpatialLevel(requestedGraphView.state.spatialLevel);
    } else {
      setSpatialLevel(null);
    }
  }, [defaultLayoutMode, requestedGraphView]);

  const markAppliedView = useCallback((params: URLSearchParams) => {
    appliedGraphViewKeyRef.current = graphViewUrlKey(params);
  }, []);
  return {
    requestedGraphView,
    layoutMode,
    setLayoutMode,
    spatialRotation,
    setSpatialRotation,
    spatialLevel,
    setSpatialLevel,
    markAppliedView,
  };
}

export type GraphViewState = ReturnType<typeof useGraphViewState>;

export function useSpatialGraphViewSync(
  view: GraphViewState,
  spatialProjection: SpatialGraphProjection | undefined,
  reducedMotion: boolean
) {
  const { layoutMode, requestedGraphView, spatialRotation, spatialLevel, markAppliedView } = view;
  const pathname = usePathname();
  const searchParams = useSearchParams();
  useEffect(() => {
    if (
      layoutMode !== "spatial" ||
      requestedGraphView.state.layoutMode !== "spatial" ||
      !spatialProjection
    ) {
      return;
    }
    const timeout = window.setTimeout(
      () => {
        // Rotation is view state, not navigation. A synchronous replaceState on
        // the live URL cannot land after a pending tour push and roll the step
        // back, which an async router.replace could under load.
        const currentParams = new URLSearchParams(window.location.search);
        const nextParams = writeGraphViewUrlState(
          currentParams,
          "spatial",
          spatialRotation,
          spatialProjection.frontDomainId,
          spatialLevel
        );
        if (nextParams.toString() === currentParams.toString()) return;
        markAppliedView(nextParams);
        window.history.replaceState(null, "", `${pathname}?${nextParams.toString()}`);
      },
      reducedMotion ? 0 : 160
    );
    return () => window.clearTimeout(timeout);
  }, [
    layoutMode,
    pathname,
    reducedMotion,
    requestedGraphView.state.layoutMode,
    searchParams,
    spatialProjection,
    spatialLevel,
    spatialRotation,
    markAppliedView,
  ]);
}
