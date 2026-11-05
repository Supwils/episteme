import type { GraphEdge } from "./graph-engine";
import GRAPH_EDGES from "@/generated/graph-edges.json";

// Generated alongside cognitive nodes: runtime consumers never build the graph.
export const KNOWLEDGE_EDGES = GRAPH_EDGES as GraphEdge[];
