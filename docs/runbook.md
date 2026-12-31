# Runbook
Operational responses for the running system. Written before launch so
incidents are handled by procedure, not improvisation.

## Health checks

`GET /api/v1/health` reports API, database and queue status. Alert when
health fails for two consecutive checks or the job queue backs up.

## Common incidents

| Symptom | First checks | Action |
| --- | --- | --- |
| API errors rising | Logs by request id, database connections | Roll back last deploy if correlated |
| League not settled | Settlement job status, cohort locks | Re-run settlement; it is idempotent |
| Pronunciation failing | Provider status, key validity | Enable typing fallback banner; scores never fabricated |
| Review queue empty for all | Due-date projection job | Rebuild projection from review events |
| Duel stuck | Round expiry job | Expire and resolve by recorded answers |

## Backups and restore

Daily backups with point-in-time recovery; restore drill quarterly into
an isolated environment and verify counts against production.

## Communication

Status updates state what is broken, who is affected and what happens
next. No incident is described as resolved until verification passes.

---

Verbalyx by [Czerny Systems](https://www.czernysystems.com). Proprietary software; all rights reserved. See `../LICENSE`.
