/** Adaptive placement test: difficulty climbs on success, eases on misses. */
import { CEFR_LEVELS, type LanguagePack } from '../data/languages';
import { mulberry32, shuffle } from './exercises';

export interface PlacementQuestion {
  id: string; level: string; prompt: string; choices: string[]; answer: string; kind: 'vocab' | 'phrase' | 'grammar';
}

export function buildPlacementPool(pack: LanguagePack, seed = 42): PlacementQuestion[] {
  const rng = mulberry32(seed);
  const pool: PlacementQuestion[] = [];
  for (const v of pack.vocab) {
    const distractors = [...new Set(shuffle(pack.vocab.filter((x) => x.id !== v.id), rng).map((x) => x.meaning))]
      .filter((m) => m !== v.meaning).slice(0, 3);
    pool.push({
      id: `pl-${v.id}`, level: v.level, kind: 'vocab',
      prompt: `What does “${v.word}”${v.roman ? ` (${v.roman})` : ''} mean?`,
      choices: shuffle([v.meaning, ...distractors], rng), answer: v.meaning,
    });
  }
  for (const p of pack.phrases) {
    const distractors = [...new Set(shuffle(pack.phrases.filter((x) => x.id !== p.id), rng).map((x) => x.meaning))]
      .filter((m) => m !== p.meaning).slice(0, 3);
    pool.push({
      id: `pl-${p.id}`, level: p.level, kind: 'phrase',
      prompt: `“${p.text}” means…`,
      choices: shuffle([p.meaning, ...distractors], rng), answer: p.meaning,
    });
  }
  for (const g of pack.grammar) {
    for (const practice of g.practice.slice(0, 1)) {
      pool.push({
        id: `pl-${g.id}`, level: g.level, kind: 'grammar',
        prompt: practice.prompt, choices: shuffle(practice.choices, rng), answer: practice.answer,
      });
    }
  }
  return pool;
}

export interface PlacementState {
  levelIndex: number; // current CEFR rung being probed
  asked: string[];
  correctByLevel: Record<string, number>;
  askedByLevel: Record<string, number>;
  streak: number;
}

export function startPlacement(): PlacementState {
  return { levelIndex: 0, asked: [], correctByLevel: {}, askedByLevel: {}, streak: 0 };
}

export function nextPlacementQuestion(pool: PlacementQuestion[], state: PlacementState): PlacementQuestion | null {
  const unasked = pool.filter((q) => !state.asked.includes(q.id));
  if (unasked.length === 0) return null;
  const target = CEFR_LEVELS[Math.max(0, Math.min(CEFR_LEVELS.length - 1, state.levelIndex))];
  return unasked.find((q) => q.level === target)
    ?? unasked.slice().sort((a, b) => Math.abs(CEFR_LEVELS.indexOf(a.level as never) - state.levelIndex)
      - Math.abs(CEFR_LEVELS.indexOf(b.level as never) - state.levelIndex))[0];
}

export function answerPlacement(state: PlacementState, question: PlacementQuestion, correct: boolean): PlacementState {
  const next: PlacementState = {
    ...state,
    asked: [...state.asked, question.id],
    correctByLevel: { ...state.correctByLevel },
    askedByLevel: { ...state.askedByLevel },
    streak: correct ? state.streak + 1 : 0,
  };
  next.askedByLevel[question.level] = (next.askedByLevel[question.level] ?? 0) + 1;
  if (correct) next.correctByLevel[question.level] = (next.correctByLevel[question.level] ?? 0) + 1;
  // Two in a row climbs a rung; a miss steps back down.
  if (correct && next.streak >= 2) { next.levelIndex = Math.min(CEFR_LEVELS.length - 1, state.levelIndex + 1); next.streak = 0; }
  else if (!correct) next.levelIndex = Math.max(0, state.levelIndex - 1);
  return next;
}

export interface PlacementResult { level: string; score: number; summary: string }
export function placementResult(state: PlacementState): PlacementResult {
  // Highest level where the learner answered at least half correctly,
  // weighted by how far the adaptive ladder climbed.
  let best = 0;
  CEFR_LEVELS.forEach((level, i) => {
    const asked = state.askedByLevel[level] ?? 0;
    const correct = state.correctByLevel[level] ?? 0;
    if (asked > 0 && correct / asked >= 0.5) best = Math.max(best, i);
  });
  const totalAsked = Object.values(state.askedByLevel).reduce((a, b) => a + b, 0);
  const totalCorrect = Object.values(state.correctByLevel).reduce((a, b) => a + b, 0);
  const level = CEFR_LEVELS[Math.min(CEFR_LEVELS.length - 1, Math.max(best, Math.min(state.levelIndex, best + 1)))];
  return {
    level,
    score: totalAsked === 0 ? 0 : Math.round((totalCorrect / totalAsked) * 100),
    summary: `You placed at ${level}. Verbalyx will open your path there and keep stretching you upward.`,
  };
}
