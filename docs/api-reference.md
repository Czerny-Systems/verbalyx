# API Reference
The Verbalyx API is versioned under `/api/v1`. Route templates and the
response envelope are defined in `packages/shared/src/api.ts`; this guide
is the human-readable companion. The API is the authority for every
score, schedule and rank.

## Envelope

Every response is an `ApiEnvelope<T>`:

```json
{ "ok": true, "data": { }, "requestId": "req_..." }
{ "ok": false, "error": { "code": "validation_failed", "message": "..." }, "requestId": "req_..." }
```

Error codes: `validation_failed`, `unauthenticated`, `forbidden`,
`not_found`, `conflict`, `rate_limited`, `internal_error`.

## Routes

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/api/v1/health` | Service health |
| GET | `/api/v1/languages` | The eight launch languages |
| GET | `/api/v1/courses/:language` | Course, units and lesson states |
| GET | `/api/v1/lessons/:lessonId` | Lesson with exercises |
| POST | `/api/v1/lessons/:lessonId/attempts` | Submit answers, receive grading and XP |
| GET | `/api/v1/reviews/queue` | Due review cards for today |
| POST | `/api/v1/reviews/:cardId/result` | Record a recall grade, receive next due date |
| POST | `/api/v1/pronunciation/attempts` | Submit a recording, receive score and band |
| GET/POST | `/api/v1/duels` | List and create duels |
| GET | `/api/v1/duels/:duelId` | Duel state and rounds |
| POST | `/api/v1/duels/:duelId/answers` | Submit a duel answer |
| GET | `/api/v1/leagues/current` | Current league cohort and standing |
| GET | `/api/v1/profile` | Learner profile and enrollments |
| GET | `/api/v1/profile/streak` | Streak state |

## Authentication

Bearer session tokens issued by the API, verified on every request,
scoped to one learner. Authorization is checked per resource: a learner
can only read and write their own progress, cards and duels.

## Idempotency

Mutating submissions (lesson attempts, review results, duel answers)
accept an idempotency key so a retried request on a flaky connection
never double-awards XP or double-schedules a card.

## Pagination

List endpoints use cursor pagination (`Page<T>` with `nextCursor`).

## Versioning

Breaking changes ship as `/api/v2` alongside v1. Additive fields do not
break v1 clients.

---

Verbalyx by [Czerny Systems](https://www.czernysystems.com). Proprietary software; all rights reserved. See `../LICENSE`.
