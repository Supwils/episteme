// @vitest-environment happy-dom
import { renderToStaticMarkup } from "react-dom/server";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { SummitDirectory } from "@/app/knowledge-summit/SummitDirectory";
import { SummitHashPanel } from "@/app/knowledge-summit/[domain]/SummitHashPanel";
import { panelNodeFromElement, summitIndexFromHash } from "@/app/knowledge-summit/summit-dom";
import { summitAnchor, summitNodeHref } from "@/lib/summit-anchor";
import { summitCatalog } from "@/lib/summit-catalog";
import { buildSummitModel } from "@/lib/summit-model";
import { summitLocateForUrl } from "@/lib/summit-url";

const publishedArticle = "/philosophy/concepts/effective-altruism-detail";
const model = buildSummitModel();
const article = model.nodes.find((node) => node.url === publishedArticle)!;

afterEach(() => {
  cleanup();
  document.body.replaceChildren();
  window.history.replaceState(null, "", "/");
});

describe("summit deep links", () => {
  it("resolves CJK article paths in either URL form", () => {
    const buoyancy = "/universe-physics/knowledge-base/物理学--buoyancy";
    expect(summitLocateForUrl(`${encodeURI(buoyancy)}?path=physics-grand-tour#flow`)).toEqual({
      domain: "universe-physics",
      nodeId: "physics:kb:物理学--buoyancy",
    });
    expect(summitLocateForUrl("/human-history/figures/孔子")).toEqual({
      domain: "human-history",
      nodeId: "history:figure-孔子",
    });
  });

  it("keeps the published anchor for effective altruism when its array position changes", () => {
    // Render the directory without hydration, at a position reserved for a different old article.
    const moved = { ...article, index: 0, neighbors: [], prereq: [] };
    document.body.innerHTML = renderToStaticMarkup(
      <SummitDirectory groups={summitCatalog([moved])} nodes={[moved]} />
    );
    const old = document.getElementById("summit-node-206");
    const exact = document.getElementById(summitAnchor(article.id));
    expect(old?.querySelector("a")).toBe(exact);
    expect(exact?.getAttribute("href")).toBe(publishedArticle);
    expect(summitIndexFromHash("#summit-node-206")).toBe(0);
    expect(summitIndexFromHash("#summit-node-0")).toBeNull();
    expect(summitIndexFromHash("#summit-node-999999")).toBeNull();
    const location = summitLocateForUrl(publishedArticle)!;
    const { hash } = new URL(
      summitNodeHref(location.domain, location.nodeId),
      "https://example.test"
    );
    expect(summitIndexFromHash(hash)).toBe(0);
  });

  it("preserves stable targets for prerequisites and neighbors, including non-ASCII IDs", () => {
    const target = model.nodes.find((node) => /[\u4e00-\u9fff]/.test(node.id))!;
    const source = { ...article, index: 0, neighbors: [1], prereq: [] };
    const neighbor = { ...target, index: 1, neighbors: [], prereq: [] };
    const nodes = [source, neighbor];
    document.body.innerHTML = renderToStaticMarkup(
      <SummitDirectory groups={summitCatalog(nodes)} nodes={nodes} />
    );
    const link = panelNodeFromElement(0)?.neighbors[0];
    expect(link?.nodeId).toBe(neighbor.id);
    const url = new URL(summitNodeHref(link!.domain, link!.nodeId!), "https://example.test");
    expect(url.pathname).toBe(`/knowledge-summit/${neighbor.routeDomain}`);
    expect(summitIndexFromHash(url.hash)).toBe(1);
    expect(summitIndexFromHash("#summit-id-%")).toBeNull();
  });

  function mountPhilosophyPanel() {
    const domain = "philosophy";
    const source = model.nodes.find((node) => node.id === "philosophy:african-philosophy")!;
    // Prerequisites follow the article's metadata, so take whichever one it has now.
    const prerequisite = model.nodes[source.prereq[0]!]!;
    const nodes = [
      { ...source, index: 0, prereq: [1], neighbors: [] },
      { ...prerequisite, index: 1, prereq: [], neighbors: [] },
    ];
    const path = `/knowledge-summit/${domain}?view=compact`;
    const hashFor = (id: string) => `#${encodeURIComponent(summitAnchor(id))}`;
    const state = { __NA: true, view: "compact" };
    window.history.replaceState(state, "", path + hashFor(source.id));
    render(
      <>
        <SummitHashPanel domain={domain} />
        <SummitDirectory groups={summitCatalog(nodes)} nodes={nodes} />
      </>
    );
    return { path, state, prerequisite, prerequisiteHash: hashFor(prerequisite.id) };
  }

  it("keeps query and history state on related nodes and removes its own hash on close", () => {
    const { state, prerequisite, prerequisiteHash } = mountPhilosophyPanel();
    const historyLength = window.history.length;
    expect(screen.getByRole("dialog", { name: "非洲哲学" })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "在山上查看" }));
    expect(screen.getByRole("dialog", { name: prerequisite.label })).toBeTruthy();
    expect(window.location.hash).toBe(prerequisiteHash);
    expect(window.location.search).toBe("?view=compact");
    expect(window.history.state).toEqual(state);

    fireEvent.click(screen.getByRole("button", { name: "关闭" }));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(window.location.hash).toBe("");
    expect(window.location.search).toBe("?view=compact");
    expect(window.history.state).toEqual(state);
    expect(window.history.length).toBe(historyLength);
  });

  it("does not erase an unrelated hash and follows a later location change", () => {
    const { path, state, prerequisite, prerequisiteHash } = mountPhilosophyPanel();
    window.history.replaceState(state, "", `${path}#summit-catalog-title`);
    fireEvent.click(screen.getByRole("button", { name: "关闭" }));
    expect(window.location.hash).toBe("#summit-catalog-title");

    act(() => {
      window.history.replaceState(state, "", path + prerequisiteHash);
      window.dispatchEvent(new HashChangeEvent("hashchange"));
    });
    expect(screen.getByRole("dialog", { name: prerequisite.label })).toBeTruthy();
  });
});
