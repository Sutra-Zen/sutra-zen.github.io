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


def _merge_spans(text: str, raw_spans: list[tuple[int, int, str]], is_word_char) -> list[dict]:
    if not raw_spans:
        return []
    raw_spans.sort(key=lambda item: (item[0], item[1]))
    merged: list[dict] = []
    for s, e, topic_id in raw_spans:
        s = max(0, min(len(text), s))
        e = max(0, min(len(text), e))
        if e <= s:
            continue
        if merged:
            prev = merged[-1]
            gap = text[prev['end']:s]
            same_topics = (not topic_id) or (topic_id in prev['topics'])
            if s <= prev['end'] or (same_topics and len(gap) <= 3 and all(not is_word_char(ch) for ch in gap)):
                prev['end'] = max(prev['end'], e)
                if topic_id and topic_id not in prev['topics']:
                    prev['topics'].append(topic_id)
                continue
        merged.append({'start': s, 'end': e, 'topics': [topic_id] if topic_id else []})
    # Ensure strictly non-overlapping spans even across different topics
    clean: list[dict] = []
    for sp in merged:
        if clean and sp['start'] < clean[-1]['end']:
            prev = clean[-1]
            prev['end'] = max(prev['end'], sp['end'])
            for tid in sp['topics']:
                if tid and tid not in prev['topics']:
                    prev['topics'].append(tid)
        else:
            clean.append(sp)
    return clean


def _bridge_expanded_brackets(text: str, spans: list[tuple[int, int, str]]) -> list[tuple[int, int, str]]:
    """Bridge matched spans cleanly across 〔……〕 expanded abbreviation blocks in the same paragraph."""
    if '〔' not in text or not spans:
        return spans
    brackets = [(m.start(), m.end()) for m in re.finditer(r'〔[^〕]+〕', text)]
    if not brackets:
        return spans
    by_topic: dict[str, list[tuple[int, int]]] = {}
    for s, e, tid in spans:
        by_topic.setdefault(tid, []).append((s, e))
    out: list[tuple[int, int, str]] = []
    for tid, segs in by_topic.items():
        segs.sort()
        # Collapse overlapping/adjacent first
        collapsed: list[list[int]] = []
        for s, e in segs:
            if collapsed and s <= collapsed[-1][1] + 2:
                collapsed[-1][1] = max(collapsed[-1][1], e)
            else:
                collapsed.append([s, e])
        # Bridge across a 〔……〕 block if segments sit directly before and after it
        changed = True
        while changed:
            changed = False
            i = 0
            while i < len(collapsed):
                s, e = collapsed[i]
                # Check if next segment sits on the other side of a 〔……〕 block
                if i + 1 < len(collapsed):
                    ns, ne = collapsed[i + 1]
                    between = text[e:ns]
                    stripped_between = re.sub(r'〔[^〕]+〕', '', between)
                    if '〔' in between and len(_cjk_stream(stripped_between)[0]) <= 3:
                        collapsed[i][1] = ne
                        collapsed.pop(i + 1)
                        changed = True
                        continue
                # Also extend over an immediately touching 〔……〕 block inside the same clause
                for bs, be in brackets:
                    if e <= bs <= e + 2 and all(ch in '，、；： ' for ch in text[e:bs]):
                        # Check if right after 〕 there's a short closing phrase (<=6 CJK) before sentence end
                        tail_m = re.match(r'[^。！？\n]{0,8}[。！？]?', text[be:])
                        if tail_m and len(_cjk_stream(tail_m.group(0))[0]) <= 6:
                            collapsed[i][1] = be + len(tail_m.group(0))
                        else:
                            collapsed[i][1] = be
                        changed = True
                        break
                    if bs <= s <= be:
                        collapsed[i][0] = min(s, bs)
                        collapsed[i][1] = max(e, be)
                        changed = True
                        break
                i += 1
        for s, e in collapsed:
            out.append((s, e, tid))
    return out


