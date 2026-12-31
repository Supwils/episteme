import type { ReactNode } from "react";

type View = "map" | "atlas" | "graph" | "civilizations";

const labels = {
  map: "按年代阅读文明、城市与路线",
  civilizations: "查阅全部文明的六维评分与史实",
  atlas: "按时代阅读全部历史场景",
  graph: "按关系查阅事件与人物",
} satisfies Record<View, string>;

export function HistoryVisualization({ view, children }: { view: View; children: ReactNode }) {
  return (
    <>
      <p
        className={
          view === "atlas" || view === "civilizations"
            ? "mb-6! text-sm"
            : "mx-auto! max-w-4xl px-4! py-2! text-sm"
        }
      >
        <a href={`/human-history/reading/${view}`} className="text-fg-secondary underline">
          {labels[view]}
        </a>
      </p>
      <div className="history-visual-interactive" data-view={view}>
        {children}
      </div>
      <noscript>
        <style>{".history-visual-interactive { display: none }"}</style>
      </noscript>
    </>
  );
}
