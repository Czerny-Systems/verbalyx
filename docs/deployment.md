# Deployment

How Verbalyx runs locally and in production. Nothing in this guide claims a live
deployment exists today; every step below is the exact, tested shape of the build.

## The two store modes (read this first)

The API picks its store from configuration, and `/api/v1/health` always reports which
one is live (`store` + `demoStore`):

| Configuration | Store | Behaviour |
| --- | --- | --- |
| `DATABASE_URL` or `ConnectionStrings__VerbalyxPostgres` set | PostgreSQL | Durable. JSONB snapshot-per-collection (`verbalyx_snapshots`), written through after every mutating request. First boot against an empty database seeds the labelled demo catalogue/accounts. |
| Neither set | Seeded demo (in-memory) | Zero-setup demo. State resets on restart. Health reports `demoStore: true`. |

`DATABASE_URL` accepts a `postgres://` / `postgresql://` URI (what managed platforms
hand out, including `?sslmode=require` / `verify-full`) or an Npgsql keyword string.
Secrets come from the environment / secret manager only; never commit real values.

## Local stack (Docker, recommended)

```bash
cp .env.example .env        # optional; compose defaults run as-is for local dev
docker compose up --build
```

- Web: <http://localhost:5173> (nginx, SPA fallback, `/healthz` probe)
- API: <http://localhost:5080/api/v1/health> — expect `"demoStore": false` and a
  PostgreSQL `store` label, because compose wires `DATABASE_URL` to the `postgres` service
- PostgreSQL 16 on `localhost:5432`, data in the `verbalyx-postgres` volume
  (`docker compose down -v` resets to the demo seed)

Compose healthchecks gate startup: API waits for PostgreSQL (`pg_isready`), web waits
for the API (`/api/v1/health/live`). There is deliberately no Redis or JWT service:
the current build does not read either (sessions are server-side records, rate
limiting is in-process per instance).

`VITE_API_BASE_URL` is a web **build arg** — Vite bakes it into the bundle, so it must
be a URL the visitor's browser can reach and changing it means rebuilding the web image:

```bash
VITE_API_BASE_URL=https://api.example.com/api/v1 docker compose up --build web
```

## Local development (no Docker for the apps)

```bash
npm install
npm --prefix packages/shared run build
docker compose up postgres          # or skip: API then runs the demo store
npm run dev                         # web, http://localhost:5173
npm run dev:api                     # api, http://localhost:5080 (second terminal)
```

To point the dev API at PostgreSQL, set one variable before `npm run dev:api`:

```bash
DATABASE_URL=postgresql://verbalyx:local-dev-only@localhost:5432/verbalyx npm run dev:api
```

## Production

1. Provision managed PostgreSQL, **UTF8-encoded** (the default on managed providers and
   the `postgres` Docker image; the catalogue contains non-Latin scripts), with automated
   backups + point-in-time recovery, and put
   its connection string in your secret manager as `DATABASE_URL`.
2. Build and push both images from the repository root:

   ```bash
   docker build -f apps/api/Dockerfile -t verbalyx-api:1.0.0 .
   docker build -f apps/web/Dockerfile -t verbalyx-web:1.0.0 \
     --build-arg VITE_API_BASE_URL=https://api.your-domain.example/api/v1 .
   ```

3. Run the API with, at minimum:

   ```bash
   DATABASE_URL=postgresql://…            # from the secret manager
   ASPNETCORE_ENVIRONMENT=Production
   Verbalyx__CorsOrigins__0=https://your-web-origin.example
   Verbalyx__CorsOrigins__1=https://www.czernysystems.com
   Verbalyx__EnableSwagger=false          # unless you want public API docs
   ```

4. Serve web and API behind HTTPS (load balancer / reverse proxy). WebSockets must be
   allowed through to the API for the realtime duel hub (`/hubs/duels`, see
   [realtime-duels.md](realtime-duels.md)). Run a **single API instance** until a
   SignalR backplane and shared rate limiting are added — hub groups and the rate
   limiter are in-process in this build.
5. Verify: `GET /api/v1/health` shows the PostgreSQL store with `demoStore: false`;
   register a user, restart the API, and confirm the account still signs in.

### Migrations

`db/migrations/0001_snapshot_store.sql` creates `verbalyx_snapshots` and
`verbalyx_schema_migrations`. The API applies the identical DDL idempotently at
startup, so no manual step is required; run the file by hand only if your platform
requires migrations outside the application:

```bash
psql "$DATABASE_URL" -f db/migrations/0001_snapshot_store.sql
```

Curriculum publishes are versioned data loads via the admin import endpoint, not
schema changes. Demo-seed rows stay labelled `IsDemoSeed` in PostgreSQL too.

### Auth notes for operators

- Passwords: PBKDF2-HMAC-SHA256 (210,000 iterations, per-password salt). Legacy
  salted-SHA-256 hashes from earlier snapshots still verify and upgrade on password change.
- Sessions: 256-bit server-side tokens, `Verbalyx__SessionLifetimeDays` (default 7).
  Expired sessions cannot be refreshed; password change/reset revokes other sessions.
- Credential endpoints are rate-limited per IP (`Verbalyx__AuthRateLimitPermitLimit`,
  default 20/minute) on top of the global limiter.
- Password reset issues hashed, single-use tokens
  (`Verbalyx__PasswordResetTokenMinutes`, default 30). **No email provider is wired:**
  in demo-store mode the token is returned as `demoResetToken` (labelled in the
  response); against PostgreSQL it is never exposed, so wiring an email provider to
  deliver it is a deployment integration. Never set `Verbalyx__ExposeDemoResetToken=true`
  against a real user base.

## Observability

Uptime-check `/api/v1/health/live` (liveness) and `/api/v1/health` (store identity).
The API logs to stdout; ship container logs to your aggregator. Alert on API restarts
and PostgreSQL storage/backup failures.

## Rollback

Previous web assets and API image stay deployable; roll back by redeploying the prior
image tags. Learner progress keys on stable ids in PostgreSQL and survives; the
snapshot schema is additive, so an older API ignores collections it does not know.
Back up PostgreSQL before any rollback that crosses a schema migration.

---

Verbalyx by [Czerny Systems](https://www.czernysystems.com). Proprietary software; all rights reserved. See `../LICENSE`.
