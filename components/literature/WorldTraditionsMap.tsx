"use client";

import { useMemo, useState } from "react";
import { WorldPointMap } from "@/components/domain/WorldPointMap";
import {
  TRADITION_EPOCHS,
  TRADITION_NODES,
  traditionsInEpoch,
  type TraditionEpoch,
} from "@/lib/literature/world-traditions-map";

export function WorldTraditionsMap() {
  const [epoch, setEpoch] = useState<TraditionEpoch>("ancient");
  const visible = useMemo(() => traditionsInEpoch(epoch), [epoch]);
  const [activeId, setActiveId] = useState(visible[0]?.id ?? "homer");
  const active = visible.find((node) => node.id === activeId) ?? visible[0] ?? TRADITION_NODES[0]!;

  return (
    <div className="border-border-faint bg-bg-near rounded-2xl border p-5 sm:p-6">
      <WorldPointMap
        name="世界文学传统"
        points={visible}
        activeId={active.id}
        onSelect={setActiveId}
      />
      <div className="mb-3 flex flex-wrap gap-2">
        {TRADITION_EPOCHS.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === epoch}
            onClick={() => {
              if (item.id === epoch) return;
              setEpoch(item.id);
              const next = traditionsInEpoch(item.id)[0];
              if (next) setActiveId(next.id);
            }}
            className={`rounded-full border px-3 py-1.5 text-[12px] ${
              item.id === epoch
                ? "border-fg-secondary text-fg-primary bg-bg-elevated"
                : "border-border-faint text-fg-muted"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="mb-4 flex flex-wrap gap-2">
        {visible.map((node) => (
          <button
            key={node.id}
            type="button"
            aria-pressed={node.id === active.id}
            onClick={() => setActiveId(node.id)}
            className={`rounded-full border px-3 py-1.5 text-[12px] ${
              node.id === active.id
                ? "border-fg-secondary text-fg-primary bg-bg-elevated"
                : "border-border-faint text-fg-muted"
            }`}
          >
            {node.label}
          </button>
        ))}
      </div>
      <p className="text-fg-secondary text-[14.5px] leading-relaxed">{active.note}</p>
    </div>
  );
}
