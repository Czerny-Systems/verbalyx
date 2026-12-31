/**
 * Purpose: Learner profile, goals and pronunciation contracts.
 * Owner: Czerny Systems — Verbalyx (https://www.czernysystems.com)
 * License: Proprietary, all rights reserved. See ../../LICENSE.
 */

import type { CefrLevel, LanguageCode } from "./languages.js";

// ===== Constants =====

export const DAILY_GOAL_MINUTES = [5, 10, 15, 20, 30] as const;
export const PRONUNCIATION_BANDS = ["needs-work", "developing", "clear", "native-like"] as const;

// ===== Types / Interfaces =====

export type DailyGoalMinutes = (typeof DAILY_GOAL_MINUTES)[number];
export type PronunciationBand = (typeof PRONUNCIATION_BANDS)[number];

export interface LearnerProfile {
  readonly id: string;
  readonly displayName: string;
  readonly nativeLanguage: string;
  readonly activeLanguage: LanguageCode;
  readonly dailyGoalMinutes: DailyGoalMinutes;
  readonly totalXp: number;
  readonly createdAt: string;
}

export interface LanguageEnrollment {
  readonly learnerId: string;
  readonly language: LanguageCode;
  readonly placedCefr: CefrLevel;
  readonly currentCefr: CefrLevel;
  readonly xp: number;
  readonly startedAt: string;
}

export interface PronunciationAttempt {
  readonly id: string;
  readonly learnerId: string;
  readonly exerciseId: string;
  readonly language: LanguageCode;
  readonly targetPhrase: string;
  readonly transcript: string;
  /** 0-100 similarity score from the speech pipeline. */
  readonly scorePercent: number;
  readonly band: PronunciationBand;
  readonly attemptedAt: string;
}

/** Map a 0-100 pronunciation score to its learner-facing band. */
export function pronunciationBand(scorePercent: number): PronunciationBand {
  if (scorePercent >= 90) return "native-like";
  if (scorePercent >= 75) return "clear";
  if (scorePercent >= 50) return "developing";
  return "needs-work";
}
