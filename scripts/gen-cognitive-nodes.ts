/**
 * Emits complete node and edge snapshots after gen-links. Runtime catalogs
 * consume these independently instead of rebuilding the graph and scanning
 * source content on cold start. Node ordering and optional metadata are kept
 * intact so graph, orbit, summit and learning catalogs agree.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { ALL_NODES, ALL_EDGES } from "../subjects/knowledge-graph/data/graph-data.ts";
import type { CognitiveGraphNode } from "../subjects/knowledge-graph/data/cognitive-metadata.ts";

const nodes = ALL_NODES as CognitiveGraphNode[];

mkdirSync("generated", { recursive: true });
writeFileSync("generated/cognitive-nodes.json", JSON.stringify(nodes));
writeFileSync("generated/graph-edges.json", JSON.stringify(ALL_EDGES));
console.log(`✅ cognitive nodes → generated/cognitive-nodes.json (${nodes.length} nodes)`);
