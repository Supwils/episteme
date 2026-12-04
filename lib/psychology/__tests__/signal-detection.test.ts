import { describe, expect, it } from "vitest";
import { psychologyLabInvite } from "../article-lab-invites";
import {
  areaUnderRoc,
  balancedAccuracy,
  detectionRoc,
  detectionRates,
  expectedOutcomes,
  inverseNormal,
  normalCdf,
  recoveredCriterion,
  recoveredSeparation,
} from "../signal-detection";

describe("equal-variance signal detection", () => {
  it("matches the standard normal at a few known points", () => {
    expect(normalCdf(0)).toBeCloseTo(0.5, 4);
    expect(normalCdf(1)).toBeCloseTo(0.8413, 3);
    expect(normalCdf(-1)).toBeCloseTo(0.1587, 3);
    expect(inverseNormal(0.5)).toBeCloseTo(0, 4);
    expect(inverseNormal(normalCdf(1.2))).toBeCloseTo(1.2, 2);
  });

  it("keeps recovered sensitivity fixed while the criterion moves both rates", () => {
    const liberal = detectionRates(1, -1);
    const neutral = detectionRates(1, 0);
    const conservative = detectionRates(1, 1);

    expect(liberal.hit).toBeGreaterThan(neutral.hit);
    expect(neutral.hit).toBeGreaterThan(conservative.hit);
    expect(liberal.falseAlarm).toBeGreaterThan(neutral.falseAlarm);
    expect(neutral.falseAlarm).toBeGreaterThan(conservative.falseAlarm);

    for (const rates of [liberal, neutral, conservative]) {
      expect(recoveredSeparation(rates.hit, rates.falseAlarm)).toBeCloseTo(1, 2);
      expect(recoveredCriterion(rates.hit, rates.falseAlarm)).toBeCloseTo(rates.criterion, 2);
      expect(rates.hit + rates.miss).toBeCloseTo(1, 6);
      expect(rates.falseAlarm + rates.correctRejection).toBeCloseTo(1, 6);
    }

    expect(balancedAccuracy(liberal.hit, liberal.falseAlarm)).not.toBeCloseTo(
      balancedAccuracy(neutral.hit, neutral.falseAlarm),
      2
    );
  });

  it("raises sensitivity without requiring the criterion to move", () => {
    const weak = detectionRates(0.5, 0);
    const strong = detectionRates(2, 0);
    expect(recoveredSeparation(strong.hit, strong.falseAlarm)).toBeCloseTo(2, 2);
    expect(recoveredSeparation(strong.hit, strong.falseAlarm)).toBeGreaterThan(
      recoveredSeparation(weak.hit, weak.falseAlarm)
    );
    expect(strong.hit).toBeGreaterThan(weak.hit);
    expect(strong.falseAlarm).toBeLessThan(weak.falseAlarm);
  });

  it("keeps the current point on the ROC and matches the area from numerical integration", () => {
    for (const distance of [0, 1, 3]) {
      const roc = detectionRoc(distance);
      expect(roc[0]).toEqual({ hit: 0, falseAlarm: 0 });
      expect(roc.at(-1)).toEqual({ hit: 1, falseAlarm: 1 });
      let integral = 0;
      for (let i = 1; i < roc.length; i++) {
        const left = roc[i - 1]!;
        const right = roc[i]!;
        expect(right.falseAlarm).toBeGreaterThanOrEqual(left.falseAlarm);
        expect(right.hit).toBeGreaterThanOrEqual(left.hit);
        integral += ((right.hit + left.hit) / 2) * (right.falseAlarm - left.falseAlarm);
      }
      expect(integral).toBeCloseTo(areaUnderRoc(distance), 3);
      const neutral = detectionRates(distance, 0);
      expect(roc).toContainEqual(
        neutral.hit === neutral.falseAlarm
          ? { hit: 0.5, falseAlarm: 0.5 }
          : { hit: neutral.hit, falseAlarm: neutral.falseAlarm }
      );
    }
  });

  it("separates the conditional hit rate from the probability a positive report is correct", () => {
    const rates = detectionRates(1, 0);
    const balanced = expectedOutcomes(rates, 0.5);
    const rare = expectedOutcomes(rates, 0.01);
    expect(balanced.signalGivenYes).toBeCloseTo(0.691462, 5);
    expect(rare.signalGivenYes).toBeCloseTo(0.02214, 4);
    expect(rare.hit + rare.miss + rare.falseAlarm + rare.correctRejection).toBeCloseTo(1, 12);
    expect(expectedOutcomes(rates, 0).signalGivenYes).toBe(0);
    expect(expectedOutcomes(rates, 1).signalGivenYes).toBe(1);
  });
});

describe("psychology lab invite", () => {
  it("points the two signal-detection articles at the schematic", () => {
    expect(psychologyLabInvite("methods", "psychophysics-and-signal-detection")?.href).toBe(
      "/psychology/signal-detection-lab"
    );
    expect(psychologyLabInvite("phenomena", "perception-physiology")?.href).toBe(
      "/psychology/signal-detection-lab"
    );
    expect(psychologyLabInvite("experiments", "miller-1956")).toBeNull();
  });
});
