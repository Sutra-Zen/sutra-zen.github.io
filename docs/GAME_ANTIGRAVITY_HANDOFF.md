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

### v1.1（2026-12-05）— 恢復阿含歷史跑馬燈、獨立 iPad PWA Manifest、統一命名為「繪本世界／地圖」
- **分支／PR**：`feat/game-antigravity-pwa-prologue-naming`（基於 `main` `38af5bbeb6b0e6aedcac44ef2b8f17a4cb098b96`）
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
- **未驗證項目**：實體 iPad Safari 刪除舊捷徑後重新「加入主畫面」之實機安裝與啟動表現、實體揚聲器音效。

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
