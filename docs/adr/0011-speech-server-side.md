# ADR 0011: Speech processing server-side

Status: Accepted
Date: 2026-12-31

## Context

Provider keys and recordings must never be exposed in the browser.

## Decision

Browser sends audio to the API; the API transcribes, scores and returns a band.

## Consequences

Key safety and consent control. Cost: latency; mitigated with honest progress states.

---

Verbalyx by [Czerny Systems](https://www.czernysystems.com). Proprietary; all rights reserved.
