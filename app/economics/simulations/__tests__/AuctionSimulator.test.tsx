// @vitest-environment happy-dom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { AuctionSimulator } from "../AuctionSimulator";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.useRealTimers();
});

it.each([
  [0, "无人接受当前报价，流拍"],
  [0.99, "赢家: 玩家1，成交价: ¥50"],
])("reports the English auction outcome at the stopping price (first draw %s)", (first, result) => {
  vi.useFakeTimers();
  vi.spyOn(Math, "random").mockReturnValueOnce(first).mockReturnValue(0);
  render(<AuctionSimulator />);
  fireEvent.click(screen.getByRole("button", { name: "开始拍卖" }));
  act(() => vi.advanceTimersByTime(3_600));

  const log = screen.getByRole("log", { name: "拍卖日志" });
  expect(log.textContent).toContain("当前价: ¥10，剩余竞拍者: 4");
  expect(log.textContent).toContain("当前价: ¥45，剩余竞拍者: 4");
  expect(log.textContent).toContain(result);
  expect(log.textContent).not.toContain("玩家0");
});
