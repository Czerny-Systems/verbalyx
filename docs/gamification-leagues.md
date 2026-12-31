# Gamification and Leagues
XP, streaks, achievements, duels and leagues exist to reward consistency.
This guide records the rules exactly as implemented in the shared
contracts so rewards are predictable and fair.

## XP

Lessons, reviews, pronunciation attempts and duels award XP. Harder forms
of practice (typing over choosing, speaking over reading) award more.
XP is computed server-side from graded events; the client displays it.

## Streaks and freezes

A streak counts consecutive days meeting any learning activity. Streak
freezes cover missed days and are earned through consistent practice.
The streak day boundary follows the learner's local timezone.

## Achievements

Achievements mark milestones (first lesson, first duel, hundred reviews,
seven-day streak) with an XP reward. They are descriptive, never
purchasable pressure.

## Duels

| Rule | Value |
| --- | --- |
| Rounds per duel | 10 |
| Seconds per round | 20 |
| Base points, correct answer | 100 |
| Maximum speed bonus | 50, decaying linearly to zero |
| Invitation expiry | 48 hours |

Modes: vocabulary sprint, listening clash, translation race and
pronunciation duel. Both learners answer the same rounds; scoring and
the winner are resolved server-side. A draw has no winner and is
reported as a draw.

## Leagues

Weekly cohorts of 30 learners, ranked by weekly XP. The top 7 are
promoted, the bottom 5 relegated, across tiers bronze, silver, gold,
sapphire, emerald and champagne. Bronze is the floor and champagne the
ceiling; tier movement helpers live in the shared package.

## Fairness

League cohorts group learners by similar recent activity. XP from
repeating an already-mastered lesson is reduced so farming easy content
does not outrank real progress.

## What gamification never does

No pay-to-win boosts, no shaming notifications, no loss-framed countdowns
selling relief. The game serves the learning, not the reverse.

---

Verbalyx by [Czerny Systems](https://www.czernysystems.com). Proprietary software; all rights reserved. See `../LICENSE`.
