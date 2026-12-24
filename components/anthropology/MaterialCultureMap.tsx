"use client";

import { useState } from "react";
import { WorldPointMap } from "@/components/domain/WorldPointMap";
import { MATERIAL_REGIONS, type MaterialRegionId } from "@/lib/anthropology/material-regions";

export function MaterialCultureMap() {
  const [activeId, setActiveId] = useState<MaterialRegionId>("andes");
  const active = MATERIAL_REGIONS.find((item) => item.id === activeId)!;

  return (
    <div className="border-border-faint bg-bg-near rounded-2xl border p-5 sm:p-6">
      <WorldPointMap
        name="物质文化分布"
        points={MATERIAL_REGIONS}
        activeId={activeId}
        onSelect={(id) => setActiveId(id as MaterialRegionId)}
      />
      <p className="text-fg-primary mb-1 text-[15px] font-medium">{active.label}</p>
      <p className="text-fg-secondary text-[14.5px] leading-relaxed">{active.note}</p>
    </div>
  );
}
