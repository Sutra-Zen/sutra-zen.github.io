#!/usr/bin/env python3
"""Check reader corpus fidelity against original guides and archived sources.

Install requirements-sutra-reader.txt, then run this read-only checker.
Print JSON to stdout by default; --output PATH also writes the report.
"""
import argparse
import hashlib
import json
from pathlib import Path
import re
from urllib.parse import urljoin
from lxml import html

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--output', type=Path, help='Also write the JSON report to this path')
args = parser.parse_args()
def read(p): return json.loads((ROOT / p).read_text())
def sha(b): return hashlib.sha256(b).hexdigest()
def text(n):
    parts = [n.text or '']
    for c in n:
        if c.tag == 'br': parts.append('\n')
        elif isinstance(c.tag, str): parts.append(text(c))
        parts.append(c.tail or '')
    return ''.join(parts).strip()

index = read('sutra-reader/data/index.json')
expansions_manifest = read('sutra-reader/bilingual-expansions.json')
exp_rules_by_uid = expansions_manifest.get('expansions', {})
texts = {}
errors = []
counts = {'topics': len(index['topics']), 'sourceCards': 0, 'entriesIncludingExtensions': 0,
          'bilingualDatasets': 0, 'bilingualUnits': 0, 'bilingualExpandedUnits': 0,
          'originalTexts': 0, 'sourceQuotationParagraphs': 0, 'originalColophons': 0}
assert len(index['topics']) == 15
assert [t['number'] for t in index['topics']] == list(range(1, 16))
for key, ref in index['texts'].items():
    p = ref['path'].lstrip('/')
    raw = (ROOT / p).read_bytes()
    assert sha(raw) == ref['sha256'] and len(raw) == ref['bytes'], p
    d = json.loads(raw)
    assert d['version'] == index['version'] == d['contentVersion'], p
    ids = [x['id'] for x in d['paragraphs']]
    assert len(ids) == len(set(ids)), key
    texts[key] = d
    if d['kind'] == 'bilingual':
        for s in d['sources']:
            assert isinstance(s.get('translator'), str) and s['translator']
            assert isinstance(s.get('license'), str) and s['license']
        src = read(d['provenance']['path'])
        body = {p['id']: p for p in d['paragraphs']}
        rules_by_unit = {}
        for r in exp_rules_by_uid.get(d['uid'], []):
            rules_by_unit.setdefault(r['unitId'], []).append(r)
        for unit in src['units']:
            actual_p = body[unit['id']]
            assert actual_p.get('en') == unit.get('en'), (key, unit['id'], 'en')
            expected_zh = unit.get('zh')
            unit_rules = rules_by_unit.get(unit['id'], [])
            for r in unit_rules:
                assert expected_zh and r['find'] in expected_zh, (key, unit['id'], 'expansion rule')
                expected_zh = expected_zh.replace(r['find'], r['replace'], 1)
            assert actual_p.get('zhHant') == expected_zh, (key, unit['id'], 'zhHant')
            if unit_rules:
                assert actual_p.get('expandedFrom'), (key, unit['id'], 'expandedFrom')
                assert actual_p['zhHant'].count('〔') == actual_p['zhHant'].count('〕') > 0, (key, unit['id'], 'brackets')
                counts['bilingualExpandedUnits'] += 1
            for field, value in unit.items():
                if field not in ('zh', 'en'):
                    assert actual_p.get(field) == value, (key, unit['id'], field)
        assert d['sourceDataset'] == {k: v for k, v in src.items() if k != 'units'}, key
        colophons = src.get('paratext', {}).get('colophons', [])
        for c in colophons:
            if not any(c.get(k) for k in ['text', 'zh', 'en']): continue
            actual = body[c['id']]
            for field, value in c.items(): assert actual.get(field) == value, (key, c['id'], field)
            after = c.get('afterUnitId')
            if after: assert ids.index(c['id']) > ids.index(after), (key, c['id'])
        counts['bilingualDatasets'] += 1
        counts['bilingualUnits'] += len(src['units'])
        counts['originalColophons'] += len(colophons)
    elif d['kind'] == 'agama': counts['originalTexts'] += 1

guide_map = read('scripture-bilingual/guide-map.json')['guides']
card_expected = {slug: v['cards'] for slug, v in guide_map.items()}
card_expected['four-truths'] = [
    {'cardId': c} for c in ['ea25-1', 'ma30', 'sa379', 'sn56-11', 'heart-sutra']]
