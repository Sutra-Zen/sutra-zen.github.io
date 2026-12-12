# 海口遮擋保留修正（F）

F 修正海口一張畫作的遮擋責任：`fjord-sea-mouth` 不再套用新增海水透明遮罩。這張原生畫作不只是海水材質，也覆蓋下層被裁切的舊崖岸及區域天空；D 將其海水區透明後，反而讓這些不該露出的下層圖像重現。F 保留整張海口圖原有 alpha，其他海面接合仍沿用原修正。

本次僅從海面遮罩名單排除 `fjord-sea-mouth`，並將模組版本更新為 `ocean-context-20261212-2`。目前套用 **18 張圖像、世界與全覽共 36 個節點**；兩份海口圖仍使用原圖，但新增遮罩的 computed value 均為 `none`。沒有刪除或重畫海口、改寫原生 RGB、移動畫作、改變共用海面 UV，也沒有調整碰撞、航速、故事或存檔流程。

## 相同相機的因果診斷

[原始診斷報告](validation/diagnosis.json)在 atlas `(1931, 1700)`、`1280×800` 固定相機比較 C／E 組合。C 組僅將 `world.js`、`terrain-patch.js`、`continuous/navigation.js` 三個端點以 Git 記憶體覆寫為基準 C `3767f6dfa874651c8b1d5d77210ed8e48c82c70f` 的精確位元組；其餘端點與診斷當時的 E 工作樹相同。報告記錄瀏覽器實際收到的來源雜湊，來源前後未改寫。

E 完整遮罩時可見被揭露的下層崖岸／天空；只在暫時 DOM 中取消兩份海口遮罩，其他 36 個遮罩保持，異常便消失；恢復海口遮罩後再現。這將原因限縮到海口的遮擋責任，而非相機位置、原圖或航行邏輯。以下三張原始 JPG 保留為診斷證據，並不是 F 的成品畫面：

| 診斷組合 | 原始畫面 |
| --- | --- |
| C 三端點覆寫基準 | [C-full.jpg](validation/C-full.jpg) |
| E 完整遮罩，包含海口 | [E-full.jpg](validation/E-full.jpg) |
| E 僅取消海口遮罩 | [E-only-mouth-unmasked.jpg](validation/E-only-mouth-unmasked.jpg) |

D 原有的 [19 張遮罩報告](../validation/native-mask-19.json)、相機與發布證據全部保留為歷史紀錄，沒有回寫成 F 結果。原生遮罩檢查能確認「指定海水區外不變」，但不能單獨證明透明後露出的下層圖像正確；本次因此新增精確海口相機與跨圖層遮擋回歸。

## F 驗證

| 證據 | 結果 |
| --- | --- |
| [18 張原生遮罩](validation/native-mask-18.json) | **18／18 通過**；`3,646,218` 個受保護圖像像素的遮罩 alpha 保持 255，`10,792,414` 個指定海水區外像素未變，`4,750,837` 個海水像素完全透出共用海面。海口原圖另核對 SHA-256，確認不套用遮罩。 |
| [四個產品相機](validation/product-cameras-4.json) | **4／4 通過**；每個位置使用全新 Chromium context、實際產品掛載，沒有手動呼叫海面 helper 或導航。念島下方、雪營直式、慧島下方及精確海口位置皆為 18 個 ID 各兩份，共 36 節點，沒有略過項目；海口兩份 computed mask 均為 `none`。 |

產品報告核對瀏覽器收到的 F 模組版本與來源位元組，並確認所有原始 prepared PNG 前後雜湊不變；包含未套用遮罩的海口圖。兩份物理／尋路來源仍與 E 基準 `fee5dcff297f3e7dbe700999ad6cd9a4a4d8a2ec` 的精確 Git 位元組相同，共用海水 gate 亦未更改：

| 來源 | SHA-256 |
| --- | --- |
| `game_antigravity/terrain-patch.js` | `601f5ae0c76673500e6fd91392675063d2b8510c3a4da32818a9f5956be1925d` |
| `game25D/continuous/navigation.js` | `3a012abc9a54eaddf7dbed0042a18ed188dc70781eadcc3ab64dbd2b4ca2c43b` |
| `game_antigravity/northern-water-gates.js` | `11dd998928eb7b559c2e8c4c4abda06bdf6c758d69cfe7ce522ca1ebf36c6213` |
| 原始海口 PNG | `db6daf05752181299734140d2638ac8d145d5a7f5f03edcc7ecfc09a571e7864` |

僅保存兩張經檢視的 F 海口成品畫面：

- [海口橫式，1280×800](validation/near-harbor-F-after.jpg)。
- [相同位置直式，800×1280](validation/near-harbor-F-portrait.jpg)。

## 重跑

在儲存庫根目錄啟動本機靜態伺服器：

```sh
python3 -m http.server 3074 --bind 127.0.0.1
```

在另一個終端執行原生遮罩與產品相機檢查：

```sh
node scripts/check-ocean-context.mjs
node docs/sea-water/occlusion-f/validation/check-product.mjs
```

[產品檢查器](validation/check-product.mjs)預設使用 `http://127.0.0.1:3074`，輸出到 `/tmp/ocean-f-occlusion`。可設 `SUTRAZEN_QA_ROOT`、`OCEAN_F_QA_BASE`、`OCEAN_F_QA_OUTPUT`、`PLAYWRIGHT_MODULE`、`CHROMIUM_EXECUTABLE`；需可讀取上述 E 基準 Git commit，才能核對物理／尋路來源未變。原生檢查器的選項見 [上層說明](../README.md)。

## 限制與報告雜湊

這些是 Linux Chromium 的本機相機／像素驗證，不代表完整遊戲通關、實體 iPhone／iPad Safari、作業系統 PWA 安裝、裝置效能或 F 正式站發布驗證。相機資料為一次性測試 fixture；沒有藉此改動產品存檔。原生像素計數來自來源圖像內，並非螢幕像素。

| 原始報告 | SHA-256 |
| --- | --- |
| [diagnosis.json](validation/diagnosis.json) | `9adc3ac8a5b81586224589a20687239c7a6930841d28f1ad65c341df919e15a3` |
| [native-mask-18.json](validation/native-mask-18.json) | `269e3c0a0a1cc41b0a3702c83d6bdeded4d9d92352b475a23131a5984b4f09c6` |
| [product-cameras-4.json](validation/product-cameras-4.json) | `38801e05c11bf92252aa0b3f2ea4d66df8a0dadcb498dad2c31de200baed9203` |

## 正式發布

[PR202](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/202) merge `e57e7ebc6a56fca0d629135ab53f7e79889a2eb0`：Pages49005670108成功、280正常TLS、三北境視角及真進港／下船通過；root親看五張公開JPG，海口碎片已消失。見[正式證據](../releases/202/release-proof.json)。
