#!/usr/bin/env python3
"""Build the scripture reader from the selected, checked-in guide sources only.

No network, generated translations, picture-book narration, or positional alignment.
Install scripts/requirements-sutra-reader.txt, then run with --check in CI.
"""
from __future__ import annotations
import argparse
import copy
import hashlib
import json
import re
import sys
from collections import defaultdict
from pathlib import Path
from urllib.parse import urljoin

from lxml import html
from opencc import OpenCC

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'sutra-reader/agama'))
from parse_html import (  # noqa: E402
    annotate_en_excerpt_spans,
    annotate_excerpt_spans,
    annotate_ja_excerpt_spans,
    parse_agama_html,
    sync_bilingual_excerpt_spans,
)

DATA = ROOT / 'sutra-reader/data'
REPORT = ROOT / 'docs/reader'
CC = OpenCC('t2s')
LANGS = ('zh-Hant', 'zh-Hans', 'en', 'ja')
EXTENDED = {'t1558+t1542', 'paper', 'bhavanakrama'}
# These local quotations retain their discourse opening and closing; no missing
# text has been supplied. Other Āgama discourses are loaded in full from the
# pinned Taishō/CBETA snapshots in sutra-reader/agama/sources/.
COMPLETE_INLINE = {'ea25.1', 'sa46', 'sa41', 'sa55', 't251',
                   'sa298', 'sa45', 'sa285', 'sa287', 'sa289', 'sa291',
                   'sa292', 'sa360', 'sa468'}
CONVERSION = {
    'engine': 'opencc-python-reimplemented', 'version': '0.1.7', 'configuration': 't2s',
    'notice': {
        'zh-Hant': '簡體為 OpenCC 字形轉換顯示版，未另作翻譯；可切回原繁體底本。',
        'zh-Hans': '简体为 OpenCC 字形转换显示版，未另作翻译；可切回原繁体底本。',
        'en': 'Simplified Chinese is an OpenCC character-converted display; the original Traditional Chinese is retained.',
        'ja': '簡体字は OpenCC による字体変換表示です。繁体字の原文も確認できます。'
    }
}
TERM_REVIEW = {'五蘊': '五蕴', '阿含': '阿含', '般若': '般若', '菩薩': '菩萨',
               '涅槃': '涅槃', '舍利弗': '舍利弗', '阿難': '阿难', '憍陳如': '憍陈如',
               '四聖諦': '四圣谛', '闡陀': '阐陀', '無常': '无常', '閡': '阂'}


def jread(path):
    return json.loads((ROOT / path).read_text(encoding='utf-8'))


def encode(value):
    return (json.dumps(value, ensure_ascii=False, indent=2) + '\n').encode()


def digest(value):
    return hashlib.sha256(value).hexdigest()


def norm(value):
    return re.sub(r'\s', '', value)


def display(node):
    """Keep every authored character; only turn HTML br into its display break."""
    if node.tag is html.etree.Comment:
        return ''
    value = node.text or ''
    for child in node:
        if child.tag == 'br':
            value += '\n'
        elif isinstance(child.tag, str):
            value += display(child)
        value += child.tail or ''
    return value.strip()


def local_url(value, topic):
    return urljoin('/' + topic + '/', value)


def number(uid):
    m = re.fullmatch(r'(sa|ma|ea|da|sn|mn|dn|an|ud)(\d.*)', uid)
    if m:
        return m[1].upper() + ' ' + m[2].replace('-', '–')
    return 'T 251' if uid == 't251' else uid


def titles(zh, en=None, ja=None):
    return {'zh-Hant': zh, 'zh-Hans': CC.convert(zh), 'en': en or zh, 'ja': ja or zh}


def load_catalog():
    source = (ROOT / 'play/collection/catalog.js').read_text()
    catalog = json.loads(source.split('export const CATALOG = ', 1)[1].split(';', 1)[0])
    ui_source = (ROOT / 'game_antigravity/ui-translations.js').read_text()
    translations = json.loads(ui_source.split('export const UI_TRANSLATIONS = ', 1)[1].rsplit(';', 1)[0])
    for item in catalog:
        item['localizedTitle'] = {'zh-Hant': item['title'], **translations[item['title']]}
    return catalog


def four_truths_mappings():
    research = jread('four-truths/bilingual/source-research.json')
    refs = {r['guideSourceUid']: r for r in research['parallelRelations']}
    result = []
    for card_id, uid in [('ea25-1', 'ea25.1'), ('ma30', 'ma30'), ('sa379', 'sa379'),
                         ('sn56-11', 'sn56.11'), ('heart-sutra', 't251')]:
        ref = refs.get(uid)
        chosen = ref['chosenPaliUid'] if ref else uid if uid == 'sn56.11' else None
        result.append({'guide': 'four-truths', 'cardId': card_id, 'sourceUid': uid,
                       'suttaUid': chosen, 'suttaId': chosen,
                       'relation': 'parallel' if ref else 'same' if chosen else 'none',
                       'parallelType': ref['relationshipType'] if ref else None,
                       'evidenceUrl': ref['evidenceUrl'] if ref else
                           'https://suttacentral.net/sn56.11/zh/zhuang' if chosen else None,
                       'note': ref['note'] if ref else
                           '同一南傳經的英文與莊春江中文。' if chosen else research['heartSutra']['reason'],
                       'sourceResearch': 'four-truths/bilingual/source-research.json'})
    return result


