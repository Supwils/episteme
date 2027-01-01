"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { LoadingSpinner } from "@/components/ui";
import type { HistoryGraphProps } from "@/subjects/history/components/history-graph/HistoryGraph";

const HistoryGraph = dynamic<HistoryGraphProps>(
  () =>
    import("@/subjects/history/components/history-graph/HistoryGraph").then((mod) => ({
      default: mod.HistoryGraph,
    })),
  {
    ssr: false,
    loading: () => (
      <div className="bg-bg-deep flex h-screen w-screen items-center justify-center">
        <LoadingSpinner size="md" color="amber" label="正在计算历史图谱布局…" />
      </div>
    ),
  }
);

type GraphData = {
  nodes: HistoryGraphProps["nodes"];
  edges: HistoryGraphProps["edges"];
  filterOptions: HistoryGraphProps["filterOptions"];
};

export default function GraphClient() {
  const [data, setData] = useState<GraphData | "failed" | null>(null);

  useEffect(() => {
    let cancelled = false;
    import("@/subjects/history/lib/graph-data")
      .then((mod) => {
        if (cancelled) return;
        setData({
          nodes: mod.buildHistoryNodes(),
          edges: mod.buildHistoryEdges(),
          filterOptions: {
            eras: mod.getUniqueEras(),
            regions: mod.getUniqueRegions(),
            categories: mod.getUniqueCategories(),
          },
        });
      })
      .catch(() => {
        if (!cancelled) setData("failed");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (data === "failed") {
    return (
      <p role="alert" className="px-4 py-6">
        关系图谱数据未能载入。{" "}
        <button type="button" onClick={() => window.location.reload()} className="underline">
          重新载入
        </button>
      </p>
    );
  }

  if (!data) {
    return (
      <div className="bg-bg-deep flex h-screen w-screen items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 rounded-full border-2 border-amber-500/20 border-t-amber-400 motion-safe:animate-spin" />
          <p className="text-fg-muted text-sm">正在加载历史数据…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen">
      <HistoryGraph nodes={data.nodes} edges={data.edges} filterOptions={data.filterOptions} />
    </div>
  );
}
