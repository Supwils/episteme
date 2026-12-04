// @vitest-environment happy-dom
import { renderToStaticMarkup } from "react-dom/server";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { summitAnchor } from "@/lib/summit-anchor";
import { summitCatalog, summitRouteDomains } from "@/lib/summit-catalog";
import type { SummitPanelLink } from "@/lib/summit-cards";
import { buildSummitModel, type SummitNodeRecord } from "@/lib/summit-model";
import { availableScientistArticleHref } from "@/lib/scientist-article-href";
import { SummitDirectory, summitOffPageLinks } from "../SummitDirectory";
import SummitDomainPage from "../[domain]/page";
import { panelNodeFromElement } from "../summit-dom";

const model = buildSummitModel();

afterEach(() => {
  cleanup();
  document.body.replaceChildren();
  window.history.replaceState(null, "", "/");
});

function domainGroups(domain: string) {
  return summitCatalog(model.nodes)
    .map((cluster) => ({
      ...cluster,
      domains: cluster.domains.filter((item) => item.id === domain),
    }))
    .filter((cluster) => cluster.domains.length > 0);
}

function expectedLinks(indexes: readonly number[]): SummitPanelLink[] {
  return indexes.map((index) => {
    const target = model.nodes[index]!;
    return {
      index,
      nodeId: target.id,
      domain: target.routeDomain,
      label: target.label,
      href: availableScientistArticleHref(target.url),
    };
  });
}

function withOffPageRelation(domain: string): SummitNodeRecord {
  const node = model.nodes.find(
    (item) =>
      item.routeDomain === domain &&
      item.neighbors.some((index) => model.nodes[index]?.routeDomain !== domain)
  );
  if (!node) throw new Error(`${domain} has no entry with a neighbour in another subject`);
  return node;
}

describe("summit subject directory relations", () => {
  /**
   * Each entry used to carry the id, subject, title and path of every related
   * entry as JSON in an attribute, which React writes a second time into the
   * flight payload: three quarters of a 1.2 MB page.
   */
  it("writes relation indexes into the markup and every outside name once", () => {
    const domain = "philosophy";
    const groups = domainGroups(domain);
    const markup = renderToStaticMarkup(<SummitDirectory groups={groups} nodes={model.nodes} />);
    const attributes = [...markup.matchAll(/ data-links="([^"]*)"/g)].map((match) => match[1]!);
    expect(attributes.length).toBeGreaterThan(100);
    for (const value of attributes) expect(value).toMatch(/^[\d ]*\|[\d ]*$/);

    const outside = withOffPageRelation(domain).neighbors.find(
      (index) => model.nodes[index]?.routeDomain !== domain
    )!;
    expect(markup.includes(model.nodes[outside]!.id)).toBe(false);
    const table = summitOffPageLinks(groups, model.nodes);
    expect(table[outside]?.[0]).toBe(model.nodes[outside]!.id);
    expect(
      Object.keys(table).every((key) => model.nodes[Number(key)]?.routeDomain !== domain)
    ).toBe(true);
  });

  it.each(summitRouteDomains())("resolves every %s relation as the model has it", (domain) => {
    const groups = domainGroups(domain);
    document.body.innerHTML = renderToStaticMarkup(
      <SummitDirectory groups={groups} nodes={model.nodes} />
    );
    const table = summitOffPageLinks(groups, model.nodes);
    const listed = model.nodes.filter((node) => node.routeDomain === domain);
    expect(listed.length).toBeGreaterThan(0);
    for (const node of listed) {
      const panel = panelNodeFromElement(node.index, table);
      expect(panel?.prereq, node.id).toEqual(expectedLinks(node.prereq));
      expect(panel?.neighbors, node.id).toEqual(expectedLinks(node.neighbors));
    }
  });

  it("hands the page's outside entries to the panel", async () => {
    const domain = "religion";
    const source = withOffPageRelation(domain);
    const outside = source.neighbors
      .map((index) => model.nodes[index]!)
      .find((target) => target.routeDomain !== domain)!;
    window.history.replaceState(
      null,
      "",
      `/knowledge-summit/${domain}#${encodeURIComponent(summitAnchor(source.id))}`
    );
    render(await SummitDomainPage({ params: Promise.resolve({ domain }) }));

    const dialog = screen.getByRole("dialog", { name: source.label });
    expect(dialog.textContent).toContain(outside.label);
    const href = availableScientistArticleHref(outside.url);
    if (href) expect(dialog.querySelector(`a[href="${href}"]`)?.textContent).toBe(outside.label);
  });
});
