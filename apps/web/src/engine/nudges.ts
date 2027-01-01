/**
 * Purpose: Playful push-notification ("nudge") engine for Verbalyx.
 *
 * The voice is the friendly, funny kind of reminder learners actually smile
 * at: "It would be a bummer to lose all that hard work, practice Spanish
 * today!" and, after a long absence, "Jerathel, is that really you?
 * Welcome back my friend!" Playful, warm, a little theatrical, and never
 * abusive guilt. No shaming, no threats, no fake urgency, no dark patterns.
 *
 * This module is pure TypeScript with no browser or network dependency, so
 * the same catalog, selection and scheduling rules can run in the web app,
 * in tests, and (mirrored) in the API's NotificationService. It decides
 * *what* would be sent and *when*; actual delivery (Web Push with VAPID
 * keys, or the in-app inbox) is the caller's job and is reported honestly
 * there. Nothing here pretends a notification was delivered.
 *
 * Relationship to engine/notifications.ts: that module shows the existing
 * local daily-goal reminder while the app is open. This module is the
 * richer catalog + planner that sits above it; it does not replace it.
 */

// ===== Imports =====
// (none: pure engine, intentionally dependency-free)

// ===== Constants =====

/** Milliseconds in one hour; named so cooldown math has no magic numbers. */
export const HOUR_MS = 60 * 60 * 1000;
/** Milliseconds in one day. */
export const DAY_MS = 24 * HOUR_MS;
/** Default local time a planned nudge aims for, when the learner has not chosen one. */
export const DEFAULT_PREFERRED_TIME = '18:30';
/** Default quiet hours: no nudges overnight unless the learner changes them. */
export const DEFAULT_QUIET_HOURS: QuietHours = { start: '22:00', end: '08:00' };
/** Default frequency caps: at most one nudge a day, four a week. Restraint is the feature. */
export const DEFAULT_MAX_PER_DAY = 1;
export const DEFAULT_MAX_PER_WEEK = 4;
/** Default planning horizon for nextNudge(), in days. */
export const DEFAULT_HORIZON_DAYS = 14;
/** Push titles longer than this get truncated by most platforms, so templates stay under it. */
export const MAX_TITLE_LENGTH = 60;
/** Push bodies longer than this get truncated by most platforms, so templates stay under it. */
export const MAX_BODY_LENGTH = 140;
/** A learner counts as "welcome back" material after this many days away. */
export const WELCOME_BACK_MIN_DAYS = 90;
/** Goal counts as "almost there" when this fraction (or less) of it remains. */
export const GOAL_ALMOST_REMAINING_FRACTION = 0.25;

/**
 * Tone guardrails, stated as data so tests and reviewers can enforce them.
 * Every template in the catalog must satisfy every rule; validateTemplate()
 * checks the machine-checkable ones and the test suite runs it over the
 * whole catalog.
 */
export const TONE_GUARDRAILS: readonly string[] = [
  'Playful and warm, never abusive: tease the situation, never the learner.',
  'No shaming words (lazy, stupid, worthless, pathetic, loser, failure).',
  'No threats: never imply progress, accounts or streaks will be deleted as punishment.',
  'No fake urgency: no invented deadlines, countdowns or "last chance" pressure.',
  'No guilt trips: missing a day is normal life, not a betrayal of the app.',
  'Always offer a small, doable next step (one short lesson) instead of a demand.',
  'Celebrate returns unconditionally, especially after 90+ days away.',
  'Respect opt-in, quiet hours and frequency caps; silence is a valid answer.',
];

/** Words and phrases that must never appear in a nudge, whatever the trigger. */
export const BANNED_PHRASES: readonly string[] = [
  'lazy', 'stupid', 'worthless', 'pathetic', 'loser', 'failure', 'you failed',
  'disappointed in you', 'ashamed', 'shame on you', 'guilt', 'we will delete',
  "we'll delete", 'last chance', 'or else', 'give up on you', 'you never',
  'what is wrong with you', "what's wrong with you", 'hopeless', 'useless',
];

