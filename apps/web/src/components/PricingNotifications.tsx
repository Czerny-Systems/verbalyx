/**
 * Pricing paywall + notification center + icon mood gallery.
 * Emerald/champagne neumorphism: cards press OUT, inputs press IN.
 * Checkout is honest: billing is not configured in this build, so the
 * paywall says so plainly and never fakes a successful purchase.
 */
import { useMemo, useState } from 'react';
import {
  PLAN_CATALOG, TRIAL_DAYS, UNLIMITED, formatMoney, quote, regionalPrice,
  type Plan, type PlanId,
} from '../engine/pricing';
import {
  DEFAULT_PREFERENCES, nextNudge, renderNudge,
  type LearnerState, type NudgePreferences,
} from '../engine/nudges';
import {
  ICON_MOODS, MOOD_THRESHOLDS, computeIconMood, moodIconPath,
  type IconMood,
} from '../engine/iconMood';
import { SectionTitle } from './ui';

const COUNTRIES: [string, string][] = [
  ['US', 'United States'], ['GB', 'United Kingdom'], ['DE', 'Germany'],
  ['FR', 'France'], ['JP', 'Japan'], ['IN', 'India'], ['BR', 'Brazil'],
  ['NG', 'Nigeria'], ['MX', 'Mexico'], ['KR', 'South Korea'],
];

const FEATURE_LABELS: Record<string, string> = {
  'core-lessons': 'Core lessons', 'all-languages': 'All 8 languages',
  'speaking-scoring': 'Speaking scoring', 'offline-packs': 'Offline packs',
  'grammar-deep-dives': 'Grammar deep dives', 'culture-notes': 'Culture notes',
  'script-trainer': 'Script trainer', 'realtime-duels': 'Realtime duels',
  'leagues': 'Leagues', 'mistake-review': 'Mistake review',
  'ad-free': 'Ad-free, always', 'family-seats': 'Family seats',
  'priority-support': 'Priority support',
};

function quotaLabel(value: number, noun: string): string {
  return value === UNLIMITED ? `Unlimited ${noun}` : `${value} ${noun}`;
}

function intervalSuffix(plan: Plan): string {
  if (plan.interval === 'month') return '/month';
  if (plan.interval === 'year') return '/year';
  if (plan.interval === 'once') return ' once';
  return '';
}

