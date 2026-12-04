// @vitest-environment happy-dom

import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { getAllSpecies } from "@/subjects/life-science/lib/species";
import { getSpeciesCatalog } from "@/lib/species-catalog";
import { getSpeciesProseSlugs } from "@/lib/species-prose";
import SpeciesClient from "../SpeciesClient";

beforeEach(() => window.history.replaceState(null, "", "/life-science/species"));
afterEach(cleanup);

describe("life science species catalog", () => {
  it("uses one entry per published route across records and essays", () => {
    const expected = new Set([...getAllSpecies().map(({ id }) => id), ...getSpeciesProseSlugs()]);
    const entries = getSpeciesCatalog();
    expect(new Set(entries.map(({ slug }) => slug))).toEqual(expected);
    expect(entries).toHaveLength(expected.size);
    expect(entries.find(({ slug }) => slug === "octopus")).toMatchObject({
      hasEssay: true,
      extinct: false,
    });
    const neuron = entries.find(({ slug }) => slug === "neuron");
    expect(neuron).toMatchObject({ hasEssay: true });
    expect(neuron?.extinct).toBeUndefined();
  });

  it("finds a prose-only species by its full-width scientific name and can clear the search", () => {
    const entries = getSpeciesCatalog().filter(({ slug }) =>
      ["immortal-jellyfish", "ammonite", "octopus", "neuron"].includes(slug)
    );
    render(<SpeciesClient entries={entries} />);
    const search = screen.getByRole<HTMLInputElement>("searchbox", { name: "搜索图鉴" });

    fireEvent.change(search, { target: { value: "Ｔｕｒｒｉｔｏｐｓｉｓ dohrnii" } });
    expect(screen.getByRole("link", { name: "灯塔水母" }).getAttribute("href")).toBe(
      "/life-science/species/immortal-jellyfish"
    );
    expect(screen.getByRole("status").textContent).toContain("1 条结果");
    fireEvent.click(screen.getByRole("button", { name: /现存/, pressed: false }));
    expect(screen.getByRole("link", { name: "灯塔水母" })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: /全部/, pressed: false }));
    fireEvent.click(screen.getByRole("button", { name: "清除图鉴搜索" }));
    expect(document.activeElement).toBe(search);
    expect(screen.getByRole("status").textContent).toContain("4 条结果");

    fireEvent.click(screen.getByRole("button", { name: /现存/, pressed: false }));
    expect(screen.getByRole("link", { name: "章鱼" })).toBeTruthy();
    expect(screen.queryByRole("link", { name: "神经元" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: /有专题正文/, pressed: false }));
    expect(screen.getByRole("link", { name: "神经元" })).toBeTruthy();
    expect(screen.queryByRole("link", { name: "菊石" })).toBeNull();
    fireEvent.change(search, { target: { value: "不存在的名字" } });
    expect(screen.getByRole("status").textContent).toContain("0 条结果");
    expect(screen.getByText(/当前筛选无匹配记录/)).toBeTruthy();
  });

  it("restores a shared view, composes era and status filters, and clears only catalog parameters", () => {
    window.history.replaceState(
      null,
      "",
      "/life-science/species?from=atlas&q=%E5%8C%97%E4%BA%AC%E4%BA%BA&filter=essays&era=cenozoic#catalog"
    );
    const entries = getSpeciesCatalog().filter(({ slug }) =>
      ["peking-man", "spriggina", "haikouichthys", "cyanobacteria"].includes(slug)
    );
    render(<SpeciesClient entries={entries} />);
    const era = screen.getByRole<HTMLSelectElement>("combobox", { name: "年代" });
    const search = screen.getByRole<HTMLInputElement>("searchbox", { name: "搜索图鉴" });
    expect(era.value).toBe("cenozoic");
    expect(search.value).toBe("北京人");
    expect(screen.getByRole("button", { name: /有专题正文/, pressed: true })).toBeTruthy();
    expect(screen.getByRole("status").textContent).toContain("1 条结果");
    expect(screen.getByRole("link", { name: /北京/ })).toBeTruthy();

    fireEvent.change(era, { target: { value: "proterozoic" } });
    expect(new URL(window.location.href).searchParams.get("era")).toBe("proterozoic");
    expect(screen.getByRole("status").textContent).toContain("0 条结果");
    fireEvent.click(screen.getByRole("button", { name: "清除全部筛选" }));
    expect(new URL(window.location.href).search).toBe("?from=atlas");
    expect(window.location.hash).toBe("#catalog");
    expect(document.activeElement).toBe(search);

    act(() => {
      window.history.replaceState(null, "", "?era=paleozoic&filter=extinct");
      window.dispatchEvent(new PopStateEvent("popstate"));
    });
    expect(era.value).toBe("paleozoic");
    expect(screen.getByRole("status").textContent).toContain("1 条结果");
    expect(screen.getByRole("link", { name: "海口鱼" })).toBeTruthy();
  });

  it("filters contemporary observations separately from living species featured by fossils", () => {
    const entries = getSpeciesCatalog().filter(({ slug }) =>
      ["homo-sapiens", "platypus", "ginkgo", "woolly-rhinoceros"].includes(slug)
    );
    render(<SpeciesClient entries={entries} />);
    const era = screen.getByRole("combobox", { name: "年代" });
    fireEvent.click(screen.getByRole("button", { name: /现存/, pressed: false }));
    fireEvent.change(era, { target: { value: "modern" } });
    expect(screen.getByRole("link", { name: "鸭嘴兽" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "银杏" })).toBeTruthy();
    expect(screen.queryByRole("link", { name: "智人" })).toBeNull();

    fireEvent.change(era, { target: { value: "cenozoic" } });
    expect(screen.getByRole("link", { name: "智人" })).toBeTruthy();
    expect(screen.queryByRole("link", { name: "鸭嘴兽" })).toBeNull();
    expect(screen.queryByRole("link", { name: "披毛犀" })).toBeNull();
  });

  it("compares records from different filters without losing the first selection", () => {
    const entries = getSpeciesCatalog().filter(({ slug }) =>
      ["peking-man", "cyanobacteria", "spriggina"].includes(slug)
    );
    render(<SpeciesClient entries={entries} />);
    const search = screen.getByRole<HTMLInputElement>("searchbox", { name: "搜索图鉴" });
    fireEvent.change(search, { target: { value: "北京人" } });
    fireEvent.click(screen.getByRole("button", { name: "对照 北京猿人", pressed: false }));
    fireEvent.change(search, { target: { value: "蓝藻" } });
    fireEvent.click(screen.getByRole("button", { name: "对照 蓝细菌", pressed: false }));

    const table = within(screen.getByRole("table", { name: "图鉴记录对照" }));
    expect(table.getByRole("columnheader", { name: /北京猿人/ })).toBeTruthy();
    expect(table.getByRole("columnheader", { name: /蓝细菌/ })).toBeTruthy();
    expect(new URL(window.location.href).searchParams.getAll("compare")).toEqual([
      "peking-man",
      "cyanobacteria",
    ]);
    fireEvent.change(search, { target: { value: "不存在的名字" } });
    fireEvent.click(screen.getByRole("button", { name: "清除全部筛选" }));
    expect(table.getByRole("rowheader", { name: "记录年代" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "对照 北京猿人", pressed: true })).toBeTruthy();
  });

  it("restores three valid columns, drops duplicate and missing ids, and can apply an evidence set", () => {
    window.history.replaceState(
      null,
      "",
      "?from=route&compare=missing&compare=microraptor&compare=microraptor&compare=confuciusornis&compare=grypania&compare=bangiomorpha#species-comparison"
    );
    const entries = getSpeciesCatalog().filter(({ slug }) =>
      ["sinosauropteryx", "microraptor", "confuciusornis", "grypania", "bangiomorpha"].includes(
        slug
      )
    );
    render(<SpeciesClient entries={entries} />);
    const table = within(screen.getByRole("table", { name: "图鉴记录对照" }));
    expect(table.getAllByRole("columnheader")).toHaveLength(4);
    expect(table.queryByRole("columnheader", { name: /拟红毛菜/ })).toBeNull();
    expect(screen.getByRole<HTMLButtonElement>("button", { name: "对照 拟红毛菜" }).disabled).toBe(
      true
    );
    fireEvent.click(table.getByRole("button", { name: "移出对照 格里帕尼螺旋" }));
    expect(document.activeElement).toBe(screen.getByRole("heading", { name: "对照图鉴记录" }));
    fireEvent.click(screen.getByRole("button", { name: "对照 羽毛与飞行" }));
    expect(table.getByRole("columnheader", { name: /中华龙鸟/ })).toBeTruthy();
    expect(table.getAllByRole("cell", { name: /早白垩世/ })).toHaveLength(3);
    expect(table.getByRole("link", { name: "孔子鸟" }).getAttribute("href")).toBe(
      "/life-science/species/confuciusornis"
    );
    expect(screen.getByRole("link", { name: "阅读羽毛与飞行路线" }).getAttribute("href")).toBe(
      "/read/feathers-and-flight"
    );
    const url = new URL(window.location.href);
    expect(url.searchParams.getAll("compare")).toEqual([
      "sinosauropteryx",
      "microraptor",
      "confuciusornis",
    ]);
    expect(url.searchParams.get("from")).toBe("route");
    expect(url.hash).toBe("#species-comparison");
    fireEvent.click(screen.getByRole("button", { name: "清空对照" }));
    expect(screen.queryByRole("table")).toBeNull();
    expect(document.activeElement).toBe(screen.getByRole("heading", { name: "对照图鉴记录" }));
  });

  it("uses the date of a featured modern observation in both filters and comparison", () => {
    window.history.replaceState(null, "", "?q=水熊虫&era=modern&compare=tardigrade");
    const entries = getSpeciesCatalog().filter(({ slug }) =>
      ["tardigrade", "octopus", "coral", "horseshoe-crab"].includes(slug)
    );
    expect(entries).toHaveLength(4);
    for (const entry of entries) {
      expect(entry.era).toBe("现代");
      expect(entry.period).toBeUndefined();
    }
    render(<SpeciesClient entries={entries} />);
    expect(screen.getByRole("status").textContent).toContain("1 条结果");
    const table = within(screen.getByRole("table", { name: "图鉴记录对照" }));
    expect(table.getByRole("cell", { name: "现代" })).toBeTruthy();
    expect(table.queryByText(/5亿年前/)).toBeNull();
  });
});
