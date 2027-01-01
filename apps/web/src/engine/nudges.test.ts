/**
 * Purpose: Tests for the playful nudge engine: catalog tone guardrails,
 * deterministic no-repeat selection, personalization, scheduling decisions
 * (opt-in, quiet hours, caps, cooldowns) and the nextNudge planner.
 */
import { describe, expect, it } from 'vitest';
import {
  DEFAULT_PREFERENCES, NUDGE_TEMPLATES, NUDGE_TRIGGERS, candidateTriggers,
  hashSeed, inactiveTriggerFor, isQuietTime, nextNudge, pickTemplate,
  quietHoursEnd, renderNudge, renderTemplate, schedulingDecision,
  templatesForTrigger, triggerForState, validateTemplate,
  type LearnerState, type NudgeHistoryEntry, type NudgePreferences,
} from './nudges';

const OPTED_IN: NudgePreferences = { ...DEFAULT_PREFERENCES, optedIn: true };
// A Wednesday evening, outside default quiet hours (22:00-08:00).
const EVENING = new Date(2026, 0, 7, 18, 30, 0, 0);

describe('template catalog', () => {
  it('has many templates for every trigger', () => {
    for (const trigger of NUDGE_TRIGGERS) {
      expect(templatesForTrigger(trigger).length, trigger).toBeGreaterThanOrEqual(5);
    }
    expect(NUDGE_TEMPLATES.length).toBeGreaterThanOrEqual(60);
  });

  it('has unique template ids', () => {
    const ids = NUDGE_TEMPLATES.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('every template passes the tone guardrails', () => {
    for (const template of NUDGE_TEMPLATES) {
      expect(validateTemplate(template), template.id).toEqual([]);
    }
  });

  it('includes the exact streak-risk style example', () => {
    const rendered = templatesForTrigger('streak-risk').map((t) =>
      renderTemplate(t, { name: 'Jerathel', language: 'Spanish', streak: 12 }));
    expect(rendered.map((r) => r.body)).toContain(
      'It would be a bummer to lose all that hard work, practice Spanish today!',
    );
  });

  it('includes the exact welcome-back style example', () => {
    const rendered = templatesForTrigger('welcome-back').map((t) =>
      renderTemplate(t, { name: 'Jerathel', language: 'Spanish', daysAway: 200 }));
    expect(rendered.map((r) => r.body)).toContain(
      'Jerathel, is that really you? Welcome back my friend!',
    );
  });

  it('validateTemplate catches abusive copy', () => {
    const bad = {
      id: 'x', trigger: 'inactive-7' as const, tone: 'playful' as const,
      title: 'Hey lazy learner', body: 'We will delete your progress, last chance!',
    };
    const violations = validateTemplate(bad);
    expect(violations.length).toBeGreaterThanOrEqual(3);
  });
});

describe('personalization', () => {
  it('substitutes name, language, streak and daysAway', () => {
    const template = templatesForTrigger('inactive-30')
      .find((t) => t.body.includes('{daysAway}'))!;
    const rendered = renderTemplate(template,
      { name: 'Jerathel', language: 'French', streak: 4, daysAway: 30 });
    expect(rendered.body).toContain('30');
    expect(rendered.body).not.toMatch(/\{\w+\}/);
  });

  it('falls back kindly when facts are unknown', () => {
    const rendered = renderNudge('welcome-back', {}, 'seed');
    expect(rendered.title + rendered.body).not.toMatch(/\{\w+\}/);
    expect(rendered.title + rendered.body).toMatch(/friend/i);
  });

  it('capitalizes the friend fallback at sentence start', () => {
    const template = {
      id: 't', trigger: 'inactive-1' as const, tone: 'warm' as const,
      title: 'Hi', body: '{name}, welcome back!',
    };
    expect(renderTemplate(template, {}).body).toBe('Friend, welcome back!');
    expect(renderTemplate(template, { name: 'Jerathel' }).body).toBe('Jerathel, welcome back!');
  });

  it('renders xpToGoal, league and milestone', () => {
    const goal = renderNudge('goal-almost',
      { name: 'Jerathel', language: 'Spanish', xpToday: 40, dailyGoalXp: 50 }, 's');
    expect(goal.body).toContain('10');
    const league = templatesForTrigger('league')
      .map((t) => renderTemplate(t, { name: 'Jerathel', language: 'Spanish', league: 'Gold' }));
    expect(league.some((r) => (r.title + r.body).includes('Gold'))).toBe(true);
    const milestone = templatesForTrigger('milestone')
      .map((t) => renderTemplate(t, { name: 'Jerathel', language: 'Spanish', milestone: '100-day streak' }));
    expect(milestone.every((r) => (r.title + r.body).includes('100-day streak'))).toBe(true);
  });
});

describe('deterministic selection', () => {
  it('hashSeed is stable and seed-sensitive', () => {
    expect(hashSeed('jerathel')).toBe(hashSeed('jerathel'));
    expect(hashSeed('jerathel')).not.toBe(hashSeed('someone-else'));
  });

  it('same seed picks the same template; different seeds rotate', () => {
    const first = pickTemplate('inactive-7', 'learner-1:2026-01-07');
    expect(pickTemplate('inactive-7', 'learner-1:2026-01-07').id).toBe(first.id);
    const picks = new Set(
      Array.from({ length: 30 }, (_, i) => pickTemplate('inactive-7', `learner-${i}`).id),
    );
    expect(picks.size).toBeGreaterThan(1);
  });

  it('never repeats the previous template for the trigger', () => {
    for (const trigger of NUDGE_TRIGGERS) {
      for (let i = 0; i < 40; i += 1) {
        const seed = `learner-${i}:2026-01-07`;
        const natural = pickTemplate(trigger, seed);
        const avoiding = pickTemplate(trigger, seed, natural.id);
        expect(avoiding.id, `${trigger} ${seed}`).not.toBe(natural.id);
      }
    }
  });
});

describe('trigger derivation', () => {
  it('maps days away to the largest inactive bucket reached', () => {
    expect(inactiveTriggerFor(0)).toBeNull();
    expect(inactiveTriggerFor(1)).toBe('inactive-1');
    expect(inactiveTriggerFor(2)).toBe('inactive-1');
    expect(inactiveTriggerFor(3)).toBe('inactive-3');
    expect(inactiveTriggerFor(6)).toBe('inactive-3');
    expect(inactiveTriggerFor(7)).toBe('inactive-7');
    expect(inactiveTriggerFor(29)).toBe('inactive-7');
    expect(inactiveTriggerFor(30)).toBe('inactive-30');
    expect(inactiveTriggerFor(90)).toBe('inactive-90');
    expect(inactiveTriggerFor(180)).toBe('inactive-180');
    expect(inactiveTriggerFor(365)).toBe('inactive-365');
    expect(inactiveTriggerFor(900)).toBe('inactive-365');
  });

  it('welcome-back outranks everything on a 90+ day return', () => {
    const state: LearnerState = {
      name: 'Jerathel', language: 'Spanish', daysAway: 200, justReturned: true,
      milestone: 'returning learner', streak: 0,
    };
    expect(triggerForState(state)).toBe('welcome-back');
  });

  it('a short return is not a welcome-back event', () => {
    expect(candidateTriggers({ daysAway: 10, justReturned: true })).not.toContain('welcome-back');
    expect(candidateTriggers({ daysAway: 10, justReturned: true })).not.toContain('inactive-7');
  });

  it('goal-almost only when close but not met', () => {
    expect(triggerForState({ xpToday: 45, dailyGoalXp: 50, daysAway: 0 })).toBe('goal-almost');
    expect(triggerForState({ xpToday: 10, dailyGoalXp: 50, daysAway: 0 })).toBeNull();
    expect(triggerForState({ xpToday: 50, dailyGoalXp: 50, daysAway: 0 })).toBeNull();
    expect(triggerForState({ xpToday: 0, dailyGoalXp: 50, daysAway: 0 })).toBeNull();
  });

  it('streak-risk needs a streak worth saving and no practice today', () => {
    expect(triggerForState({ streak: 12, daysAway: 0, practicedToday: false })).toBe('streak-risk');
    expect(triggerForState({ streak: 12, daysAway: 0, practicedToday: true })).toBeNull();
    expect(triggerForState({ streak: 1, daysAway: 0, practicedToday: false })).toBeNull();
  });

  it('milestone and league candidates', () => {
    expect(triggerForState({ milestone: '30-day streak', daysAway: 0 })).toBe('milestone');
    expect(triggerForState({ league: 'Gold', daysAway: 0, practicedToday: false })).toBe('league');
  });
});

describe('quiet hours', () => {
  const quiet = { start: '22:00', end: '08:00' };
  it('handles the midnight wrap', () => {
    expect(isQuietTime(new Date(2026, 0, 7, 23, 0), quiet)).toBe(true);
    expect(isQuietTime(new Date(2026, 0, 7, 3, 0), quiet)).toBe(true);
    expect(isQuietTime(new Date(2026, 0, 7, 8, 0), quiet)).toBe(false);
    expect(isQuietTime(new Date(2026, 0, 7, 21, 59), quiet)).toBe(false);
    expect(isQuietTime(new Date(2026, 0, 7, 12, 0), quiet)).toBe(false);
  });

  it('handles a same-day window and degenerate config', () => {
    expect(isQuietTime(new Date(2026, 0, 7, 13, 0), { start: '12:00', end: '14:00' })).toBe(true);
    expect(isQuietTime(new Date(2026, 0, 7, 15, 0), { start: '12:00', end: '14:00' })).toBe(false);
    expect(isQuietTime(new Date(2026, 0, 7, 15, 0), { start: '09:00', end: '09:00' })).toBe(true);
    expect(isQuietTime(new Date(2026, 0, 7, 15, 0), { start: 'bogus', end: '08:00' })).toBe(false);
  });

  it('quietHoursEnd lands on the next window end', () => {
    const end = quietHoursEnd(new Date(2026, 0, 7, 23, 30), quiet);
    expect(end.getDate()).toBe(8);
    expect(end.getHours()).toBe(8);
    const sameMorning = quietHoursEnd(new Date(2026, 0, 7, 3, 0), quiet);
    expect(sameMorning.getDate()).toBe(7);
    expect(sameMorning.getHours()).toBe(8);
    const notQuiet = new Date(2026, 0, 7, 12, 0);
    expect(quietHoursEnd(notQuiet, quiet).getTime()).toBe(notQuiet.getTime());
  });
});

describe('schedulingDecision', () => {
  const base = { trigger: 'inactive-7' as const, now: EVENING, history: [] as NudgeHistoryEntry[] };

  it('opt-in is required; default preferences are opted out', () => {
    expect(schedulingDecision({ ...base, preferences: DEFAULT_PREFERENCES }).reason).toBe('opted-out');
    expect(schedulingDecision({ ...base, preferences: OPTED_IN }).allowed).toBe(true);
  });

  it('per-trigger opt-out is honoured', () => {
    const prefs = { ...OPTED_IN, disabledTriggers: ['inactive-7' as const] };
    expect(schedulingDecision({ ...base, preferences: prefs }).reason).toBe('trigger-disabled');
  });

  it('quiet hours block and defer to the window end', () => {
    const decision = schedulingDecision({
      ...base, now: new Date(2026, 0, 7, 23, 0), preferences: OPTED_IN,
    });
    expect(decision.reason).toBe('quiet-hours');
    expect(new Date(decision.deferUntil!).getHours()).toBe(8);
  });

  it('daily cap blocks a second nudge the same day', () => {
    const history = [{ trigger: 'league' as const, templateId: 'league-1', sentAt: EVENING.getTime() - 3600_000 }];
    expect(schedulingDecision({ ...base, preferences: OPTED_IN, history }).reason).toBe('daily-cap');
  });

  it('weekly cap blocks beyond maxPerWeek in a rolling week', () => {
    const history = [1, 2, 3, 4].map((days) => ({
      trigger: 'league' as const, templateId: `league-${days}`,
      sentAt: EVENING.getTime() - days * 24 * 3600_000,
    }));
    expect(schedulingDecision({ ...base, preferences: OPTED_IN, history }).reason).toBe('weekly-cap');
    // Entries older than a week no longer count.
    const old = history.map((h) => ({ ...h, sentAt: h.sentAt - 7 * 24 * 3600_000 }));
    expect(schedulingDecision({ ...base, preferences: OPTED_IN, history: old }).allowed).toBe(true);
  });

  it('per-trigger cooldown blocks and reports when it lifts', () => {
    const history = [{
      trigger: 'inactive-7' as const, templateId: 'inactive-7-1',
      sentAt: EVENING.getTime() - 24 * 3600_000,
    }];
    const prefs = { ...OPTED_IN, maxPerDay: 5, maxPerWeek: 20 };
    const decision = schedulingDecision({ ...base, preferences: prefs, history });
    expect(decision.reason).toBe('cooldown');
    expect(decision.deferUntil).toBeGreaterThan(EVENING.getTime());
    // A learner override can shorten the cooldown.
    const relaxed = { ...prefs, cooldownHours: { 'inactive-7': 12 } };
    expect(schedulingDecision({ ...base, preferences: relaxed, history }).allowed).toBe(true);
  });
});

describe('nextNudge planner', () => {
  const state: LearnerState = {
    name: 'Jerathel', language: 'Spanish', streak: 12, daysAway: 0, practicedToday: false,
  };

  it('plans nothing without opt-in', () => {
    expect(nextNudge({ state, preferences: DEFAULT_PREFERENCES, now: EVENING })).toEqual([]);
  });

  it('plans a streak-risk nudge today, then absence buckets as days pass', () => {
    const plan = nextNudge({ state, preferences: OPTED_IN, now: EVENING, horizonDays: 14 });
    expect(plan.length).toBeGreaterThan(0);
    expect(plan[0].trigger).toBe('streak-risk');
    expect(plan[0].scheduledAt).toBeGreaterThanOrEqual(EVENING.getTime());
    const triggers = plan.map((p) => p.trigger);
    expect(triggers).toContain('inactive-1');
    expect(triggers).toContain('inactive-3');
    // Sorted, personalized, and rendered without leftover placeholders.
    const times = plan.map((p) => p.scheduledAt);
    expect(times).toEqual([...times].sort((a, b) => a - b));
    for (const nudge of plan) {
      expect(nudge.title + nudge.body).not.toMatch(/\{\w+\}/);
      expect(nudge.scheduledAtIso).toBe(new Date(nudge.scheduledAt).toISOString());
    }
  });

  it('respects the weekly cap across the horizon', () => {
    const plan = nextNudge({ state, preferences: OPTED_IN, now: EVENING, horizonDays: 14 });
    for (const nudge of plan) {
      const inWeek = plan.filter(
        (p) => p.scheduledAt > nudge.scheduledAt - 7 * 24 * 3600_000
          && p.scheduledAt <= nudge.scheduledAt,
      );
      expect(inWeek.length).toBeLessThanOrEqual(OPTED_IN.maxPerWeek);
    }
  });

  it('never schedules inside quiet hours', () => {
    const lateNight = new Date(2026, 0, 7, 23, 45);
    const plan = nextNudge({
      state: { ...state, daysAway: 5, practicedToday: false },
      preferences: OPTED_IN, now: lateNight, horizonDays: 10,
    });
    for (const nudge of plan) {
      expect(isQuietTime(new Date(nudge.scheduledAt), OPTED_IN.quietHours)).toBe(false);
    }
  });

  it('a long-absence return plans exactly one welcome-back', () => {
    const plan = nextNudge({
      state: { name: 'Jerathel', language: 'Spanish', daysAway: 200, justReturned: true },
      preferences: OPTED_IN, now: EVENING, horizonDays: 14,
    });
    expect(plan.filter((p) => p.trigger === 'welcome-back')).toHaveLength(1);
    expect(plan[0].trigger).toBe('welcome-back');
  });

  it('does not repeat the last template used for a trigger', () => {
    const first = nextNudge({ state, preferences: OPTED_IN, now: EVENING, horizonDays: 1 });
    const history: NudgeHistoryEntry[] = [{
      trigger: 'streak-risk', templateId: first[0].templateId,
      sentAt: EVENING.getTime() - 3 * 24 * 3600_000,
    }];
    const second = nextNudge({
      state, preferences: OPTED_IN, now: EVENING, horizonDays: 1, history,
    });
    expect(second[0].templateId).not.toBe(first[0].templateId);
  });

  it('is deterministic for the same inputs', () => {
    const a = nextNudge({ state, preferences: OPTED_IN, now: EVENING, seed: 'learner-9' });
    const b = nextNudge({ state, preferences: OPTED_IN, now: EVENING, seed: 'learner-9' });
    expect(a).toEqual(b);
  });

  it('an active, goal-met learner gets no nagging plan beyond absence buckets', () => {
    const plan = nextNudge({
      state: { name: 'Jerathel', language: 'Spanish', streak: 5, daysAway: 0, practicedToday: true, xpToday: 50, dailyGoalXp: 50 },
      preferences: OPTED_IN, now: EVENING, horizonDays: 3,
    });
    // Nothing today; only the hypothetical absence buckets if they vanish.
    expect(plan.every((p) => p.trigger.startsWith('inactive-'))).toBe(true);
    expect(plan.some((p) => new Date(p.scheduledAt).getDate() === EVENING.getDate())).toBe(false);
  });
});
