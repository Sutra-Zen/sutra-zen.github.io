> **2026-12-12 最新狀態：第14本《七覺支》已完成四語／高清寬圖與驗證，十四本四語版皆已完成。** 最新來源、日文譯文區分及分批驗證見 [HANDOFF.md](HANDOFF.md) 最新段落與 `seven-factors/book/validation.json`。以下為保留的歷史技術指南／接手任務（含舊待辦表），請勿依舊清單重做已完成書籍。確切Pages與正式站發布證據另記發布PR。

> **2026-12-10 最新狀態：第01～13本已完成，只剩第14本《七覺支》37步。** 本文下方「03～13待辦」與黑邊裁切／模糊接景／固定1.35比例是當時紀錄，請先讀 [本週總交接](WEEKLY_HANDOFF_2026-12-07_TO_2026-12-10.md)、[下一位AI prompt](SEVEN_FACTORS_AI_PROMPT.md) 與 [Book14原始盤點](SEVEN_FACTORS_HANDOFF_BASELINE.json)，依作者後續接受的清楚手繪全幅重畫、中央敘事區、原圖真比例及實際驗證規範接手。歷史正文保留，不重做已完成書籍。

# SutraZen 繪本四語化＋寬版高清擴圖 交接技術指南（供 GPT / Codex 接手剩餘 12 本專用）

> **文件目的**：本指南專為接手 **第 03～14 本繪本（共 12 本）** 的多國語（繁體中文／简体中文／English／日本語）與 `2.42:1` 高清寬圖＋網頁疊字升級而寫。  
> **最高原則**：**只改動剩餘 12 本繪本及必要的閱讀器登錄點，完全不要動遊戲大地圖、3D 模型、尋路地形、音樂、城池、書架介面、舊版 `/game/`、SEO 與驗證檔**，以確保原作者與 Antigravity 後續接手時零衝突、零混亂。

---

## 一、已完成進度與剩餘 12 本清單

| 編號 | Book ID (`catalog.js`) | 書名（繁中） | 讀本目錄 | 導讀頁（含現成中英對照） | 固定頁數 (`totalSteps`) | 狀態 |
|---:|---|---|---|---|---:|---|
| 01 | `four-truths` | 四聖諦 | `four-truths/book/` | `four-truths/index.html` | 29 | **已完成（參考範本 A：含去字重做網頁疊字）** |
| 02 | `five-aggregates` | 五陰 | `five-aggregates/book/` | `five-aggregates/index.html` | 54 | **已完成（參考範本 B：3:2 擴 2.42:1＋三格漫畫寬翼遮暗＋星空總結）** |
| 03 | `six-senses` | 六處 | `six-senses/book/` | `six-senses/index.html` | 115 | 待辦 |
| 04 | `twelve-links` | 十二因緣 | `twelve-links/book/` | `twelve-links/index.html` | 77 | 待辦 |
| 05 | `eightfold-path` | 八正道與十善業道 | `eightfold-path/book/` | `eightfold-path/index.html` | 110 | 待辦（注意 `catalog.js` 有 `?collectionPageVersion=2`） |
| 06 | `four-fruits-ten-fetters` | 四向四果與十結 | `four-fruits-ten-fetters/book/` | `four-fruits-ten-fetters/index.html` | 75 | 待辦 |
| 07 | `four-purities-six-recollections` | 四不壞淨與六念 | `four-purities-six-recollections/book/` | `four-purities-six-recollections/index.html` | 95 | 待辦 |
| 08 | `mindfulness` | 四念處與四顛倒 | `mindfulness/book/` | `mindfulness/index.html` | 111 | 待辦 |
| 09 | `right-effort` | 四正勤 | `right-effort/book/` | `right-effort/index.html` | 81 | 待辦 |
| 10 | `anapana` | 安那般那與止觀 | `anapana/book/` | `anapana/index.html` | 119 | 待辦 |
| 11 | `iddhipada` | 四如意足 | `iddhipada/book/` | `iddhipada/index.html` | 82 | 待辦 |
| 12 | `four-jhanas` | 四禪 | `four-jhanas/book/` | `four-jhanas/index.html` | 131 | 待辦 |
| 13 | `five-roots-powers` | 五根五力 | `five-roots-powers/book/` | `five-roots-powers/index.html` | 75 | 待辦 |
| 14 | `seven-factors` | 七覺支 | `seven-factors/book/` | `seven-factors/index.html` | 37 | 待辦（注意 `seven-factors` 使用 `readingSteps` 的 `page + cue` 結構） |