def extract_cards(catalog, mappings):
    cards, inputs = [], {}
    for topic in catalog:
        path = topic['id'] + '/index.html'
        raw = (ROOT / path).read_bytes()
        inputs[path] = digest(raw)
        doc = html.fromstring(raw)
        actual = doc.xpath('//article[contains(concat(" ", normalize-space(@class), " "), " source-entry ") or contains(concat(" ", normalize-space(@class), " "), " sutra-card ")]')
        by_id = {c.get('id'): c for c in actual}
        expected = mappings[topic['id']]
        assert set(by_id) == {m['cardId'] for m in expected}, (topic['id'], set(by_id))
        for mapping in expected:
            node = by_id[mapping['cardId']]
            headings = node.xpath('./h2|./h3|./h4')
            assert headings, (path, mapping['cardId'])
            quotes = node.xpath('.//blockquote[not(ancestor::*[contains(@class,"bilingual")])]')
            paragraphs = []
            for qi, quote in enumerate(quotes, 1):
                children = quote.xpath('./p') or [quote]
                for pi, p in enumerate(children, 1):
                    text = display(p)
                    if text:
                        paragraphs.append({'id': f'{mapping["sourceUid"]}-{topic["id"]}-q{qi:02d}-p{pi:03d}',
                                           'zhHant': text,
                                           'sourceLocator': f'{path}#{mapping["cardId"]} blockquote[{qi}] p[{pi}]'})
            sources = []
            for link in node.xpath('.//*[contains(concat(" ", normalize-space(@class), " "), " source-actions ")]/a[@href]'):
                if link.get('href', '').startswith('#'):
                    continue
                sources.append({'label': display(link), 'url': local_url(link.get('href'), topic['id']),
                                'role': 'annotation' if 'annotation' in link.get('class', '') else 'original'})
            sources.append({'label': 'SutraZen · ' + topic['title'],
                            'url': '/' + path + '#' + mapping['cardId'], 'role': 'guide'})
            metadata = [display(n) for n in node.xpath('./p') if display(n)]
            cards.append({'topicId': topic['id'], 'cardId': mapping['cardId'],
                          'sourceUid': mapping['sourceUid'], 'mapping': mapping,
                          'title': display(headings[0]), 'paragraphs': paragraphs,
                          'sources': sources, 'sourceMetadata': metadata,
                          'guidePath': path, 'guideSha256': inputs[path],
                          'extension': mapping['sourceUid'] in EXTENDED})
    return cards, inputs


def source_list(dataset):
    result = []
    for lang, source in dataset.get('sources', {}).items():
        if not isinstance(source, dict):
            continue
        lic = dataset.get('licenses', {}).get(lang, {})
        author = dataset.get('authors', {}).get(lang, '')
        if isinstance(author, dict):
            author = author.get('name', author.get('uid', ''))
        author = source.get('author') or lic.get('author') or author
        if isinstance(author, dict):
            author = author.get('name', '')
        result.append({'label': source.get('label') or author or number(dataset['id']),
                       'url': source.get('displayUrl') or source.get('pageUrl') or source.get('url') or '',
                       'translator': author, 'language': lang,
                       'license': source.get('license') or lic.get('spdx') or lic.get('license') or '',
                       'licenseUrl': lic.get('url', ''), 'provenance': source})
    supplemental = dataset.get('supplementalSources', [])
    if isinstance(supplemental, dict):
        supplemental = supplemental.values()
    for source in supplemental:
        if isinstance(source, dict):
            result.append({'label': 'DN 22 · Bhikkhu Sujato', 'url': source.get('displayUrl') or source.get('url') or 'https://suttacentral.net/dn22/en/sujato',
                           'translator': 'Bhikkhu Sujato', 'license': 'CC0-1.0', 'language': 'en', 'role': 'supplement', 'provenance': source})
    return result


def converted(paragraph):
    p = copy.deepcopy(paragraph)
    if p.get('zhHant'):
        p['zhHans'] = CC.convert(p['zhHant'])
    return p


def apply_bilingual_expansions(uid, paragraphs, expansions_manifest):
    """Apply auditable verbatim Zhuang Chunjiang expansions from bilingual-expansions.json."""
    rules = (expansions_manifest or {}).get('expansions', {}).get(uid) or []
    if not rules:
        return None
    by_id = {p['id']: p for p in paragraphs}
    expanded_units = set()
    for r in rules:
        p = by_id[r['unitId']]
        zh = p.get('zhHant') or ''
        assert r['find'] in zh, (uid, r['unitId'], 'expansion find mismatch', r['find'])
        p['zhHant'] = zh.replace(r['find'], r['replace'], 1)
        p['zhHans'] = CC.convert(p['zhHant'])
        prev_from = p.get('expandedFrom')
        new_from = r['expandedFrom']
        if prev_from:
            parts = [x.strip() for x in prev_from.split(',')]
            for item in [x.strip() for x in new_from.split(',')]:
                if item and item not in parts:
                    parts.append(item)
            p['expandedFrom'] = ', '.join(parts)
        else:
            p['expandedFrom'] = new_from
        expanded_units.add(r['unitId'])
    return {
        'expanded': True,
        'count': len(expanded_units),
        'ruleCount': len(rules),
        'notice': copy.deepcopy(expansions_manifest['notice']),
    }


def bilingual_text(path, excerpts, expansions_manifest=None, book_zh=None, book_en=None):
    d = jread(path)
    paragraphs = []
    for unit in d['units']:
        p = {k: copy.deepcopy(v) for k, v in unit.items() if k != 'zh'}
        if unit.get('zh') is not None:
            p['zhHant'] = unit['zh']
        paragraphs.append(converted(p))
    # Colophons are original paratext, not substitute scripture. Preserve stable
    # IDs and the original insertion point, including one-sided colophons.
    colophons = d.get('paratext', {}).get('colophons', [])
    for i, raw in enumerate(colophons, 1):
        p = {**copy.deepcopy(raw), 'id': raw.get('id', f'{d["id"]}-colophon-{i:03d}'), 'kind': 'colophon'}
        lang = raw.get('language', raw.get('lang', 'zh'))
        if raw.get('text'):
            p['en' if lang == 'en' else 'zhHant'] = raw['text']
        for langkey, field in [('zh', 'zhHant'), ('en', 'en')]:
            if raw.get(langkey):
                p[field] = raw[langkey]
        if not any(p.get(k) for k in ('zhHant', 'en')):
            continue
        p = converted(p)
        after = raw.get('afterUnitId')
        if after:
            at = next((i + 1 for i, u in enumerate(paragraphs) if u['id'] == after), len(paragraphs))
            while at < len(paragraphs) and paragraphs[at].get('afterUnitId') == after:
                at += 1
            paragraphs.insert(at, p)
        else:
            paragraphs.append(p)
    assert d['units'] and any(p.get('en') or p.get('zhHant') for p in paragraphs)
    # Apply auditable Zhuang Chunjiang abbreviation expansions BEFORE excerpt span matching
    # so newly expanded 〔……〕 core dharma lists are seamlessly underlined too!
    expansion_meta = apply_bilingual_expansions(d['id'], paragraphs, expansions_manifest)
    zh_hl = annotate_excerpt_spans(paragraphs, excerpts, book_zh_excerpts=book_zh, allow_full_card_fallback=True)
    en_hl = annotate_en_excerpt_spans(paragraphs, book_en or [])
    sync_hl = sync_bilingual_excerpt_spans(paragraphs)
    highlighted = sum(1 for p in paragraphs if p.get('excerptSpans'))
    res = {'id': d['id'] + '-bilingual', 'uid': d['id'], 'kind': 'bilingual',
           'title': titles(d.get('titleZh', number(d['id'])), d.get('titleEn'), d.get('titleJa')),
           'number': number(d['id']), 'availability': 'full',
           'languages': [l for l, k in [('zh-Hant','zhHant'), ('zh-Hans','zhHans'), ('en','en')]
                         if any(p.get(k, '').strip() for p in paragraphs)],
           'paragraphs': paragraphs, 'sources': source_list(d),
           'hasExcerptHighlights': highlighted > 0,
           'conversion': CONVERSION, 'sourceDataset': {k: v for k, v in d.items() if k != 'units'},
           'provenance': {'path': path, 'sha256': digest((ROOT / path).read_bytes()),
                          'sourceExcerpts': excerpts}}
    if d.get('paratext', {}).get('footer'):
        res['paratext'] = {'footer': copy.deepcopy(d['paratext']['footer'])}
    if expansion_meta:
        res['abbreviationExpansion'] = expansion_meta
    return res


