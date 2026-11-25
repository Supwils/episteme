// @vitest-environment happy-dom
import { act, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import PageWrapper from "./PageWrapper";

const page = {
  title: "历史时间线",
  fallbackHref: "/human-history/eras/prehistoric",
  fallbackLabel: "从远古时期开始，按时代阅读历史事件",
};

it("keeps a reading route and a retry when the history module cannot load", async () => {
  render(<PageWrapper {...page} load={() => Promise.reject(new Error("chunk unavailable"))} />);
  expect((await screen.findByRole("alert")).textContent).toContain("交互内容未能载入");
  expect(screen.getByRole("button", { name: "重新载入" })).toBeTruthy();
  expect(screen.getByRole("link", { name: page.fallbackLabel }).getAttribute("href")).toBe(
    page.fallbackHref
  );
});

it("does not mount a renderer that arrives after the reader leaves", async () => {
  const renderer = { render: vi.fn(), cleanup: vi.fn() };
  let resolve!: (value: typeof renderer) => void;
  const pending = new Promise<typeof renderer>((done) => {
    resolve = done;
  });
  const { unmount } = render(<PageWrapper {...page} load={() => pending} />);
  unmount();
  await act(async () => {
    resolve(renderer);
    await pending;
  });
  expect(renderer.render).not.toHaveBeenCalled();
  expect(renderer.cleanup).not.toHaveBeenCalled();
});
