# 本批道路、橋梁與港口美術來源

本頁記錄 `feat/walkable-world-and-single-entry` 本批採用的新美術與配準。基準為 `2a19c58fa5b417c476b507f00b8f707d4da2510d`。本頁是來源與已觀察畫面的紀錄，未以原生候選圖的檢視代替完整遊戲驗收。

採用來源由 [mainland registry](../../game25D/earth-roads/revisions/mainland/art-revision-mainland.js) 與 [coast registry](../../game25D/earth-roads/art-revision-coasts.js) 決定；實際區景與接景範圍分別見 [區景配準](../../game25D/earth-roads/layout.js)、[接景配準](../../game25D/earth-roads/scenery-layout.js)。下列 `frame` 統一使用 `(left, top, width, height)`，單位為世界圖的 logical pixel；它不是原生畫素或 4K 解析度的宣稱。

目前 registry 採用 **20 份唯一的新原生 PNG**：五張區域母圖、原有十張接景／半島圖，再加下方五張完整接景。六處新的完整物件輪廓中，SE 北岸沿用原 PNG，不增加生成數；20 也不代表所有 prepared 圖都重新生成。最新六處方案見 [coastal object registry](../../game25D/earth-roads/coastal-object-revisions.js)，其準備流程見 [native ownership](../../game25D/earth-roads/native-ownership.js)。最後 bake11 的 69 份 PNG 已通過原生 RGBA 準備核對，與 bake5–10 每檔位元組相同；最後 14 組 CPU 物理通過。六處新海岸及三個北境普通視窗已接受其可見完整物件；原 W 粉紅樹枝遮擋失敗保留，另由 bake9 三個視窗與真正前後往返完成限定修正驗收。船八向／尺寸／反航、海上自動下一關、四種道路視窗、手機直／橫港口與六個 WebKitGTK 普通畫面已通過各自限定範圍，原圖由 root／QA 親看接受；發布及正式站證據尚未完成。兩個 revisions 目錄共存 24 份原生 PNG，含未採用與中間候選，實際選用仍為 20 份。

## 五張區域母圖

本批共五張採用區域母圖；由完整新圖接管建物及地景，不再把舊建物片段蓋回新土路。每列均可直接檢視 PNG、實際提示與來源紀錄。

| 區域 | 採用素材與來源 | 直接參考原生 → 新生成原生 | 準備圖尺寸；世界 frame | 修正 |
| --- | --- | --- | --- | --- |
| 智慧王都 W | [wisdom-unbroken-woodway-v3](../../game25D/earth-roads/revisions/mainland/wisdom-unbroken-woodway-v3.png) · [prompt](../../game25D/earth-roads/revisions/mainland/wisdom-unbroken-woodway-v3.prompt.txt) · [來源紀錄](../../game25D/earth-roads/revisions/mainland/wisdom-unbroken-woodway-v3.provenance.json) | 1964×801 → 1964×801 | 1964×801；`(9397.5, 2251.25, 2455, 1001.25)` | 六處瀑布前改為一整段寬木橋，原中間石坪／石墩退場。 |
| 禪定竹林 B | [bamboo-clear-earth-v1](../../game25D/earth-roads/revisions/mainland/bamboo-clear-earth-v1.png) · [prompt](../../game25D/earth-roads/revisions/mainland/bamboo-clear-earth-v1.prompt.txt) · [來源紀錄](../../game25D/earth-roads/revisions/mainland/bamboo-clear-earth-v1.provenance.json) | 1672×941 → 1672×941 | 1672×941；`(7127.5, 2370, 2090, 1176.25)` | 清理土路綠斑；保留溪流、洞窟及兩座原橋位置。 |
| 精進平原 E | [effort-clear-road-v1](../../game25D/earth-roads/revisions/mainland/effort-clear-road-v1.png) · [prompt](../../game25D/earth-roads/revisions/mainland/effort-clear-road-v1.prompt.txt) · [來源紀錄](../../game25D/earth-roads/revisions/mainland/effort-clear-road-v1.provenance.json) | 1670×942 → 1669×942 | 1671×941；`(4858.75, 2305, 2088.75, 1176.25)` | 移除兩間北側突出道路的街屋，修正農舍後方樹幹與屋頂交接。 |
| 淨信峽灣 F | [fjord-clean-quay-and-road-v1](../../game25D/earth-roads/revisions/coasts/fjord-clean-quay-and-road-v1.png) · [prompt](../../game25D/earth-roads/revisions/coasts/fjord-clean-quay-and-road-v1.prompt.txt) · [來源紀錄](../../game25D/earth-roads/revisions/coasts/fjord-clean-quay-and-road-v1.provenance.json) | 1671×941 → 1671×941 | 1671×941；`(320, 1800, 2088.75, 1176.25)` | 碼頭前石柱、貨箱及兩棵貼路小松退場；遠港土路延至石牆內緣。 |
| 正念沙海 S | [sandsea-clear-earth-forecourt-v2](../../game25D/earth-roads/revisions/coasts/sandsea-clear-earth-forecourt-v2.png) · [prompt](../../game25D/earth-roads/revisions/coasts/sandsea-clear-earth-forecourt-v2.prompt.txt) · [來源紀錄](../../game25D/earth-roads/revisions/coasts/sandsea-clear-earth-forecourt-v2.provenance.json) | 1672×941 → 1672×941 | 1672×941；`(2588.75, 1901.25, 2090, 1176.25)` | 採 v2，清理鏡群前庭殘留草叢／散石，統一暖黃土；古鏡仍由獨立圖層呈現。 |

「直接參考」是該次生成實際使用的第一張參考圖。W v3 經過 v1／v2 寬度候選，S v2 的直接參考是 S v1；它們的原生尺寸相同，但不代表畫素未變。E 新生成原生 `1669×942` 一次配準為既有準備框 `1671×941`，原 PNG 本身未被重存或放大。

