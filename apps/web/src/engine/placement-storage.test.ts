import { describe, expect, it } from 'vitest';
import { languageByCode } from '../data/languages';
import {
  answerPlacement, buildPlacementPool, nextPlacementQuestion,
  placementResult, startPlacement,
} from './placement';
import {
  achievements, addMistake, awardXp, clearProgress, defaultProgress,
  loadProgress, recordAnswer, resolveMistake, saveProgress, weekKeyOf,
} from './storage';

const es = languageByCode('es');

function runPlacement(correct: (level: string) => boolean) {
  const pool = buildPlacementPool(es, 42);
  let state = startPlacement();
  for (let i = 0; i < 12; i += 1) {
    const q = nextPlacementQuestion(pool, state);
    expect(q).not.toBeNull();
    state = answerPlacement(state, q!, correct(q!.level));
  }
  return placementResult(state);
}

describe('placement', () => {
  it('pool covers vocab, phrases and grammar with valid choices', () => {
    const pool = buildPlacementPool(es, 42);
    expect(pool.length).toBeGreaterThan(40);
    for (const q of pool) {
      expect(q.choices).toContain(q.answer);
      expect(q.choices.length).toBeGreaterThanOrEqual(3);
    }
    expect(new Set(pool.map((q) => q.kind))).toEqual(new Set(['vocab', 'phrase', 'grammar']));
  });
  it('never repeats a question', () => {
    const pool = buildPlacementPool(es, 1);
    let state = startPlacement();
    const seen = new Set<string>();
    for (let i = 0; i < 12; i += 1) {
      const q = nextPlacementQuestion(pool, state)!;
      expect(seen.has(q.id)).toBe(false);
      seen.add(q.id);
      state = answerPlacement(state, q, i % 2 === 0);
    }
  });
  it('all-correct places high, all-wrong places at A1', () => {
    expect(['B2', 'C1', 'C2']).toContain(runPlacement(() => true).level);
    const low = runPlacement(() => false);
    expect(low.level).toBe('A1');
    expect(low.score).toBe(0);
  });
  it('mid learner places in the middle', () => {
    const mid = runPlacement((level) => level === 'A1' || level === 'A2');
    expect(['A2', 'B1']).toContain(mid.level);
  });
});

describe('storage transitions', () => {
  it('awardXp tracks today, week and streak days', () => {
    const now = new Date(2026, 0, 15);
    let p = defaultProgress();
    p = awardXp(p, 50, now);
    p = awardXp(p, 30, now);
    expect(p.xp).toBe(80);
    expect(p.weeklyXp).toBe(80);
    expect(p.activeDays).toHaveLength(1);
    expect(Object.values(p.xpByDay)[0]).toBe(80);
  });
  it('weekly XP resets in a new week', () => {
    let p = awardXp(defaultProgress(), 100, new Date(2026, 0, 5)); // Monday
    p = awardXp(p, 10, new Date(2026, 0, 19)); // two weeks later
    expect(p.weeklyXp).toBe(10);
    expect(p.xp).toBe(110);
    expect(weekKeyOf(new Date(2026, 0, 7))).toBe(weekKeyOf(new Date(2026, 0, 5)));
  });
  it('recordAnswer and mistakes notebook', () => {
    let p = recordAnswer(defaultProgress(), true);
    p = recordAnswer(p, false);
    expect(p.answersTotal).toBe(2);
    expect(p.answersCorrect).toBe(1);
    p = addMistake(p, { lang: 'es', prompt: 'Say hello', given: 'ola', expected: 'hola', at: 1000 });
    p = addMistake(p, { lang: 'es', prompt: 'Say hello', given: 'ola', expected: 'hola', at: 2000 });
    expect(p.mistakes).toHaveLength(1); // deduplicated
    p = resolveMistake(p, p.mistakes[0].id);
    expect(p.mistakes[0].resolved).toBe(true);
  });
  it('achievements unlock by progress', () => {
    const fresh = achievements(defaultProgress());
    expect(fresh.every((a) => !a.unlocked)).toBe(true);
    const veteran = { ...defaultProgress(), xp: 1500, lessonsCompleted: 3, answersCorrect: 600 };
    const list = achievements(veteran);
    expect(list.find((a) => a.id === 'thousand')!.unlocked).toBe(true);
    expect(list.find((a) => a.id === 'scholar')!.unlocked).toBe(true);
    expect(list.find((a) => a.id === 'month-streak')!.unlocked).toBe(false);
  });
  it('round-trips through a storage backend and survives corruption', () => {
    const mem = new Map<string, string>();
    const backend = {
      getItem: (k: string) => mem.get(k) ?? null,
      setItem: (k: string, v: string) => { mem.set(k, v); },
      removeItem: (k: string) => { mem.delete(k); },
    };
    const p = awardXp(defaultProgress(), 75, new Date(2026, 0, 15));
    saveProgress(p, backend);
    expect(loadProgress(backend).xp).toBe(75);
    mem.set('verbalyx-progress-v1', '{not json');
    expect(loadProgress(backend).xp).toBe(0);
    saveProgress(p, backend);
    expect(clearProgress(backend).xp).toBe(0);
    expect(loadProgress(backend).xp).toBe(0);
  });
  it('works with no storage at all', () => {
    expect(loadProgress(null).xp).toBe(0);
    expect(() => saveProgress(defaultProgress(), null)).not.toThrow();
  });
});

describe('audit regressions: placement choices and weekly league reset', () => {
  it('placement pool never contains duplicate choices', () => {
    for (const q of buildPlacementPool(es, 7)) {
      expect(new Set(q.choices).size).toBe(q.choices.length);
    }
  });
  it('loading progress from a previous week resets weekly XP', () => {
    const mem = new Map<string, string>();
    const backend = {
      getItem: (k: string) => mem.get(k) ?? null,
      setItem: (k: string, v: string) => { mem.set(k, v); },
      removeItem: (k: string) => { mem.delete(k); },
    };
    const stale = { ...defaultProgress(), weeklyXp: 900, weekKey: '2000-0-3' };
    saveProgress(stale, backend);
    const loaded = loadProgress(backend);
    expect(loaded.weeklyXp).toBe(0);
    expect(loaded.weekKey).toBe(weekKeyOf());
  });
});
