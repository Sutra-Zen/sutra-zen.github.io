#!/usr/bin/env python3
"""Build/check the shared static bilingual readers on the thirteen topic guides."""
import argparse
import json
from guide_bilingual import ROOT, load_manifest, apply_guide_bilingual, attribution_document


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true')
    parser.add_argument('--guide', action='append', help='Only process these guide slugs')
    parser.add_argument('--allow-pending', action='store_true', help='Development only: render finished cards while named source reviews are pending')
    args = parser.parse_args()
    manifest = load_manifest(); guides = args.guide or list(manifest.get('guides', {}))
    pending = [(slug, card['cardId']) for slug in guides for card in manifest['guides'][slug].get('cards', []) if card.get('status', '').startswith('pending') or card.get('publish') is False]
    if pending and not args.allow_pending: raise SystemExit(f'Unfinished bilingual sources cannot publish: {pending}')
    readers = 0
    for slug in guides:
        if slug not in manifest['guides']: raise ValueError(f'Guide not in bilingual manifest: {slug}')
        path = ROOT / slug / 'index.html'; current = path.read_text(encoding='utf-8')
        result = apply_guide_bilingual(current, f'{slug}/index.html')
        if args.check:
            if result != current: raise SystemExit(f'Stale bilingual guide: {slug}')
        elif result != current: path.write_text(result, encoding='utf-8')
        readers += result.count('class="bilingual-reading"')
    attribution_path = ROOT / 'scripture-bilingual/attribution.html'
    attribution = attribution_document(manifest)
    if args.check:
        if not attribution_path.exists() or attribution_path.read_text(encoding='utf-8') != attribution: raise SystemExit('Stale bilingual source attribution page')
    elif not attribution_path.exists() or attribution_path.read_text(encoding='utf-8') != attribution:
        attribution_path.write_text(attribution, encoding='utf-8')
    print(f'Shared bilingual guides: {len(guides)} pages, {readers} distinct reader instances, {len(pending)} pending cards; '+('check OK' if args.check else 'built'))


if __name__ == '__main__': main()
