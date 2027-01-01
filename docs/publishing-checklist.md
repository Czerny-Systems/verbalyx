# Publishing Checklist

The honest gate between a publish-ready repository and public claims.
Checked boxes carry evidence from 2026-12-31 / 2027-01-01 verification.
Unchecked boxes are deployment-only: they need hosting, secrets, store
accounts, legal review, or Jerathel's own pre-deployment testing.

## Repository readiness

- [x] Repository created under Czerny-Systems with description, website
      https://www.czernysystems.com and topics, verified live.
- [x] README screenshots are real captures from the running app: all 19
      screens, desktop and phone, lightweight SVG wrappers that render on
      GitHub mobile and desktop. Animated demo SVG tours every screen
      inline; MP4 tour generated for store and social use.
- [x] LICENSE present, proprietary All Rights Reserved, npm package
      UNLICENSED.
- [x] No secrets in history; `.env.example` template only, `.dockerignore`
      keeps `.env` out of build contexts.
- [x] Release v1.0.0 published; npm and NuGet packages public on GitHub
      Packages, verified.

## Product readiness (verified on our end)

- [x] Every view click-audited desktop and phone: onboarding, home, path,
      lesson (all 8 exercise kinds), placement, review/SRS, conversation
      role-play, grammar, dictionary, culture, phrasebook, script trainer,
      leagues, duels CPU and pass-and-play, achievements, mistakes,
      profile/analytics, settings, account. No dead buttons, no white
      controls, no horizontal overflow, no console errors.
- [x] Frontend tests 100/100, production build clean. Backend compiles
      0 warnings / 0 errors; API smoke verified (health, languages,
      courses, register, me, SignalR negotiate).
- [x] Accounts: register, login, demo, me, logout, display name, password
      reset flow. PBKDF2 password hashing, CSPRNG session tokens, auth
      rate limiting. Honest local-only state when no API is configured.
- [x] PostgreSQL persistence behind the store interface, selected by
      connection string, proven across an API restart; seeded in-memory
      demo otherwise, labelled honestly in health.
- [x] Realtime duels over SignalR at `/hubs/duels`, one shared answer
      engine with REST, verified with a real SignalR client.
- [x] PWA: manifest, icons, service worker offline shell, install prompt.
      Notifications with honest limits (no push server yet).
- [x] Accessibility pass: skip link, aria-current/pressed/live, progress
      labels, full keyboard play.
- [x] Content: 8 languages, 2,176 vocabulary entries A1 to C2, 352
      phrases, 96 grammar lessons, dialogues, stories, verb tables,
      culture notes, script trainers.
- [x] Deployment configs: Dockerfiles with build-time API URL, compose
      with healthchecks, env template, deployment guide.

## Deployment-only (not done, by design)

- [ ] Hosting, domain, TLS and secrets provisioned; first
      `docker compose up --build` on the target machine.
- [ ] Managed PostgreSQL provisioned and backed up.
- [ ] Email provider wired for password-reset delivery in production
      (token flow ready; delivery is the integration).
- [ ] Push notification server if closed-app reminders are wanted.
- [ ] SignalR backplane and shared rate limiting before scaling past one
      API instance.
- [ ] Store accounts, store review, native wrappers if app-store
      distribution is wanted. Draft listing and icon in `docs/store/`.
- [ ] Trademark clearance for the Verbalyx name (search-clear only so far).
- [ ] Terms, privacy policy and recording-consent language reviewed by
      counsel; content rights confirmed.
- [ ] Jerathel's own click-through testing before deployment.
- [ ] Browser speech recognition quality varies by browser; typed
      fallback is the honest guarantee.

## Claims discipline

- [x] No learner counts, outcomes, ratings or endorsements stated.
- [x] Demo data and demo account labelled demo wherever they appear.
- [x] Store availability claimed only when a store listing is live.
- [x] The canonical link https://www.czernysystems.com used exactly.

---

Verbalyx by [Czerny Systems](https://www.czernysystems.com). Proprietary software; all rights reserved. See `../LICENSE`.
