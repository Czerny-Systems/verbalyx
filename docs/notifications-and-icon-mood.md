# Notifications and Icon Mood

Playful push notifications and an app icon with feelings: the Verbalyx
retention layer, built to make learners smile rather than squirm.

The voice, in Jerathel's own examples:

> "It would be a bummer to lose all that hard work, practice Spanish today!"

> "Jerathel, is that really you? Welcome back my friend!" *(after three
> months to a year away)*

That is the whole brief: funny, warm, a little theatrical, and never
abusive guilt. The icon matches: a tasteful, mascot-free letter V in
champagne on deep emerald, whose face moves through a whole emotion
spectrum, from celebrating to the playfully angry slacking face to fast
asleep.

## Table of Contents

1. [Tone Guardrails](#tone-guardrails)
2. [Triggers and Template Catalog](#triggers-and-template-catalog)
3. [Personalization](#personalization)
4. [Deterministic Selection, No Repeats](#deterministic-selection-no-repeats)
5. [Scheduling Rules](#scheduling-rules)
6. [The Planner: nextNudge](#the-planner-nextnudge)
7. [Icon Mood Spectrum](#icon-mood-spectrum)
8. [Mood Artwork](#mood-artwork)
9. [API Reference](#api-reference)
10. [Delivery Honesty: Web Push and VAPID](#delivery-honesty-web-push-and-vapid)
11. [Wiring It Into the App](#wiring-it-into-the-app)
12. [Files](#files)

## Tone Guardrails

Every template, on web and server, must satisfy these rules. The
machine-checkable ones (banned phrases, platform length limits) are
enforced by `validateTemplate()` and a test that runs over the entire
catalog, so a future copy edit cannot quietly break them.

- Playful and warm, never abusive: tease the situation, never the learner.
- No shaming words (lazy, stupid, worthless, pathetic, loser, failure).
- No threats: never imply progress, accounts or streaks will be deleted
  as punishment.
- No fake urgency: no invented deadlines, countdowns or "last chance".
- No guilt trips: missing a day is normal life, not a betrayal of the app.
- Always offer a small, doable next step (one short lesson), never a demand.
- Celebrate returns unconditionally, especially after 90+ days away.
- Respect opt-in, quiet hours and frequency caps; silence is a valid answer.

## Triggers and Template Catalog

Twelve triggers, six templates each on the web (72 total), a matching
server catalog with the same triggers, tone and signature examples.

| Trigger | Fires when |
| --- | --- |
| `streak-risk` | Streak of 2+ days, no practice yet today |
| `inactive-1` | 1-2 days away |
| `inactive-3` | 3-6 days away |
| `inactive-7` | 7-29 days away |
| `inactive-30` | 30-89 days away |
| `inactive-90` | 90-179 days away |
| `inactive-180` | 180-364 days away |
| `inactive-365` | 365+ days away |
| `welcome-back` | The return session after 90+ days away |
| `goal-almost` | Today's goal within 25% of met, but not met |
| `league` | In a league, not yet practiced today |
| `milestone` | A milestone was just reached |

Priority when several fit: `welcome-back` first (a homecoming is
celebrated before anything is asked), then `milestone`, `goal-almost`,
`streak-risk`, the absence bucket, and finally `league`.

A taste of the catalog:

| Trigger | Example |
| --- | --- |
| streak-risk | "It would be a bummer to lose all that hard work, practice Spanish today!" |
| inactive-3 | "Three days, Jerathel! Your Spanish vocabulary has started a small book club without you. Come reclaim your chair." |
| inactive-7 | "A week already, Jerathel? Your Spanish words threw a tiny parade to welcome you back. One lesson to attend." |
| inactive-30 | "A month, Jerathel! Your Spanish words have been telling stories about you. Come give them a new chapter." |
| inactive-90 | "Is that really you, Jerathel? Three months away and your Spanish words still remember your name. Come say hello." |
| inactive-365 | "A whole year, Jerathel! Your Spanish words kept a candle lit. Come see how much you still remember." |
| welcome-back | "Jerathel, is that really you? Welcome back my friend!" |
| goal-almost | "So close, Jerathel! Only 10 XP between you and today's Spanish goal. One short lesson does it." |
| league | "League news, Jerathel. Your Gold league table is shifting. One Spanish lesson keeps your spot comfy." |
| milestone | "Milestone unlocked, Jerathel! 100-day streak. That is real, earned progress in Spanish. Take a bow." |

## Personalization

Templates carry placeholders, substituted at render time with kind
fallbacks when a fact is unknown (`friend`, `your language`, `your league`):

`{name}` `{language}` `{streak}` `{daysAway}` `{xpToGoal}` `{league}` `{milestone}`

Only facts the learner already shared with the app are used. There is no
tracking-derived personalization and no third-party data.

## Deterministic Selection, No Repeats

`pickTemplate(trigger, seed, lastTemplateId)` hashes the seed (typically
learner id plus date) with FNV-1a on the web and SHA-256 on the server.
The same inputs always pick the same template, so re-running a planner
never reshuffles a learner's notifications, while different days rotate
the copy. If the hash lands on the previously used template for that
trigger, selection steps to the next one: the same joke never lands twice
in a row.

## Scheduling Rules

`schedulingDecision()` answers "may this trigger fire now?" in a fixed
order, each step with a named reason:

1. **Opt-in.** Default preferences are opted out. No opt-in, no nudges,
   no exceptions.
2. **Per-trigger opt-out.** Learners can silence individual triggers.
3. **Quiet hours.** Default 22:00-08:00 local, midnight-wrap aware. A
   blocked nudge reports `deferUntil`, the moment quiet hours end.
4. **Frequency caps.** Default at most 1 per calendar day and 4 per
   rolling seven days. Restraint is the feature.
5. **Per-trigger cooldowns.** From 20 hours (`streak-risk`,
   `goal-almost`) through 36 hours (`inactive-1`), 5 days (`inactive-7`),
   30 days (`inactive-90`), to a year for `welcome-back` and `milestone`:
   a homecoming happens once, not on a loop.

## The Planner: nextNudge

`nextNudge({ state, preferences, history, now, horizonDays, seed })`
simulates the next 14 days assuming the learner stays away (the
pessimistic case a planner must handle) and returns the scheduled list:
rendered title/body, trigger, template id and delivery time. Event
triggers (welcome-back, milestone, goal-almost, league, streak-risk) only
make sense today; absence buckets advance as the projected days-away
grows. Slots aim for the learner's preferred local time (default 18:30)
and slide out of quiet hours. The server planner
(`POST /api/v1/notifications/plan`) mirrors the same rules with an
explicit timezone offset.

## Icon Mood Spectrum

`computeIconMood({ daysInactive, streak, goalMet, practicedToday,
justReturned, milestoneReached })` returns the mood, label, description,
badge text, artwork path and accessible name. First matching rule wins,
so celebration outranks absence bookkeeping: a returning learner is
celebrated, never scolded for the gap.

| Mood | Condition | Badge |
| --- | --- | --- |
| celebrating | Returned after 90+ days, milestone reached, or goal met on a streak-milestone day (7/14/30/50/100/180/365) | "30-day streak!" / "Welcome back!" |
| proud | Goal met today with a streak of 3+ days | "12-day streak" |
| happy | Practiced today, or just returned after under 90 days | "Goal met" |
| content | Present today, nothing done yet, or exactly 1 day inactive | "Rest day" |
| worried | 2-3 days inactive | "3 days away" |
| sad | 4-6 days inactive | "Miss you" |
| angry | 7-29 days inactive (the playfully stern slacking face) | "Practice today?" |
| sleeping | 30+ days inactive (dozed off waiting) | "Zzz" |

Transitions are data too (`MOOD_TRANSITIONS`, `moodTransition()`): any
practice lifts worried/sad/angry straight back to happy, absence is never
held against the learner, and waking the icon after 90+ days jumps
sleeping straight to celebrating.

## Mood Artwork

One SVG per mood at `apps/web/public/icons/mood-{mood}.svg`, generated
reproducibly:

```bash
python3 scripts/generate-mood-icons.py           # write the SVGs
python3 scripts/generate-mood-icons.py --check   # fail if any is stale
```

Deep emerald rounded square, champagne hairline and ring, a bold
champagne V, and a small champagne face inside the V: eyes, brows and
mouth carry the mood, with tasteful props (celebration sparkles, a
worried sweat drop, a sad tear, polite angry steam curls, sleeping Zzz).
No mascot, no clip-art animal, just the letter with feelings.

`applyMoodFavicon(mood)` swaps the browser favicon to the mood artwork
(creating the link element when needed, returning the previous href,
safe no-op without a DOM). Honest limit: browsers honour `rel=icon`
swaps for the tab/PWA window, but installed-app home-screen icons follow
platform rules and generally cannot be swapped at runtime from the web;
`applyMoodBadge(count)` covers the Badging API where it exists and
reports honestly where it does not.

## API Reference

All routes live under `/api/v1/notifications` and follow the existing
demo-auth current-user pattern.

| Route | Purpose |
| --- | --- |
| `GET /templates?trigger=` | Template catalog, optionally one trigger |
| `GET /status` | Delivery status, VAPID public key when configured |
| `POST /plan` | Compute the schedule from learner state (plus optional preference override, history, `nowUtc`, `timezoneOffsetMinutes`, `horizonDays`); response includes the icon mood |
| `GET /preferences` | The learner's notification preferences |
| `PUT /preferences` | Save preferences (validated: HH:MM times, cap ranges, known triggers) |
| `POST /subscriptions` | Store a Web Push subscription (upsert by endpoint); response carries `deliveryStatus` |
| `GET /subscriptions` | Stored subscriptions, key material redacted |
| `DELETE /subscriptions?endpoint=` | Remove a subscription |
| `GET /inbox?unreadOnly=` | In-app inbox items plus unread count |
| `POST /inbox` | Render one nudge into the inbox (trigger explicit or derived from state) |
| `POST /inbox/{id}/read` | Mark one item read |
| `POST /inbox/read-all` | Mark everything read |

Example plan request:

```json
{
  "state": { "name": "Jerathel", "language": "Spanish", "streak": 12,
             "daysAway": 0, "practicedToday": false },
  "timezoneOffsetMinutes": -300,
  "horizonDays": 14
}
```

## Delivery Honesty: Web Push and VAPID

Storing a subscription is not delivery, and nothing here pretends
otherwise. Real Web Push sending needs VAPID keys in the environment,
never in the repo:

- `VAPID_PUBLIC_KEY`
- `VAPID_PRIVATE_KEY`
- `VAPID_SUBJECT` (a `mailto:` or `https://` contact URL)

Until all three are set, every relevant response carries
`"deliveryStatus": "not-configured"` with a note saying exactly that.
With keys set it reports `"configured"`, and the note still states that
the push sender itself is not wired in this build: plans, preferences,
subscriptions and the in-app inbox are real today; the sender is the
remaining step, and the inbox means learners still see every nudge
inside the app. Preferences, subscriptions and inbox items are held in
the API process memory in this build (disjoint from the snapshot store);
production persists them in PostgreSQL, the canonical store.

The existing local daily-goal reminder (`engine/notifications.ts`) is
unchanged: it shows while the app is open and says so in Settings. The
nudge engine is the richer catalog and planner above it, ready to feed
that surface, the inbox, and eventually real push.

## Wiring It Into the App

Deliberately not wired into `App.tsx` in this workstream; the pieces are
ready for the integration pass:

1. On load and after each lesson, compute the mood and call
   `applyMoodFavicon(mood)`; show `badgeText` as a chip near the streak.
2. In Settings, bind the opt-in toggle, quiet hours, caps and preferred
   time to `GET/PUT /notifications/preferences`; request browser
   permission only after explicit opt-in.
3. Subscribe with the VAPID public key from `GET /notifications/status`
   when `deliveryStatus` is `configured`, and `POST` the subscription.
4. Render the inbox from `GET /notifications/inbox` with the unread
   count as the badge; mark read on open.

## Files

| File | What |
| --- | --- |
| `apps/web/src/engine/nudges.ts` | Catalog, selection, scheduling, planner |
| `apps/web/src/engine/nudges.test.ts` | Catalog/tone, selection, decisions, planner tests |
| `apps/web/src/engine/iconMood.ts` | Mood algorithm, thresholds, transitions, favicon/badge helpers |
| `apps/web/src/engine/iconMood.test.ts` | Threshold, homecoming, transition, favicon tests |
| `apps/web/public/icons/mood-*.svg` | Generated mood artwork (8 moods) |
| `scripts/generate-mood-icons.py` | Reproducible icon generator (`--check` for CI) |
| `apps/api/src/Verbalyx.Api/Services/NotificationService.cs` | Server catalog, planner, preferences, subscriptions, inbox |
| `apps/api/src/Verbalyx.Api/Endpoints/NotificationEndpoints.cs` | `/api/v1/notifications/*` routes |
| `docs/notifications-and-icon-mood.md` | This guide |
