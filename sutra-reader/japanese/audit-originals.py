#!/usr/bin/env python3
"""Record pending modern Japanese editions of actual Chinese source documents."""
import argparse
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    index = json.loads((ROOT / "sutra-reader/data/index.json").read_text())
    research = json.loads((HERE / "research/ja-agama-research.json").read_text())
    checked = {record["uid"]: record for record in research["records"]}
    entries = []
    for text_id, metadata in sorted(index["texts"].items()):
        if not text_id.endswith("-original"):
            continue
        path = ROOT / metadata["path"].lstrip("/")
        text = json.loads(path.read_text())
        uid = text["uid"]
        check = checked.get(uid)
        record = {
            "uid": uid, "textId": text_id,
            "baseDataset": str(path.relative_to(ROOT)),
            "baseParagraphIds": [paragraph["id"] for paragraph in text["paragraphs"]],
            "statusModernJapanese": "translation-preparing",
            "originalAvailability": text.get("availability"),
            "sources": text.get("sources", []),
            "japaneseAuthorityOriginalReference": {"label": "東京大学 SAT 大正新脩大藏經（漢文原典）", "url": "https://21dzk.l.u-tokyo.ac.jp/SAT/", "contentLanguage": "lzh", "isModernJapaneseTranslation": False, "verification": "Network CONNECT 403 for SAT and its alternate host; reference service identity is recorded, page contents were not retrieved."},
            "reason": "No verified authoritative modern Japanese full translation of this Chinese witness was recovered. Do not count a modern Japanese Pāli parallel, Chinese chant, picture-book excerpt, editorial draft, or SAT Chinese canon as its full Japanese translation.",
        }
        if check:
            assert not check["japaneseTranslationReturned"]
            assert not any(item["lang"] in ["ja", "jpn"] for item in check["availableTranslations"])
            record["research"] = {"url": check["url"], "responseSha256": check["sha256"], "status": check["status"], "finding": "SuttaCentral official catalogue has no Japanese translation of this exact Chinese Āgama UID.", "catalogueLanguages": sorted({item["lang"] for item in check["availableTranslations"]})}
        else:
            record["research"] = {"url": "https://21dzk.l.u-tokyo.ac.jp/SAT/", "status": "network-connect-403", "finding": "Authoritative Chinese source preserved in sources above; no verified redistributable modern Japanese translation recovered. An inaccessible source is not evidence that a translation is absent."}
        entries.append(record)
    output = {"schemaVersion": 1, "scope": "Selected original Chinese witnesses, distinct from the 69 approved Pāli-to-Japanese editions", "originalWitnessPending": entries}
    content = json.dumps(output, ensure_ascii=False, indent=2) + "\n"
    target = HERE / "original-witness-pending.json"
    if args.check:
        assert target.read_text() == content, "Japanese original-witness audit is stale"
    else:
        target.write_text(content)
    print(json.dumps({"status": "pass", "check": args.check, "originalWitnessPending": len(entries)}))


if __name__ == "__main__":
    main()
