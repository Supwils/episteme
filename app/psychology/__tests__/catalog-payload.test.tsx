import { Children, isValidElement, type ElementType, type ReactNode } from "react";
import { describe, expect, it } from "vitest";
import ExperimentsPage from "../experiments/page";
import ExperimentsGrid from "../experiments/ExperimentsGrid";
import PhenomenaPage from "../phenomena/page";
import PhenomenaGrid from "../phenomena/PhenomenaGrid";
import TheoristsPage from "../theorists/page";
import TheoristsGrid from "../theorists/TheoristsGrid";

// Inspect the server element tree: rendering the grid to HTML would hide
// unused props, even though React sends them in the route's client payload.
function findGrid(node: ReactNode, grid: ElementType): Record<string, unknown> | undefined {
  if (!isValidElement<{ children?: ReactNode }>(node)) return;
  if (node.type === grid) return node.props;
  for (const child of Children.toArray(node.props.children)) {
    const props = findGrid(child, grid);
    if (props) return props;
  }
}

describe("psychology catalog client payloads", () => {
  it.each([
    {
      name: "experiments",
      page: ExperimentsPage,
      grid: ExperimentsGrid,
      fields: ["field", "researcher", "slug", "tags", "title", "title_en", "year"],
    },
    {
      name: "phenomena",
      page: PhenomenaPage,
      grid: PhenomenaGrid,
      fields: ["category", "slug", "tags", "title", "title_en"],
    },
    {
      name: "theorists",
      page: TheoristsPage,
      grid: TheoristsGrid,
      fields: ["era", "name_en", "school", "slug", "tags", "title", "years"],
    },
  ])("sends only visible card fields for $name", ({ name, page, grid, fields }) => {
    const rows = findGrid(page(), grid)?.[name] as { tags: string[] }[] | undefined;
    expect(rows?.length).toBeGreaterThan(0);
    for (const row of rows!) {
      expect(Object.keys(row).sort()).toEqual(fields);
      expect(row.tags.length).toBeLessThanOrEqual(3);
    }
  });
});
