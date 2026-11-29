# 旅程結尾播放

`initializeJourneyEnding({host, onCheckpoint, onComplete, onShelf})` 回傳 `start({eventId, paragraphIndex})`、`cancel()`、`isPlaying`。外部主線只應在戴面具波旬最後一句的「觀看結局」按下後呼叫 start；本模組不寫閱讀完成、主線或 local/session storage。

三張圖依序為揭面、山路、電車，均來自作者的「封存 2.zip」，原 PNG 逐 byte 保存，對應與雜湊在 [assets/provenance.json](assets/provenance.json)。揭面原圖已包含由下往上淡去的波旬身影，未程式修改圖片。字幕從交接資料 `EVENT_BY_ID` 取原文，依原空行分四／五／四段，正常模式逐段向上捲動；可暫停或手動讀下一段。減少動態模式用可捲動的靜態段落，仍須逐段按讀。

每頁完整字幕讀完後，才出現下方白字「點一下看下一頁」。山路最後一段才顯示圖框內「回家 →」。最後電車停留，按白字進入四行片尾經文與出處，再提供回地圖／到書架。沒有略過至經文或提前回地圖入口。圖片採 contain，保持完整原圖。

`onCheckpoint({eventId, paragraphIndex})` 在每段開始、頁末及經文階段呼叫。段落 index 為 0-based；各幕 4／5／4 表示該頁字幕完整播完、等玩家點下一頁；經文使用 ending-verse event、index 0。呼叫者負責儲存／驗證，重載可直接恢復同一段或頁末，不提前觸發完成 callback。

2026-11-29 targeted Chromium：五尺寸1164×634／844×390／390×844／320×568／1024×768，每個尺寸檢查13段原文、動畫／手動接段、pause＋resize進度、頁末白字、不提前離開、回家疊字、完整三圖、四行經文、按鍵可達及背景 inert 還原；另兩個普通／減少動態復原與書架分支，共7案例，JS／HTTP錯誤0。此為模組獨立驗證；大地圖前置按鍵與主線存檔由整合測試另驗。實體 iPad Safari 與封裝 App 未測。

WebKitGTK2.54.3追加橫直1164×634／447×844完整13段、暫停與resize、動畫自動接段、頁末按讀、經文與回地圖2案例；另普通與強制靜態讀法復原／書架2案例，共4案例通過。已實際檢視橫直經文截圖，四行及兩個出口皆可見，保持完整電車圖。