## 接景與半島採用圖

以下是 EB 一張與 coast registry 的九張採用接景。原生圖與 frame 尺寸分列，裁框另列；新增 F→P 接頭使用 registry 明列的局部接管框。

| 接景 ID | 採用素材與來源 | 直接參考原生 → 新生成原生 | 世界 frame；原生裁框 | 用途 |
| --- | --- | --- | --- | --- |
| `effort-bamboo` | [effort-bamboo-clear-road-v1](../../game25D/earth-roads/revisions/mainland/effort-bamboo-clear-road-v1.png) · [prompt](../../game25D/earth-roads/revisions/mainland/effort-bamboo-clear-road-v1.prompt.txt) · [來源紀錄](../../game25D/earth-roads/revisions/mainland/effort-bamboo-clear-road-v1.provenance.json) | 1568×1003 → 1552×1013 | `(6200, 2270, 1750, 1120)`；裁框 `[0, 0, 1552, 1013]` | 移除左邊界帶回的舊北側街屋屋頂，保留完整前景 café、洞窟與船塢。 |
| `fjord-sandsea` | [fjord-sandsea-clean-quay-v2](../../game25D/earth-roads/revisions/coasts/fjord-sandsea-clean-quay-v2.png) · [prompt](../../game25D/earth-roads/revisions/coasts/fjord-sandsea-clean-quay-v2.prompt.txt) · [來源紀錄](../../game25D/earth-roads/revisions/coasts/fjord-sandsea-clean-quay-v2.provenance.json) | 1397×1126 → 1397×1126 | `(1720, 1830, 1450, 1170)`；裁框 `[0, 0, 1397, 1126]` | 採 v2，清除接景覆回沙海前庭的舊草／散石／小赭岩；保留真正前景長橙岩、左碼頭及完整松岩群。 |
| `coast-fjord-south` | [fjord-south-sharp-rockfoot-v1](../../game25D/earth-roads/revisions/coasts/fjord-south-sharp-rockfoot-v1.png) · [prompt](../../game25D/earth-roads/revisions/coasts/fjord-south-sharp-rockfoot-v1.prompt.txt) · [來源紀錄](../../game25D/earth-roads/revisions/coasts/fjord-south-sharp-rockfoot-v1.provenance.json) | 2173×724 → 2170×725 | `(220, 2836, 2289, 500.35664979)`；裁框 `[0, 125, 2170, 472]` | 以完整清晰岩壁、岩腳及低矮植被取代烘焙在舊圖中的柔糊草帶。 |
| `fjord-peninsula` | [fjord-causeway-rock-shoulders-v2](../../game25D/earth-roads/revisions/coasts/fjord-causeway-rock-shoulders-v2.png) · [prompt](../../game25D/earth-roads/revisions/coasts/fjord-causeway-rock-shoulders-v2.prompt.txt) · [來源紀錄](../../game25D/earth-roads/revisions/coasts/fjord-causeway-rock-shoulders-v2.provenance.json) | 816×1927 → 914×1720 | `(0, 2000, 1100, 2600)`；裁框 `[0, 0, 914, 1720]`；只畫到世界 y=4130 | 採 v2，保留寬土路及較厚岩岸，重畫中段岬角的橫向草／岩糊帶。 |
| `fjord-peninsula-continuous-entry` | [fjord-peninsula-continuous-entry-v3](../../game25D/earth-roads/revisions/coasts/fjord-peninsula-continuous-entry-v3.png) · [prompt](../../game25D/earth-roads/revisions/coasts/fjord-peninsula-continuous-entry-v3.prompt.txt) · [來源紀錄](../../game25D/earth-roads/revisions/coasts/fjord-peninsula-continuous-entry-v3.provenance.json) | 實際配準參考 400×850 → 860×1829 | `(0, 3500, 400, 450)`；裁框 `[0, 430, 860, 969]`，裁後配準框 860×969 | 以真正 F2／P head 配準脈絡重畫南接頭，連續道路並接回完整岩岸；既有接頭配方已核對；bake11 原生準備及下節限定操作／跨瀏覽器驗證已通過。 |
| `peninsula-head-harbor` | [peninsula-harbor-open-coast-v1](../../game25D/earth-roads/revisions/coasts/peninsula-harbor-open-coast-v1.png) · [prompt](../../game25D/earth-roads/revisions/coasts/peninsula-harbor-open-coast-v1.prompt.txt) · [來源紀錄](../../game25D/earth-roads/revisions/coasts/peninsula-harbor-open-coast-v1.provenance.json) | 1677×938 → 1677×938 | `(0, 3700, 2500, 1400)`；裁框 `[0, 0, 1677, 938]` | 移除重複港門、建物及碼頭船，保留開闊海岸道路。 |
| `peninsula-head-mindfulness` | [peninsula-mindfulness-railfree-v1](../../game25D/earth-roads/revisions/coasts/peninsula-mindfulness-railfree-v1.png) · [prompt](../../game25D/earth-roads/revisions/coasts/peninsula-mindfulness-railfree-v1.prompt.txt) · [來源紀錄](../../game25D/earth-roads/revisions/coasts/peninsula-mindfulness-railfree-v1.provenance.json) | 1158×1359 → 1158×1359 | `(3060, 3850, 1150, 1350)`；裁框 `[0, 0, 1158, 1359]` | 正念橋改無扶手木板橋，路中孤立燈柱退場。 |
| `peninsula-head-concentration` | [peninsula-concentration-railfree-v1](../../game25D/earth-roads/revisions/coasts/peninsula-concentration-railfree-v1.png) · [prompt](../../game25D/earth-roads/revisions/coasts/peninsula-concentration-railfree-v1.prompt.txt) · [來源紀錄](../../game25D/earth-roads/revisions/coasts/peninsula-concentration-railfree-v1.provenance.json) | 1158×1359 → 1158×1359 | `(7600, 3850, 1150, 1350)`；裁框 `[0, 0, 1158, 1359]` | 正定橋改無扶手木板橋，路中孤立燈柱退場。 |
| `peninsula-head-wisdom` | [peninsula-wisdom-railfree-v1](../../game25D/earth-roads/revisions/coasts/peninsula-wisdom-railfree-v1.png) · [prompt](../../game25D/earth-roads/revisions/coasts/peninsula-wisdom-railfree-v1.prompt.txt) · [來源紀錄](../../game25D/earth-roads/revisions/coasts/peninsula-wisdom-railfree-v1.provenance.json) | 1126×1397 → 1126×1397 | `(10030, 3650, 1250, 1550)`；裁框 `[0, 0, 1126, 1397]` | 正見・正志橋改無扶手木板橋，原欄牆／蓮花／燈柱退場。 |
| `peninsula-head-ethics` | [peninsula-ethics-four-plaza-v1](../../game25D/earth-roads/revisions/coasts/peninsula-ethics-four-plaza-v1.png) · [prompt](../../game25D/earth-roads/revisions/coasts/peninsula-ethics-four-plaza-v1.prompt.txt) · [來源紀錄](../../game25D/earth-roads/revisions/coasts/peninsula-ethics-four-plaza-v1.provenance.json) | 1073×1466 → 1073×1466 | `(5320, 3800, 1200, 1400)`；裁框 `[0, 0, 1073, 1466]` | 中央補齊四區低花壇，保持土路十字通道；四個名稱由遊戲標示呈現。 |

