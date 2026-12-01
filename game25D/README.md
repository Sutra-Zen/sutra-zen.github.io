# 法輪遺跡・固定視角2.5D構圖樣板

這是一站的獨立比較樣板，**不取代正式3D、不加入正式模式選單，也不在本輪公開發布**。

本輪訊息提到的兩張新附件沒有實際傳入。暫用真正2D遊戲底圖 `play/worldmap-v4/assets/worldmap-master-concept.png` 的原生像素區域 `[1152,468,504,284]`，保留原PNG、不重畫背景。它是局部放大的機制／構圖樣板，不能當作所述風化石輪／樹影／左下斷柱附件的畫質或精準對齊驗收。原圖到齊後再更換場景設定、精修可走區與遮擋。

## 操作

在repo根目錄的既有HTTP server開啟 `/game25D/?v=painted-ruin-1`。使用青藍圓盤拖曳，支援360度、斜向及幅度調速；也可用方向鍵／WASD。固定斜視，只平移跟隨小貓；橫向保留完整暫用構圖，直向放大／平移以保持角色可讀大小。「完整構圖」切換遠景，「回到入口」重置本次探索位置。

走近法輪後，才啟用「與旅人對話」。它使用現有 `journeyFor('four-truths')` 的資格與URL，首次主線、逐段對話、讀本和完成通知仍由原引擎處理；不是走到法輪就獲得已讀資格。樣板不設定2D／3D偏好、不寫完成進度。原模式返回規則維持。

## 機制

- `ruin-ground.js` 的所有點都是crop-local原生像素；source尺寸與SHA有記錄。窄石徑可走區、柱腳、石輪石座、建築與水域作連續細分／滑動碰撞。柱後看不見的少量地面明標保守推定。
- 前景柱不產生新圖檔：同一原PNG在完全相同座標以clip-path顯示，按小貓腳點與柱腳Y排序。柱前完整顯示，柱後局部遮擋；完整輪廓仍待指定附件精修。
- 相同的現用圓耳、墨點眼禪袍小貓：`createKitten`＋`applyArtCharacters`＋`applyArtMaterials`，透明WebGL畫布放在2D畫上。頭臉UV、原點眼與無UV衣襟修正保留。場景影像不是平貼在可旋轉的3D地面上；只允許固定畫面平移。
- 重用圓盤搖桿與實際距離步態，衣袍／袖手／頭耳尾有配合；足底接觸影使用同一隻角色的實際mesh投影。

## 證據與研究

[本輪驗證](../docs/painted-ruin-validation.json)及 `review/` 存放實際操作錄影／截圖；錄影沒有音軌，不能用作配樂輸出驗證。測試以原生圓盤拖曳走過入口、柱前、柱後、繞回、法輪前，最後按互動鈕開啟原Four Truths第一段對話。獨立測試檔只標示既有序章／電車已看，沒有假造讀本完成。

先檢視兩張公開的《劍與遠征：啟程》實際場景截圖，研究斜俯視構圖、落地影、前後景與手繪明暗；沒有匯入對方圖片或程式。這些是靜態圖，不能據此宣稱已確認原作鏡頭鎖定方式或行走技術。

- [直向探索圖](https://github.com/AdbAutoPlayer/AdbAutoPlayer/blob/832fa24c8daa6aab62ca425fce1b9569b212eff2/src-tauri/src-python/tests/games/afk_journey/data/world_overview_night.png)
- [城鎮場景圖](https://github.com/yangyh02/afk-journey-merlin-auto/blob/6c7bbb845364295db175347ffa12de5d25d38af4/templates/beijing.png)

桌面軟體WebGL、手機視窗模擬與WebKitGTK不是實體Safari／PWA或裝置FPS結果。Cloud目前沒有HTTP preview port；可依環境設定開3040後，使用環境提供的驗證網址。勿把Cloud localhost當成使用者的可開網址。另有未公開的下載HTML樣板，載入已發布的共用小貓／搖桿元件，因此需要網路；file origin不與正式網站共用localStorage，點互動鈕後由正式站自己的存檔繼續。
