// @vitest-environment happy-dom
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";
import { SummitDirectory } from "@/app/knowledge-summit/SummitDirectory";
import { panelNodeFromElement, summitIndexFromHash } from "@/app/knowledge-summit/summit-dom";
import { summitAnchor, summitNodeHref } from "@/lib/summit-anchor";
import { summitCatalog } from "@/lib/summit-catalog";
import { buildSummitModel } from "@/lib/summit-model";
import { summitLocateForUrl } from "@/lib/summit-url";

const publishedArticle = "/philosophy/concepts/effective-altruism-detail";
const model = buildSummitModel();
const article = model.nodes.find((node) => node.url === publishedArticle)!;

afterEach(() => document.body.replaceChildren());

describe("summit deep links", () => {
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
});
