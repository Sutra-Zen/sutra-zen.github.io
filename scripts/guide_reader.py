"""Surgical guide controls/cover augmentation; scripture/source HTML stays intact."""
from pathlib import Path
from html import escape, unescape
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit
import json
import re

ROOT = Path(__file__).resolve().parents[1]
ASSETS_PATH = ROOT / 'guide-book-assets.json'
VERSION = 'guide-reader-20261212-2'
ASSET_START = '<!-- SZ-GUIDE-READER:ASSETS:START -->'
ASSET_END = '<!-- SZ-GUIDE-READER:ASSETS:END -->'
LANGUAGE_START = '<!-- SZ-GUIDE-READER:LANGUAGE:START -->'
LANGUAGE_END = '<!-- SZ-GUIDE-READER:LANGUAGE:END -->'
ATTRIBUTES = re.compile(r'''([^\s=<>/]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))''')


def attributes(tag):
    return {match[1].lower(): unescape(next(value for value in match.groups()[1:] if value is not None)) for match in ATTRIBUTES.finditer(tag)}


def set_attribute(tag, name, value):
    """Replace one attribute without normalizing other markup or text."""
    encoded = escape(str(value), quote=True)
    pattern = re.compile(r'(\s+' + re.escape(name) + r'''\s*=\s*)(?:"[^"]*"|'[^']*'|[^\s>]+)''', re.I)
    result, count = pattern.subn(lambda match: match[1] + '"' + encoded + '"', tag)
    if count > 1:
        raise ValueError(f'Duplicate {name} attribute')
    if count:
        return result
    end = re.search(r'\s*/?>$', tag)
    if end is None:
        raise ValueError('Unclosed HTML tag')
    return tag[:end.start()] + f' {name}="{encoded}"' + tag[end.start():]


def marked_block(start, end, content):
    return start + '\n' + content + '\n' + end


def replace_owned_block(document, start, end, content, insert):
    block = marked_block(start, end, content)
    pattern = re.compile(re.escape(start) + r'.*?' + re.escape(end), re.S)
    result, count = pattern.subn(lambda _: block, document)
    if count > 1:
        raise ValueError(f'Duplicate owned guide block: {start}')
    return result if count else insert(document, '\n' + block + '\n')


def load_assets():
    if not ASSETS_PATH.exists():
        return None
    data = json.loads(ASSETS_PATH.read_text(encoding='utf-8'))
    if not isinstance(data.get('books'), dict):
        raise ValueError('guide-book-assets.json must contain a books object')
    return data


def language_url(reader):
    parts = urlsplit(unescape(reader))
    if parts.scheme or parts.netloc:
        raise ValueError('Guide book reader routes must remain local')
    query = [(key, value) for key, value in parse_qsl(parts.query, keep_blank_values=True) if key != 'lang']
    query.append(('lang', 'zh-Hant'))
    return urlunsplit((parts.scheme, parts.netloc, parts.path, urlencode(query), parts.fragment))


def insert_before_head_end(document, block):
    result, count = re.subn(r'</head\s*>', lambda match: block + match[0], document, count=1, flags=re.I)
    if count != 1:
        raise ValueError('Missing guide head')
    return result


def insert_header_control(document, block):
    for match in re.finditer(r'<header\b[^>]*>.*?</header\s*>', document, re.I | re.S):
        opening = match[0].split('>', 1)[0] + '>'
        if 'guide-header' not in attributes(opening).get('class', '').split():
            continue
        header = match[0]
        inner = re.search(r'<div\b[^>]*>', header, re.I)
        if inner is None or 'guide-header-inner' not in attributes(inner[0]).get('class', '').split():
            raise ValueError('Missing guide-header-inner')
        # All fourteen approved headers have one inner div. Find its close by
        # depth, so a later nested control wrapper does not redirect insertion.
        depth = 1
        insertion = None
        for tag in re.finditer(r'</?div\b[^>]*>', header[inner.end():], re.I):
            depth += -1 if tag[0].startswith('</') else 1
            if depth == 0:
                insertion = inner.end() + tag.start()
                break
        if insertion is None:
            raise ValueError('Unclosed guide-header-inner')
        updated = header[:insertion] + block + header[insertion:]
        return document[:match.start()] + updated + document[match.end():]
    raise ValueError('Missing guide header')