def _match_zh_quote_into_stream(raw_ex: str, full_norm: str, paragraphs: list[dict], pos_map: list[tuple[int, int]], topic_id: str, per_para: dict[int, list[tuple[int, int, str]]]):
    """Match a single Chinese quotation (handling ……（中略） around 〔……〕 expansions) into per_para."""
    matched_global: list[tuple[int, int]] = []
    # Also check direct ellipsis-bridging against paragraphs containing 〔……〕
    if _ELLIPSIS_SPLIT_RE.search(raw_ex):
        parts = [_cjk_stream(c)[0] for c in _ELLIPSIS_SPLIT_RE.split(raw_ex)]
        parts = [p for p in parts if len(p) >= 2]
        if len(parts) >= 2:
            for pi, para in enumerate(paragraphs):
                if para.get('paratext') or '〔' not in (para.get('zhHant') or ''):
                    continue
                p_text = para['zhHant']
                p_norm, p_idx = _cjk_stream(p_text)
                first_pos = p_norm.find(parts[0])
                if first_pos != -1:
                    last_pos = p_norm.find(parts[-1], first_pos + len(parts[0]))
                    if last_pos != -1 and last_pos + len(parts[-1]) - first_pos <= len(p_norm):
                        s, e = _expand_span_punctuation(p_text, p_idx[first_pos], p_idx[last_pos + len(parts[-1]) - 1] + 1)
                        per_para.setdefault(pi, []).append((s, e, topic_id))

    # Strip optional leading citation prefix (e.g. "增壹阿含經四諦品第二十五：" or "相應部56.11經：")
    # so the verbatim quotation matches as one unbroken span before falling back to sentence splits.
    cleaned_ex = re.sub(r'^[^。！？\n]{1,28}(?:經|品|部|論|本|疏)[^：:\n]{0,16}[：:]\s*', '', raw_ex.strip())

    for chunk in _ELLIPSIS_SPLIT_RE.split(cleaned_ex):
        cn, _ = _cjk_stream(chunk)
        if len(cn) < 4:
            continue
        pos = full_norm.find(cn)
        if pos != -1:
            matched_global.append((pos, pos + len(cn)))
            continue
        # Try whole-sentence splits first (preserving commas/enumeration commas intact)
        coarse_sents = [s for s in re.split(r'[。！？；\n]+', chunk) if len(_cjk_stream(s)[0]) >= 4]
        for csent in coarse_sents:
            csn, _ = _cjk_stream(csent)
            csp = full_norm.find(csn)
            if csp != -1:
                matched_global.append((csp, csp + len(csn)))
                continue
            cfz = _fuzzy_find(full_norm, csn)
            if cfz:
                matched_global.append(cfz)
                continue
            # Fall back to fine clause splits
            sents = [s for s in _SENTENCE_SPLIT_RE.split(csent) if len(_cjk_stream(s)[0]) >= 4]
            for sent in sents:
                sn, _ = _cjk_stream(sent)
                sp = full_norm.find(sn)
                if sp != -1:
                    matched_global.append((sp, sp + len(sn)))
                else:
                    fuzzy = _fuzzy_find(full_norm, sn)
                    if fuzzy:
                        matched_global.append(fuzzy)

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


def _core_teaching_range_zh(text: str) -> tuple[int, int] | None:
    """For a short complete discourse quoted in full on its guide card, underline its core teaching body
    while excluding pure framing formulas (如是我聞/聞如是 opening and 佛說此經已...歡喜奉行 closing)."""
    s, e = 0, len(text)
    open_m = re.match(r'^(?:如是我聞[：:。，、\s]*|聞如是[：:。，、\s]*)(?:一時[，,、\s]*[^。！？\n]{0,40}[。！？]\s*)?', text)
    if open_m and open_m.end() < e - 12:
        s = open_m.end()
    close_m = re.search(r'(?:佛說此經已|爾時[，,、]?諸比丘聞佛所說)[^。\n]{0,40}歡喜奉行[。！\s]*$', text)
    if close_m and close_m.start() > s + 12:
        e = close_m.start()
    while s < e and text[s].isspace():
        s += 1
    while e > s and text[e - 1].isspace():
        e -= 1
    return (s, e) if e > s + 4 else None


