// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, it } from "vitest";
import VisualReadingPage from "@/app/visual-reading/page";
import {
  ARTICLE_PLATES,
  articlePlateStepAnchor,
  visualLinksForDomain,
} from "@/content/visual-reading";
import { loadImageManifest } from "@/lib/image-rights";
import { isSafeInternalPath } from "@/lib/urls";
import SlidingPuzzleControls from "../SlidingPuzzleControls";
import WaterDensityControls from "../WaterDensityControls";

type ArticlePage = (props: { params: Promise<Record<string, string>> }) => Promise<ReactElement>;

const pages = import.meta.glob<{ default: ArticlePage }>(
  "../../../app/{universe-physics,cosmology,earth-science,chemistry,life-science,medicine,computer-science,mathematics,engineering,psychology}/*/*/page.tsx"
);

const scienceDomains = [
  "universe-physics",
  "cosmology",
  "earth-science",
  "chemistry",
  "life-science",
  "medicine",
  "computer-science",
  "mathematics",
  "engineering",
  "psychology",
];
const articleDomain = (path: string) => path.split("/")[1]!;
const sciencePlates = ARTICLE_PLATES.filter(({ path }) =>
  scienceDomains.includes(articleDomain(path))
);

afterEach(cleanup);

it("lists distinct science plates in every science subject and links to each figure", () => {
  const paths = sciencePlates.map(({ path }) => path);
  expect(new Set(paths).size).toBe(paths.length);
  expect(new Set(paths.map(articleDomain))).toEqual(new Set(scienceDomains));
  for (const path of paths) expect(isSafeInternalPath(path)).toBe(true);
  const doc = new DOMParser().parseFromString(
    renderToStaticMarkup(<VisualReadingPage />),
    "text/html"
  );
  for (const domain of scienceDomains) {
    const links = visualLinksForDomain(domain);
    expect(new Set(links.map(({ href }) => href.split("#")[0])).size).toBe(20);
    const section = doc.getElementById(`visual-${domain}`)?.closest("section");
    expect(section?.querySelectorAll("ul a")).toHaveLength(20);
    expect(section?.querySelectorAll("details ul a")).toHaveLength(16);
    expect(section?.querySelector("details[open]")).toBeNull();
    for (const { href } of links) expect(section?.querySelector(`a[href="${href}"]`)).toBeTruthy();
  }
});