export function PricingView({ currentPlanId = 'free' as PlanId }: { currentPlanId?: PlanId }) {
  const [country, setCountry] = useState('US');
  const [selected, setSelected] = useState<PlanId>('pro-yearly');
  const [discountCode, setDiscountCode] = useState('');
  const [checkoutNote, setCheckoutNote] = useState('');
  const selectedQuote = useMemo(() => {
    try {
      return quote({
        planId: selected, countryCode: country,
        discountCodes: discountCode.trim() ? [discountCode.trim().toUpperCase()] : [],
        startTrial: true,
      });
    } catch { return null; }
  }, [selected, country, discountCode]);

  return (
    <>
      <SectionTitle eyebrow="Pricing" title="Serious learning, honest pricing">
        <p className="lede">
          Free forever to start. Pro unlocks every language, unlimited lessons and scored
          speaking. Regional pricing is built in, taxes are estimated here and finalized
          by Stripe Tax at checkout. No hearts, no ads, no guilt economy.
        </p>
      </SectionTitle>

      <div className="pricing-controls card">
        <label>
          <span className="field-label">Your country (regional pricing)</span>
          <select value={country} onChange={(e) => setCountry(e.target.value)} aria-label="Country for regional pricing">
            {COUNTRIES.map(([code, name]) => <option key={code} value={code}>{name}</option>)}
          </select>
        </label>
        <label>
          <span className="field-label">Discount code</span>
          <input value={discountCode} onChange={(e) => setDiscountCode(e.target.value)}
            placeholder="e.g. LAUNCH20" aria-label="Discount code" />
        </label>
      </div>

      <div className="pricing-grid">
        {PLAN_CATALOG.map((plan) => {
          const priced = regionalPrice(plan, country);
          const isCurrent = plan.id === currentPlanId;
          const isSelected = plan.id === selected;
          return (
            <article key={plan.id}
              className={`card pricing-card${isSelected ? ' is-selected' : ''}${plan.id === 'pro-yearly' ? ' is-featured' : ''}`}>
              {plan.id === 'pro-yearly' && <span className="chip chip-gold pricing-flag">Best value</span>}
              <h3>{plan.name}</h3>
              <p className="pricing-tagline">{plan.tagline}</p>
              <p className="pricing-price">
                <strong>{formatMoney(priced.amountMinor, priced.currency)}</strong>
                <span>{intervalSuffix(plan)}</span>
              </p>
              {plan.trialable && <p className="pricing-trial">{TRIAL_DAYS}-day free trial</p>}
              <ul className="pricing-features">
                {plan.features.map((f) => <li key={f}>{FEATURE_LABELS[f] ?? f}</li>)}
                <li>{quotaLabel(plan.quotas.lessonsPerDay, 'lessons/day')}</li>
                <li>{quotaLabel(plan.quotas.speakingScoringPerDay, 'speaking scores/day')}</li>
                <li>{quotaLabel(plan.quotas.languages, 'languages')}</li>
              </ul>
              <button className={isSelected ? 'btn btn-gold' : 'btn'} disabled={isCurrent}
                onClick={() => { setSelected(plan.id); setCheckoutNote(''); }}>
                {isCurrent ? 'Current plan' : isSelected ? 'Selected' : `Choose ${plan.name}`}
              </button>
            </article>
          );
        })}
      </div>

      {selectedQuote && (
        <section className="card pricing-quote" aria-label="Quote">
          <h3>Your quote</h3>
          <ul className="quote-lines">
            {selectedQuote.lineItems.map((line, i) => (
              <li key={i}><span>{line.label}</span>
                <strong>{formatMoney(line.amountMinor, selectedQuote.currency)}</strong></li>
            ))}
            <li className="quote-total"><span>Total</span>
              <strong>{formatMoney(selectedQuote.totalMinor, selectedQuote.currency)}</strong></li>
            <li><span>Due today{selectedQuote.trialDays > 0 ? ` (${selectedQuote.trialDays}-day trial)` : ''}</span>
              <strong>{formatMoney(selectedQuote.dueTodayMinor, selectedQuote.currency)}</strong></li>
          </ul>
          {selectedQuote.rejectedDiscounts.map((r) => (
            <p key={r.code} className="pricing-note">Code {r.code} not applied: {r.reason}</p>
          ))}
          {selectedQuote.notes.map((note) => <p key={note} className="pricing-note">{note}</p>)}
          <button className="btn btn-gold btn-large" onClick={() => setCheckoutNote(
            'Checkout is not configured in this build yet: Stripe keys and Price ids are added at deployment, '
            + 'and the subscription only activates when Stripe\'s signed webhook confirms payment. '
            + 'Nothing has been charged and no plan has changed.',
          )}>
            {selectedQuote.trialDays > 0 ? `Start ${TRIAL_DAYS}-day free trial` : 'Continue to checkout'}
          </button>
          {checkoutNote && <p className="pricing-note" role="status">{checkoutNote}</p>}
        </section>
      )}
    </>
  );
}

