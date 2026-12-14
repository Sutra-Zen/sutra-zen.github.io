#!/usr/bin/env python3
"""Build and verify the compact SutraZen e-reader English-Chinese & Pāli glossary.

Generates sutra-reader/data/glossary.json covering 100% of English words appearing
in the 69 bilingual suttas (combining MIT-licensed ECDICT general glosses with
SutraZen's curated Pāli & Buddhist contextual notes in sutra-reader/glossary/curated.json).
"""
from __future__ import annotations

import argparse
import collections
import csv
import gzip
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
TEXTS_DIR = ROOT / "sutra-reader" / "data" / "texts"
CURATED_PATH = ROOT / "sutra-reader" / "glossary" / "curated.json"
OUT_PATH = ROOT / "sutra-reader" / "data" / "glossary.json"

EN_TOKEN_RE = re.compile(
    r"[A-Za-zāīūṁṃṅñṭḍṇḷĀĪŪṀṂṄÑṬḌṆḶ]+(?:['’-][A-Za-zāīūṁṃṅñṭḍṇḷĀĪŪṀṂṄÑṬḌṆḶ]+)*"
)

# Keep distinct entries for high-value -ing/-ed/etc. words that carry standalone meanings
KEEP_SEPARATE = {
    "abiding", "awakening", "becoming", "being", "blessing", "breathing", "building",
    "burning", "calling", "clinging", "clothing", "coming", "craving", "crossing",
    "cutting", "dawning", "dealing", "dying", "dwelling", "eating", "ending",
    "establishing", "evening", "existing", "extinguished", "falling", "feeling",
    "finding", "following", "giving", "going", "grasping", "greeting", "growing",
    "happening", "healing", "hearing", "holding", "knowing", "leading", "learning",
    "leaving", "letting", "lightning", "living", "longing", "looking", "loving",
    "making", "meaning", "meeting", "morning", "nothing", "offering", "opening",
    "passing", "perfected", "pleasing", "practicing", "putting", "reading", "realized",
    "reasoning", "receiving", "reflecting", "resting", "riding", "rising", "running",
    "saying", "seeing", "seeking", "seeming", "setting", "shining", "sitting",
    "sleeping", "speaking", "standing", "staying", "suffering", "swimming", "taking",
    "talking", "teaching", "telling", "thinking", "training", "turning", "underlying",
    "understanding", "unmeshing", "unyoking", "waiting", "walking", "wandering",
    "warning", "washing", "watching", "weaving", "weeping", "willing", "working",
    "writing", "yearning", "wrongdoing", "well-being",
}

TECH_TAG_RE = re.compile(r"\[(?:计|化|医|法|经|机|电|物|生|数|地|天|军|建|矿|农|林|水|体|音|美|印|纺|轻|食|商|金|财|邮|航|海|铁|汽|无|自|核|光|声|热|力|磁|解|药|植|动|昆|鸟|鱼|兽|病|心|社|哲|宗|史|政|外|教|语|文|戏|影|摄|体|棋|牌|古|方|俗|俚|贬|婉|罕|废|英|美|澳|苏|爱|印|日|拉|希|法|德|意|西|俄|阿|人名|地名|姓氏|缩写|网络)[^\]]*\]\s*")
PARENS_JUNK_RE = re.compile(r"（[^）]{16,}）|\([^)]{18,}\)")


HTML_TAG_RE = re.compile(r"<[^>]+>")


def collect_corpus_tokens() -> collections.Counter[str]:
    counts: collections.Counter[str] = collections.Counter()
    for path in sorted(TEXTS_DIR.glob("*-bilingual.json")):
        data = json.loads(path.read_text(encoding="utf-8"))
        for p in data.get("paragraphs", []):
            text = HTML_TAG_RE.sub(" ", p.get("en") or "")
            for raw in EN_TOKEN_RE.findall(text):
                w = raw.replace("’", "'").strip("'-").lower()
                if w and not w.isdigit():
                    counts[w] += 1
    return counts


