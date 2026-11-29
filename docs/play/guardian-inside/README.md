# 守門熊城內站位

接續PR115 main `e8a57847a410eb15c295a3a3e2e1583dd1db6ff4`。守門熊縮小約22%，中心上移70世界像素：108×153、(565,460)，腳底比原先高91像素，落在左斜牆內側。原熊圖、胸像、心聲保持；五根與七覺支的念光環同步移動並縮為122寬。其他物件、城門、NPC成長、獎勵和存檔邏輯不變。

修改集中於catalog的3個slot；遊戲依賴query與14讀本bridge query改guardian-inside-1，避免舊catalog快取。不改開場內容版本、readerRefresh與原圖版本。書內內容／圖片／原78場對話都保持。

驗證見 `validation-summary.json`：第7、14階段的桌面／平板／手機橫直尺寸，原生點熊讀心聲及身門讀經文說明，光環對位與進度不變；另獨立視覺review確認站在城內、門洞和中央庭園清楚。原標籤的pointer-events:none行為不改。未測實體iPad Safari或App封裝。exact-SHA managed Pages與正式站驗證記於PR。