/** Default per-trigger cooldowns (hours): how soon the same trigger may fire again. */
export const DEFAULT_COOLDOWN_HOURS: Readonly<Record<NudgeTrigger, number>> = {
  'streak-risk': 20,
  'inactive-1': 36,
  'inactive-3': 72,
  'inactive-7': 120,
  'inactive-30': 336, // two weeks
  'inactive-90': 720, // thirty days
  'inactive-180': 1440, // sixty days
  'inactive-365': 2160, // ninety days
  'welcome-back': 24 * 365, // a homecoming happens once, not on a loop
  'goal-almost': 20,
  league: 72,
  milestone: 24 * 365, // each milestone is celebrated once
};

// ===== Types / Interfaces =====

/** Every situation that may produce a nudge. Inactive buckets are "at least this many days away". */
export type NudgeTrigger =
  | 'streak-risk'
  | 'inactive-1'
  | 'inactive-3'
  | 'inactive-7'
  | 'inactive-30'
  | 'inactive-90'
  | 'inactive-180'
  | 'inactive-365'
  | 'welcome-back'
  | 'goal-almost'
  | 'league'
  | 'milestone';

/** All triggers, in catalog order. */
export const NUDGE_TRIGGERS: readonly NudgeTrigger[] = [
  'streak-risk', 'inactive-1', 'inactive-3', 'inactive-7', 'inactive-30',
  'inactive-90', 'inactive-180', 'inactive-365', 'welcome-back',
  'goal-almost', 'league', 'milestone',
];

/** The emotional register of a template; every register stays kind. */
export type NudgeTone = 'playful' | 'warm' | 'proud' | 'gentle';

/** One notification template. {name} {language} {streak} {daysAway} {xpToGoal} {league} {milestone} are substituted at render time. */
export interface NudgeTemplate {
  id: string;
  trigger: NudgeTrigger;
  title: string;
  body: string;
  tone: NudgeTone;
}

/** The learner facts a nudge may personalize with. Only what the learner already shared with the app. */
export interface LearnerState {
  /** First name for personalization; falls back to "friend" when unknown. */
  name?: string;
  /** Display name of the language being learned, e.g. "Spanish". */
  language?: string;
  /** Current streak in days. */
  streak?: number;
  /** Whole days since the learner last practiced. */
  daysAway?: number;
  /** Whether the learner already practiced today. */
  practicedToday?: boolean;
  /** XP earned today and today's goal, for goal-almost. */
  xpToday?: number;
  dailyGoalXp?: number;
  /** Current league display name, e.g. "Gold", for league nudges. */
  league?: string;
  /** A just-reached milestone label, e.g. "100-day streak", for milestone nudges. */
  milestone?: string;
  /** True on the session where the learner returns after an absence. */
  justReturned?: boolean;
}

/** A local-time window during which nudges must not fire. May wrap past midnight (22:00-08:00). */
export interface QuietHours {
  start: string; // "HH:MM" local
  end: string; // "HH:MM" local
}

/** Learner-controlled notification preferences. Opt-in is explicit and defaults off. */
export interface NudgePreferences {
  optedIn: boolean;
  quietHours: QuietHours;
  maxPerDay: number;
  maxPerWeek: number;
  /** Local "HH:MM" the planner aims for. */
  preferredTime: string;
  /** Triggers the learner switched off individually. */
  disabledTriggers?: readonly NudgeTrigger[];
  /** Per-trigger cooldown overrides, in hours. */
  cooldownHours?: Partial<Record<NudgeTrigger, number>>;
}

/** Default preferences: opted out until the learner says yes. */
export const DEFAULT_PREFERENCES: NudgePreferences = {
  optedIn: false,
  quietHours: DEFAULT_QUIET_HOURS,
  maxPerDay: DEFAULT_MAX_PER_DAY,
  maxPerWeek: DEFAULT_MAX_PER_WEEK,
  preferredTime: DEFAULT_PREFERRED_TIME,
  disabledTriggers: [],
};

/** One nudge that was actually sent (or is planned), used for caps, cooldowns and no-repeat selection. */
export interface NudgeHistoryEntry {
  trigger: NudgeTrigger;
  templateId: string;
  /** Epoch milliseconds when it was sent / is scheduled. */
  sentAt: number;
}

