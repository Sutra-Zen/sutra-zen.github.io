# 下一位 AI：SutraZen 讀經與遊戲維護起手指令

請接手同一個 SutraZen 專案；不要重新建立網站、讀本、遊戲或來源系統。實際 repo 是 <https://github.com/Sutra-Zen/sutra-zen.github.io>，正式站是 <https://sutra-zen.github.io/>；本機可能仍掛在 `/workspace/sutrazen-map`，不是正式URL的一部分。

本交接在功能正式發布後提交GitHub。今天PR191～202工作已完成，請依作者新的回饋接續維護，不要重做十四本或讀經系統。最後產品PR202 merge `e57e7ebc6a56fca0d629135ab53f7e79889a2eb0`，Pages49005670108成功、280正常TLS與三北境視角／真進港下船通過；見 `docs/sea-water/releases/202/release-proof.json`。讀經功能最新PR199，資料 `reader-53bf595caff15780`，殼 `sutra-reader-20261212-2`；其274TLS／四語讀經及專頁各4實際流程通過。D19／E功能通過加視覺finding為歷史快照，F已保留海口遮蔽，現在18遮罩／36節點。作者已授權本輪直接發布；後續依目前具體指示及既有授權完成必要實作／測試，不需重問同一授權。

先做以下讀取與確認，再執行作者的新任務：

1. 讀根 `AGENTS.md`、`docs/PROJECT.md`、`docs/HANDOFF.md`、`docs/GAME_ANTIGRAVITY_HANDOFF.md`、`docs/DAILY_HANDOFF_2026-12-12.md`、`docs/game-playtest/README.md`。查 `git remote -v`、目前分支、`git status --short`、最新main／PR及正式路由，保留其他人的現有變更。文件記設計，實碼／驗證過的正式站才是功能證據。
2. 再讀 `docs/MULTILINGUAL_BOOKS_HANDOFF.md`、`docs/reader/COVERAGE.md`、`docs/reader/coverage.json`、`scripts/build-sutra-reader.py`、`sutra-reader/data/index.json`，看現行讀經UI、入口、storage及離線實作。若私有原始規格仍在，讀 `/workspace/artifacts/sutra-reader-20261212/SutraZen_Reader_Codex.md`；新環境缺私有artifact時，不要宣稱讀過。
3. 查作者本次具體指示，實作必要內容、適當測試並依其授權交付。不要因歷史手冊「第14本未開始」回頭重做：14冊四語寬版已完成，最後《七覺支》在PR192發布。

已核定且要保持的行為：

- 原十四冊圖文、原圖、原生生成檔、候選與provenance保留，不刪／改名舊資產，不對既有圖降解析度或有損重壓。新圖用獨立檔名，實際原生和交付尺寸如實記錄。七覺支交付JPEG及其他PNG各自照provenance，不概括成全部原生2612或全部無損。
- 四念處遙控器實際是 `mindfulness/book/images/wide/S03-wide-remote-v2.png`；remote-v3候選因按鍵方向錯誤被作者否決，保留 `rejected-not-used`，不要重新載入或說已接受。
- 純粹讀經14主題封面亦使用各書目前核定寬景；共用 `guide-book-assets.json`／`scripts/build-guide-book-assets.cjs` 從真正renderer／i18n擷取圖片路徑與query、尺寸／SHA，不能恢復舊窄封面或重畫。B批指南也沿用同manifest。
- 十四讀本故事圖片只載已核定寬圖，舊窄圖只是保留的來源／幾何鍵，不能用作先載可見圖或故障回退。當前token＋decode才顯示，慢網路／失敗有四語重試。
- 共用經文在底部、自然高度最多三實際行可捲讀；全文視窗原節點與焦點不能每影格重建。四禪／五根五力／七覺支明定固定側中央實心前後鍵。字幕可切，特殊文字頁／片尾保持可讀；實際畫面不裁圖、不任意縮字。
- 主遊戲保持同源reader／city／shelf與同一music owner／audio/world。進書未按Next前就是故事音樂，回圖恢復探索；尊重音樂偏好與瀏覽器政策。結尾原13段／3圖，decode＋可見兩幀後計時，完整播完才翻，失敗重試，不提供跳過當段。
- 古圖是32點；唯一 `faith-root-power` 保留，重複 `faculties_overview` 去掉，透明紙外無白框。原座標、閱讀資格與當前位置沿用。平原屋頂阻擋、真道路可走，王都真木橋完整腳掌可走。
- 四語為 `zh-Hant`／`zh-Hans`／`en`／`ja`，`zh-TW`／`zh-CN`要正常映射。沿遊戲偏好與同源父偏好，storage失效也可同頁用；換語不重建世界／音樂、不重設劇情或書籤。
- 故事以現行 `play/story/handoff.js` 的78事件為基準。`play/story/dialogue-place-updates.json`是精確49欄更新，raw `dialogue.json`保持。主線對話ID／動作／來源／順序、通知與結局旗標不改；普通章節完整退場→獨立通知→自由地圖，下一書須玩家選擇。
- 片尾SA262主平行是SN22.90，SN12.15只是明示相關巴利句；不可冒稱全篇平行。城池SN35.245、原英日來源署名／授權保持。

