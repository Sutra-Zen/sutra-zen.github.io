# 海面疊圖接合修正

目前 F 批保留 **18 張原生遮罩／36 個世界與全覽節點**，版本為 `ocean-context-20261212-2`。完整 `fjord-sea-mouth` 畫作另有遮住舊裁切峭壁與天空圖層的責任，因此恢復其原生不透明海水，不再套額外海水遮罩；原圖、RGB、E 航行／尋路與正向海水 gates 保持。F 的 18 張原生檢查及四個實際產品位置均通過，包含北境三個既有回歸位置及原生圖集 `(1931, 1700)` 的港口位置。詳見 [F 遮蔽責任修正與證據](occlusion-f/README.md)。

下列 D 批的 19 遮罩報告與畫面是原始歷史證據，全部保留。它們的原生像素檢查無法證明遮罩下方沒有舊圖層；後續港口視覺檢查發現此問題，F 以單一畫作退出遮罩修正，不回寫舊報告為新版通過。

## D 批原始範圍與歷史驗證

北境雪峰、營地與主陸北岸的原生畫作保留了一大片不透明海水背景。這些背景與全圖共用海面疊在一起，會在畫作邊界形成顏色不同的矩形區塊。本次 D 範圍以獨立的 SVG／CSS alpha 遮罩，讓已審查的海水區域透出同一張全圖海面；陸地、岩石、雪景、碼頭與岸邊浪花由原有保護區及新增的保守岸線保護。

修正保留所有原始圖檔、RGB、裁切尺寸、畫作位置、比例及共用海面 UV。新增遮罩套在四組雪峰與五張接景圖、十張北岸／海口圖，共 19 張圖像；世界與全覽各使用同一組，共 38 個圖像節點。精進主峰與定覺支山群仍按既有的 `1536×786`、`1536×600` 裁切座標套用遮罩，沒有把原生座標縮成另一套。

本次發布範圍僅包含海面顯示接合。尚在工作區的 E 航行／路徑修改不屬於此範圍：`game_antigravity/terrain-patch.js` 與 `game25D/continuous/navigation.js` 必須使用基準 C 的版本，並由下方 D 專用證據核對。

## 已接受的分項驗證

| 證據 | 結果與用途 |
| --- | --- |
| [19 張原生遮罩](validation/native-mask-19.json) | 19／19 通過；`3,646,218` 個受保護原生圖像像素的遮罩 alpha 均為 255；正向海水區域外的遮罩變更為 0；`5,704,236` 個海水圖像像素完全透出共用海面。 |
| [六個實際相機位置](validation/field-cameras-6.json) | 6／6 通過；涵蓋四組雪峰、營地直式與慧島下方；檢查原有海面 UV、遮罩套用及解除還原。使用暫時掛載 helper 的測試方式。 |
| [三個產品整合位置](validation/integration-hook-3.json) | 3／3 通過；由產品掛載點套用遮罩，沒有手動呼叫 helper；每份世界／全覽只套用一次，原有海面 UV 不變。 |

三份報告均保留原始位元組，內含各自測試時的程式與圖檔雜湊、測試位置及前後來源是否改變。它們是分項驗證紀錄；最終 D 發布組合與基準 C 路徑檔的隔離證明另見下一節。

## D 專用發布組合驗證

[最終 D／基準 C 隔離報告](validation/d-only-base-c-3.json) **3／3 通過**。三個位置各使用全新的 Chromium context 冷啟動，由實際產品掛載點套用遮罩，沒有手動呼叫 helper。獨立本機伺服器僅將下列兩個端點覆寫為基準 C commit `3767f6dfa874651c8b1d5d77210ed8e48c82c70f` 的精確 Git 位元組；其餘所有端點仍由目前 D 檔案提供。

| 覆寫端點 | 瀏覽器實際收到的基準 C SHA-256 |
| --- | --- |
| `/game_antigravity/terrain-patch.js` | `39e9b7b73bb1a640e5dcc3b491001bdf6ceaca9679db413b33a254e6c34c28a8` |
| `/game25D/continuous/navigation.js` | `e2298f9cc445a33f28d89af87fa7ebc29b7a66505a3fa850c088a438a6e0b48a` |

報告核對瀏覽器實際收到的兩份基準 C 檔案，以及目前 D 的 `index.html`、`app.js`、`world.js`、海面 helper、海面資料及共享海水 gate 六份檔案雜湊；`app.js` 與 `world.js` 使用 `ocean-context-20261212-1` 查詢版本。各位置恰有 19 組圖像、世界與全覽各一份，共 38 個遮罩節點，沒有略過或重複目標。原始 uniform 海面、`1567.5px` 尺寸與 `0% 0%` UV 相位保留。

整次驗證中，D 檔案、工作區中未發布的兩份 E 檔案，以及全部 19 張原始 prepared PNG，前後雜湊均未改變。E 檔案只被讀取雜湊，未被 checkout 或改寫；伺服器直接從 Git 記憶體回覆基準 C 位元組。因此此報告驗證的是 D 海面修正，沒有混入未發布 E 的碰撞或尋路行為。