def original_text(uid, cards, agama_sources=None, book_zh=None):
    readable = [c for c in cards if c['paragraphs']]
    if not readable:
        return None
    source_excerpts = [excerpt(c) for c in cards]
    agama_rec = (agama_sources or {}).get(uid)
    if agama_rec:
        raw_path = ROOT / 'sutra-reader/agama/sources' / (uid + '.html')
        raw_bytes = raw_path.read_bytes()
        assert digest(raw_bytes) == agama_rec['sha256'], (uid, 'archived agama HTML sha256 mismatch')
        parsed = parse_agama_html(raw_bytes, uid)
        paragraphs = [converted(p) for p in parsed['paragraphs']]
        highlighted = annotate_excerpt_spans(
            paragraphs, source_excerpts,
            book_zh_excerpts=book_zh, allow_full_card_fallback=True,
        )
        readable.sort(key=lambda c: sum(len(p['zhHant']) for p in c['paragraphs']), reverse=True)
        chosen = readable[0]
        result = {
            'id': uid + '-original', 'uid': uid,
            'kind': 'agama', 'title': titles(chosen['title'], number(uid), number(uid)),
            'number': number(uid), 'languages': ['zh-Hant', 'zh-Hans'],
            'availability': 'full',
            'hasExcerptHighlights': highlighted > 0,
            'paragraphs': paragraphs,
            'sources': unique_sources([s for c in cards for s in c['sources']]),
            'conversion': CONVERSION,
            'provenance': {
                'extraction': 'Complete Classical Chinese (Taishō/CBETA) discourse parsed from pinned SuttaCentral sc-data HTML; original guide-card excerpts preserved in sourceExcerpts and underlined in-text.',
                'coverageBasis': 'Complete Taishō/CBETA canonical discourse from pinned sc-data snapshot.',
                'fullTextSource': {
                    'rawSourcePath': 'sutra-reader/agama/sources/' + uid + '.html',
                    'sha256': agama_rec['sha256'],
                    'bytes': agama_rec['bytes'],
                    'repository': agama_rec['repository'],
                    'revision': agama_rec['revision'],
                    'repositoryPath': agama_rec['repositoryPath'],
                    'rawUrl': agama_rec['rawUrl'],
                    'pageUrl': agama_rec['pageUrl'],
                    'provider': agama_rec['provider'],
                },
                'sourceExcerpts': source_excerpts,
            },
        }
        if parsed['footer']:
            result['paratext'] = {'footer': parsed['footer']}
        return result

    # Prefer the complete local transcription, otherwise the longest local
    # excerpt. Keep every other exact card quotation in provenance. When an
    # excerpt adds characters not present in that transcription, show it as a
    # separately identified excerpt rather than silently dropping it.
    readable.sort(key=lambda c: (uid in COMPLETE_INLINE and norm(''.join(p['zhHant'] for p in c['paragraphs'])).startswith(('如是我聞', '聞如是')),
                                 sum(len(p['zhHant']) for p in c['paragraphs'])), reverse=True)
    chosen = readable[0]
    paragraphs = []
    body = ''
    for ci, card in enumerate(readable):
        if ci and uid in COMPLETE_INLINE:
            continue  # Alternate card quotations remain exact provenance, not a repeated coda.
        text = norm(''.join(p['zhHant'] for p in card['paragraphs']))
        if ci and text in norm(body):
            continue
        for p in card['paragraphs']:
            if ci and norm(p['zhHant']) in norm(body):
                continue
            item = converted({**p, 'sourceCard': card['topicId'] + '#' + card['cardId'],
                              'excerptGroup': card['topicId'] + '#' + card['cardId']})
            paragraphs.append(item)
            body += item['zhHant']
    assert paragraphs
    highlighted = annotate_excerpt_spans(
        paragraphs, source_excerpts,
        book_zh_excerpts=book_zh,
        allow_full_card_fallback=(uid in COMPLETE_INLINE),
    )
    return {'id': uid + '-original', 'uid': uid,
            'kind': 'agama', 'title': titles(chosen['title'], number(uid), number(uid)),
            'number': number(uid), 'languages': ['zh-Hant', 'zh-Hans'],
            'availability': 'full' if uid in COMPLETE_INLINE else 'excerpt',
            'hasExcerptHighlights': highlighted > 0,
            'paragraphs': paragraphs, 'sources': unique_sources([s for c in cards for s in c['sources']]),
            'conversion': CONVERSION,
            'provenance': {'extraction': 'Original inline scripture blockquotes from selected guide cards; HTML br to line breaks; no rewriting.',
                           'coverageBasis': 'Complete selected local transcription with discourse opening/closing, or complete T251 text.' if uid in COMPLETE_INLINE else 'Only the selected guide quotations are present; no full-text claim.',
                           'sourceExcerpts': source_excerpts}}


def unique_sources(sources):
    result, seen = [], set()
    for source in sources:
        key = (source['url'], source.get('label'))
        if key not in seen:
            seen.add(key)
            result.append(source)
    return result


def excerpt(c):
    return {k: copy.deepcopy(c[k]) for k in ('topicId', 'cardId', 'sourceUid', 'title', 'paragraphs',
                                             'sources', 'sourceMetadata', 'guidePath', 'guideSha256')}