quotation_card_keys = set()
for t in index['topics']:
    counts['entriesIncludingExtensions'] += len(t['entries'])
    variant_ids = [v['textId'] for e in t['entries'] for v in e['variants']]
    assert len(variant_ids) == len(set(variant_ids)), t['id']
    for e in t['entries']:
        for variant in e['variants']:
            assert variant['textId'] in texts
            for k in ['uid', 'kind', 'languages', 'availability']:
                assert variant[k] == texts[variant['textId']][k], (t['id'], e['id'], k)
    if t['id'] == 'city-simile':
        continue
    guide_entries = [e for e in t['entries'] if not e.get('extraEntry')]
    found = [(c, e) for e in guide_entries for c in e['cardIds']]
    assert len(found) == len(card_expected[t['id']]), t['id']
    assert {c for c, e in found} == {x['cardId'] for x in card_expected[t['id']]}, t['id']
    counts['sourceCards'] += len(found)
    html_path = t['id'] + '/index.html'
    doc = html.fromstring((ROOT / html_path).read_bytes())
    for expected in card_expected[t['id']]:
        cid = expected['cardId']
        entry = next(e for c, e in found if c == cid)
        ref = next(r for r in entry['sourceRefs'] if r['cardId'] == cid)
        assert ref['url'] == '/' + t['id'] + '/index.html#' + cid
        if t['id'] != 'four-truths':
            assert next(x for x in entry['relationMappings'] if x['cardId'] == cid) == expected, (t['id'], cid, 'relation')
        else:
            mapping = next(x for x in entry['relationMappings'] if x['cardId'] == cid)
            research = read('four-truths/bilingual/source-research.json')
            refs = {x['guideSourceUid']: x for x in research['parallelRelations']}
            if mapping['sourceUid'] in refs:
                src = refs[mapping['sourceUid']]
                assert mapping['suttaUid'] == src['chosenPaliUid']
                assert mapping['relation'] == 'parallel'
                assert mapping['parallelType'] == src['relationshipType']
                assert mapping['evidenceUrl'] == src['evidenceUrl']
                assert mapping['note'] == src['note']
            elif cid == 'sn56-11':
                assert mapping['suttaUid'] == 'sn56.11' and mapping['relation'] == 'same'
            elif cid == 'heart-sutra':
                assert mapping['suttaUid'] is None and mapping['relation'] == 'none'
                assert mapping['note'] == research['heartSutra']['reason']
        card = doc.get_element_by_id(cid)
        original_links = [(text(link), urljoin('/' + t['id'] + '/', link.get('href')))
                          for link in card.xpath('.//*[contains(concat(" ",normalize-space(@class)," ")," source-actions ")]/a[@href]')
                          if not link.get('href').startswith('#')]
        for label, url in original_links:
            assert any(s['label'] == label and s['url'] == url for s in entry['sources']), (t['id'], cid, url, 'source action')
        paras = []
        for q in card.xpath('.//blockquote[not(ancestor::*[contains(@class,"bilingual")])]'):
            for p in q.xpath('./p') or [q]:
                if text(p): paras.append(text(p))
        relevant = [texts[v['textId']] for v in entry['variants']]
        source_excerpts = [e for d in relevant for e in d.get('provenance', {}).get('sourceExcerpts', [])
                           if e['topicId'] == t['id'] and e['cardId'] == cid]
        if paras:
            assert source_excerpts, (t['id'], cid, 'quotation missing')
            assert any([p['zhHant'] for p in e['paragraphs']] == paras for e in source_excerpts), (t['id'], cid, 'quotation changed')
            metadata = [text(p) for p in card.xpath('./p') if text(p)]
            title = next(text(h) for h in card.xpath('./h2|./h3|./h4'))
            for record in source_excerpts:
                assert record['sourceMetadata'] == metadata, (t['id'], cid, 'source metadata')
                assert record['title'] == title, (t['id'], cid, 'source title')
                assert record['guideSha256'] == sha((ROOT / html_path).read_bytes()), (t['id'], cid, 'source SHA')
            counts['sourceQuotationParagraphs'] += len(paras)
            quotation_card_keys.add(t['id'] + '#' + cid)
        elif not entry['variants']:
            assert entry['availability'] == 'source-only', (t['id'], cid)

