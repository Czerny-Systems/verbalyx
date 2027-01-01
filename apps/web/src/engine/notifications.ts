/**
 * Local daily-goal reminders.
 *
 * Honest limits: Verbalyx has no push server in this build, so a reminder
 * can only be shown by the app itself — when it is opened, and while it
 * stays open (a once-a-minute check). It cannot wake a closed app or a
 * locked phone the way a server-sent push notification can. The settings
 * UI says exactly this; nothing here pretends otherwise.
 *
 * A reminder shows at most once per day, at or after the learner's chosen
 * time, only when the daily XP goal is still unmet and the browser has
 * granted notification permission.
 */
import { todayKey } from './scoring';
import type { Progress } from './storage';

export type ReminderPermission = 'granted' | 'denied' | 'default' | 'unsupported';

export function notificationPermission(): ReminderPermission {
  try {
    if (typeof Notification === 'undefined') return 'unsupported';
    return Notification.permission;
  } catch {
    return 'unsupported';
  }
}

/** Ask the browser for permission. Resolves with the resulting state. */
export async function requestReminderPermission(): Promise<ReminderPermission> {
  if (notificationPermission() === 'unsupported') return 'unsupported';
  try {
    return await Notification.requestPermission();
  } catch {
    return notificationPermission();
  }
}

/** Minutes since local midnight for an "HH:MM" time, or null if malformed. */
export function reminderMinutes(time: string): number | null {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(time.trim());
  if (!match) return null;
  return Number(match[1]) * 60 + Number(match[2]);
}

export interface ReminderDecision {
  due: boolean;
  reason: 'due' | 'disabled' | 'goal-met' | 'too-early' | 'already-shown' | 'bad-time';
}

/**
 * Pure decision: should a reminder show right now? Permission is checked
 * by the caller, since it is a browser capability, not learner state.
 */
export function reminderDecision(progress: Progress, now: Date = new Date()): ReminderDecision {
  const { remindersEnabled, reminderTime, lastReminderDay, dailyGoalXp } = progress.settings;
  if (!remindersEnabled) return { due: false, reason: 'disabled' };
  const at = reminderMinutes(reminderTime);
  if (at === null) return { due: false, reason: 'bad-time' };
  if (lastReminderDay === todayKey(now)) return { due: false, reason: 'already-shown' };
  if ((progress.xpByDay[todayKey(now)] ?? 0) >= Math.max(1, dailyGoalXp)) {
    return { due: false, reason: 'goal-met' };
  }
  if (now.getHours() * 60 + now.getMinutes() < at) return { due: false, reason: 'too-early' };
  return { due: true, reason: 'due' };
}

/**
 * Show the reminder through the service worker when one controls the page
 * (so tapping it focuses the app), else a plain Notification. Returns
 * false when permission is not granted or showing fails — never throws,
 * and the caller only records the day as reminded when this returns true.
 */
export async function showDailyReminder(progress: Progress): Promise<boolean> {
  if (notificationPermission() !== 'granted') return false;
  const todayXp = progress.xpByDay[todayKey()] ?? 0;
  const remaining = Math.max(0, progress.settings.dailyGoalXp - todayXp);
  const title = 'Verbalyx — your daily goal awaits';
  const options: NotificationOptions = {
    body: remaining > 0
      ? `${remaining} XP to reach today's goal. A short lesson keeps the streak alive.`
      : 'A short lesson keeps the streak alive.',
    icon: '/icons/icon-192.png',
    badge: '/icons/icon-192.png',
    tag: 'verbalyx-daily-goal',
  };
  try {
    const registration = await navigator.serviceWorker?.getRegistration();
    if (registration) {
      await registration.showNotification(title, options);
      return true;
    }
  } catch { /* fall through to the plain Notification below */ }
  try {
    const notification = new Notification(title, options);
    notification.onclick = () => { window.focus(); notification.close(); };
    return true;
  } catch {
    return false;
  }
}