def variant(text, relation='same'):
    return {k: text[k] for k in ('id', 'kind', 'title', 'number', 'availability', 'languages')} | {
        'textId': text['id'], 'uid': text['uid'], 'relation': relation,
        'path': '/sutra-reader/data/texts/' + text['id'] + '.json',
        'japanese': text.get('japanese'), 'alignment': text.get('alignment')}


def _norm_uid(u):
    return re.sub(r'[-–]', '.', (u or '').strip().lower())


def _book_quotes_for(book_excerpts, parallel_excerpts, uid, topics_and_uids, lang):
    """Collect (topic_id, quote_text) pairs from book-excerpts.json + parallel-excerpts.json matching uid/paired uids.
    Falls back to all quotes in the topic when specific-uid quotes are absent for that lang."""
    topic_map = (book_excerpts or {}).get('topics', {})
    targeted = []
    broad = []
    seen_t, seen_b = set(), set()
    p_rec = (parallel_excerpts or {}).get('byUid', {}).get(uid)
    if p_rec:
        p_topic = p_rec.get('topicId', '')
        for qtext in p_rec.get(lang, []):
            qtext = (qtext or '').strip()
            if not qtext:
                continue
            key = (p_topic, qtext)
            if key not in seen_t:
                seen_t.add(key)
                targeted.append(key)
            if key not in seen_b:
                seen_b.add(key)
                broad.append(key)
    for topic_id, related_uids in topics_and_uids.items():
        norm_rel = {_norm_uid(u) for u in related_uids if u}
        for item in topic_map.get(topic_id, {}).get(lang, []):
            qtext = (item.get('text') or '').strip()
            if not qtext:
                continue
            quids = {_norm_uid(u) for u in (item.get('uids') or []) if u}
            key = (topic_id, qtext)
            if key not in seen_b:
                seen_b.add(key)
                broad.append(key)
            if (not quids) or (quids & norm_rel):
                if key not in seen_t:
                    seen_t.add(key)
                    targeted.append(key)
    return targeted, broad


def _extra_original_text(rel_path, book_zh, fallback_topic):
    d = jread(rel_path)
    paragraphs = []
    for p in d['paragraphs']:
        item = {k: copy.deepcopy(v) for k, v in p.items() if k != 'excerptSpans'}
        paragraphs.append(converted(item))
    d['paragraphs'] = paragraphs
    # Pass a synthetic full-card record only if book_zh fails to find any match
    fallback_ex = [{'topicId': fallback_topic, 'paragraphs': [{'zhHant': p['zhHant']} for p in paragraphs if p.get('zhHant')]}]
    highlighted = annotate_excerpt_spans(
        paragraphs, fallback_ex,
        book_zh_excerpts=book_zh,
        allow_full_card_fallback=True,
    )
    d['hasExcerptHighlights'] = highlighted > 0
    d['conversion'] = CONVERSION
    d.setdefault('provenance', {})['extraSourcePath'] = rel_path
    d['provenance']['extraSourceSha256'] = digest((ROOT / rel_path).read_bytes())
    return d


