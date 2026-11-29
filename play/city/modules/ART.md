# 模組化城池：透明彩繪素材與座標

> 2026-11-30 守門熊向左：只改x650→620，y420／138×195保持；真實alpha輪廓與身門分開，意門／身門字牌可見。透明button框交集不等於畫像相撞；原熊圖、所有其他城景與美術版本保持。

> 2026-11-30 北側配置與清晰城牆：熊恢復138×195於(650,420)；池(800,40)、200×80、字在池中央；四正勤花園及後續勤光效(1310,185)。舌門中心Y700，路牌底邊634→614同步避讓上移。city_outline改獨立1448×1086新PNG，imageRect擬合舊355×268邏輯平面，仍用1040×690牆框，其餘五門不移。原atlas／所有舊PNG保持。完整證據見 [本輪記錄](../../../docs/play/city-north-layout/README.md)。

> 2026-11-29 四禪靜水與牆邊字牌：`jhana_garden` 改用獨立 `jhana-still-pool-concept.png`，只有一池清水與石岸，沒有貓／庭園／額外光圈；城池／通知／說明均名「四禪靜水」。池仍在(1310,185)，圖框240×120，原四景atlas及各分景sprite保持作歷史來源。念熊改(640,420)、108×153，避開身門整個圖框與意門字牌。城界字牌右邊固定world666，第7階起中心Y730貼牆，80px兩行、原字級、左右padding4；第2–6階仍Y800避昏沉名牌。道路字牌前輪位置不動。

> 2026-11-29 舌門字牌避讓：道路的「道路與善行生活」移到內側路面、右邊固定於世界x824.98、底邊固定y634.01；原本也被同一座門遮住的「城界與五陰觀察角」移至左下岸邊，右邊固定x650.03、垂直中心y800.04。transform origin讓文字隨鏡頭縮放時仍保留這些邊界，不移道路／城門原圖。四禪庭園與定光效同步往左50世界像素至(1310,185)，原尺寸保持。

> 2026-11-29 城外景物配置：移除熊的 `faculty-mindfulness`／`awakening-mindfulness` 兩個光環slot。四禪庭園改(1360,185)、330×190，其定光效同點；五根五力樹改(1480,545)、230×170。七覺支六位夥伴分布於城外草地與河岸，念熊仍在城內。原果位導覽以 `retired:true`、空slots撤除畫面／inventory／通知，穩定ID保留給舊備份及十四階段；原PNG與provenance不刪改。

> 2026-11-29 守門熊城內站位：作者要求較小、往上，`mindfulness-guardian` 從(565,530)、138×195改為(565,460)、108×153；原熊PNG與心聲胸像不變。五根／七覺支的念光環同移至(565,460)，寬155→122，使角色、光環與城牆內側站位一致。

