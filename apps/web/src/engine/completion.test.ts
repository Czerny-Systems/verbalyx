import { describe, expect, it } from 'vitest';
import {
  AuthError, apiBaseUrl, authErrorMessage, clearSession, loadSession, loginAccount,
  parseAuthSession, registerAccount, saveSession,
} from './auth';
import { reminderDecision, reminderMinutes } from './notifications';
import {
  STORAGE_KEY, defaultProgress, loadProgress, needsOnboarding, saveProgress,
} from './storage';
import { todayKey } from './scoring';

function memoryStorage() {
  const map = new Map<string, string>();
  return {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => { map.set(k, v); },
    removeItem: (k: string) => { map.delete(k); },
  };
}

describe('onboarding flag and migration', () => {
  it('shows onboarding only to a learner who has not started', () => {
    expect(needsOnboarding(defaultProgress())).toBe(true);
    expect(needsOnboarding({ ...defaultProgress(), onboarded: true })).toBe(false);
    expect(needsOnboarding({ ...defaultProgress(), xp: 40 })).toBe(false);
    expect(needsOnboarding({ ...defaultProgress(), lessonsCompleted: 1 })).toBe(false);
  });

  it('existing progress without the flag migrates to onboarded when XP exists', () => {
    const backend = memoryStorage();
    const legacy = { ...defaultProgress(), xp: 320 } as Record<string, unknown>;
    delete legacy.onboarded;
    delete legacy.displayName;
    backend.setItem(STORAGE_KEY, JSON.stringify(legacy));
    const loaded = loadProgress(backend);
    expect(loaded.onboarded).toBe(true);
    expect(loaded.displayName).toBe('');
    expect(loaded.settings.remindersEnabled).toBe(false);
    expect(loaded.settings.reminderTime).toBe('19:00');
  });

  it('a fresh legacy record still gets onboarding, and the flag round-trips', () => {
    const backend = memoryStorage();
    const legacy = { ...defaultProgress() } as Record<string, unknown>;
    delete legacy.onboarded;
    backend.setItem(STORAGE_KEY, JSON.stringify(legacy));
    expect(loadProgress(backend).onboarded).toBe(false);
    saveProgress({ ...defaultProgress(), onboarded: true, displayName: 'Amara' }, backend);
    const loaded = loadProgress(backend);
    expect(loaded.onboarded).toBe(true);
    expect(loaded.displayName).toBe('Amara');
  });
});

describe('auth client honesty', () => {
  it('treats a missing API base as local-only, trimming trailing slashes', () => {
    expect(apiBaseUrl(undefined)).toBeNull();
    expect(apiBaseUrl('  ')).toBeNull();
    expect(apiBaseUrl('http://localhost:5080/api/v1/')).toBe('http://localhost:5080/api/v1');
  });

  it('refuses to invent a session when unconfigured', async () => {
    await expect(loginAccount({ email: 'a@b.c', password: 'secret123' }, { base: null }))
      .rejects.toMatchObject({ kind: 'unconfigured' });
  });

  it('reports offline instead of fake success when fetch fails', async () => {
    const fetchFn = () => Promise.reject(new Error('network down'));
    await expect(registerAccount(
      { email: 'a@b.c', displayName: 'A', password: 'secret123' },
      { base: 'http://api.test/api/v1', fetchFn },
    )).rejects.toMatchObject({ kind: 'offline' });
  });

  it('surfaces API rejection messages (ProblemDetails) verbatim', async () => {
    const fetchFn = () => Promise.resolve(new Response(
      JSON.stringify({ title: 'Invalid email or password', status: 401 }),
      { status: 401, headers: { 'Content-Type': 'application/json' } },
    ));
    await expect(loginAccount(
      { email: 'a@b.c', password: 'wrong-password' },
      { base: 'http://api.test/api/v1', fetchFn },
    )).rejects.toThrow('Invalid email or password');
    expect(authErrorMessage({ errors: ['password must be at least 8 characters'] }, 400))
      .toContain('at least 8 characters');
  });

  it('parses a real session response and rejects token-less replies', async () => {
    const body = {
      token: 'abc123', expiresUtc: '2999-01-01T00:00:00Z', authMode: 'demo',
      user: { id: 'u1', email: 'a@b.c', displayName: 'Amara', role: 'learner', isDemoSeed: false },
    };
    const fetchFn = () => Promise.resolve(new Response(JSON.stringify(body), { status: 200 }));
    const session = await loginAccount(
      { email: 'a@b.c', password: 'secret123' },
      { base: 'http://api.test/api/v1', fetchFn },
    );
    expect(session.token).toBe('abc123');
    expect(session.user.displayName).toBe('Amara');
    expect(parseAuthSession({ user: body.user })).toBeNull();
    expect(parseAuthSession(null)).toBeNull();
  });

  it('stores, loads and clears the session; expired sessions are dropped', () => {
    const backend = memoryStorage();
    const session = {
      token: 'tok', expiresUtc: '2999-01-01T00:00:00Z', authMode: 'demo',
      user: { id: 'u1', email: 'a@b.c', displayName: 'Amara', role: 'learner', isDemoSeed: true },
    };
    saveSession(session, backend);
    expect(loadSession(backend)?.user.isDemoSeed).toBe(true);
    saveSession({ ...session, expiresUtc: '2000-01-01T00:00:00Z' }, backend);
    expect(loadSession(backend)).toBeNull();
    saveSession(session, backend);
    clearSession(backend);
    expect(loadSession(backend)).toBeNull();
    expect(new AuthError('offline', 'x').kind).toBe('offline');
  });
});

describe('daily reminder decision', () => {
  const evening = new Date(2026, 0, 15, 20, 30);
  const morning = new Date(2026, 0, 15, 9, 0);
  const enabled = () => {
    const p = defaultProgress();
    p.settings = { ...p.settings, remindersEnabled: true, reminderTime: '19:00', dailyGoalXp: 50 };
    return p;
  };

  it('parses reminder times strictly', () => {
    expect(reminderMinutes('19:00')).toBe(19 * 60);
    expect(reminderMinutes('07:05')).toBe(425);
    expect(reminderMinutes('24:00')).toBeNull();
    expect(reminderMinutes('7pm')).toBeNull();
  });

  it('is due after the chosen time with the goal unmet', () => {
    expect(reminderDecision(enabled(), evening)).toEqual({ due: true, reason: 'due' });
    expect(reminderDecision(enabled(), morning).reason).toBe('too-early');
  });

  it('stays quiet when disabled, goal met, or already shown today', () => {
    expect(reminderDecision(defaultProgress(), evening).reason).toBe('disabled');
    const met = enabled();
    met.xpByDay[todayKey(evening)] = 50;
    expect(reminderDecision(met, evening).reason).toBe('goal-met');
    const shown = enabled();
    shown.settings = { ...shown.settings, lastReminderDay: todayKey(evening) };
    expect(reminderDecision(shown, evening).reason).toBe('already-shown');
  });
});
