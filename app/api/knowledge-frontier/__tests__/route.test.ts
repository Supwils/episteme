import { describe, expect, it } from "vitest";
import graphSnapshot from "@/subjects/knowledge-graph/data/aggregate-snapshot.json";
import { POST } from "../route";

function request(body: unknown): Request {
  return new Request("http://localhost/api/knowledge-frontier", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

describe("knowledge frontier API", () => {
  it.each([{ toString: null }, { toString: "1" }, [1], [], true, null].map((level) => ({ level })))(
    "rejects a non-scalar knowledge level without throwing: %j",
    async ({ level }) => {
      const response = await POST(request({ knownIds: [], filter: { status: "ready", level } }));
      expect(response.status).toBe(400);
      await expect(response.json()).resolves.toEqual({ error: "Invalid frontier request" });
    }
  );

  it.each([1, "1"])("preserves numeric and string knowledge levels: %j", async (level) => {
    const response = await POST(request({ knownIds: [], filter: { status: "ready", level } }));
    expect(response.status).toBe(200);
    expect(response.headers.get("Cache-Control")).toBe("private, no-store");
  });

  it.each(["__proto__", "constructor", "toString"])(
    "rejects inherited filter keys: %s",
    async (key) => {
      for (const filter of [{ status: key }, { status: "ready", domainId: key }]) {
        const response = await POST(request({ knownIds: [], filter }));
        expect(response.status).toBe(400);
      }
    }
  );

  it("returns a private, complete frontier without persisting the profile", async () => {
    const response = await POST(request({ knownIds: [], filter: { status: "ready", limit: 3 } }));
    const data = (await response.json()) as {
      summary: { nodeCount: number; readyCount: number };
      results: unknown[];
    };
    expect(response.status).toBe(200);
    expect(response.headers.get("Cache-Control")).toBe("private, no-store");
    expect(response.headers.get("X-Profile-Storage")).toBe("local-only");
    // Aggregate pinned by the snapshot — run `pnpm update-graph-snapshot` after content changes.
    expect(data.summary.nodeCount).toBe(graphSnapshot.branch.nodeCount);
    expect(data.summary.readyCount).toBeGreaterThan(0);
    expect(data.results).toHaveLength(3);
  });

  it.each([
    { slug: "miller", query: "米勒", status: "ready", articleHref: undefined },
    {
      slug: "darwin",
      query: "达尔文",
      status: "blocked",
      articleHref: "/life-science/scientists/darwin",
    },
  ])("exposes only published scientist articles in the frontier: $slug", async (fixture) => {
    const { slug, query, status, articleHref } = fixture;
    const id = `lifescience:${slug}`;
    const response = await POST(request({ knownIds: [], filter: { status, query } }));
    const data = (await response.json()) as {
      results: { id: string; articleHref?: string; graphHref: string }[];
    };
    const result = data.results.find((node) => node.id === id);
    expect(response.status).toBe(200);
    expect(result).toBeDefined();
    expect(result?.articleHref).toBe(articleHref);
    expect(result?.graphHref).toContain(`focus=${encodeURIComponent(id)}`);
  });

  it("moves an explicitly confirmed node into mastered state", async () => {
    const response = await POST(
      request({
        knownIds: ["computer-science:abstraction"],
        filter: { status: "mastered" },
      })
    );
    const data = (await response.json()) as {
      summary: { masteredCount: number };
      results: { id: string; status: string }[];
    };
    expect(data.summary.masteredCount).toBe(1);
    expect(data.results).toContainEqual(
      expect.objectContaining({ id: "computer-science:abstraction", status: "mastered" })
    );
  });

  it("rejects invalid statuses and oversized profiles", async () => {
    const invalidStatus = await POST(request({ knownIds: [], filter: { status: "guessed" } }));
    const oversized = await POST(
      request({
        knownIds: Array.from({ length: 2001 }, (_, index) => `node-${index}`),
        filter: { status: "ready" },
      })
    );
    expect(invalidStatus.status).toBe(400);
    expect(oversized.status).toBe(400);
  });

  it("rejects pagination values outside the supported range", async () => {
    const negativeOffset = await POST(
      request({ knownIds: [], filter: { status: "ready", offset: -1 } })
    );
    const emptyPage = await POST(request({ knownIds: [], filter: { status: "ready", limit: 0 } }));
    const oversizedPage = await POST(
      request({ knownIds: [], filter: { status: "ready", limit: 101 } })
    );

    expect(negativeOffset.status).toBe(400);
    expect(emptyPage.status).toBe(400);
    expect(oversizedPage.status).toBe(400);
  });

  it.each([1, true, { toString: "physics" }, ["physics"]])(
    "rejects a non-string domain filter instead of ignoring it: %j",
    async (domainId) => {
      const response = await POST(request({ knownIds: [], filter: { status: "ready", domainId } }));
      expect(response.status).toBe(400);
    }
  );

  it.each([1, true, ["熵"], { q: "熵" }])(
    "rejects a non-string query instead of ignoring it: %j",
    async (query) => {
      const response = await POST(request({ knownIds: [], filter: { status: "ready", query } }));
      expect(response.status).toBe(400);
    }
  );

  it("rejects a pagination offset larger than the catalog can ever need", async () => {
    const oversizedOffset = await POST(
      request({ knownIds: [], filter: { status: "ready", offset: 10_001 } })
    );
    const unsafeInteger = await POST(
      request({ knownIds: [], filter: { status: "ready", offset: Number.MAX_SAFE_INTEGER } })
    );
    expect(oversizedOffset.status).toBe(400);
    expect(unsafeInteger.status).toBe(400);
  });
});