> **頁數鐵律**：每本書的四個語言（`zh-Hant` / `zh-Hans` / `en` / `ja`）都必須維持與 `play/collection/catalog.js` 的 `totalSteps` **完全相同的頁數與分鏡索引**，書籤與主線完成判讀才不會錯位。

---

## 二、嚴格修改邊界（DO / DO NOT）

### 允許修改的檔案（僅限以下範圍）
1. 目標繪本讀本目錄：`<book-dir>/book/`
   - 新增 `<book-dir>/book/i18n.js`
   - 更新 `<book-dir>/book/index.html`（若該書抽離 CSS/JS 則同步更新 `book.css` / `book.js`）
   - 若有製作高清寬版擴圖／無字潔淨底圖：新增於 `<book-dir>/book/images/wide/`（**絕不覆寫或刪除原圖**）
2. 遊戲閱讀器語言登錄（僅限以下 3 處極小範圍）：
   - `game_antigravity/reader.js`：
     - 將完成的 `bookId` 加入 `MULTILINGUAL_BOOKS`
     - 在 `READER_UI` 的四個語言 `bookTitle` 補上該書譯名
     - 若 `wideScale` 非 `1.35`，在該書的 `#wide-art` 設定 `wideArt.dataset.wideScale = String(i18n.WIDE_SCALE)`（`reader.js` 已自動讀取 `dataset.wideScale`，通常不需再改邏輯）
   - `game_antigravity/index.html`：更新設定頁下方提示文字（列出已支援四語的書名）
   - `game_antigravity/app.js`：更新語言切換狀態提示文字
3. 交接紀錄：每完成一本或一批，於 `docs/GAME_ANTIGRAVITY_HANDOFF.md` 與 `docs/HANDOFF.md` 頂端補記變更與驗證紀錄。

### 絕對不可修改的檔案（Hands Off）
- **不可動** `game/`、`game25D/`、`game2D/`、`game3D/`、`play/`（含 `play/collection/catalog.js`、`play/story/`、`play/route/`、`play/audio/`）
- **不可動** `game_antigravity/` 內的地圖、3D 模型、尋路、地形、城池、書架、過場與主樣式（`world.js`、`terrain-patch.js`、`storybook-models.js`、`traveller.js`、`city.*`、`shelf.*`、`cutscenes.js`、`story-stage.*`、`styles.css`）
- **不可動** 各書既有原圖檔（`images/*.webp` / `images/*.jpg` / `docs/<book>/assets/*`）
- **不可動** 全站公開導讀頁的 SEO 結構與 `googlee0c995331ec518ae.html`（必須保持 SHA-256 `05359eab14af74d4d9e757d4c4c179ee57c1c455986e09c0bebbdee637f86225` 逐位元組不變）
- **不可動** 已完成的 `four-truths/` 與 `five-aggregates/`（除非明確發現回歸 bug）

---

## 三、各國語言權威原典來源規範（必讀）

所有四語版本均須嚴格區分「白話旁白（溫柔繪本口吻）」與「佛經原典引文（必須使用權威譯本逐字引用，不可自行意譯杜撰經文）」。

### 1. 繁體中文（`zh-Hant`）
- **完全保留原本繪本文字、經文、標點、出處連結（`../#...`）與結構，一字不改**。
- 擬人化角色（如小貓）在玩家可見旁白中維持使用「他／他們」。

### 2. 简体中文（`zh-Hans`）
- 忠實轉為台灣→大陸自然簡體用語（保留佛學專有名詞正確用字，如：色受阴、六处、十二因缘、八正道、四念处、涅槃、阿毘达磨、般若波罗蜜多心经）。
- 經文出處保留指向導讀頁的相對錨點（`../#...`）。

