# `game_antigravity/` 獨立版遊戲交接與改版紀錄

> **使用規則**：本檔為 `game_antigravity/` 的專屬交接檔。**未來所有針對 `game_antigravity/` 的功能調整、UI 改版、PWA 變更與驗證紀錄，都必須持續追加記錄於本檔最上方**（並同步在 `docs/HANDOFF.md` 留摘要索引）。

## 核心原則與不變量（Invariants）
- **完全獨立目錄**：所有新版程式碼皆置於 `game_antigravity/`，**不動**原 `game/`、`game25D/`、`play/`、14 本繪本原檔、全站 SEO（`scripts/build-seo.py --check`）與根目錄 Google 驗證檔（`googlee0c995331ec518ae.html`）。
- **共用權威資料與存檔**：
  - 1→14 嚴格主線資格：`play/route/data.js`、`eligibility.js`、`selectors.js`
  - 原版 78 段劇本與波旬結局：`play/story/handoff.js`、`data.js`、`dialogue.js`、`doubt-stage.js`、`ending/ending.js`
  - 六門城池模組：`play/city/modules/`、`thoughts.js`、`explanations.js`
  - 瀏覽器本機存檔鍵：`sutrazen.play.collection.v1`、`sutrazen.play.story.v1`、`sutrazen.play.pending-story.v1`、`sutrazen.play.city.v1`、`sutrazen.play.continuous-position.v1`（獨立介面偏好另存於 `sutrazen.ag.prefs.v1`）
- **正式站入口**：`https://sutra-zen.github.io/game_antigravity/`
- **命名規範**：遊戲內所有玩家可見文案一律稱呼地圖為「**地圖**」、世界為「**繪本世界**」，不使用「2.5D」或「山海」。
- **過場規範**：
  - 每次正常進入遊戲（含 PWA 主畫面開啟）一律先播**阿含歷史跑馬燈**（同時背景預載繪本世界），播畢或按「進入標題頁」進入溫潤繪本風標題頁（另提供「略過並前往地圖」快捷）。
  - **電車跑馬燈**僅在首次旅程（尚未看過電車且尚無任何完成／書籤進度）按下主按鈕後播放一次；之後再次遊玩直接進入地圖。
  - 電車結束或略過後直接進智慧王都地圖自由探索，不跳過地圖直接塞進讀本；「五蓋眾・疑」等入讀／讀畢對話與無頭像模組通知皆直接疊於即時地圖實景上方。
- **PWA 安裝規範**：使用獨立的 `game_antigravity/manifest.webmanifest`（`id` / `scope`: `/game_antigravity/`、`start_url`: `/game_antigravity/?source=pwa`、`short_name`: `解憂之旅`）及 iOS/iPadOS `apple-mobile-web-app-*` meta，確保從 `/game_antigravity/` 加入 iPad 主畫面時啟動新版而非舊 `/game/`。

---

## 改版紀錄（由新到舊）

