import { readFileSync } from "node:fs";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { FadeInSection } from "../FadeInSection";

describe("FadeInSection", () => {
  it("ships server markup that is visible without JavaScript", () => {
    const markup = renderToString(
      <FadeInSection className="mb-12">
        <p>自然选择</p>
      </FadeInSection>
    );

    expect(markup).toContain("自然选择");
    expect(markup).not.toMatch(/opacity:\s*0/);
    expect(markup).not.toContain("transform");
    expect(markup).toMatch(/^<section [^>]*class="mb-12"/);
  });

  it("opts into the global scroll reveal and carries the delay inline", () => {
    const plain = renderToString(<FadeInSection>正文</FadeInSection>);
    const delayed = renderToString(<FadeInSection delay={0.2}>正文</FadeInSection>);

    expect(plain).toMatch(/^<section [^>]*data-reveal/);
    expect(plain).not.toContain("style=");
    expect(delayed).toContain('style="transition-delay:0.2s"');
  });

  it("stays a server-compatible module without the animation library", () => {
    const source = readFileSync("components/FadeInSection.tsx", "utf-8");

    expect(source).not.toMatch(/["']use client["']/);
    expect(source).not.toContain("framer-motion");
  });
});
