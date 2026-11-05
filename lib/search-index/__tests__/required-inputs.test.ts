import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => {
  vi.restoreAllMocks();
  vi.doUnmock("@/content/economics/debates-data");
  vi.resetModules();
});

describe("entity index inputs", () => {
  it("exposes document collection through the generator's public entry point", async () => {
    const entry = await import("../../search-index");
    expect(typeof entry.collectEntityDocuments).toBe("function");
  });

  it("rejects a missing required source instead of caching a partial index", async () => {
    vi.doMock("@/content/economics/debates-data", () => {
      throw new Error("required debate source unavailable");
    });
    const { getSearchIndex } = await import("../index");
    await expect(getSearchIndex().then(() => undefined)).rejects.toThrow();
  });

  it("does not retain a failed collection, and rejects an unexpectedly empty one", async () => {
    const { ENTITY_COLLECTORS } = await import("../collectors");
    const { getSearchIndex } = await import("../index");
    vi.spyOn(ENTITY_COLLECTORS, "economics").mockResolvedValueOnce([]);
    await expect(getSearchIndex()).rejects.toThrow(
      "Required entity collection is empty: economics"
    );
    const recovered = await getSearchIndex();
    expect(recovered.documents.some((document) => document.section === "economics")).toBe(true);
  });
});
