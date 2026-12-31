import { describe, expect, it } from 'vitest';
import { DAY_MS, createCard, dueQueue, forecast, isDue, masteryLabel, retentionEstimate, retrievability, reviewCard } from './srs';

const NOW = 1_700_000_000_000;

describe('createCard', () => {
  it('starts due immediately with SM-2 defaults', () => {
    const card = createCard('es-v1', NOW);
    expect(card.ease).toBe(2.5);
    expect(card.dueAt).toBe(NOW);
    expect(isDue(card, NOW)).toBe(true);
    expect(masteryLabel(card)).toBe('New');
  });
});

describe('reviewCard success path', () => {
  it('schedules 1 day, then ~6, then grows by ease', () => {
    let card = createCard('a', NOW);
    card = reviewCard(card, 4, NOW);
    expect(card.intervalDays).toBe(1);
    expect(card.dueAt).toBe(NOW + DAY_MS);
    card = reviewCard(card, 4, NOW + DAY_MS);
    expect(card.intervalDays).toBe(6);
    const third = reviewCard(card, 4, NOW + 7 * DAY_MS);
    expect(third.intervalDays).toBeGreaterThan(6);
    expect(third.repetitions).toBe(3);
  });
  it('perfect recall earns a longer first interval and higher ease', () => {
    const perfect = reviewCard(createCard('a', NOW), 5, NOW);
    const good = reviewCard(createCard('a', NOW), 4, NOW);
    expect(perfect.intervalDays).toBeGreaterThan(good.intervalDays);
    expect(perfect.ease).toBeGreaterThan(good.ease);
  });
  it('hard recall (grade 3) still advances but shortens growth', () => {
    let card = reviewCard(createCard('a', NOW), 4, NOW);
    card = reviewCard(card, 4, NOW + DAY_MS);
    const hard = reviewCard(card, 3, NOW + 7 * DAY_MS);
    const easy = reviewCard(card, 5, NOW + 7 * DAY_MS);
    expect(hard.intervalDays).toBeLessThan(easy.intervalDays);
    expect(hard.difficulty).toBeGreaterThan(easy.difficulty);
  });
  it('caps interval at a year', () => {
    let card: ReturnType<typeof createCard> = { ...createCard('a', NOW), repetitions: 9, intervalDays: 300, lastReviewedAt: NOW };
    card = reviewCard(card, 5, NOW);
    expect(card.intervalDays).toBeLessThanOrEqual(365);
  });
});

describe('reviewCard failure path', () => {
  it('resets repetitions, counts a lapse, returns in minutes', () => {
    let card = reviewCard(createCard('a', NOW), 4, NOW);
    card = reviewCard(card, 4, NOW + DAY_MS);
    const failed = reviewCard(card, 1, NOW + 7 * DAY_MS);
    expect(failed.repetitions).toBe(0);
    expect(failed.lapses).toBe(1);
    expect(failed.dueAt).toBeLessThan(NOW + 7 * DAY_MS + DAY_MS);
    expect(failed.stability).toBeLessThan(card.stability);
  });
  it('ease never drops below the SM-2 floor', () => {
    let card = createCard('a', NOW);
    for (let i = 0; i < 20; i += 1) card = reviewCard(card, 0, NOW + i * DAY_MS);
    expect(card.ease).toBeGreaterThanOrEqual(1.3);
    expect(card.difficulty).toBeLessThanOrEqual(10);
  });
  it('a brand-new card failing is not a lapse', () => {
    expect(reviewCard(createCard('a', NOW), 0, NOW).lapses).toBe(0);
  });
});

describe('retrievability & queues', () => {
  it('decays over time and is 1 right after review', () => {
    const card = reviewCard(createCard('a', NOW), 4, NOW);
    expect(retrievability(card, NOW)).toBeCloseTo(1, 5);
    expect(retrievability(card, NOW + 30 * DAY_MS)).toBeLessThan(0.9);
    expect(retrievability(createCard('b', NOW), NOW)).toBe(0);
  });
  it('dueQueue returns only due cards, most-forgotten first', () => {
    const fresh = reviewCard(createCard('fresh', NOW), 5, NOW);
    const stale = { ...reviewCard(createCard('stale', NOW - 40 * DAY_MS), 4, NOW - 40 * DAY_MS) };
    const future = { ...createCard('future', NOW), dueAt: NOW + 5 * DAY_MS };
    const queue = dueQueue([fresh, future, stale], NOW);
    expect(queue.map((c) => c.id)).toEqual(['stale']);
  });
  it('forecast buckets overdue into today', () => {
    const cards = [
      { ...createCard('a', NOW), dueAt: NOW - DAY_MS },
      { ...createCard('b', NOW), dueAt: NOW + 2 * DAY_MS },
      { ...createCard('c', NOW), dueAt: NOW + 30 * DAY_MS },
    ];
    expect(forecast(cards, 7, NOW)).toEqual([1, 0, 1, 0, 0, 0, 0]);
  });
  it('retention estimate averages reviewed cards', () => {
    expect(retentionEstimate([], NOW)).toBe(0);
    const card = reviewCard(createCard('a', NOW), 4, NOW);
    expect(retentionEstimate([card], NOW)).toBeCloseTo(1, 5);
  });
  it('mastery labels follow interval', () => {
    const base = { ...createCard('a', NOW), lastReviewedAt: NOW };
    expect(masteryLabel({ ...base, intervalDays: 2 })).toBe('Learning');
    expect(masteryLabel({ ...base, intervalDays: 10 })).toBe('Familiar');
    expect(masteryLabel({ ...base, intervalDays: 30 })).toBe('Strong');
    expect(masteryLabel({ ...base, intervalDays: 90 })).toBe('Mastered');
  });
});
