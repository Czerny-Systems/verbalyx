/**
 * Purpose: Versioned API envelope, error shape and route constants.
 * Owner: Czerny Systems — Verbalyx (https://www.czernysystems.com)
 * License: Proprietary, all rights reserved. See ../../LICENSE.
 */

// ===== Constants =====

export const API_VERSION = "v1" as const;
export const API_BASE_PATH = `/api/${API_VERSION}` as const;

/** Route templates. The API is the authority; the web app only calls these. */
export const API_ROUTES = {
  health: `${API_BASE_PATH}/health`,
  languages: `${API_BASE_PATH}/languages`,
  course: (language: string) => `${API_BASE_PATH}/courses/${language}`,
  lesson: (lessonId: string) => `${API_BASE_PATH}/lessons/${lessonId}`,
  lessonAttempt: (lessonId: string) => `${API_BASE_PATH}/lessons/${lessonId}/attempts`,
  reviewQueue: `${API_BASE_PATH}/reviews/queue`,
  reviewResult: (cardId: string) => `${API_BASE_PATH}/reviews/${cardId}/result`,
  pronunciationAttempt: `${API_BASE_PATH}/pronunciation/attempts`,
  duels: `${API_BASE_PATH}/duels`,
  duel: (duelId: string) => `${API_BASE_PATH}/duels/${duelId}`,
  duelAnswer: (duelId: string) => `${API_BASE_PATH}/duels/${duelId}/answers`,
  league: `${API_BASE_PATH}/leagues/current`,
  profile: `${API_BASE_PATH}/profile`,
  streak: `${API_BASE_PATH}/profile/streak`,
} as const;

export const API_ERROR_CODES = [
  "validation_failed",
  "unauthenticated",
  "forbidden",
  "not_found",
  "conflict",
  "rate_limited",
  "internal_error",
] as const;

// ===== Types / Interfaces =====

export type ApiErrorCode = (typeof API_ERROR_CODES)[number];

export interface ApiSuccess<T> {
  readonly ok: true;
  readonly data: T;
  readonly requestId: string;
}

export interface ApiFailure {
  readonly ok: false;
  readonly error: {
    readonly code: ApiErrorCode;
    readonly message: string;
    readonly details?: Readonly<Record<string, string>>;
  };
  readonly requestId: string;
}

export type ApiEnvelope<T> = ApiSuccess<T> | ApiFailure;

export interface Page<T> {
  readonly items: readonly T[];
  readonly nextCursor?: string;
}
