#!/usr/bin/env python3
"""Build the single painted-game entry and retain the original 2D shell archive.

No artwork/runtime is copied. The archive keeps the existing root-absolute
legacy assets; the public entry forwards old chapter/region/bookmark hints.
"""
import argparse
import hashlib
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
TARGET=ROOT/'game/index.html'
ARCHIVE=ROOT/'game2D/index.html'
ARCHIVE_SHA256='04a7a3613eeed6263c095bd7c09427996a9b7c7f64ca492f7525bf5f55171e91'

def render_archive():
    # This is the original one-time snapshot, not another rendering of the
    # mutable legacy template. Cache-cohort changes to that template must never
    # silently rewrite the author's retained original public entry.
    raw=ARCHIVE.read_bytes()
    assert hashlib.sha256(raw).hexdigest()==ARCHIVE_SHA256,'Restore the exact original /game2D/index.html snapshot from Git.'
    return raw.decode('utf-8')

def render_entry():
    return '''<!doctype html>
<html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#234b48"><title>佛陀的解憂之旅｜SutraZen</title><link rel="manifest" href="/game/manifest.webmanifest"><link rel="apple-touch-icon" href="/game/icons/apple-touch-icon.png"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="SutraZen"></head><body><p>正在進入小貓的旅程……</p><a href="/game25D/continuous/?v=single-painted-world-1">進入遊戲</a><script type="module" src="/play/journey/entry.js?v=single-painted-world-1"></script><noscript>此遊戲需要 JavaScript。<a href="/index.html#books">前往繪本書架</a></noscript></body></html>
'''

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check',action='store_true')
    args=parser.parse_args()
    render_archive()  # Validation only: neither mode rewrites the archive.
    text=render_entry()
    if args.check: assert TARGET.read_text()==text,'Run python3 scripts/build-game-entry.py to sync '+str(TARGET.relative_to(ROOT))
    else: TARGET.parent.mkdir(parents=True,exist_ok=True);TARGET.write_text(text)
    print('/game/ single painted entry and /game2D/ original shell: OK; shared assets and save schemas preserved')

if __name__=='__main__':main()
