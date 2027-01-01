// Coverage and integrity validation for every Verbalyx language pack.
import { describe, expect, it } from 'vitest';
import { LANGUAGES } from './languages';
import { CURRICULUM } from './curriculum';

const CONTENT_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

const EXPECTED_CODES = ['es', 'fr', 'de', 'it', 'pt', 'ja', 'ko', 'ar'];

describe('language packs', () => {
  it('ships exactly the 8 languages', () => {
    expect(LANGUAGES.map((l) => l.code)).toEqual(EXPECTED_CODES);
  });

  for (const pack of LANGUAGES) {
    describe(pack.code, () => {
      it('meets content coverage minimums', () => {
        expect(pack.vocab.length).toBeGreaterThanOrEqual(220);
        expect(pack.phrases.length).toBeGreaterThanOrEqual(40);
        expect(pack.grammar.length).toBeGreaterThanOrEqual(12);
        expect(pack.dialogues.length).toBeGreaterThanOrEqual(8);
        expect(pack.stories.length).toBeGreaterThanOrEqual(4);
        expect(pack.verbs.length).toBeGreaterThanOrEqual(8);
        expect(pack.culture.length).toBeGreaterThanOrEqual(6);
      });

      it('has unique ids and complete vocab entries', () => {
        const ids = new Set(pack.vocab.map((v) => v.id));
        expect(ids.size).toBe(pack.vocab.length);
        for (const v of pack.vocab) {
          expect(v.word.length).toBeGreaterThan(0);
          expect(v.meaning.length).toBeGreaterThan(0);
          expect(v.example.length).toBeGreaterThan(0);
          expect(v.exampleEn.length).toBeGreaterThan(0);
          expect(CONTENT_LEVELS).toContain(v.level);
        }
        const categories = new Set(pack.vocab.map((v) => v.category));
        for (const c of ['greetings', 'food', 'travel', 'family', 'work', 'time', 'nature', 'body', 'emotions', 'home', 'verbs', 'adjectives']) {
          expect(categories.has(c)).toBe(true);
        }
        const levels = new Set(pack.vocab.map((v) => v.level));
        for (const level of CONTENT_LEVELS) expect(levels.has(level)).toBe(true);
      });

      it('has deep grammar lessons with valid practice', () => {
        for (const lesson of pack.grammar) {
          expect(lesson.rule.length).toBeGreaterThan(20);
          expect(lesson.why.length).toBeGreaterThan(20);
          expect(lesson.examples.length).toBeGreaterThanOrEqual(3);
          expect(lesson.mistakes.length).toBeGreaterThanOrEqual(2);
          expect(lesson.culture.length).toBeGreaterThan(10);
          expect(lesson.practice.length).toBeGreaterThanOrEqual(3);
          for (const p of lesson.practice) {
            expect(p.choices).toContain(p.answer);
            expect(p.choices.length).toBeGreaterThanOrEqual(3);
          }
        }
      });

      it('has complete dialogues, stories and verb tables', () => {
        for (const d of pack.dialogues) {
          expect(d.lines.length).toBeGreaterThanOrEqual(6);
          for (const line of d.lines) {
            expect(line.text.length).toBeGreaterThan(0);
            expect(line.meaning.length).toBeGreaterThan(0);
          }
        }
        for (const s of pack.stories) {
          expect(s.paragraphs.length).toBeGreaterThanOrEqual(4);
          expect(s.questions.length).toBeGreaterThanOrEqual(3);
          for (const q of s.questions) {
            expect(q.answer).toBeGreaterThanOrEqual(0);
            expect(q.answer).toBeLessThan(q.choices.length);
          }
        }
        for (const table of pack.verbs) {
          expect(table.forms.length).toBeGreaterThanOrEqual(6);
        }
      });
    });
  }

  it('includes script packs with romanization for ja, ko and ar', () => {
    const byCode = Object.fromEntries(LANGUAGES.map((l) => [l.code, l]));
    expect(byCode.ja.scriptItems?.length ?? 0).toBeGreaterThanOrEqual(46);
    expect(byCode.ko.scriptItems?.length ?? 0).toBeGreaterThanOrEqual(40);
    expect(byCode.ar.scriptItems?.length ?? 0).toBeGreaterThanOrEqual(28);
    for (const code of ['ja', 'ko', 'ar'] as const) {
      for (const item of byCode[code].scriptItems ?? []) {
        expect(item.roman.length).toBeGreaterThan(0);
        expect(item.example.length).toBeGreaterThan(0);
      }
      // Every vocab entry in a non-Latin script carries romanization.
      for (const v of byCode[code].vocab) expect(v.roman).toBeTruthy();
      for (const p of byCode[code].phrases) expect(p.roman).toBeTruthy();
    }
  });

  it('derives a full A1-C2 curriculum for every language', () => {
    // 2 units per CEFR rung A1-C2 per language; every unit carries content.
    expect(CURRICULUM.length).toBe(LANGUAGES.length * 12);
    for (const unit of CURRICULUM.filter((u) => CONTENT_LEVELS.includes(u.level))) {
      expect(unit.vocabIds.length).toBeGreaterThan(0);
    }
  });
});
