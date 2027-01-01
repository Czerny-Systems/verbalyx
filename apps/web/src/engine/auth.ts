/**
 * Verbalyx account client.
 *
 * Talks to the Verbalyx API (`VITE_API_BASE_URL`, e.g.
 * `http://localhost:5080/api/v1`) at `/auth/*` when one is configured.
 * When no API is configured the app is honestly local-only: this module
 * reports `unconfigured` and never invents a session. A session is only
 * stored after the API actually returns a token, and every failure
 * (offline, rejected credentials, validation) surfaces as an AuthError
 * the UI shows verbatim — there is no fake success path.
 */

export interface AuthUser {
  id: string;
  email: string;
  displayName: string;
  role: string;
  /** Seeded demo account, labelled as such by the API. */
  isDemoSeed: boolean;
  nativeLanguage?: string;
  goal?: string;
}

export interface AuthSession {
  token: string;
  /** ISO timestamp the API says the session expires, when it sends one. */
  expiresUtc: string;
  /** The API's own label for its auth mode (currently "demo"). */
  authMode: string;
  user: AuthUser;
}

export type AuthErrorKind = 'unconfigured' | 'offline' | 'rejected';

export class AuthError extends Error {
  readonly kind: AuthErrorKind;
  readonly status: number;
  constructor(kind: AuthErrorKind, message: string, status = 0) {
    super(message);
    this.name = 'AuthError';
    this.kind = kind;
    this.status = status;
  }
}

export const AUTH_STORAGE_KEY = 'verbalyx-auth-v1';

/** Configured API base without a trailing slash, or null when local-only. */
export function apiBaseUrl(
  configured: string | undefined = import.meta.env.VITE_API_BASE_URL as string | undefined,
): string | null {
  const base = configured?.trim().replace(/\/+$/, '');
  return base ? base : null;
}

interface StorageLike { getItem(k: string): string | null; setItem(k: string, v: string): void; removeItem(k: string): void }
function browserStorage(): StorageLike | null {
  try { return typeof localStorage !== 'undefined' ? localStorage : null; } catch { return null; }
}

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === 'object' ? (value as Record<string, unknown>) : {};
}
function pick(record: Record<string, unknown>, camel: string): unknown {
  if (camel in record) return record[camel];
  const pascal = camel[0].toUpperCase() + camel.slice(1);
  return record[pascal];
}
function asString(value: unknown): string {
  return typeof value === 'string' ? value : '';
}

/** Parse an API user object (camelCase or PascalCase); null if it has no id. */
export function parseAuthUser(value: unknown): AuthUser | null {
  const record = asRecord(value);
  const id = asString(pick(record, 'id'));
  if (!id) return null;
  return {
    id,
    email: asString(pick(record, 'email')),
    displayName: asString(pick(record, 'displayName')),
    role: asString(pick(record, 'role')) || 'learner',
    isDemoSeed: pick(record, 'isDemoSeed') === true,
    nativeLanguage: asString(pick(record, 'nativeLanguage')) || undefined,
    goal: asString(pick(record, 'goal')) || undefined,
  };
}

/** Parse a session response; null unless it carries a real token and user. */
export function parseAuthSession(value: unknown): AuthSession | null {
  const record = asRecord(value);
  const token = asString(pick(record, 'token'));
  const user = parseAuthUser(pick(record, 'user'));
  if (!token || !user) return null;
  return {
    token,
    expiresUtc: asString(pick(record, 'expiresUtc')),
    authMode: asString(pick(record, 'authMode')),
    user,
  };
}

export function loadSession(storage: StorageLike | null = browserStorage()): AuthSession | null {
  if (!storage) return null;
  try {
    const raw = storage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const session = parseAuthSession(JSON.parse(raw));
    if (!session) return null;
    // An expired session is not a session; do not present it as signed in.
    if (session.expiresUtc && Date.parse(session.expiresUtc) <= Date.now()) {
      storage.removeItem(AUTH_STORAGE_KEY);
      return null;
    }
    return session;
  } catch {
    return null;
  }
}

export function saveSession(session: AuthSession, storage: StorageLike | null = browserStorage()): void {
  if (!storage) return;
  try { storage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session)); } catch { /* blocked storage: session lives in memory */ }
}

