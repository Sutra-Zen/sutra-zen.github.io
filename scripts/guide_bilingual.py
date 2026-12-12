"""Add checked-in parallel translations to guide source cards without rewriting originals.

All insertions are marked and reversible byte-for-byte. No network access is used.
Book readers and the previously published Four Truths pilot are outside this module.
"""
from html import escape
from html.parser import HTMLParser
from pathlib import Path
import json
import re

ROOT = Path(__file__).resolve().parents[1]
DIRECTORY = ROOT / 'scripture-bilingual'
MANIFEST = DIRECTORY / 'guide-map.json'
VERSION = 'all-guides-bilingual-1'
GENERATED = re.compile(r'<!-- SZ-BILINGUAL:START:[^>]* -->.*?<!-- SZ-BILINGUAL:END:[^>]* -->', re.S)
ARTICLES = re.compile(r'<article\b[^>]*>.*?</article\s*>', re.I | re.S)
SAFE_ID = re.compile(r'[a-z0-9][a-z0-9._:-]*\Z')


class _Text(HTMLParser):
    def __init__(self):
        super().__init__(); self.parts = []
    def handle_data(self, data): self.parts.append(data)


class _Attributes(HTMLParser):
    def handle_starttag(self, tag, attrs): self.attrs = dict(attrs)


def attributes(tag):
    parser = _Attributes(); parser.feed(tag); return parser.attrs


def plain(text):
    parser = _Text(); parser.feed(text); return ''.join(parser.parts).strip()


class _TranslationText(_Text):
    def handle_starttag(self, tag, attrs):
        if tag.lower() in {'br', 'j'}: self.parts.append('\n')


def translation_text(text):
    """Display the source fragment as safe text; keep original data and wording intact."""
    parser = _TranslationText(); parser.feed(text)
    return re.sub(r'[ \t]+(?=\n|$)', '', ''.join(parser.parts))


def alignment_note(data, unit):
    note = unit.get('sourceNote') or unit.get('alignmentNote') or unit.get('note')
    if note: return note.get('noteZh') or note.get('text') or note.get('note') if isinstance(note, dict) else note
    for note in data.get('alignmentNotes', []):
        if isinstance(note, dict) and unit['id'] in note.get('unitIds', []):
            return note.get('noteZh') or note.get('note') or note.get('text')
    global_notes = [note for note in data.get('alignmentNotes', []) if isinstance(note, str) and note.strip()]
    return '\n'.join(global_notes) if global_notes else None


def strip_guide_bilingual(document):
    """Recover the exact input, including whitespace, by removing only our markers."""
    return GENERATED.sub('', document)


def marked(kind, key, content):
    return f'<!-- SZ-BILINGUAL:START:{kind}:{key} -->\n{content}\n<!-- SZ-BILINGUAL:END:{kind}:{key} -->'


def load_manifest():
    if not MANIFEST.exists(): return {'schemaVersion': 1, 'guides': {}}
    manifest = json.loads(MANIFEST.read_text(encoding='utf-8'))
    if manifest.get('schemaVersion') != 1: raise ValueError('Unknown guide bilingual manifest schema')
    return manifest


def normalize_card(card):
    row = dict(card)
    row['suttaId'] = row.get('suttaId', row.get('suttaUid'))
    row['relation'] = {'full': 'parallel', 'identity': 'same'}.get(row.get('relation'), row.get('relation', 'parallel'))
    if row['suttaId']:
        if not SAFE_ID.fullmatch(row['suttaId']): raise ValueError('Invalid SuttaCentral identifier')
        if row['relation'] not in {'same', 'parallel', 'partial', 'related'}:
            raise ValueError(f'Unsupported mapped relation: {row}')
    elif row['relation'] not in {'none', 'related'}: raise ValueError('An unavailable relation must explicitly use none or unselected related')
    if not SAFE_ID.fullmatch(row['cardId']): raise ValueError('Invalid source card identifier')
    return row


