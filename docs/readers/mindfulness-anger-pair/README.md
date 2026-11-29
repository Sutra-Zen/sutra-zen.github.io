# 四念處93／94：左右文案與亮格同步

作者指定第93頁只講左邊生起怒氣，第94頁講右邊放手清淨。原S21-P02文字不改，透過reader-edits的captionPageParts將分頁界線移到既有分號後；builder驗證全文拼接、同原兩頁數及合法段落，原v3手稿／91檔manifest保留。

| 頁 | 口白 | 圖片 |
|---|---|---|
| 93 | 看著左邊的畫面，當心盲目抓住討厭的刺藤時，痛苦與怒氣就因緣而生； | 亮左、遮黑右 |
| 94 | 再看看右邊，當心選擇放開手、安住在清淨的蓮花上時，怒氣就因緣而滅。 | 亮右、遮黑左 |

92與95維持全亮。S21既有by:page定義與原renderer的focusStep同時供正常／放大圖使用，沒有新增另一套遮罩；暗度沿既有76%。本書data／focus版本為anger-pair-1，其餘renderer、CSS、共用排版、原圖／原經、111頁及進度座標保持。

驗證：原builder與--check通過，91份原件SHA／size維持；完整BOOK僅93／94 lines不同，其餘109頁與全部scenes／quotes逐物件相同，兩新句拼接與原段字元完全相同。Chromium26個狀態（含合法review93→94），WebKit24個狀態，三尺寸1164×634／844×390／390×844，逐頁Next92→95、正常與放大圖均核文字、active cell／76%暗色及實際contain幾何；另實看兩張WebKit圖。合法複習書籤更新且completed不新增。[驗證摘要與版本雜湊](validation-summary.json)。

正式Pages與live驗證記於本輪PR。Linux WebKitGTK不等於iPad Safari實機；App未封裝實測。

![93亮左遮右](page93-webkit.png)

![94亮右遮左](page94-webkit.png)
