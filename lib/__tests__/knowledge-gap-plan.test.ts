import { describe, expect, it } from "vitest";
import type { GraphNode } from "@/lib/graph-engine";
import { buildKnowledgeGapPlan } from "../knowledge-gap-plan";
import { buildCatalogKnowledgeGapPlan } from "../knowledge-gap-plan-catalog";
import type { ReviewedLearningRelation } from "@/subjects/knowledge-graph/data/frontier-prerequisite-relations";

function node(
  id: string,
  label: string,
  level: 1 | 2 | 3,
  prerequisiteIds: string[] = []
): GraphNode {
  return {
    id,
    label,
    domain: "economics",
    type: "concept",
    slug: id,
    tags: [],
    description: label,
    knowledgeLevel: level,
    knowledgeLevelSource: "curated",
    prerequisiteIds,
    evidenceMode: "comparative",
  };
}

const nodes = [
  node("root-a", "入口 A", 1),
  node("root-b", "入口 B", 1),
  node("concept-a", "概念 A", 2, ["root-a"]),
  node("concept-b", "概念 B", 2, ["root-b"]),
  node("target", "汇流目标", 3, ["concept-a", "concept-b"]),
];

const relations: ReviewedLearningRelation[] = [
  {
    id: "test-release:root-a->target:recommended-background",
    sourceId: "root-a",
    targetId: "target",
    role: "recommended-background",
    rationale: "这是一条用于测试的推荐背景，不参与目标解锁。",
    reviewBasis: "content-dependency",
    reviewStatus: "reviewed",
    reviewedAt: "2026-07-13",
    releaseId: "test-release",
    version: "1.0.0",
    evidence: [{ kind: "editorial-audit", ref: "test", label: "测试关系依据" }],
  },
];