it.each(sciencePlates)(
  "renders the real article and its registered visuals at $path",
  async (plate) => {
    const [domain, section, slug] = plate.path.split("/").slice(1);
    const prefix = `../../../app/${domain}/${section}/`;
    const route = Object.entries(pages).find(
      ([key]) => key.startsWith(prefix) && /^\[[^/]+\]\/page\.tsx$/.test(key.slice(prefix.length))
    );
    expect(route, plate.path).toBeDefined();
    const parameter = route![0].slice(prefix.length).match(/^\[([^/]+)\]/)?.[1];
    expect(parameter).toBeTruthy();
    const { default: Page } = await route![1]();
    const html = renderToStaticMarkup(
      await Page({ params: Promise.resolve({ [parameter!]: slug! }) })
    );
    const doc = new DOMParser().parseFromString(html, "text/html");
    const figure = doc.getElementById("visual-reading");
    expect(figure?.querySelector("figcaption strong")?.textContent).toBe(plate.title);
    expect(figure?.querySelectorAll("details")).toHaveLength(plate.steps.length);
    expect(figure?.querySelectorAll("details[open]")).toHaveLength(1);
    const manifest = loadImageManifest();
    for (const [index, { media }] of plate.steps.entries()) {
      const anchor = articlePlateStepAnchor(index);
      const step = doc.getElementById(anchor);
      expect(doc.querySelectorAll(`[id="${anchor}"]`)).toHaveLength(1);
      expect(step?.tagName).toBe("DETAILS");
      expect(step?.querySelector("summary")).toBeTruthy();
      if (media.type === "image") {
        const entry = manifest[media.id];
        expect(entry).toBeDefined();
        expect(step?.querySelector("img")?.getAttribute("loading")).toBe("lazy");
        expect(step?.querySelector("img")?.getAttribute("alt")).toBe(media.alt);
        const largest = entry!.variants.at(-1);
        expect(step?.querySelector('a[target="_blank"]')?.getAttribute("href")).toBe(
          `/images/${largest!.file}`
        );
        expect(doc.querySelectorAll(`img[src="/images/${largest!.file}"]`)).toHaveLength(1);
      }
      if (media.type === "water-density-range") {
        expect(step?.querySelector('input[type="range"]')).toBeTruthy();
      }
      if (media.type === "table") {
        expect(step?.querySelector("caption")?.textContent).toBe(media.caption);
        expect(step?.querySelectorAll('thead th[scope="col"]')).toHaveLength(media.headings.length);
        const rows = Array.from(step?.querySelectorAll("tbody tr") ?? []);
        expect(rows).toHaveLength(media.rows.length);
        for (const row of rows) {
          expect(row.querySelector('th[scope="row"]')).toBeTruthy();
          expect(row.children).toHaveLength(media.headings.length);
        }
      }
      if (media.type === "bars") {
        expect(media.max).toBeGreaterThan(0);
        for (const row of media.rows) {
          expect(Number.isFinite(row.value)).toBe(true);
          expect(row.value).toBeGreaterThanOrEqual(0);
          expect(row.value).toBeLessThanOrEqual(media.max);
        }
      }
    }
    expect(plate.sources.length).toBeGreaterThan(0);
    for (const source of plate.sources) {
      expect(new URL(source.href).protocol).toBe("https:");
      expect(
        Array.from(figure?.querySelectorAll("a[href]") ?? []).some(
          (a) => a.getAttribute("href") === source.href
        )
      ).toBe(true);
    }
  }
);

it("recomputes the NIST water-volume difference at 0, 4, and 10 degrees", () => {
  render(<WaterDensityControls />);
  const slider = screen.getByRole("slider", { name: /液态纯水温度/ });
  const readout = () => screen.getByRole("status").textContent;
  expect(readout()).toContain("0.000 mL");
  fireEvent.change(slider, { target: { value: "0" } });
  expect(readout()).toContain("0.132 mL");
  fireEvent.change(slider, { target: { value: "10" } });
  expect(readout()).toContain("0.272 mL");
});

it("mounts the sliding puzzle from its real article", async () => {
  const { default: Page } = await pages["../../../app/mathematics/concepts/[slug]/page.tsx"]!();
  render(
    await Page({ params: Promise.resolve({ slug: "why-the-last-two-sliding-tiles-cannot-swap" }) })
  );
  const step = screen.getByText("在棋盘上试一次横移和一次竖移").closest("details");
  expect(step).toBeTruthy();
  step!.open = true;
  expect(await screen.findByText("复位棋盘")).toBeTruthy();
});

it("preserves the parity through legal horizontal and vertical slides", () => {
  render(<SlidingPuzzleControls />);
  const readout = () => screen.getByRole("status").textContent;
  const tile = (name: string) => screen.getByRole("button", { name });
  expect(readout()).toContain("逆序 0 对，空格从下数第 1 行，两数之和是奇数");
  fireEvent.click(tile("13"));
  expect(readout()).toContain("逆序 0 对，空格从下数第 1 行");
  fireEvent.click(tile("15"));
  expect(readout()).toContain("逆序 0 对，空格从下数第 1 行，两数之和是奇数");
  fireEvent.click(tile("11"));
  expect(readout()).toContain("逆序 3 对，空格从下数第 2 行，两数之和是奇数");
  fireEvent.click(tile("复位棋盘"));
  expect(readout()).toContain("逆序 0 对，空格从下数第 1 行");
});
