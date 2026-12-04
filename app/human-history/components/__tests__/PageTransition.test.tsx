// @vitest-environment happy-dom
import { act, cleanup, render } from "@testing-library/react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import PageTransition from "../PageTransition";

const page = (
  <PageTransition>
    <h1>文明的黎明</h1>
  </PageTransition>
);

describe("human-history PageTransition", () => {
  let frames: FrameRequestCallback[];

  beforeEach(() => {
    frames = [];
    vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) =>
      frames.push(callback)
    );
    vi.stubGlobal("cancelAnimationFrame", () => {});
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    document.body.innerHTML = "";
  });

  it("ships server markup that is visible without JavaScript", () => {
    const markup = renderToString(page);

    expect(markup).toContain("文明的黎明");
    expect(markup).not.toMatch(/opacity:\s*0/);
    expect(markup).not.toContain("translateY");
  });

  it("never hides the server markup while hydrating", async () => {
    const container = document.createElement("div");
    container.innerHTML = renderToString(page);
    document.body.append(container);
    const wrapper = container.firstElementChild as HTMLElement;
    const recoverableErrors: unknown[] = [];

    const root = await act(async () =>
      hydrateRoot(container, page, {
        onRecoverableError: (error) => recoverableErrors.push(error),
      })
    );

    expect(container.firstElementChild).toBe(wrapper);
    expect(wrapper.style.opacity).toBe("");
    expect(wrapper.style.transform).toBe("");
    expect(recoverableErrors).toEqual([]);

    act(() => frames.forEach((callback) => callback(0)));
    expect(wrapper.style.opacity).toBe("");
    act(() => root.unmount());
  });

  it("fades in when the layout mounts on the client and settles without a transform", () => {
    const { container } = render(page);
    const wrapper = container.firstElementChild as HTMLElement;

    expect(wrapper.style.opacity).toBe("0");
    expect(wrapper.style.transform).toBe("translateY(8px)");

    act(() => frames.forEach((callback) => callback(0)));

    expect(container.firstElementChild).toBe(wrapper);
    expect(wrapper.style.opacity).toBe("");
    expect(wrapper.style.transform).toBe("");
    expect(wrapper.style.transition).toContain("opacity");
  });
});