def clean_ecdict_translation(raw: str) -> str:
    """Distill ECDICT multiline translation into a crisp 1-line Kindle gloss."""
    raw = raw.replace("\r", "")
    lines = [ln.strip() for ln in raw.replace("\\n", "\n").splitlines() if ln.strip()]
    pos_lines: list[str] = []
    other_lines: list[str] = []
    for ln in lines:
        if re.match(r"^[A-Za-z\-']+的(?:过去式|过去分词|现在分词|复数|第三人称单数|比较级|最高级)", ln):
            continue
        cleaned = TECH_TAG_RE.sub("", ln).strip()
        if not cleaned or cleaned.startswith("人名") or cleaned.startswith("姓氏"):
            continue
        cleaned = PARENS_JUNK_RE.sub("", cleaned).strip(" ；;，,")
        m = re.match(r"^([a-z]+\.\s*)(.*)$", cleaned)
        if m:
            pos, body = m.group(1), m.group(2)
            parts = [s.strip() for s in re.split(r"[,，;；]+", body) if s.strip()]
            uniq: list[str] = []
            for pt in parts:
                if pt not in uniq and len(pt) <= 18:
                    uniq.append(pt)
                if len(uniq) >= 3:
                    break
            if uniq:
                pos_lines.append(f"{pos}{'、'.join(uniq)}")
        else:
            parts = [s.strip() for s in re.split(r"[,，;；]+", cleaned) if s.strip()]
            uniq = []
            for pt in parts:
                if pt not in uniq and len(pt) <= 22:
                    uniq.append(pt)
                if len(uniq) >= 3:
                    break
            if uniq:
                other_lines.append("、".join(uniq))
    kept = pos_lines[:2] if pos_lines else other_lines[:2]
    if not kept and lines:
        fallback = TECH_TAG_RE.sub("", lines[0]).strip()
        kept = [fallback[:48]]
    result = "；".join(kept)
    if len(result) > 68:
        result = result[:67].rstrip("、；，; ") + "…"
    return result


def resolve_in_glossary(token: str, entries: dict, forms: dict) -> str | None:
    """Mirror the exact client-side lookup resolution order."""
    w = token.replace("’", "'").strip("'-").lower()
    if not w:
        return None
    if w in entries:
        return w
    if w in forms and forms[w] in entries:
        return forms[w]
    # Possessive 's or trailing '
    if w.endswith("'s") or w.endswith("'"):
        base = w[:-2] if w.endswith("'s") else w[:-1]
        r = resolve_in_glossary(base, entries, forms)
        if r:
            return r
    # Simple suffix heuristics (mirroring glossary.js)
    candidates = []
    if w.endswith("ies") and len(w) > 4:
        candidates.append(w[:-3] + "y")
    if w.endswith("ves") and len(w) > 4:
        candidates.extend([w[:-3] + "f", w[:-3] + "fe"])
    if w.endswith("es") and len(w) > 3:
        candidates.extend([w[:-2], w[:-1]])
    if w.endswith("s") and len(w) > 2 and not w.endswith("ss"):
        candidates.append(w[:-1])
    if w.endswith("ied") and len(w) > 4:
        candidates.append(w[:-3] + "y")
    if w.endswith("ed") and len(w) > 3:
        candidates.extend([w[:-2], w[:-1]])
        if len(w) > 4 and w[-3] == w[-4]:
            candidates.append(w[:-3])
    if w.endswith("ing") and len(w) > 4:
        candidates.extend([w[:-3], w[:-3] + "e"])
        if len(w) > 5 and w[-4] == w[-5]:
            candidates.append(w[:-4])
    if w.endswith("ier") and len(w) > 4:
        candidates.append(w[:-3] + "y")
    if w.endswith("iest") and len(w) > 5:
        candidates.append(w[:-4] + "y")
    if w.endswith("er") and len(w) > 3:
        candidates.extend([w[:-2], w[:-1]])
    if w.endswith("est") and len(w) > 4:
        candidates.extend([w[:-3], w[:-2]])
    if w.endswith("ly") and len(w) > 4:
        candidates.extend([w[:-2], w[:-2] + "e"])
        if w.endswith("ily"):
            candidates.append(w[:-3] + "y")
    for c in candidates:
        if c in entries:
            return c
        if c in forms and forms[c] in entries:
            return forms[c]
    # Hyphenated fallback: every sub-part resolvable
    if "-" in w:
        parts = [p for p in w.split("-") if p]
        if parts and all(resolve_in_glossary(p, entries, forms) for p in parts):
            return w
    return None