F 南岸來源保留完整 `2170×725` PNG；實際取 `[0,125,2170,472]`，排除來源上下白邊。此裁取是準備流程，不把裁後高度寫成生成原生高度。F-link v2 生成器將原 `816×1927` 參考框改為 `914×1720`；它仍配準既有 `1100×2600` frame，兩軸比例不同，不能稱為等比。EB、四支廣場 head 亦依表列 frame 配準，不能一概宣稱所有採用圖均等比或保持舊像素。

FS v2 的直接參考為 FS v1 與已清理的 S v2；其完整原生 PNG SHA-256 為 `3e61a927e724625112cd3e1dc543ae488cf7d691d6e6ea098f51759835461ae2`，仍使用相同 frame。實際組圖發現 FS 舊來源把草／石重新覆在 S v2 已清前庭，才生成這次局部修正。新裸土左緣略退至完整松岩群，地形另依實際可見土面處理；不能把物件清除直接等同全部地形驗收。FS v1 保留為直接參考與開發歷史，未計入目前二十份採用數。

## 後續五張完整接景來源

最後普通實景發現舊 `shore-junction` 仍在新母圖／轉場上方畫入樹幹、植物與岸腳矩形，因此新增以下五張原生圖；前兩節十五張保持採用，合計二十張。表內參考合圖是由既有原生 PNG 按實際 frame 直接取樣的生成參考，並非另一張原生高解析生成圖。較寬新稿以整張原生圖配準，沒有裁出低清小片再放大。

| 接景 ID | 新採用 PNG、提示與來源 | 直接參考 → 新生成原生 | 當前世界 frame；原生裁框 | 完整物件範圍 |
| --- | --- | --- | --- | --- |
| `coast-join-fjord-sandsea-south`（FS 南岸） | [fjord-sandsea-south-context-v1](../../game25D/earth-roads/revisions/coasts/fjord-sandsea-south-context-v1.png) · [prompt](../../game25D/earth-roads/revisions/coasts/fjord-sandsea-south-context-v1.prompt.txt) · [provenance](../../game25D/earth-roads/revisions/coasts/fjord-sandsea-south-context-v1.provenance.json) · [方案](../../game25D/earth-roads/revisions/coasts/fjord-sandsea-south-context-v1.plan.json) | 1450×1000 的真配準參考合圖 → 1492×1054 | `(2050, 2600, 1450, 1000)`；`[0, 0, 1492, 1054]` | 保留完整海岸／綠岸，清除覆回 S2 前庭的矩形植物接頭。 |
| `coast-join-bamboo-wisdom-south`（BW 南岸） | [BW-south-clear-native-v1](../../game25D/earth-roads/revisions/coasts/BW-south-clear-native-v1.png) · [prompt](../../game25D/earth-roads/revisions/coasts/BW-south-clear-native-v1.prompt.txt) · [provenance](../../game25D/earth-roads/revisions/coasts/BW-south-clear-native-v1.provenance.json) · [方案](../../game25D/earth-roads/revisions/coasts/BW-south-clear-native-v1.approvedplan.json) | 1035×1520 的原生密度參考合圖 → 1029×1528 | `(8982, 3032, 650, 954)`；`[0, 0, 1029, 1528]` | 土路及內陸整竹交回完整底圖，只讓新圖接管必要完整南岸。 |
| `coast-join-effort-bamboo-south`（EB 南岸） | [EB-south-continuous-bank-v2](../../game25D/earth-roads/revisions/coasts/EB-south-continuous-bank-v2.png) · [prompt](../../game25D/earth-roads/revisions/coasts/EB-south-continuous-bank-v2.prompt.txt) · [provenance](../../game25D/earth-roads/revisions/coasts/EB-south-continuous-bank-v2.provenance.json) · [方案](../../game25D/earth-roads/revisions/coasts/EB-south-continuous-bank-v2.approvedplan.json) | 1173×1341 的新框參考合圖 → 1173×1341 | `(6890, 3300, 700, 800)`；`[0, 0, 1173, 1341]` | 保留新 EB 母圖完整樹幹；補真正窄縫及完整岸腳，避免原 top3261 截樹。 |
| `coast-join-bamboo-wisdom-north`（BW 北岸完整脈絡） | [BW-north-wide-master-v3](../../game25D/earth-roads/revisions/coasts/BW-north-wide-master-v3.png) · [prompt](../../game25D/earth-roads/revisions/coasts/BW-north-wide-master-v3.prompt.txt) · [provenance](../../game25D/earth-roads/revisions/coasts/BW-north-wide-master-v3.provenance.json) · [方案](../../game25D/earth-roads/revisions/coasts/BW-north-wide-master-v3.approved-plan.json) | 1233×1275 的真配準參考合圖 → 1233×1276 | `(8680, 1720, 1450, 1500)`；`[0, 0, 1233, 1276]` | 以整叢竹、整棵粉紅樹／石環及北岸接管接合處，取代失敗的 L 形小貼片。 |
| `coast-join-sandsea-effort-south`（SE 南岸完整脈絡） | [SE-south-wide-master-v3](../../game25D/earth-roads/revisions/coasts/SE-south-wide-master-v3.png) · [prompt](../../game25D/earth-roads/revisions/coasts/SE-south-wide-master-v3.prompt.txt) · [provenance](../../game25D/earth-roads/revisions/coasts/SE-south-wide-master-v3.provenance.json) · [方案](../../game25D/earth-roads/revisions/coasts/SE-south-wide-master-v3.approved-plan.json) | 1434×1097 的真配準參考合圖 → 1434×1097 | `(3600, 2800, 1700, 1300)`；`[0, 0, 1434, 1097]` | 包含完整橙岩組、芒草／紫花及綠岸，處理舊海岸 x4778 內陸右界。 |

