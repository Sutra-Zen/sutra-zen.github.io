"""Deterministic parser for pinned Taishō/CBETA Āgama HTML and game-excerpt spans.

Shared by scripts/build-sutra-reader.py and scripts/check-sutra-reader-corpus.py so
that full-text extraction and excerpt highlighting stay 100% offline-reproducible.
"""
from __future__ import annotations

import difflib
import re
from lxml import html

# Classical Chinese character variants used ONLY for aligning guide excerpts to
# canonical Taishō text. Source characters in the output text are never altered.
_VARIANT_MAP = str.maketrans({
    '爲': '為', '无': '無', '衆': '眾', '于': '於', '啓': '啟', '閙': '鬧',
    '説': '說', '眞': '真', '内': '內', '卽': '即', '着': '著', '羣': '群',
    '峯': '峰', '臺': '台', '纔': '才', '歎': '嘆', '嗔': '瞋', '痴': '癡',
    '灭': '滅', '与': '與', '尽': '盡', '杂': '雜', '证': '證', '覚': '覺',
    '観': '觀', '堕': '墮', '舍': '捨', '恒': '恆', '余': '餘', '却': '卻',
    '徧': '遍', '唸': '念', '複': '復', '巳': '已', '祕': '秘', '凈': '淨',
    '焔': '焰', '熖': '焰', '汙': '污', '秽': '穢', '毗': '毘', '缽': '鉢',
    '卧': '臥', '牀': '床', '淫': '婬', '劒': '劍', '憙': '喜', '迹': '跡',
    '蹟': '跡', '花': '華', '敎': '教', '鄕': '鄉', '悦': '悅', '脱': '脫',
    '麤': '粗', '麁': '粗', '麄': '粗', '恼': '惱', '碍': '礙', '閡': '礙',
    '燋': '焦', '煖': '暖', '㮈': '奈', '奈': '奈', '䩕': '靴',
})

_CJK_SPACE_RE = re.compile(
    r'(?<=[\u3000-\u9fff\uf900-\ufaff\uff00-\uffef\U00020000-\U0002ffff]) '
    r'(?=[\u3000-\u9fff\uf900-\ufaff\uff00-\uffef\U00020000-\U0002ffff])'
)
_GAIJI_HEX_RE = re.compile(r',2&#x([0-9A-Fa-f]+);')
_ELLIPSIS_SPLIT_RE = re.compile(
    r'[…\.]{2,}|…+|\[略\]|（略）|\(略\)|［略］|（中略）|\(中略\)|（下略）|\(下略\)|（上略）|\(上略\)'
)
_SENTENCE_SPLIT_RE = re.compile(r'[。！？；：「」『』、，\n]+')

_OPEN_PUNCT = set('「『（(《〈【［')
_CLOSE_PUNCT = set('。！？；：，、」』）)》〉】］')


def _is_cjk(ch: str) -> bool:
    code = ord(ch)
    return (
        0x4E00 <= code <= 0x9FFF
        or 0x3400 <= code <= 0x4DBF
        or 0xF900 <= code <= 0xFAFF
        or 0x20000 <= code <= 0x2FFFF
    )


def _node_text(node) -> str:
    if node.tag is html.etree.Comment:
        return ''
    # Decode CBETA gaiji bracket notations (e.g. ［木＊奈］ -> 㮈) using their
    # embedded official CBETA Unicode codepoint comment when present.
    if isinstance(node.tag, str) and node.tag == 'span' and 't-gaiji' in (node.get('class') or '').split():
        visible = (node.text or '').strip()
        if visible.startswith('［') or visible.startswith('['):
            for child in node:
                if child.tag is html.etree.Comment and child.text:
                    m = _GAIJI_HEX_RE.search(child.text)
                    if m:
                        return chr(int(m.group(1), 16))
        return visible
    parts = [node.text or '']
    for child in node:
        if child.tag == 'br':
            parts.append('\n')
        elif isinstance(child.tag, str):
            parts.append(_node_text(child))
        parts.append(child.tail or '')
    return ''.join(parts)


