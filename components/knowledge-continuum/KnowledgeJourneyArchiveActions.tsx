"use client";

import { useMemo, useRef, useState } from "react";
import {
  previewKnowledgeGapJourneyImport,
  type KnowledgeGapJourneyConflictResolution,
} from "@/lib/knowledge-gap-journey-archive";
import {
  importKnowledgeGapJourneyArchive,
  resetKnowledgeGapJourneys,
} from "@/lib/knowledge-gap-journey-store";
import type { KnowledgeGapJourney } from "@/lib/knowledge-gap-journey";
import { downloadJson, LOCAL_JSON_SIZE_MESSAGE, readBoundedJson } from "@/lib/local-json-file";
import {
  createLocalRouteArchive,
  parseLocalRouteArchive,
  type LocalRouteArchive,
  type LocalRouteArchiveError,
} from "@/lib/local-route-archive";
import {
  replaceMentalHealthComparisonRecord,
  useMentalHealthComparisonRecord,
  usePendingMentalHealthComparisonWrites,
} from "@/lib/mental-health-tour-comparison-store";
import {
  importAdolescentServiceLabSnapshots,
  mergeAdolescentServiceLabSnapshots,
  useAdolescentServiceLabSnapshots,
  usePendingAdolescentServiceLabWrites,
} from "@/lib/medicine/adolescent-service-lab-store";

const ERROR_LABELS: Record<LocalRouteArchiveError | "invalid-json" | "too-large", string> = {
  "too-large": LOCAL_JSON_SIZE_MESSAGE,
  "invalid-json": "文件不是有效的 JSON。",
  "invalid-format": "这不是路线档案文件。",
  "unsupported-version": "档案版本暂不受支持。",
  "invalid-export-date": "档案导出时间无效。",
  "invalid-journeys": "档案中的路线结构或字段无效。",
  "too-many-journeys": "单个档案最多包含 16 条路线。",
  "duplicate-targets": "档案包含重复的目标路线。",
  "invalid-comparison": "档案中的双路线核对记录无效。",
  "invalid-service-lab-snapshots": "档案中的服务实验快照无效。",
  "too-many-service-lab-snapshots": "单个档案最多包含 8 份服务实验快照。",
  "duplicate-service-lab-snapshots": "档案包含重复的服务实验快照。",
};