export function NotificationsView({ learner }: { learner: LearnerState }) {
  const [prefs, setPrefs] = useState<NudgePreferences>(() => {
    try {
      const raw = localStorage.getItem('verbalyx-nudge-prefs');
      if (raw) return { ...DEFAULT_PREFERENCES, ...JSON.parse(raw) };
    } catch { /* defaults */ }
    return DEFAULT_PREFERENCES;
  });
  const save = (next: NudgePreferences) => {
    setPrefs(next);
    try { localStorage.setItem('verbalyx-nudge-prefs', JSON.stringify(next)); } catch { /* private mode */ }
  };
  const plan = useMemo(
    () => nextNudge({ state: learner, preferences: prefs, history: [], now: new Date() }),
    [learner, prefs],
  );
  const previewTriggers = ['streak-risk', 'inactive-7', 'welcome-back'] as const;

  return (
    <>
      <SectionTitle eyebrow="Notifications" title="Playful nudges, never guilt trips">
        <p className="lede">
          Verbalyx checks in like a friend with a sense of humor, at most once a day,
          never during quiet hours, and only if you opt in. Push delivery wakes a closed
          app once the push server is configured at deployment; until then these appear
          in-app, honestly labelled.
        </p>
      </SectionTitle>

      <section className="card settings-card">
        <label className="setting-row">
          <span><strong>Funny practice nudges</strong>
            <small>Opt-in. Playful, personalized, easy to silence forever.</small></span>
          <input type="checkbox" checked={prefs.optedIn} aria-label="Funny practice nudges"
            onChange={(e) => save({ ...prefs, optedIn: e.target.checked })} />
        </label>
        <label className="setting-row">
          <span><strong>Preferred time</strong><small>When nudges aim to arrive, local time</small></span>
          <input type="time" value={prefs.preferredTime} aria-label="Preferred nudge time"
            onChange={(e) => save({ ...prefs, preferredTime: e.target.value || '18:30' })} />
        </label>
        <label className="setting-row">
          <span><strong>Quiet hours start</strong><small>Silence from this time…</small></span>
          <input type="time" value={prefs.quietHours.start} aria-label="Quiet hours start"
            onChange={(e) => save({ ...prefs, quietHours: { ...prefs.quietHours, start: e.target.value || '22:00' } })} />
        </label>
        <label className="setting-row">
          <span><strong>Quiet hours end</strong><small>…until this time. No exceptions.</small></span>
          <input type="time" value={prefs.quietHours.end} aria-label="Quiet hours end"
            onChange={(e) => save({ ...prefs, quietHours: { ...prefs.quietHours, end: e.target.value || '08:00' } })} />
        </label>
        <label className="setting-row">
          <span><strong>Max per week</strong><small>Frequency cap, 1 to 7</small></span>
          <select value={prefs.maxPerWeek} aria-label="Maximum nudges per week"
            onChange={(e) => save({ ...prefs, maxPerWeek: Number(e.target.value) })}>
            {[1, 2, 3, 4, 5, 6, 7].map((n) => <option key={n} value={n}>{n} / week</option>)}
          </select>
        </label>
      </section>

      <section className="card" aria-label="Notification previews">
        <h3>How they sound</h3>
        <div className="nudge-preview-list">
          {previewTriggers.map((trigger) => {
            const nudge = renderNudge(trigger, {
              ...learner,
              daysAway: trigger === 'welcome-back' ? 120 : trigger === 'inactive-7' ? 7 : learner.daysAway,
            }, 'preview');
            return (
              <div key={trigger} className="nudge-preview card-inset">
                <img src={moodIconPath(trigger === 'welcome-back' ? 'celebrating' : trigger === 'inactive-7' ? 'angry' : 'worried')}
                  alt="" width={44} height={44} />
                <div><strong>{nudge.title}</strong><p>{nudge.body}</p></div>
              </div>
            );
          })}
        </div>
        {prefs.optedIn && plan.length > 0 && (
          <>
            <h3>Your next scheduled nudges</h3>
            <ul className="nudge-schedule">
              {plan.slice(0, 5).map((n) => (
                <li key={`${n.trigger}-${n.scheduledAt}`}>
                  <span>{new Date(n.scheduledAt).toLocaleString()}</span>
                  <strong>{n.title}</strong>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>

      <IconMoodGallery learner={learner} />
    </>
  );
}

export function IconMoodGallery({ learner }: { learner: LearnerState }) {
  const current = computeIconMood({
    daysInactive: learner.daysAway ?? 0,
    streak: learner.streak ?? 0,
    practicedToday: learner.practicedToday,
    justReturned: learner.justReturned,
  });
  const [preview, setPreview] = useState<IconMood>(current.mood);
  const previewInfo = MOOD_THRESHOLDS.find((t) => t.mood === preview);
  return (
    <section className="card" aria-label="App icon moods">
      <h3>The icon has feelings</h3>
      <p className="lede">
        Slack too long and the Verbalyx V gets stern. Come back after months and it
        celebrates like you never left. Right now yours is{' '}
        <strong>{current.label.toLowerCase()}</strong>: {current.description}
      </p>
      <div className="mood-gallery">
        {ICON_MOODS.map((mood) => (
          <button key={mood} className={`mood-cell${preview === mood ? ' is-active' : ''}`}
            onClick={() => setPreview(mood)} aria-pressed={preview === mood}>
            <img src={moodIconPath(mood)} alt={`Verbalyx icon, ${mood} mood`} width={72} height={72} />
            <span>{mood}</span>
            {current.mood === mood && <span className="chip chip-gold">You now</span>}
          </button>
        ))}
      </div>
      {previewInfo && <p className="pricing-note"><strong>{preview}:</strong> {previewInfo.condition}</p>}
      <p className="pricing-note">
        Installed-app icons are set by your home screen and cannot change themselves on
        every platform; the mood lives in the favicon, notifications, badges and here,
        and follows you wherever the platform allows.
      </p>
    </section>
  );
}
