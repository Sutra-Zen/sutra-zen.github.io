# SutraZen 立體山海旅程

目前版本：`integrated-world-1`，共用遊戲依賴為 `integrated-game-1`。`/game/` 是統一遊戲入口；`/game3D/?v=integrated-world-1` 與 `/game3D/art-study/?v=integrated-world-1` 使用同一套完整立體世界與操作。

## 選擇地圖模式

進入畫面有兩個選項：

- **2D**：適合不常玩遊戲的人學佛法。
- **3D**：適合喜歡3D地圖探索的人。

畫面註明進入遊戲後仍可在「設定」修改。地圖模式獨立保存在此裝置；永久儲存失敗時使用session或記憶體暫存，旅程進度和備份格式沿用原樣。城池、書架與遊戲繪本的「回到地圖」依目前模式返回。首次完成繪本會先播放原本的結尾對話與模組通知，必要劇情和結局完成後才回所選地圖。

兩種模式都將遊戲選單分到左右邊，地圖占滿原底排空間。「地圖／城池／書架」在左側，主線動作、進度、工具及設定在右側；安全邊界與必要故事／片頭／結局的導航限制保留。音樂開關只在設定。

## 3D探索

- 站姿禪袍小貓是目前唯一旅人。以方向鍵、WASD或青藍色方向盤移動；單指／滑鼠拖曳轉動鏡頭，雙指／滾輪縮放，另有北向、＋／−及轉向按鍵。
- 「當前任務」與青色光點指向既有主線的下一站。地標選取、靠近與走動只改探索位置；明確按閱讀／對話入口才進入原流程，仍需逐段按「接著看」。
- 可切回全景查看群島，點地名、實體模型或32地標選單靠近，再按「在此探索」將同一隻小貓放到附近安全陸地。這樣可抵達隔海群島，不必穿越海水。
- 移動取樣原地面、湖洞與新增山坡；水域會阻擋，南方四座實體木板橋則連接各岸。跟隨的柔和接地陰影沿用原actor-shadow helper，沒有新增跑貓。
- 「側面近景」保留小貓和法輪造型構圖。頂部標題橫條維持移除，控制至少44px，原生地標選單字體16px。載入失敗可回2D遊戲地圖。

小貓圓耳、短手、緊湊禪袍、厚毛尾、橘白臉部貼圖和霧面咖啡兩點眼保留。頭、耳朵朝向配合動作；眼睛沒有獨立眼球或追鏡頭的貼片。兩片無UV衣襟仍保持金色，不加入凹凸貼圖。

## 山海與湖景

原1600×900座標映射為 `x=(u−800)/10, z=(v−450)/10`，北在−z。32地標ID與書籍關係、北方九島、中段大陸及六座淡水湖、南方八正道公路與四處通海水道沿用原地理關係。

六座湖參照作者附圖增加立體荷葉、缺口與葉脈，並有不同高低的荷花、花苞、岸石和草叢。東南岸的一般樹讓出觀景空間，各湖保有原位置和特色。十二因緣輪庭細分十二段，增加石座、輪輻與金屬結構的層次。大片四正勤花田、連續四向四果花坡／蜿蜒步道、竹林，以及重簷驛站、海陸港和支承碼頭繼續使用。更多美術實作見[完整世界說明](art-study/README.md)。

## 配樂與主線

65 BPM從群貓阿含歷史跑馬燈開始，同一個播放器接續進入畫面與電車，同一首歌不重設播放位置。初次出聲遵守瀏覽器原生手勢政策；地圖／城池探索使用80 BPM，書架、遊戲讀本與片尾沿用65 BPM。

2D與3D共用既有書籍資格、對話、完成進度及存檔。未完成的必要對話仍交回 `/game/?v=integrated-game-1&story=required&focus=current#map`；中段恢復、首次完成通知與波旬「觀看結局」順序保留。公開繪本的網站修道圖連結維持原用途，只有合資格遊戲讀本換成所選遊戲地圖。14本書文、經文、圖音、PWA manifest與圖示保持。

## 本地預覽與驗證

在repo根目錄執行 `python3 -m http.server 3040 --bind 0.0.0.0`，從 `http://localhost:3040/game/?v=integrated-game-1&screen=title` 選擇模式，或直接開啟 `http://localhost:3040/game3D/?v=integrated-world-1`。若3040已提供本repo，直接沿用。ESM需透過HTTP載入；無需建置或外部CDN，Three.js r180的MIT授權與來源SHA在 `vendor/`。

完成的檢查、來源雜湊與實際執行截圖以[本輪驗證](../docs/integrated-exploration-validation.json)及[新證據](review/integrated-exploration/)為準。鏡面仍使用天空貼圖，沒有即時場景反射。實體iPhone／iPad Safari、安裝版PWA與裝置FPS尚未測試；桌面引擎／視窗尺寸模擬和實機結果分開記錄。精確merge SHA、managed main／root Pages及正常TLS正式站狀態記於發布PR。

## 歷史證據

以下只記錄各次舊版本，畫面與當時角色數量不代表目前版本：

- [初版驗證](../docs/game3D-validation.json)與[截圖記錄](review/capture.json)。
- [兩點眼驗證](../docs/game3D-dot-eyes-validation.json)與[截圖記錄](review/dot-eyes/capture.json)。
- [已停用四腳伴貓的驗證](../docs/game3D-running-kitten-validation.json)與[截圖記錄](review/running-kitten/capture.json)。
- [早期局部美術樣板驗證](../docs/game3D-art-study-validation.json)與[截圖記錄](art-study/review/capture.json)。
- [先前全世界美術驗證](../docs/city-full-world-art-validation.json)與[截圖記錄](art-study/review/full-world/capture.json)。

WebKit衣襟修正：兩片沒有UV的金色衣襟保持原色／霧面，不加入凹凸貼圖；其餘表面及角色造型不變。詳[聚焦驗證](../docs/webkit-robe-validation.json)。
