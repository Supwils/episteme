/** Schematic seat and veto counts. Not a poll and not a chamber forecast. */

export const SEAT_RANGE = { min: 50, max: 300, step: 10 } as const;
export const VETO_RANGE = { min: 1, max: 5, step: 1 } as const;

export type SeatThreshold = {
  seats: number;
  yes: number;
  simpleLine: number;
  twoThirdsLine: number;
  simplePasses: boolean;
  twoThirdsPasses: boolean;
};

export type VetoGate = {
  players: number;
  agreed: number;
  passes: boolean;
};

type Ballot = { seats: number; present: number; abstained: number; yes: number };

function clampInt(value: number, min: number, max: number, fallback: number): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, Math.round(value)));
}

function clampSeats(value: number): number {
  const bounded = clampInt(value, SEAT_RANGE.min, SEAT_RANGE.max, 100);
  const stepped = Math.round(bounded / SEAT_RANGE.step) * SEAT_RANGE.step;
  return Math.min(SEAT_RANGE.max, Math.max(SEAT_RANGE.min, stepped));
}

function thresholds(denominator: number, yes: number) {
  const simpleLine = Math.floor(denominator / 2) + 1;
  const twoThirdsLine = Math.ceil((2 * denominator) / 3);
  return {
    simpleLine,
    twoThirdsLine,
    simplePasses: yes >= simpleLine,
    twoThirdsPasses: yes >= twoThirdsLine,
  };
}

export function seatThreshold(seats: number, yes: number): SeatThreshold {
  const n = clampSeats(seats);
  const y = clampInt(yes, 0, n, 0);
  return { seats: n, yes: y, ...thresholds(n, y) };
}

export function compareBallot(ballot: Ballot) {
  const seats = clampSeats(ballot.seats);
  const present = clampInt(ballot.present, 0, seats, 0);
  const abstained = clampInt(ballot.abstained, 0, present, 0);
  const voted = present - abstained;
  const yes = clampInt(ballot.yes, 0, voted, 0);
  const quorum = thresholds(seats, present).simpleLine;
  const bases = [
    { id: "seats", label: "全体席位", count: seats },
    { id: "present", label: "出席人数", count: present },
    { id: "voted", label: "实投票数", count: voted },
  ] as const;

  return {
    seats,
    present,
    abstained,
    yes,
    quorum,
    no: voted - yes,
    absent: seats - present,
    hasQuorum: present >= quorum,
    bases: bases.map((base) => ({
      ...base,
      lines: base.count === 0 ? null : thresholds(base.count, yes),
    })),
  };
}

/** A bill passes only when every veto player agrees. Agreement is a count, not a probability. */
export function vetoGate(players: number, agreed: number): VetoGate {
  const k = clampInt(players, VETO_RANGE.min, VETO_RANGE.max, VETO_RANGE.min);
  const a = clampInt(agreed, 0, k, 0);
  return { players: k, agreed: a, passes: a === k };
}