def annotate_excerpt_spans(
    paragraphs: list[dict],
    source_excerpts: list[dict],
    max_full_ratio: float = 0.92,
    book_zh_excerpts: list[tuple[str, str]] | None = None,
    allow_full_card_fallback: bool = True,
) -> int:
    """Attach verified game/guide/book excerpt underline spans onto zhHant & zhHans paragraphs in-place.

    Each paragraph with matches receives:
      paragraph['excerptSpans'] = {
          'zhHant': [{'start': int, 'end': int, 'topics': [str, ...]}, ...],
          'zhHans': [{'start': int, 'end': int, 'topics': [str, ...]}, ...],
      }
    Returns the total number of highlighted paragraphs.
    """
    if not paragraphs or (not source_excerpts and not book_zh_excerpts):
        return 0

    stream_chars = []
    pos_map = []
    for pi, p in enumerate(paragraphs):
        if p.get('paratext') or p.get('kind') in ('paratext', 'colophon') or not p.get('zhHant'):
            continue
        nc, idxs = _cjk_stream(p['zhHant'])
        for ch, ci in zip(nc, idxs):
            stream_chars.append(ch)
            pos_map.append((pi, ci))
    full_norm = ''.join(stream_chars)
    total_cjk = len(full_norm)
    if total_cjk == 0:
        return 0

    per_para: dict[int, list[tuple[int, int, str]]] = {}
    topics_matched: set[str] = set()

    # 1. Picture-book / City zh-Hant scripture quotations (targeted passages even when guide card pastes 100%)
    for topic_id, raw_quote in (book_zh_excerpts or []):
        before_cnt = sum(len(v) for v in per_para.values())
        _match_zh_quote_into_stream(raw_quote, full_norm, paragraphs, pos_map, topic_id, per_para)
        if sum(len(v) for v in per_para.values()) > before_cnt and topic_id:
            topics_matched.add(topic_id)

    # 2. Guide-card excerpts (skip cards that paste >= max_full_ratio of the discourse unless needed in step 3)
    skipped_full_cards: list[dict] = []
    for ex in (source_excerpts or []):
        topic_id = ex.get('topicId') or ''
        ex_paras = ex.get('paragraphs') or []
        if not ex_paras:
            continue
        ex_total_cjk = sum(len(_cjk_stream(ep.get('zhHant', ''))[0]) for ep in ex_paras)
        if ex_total_cjk / total_cjk >= max_full_ratio:
            skipped_full_cards.append(ex)
            continue
        before_cnt = sum(len(v) for v in per_para.values())
        for ep in ex_paras:
            _match_zh_quote_into_stream(ep.get('zhHant') or '', full_norm, paragraphs, pos_map, topic_id, per_para)
        if sum(len(v) for v in per_para.values()) > before_cnt and topic_id:
            topics_matched.add(topic_id)

    # 3. Fallback for complete short inline discourses (e.g. twelve-links short suttas or excerpt-only texts)
    # where the guide card quoted the entire discourse and the picture book quoted a parallel or summary:
    # underline the core teaching body (excluding 如是我聞 / 歡喜奉行 framing) so no sutra lacks underlines.
    if allow_full_card_fallback:
        for ex in skipped_full_cards:
            topic_id = ex.get('topicId') or ''
            if topic_id and topic_id in topics_matched:
                continue
            body_indices = [
                pi for pi, p in enumerate(paragraphs)
                if not p.get('paratext') and p.get('kind') not in ('paratext', 'colophon') and p.get('zhHant')
            ]
            for pi in body_indices:
                txt = paragraphs[pi]['zhHant']
                # Skip standalone framing paragraphs like "如是我聞：" or "一時，佛住舍衛國..."
                stripped = _cjk_stream(txt)[0]
                if len(body_indices) >= 3 and (
                    stripped in ('如是我聞', '聞如是')
                    or (len(stripped) <= 22 and stripped.startswith(('一時佛住', '佛說此經已', '爾時諸比丘聞佛所說')))
                    or (len(stripped) <= 36 and stripped.endswith('歡喜奉行'))
                ):
                    continue
                rng = _core_teaching_range_zh(txt)
                if rng:
                    per_para.setdefault(pi, []).append((rng[0], rng[1], topic_id))
            if topic_id:
                topics_matched.add(topic_id)

    highlighted_count = 0
    for pi, raw_spans in per_para.items():
        text = paragraphs[pi]['zhHant']
        bridged = _bridge_expanded_brackets(text, raw_spans)
        merged = _merge_spans(text, bridged, _is_cjk)
        if not merged:
            continue
        zh_hans = paragraphs[pi].get('zhHans') or ''
        hans_spans = _align_spans_to_converted(text, zh_hans, merged) if zh_hans else []
        existing = paragraphs[pi].setdefault('excerptSpans', {})
        existing['zhHant'] = merged
        existing['zhHans'] = hans_spans
        highlighted_count += 1

    return highlighted_count


# --- English (Bhikkhu Sujato) excerpt span matching ---

