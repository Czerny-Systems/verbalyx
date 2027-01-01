import { useEffect, useMemo, useRef, useState, type ReactElement } from 'react';
import {
  CEFR_LEVELS, LANGUAGES, languageByCode,
  type LangCode, type LanguagePack,
} from './data/languages';
import { buildCurriculum, curriculumStats } from './data/curriculum';
import { checkExercise, generateLesson, mulberry32, shuffle, type Exercise } from './engine/exercises';
import { BUTTON_GRADES, createCard, dueQueue, forecast, masteryLabel, retentionEstimate, reviewCard, type ReviewButton } from './engine/srs';
import { accuracy, computeStreak, cpuDuelScore, leagueForWeeklyXp, levelFromXp, todayKey, xpForAnswer } from './engine/scoring';
import { answerPlacement, buildPlacementPool, nextPlacementQuestion, placementResult, startPlacement, type PlacementState } from './engine/placement';
import { listenOnce, speak, speechRecognitionAvailable, speechSynthesisAvailable } from './engine/speech';
import { playClick, playClose, playCorrect, playFanfare, playWrong, setMuted, startSoundtrack, stopSoundtrack } from './engine/sound';
import {
  achievements, addMistake, awardXp, clearProgress, loadProgress, needsOnboarding,
  recordAnswer, resolveMistake, saveProgress, type Progress,
} from './engine/storage';
import {
  AuthError, apiBaseUrl, clearSession, demoSignIn, fetchCurrentUser, loadSession,
  loginAccount, logoutAccount, registerAccount, saveSession, updateDisplayName,
  type AuthSession,
} from './engine/auth';
import {
  notificationPermission, reminderDecision, requestReminderPermission, showDailyReminder,
  type ReminderPermission,
} from './engine/notifications';
import { BarChart, Heatmap, Icon, LineChart, ProgressRing, SectionTitle } from './components/ui';
import { NotificationsView, PricingView } from './components/PricingNotifications';
import { applyMoodFavicon, computeIconMood } from './engine/iconMood';

export type View =
  | 'home' | 'path' | 'lesson' | 'review' | 'conversation' | 'grammar' | 'grammar-detail'
  | 'dictionary' | 'culture' | 'leagues' | 'placement' | 'profile' | 'achievements'
  | 'mistakes' | 'phrasebook' | 'script' | 'settings' | 'account' | 'pricing' | 'notifications';

const VIEWS: View[] = ['home', 'path', 'lesson', 'review', 'conversation', 'grammar', 'grammar-detail',
  'dictionary', 'culture', 'leagues', 'placement', 'profile', 'achievements', 'mistakes', 'phrasebook', 'script', 'settings', 'account', 'pricing', 'notifications'];

const NAV: { view: View; label: string; icon: string }[] = [
  { view: 'home', label: 'Home', icon: 'home' },
  { view: 'path', label: 'Path', icon: 'path' },
  { view: 'review', label: 'Review', icon: 'review' },
  { view: 'conversation', label: 'Converse', icon: 'chat' },
  { view: 'grammar', label: 'Grammar', icon: 'book' },
  { view: 'dictionary', label: 'Dictionary', icon: 'search' },
  { view: 'phrasebook', label: 'Phrases', icon: 'note' },
  { view: 'script', label: 'Script', icon: 'script' },
  { view: 'culture', label: 'Culture', icon: 'globe' },
  { view: 'leagues', label: 'Leagues', icon: 'trophy' },
  { view: 'placement', label: 'Placement', icon: 'target' },
  { view: 'profile', label: 'Profile', icon: 'user' },
  { view: 'account', label: 'Account', icon: 'user' },
  { view: 'pricing', label: 'Pricing', icon: 'trophy' },
  { view: 'notifications', label: 'Nudges', icon: 'chat' },
];

function initialView(): View {
  try {
    const v = new URLSearchParams(window.location.search).get('view') as View | null;
    return v && VIEWS.includes(v) ? v : 'home';
  } catch { return 'home'; }
}
function initialLang(fallback: LangCode): LangCode {
  try {
    const l = new URLSearchParams(window.location.search).get('lang') as LangCode | null;
    return l && LANGUAGES.some((x) => x.code === l) ? l : fallback;
  } catch { return fallback; }
}

interface LessonState {
  exercises: Exercise[]; index: number; correct: number; xp: number; streak: number;
  unitId?: string; unitTitle?: string; finished: boolean;
}
interface DuelState {
  mode: 'cpu' | 'pass'; questions: Exercise[]; index: number;
  scores: [number, number]; cpuHits: boolean[]; selected: string; revealed: boolean; finished: boolean;
}

