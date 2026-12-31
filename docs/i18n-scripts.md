# Internationalization and Scripts
Verbalyx teaches eight languages across four writing systems, including
right-to-left Arabic. This guide covers rendering, input and interface
localization.

## Writing systems

| Script | Languages | Considerations |
| --- | --- | --- |
| Latin | Spanish, French, German, Italian, Portuguese | Diacritics, ß, ñ, ç; accent-aware answer checking |
| Kana + kanji | Japanese | Furigana support, no spaces, IME input |
| Hangul | Korean | Jamo composition, IME input |
| Arabic | Arabic | RTL layout, letter joining, optional vowel marks |

## Directionality

Arabic content renders right to left with correct bidi isolation inside
left-to-right interface chrome. The `direction` field in the language
contract drives layout; interface mirroring is tested, not assumed.

## Input methods

Typing exercises accept native keyboards and IMEs, and offer an
on-screen character palette for accents, kana, hangul jamo and Arabic
letters so a learner is never blocked by their keyboard.

## Answer normalisation

Server-side normalisation handles case, whitespace and punctuation.
Accent-only differences are flagged as teaching moments. Japanese and
Korean answers normalise width and composition forms.

## Interface localization

Interface strings are externalised from day one. The learner's native
language and target language are independent settings; explanations
render in the native language while exercises render in the target.

## Fonts

Font stacks cover Latin Extended, kana, kanji, hangul and Arabic with
system fallbacks, so target text never renders as boxes.

---

Verbalyx by [Czerny Systems](https://www.czernysystems.com). Proprietary software; all rights reserved. See `../LICENSE`.
