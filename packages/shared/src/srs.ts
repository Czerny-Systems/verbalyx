/**
 * Purpose: Spaced-repetition scheduling contracts and pure interval logic.
 * Owner: Czerny Systems — Verbalyx (https://www.czernysystems.com)
 * License: Proprietary, all rights reserved. See ../../LICENSE.
 */

// ===== Constants =====

/** Learner-facing recall grades, mapped to SM-2 quality values. */
export const REVIEW_GRADES = ["again", "hard", "good", "easy"] as const;

export const SRS_DEFAULTS = {
  /** Starting ease factor for a new card. */
  initialEase: 2.5,
  /** Ease never drops below this floor. */
  minimumEase: 1.3,
  /** Ease never rises above this ceiling. */
  maximumEase: 2.8,
  /** First successful interval, in days. */
  firstIntervalDays: 1,
  /** Second successful interval, in days. */
  secondIntervalDays: 6,
  /** Interval cap so mature cards still resurface within a year. */
  maximumIntervalDays: 365,
  /** A lapse sends the card back to relearning for this many minutes. */
  relearnMinutes: 10,
} as const;

// ===== Types / Interfaces =====

export type ReviewGrade = (typeof REVIEW_GRADES)[number];
export type CardState = "new" | "learning" | "review" | "relearning" | "suspended";

export interface ReviewCard {
  readonly id: string;
  readonly learnerId: string;
  readonly vocabularyId: string;
  readonly state: CardState;
  readonly ease: number;
  readonly intervalDays: number;
  readonly repetitions: number;
  readonly lapses: number;
  readonly dueAt: string;
  readonly lastReviewedAt?: string;
}

export interface ReviewResult {
  readonly cardId: string;
  readonly grade: ReviewGrade;
  readonly reviewedAt: string;
  /** Milliseconds the learner took to answer, for difficulty signals. */
  readonly responseMs: number;
}

// ===== Core Logic =====

const GRADE_QUALITY: Readonly<Record<ReviewGrade, number>> = {
  again: 1,
  hard: 3,
  good: 4,
  easy: 5,
};

/** SM-2 quality value (0-5 scale subset) for a learner-facing grade. */
export function gradeQuality(grade: ReviewGrade): number {
  return GRADE_QUALITY[grade];
}

/** Clamp an ease factor into the supported band. */
export function clampEase(ease: number): number {
  return Math.min(SRS_DEFAULTS.maximumEase, Math.max(SRS_DEFAULTS.minimumEase, ease));
}

/**
 * Next ease after a review, using the classic SM-2 adjustment:
 * EF' = EF + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02)), then clamped.
 */
export function nextEase(ease: number, grade: ReviewGrade): number {
  const q = gradeQuality(grade);
  const adjusted = ease + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  return clampEase(adjusted);
}

/**
 * Next interval in whole days. A lapse ("again") returns 0, meaning the
 * card re-enters relearning the same day. Otherwise: 1 day, then 6 days,
 * then previous interval multiplied by the updated ease, capped.
 */
export function nextIntervalDays(
  previousIntervalDays: number,
  repetitions: number,
  ease: number,
  grade: ReviewGrade,
): number {
  if (grade === "again") return 0;
  if (repetitions <= 0) return SRS_DEFAULTS.firstIntervalDays;
  if (repetitions === 1) return SRS_DEFAULTS.secondIntervalDays;
  const grown = Math.round(previousIntervalDays * nextEase(ease, grade));
  return Math.min(SRS_DEFAULTS.maximumIntervalDays, Math.max(1, grown));
}

/** True when a card is due at or before the given instant. */
export function isDue(card: ReviewCard, at: Date): boolean {
  return card.state !== "suspended" && new Date(card.dueAt).getTime() <= at.getTime();
}
