/// <reference types="vite/client" />
import { existsSync, readFileSync } from "node:fs";
import { createElement, type ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, it, vi } from "vitest";
import { DOMAIN_HOME_COVERS, domainHomeCoverId } from "@/lib/domain-home-covers";
import { DOMAIN_IDENTITIES } from "@/lib/domain-identity";
import { visualLinksForDomain } from "@/content/visual-reading";
import * as imageRights from "@/lib/image-rights";

vi.mock("next/navigation", async (importOriginal) => ({
  ...(await importOriginal<typeof import("next/navigation")>()),
  useRouter: () => ({ push: vi.fn() }),
}));

const pages = import.meta.glob<{ default: ComponentType }>("../../../app/*/page.tsx");
const searchIndex: { docs: { u: string }[] } = JSON.parse(
  readFileSync("public/search-index.json", "utf8")
);
const indexedUrls = new Set(searchIndex.docs.map(({ u }) => u));

afterEach(() => vi.restoreAllMocks());

it.each(DOMAIN_IDENTITIES)("renders the $id cover on the real subject homepage", async ({ id }) => {
  const { default: Page } = await pages[`../../../app/${id}/page.tsx`]!();
  const cover = DOMAIN_HOME_COVERS[id];
  const imageId = domainHomeCoverId(id);
  const manifest = imageRights.loadImageManifest()[imageId]!;
  expect(cover.href.startsWith(`/${id}/`)).toBe(true);
  expect(indexedUrls.has(cover.href) || existsSync(`app${cover.href}/page.tsx`)).toBe(true);
  expect(imageRights.loadImageRights(imageId)?.title).toBe("AI 生成示意图");
  expect(manifest.variants.map(({ width }) => width)).toEqual([640, 1280]);
  const html = renderToStaticMarkup(createElement(Page));
  expect(html).toContain(`data-cover="${cover.layout}"`);
  expect(html).toContain(`/images/${imageId}-640.webp 640w, /images/${imageId}-1280.webp 1280w`);
  expect(html).toContain(`alt="${cover.alt}"`);
  expect(html).toContain(`href="${cover.href}"`);
  expect(html).toContain(cover.label);
  expect(html).toContain("AI 生成示意图");
  expect(html).toContain('id="landing-sections"');
  expect(html).toContain(`data-landing-plate="${id}"`);
  expect(html).toContain("landing-hero__plate");
  const visualReads = visualLinksForDomain(id);
  for (const entry of visualReads.slice(0, 4)) expect(html).toContain(`href="${entry.href}"`);
  if (visualReads.length > 4) {
    expect(html).toContain(`href="/visual-reading#visual-${id}"`);
    expect(html).toContain(`查看本学科全部 ${visualReads.length} 篇图解`);
    expect(html.match(/class="landing-visual-read"/g)).toHaveLength(4);
  }
  if (!visualReads.length) expect(html).not.toContain('class="landing-visual-read"');
});

it("keeps the original subject plate and navigation if the image manifest is unavailable", async () => {
  vi.spyOn(imageRights, "loadImageManifest").mockReturnValue({});
  const { default: LawPage } = await pages["../../../app/law/page.tsx"]!();
  const html = renderToStaticMarkup(createElement(LawPage));
  expect(html).not.toContain('class="landing-cover"');
  expect(html).toContain('data-landing-plate="law"');
  expect(html).toContain("landing-hero__plate");
  expect(html).toContain('id="landing-sections"');
});
