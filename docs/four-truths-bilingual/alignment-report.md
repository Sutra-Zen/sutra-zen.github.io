# 三經完整中英對齊報告

已freeze：2026-12-02T23:29:25.910701+00:00。70個完整對讀單元；Sujato英文241個正文seg（含10個原始空seg）、莊春江中文73個正文段，全部依來源順序覆蓋一次。MN28另有1段經末題記獨立保留。

| 經 | 單元 | 英正文seg（含空） | 英空seg | 中正文段 | 另存題記 |
| --- | ---: | ---: | ---: | ---: | ---: |
| sn56.11 法輪轉起經 | 34 | 57 | 2 | 37 | 0 |
| sn56.21 拘利村經第一 | 7 | 20 | 1 | 7 | 0 |
| mn28 象足跡譬喻大經 | 29 | 164 | 7 | 29 | 1 |

## 方法與覆蓋

- 逐段通讀Bhikkhu Sujato英文與莊春江中文，按原文語義段落／完整句群手工指定映射；沒有用陣列位置zip。
- 英文保留真正的Bilara segment IDs；中文HTML沒有對應segID，以各經正文p元素順序建立本地zhParagraphIds。unit IDs亦為本地穩定編號，不冒充SuttaCentral雙語配對ID。
- 正文以純文字保存，英文在上、中文在下；只清HTML呈現、調整空白與換行，不改字、標點、括號、略號，不自行翻譯、補譯或展開省略。
- 所有英文正文seg含空字串均分派一次，所有中文正文段分派一次，均維持來源順序。經名、譯者、來源、編輯註、經末題記與正文分開。
- 原始三份中文HTML均沒有a或sup註腳，因此notes為空；未刪除任何正文註腳文字。MN28的endsection經末題記保存在paratext.colophons。
- builder完成逐單元和全經核對，再用不同HTML實作lxml直接讀取另行取得的pinned原檔獨立驗證；只移除Unicode空白後逐字比對，不做NFC/NFKC或其他文字正規化。

`fidelity-audit.json`記錄獨立lxml核對：原API中文HTML與pinned sc-data原檔逐bytes相同；兩套獨立下載的英文Bilara原檔逐bytes相同。逐單元與整部正文去白空間後全部逐字相同，所有ID無漏、無重複、無重排。英文共17436個非空白字碼點，中文共6736個。

中文經名、header/footer與譯者資訊另存extraction檔；MN28的「象足跡譬喻大經第八終了。」存於`paratext.colophons`，沒有虛構英文對句。兩短經共6個英文標題seg與MN28的2個標題seg均不算正文。

## 來源

- 中文：莊春江，SuttaCentral sc-data `910f1e62bd588ec449e306bcf75e717398cd000e`。
- 英文：Bhikkhu Sujato，SuttaCentral bilara-data `f6d46478c00fe266557f4520d0ca6cf3af7a9f05`。
- 三經逐檔raw URL、原始bytes SHA-256與擷取時間見`pinned-source-manifest.json`；本總報告JSON亦逐經附來源與freeze雜湊。
- 英文API snapshot只有metadata，正文取固定commit的Bilara JSON；中文取API translation.text，並已證實與固定commit原HTML完全相同。
- 阿含與南傳平行關係的研究另見`source-research.json`，本對齊資料配的是同一部南傳經的兩個現成譯本，沒有把阿含與南傳逐句視為相同。

## 難配對與原譯差異

