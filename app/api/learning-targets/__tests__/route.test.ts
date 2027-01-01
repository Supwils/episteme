import { describe, expect, it, vi } from "vitest";
import graphSnapshot from "@/subjects/knowledge-graph/data/aggregate-snapshot.json";
import { GET } from "@/app/api/learning-targets/route";
import {
  buildKnowledgeBranchCatalog,
  searchKnowledgeBranchTargets,
} from "@/lib/knowledge-branch-catalog";
import * as branchCatalog from "@/lib/knowledge-branch-catalog";
import { buildKnowledgeTargetPlan, type KnowledgeBranchTarget } from "@/lib/knowledge-branch";
import { buildLearningPlanCatalog } from "@/lib/knowledge-learning-plan-catalog";

describe("learning target API", () => {
  it.each([
    { input: "热".repeat(119) + "𠀀", expected: "热".repeat(119) + "𠀀" },
    { input: "𠀀".repeat(121), expected: "𠀀".repeat(120) },
    { input: "  自然选择  ", expected: "自然选择" },
  ])("passes a canonical code-point query to the target search", async ({ input, expected }) => {
    const search = vi.spyOn(branchCatalog, "searchKnowledgeBranchTargets");
    try {
      const response = await GET(
        new Request(`https://episteme.test/api/learning-targets?q=${encodeURIComponent(input)}`)
      );
      expect(response.status).toBe(200);
      expect(search).toHaveBeenCalledWith(expect.anything(), expected, 20, expect.anything());
    } finally {
      search.mockRestore();
    }
  });

  it("rejects a repeated filter so the first value cannot hide a second one", async () => {
    const response = await GET(
      new Request("https://episteme.test/api/learning-targets?domain=sociology&domain=philosophy")
    );
    expect(response.status).toBe(400);
    expect(response.headers.get("cache-control")).toBe("private, no-store");
  });

  it.each(["__proto__", "constructor", "toString"])(
    "rejects inherited filter keys: %s",
    async (key) => {
      for (const field of ["domain", "confidence"]) {
        const response = await GET(
          new Request(`https://episteme.test/api/learning-targets?${field}=${key}`)
        );
        expect(response.status).toBe(400);
      }
    }
  );

  it("returns compact search results and full attachment details on demand", async () => {
    const searchResponse = await GET(
      new Request("https://episteme.test/api/learning-targets?q=AI%20%E4%BC%A6%E7%90%86")
    );
    expect(searchResponse.status).toBe(200);
    const search = (await searchResponse.json()) as {
      summary: { nodeCount: number };
      results: { id: string; distance: number; candidateCount: number }[];
    };
    expect(search.summary.nodeCount).toBe(graphSnapshot.branch.nodeCount);
    // candidateCount 随正文跨域链接增减而变（等距候选数），只断言 id 与距离
    expect(search.results[0]).toMatchObject({
      id: "philosophy:ai-ethics",
      distance: 1,
    });
    expect(search.results).toHaveLength(1);

    const detailResponse = await GET(
      new Request("https://episteme.test/api/learning-targets?id=philosophy%3Aai-ethics")
    );
    const detail = (await detailResponse.json()) as {
      target: { anchorNodeId: string; branchPath: unknown[]; anchorCandidates: unknown[] };
    };
    // 锚点在等距候选间由 tie-break 决定、且候选 top-3 封顶（见 knowledge-branch.test.ts），
    // 正文跨域链接会改写 top-3 成员，故不断言具体锚点 id。
    expect(detail.target.anchorCandidates.length).toBeGreaterThan(0);
    expect(detail.target.branchPath).toHaveLength(2);
  });

  it.each([
    { slug: "miller", articleHref: undefined },
    { slug: "darwin", articleHref: "/life-science/scientists/darwin" },
  ])("plans a scientist route with only available links: $slug", async ({ slug, articleHref }) => {
    const id = `lifescience:${slug}`;
    const response = await GET(
      new Request(`https://episteme.test/api/learning-targets?id=${encodeURIComponent(id)}`)
    );
    expect(response.status).toBe(200);
    const { target } = (await response.json()) as { target: KnowledgeBranchTarget };
    expect(target.id).toBe(id);
    expect(target.articleHref).toBe(articleHref);
    for (const candidate of target.anchorCandidates) {
      expect(candidate.branchPath.at(-1)).toMatchObject({
        nodeId: id,
        graphHref: expect.stringContaining(`focus=${encodeURIComponent(id)}`),
      });
      expect(candidate.branchPath.at(-1)?.articleHref).toBe(articleHref);
    }

    const plan = buildKnowledgeTargetPlan(buildLearningPlanCatalog(), target, {
      startLevel: 1,
      minutes: 45,
    });
    expect(plan.steps.at(-1)).toMatchObject({
      nodeId: id,
      graphHref: expect.stringContaining(`focus=${encodeURIComponent(id)}`),
    });
    expect(plan.steps.at(-1)?.articleHref).toBe(articleHref);
  });

  it("filters aggregate terrain selections and rejects malformed filters", async () => {
    // Never assert that a specific (domain, level, confidence) cell is
    // non-empty: cross-domain link edits shift nodes between confidence
    // buckets (on 2026-07-27 every sociology L4 contextual node became
    // direct, emptying that cell and breaking the previous version of this
    // test). The intent is "filter parameters take effect", so assert
    // whole-set properties instead: the API returns exactly the rows the
    // same filter yields on the local catalog (an ignored or broken filter
    // fails this regardless of whether the chosen cell happens to be
    // empty), every returned row matches the filter, and the filtered set
    // is narrower than the unfiltered catalog.
    const catalog = buildKnowledgeBranchCatalog();
    const expected = searchKnowledgeBranchTargets(catalog, "", 20, {
      domainId: "sociology",
      level: 4,
      confidence: "direct",
    });

    const response = await GET(
      new Request(
        "https://episteme.test/api/learning-targets?domain=sociology&level=4&confidence=direct"
      )
    );
    const data = (await response.json()) as {
      summary: { nodeCount: number };
      results: { id: string; domainLabel: string; level: number; confidence: string }[];
    };
    expect(response.status).toBe(200);
    expect(data.results.map((result) => result.id)).toEqual(expected.map((target) => target.id));
    expect(data.results.length).toBeLessThan(data.summary.nodeCount);
    expect(
      data.results.every(
        (result) =>
          result.domainLabel === "社会学" && result.level === 4 && result.confidence === "direct"
      )
    ).toBe(true);

    const invalid = await GET(
      new Request("https://episteme.test/api/learning-targets?domain=unknown&level=9")
    );
    expect(invalid.status).toBe(400);
    expect(invalid.headers.get("cache-control")).toBe("private, no-store");
  });

  it("rejects an unknown target with a clear 404", async () => {
    const response = await GET(
      new Request("https://episteme.test/api/learning-targets?id=missing-node")
    );
    expect(response.status).toBe(404);
    expect(response.headers.get("cache-control")).toBe("private, no-store");
    await expect(response.json()).resolves.toEqual({ error: "Unknown knowledge target" });
  });

  it("truncates an oversized search query instead of scanning the raw string", async () => {
    const long = `AI 伦理${"x".repeat(500)}`;
    const truncated = long.slice(0, 120);
    const [longResponse, truncatedResponse] = await Promise.all([
      GET(new Request(`https://episteme.test/api/learning-targets?q=${encodeURIComponent(long)}`)),
      GET(
        new Request(`https://episteme.test/api/learning-targets?q=${encodeURIComponent(truncated)}`)
      ),
    ]);
    expect(longResponse.status).toBe(200);
    expect(truncatedResponse.status).toBe(200);
    const longBody = (await longResponse.json()) as { results: { id: string }[] };
    const truncatedBody = (await truncatedResponse.json()) as { results: { id: string }[] };
    expect(longBody.results.map((result) => result.id)).toEqual(
      truncatedBody.results.map((result) => result.id)
    );
  });

  it("rejects an oversized target id without scanning the catalog", async () => {
    const response = await GET(
      new Request(`https://episteme.test/api/learning-targets?id=${"a".repeat(201)}`)
    );
    expect(response.status).toBe(404);
    expect(response.headers.get("cache-control")).toBe("private, no-store");
    await expect(response.json()).resolves.toEqual({ error: "Unknown knowledge target" });
  });
});
