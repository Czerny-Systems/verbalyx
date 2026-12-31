#!/usr/bin/env python3
"""Purpose: measure the Verbalyx repository honestly.

Counts files and lines by area, documentation guides, ADRs, README table
of contents entries and headings, shared-package exports, and screenshot
assets present. Numbers come from the working tree at run time; nothing
here is a marketing claim. Run: python3 scripts/measure.py
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SKIP = {"node_modules", "dist", "build", ".git", "coverage", "frames"}
TEXT = {".md", ".ts", ".tsx", ".js", ".jsx", ".mjs", ".py", ".json", ".yml", ".yaml", ".css", ".html", ".svg", ".txt", ""}


def area_of(path: Path) -> str:
    parts = path.relative_to(ROOT).parts
    if parts[0] == "apps" and len(parts) > 1:
        return f"apps/{parts[1]}"
    if parts[0] == "packages" and len(parts) > 1:
        return f"packages/{parts[1]}"
    return parts[0] if len(parts) > 1 else "(root)"


def main() -> None:
    files = [p for p in ROOT.rglob("*") if p.is_file() and not any(part in SKIP for part in p.parts)]
    by_area: dict[str, list[int]] = {}
    total_lines = 0
    for path in files:
        lines = 0
        if path.suffix in TEXT:
            lines = len(path.read_text(encoding="utf-8", errors="ignore").splitlines())
        total_lines += lines
        bucket = by_area.setdefault(area_of(path), [0, 0])
        bucket[0] += 1
        bucket[1] += lines

    print("Verbalyx repository measure")
    print("===========================")
    for area in sorted(by_area):
        count, lines = by_area[area]
        print(f"{area:24} {count:4} files  {lines:7} lines")
    print(f"{'TOTAL':24} {len(files):4} files  {total_lines:7} lines")

    readme = (ROOT / "README.md").read_text(encoding="utf-8") if (ROOT / "README.md").exists() else ""
    toc = re.findall(r"^\d+\. \[", readme, flags=re.MULTILINE)
    headings = re.findall(r"^#{1,3} ", readme, flags=re.MULTILINE)
    docs = sorted((ROOT / "docs").glob("*.md")) if (ROOT / "docs").exists() else []
    adrs = sorted((ROOT / "docs" / "adr").glob("*.md")) if (ROOT / "docs" / "adr").exists() else []
    shots = sorted((ROOT / "docs" / "screenshots").glob("*.png")) if (ROOT / "docs" / "screenshots").exists() else []
    print(f"\nREADME table-of-contents entries: {len(toc)}")
    print(f"README headings (levels 1-3):     {len(headings)}")
    print(f"Documentation guides:             {len(docs)}")
    print(f"Architecture decision records:    {len(adrs)}")
    print(f"Screenshot PNGs present:          {len(shots)}")
    for shot in shots:
        print(f"  - docs/screenshots/{shot.name}")


if __name__ == "__main__":
    main()
