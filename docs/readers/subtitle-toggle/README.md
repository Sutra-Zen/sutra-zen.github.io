# 字幕顯示切換與直接看圖

所有14本圖像頁提供「關閉字幕／打開字幕」，暫時隱藏或還原上方口白與下方經文。圖內原字、教學疊字、漫畫聚焦及原圖保持；不縮圖或改變閱讀步驟。橫式按鍵位於原右下「本頁經文」上方，直式使用原控制區的獨立一行。這是書內暫時狀態，翻頁後保持、重載後預設顯示字幕，不寫入遊戲存檔。

純文字心經、表格總結、導言與結語不提供此按鍵，保留完整正文；回到圖片頁後延續本次看圖狀態。七本既有的圖片click／Enter／Space放大處理、按鈕語意及zoom游標已移除；原瀏覽器pinch、滑頁、經文dialog和所有原經連結保持。

程式集中在reader-layout.js／reader-controls.css，14個HTML同步shared query為subtitle-toggle-1。原有放大的七本另更新book JS／CSS query；所有data、原圖、原經與頁數保持。Seven Factors離線包由原builder重建，首頁文案一併更新。

驗證基準：main `a701b2655a8365ab04cebc3fd6d3c625f663eb25`。獨立source guard確認1191步、576個內容／canonical檔案、337個原圖及進度／Google驗證保持，Seven ZIP／manifest與目前檔案同步。功能檢查涵蓋14本圖片代表頁、純文字與圖片總結的差異、遊戲合法複習、直橫切換、翻頁後狀態及還原、圖片點擊與鍵盤不放大。Chromium14本×public／review×三尺寸共84次流程（252個開關／還原狀態），含84次原Next／Previous、56次旋轉、12次圖片總結及126個關閉狀態下的純文字目標；WebKitGTK14本×兩個實際尺寸共28次流程（84狀態）通過。Seven離線解壓後封鎖外部網路，切換／翻頁／正文／點圖不放大通過。[回歸腳本](../../../scripts/check-reader-subtitle-toggle.py)可獨立重跑。最終統計見[驗證摘要](validation-summary.json)，exact-SHA managed Pages與正式站證據記於PR。

WebKitGTK實際最窄窗口為447px；更窄版面以Chromium檢查。沒有實體iPad Safari或App封裝測試。
