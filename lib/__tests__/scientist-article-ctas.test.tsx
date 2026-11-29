import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { SummitDirectory } from "@/app/knowledge-summit/SummitDirectory";
import { SummitPanel } from "@/app/knowledge-summit/SummitPanel";
import { summitAnchor } from "@/lib/summit-anchor";
import { summitCatalog } from "@/lib/summit-catalog";
import type { SummitNodeRecord } from "@/lib/summit-model";
import { NodeActions } from "@/subjects/knowledge-graph/components/detail-panel/NodeActions";
import { SpatialClusterSummary } from "@/subjects/knowledge-graph/components/SpatialClusterSummary";
import type { GraphNode } from "@/subjects/knowledge-graph/data/types";
import { buildSpatialDomainSummary } from "@/subjects/knowledge-graph/lib/spatial-aggregation";

const unavailableSlugs = [
  "miller",
  "cech",
  "sutherland",
  "shubin",
  "paabo",
  "walcott",
  "hou-xianguang",
  "youyou",
  "ostrom",
  "brunet",
  "wiemann",
];

const availableUrl = "/life-science/scientists/darwin";
const missingUrl = "/life-science/scientists/miller";

const graphNode: GraphNode = {
  id: "lifescience:miller",
  domain: "life-science",
  label: "米勒",
  type: "scientist",
  slug: "miller",
  description: "",
  tags: [],
  knowledgeLevel: 2,
  url: missingUrl,
};

describe("the article links for life science scientists", () => {
  it("suppresses the graph CTA for all missing profiles, even through the fallback", () => {
    for (const slug of unavailableSlugs) {
      const node = { ...graphNode, id: `lifescience:${slug}`, slug };
      expect(
        renderToStaticMarkup(
          <NodeActions node={{ ...node, url: `/life-science/scientists/${slug}` }} />
        )
      ).toBe("");
      expect(renderToStaticMarkup(<NodeActions node={{ ...node, url: undefined }} />)).toBe("");
    }
    const published = { ...graphNode, id: "lifescience:darwin", slug: "darwin" };
    expect(renderToStaticMarkup(<NodeActions node={{ ...published, url: undefined }} />)).toContain(
      `href="${availableUrl}"`
    );
    const selectedSection = "/life-science/scientists/%64arwin?from=graph#top";
    expect(
      renderToStaticMarkup(<NodeActions node={{ ...published, url: selectedSection }} />)
    ).toContain(`href="${selectedSection}"`);
  });

  it("keeps the graph anchor button for a person without a page", () => {
    const summary = buildSpatialDomainSummary(
      [graphNode],
      [],
      "life-science",
      new Map([[graphNode.id, 1]])
    );
    const markup = renderToStaticMarkup(
      <SpatialClusterSummary
        summary={summary}
        selectedLevel={2}
        onLevelSelect={() => undefined}
        onNodeFocus={() => undefined}
        isMobile={false}
      />
    );
    expect(markup).toContain(graphNode.label);
    expect(markup.includes(missingUrl)).toBe(false);
  });

  it("keeps the summit entries and navigation while hiding unavailable article links", () => {
    const missing: SummitNodeRecord = {
      index: 0,
      id: graphNode.id,
      label: graphNode.label,
      routeDomain: "life-science",
      level: 2,
      url: missingUrl,
      dek: "米勒的图谱条目",
      x: 0,
      y: 0,
      z: 0,
      radius: 1,
      prereq: [],
      neighbors: [1],
      degree: 1,
    };
    const available = {
      ...missing,
      index: 1,
      id: "lifescience:darwin",
      label: "达尔文",
      url: availableUrl,
      neighbors: [0],
    };
    const nodes = [missing, available];
    const directory = renderToStaticMarkup(
      <SummitDirectory groups={summitCatalog(nodes)} nodes={nodes} />
    );
    expect(directory).toContain(`id="${summitAnchor(missing.id)}"`);
    expect(directory).toContain(missing.label);
    expect(directory).toContain(`href="${availableUrl}"`);
    expect(directory.includes(missingUrl)).toBe(false);

    const panel = renderToStaticMarkup(
      <SummitPanel
        node={{
          index: missing.index,
          label: missing.label,
          level: missing.level,
          domainId: missing.routeDomain,
          dek: missing.dek,
          href: missingUrl,
          prereq: [
            { index: missing.index, domain: "life-science", label: "米勒", href: missingUrl },
          ],
          neighbors: [
            { index: available.index, domain: "life-science", label: "达尔文", href: availableUrl },
          ],
        }}
        onClose={() => undefined}
        onOpen={() => undefined}
      />
    );
    expect(panel).toContain("在山上查看");
    expect(panel).toContain(`href="${availableUrl}"`);
    expect(panel.includes(missingUrl)).toBe(false);
    expect(panel).toContain("这篇还没有单独的文章页。");
  });
});