export function KnowledgeJourneyArchiveActions({
  journeys,
}: {
  journeys: readonly KnowledgeGapJourney[];
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const readVersionRef = useRef(0);
  const comparison = useMentalHealthComparisonRecord();
  const serviceLabSnapshots = useAdolescentServiceLabSnapshots();
  const comparisonHasPendingWrites = usePendingMentalHealthComparisonWrites();
  const labHasPendingWrites = usePendingAdolescentServiceLabWrites();
  const unsavedSections = [
    comparisonHasPendingWrites ? "双路线核对记录" : null,
    labHasPendingWrites ? "服务实验快照" : null,
  ].filter(Boolean);
  const [incoming, setIncoming] = useState<LocalRouteArchive | null>(null);
  const [importError, setImportError] = useState<keyof typeof ERROR_LABELS | null>(null);
  const [resolution, setResolution] =
    useState<KnowledgeGapJourneyConflictResolution>("keep-existing");
  const [confirmReset, setConfirmReset] = useState(false);
  const preview = useMemo(
    () => (incoming ? previewKnowledgeGapJourneyImport(journeys, incoming.journeys) : null),
    [incoming, journeys]
  );
  const snapshotPreview = useMemo(() => {
    if (!incoming || incoming.serviceLabSnapshots.length === 0) return null;
    const existingIds = new Set(serviceLabSnapshots.map((snapshot) => snapshot.id));
    const incomingNewCount = incoming.serviceLabSnapshots.filter(
      (snapshot) => !existingIds.has(snapshot.id)
    ).length;
    const retained = mergeAdolescentServiceLabSnapshots(
      serviceLabSnapshots,
      incoming.serviceLabSnapshots
    );
    const retainedExistingCount = retained.filter((snapshot) =>
      existingIds.has(snapshot.id)
    ).length;
    const addedCount = retained.length - retainedExistingCount;
    return {
      addedCount,
      discardedIncomingCount: incomingNewCount - addedCount,
      evictedExistingCount: existingIds.size - retainedExistingCount,
    };
  }, [incoming, serviceLabSnapshots]);
  const hasArchiveData =
    journeys.length > 0 || comparison !== null || serviceLabSnapshots.length > 0;

  const exportArchive = () => {
    const payload = createLocalRouteArchive({ journeys, comparison, serviceLabSnapshots });
    downloadJson("episteme-learning-journeys.json", payload);
  };

  const closePreview = () => {
    readVersionRef.current += 1;
    setIncoming(null);
    setResolution("keep-existing");
  };

  return (
    <div className="border-border-faint border-t px-4 py-4 sm:px-6">
      {unsavedSections.length > 0 && (
        <p role="alert" className="text-fg-secondary mb-3 text-xs">
          浏览器未能保存{unsavedSections.join("和")}。新改动只保留在当前页面，关闭前可导出备份。
        </p>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          disabled={!hasArchiveData}
          onClick={exportArchive}
          className="border-border-faint text-fg-muted hover:text-fg-primary h-9 border px-3 text-[10px] disabled:opacity-40"
        >
          导出路线档案
        </button>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="border-border-faint text-fg-muted hover:text-fg-primary h-9 border px-3 text-[10px]"
        >
          导入路线档案
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="application/json,.json"
          className="sr-only"
          aria-label="导入路线档案 JSON"
          onChange={async (event) => {
            const file = event.currentTarget.files?.[0];
            if (!file) return;
            event.currentTarget.value = "";
            closePreview();
            const version = readVersionRef.current;
            setImportError(null);
            try {
              const value = await readBoundedJson(file);
              if (readVersionRef.current !== version) return;
              const parsed = parseLocalRouteArchive(value);
              if (!parsed.ok) {
                setImportError(parsed.error);
              } else {
                setIncoming(parsed.archive);
              }
            } catch (error) {
              if (readVersionRef.current === version)
                setImportError(error instanceof RangeError ? "too-large" : "invalid-json");
            }
          }}
        />
        {journeys.length > 0 ? (
          confirmReset ? (
            <span className="flex flex-wrap items-center gap-2">
              <span className="text-fg-muted text-[10px]">清空全部 {journeys.length} 条路线？</span>
              <button
                type="button"
                onClick={() => {
                  resetKnowledgeGapJourneys(journeys);
                  setConfirmReset(false);
                  closePreview();
                }}
                className="text-fg-secondary hover:text-fg-primary h-9 border-b border-current text-[10px]"
              >
                确认清空
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="text-fg-muted hover:text-fg-primary h-9 text-[10px]"
              >
                取消
              </button>
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="text-fg-muted hover:text-fg-primary h-9 px-2 text-[10px]"
            >
              清空全部路线
            </button>
          )
        ) : null}
        {importError ? (
          <span role="alert" className="text-fg-secondary text-[10px]">
            {ERROR_LABELS[importError]}
          </span>
        ) : null}
      </div>

      {incoming && preview ? (
        <div className="border-border-faint bg-bg-base mt-4 border p-4" role="status">
          <p className="text-fg-primary text-[10px]">导入前预览</p>
          <p className="text-fg-muted mt-1 text-[9px] leading-5">
            文件含 {preview.incomingCount} 条路线：新增 {preview.newCount} 条，冲突{" "}
            {preview.conflicts.length} 条；确认后本机共有 {preview.projectedCount} 条。
            {preview.droppedCount > 0
              ? ` 超出上限的 ${preview.droppedCount} 条较早路线不会保留。`
              : ""}
          </p>
          {incoming.comparison ? (
            <p className="text-fg-muted mt-1 text-[9px] leading-5">
              档案含双路线核对记录 {incoming.comparison.checkedIds.length}{" "}
              项，导入后覆盖本机核对记录。
            </p>
          ) : null}
          {snapshotPreview ? (
            <p className="text-fg-muted mt-1 text-[9px] leading-5">
              档案含服务实验快照 {incoming.serviceLabSnapshots.length} 份，其中新增{" "}
              {snapshotPreview.addedCount} 份；重复时优先使用本机版本。
              {snapshotPreview.discardedIncomingCount > 0
                ? ` 超出上限的 ${snapshotPreview.discardedIncomingCount} 份导入快照不会保留。`
                : ""}
              {snapshotPreview.evictedExistingCount > 0
                ? ` 导入后将移除本机 ${snapshotPreview.evictedExistingCount} 份较早的快照。`
                : ""}
            </p>
          ) : null}
          <p className="text-fg-disabled mt-1 text-[9px] leading-5">
            导入只更新路线、核对记录与实验快照，不会改动「已掌握」档案。
          </p>
          {preview.conflicts.length > 0 ? (
            <>
              <p className="text-fg-disabled mt-2 text-[9px] leading-5">
                冲突目标：{preview.conflicts.map((journey) => journey.target.label).join("、")}
              </p>
              <div className="mt-3 flex flex-wrap gap-2" aria-label="路线冲突处理方式">
                <button
                  type="button"
                  aria-pressed={resolution === "keep-existing"}
                  onClick={() => setResolution("keep-existing")}
                  className={`min-h-9 border px-3 text-[9px] ${
                    resolution === "keep-existing"
                      ? "border-fg-secondary text-fg-primary"
                      : "border-border-faint text-fg-muted"
                  }`}
                >
                  保留本机版本
                </button>
                <button
                  type="button"
                  aria-pressed={resolution === "replace-existing"}
                  onClick={() => setResolution("replace-existing")}
                  className={`min-h-9 border px-3 text-[9px] ${
                    resolution === "replace-existing"
                      ? "border-fg-secondary text-fg-primary"
                      : "border-border-faint text-fg-muted"
                  }`}
                >
                  采用导入版本
                </button>
              </div>
            </>
          ) : null}
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                importKnowledgeGapJourneyArchive(incoming, resolution);
                if (incoming.comparison) {
                  replaceMentalHealthComparisonRecord(incoming.comparison);
                }
                if (incoming.serviceLabSnapshots.length > 0) {
                  importAdolescentServiceLabSnapshots(incoming.serviceLabSnapshots);
                }
                closePreview();
              }}
              className="bg-fg-primary text-bg-base min-h-9 px-3 text-[9px]"
            >
              确认导入
            </button>
            <button
              type="button"
              onClick={closePreview}
              className="border-border-faint text-fg-muted min-h-9 border px-3 text-[9px]"
            >
              取消
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
