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

# 連續山海：路面通行、完整接景與單一遊戲入口（2026-12-04）

本節記錄已實作來源與已通過的本地限定驗證；發布及正式站證據尚未完成。基準 main `2a19c58fa5b417c476b507f00b8f707d4da2510d`，分支 `feat/walkable-world-and-single-entry`。

依作者本批圖片回饋，現行 `/game/` 改為直接進入連續 2.5D 山海；新 `/play/journey/` 承接原本必經的開場、前後場對話、模組通知與結局。遊戲內不再提供 2D／2.5D／3D 選單，城池、書架與遊戲情境中的讀本返回均回到現行山海圖。原 `/game/` HTML 逐位元組封存到 `/game2D/`，`/game3D/` 保留可直接開啟的暫存版本，現行遊戲不顯示通往兩者的連結。一般網站首頁、專頁與讀本原內容維持；十四本讀本 HTML 各僅更新共用 reader-bridge 的 query，供已快取的讀本使用同一套返回流程。

王都、竹林、平原、峽灣、沙海與半島依實際新插畫重新核對完整路寬、路口、樓梯前庭、碼頭與橋頭；可見黃土路與程式支承共用明列的原生／大圖座標，真水面、岩岸、建築、花圃、鏡座及燈塔本體保留阻擋。移除或後退伸入道路的店屋、小樹、孤燈與舊柱，平原屋樹、竹林綠斑與港口殘片依完整物件處理。王都六處瀑布的北岸跨道及半島三橋改為寬且無扶手的完整木橋；半島重複港口退場，保留真正三十七道品港。王都木橋的完整橋身與水下支撐由同一張新母圖再次取得所有權，避免竹林接景把舊石塊覆回來。

全地圖陸行與航行統一每秒 8.4 world units，為原陸速 5.6 的 1.5 倍；不保留舊半島或海上三倍加速。船上小貓採與陸地角色相同的模型尺度 1.0，船體同步放大，碰撞使用實際方向性船體輪廓及轉向掃掠，保留原船首平滑轉向。腳邊陰影改為貼腳的柔和小範圍接觸陰影。八個碼頭使用具方向性、限真岸邊範圍的自動登船／靠岸交接，並顯示操作標示；自動下一關依同一速度與實際通行範圍求路，航線可在完整船體可通過時直接接近峽灣。

半島四區提供「正精進、正語、正業、正命」四個標示，仍共用原關卡的閱讀資格與劇情；北境名稱為「念覺支峰、精進覺支峰、喜・息・定・捨覺支山群、擇法覺支峰」。沒有新增書籍或重建進度 schema。

本批採用 20 份新的原生 imagegen PNG（五張區域母圖、十五張接景／半島圖），原生成檔、提示、provenance 及舊美術保留；兩個 revisions 目錄共存 24 份原生 PNG，含未採用與中間候選，實際選用仍為 20 份。後續五張採用圖包括 FS 南岸、BW 南岸、EB 南岸，以及完整 BW 北岸／SE 南岸寬景。第六處 SE 北岸沿用原 PNG，只修完整岸頭輪廓，不計新圖。所有原生尺寸、直接參考、寬框配準、PNG／prompt／provenance SHA 見 [美術來源與準備紀錄](walkable-world/artwork.md)；二十份原生來源均與工具原檔逐位元組相同，不宣稱 4K、放大後等於原生，或新繪物件逐像素等同舊物件。

六處 `nativeOwnership` 以完整樹、竹、岩岸與花圃輪廓交接；不把舊內陸矩形再覆回母圖，也不把所有海岸一律放到背景而露出母圖截頭。只有核定真正海水（含白浪）使用 σ4 native alpha，碰原生外框時收至零；保留不透明實物 RGB。BW／SE 寬景用原 canonical ID、新 frame、`afterTimber=true`／`ownerLayerOrder=100`；普通 mount 與前景來源排序一致，完整 W v3 木橋及其水下構件仍為原來源。原生 SVG→canvas→PNG smoke 六項來源穩定、每個不透明畫素 RGB 相同，未代替完整遊戲驗收。

最後 bake11／check 通過來源穩定的 69 份 PNG 原生準備與逐 RGBA 相等核對：97,002,555 pixels、172,611,922 bytes，每份 PNG 位元組精確等同 bake5–10。最後 input `609a3bd876470ff67b2d3f2e2fd187da46e8f6c612c9e2429e6e01959b646d4c`、manifest `5f7bf25d6ff2f853b812af2cdd3d14483b716d2a4aa2f9621986b6f3fdb95999`。約 23.3863 秒為離線原生準備時間，不是遊戲載入或裝置效能。最後 14 組 CPU 物理通過 62 路線／4,675 腳掌、374 動作、21 趟／13,359 幀及 28 交接方向與非中央靠岸；獨立原 72 路線／5,926 腳掌／35 負例、13 普通腳點與原樹前後 19 腳掌／4 直段亦通過，fixture 未移動。

普通圖與真正輸入另行記錄：bake7 的 13 視窗接受六海岸與三個北境視窗的完整物件範圍，但保留 W 小貓頭頸蓋低粉紅樹枝的一項失敗。最後只以同一 PNG／frame／真樹根建立樹前景，4 外輪廓、41 真背景孔洞、2,990 原生點，無新 bitmap／renderer。bake9 三個原腳點普通圖已親看接受，真圓盤 old→reading→front→reading→old 深度前→後→前，保持同 canvas／進度、沒有阻路或繞行。原 13 圖與舊失敗不改寫為通過。W 對角木板、BW 約 3.984 px 高差、木板邊緣 owner precedence 與上側裸土缺口的修正歷史亦保留。

依作者最後畫質要求，沿用完整 PNG 與進場前解碼流程；沒有降解析度、有損壓縮、WebP、分區延遲載入或新離線包。既有 PNG 的無損 IDAT 重編碼另驗逐 RGBA 一致，不以取消版本選單宣稱整包容量已縮小。未製作 App；未來預先下載可省去重複網路傳輸，裝置仍需讀取及解碼。

驗證依來源快照分開，詳見 [本批驗證索引](walkable-world/validation.json)：入口元件 36 個現行案例與 2 個暫存版本啟動，254 個保護比較為 240 檔完全相同、14 個讀本精確 query 例外；最後入口依賴另行重綁。20 份原生來源／六方案鏈核對不變。早先 17 道路及 8 港口真實案例已按最後物理合約重綁，這不是重新跑完全部 browser 案例。兩條王都完整木板橫列有真圓盤雙向往返；bake9 的八向真船輸入、同投影船陸貓尺度 1.0、原岸邊反航及正常轉向恢復、兩段海上自動下一關與四種視窗的同一路幅往返均通過。bake10 的手機直／橫港口真上下船與六個 WebKitGTK 普通畫面亦通過，原圖由 root／QA 分別親看接受。手機港口檢查曾抓到世界標示縮放原點錯位，僅補 `transform-origin:0 0`，保留總覽原點；最終兩向各三階段標示均在視窗內、未碰角色避讓範圍。bake11 只去除兩個 JS 各一個末尾 LF，完整程式／資料前綴精確相同；各操作原報告仍按 bake9／10 保存，沒有冒充全部在 bake11 重跑。EB 北岸曲邊保留少量草筆觸密度差，未見矩形／半物；本地結果只覆蓋索引列明的路線、操作及可見畫面，沒有全圖零差異宣稱。Linux Chromium／WebKitGTK 與觸控、高 DPI 模擬不等於實體 iPhone／iPad Safari、安裝 PWA 或 App 效能。首次長距離尋路仍為同步計算，未承諾瞬間完成。

仍沿原 main/root managed Pages 發布；exact merge SHA、Pages run 與正常 TLS 公開檔案證據由 root 在發布後補入最新 HANDOFF／發布 PR。本輪尚無已發布證據。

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

# 智慧王都通行與自動前往下一關（2026-12-01）

接續PR140／main `4c3d437`，分支 `fix/wisdom-traversal`。作者回報噴泉廣場下方階梯上不去：實際早期進度重現，舊窄走廊與畫中階梯寬度／位置不符，並非十二因緣的閱讀鎖。修正右側城鎮階梯／轉彎平台地面；輪庭可由前方穿過西北出口接西岸，實體通行與原閱讀資格分開。速度4→5.6，原小貓步態、腳掌與接觸陰影保持。

四名改「苦諦五陰湖／苦諦六處瀑布／集諦十二因緣輪庭／道諦八正道驛站」。智慧區及完整2.5D取消白霧，原2D／3D不改；原書籍順序／對話資格照常。區內「自動前往下一關」沿實際可走路線、使用同一碰撞與地面高度，抵達停步，玩家再按原入口；方向鍵／圓盤／停止／開總覽／失焦可中斷。沒有自動讀書或授予完成。其他區下一關由明確按鍵回完整大地圖，本輪未新增跨區自動航行。

快取入口 `wisdom-traversal-2`／地理 `wisdom-city-2`；共享store／story等singleton URL保持。原圖、角色、讀本／音樂／PWA和存檔schema未改，仍只有原步行位置key。測試與限制見 [本輪驗證](wisdom-traversal-validation.json)，正式exact-merge SHA／managed Pages及正常TLS證據另記發布PR。桌面瀏覽器／WebKitGTK不等於實體iPad Safari或安裝PWA。

---

# SutraZen project context

## Wisdom Capital painted walking region (2026-12-01)

`/game25D/wisdom/` turns the approved regional artwork into a walkable fixed-view scene. The whole painting gives coherent trees, terrain, water and city architecture; authored route/elevation, original landmark eligibility, collision and foreground masks stay separate. The eastern coast now includes a promenade, overlook and dry beach, with northern sea hidden by mountains. West and east lake routes connect across the visible northern bridges; the flower climb has its own gate.

The original six IDs/book relations, robed dot-eye traveller, analog movement, story/reader flow and mode25d remain. `/world/` routes eligible wisdom chapters and the completed journey to the region after mandatory presentation; `view=world` keeps the complete map reachable. Other chapters continue on the existing whole world. Only a separate regional walking-position key is new. The original2D/3D, readers, dialogue, audio and PWA inputs remain protected. See [the region notes](../game25D/wisdom/README.md) and [focused validation](wisdom-region-validation.json) for exact completed checks and limitations.


## Modular2.5D world and three entry choices (2026-12-01)

The author approved the whole fixed-view2.5D world and a new2.5D choice in the existing game entry for PWA testing. `/game25D/world/` contains32 independently configured landmarks, real elevation/foot collision, northern ferry islands, six lakes, four southern bridge channels and a progression-gated north/south boardwalk. Per-station JSON owns image overrides, display size, position, ground anchor and collision; moving a station also relocates its interaction/lock/base without changing the other31. Terrain, paths, water, sprites and flora remain separate layers. The author-only gallery shows all32 assets without game-progress actions.

The original2D white-fog atlas is the modal overview, retaining the walking position; actual locked areas also reject walking. Original book eligibility, mandatory dialogue/reward notices, train/prologue and masked-Mara ending remain authoritative. Entry/settings/city/shelf/reader returns honor2d/25d/3d through the shared map preference. Only the separate walking-position key is new. The2D/3D art and original fourteen-book/scripture/media payloads stay protected; changed shared modules use a limited cache-cohort closure.

See [the world notes](../game25D/world/README.md), [module index](../game25D/world/MODULES.md) and [focused validation](modular-world-validation.json). Release proof belongs to the exact merge-SHA Pages/live record in the release PR. Physical Safari/installed-PWA/deviceFPS remain separate device checks. Prior single-station/unpublished sections below are retained as historical snapshots, not current whole-world scope.

## Unpublished high-resolution2.5D terrain-module study (2026-12-01)

`feat/hires-wheel-module` adds `/game25D/highres/` after the author approved a high-resolution wheel station and one raised path as the next step. Purpose-drawn1536×1024 terrain and two1254×1254 transparent wheel/pillar modules replace the small-atlas-crop approach only in this new study. Fixed45-degree world/height projection, continuous low stairs, terrain feet/mesh shadows and camera-space sprite depth make the station actually walkable and layered. It retains the approved robed kitten, analog controls and explicit original journey eligibility/dialogue handoff.

