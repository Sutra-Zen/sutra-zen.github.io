#!/usr/bin/env python3
"""Build/check the fourteen guide language controls and current book covers."""
import argparse
from guide_reader import ROOT, load_assets, apply_guide_reader


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='Fail when a guide needs regeneration')
    parser.add_argument('--guide', action='append', help='Only process these topic slugs')
    args = parser.parse_args()
    manifest = load_assets()
    if manifest is None:
        raise SystemExit('Missing guide-book-assets.json; build the approved current-art map first')
    guides = args.guide or list(manifest['books'])
    changed = []
    for slug in guides:
        if slug not in manifest['books']:
            raise ValueError(f'Unknown guide topic: {slug}')
        path = ROOT / slug / 'index.html'
        current = path.read_text(encoding='utf-8')
        result = apply_guide_reader(current, f'{slug}/index.html')
        if apply_guide_reader(result, f'{slug}/index.html') != result:
            raise AssertionError(f'Guide reader injection is not idempotent: {slug}')
        if result != current:
            changed.append(slug)
            if not args.check:
                path.write_text(result, encoding='utf-8')
    if args.check and changed:
        raise SystemExit('Stale guide reader shell: ' + ', '.join(changed))
    print(f'Guide reader shell: {len(guides)} pages; {len(changed)} '+('stale; check OK' if args.check else 'updated'))


if __name__ == '__main__':
    main()
