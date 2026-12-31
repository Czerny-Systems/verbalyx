# ADR 0002: Shared TypeScript contracts package

Status: Accepted
Date: 2026-12-31

## Context

Web and API must agree on languages, SRS, duels and routes without duplicating types.

## Decision

`@czerny-systems/verbalyx-shared` holds types, constants and pure rules, versioned and smoke-tested.

## Consequences

Single source of truth. Cost: contract changes need a package build step.

---

Verbalyx by [Czerny Systems](https://www.czernysystems.com). Proprietary; all rights reserved.
