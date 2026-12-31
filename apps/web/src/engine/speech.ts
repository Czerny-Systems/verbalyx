/**
 * Speech: text-to-speech via speechSynthesis and pronunciation practice via
 * SpeechRecognition where the browser provides it. Where recognition is
 * unavailable we say so honestly and offer typed-transcript scoring instead —
 * never a pretend microphone result.
 */
import { BCP47, type LangCode } from '../data/languages';

export function speechSynthesisAvailable(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function speak(text: string, code: LangCode, rate = 0.92): boolean {
  if (!speechSynthesisAvailable()) return false;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = BCP47[code];
    utterance.rate = rate;
    const voice = window.speechSynthesis.getVoices()
      .find((v) => v.lang.toLowerCase().startsWith(BCP47[code].slice(0, 2)));
    if (voice) utterance.voice = voice;
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}

interface RecognitionLike {
  lang: string; interimResults: boolean; maxAlternatives: number;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void; stop(): void;
}

function recognitionConstructor(): (new () => RecognitionLike) | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as Record<string, unknown>;
  const ctor = (w.SpeechRecognition ?? w.webkitSpeechRecognition) as (new () => RecognitionLike) | undefined;
  return ctor ?? null;
}

export function speechRecognitionAvailable(): boolean {
  return recognitionConstructor() !== null;
}

export type RecognitionResult =
  | { status: 'heard'; transcript: string }
  | { status: 'unavailable'; reason: string }
  | { status: 'error'; reason: string };

export function listenOnce(code: LangCode, timeoutMs = 9000): Promise<RecognitionResult> {
  const Ctor = recognitionConstructor();
  if (!Ctor) {
    return Promise.resolve({
      status: 'unavailable',
      reason: 'Speech recognition is not available in this browser. Type what you said and Verbalyx will score the transcript instead.',
    });
  }
  return new Promise((resolve) => {
    let settled = false;
    const done = (result: RecognitionResult) => { if (!settled) { settled = true; resolve(result); } };
    try {
      const recognition = new Ctor();
      recognition.lang = BCP47[code];
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      const timer = setTimeout(() => { try { recognition.stop(); } catch { /* noop */ } done({ status: 'error', reason: 'No speech was heard. Try again, a little closer to the microphone.' }); }, timeoutMs);
      recognition.onresult = (event) => {
        clearTimeout(timer);
        const transcript = event.results[0]?.[0]?.transcript ?? '';
        done(transcript ? { status: 'heard', transcript } : { status: 'error', reason: 'Nothing was transcribed. Please try again.' });
      };
      recognition.onerror = (event) => {
        clearTimeout(timer);
        done({
          status: 'error',
          reason: event.error === 'not-allowed'
            ? 'Microphone permission was declined. You can allow it in your browser settings, or type your answer instead.'
            : `Speech recognition stopped (${event.error}). You can type your answer instead.`,
        });
      };
      recognition.start();
    } catch {
      done({ status: 'error', reason: 'Speech recognition could not start. You can type your answer instead.' });
    }
  });
}
