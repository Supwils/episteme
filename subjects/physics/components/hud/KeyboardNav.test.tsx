// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { KeyboardNav } from "./KeyboardNav";
import { useUiStore } from "../../store/useUiStore";

const goTo = vi.hoisted(() => vi.fn());
vi.mock("next/navigation", () => ({
  usePathname: () => "/universe-physics/universe/handwritten/observable",
  useRouter: () => ({ push: vi.fn() }),
}));
vi.mock("../../scenes-handwritten/useHandwrittenTransition", () => ({
  useHandwrittenTransition: () => goTo,
}));

afterEach(() => {
  cleanup();
  useUiStore.getState().closePanel();
  goTo.mockClear();
});

it("reserves tier shortcuts for the scene while help or the atlas is open", () => {
  render(<KeyboardNav />);
  fireEvent.keyDown(document.body, { key: "?" });
  const help = screen.getByRole("dialog", { name: "Keyboard shortcuts" });
  fireEvent.keyDown(help, { key: "2" });
  expect(goTo).not.toHaveBeenCalled();
  fireEvent.keyDown(help, { key: "Escape" });

  act(() => useUiStore.getState().openPanel("T0"));
  fireEvent.keyDown(document.body, { key: "ArrowDown" });
  expect(goTo).not.toHaveBeenCalled();
  fireEvent.keyDown(document.body, { key: "Escape" });
  fireEvent.keyDown(document.body, { key: "2" });
  expect(goTo).toHaveBeenCalledWith("T1");
});

it("leaves open native dialogs in control of their keyboard events", () => {
  render(
    <>
      <KeyboardNav />
      <dialog open>
        <button type="button">搜索结果</button>
      </dialog>
    </>
  );
  const target = screen.getByRole("button", { name: "搜索结果" });
  fireEvent.keyDown(target, { key: "2" });
  expect(goTo).not.toHaveBeenCalled();
});