def update_cover(document, book):
    for match in re.finditer(r'<a\b[^>]*>', document, re.I):
        if 'book-cover' not in attributes(match[0]).get('class', '').split():
            continue
        end = re.search(r'</a\s*>', document[match.end():], re.I)
        if end is None:
            raise ValueError('Unclosed book cover')
        limit = match.end() + end.end()
        cover = document[match.start():limit]
        image = re.search(r'<img\b[^>]*>', cover, re.I | re.S)
        if image is None:
            raise ValueError('Missing book-cover image')
        image_tag = image[0]
        title = book.get('title', {})
        title = title.get('zh-Hant', '') if isinstance(title, dict) else str(title)
        alt = f'{title}繪本寬版插畫' if title else '繪本寬版插畫'
        for attribute, value in [('src', book['image']), ('width', book['width']), ('height', book['height']), ('alt', alt)]:
            image_tag = set_attribute(image_tag, attribute, value)
        cover = cover[:image.start()] + image_tag + cover[image.end():]
        opening_end = cover.index('>') + 1
        cover = set_attribute(cover[:opening_end], 'href', language_url(book['reader'])) + cover[opening_end:]
        return document[:match.start()] + cover + document[limit:]
    raise ValueError('Missing book-cover link')


def canonical_regions(document):
    quotes = re.findall(r'<blockquote\b[^>]*>.*?</blockquote\s*>', document, re.I | re.S)
    cards = [match[0] for match in re.finditer(r'<article\b[^>]*>.*?</article\s*>', document, re.I | re.S)
             if {'source-entry', 'sutra-card'} & set(attributes(match[0].split('>', 1)[0] + '>').get('class', '').split())]
    return quotes, cards


def apply_guide_reader(document, source_path):
    """Inject the guide shell and current cover using exact string replacements.

    An absent asset manifest is a no-op while this module is introduced ahead
    of its companion asset map. The standalone CLI requires that manifest.
    """
    slug = str(source_path).replace('\\', '/').split('/')[0]
    manifest = load_assets()
    book = manifest.get('books', {}).get(slug) if manifest else None
    if book is None:
        return document
    if not isinstance(book.get('image'), str) or not book['image'] or not isinstance(book.get('reader'), str):
        raise ValueError(f'Invalid guide cover/reader: {slug}')
    if not all(isinstance(book.get(key), int) and book[key] > 0 for key in ['width', 'height']):
        raise ValueError(f'Invalid guide cover dimensions: {slug}')
    protected = canonical_regions(document)
    assets = f'<link rel="stylesheet" href="../guide-reader.css?v={VERSION}">\n<script type="module" src="../guide-reader.js?v={VERSION}"></script>'
    result = replace_owned_block(document, ASSET_START, ASSET_END, assets, insert_before_head_end)
    language = '''<label class="guide-language-control" for="guide-language"><span data-guide-ui="language">語言</span><select id="guide-language" aria-label="語言"><option value="zh-Hant">繁體中文</option><option value="zh-Hans">简体中文</option><option value="en">English</option><option value="ja">日本語</option></select></label>'''
    result = replace_owned_block(result, LANGUAGE_START, LANGUAGE_END, language, insert_header_control)
    result, count = re.subn(r'<body\b[^>]*>', lambda match: set_attribute(match[0], 'data-guide-topic', slug), result, count=1, flags=re.I)
    if count != 1:
        raise ValueError(f'Missing guide body: {slug}')
    result = update_cover(result, book)
    if canonical_regions(result) != protected:
        raise AssertionError(f'Guide reader shell altered scripture/source HTML: {slug}')
    return result
