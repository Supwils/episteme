export const TRAVERSAL_NODES = [
  { id: 0, label: "A", x: 15, y: 18 },
  { id: 1, label: "B", x: 50, y: 12 },
  { id: 2, label: "C", x: 85, y: 18 },
  { id: 3, label: "D", x: 15, y: 50 },
  { id: 4, label: "E", x: 50, y: 50 },
  { id: 5, label: "F", x: 85, y: 50 },
  { id: 6, label: "G", x: 15, y: 84 },
  { id: 7, label: "H", x: 50, y: 90 },
  { id: 8, label: "I", x: 85, y: 84 },
] as const;

export const TRAVERSAL_EDGES = [
  [0, 1],
  [1, 2],
  [0, 3],
  [1, 4],
  [2, 5],
  [3, 4],
  [4, 5],
  [3, 6],
  [4, 7],
  [5, 8],
  [6, 7],
  [7, 8],
  [0, 4],
  [2, 4],
  [4, 8],
] as const;

export type TraversalMode = "bfs" | "dfs";
export type TraversalEvent =
  | { kind: "visit"; node: number }
  | { kind: "backtrack"; node: number; from: number }
  | { kind: "finish" };

export type TraversalFrame = {
  event: TraversalEvent;
  visited: readonly number[];
  frontier: readonly number[];
  parents: readonly (number | null)[];
  depth: readonly (number | null)[];
};

const NEIGHBOURS = TRAVERSAL_NODES.map(({ id }) =>
  TRAVERSAL_EDGES.flatMap(([a, b]) => (a === id ? [b] : b === id ? [a] : [])).sort((a, b) => a - b)
);

export function traversalFrames(mode: TraversalMode, start: number): TraversalFrame[] {
  const frames: TraversalFrame[] = [];
  const visited: number[] = [];
  const frontier: number[] = [];
  const parents = TRAVERSAL_NODES.map<number | null>(() => null);
  const depth = TRAVERSAL_NODES.map<number | null>(() => null);
  depth[start] = 0;

  function discover(parent: number, node: number) {
    parents[node] = parent;
    depth[node] = depth[parent]! + 1;
  }

  function record(event: TraversalEvent) {
    frames.push({
      event,
      visited: [...visited],
      frontier: [...frontier],
      parents: [...parents],
      depth: [...depth],
    });
  }

  function walk(node: number) {
    visited.push(node);
    frontier.push(node);
    record({ kind: "visit", node });
    for (const neighbour of NEIGHBOURS[node]!) {
      if (depth[neighbour] !== null) continue;
      discover(node, neighbour);
      walk(neighbour);
      record({ kind: "backtrack", node, from: neighbour });
    }
    frontier.pop();
  }

  if (mode === "bfs") {
    frontier.push(start);
    while (frontier.length) {
      const node = frontier.shift()!;
      visited.push(node);
      for (const neighbour of NEIGHBOURS[node]!) {
        if (depth[neighbour] !== null) continue;
        discover(node, neighbour);
        frontier.push(neighbour);
      }
      record({ kind: "visit", node });
    }
  } else {
    walk(start);
  }

  record({ kind: "finish" });
  return frames;
}

export function traversalPath(frame: TraversalFrame, target: number): number[] {
  if (frame.depth[target] == null) return [];
  const path: number[] = [];
  for (let node: number | null = target; node !== null; node = frame.parents[node] ?? null) {
    path.push(node);
  }
  return path.reverse();
}
