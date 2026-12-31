# Pronunciation and Speech
Speaking is where language becomes real. Verbalyx pronunciation practice
listens, transcribes, scores similarity to the target phrase, and reports
an honest band instead of false precision.

## The practice loop

1. The learner hears the target phrase at natural and slow speed.
2. The learner records an attempt in the browser.
3. The API transcribes the recording in the target language and compares
   it with the target phrase.
4. The learner sees the transcript, a 0–100 similarity score, its band,
   and the words that differed, then retries or moves on.

## Score bands

| Score | Band | Meaning |
| --- | --- | --- |
| 90–100 | native-like | Very close to the target |
| 75–89 | clear | Understood easily, small differences |
| 50–74 | developing | Partly understood; keep practising |
| 0–49 | needs-work | Try again slowly, word by word |

Band thresholds are `pronunciationBand` in the shared package. The score
is a similarity signal from speech recognition, not a judgement of the
learner's accent or worth.

## Privacy of recordings

Recordings are processed server-side, stored only with the learner's
consent for their own history, and deletable by the learner. Speech
provider keys live server-side only and never reach the browser. See
`security.md`.

## Accessibility of speaking exercises

Every speaking exercise has a non-speaking equivalent (type or choose)
so learners who cannot or prefer not to speak still progress. Skipping
speech never blocks a lesson.

## Failure honesty

If transcription is unavailable, the app says so and offers the typing
equivalent. It never fabricates a score.

## Duels

The pronunciation duel mode compares both learners against the same
target phrase with the same scoring, resolved server-side.

---

Verbalyx by [Czerny Systems](https://www.czernysystems.com). Proprietary software; all rights reserved. See `../LICENSE`.
