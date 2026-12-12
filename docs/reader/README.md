# 純粹讀經

目前PR199已正式發布：Pages48998688468成功、274／274正常TLS與四語讀經／專頁實際操作均通過；[正式證據](releases/199/release-proof.json)。

正式入口：[純粹讀經](https://sutra-zen.github.io/sutra-reader/?lang=zh-Hant&return=ag)。遊戲封面依序為「開始／繼續旅程」、「純粹讀經」、「設定」。十四個主題第一次即可選讀，不需要解鎖，也不會改動遊戲進度或繪本書籤。

閱讀時輕點中央收合工具列；左右側或底部按鈕捲動一個閱讀畫面，不跳到其他經。Aa 提供 18／21／24／28 CSS px、暖紙／白紙／夜間。目錄可換篇、切換實際經本、查來源、回主題或封面。經文、選取、捲動與系統放大保持一般網頁行為。字級、顯示語言、轉向及重開以穩定段落 ID 與段內比例恢復位置；不同實際經本分開記憶。

## 四語與涵蓋範圍

- [繁中](https://sutra-zen.github.io/sutra-reader/?lang=zh-Hant&return=ag)、[簡中](https://sutra-zen.github.io/sutra-reader/?lang=zh-Hans&return=ag)、[English](https://sutra-zen.github.io/sutra-reader/?lang=en&return=ag)、[日本語](https://sutra-zen.github.io/sutra-reader/?lang=ja&return=ag)。沿用遊戲的語言偏好，也可在讀經主題頁另選語言；`zh-TW`／`zh-CN` 正規化為相應字形。
- 全部 14 專頁的 96 張來源卡均有映射，合併為 91 個主題內條目：88 選經與 3 延伸資料。選經中 77 條至少有一個完整版本、11 條只有原專頁節錄；「全文」不表示每個漢譯版本也已補成全文。
- 212 份共用正文：69 份完整南傳中英、69 份官方現代日譯、74 份原漢譯／延伸文本。同經跨主題共用正文；不以相近主題猜平行經。
- 中文對讀預設同一語意單位中文在上、英文在下；Aa 可各自開關，至少保留一種。阿含與南傳是兩個實際經本，首次換本從篇首，不硬按段號對齊。英文介面直接顯示英文正文。
- 日文採関西パーリ語実習会／SuttaCentral 官方完整現代日譯，65 份固定 GitHub 版本、4 份官方 API 快照。69 個所選南傳 UID 全部具日譯；**不代表 72 份漢譯經典底本本身已具現代日譯**。日文頁面明示實際經本、平行／相關關係與漢譯日譯待備狀態。沒有可核實譯文的條目保留來源；有實際英文才提供明示的改讀英文動作。
- 東京大學 SAT、國立國會圖書館與日文維基文庫的查找結果、存取限制、未備漢譯底本與段落 ID 均另記。SAT 漢文原典不冒稱現代日譯；本環境的 CONNECT 403 不代表不存在該譯本。
- 正式經文的日英同段對齊目前 **0 篇**，所以不顯示未核實對照開關。日英並排／窄螢幕及特大字上下排列功能以明示的獨立測試資料驗證，沒有把測試文放進正式目錄。振假名預設開啟；去除 ruby 後逐字還原原日文。
- 簡體為 OpenCC 0.1.7 字形轉換顯示，保留繁體原字入口；不是新增核定譯文。

逐主題／逐篇統計、全文與節錄、對讀證據見 [COVERAGE.md](COVERAGE.md) 與 [coverage.json](coverage.json)。日譯來源、授權及研究見 [Japanese README](../../sutra-reader/japanese/README.md)。各篇來源抽屜保留實際譯者、版本與授權；MN10 中的 DN22 補讀另逐段標明，不說成 MN10 原譯全文。

## 架構、儲存與離線

`sutra-reader/` 是獨立靜態模組；不匯入遊戲世界、怪獸、地圖或存檔控制器。兩個遊戲入口共用小型 `play/sutra-reader-entry.js`；一般開站先顯示封面，按開始才播放既有序章／電車並載入世界。原完成、退場、待處理劇情與明示地圖深連結保持原流程。

讀經只寫 `sutrazen.reader.v1`。回封面僅接受 `return=ag|legacy`，分別回 `/game_antigravity/?screen=title` 或 `/game/?readerReturn=1`，不重播序章。閱讀時沒有遊戲音樂；返回遊戲仍尊重原音樂偏好。

本專案原本只有遊戲 manifest、沒有 Service Worker。本批新增僅控制 `/sutra-reader/` 的 worker 與四語 manifest，不接管遊戲路由。先快取閱讀介面和目錄，正文按需下載，核對資料版本、UID、SHA-256 後才顯示及快取。已快取正文可離線重開；未快取正文顯示當地語言說明與重試。首次安裝尚未控制頁面時的多篇請求會逐一排隊，不讓遲到的舊請求取代目前文章。目錄與正文按資料版本配對，拒絕新目錄混舊正文。

## 重建與檢查

經文從本地既有資料重建；網頁執行時不跨站抓經、不另手抄第二套正文。

```sh
python3 -m pip install -r scripts/requirements-sutra-reader.txt
python3 -B scripts/build-sutra-reader.py
python3 -B scripts/build-sutra-reader.py --check
python3 -B scripts/check-sutra-reader-corpus.py --output /tmp/reader-corpus-check.json
python3 -B sutra-reader/japanese/build.py --check
python3 -B sutra-reader/japanese/audit-originals.py --check
python3 -B scripts/build-seo.py --check
```

日文 `build.py` 預設只讀固定本地來源；`--refresh` 才從記錄的權威 URL 更新。原漢譯待備清單變動後先重建日文資料，再重建主目錄。完整指令、瀏覽器案例、實際畫面及已知舊測試限制見 [VALIDATION.md](VALIDATION.md) 與 [SCREENSHOTS.md](SCREENSHOTS.md)。Chromium 尺寸／觸控與放大布局模擬不等同實體 iPhone、iPad Safari 或系統安裝 PWA。

原附件 [REQUIREMENTS.md](REQUIREMENTS.md) 為設計依據；其中試做階段的發布限制已由作者後續兩次「直接發佈上線」指示取代。實際發布證據記於 PR 與交接檔。