def entry(topic, source):
    return next(e for t in index['topics'] if t['id'] == topic for e in t['entries'] if source in e['cardIds'])
assert entry('five-aggregates', 'sa46')['id'] == 'sn22.79'
assert entry('five-aggregates', 'sa55')['cardIds'] == ['sa55', 'sn22-48']
dn2 = entry('four-jhanas', 'dn2')
assert not any(v['kind'] == 'agama' for v in dn2['variants'])
sa322 = entry('six-senses', 'sa322')
assert len(sa322['variants']) == 1 and sa322['variants'][0]['availability'] == 'full'
assert len(texts[sa322['variants'][0]['textId']]['paragraphs']) >= 12 and texts[sa322['variants'][0]['textId']].get('hasExcerptHighlights') is True
four = next(t for t in index['topics'] if t['id'] == 'four-truths')
assert len(four['entries']) == 4
assert len([d for d in texts.values() if d['kind'] == 'bilingual' and d['uid'] in ['sn56.21', 'mn28', 'sn56.11']]) == 3
mn = texts['mn10-bilingual']
dn22 = [p for p in mn['paragraphs'] if p.get('enSourceUid') == 'dn22']
assert len(dn22) == 32 and all(p.get('sourceNote') for p in dn22)
assert any(s.get('role') == 'supplement' and '/dn22/' in s['url'] for s in mn['sources'])
heart = texts['t251-original']
assert len(heart['paragraphs']) == 1, 'Full Heart Sutra must not append repeat source-card excerpts'

# Verify all 57 archived Taishō/CBETA Āgama full-text HTML snapshots and 4-language excerptSpans.
import sys
sys.path.insert(0, str(ROOT / 'sutra-reader/agama'))
from parse_html import parse_agama_html
agama_retrieval = read('sutra-reader/agama/retrieval.json')
agama_counts = {
    'fullArchivedAgamas': len(agama_retrieval['records']),
    'highlightedTexts': 0,
    'highlightedParagraphs': 0,
    'highlightedByField': {'zhHant': 0, 'zhHans': 0, 'en': 0, 'ja': 0},
}
for rec in agama_retrieval['records']:
    uid = rec['uid']
    raw = (ROOT / 'sutra-reader/agama/sources' / (uid + '.html')).read_bytes()
    assert sha(raw) == rec['sha256'], (uid, 'agama html sha256')
    parsed = parse_agama_html(raw, uid)
    d = texts[uid + '-original']
    assert d['availability'] == 'full', uid
    assert [p['zhHant'] for p in d['paragraphs']] == [p['zhHant'] for p in parsed['paragraphs']], (uid, 'agama body mismatch')
    assert d.get('hasExcerptHighlights') is True, (uid, 'missing game excerpt highlights')
for d in texts.values():
    if d.get('hasExcerptHighlights'):
        agama_counts['highlightedTexts'] += 1
    for p in d['paragraphs']:
        if 'excerptSpans' in p:
            agama_counts['highlightedParagraphs'] += 1
            for field in ('zhHant', 'zhHans', 'en', 'ja'):
                body = p.get(field, '')
                spans = p['excerptSpans'].get(field, [])
                if spans:
                    agama_counts['highlightedByField'][field] += 1
                prev = 0
                for sp in spans:
                    assert prev <= sp['start'] < sp['end'] <= len(body), (d['id'], p['id'], field, sp)
                    prev = sp['end']

# Compare the entire official Japanese body directly with archived HTML. Only
# reference anchors and Unicode whitespace are excluded, not any scripture.
ja_manifest = read('sutra-reader/japanese/manifest.json')
norm = lambda s: re.sub(r'\s+', '', s)
ja_counts = {'editions': len(ja_manifest['editions']), 'extraEditions': 2, 'bodyParagraphsAndHeadings': 0,
             'footerParagraphs': 0, 'rubyMarks': 0, 'pinnedRepository': 0,
             'officialApiSnapshot': 0, 'originalWitnessPending': len(ja_manifest['originalWitnessPending'])}
