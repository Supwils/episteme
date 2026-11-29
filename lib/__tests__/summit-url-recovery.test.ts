import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { existsSync, readFileSync } = vi.hoisted(() => ({
  existsSync: vi.fn(),
  readFileSync: vi.fn(),
}));
vi.mock("node:fs", () => ({ existsSync, readFileSync }));

const article = "/philosophy/thinkers/plato";
const payload = JSON.stringify({ [article]: ["philosophy", "philosophy:plato"] });

beforeEach(() => {
  vi.resetModules();
  existsSync.mockReset().mockReturnValue(true);
  readFileSync.mockReset().mockReturnValue(payload);
  vi.spyOn(console, "warn").mockImplementation(() => {});
});

afterEach(() => vi.restoreAllMocks());

describe("optional mountain locator", () => {
  it("keeps an article usable through a damaged index read and retries", async () => {
    readFileSync.mockReturnValueOnce("{");
    const { summitLocateForUrl } = await import("../summit-url");

    expect(summitLocateForUrl(article)).toBeNull();
    expect(summitLocateForUrl(article)?.nodeId).toBe("philosophy:plato");
    expect(readFileSync).toHaveBeenCalledTimes(2);
  });

  it("discovers a snapshot made available after the first lookup", async () => {
    existsSync.mockReturnValueOnce(false);
    const { summitLocateForUrl } = await import("../summit-url");

    expect(summitLocateForUrl(article)).toBeNull();
    expect(summitLocateForUrl(article)?.domain).toBe("philosophy");
    expect(readFileSync).toHaveBeenCalledOnce();
  });
});
