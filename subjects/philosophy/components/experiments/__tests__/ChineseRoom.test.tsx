// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("framer-motion", () => import("./motion-stub"));

import ChineseRoom from "../ChineseRoom";

afterEach(cleanup);

function translate(text: string): string {
  fireEvent.change(screen.getByPlaceholderText("输入中文..."), { target: { value: text } });
  fireEvent.click(screen.getByRole("button", { name: "翻译" }));
  const label = screen.getByText("输出", { selector: "p" });
  return label.nextElementSibling?.textContent ?? "";
}

describe("ChineseRoom rule book", () => {
  it("applies single-character rules inside longer input", () => {
    render(<ChineseRoom />);
    expect(translate("爱")).toBe("love");
    expect(translate("我爱你")).toBe("[我] love [你]");
    expect(translate("大山小鱼")).toBe("big mountain small fish");
  });

  it("prefers a two-character rule over the single characters inside it", () => {
    render(<ChineseRoom />);
    // 你好 contains 好 (good); the longer rule must win.
    expect(translate("说你好")).toBe("[说] Hello");
    expect(translate("好你好")).toBe("good Hello");
    expect(translate("大太阳和月亮")).toBe("big sun [和] moon");
  });
});

it("preserves an English word outside the rule book", () => {
  render(<ChineseRoom />);
  expect(translate("constructor")).toBe("constructor");
});
