# 遊戲背景音樂

更新：作者其後指定開關只留「設定」，目前已移除其他畫面的音樂控制與額外占位；下列保留初版設計／驗證背景，現行差異見[設定內控制](../music-settings/README.md)。

接續PR121 main `986f4e2ed9dac3db4936e9eaf39f97fcbdc45bd1`。

| 場景 | 作者提供音檔 |
|---|---|
| title／prologue、片頭電車、揭面全頁結局／山路／電車／片尾經文、書架、合法game reader | 動畫與繪本65 BPM |
| 地圖、城池、一般人物對話、戴面具波旬最後地圖句 | 地圖80 BPM |

只有按「觀看結局」進揭面全頁後才改65；一般故事對話／讀後模組通知不算全頁動畫。回地圖恢復80，到書架保留65。

## 音檔與播放

原兩WAV都是44100Hz、雙聲道16-bit PCM、2646000 frames（60秒），各10602052bytes，逐byte保留在play/audio/assets/source。192kbps MP3各1441375bytes，完整解碼仍2646000frames；metadata60.029秒包含encoder padding。BPM依作者標示，沒有變速、裁段、音量濾鏡或另造無縫接點。原曲淡出後loop回開頭。來源／SHA／ffmpeg argv／分析在assets/provenance.json；沒有主觀聆聽聲稱。

每份文件只建一個HTMLAudio，loop=true，普通場景切換重用該element。音量.35與250ms淡入在支援的瀏覽器執行，iOS硬體音量可能優先；關音樂直接pause，不依賴volume。多頁架構保持，以session保存兩首各自位置，跨文件可能短暫中斷；Safari可要求下一次原生點擊。首次autoplay被擋時保留啟用偏好、顯播放音樂並等trusted pointer/key；使用者關閉後不會被其他互動打開。

音樂local/session keys獨立，不改旅程備份。hidden/pagehide暫停保存；真正BFCache返回刷新mute／positions，再load新decoder並metadata seek，避免晚到media reset。requestId與pendingSeek防切源競態；失敗可原生重試，optional import不阻斷原流程。

## 控件與保護

設定、prologue/train/ending、故事框與讀本都有音樂開關，保留原角色／字幕／閱讀按鍵與授權。train Tab loop含新開關；按音樂不跳過字幕／不推進scene。Reader只在eligible/pagination驗證成功後初始化，top rail加控件，極矮橫式與返回並排；root helper只擴充避字selector，公版無music且版面保持。結局到shelf先prepareNavigation，#shelf/#city alias不啟動中間80曲。

全遊戲依賴與14HTML的shared reader-layout query同步background-music-1。原書／經文／圖／城景／故事與進度schema保持；Seven離線包只同步root helper／shared query，不帶遊戲音樂。精簡QA見validation-summary.json。確切merge SHA、Pages與正式站證據記於PR。

Linux Chromium／WebKitGTK不是實體iPad Safari或App封裝；未主觀聆聽。WebKit本機媒體測試用支援HTTP Range的唯讀預覽，以避免SimpleHTTP server不支援seek造成MEDIA_ERR_NETWORK。正式站須另驗Range206與播放。