_EN_WORD_RE = re.compile(r"[A-Za-z0-9\u00C0-\u024F\u1E00-\u1EFF]+(?:['’][A-Za-z]+)*")
_EN_ELLIPSIS_RE = re.compile(r'\s*(?:…|\.\.\.|\[…\]|\[\.\.\.\])\s*')
_EN_SENT_SPLIT_RE = re.compile(r'(?<=[.!?;:])\s+|\n+')
_EN_OPEN_QUOTES = set('“‘"\'(')
_EN_CLOSE_PUNCT = set('.,!?;:”’"\')')


def _en_norm_word(w: str) -> str:
    w = w.lower().replace('’', "'")
    # Fold Pali diacritics lightly for robust matching
    w = w.translate(str.maketrans('āīūṁṃṅṇṭḍḷñ', 'aiummnntdln'))
    return w


def _en_token_stream(text: str) -> tuple[list[str], list[tuple[int, int]]]:
    words, offsets = [], []
    for m in _EN_WORD_RE.finditer(text):
        words.append(_en_norm_word(m.group(0)))
        offsets.append((m.start(), m.end()))
    return words, offsets


def _find_subseq(haystack: list[str], needle: list[str]) -> int:
    n = len(needle)
    if n == 0 or n > len(haystack):
        return -1
    first = needle[0]
    limit = len(haystack) - n + 1
    i = 0
    while i < limit:
        try:
            idx = haystack.index(first, i, limit)
        except ValueError:
            return -1
        if haystack[idx:idx + n] == needle:
            return idx
        i = idx + 1
    return -1


