#!/usr/bin/env python3
"""Build verified reading-time, illustration-count, and per-step text metadata for all 14 books.

Outputs game_antigravity/book-reading-meta.js.
Usage:
  python3 scripts/build-book-reading-meta.py          # rebuild from live book DOM (all 14 books x 4 langs)
  python3 scripts/build-book-reading-meta.py --check  # fast structural & catalog consistency check
"""
import argparse
import functools
import http.server
import json
import math
import re
import threading
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CATALOG_PATH = ROOT / 'play/collection/catalog.js'
OUTPUT_PATH = ROOT / 'game_antigravity/book-reading-meta.js'
LANGS = ('zh-Hant', 'zh-Hans', 'en', 'ja')
# Reading speeds: CJK / Japanese ~275 chars/min (within 250-300), English ~165 words/min (within 150-180).
RATES = {
    'zh-Hant': 280,
    'zh-Hans': 280,
    'ja': 300,
    'en': 170,
}


def load_catalog():
    text = CATALOG_PATH.read_text(encoding='utf-8')
    marker = 'export const CATALOG = '
    return json.JSONDecoder().raw_decode(text[text.index(marker) + len(marker):])[0]


def count_units(text, lang):
    if not text:
        return 0
    if lang == 'en':
        return len(re.findall(r"[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*", text))
    # CJK / Japanese: count non-whitespace characters excluding pure ASCII/CJK punctuation
    cleaned = re.sub(r'[\s\u3000.,!?;:\-–—()\[\]「」『』《》〈〉、。，！？；：…·•・"\'‘’“”/\\|]+', '', text)
    return len(cleaned)