for uid, edition in ja_manifest['editions'].items():
    source = edition['source']
    raw = (ROOT / source['rawSourcePath']).read_bytes()
    assert sha(raw) == source['sha256'], uid
    if source['sourceKind'] == 'official-api-snapshot':
        api = (ROOT / source['apiResponsePath']).read_bytes()
        assert sha(api) == source['apiResponseSha256'], uid
        assert json.loads(api)['root_text']['text'].encode() == raw, uid
        ja_counts['officialApiSnapshot'] += 1
    else:
        assert source['revision'] and source['repositoryPath'], uid
        ja_counts['pinnedRepository'] += 1
    article = html.fromstring(raw).get_element_by_id(uid)
    for anchor in article.xpath('.//a[contains(concat(" ",normalize-space(@class)," ")," ref ")]'):
        anchor.drop_tree()
    body = [''.join(p.itertext()).strip() for p in article.xpath('.//*[self::p or self::h2 or self::h3 or self::h4 or self::h5 or self::h6][not(ancestor::header) and not(ancestor::footer)]')]
    body = [p for p in body if p]
    d = read(edition['path'])
    assert d['sources'] == [source], (uid, 'Japanese source metadata')
    assert texts[d['id']]['sources'] == d['sources'], (uid, 'normalized Japanese source metadata')
    assert [norm(p) for p in body] == [norm(p['ja']) for p in d['paragraphs']], uid
    assert d['sources'][0]['translator'] and d['sources'][0]['license'] == 'CC BY-NC-ND 3.0', uid
    assert d['alignment']['verified'] is False, uid
    for paragraph in d['paragraphs']:
        fragment = html.fragment_fromstring('<span>' + paragraph['jaRuby'] + '</span>')
        for rt in fragment.xpath('.//rt|.//rp'): rt.drop_tree()
        assert ''.join(fragment.itertext()) == paragraph['ja'], (uid, paragraph['id'])
        ja_counts['rubyMarks'] += len(fragment.xpath('.//ruby'))
    footer = [''.join(p.itertext()).strip() for p in article.xpath('.//footer/p')]
    assert [norm(p) for p in footer] == [norm(p['ja']) if isinstance(p, dict) else norm(p) for p in d['paratext']['footer']], uid
    ja_counts['bodyParagraphsAndHeadings'] += len(body)
    ja_counts['footerParagraphs'] += len(footer)
# Also verify jaRuby integrity for extra-source Japanese editions (SN 12.15, SN 35.245)
for extra_ja in ('sn12.15-ja-kansai', 'sn35.245-ja-kansai'):
    d = texts[extra_ja]
    for paragraph in d['paragraphs']:
        if paragraph.get('jaRuby'):
            fragment = html.fragment_fromstring('<span>' + paragraph['jaRuby'] + '</span>')
            for rt in fragment.xpath('.//rt|.//rp'): rt.drop_tree()
            assert ''.join(fragment.itertext()) == paragraph['ja'], (extra_ja, paragraph['id'])
            ja_counts['rubyMarks'] += len(fragment.xpath('.//ruby'))
for pending in ja_manifest['originalWitnessPending']:
    original = texts[pending['textId']]
    assert [p['id'] for p in original['paragraphs']] == pending['baseParagraphIds']
    assert pending['statusModernJapanese'] == 'translation-preparing'
    assert pending['japaneseAuthorityOriginalReference']['isModernJapaneseTranslation'] is False

result={'status':'pass','version':index['version'],'counts':counts,
        'agamaFullText':agama_counts,
        'japanese':ja_counts,
        'specialCases':{'SA46_SN22.79':'two distinct texts, parallel mapping retained',
                        'SA55_SN22.48':'merged source-card aliases, body shared',
                        'DN2':'bilingual / Japanese only; no invented Agama',
                        'SA322':'full Taisho Agama discourse with game-excerpt underline spans; relation none retained',
                        'FourTruths':'five cards, four entries, three complete bilingual datasets',
                        'MN10':'59 original units, 18 colophons, 32 explicitly attributed DN22 English supplements'},
        'limitations':['Checks retained source character and metadata fidelity, not independent philological certification of every existing guide quotation.',
                       'Japanese independent check verifies archived official source HTML and authority metadata; network retrieval research is preserved separately by Japanese corpus agent.',
                       'No browser, physical device, PWA installation or publication claim in this static audit.'],
        'inputIndexSha256':sha((ROOT/'sutra-reader/data/index.json').read_bytes()),
        'auditScriptSha256':sha(Path(__file__).read_bytes())}
report = json.dumps(result,ensure_ascii=False,indent=2) + '\n'
if args.output:
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(report, encoding='utf-8')
print(report, end='')