def _fuzzy_find_words(haystack: list[str], needle: list[str], min_ratio: float = 0.78) -> tuple[int, int] | None:
    n = len(needle)
    if n < 5 or len(haystack) < n:
        return None
    # Index 2-word anchors from start/middle/end
    pos_map: dict[tuple[str, str], list[int]] = {}
    for i in range(len(haystack) - 1):
        bg = (haystack[i], haystack[i + 1])
        pos_map.setdefault(bg, []).append(i)
    candidates = set()
    for off in (0, max(0, n // 2 - 1), max(0, n - 2)):
        if off + 1 < n:
            bg = (needle[off], needle[off + 1])
            for pos in pos_map.get(bg, ()):
                candidates.add(max(0, pos - off - 2))
    best = None
    best_score = (min_ratio, 0)
    for start in sorted(candidates):
        for delta in (-2, -1, 0, 1, 2, 3):
            end = start + n + delta
            if end <= start or end > len(haystack):
                continue
            for s_off in range(0, min(4, end - start)):
                s = start + s_off
                win = haystack[s:end]
                if not win:
                    continue
                ratio = difflib.SequenceMatcher(None, needle, win).ratio()
                if ratio < min_ratio:
                    continue
                bonus = (1 if win[0] == needle[0] else 0) + (1 if win[-1] == needle[-1] else 0)
                score = (round(ratio, 3), bonus, len(win))
                if score > best_score:
                    best_score = score
                    best = (s, end)
    return best


def _expand_en_punctuation(text: str, start: int, end: int) -> tuple[int, int]:
    while end < len(text) and text[end] in _EN_CLOSE_PUNCT:
        end += 1
    if start > 0 and text[start - 1] in _EN_OPEN_QUOTES:
        opener = text[start - 1]
        closer = {'“': '”', '‘': '’', '"': '"', "'": "'", '(': ')'}[opener]
        if text[start:end].count(closer) >= text[start:end].count(opener):
            start -= 1
    return start, end


def annotate_en_excerpt_spans(
    paragraphs: list[dict],
    book_en_excerpts: list[tuple[str, str]],
) -> int:
    """Match English picture-book/city scripture quotes (Bhikkhu Sujato) onto paragraph['en']."""
    if not paragraphs or not book_en_excerpts:
        return 0
    all_words: list[str] = []
    pos_map: list[tuple[int, int, int]] = []  # (para_idx, char_start, char_end)
    for pi, p in enumerate(paragraphs):
        if p.get('paratext') or p.get('kind') in ('paratext', 'colophon') or not (p.get('en') or '').strip():
            continue
        words, offs = _en_token_stream(p['en'])
        for w, (cs, ce) in zip(words, offs):
            all_words.append(w)
            pos_map.append((pi, cs, ce))
    if not all_words:
        return 0

    per_para: dict[int, list[tuple[int, int, str]]] = {}
    for topic_id, raw_quote in book_en_excerpts:
        matched_global: list[tuple[int, int]] = []
        for chunk in _EN_ELLIPSIS_RE.split(raw_quote):
            cw, _ = _en_token_stream(chunk)
            if len(cw) < 4:
                continue
            pos = _find_subseq(all_words, cw)
            if pos != -1:
                matched_global.append((pos, pos + len(cw)))
                continue
            # Split into sentences/clauses
            for sent in _EN_SENT_SPLIT_RE.split(chunk):
                sw, _ = _en_token_stream(sent)
                if len(sw) < 4:
                    continue
                sp = _find_subseq(all_words, sw)
                if sp != -1:
                    matched_global.append((sp, sp + len(sw)))
                else:
                    fz = _fuzzy_find_words(all_words, sw)
                    if fz:
                        matched_global.append(fz)
        for gs, ge in matched_global:
            by_p: dict[int, list[tuple[int, int]]] = {}
            for gi in range(gs, ge):
                pi, cs, ce = pos_map[gi]
                by_p.setdefault(pi, []).append((cs, ce))
            for pi, segs in by_p.items():
                txt = paragraphs[pi]['en']
                s, e = _expand_en_punctuation(txt, segs[0][0], segs[-1][1])
                per_para.setdefault(pi, []).append((s, e, topic_id))

    count = 0
    for pi, raw_spans in per_para.items():
        txt = paragraphs[pi]['en']
        merged = _merge_spans(txt, raw_spans, lambda c: c.isalnum())
        if not merged:
            continue
        paragraphs[pi].setdefault('excerptSpans', {})['en'] = merged
        count += 1
    return count


def sync_bilingual_excerpt_spans(paragraphs: list[dict], topics: list[str] | None = None) -> int:
    """Propagate aligned unit-level highlights between zhHant and en in 1:1 aligned bilingual sutras
    when one side matched directly (e.g., EN book quote matched Pāli Sujato while ZH book quoted Āgama,
    or ZH guide card matched Zhuang Chunjiang while EN book quoted a sibling sutta)."""
    def _coverage(spans_list: list[dict], body: str) -> float:
        total = len(body.strip())
        if not total or not spans_list:
            return 0.0
        covered = sum(max(0, sp['end'] - sp['start']) for sp in spans_list)
        return covered / total

    changed = 0
    for p in paragraphs:
        if p.get('paratext') or p.get('kind') in ('paratext', 'colophon'):
            continue
        spans = p.get('excerptSpans')
        if not spans:
            continue
        zh_spans = spans.get('zhHant') or []
        en_spans = spans.get('en') or []
        zh_topics = {tid for sp in zh_spans for tid in (sp.get('topics') or []) if tid}
        en_topics = {tid for sp in en_spans for tid in (sp.get('topics') or []) if tid}
        all_topics = sorted(zh_topics | en_topics)

        zh_text = (p.get('zhHant') or '').strip()
        en_text = (p.get('en') or '').strip()
        zh_cov = _coverage(zh_spans, zh_text)
        en_cov = _coverage(en_spans, en_text)

        # zhHant -> en (when en has no span, or en only has a tiny fragment while zh covers the bulk of the unit)
        if zh_spans and en_text and (not en_spans or (zh_cov >= 0.70 and en_cov < 0.40) or (zh_cov >= 0.55 and en_cov < 0.25)):
            full_en = p['en']
            s = len(full_en) - len(full_en.lstrip())
            e = len(full_en.rstrip())
            if e > s:
                spans['en'] = [{'start': s, 'end': e, 'topics': all_topics}]
                en_spans = spans['en']
                en_cov = 1.0
                changed += 1
        elif zh_spans and en_text and zh_topics - en_topics:
            for sp in spans['en']:
                for tid in sorted(zh_topics - en_topics):
                    if tid not in sp['topics']:
                        sp['topics'].append(tid)

        # en -> zhHant / zhHans (when zh has no span, or zh only has a tiny fragment while en covers the bulk of the unit)
        if en_spans and zh_text and (not zh_spans or (en_cov >= 0.70 and zh_cov < 0.40) or (en_cov >= 0.55 and zh_cov < 0.25)):
            full_zh = p['zhHant']
            s = len(full_zh) - len(full_zh.lstrip())
            e = len(full_zh.rstrip())
            if e > s:
                zh_m = [{'start': s, 'end': e, 'topics': all_topics}]
                spans['zhHant'] = zh_m
                zh_hans = p.get('zhHans') or ''
                spans['zhHans'] = _align_spans_to_converted(full_zh, zh_hans, zh_m) if zh_hans else []
                changed += 1
        elif en_spans and zh_text and en_topics - zh_topics:
            for field in ('zhHant', 'zhHans'):
                for sp in spans.get(field, []):
                    for tid in sorted(en_topics - zh_topics):
                        if tid not in sp['topics']:
                            sp['topics'].append(tid)
    return changed


# --- Japanese (Kansai Pāli) excerpt span matching ---

def _is_ja_char(ch: str) -> bool:
    code = ord(ch)
    return (
        _is_cjk(ch)
        or 0x3041 <= code <= 0x3096  # Hiragana
        or 0x30A1 <= code <= 0x30FA  # Katakana
        or ch == 'ー'
    )


_JA_ELLIPSIS_RE = re.compile(r'[…\.]{2,}|…+|……略……|……（略）……|（略）|\(略\)|〔略〕|\[略\]')
_JA_SENT_SPLIT_RE = re.compile(r'[。！？「」『』\n]+')
_JA_GLOSS_RE = re.compile(r'〔[^〕]{1,18}〕|（[^）]{1,18}）')


def _ja_stream(text: str, strip_glosses: bool = False) -> tuple[str, list[int]]:
    masked = [False] * len(text)
    if strip_glosses:
        for m in _JA_GLOSS_RE.finditer(text):
            for i in range(m.start(), m.end()):
                masked[i] = True
    chars, indices = [], []
    for i, ch in enumerate(text):
        if masked[i]:
            continue
        if _is_ja_char(ch):
            chars.append(ch.translate(_VARIANT_MAP))
            indices.append(i)
    return ''.join(chars), indices


def annotate_ja_excerpt_spans(
    paragraphs: list[dict],
    book_ja_excerpts: list[tuple[str, str]],
) -> int:
    """Match Japanese picture-book/city Kansai scripture quotes onto paragraph['ja']."""
    if not paragraphs or not book_ja_excerpts:
        return 0

    def build_stream(strip_glosses: bool):
        chars, pmap = [], []
        for pi, p in enumerate(paragraphs):
            if p.get('paratext') or p.get('kind') in ('paratext', 'colophon', 'heading') or not (p.get('ja') or '').strip():
                continue
            nc, idxs = _ja_stream(p['ja'], strip_glosses=strip_glosses)
            for ch, ci in zip(nc, idxs):
                chars.append(ch)
                pmap.append((pi, ci))
        return ''.join(chars), pmap

    raw_norm, raw_map = build_stream(False)
    nogloss_norm, nogloss_map = build_stream(True)
    if not raw_norm:
        return 0

    per_para: dict[int, list[tuple[int, int, str]]] = {}

    def match_chunk(chunk: str, topic_id: str) -> bool:
        for strip_g, hay, pmap in ((False, raw_norm, raw_map), (True, nogloss_norm, nogloss_map)):
            cn, _ = _ja_stream(chunk, strip_glosses=strip_g)
            if len(cn) < 6:
                continue
            pos = hay.find(cn)
            if pos != -1:
                _project_ja(pos, pos + len(cn), pmap, topic_id)
                return True
        return False

    def _project_ja(gs: int, ge: int, pmap: list[tuple[int, int]], topic_id: str):
        by_p: dict[int, list[int]] = {}
        for gi in range(gs, ge):
            pi, ci = pmap[gi]
            by_p.setdefault(pi, []).append(ci)
        for pi, indices in by_p.items():
            txt = paragraphs[pi]['ja']
            s, e = _expand_span_punctuation(txt, indices[0], indices[-1] + 1)
            per_para.setdefault(pi, []).append((s, e, topic_id))

    for topic_id, raw_quote in book_ja_excerpts:
        for chunk in _JA_ELLIPSIS_RE.split(raw_quote):
            if match_chunk(chunk, topic_id):
                continue
            for sent in _JA_SENT_SPLIT_RE.split(chunk):
                if match_chunk(sent, topic_id):
                    continue
                # Fuzzy fallback on gloss-stripped stream for minor Kansai bracket/punctuation edits
                sn, _ = _ja_stream(sent, strip_glosses=True)
                if len(sn) >= 8:
                    fz = _fuzzy_find(nogloss_norm, sn, min_ratio=0.80)
                    if fz:
                        _project_ja(fz[0], fz[1], nogloss_map, topic_id)

    count = 0
    for pi, raw_spans in per_para.items():
        txt = paragraphs[pi]['ja']
        merged = _merge_spans(txt, raw_spans, _is_ja_char)
        if not merged:
            continue
        paragraphs[pi].setdefault('excerptSpans', {})['ja'] = merged
        count += 1
    return count

