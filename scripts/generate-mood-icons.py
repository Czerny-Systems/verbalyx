#!/usr/bin/env python3
"""Purpose: Generate the Verbalyx mood icon set (emerald/champagne letter V faces).

Reproducible artwork for the icon emotion spectrum in
apps/web/src/engine/iconMood.ts: one SVG per mood in
apps/web/public/icons/mood-{mood}.svg. Mascot-free and tasteful: a deep
emerald rounded square, a champagne ring, a bold champagne V, and a small
face (eyes, brows, mouth) inside the V whose expression carries the mood.

Usage:
    python3 scripts/generate-mood-icons.py           # write the SVGs
    python3 scripts/generate-mood-icons.py --check   # fail if any SVG is stale

No third-party dependencies; output is deterministic byte-for-byte.
"""

# ===== Imports =====
import sys
from pathlib import Path

# ===== Constants =====
REPO_ROOT = Path(__file__).resolve().parent.parent
ICON_DIR = REPO_ROOT / "apps" / "web" / "public" / "icons"
MOODS = ["celebrating", "proud", "happy", "content", "worried", "sad", "angry", "sleeping"]

# Design-system tokens (docs/design-system.md): deep emerald + champagne.
EMERALD_LIGHT = "#114737"
EMERALD_MID = "#0a3328"
EMERALD_DEEP = "#041a14"
CHAMPAGNE_LIGHT = "#f6e2ae"
CHAMPAGNE_MID = "#e6c887"
CHAMPAGNE_DEEP = "#b8934f"
FACE_INK = "#f6e2ae"  # champagne face ink: pops against the emerald inside the V
BLUSH = "#e6c887"

# Face geometry on the 512 canvas: eyes sit inside the upper V, mouth below.
EYE_LEFT_X, EYE_RIGHT_X, EYE_Y = 206, 306, 198
BROW_Y = 160
MOUTH_Y = 250

# ===== Core Logic =====


def eyes(kind):
    """Eye shapes per mood: dots, happy arcs, closed arcs, or raised brows' partners."""
    if kind == "arc":  # ^ ^ joyful closed eyes
        return (
            f'<path d="M {EYE_LEFT_X - 18} {EYE_Y + 4} Q {EYE_LEFT_X} {EYE_Y - 20} {EYE_LEFT_X + 18} {EYE_Y + 4}" '
            f'fill="none" stroke="{FACE_INK}" stroke-width="11" stroke-linecap="round"/>'
            f'<path d="M {EYE_RIGHT_X - 18} {EYE_Y + 4} Q {EYE_RIGHT_X} {EYE_Y - 20} {EYE_RIGHT_X + 18} {EYE_Y + 4}" '
            f'fill="none" stroke="{FACE_INK}" stroke-width="11" stroke-linecap="round"/>'
        )
    if kind == "closed":  # gentle downward arcs, sleeping/content
        return (
            f'<path d="M {EYE_LEFT_X - 18} {EYE_Y - 4} Q {EYE_LEFT_X} {EYE_Y + 14} {EYE_LEFT_X + 18} {EYE_Y - 4}" '
            f'fill="none" stroke="{FACE_INK}" stroke-width="11" stroke-linecap="round"/>'
            f'<path d="M {EYE_RIGHT_X - 18} {EYE_Y - 4} Q {EYE_RIGHT_X} {EYE_Y + 14} {EYE_RIGHT_X + 18} {EYE_Y - 4}" '
            f'fill="none" stroke="{FACE_INK}" stroke-width="11" stroke-linecap="round"/>'
        )
    # Open dot eyes with a tiny champagne highlight.
    return (
        f'<circle cx="{EYE_LEFT_X}" cy="{EYE_Y}" r="15" fill="{FACE_INK}"/>'
        f'<circle cx="{EYE_RIGHT_X}" cy="{EYE_Y}" r="15" fill="{FACE_INK}"/>'
        f'<circle cx="{EYE_LEFT_X + 4}" cy="{EYE_Y - 4}" r="4" fill="{EMERALD_DEEP}"/>'
        f'<circle cx="{EYE_RIGHT_X + 4}" cy="{EYE_Y - 4}" r="4" fill="{EMERALD_DEEP}"/>'
    )


