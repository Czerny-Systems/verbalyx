/**
 * Purpose: Tests for the icon mood spectrum: thresholds, celebration
 * priority, badge text, transitions and the favicon swap helper.
 */
import { describe, expect, it } from 'vitest';
import {
  ICON_MOODS, MOOD_RANK, MOOD_THRESHOLDS, MOOD_TRANSITIONS,
  applyMoodBadge, applyMoodFavicon, computeIconMood, moodIconPath,
  moodTransition, type FaviconDocument, type IconMood,
} from './iconMood';

describe('absence ladder', () => {
  const cases: Array<[number, IconMood]> = [
    [0, 'content'], // present today, nothing done yet
    [1, 'content'], // a rest day is fine
    [2, 'worried'],
    [3, 'worried'],
    [4, 'sad'],
    [6, 'sad'],
    [7, 'angry'], // the slacking face
    [14, 'angry'],
    [29, 'angry'],
    [30, 'sleeping'],
    [90, 'sleeping'],
    [365, 'sleeping'],
  ];
  it.each(cases)('%i days inactive -> %s', (daysInactive, mood) => {
    expect(computeIconMood({ daysInactive }).mood).toBe(mood);
  });

  it('sanitizes nonsense input instead of crashing', () => {
    expect(computeIconMood({ daysInactive: -5 }).mood).toBe('content');
    expect(computeIconMood({ daysInactive: Number.NaN }).mood).toBe('content');
    expect(computeIconMood({ daysInactive: 2.9 }).mood).toBe('worried');
  });
});

describe('achievement moods', () => {
  it('practiced today is happy', () => {
    expect(computeIconMood({ daysInactive: 0, practicedToday: true }).mood).toBe('happy');
    expect(computeIconMood({ daysInactive: 0, goalMet: true, streak: 1 }).mood).toBe('happy');
  });

  it('goal met on a 3+ day streak is proud', () => {
    expect(computeIconMood({ daysInactive: 0, goalMet: true, streak: 3 }).mood).toBe('proud');
    expect(computeIconMood({ daysInactive: 0, goalMet: true, streak: 20 }).mood).toBe('proud');
    expect(computeIconMood({ daysInactive: 0, goalMet: false, streak: 20, practicedToday: true }).mood)
      .toBe('happy');
  });

  it('goal met on a streak-milestone day celebrates', () => {
    for (const streak of [7, 14, 30, 50, 100, 180, 365]) {
      expect(computeIconMood({ daysInactive: 0, goalMet: true, streak }).mood, `streak ${streak}`)
        .toBe('celebrating');
    }
    // A milestone streak without today's goal is not yet a celebration.
    expect(computeIconMood({ daysInactive: 0, goalMet: false, streak: 30 }).mood).toBe('content');
  });

  it('a reached milestone celebrates regardless of absence bookkeeping', () => {
    expect(computeIconMood({ daysInactive: 5, milestoneReached: true }).mood).toBe('celebrating');
  });
});

describe('homecoming', () => {
  it('returning after 90+ days celebrates, at 3 months and at a year', () => {
    expect(computeIconMood({ daysInactive: 90, justReturned: true }).mood).toBe('celebrating');
    expect(computeIconMood({ daysInactive: 200, justReturned: true }).mood).toBe('celebrating');
    expect(computeIconMood({ daysInactive: 365, justReturned: true }).mood).toBe('celebrating');
  });

  it('returning sooner is happy, never still angry or sad', () => {
    expect(computeIconMood({ daysInactive: 10, justReturned: true }).mood).toBe('happy');
    expect(computeIconMood({ daysInactive: 45, justReturned: true }).mood).toBe('happy');
    expect(computeIconMood({ daysInactive: 89, justReturned: true }).mood).toBe('happy');
  });

  it('still away after 90+ days sleeps until the return', () => {
    expect(computeIconMood({ daysInactive: 200, justReturned: false }).mood).toBe('sleeping');
  });
});

