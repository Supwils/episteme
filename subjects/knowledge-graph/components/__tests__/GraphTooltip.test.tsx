import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import type { GraphNode } from "../../data/types";
import { GraphTooltip } from "../GraphTooltip";

const node: GraphNode = {
  id: "lifescience:great-oxidation",
  label: "大氧化与生态压力",
  domain: "life-science",
  type: "event",
  slug: "great-oxidation",
  tags: [],
  description: "",
};

// Serialized on the server because happy-dom discards calc(var()) lengths.
const tooltipStyle = (position: { x: number; y: number } | null) =>
  /role="tooltip"[^>]*style="([^"]*)"/.exec(
    renderToStaticMarkup(<GraphTooltip node={node} position={position} connectedCount={0} />)
  )?.[1];

it("follows the pointer through the container's variables, 16px below and to the right", () => {
  const style = tooltipStyle(null);
  expect(style).toContain("left:calc(var(--kg-pointer-x, 0px) + 16px)");
  expect(style).toContain("top:calc(var(--kg-pointer-y, 0px) + 16px)");
});

it("stays at the point given for a long-press tooltip", () => {
  const style = tooltipStyle({ x: 120, y: 40 });
  expect(style).toContain("left:136px");
  expect(style).toContain("top:56px");
});

it("names a life-science event as an event, not a historical one", () => {
  const html = renderToStaticMarkup(
    <GraphTooltip node={node} position={null} connectedCount={0} />
  );
  expect(html).toContain("<span>事件</span>");
  expect(html).not.toContain("历史事件");
});
