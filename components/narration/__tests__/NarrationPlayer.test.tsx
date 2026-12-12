// @vitest-environment happy-dom
import React from "react";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { getNarration } from "@/lib/narration";
import { NarrationPlayer } from "../NarrationPlayer";
import { NarrationButton } from "../NarrationButton";
import { useNarrationStore } from "../narration-store";

function setNativeAudioState(audio: HTMLMediaElement, playing: boolean) {
  Object.defineProperty(audio, "paused", { configurable: true, value: !playing });
  if (playing) fireEvent.play(audio);
  else fireEvent.pause(audio);
}

afterEach(() => {
  cleanup();
  useNarrationStore.setState({ active: null });
  document.documentElement.removeAttribute("data-narration-active");
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("article narration controls", () => {
  it("focuses the paused player's controls without restarting narration", () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    const pause = vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    render(
      <>
        <NarrationButton id="audio" title="有声讲解" script="旁白正文" audioUrl="/audio/test.mp3" />
        <NarrationPlayer />
      </>
    );

    fireEvent.click(screen.getByRole("button", { name: /听讲解/ }));
    const player = screen.getByRole("region", { name: "讲解播放器" });
    expect(player.classList.contains("print-hidden")).toBe(true);
    const audio = player.querySelector("audio")!;
    setNativeAudioState(audio, true);
    fireEvent.click(within(player).getByRole("button", { name: "暂停讲解" }));
    expect(pause).toHaveBeenCalledOnce();
    setNativeAudioState(audio, false);

    const openTrigger = screen.getByRole("button", { name: "讲解已打开，前往播放器" });
    expect(openTrigger.getAttribute("aria-controls")).toBe(player.id);
    fireEvent.click(openTrigger);
    expect(document.activeElement).toBe(within(player).getByRole("button", { name: "播放讲解" }));
    expect(play).toHaveBeenCalledTimes(1);

    const close = within(player).getByRole("button", { name: "关闭讲解" });
    close.focus();
    fireEvent.click(close);
    expect(screen.queryByRole("region", { name: "讲解播放器" })).toBeNull();
    const trigger = screen.getByRole("button", { name: /听讲解/ });
    expect(trigger.getAttribute("aria-controls")).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it("leaves the reader's focus alone when it was outside the player", () => {
    vi.stubGlobal("SpeechSynthesisUtterance", undefined);
    render(
      <>
        <button type="button">继续读文章</button>
        <NarrationButton id="text" title="讲解文稿" script="旁白正文" audioUrl={null} />
        <NarrationPlayer />
      </>
    );
    fireEvent.click(screen.getByRole("button", { name: /听讲解/ }));
    const outside = screen.getByRole("button", { name: "继续读文章" });
    outside.focus();
    fireEvent.click(screen.getByRole("button", { name: "关闭讲解" }));
    expect(document.activeElement).toBe(outside);
  });

  it("follows native playback events and pauses only the replaced audio when switching", () => {
    const stopped: HTMLMediaElement[] = [];
    vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(function (
      this: HTMLMediaElement
    ) {
      stopped.push(this);
    });
    render(<NarrationPlayer />);
    const open = (id: string) =>
      act(() => {
        useNarrationStore
          .getState()
          .open({ id, title: id, script: "旁白正文", audioUrl: `/${id}.mp3` });
      });

    open("first-audio");
    const previous = document.querySelector("audio")!;
    setNativeAudioState(previous, true);
    expect(screen.getByRole("button", { name: "暂停讲解" })).toBeDefined();
    setNativeAudioState(previous, false);
    expect(screen.getByRole("button", { name: "播放讲解" })).toBeDefined();

    open("second-audio");
    const current = document.querySelector("audio")!;
    expect(current).not.toBe(previous);
    expect(stopped).toEqual([previous]);
    setNativeAudioState(current, true);
    setNativeAudioState(previous, false);
    expect(screen.getByRole("button", { name: "暂停讲解" })).toBeDefined();
  });

  it("announces an unavailable DNS audio recording and keeps retry and transcript usable", async () => {
    const narration = getNarration("computer-science", "concepts", "dns")!;
    const play = vi
      .spyOn(HTMLMediaElement.prototype, "play")
      .mockRejectedValueOnce(new Error("Network unavailable"))
      .mockResolvedValue();
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    const reload = vi.spyOn(HTMLMediaElement.prototype, "load").mockImplementation(function (
      this: HTMLMediaElement
    ) {
      this.playbackRate = 1;
    });
    render(
      <>
        <NarrationButton id="computer-science/concepts/dns" {...narration} />
        <NarrationPlayer />
      </>
    );

    fireEvent.click(screen.getByRole("button", { name: /听讲解/ }));
    const player = screen.getByRole("region", { name: "讲解播放器" });
    const audio = player.querySelector("audio")!;
    expect(audio.getAttribute("src")).toBe(narration.audioUrl);
    await act(async () => {});
    const status = within(player).getByRole("status");
    expect(status.textContent).toBe("音频暂时无法播放，可重试或查看文稿。");

    fireEvent.click(within(player).getByRole("button", { name: "文稿" }));
    expect(screen.getByRole("region", { name: "讲解文稿" }).textContent).toBe(narration.script);
    fireEvent.click(within(player).getByRole("button", { name: "调整语速" }));
    const selectedSpeed = audio.playbackRate;
    expect(selectedSpeed).not.toBe(1);
    Object.defineProperty(audio, "error", { configurable: true, value: { code: 2 } });
    fireEvent.error(audio);
    fireEvent.click(within(player).getByRole("button", { name: "播放讲解" }));
    expect(reload).toHaveBeenCalledOnce();
    expect(play).toHaveBeenCalledTimes(2);
    expect(audio.playbackRate).toBe(selectedSpeed);
    setNativeAudioState(audio, true);
    expect(status.textContent).toBe("");
    expect(within(player).getByRole("slider", { name: "讲解进度" })).toBeTruthy();
    fireEvent.error(audio);
    expect(status.textContent).toBe("音频暂时无法播放，可重试或查看文稿。");
  });

  it("ignores a late error from a replaced recording", async () => {
    let rejectOldPlay!: (error: Error) => void;
    vi.spyOn(HTMLMediaElement.prototype, "play")
      .mockImplementationOnce(
        () =>
          new Promise<void>((_resolve, reject) => {
            rejectOldPlay = reject;
          })
      )
      .mockResolvedValue();
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    render(<NarrationPlayer />);
    const open = (id: string) =>
      act(() => {
        useNarrationStore
          .getState()
          .open({ id, title: id, script: "旁白正文", audioUrl: `/${id}.mp3` });
      });

    open("first-audio");
    const previous = document.querySelector("audio")!;
    open("second-audio");
    const current = document.querySelector("audio")!;
    setNativeAudioState(current, true);
    await act(async () => {
      fireEvent.error(previous);
      rejectOldPlay(new Error("Late audio error"));
    });
    expect(screen.getByRole("status").textContent).toBe("");
    expect(screen.getByRole("button", { name: "暂停讲解" })).toBeTruthy();
  });

  it("offers the transcript when the browser cannot play the voice preview", () => {
    vi.stubGlobal("SpeechSynthesisUtterance", undefined);
    render(
      <>
        <NarrationButton id="text" title="无音频讲解" script="可读的讲解文稿" audioUrl={null} />
        <NarrationPlayer />
      </>
    );

    fireEvent.click(screen.getByRole("button", { name: /听讲解/ }));
    const playback = screen.getByRole<HTMLButtonElement>("button", { name: "播放讲解" });
    expect(playback.disabled).toBe(true);
    expect(screen.getByText("当前浏览器不支持语音朗读，可查看文稿。")).toBeDefined();

    fireEvent.click(screen.getByRole("button", { name: "讲解已打开，前往播放器" }));
    const transcript = screen.getByRole("button", { name: "文稿" });
    expect(document.activeElement).toBe(transcript);
    fireEvent.click(transcript);
    expect(screen.getByText("可读的讲解文稿")).toBeDefined();
  });

  it("focuses a labelled scroll region when opening a long transcript", () => {
    const script = "这段讲解可以在文稿栏内阅读。\n".repeat(80);
    render(<NarrationPlayer />);
    act(() => {
      useNarrationStore.getState().open({ id: "text", title: "文稿", script, audioUrl: null });
    });

    const disclosure = screen.getByRole("button", { name: "文稿" });
    expect(disclosure.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(disclosure);
    const transcript = screen.getByRole("region", { name: "讲解文稿" });
    expect(disclosure.getAttribute("aria-controls")).toBe(transcript.id);
    expect(disclosure.getAttribute("aria-expanded")).toBe("true");
    expect(transcript.tabIndex).toBe(0);
    expect(transcript.classList.contains("overflow-y-auto")).toBe(true);
    expect(transcript.classList.contains("overscroll-y-contain")).toBe(true);
    expect(document.activeElement).toBe(transcript);

    fireEvent.click(disclosure);
    expect(disclosure.getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByRole("region", { name: "讲解文稿" })).toBeNull();
  });
});

describe("NarrationPlayer data-narration-active flag", () => {
  it("publishes the current player height for the reading bar and releases it on close", () => {
    let resized = () => {};
    const disconnect = vi.fn();
    vi.stubGlobal(
      "ResizeObserver",
      class {
        constructor(callback: () => void) {
          resized = callback;
        }
        observe() {}
        disconnect = disconnect;
      }
    );
    render(<NarrationPlayer />);
    act(() =>
      useNarrationStore.getState().open({
        id: "a",
        title: "测试讲解",
        script: "讲稿",
        audioUrl: null,
      })
    );
    const player = screen.getByRole("region", { name: "讲解播放器" });
    fireEvent.click(within(player).getByRole("button", { name: "文稿" }));
    vi.spyOn(player, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 0, 390, 267));
    resized();
    const style = document.documentElement.style;
    expect(style.getPropertyValue("--narration-height")).toBe("267px");
    fireEvent.click(within(player).getByRole("button", { name: "关闭讲解" }));
    expect(style.getPropertyValue("--narration-height")).toBe("");
    expect(disconnect).toHaveBeenCalled();
  });

  it("flags <html> while a narration is loaded, clears on close and on unmount", () => {
    const root = document.documentElement;
    expect(root.hasAttribute("data-narration-active")).toBe(false);

    // Mounted globally in ClientShell; inactive → no flag.
    const { unmount } = render(<NarrationPlayer />);
    expect(root.hasAttribute("data-narration-active")).toBe(false);

    act(() => {
      useNarrationStore
        .getState()
        .open({ id: "a", title: "测试讲解", script: "脚本文本", audioUrl: null });
    });
    expect(root.hasAttribute("data-narration-active")).toBe(true);

    act(() => {
      useNarrationStore.getState().close();
    });
    expect(root.hasAttribute("data-narration-active")).toBe(false);

    act(() => {
      useNarrationStore
        .getState()
        .open({ id: "b", title: "测试讲解 2", script: "脚本文本", audioUrl: null });
    });
    expect(root.hasAttribute("data-narration-active")).toBe(true);
    unmount();
    expect(root.hasAttribute("data-narration-active")).toBe(false);
  });

  it("restarts browser-voice playback at the newly chosen rate", () => {
    const rates: number[] = [];
    vi.stubGlobal(
      "SpeechSynthesisUtterance",
      class {
        lang = "";
        rate = 1;
        voice: unknown = null;
        onend: (() => void) | null = null;
        onerror: (() => void) | null = null;
        constructor(readonly text: string) {}
      }
    );
    vi.stubGlobal("speechSynthesis", {
      cancel: vi.fn(),
      speak: (utterance: { rate: number }) => {
        rates.push(utterance.rate);
      },
      getVoices: () => [],
    });

    render(<NarrationPlayer />);
    act(() => {
      useNarrationStore.getState().open({
        id: "voice",
        title: "预览讲解",
        script: "脚本文本",
        audioUrl: null,
      });
    });
    expect(rates.at(-1)).toBe(1);

    fireEvent.click(screen.getByRole("button", { name: "调整语速" }));
    expect(rates.at(-1)).toBe(1.25);
    expect(screen.getByRole("button", { name: "调整语速" }).textContent).toBe("1.25×");
  });

  it("ignores audio and speech events from playback replaced by browser voice", () => {
    type MockUtterance = {
      onerror: ((event: Pick<SpeechSynthesisErrorEvent, "error">) => void) | null;
    };
    const spoken: MockUtterance[] = [];
    vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    vi.stubGlobal(
      "SpeechSynthesisUtterance",
      class {
        lang = "";
        rate = 1;
        voice: unknown = null;
        onend: (() => void) | null = null;
        onerror: (() => void) | null = null;
        constructor(readonly text: string) {}
      }
    );
    vi.stubGlobal("speechSynthesis", {
      cancel: vi.fn(),
      speak: (utterance: MockUtterance) => spoken.push(utterance),
      getVoices: () => [],
    });

    render(<NarrationPlayer />);
    act(() => {
      useNarrationStore.getState().open({
        id: "old-audio",
        title: "旧音频",
        script: "脚本文本",
        audioUrl: "/old-audio.mp3",
      });
    });
    const oldAudio = document.querySelector("audio")!;
    act(() => {
      useNarrationStore.getState().open({
        id: "voice-late",
        title: "预览讲解",
        script: "脚本文本",
        audioUrl: null,
      });
    });
    setNativeAudioState(oldAudio, false);
    expect(screen.getByRole("button", { name: "暂停讲解" })).toBeDefined();
    fireEvent.click(screen.getByRole("button", { name: "调整语速" }));
    expect(spoken).toHaveLength(2);
    // The browser delivers the first utterance's "interrupted" error after the
    // second one has started.
    act(() => spoken[0]!.onerror?.({ error: "interrupted" }));
    expect(screen.getByRole("button", { name: "暂停讲解" })).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe("");

    act(() => spoken[1]!.onerror?.({ error: "voice-unavailable" }));
    expect(screen.getByRole("status").textContent).toContain("浏览器语音暂时无法播放");
    fireEvent.click(screen.getByRole("button", { name: "播放讲解" }));
    expect(spoken).toHaveLength(3);
    expect(screen.getByRole("status").textContent).toBe("");
  });

  it("seeks with a slider when audio is attached", () => {
    vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(() => new Promise(() => {}));
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});

    render(<NarrationPlayer />);
    act(() => {
      useNarrationStore.getState().open({
        id: "audio",
        title: "有声讲解",
        script: "脚本文本",
        audioUrl: "/audio/test.mp3",
      });
    });

    const slider = screen.getByRole("slider", { name: "讲解进度" });
    const audio = document.querySelector("audio");
    expect(audio).not.toBeNull();
    Object.defineProperty(audio!, "duration", { configurable: true, value: 200 });
    let currentTime = 0;
    Object.defineProperty(audio!, "currentTime", {
      configurable: true,
      get: () => currentTime,
      set: (value: number) => {
        currentTime = value;
      },
    });

    fireEvent.change(slider, { target: { value: "250" } });
    expect(currentTime).toBe(50);
  });
});
