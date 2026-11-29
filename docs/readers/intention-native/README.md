# 八正道正志原生位置下移（2026-11-29）

作者再次提供iPad Safari第19頁截圖，顯示正志第一行仍被上口白壓住。接續PR103的共用避讓，本次直接修改可調整的 `docs/eightfold-path/storyboard.json` 第03幕標字原生landscape y：2.5%→14%。原builder重新產生book-data.js；12–21全10頁共用新位置，初次繪製即在較低處，無須依賴自動translate才露出。

x44.5%、寬41%、原兩行文字、字級／行高／底色及portrait y2.5%保持。先試16%，但小橫式底板會擦到眉毛；原圖黑眼上緣約35.4%、眉毛約31.1%，14%底板結束約30.75%，既保留眉眼又與字幕有清楚間隔。這是原圖像素核對，近似的舊「臉部y30–60%」矩形不作為整個額頭都不能有字的認定。DANGER木牌、槍與羅盤亦保持清楚。

## focused驗證

第12→21頁以原生Next連續走，分「正常」與「停用自動translate」兩情境，檢查字形與整個漸層框，不只看是否設定了位移屬性。

- Chromium：八個尺寸共160個狀態，包含2048×1118截圖比例、1164×634、1024×650／768、844×390、667×375，以及390×844／768×1024直式；另一個合法game-review第19頁。上下字幕、真眉眼／羅盤保留區與裁字均檢查；原生position y14與portrait2.5分別確認。
- Linux WebKitGTK2.54.3：2048×1118、844×390、667×375、390×844，正常／停用translate共80個狀態通過；實際載入BOOK的y14有斷言。並實看第19頁兩尺寸擷取。
- 原builder驗證11張圖雜湊並產生原110頁。與main `1fc76257192676447a8bafb0ea0dcb8f38069e24` 比較，完整BOOK除scene3單一y值外逐物件相同；全部旁白／經文／其他presentation與頁序保持。HTML僅data query改 `intention-native-1`；sharedJS/CSS、其他十三本、離線包、遊戲進度與Google驗證不改。

[驗證摘要](validation-summary.json)。正式Pages精確merge SHA及正式站位元／畫面檢查記於本輪PR。Linux WebKitGTK不等同iPad Safari實機；實機及App封裝未測。

下圖是最終y14、停用自動translate時，第19頁的實際WebKit擷取：

![正志標題原生位置已避開上方口白與小貓眉眼](page19-native-only-webkit.png)
