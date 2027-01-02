# 2027-01-02｜北境海面無接縫、全圖尋路加速與狹岸脫困、《安那般那》Q32–Q41 英日雙軌出處、中英白話「中略」補全與四語經文節錄底線全站上線

接續 `main`（PR #274，`fe6322f`），依作者回報之海面接縫、尋路失敗與經文底線缺漏問題、兩項交接規格（《安那般那》Q32–Q41 英日雙軌出處；`sutra-reader` 71 部中英白話「中略」核心法數補全）以及發佈授權（「你全部處理完可直接發佈上線供我明早確認」），於分支 `fix/ocean-seams-pathfinding-sutra-underlines` 完成五大工作項目（`googlee0c995331ec518ae.html` 維持原樣，`SHA-256: 05359eab14af...`）：

## 修改內容
1. **iPad／iPhone 海面區塊接縫消除（`game_antigravity/ocean-context.js`、`game25D/continuous/artwork.js`、`game_antigravity/world.js`、`game_antigravity/app.js`、`game_antigravity/index.html`）**
   - 修正 `ocean-context.js` 與 `artwork.js` 之北境海面圖塊邊緣羽化與接縫銜接（特別修復沙海東北角 `x≈4443, y≈1461` 處直角接縫），並將遊戲入口快取查詢版號同步升至 `ocean-nav-sutra-20270102-1`。
2. **全圖尋路修復、175× 效能加速與狹岸船隻脫困（`game_antigravity/terrain-patch.js`、`game25D/continuous/navigation.js`、`game_antigravity/world.js`）**
   - 修正 `terrain-patch.js` 中 `pointWater()` 無條件優先判定 `base.isSailing` 以消除 30× `base.sample` 船體遞迴，新增開闊北海矩形 `[700..11640, 400..1470]` 與已核實純水北岸帶 `[2350..11600, 1410..1760]`（0/2500 非水點）快速路徑；對齊 `wisdom:clear-west-climb` 西橋頭至 `[9718, 2538]` 中心、全 5 座北境島嶼海路端點改連 `dock.safeWater`、移除 6 條過時濕碼頭舊線，並調整 `fjord:fjord-safe-bay-lane` 與 `ag-certified-northern-water-lane`。
   - 於 `game25D/continuous/navigation.js` 以二元最小堆加速 `shortestCandidate()` 並加入 `heuristicCache` 與 `existing-dock-fan-approach` 弦長上限，將回報座標至法輪遺跡尋路耗時由 `31,663ms` 降至 `180ms`（全圖所有海路與橋樑 `0` 斷段）。
   - 於 `game_antigravity/world.js` 強化 `planPathWithRecovery`（狹岸平行滑動偏移 `[±1.5..±9.0]`、外海探測、兩段解困與跨海碼頭串接），12/12 緊貼北岸點位全數可解不報「找不到路徑」。
3. **《安那般那》繪本 Q32–Q41 英／日文出處雙軌補齊（`anapana/book/{book.js,book.css,i18n.js,index.html,sources.json,validation.json}`、`guide-book-assets.json`）**
   - 維持 `editorial-translation` 編譯聲明不抄錄版權譯本，將 Q32–Q38（蓮花戒《修次中編／下編》）與 Q39–Q41（金剛寺本《安般守意經》）改為雙軌可點擊結構：上方主連結連往該語系開放資源（Sachen Foundation、Heidelberg JIABS PDF、法藏館書目／INBUDS、J-STAGE／KAKEN），下方 `canonical-original` 區保留逐字漢文原文並將 `originalSourceLabel` 渲染為可開啟新分頁之 `<a>`（連往 CBETA `B10n0067_p0715a13` 與站內論文 `212202.pdf#page=130`），同步重算 `sources.json`／`validation.json`／`guide-book-assets.json`。
4. **`sutra-reader` 全站 71 部中英白話「中略」補全與資料對齊修正（`sutra-reader/bilingual-expansions.json`、`sutra-reader/extra-sources/`、`scripts/build-sutra-reader.py`、`scripts/check-sutra-reader-corpus.py`）**
   - 全面盤點 71 部中英白話經典，以 100% 莊春江同部前經原譯句補全 **27 部經、57 個段落、59 處規則**（涵蓋全部 P0 核心法數與定義：八正道、五根、四念住、集滅諦、五取蘊、六界、四無量心、十二緣起、十六勝行與七覺支，及主要 P1 段落）；全部補入處加上全形六角括號 `〔……〕` 並以 `<span class="abbr-expanded">` 淡色區分、JSON 紀錄 `expandedFrom`、簡體 `zhHans` 同步由 OpenCC 轉換，且於「來源與譯者」摺疊區顯示四語補全說明。
   - 修正 `SN 12.15`（7/7 段 1:1 完整對齊，0 空白英文）與 `SN 35.245`（修復 `u014`/`u020`/`u021` 空白英文並將誤入正文的 2 段 SuttaCentral 頁尾移回 `paratext.footer`；經查 `u005/u007/u008/u010/u011` 屬 Sujato 原譯合併重複問答之單邊省略）；同步將 `sa301`/`sn12.15` 與第 15 主題「心靈城池・城喻經」（`sa1175`/`sn35.245`）納管至 `sutra-reader/extra-sources/`，恢復 `build-sutra-reader.py --check` 與 `check-sutra-reader-corpus.py` 100% 離線可重現。
5. **四語（繁／簡／英／日）經文節錄底線全站補齊與閱讀器渲染升級（`scripts/extract-book-excerpts.cjs`、`sutra-reader/book-excerpts.json`、`sutra-reader/parallel-excerpts.json`、`sutra-reader/agama/parse_html.py`、`sutra-reader/{reader.js,reader.css,index.html,offline.js,sw.js}`、`sutra-reader/data/`）**
   - 擷取全 14 本繪本與城喻經之繁／英／日原典引文（不含創作旁白），升級 `parse_html.py` 支援 `〔……〕` 補全區跨段銜接、引言前綴剝離、全卡短經核心正文回退，以及英／日文節錄比對與雙語 1:1 同步，使全站 **218／218 份經文**（76 篇阿含、71 篇中英白話、71 篇現代日譯）四語節錄底線涵蓋率皆達 **100%**（含原無底線之 `EA 25.1` 及新補全之 `SN 56.11`、`SN 22.105`、`SN 48.10` 等核心法數）。
   - 更新 `reader.js`／`reader.css`：於繁／簡／英／日四語同步繪製節錄底線與底線圖例，新增 `<ruby>` 振假名安全包裹演算法（`wrapJaExcerptSpans`＋`mark.game-excerpt rt{text-decoration:none}`，保留振假名對齊與巴利專詞點選查字），並升版 `sutra-reader` 快取版號至 `sutra-reader-20270102-3`。

## 驗證
- **CLI 與資料完整性驗證**：`python3 -B scripts/build-sutra-reader.py --check`（15 主題、93 條目、218 份共用正文，`reader-1a6d8ac71c4b082f`）、`python3 -B scripts/check-sutra-reader-corpus.py`（`status: pass`，57 處 `bilingualExpandedUnits`、`highlightedTexts: 218/218`、1,189 處 `jaRuby` 完整校驗）、`node scripts/build-guide-book-assets.cjs --check`、`python3 -B scripts/build-seo.py --check`、`node play/route/check-route.mjs`（16,384 子集）、全修改 JS `node --check` 與 `googlee0c995331ec518ae.html` SHA-256 全數通過。
- **Playwright 雙引擎視覺與互動實測（Linux WebKitGTK iPad `canvasWorld=1` 與 Headless Chromium，0 JS 錯誤）**：
  - WebKitGTK iPad 實拍確認沙海東北角海面完全無接縫，狹岸船隻（`2750, 1680`）點擊海面平滑啟航（顯示「停止移動／前往指定地點」且無「找不到路徑」提示）。
  - Chromium 實拍確認《安那般那》英／日文 S10（Q32）與 S11（Q39）經文彈窗雙連結與原典說明均正確渲染無破版。
  - Chromium 實拍確認 `EA 25.1`（繁中）、`SN 56.11`（繁／簡／英／日四語）、`SN 22.105`（繁中）與 `SN 35.245`（日文）皆正確顯示底線、四語底線圖例、`〔……〕` 淡色樣式、「來源與譯者」補全說明與無下劃線之日文振假名。
- **未驗證限制**：本次瀏覽器測試為 Linux WebKitGTK 與 Headless Chromium 模擬，並非實體 iPad／iPhone Safari 實機測試。

---

# 2027-01-02｜正念沙海補丁左側羽化邊緣綠縫修正

接續 `main`（PR #273，`3578fdd`），針對作者於實體 iPad 實測回報之正念沙海小貓左側垂直綠縫，於分支 `fix/sandsea-left-edge-green-seam` 完成修正（`game25D/`、`googlee0c995331ec518ae.html` 與其餘檔案維持原樣）：

## 問題成因與修改內容
1. **成因**：PR #273 重新合成 `game_antigravity/assets/sandsea-seam-patch.webp` 時，外框約 56px 羽化邊緣（`x=0..56`）混入底圖深綠草影（`x=20..44` 處由金沙 `(255,178,47)` 變暗橄欖綠 `(159,129,30)`），使圖塊左緣（圖集 `x≈2660..2716`）在沙地上出現垂直綠痕。
2. **修正（`game_antigravity/assets/sandsea-seam-patch.webp`、`game_antigravity/world.js`、`game_antigravity/app.js`、`game_antigravity/index.html`）**：
   - 以 `6b211a2` 原版 `sandsea-seam-patch.webp` 為底，僅在內部安全範圍（`x=100..900, y=340..960`，32px 平滑羽化）保留 PR #273 中央四古鏡間的水平色差均衡成果，四邊外圍 100px 羽化框與原透明通道完全還原為未受污染的金沙，並以 `exact=True, quality=92` 儲存。
   - 同步升版快取查詢參數至 `sandsea-border-20270102-1`（`world.js`、`app.js`、`index.html`）。

## 驗證
- 像素驗證：外圍 95px 邊界 `max Alpha diff = 0`，`x=16..40`（`y=700/800`）已完全恢復為純金沙 `(247,163,34)`–`(255,180,48)`；中央 `x=470..550` 色彩曲線維持平滑無斷層。
- 靜態檢查：`node --check`（`world.js`/`app.js`）、`python3 -B scripts/build-seo.py --check`、`googlee0c995331ec518ae.html` SHA-256（`05359eab14af...`）與 `game25D/` 零改動皆通過。
- Linux WebKitGTK（模擬 iPad Safari UA）實拍 4 處邊界截圖（小貓左側回報位置、中央四古鏡、右側綠洲、上下邊緣，0 JS 錯誤）：目視確認綠色接縫完全消失、中央四古鏡無色差與重影、四邊自然融合。
- **未驗證限制**：本次為 Linux WebKitGTK 實拍驗證，尚未於實體 iPad／iPhone Safari 主畫面 PWA 實機確認；待作者核准合併上線後即可於實機複測。

---

# 2027-01-02｜北境之海全島船隻避樹禁航、正念沙海色差接縫修復、iOS PWA 背景返回音樂恢復與繪本經文頂端開啟

接續 `main`（PR #272，`6b211a2`），依作者回報與授權發佈指令（「修好可直接發佈上線」「排查完跟前面的可一起發佈上線」「另外閱讀繪本的時候，如果點選下面的經典進去閱讀電子書，應該要內定會從最上面開始」），於分支 `fix/boat-island-clearance-sandsea-seam` 完成四項修正（`game25D/`、`docs/mindfulness/assets/`、既有單例 `store.js`/`eligibility.js`/`selectors.js`/`no-zoom.js`/`sutra-modal.js` 與 `googlee0c995331ec518ae.html` 維持原樣）：

## 修改內容
1. **北境之海全五島＋雪山礁岩＋峽灣燈塔船隻禁航邊界與存檔自動復位（`game_antigravity/terrain-patch.js`）**
   - 依實際海面畫作輪廓於 `game_antigravity/terrain-patch.js` 新增 5 座北境島嶼（`faith`、`mindfulness`、`energy`、`concentration`、`wisdom`）精準 28 頂點禁航多邊形（完整包覆樹冠、金塔、定島東側白花樹與岸岩，同時保留全 5 島碼頭入口與 `y=450` 北境航道 360° 迴轉淨空）、2 處雪山前伸礁岩（`northsea-snow-effort-rocks`、`northsea-snow-calm-rocks`），並收緊峽灣燈塔塔頂北緣 18px。
   - 修正 `sample()` 禁航檢測（`pointNearRect` 邊距由 `64` 擴為 `76` 並改用 `.find()` 回傳合法 `fittedYaw`）與 `nearestWalkable()`／`recover()`（支援 `wantBoat` 與鬆弛航向螺旋搜尋），確保舊存檔停在重疊處時載入自動平順退至開闊海面。
2. **正念沙海四古鏡間垂直沙地色差接縫修復（`game_antigravity/assets/sandsea-seam-patch.webp`、`game_antigravity/world.js`）**
   - 針對圖集 `x=3165..3170`（補丁 `x=505..510`）左右沙面深橘金／淺米黃垂直斷層，於開闊沙面進行低頻水平色彩場均衡並融合自然沙紋，完全保留 4 面青銅古鏡、椰樹、岩石、綠洲與原羽化透明遮罩（零重影、零偏移）。
3. **iOS／iPadOS 主畫面 Standalone PWA 切換 App 返回後背景音樂與音效恢復（`play/audio/music.js`、`game_antigravity/audio-fx.js`、`game_antigravity/reader-host.js`）**
   - 修正 `play/audio/music.js`：切離前景後停止於非手勢生命週期重建 `AudioContext`；於 Apple 觸控 WebKit 略過 `pointerdown` 避免搶走 `touchend`/`click` 手勢解鎖權杖；在 iOS Standalone PWA 切背景返回後安全關閉失效的 Web Audio CoreAudio 管線，改以全新 `<audio>`（`replaceMediaElement()`）於下一次信任點擊內同步播放並重申 `navigator.audioSession = 'playback'`，搭配 950ms 播放時鐘看門狗；修正 `save()` 避免 `visibilitychange(hidden)` 緊接 `pagehide` 時將已存秒數覆寫為 `0`，並於 `sync({ gesture: true })` 清除殘留 `leaving` 旗標。
   - 同步更新 `game_antigravity/reader-host.js`（子框架 `bindHostedGestures` 於 Apple 觸控 WebKit 同樣略過 `pointerdown` 並升版 `READER_CACHE_VERSION`）、`game_antigravity/audio-fx.js`（處理 `interrupted`/`closed` 狀態與切背景重置），以及全站 9 處 `play/audio/music.js`（`?v=pwa-audio-resume-20270102-1`）、3 處 `audio-fx.js` 與 4 處 `reader-host.js`（`?v=boat-island-sandsea-20270102-1`）單例版號。
4. **從繪本／城池／片尾點入經文閱讀器預設從最頂端開始（`sutra-reader/reader.js`、`game_antigravity/reader.js`、`game_antigravity/reader.html`）**
   - 於 `sutra-reader/reader.js` 新增 `startsFromTop()`（凡 `mode=ref` 參考模式皆忽略 `localStorage` 舊閱讀進度，一律由頂端 `scrollTop = 0`／`本經進度 0%` 開啟，且不覆蓋獨立「純粹讀經」書籤與「繼續閱讀」卡片；單次開啟內旋轉／調整字級仍依 `lastAnchor` 維持當前段落）；同步在 `game_antigravity/reader.js` 開啟底部經文抽屜 `#ag-scripture-sheet` 時重置 `#ag-sheet-verse.scrollTop = 0`，並將 `sutra-reader` 快取版號升至 `sutra-reader-20270102-2`（`index.html`、`reader.js`、`offline.js`、`sw.js`）。

## 驗證
- **靜態與完整性檢查**：全 16 支修改 JS `node --check`、`python3 -B scripts/build-seo.py --check`、`node scripts/build-guide-book-assets.cjs --check`、`python3 -B scripts/build-book-reading-meta.py --check`、`python3 -B scripts/build-sutra-covers.py --check`、`node play/route/check-route.mjs`（16,384 子集＋14 本循序完讀）、`terrain-patch.js` 全 8 碼頭 360° 淨空＋28/28 `transportLinks`＋9/9 跨區 A* 航線＋6/6 舊重疊存檔復位驗證、`music.js`/`audio-fx.js`/`reader-host.js`/`sutra-reader` 單例版號一致、`googlee0c995331ec518ae.html` SHA-256（`05359eab14af...`）與 `game25D/` 零修改確認，全數通過。
- **Playwright 雙引擎實測（Linux WebKitGTK 模擬 iPad Standalone PWA 與 Headless Chromium，0 JS 錯誤）**：
  - 逐張目視檢查全 8 處實拍截圖（定島北側、定島東側白花樹、信島北側、念島北側、精進島北側、慧島北側、定島南側碼頭「靠岸下船」、正念沙海四古鏡），確認全島船隻與樹冠／塔尖／礁岩間距充裕零破圖，沙海垂直色差完全消除且古鏡無重影。
  - WebKitGTK 模擬 iPad Standalone PWA 音訊生命週期實測確認：`visibilitychange(hidden)`＋`pagehide` 完整保留播放秒數（`22.34s` 不歸零）、返回前景自動替換全新 `<audio>`（`replacedAudioElement: true`）、主地圖與託管子框架點擊後皆同步恢復播放（`playing: true, engine: 'media'`）。
  - WebKitGTK 與 Chromium 經文捲動實測確認：獨立「純粹讀經」仍可正常續讀中段（`3280px`）；從繪本底部經文點進同篇《念住經》（`mode=ref&source=book`）首次與再次重開皆從頂端 `0px`（`本經進度 0%`）開始、經文抽屜重置為 `0px`、獨立「純粹讀經」書籤 100% 保留，且單次閱讀內視窗旋轉仍停留在當前位置（`500px`）。
- **未驗證限制**：本次瀏覽器驗證為 Linux WebKitGTK（含模擬 iPad UA 與 `navigator.standalone = true`）與 Headless Chromium，非實體 iPad／iPhone Safari 或主畫面 PWA 實機測試；特別是 iOS `Web.app` CoreAudio／AVPlayer 背景掛起恢復表現，請於發佈後關閉重開主畫面 PWA 在實體裝置複測。

---

# 2027-01-02｜全站與遊戲殘留墨綠／藍灰介面全面排查與 iOS 捲軸去背修正

接續 `main`（PR #271，`cead819`），依作者於實體 iPad PWA 回報之 3 張實拍截圖與「全面檢查」要求，並經作者核准發佈（「剛才改綠底那些可發佈上線」），於分支 `fix/theme-audit-loading-scroll-music-ending` 針對全站與遊戲全部靜態及動態注入樣式表進行逐色排查並完成修正（`game25D/`、`docs/mindfulness/assets/`、三十七道品地圖語意四色、`map-topic-resources.css` 三卡色、既有單例 `music.js`/`no-zoom.js`/`sutra-modal.js`/`reader-host.js`/`store.js`/`eligibility.js`/`selectors.js` 與 `googlee0c995331ec518ae.html` 均維持原樣）：

## 修改內容
1. **作者回報 3 項實機畫面修正**
   - **載入畫面殘留墨綠底（`#234b48`）**：`game25D/region.css` 以 ID 選擇器 `#wisdom-loading` 蓋過 `.ag-loading`。於 `game_antigravity/styles.css` 改以 `#wisdom-loading.ag-loading, .ag-loading` 覆寫為深胡桃木底（`rgba(34, 24, 18, 0.97) !important`），並將載入失敗連結 `#wisdom-loading.ag-loading a` 改為暖金 `#f7d47c`。
   - **iPad《山海古圖》捲軸去背變白底**：`game_antigravity/styles.css` 原在 `html[data-ag-ios-webkit="1"] .ag-overview__map-wrap.ag-scroll-overview-wrap` 寫死淺米白 `#f3e6cc`，導致透明捲軸四隅露出白框；改為與外框 `.ag-overview__shell` 同色之不透明胡桃深底 `#211811`（保留 iOS Safari Top-Layer 平面合成安全且恢復無縫去背），並同步將一般 fallback `.ag-overview__map-wrap` 底色由 `#147da5` 改為 `#211811`。
   - **設定頁「關閉音樂」按鈕仍為藍灰底＋焦點外框亮青色**：`play/audio/music.js` 於執行期動態附加 `play/audio/music.css`（`.game-music-toggle` 原為 `#192d3ce8`），同時 `game25D/region.css` 設 `button:focus-visible { outline: 3px solid #b5f0ff; }`。已同步更新 `play/audio/music.css` 並於 `game_antigravity/styles.css` 以高權重規則 `.ag-settings [data-game-music-settings] .game-music-toggle` 統一為暖胡桃木按鈕，並將全遊戲與心靈城池 `:focus-visible` 改為暖金 `#f7d47c`（不動 `play/audio/music.js` 以保單例穩定）。
2. **全面排查額外發現之 7 處殘留墨綠／藍灰／亮青介面一併修正**
   - **左下虛擬搖桿（`#wisdom-stick .sz-joystick`）**：`game3D/joystick.js` 動態注入亮青色搖桿；於 `game_antigravity/styles.css` 以高權重覆寫為暖胡桃木圓盤＋暖金奶油搖桿球。
   - **地圖登船提示與區域名牌**：於 `game_antigravity/styles.css` 覆寫 `game25D/continuous/continuous.css` 之 `.continuous-boarding-hint`（原 `#111b1ed9`）與 `.continuous-region-name`（原 `#0d141bc9`）為暖胡桃底與暖金邊框。
   - **故事對話「略過」與停用按鈕**：於 `game_antigravity/styles.css` 覆寫 `play/story/dialogue.css` 之 `.story-dialogue__skip` 與 `:disabled` 按鈕，消除藍灰與冷青漸層。
   - **心靈城池念頭浮窗與焦點框**：更新 `play/city/thoughts.css` 與 `game_antigravity/city.html`（覆寫 `scene.css` `#c7f7f4` 亮青焦點框與藍灰底色）。
   - **旅程結局畫面與過場畫布遮罩**：更新 `play/ending/ending.css`、`play/ending/ending.js`（由冷藍黑 `#111c24`／`#172431` 與墨綠 `#263425` 改為深暖褐 `#1c140f`／`#2e2218`／`#3b2b1d`）及 `game_antigravity/cutscenes.js` 畫布漸層遮罩。
   - **佛典出處總覽（`play/sources.html`，設定頁直連）**：由舊墨綠灰（`#334d44`／`#365f54`／`#e5ecde`）改為 A 方案溫潤宣紙＋胡桃木（`#f8f3e8`／`#3b2a1d`／`#845428`／`#efe7d8`）。
   - **純粹讀經夜間狀態列與詞彙浮窗陰影**：更新 `sutra-reader/reader.js`（夜間 `theme-color` 由 `#232622` 對齊 `--paper` `#1e1813`）、`sutra-reader/reader.css`（`.glossary-popover` 陰影由 `#18201836` 改為 `#2a1f1736`），並同步全 `sutra-reader` 快取版號至 `sutra-reader-20270102-1`（`index.html`、`reader.js`、`offline.js`、`sw.js`）。
3. **遊戲快取版號同步（`theme-audit-20270102-1`）**
   - 同步更新 `game_antigravity/{index,shelf,city}.html`、`game_antigravity/{app,story-overlay}.js` 與 `play/ending/ending.js`。

## 驗證
- **靜態與完整性檢查**：全修改 JS `node --check`、`python3 -B scripts/build-seo.py --check`、`node scripts/build-guide-book-assets.cjs --check`、`python3 -B scripts/build-book-reading-meta.py --check`、`python3 -B scripts/build-sutra-covers.py --check`、`node play/route/check-route.mjs`（16,384 子集＋14 本循序完讀）、HSV 色彩自動掃描、單例模組引用版號掃描、`googlee0c995331ec518ae.html` SHA-256（`05359eab14af...`）及 `game25D/` 零修改確認，全數通過。
- **Playwright 雙引擎視覺驗證（Linux WebKitGTK 模擬 iPad Safari UA＋`data-ag-ios-webkit="1"`＋`ag-standalone` 與 Headless Chromium，0 JS 錯誤）**：
  - 逐張目視比對 15 張實拍截圖（載入畫面、主畫面、活地圖與新暖金虛擬搖桿、書架地圖、山海古圖 iOS 去背、設定頁與底部「關閉音樂」＋暖金焦點框、旅程結局、心靈城池彈窗、故事對話框、首頁三十七道品彈窗、獨立閱讀器經文彈窗、純粹讀經夜間模式、`play/sources.html`、手機直式繪本書架），確認零殘留墨綠／藍灰／亮青介面元件。
- **未驗證限制**：本次瀏覽器驗證為 Linux Headless Chromium 與 WebKitGTK（含模擬 iPad Safari UA 與 `data-ag-ios-webkit="1"`），非實體 iPad／iPhone Safari 或主畫面 PWA 實機測試；發佈上線後仍建議於實體裝置複測。

---

# 2027-01-02｜《四向四果與十結》第 2 幕（S02）最上排左右金光與斷鏈局部精修對齊

接續 `main`（PR #270，`aee6c41`），依作者回報與核准發佈指令（「可以发布上线」），於分支 `art/four-fruits-s02-top-fields-align` 以本地像素級水彩紋理與原畫斷鏈筆觸局部精修 `four-fruits-ten-fetters/book/images/wide/S02-top-fields-v4.webp`（未動用 AI 生圖，四語疊字座標零改動；`docs/mindfulness/assets/`、`game25D/`、既有單例 `store.js`/`eligibility.js`/`selectors.js`/`no-zoom.js`/`sutra-modal.js` 與 `googlee0c995331ec518ae.html` 維持原樣）：

## 修改內容
1. **《四向四果與十結》`S02-top-fields-v4.webp` 局部像素精修（`2048×847`，`26152cb0be07`）**
   - 依原圖水彩紋理與岩壁／斷鏈筆觸，將左上、右上兩條伸入第 1 列文字框的鎖鏈沿原鏈軸向內縮切齊第 2 列斷口，並把最上排左右兩塊金光橢圓對齊下方 8 格直列中心（左 `x=450`、右 `x=1632`），徹底消除右上鎖鏈刺入「色愛」與左上「身見」偏左之錯位；中央小貓、下方 8 格與整體構圖 100% 像素鎖定。
2. **快取版號與離線資產清單同步（`fruits-s02-align-20270102-1`）**
   - 更新 `four-fruits-ten-fetters/book/{i18n.js,index.html}`（`S02-top-fields-v4.webp?v=fruits-s02-align-20270102-1-26152cb0be07`）、`game_antigravity/{reader-host,app,city,reader,shelf}.js`（`reader-host.js` 全站 4 處引用維持單一版號）與 `game_antigravity/{index,city,reader,shelf}.html`，並重建 `guide-book-assets.json`（`book-covers-bde8b5ba2bc10ac4`）。

## 驗證
- **靜態與建置檢查**：全修改 JS `node --check`、`node scripts/build-guide-book-assets.cjs --check`、`python3 -B scripts/build-seo.py --check`、`python3 -B scripts/build-book-reading-meta.py --check`、`python3 -B scripts/build-sutra-covers.py --check`、`node play/route/check-route.mjs`（16,384 子集＋14 本循序完讀）、單例版號一致性掃描及 `googlee0c995331ec518ae.html` SHA-256（`05359eab14af...`）全數通過。
- **Playwright 雙引擎實測（Linux Headless Chromium 與 WebKitGTK，0 JS／HTTP 錯誤）**：
  - 驗證獨立閱讀器（iPad 橫式／iPhone 直式）與遊戲閱讀器四語（繁中 iPad PWA `1180×820`、簡／英／日 iPhone 橫式 `932×430`）皆載入新版 `S02-top-fields-v4.webp?v=fruits-s02-align-20270102-1-26152cb0be07`（`2048×847`），並目視確認 iPad PWA 繁／英／日與手機橫式簡／英／日實拍截圖全數置中無遮擋。
- **未驗證限制**：本次瀏覽器測試為 Linux Headless Chromium 與 WebKitGTK，非實體 iPhone／iPad Safari 或 iOS 主畫面 PWA 實機測試；發佈上線後仍建議於實體裝置複測。

---

# 2027-01-01｜全站去墨綠換裝「溫潤宣紙＋胡桃木」（A 方案）與全 14 本繪本直橫式圖片位置鎖定

接續 `main`（PR #269，`9bc39f4`），依作者核定與授權發佈指令（「A方案，然後範圍全換掉含首頁頂部導覽文字等等，另外七覺知繪本發現ipad橫式閱讀圖片會時上時下，要維持圖片位置不變，你全面檢視是否所有介面直式橫式的繪本圖片都能統一位置不要上下移動，可同時處理完發佈上線」），於分支 `theme/warm-paper-walnut-and-fixed-art-position` 完成全站配色改造與全 14 本繪本直／橫式垂直位置鎖定（`docs/mindfulness/assets/`、`game25D/`、三十七道品地圖紅橘黃綠四類語意色、`map-topic-resources.css` 薰衣草／藍／珊瑚三卡色、既有單例 `store.js`/`eligibility.js`/`selectors.js`/`no-zoom.js`/`sutra-modal.js` 與 `googlee0c995331ec518ae.html` 維持原樣）：

## 修改內容
1. **全站去墨綠換裝 A 方案「溫潤宣紙＋胡桃木」**
   - **首頁、頂部導覽與 14 本專頁／雙語對讀**：更新 `shelf.css`、`index.html`、`guide-header.css`、`guide-ui.css`、`guide-reader.css`、`four-truths/index.html`、`five-aggregates/index.html`、`six-senses/index.html`、全部 11 個 `*/guide.css`（含《十二因緣》生命之輪互動區）、`anapana/study-flow.css`、`scripture-bilingual/{bilingual.css,attribution.html}` 與 `four-truths/{bilingual.css,bilingual/attribution.html}`；將原本墨綠／藍綠基底、按鈕、引文線與深綠書架底色全面改為宣紙暖白（`#f8f4eb`／`#f5efe3`／`#fffcf6`）搭配胡桃木墨（`#3b2a1d`／`#5c3f28`／`#8d5b28`）。保留三十七道品修道地圖語意四色與對話框三卡配色。
   - **純粹讀經（`sutra-reader/`）**：`sutra-reader/reader.css` 日間紙色、純白與夜間模式全面統一為溫潤宣紙＋深胡桃木（夜間書架由墨綠 `#253830 → #17241f` 改為深胡桃 `#3a2b20 → #231912`），`RELEASE` 升版至 `sutra-reader-20270101-3`（同步 `index.html`/`reader.js`/`offline.js`/`sw.js`）。
   - **佛陀的解憂之旅（`game_antigravity/`）與獨立繪本控制列（`reader-controls.css`）**：更新 `game_antigravity/shelf.html`（淺色宣紙漸層＋白紙書卡＋胡桃墨）、`game_antigravity/styles.css`（全遊戲面板、標牌、對話框、總覽／設定彈窗、時間軸與開場卡片統一為胡桃木與暖金）、`game_antigravity/reader.css`、`game_antigravity/reader.js`、`game_antigravity/reader-host.js`、`game_antigravity/city.html`（含心靈城池全部地標銘牌 `.mod-city__world-label` 與提示框）、`game_antigravity/index.html`、`game_antigravity/reader.html`、四語 `manifest*.webmanifest`（`#1e1610`）及 `reader-controls.css`（含橫式側邊按鈕與「關閉字幕」按鈕）。
2. **全 14 本繪本直／橫式圖片垂直位置統一鎖定（零上下跳動）**
   - **根除《七覺支》iPad 橫式 PWA 上下跳動（`seven-factors/book/{book.js,book.css}`）**：停用依每頁字幕高度動態重算中心線的 `syncDiagramArtPlacement()` 與 `data-book-diagram-fit` CSS 覆蓋（原在 iPad `1180×820` PWA 第 12 幕第 31→32 頁造成 `-31.5px` 跳動、第 11 幕造成 `±21px` 跳動），恢復統一垂直置中（`top: 78.0px, cy: 410.0px`, `0.0px` 位移），且全部動物標籤維持清晰不遮擋。
   - **根除《四禪》橫式縮放位移（`four-jhanas/book/{book.js,book.css}`）**：停用 `syncOverviewArtPlacement()` 與 `data-overview-art-fit` CSS 覆蓋（原於手機橫式造成 `S06`–`S10` 最高 `36px` 位移與 `108.5px` 縮放），全 45 頁維持統一置中。
   - **鎖定獨立網頁版直式插畫頂部基準（`reader-controls.css`）**：針對 `body.reader-unified-controls:not(.ag-inner-illustrated) .page.reader-stable-artwork .scene` 於 `@media (orientation: portrait)` 採用 flex 縱排並將 `#image-stage`／`#art-frame` 設為 `order: -1`，使全 14 本獨立閱讀器直式插畫鎖定於頂端（`dTop = 0.0px`），不因旁白字數長短或開關字幕上下跳動（原本 12/14 本有 `31–117px` 跳動）。
   - **鎖定遊戲閱讀器直式圖面基準（`game_antigravity/reader.js`）**：`layoutInnerArtwork()` 直式上下界改以視窗與安全區決定性計算，不受「純賞圖」或殘餘時間元素顯隱影響。
3. **全站快取版號與離線資產清單同步（`warm-paper-fixed-art-20270101-1`）**
   - 同步更新 14 本專頁 `*/index.html`、14 本獨立閱讀器 `*/book/index.html`、`index.html`、`game_antigravity/{index,city,reader,shelf}.html`、`game_antigravity/{app,city,reader,shelf,reader-host}.js`（`reader-host.js` 全站 4 處引用維持單一版號）並重建 `guide-book-assets.json`（`book-covers-ffe521c7934037ab`）。

## 驗證
- **靜態與建置檢查**：全修改 JS `node --check`、四語 `manifest*.webmanifest` JSON 解析、`python3 -B scripts/build-seo.py --check`、`node scripts/build-guide-book-assets.cjs --check`、`python3 -B scripts/build-book-reading-meta.py --check`、`python3 -B scripts/build-sutra-covers.py --check`、`node play/route/check-route.mjs`（16,384 子集＋14 本循序完讀）、單例版號一致性掃描及 `googlee0c995331ec518ae.html` SHA-256（`05359eab14af...`）全數通過。
- **Playwright 雙引擎驗證（Linux Headless Chromium 與 WebKitGTK，0 JS／HTTP 錯誤）**：
  - **獨立閱讀器（全 14 本 × iPad 橫式 `1180×820`／iPhone 橫式 `932×430`／iPhone 直式 `390×844`）**：全數通過；直式 `dTop = 0.0px`（含開關字幕 `dTog = 0.0px`、無旁白蓋圖或寬圖錯位）、橫式 `dCY ≤ 0.2px`。
  - **遊戲閱讀器（全 14 本 × iPad PWA `1180×820`／iPad Mini PWA `1024×768`／iPhone 橫式 `932×430`／iPhone 直式 `390×844`）**：全數通過；實測重現《七覺支》iPad PWA 第 12 幕第 31→32 頁精準鎖定 `top: 78.0 → 78.0`、`cy: 410.0 → 410.0`（`0.0px` 跳動，原為 `-31.5px`），全 36 頁 `dCY = 0, dPure = 0`；《四禪》全 45 頁 `dCY ≤ 0.2, dPure = 0`。
  - **WebKitGTK 視覺截圖逐張目視確認（22 張）**：涵蓋《七覺支》iPad PWA S12 第 31／32 頁、手機橫式中／英／日 S11／S12、《四禪》S05／S06、獨立閱讀器直式（四念處／七覺支／四聖諦），以及首頁頂欄與 14 本書架、安那般那專頁與閱讀路線、十二因緣生命之輪、純粹讀經日／夜間模式、遊戲書架、遊戲主畫面與心靈城池（含胡桃木色地標銘牌），均無殘留墨綠或對比異常。
- **未驗證限制**：本次瀏覽器測試為 Linux Headless Chromium 與 WebKitGTK，非實體 iPhone／iPad Safari 或 iOS 主畫面 PWA 實機測試；發佈上線後仍建議於實體裝置複測。

---

# 2027-01-01｜《四念處》S07／S08／S15／S16 小貓眼神統一與 S08 站姿＋四顛倒上移、《安那般那》S01 柔和手繪重繪與封面快取同步

接續 `main`（PR #268，`3046d92`），依作者回報與授權發佈指令（「這五張好了你更新發佈吧」），於分支 `art/mindfulness-eyes-s08-anapana-s01` 完成《四念處》4 張寬圖精準羽化鎖定合成與 `S08` 疊字上移，以及《安那般那》`S01` 全新 `2612×1080` 寬圖替換與全站封面同步（`docs/mindfulness/assets/`、`game25D/`、既有單例 `store.js`/`eligibility.js`/`selectors.js`/`no-zoom.js`/`sutra-modal.js` 與 `googlee0c995331ec518ae.html` 維持原樣）：

## 修改內容
1. **《四念處與四顛倒》4 張寬圖局部羽化鎖定合成（`mindfulness/book/images/wide/`）**
   - 依原圖像素鎖定僅羽化合成變更區域，確保邊框、四顆泡泡、圖鑑 13 個字框與雙鏡 6 個字框零偏移：
     - `S07-wide.jpg`（第 8 幕，`2612×1080`，`af278492fa61`）：左右兩隻觀呼吸小貓水汪汪眼神替換為同 `S09` 之溫潤深褐圓眼＋單亮點。
     - `S08-wide.webp`（第 9 幕，`2048×847`，`7e87560ca665`）：中央四腳小貓替換為雙腳站立小貓與 `S09` 圓眼，四顆「常／樂／淨／我」泡泡與周遭森林背景像素完全不動。
     - `S15-wide.webp`（第 17 幕，`2048×847`，`ea0aea2de9c5`）：左側蓋章小貓眼神統一為 `S09` 圓眼；右側圖鑑與 13 個疊字框零位移。
     - `S16-wide.webp`（第 18 幕，`2048×847`，`3f68a7621c37`）：中央大貓眼神統一為 `S09` 圓眼；左右鏡面與 6 個疊字框零位移。
2. **《四念處》`S08-0`「四顛倒」四語疊字上移校準（`mindfulness/book/art-layout.json`、`mindfulness/book/i18n.js`）**
   - 配合站立小貓耳尖高度（`y ≈ 33.4%`），將 `S08-0` 由 `y: 31.8` 上移至林間亮地中央：繁／簡 `x: 42.5, y: 20.5, width: 22`、英文 `Four Distortions` `x: 40.5, y: 18.5, width: 21, fontSizeCqw: 3.1`、日文 `<ruby>四顛倒<rt>してんどう</rt></ruby>` `x: 42.5, y: 19.5, width: 18, fontSizeCqw: 4.5`；所有語系在手機橫式 2 行字幕、iPad、直式與獨立網頁版皆與頂部字幕、貓耳尖及「常／樂」泡泡留出清楚間距。
3. **《安那般那與止觀》`S01` 全新柔和手繪寬圖與三處封面同步**
   - 替換 `anapana/book/images/wide/S01-wide.webp`（`2612×1080`，`8a0e149e0b86`），畫風與色調全面對齊 `S02-wide-v3` 與 `S04`–`S07`（素色暖橘僧袍、禪定手印、暖金入息／清藍出息與柔和林間霧光）。
   - 同步更新 `anapana/index.html` 專頁封面、`guide-book-assets.json`（`book-covers-6cdbc46ed535a1f1`）、遊戲繪本書架封面 `game_antigravity/assets/covers/anapana.webp`（`480×270` 無字 16:9 裁切）與經藏書架封面 `sutra-reader/covers/anapana.webp`（`320×432`，以 `scripts/build-sutra-covers.py` 重建）。
4. **全站快取版號同步（`mindfulness-anapana-art-20270101-1` / `sutra-reader-20270101-2`）**
   - 更新 `mindfulness/book/{i18n.js,index.html}`、`anapana/book/{i18n.js,index.html}`、`anapana/index.html`、`game_antigravity/{index,city,reader,shelf}.html`、`game_antigravity/{app,city,reader,shelf,reader-host}.js`（`reader-host.js` 單例維持全站一致、`COVER_THUMB_VERSION` 與 `rawBookUrl` 同步更新）及 `sutra-reader/{index.html,reader.js,offline.js,sw.js}`（`RELEASE` 升至 `sutra-reader-20270101-2`）。

## 驗證
- **自動化與靜態檢查**：全部修改 JS `node --check`、JSON 結構檢查、`node scripts/build-guide-book-assets.cjs --check`、`python3 -B scripts/build-seo.py --check`（`googlee0c995331ec518ae.html` SHA-256 維持 `05359eab14af...` 不變）、`python3 -B scripts/build-book-reading-meta.py --check`、`python3 -B scripts/build-sutra-covers.py --check`、`node play/route/check-route.mjs`（16,384 子集＋14 本循序完讀）全數通過。
- **Playwright（Linux Headless Chromium 與 WebKitGTK，0 JS／HTTP 錯誤）與目視檢核**：
  - 雙引擎驗證《四念處》`S07`／`S08`／`S15`／`S16` 與《安那般那》`S01` 皆命中新版 `?v=mindfulness-anapana-art-20270101-1-*` 與正確解析度（`2612×1080`／`2048×847`），`anapana/` 專頁、遊戲書架與經藏書架封面均載入無誤。
  - 已目視確認合成前後放大對比（零接縫、背景與字框像素鎖定）及 WebKit 實拍截圖：《四念處》`S07`、`S08`（iPad 繁中、iPhone 橫式繁中第 3 頁 2 行字幕／英／日、iPhone 直式、桌機獨立版）、`S15`、`S16`；《安那般那》`S01`（iPad、iPhone 橫式繁／英／日、直式、獨立版）、專頁封面、遊戲書架與經藏書架封面，全數排版清晰無遮擋。
- **未驗證限制**：本次瀏覽器測試為 Linux Headless Chromium 與 WebKitGTK，非實體 iPhone／iPad Safari 實機測試；發佈上線後仍建議於實體裝置複測。

---

# 2027-01-01｜修復片尾與過場 Canvas 旋轉／切回前景壓扁問題、片尾經文改走內建閱讀浮層與全遊戲旋轉同步

接續 `main`（PR #267，`77a7ad1`），依作者回報與核准授權，於分支 `fix/ios-orientation-canvas-and-ending-sutra` 根治 iOS Safari／PWA 在經文連結返回並切換直橫屏時造成全螢幕 `<canvas>` 壓扁成雙倍寬（含上下黑邊）之問題，並同步補齊全遊戲五處旋轉與前景復原邏輯（`game25D/`、既有單例 `store.js`/`eligibility.js`/`selectors.js`/`no-zoom.js` 與 `googlee0c995331ec518ae.html` 維持原樣）：

## 修改內容
1. **片尾結局全螢幕 Canvas 旋轉／前景復原與來源回呼（`play/ending/ending.js`）**
   - `ResizeObserver` 改為一併觀察外層 `overlay`（原僅觀察於 `verse`／`page-complete` 階段會隱藏的 `viewport` 與 `copy`）。
   - 新增 `scheduleViewportSync()`（於 `120ms`／`360ms` 補繪收尾並於 `remove()`／`document.hidden` 清除計時器），綁定 `resize`、`orientationchange`、`focus`、`visualViewport.resize/scroll`，並於 `recover()`（`visibilitychange`／`pageshow`）一律重繪畫布；改以 `overlay.getBoundingClientRect()` 精準量測容器尺寸。
   - 新增可選回呼 `onOpenSource`（保留既有舊版 `play/` 呼叫端行為不變）與 `syncLayout` 方法，並讓 `lockUnderlay()` 略過 `.ag-sutra-overlay` 避免二次重開經文浮層遭設為 `inert`。
2. **序章跑馬燈與電車過場同源 Canvas 旋轉修復（`game_antigravity/cutscenes.js`）**
   - 改以 `overlay.getBoundingClientRect()` 判斷方向與畫布尺寸、`paintArtCanvas()` 重繪前先 `clearRect`，並將 `ResizeObserver` 擴大觀察 `overlay` 本體；補齊 `orientationchange`、`visualViewport.resize`、`pageshow`、`focus`、`visibilitychange` 同步切換直／橫版插畫與延遲收尾重繪（含 `clearSettleTimers()` 清理）。
3. **片尾右上角經文連結改接遊戲內建經文浮層（`game_antigravity/story-overlay.js`、`game_antigravity/sutra-modal.js`）**
   - `sutra-modal.js` 支援可選 `text` 參數（如 `sa262-original`）與同源 `sutra-reader/` 網址直接解析，且開啟時主動清除任何殘留 `inert`/`aria-hidden`/`visibility` 並置於 `document.body` 最頂層。
   - `story-overlay.js` 透過 `onOpenSource` 將四語片尾經文（繁／簡 `《雜阿含經》卷十・第262經` 對應 `topic=mindfulness&entry=sn22.90&text=sa262-original`；英／日主連結 `SN12.15` 對應 `topic=twelve-links&entry=sn12.15`、漢譯原典連結對應 `sa262-original`＋`lang=zh-Hant`）全部留在遊戲內開啟，不跳出 PWA 亦不中斷音樂，關閉浮層時自動呼叫片尾重繪。
4. **遊戲閱讀器、2.5D 大地圖、心靈城池與內嵌安全區旋轉／前景復原（`game_antigravity/{reader,world,city,reader-host,app}.js`、`sutra-reader/reader.js`）**
   - `reader.js` 新增 `scheduleLayoutRecovery()`，掛載於 `resize`、`orientationchange`、`pageshow`、`focus`、`visibilitychange` 與兩處經文浮層 `onClose`。
   - `world.js` 新增並匯出 `syncViewport`（同步重算鏡頭縮放與開啟中總覽卷軸）並於 `app.js` 的 `viewHost.onReturn` 與 `pageshow` 呼叫。
   - `city.js` 新增 `scheduleCityViewportSync()`（重算頂欄高度與城池鏡頭），掛載於旋轉／前景事件與經文浮層 `onClose`。
   - `reader-host.js` 與 `sutra-reader/reader.js` 補齊 `orientationchange`／`visibilitychange`／`pageshow`／`focus` 之安全區同步。
5. **快取版號同步（`ios-orientation-20270101-1` / `sutra-reader-20270101-1`）**
   - 統一更新 `game_antigravity/{index,reader,city,shelf}.html`、`game_antigravity/{app,story-overlay,reader,city,shelf,reader-host}.js`（`sutra-modal.js` 與 `reader-host.js` 全站單例維持唯一版號 `ios-orientation-20270101-1`），並同步更新 `sutra-reader/{index.html,reader.js,offline.js,sw.js}` 的 `RELEASE` 為 `sutra-reader-20270101-1`。

## 驗證
- **自動化與靜態檢查**：全部 13 個修改 JS `node --check`、全專案單例模組查詢版號統一性掃描、`node scripts/build-guide-book-assets.cjs --check`、`python3 -B scripts/build-seo.py --check`（`googlee0c995331ec518ae.html` SHA-256 維持 `05359eab14af...` 不變）、`python3 -B scripts/build-book-reading-meta.py --check`、`python3 -B scripts/build-sutra-covers.py --check`、`node play/route/check-route.mjs`（16,384 子集＋14 本循序完讀）全數通過。
- **Playwright（Linux Headless Chromium 與 WebKitGTK，模擬 iPhone Safari UA，0 JS／HTTP 錯誤）實測**：
  - 雙引擎驗證 5 大情境全過：(1) 繁中片尾點擊《雜阿含經》第262經直接開啟遊戲內建經文浮層（0 外部彈窗）→ 浮層內轉直式關閉返回（canvas 精準重繪 `860×1864`）→ 二次重開浮層轉橫式＋觸發 `orientationchange`/`visibilitychange`/`pageshow` 關閉返回（canvas 精準重繪 `1864×860`）；(2) 英文片尾 `SN12.15` 與 `SA 262` 原典連結各自精準開啟內建閱讀器；(3) 電車開場過場由直式旋轉至橫式自動切換 `cutscene-train.webp` 並重繪 `1864×860`；(4) 遊戲閱讀器開經文浮層後旋轉直／橫式關閉，畫框等比與 `portraitCohesive` 正確切換；(5) 心靈城池直橫切換零錯誤。
  - 已目視確認 WebKit 實拍截圖（片尾開經文浮層、直式返回、橫式返回、過場旋轉至橫式）：零壓扁、零黑邊、比例自然。
- **未驗證限制**：本次瀏覽器測試為 Linux Headless Chromium 與 WebKitGTK 模擬 iPhone UA，非實體 iPhone／iPad Safari 或 iOS 主畫面 PWA 實機測試；發佈上線後仍建議於實體裝置複測。

---

# 2027-01-01｜《五根五力》全部 9 張獨立寬版插畫去中毒高解析重擴（`2612×1080`）、S03／S04 疊字校準與全站快取同步

接續 `main`（PR #266，`9fa2219`），依作者稽核與核准發佈授權，於分支 `art/five-roots-powers-clean-wide-9` 將《五根五力》全部 9 張獨立寬圖（原本 `2048×847` 重跑導致厚黑漫畫描邊、霓虹過飽和、小貓五官變形與高頻雜訊 `1.69×`）全面替換為鎖定 16:9 原圖中央、僅左右自然水彩擴展的乾淨 `2612×1080` 版本（`game25D/`、既有單例模組版號 `seven-factors-polish-20261231-1` 與 `googlee0c995331ec518ae.html` 維持原樣）：

## 修改內容
1. **《五根五力》全部 12 檔寬版插畫升級無雜訊 `2612×1080`（`five-roots-powers/book/images/wide/`）**
   - 替換 `S01-wide.webp`／`S01-river-v2.webp`／`S03-wide.webp`（共用乾淨 `S01`）、`S02-wide.webp`、`S04-wide.webp`、`S05-wide.webp`、`S06-wide.webp`、`S07-wide.webp`、`S08-wide.webp`、`S09-wide.webp`／`S09-river-v2.webp`（共用乾淨 `S09`）與 `S10-wide.webp` 共 12 檔：
     - 第一批（`S01, S02, S04, S05, S06`）：中央 16:9 像素誤差由 `MAE 57.0–68.6` 降至 `1.46–3.59`，左右接縫比 `0.66–1.10` 無痕。
     - 第二批（`S07, S08, S09, S10`）：中央 16:9 像素誤差由 `MAE 56.1–70.7` 降至 `1.41–3.13`，左右接縫比 `0.64–0.96` 無痕，完整救回 `S07` 池上靜坐小貓與 `S10` 木匠小貓之原始柔和手繪水彩。
   - 同步以新版乾淨 `S03-wide.webp` 依 `scripts/build-sutra-covers.py` 規則重建經藏書架封面 `sutra-reader/covers/five-roots-powers.webp`（`320×432`，`59,932` bytes；遊戲書架封面 `game_antigravity/assets/covers/five-roots-powers.webp` 原本即取自乾淨 16:9 `S03.webp` 無須更動）。
2. **`S03` 五根膠囊與 `S04` 教學疊字依還原原圖構圖微調（`five-roots-powers/book/art-layout.json`）**
   - 依還原後之原圖地景位置重新校準 `S03` 五根膠囊（`信`、`精進`、`念`、`定`、`慧`）與 `S04`「信」字教學標籤位置，並加寬 `S03-mindfulness`（`[18.5, 39.0, 15.0, 6]`）與 `S03-immersion`（`[35.75, 62.5, 13.5, 6]`），確保英文 `Mindfulness`、`Immersion` 與繁／簡／日四語皆置中不貼邊、不遮擋涼亭燈籠。
3. **遊戲內閱讀器、獨立網頁繪本、專頁與書架快取同步（`five-roots-clean-20261231-1`）**
   - 更新 `five-roots-powers/book/i18n.js`（`getWideSrc` `?v=five-roots-clean-20261231-1`）、`five-roots-powers/book/book.js`（`art-layout.json?v=five-roots-clean-20261231-1`）、`five-roots-powers/book/index.html`、`five-roots-powers/index.html`（專頁封面 `S01-river-v2.webp?v=five-roots-clean-20261231-1`），以及 `game_antigravity/{index,reader,city,shelf}.html`、`game_antigravity/{app,city,shelf,reader-host,reader}.js`（單例 `store.js`/`eligibility.js`/`selectors.js`/`no-zoom.js`/`sutra-modal.js` 維持統一版號 `seven-factors-polish-20261231-1` 不分裂），並重建 `guide-book-assets.json`（`book-covers-0d3dfbc425f4da53`）。

## 驗證
- **自動化與靜態檢查**：修改 JS `node --check`、`node scripts/build-guide-book-assets.cjs --check`、`python3 -B scripts/build-seo.py --check`（`googlee0c995331ec518ae.html` SHA-256 維持 `05359eab14af...` 不變）、`python3 -B scripts/build-book-reading-meta.py --check`、`python3 -B scripts/build-sutra-covers.py --check`（15 檔封面一致）、`node play/route/check-route.mjs`（16,384 子集＋14 本循序完讀）全數通過。
- **Playwright（Linux Headless Chromium 與 WebKitGTK，0 JS／HTTP 錯誤）實測**：
  - 雙引擎驗證《五根五力》全部 10 幕皆載入 `2612×1080` 且命中 `?v=five-roots-clean-20261231-1`，專頁封面載入新版 `2612×1080` `S01-river-v2.webp`。
  - 目視檢查 WebKit 截圖（iPhone 橫式 `932×430` 全 10 幕拼圖與 `S03/S04` 繁／英／日、iPad 橫式 `1024×768`、iPhone 直式 `390×844`、桌機獨立網頁版 `1280×800`）：全 10 幕恢復柔和手繪水彩無雜訊無接縫，`S03` 四語五組膠囊（含英文 `Mindfulness`/`Immersion`）與 `S04`–`S08` 疊字皆清楚對位。
- **未驗證限制**：本次瀏覽器測試為 Linux Headless Chromium 與 WebKitGTK，非實體 iPad／iPhone Safari 實機測試；發佈上線後仍建議於實體裝置複測。

---

# 2026-12-31｜《七覺支》S11／S12 動物疊字精準對齊、S12 手機橫式左右滿版與遊戲略過片尾閱讀說明

接續 `main`（PR #265，`f0f93fa`），依作者回報於分支 `fix/seven-factors-labels-s12-ending` 修正四項細節（`game25D/` 與 `googlee0c995331ec518ae.html` 維持原樣）：

## 修改內容
1. **《七覺支》S11／S12 全部 14 組動物捲軸／雲朵／燈籠疊字重新精準對位（`seven-factors/book/art-layout.json`）**
   - 依新版 `2612×1080` `S11-wide.webp`／`S12-wide.webp` 實際空白捲軸、雲朵與燈籠區域量測，重新校準 `S11` 與 `S12` 各 7 組 `box`／`paperBox` 與繁／簡／英／日四語字級（特別修正 `S11` 貓頭鷹捲軸「擇法」左偏與換行、蓮花「定」與小鹿「捨」右偏，以及 `S12` 捲軸「擇法」貼到左捲軸邊框、烏龜「輕安」／小鹿「捨」偏低、蓮花「定」偏右，並微調英文 `Energy`/`Immersion` 字級不壓框）。
2. **遊戲閱讀器 S11／S12 手機與平板橫式滿版修正（`seven-factors/book/book.js`、`game_antigravity/reader.js`）**
   - 調整 `syncDiagramArtPlacement()` 於遊戲內嵌模式（`embedded === true`）下，以 16:9 主體比例為橫向寬度上限（讓 iPad 橫式恢復與 `S01`–`S10` 一致的大尺寸構圖，不再縮成窄條），並設定最小左右滿版高度下限（`minFullWidthHeight`），確保 `S12` 於手機橫式（含模擬 21px iOS 底部安全區）維持 100% 左右滿版不出現左右黑邊，同時維持底部「捨」雲朵不撞經文；另新增 `.ag-diagram-letterbox` 啟用柔焦 `#ag-ambient-bg` 填補上下字幕／經文列後方，消除生硬黑條。獨立公開網頁版（`seven-factors/book/`）維持既有完整無裁切規則。
3. **遊戲內略過《七覺支》片尾「閱讀說明」，獨立專頁維持保留（`play/route/eligibility.js`、`play/route/check-route.mjs`）**
   - 於 `GAME_TRAILING_SKIP_STEPS` 新增 `'seven-factors': 1`（`check-route.mjs` 對應斷言由 `12` 更新為 `13`），使遊戲內讀至第 12 幕最後一段（`index = 35`）直接顯示「完成這本 ✓／複習完畢 ✓」並完成書本回地圖，不再進入片尾「閱讀說明」；獨立公開網頁版 `seven-factors/book/` 保留完整 37 步與片尾「閱讀說明」。
4. **統一單例與遊戲入口快取版號（`seven-factors-polish-20261231-1`）**
   - 更新 `seven-factors/book/book.js`（`art-layout.json?v=seven-factors-polish-20261231-1`）、`seven-factors/book/index.html`，以及全專案現行 `eligibility.js`／`store.js`／`selectors.js`／`reader-host.js` 與 `game_antigravity/`、`play/`、`game3D/journey.js` 之查詢版號為 `seven-factors-polish-20261231-1`（確保單例模組不分裂），並重建 `guide-book-assets.json`。

## 驗證
- **自動化與靜態檢查**：修改 JS `node --check`、全專案單例查詢版號一致性掃描、`node play/route/check-route.mjs`（16,384 子集＋14 本循序完讀驗證）、`node scripts/build-guide-book-assets.cjs --check`、`python3 -B scripts/build-seo.py --check`（`googlee0c995331ec518ae.html` SHA-256 維持不變）、`python3 -B scripts/build-book-reading-meta.py --check` 全數通過。
- **Playwright（Linux Headless Chromium 與 WebKitGTK，0 JS／HTTP 錯誤）實測**：
  - 雙引擎驗證 iPhone 橫式 `932×430`／`844×390`（含一般與模擬 21px iOS 底部安全區）與 iPad `1024×768`／`1180×820` 之 `S11`、`S12` 全數達 100% 左右滿版且 `S12`「捨」不壓經文；驗證主線未完讀狀態於 `S12` 最後一段直接出現「完成這本 ✓」並完成寫入不進片尾，獨立網頁版 `seven-factors/book/` 仍保留完整片尾「閱讀說明」。
  - 目視檢查 WebKit 截圖（iPhone 橫式繁／英／日＋模擬安全區、iPhone 直式、iPad 橫式、桌機獨立網頁版與片尾）：`S11`/`S12` 全部 14 組疊字（含單行「擇法」與日文 ruby）皆置中於空白捲軸／雲朵／燈籠內。
- **未驗證限制**：本次瀏覽器測試為 Linux Headless Chromium 與 WebKitGTK，非實體 iPad／iPhone Safari 實機測試；待作者確認視覺預覽並核准發佈上線後，仍建議於實體裝置複測。

---

# 2026-12-31｜《七覺支》10 幕寬版插畫去雜點高解析重擴（`2612×1080`）與全站快取同步

接續 `main`（PR #264，`32b5ff7`），依作者回報與核准發佈授權，將《七覺支》原本因整張重跑降壓成 `2048×847` 而長出黑褐雜點與縮景的 10 幕寬圖（`S01, S02, S03, S04, S06, S07, S09, S10, S11, S12`）全數替換為以乾淨原圖鎖定中央 100% 高度、僅左右自然擴展的無雜點高解析 `2612×1080` 版本（`S05`、`S08` 原本即為乾淨 `2612×1080` 維持原樣，`game25D/` 與 `googlee0c995331ec518ae.html` 維持原樣）：

## 修改內容
1. **《七覺支》10 幕寬版插畫全數升級無雜點 `2612×1080`（`seven-factors/book/images/wide/S{01,02,03,04,06,07,09,10,11,12}-wide.webp`）**
   - 第一批（`S01, S02, S04, S06, S09`）：與原 16:9 乾淨圖中央像素誤差僅 `MAE 1.93–2.44`，高頻雜訊大幅下降近半（如 `S01: 8.46→5.07`、`S04: 5.98→3.17`、`S09: 4.90→2.58`），完整恢復 `S06` 澆花與 `S09` 近景特寫構圖，小貓臉頰／前臂／雙手黑褐麻點完全消失。
   - 第二批（`S03, S07, S10, S11, S12`）：`S03/S07/S10` 中央 `MAE 2.25–2.49`，完整恢復原比例且零雜點；`S11/S12` 乾淨抹除 7 個原圖中文字保留空白紙捲／雲朵／燈籠（且 `S11` 柔和融合上空微弱中線），7 組四語疊字框（擇法／精進／喜／輕安／定／捨／念）100% 精準落位，左右兩翼高頻雜訊由 `10.7–13.1` 降至 `4.9–5.2`。
   - 同步由新版乾淨 `S12-wide.webp` 重建經藏書架封面 `sutra-reader/covers/seven-factors.webp`（`320×432`，消除舊封面上殘留的顆粒雜點）。
2. **專頁、繪本、首頁書架與遊戲快取鏈同步（`seven-factors-wide-20261231-1`）**
   - 更新 `seven-factors/book/i18n.js`（`WIDE_WEBP` 統一 `?v=seven-factors-wide-20261231-1`）、`seven-factors/book/index.html`、`seven-factors/index.html`（專頁封面 `S01-wide.webp?v=seven-factors-wide-20261231-1`）、`game_antigravity/{index,reader,city,shelf}.html`、`game_antigravity/{app,city,shelf,reader-host,reader}.js`（單例 `store.js`/`eligibility.js`/`selectors.js`/`no-zoom.js`/`sutra-modal.js` 維持不動），並重建 `guide-book-assets.json`（`book-covers-a13eb2e42bb60116`）。

## 驗證
- **自動化與靜態檢查**：修改 JS `node --check`、`node scripts/build-guide-book-assets.cjs --check`、`python3 -B scripts/build-seo.py --check`（`googlee0c995331ec518ae.html` SHA-256 維持不變）、`python3 -B scripts/build-book-reading-meta.py --check`、`node play/route/check-route.mjs`（16,384 子集）全數通過。
- **Playwright（Linux Headless Chromium 與 WebKitGTK，0 JS／HTTP 錯誤）實測**：
  - 雙引擎驗證《七覺支》全部 12 幕皆載入 `2612×1080`（10 幕皆命中新版 `?v=seven-factors-wide-20261231-1`），專頁封面載入新版 `2612px` `S01-wide.webp`。
  - 目視檢查 WebKit 截圖（iPad 橫式 `S01/S03/S06/S09/S10/S11/S12` 繁／英／日、iPhone 橫直式與獨立網頁版 `S12`）：全幕毛髮柔順無雜點、接縫無痕、五蓋標籤與 `S11/S12` 七組多語疊字（含日文 ruby）皆精準對位。
- **未驗證限制**：本次瀏覽器測試為 Linux Headless Chromium 與 WebKitGTK，非實體 iPad／iPhone Safari 實機測試；發佈上線後仍建議於實體裝置複測。

---

# 2026-12-31｜《四禪》S03（行住坐臥）、S05（斷五蓋）與《四念處與四顛倒》S06（行住坐臥）統一水彩畫風更新

接續 `main`（PR #263，`5e6c023`），依作者上傳並核准上線之新版水彩插畫（`four-jhanas-s03-s05.zip`），於分支 `art/four-jhanas-s03-s05-and-mindfulness-s06` 同步更新《四禪》與《四念處與四顛倒》之遊戲內閱讀器與獨立公開網頁版（`docs/mindfulness/` 原始交接素材、`game25D/` 與 `googlee0c995331ec518ae.html` 維持原樣）：

## 修改內容
1. **《四禪》S03（行住坐臥／正念正知）與《四念處與四顛倒》S06（日常姿勢）寬版插畫同步替換**
   - 更新 `four-jhanas/book/images/wide/S03-wide.jpg` 與 `mindfulness/book/images/wide/S06-wide.jpg`（`2612×1080`，`sha12: fd07905be5c9`）：五格皆統一為最新柔和手繪水彩畫風與穿橘色袈裟之橘貓（行／住／坐／臥／寤，含柔和燈泡意象），五條直卡邊框與原圖誤差 ≤ 1px，上下空白米色區域零內嵌文字，完整相容兩本書既有四語 10 組網頁疊字。
   - 由新版 `S03-wide.jpg` 中央五卡區域等比裁切補邊更新 `four-jhanas/assets/S03.webp`（`1376×768`，`sha12: 1e19515ea7f7`），避免預載階段閃現舊無衣卡通貓。
2. **《四禪》S05（斷五蓋）寬版與 16:9 基礎圖替換**
   - 更新 `four-jhanas/book/images/wide/S05-wide.webp`（`2048×847`，`sha12: 3b8ef06726ce`）：改為柔和手繪水彩森林與穿橘色袈裟揹行囊之橘貓（銜接新版 `S04`／`S06`），五蓋精靈維持原位供四語 5 組疊字（貪欲／瞋恚／惛沉／掉悔／疑）對位。
   - 依原 16:9 中央比例（`1505×847`）精準裁切縮放更新 `four-jhanas/assets/S05.webp`（`1672×941`，`sha12: d321344b131c`）。
3. **快取鏈同步（`four-jhanas-s03-s05-20261231-1`）**
   - 更新 `four-jhanas/book/i18n.js`（`S03` `?v=fd07905be5c9`、`S05` `?v=3b8ef06726ce`）、`four-jhanas/book/index.html`、`mindfulness/book/i18n.js`（`S06` `?v=mindfulness-wide-20261231-1-fd07905be5c9`）、`mindfulness/book/index.html`，以及 `game_antigravity/{index,reader,city,shelf}.html`、`game_antigravity/{app,city,shelf,reader-host,reader}.js`（統一 `reader-host.js` 與 `rawBookUrl` 版號，未更動單例 `store.js`/`eligibility.js`/`selectors.js`/`no-zoom.js`/`sutra-modal.js`），並重建 `guide-book-assets.json`（`book-covers-9ab29d41cbf39cca`）。

## 驗證
- **自動化與靜態檢查**：全部修改 JS `node --check`、`node scripts/build-guide-book-assets.cjs --check`、`python3 -B scripts/build-seo.py --check`（`googlee0c995331ec518ae.html` SHA-256 維持不變）、`python3 -B scripts/build-book-reading-meta.py --check`、`node play/route/check-route.mjs`（16,384 子集）全數通過。
- **Playwright（Linux Headless Chromium 與 WebKitGTK，0 JS／HTTP 錯誤）實測**：
  - 遊戲內閱讀器 iPad 橫式（`1024×768`）涵蓋四語（`zh-Hant`／`zh-Hans`／`en`／`ja`）：《四禪》S03（10 組疊字）、《四禪》S05（5 組疊字）、《四念處》S06（10 組疊字）全數載入新版寬圖（`naturalWidth` 2612／2048）並正確顯示。
  - 目視檢查 WebKit 截圖（iPad 橫式繁／英／日、iPhone 橫式 `844×390`、iPhone 直式 `390×844` 與獨立網頁版 `1280×800`）：五格行住坐臥十組四語文字全數置中於米色空白框內，五蓋標籤清晰置於各精靈下方無壓臉或跑版。
- **未驗證限制**：本次瀏覽器測試為 Linux Headless Chromium 與 WebKitGTK，非實體 iPad／iPhone Safari 實機測試；發佈上線後仍建議於實體裝置複測。

---

# 2026-12-30｜《四禪》S04 移除右上重複疊字、四格字幕移除「第X格：」前綴、修正遊戲內繪本左緣滑動誤跳回書架

接續 `main`（PR #262，`cdb4603`），依作者 iPad PWA 實機測試回饋，於分支 `fix/four-jhanas-s04-panel-prefix-and-edge-swipe` 完成三項修正並開立 PR 待審核（未合併上線，`game25D/` 與 `googlee0c995331ec518ae.html` 維持原樣）：

## 修改內容
1. **《四禪》S04 移除右上角重複疊字（`four-jhanas/book/art-layout.json`、`four-jhanas/book/i18n.js`）**
   - 因「如鳥飛往何處，都只帶著自己的雙翼。」與上方旁白字幕重複，自 `ART_LAYOUT.inscriptions` 移除 `S04-bird-quote`（46 → 45 組，S04 四語皆為 0 疊字，保留潔淨藍天與藍鳥畫面）。
2. **《四禪》四格漫畫字幕移除「第X格：」前綴（四語同步：`four-jhanas/book/book-data.js`、`four-jhanas/book/i18n.js`）**
   - 已有分格遮黑聚焦（`panel-focus-data.js` 以索引陣列運作，不依賴文字解析），同步移除 S06–S09 共 16 個分格標題頁的前綴：
     - 繁中（`book-data.js`）：`【第[一二三四]格：` → `【`（例：`【第三格：定生喜樂】` → `【定生喜樂】`），共 16 處。
     - 簡中（`i18n.js` `zh-Hans`）：`【第[一二三四]格：` → `【`，共 16 處。
     - 英文（`i18n.js` `en`）：`[Panel [1-4]: ` → `[`，共 16 處。
     - 日文（`i18n.js` `ja`）：`【[一二三四]つ目の絵：` → `【`，共 16 處。
3. **根治遊戲內繪本左緣右滑誤觸系統返回跳回古卷書架／書架（`game_antigravity/reader-host.js`、`game_antigravity/no-zoom.js`、`game_antigravity/reader.js`）**
   - **根因**：過去 `reader-host.js` 開啟 `reader.html`／`shelf.html`／`city.html` 時呼叫 `history.pushState()`（且掛載 iframe 後才設 `src`），使 iPadOS PWA（WebKit）在歷史堆疊中留下前一畫面的返回節點與快照（例如開啟《四禪》前停留在「書架地圖・三十七道品古卷」或 `shelf.html`）；閱讀時在螢幕左緣向右滑動，便觸發 iOS 原生邊緣返回手勢（`history.back()` → `popstate`），帶出古卷書架快照並直接退出繪本。
   - **雙層防護修法**：
     - **`game_antigravity/reader-host.js` & `game_antigravity/reader.js`**：將 `history.pushState` 全面改為 `history.replaceState`，移除 `navigate()` 的 `history.back()` 與 `260ms` 計時器，改為直接由 `open()`／`deactivate()` 切換視圖；同時改於掛載 DOM 前先設定 `frame.src`（並於 `reader.js` 以 `frameEl.contentWindow.location.replace(rawBookUrl.href)` 載入書頁），確保遊戲 SPA 內 `window.history.length` 恆定不成長，完全不產生可供系統側滑返回的歷史節點。
     - **`game_antigravity/no-zoom.js`**：補上 `html, body { overscroll-behavior-x: none; }` 與非被動（`passive: false`）`touchstart` 左右螢幕邊緣 `40px` 防護（改用跨 iframe 安全的 `eventElement()`，避開 `instanceof Element` 跨視窗失效問題），於插畫／背景處阻止瀏覽器原生邊緣返回，同時豁免按鈕、連結、彈窗與底部經文條（`<` 上一頁、`← 回到地圖` 等點擊不受影響），且不影響 `reader.js` 既有左右滑動翻頁事件。
4. **快取鏈同步（`four-jhanas-polish-20261230-2`）**
   - 統一更新 `four-jhanas/book/index.html`、`game_antigravity/{index,city,shelf,reader}.html`、`game_antigravity/{app,city,shelf,reader-host,reader,sutra-modal}.js`（`no-zoom.js`、`reader-host.js`、`sutra-modal.js` 單一進口版號無分裂，單例 `store.js`/`eligibility.js`/`selectors.js` 維持不動），並同步更新 `guide-book-assets.json`。

## 驗證
- **自動化與靜態檢查**：`node --check`（全部 9 支修改 JS）、`node scripts/build-guide-book-assets.cjs --check`、`python3 -B scripts/build-seo.py --check`（`googlee0c995331ec518ae.html` SHA-256 不變）、`python3 -B scripts/build-book-reading-meta.py --check`、`node play/route/check-route.mjs`（16,384 子集）全數通過。
- **Playwright（Linux Headless Chromium 與 WebKitGTK，0 JS／HTTP 錯誤）實測**：
  - 獨立版 `four-jhanas/book/index.html` 四語（`zh-Hant`／`zh-Hans`／`en`／`ja`，每語 131 頁）：零殘留 `第X格：`／`Panel X:`／`Xつ目の絵：` 前綴，`S04` 呈現 0 疊字。
  - 遊戲 SPA 全流程（`地圖 → 古卷書架對話框 → 四禪 → 回地圖 → 書架 → 四禪 → 回書架 → 回地圖`）：全程 `window.history.length` 恆定不變；三層文件（主頁／`reader.html`／書頁 iframe）皆 `overscroll-behavior-x: none`；左緣 `x=12` 觸碰插畫被 `defaultPrevented` 攔截、中央 `x=500` 與左緣 `#ag-prev`／`#ag-reader-back` 正常豁免；實測左緣滑動（`x=14 → 180`）停留在《四禪》內並翻回上一頁，完全不退出繪本。
  - 目視檢查 WebKit 與 Chromium 之 iPad 橫式（`1024×768`）`S04 P013` 與 `S07` 第三格截圖：`S04` 右上藍天潔淨無疊字、`S07` 上方字幕為 `【定生喜樂】這時，喜與樂仍然存在。` 且第三格高亮、其餘三格遮黑正常。
- **未驗證限制**：本次瀏覽器測試為 Linux Headless Chromium 與 WebKitGTK，並非實體 iPad／iPhone Safari 或 Standalone PWA 實機測試；實體 iPadOS PWA 左緣系統返回手勢阻斷效果待合併上線後於實體裝置複測確認。

---

# 2026-12-30｜《四禪》S04、S06–S09 柔和手繪水彩重畫、S10 盤腿小貓修腳、S04 移除木牌與沙門果經出處疊字

接續 `main`（PR #261，`4f903a1`），依作者提供並核准之重畫圖檔與發佈授權，於分支 `art/four-jhanas-redraw-s04-s06-s10` 同步更新《四禪》獨立繪本、專頁／書架封面與遊戲內閱讀器（`game25D/` 與 `googlee0c995331ec518ae.html` 維持原樣）：

## 修改內容
1. **《四禪》寬版插畫與 16:9 基礎圖全面替換（`four-jhanas/book/images/wide/S04-wide.webp`、`S06..S09-lap-boards-v2.webp`、`S10-wide.webp` 與 `four-jhanas/assets/S04, S06..S10.webp`）**
   - **S04（少欲知足）**：改為貼近 `S01-wide.webp` 的柔和手繪水彩風格，畫面完全移除左側 5 塊木牌與右下「少欲知足」木牌，保留左右對比與跨中線白箭頭及右上藍鳥。
   - **S06–S09（初禪～第四禪四格漫畫）**：全面消除重墨「中毒」質感，還原乾淨水彩筆觸，並精細重繪 S09 最左第一格上方 4 隻情緒小貓（喜／樂／苦／憂）；全部 16 個底部牛皮紙框與分格線對齊原四語疊字位置，並同步微調 `S06` 第 3 條分格線 `panelPolygons`（`67.20%` → `67.68%`）讓聚焦遮罩貼齊實圖白隔線。
   - **S10（四禪總結）**：僅局部修正第 1～3 欄盤坐小貓的盤腿與腳掌（`bbox=(598, 335, 1315, 461)`），表格、文字底色、沐浴盆、泉水、蓮花與第 4 欄白布小貓維持原貌。
   - 依各幕原始 `wideScale` 與 `book-data.js` 尺寸精準裁切更新 `four-jhanas/assets/S04, S06..S10.webp`（同步更新首頁書架卡片與 `four-jhanas/index.html` OG／分享圖）。
2. **S04 移除木牌與《沙門果經》出處疊字，並重新對位鳥翼譬喻（`four-jhanas/book/art-layout.json`、`four-jhanas/book/i18n.js`）**
   - 移除 `S04-left-1`～`S04-left-5`、`S04-contentment`（少欲知足木牌）與 `S04-attribution`（`—DN 2 沙門果經`）共 7 組疊字（四語同步）。
   - 保留並微調 `S04-bird-quote`（「如鳥飛往何處，都只帶著自己的雙翼。」），於 iPad／桌機／直式穩置於藍鳥上方潔淨藍天（`y ≈ 8%–17%`，遠離藍鳥 `y = 20.8%`），並補上 `shortLandscape`（iPhone 橫式 `max-height: 500px`）位置規則，避開右上角章節選單膠囊與頂部字幕條。
3. **封面與快取鏈同步（`four-jhanas-art-20261230-1`）**
   - 由新版 `S06` 同步更新遊戲書架縮圖 `game_antigravity/assets/covers/four-jhanas.webp`（`480×270`）與經文閱讀器封面 `sutra-reader/covers/four-jhanas.webp`（`320×432`，並更新 `scripts/build-sutra-covers.py` 指向新版 `S06-lap-boards-v2.webp` 第 3 格）。
   - 更新 `four-jhanas/book/i18n.js` 6 張寬版圖雜湊 `?v=`、`four-jhanas/book/index.html`、`game_antigravity/{index,reader,shelf,city}.html`、`game_antigravity/{app,city,shelf,reader-host,reader}.js`（統一 `reader-host.js` 與 `COVER_THUMB_VERSION` 版號，未更動單例 `store.js`/`eligibility.js`/`selectors.js`），並重建 `guide-book-assets.json`。

## 驗證
- **自動化與靜態檢查**：`node --check`（`i18n.js` 與所有修改之 `game_antigravity/*.js`）、`node scripts/build-guide-book-assets.cjs --check`、`python3 -B scripts/build-seo.py --check`（`googlee0c995331ec518ae.html` SHA-256 維持不變）、`python3 -B scripts/build-book-reading-meta.py --check`、`node play/route/check-route.mjs`（16,384 子集）皆通過。
- **Playwright（Linux Headless Chromium 與 WebKit，0 錯誤）實測**：
  - 截圖目視檢查 `S04` 四語（繁／簡／英／日）於 iPad 橫式（`1180×820`）、iPhone 橫式（`844×390`）、iPhone 直式（`390×844`）及獨立網頁版（`1280×800`）：僅保留 1 組 `S04-bird-quote`，零壓鳥、零壓頂部章節膠囊、無任何木牌或沙門果經出處疊字。
  - 截圖目視檢查 `S06`–`S10`（含 `S06` 第 3 格聚焦、`S09` 第 1 格聚焦與英／日文版、`S10` 總結表與遊戲書架封面）：全部 16 個底部牛皮紙框文字對準無跑位、分格聚焦貼齊隔線、S10 三隻盤腿小貓自然無怪腳。
  - WebKit 掃描全 10 幕（`S01`–`S10`）載入寬版新圖與疊字數量完全正確（`errors = []`）。
- **未驗證限制**：本次瀏覽器驗證為 Linux Headless Chromium 與 WebKitGTK，非實體 iPad／iPhone Safari 實機測試；待合併發佈後可於實體裝置複測。

---

# 2026-12-29｜底部經文條跑版修正（移除浮動經文列）與全 14 本繪本原典深度連結全面修復

接續 `main`（PR #260，`935610e`），依作者 iPad 實機回饋於分支 `fix/scripture-bar-and-sutra-deeplinks` 完成兩項跨全站修復並開立 PR 待審核（未合併上線，`game25D/` 與 `googlee0c995331ec518ae.html` 維持原樣）：

## 修改內容
1. **底部原經典條跑版至右側之根治（`iddhipada/book/book.js`、`anapana/book/book.js`、`mindfulness/book/book.js`、`game_antigravity/reader.css`）**
   - **根因**：(a) `iddhipada/book/book.js`（`S06` 全橫式尺寸與 `S02/S03/S05/S09` 短橫式）、`anapana/book/book.js`（`S08` 短橫式）及 `mindfulness/book/book.js`（`S10` 短橫式）曾直接把父視窗 `#ag-scripture-preview`（及獨立版 `.verse-body`）設為 `position: fixed; left: <cue右側>; max-width: none`，將經文從深色圓角膠囊 `#ag-scripture-band` 中硬生生抽離並推到「點擊展開完整經文與出處 ▴」右側；(b) `game_antigravity/reader.css` 橫式平板膠囊原為 `flex-direction: row; flex-wrap: wrap;`。
   - **修法**：移除上述 3 本書之場景專屬 `position: fixed` 浮動經文列（符合規範「經文留在共用底部閱讀條」）；將 `game_antigravity/reader.css` 橫式膠囊改為 `flex-direction: column; flex-wrap: nowrap;` 穩定直向置中堆疊（短單行與長三行皆一致），並於 `.ag-scripture-preview` 加上 `position: static !important; max-width: min(860px, 100%) !important;` 防禦規則。
2. **全 14 本繪本原經深度連結清查與修復（`game_antigravity/sutra-modal.js`、`game_antigravity/reader.js`）**
   - **全量清查發現**：原本全 14 本書共 1,118 頁插畫經文頁中，第 7–13 本（`mindfulness` 96/96、`right-effort` 79/79、`anapana` 113/113、`iddhipada` 70/81、`four-jhanas` 130/130、`five-roots-powers` 75/75、`seven-factors` 30/30）合計 **593 頁**因使用書內錨點（`#Q01`–`#Q41`、`#dn2-*`）或莊春江《相應部》流水號（`agama.buddhason.org/SN/SN1563.htm` 等），無法對上 `sutra-reader/data/index.json` 而全部退回主題經文選單；另查出 587 頁展開經文卡（`#ag-sheet-verse`）內含行內 `<a class="quote-source-link">` 未遭攔截（點按會外跳或誤連相對路徑），且舊版 `sutra-modal.js` 將 `21dzk.l.u-tokyo.ac.jp/SAT/` 一律誤判為 `t251`（《心經》）。
   - **修法**：於 `sutra-modal.js` 新增全 7 本書精準錨點表 `BOOK_QUOTE_ANCHORS`、`BUDDHASON_SN_MAP`（`SN1552/1554/1561/1563` → `sn51.11/13/20/22`）、CBETA／PDF／SAT2018 規則與四語經文標題／經號文字解析（`extractCandidateUidsFromText`），移除 `SAT/` 誤判 `t251` 之錯誤規則；於 `reader.js` 改寫並攔截 `#ag-sheet-verse` 內所有非 CC 授權之行內經文連結，點按「前往原典導讀與完整出處」或任一引文標題（含一頁多經）皆直接進入 `sutra-reader` 該篇經文全文（頂部直接顯示 `< 返回繪本`）。
3. **快取鏈同步（`sutra-links-20261229-1`）**
   - 同步升級 `game_antigravity/{index,reader,shelf,city}.html`、`game_antigravity/{app,reader,reader-host,shelf,city,sutra-modal}.js` 與 `iddhipada`/`anapana`/`mindfulness` 之 `book/index.html`（`book.js?v=sutra-links-20261229-1`），並重建 `guide-book-assets.json`（單例 `store.js`/`eligibility.js`/`selectors.js` 版號維持不動）。

## 驗證
- **自動化與靜態檢查**：所有修改 JS `node --check`、`node scripts/build-guide-book-assets.cjs --check`、`python3 -B scripts/build-seo.py --check`（`googlee0c995331ec518ae.html` SHA-256 維持不變）、`python3 -B scripts/build-book-reading-meta.py --check`、`node play/route/check-route.mjs`（16,384 子集）皆通過。
- **Playwright（Linux Headless WebKit 與 Chromium，0 錯誤）實測**：
  - **底部經文條**：先於 Playwright WebKit 重現與作者 iPad 截圖完全一致的 `iddhipada S06` 跑版，修正後於 WebKit 與 Chromium 雙引擎實測 `iddhipada S01/S06/S07`、`four-jhanas S01`（短單行）、`seven-factors S03`（短單行）、`anapana S08`、`mindfulness S10`（涵蓋 iPad 橫式 `1180×820`、iPhone 橫式 `844×390`、iPhone 直式 `390×844` 及獨立網頁版）共 18/18 全數 `PASS`（`position: static`、`flex-direction: column`、完整包覆置中）。
  - **全 14 本書原經深度連結**：逐頁掃描繁中全 14 本＋英／日語第 7–14 本（共 **2,461 頁**主按鈕與 **2,955 條**彈窗行內連結）及簡中 6 本抽驗，**`broken = 0`、`inline_broken = 0`**，且無任何 `SAT/` 誤判《心經》；實際點擊開啟 `sutra-reader`（含《四如意足》S01 鐵球經主鈕與行內標題、S06 解析經、《四念處》S05/S18、《四正勤》S01、《安那般那》S01/S10 修次/S11 安般守意經、《四禪》S01 沙門果經、《五根五力》S09 雙引文各別點擊、《七覺支》S03 雜阿含 713）全數直接進入該篇經文全文閱讀頁（`is-reading`，無「選擇經文」選單、保留防選字），點 `< 返回繪本` 正常返回原頁。
- **未驗證限制**：本次瀏覽器測試為 Linux Headless WebKitGTK 與 Chromium，非實體 iPad／iPhone Safari 實機測試，待作者核准合併上線後於實體裝置複測。

---

# 2026-12-29｜《四如意足》S06 尾巴尾端精修、S07 四語疊字改貓頭上方橫排與全遊戲停用連點選字

接續 `main`（PR #259，`8401c14`），依作者 iPad 實機回饋於分支 `fix/iddhipada-s06-s07-and-game-no-select` 完成三項精修：

## 修改內容
1. **《四如意足》S06 左下格（昏沉睡眠）小貓尾巴尾端精修（`iddhipada/book/images/wide/S06-wide-v2.webp`、`iddhipada/assets/S06.webp`）**
   - 僅針對左下格蜷睡小貓尾巴白色尾端誤畫的兩筆趾縫線進行像素級水彩修補（零二次圖生圖重繪），還原蓬鬆圓潤的條紋尾巴尖端，與下巴旁收起的前掌自然分離；更新 `iddhipada/book/i18n.js` 雜湊版號（`iddhipada-20261229-ebb3bdee7f00`）。
2. **《四如意足》S07 疊字移至貓頭上方橫排置中（四語同步：`iddhipada/book/art-layout.json`、`iddhipada/book/i18n.js`、`iddhipada/book/index.html`）**
   - 將 `S07-0` 由左側窄欄（`x: 2, width: 35`）改為上方寬橫幅置中（`zh-Hant`／`zh-Hans` `x: 4, y: 13.5, width: 92` 單行橫排；`ja` `x: 3, y: 13, width: 94, fontSizeCqw: 3.6` 含 ruby 單行橫排；`en` `x: 4, y: 11.5, width: 92, fontSizeCqw: 3.0` 雙行平衡置中），並針對直式與短橫式（`shortLandscape`）分別設安全高度，避開頂部字幕條與貓耳。
3. **全遊戲停用連點選字與 iOS 彈出選單（`game_antigravity/no-zoom.js`、`styles.css`、`reader.css`、`city.html`、`sutra-modal.js`）**
   - 於 `no-zoom.js` 內 `installNoZoomGuard(doc)` 注入 `#ag-no-select-style`（`-webkit-user-select: none !important; user-select: none !important; -webkit-touch-callout: none !important;`、保留輸入欄位），攔截 `selectstart` 並於 `selectionchange`／連點／雙擊時清除殘留選取；同時於 `styles.css`、`reader.css`、`city.html` 加上首幀防選取 CSS，並於 `sutra-modal.js` 掛載至內嵌經文 iframe；獨立公開網頁版（非 `game_antigravity/`）維持可正常選字複製。同步升級 `game_antigravity/` 快取版號至 `iddhipada-polish-20261229-2`（不更動單例 `store.js`/`eligibility.js`/`selectors.js`）。

## 驗證
- **自動化與靜態檢查**：修改 JS `node --check`、`build-guide-book-assets.cjs --check`、`build-seo.py --check`、`build-book-reading-meta.py --check`、`node play/route/check-route.mjs`（16,384 子集）皆通過。
- **Playwright（Linux Headless Chromium，0 錯誤）實測**：驗證 `S07` 四語（繁／簡／英／日）於遊戲內 iPad 橫式（`1180×820`）及 iPhone 橫／直式（`844×390`、`390×844`）皆置中清晰無壓字；驗證 `game_antigravity/{index,shelf,city,reader}.html` 與內嵌繪本 iframe 全數 `user-select: none`、`selectstart` 攔截且選取字數為 `0`，獨立網頁版仍維持可選字。實體 iPad／iPhone Safari 長按／連點不彈出「拷貝／查詢」選單需待合併上線後實機確認。

---

# 2026-12-29｜《四如意足》全本 9 幕（S01–S09）去「中毒雜紋」單次清透水彩重畫與全站封面同步

接續 `main`（PR #258，`81e2b3d`），依作者反映《四如意足》舊寬版因先前多輪圖生圖迭代與過度銳化產生「重複重繪中毒／蠕蟲雜紋／波浪白點／粗糙木紋」問題，並經作者確認 `S01`（含第一格閉眼 `> <` 小貓修正）、`S08` 及全本主畫面方向並授權直接發佈，於分支 `art/iddhipada-full-clean-redraw` 完成全本 9 幕重畫並合併上線（`game25D/` 與 `googlee0c995331ec518ae.html` 維持原樣）：

## 修改內容
1. **《四如意足》全本 9 幕單次清透水彩重畫（`iddhipada/book/images/wide/*.webp`，皆為 `2048×847`、`2.418:1`，零 `UnsharpMask`）**
   - 以無高頻雜訊的柔和構圖底圖搭配作者核可之柔和繪本風格進行**單次重繪**，徹底移除彩帆蠕蟲雜紋、螢光過飽和色、死黑粗描邊、海浪密集白點與粗糙木紋麻點；多格頁（`S01`、`S06`、`S08`）按原像素分隔線精準拼接（偏移 0–3px 內）；單幕全景頁（`S02`、`S03`、`S04`、`S05`、`S07`、`S09`）先單次繪製中央 `16:9` 主畫面，再無縫延展左右各 `272px` 寬銀幕邊景並以 smoothstep 遮罩在有效重疊區內融合（並對 `S02` 右上方夜空做細微色階平滑），中央主畫面維持單次原稿零二次重繪。
   - **零修改疊字座標程式碼**：維持原本 `S01` 12 面彩帆區域、`S01`/`S06` 分格聚焦邊界與 `S02`–`S08` 教學疊字安全區，繁／簡／英／日四語疊字全部自然居中對齊。
2. **全站封面與 16:9 素材同步更新**
   - 自新寬版中央 `16:9` 視窗同步輸出 `iddhipada/assets/S01.webp`–`S09.webp`（`1672×941`），同步更新首頁書架封面、OG 圖與導讀預覽。
   - 重建 `sutra-reader/covers/iddhipada.webp`（`320×432`）與 `game_antigravity/assets/covers/iddhipada.webp`（`480×270`）。
3. **快取鏈同步（`iddhipada-20261229-*` / `iddhipada-art-20261229-1`）**
   - 更新 `iddhipada/book/i18n.js` 全部 9 幕寬圖 `?v=iddhipada-20261229-<sha12>`、`iddhipada/book/index.html`、`iddhipada/index.html`、重建 `guide-book-assets.json`，並同步升級 `game_antigravity/reader-host.js`（`READER_CACHE_VERSION`）、`reader.js`、`shelf.js`（`COVER_THUMB_VERSION`）、`app.js`、`city.js` 與四個入口 HTML（`store.js`／`eligibility.js`／`selectors.js` 維持單例版號一致不分裂）。

## 驗證
- **自動化與靜態檢查**：`node scripts/build-guide-book-assets.cjs --check`、`python3 -B scripts/build-seo.py --check`（`googlee0c995331ec518ae.html` SHA-256 維持不變）、`python3 -B scripts/build-book-reading-meta.py --check`、`node play/route/check-route.mjs` 與修改 JS 檔 `node --check` 皆通過。
- **Playwright（Linux Headless Chromium，0 console/page 錯誤）實測截圖**：驗證全 9 幕（`S01`–`S09`）於獨立網頁閱讀器（iPad 橫式 `1180×820`、超寬手機橫式 `932×430`、手機直式 `390×844`，含繁中／英／日疊字）、導讀頁封面（`iddhipada/index.html`）與遊戲內閱讀器（`game_antigravity/reader.html?book=iddhipada` iPad 橫式與 iPhone 直式）皆正確載入新版 `2048×847` 圖片與新快取版號，無接縫、無錯位。
- **未驗證限制**：本次瀏覽器驗證為 Linux Headless Chromium 模擬，非實體 iPhone／iPad Safari 實機測試，待上線後以實體裝置確認。

---

# 2026-12-28｜《安那般那與止觀》遊戲內保留 S12 五段總結、僅移除「片尾修行總覽」大標題與「閱讀說明」

接續 `main`（PR #257，`f00c5d9`），依作者截圖澄清與發佈授權，於分支 `fix/anapana-s12-keep-summary` 修正《安那般那與止觀》第 12 幕結尾呈現並合併上線：

## 修改內容
1. **遊戲內恢復 S12 總結頁（`play/route/eligibility.js`、`game_antigravity/reader.js`、`play/route/check-route.mjs`）**
   - 自 `GAME_TRAILING_SKIP_STEPS` 移除 `'anapana': 1`（`check-route.mjs` 對應斷言回到 `12`），並自 `GAME_SKIP_SCENE_VALUES` 移除 `'anapana': new Set(['S12'])`，使遊戲內閱讀器恢復 12/12 幕，翻完 S11 後正常進入 S12 總結卡並顯示完成／複習完畢按鈕；遊戲目錄中 S12 標籤亦將「片尾修行總覽」整理為「修行總結」（簡體「修行总结」）。
2. **遊戲內僅隱藏「片尾修行總覽」大標題與底部「閱讀說明」，完整保留中間五段總結（`anapana/book/book.js`、`anapana/book/book.css`）**
   - 於 `anapana/book/book.js` 為 `item.editorialNote` 區塊加上 `.editorial-note-section` 類別，並於 `anapana/book/book.css` 以 `html body.ag-inner-text-page .page.text-summary-scene[data-scene="S12"]` 僅在遊戲內閱讀器隱藏 `#page-title` 與 `.editorial-note-section`，同時移除末段多餘底部留白；完整保留「一、禪定準備」至「五、十六勝行（止觀雙運）」對照表（四語同步）。獨立網頁版 `anapana/book/` 未帶 `ag-inner-text-page`，故完整保留大標題與閱讀說明。
3. **快取鏈同步（`anapana-s12-20261228-1`）**
   - 統一升級 `eligibility.js`／`store.js`／`selectors.js` 全呼叫端、`game_antigravity/{index,reader,shelf,city}.html`、`game_antigravity/{app,reader,reader-host,shelf,city,world,story-overlay}.js` 與 `anapana/book/index.html` 快取版號至 `anapana-s12-20261228-1`（確保單例模組不分裂），重建 `guide-book-assets.json`。

## 驗證
- **自動化與靜態檢查**：`build-guide-book-assets.cjs --check`、`build-seo.py --check`、`build-book-reading-meta.py --check`、`node play/route/check-route.mjs`（16,384 子集＋14 冊連貫完成）與修改 JS `node --check` 皆通過。
- **Playwright（Linux Headless Chromium）實測截圖**：於 iPad 橫式（`1024×768`，繁中／英／日）、iPhone 橫式（`932×430`）與 iPhone 直式（`390×844`）驗證由 S11 末頁翻入 S12 顯示 12/12 幕與完成鈕、頂部直接從「一、禪定準備」起頭、底部停在「五、十六勝行」表格結束（無大標題、無「閱讀說明」），目錄最後一項為 `12 · 修行總結`；另驗證獨立網頁版 `anapana/book/index.html?scene=S12` 仍保留「片尾修行總覽」與「閱讀說明」（實體 iPhone／iPad Safari 仍待上線後確認）。

---

# 2026-12-27｜《安那般那》S02 下排疊字框上移、14 本繪本橫式翻頁鍵全面固定與遊戲停用連點／雙指縮放

接續 `main`（PR #256，`aa304ec`），依作者實測回饋與發佈授權，於分支 `fix/anapana-s02-lower-plaques` 完成以下三項更新並合併上線：

## 修改內容
1. **《安那般那與止觀》S02 下排兩塊疊字框上移精修（`anapana/book/images/wide/S02-wide-v3.webp`，`2612×1080`、`602.9 KB`）**
   - 僅於左下第 3 格與右下第 4 格內局部修補（上排兩格、中央圓框、五隻小貓與左右無縫擴圖維持原像素）：清除底緣兩塊舊空牌並還原木桌與苔石水盆，將第 3 格牌上移至 `16:9 (8.49%, 58.15%)`、第 4 格牌上移至 `16:9 (91.43%, 63.52%)`（各自與上方第 1／2 格牌垂直對齊），竹筒水流自然下移至第 4 格牌下方；更新 `anapana/book/i18n.js` 座標與圖檔路徑。
2. **全 14 本繪本橫式「上一頁／下一頁」固定位置＋半透明深黑底＋直式底部列防覆寫**
   - **遊戲內閱讀器**：移除 `game_antigravity/reader.js` `dodgeArrow` 上下偏移邏輯；於 `game_antigravity/reader.css` 將橫式 `.ag-nav-arrow:not(.is-finish)` 鎖定在左右垂直中央（`top: 50% !important; transform: translateY(-50%) !important; translate: none !important;`），統一半透明深黑底（`rgba(14, 20, 26, 0.64)`），並以 `!important` 加固直式 `.ag-bottom-bar .ag-nav-arrow` 防止任何單書腳本覆寫位置。
   - **獨立網頁閱讀器**：於 `reader-layout.js` 讓 `edge === 'middle'`（`#previous`／`#next`）在全 14 本書永遠固定於左右垂直中央；於 `reader-controls.css` 將獨立版橫式 `#previous`／`#next` 底色改為半透明深黑（`rgb(14 20 26 / 66%)`）；全 14 本 `*/book/index.html` 統一標記 `<body data-reader-fixed-navigation="true">`。
   - **清除各書覆寫腳本**：移除 `mindfulness`、`right-effort`、`iddhipada`、`four-purities-six-recollections`、`four-fruits-ten-fetters`、`anapana`、`four-jhanas`、`five-roots-powers`、`seven-factors` 之 `book.js` 中對 `#ag-prev`／`#ag-next` 的位移、縮小（`opaque-44`）或直式強制覆寫（順修第 13／14 本直式 `syncPortraitClearance` 覆蓋底部列問題）；同步調整 `eightfold-path/book/book.js` 以固定箭頭為真實避讓邊界。
3. **遊戲全面停用雙擊連點放大與雙指捏合縮放（僅限 `game_antigravity/`，公開網站／獨立繪本維持可縮放）**
   - 新增 `game_antigravity/no-zoom.js`（攔截 WebKit `gesturestart/change/end`、多指 `touchstart/touchmove`、非互動區快速雙擊 `touchend` 與 `dblclick`，並排除按鈕／連結／地圖／城池互動節點確保連點翻頁或操作絕不漏點）。
   - 於 `game_antigravity/{index.html,reader.html,shelf.html,city.html}` 更新 `<meta name="viewport">` 鎖定 `maximum-scale=1,minimum-scale=1,user-scalable=no`，並於 `styles.css`、`reader.css`、`shelf.html`、`city.html` 與 `reader.js` 注入 iframe CSS 套用 `touch-action: manipulation`（心經捲動區改 `pan-x pan-y`），`reader-host.js` 與 `reader.js` 亦自動於同源內嵌 iframe 掛載 `installNoZoomGuard`。
   - 統一升級 `game_antigravity/` 與 14 本閱讀器快取版號至 `fixed-nav-20261227-1`（維持單例 `store.js`／`eligibility.js` 版號不分裂），重建 `guide-book-assets.json`。

## 驗證
- **自動化與靜態檢查**：全部修改 JS 檔 `node --check`、`build-guide-book-assets.cjs --check`、`build-seo.py --check`（`googlee0c995331ec518ae.html` SHA-256 不變）、`build-book-reading-meta.py --check`、`play/route/check-route.mjs`（16,384 子集＋14 冊連貫完成）皆通過。
- **Playwright（Linux Headless Chromium，0 錯誤）全量實測**：
  - 逐頁掃描全 14 本書共 **2,336 頁／分鏡**（iPhone 橫式 `932×430` ＋ iPad 橫式 `1024×768`）：`arrowDrifts: 0`、`limitedLabels: 0`，並實圖檢視所有臨界畫面（含 `anapana` S02/S03/S08、`mindfulness` S19、`right-effort` S03、`iddhipada` S02/S03/S06、`four-fruits-ten-fetters` S02、`four-purities-six-recollections` S08、`twelve-links` 第 8／10 幕、`seven-factors` S11），確認無實際文字遭固定按鍵遮擋。
  - 直式底部列驗證（`390×844` 與 `768×1024` 含第 12–14 本）：10/10 正常且未被覆寫；獨立網頁閱讀器（`1280×800`）：4/4 置中半透明深底且保留瀏覽器雙指縮放。
  - 遊戲縮放防護驗證（`index.html`、`shelf.html`、`city.html`、`reader.html` 及內嵌繪本 iframe）：`gesturestart`、雙指 `touchstart`、非按鈕快速連點 `touchend`、`dblclick` 皆攔截，且快速連點兩次 `#ag-next` 確實推進兩頁（`1 / 119 頁` → `3 / 119 頁`）不吞點擊。
- **尚未實機驗證**：實體 iPhone／iPad Safari 與 PWA 觸控與手勢行為需待上線後由實機確認。

---

# 2026-12-27｜《安那般那與止觀》S07／S08 新圖更新、S02 方案 B 重製、遊戲結尾跳過 S12 與 S03／S19 上一頁底色修復

接續 `main`（PR #255，`ab764e8`），依作者確認之方案 B 與發佈授權，於分支 `feat/anapana-art-s02-ending-fix` 完成專頁繪本與遊戲內閱讀器同步更新（`game25D/` 原始模組與 `googlee0c995331ec518ae.html` 維持原樣）：

## 修改內容
1. **《安那般那與止觀》S07／S08 高品質新圖更新（專頁繪本＋遊戲同步）**
   - 將作者上傳的兩份 `2612×1080` 母檔壓縮為高畫質 WebP 並更新至 `anapana/book/images/wide/S07-wide-v3.webp`（`625.8 KB`，法隨觀四格）與 `S08-wide-v4.webp`（`735.2 KB`，止觀雙修四格統一羊皮紙膠囊）。
   - 於 `anapana/book/i18n.js` 更新 `ART` 路徑（`?v=anapana-art-20261227-1`）並依新圖實際白色隔線重測更新 `S07`（`30.054 / 49.77 / 69.717`）與 `S08`（`29.786 / 49.502 / 69.602`）`panelPolygons`；同步修正 `anapana/book/book.js` `ipad.S08.next` 偏移（`+28px`）避免英文版壓到右側 `Discernment`。
2. **《安那般那與止觀》S02 方案 B 正式定稿（統一全書水彩畫風＋滿版五格構圖，專頁＋遊戲同步）**
   - 依作者選定之方案 B（保留滿版五格大隻小貓構圖，全面對齊全書 `S01／S03–S11` 明亮暖黃綠水彩、純色暖黃僧袍、紅黑雙色莓果與圓潤小貓造型），左右各無縫擴繪 `346px`（100% 放大接縫誤差僅 `3.5 / 255`）輸出為 `anapana/book/images/wide/S02-wide-v2.webp`（`2612×1080`、`614.6 KB`）。
   - 於 `anapana/book/i18n.js` 依方案 B 實測五塊羊皮紙牌座標重對繁／簡／英／日四語疊字與字級（其中第 5 塊「空閑寂靜」位於圓框下緣 `y = 79.54%`，避開底部經文條），並於 `anapana/book/book.js` 補上 `S02` 左右箭頭避讓與英／日文／短螢幕單行可捲動經文清隙。
3. **遊戲內移除《安那般那與止觀》結尾「片尾修行總覽」與「閱讀說明」（`S12`）；獨立網頁版維持保留**
   - 於 `play/route/eligibility.js` `GAME_TRAILING_SKIP_STEPS` 新增 `'anapana': 1`，並於 `game_antigravity/reader.js` `GAME_SKIP_SCENE_VALUES` 新增 `'anapana': new Set(['S12'])`，使遊戲內閱讀器由 12 幕精簡為 11 幕，翻至 `S11-P12` 直接顯示完成／複習完畢鈕；獨立網頁版 `anapana/book/` 依作者確認保留 `S12` 原文不動；同步更新 `play/route/check-route.mjs` 斷言（12 → 13 冊）通過。
4. **根治 S03「上一頁」底色快取問題＋順修《四念處》S19 殘留去背**
   - 查出先前 iPad PWA 仍見 `S03` 上一頁無底色係因 `game_antigravity/reader-host.js` 之 `READER_CACHE_VERSION` 未隨 PR #255 更新而載入舊快取；同步清除 `anapana/book/book.js` 殘留 `transparent-44` 字樣與 `mindfulness/book/book.js` `S19` 同款五蓋圖之 `transparent-44` 去背規則，並將全專案 `eligibility.js`／`store.js`／`reader-host.js`／`reader.js`／入口頁版號統一升為 `anapana-art-20261227-1`，重建 `guide-book-assets.json`。

## 驗證
- **自動化與靜態檢查**：`node play/route/check-route.mjs`（16,384 子集＋14 冊連貫完成）、`node scripts/check-game25d-display-landmarks.mjs`（9/9 PASS）、`node scripts/build-guide-book-assets.cjs --check`、`python3 -B scripts/build-seo.py --check`、`python3 -B scripts/build-book-reading-meta.py --check` 與修改 JS 檔 `node --check` 通過；`googlee0c995331ec518ae.html` SHA-256 維持 `05359eab14af74d4d9e757d4c4c179ee57c1c455986e09c0bebbdee637f86225` 不變。
- **Playwright（Linux Headless Chromium，0 錯誤）實測截圖**：驗證方案 B `S02` 於遊戲內 iPad 橫式（繁／簡／英／日四語）、iPhone 橫式（`844×390`，左右滿版且中央「5 空閑寂靜」清晰露出）、iPhone 直式（`390×844`）與獨立網頁閱讀器（`1280×800`）全數正確載入 `2612×1080` 新圖且五塊底牌文字精準置中；另驗證 `S03` 左右深色底色、`S07`（含第 4 格對焦）、`S08`（繁／英／日 12 膠囊）與 `S11` 末頁直接完成（目錄 11/11 幕，無 S12）。
- **未驗證限制**：本次瀏覽器驗證為 Linux Headless Chromium 模擬，非實體 iPhone／iPad Safari 實機測試，待上線後以實體裝置複測。

---

# 2026-12-27｜峽灣防誤觸登船、結局山路僧袍背面修正、綠洲灌木／竹林窄道與閱讀器兩處 UI 修復

接續 `main`（PR #254，`2036f6b`），依作者實測回饋完成 6 項體驗與視覺修正（`game25D/` 原始模組與 `googlee0c995331ec518ae.html` 維持原樣不動）：

## 修改內容
1. **淨信峽灣西岸碼頭防誤觸登船＋封補 `x = 1100` 隱形細縫牆（`game_antigravity/world.js`、`terrain-patch.js`）**
   - 根因：(a) 淨信峽灣與半島銜接處 `x = 1100` 存在 2px 隱形阻擋細縫（`current-painting-coast-or-verge`），使小貓從海陸港屋前往左走時恰好在碼頭邊緣被擋住；(b) 手動步行 `tick()` 對 `walk -> boat` 未加嚴格方向與岸緣門檻，略微偏下（`dot >= 0.3`）即觸發自動變船。
   - 修法：於 `terrain-patch.js` 新增 `fjord-harbor-x1100-seam`（`x = 1080..1120, y = 2064..2144`）打通海陸港往西走廊；並於 `world.js` 要求手動步行經過碼頭時必須**筆直朝海面推進**（`dot(delta, normal) >= 0.92`）且**抵達水岸阻擋邊緣**才自動登船（點擊浮動「登船出海」膠囊、右下角按鈕與點海面自動尋路仍維持一鍵登船）。
2. **結局山路插畫小貓僧袍背面修正（`play/ending/assets/ending-path.webp`、`play/ending/ending.js`、`game_antigravity/story-overlay.js`）**
   - 原圖小貓為背影卻於背部誤繪正面交領（V 領）；重新精修並僅於小貓僧袍區域無縫融合為正確的圓弧後領、平整背部褶皺與整齊腰帶（其餘 95% 背景、山景、花草、貓頭、耳朵、尾巴與肉球像素完全保留原圖），於 `play/ending/ending.js` 加入 `?v=ending-robe-20261227-1` 快取更新。
3. **正念沙海「四念處綠洲」南緣黃花灌木防破圖（`game_antigravity/terrain-patch.js`、`walkable-mask-data.js`）**
   - 新增 `sandsea-oasis-south-bush`（`x = 3485..3765, y = 2728..2872`）阻擋多邊形並同步更新白名單遮罩（`whitelist-20261227-2`），防止小貓站入或蓋過綠洲南緣黃花灌木叢，同時維持上方大片黃沙廣場寬敞通行。
4. **禪定竹林下橋通往「止觀雙溪」窄道拓寬（`game_antigravity/terrain-patch.js`、`walkable-mask-data.js`）**
   - 原下側木橋與進「止觀雙溪」彎道（`x = 8000..8350`）在原始地形與遮罩僅剩 `16–20px` 寬導致步行易卡住；新增 `bamboo-calm-streams-sw-pass` 貼齊實際繪製橋面與黃土路面（避開上方粉紅花坡與下方大石蕨草），將全程通行寬度提升至 `40–58px`。
5. **《四正勤》S03 分格對焦遮黑層級修復（`game_antigravity/reader.js`）**
   - 根因：`reader.js` 將 `#image-stage` 升至 `z-index: 2`，使 DOM 順序較後的 `#art-scene-labels` 繪製在同為 `z-index: 2` 的 `#wide-panel-focus` 上方，造成具備不透明米白底牌的「方便實修」在未聚焦時未被遮暗。
   - 修法：新增 `html body.ag-inner-illustrated .page .scene #wide-panel-focus { z-index: 3 !important; }`，讓所有分格對焦黑罩正確覆蓋非作用格內的圖片與所有不透明疊字底牌（作用格維持透明清晰）。
6. **《安那般那與止觀》第 8 幕（及《四如意足》《四向四果與十結》）保留「上一頁／下一頁」深色底色（`anapana/book/book.js`、`iddhipada/book/book.js`、`four-fruits-ten-fetters/book/book.js` 及對應 `index.html`）**
   - 移除 `transparent-44` 對 `#ag-prev`／`#ag-next` 強制清空 `background`／`border` 的舊規則（改採 `opaque-44` 保留統一深色半透明底色與邊框），並在直式閱讀器已啟用底部單排控制列（`data-portrait-cohesive`）時跳過舊版直式位移。

## 驗證
- **全圖地形與尋路（Node.js）**：綠洲南緣灌木 5 項斷言全過；竹林木橋至止觀雙溪走廊最小寬度 `40px`（`40–58px`）；從峽灣碼頭 `(1051, 2095)` 純往西步行流暢通過至 `(592, 2095)` 且不誤觸變船；主要地標與跨海／半島尋路全數通過。
- **靜態與自動化檢查**：`check-route.mjs`、`check-game25d-display-landmarks.mjs`、`build-book-reading-meta.py --check`、`build-guide-book-assets.cjs --check`、`build-seo.py --check` 與全部修改 JS 檔 `node --check` 通過；`googlee0c995331ec518ae.html` SHA-256 維持 `05359eab14af74d4d9e757d4c4c179ee57c1c455986e09c0bebbdee637f86225` 不變。
- **Playwright（Linux Headless Chromium，0 console／page 錯誤）**：
  - 《四正勤》S03 第 1 格聚焦時 `#wide-panel-focus`（`z-index: 3`）正確遮暗第 2 格「方便實修」，切至第 2 格時明亮清晰。
  - 《安那般那與止觀》S08 於 iPad 橫式（`1180×820`）右側「下一頁」保有深色底色 `rgba(14, 20, 26, 0.62)` 與邊框；手機直式（`390×844`）底部單排按鈕不被覆寫位移。
- **未驗證限制**：本次瀏覽器驗證為 Linux Headless Chromium 模擬，非實體 iPhone／iPad Safari 實機觸控測試。

---

# 2026-12-27｜世界地圖第二批 12 項微調、iOS PWA 背景切回音樂自動恢復與《四正勤》S03 寬螢幕滿版修復

接續 `main`（PR #253，`731c1c6`），依作者實測回饋完成世界地圖 6 處地形／白名單／航道精修、5 組已核可地圖補繪貼片（含跨海木橋海色統一與 iPad 岸石接縫修復）、iOS PWA 背景切換恢復音樂，以及《四正勤》第 3 幕（`S03`）寬螢幕手機左右滿版修復（`game25D/` 原始模組與 `googlee0c995331ec518ae.html` 全數維持原樣）：

## 修改內容
1. **世界地圖地形／白名單遮罩／燈塔水域 6 項精修（`game_antigravity/terrain-patch.js`、`walkable-mask-data.js`）**
   - **淨信峽灣西岸石牆防破圖**：新增 `fjord-west-seawall-parapet` 禁行區並將 `fjord:far-peninsula-road` 與 `fjord-peninsula` 路徑點置中於拓寬後之黃土彎道北側，消除小貓貼著石牆邊緣破圖。
   - **峽灣燈塔縮小後開放北側海灣水域**：新增 `EXTRA_NAVIGABLE_WATER_POLYGONS`（`fjord-lighthouse-open-bay`）開放原高塔拆除後清出之藍海水域，並將 `fjord-lighthouse-reef-shoal` 收斂緊貼新燈塔屋頂（`y = 2340`）與外圍暗礁，船隻可順暢南下並在觸碰塔頂前平順止步。
   - **峽灣東南紫色草叢防覆蓋**：擴張 `fjord-port-south-pine` 阻擋範圍與白名單後處理，防止小貓踩上或遮蓋紫色草叢。
   - **正念沙海右下古鏡與石叢通道打通**：新增 `sandsea-lower-mirror-south-pass`（`x = 3030..3315, y = 2784..2852`）於 `EXTRA_WALKABLE_POLYGONS` 與白名單遮罩，打通左右往返黃沙通行縫隙。
   - **十善業道街東側橋頭木燈柱與粉紅花叢防覆蓋**：調整 `effort-bridge-east-railing`（涵蓋東側發光燈柱與粉紅花叢）並納入白名單後處理，杜絕蓋過燈柱與走入花叢。
   - 重建全圖白名單遮罩 `game_antigravity/walkable-mask-data.js`（`WALKABLE_MASK_VERSION = 'whitelist-20261227-1'`，`26.1 KB`、`9,795` RLE runs）。
2. **世界地圖 5 組已核可補繪與視覺精修（`game_antigravity/world.js`、`styles.css`、`webp-accel.js`、`assets/`）**
   - **禪定竹林上坡窄道向上拓寬**：掛載 `bamboo-upper-road-widened-patch.webp`（向上拓寬約 55px，保留下方屋頂不干涉）並新增 `bamboo-upper-road-widened` 可行走區。
   - **竹林船塢左側木橋去柱**：掛載 `bamboo-pier-noposts-patch.webp` 移除木橋立柱與後欄杆，並將 `occ-bamboo-dock-posts.webp` 裁切為 `70×174`（僅保留最左船屋兩根立柱，徹底消除幽靈前景遮擋）。
   - **智慧王都瀑布轉角去孤柱**：掛載 `wisdom-waterfall-nopost-patch.webp` 移除黃土彎道旁單獨石柱。
   - **集諦十二因緣輪庭重繪為標準 12 輻平嵌石盤**：掛載 `wisdom-twelve-court-12spokes-patch.webp`（精確 12 條石輻＋12 枚平嵌石徽、移除 11 支立碑），於 `world.js` `ghostOccluderSelectors` 隱藏退役 `wisdom:court-stela-*` 前景遮罩（`stelaVisible: 0`），並新增 `wisdom-twelve-court-flat-terrace` 開放圓庭平坦通行。
   - **精進跨海木橋海色統一＋iPad／iPhone 北岸石塊接縫修復**：
     - 將實際負責木橋與南北岸水域的 4 張加速圖塊（`game_antigravity/assets/webp/prepared/scenery-{effort-timber-short-span,effort-bridge-cap,coast-effort-south,peninsula-head-ethics}.*.webp`）與 `effort-bridge-seam-patch.webp` 外緣深海平滑去背柔化至透明（保留木樁水紋與近岸淺藍浪花），讓統一深鈷藍海磚（`uniform-ocean-tile.webp`）於橋左右與遠海完全一致，並於 `webp-accel.js` 加入 `PER_ASSET_VERSION` 精準更新快取（其餘 65 張未變動圖塊維持快取不重抓）。
     - 於 `game_antigravity/styles.css` 解除 `html[data-ag-canvas-world="1"]` 與直式條件對 `#wisdom-world .ag-effort-bridge-seam` 的 `display: none !important`，確保 iPad／iPhone 畫布模式下北岸石塊接縫修補正常顯示。
3. **iOS Standalone PWA 背景切換後背景音樂自動恢復（`play/audio/music.js`）**
   - 根因：iOS 主畫面 PWA 切換 App 時會觸發 `pagehide`（設 `leaving = true`），返回前景時經常僅觸發 `visibilitychange`／`focus` 而未再觸發 `pageshow`，導致後續播放與點擊全遭 `if (leaving) return;` 擋掉；另 WebKit 亦可能回報 `AudioContext.state === 'running'` 但 `currentTime` 凍結。
   - 修法：於 `recoverForeground()`、`visibilitychange`、`focus`、`gesture`、`startFromGesture()`、`setEnabled()` 在 `!document.hidden` 時清除殘留 `leaving = false`；於進背景／`pagehide`／`pageshow(persisted)` 標記 `needsCtxRecreate = true` 使回前景時重建乾淨 `AudioContext`；新增 500ms `waWatchdogTimer` 偵測凍結音訊時鐘並自動切換 `<audio>` 備援；全專案 9 處匯入統一升級為 `music.js?v=pwa-audio-resume-20261227-1`（未來封裝為 iOS WKWebView App 同樣受惠）。
4. **《四正勤》第 3 幕（`S03`）寬螢幕手機左右滿版修復（專頁＋遊戲同步）**
   - 根因：`S03-upper-left-pose-v2.webp` 本身已是 `2048×847`（`2.418:1`），與前後幕一致，但 `right-effort/book/book-data.js`（8 處）與 `right-effort/book/i18n.js`（4 語共 26 處）仍殘留舊尺寸 `dimensions: [1672, 941]`（`1.777:1`），導致寬螢幕手機畫幅被鎖在 `16:9` 並露出左右黑邊。
   - 修法：全數改為 `[2048, 847]`，更新 `right-effort/book/index.html`（`?v=right-effort-s03-20261226-2`）並重建 `guide-book-assets.json`。

## 驗證
- **全圖地形、遮罩與尋路驗證（Node.js）**：
  - 12 項陸地禁行／通行斷言（峽灣西岸石牆、紫草叢、沙海下排古鏡通道左右往返 `L->R`／`R->L`、十善業道街東側燈柱與花叢、竹林拓寬上路、十二因緣平嵌圓庭）與 8 項燈塔海灣水域斷言（船隻可南下新開海灣並於 `y = 2305` 平順止步於新塔頂 `y = 2334` 前）全數通過。
  - 全圖地標尋路：主大陸／半島／北境去程 `34/34` 非起點地標（起點 `truth_wheel_ruin` 距離為 0）通行、北境全數 `11/11` 回程通行、峽灣西北彎道 `400 -> 750` 通行（`26` 節點）。
- **靜態與自動化檢查全數通過**：`node play/route/check-route.mjs`（16,384 子集＋14 冊連貫完成）、`node scripts/check-game25d-display-landmarks.mjs`（9/9 PASS）、`python3 -B scripts/build-book-reading-meta.py --check`、`node scripts/build-guide-book-assets.cjs --check`、`python3 -B scripts/build-seo.py --check`、全修改 JS 檔 `node --check` 通過，`googlee0c995331ec518ae.html` SHA-256 維持 `05359eab14af74d4d9e757d4c4c179ee57c1c455986e09c0bebbdee637f86225` 不變。
- **Playwright（Linux Headless Chromium）實機截圖與互動檢查（0 console / page 錯誤）**：
  - 《四正勤》`S03` 於寬螢幕手機（`932×430` 繁中／英文，`wideRect` `932×385` `2.419:1` 左右零黑邊）、iPad 橫式（`1180×820`）、桌機（`1280×720`）與手機直式（`390×844`）皆比例正確、11 處疊字精準置中。
  - 世界地圖桌機與模擬 iPad 畫布模式（`canvasWorld: "1"`）：5 組補繪貼片與 3 張木橋海色圖塊全數以 `?v=map-batch2-20261227-1` 載入、`seamDisplay: "block"`、`stelaVisible: 0`、`dockOccWidth: "70px"`；1:1 截圖確認木橋左右海色與遠海完全一致、北岸石塊無接縫、竹林上路與無柱碼頭自然銜接、十二因緣輪庭 12 輻平嵌完整、瀑布轉角孤柱已清除。
  - 模擬 iOS PWA 音訊生命週期：`pagehide` 後僅觸發 `visibilitychange` + `focus`（無 `pageshow`）即恢復播放（`playing: true`），點擊後自動切回無縫 WebAudio。
- **未驗證限制**：本次瀏覽器驗證為 Linux Headless Chromium 模擬，非實體 iPhone／iPad Safari 獨立 PWA 實機背景切換與觸控測試，待作者上線後以實體裝置複測。

---

# 2026-12-26｜世界地圖第一／二階段補圖與全圖可行走白名單遮罩、三冊繪本換圖、電子書架淺色化與《四念處》四段標題頁

接續 `main`（PR #252，`1288188`），完成世界地圖接縫／路障／白名單遮罩重構、《十二因緣》《四念處》《四正勤》插畫更新與氣泡精修、純粹讀經電子書架改淺色調，以及《四念處》「觀身／觀受／觀心／觀法」四段標題頁（`googlee0c995331ec518ae.html` 維持原樣不動）：

## 修改內容
1. **世界地圖第一階段：全圖 7 處接縫與視覺瓶頸補繪（已獲作者逐項確認）**
   - 更新並新增 `game_antigravity/assets/{sandsea-seam,bamboo-lower-wood-bridge,fjord-west-round-corner,fjord-lighthouse-west-notree,effort-teahouse-compact-roof,wisdom-east-coast-seam,wisdom-aggregates-curve}-patch.webp` 與 `game_antigravity/world.js` 對應貼片座標，修復四念沙海色差接縫（含上方岩地）、竹林木橋銜接破圖、峽灣西岸圓角拓寬 2 倍並修補圍牆、峽灣燈塔縮小且四面暗礁圍繞不突入航道、精進平原茶屋屋簷收斂、智慧王都東岸接縫與五陰彎道。
2. **世界地圖第二階段：全圖可行走白名單遮罩＋八正道驛站階梯止步＋燈塔暗礁禁航區**
   - 依最終補圖後之全圖生成 RLE 壓縮位元遮罩 `game_antigravity/walkable-mask-data.js`（`2980×1275`、僅 `26.5 KB`、O(1) 同步查詢），掛接至 `game_antigravity/terrain-patch.js`（`sample`、`solveMotion`、`nearestWalkable`、`routes`、`recover`），所有陸地步行與尋路一律受黃土道路／合法石木棧道白名單約束，根治小貓走入屋頂、樹冠、草叢或圍牆破圖。
   - **八正道驛站（`path_station`）**：將互動點與尋路終點設於正面石階前 `(10845, 3060)`，封鎖走廊與柱子（保留舊存檔由走廊自動恢復至合法道路）。
   - **峽灣燈塔與暗礁水域阻擋**：於 `BLOCKED_WATER_POLYGONS` 封鎖燈塔塔體與四面暗礁區，開放 2 倍拓寬之 `fjord-west-curve-widened` 道路並調整港內西側航道。
3. **《十二因緣》三張重繪插畫更新（專頁＋遊戲同步）**
   - 更新 `scene-01`（生老病死）、`scene-15`（鎖鍊斷開取代紅 X）、`scene-16`（無明觸／明觸）至 `twelve-links/book/images/wide/` 與 `twelve-links/assets/`，同步更新 `twelve-links/book/{book-data.js,i18n.js,index.html}` 與 `twelve-links/index.html` 快取版號。
4. **純粹讀經電子書架（`sutra-reader/`）淺亞麻青灰底色**
   - 將 `.sutra-shelf` 預設暖色主題由深綠改為貼近參考圖之溫潤淺亞麻灰綠漸層（`#c8c4ac -> #bbb79f`）搭配深橄欖炭字色，維持 `[data-theme="white"]` 清爽白底與 `[data-theme="night"]` 深色夜間模式對比清晰；同步更新 `RELEASE` 為 `sutra-reader-20261226-1`（`index.html`、`reader.js`、`offline.js`、`sw.js`）。
5. **《四念處與四顛倒》S03 新圖與四段標題頁（「觀身」「觀受」「觀心」「觀法」）**
   - 替換 `mindfulness/book/images/wide/S03-wide-remote-{v2,case-v3}.webp` 為新版車站倒轉遙控器插畫（`2048×847` WebP，`606 KB`）。
   - 於前言（`S01–S05`）之後四個段落起點前（`S06`、`S12`、`S17`、`S19` 前）插入四張獨立標題頁 `D01`（觀身）、`D02`（觀受）、`D03`（觀心）、`D04`（觀法），保留原有 `S01–S25` 場景 ID 與所有 `?scene=` 外部連結相容；同步更新四語 `mindfulness/book/{book-data.js,i18n.js,book.js,book.css,index.html}`、`game_antigravity/reader.js`（`.section-divider-scene` 置中卡片與純文字頁分類）、`play/collection/catalog.js`（`mindfulness.totalSteps: 111 -> 115`）與重建 `game_antigravity/book-reading-meta.js`。
6. **《四正勤》第 3 幕（`S03`）新圖、氣泡多餘尖突修正與四語疊字對位**
   - 以作者選定版本精修移除右上格對話框底部多餘尖突，保留指向小貓之單一尖突，輸出 `2048×847` WebP（`366 KB`）至 `right-effort/book/images/wide/S03-upper-left-pose-v2.webp`。
   - 同步更新 `right-effort/book/{book-data.js,panel-focus-data.js,i18n.js,book.css,index.html}` 全 11 處四語疊字座標與四格對焦多邊形，並為書頁中縫「方便實修／Practice Methods／方便の実践」加上柔和羊皮紙底牌，避免與中縫摺線及日文振假名重疊。
7. **快取版號與單例模組同步**
   - 統一更新全專案 `catalog.js`、`store.js`、`eligibility.js`、`selectors.js`、`book-reading-meta.js`、`reader-host.js` 與 `game_antigravity` 入口版本號為 `?v=map-whitelist-20261226-2`（並重建 `guide-book-assets.json`），杜絕雙重 ES Module 實例與舊頁數快取。

## 驗證
- **全圖尋路與遮罩驗證（Node.js）**：主大陸／半島／北境全地標去程 `35/35` 通行、北境跨海回程 `7/7` 通行、`15/15` 禁止踏入／禁航測項（沙海灌木、茶屋／茅屋屋簷、竹林樹冠、峽灣圍牆、八正道驛站走廊與柱子、燈塔塔體與四面暗礁）全數阻擋，舊存檔自驛站走廊自動復位通過。
- **靜態與自動化檢查全數通過**：`node play/route/check-route.mjs`（16,384 子集＋14 冊連貫完成）、`node scripts/check-game25d-display-landmarks.mjs`（9/9 PASS）、`python3 -B scripts/build-book-reading-meta.py --check`、`node scripts/build-guide-book-assets.cjs --check`、`python3 -B scripts/build-seo.py --check`，`googlee0c995331ec518ae.html` SHA-256 維持 `05359eab14af74d4d9e757d4c4c179ee57c1c455986e09c0bebbdee637f86225` 不變。
- **Playwright（Linux Headless Chromium）實機截圖與互動檢查（0 console / page / HTTP 錯誤）**：
  - 《四正勤》S03 繁／簡／英／日四語（桌機橫式＋分格對焦＋手機直式）皆單一尖突、零溢框或重疊。
  - 《四念處》S03 新圖與四段標題頁（`D01–D04`）於專頁與遊戲內閱讀器（桌機橫式＋手機直式＋英／日語）皆置中清晰，目錄正確顯示 `— 觀身 —` 等 4 段，翻至 `S25`（第 114/115 步）正確觸發「完成這本 ✓」。
  - 《十二因緣》第 1、15、16 幕新圖與疊字渲染正常；`sutra-reader/` 暖色淺書架、白底與夜間模式三主題皆清晰可讀；世界地圖於桌機（`1280×800`）、手機直式（`390×844`）與 iPad 橫式（`1180×820`）正常展開且零錯誤。
- **未驗證限制**：本次瀏覽器驗證為 Linux Headless Chromium 模擬，非實體 iPhone／iPad Safari 觸控實測。

---

# 2026-12-26｜《四聖諦》第 2–8 幕高清重繪、《五陰／六處》移除「片頭・我是誰？」、《六處》蒙太奇平板滿版與全裝置直式控制列統一

接續 `main`（PR #251，`394f268`），依作者最新四項回饋完成專頁繪本與遊戲內閱讀器同步更新（`four-truths` 第 1 幕 `footprints.jpg` 原圖與 `googlee0c995331ec518ae.html` 全數維持原樣）：

## 修改內容
1. **《四聖諦》第 2–8 幕升級真高清寬版插畫（專頁＋遊戲同步）**
   - 將作者分批提供之 7 張無縮圖原始母檔（`2612 × 1080`，`2.42:1`）以 progressive JPEG（`quality=86`、4:2:0、單張約 `868 KB–1.13 MB`）覆寫更新至 `four-truths/book/images/wide/{rain,burden,chase,chains,insight,peace,path}.jpg`；第 1 幕 `footprints.jpg` 依指示維持原版不動。
   - 於 `four-truths/book/book.js` 加上 `WIDE_ART_VERSION = 'hd-20261226-1'`（第 2–8 幕寬版圖與預熱路徑同步附帶 `?v=hd-20261226-1`，保留 `footprints.jpg` 原路徑），並於 `four-truths/book/index.html` 更新 `book.js?v=hd-20261226-1`。
2. **全 14 冊盤點並移除純文字「片頭・我是誰？」前言（專頁＋遊戲同步）**
   - 完整盤點 14 本繪本，確認僅《五陰》（`five-aggregates`）與《六處》（`six-senses`）第 0 幕為純文字「片頭・我是誰？」前言頁（其餘 12 冊皆直接以插畫正篇開場，保留不動）。
   - **《五陰》**：移除 `five-aggregates/book/index.html` 與 `five-aggregates/book/i18n.js`（繁中／簡中／英／日四語）之第 0 幕（改為 15 幕／53 頁，直接從「樹下說法・五受陰」開場）；同步將 `five-aggregates/book/panel-focus-data.js` 三格導覽鍵由 `"3"` 移至 `"2"`，並將 `relatedSourceActions` 之 `SN 22.56` 檢查由 `entry.sceneIndex === 1` 改為 `0`。
   - **《六處》**：移除 `six-senses/book/index.html`（含 `scenes` 陣列、靜態標題與 `<noscript>` 離線備援）與 `six-senses/book/i18n.js`（四語）之第 0 幕（改為 15 幕／114 頁，直接從「六根、六境與六識」開場）；同步更新 `six-senses/book/book.js` 頁數斷言（`115 -> 114`）與日文後記索引（`15 -> 14`），以及 `six-senses/book/panel-focus-data.js` 鍵值（`"3".."8" -> "2".."7"`）。
   - **遊戲共用中繼資料與快取一致性**：更新 `play/collection/catalog.js`（`five-aggregates: 53`、`six-senses: 114`）、`game_antigravity/reader.js`（`GAME_SKIP_SCENE_VALUES` 片尾索引 `15 -> 14`，iframe 載入網址附帶 `?v=hd-portrait-20261226-1`）、重建 `game_antigravity/book-reading-meta.js` 與 `guide-book-assets.json`（並於 `scripts/build-guide-book-assets.cjs` 補齊 WebP 尺寸解析與《四聖諦》`.webp -> .jpg` 對應）；統一更新全專案現行 `catalog.js`、`store.js`、`eligibility.js`、`selectors.js`、`book-reading-meta.js`、`reader-host.js` 與 `game_antigravity` 入口版本號為 `?v=hd-portrait-20261226-1`，確保舊快取立即失效且維持單一 ES Module 實例。
3. **《六處》蒙太奇兩幕（`happy`、`collage`）平板橫式上下滿版**
   - 根因：`six-senses` 其餘 11 幕皆為 `3:2`（`1.5`）中心構圖，在平板橫式（約 `1.44`）幾乎上下滿版（`96%`），唯獨第 8／9 幕蒙太奇（`happy`、`collage`）原為 `16:9`（`1.778`）中心構圖，僅佔 `81%` 高度並露出上下黑條。
   - 解法：以原始 `happy-wide.jpg`／`collage-wide.jpg` 為中心，保留原始角色、表情與對話框像素不變、無縫延伸上下與左右手繪水彩背景與分格白線，重組為與其餘 11 幕一致的 `3:2` 中心＋`2.42:1` 寬版（`2612 × 1080`），同步更新 `six-senses/book/index.html` 與 `six-senses/book/i18n.js` 的 `ratio: 1.5`、精準垂直線性座標映射（並置中微調 `happy-cartoon` 與 `collage-disappear` 氣泡字）及 `?v=tablet-fill-20261226-1`。
   - 另於 `game_antigravity/reader.js` 為橫式高度不足滿版之場景（如 `16:9` 繪本於 `4:3`／`1.44` 平板）開啟 `body.ag-landscape-letterbox` 柔和色調光暈底（`#ag-ambient-bg`），消除生硬純黑邊。
4. **全裝置直式閱讀器統一為手機直式底部單排控制列**
   - 根因：`game_antigravity/reader.css`（`@media (max-width: 719px) and (orientation: portrait)`）與 `game_antigravity/reader.js`（`vw < 720`、`vw <= 900`）將直式單排控制列與固定光學置中限制在寬度門檻內，導致 iPad（`768–834px`）與 iPad Pro 13"（`1024px`）直式退回左右側箭頭疊圖。
   - 解法：將 `reader.css` 與 `reader.js` 全部直式控制列與 `portraitCohesive` 規則改為純方向條件（`@media (orientation: portrait)`／`vh > vw`），並為寬螢幕直式平板加上 `max-width: 680px; margin-inline: auto;` 與 `48px` 觸控高度，讓手機、iPad、iPad Pro 與任何大尺寸直式平板皆一致採用無遮圖底部單排 `[ ▶ ] [ ‹ 上一頁 ] [ 下一頁 › ] [ 純賞圖 ]`＋置中進度膠囊。

## 驗證
- **靜態與自動化檢查全數通過**：
  - `node scripts/build-guide-book-assets.cjs --check`、`python3 scripts/build-book-reading-meta.py --check`、`python3 -B scripts/build-seo.py --check`、`node play/route/check-route.mjs`（16,384 子集＋14 本依序完成）、`node scripts/check-game25d-display-landmarks.mjs`、`node --check` 全部修改檔案，以及 `collection/{catalog,store}`／`route/{eligibility,selectors}`／`book-reading-meta`／`reader-host` 版本號全專案單一化檢核。
  - `googlee0c995331ec518ae.html` SHA-256 維持 `05359eab14af74d4d9e757d4c4c179ee57c1c455986e09c0bebbdee637f86225` 不變。
- **Playwright（Headless Chromium ＋ WebKitGTK）實機截圖與互動檢查（0 console / page / HTTP 錯誤）**：
  - 《四聖諦》專頁與遊戲內閱讀器（繁中／英文）：第 1 幕維持原版 `footprints.jpg`，第 2–8 幕全數載入 `2612 × 1080` `?v=hd-20261226-1`，石頭／鎖鏈／八正道蓮花標籤對位清晰。
  - 《五陰》（15 幕／53 頁）與《六處》（15 幕／114 頁）四語專頁皆直接從第 1 幕插畫開場、零「我是誰？」殘留；遊戲內主線翻至有效末頁（`51`／`112`）皆顯示金色「完成這本 ✓」並成功寫入 `completed`。
  - 《六處》蒙太奇 `happy`／`collage` 於 iPad 橫式（`1180×820`，Chromium ＋ WebKitGTK）上下填充達 `95.9%`（與 `mind` 一致）、繁／英氣泡文字置中且無 `limited` 裁切。
  - 直式統一控制列於 iPhone（`393×852`）、iPad Air（`820×1180`，Chromium ＋ WebKitGTK）與 iPad Pro 13"（`1024×1366`）皆以 `flex` 單排對齊底部、插畫區零側邊箭頭遮擋，iPad 直式《心經》卷軸亦置中無裁切。
- **未驗證限制**：本次視覺驗證係於 Linux Headless Chromium 與 WebKitGTK 執行，非實體 iPad／iPhone Safari 實機手勢測試。

---

# 2026-12-25｜平板字幕兩行排版、iPad 書架覆蓋層加固、桌機書架縮圖與跨海尋路修復

接續 `main`（PR #250，`29c1bea`），回應作者平板橫式《四聖諦》第 5 幕上方字幕三行折行回饋，以及 Muse 2026-12-25 晚間平板／桌機實測交接清單（官網 14 本獨立繪本、`docs/` 原始封面與 `googlee0c995331ec518ae.html` 全數維持原樣，且不重開已決議事項）：

## 根因
1. **平板橫式上方字幕折成 3 行**：PR #250 將橫式膠囊改為 `left: 50%; right: auto; transform: translateX(-50%); width: fit-content;`。依 CSS 尺寸規格，此組合會將 `fit-content` 的可用寬度硬截為 `100vw - 50vw = 50vw`（1024px 平板上僅剩 `512px`，忽略 `max-width: 722px`），導致 28 字台詞被壓成 3 行。
2. **iPad 橫式地圖內書架覆蓋層（`#ag-overview-dialog`）黑塊／白弧缺口／右上深色字壓黑底**：
   - 開啟 Top-Layer `<dialog>` 時，後方 `#wisdom-stage`（單一 2D 畫布＋60fps WebGL 小貓畫布 `traveller.render(ts)`）仍持續可見並每幀重繪，與 Top-Layer 合成競爭 CoreAnimation 圖層預算。
   - `.ag-scroll-canvas` 採多層 `radial-gradient`＋`inset box-shadow`＋巢狀 `border-radius`＋`overflow: hidden`＋`-webkit-overflow-scrolling: touch`，在 iPadOS Safari 易觸發裁切遮罩異常（黑色楔形／白弧缺口）。
   - `.ag-map-tab` 的 `transition: background 0.14s ease` 在 WebKit Top-Layer 切換分頁時會使底色重繪停滯，造成新選中分頁文字已變深褐（`#241604`）但底色仍留在深色（`#1a2834`），於 WebKitGTK 1:1 重現「右上深色字壓黑底」。
3. **桌機 `shelf.html` 封面載入 5–10 秒黑卡與重進閃黑**：14 張小型書架卡直接下載 `docs/` 原尺寸高解析封面合計 **13.13 MB**（含 2.85 MB 與 3.17 MB PNG），載入前底色又接近全黑（`rgba(255,245,220,0.06)`）。
4. **跨海尋路往第 12 站「信根・信力（`faith-root-power`）」回報「找不到路徑」**：
   - `game_antigravity/terrain-patch.js`：`effort-bridge-east-railing`（原 `x: 5905`）切入精進木橋合法橋面（`px=(5916,3286)`）；八正道半島西路在 `x=2500` 有 `10px` 不可走縫隙，東側 `wisdom-head-wood`（`[10813,4525]`）與 `peninsula:wisdom-approach`（`[10810,4496]`）間距 `1.7` 單位大於 `junctionDistance=1.0`，導致半島中段 6 處地標與主大陸／北境之海斷連。
   - `game_antigravity/world.js`：`isGateOpen` 僅傳入 `progress.canEnter(accessIdFor(id))` 漏掉 `progress.isGateOpen(id)`，使地理閘門 `'mindfulness-to-concentration'` 恆鎖。
   - `world.js` `planPathWithRecovery()` 於峽灣水域（9 處港內水點）將 `dock.safeWater` 與 `r=1.2` 螺旋點合併排序並 `.slice(0,4)`，導致 4 次重試全耗在 `r=1.2` 而未嘗試 `dock.safeWater`，且陸地↔北境缺多段碼頭銜接備援。

## 修改與生效範圍（Gate 條件）
1. **橫式膠囊改為完整中央跨度**（`game_antigravity/reader.css`）：
   - 將 `.ag-caption-band` 與 `.ag-scripture-band` 改為 `left: var(--ag-cap-pad-l); right: var(--ag-cap-pad-r); transform: none; margin-inline: auto; width: fit-content; max-width: min(860px, calc(100vw - padL - padR))`，徹底解除 `50vw` 上限。
   - **Gate 條件**：`@media (min-width: 720px) and (min-height: 521px) and (orientation: landscape)` 且 `body[data-illustrated="true"]:not([data-portrait-cohesive="true"])`（涵蓋橫式平板與桌機插畫頁；直式手機與矮橫式手機維持既有規則）。
2. **地圖內書架覆蓋層加固與 WebKit 分頁重繪修復**（`game_antigravity/world.js`、`game_antigravity/app.js`、`game_antigravity/index.html`、`game_antigravity/styles.css`）：
   - **全平台生效**：開啟任何 `<dialog open>` 時 `world.js` `tick()` 暫停世界與 WebGL 渲染；同步 `body.ag-dialog-open`；`#ag-overview-dialog` 加上 `tabindex="-1"` 與 `.ag-overview:focus { outline: none }` 避免開啟時將焦點框鎖在分頁鈕；移除 `.ag-map-tab` 的 `transition: background`。
   - **iOS/iPadOS WebKit 專屬（`html[data-ag-ios-webkit="1"]`）**：開啟 `<dialog open>` 時隱藏後方 `#wisdom-stage` 與 `#ag-hud`、實色 `#070d12` `::backdrop`；`.ag-scroll-canvas` 改為平塗實色 `#f3e6cc`、`overflow: visible`、移除多層漸層與重型陰影；`.ag-scroll-map` 設 `border-radius: 0; -webkit-overflow-scrolling: auto;`；山海古圖外層補上 `#f3e6cc` 實色保底並停用 `isolation`；`.ag-map-tab` 顯式設定不透明底色與文字 `!important`。
   - **未覆蓋條件**：桌機非觸控瀏覽器維持原本羊皮紙漸層與立體陰影。
3. **桌機／全平台書架 480px WebP 縮圖與暖色占位**（新增 `game_antigravity/assets/covers/*.webp` 共 14 張，修改 `game_antigravity/shelf.js`、`game_antigravity/shelf.html`）：
   - 14 張封面壓縮為 480px 寬 WebP（合計 **577 KB**，原 13.13 MB 縮小 **23.9 倍**，單張 20–65 KB），保留 `data-fallback-src` 自動回退至 `catalog.js` 原圖；不改動 `docs/` 原檔與官網繪本。
   - `.ag-book-cover` 改為暖金玉底色微光占位（`.is-loading` → `.is-loaded`），搭配 `loading="eager" fetchpriority="high"` 與同步 `img.complete` 判定，重進零閃黑。
   - **Gate 條件**：全平台生效。
4. **跨海尋路與半島連通修復**（`game_antigravity/terrain-patch.js`、`game_antigravity/world.js`）：
   - 微調 `effort-bridge-east-railing`（`x >= 5960`）避開橋面；於 `EXTRA_WALKABLE_POLYGONS` 封補 `peninsula-west-road-seam`（`x=2460..2545, y=4445..4575`）；新增半島銜接路與峽灣港內導引航道（全部經過既有實體步行／船體碰撞檢測，不改動公開碼頭連結與碰撞保護區）；修正 `world.js` `isGateOpen`；重構 `planPathWithRecovery()` 優先嘗試 `dock.safeWater`（搭配 `verifiedWaterLead`）並加入陸地↔北境多段碼頭銜接 `planCrossSeaViaDock()`。
   - **Gate 條件**：全平台生效。
5. **已破關站點右下角雙鈕堆疊（防新手卡關）**（`game_antigravity/index.html`、`game_antigravity/world.js`、`game_antigravity/styles.css`）：
   - 將 `#ag-dock-action`（登船／靠岸）、新增 `#ag-secondary-cta`（精簡深色次要膠囊）與 `#ag-primary-cta`（金色主按鈕）收納至右下角單一垂直堆疊 `.ag-cta-stack`，永不互疊且手機直式維持 `max-width: min(260px, calc(100vw - 144px))` 避開左下搖桿。
   - 站在已破關站點（或心靈城池入口）且尚有下一站（或 14 本剛讀完尚未看結局）時，上方顯示精簡深色次要鈕「`📖 複習《…》`」（或「`🏰 走進心靈城池`」）、下方主按鈕以金色顯示「`🧭 前往下一站`」（或「`✦ 觀看結局`」）；站在未讀完站點或全破且看完結局後，維持單顆按鈕。副鈕共用 `700ms` 對話關閉防誤觸保護並納入地標避讓 `uiBoxes`。
   - **Gate 條件**：全平台生效（支援四語）。
6. **快取版號統一**：更新 `index.html`、`shelf.html`、`app.js`、`styles.css`、`world.js` 為 `ipad-polish-20261225-2`，其餘 `reader.html`、`city.html`、`shelf.js`、`city.js`、`reader.js`、`reader-host.js` 為 `ipad-polish-20261225-1`；維持 `store.js?v=singleton-store-20261220-2`、`eligibility.js?v=singleton-store-20261220-2`、`i18n.js?v=portrait-polish-20261224-1` 單一實例。

## 設計現況說明（維持既有決議／操作說明）
- **桌機出航操作確認**：`調心小舟` 與 `法輪碼頭` 屬於「心靈城池（`city.html`）」建築模組，點擊僅觸發說明對話屬正常設計；大地圖出航位置在「四不壞淨港（淨信峽灣）」，靠近碼頭可點 `#ag-dock-action`（`⚓ 登船出海`），或直接在書架地圖／山海古圖點選任一北境五島／雪峰後點「沿路前往此站」自動步行至碼頭登船跨海。
- **閱讀器百分比與幕數差異（例：`第 4 / 15 幕` 顯示 `13%`）**：屬既有設計（右上角顯示目前幕數，左下角百分比與底緣進度條以精確台詞步數計算；《五陰》前 3 幕步數較少，第 4 幕起點為第 7 / 53 步 ≈ `13%`）。
- **WASD／方向鍵速度**：陸地基礎移動速度為 `8.4` 世界單位／秒（約 `201.6` atlas px/秒；乘船／馬車為 `16.8` 世界單位／秒），自動化短按（單次按鍵或極短持續時間）位移小屬正常，真人持續長按為平順步行速度。
- **未重開已決議項**：《五陰》第 14 幕總結無標題、設定內「重看旅程結局」入口、結尾首看不放略過鈕皆維持不動。

## 驗證
- **靜態與自動化檢查全數通過**：
  - `node --check` 全部修改 JS、`python3 -B scripts/build-seo.py --check`、`node play/route/check-route.mjs`（16,384 子集＋14 本連續完成）、`node scripts/check-game25d-display-landmarks.mjs`（9/9 PASS）、`node scripts/check-harbor-approach.mjs`（7/7 PASS、`landPlanExactlyUnchanged: true`、全部保護障礙物與公開碼頭連結零變更）。
  - `googlee0c995331ec518ae.html` SHA-256 保持 `05359eab14af74d4d9e757d4c4c179ee57c1c455986e09c0bebbdee637f86225` 不變。
  - Node 全圖跨海與馬達步進實測：全 **34 / 34** 顯示地標（含全部 6 處八正道半島地標、主大陸、北境五島與雪峰）往返 `faith-root-power` 全數直接規劃成功（0 失敗）；峽灣港內 **16 / 16** 可航水點往信島與返王都皆 0 失敗；`confidence_lagoon <-> faith-root-power` 與 `path_plaza_right_effort <-> faith-root-power` 四條完整馬達步進模擬皆以 `err = 0.0000` 精準抵達。
- **Playwright（WebKitGTK ＋ Headless Chromium）實測＋逐張人工檢視截圖（0 console / page / HTTP error）**：
  - **iPad 橫式（WebKitGTK，`1024×768 @ 2x` 與 `1070×706 @ 2x`，模擬 iPadOS 觸控 UA＋standalone）**：
    - 《四聖諦》第 5 幕上方字幕收斂為 **2 行**（`bandWidth: 582px`、`lines: 2`，左右不碰按鈕）；《五陰》第 4 幕上下膠囊置中不遮貓耳貓腳、單組 `色` 無雙字。
    - 地圖內書架覆蓋層：`body.ag-dialog-open` 隱藏 `#wisdom-stage`、`overflowPx: 0`、無黑塊與焦點藍框；來回切換「書架地圖 ↔ 山海古圖」修復後兩側分頁底色與字色對比完全清晰（`rgb(234,182,76)` 配 `#241604` vs `rgb(26,40,52)` 配 `#f7f0df`）。
    - 地圖內開書架點「信根・信力」→「沿路前往此站」：`autoWalk.active: true`、目標 `信島・信根信力`、無「找不到路徑」提示且小貓順利起步。
    - 右下角雙鈕四狀態實測：1/14 站於法輪遺跡同時顯示上方「`📖 複習《四聖諦》`」＋下方金色「`🧭 前往下一站／苦諦五陰湖`」，點主鈕即起步並隱藏副鈕；0/14 僅顯示單顆「`✦ 開始《四聖諦》`」；14/14 未看結局時顯示「`📖 複習《四聖諦》`」＋金色「`✦ 觀看結局`」；14/14 看完結局後僅顯示單顆「`📖 複習《四聖諦》`」。
  - **桌機橫式（Chromium，`1920×959 @ 1x`）**：
    - `shelf.html` 首次載入 14 張 WebP 縮圖共 `577 KB`、`815ms` 全數 `.is-loaded`、重進 `676ms` 無黑卡；《四聖諦》第 5 幕 2 行（`bandWidth: 641px`）；WASD `KeyD` 長按驗證正常移動。
  - **iPhone 直式（`393×793 @ 2x`，Chromium ＋ WebKitGTK 雙引擎，對應 Muse 驗證缺口 #3）**：
    - 第 6 本《四不壞淨與六念》第 1 幕 4 組標籤（`隨法行`、`隨信行`、`須陀洹`、`涅槃`）單組完整可見無雙字。
    - 《五陰》第 2–4 幕插畫位置固定零跳動（`top: -28, bottom: 821, h: 849`）、第 4 幕單組 `色`、第 14 幕星空總結無 `14 幕・` 前綴、底列單排與末頁金色完成鈕正常、設定彈窗點 `×` 順利關閉。
    - 1/14 站於法輪遺跡（繁中＋英文含左下搖桿開啟）雙鈕垂直堆疊清楚、與左下搖桿零重疊。
- **未驗證限制**：WebKitGTK 與 Headless Chromium 測試**不等同實體 iPad / iPhone Safari 測試**；實體 iPadOS Safari 書架覆蓋層、跨海完整航程與 iPhone Safari 直式第 6 本標籤，以及桌機真人長按 WASD 手感，皆須待 PR 合併上線後進行實機複測。

---

# 2026-12-24｜iPad 橫式複測收尾（緊湊字幕膠囊、設定彈窗捲動不殘影、書架不透明版面與分頁對比度）

接續 `main`（PR #249，`a0abed6`），回應 Muse 實體 iPad 橫式複測回報（已確認序章／電車／結局黑屏與地圖白塊／接縫皆已修復），處理剩餘字幕黑條遮邊、設定捲動殘影與書架彈窗異常（官網 14 本獨立繪本與 `googlee0c995331ec518ae.html` 全數維持原樣）：

## 修改
1. **橫式閱讀器改用緊湊置中半透明字幕／經文膠囊**（`game_antigravity/reader.css`、`game_antigravity/reader.js`）：
   - 針對橫式平板／桌機插畫頁（`@media (min-width: 720px) and (min-height: 521px) and (orientation: landscape)` 且非 `data-portrait-cohesive="true"`），將原本橫跨全寬的頂部／底部暗幕（如底部含 34px 上內距與兩行堆疊高達 `99px`）改為依實際字數自然收縮的置中半透明圓角膠囊；短經文與「點擊展開完整經文與出處 ▲」同列顯示（`37px` 高、`301px` 寬），長經文自然換行至 2–3 行不裁切。
   - 在 `1070×710` iPad 橫式《五陰》第 4 幕下，上下膠囊完整落於 16:9 插畫上下留白區內（`cap: y=10..54`、`scr: y=665..702`），小貓雙耳、雙腳與地球下緣 100% 無黑條遮擋。
   - `syncOuterBandClearance()` 補齊對稱留白 `--ag-cap-sym-pad`／`--ag-scripture-sym-pad` 確保膠囊永不碰觸四角按鈕；`collectOuterObstacles()` 改依膠囊實際外框計算標籤閃避範圍。
2. **根治設定彈窗 iPad Safari 捲動殘影**（`game_antigravity/index.html`、`game_antigravity/app.js`、`game_antigravity/styles.css`）：
   - 將 `#ag-settings-dialog`（`.ag-settings--scrollable`）改為 100% 不透明底色 `#121d24` 與非捲動 flex 容器，頂部 `.ag-settings__header` 改為固定非 `sticky` 列，捲動內容統一包入獨立不透明的 `#ag-settings-body`（含背景音樂設定區 `settingsMusicHost`）並於開啟時重置 `scrollTop = 0`，避免 iPadOS Safari 在 Top-Layer `<dialog>` 搭配 `position: sticky` 與半透明底色捲動產生文字殘影。
3. **書架彈窗與獨立書架頁加固**（`game_antigravity/styles.css`、`game_antigravity/shelf.js`）：
   - `.ag-overview`、`.ag-overview__shell`、`.ag-scroll-map` 改為全不透明 `#101920` 單層捲動 flex 佈局（`.ag-overview__header` 與 `.ag-overview__selection` 鎖定 `flex: none`、`#15222b` 不透明底色），移除巢狀雙重捲動與半透明透出。
   - `html[data-ag-ios-webkit="1"]` 開啟 Top-Layer `<dialog open>` 時隱藏後方 `#ag-hud`（避免左下虛擬搖桿與右下按鈕在 iPad Safari 透出／殘影）並移除 `.ag-overview`／`.ag-settings`／`.ag-scroll-canvas` 重型陰影圖磚。
   - 修正 WebKit 切換至「山海古圖」時未選中「書架地圖」分頁偶發深黑字重繪異常（`.ag-map-tab:not(.is-active)` 顯式設為 `#f4ecd9` 並移除 `color` transition）。
   - 移除 `game_antigravity/shelf.js` 封面圖 `loading="lazy"` 改為 `decoding="async"`，修復 WebKit 書架頁部分封面未解碼呈現黑框問題。
4. **快取版號更新**：將 `index.html`、`reader.html`、`shelf.html` 的改動樣式與腳本更新為 `ipad-landscape-20261224-2`（保持 `store.js`、`eligibility.js`、`i18n.js` 單一 ES Module 實例）。

## 設計現況說明（未擅自覆寫先前已核准決議）
- **《五陰》第 14 幕總結標題**：作者前次已明確要求移除直式硬插標題並與橫式一致保持乾淨（PR #248），本次維持原狀不擅自加回，待作者確認是否維持或調整。

## 驗證
- 靜態與自動化檢查全數通過：`node --check`（`reader.js`、`app.js`、`shelf.js`）、`python3 -B scripts/build-seo.py --check`、`node play/route/check-route.mjs`、`node scripts/check-game25d-display-landmarks.mjs`；`googlee0c995331ec518ae.html` SHA-256 保持 `05359eab14af74d4d9e757d4c4c179ee57c1c455986e09c0bebbdee637f86225` 不變。
- Headless Chromium 與 Playwright WebKitGTK 實測＋人工逐張檢視截圖（0 console / page error）：
  - `1070×710 @ 2x` iPad 橫式：《五陰》第 4 幕上下膠囊完全不遮插畫（`capClear: true`、`scrClear: true`）、《四聖諦》三行長經文膠囊清晰不壓四角；書架古卷 `overflowPx: 0`、山海古圖未選中分頁字色明亮、設定捲動至底部（含背景音樂）標題固定不殘影；`shelf.html` 全部 14 張封面即時載入無黑卡。
  - 回歸測試：iPhone 直式（`393×793`）、iPad 直式（`768×1024`）、短橫式手機（`852×393`）閱讀器版面全數零回歸。
- **未驗證限制**：WebKitGTK 與 Headless Chromium 測試不等同實體 iPad Safari；實際 iPadOS Safari 捲動與書架合成表現須待 PR 合併上線後實機複測。

---

# 2026-12-24｜iPad 橫式合成層與版面全面修復（單一畫布地圖／過場／結局、閱讀器與書架／立繪）

接續 `main`（PR #248，`36b0036`），回應 Muse iPad 橫式（`2140×1420` 實體像素＝`1070×710 @ DPR 2`，14/14 進度）複測回報之黑屏、白塊、插畫裁切、書架被切與立繪黑框問題（官網 14 本獨立繪本與 `googlee0c995331ec518ae.html` 全數維持原樣）。

## 根因
1. **地圖白塊與圖磚錯位**：先前 `viewportCanvas` 單一畫布僅在直式手機（`orientation: portrait and max-width: 760px`）啟用，iPad 橫式走回多層大型 DOM 圖塊路徑，超出 iPad Safari CoreAnimation 圖層預算遭丟層；另原有 `fix19` 單一畫布缺少北境雪林且將 `northsea-earth-roads.png` 直接拉扯繪製，且非同步解碼 `Promise.all(...push)` 順序不固定會造成交界地景覆蓋錯層。
2. **序章／電車／結局近黑屏**：`cutscenes.js` 在橫式與桌機同時疊加 DOM `<img>`、`<canvas>` 與 `.ag-cutscene__scrim`，且僅在直式手機移除 DOM 遮罩，造成雙重暗幕與 3 層全螢幕圖層併存；`ending.js` 的單一畫布僅限定直式手機，iPad 橫式走回原始 DOM `<img>`＋遮罩＋`will-change`。
3. **閱讀器《五陰》第 4 幕裁切與 WebKit 目錄跳轉不同步**：WebKit 下從純文字幕（第 1 幕「片頭・我是誰？」）點選 `#ag-toc-dialog` 跳至插畫幕時，未即時呼叫 `syncFromIframe()` 導致外層仍停留在 `ag-inner-text-page`；iOS/iPadOS Safari iframe 撐高會使內頁量測高度偏大；非獨立 PWA 瀏覽器模式下仍套用 `58px/62px` 頂部內距，壓低插畫上緣。
4. **書架古卷裁切與對話立繪黑框**：1024–1070px iPad 橫式視窗下，古卷寬度 `1144px` 超過彈窗寬度且自動捲動至右側智慧王都，切掉左側「道路」主軸與列標題；對話立繪缺少顯式正方形尺寸，且 WebKit 對立繪與五蓋／疑雲套用 `filter: drop-shadow / blur` 易在 iPad Safari 產生黑色濾鏡方框。

## 修改
1. **早期偵測 Apple Touch WebKit（含 iPadOS 桌面 UA）**：
   - `game_antigravity/index.html`、`game_antigravity/reader.html`：首繪前即標記 `html[data-ag-ios-webkit="1"]`（涵蓋 `iPhone/iPad/iPod` 與 `Macintosh` + `maxTouchPoints > 1`）。
2. **全區單一畫布地圖合成（`game25D/continuous/artwork.js`、`game_antigravity/styles.css`）**：
   - `useViewportCanvas` 擴充為 `isAppleTouchWebKit || isCompactPortrait` 並標記 `html[data-ag-canvas-world="1"]`（`dispose()` 時清除），畫布總像素上限鎖定 `2,400,000 px`（`1070×710` 約 DPR 1.78、~9.6 MB RGBA）。
   - `drawViewportCanvas()` 依與 DOM 一致的確定性繪圖順序繪製全 7 區：(1) 無縫海面底磚、(2) 9 幅北境雪林海岸（確定性 DOM 順序）、(3) 4 座北境雪峰前景、(4) 主大陸 5 區、(5) 5 座北境五島（依 `northsea/chart-art.js` 遮罩預合成至緊密獨立畫布，取代拉扯原圖）、(6) 過渡／海岸／碼頭／半島地景（嚴格區分 `preTimber` 與 `postTimber` 並保留 `ownerLayerOrder`）。
   - `game_antigravity/styles.css`：將隱藏重複 DOM 圖層、水波閃光與移除 `backdrop-filter`／小貓畫布濾鏡等規則同步套用至 `html[data-ag-canvas-world="1"]` 與 `html[data-ag-ios-webkit="1"]`；並為 `#wisdom-stage` 加上 `overflow: clip !important;` 防止任何 `focus()`／`scrollIntoView` 造成舞台容器水平誤捲。
3. **序章、電車過場與結局單一畫布（`game_antigravity/cutscenes.js`、`play/ending/ending.js`、`play/ending/ending.css`）**：
   - `cutscenes.js`：全平台在 `artCanvas` 繪出後一律隱藏 `<img>` 並移除重複 DOM `.ag-cutscene__scrim`，加上 `2,400,000 px` 像素上限並在繪製後釋放 `ImageBitmap`。
   - `ending.js`、`ending.css`：擴充 `isIosCompositor()` 涵蓋 iPhone／iPad 直橫式與窄直式、`2,400,000 px` 預算與超寬圖（`>= 17/9`）支援，依段落階段（捲動／停留／片尾經文）重繪單層暗幕，`lockUnderlay()` 全平台隱藏後方圖層；桌機仍維持原生 `<img>`（畫布保持 `hidden`）。
4. **閱讀器修正（`game_antigravity/reader.js`、`game_antigravity/reader.css`）**：
   - 目錄按鈕點擊後立即同步 `syncFromIframe()` 並監聽 `#wide-art` 的 `load` 事件修正 WebKit 跳幕不同步；`layoutInnerArtwork()` 以實際外層可見視窗（`visualViewport`／`innerWidth`/`innerHeight`）夾限高度並透過 `--ag-frame-vw`/`--ag-frame-vh` 與橫式 `--ag-art-top` 傳入 iframe，防止 Safari iframe 撐高裁切插畫。
   - 將 `58px/62px` 頂部安全內距限定於獨立 PWA 模式（`html.ag-standalone` / `display-mode: standalone`），一般瀏覽器橫式改用緊湊 `14px/16px` 釋放插畫上方空間；`html[data-ag-ios-webkit="1"]` 停用 `backdrop-filter`。
5. **書架與對話立繪修正（`game_antigravity/styles.css`、`play/story/dialogue.css`、`play/story/doubt-stage.css`、`game_antigravity/story-stage.css`）**：
   - 新增 `@media (min-width: 761px) and (max-width: 1180px)` 非英文古卷緊湊規則，於 `1024×768` 與 `1070×710` 皆完整顯示「道路」主軸、4 列大科、5 欄與雙卷軸且 **0px 水平溢出**（英文維持橫向滑動、手機直式維持平移）。
   - 為 `.story-dialogue__portrait` 指定明確正方形尺寸（桌機／iPad `145×145`、手機 `82×82`、矮橫式 `105×105`），並在 `html[data-ag-ios-webkit="1"]` 關閉立繪與五蓋／疑雲之 `filter: drop-shadow / blur` 避免黑框。
6. **快取版號統一**：更新入口與改動模組匯入參數為 `ipad-landscape-20261224-1`（`index.html`、`reader.html`、`shelf.html`、`app.js`、`world.js`、`story-overlay.js`），維持 `store.js`、`eligibility.js`、`i18n.js` 等共用狀態模組單一 ES Module 實例。

## 設計現況確認（非 Bug，維持既有規格）
- **《五陰》第 1 幕（「片頭・我是誰？」）**：原本即為純文字開場幕，無插畫（與《六處》第 1 幕一致）。
- **橫式總結幕標題（`#page-title`）**：原設計在橫式為 `sr-only`（不佔用視覺畫面），是否需於橫式顯示待作者決定。

## 驗證
- 靜態與自動化檢查全數通過：`node --check`（全部 7 支修改 JS）、`python3 -B scripts/build-seo.py --check`、`node play/route/check-route.mjs`（16,384 子集＋14 本連續完成）、`node scripts/check-game25d-display-landmarks.mjs`（9/9 PASS）；`googlee0c995331ec518ae.html` SHA-256 保持 `05359eab14af74d4d9e757d4c4c179ee57c1c455986e09c0bebbdee637f86225` 不變。
- Headless Chromium 與 Playwright WebKitGTK 實測＋人工逐張檢視截圖（0 console / page error）：
  - iPad 橫式（`1070×710 @ 2x` 與 `1024×768 @ 2x`，模擬 iPadOS Desktop UA＋`maxTouchPoints=5`）：
    - 序章與電車過場：單一畫布清晰顯示、`imgDisplay: none`、無重複 `.ag-cutscene__scrim`。
    - 結局：單一畫布＋階段重繪暗幕正常（捲動頁與片尾夕陽電車經文頁皆清晰明亮）。
    - 地圖全 7 區（智慧王都、禪定竹林、精進平原、正念沙海、淨信峽灣、八正道半島、北境五島、北境雪峰）：單一畫布渲染完整，0 白塊、0 接縫、北境五島遮罩與雪林皆正確。
    - 書架古卷：`1070×710` 與 `1024×768` 皆 `overflowPx: 0`，雙卷軸與「道路」主軸完整可見。
    - 閱讀器《五陰》第 1 幕目錄跳至第 4 幕：WebKit 與 Chromium 皆即時同步至 `第 4 / 15 幕`，小貓雙耳與球體 100% 完整不裁切、標籤單組無雙字。
    - 對話與疑雲舞台：立繪精準 `145×145`、`filter: none`，無黑框。
  - 回歸檢查：iPhone 直式（`393×793 @ 2x`）地圖與桌機非觸控（`1280×800 @ 1x`）地圖／原生 DOM 結局皆無回歸。
- **未驗證限制**：WebKitGTK 與 Headless Chromium 測試**不等同實體 iPad Safari 測試**；實體 iPadOS Safari（含 GPU CoreAnimation 圖層預算、觸控與系統工具列行為）須待 PR 合併上線後實機複測。

---

# 2026-12-24｜直式閱讀器與古卷書架六項收尾（統一古卷書架、移除 fix14 殘留、底緣進度條、彈窗外點關閉、固定心經卡片與隱藏心經外部出處）

接續 `main`（PR #247，`98eebe7`），回應作者實機回饋與 Muse 盤點確認，一次收斂六項直式體驗細節（官網 14 本獨立繪本與 `googlee0c995331ec518ae.html` 全數維持原樣）：

## 修改
1. **移除直式 `fix14` 殘留（插入標題與底部 40px 暗幕）**（`game_antigravity/reader.js`）：
   - 移除直式文字／總結頁強制從目錄選單硬插 `.ag-scene-title`（例如「14 幕・星空總結・五受陰與放下」）與強顯 `#page-title` 的邏輯及 CSS，並一併清除 `fix14` 遺留的 `body.ag-inner-text-page::after` 底部 40px 暗幕，使直橫體驗完全一致乾淨（保留 `#art-summary` 開頁置頂保護）。
2. **進度條改放最下方安全區正上方**（`game_antigravity/reader.css`）：
   - `.ag-reader-progress` 改為 `top: auto; bottom: var(--ag-effective-safe-bottom, 0px); left/right` 避開左右安全區、高度 `2.5px`，不再被 iPhone 直式動態島／螢幕圓角遮擋，且貼近下方閱讀進度膠囊與底列。
3. **方案 A：直式書架統一使用「三十七道品古卷」**（`game_antigravity/world.js`、`game_antigravity/styles.css`、`game_antigravity/ui-translations.js`）：
   - 移除另外維護的手機直式分組清單（`.ag-mobile-map`）與切換鈕（`.ag-mobile-map-toggle`），直式與橫式統一呈現完整古卷矩陣（苦集滅道全數歸於「慧・智慧王都」），並新增 `scrollDharmaToActive()` 於開啟彈窗／切換分頁時自動水平置中至目前選取或主線節點，另於手機版顯示四語滑動提示 `↔ 左右滑動瀏覽完整古卷`。
4. **彈窗點框框外即可關閉**（`game_antigravity/reader.js`、`game_antigravity/city.js`）：
   - 為閱讀器經文彈窗（`#ag-scripture-sheet`）、分鏡目錄彈窗（`#ag-toc-dialog`）與城池彈窗（`#city-dialog`）補齊 `pointerdown`＋`click` 外側範圍判定關閉，與設定／確認／書架彈窗手感一致且不誤觸內部拖曳。
5. **遊戲內《心經》頁隱藏外部出處連結**（`game_antigravity/reader.js`）：
   - 僅於遊戲內閱讀器注入 `body.ag-inner-text-page .page.heart-scene #source-link { display: none !important; }`，避免點擊跳出站外或中斷遊戲流程（四本心經原書網頁維持不動）。
6. **固定手機直式《心經》卡片垂直高度**（`game_antigravity/reader.js`、`game_antigravity/reader.css`）：
   - 新增 `body[data-heart="true"]`，於手機直式鎖定固定 `--ag-text-frame-top`（中／日文保留 `144px`、英文保留 `168px` 上方旁白區），並讓上方旁白貼著固定線向上長，確保連續翻讀《心經》各步時卡片完全不上下移動。
7. **快取版號統一**：更新相關 CSS/JS 與全站 10 處 `i18n.js` 匯入為 `portrait-polish-20261224-1`，維持 `i18n.js` 單一 ES Module 實例。

## 驗證
- `node --check` 全部改動 JS、`python3 -B scripts/build-seo.py --check`、`node play/route/check-route.mjs` 通過；`googlee0c995331ec518ae.html` SHA-256 保持不變。
- Headless Chromium Playwright 實測與人工檢視截圖（0 console / page error）：
  - `393×793 @ DPR 2`：《五陰》第 14 幕星空總結無插入標題、無底幕、`scrollTop = 0`，底部 `2.5px` 金色進度條清晰顯示；經文／目錄彈窗點框內不關、點框外即關；《四聖諦》中／英文心經全 5 步卡片 `cardTop` 全程 **0px 偏移**（ZH `249..249`、EN `273..273`）、4 行旁白無裁切且 `#source-link` 隱藏；直式書架直接開啟古卷（無直式清單與切換鍵）並自動捲動至右側智慧王都（`scrollLeft = 791`）。
  - `852×393` 橫式底部進度條正常顯示；既有關於固定插畫位置之 `verify_fixed_art.py` 回歸測試全數通過。
- **未驗證限制**：實體 iPhone Safari（含底部 Home Indicator 與全螢幕安全區）待上線後實機複測。

---

# 2026-12-24｜直式閱讀器插畫固定垂直位置（跨頁／有無經文／純賞圖零跳動）

接續 `main`（PR #246，`7ead9ae`），回應作者實機回饋：直式翻頁時插畫會隨該頁字幕行數或有無下方經文而上下跳動。

## 根因
- 原 `layoutInnerArtwork()` 以「上方字幕高＋插畫高＋下方經文高」整體堆疊高度重新計算垂直置中，導致有經文頁插畫上移約 100px、無經文頁或長字幕頁又下移；切換「純賞圖」時也會移除 `--ag-art-top` 回到 50% 產生跳動。

## 修改
- `game_antigravity/reader.js`：
  - 直式模式（`vw < vh && vw <= 900`，含手機與直式 iPad 與「純賞圖」狀態）改將插畫中心固定鎖定於頂部列與底部控制列可用區間的 `49%` 視覺中心（`artCenterY`），並固定底部保留基準避免可選按鈕顯隱造成 `controlsTop` 浮動。
  - 上方旁白字幕貼著固定圖緣往上長（以實際高度與 `--ag-portrait-cap-max-h` 確保不壓頂部列與插畫），下方經文貼著固定圖緣往下長（以 `--ag-portrait-scr-max-h` 與 `--ag-portrait-scr-lines` 確保短螢幕也不壓進度膠囊與底列）。
  - 快取正常範圍插畫比例（`lastKnownArtRatio`，1.2–2.1）避免 3:2 繪本（如《五陰》）在下一張圖解碼瞬間高度抖動。
- `game_antigravity/reader.css`：
  - `body[data-portrait-cohesive="true"]` 改用動態 `--ag-portrait-cap-pad-y`、`--ag-portrait-cap-max-h`、`--ag-portrait-scr-max-h`、`--ag-portrait-scr-lines`，並移除直式 iPad 經文列遺留的 `64px` 底部空內距。
  - 針對短高度直式手機（`max-height: 700px`，如 Safari 上下工具列同時展開的 `393×660`）微調字幕至 `14px / 1.45` 讓雙段長旁白於 3:2 插畫上方完整顯示不裁切。
- 統一閱讀器相關快取版號為 `portrait-fixed-art-20261224-1`（`reader.html`、`reader-host.js`、`reader.js`、`app.js`、`shelf.js`、`index.html`、`shelf.html`）。

## 驗證
- `node --check` 全部改動 JS、`python3 -B scripts/build-seo.py --check`、`node play/route/check-route.mjs` 通過；`googlee0c995331ec518ae.html` SHA-256 保持不變。
- Headless Chromium Playwright 實測＋人工截圖檢視（0 console / page error）：
  - `393×793 @ DPR 2`：《五陰》連續 17 頁（含長短字幕、有無經文與切換純賞圖）`artTop = 259`、`centerY = 390` 全程 **0px 偏移**；《四念處》連續 15 頁 `centerY = 390` 全程 **0px 偏移**。
  - `393×660` 短 Safari 視窗：《五陰》3:2 插畫＋50 字雙段旁白＋經文列＋底列全數無裁切、無重疊。
  - `768×1024` 直式 iPad 連續 10 頁 `centerY = 517` 全程 **0px 偏移**；`852×393` 橫式維持滿高無回歸；Option B 9 組回歸測試全數通過。
- **未驗證限制**：實體 iPhone Safari 實機工具列伸縮與翻頁體感待上線後確認。

---

# 2026-12-24｜手機直式閱讀器改用底部單排控制列（方案 B，不再壓住插畫左右緣）

接續 `main`（PR #245，`42f72bd`），回應作者實機回饋：手機直式插畫左右空間狹小，原本浮在插畫兩側的上一頁／下一頁按鈕會壓住畫面與五格分鏡。依作者選定的方案 B，僅於手機直式（`@media (max-width: 719px) and (orientation: portrait)`）改為底部單排緊湊控制列；桌機、橫式與直式 iPad（`>= 720px`）維持原左右置中箭頭不變。

## 修改
- `game_antigravity/reader.html`：
  - 新增 `<nav id="ag-bottom-bar" class="ag-bottom-bar">` 包住 `#ag-auto-toggle`、`#ag-prev`、`#ag-next`、`#ag-pure-toggle`（預設 `display: contents`，桌機／橫式／iPad 版面零變動）。
  - 於 `#ag-prev` 與 `#ag-next` 內區分 `.ag-nav-arrow__glyph` 與 `.ag-nav-arrow__label`（僅手機直式顯示簡短四語文字）。
- `game_antigravity/reader.css`：
  - 手機直式（`max-width: 719px` 且直式）呈現單排 `[ ▶ ] [ ‹ 上一頁 ] [ 下一頁 › ] [ 純賞圖 ]`（最小熱區 `44px`），進度膠囊 `#ag-reader-eta` 置中排在控制列上方；最後一頁由 `[ 下一頁 › ]` 原位切換為金色 `[ 完成這本 ✓ ]`／`[ 複習完畢 ✓ ]`（使用 `:not(.is-finish)` 與顯式金色漸層避免未聚焦時被深底覆寫）。
  - 以 `transform: none !important; translate: none !important; margin: 0 !important;` 阻斷原書腳本（如 `mindfulness/book/book.js`）對父層按鈕施加的縱向位移，確保各幕按鈕對齊平貼。
  - 釋放直式經文列與純文字頁／《心經》的左右內距，並以 `--ag-text-frame-top` 動態避開《心經》頂部字幕。
  - 針對 `360px` 窄手機（`max-width: 374px`）微調按鈕字級與間距，確保英文四鈕同列不溢位。
- `game_antigravity/reader.js`：
  - 補齊四語短標籤 `prevShort`／`nextShort`（繁中 `上一頁`/`下一頁`、簡中 `上一页`/`下一页`、EN `Prev`/`Next`、JA `前へ`/`次へ`）與自動播放圖示按鈕的無障礙 `aria-label`。
  - 直式手機模式下取消 `dodgeArrow()`、清除橫式 inline 底部偏移、讓 `#summary-overlay` 全寬置中且回收 `INJECTED_CSS` 純文字頁左右留白；`layoutInnerArtwork()` 僅於 `vw < 720` 將上下頁納入底部保護，保留 768px 直式 iPad 側邊箭頭。
- 統一閱讀器相關入口與模組快取版號為 `portrait-bottom-bar-20261224-1`（`reader.html`、`reader-host.js`、`reader.js`、`app.js`、`shelf.js`、`index.html`、`shelf.html`）。

## 驗證
- `node --check game_antigravity/reader.js game_antigravity/reader-host.js game_antigravity/app.js game_antigravity/shelf.js` 通過。
- `python3 -B scripts/build-seo.py --check`、`node play/route/check-route.mjs` 通過；`googlee0c995331ec518ae.html` SHA-256 保持不變。
- Headless Chromium Playwright 實測並人工檢視截圖（0 console / page error）：
  - `393×793 @ DPR 2`：繁中《五陰》插畫頁、純賞圖切換與退出、英文《四不壞淨》插畫頁、日文《四念處》S01（按鈕平貼無偏移）、繁中《四聖諦》最後一頁《心經》（頂部字幕無壓字、底部金色完成鈕）、繁中《四念處》總結卡（全寬置中、未聚焦狀態下金色完成鈕對比正確）。
  - `360×740 @ DPR 2`：英文版窄螢幕四鈕同列不擠壓、無溢位。
  - `768×1024` 直式 iPad 與 `852×393` 橫式手機：維持原本左右置中箭頭，不顯示手機直式文字標籤。
- **未驗證限制**：以上為 headless Chromium 驗證，實體 iPhone Safari 實機觸控手感與安全區待上線後確認。

---

# 2026-12-24｜根治直式繪本標籤雙字（修正 `#image-stage` 堆疊層級並移除 `#ag-label-canvas`）

接續 `main`（PR #244，`f8f1d2a`），回應實機直式《五陰》第 4 幕雙字與阿欣全冊盤點報告。

## 根因
- 第 5～14 本書的 HTML 以 `<div id="image-stage">` 包住 `#art-frame`（第 1～4 本無此層），而 `game_antigravity/reader.js` 的 `INJECTED_CSS` 僅對 `#image-stage` 設了 `position: fixed !important;` 卻未設 `z-index`，在瀏覽器與 iOS Safari 建立 `z-index: 0` 獨立堆疊層，被外層 `<img id="wide-art" style="z-index: 1">` 直接蓋住，導致第 5～14 本寬圖頁的 `#art-scene-labels` 全部被壓在插畫後方。
- 先前 PR #242/#243 另建 `z-index: 90` 的 `#ag-label-canvas` 覆畫米色方塊，雖蓋過 `#wide-art` 讓第 6 本顯字，卻在原生 DOM 原本就可見的書（如《五陰》等）造成雙字、位移與破壞手繪字體／旋轉／振假名樣式。

## 修改
- `game_antigravity/reader.js`：
  - 為 `html body.ag-inner-illustrated .page .scene #image-stage` 補上 `z-index: 2 !important; background: transparent !important;`，讓第 5～14 本的 `#art-frame`、`#art-scene-labels` 與 `#art-overlays` 原生位於 `#wide-art`（`z-index: 1`）之上，同時不擋住後方 `#ag-ambient-bg`。
  - 在 `ag-has-wide-art` 狀態下對 `#art-frame` 設 `isolation: auto !important;` 並對 `#art-scene-labels .scene-art-label` 設 `mix-blend-mode: normal !important;`，避免 WebKit／iOS Safari 在透明隔離層下因 `multiply` 漏繪字形，同時完整保留原本透明底、字體、角度與 `<ruby>` 樣式。
  - 徹底移除 `#ag-label-canvas` 整段繪製邏輯（約 90 行）；離開直式手機時自動清除 `#summary-overlay` 的直式 inline 偏移。
- 統一閱讀器相關入口與模組快取版號為 `reader-labels-fix-20261224-1`（`reader.html`、`reader-host.js`、`reader.js`、`app.js`、`shelf.js`、`index.html`、`shelf.html`）。

## 驗證
- `node --check` 全部修改 JS 通過；`python3 -B scripts/build-seo.py --check` 通過；`googlee0c995331ec518ae.html` SHA-256 保持不變。
- Headless Chromium Playwright 直式 `393×793 @ DPR 2` 實測並人工檢視截圖：
  - 《五陰》第 4 幕（色）、《四不壞淨與六念》第 1 幕（繁中四牌與英文版）、《八正道》第 3 幕（DANGER/TOXIC）、《四念處》第 6 幕（行住坐臥寤 10 標籤）、《安那般那》第 1 幕、《四禪》第 1 幕——7 組全數無 `#ag-label-canvas`、全數 `allAboveWideArt: true`、單一原生清晰標籤、零雙字、零米色方塊、0 console/page error。
- **未驗證限制**：實體 iPhone Safari 待上線後實機複測。

---

# 2026-12-22｜直式重整（拆違建）、跨區順暢行走、一鍵上下船與畫質效能修復

接續 `main`（`c22e6c2`，PR #243），於 PR #244（合併 SHA `f8f1d2a`，已部署）完成作者核准的就地重整（保留已驗證的 iOS 單一 `<canvas>` 防丟層保護與不搶先預解碼地圖策略，拆除疊層補丁與除錯技術債）。

## 變更摘要
1. **拆除疊層補丁與全部 `?debug=1` 除錯殘留**
   - 合併重寫 `play/ending/ending.css`、`game_antigravity/reader.css`、`game_antigravity/styles.css` 內互壓的 `fix21`–`fix23` 區塊（並補齊 `.ag-nav-arrow--next.is-finish` 的 hover/active/focus 狀態優先權，避免點擊位移）。
   - 移除 `game_antigravity/reader.js` 已被 `#ag-label-canvas` 取代的 `fix21/22/24` DOM 樣式硬蓋與 `updateReaderDebug` 面板／計時器，離開直式時同步移除 `#ag-label-canvas`。
   - 還原官網獨立繪本 `mindfulness/book/book.js`（`index.html`）與 `four-purities-six-recollections/book/book.js`（`index.html`），直式遊戲調整全數收斂回 `game_antigravity/reader.js`。
   - 徹底清除 `artwork.js`、`world.js`、`cutscenes.js`、`reader.js`、`styles.css`、`ending.js` 的 `?debug=1` 面板、`?station=` 鉤子、`__agPieceDebug`、`__agDebug`、洩漏 `setInterval` 與所有 `ctx.getImageData()` 除錯讀回。
2. **效能與畫質恢復（維持 iOS 防丟層單層畫布）**
   - `game25D/continuous/artwork.js`：移除每幀 5 次同步 `ctx.getImageData()` GPU 讀回；將直式地圖畫布倍率由 `DPR=1` 恢復為安全清晰上限 `Math.min(devicePixelRatio || 1, 2)`，並匯出 `syncViewport(view)` 供 `world.js` 於 `updateView()` 同幀重繪。
   - `game_antigravity/cutscenes.js`、`play/ending/ending.js`：維持單一烘焙遮罩畫布，倍率同步恢復為 `Math.min(devicePixelRatio || 1, 2)`。
3. **直式跨區行走（王都↔竹林、王都→八正道半島）順暢化**
   - `game_antigravity/world.js`：移除按單一 `regionId` 硬夾（`MAINLAND_PORTRAIT_REGIONS`）與 `forceMapRepaint()` 的 `+0.01px` 停步抖動；`buildWorldCullIndex` 略過已由畫布接手的 `canvasDrawn` 節點；由 `getCoveredRegionView` 連續平滑夾緊整片世界並於 `updateView()` 同幀呼叫 `artwork.syncViewport(view)`。
4. **上下船一鍵操作與介面細節**
   - `game_antigravity/world.js`、`game_antigravity/ui-translations.js`：`#ag-dock-action` 擴充為雙向支援「登船出海（碼頭名）」與「靠岸下船（碼頭名）」（四語同步）；地圖上浮動的「登船出海」提示標籤支援直接點擊（近距立刻轉乘、遠距自動走到碼頭後登船）。
   - `game_antigravity/styles.css`：設定／確認視窗右上 `×` 按鈕熱區加大至 `48×48px`。
5. **結尾首看規則恢復**
   - `play/ending/ending.js`：恢復「首看僅保留暫停與倍速（`1x/1.5x/2x`），重看（`rewatchUnlocked`）才顯示並啟用『下一段』與『直接看片尾經文』」，同時保留站內 `sutra-reader` 片尾經文連結。
6. **統一快取版號**
   - 所有受影響入口與模組統一更新為 `portrait-refactor-20261222-1`（含 `i18n.js`／`ui-translations.js` 單一實例）。

## 驗證結果
- `node --check` 全部修改 JS 通過。
- `python3 -B scripts/build-seo.py --check` 通過；根目錄 `googlee0c995331ec518ae.html` SHA-256 不變。
- `node play/route/check-route.mjs`、`node scripts/check-game25d-display-landmarks.mjs` 全數通過。
- Headless Chromium Playwright（直式 `393×793 @ DPR 2` ＋ 橫式 `1280×800`）：
  - 過場／地圖／結尾直式畫布皆為 `786×1586`（DPR 2），帶 `?debug=1` 亦無任何除錯面板或全域變數。
  - 直式行走鏡頭每 `120ms` 最大位移 `19.2px`（無邊界瞬跳）。
  - 碼頭陸側顯示「登船出海（四不壞淨港）」→ 點按登船切為「靠岸下船（四不壞淨港）」→ 點按回岸 → 直接點浮動「登船出海」標籤一鍵登船皆通過。
  - 設定頁 `×` 實測 `48×48px`。
  - 結尾首看隱藏跳段鈕、重看解鎖跳段鈕並保留站內經文連結。
  - 0 console error、0 page error；橫式無回歸。
- **未驗證限制**：以上為 headless Chromium 驗證，尚未於實體 iPhone Safari 實機驗證 DPR 2 單層畫布顯存與觸控手感。
- **發佈狀態**：PR #244 已合併發佈（`f8f1d2a`，Pages Run `#51189709149` 成功）。

---

# 2026-12-21｜直式 fix27：標籤 canvas 重疊

接續 main（PR #242 已合併部署，版號 ios-portrait-fix26-20261221-29）。實機直式 vp=393x793：標籤 canvas 已可見（labCv=4），其他本標籤完整；僅第6本第1幕 Dharma-follower 尾端被 Stream-entry 標籤遮住。

## 診斷
fix26 標籤底框寬度依最寬行擴張（widest+14）並以標籤中心置中，相鄰長英文標籤底框互相重疊，後繪者蓋住先繪者尾端。

## 修改（僅直式）
reader.js 標籤 canvas 改兩段式：長行先在空白/連字號處換行（上限 r.width+26、128px）而非擴寬底框，不可斷的長詞縮字級至 8.5px 下限；再偵測同列底框重疊，左右微調分開，仍重疊則縮字級/框寬（最多 4 輪）。版號 ios-portrait-fix27-20261221-30 統一入口頁/import。

## 驗證
node --check 全部 JS 通過；本地幾何模擬（第6本1幕四標籤近似字寬）換行後底框無重疊、文字皆在框內。headless≠實機，實機直式未驗證；橫式未驗（canvas 僅直式建立）。
複測：第6本1幕四標籤文字完整可見（Dharma-follower 全字）、其他本標籤、總結卡/完成鈕/結局不回歸、橫式快速回歸。

---

# 2026-12-21｜直式 fix26：插圖標籤空白（canvas overlay）

接續 main（PR #241 已合併部署，版號 ios-portrait-fix25-20261221-28）。實機直式 vp=393x793：總結卡已過；標籤仍空白，debug lab=rgb(58,42,24)/13px/normal@124,263 62x34，元素有尺寸深色字、DOM 文字存在，字形未渲染。CSS/inline 五輪（fix21-25）皆未生效。

## 診斷
標籤在 #art-frame（container-type:inline-size）內的 #art-scene-labels，transform translate(-50%,-50%) rotate；computed 顏色/字級/blend 皆正常且有 rect，屬 iOS 未繪製該圖層（同過場黑屏、地圖白塊家族），非覆寫/遮蓋問題（背景淺底亦未見，牌面米色為插圖本身）。

## 修改（僅直式）
reader.js syncFromIframe 直式時，把每個 .scene-art-label 的文字（innerText 分行）繪入內頁文件全新 fixed canvas #ag-label-canvas（單層，DPR 上限 2，依 label rect 置中、淺底深棕字、寬度依量測文字），原 DOM 保留無障礙；無標籤時移除 canvas。debug 加 labCv=繪製數。版號 ios-portrait-fix26-20261221-29 統一入口頁/import。

## 驗證
node --check 全部 JS 通過。headless≠實機，實機直式未驗證；橫式未驗（canvas 僅直式建立）。
複測：第6本1幕四標籤文字可見（debug labCv=4）、其他本標籤、總結卡/完成鈕/結局不回歸、橫式快速回歸。

---

# 2026-12-21｜直式 fix25：標籤空白＋總結卡遮字（內頁產生處）

接續 main（PR #240 已合併部署，版號 ios-portrait-fix24-20261221-27）。實機直式 vp=393x793：標籤仍空白、總結卡「觀」仍被圓鈕遮，fix24 inline !important 未生效。

## 診斷
- 總結卡根因確定：#summary-overlay 父層 #closing-shade 在 wide-art 置中下 left≈-69（寬 530 置中於 393），fix24 inline left:76px 是父層相對座標，卡片實際 viewport x≈7、文字 x≈35，落在上一頁圓鈕 x10-52 下。內頁 book.js 的 --summary-card-left 本有做 parent 換算，外層 inline 反而破壞。
- 標籤：外層 sync 時機/重建疑慮未排除。改在內頁 book.js renderSceneArtLabels 產生當下、同文件直式強制 paint，不依賴外層 sync。

## 修改（僅直式）
- reader.js：總結卡 inline left 改 76-parentRect.left（卡片 viewport x=76，文字 x>=104）；debug 讀數加標籤 computed color/fontSize/blend/rect、總結卡 rect、上一頁鈕 rect，插圖頁也顯示。
- four-purities-six-recollections/book/book.js：renderSceneArtLabels 直式產生時 inline !important 強制標籤容器/標籤/子元素 paint（normal blend、深棕字、淺底、字級下限 13px、z40/41）。
- mindfulness/book/book.js：syncSummaryReadingCard 直式 left 下限 76（viewport 座標）、卡片/row padding-left inline。
- 兩書 index.html book.js 版號、入口頁/import 版號 ios-portrait-fix25-20261221-28。

## 驗證
node --check 全部 JS 通過；幾何：parent.left=-69 時 fix24 文字 x=35（遮），fix25 left=145、卡片 x=76、文字 x=104 清圓鈕。headless≠實機，實機直式未驗證；橫式未驗。
複測：第6本1幕四標籤文字（debug lab= 讀數）、第7本總結觀心完整（debug card=/prev=）、完成鈕/結局字幕不回歸、橫式快速回歸。

---

# 2026-12-21｜直式 fix24：標籤空白＋總結卡遮字

接續 main（PR #239 已合併部署，版號 ios-portrait-fix23-20261221-26）。實機直式 vp=393x793：完成按鈕、結局字幕已過；未過第6本第1幕四標籤框空白米色牌（DOM有字）、第7本總結卡左圓鈕遮「觀」字。

## 診斷
- 標籤實際 DOM：#art-scene-labels > .scene-art-label.art-label（book.js renderSceneArtLabels 產生，font-size cqw 容器單位、mix-blend multiply、容器 z-index 0）。CSS-only 三輪（fix21-23）實機仍空白，疑同 specificity 後段 book 規則覆寫或容器單位在直式失效。
- 總結卡：#summary-overlay/.summary-row，book.css 有 reader-unified-controls 同 specificity 規則與 left 2% 基礎規則，CSS-only 未生效。

## 修改（僅直式）
reader.js syncFromIframe 直式時以 inline !important 強制：標籤容器 display/z40、標籤 normal blend/深棕字/淺底/z41、字級下限 13px、子元素同色；總結卡 left76/寬 calc(100vw-92px)/padding-left20、row static/padding-left8（文字 x>=104，清圓鈕 x10-52）。
版號 ios-portrait-fix24-20261221-27。

## 驗證
node --check 全部 JS 通過。headless≠實機，實機直式未驗證；橫式未驗。
複測：第6本1幕四標籤文字、第7本總結觀心完整、完成鈕/結局字幕不回歸、橫式快速回歸。

---

# 2026-12-21｜直式 fix23：剩餘四項

接續 main（PR #238 已合併部署，版號 ios-portrait-fix22-20261221-25）。實機直式 vp=393x793：片尾站內連結與結局按鈕已過；未過標籤空白、總結卡遮觀心、第11本完成鈕擠出、結局長字幕裁切。

## 修改（僅直式）
1. 標籤：html body 高 specificity、含子元素與 ::before/::after、[data-label]，強制深棕字＋淺底、normal blend、z30。
2. 總結卡 left88/寬 calc(100vw-104px)/padding18，summary-row left0/width100% 高 specificity 壓後段 max(86px) 規則。
3. 完成鈕 fixed right16/bottom168/z80 高 specificity，浮於經文面板上。
4. 結局 viewport bottom184、字級18/行高1.6 高 specificity，清兩排 footer。
- 版號 ios-portrait-fix24-20261221-27。

## 驗證
node --check 通過；幾何：總結卡文字 x>=110 清圓鈕 x10-52；完成鈕底距168；結局 viewport 底距184>footer。headless≠實機，實機直式未驗證；橫式未驗。
複測：第6本1幕標籤、第7本總結觀心、第11本末幕完成鈕、結局長字幕三行、不回歸、橫式快速回歸。

---

# 2026-12-21｜直式 fix22：剩餘清單＋Gemini 三項

接續 main（PR #237 已合併部署，版號 ios-portrait-fix21-20261221-24）。實機直式：經文邊字/書名/接縫/浮動按鈕已過；剩標籤空白、總結卡遮、第11本完成鈕、結局長字幕第三行裁、片尾外部連結、首次結局無按鈕、結算縮圖空白（未驗需清進度）。

## 修改（直式優先，橫式版面不變；連結/按鈕為行為修正橫式一併）
1. 標籤：fix21 選擇器 .scene-art-label 無書使用。改真實選擇器 #art-label/#art-labels>*/#overlay-labels>*/.art-overlay 等，強制 normal blend/opacity/深棕字色。
2. 總結卡 left64→72、寬 calc(100vw-88px)、內距14，清左圓鈕。
3. 完成鈕直式 z60、bottom84，浮於經文面板上。
4. 結局字幕直式字級20/行高1.7、viewport bottom132。
5. 片尾連結改站內 ../../sutra-reader/?topic=mindfulness&entry=sn22.90&text=sa262-original（已驗 catalog 存在 sa262-original，route 參數 topic/entry/text）。
6. 下一段/直接看片尾經文首次也顯示（移除 rewatchUnlocked gate）。
7. 結算縮圖 SVG display block/opacity/visibility；根因未實機確認（可能 atlas 未載入），需清進度複測。
- 版號 ios-portrait-fix22-20261221-25。

## 驗證
node --check 異動 JS 通過。headless≠實機，實機直式未驗證；橫式未驗（版面不變，連結/按鈕行為改變）。
複測：標籤、總結卡、第11本完成鈕、結局長字幕、片尾連結站內、首次結局按鈕（需清進度）、結算縮圖（需清進度）、不回歸、橫式快速回歸。

---

# 2026-12-21｜直式 fix21：小問題清單（結局字幕/經文邊字/標籤空框/書名徽章/地圖接縫/最後一幕）

接續 main（PR #218–#236 已合併部署，版號 ios-portrait-fix20-20261221-23）。2026-12-21 iPhone 直式 vp=393x793 實機清單：結局字幕第二行被底部按鈕遮右端裁、經文邊字被翻頁圓鈕遮（8–11本）、插圖標籤空框（多本 DOM 有字）、書名不一致（7/8/14本）＋小貓徽章誤標智慧王都、地圖接縫（7→8 垂直接縫右半拉伸、沙海下方模糊帶、念覺支峰右緣小藍矩形）、最後一幕（第7本總結窄靠左底部截、第11本完成鈕被經文面板遮）。橫式未驗、橫式原本正常；書名統一屬內容修正（橫式書架地圖清單同字串，一併統一向 catalog）。

## 診斷與修改（僅直式條件，橫式版面不變；書名除外如上）

1. 結局：重播四按鈕換兩排 footer 高 98px 侵入字幕 viewport 18px。ending.css 直式重播時 viewport bottom 90→124px，copy 寬 calc(100%-48px)、letter-spacing 0。
2. 經文：cohesive !important padding 18px 使 JS 左右保留寬成死碼，文字 x18–375 與圓鈕 x10–52/341–383 重疊。reader.css 直式 cohesive 經文左右 padding 60px。代價預覽可見字數減少，全文 sheet 不受影響。
3. 標籤：.scene-art-label mix-blend-mode:multiply，底圖在 #art-frame 外、框內透明，iOS 直式丟棄該層留空框。reader.js INJECTED_CSS 直式改 mix-blend-mode:normal（深棕字色不變）。需實機 A/B 確認。
4. 書名/徽章：權威 catalog（四念處與四顛倒/四正勤/四向四果與十結），world.js 直式清單硬編碼長名改向 catalog，群組標題改滅諦山花海・四向四果與十結。徽章 regionId wisdom-final 不存在於地形、locate 永遠回 wisdom；直式清單改 nearPoint('fruition_valley') 子區映射，桌面古卷不動。
5. 接縫：piece 間隙 180px＋羽化 88px，transition/coast plate 直式隱藏且不在 canvas，clamp 釘單 piece 跨界跳變 >500px。artwork.js 直式把 scenery plate 解碼繪入 viewport canvas（piece 之後 DOM 序）、canvas 先以 atlas 對齊 ocean tile 填滿；world.js clamp 改 union bounds（mainland x±260/y±480）、northsea 航行也 clamp；styles.css 直式隱藏 ag-effort-bridge-seam DOM patch。canvas 仍 DPR1（模糊部分未解，DPR2 需實機驗證不回歸白屏）。
6. 最後一幕：第7本總結卡右保留誤算完成鈕寬致卡寬 ~170px；INJECTED_CSS 直式 #summary-overlay left64/width calc(100vw-80px)/top56/max-height calc(100dvh-68px)。第11本 scrH 25% 上限小於面板實際高且 scrTop 可推入控制區；reader.js 直式 cohesive 改實際高度、scrTop 封頂 controlsTop-scrH。
- 版號 ios-portrait-fix21-20261221-24 統一入口頁/import（含 reader.js 落後的 reader-host import）。共用路徑僅版號與書名內容。

## 驗證（本地，不等於實機）

- node --check 全部異動 JS 通過；幾何模擬：結局 footer 頂 y685 vs viewport 底 703→669 清空；經文文字 x60–333 清圓鈕；總結卡寬 313px。
- headless≠實機，實機直式未驗證；橫式未驗。
- 複測：重播結局字幕兩行完整；第8–11本經文邊字；第6本1/2/8幕、第11本路標、第14本貪瞋標籤；書架地圖書名與滅諦山花海徽章；7→8 途中接縫、沙海/精進底部、念覺支峰右緣；第7本總結、第11本完成鈕；mainland五站/北境/序章/閱讀器1–5本不回歸；橫式快速回歸。

---

# 2026-12-21｜直式 fix20：念覺支峰白底

接續 main（PR #218–#235 已合併部署，版號 ios-portrait-fix19-20261221-22）。2026-12-21 20:30–20:37 iPhone 直式 vp=393x793 14/14：結局三段已修好；五根五力群島/航行無白塊小貓可見；mainland/序章/電車/閱讀器正常；念覺支峰抵達後上半部大片白底、峰體圖未見，debug visPieces=0（northsea），移除 debug 仍白。橫式未驗、橫式原本正常。

## 診斷

- visPieces 只數 DOM `.continuous-piece` visibility；fix19 後 northsea piece 改 viewport canvas 繪製、DOM 本就 hidden，visPieces=0 本身不是未註冊證據，峰站周圍又無其他 DOM piece 可見。
- 真因兩路：(1) 直式相機 clamp 只涵蓋 mainland 五區，northsea 未 clamp，峰站靠場景上緣時 view 可升到 atlas y<0 以上，上半部落在場景外露白；(2) 峰體/北境景物是 `.continuous-northsea-peaks`/`.continuous-northern-scenery` DOM 圖層，位於 11920x5100 transformed 圖層樹，同 fix10 scenery-plate/occluder 型 iOS 未繪製露白，蓋住 canvas。
- 幾何：northsea piece 高 1500、寬 1250–2000 atlas px，scale 0.95 下 1425px 高 > 793 視口、寬 >393，clamp 可完整覆蓋視口。

## 本次修改（僅直式條件，橫式版面不變）

- game_antigravity/world.js：直式 clamp 加入 northsea，選含 foot 的 northsea piece（無則最近 piece）做 X/Y clamp，同 mainland piece-bounds 優先邏輯。
- game_antigravity/styles.css：直式手機隱藏 `.continuous-northsea-peaks` 與 `.continuous-northern-scenery` DOM 層，viewport canvas 已繪 prepared northsea painting。
- 版號 ios-portrait-fix20-20261221-23 統一入口頁/import。共用路徑僅版號 cache 更新。

## 驗證（本地，不等於實機）

- node --check world.js 通過；幾何模擬如上。headless≠實機，實機直式未驗證；橫式未驗。
- 複測：直式前往念覺支峰完整顯示無白底小貓可見（debug vpCanvas>=1、vpRects 含 northsea 覆蓋視口）；五根五力群島/航行、結局、mainland 五站、序章/電車、閱讀器不回歸；橫式快速回歸北境＋地圖。

# 2026-12-21｜直式 fix19：結局黑屏＋北境白塊

接續 main（PR #218–#234 已合併部署，版號 ios-portrait-fix18-20261221-21）。2026-12-21 19:42–20:14 iPhone 直式 vp=393x793 第6–14本通關 14/14：結局字幕/回家/片尾三段幾乎全黑（插畫字幕不可見、僅按鈕、DOM 有字幕）；第12本五根五力群島中央約半屏白、第13本念覺支峰下半屏白小貓不可見、航行白塊（region=northsea、pieceImgs 全 true）。橫式未驗、橫式原本正常。

## 診斷

- 結局：play/ending 全屏 img＋shade 漸層＋viewport mask＋copy will-change transform 爬字，底下還有整個世界地圖圖層；與過場 fix6 前多層全屏堆疊 iOS 不繪製同型。
- 北境：mainland 已用 viewport canvas（fix8）修好，northsea 仍是 chart DOM piece（巨大 transformed 圖層），iOS 未繪製露白；prepared northsea painting 本就在 images 預載。

## 本次修改（僅直式條件，橫式版面不變）

- play/ending/ending.js＋ending.css：直式手機結局插畫改單一 viewport canvas（contain＋烘焙 shade），paint 後 img/shade 移出圖層樹；直式移除 viewport mask 與 copy will-change；結局期間底下 underlay visibility hidden 釋放圖層預算，結束還原。debug 可看 overlay dataset canvasSample。
- game25D/continuous/artwork.js：直式手機 northsea piece 比照 mainland 進 canvasPieces 用 viewport canvas 裁切繪製，DOM piece 隱藏，不再 clone chart。peninsula 不動。
- 版號 ios-portrait-fix20-20261221-23 統一入口頁/import（含 world.js artwork import、story-overlay ending import、ending.css）。共用路徑僅版號 cache 更新。

## 驗證（本地，不等於實機）

- node --check artwork/ending/world/story-overlay/app 通過；結局 contain 幾何 393x221 置中。headless≠實機，實機直式未驗證；橫式未驗。
- 複測：設定重播結局（或 14/14 觸發）三段插畫字幕可見、片尾經文可見、回地圖正常；直式前往五根五力群島/念覺支峰/航行無白塊小貓可見；mainland 五站、序章/電車、閱讀器不回歸；橫式快速回歸結局＋地圖。

## 待修（本次未處理，實機清單）

地圖接縫錯位（7→8 垂直接縫、沙海水平模糊帶）、小貓被竹屋/提示遮、尋路第14本卡住需微調、插圖標籤空白框、經文邊字被翻頁鈕遮、最後一幕版式（第7本總結窄、第11本完成鈕被遮）、書名不一致（第7/8/14本）、書架小貓徽章誤標、城池初載綠底。

---

# 2026-12-21｜閱讀器直式 fix18：第14幕標題中段遮字（CSS 覆寫根因）

接續 main（PR #218–#233 已合併部署，版號 ios-portrait-fix17-20261221-20）。2026-12-21 19:29–19:32 iPhone 直式 vp=393x793：fix17 後第14幕三種進入標題在畫面中段遮一行內文；debug idx=50 sumTop=0 clientH=611 scrollH=921 titleOff=229 titleRel=229 docTop=0 guard=on；首行/捲到底/不拉回/其他幕正常；捲動後 sumTop 讀數未即時更新。橫式未驗。

## 根因

- 不是插入位置：標題本就 prepend 為 #art-summary 第一個子元素。fix15 直式規則（justify-content:flex-start、padding 18px）被 INJECTED_CSS 後段基礎規則（同 specificity、同 !important、較晚出現：justify-content:center、padding-top 74px）靜默覆寫，fix15–17 從未真正生效。
- 幾何驗證：flex 置中溢出 (921-611)/2=155 + padding-top 74 = 229，與實機 titleOff=229 完全吻合；fix17 sticky top:0 在 offsetTop 229 處進入時停在中段並遮一行。

## 本次修改（僅直式條件，橫式版面不變）

- reader.js INJECTED_CSS 直式：summary 容器與標題選擇器提高 specificity（html body...page.summary-scene），justify flex-start 與 padding 18px 真正生效，標題 offsetTop 應約 18。
- 移除 fix17 sticky 置頂（改 static，標題 order:-1），不再遮內文；JS 強制標題為 #art-summary firstElementChild。
- debug 讀數每 300ms 即時刷新（僅 ?debug=1）。
- 版號 ios-portrait-fix18-20261221-21 統一全部入口頁與 import。共用路徑僅版號 cache 更新。

## 驗證（本地，不等於實機）

- node --check reader.js 通過；幾何模擬如上。headless≠實機，實機直式未驗證；橫式未驗。
- 複測（帶 ?debug=1）：第14幕三種進入標題在頂部不遮內文、titleOff≈18、首行完整、捲到底末行完整、捲動 sumTop 即時變化；第2本第1幕、第3本第1幕、插圖/地圖/進度不回歸；橫式快速回歸。

---

# 2026-12-21｜閱讀器直式 fix17：第2本第14幕標題 sticky 置頂＋進入守護＋debug 讀數

接續 main（PR #218–#232 已合併部署，版號 ios-portrait-fix16-20261221-19）。2026-12-21 18:21–18:25 iPhone 直式 vp=393x793：fix16 後第14幕三種進入標題仍在可視區上方須上捲，等待數秒未自動校正；捲到底/不拉回/其他幕正常。橫式未驗。

## 診斷（fix16 為何未生效）

- 內頁 showPage() 每次 render 都 `artSummary.replaceChildren(...)` 清掉已插入標題並 `artSummary.scrollTop=0`，之後 syncFromIframe 才重新插入標題；fix16 的 overflow-anchor:none＋插入時一次性重置（即時/rAF/60/250ms）實機仍未把標題留在可視區，等待數秒也未校正，表示位移發生在 250ms 之後（晚到版面/字體/圖片）或重置路徑被跳過。
- 跳過路徑確認存在：標題插入與重置都在 `!existingTitle` 條件內，標題已存在時整段不執行、從不重置。dataset 標記在 #art-summary 元素上跨幕保留，以 pos.index 區分，本身無誤。
- 實際捲動容器確認是 #art-summary（fixed inset:0、overflow-y:auto，內頁與注入 CSS 一致），非 window/iframe document。

## 本次修改（僅直式條件，橫式版面不變）

- reader.js INJECTED_CSS 直式：summary 標題改 position:sticky top:0 置頂（半透明深底＋圓角），不論容器 scrollTop 為何，進入時標題都在可視區頂部；捲動時標題常駐頂部，內文在其下捲動。
- reader.js：進入守護 startSummaryTopGuard——進入 summary 幕後 2.5 秒內每 50ms 把 #art-summary.scrollTop 歸零，使用者 touch/pointer/wheel 即停止，不與正常捲動對抗；標題已存在路徑也啟動（fix16 跳過路徑補上）。
- reader.js：?debug=1 時外層顯示讀數（idx、summary scrollTop/clientHeight/scrollHeight、標題 offsetTop/相對頂距、document scrollTop、dataset 標記、守護狀態），正常玩家無影響，供下輪實機判讀。
- 版號 ios-portrait-fix17-20261221-20 統一全部入口頁與 import。共用路徑僅版號 cache 更新；CSS/JS 皆直式條件（debug 讀數僅 ?debug=1），橫式不套用。

## 驗證（本地，不等於實機）

- node --check reader.js 通過。headless≠實機，實機直式未驗證；橫式未驗。
- 複測（帶 ?debug=1）：第2本第14幕三種進入標題在可視區頂部、首行完整不需上捲、捲到底末行完整、捲動後不被拉回、debug 讀數 sumTop/titleRel 合理；第2本第1幕、第3本第1幕、插圖/地圖/進度不回歸；橫式快速回歸文字頁＋插圖頁＋地圖。

---

# 2026-12-21｜閱讀器直式 fix16：第2本第14幕標題進入時在可視區頂部

接續 main（PR #218–#231 已合併部署，版號 ios-portrait-fix15-20261221-18）。2026-12-21 18:12–18:16 iPhone 直式 vp=393x793：fix15 後第14幕三種進入首行完整、捲到底末行完整（已修好勿回歸），但標題在可視區上方、必須上捲才見；其他幕/插圖/地圖/進度正常。橫式未驗。

## 根因

- 標題插入 #art-summary 首行上方時，瀏覽器 scroll anchoring 為保持原可視內容位置，把 scrollTop 下推約標題高＋間距（18 padding＋28 標題＋14 margin ≈ 60px），正好把標題推出可視區、首行貼頂，與實機一致。
- 標題插入可能落在場景切換後的下一次 sync（#art-summary 較晚出現），此時 isNewTextScene 已為 false，fix14/15 的捲動重置不再執行，位移保留。

## 本次修改（僅直式條件，橫式版面不變）

- reader.js INJECTED_CSS 直式 media query：.summary-scene #art-summary 加 overflow-anchor:none，插入標題不再觸發錨定下推。
- reader.js syncFromIframe（直式 gate 內）：標題插入/搬移進 #art-summary 時（或該幕尚未重置過，以 dataset 標記每幕一次）強制 summaryEl.scrollTop=0，含 rAF×2＋60ms＋250ms 延遲重置，涵蓋版面/字體晚到造成的再次位移；標記後一般 sync 不再重置，不干擾使用者後續捲動。
- 版號 ios-portrait-fix16-20261221-19 統一全部入口頁與 import。共用路徑僅版號 cache 更新；CSS/JS 皆直式條件，橫式不套用。

## 驗證（本地，不等於實機）

- node --check 全部 game_antigravity JS 通過；幾何模擬位移量約 60px 與實機「標題在上方、首行貼頂」一致，overflow-anchor:none＋插入後歸零使進入時 scrollTop=0、標題距 frame 頂 18px 可見。headless≠實機，實機直式未驗證；橫式未驗。
- 複測：第2本第14幕三種進入（續讀/選單跳入/第13幕下一頁）標題在可視區頂部、首行完整不需上捲、捲到底末行完整、捲動後不被拉回頂部；第2本第1幕、第3本第1幕、插圖/地圖/進度不回歸；橫式快速回歸文字頁＋插圖頁＋地圖。

---

# 2026-12-21｜閱讀器直式 fix15：第2本第14幕 summary-scene 標題與首行

接續 main（PR #218–#230 已合併部署，版號 ios-portrait-fix14-20261221-17）。2026-12-21 18:02–18:05 iPhone 直式 vp=393x793：fix14 後第2本第1幕、第3本第1幕標題/底部漸層/捲到底全過，插圖/地圖/進度正常；剩第2本第14幕「星空總結・五受陰與放下」標題不可見（上捲到頂仍未見），續讀/選單跳入/第13幕下一頁三種進入首行都在畫面上方、第二行半行，手動上捲首行才完整，底部/捲到底/星空背景正常。橫式未驗。

## 根因（第14幕特殊性）

- 第14幕是 `.page.summary-scene`（星空全幅總結 overlay），`isIllustratedPage()` 分類為文字頁（data-illustrated=false），故 fix12–14 直式文字頁路徑有套用；但其版面與一般文字頁不同：`.scene`/`#art-frame`/`#art-summary` 皆 position:fixed inset:0，捲動容器是 `#art-summary` 本身（overflow-y:auto），不是 window。
- 標題不可見：fix14 把 `.ag-scene-title` prepend 到 `.scene`，被 fixed 的 art-frame 與 #art-summary（z-index 5）蓋住。
- 首行被裁：`#art-summary` 基礎樣式 display:flex column + justify-content:center，內容高於 frame 時上下溢出、頂部在 scrollTop=0 不可達；且 fix14 捲動重置只捲 window/document，沒重置 #art-summary.scrollTop，進入時保留舊捲動位置。

## 本次修改（僅直式條件，橫式版面不變）

- reader.js INJECTED_CSS 直式 media query：`.summary-scene #art-summary` 改 justify-content:flex-start、padding 18px/max(56px,11vw)/56px（frame 已在安全區，不需基礎樣式的 74px 頂距）；標題寬度對齊內文 740px。
- reader.js syncFromIframe（直式 gate 內）：summary-scene 標題改插入 `#art-summary`（含搬移舊位置的標題）；捲動重置加 `summaryEl.scrollTop=0`。
- 版號 ios-portrait-fix15-20261221-18 統一全部入口頁與 import。共用路徑僅版號 cache 更新；橫式不套用上述 CSS/JS（matchMedia 直式 gate），版面與行為不變。

## 驗證（本地，不等於實機）

- node --check 全部異動 JS 通過；幾何模擬：frame 高約 611px、內容約 760px 時置中溢出頂部裁約 74px（首行+標題不可達），改 flex-start 後頂距 18px、標題與首行可見、捲動範圍約 223px。headless≠實機，實機直式未驗證；橫式未驗。
- 複測：第2本第14幕三種進入（續讀/選單跳入/第13幕下一頁）標題可見、首行完整不需上捲、捲到底末行完整；第2本第1幕、第3本第1幕、插圖/地圖/進度不回歸；橫式快速回歸文字頁＋插圖頁＋地圖。

---

# 2026-12-21｜閱讀器直式細節 fix14：幕標題可見、底部漸層、換幕捲動重置時機

接續 main（PR #218–#229 已合併部署，版號 ios-portrait-fix13-20261221-16）。2026-12-21 17:46–17:49 iPhone 直式 vp=393x793：文字區約八成高、無大黑區、捲到底末行完整、頂部不重疊、書架版號正確（已修好勿回歸）；剩第2本第1幕/第3本第1幕初始最下行半行被卡片邊裁切、幕標題（如「我是誰？」「星空總結」）畫面未顯示、第2本第14幕進入首行上半被裁需上捲。橫式裝置無法切換未驗。

## 本次修改（僅直式條件，橫式版面不變）

- reader.js INJECTED_CSS 直式 media query：文字頁 #page-title/.ag-scene-title 顯示於頂部（置中粗體）；body::after 底部 40px 漸層取代硬半行裁切，作捲動提示，pointer-events none。
- reader.js syncFromIframe：直式文字頁若無既有標題，以 page-select 選項文字（去編號）建立 .ag-scene-title 插入 scene 頂部；建立的標題在橫式 CSS display:none。換幕捲動重置改在版面 class 套用後執行並 rAF×2＋60ms 重置，避免版面位移後首行被裁。捲動重置與標題建立皆以 matchMedia 直式條件 gate，橫式不執行。
- 版號 ios-portrait-fix14-20261221-17 統一全部入口頁與 import。
- 共用路徑：僅版號 cache 更新（橫式載入新檔，內容除直式規則外相同）。

## 驗證（本地，不等於實機）

- node --check reader.js 通過。headless≠實機，實機直式未驗證；橫式未驗（裝置無法切換），版面改動僅直式 media query。
- 複測：第2本第1/14幕、第3本第1幕標題可見、初始底部漸層非硬裁、捲到底末行完整、第14幕首行完整；插圖頁/地圖/進度不回歸；橫式快速回歸文字頁＋插圖頁＋地圖。

---

# 2026-12-21｜閱讀器直式 fix13：iframe 明確高度＋版號傳播修復（PR #228 後實機條狀裁切）

接續 main（PR #218–#228 已合併部署，版號 ios-portrait-fix12-20261221-15）。地圖五站無白、序章/電車、尋路、半島交界小貓、城池、第1–5本已實機通過，勿回歸。2026-12-21 17:20–17:29 iPhone 直式 vp=393x793：書架重溫 reader URL 仍 fix11-14（版號傳播漏書架）；手動 fix12 URL 第2本第1/14幕、第3本第1幕文字卡只剩上段條狀可視區、下方大片黑、最下行被裁切邊切斷、標題看不到、第3本捲到底末行不可達；插圖頁橫向滿寬只佔中段上下留白；地圖/進度正常。

## 根因

- iframe 是 replaced element：fix12 的 top+bottom+height:auto 不會拉伸，只保留 intrinsic 高度 150px，文字頁被壓成條狀，下方黑區是 frame 外的 body 底色，捲動範圍與可視高不一致使末行不可達、標題被裁。
- 版號傳播：app.js/reader.js/shelf.js import reader-host.js 的 ?v= 一直是 singleton-store-20261220-2，READER_CACHE_VERSION 更新從未傳播到書架/地圖入口，書架重溫因此開舊版 reader。
- 插圖頁中段留白：16:9 圖 contain 於直式視口的既有設計（完整不裁切，ambient 模糊填邊），非 fix12 引入；本次不改。

## 本次修改

- `reader.css` 直式文字頁 frame：明確 height=calc(100dvh - top 偏移 - 92px - safe-bottom) !important、bottom auto、min-height 0 !important。393x793 模擬：safe 0/0 高611、safe 47/34 高552。
- 版號統一 ios-portrait-fix14-20261221-17：全部入口頁＋reader-host.js import ?v=（app/reader/shelf）＋shelf.html 的 shelf.js ?v= 同步更新，READER_CACHE_VERSION 同版號。

## 驗證（本地，不等於實機）

- node --check 全部異動 JS 通過；幾何模擬如上。headless≠實機，實機直式未驗證。
- 複測：書架重溫 reader URL 應為 fix13-16；第2本第1/14幕、第3本第1幕標題可見、文字區約550–610px、初始末行不被裁、捲到底末行可達；插圖頁、地圖/序章/第1–5本不回歸。
- 橫式快速回歸：閱讀器文字頁＋插圖頁＋地圖各看一眼，版面與行為應與修復前相同。

## 橫式影響範圍（2026-12-21 Tsai 確認）

- 本次 fix13 版面改動僅 reader.css `@media (max-width:719px) and (orientation:portrait)` 內文字頁 frame，橫式不套用、版面不變。
- 共用路徑（橫式也會走，屬行為修正非版面變更）：版號傳播（cache ?v= 更新，橫式只會載入新版檔案，內容除直式規則外相同）；歷次共用修正含換幕捲回頂部（文字幕新幕從標題開始，橫式同）、reader ambient 插入修正（第5–14本載入）、尋路 recoverIfTrapped、對話 CTA 冷卻。地圖 viewport canvas/cull/隱藏 scenery、過場 canvas 皆直式條件，橫式走原路徑。

---

# 2026-12-21｜閱讀器直式遮字 fix12：iframe 縮進安全區（PR #227 後實機仍遮）

接續 main（PR #218–#227 已合併部署，版號 ios-portrait-fix11-20261221-14）。地圖五站無白、序章/電車、尋路、半島交界小貓、城池、第1–5本已實機通過，勿回歸。2026-12-21 17:11–17:13 iPhone 直式 vp=393x793 書架重溫：PR #227 後第2本第1幕初始末行仍被「2%・剩9分/自動播放」遮、捲到底完整、捲動頂部與回到地圖重疊；第2本第14幕捲到絕對底末行仍被「96%・剩3分」遮、標題未出現；第3本第1幕初始底部多行被遮、捲到底完整、頂部重疊。

## 根因

- PR #227 的 INJECTED_CSS 有套用（捲到底多數完整證明 padding 生效），但長文比視口高時，初始與捲動中段的文字必然流經全高 iframe 底部，外層固定 eta/自動播放疊在其上，iframe 內 padding 只救捲動終點，救不了初始/中段。頂部同理流經 topbar 下。
- 第14幕捲到底仍遮：flex 容器 bottom padding 在 Safari 可能被裁切，且換幕未重置捲動位置使標題消失。

## 本次修改

- `reader.css`：直式手機文字頁（body[data-illustrated="false"]）iframe 本身縮進安全區：top=max(22,safe-top)+68px（topbar 底+6）、bottom=92+safe-bottom（eta 頂距底81+11間距），height auto。插圖頁維持滿版。
- `reader.js` INJECTED_CSS 直式文字頁：內層 padding 改 16/24px 呼吸間距、scroll-padding 12/24、.page margin-bottom 24px 保捲到底間距（不用容器 padding）。
- `reader.js` syncFromIframe：換到新文字幕時 iframe 捲回頂部，標題不再消失。
- 版號 ios-portrait-fix12-20261221-15 更新全部入口頁。

## 驗證（本地，不等於實機）

- node --check reader.js 通過；393x793 幾何模擬：safe 0/0 時 frame top90/bottom92/高611，eta 間距11px；safe 47/34 時 frame top115/bottom126/高552。headless≠實機，實機直式未驗證。
- 複測：第2本第1/14幕、第3本第1幕初始末行不被遮、捲到底末行完整、捲動頂部不與回到地圖重疊、第14幕標題出現；插圖頁滿版、地圖/序章/第1–5本不回歸。

---

# 2026-12-21｜閱讀器直式長文底部遮字：文字頁留白對照控制列實際高度

接續 main（PR #218–#226 已合併部署，版號 ios-portrait-fix10-20261221-13）。地圖五站無白、序章/電車、尋路、半島交界小貓、城池、第1–5本已實機通過，勿回歸。剩第2本《五陰》第1/14幕、第3本《六處》第1幕長文頁初始底部被「%・剩分/自動播放」遮、卡片下緣超出畫面，捲動後頂部與回到地圖重疊。

## 根因（對照實際高度，非只加留白）

- 長文頁在 iframe 文字頁（ag-inner-text-page），與 scripture band 128px 留白無關；main.reader 直式底部 padding 只有 72px。
- 外層控制列：自動播放 bottom12+高44＝頂緣距底 56px；eta（%・剩分）bottom60+高約21＝頂緣距底約81px。72px 留白使卡片底緣落在 eta/自動播放之下被遮（393x793：eta 頂 y≈712、舊卡底 y=721 重疊）。
- page margin:auto 0 在 flex column 內容超高時上下溢出；捲動容器無 scroll-padding，捲動後頂部鑽到固定 topbar 下。

## 本次修改

- reader.js INJECTED_CSS 直式文字頁：底部 padding 72→104px（卡底 y=689，距 eta 頂 23px）；body scroll-padding-top/bottom 對齊 topbar 與控制列；page margin 改 0 auto 防上下溢出。
- 版號 ios-portrait-fix11-20261221-14 更新全部入口頁。

## 驗證（本地，不等於實機）

- node --check reader.js 通過；393x793 幾何模擬卡底與控制列間距 23px。headless≠實機，實機直式未驗證。
- 複測：第2本第1/14幕、第3本第1幕初始末行不被遮、捲到底末行完整、捲動頂部不與回到地圖重疊；地圖/序章/第1–5本不回歸。

---

# 2026-12-21｜PR #225 後地圖白仍在：直式隱藏 scenery/occluder DOM 層、debug 凍結修復

接續 `main`（PR #218–#225 已合併部署，版號 `ios-portrait-fix9-20261221-12`）。2026-12-21 13:15–13:38 iPhone 直式：序章/電車、尋路回收、八正道半島交界小貓進出可見、城池、第 1–5 本 5/14 皆正常；地圖法輪左約 41% 純白、五陰下方約 55% 純白、六處完整、輪庭幾乎整屏純白、八正道完整；vpCanvas=1 vpSample 有色。勿回歸上述已修好項目。

## 診斷

- 幾何模擬：wisdom piece 與各站鏡頭交集目的矩形為 0,0 393x793 全覆蓋視口，canvas 繪製座標無誤、中心取樣有色。白在 canvas 之上：`.continuous-scenery-plate` img 與 `.continuous-occluder` 在巨大 transformed 圖層樹內未繪製露白，蓋住 canvas。
- debug 凍結：第 1 本回地圖 URL 變 index.html#map 遺失 debug 參數，world.js 每幀重查參數故停止更新。改為 latch `window.__agDebug`。
- 閱讀器第 2/3 本首頁末行仍被自動播放/進度覆蓋：直式 scripture band 底部留白 86→128px。

## 本次修改

- `game_antigravity/styles.css`：直式手機隱藏 `.continuous-scenery-plate` 與 `.continuous-occluder`（canvas 已含 mainland 繪畫；peninsula DOM piece 保留，八正道勿回歸）。
- `game25D/continuous/artwork.js`：debug 新增 vpSamples（左/右/上/下像素）、vpRects（目的矩形）、vpDraws 累計。
- `game_antigravity/world.js`：debug latch；新增 atL/atB elementsFromPoint 鏈取樣。
- `game_antigravity/reader.css`：直式底部留白加大。
- 版號 `ios-portrait-fix10-20261221-13` 更新全部入口頁。

## 驗證（本地，不等於實機通過）

- `node --check` artwork.js/world.js 通過；逐站幾何模擬 canvas 全覆蓋。headless≠實機，實機直式未驗證。
- 若仍白：看 vpSamples 四邊是否透明（來源圖 alpha 洞）、atL/atB 覆蓋鏈是哪個元素；下一步 canvas 填海洋底色或來源圖換不透明版。

## 實機複測清單（合併部署後，iPhone 直式 `?debug=1`）

1. 法輪/五陰/六處/輪庭/八正道/城池無純白，記錄 vpSamples/vpRects/atL/atB，debug 回地圖後仍即時更新。
2. 序章/電車、尋路、半島交界小貓、第 1–5 本不回歸；第 2/3 本末行不被遮。

---

# 2026-12-21｜PR #224 後尋路阻塞：清除進度後貓困在已關閉 gate 的驛站平台

接續 `main`（PR #218–#224 已合併部署，版號 `ios-portrait-fix8-20261221-11`）。2026-12-21 11:50–12:30 iPhone 直式：出生/法輪涼亭地圖無白條（vpCanvas=1、vpSample 有色）、城池正常、第 1–5 本 5/14；但自動尋路在平台反覆失敗（toast 路窄、搖桿/WASD 無法下台階），五陰/六處/輪庭/八正道地圖實景未驗。勿回歸：序章/電車插圖、viewport canvas 地圖、第 1–5 本。

## 根因與證據（模擬定案，非 PR #224 造成）

- 實機 footAtlas=10972,3033 正是八正道驛站（path_station）interaction pixel（10972.5,3032.5），不是出生點（entry atlas 10210,3095）。上一輪停在驛站存了位置；清除進度（resetJourney）不清位置、world.refreshProgress 不搬貓，驛站 gate 關閉後該點 `isWalkable=false`。
- Node 模擬（terrain+navigation 同參數）：出生點到五站 plan 皆成功、八方向移動皆可；驛站點在進度 0–3（gate 關）時到五站 plan 全 NULL、八方向移動距離全 0；進度 4（gate 開）全成功。與實機完全吻合。

## 本次修改

- `game_antigravity/world.js`：新增 `recoverIfTrapped()`——目前位置不可走時先找 2.6 內最近可走點，找不到回收到 entry 並存檔；在 `refreshProgress()`（清除/進度變更後）與 `beginWalkToPoint()`（自動尋路前）呼叫。
- debug 專用站點跳轉：`?debug=1&station=<landmarkId>` 直接出生在該站 interaction 點（正常玩家無影響；此模式下不回收，方便驗地圖實景）。
- `game_antigravity/reader.css`：直式 scripture band 底部留白 18px→64px+safe，避免自動播放按鈕遮住末行（第 3/5 本小瑕疵）。
- 版號 `ios-portrait-fix9-20261221-12` 更新全部入口頁（含 reader.css 引用）。

## 驗證（本地，不等於實機通過）

- `node --check` world.js 通過；尋路模擬：出生點→五站 plan 成功、驛站被困重現、gate 開後成功。headless≠實機，實機直式未驗證。

## 實機複測清單（合併部署後，iPhone 直式，建議 `?debug=1`）

1. 清除進度後從出生/法輪按前往下一站，應自動沿路抵達五陰，依序完成第 1–5 本。
2. 各站地圖無純白（或用 `?debug=1&station=aggregates_lake` 等逐站跳轉看實景，記錄 vpCanvas/vpSample）。
3. 序章/電車、城池不回歸；第 3/5 本底部文字不被自動播放遮住。

---

# 2026-12-21｜PR #223 實機地圖仍白：visTiles=2 幾何正確、直式改單一 viewport canvas 繪製地圖

接續 `main`（PR #218–#223 已合併部署，版號 `ios-portrait-fix7-20261221-10`）。2026-12-21 11:21–11:40 iPhone 直式（vp 393×793，`?debug=1`）：法輪左 1/3 純白、五陰湖大半純白、輪庭近乎全白；六處抵達一度填滿、八正道抵達填滿；debug tiles=70 canvasTiles=70 visTiles=2 visPieces=2[wisdom,peninsula] cull hidden=95/118 camAtlas=9988,2418。已修好勿回歸：序章/電車插圖、第 1–5 本、城池/八正道滿版。

## 根因與證據（重新檢視）

- **visTiles=2 不是判定錯誤**：wisdom piece atlas (9397.5,2251.25) 2455×1001.25，鏡頭 atlas (9988,2418)、視口 atlas 414×835，512px tile 只有 1 欄×2 列與視口相交且正好全覆蓋，模擬 visTiles=2 與實機一致。tile 幾何與可見計數都正確，白是 canvas tile 在巨大 transformed 圖層樹（11920×5100 world）內未被 iOS 繪製，露白蓋住 stage 海洋藍。
- 過場證明單一 viewport 尺寸 DPR1 canvas 可繪製；地圖比照辦理。

## 本次修改

- `game25D/continuous/artwork.js`：直式手機 mainland piece 不再建 70 個 canvas tile，改註冊到單一 viewport canvas（DPR1、393×793、stage 內 world 之下、pointer-events none），`update()` 依鏡頭把相交 piece 裁切 drawImage 到畫布；DOM piece 隱藏移除白層。peninsula/northsea 維持原 DOM（八正道已滿版勿回歸）。debug 新增 vpCanvasDrawn/vpCanvasSample（中心像素）/vpCanvasAt。
- `game_antigravity/world.js`：debug 新增 vpCanvas、vpSample、即時時間戳 t（確認 debug 即時更新）。
- 版號 `ios-portrait-fix8-20261221-11` 更新全部入口頁。

## 驗證（本地，不等於實機通過）

- 異動 JS `node --check` 通過；幾何模擬 visTiles=2 正確、canvas 交集全覆蓋視口。headless 無法重現 iOS 合成，實機未驗證。
- 若仍白：看 vpCanvas/vpSample——sample 有色但畫面白＝canvas 被上層蓋，查 scenery/occluder 白層；vpCanvas=0＝update 未呼叫或 piece 未註冊。

## 實機複測清單（合併部署後，iPhone 直式，建議 `?debug=1`）

1. 序章/電車不回歸。2. 法輪、五陰、六處、輪庭、城池、八正道無純白，記錄 vpCanvas/vpSample。3. 第 1–5 本進度與回歸項。

---

# 2026-12-21｜PR #222 過場已修好、地圖白條仍在：直式 tile 改 canvas 裁切繪製

接續 `main`（PR #218–#222 已合併部署，版號 `ios-portrait-fix6-20261221-9`）。2026-12-21 09:06–09:26 iPhone 直式（vp 393×793，`?debug=1`）：序章／電車滿版插圖已修好（勿回歸）；地圖法輪左約 1/3 純白、五陰湖上下左大片白、輪庭幾乎整片白，六處到站滿版、八正道／城池滿版；debug 各站 scale=0.950 x=-9490 y=-2297 cull hidden=95/118 tiles=70 visPieces=2 pieceImgs 全 true。第 1–5 本 5/14、載入正常。

## 根因與證據（重新檢視）

- 第 1–5 站（法輪／五陰／六處／輪庭／八正道）全部屬 wisdom region（`game25D/wisdom/routes.js`），同一 piece（atlas 9397.5,2251.25，2455×1001.25）。debug x/y 各站相同是鏡頭都在 wisdom 內、非 debug 凍結；模擬 margin 600 cull 在該鏡頭可見 piece 正是 wisdom＋peninsula-wisdom 共 2 個，與 visPieces=2 吻合，cull 未漏算。
- fix5 的 512px tile 是 `background-position` 切片，仍引用整幅 2455px 背景圖；WebKit 可能以整圖 raster 背景再裁切，iOS 未繪製即露白——與「tiles=70、圖全載入、白站與滿版站並存」吻合。過場改單一 canvas 後出圖，證明小 canvas backing 可繪製。

## 本次修改

- `game25D/continuous/artwork.js`：直式手機 mainland tile 改 canvas 裁切繪製（backing 512×2=1024px 上限，`drawImage` 只畫該 tile 來源區），無已解碼圖時才退回 background tile；debug 新增 canvasTiles。
- `game_antigravity/styles.css`：直式 `.continuous-art` 背景改透明（11920×5100 根元素不自繪圖層，未繪區露 stage 海洋）；tile 透明底。
- `game_antigravity/world.js`：debug 新增即時 camAtlas、footAtlas、region、可見 piece 名稱、visTiles、canvasTiles。
- 版號 `ios-portrait-fix7-20261221-10` 更新全部入口頁。

## 驗證（本地，不等於實機通過）

- 異動 JS `node --check` 通過；wisdom tile 幾何模擬：364 個鏡頭位置掃描、視口∩piece 取樣未覆蓋 0；canvas backing 最大 1024px。headless 無法重現 iOS 合成，實機未驗證。
- 若仍白：看 debug visTiles/canvasTiles 與白區是否對應 occluder/scenery 圖層，下一步把 occluder/scenery 大圖層同法 canvas 切分或直式停用 occluder。

## 實機複測清單（合併部署後，iPhone 直式，建議 `?debug=1`）

1. 序章／電車插圖不回歸。
2. 法輪、五陰、六處、輪庭、城池、八正道：無純白；記錄 visTiles、canvasTiles、visPieces 名稱、footAtlas。
3. 第 1–5 本進度；回歸閱讀器、《心經》、設定／自動播放、首次載入。

---

# 2026-12-21｜PR #221 實機仍黑／白：過場單一 canvas 圖層、地圖恢復單一 cull 系統

接續 `main`（PR #218–#221 已合併部署，版號 `ios-portrait-fix5-20261221-8`）。2026-12-21 08:33–08:58 iPhone 直式全程（vp 393×793，`?debug=1`，環境正常未變橫式）：序章／電車截圖仍黑，但 debug 證明 canvas 已畫出（gate=true、draws=6、sample 序章 128,113,63,255／電車 253,224,202,255、decode=decoded、img/canvas 皆 visible、rect 全屏）。地圖 tiles=70、pieceImgs 全 true、cull hidden=0/118；六處瀑布與八正道驛站滿版無白（tile 有效），法輪左約 1/3 純白直條、五陰湖下方大半純白、輪庭幾乎整片純白。勿回歸：第 1–5 本 5/14、第 5 本載入、假失敗未再現、首次載入未逾時、無閃退。

## 根因與證據（重新檢視）

- **過場黑**：canvas 像素為真實圖色、scrim 漸層最高 0.8 蓋不黑、無其他全屏覆蓋層（z-index 盤點完成）。剩 img＋canvas＋scrim＋跑馬燈多層全屏疊加時 iOS 合成層未呈現底層。修法改為單一圖層定案。
- **地圖白**：tile 幾何逐 piece 模擬正確（mainland sourceRect.left=0，tile 覆蓋精確，fjord/sandsea/effort/bamboo 各 15、wisdom 10，共 70）。白站與滿版站並存、圖全載入，指向 fix4 起「強制全部 118 piece 可見」使圖層樹過大、iOS 丟棄部分 tile；六處（bamboo）／八正道（peninsula）後到時已繪製。cull A/B 已定案：全顯示有害。

## 本次修改

- `game_antigravity/cutscenes.js`：直式手機 scrim 漸層直接畫進 canvas，paint 後移除 scrim 元素並 `img display:none`（decode 已 settle，不卡 gate），canvas DPR 降為 1（393×793），只剩 canvas＋文字＋footer 三層；debug 新增 `chain=`（elementsFromPoint 鏈）。
- `game_antigravity/styles.css`：canvas z-index 0→1（原 scrim 層，文字 viewport z2 之下）；移除直式 `.continuous-piece{visibility:visible !important}` 強制全顯示。
- `game_antigravity/world.js`：直式 cull 恢復啟用（margin 600，抵達／回地圖 forceMapRepaint 重算），debug 新增 visPieces。
- `game25D/continuous/artwork.js`：直式手機停用自身 piece cull，world.js 為唯一 cull 系統，雙系統不再互打。
- 版號 `ios-portrait-fix6-20261221-9` 更新全部入口頁（index/shelf/reader/app/reader-host/story-overlay/world import）。

## 驗證（本地，不等於實機通過）

- 異動 JS `node --check` 通過；cull 幾何模擬（wisdom 鏡頭 x=-9489 y=-2297 scale 0.95 margin 600）僅 wisdom piece 可見、其餘 mainland 隱藏，圖層數大幅下降。headless 無法重現 iOS 合成，實機未驗證。
- 若仍黑：chain 看 canvas 上方元素；下一步 canvas 改 CSS background 或拆半。若仍白：看 visPieces 與白站對應；下一步 scenery/occluder 圖層納入 cull 或 tile 降 384px。

## 實機複測清單（合併部署後，iPhone 直式，建議 `?debug=1`）

1. 清除進度：序章／電車是否有插圖（記錄 sample/chain）。
2. 法輪、五陰、六處、輪庭、城池、八正道：無純白；記錄 visPieces、接縫、流暢度。
3. 第 1–5 本進度；第 1 本無假失敗。回歸：閱讀器、《心經》、設定／自動播放、首次載入。

---

# 2026-12-21｜PR #220 實機仍黑／白：過場 decode 競速逾時＋bitmap 重畫、地圖 mainland piece 切 512px tile

接續 `main`（PR #218／#219／#220 已合併部署，版號 `ios-portrait-fix4-20261221-7`）。2026-12-21 07:39–07:46 iPhone 直式（vp 393×793，`?debug=1`；中途瀏覽器換雲端橫式而停，六處／輪庭／城池／八正道與第 2–5 本未驗）：序章／電車仍黑，debug `complete=true natural=780x1688 current=cutscene-prologue-portrait.webp gate=false canvas=true 786x1586 img vis=hidden canvasVis=visible atPoint=ag-cutscene__line`——canvas 存在且 visible 但黑，且 gate 未轉 true（上輪會轉）。地圖白條在 cull 全停用（hidden=0/118）下仍存在：法輪左 0–31% 寬、19–93% 高純白，五陰湖大面積純白等 6 秒未補，stageBg 藍。勿回歸：第 1 本完成 1/14、假失敗覆蓋層未再現、首次地圖載入數秒完成、移動無卡死閃退。

## 根因與證據（新發現）

- **過場黑＋gate=false（時序確定）**：舊碼在 img `load` 事件就 `drawImage` 並把 img 設 `visibility:hidden`，之後才呼叫 `img.decode()`。iOS 上 load 可先於 decode 完成，未解碼 img 的 drawImage 畫出透明 canvas；且 img 已 complete（預熱快取）時不設 1200ms 安全計時器，decode() 若永不 settle，gate 永遠 false、跑馬燈不啟動——與實機 gate=false 完全吻合。圖檔線上 200（133,392 bytes），非載入失敗。
- **地圖白（排除 cull 後）**：cull hidden=0/118 仍白，排除雙重 cull。piece 內容是整幅 scene 尺寸 background（mainland 2088–2455×1001–1176 atlas px），scale 0.95×DPR3 單層 raster 寬約 7000px，iOS 未繪製。piece 圖在 mount 時已 `await image.decode()`，載入失敗可能性低（debug 新增取樣待實機確認）。

## 本次修改

- `game_antigravity/cutscenes.js`：canvas 改在 decode settle 後才畫，decode 與 900ms 逾時競速（逾時也畫）；優先 `createImageBitmap(img)` 來源，畫後 rAF 與 350ms 各重畫一次；不再隱藏 img（canvas 下方作 fallback，也避免 decode 卡住）；canvas 只在尺寸變更時 resize（避免清空）；gate 的 decode 競速 1000ms 逾時放行，安全計時器一律設定（1500ms）；debug 新增 `draws=`、`sample=`（canvas 中心像素 RGBA）、`decode=` 狀態。
- `game25D/continuous/artwork.js`：直式手機（portrait 且 ≤760px、非 map copy）mainland 大 piece 改以 512px `background-position` tile 呈現（每塊 raster 約 1459 device px，5 個 piece 共 70 個 tile div，幾何模擬覆蓋面積精確、無縫隙）；桌機／橫式／總覽圖維持單層。取捨：選切 tile 而非降 DPR，因降 DPR 會糊化全地圖且 transform 已含 scale；tile 代價是掛載時方向決定（橫式進地圖後轉直式不重切）與接縫可能微露。debug 經 `window.__agPieceDebug` 暴露 tiles 數與 piece 圖 complete/natural 取樣，`world.js` debug 面板顯示。
- 快取版號 `ios-portrait-fix5-20261221-8`：index、shelf、reader.html、app（cutscenes/world）、reader-host、story-overlay，及 world 對 artwork.js 的 import 版號。

## 驗證（本地，不等於實機通過）

- 異動 JS `node --check` 通過；tile 幾何模擬（5 piece）覆蓋面積精確、最大 raster 1459px。headless 無法重現 iOS 渲染，實機未驗證：過場 canvas 是否出圖（看 debug sample 是否非透明黑、draws、decode 狀態）、白條是否消失（看 tiles=70）、接縫、效能。
- 若仍黑：sample 若為不透明彩色但畫面黑＝canvas 圖層被丟，下一步 canvas 降 DPR 1 或拆上下兩半；sample 若透明＝draw 來源仍未解碼，改 fetch blob + createImageBitmap(blob)。若仍白：tiles 確認後下一步把 occluder/scenery 大圖層同法切 tile，或直式 scale 再降。若變卡：tile 改 768px 或只切 wisdom/fjord。

## 實機複測清單（合併部署後，iPhone 直式，建議 `?debug=1`）

1. 清除進度：序章／電車是否有插圖、跑馬燈是否捲動（記錄 debug draws/sample/decode/gate）。
2. 法輪左側、五陰湖、六處頂、輪庭、城池、八正道：無純白；抵達等 8 秒不點路面；記錄接縫與流暢度、debug tiles。
3. 第 1–5 本進度與主線即時更新；第 1 本無假失敗。
4. 回歸：閱讀器滿版、《心經》、設定／自動播放、完成判定、首次地圖載入時間。

---

# 2026-12-21｜PR #219 實機仍黑／白：過場改 canvas 呈現、直式停用雙重 cull、抵達強制重繪

接續 `main`（PR #218、#219 已合併部署，版號 `ios-portrait-fix3-20261221-6`）。2026-12-21 07:08–07:28 iPhone 直式（vp 393×793，`?debug=1`）實機：序章／電車仍近全黑，但 debug 證明圖已載入（complete=true、natural 780×1688、current 為直式 WebP、gate false→true）——非載入/decode 問題，是呈現層未繪製。地圖白條仍在（法輪左 x0–30% y21–92% 銳利垂直接縫、完成第 1 本回地圖仍在、點路面才補齊；五陰湖上/中/底大面積白等 8 秒未補；六處頂白帶；輪庭大面積白；城池與八正道驛站正常）；debug scale=0.950、stageBg=rgb(13,90,138) 藍底存在但白區未被覆蓋、cull hidden 91–100/118、x/y 各站幾乎不變。已通過勿回歸：第 1 本假失敗覆蓋層已修、第 1–5 本進度與第 5 本載入正常、首次地圖載入無逾時；接縫銳利可接受。

## 根因與證據（新發現）

- **雙重 cull 衝突（地圖白，關鍵）**：`world.js` `cullWorldElements` 與 `game25D/continuous/artwork.js` `update()`（經 `placeActor` 呼叫）同時對同一批 `.continuous-piece` 設定 `visibility`，margin 分別 600／300、觸發時機不同。且 `tick` 僅在移動中呼叫 `updateView/placeActor`，抵達停止後最終鏡頭位置從未重算 cull/artwork bounds——與「點路面（重新移動）才補齊」、debug x/y 不變吻合。白區為被隱藏或未重繪的 piece 蓋住藍底（stage 藍底存在）。
- **過場黑**：圖已 decode、CSS 未藏（opacity 1、z 0、scrim ≤0.8）、圖本身明亮（平均 RGB 約 156,117,56／234,186,138），屬 iOS 未繪製 img 圖層；前三輪改 decode 時機、單層、直式裁切皆未解。

## 本次修改

- `cutscenes.js`：過場圖改以 viewport 尺寸 canvas（DPR 上限 2）cover 繪製呈現，img 僅作載入/debug 來源、canvas 繪成後隱藏；resize 重繪。`?debug=1` 擴充 img/canvas computed style（opacity/visibility/display/z/rect/transform/clip/filter）與 `elementFromPoint` 結果。
- `styles.css`：過場期間一併 `display:none` 標題頁與 `#wisdom-stage`（釋放圖層預算）；直式手機 `.continuous-piece{visibility:visible !important}` 停用 artwork.js 的 cull，`.continuous-art` 底色改深海藍。
- `world.js`：直式手機（portrait 且寬 <650）停用自身 cull（全 118 塊顯示，A/B 定案；代價：圖層樹保留全部圖塊，記憶體/效能待實機觀察，若卡頓下一步改為只停用 artwork cull 或切小 piece）；新增 `forceMapRepaint()`（雙 rAF 重算 updateView+placeActor＋transform 0.01px nudge 強制 iOS 重光柵），於移動停止（抵達）、`refreshProgress`（回地圖）、`setInteractive` 時呼叫。
- 快取版號 `ios-portrait-fix4-20261221-7`：index、shelf、reader.html、app（cutscenes/world）、reader-host、story-overlay。

## 驗證（本地，不等於實機通過）

- 異動 JS `node --check` 通過；cull 座標模擬（393×793、scale 0.95）確認 bounds 計算本身無誤、停用後全塊可見。headless 無法重現 iOS 渲染，實機未驗證：過場 canvas 是否顯示、白條是否消失、停用 cull 效能、接縫。
- 若仍黑：debug 面板看 canvas=true 與 atPoint/computed 定案，下一步把 canvas 降 DPR 1 或拆上下兩半 canvas。若仍白：cull 已全停用，白即圖層未繪製，下一步切小 piece（2455px 寬分段）或改 piece 內容為分段 img。若變卡：恢復 world cull、只保留 CSS 停用 artwork cull 再測。

## 實機複測清單（合併部署後，iPhone 直式，建議 `?debug=1`）

1. 清除進度：序章／電車是否有插圖（記錄 debug canvas/atPoint）。
2. 法輪左側、五陰湖上下、六處頂、輪庭、城池：無純白；抵達後不點路面等 8 秒確認不需觸發才補齊；記錄流暢度。
3. 第 1 本首次進入無假失敗；第 1–5 本進度與主線即時更新。
4. 回歸：閱讀器滿版、《心經》、設定／自動播放、完成判定、首次地圖載入時間。

---

# 2026-12-21｜Muse 直式實機複測 PR #218 後仍黑／白：移除地圖 mask 大圖層陷阱、過場 async 解碼、閱讀器假失敗守門、?debug=1 診斷

接續 `main`（PR #218 已合併部署，版號 `ios-portrait-fix2-20261220-5`）。2026-12-21 06:39–06:56 iPhone 直式（786×1586 截圖像素）實機複測：序章與電車等 8+10 秒仍全黑（DOM 有直式圖元素）；地圖白條仍嚴重（法輪遺跡左側純白寬 0–31%、五陰湖僅中間高 23–44% 有圖、六處上方白帶 0–17%、十二因緣幾乎整屏白；城池與八正道驛站正常）；第 1 本首次進入出現「繪本載入失敗」覆蓋層但底層已載入、重載恢復，第 2–5 本正常；進度與首次地圖載入（約 5–15 秒未逾時）正常勿回歸。橫式先前已破關 14/14、第 5 本載入已修好。

## 根因與證據（重新檢視，不延伸舊理論）

- **圖檔存在**：線上 `game_antigravity/assets/cutscene-prologue-portrait.webp`（133,392 bytes）與 `cutscene-train-portrait.webp`（76,900 bytes）皆 HTTP 200；`assets/images/cutscenes/prologue_council_warm_storybook.png` 為 404（橫式備援慢的來源，非直式主圖）。CSS 無藏圖（opacity 1、z-index 0、scrim 最高 0.8 蓋不黑）。剩餘可疑點即 HANDOFF 上輪 A/B：`decoding:'sync'`＋`img.src` 在 append 前設定。
- **地圖白是哪一層**：`#wisdom-stage` 底色 `#0d5a8a !important`、`body` 深色，幾何露出應為深海藍；純白只能是蓋在 stage 之上的未繪製圖層。幾何：mainland piece 寬 2455 atlas px，直式 scale 0.95、DPR 3 時 raster 寬約 2455×0.95×3 ≈ 6996px，遠超 4096（先前只算高度 2853px）。`game25D/continuous/continuous.css` 的 `.continuous-piece.mainland-piece` 有 `mask-image`、`.continuous-piece`/`.continuous-seam` 有 `contain:paint`、`.continuous-art`（11600×5100）有 `overflow:hidden`——mask/contain 迫使整塊單一 offscreen surface，iOS 丟棄即整片白，範圍與實機白條（piece 邊界直切）吻合。cull 邊界計算正確、margin 600 不誤隱可見塊；clamp 已夾回 piece。
- **閱讀器假失敗**：`reader.js` iframe `load` 未排除初始 `about:blank`，且 setup 後段 throw 會把已渲染內容蓋上失敗覆蓋層。

## 本次修改

- `game_antigravity/styles.css`：直式手機（portrait 且 ≤760px）移除 `.continuous-piece`/`.continuous-seam` 的 `mask-image`/`contain`/`overflow:hidden` 與 `.continuous-art` 的 `overflow:hidden`（代價：piece 左右 26px 羽化邊消失，可能見接縫）；新增 `.ag-debug-panel` 與 `body.ag-debug` stage 紅框。
- `game_antigravity/cutscenes.js`：`decoding:'async'`，`img.src` 改 overlay append 後才設定（上輪 A/B 兩變因同時，實機若仍黑需拆開）；`?debug=1` 顯示 complete/naturalWidth/currentSrc/gate。
- `game_antigravity/world.js`：`?debug=1` 顯示 viewport/scale/x/y/cull hidden 數/stage 底色並加紅框，正常玩家無影響。
- `game_antigravity/reader.js`：忽略 about:blank／無繪本 DOM 的 load；catch 時若繪本已渲染只隱藏 loading，不顯示失敗覆蓋層。
- 快取版號 `ios-portrait-fix3-20261221-6`：index（styles+app）、shelf（styles）、reader.html（reader.js）、app（cutscenes/world）、reader-host、story-overlay（dialogue）。

## 驗證（本地，不等於實機通過）

- 異動 JS `node --check` 通過。headless 無法重現 iOS 渲染，實機未驗證：直式過場是否有圖、地圖白條是否消失、第 1 本假失敗是否消失、接縫是否可見。
- 若實機仍白：用 `?debug=1` 截圖（紅框內白＝圖層未繪製；cull hidden 數與 scale/x/y 對照 piece 邊界），下一步把 piece 切小塊或改用 `<img>` 分段；若過場仍黑：debug 面板看 complete/natural，拆 A/B 單變因（只 async 或只 append 後 src），再考慮 CSS background-image 底層。

## 實機複測清單（合併部署後，iPhone 直式，建議加 ?debug=1 截圖）

1. 清除進度：序章／電車等 5 秒以上是否有插圖（debug 面板數值一併記錄）。
2. 法輪遺跡左側、五陰湖上下、六處上方、十二因緣、城池：無純白條；記錄接縫與深海藍範圍。
3. 第 1 本首次進入無假失敗覆蓋層；第 1–5 本進度與主線即時更新。
4. 回歸：閱讀器滿版、《心經》、設定／自動播放、完成判定、首次地圖載入時間。

---

# 2026-12-20｜Muse 直式實機複測後修復：第5本起載入失敗、過場全黑觸發源、地圖 clamp 順序、對話 overshoot

接續 `main`（`a1bcfdd`，PR #217）。背景：PR #216/#217 合併部署後，Muse 以實體 iPhone 直式（786×1586）複測仍見：(1) 序章／電車過場全黑（等 16 秒不恢復）；(2) 地圖邊緣純白空條＋圖塊錯位（法輪遺跡左側約三成、五陰湖上下、六處上方、十二因緣周圍，且非深海藍保底）；(3) 新阻斷：第 5 本《八正道與十善業道》顯示「繪本載入失敗，請返回旅程」，停在 4/14；(4) 連點「接著看」overshoot 誤觸「重讀」。已正常勿回歸：完成判定 +1、主線即時更新、閱讀器滿版、《心經》未裁切、設定／自動播放。Tsai 授權 Muse 進 repo 自行修復並測試，合併由 Tsai 決定，合併部署後再以 iPhone 直式實機複測。

## 根因與證據（診斷先行，不假設圖層丟棄是全部）

- **第 5 本起載入失敗（確定，與 iOS/WebP 無關）**：`game_antigravity/reader.js` 的 `layoutInnerArtwork()` 建立 ambient 背景時用 `artFrame.parentNode.insertBefore(amb, wideArt || artFrame)`，假設 `#wide-art` 與 `#art-frame` 同 parent。第 5–14 本的 `book/index.html` 是 `#wide-art` 在 `.scene` 下、`#art-frame` 包在 `#image-stage` 內，`insertBefore` 參照節點不在同一 parent → throw `NotFoundError`，被 iframe load 的 catch 攔成「繪本載入失敗」。前 4 本同層兄弟所以正常；重載必重現。PR #217 未碰 reader.js，webp-accel 不在 reader 路徑，已排除。
- **過場全黑（高信心推論，未實機坐實）**：程式層面圖未被藏（CSS opacity/visibility/z-index 正常、webp-accel 不碰過場圖、解碼閘門只擋跑馬燈不擋圖、圖檔本身正常）。可疑觸發源：`app.js` 四處 `onArtReady: ensureWorld()` 在過場圖 decode 完成的瞬間同時啟動 69 張世界 WebP prewarm＋地圖掛載解碼洪流，`#wisdom-world{display:none}` 擋不住 detached `Image.decode()` 與 fetch。另缺口：`cutscenes.js` decode 失敗也直接放行、不走 fallback。
- **地圖白條（幾何層確定＋顏色層推論）**：`world.js` 直式 clamp 先夾 piece 範圍、再用 safe-pad 範圍夾一次，safe 範圍未與 piece 範圍取交集，腳點貼邊時把畫面推出 piece 外（clamp 被自己覆寫）。所有 CSS 底色皆深色（stage `#0d5a8a`），白只能是未繪製 tile 蓋在 stage 之上；cull 用 `display:none` 使圖塊重新進入視口時重新光柵化，邊緣最易現白。cull 邊界計算本身正確、無誤傷；69 張 prepared WebP 齊全。

## 本次修改

- `game_antigravity/reader.js`：ambient 插入改以參照節點自己的 parent 插入 `(wideArt?.parentNode || artFrame.parentNode)?.insertBefore(...)`。ambient 是 `position:fixed`，掛哪層不影響呈現。
- `game_antigravity/app.js`：四處 `onArtReady` 不再啟動 `ensureWorld()`，改由過場完成後 `enterLiveWorld()` 啟動（代價：進地圖時多等載入畫面）。world import 與 cutscenes import 版號更新。
- `game_antigravity/cutscenes.js`：`img.decode()` 失敗時走 fallback queue（橫式 WebP→JPEG），不再成功失敗都放行。
- `game_antigravity/world.js`：直式 X/Y clamp 在 safe-pad 後再夾回 piece 範圍（piece 邊界優先，代價是腳點貼邊時小貓可能進到 HUD 下方）；cull 改 `visibility:hidden` 取代 `display:none` 保留 raster 快取；直式 cull margin 200→600。地圖主 CTA 加 700ms overshoot 守門（對話關閉後 700ms 內忽略點擊，與「接著看」同拇指熱區）。
- `play/story/dialogue.js`：`close()` 記錄 `window.__agDialogueClosedAt` 供 CTA 守門。
- 快取版號統一 `ios-portrait-fix2-20261220-5`：`index.html`（app.js）、`app.js`（cutscenes/world）、`reader.html`（reader.js）、`reader-host.js`（READER_CACHE_VERSION）、`story-overlay.js`（dialogue.js）。

## 驗證（headless／本地，不等於實機通過）

- 全部異動 JS `node --check` 通過；`node play/route/check-route.mjs` 通過（16,384 子集＋14 本連貫完讀）。
- DOM 結構模擬：第 5–14 本結構下舊插入寫法 throw `NotFoundError`、新寫法成功。
- clamp 數學模擬（390×844、scale 0.95）：腳點貼 piece 左緣時舊邏輯露出白邊、新邏輯左緣夾回 0。
- `python3 -B scripts/build-seo.py --check` 在 sparse checkout 下因缺圖檔 assert 失敗，屬 checkout 不完整，非本次改動；完整 checkout 應重跑。
- 未驗證：實體 iPhone Safari 直式（過場是否有圖、地圖邊緣是否無白條、第 5 本是否可載入並推進、overshoot 是否消失）。headless 通過不代表實機通過，前兩輪（PR #216/#217）即是 headless 通過、實機失敗。

## 實機複測清單（合併部署後，iPhone 直式）

1. 清除進度重進：序章與電車過場是否有場景插圖（等 5 秒以上）。
2. 地圖法輪遺跡左側、五陰湖上下、六處瀑布、十二因緣輪庭、城池一帶：是否無純白空條與圖塊錯位（若露深海藍也記錄範圍）。
3. 依序完成第 1–5 本以上：第 5 本《八正道與十善業道》是否可載入、進度 4/14→5/14、主線即時更新；盡量推進到第 14 本結局。
4. 連點「接著看」是否還誤觸「重讀」／城池。
5. 回歸：閱讀器滿版、《心經》未裁切、設定／自動播放、完成判定 +1。
6. 若過場仍黑：記錄台詞是否有捲動（閘門是否放行）、圖是第一幀就黑還是閃現後消失；下一步 A/B 為 `decoding:async` 或先 append overlay 再設 src，一次只改一個變因。
7. 若地圖仍白：暫時把 stage 底色改紅驗證是幾何露出還是 tile 未繪製；再考慮縮小 `.continuous-art` 圖層邊界實驗。

---

# 2026-12-20｜根治實機 iOS Safari WebP 加速器失效（255 MB 原始 PNG）、地圖 GPU 視口裁切與海面移層，及直式過場同步解碼閘門

接續 `main`（`f6e1fc7`，PR #216），針對 Muse 實機 iPhone 直式複測仍出現序章／電車過場全黑與地圖邊緣純白空條（且未顯深海藍）之問題，經實測與程式碼深查找到 4 個在 Linux WebKitGTK 下不會觸發、僅在真實 Apple iOS Safari 觸發的核心根因，並於分支 `fix/ios-safari-webp-cull-cutscene` 完成修復：

- **1. 【核心根因 A】修復 `game_antigravity/webp-accel.js` 在真實 iOS Safari 靜默失效（導致載入 254.8 MB 原始 PNG 撐爆記憶體與頻寬）**：
  - **根因**：`supportsWebPAlpha()` 過去以 `canvas.toDataURL('image/webp')` 偵測 WebP 支援；然而 Apple iOS／iPadOS Safari 雖自 iOS 14 起原生支援 WebP 透明圖層**解碼**，但**從未支援** Canvas `toDataURL('image/webp')` 編碼（固定回傳 `data:image/png;base64,...`），而 Linux WebKitGTK 卻回傳 `data:image/webp`，導致問題在 Linux 測試下隱形。真實 iPhone 因此略過 WebP 轉寫，並於預熱階段同時下載解碼 69 張原始 PNG（`~255 MB` 傳輸、`~370 MB` RGBA 常駐記憶體）。
  - **修復**：補上同步瀏覽器解碼能力偵測（`HTMLScriptElement.supports('importmap')`／`structuredClone && createImageBitmap`，涵蓋所有可執行本頁之 Safari 16.4+、Chrome、Firefox），使實機 iPhone 正確啟用 WebP 加速器；並將 `prewarmPreparedWebpCache()` 改為低併發（6）純 HTTP `fetch` 預熱（不再建立與留存 69 份已解碼 RGBA `Image` 物件於 RAM）。
- **2. 【核心根因 B】大幅壓低 2.5D 地圖 iOS GPU 紋理與合成層用量，徹底消除純白掉塊與錯位（`game_antigravity/world.js`、`styles.css`）**：
  - **釋放隱藏重複全覽複本（省 ~370 MB RGBA）**：`mountContinuousArtwork` 原本在 `#wisdom-map-image` 掛載第二份完整 87 張 `11920×5100` 地圖（隨即被 `scroll-overview.css` 設為 `display: none !important`）；現於建立 `scrollOverview` 後立即清除其所有 `<img>` 的 `src` 並移除隱藏複本，且 `visualPatches` 與 `oceanContexts` 僅掛載於即時主世界 `#wisdom-world`。
  - **將滿版重複海面貼圖由 `11920×5100` `.continuous-art` 移至視口尺寸 `#wisdom-stage`**：`#wisdom-stage` 依 `updateView()` 即時同步 `backgroundPosition` 與 `backgroundSize`，`.continuous-art` 改為透明無背景圖，徹底消除 3× DPR 下 `33,972×14,535` 裝置像素之超大 GPU tile 緩衝區；即使單一區域圖塊短暫未畫出，底層也恆為實景海面與 `#0d5a8a`，物理上不會露出 WKWebView 預設純白底板。
  - **全圖塊嚴格 `display: none` 視口裁切（`buildWorldCullIndex`／`cullWorldElements`）**：針對 `#wisdom-world` 內 118 個地景圖塊（含 `.continuous-piece`、`.continuous-scenery-plate`、`.continuous-northern-scenery`、`height: auto` 北境雪峰與岸線、`visualPatches`、`.ag-fg-occluder`）建立 atlas 邊界索引，直式手機僅保留視口 ±200px 內約 16 個圖塊顯示、其餘 102 個全面設為 `display: none`。
  - **直式手機（`orientation: portrait` 且 `<= 760px`）停止 `2455×1001` 區塊合成層升級**：隱藏 `.sz-water-shimmer`（避免 75 個 CSS 動畫節點迫使 CoreAnimation 為 `2455×1001` 區域建立 ~80 MB 獨立 GPU 層）並移除 `#ag-actor-scale canvas` 逐幀 CSS `filter`；桌機／橫式維持原水光與陰影效果不變。
  - **補齊直式邊界 Clamp 與直式 iPad 縮放**：將原本 `16%–86%` 全有或全無的棄權條件改為漸進安全邊距夾制（確保小貓恆在畫面 `[padX, w-padX]` 與 `[76, h-56]` 內，同時緊貼主大陸彩繪不露空條）；直式寬螢幕平板（`w >= 650`，如 2× DPR iPad 直式）放寬縮放上限至 `1.42` 完整覆蓋高螢幕，且 `updateView()` 僅於視窗尺寸變更時重算直式縮放。
- **3. 【核心根因 C】修復直式序章與電車過場全黑（`game_antigravity/cutscenes.js`、`app.js`、`styles.css`）**：
  - 移除 `<picture>/<source>` 動態來源切換競態，改用單一純 `<img class="ag-cutscene__art">` 由 JS 直接依方向選用 `780×1688` 直式 WebP 並支援旋轉即時切換與 JPEG 錯誤回退。
  - 將 `img.decoding` 由 `'async'` 改為 `'sync'`，並比照 `play/ending/ending.js` 加入 `img.decode()`＋`rAF` 同步解碼閘門（附 `1200ms` 超時保護），確保圖片完成解碼繪製後才啟動 60fps WAAPI 字幕捲動（避免 iOS Safari 在前景合成動畫下無限延遲 async 圖片解碼）。
  - 開場過場期間 `#wisdom-world` 由 `visibility: hidden` 改為 `display: none !important` 真正釋放 GPU 層；`app.js` 改透過 `onArtReady` 回呼待過場底圖解碼完成後才開始背景 `ensureWorld()`，避免開局 69 張世界貼圖與過場圖搶佔頻寬與解碼器；同時修正「清除進度重新開始」後 `showTitleScreen({ playPrologueOnStart: isFirstTrainNeeded() })` 確保重開仍依序播放序章與電車。
- **4. 【順手收尾與版號對齊】**：
  - `play/route/selectors.js` 統一 `eligibility.js?v=singleton-store-20261220-2` 匯入參數。
  - `game_antigravity/shelf.html` 與 `index.html`、`app.js`、`world.js` 同步更新快取版號至 `?v=ios-safari-webp-cull-20261220-4`。
  - 補測直式閱讀器於 `390×844` 與 `375×667`（iPhone SE）跨 10 頁均無「自動播放／ETA 壓到經文」重疊；確認 `shelf.html` 與手機書架列表嚴格依 `01 → 14` 排序（僅桌機古卷心智圖依四聖諦「苦集滅道」配置）。
- **驗證紀錄與限制**：
  - 通過全數異動 5 支 JS `node --check`、`node play/route/check-route.mjs`（16,384 子集 ＋ 全 14 本連貫完讀）、`python3 -B scripts/build-seo.py --check`，以及 `googlee0c995331ec518ae.html`（`05359eab...`）與 `play/story/dialogue.json`（`4ba48943...`）SHA-256 逐位元組不變。
  - 通過本地 Linux Chromium 與 WebKit headless Playwright 完整驗證（注入 `HTMLCanvasElement.prototype.toDataURL('image/webp') -> image/png` 模擬真實 iOS Safari）：
    - 兩引擎皆確認 `window.__agWebpAccelInstalled === true`、全程 `0` 筆 `/game25D/earth-roads/prepared/*.png` 請求、`0` console／page／HTTP 錯誤。
    - 直式 `390×844`（3× DPR）序章／電車均為純 `<img>`、`decoding: 'sync'`、`780×1688`、背景 `#wisdom-world` 為 `display: none`；地圖於法輪遺跡／五陰湖／六處瀑布皆確認 `102 / 118` 圖塊 `display: none`（僅 `16` 個可見）、`mapCopyPresent === false`、`stageBgImg === true`、`artBgImg === 'none'`、`shimmerDisplay === 'none'`、無露白；古卷山海古圖、重設進度回序章、iPad 直式 `820×1180`（`scale(1.218)` 滿版）與桌機 `1280×800`（水光保留）全數通過並目視檢查截圖；`shelf.html`（`01..14`）與 `city.html` 載入零錯誤。
  - 未驗證項目：本次為 Linux 環境 Chromium／WebKit（含 iOS `toDataURL` 模擬）驗證，實體 iPhone Safari 真機 GPU 合成與記憶體表現須待合併部署後由 Muse／作者於實機複驗。

---

# 2026-12-20｜依 Muse 直式實測根治 iOS Safari 圖層丟棄（直式裁切 WebP、單層圖、降直式縮放＋X/Y Clamp、解除 isolation/contain）與結算城池 CTA 分位防誤觸

接續 `main`（`20100f0`，PR #215），針對 Muse 直式實機回報仍存的 3 項問題（序章／電車／站點對話直式黑屏、地圖邊緣白條、連點「接著看」誤入城池），於分支 `fix/ios-portrait-layer-budget-and-cta-guard` 完成以下根因修復：

- **1. 【問題 1：序章與電車過場全黑 ＋ 站點對話背景全黑】**：
  - **直式專用裁切 WebP ＋ 單層 `<picture>`（`game_antigravity/cutscenes.js`、`styles.css`、新增 `cutscene-prologue-portrait.webp` `780×1688` 131 KB 與 `cutscene-train-portrait.webp` `780×1688` 76 KB）**：先前的 16:9 過場圖在 `390×844` 3× DPR 下以 `object-fit: cover` 放大時寬度仍達 `4536px`（超過 iOS Safari 4096px 單邊限制），且同時疊了 `.ag-cutscene__bg` 與 `<img>` 兩層全屏圖。改為單一 `<picture>`（直式透過 `<source media="(orientation: portrait)">` 載入 `780×1688` 專用直式圖，合成尺寸僅 `1170×2532` 遠低於 4096px，錯誤自動回退原 JPEG），移除重複 `.ag-cutscene__bg`、移除 `.ag-cutscene__copy` 的 `will-change: transform` 改採 `translateY`，並於全屏過場期間（`data-ag-screen="prologue|cutscene"`）將背後預載的 `#wisdom-world` 設為 `visibility: hidden` 釋放 iOS GPU 紋理預算。
  - **站點對話後方 2.5D 地圖黑屏（`game_antigravity/styles.css`、`story-stage.css`）**：移除 `.ag-story-host` 全屏漸層遮罩（改 `background: transparent`）、將對話期間的 `#ag-hud` 由 `opacity: 0.25` 改為 `visibility: hidden`（消除全屏額外合成層）、於直式模式下關閉頂部 HUD 膠囊的 `backdrop-filter` 及 `.ag-stage-aura` 的 `filter: blur(24px)`／`.ag-stage-img` 的 `drop-shadow`。
- **2. 【問題 2：地圖邊緣白色空條（法輪遺跡左側、五陰湖上下、城池上方）】**：
  - **降低直式縮放倍率至安全 GPU 預算（`game_antigravity/world.js`）**：將直式 `defaultScale()` 由 `1.42–1.9`（`390×844` 下為 `1.507`，`wisdom` 區塊 3× 高度達 `4527px > 4096px` 導致 Safari 丟棄邊緣 tile 現白條）調降為 `Math.max(0.95, Math.min(1.12, (h + 40) / 1001.25))`（`390×844` 下為 `0.95`，3× 高度降至 `2853px < 4096px`，raster 面積減少約 2.5 倍，同時 `1001.25×0.95 = 951px` 仍完整涵蓋 `844px` 直式畫面）。
  - **補齊 X＋Y 雙軸邊界 Clamp 與移除合成陷阱（`game_antigravity/world.js`、`styles.css`）**：`updateView()` 於直式主大陸五區非航海狀態同時 clamp X 軸與 Y 軸於彩繪 `atlasRect` 內；於 `styles.css` 覆寫 `#wisdom-stage` 與 `.continuous-art` 為 `isolation: auto !important`、`.continuous-piece` 為 `contain: none !important`，並以 `#0d5a8a` 深海藍純色保底。
- **3. 【問題 3：連點「接著看」overshoot 誤入心靈城池】**：
  - **結構分位（`game_antigravity/styles.css`）**：在完讀結算卡片（`.story-dialogue--has-city-cta`）中，將金色「🏰 去城池看看…」按鈕移離右下角原「接著看」熱區——直式手機改為垂直堆疊、城池 CTA 置於「回到地圖」上方（緊接城池變化卡片）；桌機／橫式改為城池 CTA 在左、「回到地圖」維持在右。
  - **雙層冷卻守門（`play/story/dialogue.js`）**：城池 CTA 冷卻延長至 `800ms`，並為結算卡片的「回到地圖」補上 `400ms` 短冷卻，避免連點最後一句對話時誤進城池或秒關結算卡。
  - 同步更新 `game_antigravity/{index.html,app.js,story-overlay.js}` 快取參數至 `?v=ios-portrait-layer-20261220-3`。
- **驗證紀錄與限制**：
  - 通過全數異動 JS `node --check`、`node play/route/check-route.mjs`、`python3 -B scripts/build-seo.py --check`，`googlee0c995331ec518ae.html` 與 `play/story/dialogue.json` SHA-256 逐位元組不變。
  - 通過本地 Linux Chromium 與 WebKit headless Playwright 驗證（`0` console／page／HTTP 錯誤）並目視檢查全部截圖：
    - 直式 `390×844`（3× DPR）Chromium 與 WebKit 序章／電車均原生載入 `780×1688` 直式 WebP、`bgCount === 0`、`willChange === 'auto'`、背景 `#wisdom-world` 為 `hidden`。
    - 直式地圖確認套用 `scale(0.95)`、`isolation: auto`、`contain: none`、`chipBackdrop: none`，智慧王都彩繪完整覆蓋 `left: -577..1755`、`top: -107..844`；站點對話後方地圖清晰可見、`#ag-hud` 隱藏。
    - 完讀結算卡片驗證 `0ms` 兩鈕皆 disabled、`480ms`「回到地圖」可用但城池 CTA 仍鎖定、`880ms` 城池 CTA 解鎖；直式城池 CTA 位於「回到地圖」上方（`bottom: 745 <= nextTop: 755`），桌機位於左側（`cityRight: 571 <= nextLeft: 861`）。
  - 未驗證項目：本次為 Linux 環境 Chromium／WebKit headless 驗證；實體 iPhone Safari 實機圖層丟棄是否完全消除須於合併部署後由 Muse／作者於實機複驗。

---

# 2026-12-20｜消除 store/eligibility 雙重模組實例、修復 iOS 直式過場與對話黑屏／地圖露白與城池 CTA 防誤觸

接續 `main`（`a102d41`，PR #214），於分支 `fix/singleton-store-portrait-ios-camera` 完成以下四項修復（保留四語支援、原經出處與既有存檔相容性）：

- **1. 【P0 核心根因】消除 `store.js` / `eligibility.js` 雙重 ES Module 實例 ＋ 修復城池／書架 `0 / 14` 閃爍**：
  - **根因**：`game_antigravity/` 匯入 `play/collection/store.js?v=muse-fix-20261220-1` 與 `eligibility.js?v=muse-fix-20261220-1`，而 `game3D/journey.js`、`game25D/world/progression.js`、`play/collection/reader-bridge.js` 等檔案仍匯入 `?v=joy-walk-game-1`，導致同頁記憶體存在兩份不同步的 `store` 實例，桌機版完讀繪本後 `getLiveWorldProgress()` 讀到舊實例、主線指針停在上一本、下一站不解鎖直到整頁重整。
  - **修復**：
    - `play/collection/store.js` 改以 `globalThis.__sutrazenCollectionStoreV1__` 單例管理（僅保留 `?recovery-test=` 隔離供單元測試模擬重載），即使未來任一模組查詢參數不一致也不再產生雙重實例。
    - 全面統一全專案 25 支 JS/MJS（含 `game_antigravity/`、`game3D/journey.js`、`game25D/world/progression.js`、`play/` 各入口）對 `store.js`、`eligibility.js`、`journey.js`、`progression.js`、`dialogue.js`、`flow.js` 與 HTML 入口之查詢參數為 `?v=singleton-store-20261220-2`。
    - `game_antigravity/city.html`、`shelf.html` 移除靜態寫死的 `0 / 14` 文字，改以緊接頁首的同步內嵌腳本於首次繪製前自父頁單例／`localStorage`／`sessionStorage` 與語系偏好寫入即時完成冊數，並於 `city.js` 掛載場景前先行 `updateChrome()`。
- **2. 【P1 手機直式過場動畫與對話背景全黑】**：
  - **序章與電車過場（`game_antigravity/cutscenes.js`、`styles.css`、新增輕量 WebP 底圖 `cutscene-prologue.webp` 156 KB / `cutscene-train.webp` 114 KB，保留 `play/` 原圖不動）**：移除 `.ag-cutscene__art` 上在 iPhone 3× 直式（`object-fit: cover` 放大後單邊超過 4096px）易觸發 iOS Safari GPU filter 掉層黑屏的 CSS `filter`，改由 `.ag-cutscene__scrim` 承擔壓暗；同時疊加獨立無濾鏡 CSS `background-image` 底層（`.ag-cutscene__bg`）與 `loading="eager" decoding="sync"` `<img>`（載入失敗自動回退原始 JPEG）。
  - **站點對話後方 2.5D 地圖黑屏（`game_antigravity/styles.css`）**：將 `#wisdom-stage` 由 `overflow: clip !important` 改為 `overflow: hidden !important`、將 `.ag-story-host` 改為 `position: fixed`，並移除 `.ag-story-host .story-dialogue` 上的 `backdrop-filter: blur(8px)` / `-webkit-backdrop-filter: blur(8px)`（避免 3× 直式 iOS Safari 對 `11920×5100` 地圖層執行模糊回讀導致整片底圖黑掉），同步微調對話框深底不透明度維持清晰對比。
- **3. 【P1 手機直式地圖邊緣露白（五陰湖上下邊緣）】**：
  - `game_antigravity/world.js`：`defaultScale()` 針對直式視窗（`height > width`，涵蓋 iPhone 與直式 iPad）提高最小縮放倍率（`Math.max(1.42, Math.min(1.9, h / 560))`，`390×844` 下約 `1.507`）；`syncViewport()` 於視窗縮放或橫直旋轉時即時重算 `view.scale = defaultScale()`；`updateView()` 於直式主大陸五區非航海狀態收緊鏡頭上下邊界至該區彩繪 `atlasRect` 範圍。
  - `game_antigravity/styles.css`：將 `#wisdom-stage` 與 `#wisdom-world` 底色改為與海面貼圖銜接之深海藍 `#0d5a8a`，徹底避免露白。
- **4. 【P2 防連點誤觸進入心靈城池】**：
  - `play/story/dialogue.js`、`game_antigravity/styles.css`：完讀結算卡片顯示「去城池看看…」CTA（`.story-dialogue__city`）時加入 `400ms` 防誤觸冷卻（`disabled` ＋ 時間戳守門 ＋ `.story-dialogue__city--cooldown` 視覺提示），冷卻期間焦點暫停於對話面板 `<section>` 避免連按 `Enter` 誤跳，冷卻結束後自動解鎖按鈕與鍵盤焦點。
- **驗證紀錄與限制**：
  - 通過全數異動 27 支 JS 檔 `node --check`、Node 單例與 `?recovery-test=` 隔離驗證、`node play/route/check-route.mjs`（16,384 子集 ＋ 全 14 本連貫完讀測試）、HTML 語法檢查、`python3 -B scripts/build-seo.py --check`，以及 `googlee0c995331ec518ae.html`（`05359eab...`）與 `play/story/dialogue.json`（`4ba48943...`）SHA-256 逐位元組不變。
  - 通過本地 Linux Chromium 與 WebKit headless Playwright 實測（`0` console／page／HTTP 錯誤）：
    - 桌機 `1280×800` 不重整端對端：從 `0/14` 進《四聖諦》讀完 → 結算卡片 `0ms` 驗證城池 CTA 進入 `400ms` 冷卻、於 `50ms` 點擊無效、於 `470ms` 恢復可用 → 回地圖不重整即時更新為 `1/14`、主線推進至「苦諦五陰湖」、地標解鎖為 `current` 且於總覽直接開啟第 2 本入場對話 `five-aggregates.enter.01`。
    - `city.html` 與 `shelf.html` 於 `DOMContentLoaded`（ES module 執行前）即直接呈現 `已完成 1 / 14`，零閃爍。
    - 手機直式 `390×844`（3× DPR）Chromium 與 WebKit 截圖目視檢查：序章／電車過場 WebP 成圖無黑屏無 CSS `filter`、站點對話後方 2.5D 地圖清晰無黑屏、橫式（`844×390`，`scale(0.92)`）旋轉直式（`390×844`）即時切至 `scale(1.50714)` 且智慧王都彩繪滿版覆蓋 `y = -665..844` 無白邊。
  - 未驗證項目：本次為 Linux 環境 Chromium 與 WebKit headless 驗證，尚未於實體 iPhone／iPad Safari 實機驗證 GPU 合成與旋轉行為（需待作者審核合併發布後於實體 iOS 裝置確認）。

---

# 2026-12-20｜緊急修復 Muse 實測回報之 P0 完讀阻斷、手機直式版面、手勢操作與載入／書架／繼續旅程細節

接續 `main`（`fdb5d1c`，PR #213），於分支 `fix/p0-completion-portrait-ux` 完成以下四項修復（保留繁中／簡中／英／日四語支援、官網獨立繪本內容與既有存檔相容性）：

- **1. 【P0 主線阻斷】統一有效最後一步（`effectiveLastIndex`）與最遠書籤保護（`maxPosition`）**：
  - 於 `play/route/eligibility.js` 匯出共用 `GAME_TRAILING_SKIP_STEPS` 與 `getEffectiveLastIndex(id, totalSteps)`，供 `play/collection/store.js` 與 `game_antigravity/reader.js` 共用同一完成基準（移除 `reader.js` 內重複清單）。
  - `play/collection/store.js`：`store.complete(id)` 改以 `state.positions[id] >= getEffectiveLastIndex(id, totalSteps)` 判斷（同時相容跳過尾頁的遊戲內閱讀器與完整頁數的獨立 `?collection=1` 閱讀器）；`store.savePosition(id, index)` 對未完成主線書籍僅往後保留最遠讀到頁（`Math.max(prev, index)`），避免翻回一頁就洗掉 100% 完成資格（已完讀之複習模式仍可自由調整複習書籤）。
  - 擴充 `play/route/check-route.mjs`，以真實 `store` 逐本驗證全部 14 本繪本在略過尾頁與往回翻 1 頁的情況下皆能依序完成、解鎖下一站、第 13 站後揭曉終章並於第 14 站後解鎖結局（並同步對齊 `all.ending.implemented === true`）。
- **2. 【P1 手機直式版面修復】**：
  - **序章與電車過場（`game_antigravity/cutscenes.js`、`styles.css`）**：預載兩張過場插畫（`fetchPriority = 'high'`）、加入暖色漸層底色與明確 `100dvh` 高度、移除易在行動端 WebKit／WebView 造成整片黑屏的 `isolation: isolate` 與 `mask-image` 疊加、於 `layoutCrawl()` 保護零高度初幀並將直式起始位置上移至視窗 `30%` 處，確保開場即同時看見插畫與字幕。
  - **閱讀器直式上下黑邊（`game_antigravity/reader.js`、`reader.css`）**：在 `orientation: portrait` 保留 `#ag-ambient-bg` 柔和模糊背景（並修正 `SutraZenWideArtwork` 將 `#art.src` 替換為透明 SVG 佔位時改取 `#wide-art` 真實圖源與正確 `z-index` 層級），同時在手機直式非純賞圖模式啟用聚合排版（`data-portrait-cohesive="true"`），將旁白、完整不裁切插畫與經文收攏於上下工具列之間的視覺重心，消除大片純黑空帶；桌機與純賞圖模式維持原滿版配置。
  - **《心經》直書右緣裁切（`game_antigravity/reader.js`）**：將 `.heart-scene .verse-body` 改為標準 `direction: rtl; display: block; overflow-x: auto;`（避免 `flex-direction: row-reverse` 在 `direction: ltr` 下產生無法捲動的右緣溢出），搭配 `14px–16px` 內距、`text-orientation: mixed`、補齊 `"Noto Serif CJK TC"`／`"Noto Sans CJK TC"` 字型順序，並於進入心經頁與視窗縮放時重設 `scrollLeft = 0`（最右側開頭列），讓《般若波羅蜜多心經》標題與首行完整顯露且可流暢向左滑動閱讀。
- **3. 【P1 按鈕無反應、連點節奏與滑動翻頁手勢】**：
  - 為標題畫面底圖／遮罩補上 `pointer-events: none`、提升 `.ag-title__card`（`z-index: 2`）、`.ag-top-right`（`z-index: 12`）與閱讀器底部「自動播放／純賞圖」按鈕（`z-index: 28`）層級並統一加上 `user-select: none; touch-action: manipulation`；同步修正 `scheduleAutoPlay` 與 `toggleAutoPlay` 使用 `getEffectiveLastIndex(pos)`。
  - 改善 `goNext()`／`goPrev()` 連點節奏（即時清除自動播放計時器並同步更新上下頁狀態，不被過場節流吞掉），並於外層閱讀器與內層繪本 `iframe` 同步掛載左右觸控滑動翻頁（`bindTouchSwipe`，左滑下一頁、右滑上一頁，避開雙指縮放、對話窗、按鈕連結與心經直書捲動區）。
- **4. 【P2 體驗細節收尾】**：
  - **統一載入進度數字（`game_antigravity/app.js`、`world.js`）**：將 WebP 預熱（`69`）與 DOM 地景掛載（`112`）合併為單一遞增分母（`181`），全程單調遞增不再由 `61/69` 倒跳為 `1/112`。
  - **修正手機書架排序（`game_antigravity/world.js`）**：將 `mobileGroups` 中的第 14 本 `fruition_valley` 自第 4 本之後移回最後一組（未揭曉前群組標題顯示「尚未揭曉的旅程」），嚴格依 `routeOrder` `01 → 14` 排列。
  - **修正「繼續旅程」誤觸重看序章（`game_antigravity/app.js`）**：僅在 `isFirstTrainNeeded()` 為真時才於開始時串接序章與電車過場，已有進度或已看過電車的回訪玩家點「繼續旅程」直接進入地圖（「重看序章與電車」按鈕仍可隨時主動重看）。
  - 統一更新跨檔案快取查詢參數為 `?v=muse-fix-20261220-1`（確保單一 `store.js` 實例）。
- **驗證紀錄與限制**：
  - 通過全數異動 JS `node --check`、`node play/route/check-route.mjs`（含 16,384 子集與全 14 本略過尾頁＋回翻保底連貫完讀測試）、`python3 -B scripts/build-seo.py --check`、`googlee0c995331ec518ae.html` 與 `play/story/dialogue.json` SHA-256 逐位元組不變。
  - 通過本地 Linux Chromium headless Playwright 實測（手機直式 `390×844` 觸控模式 ＋ 桌機 `1280×800`，`0` console／page 錯誤）：實測標題頁點觸「設定與存檔」「純粹讀經」、序章與電車 `180ms` 即時成圖截圖、載入進度單一分母 `181` 且 160 次取樣嚴格單調遞增、手機書架嚴格 `01 → 14` 排序、回訪玩家「繼續旅程」直接進地圖不重播序章、閱讀器「自動播放」點觸切換、連點 5 下下一頁精準前進 5 頁、左右觸控滑動翻頁、第 1 本《四聖諦》讀至第 28/29 步（`effectiveLast=27`）→ 往回翻 1 頁保留 `maxPosition=27` → 點「完成這本 ✓」成功完成並推進至 `1/14`（`activeBook: 'five-aggregates'`），以及直式閱讀器暖色背景與《四聖諦》／《五陰》心經直書截圖目視檢查通過。
  - 未驗證項目：本次為 Linux 環境 Chromium headless 驗證，尚未於實體 iPhone／iPad Safari 或已安裝系統 PWA 實機測試觸控滑動與直書渲染。

---

# 2026-12-20｜更新繪本／過場鋼琴曲（消除爆點並啟用 Web Audio 樣本級無縫循環）

接續 `main`（`2984005`，PR #211），於分支 `feat/seamless-story-piano-loop` 依作者提供之修正版音檔 `story-65bpm-loop.mp3`（來源壓縮檔 `story-65bpm-loop.mp3.zip`）完成更新與無縫循環配置：

- **1. 替換 `play/audio/assets/story-65bpm.mp3` 並更新 `play/audio/assets/provenance.json`**：
  - 逐位元組替換為作者針對 iPhone 揚聲器修噪後之新版 `story-65bpm-loop-phone.mp3`（來源 `story-65bpm-loop-phone.mp3.zip`，`1,419,433` bytes，SHA-256 `268e4937...`，192 kbps 立體聲 44.1 kHz MP3，LAME/Xing `delay=576`、`padding=972`，Chromium 完整解碼 `2,605,428` samples = 精準 `59.080s`，RMS `-20.19 dBFS`、peak `0.787`，尾端 `0.0` → 開頭 `-0.00016` 平滑過零無爆點）；原 `play/audio/assets/source/story-65bpm.wav` 保留不動。
- **2. 啟用 `story` 模式 Web Audio API 樣本級零縫循環（`play/audio/music.js`）**：
  - 於 `SEAMLESS_MODES` 加入 `story: 59.08`（與 `explore: 96.0` 並存），並為 `story-65bpm.mp3` 加上 `?v=seamless-65bpm-phone-1` 快取版號。
  - 強化 `detectSeamlessBounds()`：當瀏覽器解碼器已依 LAME/Xing 中繼資料去除編碼延遲（`|duration - expected| <= 2ms`）時直接使用精準 `[0, buffer.duration]`，避免裁掉前段微幅樣本造成接縫微跳；未自動去延遲的解碼器則改採雙聲道 `0.0005` 門檻略過前置靜音。
  - 同步更新全站 9 支 `music.js` 匯入與 `game_antigravity/{index,reader,city,shelf}.html` 腳本快取參數至 `?v=seamless-65bpm-phone-20261220-1`。
- **驗證紀錄與限制**：
  - 通過全異動 JS `node --check`、`provenance.json` 合法性檢查、`scripts/build-seo.py --check`、`googlee0c995331ec518ae.html` 與 `play/story/dialogue.json` SHA-256 不變，以及本地 Chromium Playwright 實測 `reader.html` 跨 `59.08s` 接縫循環（`engine: 'webaudio'`、`loop: true`、`playing: true`）、靜音開關與地圖 `explore` 曲切換（`0` console／page／HTTP 錯誤）。
  - 未驗證項目：本次為 Linux 環境 Chromium headless 驗證，實體 iPhone／iPad Safari 揚聲器實際聽感待上線後實機確認。

---

# 2026-12-19｜內嵌經文電子書對照模式（單鍵返回、修正返回鎖死與進度條消失）＋ 原始圖片備份分支發布

接續 `main`（`474904e`，PR #210），依作者實機測試回報於分支 `fix/sutra-reader-ref-mode-and-history` 修正兩個內嵌電子書 Bug，並將 2026-12-16 壓縮前原始圖片備份以獨立 orphan 分支 `backup/original-images-20261216` 發布供一鍵下載：

- **1. 修正「由繪本點入電子書並切換中英白話後，返回繪本按『複習完畢／回到地圖』卡死」**：
  - **根因**：`sutra-reader/reader.js` 在內嵌 `<iframe>` 中切換「中英白話／阿含經文」或經文時呼叫 `history.pushState()`，且關閉 `sutra-modal.js` 時寫入 `overlayFrame.src = 'about:blank'`，汙染了與外層 `game_antigravity` 共用的瀏覽器 joint session history；回到繪本點擊「複習完畢 ✓」或「← 回到地圖」時，`reader-host.js` 呼叫 `history.back()` 僅彈出死掉的子 iframe 歷史項目而未觸發頂層 `popstate`，導致 `waiting` 狀態永久鎖死。
  - **修復**：
    - `sutra-reader/reader.js`：只要 `isEmbedded()` 為真，一律改用 `history.replaceState()`（絕不呼叫 `history.pushState()`），完全不汙染外層瀏覽器歷史。
    - `game_antigravity/sutra-modal.js`：關閉覆蓋層時直接移除 `<iframe>` 節點並在下次開啟時重建（不再變更既掛載 iframe 的 `.src`），同時補上開啟期間暫停繪本自動播放、關閉後恢復的 `onClose` 回呼。
    - `game_antigravity/reader-host.js`：為 `history.back()` 加上 `260ms` 安全超時保護（`waitingTimer`），即使遇到極端瀏覽器歷史異常也不會永久卡死返回鍵。
- **2. 修正「中英白話查單字後下方閱讀進度條消失」與收斂對照模式自由度（避免迷路）**：
  - **根因**：`sutra-reader/reader.js` 的 `pointerup` 事件在查單字未命中詞庫（如人名地名或詞間空白）時會落入中央點擊分支呼叫 `showChrome(false)`，同時收合頂部列與底部進度條；切換「阿含經文 → 中英白話」時因 `resetView(true)` 移除 `chrome-hidden` 才讓進度條重現。
  - **修復**：
    - `sutra-reader/reader.js`、`i18n.js`、`reader.css`、`sutra-modal.js`、`reader.js`、`city.js`：由繪本或心靈城池點入原經全文時自動啟用**精簡經文對照模式（`mode=ref&source=book|city`）**——保留「阿含經文／中英白話／日文」版本切換、英文／巴利查單字、`Aa` 閱讀設定、來源譯者與進度翻頁；隱藏會跳往他書的目錄按鈕（`#toc-button`），將左上返回鍵改為清楚的四語單鍵膠囊（`← 返回繪本`／`← 返回城池`），一點即回到原本的繪本頁或城池位置，且絕不在對照模式自動隱藏頂部列與底部進度條。
    - 獨立版 `/sutra-reader/`（與遊戲標題頁開啟的完整電子書）維持完整 15 主題書架與目錄功能，同時也修正點選 `.text-en`／`.pali-term` 查詞未命中時絕不誤觸隱藏底部進度條。
    - 更新 `sutra-reader` 快取版本至 `sutra-reader-20261219-1`、`game_antigravity` 腳本參數至 `sutra-ref-20261219-1`。
- **3. 原始未壓縮圖片備份供直接下載**：
  - 因平台單檔附件上限為 8 MB 且 GitHub OAuth 代理不開放 `uploads.github.com`，改以純淨獨立的 orphan 分支 `backup/original-images-20261216`（僅含 179 張原始未壓縮 PNG／JPG ＋ `MANIFEST.json`，完全不影響 `main` 分支與 GitHub Pages 部署體積）推送至遠端，作者可於 GitHub 直接一鍵下載完整 ZIP（`https://github.com/Sutra-Zen/sutra-zen.github.io/archive/refs/heads/backup/original-images-20261216.zip`）。
- **驗證紀錄與限制**：
  - 通過全異動 JS `node --check`、`build-seo.py --check` 及本地 Linux Chromium headless 7 步端對端實測（重現從地圖進《四聖諦》→ 開經文全文 → 切中英白話與查單字／點空白處／切回阿含再回中英白話 → `history.length` 零膨脹、進度條全程顯示 → 單鍵「← 返回繪本」→ 走至第 9 幕《心經》點「複習完畢 ✓」與二次測試點「← 回到地圖」皆立即回地圖；心靈城池顯示「← 返回城池」；獨立版電子書 `.text-en` 誤點不隱藏進度條；桌機 `1280×800` 與手機 `390×844` 截圖目視檢查通過；`0` console／page／HTTP 錯誤）。
  - 未驗證項目：本次為 Linux 環境 Chromium headless 驗證，尚未於實體 iPhone / iPad Safari 或已安裝系統 PWA 實測。

---

# 2026-12-16｜全站 179 張大圖備份與 WebP 壓縮、遊戲閱讀器沉浸過濾、英文版心經銜接、山海古圖微調、跨裝置 1–14 關跳轉與站內電子書直連

接續 `main`（`644a30a`，PR #209），於分支 `feat/webp-compression-reader-scroll-jump-sutra` 完成下列六大項目並經作者授權合併發布（保留官網獨立繪本內容、四語支援與既有存檔相容性）：

- **1. 原圖備份打包與全面 WebP 壓縮（179 張原圖 `345.31 MB` → `77.97 MB`，節省 `267.34 MB` / `77.4%`）**：
  - 壓縮前已先將全數 179 張原始未壓縮圖檔（`play/city/` 15 張 `32.72 MB`、`play/ending/assets/` 3 張 `10.22 MB`、`game_antigravity/assets/` 17 張 `11.99 MB`、全 14 本繪本 `>= 1 MB` 原圖 144 張 `290.38 MB`）連同 `MANIFEST.json`（含原尺寸、位元組與 SHA-256）打包驗證為 `sutrazen-original-images-backup-20261216.zip`（`345.38 MB`）供作者留存，並從 `main` 移除原 PNG/JPG 及 14 張重複的 `game_antigravity/assets/webp/local/*.webp`（不重複留存）。
  - 全部轉為 WebP（長邊上限 `2048px`、`quality=85`、保留 RGBA 透明層），並同步更新全站 52 支程式碼／HTML／JSON 圖片參照（含 `play/city/modules/art.js`、`play/ending/ending.js`、`game_antigravity/world.js`、`scroll-overview.js`、`webp-accel.js`、各冊 `book/i18n.js`／`book.js`／`scenes.js`／`book-data.js`、`guide-book-assets.json`、`sutra-reader/data/index.json`、`scripts/build-sutra-covers.py`）。
- **2. 僅在遊戲內閱讀器過濾「製作說明」與系列推薦頁（`game_antigravity/reader.js`）**：
  - 完全不動官網各獨立繪本原本的網頁與資料內容；僅在遊戲內 `reader.js` 執行期自動略過 `four-truths` 第 9 幕（`related.jpg` 系列推薦頁）與各冊片尾「製作說明／後記／閱讀說明」（涵蓋 `four-truths`、`five-aggregates`、`six-senses`、`twelve-links`、`eightfold-path`、`four-purities-six-recollections`、`mindfulness`、`right-effort` 及後續 `iddhipada`、`four-jhanas`、`five-roots-powers`、`four-fruits-ten-fetters`），讓目錄、幕數顯示、前後翻頁與鍵盤方向鍵皆無縫略過並於正篇結束直接接續 outro 對話；`six-senses`（與 `five-aggregates`）的「片頭・我是誰？」完整保留。
- **3. 英文版片尾《心經》補上簡短脈絡過渡說明（`four-truths`、`five-aggregates`、`six-senses`、`twelve-links` 的 `book/i18n.js`）**：
  - 僅於四冊 `en` 版本片尾《Heart Sutra》段落補入簡短說明（註明後世大乘經典 *the later Mahāyāna Heart Sutra* 係對早期阿含／巴利教法的詩意呼應，而非否定四聖諦、五蘊、六處或十二因緣），保留原讚歎感與步數結構；繁中／簡中／日文版維持原樣，並重跑 `scripts/build-book-reading-meta.py` 同步字數估算。
- **4. 山海古圖（Scroll Map）節點間距與氣泡遮擋微調（`game_antigravity/world.js`、`scroll-overview.js`）**：
  - 僅於總覽層加入 `SCROLL_PIN_OFFSETS`（不動可走地形座標），大幅拉開右下角智慧王都群組（「滅諦山花海」「苦諦五陰湖」「法輪遺跡」「集諦十二因緣輪庭」「苦諦六處瀑布」「道諦八正道驛站」）的點選間距；將「苦諦五陰湖」與「四顛倒古鏡群」氣泡改置於節點下方（`side: 'below'`）並微抬主大陸五區區名（含「正念沙海」），消除氣泡壓住相鄰地標點或「正念沙海」字樣。
- **5. 跨裝置進度跳轉選單（1–14 關）＋ 自訂清除確認窗（`game_antigravity/index.html`、`app.js`、`world.js`、`styles.css`、`ui-translations.js`）**：
  - 於「旅程設定與存檔」新增四語跨裝置進度選單（`#ag-settings-jump-select`、`#ag-settings-jump-apply`），可直接選「剛讀完第 N 站《…》（1–14）」；跳轉時將第 `1..N` 本設為 `completed`，`seenSceneIds` 保留前 `1..(N-1)` 站完整劇情與第 `N` 站進場對話但**排除第 `N` 站 outro（及第 14 站結局）**，並透過 `world.snapToBook()` 將小貓瞬移回第 `N` 站地標，立刻彈出該站剛讀完的第一句對話；清除進度維持使用遊戲內自訂 `#ag-confirm-dialog`（無任何原生 `window.confirm()`）。
- **6. 站內電子書（`sutra-reader`）直連與補齊城喻經（`game_antigravity/sutra-modal.js`、`reader.html`、`reader.js`、`city.js`、`sutra-reader/data/index.json`、`sutra-reader/data/texts/*.json`、`scripts/build-sutra-covers.py`、`sutra-reader/covers/city-simile.webp`）**：
  - 遊戲內閱讀器（`#ag-sheet-source`）與心靈城池（`.city-source-link`）所有「看來源全文／經文來源」按鈕皆移除 `target="_blank"`，改以共用內嵌覆蓋層 `sutra-modal.js` 直接於遊戲內開啟對應經文全文（點電子書左上返回鍵即無縫回到原繪本頁或城池畫面）。
  - 於 `sutra-reader/data/index.json` 新增第 15 主題「心靈城池 城喻經」（`city-simile`：`SA 1175`《雜阿含經》第 1175 經 + `SN 35.245`〈如緊叔迦經〉中英對照與日文版，書封 `city-simile.webp` 以城池原畫合成 `320×432`），並於 `twelve-links` 補齊結尾引用之 `SA 301`／`SN 12.15`（中英日全文），更新全部文本 SHA-256 與 `sutra-reader` 快取版號至 `sutra-reader-20261216-1`。
- **驗證紀錄與限制**：
  - 靜態稽核全數通過：全異動 JS `node --check`、`build-book-reading-meta.py --check`、`build-game-dialogue.py --check`、`build-story-portraits.py --check`、`build-sutra-covers.py --check`（15 covers）、`build-seo.py --check`、`googlee0c995331ec518ae.html` 與 `play/story/dialogue.json` SHA-256 逐位元組不變。
  - 本地 Linux Chromium headless 全流程 E2E 實測並逐張目視檢驗截圖：山海古圖桌機 `1280×800` 與手機 `390×844` 節點分離與氣泡避讓、跨裝置跳轉至第 9 站立即定位竹徑並彈出 `anapana.exit.01`、遊戲內《四聖諦》目錄為 9 幕（無縫略過第 9 幕與後記且往返不閃現）、《六處》保留「我是誰？」且官網獨立版《四聖諦》原封保留 11 幕、英文版心經脈絡說明、心靈城池全 WebP 載入並直連站內 `SA 1175 / SN 35.245` 全文、繪本閱讀器直連站內電子書、電子書書架第 15 冊城喻經書封顯示正常；全程 `0` console／page／HTTP 錯誤。
  - 未驗證項目：本次為 Linux 環境 Chromium headless 驗證，尚未於實體 iPhone / iPad Safari、已安裝系統 PWA 或 Gemini 雲端沙盒環境實測。

---

# 2026-12-15｜P0 語系／英日城池與書架修正、頂部地圖／書架雙視圖切換、閱讀減壓、波旬中段伏筆與破關結局優化

接續 `main`（`be21432`，PR #208），於分支 `feat/ux-polish-p0-reader-mara-ending` 完成下列六大項目並經作者授權合併發布（保留繁中／簡中／英／日四語支援、原經出處完整性與既有存檔相容性）：

- **一、P0 功能與排版 Bug 修復**：
  - **設定彈窗按 `Esc` 絕不誤切語系（`game_antigravity/app.js`）**：修正「旅程設定與存檔」開啟後焦點落於語系鈕或 `Escape` 鍵冒泡／觸發預設行為導致意外切換成「简体中文」的問題；開啟時改以安全焦點落在關閉鍵，並於 `keydown`（capture）與 `dialog` `cancel` 事件明確只關閉彈窗。
  - **英文版心靈城池三處修復（`play/city/modules/scene.js`、`scene.css`、`game_antigravity/city.html`、`city.js`）**：於 `clampVisibleLabels()` 新增視窗邊界水平／底緣防裁切位移（`--city-label-clamp-x`、`--city-label-clamp-y`），讓左下角 `Dharma Wheel Dock` 與底緣 `City Boundary and Five Aggregates Corner` 完整保留於視窗內；放寬英／日文標籤最大寬度並設定 `word-break: normal; overflow-wrap: break-word` 消除 `Aggregate / s` 斷字；調整 `.mod-city__actor--lord` 互動框（`top: 387px; height: 94px`、內層精靈圖維持 `height: 150px` 與原像素位置）讓 `Earth, Water, Fire, and Air Plaza` 中心可直接點擊開啟原經卡片，且 `Consciousness · City Lord` 維持正常點擊。
  - **日文介面兩處細節（`game_antigravity/reader.js`、`styles.css`）**：`activeLang === 'ja'` 時出處彈窗頂部書名改用日文引號 `『…』`；日文書架地圖（`本棚マップ`）內 `精進` 徽章與 `精進の平原` 標頭補上 `white-space: nowrap` 與適當寬度避免直排堆疊。
- **二、主地圖頂部雙視圖切換 `[ 🗺️ 地圖 | 📚 書架 ]`（`game_antigravity/index.html`、`styles.css`、`app.js`、`world.js`、`ui-translations.js`）**：
  - 將原本單一入口改為緊湊四語雙視圖切換膠囊（繁中 `🗺️ 地圖`｜`📚 書架`、簡中 `🗺️ 地图`｜`📚 书架`、EN `🗺️ Map`｜`📚 Shelf`、JA `🗺️ 地図`｜`📚 本棚`），點選直開對應分頁（`panorama` 山海古圖／`dharma` 三十七道品書架），並調校 `390px` 窄手機頂部 HUD 排版避免左右重疊。
- **三、繪本閱讀減壓（`scripts/build-book-reading-meta.py`、`game_antigravity/book-reading-meta.js`、`reader.html`、`reader.css`、`reader.js`、`world.js`、`shelf.html`、`shelf.js`）**：
  - 新增決定性統計建置腳本 `scripts/build-book-reading-meta.py`（支援 `--check`），依 14 冊實際插畫張數、幕數與四語每步口白字數／詞數（繁簡 `280` 字/分、日 `300` 字/分、英 `170` 詞/分）產出 `book-reading-meta.js`，並於地圖地標資訊卡（`#map-reading-meta`）、手機書架清單（`.ag-mm-est`）與獨立書架（`shelf.html` `.ag-book-est`）顯示四語「閱讀時間｜插畫張數」。
  - 閱讀器新增頂部 `2px` 即時進度條（`#ag-reader-progress`）；右上角 `#ag-reader-pos` 改顯示幕數（`第 X / Y 幕`／`Scene X / Y`），原本精確步數移入 `#ag-toc-dialog`（`#ag-toc-step-meta`）；左下角 `▶ 自動播放` 上方新增 Kindle 式剩餘閱讀估算（`#ag-reader-eta`，如 `8% · 約剩 9 分鐘`、窄手機簡化為 `8% · 剩 9 分`、低於 1 分顯示「不到 1 分鐘」／`< 1 min`／`残り1分未満`），並於「純賞圖」模式一併隱藏。
- **四、中段劇情伏筆：波旬閃現短對話四語同步（`play/story/dialogue-place-updates.json`、`scripts/build-game-dialogue.py`、`play/story/handoff.js`、`game_antigravity/story-i18n.js`、`story-stage.js`）**：
  - 透過 `dialogue-place-updates.json` 的 `additions` 機制，在不改動原 `play/story/dialogue.json`（SHA-256 `4ba48943...` 逐位元組不變）與 `anapana.exit.01/.02`、`iddhipada.enter.01` 原文前提下，緊接 `anapana.exit.02` 之後安插兩句伏筆 `anapana.mara-rush.01`（波旬）與 `anapana.mara-rush.02`（小貓），補齊繁中／簡中／英／日四語譯文、更新 `STORY_SOURCE_MODULE_SHA256` 與波旬舞台插畫，並沿用 `preparePortrait` 頭像解碼閘門與 `mara-masked.webp`。
- **五、破關結尾動畫微調（`play/ending/ending.js`、`ending.css`、`game_antigravity/story-overlay.js`、`index.html`、`app.js`）**：
  - 維持首看隱藏略過鍵原則，新增低調 `1x / 1.5x / 2x` 倍速切換鈕與長按畫面 2 倍速；已看過結局（`ENDING_FINISHED_ID` 已記錄）重看（亦可由設定頁「重看旅程結局」觸發）時解鎖「下一段」與「直接看片尾經文」按鈕。
  - 每段最短捲動下限由 `14000ms` 調降至 `8000ms`；第 2 幕「回家 →」路牌（`.journey-ending__home`）改為 `0.8s` `opacity` 淡入；繁中片尾經文卡片於 `360px` 窄手機改為自然換行（`white-space: normal; text-wrap: balance`）確認零水平溢出。
- **六、P2 收尾項目（`play/worldmap-v4/completion-feedback.js`、`game_antigravity/index.html`、`app.js`、`styles.css`、`ui-translations.js`）**：
  - 完讀結算卡「城池有新變化」框替建築縮圖加上柔暖徽章底框，無縮圖時略去空容器消除左側多餘留白。
  - 「清除進度重新開始」改以遊戲內自訂 `<dialog id="ag-confirm-dialog">` 取代原生 `window.confirm()`；「還原備份」新增可展開之「貼上備份 JSON」輸入還原功能（四語同步）。
  - 統一本次異動模組快取版本為 `?v=ux-polish-20261215-2`（含全站 `play/story/flow.js` 一致性對齊）。
- **驗證紀錄與限制**：
  - 靜態稽核全數通過：全異動 JS `node --check`、`python3 scripts/build-game-dialogue.py --check`（`80 compiled events / 78 original + 2 additions`）、`python3 scripts/build-book-reading-meta.py --check`（`14 books x 4 languages`）、`python3 scripts/build-story-portraits.py --check`、`python3 -B scripts/build-seo.py --check`、`node scripts/check-harbor-approach.mjs`（`7/7`、`landPlanExactlyUnchanged: true`）、`googlee0c995331ec518ae.html` 與 `play/story/dialogue.json` SHA-256 逐位元組不變、既有圖片檔異動數 `0`。
  - 本地 Linux Chromium headless 實測並逐張目視檢驗截圖：桌機 `1280×800` 與手機 `390×844` 雙視圖切換無重疊、設定視窗 `Esc` 焦點在語系鍵上關閉維持 `zh-Hant`、貼上備份 JSON 與自訂清除確認彈窗運作正常、英文版 `city.html` 三處修復（`Dharma Wheel Dock` `left: 10px`、`City Boundary and Five Aggregates Corner` 兩行無斷字且 `bottom: 790px` 完整落於 `800px` 內、點擊 `Earth, Water, Fire, and Air Plaza` 直開 `SN 35.245` 彈窗且 `City Lord` 可點）、日文書架地圖 `精進の平原` 不直排與閱讀器出處彈窗 `『…』`、閱讀器 `2px` 進度條／幕數／左下角 Kindle 式剩餘時間／純賞圖隱藏／目錄精確步數、`anapana.mara-rush.01/.02` 波旬中段伏筆、完讀結算卡縮圖徽章框、破關結局首看倍速與重看解鎖跳段／片尾經文、`360px` 窄手機片尾經文卡零水平溢出（`scrollWidth === clientWidth === 308`）；全程 `0` console／page／HTTP 錯誤。
  - 未驗證項目：本次為 Linux 環境 Chromium headless 驗證，尚未於實體 iPhone / iPad Safari、已安裝系統 PWA 或 Gemini 雲端沙盒環境實測。

---

# 2026-12-15｜強制頭像解碼閘門、序章與十四本孤字斷行修正、完讀城池按鈕與視窗互動優化

接續 `main`（`21f66fc`，PR #207），依作者與 Gemini 試玩檢視結論並經作者授權合併發布，於分支 `fix/polish-portraits-wrap-reward-and-dialogs` 完成下列修正：

- **A. 強制頭像載入解碼閘門與輕量 WebP 頭像（`scripts/build-story-portraits.py`、`game_antigravity/assets/portraits/*.webp`、`play/story/dialogue.js`、`game_antigravity/story-overlay.js`）**：
  - 查明先前「《四聖諦》完讀波旬對話仍顯示小貓」與「首句對話頭像空白」的共同根因：原 `ensurePortraitDecoded()` 在 1800ms 逾時後仍會將未載完的 2MB PNG 寫入 `portraitLoadedSet`，導致切角時提前放行 `image.src = mara` 而瀏覽器持續繪製上一位角色（小貓）位圖，或首句提前顯示空白頭像框。
  - 新增決定性建置腳本 `scripts/build-story-portraits.py`（含 `--check`），由既有 4 張 `1254×1254` PNG 產出 `512×512` RGBA WebP 副本至 `game_antigravity/assets/portraits/`（總量由 `7,585.6 KB` 降至 `240.5 KB`，縮減 `96.8%`；原 `play/story/assets/*.png` 逐位元組保留並作為自動回退）。
  - `play/story/dialogue.js` 新增可選 `preparePortrait` 非同步閘門（不影響舊呼叫端）：只有在目標頭像真正 `onload + decode()` 完成並保有快取參照後，才將對話推進並原子切換說話者名稱、台詞與頭像；等待期間鎖定按鈕避免連點跳行；若 WebP 與 PNG 皆載入失敗，則清空 `src` 並隱藏 `<img>`，從結構上杜絕殘留上一位角色頭像或首句空白框。
- **B. `#map` 路由與「旅程設定與存檔」捲動裁切修正（`game_antigravity/app.js`、`styles.css`）**：
  - `game_antigravity/app.js` 補上 `hashchange` 監聽並調整初始開頁判斷：無論直接開啟 `#map`、帶著殘留 `?screen=title#map`，或於標題頁改 hash 至 `#map`，皆可靠進入繪本世界並清掉衝突的 `?screen=title`（且不自動彈出設定窗）。
  - `.ag-settings__header` 改為 `position: sticky; top: 0` 並收緊 `.ag-settings__group` 與動態掛載之 `[data-game-music-settings]` 區塊間距，確保捲動查看底部「背景音樂」時頂部標題與 `×` 關閉鍵常駐可見；同時補齊點擊設定視窗外暗幕即可關閉（防拖曳誤關）。
- **C. 序章與全 14 本繪本孤字斷行修復（`game_antigravity/cutscenes.js`、`styles.css`、`reader.css`、`reader-controls.css`、`five-aggregates/book/index.html`、`*/book/index.html`）**：
  - 序章／電車 `.ag-cutscene__copy` 補上 `text-wrap: balance`，並於 `cutscenes.js` 將含手動換行（`\n`）段落的每一子行包成獨立 `.ag-cutscene__line`（保留原 `textContent` 與 `\n` 逐字不變），消除「一同誦出他的教／法。」與各螢幕寬度孤字（桌機／iPad／手機直橫式全數降為 `0`）。
  - 根共用 `reader-controls.css`（並同步更新全 14 本 `*/book/index.html` 快取 query 至 `?v=polish-ux-20261215-1`）與 `game_antigravity/reader.css` 對插畫頁字幕統一套用 `text-wrap: balance`（不動心經直排、純文字總結與結尾頁）；另於 `five-aggregates/book/index.html` 將單頁內含 `\n` 的多行口白包成獨立 `.reader-balanced-line`，讓遊戲內全 14 本閱讀器與獨立版插畫頁孤字皆降為 `0`。
- **D. 書架地圖／山海古圖介面細節與直覺關閉體驗（`game_antigravity/index.html`、`world.js`、`scroll-overview.js`、`scroll-overview.css`、`styles.css`、`ui-translations.js`）**：
  - 提亮未選中分頁（`.ag-map-tab`）字色與柔底邊框對比；將「山海古圖」的「智慧王都」區名北移至 `(10620, 1930)`、並將 `#map-you` 小貓徽章改置於地標正下方（`translate(-50%, 55%)`），同時避開「智慧王都」與「法輪遺跡」氣泡。
  - 統一書架地圖資訊卡說明文案與按鈕名稱（四語皆對齊「閱讀《…》／重溫《…》」）。
  - 依作者指示將「回到小貓」改為右上角標準 `×` 關閉按鈕（保留 `#map-close` ID 與 44px 觸控區），並支援點擊視窗外暗幕區域自動關閉視窗（防窗內拖曳誤關）。
- **E. 完讀結算卡片橫排修復與「去城池看看」主按鈕（`play/story/dialogue.js`、`dialogue.css`、`game_antigravity/story-overlay.js`、`app.js`、`styles.css`、`ui-translations.js`、`AGENTS.md`）**：
  - 補回 `.wm-compact-reward` 的橫排 `display: flex; align-items: center` 卡片排版，修復原先因未載入 `worldmap.css` 導致城池建築預覽圖與「城池有新變化」上下堆疊產生大片留白的問題。
  - 依作者核可（同步更新 `AGENTS.md` 規則），於該冊實際新增城池模組（`module.placed === true`）時在完讀通知卡顯示四語主按鈕**「🏰 去城池看看「〈模組名〉」→」**，旁邊保留**「回到地圖」**；點選後清除 `pendingStory` 並直接站內開啟心靈城池，從城池返回地圖後不再重複彈出通知。
  - 統一本次異動之 `game_antigravity/` 模組快取版本為 `polish-ux-20261215-1`（並核對 `i18n.js`、`reader-host.js`、`story-i18n.js` 全站單一版本無分叉）。
- **驗證紀錄與限制**：
  - 靜態稽核全數通過：全異動 13 支 JS 與舊呼叫端 `play/journey/journey.js`、`play/worldmap-v4/worldmap.js` `node --check` 通過；`scripts/build-story-portraits.py --check`、`scripts/build-seo.py --check`、`googlee0c995331ec518ae.html` SHA-256（`05359eab...`）、`node scripts/check-harbor-approach.mjs`（7/7 改善、`landPlanExactlyUnchanged: true`）均通過；既有圖片檔相對 `origin/main` `M`/`D` 數為 `0`。
  - 本地 Chromium headless 實測並逐張目視檢驗截圖：
    - 伺服器端實際鎖住頭像回應模擬慢網路：`kitten-traveler.webp` 未回前對話框保持隱藏（`0` 空白框），`mara-masked.webp` 未回前鎖定於小貓台詞與停用按鈕（`0` 誤顯小貓給波旬），回傳解碼後立即顯示 `512×512` 波旬；模擬 WebP＋PNG 皆 404 時正確隱藏 `<img>` 並清除 `src`（不殘留舊角亦不卡死）。
    - 完讀結算卡於桌機 `1280×800`、手機 `390×844` 與英文語系皆橫排對齊（`titleToCardGapPx: 12`、`artAndTextSideBySide: true`、`missingMessages: 0`），點「🏰 去城池看看「法輪碼頭」→」直接開城池且 `pendingStory` 清除、返回地圖不重彈。
    - `#map` 直接載入、`?screen=title#map` 與標題頁 `hashchange` 均直達地圖且不開設定窗；設定視窗 `1280×620` 捲到底標題與 `×` 維持 `sticky` 且點窗外暗幕關閉；書架地圖右上 `×` 與點窗外關閉正常、山海古圖 `#map-you` 與「智慧王都」及「法輪遺跡」氣泡皆 `overlap: false`；全程 `0` console／page／request error。
    - 孤字斷行掃描：序章四尺寸由 4 處降至 `0`；全 14 本遊戲內閱讀器全步數降至 `0`；獨立版 14 本插畫頁由 234 處降至插畫頁 `0`（僅純文字開場／結尾 `.text-scene`／`.afterword-scene` 保留 `text-wrap: pretty`）。
  - 未驗證項目：本次為 Linux 環境 Chromium headless 驗證，尚未於實體 iPhone / iPad Safari、已安裝系統 PWA 或 Gemini 雲端沙盒環境實測。

---

# 2026-12-14｜地圖 WebGL 自動降級 Canvas 2D 小貓、平行預熱加速與載入錯誤逃生口

接續 `main`（`cd03e57`，PR #206），依作者回報 Gemini 瀏覽器試玩於 `#map` 載入至 `80%` 後因無 WebGL 內容而跳出「繪本世界暫時無法載入」（`0` 個 `<canvas>`）並伴隨背景 HUD／地標透出與長時間停滯 80% 之問題，於分支 `fix/world-webgl-fallback-and-fast-load` 完成修正並經作者授權合併發布：

- **A. 無 WebGL 環境自動無縫切換 Canvas 2D 繪本小貓／船／法輪車（`game_antigravity/traveller.js`、`world.js`）**：
  - 查明地圖主體為純 DOM/CSS 手繪地景，僅角色層 `createPaintedTraveller` 建立 `THREE.WebGLRenderer` 時在禁用 WebGL 或無硬體加速瀏覽器拋出 `Error creating WebGL context.` 導致整張地圖初始化中斷。
  - `game_antigravity/traveller.js` 實作同座標投影、同操作介面的 `createCanvas2DStorybookTraveller`（含手繪風橘貓步行／擺尾、木船航行、法輪車行駛與地面接觸陰影）；`createStorybookTraveller` 優先使用原本 3D WebGL 模型，僅於 WebGL 建立失敗（並清理殘留 `<canvas>`）或執行中 `webglcontextlost` 時自動無縫切換至 Canvas 2D（`renderer: 'canvas2d'`、`modelStyle: 'storybook-2d'`），不中斷探索與關卡流程。
- **B. 消除 80% 串列卡頓、平行預熱加速與啟動耗時優化（`game_antigravity/webp-accel.js`、`app.js`、`world.js`、`terrain-patch.js`、`story-overlay.js`、`index.html`、`shelf.html`）**：
  - 查明 `game25D/earth-roads/scenery.js` `mountScenery()` 原逐張串列 `await e.decode()` 43 張地景圖（實境＋總覽共兩份），且 `story-overlay.js` 於開頁 300–1500ms 即搶頻寬預熱劇情立繪；在不改動 `game25D/` 前提下，於 `game_antigravity/webp-accel.js` 新增共享平行預熱函式 `prewarmPreparedWebpCache()`（並發 10 同時下載並解碼全部 69 張已準備 `.webp` 至記憶體快取，於 `sutrazen:world-ready` 後釋放暫存參照），並於 `app.js` `ensureWorld()` 載入 `world.js` 同時立即啟動。
  - `game_antigravity/world.js` 改以 `MutationObserver` 實時追蹤地景掛載進度（單調遞增 5%→38%→90%→92%→100%），徹底消除原 80% 停滯；同時將 `story-overlay.js` 劇情立繪預熱延後至 `sutrazen:world-ready` 之後。
  - `game_antigravity/terrain-patch.js` 為 `bridgePoint()` 補上智慧王都瀑布木橋保守邊界盒早退，避免對全圖無關區域路線重複取樣（實測 `createAntigravityTerrain` 由 `~4.3s` 降至 `~2.5s`，路線結果完全一致）。
  - 將 `#ag-loading-copy` 改為 `<span class="ag-loading__copy">`，避免舊版 `artwork.js` 直接寫入「地景準備中」覆蓋四語本地化進度文字。
- **C. 載入／錯誤遮罩徹底隱藏底層 HUD 與地標牌，並補齊錯誤畫面逃生口（`game_antigravity/app.js`、`styles.css`）**：
  - `enterLiveWorld()` 在 `world.isReady` 前保持 `#ag-hud` 隱藏，待 `revealWorldAfterReady()` 才顯示；`styles.css` 於 `data-ag-world-state="idle|loading|error"` 時一併隱藏 `#wisdom-labels` 與 `.continuous-boarding-hint` 並提高 `.ag-loading` 不透明度與 `z-index: 80`，且替錯誤卡標題套用 `max-width: 460px` 與 `text-wrap: balance` 避免單字孤行。
  - `renderLoadError()` 補齊四語錯誤說明與三個出口按鈕：**「重新載入」**、**「回到標題頁」**、**「純粹讀經」**（直接站內全螢幕開啟讀經器），避免在受限環境陷入無限重試。
- **驗證紀錄與限制**：
  - 靜態稽核通過：全異動 JS `node --check`、`scripts/build-seo.py --check`、`googlee0c995331ec518ae.html` SHA-256（`05359eab...`）、`node scripts/check-harbor-approach.mjs`（7/7 改善、`landPlanExactlyUnchanged: true`）、既有圖片檔相對 `origin/main` `M`/`D` 數為 `0`。
  - 本地 Chromium headless 實測並目視檢驗截圖：`--disable-webgl --disable-webgl2` 模式下單調推進載入至 `ready`（`canvases: 1`、`renderer: 'canvas2d'`、`modelStyle: 'storybook-2d'`、`0` 非 WebGL console/page 錯誤）、載入期 `hudHidden: true` 且 `labelsOpacity: 0`、方向鍵步行（`0.42`）、點擊「法輪遺跡」自動步行抵達再點主按鈕進入 `four-truths.enter.01` 劇情對話皆正常；一般 WebGL 模式維持 `renderer: 'webgl'`／`modelStyle: 'storybook'` 無退化；模擬 `world.js` 載入失敗時錯誤卡乾淨呈現三個逃生按鈕且點「純粹讀經」可站內開啟。
  - 未驗證項目：本次為 Linux 環境 Chromium headless 驗證，尚未於實體 iPhone / iPad Safari 或 Gemini 實際沙盒環境複測；另 `game25D/*/terrain.js` 模組層級幾何初始化屬共用引擎既有設計（未改動 `game25D/`），低算力單核環境下仍需數秒至數十秒，待後續若需進一步壓低可再評估改動 `game25D/`。

---

# 2026-12-13｜純粹讀經站內全螢幕承載、首頁風書架書封重設計與離線佛經詞庫

接續 `main`（`609810c`，PR #205），依作者確認與授權，於分支 `feat/sutra-reader-glossary-and-embedded`（PR #206，merge `cd03e57`）完成「純粹讀經」（`/sutra-reader/`）四項體驗升級並已透過 Pages run `49188729667` 合併發布上線：

- **A. 遊戲 PWA 內沉浸式全螢幕開啟（不跳出 PWA Scope）**：
  - `game_antigravity/reader-host.js` 新增 `kind: 'sutra-reader'` 承載支援，以全螢幕 `iframe#ag-hosted-view` 開啟 `/sutra-reader/?lang=...&return=ag&embedded=1`，並將父頁 URL 固定維持在 `/game_antigravity/?screen=sutra-reader`，避免 iOS/iPadOS/Android PWA 因離開 `/game_antigravity/` scope 而彈出 Safari 網址／分享列；內嵌關閉時發送 `sutra-reader:close` `postMessage` 回到遊戲封面且不誤啟動世界或序章。
  - `game_antigravity/app.js` 於 `window.load` 預先註冊獨立 scope `/sutra-reader/` 的 `sutra-reader/sw.js`，下載／開啟遊戲 PWA 時即主動預快取閱讀器外殼與詞庫；`sutra-reader/index.html` 補齊 iOS/Android standalone PWA meta 與 `apple-touch-icon`，保留獨立網址與獨立 PWA 安裝能力。
  - 殼快取與模組版本統一升級至 `sutra-reader-20261213-2`（涵蓋 `sutra-reader/` 與 `game_antigravity/{index,city,shelf,reader}.{html,js}`、`reader-host.js`）。
- **B. 首頁風森林綠木層板書架與輕量無字書封**：
  - 依作者附圖與首頁 `shelf.css` 風格重設 `sutra-reader/reader.css`、`reader.js`：森林綠書櫃、木紋層板（`.sutra-book::after`）、`.74` 精裝直式書封（書脊折痕、燙金內框、暗角漸層、`01 / 14` 編號、響應式 7/5/3/2 欄）與主題頁精裝書封橫幅（`.topic-hero`），暖紙／白底／夜間三主題皆已調校。
  - 新增決定性建置腳本 `scripts/build-sutra-covers.py`，由既有 14 本無字高清寬圖裁切為 14 張 `320×432` `.webp` 書封（`sutra-reader/covers/*.webp`，共 `510.4 KB`，較原 25.8 MB 寬圖縮減約 98%，並對多格漫畫頁單格精準去白框裁切），由 `sutra-reader/sw.js` `MEDIA_CACHE` 快取供離線瞬開；原 `sutra-reader/data/index.json` 與既有圖片檔均未更動。
- **C. 預快取佛經英漢＋巴利專詞詞庫（`sutra-reader/data/glossary.json`）**：
  - 新增 `sutra-reader/glossary/curated.json` 與決定性建置／驗證腳本 `scripts/build-sutra-glossary.py`（結合 MIT 授權 ECDICT 轉繁簡台灣用語＋精選佛法脈絡釋義＋四語巴利專詞）。
  - 產出 `sutra-reader/data/glossary.json`（版本 `glossary-20261213-1`，`3,171` 詞條、`137` 不規則詞形、`98` 日文片假名巴利專詞對映、`95` 巴利標記詞條、`260` 筆含「佛法脈絡」釋義；gzip 後約 `150 KB`），涵蓋全 69 篇中英白話共 `79,364` 個英文詞符（`missingTokens: 0`，100.00% 覆蓋），已納入 `sutra-reader/sw.js` `SHELL` 隨 App 預先快取（非懶載入）。
- **D. 點字彈卡互動、英日巴利底線提示與閱讀設定開關**：
  - 新增 `sutra-reader/glossary.js`：繁簡中文中英白話 `.text-en` 採**免切 DOM** 設計（`0` 個額外 `<span>`，以 `caretPositionFromPoint`／`caretRangeFromPoint` 即時取詞並配合 `CSS.highlights` 標亮）；英文／日文介面僅對精選巴利專詞加上細緻虛線底線（`.pali-term`）與頁首輕量提示，且完全保留日文 `<ruby>`／`<rt>` 結構。
  - 詞卡顯示「一般釋義＋佛法脈絡」，依作者意見**不加發音鍵**；點英文詞／巴利詞彈卡時不收合工具列亦不翻頁，詞卡開啟時點中文段／空白處／卡外僅先關閉詞卡，再點一次才恢復原本收合工具列或翻頁行為。
  - `sutra-reader/state.js`、`i18n.js`、`reader.js` 於 `Aa` 閱讀設定新增四語「點選英文查單字」（`wordLookup`）開關，**預設開啟**。

### 驗證紀錄與限制
- **靜態與資料稽核全數通過**：所有異動 JS `node --check` 通過；`scripts/build-sutra-glossary.py --check`（79,364 詞符 0 漏詞、3,171 詞條、153,534 bytes gzip）、`scripts/build-sutra-covers.py --check`（14 檔 320×432、510.4 KB）、`scripts/build-sutra-reader.py --check`、`scripts/check-sutra-reader-corpus.py`、`scripts/build-seo.py --check` 全數通過；`googlee0c995331ec518ae.html` SHA-256 保持不變；既有圖片路徑相對 `origin/main` 的 `M`/`D` 數為 `0`。
- **瀏覽器實測與逐張目視檢查（Chromium headless）**：已於本地靜態伺服器實測並目視檢驗所有畫面——`/game_antigravity/?screen=title` 預註冊 `/sutra-reader/sw.js` 並預快取 `glossary.json`、站內全螢幕開啟與返回封面（不啟動世界）、桌機 `1280×820` 與手機 `390×844` 暖紙／夜間書架 14 書封完整解碼、主題頁書封橫幅、繁中暖紙與簡中夜間免切 DOM 點字彈卡（`0` 個 `.text-en span`、不透明實底卡片、無發音鍵）、先關詞卡再切工具列手勢、`Aa` 開關關閉與重開、以及英／日文巴利虛線底線與彈卡（`paliInsideRuby: 0`），全程 `0` console／page error。
- **未驗證項目**：本次為 Linux 環境 Chromium headless 驗證，**尚未於實體 iPhone / iPad Safari、已安裝之系統主畫面 PWA 進行真機全螢幕無網址列、觸控取詞與原生雙指縮放實測**。

---

# 2026-12-13｜北海海岸與海面色差／航道、心靈城池／介面細節、讀經電子書全文收錄與重點底線

接續 `origin/main`（`738f7a9`），依作者逐項回報與授權，於分支 `fix/northsea-coasts-and-seams` 一次完成四批共 12 項修正並已透過 PR #205（merge `609810c`）合併上線：

- **A. 遊戲介面、命名與城池修正**：
  - 全面將「六門城池」更名為「心靈城池」（四語：`zh-Hant` 心靈城池、`zh-Hans` 心灵城池、`en` City of the Mind、`ja` 心の城），同步涵蓋大小地圖、HUD、總覽按鈕、城池頁面、書架與 `play/`，保留 SN 35.245「六門城喻」原典解說。
  - 修正城池內「標示字框」被模組與角色圖遮擋的問題：`play/city/modules/scene.js`、`scene.css` 改將所有 `.mod-city__world-label` 統一掛載於最上層 `.mod-city__label-layer`（`z-index: 120`），保證永遠位於建築模組與 NPC 之上。
  - 於四語設定視窗完全移除版本字串（`.ag-settings__note`）。
  - 移除序章跑馬燈下方重複的「略過並前往地圖」按鈕，僅保留單一置中按鈕。
- **B. 北境海域色差、方塊補丁與船隻卡點修正**：
  - 修正正念沙海與精進平原之間、以及禪定竹林與智慧王都之間北海岸的垂直斷差、色差與船隻無法直行卡點（`game_antigravity/northern-water-gates.js`、`terrain-patch.js`、`ocean-context-data.js`、`world.js`）；並為 `.continuous-piece[data-region="sandsea"]` 上緣角落補上窄幅 `clip-path`，防止退場海水窗露出原天空雲角。
  - 以原生 SVG `ocean-context` 遮罩（共 22 筆，實境＋山海古圖共 44 處套用、0 跳過；保留 `fjord-sea-mouth` 完整原 alpha）自然退場北峰海岸 `northern-join-1..4`（信島右上、精進島左上、定島左上、定島與智島之間）及 `northern-peak-discrimination-{west,east}-junction` 的方正色差補丁。
- **C. 北海岸上下顛倒重繪修補（不覆寫既有 2,228 張圖檔 blob）**：
  - 於 `game_antigravity/assets/` 新增 6 張柔邊羽化 `.webp` 貼片並掛載至 `game_antigravity/world.js` `visualPatches`：四不壞淨港左岸上方（`coast-fjord-north-west-upright-patch.webp`）、正念沙海北岸西／東段（`coast-sandsea-north-west-upright-patch.webp`、`coast-sandsea-north-east-upright-patch.webp`）、禪定竹林中段與竹林—王都銜接西段（`coast-bamboo-mid-upright-patch.webp`、`coast-bamboo-wisdom-west-upright-patch.webp`）、以及智慧王都北岸東段（`coast-wisdom-north-east-upright-patch.webp`，銜接既有 `coast-wisdom-north-upright-patch.webp`）。
  - 統一 `game_antigravity/`（`?v=north-coast-20261213-1`）與 `play/city/`（`?v=city-labels-top-20261213-1`）模組快取版本，並稽核確保共用單例（`i18n.js`、`scene.js`、`reader-host.js` 等）無重複載入分叉。
- **D. 純粹讀經（`/sutra-reader/`）阿含原典全文收錄與遊戲相關節錄畫底線**：
  - 自釘選版本 `suttacentral/sc-data` commit `23faa2d0b212c8825e9dd6854556e02afe064a53` 下載並歸檔全 57 篇原為節錄之大正藏／CBETA 阿含經全文 HTML 至 `sutra-reader/agama/sources/`（附 SHA-256 清單 `sutra-reader/agama/retrieval.json`），新增決定性解析器 `sutra-reader/agama/parse_html.py`（處理 CBETA `t-gaiji` 組字碼、段／偈分類與尾題保留）並於 `scripts/build-sutra-reader.py` 建置全文＋遊戲相關節錄精準字元區間。
  - 全 71 篇漢譯經典（70 篇阿含＋心經 T 251）、69 篇南傳中英白話、69 篇現代日譯皆已達 `availability: "full"`（僅金剛寺版《安般守意經》學術論文手抄本引文及 2 篇延伸論典誠實維持 `excerpt`）。
  - `sutra-reader/reader.js`、`reader.css`、`i18n.js`、`index.html`、`offline.js`、`sw.js` 升級至資料版本 `reader-cec0bcbc647d7f77`、殼版本 `sutra-reader-20261213-1`，在暖紙／白底／夜間三主題與繁簡中文皆以 `<mark class="game-excerpt">` 底線標示與遊戲／繪本相關之原典節錄（共 76 篇正文、157 段落）。

### 驗證紀錄與限制
- **靜態與資料稽核全數通過**：所有修改 JS `node --check` 通過；`node scripts/check-harbor-approach.mjs` 通過（7/7 案例、7/7 改善、`landPlanExactlyUnchanged: true`）；`ocean-context` 22 筆與 `solveMotion` 船隻直線橫越沙海—平原（`x=4450..5100`）及竹林—王都（`x=8800..9750`）皆 `blocked: false`；`scripts/build-sutra-reader.py --check`、`scripts/check-sutra-reader-corpus.py`（57 歸檔阿含 SHA-256 與全文逐段核對、76 篇／157 段底線）、`sutra-reader/japanese/audit-originals.py --check`（74 漢譯底本同步）、`sutra-reader/japanese/build.py --check`（69/69）、`scripts/build-seo.py --check`（15 頁／sitemap／robots／Google 驗證檔）全數通過。
- **資產與驗證檔保護**：`googlee0c995331ec518ae.html` SHA-256 保持 `05359eab14af74d4d9e757d4c4c179ee57c1c455986e09c0bebbdee637f86225` 不變；既有圖片路徑相對 `origin/main` 的 `M`/`D` 數為 `0`。
- **瀏覽器視覺實測（Chromium headless）**：已於本地啟動靜態伺服器實際擷取並逐張目視檢查：城池 18 個標示全在模組與 NPC 上方、四語「心靈城池」、序章單鍵、設定無版本字樣、8 個北海銜接與方塊退場視角、6 張新掛載正立北海岸實景與山海古圖、以及讀經電子書暖紙／白底／夜間三主題與 SA 322 / SA 560 / MN 118 全文底線，全程 `0` console／page error 與 `0` failed request。
- **未驗證項目**：本次為 Linux 環境 Chromium headless 驗證，**尚未於實體 iPhone / iPad Safari 或系統 PWA 進行真機觸控與手勢實測**。

---

# 2026-12-12｜純粹讀經、四語專頁與世界修正已完成上線

正式入口：[純粹讀經](https://sutra-zen.github.io/sutra-reader/?lang=zh-Hant&return=ag)／[遊戲](https://sutra-zen.github.io/game_antigravity/)。今天PR191～202的完整實作、精確檔案清單、原失敗、測試及發布鏈見[全日交接](DAILY_HANDOFF_2026-12-12.md)；接手請先讀[下一位AI指令](NEXT_AI_PROMPT_2026-12-12.md)。本次最後提交僅補文件與證據，產品程式保持最後已發布版本。

最後產品PR202 merge `e57e7ebc6a56fca0d629135ab53f7e79889a2eb0`：Pages49005670108成功、280正常TLS、三北境視角及真進港／下船通過。現行18原生遮罩／36節點；海口保留原alpha與遮蔽，已消除近港裁切岩壁／天空碎片。E導航、物理海域gates及進度不改；[正式證據及五張畫面](sea-water/releases/202/release-proof.json)。D19與E功能通過／視覺finding是保留的歷史快照，不能改寫為當時全面視覺通過。

純粹讀經最新功能PR199已正式通過274TLS／四語讀經與專頁各4實際流程；資料仍 `reader-53bf595caff15780`、殼 `sutra-reader-20261212-2`。14主題、96來源卡完整映射91條目；88選經中77至少一種全文、11節錄，另3延伸。69完整南傳中英＋69官方現代日譯＋74原漢譯／延伸共212正文。72漢譯經典底本本身的現代日譯仍待核實，另2延伸；實際JA/EN逐段對齊0篇，未冒充阿含日譯或將SAT漢文標成現代日文。指南操作UI與原讀本四語，原中文分析保留原文。

十四本經文視窗112組、指定22場面、提供者12及快取／三入口追加分開保留；試玩33項通過。舊立即focus判斷及harness預載取消的失敗照原報告保留，沒有修改產品來迎合測試。全日2,228原圖片路徑的Git blob完全相同，六處原內嵌封面另有原位元組保存；[保護核對](releases/2026-12-12-final/asset-preservation.json)。原被否決的remote-v3仍未使用，實際載入remote-v2。

[四語實際畫面](reader/SCREENSHOTS.md)、[涵蓋率](reader/COVERAGE.md)、[測試](reader/VALIDATION.md)、[最後交付索引](releases/2026-12-12-final/README.md)。Chromium手機／iPad直橫式與觸控模擬不是實體Safari／系統PWA／原生pinch測試；未宣稱新玩完十四本或任意海面的全域最短路線。以下保留各批當時紀錄，現在狀態以本節和全日交接為準。

---

# 2026-12-12｜北境海水色已上線，較近合法進港點完成驗證

海面[PR200](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/200)已正式發布：merge `2bc5174a0b5e15bad2211a664003178c8f389682`，Pages49001095060成功、280正常TLS及3個正式視角通過。19張景物圖只在安全海水context套用獨立alpha遮罩，保留原圖、雪岸、岩石、碼頭與浪；原底海UV不改。[證據及畫面](sea-water/releases/200/release-proof.json)。

E航路修正另批：補齊已確認海水空帶，從原碼頭合法進入範圍選較近點；完整船身與轉向／原靠港資格保持。七條CPU路線、122障礙、32水面方向、三近港motor及真5／14 CTA前後抵達／存檔通過。作者座標未知；近港例減少57.3125圖面像素西繞，仍須避開正下方港口建築，沒有宣稱全面直線。E正式發布結果待補，[本地驗證](harbor-approach/README.md)。

[今天從PR191起完整交接](DAILY_HANDOFF_2026-12-12.md)與[下一位AI指令](NEXT_AI_PROMPT_2026-12-12.md)持續記實際發布結果；所有舊美術／原典／遊戲schema保留。

---

# 2026-12-12｜全十四本經文視窗複驗與讀經重試／語言返回修正

原「點擊下方經文後關不掉」的共享修正已逐本驗證：四語×十四書×兩方向共112組，實際點X／繼續／Escape、捲動、返回地圖、關閉後Next／Previous均通過；另22個指定經文場面補測。唯一立即焦點判斷的失敗由三次相同流程確認為原生close後12～37ms的blur時序，沒有顯示中的視窗關閉失敗，不增加不必要焦點程式。Chromium尺寸／觸控測試仍非實體Safari保證。

試玩另完成33項新遊戲／已完成複習、必要對話、原經新分頁返回、設定、音樂與Back／Forward檢查。修正來源動作英日文字只在真正連到SuttaCentral時顯示該名稱，本站導讀則顯示一般原典／完整來源說明；保留原經文與既有節點。提供者12案及最終cache cohort的實際history／source close追加檢查獨立記錄。

純粹讀經發現更新時仍留舊目錄會讓重試循環，已改為明確重試時重新取本站目錄、以版本＋正文ID＋SHA區分記憶體快取，保留語言／實際經本／定位／字體；R2殼版本20案離線／換版回復及原25案UI通過。專頁以URL指定語言後返回繪本的情況也已修正：只記自己的語言偏好；儲存被禁止時只認同源同題書籍referrer，不採外站／其他書來源。直接返回／別名字形／拒絕儲存／負向referrer等新增9案通過。C資料版本 `reader-53bf595caff15780`；212正文與3,690段落仍與PR197逐一相同。

詳見 [試玩及經文視窗](game-playtest/README.md)、[當日總交接](DAILY_HANDOFF_2026-12-12.md)與[下一位AI prompt](NEXT_AI_PROMPT_2026-12-12.md)。PR197正式證據與PR198正常TLS268檔／公開返回語言finding皆保留；本批[PR199](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/199)已正式發布：merge `3767f6dfa874651c8b1d5d77210ed8e48c82c70f`，Pages48998688468成功，274／274正常TLS及四語讀經／專頁各4實際流程均通過；[正式證據](reader/releases/199/release-proof.json)。

作者後續提出的海水方形色塊與進港繞路另批處理：已定位為岸景殘留海水矩形及北海圖下方可見海水的假性void邊界，尚未在此節冒稱已修正上線。所有原圖、原典、遊戲schema、完成權限保持；後續最新總交接將列實際結果。

---

# 2026-12-12｜十四專頁同步新版封面與四語繪本入口

接續已正式發布的 [PR197](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/197)，merge `00ca93cf8cd888f2242a867fd4a1436e0b0799ce`。該版 Pages `48992872859` 成功，正常TLS237／237檔與四語實際入口、返回、特大字、遊戲存檔不變及日文快取離線重開通過；[正式證據](reader/releases/197/release-proof.json)。

作者追加要求後，十四個心智圖專頁改用與遊戲相同的核定寬圖封面，語言選單提供繁中／簡中／English／日本語，介面標題、導覽、來源動作及繪本入口一起切換。原專頁導讀／心智圖原文／漢譯原典保留原語文並明示；繪本連結保留場景與語言，直接沿用現有新版寬圖、四語字幕／經文及網頁疊字，返回專頁保留所選語言。手機閱讀動作及語言選單至少44px，封面完整顯示、動作移到圖下。

補上較早三本共用字幕按鈕的四語字樣，十四書HTML只更新共用程式query；原圖、原文、分鏡／頁數與進度未變。六處唯一舊內嵌WebP已先原位元組保存到 [legacy-covers](guide-assets/legacy-covers/)，不刪除舊圖。本批reader資料版本 `reader-f7f5873b3f206cad` 因專頁雜湊重建；全部212正文ID及3,690段落物件逐一與PR197相同。建置有可重跑injector及hook，詳見 [專頁交接](guide-assets/README.md)。

本地四語14專頁56案、14原讀本56案、轉向／返回及44px追加9案通過，保留5,547分析／來源段落與154原典blockquote；所有建置同步、SEO15頁、來源與版本核對通過。兩項42→44 CSS小修另做針對檢查，沒有重寫整套測試通過時間。實體Safari／系統PWA未測。[本批證據](guide-assets/validation.json)。本批exact merge／Pages／公開操作會在上線後當日總交接記錄；此前「專頁待辦」段為PR197發布當時狀態，以本節及最後總交接為準。

---

# 2026-12-12｜純粹讀經正式閱讀器

新增 `/sutra-reader/`，兩個遊戲封面依序為開始／繼續、純粹讀經、設定；先封面，選旅程才執行原序章／首趟電車。AG世界改為選旅程後才載入，原完成退場、待處理劇情及明示地圖深連結保留。讀經獨立且不寫遊戲進度／繪本書籤，返回封面不重播序章。

十四主題、96張原來源卡合併91條，88選經含77至少一版本全文／11原專頁節錄，另3延伸資料。212份共用正文：69完整中英、69官方関西現代日譯、74漢譯／延伸底本。日譯不冒稱漢譯阿含本身全譯；72漢譯經典底本另列待備，正式日英對齊0篇，功能以明示獨立資料測試。所有原字、題記、MN10內DN22補讀、來源與授權保留；來源抽屜依實際經本署名。作者新指示的十四張主題封面已引用遊戲目前實際寬圖；舊圖未刪除。

三色／四級字體、段落ID＋段內比例定位、獨立存儲、語言顯示開關、ruby、可收合工具列、目錄與來源、回封面、版本／SHA驗證和僅 `/sutra-reader/` 範圍的離線worker已實作。詳見 [Reader README](reader/README.md)、[涵蓋率](reader/COVERAGE.md)、[驗證](reader/VALIDATION.md)、[四語畫面](reader/SCREENSHOTS.md)。入口42、UI25、聚焦版式8、獨立檢查57、離線17各組通過，新增封面四語56圖解碼另測；不相加為唯一頁數。Chromium模擬不等同實體Safari、原生縮放或系統PWA安裝。舊封存SHA／重製前基準檢查的限制如實記錄。正式merge、Pages、正常TLS及公開操作證據將於發布PR和上線後的當日總交接補上。

作者另要求十四個心智圖專頁同步新封面、四語介面和繪本語言連結；正以獨立後續批次實作，未在此閱讀器發布節冒稱已完成。完成發布後，依作者指示再提交今天PR191起至本功能／專頁更新的總交接與下一位AIprompt。

---

# 2026-12-12｜語言選取按鈕 hover 對比修正

接續已發布 [PR195](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/195) merge `5d6033d8e9f96ffb5e5f36c86848bc95eac5fd67`。四語正式站五案功能已通過，但實際點 English 後發現觸控黏住hover，通用按鈕的深底規則蓋過選取金底，仍留深字而不易閱讀；[原發布證據](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/195#issuecomment-7653514356)如實保留此finding。

只在原選取語言CSS selector加入既有ag-chip-btn類別，提高權重使後方原金底／深字規則正常勝出；不改色值、字級、版式、JS、存檔或圖片。index／shelf只更新此CSS query。真app四語×手機tap／桌面click+hover共8狀態全部保留金底、文字完整可讀，八案實際hover皆true，0console/page/HTTP錯，瀏覽器已關閉；主負責者親看選取後English截圖。原四語整體8案98狀態／正式站5案等證據保持其原來源，不冒稱在此純paint delta再全部重跑。見[小修驗證](../game_antigravity/language-choice-validation-20261212.json)。正常PR與managedmain/rootPages發布結果另記該PR。

---

# 2026-12-12｜全遊戲四語介面與最新對話

本批由已發布 [PR194](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/194) merge `3b9f41c634f6c91654d46193ebdc86fda4ce2296` 開分支 `feat/game-antigravity-four-languages`，依作者「上述修正後，全部介面和對話做多國語」指示繼續完成。前批音樂／片尾／古圖等正式站49檔與5案證據見[發布留言](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/194#issuecomment-7652773099)，遙控器候選已否決，仍載原 remote-v2。

現行 `/game_antigravity/` 的封面、設定、HUD、書架圖、山海古圖、地標、城池、書架、角色心聲、主線對話、完成通知、序章／電車與結局皆接繁中／簡中／English／日本語。語言沿用原偏好欄位，同頁立即重貼文字而不重建世界、音樂或對話進度；儲存失效仍保留當頁記憶偏好，同源子畫面讀取父偏好。靜態 HTML 明確註冊翻譯，動態元件各自刷新，沒有全文件盲目 MutationObserver。三份新增語言 manifest 保留相同 App ID／scope／起點與圖示。

對話逐項取目前 `play/story/handoff.js` 的78事件，而非舊 raw dialogue.json：4,430繁中碼點及全部換行、ID、動作、原來源、前後場順序不改；以逐ID原文比較防止日後新原文套入過時譯文。另涵蓋8種角色、實際派生按鍵、13個完成通知與地名。保留四念處綠洲、四禪石窟、七覺支雪峰及雪峰聽聞滅諦山門開啟的最新敘事。十四本繪本的原資料、四語內容與原有頁數完全不改。

城池8組引文使用 SN35.245 官方英日原句；片尾保留漢譯《雜阿含262》，英日另列「相關巴利經文 SN12.15」兩句與完整署名／授權。SA262整篇主平行為SN22.90，沒有把SN12.15標成整篇完全平行。英文 Bhikkhu Sujato／CC0，日文 関西パーリ語実習会／CC BY-NC-ND3.0，經文不改寫、不把創作對話歸給譯者。全部原典綁定及pinned來源見 [localization-sources](../game_antigravity/localization-sources-20261212.json)。

共享音訊、城池、對話與結局僅增加可選翻譯回呼，未傳參數的舊頁保留繁中行為。語言切換保留目前對話／動畫比例／焦點，不新增閱讀完成或寫入主線狀態。英文／日文長字幕和來源可自然折行及捲讀；短橫式封面用兩欄讓開始與設定按鈕完整可見，英文書架矩陣沿原捲動容器加寬欄位／術語小框，繁簡日文的書架矩陣與既有繪本導航版式保留。另修正原設定頁標題與返回按鈕重複ID，真正「回到標題頁」按鈕恢復可操作。最後實際往返測試另抓到父層古圖modal遮住同源城池，已在成功開啟子畫面時以原生close正常清理，也涵蓋browser Forward，沒有用強制點擊繞過。

最後同一來源的四語手機／iPad八案98個實際狀態通過，含真settings按鈕、城池出處／心聲、book初始與返回、開古圖後browserForward仍可操作TOC、原remote-v2與英文直式小框；另兩案將英文四聖諦整張卡捲入viewport驗完整可見。1,924筆實際來源response body與凍結SHA一致，0 console/page/HTTP與意外request錯；17筆精確音樂換來源取消另列。原圖及重點截圖由主負責者與獨立QA親看，見[本批驗證](../game_antigravity/localization-validation-20261212.json)。

分項驗證依各自凍結來源記錄：對話／通知960狀態、序章／電車24狀態、實際AG overlay120狀態與舊呼叫9狀態；app與片尾21個針對性案例，另補真返回標題2案；城池／書架412主要狀態、100補充狀態及3次真往返；世界四語、3尺寸與記憶偏好傳入繪本通過，SVG字形無重疊。中央語言的儲存故障、父子同步、文字所有權及合成pageshow4項通過；英日封面8組、英文矩陣實際字墨另驗。這些不等於重跑整個遊戲或片尾十三段全部自然路徑；前批完整片尾自然路線另有證據。

修改模組的相依匯入以同一query cohort `game-four-languages-20261212-1` 封閉，65檔僅作query更新的精確前後recipe獨立保存；必要舊入口也只換匯入query，不改舊遊戲內容。可變音樂／store／prefs／scene等單例圖核對通過，既有純資料故事表的兩個query保留原樣。共2,292個原圖／原稿／原典與核心存檔相關路徑保持；JavaScript語法、JSON、AG四頁唯一ID、SEO15頁及Google原SHA檢查通過。各初測selector／focus／媒體正常取消等方法失敗保留，最後整體來源綁定、正常TLS exact merge及正式站操作另記發布PR；Chromium模擬不等同實體iPhone/iPad Safari或已安裝App。

---

# 2026-12-12｜讀本音樂、片尾同步與介面細修

基於已發布 PR193 merge `f6f22fd5e0b4f2b48bc7386c9c699502866a3d1b`，分支 `fix/reader-music-and-ending-sync`。作者已授權驗證後直接發佈；本節記錄實作與本地證據，確切 merge／managed main-root Pages／正常 TLS 正式站結果另記本輪發布 PR。後續全遊戲四語選單與最新對話整合是另一步工作，尚未由本節宣稱完成。

主遊戲以同源 reader/city/shelf iframe 保持同一個音樂擁有者與既有 collection/story store；進書先切故事音樂，回地圖恢復探索曲，隱藏世界暫停繪製。原讀本／城池／書架 URL、直接進入、重新載入、歷史返回與閱讀資格／完成後完整退場及通知保留。主頁安全區轉送至子畫面，圖片仍滿版。Chromium 原基準未重現作者裝置的靜音，沒有將未證實的殘留結局節點說成根因；只對可見 ending 判斷作防護。

片尾移除「看下一段／看完這一段」，保留暫停與完整一頁播畢後的原翻頁。新圖須通過當前請求 token、load/decode 及可見兩幀，才出字幕並啟動原速度時計；失敗只顯示重試，靜態／減少動畫模式也須完整閱讀。原十三段／三圖、原典與完成旗標不改。

四念處、安那般那五蓋旁白恢復共用置中上方帶；七覺支 p7 惛沉移到小怪獸上方字幕下方，日文保留完整振假名。四向四果 p14 的兩個上方金色欄位局部下移對齊文字。四念處遙控器新候選被作者指出按鍵方向錯誤，已恢復本批前原本正確的 remote-v2，不為外形方正再重畫；新候選僅保留紀錄而不載入。精進平原的小茅屋屋頂加入完整腳掌阻擋與舊存檔合法路面恢復，旁邊真正道路保持通行。

古卷紙新增透明背景 PNG，原白底版保留，紙外不再顯示白色矩形；古圖移除重複「五根五力群島」點、保留「信島・信根信力」，現為32個點；其餘座標、實際閱讀資格與主線目的地不變。工具原生1951×806，整幅重採樣至2612×1080，PNG交付，沒有宣稱原生即交付尺寸；生成紙內為近不透明柔和alpha，不宣稱全255或逐像素不變。四如意足、四禪、五根五力、七覺支最後「閱讀說明」的重複「經典依據」子標只在呈現層隱藏，正文、經典出處、七覺支來源表、安那般那真正修行總覽保留。

本地驗證按實際凍結來源分列：音訊9案38狀態，四語字幕64案176狀態、七覺支32案48狀態及各補充生命週期；結尾原自然全路線與慢圖／失敗重試／靜態時計分批通過；四語金框手機/iPad八組（遙控器候選的既有測試不列接受）；屋頂13項CPU、7項實際輸入；結尾小標4本×4語×2尺寸×原生/AG共64案；透明古圖手機/iPad兩案。未預期 console/page/HTTP 錯誤為0；音訊靜音切來源的兩筆已知 ERR_ABORTED 另列，沒有隱藏為無請求中斷。原始私有方法錯誤與失敗報告保留，cache query-only closure另有完整前後雜湊，沒有冒充全部案例在改query後重跑。

2256個原圖路徑完整保留且未修改；十四本原 book-data、catalog、原劇本／最新編譯對話、進度 schema 與 Google原檔保持。JavaScript語法、JSON、diff、SEO15頁及Google SHA檢查通過。主負責者親看手機/iPad重點截圖。共享音訊的瀏覽器自動播放仍受政策限制，Chromium觸控／安全區與合成生命週期檢查不等於實體iPhone/iPad Safari或已安裝App測試。美術與片尾來源見各新增 correction/provenance JSON。

---

# 2026-12-12｜繪本細修、寬圖載入與古卷軸總覽

本批基於 main `65dc7109ac0473cdc20c10a0dac3d20d1a6775f1`，分支 `fix/aggregates-labels-wide-tone`，整合作者連續提出的修圖、四語疊字及地圖問題。作者已授權完成驗證後直接發佈；本節為實作交接，確切 merge SHA、managed main/root Pages 與正常 TLS 公開站驗證另記發布 PR。原有歷史交接與驗證紀錄保留。 本批發布及正式站證據集中於 [PR #193](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/193)。

十四本讀本只載入已核定的故事寬圖；原圖鍵保留作對照與幾何計算，不再把舊窄圖當作可見的先載／失敗回退。空白 SVG 保持原始框比例及可及描述，新寬圖須與當前請求一致且完成解碼才顯示，慢網路和故障顯示四語載入／重試提示。所有舊原圖、先前寬圖及原始故事資料均保留，沒有刪除。四聖諦獨立讀本的原生三影片資源卡是明示的非故事例外；遊戲同頁沿用既有核定寬圖，不把例外用作故事載入失敗的回退。三本原有「片頭」標記從目錄移除並隱藏其視覺標題，內文與可及描述保留；真正的末尾編者說明統一四語「閱讀說明」，各書真正的故事章節／修行總表標題保留。

本批美術及定位修正包括：五陰的色受想行識四語術語、月亮場景左右色調與量杯10／5／0；六處身識移至額頭附近、鼻／舌／意四格依眼的角色模型重繪，鼻識圖示移除奇怪垂根；四不壞淨八幕的角色／兔子／學士服一致性與聖戒成就連續岸線；四念處前後快轉遙控器六鍵對應及兩張暫停牌移除懸空繩；四正勤生欲小貓姿態；四禪第20～123步共16塊牌子與四語字一同抬高到腿前；五根五力三幕共用的晴／雨河道移除右前景散石。五蓋橫式旁白確實截斷的四念處、安那般那解除局部行高上限，另核對四正勤及四禪的代表旁白，未見同樣截斷；七覺支五蓋詞回到對應小怪獸旁。八正道只移除經文標題重複的編輯性「節錄」後綴，保留原引文及真正授權／出處說明。

遊戲古圖改為土黃色卷軸紙與簡化 JRPG 山海圖；紙面可延伸至手機兩側，中央完整地圖和原33個地點／14本書入口保持同一座標。書架頁、地點權限、點選／前往、玩家位置與即時步行場景沿用原控制器。移除峽灣近岸背景棚船的局部疊圖，讓玩家船不再壓過另一艘船；王都瀑布只讓完整腳掌落在實際木橋及岸頭，舊導引點投影回合法橋心，未改存檔格式、進度或其他區道路。

對話全面核對現行地名，以附加的 `play/story/dialogue-place-updates.json` 修正28個事件49個已明定欄位，其中8段口白；原 `dialogue.json` 位元組不改。編譯器驗原SHA及每欄before原值再套用，保留78事件、76段口白、14書流程、ID、動作、來源連結與結局旗標。四念處綠洲、四禪石窟、七覺支雪峰、四不壞淨港等同步至設定／無障礙場景描述；雪峰末段改為聽路人說滅諦山門已開、花海像仙境，邀請走回去看看，接續仍為獨立通知與自由地圖，不自動開下一冊。

驗證按各次固定來源與方法分開記錄，不把中途修正前的失敗改寫為通過，也不把不同批次觀察數加成唯一閱讀頁數。十四本編輯標題112案及8案生命週期、寬圖對照168個鍵與14書可及描述／幾何比較、各書受影響的四語手機／iPad／短橫式／直式、實際對話及木橋輸入均有分項證據；四禪104個受影響cue的2,496狀態由保留的通過批次與針對修正的416短橫式重測組成，另有64普通橫式及64直式。最終來源、方法雜湊、範圍和保留的失敗由[本批驗證索引](../game_antigravity/reader-corrections-validation-20261212.json)及各書新增美術／修正紀錄綁定；晚期快取query與單一透明度可及性修正另附等價比較，不冒稱全部舊案例重新執行。寬圖最終46案由原批42案與四案針對私有完成等待條件的重測組成，共204個狀態觀察；原四案的networkidle逾時、所有實際請求已終止的逐請求證據與兩個方法雜湊保留。重測仍檢查每個請求及回應本文、當前圖解碼與畫面穩定，沒有放寬產品錯誤。Chromium的手機／iPad尺寸與觸控模擬不等同實體Safari或App。

新圖使用獨立檔名，保留工具原生候選、實際prompt、來源及雜湊；完整重繪的工具原生約1951×806，再全幅正規化為2612×1080 PNG，不宣稱原生2612。少數道具／腦圖示／標牌採工具局部修改與明示alpha合成，另驗保護區像素。沒有對既有圖片降解析度或有損重壓。SEO15頁、原Google驗證SHA、編譯及語法按最終批次檢查；舊遊戲、音樂、catalog、閱讀頁數、四語引文與存檔結構保留。

---

# 2026-12-12｜第14本《七覺支》四語高清寬版

本輪基於 main `a7fff67c00c636e7293a876e2f00890c3f8238a7`，分支 `feat/seven-factors-multilingual-wide`。作者授權完成並驗證後直接發佈。原12頁內36個 cue 加片尾，共37個閱讀步；保留所有繁中字句、經文、標點、時間、分鏡、相對導讀連結及原始 page＋cue 模型，繁中直接使用原頁面陣列。四語內容完整，並修正本書書籤重載時扁平索引與 page＋cue 未正確對映的問題；進度資料格式及共用程式不變。

十二張插畫依原圖做忠實的清楚手繪全幅寬版，保留橘色小貓、金色僧衣、故事動作與中央敘事區，兩翼延伸森林、湖水和花草。五蓋場景原本為僧衣坐姿，與其他書的黃外套行走版不同，因此保留本書故事重新擴圖。第11、12幕共14處圖上術語去字後改四語網頁標示，另翻譯原有14處 HTML 教學字；日文名詞附振假名。五蓋上方三個日文教學詞採明定的3.2cqw排版；昏沈分為兩行並保留こん／じん的完整讀音與名詞，其他詞句與振假名保留；繁中原字級及共用字幕／經文字級不變，未使用執行期縮字。原圖、原資料及13.jpeg完全保留。交付圖為2612×1080，以實際生成的1949～1952×806～807原生完整畫幅作 Lanczos 正規化、progressive JPEG90／4:4:4，沒有裁切或額外銳化，不宣稱原生2612或無損。原生尺寸、實際提示、父圖與雜湊見[美術來源](../seven-factors/book/artwork-provenance.json)。幾張圖在實測中微調角色、手掌、澆水、除草或漂浮種子的相對位置，以避開標準控制與可見經文；失敗候選與原生稿保留。

英文16組不同經文、31筆出現，逐字採 SuttaCentral Bhikkhu Sujato／CC0。日文兩組經文（SN54.13、MN10，共7筆出現）逐字採 関西パーリ語実習会並完整署名 CC BY-NC-ND 3.0；另14組、24筆明示為依本書漢譯原經製作的 SutraZen 日文編譯，附漢文原句、原導讀及 SAT 出處，不冒稱關西譯文。實際查得《南傳大藏經》第16卷上《相應部經典五》渡邊照宏日譯，授權未獨立確認，因此僅記錄研究來源而未收入遊戲。SAT 主要供核對漢文大正藏，未標成現代日文翻譯。完整綁定與授權見[經文來源](../seven-factors/book/sources.json)。

介面沿用最新共用底部經文帶、右上兩行進度、完整經文視窗、字幕切換、純賞圖、自動播放及觸控；普通橫式上一頁／下一頁固定在左右中央並保留實心樣式。第11、12幕在短橫式將整張圖、原中央框及疊字一致等比容納，依實際字墨與物件界線計算，不移動共用經文或按鍵；同幕六個 cue 幾何位置固定。原第11幕左右遮暗延伸到寬圖，中央念覺支燈籠保持明亮。新圖及定位資料成功解碼後才顯示衍生標示，故障回退、純賞圖、轉向、隱藏及離頁還原各自擁有的樣式。

最終接受紀錄共46案、880個狀態觀察：四語手機／iPad橫式逐頁296、繁中／英文獨立讀本148、短橫與直式324，以及實際操作、自動播放、來源視窗、故障／生命週期、安全區模擬與完成流程112。遊戲整合與獨立讀本的繁中手機流程合計74次實際書籤重載，S11八組遮暗像素檢查完成。前置另驗S04四語24狀態與原生英文短橫式全部37步，不計入880。接受結果由同一85份產品來源的完整R3主測45案／872狀態，加上補強返回地圖實際worldReady與網路就緒後的一案8狀態重測組成；補強僅限私有完成流程測試，其他45案方法與所有產品檔不變，沒有忽略網路錯誤。原R3及重試曾記錄explore音樂請求中斷，缺乏當時逐請求時間戳，未追溯宣稱確切原因；原始失敗、診斷與兩套方法雜湊保留。所有接受案例無非預期console／page／HTTP／request錯誤，瀏覽器全數關閉、各批來源與方法固定。JavaScript語法、SEO15頁、Google原SHA、原圖／原稿及修改範圍檢查通過。主負責者實際目視選圖與重點截圖；詳細分批結果、來源、方法與限制見[validation.json](../seven-factors/book/validation.json)。

本書是最後一本重製工作，但遊戲原主線順序仍在四向四果之前。完成時保留三段原退場對話→獨立章節通知→自由地圖，下一冊四向四果仍須玩家自行選擇，沒有預先完成下一冊或直接觸發結局。

修改範圍限本書讀本及新圖／中繼資料、AG的本書四語登錄／書名／設定提示、讀本 script 快取 query，以及交接文件與固定導航說明。其他十三本、原圖、原資料、play catalog／劇情／進度格式、地圖／模型／城池／書架、音樂、尋路、舊遊戲、根共用閱讀器、SEO及Google驗證檔均保留。沿既有 main／root managed Pages 經可審閱 PR 正常發佈；確切 merge 的建置與正常 TLS 正式站檔案／實際操作結果另記發布 PR。Chromium尺寸、觸控、DPR及安全區模擬不等同實體 iPhone／iPad Safari 或安裝 App。

---


# 2026-12-12｜四禪／五根五力介面一致性與經文視窗修正

本輪依作者回饋，移除 `four-jhanas`、`five-roots-powers` 書內的浮動經文區與翻頁按鍵避讓／透明描邊策略，恢復共用底部經文帶與一般實心按鈕。兩書以 `data-reader-fixed-navigation="true"` 明示橫式上一頁／下一頁固定在左右中央；結尾完成按鈕及直式既有文件流保留。其他書未套用此固定導航例外。四禪最後總表在短橫式改為整張圖與相對疊字一同容納於經文上方，獨立讀本及遊戲整合讀本皆處理，沒有改圖檔或另改文字字級設定，疊字隨整張圖等比縮放。

四如意足截圖的全文經文視窗，查到共用 iframe 同步會反覆重建相同經文，造成原連結節點與焦點遺失；共用版式亦重複寫入相同屬性。本輪改為每影格合併同步、只更新真的變動內容，保留開啟視窗的原節點與焦點，並保留目前頁的完整四語經文／出處。深色視窗的經文來源連結改用可讀的金色。舊的兩書私有 setter／總結節點迴避程式一併移除，由共用程式處理。原本所有按鈕完全卡住的情形未能在 Chromium 重現，不宣稱已重現該死鎖。

最終產品來源凍結為 R2：兩書四語於 852×393、1180×820 逐頁實際點擊共 1,648 個狀態；另驗獨立讀本、直式、自動播放、完整經文的捲動／連結／關閉／繼續／緊接翻頁，以及六處／四正勤的共用程式回歸。短橫式總表另有四語 84 狀態與 72 個還原檢查；安全區 CSS 模擬另有 9 案／30 狀態。實際結果、方法雜湊、保留的早期失敗與已證明既存的瀏覽器自動 favicon 404 詳見 [本輪驗證](../game_antigravity/reader-consistency-validation.json)。實體 iPhone／iPad Safari 及安裝 App 未測試。

原圖、已發布寬圖、四語內容、經文翻譯、頁數／分鏡／進度、地圖、音樂及存檔結構均未改動；第14本七覺支仍未開始。舊驗證／美術來源不覆寫。局部快取標記 `reader-consistency-20261212-1`；兩份交接檔的舊段落保留作歷史紀錄，與本節不同的按鍵／浮動經文說明以本節為準。沿既有 main／root managed Pages 經 PR 正常發布，確切 merge 建置與正常 TLS 正式站驗證另記於發布 PR。

---

# 2026-12-10｜本週工作總交接與最後一本《七覺支》

第01～13本四語／寬圖已完成，唯一待辦是 `seven-factors`《七覺支》。本輪只整理交接，沒有開始第14本。請先讀 [12/07～12/10週報與接手規範](WEEKLY_HANDOFF_2026-12-07_TO_2026-12-10.md)、[可直接複製的下一位AI任務](SEVEN_FACTORS_AI_PROMPT.md)、[Book14原始盤點與37步映射](SEVEN_FACTORS_HANDOFF_BASELINE.json)。

產品基準為已發布PR189 merge `4dd497e8a6e68401e9ffeb3a412e726f0bdef330`；本次僅文件更新。舊段落「03～13待辦／未開始」屬歷史狀態。最後一本為12原頁內36cue＋片尾＝37閱讀步，保留page+cue與既有完成流程；已記錄的書籤重載風險需下一輪實測。所有先前歷史段落與產品檔保留，發布證據見各PR；私有external-artifact不是GitHub下載連結。

---

# 第 13 本《五根五力》四語清楚手繪寬版

本輪基於 main `9c36bb0f80f611ab3e01ca27900f750ed4e8c967`，分支 `feat/five-roots-powers-multilingual-wide`。保留原 75 頁／十幕、全部繁中文字句、經文、標點、分鏡時序、相對導讀錨點與閱讀進度；繁中直接使用原始頁面陣列，簡中、英文、日文各有完整 75 頁。第 14 本尚未開始。

十個畫面使用九份本輪新製寬圖母稿：中央島的 S01／S03 共用同一份潔淨新圖，五根地圖另加四語網頁標示；S09 依同一地形製作風雨版，五處地標與水流前後對應。其餘畫面依原故事全幅重畫為清楚手繪風，保持小貓的黃色外套、背包與藍靴；靜坐時採自然赤腳盤坐，棟樑圖保留原木工服裝。確認握持手杖、澆水壺、鏟子與望遠鏡的手部關係、完整水面倒影，以及連續屋脊、椽木和立柱的接合。主要角色與故事重點保留在中央閱讀區，兩翼延伸環境。

五根地圖的五處刻字改為四語網頁標示，另保留並翻譯原有五處 HTML 教學字，日文名詞附振假名。新寬圖與其定位資料成功載入後才顯示新圖標示；等待或失敗時恢復原圖與原生教學位置。原圖與原始資料完全保留。2612×1080 是交付尺寸，以全幅 Lanczos 正規化及 progressive JPEG90／4:4:4 交付，沒有裁切或額外銳化；各原生尺寸、比例正規化幅度、實際提示、父圖與精確重建雜湊見 [美術來源](../five-roots-powers/book/artwork-provenance.json)，不宣稱原生即交付解析度或無損 JPEG。

英日各 79 筆經文引用、14 組不同引文，逐字核對 SuttaCentral 官方譯本；英文採 Bhikkhu Sujato／CC0，日文採 関西パーリ語実習会／CC BY-NC-ND 3.0，保留完整署名。SN48.43、SN48.8、SN48.10、AN5.15、SN48.52 與原漢譯的不同表述分開說明，例如河流東西／前後、四入流支／四不壞淨，以及信根與屋脊譬喻的公式差異，未把不同經文改寫成相同譯句。來源、官方快照與逐頁綁定見 [經文來源](../five-roots-powers/book/sources.json)。

本書橫向插圖頁的字幕與經文沿原宿主，以原字級及自然短文高度顯示，經文最多三個實際正文行高，完整長文可在原區域內捲動閱讀。只依實際遮擋調整新圖教學字與翻頁按鈕；橫向固定底部按鍵保留原點按範圍與位置，其餘橫向控制項限同側 64px 內。直向維持文件流：獨立讀本的翻頁控制列與既有導讀連結一同隨文件排列，整合讀本的翻頁按鈕位於實際圖像外。各模式擁有的衍生樣式、屬性與節點處理，在離開該模式、純賞圖、回退、隱藏與離頁時按用途還原。共用閱讀器原始碼未改動。

獨立讀本橫式的翻頁以箭頭顯示，並保留完整四語無障礙名稱與直式文字標籤。結尾文字卡依實際安全區與按鈕邊界保留空間，四語完整說明仍可捲動閱讀。

四語主矩陣實測 600 個狀態；獨立讀本 176、整合閱讀器響應式 264、獨立讀本響應式 72、全文經文可達性 256、實際操作四例共 184 個狀態，以及生命週期八例共 80 個階段，七套皆在同一來源／方法雜湊固定版本通過。實際檢查四語全文、頁碼、十幕／十處標示、圖片與操作按鈕的遮擋、每個經文文字的捲動可達性、原始定時播放、原圖回退與離頁還原；無未預期 console／page／HTTP／request 錯誤。另通過 JavaScript 語法、HTML 本機資源／未新增重複 ID、SEO 與 Google SHA 檢查。本書 ID 唯一；AG 既有 ag-settings-title 重複兩次的基準問題原樣保留，未宣稱原有 AG HTML 全面無重複 ID。選定圖片及實際瀏覽器截圖已由主負責者目視確認；完整報告、凍結來源與獨立覆核雜湊見 validation.json。

範圍僅本書讀本／四語資料／寬圖及中繼資料、game_antigravity 的本書語言登錄／四語書名／兩處設定提示，以及兩份交接文件頂端。其餘 4,090 個既有追蹤檔逐位元組保留，包括其他十三本、所有原圖、地圖／模型／城池／書架、音樂、尋路、存檔、catalog、舊遊戲、共享閱讀器、SEO 與 Google 驗證檔。完整驗證見 [validation.json](../five-roots-powers/book/validation.json)。

沿用既有 main／root managed GitHub Pages，經可審閱 PR 正常合併；確切 merge SHA 的建置、正常 TLS 正式站檔案核對與實際四語讀本操作另記於發布 PR。Chromium 觸控、DPR 與安全區模擬不等同實體 iPhone／iPad Safari 或安裝 App 測試。

---

# 第 12 本《四禪》四語清楚手繪寬版（2026-12-09）

本輪基於 main `aa533c89c2d71d426e6c0e214cd185a9e9c94a97`，分支 `feat/four-jhanas-multilingual-wide`。作者明確授權本書重製完成後直接發佈。保留原十幕、131 頁與繁中原稿、經文、時序、分鏡、相對錨點及閱讀進度；繁中直接使用原始頁面陣列，其他三語各 131 頁。第 13 本未開始。

十張寬圖中，S01 四格漫畫、S03 行住坐臥與覺醒、S05 五蓋逐位元組沿用已發佈版本，沒有再次編碼；S02 六處以既有潔淨寬圖另做本書衍生版，將完整坐姿小貓稍微縮小／上移，避開固定經文提示，原書的發布寬圖保留。其餘六張依原故事全幅重畫為一致、清楚的手繪風。主要角色、握持物件與教學字區留在各原比例中央，兩翼延伸環境。新圖交付 2612×1080；六張全幅新畫原生為 1950×807，S02 局部衍生版原生為 1951×806，以完整畫幅 Lanczos 正規化及 progressive JPEG90／4:4:4 交付，沒有裁切或額外銳化，不宣稱原生即交付解析度。既有原圖、歷史候選、實際提示及生成來源均保留，見 [美術來源](../four-jhanas/book/artwork-provenance.json)。

53 處原刻字位置改為四語網頁文字，另保留並翻譯原 7 處 HTML 教學標示；日文名詞附振假名。字牌以實際紙面、木牌與表格對齊，只有新寬圖成功解碼後才顯示。初禪至第四禪的遮暗依新圖實際分隔延伸到兩翼，原分鏡資料與閱讀順序不動。長字幕及經文沿原宿主以原字級、自然行數及完整捲動呈現；橫式固定底部按鍵維持位置，其他按鍵限原側與 64px 範圍；直式翻頁箭頭沿既有讀本模式移到完整圖片下方的文件留白，維持原按鍵尺寸與操作。所有書內衍生版式在回退、轉向、純賞圖與離頁時還原。

英文逐字採 Bhikkhu Sujato／SuttaCentral／CC0，日文逐字採 関西パーリ語実習会／SuttaCentral／CC BY-NC-ND 3.0 並完整署名。原《雜阿含》483 的四組平行引文採已核對的 SN36.31；其餘四組禪定及譬喻採 DN2，漢譯與巴利用語差異另列，不歸給譯者。各語共 136 筆經文出現、八組不同引文；少欲知足鳥喻圖的英日引文也採對應原典並顯示譯者／授權。見 [逐頁經文來源](../four-jhanas/book/sources.json)。原本沒有《心經》，未添加。

本輪另修正此書與遊戲閱讀外框交接時，字幕切換文字及空白總結節點反覆觸發重建的問題。修正僅限本書已生成節點，未知文字沿原 setter 處理，原型及共用閱讀器不動；離頁恢復原屬性描述與同一節點。來源與完整經文隨目前頁面同步，不再殘留前頁來源。

獨立閱讀頁的按鍵使用原字級與完整文字避開教學標示，透明按鍵加上細黑描邊；固定原經／回地圖按鍵保持原點按範圍。同圖重建標示後重新安排位置，翻頁保留原始行距，字幕與經文預覽左右各增加 2px 內容內距，離頁與載圖失敗時還原原樣式。畫面兩側的無人持用盆栽、桌腳與倒木底座，僅對明列的固定控制項採環境支撐分類；角色、完整毛毛蟲與握持道具仍保留獨立檢查。

最終同一來源凍結的實際瀏覽器驗證全部通過：四語手機／平板逐頁 1048 狀態、432 個直式／短橫式狀態、獨立讀本 296 個明列代表狀態、完整經文來源 152 個不同呈現狀態、8 組生命週期還原、4 組實際按鍵流程、32 組目前遮暗像素配對、20 組實際自動播放狀態，以及 12 個英日重點狀態。獨立讀本與來源測試屬明列子集；兩組繁中實際逐頁 Next 各走完 131 頁，英日按鍵為目標流程。主矩陣與各接受測試沒有未解遮擋或非預期 console／page／HTTP／request 錯誤，載圖故障測試另列八次預期失敗。失敗及未完成的先前嘗試保留原結果，沒有改寫為通過。JavaScript 語法、SEO15頁、Google 原 SHA 與最終獨立來源／方法／結果審查通過；詳見驗證紀錄。

修改範圍僅本書讀本與新寬圖／四語資料、game_antigravity 三處追加登錄／四語書名／設定提示，以及兩份交接文件頂端。其餘既有 4075 個追蹤檔逐位元組保留，包括其他十三本、原始圖片與資料、地圖／模型／城池／書架、音樂、尋路、存檔、catalog、舊遊戲、共享閱讀器、SEO 及 Google 驗證檔。詳見 [驗證紀錄](../four-jhanas/book/validation.json)。

發佈沿用既有 main／root managed GitHub Pages，經可審閱 PR 正常合併；確切 merge SHA 的建置與正式站正常 TLS 檔案／實際讀本驗證另記發布 PR。Chromium 觸控、DPR 與安全區模擬不等同實體 iPhone／iPad Safari 或安裝 App 測試。

---

# 四如意足四語寬圖與指定讀本修正（2026-12-09）

本輪基準 main `dcc87618932983f0e1f4169ec463cbffadd62e82`，分支 `feat/iddhipada-wide-and-reader-corrections`。作者明確授權《四如意足》重製及本批跨書修正，完成後直接發佈；這是對舊交接文件「不改其他已完成書籍」限制的本輪指定例外。仍沿既有 main／root managed Pages 發佈，不改地圖、模型、尋路、音樂、城池、書架、存檔結構或其他遊戲入口。

《四如意足》保留原九幕、82 頁與每一筆繁中原稿／經文／相對錨點／分鏡／閱讀索引，四語各82頁，繁中直接使用原陣列。九張新插畫採一致、清楚的手繪風全幅重製；重要角色與道具留在中央原比例範圍，手機寬螢幕呈現兩翼。帆面去字後的十二處標示改為網頁文字，另保留並翻譯原十三處教學疊字；四個原刻字術語各出現三次，不誤記為十七處既有網頁疊字。英文經文逐字使用 Sujato／SuttaCentral CC0，日文使用関西パーリ語実習会／SuttaCentral CC BY-NC-ND3.0並完整署名；《雜阿含》561漢譯見證與SN51.15的文字差異另列，不把漢譯措辭歸給巴利譯者。本書沒有《心經》，未加新段落。

新圖原生尺寸、實際提示與候選均保存在本輪 artifact；2612×1080 為交付尺寸，不宣稱原生即此解析度。沿用系列 JPEG90／4:4:4 交付配方，既有原圖、已發佈寬圖與舊驗證紀錄全部保留，不覆寫。S01最後採v3：第三格維持旁白所述燒紅的鐵球，第四格才是輕柔木棉；S03、S06與S08採v2，其餘五幕各有明列選用來源。S03抬高完整小貓、船身與兩支手持船槳；S06保留完整四貓、三魚、蜻蜓、毛線球與連續線段，避免固定按鍵遮住重要道具。短橫式標題採同一個原教學文字容器與中央座標框，避開貓耳與返回鍵；原生字級與全字句保留。上一頁依實際安全區限制在原側欄64px範圍內；S06平板經文沿原宿主使用實測空白的一行預覽，全文仍可捲動／開啟原經文視窗。這些書內調整不改共享閱讀器或固定底部按鍵。完整資訊見 [美術來源](../iddhipada/book/artwork-provenance.json)、[經文來源與四語逐頁綁定](../iddhipada/book/sources.json)及[驗證](../iddhipada/book/validation.json)。

作者指定修正另見各書的追加收據：

- [五陰](../five-aggregates/book/targeted-corrections.json)：P11改為無中央／兩翼色差的完整新畫；開頭兩個樹下頁的英日文共四筆按鈕改為SN22.56並標示相關巴利經文，保留漢譯《雜阿含》46、後段SN22.79與原引文。模態對話與外層按鈕逐頁同步目前來源，離開指定頁即恢復原標示。
- [四向四果與十結](../four-fruits-ten-fetters/book/targeted-corrections.json)：P14四語標示依真實金色框對齊，P33移除右上／右下各區實際出現的四顆骰子；短螢幕箭頭、段落捲動與標示／經文相碰的範圍按實際字形修正。
- [安那般那與止觀](../anapana/book/targeted-corrections.json)：受隨觀後兩格遮罩依實際分隔線修正；觀滅改為熄燈後的一點煙；先止後觀至止觀並行重畫清楚，圖內術語以當前語言呈現，不再強制中英並排。繁中原始資料／經文不動，本幕圖內雙語派生顯示依作者授權簡化。指定場景380個邏輯狀態以188個更新分支實測與192個未變分支等價重綁完成，另有16組遮罩像素對照及8案原宿主還原／2871個全文字形可達；保留歷史原始結果，未重稱119頁全書通測。
- [四念處](../mindfulness/book/mirror-correction.json)：依本輪追加回饋修正S10鏡內X-ray小貓過瘦的身型，使比例接近鏡外同一隻小貓。四個鏡內標示與原教學文字保留，作者明確允許標示疊在較圓潤的鏡內身體上；既有S19五蓋同步修正不動。S10限定四語100個版面狀態、8案99個生命週期階段／960穩定影格、20個回退階段、1122個旁白及1183個完整來源視窗字形可達通過；全部111×4頁內容物件保持，未重稱整本通測。
- [四聖諦](../four-truths/book/source-corrections.json)：英日文EA25.1的六組經文出處前綴各改為相關巴利經文，既有SN56.11連結保留；導讀頁原已列正確目錄平行SN56.21，無須改SEO／導讀。依作者明示保留《雜阿含》379的既有標示。這是出處標示修正，不重翻／重排引文。

結尾原三張1672×941圖僅在寬橫式手機採cover與各圖焦點，平板／直式仍完整contain；沒有展圖、改劇情或改音樂。新增CSS只作用於game_antigravity結尾，既有play結局模組、原圖、經文與完成流程逐位元組保留，見 [結尾驗證](../game_antigravity/ending-presentation-validation.json)。

最終本地驗證通過：四語各82頁於852×393與1180×820共656個邏輯頁面狀態，另408個原規劃尺寸／同DOM轉向狀態及8個英文S07短橫補充頁面，全部已檢查範圍無未解決遮擋或一般程式／HTTP／請求錯誤。受影響分支實際重測，其餘以精確來源與合法舊按鍵方案的等價證據保留；原始失敗、字形協議測量重試、暫存容量暫停與完整來源雜湊皆按原階段保存，未把舊報告改寫成新一輪全綠。完整文字捲動／原經文視窗、原生與遊戲外框操作、漫畫遮罩、載入故障回退、Pure與還原、實際動畫影格、四語原典逐字與全部交付圖重建分項見驗證JSON。完成的原始JSON彙總有部分以驗證SHA的無損gzip保存，重複已封存QA截圖以同位元硬連結保留所有路徑；沒有因此轉碼或縮小任何圖片。JavaScript／內嵌腳本15項、SEO15頁及Google原SHA通過。

本輪使用Headless Chromium的手機／iPad尺寸、觸控、DPR與安全區模擬；未宣稱實體iPhone／iPad Safari或安裝App測試。仍經可審閱PR合併，沿既有main-root managed Pages發佈；精確merge SHA、Pages run與正常TLS正式站檔案／操作證據記於發布PR。

---

## 2026-12-09 —《四正勤》《安那般那與止觀》四語清楚手繪寬版

- 本輪處理第 09 本 `right-effort/book/`（81 頁、9 張獨立插畫）及第 10 本 `anapana/book/`（119 頁、11 張獨立插畫）。繁中原 `book-data.js`、`panel-focus-data.js`、旁白、經文、標點、段落、相對導讀錨點及閱讀／進度索引保持；簡中、英文、日文各有完整等頁數版本。兩書原本沒有《心經》。
- 交付 20 張 2612×1080 寬圖，其中 19 張依原圖整張重製為清楚手繪風，安那般那 S03 逐位元組沿用已發布《四念處》S19 的五蓋小怪獸寬圖。所有既有原圖保留。主角和教學內容留在原比例中央，兩翼延伸環境；少量空白邊框與裝飾可延伸至兩翼。原生 PNG 尺寸、參考／提示紀錄、整數裁切、Lanczos 與 progressive JPEG90／4:4:4 交付程序，逐張記於各書 `artwork-provenance.json`。歷史批次工具回傳若無法唯一關聯提示與候選，保留整組候選及實際參考檔的雜湊。
- 圖內刻字改四語 HTML，日文名詞附振假名。工具書以兩列保留四種工具與五處完整詞句；六階段生長保留雨中兩葉與向兩側展開的枝葉。依實際閱讀介面調整下排圖畫，人物、握持道具與動作連動，保留四顆種子、完整鋤頭、澆水壺與水流。所有最終選用圖均經獨立全圖／中央內容目視及精確位元重建。
- 四正勤的四格／六格、安那般那的四欄／三欄按新圖實際分界遮暗兩翼，原焦點順序保持。繁中原生教學字級保留，衍生定位避開五官、手部與教學道具；多語字牌依真實紙面與完整字形排版，保留全詞與日文振假名。橫式遊戲閱讀器的箭頭維持原側邊位置，必要微移以原位置計算總位移、上限 64px；較短橫式若原不透明按鍵與圖文間距不足，使用原箭頭字形與透明的 44px 觸控區，分別檢查可見箭頭及觸控區。直式箭頭沿原閱讀流程放在完整圖像下方的實際留白，保留原按鈕大小與左右位置。底部按鍵組保持固定。英日長字幕及 S10 三項五官提示使用原字幕閱讀區，按實際空間捲動讀完，離開場景或尺寸改變後恢復相應版式。最終修行總覽各節、表格與編輯後記皆完整可讀。
- 英文採 Bhikkhu Sujato／SuttaCentral／CC0，日文採 関西パーリ語実習会／SuttaCentral／CC BY-NC-ND 3.0 並完整署名，兩本合計每語 45 組經文已逐字比對官方資料（四正勤 13 組、安那般那 32 組）。安那般那另有每語 10 組論師／金剛寺本說明，標明編輯譯文並保留漢文與實際資料來源。完整平行經、相關對照及不同傳承的次序分別說明，非連續摘錄分段列出。各書 `sources.json` 保存逐頁綁定、授權及官方文字稽核。
- 寬圖成功解碼後才啟用潔淨圖疊字；等待、故障、切頁與恢復均保留原圖回退。新圖無障礙描述依實際畫面撰寫，原始資料檔仍保留。
- 安那般那五蓋圖按實際小怪獸／手持道具輪廓微調英文等標示位置；短橫式上方旁白依原宿主留出的實際空間捲動，切換段落恢復起首。放大鏡圖下方經文預覽避開完整把手，仍可開啟完整經文。聚焦旁白／總結時 Page Up／Down 保留區內閱讀，離開焦點後仍用原翻頁操作。這些修正沒有縮小原字級、改寫字句或另畫五蓋寬圖。
- 依作者追加回饋，同步修正《四念處》S19 同張五蓋圖的四語標示、該幕旁白與翻頁控制位置；保留原字級、1.2 行高、111 頁全部字句及 24 張寬圖。四語 × 五種尺寸 × 該幕六段旁白共 120 個狀態、四語各 23 個操作／回退／還原階段，以及八案最長旁白的 654 字形實際可達均通過。此為 S19 限定修正，未重新宣稱整本 111 頁通測；[s19-label-corrections.json](../mindfulness/book/s19-label-corrections.json) 綁定當次來源與證據，原 `validation.json` 欄位保持歷史紀錄並補上修正連結。
- 驗證涵蓋四語 × iPhone 橫式 852×393／iPad 橫式 1180×820 × 81／119 頁，共 1,600 個標準頁面狀態，以及另外 912 個短橫式／直式／同 DOM 旋轉狀態，來源綁定選用均無未解決圖文遮擋。受影響狀態實際重測，其他狀態以精確字節與分支等價保留；原失敗、字形取得重測及語意判定紀錄不覆寫。旋轉／純賞圖後的翻頁定位另以 1,920 frames 及八組真實 Next／Prev 往返確認穩定。原生閱讀器 16 案、遊戲閱讀器八案（400 個繁中逐頁狀態）、漫畫遮暗、解碼回退、完整文字捲動與控制退休分項記錄；一般程式／HTTP／請求錯誤為 0，刻意注入的載入故障另列。最終來源與完整範圍見 [四正勤驗證](../right-effort/book/validation.json)／[安那般那驗證](../anapana/book/validation.json)。
- 修改範圍限兩本讀本、作者追加指定的《四念處》S19 同圖疊字及該幕控制位置、`game_antigravity/reader.js` 兩書四語登錄／書名、`index.html`／`app.js` 兩處設定提示，以及兩份交接文件頂端。共享兩行進度樣式 `game_antigravity/reader.css`、地圖、模型、城池、書架、音樂、尋路、存檔、舊遊戲、其他讀本／場景、導讀 SEO 及 Google 驗證檔保持。各書 `validation.json` 記錄完整驗證範圍；裝置尺寸、觸控與安全區使用 Headless Chromium 模擬，實體 iPhone／iPad Safari 尚未測試。
- 分支 `feat/right-effort-anapana-multilingual` 基於 `main` `cd3231019d0c07732211f392c6abb072d3c9e7ab`，依已確認的完成後發布流程經 PR 與既有 main-root GitHub Pages 發布。實際 merge SHA、Pages 與正常 TLS 正式站證據記錄於發布 PR 留言。

---

## 2026-12-08 —《四念處與四顛倒》《四向四果與十結》四語清楚手繪寬版，並修正六念圖與兔子船槳

- 作者明確授權兩本完成後直接發布。本輪同時升級第08本 `mindfulness/book/`（111頁、24張插畫，總結重用第24張）及第06本 `four-fruits-ten-fetters/book/`（75頁、11張插畫）。繁中原始 `book-data.js`、逐頁字句／經文／標點／段落／相對導讀錨點及 `mindfulness/book/panel-focus-data.js` 保持；簡中、英文、日文各有完整等頁數版本。兩本原書沒有心經，本輪未添加。
- 35張插畫採完整、連續的清楚手繪重畫，主要角色及故事道具保留在各自原比例中央，左右延伸環境；原圖全部保留。四念處統一圓潤小貓與清楚水彩／鉛筆輪廓：手持、圓圈放大、快轉／倒轉共用同一款六鍵遙控器；「便知」為有支點及拉動動作的手煞車；四顛倒森林移除裝飾性怪眼、保留正常動物眼睛。檢查桌面前後、貓爪、鏡面、六格蘋果及三種苦的分格。四向四果保留十結的原刻字「戒取」，五受陰留在木柱、貪愛留在繫繩，斷繩／斷梁／雷斷棕櫚樹冠與清濁水鍋的譬喻各自對應原文；最後一幕保留小貓周圍的人類。
- 原圖刻字改為四語HTML疊字，日文教學名詞有振假名；原有HTML教學字仍維持繁簡原字級與原圖回退定位。衍生字牌按實際解碼圖的紙面量測，英日用完整名詞自然換行，沒有以缺字或任意縮字通過驗收。新圖成功解碼後才顯示潔淨圖疊字，等待／解碼失敗恢復原圖。六個漫畫場景依實際新分格連續遮暗兩翼，保留原始閱讀焦點及順序。兩本四語來源模態框、總結、後記及重讀功能均保留。四念處總結四段改為原字級自然行流的可捲動閱讀區，避開實際控制項，逐段內容均可到達；少數經量測無法同時容納長字幕與實體字牌的外語頁，沿用既有字幕捲動方式加局部最大高度，保留全部文字／原字級與短字幕自然高度，離頁即清除。
- 英文經文逐字採Bhikkhu Sujato／SuttaCentral／CC0，日文逐字採関西パーリ語実習会／SuttaCentral／CC BY-NC-ND3.0並完整署名。完整平行經與相關譬喻／異文分開標示：SA490的解脫公式另列相關SN38.1、SA71斷梁另列相關MN22；AN4.88花名、MN10四界／漢譯六界及春秋季節差異保留說明，沒有把不同原典冒充同一譯文。日文五蓋水喻使用可核實的AN5.193，另明示與SN46.55的關係。漢譯原文附SAT入口；逐字官方來源、版權、段落與頁面綁定見各書 `sources.json`。
- 第07本追加兩張 `S02-wide-v2.jpg`／`S08-wide-v2.jpg`，既有原圖與舊寬圖未覆寫。四入流分後座兔子雙手只握同一支連續木槳；六念的念佛恢復在中央佛像旁、念天留在天女旁、念施對應中央小池給三隻小鳥飲水，移除把小鳥誤畫成煙／火的版本。其餘念法／念僧／念戒對應保留。六念大標題另置清楚水面，文字與實體字牌、旗、耳朵及控制項分開；原95頁、四語內容、全部既有字級不變，只改解碼寬圖定位／少量行高與字距。原 `validation.json`／`artwork-provenance.json` 保留為前次發布歷史，現版差異及來源呈現快照見新增 `artwork-corrections.json`、`corrections-validation.json`。
- 2612×1080為交付尺寸，原生生成PNG的實際尺寸、精確整數裁切、Lanczos及progressiveJPEG90／4:4:4程序各自記錄，不宣稱原生2612或無損JPEG。35張新書圖及2張修正圖均有精確位元重建證據；各書 `artwork-provenance.json` 分開記錄最終選圖與歷史候選，不把舊候選審查冒稱最終圖通過。
- 驗證：四語各111／75頁×手機852×393／iPad1180×820，共1488個邏輯頁面狀態通過；原始發現報告保留，以實際受影響頁面／語言／尺寸複驗建立最終覆蓋，並非冒稱初次全綠。繁中實際逐頁Next共372個狀態，另有英日及最終介面實際TOC／書籤／自動播放／純賞／來源／完成操作；漫畫焦點、日文ruby自身行間、橫直轉向、原圖等待／故障／復原、全文可達與控制項生命週期分項通過，正常流程0console/page/HTTP/request失敗，受控故障另列。第07本21個受影響頁面×四語×兩尺寸的168狀態，保留108個等價通過狀態並替換英42／日18，另96個轉向狀態、59個故障復原及9個生命週期狀態通過；補充由runtime執行並經獨立QA核閱，不冒稱重跑。英日62組原典／344個逐頁引文、16個平行／相關關係、實際編譯版語義、37張交付圖位元重建、全部3971個基線檔案範圍、JavaScript語法、SEO15頁及Google原SHA核對通過。完整方法、精確範圍／SHA與限制見兩本validation.json及第07本corrections-validation.json。
- 範圍僅兩本讀本／新增圖與中繼資料、第07本上述修正、`game_antigravity/reader.js` 的兩本四語登錄／書名與 `app.js`／`index.html` 的設定提示，及兩份交接文件頂端。既有兩行章節共用 `reader.css` 位元不變；地圖、模型、地形、城池、書架、音樂、尋路、存檔、舊遊戲、其他讀本內容、導讀SEO與Google驗證檔不改。
- 分支 `feat/mindfulness-fruits-multilingual` 基於 `main` `ed354a90f5fff639c7782bac0952117af7f2c372`；經可審閱PR合併，沿用既有main-root managed GitHub Pages。精確merge SHA、Pages run及正常TLS正式站位元驗證記於發布PR；未把送出部署等同上線完成。Chromium觸控／DPR／安全區模擬不等同實體iPhone／iPad Safari，實機尚未驗證。

---

## 2026-12-08 —《四不壞淨與六念》四語寬版與全書兩行章節按鈕

- 依作者指定先升級第 07 本 `four-purities-six-recollections/book/`；第 06 本未改，第 08 本未開始。四語維持原 95 頁／10 幕；繁體中文全部原字、經文、標點、段落、相對導讀錨點與原 `book-data.js` 位元組不變。原書的 SN55.1 章節只有出處、沒有經文正文，繁簡保留此原狀，英日補入官方 SN55.1 原文並於來源紀錄明列。
- 8 張插畫採已核可的清楚手繪風整張重畫，交付 2612×1080；主要角色、完整手腳與道具留於各張原比例中央，左右延伸環境。核對小貓的眼睛、望遠鏡遮擋、祈禱雙手、兩支船槳及船緣前後關係；修掉第二幕像多一對眼睛的眼鏡。14 處原圖刻字改為四語網頁疊字，繁中第一幕保留原英文小行與中文大字的順序，日文標示加振假名。
- 字牌依實際解碼圖量測內框，不以擴大安全框掩蓋溢字。提高第二幕練習牌高度、移高聽聞牌與第一幕隨信行牌；六念圖上四牌加高、下兩牌上移，讓英日完整詞句可讀。靠右文字改用實際牌面明確寬度，消除 absolute 元素自動縮窄產生的不必要換行；第二幕兩塊英文牌依瀏覽器真實字形置中，隨圖框與字型更新，不使用裝置尺寸猜偏移。六念小旗清為素紫面與金邊，移除類字花紋；原有繁簡字級與原圖回退定位保留。寬圖須成功解碼才顯示新疊字與衍生定位，等待／失敗時恢復原圖；英日回退另以固定語言字級、自然換行與原座標保持完整可讀。收尾保留原繁中兩行文字與單一六成五暗幕，英日直式自然換行，日文兩段收尾分段均衡換行；本書自主管理直式收尾頁箭頭上移64px，英日橫式依可用空間在64px範圍內避讓，離開場景／頁面即移除，第二幕日文短橫式另讓右翻頁鍵在原位置64px範圍內避開字牌；窄橫式的指定實體字牌保持在牌面上，第一幕繁簡英文小行只微調字距、保留字級。這些調整隨尺寸、場景與載入狀態還原，不改共用尋位邏輯。
- 英文經文逐字使用 Bhikkhu Sujato／SuttaCentral／CC0；日文巴利引文逐字使用関西パーリ語実習会／SuttaCentral／CC BY-NC-ND 3.0 並完整署名。SA61 的相關異本、SA843 的完整平行經與其差異分開標示；SA554 沒有官方完整巴利平行經，英文 AN5.108／AN6.10 明標相關對照，日文保留兩段漢文原典與 SAT／大正藏來源，不冒稱日譯或関西譯文。本書沒有《心經》，本輪未添加。逐字來源與官方資料雜湊見 [sources.json](../four-purities-six-recollections/book/sources.json)。
- 作者另指定全 14 本遊戲閱讀器右上角改成兩行：第一行書名、第二行頁數與選單箭頭，保留完整可存取名稱與書名提示。按鈕最大寬度 320→200px；字幕依左右按鈕分別留白，並均衡換行；直式增加 14px 頂端間距，字級不縮小。八正道手機繁中字幕寬度 432→487px、英文 316→436px；iPad 繁中 821→860px、英文 728→848px。原章節選單、導覽、書籤及完成判讀保持。
- 原生生成尺寸、全部版本與精確 JPEG 交付程序見 [artwork-provenance.json](../four-purities-six-recollections/book/artwork-provenance.json)。2612×1080 為 Lanczos 交付尺寸，progressive JPEG90／4:4:4，不宣稱原生 2612 或無損；全部原圖與已核可替換圖保留，最後選用圖均有獨立全圖／中央裁切審查及位元重建紀錄。
- 驗證：四語各95頁於手機852×393／iPad1180×820的760個主要頁面狀態，保留756個原通過狀態並以4個最終英日收尾快照替換；另有2個直式日文收尾、12個受影響字牌／按鍵畫面及8個短橫式／安全區／回退狀態。實際繁中連續翻頁190個狀態、188次主序列下一頁與起始觸控往返、15項補充、120個同DOM尺寸狀態、72個等待／解碼失敗回退、6項書籤、2項外語實際操作及5項收尾生命週期通過。主矩陣0console/page/HTTP/request失敗；受控故障另列。原典逐字、8圖位元重建、3958個基線檔案範圍保護、JavaScript語法、SEO15頁及Google原SHA通過。完整執行方法、來源綁定與限制見[validation.json](../four-purities-six-recollections/book/validation.json)。
- 修改範圍僅本書讀本、新寬圖與中繼資料、遊戲閱讀器本書四語登錄與兩處提示、作者另授權的共用兩行章節排版，以及兩份交接文件頂端。地圖、模型、地形、城池、書架、音樂、尋路、存檔結構、舊遊戲、其他讀本內容、SEO 與 Google 驗證檔保持。原有七覺支章節書籤重載偏移問題，在舊／新共用檔均可重現，另列為既存限制，本輪未改其還原邏輯。
- 作者已授權完成後直接發布；分支 `feat/four-purities-multilingual-wide` 基於 `main` `4a66b0684b487c9f3669f720ab88b1633e998581`，驗證通過後經 PR 合併並沿用既有 main-root managed GitHub Pages。精確 merge SHA、Pages run 與正常 TLS 正式站檔案證據記於發布 PR。Chromium 模擬不等同實體 iPhone／iPad Safari，實體裝置尚未驗證。

---

## 2026-12-08 — 第 05 本《八正道與十善業道》四語／清楚手繪寬版（作者授權直接發布）

- `eightfold-path/book/` 加入繁體中文、简体中文、English、日本語，維持原 110 頁／14 幕、全部繁中文字句、經文、標點、相對導讀錨點與段落。原 `book-data.js`、11 張原圖及 `?collectionPageVersion=2` 均保留；既有書籤遷移、分頁索引與主線完成條件不變。第 06 本尚未開始。
- 11 張插畫依已核可的清楚手繪風整張重畫，交付 2612×1080；故事角色、手腳、尾巴與道具完整留在各自原比例中央，左右延伸環境。修正木筏站位／船槳握法，保留四個水浪象徵與單一水面倒影；正志圖的道具下移、反例告示牌下移、善行圖左上角色留出教學空間，避免把完整名詞擠成狹窄文字欄。最後兩張局部改圖另經清楚筆觸修訂與獨立複查。
- 兩處畫死文字改為四語網頁疊字；危險牌的原 `DANGER / TOXIC` 在繁中／簡中／英文保留通用英文字樣，日文與禁止砍伐牌加振假名。骷髏與紅叉符號保留。僅在新圖成功解碼後顯示新字與寬圖專用定位，等待／解碼失敗時恢復原圖、原教學字型與定位，不產生重影。
- 圖片原生 PNG 尺寸、提示／參考鏈、裁切與 SHA-256 記於 [artwork-provenance.json](../eightfold-path/book/artwork-provenance.json)；2612×1080 是交付尺寸，採 Lanczos 後 progressive JPEG90／4:4:4，不宣稱原生 2612 或無損 JPEG。11 張原生稿至交付 JPEG 的位元重建與全部最終版本的獨立全圖／中央裁切審查通過；早期失敗候選與舊版審查紀錄未改寫。
- 英文 107 頁主要經文與另列的彼岸偈，逐字採 Bhikkhu Sujato／SuttaCentral／CC0，保留完整平行經與相關異本之差異標示。日文採 20 段逐字関西パーリ語実習会譯文（SuttaCentral／CC BY-NC-ND 3.0，完整署名）；另兩段無相同巴利對文的《雜阿含經》785 經明列為漢文原典、附大正藏與 SAT，並以官方 CBETA XML 核對。四語來源與逐頁綁定詳見 [sources.json](../eightfold-path/book/sources.json)。原書沒有《心經》，本輪未添加。
- 保留六列總結與八正道／十善非逐項等同的說明。彼岸偈的四段原文、完整署名與獨立來源，於原生及遊戲外框「完整經文」都可閱讀／點選；日文後記既有譯者與 SAT 字句也可直接點擊。長篇英日偈文以自然行流排版；直式寬圖閱讀時，同一首偈文放入實際圖片外留白區；極矮橫式若全文超過已審天空空白區，則在該區原字級捲動閱讀，保留角色、木筏與佛塔。四段字句、完整署名與圖片比例不變。
- 四語於852×393（DPR3、安全區59／59／0／21）與1180×820（DPR2、零安全區）完成880個頁面狀態，及180個同DOM轉向／尺寸狀態；另有正常直式重測與英文單字完整性檢查。0未解遮擋／console／page／HTTP／request失敗。書籤、109索引完成門檻、原圖等待／解碼失敗、四格遮暗、經文來源、完整文字捲動及手勢分項通過；繼承分項依兩值portrait幾何差分明列等價重綁，沒有冒稱重跑。node --check、SEO15頁與Google原SHA核對通過；實際範圍、雜湊、逐字捲動證據與限制見validation.json。
- 範圍僅本書讀本、`game_antigravity/reader.js` 的四語登錄／書名、`index.html`／`app.js` 兩處設定提示與兩份交接文件頂端；地圖、模型、城池、書架、音樂、尋路、存檔結構、舊遊戲、前四本與其餘讀本、導讀 SEO 與 Google 驗證檔均保留。完整方法與限制見 [validation.json](../eightfold-path/book/validation.json)。Chromium 觸控／DPR／安全區模擬不等同實體 iPhone／iPad Safari 或安裝 App；實機尚未測試。
- 分支 `feat/eightfold-path-multilingual-wide` 基於 `main` `35490dc7a72edec340d84661b979cf1ffd82ce0e`。作者明確授權完成後直接上線，因此驗證通過後經可審閱 PR 合併，沿用既有 main-root GitHub Pages；實際部署與正式站檔案另依確切 merge SHA 核對，不以送出部署代替上線驗證。

---

## 2026-12-08 — 第 04 本《十二因緣》四語／清楚手繪寬版（作者授權直接發布）

- `twelve-links/book/` 加入繁體中文、简体中文、English、日本語，固定 77 頁（17 幅插畫、心經與後記）；原 `book-data.js`、原繁中文字句／經文／標點／分頁／相對出處錨點及全部原圖保留。既有主線、書籤與完成索引不變。第 05 本尚未開始。
- 17 張插畫依《六處》已核可的清楚手繪風整張重畫，交付 2612×1080，主要角色與故事保留在原比例中央，兩翼延伸環境。修正生命總覽左側角色、產房護士尾巴、船槳握法與四貓飲水圖的中央完整性。10 處畫死文字改成四語網頁疊字，日文加振假名；新圖載入成功後才顯示，失敗恢復原圖，避免文字重影。
- 原生生成尺寸、參考圖、提示、裁切與交付雜湊逐張記於 [artwork-provenance.json](../twelve-links/book/artwork-provenance.json)。交付編碼為 progressive JPEG90／4:4:4；2612×1080 為交付尺寸。17 張原生 PNG 的裁切／Lanczos／JPEG 位元重建通過，原圖全部未改。
- 英文巴利平行經逐字採 Bhikkhu Sujato／SuttaCentral／CC0，日文逐字採関西パーリ語実習会／SuttaCentral／CC BY-NC-ND 3.0 並完整署名；英、日各 74 頁原典綁定、32 段不同引文已比對官方來源。漢譯與巴利用語差異保留對照說明。心經沿用已核可英日版本並連 SAT；日文後記的既有 SAT 文字可直接點擊，未改任何後記字句。詳見 [sources.json](../twelve-links/book/sources.json)。
- `art-layout.json` 將新圖字區與角色／物件分開；10 個教學標示僅在新版寬圖套用衍生定位，原始資料與載入失敗定位不變。第 11 幕的深色原圖變體共用同一張新底圖，以連續半透明區域同步遮暗兩翼與字牌；兩種對照圖的左右標示各留在所屬半邊。英語心經保留水平閱讀，英日後記及心經按實際控制項留出可讀空間。
- 驗證：四語各 77 頁 × 手機 852×393／iPad 1180×820，共 616 個頁面狀態通過；0 console/page error、0 HTTP/404、0 載入失敗、0 已檢查疊字／控制項／98 處角色重點遮擋，並目視檢查全部 17 幕。另有 16 項互動／語言／解碼失敗回退、24 張半邊遮暗圖／19,244 像素比對、69 個同 DOM 尺寸切換狀態，以及 96 個直橫式文件快照。捲動後曾有 10 處舊段落自然經過頂部固定導覽，實際捲動見證確認受影響的 1,016 字全部可完整閱讀；未宣稱任意捲動位置皆零交疊。3920 個基線檔案保護、JavaScript 語法、SEO 與原 Google SHA-256 均通過。
- 修改範圍限本書讀本、`game_antigravity/reader.js` 的四語登錄／書名、兩處設定提示，以及兩份交接文件頂端。地圖、城池、書架、音樂、尋路、存檔、舊遊戲、已完成三本與其他讀本、導讀 SEO 與 Google 驗證檔均保留。完整驗證記於 [validation.json](../twelve-links/book/validation.json)；實體 iPhone／iPad Safari 尚待作者確認，Chromium 模擬不等同實體裝置測試。
- 分支 `feat/twelve-links-multilingual-wide` 基於 `main` `f1de58b5d6d66b5f2264ea2e6581087a77175bec`，作者最新指示「可直接發佈」，因此完成驗證後經 PR 合併至 `main`，沿用既有 main-root GitHub Pages；實際部署與正式站檔案確認另行記錄，不將送出部署視為上線驗證完成。

---

## 2026-12-08 — 作者授權《六處》直接發布

- 作者最新指示「先直接上線讓我看」取代本輪原先的「PR 待確認、先不合併」。[PR #180](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/180) 已合併至 `main`，產品 merge commit 為 `f25839f9b988b8e52aa75a52ce9c357a664fa799`；產品檔案與已通過驗證的 `635e17f5274e2c81220393b77cd81e5ffd7a0620` 完全相同。
- 發布入口為 <https://sutra-zen.github.io/game_antigravity/>，維持既有 main-root GitHub Pages 發布方式；本次產品部署記錄為 [Pages run 47995463289](https://github.com/Sutra-Zen/sutra-zen.github.io/actions/runs/47995463289)。實際平台狀態以該 run 為準，本段只記錄已確認的授權與合併事實，不將發出部署視為正式站驗證完成。
- 本次後續提交僅補交接文件；《六處》原 115 頁／四語／13 張寬圖與 `validation.json` 驗證記錄均不變。第 04 本未開始。

---

## 2026-12-08 — 第 03 本《六處》四語／清楚手繪寬版（PR 待審閱，未合併）

- `six-senses/book/` 完成繁體中文、简体中文、English、日本語，維持 16 幕／115 頁；繁中原句、經文、相對連結、原始圖片與來源分頁資料不變。第 04 本尚未開始。
- 依作者核准，以整張清楚手繪重畫取代早期的原圖中央像素鎖定製程；13 張交付 2612×1080，主角／故事留於原比例中央區。修正桌面遮擋、舌處背條、眼處多餘窗簾、黑板木框、車站圓圈與四語留字區；16 處刻字改網頁疊字，日文加振假名。十個教學標示僅在新版寬圖使用衍生定位避開五官／手部，載入失敗恢復原圖定位；六張四格圖文字同步變暗，連續遮暗消除左右亮接線。
- 巴利平行經引文逐字採英文 Sujato／SuttaCentral CC0、日文関西パーリ語実習会／SuttaCentral CC BY-NC-ND 3.0（完整署名）；《心經》英日文沿用已核可《五陰》範本並連 SAT。`sources.json`、`art-layout.json`、`artwork-provenance.json` 保留來源、衍生字區與實際原生／交付製程。交付採 progressive JPEG90／4:4:4，不宣稱原生 2612 或無損 JPEG。
- 遊戲只補《六處》四語登錄／書名與設定提示；地圖、尋路、存檔、其他讀本、舊遊戲、SEO 與 Google 驗證檔未改。詳見 [GAME_ANTIGRAVITY_HANDOFF.md](GAME_ANTIGRAVITY_HANDOFF.md) 最上方。
- 驗證：四語 × 兩種指定橫式尺寸 × 115 頁，`920/920` 全通；另 16 個互動／語言案例、128+22 個 fallback 快照、6 個直式案例、204 個同 DOM 視窗變化快照均通過，零程式／載入／疊字及已檢查重要部位遮擋問題。原典逐字比對、13 張新圖的位元製程重建、原圖保留、語法與 SEO／Google SHA 檢查通過。結果記於 `six-senses/book/validation.json`；實體 iPhone／iPad Safari 尚未測試。
- 分支 `feat/six-senses-multilingual-wide` 基於 `main` `487a346ce3b4d258f4d73572c3a0efc8cb1a66e4`；以 PR 供作者確認，不自行合併或發布。

---

# `game_antigravity/` 改版 v2.3（2026-12-07）

> 專屬完整交接與歷次改版紀錄已集中於 [GAME_ANTIGRAVITY_HANDOFF.md](GAME_ANTIGRAVITY_HANDOFF.md)；**剩餘 12 本繪本（03～14）多國語＋寬圖接手技術規範已獨立整理於 [MULTILINGUAL_BOOKS_HANDOFF.md](MULTILINGUAL_BOOKS_HANDOFF.md)**。

- **v2.3（分支 `feat/five-aggregates-wide-multilingual`）**：
  1. **《五陰》全 13 張 `2.42:1` 高解析無縫左右擴圖＋銳利化修復**：保留 `five-aggregates/book/images/a01.webp`～`a13.webp` 原版 `3:2` 舊圖完全不動；於 `five-aggregates/book/images/wide/` 新增全 13 張 `2612×1080`（`WIDE_SCALE = 2612 / 1620`）高解析銳利化無縫寬版圖，於 iPhone 19.5:9／20:9／21:9 橫式滿版延展、iPad 與直式維持中央 `3:2` 原構圖；依作者指示保留 `a02` 攤車原圖 `ICE CREAM` 木牌不另改疊字；`a07`（三格宿命神通）維持精準三格分界線（實測對位誤差 ≤1px）並同步於 `game_antigravity/reader.js` 開放寬圖兩翼隨焦點遮暗；`a03`（p.51 星空總結）支援直接以寬版高清星空滿版鋪底。
  2. **《五陰》四語（繁體中文／简体中文／English／日本語）完整版**：新增 `five-aggregates/book/i18n.js` 並更新 `five-aggregates/book/index.html`、`game_antigravity/{reader.js,index.html,app.js}`，四語嚴格鎖定全 16 幕／54 頁分頁索引與書籤相容；英文經文逐字採用 SuttaCentral Bhikkhu Sujato（CC0）之 SN 22.79／SN 22.56 並附英文水平排版《心經》；日文經文逐字採用 SuttaCentral 関西パーリ語実習会（CC BY-NC-ND 3.0，完整署名）之 SN 22.79／SN 22.56，論典／心經／後記附東京大学 SAT 大正藏連結。
  3. **獨立撰寫剩餘 12 本多國語接手規範（`docs/MULTILINGUAL_BOOKS_HANDOFF.md`）**：詳列第 03～14 本清單、固定頁數、允許／禁止修改檔案邊界、英／日權威佛典取得路徑與授權署名規範、`2.42:1` 寬圖與去字疊字架構及 Playwright 驗收清單，供後續 GPT／Codex 專注改完剩餘 12 本而不影響遊戲本體。
  - **已驗證**：`node --check`（含 inline `<script>`）、`python3 -B scripts/build-seo.py --check`、`googlee0c995331ec518ae.html` SHA-256 逐位元組不變；Chromium Playwright 實測四語（`zh-Hant`／`zh-Hans`／`en`／`ja`）於 iPhone 橫式（`852×393`）與 iPad 橫式（`1180×820`）零 console／page 錯誤、零 404、全 13 張 `2612×1080` 寬圖載入正常、三格漫畫聚焦與左右兩翼同步遮暗、星空總結與英文水平心經皆已目視確認。待實體確認：實體 iPhone／iPad Safari 視覺與觸控表現。
- **v2.2.2（PR #178，merge `12a3912d`，Pages run `47840100651` 已上線驗證 HTTP 200）**：
  1. **繪本上方字幕與下方經文帶左右邊距收緊（手機橫式恢復兩行排版）**：修正 `game_antigravity/reader.js` 之 `syncOuterBandClearance()`；先前在 `vw >= 720` 且剩餘 `>= 360px` 時強制以較寬的右上目錄鈕對稱撐大左側留白（並各加 `16px`），導致「← 回到地圖」右側出現過寬空隙，把原本可放兩行的旁白擠成三行（末尾孤字如「上。」「路。」）並讓英文壓縮至 4–5 行；現於短橫式手機或不對稱寬度下改採各側實測緊湊避讓（`+8px`／`+12px`，僅寬螢幕剩餘 `>= 760px` 時才對稱置中），實測含動態島 `59px` 左右安全區下《四聖諦》p.13 與 p.20 皆穩定維持 2 行、英文寬度增加 `+150px`。
  2. **修復《四聖諦》道諦頁「道諦」主標題遮到右側八正道並全面檢視四語疊字**：調整 `four-truths/book/book.css` 與 `four-truths/book/i18n.js`，將 `[data-scene="path"]` 的「道諦／道谛／どうたい道諦／Truth of the Path」移至大象醫生與蓮花階梯間的開闊暖霧區（`left: 50.5%, top: 31%`，中文 `6.8cqw`／日文 `6.0cqw`／英文 `3.45cqw`），微調八正道蓮花標籤位置與日文對齊（`translate(-45%, -50%)`），並將 `chains.jpg` 下方「行／Choices」「識／Consciousness」略為上移避開下方經文帶、微調 `burden.jpg` 英文「Perception／Consciousness」間距。
  - **已驗證**：`node --check`（`game_antigravity/reader.js`、`four-truths/book/i18n.js`）、`python3 -B scripts/build-seo.py --check`、`googlee0c995331ec518ae.html` SHA-256 逐位元組不變；Chromium Playwright 檢查繁中／簡中／英／日四語於 iPhone 橫式（`852×393`，含模擬 `59px` 動態島安全區）與 iPad 橫式（`1180×820`）之全 24 頁插畫，確認道諦頁四語均零重疊、集諦「行／識」不被經文遮擋、且 p.13／p.20 皆回歸 2 行。待實體確認：實體 iPhone／iPad Safari 視覺與觸控表現。
- **v2.2.1（PR #177，merge `976a3b05`，Pages run `47835712982` 已上線驗證 HTTP 200）**：
  1. **移除頂端黑色狀態列防護條（修正 iPhone 橫式 PWA 上方黑條遮住按鈕）**：完全移除 v2.1 加入之 `.ag-pwa-statusbar-guard` HTML 與 CSS（`game_antigravity/index.html`、`city.html`、`styles.css`），同時保留 `html.ag-standalone` 底部 `100lvh` 滿版修正；解決實體 iPhone 橫式獨立 PWA 頂部出現 `24px` 實黑條切斷左上／右上 HUD 按鈕的問題。
  2. **修復淨信峽灣與主大陸跨區尋路斷路（「位在這個地方無法計算到下一個點」）**：
     - 查明 `game_antigravity/terrain-patch.js` 內 3 組禁走多邊形誤壓 canonical 道路網：`effort-teahouse-north-roof` 切斷 `effort:plains-main-road` 與 `effort:clear-south-main`（導致西半部淨信峽灣／精進平原西側與東半部智慧王都完全失聯）、`wisdom-station-south-flowerbed` 切斷 `wisdom:station-south-apron`／`station-peninsula-link`／`clear-station-front`、`wisdom-station-east-flowerbed` 切斷 `wisdom:east-coast-link`；已精準收縮三組多邊形與道路保持安全間距，同時保留屋脊與花叢禁踏效果（全地圖 canonical 路線被 `terrain-patch.js` 阻擋數由 21 處歸 `0`）。
     - 修正 `terrain-patch.js` 的 `isChariot()` 先讀空間快取再判 `base.isSailing()`，並將八正道半島法輪車 `16.8` 雙倍速獨立於 `moveSpeedAt()`（手動與自動移動於 `world.js` 維持 `16.8` 雙倍速），避免 A* 跨大陸規劃誤繞行半島死路。
     - 強化 `game_antigravity/world.js` 的 `planPathWithRecovery()`：將失敗復原（近岸 `boat -> walk` 下船接續陸路規劃與鄰近開闊水域錨點）改採獨立復原預算（`1200ms`），不再因直尋逾 `180ms` 而直接放棄。
  - **已驗證**：`node --check` 通過、`python3 -B scripts/build-seo.py --check` 通過、`googlee0c995331ec518ae.html` SHA-256 逐位元組不變；Node 驗證全地圖 `terrain-patch.js` 路線阻擋 `0`、半島法輪車 `moveSpeedAt=16.8`／主大陸 `8.4`、及 2/14 進度下從淨信峽灣 7 處水域／碼頭／貼邊卡點至「苦諦六處瀑布」`7/7` 全數成功；Chromium Playwright 驗證 iPhone 橫式（`852×393`）與 iPad 橫式（`1180×820`）`ag-standalone` 模式下 `index.html` 與 `city.html` 皆無 `.ag-pwa-statusbar-guard` 且頂端按鈕零遮擋。待實體確認：實體 iPhone／iPad Safari 獨立 PWA 實際頂部畫面與觸控尋路體感。
- **v2.2（PR #176，merge `6bf11f30`，Pages run `47797002693` 已上線驗證 HTTP 200）**：
  1. **《四聖諦》全 8 幕 2.42:1 無縫左右擴圖＋無字潔淨底圖（方案一）**：保留 `four-truths/book/images/*.jpg` 原版 16:9 舊圖完全不動；於 `four-truths/book/images/wide/` 新增全 8 幕 `2.42:1`（`2612×1080` / `2614×1080`）無縫寬版圖，涵蓋 iPhone 19.5:9 與各款 20:9／21:9 行動裝置左右滿版；其中 4 幕原本有刻字的圖（`rain`、`burden`、`chains`、`path`）製成無字底圖，5 張中低解析度原圖同步進行溫和細節銳利化強化；中央 16:9 `#art-frame` 座標嚴格鎖定，確保平板橫式與手機直式維持原 16:9 構圖體感，且原有網頁疊字防遮擋規則零位移。
  2. **《四聖諦》四語（繁體中文／简体中文／English／日本語）完整版**：新增 `four-truths/book/i18n.js` 並更新 `four-truths/book/{index.html,book.css,book.js}`，4 幕無字底圖搭配中央 16:9 鎖定座標的 CSS 疊字（石頭採 `mix-blend-mode: multiply` 融入石紋、五盛陰火鏈採暖金火焰發光字、八正道蓮花階梯採清晰柔光標籤、日文支援 `<ruby>` 振假名）；英文經文逐字採用 SuttaCentral Bhikkhu Sujato（CC0）並連回原頁、日文經文逐字採用 SuttaCentral 関西パーリ語実習会（CC BY-NC-ND 3.0，完整署名）並於心經／後記附東大 SAT 大正藏入口；英文《心經》自動切換水平易讀排版；四語皆精確鎖定 29 頁分頁索引與書籤相容。
  3. **遊戲「設定」多國語切換與閱讀器外框四語同步**：於 `game_antigravity/prefs.js`、`index.html`、`styles.css`、`app.js` 新增「語言 / Language」四語選擇（`繁體中文 / 简体中文 / English / 日本語`），並於 `game_antigravity/reader.js` 傳遞 `?lang=` 同步本地化閱讀器外框按鈕與支援 `#wide-art` 全滿版顯示。
- **v2.1（PR #175，merge `4ebb1d47`，Pages run `47720718459` 已上線驗證 HTTP 200）**：
  1. **八正道半島 3D「八輻法輪小木車（燈籠寶車）」與雙倍速**：於 `game_antigravity/storybook-models.js` 新增核准之方案 A `createStorybookChariotV2`（八輻金輪隨移動距離真實滾動、前導輪同步轉動、暖光六角小燈籠晃動、車尾金旗隨風飄動、坐姿小貓與車身柔震）；`game_antigravity/terrain-patch.js` 新增 `isChariot(point)` 涵蓋八正道半島本體與三處入口（道諦驛站南側、十善業道南下木橋、三十七道品海陸港西堤）並將移動與尋路速度統一提升至與航行相同的 `16.8`（離開半島即恢復步行小貓 `8.4`）；`traveller.js` 與 `world.js` 整合三模式（`walk` / `chariot` / `boat`）切換。
  2. **繪本左下角「自動播放」**：於 `game_antigravity/reader.{html,css,js}` 左下角與「純賞圖」對稱加入 `▶ 自動播放`／`⏸ 暫停播放` 與底部微光進度條，依各頁字幕與經文字數動態計算閱讀停留時間（插畫頁 `4.5s–13s`、純賞圖 `5.2s`、心經／純文字頁 `7s–18s`），開啟經文視窗／目錄或切換分頁時自動暫停、關閉後接續，抵達最後一頁自動停止（不自動跳離繪本）；經文帶同步動態保留左右安全間距（窄直式手機自動抬升於兩鈕上方），確保零重疊。
  3. **六門城池去除上下綠色邊框**：將 `game_antigravity/city.js` 傳入 `initializeModularCity` 的 `getInsets` 改為全 `0`，讓 1600×900 草地與溪流背景完整滿版覆蓋整個視窗（零上下深綠留白框），同時保有六門、波旬、城側緣起之輪與完整點擊操作。
  4. **大地圖與六門城池 iPadOS 26/27 PWA 頂部系統模糊緩解**：確認頂部模糊並非本站 CSS 設定，而是 iPadOS/iOS 26–27 獨立 PWA 系統級狀態列漸層模糊（WebKit Bug #301994）；於 `index.html`、`styles.css` 與 `city.html` 僅於 standalone PWA 模式加入 `position: fixed; top: 0; height: max(24px, env(safe-area-inset-top, 0px)); background: #0d161e` 實色狀態列防護條（一般瀏覽器為 `display: none`），抑止系統模糊滲入地圖與城池樹冠（實體 iPadOS 26/27 PWA 效果待實體機確認）。
  5. **手機橫式書架地圖左右擴滿並避開動態島**：於 `game_antigravity/styles.css` 短橫式媒體查詢將 `.ag-overview` 改為 `100vw × 100dvh` 全寬無外框，左側保留完整 `env(safe-area-inset-left)` 確保「道路」節點位於動態島右側不被遮擋，右側順延至螢幕邊緣，讓「信、念、勤、定、慧」五欄於手機橫屏完整呈現。
  6. **手機心經排版修正**：於 `game_antigravity/reader.js` 覆寫 `reader-controls.css` 的 `.reader-framed-heart .scripture` 固定高度與 `.scene` `16:9` 比例、移除重複頂部留白並調整手機橫式直書字級與欄高，使《心經》於手機橫屏（`852×393`）整篇單頁完整呈現、不需額外上下滑動且不碰觸左右翻頁箭頭。
  - **已驗證**：`node --check` 全 6 支修改 JS 檔通過、`python3 -B scripts/build-seo.py --check` 通過、`googlee0c995331ec518ae.html` SHA-256 逐位元組不變；Node 12/12 半島／主大陸車速邊界測試通過；Chromium Playwright 驗證 5/14 六門城池零上下綠框、繪本自動播放 3 尺寸零重疊與實測自動翻頁／暫停、`createStorybookTraveller` WebGL `chariot (16.8)` ↔ `walk (8.4)` 零錯誤切換、手機橫屏書架地圖 `852×393` 五欄滿版與動態島左距、及手機橫屏心經單頁完整容納（`fitsVertically: true, fitsHorizontally: true`）。待實體確認：實體 iPadOS/iOS PWA 狀態列無模糊表現、實體 iPhone 動態島實機視覺與實體觸控手勢。
- **v2.0（PR #174，merge `ae1a1ed`，Pages run `47665147342` 已上線驗證 HTTP 200）**：書架地圖已完成繪本徽章（古卷節點、大科列標題、進度軸、上方圖例與點燈儀式）由打勾 `✓` 全面改為細緻內嵌 SVG 翻開小書圖示；繪本「純賞圖」改為緊貼最右下角（與「顯示字幕」同拇指位置，並動態保留經文帶右側安全間距避免重疊、僅最後一頁讓開「完成這本 ✓」）；統一十善業道木橋左右護緣上下半色差（將上半淺卡其色無損校色對齊下半暖橘木色並同步更新 PNG／WebP 與 cache-buster）；並強化 `play/audio/music.js` 針對 iOS/iPadOS PWA 截圖跳出再返回時的音樂自動恢復（快取 `ArrayBuffer`、監聽 `AudioContext.statechange`、`interrupted` 狀態自動重建、`focus`／`visibilitychange` 備援回退 `<audio>`、新增 `touchend`/`click` 互動解鎖）。
- **v1.9（PR #173，merge `2db87b5`，Pages run `47660678779` 已上線驗證 HTTP 200）**：將作者提供的 Stable Audio 新地圖音樂（`New Map SutraZen MP.mp3`）裁去 1,105 samples MP3 編碼延遲至精準 32 小節（80.000 BPM / 96.000 秒）、響度對齊故事曲（`-17.4 dBFS RMS`）、加入第 32 小節尾韻跨回第 1 小節的柔和低通混響延續與零爆音微淡化後壓製為 192 kbps LAME/Xing 無縫 MP3（`play/audio/assets/explore-80bpm.mp3`，2.20 MB）並更新 `play/audio/assets/provenance.json`；升級 `play/audio/music.js` 加入 `explore` 模式 Web Audio API 樣本級零縫循環（自動偵測 `loopStart`/`loopEnd`、設定 `navigator.audioSession.type='playback'`、保留完整 `<audio>` 備援與位置記憶）並於 `game_antigravity/{app,city,cutscenes,reader,shelf}.js` 升級 import cache-buster。已完成語法檢查、`scripts/build-seo.py --check`、實體聽感確認（開場與 96s→0s 接縫）與本機 Chromium Playwright Web Audio 跨 96s 循環／靜音測試（零 console/page 錯誤）；實體 iPad/iPhone Safari 揚聲器實際循環聽感待上線後驗證。
- **v1.8（PR #172，merge `0ffe159`，Pages run `47642055303` 已上線驗證 HTTP 200）**：淨信峽灣像素級去背前景修復燈塔船破圖並移除 4 棵臨水樹、智慧王都北岸礁石直立修圖、收緊四不壞淨港東南松樹禁走區／新增正見正志橋紅楓禁走／開放八正道四花叢通行、加入空間快取與直行通道大幅加速尋路（~15s → < 1.2s）、修復手機書架地圖右緣裁切與 iOS 捲動消失並移除「相關內容」、統一《四聖諦》等心經頁頂端字幕與直書排版、重繪《六處》p.104 高解析 `1536×1024` 插圖並同步更新至六處專頁、修復六門城池底白邊／頂白霧／白底白字對話框、並切換 iOS `black` 狀態列與加強 iPad 頂端按鈕／直立字幕安全距。
- **v1.7（PR #171，merge `0f5de06`，Pages run `47624913452` 已上線驗證 HTTP 200）**：手機直式書架地圖改為寬敞分區卡片清單（可一鍵切換古卷心智圖）、手機橫式書架地圖單行精簡；手機橫式繪本閱讀器修正「純賞圖」撞右箭頭與頂端過寬留白並加入無裁切柔和氛圍延展背景；並完成實機回報 4 處地圖修補（五陰湖西南彎道去斑補丁、四正勤花田東南方茶樓屋脊禁走、十善業道街木橋東西木柵欄與燈柱禁走、四不壞淨港東南松樹冠禁走）。
- **v1.6（PR #170，merge `5f516611`，Pages run `47619130143` 已上線驗證 HTTP 200）**：新增獨立五蓋眾與波旬舞台動畫（`story-stage.js`、`story-stage.css` 及 7 檔透明 WebP 約 492 KB），精準對映全劇本 19 個五蓋眾／波旬對話節點（五陰湖畔棉花糖雲／烏雲爭執、六處湖畔野餐草莓奶油蛋糕貪欲伸手／瞋恚護盤／六根彩虹弧光覺察、四念處亭前惛沉打盹與掉悔焦慮踱步、止觀竹林入口催眠波紋與洗臉水花驚醒、以及波旬隔霧遠望與震驚），保留既有第 1 章「疑」舞台；並同步修正 iPadOS 頂端霧化玻璃帶遮糊繪本上方字幕與書架地圖頂端的留白（字幕 `48–52px`、書架地圖頂距 `48px`、全站導覽列 `>= 30–32px`）。
- **v1.5（PR #169，merge `d9b675c`，Pages run `47613785988` 已上線驗證 HTTP 200）**：片頭跑馬燈與標題頁改播繪本音樂（`story-65bpm.mp3`）、展開繪本世界與標題頁預載進度條、書架地圖七覺支上移／移除藍線與重複城池／整合移除下方 14 本重複清單並加上 `01..14` 編號、徹底均化海面色差並完成最後 8 處地圖細部修補（船塢木柱深景前景、茶樓屋頂去幽靈遮罩與禁走邊界、港埠移除燈火、八正道南岸小松樹與草叢、道諦驛站粉紅花叢與階梯下去黑點）、視覺近無損 WebP 壓縮提速（192 MB → 24.39 MB，減重 ~87%）、波旬頭像預載解碼防閃爍、以及閱讀器重構（固定完整原圖、移除滿版鍵、按鈕重排左上／右上／右下、全 14 本 1,191 頁 889 處網頁疊字 0 遮擋＋《四聖諦》p.22–23 大象醫生插畫與 p.24–29 修復）。
- **v1.4（PR #168，merge `c5784f6`，Pages run `47594880949` 已上線）**：合併書架與修道地圖為古地圖卷軸心智圖「書架地圖」（五欄信念勤定慧＋八正道置底＋直接閱讀／前往）、極簡化左上 HUD 並加入不佔路面的「書架地圖」卷軸即時點燈動畫（翡翠金光綻放＋流向下一站動態光束＋鐘聲）、固定使用新版 3D 模型並移除設定開關、《五陰》p.51 改全螢幕滿版星空背景、全圖清除黃土路幽靈遮罩並補齊 4 組深度前景遮罩、完成竹林下石橋改無扶手木板橋＋除綠斑／精進橋海色差／沙海垂直縫／北境海色階／峽灣清淨碼頭與圓弧西岸等 6 組無縫修圖、並透過獨立 `terrain-patch.js` 修復六處橋頭卡住、驛站花叢禁踏、八正道十字廣場過窄與峽灣步道加寬。
- **v1.3（PR #167，merge `e476349`，Pages run `47539720112` 已上線）**：上線全新繪本風 3D 小貓 v2 與彩繪木船 v2、方案 A 三十七道品地圖、iPadOS standalone PWA 底部 `100lvh` 滿版修復（已於實體 iPad 確認消除綠條）、閱讀器完成鈕對比與防遮擋、淨信峽灣靠岸鈕與竹林上木板橋。
- **v1.2（PR #166，merge `9fbf8b5`，Pages run `47530788969` 已上線）**：修正 iPad 視窗固定滿版、船隻靠岸滑離防卡死與跨水尋路復原、六處瀑布木板橋改窄貼圖、強化 iPad／桌面點地尋路靈敏度。
- **v1.1（PR #165，merge `a02387e`，Pages run `47526334050` 已上線）**：恢復每次進入遊戲必播阿含歷史跑馬燈（僅電車跑馬燈為首次播放）、新增獨立 `game_antigravity/manifest.webmanifest` 與 iPadOS PWA meta、並將全部玩家可見文案中的「2.5D／山海」統一改為「地圖／繪本世界」。
- **v1.0（PR #164，merge `38af5bb`，Pages run `47520703993` 已上線驗證 HTTP 200）**：新增完全獨立的 `game_antigravity/` 目錄與同源閱讀外框 `reader.html`；原 `game/`、`game25D/`、`play/`、14 本繪本原檔、SEO 與根目錄驗證檔皆未修改。

---

# 新增獨立升級版 `game_antigravity/` 目錄（2026-12-05）

分支 `feat/game-antigravity`（基於 `main`）新增完全獨立的 `game_antigravity/` 目錄；原 `game/`、`game25D/`、`play/`、14 本繪本原檔、SEO 與根目錄驗證檔皆未修改。共用既有 1→14 嚴格主線（`play/route/`）、六門城池模組（`play/city/`）、原版 78 段劇本（`play/story/handoff.js`、`data.js`）與原瀏覽器本機存檔鍵（`sutrazen.play.collection.v1`、`story`、`pending`、`city`、`continuous-position`）。

## 新增內容
- `game_antigravity/index.html`、`styles.css`、`app.js`、`cutscenes.js`、`prefs.js`：溫潤繪本風標題頁搭配實心暖金主按鈕，進頁即於背景預載連續 2.5D 山海；序章與電車過場採高對比漸層暗幕並提供「略過並前往山海」。電車後直接進入即時 2.5D 智慧王都供小貓自由探索，不跳過地圖直接塞進讀本。
- `game_antigravity/story-overlay.js`：五蓋眾・疑等 78 段主線入讀／讀畢對話、獨立無頭像模組通知（僅「回到地圖」）與最終波旬結局皆直接疊於即時 2.5D 實景上方播放。
- `game_antigravity/world.js`、`audio-fx.js`：點擊路面尋路（含波紋與輕柔 Web Audio 合成音效）、點擊已解鎖／未解鎖地標牌即時視覺與文字回饋、小貓放大（1.36× 陸行／1.12× 船行）並強化對比與腳底柔光環、桌機預設隱藏虛擬搖桿（可於設定開啟，觸控裝置預設顯示）、右下角單一情境主按鈕、以及無水平捲動的單屏全景地圖＋14 本進度軸（第 14 本於完成前 13 本前維持「尚未揭曉」）。
- `game_antigravity/reader.html`、`reader.css`、`reader.js`：同源 `<iframe>` 閱讀外框（不帶 `?collection=1` 載入原繪本，不改 14 本原檔），提供滿版插畫＋漸層字幕、隱藏重複的內層「回到地圖／閱讀原經／本頁經文」按鈕、點擊底部經文展開完整經文與原典出處視窗，並附「滿版圖／完整原圖」與「純賞圖」切換，同步書籤與完成進度回主線存檔。
- `game_antigravity/city.html`、`city.js`、`shelf.html`、`shelf.js`：包裝既有六門城池與 14 本書架，確保返回皆回到 `game_antigravity/` 並透過 `reader.html` 開啟讀本。

## 本地驗證與限制
- 語法檢查：9 支 JS 模組皆通過 `node --check`。
- 實機本機伺服器 Playwright Chromium（桌面 `1280×800` 與觸控手機直式 `390×844`）驗證通過，零 console/page 錯誤、零 404 請求：標題頁預載 2.5D→序章→電車→「略過並前往山海」直入 2.5D 智慧王都（桌機隱藏搖桿）、點擊路面波紋尋路、未解鎖地標回饋、單屏全景地圖（無水平捲動）＋14 本進度軸、點擊右下 CTA 走至法輪遺跡並於 2.5D 實景上疊播「五蓋眾・疑」入讀對話→進入 `reader.html`（滿版／完整原圖／純賞圖／展開完整經文出處／無重複按鈕）→完成《四聖諦》回 2.5D 讀畢對話與無頭像模組通知→六門城池與書架（1 / 14）→手機觸控直式視窗無重疊；全部截圖均已檢視確認。
- 未驗證項目：實體 iPhone／iPad Safari 觸控手勢與實體揚聲器 Web Audio 聽感、以及遠端 GitHub Pages 發布狀態（本輪僅開 PR 供審閱，不直接合併 `main`）。

---

# 保留遊戲封面、原尺寸小船與北境繪本入口（2026-12-05）

作者更正前輪「單一入口」的意思：保留原跑馬燈、封面、音樂與設定，只讓「進入遊戲／繼續遊戲」進入目前 2.5D。基準為已發布 [PR162](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/162) 的 main `7e85009845b271bfb0efceb66e9a6fc6d7d961c6`；該輪正式站證據已補在 [發布留言](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/162#issuecomment-7425774453)。本輪分支 `fix/game-title-boats-and-northern-books`。

`/game/` 恢復原封面 DOM、跑馬燈及既有音樂／設定控制，沿用原序章與電車；一般訪客先看到原開場與封面，既有 `#map`、地區書籤及章節 `enterBook/completed` 交接仍各自接往 2.5D 或原故事 host。封面只提供一個進入／繼續按鍵，沒有版本選單；原兩個暫存入口保持可直接存取，`/game2D/index.html` 與原始快照逐位元組相同。封面的設定還原／重置由原 shell 處理，不因 journey-state 通知強制重新載入而丟失儲存失效時的同頁記憶狀態。

船與乘客恢復放大前尺寸及水線：船長約 3.746、寬約 1.725 world units，原乘客縮放 0.48；48 個 mesh／41,311 個 world vertices 與放大前來源完全相同。完整方向船體、最大傾斜與轉向掃掠仍受檢查，原岸線所有權函式不變。步行維持每秒 8.4，航行改為 16.8；手動、自動與尋路時間成本一致。直線捷徑須同時可通行且不比原陸海路線更慢，保留明確上下船交接，不以距離短誤認時間最短。

五座根力島與四組覺支峰均使用既有黑底標示，可在各島真正可走路面、各峰前方有限的合法海面／雪營路面點選對應繪本。根力島共用原《五根五力》資格，四峰共用原《七覺支》資格；顯示入口不解鎖閱讀、不完成書籍。山峰保留原水平對應，黑框放在峰前雪坡；移除舊的純文字 span，名稱在尚未開放時仍清楚顯示，點選保留原先閱讀限制。

本輪只變更介面與程式，69 份 prepared PNG 全部與 PR162 的檔案位元組相同：97,002,555 pixels／172,611,922 bytes，沒有縮圖、有損編碼或重畫地景。快取 cohort 為 `title-north-books-1`，76 檔只做精確版本字串替換，包含 14 個讀本橋接 query；原繪本文字、原典、中英對照、主線、進度與圖檔保留。最後離線 input `ac43f4f905401d0ee79859203e0f888aa566adfdf4fec3fed3064fa816259856`，manifest `105d89cc58df32cdb2960e08942facc305c16996555cf31c7683f62b1d6845f4`。

分項來源與最終驗證見 [本輪索引](title-north-correction/validation.json)。CPU 入口 6 組、角色 6 組、方向船體 4 組、標示 9 組，及 8 個入口的 10 個共用模組單例檢查通過；254 個內容保護比較為 240 檔位元組相同與 14 個讀本精確 query 例外。完整物理 14 組沿原 62 路線／4,675 腳掌／374 動作、21 趟／12,033 frame、28 個上下船方向與偏心進出通過；該物理報告在純 cohort 替換前凍結，版本替換的完整等價記錄另存，沒有把舊來源 hash 改寫。

最後實際 Chromium 20 案完成原跑馬燈、封面設定音樂開關及電車、返回封面進 2.5D、九標示真點選原入讀劇情與繪本、四個手機直橫式畫面、航行速度逐幀及未開放／遠距負例；來源穩定且瀏覽器關閉。另自然等待原跑馬燈文字進畫面，未強制動畫時間。原生 WebKitGTK 三個新 session 的封面設定、原尺寸船與黑框雪峰通過，世界兩例各 69 PNG 與 manifest 正常載入；原圖接受分列。最早音樂檢查的組合斷言失敗保留；後測等原正常音量淡入並記錄實際播放／來源／loop／volume，沒有變更 APP 或聲音。

實際操作、原圖審查、正式站 exact merge SHA／managed main-root Pages／正常 TLS 證據由本輪驗證索引與發布 PR 分列。Chromium 觸控／高 DPI 與 Linux WebKitGTK 不等同實體 iPhone／iPad Safari 或安裝 App；首次長距離找路仍同步計算。沒有新 App、離線包、Service Worker 或裝置效能保證。

---

# 2026-12-04 — 道路全寬、完整橋景與單一 2.5D 入口

本節記錄已實作來源與已通過的本地限定驗證；bake11、最後 CPU 物理、海岸／北境可見範圍、限定樹前景、船行、自動下一關、responsive 道路／港口及 WebKitGTK 已依各自來源快照完成。發布與正式站證據尚未完成。基準 main `2a19c58fa5b417c476b507f00b8f707d4da2510d`，分支 `feat/walkable-world-and-single-entry`。

作者確認本批開始執行，要求全面核對看得見的暖黃土路與可走範圍，減少路上突出物／錯誤遮擋，改善上下船，並把原 `/game/` 改為直接進入現行連續 2.5D。最後畫質指示優先於先前縮容量討論：保留原生清晰度，本輪不做降解析度、有損轉檔、複雜載入優化或離線 App。

## 實作範圍

- `game/index.html`、`play/journey/`、`play/map-mode.js`、`play/navigation.js`、`play/game-shell.js` 與城池／書架／reader bridge：現行入口及返回統一連續山海，必經開場、進讀前場、讀畢後場、模組通知與結局仍由原 store／story／pending 流程控制。十四本原內容、原典、中英對照、閱讀資格、完成憑證與備份 schema 保留。十四本 HTML 各僅修改共用 bridge 的版本 query，避免舊快取回錯地圖。
- `game2D/index.html` 是原基準 `/game/index.html` 的精確副本，SHA `04a7a3613eeed6263c095bd7c09427996a9b7c7f64ca492f7525bf5f55171e91`。builder 固定檢查該副本，不再從可變模板覆寫。`/game3D/` 保留可直接啟動的暫存版本；現行 UI 沒有模式選單或暫存版本連結。
- `game25D/continuous/painted-roads.js`、`terrain.js`、`navigation.js`：依實際新圖建立完整黃土路、木橋、路肩／路口／樓梯前庭與碼頭行走面；在新來源擁有的範圍退去舊路／舊障礙，保留真物件與水界。新地面用連續高程，修正肩路高度跳動。F2 使用新 914×1720 原生配準，半島下段依真正 Phead 所有權描路，不能再沿舊 816×1927 島頸開岩石／擋黃土。
- 全圖 `CONTINUOUS_TRAVEL_SPEED=8.4`，陸、海與半島一致。找路使用同一速度及真移動器，安全直線可縮短海上繞行；不以跳躍開書或放寬岩岸來求路。
- `northsea/boat-model.js`、新 `boat-footprint.js`、`painted-traveller.js`、新 `contact-shadow.js` 與 `region-scene.js`：船客 scale 1.0，與路上貓同尺寸；船身同步放大。實際船體輪廓含保守餘量，碰撞檢查當前／下一個平滑角度與中間轉向，不縮船換通行。移除 wake；陰影貼腳，無新增 shadow render pass。
- 八個真正碼頭採方向性短距離自動交接，兩向均驗乾地完整腳掌及安全水面完整船體；純沿岸移動不自動跳海，`dt=0` 不交接。交接立即同步畫面、步態與存檔。兩個峽灣港口提供明確上下船標示；最後手機測試另修世界標示的 CSS 縮放原點，保留總覽標示原點，沒有改交接條件、碰撞或避讓餘量。
- `display-landmarks.js`：半島四標示「正精進、正語、正業、正命」共用舊聚合關卡資格；北境四名稱依作者文字。沒有新增讀本數或新授予完成行為。

## 原生美術與組圖

當前採用 20 份唯一的新原生 PNG：W／B／E／F／S 五張母圖、EB 接景、九張原海岸／半島圖，以及本輪最後五張完整接景。原生成 PNG、完整提示、provenance 與舊原圖逐檔保留；兩個 revisions 目錄共存 24 份原生 PNG，含未採用與中間候選，實際選用仍為 20 份；現選 registry 為 mainland、coast 及新 `coastal-object-revisions.js`。新清稿是重繪，不能宣稱畫素同舊原圖；世界 logical 大圖不是單張生成解析度。全部尺寸、frame/crop、五張新圖三種 SHA 與精確方案見 [美術來源與準備紀錄](walkable-world/artwork.md)。

王都瀑布北岸改單一完整寬木橋，無舊中途石台／扶手／突出柱。母圖 v3 另以 `wisdom-complete-timber-context` 裁取同源橋身與水下脈絡，壓過 BW 舊石／水長方形；不是再次重繪或以舊圖修補。平原道路上的兩間前排屋移除，後農舍樹幹與屋簷分開；新 EB 圖移除原來源左緣半片舊屋頂，保留完整咖啡屋、碼頭與鄰樹。竹林路上綠斑修整。半島三橋皆無扶手木板、孤燈及重複港口退去，中央四區改低矮完整佈置。峽灣兩株路樹、舊碼頭柱／繩柱／箱群退去；燈塔外側仍可閱讀，本體不可穿入。

最新 F／P 頸部接景採 `fjord-peninsula-continuous-entry-v3`，raw 860×1829、SHA `c0d9c5da900b4f66167e8b5fe95309643cf8e2f9607e1a550afcd52516dc6b20`；crop `[0,430,860,969]` 配準 world `[0,3500,400,450]`，行走座標的 registeredNative 為 860×969。v1／v2 候選不採用，原來源／不合原因保留。岩岸採完整物件 binary 所有權，只有核定裸土與真正深海做有限 alpha 接色；右外緣全海浪帶歸零配方保持，bake11 原生準備及可見完整岸景已通過；操作／跨瀏覽器限定證據見下節。

最新 FS2 接景為 `fjord-sandsea-clean-quay-v2`，raw 1397×1126、SHA `3e61a927e724625112cd3e1dc543ae488cf7d691d6e6ea098f51759835461ae2`，既有 world frame `[1720,1830,1450,1170]`。它清除接景在 S2 前庭覆回的舊小草石／赭色突物；最後可見裸土路幅與程式輪廓已有下節列明的完整腳掌與限定實圖驗證。

六處完整物件方案已進 APP，最後 bake11／check 完成來源穩定的 69 份 PNG 原生準備：97,002,555 pixels／172,611,922 bytes，完整解碼 RGBA 為 388,010,220 bytes；69 份均 RGBAEqual，PNG bytes／SHA 精確等同 bake5–10。最後 input-set `609a3bd876470ff67b2d3f2e2fd187da46e8f6c612c9e2429e6e01959b646d4c`、manifest `5f7bf25d6ff2f853b812af2cdd3d14483b716d2a4aa2f9621986b6f3fdb95999`。報告 `/workspace/artifacts/walkable-world/prepared-build-final11/report.json` SHA `c5fcdbfff805011ac398473c2012c2248cc5c729d548ca1634c6f9ab944e169f`；約 23.3863 秒僅是離線準備時間。原生 smoke-v3 六項 sourceStable、不透明物件 RGB 每畫素相同，未啟動遊戲。bake4 準備成功後仍查出舊接景矩形，bake5／6 後也有物理缺陷；歷史 input／manifest、失敗與修正均保留於 artwork。

最後五張新圖／採用 frame：FS 南岸 `1492×1054 → [2050,2600,1450,1000]`；BW 南岸 `1029×1528 → [8982,3032,650,954]`；EB 南岸 `1173×1341 → [6890,3300,700,800]`；BW 北岸整景 `1233×1276 → [8680,1720,1450,1500]`；SE 南岸整景 `1434×1097 → [3600,2800,1700,1300]`。SE 北岸重用舊 `980×1604`，不增加新圖數。source ownership 以整叢竹、整棵樹與石圈、整岸腳處理；狹窄 L 貼片與全類海岸提前的兩種方案均實際檢視後淘汰，不能再採用。

六個 `nativeOwnership` 的實物不做 Gaussian 寬幅淡化，只有核定真海 σ4 native alpha；海區碰 PNG 外框時做收零，保留白浪自然接合。BW／SE 寬景以相同 canonical ID 改 frame，設定 `afterTimber=true`、`ownerLayerOrder=100`，共用排序也供前景來源判斷，避免舊 W context 蓋回新樹基。原木橋可見 bbox 與 BW owner 原生格點交集為 0；木橋仍用完整 V3。新花丘完整樹圈有位置差，花徑、讀點與支承已按新圖重對。bake5 後 W 真木板對角裁切及 BW 高度約 3.984 px 差異先修正；原 atlas `(9610,2540)` fixture 未移動，反投影誤差約 `1.44e-9` px。其後獨立木板完整上橫列又抓出四個邊緣腳掌與花壇 protected 範圍的 owner precedence 衝突，限定修 boolean、不移周界／fixture。原樹前後路線又找出上側裸土缺口，依原 19 腳掌／4 直段修正，未靠繞路或移腳點過關。

最後樹前景採 `game25D/continuous/native-tree-foreground.js`，目前 SHA `e581e27bcdb04a8783e64e157985c6160a2ec61a71150b81fb97c134194ecd96`；bake9 驗證時為 `888f4ea95307717f106f41ff71a63a93b5b0b22b546d8647cfca9563d6fbd979`，僅刪一個末尾 LF，完整程式／資料前綴精確相同。4 外輪廓、41 真背景孔洞、2,990 原生點，重用同一 BW 寬景 prepared PNG／frame，真樹根僅為深度錨；最後修正為輪廓資料，不新增 bitmap／renderer／tick。原 bake7 13 圖的小貓頭頸蓋低粉紅樹枝失敗及獨立 review 漏看經過保留；bake9 三視窗與真 old→reading→front→reading→old 往返另驗接受，不能回填原 13 圖全 PASS。

沿用原 PNG／進場前完整解碼；無 WebP、降採樣、有損壓縮或新分區載入。無損 IDAT 不改解碼畫素，不能據此承諾首次載入或整包容量問題已解決。未製作 App、Service Worker 或離線包。

## 已有證據與範圍

- 入口元件 `docs/single-game-entry/validation.json` SHA `501cd7d1a033e140e7d8726b27f8bc797b49c1ddb6669b20293584060314192d`：36 個現行入口案例及 2 個實際暫存版本啟動通過；254 個保護比較為 240 個逐位元組相同＋14 個讀本精確 query 例外。獨立只讀複核確認目前所有該報告列出的 owned/routing hashes 仍一致，14 個例外還原 query 後均等同基準，`game2D` 仍精確等同原 `game/index.html`。這是入口元件證據，不代替本輪最終美術／地形驗證。
- 最新只讀來源鏈 `/workspace/artifacts/walkable-world/documentation-drafts/current20-native-source-byte-chain.json` SHA `c5fdc56924549c95b5d0381f7357e0ef284b556627f007c0b3e640578ca9d1b5`：20 份選用 PNG 的 registry／provenance 尺寸、來源 SHA、提示 SHA 及工具原檔逐位元組一致；6 個方案 SHA 精確等同 registry `reviewSHA256`；`earth-roads/assets` 相對基準零 diff。來源原檔不改與 prepared 裁框／alpha 操作分開記錄。
- 原生圖片有雙人獨立檢視。實際 dev1 發現 W 斷木橋下面的舊石／水片及 E 半片屋頂，按真 source/frame 查明是 BW／EB 接景覆蓋，非直接歸咎前景 ID。dev2 原始瀏覽器截圖已確認兩者消失、完整木橋及店屋鄰樹連續；這些只證明當時 W／E 修正，不能作為後改 F2／S2 的最終證明。
- 前一來源 movement 12 項曾通過 49 條路線／3,800 個腳掌、304 次動作、21 趟旅程／13,384 幀及 28 條交接／28 個非中央靠岸點；這是該次物理來源的歷史證據。BW 整景後又有花丘、花徑及最後 W／BW 高度修正，新來源須重新凍結與核對，不把舊成功當新圖全通。初輪 F2 配準、貼片、舊 oracle 或 harness 失敗仍保留各自原因。

- 最後 CPU 物理 `/workspace/artifacts/walkable-world-movement/regression-upper-fruition-soil-final/report.json` SHA `1016028bd89a4911e96ecc77a84f299b751c2090b17e5b8c5d3626e46f0261ae`：14 組通過、來源穩定，62 路線／4,675 腳掌、374 動作、21 趟實際平滑轉向旅程／13,359 幀、28 交接方向與 28 非中央靠岸。獨立原 72 路線／5,926 腳掌／35 負例、13 普通視窗原腳點及原 19 腳掌／4 直段均通過，沒有移原 fixture、放寬半徑或換 nearest。CPU 與 browser 證據分開。
- bake7 的 13 普通視窗為精確原腳點、來源穩定；六處新海岸與三個北境可見完整物件範圍接受，原 W 樹枝遮擋使原整體 13 不通過。獨立 review SHA `92ea5f77ba71325f267b540ecb6007913f91c186093fd43e5be2622fe9172f74` 仍保留該失敗。EB 北岸 47 點曲邊旁完整蕨／兩灰石之間少量草筆觸密度差列為 minor，非矩形、半竹或半岩，不宣稱全圖零筆觸差。
- 最後樹前景 5 組 CPU／全部孔洞通過、來源穩定；bake9 三普通圖及放大頭頸診斷經 root 親看，獨立 review `/workspace/artifacts/walkable-world/art-coasts/final-bake9-tree-foreground-independent-review.json` SHA `2dface85f468c727c5226da5a8c96935ab9cad41681cf3ad4adedc6c4a8f89f4` 接受限定靜圖修正。真原圓盤 old→reading→front→reading→old 功能往返保持同 canvas／進度，前景 front→back→front、沒有阻路或繞行，root 已親看真正輸入 before／front／returned 三張原 PNG，另存該目錄 `root-original-visual-review.json` SHA `c8fe1cd219ee61fbeabc7d317fd9e56eb4e86ecb8df3746229154762f22b7359` 接受真孔、前後深度且無整土塊誤遮；功能原報告仍留 `functional-pass-original-visual-review-pending`，不改寫其原 metadata。
- 真圓盤王都木板兩條完整橫列 `[275,180]→[930,180]`、`[230,245]→[910,245]` 的雙向往返在 bake7 來源穩定完成。早先 17 道路與 8 港口 browser 證據以最後支承、高度及方向交接合約重綁，`component-rebind-final-bake9/report.json` 明列為 component scope；不是重新跑完全部17／8。
- bake9 真船八向、同投影船陸貓 scale 1.0、原岸邊反航及短程正常轉向恢復通過，保持同 canvas／進度、速度 8.4。`actual-boat-headings-certified-west-bay-bake9/report.json` SHA `f97f7979be681e6f47f5299b27f4398363e7bc550cf80380cc5f614e79ed3e8d`，root 親看全部 13 張原 PNG；該目錄 `root-original-visual-review.json` SHA `6e5dec709580f328b9cb97bb43aef01ab3e3bd7ccd67a195cfcaab65577b0827`。原累積近碼頭八向測試在東向觸固定渡船木身的失敗保留，未放寬 hull／水域；新測試使用先由原圖指定的開闊西灣 atlas `(632.5,2425)`，每向重置同一腳點及前一基準朝向。完整平滑轉向矩陣另驗 128 軌跡／1,312 船體幀，沒有用移動累積後的未證明位置代替開闊水面。
- bake9 真按鈕兩段海上自動下一關 `actual-sea-next-fjord-final-bake9/report.json` SHA `9ff637a65a9faf6d67148700cb618406d3e48bd76dbddbbdc745aa7329eb3449` 通過；F 海口與北境入口皆回到峽灣 `confidence_lagoon` 岸上，同 canvas／進度與速度 8.4。F 範圍最低 world x 為 56.04167，遠港參考 43.80208，未先繞至西遠港；北境入口到海口前的必要接近段分開判定。root 親看四張 before／after 原 PNG，review SHA `f365515886024cd947156078d79ff34b0a9832ed2c4cf61c8a37fb03ee2db6da`。
- bake9 responsive 道路四案 `actual-responsive-roads-final-bake9/report.json` SHA `efd8190df6ea863c3aaa4af3fcb517a8044cf38f7655f02009906ccdd8a7d289` 通過，同一平原上路幅在 1024×768 DPR2、768×1024 DPR2、390×844 DPR3、844×390 DPR3 真圓盤往返；不是全部 72 路線乘四種視窗。QA 親看 12 張 before／after／returned 原 PNG，獨立 personal review SHA `7cded8564f8d34772ff1349fd1f71204fc92f62a5b8538eec5b5a3edeea9a2da`。
- bake10 手機直／橫港口實際上下船 `actual-phone-port-portrait-final-bake10/report.json` SHA `30a6885a106197f67bdeb102435f96745f89ee7dfeaa0004dc7ef265e4b6ff23`、橫向 `actual-phone-port-landscape-final-bake10/report.json` SHA `aa78bc886299cc7ee94c62f2b30b727a046ff1f5661039edc16d5cad84c01bd9` 均通過、sourceStable／browserClosed。各三個岸上／安全水面／返岸階段的標示原點均為 0 0、角色避讓重疊面積 0、全在視窗內；實際與預期位置誤差各不逾 0.01530／0.01255 CSS px。QA 親看合計六張原 PNG 並保存兩份 personal review，root 另親看兩張安全水面原圖。bake9 原手機失敗保留：CSS 縮放原點造成約 11.9 px 垂直／16.98 px 水平偏移，bake10 只加世界標示 `transform-origin:0 0`，總覽保持 `50% 100%`；沒有改 fixture、斷言、物理或避讓餘量。
- bake10 原生 Linux WebKitGTK 六案 `native-focused-final-bake10/report.json` SHA `e46fc8762dd5dc474ec2320174bf17562763a2eb15f37978a0d41dd0bdce3087` 通過、來源穩定且六個 session 關閉；每案正常掛入 69 PNG，普通鏡頭、正常 CA、`acceptInsecureCerts=false`，沒有私有 build／CSS／camera override。QA 親看王都完整木橋、峽灣碼頭、完整尺寸船、北境慧島前樑、原樹腳點及竹林淨路六張原 PNG，personal review SHA `976555fb2ab9d2c9250faa07bd3cdcf31c1c754e87e52c735ac5c009ed4f1c37`；root 另親看船、北境前樑及原樹腳點。這是限定普通畫面驗證，不等於 GTK 重跑全部路線。
- bake11 只刪 `native-tree-foreground.js` 與 `northsea/native-object-ownership.js` 各一個末尾 LF，完整程式／資料前綴精確相同；`final-whitespace-only-hygiene/equivalence.json` SHA `66f148f2be58f7d75c076cdb9ee073910552bd6ebc8d6ab686a7c92df4980278` 留證。bake9→10 僅世界港口標示 CSS 原點修正，10→11 僅末尾空行，已完成操作按原來源快照保存，不宣稱全部在 bake11 重跑。功能原報告的 `functional-pass-original-visual-review-pending` 不改寫，後續原圖接受另存 review。
- 最新可攜索引為 [validation.json](walkable-world/validation.json)。本地已列明驗證範圍通過；原生準備、CPU、實際輸入及限定原圖接受分列，未擴大為全圖零差異或實機效能。

## 本地完成與發布狀態

1. 最後 bake11／check、原生源鏈、物理、獨立完整腳掌、原點精確與限定樹深度驗收已記錄；保持 APP／來源凍結。`artwork.md` 保留二十份來源、六方案、最新容量／input／manifest 與歷次失敗。
2. 船八向、相同投影尺度與反航、兩段海上自動下一關、四個 responsive 道路、手機直／橫港口與六個 WebKitGTK 普通視窗已通過各自限定範圍；上節明列來源差異、原報告與獨立原圖接受，舊失敗保持原樣。
3. 完成整合文件、reviewable commit／PR，再沿原 main/root managed Pages 流程記錄 exact merge SHA、對應 Pages run、正常 TLS 公開檔案與實際公開瀏覽器證據。目前沒有已發布證據。

本地 Chromium 觸控／高 DPI 與 Linux WebKitGTK 不等於實體 iPhone／iPad Safari、安裝 PWA、App 或裝置 FPS。本輪沒有實測或承諾上述實機效能。首次長距離尋路仍同步計算，沒有新背景排程或瞬間載入承諾。

---

# 全世界暖黃土路、海岸與地景接合重畫（2026-12-04）

基準 main `3bd4fb0a399071274277aac0c179a2569d3e9249`，分支 `feat/world-warm-earth-roads`。作者要求全區道路改暖黃土、取消低路緣石並全面處理翻轉海岸、斷橋、半島接頭與草地溶掉樹屋的接縫。五大陸、半島及北境改用完整區景與整物件所有權銜接；王都土路止於真正樓梯腳及法輪石圈，十善業道街至半島改由單張原生887×1774木橋等比配準600×1200，前後同木紋與清晰度，真正樓梯／輪庭／橋面／碼頭保留各自材質。北峰改四整群與五岸接頭，念峰另有完整碼頭、峰冠修圖；J4 左側裁框物件整組返完整底景，避免雪界與亮雪小島。

69 份原生 imagegen PNG／prompt／provenance保留，67份內容雜湊prepared PNG共 `96,034,225` pixels／`181,830,978` bytes。世界 logical11920×5100不是單張原生9K；平原原稿1670×942一次配準1671×941、非等比海岬與北峰同比裁水均明列。離線原生準備逐RGBA一致，647個輸入凍結為 `c500b4479ea0c8f157e8c2ec06c133017ba8579f9c15b76aef24fbf9d83cf5d0`。正式載入共用普通IMG，王都原九橋配準合入native圖，避免WebKit舊CSS多重遮罩消橋／露石橋。有限接色只在核定裸土、裸雪及連通海面；完整樹屋岩帽不寬幅淡化。八片北峰岸景依真owner邊處理海水含foam，J4另有顯式binary整組退場；五島另退去原海域外來冰塊與灰色水紋，精進島只移除鄰島葉冠殘影；原85行走面、光束、金塔尖及真樹屋物件保持；信島原前景粗多邊形內另有44個純水背景像素調整alpha，不冒稱整個多邊形RGBA不變。僅在核定純水域調整alpha，不改原圖RGB。原稿不改不代表新繪建築RGB等同舊圖。遠港兩處舊柱背景恢復紀錄另退場，背景與前景共讀同一精確ID清單，保留原臨海碰撞buffer。六非北境區265筆候選恢復紀錄另做原生圖巡檢。未新增renderer／RAF／timer，水光沿原CSS及可見性暫停。

原七區地形、碰撞、十二連接、尋路與速度、原貓／船、主線／資格／存檔，以及原2D／自由3D、十四讀本／中英專頁、音樂／PWA與Google來源保持。素材、準備角色、靜態守門、最終版CPU／實際全圖／兩瀏覽器，以及保留不變移動依賴的觸控往返結果見[本輪紀錄](world-earth-roads/README.md)；前期失敗候選與修正各自保留，來源載入與純2D檢查不替代實際美術驗收。Linux WebKitGTK與Chromium高DPI／觸控模擬不等於實體iPad／iPhone Safari、安裝PWA或裝置效能。

沿既有[PR161](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/161) → main/root managed Pages發布；exact merge SHA的成功run、正常TLS正式位元組及公開站WebKit畫面驗證另記PR與 `/workspace/artifacts/sutrazen-world-earth-release/`。完整觸控往返來自Source10，最終Source11只修港口繪圖恢復及前景，移動／地形依賴逐項重綁，並另驗實際新畫面；不冒充同一全來源快照。上線狀態以實際發布證據為準。

---

# 竹林至王都暖黃土路樣段（2026-12-03）

基準 main `54d3a3a42301c16fa4c3264e63c04ab74d595bb1`，分支 `feat/bamboo-earth-road`。作者核可先改截圖的一段；實際位置是竹林東口至王都西口 `bamboo-wisdom`。本輪只統一路材，保留其他道路。新圖原生1536×1024、非4K；以left8520／top2660／scale1配準，從竹林下行彎道轉入東向寬路的起點（atlas x8525）至王都廣場x9935，暖黃夯土接單一城前石鋪面。

遮罩覆蓋原完整道路、較寬舊接縫石帶與花草邊緣；舊接縫仍作植被底景。初始化Gaussian sigma8 alpha與RGB一次合成原生RGBA PNG，普通IMG無場景CSS mask／filter，世界與總覽共用，暫用canvas完成後reset1×1。無新renderer／RAF，原floor／碰撞／高度／路點／速度／前景及讀本進度保持。第一輪移除整張舊接縫露出草tile、較窄v2低側腳踩花、窄mask露出舊石帶，均保留失敗候選並撤回；最終採較寬v1加完整覆蓋，左端對齊彎道起點。

局部cache cohort `bamboo-earth-road-1`只更新index→controller→artwork→新圖層，原terrain與前輪木橋query保持；2D／自由3D、十四本／中英專頁、主線、音樂及PWA來源不改。周遭既有植被融合仍有小幅筆觸／色差，不宣稱全圖無縫。來源、幾何保護與最終實際瀏覽器結果見[本輪紀錄](bamboo-earth-road/README.md)。正常TLS正式檔案及實際WebKit畫面、exact merge-SHA main/root managed Pages記於發布PR與 `/workspace/artifacts/sutrazen-earth-road-release/`；LinuxWebKitGTK／Chrome高DPI模擬不等於實體Safari或安裝PWA。

---

# WebKit 大地圖橋景整張消失（2026-12-03）

基準已發布 main `a894ffbe5199d4e4fb99a7963ddb371273918227`，分支 `fix/visible-bridge-mask`。作者在iPad看到十善業道街末端只有草海岸。前輪Chromium與正式檔案核對未涵蓋此WebKit合成缺陷，不能證明實機橋景可見。

真WebKitGTK2.54.3在CSS2048×945的大世界已重現：bridgePNG decode／ready／元素rect正常，但CSSmask使全橋消失；同位置mask:none立即恢復。原alpha中心255，小probe與1024×472可見，排除「SVG alpha必然全透明」推測；屬大型transform/isolation世界的CSSmask繪製問題。

新版在原生1024×1536初始化沿用有效的原Gaussian SVG alpha，與既有RGB合成一次PNG，普通IMG呈現；SVG僅在初始化準備alpha，移除大型場景的CSSmask／SVGfilter。世界和總覽共用結果，image decode後才掛入；檢查橋心／外角alpha，暫用兩canvas編碼後reset1×1釋放。初輪Path2D/shadow alpha因高DPI邊緣較硬已撤回，最後恢復原Gaussian並另驗畫面。不是逐幀renderer，原素材PNG、幾何／通行／速度、舊位置回復與讀本進度都不改。

只更新index→controller→artwork→bridge的局部cache cohort `visible-bridge-2`，未改的terrain維持舊query和單例。最終Gaussian WebKit雙尺寸6腳點／總覽和Chrome真DPR2／3定向3組通過，來源穩定；先行普通IMG候選另有完整往返／原生圓盤／進度保持證據，版本分開留證。原始失敗、小probe反證及最終驗證見[本輪紀錄](visible-bridge/README.md)。LinuxWebKitGTK／高DPI模擬不等於實體iPadSafari／安裝PWA；GDK2視窗API失敗保留為工具限制。發布沿原main/root managed Pages，exactSHA／run／正常TLS與正式站實際WebKit檢查記於本輪PR和 `/workspace/artifacts/sutrazen-visible-bridge-release/`。

---

# 精進平原至半島整段同款木橋（2026-12-03）

基準 main `1e1c33a244d9aef1442e431a7838050e67ff8f0b`，分支 `fix/unified-effort-bridge`。作者指出上段新增寬木橋與半島原細欄橋硬接、露出半截屋樹。本輪用一張 imagegen 原生 1024×1536 完整長橋畫，整段同木板／木紋／尺度，中途無市場平台或欄燈，南岸才接石徑。原 PNG 與前輪素材留存，continuous 不再掛上兩座舊橋；世界與總覽一致。

新圖以 left5563.125／top3350／scale0.75 配準，安全橋身100 logical，北口260於140長度內漸縮。南岸alpha沿中間石徑收小、在T橫磚前交回原花園；初始化僅將向量有機遮罩準備一次PNG alpha，原畫RGB不經canvas，沒有新增renderer／RAF。被覆蓋的舊P屋簷／欄杆／燈及E橋頭尾段欄杆前景只在連續圖退場。

P地形以optional `unifiedEffortBridge:true` 僅連續圖啟用：兩舊側平台、兩導航支線、六柱刪除，橋中心依原畫量測對齊，岸末接原石徑花圃淨空；原單區比較保持原地形。只有新版失去支承、舊版確實合法的本橋平台／木橋肩／北口收窄肩存檔會回附近橋中心並保朝向，一般合法／其他地區不遷移。原讀點／資格／高度、加速／腳步／尋路及進度來源保持。

初輪南岸新矩形與舊孤立前景柱皆留證補正；原半島大磚帶與裁片花圃拼接仍是既存的後續精修範圍，新海面保留輕微柔和色差，不宣稱全圖完全無縫。最終凍結7組功能CPU／6組實際browser通過、來源穩定且零JS／HTTP錯誤。聚焦來源、幾何／舊位置及真觸控／手機／全景結果見[本輪紀錄](unified-effort-bridge/README.md)。實體Safari／安裝PWA未測。局部cache cohort `unified-effort-bridge-1`，原單例、2D／3D、十四本／專頁中英、配樂／PWA保持；沿原PR/main-root managed Pages，精確SHA／run／正常TLS核對記於本輪PR與 `/workspace/artifacts/sutrazen-unified-bridge-release/release-proof.json`。

---

# 古鏡縮半與精進平原南橋頭（2026-12-03）

基準 main `97f6eb3323fbc31744332404a036d0f0dd7bb7a6`，分支 `fix/mirror-clear-road`。四面古鏡的完整鏡組寬高精確乘 0.5，東南鏡另向下退 45 原生像素讓開斜路；原沙海圖不改，以新原生清地圖的局部有機遮罩移除舊大鏡，再從原 PNG 取出半尺寸玻璃／框／石座／短柱。底畫、碰撞、前景共用 `sandsea/mirror-layout.js`；連續圖、總覽及單區比較一致，原石路／閱讀前庭、其他物件與原書籍資格保持。

接縫只先修作者截圖中的十善業道街南端：一張原生 1024×1536 的局部橋頭畫，把寬街以弧形石緣／漸窄木鋪面接回舊橋。該連線起始鋪面寬 260 logical，180 logical 內收回原 100.8；中心線、坡高與其他連線保持，不讓水草岸變成地板。其餘接縫仍待逐處調整。

局部 cache cohort `half-mirrors-1`，沙海依賴鏈同步；原 story／collection／audio／map-mode／角色單例 URL、十四本／專頁中英、原 2D／3D 及 PWA 來源保持。原版阻路已重現，最終凍結 7 組功能 CPU／6 組實際 browser 通過、來源穩定／零 JS／HTTP 錯誤；聚焦幾何與實際圓盤／閱讀／總覽／單區比較／手機視窗結果見[本輪紀錄](half-mirrors-and-landing/README.md)。實體 Safari／已安裝 PWA 未測。沿原 main/root managed Pages 流程，精確 merge SHA、建置及正常 TLS 正式位元組驗證記於本輪 PR 與 `/workspace/artifacts/sutrazen-half-mirrors-release/release-proof.json`。

---

# 連續繪本大地圖、無欄木橋與自動上下船（2026-12-03）

基準main `d433ae2f843ed2bb6f03e4d6610f5eaad28e4df5`，分支 `feat/continuous-painted-world`。接續作者已授權的2.5D遊戲，依本輪要求拓寬六處瀑布通路、把七區接成不重載文件的連續大圖、取消船尾白線，並使兩港都能自動上下船。

新增 `/game25D/continuous/?v=continuous-world-1`，共用原小貓／船、圓盤與單一場景tick。五大陸模組與半島／北境分段只平移，logical11920×5100不是單張9K原生圖片。12組真道路／海路連接；原地標、原十四本資格／主線對話和閱讀存檔保留，草地底畫不提供任意走出道路的支承。半島新增大道中央寬9.2、接口沿原合法窄口漸寬；尋路用真移動秒數，可選半島加速再從37港乘船。

原2.5D入口一次轉到連續圖，之後走過各區不導航／不重建小貓。`standalone=1`保留舊單區比較。新continuous位置key與version1只記大圖腳點；舊區合法位置可轉入，原北境舊版陸點遷移仍只做一次。城池／書架一般返回優先保留大圖實際腳點，明確舊區書籤以jump=1區別；入口yaw沿原道路。原2D／自由3D、十四本、專頁／中英對照、音樂／PWA來源維持。

王都五座北岸橋及四處平台採原生生成木橋各別配準圖層，原母圖保持，橋面native深17→46，刪15片舊欄杆／柱前景，北湖光點避開新橋。峽灣opt-in sailingterrain沿原乾地及兩碼頭補真水道；自動換船／登岸與北境同一3D模型，取消wake幾何。

CPU11項與原來源／物件檢查通過，十四主線共9773次真步進。Browser47凍結功能、17定向補正及7個最後F轉角案例分別來源穩定／零JS與HTTP錯；分開留證，不宣稱71個不重複案例或前輪美術已全通。實際遮貓竹竿及南向海堤／轉角海水蓋路已依新圖定位補正，獨立美術審核無未解重大發現；保留小幅筆觸／重用／端點融合差異。

組圖、來源、範圍、初輪實際美術發現與最終驗證見[本輪紀錄](continuous-world/README.md)。本地Chromium手機／iPad與觸控模擬不等於實體Safari／安裝PWA效能。沿原main/root managed Pages流程；exact merge SHA、Pages run與正常TLS正式檔案核對記於發布PR及 `/workspace/artifacts/sutrazen-continuous-release/release-proof.json`。

---

# 北境五島水平展開與真3D船轉向（2026-12-03）

基準main `2d812e7709ac055705be1a7a81ec2a77d0622166`，分支 `fix/northsea-horizontal-islands-and-boat`。接續作者已授權上線的北境，依本輪反饋修正五島上下交錯／海圖過窄及船圖水平翻轉的問題。

北海組圖改6000×1200、logical7500×1500；五座不同島形保留原圖內尺度，島岸bbox中心同Y600、X1100／2100／3100／4100／5100，與原canonical信念勤定慧五列共用仿射軸線，信對四不壞淨港。原島PNG保持，DOM分層只平移；新海水、低雪岸及透明北峰清稿由imagegen製作，native檔／prompt／來源保留，不宣稱單張6K或清稿像素不變。碼頭／讀點／碰撞／前景／水光全共用layout位移，原海陸讀本資格不變。

船改有厚度的木船與原點眼貓乘客，共用原canvas／renderer；船首world+Z依實際XZ走向用小貓原最短角平滑轉向，不再flip圖片。停止保留yaw，無新RAF，海上跳過地面投影影子；6碼頭切回原貓與腳步，海16.8／陸5.6。非碼頭船體避岸2.15；定島完整濕碼頭通道保留接岸資格。

原position key和version1保留，僅North加layoutVersion標誌。舊乾地依原surface平移且驗合法，舊海回新安全入口；已有tag不二次平移，yaw與原閱讀進度保留。shared traveller attachment、場景assetNativeSize／prepareArtwork與位置遷移都為可選接口，其他區保留原預設。全區圖去掉信島的重複總覽牌（選單仍可選），返港標籤往右展以免裁字。

可重現CPU 9項含5島同排／正海距、34路326雙向邊、64逐步路徑、7舊乾點與舊海遷移、原資格和真3倍速度；原半島20項、船5項及共享兼容8項通過。功能browser47斷言涵蓋8向／圓盤、碼頭、兩書auto與原對話、位置、城池／書架及37港往返。 最後美術／總覽14項、殘片清理2項及慧島1項冷啟定向重測通過，來源hash穩定、零JS／HTTP錯，所有確定發現已解。源範圍與最終定向視覺／總覽檢查、初輪mask與方向oracle發現修正另記 [本輪紀錄](northsea-row-2/README.md)；不把初輪來源一致檢查失敗改寫為整輪同快照通過。

原game／game3D／play、十四本／專頁與中英對照、音樂／PWA及原角色模型來源保持。局部cohort `northern-sea-row-2`；原store/story/audio/map-mode/kitten/gait等import身份維持。沿既有main/root managed Pages發布，exact merge SHA、Pages run與正常TLS正式檔案驗證另存發布PR及 `/workspace/artifacts/sutrazen-northsea-row2-release/release-proof.json`；本地Chromium手機／iPad與觸控模擬不等於實機Safari或PWA。

---

# 北境之海與其餘十三專頁中英對照（2026-12-03）

基準main `40a17d053768e9676854d655a6ba35da860d97e3`；分支 `feat/northern-sea-and-bilingual-guides`。作者明確要求「可在遊戲裡面新增北境之海區域」及「在其他13個專頁也都上線現在討論的中英對照」，已授權沿原main/root Pages發布。

新增 `/game25D/northsea/?v=northern-sea-1`，含五座異形五根五力島、連續七覺支雪陸與念峰營火。三十七道品海陸港選「淨信峽灣／北境之海」，北境左下返港。海面用既有寫實棚船速度16.8，六碼頭切原小貓陸速5.6與腳步；真海礁、岸壁及物件不能穿越。五島共讀原《五根五力》、念峰讀原《七覺支》，原14本資格／對話／存檔保留，不逐峰重複通關。跨區最快路線採海陸真秒數，未改原島／橋的佛法對應。背景原生1672×941、prompt與provenance保留；原概念draft PR152未合併。

其餘13主題專頁原經卡加入英文在上／中文在下、每經隱藏中文與本地靜態全文；91原卡、74入口、66份經文資料、70頁內讀器、2003義段實例。無核實直接平行者保留原經，不強配相關經。英文SuttaCentral Sujato CC0、中文莊春江BY-NC-SA4，原文、segment ID、固定版hash、題記與兩譯省略各自保留。UD1.10中譯明載工作站公開備份，未冒稱SC中文。MN10較長版32段四諦詳解採逐段標源DN22英譯補讀，完整MN10原英／中保留；已向作者說明的可選偏好未收到回覆，採建議編輯方案，不冒稱作者另外確認版本。

跨組審核與本地QA修正三卡相似經分類、五英文題記分類、兩品攝頌順序及MN10十八題記漏顯示；不改譯文。整合審核另修峽灣預設entry因新增portal首位而改遠岸的回歸，明指定原sandsea近岸。北境64組物理尋路、29路226雙向邊、29個不同瀏覽器案例；跨區6成本及105資格case通過。對讀56個有效browser case（初輪54/56，修正後受影響三頁12/12）、2003義段與74題記實例、原HTML剝除新增塊後byte保留、4個原builder／試版／SEO檢查通過。原game／game3D／play、十四本book與reader、四聖諦試版、音樂與PWA檔案與基準相同。

來源、範圍、已解發現及可重現檢查見[本輪紀錄](northern-sea-and-bilingual/README.md)。本地Chromium手機／iPad尺寸與觸控模擬不等於實體Safari或安裝PWA；正式站的正常TLS逐byte核對與exact merge SHA managed Pages run將另存發布PR及 `/workspace/artifacts/sutrazen-northsea-bilingual-release/release-proof.json`，未以本地結果冒稱正式站Safari互動測通。

---

# 四聖諦專頁中英對照試版與發布授權（2026-12-03）

分支 `feat/four-truths-bilingual` 自正式main `0c9c36c329aa30574ba7951b1b6260c2fa3cb22b` 分出。四聖諦專頁原經卡新增本地完整中英對照：EA25.1→SN56.21、MA30→MN28、SA379與原SN卡共用SN56.11；T251維持漢譯，不虛構南傳平行。英文是SuttaCentral Bhikkhu Sujato，中文為莊春江；原五張卡、漢譯／註解／巴利節錄與深層連結保留。逐段英文在上中文在下，每經可隱藏／恢復中文；靜態全文不需跨站抓文，無JS也可用原生details展開。

共70語義單元，241英正文seg（含10空）與73中正文段全數依原序恰好一次；MN28題記另留，兩譯原有省略不補寫。資料與builder、來源pins及分語授權、配對決策、獨立原文核對和實際browser截圖見[試版紀錄](four-truths-bilingual/README.md)。英文CC0，中譯與對照重排BY-NC-SA4，保留署名來源及授權證據層次；原莊站403，未聲稱直接讀原站。此輪不延伸其他十三主題、遊戲或原讀本。

Chromium桌面／iPad橫向／iPhone直橫向4尺寸、4入口、70組HTML全文、中文切換／鍵盤／直接定位／無溢出與例外、無JS／載入後離線共6case通過。生成同步、語法、SEO15頁與原頁保留檢查通過。實體Safari／PWA未測。作者於本輪明確授權「四聖諦的中英文對照可上線發佈供確認」；沿PR153合併到main/root的既有Pages流程，exact merge SHA、Pages run與正常TLS正式站／切換驗證另記PR153發布紀錄及 `/workspace/artifacts/sutrazen-four-truths-bilingual-release/`。單HTML試閱於localhost載入並離線切換通過，file scheme受管理瀏覽器政策限制，未冒稱測通。

前一任務的北境全景已於獨立美術draft PR152修正：commit `422f0c3549e7b814d847b8b2474db61b4a76d41e`，全景v3信列落前景六念燈塔，37海陸港獨立標示；其餘四列上下對位、五島異形保留。該美術分支未合併，圖片raw網址200並逐byte核對。此專頁分支不夾帶美術檔。最新北境構圖另依作者要求改為信島明確對四不壞淨港，並與三十七道品大港分開軸線；在獨立美術分支處理，不隨本次專頁發布。

---

# 八正道半島、最快路線與道路安全（2026-12-02）

本輪基於 main `1ea8497e27de79213fb96b0b3c4698c3f0a88194`，分支 `feat/peninsula-travel-and-atmosphere`。新增 `/game25D/peninsula/?v=peninsula-journey-1`：三座跨真潮道石橋、中央四支廣場，東接王都驛站、中央木橋街接精進平原、西接峽灣對岸三十七道品海陸港。半島手動／自動速度16.8，為大陸5.6的三倍，沿用原依距離驅動的腳步；不加入馬車。四個原橋／廣場ID仍同《八正道與十善業道》，主線入口仍是王都 `path_station`。

自動下一關以實際完整腳底路徑距離／各區速度與渡船10秒做成本搜尋，而非區域跳數。依當下腳點選首個出口；王都可經加速半島和渡船到近岸原關卡，平原靠沙海時仍可能走大陸更快。計算只在玩家按鈕時開始，保留找路提示、接手取消、必經劇情與進度簽章檢查；跨區與靠岸接續移動，不自行閱讀或授予完成。可用 `node scripts/check-game25d-peninsula.mjs` 重現20項真地形／最快路線CPU檢查。

峽灣新背景 `fjord-region-connected.png` 為原生1671×941；左側大港補寬石道至突出碼頭，兩岸水面仍無步行支承。新透明 `ferry-landscape.png` 為木造棚頂客渡船與正常小比例乘客，原生1536×1024，125native寬、自然比例、水線錨974/1024；攝影機包含全圖框／搖動幅度。近岸貨物與石柱加安全間距，登船與導航改走開闊鋪面；目的地依實際岸別決定是否搭船。中途重載仍回出發岸的合法腳點。

王都與平原有斜落粉紅花瓣，竹林落葉、沙海飛沙；採視窗內CSS transform／opacity，保留原水光並新增半島60個水光，沒有新增場景renderer或動畫RAF。設定／全區對話暫停，減少動態與背景分頁依原規則停用。沙海只保留鋪石主路和有限古鏡閱讀前庭，裸沙、綠洲草地與花圃不可走；鏡面後方保留不可走緩衝，原閱讀點與左右出口保持。半島兩個頂端出口與真道路內縮，避免頭耳走出畫面；「看全區」必要時會避讓角色。

王都新 `wisdom-capital-station-clear.png` 保持1964×801構圖，修除卡進月台的推車，保留橘棚與固定攤位。心靈城池標示移到噴水池後階梯，在畫面內保持顯示並避開UI／角色；噴泉廣場與主階合法腳點即可進城。零本完成時顯示「完成關卡後，城池會逐漸增加擺飾。」城池、書架及閱讀沿用當下模式／區域／腳點返回。新圖原生檔、prompt、provenance與舊圖都保留，沒有放大或宣稱4K。

局部cache cohort `peninsula-journey-1`；共享collection/story/pending/audio/map-mode與角色單例URL保持，原十四本圖文、2D／3D、主線對話／結局及PWA來源維持。十八個原主線／角色／城池渲染來源逐位元組同基準。驗證、來源雜湊、初輪真缺陷與測試工具修正範圍見 [本輪驗證](peninsula-integration-validation.json)。Exact merge-SHA的 managed main/root Pages與正常TLS正式站結果記錄於本輪發布PR及 `/workspace/artifacts/sutrazen-peninsula-integration/release-proof.json`；桌面Chromium／Linux WebKitGTK、手機尺寸與safe-area模擬不等同實體iPhone／iPad Safari或安裝PWA測試。

---

# 八正道半島草圖與出口邊緣標示（2026-12-02）

本輪基於main `173c69b`，程式分支 `fix/region-edge-wayfinding`。作者要求先畫八正道半島，並修正各區走到最外緣時出口標示／換區按鍵消失、退後才出現的共通問題。

半島獨立草圖在 `/workspace/artifacts/sutrazen-eightfold-peninsula-concept/eightfold-peninsula-v1.png`，imagegen原生1672×941，SHA `80d8ac7b9385f284de16e7671e13e75e812628d6348f2ca96ce34b98d86a1827`；原生成檔、實際prompt、四張來源及provenance保留，沒有裁切放大或取代現行遊戲背景。由右至左為王都驛站、正見・正志橋、正定橋、四支廣場、正念橋、三十七道品海陸港。三座石橋各跨真水口，中央四低花園廣場北接十善木橋街，東西端有緩坡、寬路及停靠前庭。僅保留東驛站、中央木橋街、西大港三大連接；沒有另加竹林／沙海南北跨海橋、北方群島或下方出口。這是供作者看過的美術草圖，尚未接入遊戲、建碰撞或實測馬車；右側橋下部分潮道被前景岩岸遮住，正式製作時需分層處理。

原出口採內縮單點與2world換區半徑、5.5world名牌半徑，走過內縮點後反而失效；名牌超出視窗或碰UI又直接hidden。新 `region-wayfinding.js` 僅替已開放的相鄰地區出口辨識「越過出口、仍有完整足圈支承於同一條實際路面」的末段，供nearest／CTA與標示共用。王都的重疊路面以出口實際path／surface作fallback；不擴張地面、讀本資格、渡船／城池服務或預留道路。

附近出口名牌以實際CSS尺寸，在env安全區內向內調整並避開任務、導覽、圓盤、設定及閱讀／換區按鍵，優先讓出小貓位置；離開路口仍不常駐。選取或更新名牌文字／位置後立即同步重放，避免點擊時短暫跳回圖外。沿既有場景更新，不新增RAF、計時器或renderer。地形／碰撞、鏡頭cover、原角色、水光、原2D／3D、十四本圖文、故事必經流程、音樂與PWA維持原來源。

局部cache cohort `edge-wayfinding-1`，只更新受影響入口／模組與路由URL；未改的地形、CSS及共享store/story/audio/map-mode/角色單例URL保持。實際來源與驗證範圍見 [出口驗證](region-exit-validation.json)。Exact merge-SHA managed main/root Pages與正常TLS正式站結果另記發布PR；桌面Chromium／Linux WebKitGTK和手機尺寸模擬不等同實體iPhone／iPad Safari或安裝PWA測試。

---

# 淨信峽灣與雙向渡船（2026-12-02）

本輪以 main `6df1949` 為基礎，在 `feat/faith-fjord-walkable-region` 製作 `/game25D/fjord/?v=faith-fjord-1`。背景 `fjord-region.png` 沿用作者核可的原始1672×941 PNG，逐位元組複製，沒有重繪、放大或宣稱4K；邏輯座標2090×1176.25、sourceScale1.25，原稿與provenance保留。場景、兩岸地理、高程、碰撞、前景、書籍對應及本地交通分檔，可獨立精修本區。

近岸「四不壞淨港」與「六念燈塔」保留原 `confidence_lagoon`／`recollection_lighthouse`，同原第6本 `four-purities-six-recollections`，主入口仍為四不壞淨港；完成前5本時前往本區，完成本書後的第7本仍前往正念沙海。讀本鎖只控制原閱讀資格，不封住公共岸路。原引擎保留奶奶兔與小貓的兩段入讀對話，逐段按「接著看」，最後按「和兔子一起讀」才開原繪本；讀畢仍先完成原過場，再出現獨立模組通知。

沙海西口啟用淨信峽灣，王都↔竹林↔平原↔沙海↔峽灣依相鄰出口步行或自動接續。兩岸乾地有各自連續高程，腳掌、接觸陰影與遮擋共用地面；水面維持高度0，不提供步行支承。燈塔、木亭、柱、碼頭欄杆與對岸建築依小貓腳點排序，保留可通行的路面與欄間空隙。

近岸渡口 `faith-ferry` 與對岸三十七道品海陸港 `harbor` 提供雙向渡船；海陸港沿用原book-null地標的交通用途，不增加書籍或佛法對應。走近渡口明確按搭船，或在「看全區」選渡口沿路前往，即沿核定航線移動。對岸使用自動下一關時，先步行到海陸港返航，再接回近岸原讀點或沙海出口；抵達讀點仍由玩家按入口，不自動開書、標記對話或授予完成。

渡船使用既有小貓船像與場景tick，不新增renderer、RAF或計時器。航行時暫停步行，設定／對話與背景分頁會暫停船程；恢復後保留原續行目標，必經對話或進度改變仍優先處理。航行中保存的是出發時合法岸上位置，重新整理回到乾地，不把水面位置寫入步行存檔。本區水面亮紋沿用既有CSS動畫、減少動態與暫停規則。

局部cache cohort `faith-fjord-1`；原共享store/story/pending/audio/map-mode及角色單例query保持。collection/story/pending／備份schema、十四本圖文、原2D／3D、必經結局、配樂及PWA資源維持原流程。南方八正道半島與馬車仍屬後續設計，本輪沒有加入。

來源、CPU與瀏覽器證據依實際完成範圍記錄於 [峽灣驗證](faith-fjord-validation.json)；區域檔案與操作說明見 [峽灣README](../game25D/fjord/README.md)。Exact merge-SHA 的managed main/root Pages建置與正常TLS正式站結果另記發布PR。桌面原生Chromium／WebKitGTK及手機尺寸模擬不等同實體iPhone／iPad Safari、安裝PWA或裝置FPS；本紀錄不宣稱尚未完成的實機或發布驗證。

---

# 正念沙海可行走區（2026-12-02）

接續PR147／main `a028ca6`，作者核可中央綠洲v2並要求直接製作關卡。新 `/game25D/sandsea/` 使用原生1672×941、邏輯2090×1176.25／sourceScale1.25 的 production 圖；四面古鏡保留霧銀青銅反光與非具象框飾，移除原花樹／食物／兩隻貓倒影及烘焙NPC。右側赭岩與乾草銜接精進平原，中央完整綠洲，左側漸轉淺灰岩岸與海灣；原v1/v2概念圖與生成來源保留，不宣稱4K。

正規地景仍為 `mindfulness_pavilion`／`inversion_grove`，同原 `mindfulness`、同一資格，主線維持14本。公共大道與綠洲／鏡群乾地可探索，讀本鎖不縮窄道路；泉水、鏡座、柱腳、岩石與椰幹仍實際阻擋。完整路寬、共享連續地面、碰撞與前景分檔；四面曲鏡、細柱、椰幹／葉冠與亭簷依腳點深度遮擋，腳掌與影子共用地面高度。

四念處主入口位於綠洲西南樹蔭與鏡群之間，原透明圖集的惛沉／掉悔以獨立裝飾出現；僅本關為當前主線且 `mindfulness.enter.01` 未看完時顯示，不另寫劇情狀態。原控制器可選裝飾沿既有placeActor深度排序，沒有新增renderer、RAF或計時器。玩家明確按原入口後仍由原引擎播放5段前場，逐段按「接著看」，最後才翻開原繪本；不重建主線、不自動讀書或授予完成。

精進平原西口啟用沙海連接，原西口座標／地面不改，只將原預留id desert改為sandsea並開啟。王都↔竹林↔平原↔沙海可逐區步行／自動前往；第7本prefix6到沙海，第8本prefix7仍到平原。沙海西口淨信峽灣僅預留、無假URL，沒有上下出口。城池／書架返回與讀本返回沿原到訪區域／currentBook規則與optional yaw位置，不改collection/story/pending／備份schema。

沙海新增38個水光（中央泉眼及左上遠海），沿原CSS opacity／transform與分頁、對話、設定、減少動態暫停；原三區71／55／60與水光CSS保持。完整2.5D世界新增沙海入口。局部cache cohort `sand-sea-1`，未改共享單例URL、原2D／3D、十四本圖文、原主線／必經結局、音樂、PWA及角色模型。

本輪來源與實際CPU／瀏覽器證據見 [沙海驗證](sand-sea-validation.json)。exact merge-SHA managed main/root Pages、正常TLS正式站結果另記發布PR；桌面Chromium／WebKitGTK與手機尺寸模擬不等同實體Safari、安裝PWA或裝置FPS。

---

# 區域直路、鏡頭邊界與跨區朝向（2026-12-02）

本輪接續PR146／main `d40cc82`。精進平原東西兩端、禪定竹林東端改成寬直路出畫框；新背景分別為 `effort-plains-straight.png`（原生1671×941，邏輯2088.75×1176.25）及 `bamboo-region-straight.png`（1672×941，邏輯2090×1176.25）。均維持sourceScale1.25，不宣稱4K；原圖、草圖與provenance保留。新畫是imagegen局部重繪，並非逐像素不變，已依新圖對齊道路、入口、原有前景與水面位置。

平原只改東西主路與兩個入口座標、圖幅寬度及水光正規化寬度；中段田路／木橋街、高度與61片前景資料保留。竹林只改主路東段及王都入口，西口、四景、支線與14片前景保留。竹林固定原高度網格外框，避免修改東路時重採樣整張圖；洞窟、船塢、兩橋等非東接縫樣本的高度／法線逐點相同，東接縫因新寬路有小幅真地面變化，另驗足圈、坡面與雙向通行，沒有宣稱全部地形數值不變。三區水光沿用71／55／60個，不新增動畫迴圈。

作者截圖的左側及下側模糊缺角已重現：舊鏡頭容許96px水平、30px垂直越界。新 `region-camera.js` 以cover比例與嚴格圖框限制平移，在合法圖框內避開圓盤、齒輪和近距離入口；完整插畫仍可用「看全區」欣賞。`region-controls-layout.js` 在必要時挪動任務、左選單與自動前往按鍵，保留操作可見／可點，不用透明畫布的空白邊誤判角色大小。暫時零尺寸不重算鏡頭；既有tick每200ms檢查晚到的樣式／字體並同步標籤避讓，無新增loop。

移除三個區域及完整2.5D大地圖的已讀本數顯示；城池／書架、原2D／3D維持原介面。`arrival-facing.js` 由合法出口到安全抵達點的world X/Z方向設定小貓朝向，向左換區會朝左上。原version1步行位置可選存yaw，舊無yaw記錄仍能讀取；重載、同區城池／書架返回可保留朝向。collection/story/pending／備份schema、14本內容／原對話／必經結局、音樂、PWA及角色模型未改。

局部cache cohort `region-continuity-1`；共享store/story/pending/audio/map-mode/角色單例query保留。水光CSS本身byte相同，故保留原stylesheet URL `effort-plains-1`。來源、CPU與實際瀏覽器操作的證據及限制見 [本輪驗證](region-continuity-validation.json)；exact merge-SHA managed main/root Pages與正常TLS正式站另記發布PR。桌面WebKitGTK／Chromium手機尺寸模擬不等同實體Safari、安裝PWA或裝置FPS。

正念沙海按作者要求只出草圖：四念處綠洲含棗椰、草地、泉眼；離開樹蔭的寬路旁安排惛沉／掉悔劇情，再到四顛倒古鏡群。這一輪不接入遊戲，平原西口仍是預留道路。

---

# 精進平原可行走區與三區水光（2026-12-02）

本輪接續PR145／main `4a47b30`，作者核可精進平原寬出口v2接入遊戲。新 `/game25D/effort/` 直接沿用核可1672×941 PNG，SHA `237bb570ad955300ae51ca011333cb9971882222ffb6bc7a0cc96e093a5f2be7`，不改像素、不宣稱4K；邏輯2090×1176.25／sourceScale1.25。35塊完整路面和共享連續緩坡支承東西大道、四田周邊路、寬木橋街及南路；農田、店屋、溪流、燈柱石座仍實際阻擋。61片精準屋簷／棚布／柱／橋墩／通透欄杆共用同一高程，保留街中央、讀點、拱下流水與欄間空隙。場景、美術、地理、碰撞、遮擋、原書籍對應分檔，可單獨修改本區。

竹林西口啟用相接的精進平原，保留原竹林路面／高度／14遮擋。王都↔竹林↔平原可實際走過出口，自動下一關會依相鄰出口逐區續走；仍由玩家在抵達後按原入口，不自動閱讀／完成。平原西側正念沙海、南側八正道半島正定區僅有可走到的預留道路，不提供假連結。完整世界新增平原入口；地形圖仍是湖的十善業道湖不改名為街。

「四正勤花田」沿原 `effort_garden`／`right-effort` 第8本；原 `right-effort.enter.01` 是silent無聲入讀，按入口後仍由原故事引擎開原繪本，不另造對話。「十善業道街」沿 `wholesome_lake`／`eightfold-path` 原資格，八正道首次主線仍到王都驛站。同目前書籍的城池／書架／讀本返回可接回本區與步行位置，新章節依原下一本所在區域；collection/story/pending／備份schema與必經結局流程不變。

依作者水光太不明顯的反饋，三區分別配置王都71、竹林55、平原60個柔和亮紋，較大的短橫反光為主，少量星點與瀑布直紋，3.4–6.1秒錯開循環。涵蓋王都西岸／主湖／北湖／東湖／各瀑布／噴泉／外海、竹林各段溪池／瀑流及平原左右溪流與池面；最大動畫矩形含1原生像素安全邊避開岸、葉、岩、橋、船與路。仍只有CSS opacity／transform，無新增RAF、計時器、畫布或shader。背景分頁、原對話／設定／總覽及減少動態偏好維持暫停或隱藏；inspect不額外讀取媒體查詢。

本輪局部cache cohort `effort-plains-1`；共享store/story/pending/audio/map-mode/角色單例query保持，不改2D／3D、十四本圖文、原配樂或PWA資源。實際完成的來源、CPU與瀏覽器操作、正常TLS範圍及限制見 [本輪驗證](effort-plains-validation.json)。exact merge-SHA managed main:/ Pages與正式站結果另記發布PR；桌面WebKit／手機尺寸模擬不冒稱實體Safari、安裝PWA或裝置FPS。

---

# 竹林石橋遮擋、精簡操作與水面閃光（2026-12-02）

本輪接續PR144／main `ba7bd21`。作者截圖中的下方石橋原先漏了前景遮擋；現有上方木橋排序沒有壞。只在竹林occlusion新增石橋5片與接橋木棧道2根近側木柱，共14片，原7片保留；橋面、拱下流水及柱間保持透明。不改兩區母圖、地面、高度、碰撞、導航、角色或讀本規則。

王都／竹林實際刪除「走近此處」整塊資訊面板。探索、未解鎖與自動行走時不佔下方畫面；抵達真正可進入的地點後，只顯示一顆獨立明確動作按鈕，仍由玩家按下才進原對話／閱讀／城池／跨區，沒有自動讀書或授予完成。設定只顯示齒輪，桌面48px／手機44px，保留aria-label與title；右側留白縮小、短橫向task避開左選單。更動限兩個繪本式區域；原2D／3D與sharedshell不改。

新增 `game25D/water-shimmer.js/css`，王都20個、竹林16個固定水域光點，以錯開5.6–9.6秒CSS opacity／transform循環間歇閃耀。整顆最大光點含安全邊都在手繪水域內，排除橋／路／船／岩／荷葉與岸邊；沒有新RAF、計時器、畫布或shader。背景分頁、減少動態及開對話會暫停／隱藏；沿既有場景循環恢復，失敗時清理。模組未知區域安全不啟用，含繼承名稱防護。

局部入口／路由／CSS cache cohort為 `bamboo-water-ui-1`；共享store、story、audio、map-mode、actor與地形query維持，不重建單例。原主線、重載checkpoint、已讀資格、必經對話／結局、跨區抵達與全破關停止規則保持。檢查的來源與範圍見 [本輪驗證](bamboo-water-ui-validation.json)，exact merge SHA／managed main-root Pages／正常TLS正式站結果另記發布PR。桌面WebKit／Chromium尺寸模擬不等同實體Safari／安裝PWA或裝置FPS。

精進平原依作者回饋重畫東西出口：兩端改成連續寬主路，西側加同寬低石橋接乾草坡／赭岩，保留上方四田、下方兩排木橋商街及南路。仍僅草圖供看過，未實作／接入遊戲。新圖 `/workspace/artifacts/sutrazen-effort-plains-concept/effort-plains-wide-exits-v2.png`，原生1672×941、SHA `237bb570ad955300ae51ca011333cb9971882222ffb6bc7a0cc96e093a5f2be7`；原圖、實際prompt與provenance均保留。

---

# 智慧王都寬路、前景遮擋與直接序章（2026-12-02）

本輪接續PR143／main `bf0e46f`，依作者累積回饋更新2.5D智慧王都。imagegen寬路版原生1964×801，邏輯2455×1001.25；驛站向東退、環湖大道與階梯加寬，輪庭西梯接西岸、左下寬口接竹林，殘拱門不再作通道。舊母圖及來源保留；新圖不是4K。117個完整路面多邊形與連續坡面決定支承，18條道路中線只供尋路；噴泉／宮殿階梯、湖岸／前廣場共用接縫高度，避免合法寬地仍卡住。腳掌／陰影共用真高度，水岸／底座／石碑仍實際阻擋。

王都45個精準前景輪廓涵蓋法輪與3柱、11座可見碑與4殘柱、北岸5橋通透欄杆，以及驛站柱／屋簷；法輪8孔、庭中央、橋下與欄間保持透明。竹林母圖、地面和7個遮擋不改。尚未解鎖十二因緣時可走公共輪庭／西梯，但讀本資格依原規則。城鎮新增「小貓的心靈城池」服務入口，連原城池並保留返回區域／位置；它不是新書或自動下一關。

兩區右上只保留「看全區」，移除找小貓、＋／−與額外大地圖連結；出口／城池服務／預留路標走近約5.5world才顯示。指標及面板採半透明黑底、米白字，保留青色動作按鍵。原完整2.5D世界仍供尚未區域化關卡接續，下一關按鍵顯示「前往下一站」。原2D／3D操作及十四本內容維持。

`/game/`進入即播放原群貓歷史序章，不再等待開始按鍵／音樂許可；減少動態偏好保留可讀靜態模式。原文字、時序、跳過／回選單、電車與必經對話流程不變。音樂沿原singleton自動嘗試，瀏覽器阻擋時字幕仍繼續、第一次自然pointer／key解鎖，關閉音樂偏好保持；選單到電車仍為同一65BPM音軌。局部cache closure `wide-paths-1`，並同步game entry builder來源；原audio/store/story/map-mode等單例query維持。

驗證的來源hash、CPU掃描原始候選與精確路緣分類、桌面WebKit／Chromium及限制分列於 [本輪驗證](wisdom-wide-paths-validation.json)。exact merge SHA、managed main/root Pages及正常TLS正式站證據另記本輪發布PR，不以桌面測試冒稱實體iPad/iPhone Safari、安裝PWA或裝置FPS。

下一區依作者最新指示改為「精進平原」：上方四塊農田／花田、下方寬木橋商街，東接竹林、西側以乾草坡與赭色岩丘過渡沙海，南路預留接正定區。僅產生草圖供作者看過，尚未實作／接入／發布區域。原圖 `/workspace/generated_images/exec-f340770c-e3ff-4193-98fe-21ddbc211c3d.png`；副本與原生1672×941／SHA記於 `/workspace/artifacts/sutrazen-effort-plains-concept/`。竹林左口只改預留名稱，沒有假連結。

---

# 禪定竹林巡遊停止按鍵補正（2026-12-01）

PR142／main `da48e7d`後補正一個全破關狀態：總覽出口仍可自動行走，但停止按鍵原本因無下一本也停用。現在僅在「沒有下一本，且沒有找路／行走」時停用；找路與行走中仍可一鍵停止。沒有更動地形、閱讀或進度。共享控制器與兩區入口script快取為 `bamboo-stop-2`。原27事件加兩項全破關真DOM-click檢查29項、桌面WebKit原生點擊停止均通過；完整前輪套件的原hash保留，窄補正與最終正式站證據分列於 `bamboo-region-validation.json`／發布PR，不假稱所有套件重跑。

---

# 禪定竹林可行走區與王都連接（2026-12-01）

分支 `feat/bamboo-walkable-region` 接續PR141／main `c6e61fc`。作者核可草圖後要求接入遊戲、右接王都、左留精進雨林路。新 `/game25D/bamboo/` 使用imagegen保留草圖構圖，移除烘焙小貓、補左側乾路接縫；原生1672×941、邏輯2090×1176.25／1.25顯示，原草圖與來源SHA保留在assets。不是4K，也未畫完整雨林。

安那般那竹徑／止觀雙溪共用第9本，四如意足船塢第10本，四禪石窟第11本；保留原ID，雙溪SECONDARY明確別名到breathing_grove資格，不加主線本數／對話／完成。地形以完整路寬三角面、真高度／足圈／水岸／柱腳設定；橋、木道、岩室與遮擋分開。右口實走連王都，左口可走但顯示道路預留、無假URL。原王都既有路線資料與1,118個高度／法線樣本不變，只加公共出口與具名arrival。

王都與竹林薄wrapper共同用 `game25D/region-scene.js`／`region.css`；`regions.js`只管白名單連接／返回。可手動走到出口再按前往，或總覽選出口後「沿路前往」；自動下一關可跨兩區續走，抵達仍須原按鍵進對話／閱讀。有效跨區entry／auto載入成功後消費，重載保留實際位置。快取圖片的初次RO／VV／pageshow曾取消續走，已加同尺寸／未變進度辨識；真resize、scale、返回、進度變化與人工接手仍停步，必經對話仍優先。

world原mandatory處理後才依第9～11本接竹林；同currentBook的城池／書架回目前區，換關改依新主線所在區，view=world保持完整世界。新獨立步行key bamboo-position與painted-region不改原collection/story/pending／備份schema。2D／3D、14本圖文、原對話、音訊、PWA及角色素材保持。快取地域 `bamboo-region-1`、王都地理 `wisdom-city-3`；shared singleton URL維持原樣。

已完成CPU地形／資格／路由／時序及原生桌面WebKit行走、兩區往返與快取續走、安那般那原對話逐段／重載、左預留路、城池書架返回、王都樓梯回歸；Chromium手機／橫向／iPad尺寸亦通過。來源與方法限制見 [驗證](bamboo-region-validation.json) 及 [修改單位](../game25D/bamboo/README.md)。實體iPad/iPhone Safari、安裝PWA與裝置FPS未冒稱通過；exact-merge Pages／正常TLS正式站結果記發布PR。以下保留草圖階段與前輪歷史。

---

# 禪定竹林區域構圖草稿（2026-12-01，未接入／未發佈）

作者要求先畫智慧王都左側禪定竹林草圖，參考高竹、薄霧與穿林雙溪；保留安那般那／止觀雙溪及四如意足船塢，將四禪靜水庭園改為天然四禪石窟。已用imagegen畫一張連續彩色區域草案：右側暖石路接王都，中段雙溪／林間小徑，左下木造船塢，左上岩壁石窟，以橋／緩坡／石階串接。美術草圖含一隻小禪袍橘貓作比例參考，尚無碰撞、遮擋層或遊戲接入，不以圖上路徑當作已可行走證明。

目前僅在Cloud檔案系統保存；原圖 `/workspace/generated_images/exec-545e3b3f-0c71-4268-8e08-89d60e59f212.png`，副本與尺寸／SHA記錄在 `/workspace/artifacts/sutrazen-bamboo-concept/`。本輪沒有提交／發佈，也未更動任何遊戲程式、既有美術或存檔。後續需先依作者對構圖的意見修圖，再另行設定地面與互動。

---

# 智慧王都通行與自動前往下一關（2026-12-01）

接續PR140／main `4c3d437`，分支 `fix/wisdom-traversal`。作者回報噴泉廣場下方階梯上不去：實際早期進度重現，舊窄走廊與畫中階梯寬度／位置不符，並非十二因緣的閱讀鎖。修正右側城鎮階梯／轉彎平台地面；輪庭可由前方穿過西北出口接西岸，實體通行與原閱讀資格分開。速度4→5.6，原小貓步態、腳掌與接觸陰影保持。

四名改「苦諦五陰湖／苦諦六處瀑布／集諦十二因緣輪庭／道諦八正道驛站」。智慧區及完整2.5D取消白霧，原2D／3D不改；原書籍順序／對話資格照常。區內「自動前往下一關」沿實際可走路線、使用同一碰撞與地面高度，抵達停步，玩家再按原入口；方向鍵／圓盤／停止／開總覽／失焦可中斷。沒有自動讀書或授予完成。其他區下一關由明確按鍵回完整大地圖，本輪未新增跨區自動航行。

快取入口 `wisdom-traversal-2`／地理 `wisdom-city-2`；共享store／story等singleton URL保持。原圖、角色、讀本／音樂／PWA和存檔schema未改，仍只有原步行位置key。測試與限制見 [本輪驗證](wisdom-traversal-validation.json)，正式exact-merge SHA／managed Pages及正常TLS證據另記發布PR。桌面瀏覽器／WebKitGTK不等於實體iPad Safari或安裝PWA。

---

# 智慧王都可行走區域與右側海岸（2026-12-01）

作者核可智慧王都概念畫後，要求讓小貓在區內行走，並補上右側城鎮如何接到海岸；北面海岸可由山脊隱藏。分支`feat/wisdom-walkable-region`接續main`d2872f5`，新增`/game25D/wisdom/`，保留完整世界`?view=world`。

美術使用imagegen依核可區域母圖補通左側山腳與北岸小橋，再延伸東側坡地、岩岸、海水、觀景台與乾沙灘。最終原生1964×801，邏輯2455×1001.25／1.25顯示；不是4K素材。原畫／本輪原圖與SHA記於assets/provenance.json。左側禪定區與南方半島沒有擴畫。地面、互動、碰撞及精準前景遮擋分別設定，避免重新貼相同樹木。

沿用原37mesh禪袍墨點眼小貓、圓盤／方向鍵、步態與實際mesh陰影，本區PPU24、固定45度。具名路點由畫中像素與高度逆投影，共享連續高度場，左右環湖路、橋拱、宮殿階梯、海側步道均有真地面；湖水／外海／牆／底座不授予行走。公共路連通，花丘與其他原地標內區維持原資格實體gate；不以拜訪授予閱讀／完成。

world原流程先處理歷史／電車／mandatory dialogue、獎勵與結局，再依前五關／末關轉本區，其餘中段仍完整世界。結局看完後預設回本區；world右上「智慧王都」可明確進入，`view=world`可留全圖，無redirect loop。讀本／城池／書架沿原map-mode返回，再由router選擇區域。原collection/story/pending／備份schema及底層singleton URL不變，僅新增wisdom-position步行位置key。

精確來源、完成檢查與尚未驗證項目見[本輪驗證](wisdom-region-validation.json)和區域README。實體Safari／PWA／裝置FPS與桌面模擬分開，不預先宣稱通過；exact merge-SHA Pages與正常TLS正式站結果記於發布PR。以下保留先前發布與樣板紀錄。

---

# 2.5D綠底空白與首幀載入修正（2026-12-01）

作者於PR138發布後回報，進入2.5D只看到綠底與按鍵，沒有載入或錯誤文字。本輪分支`fix/painted-world-startup`接續main `1e04e2c`，只修改`game25D/world/index.html`、`world.js`與`painter.js`的載入／顯示處理。

已用發布版真painter重現：環境有OffscreenCanvas constructor、但無法取得2D context時，建構仍成功，首RAF才拋錯；原controller在首繪前就關閉載入層，且RAF沒有錯誤處理，因此會留下底色與介面。這證明程式缺口，尚非作者實體iPad的具體錯誤鑑定。修正改用小型離屏HTML canvas並驗證context，地景與小貓首繪成功後才ready／隱藏載入層；後續繪圖失敗會停步、停止RAF、釋放場景並提供「重新載入／開啟2D地圖」，不再靜默空白。無效步行座標也不再阻擋啟動，原讀本／故事存檔保持。

新world與painter入口query為`painted-world-startup-2`，其餘依賴query保持原樣，避免拆分store單例；直接測試網址為`/game25D/world/?v=painted-world-startup-2`。32模組／地形／素材、2D／3D、14本原文／圖音／對話與PWA manifest／icons未變。實測與限制見[本輪驗證](painted-world-startup-validation.json)；精確merge SHA、managed main/root Pages與正常TLS正式站結果另記發布PR。桌面WebKitGTK及尺寸模擬不等於實體iPad／安裝版PWA驗證。

---

# 模組化2.5D全世界與三種遊戲入口（2026-12-01）

作者同意從法輪單站樣板擴展整張有起伏的2.5D世界，要求每站能單獨修改，並在原遊戲入口新增「2.5D進入」供PWA測試。分支 `feat/modular-25d-world` 接續501366e；新的正式模式路徑為 `/game25D/world/`。前兩個單站預覽仍保留，現有2D／3D場景與原14本內容不重畫。

保留原32地標ID、book／concept關係與1600×900原座標；顯示約10240×4073，固定45°／PPU64。北兩排九島、中陸六湖、南八正道四條橋下水道、木棧橋捷徑及兩個書卷浮台均有獨立支撐地理。地形／腳掌／實際mesh陰影共用真實高度；不把水面當地面。

32份modules JSON各自保存素材、顯示大小、位置、錨點與碰撞；八張原生1254²透明atlas各提供四個627²區域。單站可用獨立PNG override，木燈塔／自然花丘／石法輪已如此接入。setModules使互動接近點、鎖區與碰撞隨該站設定移動，舊底座不留幽靈障礙；搬動一站的CPU測試確認另外31站不變。修改入口與索引見game25D/world/README.md、MODULES.md；作者可在 `/game25D/world/gallery.html` 檢視全部32素材，該頁不讀寫進度、不解鎖遊戲。

「看地圖」沿用原2D母圖與白霧資格，顯示小貓／目的地；關閉不移位置。行走場景也有白霧與實際未解鎖碰撞，alwaysClear不授權閱讀／步行。北島從港口明確搭船；已完成站點能明確快速返回，完成八正道後可快速返港。四念處與四禪都完成後，才開通南北木棧橋，再沿原公路到正定；這是地理方便，不更改原46條教學關係。

原入口／設定／地圖選單新增25d模式，城池、書架及讀本仍先完成原必要對話／通知／結局，再回選定地圖。全新直連回原歷史／電車；部分電車回#opening。必要流程交接時停步並將操作inert。原collection／story／pending／獎勵schema不變；新增的步行位置只用painted-position獨立key。模式相關快取為painted-world-game-1，新世界為painted-world-1；底層store／flow等仍共用原joy-walk-game-1單例。

入口普通原生點擊、歷史65配樂不中斷接選單／電車、原首段four-truths.enter.01、32地景明確選取抵達、手機控制、白霧／碰撞／捷徑、來源保護及WebKit的實測完成狀態以 [本輪驗證](modular-world-validation.json) 為準。實體iPhone／iPad Safari、安裝PWA與裝置FPS仍需作者測試，不能用桌面軟體GPU或WebKitGTK冒稱實機。精確merge SHA、managed Pages與正常TLS正式站結果記在本輪發布PR；文件本身不當作發布證明。

---

# 高清2.5D法輪模組與高低小徑（2026-12-01，未發布）

作者討論擴大2.5D地圖、各節點獨立高清模組、37道品美麗小徑與後期南北捷徑後，同意先進行「高清法輪遺跡＋一段有起伏的小徑」。分支 `feat/hires-wheel-module` 接續未發布的 `7cb703bb`，新增 `/game25D/highres/`，舊預覽保留；正式2D／3D與入口、存檔、讀本、音樂、PWA逐byte不改，沒有合併發布。

以本遊戲原母圖作風格參考，原生重畫1536×1024地面、湖岸荷葉、草地、土路、低階與高台，另有各1254×1254的真透明石法輪及斷柱。這是新的單站圖，不再放大舊504×284 crop；並非作者前輪未傳入的森林附件，也不冒稱4K或全世界。八個輪洞透明，圖檔來源與尺寸見assets/provenance.json。

新增 `terrain-path.js` 與 `painted-traveller.js` 僅供2.5D：固定45°／PPU64真世界X/Z/H投影；低階以連續高度面爬升H0→H0.7。角色、坡面足掌和實際動畫mesh陰影同高，原37mesh／點眼／衣袍與shared3D檔不改。前景模組以camera-space腳點深度排序，正確繞柱前後；湖面、石座、柱腳和高台正面不可穿越，只有石階可上台。原圓盤／鍵盤操作，手機直向保留角色大小與平移跟隨。

已用原生搖桿走過入口、柱前／柱後、石階與台面，明確點按後進原 `four-truths.enter.01`，探索期間原進度與模式不變。CPU另驗14路點、13連段、1,800隨機運動及足圈。實際錄影42.72秒，無音軌、沒有合成行走畫格。完整完成狀態與WebKit／下載HTML檢查以 [本輪驗證](hires-ruin-validation.json) 為準，勿將桌面模擬稱為實體Safari／PWA測試。

本輪先交獨立下載HTML、截圖和錄影／draft，因Cloud未設定HTTP preview入口而不編造可開啟的遠端localhost網址。尚未做全圖拼接、其他節點、分區載入、關卡解鎖捷徑；先由作者檢視單站比例與清晰度。以下保留舊機制樣板及已發布遊戲的歷史記錄。

---

# 未發布2.5D法輪單站構圖／機制樣板（2026-12-01，獨立預覽分支）

分支 `feat/painted-ruin-preview` 接續既有操作修正PR135／main `b7c3223c115985c49c4f7e0064c4903563e56f30`。只新增game25D和預覽證據／文件，現有2D／3D程式、場景、美術、讀本、存檔、圖音及PWA輸入逐byte保持；沒有加入正式模式選單或合併發布。

作者最新文字提到的兩張附件沒有傳入，repo亦無所述風化石輪森林原背景。因此目前明確暫用真正2D master法輪區 `[1152,468,504,284]` 放大，原PNG不改，前景柱用同圖clip-path，腳點Y排序前後；柱後少量地面為推定。它可驗證固定構圖、前後走動、圓盤控制、觸碰陰影及遮擋，不能驗收指定附件的畫質與斷柱精準吻合。原圖到齊再精修，而非拿另一張獨立生成區域圖冒稱原底圖。

透明WebGL只渲染原禪袍墨點眼小貓與實際mesh陰影，背景是手繪原像素；重用joy-walk圓盤和實際距離步態。iPad橫向完整構圖，iPhone直向維持角色大小且只平移跟隨。連續細分／滑動阻止穿柱腳／石座／建築或進水。「與旅人對話」僅在法輪附近啟用，交給原journeyFor('four-truths')，沒有走近就授予已讀。保留原2D／3D偏好。

原生搖桿實際繞柱路線、柱前／柱後／法輪前與原four-truths.enter.01對話，以及手機平移／touchcancel／重置後方向鍵和WebKit渲染均通過；CPU另有33點半徑檢查與4000種motion。新錄影約21秒，無音軌，以實際compositor畫面按時間排序編碼，沒有合成行走畫格。下載HTML以正常TLS取得已發布共用元件，WebKit本地file-origin開啟及方向鍵行走另測；file-origin與正式站的localStorage分開，回原遊戲後由其自己存檔繼續。

驗證／來源／錄影見[本輪紀錄](painted-ruin-validation.json)及game25D/review。Cloud目前只有SSH，3040 HTTP preview需擁有者另開；不提供虛構遠端localhost網址。可先交付下載HTML、圖片與錄影。兩張附件和實體Safari／PWA／裝置FPS仍待補查。以下操作修正段為已發布正式遊戲，與這個未發布的2.5D分開。

---

# 首次點擊配樂、2D扁平底排與3D圓盤步行（2026-12-01，目前狀態）

接續PR134 main `41acd3755e8d79c9d4bb8e31bc8aa6cc2cfa2456`。作者回報歷史第一段沒有配樂，要求2D選單與＋／−回到底部並縮扁，3D改圓盤搖桿且小貓真正踏步；另要求獨立2.5D法輪站先預覽，本段發布只涵蓋既有遊戲修正。

群貓背景先提供普通「開始旅程」原生點擊，65 BPM預載但不提前播放，成功play解碼／非暫停／非靜音與音量狀態通過後才開始「兩千多年前」字幕。保存的音樂關閉偏好照常尊重；真正媒體失敗可再試或先閱讀。選單與電車繼續同一音訊實例／來源／時間，不藉新增音樂開關規避瀏覽器政策。無程序靜音旗標的Chromium冷啟動驗證與其餘故障／關閉偏好案例分開記錄；不宣稱已聽到實體Safari喇叭。

2D恢復約51px底排（含＋／−），按鍵至少44px，縮小圖示／字級／padding；手機單列可滑動，不加高整排。城池與書架依選定2D使用同布局，3D維持兩側。移動的縮放節點仍位於原dock的inert／hidden限制內。原模式偏好、導航、故事逐段恢復、讀本資格、完成通知與結局閘門保留。

新增共用joystick元件：青藍圓盤、360度連續方向、13%徑向死區、拖曳幅度調速、capture與放開／取消／失焦／設定鎖停止。3D最高速度3.4世界單位／秒，WASD／方向鍵仍可用。新增walk-cycle以實際成功距離帶動雙腳，62%支撐期及世界腳掌鎖定、擺腿離地與輕微重心／袖手／衣袍／頭耳尾動作；停步約.14秒收腳，水域阻擋不增加phase。補償pivots不改原37個mesh的geometry、position／UV、材質和臉部點眼；actor-shadow在最終階層後建立，陰影跟著動作。

本輪版本 `joy-walk-game-1`／`joy-walk-world-1`。來源、已完成的檢查與新實際截圖見[本輪驗證](joy-walk-validation.json)；正式merge SHA與Pages/TLS證據記於發布PR。2.5D不在此發布commit，保留另分支；兩張新附件未收到，暫用原2D master法輪區的機制樣板不得宣稱指定新背景／斷柱的精準對齊。

---

# 整合2D／3D模式、方向探索與蓮葉湖景（2026-12-01，目前狀態）

本輪接續PR133 main `7c30d2890ce4d6f95b9a611525797e2d2a1ac111`，分支 `feat/integrated-exploration`。作者要求統一2D／3D遊戲入口、設定與返回路線，將下方選單拆至兩側，並以附圖的荷葉／荷花湖景細修所有湖泊及十二因緣輪庭。

進入畫面提供「2D：適合不常玩遊戲的人學佛法」與「3D：適合喜歡3D地圖探索的人」，並註明進入遊戲後可在設定修改。偏好使用獨立的 `sutrazen.play.map-mode.v1`，寫入失敗時依序使用session與記憶體暫存，不改讀本進度或旅程備份schema。設定、城池、書架與符合遊戲資格的讀本「回到地圖」都依目前模式返回；公開繪本仍保留原網站修道圖連結。首次讀完仍先進原本的結尾對話與獨立模組通知；必要對話、逐段續讀、重新整理恢復與波旬「觀看結局」門檻沿用原引擎，完成必要流程後才回所選地圖。

共用左右操作列仍留在原 `.game-dock` 的inert／hidden邊界內，host改為底端零高度，因此不再預留一整條底部空間。3D使用既有站姿禪袍小貓，以方向鍵／WASD或青藍方向盤移動；造型、臉部貼圖與無UV衣襟修正保護。當前任務卡與青色光點依既有下一本資格更新，須明確點閱讀／對話入口才推進故事。可回全景、選地標靠近，再按「在此探索」於最近安全陸地出現，北方群島也可抵達；地面／水洞阻擋及四座實體木板橋支承一併取樣。原actor-shadow helper僅用於目前這一隻站姿旅人，不恢復四腳跑貓。

六座湖加入真正有弧度、缺口及葉脈的荷葉、不同高度的荷花／花苞與岸石草叢，東南岸普通樹讓出觀景空間；原淡水孔洞與地理關係維持。十二因緣輪庭改為十二段較細緻的立體石／金屬結構。原亮色世界、32地標／書籍對應、山坡花海、驛站與海陸港，以及14書文／經文／圖音和PWA manifest／icons保留。

65 BPM從群貓阿含歷史跑馬燈即開始使用，同一個播放器接續選單與電車，不重設同一首歌；首次出聲仍遵守瀏覽器原生手勢政策。地圖／城池等探索使用80 BPM，音樂開關維持只在設定。3D載入鏈為 `integrated-world-1`，共用遊戲依賴為 `integrated-game-1`。

本輪來源雜湊、實際執行截圖與已完成的驗證以[本輪紀錄](integrated-exploration-validation.json)及 `game3D/review/integrated-exploration/` 為準；尚未完成的測試不在此預先宣稱通過。精確merge SHA、managed main／root Pages與正常TLS正式站結果記於發布PR。實體iPhone／iPad Safari、安裝版PWA與裝置FPS仍未測。以下完整保留各輪歷史記錄；舊的底排、靜止單貓或不記錄模式描述只代表當時版本。

---

# 山坡花海、大片竹林與地圖模式選單（2026-11-30，目前狀態）

作者補充截圖後，明確要拿掉的只有「立體山海旅程」整條頂部標題列，而非將所有操作集中底部。本輪接續PR132 main `f825d76b1c60350d197f6ff8df26787768aa842f`，分支 `feat/scenic-world-map-menu`；兩個3D入口移除頂部標題列，保留原本分散的視角、左側快捷地標／32地標選單、右側鏡頭工具及右下資訊卡。左下「地圖」在2D、3D、城池與書架開啟「2D地圖／3D地圖」選項，同視窗切換；當前地圖模式沿用原本的地圖動作。選單仍位於既有故事／片頭／結局的inert邊界內，不能繞過必要流程。

八正道驛站與三十七道品海陸港改為更有主次體量的建築群，以多層屋簷、柱廊、石基及碼頭層次提高辨識度，碼頭有實體支柱。四向四果原四個方塊平台、方形階台與裝飾環移除，改為連續綠色山坡、蜿蜒山徑及四處圓弧歇腳地；花根依實際三角形高度種植，保留山徑與驛站空間。四正勤擴成大片鮮豔花田，安那般那擴大竹林，清除相應範圍的一般樹，保留步道與亭子。實際mesh命中選取與較大地標鏡頭取景一起接入，原32個ID／書籍關係及1600×900來源X/Z定位不變，新地形的高度由實體山坡決定。

3D載入鏈使用 `scenic-world-1`，共用遊戲依賴使用 `scenic-game-1`，避免不同store module實例。除地圖模式選單及必要導航接線外，其餘共用game依賴與14本reader bridge僅作query同步；原書文／經文／圖音、劇本／權限／存檔schema、城池美術、PWA manifest／四圖示保持。場景仍只有原站姿袍貓，兩點眼、圓耳短手與無UV衣襟修正保留，不恢復跑貓。

本輪實際截圖與來源雜湊另存 `game3D/review/scenic-world/`，不覆寫歷史證據；完成的檢查環境、項目與結果以[本輪驗證](scenic-world-validation.json)為準。精確merge SHA、managed main／root Pages及正常TLS正式站結果記於發布PR。Chromium實際場景、五種選單尺寸／原主線與結局鎖，以及WebKitGTK的畫面／選單／模型點選檢查已完成；GTK實際viewport受視窗邊框與447px最小寬度影響，記錄採實測尺寸。實體iPhone／iPad Safari、安裝版PWA及裝置FPS仍未測。

以下為歷史方案與各輪證據；此前頂部標題列及底部控制集中方案均不代表目前配置。

---

# 3D介面恢復前一版（2026-11-30，目前狀態）

依作者「3D的UI先改回前一版，不要把按鍵都移到下面」，接續main37009dc／PR131，在fix/restore-3d-ui恢復ff82714的分散式介面：上方標題與三視角、左側三快捷地標＋32地標選單、右側北向與縮放／旋轉、右下場景卡、底部原導航與接續主線。兩個3D入口同布局，取消底部details選單與dock整合；2D返回連結保留在header，不恢復已無區別的「對照原版」。只保留必要的44px觸控目標、16px選單字體與原生選單淺色外觀，避免手機focus放大。

七個3D UI檔（兩HTML／兩boot／兩CSS／preview.js）及文件調整；UI query為restored-ui-1，art helpers仍bright-world-2、共享store仍vivid-world-2。32地標、鮮艷草海花坡、四橋真水道、單站貓、UV衣襟修正與所有model／art source逐byte保持；全部2D（含PWA開始頁3D按鍵及右側＋－）、繪本／經文／圖音／進度／manifest／icons也逐byte保持。主線／複習仍由原資格與入口交回，不重建劇本。

新實際截圖／測試另存game3D/review/restored-ui/，詳[聚焦驗證](restore-3d-ui-validation.json)。最終merge、managed Pages與正常TLS正式站檢查記於本輪PR；未宣稱實體Safari、PWA安裝或裝置FPS。此前「控制集中底部」為已取消的歷史方案。

---

# WebKit衣襟黑片修正（2026-11-30，目前版本）

PR130正式站近景目視補查發現兩片衣襟在WebKitGTK呈純黑三角，Chrome正常；前輪WebKit程序測試通過但目視未察覺此細節。原clothRibbon只有position/index/normal而沒有UV，materials卻為其加入fiber map/bump。最小修正僅在hero材質派生前檢查UV：兩片無UV衣襟保持原#f5b431與霧面、無貼圖／bump；其餘35mesh與頭臉／眼睛／纖維函式不改，未調光照或幾何。無UV role另分材質cache，inspect可查兩節點。

同鏡位WebKit實際截圖，小貓區域精確黑像素由275降為0；另一旋轉視角與原存檔不變亦通過。Chromium另驗近景回歸。新證據在game3D/review/webkit-robe/，保留前輪原圖與失敗可見細節，不覆寫歷史。全runtime query同步bright-world-2／vivid-world-2，其餘來源相對PR130只准精確version替換，generated入口保持可重建。兩個3D入口仍同場景；原14書／經文／圖音／主線／權限／save schema／PWA均不變。詳[修正驗證](webkit-robe-validation.json)，本輪merge／Pages／正常TLS與native live檢查記於發布PR。實體Safari/PWA安裝仍未測。

---

# 鮮艷3D全圖、單隻站貓與PWA入口（2026-11-30，目前狀態）

接續PR129 main `ff8271496a4491f406e43e1ec4709ccf4391fd1a`，分支 `feat/vivid-world-pwa`。作者選定只留站姿貓，要求鮮艷海藍／草綠／紅色、土黃公路、滅諦滿山花、八正道橋下真水道、刪過長木板，並由已安裝的遊戲入口進3D；3D上方工具移到底排、2D縮放移右邊。

兩個3D入口現在都載入 bright-world-1 完整美術，不再分原版與opt-in樣板。移除跑貓及其blob／actor-only shadow的所有runtime import、建立與tick，原歷史model/shadow檔仍保留。圓耳短手站姿袍貓、原毛色咖啡兩點眼與蓬鬆短C尾維持，close鏡頭改回單貓＋石輪；靜止時水面8Hz節流，操作／鏡頭／頭姿仍逐幀更新，不以軟體GPU測試宣稱裝置FPS。

Neutral tone mapping和明亮日光保留草綠／海藍飽和度；淡水／淺海分色、紅屋頂、土黃路。原滅諦座標周圍五座花坡，桌面1560／手機880新增花，以原地形raycast支承。南方四橋在原地標X座標切出4.8世界單位的淨水道；厚岸、道路、路緣和淺水帶一併分五段，橋身順道路方向搭接兩岸且有入海支柱。原world.js、九北島、六湖洞、32ID與原anchor不變。path_road長木板刪掉，以不越過公路肩線的短石階接入。

3D固定標題／選單／視角details／方位／選取CTA合入底部dock，stage由頂端0延伸至實測dock頂，只有＋－留右上。手機視角summary保持單行，互動至少44px。場景地名仍跟隨模型，原CTA才進對話，不因選取／靠近寫已讀。2D標題加同視窗「3D進入」，href `/game3D/?v=bright-world-1`，沿用 `/game/` manifest、root scope、四icon和同一份存檔；2D＋－移至右邊48px rail，原1.3倍率、pinch與camera界限不變。城池／書架仍沿用原模組。

共有七個2D入口／UI來源有語意修改；其餘game依賴與14reader HTML只作精確 city-detail-1→vivid-world-1 query同步，3D journey也同步以避免重複store instance。14書文／經文／圖音、共享reader、城池美術、對話JSON、存檔schema及manifest/icons逐byte保護。新證據另存 `game3D/review/bright-world/`，不覆寫任何歷史截圖。具體測試、source SHA與限制見[本輪驗證](vivid-world-validation.json)；確切merge SHA、managed Pages與正常TLS正式站結果記於本輪PR。桌面／iPhone/iPad viewport模擬及WebKitGTK不等於Safari實機；實體PWA安裝與裝置GPU效能仍待作者測試。

以下為歷史紀錄；先前兩貓／opt-in限定描述已由本輪選擇取代。

---

# 城池清晰度／移位與3D完整世界（2026-11-30）

接續PR128 main `4732ff93f98f033a2e8e79f660448705fb981e67`，分支feat/city-full-world-art。作者要求刪城側緣起輪白圈、提高四大庭園解析度、移桌椅生活角到庭園左上與城牆間；並將認可的3D美術樣板擴展成高質感全圖、兩貓尾巴更蓬鬆。此輪2D修改只涉及這三處美術與必要query同步，其餘書文／經文／圖音／故事／進度／PWA保護。

白圈為faculties_links內faculty-conditions-link額外effect slot，已單獨移除。新四大庭園以原atlas頂左格為參考用imagegen重繪，1536×1024 RGBA逐byte保存，SHA `0f5bf30e11b63c8e7341efa33075fb9c68048af72d705e600cef7bc5ebec272d`；舊atlas保留，原logical350×306及世界600×390 slot不變，以等比例imageRect將alpha外框映回，無機械放大／擠壓。生活角由(1045,490),240×170移至(645,245),210×148.75，原五陰觀察角點擊／說明保留。全遊戲依賴query city-detail-1、14reader只同步bridge query；reader-layout query／正文不動。3D journey query同步避免與game-shell載入不同store moduleinstance，存檔schema無變。

獨立`/game3D/art-study/?v=full-world-1`預設展開全圖；原/game3D/預設畫面保持。原1600×900地標座標和32原ID／bookId保持，九北島／中大陸六湖／南公路半島不改輪廓。新增批次真3D屋簷亭、鏡林、花田、竹林、船屋船帆、輪庭、四階谷、驛站、港口、北島小景及四座不同配飾木橋；海上總覽／公路棧台有支承。鏡面為手繪天空貼圖，無即時反射。原島九顆placeholder精確隱藏，其餘地形geometry逐值保持。

全區分枝葉樹與遠近LOD、四區草花／岸石／低坡、原岸線海深atlas、淡水獨立色調和焦點相對薄霧；全景俯角提高、保留北上。樹LOD只有實際換組才更新世界陰影，伴貓仍用原獨立shadow pass。兩尾保持短C中心線／長度，直徑約站.43／跑.38，柔和絨毛起伏／圓鈍端／淡虎斑；站38,744tri、跑23,896tri。原臉貼圖整張保留，共用微毛shader/bump，眼UV不調色、咖啡眼點仍原像素／霧面。全32地標native選單／場景標籤／點選只選取靠近，CTA沿原journeyFor資格；中段逐段／reload pending／合法複習與結局門沿原遊戲。

[本輪驗證](city-full-world-art-validation.json)記錄基準保護、城池多尺寸與WebKitGTK、完整全圖實際截圖／32ID／主線回歸及default像素比較。此前review/capture.json兩張局部樣板證據保留，本輪另存review/full-world/，避免混用來源。完整世界仍屬美術預覽，原岸壁主輪廓保留，尚無角色自由行走；Chromium軟體WebGL與WebKitGTK不是實體Safari或裝置效能。沿既有直接發布授權完成本輪，exact-merge SHA Pages及正常TLS正式站證據記於PR。

---

# game3D獨立美術與圓耳短手角色樣板（2026-11-30）

接續PR127 main `2c0fb98958b3be2fd20954a72d181ae215276623`，分支feat/game3d-art-study。作者提供愛蓮說遊戲截圖，指出地面／植栽／人物質感較細緻，要求能否達到較完整藝術呈現；其後再指出兩貓耳太尖、站貓手臂太長，要求可愛的薩爾達式3D角色方向。本輪在獨立`/game3D/art-study/`實際可操作樣板接入局部美術與圓潤Q版原橘貓造型，不替換原/game3D預設或2D。參考僅來自作者貼圖；外站前次連線403，沒有讀取或複製其程式／素材，也沒有把截圖人物技術當成已驗證事實。

preview.js只加opt-in參數／hooks；新route的boot才傳artStudy:true，普通route不載入任何art helper。characters在材質與shadow proxy建立前，替換同mesh的短圓耳、短臂／掌、緊湊袍身與肩部幾何，保留兩貓原臉UV／純咖啡點眼、粉鼻、rig名稱與四足步態；原kitten.js／running-kitten.js保持。作者其後反映細長尾像蛇鼠，故兩尾另改短厚C弧、圓鈍端與三道較淡不封閉寬毛斑；原尾部搖動保留。站袖臂縮短約38%，掌回到胸腹前；最終模型站37,398tri、跑22,550tri。材質clone加入細毛流、袍織紋、石孔／風化、灰綠草土與湖深淺；眼點＋抗鋸齒邊原像素逐一恢復、bump中性，rough1/metal0。

環境ground patch y1.024按原quadratic岸線＋六湖洞裁切，植栽離岸留buffer，不改世界輪廓／地標anchor。27個近樹原座標以分枝和杏仁形葉簇重建；短草野花成簇留白，補薄風化石板與小石。晨光降低原過亮均勻照明，近霧30–130、全景漸放寬；相同FOV與原探索／近景preset供真實前後對照。伴貓由19個實際mesh向sun方向畫獨立256/512px剪影，再投回貼地receiver，節流15/20Hz；沒有重新渲染世界shadow、加黑blob或留下舊位置殘影。Offscreen pass完整還原renderer狀態。

驗證與實際截圖見[本輪記錄](game3D-art-study-validation.json)和[樣板說明](../game3D/art-study/README.md)。初版材質／環境四視角證據與後續造型／真陰影兩視角證據分別記錄，避免混用修訂。原default以基準2c0fb98同1024×768/DPR1.5/reduced-motion、固定water time的兩次真render做像素比較一致；所有原2D、書文／圖音、劇本／進度／PWA、原地形／角色source以基準逐byte保護。仍保留遠球冠、原岸壁輪廓等未全面升級處，不宣稱已與參考遊戲同級。Chromium軟體WebGL與WebKitGTK非實體Safari，手機GPU效能仍未測；最新軟體WebGL冷啟動約20.9秒，不能視為裝置效能。材質快取以30,000次樣本逐值相等驗證，最後來源另實際截圖。沿用3D預覽發布授權，只發布additive樣板；exact-merge SHA Pages與正常TLS正式站證據記於PR。

---

# game3D新增四腳小跑伴貓（2026-11-30）

接續PR126 main `e34671ba9c944c9f8d1916f718a5e7e1996045ad`，工作分支feat/game3d-running-companion。作者核准將剛看的無衣服、黑點眼幼貓加入遊戲，與原站姿袍貓並存，並要求直接進遊戲查看。新running-kitten.js建立真正四足曲面模型：圓臉點眼與臉部同材質、粉鼻小嘴、白胸／漸層白腳、虎斑與收細彎尾，沒有衣袍、配件或眼球零件。幼貓頭略大、身體／四肢短厚，腳掌與腿為同一連續曲面。原kitten.js與站貓位置／造型／注意姿態維持。

伴貓在法輪anchor旁local(4.4,-.045,3.55)為中心、半徑.85的平順小圓跑線，速度約.8333 world units/s，group.y1.035貼近主陸表面1.02。四腳以.72秒對角步態小跑，正常stance鎖住world腳掌位置，抬腳／頭部／耳／尾有獨立動作。移動角色不寫入世界靜態shadow map，使用跟隨角色的柔和接地陰影，沒有每幀重畫全世界陰影或殘留舊貓影。自有active時間在hidden暫停，回來不跳位；減少動態效果會四腳安靜站好，偏好變更可即時停／跑。

新view query讓`/game3D/?v=running-kitten-1&view=explore`直接看到兩貓；不帶view仍北上世界全景。探索視角保持原距離與構圖。close offset乘1.28並同移target(.822,-1.22,-.13)，給第二角色留空間，手機近景仍比探索更近，兩貓全身與石輪不被資訊卡截掉。控制、地標IDs／anchors、主線／合法複習入口、音樂與存檔保持；快取只更新本route boot→preview及新伴貓module，原站貓仍dot-eyes-1依賴。

實際瀏覽器證據在[本輪記錄](game3D-running-kitten-validation.json)及[新截圖](../game3D/review/running-kitten/)，先前截圖／驗證記錄保留。此輪限定game3D與文件，原/game/、14本繪本、共享JS/CSS、圖片／音檔、劇本／進度／manifest以基準逐檔byte保護。Chromium軟體WebGL／iPhone尺寸觸控模擬與WebKitGTK不等於實體Safari，裝置GPU效能仍未測。依作者直接進遊戲查看的發布授權，exact-merge SHA Pages及正常TLS正式站結果記於本輪PR。

---

# game3D小貓改為臉部貼圖兩點眼（2026-11-30）

接續PR125 main `3a87866c1c7a9405fab32a8024aca65c088289a5`，工作分支feat/game3d-dot-eyes。依作者附圖，兩個深咖啡`#4b2a12`實心圓直接畫入原毛色貼圖，半徑.082／中心x±.265,y1.89；反算連續圓臉UV確保正面圓形與側面自然貼合。與頭部同一MeshStandardMaterial，roughness1、metalness0，無亮點／眼白／虹膜／眼框；刪除原14個眼部與眉毛mesh，剩37mesh／28432triangles。其餘37個幾何與中立world transform逐一比對基準完全相同，圓臉、粉鼻、小嘴、禪袍及身形保持。

新增頸部pivot帶頭、耳、鼻、嘴、鬍鬚一起轉；探索、近景及地標選取使用固定小幅yaw／tilt與耳朵方向、短時間平滑銜接。旋轉／縮放鏡頭保留原頭姿，不billboard眼點，不使眼睛滑動追相機；reduced-motion直接到位。只更新本route boot→preview→kitten快取為dot-eyes-1，世界／法輪、介面CSS、journey和共享2D依賴維持初版。

聚焦驗證見[兩點眼記錄](game3D-dot-eyes-validation.json)，實際新截圖在[review/dot-eyes](../game3D/review/dot-eyes/)，初版三張證據不覆寫。390×844／390×724／375×667採原探索距離約29.218、手機render DPR上限1.5，未放大角色或拉近鏡頭；兩眼投影約3.35–5.86 CSSpx，短畫面實際像素仍分離可辨。原生轉向約54°與83°，遠眼隨臉曲面壓縮並被頭部遮住，沒有浮起。Chromium軟體WebGL及WebKitGTK實際render／姿態銜接／轉鏡頭不改頭姿／不改進度通過；未測實體iPhone、iPad Safari或裝置FPS。原/game/與所有14本、劇本／存檔／2D圖音等以基準逐檔byte驗證保護。延續既有發布授權，exact-merge SHA Pages及正常TLS正式站證據記於本輪PR。

---

# 獨立game3D模型與地圖預覽（2026-11-30）

基準為PR124 main `f6eeecfbe2af75762725bd2ec9ca7db48d68a026`，工作分支feat/game3d-preview。作者明確要求保留/game/，只在/game3D/試作，末段優先交付小橘貓＋法輪場景的探索／近景。此輪僅新增game3D/與文件；不修改任一現有2D HTML、JS、CSS、書稿、圖、音檔、manifest或存檔schema。Three0.180.0固定本地vendor（MIT／來源SHA保留），無CDN runtime。自訂連續曲面小貓、橘白虎斑與黃袍／收細彎尾，立體bevel鏤空八輻砂岩輪（厚約.59），木塔／閉合淡水湖、厚岸／北雙排9島／南公路半島皆為geometry，非母圖平板。主陸及其餘區域仍是第一輪輪廓，非完成整套3D遊戲。

原母圖play/worldmap-v4/assets/worldmap-master-concept.png尺寸1672×941，但坐標權威為WORLD1600×900；x=(u−800)/10、z=(v−450)/10、北為−z。三地標truth_wheel_ruin(1312,630)、aggregates_lake(1312,414)、recollection_lighthouse(432,405)原ID／bookId保持。單指旋轉／雙指縮放、button替代操作、北上全景、探索距離／側面近景、drag threshold8px及多指取消pick。標籤真正project到模型，碰UI則隱藏；全景資訊卡縮小、短橫式保留工具軌、控制至少44px並留safe-area。WebGL模組或context失敗顯示2D入口。

共用initializeGameShell但未改其來源，底部城池／書架／設定和地圖80BPM沿用；音樂仍只在設定有開關。鏡頭／選取只讀store/getGameBookAccess，不更新已讀、pending、seen或2D camera key。明確CTA導/game/?v=music-settings-1&story=required&focus=current#map，由原流程恢復必要對話；已完成章節用原合法review URL。新preview不import整個worldmap.js至新DOM，不繞過逐段／結局閘門。第一版城池／書架／讀本跨頁返回仍為原2D，未在2D新增3D選擇器。

操作方式／模型來源／限制與精簡證據見[game3D README](../game3D/README.md)及[驗證記錄](game3D-validation.json)。三張PNG為實際瀏覽器執行截圖，無概念圖冒充。桌面Chromium採ANGLE SwiftShader軟體WebGL，WebKitGTK亦實際render；不能當作Safari實機或iPad效能測試。作者指定參考站minwt.com/island連線遭proxy403，未讀取或複製其程式／素材；依作者文字鏡頭要求和現有SutraZen母圖建模。新URL依既有Pages方式additive發布，確切SHA與正式HTTPS證據記於PR；原2D以全追蹤檔差異及正式站hash保護。

---

# 音樂開關只留設定（2026-11-30）

接續PR123 main `c3557c8aa09b312b6a1223c87c00cd323bac441f`。作者指定音樂預設播放、僅設定內可關閉／開啟。保留既有default enabled=true及使用者已儲存false偏好；移除music.js所有reader／overlay／dialogue開關掛載、公開attachToggle及相應CSS額外占位，只由settingsHost建立按鈕。設定文字「關閉音樂／開啟音樂」與aria-pressed依enabled偏好，不把Safari blocked或載入失敗誤當停用；click/API toggle單純切換!enabled，確保首次關閉確實停用。普通trusted pointer/key啟播、65/80場景判定、loop、位置保存、BFCache重新load seek、prepareNavigation及音檔維持。

Collection reader只初始化音樂，不加top控件；刪train Tab多餘選擇器及root helper的音樂按鈕避字選擇器（helper恢復pre-music原件）。music.css僅基本設定按鈕與focus，不留60px跑馬燈空間／reader寬度規則。遊戲依賴及14HTML shared helper query同步music-settings-1；離線Seven包由原builder同步，只變helper與shared query。原書文／經文／圖／劇本／導航／PWA manifest與四icon／進度／音檔不改。驗證詳[本輪記錄](play/music-settings/README.md)；延續直接發布授權，exact-SHA Pages及正式站結果記於PR。Safari初次仍受瀏覽器手勢政策限制，普通操作後啟播；未宣稱實體iPad／App無條件自動出聲。

---

# 金袍小貓PWA主畫面圖示（2026-11-30）

接續PR122 main `ace29bdd877034532f3bce9b4786273491ae227b`。依作者SutraZen_PWA_Icons.zip的README，四張game/icons PNG逐byte接入同名網址；不改畫、不重裁、不部署master大圖。原站尚無manifest，新增game/manifest.webmanifest，icons完整沿用附件any192／any512／maskable512三項；Apple180另在入口head宣告。id及start_url固定/game/、scope=/以涵蓋原/play/城池書架與根下14本、display=standalone、不鎖方向。新增mobile／apple capable、Apple title SutraZen與theme-color；未新增離線SW或修改既有導航／閱讀進度／音樂。play/worldmap-v4/index.html為source，照原build-game-entry.py重建/game/index.html，避免下一輪生成覆寫。

原入口除新增PWA head外逐byte保持。四PNG尺寸、格式／來源SHA及icons示例相等已驗；Chromium普通profile的Page.getAppManifest無errors、Page.getInstallabilityErrors為空、四圖HTTP200 image/png，JS errors0；CSS Apple圓角／Android圓形預覽已檢視，臉與燈清楚。此為桌面預覽，未宣稱實體iPhone/iPad加入主畫面或Android launcher安裝已測。詳[精簡記錄](play/pwa-icons/validation-summary.json)。延續作者既有直接發布授權，exact-SHA Pages／正常TLS正式四圖與manifest結果記於PR。

---

# 兩首遊戲背景音樂依場景切換（2026-11-30）

接續PR121 main `986f4e2ed9dac3db4936e9eaf39f97fcbdc45bd1`。作者提供「動畫與繪本65 BPM.wav」「地圖80 BPM.wav」，指定開始畫面、電車、從波旬揭面全頁跑馬燈起的結局、讀本與書架用65；其餘地圖／城池／一般地圖對話用80。最後戴面具波旬仍80，按觀看結局後才65，結尾經文保持65，到地圖才80／到書架65。原兩WAV各10602052bytes逐byte存assets/source；MP3各1441375bytes供網頁，60秒原速內容不裁改，完整來源／SHA／轉檔argv在play/audio/assets/provenance.json。原曲淡出保留，沒有宣稱無縫循環。

新增獨立play/audio/music.js/css，每document單一loop audio，預設啟用、容許時音量.35／淡入；iOS可能只遵從硬體音量。autoplay拒絕顯「播放音樂」，下一次原生互動同步重試，關閉音樂後不會被一般點擊重新打開。setting用sutrazen.play.music.settings.v1，兩曲位置用session的music.position.v1，不進旅程備份／進度schema。hidden/pagehide保存暫停；pageshow persisted刷新偏好／時間並明確load再metadata seek，避免Chrome延遲decoder重置把續播清0。source切換requestId防stale promise，網路失敗可重試且不阻斷閱讀。既有多頁導航保留，跨文件Safari可能需再次點一下，不能承諾無條件連續自動出聲。

game-shell與eligible collection-reader採optional import，公版無collection不載音樂。Settings、各跑馬燈／故事框內有可操作開關；reader top rail加音樂，極矮橫式與返回並排，不縮圖片；shared helper只將新button列入避字清單。train Tab包含開關，音樂按鍵stopPropagation不跳字幕／不推進劇本。ending到shelf先保存暫停，redirect #shelf/#city中繼頁不啟動音樂，防短暫80。全遊戲query與14HTML shared reader-layout query同步background-music-1；Seven Factors原builder重建離線ZIP，不帶遊戲音樂。

原十四本文稿／1191步、經文、圖片、城景／14階段、78場對話、結局資格、閱讀／存檔／備份保持。詳[本輪說明與驗證](play/background-music/README.md)。延續既有直接發布授權；exact-SHA managed Pages與正常TLS正式站結果記於PR。Chromium／WebKitGTK非實體iPad Safari，App／主觀聆聽未測。

---

# 念守門熊再往左（2026-11-30）

接續PR120 main `c69c97c030e33e42149a866f8ab5ef48f2bf7fbd`。作者希望熊再往左，不碰意門字牌與身門。只改mindfulness-guardian x650→620（y420／138×195保持），使用原PNG與心聲。依真實來源alpha輪廓判斷，而非把透明button矩形誤當可見熊；圖框可能與身門圖框交集，但真正彩繪輪廓與意／身門字牌均分離，門及熊仍可點。

其他城池配置、上輪高解析牆／眼門上池／四正勤／舌門與道路、地圖單橫線、原書／劇本／閱讀／存檔／14階段完全保持。遊戲依賴query同步guardian-left-1，14HTML只同步bridge query，未變美術版本／片頭內容版本／readerRefresh。詳[本輪驗證](play/guardian-left/README.md)。延續直接發布授權；exact-SHA Pages與正式站證據記於PR。Linux WebKitGTK非實體iPad Safari，App未測。

---

# 城池北側配置、高解析城牆與大陸橫線（2026-11-30）

接續PR119 main `2cedc5e74aeacfc34538611c95b45fa630d12a0c`。作者要求熊恢復原大小、四禪池移眼門上方且名牌池中、四正勤花園移池原位、城牆加清楚；追加移除大陸較斜橫線（保留近鏡影林水平線），以及舌門／道路名牌上移。熊現(650,420)、138×195，池(800,40)、200×80，花園與faculty-effort(1310,185)，舌門y700。道路名牌底邊634→614（top30.4255%），依實際白字、角色與門樓避讓校位；詳本輪記錄。

城牆原用atlas小格355×268，實畫約914×690，新獨立imagegen原PNG1448×1086（SHA `ab1d25d5954a8fd69888c4206fac3946ad10d0691614290ed44545aa6458f6b8`）逐byte保存。sprite以imageRect對映舊355×268平面，alpha32輪廓精確落回舊[8,8,347,260]，保留原1040×690 slot、五座其餘門的位置／角度和城界字牌；只有wall啟用，其他sprite照原幾何。新圖非舊PNG機械放大，為原輪廓高解析重繪，原atlas和所有書內圖保留。

地圖只刪harbor-concentration-access跨大陸斜C段，兩端接現有Y540水平線；46條原來源關係、解鎖／閱讀資格／劇本保持。依賴／city CSS query同步north-city-1，十四本HTML只改bridge query；片頭內容版本／readerRefresh／故事、存檔與十四階段保持。詳[本輪說明與驗證](play/city-north-layout/README.md)。延續直接發布授權；exact-SHA managed Pages／正式站結果記於PR。Linux WebKitGTK不是實體iPad Safari，App封裝未測。

---

# 四禪靜水、守門熊右上與城界字牌貼牆（2026-11-29）

接續PR118 main `f6a5b88d4d2315f20f63fb18d8070b0e8a024603`。作者要求城界字牌上移碰牆，熊往右上且不碰身門／意門字牌，四禪模組去「庭園」、去貓，只留單水池。imagegen依舊四景風格繪出一池清水／石岸的新透明PNG，原件逐byte存 `jhana-still-pool-concept.png`，SHA `b274fced19f9979b980cf15eb8dc2c20c4e57cbaec4a8cc0862befe0988e6a10`；原atlas、舊sprite與書內貓圖保持。現用jhana_garden key轉新pool，(1310,185)圖框240×120，刪此模組定光圈；城池／reward／說明改「四禪靜水」，description改一池靜水延伸意象。海圖地名與原78場劇本不改。

熊改(640,420)、108×153不變，圖框與身門分開，意門字牌可見，允許覆蓋四大garden左緣。城界字牌改右anchor666、Y730／寬80px、兩行居中、左右padding4、原字級；早期第2–6階昏沉仍在牆角，保留Y800，第7階起貼牆。未改道路字牌上一版right825／bottom634。原retired果位、城外夥伴／五根樹、NPC退城14階、閱讀／結局規則保持。遊戲依賴與city CSS query改still-pool-1，14讀本HTML只改bridge query，片頭內容／readerRefresh版本保持。

詳[本輪驗證](play/city-still-pool/README.md)。延續既有直接發布授權；exact-SHA Pages與正式站證據記於PR。WebKitGTK非實體iPadSafari，App封裝未測。

---

# 舌門後兩塊字牌與四禪庭園留白（2026-11-29）

接續PR117 main `65a8f010b8924f2ee7ca7855f25e7a06c828e65b`。作者指出舌門洞內殘字、四禪庭園碰右上樹林。確認同一處疊有八正道／十善業道「道路與善行生活」，以及「城界與五陰觀察角」兩牌；只移前者仍會留下後者。本輪CSS個別定位：道路牌右邊x824.98／底邊y634.01固定（圖框left54.46%／top38.94%），城界牌右邊x650.03、中心y800.04（left35.58%／top102.18%），各自transform origin確保marker文字縮放時不朝舌門擴張。原字、字級、門／路原圖與其slot不變。

四禪庭園及定effect x1360→1310、y185與尺寸保持。其餘城外配置、無熊圈、retired果位與14階段／舊備份規則保持。遊戲依賴query與city scene.css同步path-label-1；14HTML只改bridge query，片頭內容版本與readerRefresh保持。詳[本輪驗證](play/city-path-label/README.md)。延續直接發布授權，exact-SHA Pages／正式站驗證記於PR；WebKitGTK非實體iPadSafari，App封裝未測。

---

# 城外庭園、五根樹與七覺支夥伴（2026-11-29）

接續PR116 main `093e9b5f28f8f5506d9d8cb81dd0922ade2a4213`。作者要求移除熊白圈，四禪庭園／五根樹移右側城外，撤果位與十結導覽，七覺支小夥伴散布城外。刪除熊兩個念effect slots，熊位置／畫像／心聲不變。庭園(1360,185)、330×190，定effect同點；五根樹(1480,545)、230×170，label／reward名稱同為五根五力樹。六夥伴原actor／thought ID不變，只移至城外草地／河岸；念仍是城內熊。

果位導覽標retired、空slots，store不列可見／inventory，completion-feedback及inspect排除，結局後通知改中性旅程完成文字。保留fruition_guide穩定ID和14個completion對應，避免舊v1城池／v2v3旅程備份失效或NPC退城分母改變；不是刪除第14本／結局。空slots constructor有anchor／inventory fallback。全遊戲依賴query改city-exterior-1，14讀本HTML只改bridge query；片頭內容版本／readerRefresh／原美術版本保持。所有原PNG、原78事件、原書文／經文與結局資格保持。

詳[本輪驗證](play/city-exterior/README.md)。延續既有直接發布授權；exact-SHA Pages及正式站結果記於PR。WebKitGTK非實體iPadSafari，App封裝未測。

---

# 守門熊縮小並移入城內（2026-11-29）

接續PR115 main `e8a57847a410eb15c295a3a3e2e1583dd1db6ff4`。作者希望守門熊較小、往上，看起來站在城裡。只改熊與兩個後續念光環共3個slot：熊(565,530)、138×195→(565,460)、108×153，五根／七覺支glow同座標、寬155→122。原熊PNG、心聲胸像與台詞、四座斜門／四禪位置、十四階段NPC退城／獎勵及閱讀存檔規則保持。遊戲依賴query統一guardian-inside-1；不改未變動的片頭內容版本與readerRefresh版本。

已視覺檢查第7／14階段，熊腳底位於左牆內側，身門洞與標籤更完整。詳[本輪驗證](play/guardian-inside/README.md)。延續直接發布授權，exact-SHA Pages／正式站證據記於PR；實體iPad Safari與App未測。

---

# 四座斜向城門順牆校正（2026-11-29）

接續PR114 main `0136a934fb6913d8b17027f861b9388db892d992`。作者指出四座側門角度反向、單純上下互換仍不夠。新imagegen原件兩格透明PNG提供真正側視 `/` 與 `\`，門柱直立、屋簷及牆腳隨牆；原gates/buildings atlas與眼／舌門保持。四門160×225依牆腳校位，念守門熊及四禪庭園連同後續effect插槽稍移開，門洞、四個門名與四禪四景均可辨認。原件SHA、提示、舊四門viewBox留於provenance。沒有旋轉整張圖或重新編碼PNG。

所有遊戲依賴統一diagonal-gates-1，避免新art/catalog混用舊快取；14讀本HTML只改bridge query。六門inspector／角色心聲、逐階增長與NPC退城、原書稿／經文、78事件、結局、讀後通知與存檔邏輯保持。詳[本輪驗證](play/diagonal-gates/README.md)。延續直接發布授權；exact-SHA Pages與正式站結果記於PR。WebKitGTK非實體iPadSafari，App封裝未測。

---

# 一般讀後流程：對話、模組通知、自由地圖（2026-11-29）

接續PR113 main bdd59a70ee53f2f51124e985350c410ad5031dbf。作者反映波旬口白與獎勵混在同框，要求一般繪本讀後只接通知，玩家自行選下一站。第1–13章末句現在只「接著看」，先說完原角色台詞，再顯獨立無人物／口白的模組通知，唯一「回到地圖」；回圖後刷新與城池／書架往返不再自動跳下一entry。第14本既有觀看結局強制流程保持。詳[本輪說明與驗證](play/completion-notice/README.md)。

13個衍生reward.<bookId>僅演出checkpoint，原78事件JSON／adapter不動；先保存通知pending再ack末句，支持重整／quota session／v3備份，通知不加入seen，確認清pending。舊末句已seen且無pending不補播。map自動includeEntry=false，已存在entry pending照常恢復；真正第一站仍自動介紹，明確選關或bridge一次性story=required才開新entry。一般outro回饋inline已移除，角色/通知視圖分開；原完成、城景與複習規則不變。遊戲query統一completion-notice-1，14HTML只改bridge query。

已通過：13章橫直26流程、67原角色句＋2無聲＋13獨立通知完整回歸、3舊pending與3已完成複習、最終cache6流程／舊query0、v3 roundtrip／非法通知paragraph原子拒絕／quota復原3案例、WebKit橫直8案例及原最後masked→三圖13段→經文。591原讀本／出處、原78事件、rootreader與Google保護、語法／diff／builder／Seven offline check皆通過。延續直接發布授權；exact-SHA Pages與正式站證據記於本輪PR。實體iPad Safari與App未測。

---

# 完整十四本主線、結局與城池成長（2026-11-29）

接續main e95ccc472a0c0bab9269b12c26ba231a3130c191及本地奶奶兔／念熊概念稿。作者提供SutraZen_Dialogue_Codex_Handoff.zip（78事件）與封存2.zip（三張結局原圖），明確授權整合14本前後對話、結局及14階段自動城景，並提醒念守門人採新熊。現已實作，詳細[本輪說明與驗證](play/complete-journey/README.md)。latest user override：末戴面具波旬只「觀看結局」，沒有回圖；不得略過至經文，完整結局看完才回海圖／書架。原交接prompt保留供追溯，前述最新要求優先。

對話原件逐byte保存，由builder產生穩定ID adapter；僅runtime牠→他，奶奶兔與五蓋原sprite入對話。按下才ack，pending支援刷新，old ID可遷移。book bridge擋當前主線直入繞對話，14本1191原步、明確完成及複習不重複獎勵保持。結局4／5／4段字幕、頁末白字、山路最後回家箭頭、電車定格四行SA262；v3 backup保存story／pending並接受v2及legacy。城池六NPC每階外移、最終sprite在牆外；新熊全身／頭肩portrait，其他固定心聲，僅城主波旬14階段心聲。query統一journey-complete-1，reader原內容／版面不動，Seven offline builder檢查同步。

全部驗證已通過：14本1191步與14複習、67有聲逐句refresh與2無聲節點、手機橫直134狀態、最後按鍵與三圖原件、v3／v2／legacy roundtrip、15城池stagefixture與4額外viewport點按、新熊頭像5尺寸、結局Chromium7／WebKit4、整合WebKit兩尺寸4案例。591原書本／經典來源檔逐byte、14HTML僅bridge query、root共享reader與Google原件保持。延續本對話直接發布授權，exact-SHA managed Pages／正式站證據記於PR；實體iPad Safari及App封裝未測。

---

# 奶奶兔頭像與念守門熊概念稿（2026-11-29，待作者看稿）

作者要求先看新角色造型。已用image_gen產生並逐byte保存兩個獨立PNG：play/story/assets/faith-grandmother-rabbit-portrait-concept.png（1254×1254）及play/city/modules/assets/mindfulness-bear-gatekeeper-fullbody-concept.png（1024×1536），各有同名provenance記錄完整prompt、參考圖／輸出hash、alpha及原生成位置。

奶奶兔參考四不壞淨S01的隨信行白兔及現有小貓頭像畫風：淡綠衣／披肩、合十、細框金眼鏡、銀白眉與淺笑紋，偏右的半身對話頭像。熊參考八正道善行四格左上接受道歉的森林守護熊，厚棕黑毛、專注友善眼神、綠披肩、兩把城門鑰匙、圓頭木杖，全身兩臂兩足完整。輸出保留原PNG未程式裁改／去背；熊有柔和半透明筆觸邊緣，日後採用時再看實際城池合成。

本輪只出圖和保存概念資產，未接入對話registry／城池sprite、未更動正式遊戲，未發布。工作分支art/grandmother-rabbit-bear-concepts；待作者回覆造型後再決定接入。

---

# 全十四本下方經文移除多餘空行與段距（2026-11-29）

接續PR111 main `2565a51c490ee75155f5154ce77698774103c4fe`。作者指出四禪124頁下方大段空行占用有限空間，要求全面檢查。共享layout只把連續換行中多餘空白包進display:none span，第一個正常換行保留；textContent逐字保持供原經文dialog使用。跳離圖頁時拆回原text node，避免心經／總結等改版。共享CSS把圖頁#verse內段落／標題／引用／卡片的上下margin及padding歸零，隱藏連續br與空段落。14HTML僅兩個shared query改compact-scripture-1，Seven離線ZIP用原builder同步；所有book renderer／CSS／資料／原圖、進度和Google檔不動。

完整盤點1191步；Chromium59圖頁案例、23文字／心經／總結目標與4個單換行探針，原文／完整視窗／字級／行高／圖尺寸逐項比對原shared基準，八正道108四行詩不動。WebKitGTK十四本橫直28案例（實際1164×634／447×844）的raw hash與原基準一致；原三行捲讀、捲到末尾與字幕切換保持。Seven解壓離線阻擋外網測試、sourceguard590檔（337原圖、24 renderer CSS/JS）及語法／diff通過。四禪124的18段空行加卡片間距壓縮後，1164×634內容捲高1540→899，原82px三行區不變。新增獨立回歸腳本及[本輪記錄](readers/compact-scripture/README.md)。延續直接發布授權；exact-SHA managed Pages與正式站證據記於本輪PR。WebKitGTK非實體iPad Safari，App封裝未測。

---

# 四禪五蓋標字比照四念處（2026-11-29）

接續PR110 main `370ff66b77dcdec6fe62a7b4907677c933fc6d21`。作者要求四禪15頁的五蓋疊字改成四念處寫法。兩書原PNG逐byte相同，文字也同為貪欲／瞋恚／惛沉／掉悔／疑，差異在位置、字級與字體樣式。維護overlay-layout的S05改採Mindfulness S19之x/y/width：13/51/13、28/38/13、46/25/13、63/38/13、83/51/8；5cqw、left，Four renderer原生色值設#111111等價Mind的#111。僅S05 scoped CSS使用字重600、line1.2、同淡白shadow與stroke0，其他兩個場景標字保持。原builder再生book-data，data／CSS query同步mindfulness-hindrances-1；renderer、shared及字幕切換不改。

原builder與--check、原稿hash／130段時碼與131頁保持。Chromium24個public狀態逐頁14→19跨四尺寸，實測每個標字和四念處位置／框寬／字級／line-height／色彩／字重／shadow／對齊一致，無字幕或控制遮擋；另兩個合法game-review狀態完成紀錄保持；WebKitGTK兩尺寸12狀態同樣逐字對照通過。詳[本輪驗證](readers/jhana-hindrances/README.md)。延續既有直接發布授權，exact-SHA Pages／正式站結果記於PR；實體iPad Safari與App封裝未測。

---

# 全繪本字幕顯示切換與移除點圖放大（2026-11-29）

接續PR109 main `a701b2655a8365ab04cebc3fd6d3c625f663eb25`。作者要求原圖嵌字被上下字幕蓋住時可手動關閉字幕，按鍵改「打開字幕」可還原；同時關掉點圖片放大。shared在有原圖、非心經／純文字／結語頁提供切換，僅以class暫藏caption／reader-summary-caption／scripture，不改原文與renderer的hidden狀態。橫式新按鍵固定在右下經文鍵上方，已有經文／來源與地圖下角位置保持；直式置於原翻頁控制的獨立整行。狀態在開啟中的書內跨翻頁保留，重載預設字幕打開；切到純文字頁會保留正文並隱藏按鍵。圖片尺寸、教學疊字、漫畫聚焦／遮黑、正常pinch及進度規則保持。

七本原有art.onclick／Enter／Space放大段、button role／tabindex／aria-haspopup／title與zoom游標已移除；其餘滑頁與經文dialog原樣，HTML未使用的image-dialog結構暫留不提供入口。14HTML共享query與七本renderer／CSS query改subtitle-toggle-1；Seven offline由原builder同步，目錄文案改翻頁與字幕切換。來源保護確認1191步、576個內容／canonical檔及337原圖、原進度和Google保持。Chromium共84次流程／252狀態（public與review三尺寸），56旋轉、12圖片總結與126純文字目標；WebKit28流程／84狀態與Seven解壓阻擋外部網路驗證通過，source hashes前後相同。新增獨立回歸腳本。詳[本輪驗證](readers/subtitle-toggle/README.md)。延續直接發布授權；exact-SHA Pages／正式站驗證以本輪PR為準，WebKitGTK非實體iPad Safari，App封裝未測。

---

# 八正道彼岸詩改四行單欄（2026-11-29）

接續PR108 main `6cd8a69cb9fc571f84f227c175291886b8f6f9e9`。作者反映108頁左右兩組詩不易看出閱讀方向，改為由上到下四行、出處接在末行下方。DOM原四個p本來已按經句排序，本輪只調本書CSS：單欄、依內容收窄字框、橫式稍往上／右、直式上左半區，避免字框增高碰到小貓；文字／字級／原資料定位值不改。只有CSS query為shore-four-lines-1，data／JS保留shore-verse-1。

Chromium八尺寸107→110共32狀態、WebKitGTK五尺寸20狀態，實測四行同左緣且逐行往下，全部經句／出處完整，無字幕／控制遮擋、clipped／limited或詩卡碰小貓保留區。原110步、109總結、11圖、所有原文／經文／renderer／shared／進度與Google保持，sourceguard／diff通過。另game-review橫直旋轉含320px共4狀態，四行及出處順序與完成紀錄保持；WebKit最窄實際447px，較窄尺寸由Chromium覆蓋。exact-SHA Pages／live結果記於本輪PR；WebKitGTK非實體iPad Safari，App封裝未測。延續本對話直接發布授權。

---

# 十二因緣右側小貓手指修圖（2026-11-29）

接續PR107 main `1d267d64a923f4191a927629c4f8d3ba44246bff`。作者提供456D6021-6073-40DA-B85F-677F1FD2F783.zip，原PNG1679×937逐byte保存為twelve-links/assets/scene-16-corrected.png，SHA256 `37eac77c6d3c56c29a28da1ff53a08ab319d30bedfade602c82f7d0f2e4d54f2`。替換16幕／65–69頁「無明觸／明觸」右側手指多出部分；沒有再生成或裁改附件，原WebP及manifest舊entry保留。book-data六個image值與CSV五個image cell同步換新路徑，HTML只改data query為twelve-fingers-1；來源／替代關係追加於manifest。

專頁與遊戲共用該reader，沒有其他16幕衍生圖須改；HTML首圖fallback屬scene01，維持原件。本書77步、所有旁白／經文／labels、renderer／共用版面及進度保持。Chromium逐頁public／game-review兩尺寸直橫共20狀態與前後幕切換通過，全部載入附件PNG；game完成紀錄保持。sourceguard確認77步僅六個image值、CSV僅五個image cell改變，20筆舊manifest與原檔hash保持。exact-SHA Pages／正式站結果記於本輪PR。延續既有直接發布授權；本輪圖片替換未作實體iPad Safari或App測試。

---

# 四念處「觀身不淨」同場景固定位置（2026-11-29）

接續PR106 main `9aaae948983e954f4998af0a69e4f76326f55d83`。作者要求S10在一／兩行字幕間翻頁時，標字都維持兩行字幕時較低的位置。本書renderer以當前實際caption字型／寬度／padding量測31–38頁最長口白，只固定正常橫式標字，不增加可見黑底空白或縮圖；同時依實際字形避開圖內「氣流（風）」。直式與放大圖仍用原54%／6%，字級5cqw保持。只有book.js及其HTML query改stable-body-label-1，共用helper／資料／原圖／111頁及所有進度規則不改。

Chromium逐頁56狀態、WebKitGTK40狀態、合法game-review8狀態通過；另32筆與基準比對，圖片及字幕幾何保持。橫直切換／原放大圖／風字避讓／完成紀錄保持，sourceguard、原builder --check、91檔原稿hash及語法／diff通過。詳[驗證](readers/stable-body-label/README.md)。延續既有直接發布授權，exact-SHA managed Pages／正式站結果記於PR；WebKitGTK不是實體iPad Safari，App封裝未測。

---

# 八正道彼岸圖詩偈與純總結（2026-11-29）

接續PR105 main `f4393245a9d410b916fc3e28fbfef6572fccbbb2`。作者要求把109下方詩移至108彼岸圖作DOM疊字，109標題改總結，只留對照內容。reader-edits新增summaryPresentation／closingVerseOverlay，原builder從verified-sources.sa771.displayExcerpt取得完整四行與來源，僅scene12/subtitle11可見；108原MA200／口白／原圖不動。橫式上右兩段並列，直式把等捨標題與出處合進上方寬卡；原等捨僅該頁直式隱藏以免重複。新版經文對話框同時顯MA200與SA771，後者另有原經連結，重開或離頁後不殘留。

109只改title/verse/verseLabel/source，保留表格、110頁與所有書籤／完成規則；正志y14、原稿／11圖與其他書／shared／進度保持。bookCSS/JS/data三query同步shore-verse-1。Sourceguard／原builder通過；Chromium32狀態、WebKit20狀態查107→110與直橫、出處及字形避讓；合法game107→110至明確完成才新增一次，重開與回107清除附加來源皆通過。詳[驗證](readers/shore-verse/README.md)。延續直接發布授權，exact-SHA Pages／live結果記於PR；實機Safari與App未測。

---

# 四念處93／94文案與左右亮格（2026-11-29）

接續PR104 main `0660f9c1e0e7d18ecb5d426ec264d16c4d46e982`。作者指定93只談左格怒氣因緣而生、遮右；94談右格放手安住蓮花、怒氣因緣而滅、遮左。於reader-edits增加S21-P02兩段captionPageParts，沿原分號切開；builder驗證兩段拼接等於原文、段數與自動分頁相同，所以不改受保護原稿／111頁／書籤座標。S21原生local2亮左、local3亮右；92與95全亮。正常／zoom共用原focusStep，原經、圖、其餘109頁及全部scenes保持。

本書data／focus兩query改anger-pair-1，其餘shared／renderer／CSS／存檔不動。原builder與--check／91檔hash、精確sourceguard通過；Chromium26與WebKit24個normal／zoom狀態通過，含原Next92→95、三尺寸直橫及一個合法review93→94（completed不變）。詳[驗證](readers/mindfulness-anger-pair/README.md)。延續既有直接發布授權；確切Pages／正式站結果以本輪PR記錄為準，WebKitGTK非iPadSafari實機。

---

# 八正道正志原生位置下移（2026-11-29）

接續PR103 main `1fc76257192676447a8bafb0ea0dcb8f38069e24`。作者再次提供第19頁上字幕壓住正志標題的Safari截圖，本輪直接修改可維護storyboard scene3 presentation的landscape y2.5%→14%，不再只靠shared translate補位；x44.5／width41／字級和portrait y2.5維持。原builder同步book-data.js，110原生頁、全部旁白／經文／原圖／其他presentation保持；只有本書data query改intention-native-1，共用JS/CSS與其他十三本、Seven離線包、保存格式不改。

先以16%試排，實際WebP眉毛頂約31.1%／黑眼頂約35.4%，14%已能清楚避開字幕且更保留眉眼，因此採14%最終值。focused驗收逐頁12→21，同時停用automatic translate檢查原生位置；另確認直式和game-review。詳[本輪驗證](readers/intention-native/README.md)。延續既有直接發布授權，exact-SHA Pages／正式站證據記於PR；Linux WebKit不是iPadSafari實機。

---

# 漫畫逐格疊字與Safari／App畫面高度（2026-11-29）

接續PR102 main `8ba347134d16c4a8b6c6b088ffc1a4f83084185a`。作者在iPad Safari回報八正道25下排標字仍被經文遮住，補充未來App全螢幕不含瀏覽器工具列，並追加正志標字太高。當前8ba在Chromium及Linux WebKitGTK焦點重現中均能避讓，尚不能確定實機成因，不能斷言快取。這輪補強可視viewport resize／scroll、旋轉、fullscreen、字型載入與有限兩RAF複查；仍用dvh與實際DOM界線，不為App固定預留Safari高度、不裁縮原圖／禁用pinch。下排標字能裝得下時限制在自身active panel，寬標題不硬限單格；漸層底板也列入完整標字bounds，正志12–21因此稍下移，整底框距上字幕至少6px。上下正文padding尊重safe-inset，經文仍最多三行後可內捲。

改進驗收方式：完整列14本1191原生步、382漫畫步（含全亮比較頁，310步有亮格），用原Next逐步檢查，不再用layout／最長字幕代表代替下格；追加正志12–21全10步及工具列高度／全螢幕／橫直切換／21px安全區模擬。14HTML只有兩個shared query改comic-viewport-1，Seven離線ZIP由原builder同步；原資料、原圖、renderer、mask與進度格式不改。具體最終驗收見[本輪記錄](readers/comic-viewport/README.md)；exact-SHA Pages與live結果以PR交付為準。延續既有直接發佈授權；Linux WebKitGTK不是iPadSafari實機，App封裝尚未測。

---

# 網頁教學疊字避開上下字幕（2026-11-29）

接續PR101 main `c6d496efd0817bf01092839a8df14d158e353f4f`，作者要求微調被上口白／下經文蓋住的疊字。共享helper只對真被遮的教學label加個別CSS translate，依實際文字Range／contain圖框／bars和控制避讓；原資料座標、transform、字級及圖不改，未被遮的保留原位。六處窗格同欄保序，S10「觀身不淨」有氣流烙字保留區。原3行footer、固定下角／原按鍵、直式與summary／心經／zoom保持；全14HTML共享cache改label-clearance-1，Seven離線包同步。詳[實作與434代表驗收](readers/label-clearance/README.md)。99個label實例微移、原遮擋清除且新peer/control/limited皆0，2244原檔／1191步維持。延續既有直接發布授權；game及exact-SHA Pages／live結果以本輪PR交付為準，實機Safari未測。

---

# 繪本控制配置固定下角（2026-11-29）

接續PR100 main `d655581e465a4ceac466c5895113aa67a39da9ea`，作者提供六處兩種UI並選第一張：閱讀原經／回修道地圖在左下，本頁經文在右下。共享CSS直接固定這兩組bottom8／safearea，JS先將其列障礙，不再隨圖中文字重排；返回／目錄及翻頁仍在上方／中央，只許64px內局部避字，不能跨區。圖片／3行經文／原控制與內容保存均保持。14HTML僅query改stable-control-slots-1，Seven離線包同步；2244原檔／1191步保護維持。詳[實作與驗證](readers/stable-controls/README.md)。延續既有直接發布授權；focused及exact-SHA Pages／live結果以本輪PR交付為準，實機Safari未測。

---

# 圖頁經文區最多三行（2026-11-29）

接續PR99 main `fc7846cc20133bf12d01a92ef411620b921ad4dd`，作者回報六處94等長經文浮層遮太多圖，要求最多三行、超出向下滑。共用layout量實際正文line-height×3（巢狀卡片量中文譯意／blockquote），CSS限制原verse-body，經名／卡片／註記共用上限且全文內捲；短文維持自然1／2行。圖片高度、上字幕及原避字／按鍵不變，Heart／全文結語／直式flow保持。14HTML只有共享query改three-line-verse-1，Seven離線包同步；原內容／圖／1191步及保存資格保持。詳[實作與驗收](readers/three-line-scripture/README.md)，具體focused與exact-SHA Pages／正式站結果以本輪PR交付為準。延續現有直接發佈授權；實機Safari未測。

---

# 十四本繪本沉浸圖片與自適應黑底（2026-11-29）

接續PR98 main `859db1834c702c35716aa3277821d12938656cf9`，作者先核可橫式示意圖，再明確授權全面發佈；本輪以shared reader-layout.js／reader-controls.css實作，不重建原讀本或改資料。作者追加指示側隙不足應先縮按鍵而非圖片，因此橫式圖片高度只依viewport／實際框比例決定，不扣側欄；3:2／4:3圖也盡量放大，超寬文件仍用1.8框contain。實際側隙夠時保持寬按鍵，不足時改44px精簡邊緣按鍵，可輕疊圖邊，但文字內距依真按鍵界線避讓。字幕與經文1／2／n行不再吃掉圖片高度，黑底66%透明、自然高度；長正文最多40dvh後可捲讀，整個verse-body含全部經文卡／註解皆保留。原top返回、prev／next、原生select／計數、兩閱讀連結及本頁經文保留原DOM，collection返回/末頁完成的節點事件不變；只有螢幕比例本身放不下完整圖時才contain，不裁切。直式仍documentflow，移除空白三行min-height。

圖內文字若與貼邊控制相交，共用helper依可見Range／裁界只挪該控制至最近空隙，先四角再翻頁鍵且互避，圖片／字級／原標字座標不動；無碰撞時仍在原位置。安全區上下左右均計入，遊戲返回長文字換行及原生select完整44px點區另有focused驗證。

心經用同一完整框＋避開字幕的內距，fit置中／窄時右起橫捲；純文字結語、八正道總結表／八偈、安那般那長表保留完整scroll；有圖summary仍有圖，超寬文件保留contain。S10 y6／S12曲邊／新補漫畫及鹿象附件等先前核可均保持。14HTML僅共享cache改immersive-reader-1，Seven30成員離線包同步shared兩檔與readerHTML／manifest；AGENTS更新現行版型規範。1191原步驟、口白／經文／原圖與所有保存／資格不改。詳[實作與窄版限制](readers/immersive/README.md)。跨14本一般圖、特殊文字與遊戲整合驗證及exact-SHA Pages／live結果以本輪PR交付為準；實機iPhone／iPad Safari未測。

---

# 四念處漫畫補聚焦與鹿象僧人替圖（2026-11-28）

接續PR97 main `fd810c9064179fb9f46ab8dc0b4f702d4e671746`，作者核定移除87–88頁可見「承接上一幕」註記，保留原87旁白／Q13／raw relation，正常與經文對話框皆只顯經名＋原經，與86相同；S18跨幕補充標示保持。四念處25幕原圖逐一視檢，漫畫依現有字幕指涉補遮黑；同頁同時講多格或總覽維持全亮，不拆原文／改頁碼。原段不足以區分但原分頁已分開的S11與S21採local-page selector，其餘維持paragraph selector；正常／放大同一映射。詳現行layout-audit與panel-focus-data，原111page、91hash、S10 y6／既有S12藤蔓曲邊及他稱謂保持。

附件封存.zip兩PNG逐位元匯入四不壞淨approved-replacements/2026-11-28-monk-limbs：274BF…用於S06第56–69頁、315A…用於S08／END第83–94頁；兩圖鹿象僧人改為兩腳站姿，六念圖原六木牌保留。由既有image-assignments／replacement-assets與原builder套用，95頁／scenes／字幕／原經／overlay與其他原圖不改；ZIP／新圖／舊圖SHA與對應詳該目錄README/provenance。僅兩書本地資料／renderer／CSS／focus queries comic-review-1，共享helper／layout、其餘12書、遊戲保存資格與SEO／Google保持。focused漫畫／註記與替圖驗收、exact-SHA Pages／live結果以PR交付為準；沿既有直接發布授權交付，實機Safari未測。

---

# 四念處三格漫畫遮黑（2026-11-28）

接續PR96 main `996e98ff26a6872e496baaaf5f2579978d0370a0`，作者要求S12三格漫畫加遮黑。第44–45頁亮左格、第46–47頁亮中格、第48–49頁亮右格；依原paragraphNumber的1／2／3／4映射left／middle／middle／right，避免字幕拆頁改錯焦點，未提前把第47頁「觀受是苦」跳右格。新增本書panel-focus-data.js、renderer一般／放大接既有picture-panel-focus helper；局部CSS三個polygon依原藤蔓曲邊共用邊界，其餘兩格沿用76%暗色。非S12正常／放大均清除遮罩，原圖不裁切。只本書CSS／renderer／focus data cache改three-panel-1，data仍body-label-1、全部111page與原稿／經文／原圖、91hash、S10 y6／他稱謂、shared helper／layout及其餘13書／保存資格保持。focused手機直橫與寬屏／review／zoom、exact-SHA Pages／live結果以PR交付為準；沿既有直接發佈授權交付，實機Safari未測。

---

# 四念處「觀身不淨」上移（2026-11-28）

接續PR95 main `d8220d75900989ecf5625da4eb8c1ab11fb95a50`，作者回報第31頁「觀身不淨」遮住原圖「氣流（風）」。S10同圖第31–38頁的標字y由13%上移至6%，原x54／width30／字級5cqw、顏色與左排不變，正常圖框與放大圖共用位置。原README／storyboard受91檔SPLIT_MANIFEST保護，故在現行reader-edits記錄單標字位置覆寫，由原builder套用，原件與hash不改；layout-audit記現行座標，僅單書data cache改body-label-1。runtime只S10此y不同，111pages、原稿／經文／原圖、他稱謂、renderer／CSS／共享布局、進度與先前八正道110頁合併保持。原產生器與hash檢查通過；手機直橫／寬屏及game-review focused驗收、exact-SHA Pages／live結果以PR交付為準。沿既有直接發布授權交付，實機Safari未測。

---

# 八正道總結109／110合併（2026-11-28）

接續已發布PR94 main `7eb0dcb4a000f144c3ba80f79482c861c017f677`，原109／110兩頁上方各四句偈頌移除，保留一份原總結表及下方完整771經八句，合成109；原111後記移至110。reader-edits新增展示合併、builder先驗原110段再合併，原handoff／storyboard／經文／圖不改，原前108頁及原後記逐物件保持；renderer空口白隱藏caption。已核可由戒生定／他稱謂／共用布局及其他十三本保留。

collection仍version1／同key，新增positionsRevision2，缺標記才把舊zero-based109→108、110→109；native session改.v2且僅缺新key才讀舊值。純validator共用local／session／event／v1 raw／v2 journey備份，當前110頁與新URL collectionPageVersion2保持冪等，不改既有completed或資格、明確末頁完成。bridge混載舊111資料僅refresh一次，仍錯版禁止寫入／完成並提供可讀重試。全遊戲module鏈與十四本bridge同summary-merge-1，game原產生器及Seven離線包同步保持。

獨立真store21case與UI6context通過，涵蓋書籤reload、備份二次validate、其他書與歷史非順序完成、quota baseRaw、真雙tab事件、summary不能完成而afterword需明確按完成，0JS／HTTP錯誤。另真兩分頁拒刪session故障揭露既有event吞錯會在外部reset後復活舊fallback；最小修復沿reset以當下state/baseRaw覆寫並保留unavailable提示，before失敗／after通過。詳[實作與遷移邊界](readers/eightfold-summary/README.md)。沿既有發布授權經PR及exact-SHA Pages／live驗收交付；精確結果以PR為準，實機Safari未測。

---

# 八正道安睡格補「由戒生定」（2026-11-28）

接續 PR93 main `a0684724b18bc370aaec09f11cb6a0c78a877deb`，作者要求第44頁右下安睡格補「由戒生定」，呼應惡行四格右下「心不定」。在可調整的storyboard.scene6.presentation新增right-action-calm，subtitle5–8／第44–47頁顯示；沿用舊心不定x55/y90/width39、portrait y88及同字級／soft底色，不加到其他格或前四段。原builder直接支援，無須擴reader-edits／renderer／CSS；重新產生book-data.js，單書資料快取precepts-calm-1，疊字布局文件同步。原字幕、原經／出處、圖片、焦點、111頁、既有他稱謂與主線保存保持；來源及runtime僅scene6展示metadata不同。5個focused public／review／寬屏代表驗收通過，精確Pages／live結果以PR交付為準；實機Safari未測，沿既有直接發布授權處理。

---

# 擬人稱謂統一與六處車站置中（2026-11-28）

接續 PR92 main `f9d4788402de8ba2f31af2c52fe339b0220ac7f0`，作者要求遊戲／繪本擬人角色統一用「他／他們」，並在同輪追加六處第106頁站名置中。全現行玩家文字清查，原有用字出現在遊戲疑退場1字、八正道12字、四念處2字（同旁白在scene與page重複）、六處6字（3旁白＋3noscript），合計21個runtime字元；統一後所有十四本及遊戲的現行文字都已符合新稱謂。六處原耳識上移與先前舍利弗／阿難弟子稱謂保留。

八正道／四念處的原handoff及原經保留，分別新增reader-edits.json，原builder只對白話旁白套用現行稱謂規則；重建runtime嚴格等於舊資料僅替換稱謂，兩書各111頁不變。現行電車劇本表同步，歷史QA／原始轉錄仍作原件保存。AGENTS記錄後續角色稱謂規則。所有原經／出處／原圖／頁碼／資格與保存格式保持。

六處車站同圖第106–110頁的眼站／耳站／鼻站／身站依原圖牌面中心對齊，runtime及noscript同步，字級保持；只修改標字位置，原圖及先前耳識23%位置不變。入口／回程import鏈統一character-pronouns-1，八正道與四念處資料快取同步；game由共用shell產生，Seven離線ZIP重建仍相同。生成與精確範圍檢查通過；focused版面／正式Pages與live結果以本輪PR交付為準。實機Safari未測，沿作者既有直接更新發布授權處理。

---

# 六處耳識標字上移（2026-11-28）

接續 PR91 main `073547e722d108bda553208c58a1b423a17ad685`，作者回報六處第35頁「耳識」蓋住小貓眼睛。維護來源是單檔six-senses/book/index.html；同一耳處老師四格圖第32–35頁的耳識中心y由28%上移至23%，x16%與字級4.4cqw保持，落在白色大腦附近。四處inline overlay及四處noscript fallback同步，不改其他標字、聚焦、原圖、口白／經文／出處、115頁頁碼或存檔與資格。沒有獨立六處產生器／docs原稿需重建，也沒有外部資料script需要更新快取。focused版面及精確Pages／live驗收以本輪PR交付為準，實機Safari未測。沿既有直接更新發布授權處理。

---

# 舍利弗／阿難補充弟子稱謂（2026-11-27）

接續 PR90 main `736867cce7585f25bd4e9e6e90aacd08244b136e`，作者要求兩處補稱謂：四聖諦第1頁為「佛陀的弟子舍利弗曾說……」，安那般那第76頁／S08-P05為「另外佛陀的弟子阿難也說明了……」。前者直接維護scenes.js並同步HTML原殘留「佛陀曾說」的靜態口白；後者更新reader-edits.json後用原產生器重建。兩本資料快取disciple-names-1，遊戲與公開讀本共用，頁碼29／119及場景邊界保持。原經、出處、圖、其餘口白、共用版面與進度／資格不變，原交接封存不改。原產生器--check與兩份JS語法通過；focused public／game-review版面驗收及精確Pages／live結果以本輪PR交付為準，實機Safari未測。沿既有直接更新發布授權處理。

---

# 波旬蒙面頭像與城池全身圖（2026-11-26）

從已發布 PR89／main `e05cad72747769adbbd9ed4a713c6a237ed353f4` 建立 `feat/mara-masked-art`。作者核可蒙面／揭面四張預覽並授權更新發布。runtime只用蒙面前版，紫色戲面具戴臉、紫兜帽與小蝙蝠翼；揭面後兩圖只保存，不新增揭面事件或因十四本完成先換圖。

STORY_ACTORS.mara改新頭像，城池點波旬同用新img；其他角色維持sprite。全身換新PNG與正確viewBox／manifest，原位置、width110、漂浮／減動畫CSS、角色ID／台詞不動。四PNG逐位元匯入，無程式圖片編輯；原概念稿與來源保留。新版主線仍不插回舊mara-watches，只保留該scene共享頭像可用。

cache mara-mask-1保持active單例import鏈；14HTML僅bridge query，原讀本／經文／layout／進度與資格、備份格式／SEO／Google不變。game由共享shell產生，30成員Seven ZIP重建仍相同。詳[實作與素材](play/mara-mask/README.md)、[focused驗證](previews/mara-mask/README.md)。獨立完成紀錄fixture與元件場景預覽會分別標明，沒有宣稱真讀完14本。沿作者本輪更新授權經PR合併與精確Pages／live驗證，發行結果以PR交付為準；實機Safari未測。

---

# 終幕文字選單與寬版字幕縮減留白（2026-11-25）

環境已恢復讀寫，從PR88 main `a079a9191425e18b24dfd9371f52e91532802158`建`fix/dialogue-buttons-reader-space`，接續兩項先前未做的待辦。終幕移除X改「回到地圖／閱讀下一關」，中間mandatory／精確checkpoint續幕維持。首本尾幕同時顯示原新增地景、城池模組與本數通知，Map直接自由探索，Read經原currentBook/openReader資格與書籤判斷直入五陰；不新增完成或重發獎。其他完成通知同兩選項，all14保留結語且Map不自動彈結語；replay唯讀終幕只回地圖。

共享reader-layout原固定3行改為寬度／capFont統一2或3：`scene.clientWidth < 36 * capFont + 168 ? 3 : 2`，同viewport各書頁一致，短句不逐頁縮圖。14本量測一般寬版／844橫式可2行，667×375及800×600真需3；極窄仍可捲全文。原字級、完整圖與聚焦、portrait自然flow、Heart置中/右起與結語欄位保持，shared CSS未改。

遊戲cache dialogue-two-1／reader layout reader-two-1、14HTML僅兩query、產生器game與30成員Seven ZIP同步；ZIP只有shared JS和其HTML query不同。原書JS/CSS/CSV、原圖與台詞／經文、核心資格／完成與保存schema、SEO／Google保持。Pages legacy main:/，QA排除共32。詳[實作與邊界](play/dialogue-reader-space/README.md)、[focused驗證](previews/dialogue-reader-space/README.md)。沿既有直接發布授權，精確PR／SHA／Pages／live以交付紀錄為準；實機Safari未測。

---

# 主線對話逐段確認／終幕X自由探索（2026-11-25）

從PR87 main `ea6dafa701670caffb5cd4e4ee4b9df05d4ff467`建`fix/mandatory-mainline-dialogue`。原疑幕與五陰入口顯示即seen，重整可整段消失；作者要求主線不能用回海圖略過，再追加終幕右上X可關，避免不能探索。最終規則：中間只有接著看、無X／略過，Escape及底nav／主閱讀／地標／工具不能繞；最後X/Escape ack回海圖不開書、不計完成，或按進去看看入書。X後終幕seen＋無pending所以正常自由探索且不再重彈。首本尾幕X／Next仍至原城景通知；唯讀replay可各幕自由回海圖。

新增純呈現pending store保存目前sceneId/context，normal show寫checkpoint、Next覆寫、terminal ack清；genericclose及replay不清。保留舊seen schema／首本receipt與cutoff，恢復先過原完成、資格與書籤門檻再精確當幕；同台詞的first-completion context不能丟。reset／restore清pending，local/session quota recovery有baseRaw與null tombstone，壞值不影響reading。歷史合法bookmark0／已完成優先，無pending才用舊seen補未讀段。

cache mandatory-dialogue-1與14本bridge query及game產生檔同步。原台詞／IDs／graph、reading/store／route政策URI、14本原稿／圖／shared reader版面、合法完成／頁碼、備份schema、SEO／Google與30成員Seven離線包保持。Pages legacy main:/及原電車圖不改，QA排除共31。詳[實作](play/mandatory-dialogue/README.md)、[重現及focused驗證](previews/mandatory-dialogue/README.md)。沿既有直接發布授權，正式PR／merge SHA／Pages／live交付證據以新PR為準；實機iPhone／iPad Safari未測。

---

# 清除後電車啟動與接著看／進去看看（2026-11-25）

從已發布PR86／main `dd480b67959e90adc50f2bb8e0c2b1f80197d8f2`建分支`fix/train-zero-completion-start`。實按Settings清除重現：reading與receipt清掉，但active海圖的reset事件立即寫arrival seen；舊電車資格又排除seen／任何bookmark，所以回首頁Start也沒有電車。不是原圖遺失或store雙單例。

電車資格改只看completed為0，每次首頁Start／Continue完整兩段；僅`#opening`中途重整且首段已看、末段未看才續第二段。Settings清除成功回主選單，reset事件不開arrival／不寫seen；失敗保留status與memory/session，避免跳頁丟暫存。作者首頁reset仍原prologue。讀本／城池／書架正常回海圖仍不重插片，歷史完成與頁碼不重置。對話所有中間scene強制「接著看」，真enter-book末段「進去看看」；completion context末段仍接著看至通知，replay末段回到海圖。原作者台詞／ID／graph均不改。

快取train-reset-1及14本bridge query、game產生檔同步；reading/store／route資格URI、原讀本／原圖／shared layout、備份與存檔schema、SEO／Google及30成員離線包保持。Pages維持legacy main:/，QA新增一個排除目錄共30。詳[實作](play/train-zero/README.md)及[重現／驗證](previews/train-zero/README.md)。沿既有直接發布授權以新PR合併及精確SHA Pages／live交付為準。實機iPhone／iPad Safari未測。

---

# 電車上捲字幕與四聖諦至五陰劇本（2026-11-25）

從已發布PR85／main `c6dcee91a535f8a2649886c34b86f781d21708fa` 建立乾淨分支`feat/train-opening-story`。作者12列新版劇本串接群貓三段字幕→選單→電車心聲→法輪遺跡／疑→原生四聖諦→四段讀後尾聲→新增城景通知→五陰湖。開始／繼續與設定按鈕永久2px白框，plain片頭提示無框。作者隨後補原ZIP並指定電車也用上捲字幕、進地圖才頭像對話；已按最新要求實作，先前缺圖／待原件狀態已解除。

完整原ZIP保存於`docs/play/train-opening/source/`；其中PNG1672×941逐位元匯入runtime，無重繪或重新編碼。`assets.json`記錄來源／runtime SHA，ready=true；預設asset gate比對原件、CRC、尺寸與URL通過。電車兩段連續跑完可自然轉場，或點背景／白字提示略過；reduced motion提供靜態捲讀。第一段完全捲過後記既有seen以便重整續第二段；重播不改reading／story／receipt。對話只在地圖上出現。

Phase A保留早期缺圖介面的流程證據：真四聖諦0–28，末頁明確完成才寫1本，4段尾聲先於原新增模組通知，接城池／Five0–3；6個歷史fixture含0書籤、已讀與seen保持。Phase B重新驗真正原圖與最終crawl六尺寸、自然結束／略過、載入錯誤與重試、重整續播／唯讀重播。原7個story IDs含Mara保留，新增train兩ID與doubt-escapes；新版主線依最新劇本不走Mara，舊資料仍有效。

active story/resetJourney cache同為train-opening-1以保單例，中央reading store／route policy URI和內容不改。14書HTML僅bridge query，1192步原生稿／經文／圖片／共享layout與已合併校訂、Google／SEO及30成員Seven離線ZIP保持。source shell與game產生檔同步，Pages維持legacy main:/，QA排除29目錄。詳[實作與素材](play/train-opening/README.md)、[驗證及代表截圖](previews/train-opening/README.md)。沿既有直接發布授權，精確PR／merge SHA／Pages及live證據以本輪PR交付為準。手機平板為Chromium模擬，實機iPhone／iPad Safari未測。

---

# 橫書純文字頁寬版置中／窄版靠左（2026-11-24）

接續已發布PR84／main `8f91fd461db03fc3c43920134af315bae75181c4`，在乾淨分支 `fix/horizontal-text-centering` 處理作者五陰片頭示例及十四本橫排純文字頁。共享CSS僅對 `reader-framed-ending` 的全寬scene加入單一fit-content受限grid欄；標題、口白、總結／表格及引文共用一欄，段內仍左排。寬且有足夠高度的視窗置中，手機直式／短橫式保持左起；橫式scene的scrollport在底部固定列上方結束、page維持深色背景，直式保留原自然文件捲動及頁尾空間；不把直式正文中途經過固定底列後方但可上移讀完的既有行為誤報成本輪新回歸。心經不在此class，維持可容納時置中、窄框最右起讀與原生橫捲。

唯讀名冊確認十四本18個橫書純文字步驟（含五陰／六處片頭、八正道表格、安那般那長總結等）；不是全1192步重新改稿。只改共享CSS及14本CSS快取 `text-center-1`，reader-layout.js、各書原生JS／CSS／資料／插畫與完成資格／書籤全保持，十二因緣44–45最新核定稿亦保留。七覺支30成員離線包同步共享CSS與HTML快取，Pages legacy main:/保持，QA排除共28目錄。 最終CSS的18候選×6尺寸共108組通過，36個基準字級／原文比對、16遊戲代表與8重整、2心經及2一般圖框回歸通過，0JS／同源HTTP；所有候選標題與尾字可達。

詳[設計與保護範圍](readers/horizontal-text/README.md)、[候選名冊／驗證截圖](previews/horizontal-text/README.md)。沿用作者更新發布授權，經PR與精確merge SHA之Pages／live驗收後交付；實際驗證及發布狀態以該PR交付為準，實機iPhone／iPad Safari未測。

---

# 十二因緣44–45頁手機譬喻核可改稿（2026-11-24）

接續已發布PR83／main `3d0699a9958908cae0e667014e3bf4bb65466f79`，於乾淨分支 `fix/twelve-phone-narration` 實作。作者核可前一輪討論的兩頁新版旁白，移除識／名色括號分類及「前一刻名色行為產生前一刻識」，改為依眼與畫面生起看見的識、感到愉快而想繼續看、手指滑動及獼猴攀枝的比喻。同步runtime的scene／page文字與維護CSV；封存原件、SA289經文／來源、插圖、遮罩、頁碼／步數與書籤不變。先前這兩頁「待核定」紀錄至此被新核准取代，八正道69頁及其餘未核可建議仍不改。

僅該書HTML更新資料快取 `twelve-phone-1`，共享字幕／圖框維持已發布 `approved-copy-1`；公開及遊戲共用同一讀本。詳[精確新舊文與維護](readers/twelve-phone/README.md)、[驗證及代表截圖](previews/twelve-phone/README.md)。QA排除新增一處，共27處，Pages維持legacy main:/。 本輪public／ordered／review×6尺寸共18組原生43→44→45→46、45重整、書籤／完成數、回書架／海圖、引文彈窗與圖框／文字避讓皆通過，JS／同源HTTP錯誤0；精確資料差異與15核心檔／21原插畫保護通過。沿用作者更新發布授權，經PR及精確merge SHA之Pages／live驗收後交付；發布狀態與驗證結果以PR交付紀錄為準，實機iPhone／iPad Safari未測。

---

# 核可出處／人物校訂與十四本三行口白（2026-11-24）

從已發布PR80／main `a238a0fb549966ac0510b5b89f18b913c8ec40b6` 建立`fix/approved-reader-copy`，初始乾淨。作者核可五陰7–9頁SA41、43頁完整未來識句；四不壞淨85頁訶梨聚落主長者、四聖諦1頁舍利弗、安那般那76頁阿難。Five新41經來源卡／CSV同步；Purities editorial-corrections及Anapana reader-edits可重建，原storyboard/archive保留。八正道69與十二44–45及其餘未核定稿件不改。原稽核PR81與五城試版PR82仍獨立，未帶入本輪。

作者44頁圖問題為三個硬行碰兩行帶，文字原可捲但初始被截；shared橫式p改自然換行，帶固定預留三行＋段距，各頁圖高仍固定，portrait原flow不變。全14本1192步×6尺寸84組7152樣本PASS，1916尺寸1192步完整原生Next，其餘逐狀態幾何；真稿標準橫式自然wrap後4684個樣本為1–2行、另2342直式flow，無初始裁字／永久clamp。獨立兩個DOM三行邊界fixture通過，不混作原稿；185最長外層代表及四念處8行總結真wheel/rotate/reload通過，圖高spread0px。Focusedpublic/game核可內容／41新卡往返／43→44、心經與結語、回程書籤皆通過，0JS／同源HTTP。實機Safari未測。

approved-copy-1更新14共享載入與遊戲回程、三本外部資料稿，generator同步game。原圖／其餘原稿／完成資格與存檔／首頁心智圖／SEO15／Google保留；離線ZIP30成員6668560bytes同步共享檔，原圖原稿原生書JS位元保持、CRC通過。Pages legacy main:/不改，QA排除26目錄。詳[實作與校訂範圍](readers/approved-copy/README.md)、[全量與focused驗證／截圖](previews/approved-reader-copy/README.md)。依作者既有更新發布授權經獨立PR；正式SHA／Pages／live結果以交付留言為準。

---

# 心經適配置中與深色口白（2026-11-24）

從 PR79 已發布 main `47e4b6ef5c7f51c9aba4766c6bc25eaa790cc239` 建立 `fix/reader-dark-heart-center`，初始乾淨。作者要求心經依版面左右置中、十四本公開／遊戲字幕深色一致；追加小版面應保留最右起讀。心經標題＋原經以真實不伸縮的子元素寬度判定，放得下才 center，超出則原 RTL flex-start／橫向捲讀；字級、直書、紅色重點與圖框保持。共用字幕及結語底色 #1e1e1e、淺字 #fffdf8，原 metadata、圖內標字與原經金／紅字不改。

快取 dark-heart-1，同步十四 HTML／遊戲產生檔與讀本回程，入口無白框 entry-no-frame-1 保留。七覺支離線 ZIP／manifest 同步30成員，其他原稿／圖片／讀本程式／保存／SEO／Google保護；Pages main:/ 不改，QA 排除25目錄。詳[實作](readers/dark-heart/README.md)與[驗證截圖](previews/reader-dark-heart/README.md)。檢查實際 glyph 與盒尺寸避免空盒假置中；實機 Safari 未測。沿本輪持續發布授權經 PR，精確 SHA／Pages／live 以交付留言為準。

驗證通過48組心經配置（156個原生逐段量測）及168組十四本口白配置（552代表樣本）；615檔保護、ZIP30成員CRC／原稿位元比對、JS語法、產生器與SEO15通過。手機／平板為Chromium模擬。

---

# 入口移除焦點外框（2026-11-24）

從已發布 PR78 `39ae4b24a40bcda483e2f443aa3676732ff93372` 建立 `fix/entry-no-focus-frame`，起始乾淨。作者要求入口進入選單沒有白框；來源是自動 focus 的 outline，非按鈕 border。僅取消片頭提示與標題開始／繼續按鈕的 focus-visible 外框，改以文字底線保留鍵盤提示。其他頁面焦點與所有點擊／鍵盤／略過防穿透、存檔及讀本不改。entry-no-frame-1 僅更新入口 CSS／載入鏈，產生器同步，Pages main:/ 不變。手機直橫式／桌面 Chromium 初始焦點無外框，Enter／Space／點選與進入地圖均驗證通過；實機 Safari 未測。沿作者持續發布授權經 PR，精確 SHA／Pages／正式站以交付留言為準。

---

# 十四本等高圖框、心經對齊與入口樣式（2026-11-23）

從已發布 PR77 `3a72b2e33a086714ce30cd80fbebb3ab641d0dc3` 建立 `fix/reader-stable-artwork`，起始乾淨、origin 正確。作者要求縮短回書架標籤、避開各選單、遊戲與道品網頁的十四本圖片同高、序章白字無框與開始／繼續深底淺青字；追加心經框及結語／總結的上方口白對齊。

共用 reader-layout 擴及十四本，reader-controls 新規則以獨立變數固定橫式兩行口白與原經帶，按實際控制項及安全區留白；直式文字自然流動，圖片保持共同高度。自然比例框保留疊字、巢狀六處 art-layer 與遮罩。超寬 related 資料圖以共用畫布 contain 留白。心經用同框與固定上方口白，保留直書／強調／橫向捲動；文字後記與總結從一致上緣開始，段落表格完整可捲。額外圖外提示與窄橫式總結借用口白捲動區，不再縮圖。五陰窄直式長總結移至固定圖框後自然流動，防止覆蓋原經入口；寬版恢復圖內總結。

catalog 只將「回收集書架」改「回到書架」，bridge 只改介面資料／CSS／回程快取；存檔、閱讀資格、完成與原稿不變。開始按鈕局部深底青字，片頭提示透明白字，操作與原片頭文本不改。十四 HTML 只加共用 script／快取與五陰六處版面 metadata，原圖片、經文、口白及聚焦資料保護；離線七覺支產生器補共用 JS，現成 ZIP／manifest 同步重建（30檔），原插圖與內容資料保護。

快取 stable-art-1，遊戲來源與產生器同步，原首頁／心智圖／SEO15／Google 保持，Pages main:/ 不改，QA 排除24目錄。詳[本輪實作](readers/stable-artwork/README.md)、[素材比例稽核](readers/stable-artwork/ratios-audit.json)及[驗證截圖](previews/reader-stable-artwork/README.md)。實際原圖多為約16:9與3:2，4:3支援依 fitting 驗，不冒稱原圖4:3。實機 Safari 未測；依持續發布授權經新 PR，精確 SHA／Pages／正式站證據以交付紀錄為準。

---

# 精簡全景控制、書架修正與對話內完成通知（2026-11-23）

從已發布 PR76 `d82f68533f595db032c8a787a1a2c5606a53fb2f` 建立 `fix/game-simple-panels`，初始乾淨、origin 正確。作者要求移除海圖／城池全景、書架捲動不重影、設定返回遊戲開始、刪右上略過開場，並將城景來源縮為經名加對應經文。追加要求移除「看閱讀回饋」，新增城景與本數直接接在對話腳本末段。

海圖／城池保留拖曳縮放；舊全景快照自動回探索，無返回全景控制。書架只有 stage 單層插畫，外層純色、書本層透明，左右滿寬。設定以 screen=title 回主選單、不重播／重置；片頭只留底部按鍵與原動畫背景點擊。城景彈窗只剩簡短經名／引文／X，創作模組與覺支夥伴不掛 SN35.245。作者指定廣場字句與可讀 SC 版本的差異，已如實記錄來源稽核，不改原經封存。

首本原心得→疑→波旬→五陰湖全文不變，統一「接著看」、不顯示回饋按鍵；最後由同一小貓對話直接通知城景自動新增與本數，分流「前往下一站」／「前往城池看看」。其他書共用通知。最終通知用 completed URL 恢復、經已讀檢查且不寫完成；選擇／Escape／重置還原清 URL，沒有新增存檔或 scene ID。原末頁完成、receipt、資格、reading/story/city store 與備份形狀維持。

快取 simple-ui-1，十四 HTML 只更新 bridge query、bridge 只改回程 query；原正文／經文／圖片／操作、首頁心智圖／SEO15／Google 保護。產生器同步，Pages main:/ 不改，QA 排除23目錄。詳[本輪交接](play/game-simple-ui/README.md)、[來源核對](play/game-simple-ui/source-audit.json)與[實際驗證](previews/game-simple-ui/README.md)。實機 Safari 未測；沿既有授權經新 PR 發布，精確 merge SHA／Pages／正式站證據以 PR 交付為準。

---

# 波旬左上、移除汗滴與滿版書架（2026-11-23）

從已發布main `a9ee6ae8fda9e1ec01822aa013ad85bcdf551f3a` 建立 `fix/game-city-shelf-framing`，初始乾淨、origin正確。作者指定波旬移左上以保留朝右視線、去城主汗，書架左右如城池鋪滿。scene僅改波旬early(500,130)/guardian後(250,230)，移除汗DOM/is-calm/CSS/keyframes；原圖、微晃、點角色X、來源與全景返回不變。

書架stage無外距、case無maxwidth／圓角邊框，原圖襯底滿寬；保留桌面4欄／手機2欄、獨立垂直捲動與底dock，最後一冊仍可達。十四卡／原封面／鎖定／複習資格不改，沒有強塞整書架進100vh。

入口／導覽／回程cacheframing-1，scene與SVG縮圖共用新版模組；原city store/catalog/text/journey與collection/story保持原單例URL與字節。14HTML僅bridge query，bridge僅回程query，generator同步。原站經文／圖片／正文／操作／SEO15／Google保護，Pages main:/維持，QA排除22目錄。詳[呈現調整](play/game-framing/README.md)與[實際驗證](previews/game-framing/README.md)；本輪針對視覺、滾動、複習與保存風險檢查，不為未變更reading重走29。實機Safari未測，沿既有授權發布，精確merge SHA／Pages／live結果以新PR交付為準。

---

# 自動新增城景與精簡城池（2026-11-23）

從已發布main `1ba30cfb016ed6affaefe1a62ee6ae9d1678efd9` 建立 `feat/game-auto-city`，起始乾淨、origin正確。作者改為讀完自動新增，不要長輩手動安置；追加要求完成通知邀請回城。原末頁完成／四段尾聲／閱讀資格保留，通知明寫城池自動新增並提供「前往城池看看」／繼續下一站。

模組原圖與拆分保留，get純由合法completed＋原source前置推導，空／舊安置清單不影響畫面，不造未讀城景；canPlace false、舊API無寫入。city v1/v2旅程備份相容，restore reading即可重建。僅點角色保存對話呈現紀錄，進城不自動開對話。移除上排選項、安置列／＋／計數與大底部文案，繼續閱讀移共用dock，城景滿窗。右上全景圖示、左上back精確恢復，legacy無snapshot回廣場。對話姓名去心想、只有X/Escape；景物來源右上X，非canonical來源label明確。六覺支夥伴各有短創作回應，不冒充原經；garden點擊層高於透明城界而低於其他建物角色。

新city store/import鏈統一auto-city-1；原story/collection/receipt/eligibility與原圖／文字／經文／操作／SEO15／Google保持。14HTML僅bridge query，generator同步，Pages main:/不變，QA排除21目錄。詳[說明與保存格式](play/game-auto-city/README.md)及[實際驗證](previews/game-auto-city/README.md)。真first29與fixture／最後targeted分開；實機Safari未測。延續作者本輪發布授權，新PR交付需核精確merge SHA、Pages成功與正式站結果。

---

# 四聖諦過場先於城池／下一站（2026-11-23）

從已發布main `2720747323f4d3a05474bf0c2919ac5332810cb2` 建立 `fix/game-outro-before-next-station`，起始乾淨、origin正確。作者回報先安置法輪碼頭後才出現四聖諦接五陰對話。本輪把正常首次完成改成心得→疑退場→波旬→五陰短句→原取得面板，再分流城池或下一站；尾幕CTA回取得面板而非直接讀five。

dialogue新增記憶體completion context，沿片段傳遞；cutoff延至尾幕確認／略過，重整可接回尾幕。前段略過仍先顯示尾幕，正常底列／地標不能繞過；設定與reset保留。舊Mara／退場已看但尾幕未看且five完全無書籤的存檔可補尾；已有five position（含0）／已看／已讀不強插。工具replay包含尾幕、唯讀。原receipt/末頁驗證、completed／資格、城池配置與備份schema都不改。

cache互返outro-order-1，原story store仍mara-1單例。14HTML僅bridge query；原經文／口白／圖片／操作、首頁32節點／14書架、SEO15與Google保護。生成來源與game同步，main:/未改，QA排除20目錄。詳[修正說明](play/game-outro-order/README.md)及[實際驗證](previews/game-outro-order/README.md)；真實閱讀與fixture分開，實機Safari未測。依既有授權發布，精確merge SHA／Pages／正式站結果以新PR交付為準。

---

# 模組城池、五蓋偽動畫與心聲（2026-11-23）

從已發布main `6bb59a61d5d045b87102989532a55dc814eafa42` 建立 `feat/game-modular-city`，初始乾淨、origin正確。作者本輪明確授權將前輪模組清單寫成程式，加五蓋圓球搖擺、全身波旬、識城主汗滴及心想，並可發布。城池改為新彩繪草地＋獨立模組；第一本完成先有免費四大花園與識，讀本取得14模組，點卡/拖到＋/自動安置，舊已讀不等於已安置、不要求重讀，不影響原閱讀資格。

city.v1保存placedIds/thoughtSeenIds，local/session基界線備援、missingprereq保留而不補讀；同一念守門人延續七覺支，另六夥伴。五蓋−3°～＋3°、波旬浮動及城主汗滴，減動態停止；心聲以屏幕文字可切換。原故事Mara頭像保護，新城景使用完整空手全身版。SN35.245六門／四大／識／念／雙使／消息涅槃／道路及SA1175差異仍可查，其他回饋為教材延伸。

journey-save統一設定與作者重置，v2備份含原reading v1＋city v1，先驗全部才寫；舊v1還原清city避免跨檔佈置。重置/還原關舊OS/來源與選擇，保留其他站點鍵，無localStorage.clear。快取互返modular-city-1，14HTML僅既有bridge query，原站正文/經文/圖片/操作/SEO/Google、原collection/route資格/receipt/相機/source原件不改；入口產生器同步，main:/部署來源不變，QA排除十九目錄。

完整一鍵驗證通過：真first29／原Mara→免費底盤→手放碼頭→reload→五陰0–3與配置續存；歷史3／7／14、滑列與觸控拖放、五尺寸心聲／鏡頭、v2／舊v1備份還原、兩reset、quota／404重試及實測搖擺／汗滴皆通過。原站32節點／14書架與3裸讀本回歸、615檔保護／產生器／15頁SEO通過，零JS／同源HTTP錯誤。

詳[本輪交接](play/game-modular-city/README.md)、[實測與截圖](previews/game-modular-city/README.md)及play/city/modules/ART.md。實際閱讀與隔離fixture分開記錄，實機Safari未測；固定槽位尚無任意搬移/拆除或逐幀走路。依授權經新PR發布，精確merge SHA／Pages／正式站與固定SHA ZIP以PR交付為準。Notion無連接器，待原對話補記。

---

# 波旬首次出場與中斷續看（2026-11-23）

本輪從已發布main `71de5285bef079f515abcc44577eb50a4aa8cea3` 建立 `feat/game-mara-observer`，起始乾淨、origin正確。依作者本輪森林附圖右上波旬製作透明右向頭像：紫金斗篷、紅橘小角、兩琥珀棕眼、帽額金飾與雙翼保留，手持橘貓面具移除，不重畫原書。PNG與imagegen最終原件相同，來源/hash見play/story/assets/MARA.md。

新mara-watches接在小貓說疑問號減少／退去之後，台詞為「站在遠方觀看的波旬心想：『可惡，小貓好像慢慢開始破除五蓋了……』」，再原完成回饋→五陰湖口白／讀本。波旬心想屬故事，不增設能力、完成或修證判定。以既有doubt-recedes結束標記延後至新幕確認，支援疑退場／波旬頁重整續看，又讓舊已完成過場的存檔不被強插新劇情。略過可回原回饋，工具重看唯讀，作者重置清新scene。存檔schema、資格、完成、原receipt與相機不改。

實測first29原生按鍵→疑退場→波旬頁重整恢復→原回饋→五陰0–3與返回續讀通過；五尺寸、略過／歷史相容／唯讀重看／作者重置／缺圖通過，615檔原站保護、產生器及15頁SEO通過，零JS／同源HTTP錯誤。

快取鏈統一mara-1，十四本HTML各僅更新原bridge script query，其他原字節經精準比對；新模組／作者重置共享story store，淺藍CSS原樣保留。詳[本輪交接](play/game-mara-story/README.md)與[實測／截圖](previews/game-mara-story/README.md)。Pages沿用main:/、QA排除十八目錄，原站SEO／Google／原圖經文及操作保留。沿用明確發布授權經新PR；精確merge SHA／Pages／正式站與固定SHA ZIP以PR交付為準。Safari實機未測，Notion無連接器待原對話補記。

---

# 淺藍青瓷操作與五陰湖銜接（2026-11-23）

本輪從已發布main `0d44d7229195d60bf1781e55e88ab53b8d7fcc7f` 建立 `feat/game-cyan-aggregates`，工作樹起始乾淨、origin正確。依作者要求把遊戲主要／建議操作與目前關卡等深綠語意改成淺藍青瓷，保留深青靛半透明對話／選單與原插畫。加入小貓苦集滅道→苦的心理運作→前往五陰湖短文；四聖諦原完成回饋保留，前往下一站後按新對話CTA才開原五陰。已看過／已有五陰書籤／複習直接續讀；資格、完成冊數及獎勵不變。

故事文字集中於story/data.js，已看紀錄沿用story.v1，作者重置共享同一module instance。處理game／city／shelf／讀本回程的HTML、bridge及CSS快取版本；十四本HTML各只改既有bridge script query，正規化該單一URL後須逐位元等於基準。未帶collection參數的原站閱讀器保持自由閱讀，不套遊戲主題或進度。原站SEO／Google／原圖經文／相機及存檔不改。

實測first29原生按鍵→原回饋→新五陰對話→原五陰0–3與重整／旋轉／返回續讀通過；五尺寸淺藍各狀態及對比、略過／歷史書籤／鎖定／唯讀重看／作者重置、615檔保護、產生器與15頁SEO檢查通過，無JS／本機HTTP錯誤。

詳[本輪交接](play/game-cyan-aggregates/README.md)與[驗證／截圖](previews/game-cyan-aggregates/README.md)。沿用明確遊戲發布授權經新PR，精確merge SHA／Pages／live與固定SHA ZIP以PR交付紀錄為準，不能以本段推定已發布。main:/來源不變，QA排除十七目錄；實機Safari未測。Notion無連接器待原對話補記。

---

# 半透明深色介面、完整頭像與疑過場（2026-11-23）

從已發布main `44dce2f6624e568ff83d6cf79e675fe61a53c325` 建立 `feat/game-doubt-dialogue-theme`，工作樹乾淨、origin正確。作者已明確授權發布前輪保留需求及本輪新增劇情：對話與選單統一深色半透明，背景圖保留原色；小貓頭像取消圓形裁切，完整露耳；新疑角色依原安那般那S03／四禪S05生成透明概念稿，問號由網頁呈現。

新流程保留原arrival，疑只說「愚痴……」，小貓繞過入口後讀原四聖諦。只有真正末頁完成後才接正智／慧根慧力的短心得及問號減少、退入霧中，再回原法輪碼頭回饋／五陰。文案表達理解與練習，不當作斷疑、證果或能力數值；不把疑與愚痴作經義等同。場景演出只屬遊戲故事。

新presentation completion receipt由既有讀本bridge成功完成分支發出，海圖核對／消耗；URL或歷史done不單獨觸發過場。四聖諦HTML只改bridge快取版本一處；發佈補修加入first-reader `collectionStory=doubt-2`／return `v=doubt-2`以避開600秒舊HTML快取，詳[快取補修](play/game-doubt-story/CACHE-FOLLOWUP.md)。其餘原書內容與圖片／資格／順序／store／鏡頭不改。中斷可續短過場，明確略過／重看不重發獎勵；工具可手動看已完成第一本的過場。作者重置連receipt一起清除；儲存失敗邊界保留。

詳[本輪規格與素材](play/game-doubt-story/README.md)、[實際驗證與截圖](previews/game-doubt-story/README.md)。全程實測first29與相關續讀／歷史／資產失敗／五尺寸；不把fixture稱全十四本實讀。Safari實機未測。main:/與原站SEO／Google檔保留，QA排除十六目錄。精確merge SHA／Pages／live與固定SHA ZIP以本輪PR交付為準；Notion無連接器，待補本輪紀錄。

---

# 序幕跑馬燈與作者首頁重置（2026-11-22）

從已發布main `35d59e3bc41faed5fe7b0d22d1a0797398c6de59` 建立 `feat/game-prologue-author-reset`，起始乾淨、origin正確。作者希望重看首次小貓口白與片頭；新 `/game/` 先在原貓咪JPEG上播放作者三段六行原文，由下往上捲動，播完／點一下／鍵盤略過才顯示既有置中選單。返回海圖不重播。降低動態模式提供可捲動靜態全文與進入選單。

首頁重置只在暫用作者入口 `/game/?author=1` 建立，普通玩家入口不顯示；未來可關閉 `AUTHOR_REVIEW_ENABLED`，它不是權限機制。確認後僅清遊戲collection、路線metadata、story已看紀錄及遊戲camera/tip session，取消不變，不用localStorage.clear、不碰原站讀本資料。修正既有collection.reset忽略session備援刪除失敗、可能重載復活舊紀錄的邊界，只動reset清理與如實回報。連同同一module instance中的story記憶體一起重置，重頭開始會再次出現第一幕口白。儲存失敗明示本分頁狀態與永久保存限制。

新 `play/prologue/` 純呈現、文字集中可替換；新 `play/title-review.js` 隔離試玩工具。原圖、原書、資格、進度格式與source graph不改。來源HTML／產生後game及快取版本同步；詳[本輪交接](play/game-prologue/README.md)與[測試截圖](previews/game-prologue/README.md)。main:/發布方式保留，QA排除十五目錄；精確merge SHA、Pages／live與固定SHA ZIP記本輪PR交付。實機Safari未測，Notion無連接器待補PR及發布紀錄。

---

# 城池原色雲霧、路線回饋與小貓開場（2026-11-22）

從最新main `be78106f6414ebf447eaedadd5c94883359be58e` 建立 `feat/game-city-story`，起始工作樹乾淨、origin仍為Sutra-Zen/sutra-zen.github.io。最新指示取代上輪港口城池徽章：海圖示意入口移除，保留固定底列城池；原圖鏡頭範圍、半島避讓與全圖返回不改。

城池保留完整原色底圖，未解鎖改局部雲霧；依作者 `SutraZen_Codex_Route_Unlocks_v2.md` 正文r3補五根五力區域連動、七覺支既有夥伴等回饋。法義資訊分清SN35.245六門城喻／《雜阿含》1175平行差異與教材美術延伸，不將後者全冠城喻經號。沿用completed與既有selectors，不新增閱讀認證或自動完成。

新 `play/story/` 提供頂部頭像對話與作者原句的首次穿越開場。無進度新玩家自動顯示一次，工具可重看；看過紀錄獨立於閱讀存檔。橘貓金袍頭像1254×1254透明生成概念稿待作者確認，沒有燈籠；其他角色與後續劇情尚未製作。原繪本口白、經文、圖片與操作不變。

詳[本輪交接](play/game-city-story/README.md)及[實測與截圖](previews/game-city-story/README.md)。本輪驗證受影響的開場、入口、雲霧與回饋，未把fixture當十四本實讀；實機Safari未測。Pages沿用main:/，QA排除共十四目錄。沿用已有遊戲發布授權經PR，精確merge SHA／Pages／live及固定SHA ZIP以PR交付為準；Notion無連接器，[待補記錄](play/game-city-story/PENDING_NOTION.md)。

---

# 原圖範圍與港口城池入口簡化（2026-11-22）

作者三張截圖顯示半城拼貼、外海異色不自然，最新指示取代前輪外圍海洋方案。從0971b459 main建feat/game-original-frame，工作樹乾淨。一般探索以原1600×900圖cover可讀區，鏡頭限制原圖左／上／右及底緣；底列實際高度從可讀區扣除，拖到南側極限時半島在底列上方，單色藍底只在被列覆蓋的區域。全景fit原圖、不含外海，異比例空間採深色底襯；保留兩處返回箭頭及前鏡頭快照，舊存檔必要clamp不改閱讀進度。

港口半座城景、海岸裁切與跨接路移除，改共享城門圖示＋「城池」文字的簡潔UI徽章，完整城景仍點開呈現。原圖alpha混色與外海pattern不載入，原PNG不改。保留32地標／46來源關係、原書與首頁SEO、遊戲資格／store／bridge及main:/。新QA排除後十三目錄。

詳[本輪交接](play/game-original-frame/README.md)、[實測截圖](previews/game-original-frame/README.md)。驗證五尺寸鏡頭四界／半島／原圖全景／返回、舊外海鏡頭及必要觸控續讀，實機Safari未測；不重走未改1192步。沿用遊戲發布授權經新PR，精確merge SHA Pages／live及固定ZIP記PR；Notion不可用待補文字留交接。

---

# 外海留白避讓八正道半島與全圖返回（2026-11-22）

從最新 main53e8eee0建立feat/game-ocean-overview，工作樹乾淨、origin正確。依作者截圖回饋，在原1600×900地圖外加入外海留白，鏡頭可讀區避讓實際底列＋16px，讓八正道半島可完整移到操作列上方；原插畫／32地標／46來源關係維持同原點，沒有單獨縮放或改動資料。海水為原圖無地景區的runtime SVG pattern，原PNG不改。

全圖記住先前位置及縮放，左上明顯返回箭頭與底列返回按鈕還原同一鏡頭；重複全圖不覆蓋返回點。camera既有session命名空間相容舊資料，與閱讀進度分開；旋轉／底列變高時全圖重新適配。頂部返回僅全圖期間出現，原本底列與全視窗背景保留，標題紙卡品牌修正保留。

詳[本輪交接](play/game-ocean-overview/README.md)、[截圖與檢查](previews/game-ocean-overview/README.md)。針對鏡頭與兩個返回入口、半島避擋、觸控及必要續讀驗證，原站615檔與store／資格／橋接／資料保護；實機Safari未測。QA排除共十二目錄，Pages仍main:/。沿用遊戲發布授權經新PR合併，精確SHA Pages／live／固定ZIP記PR交付；Notion不可用，待補文字在本輪交接。

---

# 首頁品牌移入紙卡及標題資產版本（2026-11-22）

依作者實際截圖修正：SutraZen 放在米色紙卡內右下角，採正常文流靠右，不再作為居中 flex 的另一個項目；紙卡本身保持水平／垂直置中。主標為「佛陀的解憂之旅」，保留指定副標與引導句。針對截圖所見新舊文字／樣式混用，僅首頁入口、title module、文案與CSS加入一致版本查詢參數，動態樣式載入同步，避免快取沿用舊版。無須清除進度。來源HTML與game產生器同步。從8700dc9 main建立fix/game-title-brand-in-card，工作樹乾淨；五尺寸及舊快取模擬驗證後依既有授權發布，精確SHA／Pages／live與固定ZIP留新PR。實機Safari未測，Notion不可用待補本次紙卡內品牌位置。

---

# 遊戲首頁文案與品牌位置（2026-11-22）

從最新 main `a32a4b667f41d162cdda20edc08f9cdf0f58f6db` 建立 `feat/game-title-copy`，起始工作樹乾淨。依作者原句更新主標「佛陀的解憂之旅」、副標「療癒系佛法繪本遊戲」、粗體引導「跟著小貓，讀懂煩惱，練習放下。」；SutraZen 從紙卡移至首頁右下角，保留安全區。文案集中 game-ui-text.js，來源 worldmap HTML 與 game 產生器同步，背景／開始續讀／進度與原繪本不改。沿用遊戲發布授權經 PR 發布，精確 merge SHA／Pages／live 記於 PR 交付留言。

五尺寸 Chromium 檢查主標／副標／引導句、品牌位置與開始操作；實機 Safari 未測。Notion 不可用，待補記本次新名稱與三行文案及新 PR 的固定 SHA ZIP。

---

# 海圖全視窗、半透明底列與觸控拖曳修正（2026-11-22）

作者遊玩後要求地圖占滿視窗、所有常用控制集中於最底下一列且半透明覆蓋地圖，並修正單指拖動、首頁置中及港口半座城堡入口。從最新 main／PR61 merge `ab311d9a2e030cf7e608e3bd9bc83a006445532e` 建立 `feat/game-fullscreen-dock`；起始工作樹乾淨、remote 正確，沿用 `/game/` 發布授權。新 PR 的交付留言會記精確 merge SHA、Pages 與正式站結果，不能用本文件推定已上線。

海圖 `.wm-viewport` 現為全視窗 `inset:0`，沒有頂部 HUD／底部導覽的保留色帶。進度、續讀含頁碼、地圖／城池／書架、目前關卡、全圖＋－、工具與設定移入同一半透明底列。寬版一列全顯示，窄版列內可滑／48px左右箭頭，維持按鍵與文字大小；原生工具 dialog 從底列上方開啟，路線選擇關工具後再顯示主題。相同底列套城池／書架，原讀本不注入。

實際重現觸控錯誤：從地名標牌拖80px只走第一13.33px，原因是子元素隱含capture移交視口時的冒泡lostpointercapture被當成取消。相機現在區分子元素移交與視口真正失去capture，保留雙指／取消／防誤開。港口城景以既有原圖＋鬍鬚層微縮，半座在世界左界外，露出城門並以短路接港口；標牌可換語言，未改來源關係。首頁原始貓咪JPEG及開始／繼續保留，標題紙卡水平垂直置中，短橫式卡內可捲。

實作與邊界見 [本輪交接](play/game-fullscreen-dock/README.md)，[實際檢查／截圖](previews/game-fullscreen-dock/README.md)。615 原站保護檔、store／資格／讀本橋接及32地標／46關係保留；新QA排除後共十一目錄，main:/與SEO／Google原檔不改。實機 Safari 尚未驗證，Notion工具不可用，待補筆記含於本輪交接。正式發布依原授權經新PR，再核精確SHA Pages與live，提供固定SHA ZIP。

---

# 小貓的山海旅程：沉浸介面、原始封面與統一關卡（2026-11-22）

沿用作者先前對 `/game/` 可直接發布的授權，本輪從最新 main／PR60 merge `7e39f04a383ab98d3b747365ea3e513ad7140a0e` 建立 `feat/game-immersion-sequential`；origin 正確、開始時工作樹乾淨，提交前 fetch 確認 main 未變。新版經新 PR 進 main，精確 merge SHA、Pages 成功與正式站驗收將記於該 PR 交付留言。下方舊自由選讀、任意 activeBook 續讀及玩家 review-all 屬歷史設計，不再是現行遊戲規則。

作者補上的 `0封面.zip` 已 CRC 核對；實際 `0封面.jpeg` 逐位元複製成指定 runtime 名稱 `play/assets/CC1A7C32-0620-4DB2-BCD2-A9457A83C259.jpeg`，原生 2752×1536、SHA256 `fc7cb28c894890127a20fd1bb898d2448950d51be86c3b36200faa6c2ae523e9`，未重新生成／編碼。原 ZIP、提示稿、匯入紀錄保留於 `docs/play/game-immersion/`。品牌 SutraZen，主標「小貓的山海旅程」、副標「佛法繪本探索遊戲」均為 HTML；背景貓群僅裝飾，旅人沿用既有金袍橘虎斑小船圖。

新共用滿版殼：進度／設定 HUD、底部地圖／城池／書架，次級設定含心智圖、原網站、經典來源、備份／還原／確認清除及選用全螢幕。閱讀器／城池／書架返回不重播標題；原讀本不注入遊戲主選單，原經區與按鍵保留。產生器與 worldmap 來源同步，根路徑匯入取代 `<base>`。1600×900 地理與 32 主題／46 原關係不改；所有圖層共用鏡頭，支援拖曳／雙指／＋－／全圖／目前關卡、拖後防誤開、旋轉及跨頁鏡頭保持。港口新增城池入口；全圖用區域定位，放大保留可讀標牌與主要關卡光暈。

`route/eligibility.js` 共用資格落到地圖／主按鈕／路線／書架／城池／舊 collection URL／書籤恢復／位置與完成寫入。只有第一本未完成可開始；已完成才可複習。順序仍 r3 十四本（十二因緣前段、五根五力在七覺支前、四向四果最後），未解鎖舊書籤保留但不能搶主線。合法歷史亂序 completed IDs 不取消，也不補前置完成；歷史已讀終章仍可看。原網站十四本不帶 collection 的網址仍自由閱讀、不寫遊戲進度。

末步明確按「完成這本」才過關，store 再核資格及末步索引，重複操作冪等。複習不加本數／獎勵／不改主線，部分書籤續讀、末頁書籤從頭；結束回書架。新完成面板顯示地景、城池部件與已讀／14，主按鈕「前往下一站」只回海圖定位，次要「看看城池」。書架沒有未讀開始按鈕，空狀態可前往第一站。城池保留六門及卷軸對應，寬／窄／彈窗完整「念-守門人」；未取得部件只引導目前關卡。審稿移到獨立 inspection，舊美術比較頁也無正式進度模組或 Storage 讀寫。

儲存沿用 `sutrazen.play.collection.v1`，保留合法資料；localStorage 失敗時以有 canonical base 值界線的同頁籤 session 備援跨頁續讀，外部還原優先，不合併成另一完成集合。兩者皆禁用則當頁仍可讀並明說限制。沒有全站 clear 或 service worker。介面文案分開集中，其他語系／原生 App／帳號未新增。

驗證通過：實際原生按鍵走完第一本 29 步及完整複習；中途重整／旋轉／返回續讀；6 組三入口複習位置；所有入口越關阻擋；未來書籤、歷史亂序／終章及全完成隔離資料；儲存故障／備份還原／取消及只清遊戲；5 尺寸 1280×900、360×800、844×390、768×1024、1024×768 的三分頁與地圖鏡頭／世界座標；Chromium CDP 雙指縮放取消不誤開；獨立審稿零 Storage。純模型含 16384 完成子集。615 個原網站正文／經文／插圖／14 本 HTML／首頁／SEO／Google／操作與建置保護檔對基準逐位元未改。原 1192 步報告保留為未變原稿依據，不以舊自由模式代替本輪資格驗證。零 JS／本機 HTTP 錯誤。

詳細架構／待補見 [本輪交接](play/game-immersion/README.md)，[實際截圖與報告](previews/game-immersion/README.md)。根目錄啟動 `python3 -m http.server 8765 --bind 127.0.0.1`，開 `http://127.0.0.1:8765/game/`；正式網址僅在 exact merge-SHA Pages 與 live 確認後回報。新增 QA 排除使 `_config.yml` 合計十目錄，main:/ 發布來源不變。實機 iPhone／iPad Safari 手勢及效能未測；既有插畫未全拆動畫層、完整終章演出及其他語系仍待後續。Notion 工具不可用，待補筆記在 `play/game-immersion/PENDING_NOTION.md`；發布時提供固定 merge-SHA ZIP。

---

# 繪本旅程首次公開試玩：/game/（2026-11-22，已獲本輪發布授權）

作者本輪明確要求更新海圖及城池並直接發布有`/game/`的網址；此授權取代下方歷史試作的不得發布限制。沿用新專案`Sutra-Zen/sutra-zen.github.io`，起始`a2b3225`乾淨，最新main為`b9a0dad2c2c34d7e15e6dc5e55d6125de630f57b`且已包含於原型歷史，建立`release/game-first-playable`。整批現有旅程與本輪修正由[發布PR60](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/60)進main，保留PR58／59原型審閱歷史；Pages仍用legacy main根目錄。實際發布狀態與精確merge SHA必須以PR60交付、Pages及正式站驗收記錄核對，不能由此授權段落推定已上線。

新增`game/index.html`實際共用山海地圖，非iframe、非轉址、不複製圖文。`<base>`指回原worldmap模組／素材位置，`scripts/build-game-entry.py`管理五項必要殼差異：base、標題、品牌返回、試玩版標記與隱藏內部美術審稿區。正式入口為`https://sutra-zen.github.io/game/`。海圖名稱改「安那般那與止觀竹林」「六念燈塔」，建物本身仍保留木造畫風。固定海圖按鈕、城池／書架／經典配置返回皆指新入口；舊worldmap入口與普通collection、獨立原閱讀器保持相容。

城池全圖改為接見使者的場景：皇冠橘貓城主前移到廣場北緣，後方建物保留；黑白與三花止觀使者到右前方，朝向城主，共持展開米白卷軸。城主八字鬍接山羊鬍覆住嘴巴，新增獨立RGBA鬍鬚圖層；全城、城主局部與五陰完成獎勵皆以同份合成函式畫出，避免局部漏層。原生底圖1671×941、髮層1536×1024，實際來源／SHA及放置表見`docs/play/game-release/generated-assets.json`，原件及舊版本保留，沒有Python改畫。

可替換HTML標牌改「地水火風四大廣場」「止・觀使者」「如實消息・涅槃」。卷軸中心為原圖64.6918%／49.4155%，消息用近旁短引線；城主與使者的引線避開臉。卷軸／鬍鬚／方位是故事美術，SN35.245六門城喻、城主識、四大、念、止觀及涅槃的對應與漢巴平行對讀不改。新法義說明保留卷軸是場景道具，不冒充經文明文。

保存與完成邏輯不改：沿用`sutrazen.play.collection.v1`及r3metadata，橋接只增加白名單`collectionReturn=game`及相應返回文字／網址；未開遊戲參數時原書介面不變。前三本共29＋54＋115＝198步已從新入口實際逐頁走完，末步明確完成才記1／2／3冊及stage1／2／3，回新入口看精簡回饋並接十二因緣；中途重整、旋轉、返回續讀與舊儲存鍵保留。全14本1192步原稿驗證沿用歷史證據；本輪不重新走未變內容。純模型再次通過16384個完成子集。

根目錄新增最小`_config.yml`只排除九個遊戲QA證據目錄，原圖、來源、舊預覽PDF及整個Git歷史皆保留。a2來源約957MB，排除182.6MB遊戲審稿證據後約775MB再加本輪小幅素材，避免Pages體積上限；不改Pages發布來源，不加全站service worker，不動首頁推廣、14本書架／32節點或15頁SEO／sitemap／robots／Google原件。排除路徑的截圖改從GitHub／PR查閱，不能報成正式站圖片網址。

本輪五尺寸160次海圖＋70次城池原生對話、全文標牌／全幅圖框／手機標牌無裁切、卷軸短線落點、新入口往返城池／書架／來源均通過。全城、城主局部及五陰獎勵都確認含鬍鬚圖層；自由先讀末章只完成該本、重讀不重計、普通collection／獨立閱讀／舊v1隔離、壞檔及儲存禁用仍可讀通過。616個原書／來源／首頁／SEO保護檔對正式main相同（14本HTML僅既定opt-in module），21個核心對原型相同，完成與保存函式未改。無JS／本機HTTP錯誤。

本輪實作與限制見`docs/play/game-release/README.md`，完整本機驗收與截圖見GitHub內`docs/previews/play-game-release/`，主要檢查為`scripts/check-game-release.py`、入口模板與SEO --check。維護檔diff通過；原經鏡像及作者原封交接檔的既存空白原樣保留，不為格式檢查改原文。實機iPhone／iPad Safari及原生觸控未驗證；未完成語系、完整終章演出與完整獨立人物／建築動畫層仍待後續。未新增帳號服務或把閱讀完成當作修證。

Notion工具本輪不可用，待補文字留在`docs/play/game-release/PENDING_NOTION.md`；沒有代為寫入。發布時提供精確merge SHA的GitHub原始碼ZIP備份及Pages／正式站結果。

---

# 獨立城池、八字鬍標牌與完成回饋（2026-11-22，試閱未發布）

依作者最新說明延續`preview/journey-visual-v2`及草稿PR59，起始HEAD為`fd7d44cfa1975914d82134b41ee57c1f4a018a94`。正式main仍為`b9a0dad2c2c34d7e15e6dc5e55d6125de630f57b`，remote正確；本輪不合併main、不部署Pages。PR59仍以`feat/picture-book-journey-v1`為base，不是直接對正式main。

港口斜線實際是原「道路總說→八正道總說」來源邊，顯示錨點落在港口及右下驛站，直線恰好穿過四禪。現在來源端點不變，改沿下方半島公路；作者指定的四禪→四如意足→港口另存`MAP_CONNECTIONS`地理交通層，明標`relation:false`，不新增經典／原心智圖關係，不改閱讀次序或解鎖。原46筆來源ID、端點、順序與資料檔保留。

新增`play/city/`獨立完整城池，無需先操作小貓。海圖、視覺比較及收集書架共用`play/navigation.js/css`固定導覽：海圖／心智圖／城堡圖示＋城池／書架；只對這些試閱頁啟用，不改原首頁導覽。城池保留醒目的續讀與回海圖，14個可選HTML標牌、六門及圖內SVG引線，手機短標牌／放大平移、各部件簡短法義與原繪本重讀。標牌與操作文字集中於`CITY_COPY['zh-Hant']`，其他語系保留結構，不宣稱已翻譯。舊`visual-v2/?view=city`轉到新頁並保留合法審稿參數。

新城池概念圖以原角色加清楚的八字鬍，保留皇冠及下巴短鬍子；止觀黑白貓與三花貓不改。新圖原生1672×941完整顯示，不裁切、不稱原生4K；角色與門樓仍未全部拆成獨立動畫稿。預設依實際閱讀紀錄顯示；`?review=all`為明標、不寫存檔的完整配置審稿。港口旁的小城池入口依作者本輪結論留待後續美術，不新增到海圖。

完成回饋改為小型新部件／原書縮圖＋簡短文字；主要「繼續下一本」、次要「看看城池」。不再嵌入整張城池或強迫先看城。六處最後一步且前三本確實齊備才提示第一段旅程完成；十四本完成仍只計十四本。城池續讀保留實際部分閱讀／重讀位置，部件的「重新閱讀」明確從該本開頭。收藏完成條件、橋接、唯一完成集合與route核心本輪均未改。

本輪Chromium驗證通過：5尺寸×3頁共15次固定導覽／捲動後入口、5尺寸×14標牌共70次原生部件點選、六門與全幅圖框／引線對齊、標牌開關／放大／無水平溢出；原生五陰第0→3步、重整與旋轉、城池續讀第3→4步，已讀重讀仍保留頁碼與完成數。實際按Next走完四聖諦29步，末頁到達不計、明確完成才得1／14，精簡回饋可直入五陰；另外隔離存檔測末本明確完成到14與可選城池入口。619個原書／來源、核心store／route／bridge、首頁及SEO保護檔對起始HEAD逐位元不變，原46線不變。無JS／本機HTTP錯誤。

舊worldmap-v4檢查同步新城池／精簡回饋介面，另以兩尺寸10個城景／6個回饋隔離存檔驗證原取得條件、先得角色等待與自動安置、舊入口合法審稿轉址。全站SEO15頁／sitemap／robots／Google原件、JS語法及diff檢查通過。新輸出有線／無線3840×2160皆為瀏覽器重繪截圖，不是原生4K插畫；舊版輸出留作歷史。

新圖來源與SHA、實作及待補分層見`docs/play/city-entry/`；本輪可重跑驗收及截圖見`docs/previews/play-city-entry/`及`scripts/check-play-city-entry.py`。前輪全14本1192步及前三本198步完整驗證仍作未變原稿的證據，本輪不為美術改版重跑全部原書。實機iPhone／iPad Safari、原生手勢及GPU效能未測。

試閱：專案根目錄執行`python3 -m http.server 8765`，開`http://localhost:8765/play/worldmap-v4/`及`http://localhost:8765/play/city/`；完整城池畫稿加`?review=all`。沒有公開預覽，不能把正式站預定路徑當成已發布；本輪無發布ZIP或Notion寫入。

---

# 山海世界map-v4、閱讀路線r3與貓角色城池（2026-11-22，待確認、未發布）

本輪附件檔名雖為v1／v2，實際正文是2026-11-22-map-v4及2026-11-22-r3，已完整閱讀、原封留存與SHA記錄於docs/play/worldmap-v4/handoff/。使用者最新說明優先：地圖無鎖頭、未解鎖用薄霧、六念改木造；城主同主角橘虎斑外觀加皇冠／短鬍子／披肩，止觀雙使為黑白貓與三花貓。沿用preview/journey-visual-v2及草稿PR59，起始4f4e1fd乾淨；fetch後main與origin/main均b9a0dad2。未授權合併或正式部署。

新增play/worldmap-v4/。世界1600×900同矩形縮放／平移，七覺支上排y108、五根五力下排y243；信／念／勤／定／慧x432／672／912／1152／1392。左側兩總覽改卷軸；信欄無信覺支／正信橋。中段為湖灣、木造六念燈塔、鏡影林、花田、竹林／船塢／靜水庭園、雙湖、輪庭、法輪及馬車驛站；八正道因素從山／上方島排移至下方半島四組橋y810，公路西段卷軸沿用同一本。新版32地標及3個輔助地景仍只歸14本，原NODES32／EDGES46逐位元保留；合併概念的20個成員以明示sourceParentId相容ID列出，不冒稱既有個別ID或新增法義邊。直接相鄰與同書地景提示分開；有線／無線同底圖、同標籤與同錨點，只有線層開關。校正文字「喜・息・定・捨覺支」「安那般那與止觀」及完整東側名稱。

play/route/將路線、獎勵、擺放與已知／已開書名及動畫記錄分開；十二因緣第4，七覺支第13，四向四果第14。唯一完成集合仍為既有sutrazen.play.collection.v1的completed，不重設／重排／複製紀錄；sutrazen.play.v1保持獨立。新metadata只存書名知悉與演出記錄，不存完成或頁碼。主按鈕續讀實際activeBook的有效書籤（含重讀）；routeStatus.nextBookId仍推薦路線中第一本未完成書。只有正式末步完成才計一次，選書／開書／返回／到末頁不計。自由先讀末本只完成該本；positions末本0也是已知。主線前13本揭曉末本，已知書名不遮回；全14本才開終章條件，未造第15本。

一書多地標與亂序閱讀由固定ID集合推導。八正道完成只活化公路／驛站／橋／溪湖，四正勤花田獨立；兩本皆完成才追加灌溉。完整城喻依五陰、六處、八正道、四念處、安那般那五ID，不硬寫第9關；已得但缺城體／城門的角色先預覽，補齊後自動安置。終章頁只呈現作者已給方向及核對的SA262經句，完整終章演出尚未製作，implemented:false明記。

城池改貓角色新圖、獨立透明法輪木碼頭；SN35.245城喻對應／原幾何圖／漢巴差異保留。真實完成四聖諦→碼頭，五陰→城體／四大／皇冠短鬍子城主，六處→六門；念守門人、止觀雙使、道路及如實消息各依其實際完成與擺放條件。城景預設讀實際collection，另有明標不寫進度的審稿切換。全部圖路徑按模組解析，可在新地圖完成回饋重用。背景人物／門樓仍以羽化預留層管理，非完整獨立動畫素材。

必要的小幅橋接：play/collection/reader-bridge.js僅對新collectionReturn=worldmap-v4參數切換返回網址與文字；其餘normalized bytes與4f4e1fd一致，正式末頁完成／保存程式不改。新地圖讀完會返回真實城景回饋並繼續下一本；普通collection仍回舊書架。書架排列保留，但「下一本」依r3推薦，導覽連到新地圖。十四本HTML、原圖／口白／經文與共用操作、舊v1及collection store逐位元保護，原首頁／心智圖／SEO／Google／Pages main:/不改。

新無字母圖原生1672×941，四張區域細節圖各1672×941，城池1536×1024，木碼頭RGBA1536×1024，原件與SHA見generated-assets.json。另輸出有線／無線各3840×2160實際網頁截圖，文字由網頁重新描繪；這是瀏覽器輸出尺寸，不是原生4K插畫。四區另生圖與母圖有差異，沒有拼接或作互動座標；完整同構圖原生4K與正式分層素材仍待補。新標牌／群組／操作文案集中於text.js，zh-Hans/en/ja只留結構、不冒稱全書翻譯。

驗證：r3全部16384個完成子集、13組語意情境、舊key保留／末關知悉／組合不循環通過。實際新主流程按Next走完29＋54＋115＝198步，各末步後真實城景stage1／2／3及十二因緣推薦正確；第5步重整與返回續讀、手機旋轉、自由四禪第5步主按鈕續讀、已讀重讀不重計、普通collection／獨立閱讀回歸通過。五尺寸32地標、46來源線／共同底圖與錨點、同欄四橋、無鎖頭／迷霧／標牌、14城池來源熱區與亂序安置、花田四組狀態／末關六組狀態、壞檔／不可用儲存仍可閱讀通過；無JS／本機HTTP錯誤。前輪1192步完整驗證保留，本輪未重走未變內容。實機Safari／GPU效能未測。scripts/check-play-worldmap-v4.py、check-play-route-r3.py、play/route/check-route.mjs、SEO --check、JS與維護檔diff檢查為本輪依據（原封路線附件末尾空行提示保留，不改作者原件）；詳docs/previews/play-worldmap-v4/。

試閱：根目錄python3 -m http.server 8765後開http://localhost:8765/play/worldmap-v4/，自由模式加?mode=free；原v2比較保留，新城池入口../visual-v2/?view=city。無公開預覽；正式站未發布，無發布ZIP／Notion改版寫入。

---

# 繪本旅程美術比較：兩版地圖、俯視城池與精裝書封（2026-11-21，待確認、未發布）

作者提供六張參考圖並要求試畫供選擇，未授權正式發布。本輪延續preview/journey-visual-v2及草稿PR59，基準dedc066；起始工作樹乾淨，origin仍為Sutra-Zen/sutra-zen.github.io，main與origin/main維持b9a0dad2。不得沿用其他任務的發布授權。

互通海圖可切換原水彩／塔防地景／奇幻世界，預設塔防地景；移除「相關內容大陸」可見標題，不刪陸地、主題或來源資料。新全景1672×941與1448×1086完整顯示，依原圖比例分別校準32個互動位置與道路，不以cover裁切後套舊座標。原圖32鍵／33來源實例／46關係資料保留，活動仍31個主題／32入口，八正道兩入口仍共一本；定群三山與右下道回左道路維持。新背景沒有烙入中文，主題、線層與按鈕仍由網頁提供。

城池換成1536×1024俯視遊戲概念圖，無棋格／紅藍戰鬥區；實際核對六門、四大廣場、守門者與雙使者後校準13個法義熱區。SN35.245對應與原工程配置／漢巴對讀保留；人物熱區避開臉部。初始較淡、道路亮起、廣場亮起及六門燈光四狀態只供審稿，不寫入進度。修正直接開?view=city時桌機全景隱藏熱區的初始狀態不一致。

收集書架保留既有樹屋背景。未收集為直立布面裝幀、金色原主題圖示／法輪、書脊／金框／編號及書名；已收集使用目前首頁各書插畫縮圖與下緣暗色書名。滿版直式取景只作用於封面縮圖，沒有修改原圖檔或閱讀器的完整原比例。兩種狀態依真實完成集合顯示，沒有加假完成按鈕或封面樣式切換器。收集／前三本旅程的存檔、完成條件、續讀、經文、原閱讀器與原網站逐位元保留。

實測兩個新畫風×五尺寸共320次節點原生點選；31主題／32入口／46關係、主題資源與畫風保留、定位／全景／開關及無區域標題通過。俯視城池五尺寸共65次法義熱區點選、六門與四狀態通過。書架五尺寸×未收集／部分／全收集15個測試狀態，封面比例與書名無截斷；部分／全收集截圖為隔離瀏覽器的QA存檔示意，並非作者真實紀錄。另實際點完四聖諦29步（第5步重整續讀）再按完成，確認只解鎖該書；已讀重讀第6步→7→重整／返回保留。舊三本進度及無關儲存鍵不變，無JS／HTTP錯誤，沒有水平溢出。前輪1192步全書驗證保留，純美術修改不重複全走十四本。

scripts/check-play-art-directions.py及既有network／continent／visual-v2相容檢查通過，舊三檢查的本輪報告留/tmp以免改寫歷史截圖；SEO --check、語法及diff檢查通過。新報告與實際截圖見docs/previews/play-art-directions/，新素材原件／尺寸／SHA見docs/play/visual-v2/art-direction-generated-assets.json。實體iPhone／iPad Safari及正式GPU效能未測。

新地圖、城池仍是生成概念畫稿，不稱作者已確認的正式分層原畫；山、門樓與人物仍在整張背景中，正式獨立動作／拆層待確認。play/首頁、正式心智圖、十四本內容／圖片、SEO／sitemap／robots／Google原檔與Pages main:/不改。根目錄啟動python3 -m http.server 8765後開/play/visual-v2/?style=terrain、?style=world、?view=city或shelf.html；無公開預覽，正式站未發布，本輪無發布ZIP／Notion改版寫入。

---

# 相關內容長條大陸、主題山群與十四本收集書架（2026-11-21，試做未發布）

作者最新要求優先：移除可點的「相關內容」小島，下方橫排改為一塊長條陸地，每個主題為山峰；定群安那般那與止觀／四如意足／四禪為三峰群聚。右下道／八正道入口沿陸地道路接回左側道路。沿用preview/journey-visual-v2及草稿PR59，無合併／部署授權；正式main仍b9a0dad2。

新增透明連續海岸大陸、四款山峰圖集及空書架水彩背景，仍是待確認的概念美術。原32鍵／33入口來源證據不改；場景實際移除相關內容按鈕，成31唯一主題／32可點入口（八正道兩入口同一本），其中下排15山峰、上方17島嶼。原相關內容的連線成區域接觸，標題改為相關內容大陸；未刪其他互通關係。大陸有西側相連半島；道回道路改為曲線土路，取樣點皆在透明地層的實際陸地範圍，非跨海直線。主角維持無燈籠握槳旅人。

新增play/visual-v2/shelf.html可操作收集書架：十四本未收集時顯示初版13個鎖頭SVG／第01法輪，末步明確按完成才解封面，換成現有首頁書架真實縮圖。任意閱讀一本只計該本、重讀不重複；十四本全收集才顯示總收集完成。所有書仍可讀，鎖頭是成就狀態，不封鎖原站。原圖／字幕／經文／操作與語系限制保留，不以新圖改寫繪本。

必要整合：play/collection/catalog.js／store.js／reader-bridge.js／reader.css，十四本HTML各只新增單一選用module（?collection=1才啟用），其他原內容及程式逐位元／資料雜湊保持。原前三本journey bridge與sutrazen.play.v1都保留；新收集採sutrazen.play.collection.v1，含version、positions、completed去重集合、activeBook。獨立閱讀模式無新介面；收藏模式左上回收集書架，保留原經／地圖／經文按鍵。七覺支按36段口白＋結語37步保存(page,cue)，全14合計1192步；catalog totalSteps為導航metadata。已收集書重讀中途可續讀。

支援自動位置、備份／確認還原、確認清除，錯誤備份保留現狀，毀損或儲存不可用說明後仍可讀；不使用localStorage.clear，不動舊旅程／其他資料。沒有由開書／目錄／最後頁抵達自動計完成，也沒有假完成按鈕。未自動猜測遷移原三本完成紀錄，兩種紀錄分開保留。UI文字與原經內容分離，收集畫面繁中，其他語系未對外冒稱完成。

十個既有繪本建置--check及全站SEO通過。現有建置器不產生book/index.html，無需改其原稿模板；七覺支離線包建置器僅在離線副本去掉未打包的collection script，避免缺檔。已/tmp排演ZIP CRC與script存在，正式downloads包／manifest雜湊不改。

驗證：實際逐頁Next完整14本1192步，再明確完成；先單獨讀第14本僅得1本，之後全14封面解鎖。原資料雜湊、獨立模式、每本手機／平板／桌機5尺寸與旋轉、重讀續讀不重計、目錄／重整／返回不計完成、備份還原／無效資料／壞檔／不可用儲存／舊key保留均通過。地圖5尺寸逐點32入口、31鍵、15山峰／3定群峰、移除相關內容島、道路端點與陸地位置、無中心遮擋／外部溢出通過。無JS／本機HTTP錯誤；實機Safari及裝置原生手勢未測。scripts/check-play-collection.py、check-play-continent.py及更新後舊視覺檢查可重跑。

完整功能／存檔／舊紀錄界線詳docs/play/collection/README.md；地圖詳docs/play/visual-v2/CONTINENT.md，素材dims／SHA見continent-generated-assets.json。實際截圖／報告見docs/previews/play-collection/、play-continent/。本機HTTP下開/play/visual-v2/與/play/visual-v2/shelf.html；無公開預覽，不能聲稱正式站已上線。本輪不發布、不做正式版ZIP或Notion改版寫入。

---

# 旅人不持念燈籠、原心智圖改為互通群島（2026-11-21，待確認、未發布）

作者最新說明優先：三十七道品皆重要，主角不再抱念燈籠；海圖應保持原心智圖的多方向互通，閱讀導覽大致呈反向L，由右下四聖諦，苦的五陰／六處、集的十二因緣等，走向左上五根五力／七覺支。本輪延續preview/journey-visual-v2及草稿PR59，不合併／部署；v1及正式站不改。

新增透明中性划船小貓、四種小島圖集與水彩海面；活動v2全部boat()及頁腳改用握槳新稿，移除道具念字。S11僅作面容毛色服裝參考，舊燈籠PNG及過去截圖只存歷史，不再由活動場景載入。城喻「守門者＝念」是另一角色的經典對應，保留不刪。正式角色與動作尚待作者核定；原繪本插圖未重繪。

預設畫面為互通海圖，原十四島構圖留作比較。network-data.js核對原32個主題鍵、33個可點實例（八正道兩處入口同一本）、46筆原DOM連線／共框關係，保留原像素位置與來源證據。network.js另設DISPLAY展示間距使每個節點變為可點小島，尤其展開四聖諦內部小格，避免五陰六處重疊；不能宣稱逐像素複製原DOM或每條關係都是經文明文因果。原共框連線使用群組接觸點；原道回道路的方向保留。

金色路線只作閱讀建議，與淡色原圖對讀／群組水路分層，後續十一本文獻順序仍可調整，沒有改v1前三本解鎖。點任一島可進對應既有專頁及完整繪本；點四念處或「看念的互通」，念根念力／念覺支／正念／四念處等縱向主題與相鄰連線亮起，可從對讀按鈕切換。沒有把相同書本的新入口當作額外完成冊數。

五尺寸1280×900、390×844、844×390、768×1024、1024×768實測33入口逐一實際點擊，按鈕中心重疊0；念鏈對讀／原專頁原閱讀器連結／航線與互通開關／定位／清除選取／全景與平移均通過，所有活動主角不載入燈籠版；零localStorage寫入，無JS／本機HTTP錯誤。66個v1／前三本／首頁SEO保護檔對5056201逐位元相同，原三個視覺分頁也回歸通過。scripts/check-play-network.py與check-play-visual-v2.py可重跑，截圖與報告見docs/previews/play-network/。實機Safari未測。

本機根目錄HTTP下開/play/visual-v2/。NETWORK.md記原圖來源與閱讀航線界線，CHARACTER.md記角色新規格，network-generated-assets.json列新圖尺寸／alpha／SHA。無公開預覽、未發布，正式main仍b9a0dad2。

---

# 繪本旅程第二輪視覺提案（2026-11-21，待確認、未發布）

作者要求從網站卡片／幾何城圖轉為童書冒險視覺；本輪只做可檢查方案與預覽，不覆蓋功能原型或正式站。從PR58原型5056201延續preview/journey-visual-v2；最新main仍b9a0dad2且起始工作樹乾淨。新增play/visual-v2/，保留原play/首頁、app、存檔、解鎖、閱讀橋接、三本原稿、經典對照、原網站首頁與SEO／Pages。

已用指定七覺支S11中央橘貓作畫風／角色參考，生成四個待確認概念PNG：群島全景1536×1024、六門城池1536×1024、小貓木船透明圖1536×1024、花草增長透明圖2172×724。完整畫面取代三卡／工程圖的主視覺；HTML提供十四主題標記、前三島閱讀彈窗、十一後續旅程說明、關聯線、13城池探索點（止觀合一對）、可展開法義、初始及三次返城演出。圖內無新增中文，念字與標籤為網頁文字。模擬狀態不寫入或清除原型儲存；原工程圖仍從參考入口查看。

原未讀小圖已從最初書架6aaa1af抽取十三個原SVG，保留原幾何並記錄來源雜湊；四聖諦原無同系列圖，以法輪另作標記。十四島關係由實際心智圖核對，非十四關線性修證流程；只有前三島示範閱讀路線。其餘原書均已可讀，不能寫成原書未上架。

這些是作者尚未核定的構圖／角色概念，不稱正式分層美術。背景中的門樓、人物與原有植栽仍扁平；小貓與船同圖。待補正式母圖3600×2200／城池2400×1800，以及對齊門樓／守門者／雙使者／空船／角色新姿勢和動畫層，詳docs/play/visual-v2/ART-BRIEF.md。COMPOSITION.md保留原構圖建議並明記當前畫稿的14島／13城池實際座標，generated-assets.json列實際尺寸／透明度／SHA。尚未將新畫面接管原遊戲閱讀及進度，確認後才完整改版。

驗證：scripts/check-play-visual-v2.py核對66個原型／前三本／首頁SEO保護檔對5056201逐位元不變，十四本現圖與十三原SVG來源／雜湊通過；手機直橫、平板直橫、桌機五尺寸下十四島彈窗、十三城池說明、狀態／圖層／全景／定位及完成回饋正常，模擬零localStorage寫入，無JS／本機HTTP錯誤。只重驗新視覺及保留界線，不因全圖預覽重抄198頁。實際截圖／報告見docs/previews/play-visual-v2/；實機Safari與正式GPU動畫效能未測。

本機根目錄啟動python3 -m http.server 8765後開http://localhost:8765/play/visual-v2/。沒有公開預覽，不將預定網址寫成已上線。不合併main／發布Pages，本輪無發布ZIP／Notion改版寫入事項。

---

# 佛法繪本旅程第一版試做（2026-11-21，未發布）

本次作者明確要求完成可操作試做，不自行合併main／發布，不能沿用其他任務授權。從最新main b9a0dad2建立feat/picture-book-journey-v1，起始工作樹乾淨、origin對應Sutra-Zen/sutra-zen.github.io。新區域play/獨立提供海島閱讀路線、開始／續讀、可略過短過場、三本末頁明確完成、城池0–3狀態回饋、逐本解鎖、第一段旅程完成與原書架入口。

前三本沿用實際原閱讀器：四聖諦29頁、五陰54頁、六處115頁，共198步；沒有另寫簡略故事。各book/index.html只新增一支opt-in module引用，移除此行後與基準逐位元相同；原pages/scenes雜湊亦相同。只在journey參數啟用進度橋接，遊戲模式重用左上回簡介slot為回旅程以免壓口白；原經／回修道地圖／本頁經文、獨立模式、快按、旋轉及原圖經文保留。首頁、#map-heading、14本書架32節點、全站SEO／sitemap／robots／Google原檔與Pages main:/都不改，沒有新增首頁宣傳。

依序／自由模式各存位置，重讀另記replayBook以確保三本完成後仍可中途續讀；完成冊數僅依序且按末頁完成時計入一次；自由選第三本不補完前兩本。進度命名空間sutrazen.play.v1，支援續讀、備份／確認還原、確認清除且不動其他localStorage。格式或儲存異常說明後仍可閱讀；儲存不可用時跨頁與重整不保證續讀。介面繁中完整，另三語只留結構、未提供假完成選單。

城池主採SN35.245六門版，六門／念／止觀雙使者／四大廣場／識／涅槃話語／八正道路完整配置可檢查；漢譯1175四門四識住、四守門四念處另對讀。大正藏使者「正觀」保留，CBETA止／正校記獨立列出。原資料／英譯另一編號已核對固定SHA，直接外站有代理403，沒有宣稱被擋頁面已載入。城池變化僅閱讀回饋，不代表證果、斷結或全14本修學完成。

角色暫引用已核對的七覺支S11原圖中央抱念燈籠小橘貓肖像（SVG視窗，未改原圖），航行用船與念燈籠標記；海島／城池是簡單示意美術。未假稱完成去背立繪或正式場景。待補同角色站立／坐船／探索／閱讀立繪、正式水彩島城及五蓋／波旬演出；不影響前三本完整流程。規格、存檔／語言架構與本機試閱詳docs/play/README.md，來源詳SOURCES.md。

scripts/check-play.py已實際點按走完三本198步及自由六處115步，完成／續讀／重整／原經往返／重讀不重計／自由不計／鎖定直接URL／下載還原確認／壞檔及不可用儲存均通過。手機直橫、平板直橫、桌機五尺寸與旋轉通過，原首頁實際節點三卡／14本／原閱讀入口通過。無JS及本機HTTP錯誤；原正文資料與保護檔逐位元核對、SEO --check及diff檢查通過。截圖／報告見docs/previews/play/。實體Safari及YouTube播放未測，無可用公開預覽服務；本機python3 -m http.server 8765後開http://localhost:8765/play/。預定正式/play/尚未上線，本輪不需發布ZIP或Notion改版寫入。

---

# 安那般那調身卡補完整八法（2026-11-21）

依作者要求，將流程中過短的「以坐姿、肩頭、眼舌與呼吸等細節」改為八項完整白話說明：足、眼、身、肩、頭、齒與唇、舌、息。逐項依本頁既有《菩提道次第廣論》卷十四引述蓮花戒《修次中編／下編》的原文整理，使用編號清單；齒與唇合為一項，沒有誤增為九法。原文來源卡、16項主線與原書119頁不改。新增樣式僅作用於anapana-flow內的posture-eight清單，保留原手機／平板排列與來源連結。沿用上一輪已授權的流程發布維護範圍及main:/ Pages；360×800、390×844、768×1024、1024×768、1280×900實測八項完整、無溢出及來源錨點通過，無JS／本機HTTP錯誤；build-anapana.py --check及build-seo.py --check通過。CSS快取版本同步更新。報告與截圖留存/workspace/artifacts/anapana-eight-posture/；合併SHA與發布／ZIP驗收記於本次PR。實體Safari及影片播放未測。

---

# 安那般那導讀流程正式整合（2026-11-21）

作者已明確回覆「可發佈」，取代下方二稿僅預覽的限制。沿用preview/anapana-study-flow及PR #56，由main 0e3d7cdd的正式安那般那專頁整合已確認設計：綠色主線禪定準備→十六勝行，右上直接顯示完整四組16項及原翻譯備註；暖色調身／數隨止兩張卡平行補充，不另加必經修證關卡。原獨立表格不再重複，原章節入口集中於流程底部。

正式修改anapana/index.html，新增局部命名空間anapana/study-flow.css；沿用既有header、唯一H1、封面、影片與來源卡。十六項、四組名稱、順序與備註核對原表相同；video段落起至頁尾逐位元保留，經文與來源資料／繪本119頁／圖片／閱讀器及首頁14本32節點不改。現有SEO與Google驗證檔保留，建置器讀取既有導讀後僅更新來源卡與SEO，不會覆蓋新流程。

五尺寸360×800／390×844／768×1024／1024×768／1280×900檢查無溢出、截字、卡片排列及手機閱讀順序，四個原入口及來源／延伸錨點通過；15條S02／S04／S08繪本往返路徑、前後翻頁及回導讀正常，無JS／本機HTTP錯誤。build-anapana.py --check與build-seo.py --check通過。實際整合截圖與報告見docs/previews/anapana-study-flow/release-*；實體Safari與YouTube播放未測。沿用Pages main:/，精確mergeSHA、Pages同SHA、正式站與完整固定版本ZIP證據記於PR #56。

此工作環境未提供Notion工具，尚未寫入；待補記文字見docs/releases/anapana-study-flow-notion.md。

---

# 安那般那導讀路線二稿：完整十六項整合右上，僅預覽（2026-11-21）

作者要求先畫符合來源層次的流程初稿、不要發布；本輪進一步建議把原十六勝行表格整合到流程右上。main基準0e3d7cdd，試作分支preview/anapana-study-flow、草稿PR56；只有docs/previews/anapana-study-flow/與本交接紀錄更新。anapana正式導讀、繪本、經文／圖片／建置／SEO及Google驗證檔都不改，不得沿用前一輪SEO發布授權合併此稿。

綠色經典主線及暖色調身／數隨止平行補充維持。二稿將原表四組、完整16項與心悅／心定對照心喜／心攝的原備註，整合進右上十六勝行卡片，分四列顯示；移除草稿下方的獨立表格。逐一比對4組名稱、16項順序與備註文字均相同，沒有新增改寫經義。手機保持主線完整顯示後再列補充；圖示仍表示導讀／參照關聯，不另訂數隨止→觀→十六勝行的必經程序。

來源核對與第一稿相同，詳預覽README（含已核讀PDF134–135）。1200×1200／768×1024／390×844重新檢查完整詞項、備註、卡片無截字／溢出、對齊、閱讀順序與延伸錨點，均通過，無JS／本機HTTP錯誤；實體Safari未測。build-seo.py --check通過。作者確認前不改正式站、不合併main、不發布Pages。

---

# SEO與Google驗證檔：2026-11-21-r2（2026-11-21）

從最新main db3a882b4ec2d4dd7647cbbeef9f4622a214cb84開分支feat/seo-2026-11-21-r2，origin新專案正確、原工作樹乾淨。先讀附件README／seo_pages.json，再讀專案規則。作者最後補充明確授權SEO與Google驗證原檔一起提交發布，取代包內只試閱指示。沿用Pages main:/及管理流程，發布後精確mergeSHA／正式站證據記於本次PR。

15頁只改head：title、description、canonical採原交接JSON逐頁文案，補OG／Twitter及只含真實WebSite／WebPage的JSON-LD，分享圖只引用既存檔。四個實際產生guide head的程式（安那般那／四禪／五根五力／七覺支）最後使用共用site_seo.py；其餘11頁是手維護HTML、既有book建置器不覆寫guide。建置用build-seo.py，檢查用check-seo.py。完整來源追查、逐頁清單及維護指令：docs/seo/README.md。

新增根目錄sitemap.xml（精確15個canonical、無lastmod）與robots.txt（原無規則，維持公開存取，不另改模型訓練政策）；未變更reader的noindex／canonical／標題。根目錄googlee0c995331ec518ae.html原件53bytes，SHA256 05359eab14af74d4d9e757d4c4c179ee57c1c455986e09c0bebbdee637f86225，直接複製附件、不改任何字元或換行。後續不可刪除；建置--check會檢查存在與原雜湊，規則已寫入AGENTS。

所有15頁正文（含經文／書架／32節點三入口／影片與深連結）逐位元不變；reader／原圖／分鏡／CSS及PR54四正勤來源JSON保留。15頁metadata唯一且符合JSON、body與非SEO head保留、sitemap XML／URL集合、robots政策保留與冪等性、原Google檔、本機18網址及14張分享圖HTTP／解碼、4guide重建輸出與4個既有--check均通過；15頁Chromium DOM head／原H1及JS／本機HTTP無錯。報告docs/previews/seo-r2/validation.json。純head變更，未重跑所有繪本每頁；實體Safari未測，首頁CDN測試用既存副本，影片播放未測。

本輪依作者分工，不操作Notion、vidIQ、Google帳戶或Search Console介面的驗證／提交sitemap／成效追蹤。VideoObject缺少完整可信上傳日期等資料，保留為後續選項；不編造日期、FAQ或收錄保證。網站檔案發布成功與Google帳戶已完成驗證／搜尋已收錄是分開的狀態。

---

# 四正勤專頁SN49經號標題修正（2026-11-21）

依作者提供的SuttaCentral固定commit482faafde8b9c52689d7926004706939f573cf2b中譯HTML，核對「相應部49相應 23－34經」及「力量所作等經十二則」；官方檔HTTPS200，且與既存canonical/sn49.23-34.html逐位元相同。將right-effort/index.html的來源標題改為「《相應部》49.23–34（節錄）｜依戒修習四正勤」，同步docs/right-effort/verified-sources.json的同名title。現有建置腳本沒有此標題常值，build-right-effort.py只建置繪本資料，不改其程式或繪本。原始交接／影片錄文中的SN49.23–24保留，未當作本次專頁標題誤植改寫。

兩份實作檔逐位元比對，均只替換一次標題；經文節錄、莊春江譯者資訊、中譯sn49.23-34/zh/zhuang及巴利sn49.23/pli/ms按鈕、六格小花、所有繪本／圖片／CSS不變。既有建置--check通過。360×800、768×1024、1024×768檢查標題換行與無水平溢出，兩按鈕實際另開分頁並發出原網址請求；無頁內JS／HTTP錯誤。

**尚未完成外站載入驗收：** 本環境連suttacentral.net兩網址均被代理網路政策403封鎖，Chromium報ERR_TUNNEL_CONNECTION_FAILED；不得宣稱SuttaCentral實際內容已正常載入。已向作者提出允許suttacentral.net並套用後重試的需求。報告／截圖見docs/previews/right-effort-source-title/。沿用main:/ Pages；本次合併SHA、正式本站標題與固定版本完整ZIP結果記入PR。實體Safari未測。

此工作環境未提供Notion工具，尚未寫入；待補記docs/releases/right-effort-source-title-notion.md。

---

# 安那般那繪本出處補完整書名及卷次（2026-11-21）

依作者要求，將繪本S10之Q32–Q38的「蓮花戒大師《修次中編／下編》（《廣論》引述）」改為「蓮花戒大師《修次中編／下編》（《菩提道次第廣論》卷十四引述）」。修改verified-sources.json的readerSourceLabel並由既有建置器同步14頁；更新book-data.js快取版本。導讀原已使用完整名稱，維持不變；119頁、118段口白、41筆原引文、時間、分鏡、圖片及閱讀操作全部保留。

建置／--check通過，資料逐位元比對確認僅14個source字串變動。390×844、768×1024、1024×768共42個受影響頁狀態，來源換行、無水平溢出、前後翻頁與經文視窗通過；無JS／本機HTTP錯誤，實體Safari未測。報告與截圖見docs/previews/anapana-guanglun-source/。沿用本書已發布內容的維護授權與既有main:/ Pages流程；實際合併SHA、正式站與固定版本ZIP記入本次PR。

此工作環境未提供Notion工具，尚未寫入；待補記docs/releases/anapana-guanglun-source-notion.md。

---

# 全部心智圖節點統一三張配色入口（2026-11-21）

作者已確認配色試排並明確要求「每一個心智圖點下去的介面都改成這樣，可直接發佈」，取代上一輪只試閱的限制。由最新main02843bde延續試排，實作分支feat/map-topic-resource-cards。32個可點節點皆採專頁說明／翻頁繪本／繪本影片三張卡片，淡紫／淡藍／淡珊瑚配色、左側色線及圖示底框沿用已確認設計。

30個主題及子項直接連到對應十四本的導讀、閱讀器與原YouTube網址；道路總說與相關內容總說是跨主題總覽，前兩卡明寫「從書架選擇主題導讀／繪本」，影片卡連既有影片區；點擊頁內入口會關閉彈窗。原精簡說明、所有標題、原影片網址及新分頁行為保留，書架／十四本／插圖／經文／首頁iframe不改。共用樣式改名map-topic-resources.css，新增節點應沿用此結構。

五尺寸160個彈窗狀態、70條十四本導讀／繪本／圖片／前後翻頁／回地圖路徑及總覽跳轉／影片新分頁通過，無JS／本機HTTP錯誤或水平溢出；原說明逐節點核對、所有相對入口及首頁腳本語法亦通過。驗證與截圖見docs/previews/map-topic-resources/及scripts/check-map-topic-resources.py；正式發布後同SHA的Pages建置、正式站驗收與完整ZIP結果記於本次PR。實體Safari與YouTube實際播放未測；Chromium測試使用既存CDN副本，正式站透過TLS驗證的HTTPS回應驗收。

此工作環境未提供Notion工具，尚未寫入。待補記文字：docs/releases/map-topic-resources-notion.md。

---

# 修道地圖三入口試排，先截圖確認（2026-11-21）

作者明確指定此為重要改動，先試作截圖、不要發布。從最新main02843bde建立preview/map-three-entry-links，僅五根五力總說試排三入口：專頁說明（完整導讀與經典出處）、翻頁繪本（依自己的步調閱讀）、繪本影片（連續觀看，免翻頁）。上方三段精簡說明完全不改，原影片ID與新分頁行為保留，導讀／閱讀器直接使用既有路徑。三張同樣式可點卡片，以圖示／箭頭區分，取代舊影片大框及合併導讀繪本連結。

作者後續要求加底色：專頁說明淡紫、翻頁繪本淡藍、繪本影片淡珊瑚，搭配同色細邊／左側色線與白色圖示底框。只調整樣式，文案、排列、連結及其他內容不改；五尺寸已重新檢查並更新截圖。

map-topic-preview.css僅作用新卡片；dhammaData其他節點、所有十四本與iframe不動。五尺寸與三連結／關閉／無溢出驗證通過，實際截圖與限制見docs/previews/map-three-links/。影片未測實際播放、實體Safari未測。作者確認前不得將此試排合併main或發布，不能沿用前幾輪發布授權。確認後再決定其他節點完整套用，不將單節點prototype當成全站已改。

---

# 四不壞淨第1幕原圖錯字替換（2026-11-21）

作者以1107518A-B643-40F7-82D9-CE2C27F541A9.PNG.zip提供修正隨法行／隨信行／須陀洹／涅槃的正式圖片；PNG1679×937、4104182bytes，SHA-256 e0f4cd6a9d12e19b35aded3ea027a00c6e6d7731ff37b41daf9abd762892245a。直接保留原PNG，未重繪、裁切或轉檔。原IMG_0393.jpeg及原manifest留存，新增replacement-assets.json，image-assignments.json新增S01→assets/S01-corrected.png；建置器同時驗原素材與替換素材。第1幕12頁改用新圖／尺寸，總95頁、原93筆口白及所有經文／時間／分鏡／疊字不改，之前S06僧不壞淨／S07聖戒對應維持。初始HTML圖片及資料快取同步更新。

五尺寸85個S01及鄰幕／收尾狀態，原圖SHA與完整比例、上下字幕／經文、目錄／翻頁／快按／旋轉／讀經／末頁重讀／回地圖通過，無JS／本機HTTP錯誤及溢出。見docs/previews/four-purities-corrected/。依作者持續維護發布授權，以PR合併main並核對Pages同SHA、正式新站圖片／資料與固定版本完整ZIP；實際證據補於PR。Notion工具未提供、尚未寫入，待補記docs/releases/four-purities-image-notion.md。實體Safari未測。

---

# 十四本回修道地圖與閱讀格式統一（2026-11-20）

作者明確要求統一加入回修道地圖並發布。從main a3dc88dc建立fix/unified-reader-map-navigation；前九本補直接返回../../index.html，十四本固定閱讀原經／回修道地圖同一組位置，前三本經文按鈕改本頁經文。共用reader-controls.css以實際scene寬度留出左下兩連結空間，避免五陰等書舊gutter值造成壓文；觸控manipulation及末頁重讀維持。

另實測發現前四本仍把字幕與經文疊在橫式圖上，直式負邊距亦壓圖。這四本及八正道無疊字頁用新增reader-layout.js／共用CSS保留圖外上下欄、完整原比例及響應式量測；八正道原overlay-scene、心經直書、純文字／結語及每書圖中文字／疊字資料均保留。來源／故事／原圖、各書原有JS與CSS、內嵌腳本及styles逐檔不改，不重做內容或閱讀器。早期七本沒有後期圖片放大的差異已在audit記錄，本輪專注共同導航及呈現修正。

五尺寸1115頁狀態、988圖文幾何、70來源／返回動線、70旋轉、58讀經視窗及末頁重讀／快按通過，無溢出、JS／HTTP錯誤。詳見docs/previews/reader-navigation/及scripts/check-reader-navigation.py。七覺支離線ZIP同步共用CSS，29檔CRC／全部雜湊與本機返回入口驗證通過。新書規則加入AGENTS，後續不可再漏返回地圖。

正式網域允許設定已套用；本次發布後核對Pages／managed workflow同SHA、HTTPS原始檔及正式URL瀏覽器動線，證據與固定SHA完整ZIP記入PR。瀏覽器的代理憑證以具TLS驗證的urllib傳送原站回應處理，首頁CDN測試用下載副本；非實體Safari驗收。Notion工具未提供、尚未寫入，待補記docs/releases/reader-navigation-notion.md。

---

# GitHub改名銜接與根網域發布（2026-11-19）

本專案已由原rooneyflower-star/sutrazen-map改名為 **Sutra-Zen/sutra-zen.github.io**，GitHub ID仍1441581789，main基準2ec341a6完整保留十四本與最新安那般那修正。正式網址 **https://sutra-zen.github.io/**，不加舊專案前綴。首次檢查工作目錄/workspace/sutrazen-map、main且工作樹乾淨，沒有丟棄或重設修改；固定掛載名稱保留，origin已更新為https://github.com/Sutra-Zen/sutra-zen.github.io.git。雲端儲存庫設定仍使用相同repository_id，不應因資料夾舊名另建或覆蓋專案。

已讀AGENTS／PROJECT／本HANDOFF及實際程式，核對GitHub Pages API：legacy，main的根目錄/，無CNAME，HTTPS強制，正式網址如上。GitHub管理dynamic/pages/pages-build-deployment，沒有本庫自訂workflow；本次沿用分支PR合併main後自動發布，不更換來源或部署平台。最新確認結果存docs/previews/site-migration/initial-state.json；發布後同SHA建置／workflow與完整ZIP證據記入本次PR。

網站HTML／CSS／JS本身採相對路徑，沒有舊帳號或舊站網址，也沒有需修正的/sutrazen-map/前綴；全部網站程式／原圖／繪本內容逐檔不改。已更新README、AGENTS、PROJECT、維護中的試閱與待補記文件網址，四支舊檢查程式的預設本機網址改為根路徑。原作者交接檔、原始prompt／manifest與已存歷史報告保留，不為改名破壞原始雜湊。

遷移檢查scripts/check-site-migration.py與報告／截圖docs/previews/site-migration/。本機已檢查29份網站HTML、325個相對資產／連結；五尺寸十四本入口、圖片、前後翻頁、返回導讀再回首頁共70狀態通過，無JS或本機HTTP錯誤。管理瀏覽器的外部CDN連線受限制，本機測試明確使用既存Tailwind與下載的Lucide副本，不代表CDN外站驗收。

**直接正式站瀏覽驗收待完成：** 現行環境允許清單只有舊站host、沒有sutra-zen.github.io，實際CONNECT收到403；已請作者在環境設定新增並套用。GitHub API可讀寫／發布，此403不等於GitHub Pages發布失敗。未核准前不得宣稱正式站HTTP／圖片／翻頁已實測，套用後需重試新網域。本機Chromium測試不等於實體Safari。此環境未提供Notion工具，尚未寫入，待補記docs/releases/site-migration-notion.md。

---

# 安那般那：安靜處經文與論師漫畫聚焦（2026-11-19）

依作者對已發布本書的修正要求，S02-P06直接補《雜阿含經》第803經「或入林中、閑房、樹下，或空露地，端身正坐，繫念面前。」節錄，取代原補充說明；已對本庫固定版本原典SHA及文字核對，節錄末標點作句號。來源可從經文區／本頁經文視窗連回既有sa803卡。五筆中部118經標題移除「（影片譯文）」，引文本身不改、不冒署譯者。reader-edits.json保留公開修正，原交接41筆／118段及圖不改。

S10依P03–04／05–07／08–11／12–14依次亮起四欄，P01–02總說全幅；S11依P01–04數息、P05–07隨息、P08–09止三欄聚焦，P10–12收尾全幅。沿用共用76%遮罩、完整圖百分比、放大與旋轉同步；S10小圖的圖外五官標籤只在第三格或總說顯示。既有S04–08遮罩／119頁／12幕／12條疊字／口白／其他來源內容與導讀不改。

驗證腳本scripts/check-anapana-commentary-focus.py：五尺寸595頁狀態、130主按鍵漫畫狀態、35放大／旋轉狀態及來源往返／快速點按通過，無JS或本地HTTP錯誤。報告／橫直式截圖docs/previews/anapana-commentary-focus/。依本書持續發布維護授權經PR更新；實際Pages同SHA與固定版本完整ZIP結果記入PR後才聲稱上線。實體Safari未測。此工作環境未提供Notion工具、尚未寫入，待補記docs/releases/anapana-commentary-focus-notion.md。

---

# 書架說明移除與兩篇導讀重寫（2026-11-19）

依作者指示移除首頁書架冊數與製作中說明，14本書架／連結不改。七覺支原導讀取每幕第一句，造成念等卡片無定義；改為七項完整說明（含意義、修習及白話譬喻），另以文字說明火候／念兼助及覺支生起圓滿。五根五力導讀改為僅五項「根／力」卡片，每項整合SA646法門對應及SA647進一步說明，移除其餘故事分鏡卡；原經來源區保留。

文案存docs/seven-factors/guide-topics.json與docs/five-roots-powers/guide-topics.json，建置器同步，七覺支離線包更新導讀。繪本資料、口白、原引文、程式與插圖不改。五尺寸兩導讀無水平溢出、全部60次卡片閱讀器入口核對；來源區及閱讀器逐檔與原版相同。報告／截圖docs/previews/guide-explanations/。本次承接兩本發布後維護，Pages及完整ZIP結果記入PR。Notion工具未提供、尚未寫入，待補記docs/releases/guide-explanations-notion.md。

---

# 七覺支末段圖片與結語修正（2026-11-19）

同圖在第36段縮小，是共用reader-at-end樣式晚載入覆蓋本書寬度；原結語放在畫面下方不易發現。依作者指示，36段原故事後加入獨立可翻閱的經典依據／走入經藏的起點結語，主按鍵讀到結語才重讀。原12圖與36段／引文完整保留，原稿資料不改。插畫頁寬度以較高選擇器優先級保持最大完整圖，文字結語沿用既有afterword版型。離線ZIP同步。五尺寸驗證第35／36段圖寬一致、結語可見、前後翻閱／旋轉／重讀；實體Safari未測。發布後Pages及固定SHA備份見本次PR。Notion工具未提供、尚未寫入，待補記docs/releases/seven-ending-notion.md。

---

# 七覺支連續閱讀修正與專頁精簡（2026-11-18）

依作者指出第一個覺支像被跳過，從main fe9c5d9建立fix/seven-factors-continuous-reading，承接本書發布後維護。核對book-data.js與原稿：36段口白／時間／16引文區間完全保留，沒有因中斷遺失；問題是主按鍵直接換圖頁，導致同幕後續段落須用另一組控制才能讀到。

- 主上一頁／下一頁、方向鍵與滑動全部改為同一條36段順序，讀完當幕段落才換圖。保留12幅圖與原幕目錄，移除上方獨立換段控制；計數同時顯示36段進度／12圖頁。末頁重讀僅在第36段觸發，不會一進第12幕就跳回開頭。舊scene/page/cue連結與儲存位置仍可用。
- 專頁移除下載繪本按鈕及底部原片經典出處截圖連結；原經來源卡保留，原圖／交接檔不刪除。建置器同步，離線ZIP也更新相同翻頁行為，閱讀器快取已更新。其餘13書／共用檔／首頁／Pages設定不改。
- 本次新回歸以真正主按鍵走完36段，五尺寸正向180、反向180、離線包正向180狀態，逐段核對原口白／時間對應引文及焦點，確認含「第一個，是念覺支」。另驗鍵盤、模擬滑動、旋轉重載與第12幕全部六段、最後重讀。結果及截圖見docs/previews/seven-sequence/；先前舊版測試是直接操作段落選單，未涵蓋主按鍵完整閱讀路徑，不能用來證明此問題不存在。
- 實體Safari未測；離線仍以解壓本機HTTP＋封鎖外部來源驗證。發布後於本次PR核對Pages／公開檔案／固定SHA完整ZIP。Notion工具未提供、尚未寫入；待補記docs/releases/seven-sequence-notion.md。

---

# 第14本《七覺支》發布授權（2026-11-18）

作者明確指示「可直接發佈」。**此授權取代下方第14本的審閱限制，允許將PR #43合併main並發布GitHub Pages。** 發布已驗收的同一版本，只移除導讀／閱讀器noindex、更新正式快取與重新打包相同離線內容；不改12頁、36段口白、16引文區間、14中心疊字及S11聚焦／操作。原13書與Pages設定不改。

- 導讀：https://sutra-zen.github.io/seven-factors/
- 繪本：https://sutra-zen.github.io/seven-factors/book/
- 離線包：https://sutra-zen.github.io/downloads/SutraZen-Seven-Factors-Offline.zip
- PR #43發布後記錄實際合併SHA、對應成功Pages建置、公開檔案／離線包與固定SHA完整ZIP驗證。既有180線上／180離線段落狀態、120放大字框及13書回歸驗收沿用；發布前重核生成／原檔SHA／JS與已驗收內容不變。
- 離線驗收仍是解壓後本機HTTP＋封鎖外部連線，不代表file://直開、實體Safari或iPad下載解壓流程已測；音軌精校及外站畫面亦未驗證。限制隨ZIP與README保留。
- 此工作環境未提供Notion工具，尚未寫入；待補記docs/releases/seven-factors-notion.md已更新為正式發布。

---

# 第14本《七覺支》十二頁試閱（2026-11-18）

從最新main `99b1a1d96169917ad682f8df72649b0da1cd8388` 建立 `feat/seven-factors-review`（草稿PR #43）。本輪只交付預覽與實測，**不得自行合併main或部署新書，不能沿用第13本發布授權。** 正式站仍13本；書架14／七覺支總說的新入口只在本分支。

- 兩包CRC與15份原檔／13圖SHA完整保留於docs/seven-factors/。原稿只有Markdown／Prompt，storyboard.json與scripture-catalog.json由本次逐句整理，保持36段口白與原時間，不冒稱原作者JSON。01–12依原序，08特寫／09坐姿核對，13出處截圖只供專頁來源連結，不額外加入故事頁。
- 依作者指定12頁，每幕一個圖頁；上方新增同樣式上一段／時間選單／下一段切換同頁口白、當時引文與聚焦，主左右／下方按鍵仍切圖頁。最後頁下方放既有經典依據與走入經藏的起點結語、主按鍵回第一頁，不另加第13頁。旋轉與重載保留頁及段落。
- 14條疊字採本書指定的中心百分比錨點，translate(-50%,-50%)是本書正確做法，不套舊書左上規則。覺支字高13%／五蓋與火候9%依完整原圖比例換算cqw，正常／放大同步。S11只加昏沉／浮動，S12原有七牌不重疊。第11幕第4段左42%聚焦、第5段右42%聚焦，中央16%念燈保留，其餘段全幅。
- 16個原片經文區間按時間配對，落實S04／06／10／11同幕換文；解說輕安，引文保留猗息／猗覺分。導讀五張來源卡使用已讀官方固定SA713／714／715／810及MN10原文，影片錄文與原典差異另存REVIEW，不冒署名莊春江。其他13書／共用檔／Pages配置／14影片逐檔不改，根資料只解鎖書架14與追加七覺支總說入口。
- 主分支實際沒有下載／離線程式，本書新增同來源按鈕樣式的離線ZIP，29檔約6.7MB、無CDN／遠端圖片或Base64。含本機啟動腳本與操作說明，外部影片／原經網址仍需網路。不要宣稱沿用不存在的下載器。
- 五尺寸360×800、800×360、768×1024、1024×768、1440×900：180線上段落狀態＋180實際下載ZIP／解壓後離線段落狀態、120個放大字框均通過；書架／地圖、13舊書入口／翻頁／返回正常。追加五尺寸最後結語與最新ZIP內容檢查通過。12頁PDF的36段及16引文全文保留；37張截圖與報告在docs/previews/seven-factors/。
- 離線實測是本機HTTP供應解壓檔並封鎖所有其他來源；file://被管理Chromium政策禁止（ERR_BLOCKED_BY_ADMINISTRATOR），未驗證直接雙擊HTML。實體iPad／Safari、iPad下載解壓流程、外部影片、音軌精校及外部註解頁呈現尚未驗證，不把模擬說成實機。沒有公開互動預覽主機，交付PDF、ZIP與本機HTTP路徑。
- 此工作環境未提供Notion工具，尚未寫入；待補記docs/releases/seven-factors-notion.md。

---

# 五根五力移除片尾出處圖（2026-11-18）

依作者截圖移除繪本第75頁經典出處圖，承接本書發布後維護。74段故事直接接經典依據結語，總頁數75、目錄十幕。原74段口白／時間／引文、五條疊字及專頁經典出處不變；原圖與交接檔留存，不刪除。建置器及校稿PDF同步移除該頁，舊第76頁連結與儲存頁碼落到新末頁，快取更新。本次僅核對五尺寸末頁／翻頁／重讀／舊連結與原內容一致性，實體Safari未測。發布後Pages及固定SHA ZIP記於本次PR。Notion工具未提供、尚未寫入；待補記docs/releases/five-roots-remove-credits-notion.md。

---

# 第13本《五根五力》發布授權（2026-11-18）

作者明確指示「可以直接發佈五根五力」。**此授權取代下方第13本的審閱限制，允許將PR #41合併main並部署GitHub Pages。** 發布已驗收的同一版本，移除導讀／閱讀器noindex、更新正式快取版號，不改十幕、74段口白與時間、14引文卡、五條疊字、來源圖／結語共76頁及原十二書。

- 主題專頁：https://sutra-zen.github.io/five-roots-powers/
- 繪本：https://sutra-zen.github.io/five-roots-powers/book/
- 發布經PR #41；實際合併SHA、對應成功Pages建置、公開檔案及固定SHA完整ZIP驗證，於發布後記入該PR，不以先前審閱檔代替正式備份。
- 先前五尺寸380頁面狀態、25放大疊字及5來源圖放大狀態沿用；發布前重核生成一致性、原素材／原書不變與JS語法，發布後驗證實際公開檔案。不因發布宣稱已完成實體Safari、影片播放、音軌精校或引文版本差異的校勘。
- 此工作環境未提供Notion工具，尚未寫入改版頁；待補記docs/releases/five-roots-powers-notion.md已更新為正式發布紀錄。

---

# 第13本《五根五力》完整試閱（2026-11-18）

從最新main `2376c9cafb4b59e5eeba6aaa2833ec3c900497fc` 建立 `feat/five-roots-powers-review`（草稿PR #41）。本輪要求完成製作、提供預覽與測試；新書先供審閱，**不要自行合併main或部署，不能沿用其他繪本的發布授權。** 同輪安那般那S08遮黑已另經PR #40發布，main仍只有12本可讀；以下第13本書架／地圖變更只在審閱分支。

- 兩包CRC核對後合併，14份原檔與11圖完整存docs/five-roots-powers/；原包沒有README／manifest，本次補充文件與收件雜湊記錄另明標。S01晴天無牌、S03五牌已烘焙、S09風雨版本已目視核對。S04/S05寬1671、S10寬1670，其餘正圖寬1672，原比例保留。
- 新增five-roots-powers/導讀及book/，沿用安那般那上字幕／完整圖／下經文、橫式左右／直式下方按鍵、目錄、讀經、放大、末頁重讀。74段原口白與近似時間完整，另加可放大的原sources.png及共用經典依據結語，共76頁、十幕目錄。
- 五組黑字的x/y完全依原稿，左上錨定於實際圖片：信60/46、精進73/11、念77/11、定77/11、慧64/11。原稿未指定寬度字級，試排寬12%（精進18%）／5cqw，另存overlay-layout；S03不加字，放大與旋轉同步，不聲稱精準還原影片。
- 14張原稿引文卡與逐段配對保留，S02樹根抗風是補充說明；SN48.43中央島河流、SA654棟樑不混用。導讀五張來源卡依官方固定原檔直接顯示，中文優先／古漢譯／莊春江中譯／註解或巴利對照格式同舊書。影片與原典措辭差異另見REVIEW，未自動改稿或把影片文字冒署名莊春江。
- 380個頁面狀態、25個放大疊字與5個來源圖放大狀態通過，五尺寸無水平溢出／本機HTTP或JS錯誤，書架13與原地圖入口、其他12本入口及操作回歸通過。根資料只改五根五力節點與書架13，原14影片、其他節點、12舊書／共用檔／Pages設定逐檔不變。22頁PDF完整74段及14筆引文全文核對通過；30張實際截圖、報告與本機HTTP路徑在docs/previews/five-roots-powers/。
- 無公開互動預覽主機，PDF／截圖可直接閱讀，不能把GitHub HTML檔案頁當成網站。實體Safari、外站影片與台大獅子吼頁面呈現、音軌精校及引文版本差異尚未驗收。此工作環境未提供Notion工具，尚未寫入；待補記docs/releases/five-roots-powers-notion.md。

---

# 安那般那止觀四式聚焦（2026-11-18）

依作者新增指示，從main b362653建立fix/anapana-four-ways-focus，承接本書發布後維護。S08先止後觀、先觀後止、掉亂後止、止觀並行四欄依P06–08、P09–11、P12–13、P14–15切換，P01–05總說全幅。沿用共用76%遮罩，放大／旋轉同步，不改原圖、119頁資料或口白／引文。位置見docs/anapana/panel-focus.md。

五尺寸75個受影響頁面及20個放大狀態、目錄切幕清除、快速翻頁與旋轉保留頁碼通過；結果與8張截圖在docs/previews/anapana-four-ways/。實體Safari未測。發布後於本次PR核對Pages與固定SHA完整ZIP。Notion工具未提供、尚未寫入，待補記docs/releases/anapana-four-ways-notion.md。

本次作者同時交付五根五力兩包，已在工作區安全合併並核對11圖；新書另從這次main建立審閱分支，不因安那般那維護授權而發布新書。

---

# 四如意足漫畫逐格聚焦（2026-11-18）

依作者對已發布四如意足繪本的修正要求，從最新main `7f19874e1380102577eae1a6a34f2bf6a99a7326` 建立 `fix/iddhipada-panel-focus`，承接本書的發布後維護授權。

- S01鐵球到木棉四欄：P01–04第一格、P05–09第二格、P10–12第三格、P13–14第四格；P15收束全幅。S06四種偏差二乘二：P50左上、P51右上、P52左下、P53右下；P48–49介紹及P54–55收束全幅。S08四欄是整體總覽，沒有單格敘述，保持全幅。
- 使用既有共用picture-panel-focus.js/css，一格明亮、三格76%遮黑。框線以完整1672×941圖片實測，保留格間留白；放大與旋轉同步。資料與全書P編號配對見iddhipada/book/panel-focus-data.js及docs/iddhipada/panel-focus.md。
- 注意本書paragraphNumber是全書段號，不同於安那般那的幕內段號；共用遮罩呼叫使用currentIndex - scene.start + 1，避免第六幕錯位。切幕／非漫畫／結語清空遮罩。
- 原82頁book-data.js逐位元組不變，81段口白／時間、11卡及13疊字、全部原圖／來源／PDF不改。共用檔案、首頁、其他11本與Pages設定不改。
- 生成一致性與素材雜湊通過；五尺寸360×800、800×360、768×1024、1024×768、1440×900的Chromium觸控模擬，115個漫畫頁面狀態、40個放大狀態及35個非漫畫狀態全部通過。核對字幕／經文／圖內標籤完整、比例／遮罩座標／無水平溢出、目錄、讀經捲動、旋轉保留頁碼、快速翻頁與末頁重讀。19張截圖及報告見docs/previews/iddhipada-focus/。實體Safari尚未測；不宣稱重跑全書410個狀態。
- 發布後核對合併SHA、對應Pages建置、公開檔案與固定SHA完整ZIP，記於本次PR。此工作環境未提供Notion工具，尚未寫入；待補記docs/releases/iddhipada-focus-notion.md。

---

# 四禪閱讀整理／安那般那十六勝行逐格聚焦（2026-11-18）

依作者對已發布繪本的修正指示，從最新main `e578c2a85131c646ad4986e8c1367d7d60f8e652` 建立 `fix/jhanas-table-anapana-focus`，承接這兩本的發布後維護授權。

- 四禪S10原圖已有完整表格，移除圖下重複HTML比較表及讀經視窗轉錄，建置器與24頁校稿PDF同步；主題專頁的獨立表格保留。S05「瞋恚」x29%、寬14%不變，y29%移至17%，避開臉部，詳見overlay-layout與REVIEW。原圖、130段字幕／時間、8筆原經與131頁不變。
- 安那般那S04–S07身受心法共16格，使用既有共用遮罩，當頁一格亮、三格76%遮黑。四幕介紹與收束回全幅，放大與旋轉同步；框線以完整1672×941原圖的格界計算，保留米色外框與間隙。配對存panel-focus-data.js，幕內P編號／格位與像素範圍見docs/anapana/panel-focus.md。原119頁資料、118段口白、41筆引文及12疊字全部不改。
- 兩本既有上方字幕／完整圖片／下方經文、目錄、按鍵、放大、讀經與末頁重讀維持；共用檔案、首頁、其他10本、來源與Pages設定不改。S12純文字總覽沒有重複圖表，保留。
- 生成一致性、原檔雜湊及來源逐筆不變核對通過；Chromium觸控模擬360×800、800×360、768×1024、1024×768、1440×900，本次340個受影響頁面狀態與80個聚焦放大狀態通過，無本機HTTP或JS錯誤。檢查快速點按、目錄、讀經捲動、上下頁、返回導讀、旋轉頁碼與末頁重讀。報告與19張截圖見docs/previews/reading-focus/；實體Safari未測，不冒稱重跑全書全部狀態。
- 發布後核對對應成功Pages建置、公開檔案與固定合併SHA完整ZIP，結果記入本次PR。此環境未提供Notion工具，尚未寫入；待補記docs/releases/reading-focus-notion.md。

---

# 四禪移除片尾出處頁（2026-11-18）

依作者截圖指示「這頁出處不需要了可移除」，從main `e3806f255ca1ed020b58b8d03f03d61686f56c3c` 建立 `fix/four-jhanas-remove-credits`，承接本書已授權的上線修正。

- 刪除原第131頁的整張片尾出處圖及該頁出處說明；P130故事結束後直接接閱讀說明／經典依據，總頁數由132改為131，目錄仍是十幕。原130段字幕、時間、八筆經文及配對、7條疊字與原有操作不改，導讀原經區保留。
- 建置器同步移除該頁，避免重建恢復。原交接README要求附片尾的歷史說明由本次作者指示取代；原圖、原始ZIP內容與雜湊記錄僅留存，不刪除或重繪。校稿PDF也移除此圖，現為24頁。
- 舊第132頁網址及舊儲存頁碼自動落到新的最後一頁，避免移除一頁後跳回開頭；快取版號已更新。閱讀器現在131頁，回到第一頁功能維持。
- 生成一致性、原檔SHA、JS語法與前130頁逐筆不變核對通過；本次只重測五尺寸末三頁、前後翻頁、最後頁重讀、舊連結／記憶／旋轉重載，結果與截圖見docs/previews/four-jhanas-ending/。先前660狀態報告為原132頁版本的歷史驗收，不冒稱新版本已重跑全部655狀態。實體Safari未測。
- 發布後應核對Pages、公開資料及固定合併SHA ZIP。此環境未提供Notion工具，尚未寫入；待補記docs/releases/four-jhanas-remove-credits-notion.md。

---

# 第12本《四禪》發布授權（2026-11-18）

作者本輪明確指示「直接發佈吧」。**此授權取代下方四禪的審閱限制，允許將PR #36合併至main並發布GitHub Pages。** 發布已驗收的同一版本，移除導讀／閱讀器noindex與試閱標示、更新正式快取版號；不變更十幕、P001–P130、Q01–Q08、原圖、7條疊字與既有十一書。

- 專頁：https://sutra-zen.github.io/four-jhanas/
- 繪本：https://sutra-zen.github.io/four-jhanas/book/
- 發布經 [PR #36](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/36)。實際合併SHA、對應成功Pages建置、公開檔案與固定合併SHA完整ZIP，記錄在PR最後發布驗證；不以先前審閱ZIP代替正式備份。
- 既有五尺寸660頁面狀態、35放大疊字及20分格放大狀態驗收結果沿用；發布前重核生成一致性、原檔SHA、JS語法、相對路徑與原書不變。實體Safari、外部影片播放、音軌精校及來源斷句差異仍依REVIEW記錄，不因發布宣稱已完成。
- 此工作環境未提供Notion工具，尚未寫入改版頁；待補記 `docs/releases/four-jhanas-notion.md`。

---

# 第12本《四禪》實作與審閱（2026-11-18）

從最新main `c4e6670d30416b4203767287cf14cd754dea8dd7` 建立 `feat/four-jhanas-review`（[草稿PR #36](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/36)）。作者本次要求製作與驗證，尚未明確授權新書發布；**勿自行合併main或部署，也勿沿用前一本四如意足的發布授權。**

- 新增 `four-jhanas/` 主題專頁、`four-jhanas/book/` 閱讀器；在本分支接上書架第12本及原有四禪地圖節點。14支影片不變，12本可讀、2本鎖定僅屬此分支。
- 作者ZIP的15份原檔完整存 `docs/four-jhanas/`；CRC、SHA256SUMS、11圖尺寸／解碼核對。10幕、P001–P130字串與時間完整保留，另接片尾出處與共同經典依據結語，共132頁、10幕目錄。
- S08使用9A373B0F-ECD4-4060-971F-47B1ED7DDFEF.jpeg，S09使用3A1C9428-025F-40E8-8A5C-0E400BAE3862.jpeg；已目視確認第四禪第三格「捨淨念、一心」。不帶入兩張停用舊圖，原圖不改，網頁使用同尺寸WebP。
- 沿用安那般那的上方字幕／完整原圖／下方經文、目錄、讀經視窗、放大、橫直式控制與末頁重讀；共用元件不改。7條圖內疊字以圖片左上百分比與cqw定位。S01由戒生定位於右下；S02原建議壓到窗框，調至y45.2%、1.8cqw，落於窗下貓額上方，詳見overlay-layout與REVIEW。原圖牌字不重疊。
- 四禪各幕四直欄依【第幾格】採既有76%遮黑聚焦，總覽收束回全幅，放大旋轉同步；不拆裁原圖。S10完整表格外另提供可選取HTML文字表，圖外口白與原經不混用。
- Q01–Q08原文分段從JSON逐筆提取，定義／第四格譬喻依段切換。前五幕不補造Q卡，僅列經名與主題連到導讀。已讀官方固定版DN2莊春江中譯、SA483古漢譯，導讀有戒／護根／正念正知／知足／五蓋與四禪的分類節錄；來源、SHA、比對與斷句差異獨立保存。
- 其他舊書資料與原圖均不改；驗證器逐檔比較既有十一書、共用CSS／JS及Pages設定。完整檢查／PDF與橫直式截圖見 `docs/previews/four-jhanas/README.md`；實體Safari、外部影片播放及音軌逐字聽校未測。時間約1–3秒誤差，不冒稱精準字幕。
- 本次沒有公開互動預覽主機，交付PDF、截圖及已驗證的本機HTTP試閱方式。Notion未讀寫；原始交接不依賴外部Notion。
- 實測360×800、800×360、768×1024、1024×768、1440×900全132頁，共660頁面狀態、35放大字框與20分格放大狀態通過，無本機HTTP／JS錯誤。逐段字串／時間／Q配對、原圖比例、疊字座標、來源往返、翻頁／目錄／重載旋轉保留頁碼／快速按鍵／末頁重讀／書架及地圖／舊十一書入口通過；25頁PDF的130段字幕及8筆完整引文全文核對通過。

---

# 四如意足公開經文與內部註記整理（2026-11-17）

依作者對已發布繪本的修正指示，從main `97dc5fb6496accbcae16fa8f1c02fb64cc5e70ca` 建立 `fix/iddhipada-scripture-copy`，承接本書發布後的文字修正。

- S08四頁的公開Q09直接使用已核對SN51.11〈以前經〉莊春江中譯漏盡段；標示經名及譯者，移除「影片下緣摘錄」與轉錄／譯者未定／神通比較等作者說明。原交接與影片錄文仍保留，不把它們冒署名為莊春江。
- S03–S05的精進定、心定、觀定移除提到Q03的內部對照句，其餘譯意與經文不動。原始P／Q編號仍供程式配對，不作讀者介面文案。
- 修訂獨立存 `docs/iddhipada/reader-edits.json`，建置器、閱讀器與校稿PDF同步使用；原30份交接檔、9張圖、81段口白／時間／頁碼、13疊字、11卡配對及操作不改。空的作者說明不產生空白段落；閱讀器資料／程式快取更新。
- 生成一致性、原檔雜湊、既有瀏覽器驗收及PDF全文核對結果見本次PR；圖上字幕／圖下經文、橫直式按鍵、來源往返維持既有方式。實體Safari與外部影片播放未另行驗收。
- 發布後核對實際Pages建置、公開閱讀器資料及快取版本，並提供固定合併SHA的完整ZIP。此環境未提供Notion工具，尚未寫入；待補記 `docs/releases/iddhipada-scripture-copy-notion.md`。

---

# 第11本《四如意足》發布授權（2026-11-16）

作者於交付審閱版後明確指示「直接發布吧」。**此授權取代下方本書原審閱限制，允許將PR #34合併至main並發布GitHub Pages。** main仍以 `140f62221726485916f3992d8ea6f5782e7507b5` 為基準，發布同一審閱內容；只移除導讀／閱讀器noindex及試閱標示、改用正式快取版號，不改9幕、81段口白、11筆Q卡、13條疊字、原圖或既有十本。

- 正式導讀：https://sutra-zen.github.io/iddhipada/
- 正式繪本：https://sutra-zen.github.io/iddhipada/book/
- 發布經 [PR #34](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/34)；實際合併SHA、Pages建置／公開檔案核對與固定合併SHA的完整ZIP，記錄於PR最終發布驗證。不以先前審閱ZIP代替正式備份。
- 審閱版已通過五尺寸410個頁面狀態、65個放大字框狀態及舊十本入口檢查；發布前重核原檔／資料生成／JS語法／相對連結與原書不變。實體Safari手勢、影片播放、時間精校及來源措辭差異仍保留REVIEW_TODO，發布不等於這些項目已完成校勘。
- 此工作環境未提供Notion工具，尚未寫入改版頁；待補記 `docs/releases/iddhipada-notion.md`。

---

# 第11本《四如意足》審閱實作（2026-11-16）

最新main基準 `140f62221726485916f3992d8ea6f5782e7507b5`，實作分支 `feat/iddhipada-review`，[草稿PR #34](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/34)。**本次使用者明確要求審閱，不合併main、不公開部署。先前各書發布授權不適用本次。**

- 新增 `iddhipada/` 導讀及 `iddhipada/book/` 閱讀器；審閱分支接書架第11本、原有四如意足地圖節點。14個影片不變，11本可讀、3本鎖定。沒有新增重複地圖節點。
- 兩包普通ZIP完整合併於 `docs/iddhipada/`，30原始檔符合receipt與manifest；9正式PNG、1有字備用、9定位影格均解碼。網站用9張同尺寸WebP，原圖與交接JSON不改，無MOV上站。
- 9幕、81段口白、P01–P81／時間／Q對應完整保留；另加既有格式的經典依據結語，82頁、9幕目錄。11經文卡按段重用，Q01–08中文譯意不冒名莊春江，Q09影片錄文譯者未定，Q10–11古漢譯。導讀另用5份官方來源核對的中譯／古漢譯節錄與4份巴利對照。
- 沿用最新安那般那的字幕在上／全幅圖／經文在下、共享reader-controls／reader-restart、目錄、頁碼、經文視窗、放大與橫直按鍵。13條疊字以圖片左上百分比及cqw定位；8個字框避讓人物／燈，初值與調整記錄分開。S06正式無字版加4條教學字，原圖帆字不重疊。
- 實測360×800、800×360、768×1024、1024×768、1440×900全82頁，共410狀態，65個放大字框狀態；翻頁、目錄、長文捲動、兩卡切換、來源往返、導讀／地圖返回、快速翻頁、旋轉重載保留頁碼、最後頁重讀及舊十本入口通過。十本舊書、共用檔與Pages設定逐檔不變。實體Safari、外站頁面及YouTube播放未測。
- 試閱與截圖：`docs/previews/iddhipada/README.md`；另提供完整可選字PDF（81段及11卡逐字檢查）。互動試閱用本機HTTP；不將GitHub檔案頁、PDF或不存在的正式路徑冒充互動預覽。
- `docs/iddhipada/REVIEW_TODO.md` 保留時間精校、巴利拼寫、Q09譯者及公園／精舍、依出要等差異；原口白／引用不擅改。來源固定commit與SHA在verified-sources。此工作環境未提供Notion工具，尚未寫入；待補記 `docs/iddhipada/notion-review-note.md`。

---

# 移除原經區說明句（2026-11-16）

依作者要求，移除安那般那專頁閱讀原經區的白話詮釋／影片錄文／版本對讀說明句，其他內容與連結不變；承接發布授權。生成一致性與差異檢查通過。Notion工具未提供，尚未寫入；待補記：docs/releases/anapana-source-intro-notion.md。

---

# 移除閱讀器與專頁的多餘說明（2026-11-16）

依作者對已發布繪本的文字整理指示，從main `444df223dd9bdb47a1e4e914ee27d28aa2f73fed` 建立 `fix/anapana-reader-labels`，承接本書發布修正授權。

- 第09幕六頁不再顯示「論師實修手記是本片創作名稱／不是真實古籍」或「無下緣經文／影片自撰轉場」；此幕沒有引文，公開資料的context／sourceNote設為null，整個空白經文帶隱藏，不留下空框。
- 金剛寺本閱讀器來源名稱統一為《安般守意經》金剛寺本，移除（論文轉引）與（止息段補訂）；專頁同卡簡化為「金剛寺本引文」。來源的論文書目、PDF、版本介紹與所有引文原字不改。
- 移除專頁論師來源區的「創作卷軸／S09轉場／以下兩組來源」整段，保留論師來源區標題及兩張來源卡。JS不再插入創作名稱解說，資料建置與快取版本同步更新，避免重建或瀏覽器快取恢復舊標示。
- 118段口白、119頁、全部引文（含止息末兩句）、原圖、來源連結及操作不變。原交接、PDF／XML與核對狀態仍保留於內部文件及metadata，不因公開標示簡化而更動原始證據。
- 已以四尺寸360×800、800×360、768×1024、1024×768核對S09六頁及S11十二頁，共72個狀態：指定文字不見、S09無空白經文框、無水平溢出、字幕與經文沒有遮圖、目錄／旋轉／對話窗與來源往返正常。逐筆比較所有原口白及引文不變，另外七張來源卡不變，既有static_checks及生成／JS語法檢查通過。截圖與結果見docs/previews/anapana-reader-labels/；實體Safari未測。

此工作環境未提供Notion工具，尚未寫入；待補記為docs/releases/anapana-reader-labels-notion.md。發布後核對Pages、公開導讀／閱讀器及兩個JS快取版本，提供固定合併SHA完整ZIP。

---

# 論師引文同步到導讀與閱讀器（2026-11-16）

依作者最新指示，從main `6d52462ac661c055d702c3e31172a5b8720f4347` 建立 `fix/anapana-commentary-reader`，承接本書已發布內容的修正授權。本節取代先前「來源卡修訂而閱讀器保留影片摘引」的公開呈現規則；原始交接JSON及影片錄文檔仍原樣保存，便於追溯。

- 導讀修次卡第一行加「蓮花戒大師」，下方保留《菩提道次第廣論》卷十四引述／宗喀巴大師造／法尊法師譯，區分修次作者與廣論轉引者。
- 止息段使用作者這次提供的全文，包含原字「爲」、標點與「何用是止？但欲從是止念。」末兩句。metadata保留PDF原節錄，標明止息全文為作者補訂，並以「論文轉引／止息段補訂」區分；不假稱附件原段逐字包含補句。
- 公開閱讀器S10的Q32–Q38以CBETA廣論引文更新（包括「自鼻至臍」），來源明列蓮花戒與廣論引述；S11的Q39–Q40改用附件論文的數／隨引文（投二／莫投二），Q41使用作者補訂的止息全文。來源返回仍為Q32–Q41錨點，連到對應CBETA原文卡／PDF與版本介紹卡。
- verified-sources.json之commentarialSources作為兩介面的共同資料。build-anapana.py同時產生導讀兩張卡與閱讀器10組論師引文；修次依原口白的部位對應分成7組，沒有改動敘事順序。--check同時檢查導讀與book-data，防止只更新一邊。book-data的快取版本已更新。
- 118段口白、119頁／12幕、11張原圖與12條疊字、原始交接38檔及九本舊書完整保留；Q01–Q31內容保持原樣。只有S10／S11共26頁的下緣論師引文與來源標示更新，翻頁與版型不變。
- 既有驗證器已分開核對原始錄文與公開修訂內容，並以導讀全文重組修次7組、比對數／隨／止三段及作者完整止文，避免缺句。五尺寸595逐頁狀態、24個放大標籤狀態、舊九本入口與共用按鍵座標均通過。另四尺寸共8次專門核對Q35／Q41下緣文字、本頁經文對話窗及來源往返保留第99／114頁。新截圖與驗證見docs/previews/anapana-commentary/；實體Safari未測。

此工作環境未提供Notion工具，尚未寫入；待補記在docs/releases/anapana-commentary-notion.md。發布後應核對Pages與公開導讀／book-data／快取版本，並提供固定合併SHA完整ZIP備份。

---

# 金剛寺本來源卡改用附件論文轉引（2026-11-16）

依作者對已發布網站的來源修正指示，從main `1d16a34267e7ecbaf73543cab4580d32739bd67c` 建立 `fix/anapana-kongoji-source`，承接本書發布授權。只更新安那般那導讀的anban來源卡，不再使用影片摘引或出處截圖附錄。兩個按鈕沿用現有樣式：閱讀論文PDF（附件原檔、定位PDF第130頁）與版本介紹（作者提供的維基百科網址）。Q39–Q41來源錨點保留，三段數／隨／止引文直接顯示。

附件212202.pdf是鄧翠盈（釋妙博）2008年佛光大學宗教學系碩士論文《漢魏晉中國佛教安般禪觀─以〈安般守意經〉為中心》，共167頁；不是金剛寺抄本原件。已讀封面、相關章節及註396／403／407，並實際渲染核對PDF第130–133頁（論文頁122–125）。來源卡清楚標示論文轉引，不把維基百科當原經，也不拿大正藏本比較欄或作者解說混作金剛寺引文。原PDF完整存references/212202.pdf，SHA-256為6b8a5905f14894cad909b3bbe5d96a41be4b987cee32854478cc7f61c546d674；節錄與頁碼、文字處理規則存verified-sources.json之commentarialSources/anban。

節錄只去除PDF排版空白，以Unicode NFC處理相容漢字，保留「无」「出息至竟投二」「出息至竟當隨莫投二」「遍止鼻頭」與論文標點；不接上論文此段沒有的舊影片末句。原119頁閱讀器／41筆影片錄文仍保存，不以來源卡修正暗改原故事；差異記錄於REVIEW_TODO與來源metadata，若日後改閱讀器需另按作者指示處理。

維基百科外站請求受環境代理403限制，按作者提供網址保留，未引用未讀文章的內容。其餘七張來源卡（含前次CBETA卡）、原始38份交接、插畫、書架／地圖、九本舊書與共用元件不變。已於360×800、768×1024、1024×768驗證三段直接可讀、無水平溢出、PDF新視窗定位#page=130、Q39來源往返保留第107頁；本地PDF HTTP200且原檔雜湊相符，其他七卡不變，既有static_checks通過。檢查器增加PDF頁碼驗證，避免把#page=130誤當HTML錨點。截圖／結果見docs/previews/anapana-kongoji/；實體Safari未測。此工作環境未提供Notion工具，尚未寫入；待補記在docs/releases/anapana-kongoji-notion.md。發布時須核對Pages、公開PDF與來源卡，並提供固定合併SHA完整ZIP備份。

---

# 安那般那調身八法改用CBETA原文（2026-11-16）

依作者對已發布網站的修正指示，從main `e95d873c3f9816cb54701f173640f5ea66b2eba3` 建立 `fix/anapana-cbeta-source`，承接本書的發布授權。只修改導讀的《修次中編／下編》來源卡：使用作者指定CBETA網址與完整引文，移除該卡「閱讀對應段落／對照出處截圖」的附錄入口，改成同樣式的「閱讀原文」按鈕與直接顯示的「原文節錄」。Q32–Q38來源錨點保留。這是《菩提道次第廣論》卷十四引述中／下編，明列宗喀巴造／法尊譯，不冒充已各別校勘兩編原本。

CBETA網頁直接請求受代理403限制，網址按作者提供保留；已改讀CBETA官方xml-p5a固定版本 `741971afbbf665797e874443cd8b4746ee4487da` 的B/B10/B10n0067.xml，核對段落pB10p0718a2401（0718a24–0718b03）的完整引文，僅忽略XML換行空白，文字與作者所貼完全相符。原檔存canonical/B10n0067.xml，雜湊／出處／譯者及節錄存verified-sources.json的commentarialSources。

閱讀器119頁、原始交接38檔、11張插畫、41筆影片錄文、其餘七張來源卡與其它九本不改動；原圖／來源影格檔保留追溯。SOURCE_NOTES原檔不改，REVIEW_TODO補記此來源卡已更新。此環境仍未提供Notion工具，尚未寫入；待補記在docs/releases/anapana-cbeta-notion.md。已於360×800、768×1024、1024×768驗證完整引文直接顯示、指定網址、無水平溢出及S10的Q32來源往返保留第93頁；其他七張來源卡逐位元組相同，既有static_checks通過。截圖／結果見docs/previews/anapana-cbeta/。實體Safari與CBETA外站畫面未測。發布後核對Pages、公開檔案與固定合併SHA完整ZIP。

---

# 第10本發布授權（2026-11-16）

作者於審閱實作交付後明確指示「直接發佈」，取代下方歷史審閱限制。以PR #28發布《安那般那與止觀》；不改動已驗證的119頁、原始交接與其它九本。移除新專頁／閱讀器的試閱noindex及導讀標題中的試閱字樣，快取版本改為正式標記。

發布完成必須核對實際合併SHA、GitHub Pages build成功及公開首頁／導讀／閱讀器／圖片檔案，並下載固定合併SHA完整ZIP核對CRC及追蹤檔案。以下595個頁面狀態為同一套內容與互動的發布前驗收，不代表實體Safari驗收。正式入口為 https://sutra-zen.github.io/anapana/ 與 /anapana/book/；成功與否以發布回報及PR #28最終驗證記錄為準。

本環境工具清單仍無Notion搜尋／讀取／更新工具，尚未寫入改版頁。待補記文字為 `docs/releases/anapana-notion.md`；不得稱為已補記。來源疑點仍保留REVIEW_TODO，不因作者授權發布而自行改寫引文。

---

# 第10本《安那般那與止觀》審閱實作（2026-11-16）

**本次作者只授權審閱實作，不合併main、不部署正式站。** 從最新main `0034db754a478bbce76c79b0dbe7479822dfee76` 建立 `feat/anapana-review`，以draft PR交付。GitHub Pages仍為main根目錄，書架第10本只在本分支開放，正式站不變。

- 已讀AGENTS、PROJECT、HANDOFF、SOURCES及兩包交接README／STORYBOARD／OVERLAY_SPEC／SOURCE_NOTES／完整storyboard、catalog、overlays與來源快照。兩包是互補普通ZIP，合併後38份原檔保存在 `docs/anapana/`，兩包CRC、38檔大小／SHA-256、27張圖像的尺寸／解碼均通過；含11張正式PNG、16張參考影格與出處相關圖，無缺件、無重繪。`receipt.json`記錄原始接收，`asset-manifest.json`保持原樣。
- `anapana/`主題導讀及 `anapana/book/`閱讀器接上第10本、既有安那般那地圖窗與來源入口。14本中10本可讀、4本鎖定（僅審閱分支）。沿用既有影片 `QzAUik0ePm8`，不依賴影片即可完整閱讀；首頁所有14支影片及既有地圖資料鍵不變。
- 使用最新四正勤已修正的「上方字幕、完整插畫、下方經文」與既有按鍵／目錄／頁碼／本頁經文視窗／來源返回／圖片放大／最後頁重讀。共用reader-controls.css與reader-restart.js未修改。118段完整口白各一頁，加S12既定可選取總覽，共119頁、12幕。經文依各段quoteIds配對，41筆影片錄文不改寫，來源與引文預設顯示，長文可捲動。sourceNote在引文卡外獨立標示；S09無下緣引文不猜配，S09–11明標論師補充。
- 只加overlays.json的12條字，以完整原圖及外框為基準，左上錨定百分比／cqw，沒有translate置中。座標及字色／字級沿用初值，對照原圖／影格核對，未聲稱精準還原其它影片座標。S03短名、S04–07下緣標題、S10第三格三提示保留；原圖文字不重疊加字，不拆裁四格。圖寬低於600px時S10小字改為圖外由左至右一行，放大圖恢復全部三條圖內標籤。11份WebP副本保持原尺寸，原PNG不變。
- 導讀沿用共同header／guide-ui及原經卡：六份官方sc-data固定版本的SA801、802、803、464、560、MN118已實際讀取及再次驗證SHA；原檔與節錄保存在canonical/及verified-sources.json。MN118提供具名莊春江中譯及巴利入口，影片譯文不冒署譯者。修次中／下編與安般守意經金剛寺版另設兩張論師補充卡，提供相應段落與原出處截圖，版本尚未覆核。「論師實修手記」明列為創作卷軸名稱；沒有新增SN54.1。
- S12保留五組完整文字與四列十六勝行表，心悅／心定與原圖令心喜／令心攝刻意對照。共同阿含依據及「解讀仍請以原經文為準／走入經藏的起點」閱讀說明另標為編輯文字，不算入118段影片口白，不含「溫柔」。
- `python3 scripts/check-anapana.py --screenshots --verify-sources`：360×800、800×360、768×1024、1024×768、1440×900，共595個逐頁狀態通過，核對文字／引文配對／疊字座標字級、未裁圖比例、字幕在上經文在下及無水平溢出。另測12幕目錄、前後翻頁、長經文捲動／對話窗、來源往返、回導讀與地圖、放大關閉、S10旋轉切換、快速點按scale=1、重載／旋轉保留精確頁碼及末頁重讀。共用按鍵位置與第09本相差小於1px。首頁書架／原地圖節點及九本舊書入口／下一頁／返回均通過；舊書全目錄、共用檔案及Pages設定逐位元組對照基準不變。JS語法與新增程式／編輯文件的空白檢查通過；兩份原交接OVERLAY_SPEC／SOURCE_NOTES的尾空行原樣保留，不為格式檢查改動原檔，無本地HTTP或JS錯誤。
- 試閱方法、橫直式各幕截圖與validation.json見 `docs/previews/anapana/`。本環境無託管試閱工具，未捏造公開試閱網址；完整分支ZIP解壓後以本機HTTP伺服器開啟anapana/index.html或anapana/book/index.html，可於同一區網供iPad測試。管理瀏覽器禁止file://，未宣稱直接雙擊或iPad檔案預覽可執行完整閱讀器。實體iPad Safari手勢、外站註解畫面與YouTube實際播放未測。
- 原SOURCE_NOTES全部保留，異文／版本問題另見 `docs/anapana/REVIEW_TODO.md` 與source-comparison.json。Q01經號／用字、803短列與影片展開句、MN118影片譯句、修次版本及金剛寺本的字形仍待作者確認，不自行修訂故事或經義。
- 目前工具清單沒有Notion搜尋、讀取或更新功能；未讀寫外部Notion頁面，已利用包內NOTION_SNAPSHOT完成交接，不影響實作。此次未發布，未把審閱版稱為正式發布或正式版備份。

---

# 四正勤字幕位置統一與住法經註解定位（2026-11-15）

從main `d85447988322c00c1428f9c1f69f3f65d4e29e32` 建立fix/right-effort-caption-layout。依作者最新指示，恢復與其他繪本相同的「上方字幕、完整插畫、下方經文」，取代舊交接及前次實作的圖下口白要求；後續不得再依舊交接將字幕移回圖下。

將caption DOM順序及橫式圖片保留空間恢復為最近四念處的配置，移除第09本原有的圖下字幕覆寫。翻頁、目錄、本頁經文、來源、圖片放大、重讀及S03／S07逐格遮黑保留；81頁口白／引文與11幕對應均不變，book-data僅更新layout描述。原圖、原始交接、書架、其他八本及共用檔案不變。

住法經註解按鈕使用作者提供的完整九五／穢品住法經第九定位URL，專頁與verified-sources.json同步；網址的依據為作者提供，不假稱外站畫面已驗證。來源說明見SOURCES最新紀錄。

check-right-effort.py更新驗收方向，重新檢查五尺寸405個逐頁狀態，量測所有故事頁caption底端不超過圖片頂端、圖片底端不超過經文頂端；另重驗四尺寸68個漫畫段落的實際亮／暗像素、放大與旋轉對齊。截圖更新於docs/previews/right-effort/及right-effort-focus/。實體Safari仍未測；發布需核對Pages、公開檔案及固定SHA完整ZIP。

此工作環境未提供Notion工具，尚未寫入；待補記：docs/releases/right-effort-caption-notion.md。

---

# 四正勤漫畫逐格遮黑（2026-11-15）

從main `3d9830eb65877547e6c272eb8466a816411e0baa` 建立fix/right-effort-comic-focus，依作者對已發布繪本的指示補上漫畫閱讀提示，承接本書發布授權。

- 共用既有picture-panel-focus.js／css，未修改共用檔案。新書panel-focus-data.js記錄原圖分格邊界與每段口白的亮格；四格／六格的非閱讀格使用與舊書相同的76%暗色，閱讀格保留原亮度。
- S03第1–2段總覽，第3／4／5／6段依序亮生欲／方便／精勤／心攝受，第7–8段收束顯示全圖。S07第1段總覽，第2段亮第1格，第3–4段第2格，第5段第3格，第6–7段第4格，第8段第5格，第9段第6格。
- 依原圖白色分隔線量取邊界：四格以1672×941圖的x=784、y=443分割；六格x=553／1116、y=467。遮罩以實際完整圖片範圍定位，旋轉與放大視窗同步，無指標事件、不遮住翻頁操作。圖片替代文字提示目前閱讀的格位。
- 這次作者要求覆蓋原交接「其他幕無遮罩」的漫畫展示方式；只有S03／S07增逐格遮黑，S10原60%總結暗幕保留。所有原圖、原始交接、81頁完整口白／引文、書架、專頁及共用檔案保持不變。
- 原check-right-effort.py的405個逐頁狀態及舊八本入口通過；另check-right-effort-focus.py在360×800、800×360、768×1024、1024×768核對共68個漫畫段落狀態。實際截圖像素驗證亮格不變、暗格76%混色，並測試前後翻頁、總覽／離幕清除、放大及旋轉對齊、末頁重讀。截圖與結果見docs/previews/right-effort-focus/；實體Safari未測。
- Notion工具未提供，尚未寫入；待補記見docs/releases/right-effort-focus-notion.md。發布後仍須核對合併SHA、Pages成功與固定SHA完整ZIP。

---

# 第09本《四正勤》（2026-11-15）

從最新main `cd1cb6f743d773afe9ea22c6c548384c7760ef75` 建立feat/right-effort，[PR #25](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/25)。已讀AGENTS、PROJECT、HANDOFF、SOURCES、完整兩包交接README／CODEX_PROMPT／NARRATION_REVIEW／SOURCE_NOTES／storyboard／catalog／manifest，並檢查最近四念處的實際實作。作者本次明確授權直接發布。

- 兩包已安全合併至docs/right-effort/；33項清單檔案的大小與SHA-256、26張圖像解碼與尺寸核對通過，無缺件。原JSON、9張正式圖、2張備用圖、14張參考影格／出處圖及片尾影格完整保留。Notion匯出只供追溯，不依賴外部Notion媒體。
- `right-effort/`導讀與`right-effort/book/`閱讀器接上書架09及原有四正勤心智圖窗；14本中9可讀、5鎖定。沿用原#video-09的RqWhPhhP8eY；全部14支影片不變。
- 沿用最新四念處的翻頁／目錄／頁碼／本頁經文／來源返回／圖片放大／重讀及共用reader-controls.css、reader-restart.js；本次作者明確要求圖下口白及經文，故只在新書將文字帶放到完整圖片之下，取代專案一般的上方字幕位置，沒有修改舊書或另做側欄。
- 11幕、80段完整口白依次逐頁顯示，再接S11原片尾閱讀說明，共81頁。13筆引文逐段配對，S02 Q02→Q03、S04 Q05→Q06→Q05、S05 Q07→Q08→Q07、S06 Q09→Q10→Q09明確核對；S10原片無下緣引文，不額外猜配。
- 5組artOverlay（含S10四行）照leftPct／topPct／widthPct／fontSizeCqw，以未裁切圖片左上定位、居中對齊、無translate。原圖已有的六根、四格、六格文字保留且不另加標籤。只有S10有0.6暗幕；圖片及標籤在放大視窗亦保持比例。與交接影格並列核對位置。
- 導讀沿用共同header／guide-ui、封面、影片及6張原經來源卡。官方sc-data固定版本的SA877、879、254、MA95、SN49.1–12、49.23–34已實際讀取與重新核對雜湊，原檔及節錄見verified-sources.json／canonical/。SA877／879經名依交接更正。Q12影片未標經號，公開經名不加猜測數字；所讀MA95選文與卷23相符，故提供其原典連結。合刊資料沒有全部配入各幕。
- 影片錄文不自動改寫，異文與S07／08詮釋留REVIEW_TODO。S11原片只稱阿含，另附相應部依據及「解讀仍請以原經文為準」編輯說明；末句依作者既有指示移除「溫柔」，原textCard與end.jpg不變。未把編輯說明計入80段口白。
- `python scripts/check-right-effort.py --screenshots --verify-sources`：360×800、800×360、768×1024、1024×768、1440×900，共405個逐頁狀態通過。全部口白／引文／切換、圖片比例／標籤座標／遮罩、文字在圖下及無遮圖、無水平溢出、控制位置與四念處相同、目錄、翻頁、快速點按、經文視窗／捲動／來源、放大、旋轉／重載／返回保留頁碼、末頁重讀及八本舊入口通過。舊八本、共用檔案及Pages設定與基準逐位元組相同。
- 截圖及驗證見docs/previews/right-effort/；實體iPad Safari、外部影片及註解站畫面尚未驗證。發布後應確認實際合併SHA與Pages及正式檔案，提供固定SHA完整ZIP，不以push成功代替部署成功。
- 此工作環境未提供Notion工具，尚未寫入；待補記文字在docs/releases/right-effort-notion.md。

---

# 第08本原經節錄分類與定位連結（2026-11-15）

從main `7a5ac6131d2d4e437f7686915c94f5dec7784265` 建立 `fix/mindfulness-source-excerpts`。依作者指示，移除專頁最後的「影片引文來源影格」卡，保留研究論文PDF／DOI及repository內全部原始影格，並將影格用途記入 `docs/releases/mindfulness-excerpts-notion.md`。此環境未提供Notion工具，尚未寫入。

中阿含98經改為觀身、觀受、觀心、觀法四類，共11段可直接閱讀的節錄：行住坐臥、呼吸、不淨、六界、死屍觀；三受、身心／食無食／欲無欲、內外觀受；如實知心／內外觀心；五蓋、七覺支。新增節錄皆從已核官方固定版本原檔截取，保留髦／膽、碎粖、調悔等原檔文字，沒有改動繪本影片錄文。分類及扁平節錄清單同步記入verified-sources.json。

MA98、MA102註解按鈕照作者提供的完整百分比編碼URL更新，可定位該經；不再只用卷頁。網址見verified-sources.json。其餘來源卡、繪本111頁、書架、舊七本、共用檔案與Pages設定保持不變。手機360、iPad768直向及1024橫向核對分類、節錄、連結、無水平溢出與繪本來源往返；原典節錄包含關係及原始91檔雜湊檢查通過。驗證與截圖見docs/previews/mindfulness-excerpts/。發布仍須核對合併SHA、Pages及完整ZIP。

---

# 第08本介面統一與阿含經結語（2026-11-15）

依作者對已發布版本的回饋，從最新main `1d964bbd8d6c9d0c05aa725f36da1b44d8ffb078` 建立 `fix/mindfulness-consistent-reader`，[PR #23](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/23)，修正本書導讀／閱讀器，承接本次網站直接發布授權。以下取代初版的整幕側欄閱讀方式；原始交接與下方歷史紀錄保留。

- 閱讀器採用第06／07本的實際HTML與CSS結構：上方字幕、完整插畫、下方經文；手機底部按鍵、橫式左右按鍵、右上目錄與頁碼、本頁經文視窗及閱讀原經入口均相同，不再使用整幕側欄或另一組常駐工具列。完整92段口白按原標點分頁，逐段拼接與原文相同，共109張字幕頁＋既定S25總結＋製作說明＝111頁。
- 25幕、圖片對應、18筆影片錄文、27組段落對應及圖片百分比標籤不變。每頁顯示所屬段落的下緣經文；S10前後兩組不混用，S18補充／S20承接仍明標。手機經文可直接捲動，橫式可開啟與舊書相同的本頁經文視窗。點選插畫可放大，沒有另一組常駐放大／全螢幕按鈕。
- 新增最後一頁共同製作說明，列實際依據的中阿含念處經、念經、雜阿含、增壹阿含及增支部顛倒經，包含「解讀仍請以原經文為準」與「走入經藏的起點」，不含「溫柔」。末頁沿用回到第一頁。
- 導讀把作者提供的四段總結潤稿為觀身／觀受／觀心／觀法四段，分別說明對治淨、樂、常、我顛倒，未把詮釋當成新的經文引句。
- 原經區改為舊書相同的7張來源卡：經名、版本／莊春江中譯、漢譯或中譯經文按鈕、註解或巴利對照按鈕、同一組圖示及供應者文字，節錄直接顯示。18筆影片影格及論文PDF另保留為來源資料。舊Q01–Q18連結仍可到對應經卡。
- 已讀並核對7份官方sc-data原典／中譯原檔；SHA-256及導讀節錄見 `verified-sources.json`，原檔在 `canonical/`。中阿含98／102的卷24／25由CBETA XML確認。台大獅子吼外站請求仍受環境403限制，未假稱驗證服務站畫面。原影片異文另記REVIEW_TODO，未改繪本錄文或原始交接。
- `python scripts/check-mindfulness.py --screenshots --verify-sources`：360×800、800×360、768×1024、1024×768、1440×900，共555個逐頁狀態通過；實際量測翻頁按鍵與目錄位置和第07本相差小於1px。完整文字、圖片比例／標籤、無水平溢出、來源、經文視窗／捲動、快速翻頁、旋轉／重載保留精確頁碼、圖片放大及末頁重讀通過；七本舊入口正常，原七本／首頁／共用檔案／Pages設定與基準逐位元組不變。
- 截圖見 `docs/previews/mindfulness/`，包含橫直末頁與來源卡。實體iPad Safari、外部影片及註解站畫面仍未驗證。發布時核對新合併SHA、Pages成功及固定SHA ZIP，不以本機測試代替正式站驗證。
- 已把相同閱讀器結構、原經來源卡及結語要求補入AGENTS，供後續新增繪本遵循。此工作環境未提供Notion工具，尚未寫入；本次待補記：`docs/releases/mindfulness-ui-notion.md`。

---

# 第08本《四念處與四顛倒》實作與發布交接（2026-11-15）

作者在第04包訊息明確授權「收齊你就可以做專頁和繪本了，可直接發佈」，取代舊交接提示中的先試閱限制。本次從最新main `24983232d11bc9e775641bf444bcbe59055fe1ad` 的實作分支 `feat/mindfulness-preview` 完成，[PR #22](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/22)，原有七本及GitHub Pages設定保持不變。是否正式上線以PR實際合併SHA及相應Pages成功為準，交付時另提供固定SHA ZIP備份。

## 完整素材及內容

- 作者新上傳的四個分包均已安全解壓至 `docs/mindfulness/`；依 `SPLIT_MANIFEST.json` 核對91個原始檔案的大小、SHA-256，缺件為零。25張原圖（含1張備用）、全部參考影格／字幕證據及論文PDF均保留，不依賴GitHub中未傳完的舊交接分支。
- 已讀專案四份文件及v3交接README、CODEX_PROMPT、NARRATION_REVIEW、SCRIPTURE_REVIEW、完整storyboard、經文目錄與素材清單。v3的25幕、18筆經文及27組段落對應相符。
- `mindfulness/` 導讀和 `mindfulness/book/` 閱讀器接上首頁書架第08本，以及原有「四念處」「四顛倒」心智圖視窗；書架14本中8可讀、6鎖定。既有14支影片ID全部保留，新導讀沿用現有#video-08影片 `EQjXvgt5OOA`。
- 25幕依JSON順序配圖，S01–S24共92段完整口白，不以webCopy取代。S25只顯示既定四行總結，沒有把原稿的實作提示當作原片口白。所有來源插畫使用repository相對路徑，不重新生成、轉Base64或裁切。
- S03採指定車站；S18刺藤／水果與S21刺藤／蓮花各用指定圖。原圖文字不重疊加字；artOverlay使用原圖左上角百分比及cqw字級，以實際圖片框定位，並以交接影格核對。小螢幕可讀圖外標籤文字、放大原圖；S25在圖片不足900px寬時用完整文字卡。
- 口白與經文分層且可選取。18筆經文按27組對應直接顯示在相應段落組後；S15／S16同段引文各合併顯示一次但保留3組段落範圍。S10第1、2段配Q05，第3、4段配Q06；S18補充對照Q15及S20承接Q13明標關係。原片無引文的頁面沒有自行配經。校稿note與reviewNote只留在原始文件及獨立REVIEW_TODO。

## 介面與驗證

- 導讀沿用共同guide-header／guide-ui，右上只有回修道地圖、現有YouTube預覽、直接顯示經文來源卡；另提供身受心法章節入口、四顛倒對照、附件論文PDF／DOI及逐筆經文證據影格。
- 閱讀器沿用手機直式底部、橫式左右按鍵和右上目錄／頁碼，載入共享reader-controls.css、reader-restart.js。完整口白與直接顯示的經文置於閱讀欄，可獨立捲動；提供全螢幕、圖片放大、來源返回、末頁重讀、鍵盤、滑動及快速翻頁。旋轉／重載／來源往返保留幕號。全螢幕API不可用時採可退出的頁內模式。
- `python scripts/check-mindfulness.py --screenshots` 通過：360×800、800×360、768×1024、1024×768、1440×900，共125個逐幕狀態。核對92段口白、18筆經文／27組對應、23張實際經文卡、所有原圖比例、座標字級、無水平溢出，以及翻頁／目錄／縮放／全螢幕與備援／來源往返／旋轉／重讀。無本地HTTP或JavaScript錯誤。
- 七本既有閱讀器的開啟／下一頁／返回通過。其全部目錄、共用CSS／JS與Pages設定逐位元組對照基準main未變。首頁原有心智圖資料鍵和全部影片不變。
- 截圖及重現方法：`docs/previews/mindfulness/README.md`；逐幕疊字表：`docs/mindfulness/layout-audit.md`；自動驗證結果：`docs/previews/mindfulness/validation.json`。
- 實體iPad/Safari與外部YouTube實際播放尚未測試。首頁CDN透過系統CA驗證取得真實公開回應供Chromium測試，未停用TLS驗證。

## 待作者校稿及改版紀錄

- 原故事和影片引文保留，不把教學詮釋冒充經文。S10四大口白／六界引文、S12四諦、S15食無食、S16內外觀、S20四禪、S22星空及S23／24經名等完整提醒見 `docs/mindfulness/REVIEW_TODO.md`，原始兩份REVIEW文件亦原樣保留。
- 此工作環境未提供Notion工具，尚未寫入指定改版頁。待補記文字在 `docs/releases/mindfulness-notion.md`；不得把備妥文字稱為已寫入。

---

# 四念處交接第03包接收（2026-11-15）

第03包已合併至docs/mindfulness/，重複檔案一致；所有已到齊檔案均通過大小／SHA-256驗證，新收到圖片可正常解碼，PDF標頭正常。接收與缺件清單見receipt-status.json。仍等第04包；未修改或發布網站。

# 四念處交接第02包接收（2026-11-15）

第02包已安全合併至docs/mindfulness/，重複清單內容一致；新增插畫及全部已到齊素材通過尺寸／SHA-256核對，25幕asset路徑均已存在。詳receipt-status.json。仍等第03、04包的參考圖、論文與字幕資料；未改網站、未發布。

# 四念處交接分包接收（2026-11-15）

目前只收到第01包，已存docs/mindfulness/並核對v3、25幕、18筆經文、27組段落對應。11張插畫尺寸／SHA-256與已到齊檔案的分包清單雜湊驗證通過。接收狀態與缺件清單見receipt-status.json。分支feat/mindfulness-preview；等第02、03、04包全部合併並核對後，再完整閱讀交接稿與實作。尚未修改正式網站，不部署main。

# 第07本導讀刪除兩段製作說明（2026-11-15）

依作者指示，從導讀移除「繪本保留影片敘事…」及「第08幕影片原字幕提到…」兩段。保留原經卡、經文來源、人物釋義及全部繪本內容；核對紀錄仍留在文件中。已確認精確移除兩段及四張原經卡保留。

# 圖片對應與七本結語修正（2026-11-15）

作者已確認第07本來源圖放反：僧不壞淨S06改用IMG_0400.jpeg（合掌、象鹿與田地），聖戒成就S07改用IMG_0401.jpeg（白色光罩、望遠鏡）。原JPEG與原交接manifest保留，正式對應存image-assignments.json並由build腳本套用；章名百分比座標、字幕與經文不變。

七本最後一句統一移除「溫柔」，改為「也希望這本繪本能成為您走入經藏的起點。」；六處無JS備援文字亦同步，八正道及第06／07本的產生資料來源同步，避免重建後還原舊文。僅改指定結語，其他故事文字保留。

第07本導讀刪除作者指定的四入流分／四不壞淨及圖牌用語說明段落。原經卡與連結保留。

針對S06／S07全部27個頁面狀態於手機／iPad四尺寸驗證圖片、章名、字幕與尺寸；另驗七本末頁結語和回到第一頁功能。原圖雜湊維持。實體Safari仍未測。發布後須核對Pages及正式檔案，提供固定merge SHA ZIP；Notion待補記在docs/releases/picture-book-copy-notion.md，尚未寫入。

---

# 第07本《四不壞淨與六念》（2026-11-15）

作者本次明確授權直接上線。實作PR：https://github.com/Sutra-Zen/sutra-zen.github.io/pull/19 。分支`feat/four-purities-six-recollections`從最新main `31ebc8679723ab9908f771436bc0563cc4b04270`建立。正式部署須核對實際合併SHA與Pages成功，不能以push成功代替。

## 完成實作

- 已讀專案四份規則與附件README、完整JSON／Markdown分鏡、manifest；附件原樣保存在`docs/four-purities-six-recollections/`。8張正式JPEG及11張參考影格／截圖的尺寸、大小、SHA-256全部相符，沒有重新生成或嵌入Base64。
- `four-purities-six-recollections/`導讀與`book/`閱讀器：8幕93筆原字幕＋同圖收尾＋獨立製作說明，共95頁。影片`jCXyluhcEb0`，首頁#video-07保留，書架第07本開放，14本中7可讀、7鎖定；四不壞淨與六念心智圖窗都接上導讀。
- 沿用共同guide-header／guide-ui與最新第06本閱讀器，右上只有回修道地圖，影片為真正YouTube iframe，原經4張卡直接顯示，沒有恢復折疊或加影片下重複連結。製作說明只放繪本末頁。
- `topSubtitle`黑字靠左、淺底，與圖片分層；6個章名照`artOverlay`原百分比／字級，以實際圖片框定位。END沿用六念圖，65%黑幕與兩行白字，不混入上緣字幕。原圖木牌完整保留。見`layout-audit.md`及逐幕橫直截圖。
- 下緣經文與來源在圖片之外，橫直式皆能展開本頁經文；保留經文捲動、目錄、頁碼、返回／重載／旋轉記憶、快速翻頁設定。載入共同reader-controls.css及reader-restart.js，最後一頁回到第一頁。
- 原有六本的全部檔案、插畫、共用CSS／JS與Pages設定保持基準位元組相同。

## 經文與素材核對

- 官方SuttaCentral sc-data固定commit `c7bba0f184e66904949d4918587975fb7fd7ec69`：SN55.1莊春江中譯、SA61、843、554，共4份原檔與雜湊／節錄已核對，資料見verified-sources.json。中文優先，SN另附巴利原文入口，SA各有台大獅子吼單經註解連結。
- S06 05:51五分功德原句取SA554，正確標註下緣經名與來源；原分鏡仍保存影片沿標SN55.1的紀錄。S03依分鏡只顯示經名。
- 已向作者提出兩項選擇，尚未收到回覆前保留原交接：S08「長者摩訶男」與SA554「訶梨聚落主長者」的人名差異（導讀已明說）；S06／07的正式圖JSON對應與影片背景分配相反（沒有擅自交換原圖）。這些差異詳列layout-audit.md，不宣稱影片圖面完全相同。後續依作者回覆可作獨立校訂，不覆寫原交接。

## 驗證與交付

- `python scripts/check-four-purities-six-recollections.py --verify-sources --screenshots`：390×844、844×390、768×1024、1024×768四尺寸，共380個逐頁狀態通過。核對全部字幕／經文、圖片尺寸／比例、章名中心小於1px誤差及cqw字級、邊界／按鍵避讓、同幕位置穩定、末頁重讀、目錄、快速翻頁、鍵盤、經文展開／放大文字捲動／來源往返、回導讀、重載與旋轉保留頁碼。
- 新書架及兩個心智圖入口、既有六本開書／下一頁／回導讀皆通過；無本地HTTP或JavaScript錯誤。首頁CDN測試取系統CA驗證的實際公開回應交給Chromium，未關閉TLS驗證。
- 導讀／閱讀器正式入口、PR與固定合併SHA ZIP會在交付訊息提供。逐幕試閱截圖與完整目錄ZIP方法：`docs/previews/four-purities-six-recollections/README.md`。
- 實體iPad/Safari、外部YouTube播放與典籍服務站實際畫面未驗證。此工作環境未提供Notion工具，尚未寫入；待補記文字在`docs/releases/four-purities-six-recollections-notion.md`。

---

# 全繪本末頁重讀（2026-11-15）

作者確認第06本介面，授權套用其餘五本。共用reader-restart.js依末頁頁碼將原下一頁按鈕改為回到第一頁，非末頁保留原操作；共用CSS在橫式為文字按鈕留出空間。06本保留原實作。故事、經文、圖像與頁數不變。手機與iPad橫直式驗證結果見本次PR。

# 第06本結語與重讀（2026-11-15）

導讀移除溫柔起點段，繪本新增第75頁製作說明：以增壹阿含28.7為主、參照阿含與相應部，解讀以原經為準。原11幕74筆故事資料不變。末頁下一頁按鈕改為「回到第一頁 ↺」，橫直式沿用原控制位置，僅這本試行。手機與iPad四尺寸測過結語捲動、重讀、接續下一頁、目錄與旋轉；實體Safari待作者確認。截圖見docs/previews/book06-afterword/。

# 第06本註解連結補正（2026-11-15）

依作者提供的四個網址，將增壹28.7、長阿含9與5、中阿含16的註解導讀換為卷頁／段落連結，移除「四阿含總入口」標示。經文、閱讀器與其他專頁不變。精確網址見SOURCES最新段落。

# 發布授權（2026-11-15，Asia/Taipei）

作者已明確授權直接發布PR #15，取代本次先試閱限制。發布須確認合併SHA及Pages成功。原五本保持不變。Notion工具未提供，尚未寫入；待補記見docs/releases/four-fruits-notion.md。

# SutraZen — current handoff

Last updated: 2026-11-14
Status: **第06本《四向四果與十結》導讀與繪本試閱完成；等待作者在iPad確認，未合併或發布。**

## 分支與交接

- 實作分支 `feat/four-fruits-ten-fetters-preview`，以最新main `bc29ec604dacf8515245669c553af8c27318a95d` 開始；已讀AGENTS、PROJECT、HANDOFF、SOURCES及實際八正道／十二因緣介面。
- 試閱草稿PR：https://github.com/Sutra-Zen/sutra-zen.github.io/pull/15 ，目標main；尚未合併。
- fetch `content/four-fruits-ten-fetters-handoff`，固定交接commit `d82957317cd6733553c97149ebb49d1bd7bd7bad`，只帶入 `docs/four-fruits-ten-fetters/`。四份交接文字檔與作者附件ZIP逐位元組一致，完整讀取README、JSON／Markdown分鏡與manifest後實作。
- 插畫取自作者附件 `SutraZen_Four_Fruits_Ten_Fetters_Handoff.zip`，11張正式WebP及2張reference的檔名、尺寸、大小與SHA-256全部符合清單。S05採柱上「五受陰」、皮帶上「貪愛」版本；reference僅供比對，未用作內頁。

## 已完成

- `four-fruits-ten-fetters/` 主題導讀與 `book/` 74頁閱讀器；首頁#06由鎖定改為可讀，14本中6可讀、8鎖定；既有「四向四果」心智圖窗追加導讀／繪本入口，原影片#video-06及YouTube ID `n0bco_NPmRI` 保留。
- 導讀沿用共用header、guide UI、封面入口與16:9 YouTube iframe；右上只保留「回三十七道品修道地圖」，沒有另加快捷列或影片下重複連結。9張來源卡的經文直接顯示，不採折疊；含四向／四果的原典說明及溫柔起點結語。
- 11幕、74筆原字幕的字句、順序及時間標記全部保留；S02／03交界01:26、04:10「邠陀利花」、05:00與05:04作者原句均核對。`bottomScripture.cues` 的15個經文狀態按時間切換，原經選文與故事分開。
- `topSubtitle` 皆上緣靠左；S01／S10黑字淺底，其餘白字暗底。`artOverlay` 全空，未加圖內標題、果位名牌或頁頂摘要。幕名只在目錄／輔助科技標題出現。
- 每幕預留最長旁白高度，圖片不隨同幕字幕切換而跳動。橫式在上下文字與左右按鍵之間完整等比例顯示原圖，直式上下排列；S02兩側十結、S05柱／帶、S09貪／瞋門閂都在完整畫框內。逐幕核對表見 `docs/four-fruits-ten-fetters/layout-audit.md`。
- 沿用現有橫直式控制、目錄、頁碼、原經／本頁經文對話框、返回及session頁碼。載入根目錄 `reader-controls.css`，快速翻頁使用 `touch-action: manipulation`，保留雙指縮放與正常捲動。沒有修改既有五本及共用樣式或Pages設定。
- 原資料在交接目錄，`scripts/build-four-fruits-ten-fetters.py` 產生閱讀器資料；圖片均用repository相對路徑，未嵌Base64。

## 原典核對

- 9份原典／中譯均實際從SuttaCentral官方 `sc-data` 固定commit `c7bba0f184e66904949d4918587975fb7fd7ec69` 讀取並核對。逐檔SHA-256、13組經文選文及導讀補充見 `verified-sources.json`；測試可重新下載驗證。
- EA28.7正文邠陀利「花」與開頭列舉的「華」各依原文保留。DA9列舉次序／戒盜結與插畫排列／戒取分開；SA266繫狗比喻、SA71斷關、SA297無明離欲生明語境皆有來源卡說明。
- SN46.55先呈現莊春江中譯，附巴利原文入口；故事「瞋恚」與中譯「惡意」各保留原句。DA5四雙八輩只在導讀解釋，未把四種姓角色等同四果。

## 驗證與試閱

- `python scripts/check-four-fruits-ten-fetters.py --verify-sources --screenshots`：手機390×844、844×390、iPad768×1024、1024×768，每尺寸74頁，共296個頁面狀態；全文、來源、圖像／黑白字、靠左、零疊字、比例／邊界／按鍵避讓與同幕位置穩定通過。
- 翻頁、快速點按、首尾停用、11幕目錄、鍵盤、滑動、經文展開／關閉／來源、放大文字捲動及不誤翻頁、回導讀／重載／旋轉保留頁數通過。四尺寸導讀、新書架／心智圖入口及舊五本開書／下一頁／回導讀亦通過；無本地HTTP錯誤或JavaScript錯誤。
- 原有五本、根目錄共用CSS與Pages設定與基準main逐位元組一致。JS／Python語法、資料重建及diff空白檢查通過。
- `docs/previews/four-fruits-ten-fetters/README.md` 含逐幕橫直截圖、資料完整性結果、GitHub完整ZIP下載及電腦HTTP伺服器連接同Wi-Fi iPad的方法。截圖是無損WebP，原插畫不改動。交付訊息另給固定commit ZIP。

## 尚待作者／外部環境驗證

- **實體iPad/Safari** 的快速點按、雙指縮放、經文捲動與旋轉未測；Chromium觸控模擬不等同實機驗收。
- 本環境缺少 `open_cloud_preview` 及桌面JS工具，沒有可驗證的外部即時互動網址。提供可下載的完整目錄與已測HTTP開啟方式，不把正式站舊網址當成本次預覽。
- SuttaCentral服務站畫面、YouTube實際播放、台大獅子吼深層註解定位未驗證。台大獅子吼直接請求遭環境CONNECT 403，增壹／長／中阿含先保留明標四阿含總入口，未猜測深層錨點；已核對的官方經文資料不受影響。
- 本次最新指示是先試閱，**不要因先前其他書的發布授權而合併本PR或推main**。這次沒有正式發布，沒有新增正式發布或Notion已寫入的宣稱。

---

# Prior handoff and release history

# SutraZen — current handoff

Last updated: 2026-11-14
Status: Rapid-tap navigation fix prepared for publication and author device testing.

- User requests this setting on all existing/future readers, in portrait and landscape, for live device testing.
- Added shared `reader-controls.css`: `.controls button { touch-action: manipulation; }`, imported by all five book readers. No global zoom restriction, viewport limit, debounce, artwork/text/data or navigation logic changes.
- AGENTS.md and PROJECT.md require the shared stylesheet for future readers and preservation of pinch zoom/scrolling.
- Verify computed styles and rapid taps at 390×844, 844×390, 768×1024, 1024×768. Chromium simulation cannot prove real iPad/Safari double-tap behavior; author will test on device after publication.
- Publication must be verified against actual PR merge commit and Pages success; supply exact GitHub ZIP. No Notion tool available; pending record in `docs/releases/rapid-taps-notion.md`, not written to Notion.

---

# Prior handoff and release history

# SutraZen — current handoff

Last updated: 2026-11-14
Status: **十八界與四格疊字、偈頌排版、結語及原經直讀修正已完成；依作者本次持續修正及直接從正式站檢視的指示進行發布。**

## 本次修正

- PR：https://github.com/Sutra-Zen/sutra-zen.github.io/pull/13 。分支 `fix/reader-labels-and-scripture`，基準 main `f01ffa80e6936c81572f8b9d29e99bb084ab26e5`。先確認最新main，保留原圖、原字幕、經文與既有操作；只有作者點名的字樣與新增結語作內容調整。
- 六處第二幕的十八界標籤按原圖1536×1024中六扇窗的實際中心排列，根／境／識三排都在各自窗內。資料存於該幕 `windowLayout`；全圖以實際顯示圖片百分比定位，原四格、遮罩和內嵌圖片不變。
- 八正道惡行四格右下只標「心不定」，移除「十惡業：」；其餘確屬惡業的標籤保留。善行四格移除左上「八正道：正業」，前段保留不偷盜／不殺生，安睡頁沒有多餘字樣，圖像與焦點不因空疊字跳動。
- 雜阿含771的原典轉錄 `excerpt` 與來源雜湊保留，新增 `displayExcerpt` 去除全形縮排並排成四行；忽略空白後字句／標點完全相同。導讀與閱讀器採同一呈現文本。
- 八正道仍保留13幕／110筆原字幕，另加第111頁製作結語（目錄第14項）；重用既有繪本的溫柔起點說明，明確寫「解讀仍請以原經文為準」。不是新增故事分鏡或改寫原字幕。
- 五本導讀的原經內容直接顯示。四聖諦2個、五陰1個、六處1個、八正道12個折疊區塊改為普通文字區，十二因緣原已直顯；原引文、來源按鈕與錨點保留。閱讀器的橫式本頁經文對話框維持。
- 更新變更資產的版本查詢，避免舊CSS／JS與新頁面混用。

## 驗證與發布交付

- 三本111／54／115頁於390×844、844×390、768×1024、1024×768，共1120次頁面狀態通過；原110／54／115頁的字幕、經文、圖像及順序保留（771僅空白排版）。
- 另測十八界所有逐頁標籤都落在對應窗框內、格位文字修正、善行整幕圖片穩定、771四行偈頌、最後結語／頁碼／返回保留、五個原經導讀皆預設顯示且無需點開。詳見 `scripts/check-reader-polish.py`、`scripts/check-picture-book-overlays.py` 及本次release驗證摘要。實體iPad/Safari未測。
- 作者上一輪明確表示繪本通常無法試閱，要求直接發布；本次是同一輪正式站檢視後的持續修正，完成檢查後發布本次具體變更，不擴張成其他未指定工作的發布權限。
- 合併與正式上線須核對實際PR的merge commit及對應Pages成功結果，並查驗正式網址；不能以git push成功替代上線驗證。正式ZIP採該merge commit的GitHub固定下載，實際下載核對。
- 此工作環境未提供Notion工具，尚未寫入。待補記文字保存於 `docs/releases/reader-polish-notion.md`，實際發布資訊另記本次PR。

---

# Prior handoff and release history

# SutraZen — current handoff

Last updated: 2026-11-14
Status: **作者已明確授權發布畫面疊字與多格閱讀焦點修正；以 PR #12 的合併與 Pages 結果為準。**

## 2026-11-14 — PR #12 直接發布授權

- 作者最新指示「通常繪本我無法試閱，你直接發布吧」，明確授權發布這次已完成的疊字與遮罩修正，取代本輪先前的試閱限制。這是本次授權，不擴張成所有未來工作的發布授權。
- PR：https://github.com/Sutra-Zen/sutra-zen.github.io/pull/12 。沿用已通過1116頁面檢查與8組旁白像素檢查的實作；另對八正道閱讀器資產加入版本查詢，避免舊JS快取與新HTML混用。圖片、字幕、經文、分頁及疊字位置不另改。
- 正式入口：`eightfold-path/book/`、`five-aggregates/book/`、`six-senses/book/`。發布須確認實際merge commit的Pages成功，並檢查線上資產與互動。
- 每次正式發布提供精確merge commit的GitHub固定ZIP，實際下載驗證，避免只交付對話附件。
- 此工作環境未提供Notion工具，尚未寫入；待補記內容存於 `docs/releases/picture-book-overlays-notion.md`。實際發布資訊另記於PR。

## 本次授權與範圍

- 作者要求把八正道的主題／十善對照從頂端章節小字改為獨立插畫疊字；先完成正志橫直式截圖，再依分鏡完成其餘各幕，並為五陰與六處加入多格閱讀遮暗。
- 從最新 main `51d6572ae9069e703cc25bd12631397df1b6ed78` 建立 `fix/picture-book-overlays`。先完成試閱分支與PR；作者已另就PR #12明確授權發布，見本頁最新紀錄。

## 完成實作

- 重新完整讀取 `docs/eightfold-path/storyboard.md`，區分上緣旁白、插畫主題、下緣經文三層。移除錯誤的頂端章節摘要；幕名仍留在目錄。
- 正志兩行完整保留：「八正道：正志」「十善業道：不貪，不瞋恚」。左側沒有足夠空位，試排於圖內上方中央偏右，避開毒花、木牌、眼鼻口、羅盤與槍身；會覆到少量耳朵／額頂毛色，供作者確認。非原影片座標還原。
- 各幕的文字、百分比座標、對齊、寬度、字級、直式覆寫、字幕適用範圍與試排註記存於 `docs/eightfold-path/storyboard.json` 每幕 `presentation`。原字幕與原典選文不變。只有分鏡明載的惡行格位、善行格位與正業切換狀態改變文字；其餘同幕位置內容固定。無指定疊字的01／13幕不加。
- 橫式為旁白與經文留出圖外上下區域，圖片完整等比例顯示於中間；每幕以最長旁白預留高度，直式同樣保留高度，避免換字幕時圖片與疊字跳動。翻頁與目錄操作保持原介面。
- 八正道惡行／善行四格保留三暗一亮，疊字依格位與當頁顯示，不再全部堆在頂端。正語完整口四善對照暫放相鄰暗格，避免蓋住道歉場景。
- 六處六組四格（眼、耳、鼻、舌、身、意）加入三暗一亮，依既有字幕與受／想／行／過患位置切換。全書115頁、原疊字、字幕、經文、原圖與noscript回退不變。
- 五陰實際多格素材是宿命神通三格圖，依原圖x480／1024邊界（全寬1536）保留不等寬格位，第4／5／6頁依左中右聚焦、遮暗其餘兩格；沒有把三格切成四格。全書54頁原內容不變。
- `picture-panel-focus.js/.css` 為五陰與六處共用遮罩，依object-fit:contain的實際圖片範圍定位，排除留黑邊；資料在各書 `book/panel-focus-data.js`。八正道也使用相同76%暗度，沒有新增操作按鈕。

## 試閱與後續

- 正志先行橫直式截圖已推送，後續完整截圖及操作說明見 `docs/previews/picture-book-overlays/README.md`；各幕布局說明見 `docs/eightfold-path/overlay-layout.md`。
- 驗證腳本：`scripts/check-picture-book-overlays.py`。覆蓋110／54／115頁於390×844、844×390、768×1024、1024×768，檢查原文與原圖保留、各狀態、座標及遮罩範圍、疊字不碰字幕／經文／控制、正志避讓區、同幕不跳動、翻頁／鍵盤／滑動／方向與經文對話框。最終測試結果以本分支驗證紀錄為準。
- 完成上述四尺寸共1116次頁面檢查，全部通過；另測來源導讀／瀏覽器返回保留頁碼與長經文捲動隔離，並在五陰／六處四尺寸比對遮罩開關前後的白字像素，確認旁白不被遮暗。見試閱資料夾 `validation.json`。
- 實體iPad/Safari未測；所有未明示原影片座標均標為本次試排。正志避讓與正語暗格上的完整對照仍待作者看圖確認。
- 試閱階段未發布；作者現已授權發布本版，以PR #12的merge commit及Pages結果為準。Notion仍須明確區分待補記與實際寫入。

---

# Prior handoff and release history

# SutraZen — current handoff

Last updated: 2026-11-14
Status: **八正道與十善業道已獲作者明確發布授權；發布記錄見 PR #11 與對應 GitHub Pages 部署結果。**

## 2026-11-14 — 八正道發布授權與交付

- 作者明確指示「你直接發布吧，我看有問題再來改」，授權把本次新增內容合併 main 並發布；此最新指示取代本頁先前的試閱等待狀態。
- 發布 PR：https://github.com/Sutra-Zen/sutra-zen.github.io/pull/11 。移除新主題導讀的 noindex；閱讀器沿現有慣例保留。故事、圖片、控制與所有舊書保持試閱測試版本。
- 正式入口：`eightfold-path/`（導讀）、`eightfold-path/book/`（110頁繪本）、首頁第05本與八正道心智圖說明窗。
- 合併與部署須以 PR 的 merge commit 及該 SHA 的 Pages 成功結果為準；不能只因 git push 成功而聲稱已上線。發布後另外驗證正式網址與新書操作。
- 每次正式發布的 ZIP 使用精確 merge commit。前次對話附件下載失敗，這次另提供 GitHub `/archive/<mergeSHA>.zip` 固定版本下載入口，並保留本地檔與 SHA-256。
- 此工作環境未提供 Notion 工具，尚未寫入改版頁。待補記文字保存於 `docs/releases/eightfold-path-notion.md`，不要把提供文字當成已更新 Notion。
- 暫定封面、白話校訂建議、實機 Safari、外部影片及註解深層定位等原有待確認項目仍保留，見下方。

## 本次範圍與基準

- 實作分支 `feat/eightfold-path-preview`，從最新 main `0236fca0c8ca0edbe3972bf51e4211ec33fd4e2f` 起作。已 fetch 並核對交接分支 `content/eightfold-path-handoff` 的 commit `e121f3c1f78535243ffbf75599a7f4e1e272e0fa`，只帶入 `docs/eightfold-path/`。
- 完整讀取最新 main 的四份規則／專案文件及交接 README、Markdown/JSON 分鏡、manifest；不依賴過去對話或 Notion 啟動實作。原交接檔原樣保留。

## 完成內容

- `eightfold-path/` 主題導讀、真實 YouTube 預覽（wabgCGL-Cfk）、12張經典卡；沿用 `guide-header.css`、`guide-ui.css`，右上只保留「回三十七道品修道地圖」，沒有新增額外快捷列或影片下重複連結。
- `eightfold-path/book/` 沿用最新十二因緣的橫直式、左右／底部控制、目錄、頁碼、經文展開、來源、返回與 session 閱讀位置。故事與原經均為可選取 HTML 文字。
- 13段、110筆原字幕依序製成110頁；11張正式原圖尺寸、大小與 SHA-256 全符，沒有重繪、刪鏡或 Base64。正志使用指定高清圖，正命完整末句保留；05/06段共用善行四格，13段為文字總結。
- 四格以 HTML 遮罩依字幕聚焦：每頁一格亮、三格暗；與原圖共同比例，未裁切圖像。
- 首頁第05本新增閱讀／導讀／原經，書架保留14本順序，分支內5可讀、9鎖定；八正道心智圖原說明窗增加導讀入口，原影片和既有道路連線保留。
- 現有四本閱讀器／導讀／插畫及共用樣式全部保持位元組相同。GitHub Pages 設定仍為 main 根目錄。

## 經文與校訂

- 12部參考經從 SuttaCentral 官方公開典籍資料核對，固定 commit 及雜湊見 `docs/eightfold-path/verified-sources.json`。片尾偈頌確定為雜阿含771。
- 下緣選文按段落主題配對，未假稱已復刻影片逐句經文時間。原故事、原分鏡轉錄、原典節錄與建議改寫各自分開。
- 鐵槍、世俗／出世間精進與正念、正定、筏喻的具體待校建議，見 `docs/eightfold-path/verification.md`；未擅自套用到原110筆字幕。
- 台大獅子吼直接存取遭 CONNECT 403；中阿含註解先提供明標四阿含總入口，深層經文定位待後續驗證，沒有套用雜阿含路徑猜測。

## 已通過的驗證

- Chromium 觸控模擬390×844、844×390、768×1024、1024×768，各110頁，共440次頁面檢查：全文、插畫、頁碼、三暗一亮與長寬比、無水平溢出。
- 翻頁、首尾停用、鍵盤、滑動、目錄、經文捲動不誤翻、橫式對話框／來源跳轉、方向切換／重載／返回保留頁數。
- 書架與心智圖新入口，以及既有四本的開書、翻頁與返回。建置／完整性腳本、JS語法與 diff 空白檢查通過。測試命令和範圍見 verification.md。

## 交付與剩餘項目

- 本次提供試閱分支／PR、完整目錄 ZIP 與四格焦點示範。導讀入口 `eightfold-path/`，閱讀器入口 `eightfold-path/book/`。
- 本環境缺少 `open_cloud_preview` 與桌面 JS 工具，不能提供經驗證的外部即時預覽 URL。ZIP 附本機 HTTP 啟動方式；file:// 被瀏覽器政策封鎖，未宣稱雙擊 HTML 已測試。
- 缺貓群片頭封面原圖，暫以正見地圖配 HTML 書名，內頁圖像完整。待作者確認封面與另列的白話校訂建議。
- 實體 iPad/Safari、外部 YouTube 播放及台大獅子吼深層定位未驗證。
- 作者已就本書明確授權正式發布，見本頁最新發布紀錄；上線結果以 PR #11 與 Pages 為準。原試閱版本完整保留於 commit `6c00958`。

---

# Prior handoff and release history

# SutraZen — current handoff

Last updated: 2026-11-14
Status: Twelve-link preview approved; user explicitly authorized production publication. Verify the Pages run for this release before claiming live deployment.

## Current implementation
- `twelve-links/` contains the native guide and reader, 77 pages (18 narrative scenes plus the original afterword), 18 original reader illustrations, cover, 5460×7170 Wheel of Life, storyboard and SHA-256 manifest.
- The fourth shelf entry links to the book, guide and original scriptures; 14 books total, 4 readable, 10 locked. Existing three books, map, artwork and video embeds are preserved.
- Fixed scripture-dialog navigation and keyboard navigation after button focus. Reading position survives guide navigation and orientation changes.
- Static full-frame Wheel of Life has 12 outer labels at least 12px. The author accepted the image and requested fine adjustments to birth/name-and-form endpoints; revision two includes these and a Four Noble Truths-style 16:9 YouTube frame.
- Removed the guide's trial badge and noindex directive for release. Reader noindex follows the established reader convention.

## Verified before publication
- All 77 pages at 390×844, 844×390, 768×1024 and 1024×768: illustrations, page numbers, scripture content, page buttons, keyboard, simulated swipe, scene menu, orientation retention and scripture dialog navigation.
- Original BOOK data and image hashes preserved; native local paths/anchors and fourth shelf entry checked. Revised coordinates and 16:9 video layout checked at four sizes.
- Downloadable single-file trial routing tested over local HTTP. Production reader does not use the trial's iframe packaging.

## Remaining verification and release record
- Real iPad/Safari and actual external YouTube playback were not tested in this environment. External scripture and independent image source/license records remain unverified; original credits are preserved.
- Publication is explicitly authorized by the user, after preview review. This document records approval and implementation, not evidence of a completed Pages run.
- Supply a ZIP from the exact published commit and report the deployment result. If Notion tools are absent, provide pending text for https://www.notion.so/40bcf2ef57db81658247c1e8268c3ccd and clearly state it has not been written.

---

# Earlier design and preview history

Last updated: 2026-11-14
Status: Design notes prepared; no coding or deployment authorized by this document alone.

## Current priority: Twelve Dependent Origination (十二因緣) picture book

### Decisions from ChatGPT discussion
- A high-resolution Wheel of Life / bhavacakra (生命之輪) illustration is planned to explain the twelve links.
- The latest preferred direction is a full-frame/static illustration with legible labels, rather than fragile hotspots or excessive interactions.
- Place labels along the outer curved edge of the twelve-link ring where possible, so they do not cover the important visual content.
- Label connector endpoints should touch the edge of the relevant sector, not extend into the sector center.
- Preserve consistency with prior picture books for reading/navigation controls and portrait/landscape layouts.
- The author reported that some preview controls were unresponsive; this has not been diagnosed or reproduced in this repository.
- The author could not reliably preview the latest twelve-link draft and asked to try publishing for direct review, but publication was not verified.

### What is actually verified
- On 2026-11-14 the repository root contained five-aggregates/, four-truths/, six-senses/, index.html, shelf.css, README.md.
- No twelve-dependent-origination directory was present at the repository root.
- Therefore the latest twelve-link HTML and artwork cannot be assumed to exist in GitHub.

### Codex next steps — only when explicitly requested
1. Inspect the existing picture books and identify their actual navigation and responsive layout conventions.
2. Locate the latest twelve-link source/artwork in the repository. If absent, request the approved draft/assets from the author or ChatGPT handoff; do not invent them.
3. Implement the agreed static/full-frame artwork and outer-edge labels without obscuring the illustration.
4. Check all controls in portrait and landscape; test on a real browser when available.
5. Provide a reviewable preview or branch and describe test results.
6. Publish only with explicit user approval.

### Handoff maintenance
After each implementation task, record: approved scope, changed files, tests performed, known limitations, preview/deployment status, and the next decision needed.

### Do not treat as final without verification
- Copyright/license status and image attribution for the Wheel of Life image
- Exact final label positions and source artwork resolution
- Final HTML/JS implementation
- Live deployment and tablet behavior

## 2026-11-14 — 十二因緣整合試閱（本地，等待作者確認）

Approved scope: recover and integrate the supplied preview, preserve all artwork and pages, fix defects, and prepare a reviewable trial before any publication.

- Added `twelve-links/`: native guide/book pages, separate CSS/JS/data, extracted original assets, a 77-row storyboard and SHA-256 manifest. No iframe is needed for normal website reading.
- Preserved the exact BOOK data: 18 narrative scenes (76 pages) plus the original afterword (page 77 / scene 19). Preserved all 18 reader illustration hashes, the original cover and 5460×7170 Wheel of Life.
- Fixed scripture-dialog navigation to real guide anchors and keyboard arrows while a navigation button retains focus. Session reading position survives guide/book navigation.
- Kept the full static Wheel of Life at its natural ratio. Adjusted outer-ring leader endpoints and made all 12 labels at least 12px, without overlapping labels at tested widths. Final visual alignment remains subject to author review.
- Prepared the fourth shelf entry and readable count in the local branch; other books, artwork, map and videos are unchanged.
- Local Chromium tested all 77 pages at 390×844, 844×390, 768×1024 and 1024×768, including image loading, scripture content, keyboard/buttons, simulated swipes, scene menu, orientation retention and scripture-dialog links. Downloadable single-file preview was separately tested over local HTTP, including its parent/iframe scripture routing.
- Preview-only single HTML packaging uses an iframe for portability; production directory uses normal links. Browser policy blocked file:// testing, so offline file execution is not claimed as verified.
- Not verified: real iPad/Safari, independent image license/source records and all external reference sites. Existing credits retained; no publication authorized until author confirms trial.
- Status: local preview branch only; no push, PR, production merge or deployment performed. Next: author reviews trial, labels and image credits; then explicitly approves publication.

### Preview follow-up: wheel endpoint corrections and consistent video UI
- Author approved the image, requesting the birth endpoint move slightly inward to its sector boundary and the name-and-form endpoint move outward. Updated only those two endpoints in both the rendered SVG and coordinate data; other labels/artwork remain unchanged.
- Added the same 16:9 lazy-loaded YouTube iframe component used by the Four Noble Truths guide, plus a direct YouTube fallback link, for video yaWXpSQqOx4.
- Rebuilt the downloadable trial. This remains an unpushed local preview, awaiting confirmation before publication. Video layout can be checked locally; external playback depends on YouTube/network access and is not claimed unless verified.

## 2026-11-14 — Consistent topic-guide headers
- User authorized direct publication after comparing all four completed guides. Standardized Four Noble Truths, Five Aggregates, Six Senses and Twelve Links to a single SutraZen brand and right-side 「回三十七道品修道地圖」 link to the site root.
- All four guides use the same root `guide-header.css` and header markup. The twelve-link guide no longer has a separate three-item header menu; its scripture and reading links remain in page content and the reader.
- Scope is guide headers only. Reading controls, book text/data, illustrations, map, shelf and videos remain unchanged.
- Validate shared styling at mobile and desktop widths, root return link, and each guide-to-reader entry before deployment. Actual Pages status must be checked; real iPad/Safari remains unverified.

## 2026-11-14 — Common guide UI and real video previews
- User requested direct publication after finding Five Aggregates used a green link placeholder instead of a YouTube iframe. Replaced it with the same real 16:9 lazy-loaded embed used in all four guides.
- Added root guide-ui.css for common content width, title/lead typography, spacing and video presentation, while retaining guide-header.css for the single return-to-map header.
- Removed extra same-page shortcuts outside the scripture sections, repeated end-of-guide reading CTA, source index shortcuts and separate under-video links. Primary book covers, real scripture sections, source citations within them, shelf and reader navigation remain.
- Guide content, scripture quotations and reader files/artwork must be preserved; validate all four at phone, tablet and desktop widths before release. Real iPad/Safari and external YouTube playback remain separate unverified checks unless exercised.

## 2026-11-14 — Consistent scripture source cards
- User authorized publication of the screenshot's source-card recommendation. Shared ChatGPT link was blocked by environment CONNECT 403; implementation follows the visible screenshot, not an unverified claim of reading the shared response.
- Standardized existing reference cards with edition/location metadata, pill buttons, original-text versus annotated-guide roles and explicit provider labels. Added matching 台大獅子吼 annotations to 雜阿含 cards using the same existing /agama/sub/<number>.html route pattern.
- Chinese canon links are labeled 漢譯經文, annotations 註解導讀. Pali originals, modern Chinese/English translations and Chinese treatises retain distinct correct labels. No unrelated 七覺支／第713經 entry was added merely because it appears in the sample screenshot.
- Scripture quotations, local source IDs, reader files and illustrations remain unchanged. Outbound provider retrieval may be blocked by network policy; syntactic link consistency and live local publication checks do not establish external-site availability.

## 2026-11-14 — Complete Āgama annotations and Chinese SN 22.48
- Corrected the earlier incomplete discovery: 台大獅子吼 covers all four Āgamas. Added the author's exact 增壹阿含 25.html and 中阿含象跡喻經 section URLs to Four Noble Truths source cards, preserving existing primary texts.
- Located SN 22.48 Chinese text independently in SuttaCentral's authoritative sc-data repository (`html_text/zh/pli/sutta/sn/sn22/sn22.48.html`, author 莊春江), after direct provider access returned 403. Added Chinese-first access, explicit translator/language, and a faithful excerpt with Pali comparison from bilara-data root segment sn22.48:2.2. Kept existing English/Pali links.
- Aligned the Bahiya source card with the same grouped actions and explicit Chinese translator. Moved its existing separate Pali link into the group without changing its destination or quotations.
- Added durable research instructions in AGENTS.md and sources in docs/SOURCES.md. Direct external website/anchor retrieval remains unverified where blocked; database content verification is not described as a successful provider-site visit.