def dataset_for(uid):
    data = json.loads((DIRECTORY / 'data' / f'{uid}.json').read_text(encoding='utf-8'))
    if data.get('id') != uid: raise ValueError(f'Dataset identifier mismatch: {uid}')
    if not data.get('units'): raise ValueError(f'Empty bilingual dataset: {uid}')
    ids = set()
    for unit in data['units']:
        if not isinstance(unit.get('en'), str) or not isinstance(unit.get('zh'), str) or not (unit['en'].strip() or unit['zh'].strip()):
            raise ValueError(f'Empty translation pair in {uid}')
        if not (unit['en'].strip() and unit['zh'].strip()) and not alignment_note(data, unit):
            raise ValueError(f'An unpaired source passage requires an explicit alignment note: {uid}/{unit["id"]}')
        if unit['id'] in ids: raise ValueError(f'Duplicate local pairing identifier: {uid}/{unit["id"]}')
        ids.add(unit['id'])
    for item in data.get('paratext', {}).get('colophons', data.get('colophons', [])):
        if item.get('afterUnitId') and item['afterUnitId'] not in ids:
            raise ValueError(f'Unknown colophon placement: {uid}/{item["afterUnitId"]}')
    return data


def label(uid):
    match = re.fullmatch(r'([a-z]+)(.*)', uid)
    return match[1].upper() + ' ' + match[2]


def reader_id(uid): return 'bilingual-' + uid.replace('.', '-')


def author_name(data, lang, fallback):
    value = data.get('authors', {}).get(lang) or data.get('sources', {}).get(lang, {}).get('author') or fallback
    return value.get('name', fallback) if isinstance(value, dict) else value


def source_url(data, lang, uid, author):
    value = data.get('sources', {}).get(lang, {}).get('displayUrl') or f'https://suttacentral.net/{uid}/{lang}/{author}'
    if not value.startswith('https://'): raise ValueError(f'Non-HTTPS translation source URL: {value}')
    return value


def relation_text(card, title):
    target = f'<a href="#{escape(card["cardId"], quote=True)}">{escape(title)}</a>'
    relation = card['relation']
    if relation == 'same': return target + '：本經英文與莊春江中譯。'
    if relation == 'parallel': return target + '：對應南傳平行經。'
    if relation == 'partial': return target + '：部分平行，兩傳經文詳略不同。'
    return target + '：主題相關南傳經，並非一對一平行。'


