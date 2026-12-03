# 北境之海

`/game25D/northsea/?v=northern-sea-row-2` 包含五座水平隔海的五根五力島，以及連續北方雪陸與七覺支峰景。三十七道品海陸港可選船班前往本區或淨信峽灣；本區左下海路返港。

## 海圖與操作

原1672×941畫作的五座島依原生像素分層移到6000×1200組圖座標，島岸包圍盒中心同Y600、X1100／2100／3100／4100／5100。每島大小與內部地形保持，水平海距不重疊。五列承接原canonical信／念／勤／定／慧主題列，信列對四不壞淨港；三十七道品港另作交通入口。新海水、低雪岸與北境透明清稿按原生尺寸保存，沒有把原PNG整幅拉伸或宣稱6K原畫。五島原圖保持，北岸清稿以原畫作參考並配準原碼頭／營火錨點。

沿用圓盤與鍵盤、小貓、設定、音樂、看全區與自動下一關。海上為有厚度的3D木船，船首隨實際X/Z位移平順旋轉，停下保留朝向；六座碼頭自動切回原小貓與腳步。海速16.8、陸速5.6，船與小貓共用原renderer/canvas，不新增RAF。海礁、岸壁、樹根、田、泉池與實體物件不能穿越；非碼頭船身避岸2.15world。

五島共用原《五根五力》，北岸念峰營火共用原《七覺支》。五島原ID、faculties_overview、awakening_overview保留；峰名只作地景辨識，不逐峰新增閱讀關卡。是否可閱讀、原對話與存檔沿原十四本規則，模組不寫collection/story/pending。

## 分檔與位置

- `layout.js`：原島形／舊坐標與新五列，所有組圖、地形與遮擋共用。
- `geography.js`、`terrain.js`、`navigation.js`：實際海陸、寬路、碼頭、碰撞與逐步尋路。計畫提供海／陸秒數，供跨區最快路線使用。
- `chart-art.js/css`：原畫分層與新海／雪岸貼圖，世界及總覽同一組位置；載圖及5個向量alpha的一次PNG快取完成才開始場景，避開超寬CSS SVG filter合成錯貼。離屏2D只畫遮罩，原RGB不改。
- `boat-model.js`、`traveller.js`：原場景內的3D船、點眼貓乘客與海陸外觀切換。
- `occlusion.js`：位移後精準前景，保留原貼圖大小及offset。
- `position-migration.js`：舊乾地位置依原surface平移，舊海點回新入口；通過新地面足圈驗證才恢復。

位置key及 `version:1` 保留，北境另存 `layoutVersion:'northern-sea-row-2'`；已有標誌的點位不重複遷移，yaw保留。其他區域仍使用原預設讀寫。新返港點native110,1080、入口150,1080；完整腳底與船身視窗尺寸一起供鏡頭避讓。

## 驗證

執行 `node scripts/check-game25d-northsea.mjs` 可重現同排／欄位、正海距、14合法點、34路326雙向邊、64組真逐步尋路、原資格、舊乾地／海點遷移與實際3倍速度；輸出由 `SUTRAZEN_NORTHSEA_CHECK_OUTPUT` 指定，預設 `/tmp/sutrazen-northsea-cpu`。

本輪來源、視覺及互動範圍見 [修正紀錄](../../docs/northsea-row-2/README.md)，前輪原版驗證見 [初版紀錄](../../docs/northern-sea-and-bilingual/README.md)。本地手機／iPad尺寸與觸控模擬不是實體Safari、安裝PWA或裝置FPS驗證；正式Pages結果由發布紀錄另列。
