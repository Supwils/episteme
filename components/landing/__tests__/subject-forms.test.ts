/// <reference types="vite/client" />
import { existsSync, readFileSync } from "node:fs";
import { createElement, Fragment } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { DOMAIN_IDENTITIES } from "@/lib/domain-identity";
import { domainSpine } from "@/lib/domain-spine";
import * as imageRights from "@/lib/image-rights";
import type { LandingForm } from "../forms/types";

const modules = import.meta.glob<Record<string, unknown>>("../forms/*.tsx", { eager: true });
const searchIndex: { docs: { u: string }[] } = JSON.parse(
  readFileSync("public/search-index.json", "utf8")
);
const indexedUrls = new Set(searchIndex.docs.map(({ u }) => u));

function formOf(domain: string): LandingForm {
  const entry = Object.entries(modules[`../forms/${domain}.tsx`] ?? {}).find(([name]) =>
    name.endsWith("Form")
  );
  if (!entry) throw new Error(`No landing form for ${domain}`);
  return entry[1] as LandingForm;
}

afterEach(() => vi.restoreAllMocks());

/**
 * Each subject draws its learning spine step by step, so the drawings only hold
 * for these steps in this order. When a spine changes, revise the drawing in
 * `forms/<domain>.tsx` and its css, then update the snapshot.
 */
describe("subject landing forms", () => {
  it("keeps every drawing beside the steps it was drawn for", () => {
    const steps = Object.fromEntries(
      DOMAIN_IDENTITIES.map(({ id }) => [id, domainSpine(id)?.steps.map((step) => step.id)])
    );
    expect(steps).toMatchSnapshot();
  });

  it.each(DOMAIN_IDENTITIES)("links the $id drawings to pages that exist", ({ id }) => {
    const { hero, spine } = formOf(id);
    const html = renderToStaticMarkup(createElement(Fragment, null, hero, spine));
    const links = [...html.matchAll(/<a [^>]*?href="(\/[^"#?]*)/g)].map(([, href]) =>
      decodeURI(href!)
    );
    expect(
      links.filter((href) => !indexedUrls.has(href) && !existsSync(`app${href}/page.tsx`))
    ).toEqual([]);
  });

  it("keeps the names on the chart of history apart at its narrowest", () => {
    const LANE_PX = 776; // 55rem sheet minus the 6.5rem place column
    const html = renderToStaticMarkup(createElement(Fragment, null, formOf("human-history").hero));
    const clashes: string[] = [];
    let states = 0;
    for (const [lane] of html.matchAll(/<ul.*?<\/ul>/g)) {
      const spans = [
        ...lane.matchAll(
          /<li style="--x:([\d.]+)%;--w:([\d.]+)%"(?: data-label="(\w+)")?>.*?<span>([^<]+)<\/span>/g
        ),
      ].map(([, x, w, side, name]) => {
        const from = (Number(x) / 100) * LANE_PX;
        const to = from + (Number(w) / 100) * LANE_PX;
        const label = name!.length * 13 + 8; // 13px type plus the smallest gap
        return {
          name: name!,
          from: side === "before" ? from - label : from,
          to: side === "after" ? to + label : to,
        };
      });
      states += spans.length;
      spans.sort((a, b) => a.from - b.from);
      spans.slice(1).forEach((span, i) => {
        if (span.from < spans[i]!.to - 0.1) clashes.push(`${spans[i]!.name} / ${span.name}`);
      });
    }
    expect(states).toBeGreaterThan(20);
    expect(clashes).toEqual([]);
  });

  it("shows the registered court opinion and Du Bois chart", () => {
    for (const domain of ["law", "sociology"]) {
      const html = renderToStaticMarkup(createElement(Fragment, null, formOf(domain).hero));
      expect(html).toContain('class="source-figure"');
    }
  });

  it.each(DOMAIN_IDENTITIES)("still draws $id without the image manifest", ({ id }) => {
    vi.spyOn(imageRights, "loadImageManifest").mockReturnValue({});
    const { hero, spine } = formOf(id);
    expect(() => renderToStaticMarkup(createElement(Fragment, null, hero, spine))).not.toThrow();
  });
});
