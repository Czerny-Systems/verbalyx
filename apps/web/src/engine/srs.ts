/**
 * Spaced repetition — SM-2 with FSRS-style stability/difficulty tracking.
 * Pure functions: every review returns a new card, time is injected.
 */

export interface SrsCard {
  id: string;
  ease: number;          // SM-2 easiness factor, floor 1.3
  intervalDays: number;  // current interval
  repetitions: number;   // consecutive successful recalls
  lapses: number;        // times forgotten after learning
  stability: number;     // FSRS-style: days until recall drops to ~90%
  difficulty: number;    // 1 (easy) .. 10 (hard)
  dueAt: number;         // epoch ms
  lastReviewedAt: number | null;
}

export type Grade = 0 | 1 | 2 | 3 | 4 | 5; // 0 blackout … 5 perfect
export const DAY_MS = 86_400_000;
const MIN_EASE = 1.3;
const MAX_INTERVAL_DAYS = 365;

export function createCard(id: string, now: number = Date.now()): SrsCard {
  return {
    id, ease: 2.5, intervalDays: 0, repetitions: 0, lapses: 0,
    stability: 0.5, difficulty: 5, dueAt: now, lastReviewedAt: null,
  };
}

export function retrievability(card: SrsCard, now: number = Date.now()): number {
  if (card.lastReviewedAt === null || card.stability <= 0) return 0;
  const elapsedDays = Math.max(0, (now - card.lastReviewedAt) / DAY_MS);
  // FSRS power-law forgetting curve.
  return Math.pow(1 + elapsedDays / (9 * card.stability), -1);
}

export function reviewCard(card: SrsCard, grade: Grade, now: number = Date.now()): SrsCard {
  const quality = Math.max(0, Math.min(5, grade));
  // SM-2 easiness update.
  const ease = Math.max(MIN_EASE, card.ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));
  const difficulty = Math.max(1, Math.min(10, card.difficulty + (3 - quality) * 0.6));
  const r = retrievability(card, now);

  if (quality < 3) {
    // Forgotten: relearn soon, stability collapses but keeps a memory trace.
    const lapsed = card.repetitions > 0;
    return {
      ...card, ease, difficulty,
      intervalDays: 0,
      repetitions: 0,
      lapses: card.lapses + (lapsed ? 1 : 0),
      stability: Math.max(0.2, card.stability * 0.35),
      dueAt: now + 10 * 60_000, // back in ten minutes
      lastReviewedAt: now,
    };
  }

  const repetitions = card.repetitions + 1;
  let intervalDays: number;
  if (repetitions === 1) intervalDays = quality >= 5 ? 2 : 1;
  else if (repetitions === 2) intervalDays = quality >= 4 ? 6 : 4;
  else intervalDays = Math.round(card.intervalDays * ease * (quality === 3 ? 0.85 : quality === 5 ? 1.15 : 1));
  intervalDays = Math.max(1, Math.min(MAX_INTERVAL_DAYS, intervalDays));

  // Stability grows most when recall was effortful (low retrievability)
  // yet successful — the desirable-difficulty effect.
  const growth = 1 + (quality - 2) * 0.55 * (1.6 - r) * (11 - difficulty) / 10;
  const stability = Math.min(MAX_INTERVAL_DAYS, Math.max(intervalDays * 0.8, card.stability * growth));

  return {
    ...card, ease, difficulty, repetitions, intervalDays, stability,
    dueAt: now + intervalDays * DAY_MS,
    lastReviewedAt: now,
  };
}

/** Map the four review buttons onto SM-2 grades. */
export const BUTTON_GRADES = { again: 1, hard: 3, good: 4, easy: 5 } as const;
export type ReviewButton = keyof typeof BUTTON_GRADES;

export const isDue = (card: SrsCard, now: number = Date.now()) => card.dueAt <= now;

export function dueQueue(cards: SrsCard[], now: number = Date.now()): SrsCard[] {
  return cards
    .filter((c) => isDue(c, now))
    .sort((a, b) => retrievability(a, now) - retrievability(b, now) || a.dueAt - b.dueAt);
}

export function forecast(cards: SrsCard[], days: number, now: number = Date.now()): number[] {
  const buckets = new Array<number>(days).fill(0);
  for (const card of cards) {
    const offset = Math.floor((card.dueAt - now) / DAY_MS);
    if (offset < 0) buckets[0] += 1;
    else if (offset < days) buckets[offset] += 1;
  }
  return buckets;
}

export function retentionEstimate(cards: SrsCard[], now: number = Date.now()): number {
  const reviewed = cards.filter((c) => c.lastReviewedAt !== null);
  if (reviewed.length === 0) return 0;
  return reviewed.reduce((sum, c) => sum + retrievability(c, now), 0) / reviewed.length;
}

export function masteryLabel(card: SrsCard): 'New' | 'Learning' | 'Familiar' | 'Strong' | 'Mastered' {
  if (card.lastReviewedAt === null) return 'New';
  if (card.intervalDays >= 60) return 'Mastered';
  if (card.intervalDays >= 21) return 'Strong';
  if (card.intervalDays >= 6) return 'Familiar';
  return 'Learning';
}