FS 南岸由舊 `(2174,2756,650,762)` 改用 `(2050,2600,1450,1000)`；EB 南岸由 `(6712,3261,650,757)` 改用 `(6890,3300,700,800)`；BW 北岸由 `(8982,1812,650,778)` 改用 `(8680,1720,1450,1500)`；SE 南岸由 `(4443,2858,650,1160)` 改用 `(3600,2800,1700,1300)`。BW 南岸維持原 frame。這些是實際採用的寬框，不得沿用舊小框縮放新原生圖。BW 北岸約為每 logical pixel 0.850 native pixel，SE 南岸約 0.844，均以完整新畫面配準；不宣稱尺寸與比例完全未變。

五張新圖的檔案指紋如下，均對到實際 APP 檔與所記錄的工具原生成檔：

| 採用圖 | PNG SHA-256 | prompt SHA-256 | provenance SHA-256 |
| --- | --- | --- | --- |
| `fjord-sandsea-south-context-v1` | `e4172daef6201fb1c4b1902b1f01b142a59999f873cb9f516a17b9137c6fdba9` | `acf64907e9025c24af1e5e16505a43d5d2ea25b526b3f87f604365432ca2ab75` | `67984ac7bd7323cb88bdfdf7575cccd2bb2d57aed70e89158b0be0d13b8c4514` |
| `BW-south-clear-native-v1` | `cf88e6e099644aab24d93248b4787b9deef46d390ad455557c18317e64e13c0c` | `9ec38bc544a9f93f96f27beeaa6464436595281119a1dd68733c3f24d0a92b47` | `54c8f6924d70f86ebd3854feb9b9d60f09de21377fee59304c47729a7fe7c11c` |
| `EB-south-continuous-bank-v2` | `57ed157b19ad71c716870c58fecd67d17d112a6cdd82b54e302dc37ffa2efc73` | `5cb168faff03144faea1fd6c4eff794d117ec4d2dd79d43f91208ef6c500b1d2` | `b296498d606f40b81ce8fc8c93906b74d6bd9e0a43a188237b52d073f51403e1` |
| `BW-north-wide-master-v3` | `671c2b69844b65e69356db77c4d07cf7006c63ea82e5ea1818c3705f5c9cb188` | `d21c95bdd02592f8495db413e6a9d219ee422abb5731edfe31139126187db0a1` | `7924ca8e93cffe38dd17e6af229c9288acca20d2d7c2c76efd51e933c8cc56d5` |
| `SE-south-wide-master-v3` | `1864f643a8a7ca878bf0a47d833afa191b097a189beeda56719fb7fa8b06de89` | `a1110eca64c5ca2435ecb542c86f86f0a8f2e059bbee53d0c30f2324554d5685` | `c4858ad3769a9ac9cfcbc4a8f8644ba02de4956730f33635c90449a3654aaac0` |

## 六處完整物件接管

同一批六處接管使用原生輪廓，陸地／樹／房屋／岩石不套 Gaussian 寬幅淡化；只有方案明列、已對照新圖與底圖的真正海水區取 **σ=4 native pixels** 的 alpha。海水可包含白浪；不能因白色浪尖不符合深藍判斷而留下硬外框。核定海區若碰到 PNG 外緣，再以 3σ 的 smoothstep 將實際最外列 alpha 降到 0；非海區不使用這個收尾。原生 PNG 檔不改寫，這些是一次準備圖的 alpha 操作。