/** Why a scheduling decision came out the way it did. */
export type NudgeDecisionReason =
  | 'allowed'
  | 'opted-out'
  | 'trigger-disabled'
  | 'quiet-hours'
  | 'daily-cap'
  | 'weekly-cap'
  | 'cooldown';

export interface NudgeDecision {
  allowed: boolean;
  reason: NudgeDecisionReason;
  /** When blocked by quiet hours or cooldown, the earliest time it could fire. */
  deferUntil?: number;
}

/** A rendered, ready-to-deliver nudge. */
export interface RenderedNudge {
  trigger: NudgeTrigger;
  templateId: string;
  title: string;
  body: string;
  tone: NudgeTone;
}

/** A rendered nudge placed on the calendar by the planner. */
export interface ScheduledNudge extends RenderedNudge {
  /** Epoch milliseconds when it should be delivered. */
  scheduledAt: number;
  /** ISO-8601 rendering of scheduledAt, for APIs and logs. */
  scheduledAtIso: string;
}

// ===== Core Logic =====

/**
 * The template catalog. Written as [title, body, tone] rows per trigger and
 * expanded into NudgeTemplate objects with stable ids, so copy can be
 * reviewed as copy. Every trigger has several variants so learners do not
 * see the same joke twice in a row; selection is deterministic (see
 * pickTemplate) and never repeats the previous template for that trigger.
 */
