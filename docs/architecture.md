# Architecture
Verbalyx is a workspace monorepo: a web app learners touch, an API that
owns the truth, and a shared contracts package both sides compile against.
This guide describes the intended shape of the system and the rules that
keep it honest as it grows.

## System overview

```text
Learner browser / phone
        |
   apps/web  (presentation only: renders, captures input, plays audio)
        |  HTTPS, /api/v1, bearer session
   apps/api  (authority: auth, curriculum, SRS scheduling, scoring,
        |     duel resolution, league settlement, speech pipeline)
        +-- PostgreSQL  (canonical store)
        +-- SignalR     (realtime duel hub at /hubs/duels)
        +-- Object storage (audio assets, learner recordings)
packages/shared  (TypeScript contracts imported by web and API)
```

The backend defines truth. Scores, due dates, streaks, league ranks and
duel winners are computed server-side from stored events; the web app
never invents a result and never shows success the API did not confirm.

## Workspaces

| Workspace | Responsibility |
| --- | --- |
| `apps/web` | Learner-facing web app, mobile-first, liquid glass navigation |
| `apps/api` | Versioned HTTP API, background jobs, speech pipeline |
| `packages/shared` | `@czerny-systems/verbalyx-shared` contracts and pure rules |

Pure rules that both sides need (SRS intervals, duel points, league tier
movement, pronunciation bands) live in `packages/shared` as tested pure
functions. Anything involving stored state lives in the API.

## Request lifecycle

1. The web app sends a request to a `/api/v1` route from `API_ROUTES`.
2. The API authenticates the session and authorizes the learner.
3. Input is validated against the shared contract shapes.
4. The domain service applies the rule and writes events transactionally.
5. The response uses the `ApiEnvelope<T>` success or failure shape with a
   request id for tracing.

## Data flow for a lesson

The web app fetches a lesson, renders exercises, and submits answers. The
API grades each answer, awards XP, creates or updates review cards for
the vocabulary involved, and returns the authoritative result. The client
animates what the API decided; it does not decide.

## Background jobs

League settlement, streak evaluation at local midnight, reminder
scheduling, audio transcoding and speech scoring run as queued jobs so
request paths stay fast and retries are idempotent. Every job carries an
idempotency key derived from the event that created it.

## Scaling notes

Stateless API instances behind a load balancer, PostgreSQL as the single
canonical store; realtime duels run over SignalR with the REST duel engine as the shared authority. Curriculum reads
are cacheable by version; learner state is never cached across learners.
No component assumes a single instance.

## Failure behaviour

When the API is unreachable, the web app says so plainly and preserves the
learner's in-progress answers locally for resubmission. It never shows a
green success state for work the server has not confirmed.

## Related guides

See `data-model.md` for entities, `api-reference.md` for routes,
`security.md` for the trust model, and the ADRs in `adr/` for the
decisions behind this shape.

---

Verbalyx by [Czerny Systems](https://www.czernysystems.com). Proprietary software; all rights reserved. See `../LICENSE`.
