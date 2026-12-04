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
  // All four value the lot at 50: the jump to 50 passes everyone, so it sells at the last contested price.
  [0, "赢家: 玩家1，成交价: ¥45"],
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

it("stops the previous round when switching auction types", () => {
  vi.useFakeTimers();
  vi.spyOn(Math, "random").mockReturnValue(0);
  render(<AuctionSimulator />);
  fireEvent.click(screen.getByRole("button", { name: "开始拍卖" }));
  act(() => vi.advanceTimersByTime(300));
  expect(screen.getByRole("log").textContent).toContain("剩余竞拍者");

  fireEvent.click(screen.getByRole("button", { name: "荷式" }));
  act(() => vi.advanceTimersByTime(600));
  expect(screen.queryByRole("log")).toBeNull();
  expect(screen.queryByText("当前价格")).toBeNull();

  fireEvent.click(screen.getByRole("button", { name: "开始拍卖" }));
  act(() => vi.advanceTimersByTime(200));
  expect(screen.getByRole("log").textContent).toContain("荷兰式降价: ¥197");
});

it("keeps the shown price aligned with the last Dutch auction event", () => {
  vi.useFakeTimers();
  vi.spyOn(Math, "random").mockReturnValue(0);
  render(<AuctionSimulator />);
  fireEvent.click(screen.getByRole("button", { name: "荷式" }));
  fireEvent.click(screen.getByRole("button", { name: "开始拍卖" }));
  act(() => vi.advanceTimersByTime(13_400));
  expect(screen.getByRole("log").textContent).toContain("价格降至0，流拍");
  expect(screen.getByText("当前价格").parentElement?.textContent).toContain("¥0");
});
