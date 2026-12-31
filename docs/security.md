# Security
Verbalyx holds learner progress, recordings and social features. This
guide records the trust model and the non-negotiables.

## Principles

- Zero trust: every request authenticated and authorized server-side.
- Backend defines truth: scores, schedules and ranks are server-computed.
- Secrets live in environment or secret manager only, never in the repo,
  never in the browser bundle.
- Least privilege for every service account and database role.

## Authentication and sessions

Short-lived access tokens with rotating refresh, secure HTTP-only
cookies where cookies are used, and revocation on password change.
Passwords are hashed with a modern memory-hard function.

## Authorization

A learner can access only their own progress, cards, recordings and
duels. Duel endpoints verify the caller is a participant. League views
expose display names and XP only.

## Input and output

All input validated against shared contract shapes. Output encoded by
the framework. Uploads (recordings) are type-checked, size-limited and
scanned before storage.

## Speech provider keys

Provider credentials exist only on the API. The browser sends audio to
Verbalyx; Verbalyx talks to the provider. Keys rotate without a client
release.

## Rate limiting and abuse

Per-learner and per-IP limits on auth, attempts, pronunciation and duel
creation. Duel invitations can be declined and blocked; there is no
open direct messaging surface.

## Data protection

Encryption in transit and at rest, backups with restore drills, and
learner data export and deletion. Recordings follow consent rules in
`pronunciation-speech.md`.

## Honest states

Security failures fail closed and say so. The app never displays a
success state for an action the server rejected.

---

Verbalyx by [Czerny Systems](https://www.czernysystems.com). Proprietary software; all rights reserved. See `../LICENSE`.
