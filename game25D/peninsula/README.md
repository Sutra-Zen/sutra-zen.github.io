# 八正道半島

可操作區域 `/game25D/peninsula/?v=peninsula-journey-1`。東側接智慧王都驛站，中央木橋街接精進平原，西側接淨信峽灣對岸的三十七道品海陸港；海陸港與近岸四不壞淨港須搭船往返。

背景 `assets/peninsula-region.png` 是原生1672×941的獨立區域畫，沒有放大或取代原2D／3D母圖。邏輯座標2090×1176.25、sourceScale1.25。原稿、prompt與provenance保留；三座石橋跨過真實潮水口，中央四支廣場四座低花圃留出寬通道。沒有另加竹林／沙海南北跨海橋或下方出口。

小貓手動與自動行走都使用16.8world/秒，是大陸5.6的三倍；保留原本依移動距離驅動的腳步。沒有加入馬車。

模組可獨立修改：

- `geography.js`：寬道路、橋面、連續高程、柱／花圃碰撞、三個公共出口及四個原地標。
- `terrain.js`：完整腳底支承、坡面、水岸與實體障礙。
- `occlusion.js`：橋欄、門柱、花圃及木街前景輪廓。
- `routes.js`：原 `path_bridge_wisdom`、`path_bridge_concentration`、`path_bridge_effort_ethics`、`path_bridge_mindfulness`；全部仍是原《八正道與十善業道》，不新增書籍或任務。
- `peninsula.js`：既有圓盤、跟隨鏡頭、地標與閱讀按鈕。
- `../region-fast-travel.js`：比較實際合法路線距離／各區速度與渡船時間，選最快的下一關路線；不改閱讀資格或進度。
- `../water-shimmer.js`：北灣、三處水口及南方外海的60個水光。

八正道主線入口仍在王都的 `path_station`，途經半島不會開書或完成章節。抵達閱讀地標後仍須明確按鈕，完成全部原對話後進入原繪本；城池、書架與閱讀返回沿用當下區域與合法腳點。自動行走可隨時以圓盤、方向鍵或停止按鈕接手。渡船中重載回出發岸的安全位置。

本輪驗證範圍與限制見 `../../docs/peninsula-integration-validation.json`；桌面Chromium／Linux WebKitGTK及手機尺寸模擬不等同實體iPhone／iPad Safari或安裝PWA測試。正式站發布結果另記PR與精確Pages merge SHA。
