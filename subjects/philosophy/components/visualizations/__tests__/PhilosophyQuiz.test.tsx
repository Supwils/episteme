// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("framer-motion", () => import("../../experiments/__tests__/motion-stub"));

import PhilosophyQuiz from "../PhilosophyQuiz";
import {
  PROFILE_KEYS,
  PROFILES,
  QUESTIONS,
  profilesOfAnswers,
  scoreAnswers,
  type ProfileKey,
} from "../philosophy-quiz-data";

afterEach(cleanup);

const OPTIONS_PER_QUESTION = 4;

/** Answers the whole quiz through the UI; `picks[i]` is the option index for question i. */
function playQuiz(picks: readonly number[]) {
  render(<PhilosophyQuiz />);
  for (const pick of picks) {
    const option = screen.getAllByRole("button")[pick];
    if (!option) throw new Error(`option ${pick} missing`);
    fireEvent.click(option);
    fireEvent.click(screen.getByRole("button", { name: /下一题|查看结果/ }));
  }
}

const shownProfiles = () =>
  Array.from(document.querySelectorAll("h4"), (heading) => heading.textContent);

function distributionCounts(): number[] {
  const rows = screen.getByText("你的回答分布").nextElementSibling?.children ?? [];
  return Array.from(rows, (row) => Number(row.lastElementChild?.textContent));
}

/** Picks `target` wherever it is offered and otherwise the profile chosen least so far. */
function answersFavouring(target: ProfileKey): number[] {
  const tally = new Map<ProfileKey, number>();
  return QUESTIONS.map((question) => {
    const offered = question.options.findIndex((option) => option.profile === target);
    let pick = offered;
    if (pick === -1) {
      const least = Math.min(...question.options.map((option) => tally.get(option.profile) ?? 0));
      pick = question.options.findIndex((option) => (tally.get(option.profile) ?? 0) === least);
    }
    const profile = question.options[pick]!.profile;
    tally.set(profile, (tally.get(profile) ?? 0) + 1);
    return pick;
  });
}

// Question 1 says utilitarian; three later answers say existentialist.
const EXISTENTIALIST_AFTER_UTILITARIAN_START = [0, 3, 1, 0, 2, 1, 1, 0, 2, 3];

describe("PhilosophyQuiz result", () => {
  it("follows all ten answers rather than the answer to question 1", () => {
    playQuiz(EXISTENTIALIST_AFTER_UTILITARIAN_START);
    expect(shownProfiles()).toEqual(["存在主义者"]);
  });

  it("counts every answer in the distribution", () => {
    playQuiz(EXISTENTIALIST_AFTER_UTILITARIAN_START);
    const counts = distributionCounts();
    expect(counts.reduce((sum, count) => sum + count, 0)).toBe(QUESTIONS.length);
    expect(Math.max(...counts)).toBe(3);
  });

  it.each(PROFILE_KEYS)("can end on %s alone", (profile) => {
    playQuiz(answersFavouring(profile));
    expect(shownProfiles()).toEqual([PROFILES[profile].name]);
  });

  it("lists every tied profile and says that they tie", () => {
    const tied = [...EXISTENTIALIST_AFTER_UTILITARIAN_START];
    tied[8] = 1;
    playQuiz(tied);
    expect(shownProfiles()).toEqual(["存在主义者", "亚里士多德主义者"]);
    expect(screen.getByTestId("quiz-tie-note").textContent).toContain("2 种画像各得 2 题");
  });
});

describe("philosophy quiz scoring", () => {
  it("offers every profile in four or five questions", () => {
    for (const profile of PROFILE_KEYS) {
      const questions = QUESTIONS.filter((question) =>
        question.options.some((option) => option.profile === profile)
      ).length;
      const options = QUESTIONS.flatMap((question) => question.options).filter(
        (option) => option.profile === profile
      ).length;
      expect([profile, questions >= 4 && questions <= 5]).toEqual([profile, true]);
      expect([profile, options >= 4 && options <= 5]).toEqual([profile, true]);
    }
  });

  it("is not a function of question 1 over all 4^10 answer sets", () => {
    const total = OPTIONS_PER_QUESTION ** QUESTIONS.length;
    const soleWinners = new Set<ProfileKey>();
    const resultsByFirstAnswer = Array.from(
      { length: OPTIONS_PER_QUESTION },
      () => new Set<string>()
    );
    let resultsWithoutFirstProfile = 0;

    const picks = new Array<number>(QUESTIONS.length).fill(0);
    for (let code = 0; code < total; code += 1) {
      let rest = code;
      for (let q = 0; q < picks.length; q += 1) {
        picks[q] = rest % OPTIONS_PER_QUESTION;
        rest = Math.floor(rest / OPTIONS_PER_QUESTION);
      }
      const profiles = profilesOfAnswers(picks);
      const { top } = scoreAnswers(profiles);
      if (top.length === 1) soleWinners.add(top[0]!);
      resultsByFirstAnswer[picks[0]!]!.add(top.join("+"));
      if (!top.includes(profiles[0]!)) resultsWithoutFirstProfile += 1;
    }

    expect([...soleWinners].sort()).toEqual([...PROFILE_KEYS].sort());
    for (const results of resultsByFirstAnswer) expect(results.size).toBeGreaterThan(1);
    expect(resultsWithoutFirstProfile).toBeGreaterThan(total / 4);
  });
});