| 原 canonical ID | 原生圖／方案 | 接管方式 |
| --- | --- | --- |
| `coast-join-fjord-sandsea-south` | [完整輪廓](../../game25D/earth-roads/revisions/coasts/fjord-sandsea-south-context-v1.plan.json)，1 組物件輪廓、1 組核定海區 | 新寬框保留完整岸群，不把舊前庭植物矩形覆回乾淨土路。 |
| `coast-join-sandsea-effort-north` | [完整輪廓](../../game25D/earth-roads/revisions/coasts/SE-north-final-owner.approvedplan.json)，1 組物件輪廓、1 組核定海區 | 沿用舊 980×1604 PNG，只保留完整北岸／岸頭；完整黃樹與內陸交還底圖。不計入五張新圖。 |
| `coast-join-effort-bamboo-south` | [完整輪廓](../../game25D/earth-roads/revisions/coasts/EB-south-continuous-bank-v2.approvedplan.json)，2 組物件輪廓、1 組核定海區 | 兩組完整輪廓分別補必要窄縫與岸腳；新 EB 母圖的整棵樹不再被舊接景嫁接。 |
| `coast-join-bamboo-wisdom-south` | [完整輪廓](../../game25D/earth-roads/revisions/coasts/BW-south-clear-native-v1.approvedplan.json)，1 組物件輪廓、1 組核定海區 | 保留底圖的整條土路與內陸竹叢，只接管必要南岸物件。 |
| `coast-join-bamboo-wisdom-north` | [完整輪廓](../../game25D/earth-roads/revisions/coasts/BW-north-wide-master-v3.approved-plan.json)，1 組物件輪廓、1 組核定海區 | 完整北岸、竹叢、粉紅樹與石圈由寬框一起接管；`afterTimber=true`、`ownerLayerOrder=100`。 |
| `coast-join-sandsea-effort-south` | [完整輪廓](../../game25D/earth-roads/revisions/coasts/SE-south-wide-master-v3.approved-plan.json)，1 組物件輪廓、1 組核定海區 | 完整橙岸／芒草／綠岸跨過原接頭及舊海岸右界；`afterTimber=true`、`ownerLayerOrder=100`。 |

兩張 priority 100 寬景仍使用原 canonical ID 替換來源／frame，沒有把舊圖設成全透明留在清單，也沒有另疊同名小貼片。準備後依 `ownerLayerOrder` 排序，普通 mount 與前景來源選取共用同一排序；BW／SE 寬景可在 W 完整木橋脈絡之後接管完整物件。BW 的輪廓在木橋所在列保持於 x≤9660，而 V3 可見木橋的保守最小 x 為 9666.25；原生格點檢查交集為 0。橋面及其原水下支撐仍來自 W v3，未以新寬景重畫取代。

上述六片與 F→P 接頭是不同配方：F→P 接頭保留前節獨立的裸土 40 logical、海水 σ16 logical 及右海 24 logical 收尾，不得把它們誤寫成所有圖片共用一種模糊。

六處實際 raw PNG → SVG 輪廓 → canvas → PNG 往返 smoke 已通過，`sourceStable=true`；保留為完全不透明的每個物件 RGB 畫素，與其原生來源逐值相同，六張 `opaqueRGBMismatches`／`pngOpaqueRGBMismatches` 都是 0。半透明海水經 canvas 預乘與 PNG 往返仍可能有通道取整；這不是宣稱所有透明畫素 RGB 完全相同。證據為工作區 `artifacts/walkable-world/native-ownership-smoke-v3/report.json`（實際 6 cases）。此 smoke 沒有啟動完整遊戲、WebGL 或尋路，不是普通實景通過。

## W 完整木橋接管區

`wisdom-complete-timber-context` 重用同一張 W v3，沒有另生成或降解析一張橋圖。原生取框 `[200,160,800,180]`，配準世界 frame `(9647.5,2451.25,1000,225)`，兩軸皆為 1.25 倍。它在 afterTimber 階段接管完整橋面、木構與橋前湖水，避免 BW 舊接景右上角再次蓋回半截石坪／水片。

本批停用舊 W 九片橋面的合成流程，橋面直接來自完整 W v3。W 母圖的保守原生通行內框提案為 `[(280,191),(900,191),(900,244),(240,244)]`；實際可走區仍由地形程式與腳底全圈檢查決定，來源框不能代替碰撞驗證。

## F→P 連續接頭 v3

原先十五份來源中的 F→P 新接頭是 `fjord-peninsula-continuous-entry-v3`。完整生成 PNG 為 `860×1829`，SHA-256 為 `c0d9c5da900b4f66167e8b5fe95309643cf8e2f9607e1a550afcd52516dc6b20`；實際只取 `[0,430,860,969]` 配準至 `(0,3500,400,450)`。`registeredNative 860×969` 是這段裁後配準框，不能寫成原始生成高度。其直接參考是既有 F-link v2 與半島 harbor head 在世界 `(0,3300,400,850)` 的真正配準合圖 `400×850`，不是另一張宣稱原生高解析的生成圖。

v1／v2 接頭候選因土紋與既有圖不合、外框切到岩石等原因未採用；其 provenance 保留 `UNACCEPTED` 歷史，不能與 v3 接受或最後遊戲畫面通過混用。v3 的原生圖、裁框及整岸輪廓已由 root 接受，既有接頭配方已準備核對；最新 bake11 原生準備與下節限定操作／瀏覽器驗證已通過。

這個接頭的準備方案讓完整岩岸／草花按二值輪廓交接，不在岸邊寬幅混合。只有已量測的裸土核心套用 40 logical 的端部 alpha；右側深海範圍另須同時通過「新接頭與下方 F2／P head 都是深藍海水」判斷，才取 16 logical sigma 的海水 alpha。最後右緣另有經完整來源框檢視的 24 logical 全海帶，包含白色浪尖，以 smoothstep 將 alpha 降至實際 PNG 最右列的零值；不讓白浪因深藍判斷而留下硬邊。其餘岩岸維持二值 alpha。準備檢查的 RGB 改動數、受保護岸邊非二值 alpha 數及最右列非零 alpha 數皆為 0；這是準備操作的數據，不是實景零接縫的宣稱。

外部唯讀診斷為工作區 `artifacts/walkable-world/art-coasts/context-v3-final-preparation-plan.json`、`prepare-context-v3-preview.py`，以及新增的 `context-v3-right-sea-edge-plan.json`、`preview-context-v3-right-sea-edge.py`；診斷本身沒有修改 app 或證明最後組圖通過。正式準備設定見 [v3 preparation](../../game25D/earth-roads/revisions/coasts/fjord-peninsula-continuous-entry-v3.preparation.js)。原生 PNG 檔案保持，有限 alpha 由一次準備流程產生。

