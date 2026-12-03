# 北境水平群島／3D船：兼容性唯讀審核

基準 `2d812e7709ac055705be1a7a81ec2a77d0622166`，分支 `fix/northsea-horizontal-islands-and-boat`。在 geometry／boat／shared source 凍結通知後檢查，**8項來源與兼容性檢查通過**，檢查前後所列9個關鍵來源 SHA 穩定。完整結果見 [compatibility-audit.json](compatibility-audit.json)，可執行 artifact `check-compatibility.mjs` 重現。

未改 repository、未啟動瀏覽器／GPU，也沒有重跑64組地理尋路或宣稱實體Safari、PWA、發布測通。

## 已核對的相容行為

- 原 `game/`、`game3D/`、`play/`、中英對照資料與十四專頁、全部 `book/`、共享讀器、根首頁與書架來源的 tracked diff 為空，保護目錄也沒有本輪 untracked 新檔。
- `painted-traveller.js` 除去明確列出的可選 attachment 介面、update／inspect／dispose 呼叫，並還原無 attachment 的 render 分支後，其餘來源與基準逐字相同。原呼叫預設 `createAttachment=null`，沒有新增附件、改動步態／接地／相機；原陰影分支仍執行。
- 共享 traveller 仍僅建立一個 WebGLRenderer；北境 wrapper／boat model 沒有新增 renderer、RAF 或 timer。船模型加入同一 scene；乘客使用原小貓 clone，共享geometry／material。沒有平面船圖或負向水平scale。這是來源結構核對，不代替實際畫面／GPU計數。
- 原位置 key 與 `version:1` 保留。只有北境 opt-in `positionLayout`／`migratePosition`，另六區 controller 不帶新設定，差異只為 cache cohort；原 yaw helper 逐byte不變，8個純函式案例涵蓋有／無 layout marker、包角、缺值／非有限與不相容版本。
- 無 layout marker 的舊北境乾地記錄依原surface定位平移；舊海點、未知 marker、不合法輸入回傳null，由controller沿原安全入口fallback。新 marker 保存不再二次遷移；原其他區的讀寫分支不受此條件影響。實際位置遷移與重載由主QA另測。
- 故事、收藏、音樂、map-mode、kitten、gait與actor-shadow等單例／共享來源 import URL 身分與基準相同。普通六區 controller 去掉單一 cohort 字串更名後與基準來源相等。
- `assetNativeSize`／`prepareArtwork` 皆是 opt-in；未提供時仍依原圖尺寸驗證。新非同步美術準備後保留原必經劇情與資格重查；載入失敗多清理一個 artwork，其他失敗處理不改。

## 已釐清事項與邊界

初讀時看到船 `targetYaw` 的中間快照尚用當前yaw作fallback；boat owner後來已把真正 `desiredYaw` 傳入attachment，本次凍結來源已含修正，沒有未解問題。海→陸陰影恢復依原 `shadow.tick`；其渲染節流下的連續性仍應由碼頭實際畫面驗證，沒有為假設改動原API。

本範圍未發現確定的相容性或發布阻擋。若列於JSON的來源 SHA 後續變動，需依差異做定向複核；本報告不對後續未見改動作保證。

## 凍結後總覽標示定向修正

主QA確認的總覽重疊／左邊界裁字由root局部修正：shared只加一個 `b.dataset.destination=m.id` metadata。移除此單一語句後SHA精確重建前次已審來源，證明沒有夾帶其他shared行為變更。North限定CSS只隱藏冗餘五根總覽marker，原dropdown建立邏輯完整保留；返港marker改向右延伸。這兩條規則限 `.northsea-chart-host #map-marks`，不影響原別區或主場景標示。

本次只重跑便宜的受保護來源guard與shared語法，均通過；沒有重跑renderer／讀本全檢。JSON保留原8項檢查快照，另記 `postFreezeOverviewRevision` 並更新shared與NorthCSS hash；原報告另存 `compatibility-audit-before-overview-change.*`。視覺修正的實際reload／八個選項驗證由主QA另記，本子審不冒稱瀏覽器已通過。
