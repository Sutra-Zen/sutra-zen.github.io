# 音樂開關集中到設定

接續PR123／main c3557c8aa09b312b6a1223c87c00cd323bac441f。預設啟用，設定內「關閉音樂／開啟音樂」保留選擇；不強制覆寫已關閉偏好。Safari普通點擊／按鍵仍同步呼叫play解鎖，無獨立播放提示按鈕。

移除片頭、電車、結局、人物對話與所有遊戲讀本上的音樂按鈕，連同reader額外控制空間、跑馬燈60px預留、Tab／避字冗餘selector。Reader只有音樂管理器，設定由原遊戲頁面提供。設定按鈕根據enabled偏好工作，blocked／failed不改「首次關閉」的意思。

兩首音檔、65／80場景規則、單一audio、獨立位置、靜音保存、BFCache與原生導航保持。十四本文字／經文／圖／步數、78劇本、進度、PWA與四圖皆保持。快取query更新music-settings-1，原Seven離線builder只同步helper與query。

靜態與瀏覽器精簡證據見validation-summary.json。Linux Chromium／WebKitGTK不是實體iPad或已安裝PWA測試；無主觀聆聽聲稱。確切merge SHA、managed Pages、正常TLS正式站證據記在發布PR。
