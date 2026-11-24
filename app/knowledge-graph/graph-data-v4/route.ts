import { ALL_NODES, ALL_EDGES } from "@/subjects/knowledge-graph/data/graph-data";
import { packGraphData } from "@/subjects/knowledge-graph/lib/graph-wire";
import {
  graphDescriptionRevision,
  graphLayoutPositions,
} from "@/subjects/knowledge-graph/lib/graph-wire-server";

// The graph dataset is derived from the content tree via fs, so it must be
// computed server-side. Serving it as a force-static route handler keeps it
// out of the page's RSC payload AND the client JS bundle: it becomes one
// cacheable static JSON the client fetches once when the graph mounts.
// Edges are packed and the full graph's layout is precomputed here, at build
// time (the layout is deterministic) — see lib/graph-wire.ts.
export const dynamic = "force-static";

export function GET() {
  const revision = graphDescriptionRevision(ALL_NODES);
  const positions = graphLayoutPositions(ALL_NODES, ALL_EDGES);
  return Response.json(packGraphData(ALL_NODES, ALL_EDGES, revision, positions));
}
