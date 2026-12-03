# 北海五根五力群島與七覺支北境：原繪本美術研究

2026-12-02，只讀研究。沒有改動遊戲、繪本、經文或存檔，也沒有啟動瀏覽器/GPU。已實看五根 S02–S10 原圖；七覺支 S11–S12 由研究代理實看，S11 亦由主研究者親看。所有座標為原圖左上原點的約略像素 `[left,top,right,bottom]`，誤差約 ±15–20 px，只供認物參考，不是可直接用的裁切或碰撞遮罩。

## 最少參考圖組

最多五個 imagegen 參照槽、另需一張船隻風格時，建議：

1. `/workspace/sutrazen-map/docs/five-roots-powers/assets/S03.png` — 1672×941，唯一必放的五根全覽；五種物件與五個原牌名全在一張。
2. `/workspace/sutrazen-map/docs/five-roots-powers/assets/S05.png` — 1671×941，精進苗圃、澆水壺、鏟子與拔草細節。
3. `/workspace/sutrazen-map/docs/five-roots-powers/assets/S06.png` — 1672×941，念觀察台、雙筒望遠鏡、觀察本與燈籠細節。
4. `/workspace/sutrazen-map/docs/seven-factors/images/11.jpeg` — 1671×941，念蓮燈、左右火候與六位夥伴的關係。
5. 新渡船風格參照由美術代理提供。

若不需船隻參照，第五槽可用 `/workspace/sutrazen-map/docs/seven-factors/images/12.jpeg`（1672×941），補完整七夥伴與中央蓮燈。慧島若需強化獨特輪廓，可先唯讀看 S08.png；不必把五個詳圖全部塞進參照槽。

## 五島各自可辨識的原物件

原圖 S03、S09 是同一座島內五區，本次拆成五座暖綠小島是獲授權的新地理構圖；不是說經文原來描述五座島。

| 新島名 | 原書可識別地標，優先保留 | S03 全覽約略 bounds | 近景原圖與 bounds |
| --- | --- | --- | --- |
| 信 | 金色佛塔、分層石臺與上行石階；S04 也有小佛龕、三只缽。缽只是原畫可見物，不將三缽硬解作三寶。 | 塔院 `[594,123,859,310]` | S04.png 1671×941：大塔 `[1085,63,1415,362]`，小佛龕 `[792,254,995,459]`，缽 `[1155,555,1391,664]` |
| 精進 | 有木欄的苗圃/花田，青苗成行；可見鐵澆水壺、鏟子與連根拔起的刺草，明確有除草護苗的工作感。 | 苗圃 `[939,242,1326,370]` | S05.png 1671×941：澆水壺 `[1007,301,1218,465]`，鏟子 `[857,517,944,617]`，拔起刺草 `[184,410,549,607]`，田畦 `[94,359,1607,828]` |
| 念 | 溪邊有單斜竹/木頂的開放觀察台，一盞暖黃燈；雙筒望遠鏡與攤開的花葉觀察本使它與一般亭子不同。 | 木台 `[308,281,557,515]`，燈 `[435,320,485,388]`，本子 `[430,453,507,484]` | S06.png 1672×941：木台/棚 `[0,53,772,736]`，望遠鏡 `[499,410,581,468]`，觀察本 `[319,588,510,657]`，燈 `[379,132,461,268]` |
| 定 | 厚實大樹根、樹蔭下透明蓮池與平滑靜坐石；主要是自然景物，避免再蓋一棟亭。 | 大樹 `[707,334,1189,611]`，根 `[816,478,1121,611]`，前池 `[596,606,844,703]` | S07.png 1672×941：靜坐石 `[606,528,1070,670]`，水面 `[215,431,1503,856]`，左蓮 `[365,494,599,609]`，前蓮 `[1002,627,1332,796]` |
| 慧 | 曲折向上的石階到高處開闊觀景點，亮光與可看清出路的視野；不是再用信島的金塔或念島的望遠鏡。 | 石階 `[1286,389,1429,601]`，明亮高點 `[1280,331,1423,423]` | S08.png 1672×941：高處明亮臺地/出口 `[999,316,1566,470]`，上行石路 `[796,449,1461,938]`，暗谷 `[51,187,896,651]`。另 S10.png 1670×941 的裸露屋架/棟樑 `[50,58,1078,747]` 是可選且有經文依據的『慧為其首』次要物，不必加上以免像第五座亭。 |