### 3. 英文（`en`）— 權威來源：**SuttaCentral · Bhikkhu Sujato（CC0 1.0 Public Domain）**
- **第一步（優先查本站導讀頁）**：每本書對應的 `<book-dir>/index.html` 中，大多已經內嵌 SuttaCentral Bhikkhu Sujato 逐段英文譯文（搜尋 `data-source-translation="en"` 與 `data-source-sutta="..."`）。請直接逐字採用！
- **第二步（導讀頁未收錄時）**：從 SuttaCentral 官方資料倉儲 `https://github.com/suttacentral/bilara-data` 讀取 `translation/en/sujato/sutta/...`（對應巴利平行經 UID，如 `sn35.23`、`sn12.2`、`sn45.8`、`dn22`、`mn118` 等）。
- **引用格式與出處連結**：
  - 經文前標明出處與平行經對照，例如：  
    `SN 35.23 (The All · Bhikkhu Sujato, SuttaCentral CC0 · parallel to SA 319):\n“...”`
  - `source` 欄位直接連回：`https://suttacentral.net/<uid>/en/sujato`（開新分頁 `target="_blank" rel="noopener noreferrer"`）。
  - 若該頁引用的是漢譯論典（如《俱舍論》《品類足論》），可簡明準確英譯並保留 `../#treatises` 或 CBETA 連結。
- **英文《心經》排版**：
  - 直接沿用 `four-truths/book/i18n.js` 與 `five-aggregates/book/i18n.js` 的標準英文心經譯文，僅依該書主題高亮對應段落（如六處高亮 `no eye, ear, nose, tongue, body, or mind; no form, sound, smell, taste, touch, or mental object; no realm of the eye, up to no realm of mind-consciousness;`）。
  - 必須加上 `html[lang="en"] .heart-scene` 水平閱讀 CSS（見範本 `five-aggregates/book/index.html` 與 `four-truths/book/book.css`），勿將英文直排。
- **英文專有名詞一致性（沿用 Sujato 與前兩本用詞）**：
  - 五陰／五取蘊：`five grasping aggregates`（`form`, `feeling`, `perception`, `choices`, `consciousness`）
  - 六處／六入：`six sense fields`（`eye`, `ear`, `nose`, `tongue`, `body`, `mind`）
  - 十二因緣：`dependent origination`（`ignorance`, `choices`, `consciousness`, `name and form`, `six sense fields`, `contact`, `feeling`, `craving`, `grasping`, `continued existence`, `rebirth`, `old age and death`）
  - 八正道：`noble eightfold path`（`right view`, `right purpose`, `right speech`, `right action`, `right livelihood`, `right effort`, `right mindfulness`, `right immersion`）
  - 四念處：`four kinds of mindfulness meditation`（`body`, `feelings`, `mind`, `principles`）
  - 四正勤：`four right efforts`；四如意足：`four bases of psychic power`；五根五力：`five faculties and five powers`；七覺支：`seven awakening factors`；四禪：`four absorptions (jhānas)`；四向四果：`stream-enterer`, `once-returner`, `non-returner`, `perfected one (arahant)`。

### 4. 日文（`ja`）— 權威來源：**SuttaCentral · 関西パーリ語実習会（CC BY-NC-ND 3.0）＋ 東京大学 SAT 大正新脩大蔵経**
- **授權與逐字鐵律**：関西パーリ語実習会譯本採 **CC BY-NC-ND 3.0（NoDerivs）**，**引用時必須完全逐字照錄（不可改寫經文文字），並完整署名來源與授權**：
  - 格式：`相応部35.23（一切の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第319経対応）：\n「…」`
  - `source` 連結：`https://suttacentral.net/<uid>/jpn/kansai`
- **如何可靠取得関西パーリ語実習会逐字原文**：
  - 透過 GitHub 公開倉儲 `suttacentral/sc-data` 讀取：`html_text/jpn/pli/sutta/<nikaya>/<subdir>/<uid>.html`  
    （例如 `gh api repos/suttacentral/sc-data/contents/html_text/jpn/pli/sutta/sn/sn35/sn35.23.html --jq '.content' | base64 -d`）
