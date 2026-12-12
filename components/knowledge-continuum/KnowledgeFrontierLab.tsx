"use client";

import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import type { KnowledgeFrontierStatus } from "@/lib/knowledge-frontier";
import { fetchKnowledgeFrontier, type KnowledgeFrontierView } from "@/lib/knowledge-frontier-view";
import { MAX_KNOWN_NODE_IDS } from "@/lib/knowledge-profile-limits";
import {
  replaceKnowledgeProfile,
  resetKnowledgeProfile,
  setKnowledgeNodeMastered,
  useKnowledgeProfile,
} from "@/lib/knowledge-profile";
import type { CoverageDomainId } from "@/lib/knowledge-continuum-coverage-meta";
import type { KnowledgeLevel } from "@/lib/knowledge-levels";
import { KnowledgeProfileSearch } from "./KnowledgeProfileSearch";
import { KnowledgeFrontierResults } from "./KnowledgeFrontierResults";
import { KnowledgeFrontierDomainStrip } from "./KnowledgeFrontierDomainStrip";
import { KnowledgeFrontierConfluences } from "./KnowledgeFrontierConfluences";
import { KnowledgeProfileActions } from "./KnowledgeProfileActions";
import { KnowledgeFrontierControls } from "./KnowledgeFrontierControls";
import { KnowledgeGapPlanPanel } from "./KnowledgeGapPlanPanel";
import { fetchKnowledgeGapPlan } from "@/lib/knowledge-gap-plan-view";
import type { KnowledgeGapPlan } from "@/lib/knowledge-gap-plan";
import type { LearningPlanMinutes } from "@/lib/knowledge-learning-plan";
import { KnowledgeRelationReviewWorkbench } from "./KnowledgeRelationReviewWorkbench";
import { KnowledgeJourneyLibrary } from "./KnowledgeJourneyLibrary";
import {
  retryKnowledgeGapJourneyWrites,
  resolveJourneyNoteConflict,
  useJourneyNoteConflict,
  usePendingKnowledgeGapJourneyWrites,
} from "@/lib/knowledge-gap-journey-store";

const PAGE_SIZE = 12;

function scrollToPlan(panel: HTMLElement | null) {
  panel?.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "start",
  });
}

