import {
  buildHistoryEdges,
  buildHistoryNodes,
  type HistoryGraphEdge,
} from "@/subjects/history/lib/graph-data";
import { resolveNodeUrl } from "@/subjects/history/lib/history-node-url";
import { HistoryReadingPage } from "../../components/HistoryReadingPage";

export const metadata = { title: "历史关系图谱文字版 — 人类历史" };

const groups: Record<HistoryGraphEdge["type"], string> = {
  "era-seq": "时代顺序",
  "era-event": "时代与事件",
  "era-figure": "时代与人物",
  "figure-event": "人物与相关事件",
  temporal: "同一地区年代相近的事件",
};

export default function GraphReadingPage() {
  const nodes = new Map(buildHistoryNodes().map((node) => [node.id, node]));
  const edges = buildHistoryEdges();
  return (
    <HistoryReadingPage title="历史关系图谱文字版" href="/human-history/graph">
      {Object.entries(groups).map(([type, label]) => (
        <details key={type} open={type === "era-seq"} className="border-border-faint border-b">
          <summary className="cursor-pointer font-semibold">{label}</summary>
          <ul>
            {edges
              .filter((edge) => edge.type === type)
              .map((edge) => {
                const from = nodes.get(edge.source)!;
                const to = nodes.get(edge.target)!;
                return (
                  <li key={edge.source + "/" + edge.target}>
                    <a className="underline" href={resolveNodeUrl(from)}>
                      {from.label}
                    </a>
                    {" · "}
                    <a className="underline" href={resolveNodeUrl(to)}>
                      {to.label}
                    </a>
                  </li>
                );
              })}
          </ul>
        </details>
      ))}
    </HistoryReadingPage>
  );
}
