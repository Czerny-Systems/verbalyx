# Learning Science
Verbalyx is designed around how memory actually works, stated plainly
and without inflated claims. This guide records the principles the
product follows and where each one shows up in the app.

## Retrieval practice

Recalling an answer strengthens memory more than re-reading it. Lessons
therefore ask before they tell: type it, choose it, say it, then see the
explanation. Flashcards in Verbalyx always require an attempt first.

## Spaced repetition

Reviews are scheduled just before a memory is likely to fade, and the
interval grows with each successful recall. The algorithm is documented
in `srs-algorithm.md`; the scheduling rules are pure functions in
`packages/shared` so they can be tested exhaustively.

## Interleaving

A review session mixes vocabulary, grammar patterns, listening and
speaking instead of drilling one type to exhaustion. Mixed practice feels
harder and retains better; the queue builder interleaves by skill.

## Feedback that teaches

Every exercise carries an explanation, not just a correct answer. A wrong
answer shows why, with the example sentence, so the correction itself is
a learning event rather than a red mark.

## Desirable difficulty

Hints exist but cost XP, and typing an answer earns more than choosing
one. The reward gradient nudges learners toward the harder, more durable
form of practice without punishing beginners.

## Comprehensible input

Dialogue and reading exercises stay near the learner's CEFR band, with
new words introduced in context before they are drilled. Curriculum
sequencing rules live in `curriculum-cefr.md`.

## Habit design without manipulation

Streaks, daily goals and leagues reward showing up. There are no
countdown-pressure purchases, no shaming notifications, and streak
freezes exist because life happens. Gamification rules are in
`gamification-leagues.md`.

## Honest measurement

Verbalyx reports what it measured: lessons completed, recall grades,
pronunciation score bands. It does not convert those into promises about
fluency timelines. Placement and progress are described in CEFR terms
because that scale is public and checkable.

---

Verbalyx by [Czerny Systems](https://www.czernysystems.com). Proprietary software; all rights reserved. See `../LICENSE`.
