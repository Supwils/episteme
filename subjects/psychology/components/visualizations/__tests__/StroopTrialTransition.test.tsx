// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import StroopEffect from "../StroopEffect";

afterEach(cleanup);

it("keeps an answered trial locked until the next trial replaces it", async () => {
  render(<StroopEffect />);
  fireEvent.click(screen.getByRole("button", { name: "开始测试" }));
  const answer = await screen.findByRole<HTMLButtonElement>("button", { name: "选择颜色 红" });
  fireEvent.click(answer);
  expect(answer.disabled).toBe(true);
  let unlockedDuringExit = false;
  const observer = new MutationObserver(() => {
    if (answer.isConnected && !answer.disabled) unlockedDuringExit = true;
  });
  observer.observe(answer, { attributes: true, attributeFilter: ["disabled"] });
  try {
    await screen.findByText("2/8", {}, { timeout: 2000 });
    expect(unlockedDuringExit).toBe(false);
    expect(screen.getByRole<HTMLButtonElement>("button", { name: "选择颜色 红" }).disabled).toBe(
      false
    );
  } finally {
    observer.disconnect();
  }
});
