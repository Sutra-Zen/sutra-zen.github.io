# 純粹讀經驗證

詳細結果及方法限制見 [validation.json](validation.json) 與 [evidence](evidence/)。這些是不同範圍的案例組，不相加成唯一經文頁數。目前PR199已完成正式發布：Pages48998688468成功、274／274正常TLS、四語讀經4案與專頁返回4案通過，見[正式證據](releases/199/release-proof.json)。下表保留PR197固定來源的初版基準。

| 範圍 | 結果 |
| --- | --- |
| 兩個封面、四語、手機直橫、新／舊存檔、實際返回與原旅程 | 42／42 |
| 閱讀器互動、三種中英顯示、版本切換、定位／重開、選字、儲存失效 | 25／25 |
| 特大字／196 CSS px、經本題記、MN10 補讀、來源／字形、頁距與末頁 | 8／8 |
| 獨立檢查：日英測試資料、大字四尺寸、焦點、手勢誤觸、選字方向鍵、返回網址 | 57／57 |
| 真 Service Worker：首次安裝競速、已／未快取、重開／新分頁、四語重試、損毀／換版拒絕、儲存寫入失敗 | 17／17 |
| 原始內容逐字核對 | 96 張來源卡、1,923 中英語意單位、53 題記、294 段原卡引文 |
| 官方日譯逐字核對 | 69 經、1,485 本文／標題段、207 題記、1,189 處 ruby 還原 |

PR197初版的來源保護比對：原書／原圖／經文資料／劇情／核心存檔／音樂及永久 Google 驗證共 1,415 個追蹤路徑，相對起點 `d214d9c463f76f1388d681ed8158df2e563b56ca` 沒有變動；無刪除檔案。新版封面只改引用，使用各本遊戲目前實際寬圖路徑與 query，舊圖仍保留。Google 原 SHA-256 持續為 `05359eab14af74d4d9e757d4c4c179ee57c1c455986e09c0bebbdee637f86225`。

修正並保留了實際發現的問題：工具列收合後返回仍 inert、日文改讀英文的續讀經本被重選、文字選取／Shift 方向鍵誤翻頁，以及首安裝前多篇載入的遲到請求搶掉快取。首輪失敗與針對性重測留在開發證據目錄，公開結果不把失敗回寫成通過。正式日英對齊數為零；並排功能只用明示的獨立測試文本驗證。

暖紙小字對比為 4.545（紙面）／4.827（卡片），正文對比約 10.58。所有四語來源、錯誤與離線重試都實際操作；原文缺譯不會默換語言或造譯者署名。

PR199後續的讀經殼 `sutra-reader-20261212-2` 另完成20／20真離線與更新重試測試，保留舊目錄／記憶體快取換版、日文介面英文正文及定位偏好；[當前報告](../game-playtest/evidence/reader-retry-offline.json)。前述17案屬PR197基準，未把不同來源快照相加成唯一案例。

## 重跑

先啟動本站靜態 HTTP 伺服器，再執行 UI 測試；入口及離線測試也可自啟本地伺服器。需安裝 Playwright 與 Chromium，Python 依賴見 `scripts/requirements-sutra-reader.txt`。

```sh
python3 -B scripts/build-sutra-reader.py --check
python3 -B scripts/check-sutra-reader-corpus.py
node scripts/build-guide-book-assets.cjs --check
READER_ORIGIN=http://127.0.0.1:8000 node scripts/check-sutra-reader-ui.cjs
node scripts/check-sutra-reader-entry.cjs
node scripts/check-sutra-reader-offline.mjs
python3 -B scripts/build-seo.py --check
git diff --check
```

UI 測試輸出可設 `READER_UI_OUTPUT`；入口可設 `SUTRAZEN_BASE_URL`／`SUTRAZEN_ENTRY_OUTPUT`／`PLAYWRIGHT_MODULE`；離線故障測試用未占用 loopback origin，可設 `SUTRA_READER_QA_ORIGIN`／`SUTRA_READER_QA_OUTPUT`。不得指向正式站注入故障。

## 範圍限制及舊檢查

- 所有瀏覽器數字均為 Chromium 實際 DOM／輸入／網路測試。實體 iPhone／iPad Safari、原生 pinch、系統 PWA 安裝與真磁碟配額耗盡未測；200% 為等效 CSS 視口重排，不冒稱系統縮放操作。儲存配額測試為精確注入寫入失敗。
- `build-game-entry.py --check` 及 `check-single-game-entry.mjs` 的舊封存 guard 預期 `game2D/index.html` SHA `04a7a361…`，目前 main 與本批同為 `4dad9cef…`；封存檔未改，實際產生的 `/game/` 模板與現檔完全一致。沒有修改 guard 掩蓋既存差異。
- 舊 `check-game-prologue.py`／`check-game-outro-order.py` 保護基準停在更早的十四冊重製前；舊 `check-seo.py` 在通過 15 個 head／sitemap／robots／Google 後，也因舊正文基準停止。這些歷史整套檢查不列為通過；本批另做現行 main 的來源保護，SEO 建置同步檢查通過。
- 舊劇情檢查預期開站立即出序章，與本批「先封面，可直接讀經」的新需求不同；原序章／首趟電車／完成退場由新入口測試實際操作。舊 reader-policy 的 locked URL 比對未容許既有 `v` query，故逾時；沒有改動該權限控制器。舊 site-migration 的第三方 Lucide 載入在本環境逾時，不列為成功。
