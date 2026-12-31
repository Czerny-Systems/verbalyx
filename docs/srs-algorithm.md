# Spaced Repetition Algorithm
Verbalyx schedules review with an SM-2 derived algorithm. The pure rules
live in `packages/shared/src/srs.ts`; this guide explains them in plain
language and records the constants.

## The four grades

After recalling a card the learner grades the attempt:

| Grade | Meaning | SM-2 quality |
| --- | --- | --- |
| Again | Did not recall | 1 |
| Hard | Recalled with real effort | 3 |
| Good | Recalled correctly | 4 |
| Easy | Recalled instantly | 5 |

## Ease factor

Each card carries an ease factor starting at 2.5, clamped between 1.3 and
2.8. After each review it adjusts with the classic SM-2 formula:

```text
EF' = EF + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
```

where `q` is the quality value of the grade. Easy answers raise ease;
lapses lower it, so difficult cards return sooner.

## Intervals

- A lapse (**Again**) returns the card to relearning the same day, due
  again after a short relearn step (10 minutes by default).
- First success: 1 day. Second success: 6 days.
- After that: previous interval multiplied by the updated ease, rounded,
  capped at 365 days so mature cards still resurface within a year.

## Worked example

A new Spanish card for *gracias* graded Good, Good, Good, Easy:

| Review | Grade | Interval after | Ease after |
| --- | --- | --- | --- |
| 1 | Good | 1 day | 2.50 |
| 2 | Good | 6 days | 2.50 |
| 3 | Good | 15 days | 2.50 |
| 4 | Easy | 39 days | 2.60 |

Numbers come from `nextIntervalDays` and `nextEase` in the shared
package; the smoke test pins these behaviours.

## Queue building

The daily queue is due cards first, oldest due date first, interleaved
by skill, capped by the learner's daily goal so review never becomes an
unbounded debt. New cards are introduced only after due reviews, and the
new-card rate slows automatically when the due backlog grows.

## Lapses and leeches

Cards lapsed many times are flagged as leeches and resurfaced with a
fresh example sentence and a note to relearn the word in context rather
than drilling the same card harder. Learners can suspend a card; a
suspended card is never due.

## What the algorithm does not do

It does not predict a fluency date, and it does not hide its state: the
learner can see each card's interval, ease and due date. Scheduling is a
tool the learner owns, not a black box.

---

Verbalyx by [Czerny Systems](https://www.czernysystems.com). Proprietary software; all rights reserved. See `../LICENSE`.
