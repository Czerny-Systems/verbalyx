# ADR 0001: Monorepo with npm workspaces

Status: Accepted
Date: 2026-12-31

## Context

Web, API and shared contracts change together when shapes change.

## Decision

One repository, npm workspaces `apps/*` and `packages/*`, shared contracts compiled by both sides.

## Consequences

Atomic contract changes; one CI. Cost: repository grows; mitigated by clear workspace boundaries.

---

Verbalyx by [Czerny Systems](https://www.czernysystems.com). Proprietary; all rights reserved.