def verify_glossary(glossary_path: pathlib.Path) -> int:
    data = json.loads(glossary_path.read_text(encoding="utf-8"))
    entries = data.get("entries", {})
    forms = data.get("forms", {})
    ja_terms = data.get("jaTerms", {})
    counts = collect_corpus_tokens()

    missing = []
    for w, c in counts.most_common():
        if not resolve_in_glossary(w, entries, forms):
            missing.append((w, c))

    # Verify all forms & jaTerms point to valid entries
    bad_forms = [k for k, v in forms.items() if v not in entries]
    bad_ja = [k for k, v in ja_terms.items() if v not in entries]
    pali_count = sum(1 for v in entries.values() if v.get("p") == 1)
    dhamma_count = sum(1 for v in entries.values() if len(v.get("t", [])) >= 2)

    raw_bytes = glossary_path.read_bytes()
    gz_bytes = gzip.compress(raw_bytes, compresslevel=9)

    print(
        json.dumps(
            {
                "status": "pass" if not (missing or bad_forms or bad_ja) else "fail",
                "version": data.get("version"),
                "corpusTokens": sum(counts.values()),
                "distinctSurfaceForms": len(counts),
                "entries": len(entries),
                "forms": len(forms),
                "jaTerms": len(ja_terms),
                "paliMarkedEntries": pali_count,
                "entriesWithDhammaNote": dhamma_count,
                "missingTokens": len(missing),
                "missingSample": missing[:20],
                "badForms": bad_forms[:10],
                "badJaTerms": bad_ja[:10],
                "rawBytes": len(raw_bytes),
                "gzipBytes": len(gz_bytes),
            },
            ensure_ascii=False,
            indent=2,
        )
    )
    return 0 if not (missing or bad_forms or bad_ja) else 1


