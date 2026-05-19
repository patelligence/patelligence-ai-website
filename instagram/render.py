"""Render the SVG sources in assets/ to PNGs at Instagram-ready resolutions.

Run from the instagram/ directory:
    python3 render.py
"""
from pathlib import Path
import cairosvg

ROOT = Path(__file__).parent / "assets"

JOBS = [
    ("post-1-redesign.svg",  1080, 1350),
    ("post-2-editor.svg",    1080, 1350),
    ("post-3-whats-new.svg", 1080, 1350),
    ("story-1-teaser.svg",   1080, 1920),
    ("story-2-feature.svg",  1080, 1920),
    ("story-3-poll.svg",     1080, 1920),
]

for name, w, h in JOBS:
    src = ROOT / name
    dst = src.with_suffix(".png")
    cairosvg.svg2png(
        url=str(src),
        write_to=str(dst),
        output_width=w,
        output_height=h,
    )
    print(f"  rendered {dst.name}  ({w}x{h})")
