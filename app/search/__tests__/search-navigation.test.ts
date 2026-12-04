import { describe, expect, it } from "vitest";
import { passageHref } from "@/lib/search/passage-navigation";
import { parseSearchPage, searchPageHref } from "../search-navigation";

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
    expect(passageHref("/page#section", { text: "-b,c&" })).toBe(
      "/page#section:~:text=%2Db%2Cc%26"
    );
  });

  it("starts a fragment when the article URL has no anchor", () => {
    const href = passageHref("/page", { text: "黑洞" });
    expect(href).toBe("/page#:~:text=黑洞");
    expect(new URL(href, "https://example.test").hash).toBe("#:~:text=%E9%BB%91%E6%B4%9E");
  });

  it("places the contextual directive first and encodes each part separately", () => {
    expect(passageHref("/page#section", { text: "-b,c&", prefix: "a-", suffix: ",d&" })).toBe(
      "/page#section:~:text=a%2D-,%2Db%2Cc%26,-%2Cd%26&text=%2Db%2Cc%26"
    );
    expect(passageHref("/page", { text: "word", suffix: "next" })).toBe(
      "/page#:~:text=word,-next&text=word"
    );
  });
});