const CATALOG_ROWS: Record<NudgeTrigger, ReadonlyArray<readonly [string, string, NudgeTone]>> = {
  'streak-risk': [
    ['Your {streak}-day streak says hi', 'It would be a bummer to lose all that hard work, practice {language} today!', 'playful'],
    ['{name}, the streak is holding its breath', 'Your {streak}-day {language} streak just needs one short lesson to keep breathing easy.', 'playful'],
    ['So close to another day', 'One tiny {language} lesson, {name}, and your {streak}-day streak lives to tell the tale.', 'warm'],
    ['The flame is flickering (politely)', 'No pressure, {name}: a five-minute {language} session keeps your {streak}-day streak glowing.', 'gentle'],
    ['Your future self sent a note', 'It says: "Thanks for the {language} lesson, {name}." Your {streak}-day streak agrees.', 'playful'],
    ['Streak check, {name}', '{streak} days of {language} is a lovely run. Fancy making it {streak} plus one?', 'warm'],
  ],
  'inactive-1': [
    ['Missed you yesterday, {name}', 'One day off is just a rest day. Your {language} words kept your seat warm.', 'warm'],
    ['The {language} words are gossiping', 'They say you will be back today, {name}. Prove the words right with one short lesson.', 'playful'],
    ['A gentle hello', 'No catch-up marathon needed, {name}. One small {language} lesson and you are rolling again.', 'gentle'],
    ['Your chair is still warm', 'Yesterday was busy, we get it. A quick {language} practice today keeps the habit cosy.', 'warm'],
    ['Knock knock, {name}', 'Who is there? Your {language} streak, hoping for a five-minute visit.', 'playful'],
    ['Rest day complete', 'Recharged, {name}? Your {language} path is right where you left it.', 'gentle'],
  ],
  'inactive-3': [
    ['Three days, {name}!', 'Your {language} vocabulary has started a small book club without you. Come reclaim your chair.', 'playful'],
    ['We saved you a seat', 'It has been {daysAway} days, {name}. One short {language} lesson and it will feel like home again.', 'warm'],
    ['The words miss your voice', 'Say a few {language} words out loud today, {name}. They have been practising their listening.', 'playful'],
    ['Small step, big comeback', 'No need to make up for {daysAway} days at once. One lesson, {name}, that is the whole plan.', 'gentle'],
    ['Your streak left a voicemail', 'It just says: "{language}, soon, please." Five minutes is plenty, {name}.', 'playful'],
    ['Still your language, {name}', '{daysAway} days away changes nothing. Your {language} progress is exactly where you left it.', 'warm'],
  ],
  'inactive-7': [
    ['A week already, {name}?', 'Your {language} words threw a tiny parade to welcome you back. One lesson to attend.', 'playful'],
    ['Seven days of mystery', 'Where did {name} go? The {language} path wonders. A short lesson solves the case.', 'playful'],
    ['We kept the light on', 'It has been {daysAway} days, {name}, and your {language} progress is patiently waiting, not judging.', 'warm'],
    ['Comeback season', 'Every great {language} story has a return chapter, {name}. Yours can start with five minutes.', 'warm'],
    ['Your vocabulary wrote a poem', 'It rhymes badly and misses you. Rescue it with one {language} lesson, {name}.', 'playful'],
    ['No homework debt here', 'You owe nothing for {daysAway} days away, {name}. Just pick up your {language} where it feels good.', 'gentle'],
  ],
  'inactive-30': [
    ['A month, {name}!', 'Your {language} words have been telling stories about you. Come give them a new chapter.', 'playful'],
    ['Long time, {name}', '{daysAway} days away and your {language} progress is still here, dusted off and ready.', 'warm'],
    ['The path remembers you', 'One short {language} lesson is all a comeback needs, {name}. We will handle the confetti.', 'playful'],
    ['Life happens, languages wait', 'Busy month, {name}? Your {language} kept your place without a single complaint.', 'gentle'],
    ['Your future fluency called', 'It is still on the line, {name}, and it speaks {language}. Five minutes reconnects you.', 'playful'],
    ['Pick it back up, gently', 'Start with the easy wins, {name}. A review lesson in {language} feels surprisingly good.', 'gentle'],
  ],
  'inactive-90': [
    ['Is that really you, {name}?', 'Three months away and your {language} words still remember your name. Come say hello.', 'playful'],
    ['A familiar face!', 'It has been {daysAway} days, {name}. Your {language} path kept your bookmark exactly in place.', 'warm'],
    ['The reunion tour begins', 'One short {language} lesson, {name}, and the band is back together.', 'playful'],
    ['No explaining needed', 'Life took you elsewhere for a while, {name}. Your {language} is simply glad you are back.', 'gentle'],
    ['Your progress kept the porch light on', '{daysAway} days later, everything you built in {language} is still yours, {name}.', 'warm'],
    ['Welcome-back warm-up', 'Start soft, {name}: a review lesson shakes off the {language} cobwebs in minutes.', 'gentle'],
  ],
  'inactive-180': [
    ['Half a year, {name}!', 'Your {language} vocabulary aged like a fine story. Come hear how it ends, one lesson at a time.', 'playful'],
    ['Still rooting for you', '{daysAway} days away changes nothing, {name}. Your {language} progress waited without a fuss.', 'warm'],
    ['The legend returns?', 'The {language} path has been telling new learners about you, {name}. Time for a cameo.', 'playful'],
    ['Whenever you are ready', 'No rush at all, {name}. When {language} calls again, we will be here.', 'gentle'],
    ['Your bookmark held', 'Six months on, your place in {language} is saved, {name}. One small lesson reopens the book.', 'warm'],
    ['Old friends, {name}', 'You and {language} go way back. Old friends can always pick up mid-sentence.', 'warm'],
  ],
  'inactive-365': [
    ['A whole year, {name}!', 'Your {language} words kept a candle lit. Come see how much you still remember.', 'playful'],
    ['Anniversary edition', '{daysAway} days since your last lesson, {name}, and your progress is still safely yours.', 'warm'],
    ['The comeback of the year', 'Literally, {name}. One short {language} lesson starts the sequel.', 'playful'],
    ['Still here, still yours', 'However long it has been, {name}, your {language} journey resumes whenever you say so.', 'gentle'],
    ['You might surprise yourself', 'A year away and some {language} will still feel familiar, {name}. Try a gentle review.', 'warm'],
    ['New year, old friend', 'Your {language} path missed you, {name}. Five minutes is a fine way to catch up.', 'playful'],
  ],
  'welcome-back': [
    ['Welcome back, {name}!', '{name}, is that really you? Welcome back my friend!', 'warm'],
    ['The prodigal learner returns', 'We kept your {language} seat, your progress and the good snacks, {name}. Welcome home.', 'playful'],
    ['Look who it is!', '{daysAway} days away and back like a plot twist, {name}. Your {language} missed you.', 'playful'],
    ['Home again, {name}', 'No catch-up pressure at all. One easy {language} win to celebrate being back.', 'gentle'],
    ['We never stopped believing', 'Welcome back, {name}. Your {language} words did a little happy dance just now.', 'warm'],
    ['Encore, {name}!', 'The {language} stage is yours again. Start with a favourite lesson and enjoy it.', 'proud'],
  ],
  'goal-almost': [
    ['So close, {name}!', 'Only {xpToGoal} XP between you and today\'s {language} goal. One short lesson does it.', 'playful'],
    ['The finish line is waving', '{xpToGoal} XP to go, {name}. Your {language} goal is basically already yours.', 'warm'],
    ['Almost there', 'A five-minute {language} session, {name}, and today\'s goal is officially in the bag.', 'gentle'],
    ['One lesson from glory', 'Well, goal-glory, {name}: {xpToGoal} XP left in {language} today. You have got this.', 'playful'],
    ['Your goal can taste it', 'Just {xpToGoal} XP, {name}. Finish strong in {language} and enjoy the checkmark.', 'proud'],
    ['Tiny gap, big satisfaction', '{xpToGoal} XP is all that stands between you and a completed {language} day, {name}.', 'warm'],
  ],
  league: [
    ['League news, {name}', 'Your {league} league table is shifting. One {language} lesson keeps your spot comfy.', 'playful'],
    ['The {league} league stirs', 'Rivals are practising, {name}. A short {language} session answers in kind.', 'playful'],
    ['Hold your ground, kindly', 'You are doing well in {league}, {name}. A little {language} today protects the position.', 'warm'],
    ['Promotion is in the air', 'Keep the {language} lessons coming, {name}, and {league} might not hold you much longer.', 'proud'],
    ['Friendly rivalry update', 'Someone in your {league} league just practised {language}. Your move, {name}, whenever ready.', 'gentle'],
    ['League week, {name}', 'A few {language} minutes today keeps your {league} week on a happy trajectory.', 'warm'],
  ],
  milestone: [
    ['Milestone unlocked, {name}!', '{milestone}. That is real, earned progress in {language}. Take a bow.', 'proud'],
    ['Look at you go', '{milestone}, {name}. Past you would be thrilled with present you.', 'proud'],
    ['Confetti, officially', 'You reached {milestone} in {language}, {name}. We checked twice because it is that good.', 'playful'],
    ['A moment worth marking', '{milestone}. Small lessons, stacked daily, built this, {name}.', 'warm'],
    ['Hall of fame material', '{name}, {milestone} is no small thing. Your {language} future just got brighter.', 'proud'],
    ['Celebrate properly', 'You earned {milestone}, {name}. One more {language} lesson today makes it a party.', 'playful'],
  ],
};

