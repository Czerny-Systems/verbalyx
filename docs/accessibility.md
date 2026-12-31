# Accessibility
Language learning must be usable by every learner. Verbalyx targets
WCAG 2.2 AA and treats accessibility as a feature with tests, not a
final polish pass.

## Standards

- Semantic HTML first; ARIA only where semantics run out.
- Full keyboard operation with visible champagne focus rings.
- Colour is never the only signal: correct and incorrect also carry
  icons and text.
- Contrast checked against the emerald and champagne palette; champagne
  text on light surfaces uses champagne-600, not the decorative tones.

## Motion and media

`prefers-reduced-motion` disables entrance motion and the back-to-top
bounce. Audio exercises always have transcripts; listening exercises can
be replayed without penalty.

## Speaking alternatives

Every pronunciation exercise offers a typing or choosing equivalent.
Speech is an opportunity, never a gate.

## Script and reading

Target-language text supports zoom to 200 percent without loss, generous
line height for diacritics and Arabic joining, and transliteration
toggles that screen readers announce correctly with language attributes.

## Testing

Automated axe checks in E2E, keyboard-only lesson completion in manual
QA, and screen-reader passes on the lesson player and review queue
before release.

---

Verbalyx by [Czerny Systems](https://www.czernysystems.com). Proprietary software; all rights reserved. See `../LICENSE`.