See [the focused validation](hires-ruin-validation.json) and [scene documentation](../game25D/highres/README.md). Production2D/3D and the previous preview remain unchanged; no production mode or publication is added. Full-world modules/streaming and progression-unlocked shortcuts are future work after author review. Physical Safari/PWA/deviceFPS remain unverified.

## Unpublished fixed-view2.5D wheel-station study (2026-12-01)

The independent `feat/painted-ruin-preview` draft adds `/game25D/` only for review. It reuses the approved single robed kitten and circular analog controls over a region of the unchanged actual2D atlas, with translation-only follow, ground/plinth/water collision, source-pixel pillar depth sorting and an explicit original story/eligibility handoff. The two newly mentioned attachments were not delivered, so this is a provisional composition/mechanism study, not final forest-scene art or exact broken-pillar alignment. It does not replace3D, add a title/settings mode or change production source files.

Actual native joystick route recording, front/back pillar images, portrait follow, original Four Truths dialogue, CPU ground checks and final WebKit rendering are recorded in [the preview validation](painted-ruin-validation.json). A download HTML also runs from file origin using the published shared components; its local storage is separate from the production origin and its explicit button delegates back to the original game. The prototype remains unmerged/unpublished pending the supplied art and author review. Physical Safari/PWA/deviceFPS remain untested.

## First-gesture music, flat2D dock and analog walking (2026-12-01, current)

An ordinary「開始旅程」gesture now precedes the group-kitten history. The65BPM player is preloaded but deferred while that gate is present; successful native playback/decoded/nonmuted output is checked before the historical text starts. Saved music-off remains off; an actual media failure provides retry/read access. The same decoder continues through the mode choices and train without a restart. This addresses first-load browser autoplay policy instead of assuming initialization produces sound.

The2D map restores a compact, approximately51px bottom row including the original +/- controls, with44px touch targets and a single scrollable row on phones. City/shelf use this layout when2D is selected. The original inert story/train/ending boundary contains every relocated control;3D retains its distributed sides.

3D now uses one teal circular analog joystick with360-degree movement, a radial deadzone and throw-based speed; keyboard controls remain. The approved single robed kitten gains distance-based alternating footsteps, planted stance feet, weight/arm/robe/head/ear/tail motion and exact neutral recovery. Geometry, face paint, eye UVs and materials are reused unchanged. A separate2.5D single-station study is being prepared for review; this release does not replace the production3D scene with it.

Cache versions are joy-walk-game-1 and joy-walk-world-1. Completed evidence and scope are recorded in [the focused validation](joy-walk-validation.json); exact managed main:/ Pages and normal-TLS publication proof belong to the release PR. Physical Safari, installed-PWA behavior and speaker output/device FPS remain separate unverified device checks.

## Unified map modes and guided 3D exploration (2026-12-01, current)

The title now offers「2D：適合不常玩遊戲的人學佛法」and「3D：適合喜歡3D地圖探索的人」with a note that settings can change the mode later. The display preference has separate local/session keys and a temporary-memory fallback, leaving journey progress and backup schemas intact. Settings, city, shelf and eligible game-reader「回到地圖」links honor the selected mode. Public readers retain their original website links. First completion still returns through the original outro and separate module notice; required dialogue and the final masked-Mara「觀看結局」gate finish before the preferred map resumes.

Both maps use left/right control groups over the full scene. The original `.game-dock` remains a zero-height inert/hidden host, so the controls reserve no bottom strip while preserving story/opening/ending locks. In 3D the existing standing robed kitten moves with arrow keys, WASD or the teal direction pad. A current-task card and cyan beacon use the original next-book eligibility, and explicit actions continue the authored dialogue/reader flow. Overview and landmark selection remain available;「在此探索」places the same traveller on nearby safe land so the northern islands are reachable. Ground sampling blocks water/holes and recognizes the four existing physical plank bridges. The existing actor-shadow helper follows only this standing traveller; no running companion is restored, and world/face-material sources stay protected.

All six lakes gain cupped lotus leaves with veins, flowers, buds and layered shoreline detail; ordinary trees give way at southeast lake viewing points. The Twelve Links wheel court adds twelve articulated segments and finer stone/metal structure. The bright world, original 32 landmark/source relationships, flower hillside, architecture, fourteen books/media and PWA inputs continue. The65 BPM track starts with the group-kitten Āgama prologue and the same player continues through the title and train without restarting the song; browser autoplay still requires an allowed native gesture. Map/city exploration uses80 BPM.

Runtime versions are integrated-world-1 and integrated-game-1. Scope, source hashes, actual captures and completed checks belong to [this validation](integrated-exploration-validation.json) and [new evidence](../game3D/review/integrated-exploration/); this section does not predeclare pending checks as passed. Exact merge-SHA managed main:/ Pages and normal-TLS release proof belong to the release PR. Physical iPhone/iPad Safari, installed PWA and device FPS remain untested. The sections below preserve their historical layouts and results.

## Scenic hills, larger landmarks and shared map choices (2026-11-30, current)

The author's screenshot identifies only the top 3D title strip for removal. Both 3D routes now omit that strip while retaining the distributed presets, landmark shortcuts/32-place selector, right-side camera controls, lower-right place card and original bottom navigation. The lower-left「地圖」button opens explicit same-window「2D地圖」「3D地圖」choices on the 2D map, 3D map, city and shelf. Current-map selection retains the existing map action; cross-mode selection changes route. Existing inert/dialogue/ending boundaries still govern navigation.

The 3D world uses scenic-world-1 and the shared game cohort uses scenic-game-1. The Eightfold station and Land/Sea Harbour have larger architectural ensembles with layered roofs, colonnades, stone foundations and supported piers. The Four Fruits' old rectangular platforms are replaced by a connected green heightfield with a winding trail and four rounded rest clearings; vivid flower roots follow its rendered triangles. The effort flower field and bamboo grove are enlarged, with ordinary trees cleared from those footprints. Physical landmark mesh picking and selected-landmark camera fitting cover the larger scenery.

Original 32 IDs/book relationships and 1600×900 source X/Z positions remain; height may follow new relief. The standing kitten, painted eyes, UV-less robe fix, story/eligibility/save schema, 14 books/media and PWA manifest/icons are retained. Outside the required map-navigation wiring, shared game dependencies and 14 reader bridges only synchronize cache queries. Source protection, actual screenshots and completed verification are recorded in [the current validation](scenic-world-validation.json) and [new scene evidence](../game3D/review/scenic-world/). No claim is made for physical Safari, installed-PWA testing or device FPS. Earlier sections below retain the design and evidence from their own releases.

## Restored distributed 3D controls (2026-11-30, current)

At the author's request, both3D routes restore the UI from before PR130's bottom-dock consolidation: header and presets above, landmark shortcuts/32-place selector on the left, north/zoom/turn controls on the right, selected-place card at lower right, and the original game navigation dock. There is no bottom camera-details menu. UI queries use restored-ui-1; bright-world-2 art/materials, the single standing kitten, physical bridge channels, flower hills and UV-less robe fix remain byte-exact. All2D files, its title3D entry/right-edge zoom, the original story/save/reader flow and PWA inputs are unchanged. Focused checks are recorded in [restoration validation](restore-3d-ui-validation.json). Physical Safari/PWA remains untested; previous sections describe historical layout choices.

## WebKit-safe robe material (2026-11-30, current)

The two thin robe ribbons have position/normal geometry but no UV stream. Giving those surfaces fibre/bump maps produced two pure-black chest panels in WebKitGTK; Chromium hid the defect. Materials now retain the original gold pigment and matte shading on UV-less meshes, while all35 UV-bearing meshes keep the existing surfaces. Dot-eye paint, face/fur/cloth texture functions, geometry and lighting remain unchanged. Current entry/cache versions are bright-world-2 and vivid-world-2. The same-camera WebKit comparison removes275 exact-black pixels from the kitten region; normal browser rendering and a turned view are saved under [focused evidence](webkit-robe-validation.json). The full-world/flow tests from PR130 remain applicable to unchanged logic; physical Safari/installed PWA remain untested.

## Vivid single-kitten world and PWA entry (2026-11-30, PR130 snapshot)

Both `/game3D/` and `/game3D/art-study/` now open the same bright-world-1 full world: vivid blue sea/turquoise shallows, green terrain/crowns, red roofs, golden dirt road and five flower-covered slopes at the original eastern fruition valley. Only the approved standing robed, round-eared dot-eye kitten is instantiated; the walking companion and its shadow pass are no longer loaded. Four real channels split the southern peninsula, road and curbs into five banks; supported bridges cross visible sea water. The Eightfold road landmark's long timber extension is replaced by a compact supported approach.

3D's fixed title, native 32-place picker, selected-place action, camera presets, north/turn controls and original navigation are grouped in the bottom dock. Only zoom remains at the upper right. The original 2D title adds a same-window「3D進入」link so the existing root-scoped installed PWA can reach the preview; 2D zoom moves from its footer to a right-edge rail. Both routes share the existing manifest/icons and original progress; shared game module queries use vivid-world-1 to keep a single store identity. Original 2D gameplay, all book/scripture content, city art, media, story and save schemas remain, with exact query-only changes outside the seven named 2D UI files. Original 3D world/kitten/ruin factories and historical evidence are retained.

See [current controls and scope](../game3D/README.md), [art/terrain details](../game3D/art-study/README.md) and [focused validation](vivid-world-validation.json). Browser viewport emulation and WebKitGTK are recorded separately from physical Safari/installed-PWA tests; the latter remain untested. Earlier sections below describe their respective historical releases, including the now-retired walking companion and opt-in-only scene.

## City detail fixes and full-world art preview (2026-11-30)

The city conditions-wheel halo is removed, the central four-element garden uses a native1536×1024 transparent repaint fitted to its original logical slot, and the furniture corner moves to the northwest interior at(645,245),210×148.75. Other city stages/voices stay. Exact cache-query synchronization uses city-detail-1, including the 3D journey helper to share the same store module as the game shell; reader text, source content, music and progress remain.

The opt-in /game3D/art-study/ now opens the whole world, with32 original landmark IDs/coordinates, nine northern islands, six freshwater lakes, southern road/bridges, batched 3D architecture and global foliage/shore detail. Full-world-1 retains the original gameplay handoff and adds a compact all-place selector without automatic entry. Both kitten tails are fuller with soft fur silhouettes; original dot-eye paint is retained. Default3D scenery remains. See [scope](../game3D/art-study/README.md) and [verification](city-full-world-art-validation.json); physical Safari/device performance remains untested.

## Opt-in art and rounded-character study (2026-11-30)

The separate /game3D/art-study/ route uses the same world, camera presets, controls and original journey handoff, with local painted surfaces/vegetation and rounded chibi character proportions. The author requested more detailed rendering after providing a Lotus-game screenshot, then rounder ears, shorter arms/compact robe and short full tails with soft markings. Study-only runtime geometry, cloned fur/cloth/stone/ground maps, grouped foliage, muted morning light, adaptive haze and an actor-only projected shadow address that feedback. Dot-eye pixels remain protected. The default /game3D/ picture and original 2D sources remain unchanged; default static captures are pixel-identical against PR127 with water time fixed. This is a local art sample, with remaining distant sphere trees and original cliff geometry; it is not a claim to match all reference-game assets or physical Safari performance. See [scope](../game3D/art-study/README.md) and [focused validation](game3D-art-study-validation.json).

## Running quadruped companion in the 3D preview (2026-11-30)

An additional unclothed orange kitten trots beside the original standing robed traveller at the Dharma-wheel ruin. The new independent running-kitten.js builds real volume, matte painted dot eyes and an articulated four-paw trot; the approved standing kitten source is unchanged. A local ground route, planted-paw tracking and a following contact shadow keep movement attached to the ground without re-rendering the whole world's shadows. Hidden tabs pause its own clock, and reduced-motion preference changes pause/resume the companion. Optional `?view=explore`/`?view=close` links open the two-cat composition directly; no-view entry retains the north-up overview. Work is limited to /game3D/ and documentation from main e34671b; the original 2D game, readers, story, progress, world geometry and media remain unchanged. Physical Safari/device performance remains untested.

