"use client";

import { useState, useRef, useEffect, useMemo, useCallback, useContext } from "react";
import type { GraphNode, GraphEdge } from "../data/types";
import type { GraphRenderer, HighlightState, RenderConfig } from "@/lib/graph-engine";
import type { ForceLayout } from "@/lib/graph-engine";
import { buildAdjacency, findShortestPath } from "@/lib/graph-engine";
import { searchNodes } from "@/lib/graph-engine";
import type { GroupedSearchResult } from "../components/GraphFilterBar";
import type { GraphA11yAnnouncerProps } from "../components/GraphA11yAnnouncer";
import {
  DOMAIN_COLORS,
  NODE_RADIUS,
  EDGE_COLOR,
  BG_COLOR,
  LABEL_FONT,
  LABEL_COLOR,
  HIGHLIGHT_COLOR,
  NODE_TYPE_LABELS,
  ALL_DOMAINS,
  computeNodeCounts,
  computeEdgeCounts,
} from "../lib/constants";
import { buildPrimaryPrerequisitePath } from "../data/cognitive-metadata";
import { GraphDescriptionsContext } from "../lib/graph-descriptions-context";

/** Relationship label for `${source}|${target}` (either direction). */
export type EdgeLabelLookup = { get(key: string): string | undefined };

const EMPTY_EMPHASIZED_IDS: ReadonlySet<string> = new Set();
const EMPTY_PATH: string[] = [];
// Deferred descriptions must not invalidate canvas highlights when search is idle.
const EMPTY_SEARCH_RESULTS: Readonly<ReturnType<typeof searchNodes>> = [];

type ConnectionPath =
  | { kind: "manual"; startId: string; endId: string }
  | { kind: "tour"; nodes: string[] };

export function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window === "undefined" ? false : window.matchMedia("(max-width: 768px)").matches
  );
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return isMobile;
}

