"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { LoadingSpinner } from "@/components/ui";
import {
  decodeGraphDescriptions,
  GRAPH_DATA_URL,
  GRAPH_DESCRIPTIONS_URL,
  readGraphDescriptions,
  unpackGraphData,
} from "@/subjects/knowledge-graph/lib/graph-wire";
import { GraphDescriptionsContext } from "@/subjects/knowledge-graph/lib/graph-descriptions-context";

const KnowledgeGraph = dynamic(
  () =>
    import("@/subjects/knowledge-graph/components/KnowledgeGraph").then((m) => m.KnowledgeGraph),
  {
    ssr: false,
    loading: () => (
      <div
        className="bg-bg-deep flex h-screen w-full items-center justify-center"
        role="status"
        aria-live="polite"
      >
        <LoadingSpinner size="md" color="indigo" label="正在加载知识图谱…" />
      </div>
    ),
  }
);

type GraphData = ReturnType<typeof unpackGraphData>;

// Static fetches keep graph data out of the page's RSC payload and JS bundle.
export function KnowledgeGraphClient() {
  const [data, setData] = useState<GraphData | null>(null);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [descriptions, setDescriptions] = useState<ReadonlyMap<string, string> | null>(null);
  const handleReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    const controller = new AbortController();
    fetch(GRAPH_DATA_URL, { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw new Error(`graph-data ${r.status}`);
        return r.json();
      })
      .then((d: Parameters<typeof unpackGraphData>[0]) => {
        if (!controller.signal.aborted) setData(unpackGraphData(d));
      })
      .catch(() => {
        // An HTTP or parse failure must not masquerade as an empty graph.
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, []);

  // Descriptions only feed tooltips, the panel and search, so they are fetched
  // after the first layout draws — parsing them mid-layout delayed first paint.
  // A failure leaves them empty rather than failing the graph.
  useEffect(() => {
    if (!ready || !data) return;
    const controller = new AbortController();
    fetch(GRAPH_DESCRIPTIONS_URL, { signal: controller.signal })
      .then((response) => (response.ok ? response.arrayBuffer() : null))
      .then((bytes) => {
        if (!bytes || controller.signal.aborted) return;
        setDescriptions(
          readGraphDescriptions(data.nodes, data.revision, decodeGraphDescriptions(bytes))
        );
      })
      .catch(() => {});
    return () => controller.abort();
  }, [data, ready]);

  if (failed) {
    return (
      <div className="bg-bg-deep flex h-screen w-full items-center justify-center" role="alert">
        <p className="text-fg-secondary text-sm">
          知识图谱数据暂时无法加载。
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="text-accent-gold ml-2 underline underline-offset-4"
          >
            重试
          </button>
        </p>
      </div>
    );
  }

  if (!data) {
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

  return (
    <GraphDescriptionsContext.Provider value={descriptions}>
      <div className="knowledge-graph-page">
        <KnowledgeGraph
          nodes={data.nodes}
          edges={data.edges}
          initialPositions={data.initialPositions}
          onReady={handleReady}
        />
      </div>
    </GraphDescriptionsContext.Provider>
  );
}
