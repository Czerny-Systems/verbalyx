<p align="center"><img src="docs/assets/hero.svg" alt="Verbalyx — language learning by Czerny Systems" width="100%"></p>

# Verbalyx

**Learn a language. Keep it for life.**

Verbalyx is a publish-intended language learning app by [Czerny Systems](https://www.czernysystems.com): eight languages, spaced repetition scheduled by recall, pronunciation practice with honest score bands, and duels and weekly leagues that reward consistency. Deep emerald and champagne, neumorphic cards, liquid glass navigation, mobile-first.

| | |
| --- | --- |
| Version | 1.0.0 (foundation release) |
| Languages | Spanish, French, German, Italian, Portuguese, Japanese, Korean, Arabic |
| Shared package | `@czerny-systems/verbalyx-shared` 1.0.0, restricted |
| License | Proprietary, All Rights Reserved, UNLICENSED |
| Home | https://www.czernysystems.com |

## Table of Contents

154 sections in 15 parts.


**Welcome to Verbalyx**

1. [What Verbalyx Is](#1-what-verbalyx-is)
2. [The Promise, Stated Honestly](#2-the-promise-stated-honestly)
3. [Who Verbalyx Is For](#3-who-verbalyx-is-for)
4. [Publish-Intended Status](#4-publish-intended-status)
5. [The Eight Launch Languages](#5-the-eight-launch-languages)
6. [Why Spaced Repetition Leads](#6-why-spaced-repetition-leads)
7. [Why Speaking Is Built In](#7-why-speaking-is-built-in)
8. [Duels and Leagues, Without the Dark Patterns](#8-duels-and-leagues-without-the-dark-patterns)
9. [Deep Emerald and Champagne](#9-deep-emerald-and-champagne)
10. [Czerny Systems](#10-czerny-systems)

**See It**

11. [Animated Hero](#11-animated-hero)
12. [Animated Demo](#12-animated-demo)
13. [Screenshots Gallery](#13-screenshots-gallery)
14. [Home View](#14-home-view)
15. [Languages View](#15-languages-view)
16. [Learn Path View](#16-learn-path-view)
17. [Lesson View](#17-lesson-view)
18. [Review View](#18-review-view)
19. [Pronunciation View](#19-pronunciation-view)
20. [Duel and League Views](#20-duel-and-league-views)

**Languages and Curriculum**

21. [Languages Table](#21-languages-table)
22. [Spanish](#22-spanish)
23. [French](#23-french)
24. [German](#24-german)
25. [Italian](#25-italian)
26. [Portuguese](#26-portuguese)
27. [Japanese](#27-japanese)
28. [Korean](#28-korean)
29. [Arabic](#29-arabic)
30. [CEFR Bands Explained](#30-cefr-bands-explained)
31. [Units, Lessons and Objectives](#31-units-lessons-and-objectives)

**The Learning Engine**

32. [Retrieval Practice First](#32-retrieval-practice-first)
33. [Spaced Repetition Scheduling](#33-spaced-repetition-scheduling)
34. [The Four Recall Grades](#34-the-four-recall-grades)
35. [Worked Scheduling Example](#35-worked-scheduling-example)
36. [Queue Building and Daily Goals](#36-queue-building-and-daily-goals)
37. [Lapses, Leeches and Suspension](#37-lapses-leeches-and-suspension)
38. [Interleaving Skills](#38-interleaving-skills)
39. [Feedback That Teaches](#39-feedback-that-teaches)
40. [Placement Without Pretence](#40-placement-without-pretence)
41. [Learning Science Guide](#41-learning-science-guide)

**Exercises and Skills**

42. [Exercise Kinds](#42-exercise-kinds)
43. [Multiple Choice and Matching](#43-multiple-choice-and-matching)
44. [Type Answer and Word Bank](#44-type-answer-and-word-bank)
45. [Listening Exercises](#45-listening-exercises)
46. [Speaking Exercises](#46-speaking-exercises)
47. [Fill Blank and Reorder](#47-fill-blank-and-reorder)
48. [Translate and Dialogue Choice](#48-translate-and-dialogue-choice)
49. [Flashcards With an Attempt](#49-flashcards-with-an-attempt)
50. [Accepted Answers and Accents](#50-accepted-answers-and-accents)
51. [Skill Balance](#51-skill-balance)

**Pronunciation and Speech**

52. [The Pronunciation Loop](#52-the-pronunciation-loop)
53. [Score Bands](#53-score-bands)
54. [Honest Scoring](#54-honest-scoring)
55. [Recording Privacy](#55-recording-privacy)
56. [Speaking Is Never a Gate](#56-speaking-is-never-a-gate)
57. [Pronunciation Duels](#57-pronunciation-duels)
58. [Speech Locales](#58-speech-locales)
59. [Audio Assets](#59-audio-assets)
60. [Accessibility of Speech](#60-accessibility-of-speech)
61. [Speech Guide](#61-speech-guide)

**Gamification, Duels and Leagues**

62. [XP That Rewards Effort](#62-xp-that-rewards-effort)
63. [Streaks and Freezes](#63-streaks-and-freezes)
64. [Daily Goals](#64-daily-goals)
65. [Achievements](#65-achievements)
66. [Duel Modes](#66-duel-modes)
67. [Duel Scoring Rules](#67-duel-scoring-rules)
68. [Draws Are Draws](#68-draws-are-draws)
69. [League Tiers](#69-league-tiers)
70. [Weekly League Settlement](#70-weekly-league-settlement)
71. [Fairness Rules](#71-fairness-rules)

**Feature Matrix**

72. [Feature Matrix Table](#72-feature-matrix-table)
73. [What Foundation Means](#73-what-foundation-means)
74. [Honest States as a Feature](#74-honest-states-as-a-feature)
75. [Mobile-First by Default](#75-mobile-first-by-default)
76. [Offline Direction](#76-offline-direction)
77. [Reading Library Direction](#77-reading-library-direction)
78. [Classroom Direction](#78-classroom-direction)
79. [More Languages Direction](#79-more-languages-direction)
80. [Non-Goals](#80-non-goals)
81. [Roadmap Guide](#81-roadmap-guide)

**Architecture and Data**

82. [System Overview](#82-system-overview)
83. [Backend Defines Truth](#83-backend-defines-truth)
84. [Workspace Monorepo](#84-workspace-monorepo)
85. [Shared Contracts Package](#85-shared-contracts-package)
86. [Versioned API](#86-versioned-api)
87. [API Routes at a Glance](#87-api-routes-at-a-glance)
88. [Data Model](#88-data-model)
89. [Events and Projections](#89-events-and-projections)
90. [Background Jobs](#90-background-jobs)
91. [Failure Behaviour](#91-failure-behaviour)

**Design System**

92. [Palette](#92-palette)
93. [Palette Enforcement](#93-palette-enforcement)
94. [Typography](#94-typography)
95. [Neumorphic Cards](#95-neumorphic-cards)
96. [Liquid Glass Navigation](#96-liquid-glass-navigation)
97. [Motion With Restraint](#97-motion-with-restraint)
98. [Components](#98-components)
99. [Dark Surfaces](#99-dark-surfaces)
100. [Iconography](#100-iconography)
101. [Design Guide](#101-design-guide)

**Getting Started for Developers**

102. [Prerequisites](#102-prerequisites)
103. [Install](#103-install)
104. [Build the Shared Contracts](#104-build-the-shared-contracts)
105. [Run the Smoke Test](#105-run-the-smoke-test)
106. [Environment Template](#106-environment-template)
107. [Local Stack With Docker Compose](#107-local-stack-with-docker-compose)
108. [Run the Web App](#108-run-the-web-app)
109. [Run the API](#109-run-the-api)
110. [Capture Screenshots](#110-capture-screenshots)
111. [Build Demo Assets](#111-build-demo-assets)

**Repository Guide**

112. [Folder Tree](#112-folder-tree)
113. [Root Files](#113-root-files)
114. [Apps Directory](#114-apps-directory)
115. [Packages Directory](#115-packages-directory)
116. [Docs Directory](#116-docs-directory)
117. [Scripts Directory](#117-scripts-directory)
118. [Workflows Directory](#118-workflows-directory)
119. [Measure the Repository](#119-measure-the-repository)
120. [Generated Assets](#120-generated-assets)
121. [What Is Not in This Repository](#121-what-is-not-in-this-repository)

**Quality, Security and Accessibility**

122. [Testing Layers](#122-testing-layers)
123. [Shared Contracts Smoke Test](#123-shared-contracts-smoke-test)
124. [CI Workflow](#124-ci-workflow)
125. [Security Principles](#125-security-principles)
126. [Authentication and Authorization](#126-authentication-and-authorization)
127. [Rate Limiting and Abuse](#127-rate-limiting-and-abuse)
128. [Accessibility Target](#128-accessibility-target)
129. [Script Accessibility](#129-script-accessibility)
130. [Internationalization](#130-internationalization)
131. [Answer Normalisation](#131-answer-normalisation)

**Releases, Packages and Publishing**

132. [Versioning](#132-versioning)
133. [Changelog](#133-changelog)
134. [Release Notes v1.0.0](#134-release-notes-v100)
135. [Release Workflow](#135-release-workflow)
136. [Packages Table](#136-packages-table)
137. [Restricted Publishing](#137-restricted-publishing)
138. [Publishing Checklist](#138-publishing-checklist)
139. [Claims Discipline](#139-claims-discipline)
140. [Deployment Shape](#140-deployment-shape)
141. [Runbook](#141-runbook)

**Contributing and Decisions**

142. [Proprietary Contribution Model](#142-proprietary-contribution-model)
143. [Code Standards](#143-code-standards)
144. [Content Authoring Standards](#144-content-authoring-standards)
145. [Documentation Standards](#145-documentation-standards)
146. [Architecture Decision Records](#146-architecture-decision-records)
147. [Glossary](#147-glossary)
148. [Learner Guide](#148-learner-guide)
149. [Support and Contact](#149-support-and-contact)
150. [Acknowledgements](#150-acknowledgements)
151. [License](#151-license)
152. [Pricing Model](#152-pricing-model)
153. [Playful Notifications](#153-playful-notifications)
154. [The Icon Has Feelings](#154-the-icon-has-feelings)


---

## Part 1: Welcome to Verbalyx


### 1. What Verbalyx Is

Verbalyx is a language learning app by [Czerny Systems](https://www.czernysystems.com). It teaches eight languages through short lessons, spaced-repetition review scheduled by recall, pronunciation practice with honest score bands, and friendly duels and weekly leagues.


### 2. The Promise, Stated Honestly

Learn a language. Keep it for life. That is the design goal, not a measured outcome claim: Verbalyx shows learners what it measured (lessons, recall grades, score bands, CEFR progress) and never promises a fluency date.


### 3. Who Verbalyx Is For

Beginners starting from zero, returning learners rebuilding a school language, travellers preparing for a trip, and anyone who wants a daily practice habit that respects their intelligence and their time.


### 4. Publish-Intended Status

Verbalyx is being built for publication. This repository is the foundation release: shared contracts, documentation, tooling and brand assets, with the web and API applications built against them. Sample screens are labelled as sample screens until real captures replace them.


### 5. The Eight Launch Languages

Spanish, French, German, Italian, Portuguese, Japanese, Korean and Arabic. The set deliberately spans Latin script, kana and kanji, hangul, and right-to-left Arabic so the engine proves itself across writing systems from the start.


### 6. Why Spaced Repetition Leads

Lessons introduce; review retains. Verbalyx schedules each vocabulary card just before it is likely to fade, growing the interval with every successful recall. See [docs/srs-algorithm.md](docs/srs-algorithm.md).


### 7. Why Speaking Is Built In

Reading about a language is not speaking it. Pronunciation practice listens, transcribes, scores similarity to the target phrase and reports a plain band: needs-work, developing, clear or native-like.


### 8. Duels and Leagues, Without the Dark Patterns

Ten-round duels and weekly league cohorts reward consistency. There are no pay-to-win boosts, no shaming notifications and no countdown pressure selling relief.


### 9. Deep Emerald and Champagne

The visual identity is deep emerald with champagne gold: calm, premium and readable, with neumorphic cards and a liquid glass navigation bar. The palette is enforced by script, not by hope.


### 10. Czerny Systems

Verbalyx is designed and built by Czerny Systems of Derry, New Hampshire. The canonical home is https://www.czernysystems.com, used exactly in that form everywhere.


### 152. Pricing Model

Real data structures and algorithms, not a price sticker: a data-driven plan catalog (Free $0; Pro Monthly $12.99; Pro Yearly $79.99; Lifetime $199.99; Family Monthly $19.99 for six seats; Family Yearly $119.99), a 13-feature entitlement matrix, daily quotas, regional pricing tiers, currency conversion, discount stacking rules, 14-day trials, proration, tax estimates with Stripe Tax as authority, and a subscription state machine. The backend mirrors the catalog as the source of truth; checkout returns an honest not-configured response until Stripe keys exist, and entitlements activate only on Stripe's signed webhook. Full detail: [docs/pricing-model.md](docs/pricing-model.md).

### 153. Playful Notifications

Funny, personalized, opt-in nudges in the Duolingo spirit without the guilt: "It would be a bummer to lose all that hard work, practice Spanish today!" and, after a long absence, a welcome-back that knows your name. Seventy-two templates across twelve triggers, deterministic no-repeat selection, quiet hours, frequency caps of one a day and four a week, per-trigger cooldowns, and tone guardrails enforced by tests. Push delivery is honest about needing VAPID configuration at deployment. Full detail: [docs/notifications-and-icon-mood.md](docs/notifications-and-icon-mood.md).

### 154. The Icon Has Feelings

The Verbalyx V runs the whole emotion spectrum: celebrating, proud, happy, content, worried, sad, stern after a week of slacking, and sleeping after a month away. A tested state algorithm drives generated emerald-and-champagne icon variants, the favicon, badges and notification artwork. Returning after ninety days is always a celebration, never a scolding.


<p align="center"><a href="#verbalyx"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="72" height="72"></a></p>


---

## Part 2: See It


### 11. Animated Hero

![Verbalyx animated hero](docs/assets/hero.svg)

The hero is generated by `scripts/build-demo-assets.py` in the emerald and champagne palette, with greeting chips for all eight launch languages.


### 12. Animated Demo

<p align="center"><img src="docs/demo/demo.svg" alt="Verbalyx animated demo tour of every screen" width="520"></p>

The animated demo tours all 21 screens in a phone frame, about 46 seconds, and plays inline on GitHub mobile and desktop. A matching MP4 tour (`docs/demo/demo.mp4`, 1080x1350) is generated by `scripts/build-media.py` for store and social use; GitHub READMEs cannot reliably embed MP4, so the animated SVG above is the in-README video.

### 13. Screenshots Gallery

Every screen, captured from the running app on desktop and phone. Images are lightweight SVG wrappers so they render on GitHub mobile and desktop alike. Tap any image to view it full size.

#### Onboarding

Four steps: welcome, language, daily goal, then placement or first lesson. Skippable, replayable from Settings.

<p align="center"><img src="docs/screenshots/onboarding-phone.svg" alt="Verbalyx Onboarding on phone" width="360"></p>

<details><summary>Onboarding on desktop</summary>

<img src="docs/screenshots/onboarding-desktop.svg" alt="Verbalyx Onboarding on desktop" width="100%">

</details>

#### Home

Daily goal, streak, word of the day, eight languages.

<p align="center"><img src="docs/screenshots/home-phone.svg" alt="Verbalyx Home on phone" width="360"></p>

<details><summary>Home on desktop</summary>

<img src="docs/screenshots/home-desktop.svg" alt="Verbalyx Home on desktop" width="100%">

</details>

#### Course Path

Twelve CEFR units, A1 to C2, unlocked by progress and placement.

<p align="center"><img src="docs/screenshots/path-phone.svg" alt="Verbalyx Course Path on phone" width="360"></p>

<details><summary>Course Path on desktop</summary>

<img src="docs/screenshots/path-desktop.svg" alt="Verbalyx Course Path on desktop" width="100%">

</details>

#### Lesson

Eight exercise kinds: choice, typing, listening, speaking, matching, ordering, fill-blank, translation.

<p align="center"><img src="docs/screenshots/lesson-phone.svg" alt="Verbalyx Lesson on phone" width="360"></p>

<details><summary>Lesson on desktop</summary>

<img src="docs/screenshots/lesson-desktop.svg" alt="Verbalyx Lesson on desktop" width="100%">

</details>

#### Memory Review

Spaced repetition flashcards with honest recall grades.

<p align="center"><img src="docs/screenshots/review-phone.svg" alt="Verbalyx Memory Review on phone" width="360"></p>

<details><summary>Memory Review on desktop</summary>

<img src="docs/screenshots/review-desktop.svg" alt="Verbalyx Memory Review on desktop" width="100%">

</details>

#### Conversation

Guided dialogues, role-play as the second speaker, stories.

<p align="center"><img src="docs/screenshots/conversation-phone.svg" alt="Verbalyx Conversation on phone" width="360"></p>

<details><summary>Conversation on desktop</summary>

<img src="docs/screenshots/conversation-desktop.svg" alt="Verbalyx Conversation on desktop" width="100%">

</details>

#### Grammar Library

Grammar rules with the why, mistakes, culture, and verb tables.

<p align="center"><img src="docs/screenshots/grammar-phone.svg" alt="Verbalyx Grammar Library on phone" width="360"></p>

<details><summary>Grammar Library on desktop</summary>

<img src="docs/screenshots/grammar-desktop.svg" alt="Verbalyx Grammar Library on desktop" width="100%">

</details>

#### Grammar Lesson

One grammar lesson in depth, with practice.

<p align="center"><img src="docs/screenshots/grammar-detail-phone.svg" alt="Verbalyx Grammar Lesson on phone" width="360"></p>

<details><summary>Grammar Lesson on desktop</summary>

<img src="docs/screenshots/grammar-detail-desktop.svg" alt="Verbalyx Grammar Lesson on desktop" width="100%">

</details>

#### Dictionary

Search and filter every word by category and CEFR level.

<p align="center"><img src="docs/screenshots/dictionary-phone.svg" alt="Verbalyx Dictionary on phone" width="360"></p>

<details><summary>Dictionary on desktop</summary>

<img src="docs/screenshots/dictionary-desktop.svg" alt="Verbalyx Dictionary on desktop" width="100%">

</details>

#### Culture

Culture notes and say-it-like-a-local phrases.

<p align="center"><img src="docs/screenshots/culture-phone.svg" alt="Verbalyx Culture on phone" width="360"></p>

<details><summary>Culture on desktop</summary>

<img src="docs/screenshots/culture-desktop.svg" alt="Verbalyx Culture on desktop" width="100%">

</details>

#### Leagues and Duels

Weekly league standings and CPU or pass-and-play duels.

<p align="center"><img src="docs/screenshots/leagues-phone.svg" alt="Verbalyx Leagues and Duels on phone" width="360"></p>

<details><summary>Leagues and Duels on desktop</summary>

<img src="docs/screenshots/leagues-desktop.svg" alt="Verbalyx Leagues and Duels on desktop" width="100%">

</details>

#### Placement

Twelve adaptive questions to find your CEFR level.

<p align="center"><img src="docs/screenshots/placement-phone.svg" alt="Verbalyx Placement on phone" width="360"></p>

<details><summary>Placement on desktop</summary>

<img src="docs/screenshots/placement-desktop.svg" alt="Verbalyx Placement on desktop" width="100%">

</details>

#### Profile and Analytics

XP, streaks, accuracy, retention, and momentum charts.

<p align="center"><img src="docs/screenshots/profile-phone.svg" alt="Verbalyx Profile and Analytics on phone" width="360"></p>

<details><summary>Profile and Analytics on desktop</summary>

<img src="docs/screenshots/profile-desktop.svg" alt="Verbalyx Profile and Analytics on desktop" width="100%">

</details>

#### Achievements

Honours earned by consistency, not dark patterns.

<p align="center"><img src="docs/screenshots/achievements-phone.svg" alt="Verbalyx Achievements on phone" width="360"></p>

<details><summary>Achievements on desktop</summary>

<img src="docs/screenshots/achievements-desktop.svg" alt="Verbalyx Achievements on desktop" width="100%">

</details>

#### Mistake Notebook

Every miss kept with the correct form until conquered.

<p align="center"><img src="docs/screenshots/mistakes-phone.svg" alt="Verbalyx Mistake Notebook on phone" width="360"></p>

<details><summary>Mistake Notebook on desktop</summary>

<img src="docs/screenshots/mistakes-desktop.svg" alt="Verbalyx Mistake Notebook on desktop" width="100%">

</details>

#### Phrasebook

Phrases by situation, with audio and copy.

<p align="center"><img src="docs/screenshots/phrasebook-phone.svg" alt="Verbalyx Phrasebook on phone" width="360"></p>

<details><summary>Phrasebook on desktop</summary>

<img src="docs/screenshots/phrasebook-desktop.svg" alt="Verbalyx Phrasebook on desktop" width="100%">

</details>

#### Script Trainer

Character trainer and quiz for every writing system.

<p align="center"><img src="docs/screenshots/script-phone.svg" alt="Verbalyx Script Trainer on phone" width="360"></p>

<details><summary>Script Trainer on desktop</summary>

<img src="docs/screenshots/script-desktop.svg" alt="Verbalyx Script Trainer on desktop" width="100%">

</details>

#### Settings

Language, goal, speech, sound, soundtrack, and API status.

<p align="center"><img src="docs/screenshots/settings-phone.svg" alt="Verbalyx Settings on phone" width="360"></p>

<details><summary>Settings on desktop</summary>

<img src="docs/screenshots/settings-desktop.svg" alt="Verbalyx Settings on desktop" width="100%">

</details>

#### Account

Sign in, register, or the labelled demo account when an API is configured; honest local-only state when it is not. No fake success, ever.

<p align="center"><img src="docs/screenshots/account-phone.svg" alt="Verbalyx Account on phone" width="360"></p>

<details><summary>Account on desktop</summary>

<img src="docs/screenshots/account-desktop.svg" alt="Verbalyx Account on desktop" width="100%">

</details>

#### Pricing

Free, Pro, Lifetime and Family plans with regional pricing, trials, discounts and an honest quote. Checkout activates only through Stripe's signed webhook at deployment; nothing fakes success.

<p align="center"><img src="docs/screenshots/pricing-phone.svg" alt="Verbalyx Pricing on phone" width="360"></p>

<details><summary>Pricing on desktop</summary>

<img src="docs/screenshots/pricing-desktop.svg" alt="Verbalyx Pricing on desktop" width="100%">

</details>

#### Notifications and Icon Moods

Playful opt-in nudges with quiet hours and frequency caps, plus the full app-icon emotion spectrum.

<p align="center"><img src="docs/screenshots/notifications-phone.svg" alt="Verbalyx Notifications on phone" width="360"></p>

<details><summary>Notifications on desktop</summary>

<img src="docs/screenshots/notifications-desktop.svg" alt="Verbalyx Notifications on desktop" width="100%">

</details>

### 14. Home View

The home view answers three questions at a glance: what is due, what is next, and how the streak and daily goal stand. One primary action, no clutter.


### 15. Languages View

All eight languages with native names, scripts and CEFR coverage, so choosing a language is an informed decision rather than a flag parade.


### 16. Learn Path View

Units and lessons on a path with honest states: locked, available, in progress, completed, mastered. Prerequisites are visible, never mysterious.


### 17. Lesson View

One exercise at a time, a progress bar that tells the truth, immediate feedback with an explanation, and a checkpoint at the end.


### 18. Review View

The due queue, interleaved by skill, with the four recall grades: Again, Hard, Good, Easy. Each grade visibly schedules the next review.


### 19. Pronunciation View

Hear the target, record an attempt, see the transcript, score and band, and retry. A typing equivalent is always one tap away.


### 20. Duel and League Views

The duel scoreboard shows rounds, scores and the decaying speed bonus. The league view shows the weekly cohort of 30, promotion and relegation zones, and the learner's rank.


<p align="center"><a href="#verbalyx"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="72" height="72"></a></p>


---

## Part 3: Languages and Curriculum


### 21. Languages Table

| Language | Native name | Script | Direction | Speech locale | CEFR coverage in the v1 line |
| --- | --- | --- | --- | --- | --- |
| Spanish | Español | Latin | LTR | es-ES | A1–B2 |
| French | Français | Latin | LTR | fr-FR | A1–B2 |
| German | Deutsch | Latin | LTR | de-DE | A1–B1 |
| Italian | Italiano | Latin | LTR | it-IT | A1–B1 |
| Portuguese | Português | Latin | LTR | pt-BR | A1–B1 |
| Japanese | 日本語 | Kana + kanji | LTR | ja-JP | A1–A2 |
| Korean | 한국어 | Hangul | LTR | ko-KR | A1–A2 |
| Arabic | العربية | Arabic | RTL | ar-EG | A1–A2 |

Coverage describes authored curriculum scope for the v1 line. It is a statement about content, not a promise about individual outcomes.


### 22. Spanish

Español, es-ES speech, A1 to B2 in the v1 line: greetings through fluent interaction, with register (tú and usted) taught explicitly.


### 23. French

Français, fr-FR speech, A1 to B2: liaison and nasal vowels get dedicated listening and speaking drills from the first unit.


### 24. German

Deutsch, de-DE speech, A1 to B1: cases and word order introduced inside dialogues before they are named and drilled.


### 25. Italian

Italiano, it-IT speech, A1 to B1: pronunciation-friendly spelling makes early speaking wins frequent and motivating.


### 26. Portuguese

Português, pt-BR speech, A1 to B1: Brazilian Portuguese with European variants noted where they differ.


### 27. Japanese

日本語, ja-JP speech, A1 to A2: hiragana and katakana first, then kanji with furigana support that fades as reading firms up.


### 28. Korean

한국어, ko-KR speech, A1 to A2: hangul jamo composition first, then vocabulary built on a script learners can actually read.


### 29. Arabic

العربية, ar-EG speech, A1 to A2: letters and joining first, full right-to-left layout, optional vowel marks that fade with progress.


### 30. CEFR Bands Explained

A1 greetings and everyday phrases; A2 routine tasks; B1 travel, work and opinions; B2 fluent argument and nuance; C1 and C2 later curriculum. The scale is public, so level claims stay checkable. Full guide: [docs/curriculum-cefr.md](docs/curriculum-cefr.md).


### 31. Units, Lessons and Objectives

A course is units; a unit is a theme; a lesson teaches one stated objective through mixed exercises and ends with a checkpoint. Prerequisites are explicit in the shared contracts.


<p align="center"><a href="#verbalyx"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="72" height="72"></a></p>


---

## Part 4: The Learning Engine


### 32. Retrieval Practice First

Lessons ask before they tell. Recalling an answer strengthens memory more than re-reading it, so every exercise requires an attempt before the explanation appears.


### 33. Spaced Repetition Scheduling

SM-2 derived scheduling: ease starts at 2.5 and clamps between 1.3 and 2.8; intervals run 1 day, 6 days, then grow by ease, capped at 365 days. A lapse returns the card to same-day relearning.


### 34. The Four Recall Grades

Again, Hard, Good and Easy map to SM-2 quality values 1, 3, 4 and 5. Honest grading is taught as information, not failure: Again simply schedules sooner.


### 35. Worked Scheduling Example

A card graded Good, Good, Good, Easy moves through intervals of 1, 6, 15 and 39 days while ease rises to 2.60. The numbers come from the tested pure functions in `packages/shared`.


### 36. Queue Building and Daily Goals

Due cards first, oldest first, interleaved by skill, capped by the learner's daily goal. New cards slow automatically when the due backlog grows, so review never becomes unbounded debt.


### 37. Lapses, Leeches and Suspension

Repeatedly lapsed cards resurface with a fresh example sentence instead of harder drilling. Learners can suspend a card; suspended cards are never due.


### 38. Interleaving Skills

Vocabulary, grammar, listening and speaking mix within a session. Mixed practice feels harder and retains better than single-type drilling.


### 39. Feedback That Teaches

Every exercise carries an explanation and an example sentence. A correction is a learning event, not just a red mark.


### 40. Placement Without Pretence

A short adaptive check suggests a starting CEFR band. It is a starting suggestion, not a certification, and learners can move bands freely.


### 41. Learning Science Guide

Principles, evidence posture and honest measurement rules are recorded in [docs/learning-science.md](docs/learning-science.md).


<p align="center"><a href="#verbalyx"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="72" height="72"></a></p>


---

## Part 5: Exercises and Skills


### 42. Exercise Kinds

Twelve kinds in the shared contract: multiple choice, type answer, word bank, matching pairs, listen and type, listen and choose, speak phrase, fill blank, reorder sentence, translate sentence, dialogue choice and flashcard.


### 43. Multiple Choice and Matching

Recognition exercises build early confidence and introduce new vocabulary in context before production is demanded.


### 44. Type Answer and Word Bank

Production earns more XP than recognition. Word banks scaffold beginners; free typing is the graduation.


### 45. Listening Exercises

Listen and type, and listen and choose, train the ear at CEFR-appropriate speed, with penalty-free replay and transcripts after answering.


### 46. Speaking Exercises

Speak-phrase exercises run the pronunciation loop: hear, record, transcribe, score, band, retry. A non-speaking equivalent always exists.


### 47. Fill Blank and Reorder

Grammar patterns are practised inside real sentences: complete the missing piece, or rebuild the sentence in correct order.


### 48. Translate and Dialogue Choice

Translation both ways, and dialogue choices that teach register and natural replies rather than textbook stiffness.


### 49. Flashcards With an Attempt

Flashcards require recall before reveal and feed directly into the spaced-repetition deck with the four grades.


### 50. Accepted Answers and Accents

Every correct form is listed in the contract. Accent-only misses are flagged gently as teaching moments, with regional variants noted rather than marked wrong.


### 51. Skill Balance

Vocabulary, grammar, listening, speaking, reading and writing are tracked as skills, so a learner can see and strengthen a weak side.


<p align="center"><a href="#verbalyx"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="72" height="72"></a></p>


---

## Part 6: Pronunciation and Speech


### 52. The Pronunciation Loop

Hear the target at natural and slow speed, record, receive transcript, similarity score and band, see which words differed, retry or move on.


### 53. Score Bands

90–100 native-like, 75–89 clear, 50–74 developing, 0–49 needs-work. Bands are defined once in `pronunciationBand` in the shared package.


### 54. Honest Scoring

The score is a speech-recognition similarity signal, not a judgement of an accent. When transcription is unavailable the app says so and offers typing; it never fabricates a score.


### 55. Recording Privacy

Recordings are processed server-side, kept only with consent for the learner's own history, and deletable by the learner. Provider keys never reach the browser.


### 56. Speaking Is Never a Gate

Every speaking exercise has a typing or choosing equivalent. Learners who cannot or prefer not to speak still progress fully.


### 57. Pronunciation Duels

Both duelists attempt the same target phrase under the same scoring, resolved server-side, so the comparison is fair.


### 58. Speech Locales

Each language carries a BCP 47 speech locale (es-ES, fr-FR, de-DE, it-IT, pt-BR, ja-JP, ko-KR, ar-EG) used for synthesis and recognition.


### 59. Audio Assets

Vocabulary and dialogue audio carry stable asset ids, reviewed for speed by CEFR band: slow and clear at A1, natural by B2.


### 60. Accessibility of Speech

Transcripts for all audio, replay without penalty, and reduced-motion respect across the recorder interface.


### 61. Speech Guide

Full detail in [docs/pronunciation-speech.md](docs/pronunciation-speech.md).


<p align="center"><a href="#verbalyx"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="72" height="72"></a></p>


---

## Part 7: Gamification, Duels and Leagues


### 62. XP That Rewards Effort

Lessons, reviews, pronunciation and duels award XP computed server-side. Harder practice (typing over choosing, speaking over reading) awards more.


### 63. Streaks and Freezes

Consecutive active days, counted in the learner's timezone, with freezes earned through consistency. A reset streak loses nothing but the counter; knowledge stays.


### 64. Daily Goals

Five, ten, fifteen, twenty or thirty minutes. The review queue sizes itself to the goal so the habit stays keepable.


### 65. Achievements

Milestones such as first lesson, first duel, hundred reviews and seven-day streak, marked descriptively with XP rewards.


### 66. Duel Modes

Vocabulary sprint, listening clash, translation race and pronunciation duel, all over the same rounds for both players.


### 67. Duel Scoring Rules

Ten rounds, twenty seconds each, 100 base points for a correct answer plus a speed bonus up to 50 decaying linearly to zero. Invitations expire after 48 hours.


### 68. Draws Are Draws

Equal scores produce no winner and are reported as a draw. The shared `duelWinner` helper encodes exactly that.


### 69. League Tiers

Bronze, silver, gold, sapphire, emerald and champagne. Promotion and relegation helpers cap at champagne and floor at bronze.


### 70. Weekly League Settlement

Cohorts of 30 ranked by weekly XP; top 7 promoted, bottom 5 relegated, settled by an idempotent background job.


### 71. Fairness Rules

Cohorts group similar recent activity, and repeating mastered lessons yields reduced XP, so farming easy content cannot outrank real progress. Full rules: [docs/gamification-leagues.md](docs/gamification-leagues.md).


<p align="center"><a href="#verbalyx"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="72" height="72"></a></p>


---

## Part 8: Feature Matrix


### 72. Feature Matrix Table

| Capability | Foundation v1.0.0 | Web and API build | Later |
| --- | --- | --- | --- |
| Shared contracts (languages, SRS, duels, leagues, API) | Yes | Consumed | Versioned |
| Documentation and ADRs | Yes | Kept current | Kept current |
| Palette audit, measure, demo assets | Yes | CI-enforced | CI-enforced |
| Screenshot capture tooling | Yes | Real captures | Regression review |
| Lesson player and learn path | Contracts | Yes | Reading library |
| Review queue and SRS state | Rules | Yes | Offline sync |
| Pronunciation practice | Bands and contract | Yes | Word-level feedback |
| Duels and leagues | Scoring rules | Yes | Classroom mode |
| Curriculum A1–B2 by language | Coverage map | Authored units | C1 depth |
| Restricted package publishing | Workflow defined | Verified | Automated on release |


### 73. What Foundation Means

v1.0.0 is the publish-intended foundation: contracts, docs, tooling and assets that the web and API are built against. It claims no live learners, outcomes or store availability.


### 74. Honest States as a Feature

Loading, empty, error and sample states are designed and labelled. Success appears only after the server confirms it.


### 75. Mobile-First by Default

The liquid glass navigation docks within thumb reach on phones and floats on desktop. Lessons are fully usable one-handed.


### 76. Offline Direction

Offline review with conflict-safe sync is on the roadmap after the complete learning loop, not promised in the foundation.


### 77. Reading Library Direction

Graded stories per CEFR band are planned depth once core courses are strong.


### 78. Classroom Direction

A teacher mode is being explored under the same honesty and privacy rules as the learner product.


### 79. More Languages Direction

Additional languages follow depth in the eight launch languages, not the reverse.


### 80. Non-Goals

Pay-to-win mechanics, manipulative notifications and fluency-date promises are permanent non-goals.


### 81. Roadmap Guide

Sequenced direction without date promises: [docs/roadmap.md](docs/roadmap.md).


<p align="center"><a href="#verbalyx"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="72" height="72"></a></p>


---

## Part 9: Architecture and Data


### 82. System Overview

Web app for presentation, API as authority, PostgreSQL canonical, SignalR for realtime duels, object storage for audio. Diagram and rules in [docs/architecture.md](docs/architecture.md).


### 83. Backend Defines Truth

Scores, due dates, streaks, ranks and duel winners are computed server-side from stored events. The client animates decisions; it does not make them.


### 84. Workspace Monorepo

npm workspaces `apps/*` and `packages/*`: `apps/web`, `apps/api` and `packages/shared`, so contract changes land atomically.


### 85. Shared Contracts Package

`@czerny-systems/verbalyx-shared` holds language, curriculum, SRS, duel, league, learner and API contracts plus tested pure rules.


### 86. Versioned API

All routes under `/api/v1` with a consistent success/failure envelope and request ids. Breaking change means v2 alongside v1.


### 87. API Routes at a Glance

Health, languages, courses, lessons and attempts, review queue and results, pronunciation attempts, duels and answers, current league, profile and streak. Full table in [docs/api-reference.md](docs/api-reference.md).


### 88. Data Model

Learners, enrollments, curriculum, exercises, vocabulary, review cards and events, attempts, duels, league cohorts, streaks and achievements. Detail in [docs/data-model.md](docs/data-model.md).


### 89. Events and Projections

Review and attempt events are append-only; XP balances and card state are projections that can be rebuilt, never hand-edited.


### 90. Background Jobs

League settlement, streak evaluation, reminders, transcoding and speech scoring run as idempotent queued jobs.


### 91. Failure Behaviour

When the API is unreachable the app says so and preserves in-progress answers for resubmission. No unearned green states, ever.


<p align="center"><a href="#verbalyx"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="72" height="72"></a></p>


---

## Part 10: Design System


### 92. Palette

Deep emerald (#022C22 to #10B981) with champagne (#F7E7CE to #A9822F), ink text on paper. Semantic danger, warning and info colours carry status meaning only.


### 93. Palette Enforcement

`python3 scripts/color-audit.py` scans the repository and fails on any colour outside the approved palette.


### 94. Typography

Serif display for headlines and target-language words; clean sans for interface. Font stacks cover Latin Extended, kana, kanji, hangul and Arabic.


### 95. Neumorphic Cards

Soft paired shadows, rounded corners and champagne hairlines on paper. State is never carried by shadow alone; labels, icons and borders change too.


### 96. Liquid Glass Navigation

Translucent emerald glass, backdrop blur and a champagne edge, floating above content and never covering a lesson's primary action.


### 97. Motion With Restraint

Short, gentle entrances; a subtly bouncing back-to-top arrow; everything respects `prefers-reduced-motion`.


### 98. Components

Lesson card, exercise option, word-bank chip, review grade buttons, streak indicator, league row, duel scoreboard, pronunciation recorder, progress ring and CEFR badge.


### 99. Dark Surfaces

Emerald-950 and emerald-900 surfaces carry champagne text, as in the hero asset, with contrast checked rather than assumed.


### 100. Iconography

Simple line icons in emerald and champagne, always paired with text labels for primary actions.


### 101. Design Guide

Tokens and rules in [docs/design-system.md](docs/design-system.md).


<p align="center"><a href="#verbalyx"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="72" height="72"></a></p>


---

## Part 11: Getting Started for Developers


### 102. Prerequisites

Node 20 or newer, npm 10 or newer, Python 3 for repository scripts, and Docker for the local PostgreSQL stack.


### 103. Install

```bash
npm install
```

Workspaces install `apps/web`, `apps/api` and `packages/shared` together.


### 104. Build the Shared Contracts

```bash
npm run build:shared
```

Compiles `@czerny-systems/verbalyx-shared` to `packages/shared/dist` with type declarations.


### 105. Run the Smoke Test

```bash
npm test
```

Builds the shared package and asserts the language catalogue, SRS rules, duel scoring, league movement, pronunciation bands and route constants.


### 106. Environment Template

Copy `.env.example` to `.env` and fill local values. Real secrets live in environment or secret manager only and never enter the repository.


### 107. Local Stack With Docker Compose

```bash
docker compose up postgres redis
```

PostgreSQL 16 with a healthcheck, matching `docker-compose.yml`. There is deliberately no Redis or JWT service: sessions are opaque tokens and realtime duels run over SignalR. The full compose file also defines web and API services.


### 108. Run the Web App

```bash
npm run dev
```

Starts the learner-facing web app for local development.


### 109. Run the API

```bash
npm run dev:api
```

Starts the versioned API in a second terminal.


### 110. Capture Screenshots

```bash
npm run screenshots
```

Playwright with headless Chromium captures desktop and phone views through `?view=` routes into `docs/screenshots/`.


### 111. Build Demo Assets

```bash
npm run demo-assets
```

Regenerates the animated hero SVG, demo SVG, back-to-top SVG and, when ffmpeg is available, the demo MP4.


<p align="center"><a href="#verbalyx"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="72" height="72"></a></p>


---

## Part 12: Repository Guide


### 112. Folder Tree

```text
verbalyx/
├── README.md                  This file
├── LICENSE                    Proprietary, All Rights Reserved
├── CHANGELOG.md
├── RELEASE-v1.0.0.md
├── package.json               npm workspaces root
├── docker-compose.yml         web, api, postgres, redis
├── .env.example               Template only, no secrets
├── .github/workflows/
│   ├── ci.yml
│   ├── release.yml
│   └── publish-packages.yml
├── apps/
│   ├── web/                   Learner-facing web app
│   │   ├── package.json
│   │   ├── index.html
│   │   └── src/
│   │       ├── main.tsx
│   │       ├── App.tsx
│   │       ├── views/         home, languages, learn, lesson, review,
│   │       │                  pronunciation, duel, league, profile
│   │       ├── components/    neumorphic cards, liquid glass nav
│   │       ├── styles/        emerald and champagne design tokens
│   │       └── lib/           API client using shared contracts
│   └── api/                   Versioned API, authority for all state
│       ├── package.json
│       └── src/
│           ├── index.ts
│           ├── routes/        /api/v1 route handlers
│           ├── services/      grading, SRS, duels, leagues, speech
│           ├── db/            schema, migrations, repositories
│           └── jobs/          league settlement, streaks, reminders
├── packages/
│   └── shared/                @czerny-systems/verbalyx-shared
│       ├── package.json
│       ├── tsconfig.json
│       ├── README.md
│       ├── LICENSE
│       ├── src/
│       │   ├── index.ts
│       │   ├── languages.ts   eight languages, CEFR
│       │   ├── curriculum.ts  units, lessons, exercises
│       │   ├── srs.ts         spaced-repetition rules
│       │   ├── duels.ts       duels, leagues, streaks
│       │   ├── learner.ts     profile, pronunciation bands
│       │   └── api.ts         envelope and route constants
│       └── test/
│           └── smoke.mjs
├── docs/
│   ├── architecture.md
│   ├── learning-science.md
│   ├── srs-algorithm.md
│   ├── curriculum-cefr.md
│   ├── content-authoring.md
│   ├── pronunciation-speech.md
│   ├── gamification-leagues.md
│   ├── api-reference.md
│   ├── data-model.md
│   ├── design-system.md
│   ├── security.md
│   ├── testing.md
│   ├── deployment.md
│   ├── publishing-checklist.md
│   ├── accessibility.md
│   ├── i18n-scripts.md
│   ├── roadmap.md
│   ├── contributing.md
│   ├── glossary.md
│   ├── player-guide.md
│   ├── runbook.md
│   ├── adr/                   architecture decision records
│   ├── assets/                hero.svg, back-to-top.svg
│   ├── demo/                  demo.svg, demo.mp4
│   └── screenshots/           desktop and phone captures
└── scripts/
    ├── color-audit.py
    ├── measure.py
    ├── capture-screenshots.mjs
    └── build-demo-assets.py
```


### 113. Root Files

README, LICENSE, CHANGELOG, release notes, workspace `package.json`, Docker Compose and the environment template. Each earns its place at the root.


### 114. Apps Directory

`apps/web` and `apps/api` are the two deployable applications. Presentation in the web app; authority in the API.


### 115. Packages Directory

`packages/shared` is the contracts package both apps compile against, published restricted for Czerny Systems use.


### 116. Docs Directory

Guides for architecture, learning science, curriculum, design, security, testing, deployment and more, plus ADRs, assets, demo and screenshots.


### 117. Scripts Directory

Palette audit, repository measure, screenshot capture and demo asset generation. Small, single-purpose, documented at the top of each file.


### 118. Workflows Directory

CI, manual release and restricted package publishing definitions under `.github/workflows/`.


### 119. Measure the Repository

`python3 scripts/measure.py` counts files and lines by area, README contents entries, guides, ADRs and screenshots present. Numbers come from the working tree, never from marketing.


### 120. Generated Assets

Hero, demo and back-to-top assets are generated by script and committed, so the README renders everywhere without a build step.


### 121. What Is Not in This Repository

No secrets, no learner data, no recordings and no provider keys. Environment values live outside the repo by design.


<p align="center"><a href="#verbalyx"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="72" height="72"></a></p>


---

## Part 13: Quality, Security and Accessibility


### 122. Testing Layers

Unit, integration, functional, load, security and regression suites plus a manual QA click-through before release. See [docs/testing.md](docs/testing.md).


### 123. Shared Contracts Smoke Test

The compiled package is asserted directly: eight languages, Arabic right-to-left, SRS intervals and caps, duel speed bonus, league floors and ceilings, bands and routes.


### 124. CI Workflow

`.github/workflows/ci.yml` builds and smoke-tests shared contracts, runs the palette audit and measure, and builds the web app when present.


### 125. Security Principles

Zero trust, backend-defined truth, secrets in environment only, least privilege. Full model in [docs/security.md](docs/security.md).


### 126. Authentication and Authorization

Short-lived tokens, per-resource authorization, duel participant checks, and league views exposing display names and XP only.


### 127. Rate Limiting and Abuse

Limits on auth, attempts, pronunciation and duel creation. Invitations can be declined and blocked; there is no open messaging surface.


### 128. Accessibility Target

WCAG 2.2 AA: semantic HTML, keyboard operation with visible focus, colour never alone, reduced-motion respect, transcripts for audio.


### 129. Script Accessibility

Zoom to 200 percent, line height for diacritics and Arabic joining, transliteration toggles announced with correct language attributes.


### 130. Internationalization

Four writing systems, RTL mirroring for Arabic, IME-friendly typing with on-screen character palettes, and externalised interface strings. See [docs/i18n-scripts.md](docs/i18n-scripts.md).


### 131. Answer Normalisation

Server-side handling of case, whitespace, punctuation, width and composition forms, with accent differences taught rather than silently failed.


<p align="center"><a href="#verbalyx"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="72" height="72"></a></p>


---

## Part 14: Releases, Packages and Publishing


### 132. Versioning

Semantic Versioning. The foundation release is v1.0.0; contract-breaking changes bump the major version and the API version together.


### 133. Changelog

[CHANGELOG.md](CHANGELOG.md) records added, changed and planned work per release, including honest status notes.


### 134. Release Notes v1.0.0

[RELEASE-v1.0.0.md](RELEASE-v1.0.0.md) describes the foundation release: contracts, documentation, tooling, assets and honest status.


### 135. Release Workflow

`.github/workflows/release.yml` is manual only: a human cuts a release, assets are built, and a draft GitHub release is created for review.


### 136. Packages Table

| Package | Version | Access | License |
| --- | --- | --- | --- |
| `@czerny-systems/verbalyx-shared` | 1.0.0 | Restricted, GitHub Packages | Proprietary, UNLICENSED |


### 137. Restricted Publishing

`.github/workflows/publish-packages.yml` publishes the shared package to GitHub Packages with restricted access, manually dispatched. It is never published to the public npm registry.


### 138. Publishing Checklist

[docs/publishing-checklist.md](docs/publishing-checklist.md) is the honest gate: real screenshots, working learning loop, reviewed curriculum, claims discipline and legal review before any public claim.


### 139. Claims Discipline

No learner counts, outcomes, ratings or endorsements unless measured and citable. Sample screens stay labelled. Store availability is claimed only when a listing is live.


### 140. Deployment Shape

Static web assets, stateless API containers, managed PostgreSQL, object storage for audio, secrets from a secret manager. See [docs/deployment.md](docs/deployment.md).


### 141. Runbook

Health checks, common incidents, backup restore drills and incident communication rules in [docs/runbook.md](docs/runbook.md).


<p align="center"><a href="#verbalyx"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="72" height="72"></a></p>


---

## Part 15: Contributing and Decisions


### 142. Proprietary Contribution Model

Verbalyx is proprietary Czerny Systems software. Authorised team members and contractors contribute under written agreement; see [docs/contributing.md](docs/contributing.md).


### 143. Code Standards

No hardcoded curriculum or scores in presentation code, backend-defined truth, secrets in environment only, file purpose blocks, descriptive naming and named constants over magic numbers.


### 144. Content Authoring Standards

One objective per lesson, every exercise explained, qualified review for correctness and register, automated schema and duplicate checks. See [docs/content-authoring.md](docs/content-authoring.md).


### 145. Documentation Standards

Behaviour changes update the matching guide and changelog in the same pull request. Unbuilt behaviour is described as unbuilt.


### 146. Architecture Decision Records

Twelve ADRs record the monorepo, shared contracts, backend truth, SM-2 scheduling, CEFR curriculum, eight languages, PostgreSQL, versioned API, proprietary licensing, design system, server-side speech and honest states. Index: [docs/adr/README.md](docs/adr/README.md).


### 147. Glossary

CEFR, card, cohort, duel, ease factor, interval, lapse, leech, placement, band, queue, SRS, streak, unit and XP, defined once in [docs/glossary.md](docs/glossary.md).


### 148. Learner Guide

Getting started, a day in Verbalyx, honest grading, streaks and progress, in plain language: [docs/player-guide.md](docs/player-guide.md).


### 149. Support and Contact

Czerny Systems: https://www.czernysystems.com. Content errors and bugs are reported with the exercise or screen involved so they can be reproduced.


### 150. Acknowledgements

The CEFR framework for a public proficiency scale, and the spaced-repetition research tradition behind SM-2 scheduling.


### 151. License

Copyright (c) 2026 Czerny Systems. All rights reserved.

Verbalyx, including its source code, curriculum, lesson content, vocabulary and phrase banks, audio and pronunciation material, artwork, branding and documentation, is the exclusive property of Czerny Systems. No permission is granted to use, copy, reproduce, modify, merge, publish, distribute, sublicense, sell, rent, lease, lend, reverse engineer, or create derivative works from the software, in whole or in part, by any means, without prior express written permission.

Viewing this repository is permitted for evaluation purposes only and grants no licence or right to use the software. Commercial use, redistribution, hosting, or incorporation into another product requires a written licence from Czerny Systems: https://www.czernysystems.com

See [LICENSE](LICENSE) for the full text. Packages are marked UNLICENSED and published with restricted access.


<p align="center"><a href="#verbalyx"><img src="docs/assets/back-to-top.svg" alt="Back to top" width="72" height="72"></a></p>


---

<p align="center">Verbalyx by <a href="https://www.czernysystems.com">Czerny Systems</a> · Proprietary, All Rights Reserved</p>
