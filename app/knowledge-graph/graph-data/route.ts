import { ALL_EDGES, ALL_NODES } from "@/subjects/knowledge-graph/data/graph-data";
import {
  graphLayoutPositions,
  packLegacyGraphData,
} from "@/subjects/knowledge-graph/lib/graph-wire-server";

export const dynamic = "force-static";

// Keep serving tabs that still have the v3 client loaded across the rollout.
export function GET() {
  const positions = graphLayoutPositions(ALL_NODES, ALL_EDGES);
  return Response.json(packLegacyGraphData(ALL_NODES, ALL_EDGES, positions));
}
