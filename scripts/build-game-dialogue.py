#!/usr/bin/env python3
"""Build the game adapter from the author's byte-preserved 78-event handoff.

This adapter does not grant book access or write progress. Runtime presentation
rules follow the author's latest request; archival fields remain in dialogue.json.
"""
import argparse
import hashlib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'play/story/dialogue.json'
CORRECTIONS = ROOT / 'play/story/dialogue-place-updates.json'
OUTPUT = ROOT / 'play/story/handoff.js'
ORIGINAL_SHA256 = '4ba48943f8de5bb9626ba12362e7e2e647772a61b310a407234c02d54a29b0a0'
BOOK_IDS = [
    'four-truths', 'five-aggregates', 'six-senses', 'twelve-links',
    'eightfold-path', 'four-purities-six-recollections', 'mindfulness',
    'right-effort', 'anapana', 'iddhipada', 'four-jhanas',
    'five-roots-powers', 'seven-factors', 'four-fruits-ten-fetters',
]
ACTORS = {
    None: None, '小貓': 'traveler', '波旬': 'mara', '兔子': 'rabbit',
    '五蓋眾-貪欲': 'desire', '五蓋眾-瞋恚': 'anger',
    '五蓋眾-惛沉': 'sloth', '五蓋眾-掉悔': 'restlessness',
    '五蓋眾-疑': 'doubt',
}
ENDING_IDS = [
    'four-fruits-ten-fetters.ending-mara.02',
    'four-fruits-ten-fetters.ending-path.01',
    'four-fruits-ten-fetters.ending-train.01',
    'four-fruits-ten-fetters.ending-verse.01',
]
ENDING_TRIGGER_ID = 'four-fruits-ten-fetters.ending-mara.01'
LEGACY_EVENT_IDS = {
    'train-desires': 'prologue.crawl.04',
    'train-breathless': 'prologue.crawl.05',
    'arrival-at-wheel': 'four-truths.enter.01',
    'doubt-at-ruins': 'four-truths.doubt-at-gate.01',
    'doubt-detour': 'four-truths.doubt-at-gate.02',
    'first-book-insight': 'four-truths.return-wisdom.01',
    'doubt-escapes': 'four-truths.doubt-retreat.02',
    'doubt-recedes': 'four-truths.doubt-retreat.01',
    'toward-aggregates-lake': 'four-truths.exit.01',
    'mara-watches': 'four-truths.exit.02',
}


def normalize_text(text):
    # The author separately required human pronouns for these personified NPCs.
    # Preserve every other character, punctuation mark and authored paragraph.
    return text.replace('牠', '他') if isinstance(text, str) else ''


