# ADR 0007: PostgreSQL as canonical store

Status: Accepted
Date: 2026-12-31

## Context

Progress, events and curriculum need relational integrity.

## Decision

PostgreSQL holds all canonical state; Redis is ephemeral coordination only.

## Consequences

Strong consistency for XP and leagues. Cost: schema migrations need care.

---

Verbalyx by [Czerny Systems](https://www.czernysystems.com). Proprietary; all rights reserved.
