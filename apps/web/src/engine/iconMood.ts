/**
 * Purpose: The Verbalyx app-icon emotion spectrum.
 *
 * The icon is a tasteful, mascot-free letter V on deep emerald with a
 * champagne face: eyes, brows and mouth carry the mood. When the learner
 * is thriving the V celebrates; when they slack, it gets playfully stern
 * (the famous angry face); after a long absence it dozes off, and on a
 * long-awaited return it throws a tiny homecoming party. The mood is
 * always affectionate, never a punishment: even "angry" is a cartoon
 * eyebrow, not a judgement.
 *
 * This module is the pure state algorithm plus a tiny favicon-swap helper.
 * The artwork itself lives in apps/web/public/icons/mood-{mood}.svg and is
 * generated reproducibly by scripts/generate-mood-icons.py. Browsers can
 * swap the favicon live; installed-app icons follow the platform's rules
 * (the manifest icon cannot be swapped at runtime on most platforms), so
 * applyMoodFavicon is honest about affecting the browser tab / PWA window
 * icon where the platform honours rel=icon changes.
 */

// ===== Imports =====
// (none: pure engine; the DOM is touched only inside applyMoodFavicon)

// ===== Constants =====

/** Every mood on the spectrum, happiest first. */
export const ICON_MOODS = [
  'celebrating', 'proud', 'happy', 'content', 'worried', 'sad', 'angry', 'sleeping',
] as const;

/** Streak lengths that count as milestone days for celebration purposes. */
export const STREAK_MILESTONES: readonly number[] = [7, 14, 30, 50, 100, 180, 365];
/** A return after at least this many days away is a homecoming worth celebrating. */
export const HOMECOMING_MIN_DAYS = 90;
/** Streak at or above this, with today's goal met, reads as proud rather than merely happy. */
export const PROUD_MIN_STREAK = 3;

// ===== Types / Interfaces =====

/** One point on the icon emotion spectrum. */
export type IconMood = (typeof ICON_MOODS)[number];

/** Learner facts the mood algorithm reads. */
export interface IconMoodInput {
  /** Whole days since the learner last practiced (0 = today). */
  daysInactive: number;
  /** Current streak in days. */
  streak?: number;
  /** Whether today's XP goal is already met. */
  goalMet?: boolean;
  /** Whether the learner practiced today (defaults to daysInactive === 0). */
  practicedToday?: boolean;
  /** True on the session where the learner returns after an absence. */
  justReturned?: boolean;
  /** True when a milestone (level, unit, achievement) was just reached. */
  milestoneReached?: boolean;
}

/** Everything a surface needs to render one mood. */
export interface IconMoodInfo {
  mood: IconMood;
  /** Short human label, e.g. "Celebrating". */
  label: string;
  /** One-line explanation of why the icon feels this way. */
  description: string;
  /** Badge text for an app-icon badge / in-app chip, e.g. "12-day streak". */
  badgeText: string;
  /** Path of the generated SVG artwork for this mood. */
  iconPath: string;
  /** Accessible name for the icon in this mood. */
  ariaLabel: string;
}

/** One row of the thresholds table: the rule that produces a mood. */
export interface MoodThreshold {
  mood: IconMood;
  /** Human-readable condition, mirroring the algorithm exactly. */
  condition: string;
}

/**
 * The thresholds table, in the order the algorithm checks them. First
 * match wins, so celebration outranks absence bookkeeping (a returning
 * learner is celebrated, not scolded for the gap).
 */
export const MOOD_THRESHOLDS: readonly MoodThreshold[] = [
  { mood: 'celebrating', condition: 'justReturned after 90+ days away, or a milestone was just reached, or goal met on a streak-milestone day (7/14/30/50/100/180/365)' },
  { mood: 'proud', condition: 'goal met today with a streak of 3+ days' },
  { mood: 'happy', condition: 'practiced today, or just returned after an absence under 90 days' },
  { mood: 'content', condition: 'active today but goal not started yet, or exactly 1 day inactive (a rest day is fine)' },
  { mood: 'worried', condition: '2-3 days inactive' },
  { mood: 'sad', condition: '4-6 days inactive' },
  { mood: 'angry', condition: '7-29 days inactive (playfully stern: the slacking face)' },
  { mood: 'sleeping', condition: '30+ days inactive (dozed off waiting; wakes up delighted on return)' },
];

