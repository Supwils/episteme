"use client";

import { useEffect, useRef, useState } from "react";
import { downloadJson, LOCAL_JSON_SIZE_MESSAGE, readBoundedJson } from "@/lib/local-json-file";
import {
  KNOWLEDGE_PROFILE_FORMAT,
  retryKnowledgeProfileWrite,
  usePendingKnowledgeProfileWrites,
  type KnowledgeProfileSnapshot,
} from "@/lib/knowledge-profile";
import type { KnowledgeProfileNodeSummary } from "@/lib/knowledge-frontier-view";

export function KnowledgeProfileActions({
  profile,
  knownNodes,
  onImport,
  onReset,
}: {
  profile: KnowledgeProfileSnapshot;
  knownNodes: readonly KnowledgeProfileNodeSummary[];
  onImport: (value: unknown) => void;
  onReset: () => void;
}) {
  const pendingWrite = usePendingKnowledgeProfileWrites();
  const inputRef = useRef<HTMLInputElement>(null);
  const importVersion = useRef(0);
  const [confirmReset, setConfirmReset] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);
  const [importing, setImporting] = useState(false);

  useEffect(() => {
    return () => {
      importVersion.current += 1;
    };
  }, []);

  const exportProfile = () => {
    const summaries = new Map(knownNodes.map((node) => [node.id, node]));
    const payload = {
      format: KNOWLEDGE_PROFILE_FORMAT,
      version: 1,
      exportedAt: new Date().toISOString(),
      entries: profile.entries.map((entry) => {
        const summary = summaries.get(entry.nodeId);
        if (!summary) return entry;
        const { label, domainId, domainLabel, level } = summary;
        return { ...entry, label, domainId, domainLabel, level };
      }),
    };
    downloadJson("episteme-knowledge-profile.json", payload);
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={exportProfile}
        disabled={!pendingWrite && profile.entries.length === 0}
        className="border-border-faint text-fg-muted hover:text-fg-primary h-9 border px-3 text-[10px] disabled:opacity-40"
      >
        导出档案
      </button>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={importing}
        className="border-border-faint text-fg-muted hover:text-fg-primary h-9 border px-3 text-[10px]"
      >
        导入档案
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="application/json,.json"
        disabled={importing}
        className="sr-only"
        aria-label="导入知识档案 JSON"
        onChange={async (event) => {
          const file = event.currentTarget.files?.[0];
          if (!file) return;
          event.currentTarget.value = "";
          const version = ++importVersion.current;
          setImporting(true);
          try {
            const value = await readBoundedJson(file);
            if (importVersion.current !== version) return;
            onImport(value);
            setImportError(null);
          } catch (error) {
            if (importVersion.current === version)
              setImportError(
                error instanceof RangeError
                  ? LOCAL_JSON_SIZE_MESSAGE
                  : "导入失败。请选择格致知识档案 JSON，原有记录已保留。"
              );
          } finally {
            if (importVersion.current === version) setImporting(false);
          }
        }}
      />
      {profile.entries.length > 0 ? (
        confirmReset ? (
          <span className="flex items-center gap-2">
            <span className="text-fg-muted text-[10px]">清空所有确认？</span>
            <button
              type="button"
              onClick={() => {
                importVersion.current += 1;
                setImporting(false);
                setImportError(null);
                onReset();
                setConfirmReset(false);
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
            清空档案
          </button>
        )
      ) : null}
      {pendingWrite && (
        <div className="text-fg-secondary w-full text-xs" role="alert">
          浏览器未能保存掌握记录。关闭页面前，请重试保存或导出档案。
          <button type="button" className="ml-2 underline" onClick={retryKnowledgeProfileWrite}>
            重试保存掌握记录
          </button>
        </div>
      )}
      {importError ? (
        <span role="alert" className="text-fg-secondary text-[10px]">
          {importError}
        </span>
      ) : null}
    </div>
  );
}
