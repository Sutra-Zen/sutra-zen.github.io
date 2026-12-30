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
    ('five-aggregates', 'five-aggregates/book/images/wide/a10-tone-v2.webp', (0.525, 0.0, 1.0)),
    ('six-senses', 'six-senses/book/images/wide/six-wide.jpg', (0.50, 0.0, 1.0)),
    ('twelve-links', 'twelve-links/book/images/wide/scene-01-wide.jpg', (0.52, 0.0, 1.0)),
    ('eightfold-path', 'eightfold-path/book/images/wide/02-right-view-wide.webp', (0.635, 0.0, 1.0)),
    ('four-fruits-ten-fetters', 'four-fruits-ten-fetters/book/images/wide/S01-wide.jpg', (0.55, 0.0, 1.0)),
    ('four-purities-six-recollections', 'four-purities-six-recollections/book/images/wide/S04-wide.jpg', (0.50, 0.0, 1.0)),
    ('mindfulness', 'mindfulness/book/images/wide/S05-wide.webp', (0.48, 0.0, 1.0)),
    ('right-effort', 'right-effort/book/images/wide/S01-wide.webp', (0.45, 0.0, 1.0)),
    # Single-panel clean crop inside left golden breathing scene (no white divider bar)
    ('anapana', 'anapana/book/images/wide/S01-wide.webp', (0.28, 0.04, 0.96)),
    # Single-panel clean crop strictly inside 3rd sailboat panel (x=1308..1768, zero white dividers)
    ('iddhipada', 'iddhipada/book/images/wide/S01-wide-v3.webp', (0.5888, 0.23, 0.802)),
    # Single-panel clean crop strictly inside 3rd glowing-jhana meditating kitten (clean watercolor, zero dividers/plaque)
    ('four-jhanas', 'four-jhanas/book/images/wide/S06-lap-boards-v2.webp', (0.5881, 0.19, 0.72)),
    ('five-roots-powers', 'five-roots-powers/book/images/wide/S03-wide.webp', (0.47, 0.0, 1.0)),
    ('seven-factors', 'seven-factors/book/images/wide/S12-wide.webp', (0.50, 0.0, 1.0)),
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


def build_city_simile_cover() -> Image.Image:
    """Compose a vertical 320x432 cover from the Mind City's own painted artwork."""
    base_dir = ROOT / 'play' / 'city' / 'modules' / 'assets'
    ground = Image.open(base_dir / 'ground-concept.webp').convert('RGBA').resize((1600, 900), Image.Resampling.LANCZOS)
    wall = Image.open(base_dir / 'city-wall-highres-concept.webp').convert('RGBA')
    plaza = Image.open(base_dir / 'four-elements-garden-hires-concept.webp').convert('RGBA')
    cast = Image.open(base_dir / 'cast-atlas-concept.webp').convert('RGBA')
    lord = cast.crop((56, 7, 56 + 384, 7 + 475))

    canvas = ground.copy()
    # Center the city wall, four-elements plaza, and City Lord identically to the Mind City scene
    wall_w, wall_h = 1160, int(round(1160 * wall.height / wall.width))
    wall_rs = wall.resize((wall_w, wall_h), Image.Resampling.LANCZOS)
    canvas.alpha_composite(wall_rs, ((1600 - wall_w) // 2, (900 - wall_h) // 2))

    plaza_w, plaza_h = 620, int(round(620 * plaza.height / plaza.width))
    plaza_rs = plaza.resize((plaza_w, plaza_h), Image.Resampling.LANCZOS)
    canvas.alpha_composite(plaza_rs, ((1600 - plaza_w) // 2, (900 - plaza_h) // 2 + 12))

    lord_w, lord_h = 190, int(round(190 * lord.height / lord.width))
    lord_rs = lord.resize((lord_w, lord_h), Image.Resampling.LANCZOS)
    canvas.alpha_composite(lord_rs, ((1600 - lord_w) // 2, (900 - lord_h) // 2 - 42))

    # Portrait crop centered on the City Lord + Four-Elements Plaza + Stone Wall
    crop_h = 840
    crop_w = int(round(crop_h * RATIO))
    x0 = (1600 - crop_w) // 2
    y0 = (900 - crop_h) // 2
    return canvas.crop((x0, y0, x0 + crop_w, y0 + crop_h)).convert('RGB').resize((TARGET_W, TARGET_H), Image.Resampling.LANCZOS)


def main() -> int:
    parser = argparse.ArgumentParser(description='Build lightweight WebP covers for /sutra-reader/.')
    parser.add_argument('--check', action='store_true', help='Verify all 15 WebP covers exist and match target dimensions.')
    args = parser.parse_args()

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    all_ids = [topic_id for topic_id, _, _ in SPECS] + ['city-simile']
    total = 0
    if args.check:
        for topic_id in all_ids:
            out = OUT_DIR / f'{topic_id}.webp'
            if not out.exists():
                print(f'MISSING: {out}', file=sys.stderr)
                return 1
            with Image.open(out) as im:
                if im.size != (TARGET_W, TARGET_H):
                    print(f'BAD SIZE {out}: {im.size}', file=sys.stderr)
                    return 1
            total += out.stat().st_size
        print(f'sutra-reader covers OK: {len(all_ids)} files, {total/1024:.1f} KB total')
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

    city_img = build_city_simile_cover()
    city_out = OUT_DIR / 'city-simile.webp'
    city_img.save(city_out, format='WEBP', quality=82, method=6)
    sz = city_out.stat().st_size
    total += sz
    print(f'  {"city-simile":34s} {sz/1024:6.1f} KB  <- play/city/modules/assets/*')
    print(f'Generated {len(all_ids)} covers, total {total/1024:.1f} KB')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