- **無巴利平行經或《心經》／漢譯阿含・論典**：
  - 《心經》直接沿用 `four-truths/book/i18n.js`／`five-aggregates/book/i18n.js` 的日文漢字通行本（直書），`source` 連往 **東京大学 SAT 大正新脩大蔵経**：`https://21dzk.l.u-tokyo.ac.jp/SAT/`。
  - 若某段漢譯阿含在巴利無直接對應（或屬於《十善業道經》《俱舍論》等漢譯系統），標明大正藏經號（如 `T15n0600`、`T29n1558`）並連往 `https://21dzk.l.u-tokyo.ac.jp/SAT/`。
  - 日文片尾說明維持導引讀者參閱 `SuttaCentral（関西パーリ語実習会訳）` 與 `東京大学 SAT 大正新脩大蔵経`，切勿在「經藏起點」加上多餘修飾詞。
- **日文圖內網頁疊字**：名詞標籤建議搭配 `<ruby>漢字<rt>ふりがな</rt></ruby>`（字級與 `rt` 樣式參考 `four-truths/book/book.css`）。

---

## 四、多國語網頁疊字與寬版高清圖（`2.42:1`）標準架構

### 1. 程式碼與 DOM 結構（務必比照前兩本範本）
請直接參考這兩套已上線驗證的完整實作：
- **範本 A（獨立 CSS/JS＋去字潔淨底圖＋多組網頁疊字）**：
  - `four-truths/book/i18n.js`
  - `four-truths/book/book.css`
  - `four-truths/book/book.js`
  - `four-truths/book/index.html`
- **範本 B（單檔 inline script＋3:2 擴圖＋三格漫畫寬翼遮暗＋星空總結）**：
  - `five-aggregates/book/i18n.js`
  - `five-aggregates/book/index.html`

核心機制摘要：
1. **語言解析順序**：`?lang=` query 參數 → `localStorage.getItem('sutrazen.ag.prefs.v1')?.lang` → 預設 `'zh-Hant'`。
2. **#wide-art 精準鎖定中央原比例**：
   - 在 `.scene` 內、`#art-frame` 正前方加入 `<img id="wide-art" alt="" aria-hidden="true" draggable="false" hidden>`。
   - `#art-frame` 維持原本原圖比例（`16:9` / `3:2` / `4:3`）不變，並保留 `container-type: inline-size`；如此 iPad 橫式、手機直式、既有網頁標籤與多格漫畫聚焦座標全數像素鎖定不位移！
   - 依原圖比例計算寬版比例常數並寫入 `wideArt.dataset.wideScale`：
     - 原圖 `16:9` → `WIDE_SCALE = 1.35`（`2612×1080` 中央為 `1920×1080`）
     - 原圖 `3:2` → `WIDE_SCALE = 2612 / 1620`（`2612×1080` 中央為 `1620×1080`）
     - 原圖 `4:3` → `WIDE_SCALE = 2612 / 1440`（`2612×1080` 中央為 `1440×1080`）
   - 若某張圖**暫無**寬版圖，切勿列入 `WIDE_IMAGES`（避免瀏覽器 404）；系統會自動以原圖＋柔和霧化邊緣 `#ag-ambient-bg` 優雅呈現。
3. **圖內有字改網頁疊字原則**：
   - **既有已用 HTML/CSS 繪製的教學疊字**（如《六處》十八界、`貪瞋癡` 等）：直接於 `i18n.js` 依語系翻譯文字，微調英文／日文 `font-size` 與 `max-width` 避免互撞或被上下字幕／經文遮擋。
   - **原本畫死在插圖像素裡的中文文字**（如看板、旗幟、石碑、圖表字）：
     1. 保留原圖檔案完全不動；
     2. 在 `<book-dir>/book/images/wide/` 製作「去字無字潔淨底圖＋左右擴展至 `2612×1080`＋溫和銳利化」版本；
     3. 在 `#art-frame` 內放 `#art-scene-labels`，**僅於無字寬版圖載入成功（`wideArt` `load` 事件）時才顯示**（確保斷網或退回原圖時絕不重影）；
     4. 融入材質風格：石頭／紙面／木牌用 `mix-blend-mode: multiply`，火焰／暗底用暖光陰影，切忌加生硬白底方框（除非原本為標籤牌）。
     5. 國際通用單詞（例如 `ICE CREAM`）若無閱讀障礙可保留原圖不額外去字。
   - **多格漫畫頁（`picture-panel-focus.js`）**：
     - 擴圖時絕不可新增多餘分格或角色，只將最左格背景向左延伸、最右格背景向右延伸，且中央格線位置與原圖精準對齊。
     - 加上 `.scene.has-wide-art .picture-panel-focus[data-active-panel="..."]::before / ::after` 讓左右兩翼隨焦點同步遮暗（見 `five-aggregates/book/index.html`）。

