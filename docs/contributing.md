# Contributing
Verbalyx is proprietary software by Czerny Systems. This guide explains
how authorised contributors work in the repository. It does not grant
any licence to use, copy or distribute the software; see `../LICENSE`.

## Who can contribute

Czerny Systems team members and contractors under written agreement.
External pull requests are not accepted; issues describing bugs or
content errors are welcome where the repository enables them.

## Workflow

1. Branch from the default branch with a descriptive name.
2. Keep changes scoped; update shared contracts first when shapes change.
3. Add or update tests at the layer where the rule lives.
4. Run the palette audit, shared smoke test and relevant suites.
5. Open a pull request describing behaviour change and evidence.

## Code standards

- No hardcoding of curriculum, scores or schedules in presentation code.
- Backend defines truth; the client displays server decisions.
- Secrets only in environment or secret manager.
- File purpose blocks and titled sections in new source files.
- Descriptive naming; no magic numbers outside named constants.

## Content contributions

Curriculum changes follow `content-authoring.md`, including qualified
review for correctness and register before publish.

## Documentation

Behaviour changes update the matching guide and the CHANGELOG in the same
pull request. Documentation that describes unbuilt behaviour must say so.

---

Verbalyx by [Czerny Systems](https://www.czernysystems.com). Proprietary software; all rights reserved. See `../LICENSE`.
