/**
 * Algorithmic lesson generation. Exercises are composed from vocabulary,
 * phrases and grammar with a seeded RNG, so a lesson is reproducible,
 * varied in type, and grows automatically as content packs grow.
 */
import type { LanguagePack, Phrase, Vocab } from '../data/languages';
import { judgeAnswer } from './scoring';

export type ExerciseKind =
  | 'choice' | 'typing' | 'listening' | 'speaking'
  | 'matching' | 'ordering' | 'fill-blank' | 'translation';

export interface Exercise {
  id: string;
  kind: ExerciseKind;
  prompt: string;
  answer: string;
  alternatives: string[];
  choices?: string[];
  pairs?: { left: string; right: string }[];
  tokens?: string[];
  audioText?: string;
  hint?: string;
  explanation: string;
  sourceId: string;
}

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle<T>(items: T[], rng: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const pick = <T,>(items: T[], rng: () => number) => items[Math.floor(rng() * items.length)];

function distractors(pack: LanguagePack, vocab: Vocab, rng: () => number, field: 'word' | 'meaning'): string[] {
  const sameCategory = pack.vocab.filter((v) => v.id !== vocab.id && v.category === vocab.category);
  const pool = sameCategory.length >= 3 ? sameCategory : pack.vocab.filter((v) => v.id !== vocab.id);
  // Unique values only, never equal to the answer: duplicate choices would
  // render two identical buttons, one of them secretly wrong.
  const seen = new Set<string>([vocab[field]]);
  const out: string[] = [];
  for (const candidate of shuffle(pool, rng)) {
    const value = candidate[field];
    if (seen.has(value)) continue;
    seen.add(value); out.push(value);
    if (out.length === 3) break;
  }
  return out;
}

export function choiceExercise(pack: LanguagePack, v: Vocab, rng: () => number): Exercise {
  const reverse = rng() > 0.5;
  return {
    id: `ex-choice-${v.id}-${Math.floor(rng() * 1e6)}`, kind: 'choice', sourceId: v.id,
    prompt: reverse ? `How do you say “${v.meaning}” in ${pack.name}?` : `What does “${v.word}” mean?`,
    answer: reverse ? v.word : v.meaning,
    alternatives: [],
    choices: shuffle([reverse ? v.word : v.meaning, ...distractors(pack, v, rng, reverse ? 'word' : 'meaning')], rng),
    hint: v.roman ? `Pronounced: ${v.roman}` : undefined,
    explanation: `“${v.word}” means “${v.meaning}”. ${v.example} — ${v.exampleEn}`,
  };
}

export function typingExercise(pack: LanguagePack, v: Vocab, rng: () => number): Exercise {
  return {
    id: `ex-typing-${v.id}-${Math.floor(rng() * 1e6)}`, kind: 'typing', sourceId: v.id,
    prompt: `Type the ${pack.name} word for “${v.meaning}”`,
    answer: v.word, alternatives: v.roman ? [v.roman] : [],
    hint: v.roman ? `Sounds like: ${v.roman}` : `Starts with “${v.word.slice(0, 1)}”`,
    explanation: `“${v.word}”${v.roman ? ` (${v.roman})` : ''} means “${v.meaning}”.`,
  };
}

export function listeningExercise(pack: LanguagePack, p: Phrase, rng: () => number): Exercise {
  return {
    id: `ex-listen-${p.id}-${Math.floor(rng() * 1e6)}`, kind: 'listening', sourceId: p.id,
    prompt: `Listen, then type what you hear in ${pack.name}`,
    answer: p.text, alternatives: p.roman ? [p.roman] : [],
    audioText: p.text,
    hint: `Situation: ${p.situation}`,
    explanation: `“${p.text}” means “${p.meaning}”.`,
  };
}

export function speakingExercise(pack: LanguagePack, p: Phrase, rng: () => number): Exercise {
  return {
    id: `ex-speak-${p.id}-${Math.floor(rng() * 1e6)}`, kind: 'speaking', sourceId: p.id,
    prompt: `Say this aloud in ${pack.name}: “${p.meaning}”`,
    answer: p.text, alternatives: p.roman ? [p.roman] : [],
    audioText: p.text,
    hint: p.roman ? `Pronunciation: ${p.roman}` : undefined,
    explanation: `“${p.text}” — ${p.meaning}.`,
  };
}

export function matchingExercise(pack: LanguagePack, rng: () => number): Exercise {
  // Unique words and unique meanings, so every tile has exactly one partner.
  const chosen: Vocab[] = [];
  const seenWords = new Set<string>(); const seenMeanings = new Set<string>();
  for (const v of shuffle(pack.vocab, rng)) {
    if (seenWords.has(v.word) || seenMeanings.has(v.meaning)) continue;
    seenWords.add(v.word); seenMeanings.add(v.meaning); chosen.push(v);
    if (chosen.length === 5) break;
  }
  return {
    id: `ex-match-${Math.floor(rng() * 1e6)}`, kind: 'matching', sourceId: chosen[0].id,
    prompt: 'Match each word with its meaning',
    answer: chosen.map((v) => `${v.word}=${v.meaning}`).join('|'),
    alternatives: [],
    pairs: chosen.map((v) => ({ left: v.word, right: v.meaning })),
    explanation: chosen.map((v) => `${v.word} = ${v.meaning}`).join(' · '),
  };
}

export function orderingExercise(pack: LanguagePack, p: Phrase, rng: () => number): Exercise {
  const clean = p.text.replace(/[¿¡?!.,]/g, '');
  let tokens = clean.split(/\s+/).filter(Boolean);
  if (tokens.length < 3) {
    const v = pick(pack.vocab, rng);
    tokens = v.example.replace(/[.!?。]/g, '').split(/\s+/).filter(Boolean);
    if (tokens.length < 3) tokens = [p.text, v.word, pack.greeting.replace(/[!¡]/g, '')];
  }
  let shuffled = shuffle(tokens, rng);
  if (shuffled.join(' ') === tokens.join(' ')) shuffled = [...tokens].reverse();
  return {
    id: `ex-order-${p.id}-${Math.floor(rng() * 1e6)}`, kind: 'ordering', sourceId: p.id,
    prompt: `Build the sentence: “${p.meaning}”`,
    answer: tokens.join(' '), alternatives: [p.text],
    tokens: shuffled,
    explanation: `“${p.text}” means “${p.meaning}”.`,
  };
}

export function fillBlankExercise(pack: LanguagePack, v: Vocab, rng: () => number): Exercise {
  const blanked = v.example.includes(v.word)
    ? v.example.replace(v.word, '＿＿＿')
    : `${v.example} ＿＿＿`;
  return {
    id: `ex-fill-${v.id}-${Math.floor(rng() * 1e6)}`, kind: 'fill-blank', sourceId: v.id,
    prompt: `Complete the sentence: ${blanked}`,
    answer: v.word, alternatives: v.roman ? [v.roman] : [],
    choices: shuffle([v.word, ...distractors(pack, v, rng, 'word')], rng),
    hint: `Meaning: ${v.meaning}`,
    explanation: `${v.example} — ${v.exampleEn}`,
  };
}

export function translationExercise(pack: LanguagePack, p: Phrase, rng: () => number): Exercise {
  return {
    id: `ex-translate-${p.id}-${Math.floor(rng() * 1e6)}`, kind: 'translation', sourceId: p.id,
    prompt: `Translate into ${pack.name}: “${p.meaning}”`,
    answer: p.text, alternatives: p.roman ? [p.roman] : [],
    hint: p.roman ? `Sounds like: ${p.roman}` : `Used for: ${p.situation}`,
    explanation: `“${p.text}” — ${p.meaning}.`,
  };
}

export interface LessonOptions {
  count?: number;
  seed?: number;
  vocabIds?: string[];
  kinds?: ExerciseKind[];
}

const ALL_KINDS: ExerciseKind[] = ['choice', 'typing', 'listening', 'speaking', 'matching', 'ordering', 'fill-blank', 'translation'];

/** Compose a balanced lesson: every kind appears before any repeats. */
export function generateLesson(pack: LanguagePack, options: LessonOptions = {}): Exercise[] {
  const count = options.count ?? 12;
  const rng = mulberry32(options.seed ?? Date.now() % 2147483647);
  const focusVocab = options.vocabIds?.length
    ? pack.vocab.filter((v) => options.vocabIds!.includes(v.id))
    : [];
  const vocabPool = focusVocab.length >= 4 ? focusVocab : pack.vocab;
  const kinds = options.kinds?.length ? options.kinds : ALL_KINDS;
  const deck = shuffle([...kinds], rng);
  const usedVocab = new Set<string>();
  const exercises: Exercise[] = [];

  const freshVocab = (): Vocab => {
    const fresh = vocabPool.filter((v) => !usedVocab.has(v.id));
    const v = pick(fresh.length ? fresh : vocabPool, rng);
    usedVocab.add(v.id);
    return v;
  };

  for (let i = 0; i < count; i += 1) {
    const kind = deck[i % deck.length];
    const phrase = pick(pack.phrases, rng);
    switch (kind) {
      case 'choice': exercises.push(choiceExercise(pack, freshVocab(), rng)); break;
      case 'typing': exercises.push(typingExercise(pack, freshVocab(), rng)); break;
      case 'listening': exercises.push(listeningExercise(pack, phrase, rng)); break;
      case 'speaking': exercises.push(speakingExercise(pack, phrase, rng)); break;
      case 'matching': exercises.push(matchingExercise(pack, rng)); break;
      case 'ordering': exercises.push(orderingExercise(pack, phrase, rng)); break;
      case 'fill-blank': exercises.push(fillBlankExercise(pack, freshVocab(), rng)); break;
      case 'translation': exercises.push(translationExercise(pack, phrase, rng)); break;
    }
  }
  return exercises;
}

export function checkExercise(exercise: Exercise, given: string): { correct: boolean; close: boolean; score: number } {
  if (exercise.kind === 'matching') {
    const expected = new Set(exercise.answer.split('|'));
    const got = given.split('|').filter(Boolean);
    const hits = got.filter((g) => expected.has(g)).length;
    const score = expected.size === 0 ? 0 : hits / expected.size;
    return { correct: score === 1, close: score >= 0.6 && score < 1, score };
  }
  return judgeAnswer(given, exercise.answer, exercise.alternatives);
}