def extract_all_books():
    from playwright.sync_api import sync_playwright

    catalog = load_catalog()

    class QuietHandler(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *_):
            pass

        def copyfile(self, source, outputfile):
            try:
                super().copyfile(source, outputfile)
            except (BrokenPipeError, ConnectionResetError):
                pass

    srv = http.server.ThreadingHTTPServer(
        ('127.0.0.1', 0),
        functools.partial(QuietHandler, directory=str(ROOT)),
    )
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    base = f'http://127.0.0.1:{srv.server_port}'

    meta = {}
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(headless=True, args=['--no-sandbox'])
            ctx = browser.new_context(viewport={'width': 1280, 'height': 800})
            # Skip binary image/media/font downloads to keep 14-book x 4-lang traversal fast and deterministic.
            ctx.route(
                re.compile(r'\.(?:png|jpe?g|webp|gif|svg|mp3|mp4|woff2?|ttf)(?:\?.*)?$', re.I),
                lambda route: route.abort(),
            )
            page = ctx.new_page()

            for book in catalog:
                book_id = book['id']
                expected_steps = int(book['totalSteps'])
                rel = book['reader'].replace('../../', '')
                sep = '&' if '?' in rel else '?'

                illustrations = set()
                scenes_count = 0
                step_units_by_lang = {}
                total_units_by_lang = {}
                minutes_by_lang = {}

                for lang in LANGS:
                    url = f'{base}/{rel}{sep}lang={lang}'
                    page.goto(url, wait_until='domcontentloaded')
                    page.wait_for_selector('#page-select option', state='attached', timeout=15000)

                    extracted = page.evaluate(
                        """([bookId, expectedSteps]) => {
                            const sel = document.getElementById('page-select');
                            const scenes = sel ? sel.options.length : 0;
                            const artSet = new Set();
                            const texts = [];
                            const readStepText = () => {
                                const parts = [];
                                const pageEl = document.querySelector('.page');
                                const artFrame = document.getElementById('art-frame');
                                const art = document.getElementById('art');
                                const illustrated = Boolean(
                                    pageEl && artFrame && art && !artFrame.hidden && art.getAttribute('src') &&
                                    !pageEl.matches('.text-scene,.afterword-scene,.heart-scene,.text-summary-scene,.summary-scene')
                                );
                                if (illustrated) {
                                    const src = (art.getAttribute('src') || '').trim();
                                    if (src && !src.endsWith('related.jpg')) artSet.add(src);
                                }
                                const grab = selector => {
                                    const el = document.querySelector(selector);
                                    if (!el || el.hidden) return;
                                    const clone = el.cloneNode(true);
                                    for (const h of clone.querySelectorAll('[hidden],.caption-sizer,[aria-hidden="true"]')) h.remove();
                                    const txt = (clone.textContent || '').replace(/\\s+/g, ' ').trim();
                                    if (txt) parts.push(txt);
                                };
                                grab('#caption');
                                grab('#summary-text');
                                grab('#reader-note');
                                if (!illustrated && pageEl) {
                                    const clone = pageEl.cloneNode(true);
                                    for (const h of clone.querySelectorAll('button,select,nav,.controls,.top-bar,#caption,#summary-text,#reader-note,[hidden]')) h.remove();
                                    const txt = (clone.textContent || '').replace(/\\s+/g, ' ').trim();
                                    if (txt) parts.push(txt);
                                }
                                return parts.join(' ');
                            };

                            for (let i = 0; i < expectedSteps; i++) {
                                if (bookId === 'seven-factors' && typeof readingSteps !== 'undefined' && readingSteps[i]) {
                                    const step = readingSteps[i];
                                    showPage(step.page, step.cue);
                                } else if (typeof showPage === 'function') {
                                    showPage(i);
                                }
                                texts.push(readStepText());
                            }
                            return { scenes, arts: [...artSet], texts };
                        }""",
                        [book_id, expected_steps],
                    )

                    if lang == 'zh-Hant':
                        scenes_count = int(extracted['scenes'])
                        illustrations.update(extracted['arts'])
                    units_list = [count_units(t, lang) for t in extracted['texts']]
                    assert len(units_list) == expected_steps, (book_id, lang, len(units_list), expected_steps)
                    total_u = sum(units_list)
                    mins = max(1, int(round(total_u / RATES[lang])))
                    step_units_by_lang[lang] = units_list
                    total_units_by_lang[lang] = total_u
                    minutes_by_lang[lang] = mins

                meta[book_id] = {
                    'illustrations': len(illustrations),
                    'scenes': scenes_count,
                    'totalSteps': expected_steps,
                    'units': total_units_by_lang,
                    'minutes': minutes_by_lang,
                    'stepUnits': step_units_by_lang,
                }
                print(
                    f"  {book['number']:02d} {book_id:32s} illus={len(illustrations):2d} scenes={scenes_count:2d} "
                    f"steps={expected_steps:3d} min(zh/en/ja)={minutes_by_lang['zh-Hant']}/{minutes_by_lang['en']}/{minutes_by_lang['ja']}"
                )
            browser.close()
    finally:
        srv.shutdown()

    return meta


