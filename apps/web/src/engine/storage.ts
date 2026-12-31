/**
 * Learner progress persisted in localStorage. Pure transition helpers are
 * exported separately from I/O so they can be tested without a browser.
 */
import type { LangCode } from '../data/languages';
import type { SrsCard } from './srs';
import { computeStreak, todayKey } from './scoring';

export interface Mistake {
  id: string; lang: LangCode; prompt: string; given: string; expected: string; at: number; resolved: boolean;
}

export interface Settings {
  dailyGoalXp: number;
  sound: boolean;
  soundtrack: boolean;
  speechRate: number;
  showRomanization: boolean;
  autoplayAudio: boolean;
}

export interface Progress {
  xp: number;
  weeklyXp: number;
  weekKey: string;
  activeDays: string[];
  xpByDay: Record<string, number>;
  answersTotal: number;
  answersCorrect: number;
  lessonsCompleted: number;
  completedUnits: string[];
  cards: Record<string, SrsCard>;
  mistakes: Mistake[];
  placementLevel: Partial<Record<LangCode, string>>;
  currentLang: LangCode;
  settings: Settings;
  duelsWon: number;
  duelsPlayed: number;
  bestStreak: number;
}

export const STORAGE_KEY = 'verbalyx-progress-v1';

export function weekKeyOf(date: Date = new Date()): string {
  const d = new Date(date);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); // Monday
  return todayKey(d);
}

export function defaultProgress(): Progress {
  return {
    xp: 0, weeklyXp: 0, weekKey: weekKeyOf(), activeDays: [], xpByDay: {},
    answersTotal: 0, answersCorrect: 0, lessonsCompleted: 0, completedUnits: [],
    cards: {}, mistakes: [], placementLevel: {}, currentLang: 'es',
    settings: { dailyGoalXp: 50, sound: true, soundtrack: false, speechRate: 0.92, showRomanization: true, autoplayAudio: true },
    duelsWon: 0, duelsPlayed: 0, bestStreak: 0,
  };
}

export function awardXp(progress: Progress, amount: number, now: Date = new Date()): Progress {
  const today = todayKey(now);
  const week = weekKeyOf(now);
  const activeDays = progress.activeDays.includes(today) ? progress.activeDays : [...progress.activeDays, today];
  const next: Progress = {
    ...progress,
    xp: progress.xp + amount,
    weeklyXp: (progress.weekKey === week ? progress.weeklyXp : 0) + amount,
    weekKey: week,
    activeDays,
    xpByDay: { ...progress.xpByDay, [today]: (progress.xpByDay[today] ?? 0) + amount },
  };
  next.bestStreak = Math.max(progress.bestStreak, computeStreak(activeDays, now));
  return next;
}

export function recordAnswer(progress: Progress, correct: boolean): Progress {
  return {
    ...progress,
    answersTotal: progress.answersTotal + 1,
    answersCorrect: progress.answersCorrect + (correct ? 1 : 0),
  };
}

export function addMistake(progress: Progress, mistake: Omit<Mistake, 'id' | 'resolved'>): Progress {
  const entry: Mistake = { ...mistake, id: `m-${mistake.at}-${progress.mistakes.length}`, resolved: false };
  // Keep the notebook focused: newest 100, no exact duplicates unresolved.
  const deduped = progress.mistakes.filter((m) => m.resolved || m.expected !== entry.expected || m.lang !== entry.lang);
  return { ...progress, mistakes: [entry, ...deduped].slice(0, 100) };
}

export function resolveMistake(progress: Progress, id: string): Progress {
  return { ...progress, mistakes: progress.mistakes.map((m) => (m.id === id ? { ...m, resolved: true } : m)) };
}

export interface Achievement { id: string; title: string; detail: string; unlocked: boolean; progress: number }
export function achievements(progress: Progress, now: Date = new Date()): Achievement[] {
  const streak = computeStreak(progress.activeDays, now);
  const defs: [string, string, string, number, number][] = [
    ['first-steps', 'First Steps', 'Complete your first lesson', progress.lessonsCompleted, 1],
    ['century', 'Century', 'Earn 100 XP', progress.xp, 100],
    ['thousand', 'Four Figures', 'Earn 1,000 XP', progress.xp, 1000],
    ['week-streak', 'Seven Days of Voice', 'Keep a 7-day streak', Math.max(streak, progress.bestStreak), 7],
    ['month-streak', 'A Month of Momentum', 'Keep a 30-day streak', Math.max(streak, progress.bestStreak), 30],
    ['sharp-ear', 'Sharp Ear', 'Answer 100 exercises correctly', progress.answersCorrect, 100],
    ['scholar', 'Scholar', 'Answer 500 exercises correctly', progress.answersCorrect, 500],
    ['duelist', 'Duelist', 'Win 5 duels', progress.duelsWon, 5],
    ['memory-keeper', 'Memory Keeper', 'Review 25 cards in spaced repetition', Object.values(progress.cards).filter((c) => c.lastReviewedAt !== null).length, 25],
    ['pathfinder', 'Pathfinder', 'Complete 5 course units', progress.completedUnits.length, 5],
  ];
  return defs.map(([id, title, detail, value, target]) => ({
    id, title, detail, unlocked: value >= target, progress: Math.min(1, value / target),
  }));
}

/* ------------------------------- I/O ------------------------------- */
interface StorageLike { getItem(k: string): string | null; setItem(k: string, v: string): void; removeItem(k: string): void }
function browserStorage(): StorageLike | null {
  try { return typeof localStorage !== 'undefined' ? localStorage : null; } catch { return null; }
}

export function loadProgress(storage: StorageLike | null = browserStorage()): Progress {
  const base = defaultProgress();
  if (!storage) return base;
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw) as Partial<Progress>;
    return { ...base, ...parsed, settings: { ...base.settings, ...(parsed.settings ?? {}) } };
  } catch {
    return base;
  }
}

export function saveProgress(progress: Progress, storage: StorageLike | null = browserStorage()): void {
  if (!storage) return;
  try { storage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch { /* storage full/blocked: keep learning in-memory */ }
}

export function clearProgress(storage: StorageLike | null = browserStorage()): Progress {
  if (storage) { try { storage.removeItem(STORAGE_KEY); } catch { /* noop */ } }
  return defaultProgress();
}
