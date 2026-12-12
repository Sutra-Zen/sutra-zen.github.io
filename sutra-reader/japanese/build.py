#!/usr/bin/env python3
"""Rebuild exact modern Japanese editions from pinned SuttaCentral HTML.

No network is used by the default build or --check. --refresh downloads only
the pinned paths in retrieval.json, including previously missing editions.
"""
import argparse
import concurrent.futures
import datetime
import hashlib
from html import escape
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import urllib.error
import urllib.request

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
ATTRIBUTION = "関西パーリ語実習会（Kansai Pāli Language Practice Group）訳／SuttaCentral／© 2023／Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported（CC BY-NC-ND 3.0）"
LICENSE = "CC BY-NC-ND 3.0"
LICENSE_URL = "https://creativecommons.org/licenses/by-nc-nd/3.0/"
ALIGNMENT = {
    "verified": False,
    "reason": "Official Japanese HTML has local paragraphs and msdiv references, not shared Bilara segment IDs. No Japanese/English paragraph alignment is inferred from sequence, numbering, or theme.",
}


class Node:
    def __init__(self, tag, attrs=(), parent=None):
        self.tag, self.attrs, self.parent, self.children = tag, dict(attrs), parent, []

    def walk(self):
        yield self
        for child in self.children:
            if isinstance(child, Node):
                yield from child.walk()

    def text(self, exclude_references=False):
        if exclude_references and self.tag == "a" and "ref" in self.attrs.get("class", "").split():
            return ""
        return "".join(child.text(exclude_references) if isinstance(child, Node) else child for child in self.children)

    def within(self, tag):
        parent = self.parent
        while parent:
            if parent.tag == tag:
                return True
            parent = parent.parent
        return False


class Document(HTMLParser):
    VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"}

    def __init__(self, raw):
        super().__init__(convert_charrefs=True)
        self.root = Node("document")
        self.current = self.root
        self.feed(raw)
        self.close()

    def handle_starttag(self, tag, attrs):
        node = Node(tag, attrs, self.current)
        self.current.children.append(node)
        if tag == "br":
            self.current.children.append("\n")
        if tag not in self.VOID:
            self.current = node

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag not in self.VOID:
            self.handle_endtag(tag)

    def handle_endtag(self, tag):
        node = self.current
        while node.parent:
            if node.tag == tag:
                self.current = node.parent
                return
            node = node.parent

    def handle_data(self, data):
        self.current.children.append(data)


def dump(value):
    return json.dumps(value, ensure_ascii=False, indent=2) + "\n"


def digest(value):
    return hashlib.sha256(value.encode() if isinstance(value, str) else value).hexdigest()


def refresh(records):
    def fetch(record):
        result = dict(record)
        try:
            raw = urllib.request.urlopen(record["rawUrl"], timeout=45).read()
            if record.get("sourceKind") == "official-api-snapshot":
                snapshot = json.loads(raw)
                assert snapshot["root_text"]["author_uid"] == "kansai"
                assert snapshot["root_text"]["lang"] == "jpn"
                (ROOT / record["apiResponsePath"]).write_bytes(raw)
                result["apiResponseSha256"] = digest(raw)
                raw = snapshot["root_text"]["text"].encode("utf-8")
            (HERE / "sources" / (record["uid"] + ".html")).write_bytes(raw)
            result.update(status=200, bytes=len(raw), sha256=digest(raw), retrievedUtc=datetime.datetime.now(datetime.timezone.utc).isoformat())
            result.pop("reason", None)
        except urllib.error.HTTPError as exc:
            result.update(status=exc.code, reason=str(exc))
        return result
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as pool:
        return list(pool.map(fetch, records))


