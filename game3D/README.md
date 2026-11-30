# SutraZen 立體山海旅程

目前版本：`scenic-world-1`。`/game3D/?v=scenic-world-1` 與保留的 `/game3D/art-study/?v=scenic-world-1` 都開啟同一套完整立體世界。原 `/game/` 仍提供2D地圖與開始頁「3D進入」；遊戲左下「地圖」也可選擇「2D地圖」「3D地圖」，在同一視窗切換。

## 操作

- 預設北方朝上的全景。頂部標題列已移除，視角按鍵仍直接提供「回到全景」「探索視角」「側面近景」；`&view=explore` 或 `&view=close` 可直接開啟構圖。
- 左側保留法輪遺跡、五陰湖、六念燈塔快捷按鈕及32地標原生選單。右側為北向、＋／−與左右旋轉；單指／滑鼠拖曳轉動，雙指／滾輪縮放。
- 點地名、選單或實際地標模型，只會選取並靠近。較大的港口、驛站、花田、竹林與山坡使用相應的鏡頭取景範圍，不增加已讀進度或解鎖資格。
- 右下場景卡保留目前地標、閱讀資格與主線／複習入口；明確按入口才進入原對話或閱讀。底部保留地圖、城池、書架、接續主線與設定；音樂開關只在設定。
- 「地圖」選單同樣出現在2D、3D、城池與書架。選當前地圖模式沿用原地圖動作，選另一模式才切換路線；必要故事／結局期間的導航限制保持。

分散式地圖控制保留44px點按範圍、16px原生選單字體與淺色外觀。載入失敗仍可重試或開啟2D地圖。

## 世界與角色

沿用原1600×900地圖、32個ID／bookId與世界方位，映射為 `x=(u−800)/10, z=(v−450)/10`，北在−z。原來源X/Z位置不變；新的山坡高度由實際地形決定。北方九島、中段大陸與六座淡水湖、南方八正道公路都有真3D地形與建築；四座木橋繼續跨過真正切開的通海水道。

八正道驛站與三十七道品海陸港採較大的建築群與清楚的高低主次，保留暖色石基、木構、曲面屋簷、柱廊、碼頭與船隻的立體層次。四正勤花田擴成大片鮮豔花圃；竹林擴大並減少範圍內的一般樹。四向四果改為連續的綠色山坡與山徑，花海依實際坡面生長，四處圓弧歇腳地及蜿蜒路線保持可辨，原方塊平台不再使用。更多實作見[完整世界說明](art-study/README.md)。

場景只有法輪旁的站姿袍貓。圓耳、短手、緊湊袍身、短厚毛尾、原臉部UV與霧面深咖啡兩點眼保留；兩片無UV衣襟仍保持金色，不加凹凸貼圖。轉動鏡頭不會讓眼睛追著鏡頭移動。四腳伴貓、跑線與專用陰影維持停用，舊來源與歷史證據保留。

## 本地預覽與保護範圍

在repo根目錄執行 `python3 -m http.server 3040 --bind 0.0.0.0`，開啟 `http://localhost:3040/game3D/?v=scenic-world-1`。若3040已提供本repo，直接沿用。ESM需經HTTP載入，不能以file://直接開啟；無需建置或外部CDN，Three.js r180的MIT授權與來源SHA在 `vendor/`。

3D只讀既有旅程資格，不複製主線引擎，也不因遊覽寫入完成、seen、pending或2D鏡頭。主線交回 `/game/?v=scenic-game-1&story=required&focus=current#map` 逐段恢復，複習仍由原reader bridge驗資格。共用依賴使用 `scenic-game-1`；必要導航接線以外的game依賴與14本reader bridge只同步query，原書文、經文、插畫、音檔、存檔schema、PWA manifest與圖示保留。

檢查環境、來源雜湊、完成項目與實際截圖集中在[本輪驗證](../docs/scenic-world-validation.json)及[新場景證據](review/scenic-world/)。此版尚無角色自由行走；鏡面仍使用天空貼圖，沒有即時場景反射。實體iPhone／iPad Safari、安裝版PWA及裝置FPS尚未測試；桌面引擎與尺寸模擬不能代替實機結果，正式發佈以精確Pages與版本證據為準。

## 歷史證據

以下只記錄各次舊版本，畫面與當時角色數量不代表目前版本：

- [初版驗證](../docs/game3D-validation.json)與[截圖記錄](review/capture.json)。
- [兩點眼驗證](../docs/game3D-dot-eyes-validation.json)與[截圖記錄](review/dot-eyes/capture.json)。
- [已停用四腳伴貓的驗證](../docs/game3D-running-kitten-validation.json)與[截圖記錄](review/running-kitten/capture.json)。
- [早期局部美術樣板驗證](../docs/game3D-art-study-validation.json)與[截圖記錄](art-study/review/capture.json)。
- [先前全世界美術驗證](../docs/city-full-world-art-validation.json)與[截圖記錄](art-study/review/full-world/capture.json)。

WebKit衣襟修正：兩片沒有UV的金色衣襟保持原色／霧面，不加入凹凸貼圖；其餘表面及角色造型不變。詳[聚焦驗證](../docs/webkit-robe-validation.json)。
