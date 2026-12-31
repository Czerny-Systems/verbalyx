# ADR 0008: Versioned API under /api/v1

Status: Accepted
Date: 2026-12-31

## Context

Clients in the wild must not break when shapes evolve.

## Decision

All routes under `/api/v1`, envelope responses, additive change within a version.

## Consequences

Safe evolution. Cost: old versions maintained during transitions.

---

Verbalyx by [Czerny Systems](https://www.czernysystems.com). Proprietary; all rights reserved.
