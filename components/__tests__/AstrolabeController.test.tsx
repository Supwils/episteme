// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AstrolabeController } from "../portal/AstrolabeController";

const router = vi.hoisted(() => ({ push: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => router }));

beforeEach(() => {
  router.push.mockClear();
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => Response.json([]))
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function renderDial() {
  const domains = [
    { id: "mathematics", title: "数学" },
    { id: "philosophy", title: "哲学" },
  ];
  const { container } = render(
    <AstrolabeController
      initial={{
        domain: "mathematics",
        title: "数学",
        href: "/mathematics",
        question: "",
        steps: [],
      }}
      initialAim={0}
      domains={domains}
      confluences={null}
      dial={
        <svg>
          {domains.map(({ id, title }) => (
            <a key={id} data-wedge={id} href={`/${id}`} aria-label={title} />
          ))}
        </svg>
      }
    />
  );
  return {
    math: container.querySelector<SVGAElement>('[data-wedge="mathematics"]')!,
    philosophy: container.querySelector<SVGAElement>('[data-wedge="philosophy"]')!,
  };
}

describe("astrolabe link activation", () => {
  it("enters the focused subject after the mouse has previewed a different subject", async () => {
    const { math, philosophy } = renderDial();
    math.focus();
    await act(async () => {
      fireEvent.pointerOver(philosophy, { pointerType: "mouse" });
    });
    expect(philosophy.classList.contains("is-selected")).toBe(true);
    expect(document.activeElement).toBe(math);

    fireEvent.keyDown(math, { key: "Enter" });
    // Happy DOM does not synthesize the native SVG link click on Enter.
    fireEvent.click(math, { detail: 0 });
    expect(router.push.mock.calls).toEqual([["/mathematics"]]);
  });

  it("still previews a newly tapped subject before entering on a second tap", async () => {
    const { philosophy } = renderDial();
    const tap = () => {
      fireEvent.pointerDown(philosophy, { pointerType: "touch", isPrimary: true });
      philosophy.focus();
      fireEvent.pointerUp(philosophy, { pointerType: "touch", isPrimary: true });
      fireEvent.click(philosophy, { detail: 1 });
    };

    await act(async () => tap());
    expect(philosophy.classList.contains("is-selected")).toBe(true);
    expect(router.push).not.toHaveBeenCalled();
    tap();
    expect(router.push.mock.calls).toEqual([["/philosophy"]]);
  });
});
