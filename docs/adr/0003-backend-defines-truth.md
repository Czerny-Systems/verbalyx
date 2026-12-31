# ADR 0003: Backend defines truth

Status: Accepted
Date: 2026-12-31

## Context

Client-computed scores can be forged and drift from stored state.

## Decision

All grading, scheduling, XP, duel and league outcomes are computed server-side from events.

## Consequences

Fair leagues and duels. Cost: every result needs a round trip; handled with honest loading states.

---

Verbalyx by [Czerny Systems](https://www.czernysystems.com). Proprietary; all rights reserved.
