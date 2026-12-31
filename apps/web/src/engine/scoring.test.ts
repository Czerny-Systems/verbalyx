import { describe, expect, it } from 'vitest';
import {
  accuracy, computeStreak, cpuDuelScore, judgeAnswer, leagueForWeeklyXp,
  levelFromXp, levenshtein, normalizeAnswer, similarity, transcriptScore, xpForAnswer,
} from './scoring';

describe('normalizeAnswer', () => {
  it('strips accents, punctuation and case', () => {
    expect(normalizeAnswer('¡Buenos DÍAS!')).toBe('buenos dias');
    expect(normalizeAnswer('  Où   sont-ils ? ')).toBe('ou sont ils');
  });
});

describe('similarity & judgeAnswer', () => {
  it('exact and accent-free answers score 1', () => {
    expect(similarity('gracias', 'gracias')).toBe(1);
    expect(judgeAnswer('cafe', 'café').correct).toBe(true);
  });
  it('one typo is close or correct, unrelated is wrong', () => {
    expect(judgeAnswer('grasias', 'gracias').score).toBeGreaterThan(0.6);
    expect(judgeAnswer('banana', 'gracias').correct).toBe(false);
    expect(judgeAnswer('', 'gracias').score).toBe(0);
  });
  it('alternatives (romanization) are accepted', () => {
    expect(judgeAnswer('arigato', 'ありがとう', ['arigatō']).correct).toBe(true);
  });
  it('transcript scoring rewards the right words', () => {
    expect(transcriptScore('buenos dias', 'Buenos días').correct).toBe(true);
    expect(transcriptScore('buenos', 'Buenos días').score).toBeGreaterThan(0.3);
  });
  it('levenshtein basics', () => {
    expect(levenshtein('kitten', 'sitting')).toBe(3);
    expect(levenshtein('', 'abc')).toBe(3);
  });
});

describe('XP, levels, leagues', () => {
  it('speaking pays more than choice; wrong pays nothing', () => {
    expect(xpForAnswer(true, false, 0, 'speaking')).toBeGreaterThan(xpForAnswer(true, false, 0, 'choice'));
    expect(xpForAnswer(false, false, 5, 'choice')).toBe(0);
    expect(xpForAnswer(false, true, 0, 'typing')).toBe(2);
  });
  it('streak bonus is capped', () => {
    expect(xpForAnswer(true, false, 99, 'choice')).toBeLessThanOrEqual(20);
  });
  it('level curve grows', () => {
    expect(levelFromXp(0).level).toBe(1);
    expect(levelFromXp(100).level).toBe(2);
    expect(levelFromXp(10000).level).toBeGreaterThan(10);
    const l = levelFromXp(150);
    expect(l.progress).toBeGreaterThan(0);
    expect(l.progress).toBeLessThan(1);
  });
  it('leagues climb to Champagne', () => {
    expect(leagueForWeeklyXp(0).league).toBe('Bronze');
    expect(leagueForWeeklyXp(500).league).toBe('Gold');
    expect(leagueForWeeklyXp(9999).league).toBe('Champagne');
    expect(leagueForWeeklyXp(9999).nextAt).toBeNull();
  });
  it('accuracy guards divide-by-zero', () => {
    expect(accuracy(0, 0)).toBe(0);
    expect(accuracy(3, 4)).toBe(75);
  });
});

describe('streaks & CPU duels', () => {
  const key = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
  it('counts consecutive days with a grace day', () => {
    const today = new Date(2026, 0, 15);
    const days = [0, 1, 2].map((i) => key(new Date(2026, 0, 15 - i)));
    expect(computeStreak(days, today)).toBe(3);
    expect(computeStreak(days.slice(1), today)).toBe(2); // grace: yesterday still counts
    expect(computeStreak([], today)).toBe(0);
  });
  it('cpu score is deterministic and difficulty-scaled', () => {
    expect(cpuDuelScore(42, 0.5, 10)).toBe(cpuDuelScore(42, 0.5, 10));
    expect(cpuDuelScore(42, 1, 10)).toBeGreaterThanOrEqual(cpuDuelScore(42, 0, 10));
    expect(cpuDuelScore(42, 0.5, 10)).toBeLessThanOrEqual(10);
  });
});