## 當前 prepared 狀態：bake11 與本地限定驗證通過

六處接管是在原 canonical ID 上替換來源、frame 與準備方案，維持 **69 份 prepared PNG**。最後 bake11／check 在來源穩定時完成 69 份逐 RGBA 核對，無準備／解碼錯誤；每份 PNG 的 bytes、SHA 與 RGBA 都精確等同 bake5–10。新增樹枝前景只重用既有 prepared PNG，不增加 bitmap。此處只記錄原生準備；整合狀態及待驗項目另見 [驗證索引](validation.json)。

| bake11 準備及各來源操作證據 | 數值／範圍 |
| --- | --- |
| PNG 數／原生配準畫素總數 | 69／97,002,555 pixels |
| PNG 檔案總容量／完整解碼 RGBA 容量 | 172,611,922 bytes／388,010,220 bytes |
| input-set SHA-256 | `609a3bd876470ff67b2d3f2e2fd187da46e8f6c612c9e2429e6e01959b646d4c` |
| prepared manifest SHA-256 | `5f7bf25d6ff2f853b812af2cdd3d14483b716d2a4aa2f9621986b6f3fdb95999` |
| 原生準備／普通 PNG 解碼 | 69 份均 `RGBAEqual=true`、`sourceStable=true`；離線準備約 23.3863 秒，不是遊戲載入或裝置效能數字 |
| 六處原生物件 smoke | 6 cases、來源穩定、完全不透明物件 RGB 逐畫素相同；不代替完整遊戲 |
| 最後 CPU 物理 | 14 組通過、來源穩定；62 路線、4,675 腳掌、374 動作，21 趟／13,359 幀，28 交接方向與非中央靠岸 |
| 獨立可見路幅／原腳點 | 原 72 路線、5,926 腳掌、35 個負例；13 個普通視窗原腳點；舊點→讀點路線的原 19 腳掌／4 直段均通過，沒有移 fixture 或改繞路 |
| 實際普通視圖與樹前後行走 | bake7 的 13 視窗保留原一項樹枝失敗；六海岸／北境可見完整物件已接受。bake9 限定樹修正的三視窗及 old→reading→front→reading→old 功能往返通過並經 root 親看 |
| 船行與自動下一關 | bake9 真八向／同投影尺度／岸邊反航與正常轉向恢復，兩個海上起點回峽灣；功能與原圖限定接受分開留證 |
| responsive 道路與港口 | bake9 同一平原路幅四種視窗往返；bake10 手機直／橫港口各三階段，標示不碰角色、全在視窗內；原圖接受 |
| Linux WebKitGTK | bake10 六個普通視窗、來源穩定、正常 CA／無私有 override，原圖限定接受；不是實體 Safari |
| 發布 | 尚待 PR／main-root managed Pages、exact merge SHA、正常 TLS 正式站與公開實圖證據 |

bake11 報告為工作區 `artifacts/walkable-world/prepared-build-final11/report.json`，SHA-256 `c5fcdbfff805011ac398473c2012c2248cc5c729d548ca1634c6f9ab944e169f`。PNG 無損 IDAT 重封裝前的原始 blob 共 191,890,664 bytes；封裝前後解碼 RGBA 相同，沒有降低畫素或有損畫質。來源層的 20 份原生 byte-chain 仍是下節的獨立證據，不因準備成功而擴大為遊戲或美術整體通過。

最後物理報告為 `artifacts/walkable-world-movement/regression-upper-fruition-soil-final/report.json`，SHA-256 `1016028bd89a4911e96ecc77a84f299b751c2090b17e5b8c5d3626e46f0261ae`。獨立測試保留原 native／atlas 路幅、半徑、端點及負例；13 腳點與樹前後 19 腳掌／4 直段亦未移動。CPU 證據不代替真正 browser input 或完整美術檢視。

### 準備與物理失敗歷史

bake5 後曾發現 W 右上真木板被地面對角線裁掉，以及 BW 腳點反投影高差約 3.984 px。bake6 的限定修正保留原圖及 atlas `(9610,2540)` fixture，該點反投影誤差約 `1.44e-9` px；但獨立上木板完整橫列後續又抓到四個邊緣腳掌被新花壇 protected 範圍誤擋。bake7 修正所有權優先序，不移周界或 fixture。真正樹前後路線又查出上側裸土缺口；bake8 依原 19 腳掌／4 直段補足支承，最後 CPU、普通視窗原腳點及 bake9 樹深度往返分開留證。以上缺陷均保留，沒有把舊成功改寫為同一來源的整批成功。

| 歷史準備 | input-set SHA-256 | manifest SHA-256 | 範圍 |
| --- | --- | --- | --- |
| bake5 | `db74b5473061763e8cf9e2adb1bf663ab55f3c267b1921dadd61462c25df1684` | `4b3566ccbdfc0e152468ce6520b6d8118e929b3e4028962aae14492fef205e91` | 69 PNG；其後仍發現 W 對角木板與 BW 高度問題。 |
| bake6 | `e9c41a45d299ba378c5f79949994f67bbb0108d3999baeee92b780be1987aa60` | `3f23fc75f4f33515b7ca451578f08baef1cc37859e03bcfc72fc08bad17506e9` | 原生準備通過；較完整的獨立木板上橫列仍查出 owner precedence 衝突。 |
| bake7 | `ed9d0d69d36267d86cb75569c873eeb3d607fc84501e938aa6d9fe8369db6f6b` | `63399448f607b27188430150a86533368cfe2d3a2935d5481ecbff28dc51bf90` | 13 普通視窗保留原樹枝遮擋失敗；限定後續另驗。 |

