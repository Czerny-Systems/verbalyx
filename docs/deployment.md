# Deployment
How Verbalyx runs locally and how it is intended to run in production.
Nothing in this guide claims a live deployment exists today; it records
the target shape and the local workflow that works now.

## Local development

```bash
npm install
npm --prefix packages/shared run build
docker compose up postgres redis
npm run dev        # web
npm run dev:api    # api, in a second terminal
```

Copy `.env.example` to `.env` and fill local values. Real secrets never
enter the repository.

## Local stack

`docker-compose.yml` defines web, API, PostgreSQL 16 and Redis 7 with a
PostgreSQL healthcheck. Volumes persist local data between runs.

## Production shape (target)

- Web app served as static assets behind HTTPS with immutable caching.
- API as stateless containers behind a load balancer.
- Managed PostgreSQL with automated backups and point-in-time recovery.
- Managed Redis for queues and rate limits.
- Object storage for audio assets and consented recordings.
- Secrets injected from a secret manager at runtime.

## Migrations

Schema changes ship as versioned, reversible migrations applied before
the API version that needs them. Curriculum publishes are versioned data
loads, not schema changes.

## Observability

Structured logs with request ids matching the API envelope, error
tracking, uptime checks on `/api/v1/health`, and alerts on job-queue
depth (league settlement must never silently stall).

## Rollback

Previous web assets and API image stay deployable. A bad curriculum
version is rolled back by republishing the prior version; learner
progress keys on stable ids and survives.

---

Verbalyx by [Czerny Systems](https://www.czernysystems.com). Proprietary software; all rights reserved. See `../LICENSE`.