def build():
    for original, expected in TERM_REVIEW.items():
        assert CC.convert(original) == expected, (original, CC.convert(original), expected)
    catalog = load_catalog()
    covers = jread('guide-book-assets.json')
    assert set(covers['books']) == {book['id'] for book in catalog}
    raw_map = jread('scripture-bilingual/guide-map.json')
    mappings = {k: v['cards'] for k, v in raw_map['guides'].items()}
    mappings['four-truths'] = four_truths_mappings()
    cards, inputs = extract_cards(catalog, mappings)
    for dependency in [
        'scripts/build-sutra-reader.py',
        'scripts/requirements-sutra-reader.txt',
        'guide-book-assets.json',
        'play/collection/catalog.js',
        'game_antigravity/ui-translations.js',
        'four-truths/bilingual/source-research.json',
        'sutra-reader/agama/parse_html.py',
        'sutra-reader/bilingual-expansions.json',
        'sutra-reader/book-excerpts.json',
        'sutra-reader/parallel-excerpts.json',
    ]:
        inputs[dependency] = digest((ROOT / dependency).read_bytes())
    inputs['scripture-bilingual/guide-map.json'] = digest((ROOT / 'scripture-bilingual/guide-map.json').read_bytes())
    expansions_manifest = jread('sutra-reader/bilingual-expansions.json')
    book_excerpts = jread('sutra-reader/book-excerpts.json')
    parallel_excerpts = jread('sutra-reader/parallel-excerpts.json')

    agama_retrieval_path = ROOT / 'sutra-reader/agama/retrieval.json'
    agama_sources = {}
    if agama_retrieval_path.exists():
        agama_retrieval = json.loads(agama_retrieval_path.read_text(encoding='utf-8'))
        inputs['sutra-reader/agama/retrieval.json'] = digest(agama_retrieval_path.read_bytes())
        for rec in agama_retrieval.get('records', []):
            uid = rec['uid']
            agama_sources[uid] = rec
            src_rel = f'sutra-reader/agama/sources/{uid}.html'
            inputs[src_rel] = digest((ROOT / src_rel).read_bytes())

    by_uid = defaultdict(list)
    # Track which topics and paired UIDs each text UID belongs to (for targeted picture-book quote lookup)
    uid_context = defaultdict(lambda: defaultdict(set))
    for c in cards:
        by_uid[c['sourceUid']].append(c)
        suid = c['sourceUid']
        puid = c['mapping'].get('suttaUid')
        tid = c['topicId']
        pair = {u for u in (suid, puid, c['cardId']) if u}
        uid_context[suid][tid].update(pair)
        if puid:
            uid_context[puid][tid].update(pair)
    # Register extra-source topic contexts
    uid_context['sa301']['twelve-links'].update({'sa301', 'sn12.15', 'sn12-15'})
    uid_context['sn12.15']['twelve-links'].update({'sa301', 'sn12.15', 'sn12-15'})
    uid_context['sa1175']['city-simile'].update({'sa1175', 'sn35.245', 'sn35-245'})
    uid_context['sn35.245']['city-simile'].update({'sa1175', 'sn35.245', 'sn35-245'})

    texts = {}
    for uid, selected in by_uid.items():
        if all(c['mapping'].get('suttaUid') == uid for c in selected) and uid not in EXTENDED:
            continue  # Same southern discourse: one full bilingual edition.
        zh_targeted, zh_broad = _book_quotes_for(book_excerpts, parallel_excerpts, uid, uid_context[uid], 'zh-Hant')
        text = original_text(uid, selected, agama_sources, book_zh=zh_targeted)
        if text and not text.get('hasExcerptHighlights') and zh_broad != zh_targeted:
            text = original_text(uid, selected, agama_sources, book_zh=zh_broad)
        if text:
            texts[text['id']] = text

    selected_pali = sorted({c['mapping']['suttaUid'] for c in cards if c['mapping'].get('suttaUid')})
    for uid in selected_pali:
        path = ('four-truths/bilingual/' if uid in ('sn56.11', 'sn56.21', 'mn28') else 'scripture-bilingual/data/') + uid + '.json'
        inputs[path] = digest((ROOT / path).read_bytes())
        # Pass all guide cards referencing this Pāli sutta (either direct same-uid OR paired Āgama parallel)
        direct_excerpts = [excerpt(c) for c in cards if c['mapping'].get('suttaUid') == uid and c['sourceUid'] == uid]
        zh_t, zh_b = _book_quotes_for(book_excerpts, parallel_excerpts, uid, uid_context[uid], 'zh-Hant')
        en_t, en_b = _book_quotes_for(book_excerpts, parallel_excerpts, uid, uid_context[uid], 'en')
        text = bilingual_text(
            path, direct_excerpts,
            expansions_manifest=expansions_manifest,
            book_zh=zh_t, book_en=en_t,
        )
        # If targeted quotes didn't find any EN or ZH match (e.g. picture book quoted a sibling sutta in same topic),
        # retry with topic-broad quotes so valid shared passages are still matched cleanly.
        if not text.get('hasExcerptHighlights') and (zh_b != zh_t or en_b != en_t):
            text = bilingual_text(
                path, direct_excerpts,
                expansions_manifest=expansions_manifest,
                book_zh=zh_b, book_en=en_b,
            )
        texts[text['id']] = text

    # Build extra-source texts (SA 301 / SN 12.15 under twelve-links; SA 1175 / SN 35.245 under city-simile)
    extra_defs = [
        ('sa301', 'sutra-reader/extra-sources/sa301-original.json', 'agama', 'twelve-links'),
        ('sn12.15', 'sutra-reader/extra-sources/sn12.15.json', 'bilingual', 'twelve-links'),
        ('sn12.15', 'sutra-reader/extra-sources/sn12.15-ja-kansai.json', 'japanese', 'twelve-links'),
        ('sa1175', 'sutra-reader/extra-sources/sa1175-original.json', 'agama', 'city-simile'),
        ('sn35.245', 'sutra-reader/extra-sources/sn35.245.json', 'bilingual', 'city-simile'),
        ('sn35.245', 'sutra-reader/extra-sources/sn35.245-ja-kansai.json', 'japanese', 'city-simile'),
    ]
    ja_editions = {}
    for uid, rel_path, kind, topic_id in extra_defs:
        inputs[rel_path] = digest((ROOT / rel_path).read_bytes())
        if kind == 'agama':
            zh_t, zh_b = _book_quotes_for(book_excerpts, parallel_excerpts, uid, uid_context[uid], 'zh-Hant')
            text = _extra_original_text(rel_path, zh_t or zh_b, topic_id)
            texts[text['id']] = text
        elif kind == 'bilingual':
            zh_t, zh_b = _book_quotes_for(book_excerpts, parallel_excerpts, uid, uid_context[uid], 'zh-Hant')
            en_t, en_b = _book_quotes_for(book_excerpts, parallel_excerpts, uid, uid_context[uid], 'en')
            text = bilingual_text(
                rel_path, [],
                expansions_manifest=expansions_manifest,
                book_zh=zh_t or zh_b, book_en=en_t or en_b,
            )
            if not text.get('hasExcerptHighlights'):
                text = bilingual_text(
                    rel_path, [],
                    expansions_manifest=expansions_manifest,
                    book_zh=zh_b, book_en=en_b,
                )
            texts[text['id']] = text
        elif kind == 'japanese':
            text = jread(rel_path)
            for p in text['paragraphs']:
                p.pop('excerptSpans', None)
            ja_t, ja_b = _book_quotes_for(book_excerpts, parallel_excerpts, uid, uid_context[uid], 'ja')
            hl = annotate_ja_excerpt_spans(text['paragraphs'], ja_t)
            if not hl and ja_b != ja_t:
                hl = annotate_ja_excerpt_spans(text['paragraphs'], ja_b)
            text['hasExcerptHighlights'] = hl > 0
            texts[text['id']] = text
            ja_editions[uid] = text

    ja_manifest_path = ROOT / 'sutra-reader/japanese/manifest.json'
    ja_manifest = {}
    if ja_manifest_path.exists():
        ja_manifest = json.loads(ja_manifest_path.read_text())
        inputs['sutra-reader/japanese/manifest.json'] = digest(ja_manifest_path.read_bytes())
        for uid, edition in ja_manifest.get('editions', {}).items():
            if uid not in selected_pali and uid not in by_uid:
                continue
            path = edition['path']
            text = jread(path)
            assert text['paragraphs'] and any(p.get('ja', '').strip() for p in text['paragraphs'])
            for p in text['paragraphs']:
                p.pop('excerptSpans', None)
            text['number'] = number(uid)
            text['title'] = titles(text.get('title', {}).get('ja', number(uid)), number(uid), text.get('title', {}).get('ja', number(uid)))
            text['japanese'] = {'verified': True, 'alignedEnglish': bool(text.get('alignment', {}).get('verified'))}
            text['availability'] = edition['availability']
            text['languages'] = ['ja']
            ja_t, ja_b = _book_quotes_for(book_excerpts, parallel_excerpts, uid, uid_context[uid], 'ja')
            hl = annotate_ja_excerpt_spans(text['paragraphs'], ja_t)
            if not hl and ja_b != ja_t:
                hl = annotate_ja_excerpt_spans(text['paragraphs'], ja_b)
            text['hasExcerptHighlights'] = hl > 0
            texts[text['id']] = text
            ja_editions[uid] = text
            inputs[path] = digest((ROOT / path).read_bytes())

    original_ja_pending = {x['textId']: x for x in ja_manifest.get('originalWitnessPending', [])}
    topics = []
    for book in catalog:
        entries = []
        grouped = {}
        for c in [c for c in cards if c['topicId'] == book['id']]:
            mapping = c['mapping']
            key = mapping.get('suttaUid') or c['sourceUid']
            if key not in grouped:
                entry = {'id': key, 'sourceUid': c['sourceUid'], 'title': titles(c['title'], number(key), number(key)),
                         'number': number(c['sourceUid']), 'cardIds': [], 'sourceRefs': [],
                         'relationMappings': [], 'variants': [], 'sources': [], 'extension': c['extension']}
                grouped[key] = entry
                entries.append(entry)
            entry = grouped[key]
            entry['cardIds'].append(c['cardId'])
            entry['sourceRefs'].append({'topicId': c['topicId'], 'cardId': c['cardId'], 'sourceUid': c['sourceUid'],
                                        'url': '/' + c['guidePath'] + '#' + c['cardId']})
            entry['relationMappings'].append(copy.deepcopy(mapping))
            entry['sources'] = unique_sources(entry['sources'] + c['sources'])
            for text_id, rel in [(c['sourceUid'] + '-original', 'same'),
                                 ((mapping.get('suttaUid') or '') + '-bilingual', mapping['relation'])]:
                if text_id in texts and not any(v['textId'] == text_id for v in entry['variants']):
                    entry['variants'].append(variant(texts[text_id], rel))
            if key in ja_editions and not any(v['kind'] == 'japanese' for v in entry['variants']):
                entry['variants'].append(variant(ja_editions[key], mapping['relation']))
        if book['id'] == 'twelve-links':
            entries.append({
                'id': 'sn12.15',
                'sourceUid': 'sa301',
                'title': {
                    'zh-Hant': '《雜阿含經》第301經／《相應部》12.15〈迦旃延氏經〉',
                    'zh-Hans': CC.convert('《雜阿含經》第301經／《相應部》12.15〈迦旃延氏經〉'),
                    'en': 'SN 12.15 · Advice to Kaccānagotta (SA 301 Parallel)',
                    'ja': '相応部12.15「カッチャーナゴッタの経」（雑阿含経 第301経）',
                },
                'number': 'SA 301 / SN 12.15',
                'cardIds': ['sn12-15'],
                'sourceRefs': [],
                'relationMappings': [],
                'variants': [
                    variant(texts['sa301-original'], 'same'),
                    variant(texts['sn12.15-bilingual'], 'parallel'),
                    variant(texts['sn12.15-ja-kansai'], 'parallel'),
                ],
                'sources': unique_sources(texts['sa301-original']['sources'] + texts['sn12.15-bilingual']['sources']),
                'extension': False,
                'extraEntry': True,
            })
        # Keep original recensions before their southern translations in the
        # version picker, independently of which source card was listed first.
        for entry in entries:
            entry['variants'].sort(key=lambda v: {'agama': 0, 'bilingual': 1, 'japanese': 2}[v['kind']])
            entry['availability'] = 'full' if any(v['availability'] == 'full' for v in entry['variants']) else 'excerpt' if entry['variants'] else 'source-only'
            entry['excerpt'] = entry['availability'] == 'excerpt'
            entry['japaneseAvailability'] = 'full' if any(v['kind'] == 'japanese' for v in entry['variants']) else 'preparing'
            entry['originalJapanesePending'] = [copy.deepcopy(original_ja_pending[v['textId']]) for v in entry['variants'] if v['textId'] in original_ja_pending]
            for v in entry['variants']:
                if v['textId'] in original_ja_pending:
                    v['japaneseAvailability'] = 'preparing'
        topics.append({'id': book['id'], 'title': book['localizedTitle'], 'number': book['number'],
                       'image': covers['books'][book['id']]['image'],
                       'imageWidth': covers['books'][book['id']]['width'], 'imageHeight': covers['books'][book['id']]['height'],
                       'guideUrl': '/' + book['id'] + '/', 'entries': entries})

    # Topic 15: The Mind City · Simile of the Border City (SA 1175 / SN 35.245)
    city_entry = {
        'id': 'sn35.245',
        'sourceUid': 'sa1175',
        'title': {
            'zh-Hant': '《雜阿含經》第1175經／《相應部》35.245〈如緊叔迦經〉（城喻經）',
            'zh-Hans': CC.convert('《雜阿含經》第1175經／《相應部》35.245〈如緊叔迦經〉（城喻經）'),
            'en': 'SN 35.245 · The Simile of the Parrot Tree (SA 1175 Parallel)',
            'ja': '相応部35.245「キンスカの経」（雑阿含経 第1175経 並行）',
        },
        'number': 'SA 1175 / SN 35.245',
        'cardIds': ['sn35-245'],
        'sourceRefs': [],
        'relationMappings': [],
        'variants': [
            variant(texts['sa1175-original'], 'same'),
            variant(texts['sn35.245-bilingual'], 'parallel'),
            variant(texts['sn35.245-ja-kansai'], 'parallel'),
        ],
        'sources': unique_sources(texts['sa1175-original']['sources'] + texts['sn35.245-bilingual']['sources']),
        'extension': False,
        'extraEntry': True,
        'availability': 'full',
        'excerpt': False,
        'japaneseAvailability': 'full',
        'originalJapanesePending': [],
    }
    topics.append({
        'id': 'city-simile',
        'title': {
            'zh-Hant': '心靈城池 城喻經',
            'zh-Hans': '心灵城池 城喻经',
            'en': 'The Mind City · Simile of the Border City',
            'ja': '心の城・城喩経（キンスカの経）',
        },
        'number': 15,
        'image': '/sutra-reader/covers/city-simile.webp',
        'imageWidth': 320,
        'imageHeight': 432,
        'guideUrl': '/game_antigravity/city.html',
        'entries': [city_entry],
    })

    version = 'reader-' + digest(encode(inputs))[:16]
    output = {}
    text_manifest = {}
    for text_id, text in sorted(texts.items()):
        text['version'] = version
        text['contentVersion'] = version
        content = encode(text)
        output[DATA / 'texts' / (text_id + '.json')] = content
        text_manifest[text_id] = {'path': '/sutra-reader/data/texts/' + text_id + '.json', 'sha256': digest(content), 'bytes': len(content)}
    index = {'schemaVersion': 1, 'version': version, 'topics': topics, 'texts': text_manifest,
             'conversion': CONVERSION, 'sourceManifest': inputs}
    output[DATA / 'index.json'] = encode(index)
    coverage = coverage_report(index, texts, cards)
    coverage['originalWitnessPending'] = ja_manifest.get('originalWitnessPending', [])
    coverage['originalScriptureJapanesePendingCount'] = sum(t['kind'] == 'agama' and t['uid'] not in EXTENDED for t in texts.values())
    output[REPORT / 'coverage.json'] = encode(coverage)
    output[REPORT / 'COVERAGE.md'] = markdown_report(coverage).encode()
    return output, index, texts


