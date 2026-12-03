# 導讀中英對照最終整合唯讀審核

結果：**通過；本範圍未發現發布阻擋缺陷**。本次沒有修改 repository、開瀏覽器或使用 GPU。

相對審核當下的 `origin/main`，13 張主題導讀頁在移除 `SZ-BILINGUAL` 專屬新增區塊後，**整份 HTML 逐位元組完全等於原版**。另逐頁確認全部原 article ID、原連結目標與順序、原全文均保存；因此原來源卡、引文、影片、導讀及原繪本入口未被覆寫。13 頁 helper 再套用結果皆完全不變（idempotent）。

四聖諦 `four-truths/` 共25個 tracked檔相對 `origin/main` 無差異，該目錄 git status 亦無項目。此次 tracked diff 沒有任何繪本 `book/`、讀器或 root `reader-*` 檔案。

已完整讀取新 helper／build entry、四個既有 builder 的 diff、共享 JS/CSS。新增內容以可精確移除的標記隔開；原譯標記經 HTML parser 取安全文字後 escape，沒有直接插入來源 HTML。單側缺段要求明確註記，跨經補讀要求可見來源註記；中文切換限制在該經區塊，無 JS 仍有原生 details 對讀。題記依語言及 afterUnitId 保留。備份來源連結及中英分開的授權都有對應。`pending-*`／`publish:false` 預設阻擋發布，現有 manifest 檢查結果為0個 pending。

實際執行結果：

| 檢查 | 結果 |
| --- | --- |
| 共享 `build-guide-bilingual.py --check` | 13頁、70個 reader instances、0 pending；通過 |
| `build-anapana.py --check` | 原圖雜湊、118口白、41引文、119頁同步；通過 |
| `build-five-roots-powers.py --check` | 原14檔／11圖、74口白、75頁同步；通過 |
| `build-four-jhanas.py --check` | 原雜湊、130口白、131頁同步；通過 |
| `build-seven-factors.py --check` | 原雜湊、36口白、16經文切換、14標籤；通過 |
| `build-seo.py --check` | 15頁head／sitemap／robots／永久Google檔；通過 |

所有命令均用 `python3 -B`，`--check` exit code皆0。逐頁保留及檢查紀錄見同名 JSON。

範圍限制：此為最後的產生器與原內容保留審核，沒有重讀全部原經語義配對；也未進行瀏覽器、實體 Safari、正式站、Pages、外部來源可達性或效能驗證，不以本報告代稱完成整體發布驗證。
