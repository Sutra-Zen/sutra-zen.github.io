# 城池北側配置與大陸路線簡化

接續PR119 main `2cedc5e74aeacfc34538611c95b45fa630d12a0c`。

- 念守門熊恢復原138×195，(640,420)改(650,420)，與身門整框仍有7world pixels空隙，意門字牌清楚；沒有恢復白圈。
- 四禪靜水改(800,40)、200×80，在眼門上方worldY0–80；原單池PNG保持，字標中央定位，未加貓。
- 四正勤照料花園由(1110,735)移到池的原位(1310,185)，原320×180尺寸、原PNG／文字保持。faculty-effort也同移。
- 舌門Y730→700，尺寸／朝向不變；道路字牌底邊由634.01上移到614（top30.4255%），依最小縮放避開熊字牌與門樓；原文字與字級保持。
- 地圖保留靠近四顛倒鏡影林的原Y540水平關係線，刪harbor-concentration-access的第二條斜跨陸段；保留港口接頭與定區垂直。原46邊及解鎖規則未變。

## 城牆來源與配位

原355×268 atlas小格以meet畫成約913.99×690，來源本來就不足，並非CSS blur。imagegen依舊atlas輪廓重繪獨立1448×1086透明PNG，SHA `ab1d25d5954a8fd69888c4206fac3946ad10d0691614290ed44545aa6458f6b8`，原件逐byte保存。原buildings atlas保留。

新圖主要alpha32輪廓[26,34,1424,1027]經imageRect精確映到舊平面[8,8,347,260]。新圖水平相對垂直縮4.45%，以保持原牆圈比例；外SVG與1040×690 slot不變。PNG未裁改／去背／重新編碼；PIL只讀尺寸、alpha與hash。完整提示與數值在素材provenance。此例外只用於city_outline，其他45個sprite記錄保持。

## 保護範圍與驗證

十四本、78事件、原圖、門名、城界字牌、14階段NPC退城、固定心聲、存檔／備份／結局資格保持。全遊戲依賴與city CSS同步north-city-1，十四本HTML僅bridge query改動，片頭／readerRefresh內容版本不變。

驗證摘要見validation-summary.json；確切合併SHA、managed Pages與正式站結果記於PR。Chromium與Linux WebKitGTK驗證不代表實體iPad Safari或App封裝。
