/**
 * Purpose: Curriculum, lesson and exercise contracts.
 * Owner: Czerny Systems — Verbalyx (https://www.czernysystems.com)
 * License: Proprietary, all rights reserved. See ../../LICENSE.
 */

import type { CefrLevel, LanguageCode } from "./languages.js";

// ===== Constants =====

export const EXERCISE_KINDS = [
  "multiple-choice",
  "type-answer",
  "word-bank",
  "matching-pairs",
  "listen-and-type",
  "listen-and-choose",
  "speak-phrase",
  "fill-blank",
  "reorder-sentence",
  "translate-sentence",
  "dialogue-choice",
  "flashcard",
] as const;

export const SKILL_KINDS = ["vocabulary", "grammar", "listening", "speaking", "reading", "writing"] as const;

// ===== Types / Interfaces =====

export type ExerciseKind = (typeof EXERCISE_KINDS)[number];
export type SkillKind = (typeof SKILL_KINDS)[number];

export interface VocabularyItem {
  readonly id: string;
  readonly language: LanguageCode;
  readonly term: string;
  readonly transliteration?: string;
  readonly translation: string;
  readonly partOfSpeech: string;
  readonly cefr: CefrLevel;
  readonly exampleSentence: string;
  readonly exampleTranslation: string;
  readonly audioAssetId?: string;
}

export interface Exercise {
  readonly id: string;
  readonly kind: ExerciseKind;
  readonly skill: SkillKind;
  readonly prompt: string;
  readonly promptLanguage: LanguageCode | "en";
  readonly choices?: readonly string[];
  readonly acceptedAnswers: readonly string[];
  readonly hint?: string;
  readonly explanation: string;
  readonly vocabularyIds: readonly string[];
  readonly xp: number;
}

export interface Lesson {
  readonly id: string;
  readonly unitId: string;
  readonly title: string;
  readonly objective: string;
  readonly cefr: CefrLevel;
  readonly exerciseIds: readonly string[];
  readonly estimatedMinutes: number;
  readonly xpReward: number;
}

export interface Unit {
  readonly id: string;
  readonly language: LanguageCode;
  readonly title: string;
  readonly theme: string;
  readonly cefr: CefrLevel;
  readonly lessonIds: readonly string[];
  readonly prerequisiteUnitIds: readonly string[];
}

export interface Course {
  readonly language: LanguageCode;
  readonly title: string;
  readonly unitIds: readonly string[];
}

export type LessonState = "locked" | "available" | "in-progress" | "completed" | "mastered";

export interface LessonProgress {
  readonly lessonId: string;
  readonly state: LessonState;
  readonly bestScorePercent: number;
  readonly attempts: number;
  readonly lastAttemptAt?: string;
}
