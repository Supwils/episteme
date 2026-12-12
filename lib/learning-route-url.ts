import {
  KNOWLEDGE_BRANCH_CONFIDENCE_META,
  type KnowledgeBranchConfidence,
  type KnowledgeTargetFilter,
} from "@/lib/knowledge-branch";
import {
  COVERAGE_DOMAIN_META,
  type CoverageDomainId,
} from "@/lib/knowledge-continuum-coverage-meta";
import { KNOWLEDGE_LEVELS, parseKnowledgeLevel, type KnowledgeLevel } from "@/lib/knowledge-levels";
import { LEARNING_PLAN_DURATIONS, type LearningPlanMinutes } from "@/lib/knowledge-learning-plan";

export interface LearningRouteUrlState {
  mode: "curated" | "all-nodes";
  filter: KnowledgeTargetFilter | null;
  targetId: string | null;
  anchorNodeId: string | null;
  startLevel?: KnowledgeLevel;
  minutes?: LearningPlanMinutes;
}

const PARAMS = {
  mode: "learn",
  domain: "learnDomain",
  level: "learnLevel",
  confidence: "learnConfidence",
  target: "learnTarget",
  anchor: "learnAnchor",
} as const;

const LEARNING_ROUTE_PARAMS = Object.values(PARAMS);
const PLAN_PARAMS = { startLevel: "learnStart", minutes: "learnMinutes" } as const;

export function hasLearningRouteUrlState(searchParams: URLSearchParams): boolean {
  return LEARNING_ROUTE_PARAMS.some((parameter) => searchParams.has(parameter));
}

function singleValue(searchParams: URLSearchParams, key: string): string | undefined {
  const values = searchParams.getAll(key);
  return values.length === 1 ? values[0] : undefined;
}

export function parseLearningRouteUrlState(searchParams: URLSearchParams): LearningRouteUrlState {
  const requestedDomain = searchParams.get(PARAMS.domain)?.trim();
  const domainId =
    requestedDomain && Object.hasOwn(COVERAGE_DOMAIN_META, requestedDomain)
      ? (requestedDomain as CoverageDomainId)
      : undefined;
  const level = parseKnowledgeLevel(searchParams.get(PARAMS.level)) ?? undefined;
  const requestedConfidence = searchParams.get(PARAMS.confidence)?.trim();
  const confidence =
    requestedConfidence && Object.hasOwn(KNOWLEDGE_BRANCH_CONFIDENCE_META, requestedConfidence)
      ? (requestedConfidence as KnowledgeBranchConfidence)
      : undefined;
  const targetId = searchParams.get(PARAMS.target)?.trim() || null;
  const anchorNodeId = targetId ? searchParams.get(PARAMS.anchor)?.trim() || null : null;
  const requestedStart = targetId ? singleValue(searchParams, PLAN_PARAMS.startLevel) : undefined;
  const requestedMinutes = targetId ? singleValue(searchParams, PLAN_PARAMS.minutes) : undefined;
  const startLevel = KNOWLEDGE_LEVELS.find(({ id }) => String(id) === requestedStart)?.id;
  const minutes = LEARNING_PLAN_DURATIONS.find(
    (duration) => String(duration.minutes) === requestedMinutes
  )?.minutes;
  const filter = domainId || level || confidence ? { domainId, level, confidence } : null;
  const hasAllNodeState =
    searchParams.get(PARAMS.mode) === "all" || Boolean(filter || targetId || anchorNodeId);
  return {
    mode: hasAllNodeState ? "all-nodes" : "curated",
    filter,
    targetId,
    anchorNodeId,
    startLevel,
    minutes,
  };
}

export function hasExplicitLearningRoute(searchParams: URLSearchParams): boolean {
  if (searchParams.has("confluence") || !hasLearningRouteUrlState(searchParams)) return false;
  const { filter, targetId } = parseLearningRouteUrlState(searchParams);
  return Boolean(filter || targetId || searchParams.get(PARAMS.mode) === "curated");
}

export function updateLearningRouteSearchParams(
  current: URLSearchParams,
  state: LearningRouteUrlState
): URLSearchParams {
  const next = new URLSearchParams(current);
  for (const parameter of [...LEARNING_ROUTE_PARAMS, ...Object.values(PLAN_PARAMS)]) {
    next.delete(parameter);
  }
  if (state.mode !== "all-nodes") return next;

  next.set(PARAMS.mode, "all");
  if (state.filter?.domainId) next.set(PARAMS.domain, state.filter.domainId);
  if (state.filter?.level) next.set(PARAMS.level, String(state.filter.level));
  if (state.filter?.confidence) next.set(PARAMS.confidence, state.filter.confidence);
  if (state.targetId) {
    next.set(PARAMS.target, state.targetId);
    if (state.anchorNodeId) next.set(PARAMS.anchor, state.anchorNodeId);
    if (state.startLevel) next.set(PLAN_PARAMS.startLevel, String(state.startLevel));
    if (state.minutes) next.set(PLAN_PARAMS.minutes, String(state.minutes));
  }
  return next;
}

export function buildLearningRouteUrl(currentUrl: string, state: LearningRouteUrlState): string {
  const url = new URL(currentUrl);
  url.search = updateLearningRouteSearchParams(url.searchParams, state).toString();
  return url.toString();
}

export function buildLearningRouteShareUrl(currentUrl: string, state: LearningRouteUrlState): URL {
  const url = new URL(buildLearningRouteUrl(currentUrl, state));
  if (url.pathname === "/" && (state.mode === "all-nodes" || url.searchParams.has("confluence"))) {
    url.searchParams.delete("confluence");
    url.searchParams.delete("confluenceMinutes");
    if (url.searchParams.get("source") === "home-confluence") url.searchParams.delete("source");
    if (!url.href.includes("#") || url.hash === "#knowledge-confluence") {
      url.hash = "knowledge-continuum";
    }
  }
  return url;
}