def _clean_text(raw: str) -> str:
    lines = []
    for line in raw.split('\n'):
        # Collapse runs of ASCII spaces/tabs while preserving fullwidth spaces (U+3000) for gāthās.
        line = re.sub(r'[ \t]+', ' ', line).strip(' \t\r')
        line = _CJK_SPACE_RE.sub('', line)
        if line:
            lines.append(line)
    return '\n'.join(lines)


def parse_agama_html(raw_bytes: bytes, uid: str) -> dict:
    """Parse a pinned SuttaCentral Taishō/CBETA lzh HTML document."""
    doc = html.fromstring(raw_bytes)
    articles = doc.xpath('//article')
    assert len(articles) == 1 and articles[0].get('id') == uid, (uid, 'article mismatch')
    article = articles[0]

    # Drop Taishō page/line reference anchors (<a class="ref ...">), preserving surrounding text.
    for anchor in article.xpath('.//a[contains(concat(" ", normalize-space(@class), " "), " ref ")]'):
        parent = anchor.getparent()
        prev = anchor.getprevious()
        tail = anchor.tail or ''
        if prev is not None:
            if prev.tail and prev.tail.endswith(' ') and tail and not tail.startswith(' '):
                prev.tail = prev.tail[:-1]
            prev.tail = (prev.tail or '') + tail
        else:
            if parent.text and parent.text.endswith(' ') and tail and not tail.startswith(' '):
                parent.text = parent.text[:-1]
            parent.text = (parent.text or '') + tail
        parent.remove(anchor)

    paragraphs = []
    idx = 0
    for node in article.xpath('.//*[self::p or self::h2][not(ancestor::header) and not(ancestor::footer)]'):
        cls = set((node.get('class') or '').split())
        in_suttainfo = bool(node.xpath('ancestor::div[contains(concat(" ", normalize-space(@class), " "), " suttainfo ")]'))
        in_gatha = bool(node.xpath('ancestor::blockquote'))
        text = _clean_text(_node_text(node))
        if not text:
            continue
        idx += 1
        is_paratext = bool(cls & {'suttainfo', 'endsutta', 'endsection'}) or in_suttainfo or node.tag == 'h2'
        kind = 'paratext' if is_paratext else ('verse' if in_gatha else 'prose')
        item = {
            'id': f'{uid}-t-p{idx:03d}',
            'zhHant': text,
            'kind': kind,
        }
        if is_paratext:
            item['paratext'] = True
        paragraphs.append(item)

    footer = []
    for fnode in article.xpath('.//footer/p'):
        ftext = re.sub(r'\s+', ' ', _node_text(fnode)).strip()
        if ftext:
            footer.append(ftext)

    header_right = article.xpath('.//header//h1//*[contains(@class, "mirror-right")]')
    header_title = _clean_text(_node_text(header_right[0])) if header_right else ''

    assert paragraphs and any(not p.get('paratext') for p in paragraphs), (uid, 'empty scripture body')
    return {
        'headerTitle': header_title,
        'paragraphs': paragraphs,
        'footer': footer,
    }


def _cjk_stream(text: str):
    chars, indices = [], []
    for i, ch in enumerate(text):
        if _is_cjk(ch):
            chars.append(ch.translate(_VARIANT_MAP))
            indices.append(i)
    return ''.join(chars), indices


