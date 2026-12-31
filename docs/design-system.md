# Design System
Deep emerald and champagne: a calm, premium surface for daily practice.
Neumorphic cards give lessons a soft, tactile feel; a liquid glass
navigation bar floats above content on mobile and desktop.

## Palette

| Token | Hex | Use |
| --- | --- | --- |
| emerald-950 | #022C22 | Deepest background, hero gradient start |
| emerald-900 | #064E3B | Primary surface, headers |
| emerald-800 | #065F46 | Raised emerald surface |
| emerald-700 | #047857 | Primary actions, links |
| emerald-600 | #059669 | Hover and active states |
| emerald-500 | #10B981 | Progress, success accents |
| emerald-100 | #D1FAE5 | Soft fills, selected states |
| emerald-50 | #ECFDF5 | Page tint |
| champagne-50 | #FFFCF4 | Warm card tint |
| champagne-100 | #F7E7CE | Champagne fill, hero text on emerald |
| champagne-200 | #EED9A4 | Borders on warm surfaces |
| champagne-300 | #E6C87A | Champagne gradient mid |
| champagne-400 | #D9B36A | Accents, rings, highlights |
| champagne-600 | #A9822F | Champagne text on light surfaces |
| ink | #0B1F1A | Primary text |
| paper | #FDF8EC | Page background |
| white | #FFFFFF | Card background |
| mist | #E8F0EC | Neumorphic shadow light side |
| slate-text | #3D554C | Secondary text |

`scripts/color-audit.py` enforces this palette across the repository.
Semantic colors carry status meaning only; they are never brand
decoration.

## Typography

Serif display for headlines and target-language words (the language
deserves ceremony), clean sans for interface text. Target script text
renders in fonts with full coverage for kana, kanji, hangul and Arabic,
with generous line height for diacritics.

## Neumorphism, used with restraint

Cards sit on the paper background with paired soft shadows (mist light
side, emerald-tinted dark side), rounded corners and champagne hairline
borders. Neumorphism never carries meaning alone: selected, correct and
incorrect states also change label, icon and border weight.

## Liquid glass navigation

The navigation bar floats with a translucent emerald-tinted glass
surface, backdrop blur, champagne hairline edge and soft shadow. On
phones it docks to the bottom within thumb reach; on desktop it floats
at the top. Content scrolls beneath it; the bar never covers the primary
action of a lesson.

## Motion

Entrance motion is gentle and short. The back-to-top arrow bounces
subtly. All motion respects `prefers-reduced-motion`, and no animation
gates progress.

## Components

Lesson card, exercise option, word-bank chip, review grade button
(Again/Hard/Good/Easy), streak flame, league row, duel scoreboard,
pronunciation recorder, progress ring and CEFR badge. Each component
documents its states, including loading, empty and error.

---

Verbalyx by [Czerny Systems](https://www.czernysystems.com). Proprietary software; all rights reserved. See `../LICENSE`.