/** Rank on the spectrum for transition direction: higher is happier. */
export const MOOD_RANK: Readonly<Record<IconMood, number>> = {
  sleeping: 0, angry: 1, sad: 2, worried: 3, content: 4, happy: 5, proud: 6, celebrating: 7,
};

/** Where each mood goes when things improve or slip, with the story told to the learner. */
export const MOOD_TRANSITIONS: Readonly<Record<IconMood, {
  improvesTo: IconMood | null;
  worsensTo: IconMood | null;
  note: string;
}>> = {
  celebrating: { improvesTo: null, worsensTo: 'proud', note: 'Confetti settles into quiet pride the next day.' },
  proud: { improvesTo: 'celebrating', worsensTo: 'happy', note: 'A milestone or homecoming turns pride into a party.' },
  happy: { improvesTo: 'proud', worsensTo: 'content', note: 'Meeting the goal on a 3+ day streak earns the proud face.' },
  content: { improvesTo: 'happy', worsensTo: 'worried', note: 'One lesson today lifts content to happy; a second rest day starts the worry.' },
  worried: { improvesTo: 'happy', worsensTo: 'sad', note: 'Any practice at all reassures the icon immediately.' },
  sad: { improvesTo: 'happy', worsensTo: 'angry', note: 'Returning skips straight back to happy; absence is never held against the learner.' },
  angry: { improvesTo: 'happy', worsensTo: 'sleeping', note: 'The stern face melts the moment a lesson starts; a month away and it dozes off instead.' },
  sleeping: { improvesTo: 'celebrating', worsensTo: null, note: 'Waking the icon after 90+ days is a homecoming celebration.' },
};

/** Static copy per mood; badge text is computed because it carries numbers. */
const MOOD_COPY: Readonly<Record<IconMood, { label: string; description: string }>> = {
  celebrating: { label: 'Celebrating', description: 'Confetti out: a milestone, a streak landmark, or a long-awaited return.' },
  proud: { label: 'Proud', description: 'Goal met on a real streak. The V stands a little taller.' },
  happy: { label: 'Happy', description: 'Practiced today and feeling good about it.' },
  content: { label: 'Content', description: 'All is well; a rest day or a not-yet-started today is perfectly fine.' },
  worried: { label: 'Worried', description: 'A couple of quiet days. The V is glancing at the door.' },
  sad: { label: 'Sad', description: 'Most of a week away. The V misses its learner.' },
  angry: { label: 'Stern', description: 'A week or more of slacking earns the playfully angry face.' },
  sleeping: { label: 'Sleeping', description: 'A month or more away: the V dozed off and dreams in vocabulary.' },
};

// ===== Core Logic =====

/** Path of the generated artwork for a mood. */
export function moodIconPath(mood: IconMood): string {
  return `/icons/mood-${mood}.svg`;
}

/** Sanitize a days/streak count: finite, whole, never negative. */
function cleanCount(value: number | undefined): number {
  if (value === undefined || !Number.isFinite(value)) return 0;
  return Math.max(0, Math.floor(value));
}

/**
 * The mood state algorithm. Order matters and mirrors MOOD_THRESHOLDS:
 * celebration first (homecoming, milestone, streak landmark with goal
 * met), then today's achievement, then the absence ladder
 * content -> worried -> sad -> angry -> sleeping.
 */
export function computeIconMood(input: IconMoodInput): IconMoodInfo {
  const daysInactive = cleanCount(input.daysInactive);
  const streak = cleanCount(input.streak);
  const goalMet = input.goalMet === true;
  // Practicing is an explicit signal (or implied by a met goal); merely
  // being present today with nothing done yet reads as content, below.
  const practicedToday = input.practicedToday === true || goalMet;

  let mood: IconMood;
  if ((input.justReturned && daysInactive >= HOMECOMING_MIN_DAYS)
    || input.milestoneReached
    || (goalMet && STREAK_MILESTONES.includes(streak))) {
    mood = 'celebrating';
  } else if (goalMet && streak >= PROUD_MIN_STREAK) {
    mood = 'proud';
  } else if (practicedToday || input.justReturned) {
    mood = 'happy';
  } else if (daysInactive <= 1) {
    mood = 'content';
  } else if (daysInactive <= 3) {
    mood = 'worried';
  } else if (daysInactive <= 6) {
    mood = 'sad';
  } else if (daysInactive <= 29) {
    mood = 'angry';
  } else {
    mood = 'sleeping';
  }

  const copy = MOOD_COPY[mood];
  return {
    mood,
    label: copy.label,
    description: copy.description,
    badgeText: badgeTextFor(mood, { daysInactive, streak, goalMet }),
    iconPath: moodIconPath(mood),
    ariaLabel: `Verbalyx icon, ${copy.label.toLowerCase()} mood`,
  };
}

