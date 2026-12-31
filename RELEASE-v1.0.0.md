# Verbalyx v1.0.0

**Learn a language. Keep it for life.**
Verbalyx is a language learning app by
[Czerny Systems](https://www.czernysystems.com), built around eight
launch languages, spaced repetition that schedules review by recall,
pronunciation practice with honest score bands, and friendly duels and
weekly leagues that reward consistency.

![Verbalyx hero](docs/assets/hero.svg)

## What is in this release

- **Shared contracts 1.0.0** — `@czerny-systems/verbalyx-shared`:
  language catalogue (Spanish, French, German, Italian, Portuguese,
  Japanese, Korean, Arabic), CEFR bands A1 to C2, curriculum and exercise
  types, SM-2 based spaced-repetition rules, duel scoring, league tiers,
  streaks, achievements, pronunciation bands, and versioned `/api/v1`
  route constants and response envelopes. Build and smoke test included.
- **Documentation** — architecture, learning science, SRS algorithm,
  CEFR curriculum design, content authoring, pronunciation and speech,
  gamification and leagues, API reference, data model, design system
  (deep emerald and champagne, neumorphism, liquid glass navigation),
  security, testing, deployment, publishing checklist, accessibility,
  internationalization and scripts, roadmap, contributing, glossary,
  and architecture decision records.
- **Tooling** — palette audit, repository measure, Playwright screenshot
  capture for desktop and phone views, and demo asset generation
  (animated hero SVG, animated demo SVG, back-to-top SVG, MP4 through
  ffmpeg when available).
- **Local stack** — Docker Compose for web, API, PostgreSQL and Redis,
  plus GitHub Actions definitions for CI, manual releases, and
  restricted package publishing.

## Honest status

v1.0.0 is the foundation release of a publish-intended product. The web
and API applications are being built against these contracts; this
release does not claim live learners, measured outcomes, app-store
availability, or third-party endorsements. Sample screens in the demo
assets are labelled as sample screens until real captures replace them.

## Packages

| Package | Version | Access | License |
| --- | --- | --- | --- |
| `@czerny-systems/verbalyx-shared` | 1.0.0 | Restricted (GitHub Packages) | Proprietary, UNLICENSED |

## License

Copyright (c) 2026 Czerny Systems. All rights reserved. See `LICENSE`.
Viewing this repository is permitted for evaluation only and grants no
right to use, copy, distribute, or host the software.
