# Realtime duels (SignalR)

Verbalyx duels are server-authoritative over both REST and realtime. The SignalR hub and
`POST /api/v1/duels/{id}/answer` run the exact same engine (`DuelAnswerService`), so a round
answered over either transport scores identically, awards XP once, and honours idempotency keys.

- Hub route: `/hubs/duels` (same host/port as the API, e.g. `http://localhost:5080/hubs/duels`)
- Create/list/inspect duels over REST first: `POST /api/v1/duels`, `GET /api/v1/duels/{id}`
- Client contract below is stable; the web client may use REST polling instead — both are supported.

## Connecting

Browsers cannot set headers on a hub connection, so the session token travels as the
`access_token` query value (the SignalR convention). Non-browser clients may send
`Authorization: Bearer <token>` or `X-User-Id`. With no credentials, the labelled seeded demo
learner is used, matching REST demo auth.

```ts
import * as signalR from "@microsoft/signalr";

const connection = new signalR.HubConnectionBuilder()
  .withUrl("http://localhost:5080/hubs/duels", {
    accessTokenFactory: () => sessionToken, // from POST /api/v1/auth/login
  })
  .withAutomaticReconnect()
  .build();

connection.on("DuelState", (state) => renderDuel(state));
connection.on("PlayerJoined", ({ duelId, userId }) => { /* presence */ });
connection.on("PlayerLeft", ({ duelId, userId }) => { /* presence */ });

await connection.start();
const state = await connection.invoke("JoinDuel", duelId);
```

CORS: the API allows credentials for the configured `Verbalyx:CorsOrigins` only. Add your web
origin there (env `Verbalyx__CorsOrigins__0`) or the negotiate request is rejected.

## Client -> server methods

| Method | Arguments | Returns |
| --- | --- | --- |
| `JoinDuel` | `duelId: string` | Current duel state (also pushed as `DuelState` to the caller; the room gets `PlayerJoined`) |
| `LeaveDuel` | `duelId: string` | — (room gets `PlayerLeft`) |
| `GetState` | `duelId: string` | Current duel state, without joining (reconnect resync) |
| `Answer` | `duelId: string, given: string, playerId?: string, idempotencyKey?: string` | Answer payload below; fresh `DuelState` is broadcast to the whole room |

`Answer` errors (unknown duel, duel not active, no rounds left) arrive as a hub error whose
message matches the REST problem title (`"Duel not found"`, `"Duel is not active"`, ...).
Pass a stable `idempotencyKey` per round attempt: retrying the invoke after a dropped
connection returns the replay payload instead of double-scoring.

## Server -> client events

| Event | Payload |
| --- | --- |
| `DuelState` | Duel state (below), sent on join and after every answer |
| `PlayerJoined` | `{ duelId, userId }` |
| `PlayerLeft` | `{ duelId, userId }` |

## Payloads

Duel state (same shape as `GET /api/v1/duels/{id}`; the current exercise never carries its
correct answer):

```json
{
  "id": "…", "mode": "cpu", "languageCode": "es",
  "playerOneId": "demo-learner", "playerTwoId": "cpu", "playerTwoName": "CPU",
  "cpuSkill": 50, "roundIndex": 1, "totalRounds": 5,
  "playerOneScore": 10, "playerTwoScore": 0,
  "status": "active", "winnerId": null, "championshipId": null,
  "createdUtc": "2026-12-31T00:00:00+00:00",
  "currentExercise": { "id": "…", "lessonId": "…", "kind": "multiple-choice",
                       "prompt": "…", "choices": ["…"], "points": 10,
                       "correctAnswer": null, "explanation": null },
  "turn": "demo-learner"
}
```

Answer result (same shape as the REST answer response):

```json
{
  "correct": true, "correctAnswer": "hello", "cpuCorrect": false,
  "finished": false, "xpAwarded": null,
  "duel": { "...duel state as above..." },
  "idempotentReplay": false
}
```

## Scaling note

Hub groups and rate limiting are in-process in this build: run a single API instance, or add a
SignalR backplane (Redis/Azure SignalR) and sticky sessions before scaling out. Duel state
itself is durable in PostgreSQL when `DATABASE_URL` / `ConnectionStrings:VerbalyxPostgres` is set.

---

Verbalyx by [Czerny Systems](https://www.czernysystems.com). Proprietary software; all rights reserved. See `../LICENSE`.
