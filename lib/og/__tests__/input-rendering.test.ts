import { expect, it } from "vitest";
import satori from "satori";
import { renderShareCard } from "@/components/og/ShareCard";
import { loadOgFonts } from "../fonts";
import { ogCard, OG_WIDTH, OG_HEIGHT } from "../card";
import { renderOgPng } from "../render";

it("renders public markup-like input as card text and only returns a PNG", async () => {
  const card = ogCard(
    new URLSearchParams({
      title: '"><script>alert(1)</script><svg onload="alert(2)">',
      description: '知识 & "说明" <image href="https://invalid.example/pixel"/>',
    })
  );
  const svg = await satori(renderShareCard(card), {
    width: OG_WIDTH,
    height: OG_HEIGHT,
    fonts: await loadOgFonts(),
  });
  expect(svg).not.toMatch(/<script\b|<image\b|\sonload\s*=/i);
  const png = await renderOgPng(card);
  expect([...png.slice(0, 8)]).toEqual([137, 80, 78, 71, 13, 10, 26, 10]);
  const bytes = new DataView(png.buffer, png.byteOffset, png.byteLength);
  expect(bytes.getUint32(16)).toBe(OG_WIDTH);
  expect(bytes.getUint32(20)).toBe(OG_HEIGHT);
}, 30_000);