僅保存三張經檢視的 D 專用畫面：

- [念島下方海面](validation/mindfulness-south-D-after.jpg)：原生位置 `(2400, 920)`，`1440×900`。
- [雪營與碼頭直式](validation/camp-portrait-D-after.jpg)：原生位置 `(2100, 400)`，`820×1180`。
- [慧島下方海面](validation/wisdom-south-D-after.jpg)：原生位置 `(5200, 1050)`，`1440×1080`。

## 重跑 D／基準 C 歷史隔離檢查

此重現器對應 D 的 PR200 merge `2bc5174a0b5e15bad2211a664003178c8f389682` 來源快照，包含當時的 19 筆遮罩；不能用目前 F 的 18 筆資料冒稱重跑 D。若重現 D，先讓靜態伺服器提供該 D 快照並確認 Git 有上述基準 C commit，再執行：

```sh
node docs/sea-water/validation/d-only-smoke.mjs
```

[隔離檢查器](validation/d-only-smoke.mjs) 預設代理 `http://127.0.0.1:3074`，在 `http://127.0.0.1:8791` 啟動測試 overlay，報告與三張 JPG 寫入 `/tmp/ocean-d-only-qa`。可用 `SUTRAZEN_QA_ROOT`、`OCEAN_D_QA_UPSTREAM`、`OCEAN_D_QA_ORIGIN`、`OCEAN_D_QA_OUTPUT` 指定根目錄、兩個本機端點及輸出位置；Playwright／Chromium 安裝位置選項與原生檢查器相同。

## 現行 F 原生遮罩檢查

目前檢查器明確要求 18 筆遮罩且排除海口完整遮蔽畫作，並另外核對該原圖雜湊。F 四位置產品檢查指令見 [F 證據](occlusion-f/README.md)。在儲存庫根目錄啟動本機靜態伺服器：

```sh
python3 -m http.server 3074 --bind 127.0.0.1
```

在另一個終端執行：

```sh
OCEAN_CONTEXT_QA_BASE=http://127.0.0.1:3074 node scripts/check-ocean-context.mjs
```

檢查器位於 [scripts/check-ocean-context.mjs](../../scripts/check-ocean-context.mjs)，需要 Node.js、Playwright 與 Chromium；可透過 `PLAYWRIGHT_MODULE`、`CHROMIUM_EXECUTABLE` 指定安裝位置，或以 `OCEAN_CONTEXT_QA_OUTPUT` 指定報告目錄。預設報告寫入 `/tmp/sutrazen-ocean-context-qa`，使用時間戳檔名並保留失敗紀錄。

## 驗證限制

上述結果來自 Linux Chromium。相機測試使用一次性的「所有繪本完成／故事已看」本機資料，方便看清畫面，並不代表完成一輪遊戲流程。這些證據不建立實體 iPhone／iPad Safari、作業系統 PWA 安裝、裝置效能或正式站部署的結論；也不驗證本次範圍外的 E 航行／路徑修改。原生像素計數是 19 張圖像內的測量總和，並非螢幕像素數。

## 原始報告 SHA-256

| 報告 | SHA-256 |
| --- | --- |
| [native-mask-19.json](validation/native-mask-19.json) | `9520d1bf47adbfb6473c28ee6fe5a4d43666ce71b770871c7f40522ce4d187fe` |
| [field-cameras-6.json](validation/field-cameras-6.json) | `e82e8fad44f84eac8ff6530d9e059069fb96306a7334ba5519f0824683e16437` |
| [integration-hook-3.json](validation/integration-hook-3.json) | `659f7c4b346afe4ecce3b76b28e867fb848b1730cb37387cc28092575e5911d1` |
| [d-only-base-c-3.json](validation/d-only-base-c-3.json) | `0229c244629e0de49addb672d449ba629fd958e87e462d4128bbfdff63e2237f` |

## 正式發布

[PR200](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/200) merge `2bc5174a0b5e15bad2211a664003178c8f389682`：Pages49001095060成功，280個正常TLS檔案吻合；3個實際正式站相機、546個來源回應驗SHA通過，38遮罩／原UV／完整fixture存檔保持，root逐張目視。見[發布證據](releases/200/release-proof.json)與[實際畫面](releases/200/camp-portrait-public-D.jpg)。初測未種區域造訪書籤的fixture失敗保留，正確初始化後重跑通過；沒有修改產品或排除儲存key。D為純視覺批次；E航行後續以另一PR記錄。

## 最後正式結果：PR202

現行F已正式發布：merge `e57e7ebc6a56fca0d629135ab53f7e79889a2eb0`、Pages49005670108成功、280正常TLS。北境三景及真5／14 CTA進港／下船皆通過，全部五張正式JPG已目視；18遮罩／36節點與海口原有alpha保持，E發現的岩壁／天空碎片已消失。見[最後發布證據](releases/202/release-proof.json)。D19原報告與E視覺finding保留，不能套成現行18結果。