describe("knowledge gap plan", () => {
  it("builds a complete topological DAG and allocates the selected time", () => {
    const plan = buildKnowledgeGapPlan(nodes, relations, "target", [], 45);
    expect(plan.steps.map((step) => step.id)).toEqual([
      "root-a",
      "concept-a",
      "root-b",
      "concept-b",
      "target",
    ]);
    expect(plan.steps.map((step) => step.layer)).toEqual([1, 2, 1, 2, 3]);
    expect(plan.edges).toHaveLength(4);
    expect(plan.steps.reduce((sum, step) => sum + step.minutes, 0)).toBe(45);
    expect(plan.version).toEqual(
      expect.objectContaining({ schemaVersion: 1, fingerprint: expect.stringMatching(/^kgp-1-/) })
    );
    expect(plan.contexts).toEqual([
      expect.objectContaining({
        role: "recommended-background",
        node: expect.objectContaining({ id: "root-a" }),
      }),
    ]);
  });

  it("keeps the route fingerprint stable across time budgets", () => {
    const shortPlan = buildKnowledgeGapPlan(nodes, relations, "target", [], 20);
    const deepPlan = buildKnowledgeGapPlan(nodes, relations, "target", [], 90);
    expect(shortPlan.version.fingerprint).toBe(deepPlan.version.fingerprint);
    expect(shortPlan.steps.map((step) => step.minutes)).not.toEqual(
      deepPlan.steps.map((step) => step.minutes)
    );
  });

  it("removes mastered ancestors while preserving the known boundary", () => {
    const plan = buildKnowledgeGapPlan(nodes, relations, "target", ["root-a", "concept-a"], 20);
    expect(plan.steps.map((step) => step.id)).toEqual(["root-b", "concept-b", "target"]);
    expect(plan.knownBoundary.map((item) => item.id)).toEqual(["concept-a"]);
    expect(plan.gapCount).toBe(2);
  });

  it("builds the governed real-graph route for a macro diagnosis", () => {
    const plan = buildCatalogKnowledgeGapPlan("economics:us-macro-diagnosis-2026", [], 90);
    expect(plan.available).toBe(true);
    expect(plan.steps.at(-1)?.id).toBe("economics:us-macro-diagnosis-2026");
    expect(plan.steps[0]?.id).toBe("economics:scarcity-flows-incentives");
    expect(plan.contexts.map((context) => context.role)).toEqual([
      "recommended-background",
      "recommended-background",
    ]);
    expect(plan.steps.reduce((sum, step) => sum + step.minutes, 0)).toBe(90);
  });

  it("reports no remaining route gaps once the target itself is confirmed mastered", () => {
    const target = "economics:us-macro-diagnosis-2026";
    const plan = buildCatalogKnowledgeGapPlan(target, [target], 90);
    expect(plan.status).toBe("mastered");
    expect(plan.steps).toEqual([]);
    expect(plan.gapCount).toBe(0);
  });

  it("uses complex analysis as the direct prerequisite for the Riemann hypothesis", () => {
    const target = "mathematics:riemann-hypothesis";
    const plan = buildCatalogKnowledgeGapPlan(target, [], 45);

    expect(plan.edges.filter((edge) => edge.targetId === target)).toEqual([
      { sourceId: "mathematics:complex-analysis", targetId: target },
    ]);
    expect(plan.steps.map(({ id }) => id)).not.toContain("mathematics:numerical-methods");
    expect(buildCatalogKnowledgeGapPlan(target, ["mathematics:complex-analysis"], 45).status).toBe(
      "ready"
    );
  });

  it("uses mathematical concepts rather than biographies in the indirect prerequisites for complex analysis", () => {
    const target = "mathematics:complex-analysis";
    const prerequisites = ["complex-number", "derivative", "integral"].map(
      (slug) => `mathematics:${slug}`
    );
    const plan = buildCatalogKnowledgeGapPlan("mathematics:riemann-hypothesis", [], 45);

    expect(plan.steps.map(({ id }) => id).sort()).toEqual(
      [
        ...prerequisites,
        "mathematics:number-line",
        "mathematics:limit",
        target,
        plan.target.id,
      ].sort()
    );
    expect(
      plan.edges
        .filter(({ targetId }) => targetId === target)
        .map(({ sourceId }) => sourceId)
        .sort()
    ).toEqual([...prerequisites].sort());
    expect(buildCatalogKnowledgeGapPlan(target, prerequisites, 45).status).toBe("ready");
    expect(
      buildCatalogKnowledgeGapPlan(
        target,
        ["mathematics:riemann", "mathematics:euler", "mathematics:abel"],
        45
      ).status
    ).toBe("blocked");
  });

  it("recognizes probability as preparation for information theory", () => {
    const target = "computer-science:information-theory";
    const plan = buildCatalogKnowledgeGapPlan(target, ["mathematics:fourier-analysis"], 45);

    expect(plan.status).toBe("blocked");
    expect(plan.edges.filter((edge) => edge.targetId === target)).toEqual([
      { sourceId: "mathematics:probability", targetId: target },
    ]);
    expect(buildCatalogKnowledgeGapPlan(target, ["mathematics:probability"], 45).status).toBe(
      "ready"
    );
  });

  it("keeps the complex analysis proof optional for the fundamental theorem of algebra", () => {
    const target = "mathematics:fundamental-theorem-of-algebra";
    const complexNumber = "mathematics:complex-number";
    const plan = buildCatalogKnowledgeGapPlan(target, [complexNumber], 45);

    expect(plan.status).toBe("ready");
    expect(plan.contexts).toContainEqual(
      expect.objectContaining({
        role: "recommended-background",
        node: expect.objectContaining({ id: "mathematics:complex-analysis" }),
      })
    );
  });

  it("uses a short budget on an ordered prefix of a longer prerequisite route", () => {
    const plan = buildCatalogKnowledgeGapPlan("literature:distant-reading", [], 20);
    expect(plan.steps.length).toBeGreaterThan(plan.totalMinutes);
    expect(plan.steps.slice(0, 20).every((step) => step.minutes === 1)).toBe(true);
    expect(plan.steps.slice(20).every((step) => step.minutes === 0)).toBe(true);
    expect(plan.steps.at(-1)?.id).toBe(plan.target.id);
    expect(plan.steps.reduce((sum, { minutes }) => sum + minutes, 0)).toBe(20);
  });
});
