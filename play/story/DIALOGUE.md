# 定稿對話資料與遊戲 adapter

`dialogue.json` 逐 byte 保存作者提供的 `SutraZen_Dialogue_Codex_Handoff.zip` 原件，SHA-256：

`4ba48943f8de5bb9626ba12362e7e2e647772a61b310a407234c02d54a29b0a0`

共 78 個穩定「事件 ID」，76 筆有口白、2 筆無口白。包內全部「類型」都是主線；ID 內的 `aside` 是主線中的角色插話，不是可省略的支線。場次順序及每個原字段都保留。

## 維護與 API

執行 `python -B scripts/build-game-dialogue.py` 產生 `handoff.js`，`--check` 可驗證原件 hash 與 generated JS 是否一致。原稿改版須明確校對再更新 provenance；不要直接改 generated JS。

- `DIALOGUE_EVENTS`：78 個 immutable normalized event，保留原排序。
- `EVENT_BY_ID`：穩定事件 ID 對照表。
- `BOOK_FLOWS`：14 本 `bookId → {entry: [eventId…], outro: [eventId…]}`，共 69 個入讀／出讀事件。
- `PROLOGUE_EVENTS`：前三個選單前片頭事件物件。
- `TRAIN_EVENTS`：兩個入遊戲後電車事件物件。
- `ENDING_EVENTS`：四個結局事件物件，依序揭面、山路、電車、經文。
- `ENDING_TRIGGER_ID`：最後在地圖說話的戴面具波旬事件。
- `LEGACY_EVENT_IDS`：舊十個劇情 ID 至新事件 ID 的對照；只提供遷移資料，不自行寫入存檔。

每個 event 包含 `id/stage/actorId/text/button/sourceButton/type/condition/setting/source/bookId/phase/silent/presentation/allowMapReturn`。`phase` 是 `prologue/train/entry/outro/ending`，`presentation` 是 `prologue/train/map/flow/ending`。`bookId` 以場次所屬章節對應現有主線 route，非僅靠 ID 前綴猜測：`four-jhanas.approach.01` 是第 10 章船塢結尾的一句，屬 `iddhipada.outro`。

原稿文字僅在 normalized `text` 將擬人角色的「牠」轉「他」，每個其餘字元、標點、段落均保持；原 `dialogue.json` 完全未改。`sourceButton` 保留原按鈕字串；`button` 將舊「／X 回地圖」註記分離為純主要按鈕文字，並依作者最新指示將最後波旬主要按鈕覆蓋為「觀看結局」。原 `condition` 是交接資料，不會自動取得執行權；其中過期的 X、片尾略過等規格，以作者本輪最新指示為準。

## 章節覆蓋

| 主線序 | bookId | 入讀事件 | 出讀事件 |
| --- | --- | ---: | ---: |
| 01 | four-truths | 4 | 5 |
| 02 | five-aggregates | 5 | 2 |
| 03 | six-senses | 0 | 5 |
| 04 | twelve-links | 0 | 3 |
| 05 | eightfold-path | 1 | 2 |
| 06 | four-purities-six-recollections | 2 | 2 |
| 07 | mindfulness | 5 | 4 |
| 08 | right-effort | 1 | 2 |
| 09 | anapana | 4 | 2 |
| 10 | iddhipada | 1 | 3 |
| 11 | four-jhanas | 1 | 4 |
| 12 | five-roots-powers | 1 | 2 |
| 13 | seven-factors | 1 | 3 |
| 14 | four-fruits-ten-fetters | 1 | 3 |

六處與十二因緣依原交接由前一本最後一句按鈕直接入讀，沒有另造進書對話。六處蛋糕兩句是「完成這本」返回後的出讀事件。

兩筆無口白流程不應產生空白對話框或額外點按：

- `07.20.01 mindfulness.return-to-pavilion.01`：讀完四念處返回觀照亭，自動接 `07.30.01`。
- `08.10.01 right-effort.enter.01`：無聲花田閱讀入口，前一個波旬事件的閱讀按鈕，或稍後地圖閱讀入口，都直接開四正勤。

末關地圖對話必須依 `14.30.01 → 14.30.02 → 14.50.01`。最後一句波旬仍戴面具，`button='觀看結局'`、`allowMapReturn=false`；只有點此按鈕才進入 `14.50.02`。結局四事件同樣 `allowMapReturn=false`，結局播放結束再由遊戲開放回地圖／複習。結局經文原句與來源仍出自原交接，不得由創作旁白取代。

## 資料驗證

已執行 generator `--check`，並以 Node 載入 generated module，逐項比對 78 個 ID、口白、段落、場景、條件、來源與原按鈕；確認 78 事件恰好覆蓋一次、所有 exports immutable、兩個無聲節點、舊 ID 目標都存在，以及末關觸發與四結局事件順序。這些是資料檢查，實際逐句點讀、舊進度、重載及結局畫面由遊戲整合測試另行驗證。
