import { describe, expect, it } from "vitest";
import { parseSearchPage, passageHref, searchPageHref } from "../search-navigation";

describe("search result navigation", () => {
  it("reads one bounded, positive integer from the URL", () => {
    expect(parseSearchPage(["3", "5"])).toBe(3);
    for (const invalid of [undefined, "", "0", "-8", "0.5", "Infinity", "1e5", "9".repeat(30)]) {
      expect(parseSearchPage(invalid)).toBe(1);
    }
  });

  it("preserves the literal search and filter across pages", () => {
    const url = new URL(searchPageHref("三体 + C#", "cosmology", 3), "http://localhost");
    expect([...url.searchParams]).toEqual([
      ["q", "三体 + C#"],
      ["domain", "cosmology"],
      ["page", "3"],
    ]);
    expect(searchPageHref("word")).toBe("/search?q=word");
  });

  it("keeps an existing anchor and quotes text directive delimiters", () => {
    expect(passageHref("/page#section", "a-b,c&d", 1, 5)).toBe("/page#section:~:text=%2Db%2Cc%26");
  });
});
