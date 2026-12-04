import { afterEach, describe, expect, it, vi } from "vitest";
import fs from "node:fs";
import { buildValidRoutes } from "@/scripts/valid-routes";
import {
  acceptRandomArticleUrl,
  listRandomArticleUrls,
  pickRandomArticleUrl,
  toRedirectLocation,
} from "../random-article";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("pickRandomArticleUrl", () => {
  it("drops archived practice URLs even if the local search file predates the archive", () => {
    expect(
      acceptRandomArticleUrl("/mathematics/practice/stitch-a-one-way-inspection-route")
    ).toBeNull();
    expect(listRandomArticleUrls().some((url) => url.split("/")[2] === "practice")).toBe(false);
  });
  it("keeps lab entries that target a page section out of the redirect pool", () => {
    expect(
      acceptRandomArticleUrl("/mathematics/concepts/probability#probability-sampling")
    ).toBeNull();
    expect(acceptRandomArticleUrl("/economics/simulations/list?sim=auction")).toBeNull();
    const urls = listRandomArticleUrls();
    expect(urls.filter((url) => /[?#]|%23|%3F/i.test(toRedirectLocation(url)))).toEqual([]);
  });

  it("falls back on an unavailable index and retries the next request", async () => {
    vi.resetModules();
    const picker = await import("../random-article");
    const readIndex = vi.spyOn(fs, "readFileSync").mockImplementationOnce(() => {
      throw new Error("temporary read failure");
    });
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.spyOn(Math, "random").mockReturnValue(0);

    expect(picker.pickRandomArticleUrl()).toBe("/daily");
    expect(picker.pickRandomArticleUrl()).toBe(picker.listRandomArticleUrls()[0]);
    expect(readIndex).toHaveBeenCalledTimes(2);
  });

  it("returns a real search-index article route, not a fallback shell", () => {
    vi.spyOn(Math, "random").mockReturnValue(0);
    const urls = listRandomArticleUrls();
    expect(pickRandomArticleUrl()).toBe(urls[0]);
    expect(urls[0]).not.toBe("/daily");
    expect(buildValidRoutes().has(urls[0]!)).toBe(true);
  });

  it("covers the far end of the pool as well", () => {
    vi.spyOn(Math, "random").mockReturnValue(0.999999);
    const urls = listRandomArticleUrls();
    expect(pickRandomArticleUrl()).toBe(urls[urls.length - 1]);
    expect(buildValidRoutes().has(urls.at(-1)!)).toBe(true);
  });

  it("falls back to /daily when the index draw is out of range", () => {
    vi.spyOn(Math, "random").mockReturnValue(1);
    expect(pickRandomArticleUrl()).toBe("/daily");
  });

  it("never lands on a domain homepage or a one-segment shell", () => {
    vi.spyOn(Math, "random").mockReturnValue(0);
    const url = pickRandomArticleUrl();
    expect(url.split("/").filter(Boolean).length).toBeGreaterThanOrEqual(3);
  });

  it("draws from thinkers and knowledge-base pages, not only generic entries", () => {
    const urls = listRandomArticleUrls();
    expect(urls.length).toBeGreaterThan(2000);
    expect(urls.some((u) => u.startsWith("/philosophy/thinkers/"))).toBe(true);
    expect(urls.some((u) => u.includes("/knowledge-base/"))).toBe(true);
    expect(urls.every((u) => u.split("/").filter(Boolean).length >= 3)).toBe(true);
  });

  it("encodes CJK figure slugs but leaves knowledge-base CJK as UTF-8", () => {
    const urls = listRandomArticleUrls();
    const figures = urls.filter((u) => u.startsWith("/human-history/figures/"));
    const kbCjk = urls.find((u) => u.includes("/knowledge-base/") && /[\u4e00-\u9fff]/.test(u));
    expect(figures.length).toBeGreaterThan(0);
    expect(
      figures.every((u) => {
        const last = u.split("/").at(-1) ?? "";
        return last === encodeURIComponent(decodeURIComponent(last));
      })
    ).toBe(true);
    expect(kbCjk).toBeDefined();
    expect(kbCjk).toMatch(/[\u4e00-\u9fff]/);
    expect(kbCjk).not.toMatch(/%E/);

    const historyKb = urls.find(
      (u) => u.startsWith("/human-history/knowledge/") && /[\u4e00-\u9fff]/.test(u)
    );
    expect(historyKb).toBeDefined();
    expect(historyKb).not.toMatch(/%E/);
    expect(buildValidRoutes().has(historyKb!)).toBe(true);
  });

  it("drops protocol-relative and off-site index urls before they can redirect", () => {
    expect(acceptRandomArticleUrl("//evil.example/a/b")).toBeNull();
    expect(acceptRandomArticleUrl("https://evil.example/a/b")).toBeNull();
    expect(acceptRandomArticleUrl("/\\evil.example/a/b")).toBeNull();
    expect(acceptRandomArticleUrl("/only/two")).toBeNull();
    expect(acceptRandomArticleUrl("/philosophy/thinkers/socrates")).toBe(
      "/philosophy/thinkers/socrates"
    );
    expect(toRedirectLocation("//evil.example/a/b")).toBe("/daily");
    expect(toRedirectLocation("https://evil.example/a/b")).toBe("/daily");
  });

  it("makes every pool URL safe for a Location header", () => {
    const urls = listRandomArticleUrls();
    expect(urls.some((u) => /[\u4e00-\u9fff]/.test(u))).toBe(true);
    for (const url of urls) {
      const location = toRedirectLocation(url);
      expect(location).toMatch(/^[\x00-\x7F]+$/);
      expect(toRedirectLocation(location)).toBe(location);
    }
  });
});
