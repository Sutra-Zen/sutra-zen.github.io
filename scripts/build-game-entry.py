#!/usr/bin/env python3
"""Build the single painted-game entry and retain the original 2D shell archive.

No artwork/runtime is copied. The archive keeps the existing root-absolute
legacy assets. The active entry retains the original title/prologue/music and
forwards explicit chapter/region/bookmark hints to the single painted game.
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
<html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="robots" content="noindex,nofollow"><meta name="theme-color" content="#234b48"><title>佛陀的解憂之旅｜SutraZen</title><link rel="manifest" href="/game/manifest.webmanifest"><link rel="apple-touch-icon" href="/game/icons/apple-touch-icon.png"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="SutraZen"><link rel="stylesheet" href="/play/journey/journey.css?v=title-north-books-1"><link rel="stylesheet" href="/play/title-screen.css?v=sutra-reader-20261212-1"><link rel="stylesheet" href="/play/story/dialogue.css?v=joy-walk-game-1"><link rel="stylesheet" href="/play/story/doubt-stage.css?v=doubt-stage-1"><link rel="stylesheet" href="/play/game-theme.css?v=cyan-1"></head>
<body class="journey-entry"><section id="game-title-screen" class="game-title-screen" data-title-art-ready="true" data-title-art-src="/play/assets/CC1A7C32-0620-4DB2-BCD2-A9457A83C259.jpeg" aria-labelledby="game-title-heading" hidden>
<img class="game-title-background" data-title-art alt="" aria-hidden="true"><div class="game-title-shade" aria-hidden="true"></div>
<div class="game-title-paper"><h1 id="game-title-heading" data-title-heading>佛陀的解憂之旅</h1><p class="game-title-subtitle" data-title-subtitle>療癒系佛法繪本遊戲</p><p class="game-title-tagline" data-title-tagline>跟著小貓，讀懂煩惱，練習放下。</p><div class="game-title-actions"><button type="button" class="game-title-start" data-title-start>進入遊戲</button><button type="button" class="game-title-settings game-title-reader" data-title-reader>純粹讀經</button><button type="button" class="game-title-settings" data-title-settings>設定</button></div><p class="game-title-art-notice" data-title-art-notice role="status" hidden></p><p class="game-title-brand" data-title-brand>SutraZen</p></div></section>
<main id="game-content" aria-label="旅程對話" hidden><div id="journey-scenery" aria-hidden="true"></div><p class="journey-loading" role="status">接續小貓的旅程……</p></main><noscript>此遊戲需要 JavaScript。<a href="/index.html#books">前往繪本書架</a></noscript><script type="module" src="/play/journey/entry.js?v=sutra-reader-20261212-1"></script></body></html>
'''

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check',action='store_true')
    args=parser.parse_args()
    render_archive()  # Validation only: neither mode rewrites the archive.
    text=render_entry()
    if args.check: assert TARGET.read_text()==text,'Run python3 scripts/build-game-entry.py to sync '+str(TARGET.relative_to(ROOT))
    else: TARGET.parent.mkdir(parents=True,exist_ok=True);TARGET.write_text(text)
    print('/game/ retained title with one painted entry and /game2D/ original shell: OK; shared assets and save schemas preserved')

if __name__=='__main__':main()