bake5–11 的 69 份 PNG 位元組相同，輸入與 manifest 仍是不同來源，不能混稱同一次驗收。更早 bake4 為 97,002,750 pixels／183,788,189 bytes，原生準備後仍查出舊接景矩形樹／植物接頭，才加入六處完整物件方案。歷史報告保留在各 `prepared-build-finalN/report.json`，不是當前整體遊戲通過的宣稱。

## 同源粉紅樹前景

bake7 的原普通圖曾漏看小貓頭頸蓋住低粉紅樹枝，原 13 圖審查保留不通過。最後 [native tree foreground](../../game25D/continuous/native-tree-foreground.js)（目前 SHA-256 `e581e27bcdb04a8783e64e157985c6160a2ec61a71150b81fb97c134194ecd96`；bake9 原證據 SHA `888f4ea95307717f106f41ff71a63a93b5b0b22b546d8647cfca9563d6fbd979`，只刪一個末尾 LF，完整程式／資料前綴精確相同）從同一 BW 北岸原生 `1233×1276` PNG／既有 frame 重用真正樹枝與樹幹，4 組外輪廓、41 個真背景孔洞、2,990 原生點；真樹根為深度錨，不是新走路目的地。沒有新增圖檔、renderer、動畫 tick 或以樹外凸包蓋住空隙。

最後輪廓資料有 5 組 CPU 檢查及全部孔洞檢查，來源穩定；三個原腳點普通視窗 old／reading／front 已由 root 親看，獨立美術複核接受限定修正。實際原圓盤 old→reading→front→reading→old 保持同一 canvas／進度，前景 front→back→front，沒有擋路或繞行。功能原報告仍保留 `functional-pass-original-visual-review-pending` 字樣，root 親看真正輸入的 before／front／returned 三張原 PNG 後，另存 `artifacts/walkable-world-qa/actual-tree-depth-roundtrip-final-bake9/root-original-visual-review.json`（SHA-256 `c8fe1cd219ee61fbeabc7d317fd9e56eb4e86ecb8df3746229154762f22b7359`）；接受真孔與前後深度、沒有整土塊誤遮。這份實圖結論及獨立三張靜圖接受與功能原報告分開，不改寫原報告。精確證據見驗證索引的 `treeSourceMask`、`treeFinalNormalViews`、`treeActualDepthRoundtrip`，及工作區 `artifacts/walkable-world/art-coasts/final-bake9-tree-foreground-independent-review.json`（SHA-256 `2dface85f468c727c5226da5a8c96935ab9cad41681cf3ad4adedc6c4a8f89f4`）。

## 船行、手機標示與跨瀏覽器限定驗證

bake9 真八向船行使用先由原圖指定的開闊西灣 atlas `(632.5,2425)`；每向重置相同位置與前一基準朝向，八向均由真圓盤輸入，並核對實際顯示船體。相同正交投影下船陸貓尺度均為 1.0；原岸邊窄水域反航、短程正常轉向恢復保持同 canvas／進度與速度 8.4，沒有白尾線。root 親看 13 張原 PNG，接受範圍限於這些畫面與動作。原累積近碼頭測試在東向觸固定渡船木身的失敗保留；只讀來源鑑別將實際木身與後續純藍 buffer 分開，沒有放寬 hull／水域。另有原圖開闊水面 128 條平滑轉向軌跡／1,312 個船體幀的完整矩陣證據。

bake9 兩段海上真按鈕自動下一關，從 F 海口與北境入口皆抵達峽灣 `confidence_lagoon` 岸上；海口範圍最低 world x 56.04167，遠港參考 43.80208，沒有先繞到西遠港。root 親看四張 before／after 原圖。四種 responsive 道路案為同一平原上路幅在 iPad 直／橫 DPR2 與手機直／橫 DPR3 真圓盤往返，QA 親看 12 張 before／after／returned 原圖；這不是全部 72 路線乘四種視窗。

bake9 手機港口曾抓到真正世界標示縮放原點錯位：scale 1.35 帶來約 11.9 px 垂直／16.98 px 水平偏移，侵入角色避讓範圍。bake10 只對世界標示加 `transform-origin:0 0`，總覽保持 `50% 100%`；原物理、helper、fixture、斷言及餘量未改。直／橫兩案各三個岸上／安全水面／返岸階段通過，標示均在視窗內、角色避讓重疊面積 0，實際與預期位置誤差各不逾 0.01530／0.01255 CSS px；QA 親看合計六張原 PNG，root 另親看兩張安全水面圖。原失敗報告保留。

bake10 原生 Linux WebKitGTK 六個普通畫面（王都完整木橋、峽灣碼頭、完整尺寸船、北境慧島前樑、原樹腳點、竹林淨路）均掛入 69 PNG、來源穩定、正常 CA／`acceptInsecureCerts=false`，沒有私有 build、CSS 或 camera override；六個 session 全關閉。QA 親看全部六張原 PNG，root 另親看船、北境前樑及樹腳點，接受限定可見範圍。

bake11 最後只刪兩個 JS 各一個末尾 LF；`artifacts/walkable-world/final-whitespace-only-hygiene/equivalence.json`（SHA-256 `66f148f2be58f7d75c076cdb9ee073910552bd6ebc8d6ab686a7c92df4980278`）證明完整程式／資料前綴精確相同，69 PNG 與 bake10 逐檔位元組相同。操作原報告仍按 bake9／10 的來源保存，功能報告的 `functional-pass-original-visual-review-pending` 不改寫；後續原圖接受另存 root／personal review。精確報告及 review SHA 見 [HANDOFF](../HANDOFF.md) 與 [驗證索引](validation.json)。本地列明範圍通過；發布／正式站證據仍待完成。

## 完整物件、原檔及畫質

