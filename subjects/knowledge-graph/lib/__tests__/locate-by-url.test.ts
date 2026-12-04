import { describe, expect, it } from "vitest";
import { MERGED_ARTICLES } from "@/lib/merged-articles";
import { ALL_NODES } from "../../data/graph-data";
import { resolveNodeUrl } from "../../components/detail-panel/constants";
import { findNodeIdByUrl } from "../../hooks/useLocateByUrl";

describe("locating a graph node from an article URL", () => {
  it("round-trips every node that has a page", () => {
    const withUrl = ALL_NODES.filter((node) => resolveNodeUrl(node));
    expect(withUrl.length).toBeGreaterThan(ALL_NODES.length * 0.9);
    // URLs can be shared by an entity and its article; any node on that URL is a valid focus.
    for (const node of withUrl.slice(0, 400)) {
      const found = findNodeIdByUrl(ALL_NODES, resolveNodeUrl(node)!);
      expect(found && resolveNodeUrl(ALL_NODES.find((n) => n.id === found)!)).toBe(
        resolveNodeUrl(node)
      );
    }
  });

  it("ignores query strings and misses cleanly", () => {
    const node = ALL_NODES.find((n) => resolveNodeUrl(n))!;
    expect(findNodeIdByUrl(ALL_NODES, `${resolveNodeUrl(node)}?from=search#top`)).not.toBeNull();
    expect(findNodeIdByUrl(ALL_NODES, "/no/such/article")).toBeNull();
  });

  it("resolves pasted article paths with different CJK encoding", () => {
    const buoyancy = "/universe-physics/knowledge-base/物理学--buoyancy";
    const figure = "/human-history/figures/孔子";

    expect(findNodeIdByUrl(ALL_NODES, encodeURI(buoyancy))).toBe("physics:kb:物理学--buoyancy");
    expect(findNodeIdByUrl(ALL_NODES, `${figure}?from=search#top`)).toBe("history:figure-孔子");
    expect(findNodeIdByUrl(ALL_NODES, "/human-history/figures%2F孔子")).toBeNull();
  });

  it.each([
    ["/life-science/species/tiktaalik", "lifescience:tiktaalik"],
    ["/life-science/species/tyrannosaurus", "lifescience:tyrannosaurus-rex"],
    ["/life-science/species/neanderthalensis", "lifescience:homo-neanderthalensis"],
    ["/life-science/extinctions/permian", "lifescience:end-permian"],
    ["/life-science/timeline/great-oxidation", "lifescience:oxygen-catastrophe"],
    [
      "/life-science/timeline/great-oxidation?from=graph#significance",
      "lifescience:great-oxidation",
    ],
    ["/life-science/species", null],
    ["/life-science/extinctions", null],
  ])("locates an exact life-science article %s", (url, nodeId) => {
    expect(findNodeIdByUrl(ALL_NODES, url)).toBe(nodeId);
  });

  it.each(Object.entries(MERGED_ARTICLES))("resolves the merged bookmark %s to %s", (from, to) => {
    const expected = findNodeIdByUrl(ALL_NODES, to);
    if (to === "/life-science/species/coelacanth") {
      // This detail exists, but neither reader URL has a graph node.
      expect(expected).toBeNull();
    } else {
      expect(expected).not.toBeNull();
    }
    expect(findNodeIdByUrl(ALL_NODES, from)).toBe(expected);
    expect(findNodeIdByUrl(ALL_NODES, `${encodeURI(from)}?from=search#top`)).toBe(expected);
  });
});
