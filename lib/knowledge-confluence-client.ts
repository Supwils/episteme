import {
  KNOWLEDGE_CONFLUENCE_EVIDENCE_META,
  KNOWLEDGE_CONFLUENCE_REVIEW_META,
  KNOWLEDGE_CONFLUENCE_ROLE_META,
  type KnowledgeConfluence,
  type KnowledgeConfluenceStrand,
} from "@/lib/knowledge-confluence";
import type { LearningPlanMinutes } from "@/lib/knowledge-learning-plan";

const confluenceCache = new Map<string, KnowledgeConfluence>();

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isString(value: unknown): value is string {
  return typeof value === "string";
}

function isLinkedNode(value: unknown, level: number): value is Record<string, unknown> {
  return (
    isRecord(value) &&
    value.level === level &&
    [value.nodeId, value.label, value.domainLabel, value.graphHref].every(isString) &&
    (value.articleHref === undefined || isString(value.articleHref))
  );
}

function isStep(value: unknown, level: number): boolean {
  return (
    isLinkedNode(value, level) &&
    [
      value.domainId,
      value.domainColor,
      value.evidenceMode,
      value.evidenceLabel,
      value.evidenceColor,
      value.transition,
    ].every(isString)
  );
}

function isStrand(value: unknown): value is KnowledgeConfluenceStrand {
  if (!isRecord(value) || !isRecord(value.evidence)) return false;
  const { evidence } = value;
  return (
    [
      value.id,
      value.pathId,
      value.title,
      value.contribution,
      value.boundary,
      value.reviewQuestion,
    ].every(isString) &&
    isString(value.role) &&
    Object.hasOwn(KNOWLEDGE_CONFLUENCE_ROLE_META, value.role) &&
    Array.isArray(value.domainIds) &&
    value.domainIds.every(isString) &&
    Array.isArray(value.steps) &&
    value.steps.length === 4 &&
    value.steps.every((step, index) => isStep(step, index + 1)) &&
    [
      evidence.strandId,
      evidence.claim,
      evidence.dispute,
      evidence.reviewedAt,
      evidence.sourcePathId,
      evidence.sourcePathTitle,
    ].every(isString) &&
    isString(evidence.evidenceType) &&
    Object.hasOwn(KNOWLEDGE_CONFLUENCE_EVIDENCE_META, evidence.evidenceType) &&
    isString(evidence.reviewStatus) &&
    Object.hasOwn(KNOWLEDGE_CONFLUENCE_REVIEW_META, evidence.reviewStatus) &&
    isLinkedNode(evidence.sourceNode, 4) &&
    Array.isArray(evidence.sources) &&
    evidence.sources.every(
      (source) =>
        isRecord(source) &&
        [source.id, source.title, source.publisher, source.href].every(isString) &&
        Number.isFinite(source.year)
    )
  );
}

function isConfluencePayload(value: unknown): value is { confluence: KnowledgeConfluence } {
  if (!isRecord(value) || !isRecord(value.confluence)) return false;
  const { confluence } = value;
  const { strands } = confluence;
  return (
    [
      confluence.id,
      confluence.title,
      confluence.question,
      confluence.summary,
      confluence.targetPathId,
      confluence.synthesisTask,
    ].every(isString) &&
    Number.isInteger(confluence.domainCount) &&
    Number.isInteger(confluence.nodeCount) &&
    Array.isArray(confluence.unresolvedQuestions) &&
    confluence.unresolvedQuestions.every(isString) &&
    isStep(confluence.target, 5) &&
    Array.isArray(strands) &&
    strands.length === 4 &&
    strands.every(isStrand) &&
    Object.keys(KNOWLEDGE_CONFLUENCE_ROLE_META).every((role) =>
      strands.some((strand) => strand.role === role)
    )
  );
}

export function cacheKnowledgeConfluence(confluence: KnowledgeConfluence): void {
  confluenceCache.set(confluence.id, confluence);
}

export function hasCachedKnowledgeConfluence(id: string): boolean {
  return confluenceCache.has(id);
}

export async function requestKnowledgeConfluence(
  id: string,
  signal?: AbortSignal
): Promise<KnowledgeConfluence> {
  const cached = confluenceCache.get(id);
  if (cached) return cached;
  const response = await fetch(`/api/knowledge-confluences/${encodeURIComponent(id)}`, {
    signal,
    cache: "no-cache",
    headers: { Accept: "application/json" },
  });
  if (!response.ok) throw new Error(`Unable to load confluence: ${response.status}`);
  const payload: unknown = await response.json();
  if (!isConfluencePayload(payload) || payload.confluence.id !== id) {
    throw new Error("Invalid confluence response");
  }
  cacheKnowledgeConfluence(payload.confluence);
  return payload.confluence;
}

export function parseConfluenceMinutes(value: string | null): LearningPlanMinutes {
  return value === "20" || value === "90" ? (Number(value) as LearningPlanMinutes) : 45;
}

export function updateKnowledgeConfluenceUrl(
  confluenceId: string | null,
  minutes: LearningPlanMinutes,
  mode: "push" | "replace"
): void {
  const url = new URL(window.location.href);
  if (confluenceId) {
    url.searchParams.set("confluence", confluenceId);
    url.searchParams.set("confluenceMinutes", String(minutes));
    url.searchParams.set("source", "home-confluence");
    url.hash = "knowledge-confluence";
  } else {
    url.searchParams.delete("confluence");
    url.searchParams.delete("confluenceMinutes");
    if (url.searchParams.get("source") === "home-confluence") url.searchParams.delete("source");
  }
  const method = mode === "push" ? "pushState" : "replaceState";
  window.history[method](null, "", url);
}