### v1.2（2026-12-05）— 修正 iPad PWA 底部綠條、船隻碼頭卡住與跨水尋路失敗、六處瀑布木板橋改窄、強化觸控點地尋路
- **分支／PR**：`fix/game-antigravity-v12-viewport-boat-bridge`（基於 `main` `a02387e92649e91908533bb074f37f0bce035776`）
- **變更內容**：
  1. **消除 iPad PWA 底部深綠條**：在 `game_antigravity/styles.css` 將 `html, body.ag-app` 與 `#wisdom-stage` 改為 `position: fixed; inset: 0; width: 100%; height: 100%;`（覆蓋原 `game25D/region.css` 的 `height: 100dvh`，避免 iPadOS standalone 底部 Home 指示區露出底色），並於 `world.js` 監聽 `window.visualViewport` resize。
  2. **船隻靠岸防卡住與滑岸脫困**：在 `game_antigravity/world.js` 新增 `solveBoatAssistedMotion`，手動操作與自動航行遇碼頭／狹灣轉向受阻時，先保留當前合法船頭角平移離岸，再依偏角順沿水岸滑行，避免船隻在淨信峽灣等窄灣卡死。
  3. **修正船上點右下角「前往下一站」出現「找不到相通的路徑」**：在 `game_antigravity/world.js` 新增 `planPathWithRecovery`，當直接 `navigation.plan()` 因船隻緊貼碼頭而失敗時，自動搜尋鄰近安全水域或碼頭登陸銜接點（`boardingAreas` / `transportLinks`）接軌主線路線；同時在 `autoWalk` 航行迴圈加入卡頓滑離輔助與碼頭下船交接。
  4. **六處瀑布木板橋改窄**：新增無縫局部貼圖 `game_antigravity/assets/wisdom-narrow-bridge-patch.png`（820×140 羽化 RGBA，將原本過寬的 95px 木棧道收窄為精巧比例並露出後方六道瀑布水潭與前方翠綠蓮湖），由 `world.js` 疊掛於主實景與全景地圖副本，不改動原 `game25D/` 資產。
  5. **強化桌面與 iPad 點地即走**：`#wisdom-stage` 加上 `touch-action: none` 與 `cursor: pointer`，點擊換算改用完整高程迭代 `terrain.pixelToWorld({ x, y })`，並放寬觸控點擊容錯（26px）與鄰近路面吸附半徑（4.0）。
- **驗證紀錄**：
  - `node --check game_antigravity/*.js` 與 `python3 -B scripts/build-seo.py --check` 通過；原 `game/`、`game25D/`、`play/`、14 本繪本原檔與 Google 驗證檔均未更動。
  - Playwright Chromium（`1180×820`）驗證：`#wisdom-stage` 滿版固定視窗無底邊露空、智慧王都點地尋路生效、六處瀑布窄木板橋貼圖實景無縫且小貓立於橋面中央、淨信峽灣碼頭旁（重現截圖座標）點右下「前往下一站（法輪遺跡）」不再報錯並正常航行出發、方向鍵靠岸滑離順暢；截圖均已檢視確認，零 console error、零 404。
- **未驗證項目**：實體 iPadOS standalone PWA 底部安全區實機目視與觸控搖桿／點地手感。

---

