"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { NARRATION_PLAYER_ID, narrationTriggerId, useNarrationStore } from "./narration-store";
import "./narration-player.css";

const SEEK_STEPS = 1000;
const TRANSCRIPT_ID = "narration-transcript";

const SPEEDS = [1, 1.25, 1.5, 0.75];

/**
 * Global "讲解" player — a persistent bottom bar mounted once in ClientShell.
 * Plays pre-generated ElevenLabs audio when available, otherwise falls back to
 * the browser's speech synthesis reading the same script (clearly labelled as a
 * preview voice). The script doubles as an optional transcript.
 */
export function NarrationPlayer() {
  const active = useNarrationStore((s) => s.active);
  const close = useNarrationStore((s) => s.close);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playAttempt = useRef(0);
  const transcriptRef = useRef<HTMLElement | null>(null);
  // `cancel()` fires the replaced utterance's end/error events asynchronously,
  // after the new one has already set "playing"; only the current one may
  // report that speech stopped.
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const [playing, setPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const [speedIdx, setSpeedIdx] = useState(0);
  const [progress, setProgress] = useState(0); // 0..1, audio only
  const [showTranscript, setShowTranscript] = useState(false);

  const speed = SPEEDS[speedIdx]!;
  const usingBrowserVoice = Boolean(active && !active.audioUrl);
  const browserSpeech =
    typeof window !== "undefined" && typeof SpeechSynthesisUtterance === "function"
      ? window.speechSynthesis
      : undefined;
  const canPlay = Boolean(active?.audioUrl || browserSpeech);

  function syncAudioPlayback(audio: HTMLAudioElement) {
    if (audio !== audioRef.current) return;
    setPlaying(!audio.paused);
    if (!audio.paused) setAudioError(false);
  }

  function reportAudioError(audio: HTMLAudioElement) {
    if (audio !== audioRef.current) return;
    setPlaying(false);
    setAudioError(true);
  }

  function playAudio(audio: HTMLAudioElement) {
    const attempt = ++playAttempt.current;
    setAudioError(false);
    if (audio.error) {
      audio.load();
      audio.playbackRate = speed;
    }
    void audio.play().catch((error: unknown) => {
      if (attempt !== playAttempt.current) return;
      if (error instanceof DOMException && error.name === "AbortError") syncAudioPlayback(audio);
      else reportAudioError(audio);
    });
  }

  const speakFallback = useCallback(
    (text: string, rate: number) => {
      if (!browserSpeech) return;
      browserSpeech.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "zh-CN";
      utter.rate = rate;
      const zh = browserSpeech.getVoices().find((v) => v.lang.toLowerCase().startsWith("zh"));
      if (zh) utter.voice = zh;
      const stopped = () => {
        if (utteranceRef.current === utter) setPlaying(false);
      };
      utter.onend = stopped;
      // Interrupted / unsupported voice: otherwise the button stays on "pause".
      utter.onerror = stopped;
      utteranceRef.current = utter;
      browserSpeech.speak(utter);
      setPlaying(true);
    },
    [browserSpeech]
  );

  // Flag the <html> element while the player bar is on screen so other fixed
  // UI (the mobile TOC floating button) can dodge it via a CSS attribute
  // selector — no cross-component state needed.
  useEffect(() => {
    const root = document.documentElement;
    if (active) {
      root.setAttribute("data-narration-active", "");
    } else {
      root.removeAttribute("data-narration-active");
    }
    return () => root.removeAttribute("data-narration-active");
  }, [active]);

  // Start playback whenever a new narration is loaded.
  useEffect(() => {
    if (!active) return;
    setPlaying(false);
    setAudioError(false);
    setProgress(0);
    setShowTranscript(false);
    const audio = audioRef.current;
    if (audio) {
      audio.playbackRate = speed;
      audio.currentTime = 0;
      playAudio(audio);
    } else if (!active.audioUrl) {
      speakFallback(active.script, speed);
    }
    // The ref can already point to the next narration when this cleanup runs.
    return () => {
      if (audio) {
        audio.pause();
      } else {
        utteranceRef.current = null;
        browserSpeech?.cancel();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- start only on identity change
  }, [active?.id]);

  // Keep audio playback rate in sync with the speed control.
  useEffect(() => {
    if (audioRef.current) audioRef.current.playbackRate = speed;
  }, [speed]);

  useEffect(() => {
    if (showTranscript) transcriptRef.current?.focus({ preventScroll: true });
  }, [showTranscript]);

  // Speech synthesis fixes the rate when the utterance is created. There is no
  // playback position to keep, so a change during browser-voice preview starts
  // the script again at the new rate.
  const cycleSpeed = () => {
    const nextIdx = (speedIdx + 1) % SPEEDS.length;
    const nextSpeed = SPEEDS[nextIdx]!;
    setSpeedIdx(nextIdx);
    if (active && !active.audioUrl && playing) speakFallback(active.script, nextSpeed);
  };

  if (!active) return null;

  const toggle = () => {
    if (active.audioUrl) {
      const audio = audioRef.current;
      if (!audio) return;
      if (audio.paused) playAudio(audio);
      else audio.pause();
    } else if (browserSpeech) {
      if (playing) {
        browserSpeech.cancel();
        setPlaying(false);
      } else {
        speakFallback(active.script, speed);
      }
    }
  };

  const seekToRatio = (ratio: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
    const next = Math.min(1, Math.max(0, ratio));
    audio.currentTime = next * audio.duration;
    setProgress(next);
  };

  return (
    <div
      id={NARRATION_PLAYER_ID}
      role="region"
      aria-label="讲解播放器"
      className="print-hidden fixed inset-x-0 bottom-0 z-[480] flex justify-center px-3 pb-3"
    >
      <div className="border-border-subtle bg-bg-panel/95 w-full max-w-3xl rounded-xl border shadow-2xl backdrop-blur-md">
        {showTranscript && (
          <section
            id={TRANSCRIPT_ID}
            ref={transcriptRef}
            aria-label="讲解文稿"
            tabIndex={0}
            className="border-border-faint max-h-48 overflow-y-auto overscroll-y-contain border-b px-5 py-4"
          >
            <p className="text-fg-secondary text-sm leading-relaxed whitespace-pre-line">
              {active.script}
            </p>
          </section>
        )}

        <div className="flex items-center gap-3 px-4 py-3">
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? "暂停讲解" : "播放讲解"}
            disabled={!canPlay}
            className="bg-accent-gold/15 text-accent-gold hover:bg-accent-gold/25 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg transition-colors disabled:opacity-50"
          >
            {playing ? "⏸" : "▶"}
          </button>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-fg-muted font-mono text-[10px] tracking-[0.2em] uppercase">
                讲解
              </span>
              <span className="text-fg-primary truncate text-sm font-medium">{active.title}</span>
              {usingBrowserVoice && canPlay && (
                <span className="border-border-faint text-fg-muted rounded border px-1.5 py-0.5 text-[10px]">
                  预览音色
                </span>
              )}
            </div>
            {active.audioUrl ? (
              <input
                type="range"
                min={0}
                max={SEEK_STEPS}
                step={1}
                value={Math.round(progress * SEEK_STEPS)}
                aria-label="讲解进度"
                aria-valuetext={`${Math.round(progress * 100)}%`}
                onChange={(event) => seekToRatio(Number(event.target.value) / SEEK_STEPS)}
                className="narration-seek mt-1.5"
                style={{ "--seek": `${Math.round(progress * 100)}%` } as CSSProperties}
              />
            ) : (
              <div className="text-fg-disabled mt-1 text-[11px]">
                {canPlay
                  ? "浏览器语音朗读（配置 TTS 后自动替换为高质量音频）"
                  : "当前浏览器不支持语音朗读，可查看文稿。"}
              </div>
            )}
            <div
              role="status"
              className={audioError ? "text-fg-secondary mt-1 text-xs" : "sr-only"}
            >
              {audioError ? "音频暂时无法播放，可重试或查看文稿。" : ""}
            </div>
          </div>

          <button
            type="button"
            onClick={cycleSpeed}
            disabled={!canPlay}
            className="text-fg-secondary hover:text-fg-primary font-mono text-xs tabular-nums transition-colors disabled:opacity-50"
            aria-label="调整语速"
          >
            {speed}×
          </button>
          <button
            type="button"
            onClick={() => setShowTranscript((s) => !s)}
            aria-expanded={showTranscript}
            aria-controls={showTranscript ? TRANSCRIPT_ID : undefined}
            className="text-fg-secondary hover:text-fg-primary text-xs transition-colors"
          >
            文稿
          </button>
          <button
            type="button"
            onClick={() => {
              const player = document.getElementById(NARRATION_PLAYER_ID);
              const focusWasInPlayer = player?.contains(document.activeElement);
              close();
              if (focusWasInPlayer) {
                document
                  .getElementById(narrationTriggerId(active.id))
                  ?.focus({ preventScroll: true });
              }
            }}
            aria-label="关闭讲解"
            className="text-fg-muted hover:text-fg-primary text-lg leading-none transition-colors"
          >
            ×
          </button>
        </div>
      </div>

      {active.audioUrl && (
        <audio
          key={active.id}
          hidden
          ref={audioRef}
          src={active.audioUrl}
          onPlay={(event) => syncAudioPlayback(event.currentTarget)}
          onPause={(event) => syncAudioPlayback(event.currentTarget)}
          onError={(event) => reportAudioError(event.currentTarget)}
          onTimeUpdate={(e) => {
            const a = e.currentTarget;
            if (a === audioRef.current && a.duration) setProgress(a.currentTime / a.duration);
          }}
          onEnded={(event) => {
            if (event.currentTarget !== audioRef.current) return;
            setPlaying(false);
            setProgress(1);
          }}
          preload="auto"
        />
      )}
    </div>
  );
}
