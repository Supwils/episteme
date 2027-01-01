// @vitest-environment happy-dom
import { act } from "react";
import { hydrateRoot, type Root } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { FooterBase } from "../chrome/FooterParts";

let root: Root | undefined;

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.useFakeTimers({ toFake: ["Date"] });
});
afterEach(() => {
  act(() => root?.unmount());
  document.body.replaceChildren();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it("replaces the year of HTML cached before New Year", () => {
  vi.setSystemTime(new Date(2026, 11, 31, 12));
  const container = document.createElement("div");
  container.innerHTML = renderToString(<FooterBase />);
  document.body.append(container);
  expect(container.textContent).toContain("© 2026 Episteme");

  vi.setSystemTime(new Date(2027, 0, 1, 12));
  const onRecoverableError = vi.fn();
  act(() => {
    root = hydrateRoot(container, <FooterBase />, { onRecoverableError });
  });
  expect(container.textContent).toContain("© 2027 Episteme");
  expect(onRecoverableError).not.toHaveBeenCalled();
});