def build():
    raw = SOURCE.read_bytes()
    assert hashlib.sha256(raw).hexdigest() == ORIGINAL_SHA256, 'Original handoff changed; explicitly review before updating its provenance.'
    source = json.loads(raw)
    assert len(source) == 78
    assert sum(row['口白'] is not None for row in source) == 76
    events = []
    for row in source:
        stage = row['場次'].split(' ', 1)[0]
        assert re.fullmatch(r'\d{2}\.\d{2}\.\d{2}', stage), stage
        chapter, position, _ = map(int, stage.split('.'))
        event_id = row['事件 ID']
        if chapter == 0:
            phase = 'prologue' if len(events) < 3 else 'train'
        elif event_id in ENDING_IDS:
            phase = 'ending'
        else:
            phase = 'entry' if position < 20 else 'outro'
        button = row['按鈕']
        # Historical "/ X back to map" notation names two controls, not one label.
        if button:
            button = button.split('／', 1)[0]
        if event_id == ENDING_TRIGGER_ID:
            button = '觀看結局'
        events.append({
            'id': event_id,
            'stage': stage,
            'actorId': ACTORS[row['說話者']],
            'text': normalize_text(row['口白']),
            'button': button,
            'sourceButton': row['按鈕'],
            'type': row['類型'],
            'condition': row['播放條件'],
            'setting': row['對話場景'],
            'source': row['繪本依據'],
            'bookId': BOOK_IDS[chapter - 1] if chapter else None,
            'phase': phase,
            'silent': row['口白'] is None,
            'presentation': 'flow' if row['口白'] is None else phase if chapter == 0 or phase == 'ending' else 'map',
            'allowMapReturn': phase != 'ending' and event_id != ENDING_TRIGGER_ID,
        })
    # Keep the author's original handoff immutable. Later approved place-name
    # and dialogue edits are explicit before/after presentation-only patches.
    corrections_raw = CORRECTIONS.read_bytes()
    corrections = json.loads(corrections_raw)
    assert corrections['schema'] == 1
    assert corrections['originalSourceSHA256'] == ORIGINAL_SHA256
    allowed_fields = {'text', 'button', 'sourceButton', 'setting', 'condition'}
    events_by_id = {event['id']: event for event in events}
    patched = set()
    for patch in corrections['events']:
        event_id = patch['eventId']
        assert event_id in events_by_id and event_id not in patched
        assert patch['before'].keys() == patch['after'].keys()
        assert set(patch['after']) <= allowed_fields
        event = events_by_id[event_id]
        for field, before in patch['before'].items():
            assert event[field] == before, f'Approved dialogue base changed: {event_id}.{field}'
            assert isinstance(patch['after'][field], str)
        event.update(patch['after'])
        patched.add(event_id)
    additions = corrections.get('additions', [])
    for item in additions:
        after_id = item['afterEventId']
        idx = next((i for i, ev in enumerate(events) if ev['id'] == after_id), None)
        assert idx is not None, f'Unknown afterEventId: {after_id}'
        added = {k: v for k, v in item.items() if k != 'afterEventId'}
        assert added['id'] not in events_by_id, f'Duplicate added event: {added["id"]}'
        assert re.fullmatch(r'\d{2}\.\d{2}\.\d{2}', added['stage']), added['stage']
        events.insert(idx + 1, added)
        events_by_id[added['id']] = added
    expected_total = 78 + len(additions)
    assert len({event['id'] for event in events}) == expected_total
    assert [event['stage'] for event in events] == sorted(event['stage'] for event in events)
    assert all(event['id'].startswith(('prologue.', *BOOK_IDS)) for event in events)
    flows = {book_id: {'entry': [], 'outro': []} for book_id in BOOK_IDS}
    for event in events:
        if event['phase'] in ('entry', 'outro'):
            flows[event['bookId']][event['phase']].append(event['id'])
    expected_chapter_events = 69 + sum(1 for item in additions if item.get('phase') in ('entry', 'outro'))
    assert sum(len(flow['entry']) + len(flow['outro']) for flow in flows.values()) == expected_chapter_events
    by_id = {event['id']: event for event in events}
    assert all(event_id in by_id for event_id in LEGACY_EVENT_IDS.values())
    assert flows['four-fruits-ten-fetters']['outro'][-1] == ENDING_TRIGGER_ID
    assert by_id[ENDING_TRIGGER_ID]['button'] == '觀看結局'
    assert not by_id[ENDING_TRIGGER_ID]['allowMapReturn']
    js = '// Generated by scripts/build-game-dialogue.py; original handoff is dialogue.json.\n'
    js += '// Presentation metadata only: these events never grant reading/completion rights.\n'
    js += 'export const DIALOGUE_SOURCE_SHA256 = ' + json.dumps(ORIGINAL_SHA256) + ';\n'
    js += 'export const DIALOGUE_CORRECTIONS_SHA256 = ' + json.dumps(hashlib.sha256(corrections_raw).hexdigest()) + ';\n'
    js += 'const freeze = value => { if (value && typeof value === "object") { Object.values(value).forEach(freeze); Object.freeze(value); } return value; };\n'
    js += 'export const DIALOGUE_EVENTS = freeze(' + json.dumps(events, ensure_ascii=False, indent=2) + ');\n'
    js += 'export const EVENT_BY_ID = Object.freeze(Object.fromEntries(DIALOGUE_EVENTS.map(event => [event.id, event])));\n'
    js += 'export const BOOK_FLOWS = freeze(' + json.dumps(flows, ensure_ascii=False, indent=2) + ');\n'
    js += "export const PROLOGUE_EVENTS = Object.freeze(DIALOGUE_EVENTS.filter(event => event.phase === 'prologue'));\n"
    js += "export const TRAIN_EVENTS = Object.freeze(DIALOGUE_EVENTS.filter(event => event.phase === 'train'));\n"
    js += "export const ENDING_EVENTS = Object.freeze(DIALOGUE_EVENTS.filter(event => event.phase === 'ending'));\n"
    js += 'export const ENDING_TRIGGER_ID = ' + json.dumps(ENDING_TRIGGER_ID) + ';\n'
    js += 'export const LEGACY_EVENT_IDS = freeze(' + json.dumps(LEGACY_EVENT_IDS, ensure_ascii=False, indent=2) + ');\n'
    return js, flows


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    js, flows = build()
    if args.check:
        assert OUTPUT.read_text() == js, 'Run scripts/build-game-dialogue.py to regenerate.'
    else:
        OUTPUT.write_text(js)
    print(f'{78 + len(json.loads(CORRECTIONS.read_bytes()).get("additions", []))} compiled events / 78 original + {len(json.loads(CORRECTIONS.read_bytes()).get("additions", []))} additions / 14 book flows / 4 ending events')
    print(json.dumps({book: {phase: len(ids) for phase, ids in flow.items()} for book, flow in flows.items()}, ensure_ascii=False))


if __name__ == '__main__':
    main()
