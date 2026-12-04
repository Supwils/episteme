"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  PROFILE_KEYS,
  PROFILES,
  QUESTIONS,
  profilesOfAnswers,
  scoreAnswers,
  type ProfileKey,
} from "./philosophy-quiz-data";

function ProfileCard({ profileKey }: { profileKey: ProfileKey }) {
  const profile = PROFILES[profileKey];
  return (
    <div
      data-testid="quiz-top-profile"
      className="border-border-faint bg-bg-elevated mt-4 rounded-lg border p-5"
    >
      <div className="flex items-center gap-3">
        <div className="h-4 w-1 rounded-full" style={{ backgroundColor: profile.color }} />
        <div>
          <h4 className="font-display text-lg font-semibold" style={{ color: profile.color }}>
            {profile.name}
          </h4>
          <p className="font-mono text-[10px] tracking-[0.12em]" style={{ color: profile.color }}>
            {profile.nameEn}
          </p>
        </div>
      </div>
      <p className="text-fg-secondary mt-3 text-sm leading-relaxed">{profile.description}</p>
    </div>
  );
}

function QuizResult({ answers, onRestart }: { answers: number[]; onRestart: () => void }) {
  const answerProfiles = profilesOfAnswers(answers);
  const { counts, top, topCount } = scoreAnswers(answerProfiles);
  const chosen = PROFILE_KEYS.filter((key) => counts[key] > 0).sort(
    (a, b) => counts[b] - counts[a]
  );

  return (
    <div className="mx-auto max-w-2xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="border-border-faint bg-bg-panel rounded-lg border p-6"
      >
        <p className="text-fg-muted mb-2 font-mono text-[10px] tracking-[0.32em] uppercase">
          quiz result
        </p>
        <h3 className="font-display text-fg-primary mb-2 text-2xl font-semibold">你的哲学画像</h3>

        {top.length > 1 && (
          <p data-testid="quiz-tie-note" className="text-fg-secondary text-sm leading-relaxed">
            你的回答没有偏向单一立场：以下 {top.length} 种画像各得 {topCount} 题，并列第一。
          </p>
        )}
        {top.map((key) => (
          <ProfileCard key={key} profileKey={key} />
        ))}

        <div className="mt-4">
          <p className="text-fg-disabled mb-2 font-mono text-[10px] tracking-[0.18em] uppercase">
            你的回答分布
          </p>
          <div className="space-y-1.5">
            {chosen.map((key) => {
              const profile = PROFILES[key];
              return (
                <div
                  key={key}
                  data-testid="quiz-distribution-row"
                  className="flex items-center gap-2"
                >
                  <span
                    className="w-24 text-right font-mono text-[10px]"
                    style={{ color: profile.color }}
                  >
                    {profile.name}
                  </span>
                  <div className="bg-border-faint h-2 flex-1 overflow-hidden rounded-full">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: profile.color }}
                      initial={{ width: 0 }}
                      animate={{ width: `${(counts[key] / QUESTIONS.length) * 100}%` }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                    />
                  </div>
                  <span
                    data-testid="quiz-distribution-count"
                    className="text-fg-muted w-6 font-mono text-[10px]"
                  >
                    {counts[key]}
                  </span>
                </div>
              );
            })}
          </div>
          <p className="text-fg-disabled mt-3 text-[11px] leading-relaxed">
            计分方式：每个选项计入与它最接近的一种画像，十题中得题最多的画像即为结果；题数并列时全部列出。
          </p>
        </div>

        <div className="mt-4">
          <p className="text-fg-disabled mb-2 font-mono text-[10px] tracking-[0.18em] uppercase">
            逐题记录
          </p>
          <ol className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
            {QUESTIONS.map((question, i) => {
              const key = answerProfiles[i];
              if (!key) return null;
              return (
                <li
                  key={question.id}
                  className="flex items-baseline justify-between gap-2 text-[11px]"
                >
                  <span className="text-fg-secondary">
                    {i + 1}. {question.thoughtExperiment}
                  </span>
                  <span className="font-mono text-[10px]" style={{ color: PROFILES[key].color }}>
                    {PROFILES[key].name}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        <button
          type="button"
          onClick={onRestart}
          className="border-accent-gold/30 text-accent-gold hover:bg-accent-gold/10 mt-6 cursor-pointer border px-5 py-2.5 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors"
        >
          重新测试
        </button>
      </motion.div>
    </div>
  );
}

export default function PhilosophyQuiz() {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showExplanation, setShowExplanation] = useState(false);
  const [lastAnswer, setLastAnswer] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const question = QUESTIONS[currentQ]!;

  const handleAnswer = useCallback((optionIdx: number) => {
    setLastAnswer(optionIdx);
    setShowExplanation(true);
    setAnswers((prev) => [...prev, optionIdx]);
  }, []);

  const handleNext = useCallback(() => {
    if (currentQ < QUESTIONS.length - 1) {
      setCurrentQ((p) => p + 1);
      setShowExplanation(false);
      setLastAnswer(null);
    } else {
      setFinished(true);
    }
  }, [currentQ]);

  const handleRestart = useCallback(() => {
    setCurrentQ(0);
    setAnswers([]);
    setShowExplanation(false);
    setLastAnswer(null);
    setFinished(false);
  }, []);

  if (finished) return <QuizResult answers={answers} onRestart={handleRestart} />;

  return (
    <div className="mx-auto max-w-2xl">
      <div className="border-border-faint bg-bg-panel rounded-lg border p-6">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-fg-muted font-mono text-[10px] tracking-[0.22em] uppercase">
            {question.thoughtExperiment}
          </p>
          <span className="text-fg-disabled font-mono text-[10px]">
            {currentQ + 1} / {QUESTIONS.length}
          </span>
        </div>

        <div className="bg-border-faint mb-4 h-0.5 overflow-hidden rounded-full">
          <motion.div
            className="bg-accent-gold h-full rounded-full"
            animate={{ width: `${((currentQ + 1) / QUESTIONS.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        <h3 className="font-display text-fg-primary text-lg leading-relaxed font-semibold">
          {question.question}
        </h3>

        <div className="mt-4 space-y-2">
          {question.options.map((opt, i) => {
            const isSelected = lastAnswer === i;
            const isDisabled = showExplanation;

            return (
              <button
                key={i}
                type="button"
                onClick={() => !isDisabled && handleAnswer(i)}
                disabled={isDisabled}
                className={`block w-full cursor-pointer rounded-lg border p-3 text-left transition-all ${
                  isSelected
                    ? "border-accent-gold/50 bg-accent-gold/10"
                    : isDisabled
                      ? "border-border-faint opacity-50"
                      : "border-border-faint hover:border-fg-disabled/30 hover:bg-bg-elevated"
                }`}
              >
                <span className="text-fg-primary text-sm leading-relaxed">{opt.text}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence>
          {showExplanation && lastAnswer !== null && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="border-accent-gold/20 bg-accent-gold/5 mt-4 rounded-lg border p-4">
                <p className="text-accent-gold font-mono text-[9px] tracking-[0.18em] uppercase">
                  哲学解读
                </p>
                <p className="text-fg-secondary mt-1 text-sm leading-relaxed">
                  {question.options[lastAnswer]!.explanation}
                </p>
              </div>

              <button
                type="button"
                onClick={handleNext}
                className="border-accent-gold/30 text-accent-gold hover:bg-accent-gold/10 mt-3 w-full cursor-pointer border px-4 py-2.5 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors"
              >
                {currentQ < QUESTIONS.length - 1 ? "下一题" : "查看结果"}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
