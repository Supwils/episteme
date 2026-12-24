"use client";

import { useState, useCallback, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { DialogueTurn } from "@/subjects/philosophy/lib/dialogue-turns";

type InteractiveDialogueProps = {
  participants: { name: string; color: string }[];
  turns: DialogueTurn[];
  question?: string;
};

function SpeakerAvatar({ name, color }: { name: string; color: string }) {
  const initial = name.charAt(0);
  return (
    <div
      className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border font-mono text-sm font-semibold"
      style={{ borderColor: `${color}60`, color, backgroundColor: `${color}12` }}
      aria-hidden
    >
      {initial}
    </div>
  );
}

export default function InteractiveDialogue({
  participants,
  turns,
  question,
}: InteractiveDialogueProps) {
  const [prefersReduced, setPrefersReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const stepVariants = useMemo(
    () => ({
      hidden: { opacity: 0, y: prefersReduced ? 0 : 16 },
      visible: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: prefersReduced ? 0 : -8 },
    }),
    [prefersReduced]
  );

  const transition = useMemo(
    () =>
      prefersReduced ? { duration: 0 } : { duration: 0.4, ease: [0.22, 0.61, 0.36, 1] as const },
    [prefersReduced]
  );

  const [revealed, setRevealed] = useState(0);
  const isComplete = revealed >= turns.length;

  const participantColorMap = new Map(participants.map((p) => [p.name, p.color]));

  const handleNext = useCallback(() => {
    setRevealed((prev) => Math.min(prev + 1, turns.length));
  }, [turns.length]);

  const handleReset = useCallback(() => {
    setRevealed(0);
  }, []);

  const handleRevealAll = useCallback(() => {
    setRevealed(turns.length);
  }, [turns.length]);

  const visibleTurns = turns.slice(0, revealed);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="border-border-faint bg-bg-panel border p-6 sm:p-8">
        {question && (
          <div className="border-accent-gold mb-8 border-l-2 pl-5">
            <p className="text-fg-muted text-sm">要回答的问题</p>
            <p className="font-display text-fg-primary mt-2 text-xl leading-relaxed font-medium">
              {question}
            </p>
          </div>
        )}

        <div className="mb-6 flex flex-wrap gap-3">
          {participants.map((p) => (
            <div key={p.name} className="flex items-center gap-2">
              <SpeakerAvatar name={p.name} color={p.color} />
              <span className="text-fg-secondary text-xs">{p.name}</span>
            </div>
          ))}
        </div>

        <div className="relative min-h-[200px]">
          <div className="bg-border-faint absolute top-0 left-[18px] h-full w-px" aria-hidden />

          <AnimatePresence initial={false}>
            {visibleTurns.map((turn, i) => {
              const color = turn.speaker ? participantColorMap.get(turn.speaker) : undefined;
              const startsSection = turn.section !== visibleTurns[i - 1]?.section;
              return (
                <motion.div
                  key={i}
                  variants={stepVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  transition={transition}
                  className="relative mb-6 pl-12"
                >
                  {startsSection && (
                    <h2 className="font-display text-fg-primary mb-3 text-lg font-semibold">
                      {turn.section}
                    </h2>
                  )}
                  {turn.speaker && color ? (
                    <div className="border-border-faint bg-bg-elevated border p-4">
                      <div className="mb-2 -ml-[3.75rem] flex items-center gap-6">
                        <SpeakerAvatar name={turn.speaker} color={color} />
                        <span className="text-fg-primary text-sm font-semibold">
                          {turn.speaker}
                        </span>
                      </div>
                      <p className="text-fg-secondary text-base leading-[1.85] whitespace-pre-line">
                        {turn.text}
                      </p>
                    </div>
                  ) : (
                    <p className="text-fg-muted text-sm leading-[1.85] whitespace-pre-line">
                      {turn.text}
                    </p>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        <AnimatePresence mode="wait">
          {!isComplete ? (
            <motion.div
              key="controls"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={transition}
              className="mt-4 flex items-center gap-3"
            >
              <button
                onClick={handleNext}
                className="touch-target border-accent-gold bg-accent-gold/10 text-accent-gold hover:bg-accent-gold/20 cursor-pointer border px-6 py-3 text-sm transition-colors"
              >
                下一步
              </button>
              {revealed > 0 && (
                <button
                  onClick={handleRevealAll}
                  className="touch-target border-border-faint bg-bg-elevated text-fg-muted hover:border-fg-disabled hover:text-fg-secondary cursor-pointer border px-4 py-3 text-xs transition-colors"
                >
                  全部展开
                </button>
              )}
              <span className="text-fg-disabled ml-auto text-xs">
                {revealed}/{turns.length}
              </span>
            </motion.div>
          ) : (
            <motion.div
              key="summary"
              initial={{ opacity: 0, y: prefersReduced ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={transition}
              className="border-border-faint bg-bg-elevated mt-8 border p-6"
            >
              <p className="text-fg-secondary text-sm">对话到这里结束。</p>
              <button
                onClick={handleReset}
                className="touch-target border-border-faint bg-bg-panel text-fg-muted hover:border-fg-disabled hover:text-fg-secondary mt-4 cursor-pointer border px-4 py-2 text-xs transition-colors"
              >
                重新阅读
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
