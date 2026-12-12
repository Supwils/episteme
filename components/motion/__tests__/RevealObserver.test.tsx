// @vitest-environment happy-dom
import { cleanup, render, waitFor } from "@testing-library/react";
import { StrictMode } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { RevealObserver } from "../RevealObserver";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  document.documentElement.classList.remove("motion-ok");
});

it("registers pending nodes again when React restarts the effect", () => {
  const observe = vi.fn();
  vi.stubGlobal("IntersectionObserver", function () {
    return { observe, unobserve: vi.fn(), disconnect: vi.fn() };
  });
  vi.stubGlobal("matchMedia", () => ({ matches: false }));
  const reveal = document.createElement("div");
  reveal.setAttribute("data-reveal", "");
  reveal.getBoundingClientRect = () => new DOMRect(0, 10000, 100, 100);
  document.body.append(reveal);
  try {
    render(
      <StrictMode>
        <RevealObserver />
      </StrictMode>
    );
    expect(observe.mock.calls).toEqual([[reveal], [reveal]]);
  } finally {
    reveal.remove();
  }
});

it("unobserves detached content so the site-wide observer only tracks mounted pages", async () => {
  const observe = vi.fn();
  const unobserve = vi.fn();
  vi.stubGlobal("IntersectionObserver", function () {
    return { observe, unobserve, disconnect: vi.fn() };
  });
  vi.stubGlobal("matchMedia", () => ({ matches: false }));
  const page = document.createElement("section");
  const reveal = document.createElement("div");
  reveal.setAttribute("data-reveal", "");
  reveal.getBoundingClientRect = () => new DOMRect(0, 10000, 100, 100);
  page.append(reveal);
  document.body.append(page);
  try {
    render(<RevealObserver />);
    expect(observe).toHaveBeenCalledWith(reveal);

    page.remove();
    await waitFor(() => expect(unobserve).toHaveBeenCalledWith(reveal));

    document.body.append(page);
    await waitFor(() => expect(observe).toHaveBeenCalledTimes(2));
  } finally {
    page.remove();
  }
});