def render_reader(uid, data, cards, titles):
    rid = reader_id(uid); title_id = rid + '-title'; content_id = rid + '-text'
    en_author = author_name(data, 'en', 'Bhikkhu Sujato')
    zh_author = author_name(data, 'zh', '莊春江')
    if zh_author != '莊春江': raise ValueError(f'The requested Chinese translator is missing for {uid}: {zh_author}')
    if 'Sujato' not in en_author:
        raise ValueError(f'An English translator-specific license is required before rendering {uid}: {en_author}')
    en_url = source_url(data, 'en', uid, 'sujato'); zh_url = source_url(data, 'zh', uid, 'zhuang')
    zh_info = data.get('sources', {}).get('zh', {})
    zh_provider = '莊春江工作站' if zh_info.get('backupUrl') else ('SuttaCentral 收錄' if 'suttacentral.net/' in zh_url else '莊春江工作站')
    backup_url = zh_info.get('backupUrl')
    if backup_url and not backup_url.startswith('https://'): raise ValueError('A source backup must use HTTPS')
    backup_link = f' · <a href="{escape(backup_url, quote=True)}" target="_blank" rel="noopener noreferrer">公開備份</a>' if backup_url else ''
    rows = []
    colophons = data.get('paratext', {}).get('colophons', data.get('colophons', []))
    def colophon_html(item):
        parts = []
        if item.get('text'):
            values = [(item.get('lang', item.get('language', 'zh')), item.get('text', ''))]
        else:
            values = [(lang, item.get(lang, '')) for lang in ['en', 'zh']]
        for lang, text in values:
            if not text: continue
            chinese = lang.startswith('zh'); cls = 'bilingual-zh' if chinese else 'bilingual-en'
            language = 'zh-Hant' if chinese else lang
            source_id = item.get('id', '')
            parts.append(f'<p class="{cls} bilingual-colophon" lang="{escape(language, quote=True)}" data-source-colophon="{escape(source_id, quote=True)}" data-source-translation="{"zh" if chinese else "en"}">{escape(translation_text(text))}</p>')
        return '\n'.join(parts)
    for unit in data['units']:
        unit_id = rid + '--' + unit['id']
        english_source = unit.get('enSourceUid', uid); chinese_source = unit.get('zhSourceUid', uid)
        if not SAFE_ID.fullmatch(english_source) or not SAFE_ID.fullmatch(chinese_source): raise ValueError('Invalid per-unit source identifier')
        if (english_source != uid or chinese_source != uid) and not unit.get('sourceNote'): raise ValueError(f'A supplementary passage requires visible sourceNote: {unit_id}')
        english = f'<p class="bilingual-en" lang="en" data-source-translation="en" data-source-sutta="{escape(english_source, quote=True)}">{escape(translation_text(unit["en"]))}</p>'
        chinese = f'<p class="bilingual-zh" lang="zh-Hant" data-source-translation="zh" data-source-sutta="{escape(chinese_source, quote=True)}">{escape(translation_text(unit["zh"]))}</p>'
        if not unit['en'].strip():
            english += '<p class="bilingual-gap" lang="en" data-bilingual-editorial="">Comparison note (not a translation): this English edition has no matching passage here.</p>'
        if not unit['zh'].strip():
            chinese += '<p class="bilingual-zh bilingual-gap" lang="zh-Hant" data-bilingual-editorial="">對照說明（非譯文）：此中譯本未列對應段落。</p>'
        source_note = unit.get('sourceNote')
        editorial = ''
        if source_note:
            text = source_note.get('noteZh') or source_note.get('text') or source_note.get('note') if isinstance(source_note, dict) else source_note
            if text:
                extra = f' <a href="https://suttacentral.net/{escape(english_source, quote=True)}/en/sujato" target="_blank" rel="noopener noreferrer">{escape(label(english_source))} 英譯來源</a>' if english_source != uid else ''
                editorial = f'<p class="bilingual-source-note" data-bilingual-editorial="">對照說明（非譯文）：{escape(text)}{extra}</p>\n'
        rows.append(f'<div class="bilingual-unit" id="{escape(unit_id, quote=True)}" data-pair-id="{escape(unit["id"], quote=True)}">\n{editorial}{english}\n{chinese}\n</div>')
        for item in colophons:
            if item.get('afterUnitId') == unit['id']: rows.append(colophon_html(item))
    for item in colophons:
        if not item.get('afterUnitId'): rows.append(colophon_html(item))
    for note in data.get('notes', []):
        if isinstance(note, dict) and note.get('text'):
            lang = note.get('lang', 'zh'); cls = 'bilingual-zh' if lang.startswith('zh') else 'bilingual-en'
            rows.append(f'<p class="{cls} bilingual-colophon" lang="{escape(lang, quote=True)}">{escape(note["text"])}</p>')
    relation = '<br>'.join(relation_text(c, titles[c['cardId']]) for c in cards)
    supplement_ids = sorted({u.get('enSourceUid', uid) for u in data['units']} - {uid})
    source_variant_note = ''
    if supplement_ids:
        links = '、'.join(f'<a href="https://suttacentral.net/{escape(other, quote=True)}/en/sujato" target="_blank" rel="noopener noreferrer">{escape(label(other))}</a>' for other in supplement_ids)
        source_variant_note = f'<p class="bilingual-source-note" data-bilingual-editorial="">本對照保留 {escape(label(uid))} 英譯；中譯本另列的詳說段，以 {links} 英譯補充對讀，各段標明出處。</p>'
    title_zh = data.get('titleZh', label(uid)); title_en = data.get('titleEn', '')
    return f'''<details class="bilingual-reading" id="{rid}" data-sutta="{escape(uid, quote=True)}">
<summary>中英對照 · {escape(label(uid))}</summary>
<div class="bilingual-reading-body">
<div class="bilingual-heading">
<h4 id="{title_id}">{escape(label(uid))}〈{escape(title_zh)}〉</h4>
<p class="bilingual-relation">{relation}</p>
{source_variant_note}
<p class="bilingual-english-title" lang="en">{escape(title_en)}</p>
<p class="bilingual-attribution">英文：<a href="{escape(en_url, quote=True)}" target="_blank" rel="noopener noreferrer" lang="en">{escape(en_author)} · SuttaCentral</a><br>中文：<a href="{escape(zh_url, quote=True)}" target="_blank" rel="noopener noreferrer">莊春江譯 · {escape(zh_provider)}</a>{backup_link}</p>
<p class="bilingual-attribution bilingual-license">英文：<a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener noreferrer">CC0</a>；中文：<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hant" target="_blank" rel="noopener noreferrer">CC 姓名標示－非商業性－相同方式分享 4.0</a>。<a href="../scripture-bilingual/attribution.html">來源與授權</a></p>
<p class="bilingual-note">英文在上、中文在下，依經義段落對照；兩譯本的分句、重複與省略各自保留。</p>
</div>
<div class="bilingual-toolbar"><button type="button" class="bilingual-toggle" data-bilingual-toggle aria-label="中文對照" aria-pressed="true" aria-controls="{content_id}" hidden><span class="bilingual-toggle-label" aria-hidden="true">隱藏中文</span></button></div>
<div class="bilingual-text" id="{content_id}" role="region" aria-labelledby="{title_id}">
{chr(10).join(rows)}
</div>
</div>
</details>'''


ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 5c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1Z"/><path d="M12 5v15"/></svg>'


