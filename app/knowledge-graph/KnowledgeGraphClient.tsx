"use client";

import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { LoadingSpinner } from "@/components/ui";
import {
  decodeGraphDescriptions,
  GRAPH_DATA_URL,
  GRAPH_DESCRIPTIONS_URL,
  isPackedGraphDescriptions,
  readGraphDescriptions,
  unpackGraphData,
} from "@/subjects/knowledge-graph/lib/graph-wire";
import { requestsFullGraph } from "@/subjects/knowledge-graph/lib/graph-href";
import { withDegrees } from "@/subjects/knowledge-graph/lib/constants";
import { GraphDescriptionsContext } from "@/subjects/knowledge-graph/lib/graph-descriptions-context";

type GraphData = ReturnType<typeof unpackGraphData>;
type GraphViewportProps = { data: GraphData | null; onReady: () => void };

function GraphLoading() {
  return (
    <div
      className="bg-bg-deep flex h-screen w-full items-center justify-center"
      role="status"
      aria-live="polite"
    >
      <LoadingSpinner size="md" color="indigo" label="正在加载知识图谱…" />
    </div>
  );
}

// Load the viewport bundle alongside the graph data. The canvas itself still
// mounts only once the full graph and its build-time layout are available.
const GraphViewport = dynamic<GraphViewportProps>(
  () =>
    import("@/subjects/knowledge-graph/components/KnowledgeGraph").then(({ KnowledgeGraph }) => {
      return function GraphViewport({ data, onReady }: GraphViewportProps) {
        if (!data) return <GraphLoading />;
        return (
          <div className="knowledge-graph-page">
            <KnowledgeGraph
              nodes={data.nodes}
              edges={data.edges}
              initialPositions={data.initialPositions}
              onReady={onReady}
            />
          </div>
        );
      };
    }),
  { ssr: false, loading: GraphLoading }
);

const GRAPH_REQUEST_TIMEOUT_MS = 30_000;

/** The subject map by default; the canvas and its data load only for an address that asks for them. */
export function KnowledgeGraphClient({ subjectMap }: { subjectMap: ReactNode }) {
  return requestsFullGraph(new URLSearchParams(useSearchParams())) ? <FullGraph /> : subjectMap;
}

// Static fetches keep graph data out of the page's RSC payload and JS bundle.
export function FullGraph() {
  const [data, setData] = useState<GraphData | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [ready, setReady] = useState(false);
  const [descriptions, setDescriptions] = useState<ReadonlyMap<string, string> | null>(null);
  const handleReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    const controller = new AbortController();
    let settled = false;
    const timeout = window.setTimeout(() => {
      if (settled) return;
      controller.abort();
      setFailed(true);
    }, GRAPH_REQUEST_TIMEOUT_MS);
    fetch(GRAPH_DATA_URL, {
      signal: controller.signal,
      cache: attempt === 0 ? "default" : "no-cache",
    })
      .then((r) => {
        if (!r.ok) throw new Error(`graph-data ${r.status}`);
        return r.json();
      })
      .then((d: Parameters<typeof unpackGraphData>[0]) => {
        if (settled || controller.signal.aborted) return;
        settled = true;
        window.clearTimeout(timeout);
        const graph = unpackGraphData(d);
        setData({ ...graph, nodes: withDegrees(graph.nodes, graph.edges) });
        setFailed(false);
      })
      .catch(() => {
        // An HTTP or parse failure must not masquerade as an empty graph.
        if (!settled && !controller.signal.aborted) setFailed(true);
      })
      .finally(() => window.clearTimeout(timeout));
    return () => {
      settled = true;
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [attempt]);

  // Descriptions only feed tooltips, the panel and search, so they are fetched
  // after the first layout draws — parsing them mid-layout delayed first paint.
  // A failure leaves them empty rather than failing the graph.
  useEffect(() => {
    if (!ready || !data) return;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), GRAPH_REQUEST_TIMEOUT_MS);
    const fetchDescriptions = (cache: RequestCache) =>
      fetch(GRAPH_DESCRIPTIONS_URL, { signal: controller.signal, cache })
        .then((response) => (response.ok ? response.arrayBuffer() : null))
        .then((bytes) =>
          bytes && !controller.signal.aborted ? decodeGraphDescriptions(bytes) : null
        );

    fetchDescriptions("default")
      .then((packed) => {
        if (
          !controller.signal.aborted &&
          (!packed || (packed.revision !== data.revision && isPackedGraphDescriptions(packed)))
        ) {
          return fetchDescriptions("no-cache");
        }
        return packed;
      })
      .then((packed) => {
        if (packed && !controller.signal.aborted) {
          setDescriptions(readGraphDescriptions(data.nodes, data.revision, packed));
        }
      })
      .catch(() => {})
      .finally(() => window.clearTimeout(timeout));
    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [data, ready]);

  if (failed) {
    return (
      <div className="bg-bg-deep flex h-screen w-full items-center justify-center" role="alert">
        <p className="text-fg-secondary text-sm">
          知识图谱数据暂时无法加载。
          <button
            type="button"
            onClick={() => {
              setFailed(false);
              setAttempt((current) => current + 1);
            }}
            className="text-accent-gold ml-2 underline underline-offset-4"
          >
            重试
          </button>
        </p>
      </div>
    );
  }

  return (
    <GraphDescriptionsContext.Provider value={descriptions}>
      <h1 className="sr-only">知识图谱</h1>
      <GraphViewport data={data} onReady={handleReady} />
    </GraphDescriptionsContext.Provider>
  );
}