純粹讀經的來源維護規則：

- 只有現有十四主題，沿 `play/collection/catalog.js` 的順序／圖像，不加第15「無常」。純讀經不可觸發地圖、劇情、怪獸、通關、繪本已讀或寫入遊戲進度；閱讀prefs／定位使用帶版本獨立key。回封面不重播片頭。
- 十三指南以 `scripture-bilingual/guide-map.json`、`scripture-bilingual/data/{uid}.json`、原來源卡與既有建置程式為準。四聖諦另看 `four-truths/bilingual/{sn56.21,mn28,sn56.11}.json`、`four-truths/bilingual/source-research.json`、`scripts/build-four-truths-bilingual.py`、`docs/four-truths-bilingual/README.md`。
- 原96來源卡合併為91條目（含延伸）；69份完整中英、74份原漢譯／延伸、69份官方現代日譯共212份是A批資料版本 `reader-4e9035b23d42e6a2` 的基準。以目前 `docs/reader/coverage.json` 的版本及實碼重新核對；後續若更新，不能死守舊數字。
- 執行 `python3 -B scripts/build-sutra-reader.py` 從本地抽取，`--check`核對同步；另執行 `python3 -B scripts/check-sutra-reader-corpus.py` 做獨立原來源逐字／關係／來源去向／日譯與ruby核對（`--output PATH`可存JSON）；建置依賴見 `scripts/requirements-sutra-reader.txt`。原開發環境使用 `PYTHONPATH=/tmp/sutra-reader-python`，新環境依requirements另裝，不倚賴此私有臨時路徑。不要手抄第二套經文，不在執行時跨站抓經。
- 保留全部原字元、標點、省略、單邊缺段、原段ID、題記與其插入位置、來源URL、譯者、授權、同經／平行／部分／相關／無核實關係與證據。相近主題不自動配成平行。多卡同經共用正文、合併入口且保留原卡。
- SA46／SN22.79兩部文本各有獨立位置，首次切換從篇首，不按序號對齊；SA55／原SN22.48入口合併但來源關係保留；DN2不造阿含版；SA322是只有2段阿含節錄，none不代表已證明沒有平行。
- 四聖諦5卡合併4入口、3中英資料；T251心經不造南傳平行。完整正文不得再把另一來源卡的同段節錄接到經末，其他精確引文放provenance。
- MN10保留59原units、18題記及32段明示DN22的英文補讀；每段 `enSourceUid`／`sourceNote`及全篇DN22連結、譯者／CC0保留，不能說是Sujato MN10原文，也不把DN22選段稱為DN22全文。
- 簡體僅是OpenCC0.1.7 `t2s`字形顯示，保留繁體可查；不得標成新核定翻譯。心經是經文，論書／研究論文是延伸資料；完整／節錄／僅來源逐篇如實標。
- 日文只採逐篇核實的官方現代日譯；本批關西69份全文的65份來自固定SC repo、4份SN46.51／52／53／55來自官方API固定快照。保留關西完整署名、©2023與CC BY-NC-ND3.0。原書字幕／SutraZen片句編譯不是完整經文；SAT供漢文核對，不能說是現代日文全譯。
- 南傳日譯已備與漢譯原典本身日譯待備分開，缺譯不默換語言；英文fallback明示。現有真實日英同段對齊0篇，不按段號／數量硬配；只有日後逐段核實的對齊才可提供日英對照。保留ruby原字與校訂讀音、純ja去rt後逐字相同。
- 阿含註解先找台大獅子吼四阿含各自正確路徑。巴利來源先查可核實繁中與譯者。網站403時查官方公開repo，區分內容核實與未成功訪站，不請作者代查能自行研究的資料。


