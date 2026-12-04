import { describe, expect, it } from "vitest";
import { ALL_NODES } from "../../data/graph-data";
import type { GraphNode } from "../../data/types";
import { NODE_TYPE_LABELS, nodeTypeLabel } from "../constants";

// A label that names a discipline may only appear on that discipline's nodes.
const DISCIPLINE_WORDS: [string, GraphNode["domain"][]][] = [
  ["历史", ["history"]],
  ["哲学", ["philosophy"]],
  ["经济", ["economics"]],
  ["医学", ["medicine"]],
  ["计算机", ["computer-science"]],
  ["政体", ["political-science"]],
  ["心理", ["psychology"]],
  ["数学", ["mathematics"]],
  ["地质", ["earth-science"]],
  ["化学", ["chemistry"]],
];

describe("graph node type labels", () => {
  it("words an event for the domain it belongs to", () => {
    const nodes = new Map(ALL_NODES.map((node) => [node.id, node]));
    const oxidation = nodes.get("lifescience:great-oxidation");
    expect(oxidation).toMatchObject({ type: "event", domain: "life-science" });
    expect(nodeTypeLabel(oxidation!)).toBe("事件");
    expect(nodeTypeLabel({ type: "event", domain: "law" })).toBe("事件");
    expect(nodeTypeLabel({ type: "event", domain: "history" })).toBe("历史事件");
  });

  it("keeps the established wording inside each type's home domain", () => {
    expect(nodeTypeLabel({ type: "figure", domain: "history" })).toBe("历史人物");
    expect(nodeTypeLabel({ type: "thinker", domain: "philosophy" })).toBe("哲学家");
    expect(nodeTypeLabel({ type: "school", domain: "philosophy" })).toBe("哲学流派");
    expect(nodeTypeLabel({ type: "question", domain: "philosophy" })).toBe("哲学问题");
    expect(nodeTypeLabel({ type: "theory", domain: "economics" })).toBe("经济理论");
    expect(nodeTypeLabel({ type: "pioneer", domain: "computer-science" })).toBe("计算机先驱");
    expect(nodeTypeLabel({ type: "institution", domain: "political-science" })).toBe("制度与政体");
    expect(nodeTypeLabel({ type: "technology", domain: "medicine" })).toBe("医学技术");
  });

  it("never puts another discipline's name on a node", () => {
    const wrong = new Set<string>();
    for (const node of ALL_NODES) {
      const label = nodeTypeLabel(node);
      for (const [word, domains] of DISCIPLINE_WORDS) {
        if (label.includes(word) && !domains.includes(node.domain)) {
          wrong.add(`${node.domain}/${node.type}: ${label}`);
        }
      }
    }
    expect([...wrong]).toEqual([]);
  });

  it("gives a type shared by several domains a discipline-free type-only label", () => {
    const domainsByType = new Map<GraphNode["type"], Set<GraphNode["domain"]>>();
    for (const node of ALL_NODES) {
      const domains = domainsByType.get(node.type) ?? new Set();
      domains.add(node.domain);
      domainsByType.set(node.type, domains);
    }
    const wrong = [...domainsByType]
      .filter(([, domains]) => domains.size > 1)
      .map(([type]) => NODE_TYPE_LABELS[type])
      .filter((label) => DISCIPLINE_WORDS.some(([word]) => label.includes(word)));
    expect(wrong).toEqual([]);
  });
});