def apply_guide_bilingual(document, source_path):
    """Return this guide with reversible local bilingual additions; no other paths change."""
    slug = str(source_path).replace('\\', '/').split('/')[0]
    mapping = load_manifest().get('guides', {}).get(slug)
    if mapping is None: return document
    original = strip_guide_bilingual(document)
    cards = [normalize_card(c) for c in mapping.get('cards', [])]
    mapped = [c for c in cards if c['suttaId'] and not c.get('status', '').startswith('pending') and c.get('publish') is not False]
    if not mapped: return original
    if len({c['cardId'] for c in cards}) != len(cards): raise ValueError(f'Duplicate card mapping in {slug}')
    by_card = {c['cardId']: c for c in mapped}; article_by_id = {}; titles = {}
    for match in ARTICLES.finditer(original):
        attrs = attributes(match[0].split('>', 1)[0] + '>'); cid = attrs.get('id')
        if cid not in by_card: continue
        if cid in article_by_id: raise ValueError(f'Duplicate source card: {slug}/{cid}')
        article_by_id[cid] = match[0]
        heading = re.search(r'<h[2-4]\b[^>]*>(.*?)</h[2-4]\s*>', match[0], re.I | re.S)
        titles[cid] = by_card[cid].get('sourceLabel') or (plain(heading[1]) if heading else cid)
    missing = set(by_card) - set(article_by_id)
    if missing: raise ValueError(f'Missing source cards in {slug}: {sorted(missing)}')
    grouped = {}
    for card in mapped: grouped.setdefault(card['suttaId'], []).append(card)
    datasets = {uid: dataset_for(uid) for uid in grouped}
    first_card = {uid: rows[0]['cardId'] for uid, rows in grouped.items()}
    def inject(match):
        article = match[0]; cid = attributes(article.split('>', 1)[0] + '>').get('id')
        if cid not in by_card: return article
        card = by_card[cid]; uid = card['suttaId']; rid = reader_id(uid)
        action = '本經中英對照' if card['relation'] == 'same' else '南傳中英對照'
        button = f'<a class="source-button source-button--bilingual" href="#{rid}" data-bilingual-open aria-label="{action}：{escape(label(uid), quote=True)}">{ICON}<span>{action}</span></a>'
        button = marked('LINK', cid, button)
        inserted = False
        for opening in re.finditer(r'<div\b[^>]*>', article, re.I):
            if 'source-actions' not in attributes(opening[0]).get('class', '').split(): continue
            end = re.search(r'</div\s*>', article[opening.end():], re.I)
            if end is None: raise ValueError(f'Unclosed source actions: {slug}/{cid}')
            at = opening.end() + end.start(); article = article[:at] + button + article[at:]; inserted = True; break
        if not inserted:
            at = article.lower().rfind('</article'); article = article[:at] + button + article[at:]
        if first_card[uid] == cid:
            at = article.lower().rfind('</article')
            article = article[:at] + marked('READER', uid, render_reader(uid, datasets[uid], grouped[uid], titles)) + article[at:]
        return article
    result = ARTICLES.sub(inject, original)
    assets = f'<link rel="stylesheet" href="../scripture-bilingual/bilingual.css?v={VERSION}">\n<script src="../scripture-bilingual/bilingual.js?v={VERSION}" defer></script>'
    # Keep bilingual assets before the companion guide shell on regeneration.
    # This ordering is the same as a first build, and retains the shell's exact
    # surrounding whitespace for the reversible-insertion assertion below.
    guide_assets = '\n<!-- SZ-GUIDE-READER:ASSETS:START -->'
    if guide_assets in result:
        result, count = re.subn(re.escape(guide_assets), lambda m: marked('ASSETS', slug, assets) + m[0], result, count=1)
    else:
        result, count = re.subn(r'</head\s*>', lambda m: marked('ASSETS', slug, assets) + m[0], result, count=1, flags=re.I)
    if count != 1: raise ValueError(f'Missing guide head: {slug}')
    if strip_guide_bilingual(result) != original: raise AssertionError(f'Bilingual insertion changed original guide content: {slug}')
    # The guide shell is applied only after the bilingual insertion's exact
    # source-preservation assertion, keeping the two owned layers independent.
    from guide_reader import apply_guide_reader
    return apply_guide_reader(result, source_path)


