#!/usr/bin/env python3
"""Purpose: build Verbalyx demo and brand assets.

Produces, using only the deep emerald + champagne palette:
  docs/assets/hero.svg       animated hero banner
  docs/assets/back-to-top.svg  centered, transparent, subtly bouncing arrow
  docs/demo/demo.svg         animated demo; cycles real screenshots from
                             docs/screenshots/*.png when present, otherwise
                             generated sample frames drawn in SVG
  docs/demo/demo.mp4         short MP4 via ffmpeg, when ffmpeg is available

Sample frames are labelled as sample screens. Nothing here claims real
learner data. Run: python3 scripts/build-demo-assets.py
"""
import base64
import shutil
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "docs" / "assets"
DEMO = ROOT / "docs" / "demo"
SHOTS = ROOT / "docs" / "screenshots"

EMERALD_950, EMERALD_900, EMERALD_700 = "#022C22", "#064E3B", "#047857"
EMERALD_500, EMERALD_100 = "#10B981", "#D1FAE5"
CHAMP_100, CHAMP_200, CHAMP_300, CHAMP_400 = "#F7E7CE", "#EED9A4", "#E6C87A", "#D9B36A"
INK, PAPER, WHITE = "#0B1F1A", "#FDF8EC", "#FFFFFF"

WORDS = [("hola", "Spanish · hello"), ("bonjour", "French · hello"), ("danke", "German · thank you"),
         ("grazie", "Italian · thank you"), ("obrigado", "Portuguese · thank you"),
         ("ありがとう", "Japanese · thank you"), ("감사합니다", "Korean · thank you"),
         ("شكرا", "Arabic · thank you")]


