/** Answer scoring, XP, streaks, levels and league maths. Pure functions. */

export function normalizeAnswer(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '') // strip diacritics for forgiving comparison
    .replace(/[¿¡?!.,;:«»"'“”‘’()\-–—]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function levenshtein(a: string, b: string): number {
  const m = a.length; const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i += 1) {
    const cur = [i];
    for (let j = 1; j <= n; j += 1) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}

/** 0..1 similarity between a typed/spoken answer and the expected answer. */
export function similarity(given: string, expected: string): number {
  const a = normalizeAnswer(given); const b = normalizeAnswer(expected);
  if (!a || !b) return 0;
  if (a === b) return 1;
  const editScore = 1 - levenshtein(a, b) / Math.max(a.length, b.length);
  const aWords = new Set(a.split(' ')); const bWords = b.split(' ');
  const wordScore = bWords.filter((w) => aWords.has(w)).length / bWords.length;
  return Math.max(0, Math.min(1, Math.max(editScore, wordScore * 0.95)));
}

export interface AnswerVerdict { correct: boolean; close: boolean; score: number }
export function judgeAnswer(given: string, expected: string, alternatives: string[] = []): AnswerVerdict {
  const score = Math.max(similarity(given, expected), ...alternatives.map((a) => similarity(given, a)), 0);
  return { correct: score >= 0.85, close: score >= 0.6 && score < 0.85, score };
}

/** Pronunciation score from a speech-recognition transcript. */
export function transcriptScore(transcript: string, target: string): AnswerVerdict {
  return judgeAnswer(transcript, target);
}

export function xpForAnswer(correct: boolean, close: boolean, streakInLesson: number, kind: string): number {
  if (!correct) return close ? 2 : 0;
  const base = kind === 'speaking' || kind === 'listening' ? 14 : kind === 'typing' || kind === 'translation' ? 12 : 10;
  return base + Math.min(10, Math.floor(streakInLesson / 3) * 2);
}

export function accuracy(correct: number, total: number): number {
  return total <= 0 ? 0 : Math.round((correct / total) * 100);
}

/** Learner level grows on a gentle quadratic XP curve. */
export function levelFromXp(xp: number): { level: number; intoLevel: number; levelSize: number; progress: number } {
  let level = 1; let remaining = Math.max(0, xp);
  let size = 100;
  while (remaining >= size) { remaining -= size; level += 1; size = 100 + (level - 1) * 60; }
  return { level, intoLevel: remaining, levelSize: size, progress: size === 0 ? 0 : remaining / size };
}

export const LEAGUES = ['Bronze', 'Silver', 'Gold', 'Sapphire', 'Emerald', 'Champagne'] as const;
export function leagueForWeeklyXp(weeklyXp: number): { league: string; nextAt: number | null; progress: number } {
  const thresholds = [0, 150, 400, 800, 1400, 2200];
  let idx = 0;
  thresholds.forEach((t, i) => { if (weeklyXp >= t) idx = i; });
  const nextAt = idx < thresholds.length - 1 ? thresholds[idx + 1] : null;
  const floor = thresholds[idx];
  return {
    league: LEAGUES[idx], nextAt,
    progress: nextAt === null ? 1 : Math.min(1, (weeklyXp - floor) / (nextAt - floor)),
  };
}

const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

/** Consecutive-day streak ending today (or yesterday, grace until midnight). */
export function computeStreak(activeDays: string[], today: Date = new Date()): number {
  const set = new Set(activeDays);
  let streak = 0;
  const cursor = new Date(today);
  if (!set.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1); // grace day
  while (set.has(dayKey(cursor))) { streak += 1; cursor.setDate(cursor.getDate() - 1); }
  return streak;
}

export function todayKey(today: Date = new Date()): string { return dayKey(today); }

/** Deterministic CPU rival score for duels, scaled by difficulty 0..1. */
export function cpuDuelScore(seed: number, difficulty: number, rounds: number): number {
  let s = seed >>> 0;
  let score = 0;
  for (let i = 0; i < rounds; i += 1) {
    s = (s * 1664525 + 1013904223) >>> 0;
    if (s / 4294967296 < 0.35 + difficulty * 0.55) score += 1;
  }
  return score;
}
