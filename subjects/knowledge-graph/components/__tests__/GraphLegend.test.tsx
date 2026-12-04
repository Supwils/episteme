// @vitest-environment happy-dom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { ALL_DOMAINS, NODE_TYPE_LABELS } from "../../lib/constants";
import { DOMAIN_META } from "../detail-panel/constants";
import { GraphLegend } from "../GraphLegend";

afterEach(cleanup);

it("lists every graph domain, and the domain counts add up to the total", () => {
  const nodeCounts: Record<string, number> = { concept: 7, event: 3 };
  ALL_DOMAINS.forEach((domain, index) => {
    nodeCounts[domain] = index + 1;
  });

  render(<GraphLegend nodeCounts={nodeCounts} edgeCounts={{ influence: 4 }} />);

  let listed = 0;
  for (const domain of ALL_DOMAINS) {
    const entry = screen.getByTitle(`${DOMAIN_META[domain].label}: ${nodeCounts[domain]} 个节点`);
    listed += Number(entry.querySelector(".tabular-nums")?.textContent);
  }

  const total = (ALL_DOMAINS.length * (ALL_DOMAINS.length + 1)) / 2;
  expect(listed).toBe(total);
  expect(screen.getByText(`${total} 个节点`)).toBeTruthy();
});

it("counts every node type present, folding the smaller ones into one entry", () => {
  const typeIds = Object.keys(NODE_TYPE_LABELS);
  const nodeCounts: Record<string, number> = { physics: 0 };
  typeIds.forEach((type, index) => {
    nodeCounts[type] = index + 1;
  });
  const total = (typeIds.length * (typeIds.length + 1)) / 2;
  nodeCounts.physics = total;

  const { container } = render(<GraphLegend nodeCounts={nodeCounts} edgeCounts={{}} />);

  const row = container.querySelector('[data-legend-row="types"]')!;
  const counts = [...row.querySelectorAll(".tabular-nums")].map((el) => Number(el.textContent));
  expect(counts.reduce((sum, n) => sum + n, 0)).toBe(total);
  // Largest first: the last type id got the highest count.
  expect(counts[0]).toBe(typeIds.length);
  expect(row.textContent).toContain("其他");
});
