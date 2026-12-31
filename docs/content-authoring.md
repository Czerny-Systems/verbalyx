# Content Authoring
Curriculum is data, authored against the shared contracts. This guide is
the checklist an author follows so every lesson is consistent, correct
and kind to learners.

## Authoring principles

- One objective per lesson, stated in learner language.
- Every exercise explains its answer.
- Example sentences use vocabulary already taught, plus the new item.
- Register is labelled where it matters (formal versus informal address).
- Regional variants are noted, never marked wrong without explanation.

## Exercise mix

A lesson mixes recognition (multiple choice, matching), production
(type answer, word bank, translate), listening (listen and type/choose)
and speaking (speak phrase). No lesson is a single exercise kind repeated.

## Accepted answers

`acceptedAnswers` lists every correct form, including accent-optional
variants where the language allows them. Answer checking normalises case
and surrounding whitespace server-side; accents are taught, so an
accent-only miss is flagged gently rather than failed silently.

## Audio

Each vocabulary item and dialogue line has a recorded or synthesised
audio asset with a stable id. Audio is reviewed for speed: A1 material is
slow and clear, and speed rises with CEFR band.

## Review workflow

1. Draft against the contracts in `packages/shared`.
2. Native-speaker or qualified reviewer check for correctness and register.
3. Automated checks: schema, duplicate ids, missing explanations,
   prerequisite cycles, palette and link rules for any imagery.
4. Staging preview in the real lesson player before publish.

## Corrections

Learner reports on an exercise create a content ticket with the exercise
id. A corrected item keeps its id so learner progress and review cards
stay attached.

## Rights

Curriculum, vocabulary banks and audio are proprietary Czerny Systems
content. Contributors work under written agreement; see
`contributing.md`.

---

Verbalyx by [Czerny Systems](https://www.czernysystems.com). Proprietary software; all rights reserved. See `../LICENSE`.