export function useGraphState(
  nodes: GraphNode[],
  edges: GraphEdge[],
  isMobile: boolean,
  emphasizedNodeIds: ReadonlySet<string> = EMPTY_EMPHASIZED_IDS,
  emphasizedEdgeKeys: ReadonlySet<string> = EMPTY_EMPHASIZED_IDS,
  enablePrerequisitePath = false,
  crossDomainOnly = false
) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<GraphRenderer | null>(null);
  const layoutRef = useRef<ForceLayout | null>(null);
  const positionsRef = useRef<Map<string, { x: number; y: number }>>(new Map());
  const animFrameRef = useRef<number>(0);
  const cancelAnimRef = useRef<(() => void) | null>(null);
  const spreadOffsetsRef = useRef<Map<string, { x: number; y: number }>>(new Map());

  const [isLoading, setIsLoading] = useState(true);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [requestedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [activeDomains, setActiveDomains] = useState<Set<string>>(() => new Set(ALL_DOMAINS));
  const [searchQuery, setSearchQuery] = useState("");
  const [zoom, setZoom] = useState(1);
  const [offsetX, setOffsetX] = useState(0);
  const [offsetY, setOffsetY] = useState(0);
  const [clusterMode, setClusterMode] = useState(false);
  const [announcerProps, setAnnouncerProps] = useState<Partial<GraphA11yAnnouncerProps>>({});
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [showMinimap, setShowMinimap] = useState(!isMobile);
  const [tooltipNode, setTooltipNode] = useState<GraphNode | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const [connectionPath, setConnectionPath] = useState<ConnectionPath | null>(null);
  const descriptions = useContext(GraphDescriptionsContext);

  const renderConfig = useMemo<RenderConfig>(
    () => ({
      nodeRadius: Object.fromEntries(
        Object.entries(NODE_RADIUS).map(([k, v]) => [k, isMobile ? v * 1.5 : v])
      ),
      domainColors: DOMAIN_COLORS,
      edgeColor: EDGE_COLOR,
      backgroundColor: BG_COLOR,
      labelFont: LABEL_FONT,
      labelColor: LABEL_COLOR,
      highlightColor: HIGHLIGHT_COLOR,
    }),
    [isMobile]
  );

  const nodeMap = useMemo(() => {
    const map = new Map<string, GraphNode>();
    for (const node of nodes) map.set(node.id, node);
    return map;
  }, [nodes]);

  const nodeDomainMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const node of nodes) map.set(node.id, node.domain);
    return map;
  }, [nodes]);

  const filteredNodes = useMemo(
    () => nodes.filter((node) => activeDomains.has(node.domain)),
    [nodes, activeDomains]
  );
  const filteredEdges = useMemo(
    () =>
      edges.filter(({ source, target }) => {
        const sourceDomain = nodeDomainMap.get(source);
        const targetDomain = nodeDomainMap.get(target);
        return (
          sourceDomain !== undefined &&
          targetDomain !== undefined &&
          activeDomains.has(sourceDomain) &&
          activeDomains.has(targetDomain) &&
          (!crossDomainOnly || sourceDomain !== targetDomain)
        );
      }),
    [activeDomains, crossDomainOnly, edges, nodeDomainMap]
  );
  const isNodeVisible = useCallback(
    (id: string) => {
      const domain = nodeDomainMap.get(id);
      return domain !== undefined && activeDomains.has(domain);
    },
    [activeDomains, nodeDomainMap]
  );
  const selectedNodeId = requestedNodeId && isNodeVisible(requestedNodeId) ? requestedNodeId : null;
  const selectedNode = selectedNodeId ? (nodeMap.get(selectedNodeId) ?? null) : null;

  useEffect(() => {
    if (requestedNodeId && !selectedNodeId) setSelectedNodeId(null);
  }, [requestedNodeId, selectedNodeId]);

  // Scope the candidates before ranking so hidden matches cannot take visible slots.
  const searchRaw = useMemo(() => {
    if (!searchQuery.trim()) return EMPTY_SEARCH_RESULTS;
    return searchNodes(searchQuery, filteredNodes, { maxResults: 30, descriptions });
  }, [filteredNodes, searchQuery, descriptions]);

  const searchResults = useMemo<GroupedSearchResult[]>(() => {
    const grouped = new Map<GraphNode["domain"], GroupedSearchResult>();
    for (const result of searchRaw.slice(0, 12)) {
      const domain = result.node.domain;
      let group = grouped.get(domain);
      if (!group) {
        group = { domain, items: [] };
        grouped.set(domain, group);
      }
      group.items.push({
        node: {
          id: result.node.id,
          label: result.node.label,
          domain: result.node.domain,
          type: result.node.type,
        },
        score: result.score,
        matchField: result.matchField,
      });
    }
    return Array.from(grouped.values());
  }, [searchRaw]);

  const searchMatchedIds = useMemo<Set<string>>(() => {
    const matched = new Set(emphasizedNodeIds);
    for (const result of searchRaw) matched.add(result.node.id);
    return matched;
  }, [emphasizedNodeIds, searchRaw]);

  // Tours can cross the reader's domain filters. Build that adjacency only on demand.
  const getTourAdjacency = useMemo(() => {
    let adjacency: ReturnType<typeof buildAdjacency> | null = null;
    return () => (adjacency ??= buildAdjacency(edges));
  }, [edges]);

  // Lookup for the relationship label on the edge between two nodes (both
  // directions). This is the "why" behind a connection — populated for the
  // hand-authored edges, empty for auto-generated wiki-reference edges.
  // Built on first lookup: only a found path reads it, and walking every edge
  // at mount was one of the larger blocks of main-thread work on slow CPUs.
  const edgeLabelMap = useMemo<EdgeLabelLookup>(() => {
    let map: Map<string, string> | null = null;
    return {
      get(key) {
        if (!map) {
          map = new Map();
          for (const edge of edges) {
            if (!edge.label) continue;
            map.set(`${edge.source}|${edge.target}`, edge.label);
            map.set(`${edge.target}|${edge.source}`, edge.label);
          }
        }
        return map.get(key);
      },
    };
  }, [edges]);

  const manualPath = connectionPath?.kind === "manual" ? connectionPath : null;
  const tourPath = connectionPath?.kind === "tour" ? connectionPath.nodes : null;
  const pathEndpointsVisible =
    manualPath === null || (isNodeVisible(manualPath.startId) && isNodeVisible(manualPath.endId));
  const pathResult = useMemo(() => {
    if (!manualPath || !pathEndpointsVisible) return tourPath;
    return findShortestPath(manualPath.startId, manualPath.endId, buildAdjacency(filteredEdges));
  }, [filteredEdges, manualPath, pathEndpointsVisible, tourPath]);

  const handlePathFind = useCallback(
    (startId: string, endId: string) => {
      if (startId !== endId && isNodeVisible(startId) && isNodeVisible(endId)) {
        setConnectionPath({ kind: "manual", startId, endId });
      }
    },
    [isNodeVisible]
  );

  // The story remains available when its visible waypoints cannot form a single chain.
  const handleTourSelect = useCallback(
    (waypoints: string[]) => {
      const present = waypoints.filter((id) => nodeMap.has(id));
      const full: string[] = [];
      for (let i = 0; i < present.length - 1; i++) {
        const seg = findShortestPath(present[i]!, present[i + 1]!, getTourAdjacency());
        if (!seg) {
          setConnectionPath(null);
          return;
        }
        const piece = full.length === 0 ? seg : seg.slice(1);
        full.push(...piece);
      }
      setConnectionPath(full.length > 1 ? { kind: "tour", nodes: full } : null);
    },
    [getTourAdjacency, nodeMap]
  );

  const handlePathClear = useCallback(() => {
    setConnectionPath(null);
  }, []);

  const prerequisitePathIds = useMemo(
    () =>
      enablePrerequisitePath && selectedNodeId
        ? buildPrimaryPrerequisitePath(selectedNodeId, nodes)
        : [],
    [enablePrerequisitePath, nodes, selectedNodeId]
  );
  const prerequisitePathNodes = useMemo(
    () => prerequisitePathIds.flatMap((id) => (nodeMap.has(id) ? [nodeMap.get(id)!] : [])),
    [nodeMap, prerequisitePathIds]
  );
  const activePath = manualPath
    ? (pathResult ?? EMPTY_PATH)
    : prerequisitePathIds.length > 1
      ? prerequisitePathIds
      : (tourPath ?? EMPTY_PATH);

  const connectedEdges = useMemo<GraphEdge[]>(() => {
    if (!selectedNodeId) return [];
    return filteredEdges.filter((e) => e.source === selectedNodeId || e.target === selectedNodeId);
  }, [selectedNodeId, filteredEdges]);

  const connectedNodes = useMemo<GraphNode[]>(() => {
    const ids = new Set(
      connectedEdges.map(({ source, target }) => (source === selectedNodeId ? target : source))
    );
    return ids.size ? filteredNodes.filter(({ id }) => ids.has(id)) : [];
  }, [connectedEdges, filteredNodes, selectedNodeId]);

  const highlightState = useMemo<HighlightState>(() => {
    const hasPath = activePath.length > 1;
    if (
      !selectedNodeId &&
      !hasPath &&
      emphasizedNodeIds.size === 0 &&
      emphasizedEdgeKeys.size === 0
    ) {
      return { nodeIds: new Set(), edgeKeys: new Set(), pathNodes: [], dimAlpha: 1 };
    }
    const highlightedNodeIds = new Set(emphasizedNodeIds);
    const highlightedEdgeKeys = new Set(emphasizedEdgeKeys);
    if (selectedNodeId) {
      highlightedNodeIds.add(selectedNodeId);
      for (const node of connectedNodes) highlightedNodeIds.add(node.id);
      for (const edge of connectedEdges) {
        highlightedEdgeKeys.add(`${edge.source}->${edge.target}`);
      }
    }
    if (hasPath) {
      for (let i = 0; i < activePath.length - 1; i++) {
        highlightedEdgeKeys.add(`${activePath[i]}->${activePath[i + 1]}`);
        highlightedEdgeKeys.add(`${activePath[i + 1]}->${activePath[i]}`);
      }
      for (const id of activePath) highlightedNodeIds.add(id);
    }
    return {
      nodeIds: highlightedNodeIds,
      edgeKeys: highlightedEdgeKeys,
      pathNodes: activePath,
      dimAlpha: 0.3,
    };
  }, [
    selectedNodeId,
    connectedEdges,
    connectedNodes,
    activePath,
    emphasizedNodeIds,
    emphasizedEdgeKeys,
  ]);

  const nodeCounts = useMemo(() => computeNodeCounts(nodes, activeDomains), [nodes, activeDomains]);

  const edgeCounts = useMemo(() => computeEdgeCounts(filteredEdges), [filteredEdges]);

  // Recompute once the force layout has populated positions (isLoading flips
  // false after positionsRef is filled). With an empty-deps array this used to
  // run only at mount on an empty Map, leaving Infinity bounds → NaN minimap.
  const worldBounds = useMemo(() => {
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    for (const pos of positionsRef.current.values()) {
      if (pos.x < minX) minX = pos.x;
      if (pos.x > maxX) maxX = pos.x;
      if (pos.y < minY) minY = pos.y;
      if (pos.y > maxY) maxY = pos.y;
    }
    const pad = 200;
    // Positions not laid out yet — return a finite default so the minimap math
    // (worldWidth = maxX - minX) never produces NaN.
    if (!Number.isFinite(minX)) {
      return { minX: -2000, maxX: 2000, minY: -2000, maxY: 2000 };
    }
    return {
      minX: minX - pad,
      maxX: maxX + pad,
      minY: minY - pad,
      maxY: maxY + pad,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoading, nodes]);

  const viewport = useMemo(() => {
    const renderer = rendererRef.current;
    if (!renderer) return { x: 0, y: 0, width: 1, height: 1 };
    const tl = renderer.screenToWorld(0, 0);
    const br = renderer.screenToWorld(
      containerRef.current?.clientWidth ?? 800,
      containerRef.current?.clientHeight ?? 600
    );
    return { x: tl.x, y: tl.y, width: br.x - tl.x, height: br.y - tl.y };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zoom, offsetX, offsetY]);

  const minimapNodes = useMemo(
    () =>
      filteredNodes.map((n) => ({
        x: positionsRef.current.get(n.id)?.x ?? 0,
        y: positionsRef.current.get(n.id)?.y ?? 0,
        domain: n.domain,
      })),
    [filteredNodes]
  );

  const hoveredNodeConnectedCount = useMemo(() => {
    if (!hoveredNodeId) return 0;
    let count = 0;
    for (const edge of filteredEdges) {
      if (edge.source === hoveredNodeId || edge.target === hoveredNodeId) count++;
    }
    return count;
  }, [hoveredNodeId, filteredEdges]);

  useEffect(() => {
    if (selectedNode) {
      setAnnouncerProps((prev) => ({
        ...prev,
        selectedLabel: selectedNode.label,
        selectedType: NODE_TYPE_LABELS[selectedNode.type],
        selectedDomain: selectedNode.domain,
      }));
    }
  }, [selectedNode]);

  useEffect(() => {
    const count = filteredNodes.length;
    if (!isLoading) {
      setAnnouncerProps((prev) => ({
        ...prev,
        nodeCount: nodes.length,
        edgeCount: edges.length,
        filteredNodeCount: count !== nodes.length ? count : null,
      }));
    }
  }, [filteredNodes.length, nodes.length, edges.length, isLoading]);

  return {
    canvasRef,
    containerRef,
    rendererRef,
    layoutRef,
    positionsRef,
    animFrameRef,
    cancelAnimRef,
    spreadOffsetsRef,
    isLoading,
    setIsLoading,
    hoveredNodeId,
    setHoveredNodeId,
    selectedNodeId,
    setSelectedNodeId,
    activeDomains,
    setActiveDomains,
    searchQuery,
    setSearchQuery,
    zoom,
    setZoom,
    offsetX,
    setOffsetX,
    offsetY,
    setOffsetY,
    clusterMode,
    setClusterMode,
    announcerProps,
    cursorPos,
    setCursorPos,
    showMinimap,
    setShowMinimap,
    tooltipNode,
    setTooltipNode,
    tooltipPos,
    setTooltipPos,
    renderConfig,
    nodeMap,
    nodeDomainMap,
    searchResults,
    searchMatchedIds,
    filteredNodes,
    filteredEdges,
    selectedNode,
    connectedNodes,
    connectedEdges,
    prerequisitePathNodes,
    highlightState,
    nodeCounts,
    edgeCounts,
    worldBounds,
    viewport,
    minimapNodes,
    hoveredNodeConnectedCount,
    pathStartId: manualPath?.startId ?? null,
    pathEndId: manualPath?.endId ?? null,
    pathEndpointsVisible,
    pathResult,
    handlePathFind,
    handlePathClear,
    handleTourSelect,
    edgeLabelMap,
  };
}