def _fuzzy_find(haystack: str, needle: str, min_ratio: float = 0.84):
    """Find best approximate window matching needle in haystack."""
    n = len(needle)
    if n < 5 or len(haystack) < n:
        return None
    # Seed candidate positions using short 3-char anchors from start/middle/end of needle
    anchors = []
    for offset in (0, max(0, n // 2 - 1), max(0, n - 3)):
        gram = needle[offset:offset + 3]
        if len(gram) == 3:
            anchors.append((offset, gram))
    candidates = set()
    for offset, gram in anchors:
        pos = haystack.find(gram)
        while pos != -1:
            start = max(0, pos - offset - 3)
            candidates.add(start)
            pos = haystack.find(gram, pos + 1)
    best = None
    best_score = (min_ratio, 0)
    for start in sorted(candidates):
        for delta in (-2, -1, 0, 1, 2, 3, 4):
            end = start + n + delta
            if end <= start or end > len(haystack):
                continue
            for s_off in range(0, min(6, end - start)):
                s = start + s_off
                window = haystack[s:end]
                if not window:
                    continue
                ratio = difflib.SequenceMatcher(None, needle, window).ratio()
                if ratio < min_ratio:
                    continue
                end_bonus = (1 if window[0] == needle[0] else 0) + (1 if window[-1] == needle[-1] else 0)
                score = (round(ratio, 3), end_bonus, len(window))
                if score > best_score:
                    best_score = score
                    best = (s, end)
    return best


def _align_spans_to_converted(zh_hant: str, zh_hans: str, spans: list[dict]) -> list[dict]:
    """Map exact [start, end) character offsets in zhHant to exact offsets in zhHans."""
    if not spans:
        return []
    if len(zh_hant) == len(zh_hans):
        # Fast exact 1-to-1 length path (true for 99.99%+ of OpenCC t2s paragraphs)
        return [
            {**span, 'start': span['start'], 'end': span['end']}
            for span in spans
        ]
    # Exact SequenceMatcher character-index projection for rare length-changing conversions
    matcher = difflib.SequenceMatcher(None, zh_hant, zh_hans, autojunk=False)
    h2s_start = [0] * (len(zh_hant) + 1)
    h2s_end = [0] * (len(zh_hant) + 1)
    for tag, i1, i2, j1, j2 in matcher.get_opcodes():
        if tag == 'equal' or (i2 - i1) == (j2 - j1):
            for k in range(i2 - i1):
                h2s_start[i1 + k] = j1 + k
                h2s_end[i1 + k + 1] = j1 + k + 1
        else:
            span_h = max(1, i2 - i1)
            span_s = j2 - j1
            for k in range(i2 - i1):
                h2s_start[i1 + k] = j1 + round(k * span_s / span_h)
                h2s_end[i1 + k + 1] = j1 + round((k + 1) * span_s / span_h)
    h2s_start[len(zh_hant)] = len(zh_hans)
    h2s_end[len(zh_hant)] = len(zh_hans)
    mapped = []
    for span in spans:
        s = max(0, min(len(zh_hans), h2s_start[span['start']]))
        e = max(s, min(len(zh_hans), h2s_end[span['end']]))
        if e > s:
            mapped.append({**span, 'start': s, 'end': e})
    return mapped


def _expand_span_punctuation(text: str, start: int, end: int) -> tuple[int, int]:
    """Include tightly attached closing punctuation (and matching opening quotes)."""
    # Extend end through attached closing punctuation (e.g. 。」 or 。 or ，)
    while end < len(text) and text[end] in _CLOSE_PUNCT:
        end += 1
    # If there is an unmatched closing quote inside the span and its opening quote
    # sits immediately before start, include the opening quote.
    if start > 0 and text[start - 1] in _OPEN_PUNCT:
        opener = text[start - 1]
        closer = {'「': '」', '『': '』', '（': '）', '(': ')', '《': '》', '〈': '〉', '【': '】', '［': '］'}[opener]
        slice_txt = text[start:end]
        if slice_txt.count(closer) > slice_txt.count(opener):
            start -= 1
    return start, end


def annotate_excerpt_spans(paragraphs: list[dict], source_excerpts: list[dict], max_full_ratio: float = 0.92) -> int:
    """Attach verified game/guide excerpt underline spans onto paragraphs in-place.

    Each paragraph with matches receives:
      paragraph['excerptSpans'] = {
          'zhHant': [{'start': int, 'end': int, 'topics': [str, ...]}, ...],
          'zhHans': [{'start': int, 'end': int, 'topics': [str, ...]}, ...],
      }
    Returns the total number of highlighted paragraphs.
    """
    if not paragraphs or not source_excerpts:
        return 0

    # Flatten non-paratext zhHant stream across paragraphs
    stream_chars = []
    pos_map = []  # global CJK index -> (para_idx, char_idx)
    for pi, p in enumerate(paragraphs):
        if p.get('paratext') or not p.get('zhHant'):
            continue
        nc, idxs = _cjk_stream(p['zhHant'])
        for ch, ci in zip(nc, idxs):
            stream_chars.append(ch)
            pos_map.append((pi, ci))
    full_norm = ''.join(stream_chars)
    total_cjk = len(full_norm)
    if total_cjk == 0:
        return 0

    # per_para[pi] = list of (start, end, topicId)
    per_para: dict[int, list[tuple[int, int, str]]] = {}

    for ex in source_excerpts:
        topic_id = ex.get('topicId') or ''
        ex_paras = ex.get('paragraphs') or []
        if not ex_paras:
            continue
        ex_total_cjk = sum(len(_cjk_stream(ep.get('zhHant', ''))[0]) for ep in ex_paras)
        # Skip marking a card when the card itself already reproduces almost the entire discourse
        # (so short discourses that were already quoted verbatim in full aren't 100% underlined).
        if ex_total_cjk / total_cjk >= max_full_ratio:
            continue

        matched_global: list[tuple[int, int]] = []
        for ep in ex_paras:
            raw_ex = ep.get('zhHant') or ''
            for chunk in _ELLIPSIS_SPLIT_RE.split(raw_ex):
                cn, _ = _cjk_stream(chunk)
                if len(cn) < 4:
                    continue
                pos = full_norm.find(cn)
                if pos != -1:
                    matched_global.append((pos, pos + len(cn)))
                    continue
                # Split by sentence punctuation and match each clause
                sents = [s for s in _SENTENCE_SPLIT_RE.split(chunk) if len(_cjk_stream(s)[0]) >= 4]
                for sent in sents:
                    sn, _ = _cjk_stream(sent)
                    sp = full_norm.find(sn)
                    if sp != -1:
                        matched_global.append((sp, sp + len(sn)))
                    else:
                        fuzzy = _fuzzy_find(full_norm, sn)
                        if fuzzy:
                            matched_global.append(fuzzy)

        # Project matched global CJK intervals onto per-paragraph character intervals
        for g_start, g_end in matched_global:
            if g_start >= g_end:
                continue
            by_p: dict[int, list[int]] = {}
            for gi in range(g_start, g_end):
                pi, ci = pos_map[gi]
                by_p.setdefault(pi, []).append(ci)
            for pi, indices in by_p.items():
                text = paragraphs[pi]['zhHant']
                s, e = _expand_span_punctuation(text, indices[0], indices[-1] + 1)
                per_para.setdefault(pi, []).append((s, e, topic_id))

    highlighted_count = 0
    for pi, raw_spans in per_para.items():
        text = paragraphs[pi]['zhHant']
        # Merge overlapping or tightly adjacent spans (gap <= 2 punctuation/space chars)
        raw_spans.sort(key=lambda item: (item[0], item[1]))
        merged: list[dict] = []
        for s, e, topic_id in raw_spans:
            if merged:
                prev = merged[-1]
                gap = text[prev['end']:s]
                same_topics = (not topic_id) or (topic_id in prev['topics'])
                if s <= prev['end'] or (same_topics and len(gap) <= 2 and all(not _is_cjk(ch) for ch in gap)):
                    prev['end'] = max(prev['end'], e)
                    if topic_id and topic_id not in prev['topics']:
                        prev['topics'].append(topic_id)
                    continue
            merged.append({'start': s, 'end': e, 'topics': [topic_id] if topic_id else []})

        zh_hans = paragraphs[pi].get('zhHans') or ''
        hans_spans = _align_spans_to_converted(text, zh_hans, merged) if zh_hans else []
        paragraphs[pi]['excerptSpans'] = {
            'zhHant': merged,
            'zhHans': hans_spans,
        }
        highlighted_count += 1

    return highlighted_count
