# Publishing Checklist
The honest gate between a publish-intended repository and public claims.
Every box must be true, with evidence, before the corresponding claim is
made anywhere.

## Repository readiness

- [ ] Repository created under Czerny-Systems with description and topics.
- [ ] README screenshots are real captures from the running app, not
      sample frames, and the demo asset is regenerated from them.
- [ ] LICENSE present, proprietary, and every package marked UNLICENSED.
- [ ] No secrets in history; environment template only.
- [ ] CI green on the default branch.

## Product readiness

- [ ] Web and API run end to end: sign up, placement, lesson, review,
      pronunciation, duel, league.
- [ ] Curriculum for each claimed language and CEFR band is authored,
      reviewed and loaded; coverage tables match reality.
- [ ] Speech pipeline works with real recordings, with honest fallback.
- [ ] Manual QA pass on phone and desktop recorded.

## Claims discipline

- [ ] No learner counts, outcomes, ratings or endorsements are stated
      unless measured and citable.
- [ ] Sample screens are labelled sample screens wherever they appear.
- [ ] Store availability is claimed only when a store listing is live.
- [ ] The canonical link https://www.czernysystems.com is used exactly.

## Legal and policy

- [ ] Terms, privacy policy and recording-consent language reviewed.
- [ ] Content rights confirmed for every curriculum and audio asset.
- [ ] Accessibility statement published from `accessibility.md` checks.

## Release mechanics

- [ ] Version bumped, CHANGELOG updated, RELEASE notes written.
- [ ] Restricted package published to GitHub Packages and verified.
- [ ] Draft release reviewed by a human before publishing.

---

Verbalyx by [Czerny Systems](https://www.czernysystems.com). Proprietary software; all rights reserved. See `../LICENSE`.
