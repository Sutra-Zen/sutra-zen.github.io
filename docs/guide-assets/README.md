# 專頁四語介面與新版繪本

十四個心智圖專頁的封面，和純粹讀經主題卡共用根目錄 `guide-book-assets.json`；每張均取自該繪本目前實際使用的寬圖解析器，保留原路徑、query、2612×1080 尺寸與圖檔 SHA，不另製作第二套插畫。

專頁右上可選繁中、簡中、English、日本語。導覽、繪本入口、主要介面標題、來源動作與中英對讀控制使用所選語言；開啟繪本時保留原場景並帶入語言，新寬圖、原字幕、經文和網頁疊字直接沿用已核定的十四本閱讀器。閱讀後返回專頁仍保留所選語言。導讀分析、心智圖中的原文及漢譯原典維持原文，非繁中介面有明示說明；不把介面切換冒稱整篇經典重譯。

封面完整顯示寬圖，閱讀按鈕放在圖下，避免蓋住角色或圖上文字。手機語言選單及閱讀動作至少 44px。補上較早三本共用字幕切換按鈕的四語文字；十四本 HTML 僅改共用程式的 cache query，原書圖文／分鏡／頁數不動。

六處原專頁唯一的內嵌 cover WebP 已先逐位元組保留在 [legacy-covers](legacy-covers/)，再更換引用；附舊 HTML／data URI／圖檔雜湊及來源版本。舊圖片檔案均未刪除或壓縮。

## 建置

```sh
node scripts/build-guide-book-assets.cjs --check
python3 -B scripts/build-guide-reader.py --check
python3 -B scripts/build-guide-bilingual.py --check
python3 -B scripts/build-four-truths-bilingual.py --check
python3 -B scripts/build-seo.py --check
python3 -B scripts/build-sutra-reader.py --check
python3 -B scripts/check-sutra-reader-corpus.py
```

`guide_reader.py` 只置換自己擁有的 header 控制／資產 marker／封面引用，並逐一驗證原經文與來源卡區塊完整。共用對讀建置及四聖諦建置已有 hook，重建不會蓋掉新介面。專頁 HTML 更新後重新產生讀經目錄及正文版本，防止來源雜湊／版本失同步；本次 212 份正文的全部 ID 與 3,690 個段落物件均與 PR197 相同。

## 驗證與畫面

四語 × 十四專頁 56 案、四語 × 十四本 56 案及 9 案轉向／返回／觸控尺寸檢查通過；5,547 個原分析／來源段落與 154 個原典 blockquote 保留。完整行為測試後，兩個手機 min-height 42→44 的 CSS 變更另做四尺寸檢查，沒有冒稱整套再次重跑。詳見 [validation.json](validation.json)、[evidence](evidence/) 及 [實際畫面](screenshots/)。Chromium 模擬不等同實體 Safari。

讀經器 PR197 已完成正式發布、正常 TLS 237 檔比對與四語實際封面進入／返回、快取日文離線重開，見 [正式站證據](../reader/releases/197/release-proof.json)。PR198的Pages成功、正常TLS268檔通過；直接URL語言返回finding另以後續修正及正式站重測記錄，見[發布狀態](releases/198/status.json)。

PR199已修正上述返回語言finding，Pages48998688468成功、正常TLS274／274及四語讀經4案／專頁回程4案通過，見[後續正式站證據](../reader/releases/199/release-proof.json)。