def brows(kind):
    """Brow shapes: raised, relaxed, worried (inner ends up), stern (inner ends down)."""
    left, right = EYE_LEFT_X, EYE_RIGHT_X
    shapes = {
        # Both brows lifted high: celebration / surprise.
        "raised": (
            f'<path d="M {left - 22} {BROW_Y} Q {left} {BROW_Y - 16} {left + 22} {BROW_Y - 4}"',
            f'<path d="M {right - 22} {BROW_Y - 4} Q {right} {BROW_Y - 16} {right + 22} {BROW_Y}"',
        ),
        # One brow up, one level: proud, quietly pleased with itself.
        "proud": (
            f'<path d="M {left - 22} {BROW_Y - 6} Q {left} {BROW_Y - 20} {left + 22} {BROW_Y - 10}"',
            f'<path d="M {right - 22} {BROW_Y + 2} Q {right} {BROW_Y - 6} {right + 22} {BROW_Y + 2}"',
        ),
        # Soft level brows: happy / content.
        "relaxed": (
            f'<path d="M {left - 22} {BROW_Y + 2} Q {left} {BROW_Y - 10} {left + 22} {BROW_Y + 2}"',
            f'<path d="M {right - 22} {BROW_Y + 2} Q {right} {BROW_Y - 10} {right + 22} {BROW_Y + 2}"',
        ),
        # Inner ends raised: worried / sad.
        "worried": (
            f'<path d="M {left - 22} {BROW_Y + 8} Q {left} {BROW_Y - 6} {left + 22} {BROW_Y - 14}"',
            f'<path d="M {right - 22} {BROW_Y - 14} Q {right} {BROW_Y - 6} {right + 22} {BROW_Y + 8}"',
        ),
        # Inner ends lowered: the playfully angry slacking face.
        "stern": (
            f'<path d="M {left - 24} {BROW_Y - 14} L {left + 22} {BROW_Y + 10}"',
            f'<path d="M {right + 24} {BROW_Y - 14} L {right - 22} {BROW_Y + 10}"',
        ),
        "none": ("", ""),
    }
    first, second = shapes[kind]
    if not first:
        return ""
    style = f' fill="none" stroke="{FACE_INK}" stroke-width="11" stroke-linecap="round"/>'
    return first + style + second + style


