// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";
import EngineeringArticle from "@/app/engineering/civil/[slug]/page";
import HistoryArticle from "@/app/human-history/source-analyses/[slug]/page";
import PsychologyArticle from "@/app/psychology/experiments/[slug]/page";
import CuisineGuide from "@/app/world-cuisine/guides/[slug]/page";
import WorldCuisine from "@/app/world-cuisine/page";
import { VISUAL_GUIDE_ANCHORS } from "@/content/world-cuisine/visual-guides";
import GaloisControls from "../GaloisControls";
import MathArticle from "@/app/mathematics/concepts/[slug]/page";

const params = (slug: string) => ({ params: Promise.resolve({ slug }) });

afterEach(cleanup);

describe("article visuals", () => {
  it("links the atlas directly to all three rendered visual guides", async () => {
    const home = renderToStaticMarkup(<WorldCuisine />);
    for (const [slug, id] of Object.entries(VISUAL_GUIDE_ANCHORS)) {
      expect(home).toContain(`href="/world-cuisine/guides/${slug}#${id}"`);
      const guide = renderToStaticMarkup(await CuisineGuide(params(slug)));
      expect(guide).toContain(`id="${id}"`);
      if (slug === "baguette-and-croissant") {
        expect(guide.match(/alt="[^"]*(?:长棍|可颂)[^"]*"/g)).toHaveLength(2);
      }
    }
  });

  it("reads the four table intervals in order, using the transcribed day totals", async () => {
    render(await HistoryArticle(params("dresden-codex-venus-table")));
    const figure = document.getElementById("read-the-venus-table");
    expect(figure?.querySelectorAll('details[name="read-the-venus-table"]')).toHaveLength(4);
    expect(figure?.querySelectorAll("details[open]")).toHaveLength(1);
    const totals = [...(figure?.querySelectorAll("details") ?? [])].map(
      (stage) =>
        stage.querySelector("summary")?.nextElementSibling?.firstElementChild?.lastElementChild
          ?.textContent
    );
    expect(totals).toEqual([
      "0 + 236 = 236 天",
      "236 + 90 = 326 天",
      "326 + 250 = 576 天",
      "576 + 8 = 584 天",
    ]);
  });

  it("renders the measured psychology results and the sourced bridge schematic on their own routes", async () => {
    const asch = renderToStaticMarkup(await PsychologyArticle(params("asch-conformity")));
    expect(asch).toContain('id="compare-majority-sizes"');
    expect(asch).toContain("37.1%");
    expect(asch).toContain("31.2%");
    const bridges = renderToStaticMarkup(await EngineeringArticle(params("bridges")));
    expect(bridges).toContain('id="read-the-riverbed"');
    expect(bridges).toContain("水把墩旁泥沙卷走");
    expect(bridges).toContain("12022/003.cfm");
    const adjacent = renderToStaticMarkup(
      await EngineeringArticle(params("resilient-infrastructure"))
    );
    expect(adjacent).not.toContain('id="read-the-riverbed"');
  });

  it("includes the math article's deep link before the interactive loads", async () => {
    const markup = renderToStaticMarkup(await MathArticle(params("galois-theory")));
    expect(markup).toContain('id="try-two-signs"');
    expect(markup).toContain("翻转两种平方根");
  });

  it("shows the fixed terms for all four combinations of sign flips", () => {
    render(<GaloisControls />);
    const two = screen.getByRole("button", { name: "翻转 √2" });
    const three = screen.getByRole("button", { name: "翻转 √3" });
    const readout = () => document.querySelector("[aria-live]")?.textContent;
    expect(readout()).toContain("1、√2、√3、√6");
    fireEvent.click(two);
    expect(two.getAttribute("aria-pressed")).toBe("true");
    expect(readout()).toContain("1、√3。");
    fireEvent.click(three);
    expect(readout()).toContain("1、√6。");
    fireEvent.click(two);
    expect(readout()).toContain("1、√2。");
    fireEvent.click(three);
    expect(readout()).toContain("1、√2、√3、√6");
  });
});