export function clearSession(storage: StorageLike | null = browserStorage()): void {
  if (!storage) return;
  try { storage.removeItem(AUTH_STORAGE_KEY); } catch { /* noop */ }
}

/** Human-readable message from an API ProblemDetails / error body. */
export function authErrorMessage(body: unknown, status: number): string {
  const record = asRecord(body);
  const errors = pick(record, 'errors');
  if (Array.isArray(errors) && errors.length > 0) {
    return errors.map((e) => String(e)).join(' ');
  }
  const detail = asString(pick(record, 'detail'));
  const title = asString(pick(record, 'title'));
  if (detail && title && detail !== title) return `${title}: ${detail}`;
  if (detail || title) return detail || title;
  if (status === 401) return 'Invalid email or password.';
  if (status === 409) return 'That email is already registered. Try signing in instead.';
  return `The Verbalyx API answered with an error (${status}). Nothing was changed.`;
}

type FetchLike = (input: string, init?: RequestInit) => Promise<Response>;

async function authRequest(
  path: string,
  init: RequestInit,
  options: { base?: string | null; fetchFn?: FetchLike } = {},
): Promise<unknown> {
  const base = options.base === undefined ? apiBaseUrl() : options.base;
  if (!base) {
    throw new AuthError(
      'unconfigured',
      'No Verbalyx API is configured for this build, so accounts are unavailable here. '
      + 'Your learning and progress still work fully on this device.',
    );
  }
  const fetchFn = options.fetchFn ?? ((input: string, req?: RequestInit) => fetch(input, req));
  let response: Response;
  try {
    response = await fetchFn(`${base}${path}`, {
      ...init,
      headers: { 'Content-Type': 'application/json', ...(init.headers ?? {}) },
    });
  } catch {
    throw new AuthError(
      'offline',
      'The Verbalyx API could not be reached, so this was not completed. '
      + 'Check your connection and try again; your on-device progress is untouched.',
    );
  }
  const body: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    throw new AuthError('rejected', authErrorMessage(body, response.status), response.status);
  }
  return body;
}

function requireSession(body: unknown): AuthSession {
  const session = parseAuthSession(body);
  if (!session) {
    throw new AuthError('rejected', 'The Verbalyx API reply did not include a session, so you are not signed in.');
  }
  return session;
}

export interface AuthCallOptions { base?: string | null; fetchFn?: FetchLike }

export async function registerAccount(
  input: { email: string; displayName: string; password: string },
  options: AuthCallOptions = {},
): Promise<AuthSession> {
  return requireSession(await authRequest('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ email: input.email.trim(), displayName: input.displayName.trim(), password: input.password }),
  }, options));
}

export async function loginAccount(
  input: { email: string; password: string },
  options: AuthCallOptions = {},
): Promise<AuthSession> {
  return requireSession(await authRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email: input.email.trim(), password: input.password }),
  }, options));
}

/** Signs in the API's seeded demo learner. Always labelled demo in the UI. */
export async function demoSignIn(options: AuthCallOptions = {}): Promise<AuthSession> {
  return requireSession(await authRequest('/auth/demo', { method: 'POST', body: '{}' }, options));
}

export async function fetchCurrentUser(token: string, options: AuthCallOptions = {}): Promise<AuthUser> {
  const body = await authRequest('/auth/me', {
    method: 'GET',
    headers: { Authorization: `Bearer ${token}` },
  }, options);
  const user = parseAuthUser(body);
  if (!user) throw new AuthError('rejected', 'The Verbalyx API did not return your account details.');
  return user;
}

export async function updateDisplayName(
  token: string,
  displayName: string,
  options: AuthCallOptions = {},
): Promise<AuthUser> {
  const body = await authRequest('/auth/me', {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({ displayName: displayName.trim() }),
  }, options);
  const user = parseAuthUser(body);
  if (!user) throw new AuthError('rejected', 'The Verbalyx API did not confirm the name change.');
  return user;
}

/** Best-effort server sign-out; the caller always clears the local token. */
export async function logoutAccount(token: string, options: AuthCallOptions = {}): Promise<void> {
  await authRequest('/auth/logout', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: '{}',
  }, options);
}
