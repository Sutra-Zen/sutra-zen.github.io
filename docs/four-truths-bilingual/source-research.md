# 四聖諦專頁：中英對讀來源核對

2026-12-03（臺北）。只讀研究已定稿；未修改 repository。供四聖諦專頁試版使用，範圍只含三份南傳經的完整英文／莊春江中文與核實的阿含平行關係。

## 現有專頁與南傳平行

| 現有專頁原經 | 對讀的南傳經 | 證據 |
| --- | --- | --- |
| 《增壹阿含》EA25.1 | SN56.21〈拘利村經第一〉 | SuttaCentral parallels API 將 SN56.21 列 full |
| 《中阿含》MA30〈象跡喻經〉 | MN28〈象足跡譬喻大經〉 | SuttaCentral parallels API 將 MN28 列 full |
| 《雜阿含》SA379 | SN56.11〈法輪轉起經〉 | SuttaCentral parallels API 將 SN56.11 列 full；另列 SN56.12，這次選專頁已引用的 SN56.11 |
| 專頁已有 SN56.11 | 同一 SN56.11 | 同經的兩種翻譯 |
| T251《心經》 | 本輪不加南傳對應 | 沒有核實的直接巴利平行，不創造對應經 |

三份 parallels API 原始回應保留為 `ea25.1-parallels.json`、`ma30-parallels.json`、`sa379-parallels.json`，網址分別為 `https://suttacentral.net/api/parallels/<uid>`。full 是整經平行的分類，並不表示北傳與南傳每句完全相同。因此新功能應在卡片說明「南傳平行經」，中英兩行配的是同一巴利經的英文與中文，原有阿含漢譯入口保留。

## 原始譯文與可重現版本

英文：SuttaCentral／Bhikkhu Sujato。官方 `suttacentral/bilara-data` published commit `f6d46478c00fe266557f4520d0ca6cf3af7a9f05`。逐段原 JSON 仍用原 segment ID 及原順序；頁首標題與正文分開。

中文：莊春江譯。官方 `suttacentral/sc-data` commit `910f1e62bd588ec449e306bcf75e717398cd000e` 的 legacy HTML；footer 明示莊春江譯，來源為 `agama.buddhason.org`，由 Bhikkhu Sujato 為 SuttaCentral 整理。三份 immutable HTML 與 SC API `translation.text` 的 UTF-8 bytes 完全相同。原莊站目前在此環境 HTTP／HTTPS 均遇到 403，故來源核對使用官方 SC 鏡本，不宣稱已直接打開原站。

| 經 | 英 JSON segments（含標題／正文） | 莊中文段數（不含 footer） | 原生資料 |
| --- | --- | --- | --- |
| SN56.11 | 60／57 | 37 | `sn56.11-sujato.json`、`sn56.11-zhuang.html` |
| SN56.21 | 23／20 | 7 | `sn56.21-sujato.json`、`sn56.21-zhuang.html` |
| MN28 | 166／164 | 30 | `mn28-sujato.json`、`mn28-zhuang.html` |

逐檔 immutable URL、bytes、SHA-256 見 `pinned-source-manifest.json`，原始 API 回應另存於 artifact 作研究證據。中文 30 段中，MN28 最後一段是經末題記，應另作 paratext 保留。

## 對齊原則

莊譯是無 segment ID 的 HTML，不可宣稱與 Bilara 原有相同 ID；段數亦與英文不等。使用人工核對的語義單元，將一個或多個連續英文 segment 配到中文完整段落或連續句群，保留原文與來源邊界，不能直接 zip 段號。

原兩譯的中略／展開可能不同，照各自來源保留，可用簡短編輯註說明差異，不增補自譯。標題、正文、經末題記及原頁 footer 需區分。中英對照只是重排，沒有重寫任何經文；隱藏中文是顯示控制，不改動原資料。

`<uid>-paragraphs.json` 是本研究產生的原文邊界摘錄；實際人工對齊檔與檢查由 alignment 代理另行交付，不覆寫 immutable 原檔。

## 授權與署名

英文為 Bhikkhu Sujato 在 Bilara 的翻譯；官方 pinned `LICENSE.md` 明示 CC0 1.0 Universal。保留英文譯者與 SuttaCentral 來源連結。證據：`bilara-license-pinned.md`。

中文採 **CC BY-NC-SA 4.0** 的署名、非商業性與相同方式分享條件。可用署名／說明：「莊春江譯；來源：莊春江工作站／SuttaCentral 鏡本。本頁僅重排中英對讀，未改寫譯文；中譯與對讀重排依 CC BY-NC-SA 4.0 分享。」授權連結：<https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hant>。英文 CC0 與中文條件分開標示。

授權證據分層保存：

1. 官方 SC `AN4.169` 的同作者 HTML footer 直接寫明家屬決議開放分享、姓名標示－非商業性－相同方式分享 4.0，見 `zhuang-license-official-an4.169.html`。這是同作者另一經的直接官方證據。
2. `LZong-tw/buddhason-a4-print` commit `821cab23af94f422b90aced332ce23ea0357781f` 的 `LICENSE-CONTENT.md` 逐字引用莊站 `menu.js`／`show_foot()`：「除另有註明外，本站內容採用……CC BY-NC-SA 4.0」，並記錄 2026-12 讀取。保存為 `zhuang-license-thirdparty.md`。這是站點總則的公開轉引，並非本環境直接讀到原站。
3. 本次三經的早期 SC HTML footer 已列譯者／出處，未追補明示授權，也沒有不同的版權聲明。不能把這三經的 footer 描述成已明載 BY-NC-SA，或把 SC 全站／莊譯一概標為 CC0。
4. 官方 SC 授權頁原始字串 `licensing_en.json` 說明 legacy 外部譯文須依權利人的條件；不適用 Bilara 一概 CC0。

本輪為免費非商業專頁試版，依上述同作者官方條款與站點總則的交叉證據保留署名、來源、BY-NC-SA 連結與版面重排聲明。詳細證據範圍與原站未直接讀取的限制留在開發文件，介面只需正確署名與授權連結。

## 建議打包

以 `source-review-package-manifest.json` 的 allowlist 為準：三份 immutable 英 JSON、三份中文 HTML、三份平行 API 回應、pinned source manifest、必要作者資料、四份授權證據，以及本報告。搜尋結果、整頁 API 重複副本、GitHub commit 的大型回應不必放進 repository。manifest 列每檔 SHA，排除自身以免自指。後續引用只讀，來源研究已 freeze。