> 2026-11-29 斜向城門更新：左右四門使用新 `assets/diagonal-gates-concept.png` 的兩種互補側視，左上／右下為 `/`、右上／左下為 `\`；門柱仍垂直，門面、屋簷與牆腳順著斜牆，沒有旋轉整棟建築。四個插槽依牆腳重新定位，熊與四禪庭園連同各自光環小幅移開以露出門洞／小景。正面眼門、舌門及原 atlas 保持。提示、原件雜湊、舊四門座標留於 provenance。

> 2026-11-29 念守門人更新：`mindfulness_guard` 改用已保存的 `assets/mindfulness-bear-gatekeeper-fullbody-concept.png`，棕黑毛、綠披肩、木杖與兩把城門鑰匙，全身完整；舊 cast 圖及其座標留於 provenance 的 `previousMindfulnessGuard`。這是作者指定森林守護熊的遊戲延伸造型。NPC 依十四階段沿各自路徑逐步離開城中心，最後五蓋與波旬全部位於城界外，並不表示讀完即有修證。

> 2026-11-26 波旬更新：目前 `mara` sprite 改用 `assets/mara-masked-fullbody.png`，保留紫色戲面具、斗篷、蝙蝠翅膀及完整漂浮雙腳；揭面後 PNG 只作預留。下列原概念稿描述與生成來源保留為歷史紀錄。現行 metadata 已同步 `art.js`／`generated-provenance.json`，詳 [新素材來源](../../../docs/play/mara-mask/asset-provenance.json)。

2026-11-23。這批素材是以既有角色、城池與繪本為依據製作的遊戲概念美術；不是經典插圖的史實復原，也不把閱讀完成當作修證。新圖的標牌、對話、書名、經號與操作符號一律由網頁呈現。

## 實際檔案與程式契約

`art.js` 匯出 `ground`、`sprites`、`ART_MANIFEST`、`WORLD_SIZE` 與 `CITY_MODULE_ART`。世界座標為 1600×900；底圖原生 1672×941，比例相容。

```js
ground = {url, src, width, height, sha256, ...};
sprites[key] = {
  url, src, x, y, w, h, atlasWidth, atlasHeight,
  cellRect, alpha32Bounds, sourceSHA256, ...
};
CITY_MODULE_ART = {ground, sprites, ...sprites};
```

`x/y/w/h` 通常是來源 PNG 的像素座標，左上原點，供 SVG `viewBox` 使用。現用 `city_outline` 是唯一例外：viewBox為舊355×268邏輯平面，新1448×1086 PNG透過 `imageRect` 映至此平面，alpha32外框回到舊[8,8,347,260]；外層仍meet。`atlasWidth/Height` 保持真實原件尺寸。這只是SVG顯示配位，沒有修改PNG像素。每個物件依格內 Alpha≥32 的主要輪廓加 8px 邊距，限制在原格內；這是**顯示座標**，沒有裁切或改寫 PNG。`cellRect` 保留原分格範圍。最外圈可能有透明度很低的水彩細粒；透明像素的底 RGB 可能呈棕色，不能將 RGB 預覽誤認為不透明背景。

| 檔案 | 原生尺寸／分格 | 用途 |
|---|---|---|
| `assets/ground-concept.png` | 1672×941，RGB | 留空草地、外緣花草與岸水；沒有既有整城、人物或道路烙在底圖。 |
| `assets/gates-atlas-concept.png` | 1536×1024，3×2 | 六個完整門樓，各格512×512。 |
| `assets/diagonal-gates-concept.png` | 2172×724，2×1，RGBA | 兩種真正側視的斜門；SVG 分格選取，PNG 原件不裁改。 |
| `assets/city-wall-highres-concept.png` | 1448×1086，RGBA | 獨立高解析石牆，imageRect配位保留原牆框與門腳。 |
| `assets/buildings-atlas-concept.png` | 1536×1024，4×3 | 十二種地基／章節物件；列界 y=0、341、683、1024。 |
| `assets/cast-atlas-concept.png` | 1536×1024，3×2 | 城主、念守門人、黑白使、三花使、獨立開卷、雙使合組。 |
| `assets/jhanas-atlas-concept.png` | 1254×1254，2×2 | 四個既有四禪譬喻的小景。 |
| `assets/jhana-still-pool-concept.png` | 1586×992，RGBA | 現用四禪靜水：單一無人物水池；原件逐byte保存，僅SVG viewBox取顯示範圍。 |
| `assets/hindrances-atlas-concept.png` | 1254×1254，2×2 | 貪欲、瞋恚、昏沉、掉悔四位角色。 |
| `assets/companions-atlas-concept.png` | 1536×1024，3×2 | 貓頭鷹、兔、藍鳥、龜、蓮花、鹿；念沿用同一位守門人。 |
| `assets/mindfulness-bear-gatekeeper-fullbody-concept.png` | 1024×1536，RGBA | 作者選用的完整念守門熊；城池全身與角色心聲胸像同源，心聲以SVG viewBox取臉／肩部，PNG逐byte保持。 |
| `assets/mara-fullbody-concept.png` | 1024×1536，RGBA | 依既有波旬肖像延伸的完整浮空身體、斗篷下擺與雙腳；原肖像不變。 |

所有新 PNG 均由 `image_gen.imagegen` 生成／編輯，透明 atlas 指定 `transparent_background:true`；生成原件保留於 `/workspace/generated_images/`，以 `copyfile` 逐位元複製入倉庫。未使用 Python、SVG 或 CSS 重繪像素、去背、補畫、裁圖、重新編碼；PIL 僅讀取尺寸、透明度、分格邊界與輪廓資料。新 atlas 分格界線最大 Alpha 為 3/255，沒有角色主要輪廓跨到相鄰格。

精確原件位置、原生尺寸、檔案 bytes、SHA-256、透明度與45個主要 sprite 的座標見 `assets/generated-provenance.json`。五蓋與夥伴另有各自完整生成提示及校正紀錄：`assets/hindrances-atlas-concept.provenance.json`、`assets/companions-atlas-concept.provenance.json`。

## 十四組獎勵與素材

| 閱讀關卡 | 主要美術 key／可分件 |
|---|---|
| 四聖諦 | `truth_dock`：沿用獨立法輪碼頭 PNG；免費初始四大花園 `base_garden` 與識城主 `city_lord` 不冒充已讀五陰。 |
| 五陰 | `city_outline` 低城界＋`aggregates_corner` 日常觀察角。 |
| 六處 | `gate_n/ne/se/s/sw/nw`，六門作固定插槽；不是六棟任意旋轉的相同平面圖示。 |
| 十二因緣 | `conditions_wheel` 城側輪庭，中央四大花園不變。 |
| 八正道與十善業道 | `noble_path` 道路與空白路石；文字由 HTML 提供。 |
| 四不壞淨與六念 | `confidence_harbor` 六燈小亭。 |
| 四念處與四顛倒 | `mindfulness_guard` 同一位念守門熊（綠披肩、木杖、城門鑰匙）；另保留 `guard_post` 值守台。 |
| 四正勤 | `effort_garden` 四種照料狀態的花床。 |
| 安那般那與止觀 | `calm_messenger`、`insight_messenger`、`messenger_pair`、`scroll`、`bamboo`；`messengers` 為兩使合組加卷軸附件。 |
| 四如意足 | `endeavor_boat` 空舟，沒有把旅人烙在船上。 |
| 四禪 | 現用 `jhana_garden` 為單一無人物靜水池；`jhana_bath/spring/lotus/cloth` 四個舊小景只保留來源，不再組成現用模組。 |
| 五根五力 | `faculties_links` 五色花／根裝飾，實際連動仍呼應既有區域；不複製念或另蓋定力建築。 |
| 七覺支 | `companion_owl/rabbit/bird/turtle/lotus/deer` 六位既有夥伴；念由既有 `mindfulness_guard` 延續。 |
| 四向四果與十結 | `fruition_guide` 河岸回望平台、白花與鬆開繩意象；不表示玩家已得果。 |

`messengers.attachments` 宣告獨立 `scroll` 的相對位置百分比。場景若另放可點卷軸，應關閉合組內的預設附件，避免出現兩張卷軸。雙使、卷軸、守門人與城主各有真實透明彩繪來源，不以幾何占位符替代。

`city_lord.attachments` 沿用既有 `city-lord-facial-hair-layer.png` 的真實透明毛髮圖，key 為 `lord_facial_hair`。位置相對城主 viewBox 為左22.4%、上39%、寬70.3%、高36.8%，覆蓋新 cast 稿鬍間剩下的小口部；已實際以網頁 SVG 合成檢查，鼻、雙眼、皇冠與耳朵保留，沒有以幾何圖形補畫。新 cast PNG 與既有毛髮 PNG 都未改動。

SVG 引用 atlas 時，來源 image 必須裁切在自己的 viewBox 範圍內，包含 nested attachments；單靠 `preserveAspectRatio="meet"` 會在長寬比不同的容器中洩漏鄰格。這是顯示層裁切，與修改來源 PNG 不同。

NPC keys 為 `mara`、`hindrance_desire`、`hindrance_anger`、`hindrance_sloth`、`hindrance_restlessness`、`hindrance_doubt`；`lord`、`guardian`、`hindrance_ill_will` 等是相同 sprite 的程式別名，不是新增人物。

## 生成依據與提示重點

1. **共用城池／角色風格來源**：先檢視 `play/visual-v2/assets/city-scroll-audience-concept.png`。草地底圖要求移除全部建築、城門、人物、道路及廣場，只保留明亮草地、邊緣植被與水岸，為獨立模組留空。六門要求3×2等格，保留橘瓦、淺石與固定俯視戰棋相機，畫出不同方向的門樓；無人物、標牌或文字。
2. **建設 atlas**：4×3依序為四大花園、低六角城界、日常觀察角、緣起輪庭、八路石道路、六燈亭、值守台、四正勤四花床、竹林溪流、空舟、五色根花、河岸回望台。各件保持局部地基、透明間距，沒有完整城景矩形背景，沒有大型宮殿取代每本獎勵。
3. **城中 cast**：以同一城圖編輯取得完整城主、念、黑白／三花使、獨立空白卷軸及兩使合組；保留暖棕眼、既有衣裝與毛色，不新增異色眼、角或面具。小皇冠、八字鬍與山羊鬍保留；角色全身、耳冠與腳完整。新稿不是原城圖的逐像素機械裁切，角色一致性仍由作者檢查。
4. **四禪小景**：先檢視 `four-jhanas/assets/S10.webp`，依木盆澡粉、湧泉、蓮池、白布覆身四個既有譬喻編輯為獨立小景，移除原圖表格與全部字牌；不是經典逐字內容或修行效果保證。
5. **五蓋**：以 `anapana/assets/S03.webp` 與 `four-jhanas/assets/S05.webp` 為角色來源；疑直接沿用已獨立透明 PNG，不重生第五隻。
6. **七覺支**：以 `seven-factors/assets/12.webp` 的六位既有夥伴為來源，保留衣物／道具與外觀，去除原標籤及中心念貓。第一版鹿耳跨格未使用；第二版縮入各格後才交付。
7. **既有獨立圖**：法輪碼頭及 `doubt-creature-concept.png` 沿用原件與原來源紀錄。波旬以 `play/story/assets/mara-portrait-concept.png` 為身份參考，用 imagegen 延伸為新檔 `mara-fullbody-concept.png`，保留棕琥珀雙眼、紅橘角、金色眼罩造型額飾與紫金披風，補完整下擺、兩空手及兩垂腳；沒有手持橘貓面具。原肖像逐位元保護，仍供原有對話使用；新圖不是將胸像改名為全身。完整提示與來源雜湊見 `assets/mara-fullbody-concept.provenance.json`。

## 美術限制與法義界線

- 斜門已在固定四個牆段依牆腳校位；城界原圖仍只有四處缺口，建築疊放是這組固定構圖的組裝方式，並非可在任何位置無縫拼接的通用建築瓦片套件。
- 角色為完整靜態 sprites，可用少量位移、浮動、暖光及獨立汗滴演出；尚無正式走路／轉身／開門動畫幀，不能宣稱完成逐幀角色動畫。
- 四大花園、六門、念、識、止觀雙使與道路的法義標示依 SN35.245 主城骨架；法輪碼頭、花園、小舟、七夥伴等為繪本遊戲延伸。漢譯《雜阿含》1175 的四門／四守門者只作平行對讀，不混成此六門城的配置。
- 全部文字與互動熱區在 HTML／SVG 文字層，原生 PNG 沒有新增中文標牌。換介面語言不等於已翻譯原有十四本繪本。
