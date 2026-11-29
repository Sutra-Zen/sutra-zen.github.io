# 四禪五蓋疊字統一

作者指定四禪S05（第14–19頁）比照四念處S19。兩書的原PNG逐byte相同；五個名稱本來相同，因此本輪統一位置、框寬、字級與字體樣式：

| 標字 | x / y / width（%） |
| --- | --- |
| 貪欲 |13 /51 /13 |
| 瞋恚 |28 /38 /13 |
| 惛沉 |46 /25 /13 |
| 掉悔 |63 /38 /13 |
| 疑 |83 /51 /8 |

五組標字皆5cqw、靠左、#111黑字、字重600、行高1.2及與四念處相同的淡白陰影。由docs/four-jhanas/overlay-layout.json維護、原builder再生；樣式限定.page[data-scene=S05]，不影響由戒生定／守護六根。data／CSS query為mindfulness-hindrances-1；renderer／shared與新字幕切換保持。

驗證基準main `370ff66b77dcdec6fe62a7b4907677c933fc6d21`。Chromium四尺寸逐頁14→19共24狀態，逐個標字對照四念處S19的實際computed style與相對圖框座標；另兩個合法遊戲複習狀態完成紀錄保持。測試字幕關閉／還原後樣式一致，沒有clipping／limited或字幕遮擋。WebKitGTK兩個實際尺寸1164×634／447×844逐頁14→19共12狀態，同樣逐字對照通過。原builder --check、原稿雜湊、131步及所有旁白／經文／原圖保持。[驗證摘要](validation-summary.json)與本輪PR記錄exact-SHA managed Pages／正式站證據。

WebKitGTK不是實體iPad Safari；App封裝未測。