def coverage_report(index, texts, cards):
    topics = []
    for topic in index['topics']:
        entries = [e for e in topic['entries'] if not e['extension']]
        extensions = [e for e in topic['entries'] if e['extension']]
        counts = {key: sum(e['availability'] == key for e in entries) for key in ['full', 'excerpt', 'source-only']}
        counts['japaneseFull'] = sum(e['japaneseAvailability'] == 'full' for e in entries)
        counts['japanesePreparing'] = len(entries) - counts['japaneseFull']
        counts['extensions'] = len(extensions)
        details = []
        for e in topic['entries']:
            details.append({'id': e['id'], 'title': e['title']['zh-Hant'], 'cardIds': e['cardIds'],
                            'availability': e['availability'], 'extension': e['extension'],
                            'japaneseAvailability': e['japaneseAvailability'],
                            'variants': [{'textId': v['textId'], 'uid': v['uid'], 'kind': v['kind'], 'availability': v['availability'],
                                          'paragraphCount': len(texts[v['textId']]['paragraphs'])} for v in e['variants']],
                            'relations': e['relationMappings']})
        topics.append({'id': topic['id'], 'title': topic['title']['zh-Hant'], 'sourceCards': sum(c['topicId'] == topic['id'] for c in cards),
                       'scriptureEntries': len(entries), 'counts': counts, 'entries': details})
    missing = []
    for topic in index['topics']:
        for e in topic['entries']:
            if e['japaneseAvailability'] != 'preparing' or e['extension']:
                continue
            bases = [v for v in e['variants'] if v['kind'] == 'bilingual'] or e['variants'][:1]
            for base in bases:
                t = texts[base['textId']]
                missing.append({'topicId': topic['id'], 'entryId': e['id'], 'uid': t['uid'],
                                'baseTextId': t['id'], 'paragraphIds': [p['id'] for p in t['paragraphs']],
                                'sourceRefs': e['sourceRefs'], 'reason': 'No verified full modern Japanese edition in the selected local corpus.'})
    return {'schemaVersion': 1, 'version': index['version'],
            'scope': 'All fourteen picture-book guide topics (plus SA 301 / SN 12.15) and fifteenth Mind City topic (SA 1175 / SN 35.245).',
            'sourceCardCount': len(cards), 'topicCount': len(topics), 'textCount': len(texts),
            'bilingualTextCount': sum(t['kind'] == 'bilingual' for t in texts.values()),
            'japaneseTextCount': sum(t['kind'] == 'japanese' for t in texts.values()),
            'japaneseEnglishAlignedTextCount': sum(t.get('japanese', {}).get('alignedEnglish', False) for t in texts.values()),
            'topics': topics, 'japanesePending': missing, 'conversion': {**CONVERSION, 'reviewedTerms': TERM_REVIEW},
            'preservation': {'bilingual': 'All original unit IDs, characters, single-sided omissions, source mappings, supplementary source IDs, notes, licenses and paratext retained. Auditable Zhuang Chunjiang abbreviation expansions are marked in 〔 〕 with expandedFrom provenance. Colophons appear at their original afterUnitId when supplied.',
                             'original': 'Every canonical Āgama discourse is presented in full (from verified local transcriptions or pinned Taishō/CBETA HTML snapshots). Original guide-card quotations and DOM locators are retained in provenance and underlined in-text via excerptSpans. No picture-book narration is used.',
                             'full': 'Full bilingual datasets are the previously audited complete datasets; all canonical Chinese Āgama discourses and T 251 are full texts with game-related excerpts underlined across all four UI languages. Only the Kongō-ji academic citation (anban) and treatise extensions remain labeled excerpt.',
                             'japanese': 'Only verified official full modern Japanese editions are readable. No inferred paragraph alignment with English; missing translations remain in the catalog.'}}


