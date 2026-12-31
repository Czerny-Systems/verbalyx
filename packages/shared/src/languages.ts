/**
 * Purpose: Language catalogue and CEFR contracts.
 * Owner: Czerny Systems — Verbalyx (https://www.czernysystems.com)
 * License: Proprietary, all rights reserved. See ../../LICENSE.
 */

// ===== Constants =====

/** CEFR proficiency bands, lowest to highest. */
export const CEFR_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;

/** Writing systems Verbalyx renders, including right-to-left Arabic. */
export const SCRIPT_KINDS = ["latin", "kana-kanji", "hangul", "arabic"] as const;

// ===== Types / Interfaces =====

export type CefrLevel = (typeof CEFR_LEVELS)[number];
export type ScriptKind = (typeof SCRIPT_KINDS)[number];
export type TextDirection = "ltr" | "rtl";

export interface Language {
  /** BCP 47 primary language subtag, for example "es". */
  readonly code: string;
  /** English display name, for example "Spanish". */
  readonly name: string;
  /** Name in the language itself, for example "Español". */
  readonly nativeName: string;
  readonly script: ScriptKind;
  readonly direction: TextDirection;
  /** BCP 47 tag used for speech synthesis and recognition. */
  readonly speechLocale: string;
  /** CEFR bands with authored curriculum in this release line. */
  readonly cefrCoverage: readonly CefrLevel[];
}

export type LanguageCode = "es" | "fr" | "de" | "it" | "pt" | "ja" | "ko" | "ar";

// ===== Core Logic =====

/**
 * The eight launch languages. Coverage lists describe authored curriculum
 * scope for the v1 line, not a claim about learner outcomes.
 */
export const SUPPORTED_LANGUAGES: readonly Language[] = [
  { code: "es", name: "Spanish", nativeName: "Español", script: "latin", direction: "ltr", speechLocale: "es-ES", cefrCoverage: ["A1", "A2", "B1", "B2"] },
  { code: "fr", name: "French", nativeName: "Français", script: "latin", direction: "ltr", speechLocale: "fr-FR", cefrCoverage: ["A1", "A2", "B1", "B2"] },
  { code: "de", name: "German", nativeName: "Deutsch", script: "latin", direction: "ltr", speechLocale: "de-DE", cefrCoverage: ["A1", "A2", "B1"] },
  { code: "it", name: "Italian", nativeName: "Italiano", script: "latin", direction: "ltr", speechLocale: "it-IT", cefrCoverage: ["A1", "A2", "B1"] },
  { code: "pt", name: "Portuguese", nativeName: "Português", script: "latin", direction: "ltr", speechLocale: "pt-BR", cefrCoverage: ["A1", "A2", "B1"] },
  { code: "ja", name: "Japanese", nativeName: "日本語", script: "kana-kanji", direction: "ltr", speechLocale: "ja-JP", cefrCoverage: ["A1", "A2"] },
  { code: "ko", name: "Korean", nativeName: "한국어", script: "hangul", direction: "ltr", speechLocale: "ko-KR", cefrCoverage: ["A1", "A2"] },
  { code: "ar", name: "Arabic", nativeName: "العربية", script: "arabic", direction: "rtl", speechLocale: "ar-EG", cefrCoverage: ["A1", "A2"] },
] as const;

/** Look up a language by code; returns undefined for unsupported codes. */
export function languageByCode(code: string): Language | undefined {
  return SUPPORTED_LANGUAGES.find((language) => language.code === code);
}

/** True when the value is one of the eight supported language codes. */
export function isLanguageCode(value: string): value is LanguageCode {
  return languageByCode(value) !== undefined;
}

/** Ordinal position of a CEFR band, for comparisons and gating. */
export function cefrOrdinal(level: CefrLevel): number {
  return CEFR_LEVELS.indexOf(level);
}
