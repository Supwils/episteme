// @vitest-environment node
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import PhysicsLayout from "@/app/universe-physics/physics/layout";
import HandwrittenLayout from "@/app/universe-physics/universe/handwritten/layout";
import UniverseLayout from "@/app/universe-physics/universe/layout";

// No window here, as on the server: the section store cannot read the URL and
// starts on T0, so only the route can put the right tier into this HTML.
const route = vi.hoisted(() => ({ pathname: "" }));

vi.mock("next/navigation", () => ({
  usePathname: () => route.pathname,
  useRouter: () => ({ push: vi.fn(), prefetch: vi.fn() }),
}));

function cardHeading(html: string): string | undefined {
  return /<h1[^>]*>([^<]*)<\/h1>/.exec(html)?.[1];
}

describe("tier route server HTML", () => {
  it("renders a physics tier route on its own tier, not the store's T0", () => {
    route.pathname = "/universe-physics/physics/quantum-mechanics";
    const html = renderToString(<PhysicsLayout>{null}</PhysicsLayout>);

    expect(cardHeading(html)).toBe("Quantum Mechanics");
    expect(html).toContain("振幅相加，概率显现");
    expect(html).toContain('data-atlas-tier="P4"');
    expect(html).toContain('aria-current="true" aria-label="P4 Quantum Mechanics"');
    // The card links the tier's own lab, which T0 does not have.
    expect(html).toContain("/universe-physics/experiments?experiment=double-slit");
    expect(html).not.toContain("Observable Universe");
  });

  it("renders a handwritten universe tier route on its own tier", () => {
    route.pathname = "/universe-physics/universe/handwritten/milky-way";
    const html = renderToString(
      <UniverseLayout>
        <HandwrittenLayout>{null}</HandwrittenLayout>
      </UniverseLayout>
    );

    expect(cardHeading(html)).toBe("Milky Way · Via Lactea");
    expect(html).toContain('data-atlas-tier="T4"');
    expect(html).toContain('aria-current="true" aria-label="T4 Galaxy"');
  });

  it("renders the 3D probe without mounting its HUD card", () => {
    route.pathname = "/universe-physics/universe/milky-way";
    const html = renderToString(<UniverseLayout>{null}</UniverseLayout>);

    expect(html).not.toContain("data-atlas-tier=");
    expect(html).toContain('data-tier-reading="T4"');
    expect(html).toContain('data-webgl-status="checking"');
  });
});