export function KnowledgeFrontierLab({ embedded = false }: { embedded?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const planPanelRef = useRef<HTMLDivElement>(null);
  const scrollToPlanRef = useRef(false);
  const [enabled, setEnabled] = useState(false);
  const profile = useKnowledgeProfile();
  const conflict = useJourneyNoteConflict();
  const hasPendingArchiveWrites = usePendingKnowledgeGapJourneyWrites();
  const knownIds = useMemo(() => profile.entries.map((entry) => entry.nodeId), [profile.entries]);
  const exceedsLimit = knownIds.length > MAX_KNOWN_NODE_IDS;
  const masteredIdSet = useMemo(() => new Set(knownIds), [knownIds]);
  const [status, setStatus] = useState<KnowledgeFrontierStatus>("ready");
  const [domainId, setDomainId] = useState<CoverageDomainId | undefined>();
  const [level, setLevel] = useState<KnowledgeLevel | undefined>();
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [offset, setOffset] = useState(0);
  const [view, setView] = useState<KnowledgeFrontierView | null>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [requestAttempt, setRequestAttempt] = useState(0);
  const [planTargetId, setPlanTargetId] = useState<string | null>(null);
  const [planMinutes, setPlanMinutes] = useState<LearningPlanMinutes>(45);
  const [gapPlan, setGapPlan] = useState<KnowledgeGapPlan | null>(null);
  const [planLoading, setPlanLoading] = useState(false);
  const [planFailed, setPlanFailed] = useState(false);
  const [planRequestAttempt, setPlanRequestAttempt] = useState(0);

  useEffect(() => {
    const element = containerRef.current;
    if (!element || typeof IntersectionObserver === "undefined") {
      setEnabled(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setEnabled(true);
        observer.disconnect();
      },
      { rootMargin: "800px 0px" }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!enabled || exceedsLimit) return;
    const controller = new AbortController();
    setLoading(true);
    setFailed(false);
    void fetchKnowledgeFrontier(
      knownIds,
      { status, domainId, level, query: deferredQuery, offset, limit: PAGE_SIZE },
      controller.signal
    )
      .then((next) => {
        if (controller.signal.aborted) return;
        if (offset > 0 && offset >= next.resultCount) {
          setOffset(Math.floor(Math.max(0, next.resultCount - 1) / PAGE_SIZE) * PAGE_SIZE);
          return;
        }
        setView(next);
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [
    deferredQuery,
    domainId,
    enabled,
    exceedsLimit,
    knownIds,
    level,
    offset,
    requestAttempt,
    status,
  ]);

  useEffect(() => {
    if (!enabled || exceedsLimit || !planTargetId) return;
    const controller = new AbortController();
    setPlanLoading(true);
    setPlanFailed(false);
    void fetchKnowledgeGapPlan(planTargetId, knownIds, planMinutes, controller.signal)
      .then((next) => {
        if (!controller.signal.aborted) setGapPlan(next);
      })
      .catch(() => {
        if (!controller.signal.aborted) setPlanFailed(true);
      })
      .finally(() => {
        if (!controller.signal.aborted) setPlanLoading(false);
      });
    return () => controller.abort();
  }, [enabled, exceedsLimit, knownIds, planMinutes, planRequestAttempt, planTargetId]);

  useEffect(() => {
    if (!gapPlan || !scrollToPlanRef.current) return;
    scrollToPlanRef.current = false;
    scrollToPlan(planPanelRef.current);
  }, [gapPlan]);

  function openGapPlan(targetId: string, minutes = planMinutes, scrollOnLoad = false) {
    if (targetId !== planTargetId || minutes !== planMinutes) {
      scrollToPlanRef.current = scrollOnLoad;
      setGapPlan(null);
      setPlanMinutes(minutes);
      setPlanTargetId(targetId);
      return;
    }
    if (gapPlan && !planLoading && !planFailed) {
      scrollToPlan(planPanelRef.current);
      return;
    }
    scrollToPlanRef.current = true;
    if (planFailed) setPlanRequestAttempt((attempt) => attempt + 1);
  }

  const changeStatus = (next: KnowledgeFrontierStatus) => {
    setStatus(next);
    setOffset(0);
  };
  const pageStart = view && view.resultCount > 0 ? view.offset + 1 : 0;
  const pageEnd = view ? Math.min(view.offset + view.limit, view.resultCount) : 0;

  return (
    <div
      ref={containerRef}
      className="border-border-faint bg-bg-near mt-8 border"
      data-testid={embedded ? undefined : "knowledge-frontier-lab"}
      aria-labelledby="knowledge-frontier-title"
    >
      <div className="border-border-faint grid gap-5 border-b px-4 py-6 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(280px,0.55fr)] lg:items-end">
        <div>
          <p className="text-fg-disabled font-mono text-[9px] tracking-[0.22em] uppercase">
            reachable knowledge frontier
          </p>
          <h3
            id="knowledge-frontier-title"
            className="font-display text-fg-primary mt-1 text-xl font-semibold"
          >
            用你真正掌握的知识，计算下一步
          </h3>
          <p className="text-fg-muted mt-2 max-w-3xl text-xs leading-5">
            掌握记录保存在这个浏览器。使用知识前沿时，浏览器会把你确认的节点编号发送给本站，按前置关系计算下一步可以读什么。
          </p>
        </div>
        <KnowledgeProfileSearch
          masteredIds={masteredIdSet}
          onConfirm={(nodeId) => setKnowledgeNodeMastered(nodeId, true)}
        />
      </div>

      <div className="border-border-faint border-b px-4 py-3 sm:px-6">
        <KnowledgeProfileActions
          profile={profile}
          knownNodes={view?.knownNodes ?? []}
          onImport={replaceKnowledgeProfile}
          onReset={resetKnowledgeProfile}
        />
      </div>

      {conflict ? (
        <div role="alert" className="text-fg-secondary space-y-2 px-4 py-3 text-sm sm:px-6">
          {conflict.saved === null ? (
            <p>
              「{conflict.title}
              」已删除或更换版本。请先复制需要保留的备注，再放弃此备注以继续保存其他改动。
            </p>
          ) : (
            <>
              <p>「{conflict.title}」的备注也在其他页面改过。请选择要保留的版本。</p>
              <p className="break-words whitespace-pre-wrap">
                本机已存：{conflict.saved || "（空）"}
              </p>
            </>
          )}
          <p className="break-words whitespace-pre-wrap">本页草稿：{conflict.draft || "（空）"}</p>
          <div className="flex flex-wrap gap-4">
            <button
              type="button"
              className="min-h-10 underline"
              onClick={() => resolveJourneyNoteConflict(conflict, false)}
            >
              {conflict.saved === null ? "放弃此备注" : "使用本机备注"}
            </button>
            {conflict.saved !== null && (
              <button
                type="button"
                className="min-h-10 underline"
                onClick={() => resolveJourneyNoteConflict(conflict, true)}
              >
                保留本页备注
              </button>
            )}
          </div>
        </div>
      ) : (
        hasPendingArchiveWrites && (
          <p role="alert" className="text-fg-secondary px-4 py-3 text-xs sm:px-6">
            浏览器未能保存路线档案。新改动只保留在当前页面。若其他标签页也修改了档案，重试可能无法保存。关闭前请从档案库导出备份。
            <button
              type="button"
              onClick={retryKnowledgeGapJourneyWrites}
              className="ml-2 min-h-9 underline"
            >
              重试保存路线档案
            </button>
          </p>
        )
      )}
      <KnowledgeJourneyLibrary
        knownIds={knownIds}
        masteredIds={masteredIdSet}
        canCheckVersions={Boolean(view) && !failed && !exceedsLimit}
        onOpenJourney={(targetId, minutes) => openGapPlan(targetId, minutes, true)}
      />
      {exceedsLimit ? (
        <p role="alert" className="text-fg-secondary px-4 py-8 text-sm sm:px-6">
          档案有 {knownIds.length} 项记录，单次计算上限是 {MAX_KNOWN_NODE_IDS}{" "}
          项。请先导出完整备份，再导入较小的档案。
        </p>
      ) : failed ? (
        <div className="flex flex-wrap items-center gap-3 px-4 py-8 sm:px-6">
          <p role="alert" className="text-fg-secondary text-sm">
            学习前沿暂时无法计算。你仍可在这里备份或恢复档案。
          </p>
          <button
            type="button"
            onClick={() => setRequestAttempt((n) => n + 1)}
            className="border-border-faint text-fg-primary min-h-10 border px-3 text-xs"
          >
            重新计算
          </button>
        </div>
      ) : view ? (
        <>
          <div className="border-border-faint grid border-b sm:grid-cols-4">
            <div className="border-border-faint border-b px-4 py-4 sm:border-r sm:border-b-0 sm:px-6">
              <p className="text-fg-disabled text-[9px]">全图状态</p>
              <p className="text-fg-primary mt-1 font-mono text-lg">{view.summary.nodeCount}</p>
              <p className="text-fg-muted mt-1 text-[9px]">每个节点恰属一种状态</p>
            </div>
            <div className="border-border-faint border-b px-4 py-4 sm:border-r sm:border-b-0 sm:px-6">
              <p className="text-fg-disabled text-[9px]">儿童式自然入口</p>
              <p className="text-fg-primary mt-1 font-mono text-lg">
                {knownIds.length === 0 ? view.summary.readyCount : view.recommendations.length}
              </p>
              <p className="text-fg-muted mt-1 text-[9px]">
                {knownIds.length === 0 ? "L1 无需平台前置" : "跨学科候选下一步"}
              </p>
            </div>
            <div className="border-border-faint border-b px-4 py-4 sm:border-r sm:border-b-0 sm:px-6">
              <p className="text-fg-disabled text-[9px]">已确认跨度</p>
              <p className="text-fg-primary mt-1 font-mono text-lg">
                {view.summary.domainCount} 科 · L{view.summary.highestMasteredLevel || 0}
              </p>
              <p className="text-fg-muted mt-1 text-[9px]">仅统计主动确认</p>
            </div>
            <div className="px-4 py-4 sm:px-6">
              <p className="text-fg-disabled text-[9px]">前置数据缺口</p>
              <p className="text-fg-primary mt-1 font-mono text-lg">
                {view.summary.metadataGapCount}
              </p>
              <p className="text-fg-muted mt-1 text-[9px]">高阶无锚点，不伪装成可学</p>
            </div>
          </div>

          <KnowledgeFrontierDomainStrip
            domains={view.domains}
            selectedDomain={domainId}
            onSelect={(next) => {
              setDomainId(next);
              setOffset(0);
            }}
          />

          <div className="border-border-faint border-b px-4 py-5 sm:px-6">
            <div className="mb-3">
              <p className="text-fg-muted font-mono text-[9px] tracking-[0.18em] uppercase">
                diverse next steps
              </p>
              <p className="text-fg-secondary mt-1 text-[10px]">
                每门当前可达学科只取一个候选，优先紧接已掌握前置和人工策展节点。
              </p>
            </div>
            <div className="grid border-t border-l border-[var(--color-border-faint)] sm:grid-cols-3 lg:grid-cols-5">
              {view.recommendations.map((result) => (
                <button
                  key={result.id}
                  type="button"
                  onClick={() => setKnowledgeNodeMastered(result.id, true)}
                  className="hover:bg-bg-panel min-h-20 border-r border-b border-[var(--color-border-faint)] px-3 py-3 text-left"
                >
                  <span className="text-fg-primary block text-[10px] leading-4">
                    {result.label}
                  </span>
                  <span className="text-fg-muted mt-1 block text-[9px]">
                    {result.domainLabel} · L{result.level}
                  </span>
                  <span className="text-fg-secondary mt-2 block text-[10px]">确认我已掌握</span>
                </button>
              ))}
            </div>
          </div>

          <KnowledgeFrontierControls
            summary={view.summary}
            status={status}
            domainId={domainId}
            level={level}
            query={query}
            onStatusChange={changeStatus}
            onDomainChange={(next) => {
              setDomainId(next);
              setOffset(0);
            }}
            onLevelChange={(next) => {
              setLevel(next);
              setOffset(0);
            }}
            onQueryChange={(next) => {
              setQuery(next);
              setOffset(0);
            }}
          />

          <div className={loading ? "opacity-60" : undefined} aria-busy={loading}>
            <KnowledgeFrontierResults
              results={view.results}
              onSetMastered={setKnowledgeNodeMastered}
              onBuildPlan={openGapPlan}
              selectedTargetId={planTargetId}
            />
            <div className="border-border-faint flex items-center justify-between gap-4 border-t px-4 py-3 sm:px-6">
              <p className="text-fg-disabled text-[9px]">
                {pageStart}–{pageEnd} / {view.resultCount}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={offset === 0}
                  onClick={() => setOffset(Math.max(0, offset - PAGE_SIZE))}
                  className="border-border-faint text-fg-muted h-9 border px-3 text-[10px] disabled:opacity-35"
                >
                  上一页
                </button>
                <button
                  type="button"
                  disabled={offset + PAGE_SIZE >= view.resultCount}
                  onClick={() => setOffset(offset + PAGE_SIZE)}
                  className="border-border-faint text-fg-muted h-9 border px-3 text-[10px] disabled:opacity-35"
                >
                  下一页
                </button>
              </div>
            </div>
            {planTargetId ? (
              <div ref={planPanelRef}>
                <KnowledgeGapPlanPanel
                  key={planTargetId}
                  plan={gapPlan}
                  loading={planLoading}
                  failed={planFailed}
                  minutes={planMinutes}
                  onMinutesChange={(minutes) => {
                    if (minutes !== planMinutes) openGapPlan(planTargetId, minutes);
                  }}
                  masteredIds={masteredIdSet}
                  onConfirmMastered={(nodeId) => setKnowledgeNodeMastered(nodeId, true)}
                  onClose={() => {
                    scrollToPlanRef.current = false;
                    setPlanTargetId(null);
                    setGapPlan(null);
                    setPlanFailed(false);
                  }}
                />
              </div>
            ) : null}
          </div>

          <KnowledgeFrontierConfluences confluences={view.confluences} />
          <KnowledgeRelationReviewWorkbench knownIds={knownIds} />
        </>
      ) : loading ? (
        <p role="status" className="text-fg-muted px-4 py-12 text-sm sm:px-6">
          正在核对全图前置关系…
        </p>
      ) : null}
    </div>
  );
}