近景原檔完整路徑均以 `/workspace/sutrazen-map/docs/five-roots-powers/assets/` 為首；正式閱讀器同尺寸衍生版在 `/workspace/sutrazen-map/five-roots-powers/assets/S0x.webp`。

## 「根與力」如何成對，不能做成十種神器

原書 S01/S02 明說同樣信、精進、念、定、慧，從不同角度稱根或力；S09 再次說不是另五種修行。SN48.43 原引文為「信根者，可謂信力；信力者，可謂信根」等。原美術 S03 是晴天五區，S09 是同一五區在風雨中仍穩住。因此每一島可以是一個『信根/信力』等共同地點、同一組原物件；不要新增一個根神器與另一個力神器，也不要說根升級後才變成力。

| 根/力這一對 | 原書現成經文配對 | 圖像及口白的教學作用 |
| --- | --- | --- |
| 信根／信力 | 四不壞淨：佛、法、僧、戒；SA646/647/675 | 方向扎根、淨信不易被外說動搖；佛塔石臺是原插畫地標。 |
| 精進根／精進力 | 四正斷/四正勤；SA646/647/675 | 防未生不善、斷已生不善、生未生善、住增已生善；除草、護苗是原口白的教學譬喻。 |
| 念根／念力 | 四念處；SA646/647/675 | 持續正念正知，清楚知道身受心法當下狀態；觀測站是口白明示譬喻，望遠鏡/本子是原畫物件。 |
| 定根／定力 | 四禪；SA646/647/675 | 收攝安住而不散亂，如漸平靜的水面；蓮池/坐石/樹蔭是原畫。 |
| 慧根／慧力 | 四聖諦；SA646/647/675 | 如實看清苦、集、滅、道；站上高處看清谷地、水流、出口與道路是原口白。SA654 的棟樑攝持譬喻另見 S10。 |

經文與原稿來源：

- `/workspace/sutrazen-map/docs/five-roots-powers/storyboard.md`，S01–S10。
- `/workspace/sutrazen-map/docs/five-roots-powers/verified-sources.json` 與 `scripture-catalog.json`。
- `/workspace/sutrazen-map/docs/five-roots-powers/canonical/sa646.html`、`sa647.html`、`sa675.html`、`sa654.html`、`sn48.43.html`。
- `/workspace/sutrazen-map/five-roots-powers/book/book-data.js` 保留原十幕與原圖對應。

## 七覺支與新雪山的轉譯原則

下方為七覺支原圖的獨立只讀研究。用戶要七峰、中央念峰營火，是新地理設計：原 S11 中央念持的是蓮花小燈，不是原來就坐在中央營火前。可讓中央新營火取適中火候、旁保留蓮燈、眺望其餘六峰，並清楚保留原書兩組調整作用。用戶峰短名『息』對應原書『輕安／猗息』含義，不是新增第八因子。


---

# Original 七覺支 reference research

Read-only product research, 2026-12-02. Coordinates below are approximate native pixels, measured visually from the unscaled original image; format `[left, top, right, bottom]`, tolerance about 15 px. They identify reference objects, not production collision or extraction masks.

## Best two original page images

1. `/workspace/sutrazen-map/docs/seven-factors/images/11.jpeg` — **1671 × 941**, S11「看火候，調整用功」. Runtime derivative `/workspace/sutrazen-map/seven-factors/assets/11.webp`, same dimensions. This is the strongest original reference for the central 念/fire-regulation relationship.
2. `/workspace/sutrazen-map/docs/seven-factors/images/12.jpeg` — **1672 × 941**, S12「七覺支總結」. Runtime derivative `/workspace/sutrazen-map/seven-factors/assets/12.webp`, same dimensions. This is the strongest original reference for the central 念 lantern / lotus and the complete six helper characters.

Both original pages were inspected with `tools.view_image`. Their text labels are baked into the original art. The central object is a glowing lantern containing a lotus, carried by a kitten; there is no literal heart-shaped object. Seven snowy mountains are a new geographic interpretation, not an original book illustration or scripture claim.

## S11 native reference bounds

