# 八正道彼岸詩偈與純總結

## 2026-11-29更新：由上到下四行

作者要求避免左右兩組造成閱讀順序不明；目前四句以單欄由上到下排列，出處放在末行下方。依內容收窄圖卡，橫式位置略往上／右，直式採上左半區以讓小貓保持清楚；不改字級、文字、圖與原資料。僅本書CSS query為shore-four-lines-1，data／JS仍shore-verse-1。Chromium八尺寸32狀態、WebKitGTK五尺寸20狀態通過，實測四行同左緣／依序往下與字幕控制、小貓保留區避讓。另合法game-review在1164橫式／390與320直式／返回橫式共4狀態保持四行順序、出處在末及完成紀錄。WebKit最窄實際viewport為447px；390／360／320px由Chromium覆蓋。[本次摘要](four-lines-validation.json)。exact-SHA Pages／正式站證據記於更新PR。

下方是先前搬移詩偈的歷史實作與截圖，其左右並列排版已由本次單欄取代。

## 原詩偈搬移與總結實作

第109頁只留「總結」與原八正道／十善對照表。原SA771完整八句移到第108頁彼岸圖，使用真正DOM文字，從verified-sources的displayExcerpt產生，保留來源名與../#sa771；108的MA200口白／底經文／來源／原圖完全不改。新詩僅最後一段字幕11出現，不提早放在98–107。

橫式兩段並列置上右空白處，直式改成上方寬卡，將等捨標題與出處放同一排，避免重複標題與擋住主角。全部圖面與共享控制大小保持。橫式「本頁經文」同時收錄MA200和SA771，各有原經連結；新增連結每次重開都清理，回到107不殘留。直式沿既有正文／來源與閱讀原經入口。

reader-edits管理展示與sourceId，原builder引用同一canonical引文，不手抄另一份經文。109只改title、verse、verseLabel、source四欄；scene13標題同步「總結」。完整110頁、對照表、原稿、11張原圖、前次正志y14以及shared／其他書／進度保持。三個book資產query使用shore-verse-1。

驗證：Chromium八尺寸32狀態、Linux WebKit五尺寸20狀態，原生Next107→110；四行與來源完整、無字形／控制／字幕交集或limited，圖卡未碰小貓保留區，109無詩、110原樣。另合法mainline fixture至109／110均不提前完成，明確「完成這本」才新增一次；對話重開不重複SA771連結，回107清除之。原builder驗11圖hash，sourceguard保護完整頁數與原文。[摘要與雜湊](validation-summary.json)。

確切Pages／live證據記於本輪PR。WebKitGTK不等同iPad Safari實機；App未封裝實測。

![彼岸圖橫式偈頌](shore-landscape.png)

![直式圖卡](shore-portrait.png)

![僅總結表格](summary.png)