def render_js(meta):
    header = (
        '// Generated by scripts/build-book-reading-meta.py from the 14 canonical books (all 4 languages).\n'
        '// Presentation-only reading estimates & per-step text unit counts; never alters saves or eligibility.\n'
        'export const READING_RATES = Object.freeze({ "zh-Hant": 280, "zh-Hans": 280, ja: 300, en: 170 });\n\n'
        'export const BOOK_READING_META = Object.freeze('
        + json.dumps(meta, ensure_ascii=False, separators=(',', ':'))
        + ');\n\n'
        """export function formatBookEstimate(bookId, lang = 'zh-Hant') {
  const entry = BOOK_READING_META[bookId];
  if (!entry) return '';
  const mins = entry.minutes?.[lang] ?? entry.minutes?.['zh-Hant'] ?? 3;
  const count = entry.illustrations || entry.scenes || 0;
  if (lang === 'en') return `~${mins} min · ${count} ${count === 1 ? 'illustration' : 'illustrations'}`;
  if (lang === 'ja') return `約${mins}分・挿絵${count}枚`;
  if (lang === 'zh-Hans') return `约 ${mins} 分钟｜${count} 张插画`;
  return `約 ${mins} 分鐘｜${count} 張插畫`;
}

export function computeRemainingReading(bookId, stepIndex, totalSteps, lang = 'zh-Hant') {
  const entry = BOOK_READING_META[bookId];
  const safeTotal = Math.max(1, Number(totalSteps) || entry?.totalSteps || 1);
  const clamped = Math.max(0, Math.min(safeTotal - 1, Number(stepIndex) || 0));
  const isLast = clamped >= safeTotal - 1;
  const percent = isLast ? 100 : Math.max(1, Math.min(99, Math.round(((clamped + 1) / safeTotal) * 100)));
  const arr = entry?.stepUnits?.[lang] || entry?.stepUnits?.['zh-Hant'] || null;
  const rate = READING_RATES[lang] || 275;
  let remainingUnits = 0;
  if (arr && arr.length) {
    if (!isLast) {
      for (let i = clamped; i < arr.length; i++) remainingUnits += arr[i] || 0;
    }
  } else if (!isLast) {
    const fallbackTotal = entry?.units?.[lang] || entry?.units?.['zh-Hant'] || safeTotal * 40;
    remainingUnits = fallbackTotal * ((safeTotal - clamped) / safeTotal);
  }
  const rawMinutes = remainingUnits / rate;
  const underOne = isLast || rawMinutes < 1;
  const minutes = underOne ? 0 : Math.max(1, Math.round(rawMinutes));
  return { percent, underOne, minutes, isLast };
}

export function formatRemainingReading(bookId, stepIndex, totalSteps, lang = 'zh-Hant', { compact = false } = {}) {
  const { percent, underOne, minutes } = computeRemainingReading(bookId, stepIndex, totalSteps, lang);
  if (lang === 'en') {
    if (underOne) return `${percent}% · < 1 min`;
    return compact ? `${percent}% · ${minutes}m left` : `${percent}% · ~${minutes} min left`;
  }
  if (lang === 'ja') {
    if (underOne) return `${percent}% · 残り1分未満`;
    return compact ? `${percent}% · 残${minutes}分` : `${percent}% · 残り約${minutes}分`;
  }
  if (lang === 'zh-Hans') {
    if (underOne) return compact ? `${percent}% · <1分` : `${percent}% · 不到 1 分钟`;
    return compact ? `${percent}% · 剩 ${minutes} 分` : `${percent}% · 约剩 ${minutes} 分钟`;
  }
  if (underOne) return compact ? `${percent}% · <1分` : `${percent}% · 不到 1 分鐘`;
  return compact ? `${percent}% · 剩 ${minutes} 分` : `${percent}% · 約剩 ${minutes} 分鐘`;
}
"""
    )
    return header


def check_existing():
    assert OUTPUT_PATH.exists(), f'Missing {OUTPUT_PATH}; run scripts/build-book-reading-meta.py'
    catalog = load_catalog()
    text = OUTPUT_PATH.read_text(encoding='utf-8')
    marker = 'export const BOOK_READING_META = Object.freeze('
    start = text.index(marker) + len(marker)
    meta, _ = json.JSONDecoder().raw_decode(text[start:])
    assert len(meta) == len(catalog) == 14, len(meta)
    for book in catalog:
        bid = book['id']
        assert bid in meta, f'Missing book {bid}'
        entry = meta[bid]
        assert entry['totalSteps'] == book['totalSteps'], (bid, entry['totalSteps'], book['totalSteps'])
        assert entry['illustrations'] >= 1, (bid, entry['illustrations'])
        assert entry['scenes'] >= 1, (bid, entry['scenes'])
        for lang in LANGS:
            assert len(entry['stepUnits'][lang]) == book['totalSteps'], (bid, lang)
            assert entry['minutes'][lang] >= 1, (bid, lang)
    print(f'book-reading-meta.js OK: 14 books x 4 languages verified against catalog.js')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='Verify generated module consistency without launching browser.')
    args = parser.parse_args()
    if args.check:
        check_existing()
        return
    meta = extract_all_books()
    OUTPUT_PATH.write_text(render_js(meta), encoding='utf-8')
    check_existing()


if __name__ == '__main__':
    main()
