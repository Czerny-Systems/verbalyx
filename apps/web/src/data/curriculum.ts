/**
 * Curriculum generation: CEFR units are derived algorithmically from each
 * language pack — vocabulary, phrases, grammar, dialogues and stories are
 * bucketed by level so new content automatically extends the course path.
 */
import { CEFR_LEVELS, LANGUAGES, type LanguagePack } from './languages';

export interface Unit {
  id: string;
  index: number;
  level: string;
  title: string;
  subtitle: string;
  vocabIds: string[];
  phraseIds: string[];
  grammarIds: string[];
  dialogueIds: string[];
  storyIds: string[];
  xpReward: number;
  lessonCount: number;
}

const UNIT_THEMES: Record<string, [string, string][]> = {
  A1: [['First Words', 'Greetings, names and the courage to begin'], ['Around Town', 'Food, places and everyday needs']],
  A2: [['Daily Life', 'Routines, family and getting around'], ['Out and About', 'Markets, travel and small talk']],
  B1: [['Stories & Opinions', 'Narrating, comparing and explaining'], ['Work & Plans', 'Ambitions, arrangements and ideas']],
  B2: [['Nuance', 'Argument, humour and precision'], ['Culture in Depth', 'Media, history and debate']],
  C1: [['Mastery', 'Idiom, register and elegance'], ['Professional Voice', 'Presenting, negotiating, persuading']],
  C2: [['Near-Native', 'Subtlety, literature and wit'], ['The Final Polish', 'Sounding like yourself, in another tongue']],
};

export function buildCurriculum(pack: LanguagePack): Unit[] {
  const units: Unit[] = [];
  let index = 0;
  for (const level of CEFR_LEVELS) {
    const themes = UNIT_THEMES[level];
    const vocab = pack.vocab.filter((v) => v.level === level);
    const phrases = pack.phrases.filter((p) => p.level === level);
    const grammar = pack.grammar.filter((g) => g.level === level);
    const dialogues = pack.dialogues.filter((d) => d.level === level);
    const stories = pack.stories.filter((s) => s.level === level);
    themes.forEach(([title, subtitle], half) => {
      const take = <T,>(arr: T[]) => arr.filter((_, i) => i % themes.length === half);
      const v = take(vocab); const p = take(phrases); const g = take(grammar);
      const d = take(dialogues); const s = take(stories);
      units.push({
        id: `${pack.code}-unit-${index + 1}`,
        index,
        level,
        title: `${level} · ${title}`,
        subtitle,
        vocabIds: v.map((x) => x.id),
        phraseIds: p.map((x) => x.id),
        grammarIds: g.map((x) => x.id),
        dialogueIds: d.map((x) => x.id),
        storyIds: s.map((x) => x.id),
        xpReward: 40 + index * 10,
        lessonCount: Math.max(3, Math.ceil((v.length + p.length) / 2)),
      });
      index += 1;
    });
  }
  return units;
}

export function curriculumStats(pack: LanguagePack) {
  const units = buildCurriculum(pack);
  return {
    units: units.length,
    lessons: units.reduce((n, u) => n + u.lessonCount, 0),
    vocab: pack.vocab.length,
    phrases: pack.phrases.length,
    grammar: pack.grammar.length,
    totalXp: units.reduce((n, u) => n + u.xpReward, 0),
  };
}

/** Every unit for every language, derived from the packs (A1-C1 content,
 *  plus the C2 capstone rungs the course path displays). */
export const CURRICULUM: Unit[] = LANGUAGES.flatMap((pack) => buildCurriculum(pack));

export { CEFR_LEVELS };
