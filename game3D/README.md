# SutraZen 立體山海旅程

目前版本：`bright-world-2`。`/game3D/?v=bright-world-2` 與保留的 `/game3D/art-study/?v=bright-world-2` 都開啟同一套完整、鮮艷的立體世界。原 `/game/` 仍提供2D地圖；「3D進入」在同一視窗開啟立體地圖，底部「2D地圖」可返回。

## 操作

- 預設北方朝上的全景。單指／滑鼠拖曳轉動，雙指／滾輪縮放；右上只保留＋／−。
- 底部地標原生選單包含32處原地標。點選單、地名或模型只會選取並靠近，不增加已讀進度或解鎖資格。
- 底部「視角」展開「回到全景」「探索視角」「側面近景」、北上與左右旋轉按鈕；選好預設視角後會收起。也可用 `&view=explore` 或 `&view=close` 直接開啟相應構圖。
- 明確按底部主線／複習按鈕才進入既有對話或閱讀。城池、書架、設定沿用原遊戲模組；音樂開關只在設定。載入失敗時仍可重試或開啟2D地圖。

固定控制集中底部，地名仍依地標位置浮動。地圖不再預留上方標題列，控制至少44px並考慮安全邊界；手機採緊湊兩排與按需展開的視角選單。

## 世界與角色

沿用原1600×900地圖、32個ID／bookId與世界方位，映射為 `x=(u−800)/10, z=(v−450)/10`，北在−z。北方九島、中段大陸與六座淡水湖、南方八正道公路都有真3D地形與建築。南方四處橫越點切開半島、道路與淺岸幾何，形成真正通海水道，由四座木橋接回兩岸。

全區採明亮綠草、藍色外海與青綠淺岸、暖色岩壁和金色道路；分枝樹冠、花樹、立體花草與東方花坡依實際地形生長。亭閣、鏡林、花田、竹林、船埠、輪庭、驛站與橋梁按材質合批，草木依距離調整細節。更多美術實作見[完整世界說明](art-study/README.md)。

場景只保留法輪旁的站姿袍貓，圓耳、短手、緊湊袍身與短厚毛尾沿用已採用造型。原臉部UV、橘白毛色及霧面深咖啡兩點眼保留；轉動鏡頭不會讓眼睛追著鏡頭移動。四腳伴貓、跑線與專用陰影已從執行流程移除；舊來源與歷史證據保留。

## 本地預覽與保護範圍

在repo根目錄執行 `python3 -m http.server 3040 --bind 0.0.0.0`，開啟 `http://localhost:3040/game3D/?v=bright-world-2`。若3040已在提供本repo，直接沿用。ESM需經HTTP載入，不能以file://直接開啟；無需建置或外部CDN，Three.js r180的MIT授權與來源SHA在 `vendor/`。

3D只讀既有旅程資格，不複製主線引擎，也不寫入完成、seen、pending或2D鏡頭。主線交由原 `/game/?v=vivid-world-2&story=required&focus=current#map` 逐段恢復；複習仍由原reader bridge驗資格。原書文、經文、插畫、音檔、存檔schema、PWA manifest與圖示保留；共享遊戲依賴使用 `vivid-world-2`，兩個3D入口使用同一份PWA設定。

此版是可操作的立體地圖，尚無角色自由行走；鏡面使用天空貼圖，沒有即時場景反射。本輪環境、檢查範圍與具體結果見[驗證記錄](../docs/vivid-world-validation.json)。桌面Chromium／WebKitGTK及手機、iPad尺寸模擬不等於實體Safari，也不能用軟體WebGL數字推估裝置FPS；正式發布狀態以實際Pages與版本證據為準。

## 歷史證據

以下只記錄各次舊版本，畫面與當時角色數量不代表目前版本：

- [初版驗證](../docs/game3D-validation.json)與[截圖記錄](review/capture.json)。
- [兩點眼驗證](../docs/game3D-dot-eyes-validation.json)與[截圖記錄](review/dot-eyes/capture.json)。
- [已停用四腳伴貓的驗證](../docs/game3D-running-kitten-validation.json)與[截圖記錄](review/running-kitten/capture.json)。
- [早期局部美術樣板驗證](../docs/game3D-art-study-validation.json)與[截圖記錄](art-study/review/capture.json)。
- [先前全世界美術驗證](../docs/city-full-world-art-validation.json)與[截圖記錄](art-study/review/full-world/capture.json)。

WebKit衣襟修正：兩片沒有UV的金色衣襟保持原色／霧面，不加入凹凸貼圖；其餘表面及角色造型不變。詳[聚焦驗證](../docs/webkit-robe-validation.json)。
