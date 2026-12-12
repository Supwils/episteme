// @vitest-environment happy-dom
import React from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { IPAExplorer } from "@/components/linguistics/IPAExplorer";
import { LanguageFamilyMap } from "@/components/linguistics/LanguageFamilyMap";
import { SoundChangeLab } from "@/components/linguistics/SoundChangeLab";
import { SyntaxTreeBuilder } from "@/components/linguistics/SyntaxTreeBuilder";
import { WritingSystemTimeline } from "@/components/linguistics/WritingSystemTimeline";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function installCueContext(resume: () => Promise<void>, stop = vi.fn(), disconnect = vi.fn()) {
  const start = vi.fn();
  const context = {
    state: "suspended",
    currentTime: 0,
    destination: {},
    resume,
    close: vi.fn().mockResolvedValue(undefined),
    createGain: () => ({
      gain: { setValueAtTime: vi.fn(), exponentialRampToValueAtTime: vi.fn() },
      connect: vi.fn(),
      disconnect,
    }),
    createOscillator: () => ({
      frequency: { value: 0 },
      connect: vi.fn(),
      start,
      stop,
      disconnect,
    }),
  };
  vi.stubGlobal("AudioContext", function () {
    return context;
  });
  return start;
}

describe("linguistics interactives", () => {
  it("switches between consonant and vowel articulatory models", () => {
    render(<IPAExplorer />);

    expect(screen.getByRole("heading", { name: "发音与 IPA 探索器" })).toBeDefined();
    expect(screen.getByText("清双唇塞音")).toBeDefined();

    fireEvent.click(screen.getByRole("button", { name: "元音" }));
    expect(screen.getByText("闭前不圆唇元音")).toBeDefined();
    expect(
      screen.getByRole("button", { name: "i，闭前不圆唇元音" }).getAttribute("aria-pressed")
    ).toBe("true");
  });

  it("keeps the cue button focused and retryable after missing or blocked audio", async () => {
    vi.stubGlobal("AudioContext", undefined);
    render(<IPAExplorer />);
    fireEvent.click(screen.getByRole("button", { name: "b，浊双唇塞音" }));
    const button = screen.getByRole("button", { name: "播放声带状态示意" });
    button.focus();
    await act(async () => {
      fireEvent.click(button);
    });

    const message = /暂时无法播放机制示意/;
    expect(screen.getByText(message).closest('[aria-live="polite"]')).toBeTruthy();
    expect(document.activeElement).toBe(button);
    expect(screen.getByRole("button", { name: "播放声带状态示意" })).toBe(button);
    const resume = vi.fn().mockRejectedValueOnce(new Error("blocked")).mockResolvedValue(undefined);
    const start = installCueContext(resume);
    await act(async () => {
      fireEvent.click(button);
    });
    expect(screen.getByText(message)).toBeTruthy();
    expect(document.activeElement).toBe(button);
    expect(start).not.toHaveBeenCalled();

    await act(async () => {
      fireEvent.click(button);
    });
    expect(screen.queryByText(message)).toBeNull();
    expect(screen.getByRole("button", { name: "正在播放机制示意" })).toBe(button);
    expect(start).toHaveBeenCalledOnce();
  });

  it("ignores a delayed cue from before changing the selected IPA symbol", async () => {
    const releases: (() => void)[] = [];
    const start = installCueContext(() => new Promise<void>((resolve) => releases.push(resolve)));
    render(<IPAExplorer />);
    const voiced = screen.getByRole("button", { name: "b，浊双唇塞音" });
    fireEvent.click(voiced);
    const play = screen.getByRole("button", { name: "播放声带状态示意" });
    fireEvent.click(play);

    fireEvent.click(screen.getByRole("button", { name: "p，清双唇塞音" }));
    fireEvent.click(voiced);
    await act(async () => releases[0]!());
    expect(start).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "播放声带状态示意" })).toBe(play);

    fireEvent.click(play);
    fireEvent.click(screen.getByRole("button", { name: "元音" }));
    await act(async () => releases[1]!());
    expect(start).not.toHaveBeenCalled();

    fireEvent.click(play);
    await act(async () => releases[2]!());
    expect(start).toHaveBeenCalledOnce();
    expect(screen.getByRole("button", { name: "正在播放机制示意" })).toBe(play);
  });

  it("never starts a pending IPA cue after the explorer unmounts", async () => {
    let release: () => void = () => {};
    const start = installCueContext(() => new Promise<void>((resolve) => (release = resolve)));
    const { unmount } = render(<IPAExplorer />);
    fireEvent.click(screen.getByRole("button", { name: "b，浊双唇塞音" }));
    fireEvent.click(screen.getByRole("button", { name: "播放声带状态示意" }));
    unmount();
    await act(async () => release());
    expect(start).not.toHaveBeenCalled();
  });

  it("stops and disconnects the active cue when the selected sound changes", async () => {
    const stop = vi.fn();
    const disconnect = vi.fn();
    installCueContext(async () => {}, stop, disconnect);
    render(<IPAExplorer />);
    fireEvent.click(screen.getByRole("button", { name: "b，浊双唇塞音" }));
    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "播放声带状态示意" }));
    });
    expect(stop).toHaveBeenCalledWith(0.58);

    fireEvent.click(screen.getByRole("button", { name: "p，清双唇塞音" }));

    expect(stop).toHaveBeenLastCalledWith();
    expect(disconnect).toHaveBeenCalledTimes(2);
    expect(
      (screen.getByRole("button", { name: "播放声带状态示意" }) as HTMLButtonElement).disabled
    ).toBe(false);
  });

  it("builds a syntax tree in stages and exposes the ambiguity contrast", () => {
    render(<SyntaxTreeBuilder />);

    fireEvent.click(screen.getByRole("button", { name: "日语 SOV" }));
    expect(screen.getByText("John ga tegami o yonda")).toBeDefined();
    const subject = screen.getByRole("button", { name: "John-ga" });
    expect(screen.queryByRole("button", { name: "John-ga：主语" })).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "下一步" }));
    fireEvent.click(screen.getByRole("button", { name: "下一步" }));
    expect(screen.getByText("阶段 3 / 4")).toBeDefined();
    expect(screen.getByRole("button", { name: "S" })).toBeDefined();

    fireEvent.click(screen.getByRole("button", { name: "下一步" }));
    expect(screen.getByRole("button", { name: "John-ga：主语" })).toBe(subject);
    expect(screen.getByRole("button", { name: "S：小句" })).toBeDefined();

    fireEvent.click(screen.getByRole("button", { name: "英语 SVO + PP 歧义" }));
    fireEvent.click(screen.getByRole("button", { name: "名词附着" }));
    expect(screen.getByText(/携带望远镜的那个人/)).toBeDefined();
  });

  it("hides the selected syntax detail until its node is visible again", () => {
    render(<SyntaxTreeBuilder />);
    fireEvent.click(screen.getByRole("button", { name: "英语 SVO + PP 歧义" }));
    fireEvent.click(screen.getByRole("button", { name: "下一步" }));
    const toolNode = { name: "with a telescope" };
    fireEvent.click(screen.getByRole("button", toolNode));
    expect(screen.getByText(/附着到 VP，表示看见事件使用的工具/)).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "上一步" }));
    expect(screen.getByText("阶段 1 / 4")).toBeTruthy();
    expect(screen.queryByRole("button", toolNode)).toBeNull();
    expect(screen.queryByText(/附着到 VP，表示看见事件使用的工具/)).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "下一步" }));
    expect(screen.getByRole("button", { ...toolNode, pressed: true })).toBeTruthy();
    expect(screen.getByText(/附着到 VP，表示看见事件使用的工具/)).toBeTruthy();
  });

  it("separates genealogy from typology and filters the teaching sample", () => {
    render(<LanguageFamilyMap />);

    expect(screen.getByRole("heading", { name: "语言谱系与类型地图" })).toBeDefined();
    expect(screen.getByText("官话", { selector: "h3" })).toBeDefined();
    expect(screen.getByText(/汉藏语系 · 汉语族/)).toBeDefined();

    fireEvent.click(screen.getByRole("button", { name: "类型" }));
    fireEvent.change(screen.getByLabelText("语言类型维度"), {
      target: { value: "modality" },
    });
    expect(screen.getByText("视觉—动作通道")).toBeDefined();

    const family = screen.getByLabelText("语系筛选");
    fireEvent.change(family, {
      target: { value: "印欧语系" },
    });
    expect(screen.getByRole("group", { name: /当前显示 2 个样本/ })).toBeDefined();
    expect(screen.getByRole("heading", { name: "印地语" })).toBeDefined();
    expect(screen.getByRole("button", { name: /印地语，印欧语系/, pressed: true })).toBeDefined();
    fireEvent.click(screen.getByRole("button", { name: /爱尔兰语，印欧语系/ }));
    expect(screen.getByText("Gaeilge")).toBeDefined();

    fireEvent.change(family, { target: { value: "汉藏语系" } });
    expect(screen.getByRole("heading", { name: "官话" })).toBeDefined();
    fireEvent.change(family, { target: { value: "印欧语系" } });
    expect(screen.getByRole("heading", { name: "爱尔兰语" })).toBeDefined();
    expect(screen.getByRole("button", { name: /爱尔兰语，印欧语系/, pressed: true })).toBeDefined();
  });

  it("filters writing-system relationships and preserves evidence boundaries", () => {
    render(<WritingSystemTimeline />);

    expect(screen.getByRole("heading", { name: "全球文字系统时间轴" })).toBeDefined();
    expect(screen.getByText("当前显示 19 / 19 个证据节点")).toBeDefined();
    fireEvent.click(screen.getByRole("button", { name: "社群创制" }));
    expect(screen.getByText("当前显示 5 / 19 个证据节点")).toBeDefined();
    fireEvent.change(screen.getByLabelText("文字系统区域筛选"), {
      target: { value: "西非" },
    });
    expect(screen.getByText("当前显示 3 / 19 个证据节点")).toBeDefined();
    fireEvent.click(screen.getByRole("button", { name: /N’Ko 为曼丁语言创制/ }));
    expect(screen.getByText(/N’Ko 与拉丁、Ajami 实践并存/)).toBeDefined();
  });

  it("hides unrelated writing evidence when a region has no results and restores the selection", () => {
    render(<WritingSystemTimeline />);
    fireEvent.click(screen.getByRole("button", { name: "社群创制" }));
    const region = screen.getByRole("combobox", { name: "文字系统区域筛选" });
    fireEvent.change(region, { target: { value: "西非" } });
    fireEvent.click(screen.getByRole("button", { name: /N’Ko 为曼丁语言创制/ }));

    fireEvent.change(region, { target: { value: "西亚" } });
    expect(screen.getByText("当前显示 0 / 19 个证据节点")).toBeTruthy();
    expect(screen.queryByRole("heading", { name: "乌鲁克原始楔形文字" })).toBeNull();
    expect(screen.queryByRole("link", { name: /CDLI/ })).toBeNull();

    fireEvent.change(region, { target: { value: "西非" } });
    expect(screen.getByRole("heading", { name: /N’Ko 为曼丁语言创制/ })).toBeTruthy();
    expect(screen.getByRole("button", { name: /N’Ko 为曼丁语言创制/, pressed: true })).toBeTruthy();
  });

  it("tests regular sound change against conditioning, borrowing, and analogy", () => {
    render(<SoundChangeLab />);

    expect(screen.getByRole("heading", { name: "音变证据实验室" })).toBeDefined();
    expect(screen.getAllByText(/原始波利尼西亚语/).length).toBeGreaterThan(1);

    fireEvent.click(screen.getByRole("button", { name: /意大利语条件腭化/ }));
    fireEvent.click(screen.getByRole("button", { name: "条件音变" }));
    expect(screen.getByText("当前证据支持")).toBeDefined();
    expect(screen.getByText(/保留项不是规则失败/)).toBeDefined();

    fireEvent.click(screen.getByRole("button", { name: /英语复数类推重组/ }));
    fireEvent.click(screen.getByRole("button", { name: "类推重组" }));
    expect(screen.getByText("生产性 -s 复数按单数 book 重新建立 books。")).toBeDefined();
  });
});