指南B批與C批已發布狀態／後續重建注意：

- 作者要求14心智圖專頁用新核定全景封面、四語操作UI，並能進入各書完整四語網頁文字。新 `guide-reader.js`／`guide-reader.css`、`scripts/guide_reader.py`／`scripts/build-guide-reader.py` 及14guide HTML沿共用assets manifest，book入口帶所選 `lang`。
- 原中文指南分析、原典、來源卡及完整中英正文保持；四語化限實際已翻譯UI／入口，不冒稱中文研究分析已全部英日翻譯。各book原口白／四語正文／圖／時序不改。共享 `reader-layout.js`的三舊書字幕標籤修正和14book query更新須獨立驗證。
- 六處原內嵌封面是唯一舊圖：`docs/guide-assets/legacy-covers/six-senses-original.webp`，嚴格base64解碼得原180096bytes、960×640，SHA256 `1d0c366d964c80a29a0a2d372ad1a5eefab4802acf9d22061ebb5d7ccbacfeb5`；同目錄provenance記A源merge／HTML／dataURI SHA與精確locator。沒有重編碼／縮放／改色，不刪除它。
- 日後更新14guide HTML後仍須重建讀經索引與212文本的同一版本cohort；保留原經字句／ID／metadata，資料version改變不等於重譯。新舊報告保留各自來源hash，不把A全部case冒稱已在B重跑。
- A本地驗證42入口、25UI、8聚焦版面、57獨立、17真離線、14封面×四語56圖，僅涵蓋各自固定來源；B須有自己的產生同步、四語UI／真book入口與封面decode、原中文與canon保護、資料cohort及所需回歸。PR198 Pages與268TLS通過，但直接URL語言返回finding保留，不宣稱B整套公開UI通過；PR199 Pages48998688468／274TLS及四語讀經4案、專頁回程4案正式通過，見docs/reader/releases/199/release-proof.json。

測試與發布：