/** The full catalog as template objects with stable, trigger-prefixed ids. */
export const NUDGE_TEMPLATES: readonly NudgeTemplate[] = NUDGE_TRIGGERS.flatMap((trigger) =>
  CATALOG_ROWS[trigger].map(([title, body, tone], index) => ({
    id: `${trigger}-${index + 1}`,
    trigger,
    title,
    body,
    tone,
  })),
);

/** Templates for one trigger, in catalog order. */
export function templatesForTrigger(trigger: NudgeTrigger): NudgeTemplate[] {
  return NUDGE_TEMPLATES.filter((template) => template.trigger === trigger);
}

/**
 * Machine-checkable tone guardrails for one template: banned phrases and
 * platform length limits. Returns the list of violations (empty = clean).
 * The subjective rules in TONE_GUARDRAILS are for human review; these are
 * the ones a test can enforce over the whole catalog forever.
 */
export function validateTemplate(template: NudgeTemplate): string[] {
  const violations: string[] = [];
  const haystack = `${template.title} ${template.body}`.toLowerCase();
  for (const phrase of BANNED_PHRASES) {
    if (haystack.includes(phrase)) violations.push(`banned phrase "${phrase}"`);
  }
  if (template.title.length > MAX_TITLE_LENGTH) violations.push('title too long');
  if (template.body.length > MAX_BODY_LENGTH) violations.push('body too long');
  if (!template.title.trim() || !template.body.trim()) violations.push('empty title or body');
  return violations;
}