## Painted dot eyes for the 3D kitten (2026-11-30)

The /game3D/ kitten uses two solid matte dark-coffee circles painted directly into its head-fur texture/material, replacing all14 ocular/brow meshes. The37 remaining meshes keep their original geometries and neutral transforms, including the round head, rose nose, smile and robe. A neck pivot and ear yaw provide subtle attention poses; orbiting the camera does not move the eyes or re-aim the head. Unchanged exploration distances were checked at390×844,390×724 and375×667, including real rendered pixels and profile occlusion. Small-screen checks are Chromium touch/viewport emulation, plus an actual WebKitGTK render; physical iPhone/iPad Safari remains untested. Only the3D route/cache chain and documentation change from main3a87866; the original2D game, readers, world geometry, journey/progress and media remain byte-identical. See [focused evidence](game3D-dot-eyes-validation.json) and [new screenshots](../game3D/review/dot-eyes/).

## Additive Three.js preview at /game3D/ (2026-11-30)

The independent feat/game3d-preview branch adds only a new route and documentation; every existing2D runtime/reader/artwork/manifest remains byte-identical to main f6eeecfbe2af75762725bd2ec9ca7db48d68a026. A local MIT Three.js180 build renders real sculpted kitten, hollow thick stone wheel, timber lighthouse, land/cliffs and enclosed freshwater lakes. World mapping is x=(u−800)/10,z=(v−450)/10; three original landmark IDs/anchors are reused. Orbit/pinch, overview/exploration/close presets and gesture-vs-tap guards are new-route only. The unchanged game shell supplies familiar city/shelf/settings and80BPM map music. Explicit mainline handoff uses the original /game/?story=required&focus=current#map; unlocked review links still pass the original reader eligibility. Preview selection/camera never writes original progress or2D camera. City/shelf/readers still return to the original2D game in this first prototype. See [preview scope, references and validation](../game3D/README.md).

## Music controls only in settings (2026-11-30)

Music remains enabled by default and respects a saved disabled choice. Only the game settings dialog has a music toggle, labelled「關閉音樂／開啟音樂」by the saved preference even when autoplay is blocked. Ordinary trusted interaction still unlocks playback; prologue/train/ending/dialogue/readers have no music buttons or reserved control space. The same65/80 mapping, independent song positions, BFCache lifecycle and original media remain. Current dependency/shared-reader query is music-settings-1; the standalone Seven Factors package only synchronizes its original helper/query. Focused verification is recorded under docs/play/music-settings.

## Golden-kitten PWA home-screen icon (2026-11-30)

The supplied four PNGs are served unchanged at `/game/icons/`. `/game/manifest.webmanifest` uses stable id/start_url `/game/`, root scope to include existing city/shelf/readers, and standalone display. The shared entry source head declares the manifest and180px Apple icon plus capable/title/theme metadata; the original builder regenerates `/game/index.html`. No service worker, route or progress changes. Chromium parsed manifest/installability checks pass; rounded-square/circular CSS previews were inspected. Physical iOS/Android installation remains device-side. Asset hashes and focused checks: [PWA record](play/pwa-icons/validation-summary.json). Exact Pages/live proof belongs to the release PR.

## Scene-based game background music (2026-11-30)

Author-supplied65 BPM plays through title/prologue, train opening, full-page ending from the reveal through its verse, game readers and shelf; map/city/ordinary dialogue use80 BPM. Each document has one looping HTMLAudio element with separate music preferences and per-tab song positions. Native interaction unlocks browser-blocked autoplay; the current control is available only in settings. BFCache deliberately reloads media before seeking the saved position. Original WAVs remain byte-exact, with192kbps MP3 web derivatives. Public readers remain silent. Game queries and shared reader-layout query now use music-settings-1; the offline Seven Factors archive remains standalone and silent. See [implementation and validation](play/background-music/README.md); exact release proof belongs to the PR.

## Gatekeeper shifts left (2026-11-30)

The bear moves30 world pixels left to(620,420), retaining138×195. Its painted outline clears the body gate and both mind/body gate labels; transparent button frames may overlap. Only this placement and dependency queries change (guardian-left-1). Artwork, other city placements, stages, thought text and reading state remain. See [focused verification](play/guardian-left/README.md); exact release proof belongs to the PR.

## North-side city scenery and clearer wall (2026-11-30)

The bear is restored to138×195 at(650,420). The empty Jhana pool moves above the eye gate at(800,40),200×80, with its label centred on the water; the effort garden and its later glow move to the pool's former(1310,185)site. A standalone1448×1086 wall replaces the magnified355×268 atlas cell, fitted onto the same logical plane so the five side/north gates remain. The south gate moves30 world pixels inward and its road caption also moves upward. The duplicate sloping geographic connector is removed, retaining the original horizontal relation row near the inversion grove. Original books, dialogue, progression and other artwork remain. Dependency/CSS queries use north-city-1. See [focused implementation and validation](play/city-north-layout/README.md); exact merge-SHA publication proof belongs to the PR.

## Single still-water pool and wall-side keeper (2026-11-29)

The city Jhana module is now「四禪靜水」with one newly painted empty pool, replacing the four kitten vignettes in the scene/reward preview and removing its concentration halo. The old atlas and original picture book remain. The bear moves to(640,420), keeping its size and clearing the body gate and mind-gate caption. The city-outline caption becomes a narrow two-line plate against the wall at right666/Y730 from stage7, retaining lower Y800 for early sloth visitors in stages2–6. Road captions and the previous exterior layout remain. Dependency/CSS queries use still-pool-1. See [implementation and verification](play/city-still-pool/README.md); exact release proof belongs to the PR.

## South-gate label clearance and garden margin (2026-11-29)

Two HTML captions overlapped behind the south gate: the Eightfold/Wholesome Path label and the city-outline label. Scoped CSS moves the road caption to the inner paving and the outline caption left of the gate, with fixed bottom/right transform pivots as text scales. Gate/path artwork and all wording remain. The Jhana garden and its effect move50 world pixels left to(1310,185), keeping their size and a margin from the upper-right woodland. Dependency and city CSS queries use path-label-1. See [focused verification](play/city-path-label/README.md); exact release proof belongs to the PR.

## Clearer city interior and exterior scenery (2026-11-29)

The bear's two mindfulness halos are removed. The Jhana garden and visible Five Roots/Five Powers tree occupy the right exterior grass, while the six awakening companions spread outside the walls; the bear stays inside. The fruition guide is retired from scene, inventory and reward feedback, retaining its stable ID for old backups and fourteen-stage NPC growth. The final completion notice no longer claims a new guide appeared. Original art, books, dialogue and ending eligibility remain. Dependency queries use city-exterior-1. See [layout and focused validation](play/city-exterior/README.md); exact release proof belongs to the PR.

## Smaller gatekeeper inside the city (2026-11-29)

The same bear gatekeeper is about22% smaller and70 world pixels higher, now108×153 at(565,460). Both later mindfulness effects follow the same centre and scale. Artwork, portrait, thought, gates, other scenery and progression remain. Game dependency queries use guardian-inside-1; opening/prologue content versions and reader refresh policy retain their previous values because their content is unchanged. See [focused validation](play/guardian-inside/README.md); exact release proof belongs to the PR.

## Diagonal city gates follow their wall planes (2026-11-29)

Four side gates now use two newly painted complementary, strongly foreshortened views, keeping pillars upright and wall feet aligned to the four diagonal wall segments. Original PNG atlases and north/south gates remain. The bear and Jhana garden, including their effect slots, move slightly to keep entrances and scenery visible. Labels, source inspection, fourteen-stage growth, dialogue and reading state remain. Game queries use diagonal-gates-1. See [implementation and focused validation](play/diagonal-gates/README.md); exact release proof belongs to the PR.

## Separate module notice after ordinary chapter dialogue (2026-11-29)

Chapters1–13 now finish their original spoken outro before a separate portrait-free module notice with only「回到地圖」. Returning, refreshing or visiting city/shelf keeps the map free; the next new entry starts only after an explicit selection. Pending dialogue/notice still resumes, and the first arrival and final masked-Mara ending gate remain. Original78-event data is intact;13 derived UI checkpoints handle notice refresh/backups without additional reading rights. Game queries use completion-notice-1. See [current flow and validation](play/completion-notice/README.md); exact release proof belongs to the PR.

## Complete game dialogue, ending and growing city (2026-11-29)

The /game/ journey uses all14 unchanged public readers plus the author's78-event dialogue handoff, with durable acknowledged-line/ending-paragraph checkpoints and v3 story-aware backups accepting legacy imports. The final masked Mara offers only「觀看結局」; its explicit click starts three author images and13 crawl paragraphs, then the frozen train's four-line verse, before free map/shelf access. The grandmother rabbit portrait and bear mindfulness gatekeeper are adopted. Automatic city modules retain14 stages; all six hindrance/Mara sprites retreat monotonically outside the final wall, with fixed other voices and stage-specific lord/Mara lines. All game queries use journey-complete-1. See [implementation and validation](play/complete-journey/README.md); exact release proof belongs to the PR.

## Compact lower scripture spacing (2026-11-29)

All fourteen picture-book readers suppress redundant empty lines and lower-scripture block/card margins, retaining normal single breaks, every raw character, full-text dialog formatting, font metrics, artwork size and the landscape three-line scroll cap. Text-only, Heart Sutra, summaries and endings retain their original presentation. Both shared queries use compact-scripture-1 and Seven Factors offline assets are rebuilt. See [implementation and validation](readers/compact-scripture/README.md); exact release proof belongs to the PR.

## Four Jhanas five-hindrance labels match Mindfulness (2026-11-29)

