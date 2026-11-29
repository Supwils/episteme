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

  it.each(["avaScr", "Java", "Script"])("expands %s to the complete Latin word", (match) => {
    const snippet = "Use JavaScript here.";
    const href = passageHref("/page", snippet, snippet.indexOf(match), match.length);
    expect(decodeURIComponent(href)).toBe("/page#:~:text=JavaScript");
  });

  it.each([
    { snippet: "Use JavaScript here.", match: "JavaScript" },
    { snippet: "Use type safety here.", match: "type safety" },
    { snippet: "研究黑洞的演化。", match: "黑洞" },
    { snippet: "JavaScript here.", match: "avaScr" },
    { snippet: "Use JavaScript", match: "avaScr" },
    { snippet: "Use a JavaScript2 token.", match: "avaScr" },
  ])("preserves $match in $snippet", ({ snippet, match }) => {
    const href = passageHref("/page", snippet, snippet.indexOf(match), match.length);
    expect(decodeURIComponent(href)).toBe(`/page#:~:text=${match}`);
  });
});
