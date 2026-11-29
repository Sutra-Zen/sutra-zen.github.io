# 讀後對話與新增模組通知分開

一般第1–13章讀畢後，先完整播放原定角色對話；包括波旬的末句也只是「接著看」，沒有入書／前往下一站／回到地圖的分支。末句確認後，再切到獨立的新增模組通知：沒有角色頭像、角色名或口白，只顯示完成的書名、原模組圖與新增訊息，唯一按鍵是「回到地圖」。確認後玩家可逛城池、書架或自己點選下一關。

海圖的自動恢復只接回已開始的entry／outro／通知／結局，不自動開下一章新entry。明確選關才檢查下一章entry；城池或讀本直鏈守門返回海圖時，透過一次性的story=required意圖接續對話並移除該參數。真正全新旅程的第一本到達介紹仍自動播放。第14本最後戴面具波旬的「觀看結局」與完整結局不改。

原78個定稿事件／原JSON與adapter保持逐byte；13個reward.<bookId>是由data.js衍生的UI狀態，不是假造的新口白。通知pending先於末句ack落盤，支援重整、session quota recovery及v3備份；通知不加入seenSceneIds，確認後清pending，原outro末句seen足以防重複。舊版末句已讀、無pending者直接保留自由地圖，不補播通知。複習過場略過通知，不寫story或進度。角色面板與通知共用既有焦點／inert保護，通知模式清空並隱藏人物區，單欄呈現模組；原inline獎勵樣式移除。

驗證：13章×1164×634／390×844共26流程，逐句原口白與純通知／單一回圖、通知重整、回圖後重整／城池／書架往返／舊completed URL維持自由、明確點關卡才entry全部通過；另3舊checkpoint、3完成書複習與最後masked／三圖13段／經文驗證通過。最後cache版再抽第一／四念處／七覺支橫直6流程，JS／HTTP與舊query為0。原完整章節回歸涵蓋67有聲、2無聲、13獨立通知，正常完成與入下一站保持。獨立3個存檔案例確認v3通知roundtrip、非法paragraph在任何write前拒絕、quota session可恢復且清除不復活。WebKitGTK橫直8案例涵蓋通知／城池返回／明確入讀及最後結局。591原讀本／來源檔、原78事件、root reader與Google保持，14HTML只改bridge query；其他遊戲依賴統一completion-notice-1。

[驗證摘要](validation-summary.json)。可用 `python -B scripts/check-game-chapter-dialogue.py`重驗主線；builder與Seven offline --check通過。exact-SHA managed Pages／正常TLS正式站證據記於本輪PR。WebKitGTK不是實體iPad Safari，App封裝未測。