def build_glossary(ecdict_dir: pathlib.Path) -> int:
    from opencc import OpenCC

    cc_s2twp = OpenCC("s2twp")
    cc_t2s = OpenCC("t2s")

    curated = json.loads(CURATED_PATH.read_text(encoding="utf-8"))
    pali_terms: dict = curated["paliTerms"]
    dhamma_notes: dict = curated["dhammaNotes"]
    extra_english: dict = curated["extraEnglish"]
    override_english: dict = curated.get("overrideEnglish", {})
    extra_forms: dict = curated["extraForms"]

    # 1. Load lemma map from ECDICT lemma.en.txt
    inflect_to_lemma: dict[str, str] = {}
    for line in (ecdict_dir / "lemma.en.txt").read_text(encoding="utf-8").splitlines():
        if not line or line.startswith(";") or "->" not in line:
            continue
        left, right = line.split("->", 1)
        lemma = left.split("/")[0].strip().lower()
        for form in right.split(","):
            f = form.strip().lower()
            if f and f not in inflect_to_lemma:
                inflect_to_lemma[f] = lemma

    # 2. Scan all 69 bilingual suttas
    surface_counts = collect_corpus_tokens()

    # Build lookup candidates for ECDICT
    needed_words: set[str] = set()
    for w in surface_counts:
        base = w[:-2] if w.endswith("'s") else w
        needed_words.add(w)
        needed_words.add(base)
        if base in inflect_to_lemma:
            needed_words.add(inflect_to_lemma[base])
        for part in base.split("-"):
            if part:
                needed_words.add(part)
                if part in inflect_to_lemma:
                    needed_words.add(inflect_to_lemma[part])
    needed_words.update(dhamma_notes.keys())

    # 3. Read matching rows from ecdict.csv
    ecdict: dict[str, dict[str, str]] = {}
    with (ecdict_dir / "ecdict.csv").open(encoding="utf-8") as f:
        reader = csv.DictReader(f)
        for row in reader:
            w = row["word"].strip().lower()
            if w in needed_words and row.get("translation", "").strip():
                if w not in ecdict or row["word"].strip() == w:
                    ecdict[w] = {
                        "trans": row["translation"].strip(),
                        "exchange": row.get("exchange", "").strip(),
                    }

    # Add exchange lemma links (0:lemma) from ECDICT
    exchange_lemmas: set[str] = set()
    for w, info in list(ecdict.items()):
        for part in info["exchange"].split("/"):
            if part.startswith("0:"):
                lem = part[2:].strip().lower()
                if lem and w not in inflect_to_lemma:
                    inflect_to_lemma[w] = lem
                    if lem not in ecdict:
                        exchange_lemmas.add(lem)

    if exchange_lemmas:
        with (ecdict_dir / "ecdict.csv").open(encoding="utf-8") as f:
            reader = csv.DictReader(f)
            for row in reader:
                w = row["word"].strip().lower()
                if w in exchange_lemmas and row.get("translation", "").strip():
                    if w not in ecdict or row["word"].strip() == w:
                        ecdict[w] = {
                            "trans": row["translation"].strip(),
                            "exchange": row.get("exchange", "").strip(),
                        }

    entries: dict[str, dict] = {}
    forms: dict[str, str] = {}
    ja_terms: dict[str, str] = {}

    def polish_tw(text: str) -> str:
        return text.replace("粘", "黏").replace("託缽", "托缽").replace("做為", "作為")

    def add_ecdict_entry(headword: str) -> bool:
        if headword in entries:
            return True
        info = ecdict.get(headword)
        if not info:
            return False
        zh_hans_gen = clean_ecdict_translation(info["trans"])
        if not zh_hans_gen:
            return False
        zh_hant_gen = polish_tw(cc_s2twp.convert(zh_hans_gen))
        t_arr = [zh_hant_gen]
        s_arr = [zh_hans_gen]
        if headword in dhamma_notes:
            dh_hant = dhamma_notes[headword]
            t_arr.append(dh_hant)
            s_arr.append(cc_t2s.convert(dh_hant))
        entries[headword] = {"t": t_arr, "s": s_arr}
        return True

    # 4. Seed all curated Pāli terms (with en/ja + p:1 + jaForms)
    for key, spec in pali_terms.items():
        t_arr = list(spec["zhHant"])
        s_arr = [cc_t2s.convert(item) for item in t_arr]
        entry = {
            "t": t_arr,
            "s": s_arr,
            "e": list(spec["en"]),
            "j": list(spec["ja"]),
            "p": 1,
        }
        entries[key] = entry
        for jf in spec.get("jaForms", []):
            if jf:
                ja_terms[jf] = key

    # 5. Seed curated extra English & override entries
    for source_map in (override_english, extra_english):
        for key, t_arr in source_map.items():
            if key in entries:
                continue
            entries[key] = {
                "t": list(t_arr),
                "s": [cc_t2s.convert(item) for item in t_arr],
            }

    # 6. Seed all extra explicit forms
    for form, target in extra_forms.items():
        if target in entries or add_ecdict_entry(target):
            forms[form] = target

    # 7. Resolve every corpus token into either a canonical entry or an inflected form link
    def ensure_word(w: str) -> None:
        base = w[:-2] if w.endswith("'s") else w
        if not base or base in entries or base in forms:
            return
        # Check if base is already covered by suffix heuristic once lemma is added
        lem = inflect_to_lemma.get(base)
        if base in dhamma_notes or base in KEEP_SEPARATE or not lem or lem == base:
            if add_ecdict_entry(base):
                return
        if lem and lem != base:
            if lem in entries or add_ecdict_entry(lem):
                # Only store explicit form mapping if simple client suffix heuristic wouldn't resolve it
                if resolve_in_glossary(base, entries, {}) != lem:
                    forms[base] = lem
                return
        # Fall back to exact entry for base
        if add_ecdict_entry(base):
            return
        # Hyphenated compound: ensure each sub-part exists
        if "-" in base:
            for part in base.split("-"):
                if part:
                    ensure_word(part)

    for w in sorted(surface_counts):
        ensure_word(w)

    # Also ensure every dhamma_notes key exists if it appears in ECDICT
    for k in sorted(dhamma_notes):
        if k not in entries and k in ecdict:
            add_ecdict_entry(k)

    # Fix any forms whose target wasn't added or that are redundant with entries
    clean_forms = {
        k: v for k, v in sorted(forms.items())
        if k not in entries and v in entries
    }

    output = {
        "version": curated["version"],
        "source": {
            "general": "ECDICT (MIT License, filtered to SutraZen 69 bilingual suttas; Taiwan Traditional & Simplified Chinese)",
            "buddhist": "SutraZen curated early-Buddhist (Āgama / Nikāya) contextual & Pāli glossary",
        },
        "entries": dict(sorted(entries.items())),
        "forms": clean_forms,
        "jaTerms": dict(sorted(ja_terms.items(), key=lambda kv: (-len(kv[0]), kv[0]))),
    }

    OUT_PATH.write_text(
        json.dumps(output, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )
    return verify_glossary(OUT_PATH)


def main() -> int:
    parser = argparse.ArgumentParser(description="Build or check SutraZen e-reader glossary.")
    parser.add_argument("--check", action="store_true", help="Verify existing glossary.json against all 69 suttas.")
    parser.add_argument("--ecdict-dir", type=pathlib.Path, default=pathlib.Path("/tmp/ecdict"))
    args = parser.parse_args()
    if args.check:
        return verify_glossary(OUT_PATH)
    return build_glossary(args.ecdict_dir)


if __name__ == "__main__":
    sys.exit(main())
