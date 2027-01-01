# ADR 0007: PostgreSQL as canonical store

Status: Accepted
Date: 2026-12-31

## Context

Progress, events and curriculum need relational integrity.

## Decision

PostgreSQL holds all canonical state (JSONB snapshot store behind IVerbalyxStore, selected by connection string; seeded in-memory demo otherwise). No Redis: sessions are opaque tokens, rate limiting is in-process, realtime duels run over SignalR. A backplane is required before scaling past one API instance.

## Consequences

Strong consistency for XP and leagues. Cost: schema migrations need care.

---

Verbalyx by [Czerny Systems](https://www.czernysystems.com). Proprietary; all rights reserved.
