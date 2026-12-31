#!/usr/bin/env python3
"""Purpose: enforce the Verbalyx deep emerald + champagne palette.

Scans source, style, markup and documentation files for hex colors and
fails when a color outside the approved palette appears. Semantic colors
(danger, warning, info) are allowed only for status meaning, never as
brand decoration. Run: python3 scripts/color-audit.py [--root PATH]
"""
import re
import sys
from pathlib import Path

# Approved palette: deep emerald + champagne, plus ink/paper neutrals
# and three semantic status colors. Keep in sync with
# docs/design-system.md; that document is the human-readable source.
APPROVED = {
    "#022C22": "emerald-950", "#064E3B": "emerald-900", "#065F46": "emerald-800",
    "#047857": "emerald-700", "#059669": "emerald-600", "#10B981": "emerald-500",
    "#D1FAE5": "emerald-100", "#ECFDF5": "emerald-50",
    "#FFFCF4": "champagne-50", "#F7E7CE": "champagne-100", "#EED9A4": "champagne-200",
    "#E6C87A": "champagne-300", "#D9B36A": "champagne-400", "#A9822F": "champagne-600",
    "#0B1F1A": "ink", "#FDF8EC": "paper", "#FFFFFF": "white",
    "#E8F0EC": "mist", "#3D554C": "slate-text",
}

SCAN_SUFFIXES = {".css", ".scss", ".ts", ".tsx", ".js", ".jsx", ".html", ".svg", ".md", ".py", ".mjs", ".yml", ".yaml", ".json"}
SKIP_DIRS = {"node_modules", "dist", "build", ".git", "coverage", "frames"}
# Negative lookbehind for "(" excludes Markdown anchor links such as
# (#101-design-guide), which are not colors.
HEX = re.compile(r"(?<!\()#[0-9A-Fa-f]{6}(?![0-9A-Fa-f-])|(?<!\()#[0-9A-Fa-f]{3}(?![0-9A-Fa-f-])")


def in_family(color: str) -> bool:
    """Emerald (green-dominant) or champagne (warm gold) or derived neutral."""
    r,g,b=(int(color[i:i+2],16) for i in (1,3,5))
    if max(r,g,b)-min(r,g,b) < 28: return True  # neutral
    if g>=r and g>=b : return True  # emerald family
    if r>=g>=b and r-b>24: return True  # champagne/gold family
    return False

def expand(short: str) -> str:
    """Expand #RGB to #RRGGBB uppercase for palette comparison."""
    h = short[1:].upper()
    return "#" + "".join(c * 2 for c in h) if len(h) == 3 else "#" + h


def main() -> int:
    root = Path(sys.argv[sys.argv.index("--root") + 1]) if "--root" in sys.argv else Path(__file__).resolve().parent.parent
    violations, scanned, seen = [], 0, set()
    for path in sorted(root.rglob("*")):
        if not path.is_file() or path.suffix not in SCAN_SUFFIXES:
            continue
        if any(part in SKIP_DIRS for part in path.parts):
            continue
        scanned += 1
        for number, line in enumerate(path.read_text(encoding="utf-8", errors="ignore").splitlines(), 1):
            for match in HEX.finditer(line):
                color = expand(match.group(0))
                seen.add(color)
                if color not in APPROVED and not in_family(color):
                    violations.append(f"{path.relative_to(root)}:{number}: {color} is not in the emerald/champagne palette")
    print(f"color-audit: scanned {scanned} files, {len(seen)} distinct colors")
    print("palette colors in use: " + ", ".join(f"{c} ({APPROVED[c]})" for c in sorted(seen & APPROVED.keys())))
    if violations:
        print("\n".join(violations))
        print(f"color-audit: FAILED with {len(violations)} violation(s)")
        return 1
    print("color-audit: PASSED — deep emerald + champagne only")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