def rebuild(retrieval):
    dictionary = json.loads((HERE / "ruby-terms.json").read_text())["terms"]
    readings = {term["text"]: term["reading"] for term in dictionary}
    pattern = re.compile("|".join(re.escape(term) for term in sorted(readings, key=lambda s: (-len(s), s))))

    def ruby(text):
        chunks, previous = [], 0
        for match in pattern.finditer(text):
            term = match.group()
            chunks.extend([escape(text[previous:match.start()]), "<ruby>" + escape(term) + "<rt>" + escape(readings[term]) + "</rt></ruby>"])
            previous = match.end()
        chunks.append(escape(text[previous:]))
        rendered = "".join(chunks)
        # Remove display readings and markup: every original character survives.
        assert Document(re.sub(r"<rt>.*?</rt>", "", rendered)).root.text() == text
        return rendered

    outputs, editions, pending = {}, {}, []
    for record in retrieval["records"]:
        uid = record["uid"]
        base = ROOT / "scripture-bilingual/data" / (uid + ".json")
        if not base.exists():
            base = ROOT / "four-truths/bilingual" / (uid + ".json")
        base_data = json.loads(base.read_text())
        if record["status"] != 200:
            pending.append({
                "uid": uid, "baseDataset": str(base.relative_to(ROOT)),
                "baseParagraphIds": [unit["id"] for unit in base_data["units"]],
                "baseEnglishSegmentIds": [segment for unit in base_data["units"] for segment in unit.get("enSegmentIds", [])],
                "checkedUrl": record["rawUrl"], "status": record["status"],
                "reason": "No official full modern Japanese edition at the checked pinned Kansai path; picture-book Japanese excerpts/editorial renderings and SAT Chinese canon are not full modern Japanese translations.",
            })
            continue
        path = HERE / "sources" / (uid + ".html")
        raw = path.read_bytes()
        assert digest(raw) == record["sha256"], f"Raw source changed: {uid}"
        if record.get("sourceKind") == "official-api-snapshot":
            snapshot_raw = (ROOT / record["apiResponsePath"]).read_bytes()
            assert digest(snapshot_raw) == record["apiResponseSha256"]
            snapshot = json.loads(snapshot_raw)
            assert snapshot["root_text"]["text"].encode("utf-8") == raw
            assert snapshot["root_text"]["author_uid"] == "kansai"
        doc = Document(raw.decode("utf-8"))
        articles = [n for n in doc.root.walk() if n.tag == "article"]
        assert len(articles) == 1 and articles[0].attrs.get("id") == uid
        article = articles[0]
        author = [n.attrs.get("content") for n in doc.root.walk() if n.tag == "meta" and n.attrs.get("name") == "author"]
        assert author == ["関西パーリ語実習会"]
        headings = [n for n in article.walk() if n.tag == "h1"]
        assert len(headings) == 1
        title = headings[0].text().strip()
        footers = [n for n in article.walk() if n.tag == "footer"]
        assert len(footers) == 1
        footer = [n.text().strip() for n in footers[0].walk() if n.tag == "p"]
        assert "by-nc-nd/3.0" in raw.decode("utf-8")
        paragraphs, counters = [], {"p": 0, "h2": 0}
        for node in article.walk():
            if node.tag not in counters or node.within("footer") or node.within("header"):
                continue
            counters[node.tag] += 1
            index = counters[node.tag]
            is_heading = node.tag == "h2"
            local_id = f"{uid}-ja-{'h' if is_heading else 'p'}{index:03d}"
            text = node.text(exclude_references=True).strip()
            if not text:
                continue
            anchors = [n.attrs["id"] for n in node.walk() if n.attrs.get("id")]
            paragraphs.append({
                "id": local_id, "ja": text, "jaRuby": ruby(text),
                "kind": "heading" if is_heading else ("verse" if node.within("blockquote") else "prose"),
                "sourceParagraphId": node.attrs.get("id") or local_id,
                "sourceIdIsLocal": not bool(node.attrs.get("id")),
                "sourceParagraphIndex": index, "sourceTag": node.tag,
                "sourceAnchors": anchors, "sourceTextSha256": digest(text),
            })
        assert paragraphs and any(p["kind"] != "heading" for p in paragraphs)
        source = {
            "label": ATTRIBUTION, "url": f"https://suttacentral.net/{uid}/jpn/kansai",
            "translator": "関西パーリ語実習会（Kansai Pāli Language Practice Group）",
            "license": LICENSE, "licenseUrl": LICENSE_URL,
            "provider": "SuttaCentral", "copyright": "© 2023 関西パーリ語実習会",
            "rawUrl": record["rawUrl"], "sourceKind": record.get("sourceKind", "pinned-repository"),
            "repository": record.get("repository", "https://github.com/suttacentral/sc-data"),
            "revision": record.get("revision", retrieval["revision"]), "repositoryPath": record["repositoryPath"],
            "sha256": record["sha256"], "rawSourcePath": "sutra-reader/japanese/sources/" + uid + ".html",
        }
        if record.get("sourceKind") == "official-api-snapshot":
            source.update({key: record[key] for key in ["apiResponsePath", "apiResponseSha256", "apiTextJsonPath", "retrievedUtc"]})
        text_id = uid + "-ja-kansai"
        text = {
            "schemaVersion": 1, "id": text_id, "uid": uid, "kind": "japanese",
            "title": {"ja": title}, "availability": "full", "languages": ["ja"],
            "contentKind": "complete-official-modern-japanese-edition",
            "paragraphs": paragraphs, "sources": [source], "alignment": ALIGNMENT,
            "idPolicy": "Paragraph IDs ending ja-pNNN / ja-hNNN are stable local IDs within this pinned complete edition; original msdiv anchors are preserved separately. They are not Bilara segment IDs or cross-language alignment claims.",
            "paratext": {"title": title, "footer": footer},
            "coverage": {"kind": "full", "originalEllipsesRetained": True, "editorialAdditions": False, "bodyParagraphCount": sum(p["kind"] != "heading" for p in paragraphs), "headingCount": sum(p["kind"] == "heading" for p in paragraphs)},
        }
        relative = "texts/" + text_id + ".json"
        outputs[HERE / relative] = dump(text)
        editions[uid] = {
            "uid": uid, "textId": text_id, "path": "sutra-reader/japanese/" + relative,
            "availability": "full", "languages": ["ja"], "title": {"ja": title},
            "source": source, "paragraphCount": len(paragraphs), "alignment": ALIGNMENT,
        }
    manifest = {
        "schemaVersion": 1, "revision": retrieval["revision"],
        "attribution": ATTRIBUTION, "license": LICENSE, "licenseUrl": LICENSE_URL,
        "contentPolicy": "Complete official modern Japanese editions only. Preserve every word, punctuation mark, inherited ellipsis, section heading and footer; reference anchors are metadata. No picture-book subtitles, editorial Japanese drafts, SAT Chinese texts, or unrelated suttas are promoted to approved modern Japanese full text. Ruby annotations are display-only and do not change paragraph.ja.",
        "alignmentPolicy": ALIGNMENT, "editions": editions, "pending": pending,
        "coverage": {"selectedPaliUids": len(retrieval["records"]), "fullModernJapaneseUids": len(editions), "pendingModernJapaneseUids": len(pending), "verifiedJapaneseEnglishAlignedUids": 0},
    }
    witness_audit = HERE / "original-witness-pending.json"
    if witness_audit.exists():
        manifest["originalWitnessPending"] = json.loads(witness_audit.read_text())["originalWitnessPending"]
        manifest["coverage"]["originalChineseWitnessesAwaitingVerifiedModernJapanese"] = len(manifest["originalWitnessPending"])
    outputs[HERE / "manifest.json"] = dump(manifest)
    return outputs


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    parser.add_argument("--refresh", action="store_true")
    args = parser.parse_args()
    assert not (args.check and args.refresh), "--refresh and --check are separate operations"
    retrieval_path = HERE / "retrieval.json"
    retrieval = json.loads(retrieval_path.read_text())
    if args.refresh:
        retrieval["records"] = refresh(retrieval["records"])
        retrieval_path.write_text(dump(retrieval))
    outputs = rebuild(retrieval)
    for path, content in outputs.items():
        if args.check:
            assert path.read_text() == content, f"Generated Japanese data stale: {path}"
        else:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(content)
    manifest = json.loads(outputs[HERE / "manifest.json"])
    print(dump({"status": "pass", "check": args.check, **manifest["coverage"]}).strip())


if __name__ == "__main__":
    main()
