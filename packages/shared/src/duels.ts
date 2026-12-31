/**
 * Purpose: Duel, league, streak and achievement contracts.
 * Owner: Czerny Systems — Verbalyx (https://www.czernysystems.com)
 * License: Proprietary, all rights reserved. See ../../LICENSE.
 */

import type { CefrLevel, LanguageCode } from "./languages.js";

// ===== Constants =====

export const DUEL_MODES = ["vocabulary-sprint", "listening-clash", "translation-race", "pronunciation-duel"] as const;
export const DUEL_STATES = ["invited", "active", "awaiting-opponent", "completed", "expired", "declined"] as const;
export const LEAGUE_TIERS = ["bronze", "silver", "gold", "sapphire", "emerald", "champagne"] as const;

export const DUEL_DEFAULTS = {
  roundsPerDuel: 10,
  secondsPerRound: 20,
  /** Points for a correct answer before the speed bonus. */
  basePoints: 100,
  /** Maximum additional points for answering instantly. */
  maxSpeedBonus: 50,
  /** Hours an invitation stays open. */
  inviteExpiryHours: 48,
} as const;

export const LEAGUE_DEFAULTS = {
  /** Learners per weekly league cohort. */
  cohortSize: 30,
  /** Top finishers promoted each week. */
  promoteCount: 7,
  /** Bottom finishers relegated each week (never below bronze). */
  relegateCount: 5,
} as const;

// ===== Types / Interfaces =====

export type DuelMode = (typeof DUEL_MODES)[number];
export type DuelState = (typeof DUEL_STATES)[number];
export type LeagueTier = (typeof LEAGUE_TIERS)[number];

export interface DuelRound {
  readonly index: number;
  readonly exerciseId: string;
  readonly challengerCorrect?: boolean;
  readonly opponentCorrect?: boolean;
  readonly challengerMs?: number;
  readonly opponentMs?: number;
}

export interface Duel {
  readonly id: string;
  readonly mode: DuelMode;
  readonly language: LanguageCode;
  readonly cefr: CefrLevel;
  readonly state: DuelState;
  readonly challengerId: string;
  readonly opponentId: string;
  readonly rounds: readonly DuelRound[];
  readonly challengerScore: number;
  readonly opponentScore: number;
  readonly winnerId?: string;
  readonly createdAt: string;
  readonly expiresAt: string;
}

export interface LeagueStanding {
  readonly learnerId: string;
  readonly tier: LeagueTier;
  readonly weeklyXp: number;
  readonly rank: number;
  readonly cohortId: string;
  readonly weekStartsOn: string;
}

export interface Streak {
  readonly learnerId: string;
  readonly currentDays: number;
  readonly longestDays: number;
  readonly lastActiveDate: string;
  readonly freezesAvailable: number;
}

export interface Achievement {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly xpReward: number;
  readonly earnedAt?: string;
}

// ===== Core Logic =====

/**
 * Points for one duel answer: base points plus a linear speed bonus that
 * decays to zero at the round time limit. Wrong answers score zero.
 */
export function duelRoundPoints(correct: boolean, answerMs: number): number {
  if (!correct) return 0;
  const limitMs = DUEL_DEFAULTS.secondsPerRound * 1000;
  const fractionLeft = Math.max(0, Math.min(1, 1 - answerMs / limitMs));
  return DUEL_DEFAULTS.basePoints + Math.round(DUEL_DEFAULTS.maxSpeedBonus * fractionLeft);
}

/** Winner of a completed duel, or undefined for a draw. */
export function duelWinner(duel: Duel): string | undefined {
  if (duel.challengerScore === duel.opponentScore) return undefined;
  return duel.challengerScore > duel.opponentScore ? duel.challengerId : duel.opponentId;
}

/** Tier above the given tier, capped at the top tier. */
export function promotedTier(tier: LeagueTier): LeagueTier {
  const index = LEAGUE_TIERS.indexOf(tier);
  return LEAGUE_TIERS[Math.min(LEAGUE_TIERS.length - 1, index + 1)] ?? tier;
}

/** Tier below the given tier, floored at bronze. */
export function relegatedTier(tier: LeagueTier): LeagueTier {
  const index = LEAGUE_TIERS.indexOf(tier);
  return LEAGUE_TIERS[Math.max(0, index - 1)] ?? tier;
}
