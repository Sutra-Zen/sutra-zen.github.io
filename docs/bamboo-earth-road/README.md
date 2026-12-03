# 竹林東口至王都西口：暖黃土路樣段

作者核可先改截圖的一段。實際位置為 `bamboo-wisdom`，不是竹林西口往精進平原。僅連續2.5D圖的這段道路與其左右進路改為同一暖黃夯土材質；到王都城前廣場才接回石鋪面。其他區域與舊單區比較保留。

## 美術與範圍

- 新來源 `game25D/continuous/assets/bamboo-wisdom-earth-road-v1.png`，原生1536×1024，非4K；精確prompt及provenance同目錄，來源見 [source-art.json](source-art.json)。
- 配準 left8520／top2660／scale1。遮罩包住原完整路面、舊接縫較寬的石帶及花草邊，Gaussian sigma8柔接；左右平端止於竹林下行彎道轉入東向大道的起點（atlas x8525）與王都廣場，避開右前斷柱。
- 保留舊接縫的植被底景，新路畫覆蓋舊鋪面與矮緣石。第一輪移除整張舊接縫時露出單調草tile，已撤回；較窄v2候選也因完整合法路面的低側會踩花而撤回，最終採較寬v1。失敗候選截圖另留工作區，不視為最終通過證據。
- 初始化一次生成原生RGBA PNG，普通IMG呈現，世界與總覽共用同一結果；無場景CSS mask／filter，暫用canvas編碼後reset1×1，沒有新增renderer／RAF。

## 保護範圍

連續地形、路線、角色、速度、碰撞、前景、其他橋景、十四本及閱讀存檔均沿用。原竹林／王都背景和原接縫素材逐byte保留。局部cache cohort `bamboo-earth-road-1` 僅index→controller→artwork→新道路模組；其他單例與terrain query不改。

## 驗證與限制

實際結果見 [validation.json](validation.json)；來源／幾何衍生見 [geometry-art-scope.json](geometry-art-scope.json)。以真Chromium DPR2／3及Linux WebKitGTK測試；不是實體iPhone／iPad Safari或安裝PWA測試。正式發布由PR及exact merge-SHA main/root managed Pages驗證，並另核對正常TLS正式檔案與實際WebKit畫面。