S05/pages14–19 now use Mindfulness S19’s five label positions, widths,5cqw size, left alignment and visual style (#111,600 weight,1.2 line height and light shadow). Both books’ original illustrations are identical, and the five names were already the same. Only the Four Jhanas maintained overlay map/generated S05 labels, scoped CSS and data/CSS queries change (mindfulness-hindrances-1); all131 steps, narration, scripture, images, other labels and subtitle controls remain. See [focused verification](readers/jhana-hindrances/README.md); exact publication proof belongs to the PR.

## Reader subtitle visibility and direct image viewing (2026-11-29)

All fourteen readers share「關閉字幕／打開字幕」on illustrated pages, hiding/restoring their upper narration and lower scripture without changing artwork size or content. The toggle sits above the fixed lower-right scripture action in landscape and occupies its own row in the portrait controls. Its choice survives page turns inside the open reader; reloading starts with subtitles visible. Heart Sutra, text-only summaries and endings keep their full content with no toggle. The seven former click/keyboard image-enlargement handlers and zoom cursors are removed; normal browser pinch zoom, image labels, comic focus and progress remain. Shared queries and seven affected book JS/CSS use subtitle-toggle-1; Seven Factors offline ZIP is rebuilt with matching assets/copy. See [implementation and validation](readers/subtitle-toggle/README.md); exact release proof belongs to the PR.

## Shore verse single-column reading order (2026-11-29)

Eightfold page108 now displays the SA771 poem as four horizontal lines read top to bottom, with its source below. The compact landscape card sits slightly higher/right; portrait uses the upper-left half to keep the kitten clear. Text, typography, data, artwork, page109 summary and all110 steps remain. Only this book’s CSS and its cache query change to shore-four-lines-1; renderer/data retain shore-verse-1. See [current layout and verification](readers/shore-verse/README.md); exact publication proof belongs to the PR.

## Twelve Links corrected kitten hand (2026-11-29)

Scene16/pages65–69 use the author’s exact replacement PNG, correcting extra fingers on the right kitten. The new scene-16-corrected.png path avoids stale image caches; original scene-16.webp and its manifest entry remain. Scene/page image references and storyboard cells change together, with data query twelve-fingers-1. Guide and game share this reader. All77 steps, narration, scripture, teaching labels, controls and progress remain; upload provenance and SHA are recorded in the asset manifest. Exact validation/publication evidence belongs to the PR.

## Stable Mindfulness body label (2026-11-29)

S10/pages31–38 now keep「觀身不淨」at one position for the current landscape viewport, measured against the scene’s longest actual caption. One-line narration retains its naturally shorter black band; artwork size and typography remain. The label also clears the painted airflow wording. Portrait and enlarged art retain source54%/6%; only this book’s renderer/query changes to stable-body-label-1. All111 steps, source text/artwork, shared layout and progress remain. See [focused verification](readers/stable-body-label/README.md); exact Pages/live publication proof belongs to the PR.

## Eightfold shore verse and summary (2026-11-29)

The complete SA771 gatha moves from summary109 to a real text overlay on shore page108, limited to scene12/subtitle11. Its original canonical wording/source are derived by the builder, while108's MA200 passage remains. Responsive paired stanzas sit above the kitten/raft; portrait combines the equanimity heading and citation in one card. The scripture dialog includes both original sources without stale extra links. Page109 is titled「總結」and retains its table only; all110 reading steps, bookmarks and explicit completion remain. Book data/renderer/CSS use shore-verse-1. See [implementation and focused verification](readers/shore-verse/README.md); exact release proof belongs to the PR.

## Mindfulness anger comparison captions (2026-11-29)

S21/pages93–94 now divide the original paragraph at its existing semicolon: page93 describes anger arising on the left, with the right panel dimmed; page94 describes release on the right, with the left dimmed. An explicit reader-edits captionPageParts entry preserves every original character and the existing two-page count; the builder validates concatenation and count. Normal and enlarged art share the page-based focus definition. Pages92/95, all scripture/artwork and111 reading steps remain; data/focus queries use anger-pair-1. See [focused verification](readers/mindfulness-anger-pair/README.md); exact publication proof belongs to the PR.

## Eightfold intention native position (2026-11-29)

After a further iPad Safari page19 report, scene3's editable landscape label anchor moves directly from y2.5% to14%; portrait remains2.5%. All ten intention pages12–21 share the corrected source position, regenerated by the original builder. Automatic-translation-disabled checks verify that the native position itself clears narration, with actual eyebrow/eye/compass protection. Only the Eightfold data query becomes intention-native-1; shared framing, other books, original text/artwork and progress remain. See [focused evidence](readers/intention-native/README.md); exact publication proof belongs to the PR.

## Comic labels across Safari and app viewports (2026-11-29)

The shared reader now rechecks visible bounds on visual-viewport, orientation, fullscreen and font changes, including a bounded repaint check after viewport transitions. It keeps the complete image sized by the current viewport and reserves no fixed Safari-toolbar allowance. Fitting panel-local labels stay inside their active comic panel; gradient-backed labels use the complete background box, giving Eightfold Path intention pages12–21 additional clearance below narration. Caption/scripture padding respects app safe-area insets while retaining the three-line scroll limit. All fourteen shared queries and the Seven Factors offline package use comic-viewport-1. Validation enumerates every382 native comic state, including lower panels and overview states, plus the ten intention pages. See [implementation and verification](readers/comic-viewport/README.md). Linux WebKitGTK is tested separately from Chromium; neither establishes physical iPad Safari or a packaged app result. Exact publication proof belongs to the PR.

## Artwork-label clearance (2026-11-29)

Web teaching labels genuinely covered by landscape narration/scripture now receive a small independent CSS translation, preserving original anchors, transforms, fonts and image size. Whole label units avoid the actual bands, controls and peers; window labels keep their column/order, already visible labels stay beside their illustrated objects, and the painted airflow wording in Mindfulness S10 remains protected. Portrait, narrative summaries, Heart Sutra and native zoom retain their original layout. All fourteen shared queries/offline assets use label-clearance-1. See [implementation and 434 representative checks](readers/label-clearance/README.md); exact publication evidence belongs to the PR.

## Consistent reader control groups (2026-11-29)

The author selected the layout with source/map links at bottom left and the scripture button at bottom right. These groups now use a fixed bottom safe inset and are reserved as obstacles before other controls are placed. Return/menu and page arrows retain their upper/middle positions, with artwork-label avoidance bounded to 64px. All fourteen readers and the Seven Factors offline package use stable-control-slots-1; image dimensions, three-line scripture scrolling, original controls/content and persistence remain. See [implementation and focused verification](readers/stable-controls/README.md); exact release evidence belongs to the PR.

## Three-line scripture overlays (2026-11-29)

Illustrated landscape pages cap the original scripture scroll host at three actual body-line heights, with titles, notes and multiple cards sharing the budget. Short passages keep their natural height; long passages remain fully scrollable. The shared layout measures nested card body text where needed, without changing fonts, artwork size, narration, Heart Sutra/endings, portrait flow or game state. All fourteen readers and the Seven Factors offline package use three-line-verse-1. See [implementation and focused validation](readers/three-line-scripture/README.md); exact release evidence belongs to the PR.

## Immersive reader overlays (2026-11-29)

The author-approved mockup is applied through the shared layout/CSS in all fourteen readers. Landscape artwork uses its largest uncropped size; actual gutters hold controls, which compact to44px edge targets when space is insufficient, following the author's preference to preserve image size. One/two-line captions and scripture backgrounds size naturally over the image at66% black, and longer text remains scrollable. All original buttons/IDs/hrefs and collection listeners remain; portrait uses natural document flow without an empty three-line caption minimum. Heart Sutra vertical text, complete text endings, long scripture cards, ultra-wide documents, masks and artwork labels retain their specialized behavior. Cache immersive-reader-1 and the Seven Factors offline package are synchronized. Actual1191 steps, artwork/content/progress and source guards remain; exact browser/Pages/live evidence belongs to the PR. Physical Safari is untested. See [layout and responsive limits](readers/immersive/README.md).

## Comic review and author-supplied monk artwork (2026-11-28)

Mindfulness pages87–88 now show only the scripture name and text, matching86; the carry-over provenance stays in editorial metadata and the original narration remains. The complete25-scene artwork review adds reading focus to the other comics when existing captions identify a panel/group; overview and same-page multi-panel explanations stay fully visible. Original111-page data,91 handoff hashes and the approved S10/S12 fixes remain. Two author-supplied PNGs replace Purities S06/pages56–69 and S08/END/pages83–94 through the existing assignment/replacement manifest; all95 pages retain their text and sources. Original art/archives remain, new PNG and ZIP bytes are recorded in [provenance](four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/README.md). Active book cache comic-review-1; shared layout/helper, other books and progress remain. Exact focused and Pages/live evidence belongs to the PR; physical Safari is untested.

## Mindfulness three-panel reading focus (2026-11-28)

Mindfulness S12/pages44–49 now dims the two inactive comic panels with the existing76% shared focus treatment. Original paragraphs map left／middle／middle／right, preserving split captions; local CSS polygons follow the painted vines in both normal and enlarged art. One book-local panel-focus-data.js and the existing helper integration preserve the111-page data, original91-file handoff, prior y6 label fix, shared helper and other books/progress. Book renderer/CSS/focus data use three-panel-1. Focused and exact Pages/live evidence belongs to the PR; physical Safari is untested.

## Body contemplation label clearance (2026-11-28)

Mindfulness S10/pages31–38 moves「觀身不淨」from image y13% to6%, clearing the painted「氣流（風）」label while keeping x54%, width30% and5cqw type. Current reader-edits and the original builder apply this presentation-only position override; all91 original handoff hashes,111 pages, scripture/art and prior corrections remain. Normal and enlarged art share the same position. Data cache is body-label-1; renderer/shared layout/progress stay unchanged. Focused and exact Pages/live evidence belongs to the PR; physical Safari is untested.

## Single Eightfold Path summary page (2026-11-28)

The author-requested original pages109/110 now form one summary page: no duplicated upper gatha, one original six-row table, and all eight original SA771 clauses below. Reader edits/generator preserve the original manuscript and eleven artwork hashes; total110 includes the unchanged afterword. Legacy native/game/URL/backup bookmarks migrate once through revision2 metadata, preserving historical completions and explicit legal finish. Coherent summary-merge-1 module imports prevent mixed store/catalog instances; stale111-page data cannot save or finish. A reproduced existing rejected-session-delete storage-event edge now writes the current fallback tombstone after an external reset. See [implementation and compatibility](readers/eightfold-summary/README.md). Focused UI/save and exact Pages/live evidence belongs to the PR; physical Safari is untested.

## Precepts-to-calm artwork label (2026-11-28)

Eightfold Path scene6 right-bottom sleeping panel now displays「由戒生定」on subtitles5–8/pages44–47, matching the prior「心不定」label style and position. Only editable presentation metadata and its layout documentation change; the existing builder/renderer handles it, with one-book data cache precepts-calm-1. Original narration/scripture/art,111-page structure, panel focus, human pronouns and progress/eligibility remain. Focused public/review/phone/wide evidence and exact Pages/live release proof belong to the PR; physical Safari is untested.

## Character pronouns and station sign alignment (2026-11-28)

Player-facing anthropomorphized characters now consistently use「他／他們」through the game and all fourteen picture books. Twenty-one old-pronoun runtime characters across game dialogue, Eightfold Path, Mindfulness and Six Senses are corrected; the two generated books use narration-only reader-edits while retaining original handoffs/scripture. Pagination, sources, artwork, eligibility and saves remain. Six Senses station pages106–110 center four station names on their painted signs, synchronizing runtime/noscript without changing font size or the previous ear-label fix. Active cache is character-pronouns-1; shared game generation and offline package remain synchronized. Exact focused and release evidence belongs to the PR; physical Safari is untested.

## Ear-consciousness label position (2026-11-28)

Six Senses teacher/ear illustration pages32–35 move「耳識」from y28% to23%, centered over the white brain rather than the eyes. x16%,4.4cqw font, all other labels/art/prose/scripture/panel focus and115-page progress remain; inline runtime and noscript fallback are synchronized in the single maintained reader HTML. Exact focused visual and Pages/live proof belongs to the release PR; physical Safari is untested.

## Disciple speaker clarification (2026-11-27)

Four Truths page1 now introduces「佛陀的弟子舍利弗」and Anapana page76/S08-P05「佛陀的弟子阿難」, as requested. Four Truths static fallback and Anapana reader-edits/generator remain synchronized; only the two data-script queries change to disciple-names-1. Native pagination remains29/119, with all scripture, art, other prose, shared layout and progress policy preserved. Exact release and focused validation belong to the release PR; physical Safari is untested.

## Masked Mara character artwork (2026-11-26)

The author-approved masked portrait and complete floating sprite replace the old Mara presentation. Story and city dialogue share the same portrait; city position, float/reduced-motion CSS, IDs, prose and save/eligibility logic remain. Four approved PNG previews are preserved byte-for-byte; unmasked variants are reserved only, with no reveal event or premature all-fourteen switch. Active import/navigation cache is mara-mask-1, fourteen reader HTMLs change only their bridge query, game entry is generated and the offline ZIP remains identical. See [implementation/provenance](play/mara-mask/README.md) and [focused evidence](previews/mara-mask/README.md). Exact release proof belongs to the PR; physical Safari is untested.

## Final text choices and compact caption space (2026-11-25)

The recovered environment enables the two pending author requests. Final mainline dialogue replaces X with「回到地圖／閱讀下一關」; the first-book earned-world notice is included in its last authored line, so each choice goes directly to map exploration or the legal next book. Intermediate guards, exact pending scene/context, old saves and read-only replay remain. All-read profiles retain the ending action. Shared reader framing now reserves two lines when measured width/font permits, three in narrower layouts, with one fixed budget across pages/books per viewport. Typography, portrait flow, original art/manuscripts and scripture remain. Cache dialogue-two-1 / reader-two-1, generated game shell and30-member offline ZIP synchronized. See [implementation](play/dialogue-reader-space/README.md) and [validation](previews/dialogue-reader-space/README.md); exact release proof belongs to the PR, physical Safari is untested.

## Mainline dialogue acknowledgement and final X (2026-11-25)

Middle story lines now require「接著看」and cannot be dismissed or bypassed through game navigation. Only the final line offers X/Escape to acknowledge and return to free map/city/shelf exploration, or「進去看看」to enter the original book; no reading completion is granted. A separate presentation-only checkpoint preserves the exact unfinished scene/context through reload, keeping legacy seen/reading schemas and completion receipt gates. Replay remains freely dismissible and read-only; reset/restore clear checkpoints. Historical legal bookmarks and completions retain priority. Cache `mandatory-dialogue-1`, original art/books/reader layout/eligibility and zero-completion train behavior remain. See [implementation](play/mandatory-dialogue/README.md) and [verification](previews/mandatory-dialogue/README.md); exact publication proof belongs to the PR, physical Safari is untested.

## Zero-completion train startup and dialogue actions (2026-11-25)

The Settings-reset report is reproduced: reset stayed on an active map, which immediately marked arrival seen, then the train's seen/bookmark checks blocked it. The fix bases title-start playback solely on zero completed books; every fresh title start plays both train paragraphs, while an interrupted `#opening` can resume paragraph2. A successful Settings reset returns to the title and does not pre-consume arrival; failed storage keeps the page's temporary state/status. Normal map/city/shelf/reader returns still skip title/train. Intermediate story buttons are「接著看」; actual book-entry terminals are「進去看看」, with completion-feedback and read-only replay semantics retained. Cache `train-reset-1`, original art, manuscripts, source layout and save/eligibility schemas remain. See [implementation](play/train-zero/README.md) and [focused verification](previews/train-zero/README.md). Exact release proof belongs to the PR; physical Safari is untested.

## Train opening story with author artwork (2026-11-25)

Branch `feat/train-opening-story` starts from published PR85 `c6dcee91a535f8a2649886c34b86f781d21708fa`. The latest authored prologue, train thoughts, arrival/doubt dialogue and mandatory Four Truths-to-Aggregates transition are connected; title Start/Continue and Settings have white frames. The author supplied the original train ZIP; its1672×941PNG is imported byte-for-byte with recorded hashes. Following the latest instruction, both train paragraphs scroll upward over full-window art, with no portrait dialogue until the map. Natural completion or one-tap skip leads to the ruins; reduced motion offers static reading. Original bookmarks, completed IDs, story schema and fourteen readers remain. See [implementation/provenance](play/train-opening/README.md) and [validation](previews/train-opening/README.md). Phase A records earlier fallback logic/native reader checks; Phase B tests the final real-art crawl. Publication follows the existing authorization via exact-SHA Pages/live proof in the PR. Physical Safari is untested.

## Responsive horizontal text columns (2026-11-24)

The shared reader stylesheet centers each complete horizontal text column on roomy viewports, keeping paragraphs left aligned and narrow/short phone viewports left anchored. All 18 text-only opening/closing/summary steps across 14 books use one bounded grid track without moving native DOM nodes; headings, paragraphs, quotes and tables remain in the same column, with the original full-width scroll host and control gutters. Heart Sutra vertical text retains its independent centered-fit/right-start behavior. Only shared CSS, the 14 CSS cache queries (`text-center-1`) and the matching Seven Factors offline package change; all manuscripts, native renderers, progress and eligibility stay intact. See [implementation](readers/horizontal-text/README.md) and [focused evidence](previews/horizontal-text/README.md). Exact publication proof belongs to the release PR; physical Safari is untested.

## Approved Twelve Links phone analogy (2026-11-24)

The author approved the revised narration on Twelve Links pages 44–45 after discussing the inconsistent consciousness/name-and-form labels. The two pages now use the agreed phone-viewing and monkey-branch analogy without those bracket labels or the former moment-to-moment production formula. Runtime scene/page data and the maintained CSV stay synchronized; SA289 quotations, illustrations, masks, page boundaries and saved positions stay unchanged. Only this reader's data-script cache changes to `twelve-phone-1`; the shared layout remains the published `approved-copy-1`. See [copy maintenance](readers/twelve-phone/README.md) and [focused validation](previews/twelve-phone/README.md). Earlier pending status for these two pages is superseded; Eightfold Path page 69 and other unapproved audit suggestions remain pending. Publication proof belongs to the exact-SHA PR delivery; physical Safari is untested.


## Approved reader copy and caption readability (2026-11-24)

The [approved corrections](readers/approved-copy/README.md) update only Five Aggregates source41/pages7–9 and the author's page43 quote, plus the approved three speaker/person names. Original archives remain; pending Eightfold69/Twelve44–45 and the independent audit/city-district drafts are preserved. Shared landscape narration wraps naturally with a fixed three-line budget and paragraph spacing; portrait flow, IDs, counts and save/eligibility logic stay intact. All 14×6 caption geometry, 1192-step native wide trace, focused public/game fixes and source guards pass; see the linked evidence for precise scope. Cache approved-copy-1, generated game entry and 30-member Seven Factors ZIP synchronized; Pages legacy main:/ unchanged. Physical Safari remains untested; exact release evidence belongs to the PR.


## Current adaptive Heart Sutra and dark narration (2026-11-24)

The [dark narration / centered Heart Sutra round](readers/dark-heart/README.md) starts from published PR79 `47e4b6ef5c7f51c9aba4766c6bc25eaa790cc239`. The original title and vertical scripture are centered as a group when they fit; narrow layouts retain their right-to-left start and full horizontal scrolling. The original font, emphasis, frame and manuscript stay intact. All fourteen public/game narration bands and text closings share opaque #1e1e1e with light text, overriding historical light subtitle flags without changing source data or artwork lettering.

Shared runtime/cache dark-heart-1, existing no-frame entry preserved, generated game shell and 30-member Seven Factors offline ZIP synchronized. Original readers/data/art/eligibility/storage/SEO/Google and legacy main:/ remain; 25 QA directories excluded. Exact release proof belongs to the PR; physical Safari is untested.


## Current stable artwork and aligned text readers (2026-11-23)

The [shared reader framing round](readers/stable-artwork/README.md) starts from published PR77 `3a72b2e33a086714ce30cd80fbebb3ab641d0dc3`. All fourteen public/game readers share the same illustration height, independent of one/two-line narration or scripture. Natural-ratio frames retain overlays and focus masks; actual control bounds and safe areas reserve text gutters. Landscape long text scrolls inside fixed bands; portrait text stays a full scrolling document. Heart Sutra pages use the previous/common picture frame and aligned caption while preserving vertical text; text closings keep full sections/tables at a consistent top.

Return copy is shortened to “回到書架”. Prologue entry is plain white text; Start/Continue uses a dark surface and light-cyan text. The original content, illustrations, reader functions, progress/eligibility/store schemas and SEO/Google remain. UI cache stable-art-1, generated shell synchronized, legacy main:/ unchanged,24 excluded QA directories. The Seven Factors offline generator and rebuilt30-file ZIP include the new shared script; original art/content data are preserved. Exact release proof belongs to the new PR; physical Safari is untested.


## Current simplified game controls and scripted completion (2026-11-23)

The [simple UI round](play/game-simple-ui/README.md) starts from published PR76 `d82f68533f595db032c8a787a1a2c5606a53fb2f`. Map/city overview controls are removed while pan/pinch remain; legacy overview cameras recover to exploration. The shelf paints its art once on the local scrolling layer. Settings can return to the title menu without replaying/resetting; the prologue retains only the bottom action and normal background-tap skip.

City scenery shows only the requested scripture title and matching excerpt, or a brief creative topic explanation. The author's supplied plaza wording is preserved with honest [edition audit](play/game-simple-ui/source-audit.json); original scriptures stay unchanged. Completion reward text now appears directly as the last kitten dialogue, without “看閱讀回饋” or an extra modal. The first four authored outro passages precede the city/next-station choices. A validated completed URL resumes only this presentation, clears on leaving/reset, and grants no reading/completion rights.

Original reading/eligibility/store schemas/art/SEO/Google and main:/ remain. UI cache simple-ui-1 keeps unchanged storage module singletons; fourteen reader HTML files only update the bridge query. Twenty-three QA directories excluded. Exact Pages/live proof belongs to the new PR; physical Safari is untested.

## Project
- GitHub repository: https://github.com/Sutra-Zen/sutra-zen.github.io
- GitHub Pages entry point: https://sutra-zen.github.io/
- Related Buddhist learning map: https://sutrazen.netlify.app/map.html
- Primary language: Traditional Chinese (Taiwan)

## Current city / shelf framing (2026-11-23)

The [framing follow-up](play/game-framing/README.md) starts from published PR75 `a9ee6ae8fda9e1ec01822aa013ad85bcdf551f3a`. The same right-facing Mara moves to the upper left of the lord; all lord sweat DOM/styles are removed. The original library painting now fills both horizontal edges, retaining four/two-column books, vertical scrolling and review-only eligibility. No image, story, completion or save model changes. UI/cache entry uses framing-1 while original store singleton URLs remain. Legacy main:/ stays with22 QA directories excluded. Exact release/live proof belongs to the new PR; physical Safari remains untested.

## Current automatic city (2026-11-23)

The [automatic-city round](play/game-auto-city/README.md) starts from published PR74 `1ba30cfb016ed6affaefe1a62ee6ae9d1678efd9`. Earned scenery now appears automatically from existing completed books and source prerequisites; the watercolor modules remain separate. The completion modal explicitly announces the added scenery and invites the player to the city after the unchanged full outro. Placement/inventory/top toolbar are removed; continuation is in the bottom dock. Click actors for dialogue and scenery for sources, close with top-right X, and use the top-right overview icon / top-left return snapshot. Six Awakening companions also have short fictional replies.

City v1 shape and v1/v2 reading backups remain; old placement IDs are metadata only, get is write-free, and disabled/corrupt city storage cannot hide earned scenery. Original reading/eligibility/art/SEO/Google and main:/ remain. Coherent auto-city-1 imports keep the new city store singleton; original collection/story singleton URLs stay. Twenty-one QA directories excluded. Exact Pages/live proof belongs to the new PR; physical Safari is untested.

## Current Four Truths outro order (2026-11-23)

The [outro-order fix](play/game-outro-order/README.md) starts from published PR73 `2720747323f4d3a05474bf0c2919ac5332810cb2`. The actual first completion now presents insight, Doubt, Mara and the Five Aggregates lake transition **before** the reward panel branches to city construction or the next station. Completion context keeps the original entry action separate, blocks ordinary navigation until an explicit continuation/skip, and resumes the pending tail after reload. Historical Five bookmarks (including0), seen scenes and ordinary review remain; the previous split-outro save may show its missing tail on map return.

Reading/store schema, original manuscripts/art, city modules, original site/SEO/Google remain. Cache entries use outro-order-1 while story/reset share the existing mara-1 store. Generated entry and legacy main:/ remain, with twenty QA directories excluded. Exact release/live proof belongs to the new PR; physical Safari is untested.

## Current modular city / NPC thoughts (2026-11-23)

Latest [modular-city round](play/game-modular-city/README.md) starts from published PR72 `6bb59a61d5d045b87102989532a55dc814eafa42`. The live city uses genuine watercolor grass/sprites and fixed placement slots. First-book completion reveals the free four-elements garden/lord; fourteen reading rewards are owned separately from placed modules. Tap/card-to-plus, native drag and automatic placement preserve strict reading eligibility and historical completions. Five round hindrances sway, full-body maskless Mara floats, the lord sweats, and screen-space inner voices are optional; reduced motion stops effects. One guardian plus six Awakening companions stays correct, with canonical sources preserved.

City v1 saves placement/thought IDs only; the new journey-save coordinator makes v2 reading+city backups, accepts old reading-only v1 with a fresh layout, and synchronizes both reset entries without touching original-site keys. Root readers only change their bridge cache query; story assets, original content, SEO/Google and eligibility remain. The generated game entry shares the versioned shell; legacy main:/ remains with nineteen excluded QA directories. Exact Pages/live proof belongs to the new PR. Physical Safari and freeform placement/walk-frame animations are untested/unimplemented as recorded; Notion update pending.

## Current Mara cameo after Doubt retreats (2026-11-23)

Latest [Mara/story round](play/game-mara-story/README.md) starts from published PR71 `71de5285bef079f515abcc44577eb50a4aa8cea3`. A transparent right-facing portrait follows the author's upper-right purple/gold character, removes the handheld orange mask and preserves the original forehead ornament, amber eyes and red-orange horns. The cameo follows Doubt's retreat, then the unchanged reading reward and Five Aggregates lake transition. The line is Mara's fictional inner thought, not an attainment score or scripture quotation.

The old retreat cutoff is deferred until the new final scene is accepted, allowing reload to resume Mara without forcing new scenes into already-finished historical saves. Replays remain read-only, reset shares story v1, and the original collection schema/eligibility/receipt/camera/CSS remain unchanged. Cache versions use mara-1; fourteen original HTML readers only update their bridge query. Eighteen QA directories are excluded from unchanged main:/ Pages. Exact release evidence belongs to the new PR; physical Safari is untested and Notion update pending.

## Current blue-celadon actions / Five Aggregates transition (2026-11-23)

Latest [cyan/actions round](play/game-cyan-aggregates/README.md) starts from published PR70 `0d44d7229195d60bf1781e55e88ab53b8d7fcc7f`. Game primary/current states use fresh light-cyan gradients with dark text, while deep translucent panels and artwork remain. After the unchanged first-book reward, the next-station map presents the author's short Four Truths → Five Aggregates lake line; the CTA enters the original reader only when eligible. Existing bookmarks/reviews skip the one-time story. Story v1 and author reset share one module instance; completion/store/camera semantics remain unchanged.

Game/nav/readers use coherent cache versions (`v=cyan-1`, reader `collectionStory=cyan-1`); each of fourteen original HTML readers only updates its collection-bridge script query, with every other byte protected. Original public reading/content/SEO/Google remain unchanged. Seventeen QA directories are excluded from unchanged main:/ Pages. Exact release evidence belongs to the new PR; physical Safari is untested, Notion update pending.

## Current dark panels / Doubt encounter (2026-11-23)

Latest [Doubt/story round](play/game-doubt-story/README.md) starts from published PR68 `44dce2f6624e568ff83d6cf79e675fe61a53c325`. Dark translucent panels unify game menus/dialogues without dimming original artwork; kitten portraits keep full ears. A provisional blue-gray Doubt cutout uses HTML question marks and a world-coordinate stage, based on the existing Anapana/Four Jhanas creature.

The original arrival leads into two short pre-book lines; actual first-book completion leads into two short reflections and the creature's retreat before existing reward/next-station UI. No attainment score or extra completion is introduced. A presentation receipt is issued only after the existing explicit reader finish succeeds; historical saves/URL flags do not alone trigger the story. First-book HTML only updates the bridge cache tag, with original content preserved. Author reset clears the receipt, optional replays are read-only, and the original prologue/eligibility/camera/store/SEO remain. Sixteen QA directories are excluded from unchanged main:/ Pages. Exact release proof belongs to this round's PR; physical Safari is untested.

## Current title prologue / author reset (2026-11-22)

Latest [prologue/reset round](play/game-prologue/README.md), from published PR67 `35d59e3bc41faed5fe7b0d22d1a0797398c6de59`, adds the author's exact three-paragraph upward crawl over the unchanged cat background before the centered title menu. Natural completion or one-tap/keyboard skip reveals the menu; returns to the map skip the film. Reduced motion has a static reading view.

Only `/game/?author=1` creates the temporary homepage reset button; plain `/game/` has no author reset control. Confirmation resets game completion/bookmarks, route/story presentation records and map-session settings; ordinary readers and unrelated storage remain untouched. The new story reset API shares one module instance with map/dialogue. Existing collection.reset now detects failed session cleanup and replaces stale recovery state, without changing the save schema or book eligibility. `AUTHOR_REVIEW_ENABLED` can disable the tool after review; it is not authentication. Fifteen QA directories are excluded from unchanged main:/ Pages; release proof belongs to the new PR's exact-SHA/live delivery. Physical Safari remains untested.

## Current city / authored arrival dialogue (2026-11-22)

Latest [city/story round](play/game-city-story/README.md), branch `feat/game-city-story` from published PR66 `be78106f6414ebf447eaedadd5c94883359be58e`, removes the harbor city badge and retains the fixed bottom city tab. Original-frame camera behavior stays unchanged. City artwork remains full color with local locked-feature clouds, and route-r3 extended rewards are presented separately from the SN35.245 allegory / SA1175 parallel.

New `play/story/` owns the author's first arrival scene, transparent provisional kitten portrait, translatable UI and isolated seen-scene storage. Fresh players see the top-overlay conversation once; existing players can replay through map tools without resetting reading progress. Later story/enemy/ending writing remains pending. Original books/site/SEO and strict fourteen-book eligibility are preserved. Fourteen QA directories are excluded from main:/ Pages; exact merge-SHA release evidence is recorded in the new PR. Real Safari is untested.

## Current original-frame camera and harbor badge (2026-11-22)

Author's three-screen follow-up replaces the outer-ocean layout: [original-frame handoff](play/game-original-frame/README.md). Exploration covers the readable area with the original1600×900 map and clamps its edges; only the dock-covered strip has a blue backing. Overview fits the original image with neutral matte letterboxing and retains return snapshots. The pasted half-city scene becomes a compact port-side city UI badge. Original art/data/progress and Pages main:/ are unchanged; thirteen QA directories are excluded from deployment. Exact release status belongs to the new PR's Pages/live evidence; physical Safari is untested.

## Current outer ocean and overview return (2026-11-22)

Latest game follow-up: [outer ocean / overview handoff](play/game-ocean-overview/README.md). Original 1600×900 geography and all anchors remain unchanged, with an outer-sea display frame and camera-safe dock inset. Overview fits the enlarged frame and offers a visible return arrow restoring the previous camera; old camera/session and reading progress remain compatible. Twelve QA evidence directories are excluded from Pages only. Exact publication status is recorded by the new PR's merge-SHA Pages/live checks; physical Safari remains untested.

## Current full-window map and bottom overlay (2026-11-22)

Latest follow-up to PR61: [full-window/dock handoff](play/game-fullscreen-dock/README.md), branch `feat/game-fullscreen-dock` from `ab311d9a2e030cf7e608e3bd9bc83a006445532e`. This supersedes the earlier separated top HUD/bottom navigation layout. Map fills the entire usable viewport; all common controls share a translucent single bottom row with local horizontal scrolling/arrows at narrow widths. Title is centered; an actual miniature castle is half clipped by the west world boundary at the harbor. A reproduced single-touch capture hand-off cancellation on labels is fixed in camera.js. Store/eligibility/reader content and the world source graph stay unchanged. Eleven QA directories are excluded from Pages, whose source remains main:/. Actual validation/screenshots: [evidence](previews/game-fullscreen-dock/README.md). Exact merge/Pages/live status belongs to the new PR release record; real Safari is untested.

## Current game immersion and shared progression (2026-11-22)

Latest game implementation: [immersion handoff](play/game-immersion/README.md), branch `feat/game-immersion-sequential`, from published PR60 merge `7e39f04a383ab98d3b747365ea3e513ad7140a0e`. This supersedes older free-selection / arbitrary-bookmark / player review-all descriptions below; those sections retain historical design and test evidence. The original fourteen public book URLs remain free.

`/game/` uses the author's unchanged 2752×1536 cat-cover JPEG, HTML title/buttons, then an immersive map/city/shelf shell. `play/worldmap-v4/index.html` is the source for `scripts/build-game-entry.py`; root-relative module imports replace the old `<base>` approach. Shared `route/eligibility.js` governs every game entry and completion write: first unfinished only, completed-book review only, historical non-sequential completions retained. Future bookmarks remain stored without unlocking or changing the mainline. Shelf reviews return to the shelf without rewards. Completion feedback goes back to the map and focuses the next station before opening a book.

All world layers share one 1600×900 camera transform with drag/pinch, visible controls, readable labels and session camera persistence. The harbor city marker and fixed city tab share the same page. Full「念-守門人」labels and canonical city correspondences remain. Settings hold backups and secondary site/source navigation; developer art inspection is isolated from game storage. The new shell is never injected into public readers.

615 protected original files are byte-identical to the baseline. `_config.yml` now excludes ten game QA directories only; legacy Pages main:/, homepage, SEO, Google verification and original content remain. Five-size UI tests, native first-book completion/review, storage/eligibility/history models and camera gestures pass; real iPhone/iPad Safari remains untested. See [actual evidence](previews/game-immersion/README.md). Publication follows existing author authorization and a new PR; exact merge-SHA Pages/live evidence is recorded in that PR, not inferred from this implementation status. Notion is unavailable; [pending note](play/game-immersion/PENDING_NOTION.md) is provided.

## Public game entry release (2026-11-22)

The author explicitly authorized this round's publication at `https://sutra-zen.github.io/game/`, superseding the earlier game-preview-only restrictions. `release/game-first-playable` starts from reviewed prototype `a2b3225`, which already contains current main `b9a0dad2`; [release PR60](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/60) targets main while retaining the prototype review history. The PR's delivery record must confirm the actual merge SHA, Pages result and live checks before the public URL is claimed available.

`game/index.html` mounts the existing worldmap shell using an explicit base URL; `scripts/build-game-entry.py` keeps the intentional title/base/brand/badge differences reproducible. Runtime, book data, images, saved book IDs and storage keys remain shared. The opt-in reader bridge accepts only the existing worldmap return, the new `game` return, or the default collection shelf. City, shelf and source return links lead to `/game/`; standalone original books retain their interface. The public trial is deliberately noindex, with the existing fifteen-page SEO/Google files preserved.

Sea-map labels are 「安那般那與止觀竹林」 and 「六念燈塔」. The city audience scene places the crowned moustached/goateed lord forward by the plaza, with black-white/calico messengers and an open cream scroll. Editable labels read 「地水火風四大廣場」「止・觀使者」「如實消息・涅槃」; the message leader uses the scroll's image-relative center. Scroll and facial hair are story artwork, not additions to the canonical allegory.

`_config.yml` preserves legacy main:/ Pages publishing and only excludes nine game QA evidence directories from its artifact; all Git history, older preview URLs, original documents, book images and source PDFs remain. The source-size estimate falls from about957MB to775MB before this round's small assets. See `docs/play/game-release/` for the runtime asset manifest and limitations, and `docs/previews/play-game-release/` on GitHub for actual checks/screenshots. Real iPhone/iPad Safari remains untested unless a later record says otherwise.

## Current status and deployment (verified 2026-11-19)

The owner renamed `rooneyflower-star/sutrazen-map` to `Sutra-Zen/sutra-zen.github.io`; GitHub repository ID 1441581789 and commit history are unchanged. Baseline main `2ec341a6ffa1a4f0108183da980e9af85c55bd31` includes all fourteen released books and the latest Anapana scripture/comic-focus corrections. Older dated preview restrictions below describe historical work; use the newest HANDOFF entry and the current user's authorization.

GitHub Pages API confirms `build_type: legacy`, source `main` at `/`, `cname: null`, HTTPS enforced, and https://sutra-zen.github.io/ as the production entry. GitHub manages the `dynamic/pages/pages-build-deployment` workflow; there is no tracked custom Actions release workflow or application build requirement. Preserve this branch-source method. Implement from latest main on a branch, open a PR against main, merge only when authorized, verify the exact merge SHA's successful Pages build, and test the current domain. A pushed commit or a successful local test alone does not prove live availability.

Website files use relative paths and work from `/`; do not prepend the old project path. The cloud mount `/workspace/sutrazen-map` is intentionally retained to avoid breaking existing local paths. `origin` now points to `https://github.com/Sutra-Zen/sutra-zen.github.io.git`. Local testing: from the repository root run `python3 -m http.server 8765 --bind 127.0.0.1`, then open `http://127.0.0.1:8765/`. For an existing check script with its own port, use that port or set `SUTRAZEN_TEST_URL` to the served repository root URL.

Original author-supplied handoff documents, manifests, screenshots and historical report hashes are archival inputs; old names within them are retained. Maintained guide/test instructions and pending release notes use the new URLs. Each release still needs a fixed-merge-SHA ZIP backup and Notion update or an explicit pending note if tools are unavailable.

## Repository structure (verified 2026-11-19)

- `index.html` — 修道地圖、十四本書架及影片入口；`shelf.css` — 書架樣式。
- `four-truths/` — 01 四聖諦。
- `five-aggregates/` — 02 五陰。
- `six-senses/` — 03 六處。
- `twelve-links/` — 04 十二因緣。
- `eightfold-path/` — 05 八正道與十善業道。
- `four-fruits-ten-fetters/` — 06 四向四果與十結。
- `four-purities-six-recollections/` — 07 四不壞淨與六念。
- `mindfulness/` — 08 四念處與四顛倒。
- `right-effort/` — 09 四正勤。
- `anapana/` — 10 安那般那與止觀。
- `iddhipada/` — 11 四如意足。
- `four-jhanas/` — 12 四禪。
- `five-roots-powers/` — 13 五根五力。
- `seven-factors/` — 14 七覺支。
- 各目錄 `index.html` 是導讀，`book/` 是既有閱讀器；圖片、來源與分鏡依各書原有慣例保留。
- 根目錄 `reader-controls.css`、`reader-restart.js`、`picture-panel-focus.js/css` 為共用操作。
- `docs/` — 交接、原稿與驗證；`scripts/` — 各書建置及檢查；`downloads/` — 既有離線包。

The twelve-link reader is implemented in twelve-links/ and preserves 77 pages: 18 narrative scenes plus an afterword. The author approved publication on 2026-11-14. Verify the corresponding GitHub Pages deployment before claiming live availability.

## Independent city preview (2026-11-22, not published)

`/play/city/` now owns the complete six-gate city scene. Opted-in preview headers share `play/navigation.js/css`: sea map, original mind map, castle icon + city, shelf. The city keeps a primary continue-reading action, a sea-map return, image-relative editable labels, feature explanations and original-book rereading. `?review=all` shows an explicitly marked full-art review without changing saved progress; default entry reads the real collection. Old `visual-v2/?view=city` entries redirect here and retain a valid review parameter. The small harbor-city illustration remains future artwork, not an additional map button in this round.

The new crowned lord concept adds an eight-shaped moustache while retaining the chin beard; black-white and calico messengers remain separate. Native art is1672×941, not4K or fully separated animation layers. Completion dialogs show only a compact reward feature with “continue next book” primary and “see city” secondary; they no longer embed the full city. The misleading harbor/eightfold-station diagonal follows the coastal road. A separate geographic-only path connects Four Jhanas → Iddhipada → harbor, without changing the original46 source relations or route progression. Details, limitations and screenshots: `docs/play/city-entry/` and `docs/previews/play-city-entry/`.

## World landscape map-v4 and route-r3 (2026-11-22, not published)

The current draft adds `/play/worldmap-v4/`: a shared1600×900 two-row/five-column landscape, fog without map locks, editable labels, original relation overlays and route-r3 recommendations. All fourteen existing readers remain supported; collection completion IDs are the sole source for map/shelf/city rewards. The optional `collectionReturn=worldmap-v4` integration returns only this new entry to real city feedback; default collection and standalone readers retain their behavior. New cat city art has the crowned short-bearded orange lord, black-white/calico messengers and an independent wooden Dharma dock. See `docs/play/worldmap-v4/README.md` and `docs/previews/play-worldmap-v4/`. The3840×2160 exports are browser renders, while the native illustration remains1672×941; full native4K/layered art and the complete ending remain pending. DraftPR59 is still against the prototype branch, with no main merge/deployment authorized; latest main remains `b9a0dad2`.

## Art-direction comparison preview (2026-11-21, not published)

The existing `preview/journey-visual-v2` draft now includes original-watercolor / terrain / fantasy-world map comparisons, a new no-grid top-down six-gate city and bound-book collection covers. Only proposal visuals change; source graph, collection/journey storage, fourteen reader files and production site are unchanged from `dedc066`. See `docs/play/visual-v2/ART-DIRECTIONS.md` and `docs/previews/play-art-directions/`. Main remains `b9a0dad2`; no merge or publication is authorized.

## Collection and continent preview (2026-11-21, not published)

`preview/journey-visual-v2` now includes a connected bottom continent with topic mountains and a shelf for collecting fourteen books. An independent `sutrazen.play.collection.v1` store and opt-in reader module support explicit end-of-book completion across all fourteen originals; each book HTML only adds the module, preserving standalone behavior. The first-three-book journey remains separate. See `docs/play/collection/README.md` and newest HANDOFF for actual1192-step verification, art limitations and local entry routes. PR59 is a draft against the prototype branch, with no main merge or public deployment authorized.

## Picture-book journey prototype (2026-11-21, not published)

Branch `feat/picture-book-journey-v1` adds an isolated `/play/` prototype for the first three original books, opt-in reader progress and a six-gate SN35.245 castle sketch. It does not replace the map, promote itself from the homepage or change Pages. No merge/deployment is authorized for this task. Run a local root HTTP server and open `/play/`; see `docs/play/README.md` for implementation boundaries, source verification, provisional character art, save schema and validation. The proposed production URL is not evidence of public availability.

## Visual and reading experience
- Picture-book visual language: gentle hand-drawn children's illustration, recurring kitten character where appropriate, 16:9 artwork.
- Prefer concise, accurate Traditional Chinese on illustrations; narration and textual content should be faithful to cited Buddhist texts.
- Navigation and layout should remain consistent across books, particularly portrait/landscape arrangements and touch controls on iPad.
- Before making a shared component, compare the actual behavior of existing books. Existing books may not yet use one common implementation.

## Collaboration model
1. ChatGPT and the author finalize research, storyboard, narration, artwork, and functional requirements.
2. Approved decisions are summarized in docs/HANDOFF.md.
3. Codex reads AGENTS.md, docs/PROJECT.md, docs/HANDOFF.md and the real codebase.
4. Codex implements a limited change and tests it, reporting what is verified versus pending.
5. The author reviews on iPad; only then proceed with any explicitly approved production publication.

## Important distinction
This repository does not necessarily contain every asset or HTML draft discussed in ChatGPT. If a required draft is absent, ask the author to supply it; do not fabricate missing content.

## Twelve-link release approval (2026-11-14)
The author reviewed two preview revisions and explicitly requested publication. The approved implementation includes native guide/book pages, original artwork, corrected scripture navigation and keyboard behavior, refined birth/name-and-form endpoints and the Four Noble Truths-style YouTube preview. See docs/HANDOFF.md for test coverage and remaining limitations.

## Eightfold Path release approval (2026-11-14)
Implemented on `feat/eightfold-path-preview` from main `0236fca`, incorporating handoff `e121f3c`. Shelf #05 and the existing 八正道 map dialog link to the guide/reader in this branch. The four released books and shared guide styles remain unchanged. The author explicitly authorized direct publication of this version on 2026-11-14. PR #11 targets main; verify its merge commit and corresponding Pages deployment before claiming live availability. See docs/eightfold-path/verification.md for source checks, pairing choices and separate editorial suggestions.

## Image overlays and panel focus release approval (2026-11-14)
Branch `fix/picture-book-overlays` starts from published main `51d6572`. Eightfold Path uses independent image-space topic overlays stored in each storyboard scene's `presentation`. Six Senses adds focus to its six quad scenes; Five Aggregates uses the actual three-panel illustration. The author explicitly authorized direct publication of this correction via PR #12; verify the merge commit and Pages deployment before claiming live availability. See the newest HANDOFF and `docs/previews/picture-book-overlays/README.md`.

## Reader labels and open scripture (2026-11-14)
`fix/reader-labels-and-scripture` starts from main `f01ffa8`. Six Senses eighteen-realm labels align to measured image-window columns; Eightfold Path removes the mistaken ten-evil prefix from 心不定 and the redundant 正業 heading in the wholesome quad. SA771 keeps the verified transcription with a four-line whitespace-only display variant. The 13 original scenes/110 subtitles remain, with a separate afterword at page111 saying interpretation follows the original scriptures. Scripture sections in all five guides show their existing text directly. Publication follows the author's instruction to inspect this ongoing book work on the live site; confirm the new PR merge and Pages run.

## Shared reader touch controls
All five readers load root `reader-controls.css`; future readers must include it too. Navigation buttons use `touch-action: manipulation` in both orientations, preserving pinch zoom and scrolling. AGENTS.md records this as a production requirement.

## Book 06 preview (2026-11-14)

`feat/four-fruits-ten-fetters-preview` starts from main `bc29ec6`. It adds `four-fruits-ten-fetters/` and `four-fruits-ten-fetters/book/`, importing only the handoff folder from `content/four-fruits-ten-fetters-handoff` at `d82957317cd6733553c97149ebb49d1bd7bd7bad`; original images come from the author's uploaded ZIP and match all manifest hashes. The preview has 11 scenes / 74 subtitle pages, 15 scripture cue states and no image-space overlays. Shelf #06 and the existing 四向四果 map dialog are connected in this branch. All five published books, common CSS and Pages settings remain unchanged. This book is **for review only**: do not merge or publish without the author's next instruction. See the latest HANDOFF and `docs/previews/four-fruits-ten-fetters/README.md` for preview access and device-test limits.

## Book 07 release (2026-11-15)

`four-purities-six-recollections/` adds the seventh guide and reader from main `31ebc8679723ab9908f771436bc0563cc4b04270`, based on the author's ZIP. Eight original illustrations, 93 subtitle pages, a same-image closing page, and an editorial afterword make 95 pages. Six chapter labels and the two-line ending use the handoff's actual-image percentage coordinates; all original assets and six existing books remain unchanged. Uses shared guide styles, reader controls and last-page restart. The author explicitly authorized direct publication in this task. Verify the actual merge commit and successful Pages run before claiming it is live.

## Author corrections (2026-11-15)

Book 07 image assignments were confirmed reversed by the author: S06 uses IMG_0400.jpeg (sangha, deer/elephant/field), S07 uses IMG_0401.jpeg (white protective hull). Runtime assignments are recorded separately from the original handoff. All seven books' final sentence now ends「走入經藏的起點」, without「溫柔」. Book 07's requested explanatory paragraph was removed; scripture cards and original story content remain.

## Book 08: 四念處與四顛倒 (2026-11-15)

`mindfulness/` and `mindfulness/book/` implement the author's complete four-package v3 handoff in `docs/mindfulness/`: 25 scenes, 92 actual narration paragraphs, 18 scripture records and 27 paragraph mappings. Shelf #08 and the existing 四念處／四顛倒 map dialogs are connected; eight books are now readable and six remain locked. All seven existing books, shared styles/scripts and Pages configuration remain unchanged from main `24983232d11bc9e775641bf444bcbe59055fe1ad`.

The initial 25-page whole-scene reader was replaced at the author's request with the established book 06/07 caption-above / full-image / scripture-below layout. The complete 92 narration paragraphs are paginated into 109 caption pages, followed by the existing summary and a new scripture-basis afterword (111 pages total). Menu, page counter, scripture dialog, portrait/landscape controls and restart follow book 07. Image overlays keep the original top-left percentages, including when enlarging an image. Source cards now use the same icons, Chinese scripture/translation and annotation/Pali buttons, edition/translator/provider labels and directly visible excerpts as existing books. Seven official source files were read and hash-verified; original video transcriptions remain unchanged and differences are recorded separately. Four polished body/feeling/mind/dhamma summaries are integrated into the guide. Full assets, PDF and reference frames remain. Publication authorization from package04 persists; verify merge SHA, Pages success and public files before claiming the correction is live.

The MA98 source card now groups 11 source-verified excerpts under body, feeling, mind and dhamma, including six elements, corpse contemplation, the detailed feeling categories, inner/outer contemplation and five hindrances. MA98/MA102 annotation links use the author's exact deep anchors. The public source-frame card was removed at the author's request; frames remain in the repository and are described in the pending Notion note. The reader and other books are unchanged.

## Book 09: 四正勤 (2026-11-15)

`right-effort/` and `right-effort/book/` add the ninth guide and reader from the author's two ZIPs, verified against all 33 manifest entries. Eleven scenes contain 80 full narration paragraphs plus the original closing text card, producing 81 pages. The existing book 08 controls, scripture dialog, source-card UI, image enlargement and restart are reused. The author's latest correction restores the standard caption-above / complete-artwork / scripture-below arrangement in both orientations, superseding the old handoff's below-image narration instruction. Shelf09 and the existing 四正勤 map dialog are connected, with the original video RqWhPhhP8eY. Source names, actual-image overlays and scene-specific scripture switches follow the intact handoff. Original eight books and shared files remain unchanged. The author explicitly authorized publication; verify merge SHA, Pages success, public files and a fixed-SHA full ZIP at delivery. Source differences remain separate from the original narration/quotes.

At the author's follow-up request, S03's four-panel and S07's six-panel comics use the existing shared picture-panel-focus.js/css. Paragraph-to-panel mapping and measured image-space boundaries live in right-effort/book/panel-focus-data.js. Noncurrent panels receive the same 76% dimming as older books; overview/closing paragraphs show the entire image. Enlarged images and orientation changes retain the focus. Original artwork, all 81 pages and S10's separate 60% summary shade remain unchanged.

## Book 10 review implementation — 2026-11-16

`feat/anapana-review` starts from latest main `0034db754a478bbce76c79b0dbe7479822dfee76`. `anapana/` adds the guide and `anapana/book/` the existing caption-above / complete-artwork / scripture-below reader. The two complementary author ZIPs are intact under `docs/anapana/`: 11 original illustrations, 12 scenes, 118 unchanged narration paragraphs, 41 video-transcribed quotes and 12 image-relative overlays. There are 119 reader pages including the selectable S12 summary. Shelf10 and the existing 安那般那與止觀 map node are connected only in the review branch; all nine previous books, shared assets and Pages settings remain unchanged. S10 switches its three small labels outside the image below an actual displayed width of600px; enlargement retains image/label alignment. Guide source cards distinguish Āgama/MN118 from later commentarial material. See the newest HANDOFF, `docs/anapana/REVIEW_TODO.md` and `docs/previews/anapana/README.md`.

**Publication authorized 2026-11-16:** after receiving the review implementation, the author explicitly requested direct publication. This supersedes the earlier review-only restriction. Publish via PR #28, verify the actual merge SHA and Pages build/public files, and provide a fixed-SHA full ZIP. See the newest HANDOFF and final PR verification; do not infer deployment from the earlier preview checks.

## Book 11: 四如意足 — review only (2026-11-16)

`feat/iddhipada-review` starts from main `140f62221726485916f3992d8ea6f5782e7507b5`. `iddhipada/` and `iddhipada/book/` implement the author's two complete ZIPs, intact under `docs/iddhipada/`: 9 scenes, 81 timed narration paragraphs, 11 scripture cards, 13 image-relative overlays and 9 formal images. One editorial afterword makes82 reader pages. Uses the current Anapana reader and source-card design, shared touch controls/restart, full-image enlargement and scene navigation. Shelf11 and the existing 四如意足 map dialog are connected in this review branch only; all ten previous books/shared files/Pages settings remain unchanged. No merge or public deployment is authorized. Preview/PDF/screenshots: `docs/previews/iddhipada/README.md`; source and timing review: `docs/iddhipada/REVIEW_TODO.md`.

**Publication authorized 2026-11-16:** the author subsequently requested「直接發布吧」. This supersedes the preceding book11 review-only restriction. Publish the reviewed implementation through PR #34, remove public noindex/preview markers and retain all original content. Verify the actual merge SHA, matching successful Pages build, public files and a fixed-merge-SHA full ZIP; final evidence belongs in PR #34.

## Book 11 source copy cleanup (2026-11-17)

Following publication via PR #34 (main97dc5fb), the author's correction replaces S08's public video-transcribed quote with the verified SN51.11 Zhuang translation and removes its editorial explanation. Three displayed paraphrases no longer refer to internal Q03 IDs. Original handoff files stay intact; reader-edits.json drives both runtime data and the review PDF. Narration, page counts, mappings and artwork remain unchanged. See the newest HANDOFF for release verification and the pending Notion note.

## Book12: 四禪 — review implementation (2026-11-18)

`feat/four-jhanas-review` starts from mainc4e6670. `four-jhanas/` and `four-jhanas/book/` add the guide and existing Anapana caption/art/scripture UI. The intact handoff in docs/four-jhanas contains10 scenes,130 timed subtitle cues,8 quote cards and11 original images including credits. Two added editorial/credits pages make132 pages; the menu stays10 scenes. Shelf12 and the existing 四禪 map node are connected in this branch. Seven image-space overlays, four-column panel focus, selectable summary table, enlargement, scripture/source navigation and shared restart are retained. The corrected S08/S09 files and SHA-256 are verified. All11 existing books/shared files/Pages configuration remain unchanged. New-book publication is not authorized; do not merge or deploy without a subsequent publication request. Preview/PDF/screenshots: docs/previews/four-jhanas/README.md; source details: docs/four-jhanas/REVIEW.md.

**Publication authorized 2026-11-18:** the author explicitly requested「直接發佈吧」after delivery. This supersedes book12's earlier review-only restriction. Publish the reviewed implementation via PR #36, remove public noindex/preview markers, and verify the merge SHA, matching Pages build/public files and full fixed-SHA ZIP. The original ten scenes,130 captions,eight quote cards and previous eleven books stay unchanged. Final release evidence belongs in PR #36.

## Book12: remove credits page (2026-11-18)

At the author's request, the standalone credits screenshot page is removed from the published reader and review PDF. The130 original timed captions now lead straight to the editorial afterword:131 reader pages,10 menu scenes; PDF24 pages. Guide scripture sources and all original handoff files remain. The generator reflects the removal, and old132-page links/session positions clamp to the current final page. See newest HANDOFF and docs/previews/four-jhanas-ending for scoped verification.

## Reader corrections: 四禪 / 安那般那 (2026-11-18)

The author requested maintenance of the published readers. Four Jhanas S10 keeps its original comparison artwork and scripture, removes the duplicate HTML/dialog table and updates the PDF; S05瞋恚 moves from y29% to17% above the face. Anapana S04–S07 use the unchanged shared panel-focus helper, with16 measured column rectangles and paragraph-specific focus. Intro/closing pages stay full frame; zoom/rotation follow the same focus. Both original page counts, timed narration, scripture data and all artwork remain. See newest HANDOFF and docs/previews/reading-focus for scoped340-page-state/80-zoom validation; physical Safari remains untested.

## Book11 comic focus (2026-11-18)

At the author's request, the published Iddhipada reader adds shared76% noncurrent-panel dimming to S01's four columns and S06's2x2 deviations. S08 remains a full-frame overview because its narration discusses all four together. Focus is keyed by scene-local page offset, not the book's global paragraphNumber. Enlargement and rotation stay synchronized; the82-page data,81 timed paragraphs,11 scripture cards,13 overlays and all artwork/source text remain unchanged. Scoped115-page/40-zoom/35-noncomic checks and screenshots are in docs/previews/iddhipada-focus; physical Safari remains untested.

## Book13: 五根五力 review (2026-11-18)

`feat/five-roots-powers-review` starts from main2376c9c after the separate Anapana S08 focus release(PR40). The author's two ZIPs provide10 scenes,74 timed cues and11original PNGs; all are intact in docs/five-roots-powers. The new guide and current Anapana-style reader connect shelf13 and the existing map node in this branch only.74subtitle pages plus the original enlargeable sources image and editorial afterword make76pages. Five black overlays use the supplied top-left percentages; S03's five signs remain baked text. Five verified canonical source cards preserve the distinction from14video-transcribed Qcards. All12old books/shared files/Pages remain unchanged. New-book merge/deployment is not authorized; review PDF,380-page-state/25overlay-zoom/5credits-zoom checks and30screenshots are in docs/previews/five-roots-powers.

**Book13 publication authorized 2026-11-18:** the author explicitly requested「可以直接發佈五根五力」. This supersedes the preceding review-only restriction. Publish the validated implementation through PR41, remove noindex/review cache markers and preserve all content, artwork and previous12books. Verify the merged SHA, matching successful Pages build/public files and fixed-SHA full ZIP, with final evidence in PR41.

## Book14: 七覺支 review (2026-11-18)

`feat/seven-factors-review` starts from main99b1a1d. Two author ZIPs provide12story images,one source screenshot and36timed narration paragraphs. The reader keeps12image pages, with within-page cue controls so narration/scripture/S11focus switch together; existing portrait-bottom/landscape-side page controls remain.14overlays use center percentages and image-height font sizes; S08/S09 stay distinct; S12baked labels are not duplicated. Five canonical source cards and a29-file offline ZIP are added only for this book. Actual main had no downloader; new guide download button uses existing source styles.180online/180downloaded-extracted-local-HTTP-with-external-origins-blocked cue states,120zoomed labels and13legacy reader regressions passed. file:// is blocked by managed Chromium and not verified; physical Safari likewise untested. New book is review-only; do not merge/deploy without new authorization. See docs/previews/seven-factors for12page PDF/37screenshots/download and docs/seven-factors/REVIEW.md.

**Book14 publication authorized 2026-11-18:** the author explicitly requested「可直接發佈」after review delivery. This overrides the preceding review-only restriction. Publish the approved12page/36cue implementation through PR43, remove noindex/review cache markers, rebuild the same-content offline ZIP, and verify matching Pages commit/public files/download plus a fixed-SHA full backup. Physical Safari/file:// restrictions remain; do not imply those have been tested.

## Seven Factors continuous reading fix (2026-11-18)

The original36cues were intact, but main navigation advanced image pages and skipped within-scene narration unless the reader used separate cue controls. Main buttons, keyboard and swipes now traverse all36cues before changing the12images; the separate cue toolbar is removed and the shared restart only triggers at cue36. Guide download/source-screenshot links are removed at the author's request; canonical source cards remain. New main-control forward/reverse/offline regression covers the complete reading path. See newest HANDOFF and docs/previews/seven-sequence/.


## All-reader map navigation and reading bands (2026-11-20)

All fourteen readers now keep the same source/map pair, with a direct root map action in both orientations, and use「本頁經文」for their scripture dialog. Shared reader-controls.css reserves the correct actual scene gutter. The original four readers and Eightfold Path plain scenes load reader-layout.js to preserve complete-image caption/art/scripture bands; text/Heart Sutra/afterword pages and original scene data remain. See the newest HANDOFF and docs/previews/reader-navigation for local and publication verification; the author explicitly authorized publication of this correction.

## Practice-map resource cards (2026-11-21)

All 32 clickable map dialogs use the approved three-card presentation: guide / picture book / video, with lavender / blue / coral backgrounds. Thirty topic/subtopic nodes link to the existing fourteen guides/readers and original videos. The two broad overview nodes direct to the existing shelf/video sections with explicit selection wording. Keep concise explanations intact and use map-topic-resources.css for future nodes. Publication was explicitly authorized by the author; verification and release evidence belong in the latest HANDOFF entry and PR.

## Website SEO and ownership file (2026-11-21-r2)

The 15 home/guide pages use the approved r2 titles, descriptions and canonical URLs from docs/seo/seo_pages.json. scripts/build-seo.py manages metadata/sitemap/robots and verifies the permanent root Google file googlee0c995331ec518ae.html (original53bytes). Four existing guide generators apply scripts/site_seo.py at the end; other guides remain hand-maintained HTML. Details and per-page list: docs/seo/README.md. Reader content, metadata, artwork, controls, map32nodes, shelf14books and PR54 source correction remain. Pages still uses main:/.

The user explicitly authorized publishing this batch and the real verification file together in their final supplement. For this SEO batch, Notion, vidIQ, Search Console account actions and search-performance tracking belong to the original ChatGPT conversation. Codex installs and verifies the public files; no Google account verification or indexing outcome is implied.