- 可重跑封面：`node scripts/build-guide-book-assets.cjs --check`；閱讀互動：`READER_ORIGIN=http://127.0.0.1:8000 node scripts/check-sutra-reader-ui.cjs`；入口：`node scripts/check-sutra-reader-entry.cjs`；離線：`node scripts/check-sutra-reader-offline.mjs`。故障注入只用loopback，不對正式站注入。詳見 `docs/reader/VALIDATION.md` 的環境變數與已知舊guard限制。
- 根據變更範圍執行語法／JSON／build同步、真實入口互動、手機直橫／iPad／desktop、適當storage／cache／故障測試與來源保護。讀經重要回歸含四語、三色／四字級、選文不誤翻、焦點、back／reload／重開、穩定段落定位、已／未快取離線、game-save與原書籤前後比較。不要用只有DOM存在或私有eval重設狀態代替真實操作證據。
- 使用現有module query與cache版本流程，維持可變audio/store/prefs/scene單例URL。版本只換query須留下精確前後recipe；不要把舊hash的案例報成新hash完整重跑。資料和index版本一致，避免新目錄混舊正文。
- 15頁SEO：`python3 -B scripts/build-seo.py --check`；reader metadata另管。永久保留根 `googlee0c995331ec518ae.html`，53bytes，SHA256 `05359eab14af74d4d9e757d4c4c179ee57c1c455986e09c0bebbdee637f86225`，不得重生／移動／改名／刪除。
- A新增讀經專用Service Worker控制 `/sutra-reader/`，不接管遊戲；讀經只寫 `sutrazen.reader.v1`。目前快取shell `sutrazen-reader-shell-sutra-reader-20261212-2`、正文 `sutrazen-reader-verified-texts-v1`、封面 `sutrazen-reader-covers-v1`，目錄另按data version保存。原專案只有manifest無SW；不能說此次只是沿用既有worker。已快取離線／未快取提示與重試、首次claim前多篇請求排隊、UID／version／SHA拒絕混版等PR197實際17案在docs/reader/evidence；PR199更新重試的現行套件20／20，見docs/game-playtest/evidence/reader-retry-offline.json。
- 依作者當次明示授權發布。正常分支／PR進main，managed legacy `main`／`/` Pages保持。核對exact head／merge、Pages run、正常TLS bytes／SHA與真公開入口操作，預期內容從exact merge取，不混進較新工作樹。沒有TLS略過／response替換來宣稱正式站成功。
- 保留原始失敗、根因範圍、方法修正與針對性重測，不追溯改寫為通過；已知音訊切來源取消必須精確分類，不能泛稱request failure都可忽略。
- Chromium尺寸／觸控／DPR、Linux WebKitGTK與合成生命週期不等同實體iPhone／iPad Safari、安裝PWA或原生App；實際未測就如實列出。私有 `/workspace/artifacts/...` 不是GitHub公開下載連結。
- 更新 `docs/HANDOFF.md` 與必要專項交接，清楚記修改檔、驗證、未驗證、確切發布狀態與下一步；不要覆蓋原美術／來源／驗證紀錄。

後續維護起手順序（本日工作已完成）：

1. 先同步main並讀AGENTS、PROJECT、本prompt、全日交接與實際程式；保留他人的未提交變更，不reset或刪圖。最後交付是文件與證據，不是新的產品改版。不要拿歷史「未完成」段落重做已完成內容。
2. F現行18個原生遮罩／36節點；海口 `fjord-sea-mouth` 保留原alpha，避免露出底層裁切岩壁與天空。D19是歷史快照，勿重新啟用海口遮罩。視覺alpha不是物理通行證；原圖／雪岸／船塢／浪與底海UV保持。E導航／地形／水域gates與F逐位元組相同。
3. E進港在原守門函式允許範圍內選較近點，仍避開港口建築。近港例減少57.3125圖面像素西偏，未證明作者精確截圖座標或全域最短；不要為直下放寬穿岸。共享導航細化須AG能力旗標，舊陸／海路保持。
4. 讀經與十四本／原典相對C的956個來源路徑、全日2,228個舊圖片Git blob都保持，見 `docs/releases/2026-12-12-final/asset-preservation.json`；六處舊內嵌封面另保存原位元組。全十四源窗112基準、額外22及3次focus時序診斷、provider12／快取閉包追加、試玩33、讀經R2全20及原25UI、guide新9返回各有自己的固定來源範圍，不相加為唯一案例數。
5. 以作者新回饋決定必要更動，按影響範圍測試，再依授權正常PR／managed Pages／exact merge正常TLS與實際公開操作驗證；最後更新全日／專項交接。保留所有原失敗及E視覺finding。實體Safari、系統PWA、原生pinch、完整十四本新旅程未測，不冒稱已驗證；指南原分析仍繁中，72漢譯原典現代日譯待核實，正式JA/EN對齊0篇。
