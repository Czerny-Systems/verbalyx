# Changelog

All notable changes to Verbalyx are documented in this file.

The format follows Keep a Changelog conventions, and versions follow
Semantic Versioning. Verbalyx is proprietary software by
[Czerny Systems](https://www.czernysystems.com); see `LICENSE`.

## [Unreleased]

### Planned

- Web app screens for home, languages, learn path, lesson player, review
  queue, pronunciation practice, duels, leagues, profile and achievements.
- API implementation of the versioned `/api/v1` contracts.
- Real screenshot captures replacing the generated sample demo frames.
- Curriculum authoring for the first units of each launch language.

## [1.0.0] - 2026-12-31

### Added

- Repository scaffolding: npm workspaces, Docker Compose local stack,
  GitHub Actions workflow definitions (CI, release, restricted package
  publishing), and repository tooling scripts.
- `@czerny-systems/verbalyx-shared` 1.0.0: TypeScript contracts for the
  eight launch languages, CEFR levels, curriculum units and lessons,
  exercise kinds, spaced-repetition scheduling (SM-2 based interval and
  ease rules), pronunciation bands, duels, leagues, streaks, achievements,
  and the `/api/v1` envelope and route constants, with a smoke test.
- Documentation set: architecture, learning science, SRS algorithm,
  CEFR curriculum, content authoring, pronunciation and speech,
  gamification and leagues, API reference, data model, design system,
  security, testing, deployment, publishing checklist, accessibility,
  internationalization and scripts, roadmap, contributing, glossary,
  and architecture decision records.
- Brand and demo assets: animated emerald and champagne hero SVG,
  animated demo SVG, centered transparent back-to-top SVG, and demo MP4
  generation through ffmpeg.
- Palette enforcement through `scripts/color-audit.py` and honest
  repository measurement through `scripts/measure.py`.

### Notes

- This release is the publish-intended foundation. It makes no claim of
  live learners, outcomes, or store availability. See
  `docs/publishing-checklist.md` for what must be true before any public
  launch claim.