def mouth(kind):
    """Mouth shapes centred under the eyes."""
    cx = 256
    if kind == "open-smile":  # celebrating: open grin
        return (
            f'<path d="M {cx - 34} {MOUTH_Y - 8} Q {cx} {MOUTH_Y + 44} {cx + 34} {MOUTH_Y - 8} '
            f'Q {cx} {MOUTH_Y + 10} {cx - 34} {MOUTH_Y - 8} Z" fill="{FACE_INK}"/>'
        )
    if kind == "smirk":  # proud: asymmetric satisfied smile
        return (
            f'<path d="M {cx - 28} {MOUTH_Y} Q {cx + 6} {MOUTH_Y + 22} {cx + 36} {MOUTH_Y - 10}" '
            f'fill="none" stroke="{FACE_INK}" stroke-width="11" stroke-linecap="round"/>'
        )
    if kind == "smile":
        return (
            f'<path d="M {cx - 32} {MOUTH_Y - 6} Q {cx} {MOUTH_Y + 28} {cx + 32} {MOUTH_Y - 6}" '
            f'fill="none" stroke="{FACE_INK}" stroke-width="11" stroke-linecap="round"/>'
        )
    if kind == "gentle":
        return (
            f'<path d="M {cx - 24} {MOUTH_Y} Q {cx} {MOUTH_Y + 16} {cx + 24} {MOUTH_Y}" '
            f'fill="none" stroke="{FACE_INK}" stroke-width="10" stroke-linecap="round"/>'
        )
    if kind == "wavy":  # worried: small wobble
        return (
            f'<path d="M {cx - 28} {MOUTH_Y + 6} Q {cx - 14} {MOUTH_Y - 6} {cx} {MOUTH_Y + 6} '
            f'Q {cx + 14} {MOUTH_Y + 18} {cx + 28} {MOUTH_Y + 6}" '
            f'fill="none" stroke="{FACE_INK}" stroke-width="10" stroke-linecap="round"/>'
        )
    if kind == "frown":
        return (
            f'<path d="M {cx - 30} {MOUTH_Y + 22} Q {cx} {MOUTH_Y - 12} {cx + 30} {MOUTH_Y + 22}" '
            f'fill="none" stroke="{FACE_INK}" stroke-width="11" stroke-linecap="round"/>'
        )
    if kind == "flat":  # angry: firm straight line under the frown brows
        return (
            f'<path d="M {cx - 28} {MOUTH_Y + 14} Q {cx} {MOUTH_Y + 2} {cx + 28} {MOUTH_Y + 14}" '
            f'fill="none" stroke="{FACE_INK}" stroke-width="11" stroke-linecap="round"/>'
        )
    if kind == "o":  # sleeping: tiny round breath
        return f'<circle cx="{cx}" cy="{MOUTH_Y + 6}" r="11" fill="none" stroke="{FACE_INK}" stroke-width="9"/>'
    raise ValueError(f"unknown mouth kind {kind}")


def sparkle(x, y, size):
    """Four-point champagne sparkle for celebratory moods."""
    return (
        f'<path d="M {x} {y - size} Q {x + size * 0.18:.1f} {y - size * 0.18:.1f} {x + size} {y} '
        f'Q {x + size * 0.18:.1f} {y + size * 0.18:.1f} {x} {y + size} '
        f'Q {x - size * 0.18:.1f} {y + size * 0.18:.1f} {x - size} {y} '
        f'Q {x - size * 0.18:.1f} {y - size * 0.18:.1f} {x} {y - size} Z" fill="{CHAMPAGNE_LIGHT}"/>'
    )


def extras(mood):
    """Small mood props, kept tasteful: sparkles, a tear, steam, Zzz."""
    if mood == "celebrating":
        return sparkle(112, 118, 26) + sparkle(402, 104, 20) + sparkle(418, 196, 14) + sparkle(96, 214, 14)
    if mood == "proud":
        return sparkle(404, 112, 18)
    if mood == "worried":
        # One small sweat drop by the temple.
        return (
            f'<path d="M 372 150 Q 390 182 372 196 Q 354 182 372 150 Z" '
            f'fill="{CHAMPAGNE_LIGHT}" fill-opacity="0.9"/>'
        )
    if mood == "sad":
        # One small tear under the left eye.
        return (
            f'<path d="M {EYE_LEFT_X - 26} {EYE_Y + 26} Q {EYE_LEFT_X - 12} {EYE_Y + 50} '
            f'{EYE_LEFT_X - 26} {EYE_Y + 60} Q {EYE_LEFT_X - 40} {EYE_Y + 50} {EYE_LEFT_X - 26} {EYE_Y + 26} Z" '
            f'fill="{CHAMPAGNE_LIGHT}" fill-opacity="0.9"/>'
        )
    if mood == "angry":
        # Two polite steam curls: stern, not scary.
        return (
            f'<path d="M 128 150 Q 112 124 130 104 Q 146 86 132 64" fill="none" '
            f'stroke="{CHAMPAGNE_MID}" stroke-width="10" stroke-linecap="round"/>'
            f'<path d="M 384 150 Q 400 124 382 104 Q 366 86 380 64" fill="none" '
            f'stroke="{CHAMPAGNE_MID}" stroke-width="10" stroke-linecap="round"/>'
        )
    if mood == "sleeping":
        return (
            f'<text x="372" y="142" font-family="Georgia, \'Times New Roman\', serif" '
            f'font-size="64" font-weight="700" fill="{CHAMPAGNE_MID}">Z</text>'
            f'<text x="410" y="100" font-family="Georgia, \'Times New Roman\', serif" '
            f'font-size="44" font-weight="700" fill="{CHAMPAGNE_LIGHT}">z</text>'
            f'<text x="438" y="68" font-family="Georgia, \'Times New Roman\', serif" '
            f'font-size="30" font-weight="700" fill="{CHAMPAGNE_LIGHT}" fill-opacity="0.75">z</text>'
        )
    return ""


