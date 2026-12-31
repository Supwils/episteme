// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { subjectMap } from "@/lib/subject-map";
import { graphHref, requestsFullGraph } from "@/subjects/knowledge-graph/lib/graph-href";
import { SubjectMap } from "../SubjectMap";

const push = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));

afterEach(() => {
  cleanup();
  push.mockClear();
  window.history.replaceState(null, "", "/knowledge-graph");
});

describe("subject map", () => {
  const map = subjectMap();

  it("shows all 22 subjects and joins every pair it lists", () => {
    expect(map.nodes).toHaveLength(22);
    expect(new Set(map.nodes.map(({ short }) => short)).size).toBe(22);
    for (const node of map.nodes) {
      expect(node.links.length).toBeGreaterThan(0);
      for (const { domain } of node.links) {
        const joined = map.chords.some(
          ({ from, to }) => [from, to].includes(node.id) && [from, to].includes(domain)
        );
        expect(joined, `${node.id} → ${domain}`).toBe(true);
      }
    }
  });

  it("explains a subject on the first press and opens its articles on the second", () => {
    render(<SubjectMap map={map} totalNodes={1} />);
    const ring = screen.getByRole("group", { name: /个学科和它们之间的联系/ });
    const medicine = within(ring).getByRole("link", { name: /^医学与公共卫生/ });

    fireEvent.click(medicine);
    expect(screen.getByRole("heading", { name: "医学与公共卫生" })).toBeTruthy();
    expect(new URL(window.location.href).searchParams.get("subject")).toBe("medicine");
    expect(push).not.toHaveBeenCalled();

    fireEvent.click(medicine);
    expect(push).toHaveBeenCalledWith("/knowledge-graph?domain=medicine");
  });
});

describe("graph addresses", () => {
  it("keeps the map for a bare address and the graph for any filter", () => {
    expect(requestsFullGraph(new URLSearchParams())).toBe(false);
    expect(requestsFullGraph(new URLSearchParams("source=nav&subject=law"))).toBe(false);
    expect(requestsFullGraph(new URLSearchParams("focus=law:x"))).toBe(true);
    expect(graphHref("/knowledge-graph", new URLSearchParams("source=nav"))).toBe(
      "/knowledge-graph?source=nav&layout=force"
    );
    expect(graphHref("/knowledge-graph", new URLSearchParams("level=2"))).toBe(
      "/knowledge-graph?level=2"
    );
  });
});
