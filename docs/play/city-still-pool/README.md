# 四禪靜水與牆邊字牌

接續PR118 main `f6a5b88d4d2315f20f63fb18d8070b0e8a024603`。

- 城界與五陰觀察角字牌靠牆：right anchor世界x666，第7階起中心Y730，寬80px、自然兩行、左右padding4，原字級保持，沒有改字。第2–6階昏沉仍在此角落，保留Y800避免遮牌；根據現有data-city-growth-stage以一條CSS覆寫處理。
- 念守門熊改(640,420)、108×153不變，圖框與身門分開、意門字牌清楚，可覆蓋四大花園左緣。原心聲／肖像與無白圈保持。
- 四禪模組更名「四禪靜水」，只畫一座無人物的清水池與石岸，位置(1310,185)、圖框240×120。城池、獨立讀後模組通知及說明同名／同圖；刪除此模組的定光圈。

新PNG由imagegen以原四禪atlas風格編輯生成，1586×992 RGBA，SHA256 `b274fced19f9979b980cf15eb8dc2c20c4e57cbaec4a8cc0862befe0988e6a10`。原件逐byte複製，PIL只讀尺寸／alpha，沒有重編碼或像素修圖；SVG viewBox取alpha32輪廓加8px邊界。完整提示、原件路徑與舊jhana_garden顯示矩形保存在素材provenance。原四景atlas、分景sprites及所有書內原圖保留。

變更僅城池模組；海圖的原場景地名「四禪靜水庭園」、原78場對話、十四本內容與步數保持。新池仍是教材延伸場景，沒有冒用SN35.245來源。既有模組ID／獎勵來源／14階段／舊備份／結局門檻不變。全遊戲依賴與city CSS query同步still-pool-1，14HTML只同步bridge query，未改片頭內容版本／readerRefresh。

focused驗證見 `validation-summary.json`。確切合併SHA、managed Pages及正式站驗證記於PR。WebKitGTK不是實體iPad Safari，未測App封裝。
