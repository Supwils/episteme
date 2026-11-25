import { describe, expect, it } from "vitest";
import { groupTitleResults, type SearchResult } from "../search/types";

const hit = (url: string, section: string): SearchResult => ({
  title: url,
  subtitle: "",
  url,
  section,
  kind: "article",
});

describe("groupTitleResults", () => {
  it("orders domains by their best hit and preserves rank within each domain", () => {
    const title = [
      hit("/medicine/a", "medicine"),
      hit("/universe-physics/a", "physics"),
      hit("/philosophy/a", "philosophy"),
      hit("/medicine/b", "medicine"),
    ];
    const ordered = Array.from(groupTitleResults(title).values()).flat();
    expect(ordered.map((r) => r.url)).toEqual([
      "/medicine/a",
      "/medicine/b",
      "/universe-physics/a",
      "/philosophy/a",
    ]);
  });

  it("drops results from unknown sections and keeps score order within a section", () => {
    const title = [
      hit("/nope/a", "alchemy"),
      hit("/philosophy/b", "philosophy"),
      hit("/philosophy/a", "philosophy"),
    ];
    expect(
      groupTitleResults(title)
        .get("philosophy")
        ?.map((r) => r.url)
    ).toEqual(["/philosophy/b", "/philosophy/a"]);
    expect(groupTitleResults(title).size).toBe(1);
  });
});
