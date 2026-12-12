# Official modern Japanese editions

This directory supplies complete official modern Japanese editions of all **69 selected Pāli discourse UIDs** used by the thirteen guide datasets and the separate Four Noble Truths datasets. It does not claim that these editions translate the Chinese Āgama witnesses. A verified parallel relationship remains a relationship between different discourses/recensions.

The translator is **関西パーリ語実習会（Kansai Pāli Language Practice Group）**. Every edition retains the complete source footer and carries the attribution **関西パーリ語実習会訳／SuttaCentral／© 2023／Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported（CC BY-NC-ND 3.0）**, with the [license link](https://creativecommons.org/licenses/by-nc-nd/3.0/).

`retrieval.json` records every authoritative source URL, byte count and SHA-256. Sixty-five sources are pinned to the existing verified SuttaCentral `sc-data` revision `23faa2d0b212c8825e9dd6854556e02afe064a53`. SN 46.51, 46.52, 46.53 and 46.55 were absent from that repository path; active research found their complete official Kansai editions in SuttaCentral's own API. The exact API responses are retained under `research/`, with separate response and extracted-HTML hashes. These four sources are identified as API snapshots, without attributing them to an unverified Git commit. No runtime cross-origin requests are needed.

`sources/*.html` preserves the full original HTML bytes. The builder preserves every canonical word, punctuation mark, inherited abbreviation/ellipsis, verse paragraph, section heading and source footer. Reference anchors such as `msdiv` are retained as metadata and omitted from displayed prose. The `availability: full` designation means the complete published edition, including that edition's own ellipses; it does not expand abbreviated formulas.

The generated `paragraph.ja` remains exact source text. `jaRuby` only inserts display markup using the small explicit dictionary in `ruby-terms.json`; the readings come from existing approved book terms or the author's supplied 五蘊 example. The builder verifies that removing `rt` annotations and markup restores `paragraph.ja` character for character. No automatic kanji reading or newly drafted Japanese translation is included.

Japanese paragraph IDs ending in `-ja-pNNN` and heading IDs ending in `-ja-hNNN` are stable local IDs within this pinned edition. Original source anchors are stored separately. None of these editions has verified Japanese/English Bilara segment alignment, so the production editions do **not** enable a Japanese/English aligned toggle. Test fixtures must be identified separately from the production corpus.

```sh
python3 -B sutra-reader/japanese/build.py
python3 -B sutra-reader/japanese/build.py --check
```

The default build and check are offline. `--refresh` explicitly retrieves the recorded URLs; changing a pinned repository revision requires a reviewed source update. After the corpus builder has generated the original Chinese text documents, `audit-originals.py` records every Chinese witness still lacking a verified modern Japanese translation, including its actual source paragraph IDs. Rebuild this directory after that audit, then rebuild the main corpus to include the updated audit metadata.

The Japanese edition catalogue research for the Chinese Āgamas is recorded separately in `research/ja-agama-research.json`. SuttaCentral's catalogue returned no Japanese translation for any of the 70 selected Chinese Āgama UIDs. Multiple SAT, NDL and Japanese Wikisource endpoints were blocked by the execution environment's CONNECT 403; that is recorded as an access limitation, never proof that an edition does not exist. SAT Chinese Taishō text is an authoritative original-source reference and is not promoted to modern Japanese translation. Picture-book Japanese excerpts, editorial renderings, Chinese chants and unrelated Pāli translations are likewise not counted as modern Japanese translations of the Chinese witness.