### 2. 擴圖與清晰度提升製程（`2612×1080`）
1. 先用 Python PIL 建立 `16:9`（`1408×792`）黑上下條（letterbox）引導圖：上下純黑邊、中央放置原圖（寬度對應原圖比例，如 `3:2` 為 `874×582`）、左右兩翼填該側邊緣 24px 平均色並做 18px 羽化。
2. 用圖像模型（如 GPT Image / Gemini Image）以 `16:9` 執行「無縫左右擴圖＋保留上下純黑邊＋忠實維持中央角色／構圖／配色＋提升線條與手繪水彩紙紋清晰度（若有刻字則一併抹除為潔淨材質）」。
3. 自動偵測上下純黑邊界裁切（內縮 2px 除抗鋸齒黑線），Lanczos 縮放至 `2612×1080`，施以溫和 `UnsharpMask(radius=0.8, percent=40, threshold=2)`，輸出漸進式 JPEG（`quality=90`）至 `<book-dir>/book/images/wide/`。
4. **必做目視檢查**：每張生成圖皆須實際打開檢視，確認無接縫、無多餘角色／文字、角色五官與原圖一致、多格漫畫分界線精準吻合。

---

## 五、每本書完工前必跑驗收清單

每完成一本（或一批）繪本，**必須全部通過以下項目才算完成**：

1. **語法與靜態完整性**：
   - `node --check <book-dir>/book/i18n.js`（以及任何修改到的 `.js` 或 inline `<script>`）
   - `python3 -B scripts/build-seo.py --check`（必須輸出 `OK`）
   - `sha256sum googlee0c995331ec518ae.html` 必須等於 `05359eab14af74d4d9e757d4c4c179ee57c1c455986e09c0bebbdee637f86225`
2. **Playwright Headless Chromium 四語實機檢查**：
   - 使用本機 Node HTTP/1.1 伺服器（勿用 Python `SimpleHTTPRequestHandler`），`localStorage` 預填 `{ version: 1, positionsRevision: 2, completed: [...], positions: {} }` 與 `sutrazen.ag.prefs.v1`。
   - 測試視窗：**iPhone 橫式 `852×393`**（含模擬 `59px` 動態島安全區）＋ **iPad 橫式 `1180×820`**（必要時加測手機直式 `393×852`）。
   - 遍歷 **4 語（`zh-Hant` / `zh-Hans` / `en` / `ja`）**：
     - 確認總頁數嚴格等於 `catalog.js` 的 `totalSteps`；
     - 確認 **0 pageerror、0 console error、0 HTTP 404**；
     - 確認所有網頁疊字（包含既有教學疊字與新增去字疊字）**彼此零重疊、不被上下字幕與經文遮擋、無 `limited` 狀態**；
     - 目視檢視關鍵頁截圖（含疊字最密頁、漫畫聚焦頁、總結頁、心經頁、片尾頁）。
   - 報告中須明確區分「Chromium Playwright 模擬驗證」與「實體 iPhone／iPad Safari 待作者實機確認」。
3. **分支與發佈規範**：
   - 從最新 `main` 開獨立分支（例如 `feat/book-03-six-senses-multilingual`），建議**每 1～2 本開一個可審閱的 PR**，方便作者逐本驗收，避免單一 PR 過大。
   - **未獲作者明確授權前不可自行合併 `main`**。