def markdown_report(report):
    rows = ['# 純粹讀經來源涵蓋表', '', f'資料版本：`{report["version"]}`。十五主題（十四專頁 {report["sourceCardCount"]} 張原來源卡，另含《雜阿含301／相應部12.15》與〈心靈城池・城喻經〉《雜阿含1175／相應部35.245》）全部納入；同經卡片合併目錄、保留原卡及關係證據。', '',
            '所有正經漢譯阿含經皆收錄大正藏／CBETA 核實全文，並於四語正文以底線標示本主題繪本與遊戲對應節錄段落；中英白話部分「（中略）」核心法數已依莊春江同部前經原譯句補全並以〔 〕與 `expandedFrom` 標示；僅《安般守意經》金剛寺學術引文及延伸論書維持節錄標示。日譯不以繪本字幕替代。', '',
            '| 主題 | 原卡 | 選經 | 全文 | 節錄 | 僅來源 | 現代日譯全文 | 日譯待備 | 延伸 |',
            '| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |']
    for t in report['topics']:
        c=t['counts']
        rows.append(f'| {t["title"]} | {t["sourceCards"]} | {t["scriptureEntries"]} | {c["full"]} | {c["excerpt"]} | {c["source-only"]} | {c["japaneseFull"]} | {c["japanesePreparing"]} | {c["extensions"]} |')
    rows += ['', f'共用正文 {report["textCount"]} 份：完整南傳中英 {report["bilingualTextCount"]} 篇、完整現代日譯 {report["japaneseTextCount"]} 篇。已核實日英同段對齊 {report["japaneseEnglishAlignedTextCount"]} 篇。日譯原段落無相同 Bilara ID，因此不按序號硬配。', '',
             f'另有 {report.get("originalScriptureJapanesePendingCount", 0)} 份實際漢譯經文底本尚未取得可核實的現代日語全文。上表日譯全文為該條目已核實的南傳平行／同經日譯，不能當作原阿含的日譯。每條目的 `originalJapanesePending`、本報告 `originalWitnessPending` 保留各漢譯底本與權威來源查核結果；SAT 漢文原典不標作現代日文。', '',
             '## 來源與重跑', '', '正文由 `python3 -B scripts/build-sutra-reader.py` 從既有專頁原文、本地對讀 JSON、`sutra-reader/extra-sources/`、`sutra-reader/bilingual-expansions.json`、`sutra-reader/book-excerpts.json` 及固定提交之 `sutra-reader/agama/sources/` 大正藏漢譯原文擷取。依 `scripts/requirements-sutra-reader.txt` 安裝建置依賴；`--check` 驗證可重現。執行時只讀本站靜態 JSON。', '',
             '- 十三專頁以 `scripture-bilingual/guide-map.json` 的每張卡為索引，四聖諦獨立來源研究及三份 JSON 另行納入；另納入《雜阿含301／相應部12.15》與第十五主題〈心靈城池・城喻經〉。',
             '- 原文、題記、省略、單邊缺段、MN10 內 DN22 英文補讀的逐段出處及既有授權全部保留；中英白話補全處均保留於 `bilingual-expansions.json` 並以〔 〕與 `expandedFrom` 標記。來源關係逐卡保留 same、parallel、related、none 及原有詳細證據；不依主題猜配。',
             '- 漢譯阿含經皆收錄大正藏／CBETA 核實全文，並保留原來源卡精確節錄與 DOM 定位於 `provenance.sourceExcerpts`，同時於繁、簡、英、日四語正文中以底線標示繪本／遊戲相關節錄段落。相同 UID 共用一份正文。直接南傳經卡只提供既有完整中英版，不重列同經節錄版。',
             '- 論書、研究論文列延伸資料；《心經》按原經名呈現。《安般守意經》金剛寺版仍以其實際經名列為漢譯節錄。',
             '- 簡體僅為 OpenCC 0.1.7 `t2s` 字形轉換顯示；繁體原字永遠保留。術語抽核記於 `coverage.json`，不是新增核定譯文。', '', '## 逐篇版本', '']
    for t in report['topics']:
        rows.extend(['### '+t['title'], ''])
        for e in t['entries']:
            versions='；'.join(v['uid']+' '+('漢譯' if v['kind']=='agama' else '中英' if v['kind']=='bilingual' else '現代日譯')+' '+('全文' if v['availability']=='full' else '節錄') for v in e['variants']) or '僅來源'
            rows.append('- '+e['title']+('【延伸資料】' if e['extension'] else '')+'：'+versions+'。原卡 '+', '.join(e['cardIds'])+'。'+('日譯準備中。' if e['japaneseAvailability']=='preparing' else ''))
        rows.append('')
    rows += ['## 日譯待備底本', '', '完整待譯經號、底本正文 ID、穩定段落 ID 與原始來源列於 `coverage.json` 的 `japanesePending` 與 `originalWitnessPending`；同一經跨主題共用底本。尚未核實的草稿不當作正式經文上線。', '']
    return '\n'.join(rows)


