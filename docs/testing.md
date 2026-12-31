# Testing
Verbalyx is tested at the level where each rule lives. Pure rules get
exhaustive unit tests; flows get end-to-end tests; a human still clicks
everything before release.

## Layers

| Layer | Covers | Where |
| --- | --- | --- |
| Unit | SRS intervals and ease, duel points, league movement, bands | `packages/shared` smoke test and API unit suites |
| Integration | API routes against a real database, envelope shapes, auth | `apps/api` |
| Functional / E2E | Lesson flow, review flow, duel flow, pronunciation fallback | `apps/web` with Playwright |
| Load | Review queue and league settlement under cohort-scale load | API load scripts |
| Security | Auth bypass attempts, rate limits, upload validation | API security suite |
| Regression | Every fixed bug gains a test that would have caught it | Beside the fix |
| Manual QA | Full click-through on phone and desktop before release | Release checklist |

## Shared contracts smoke test

`npm --prefix packages/shared test` builds the package and asserts the
language catalogue, SRS rules, duel scoring, league movement,
pronunciation bands and route constants against compiled output.

## Palette and docs checks

`python3 scripts/color-audit.py` enforces emerald and champagne.
`python3 scripts/measure.py` reports honest repository counts.

## Screenshot regression

`scripts/capture-screenshots.mjs` captures desktop and phone views
through `?view=` parameters so visual changes are reviewed deliberately.

## Release gate

No merge with a failing layer, and no release claim without the manual
QA pass recorded in the publishing checklist.

---

Verbalyx by [Czerny Systems](https://www.czernysystems.com). Proprietary software; all rights reserved. See `../LICENSE`.
