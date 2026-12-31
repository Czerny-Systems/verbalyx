/**
 * Verbalyx language packs registry.
 * Content lives in per-language modules (es.ts, fr.ts, ...) conforming to
 * the types in types.ts; this module re-exports the single `LANGUAGES`
 * collection plus lookup helpers the app and engine code against.
 */
import type { LanguagePack, LangCode } from './types';
import { es } from './es';
import { fr } from './fr';
import { de } from './de';
import { it } from './it';
import { pt } from './pt';
import { ja } from './ja';
import { ko } from './ko';
import { ar } from './ar';

export type {
  LangCode, Vocab, Phrase, GrammarLesson, Dialogue, Story,
  VerbTable, ScriptItem, LanguagePack,
} from './types';

/** CEFR ladder used by placement and the course path (content spans A1-C1). */
export const CEFR_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;

export const LANGUAGES: LanguagePack[] = [es, fr, de, it, pt, ja, ko, ar];

export const LANGUAGE_BY_CODE: Record<LangCode, LanguagePack> = {
  es, fr, de, it, pt, ja, ko, ar,
};

export const languageByCode = (code: LangCode): LanguagePack =>
  LANGUAGES.find((l) => l.code === code) ?? LANGUAGES[0];

export function getLanguage(code: LangCode): LanguagePack {
  return LANGUAGE_BY_CODE[code];
}

export const BCP47: Record<LangCode, string> = {
  es: 'es-ES', fr: 'fr-FR', de: 'de-DE', it: 'it-IT', pt: 'pt-PT', ja: 'ja-JP', ko: 'ko-KR', ar: 'ar-EG',
};