/** Alias matching the module name; computeIconMood is canonical. */
export const iconMood = computeIconMood;
/** Alias in the style of the nudges engine's triggerForState. */
export const moodForState = computeIconMood;

/** Badge text per mood: numbers where they motivate, words where they comfort. */
export function badgeTextFor(
  mood: IconMood,
  facts: { daysInactive: number; streak: number; goalMet: boolean },
): string {
  switch (mood) {
    case 'celebrating':
      return facts.streak > 0 ? `${facts.streak}-day streak!` : 'Welcome back!';
    case 'proud':
      return `${facts.streak}-day streak`;
    case 'happy':
      return facts.goalMet ? 'Goal met' : 'Practiced today';
    case 'content':
      return facts.daysInactive === 1 ? 'Rest day' : 'Ready when you are';
    case 'worried':
      return `${facts.daysInactive} days away`;
    case 'sad':
      return 'Miss you';
    case 'angry':
      return 'Practice today?';
    case 'sleeping':
      return 'Zzz';
    default:
      return '';
  }
}

/** Direction of a mood change, for animating or narrating the transition. */
export function moodTransition(from: IconMood, to: IconMood): {
  direction: 'improved' | 'worsened' | 'same';
  steps: number;
  note: string;
} {
  const steps = MOOD_RANK[to] - MOOD_RANK[from];
  return {
    direction: steps > 0 ? 'improved' : steps < 0 ? 'worsened' : 'same',
    steps,
    note: MOOD_TRANSITIONS[from].note,
  };
}

/** Minimal document shape applyMoodFavicon needs; injectable for tests. */
export interface FaviconDocument {
  querySelector(selector: string): {
    getAttribute(name: string): string | null;
    setAttribute(name: string, value: string): void;
  } | null;
  createElement(tag: string): {
    setAttribute(name: string, value: string): void;
  };
  head: { appendChild(node: unknown): void };
}

/**
 * Swap the browser favicon to the mood artwork, creating the link element
 * when the page has none. Returns the previous href (so callers can
 * restore it), or null when there is no document (server rendering, tests
 * without a DOM) or no previous icon. Never throws: a favicon is garnish,
 * not a reason to break the app.
 */
export function applyMoodFavicon(
  mood: IconMood | IconMoodInfo,
  doc?: FaviconDocument,
): string | null {
  const moodName = typeof mood === 'string' ? mood : mood.mood;
  const target = doc ?? (typeof document !== 'undefined'
    ? (document as unknown as FaviconDocument)
    : undefined);
  if (!target) return null;
  try {
    const existing = target.querySelector('link[rel~="icon"]');
    if (existing) {
      const previous = existing.getAttribute('href');
      existing.setAttribute('href', moodIconPath(moodName));
      existing.setAttribute('type', 'image/svg+xml');
      return previous;
    }
    const link = target.createElement('link');
    link.setAttribute('rel', 'icon');
    link.setAttribute('type', 'image/svg+xml');
    link.setAttribute('href', moodIconPath(moodName));
    target.head.appendChild(link);
    return null;
  } catch {
    return null;
  }
}

/**
 * Set or clear the installed-app badge where the Badging API exists
 * (navigator.setAppBadge / clearAppBadge). Resolves false when the API is
 * unavailable; never throws and never pretends the badge was set.
 */
export async function applyMoodBadge(count: number): Promise<boolean> {
  try {
    const nav = typeof navigator !== 'undefined'
      ? (navigator as Navigator & {
          setAppBadge?: (contents?: number) => Promise<void>;
          clearAppBadge?: () => Promise<void>;
        })
      : undefined;
    if (!nav) return false;
    if (count > 0 && nav.setAppBadge) {
      await nav.setAppBadge(Math.floor(count));
      return true;
    }
    if (count <= 0 && nav.clearAppBadge) {
      await nav.clearAppBadge();
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

// ===== Exports =====
// (all public symbols are exported at their declarations above)
