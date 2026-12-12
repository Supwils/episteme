// @vitest-environment happy-dom

import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getSpeciesCatalog } from "@/lib/species-catalog";
import { getReadingPath } from "@/lib/reading-paths";
import { PhylogeneticTree } from "@/subjects/life-science/components/PhylogeneticTree";
import { cladePath, getPhylogeny } from "@/subjects/life-science/lib/phylogeny";
import {
  CLADE_HEIGHT,
  CLADE_WIDTH,
  layoutPhylogeny,
} from "@/subjects/life-science/lib/phylogeny-layout";
import { getTimelineEventById } from "@/subjects/life-science/lib/timeline-events";
import { getAllDomains, getDomainById } from "@/subjects/life-science/lib/tree-data";

const navigation = vi.hoisted(() => ({ search: "" }));
vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams(navigation.search),
}));

beforeEach(() => {
  navigation.search = "";
  window.history.replaceState(null, "", "/life-science/tree");
});
afterEach(cleanup);

describe("life science phylogeny", () => {
  it("shares clades across both models and keeps the schematic relationships explicit", () => {
    const lineage = getPhylogeny("lineage");
    const classification = getPhylogeny("classification");
    expect(new Set(lineage.keys())).toEqual(new Set(classification.keys()));
    expect(cladePath(lineage, "eukaryota").map(({ id }) => id)).toEqual([
      "luca",
      "archaea",
      "asgard",
      "eukaryota",
    ]);
    expect(cladePath(classification, "eukaryota").map(({ id }) => id)).toEqual([
      "luca",
      "eukaryota",
    ]);
    expect(
      cladePath(lineage, "birds")
        .slice(-3)
        .map(({ id }) => id)
    ).toEqual(["archelosauria", "archosaurs", "birds"]);
    expect(lineage.get("lungfishes")?.parent).toBe(lineage.get("tetrapods")?.parent);
    expect(lineage.get("ferns")?.parent).toBe(lineage.get("seedPlants")?.parent);
    for (const model of [lineage, classification]) {
      const descendants = [...model.values()].flatMap(({ children }) => children);
      expect(new Set(descendants).size).toBe(model.size - 1);
      expect(descendants).toHaveLength(model.size - 1);
    }
  });

  it("keeps fully expanded markers within the surface and apart from siblings", () => {
    const model = getPhylogeny("lineage");
    const layout = layoutPhylogeny(model, new Set(model.keys()));
    expect(layout.positions.size).toBe(model.size);
    const rows = Object.groupBy([...layout.positions.values()], ({ y }) => y);
    for (const row of Object.values(rows)) {
      let previousRight = 0;
      for (const position of row!.sort((a, b) => a.x - b.x)) {
        expect(position.x).toBeGreaterThanOrEqual(previousRight);
        expect(position.y + CLADE_HEIGHT).toBeLessThan(layout.height);
        previousRight = position.x + CLADE_WIDTH;
        expect(previousRight).toBeLessThan(layout.width);
      }
    }
  });

  it("uses published destinations for clade evidence and domain specimens", () => {
    const species = new Set(getSpeciesCatalog().map(({ slug }) => slug));
    for (const { evidence } of getPhylogeny("lineage").values()) {
      for (const { href } of evidence ?? []) {
        if (href.startsWith("https://doi.org/")) continue;
        const [, domain, section, id] = href.split("/");
        if (domain === "read") expect(getReadingPath(section!)).toBeDefined();
        else if (section === "species") expect(species.has(id!)).toBe(true);
        else if (section === "timeline") expect(getTimelineEventById(id!)).toBeDefined();
        else if (section === "tree") expect(getDomainById(id!)).toBeDefined();
        else throw new Error("Unexpected clade evidence route: " + href);
      }
    }
    for (const domain of getAllDomains()) {
      for (const id of [
        ...domain.representativeSpeciesIds,
        ...domain.keyPhyla.flatMap((group) => group.representativeSpeciesIds),
      ]) {
        expect(species.has(id)).toBe(true);
      }
    }
  });

  it("follows an address change, keeps the same clade across models and can open a fossil", () => {
    navigation.search = "from=lesson&node=eukaryota";
    window.history.replaceState(null, "", "?" + navigation.search + "#tree-chart");
    const page = render(<PhylogeneticTree />);
    const details = screen.getByRole("region", { name: "所选类群" });
    expect(within(details).getByRole("heading", { name: "真核生物 Eukarya" })).toBeTruthy();
    const lineage = within(details).getByRole("navigation", { name: "所选类群的上级分支" });
    expect(within(lineage).getByRole("button", { name: "阿斯加德相关支系" })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "三域分类" }));
    expect(within(lineage).queryByRole("button", { name: "阿斯加德相关支系" })).toBeNull();
    expect(new URL(window.location.href).searchParams.get("model")).toBe("classification");
    expect(new URL(window.location.href).searchParams.get("from")).toBe("lesson");
    expect(window.location.hash).toBe("#tree-chart");

    navigation.search = "from=lesson&node=birds";
    page.rerender(<PhylogeneticTree />);
    expect(within(details).getByRole("heading", { name: "现生鸟类 Aves" })).toBeTruthy();
    expect(within(details).getByRole("link", { name: "孔子鸟" }).getAttribute("href")).toBe(
      "/life-science/species/confuciusornis"
    );
  });

  it("opens a branch with the keyboard and maintains a single tab stop in the chart", () => {
    render(<PhylogeneticTree />);
    const chart = within(screen.getByRole("region", { name: "系统发育图" }));
    const root = chart.getByRole<HTMLButtonElement>("button", { name: "最后共同祖先，LUCA" });
    act(() => root.focus());
    expect(fireEvent.keyDown(root, { key: "ArrowLeft", altKey: true })).toBe(true);
    fireEvent.keyDown(root, { key: "ArrowDown" });
    const branch = chart.getByRole<HTMLButtonElement>("button", { name: "细菌，Bacteria" });
    expect(document.activeElement).toBe(branch);
    fireEvent.keyDown(branch, { key: "ArrowRight" });
    expect(branch.getAttribute("aria-expanded")).toBe("true");
    fireEvent.keyDown(branch, { key: "ArrowRight" });
    expect(document.activeElement).toBe(
      chart.getByRole("button", { name: "变形菌门，Proteobacteria" })
    );
    expect(
      chart.getAllByRole<HTMLButtonElement>("button").filter((button) => button.tabIndex === 0)
    ).toHaveLength(1);
    fireEvent.keyDown(document.activeElement!, { key: "Home" });
    expect(document.activeElement).toBe(root);
  });

  it("moves focus to the new details when a child or ancestor control disappears", () => {
    render(<PhylogeneticTree />);
    const details = within(screen.getByRole("region", { name: "所选类群" }));
    const child = details.getByRole("button", { name: "细菌" });
    act(() => child.focus());
    fireEvent.click(child);
    expect(document.activeElement).toBe(details.getByRole("heading", { name: "细菌 Bacteria" }));
    const ancestor = details.getByRole("button", { name: "最后共同祖先" });
    act(() => ancestor.focus());
    fireEvent.click(ancestor);
    expect(document.activeElement).toBe(
      details.getByRole("heading", { name: "最后共同祖先 LUCA" })
    );
  });
});