def validate(index, texts):
    assert len(index['topics']) == 15
    assert [t['number'] for t in index['topics']] == list(range(1, 16))
    expansions_manifest = jread('sutra-reader/bilingual-expansions.json')
    exp_rules_by_uid = expansions_manifest.get('expansions', {})
    for text in texts.values():
        ids = [p['id'] for p in text['paragraphs']]
        assert len(ids) == len(set(ids)), (text['id'], 'duplicate paragraphs')
        assert any(any(p.get(k, '').strip() for k in ['zhHant','zhHans','en','ja']) for p in text['paragraphs'])
        if text['kind'] == 'bilingual':
            src = jread(text['provenance']['path'])
            by_id = {p['id']: p for p in text['paragraphs']}
            rules_by_unit = defaultdict(list)
            for r in exp_rules_by_uid.get(text['uid'], []):
                rules_by_unit[r['unitId']].append(r)
            for u in src['units']:
                p = by_id[u['id']]
                assert p.get('en') == u.get('en'), (text['id'], u['id'], 'changed en scripture')
                expected_zh = u.get('zh')
                for r in rules_by_unit.get(u['id'], []):
                    assert expected_zh and r['find'] in expected_zh, (text['id'], u['id'], 'bad expansion rule')
                    expected_zh = expected_zh.replace(r['find'], r['replace'], 1)
                assert p.get('zhHant') == expected_zh, (text['id'], u['id'], 'changed zh scripture')
                if rules_by_unit.get(u['id']):
                    assert p.get('expandedFrom'), (text['id'], u['id'], 'missing expandedFrom')
                    assert p['zhHant'].count('〔') == p['zhHant'].count('〕') > 0, (text['id'], u['id'], 'unbalanced 〔〕')
                for k, v in u.items():
                    if k not in ('zh', 'en'):
                        assert p.get(k) == v, (text['id'], u['id'], k)
        for p in text['paragraphs']:
            if p.get('zhHant'):
                assert p['zhHans'] == CC.convert(p['zhHant'])
            if 'excerptSpans' in p:
                for field in ('zhHant', 'zhHans', 'en', 'ja'):
                    body = p.get(field, '')
                    prev_end = 0
                    for sp in p['excerptSpans'].get(field, []):
                        assert prev_end <= sp['start'] < sp['end'] <= len(body), (text['id'], p['id'], field, sp)
                        prev_end = sp['end']
    mn = texts['mn10-bilingual']
    assert len([p for p in mn['paragraphs'] if p.get('enSourceUid') == 'dn22']) == 32
    for topic in index['topics']:
        seen = set()
        for e in topic['entries']:
            for v in e['variants']:
                assert v['textId'] not in seen, (topic['id'], v['textId'], 'duplicate reader entry')
                seen.add(v['textId'])
                assert v['textId'] in texts
    assert next(t for t in index['topics'] if t['id'] == 'four-jhanas')['entries'][0]['variants'][0]['kind'] == 'bilingual'
    sa322 = next(e for t in index['topics'] if t['id'] == 'six-senses' for e in t['entries'] if e['sourceUid'] == 'sa322')
    assert len(sa322['variants']) == 1 and sa322['variants'][0]['kind'] == 'agama' and sa322['variants'][0]['availability'] == 'full'


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check',action='store_true')
    args=parser.parse_args()
    output,index,texts=build()
    validate(index,texts)
    stale=[]
    for path,content in output.items():
        if args.check:
            if not path.exists() or path.read_bytes()!=content:
                stale.append(str(path.relative_to(ROOT)))
        else:
            path.parent.mkdir(parents=True,exist_ok=True)
            path.write_bytes(content)
    unexpected=set((DATA/'texts').glob('*.json'))-{p for p in output if p.parent==DATA/'texts'}
    stale += [str(p.relative_to(ROOT))+' (unreferenced)' for p in sorted(unexpected)]
    if stale:
        raise SystemExit('Reader data out of date: '+', '.join(stale))
    print(f'{"Checked" if args.check else "Built"} {len(index["topics"])} topics, {sum(len(t["entries"]) for t in index["topics"])} entries, {len(texts)} shared texts; {index["version"]}')

if __name__=='__main__':
    main()