- sn56.11-u004, sn56.11-u005：英文第3組四seg分屬中文兩段：3.1–3.3為問答及八正道，3.4為重結中道功用。沒有按英段號整組強制對齊。
- sn56.11-u009：中文道諦八正道列舉原作『正見、……（中略）正定』，英文4.10完整列舉。保留各原譯，不替中文補寫。
- sn56.11-u011, sn56.11-u012, sn56.11-u013, sn56.11-u014, sn56.11-u015, sn56.11-u016, sn56.11-u017, sn56.11-u018, sn56.11-u019, sn56.11-u020：英文5.2–8.2的『Such was the vision that arose in me …』保留原省略；中文原譯逐次寫出眼、智、慧、明、光生起。每一知諦／應作／已作語義獨立配對，不擴寫英文。
- sn56.11-u029：英文12.3–12.11由四大天王一路至梵眾天，12.4為空字串，只在12.11完整重述宣言；中文29–32段在四大天王之後、梵眾天之後各有完整宣言。合成一個傳聲句群可完整容納兩譯不同的重複／省略方式，避免複製英文宣言或讓中文一段失配。
- sn56.21-u003：中文第三段把總說、問答、逐諦重述合成一段，並保留『……（中略）』；英文從1.3跨入2.1–2.5，以簡短四諦清單表達。兩方各依原文保留，沒有補足省略公式。
- sn56.21-u006, sn56.21-u007：每首偈保留完整句群；英文四個seg合為一首中文雙行偈。中文原HTML的br轉為換行，英文seg以換行相接。
- mn28-u016, mn28-u025：中譯在媳婦譬喻後完整重述平靜不確立的句群；英譯同位置的 mn28:10.6–10.7、25.6–25.9 為原始空字串。兩單元保留各自原文，空seg亦逐一登錄，未補寫英文。
- mn28-u018, mn28-u020：中譯水界與火界各以一個原始HTML段落包含外界變化、無常、略文及平靜確立；英文分成數個節號。按整段語義合併相應英文節號，保留雙方原有省略記號，未展開重複。
- mn28-u026, mn28-u027：中譯第26段在五取蘊列名後才分段，對應英文26.1–28.1；第27段從『他這麼了知』開始，對應28.2–28.10。分界按中譯原始段落及句義判定，未依英文節號整節硬配。
- mn28-u028：末六處段，耳鼻舌身四處在兩譯均為原有略文，須連同意處完整句群才構成同一語義段。英譯 mn28:37.1 直接接續『mind』，不可拆離前四個略文seg；整組對中譯第28段。
- mn28-u013, mn28-u018, mn28-u020, mn28-u022：對齊表示原典同一段落的兩個既有譯本，並非逐詞等義保證。例如英文『great age』與中文『這麼大的』、水界末英文『tip of the toe』與中文『手指節高』、火界消滅的地物列舉有譯法差異；原文全保留，不校改任一譯本。
- mn28-u029：英譯mn28:38.15是原始空字串，併入結尾單元以覆蓋所有正文seg。中文另有class=endsection的『象足跡譬喻大經第八終了。』，按經末題記存於paratext.colophons，不冒充有英文配對的正文。

## 逐單元決策與可重建性

`alignment-report.json`的`decisions`列齊70個單元，每個記英文seg IDs、中文本地段ID與配對理由；各經的`*-alignment-report.json`及`extraction-*.json`保留更細來源邊界。

依序執行`build-short-alignments.py`、`build-mn28-alignment.py`、`validate-alignment-fidelity.py`、`build-alignment-report.py`可從現有原檔重建並核對。本報告生成未改寫任何既有unit。

## 署名與授權紀錄

英文：Bhikkhu Sujato，SuttaCentral，CC0 1.0；官方證據為固定commit的`bilara-license-pinned.md`。

中文：莊春江譯；來源為莊春江工作站／SuttaCentral鏡本。採用的說明為「本頁僅重排中英對讀，未改寫譯文；中譯與對讀重排依CC BY-NC-SA 4.0分享」。來源研究保留證據範圍：三份legacy HTML自身沒有授權段落；官方SC同譯者AN4.169 footer明示家屬CC BY-NC-SA 4.0，另有印經專案逐字引述原站全站條款。原站在本環境連線受阻，沒有宣稱已直接核實原站或將中文列為CC0。詳見`source-research.json#licensing`及所附證據檔。

- 英文授權：https://creativecommons.org/publicdomain/zero/1.0/
- 中文授權：https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hant

本報告的freeze僅指此批artifact正文與對齊映射；UI與repo驗證由root另行記錄。
