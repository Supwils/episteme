import { calendarDateString, calendarDay, calendarSeed } from "./calendar-day";
export { formatDisplayDate, getWeekday } from "./daily-date";
import { HISTORY_TODAY } from "./daily-history";
import { PHYSICS_TODAY } from "./daily-physics";
import { PHILOSOPHY_TODAY } from "./philosophy-today";
import { ECONOMICS_TODAY } from "./daily-economics";
import { PSYCHOLOGY_TODAY } from "./daily-psychology";
import { SOCIOLOGY_FACTS } from "./daily-sociology";
import { ON_THIS_DAY } from "./on-this-day";
import { articleYearKey, dailyEventKey } from "./daily-display";
import { getSpotlightCoincidence, SPOTLIGHT_COINCIDENCE_SALT } from "./curiosities";
import {
  DAILY_QUESTIONS,
  MONTHLY_FACTS,
  MATH_FACTS,
  LIFE_SCIENCE_FACTS,
  COSMOLOGY_FACTS,
  COMPUTER_SCIENCE_FACTS,
  POLITICAL_SCIENCE_FACTS,
  EARTH_SCIENCE_FACTS,
  MEDICINE_FACTS,
  CHEMISTRY_FACTS,
  LINGUISTICS_FACTS,
  LAW_FACTS,
  ARTS_FACTS,
  LITERATURE_FACTS,
  RELIGION_FACTS,
  ENGINEERING_FACTS,
  EDUCATION_FACTS,
  ANTHROPOLOGY_FACTS,
} from "./daily-facts";

export interface DailySelected {
  date: string;
  seed: number;
  physics: DailySelectedEvent;
  history: DailySelectedEvent;
  philosophy: DailySelectedEvent;
  economics: DailySelectedEvent;
  psychology: DailySelectedEvent;
  mathematics: DailySelectedFact;
  lifeScience: DailySelectedFact;
  cosmology: DailySelectedFact;
  computerScience: DailySelectedFact;
  politicalScience: DailySelectedFact;
  earthScience: DailySelectedFact;
  medicine: DailySelectedFact;
  chemistry: DailySelectedFact;
  sociology: DailySelectedFact;
  linguistics: DailySelectedFact;
  law: DailySelectedFact;
  arts: DailySelectedFact;
  literature: DailySelectedFact;
  religion: DailySelectedFact;
  engineering: DailySelectedFact;
  education: DailySelectedFact;
  anthropology: DailySelectedFact;
  curiosity: { title: string; detail: string; url?: string };
  question: string;
  fact: string;
  onThisDay: OnThisDayMatch[];
}

export interface DailySelectedEvent {
  title: string;
  description: string;
  year?: number;
  url: string;
}

export interface DailySelectedFact {
  title: string;
  description: string;
  url: string;
}

export interface OnThisDayMatch {
  month: number;
  day: number;
  year: number;
  title: string;
  description: string;
  domain: string;
  domainColor: string;
  url: string;
}

export function seededSelect<T>(items: readonly T[], seed: number): T {
  if (items.length === 0) {
    throw new Error("seededSelect: empty pool");
  }
  const index = Math.abs(seed) % items.length;
  const picked = items[index];
  if (picked === undefined) {
    throw new Error("seededSelect: empty pool");
  }
  return picked;
}

function simpleHash(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return Math.abs(hash);
}

/**
 * Pick one "on this day" event: prefer events matching today's date, else fall
 * back to the full list, then project to the display shape. Seeded so a given
 * (date, seedOffset) always yields the same pick.
 */
function pickDailyEvent<T extends DailySelectedEvent>(
  todayMatches: readonly T[],
  fullList: readonly T[],
  seed: number,
  taken: readonly DailySelectedEvent[] = []
): DailySelectedEvent {
  // Some dated events are filed in two pools (Neptune, 1846 is both "history"
  // and "physics"); a later pool must not repeat what an earlier one picked.
  const takenKeys = new Set(taken.map(dailyEventKey));
  // Match the edition's other duplicate rule before picking, so a second
  // title for the same reading doesn't cost the reader a subject slot.
  const takenArticles = new Set(taken.map(articleYearKey));
  takenArticles.delete(null);
  const notTaken = (events: readonly T[]) =>
    events.filter(
      (event) =>
        !takenKeys.has(dailyEventKey(event)) &&
        (!takenArticles.size || !takenArticles.has(articleYearKey(event)))
    );
  const today = notTaken(todayMatches);
  const pool = today.length > 0 ? today : notTaken(fullList);
  const { title, description, year, url } = seededSelect(pool.length > 0 ? pool : fullList, seed);
  return { title, description, year, url };
}