/** FNV-1a string hash: tiny, stable across runs and platforms, no randomness. */
export function hashSeed(seed: string): number {
  let hash = 0x811c9dc5; // FNV offset basis
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193); // FNV prime
  }
  return hash >>> 0; // unsigned 32-bit
}

/**
 * Deterministically pick a template for a trigger from a seed string
 * (typically learner id + date + trigger, so the same learner sees the
 * same pick if the planner re-runs, but different days rotate copy).
 * If the hash lands on the previously used template, step to the next one
 * so the same joke never lands twice in a row.
 */
export function pickTemplate(
  trigger: NudgeTrigger,
  seed: string,
  lastTemplateId?: string,
): NudgeTemplate {
  const options = templatesForTrigger(trigger);
  if (options.length === 0) throw new Error(`No nudge templates for trigger ${trigger}`);
  let index = hashSeed(`${seed}:${trigger}`) % options.length;
  if (options.length > 1 && options[index].id === lastTemplateId) {
    index = (index + 1) % options.length;
  }
  return options[index];
}

/** Substitute personalization placeholders, with kind fallbacks for unknown facts. */
export function renderTemplate(template: NudgeTemplate, state: LearnerState): RenderedNudge {
  const values: Record<string, string> = {
    name: state.name?.trim() || 'friend',
    language: state.language?.trim() || 'your language',
    streak: String(Math.max(0, Math.floor(state.streak ?? 0))),
    daysAway: String(Math.max(0, Math.floor(state.daysAway ?? 0))),
    xpToGoal: String(Math.max(0, Math.ceil((state.dailyGoalXp ?? 0) - (state.xpToday ?? 0)))),
    league: state.league?.trim() || 'your league',
    milestone: state.milestone?.trim() || 'a new milestone',
  };
  const fill = (text: string): string => {
    const filled = text.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
    // A fallback "friend" at the start of a sentence reads better capitalized.
    return filled.startsWith('friend') ? `Friend${filled.slice('friend'.length)}` : filled;
  };
  return {
    trigger: template.trigger,
    templateId: template.id,
    title: fill(template.title),
    body: fill(template.body),
    tone: template.tone,
  };
}

/** Convenience: pick deterministically and render in one call. */
export function renderNudge(
  trigger: NudgeTrigger,
  state: LearnerState,
  seed: string,
  lastTemplateId?: string,
): RenderedNudge {
  return renderTemplate(pickTemplate(trigger, seed, lastTemplateId), state);
}

/** Minutes since local midnight for an "HH:MM" string, or null when malformed. */
export function parseTimeToMinutes(time: string): number | null {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(time.trim());
  return match ? Number(match[1]) * 60 + Number(match[2]) : null;
}

/**
 * Is `now` inside the quiet window? Handles windows that wrap past
 * midnight (22:00-08:00) and degenerate windows (start === end means
 * quiet all day, the safest reading of that configuration).
 */
export function isQuietTime(now: Date, quiet: QuietHours): boolean {
  const start = parseTimeToMinutes(quiet.start);
  const end = parseTimeToMinutes(quiet.end);
  if (start === null || end === null) return false; // malformed config must not silence everything
  const minutes = now.getHours() * 60 + now.getMinutes();
  if (start === end) return true;
  return start < end
    ? minutes >= start && minutes < end
    : minutes >= start || minutes < end;
}

/** The next moment quiet hours end, at or after `now`. Returns `now` itself when not quiet. */
export function quietHoursEnd(now: Date, quiet: QuietHours): Date {
  if (!isQuietTime(now, quiet)) return new Date(now.getTime());
  const end = parseTimeToMinutes(quiet.end);
  if (end === null) return new Date(now.getTime());
  const result = new Date(now.getFullYear(), now.getMonth(), now.getDate(),
    Math.floor(end / 60), end % 60, 0, 0);
  if (result.getTime() <= now.getTime()) result.setDate(result.getDate() + 1);
  return result;
}

