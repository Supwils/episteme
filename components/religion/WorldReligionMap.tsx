"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { WorldPointMap } from "@/components/domain/WorldPointMap";
import { EPOCH_LABELS, traditionsInEpoch, type EpochId } from "@/lib/religion/world-map-data";
import { LabChip } from "./LabChip";

export function WorldReligionMap() {
  const [epoch, setEpoch] = useState<EpochId>("ancient");
  const visible = traditionsInEpoch(epoch);
  const [selectedId, setSelectedId] = useState(visible[0]!.id);
  const selected = useMemo(() => {
    const hit = visible.find((node) => node.id === selectedId);
    return hit ?? visible[0]!;
  }, [selectedId, visible]);

  return (
    <div className="border-border-faint bg-bg-near rounded-2xl border p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap gap-2">
        {EPOCH_LABELS.map((item) => (
          <LabChip
            key={item.id}
            pressed={item.id === epoch}
            onClick={() => {
              if (item.id === epoch) return;
              setEpoch(item.id);
              const next = traditionsInEpoch(item.id)[0];
              if (next) setSelectedId(next.id);
            }}
          >
            {item.label}
          </LabChip>
        ))}
      </div>
      <WorldPointMap
        name="世界宗教传统"
        points={visible}
        activeId={selected.id}
        onSelect={setSelectedId}
      />
      <ul className="grid gap-2 sm:grid-cols-2">
        {visible.map((node) => (
          <li key={node.id}>
            <button
              type="button"
              aria-label={node.label}
              aria-pressed={node.id === selected.id}
              onClick={() => setSelectedId(node.id)}
              className="border-border-faint text-fg-primary w-full rounded-xl border px-3 py-2 text-left text-[13.5px]"
            >
              {node.label}
              <span className="text-fg-muted mt-1 block text-[12px]">{node.region}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="border-border-faint mt-4 rounded-xl border p-4" aria-live="polite">
        <p className="text-fg-primary text-[14.5px] leading-relaxed">{selected.note}</p>
        <p className="mt-3 text-[13.5px]">
          <Link href={selected.href} className="text-accent-gold hover:underline">
            {selected.hrefLabel} →
          </Link>
        </p>
      </div>
    </div>
  );
}
