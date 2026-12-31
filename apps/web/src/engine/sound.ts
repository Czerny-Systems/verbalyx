/**
 * Sound design with WebAudio — no audio files. A soft emerald pad
 * soundtrack (slow major-seventh chords), plus gentle UI tones.
 * Everything is generated, so it works offline and weighs nothing.
 */

let context: AudioContext | null = null;
let master: GainNode | null = null;
let padTimer: number | null = null;
let padNodes: OscillatorNode[] = [];
let muted = false;
let volume = 0.6;

function ensureContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    if (!context) {
      const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return null;
      context = new Ctor();
      master = context.createGain();
      master.gain.value = muted ? 0 : volume;
      master.connect(context.destination);
    }
    if (context.state === 'suspended') void context.resume();
    return context;
  } catch {
    return null;
  }
}

export function setMuted(value: boolean) {
  muted = value;
  if (master && context) master.gain.linearRampToValueAtTime(value ? 0 : volume, context.currentTime + 0.15);
}
export const isMuted = () => muted;
export function setVolume(value: number) {
  volume = Math.max(0, Math.min(1, value));
  if (master && context && !muted) master.gain.linearRampToValueAtTime(volume, context.currentTime + 0.1);
}

function tone(freq: number, start: number, duration: number, type: OscillatorType, peak: number) {
  const ctx = ensureContext();
  if (!ctx || !master || muted) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(peak, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(gain).connect(master);
  osc.start(start);
  osc.stop(start + duration + 0.05);
}

const now = () => ensureContext()?.currentTime ?? 0;

export function playCorrect() { const t = now(); tone(659.25, t, 0.35, 'sine', 0.16); tone(987.77, t + 0.09, 0.45, 'sine', 0.14); }
export function playClose() { const t = now(); tone(523.25, t, 0.3, 'triangle', 0.12); }
export function playWrong() { const t = now(); tone(220, t, 0.4, 'sine', 0.1); tone(196, t + 0.12, 0.5, 'sine', 0.08); }
export function playClick() { tone(880, now(), 0.08, 'sine', 0.05); }
export function playFanfare() {
  const t = now();
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, t + i * 0.13, 0.7, 'triangle', 0.14));
}

/* Slow, warm chord pad — Cmaj7 → Am7 → Fmaj7 → G6, one chord every 6s. */
const CHORDS = [
  [130.81, 196.0, 246.94, 329.63],
  [110.0, 164.81, 196.0, 261.63],
  [87.31, 130.81, 164.81, 220.0],
  [98.0, 146.83, 196.0, 246.94],
];
let chordIndex = 0;
let soundtrackOn = false;

function playPadChord() {
  const ctx = ensureContext();
  if (!ctx || !master) return;
  const t = ctx.currentTime;
  padNodes.forEach((osc) => { try { osc.stop(t + 2.5); } catch { /* already stopped */ } });
  padNodes = [];
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 900;
  filter.connect(master);
  for (const freq of CHORDS[chordIndex % CHORDS.length]) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.035, t + 2.2);
    gain.gain.linearRampToValueAtTime(0.0001, t + 8.5);
    osc.connect(gain).connect(filter);
    osc.start(t);
    osc.stop(t + 9);
    padNodes.push(osc);
  }
  chordIndex += 1;
}

export function startSoundtrack(): boolean {
  if (!ensureContext()) return false;
  if (soundtrackOn) return true;
  soundtrackOn = true;
  playPadChord();
  padTimer = window.setInterval(playPadChord, 6000);
  return true;
}

export function stopSoundtrack() {
  soundtrackOn = false;
  if (padTimer !== null) { window.clearInterval(padTimer); padTimer = null; }
  const t = context?.currentTime ?? 0;
  padNodes.forEach((osc) => { try { osc.stop(t + 0.4); } catch { /* noop */ } });
  padNodes = [];
}

export const soundtrackPlaying = () => soundtrackOn;