/** Cooldown for a trigger, honouring learner overrides over the defaults. */
export function cooldownHoursFor(trigger: NudgeTrigger, prefs: NudgePreferences): number {
  return prefs.cooldownHours?.[trigger] ?? DEFAULT_COOLDOWN_HOURS[trigger];
}

/**
 * The scheduling decision for one trigger at one moment: opt-in first,
 * then per-trigger opt-out, quiet hours, frequency caps (calendar day and
 * rolling seven days), and finally the per-trigger cooldown. Pure: the
 * caller supplies history, so tests need no clock or storage mocks.
 */
export function schedulingDecision(input: {
  trigger: NudgeTrigger;
  now: Date;
  preferences: NudgePreferences;
  history: readonly NudgeHistoryEntry[];
}): NudgeDecision {
  const { trigger, now, preferences: prefs, history } = input;
  if (!prefs.optedIn) return { allowed: false, reason: 'opted-out' };
  if (prefs.disabledTriggers?.includes(trigger)) return { allowed: false, reason: 'trigger-disabled' };
  if (isQuietTime(now, prefs.quietHours)) {
    return { allowed: false, reason: 'quiet-hours', deferUntil: quietHoursEnd(now, prefs.quietHours).getTime() };
  }
  const sameDay = history.filter((entry) => {
    const sent = new Date(entry.sentAt);
    return sent.getFullYear() === now.getFullYear()
      && sent.getMonth() === now.getMonth()
      && sent.getDate() === now.getDate();
  }).length;
  if (sameDay >= Math.max(0, prefs.maxPerDay)) return { allowed: false, reason: 'daily-cap' };
  const lastWeek = history.filter(
    (entry) => entry.sentAt > now.getTime() - 7 * DAY_MS && entry.sentAt <= now.getTime(),
  ).length;
  if (lastWeek >= Math.max(0, prefs.maxPerWeek)) return { allowed: false, reason: 'weekly-cap' };
  const lastSameTrigger = history
    .filter((entry) => entry.trigger === trigger)
    .reduce((latest, entry) => Math.max(latest, entry.sentAt), Number.NEGATIVE_INFINITY);
  const cooldownMs = cooldownHoursFor(trigger, prefs) * HOUR_MS;
  if (Number.isFinite(lastSameTrigger) && now.getTime() - lastSameTrigger < cooldownMs) {
    return { allowed: false, reason: 'cooldown', deferUntil: lastSameTrigger + cooldownMs };
  }
  return { allowed: true, reason: 'allowed' };
}

/** Inactive bucket for a days-away count: the largest bucket reached, or null when active today. */
export function inactiveTriggerFor(daysAway: number): NudgeTrigger | null {
  if (daysAway >= 365) return 'inactive-365';
  if (daysAway >= 180) return 'inactive-180';
  if (daysAway >= 90) return 'inactive-90';
  if (daysAway >= 30) return 'inactive-30';
  if (daysAway >= 7) return 'inactive-7';
  if (daysAway >= 3) return 'inactive-3';
  if (daysAway >= 1) return 'inactive-1';
  return null;
}

/**
 * Candidate triggers for a learner state, highest priority first:
 * a homecoming or milestone is celebrated before anything is asked of the
 * learner; an almost-met goal beats a streak warning; absence buckets
 * apply when the learner has been away; league is the gentlest nudge.
 */
export function candidateTriggers(state: LearnerState): NudgeTrigger[] {
  const daysAway = Math.max(0, Math.floor(state.daysAway ?? 0));
  const candidates: NudgeTrigger[] = [];
  if (state.justReturned && daysAway >= WELCOME_BACK_MIN_DAYS) candidates.push('welcome-back');
  if (state.milestone) candidates.push('milestone');
  const goal = state.dailyGoalXp ?? 0;
  const xpToday = state.xpToday ?? 0;
  if (goal > 0 && xpToday > 0 && xpToday < goal
    && goal - xpToday <= Math.ceil(goal * GOAL_ALMOST_REMAINING_FRACTION)) {
    candidates.push('goal-almost');
  }
  if ((state.streak ?? 0) >= 2 && !state.practicedToday && daysAway === 0) {
    candidates.push('streak-risk');
  }
  const inactive = inactiveTriggerFor(daysAway);
  if (inactive && !state.justReturned) candidates.push(inactive);
  if (state.league && daysAway === 0 && !state.practicedToday) candidates.push('league');
  return candidates;
}