describe('mood info surface', () => {
  it('every mood has artwork, label, description and badge text', () => {
    const inputs = [
      { daysInactive: 200, justReturned: true },
      { daysInactive: 0, goalMet: true, streak: 5 },
      { daysInactive: 0, practicedToday: true },
      { daysInactive: 1 },
      { daysInactive: 3 },
      { daysInactive: 5 },
      { daysInactive: 10 },
      { daysInactive: 60 },
    ];
    const seen = new Set<IconMood>();
    for (const input of inputs) {
      const info = computeIconMood(input);
      seen.add(info.mood);
      expect(info.iconPath).toBe(`/icons/mood-${info.mood}.svg`);
      expect(info.label.length).toBeGreaterThan(0);
      expect(info.description.length).toBeGreaterThan(0);
      expect(info.badgeText.length).toBeGreaterThan(0);
      expect(info.ariaLabel).toContain('Verbalyx');
    }
    expect(seen.size).toBe(ICON_MOODS.length);
  });

  it('badge text carries the motivating number where one exists', () => {
    expect(computeIconMood({ daysInactive: 0, goalMet: true, streak: 12 }).badgeText)
      .toBe('12-day streak');
    expect(computeIconMood({ daysInactive: 0, goalMet: true, streak: 30 }).badgeText)
      .toBe('30-day streak!');
    expect(computeIconMood({ daysInactive: 200, justReturned: true }).badgeText)
      .toBe('Welcome back!');
    expect(computeIconMood({ daysInactive: 60 }).badgeText).toBe('Zzz');
    expect(computeIconMood({ daysInactive: 3 }).badgeText).toBe('3 days away');
  });

  it('thresholds table covers the whole spectrum in check order', () => {
    expect(MOOD_THRESHOLDS.map((row) => row.mood)).toEqual([...ICON_MOODS]);
    for (const row of MOOD_THRESHOLDS) expect(row.condition.length).toBeGreaterThan(10);
  });

  it('moodIconPath matches the generated file naming', () => {
    for (const mood of ICON_MOODS) expect(moodIconPath(mood)).toBe(`/icons/mood-${mood}.svg`);
  });
});

describe('transitions', () => {
  it('rank orders the spectrum from sleeping to celebrating', () => {
    expect(MOOD_RANK.sleeping).toBeLessThan(MOOD_RANK.angry);
    expect(MOOD_RANK.angry).toBeLessThan(MOOD_RANK.sad);
    expect(MOOD_RANK.sad).toBeLessThan(MOOD_RANK.worried);
    expect(MOOD_RANK.worried).toBeLessThan(MOOD_RANK.content);
    expect(MOOD_RANK.content).toBeLessThan(MOOD_RANK.happy);
    expect(MOOD_RANK.happy).toBeLessThan(MOOD_RANK.proud);
    expect(MOOD_RANK.proud).toBeLessThan(MOOD_RANK.celebrating);
  });

  it('direction and steps describe the change', () => {
    expect(moodTransition('angry', 'happy')).toMatchObject({ direction: 'improved', steps: 4 });
    expect(moodTransition('happy', 'worried')).toMatchObject({ direction: 'worsened', steps: -2 });
    expect(moodTransition('content', 'content')).toMatchObject({ direction: 'same', steps: 0 });
    expect(moodTransition('sleeping', 'celebrating').direction).toBe('improved');
  });

  it('every mood knows where it goes next', () => {
    for (const mood of ICON_MOODS) {
      expect(MOOD_TRANSITIONS[mood].note.length).toBeGreaterThan(0);
    }
    expect(MOOD_TRANSITIONS.celebrating.improvesTo).toBeNull();
    expect(MOOD_TRANSITIONS.sleeping.worsensTo).toBeNull();
    expect(MOOD_TRANSITIONS.sleeping.improvesTo).toBe('celebrating');
  });
});

describe('applyMoodFavicon', () => {
  function fakeDocument(existingHref: string | null) {
    const attrs = new Map<string, string>();
    if (existingHref) attrs.set('href', existingHref);
    const appended: Array<Map<string, string>> = [];
    const doc: FaviconDocument = {
      querySelector: () => (existingHref === null ? null : {
        getAttribute: (name) => attrs.get(name) ?? null,
        setAttribute: (name, value) => { attrs.set(name, value); },
      }),
      createElement: () => {
        const created = new Map<string, string>();
        appended.push(created);
        return { setAttribute: (name, value) => { created.set(name, value); } };
      },
      head: { appendChild: () => undefined },
    };
    return { doc, attrs, appended };
  }

  it('swaps an existing favicon and returns the previous href', () => {
    const { doc, attrs } = fakeDocument('/icons/icon.svg');
    expect(applyMoodFavicon('angry', doc)).toBe('/icons/icon.svg');
    expect(attrs.get('href')).toBe('/icons/mood-angry.svg');
    expect(attrs.get('type')).toBe('image/svg+xml');
  });

  it('creates the link element when the page has none', () => {
    const { doc, appended } = fakeDocument(null);
    expect(applyMoodFavicon(computeIconMood({ daysInactive: 60 }), doc)).toBeNull();
    expect(appended).toHaveLength(1);
    expect(appended[0].get('href')).toBe('/icons/mood-sleeping.svg');
    expect(appended[0].get('rel')).toBe('icon');
  });

  it('is a safe no-op without a document (SSR / node tests)', () => {
    expect(applyMoodFavicon('happy')).toBeNull();
  });
});

describe('applyMoodBadge', () => {
  it('reports honestly when the Badging API is unavailable', async () => {
    await expect(applyMoodBadge(3)).resolves.toBe(false);
    await expect(applyMoodBadge(0)).resolves.toBe(false);
  });
});
