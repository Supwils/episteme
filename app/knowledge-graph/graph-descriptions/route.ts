import { ALL_NODES } from "@/subjects/knowledge-graph/data/graph-data";

export const dynamic = "force-static";

export function GET() {
  return Response.json({
    v: 3,
    count: ALL_NODES.length,
    firstId: ALL_NODES[0]?.id ?? "",
    lastId: ALL_NODES.at(-1)?.id ?? "",
    descriptions: ALL_NODES.map((node) => node.description),
  });
}