/** The single best trigger for a state right now, or null when no nudge fits. */
export function triggerForState(state: LearnerState): NudgeTrigger | null {
  return candidateTriggers(state)[0] ?? null;
}

/**
 * Plan the coming nudges: simulate the next `horizonDays` days assuming
 * the learner stays away (the pessimistic case a planner must handle),
 * placing at most the capped number of nudges at the preferred local time,
 * outside quiet hours, honouring cooldowns and never repeating the last
 * template used for a trigger. Event triggers (welcome-back, milestone,
 * goal-almost, league, streak-risk) only make sense today; absence
 * buckets advance as the projected days-away grows. Returns an empty list
 * when the learner has not opted in: no plan, no nudges, no exceptions.
 */
export function nextNudge(input: {
  state: LearnerState;
  preferences: NudgePreferences;
  history?: readonly NudgeHistoryEntry[];
  now?: Date;
  horizonDays?: number;
  /** Seed for deterministic template selection; typically the learner id. */
  seed?: string;
}): ScheduledNudge[] {
  const { state, preferences: prefs } = input;
  const now = input.now ?? new Date();
  const horizon = Math.max(1, Math.floor(input.horizonDays ?? DEFAULT_HORIZON_DAYS));
  const seed = input.seed ?? state.name ?? 'verbalyx-learner';
  if (!prefs.optedIn) return [];

  const planned: ScheduledNudge[] = [];
  const history: NudgeHistoryEntry[] = [...(input.history ?? [])];
  const preferred = parseTimeToMinutes(prefs.preferredTime)
    ?? parseTimeToMinutes(DEFAULT_PREFERRED_TIME)!;

  for (let offset = 0; offset < horizon; offset += 1) {
    // Project the learner state forward: each simulated day adds a day away,
    // and today's events (goal, league, streak, homecoming) expire after day 0.
    const projected: LearnerState = offset === 0
      ? state
      : {
          ...state,
          daysAway: Math.max(0, Math.floor(state.daysAway ?? 0)) + offset,
          practicedToday: false,
          xpToday: 0,
          milestone: undefined,
          justReturned: false,
          league: undefined,
        };
    const candidates = candidateTriggers(projected);
    if (candidates.length === 0) continue;

    // Aim for the preferred local time; today, never schedule into the past.
    const slot = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset,
      Math.floor(preferred / 60), preferred % 60, 0, 0);
    if (offset === 0 && slot.getTime() < now.getTime()) slot.setTime(now.getTime());
    // A slot inside quiet hours slides to the moment quiet hours end.
    const when = quietHoursEnd(slot, prefs.quietHours);
    // A slide past the horizon (or into a later simulated day already
    // covered) is fine: caps and cooldowns below still arbitrate.
    if (when.getTime() > now.getTime() + horizon * DAY_MS) continue;

    for (const trigger of candidates) {
      const decision = schedulingDecision({ trigger, now: when, preferences: prefs, history });
      if (!decision.allowed) continue;
      const lastTemplateId = [...history].reverse()
        .find((entry) => entry.trigger === trigger)?.templateId;
      const rendered = renderNudge(
        trigger,
        { ...projected, daysAway: Math.max(0, Math.floor(projected.daysAway ?? 0)) },
        `${seed}:${when.toISOString().slice(0, 10)}`,
        lastTemplateId,
      );
      const scheduled: ScheduledNudge = {
        ...rendered,
        scheduledAt: when.getTime(),
        scheduledAtIso: when.toISOString(),
      };
      planned.push(scheduled);
      history.push({ trigger, templateId: rendered.templateId, sentAt: when.getTime() });
      break; // one nudge per simulated day at most; caps may allow fewer
    }
  }
  return planned.sort((a, b) => a.scheduledAt - b.scheduledAt);
}

/** Alias with a planner-flavoured name; nextNudge is the canonical entry point. */
export const planNudges = nextNudge;

// ===== Exports =====
// (all public symbols are exported at their declarations above)
