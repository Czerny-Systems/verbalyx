import { describe, expect, it } from 'vitest';
import { LANGUAGES, languageByCode } from '../data/languages';
import { buildCurriculum, curriculumStats } from '../data/curriculum';
import { checkExercise, generateLesson, mulberry32, shuffle } from './exercises';

const es = languageByCode('es');

describe('seeded RNG', () => {
  it('is deterministic and shuffles without losing items', () => {
    const a = shuffle([1, 2, 3, 4, 5], mulberry32(7));
    const b = shuffle([1, 2, 3, 4, 5], mulberry32(7));
    expect(a).toEqual(b);
    expect([...a].sort()).toEqual([1, 2, 3, 4, 5]);
  });
});

describe('generateLesson', () => {
  it('produces the requested count with every kind represented', () => {
    const lesson = generateLesson(es, { count: 16, seed: 99 });
    expect(lesson).toHaveLength(16);
    const kinds = new Set(lesson.map((e) => e.kind));
    expect(kinds).toEqual(new Set(['choice', 'typing', 'listening', 'speaking', 'matching', 'ordering', 'fill-blank', 'translation']));
  });
  it('is reproducible from a seed', () => {
    const a = generateLesson(es, { count: 12, seed: 1234 });
    const b = generateLesson(es, { count: 12, seed: 1234 });
    expect(a.map((e) => e.prompt)).toEqual(b.map((e) => e.prompt));
  });
  it('choice exercises always include the answer among 4 choices', () => {
    for (const pack of LANGUAGES) {
      const lesson = generateLesson(pack, { count: 24, seed: 5 });
      for (const ex of lesson.filter((e) => e.kind === 'choice' || e.kind === 'fill-blank')) {
        expect(ex.choices).toHaveLength(4);
        expect(ex.choices).toContain(ex.answer);
        expect(new Set(ex.choices).size).toBe(4);
      }
    }
  });
  it('listening and speaking carry audio text', () => {
    const lesson = generateLesson(es, { count: 16, seed: 3 });
    for (const ex of lesson.filter((e) => e.kind === 'listening' || e.kind === 'speaking')) {
      expect(ex.audioText).toBeTruthy();
    }
  });
  it('focuses on unit vocabulary when ids are given', () => {
    const ids = es.vocab.slice(0, 6).map((v) => v.id);
    const lesson = generateLesson(es, { count: 8, seed: 8, vocabIds: ids, kinds: ['typing'] });
    expect(lesson.every((e) => ids.includes(e.sourceId))).toBe(true);
  });
  it('works for every language pack', () => {
    for (const pack of LANGUAGES) {
      const lesson = generateLesson(pack, { count: 12, seed: 11 });
      expect(lesson).toHaveLength(12);
      expect(lesson.every((e) => e.prompt && e.answer && e.explanation)).toBe(true);
    }
  });
});

describe('checkExercise', () => {
  it('accepts the exact answer and rejects a wrong one', () => {
    const [ex] = generateLesson(es, { count: 1, seed: 2, kinds: ['typing'] });
    expect(checkExercise(ex, ex.answer).correct).toBe(true);
    expect(checkExercise(ex, 'zzzzzz').correct).toBe(false);
  });
  it('matching requires every pair', () => {
    const [ex] = generateLesson(es, { count: 1, seed: 2, kinds: ['matching'] });
    expect(checkExercise(ex, ex.answer).correct).toBe(true);
    const partial = ex.answer.split('|').slice(0, 3).join('|');
    const verdict = checkExercise(ex, partial);
    expect(verdict.correct).toBe(false);
    expect(verdict.close).toBe(true);
  });
  it('ordering accepts the built sentence', () => {
    const [ex] = generateLesson(es, { count: 1, seed: 4, kinds: ['ordering'] });
    expect(checkExercise(ex, ex.answer).correct).toBe(true);
    expect(ex.tokens!.length).toBeGreaterThanOrEqual(3);
  });
});

describe('curriculum generation', () => {
  it('builds 12 CEFR units per language from the pack', () => {
    for (const pack of LANGUAGES) {
      const units = buildCurriculum(pack);
      expect(units).toHaveLength(12);
      expect(units[0].level).toBe('A1');
      expect(units[11].level).toBe('C2');
      expect(units.every((u) => u.lessonCount >= 3 && u.xpReward > 0)).toBe(true);
    }
  });
  it('stats reflect pack contents', () => {
    const stats = curriculumStats(es);
    expect(stats.vocab).toBe(es.vocab.length);
    expect(stats.units).toBe(12);
    expect(stats.totalXp).toBeGreaterThan(0);
  });
  it('every pack is complete against the data interface', () => {
    expect(LANGUAGES.map((l) => l.code)).toEqual(['es', 'fr', 'de', 'it', 'pt', 'ja', 'ko', 'ar']);
    for (const pack of LANGUAGES) {
      expect(pack.vocab.length).toBeGreaterThanOrEqual(24);
      expect(pack.phrases.length).toBeGreaterThanOrEqual(10);
      expect(pack.grammar.length).toBeGreaterThanOrEqual(4);
      expect(pack.dialogues.length).toBeGreaterThanOrEqual(2);
      expect(pack.stories.length).toBeGreaterThanOrEqual(2);
      expect(pack.verbs.length).toBeGreaterThanOrEqual(3);
      expect(pack.culture.length).toBeGreaterThanOrEqual(3);
      expect(pack.scriptItems!.length).toBeGreaterThanOrEqual(8);
      expect(new Set(pack.vocab.map((v) => v.id)).size).toBe(pack.vocab.length);
    }
  });
});

describe('audit regressions: unique choices and matching tiles', () => {
  it('never renders duplicate choices in any language', () => {
    for (const pack of LANGUAGES) {
      for (let seed = 1; seed <= 120; seed += 1) {
        for (const ex of generateLesson(pack, { count: 12, seed })) {
          if (ex.choices) expect(new Set(ex.choices).size).toBe(ex.choices.length);
          if (ex.kind === 'matching') {
            const lefts = ex.pairs!.map((pair) => pair.left);
            const rights = ex.pairs!.map((pair) => pair.right);
            expect(new Set(lefts).size).toBe(lefts.length);
            expect(new Set(rights).size).toBe(rights.length);
          }
        }
      }
    }
  });
  it('dialogues have two named speakers for role-play', () => {
    for (const pack of LANGUAGES) {
      for (const dialogue of pack.dialogues) {
        expect(new Set(dialogue.lines.map((l) => l.speaker)).size).toBe(2);
      }
    }
  });
});