### v1.1（2026-12-05）— 恢復阿含歷史跑馬燈、獨立 iPad PWA Manifest、統一命名為「繪本世界／地圖」
- **分支／PR／上線證明**：`feat/game-antigravity-pwa-prologue-naming` → [PR #165](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/165)（merge SHA `a02387e92649e91908533bb074f37f0bce035776`，Pages run [`47526334050`](https://github.com/Sutra-Zen/sutra-zen.github.io/actions/runs/47526334050) 已上線驗證 HTTP 200，並已於實體 iPad PWA 成功安裝顯示「解憂之旅」）
- **變更內容**：
  1. **獨立交接檔**：建立本檔 `docs/GAME_ANTIGRAVITY_HANDOFF.md` 作為 `game_antigravity/` 未來所有改版的統一紀錄檔，並於 `docs/HANDOFF.md` 加上索引。
  2. **阿含歷史跑馬燈常駐＋電車過場僅首次**：
     - 更新 `game_antigravity/app.js` 與 `game_antigravity/cutscenes.js`：每次開啟 `/game_antigravity/`（非 `#map`、`?completed=` 或 `?screen=title`）均先播阿含歷史跑馬燈（背景同時預載繪本世界，並預先載入電車插畫 `intro-train.jpeg` 避免首次進入電車過場時短暫黑屏），按「進入標題頁」或播畢後顯示標題頁；標題頁按「踏上解憂旅程」時，僅首次旅程播放電車跑馬燈（附「略過並前往地圖」），之後改顯示「繼續旅程」並直接進地圖。
  3. **修正 iPad PWA 加入主畫面載入舊版問題**：
     - 查明先前裝到舊版是因為 `game_antigravity/index.html` 引用了 `../game/manifest.webmanifest`（其 `start_url` 指向 `/game/`）。
     - 新增獨立 `game_antigravity/manifest.webmanifest`（`id: "/game_antigravity/"`、`start_url: "/game_antigravity/?source=pwa"`、`scope: "/game_antigravity/"`、`short_name: "解憂之旅"`），並於 `index.html`、`reader.html`、`city.html`、`shelf.html` 全面改指 `./manifest.webmanifest` 且補齊 `apple-mobile-web-app-capable` / `apple-mobile-web-app-status-bar-style` / `apple-mobile-web-app-title` 與 `apple-touch-icon`。原 `game/manifest.webmanifest` 維持不變。
  4. **文案統一**：全面移除玩家可見 UI 中的「2.5D」與「山海」，統一改為「**繪本世界**」與「**地圖**」（含標題頁、背景預載提示、過場按鈕、載入畫面、全景地圖標題、區域標籤動態更新 `繪本世界・{區域名}`、城池與書架返回鈕「← 回到地圖」）。
- **驗證紀錄**：
  - `node --check` 全部 9 支 JS 通過；`python3 -B scripts/build-seo.py --check` 通過；`manifest.webmanifest` JSON 驗證通過。
  - Playwright Chromium 驗證首次開啟先播阿含歷史跑馬燈 → 進標題頁（背景預載「繪本世界已就緒 ✦」）→ 首次點主按鈕播電車跑馬燈 →「略過並前往地圖」直入智慧王都；重新開啟 `/game_antigravity/`（模擬二次啟動）驗證阿含歷史跑馬燈仍會播放，進標題頁點「繼續旅程」則略過電車直入地圖；確認零 console error、零 404，且畫面不含「2.5D」或「山海」。
- **未驗證項目**：實體裝置揚聲器音效。

---

### v1.0（2026-12-05）— 建立獨立 `game_antigravity/` 與同源閱讀外框 `reader.html`
- **分支／PR／上線證明**：
  - 分支：`feat/game-antigravity` → [PR #164](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/164)
  - Merge SHA：`38af5bbeb6b0e6aedcac44ef2b8f17a4cb098b96`
  - GitHub Pages 建置：`pages-build-deployment` run [`47520703993`](https://github.com/Sutra-Zen/sutra-zen.github.io/actions/runs/47520703993)（`completed / success`）
  - 線上驗證：`/game_antigravity/`、`reader.html`、`app.js`、`world.js`、`city.html`、`shelf.html` 皆回傳 HTTP `200`。
- **變更檔案**：
  - 新增 `game_antigravity/{index.html,styles.css,app.js,world.js,cutscenes.js,story-overlay.js,audio-fx.js,prefs.js,reader.html,reader.css,reader.js,city.html,city.js,shelf.html,shelf.js}`。
- **核心功能**：
  1. 溫潤繪本風實心暖金主按鈕標題頁＋背景預載地圖實景；序章與電車過場高對比漸層暗幕與跳過按鈕。
  2. 電車後直接進智慧王都自由探索；「五蓋眾・疑」等 78 段主線對話、無頭像模組通知與最終波旬結局皆疊於即時地圖實景上方。
  3. 點擊路面尋路（含水波紋與輕柔 Web Audio 合成音效）、點擊已解鎖／未解鎖地標牌回饋、放大並強化小貓對比、桌機預設隱藏虛擬搖桿、右下單一情境主按鈕、無水平捲動單屏全景地圖＋14 本進度軸。
  4. 同源閱讀外框 `reader.html`：滿版插畫＋漸層字幕、隱藏內層重複按鈕、點擊底部經文展開完整經文與原典出處、附「滿版圖／完整原圖」與「純賞圖」切換。
  5. `city.html`（六門城池）與 `shelf.html`（14 本書架）獨立包裝，維持往返皆留於 `game_antigravity/`。
- **驗證紀錄**：Playwright Chromium（桌面 `1280×800`＋觸控手機 `390×844`）12 階段端對端流程與截圖逐張檢視全數通過，零錯誤、零 404。
