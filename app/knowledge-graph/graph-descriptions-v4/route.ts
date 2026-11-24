import { ALL_NODES } from "@/subjects/knowledge-graph/data/graph-data";
import {
  encodeGraphDescriptions,
  graphDescriptionRevision,
} from "@/subjects/knowledge-graph/lib/graph-wire-server";

// Use a text media type with an explicit charset so HTTP compression applies
// and JSON consumers do not mistake the UTF-16LE bytes for UTF-8.
export const dynamic = "force-static";

export function GET() {
  const revision = graphDescriptionRevision(ALL_NODES);
  return new Response(encodeGraphDescriptions(ALL_NODES, revision), {
    headers: { "Content-Type": "text/plain; charset=utf-16le" },
  });
}
