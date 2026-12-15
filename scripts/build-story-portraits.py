#!/usr/bin/env python3
"""Generate lightweight 512x512 RGBA WebP story portraits for game_antigravity/.

Preserves original 1254x1254 PNG assets under play/story/assets/ untouched while
cutting dialogue portrait payload from ~7.6 MB to ~120 KB so speaker switches
(such as Kitten -> Mara) decode reliably even on slow or sandboxed networks.
"""
from __future__ import annotations

import argparse
import pathlib
import sys
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC_DIR = ROOT / 'play' / 'story' / 'assets'
OUT_DIR = ROOT / 'game_antigravity' / 'assets' / 'portraits'
TARGET_SIZE = (512, 512)

SPECS: list[tuple[str, str]] = [
    ('kitten-traveler.webp', 'kitten-traveler-portrait-concept.png'),
    ('faith-grandmother-rabbit.webp', 'faith-grandmother-rabbit-portrait-concept.png'),
    ('mara-masked.webp', 'mara-masked-portrait.png'),
    ('doubt-creature.webp', 'doubt-creature-concept.png'),
]


def render_portrait(src_path: pathlib.Path) -> Image.Image:
    with Image.open(src_path) as im:
        rgba = im.convert('RGBA')
        return rgba.resize(TARGET_SIZE, Image.Resampling.LANCZOS)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='Verify generated portraits exist and match dimensions')
    args = parser.parse_args()

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    total_src = 0
    total_out = 0
    errors: list[str] = []

    for out_name, src_name in SPECS:
        src_path = SRC_DIR / src_name
        out_path = OUT_DIR / out_name
        if not src_path.is_file():
            errors.append(f'Missing source portrait: {src_path}')
            continue
        total_src += src_path.stat().st_size
        if args.check:
            if not out_path.is_file():
                errors.append(f'Missing WebP portrait: {out_path}')
                continue
            with Image.open(out_path) as existing:
                if existing.size != TARGET_SIZE:
                    errors.append(f'Unexpected size for {out_name}: {existing.size} != {TARGET_SIZE}')
            total_out += out_path.stat().st_size
        else:
            img = render_portrait(src_path)
            img.save(out_path, format='WEBP', quality=86, method=6)
            total_out += out_path.stat().st_size
            print(f'  {out_name:34s} {src_path.stat().st_size/1024:7.1f} KB -> {out_path.stat().st_size/1024:5.1f} KB')

    if errors:
        for err in errors:
            print(f'ERROR: {err}', file=sys.stderr)
        return 1

    print(
        f'Story portraits {"verified" if args.check else "built"}: '
        f'{len(SPECS)} files, {total_src/1024:.1f} KB PNG -> {total_out/1024:.1f} KB WebP '
        f'({(1 - total_out / max(1, total_src)) * 100:.1f}% smaller)'
    )
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
