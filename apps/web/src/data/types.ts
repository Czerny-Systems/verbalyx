// Verbalyx content data model. Every language pack conforms to LanguagePack.
export type LangCode = 'es' | 'fr' | 'de' | 'it' | 'pt' | 'ja' | 'ko' | 'ar';
export interface Vocab { id: string; word: string; roman?: string; ipa?: string; meaning: string; pos: string; level: string; example: string; exampleEn: string; category: string }
export interface Phrase { id: string; text: string; roman?: string; meaning: string; situation: string; level: string }
export interface GrammarLesson { id: string; title: string; level: string; rule: string; why: string; examples: { text: string; meaning: string }[]; mistakes: string[]; culture: string; practice: { prompt: string; answer: string; choices: string[] }[] }
export interface Dialogue { id: string; title: string; scenario: string; level: string; lines: { speaker: string; text: string; meaning: string }[] }
export interface Story { id: string; title: string; level: string; paragraphs: { text: string; meaning: string }[]; questions: { prompt: string; choices: string[]; answer: number }[] }
export interface VerbTable { verb: string; meaning: string; tense: string; forms: { person: string; form: string }[] }
export interface ScriptItem { char: string; roman: string; sound: string; example: string }
export interface LanguagePack { code: LangCode; name: string; nativeName: string; flagLabel: string; family: string; speakers: string; script: string; greeting: string; vocab: Vocab[]; phrases: Phrase[]; grammar: GrammarLesson[]; dialogues: Dialogue[]; stories: Story[]; verbs: VerbTable[]; scriptItems?: ScriptItem[]; culture: { title: string; body: string }[] }
