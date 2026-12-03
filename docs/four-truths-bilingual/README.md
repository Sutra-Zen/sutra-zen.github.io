# 四聖諦專頁中英對照試版

2026-12-03；`feat/four-truths-bilingual` 基於正式 main `0c9c36c329aa30574ba7951b1b6260c2fa3cb22b`。只擴充四聖諦專頁的原經卡片，供試看後決定是否展延至其他十三個主題。

## 閱讀行為

- 原有漢譯經文、註解導讀、巴利對讀與五張來源卡保留。
- 阿含卡片新增「南傳中英對照」入口，原南傳卡新增「本經中英對照」。
- 在原頁展開完整譯文，英文在上、莊春江中文在下；「隱藏中文／顯示中文」只作用於目前展開的這部經。
- 英文譯者為 Bhikkhu Sujato，來源為 SuttaCentral；中文採 SuttaCentral 收錄的莊春江譯本。完整正文已預先寫入 HTML，沒有執行時跨站抓文。
- 無 JavaScript 時可用原生展開閱讀兩語；有 JavaScript 時提供中文切換與共用段落的直接定位。

## 已核實的平行經

| 四聖諦原來源卡 | 本地南傳中英對照 | 單元 |
| --- | --- | --- |
| 《增壹阿含經》25.1 | SN 56.21〈拘利村經第一〉 | 7 |
| 《中阿含經》30〈象跡喻經〉 | MN 28〈象足跡譬喻大經〉 | 29 |
| 《雜阿含經》379 | SN 56.11〈法輪轉起經〉 | 共用下列34單元 |
| 原 SN 56.11 卡 | SN 56.11 本經 | 34 |
| 《心經》T251 | 維持原漢譯來源 | 不創造南傳平行 |

平行關係由 SuttaCentral 官方 parallels API 核對。SA379 另有 SN56.12 的 full 平行，但本試版選用原專頁已引用的 SN56.11。這些是不同傳承的平行文本，不將漢譯阿含當成莊春江南傳中譯。

## 原文、配對與授權

三經共70個語義配對單元，包含英文241個正文 segment（含10個原空 segment）、中文73個正文段，以及獨立保留的MN28中文經末題記。每語正文去 Unicode 空白後的原字符序列與固定來源完全相同；原ID依序覆蓋一次。中文來源沒有 Bilara segment ID，中文段落與雙語單元ID由本版建立。

分段依兩譯本實際經義配對，不按段落數直接 zip。原有重複句與省略不補寫；SN56.11天眾傳聲、SN56.21問答與偈、MN28四大／觸受／蘊的較長句群均單獨記錄決策。

- [來源研究與證據範圍](source-research.md)
- [來源固定版本與 SHA](pinned-source-manifest.json)
- [70單元配對報告](alignment-report.md)
- [原文完整性驗證](fidelity-audit.json)
- [獨立逐單元審閱](independent-pairing-audit.md)
- [來源打包清單](source-review-package-manifest.json)
- [讀者可見的來源與授權](../../four-truths/bilingual/attribution.html)

英文依 CC0；中文及本版對照重排依 CC BY-NC-SA4.0，署名莊春江及來源，說明只調整版面和段落配對。中文授權證據分列：SC官方同作者新增經的家屬授權footer，及獨立印經專案引述工作站全站總則。原莊站此環境回403，三部舊SC鏡本footer未追補授權，因此不聲稱直接讀取原站或把全部SC內容當成CC0。

## 維護與驗證

資料在 `four-truths/bilingual/{sn56.21,mn28,sn56.11}.json`；靜態頁由 `python3 -B scripts/build-four-truths-bilingual.py` 更新，`--check` 核對同步。不會替換既有原經文字。

本輪實際檢查：

- 系統 Chromium／Playwright 的桌面1440×1000、iPad橫向1180×820、iPhone直向390×844與橫向844×390；完整70單元HTML與資料逐字相同、4張卡入口、中文切換、鍵盤、直接雜湊定位、無橫向溢出與JS例外。
- 關閉JavaScript仍可展開兩語；頁面載入後離線仍可展開和切換。
- 原頁移除新增UI後，除空白行外同正式來源；遊戲2D／3D／2.5D及原讀本來源無差異。
- JS語法、靜態生成同步、15頁SEO／sitemap／robots／原Google驗證檔檢查通過。

[瀏覽器紀錄](browser-validation.json)、[來源保留與本地網址驗證](preservation-validation.json)。實體iPhone／iPad Safari和安裝PWA未測；不宣稱本輪有實機結果。

## 實際執行截圖

![原卡新增入口](source-card-entry.png)
![中英對照](bilingual-ipad.png)
![關閉中文](english-only-ipad.png)
![手機直向](bilingual-iphone.png)

作者於2026-12-03授權發布此試版，沿[PR153](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/153)與既有main/root Pages流程上線；exact合併SHA、Pages與正式站功能驗證記錄於該PR的發布紀錄。另匯出[單一HTML試閱檔](preview.html)（CSS、正文及切換程式內含），於localhost載入並離線切換驗證；受管理瀏覽器禁止直接file URL，未宣稱該scheme或實體Safari已測。