# Mood -> (eyes, brows, mouth). The whole spectrum at a glance.
FACES = {
    "celebrating": ("arc", "raised", "open-smile"),
    "proud": ("dot", "proud", "smirk"),
    "happy": ("dot", "relaxed", "smile"),
    "content": ("closed", "relaxed", "gentle"),
    "worried": ("dot", "worried", "wavy"),
    "sad": ("dot", "worried", "frown"),
    "angry": ("dot", "stern", "flat"),
    "sleeping": ("closed", "none", "o"),
}


def cheeks(mood):
    """Soft champagne blush for the warm moods only."""
    if mood not in ("celebrating", "happy", "proud"):
        return ""
    return (
        f'<ellipse cx="166" cy="234" rx="22" ry="12" fill="{BLUSH}" fill-opacity="0.35"/>'
        f'<ellipse cx="346" cy="234" rx="22" ry="12" fill="{BLUSH}" fill-opacity="0.35"/>'
    )


def render_svg(mood):
    """One complete mood icon: emerald rounded square, champagne ring and V, face inside."""
    eye_kind, brow_kind, mouth_kind = FACES[mood]
    label = f"Verbalyx icon, {mood} mood"
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" aria-label="{label}">
  <title>{label}</title>
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="{EMERALD_LIGHT}"/>
      <stop offset="0.55" stop-color="{EMERALD_MID}"/>
      <stop offset="1" stop-color="{EMERALD_DEEP}"/>
    </linearGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="{CHAMPAGNE_LIGHT}"/>
      <stop offset="0.55" stop-color="{CHAMPAGNE_MID}"/>
      <stop offset="1" stop-color="{CHAMPAGNE_DEEP}"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="112" fill="url(#bg)"/>
  <rect x="14" y="14" width="484" height="484" rx="100" fill="none" stroke="{CHAMPAGNE_MID}" stroke-opacity="0.38" stroke-width="4"/>
  <circle cx="256" cy="256" r="172" fill="none" stroke="url(#gold)" stroke-width="8" stroke-opacity="0.55"/>
  {extras(mood)}
  <path d="M 138 118 L 256 398 L 374 118" fill="none" stroke="url(#gold)" stroke-width="50" stroke-linecap="round" stroke-linejoin="round"/>
  {cheeks(mood)}
  {brows(brow_kind)}
  {eyes(eye_kind)}
  {mouth(mouth_kind)}
</svg>
"""


def main(argv):
    """Write the icons, or with --check verify the committed files are current."""
    check_only = "--check" in argv
    ICON_DIR.mkdir(parents=True, exist_ok=True)
    stale = []
    for mood in MOODS:
        path = ICON_DIR / f"mood-{mood}.svg"
        content = render_svg(mood)
        if check_only:
            if not path.exists() or path.read_text(encoding="utf-8") != content:
                stale.append(path.name)
        else:
            path.write_text(content, encoding="utf-8")
            print(f"wrote {path.relative_to(REPO_ROOT)}")
    if check_only:
        if stale:
            print(f"stale mood icons: {', '.join(stale)}; rerun scripts/generate-mood-icons.py")
            return 1
        print(f"all {len(MOODS)} mood icons are current")
    return 0


# ===== Exports =====
if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