def attribution_document(manifest=None):
    """Create the companion source/rights page from the actually selected datasets."""
    manifest = manifest or load_manifest()
    used = {}
    for slug, guide in manifest.get('guides', {}).items():
        for raw in guide.get('cards', []):
            card = normalize_card(raw)
            if card['suttaId'] and not card.get('status', '').startswith('pending') and card.get('publish') is not False:
                used.setdefault(card['suttaId'], set()).add(slug)
    guide_titles = {Path(row['source_path']).parent.name: row['topic'] for row in json.loads((ROOT / 'docs/seo/seo_pages.json').read_text(encoding='utf-8'))['pages']}
    items = []
    for uid in sorted(used):
        data = dataset_for(uid)
        en_url = source_url(data, 'en', uid, 'sujato'); zh_url = source_url(data, 'zh', uid, 'zhuang')
        info = data.get('sources', {}).get('zh', {}); backup = info.get('backupUrl')
        backup_link = f'／<a href="{escape(backup, quote=True)}">中文公開備份</a>' if backup else ''
        supplement_ids = sorted({u.get('enSourceUid', uid) for u in data['units']} - {uid})
        supplement_link = '；補充英譯：' + '、'.join(f'<a href="https://suttacentral.net/{escape(other, quote=True)}/en/sujato">{escape(label(other))}</a>' for other in supplement_ids) if supplement_ids else ''
        guides = '、'.join(f'<a href="../{escape(slug, quote=True)}/#{reader_id(uid)}">{escape(guide_titles.get(slug, slug))}</a>' for slug in sorted(used[uid]))
        items.append(f'<li id="source-{reader_id(uid)}"><strong>{escape(label(uid))}〈{escape(data.get("titleZh", ""))}〉</strong><br><a href="{escape(en_url, quote=True)}">SuttaCentral 英文</a>／<a href="{escape(zh_url, quote=True)}">莊春江中譯</a>{backup_link}{supplement_link}<br><span class="guide-links">專頁對照：{guides}</span></li>')
    return '''<!doctype html>
<html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>經文中英對照：來源與授權｜SutraZen</title>
<style>:root{font-family:system-ui,-apple-system,"Noto Sans TC",sans-serif;color:#24352d;background:#f7f3e9;line-height:1.8}body{max-width:800px;margin:0 auto;padding:28px 20px 48px}a{color:#234f41;overflow-wrap:anywhere;text-underline-offset:.2em}h1{font-size:1.65rem;line-height:1.5}h2{font-size:1.2rem;margin-top:28px}li{margin-block:18px}.guide-links{font-size:.9rem;color:#526159}a:focus-visible{outline:3px solid #895927;outline-offset:3px}</style></head>
<body><p><a href="../">← 回三十七道品修道地圖</a></p><h1>經文中英對照：來源與授權</h1>
<p>英文由 Bhikkhu Sujato 翻譯，取自 SuttaCentral；中文由莊春江翻譯，依各段所列來源收錄。阿含原卡與南傳對照分別標明，不將不同傳承當作同一譯文。</p>
<h2>英文</h2><p>Bhikkhu Sujato 的英文譯文依 <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0 1.0 Universal</a> 提供。</p>
<h2>中文與段落對照</h2><p>署名：莊春江（<a href="https://agama.buddhason.org/">莊春江工作站</a>）。中文與本版段落對照依 <a href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hant">創用 CC 姓名標示－非商業性－相同方式分享 4.0 國際</a> 分享。</p>
<p>SutraZen 只重排閱讀版面與語義段落，未改寫譯文；各版本的分句、重複與省略各自保留。缺少對應譯段時另列對照說明，不以新譯文補足。英文各段仍保有原 CC0 授權。</p><p>本聲明適用於此中英對照的譯文和排版，網站其餘內容沿用原授權。</p>
<h2>各經來源</h2><ul>''' + '\n'.join(items) + '</ul></body></html>\n'
