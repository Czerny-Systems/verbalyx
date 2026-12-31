# @czerny-systems/verbalyx-shared

Shared TypeScript contracts for **Verbalyx**, the language learning app by
[Czerny Systems](https://www.czernysystems.com).

This package is the single source of truth for the shapes that cross the
web/API boundary: languages, CEFR levels, curriculum units and lessons,
exercise types, spaced-repetition scheduling, pronunciation attempts,
duels, leagues, streaks, achievements, and the versioned `/api/v1`
envelope and route constants.

## Usage

```ts
import {
  SUPPORTED_LANGUAGES,
  SRS_DEFAULTS,
  nextIntervalDays,
  API_ROUTES,
  type Duel,
  type ReviewCard,
} from "@czerny-systems/verbalyx-shared";
```

## Build and test

```bash
npm --prefix packages/shared run build
npm --prefix packages/shared test
```

The test builds the package and runs `test/smoke.mjs` against the compiled
output, checking the language catalogue, the SRS interval rules, duel
scoring helpers, and route constants.

## License

Proprietary. Copyright (c) 2026 Czerny Systems. All rights reserved.
See `LICENSE`. This package is published with restricted access for
Czerny Systems use; it is not open source.
