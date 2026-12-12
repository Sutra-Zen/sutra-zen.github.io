#!/usr/bin/env python3
"""Render the Four Truths pilot's checked-in translation pairs without network access."""
from pathlib import Path
import argparse
import html
import json
import re
from guide_reader import apply_guide_reader

ROOT = Path(__file__).resolve().parents[1]
PAGE = ROOT / 'four-truths/index.html'
DATA = ROOT / 'four-truths/bilingual'
UIDS = ('sn56.21', 'mn28', 'sn56.11')


def escape(value):
    return html.escape(value, quote=True)


def replace_block(page, uid, kind, content):
    start = f'<!-- BILINGUAL-{kind}:{uid}:START -->'
    end = f'<!-- BILINGUAL-{kind}:{uid}:END -->'
    pattern = re.compile(re.escape(start) + r'.*?' + re.escape(end), re.S)
    replacement = start + '\n' + content + '\n' + end
    page, count = pattern.subn(lambda _: replacement, page)
    if count != 1:
        raise ValueError(f'Expected exactly one {kind} block for {uid}, found {count}')
    return page


def render(page):
    for uid in UIDS:
        data = json.loads((DATA / f'{uid}.json').read_text(encoding='utf-8'))
        if data['id'] != uid or not data['units']:
            raise ValueError(f'Invalid or empty dataset: {uid}')
        title_id = 'bilingual-' + uid.replace('.', '-') + '-title'
        label = uid.upper().replace('SN56.', 'SN 56.').replace('MN28', 'MN 28')
        title = f'{label}〈{data["titleZh"]}〉'
        page, count = re.subn(
            r'(<h4 id="' + re.escape(title_id) + r'">).*?(</h4>)',
            lambda m: m[1] + escape(title) + m[2], page, flags=re.S)
        if count != 1:
            raise ValueError(f'Missing title: {uid}')
        english_url = f'https://suttacentral.net/{uid}/en/sujato'
        chinese_url = f'https://suttacentral.net/{uid}/zh/zhuang'
        metadata = '\n'.join([
            f'<p class="bilingual-english-title" lang="en">{escape(data["titleEn"])}</p>',
            f'<p class="bilingual-attribution">英文：<a href="{english_url}" target="_blank" rel="noopener noreferrer" lang="en">Bhikkhu Sujato · SuttaCentral</a><br>中文：<a href="{chinese_url}" target="_blank" rel="noopener noreferrer">莊春江譯 · SuttaCentral 收錄</a></p>',
            '<p class="bilingual-attribution bilingual-license">英文：<a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener noreferrer">CC0</a>；中文：<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hant" target="_blank" rel="noopener noreferrer">CC 姓名標示－非商業性－相同方式分享 4.0</a>。<a href="bilingual/attribution.html">來源與授權</a></p>',
            '<p class="bilingual-note">英文在上、中文在下，依經義段落對照；兩譯本的分句、重複與省略各自保留。</p>',
        ])
        page = replace_block(page, uid, 'METADATA', metadata)
        units = []
        seen = set()
        for unit in data['units']:
            if unit['id'] in seen or not unit.get('en') or not unit.get('zh'):
                raise ValueError(f'Empty or duplicate bilingual unit: {unit["id"]}')
            seen.add(unit['id'])
            units.append('\n'.join([
                f'<div class="bilingual-unit" id="{escape(unit["id"])}">',
                f'<p class="bilingual-en" lang="en">{escape(unit["en"])}</p>',
                f'<p class="bilingual-zh" lang="zh-Hant">{escape(unit["zh"])}</p>',
                '</div>',
            ]))
        for colophon in data.get('paratext', {}).get('colophons', []):
            units.append(f'<p class="bilingual-zh bilingual-colophon" lang="zh-Hant" id="{escape(colophon["id"])}">{escape(colophon["text"])}</p>')
        page = replace_block(page, uid, 'CONTENT', '\n'.join(units))
    return apply_guide_reader(page, 'four-truths/index.html')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='Fail if static HTML differs from the local datasets')
    args = parser.parse_args()
    original = PAGE.read_text(encoding='utf-8')
    result = render(original)
    if args.check:
        if result != original:
            raise SystemExit('Four Truths bilingual HTML is out of date')
        print('Four Truths bilingual HTML matches all three local datasets')
    else:
        PAGE.write_text(result, encoding='utf-8')
        print('Rendered all three Four Truths bilingual datasets')


if __name__ == '__main__':
    main()