export default function App() {
  const [progress, setProgress] = useState<Progress>(() => {
    const loaded = loadProgress();
    return { ...loaded, currentLang: initialLang(loaded.currentLang) };
  });
  const [view, setView] = useState<View>(initialView);
  const [grammarId, setGrammarId] = useState<string>('');
  const [lesson, setLesson] = useState<LessonState | null>(null);
  const [selected, setSelected] = useState('');
  const [typed, setTyped] = useState('');
  const [verdict, setVerdict] = useState<{ correct: boolean; close: boolean; score: number } | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [matchLeft, setMatchLeft] = useState('');
  const [matchMiss, setMatchMiss] = useState('');
  const [ordered, setOrdered] = useState<number[]>([]);
  const [speechNote, setSpeechNote] = useState('');
  const [listening, setListening] = useState(false);
  const [reviewFlipped, setReviewFlipped] = useState(false);
  const [dialogueId, setDialogueId] = useState('');
  const [hideMeanings, setHideMeanings] = useState(false);
  const [roleplay, setRoleplay] = useState(false);
  const [revealedLines, setRevealedLines] = useState<number[]>([]);
  const [dictQuery, setDictQuery] = useState('');
  const [dictCategory, setDictCategory] = useState('All');
  const [dictLevel, setDictLevel] = useState('All');
  const [grammarQuery, setGrammarQuery] = useState('');
  const [phraseSituation, setPhraseSituation] = useState('All');
  const [duel, setDuel] = useState<DuelState | null>(null);
  const [placement, setPlacement] = useState<PlacementState | null>(null);
  const [placementSelected, setPlacementSelected] = useState('');
  const [scriptQuiz, setScriptQuiz] = useState<{ index: number; score: number; total: number; picked: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [soundtrackOn, setSoundtrackOn] = useState(false);
  const [notice, setNotice] = useState('');
  const [copiedId, setCopiedId] = useState('');
  const [scenePlaying, setScenePlaying] = useState(false);
  const [apiStatus, setApiStatus] = useState<'checking' | 'online' | 'offline' | 'unconfigured'>('checking');
  // First-run welcome: shown for a brand-new learner. A deep link (?view=…)
  // goes straight to that view; ?onboarding=1 always shows the welcome.
  const [onboardingStep, setOnboardingStep] = useState<number | null>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('onboarding') === '1') return 0;
      if (params.get('view')) return null;
    } catch { /* non-browser */ }
    return needsOnboarding(progress) ? 0 : null;
  });
  const [onboardingLang, setOnboardingLang] = useState<LangCode>(progress.currentLang);
  const [onboardingGoal, setOnboardingGoal] = useState(progress.settings.dailyGoalXp);
  const onboardingHeadingRef = useRef<HTMLHeadingElement>(null);
  const [session, setSession] = useState<AuthSession | null>(() => loadSession());
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [authName, setAuthName] = useState('');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authNote, setAuthNote] = useState('');
  const [nameDraft, setNameDraft] = useState('');
  const [reminderPermission, setReminderPermission] = useState<ReminderPermission>(() => notificationPermission());
  const [installPrompt, setInstallPrompt] = useState<{ prompt: () => Promise<void> } | null>(null);
  const sceneTimers = useRef<number[]>([]);
  const reminderAttemptDay = useRef('');
  const lessonSeed = useRef(1);

  const pack: LanguagePack = languageByCode(progress.currentLang);
  const units = useMemo(() => buildCurriculum(pack), [pack]);
  const stats = useMemo(() => curriculumStats(pack), [pack]);
  const streak = computeStreak(progress.activeDays);
  const level = levelFromXp(progress.xp);
  const league = leagueForWeeklyXp(progress.weeklyXp);
  const todayXp = progress.xpByDay[todayKey()] ?? 0;
  const goalProgress = Math.min(1, todayXp / Math.max(1, progress.settings.dailyGoalXp));
  const allCards = useMemo(() => Object.values(progress.cards), [progress.cards]);
  const due = useMemo(() => dueQueue(allCards), [allCards]);
  const exercise: Exercise | null = lesson && !lesson.finished ? lesson.exercises[lesson.index] ?? null : null;

  useEffect(() => { saveProgress(progress); }, [progress]);
  useEffect(() => { setMuted(!progress.settings.sound); if (!progress.settings.sound && soundtrackOn) { stopSoundtrack(); setSoundtrackOn(false); } }, [progress.settings.sound]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    document.querySelector('.top-links button.is-active')?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }, [view]);
  useEffect(() => () => { sceneTimers.current.forEach((timer) => window.clearTimeout(timer)); }, []);
  // Honest backend status: learning works on-device; the API is checked, never assumed.
  useEffect(() => {
    if (view !== 'settings' && view !== 'account') return;
    const base = apiBaseUrl();
    if (!base) { setApiStatus('unconfigured'); return; }
    setApiStatus('checking');
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 4000);
    fetch(`${base}/health`, { signal: controller.signal })
      .then((r) => setApiStatus(r.ok ? 'online' : 'offline'))
      .catch(() => setApiStatus('offline'))
      .finally(() => window.clearTimeout(timer));
    return () => { controller.abort(); window.clearTimeout(timer); };
  }, [view]);
  // Verify a stored session against the API once. The API's demo mode
  // answers /auth/me as the seeded demo learner when a token is unknown,
  // so a different user id back means this session is no longer valid.
  useEffect(() => {
    if (!session || !apiBaseUrl()) return;
    let cancelled = false;
    fetchCurrentUser(session.token)
      .then((user) => {
        if (cancelled) return;
        if (user.id !== session.user.id) {
          clearSession(); setSession(null);
          setNotice('Your saved sign-in is no longer valid, so you have been signed out on this device. Your learning progress is untouched.');
        } else if (user.displayName !== session.user.displayName || user.email !== session.user.email) {
          const refreshed = { ...session, user };
          saveSession(refreshed); setSession(refreshed);
        }
      })
      .catch((error: unknown) => {
        // Offline keeps the session (labelled unverified in Account);
        // an explicit rejection ends it.
        if (!cancelled && error instanceof AuthError && error.kind === 'rejected') {
          clearSession(); setSession(null);
          setNotice('Your saved sign-in was rejected by the Verbalyx API, so you have been signed out on this device.');
        }
      });
    return () => { cancelled = true; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  // Daily-goal reminder: checked on load and once a minute while the app
  // is open. There is no push server, so a closed app cannot be woken —
  // the settings copy says so plainly.
  useEffect(() => {
    let cancelled = false;
    const check = () => {
      setReminderPermission(notificationPermission());
      if (notificationPermission() !== 'granted') return;
      if (reminderAttemptDay.current === todayKey()) return;
      if (!reminderDecision(progress).due) return;
      reminderAttemptDay.current = todayKey();
      void showDailyReminder(progress).then((shown) => {
        if (shown && !cancelled) {
          update((p) => ({ ...p, settings: { ...p.settings, lastReminderDay: todayKey() } }));
        }
      });
    };
    check();
    const timer = window.setInterval(check, 60_000);
    return () => { cancelled = true; window.clearInterval(timer); };
  }, [progress]); // eslint-disable-line react-hooks/exhaustive-deps
  // Install prompt, when the browser offers one.
  useEffect(() => {
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as unknown as { prompt: () => Promise<void> });
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    return () => window.removeEventListener('beforeinstallprompt', onPrompt);
  }, []);
  // Move focus into the welcome flow as each step opens.
  useEffect(() => {
    if (onboardingStep !== null) onboardingHeadingRef.current?.focus();
  }, [onboardingStep]);
  useEffect(() => {
    if (exercise?.kind === 'listening' && progress.settings.autoplayAudio && exercise.audioText && !verdict) {
      const t = window.setTimeout(() => speak(exercise.audioText!, pack.code, progress.settings.speechRate), 350);
      return () => window.clearTimeout(t);
    }
  }, [exercise?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const update = (fn: (p: Progress) => Progress) => setProgress((p) => fn(p));

  // Speak, or say honestly that this device cannot.
  function hear(text: string, code: LangCode = pack.code) {
    if (!speak(text, code, progress.settings.speechRate)) {
      setNotice('Text-to-speech is not available in this browser, so Verbalyx cannot play that audio here. The text is on screen to read aloud.');
    }
  }
  async function copyText(id: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id); playClick();
      window.setTimeout(() => setCopiedId((c) => (c === id ? '' : c)), 1800);
    } catch {
      setNotice('Copy was blocked by this browser. Long-press or select the phrase to copy it manually.');
    }
  }
  function stopScene() {
    sceneTimers.current.forEach((timer) => window.clearTimeout(timer));
    sceneTimers.current = [];
    try { window.speechSynthesis?.cancel(); } catch { /* noop */ }
    setScenePlaying(false);
  }

  function go(next: View) {
    setView(next);
    playClick();
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('view', next);
      url.searchParams.set('lang', pack.code);
      window.history.replaceState(null, '', url.toString());
    } catch { /* non-browser */ }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function chooseLanguage(code: LangCode) {
    update((p) => ({ ...p, currentLang: code }));
    setLesson(null); setDuel(null); setPlacement(null); setScriptQuiz(null);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', code);
      window.history.replaceState(null, '', url.toString());
    } catch { /* noop */ }
  }

  /* ------------------------- Onboarding ------------------------- */
  function finishOnboarding(next: View, startFirstLesson = false) {
    update((p) => ({
      ...p,
      onboarded: true,
      currentLang: onboardingLang,
      settings: { ...p.settings, dailyGoalXp: onboardingGoal },
    }));
    setOnboardingStep(null);
    playClick();
    if (startFirstLesson) {
      // Lesson generation reads the current pack, so switch language first
      // and let the learner press start on the lesson view if it changed.
      if (onboardingLang === pack.code) { startLesson(); return; }
      go('lesson');
      return;
    }
    go(next);
  }
  function skipOnboarding() {
    update((p) => ({ ...p, onboarded: true }));
    setOnboardingStep(null);
    playClick();
  }

  /* ---------------------------- Account ---------------------------- */
  const displayName = session?.user.displayName || progress.displayName;
  const lastActiveDay = [...progress.activeDays].sort().at(-1);
  const daysAway = lastActiveDay
    ? Math.max(0, Math.round((Date.parse(todayKey()) - Date.parse(lastActiveDay)) / 86_400_000))
    : 0;
  const learnerState = {
    name: displayName ? displayName.split(' ')[0] : undefined,
    language: pack.name,
    streak,
    daysAway,
    practicedToday: todayXp > 0,
    xpToday: todayXp,
    dailyGoalXp: progress.settings.dailyGoalXp,
    league: league.league,
    justReturned: daysAway >= 1 && todayXp > 0,
  };
  const iconMoodInfo = computeIconMood({
    daysInactive: daysAway, streak,
    goalMet: todayXp >= Math.max(1, progress.settings.dailyGoalXp),
    practicedToday: todayXp > 0,
    justReturned: learnerState.justReturned,
  });
  useEffect(() => { applyMoodFavicon(iconMoodInfo.mood); }, [iconMoodInfo.mood]);
  function acceptSession(next: AuthSession, note: string) {
    saveSession(next);
    setSession(next);
    setAuthPassword('');
    setAuthError('');
    setAuthNote(note);
    if (next.user.displayName) {
      update((p) => ({ ...p, displayName: next.user.displayName }));
    }
  }
  function authFailure(error: unknown) {
    setAuthError(error instanceof Error ? error.message : 'Something went wrong. Nothing was changed.');
    setAuthNote('');
  }
  async function submitAuth() {
    if (authBusy) return;
    setAuthBusy(true); setAuthError(''); setAuthNote('');
    try {
      if (authMode === 'register') {
        if (!authName.trim()) throw new Error('Please enter the name you would like Verbalyx to use.');
        acceptSession(
          await registerAccount({ email: authEmail, displayName: authName, password: authPassword }),
          'Account created and signed in. Welcome to Verbalyx.',
        );
      } else {
        acceptSession(
          await loginAccount({ email: authEmail, password: authPassword }),
          'Signed in. Welcome back.',
        );
      }
    } catch (error) { authFailure(error); } finally { setAuthBusy(false); }
  }
  async function submitDemo() {
    if (authBusy) return;
    setAuthBusy(true); setAuthError(''); setAuthNote('');
    try {
      acceptSession(await demoSignIn(),
        'Signed in with the demo account. It is a seeded demo learner, not a personal account.');
    } catch (error) { authFailure(error); } finally { setAuthBusy(false); }
  }
  async function signOut() {
    if (!session || authBusy) return;
    setAuthBusy(true); setAuthError('');
    let serverNote = 'Signed out.';
    try {
      await logoutAccount(session.token);
    } catch {
      serverNote = 'Signed out on this device. The Verbalyx API could not be reached, '
        + 'so the session may remain valid on the server until it expires.';
    } finally {
      clearSession();
      setSession(null);
      setAuthBusy(false);
      setAuthNote(serverNote);
    }
  }
  async function saveDisplayName() {
    const name = nameDraft.trim();
    if (!name || authBusy) return;
    setAuthBusy(true); setAuthError(''); setAuthNote('');
    try {
      if (session) {
        const user = await updateDisplayName(session.token, name);
        const refreshed = { ...session, user };
        saveSession(refreshed); setSession(refreshed);
        update((p) => ({ ...p, displayName: user.displayName }));
        setAuthNote('Display name saved to your account.');
      } else {
        update((p) => ({ ...p, displayName: name }));
        setAuthNote(apiBaseUrl()
          ? 'Display name saved on this device. Sign in to keep it on your account.'
          : 'Display name saved on this device.');
      }
      setNameDraft('');
    } catch (error) { authFailure(error); } finally { setAuthBusy(false); }
  }

  /* --------------------------- Reminders --------------------------- */
  async function toggleReminders(enabled: boolean) {
    if (!enabled) {
      update((p) => ({ ...p, settings: { ...p.settings, remindersEnabled: false } }));
      return;
    }
    const permission = await requestReminderPermission();
    setReminderPermission(permission);
    if (permission === 'granted') {
      update((p) => ({ ...p, settings: { ...p.settings, remindersEnabled: true } }));
      setNotice('Daily reminders are on. Verbalyx will remind you here when you open the app after your chosen time with the goal unmet.');
    } else if (permission === 'denied') {
      setNotice('Notifications are blocked for Verbalyx in this browser, so reminders stay off. '
        + 'Allow notifications in your browser site settings, then turn reminders on again.');
    } else if (permission === 'unsupported') {
      setNotice('This browser does not support notifications, so Verbalyx cannot send reminders here.');
    } else {
      setNotice('Notification permission was not granted, so reminders stay off.');
    }
  }

  function resetAnswerState() {
    setSelected(''); setTyped(''); setVerdict(null);
    setMatched([]); setMatchLeft(''); setMatchMiss(''); setOrdered([]); setSpeechNote('');
  }

  function startLesson(unitId?: string, unitTitle?: string, vocabIds?: string[]) {
    lessonSeed.current += 1;
    const exercises = generateLesson(pack, { count: 12, seed: Date.now() % 100000 + lessonSeed.current * 7919, vocabIds });
    setLesson({ exercises, index: 0, correct: 0, xp: 0, streak: 0, unitId, unitTitle, finished: false });
    resetAnswerState();
    go('lesson');
  }

  function givenAnswer(): string {
    if (!exercise) return '';
    switch (exercise.kind) {
      case 'choice': case 'fill-blank': return selected;
      case 'matching': return matched.join('|');
      case 'ordering': return ordered.map((i) => exercise.tokens![i]).join(' ');
      default: return typed;
    }
  }

  function checkAnswer() {
    if (!exercise || !lesson || verdict) return;
    const given = givenAnswer();
    if (!given.trim()) return;
    const result = checkExercise(exercise, given);
    setVerdict(result);
    const earned = xpForAnswer(result.correct, result.close, lesson.streak, exercise.kind);
    if (result.correct) playCorrect(); else if (result.close) playClose(); else playWrong();
    setLesson({
      ...lesson,
      correct: lesson.correct + (result.correct ? 1 : 0),
      xp: lesson.xp + earned,
      streak: result.correct ? lesson.streak + 1 : 0,
    });
    update((p) => {
      let next = recordAnswer(p, result.correct);
      next = awardXp(next, earned); // marks the active day even on a miss
      const existing = next.cards[exercise.sourceId] ?? createCard(exercise.sourceId);
      const grade = result.correct ? BUTTON_GRADES.good : result.close ? BUTTON_GRADES.hard : BUTTON_GRADES.again;
      next = { ...next, cards: { ...next.cards, [exercise.sourceId]: reviewCard(existing, grade) } };
      if (!result.correct) {
        next = addMistake(next, {
          lang: pack.code, prompt: exercise.prompt, given,
          expected: exercise.kind === 'matching' ? exercise.explanation : exercise.answer, at: Date.now(),
        });
      }
      return next;
    });
  }

  function nextExercise() {
    if (!lesson) return;
    if (lesson.index + 1 >= lesson.exercises.length) {
      setLesson({ ...lesson, finished: true });
      playFanfare();
      update((p) => ({
        ...p,
        lessonsCompleted: p.lessonsCompleted + 1,
        completedUnits: lesson.unitId && !p.completedUnits.includes(lesson.unitId)
          ? [...p.completedUnits, lesson.unitId] : p.completedUnits,
      }));
    } else {
      setLesson({ ...lesson, index: lesson.index + 1 });
    }
    resetAnswerState();
  }

  async function speakAnswer() {
    setListening(true); setSpeechNote('Listening… speak now.');
    const result = await listenOnce(pack.code);
    setListening(false);
    if (result.status === 'heard') {
      setTyped(result.transcript);
      setSpeechNote(`Heard: “${result.transcript}” — check it, then press Check.`);
    } else {
      setSpeechNote(result.reason);
    }
  }

  const wordOfDay = pack.vocab[new Date().getDate() % pack.vocab.length];
  const placementLevel = progress.placementLevel[pack.code];
  const unlockedUnits = Math.max(progress.completedUnits.filter((u) => u.startsWith(pack.code)).length + 2,
    placementLevel ? CEFR_LEVELS.indexOf(placementLevel as never) * 2 + 2 : 2);

  /* ------------------------------- HOME ------------------------------- */
  const renderHome = () => (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Verbalyx · by Czerny Systems</p>
          <h1>Speak the world,<br /><span className="gold-text">beautifully.</span></h1>
          <p className="hero-sub">
            Eight languages, real conversation from the first minute, and a memory engine
            that brings every word back exactly when you are about to forget it.
          </p>
          <div className="hero-actions">
            <button className="btn btn-gold btn-large" onClick={() => startLesson()}>
              <Icon name="mic" /> Start speaking {pack.name}
            </button>
            <button className="btn btn-large" onClick={() => go('placement')}>Find my level</button>
          </div>
          <div className="hero-stats">
            <span><strong>{streak}</strong> day streak</span>
            <span><strong>{progress.xp.toLocaleString()}</strong> XP</span>
            <span><strong>{due.length}</strong> reviews due</span>
            <span><strong>{league.league}</strong> league</span>
          </div>
        </div>
        <div className="hero-card card">
          <div className="hero-card-top">
            <span className="lang-badge">{pack.flagLabel}</span>
            <div><strong>{pack.nativeName}</strong><span>{pack.greeting} — {pack.speakers}</span></div>
          </div>
          <div className="hero-ring-row">
            <ProgressRing value={goalProgress} label={`${todayXp}`} sub={`of ${progress.settings.dailyGoalXp} XP today`} />
            <div className="hero-goal-copy">
              <h3>{goalProgress >= 1 ? 'Daily goal complete. Champagne work.' : 'Your daily goal awaits'}</h3>
              <p>{stats.units} units · {stats.lessons} lessons · {stats.vocab} words · {stats.phrases} phrases in {pack.name}.</p>
              <button className="btn btn-gold" onClick={() => go('path')}>Open my path</button>
            </div>
          </div>
          <div className="word-of-day">
            <div>
              <p className="eyebrow">Word of the day</p>
              <strong className="wod-word">{wordOfDay.word}</strong>
              {progress.settings.showRomanization && wordOfDay.roman && <span className="roman">{wordOfDay.roman}</span>}
              <span>{wordOfDay.meaning} · {wordOfDay.example}</span>
            </div>
            <button className="icon-btn" aria-label={`Hear ${wordOfDay.word}`}
              onClick={() => hear(wordOfDay.example)}>
              <Icon name="sound" />
            </button>
          </div>
        </div>
      </section>

      <section>
        <SectionTitle eyebrow="Choose your language" title="Eight doors, one voice">
          <button className="btn btn-ghost" onClick={() => go('dictionary')}>Browse the dictionary</button>
        </SectionTitle>
        <div className="lang-grid">
          {LANGUAGES.map((l) => (
            <button key={l.code} className={`lang-card ${l.code === pack.code ? 'is-active' : ''}`}
              onClick={() => chooseLanguage(l.code)} aria-pressed={l.code === pack.code}>
              <span className="lang-badge">{l.flagLabel}</span>
              <strong>{l.name}</strong>
              <span className="lang-native">{l.nativeName}</span>
              <span className="lang-meta">{l.greeting} · {l.speakers.replace('≈ ', '')}</span>
              <span className="lang-meta">{l.script}</span>
              {progress.placementLevel[l.code] && <span className="chip chip-gold">Placed {progress.placementLevel[l.code]}</span>}
            </button>
          ))}
        </div>
      </section>

      <section>
        <SectionTitle eyebrow="Everything in Verbalyx" title="One studio for fluency" />
        <div className="feature-grid">
          {([
            ['path', 'Course Path', 'A winding CEFR road from A1 to C2, unit by unit.', 'path'],
            ['review', 'Memory Review', 'Spaced repetition that schedules itself around your forgetting curve.', 'review'],
            ['conversation', 'Conversation', 'Guided dialogues with role-play and line-by-line audio.', 'chat'],
            ['grammar', 'Grammar Library', 'Rules with the why, the mistakes and the culture behind them.', 'book'],
            ['leagues', 'Leagues & Duels', 'Climb the Champagne league, duel the CPU or a friend beside you.', 'trophy'],
            ['script', 'Script Trainer', `Master the ${pack.script.toLowerCase()} character by character.`, 'script'],
            ['mistakes', 'Mistake Notebook', 'Every miss becomes a lesson, kept until you conquer it.', 'note'],
            ['profile', 'Your Analytics', 'XP, streaks, retention and momentum — charted beautifully.', 'chart'],
          ] as [View, string, string, string][]).map(([v, title, body, icon]) => (
            <button key={v} className="feature-card" onClick={() => go(v)}>
              <span className="feature-icon"><Icon name={icon} /></span>
              <strong>{title}</strong><span>{body}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="card culture-strip">
        <p className="eyebrow">Culture note · {pack.name}</p>
        <h3>{pack.culture[0].title}</h3>
        <p>{pack.culture[0].body}</p>
        <button className="btn btn-ghost" onClick={() => go('culture')}>More culture</button>
      </section>
    </>
  );

  /* ------------------------------- PATH ------------------------------- */
  const renderPath = () => (
    <>
      <SectionTitle eyebrow={`${pack.name} · ${pack.nativeName}`} title="Your course path">
        <span className="chip chip-gold">{placementLevel ? `Placed at ${placementLevel}` : 'Take the placement test to skip ahead'}</span>
      </SectionTitle>
      <p className="lede">Twelve CEFR units from first greetings to near-native polish. Each lesson mixes
        listening, speaking, typing, matching, ordering and translation — generated from the words of that unit.</p>
      <div className="path-road">
        {units.map((unit, i) => {
          const done = progress.completedUnits.includes(unit.id);
          const unlocked = i < unlockedUnits;
          return (
            <div key={unit.id} className={`path-node-row offset-${i % 4}`}>
              <button className={`path-node ${done ? 'is-done' : ''} ${!unlocked ? 'is-locked' : ''}`}
                disabled={!unlocked}
                aria-label={`${unit.level} unit: ${unit.title}${done ? ', completed' : unlocked ? '' : ', locked. Finish earlier units to unlock.'}`}
                onClick={() => startLesson(unit.id, unit.title, unit.vocabIds)}>
                <span className="path-node-level">{unit.level}</span>
                <Icon name={done ? 'check' : unlocked ? 'play' : 'star'} size={26} />
              </button>
              <div className="path-node-card card">
                <strong>{unit.title}</strong>
                <span>{unit.subtitle}</span>
                <span className="path-meta">
                  {unit.lessonCount} lessons · {unit.vocabIds.length} words · {unit.phraseIds.length} phrases
                  {unit.grammarIds.length > 0 && ` · ${unit.grammarIds.length} grammar`} · +{unit.xpReward} XP
                </span>
                {done && <span className="chip chip-gold">Completed</span>}
                {!unlocked && <span className="chip">Finish earlier units to unlock</span>}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );

  /* ------------------------------ LESSON ------------------------------ */
  const renderExerciseBody = () => {
    if (!exercise) return null;
    const feedbackClass = verdict ? (verdict.correct ? 'is-correct' : verdict.close ? 'is-close' : 'is-wrong') : '';
    switch (exercise.kind) {
      case 'choice':
      case 'fill-blank':
        return (
          <div className="choice-grid">
            {exercise.choices!.map((choice, choiceIndex) => (
              <button key={`${choice}-${choiceIndex}`} disabled={!!verdict} aria-pressed={selected === choice}
                className={`choice-btn ${selected === choice ? 'is-selected' : ''} ${verdict && choice === exercise.answer ? 'is-correct' : ''} ${verdict && selected === choice && choice !== exercise.answer ? 'is-wrong' : ''}`}
                onClick={() => { setSelected(choice); playClick(); }}>
                {choice}
              </button>
            ))}
          </div>
        );
      case 'matching': {
        const rights = shuffle(exercise.pairs!.map((p) => p.right), mulberry32(exercise.id.length * 131 + 7));
        const matchedLefts = matched.map((m) => m.split('=')[0]);
        const matchedRights = matched.map((m) => m.split('=')[1]);
        return (
          <div className="matching-grid">
            <div className="matching-col">
              {exercise.pairs!.map((p) => (
                <button key={p.left} disabled={matchedLefts.includes(p.left)} aria-pressed={matchLeft === p.left}
                  className={`choice-btn ${matchLeft === p.left ? 'is-selected' : ''} ${matchedLefts.includes(p.left) ? 'is-correct' : ''}`}
                  onClick={() => setMatchLeft(p.left)}>{p.left}</button>
              ))}
            </div>
            <div className="matching-col">
              {rights.map((right, rightIndex) => (
                <button key={`${right}-${rightIndex}`} disabled={matchedRights.includes(right)}
                  className={`choice-btn ${matchedRights.includes(right) ? 'is-correct' : ''} ${matchMiss === right ? 'is-wrong' : ''}`}
                  onClick={() => {
                    if (!matchLeft) return;
                    const pair = exercise.pairs!.find((p) => p.left === matchLeft);
                    if (pair && pair.right === right) {
                      setMatched([...matched, `${matchLeft}=${right}`]); setMatchLeft(''); setMatchMiss(''); playCorrect();
                    } else { setMatchMiss(right); playWrong(); }
                  }}>{right}</button>
              ))}
            </div>
          </div>
        );
      }
      case 'ordering':
        return (
          <>
            <div className="token-tray" aria-label="Your sentence">
              {ordered.length === 0 && <span className="token-placeholder">Tap words below to build the sentence…</span>}
              {ordered.map((tokenIndex, pos) => (
                <button key={pos} className="token is-placed"
                  onClick={() => setOrdered(ordered.filter((_, i) => i !== pos))}>
                  {exercise.tokens![tokenIndex]}
                </button>
              ))}
            </div>
            <div className="token-pool">
              {exercise.tokens!.map((token, i) => (
                <button key={i} className="token" disabled={ordered.includes(i)}
                  onClick={() => { setOrdered([...ordered, i]); playClick(); }}>{token}</button>
              ))}
            </div>
          </>
        );
      case 'listening':
        return (
          <div className="listen-block">
            <button className="btn btn-gold btn-large" onClick={() => hear(exercise.audioText!)}>
              <Icon name="sound" /> Play the {pack.name}
            </button>
            <button className="btn btn-ghost" onClick={() => speak(exercise.audioText!, pack.code, 0.6)}>Slow playback</button>
            <label className="field-label" htmlFor="dictation">Type exactly what you hear</label>
            <input id="dictation" className={`text-input ${feedbackClass}`} value={typed} disabled={!!verdict}
              onChange={(e) => setTyped(e.target.value)} placeholder={`Type in ${pack.name}…`}
              onKeyDown={(e) => { if (e.key === 'Enter') (verdict ? nextExercise() : checkAnswer()); }}
              autoComplete="off" autoCapitalize="off" />
          </div>
        );
      case 'speaking':
        return (
          <div className="speak-block">
            <div className="speak-target card-inset">
              <strong>{exercise.answer}</strong>
              {progress.settings.showRomanization && exercise.hint && <span>{exercise.hint}</span>}
            </div>
            <div className="speak-actions">
              <button className="btn" onClick={() => hear(exercise.audioText!)}>
                <Icon name="sound" /> Hear it first
              </button>
              <button className={`btn btn-gold ${listening ? 'is-listening' : ''}`} onClick={speakAnswer} disabled={listening || !!verdict}>
                <Icon name="mic" /> {listening ? 'Listening…' : 'Speak now'}
              </button>
            </div>
            {!speechRecognitionAvailable() && (
              <p className="honest-note">Speech recognition is not available in this browser, so Verbalyx will not
                pretend to hear you. Say the phrase aloud, then type what you said — your transcript is scored honestly.</p>
            )}
            {speechNote && <p className="speech-note" role="status">{speechNote}</p>}
            <label className="field-label" htmlFor="transcript">Your transcript</label>
            <input id="transcript" className={`text-input ${feedbackClass}`} value={typed} disabled={!!verdict}
              onChange={(e) => setTyped(e.target.value)} placeholder="What you said will appear here…"
              onKeyDown={(e) => { if (e.key === 'Enter') (verdict ? nextExercise() : checkAnswer()); }}
              autoComplete="off" autoCapitalize="off" />
          </div>
        );
      default:
        return (
          <>
            <label className="field-label" htmlFor="typed-answer">Your answer in {pack.name}</label>
            <input id="typed-answer" className={`text-input ${feedbackClass}`} value={typed} disabled={!!verdict}
              onChange={(e) => setTyped(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') (verdict ? nextExercise() : checkAnswer()); }}
              placeholder={`Type in ${pack.name}…`} autoComplete="off" autoCapitalize="off" />
          </>
        );
    }
  };

  const renderLesson = () => {
    if (!lesson) {
      return (
        <section className="card empty-card">
          <h2>Ready when you are</h2>
          <p>Twelve exercises, eight kinds of practice, one stronger voice in {pack.name}.</p>
          <button className="btn btn-gold btn-large" onClick={() => startLesson()}><Icon name="mic" /> Begin a lesson</button>
        </section>
      );
    }
    if (lesson.finished) {
      const pct = accuracy(lesson.correct, lesson.exercises.length);
      return (
        <section className="card lesson-summary">
          <p className="eyebrow">Lesson complete{lesson.unitTitle ? ` · ${lesson.unitTitle}` : ''}</p>
          <h2>{pct >= 90 ? 'Flawless. Champagne.' : pct >= 70 ? 'Beautiful work.' : 'Every rep builds the voice.'}</h2>
          <div className="summary-rings">
            <ProgressRing value={pct / 100} label={`${pct}%`} sub="accuracy" />
            <ProgressRing value={Math.min(1, lesson.xp / 150)} label={`+${lesson.xp}`} sub="XP earned" />
            <ProgressRing value={goalProgress} label={`${todayXp}`} sub="XP today" />
          </div>
          <p>{lesson.correct} of {lesson.exercises.length} correct. Misses were saved to your
            Mistake Notebook and scheduled for spaced review.</p>
          <div className="hero-actions">
            <button className="btn btn-gold btn-large" onClick={() => startLesson(lesson.unitId, lesson.unitTitle)}>Another lesson</button>
            <button className="btn btn-large" onClick={() => go('path')}>Back to path</button>
            <button className="btn btn-large" onClick={() => go('review')}>Review due cards</button>
          </div>
        </section>
      );
    }
    const kindLabels: Record<Exercise['kind'], string> = {
      choice: 'Choose', typing: 'Type it', listening: 'Listening dictation', speaking: 'Speaking',
      matching: 'Matching', ordering: 'Word order', 'fill-blank': 'Fill the blank', translation: 'Translation',
    };
    return (
      <section className="lesson-shell">
        <div className="lesson-top">
          <button className="btn btn-ghost" onClick={() => go('path')}>Exit</button>
          <div className="lesson-progress" role="progressbar" aria-label="Lesson progress"
            aria-valuemin={0} aria-valuenow={lesson.index + 1} aria-valuemax={lesson.exercises.length}
            aria-valuetext={`Exercise ${lesson.index + 1} of ${lesson.exercises.length}`}>
            <span style={{ width: `${((lesson.index + (verdict ? 1 : 0)) / lesson.exercises.length) * 100}%` }} />
          </div>
          <span className="chip chip-gold"><Icon name="flame" size={15} /> {lesson.streak}</span>
          <span className="chip">+{lesson.xp} XP</span>
        </div>
        <div className="card lesson-card">
          <p className="eyebrow">{kindLabels[exercise!.kind]} · {lesson.index + 1} of {lesson.exercises.length}</p>
          <h2 className="lesson-prompt">{exercise!.prompt}</h2>
          {exercise!.hint && exercise!.kind !== 'speaking' && <p className="hint">{exercise!.hint}</p>}
          {renderExerciseBody()}
          {verdict && (
            <div className={`feedback ${verdict.correct ? 'feedback-correct' : verdict.close ? 'feedback-close' : 'feedback-wrong'}`} role="status" aria-live="polite">
              <strong>{verdict.correct ? 'Correct — beautifully done.' : verdict.close ? 'So close — nearly there.' : 'Not quite. Here is the shape of it:'}</strong>
              <span>{exercise!.explanation}</span>
              {exercise!.audioText && (
                <button className="btn btn-ghost" onClick={() => hear(exercise!.audioText!)}>
                  <Icon name="sound" size={16} /> Hear it
                </button>
              )}
            </div>
          )}
          <div className="lesson-actions">
            {!verdict
              ? <button className="btn btn-gold btn-large" onClick={checkAnswer}
                  disabled={!givenAnswer().trim() || (exercise!.kind === 'matching' && matched.length < (exercise!.pairs?.length ?? 0))}>
                  {exercise!.kind === 'matching' && matched.length < (exercise!.pairs?.length ?? 0)
                    ? `Match all ${exercise!.pairs?.length} pairs` : 'Check'}
                </button>
              : <button className="btn btn-gold btn-large" onClick={nextExercise}>
                  {lesson.index + 1 >= lesson.exercises.length ? 'Finish lesson' : 'Continue'}
                </button>}
          </div>
          <p className="keyboard-hint">Keyboard: number keys choose an answer, Enter checks and continues.</p>
        </div>
      </section>
    );
  };

  /* ------------------------------ REVIEW ------------------------------ */
  const lookupCard = (id: string) => {
    const v = pack.vocab.find((x) => x.id === id);
    if (v) return { front: v.word, roman: v.roman, back: v.meaning, example: `${v.example} — ${v.exampleEn}` };
    const p = pack.phrases.find((x) => x.id === id);
    if (p) return { front: p.text, roman: p.roman, back: p.meaning, example: p.situation };
    return null;
  };
  const dueInPack = due.filter((c) => lookupCard(c.id));
  const currentCard = dueInPack[0];
  const currentCardContent = currentCard ? lookupCard(currentCard.id) : null;

  function gradeReview(button: ReviewButton) {
    if (!currentCard) return;
    update((p) => {
      let next: Progress = { ...p, cards: { ...p.cards, [currentCard.id]: reviewCard(currentCard, BUTTON_GRADES[button]) } };
      if (button !== 'again') next = awardXp(next, button === 'easy' ? 8 : 6);
      return next;
    });
    if (button === 'again') playWrong(); else playCorrect();
    setReviewFlipped(false);
  }

  const renderReview = () => (
    <>
      <SectionTitle eyebrow="Spaced repetition" title="Memory review">
        <span className="chip chip-gold">{dueInPack.length} due in {pack.name}</span>
      </SectionTitle>
      <p className="lede">Verbalyx schedules each card on its forgetting curve (SM-2 with FSRS-style stability).
        Honest grades make the schedule smarter.</p>
      <div className="stat-row">
        <div className="card stat-card"><strong>{allCards.length}</strong><span>cards in memory</span></div>
        <div className="card stat-card"><strong>{Math.round(retentionEstimate(allCards) * 100)}%</strong><span>estimated retention</span></div>
        <div className="card stat-card"><strong>{forecast(allCards, 7).reduce((a, b) => a + b, 0)}</strong><span>due this week</span></div>
      </div>
      {currentCard && currentCardContent ? (
        <section className="card review-card">
          <p className="eyebrow">{masteryLabel(currentCard)} · interval {currentCard.intervalDays} day{currentCard.intervalDays === 1 ? '' : 's'}</p>
          <button className={`flashcard ${reviewFlipped ? 'is-flipped' : ''}`} aria-pressed={reviewFlipped}
            aria-label={reviewFlipped ? `Meaning revealed: ${currentCardContent.back}. Tap to hide.` : `Flashcard: ${currentCardContent.front}. Recall the meaning, then activate to reveal.`}
            onClick={() => setReviewFlipped(!reviewFlipped)}>
            <span className="flashcard-front">{currentCardContent.front}</span>
            {progress.settings.showRomanization && currentCardContent.roman && <span className="roman">{currentCardContent.roman}</span>}
            {reviewFlipped
              ? <><span className="flashcard-back">{currentCardContent.back}</span><span className="flashcard-example">{currentCardContent.example}</span></>
              : <span className="flashcard-hint">Recall the meaning, then tap to reveal</span>}
          </button>
          <button className="btn btn-ghost" onClick={() => hear(currentCardContent.front)}>
            <Icon name="sound" size={16} /> Hear it
          </button>
          {reviewFlipped && (
            <div className="grade-row">
              {(['again', 'hard', 'good', 'easy'] as ReviewButton[]).map((b, gradeIndex) => (
                <button key={b} className={`btn grade-btn grade-${b}`} onClick={() => gradeReview(b)}
                  aria-label={`Grade ${b} (keyboard ${gradeIndex + 1})`}>
                  {b[0].toUpperCase() + b.slice(1)}
                  <span>{b === 'again' ? '10 min' : b === 'hard' ? 'short' : b === 'good' ? 'standard' : 'long'}</span>
                </button>
              ))}
            </div>
          )}
        </section>
      ) : (
        <section className="card empty-card">
          <h3>Nothing due right now</h3>
          <p>Your {pack.name} memory is rested. Seed today’s words or take a lesson to grow the deck.</p>
          <div className="hero-actions">
            <button className="btn btn-gold" onClick={() => update((p) => {
              const cards = { ...p.cards };
              pack.vocab.slice(0, 10).forEach((v) => { if (!cards[v.id]) cards[v.id] = createCard(v.id); });
              return { ...p, cards };
            })}>Add 10 words to review</button>
            <button className="btn" onClick={() => startLesson()}>Take a lesson</button>
          </div>
        </section>
      )}
      <section className="card">
        <h3>Coming due — next 7 days</h3>
        <BarChart data={forecast(allCards, 7)} labels={['Today', '+1', '+2', '+3', '+4', '+5', '+6']} height={90} />
      </section>
    </>
  );

  /* --------------------------- CONVERSATION --------------------------- */
  const dialogue = pack.dialogues.find((d) => d.id === dialogueId) ?? pack.dialogues[0];
  const speakers = [...new Set(dialogue.lines.map((l) => l.speaker))];
  const partnerSpeaker = speakers[1] ?? speakers[0];
  const renderConversation = () => (
    <>
      <SectionTitle eyebrow="Guided dialogue" title="Conversation studio" />
      <div className="dialogue-picker">
        {pack.dialogues.map((d) => (
          <button key={d.id} className={`dialogue-chip ${d.id === dialogue.id ? 'is-active' : ''}`}
            aria-pressed={d.id === dialogue.id}
            onClick={() => { stopScene(); setDialogueId(d.id); setRevealedLines([]); }}>
            <strong>{d.title}</strong><span>{d.scenario} · {d.level}</span>
          </button>
        ))}
      </div>
      <div className="toolbar card">
        <label className="toggle-label">
          <input type="checkbox" checked={hideMeanings} onChange={(e) => setHideMeanings(e.target.checked)} />
          Hide translations
        </label>
        <label className="toggle-label">
          <input type="checkbox" checked={roleplay} onChange={(e) => { setRoleplay(e.target.checked); setRevealedLines([]); }} />
          Role-play: I am {partnerSpeaker}
        </label>
        {scenePlaying
          ? <button className="btn btn-gold" onClick={stopScene}>Stop scene</button>
          : <button className="btn" onClick={() => {
              if (!speechSynthesisAvailable()) { setNotice('Text-to-speech is not available in this browser, so the scene cannot be played aloud here.'); return; }
              setScenePlaying(true);
              dialogue.lines.forEach((line, i) => {
                sceneTimers.current.push(window.setTimeout(
                  () => speak(line.text, pack.code, progress.settings.speechRate), i * 2600));
              });
              sceneTimers.current.push(window.setTimeout(() => setScenePlaying(false), dialogue.lines.length * 2600));
            }}><Icon name="play" size={16} /> Play whole scene</button>}
      </div>
      <section className="chat-scene card">
        {dialogue.lines.map((line, i) => {
          const mine = roleplay && line.speaker === partnerSpeaker;
          const hidden = mine && !revealedLines.includes(i);
          return (
            <div key={i} className={`chat-row ${line.speaker === partnerSpeaker ? 'chat-right' : ''}`}>
              <span className="chat-avatar" aria-hidden="true">{[...line.speaker][0]}</span>
              <div className="chat-bubble">
                {hidden ? (
                  <>
                    <strong>Your line — say it, then reveal</strong>
                    <span className="chat-meaning">{line.meaning}</span>
                    <button className="btn btn-ghost" onClick={() => setRevealedLines([...revealedLines, i])}>Reveal my line</button>
                  </>
                ) : (
                  <>
                    <strong>{line.text}</strong>
                    {!hideMeanings && <span className="chat-meaning">{line.meaning}</span>}
                  </>
                )}
              </div>
              <button className="icon-btn" aria-label="Hear this line"
                onClick={() => hear(line.text)}>
                <Icon name="sound" size={18} />
              </button>
            </div>
          );
        })}
      </section>
      <section>
        <SectionTitle eyebrow="Read & answer" title="Stories" />
        <div className="story-grid">
          {pack.stories.map((story) => (
            <article key={story.id} className="card story-card">
              <p className="eyebrow">{story.level} · story</p>
              <h3>{story.title}</h3>
              {story.paragraphs.map((para, i) => (
                <p key={i}><strong>{para.text}</strong>{!hideMeanings && <span className="story-meaning"> — {para.meaning}</span>}</p>
              ))}
              <details>
                <summary>Check your understanding</summary>
                {story.questions.map((q, i) => (
                  <div key={i} className="story-q">
                    <p>{q.prompt}</p>
                    <span className="chip chip-gold">Answer: {q.choices[q.answer]}</span>
                  </div>
                ))}
              </details>
            </article>
          ))}
        </div>
      </section>
    </>
  );

  /* ------------------------------ GRAMMAR ----------------------------- */
  const grammarLesson = pack.grammar.find((g) => g.id === grammarId) ?? pack.grammar[0];
  const renderGrammar = () => {
    const filtered = pack.grammar.filter((g) =>
      `${g.title} ${g.rule}`.toLowerCase().includes(grammarQuery.toLowerCase()));
    return (
      <>
        <SectionTitle eyebrow={`${pack.name} grammar`} title="The grammar library" />
        <div className="toolbar card">
          <div className="search-wrap">
            <Icon name="search" size={18} />
            <input type="search" value={grammarQuery} onChange={(e) => setGrammarQuery(e.target.value)}
              placeholder="Search grammar — try “subjunctive” or “case”…" aria-label="Search grammar" />
          </div>
        </div>
        <div className="grammar-grid">
          {filtered.map((g) => (
            <button key={g.id} className="card grammar-card" onClick={() => { setGrammarId(g.id); go('grammar-detail'); }}>
              <span className="chip chip-gold">{g.level}</span>
              <strong>{g.title}</strong>
              <span>{g.rule}</span>
            </button>
          ))}
          {filtered.length === 0 && <p className="lede">No grammar lesson matches that search yet.</p>}
        </div>
        <section>
          <SectionTitle eyebrow="Conjugation" title="Verb tables" />
          <div className="verb-grid">
            {pack.verbs.map((table) => (
              <article key={`${table.verb}-${table.tense}`} className="card verb-card">
                <h3>{table.verb} <span>· {table.meaning} · {table.tense}</span></h3>
                <table>
                  <tbody>
                    {table.forms.map((f) => (
                      <tr key={f.person}><td>{f.person}</td><td><strong>{f.form}</strong></td></tr>
                    ))}
                  </tbody>
                </table>
              </article>
            ))}
          </div>
        </section>
      </>
    );
  };

  const renderGrammarDetail = () => (
    <>
      <button className="btn btn-ghost" onClick={() => go('grammar')}>← Grammar library</button>
      <article className="card grammar-detail">
        <span className="chip chip-gold">{grammarLesson.level}</span>
        <h2>{grammarLesson.title}</h2>
        <div className="card-inset rule-box"><p className="eyebrow">The rule</p><p>{grammarLesson.rule}</p></div>
        <h3>Why it works this way</h3><p>{grammarLesson.why}</p>
        <h3>See it in the wild</h3>
        {grammarLesson.examples.map((ex, i) => (
          <div key={i} className="example-row">
            <div><strong>{ex.text}</strong><span>{ex.meaning}</span></div>
            <button className="icon-btn" aria-label="Hear example" onClick={() => hear(ex.text)}>
              <Icon name="sound" size={18} />
            </button>
          </div>
        ))}
        <h3>Common mistakes</h3>
        <ul className="mistake-list">{grammarLesson.mistakes.map((m, i) => <li key={i}>{m}</li>)}</ul>
        <h3>Culture behind the grammar</h3><p>{grammarLesson.culture}</p>
        <h3>Practice</h3>
        <GrammarPractice key={grammarLesson.id} lesson={grammarLesson} onCorrect={() => update((p) => (
          p.grammarPracticeDone.includes(grammarLesson.id)
            ? recordAnswer(p, true)
            : awardXp({ ...recordAnswer(p, true), grammarPracticeDone: [...p.grammarPracticeDone, grammarLesson.id] }, 6)
        ))} />
        <button className="btn btn-gold" onClick={() => startLesson()}>Drill it in a lesson</button>
      </article>
    </>
  );

  /* ---------------------------- DICTIONARY ---------------------------- */
  const renderDictionary = () => {
    const categories = ['All', ...Array.from(new Set(pack.vocab.map((v) => v.category)))];
    const filtered = pack.vocab.filter((v) =>
      (dictCategory === 'All' || v.category === dictCategory)
      && (dictLevel === 'All' || v.level === dictLevel)
      && `${v.word} ${v.roman ?? ''} ${v.meaning}`.toLowerCase().includes(dictQuery.toLowerCase()));
    return (
      <>
        <SectionTitle eyebrow={`${pack.name} dictionary`} title="Every word, beautifully kept">
          <span className="chip">{filtered.length} of {pack.vocab.length} words</span>
        </SectionTitle>
        <div className="toolbar card toolbar-filters">
          <div className="search-wrap">
            <Icon name="search" size={18} />
            <input type="search" value={dictQuery} onChange={(e) => setDictQuery(e.target.value)}
              placeholder={`Search ${pack.name} or English…`} aria-label="Search dictionary" />
          </div>
          <select value={dictCategory} onChange={(e) => setDictCategory(e.target.value)} aria-label="Category">
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
          <select value={dictLevel} onChange={(e) => setDictLevel(e.target.value)} aria-label="CEFR level">
            <option>All</option>
            {CEFR_LEVELS.map((l) => <option key={l}>{l}</option>)}
          </select>
        </div>
        <div className="dict-grid">
          {filtered.map((v) => {
            const card = progress.cards[v.id];
            return (
              <article key={v.id} className="card dict-card">
                <div className="dict-top">
                  <strong className="dict-word">{v.word}</strong>
                  <button className="icon-btn" aria-label={`Hear ${v.word}`}
                    onClick={() => hear(v.word)}>
                    <Icon name="sound" size={18} />
                  </button>
                </div>
                {progress.settings.showRomanization && v.roman && <span className="roman">{v.roman}</span>}
                <span className="dict-meaning">{v.meaning}</span>
                <span className="dict-example">{v.example}<em>{v.exampleEn}</em></span>
                <div className="chip-row">
                  <span className="chip">{v.level}</span><span className="chip">{v.pos}</span><span className="chip">{v.category}</span>
                  {card && <span className="chip chip-gold">{masteryLabel(card)}</span>}
                </div>
                {!card && (
                  <button className="btn btn-ghost" onClick={() => update((p) => ({ ...p, cards: { ...p.cards, [v.id]: createCard(v.id) } }))}>
                    Add to review
                  </button>
                )}
              </article>
            );
          })}
          {filtered.length === 0 && <p className="lede">No words match — try a shorter search.</p>}
        </div>
      </>
    );
  };

  /* ------------------------------ CULTURE ----------------------------- */
  const renderCulture = () => (
    <>
      <SectionTitle eyebrow={`${pack.name} · ${pack.family}`} title="Culture & character" />
      <p className="lede">{pack.speakers} · written in {pack.script.toLowerCase()}. Language is a way of
        seeing — these are the customs your words will walk into.</p>
      <div className="culture-grid">
        {pack.culture.map((note) => (
          <article key={note.title} className="card culture-card">
            <span className="feature-icon"><Icon name="globe" /></span>
            <h3>{note.title}</h3><p>{note.body}</p>
          </article>
        ))}
      </div>
      <section className="card">
        <h3>Say it like a local</h3>
        {pack.phrases.slice(0, 6).map((p) => (
          <div key={p.id} className="example-row">
            <div><strong>{p.text}</strong><span>{p.meaning} · {p.situation}</span></div>
            <button className="icon-btn" aria-label="Hear phrase" onClick={() => hear(p.text)}>
              <Icon name="sound" size={18} />
            </button>
          </div>
        ))}
        <button className="btn btn-gold" onClick={() => go('phrasebook')}>Open the phrasebook</button>
      </section>
    </>
  );

  /* --------------------------- LEAGUES & DUELS ------------------------ */
  function startDuel(mode: 'cpu' | 'pass') {
    const questions = generateLesson(pack, { count: 10, seed: Date.now() % 100000, kinds: ['choice', 'fill-blank'] });
    const cpuTotal = cpuDuelScore(Date.now() % 100000, 0.55, 10);
    const rng = mulberry32(Date.now() % 99991);
    const cpuHits = shuffle([...Array(10)].map((_, i) => i < cpuTotal), rng);
    setDuel({ mode, questions, index: 0, scores: [0, 0], cpuHits, selected: '', revealed: false, finished: false });
  }
  function answerDuel(choice: string) {
    if (!duel || duel.revealed) return;
    const q = duel.questions[duel.index];
    const correct = choice === q.answer;
    const scores: [number, number] = [...duel.scores];
    if (duel.mode === 'pass') {
      if (correct) scores[duel.index % 2] += 1;
    } else {
      if (correct) scores[0] += 1;
      if (duel.cpuHits[duel.index]) scores[1] += 1;
    }
    if (correct) playCorrect(); else playWrong();
    setDuel({ ...duel, selected: choice, revealed: true, scores });
  }
  function nextDuel() {
    if (!duel) return;
    if (duel.index + 1 >= duel.questions.length) {
      const won = duel.mode === 'cpu' && duel.scores[0] > duel.scores[1];
      setDuel({ ...duel, finished: true });
      if (won) playFanfare();
      update((p) => awardXp({
        ...p,
        duelsPlayed: p.duelsPlayed + (duel.mode === 'cpu' ? 1 : 0),
        duelsWon: p.duelsWon + (won ? 1 : 0),
      }, won ? 40 : 15));
    } else {
      setDuel({ ...duel, index: duel.index + 1, selected: '', revealed: false });
    }
  }

  const renderLeagues = () => {
    const rivals = ['Amara', 'Kenji', 'Sofía', 'Lukas', 'Priya', 'Mateo', 'Ingrid', 'Yuki', 'Omar'];
    const table = rivals
      .map((name, i) => ({ name, xp: Math.max(20, progress.weeklyXp + ((i * 137) % 420) - 180), you: false }))
      .concat([{ name: 'You', xp: progress.weeklyXp, you: true }])
      .sort((a, b) => b.xp - a.xp);
    return (
      <>
        <SectionTitle eyebrow="Weekly league" title={`${league.league} league`}>
          <span className="chip chip-gold">{progress.weeklyXp} XP this week</span>
        </SectionTitle>
        <div className="card league-progress">
          <div className="lesson-progress"><span style={{ width: `${league.progress * 100}%` }} /></div>
          <p>{league.nextAt ? `${league.nextAt - progress.weeklyXp} XP to the next league.` : 'You hold the highest league. Champagne indeed.'}</p>
        </div>
        <div className="leagues-layout">
          <section className="card">
            <h3>Standings</h3>
            <p className="lede">Practice standings against demo rivals until live leagues launch — your XP and league are real.</p>
            <ol className="league-table">
              {table.map((row, i) => (
                <li key={row.name} className={row.you ? 'is-you' : ''}>
                  <span className="league-rank">{i + 1}</span>
                  <span className="league-name">{row.name}{row.you && ' — that’s you'}</span>
                  <strong>{row.xp} XP</strong>
                </li>
              ))}
            </ol>
          </section>
          <section className="card duel-card">
            <h3>Duels</h3>
            {!duel && (
              <>
                <p>Ten questions. Against the CPU rival, or pass-and-play with someone beside you — five turns each.</p>
                <div className="hero-actions">
                  <button className="btn btn-gold" onClick={() => startDuel('cpu')}><Icon name="swords" size={18} /> Duel the CPU</button>
                  <button className="btn" onClick={() => startDuel('pass')}>Pass &amp; play</button>
                </div>
                <p className="lede">{progress.duelsWon} wins from {progress.duelsPlayed} CPU duels.</p>
              </>
            )}
            {duel && !duel.finished && (
              <>
                <div className="duel-score">
                  <span className={duel.mode === 'pass' && duel.index % 2 === 0 ? 'is-turn' : ''}>
                    {duel.mode === 'pass' ? 'Player 1' : 'You'} · {duel.scores[0]}
                  </span>
                  <strong>Round {duel.index + 1} / {duel.questions.length}</strong>
                  <span className={duel.mode === 'pass' && duel.index % 2 === 1 ? 'is-turn' : ''}>
                    {duel.mode === 'pass' ? 'Player 2' : 'CPU rival'} · {duel.scores[1]}
                  </span>
                </div>
                {duel.mode === 'pass' && <p className="eyebrow">Player {(duel.index % 2) + 1}, your turn — pass the device</p>}
                <h4 className="lesson-prompt">{duel.questions[duel.index].prompt}</h4>
                <div className="choice-grid">
                  {duel.questions[duel.index].choices!.map((choice, choiceIndex) => (
                    <button key={`${choice}-${choiceIndex}`} disabled={duel.revealed}
                      className={`choice-btn ${duel.revealed && choice === duel.questions[duel.index].answer ? 'is-correct' : ''} ${duel.revealed && duel.selected === choice && choice !== duel.questions[duel.index].answer ? 'is-wrong' : ''}`}
                      onClick={() => answerDuel(choice)}>{choice}</button>
                  ))}
                </div>
                {duel.revealed && (
                  <>
                    <p className="speech-note">{duel.questions[duel.index].explanation}
                      {duel.mode === 'cpu' && (duel.cpuHits[duel.index] ? ' The CPU answered correctly too.' : ' The CPU missed this one.')}</p>
                    <button className="btn btn-gold" onClick={nextDuel}>
                      {duel.index + 1 >= duel.questions.length ? 'See the result' : 'Next round'}
                    </button>
                  </>
                )}
              </>
            )}
            {duel && duel.finished && (
              <>
                <h4 className="lesson-prompt">
                  {duel.scores[0] === duel.scores[1] ? 'An honourable draw.'
                    : duel.mode === 'pass'
                      ? `Player ${duel.scores[0] > duel.scores[1] ? 1 : 2} takes the crown.`
                      : duel.scores[0] > duel.scores[1] ? 'Victory — champagne earned.' : 'The CPU rival edges it this time.'}
                </h4>
                <p className="duel-final">{duel.scores[0]} — {duel.scores[1]}</p>
                <div className="hero-actions">
                  <button className="btn btn-gold" onClick={() => startDuel(duel.mode)}>Rematch</button>
                  <button className="btn" onClick={() => setDuel(null)}>Done</button>
                </div>
              </>
            )}
          </section>
        </div>
      </>
    );
  };

  /* ----------------------------- PLACEMENT ---------------------------- */
  const placementPool = useMemo(() => buildPlacementPool(pack, 2026), [pack]);
  const placementQuestion = placement ? nextPlacementQuestion(placementPool, placement) : null;
  const placementDone = placement !== null && placement.asked.length >= 12;
  // Keyboard lesson flow: 1-9 chooses, Enter checks/continues, Escape
  // leaves the welcome flow. Typing in a field is never intercepted, and
  // Enter on a focused button keeps its native behaviour.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (onboardingStep !== null) {
        if (event.key === 'Escape') skipOnboarding();
        return;
      }
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA'
        || target.tagName === 'SELECT' || target.isContentEditable)) return;
      const digit = /^[1-9]$/.test(event.key) ? Number(event.key) - 1 : -1;
      if (view === 'lesson' && exercise && !verdict && digit >= 0
        && (exercise.kind === 'choice' || exercise.kind === 'fill-blank')) {
        const choice = exercise.choices?.[digit];
        if (choice) { setSelected(choice); playClick(); }
        return;
      }
      if (view === 'placement' && placement && !placementDone && placementQuestion && digit >= 0) {
        const choice = placementQuestion.choices[digit];
        if (choice) setPlacementSelected(choice);
        return;
      }
      if (view === 'leagues' && duel && !duel.finished && !duel.revealed && digit >= 0) {
        const choice = duel.questions[duel.index]?.choices?.[digit];
        if (choice) answerDuel(choice);
        return;
      }
      if (view === 'review' && reviewFlipped && digit >= 0 && digit < 4) {
        gradeReview((['again', 'hard', 'good', 'easy'] as ReviewButton[])[digit]);
        return;
      }
      if (event.key !== 'Enter' || (target && (target.tagName === 'BUTTON' || target.tagName === 'A'))) return;
      if (view === 'lesson' && lesson && !lesson.finished) {
        if (verdict) nextExercise();
        else if (givenAnswer().trim()) checkAnswer();
      } else if (view === 'placement' && placement && !placementDone && placementQuestion && placementSelected) {
        const correct = placementSelected === placementQuestion.answer;
        if (correct) playCorrect(); else playWrong();
        setPlacement(answerPlacement(placement, placementQuestion, correct));
        setPlacementSelected('');
      } else if (view === 'review' && currentCard && !reviewFlipped) {
        setReviewFlipped(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const renderPlacement = () => (
    <>
      <SectionTitle eyebrow={`${pack.name} placement`} title="Find your level" />
      {!placement && (
        <section className="card empty-card">
          <p>Twelve adaptive questions. Answer well and the ladder climbs from A1 toward C2;
            miss and it eases back — so the result is your true level, not a guess.</p>
          {placementLevel && <p className="chip chip-gold">Current placement: {placementLevel}</p>}
          <button className="btn btn-gold btn-large" onClick={() => { setPlacement(startPlacement()); setPlacementSelected(''); }}>
            <Icon name="target" /> Begin placement
          </button>
        </section>
      )}
      {placement && !placementDone && placementQuestion && (
        <section className="card lesson-card">
          <div className="lesson-progress"><span style={{ width: `${(placement.asked.length / 12) * 100}%` }} /></div>
          <p className="eyebrow">Question {placement.asked.length + 1} of 12 · probing {placementQuestion.level}</p>
          <h2 className="lesson-prompt">{placementQuestion.prompt}</h2>
          <div className="choice-grid">
            {placementQuestion.choices.map((choice, choiceIndex) => (
              <button key={`${choice}-${choiceIndex}`} className={`choice-btn ${placementSelected === choice ? 'is-selected' : ''}`}
                aria-pressed={placementSelected === choice}
                onClick={() => setPlacementSelected(choice)}>{choice}</button>
            ))}
          </div>
          <button className="btn btn-gold btn-large" disabled={!placementSelected}
            onClick={() => {
              const correct = placementSelected === placementQuestion.answer;
              if (correct) playCorrect(); else playWrong();
              setPlacement(answerPlacement(placement, placementQuestion, correct));
              setPlacementSelected('');
            }}>Answer</button>
        </section>
      )}
      {placement && placementDone && (() => {
        const result = placementResult(placement);
        return (
          <section className="card lesson-summary">
            <p className="eyebrow">Placement complete</p>
            <div className="placement-badge">{result.level}</div>
            <h2>{result.summary}</h2>
            <p>{result.score}% across the adaptive ladder.</p>
            <div className="hero-actions">
              <button className="btn btn-gold btn-large" onClick={() => {
                update((p) => awardXp({ ...p, placementLevel: { ...p.placementLevel, [pack.code]: result.level } }, 25));
                setPlacement(null); go('path');
              }}>Open my path at {result.level}</button>
              <button className="btn btn-large" onClick={() => setPlacement(null)}>Retake later</button>
            </div>
          </section>
        );
      })()}
    </>
  );

  /* ------------------------------ PROFILE ----------------------------- */
  const renderProfile = () => {
    const days: { label: string; xp: number }[] = [];
    for (let i = 13; i >= 0; i -= 1) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
      days.push({ label: 'SMTWTFS'[d.getDay()], xp: progress.xpByDay[key] ?? 0 });
    }
    const overall = accuracy(progress.answersCorrect, progress.answersTotal);
    return (
      <>
        <SectionTitle eyebrow="Your analytics"
          title={displayName ? `The shape of your progress, ${displayName}` : 'The shape of your progress'}>
          <span className="hero-actions profile-actions">
            <button className="btn btn-ghost" onClick={() => go('account')}>
              {session ? 'My account' : 'Sign in'}
            </button>
            <button className="btn btn-ghost" onClick={() => go('achievements')}>Achievements</button>
          </span>
        </SectionTitle>
        <div className="profile-hero card">
          <ProgressRing value={level.progress} size={118} label={`Lv ${level.level}`} sub={`${level.intoLevel}/${level.levelSize} XP`} />
          <div className="profile-facts">
            <span><strong>{progress.xp.toLocaleString()}</strong> total XP</span>
            <span><strong>{streak} days</strong> current streak (best {Math.max(progress.bestStreak, streak)})</span>
            <span><strong>{overall}%</strong> accuracy · {progress.answersCorrect}/{progress.answersTotal} answers</span>
            <span><strong>{progress.lessonsCompleted}</strong> lessons · <strong>{progress.completedUnits.length}</strong> units complete</span>
            <span><strong>{league.league}</strong> league · {progress.weeklyXp} XP this week</span>
            <span><strong>{pack.name}</strong>{placementLevel ? ` · placed ${placementLevel}` : ' · not placed yet'}</span>
          </div>
        </div>
        <div className="chart-grid">
          <section className="card"><h3>XP — last 7 days</h3>
            <BarChart data={days.slice(7).map((d) => d.xp)} labels={days.slice(7).map((d) => d.label)} /></section>
          <section className="card"><h3>XP momentum — last 14 days</h3>
            <LineChart data={days.map((d) => d.xp)} /></section>
          <section className="card"><h3>Consistency — last 10 weeks</h3>
            <Heatmap activeDays={progress.activeDays} xpByDay={progress.xpByDay} />
            <p className="lede">Deeper champagne, stronger day.</p></section>
          <section className="card"><h3>Memory health</h3>
            <div className="stat-row stat-row-tight">
              <div className="stat-card card-inset"><strong>{allCards.length}</strong><span>cards</span></div>
              <div className="stat-card card-inset"><strong>{due.length}</strong><span>due now</span></div>
              <div className="stat-card card-inset"><strong>{Math.round(retentionEstimate(allCards) * 100)}%</strong><span>retention</span></div>
            </div>
            <button className="btn btn-gold" onClick={() => go('review')}>Review now</button>
          </section>
        </div>
        <section>
          <SectionTitle eyebrow="All languages" title="Your eight doors" />
          <div className="lang-grid">
            {LANGUAGES.map((l) => (
              <button key={l.code} className={`lang-card ${l.code === pack.code ? 'is-active' : ''}`}
                aria-pressed={l.code === pack.code} onClick={() => chooseLanguage(l.code)}>
                <span className="lang-badge">{l.flagLabel}</span>
                <strong>{l.name}</strong>
                <span className="lang-meta">{progress.placementLevel[l.code] ? `Placed ${progress.placementLevel[l.code]}` : 'Not placed yet'}</span>
                <span className="lang-meta">{progress.completedUnits.filter((u) => u.startsWith(l.code)).length} units complete</span>
              </button>
            ))}
          </div>
        </section>
      </>
    );
  };

  /* ---------------------------- ACHIEVEMENTS -------------------------- */
  const renderAchievements = () => {
    const list = achievements(progress);
    return (
      <>
        <SectionTitle eyebrow="Honours" title="Achievements">
          <span className="chip chip-gold">{list.filter((a) => a.unlocked).length} of {list.length} unlocked</span>
        </SectionTitle>
        <div className="achievement-grid">
          {list.map((a) => (
            <article key={a.id} className={`card achievement-card ${a.unlocked ? 'is-unlocked' : 'is-locked'}`}>
              <span className="achievement-medal"><Icon name={a.unlocked ? 'trophy' : 'star'} size={26} /></span>
              <strong>{a.title}</strong>
              <span>{a.detail}</span>
              <div className="lesson-progress"><span style={{ width: `${a.progress * 100}%` }} /></div>
              <span className="chip">{a.unlocked ? 'Unlocked' : `${Math.round(a.progress * 100)}% there`}</span>
            </article>
          ))}
        </div>
      </>
    );
  };

  /* ------------------------------ MISTAKES ---------------------------- */
  const renderMistakes = () => {
    const open = progress.mistakes.filter((m) => !m.resolved);
    const resolved = progress.mistakes.filter((m) => m.resolved);
    return (
      <>
        <SectionTitle eyebrow="Mistake notebook" title="Misses become mastery">
          <span className="chip chip-gold">{open.length} to conquer</span>
        </SectionTitle>
        {open.length === 0 && (
          <section className="card empty-card">
            <h3>A clean notebook</h3>
            <p>When an answer misses in a lesson, it lands here with the correct form — kept until you conquer it.</p>
            <button className="btn btn-gold" onClick={() => startLesson()}>Take a lesson</button>
          </section>
        )}
        <div className="mistake-grid">
          {open.map((m) => (
            <article key={m.id} className="card mistake-card">
              <span className="chip">{languageByCode(m.lang).name}</span>
              <p className="mistake-prompt">{m.prompt}</p>
              <p className="mistake-given">You said: <span>{m.given || '—'}</span></p>
              <p className="mistake-expected">Say: <strong>{m.expected}</strong></p>
              <div className="hero-actions">
                <button className="btn" onClick={() => hear(m.expected, m.lang)}>
                  <Icon name="sound" size={16} /> Hear it
                </button>
                <button className="btn btn-gold" onClick={() => {
                  update((p) => awardXp(resolveMistake(p, m.id), 5)); playCorrect();
                }}>I’ve got it now</button>
              </div>
            </article>
          ))}
        </div>
        {resolved.length > 0 && <p className="lede">{resolved.length} conquered mistake{resolved.length === 1 ? '' : 's'} — proof the notebook works.</p>}
      </>
    );
  };

  /* ----------------------------- PHRASEBOOK --------------------------- */
  const renderPhrasebook = () => {
    const situations = ['All', ...Array.from(new Set(pack.phrases.map((p) => p.situation)))];
    const filtered = pack.phrases.filter((p) => phraseSituation === 'All' || p.situation === phraseSituation);
    return (
      <>
        <SectionTitle eyebrow={`${pack.name} phrasebook`} title="Say the right thing, anywhere" />
        <div className="toolbar card">
          <select value={phraseSituation} onChange={(e) => setPhraseSituation(e.target.value)} aria-label="Situation">
            {situations.map((s) => <option key={s}>{s}</option>)}
          </select>
          <span className="lede">{filtered.length} phrases</span>
        </div>
        <div className="phrase-grid">
          {filtered.map((p) => (
            <article key={p.id} className="card phrase-card">
              <strong className="phrase-text">{p.text}</strong>
              {progress.settings.showRomanization && p.roman && <span className="roman">{p.roman}</span>}
              <span>{p.meaning}</span>
              <div className="chip-row"><span className="chip">{p.situation}</span><span className="chip">{p.level}</span></div>
              <div className="hero-actions">
                <button className="btn" onClick={() => hear(p.text)}>
                  <Icon name="sound" size={16} /> Hear
                </button>
                <button className={`btn btn-ghost ${copiedId === p.id ? 'copy-done' : ''}`}
                  onClick={() => void copyText(p.id, p.text)}>{copiedId === p.id ? 'Copied ✓' : 'Copy'}</button>
              </div>
            </article>
          ))}
        </div>
      </>
    );
  };

  /* ------------------------------- SCRIPT ----------------------------- */
  const scriptItems = pack.scriptItems ?? [];
  const renderScript = () => {
    const quizItem = scriptQuiz ? scriptItems[scriptQuiz.index % scriptItems.length] : null;
    const quizChoices = quizItem
      ? shuffle([quizItem.roman,
          ...shuffle([...new Set(scriptItems.map((s) => s.roman))].filter((r) => r !== quizItem.roman),
            mulberry32(scriptQuiz!.index * 97 + 13)).slice(0, 3)],
          mulberry32(scriptQuiz!.index * 131 + 7))
      : [];
    return (
      <>
        <SectionTitle eyebrow={`${pack.name} script`} title={`${pack.script} trainer`} />
        <p className="lede">Learn each character’s sound and shape, then test yourself. Tap any character to hear its example.</p>
        <div className="script-grid">
          {scriptItems.map((item) => (
            <button key={item.char} className="script-card" onClick={() => hear(item.example)}
              aria-label={`${item.char}, read ${item.roman}. Hear the example: ${item.example}`}>
              <span className="script-char">{item.char}</span>
              <strong>{item.roman}</strong>
              <span>{item.sound}</span>
              <span className="script-example">{item.example}</span>
            </button>
          ))}
        </div>
        <section className="card lesson-card">
          <h3>Character quiz</h3>
          {!scriptQuiz && (
            <button className="btn btn-gold" onClick={() => setScriptQuiz({ index: 0, score: 0, total: 0, picked: '' })}>
              Start the quiz
            </button>
          )}
          {scriptQuiz && quizItem && (
            <>
              <p className="eyebrow">Score {scriptQuiz.score} / {scriptQuiz.total}</p>
              <div className="script-quiz-char">{quizItem.char}</div>
              <p>How is this character read?</p>
              <div className="choice-grid">
                {quizChoices.map((choice, choiceIndex) => (
                  <button key={`${choice}-${choiceIndex}`} disabled={!!scriptQuiz.picked}
                    className={`choice-btn ${scriptQuiz.picked && choice === quizItem.roman ? 'is-correct' : ''} ${scriptQuiz.picked === choice && choice !== quizItem.roman ? 'is-wrong' : ''}`}
                    onClick={() => {
                      const correct = choice === quizItem.roman;
                      if (correct) {
                        playCorrect();
                        const key = `${pack.code}:${quizItem.char}`;
                        update((p) => (p.scriptMastered.includes(key)
                          ? p
                          : awardXp({ ...p, scriptMastered: [...p.scriptMastered, key] }, 4)));
                      } else playWrong();
                      setScriptQuiz({ ...scriptQuiz, picked: choice, score: scriptQuiz.score + (correct ? 1 : 0), total: scriptQuiz.total + 1 });
                    }}>{choice}</button>
                ))}
              </div>
              {scriptQuiz.picked && (
                <>
                  <p className="speech-note">{quizItem.char} reads “{quizItem.roman}” — {quizItem.sound}. Example: {quizItem.example}</p>
                  <button className="btn btn-gold" onClick={() => setScriptQuiz({ ...scriptQuiz, index: scriptQuiz.index + 1, picked: '' })}>
                    Next character
                  </button>
                </>
              )}
            </>
          )}
        </section>
      </>
    );
  };

  /* ------------------------------ ACCOUNT ----------------------------- */
  const renderAccount = () => {
    const configured = apiBaseUrl() !== null;
    return (
      <>
        <SectionTitle eyebrow="Your account" title={session ? `Welcome, ${displayName || 'learner'}` : 'Sign in to Verbalyx'}>
          <span className={`chip ${apiStatus === 'online' ? 'chip-gold' : ''}`}>
            {apiStatus === 'checking' ? 'Checking API' : apiStatus === 'online' ? 'API online'
              : apiStatus === 'offline' ? 'API offline' : 'On-device only'}
          </span>
        </SectionTitle>

        {authError && <div className="notice-banner notice-error" role="alert"><span>{authError}</span></div>}
        {authNote && <div className="notice-banner" role="status"><span>{authNote}</span></div>}

        {session ? (
          <section className="card account-card">
            <div className="account-identity">
              <span className="account-avatar" aria-hidden="true">{(displayName || session.user.email || 'V')[0].toUpperCase()}</span>
              <div>
                <strong>{displayName || 'Verbalyx learner'}</strong>
                <span>{session.user.email}</span>
                <span className="chip-row">
                  <span className="chip chip-gold">Signed in</span>
                  {session.user.isDemoSeed && <span className="chip">Demo account</span>}
                  {session.authMode === 'demo' && <span className="chip">Demo auth</span>}
                </span>
              </div>
            </div>
            {session.user.isDemoSeed && (
              <p className="honest-note">This is the seeded demo learner provided by the Verbalyx API,
                not a personal account. Register with your own email for an account that is yours.</p>
            )}
            <p className="honest-note">Your XP, streaks and review cards are saved on this device.
              Signing in identifies you to the Verbalyx API; it does not move or merge on-device
              progress, so nothing here can silently overwrite your learning.</p>
            <form className="auth-form" onSubmit={(e) => { e.preventDefault(); void saveDisplayName(); }}>
              <label className="field-label" htmlFor="account-display-name">Display name</label>
              <div className="auth-inline">
                <input id="account-display-name" className="text-input" value={nameDraft}
                  onChange={(e) => setNameDraft(e.target.value)}
                  placeholder={displayName || 'What should Verbalyx call you?'}
                  autoComplete="name" maxLength={80} />
                <button className="btn btn-gold" type="submit" disabled={authBusy || !nameDraft.trim()}>
                  {authBusy ? 'Saving…' : 'Save name'}
                </button>
              </div>
            </form>
            <div className="hero-actions">
              <button className="btn" onClick={() => void signOut()} disabled={authBusy}>
                {authBusy ? 'Signing out…' : 'Sign out'}
              </button>
              <button className="btn btn-ghost" onClick={() => go('profile')}>View my progress</button>
            </div>
          </section>
        ) : configured ? (
          <section className="card account-card">
            <div className="auth-tabs" role="group" aria-label="Sign in or create an account">
              <button className={`btn ${authMode === 'login' ? 'btn-gold' : ''}`} aria-pressed={authMode === 'login'}
                onClick={() => { setAuthMode('login'); setAuthError(''); }}>Sign in</button>
              <button className={`btn ${authMode === 'register' ? 'btn-gold' : ''}`} aria-pressed={authMode === 'register'}
                onClick={() => { setAuthMode('register'); setAuthError(''); }}>Create account</button>
            </div>
            <form className="auth-form" onSubmit={(e) => { e.preventDefault(); void submitAuth(); }}>
              {authMode === 'register' && (
                <>
                  <label className="field-label" htmlFor="auth-name">Display name</label>
                  <input id="auth-name" className="text-input" value={authName}
                    onChange={(e) => setAuthName(e.target.value)} placeholder="What should Verbalyx call you?"
                    autoComplete="name" maxLength={80} required />
                </>
              )}
              <label className="field-label" htmlFor="auth-email">Email</label>
              <input id="auth-email" className="text-input" type="email" value={authEmail}
                onChange={(e) => setAuthEmail(e.target.value)} placeholder="you@example.com"
                autoComplete="email" required />
              <label className="field-label" htmlFor="auth-password">Password</label>
              <input id="auth-password" className="text-input" type="password" value={authPassword}
                onChange={(e) => setAuthPassword(e.target.value)}
                placeholder={authMode === 'register' ? 'At least 8 characters' : 'Your password'}
                autoComplete={authMode === 'register' ? 'new-password' : 'current-password'}
                minLength={authMode === 'register' ? 8 : undefined} required />
              <button className="btn btn-gold btn-large auth-submit" type="submit" disabled={authBusy}>
                {authBusy ? 'One moment…' : authMode === 'register' ? 'Create my account' : 'Sign in'}
              </button>
            </form>
            <div className="auth-divider" aria-hidden="true"><span>or</span></div>
            <button className="btn btn-large auth-submit" onClick={() => void submitDemo()} disabled={authBusy}>
              Try the demo account
            </button>
            <p className="honest-note">The demo account is a seeded demo learner on the Verbalyx API,
              labelled as demo wherever it appears. Prefer to stay local? Close this page and keep
              learning — every lesson, review and streak works on this device without an account.</p>
          </section>
        ) : (
          <section className="card account-card">
            <h3>Local-only mode</h3>
            <p className="honest-note">This build of Verbalyx has no API configured, so there is no
              account to sign in to here — and Verbalyx will not pretend otherwise. Everything that
              matters still works: all eight languages, lessons, spaced review, streaks and
              analytics, saved on this device. When an API is configured for this build, sign-in,
              registration and the demo account will appear on this page.</p>
          </section>
        )}

        {!session && (
          <section className="card account-card">
            <h3>What Verbalyx calls you</h3>
            <p className="honest-note">{displayName
              ? `Currently “${displayName}”, shown in your profile and settings.`
              : 'Set a display name for your profile and settings. It stays on this device until you sign in.'}</p>
            <form className="auth-form" onSubmit={(e) => { e.preventDefault(); void saveDisplayName(); }}>
              <label className="field-label" htmlFor="local-display-name">Display name</label>
              <div className="auth-inline">
                <input id="local-display-name" className="text-input" value={nameDraft}
                  onChange={(e) => setNameDraft(e.target.value)}
                  placeholder={displayName || 'Your name'} autoComplete="name" maxLength={80} />
                <button className="btn btn-gold" type="submit" disabled={authBusy || !nameDraft.trim()}>
                  {authBusy ? 'Saving…' : 'Save name'}
                </button>
              </div>
            </form>
          </section>
        )}
      </>
    );
  };

  /* ----------------------------- SETTINGS ---------------------------- */
  const renderSettings = () => {
    const s = progress.settings;
    const set = (patch: Partial<Progress['settings']>) => update((p) => ({ ...p, settings: { ...p.settings, ...patch } }));
    return (
      <>
        <SectionTitle eyebrow="Preferences" title="Settings" />
        <section className="card settings-card">
          <label className="setting-row">
            <span><strong>Learning language</strong><small>Your current course</small></span>
            <select value={pack.code} onChange={(e) => chooseLanguage(e.target.value as LangCode)}>
              {LANGUAGES.map((l) => <option key={l.code} value={l.code}>{l.name} — {l.nativeName}</option>)}
            </select>
          </label>
          <label className="setting-row">
            <span><strong>Daily goal</strong><small>XP to earn each day</small></span>
            <select value={s.dailyGoalXp} onChange={(e) => set({ dailyGoalXp: Number(e.target.value) })}>
              {[20, 50, 100, 150, 200].map((n) => <option key={n} value={n}>{n} XP</option>)}
            </select>
          </label>
          <label className="setting-row">
            <span><strong>Speech speed</strong><small>{s.speechRate.toFixed(2)}× for text-to-speech</small></span>
            <input type="range" min={0.5} max={1.2} step={0.02} value={s.speechRate}
              onChange={(e) => set({ speechRate: Number(e.target.value) })} />
          </label>
          {([
            ['sound', 'Sound effects', 'Gentle tones for answers and milestones'],
            ['showRomanization', 'Romanization', 'Show pronunciation guides where available'],
            ['autoplayAudio', 'Autoplay listening audio', 'Play dictation audio as the exercise opens'],
          ] as [keyof Progress['settings'], string, string][]).map(([key, title, detail]) => (
            <label key={key} className="setting-row">
              <span><strong>{title}</strong><small>{detail}</small></span>
              <input type="checkbox" checked={Boolean(s[key])} onChange={(e) => set({ [key]: e.target.checked })} />
            </label>
          ))}
          <div className="setting-row">
            <span><strong>Soundtrack</strong><small>A generated emerald pad, composed live by WebAudio</small></span>
            <button className="btn" onClick={() => {
              if (soundtrackOn) { stopSoundtrack(); setSoundtrackOn(false); }
              else if (!progress.settings.sound) setNotice('Sound effects are off in Settings — turn them on to hear the soundtrack.');
              else if (!startSoundtrack()) setNotice('Audio could not start in this browser, so the soundtrack cannot play here.');
              else setSoundtrackOn(true);
            }}>{soundtrackOn ? 'Stop soundtrack' : 'Play soundtrack'}</button>
          </div>
          <div className="setting-row">
            <span><strong>Speech tools on this device</strong>
              <small>
                Text-to-speech: {speechSynthesisAvailable() ? 'available' : 'not available'} ·
                Recognition: {speechRecognitionAvailable() ? 'available' : 'not available — typed transcript scoring is used instead'}
              </small></span>
          </div>
          <div className="setting-row">
            <span><strong>Verbalyx API</strong>
              <small>{apiStatus === 'checking' ? 'Checking the configured API…'
                : apiStatus === 'online' ? 'API online. Learning progress on this device stays saved locally.'
                : apiStatus === 'offline' ? 'API unreachable right now. Learning continues fully on this device; nothing is lost.'
                : 'No API configured for this build. Learning works fully on this device and progress is saved locally.'}</small></span>
            <span className={`chip ${apiStatus === 'online' ? 'chip-gold' : ''}`}>
              {apiStatus === 'checking' ? 'Checking' : apiStatus === 'online' ? 'Online' : apiStatus === 'offline' ? 'Offline' : 'On-device'}
            </span>
          </div>
          <div className="setting-row">
            <span><strong>Account</strong>
              <small>{session
                ? `Signed in as ${displayName || session.user.email}${session.user.isDemoSeed ? ' (demo account)' : ''}`
                : displayName ? `On this device as ${displayName} — not signed in`
                : 'Not signed in. Learning works fully on this device.'}</small></span>
            <button className="btn" onClick={() => go('account')}>{session ? 'Manage account' : 'Sign in'}</button>
          </div>
          <label className="setting-row">
            <span><strong>Daily goal reminder</strong>
              <small>{reminderPermission === 'unsupported'
                ? 'Notifications are not supported in this browser.'
                : reminderPermission === 'denied'
                  ? 'Notifications are blocked in your browser site settings, so reminders cannot show.'
                  : 'A gentle nudge when you open Verbalyx after your chosen time with the daily goal unmet. '
                    + 'There is no push server, so a closed app cannot be woken — reminders appear on open, and while the app stays open.'}</small></span>
            <input type="checkbox" checked={s.remindersEnabled}
              disabled={reminderPermission === 'unsupported'}
              onChange={(e) => void toggleReminders(e.target.checked)}
              aria-label="Daily goal reminder" />
          </label>
          <label className="setting-row">
            <span><strong>Reminder time</strong><small>Earliest local time a reminder may show, once a day</small></span>
            <input type="time" value={s.reminderTime}
              onChange={(e) => set({ reminderTime: e.target.value || '19:00' })}
              aria-label="Reminder time" />
          </label>
          {s.remindersEnabled && reminderPermission === 'granted' && (
            <div className="setting-row">
              <span><strong>Test reminder</strong><small>See exactly what the daily reminder looks like</small></span>
              <button className="btn" onClick={() => {
                void showDailyReminder(progress).then((shown) => {
                  if (!shown) setNotice('The reminder could not be shown. Check notification permission for Verbalyx in your browser.');
                });
              }}>Send test</button>
            </div>
          )}
          <div className="setting-row">
            <span><strong>Install Verbalyx</strong>
              <small>{installPrompt
                ? 'Add Verbalyx to your home screen for a full-screen app that opens offline.'
                : 'Verbalyx is installable from your browser menu (“Add to Home Screen” / “Install app”) where supported, and opens offline once visited.'}</small></span>
            {installPrompt && (
              <button className="btn btn-gold" onClick={() => {
                void installPrompt.prompt().then(() => setInstallPrompt(null)).catch(() => setInstallPrompt(null));
              }}>Install</button>
            )}
          </div>
          <div className="setting-row">
            <span><strong>Welcome tour</strong><small>Replay the first-run introduction, language and goal choices</small></span>
            <button className="btn" onClick={() => {
              setOnboardingLang(pack.code); setOnboardingGoal(s.dailyGoalXp); setOnboardingStep(0);
            }}>Replay</button>
          </div>
          <div className="setting-row danger-row">
            <span><strong>Reset progress</strong><small>XP, streaks, cards and mistakes on this device</small></span>
            {!confirmReset
              ? <button className="btn" onClick={() => setConfirmReset(true)}>Reset…</button>
              : <span className="hero-actions">
                  <button className="btn btn-gold" onClick={() => { setProgress(clearProgress()); setConfirmReset(false); setOnboardingStep(0); go('home'); }}>Yes, reset everything</button>
                  <button className="btn" onClick={() => setConfirmReset(false)}>Keep my progress</button>
                </span>}
          </div>
        </section>
      </>
    );
  };

  const body: Record<View, () => ReactElement> = {
    home: renderHome, path: renderPath, lesson: renderLesson, review: renderReview,
    conversation: renderConversation, grammar: renderGrammar, 'grammar-detail': renderGrammarDetail,
    dictionary: renderDictionary, culture: renderCulture, leagues: renderLeagues,
    placement: renderPlacement, profile: renderProfile, achievements: renderAchievements,
    mistakes: renderMistakes, phrasebook: renderPhrasebook, script: renderScript, settings: renderSettings, account: renderAccount,
    pricing: () => <PricingView />, notifications: () => <NotificationsView learner={learnerState} />,
  };

  /* ---------------------------- ONBOARDING ---------------------------- */
  const onboardingGoals: [number, string, string][] = [
    [20, 'Gentle', 'About five calm minutes a day'],
    [50, 'Steady', 'The classic daily rhythm'],
    [100, 'Committed', 'Serious momentum, every day'],
    [150, 'Immersed', 'For the beautifully obsessed'],
  ];
  const renderOnboarding = () => {
    if (onboardingStep === null) return null;
    const stepTitles = ['Welcome to Verbalyx', 'Choose your language', 'Set your daily goal', 'Where shall we begin?'];
    return (
      <div className="onboarding-backdrop">
        <section className="onboarding-card card" role="dialog" aria-modal="true"
          aria-labelledby="onboarding-title" aria-describedby="onboarding-step-note">
          <div className="onboarding-top">
            <span className="brand-mark" aria-hidden="true">V</span>
            <div className="onboarding-dots" aria-hidden="true">
              {stepTitles.map((title, i) => (
                <span key={title} className={i <= onboardingStep ? 'is-done' : ''} />
              ))}
            </div>
            <button className="btn btn-ghost" onClick={skipOnboarding}>Skip</button>
          </div>
          <p className="eyebrow" id="onboarding-step-note">Step {onboardingStep + 1} of {stepTitles.length}</p>
          <h2 id="onboarding-title" ref={onboardingHeadingRef} tabIndex={-1}>{stepTitles[onboardingStep]}</h2>

          {onboardingStep === 0 && (
            <>
              <p className="lede">Speak the world, beautifully. Eight languages, real conversation
                from the first minute, and a memory engine that brings every word back exactly
                when you are about to forget it.</p>
              <ul className="onboarding-points">
                <li><Icon name="mic" size={18} /> Listening, speaking, typing and translation in every lesson</li>
                <li><Icon name="review" size={18} /> Spaced repetition scheduled around your forgetting curve</li>
                <li><Icon name="path" size={18} /> A CEFR course path from first greetings to near-native polish</li>
              </ul>
              <p className="honest-note">No account needed: your progress is saved on this device,
                and Verbalyx works offline once it has loaded.</p>
            </>
          )}

          {onboardingStep === 1 && (
            <div className="onboarding-langs" role="group" aria-label="Choose your language">
              {LANGUAGES.map((l) => (
                <button key={l.code} className={`lang-card ${l.code === onboardingLang ? 'is-active' : ''}`}
                  aria-pressed={l.code === onboardingLang} onClick={() => setOnboardingLang(l.code)}>
                  <span className="lang-badge">{l.flagLabel}</span>
                  <strong>{l.name}</strong>
                  <span className="lang-native">{l.nativeName}</span>
                  <span className="lang-meta">{l.greeting}</span>
                </button>
              ))}
            </div>
          )}

          {onboardingStep === 2 && (
            <>
              <p className="lede">A goal you can keep beats a goal that impresses. You can change
                this any time in Settings, and turn on a daily reminder there too.</p>
              <div className="onboarding-goals" role="group" aria-label="Choose your daily goal">
                {onboardingGoals.map(([xp, label, detail]) => (
                  <button key={xp} className={`choice-btn ${onboardingGoal === xp ? 'is-selected' : ''}`}
                    aria-pressed={onboardingGoal === xp} onClick={() => setOnboardingGoal(xp)}>
                    <strong>{xp} XP · {label}</strong>
                    <span className="onboarding-goal-detail">{detail}</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {onboardingStep === 3 && (
            <>
              <p className="lede">New to {languageByCode(onboardingLang).name}? Start at the first
                unit and build beautifully. Already speak some? The twelve-question placement
                test finds your true level and unlocks the path to match.</p>
              <div className="onboarding-choices">
                <button className="btn btn-gold btn-large" onClick={() => finishOnboarding('lesson', true)}>
                  <Icon name="mic" /> Start my first lesson
                </button>
                <button className="btn btn-large" onClick={() => finishOnboarding('placement')}>
                  <Icon name="target" /> Take the placement test
                </button>
                <button className="btn btn-ghost" onClick={() => finishOnboarding('home')}>
                  Explore Verbalyx first
                </button>
              </div>
            </>
          )}

          {onboardingStep < 3 && (
            <div className="onboarding-actions">
              {onboardingStep > 0
                ? <button className="btn" onClick={() => setOnboardingStep(onboardingStep - 1)}>Back</button>
                : <span />}
              <button className="btn btn-gold btn-large" onClick={() => setOnboardingStep(onboardingStep + 1)}>
                {onboardingStep === 0 ? 'Begin' : 'Continue'}
              </button>
            </div>
          )}
          {onboardingStep === 3 && (
            <div className="onboarding-actions">
              <button className="btn" onClick={() => setOnboardingStep(2)}>Back</button>
            </div>
          )}
        </section>
      </div>
    );
  };

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="top-nav">
        <button className="brand" onClick={() => go('home')} aria-label="Verbalyx home">
          <span className="brand-mark"><img src={iconMoodInfo.iconPath} alt={iconMoodInfo.ariaLabel} width={40} height={40} /></span>
          <span className="brand-text">Verbalyx<small>speak the world, beautifully</small></span>
        </button>
        <nav className="top-links" aria-label="Primary">
          {NAV.map((item) => (
            <button key={item.view} className={view === item.view ? 'is-active' : ''}
              aria-current={view === item.view ? 'page' : undefined} onClick={() => go(item.view)}>
              <Icon name={item.icon} size={17} />{item.label}
            </button>
          ))}
        </nav>
        <div className="top-actions">
          <select className="lang-select" value={pack.code} aria-label="Learning language"
            onChange={(e) => chooseLanguage(e.target.value as LangCode)}>
            {LANGUAGES.map((l) => <option key={l.code} value={l.code}>{l.flagLabel} · {l.name}</option>)}
          </select>
          <span className="chip chip-gold top-streak"><Icon name="flame" size={15} /> {streak}</span>
          <button className="icon-btn" aria-label="Settings" onClick={() => go('settings')}><Icon name="gear" size={20} /></button>
        </div>
      </header>

      <main className="page" id="main-content" tabIndex={-1} key={`${view}-${pack.code}`}>
        {notice && (
          <div className="notice-banner" role="status" aria-live="polite">
            <span>{notice}</span>
            <button className="btn btn-ghost" onClick={() => setNotice('')}>Dismiss</button>
          </div>
        )}
        {body[view]()}
      </main>

      <footer className="site-footer">
        <p><strong>Verbalyx</strong> — speak the world, beautifully.</p>
        <p>Eight languages · spaced repetition · conversation from day one.</p>
        <p>A product of <a href="https://www.czernysystems.com" target="_blank" rel="noreferrer">Czerny Systems</a>
          {' '}· <a href="https://www.czernysystems.com" target="_blank" rel="noreferrer">https://www.czernysystems.com</a></p>
        <p className="footer-fine">© {new Date().getFullYear()} Czerny Systems. All rights reserved.</p>
      </footer>

      <nav className="mobile-nav" aria-label="Primary mobile">
        <button className={view === 'home' ? 'is-active' : ''} aria-current={view === 'home' ? 'page' : undefined} onClick={() => go('home')}>
          <Icon name="home" /><span>Home</span>
        </button>
        <button className={view === 'path' ? 'is-active' : ''} aria-current={view === 'path' ? 'page' : undefined} onClick={() => go('path')}>
          <Icon name="path" /><span>Path</span>
        </button>
        <button className="nav-medallion" onClick={() => startLesson()} aria-label="Speak and learn — start a lesson">
          <span className="medallion-core"><Icon name="mic" size={28} /></span>
          <span className="medallion-label">Speak</span>
        </button>
        <button className={view === 'review' ? 'is-active' : ''} aria-current={view === 'review' ? 'page' : undefined} onClick={() => go('review')}>
          <Icon name="review" />{due.length > 0 && <span className="nav-badge">{due.length}</span>}<span>Review</span>
        </button>
        <button className={view === 'profile' ? 'is-active' : ''} aria-current={view === 'profile' ? 'page' : undefined} onClick={() => go('profile')}>
          <Icon name="user" /><span>Profile</span>
        </button>
      </nav>
      {renderOnboarding()}
    </div>
  );
}

function GrammarPractice({ lesson, onCorrect }: {
  lesson: LanguagePack['grammar'][number];
  onCorrect: () => void;
}) {
  const [picked, setPicked] = useState<Record<number, string>>({});
  return (
    <div className="grammar-practice">
      {lesson.practice.map((practice, i) => (
        <div key={i} className="card-inset practice-box">
          <p>{practice.prompt}</p>
          <div className="chip-row">
            {practice.choices.map((choice, choiceIndex) => (
              <button key={`${choice}-${choiceIndex}`} disabled={!!picked[i]}
                className={`choice-btn choice-btn-small ${picked[i] && choice === practice.answer ? 'is-correct' : ''} ${picked[i] === choice && choice !== practice.answer ? 'is-wrong' : ''}`}
                onClick={() => {
                  setPicked({ ...picked, [i]: choice });
                  if (choice === practice.answer) { playCorrect(); onCorrect(); } else playWrong();
                }}>{choice}</button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
