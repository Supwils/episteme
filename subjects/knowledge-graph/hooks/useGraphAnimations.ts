"use client";

import { useCallback, useRef } from "react";
import type { GraphNode, GraphEdge } from "../data/types";
import type { GraphRenderer } from "@/lib/graph-engine";
import type { ForceLayout } from "@/lib/graph-engine";
import { MAX_ANIMATED_GRAPH_ELEMENTS } from "../lib/initial-render-policy";
import { animateAlpha, animateNodePositions } from "@/lib/graph-engine";
import { toRenderNodes, toRenderEdges, CLUSTER_CENTERS } from "../lib/constants";

type AnimationDeps = {
  activeDomains: Set<string>;
  spreadOffsetsRef: React.RefObject<Map<string, { x: number; y: number }>>;
  rendererRef: React.MutableRefObject<GraphRenderer | null>;
  layoutRef: React.MutableRefObject<ForceLayout | null>;
  positionsRef: React.MutableRefObject<Map<string, { x: number; y: number }>>;
  animFrameRef: React.MutableRefObject<number>;
  cancelAnimRef: React.MutableRefObject<(() => void) | null>;
  setClusterMode: React.Dispatch<React.SetStateAction<boolean>>;
  nodeDomainMap: Map<string, string>;
  pushRenderData: () => void;
  reducedMotion: boolean;
  searchMatchedIds: Set<string>;
  nodeDepth?: ReadonlyMap<string, number>;
  nodeImportance?: ReadonlyMap<string, number>;
};

export function useGraphAnimations(
  nodes: GraphNode[],
  edges: GraphEdge[],
  hoveredNodeId: string | null,
  selectedNodeId: string | null,
  deps: AnimationDeps
) {
  const {
    rendererRef,
    layoutRef,
    positionsRef,
    animFrameRef,
    cancelAnimRef,
    setClusterMode,
    nodeDomainMap,
    pushRenderData,
    reducedMotion,
    nodeDepth,
    nodeImportance,
  } = deps;

  const latest = useRef({ hoveredNodeId, selectedNodeId, deps });
  latest.current = { hoveredNodeId, selectedNodeId, deps };

  const handleDomainToggle = useCallback(
    (domain: string, activeDomains: Set<string>, nextDomains: Set<string>) => {
      const renderer = rendererRef.current;
      if (!renderer) return;
      cancelAnimRef.current?.();
      cancelAnimRef.current = null;
      // Hidden nodes have already left the render list. Dense graphs use one complete frame.
      if (
        !nextDomains.has(domain) ||
        activeDomains.has(domain) ||
        reducedMotion ||
        nodes.length + edges.length > MAX_ANIMATED_GRAPH_ELEMENTS
      )
        return;

      const affectedIds = nodes.filter((n) => n.domain === domain).map((n) => n.id);
      if (!affectedIds.length) return;
      cancelAnimRef.current = animateAlpha(affectedIds, 0, 1, 300, 12, (alphas) => {
        const current = latest.current;
        const rendered = toRenderNodes(
          nodes,
          positionsRef.current,
          current.hoveredNodeId,
          current.selectedNodeId,
          current.deps.activeDomains,
          current.deps.spreadOffsetsRef.current,
          current.deps.searchMatchedIds,
          nodeDepth,
          nodeImportance
        );
        for (const node of rendered) node.alpha *= alphas.get(node.id) ?? 1;
        renderer.render(
          rendered,
          toRenderEdges(
            edges,
            positionsRef.current,
            current.deps.activeDomains,
            nodeDomainMap,
            nodeDepth,
            nodeImportance,
            current.deps.spreadOffsetsRef.current
          )
        );
      });
    },
    [
      nodes,
      edges,
      nodeDomainMap,
      rendererRef,
      positionsRef,
      cancelAnimRef,
      reducedMotion,
      nodeDepth,
      nodeImportance,
    ]
  );

  const handleClusterToggle = useCallback(() => {
    const layout = layoutRef.current;
    const renderer = rendererRef.current;
    if (!layout || !renderer) return;

    cancelAnimRef.current?.();
    cancelAnimationFrame(animFrameRef.current);

    setClusterMode((prev) => {
      const next = !prev;
      const currentPositions = new Map(positionsRef.current);

      layout.updateConfig({
        clusterMode: next,
        clusterCenters: CLUSTER_CENTERS,
        clusterStrength: 0.5,
      });
      layout.restart();

      const steps = reducedMotion ? 1 : 60;
      for (let i = 0; i < steps; i++) layout.tick();
      const targetPositions = layout.getPositions();

      cancelAnimRef.current = animateNodePositions(
        currentPositions,
        targetPositions,
        500,
        (positions) => {
          positionsRef.current = positions;
          pushRenderData();
        }
      );

      return next;
    });
  }, [
    pushRenderData,
    reducedMotion,
    layoutRef,
    rendererRef,
    positionsRef,
    animFrameRef,
    cancelAnimRef,
    setClusterMode,
  ]);

  return { handleDomainToggle, handleClusterToggle };
}