| Object | Approximate `[l,t,r,b]` |
| --- | --- |
| Central kitten / 念 | `[694,294,982,683]` |
| Central lantern, including handle/base | `[773,455,906,646]` |
| Lotus inside central lantern | `[809,582,872,628]` |
| Left small campfire, stone ring and logs | `[309,546,562,698]` |
| Left flame alone | `[386,538,488,646]` |
| Left sleepy kitten and mat | `[21,344,384,654]` |
| Right large campfire, stone ring and logs | `[1270,370,1660,732]` |
| Right flame alone | `[1353,372,1582,644]` |
| Right agitated kitten and mat | `[1103,333,1410,678]` |
| 擇法 owl | `[48,108,246,291]` |
| 擇法 scroll | `[177,157,322,285]` |
| 精進 rabbit | `[299,202,464,350]` |
| 精進 hoe | `[439,279,537,359]` |
| 喜 bird | `[397,83,554,212]` |
| 輕安 turtle | `[1168,153,1337,274]` |
| 定 pink lotus and leaves | `[1283,235,1467,333]` |
| 捨 deer | `[1472,129,1645,304]` |

## S12 native reference bounds

| Object | Approximate `[l,t,r,b]` |
| --- | --- |
| Central kitten / 念 | `[665,243,1011,727]` |
| Central lantern, including handle/base | `[775,458,915,690]` |
| Lotus inside central lantern | `[801,610,884,666]` |
| 擇法 owl | `[290,62,522,301]` |
| 擇法 scroll | `[451,129,627,281]` |
| 精進 rabbit | `[172,303,393,535]` |
| 精進 hoe | `[341,392,485,495]` |
| 喜 bird | `[710,17,951,166]` |
| 輕安 turtle | `[1113,100,1348,259]` |
| 定 pink lotus and leaves | `[1220,326,1527,497]` |
| 捨 deer | `[1143,526,1379,755]` |

## Source-supported seven-factor mapping

Sources inspected: `/workspace/sutrazen-map/seven-factors/book/book-data.js`, `/workspace/sutrazen-map/docs/seven-factors/storyboard.md`, original illustrations. Book data and storyboard agree on S04–S12. Scripture associations below are the existing authored book associations; none are newly invented.

| Requested peak | Original book term / scene | Existing meaning and original visual vocabulary |
| --- | --- | --- |
| 念 | 念 S04; central lantern S11–12 | Four establishments of mindfulness; clearly know body, feeling, mind and phenomena. Leaf-like thoughts pass without following them. SA713/715. Central kitten with lantern; SA714「念覺分者，一切兼助」supports observing what the other factors currently need. |
| 擇法 | 擇法 S05 | Distinguish wholesome and unwholesome; recognize seedlings versus weeds. SA713. Original helper is owl with scroll. |
| 精進 | 精進 S06 | Prevent/abandon unwholesome and arouse/grow wholesome; original kitten waters and tends young plants. SA713/715; narration explicitly relates the four right efforts. Helper is red-headband rabbit carrying hoe. |
| 喜 | 喜 S07 | Clear joy as wholesome qualities grow; original kitten rejoices beside flowering cultivated plants. SA713. Helper is cheerful yellow/blue bird. |
| 息 | **輕安** S08; quotes「猗息」「猗覺分」 | Body and mind settle, soft and stable while awake; original close-up kitten with floating dandelion seeds. SA713. Helper is calm turtle. Requested short peak label「息」must retain this existing meaning; do not relabel original baked artwork. |
| 定 | 定 S09 | Mind gathers and rests steadily as calm lake water. SA713. Original helper is serene pink lotus with closed eyes. |
| 捨 | 捨 S10 | Greed and distress cease; even, stable mind amid liking/disliking. SA810「貪憂則滅，得平等捨」and SA713. Original lake is sunlit left and rainy right while kitten remains calm. Helper is resting deer. |

S11 / SA714 supplies the key spatial grouping: when dull and weak, cultivate **擇法、精進、喜** like adding dry wood to a small fire; when agitated, cultivate **猗/輕安、定、捨** to settle; **念** assists throughout. In the original composition the first three occupy the warm left and the settling three the cool right. S12 / MN10 summarizes knowing whether each factor is present, bringing up the absent and developing the present to fulfillment.

Useful source lines in storyboard.md: term convention 5; 念 57; 擇法 81; 精進 99; 喜 117; 輕安 133; 定 149; 捨 165; S11 183; SA714 quotations 205,207,209; S12 211.

No product source edited; no browser/GPU used.
