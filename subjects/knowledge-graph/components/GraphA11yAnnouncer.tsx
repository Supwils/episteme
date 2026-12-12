"use client";

import type { GraphNode } from "../data/types";
import { DOMAIN_META } from "./detail-panel/constants";

export type GraphA11yAnnouncerProps = {
  loading?: boolean;
  nodeCount: number;
  edgeCount: number;
  focusedLabel?: string;
  selectedLabel?: string | null;
  selectedType?: string | null;
  selectedDomain?: string | null;
  filteredNodeCount?: number | null;
};

export function GraphA11yAnnouncer({
  loading,
  nodeCount,
  edgeCount,
  focusedLabel,
  selectedLabel,
  selectedType,
  selectedDomain,
  filteredNodeCount,
}: GraphA11yAnnouncerProps) {
  let message = loading ? "" : "当前筛选下没有节点。";
  if (nodeCount > 0) {
    const count = filteredNodeCount ?? nodeCount;
    message = `显示 ${count} 个节点和 ${edgeCount} 条边`;
    if (selectedLabel && selectedType && selectedDomain) {
      const domain = DOMAIN_META[selectedDomain as GraphNode["domain"]]?.label ?? selectedDomain;
      message += `。已选择：${selectedLabel}，类型：${selectedType}，属于：${domain}`;
    } else if (focusedLabel) {
      message += `。当前节点：${focusedLabel}`;
    }
  }
  return (
    <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
      {message}
    </div>
  );
}
