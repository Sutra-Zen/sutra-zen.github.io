> **2026-12-12 最新狀態：第14本《七覺支》已完成四語／高清寬圖與驗證，十四本四語版皆已完成。** 最新來源、日文譯文區分及分批驗證見 [HANDOFF.md](HANDOFF.md) 最新段落與 `seven-factors/book/validation.json`。以下為保留的歷史技術指南／接手任務（含舊待辦表），請勿依舊清單重做已完成書籍。確切Pages與正式站發布證據另記發布PR。

# 給下一位 AI 的任務 prompt

下方整段可直接複製貼給另一個具 GitHub、程式、圖像生成及瀏覽器驗證能力的 AI。這是接手執行指令；目前這次只發布交接文件，尚未開始最後一本。

---

請接手 SutraZen，完成最後一本第14冊《七覺支》（我說的「七覺知」指現有 `seven-factors`），做成與前幾冊一致的清楚手繪高清寬版、繁中／簡中／English／日本語完整版及網頁疊字，驗證後直接發佈上線。

儲存庫：https://github.com/Sutra-Zen/sutra-zen.github.io
正式遊戲：https://sutra-zen.github.io/game_antigravity/
完整最新交接：https://github.com/Sutra-Zen/sutra-zen.github.io/blob/main/docs/WEEKLY_HANDOFF_2026-12-07_TO_2026-12-10.md
目標原始盤點：https://github.com/Sutra-Zen/sutra-zen.github.io/blob/main/docs/SEVEN_FACTORS_HANDOFF_BASELINE.json

請先取得最新main並閱讀根AGENTS.md、上述週報、docs/PROJECT.md、docs/HANDOFF.md與docs/GAME_ANTIGRAVITY_HANDOFF.md最新段落，再讀docs/MULTILINGUAL_BOOKS_HANDOFF.md及實際程式。原指南把03～13列待辦是歷史狀態，現在01～13全部完成，只剩14；請不要重做其他書。週報盤點基準為main `4dd497e8a6e68401e9ffeb3a412e726f0bdef330`（PR189），之後還有交接文件提交，不能直接退回此舊SHA工作。

這本與前一本架構不同：`BOOK.pages`只有12頁／幕、內含36個cue，加動態片尾才是catalog固定37步。四語必須維持37步及相同 `(page,cue)` 映射、原scene.start／URL／storage／時序／主線完成判讀，不可硬改成37個BOOK.pages。保留繁中原book-data.js與panel-focus-data.js每個字、標點、經文、相對錨點。週報與baseline已列每幕cue、原圖比例、14個既有HTML教學字、S11／S12各七個刻字、16個QID／31次cue引文，以及需實測的書籤重載偏移風險。

畫風仍是療癒手繪，但線條與物件要清楚。依原故事全幅重畫，避免左右接縫／中央色差；主角、動作、故事重點與必要字留在中央，iPad看得完整，寬手機看得到兩翼。特別檢查眼睛、手腳、尾巴、身體和物件的前後遮擋及握持關係；不要讓貓嵌入桌子、肢體多出一塊或道具斷開。原圖不覆寫，新增於本書book/images/wide/。通常交付2612×1080，保留實際原生母稿、提示、來源與SHA，不為縮容量降低畫質，不把放大宣稱原生4K。

五蓋已有可比較的寬圖：four-jhanas S05／anapana S03／mindfulness S19彼此SHA相同；本書原S03並非已確認相同原圖，先實際看角色和怪獸順序，適合再直接沿用且不要重編碼。S11的六個cue焦點是 `[null,null,null,left,right,null]`，中央念燈必須保留；遮暗要按新圖實際分界延伸兩翼，逐cue驗證。S11、S12圖中刻字改為四語HTML，日文術語加ruby，新圖和定位成功載入解碼才出現，失敗回原圖不重影。本書沒有心經，不新增章節；未使用assets/13.jpeg照原樣保留。

旁白四語完整翻譯；繁中原稿一字不改，簡中自然精準。英文經文逐字使用SuttaCentral Bhikkhu Sujato CC0，日文逐字関西パーリ語実習会 CC BY-NC-ND3.0，完整署名來源授權，不能自己意譯後假稱譯者經文。既有導讀已提供SN46.52／SN46.51／SN54.13／SN46.53／MN10等候選；逐條審核精確引文與漢巴利差異，日文取得狀態仍待查，不能把候選當逐句已驗證平行。來源連結隨當前cue同步，含很短的原中文引文。

參考五根五力與四禪最新i18n、book.js、art-layout、sources、artwork-provenance及validation的品質和機制；不要把前一本平鋪頁架構整份複製。沿用原右上兩行進度、自動播放、字幕開關、純賞圖、原經文全文視窗、導讀與回地圖。長文保留原字級和全文，用原閱讀區捲動，不刪詞縮字避擋；橫式底部控制固定，其他按鈕同側最多64px；直式保留文件流。載圖失敗、轉向、Pure、hidden/pagehide與結束後須還原本書擁有的樣式、priority和節點，避免觀察器循環。

修改限seven-factors/book/及新寬圖／metadata；game_antigravity/reader.js只追加本書MULTILINGUAL_BOOKS與四語書名，index.html/app.js只補設定提示；另更新交接文件。不要修改前13本、任何原圖／原資料、play/含catalog／reader-bridge／劇情／音樂／進度存檔、舊game系列、AG地圖／模型／尋路／車船／城池／書架／過場／主樣式、根共用閱讀器、SEO和Google驗證檔。

完成時必須真正執行語法／SEO／GoogleSHA與範圍檢查，四語各37步於852×393與1180×820的主矩陣共296狀態，另測獨立讀本、短橫、手機／iPad直式、同DOM轉向、S11所有cue的遮暗、完整來源捲動、書籤reload／cue逆映射、Next／Prev／TOC／Pure／字幕／原定時播放、故障回退和生命週期還原。逐張實際看新圖和重要截圖。0未解遮擋及非預期程式／載圖錯誤；保留原始失敗記錄，凍結來源與方法，產品改後重跑受影響項目。測試需根據真實節點與精確完整文字，不能用任意最低字數門檻。缺少舊私有artifact不是阻礙，GitHub裡的已選圖與metadata足以建立新驗證，不偽稱讀過無法取得的私有證據。

從最新main開本書分支、開可審閱PR，完成並驗證後可正常合併發布。保持現有main／root legacy managed Pages方式，驗證確切merge SHA的Pages成功、正常TLS的正式站檔案與實際四語操作，再交付正式連結。不要只回計畫或本地成功。請把測試實際範圍和實體Safari尚未測試的限制寫清楚。開始前檢查環境／磁碟容量；不要刪資產或舊證據騰空間。