export function getDailySelected(date?: Date, seedOffset = 0): DailySelected {
  const now = date ?? new Date();
  const seed = calendarSeed(now) + seedOffset * 7919;
  const dateStr = calendarDateString(now);
  const { month, day } = calendarDay(now);

  const historyEvents = HISTORY_TODAY.filter((e) => e.month === month && e.day === day);
  const physicsEvents = PHYSICS_TODAY.filter((e) => e.month === month && e.day === day);
  const philosophyEvents = PHILOSOPHY_TODAY.filter((e) => e.month === month && e.day === day);
  const economicsEvents = ECONOMICS_TODAY.filter((e) => e.month === month && e.day === day);
  const psychologyEvents = PSYCHOLOGY_TODAY.filter((e) => e.month === month && e.day === day);
  const onThisDayEvents = ON_THIS_DAY.filter((e) => e.month === month && e.day === day);

  const physics = pickDailyEvent(physicsEvents, PHYSICS_TODAY, seed);
  const history = pickDailyEvent(historyEvents, HISTORY_TODAY, seed + 1, [physics]);
  const philosophy = pickDailyEvent(philosophyEvents, PHILOSOPHY_TODAY, seed + 2, [
    physics,
    history,
  ]);
  const economics = pickDailyEvent(economicsEvents, ECONOMICS_TODAY, seed + 8, [
    physics,
    history,
    philosophy,
  ]);
  const psychology = pickDailyEvent(psychologyEvents, PSYCHOLOGY_TODAY, seed + 9, [
    physics,
    history,
    philosophy,
    economics,
  ]);

  const mathematics = seededSelect(MATH_FACTS, seed + 3);
  const lifeScience = seededSelect(LIFE_SCIENCE_FACTS, seed + 4);
  const cosmology = seededSelect(COSMOLOGY_FACTS, seed + 5);
  const computerScience = seededSelect(COMPUTER_SCIENCE_FACTS, seed + 12);
  const politicalScience = seededSelect(POLITICAL_SCIENCE_FACTS, seed + 13);
  const earthScience = seededSelect(EARTH_SCIENCE_FACTS, seed + 14);
  const medicine = seededSelect(MEDICINE_FACTS, seed + 15);
  const chemistry = seededSelect(CHEMISTRY_FACTS, seed + 16);
  const sociology = seededSelect(SOCIOLOGY_FACTS, seed + 17);
  const linguistics = seededSelect(LINGUISTICS_FACTS, seed + 18);
  const law = seededSelect(LAW_FACTS, seed + 19);
  const arts = seededSelect(ARTS_FACTS, seed + 20);
  const literature = seededSelect(LITERATURE_FACTS, seed + 22);
  const religion = seededSelect(RELIGION_FACTS, seed + 23);
  const engineering = seededSelect(ENGINEERING_FACTS, seed + 21);
  const education = seededSelect(EDUCATION_FACTS, seed + 24);
  const anthropology = seededSelect(ANTHROPOLOGY_FACTS, seed + 25);

  const curiosityItem = getSpotlightCoincidence(seed + SPOTLIGHT_COINCIDENCE_SALT);
  const curiosity = {
    title: curiosityItem.title,
    detail: curiosityItem.detail,
    url: curiosityItem.url,
  };

  const question = seededSelect(DAILY_QUESTIONS, seed + 6);

  const monthKey = String(month).padStart(2, "0");
  const facts = MONTHLY_FACTS[monthKey] ?? ["每一天都值得探索"];
  const fact = seededSelect(facts, seed + 7);

  const onThisDay: OnThisDayMatch[] = onThisDayEvents.map((e) => ({
    month: e.month,
    day: e.day,
    year: e.year,
    title: e.title,
    description: e.description,
    domain: e.domain,
    domainColor: e.domainColor,
    url: e.url,
  }));

  return {
    date: dateStr,
    seed,
    physics,
    history,
    philosophy,
    economics,
    psychology,
    mathematics,
    lifeScience,
    cosmology,
    computerScience,
    politicalScience,
    earthScience,
    medicine,
    chemistry,
    sociology,
    linguistics,
    law,
    arts,
    literature,
    religion,
    engineering,
    education,
    anthropology,
    curiosity,
    question,
    fact,
    onThisDay,
  };
}

export { simpleHash };