def hero_svg() -> str:
    chips = ""
    for i, (word, label) in enumerate(WORDS):
        x = 60 + (i % 4) * 280
        y = 300 + (i // 4) * 92
        delay = i * 0.35
        chips += (
            f'<g opacity="0"><animate attributeName="opacity" values="0;1;1" keyTimes="0;0.15;1" '
            f'begin="{delay:.2f}s" dur="2.4s" fill="freeze"/>'
            f'<rect x="{x}" y="{y}" width="248" height="68" rx="20" fill="{EMERALD_900}" stroke="{CHAMP_400}" stroke-opacity="0.55"/>'
            f'<text x="{x + 24}" y="{y + 32}" font-family="Georgia, serif" font-size="24" fill="{CHAMP_100}">{word}</text>'
            f'<text x="{x + 24}" y="{y + 54}" font-family="Verdana, sans-serif" font-size="12" fill="{EMERALD_100}">{label}</text></g>'
        )
    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="520" viewBox="0 0 1200 520" role="img" aria-label="Verbalyx — language learning by Czerny Systems">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="{EMERALD_950}"/><stop offset="0.6" stop-color="{EMERALD_900}"/><stop offset="1" stop-color="{EMERALD_700}"/>
    </linearGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="{CHAMP_200}"/><stop offset="0.5" stop-color="{CHAMP_300}"/><stop offset="1" stop-color="{CHAMP_400}"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="520" rx="28" fill="url(#bg)"/>
  <circle cx="1060" cy="70" r="150" fill="{EMERALD_500}" opacity="0.14">
    <animate attributeName="r" values="140;165;140" dur="7s" repeatCount="indefinite"/>
  </circle>
  <circle cx="90" cy="470" r="120" fill="{CHAMP_300}" opacity="0.10">
    <animate attributeName="r" values="110;132;110" dur="9s" repeatCount="indefinite"/>
  </circle>
  <text x="60" y="118" font-family="Georgia, serif" font-size="76" font-weight="bold" fill="url(#gold)">Verbalyx</text>
  <text x="62" y="168" font-family="Verdana, sans-serif" font-size="25" fill="{PAPER}">Learn a language. Keep it for life.</text>
  <text x="62" y="206" font-family="Verdana, sans-serif" font-size="16" fill="{EMERALD_100}">Eight languages · spaced repetition · pronunciation practice · duels and leagues</text>
  <rect x="62" y="232" width="220" height="4" rx="2" fill="url(#gold)">
    <animate attributeName="width" values="40;220" dur="1.6s" fill="freeze"/>
  </rect>
  {chips}
  <text x="1140" y="492" text-anchor="end" font-family="Verdana, sans-serif" font-size="13" fill="{CHAMP_200}">Czerny Systems · https://www.czernysystems.com</text>
</svg>
"""


def back_to_top_svg() -> str:
    # Transparent background; the arrow bounces subtly via SMIL so it
    # animates in GitHub-rendered Markdown without any scripting.
    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72" viewBox="0 0 72 72" role="img" aria-label="Back to top">
  <g>
    <animateTransform attributeName="transform" type="translate" values="0 3;0 -3;0 3" dur="1.8s" repeatCount="indefinite"/>
    <circle cx="36" cy="36" r="27" fill="none" stroke="{CHAMP_400}" stroke-width="2.5"/>
    <path d="M36 50 V24 M24 35 L36 23 L48 35" fill="none" stroke="{EMERALD_700}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
</svg>
"""


def sample_frame(index: int, title: str, lines: list[str]) -> str:
    rows = ""
    for i, line in enumerate(lines):
        y = 210 + i * 62
        rows += (f'<rect x="360" y="{y}" width="480" height="46" rx="14" fill="{WHITE}" stroke="{CHAMP_200}"/>'
                 f'<text x="388" y="{y + 30}" font-family="Verdana, sans-serif" font-size="17" fill="{INK}">{line}</text>')
    return (f'<rect width="1200" height="675" fill="{PAPER}"/>'
            f'<rect width="1200" height="120" fill="{EMERALD_900}"/>'
            f'<text x="60" y="72" font-family="Georgia, serif" font-size="38" fill="{CHAMP_100}">Verbalyx</text>'
            f'<text x="1140" y="72" text-anchor="end" font-family="Verdana, sans-serif" font-size="16" fill="{EMERALD_100}">sample screen</text>'
            f'<text x="600" y="178" text-anchor="middle" font-family="Georgia, serif" font-size="34" fill="{EMERALD_900}">{title}</text>'
            f'{rows}'
            f'<rect x="470" y="590" width="260" height="10" rx="5" fill="{EMERALD_100}"/>'
            f'<rect x="470" y="590" width="{52 * (index + 1)}" height="10" rx="5" fill="{EMERALD_500}"/>'
            f'<text x="600" y="645" text-anchor="middle" font-family="Verdana, sans-serif" font-size="13" fill="{EMERALD_700}">Czerny Systems · https://www.czernysystems.com</text>')


SAMPLE_FRAMES = [
    ("Choose your language", ["Spanish — Español", "French — Français", "Japanese — 日本語", "Arabic — العربية"]),
    ("Today's lesson", ["Translate: good morning", "buenos días", "buenas noches", "hasta luego"]),
    ("Review what is due", ["gracias — thank you", "Again · Hard · Good · Easy", "Next review scheduled by recall"]),
    ("Say it out loud", ["Target: buenos días", "Listening…", "Score band: clear", "Try once more"]),
    ("Duel a friend", ["Vocabulary sprint · round 4 of 10", "You 420 — 380 Opponent", "Speed bonus ticking down"]),
]


def demo_svg() -> str:
    shots = sorted(SHOTS.glob("*-desktop.png")) if SHOTS.exists() else []
    frames: list[str] = []
    if shots:
        for shot in shots[:5]:
            encoded = base64.b64encode(shot.read_bytes()).decode("ascii")
            frames.append(f'<image href="data:image/png;base64,{encoded}" width="1200" height="675" preserveAspectRatio="xMidYMid slice"/>')
        caption = "Captured from the running Verbalyx web app"
    else:
        frames = [sample_frame(i, title, lines) for i, (title, lines) in enumerate(SAMPLE_FRAMES)]
        caption = "Sample screens generated until real captures land in docs/screenshots/"
    total = len(frames) * 2.6
    groups = ""
    for i, frame in enumerate(frames):
        begin = i * 2.6
        groups += (f'<g opacity="0"><animate attributeName="opacity" '
                   f'values="0;1;1;0" keyTimes="0;0.06;0.92;1" begin="{begin:.1f}s" dur="2.6s" '
                   f'repeatCount="indefinite"/>{frame}</g>')
    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675" role="img" aria-label="Verbalyx animated demo — {caption}">
  <rect width="1200" height="675" fill="{PAPER}"/>
  {groups}
  <!-- {caption}. Cycle length {total:.1f}s. -->
</svg>
"""


def demo_mp4() -> bool:
    """Render a short MP4 from generated frames when ffmpeg is present."""
    ffmpeg = shutil.which("ffmpeg")
    if not ffmpeg:
        print("ffmpeg not found; skipping docs/demo/demo.mp4")
        return False
    frames_dir = DEMO / "frames"
    frames_dir.mkdir(parents=True, exist_ok=True)
    width, height = 960, 540
    # Emerald gradient frames with a moving champagne progress bar,
    # written as binary PPM so no image library is required.
    def rgb(hex_color: str) -> tuple[int, int, int]:
        return tuple(int(hex_color[i:i + 2], 16) for i in (1, 3, 5))  # type: ignore[return-value]
    top, bottom, gold = rgb(EMERALD_950), rgb(EMERALD_700), rgb(CHAMP_300)
    frame_count = 78  # 6.5 seconds at 12 fps
    for index in range(frame_count):
        rows = bytearray()
        bar_width = int((width - 160) * (index + 1) / frame_count)
        for y in range(height):
            t = y / height
            base = bytes(int(top[c] + (bottom[c] - top[c]) * t) for c in range(3))
            row = bytearray(base * width)
            if 452 <= y < 464:
                row[80 * 3:(80 + bar_width) * 3] = bytes(gold) * bar_width
            rows.extend(row)
        (frames_dir / f"frame-{index:03d}.ppm").write_bytes(f"P6\n{width} {height}\n255\n".encode() + rows)
    result = subprocess.run(
        [ffmpeg, "-y", "-framerate", "12", "-i", str(frames_dir / "frame-%03d.ppm"),
         "-c:v", "libx264", "-pix_fmt", "yuv420p", "-r", "24", str(DEMO / "demo.mp4")],
        capture_output=True, text=True)
    for frame in frames_dir.glob("*.ppm"):
        frame.unlink()
    frames_dir.rmdir()
    if result.returncode != 0:
        print("ffmpeg failed; demo.mp4 not written")
        print(result.stderr[-500:])
        return False
    print("wrote docs/demo/demo.mp4")
    return True


def main() -> None:
    ASSETS.mkdir(parents=True, exist_ok=True)
    DEMO.mkdir(parents=True, exist_ok=True)
    (ASSETS / "hero.svg").write_text(hero_svg(), encoding="utf-8")
    (ASSETS / "back-to-top.svg").write_text(back_to_top_svg(), encoding="utf-8")
    (DEMO / "demo.svg").write_text(demo_svg(), encoding="utf-8")
    print("wrote docs/assets/hero.svg, docs/assets/back-to-top.svg, docs/demo/demo.svg")
    demo_mp4()


if __name__ == "__main__":
    main()
