import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import DarwinDetail from "../[slug]/page";
import ScientistsPage from "../page";

describe("Darwin's explanation of natural selection", () => {
  it("presents a cited paraphrase in the listing and profile", async () => {
    const profile = await DarwinDetail({ params: Promise.resolve({ slug: "darwin" }) });
    const pages = [renderToStaticMarkup(<ScientistsPage />), renderToStaticMarkup(profile)];

    for (const markup of pages) {
      expect(markup).not.toContain("最能适应变化的。");
      // The listing sets it after his main contribution, never inside quote marks.
      expect(markup).toMatch(
        /<p[^>]*>(?:[^<「」]+。)?达尔文在《物种起源》第四章指出，[^<]+更可能保留下来。<\/p>/
      );
    }
  });
});
