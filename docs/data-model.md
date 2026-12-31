# Data Model
PostgreSQL is the canonical store. This guide lists the core entities,
their key fields and relationships, mirroring the shared contracts.

## Entities

| Entity | Key fields | Notes |
| --- | --- | --- |
| Learner | id, display name, native language, daily goal, total XP | One account, many enrollments |
| Enrollment | learner, language, placed CEFR, current CEFR, XP | Per-language progress |
| Course / Unit / Lesson | language, theme, CEFR, prerequisites, objectives | Curriculum as versioned data |
| Exercise | kind, skill, prompt, choices, accepted answers, explanation | Always explains its answer |
| VocabularyItem | term, transliteration, translation, example, audio id | Enters decks after being taught |
| ReviewCard | learner, vocabulary, state, ease, interval, due date, lapses | SRS state per learner per item |
| ReviewEvent | card, grade, response time, timestamp | Append-only history |
| LessonAttempt | learner, lesson, answers, score, XP awarded | Idempotent submission |
| PronunciationAttempt | target, transcript, score, band | Recording reference optional, consent-based |
| Duel / DuelRound | mode, language, players, rounds, scores, state | Server-resolved |
| LeagueCohort / Standing | tier, week, learner, weekly XP, rank | Settled weekly by job |
| Streak | current, longest, last active date, freezes | Local-timezone day boundary |
| Achievement / LearnerAchievement | definition, earned at | Descriptive milestones |

## Integrity rules

- Foreign keys everywhere; no orphan progress rows.
- Review events and attempt events are append-only; current state is a
  projection that can be rebuilt from events.
- XP balances are derived from award events, never edited directly.
- Curriculum versions are immutable once published; corrections create a
  new version and learner progress migrates by stable ids.

## Indexes that matter

Due-card lookup by `(learner_id, due_at)`, league ranking by
`(cohort_id, weekly_xp desc)`, duel inbox by `(opponent_id, state)`,
and exercise lookup by lesson.

## Retention

Learner recordings follow the consent and deletion rules in
`pronunciation-speech.md` and `security.md`. Account deletion removes
personal data and anonymises aggregate statistics.

---

Verbalyx by [Czerny Systems](https://www.czernysystems.com). Proprietary software; all rights reserved. See `../LICENSE`.