- E 舊北側屋頂／金棚／柱片及 F 舊碼頭柱、繩索、貨箱、舊石坪裁片分別在兩份 registry 列明退場；半島舊欄杆、燈柱、重複港門也不能由前景遮罩重新帶回。新圖內保留的房屋、碼頭與樹仍須完整。
- 舊 `game25D/earth-roads/assets/` 圖片保留；採用的二十份新生成 PNG、prompt 與 provenance 留在 `revisions/mainland/`、`revisions/coasts/`。F-link v1、S v1 保留為後續生成的直接參考，不代表目前啟用。未採用的 F→P 接頭 v1／v2 與 W v1／v2 均保留來源／失敗紀錄，不計入採用數。
- 選用 PNG 逐檔與工具輸出的原生 PNG 核對 SHA-256；沒有改寫這些來源 PNG 的 RGB、銳化、縮圖或偽稱 4K。舊原圖保留並不代表新生成圖或組圖結果逐像素等於舊圖。
- 本批正式畫質維持 PNG；沒有啟用 WebP／JPEG、有損品質降低或降低畫素數。既有離線準備仍會裁取、配準、合成 alpha 與 PNG 無損封裝；這些是明列的準備操作，不是原生生成解析度，也不是宣稱全部 RGB 未經配準。
- 因此不能聲稱刪除版本選單就縮小全部美術容量。本批沿用完整 PNG 解碼後進入遊戲的流程，沒有加入區域延後載入、離線包或新的快取系統。

## 實圖觀察與仍待驗證

下列是本批開發階段的實際觀察；不能合併冒稱同一凍結來源的最終通過：

| 階段 | 已確認事項 | 範圍與限制 |
| --- | --- | --- |
| 原生採用候選 | E／B／W v3 與首批八張 coast 候選分開逐張檢視；確認完整物件與主要修正。 | 是來源美術檢視，不是完整遊戲通行或遮擋驗收。 |
| dev1 實際 Chromium 組圖 | 找到 W 橋前舊石墩／水片與 E 右街屋半屋頂。前者對到 BW 右界，後者對到 EB 左界。 | 原始失敗圖保留；沒有將其改寫為通過，也沒有誤稱是地形像素或已退場前景造成。 |
| dev2 實際 Chromium W／E 原圖 | W 舊石墩／水片已消失，整段木橋及前緣完整；E 半屋頂已消失，主 café 屋頂、棚、碼頭與鄰近松樹完整。 | 精確腳點、無 fallback；該開發批次仍標記來源非凍結，僅證明這兩個畫面已修。E 左上低草緣仍有短小較直的起點，未宣稱零色差／零接縫。 |
| bake4 普通實景與後續六處 audit | 既有 W／E 修正保持，但查出 FS 南岸、SE 南北、EB 南岸、BW 南北的舊接景／母圖邊界問題；舊 EB 北岸輪廓未發現同類重大破圖。 | 失敗原圖與 exact frame／source 鑑別保留，沒有以來源 hash 或先前 PNG 準備成功推翻實圖發現。 |
| 六處完整物件方案與兩張寬景 | 不採用全類海岸改後台，也淘汰窄 L 貼片；逐張檢視完整新景與自然物件輪廓，來源／CPU context 經獨立複核。 | 只證明可進準備／實圖驗證。新 BW 花丘樹圈位置與原腳點需由地形及普通遊戲另核。 |
| native ownership smoke-v3 | 6 個原生 source/SVG/canvas/PNG 往返 case，來源穩定，完全不透明物件每畫素 RGB 一致。 | 沒有執行完整遊戲；bake9 原生準備與另行 14 組 CPU 物理通過；同源樹修正另有普通圖與真正輸入，其他操作／瀏覽器結果見下列各自來源範圍。 |
| bake7 的 13 普通視窗 | 六處新海岸與三個北境視窗的完整物件可見範圍接受；W 舊讀點的頭頸遮低樹枝另留失敗。 | 原報告及獨立複核不改為整體 13 PASS。EB 北岸 47 點曲邊外，完整蕨／兩顆灰石旁仍有小幅草筆觸密度差；非矩形裁框、半竹或半岩，保留 minor。 |
| bake9 的三個樹普通視窗與真圓盤往返 | 同源樹枝遮頭頸、真孔留身腳，新讀點／樹前清楚；真正 old→read→front→read→old 不擋路、不繞路，深度前→後→前。 | 限定修正接受，沒有重拍或改寫原 13 張與原失敗；後續船行／auto／responsive／GTK 另依來源驗證，發布仍待完成。 |

開發實圖與逐檔來源證據位於工作區 `artifacts/walkable-world-qa/dev-art-v1/`、`dev-art-v2/`，來源鑑別位於 `artifacts/sutrazen-clear-roads-mainland/dev1-source-layer-identification.json`；最終可攜驗收紀錄應另由整合結果列出。桌面 Chromium／Linux WebKitGTK 與觸控模擬不等於實體 iPad／iPhone Safari 或已安裝 App／PWA 測試。

本文件的只讀來源核對已對當前 registry 二十份唯一新原生 PNG 檢查：PNG 尺寸、來源 SHA、實際 prompt SHA、provenance，以及所記錄工具原生成 PNG 的位元組完全一致；六個輪廓方案檔的 SHA 也全部精確等同 registry 的 `reviewSHA256`。舊 `earth-roads/assets` 相對基準無修改。完整逐檔結果為工作區 `artifacts/walkable-world/documentation-drafts/current20-native-source-byte-chain.json`，SHA-256 `c5fdc56924549c95b5d0381f7357e0ef284b556627f007c0b3e640578ca9d1b5`。部分 provenance 保留生成當時尚未驗收的歷史狀態；目前選用以 registry 與後續核可／複核為準，不能把歷史未採用小貼片改寫成通過。

配準與輪廓數值取自目前有效 registry。這次文件／來源鏈工作只更新 artwork、PROJECT 與 HANDOFF 文件，沒有修改 app、美術 PNG、地形或舊素材；最後遊戲、物理腳點與發布狀態由整合結果另行記錄。
