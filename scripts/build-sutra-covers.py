#!/usr/bin/env python3
"""Generate lightweight portrait WebP book covers (320x432) for /sutra-reader/.

Crops each cover cleanly from the repository's existing text-free HD wide scenes
so the bookshelf matches the SutraZen homepage aesthetic across all 4 languages
without loading 25+ MB of full-resolution storybook spreads.
"""
from __future__ import annotations

import argparse
import pathlib
import sys
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / 'sutra-reader' / 'covers'
TARGET_W, TARGET_H = 320, 432
RATIO = TARGET_W / TARGET_H  # 0.74074 (matches CSS aspect-ratio: .74)

# Each entry: (topic_id, repo_relative_source, box_norm)
# box_norm = (x_center_norm, y_top_norm, y_bottom_norm)
# Width is computed automatically from (y_bottom - y_top) * img_h * RATIO so
# every cover preserves exact undistorted 0.74 proportions.
SPECS: list[tuple[str, str, tuple[float, float, float]]] = [
    ('four-truths', 'four-truths/book/images/wide/footprints.jpg', (0.61, 0.0, 1.0)),
    ('five-aggregates', 'five-aggregates/book/images/wide/a10-tone-v2.png', (0.525, 0.0, 1.0)),
    ('six-senses', 'six-senses/book/images/wide/six-wide.jpg', (0.50, 0.0, 1.0)),
    ('twelve-links', 'twelve-links/book/images/wide/scene-01-wide.jpg', (0.52, 0.0, 1.0)),
    ('eightfold-path', 'eightfold-path/book/images/wide/02-right-view-wide.jpg', (0.635, 0.0, 1.0)),
    ('four-fruits-ten-fetters', 'four-fruits-ten-fetters/book/images/wide/S01-wide.jpg', (0.55, 0.0, 1.0)),
    ('four-purities-six-recollections', 'four-purities-six-recollections/book/images/wide/S04-wide.jpg', (0.50, 0.0, 1.0)),
    ('mindfulness', 'mindfulness/book/images/wide/S05-wide.jpg', (0.48, 0.0, 1.0)),
    ('right-effort', 'right-effort/book/images/wide/S01-wide.jpg', (0.45, 0.0, 1.0)),
    # Single-panel clean crop inside left golden breathing scene (no white divider bar)
    ('anapana', 'anapana/book/images/wide/S01-wide.jpg', (0.28, 0.04, 0.96)),
    # Single-panel clean crop strictly inside 3rd sailboat panel (x=1308..1768, zero white dividers)
    ('iddhipada', 'iddhipada/book/images/wide/S01-wide-v3.jpg', (0.5888, 0.23, 0.802)),
    # Single-panel clean crop strictly inside 3rd glowing-jhana meditating kitten (x=1317..1746, zero dividers/plaque)
    ('four-jhanas', 'four-jhanas/book/images/wide/S06-wide.jpg', (0.5863, 0.22, 0.752)),
    ('five-roots-powers', 'five-roots-powers/book/images/wide/S03-wide.jpg', (0.47, 0.0, 1.0)),
    ('seven-factors', 'seven-factors/book/images/wide/S12-wide.jpg', (0.50, 0.0, 1.0)),
]


def crop_cover(src: pathlib.Path, cx_norm: float, y0_norm: float, y1_norm: float) -> Image.Image:
    im = Image.open(src).convert('RGB')
    w, h = im.size
    y0 = max(0, int(round(h * y0_norm)))
    y1 = min(h, int(round(h * y1_norm)))
    crop_h = y1 - y0
    crop_w = int(round(crop_h * RATIO))
    if crop_w > w:
        crop_w = w
        crop_h = int(round(crop_w / RATIO))
    cx = int(round(w * cx_norm))
    x0 = max(0, min(w - crop_w, cx - crop_w // 2))
    return im.crop((x0, y0, x0 + crop_w, y0 + crop_h)).resize((TARGET_W, TARGET_H), Image.Resampling.LANCZOS)


def main() -> int:
    parser = argparse.ArgumentParser(description='Build lightweight WebP covers for /sutra-reader/.')
    parser.add_argument('--check', action='store_true', help='Verify all 14 WebP covers exist and match target dimensions.')
    args = parser.parse_args()

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    total = 0
    if args.check:
        for topic_id, rel, _ in SPECS:
            out = OUT_DIR / f'{topic_id}.webp'
            if not out.exists():
                print(f'MISSING: {out}', file=sys.stderr)
                return 1
            with Image.open(out) as im:
                if im.size != (TARGET_W, TARGET_H):
                    print(f'BAD SIZE {out}: {im.size}', file=sys.stderr)
                    return 1
            total += out.stat().st_size
        print(f'sutra-reader covers OK: {len(SPECS)} files, {total/1024:.1f} KB total')
        return 0

    for topic_id, rel, (cx, y0, y1) in SPECS:
        src = ROOT / rel
        if not src.exists():
            print(f'MISSING SOURCE: {src}', file=sys.stderr)
            return 1
        img = crop_cover(src, cx, y0, y1)
        out = OUT_DIR / f'{topic_id}.webp'
        img.save(out, format='WEBP', quality=78, method=6)
        sz = out.stat().st_size
        total += sz
        print(f'  {topic_id:34s} {sz/1024:6.1f} KB  <- {rel}')
    print(f'Generated {len(SPECS)} covers, total {total/1024:.1f} KB')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
