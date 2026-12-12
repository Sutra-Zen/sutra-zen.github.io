# 2026-12-12 全日交接：十四冊、四語、純粹讀經與世界修正

這份交接依實際 Git 歷史、GitHub 已合併 PR 與各批原驗證記錄整理。讀本、遊戲、來源與美術的舊紀錄保持原樣；本文件不把不同來源快照的觀察數相加當成新的完整測試。

> 今日PR191～202的產品更動已完成發布及各批正式驗證。最後產品為PR202 merge `e57e7ebc6a56fca0d629135ab53f7e79889a2eb0`：Pages成功、280正常TLS、3北境視角及真進港／下船通過；讀經最新資料仍 `reader-53bf595caff15780`。本次最後提交只補交接與證據，不改產品程式。各批原失敗與E視覺finding保留，由F完成修正，不追溯改寫。

## 專案與起點

- GitHub：<https://github.com/Sutra-Zen/sutra-zen.github.io>；正式站：<https://sutra-zen.github.io/>。`/workspace/sutrazen-map` 只是本機掛載名稱，不是網站前綴。
- 今日第一批前 main 為 PR190 merge `e5e9b97550b0afdbfada584b49466adba7a26b40`；PR190 是 12/10 的週交接，今日第一筆實作是 `5a7990fbc1afdd177f53e49f388587c4e715382c`，接續 PR191。
- 純粹讀經由 PR196 已發布的 `d214d9c463f76f1388d681ed8158df2e563b56ca` 開始。今日 PR191～196 的 Git author／GitHub merge 日期皆為 2026-12-12 UTC；下表時間使用 GitHub `mergedAt` UTC。
- GitHub Pages 保持既有 legacy `main`／`/`，由 managed `pages-build-deployment` 發布。沒有改為自製 Pages workflow、另建 repo 或 project-path URL。

## 今日發布鏈與可查證據

| UTC 合併時間 | PR | 實作 commit | main merge | 主要結果 | 發布證據 |
| --- | --- | --- | --- | --- | --- |
| 05:33:32 | [191](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/191) | `5a7990f` | `a7fff67c00c636e7293a876e2f00890c3f8238a7` | 四禪／五根五力固定中央實心導航、經文視窗穩定 | [發布留言](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/191#issuecomment-7645626312) · [Pages 48936845880](https://github.com/Sutra-Zen/sutra-zen.github.io/actions/runs/48936845880) |
| 08:57:02 | [192](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/192) | `b23c073` | `65dc7109ac0473cdc20c10a0dac3d20d1a6775f1` | 最後第14本《七覺支》四語高清寬版完成 | [發布留言](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/192#issuecomment-7649181109) · [Pages 48954996149](https://github.com/Sutra-Zen/sutra-zen.github.io/actions/runs/48954996149) |
| 11:50:20 | [193](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/193) | `bb3dd64`、`edb6d05` | `f6f22fd5e0b4f2b48bc7386c9c699502866a3d1b` | 指定修圖、四語疊字、十四本僅載核定寬圖、古圖與現行地名 | [發布留言](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/193#issuecomment-7651344948) · [Pages 48970759218](https://github.com/Sutra-Zen/sutra-zen.github.io/actions/runs/48970759218) |
| 13:42:39 | [194](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/194) | `43558d8` | `3b9f41c634f6c91654d46193ebdc86fda4ce2296` | 同頁音樂擁有者、完整片尾時計、透明古圖紙與細修 | [發布留言](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/194#issuecomment-7652773099) · [Pages 48981207373](https://github.com/Sutra-Zen/sutra-zen.github.io/actions/runs/48981207373) |
| 14:30:12 | [195](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/195) | `3bfce85` | `5d6033d8e9f96ffb5e5f36c86848bc95eac5fd67` | 遊戲封面、介面、地圖、城池、78事件、序章與結局四語 | [發布留言](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/195#issuecomment-7653514356) · [Pages 48985784227](https://github.com/Sutra-Zen/sutra-zen.github.io/actions/runs/48985784227) |
| 14:46:44 | [196](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/196) | `e0856ac` | `d214d9c463f76f1388d681ed8158df2e563b56ca` | 修復選中語言在 hover／touch sticky hover 的對比 | [發布留言](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/196#issuecomment-7653671506) · [Pages 48987401721](https://github.com/Sutra-Zen/sutra-zen.github.io/actions/runs/48987401721) |
| 15:40:45 | [197](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/197) | `d5ff11f` | `00ca93cf8cd888f2242a867fd4a1436e0b0799ce` | 純粹讀經、真離線、十四新寬圖封面；正式發布 | [Pages 48992872859](https://github.com/Sutra-Zen/sutra-zen.github.io/actions/runs/48992872859)成功 · [237 TLS／四語正式操作](reader/releases/197/release-proof.json) |
| 15:51:57 | [198](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/198) | `eaa70b1` | `bb4bf18b78dce2e9f4e1782daba1378a8dac3a7e` | 十四專頁四語UI／新封面、舊內嵌圖保存 | [Pages48993999484](https://github.com/Sutra-Zen/sutra-zen.github.io/actions/runs/48993999484)成功；[268TLS與返回finding](guide-assets/releases/198/status.json) |
| 16:37:35 | [199](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/199) | `f55dd62` | `3767f6dfa874651c8b1d5d77210ed8e48c82c70f` | 讀經更新重試、專頁語言返回、經文來源標籤、全日交接 | [Pages48998688468](https://github.com/Sutra-Zen/sutra-zen.github.io/actions/runs/48998688468)成功；[274TLS／四語讀經與專頁](reader/releases/199/release-proof.json) |
| 17:01:05 | [200](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/200) | `7707d2a` | `2bc5174a0b5e15bad2211a664003178c8f389682` | 海面19遮罩，保留原圖；地形／導航未改 | [Pages49001095060](https://github.com/Sutra-Zen/sutra-zen.github.io/actions/runs/49001095060)成功；[280TLS／3正式視角](sea-water/releases/200/release-proof.json) |
| 17:17:37 | [201](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/201) | `670f009` | `fee5dcff297f3e7dbe700999ad6cd9a4a4d8a2ec` | 北海水域連續、較近合法靠岸點與AG有界海路細化 | [Pages49002826728](https://github.com/Sutra-Zen/sutra-zen.github.io/actions/runs/49002826728)成功；[280TLS／真CTA及視覺finding](harbor-approach/releases/201/status.json) |
| 17:45:05 | [202](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/202) | `73dfa70` | `e57e7ebc6a56fca0d629135ab53f7e79889a2eb0` | 原海口遮蔽保留，現行18遮罩／36節點 | [Pages49005670108](https://github.com/Sutra-Zen/sutra-zen.github.io/actions/runs/49005670108)成功；[280TLS／3北境＋真CTA](sea-water/releases/202/release-proof.json) |

PR191～196 均經可審閱分支／PR、正常 merge、確切 merge 的 managed Pages 成功及正常 TLS 公開檔案核對。PR197的 Pages、正常TLS237檔及四語實際入口／返回／離線重開已通過。PR198的 Pages與268檔正常TLS通過；其公開直接語言返回finding如實保留，由後續修正。原始失敗與針對性重測的來源、方法及範圍保留在相應驗證索引與發布留言。

## PR191：先修讀本一致性與全文經文視窗

四禪與五根五力移除書內浮動經文及翻頁鍵避讓／透明描邊，恢復共享底部經文帶與一般實心按鈕；以 `data-reader-fixed-navigation="true"` 保持橫式前後按鈕在兩側中央。四禪末張總表在短橫式讓原整幅圖及相對疊字一起容納，原圖與字級不改。共用 iframe 同步改為合併更新且只寫實際變動，避免全文經文視窗的原節點／連結與焦點反覆消失；深底來源連結使用可讀金色。

- 重要檔案：`reader-layout.js`、`game_antigravity/reader.{js,css,html}`、兩書 `book.{js,css}`／入口、`AGENTS.md`。
- 公開索引：[reader-consistency-validation.json](../game_antigravity/reader-consistency-validation.json)。兩書四語手機／iPad 逐頁 1,648 狀態，另有原生讀本、直式、自動播放、全文視窗與其他書回歸；總表四語84狀態／72還原、安全區9案30狀態分開記。
- 發布：正常 TLS 106/106 檔；正式站三書×四語12案、171可信實際操作、24次全文關閉／繼續與緊接翻頁，0非預期錯誤。初次公開報告的目錄 URL→index.html 映射錯誤保留，僅修私有方法後原12案重跑。
- 使用者裝置「所有按鈕完全卡死」未在 Chromium 重現；已修可重現的重建與焦點問題，不把未重現情況寫成查明根因。

## PR192：十四冊完成，《七覺支》37步保留

《七覺支》原12頁內36個 cue 加片尾共37步，原繁中、經文、時序、相對導讀與 page＋cue 模型保持；修正原本非零 cue 書籤重載映射。十二幅忠實手繪寬圖及第11、12幕14處去字後網頁標示，與原有14處教學字皆有四語。日文名詞附振假名；五蓋的本書僧衣坐姿原設定保留。

- 英文16組經文31次出現採 Bhikkhu Sujato／CC0；日文2組7次出現採關西官方譯文／CC BY-NC-ND3.0，另14組24次為明示的 SutraZen 日文編譯，沒有冒稱關西全文。這些「繪本引用」不能用作純粹讀經的經文全文。
- 新寬圖交付2612×1080，原生約1949～1952×806～807，以全幅 Lanczos 正規化及 progressive JPEG90／4:4:4；沒有裁切或宣稱原生即交付尺寸。原圖、13.jpeg、原資料、原生生成檔、失敗候選與 prompt／provenance 全保留。
- 重要紀錄：[validation.json](../seven-factors/book/validation.json)、[sources.json](../seven-factors/book/sources.json)、[artwork-provenance.json](../seven-factors/book/artwork-provenance.json)、[MULTILINGUAL_BOOKS_HANDOFF](MULTILINGUAL_BOOKS_HANDOFF.md)。本機接受46案880狀態，包含74次實際書籤重載，批次界線與音訊取消疑點照原報告記錄。
- 發布：92/92正常TLS檔案、12張圖解碼2612×1080；四語4個獨立設定檔實際操作，含S11六狀態、全文經文與37步返回。先前日文滾輪失敗與重新建立正確初始 iPad viewport 的後測分開記，不宣稱已證明瀏覽器內部原因。
- 這是最後一本製作工作，遊戲主線仍在四向四果之前。保留原三段退場→獨立通知→自由地圖，不自動開下一書。

## PR193：作者指定修圖、寬圖載入、古圖與地名

- 十四讀本只載已核定故事寬圖；原窄圖鍵保留作幾何／對照，不先載為可見圖片、不作失敗回退。當前 token＋load／decode 才顯示，慢網路／失敗有四語提示和重試。四聖諦原生影片資源卡是明示的非故事例外。
- 五陰：四語色受想行識、月亮左右色調、量杯10／5／0。六處：身識定位，鼻／舌／意四格一致角色、鼻識去奇怪垂根。四不壞淨：八幕角色、兔子、學士服及岸線。四念處：快轉遙控器六鍵與暫停牌懸繩；後續 remote-v3 候選在PR194被否決，執行版仍為原本正確 remote-v2。
- 四正勤：生欲小貓；四禪：第20～123步16牌與四語字共同上移；五根五力：晴／雨三幕河道右前景散石。四念處／安那般那五蓋旁白解除截斷；七覺支教學詞在對應怪獸旁。八正道只去編輯性重複「節錄」標題後綴，真正經文／來源不改。
- 古圖改土黃卷紙與簡化山海圖，當批33點與原座標、權限、定位共用；PR194再去掉重複點成32。峽灣移除背景棚船局部疊圖；王都瀑布只讓完整腳掌走真木橋和岸頭。
- `play/story/dialogue-place-updates.json` 在原資料之外精確修28事件49欄（8段口白），編譯前核對原SHA與每欄before。原 `dialogue.json` 位元組不變；保留78事件／76段口白／14書、ID、動作、原來源與結局旗標，雪峰末段聽聞滅諦山門已開後仍回自由地圖。
- 索引：[reader-corrections-validation-20261212.json](../game_antigravity/reader-corrections-validation-20261212.json)。標題112案＋8生命週期、寬圖168鍵、四禪受影響cue2,496狀態等按固定來源分開，不相加成新頁數。正式站TLS107/107檔，古圖2案，四語讀本32案96狀態、1,272次實際同源回應SHA；0舊窄圖請求。
- 既有2,225個jpg/jpeg/png/webp及其他舊圖皆保留。新圖獨立檔名，保留工具原生稿、候選、prompt與局部合成紀錄；未對既有圖降解析度或有損重壓。原生約1951×806再全幅正規化2612×1080者明示尺寸，沒有冒稱原生2612。

## PR194：音樂、完整片尾、字幕與透明古圖

主遊戲以同源 reader／city／shelf iframe 保持同一音樂 owner、audio element、world 與原 collection／story store。進書前切故事音樂，回圖恢復探索曲，背景世界停止繪製；原直接網址、reload、history、資格與完成退場保留。基準 Chromium 未重現作者裝置靜音，不把殘留結局節點說成已證實根因。

片尾去掉「看下一段／看完這一段」，保留暫停、原速度與完整一頁播畢後翻頁。當前請求 token、圖片 load／decode 與可見兩幀完成後才顯字幕並啟動時計；失敗只重試，靜態／減少動畫也須完整閱讀。原十三段／三圖、經文與旗標不變。

- 四念處與安那般那旁白回共享置中上帶；七覺支p7惛沉回怪獸上方字幕下、日文完整振假名；四向四果p14兩上金框局部下移。
- 作者否決 remote-v3 新候選的按鍵方向；候選保留 `rejected-not-used`，實際載入原 `mindfulness/book/images/wide/S03-wide-remote-v2.png`。不得把候選寫成已核定或重新為方正外型重畫。
- 平原茅屋屋頂完整腳掌阻擋與舊存檔合法恢復，真道路可走。透明卷紙新PNG保留原白底版；工具原生1951×806、全幅重採樣2612×1080，紙內柔和近不透明alpha，非全255／逐像素不變。古圖現32點，保留唯一 `faith-root-power`、去重 `faculties_overview`。
- 四如意足、四禪、五根五力、七覺支「閱讀說明」重複子標只在呈現層隱藏；正文、來源、七覺支來源表與安那般那修行總覽保留。
- 索引：[reader-music-ending-validation-20261212.json](../game_antigravity/reader-music-ending-validation-20261212.json)、[ending-playback-validation](../play/ending/ending-playback-validation-20261212.json)。音訊9案38狀態、字幕64案176／七覺支32案48、完整片尾自然路線及慢圖／失敗／靜態時計分開記；屋頂13CPU／7實際輸入、結尾小標64案等都有原來源。
- 發布TLS49/49，公開5案。手機真進書 index=0、未按Next即 story／playing=true，回圖 explore／playing=true。四個刻意靜音案的6筆故事MP3取消單列，0非預期錯誤。2256個原圖路徑完整未改／刪，十四本資料、catalog、原劇本與進度schema保持。

## PR195～196：完整遊戲四語與已選語言對比

現行 `/game_antigravity/` 封面、設定、HUD、山海古圖、書架圖、地標、城池、心聲、主線、通知、序章／電車與結局均為繁中、簡中、English、日本語。沿原 `sutrazen.ag.prefs.v1`、`normalizeLang` 及同源父偏好；儲存失效仍可同頁記憶，同頁換語保留世界／音樂／對話比例、焦點與進度。靜態HTML與動態元件各自註冊／刷新，不使用全文件MutationObserver。三份新語言 manifest 保留相同App ID／scope／起點。

翻譯基準是目前 `play/story/handoff.js` 的78事件（4,430繁中碼點與換行不改），不是舊raw劇本；逐ID驗原文以防套過時翻譯。另有8角色、13通知、現地名，保持原典、書籍流程與14本原圖文四語／頁數。城池8組英日引文用SN35.245官方原句；片尾保留SA262，英日明示「相關巴利經文 SN12.15」兩句。SA262整篇主平行是SN22.90，不能把SN12.15寫成完整平行。

- 英文 Bhikkhu Sujato／CC0；日文關西官方／CC BY-NC-ND3.0；創作對話不歸給譯者。見[localization-sources](../game_antigravity/localization-sources-20261212.json)、[localization-validation](../game_antigravity/localization-validation-20261212.json)。短橫封面按鈕完整；英文書架矩陣沿原容器加寬。設定回標題重複ID修正；開同源子頁時正常close古圖modal，包含browserForward，沒有強制點擊繞過。
- 完整本地四語×手機／iPad8案98狀態，1,924實際response body匹配；另960對話／通知狀態、序章24、AG overlay120／舊呼叫9等分項不冒稱整個遊戲重跑。2,292原圖／原稿／原典／核心存檔路徑保持。cohort `game-four-languages-20261212-1` 的65檔只換query有獨立recipe；音樂／store／prefs／scene單例核對，原純資料故事的兩query保持。
- PR195發布TLS83/83；公開5案22狀態、88實際回應SHA、同一音樂owner與14書進度不變。發現選中語言sticky hover對比不足如實留在發布留言，轉獨立小修，不改寫成完全視覺通過。
- PR196只提高選中selector權重，原金底／深字色、字級、版式、JS與圖片不改；兩處CSS query更新。本地四語×tap／click+hover8狀態全可讀；公開手機English touch、桌面日本語click／hover兩案均`:hover=true`、金底與`rgb(33,22,8)`，16px文字在按鈕內。TLS5/5，前批82產品檔79個完全不變。見[language-choice-validation](../game_antigravity/language-choice-validation-20261212.json)。已知切來源MP3取消照原報告單列。

## PR197（A批）：純粹讀經正式發布

[PR197](https://github.com/Sutra-Zen/sutra-zen.github.io/pull/197) 基於已發布PR196 `d214d9c463f76f1388d681ed8158df2e563b56ca`，head `d5ff11f9a993db58a8ef1d5d4c4d6e2fbad15553` 正常合併為 `00ca93cf8cd888f2242a867fd4a1436e0b0799ce`，兩者 Git tree 同為 `e8b2b3823c0be25b39de09edfbff66cce3904a32`。作者已於原試作指令後明示直接發佈；原附件的試作限制不覆蓋後續授權。Pages run [48992872859](https://github.com/Sutra-Zen/sutra-zen.github.io/actions/runs/48992872859) 對此確切merge成功，正常TLS237／237與四語公開操作通過，見[發布證據](reader/releases/197/release-proof.json)。

入口為 `/sutra-reader/?lang=zh-Hant&return=ag`，既有AG和 `/game/` 封面共用 `play/sutra-reader-entry.js`，順序為開始／繼續旅程→純粹讀經→設定。一般開站先有封面，選旅程才執行原序章／電車並載世界；讀經無需地圖、劇情、怪獸或通關，模組按需載入、不先等地圖。原完成、退場、待處理劇情及明示地圖深連結維持流程。回AG封面為 `/game_antigravity/?screen=title`，回舊入口為 `/game/?readerReturn=1`；只接受已知return值，不重播片頭。

四語UI、標題、錯誤、來源與可及標籤，首次直接列十四主題。主題→選經→實際經本，各自能回主題／換篇／查來源／回封面；中文雙文本與中文在上英文在下對讀、英文直接正文、官方日文與振假名，缺譯明示且實際有英文才提供英文閱讀。Aa有18／21／24／28px與暖紙／白紙／夜間，預設21px暖紙；垂直連讀、前後鈕或左右側上下移動近一可視頁，不跨經。中央收合工具列、鍵盤焦點／選字／手勢、不同經本獨立定位、字級／旋轉／重開段落恢復均已實作。

### 來源與涵蓋

- 14主題沿 `play/collection/catalog.js`，不加第15「無常」。十三專頁 `scripture-bilingual/guide-map.json` 的91卡／66不同南傳中英資料，加四聖諦另5卡／3資料。共96卡合併91條目，包含88選經與3延伸。77選經至少一完整版本、11只有原頁節錄；不能把「其中有全文」說成每種漢譯底本皆全文。
- A批正式資料版本 `reader-4e9035b23d42e6a2`，共212共享正文：69份完整中英、74份原漢譯／延伸文本、69份官方日譯。69中英1,923原unit的字元／ID／所有metadata相同；53原題記、294原引文段與原卡來源／關係精確保留。正文由 `scripts/build-sutra-reader.py` 從本地抽取，不執行時跨站抓經、不手抄第二套。
- SA46↔SN22.79是不同傳承平行文本，分開ID／位置，首次換本從篇首；SA55與原SN22.48卡合併共用正文仍保留兩卡關係；DN2只有南傳完整中英／官方日譯，無虛構阿含版；SA322只有2段阿含節錄，none代表未核實直接平行，不是已證明無平行。
- 四聖諦5卡合併4條，完整中英SN56.21／MN28／SN56.11三資料；T251心經按實際經名，無假造南傳平行。完整心經不在末尾再重複另一來源卡短引文，其他精確引文留provenance。
- MN10原59units及18題記保留；32段較長莊譯的英文補讀明示DN22，逐段`enSourceUid`／`sourceNote`及來源連結／譯者／CC0保留。不得冒稱Sujato MN10原文，不把DN22選段稱為DN22全文。
- 69份關西官方現代日譯，65份固定SC repo、4份SN46.51／52／53／55官方API快照。直接核對1,485正文／標題、207footer及1,189ruby去rt後還原原字；不是書內日文字幕、SutraZen片句編譯或SAT漢文。69所選南傳UID全部有日譯，不能說成72漢譯原典底本已有日譯；漢譯的日譯待備與其南傳平行經日譯分開顯示，74待備底本包含2延伸文本。
- 真實日英同段對齊0篇，正式資料隱藏未核實對照；寬窄／特大字日英並排功能只以明示獨立測試資料驗，不放入正式目錄。簡體為OpenCC0.1.7 `t2s`字形顯示，保留原繁體，不說成核定新譯。論書／論文列延伸；來源抽屜顯示實際原卡版本與玄奘等譯者metadata。
- [COVERAGE.md](reader/COVERAGE.md)／[coverage.json](reader/coverage.json) 與 [Japanese README](../sutra-reader/japanese/README.md) 記逐篇實況。可重跑 `scripts/check-sutra-reader-corpus.py`，不依賴私人artifact；每卡關係、來源動作URL／標籤、逐字／metadata、題記、日譯原HTML與API精確bytes皆核對。

### 新版封面、儲存與離線

十四主題封面均換成遊戲目前實際核定的高清全幅寬圖。`guide-book-assets.json` 由 `scripts/build-guide-book-assets.cjs` 擷取各書目前renderer／i18n的真正圖片路徑與query、尺寸、來源與SHA；例如五陰使用核定 `a10-tone-v2.png`，沒有重繪、壓縮或恢復舊圖。十四圖×四語56次載入／解碼核對完成。這份共用manifest也供後續指南封面沿用。

讀經只寫獨立 `sutrazen.reader.v1`，以topic／entry／actual text／paragraph ID與段內比例保存prefs及位置；game-save與原書籤隔離。閱讀時沒有遊戲音樂，回封面遵守既有偏好。明示日文改讀英文後，續讀仍保持實際英文經本，不被重新選為日文版。

專案原先只有遊戲manifest，沒有Service Worker。A批新增僅控制 `/sutra-reader/` 的worker及四語manifest，不接管遊戲路由。shell cache為 `sutrazen-reader-shell-sutra-reader-20261212-1`，正文為 `sutrazen-reader-verified-texts-v1`、封面為 `sutrazen-reader-covers-v1`；目錄另按data version保存。先快取介面／目錄，正文按需核對UID、資料版本與SHA-256才顯示／快取。已快取能離線重開，未下載提示／重試。首次worker控制前多篇載入逐一排隊，遲到舊請求不取代現文；新版目錄拒絕混舊正文，快取寫入失敗不阻止已核實線上閱讀。

### 實際驗證與界線

[VALIDATION.md](reader/VALIDATION.md)／[validation.json](reader/validation.json) 及 [evidence](reader/evidence/) 有固定來源與方法；不同案例組不相加成唯一閱讀頁數：入口與原旅程42/42、UI25/25、聚焦版面／來源8/8、獨立檢查57/57、真ServiceWorker／離線17/17、新封面四語56張。涵蓋新舊存檔、四語直橫、版本切換／三種中英顯示、Aa／選字／方向鍵、back／reload／重開／storage失效、日英測試資料、196CSSpx／200%等效重排、題記與補讀、四語離線錯誤／重試、首次安裝競速、cache損毀／換版拒絕等。

相對A起點1,415個原書／原圖／指南／原典資料／故事／核心存檔／音樂與Google追蹤路徑未改，無刪除。原始失敗保留，實際修工具列inert還原、日文英文續讀、選文Shift方向鍵誤翻、首安裝cache遲到請求；不回寫舊失敗為通過。暖紙小字對比4.545／卡片4.827、正文約10.58；四語真實截圖見 [SCREENSHOTS.md](reader/SCREENSHOTS.md)。

舊 `build-game-entry --check`／single-entry guard預期封存SHA與現main既有SHA不同；`game2D/index.html`仍為原 `4dad9cef…`，本批生成game模板一致，沒有改guard遮掩。舊prologue／outro保護基準停在早先重製前、舊SEO正文基準、reader-policy locked URL不容既有query及第三方Lucide逾時都如實列為未通過；現行main來源保護、15頁SEO同步、Google SHA與新真入口／原旅程測試另通過。

所有browser結果為Chromium真DOM／輸入／網路，但viewport／觸控／safe-area／200%等效CSS重排不等同實體iPhone／iPad Safari、OS PWA安裝、原生pinch或真磁碟配額耗盡；配額失敗是精確注入。PR197 的 exact merge／Pages／正常 TLS237檔及四語公開操作已完成，見[發布證據](reader/releases/197/release-proof.json)；PR199 後續正式驗證另見 C 批。

## PR198（B批）：十四心智圖專頁封面、四語UI與全書入口

作者在讀經A批之外，追加十四專頁也使用新版全景封面、四語操作介面，入口可到各書完整四語網頁文字。B批分支 `feat/guide-book-languages`，起點為A merge `00ca93cf8cd888f2242a867fd4a1436e0b0799ce`。實際 PR198 head `eaa70b14f8ca55e5145566231e869d6c4b9af4a4` → merge `bb4bf18b78dce2e9f4e1782daba1378a8dac3a7e`，15:51:57 UTC；Pages `48993999484`成功，正常TLS268／268。當時資料版 `reader-f7f5873b3f206cad`。本地56專頁＋56原讀本及9項轉向／返回／44px檢查通過，5,547原段落及154原典blockquote保持。公開直接?lang且未碰選單的返回會落回其他偏好，這個實際finding保留，於後續修正；沒有宣稱B整套公開UI已通過。

- `guide-reader.js`／`guide-reader.css`、可重跑注入／建置 `scripts/guide_reader.py`／`scripts/build-guide-reader.py`、既有指南建置掛鉤及14份guide HTML，沿A的 `guide-book-assets.json` 使用核定寬圖。UI由現有四語文字和明示翻譯控制，連至book時帶實際`lang`。
- 原中文指南分析、原經文、來源卡、雙語完整正文及四聖諦特殊生成資料保留。這是指南操作介面四語化，不冒稱十四頁的完整中文研究／分析全部英日翻譯。
- 各book原口白、正文、四語內容與圖片保持；共用 `reader-layout.js` 舊三本字幕按鍵語言修正與14入口cache query更新另清楚驗證，不作為重寫書內文字。
- 六處舊base64內嵌封面沒有其他圖檔精確副本，已從A merge源HTML嚴格base64解碼保留 `docs/guide-assets/legacy-covers/six-senses-original.webp`，180,096bytes、960×640，SHA256 `1d0c366d964c80a29a0a2d372ad1a5eefab4802acf9d22061ebb5d7ccbacfeb5`。只解碼、未重編碼／縮放／改色；原dataURI、源HTML與locator等在同目錄 `.provenance.json`。替換顯示封面不等於刪除原圖。
- 14份guide HTML生成後，讀經source manifest跟著重建，因此212正文的資料版本也會更新；需證明原經文／ID／metadata與實際字句不變、index／text同cohort一致，不能用版本變動宣稱重譯。

## PR199（C批）：讀經／專頁後續修正與全遊戲經文複驗

正常 merge `3767f6dfa874651c8b1d5d77210ed8e48c82c70f`，head `f55dd628bae85452eab84b4f7bc2648ec980b85f`，同一 tree `72e99dd221293c6e377c40f36d4b370a19096c1d`。Pages48998688468成功；274個正常TLS檔案與 exact merge 逐一吻合。四語公開實際讀經入口／全部14新封面／28px／返回／遊戲存檔不變，日文舊快取升級後離線重開；四語專頁指定URL→原生讀本／四語疊字→query-free返回所選語言均通過。A舊快取 `reader-4e9035b23d42e6a2` → C `reader-53bf595caff15780` 的公開更新亦通過。[完整正式證據](reader/releases/199/release-proof.json)。

- 當前批次以 PR198 為底，分支 `fix/reader-retry-and-guide-language`；公開成功狀態以實際PR／Pages為準，不從分支名稱推定已發佈。根 `docs/HANDOFF.md`、[試玩結果](game-playtest/README.md)及 [112組視窗證據](game-playtest/evidence/scripture-dialogs.json)列範圍。
- 純粹讀經：載入舊目錄後本站部署新正文，原Retry會重複舊版?v；修正為顯式重試重新取本站目錄，正文記憶體快取按版本／ID／SHA隔離，過期非同步請求不顯示。保留原URL、實際經本、日文UI／英文正文、段落ID／比例與字體。閱讀殼升為 `sutra-reader-20261212-2`，同scope SW與模組版本一致。20／20新版離線／換版案例及原25UI通過；原失敗的SW與無SW三次Retry循環保留。
- 專頁：有效的直接URL語言記入自己偏好，回頁也可從同源／同題本書referrer辨別；不認外站或其他書，不寫遊戲偏好。4直接語言、zh-TW/CN別名、全禁storage回頁、負向referrer共9案通過；原9項轉向／明確選單返回另測，共18項targeted，沒有冒稱再跑56＋56整套。專頁殼query升 `guide-reader-20261212-2`，資料相依重建為 `reader-53bf595caff15780`。全部212ID及3,690段落物件與PR197仍逐一相同。
- 作者要求經文視窗平行展開：實際十四本×四語×兩方向112／112通過。Hant/Hans/EN為393×852／852×393，JA為820×1180／1180×820；不是每一語都四尺寸。測X／Continue／Escape、捲動、連結／節點／焦點跨40～45RAF穩定、關閉後Next／Previous、父modal清理／返回。額外22指定場面中21當場通過；一案立刻查焦點太早，三次相同回放確認native blur12～37ms後正常、實際翻頁正常，沒有新增不必要焦點hack，也未重寫失敗報告。
- 發現來源英日按鈕標SuttaCentral卻到本站導讀，已改成僅真SC網域顯示SC、其他顯示通用原典／來源說明。保留完整原文、同一link節點與href；12提供者案例通過。`game-playtest-20261212-1`共享host與app/reader/city/shelf的query成鏈一致；僅reader URL增加cache v，頁碼／review／語言／hash／eligibility／pending／save均不變。最終cohort另做provider12及map Back/Forward／shelf／city三路徑；112基準與此小改追加分開記錄。
- 試玩33檢查通過：全新AG原序章／電車／必需對話／第一書、原經新分頁關閉→X→Next→未完成返回自由地圖、完成複習／title／純讀經、設定語言／音樂／音效／搖桿、城池／書架／歷史返回、同一音樂owner及時間持續。只存在的控制才測，未說遊戲有字級／語音選單。模擬存檔是自己的隔離fixture；未寫作者進度。

## PR200（D批）：北境海方形水色正式修正；E航路另批

作者後續三張截圖指出海面矩形色塊，及從北境海按「前往四不壞淨港」先大幅往左再回頭下去。這些在 `game_antigravity` 活動世界另批處理，所有原圖、schema／劇情／權限保持。

- **海面根因已定位**：矩形源於景物圖保留的外圍海水，尤以 `scenery-northern-peak-mindfulness.bf15ba0438946997`、`scenery-coast-join-sandsea-effort-north.b7d618d8e3b1a36c`。不是把整片海重新染色即可。最初移除uniform底圖替換的假設已撤回、`world.js`恢復，不要把該候選當修正。保留UV／圖層ablation探查；正式AG-only SVG／CSS helper已完成：19個原生註冊遮罩／38個節點，3,646,218受保護原生像素與海域外像素保持；6個視角、3產品整合視角及使用C原地形／導航的獨立D組合3個冷啟動均通過，原圖／底海UV不變。完整[海面證據](sea-water/README.md)保留；正式結果見下一項D發布證據。
- D批來源與發布：head `7707d2a0ed98dc75a5450aac3206b78717b9f215` → merge `2bc5174a0b5e15bad2211a664003178c8f389682`，tree同為 `61fa390df43062382619e934a0eb2621eaae501a`。Pages49001095060成功；280／280正常TLS，公開3相機／546實際來源回應SHA吻合、19ID×2共38遮罩且無略過，原底海UV／來源圖及正常區域書籤已初始化後的完整存檔保持。三幅正式JPG由root親看，[正式證據](sea-water/releases/200/release-proof.json)。初測漏種原有區域造訪書籤的fixture失敗原樣保留；修fixture而非產品、不排除儲存key，重跑3案通過。精確explore MP3 ERR_ABORTED另列，其他意外錯誤0。D不含E地形／導航改動，36份物理相依與C位元組相同。

## PR201（E批）：航路正式通過；近港視覺finding由F修正

原北海圖框下方一段可見海水被判為 void／chart-edge；碼頭另固定使用最西側水點，造成多餘西繞。AG wrapper 只在已核對正向海水區補齊連續水面，原地面／屋頂／鎖定地標及實體碰撞優先；完整46船身探針、10度旋轉細步及0.055世界單位移動檢查保持。碼頭只新增原守門函式已允許範圍內的導航候選，不改公開碼頭連結、轉移ID或資格函式。共享導航的14次有界海灣細化有AG能力旗標，原陸路／未啟用的海路結果相同。

- 七條CPU航路均縮短且細步抵達；122原實體障礙、32新水面船身方向、所有原地標與航速／水位／定位保持。三個獨立近港 motor 案及原未啟用陸／海路的完全相同 waypoints 通過。腳本以B的物理程式作基準，兩檔與C及D逐位元組相同，不能說B其他產品均等於C。
- 兩個獨立瀏覽器環境以同一5／14fixture，實際按原CTA並抵達相同港口、原faith-ferry:0:in靠岸、地圖仍可操作；完成冊數、書籤、劇情／待播字串保持。四個實際E程式URL及SHA、前後來源穩定核對通過。近港(1931,1700)最西水位X1345→1402.3125，減少57.3125圖面像素西繞；點CTA至路線可用920.5→1233.1ms，僅各一次本地測量，無實體裝置效能保證。
- 作者截圖無座標，不能宣稱精確重演其當下位置；這個例子前後都是向下斜行，修正是減少西偏及多餘固定水點。真正正下方對到目前港口屋頂／木構，保留阻擋，不為直行放寬穿岸。不是任意水面的全域最短航線承諾。
- 根因探查保留：單改graph折線曾僅改善約5%，被視為不足；補充連續水域及合法碼頭候選後才接受。曾只加孤立fan節點而無入海邊的候選無法被A*選用，已撤回並加入逐條完整船身驗證的懶檢查入邊。alpha非零不代表岸線，原圖仍有不透明純海背景；native屋頂註冊證實正下方阻擋應保留。
- [航路交接](harbor-approach/README.md)及[本地驗證](harbor-approach/validation.json)完整記來源與限制。快取鏈為index→app→world→navigation／terrain-patch的 `harbor-approach-20261212-1`；原D海水遮罩／gates及可變audio／store／prefs單例URL不變。E head `670f0090901c9a46a9312a9126b657fa0b1ab37d` → merge `fee5dcff297f3e7dbe700999ad6cd9a4a4d8a2ec`，tree同為 `aa1d81290e036258062b62ce9e10a9a594a7c74f`；Pages49002826728成功、280／280正常TLS。正式站真CTA抵達同港下船，5完成／書籤／劇情／待播保持，最西船位X1402.3125，198實際來源SHA吻合、非預期錯誤0；路線可用1574ms是單次公開測量。最初harness在封面預載未完就換document，7個未使用故事圖取消致嚴格檢查失敗；先等待封面networkidle再導航後重跑通過，保留原失敗且未改產品或放寬分類。root目視兩張公開圖發現海口遮罩造成底層碎片，故[發布狀態](harbor-approach/releases/201/status.json)明記functional-pass-with-visual-finding，不宣稱E該場景視覺通過。

## PR202（F批）：保留海口原有遮蔽責任，正式發布完成

近港(1931,1700)公開試航已成功，但D把 `fjord-sea-mouth` 的水面alpha退掉，露出底下原已裁切的北岸岩壁上緣及fjord區域底圖天空，呈現海面浮碎片。四個同視角因果對照已確認：C原版完整、E全部遮罩有問題、只恢復海口原alpha即乾淨、重加海口遮罩問題重現。獨立審查另驗原海口上緣alpha漸變，保留原水面沒有新增硬矩形。

最小修正只讓海口不參與新遮罩，保留它原來的水面／遮蔽及alpha；其餘18幅仍以原生座標遮罩去色塊。物理海域gates、原圖RGB／crop／位置、航路、靠岸資格與進度保持。這也說明「單圖內純海／受保護像素保持」不能單獨證明完整合成正確：純海可能同時負責遮住下層不屬於此視角的舊畫作。F快取鏈升為 `ocean-context-20261212-2`，原E導航／地形token保持。F本地18遮罩／四產品視角已通過，3,646,218受保護原生像素保持、海域外變更0，海口原PNG另核對SHA，全部19原圖保持；四產品視角無碎片，兩海口複本computed mask=none，三北境回歸與近港直橫式均目視。F head `73dfa709fa466d88a1f0775a5c86e42480d29f0c` → merge `e57e7ebc6a56fca0d629135ab53f7e79889a2eb0`，tree同為 `a008aa7a340ff16aec2be0e5614ef75afbf95e2d`。Pages49005670108成功；280／280正常TLS，正式站3北境視角／558實際來源回應與真5／14進港／201實際來源回應皆驗SHA通過，18ID×2共36遮罩、海口原圖／mask=none保持，無非預期page／HTTP／source／request錯誤。真CTA正常抵達同港下船、完成／書籤／劇情／待播保持，最西水位X1402.3125；1559.1ms是單次公開路線可用時間。root親看全部5張正式JPG，碎片消失、北境3景仍無矩形色塊；[最後產品發布證據](sea-water/releases/202/release-proof.json)。

## 原圖、既有資料與工作方式

全日基準 `e5e9b97550b0afdbfada584b49466adba7a26b40` → 最終產品PR202 merge `e57e7ebc6a56fca0d629135ab53f7e79889a2eb0` 的2,228個既有圖片副檔名路徑，Git blob全部相同、沒有刪除；[全日原圖保護核對](releases/2026-12-12-final/asset-preservation.json)。另有相對C的956個讀經／十四本／原典與核心存檔來源路徑全部保持，E導航／地形／水域gates與F完全相同。六處原HTML內嵌封面另以原位元組保存在legacy-covers，未列入此圖片路徑計數。所有已存在原圖、原生生成檔、失敗候選及來源紀錄保留，未對既有圖降解析度或有損重壓。新畫稿有獨立檔名和實際原生／交付尺寸；不同批的JPEG或PNG交付方式照各自provenance說明，不說全部新圖都是無損或工具原生2612。remote-v3留檔不代表接受；執行版remote-v2。

保持十四本原BOOK／book-data、頁數／cue、原典及相對導讀、catalog／collection／story／pending／journey狀態schema；新增來源解讀不改原引文。對話以現行編譯後78事件為準，仍保留raw來源。任何新題材先看目前實碼與最新來源，不以歷史手冊「未開始」句子覆蓋最新完成狀態。

## 快取、SEO、發布與未驗證範圍

- ES module query是版本和單例圖的一部分。改依賴須維持可變audio/store/prefs/scene等相同URL實體；query-only改動要留下前後recipe與來源固定記錄，不能假裝舊瀏覽器案例已對新hash全數重跑。
- 遊戲既有manifest／scope保留；A新增讀經專用 `/sutra-reader/` Service Worker，實際cache名稱、版本與17案離線範圍見PR197節，不接管遊戲。manifest本身不作離線能力證據。
- guide/home SEO走 `docs/seo/seo_pages.json` 與 `python3 -B scripts/build-seo.py --check`，共15頁。reader metadata獨立。
- 根Google驗證檔 `googlee0c995331ec518ae.html` 永久53bytes，SHA256 `05359eab14af74d4d9e757d4c4c179ee57c1c455986e09c0bebbdee637f86225`；禁止重生、改名、移動、刪除。另保留sitemap／robots既有政策。
- 真實實機iPhone／iPad Safari與安裝PWA／原生App未在上述今日證據中完成。Chromium viewport／觸控／DPR／safe-area或合成pageshow不等同實機。音訊仍受瀏覽器自動播放政策，明列已知媒體切來源取消，不把所有request failure當作可忽略。
- 外部提供者403或封鎖不能推斷原典不存在。阿含註解從台大獅子吼四阿含正確集合路徑找；巴利先找可核實繁中及譯者，官方repo可作內容證據，但未訪到網站／anchor不寫成訪站成功。
- 發布後需記exact head／merge、Pages run成功、正常TLS逐位元組核對、真入口操作與來源回應SHA。工作樹以後新變更不得混入舊merge的預期雜湊。

## 今天改檔的精確追蹤

下面清單以各merge第一父提交→merge的 `git diff --name-status` 產生。這比GitHub CLI單頁最多100檔的PR files回傳完整；PR193實際108檔。`A`為新增、`M`為修改。PR197的422檔是正常merge精確清單，含正文／官方來源／研究證據與新讀經程式；PR198精確274檔另附於末段；本次後續批次精確ledger於其merge後補入。

<details>
<summary>PR191：15 檔，merge a7fff67</summary>

```text
M	AGENTS.md
M	docs/GAME_ANTIGRAVITY_HANDOFF.md
M	docs/HANDOFF.md
M	five-roots-powers/book/book.css
M	five-roots-powers/book/book.js
M	five-roots-powers/book/index.html
M	four-jhanas/book/book.css
M	four-jhanas/book/book.js
M	four-jhanas/book/index.html
A	game_antigravity/reader-consistency-validation.json
M	game_antigravity/reader.css
M	game_antigravity/reader.html
M	game_antigravity/reader.js
M	iddhipada/book/index.html
M	reader-layout.js
```

</details>

<details>
<summary>PR192：29 檔，merge 65dc710</summary>

```text
M	AGENTS.md
M	docs/GAME_ANTIGRAVITY_HANDOFF.md
M	docs/HANDOFF.md
M	docs/MULTILINGUAL_BOOKS_HANDOFF.md
M	docs/SEVEN_FACTORS_AI_PROMPT.md
M	game_antigravity/app.js
M	game_antigravity/index.html
M	game_antigravity/reader.html
M	game_antigravity/reader.js
A	seven-factors/book/art-layout.json
A	seven-factors/book/artwork-provenance.json
M	seven-factors/book/book.css
M	seven-factors/book/book.js
A	seven-factors/book/i18n.js
A	seven-factors/book/images/wide/S01-wide.jpg
A	seven-factors/book/images/wide/S02-wide.jpg
A	seven-factors/book/images/wide/S03-wide.jpg
A	seven-factors/book/images/wide/S04-wide.jpg
A	seven-factors/book/images/wide/S05-wide.jpg
A	seven-factors/book/images/wide/S06-wide.jpg
A	seven-factors/book/images/wide/S07-wide.jpg
A	seven-factors/book/images/wide/S08-wide.jpg
A	seven-factors/book/images/wide/S09-wide.jpg
A	seven-factors/book/images/wide/S10-wide.jpg
A	seven-factors/book/images/wide/S11-wide.jpg
A	seven-factors/book/images/wide/S12-wide.jpg
M	seven-factors/book/index.html
A	seven-factors/book/sources.json
A	seven-factors/book/validation.json
```

</details>

<details>
<summary>PR193：108 檔，merge f6f22fd</summary>

```text
M	anapana/book/book.js
M	anapana/book/index.html
M	docs/GAME_ANTIGRAVITY_HANDOFF.md
M	docs/HANDOFF.md
M	eightfold-path/book/book-data.js
M	eightfold-path/book/book.js
M	eightfold-path/book/i18n.js
M	eightfold-path/book/index.html
A	favicon.ico
M	five-aggregates/book/i18n.js
A	five-aggregates/book/images/wide/a10-tone-v2.png
M	five-aggregates/book/index.html
A	five-aggregates/book/label-tone-corrections.json
M	five-roots-powers/book/art-layout.json
M	five-roots-powers/book/book.js
M	five-roots-powers/book/i18n.js
A	five-roots-powers/book/images/wide/S01-river-v2.png
A	five-roots-powers/book/images/wide/S09-river-v2.png
M	five-roots-powers/book/index.html
A	five-roots-powers/book/river-artwork-20261212.json
M	four-fruits-ten-fetters/book/book.js
M	four-fruits-ten-fetters/book/index.html
M	four-jhanas/book/art-layout.json
M	four-jhanas/book/book.css
M	four-jhanas/book/book.js
M	four-jhanas/book/i18n.js
A	four-jhanas/book/images/wide/S06-lap-boards-v2.png
A	four-jhanas/book/images/wide/S07-lap-boards-v2.png
A	four-jhanas/book/images/wide/S08-lap-boards-v2.png
A	four-jhanas/book/images/wide/S09-lap-boards-v2.png
M	four-jhanas/book/index.html
A	four-jhanas/book/raised-boards-artwork-20261212.json
A	four-jhanas/book/raised-boards-validation-20261212.json
M	four-purities-six-recollections/book/art-layout.json
M	four-purities-six-recollections/book/artwork-provenance.json
M	four-purities-six-recollections/book/book.js
M	four-purities-six-recollections/book/i18n.js
A	four-purities-six-recollections/book/images/wide/S01-tone-v2.png
A	four-purities-six-recollections/book/images/wide/S01-tone-v3.png
A	four-purities-six-recollections/book/images/wide/S02-tone-v3.png
A	four-purities-six-recollections/book/images/wide/S03-tone-v2.png
A	four-purities-six-recollections/book/images/wide/S04-tone-v2.png
A	four-purities-six-recollections/book/images/wide/S05-tone-v2.png
A	four-purities-six-recollections/book/images/wide/S06-tone-v2.png
A	four-purities-six-recollections/book/images/wide/S07-tone-v2.png
A	four-purities-six-recollections/book/images/wide/S08-tone-v3.png
M	four-purities-six-recollections/book/index.html
M	four-truths/book/book.js
M	four-truths/book/index.html
M	game_antigravity/app.js
A	game_antigravity/assets/fjord-near-canopy-boat-removal.png
A	game_antigravity/assets/scroll-overview-paper.png
M	game_antigravity/index.html
A	game_antigravity/map-boat-bridge-corrections-20261212.json
A	game_antigravity/reader-corrections-validation-20261212.json
A	game_antigravity/scroll-overview-artwork-20261212.json
A	game_antigravity/scroll-overview.css
A	game_antigravity/scroll-overview.js
M	game_antigravity/story-overlay.js
M	game_antigravity/story-stage.js
M	game_antigravity/terrain-patch.js
M	game_antigravity/world.js
M	iddhipada/book/book.js
M	iddhipada/book/index.html
M	mindfulness/book/book.js
M	mindfulness/book/i18n.js
A	mindfulness/book/images/wide/S02-wide-remote-v2.png
A	mindfulness/book/images/wide/S03-wide-remote-v2.png
A	mindfulness/book/images/wide/S13-wide-sign-v2.png
A	mindfulness/book/images/wide/S14-wide-sign-v2.png
M	mindfulness/book/index.html
A	mindfulness/book/prop-corrections-20261212.json
M	play/story/data.js
A	play/story/dialogue-place-updates.json
M	play/story/dialogue.js
M	play/story/handoff.js
A	reader-editorial-titles.js
A	reader-wide-artwork.js
M	right-effort/book/book.js
M	right-effort/book/i18n.js
A	right-effort/book/images/wide/S03-upper-left-pose-v2.png
M	right-effort/book/index.html
A	right-effort/book/upper-left-pose-correction.json
M	scripts/build-game-dialogue.py
M	seven-factors/book/art-layout.json
M	seven-factors/book/book.css
M	seven-factors/book/book.js
M	seven-factors/book/index.html
A	six-senses/book/affected-art-layout-validation-20261212.json
M	six-senses/book/art-layout.json
M	six-senses/book/book.css
M	six-senses/book/book.js
M	six-senses/book/i18n.js
A	six-senses/book/images/wide/mind-eye-style-banner-v4.png
A	six-senses/book/images/wide/mind-eye-style-header-v5.png
A	six-senses/book/images/wide/mind-eye-style-v3.png
A	six-senses/book/images/wide/nose-eye-style-brain-v4.png
A	six-senses/book/images/wide/nose-eye-style-v3.png
A	six-senses/book/images/wide/tongue-eye-style-berry-v3.png
A	six-senses/book/images/wide/tongue-eye-style-v2.png
M	six-senses/book/index.html
A	six-senses/book/kitten-style-artwork-20261212.json
A	six-senses/book/mind-banner-correction.json
A	six-senses/book/mind-friend-head-correction.json
A	six-senses/book/nose-brain-correction.json
A	six-senses/book/tongue-berry-correction.json
M	twelve-links/book/book.js
M	twelve-links/book/index.html
```

</details>

<details>
<summary>PR194：50 檔，merge 3b9f41c</summary>

```text
M	anapana/book/book.js
M	anapana/book/index.html
M	docs/GAME_ANTIGRAVITY_HANDOFF.md
M	docs/HANDOFF.md
M	eightfold-path/book/index.html
M	five-aggregates/book/index.html
M	five-roots-powers/book/index.html
M	four-fruits-ten-fetters/book/art-layout.json
A	four-fruits-ten-fetters/book/field-alignment-correction-20261212.json
M	four-fruits-ten-fetters/book/i18n.js
A	four-fruits-ten-fetters/book/images/wide/S02-top-fields-v4.png
M	four-fruits-ten-fetters/book/index.html
M	four-jhanas/book/index.html
M	four-purities-six-recollections/book/index.html
M	four-truths/book/index.html
M	game_antigravity/app.js
A	game_antigravity/assets/scroll-overview-paper-transparent-v2.png
M	game_antigravity/city.html
M	game_antigravity/city.js
M	game_antigravity/cutscenes.js
M	game_antigravity/index.html
A	game_antigravity/reader-host.js
A	game_antigravity/reader-music-ending-validation-20261212.json
M	game_antigravity/reader.css
M	game_antigravity/reader.html
M	game_antigravity/reader.js
A	game_antigravity/scroll-overview-transparency-20261212.json
M	game_antigravity/scroll-overview.css
M	game_antigravity/scroll-overview.js
M	game_antigravity/shelf.html
M	game_antigravity/shelf.js
M	game_antigravity/story-overlay.js
M	game_antigravity/styles.css
M	game_antigravity/terrain-patch.js
M	game_antigravity/world.js
M	iddhipada/book/index.html
M	mindfulness/book/book.js
A	mindfulness/book/images/wide/S03-wide-remote-case-v3.png
M	mindfulness/book/index.html
A	mindfulness/book/remote-case-correction-20261212.json
M	play/audio/music.js
A	play/ending/ending-playback-validation-20261212.json
M	play/ending/ending.js
M	reader-editorial-titles.js
M	right-effort/book/index.html
M	seven-factors/book/art-layout.json
M	seven-factors/book/book.css
M	seven-factors/book/index.html
M	six-senses/book/index.html
M	twelve-links/book/index.html
```

</details>

<details>
<summary>PR195：84 檔，merge 5d6033d</summary>

```text
M	anapana/book/index.html
M	docs/GAME_ANTIGRAVITY_HANDOFF.md
M	docs/HANDOFF.md
M	eightfold-path/book/index.html
M	five-aggregates/book/index.html
M	five-roots-powers/book/index.html
M	four-fruits-ten-fetters/book/index.html
M	four-jhanas/book/index.html
M	four-purities-six-recollections/book/index.html
M	four-truths/book/index.html
M	game/index.html
M	game25D/bamboo/bamboo.js
M	game25D/continuous/continuous.js
M	game25D/continuous/index.html
M	game25D/effort/effort.js
M	game25D/fjord/fjord.js
M	game25D/northsea/northsea.js
M	game25D/peninsula/peninsula.js
M	game25D/region-scene.js
M	game25D/sandsea/sandsea.js
M	game25D/wisdom/wisdom.js
M	game25D/world/index.html
M	game25D/world/world.js
M	game2D/index.html
M	game3D/art-study/boot.js
M	game3D/art-study/index.html
M	game3D/boot.js
M	game3D/index.html
M	game3D/preview.js
M	game_antigravity/app.js
M	game_antigravity/audio-fx.js
A	game_antigravity/city-source-i18n.js
M	game_antigravity/city.html
M	game_antigravity/city.js
M	game_antigravity/cutscenes.js
M	game_antigravity/ending-presentation.css
A	game_antigravity/i18n.js
M	game_antigravity/index.html
A	game_antigravity/localization-sources-20261212.json
A	game_antigravity/localization-validation-20261212.json
A	game_antigravity/manifest.en.webmanifest
A	game_antigravity/manifest.ja.webmanifest
A	game_antigravity/manifest.zh-Hans.webmanifest
M	game_antigravity/prefs.js
M	game_antigravity/reader-host.js
M	game_antigravity/reader.html
M	game_antigravity/reader.js
M	game_antigravity/scroll-overview.js
M	game_antigravity/shelf.html
M	game_antigravity/shelf.js
A	game_antigravity/story-i18n.js
M	game_antigravity/story-overlay.js
M	game_antigravity/story-stage.css
M	game_antigravity/story-stage.js
A	game_antigravity/story-ui-data.js
M	game_antigravity/styles.css
M	game_antigravity/traveller.js
A	game_antigravity/ui-translations.js
M	game_antigravity/world.js
M	iddhipada/book/index.html
M	mindfulness/book/index.html
M	play/audio/music.js
M	play/city/city.js
M	play/city/modules/scene.js
M	play/city/thoughts.js
M	play/collection/reader-bridge.js
M	play/ending/ending.js
M	play/game-shell.js
M	play/journey/entry.js
M	play/journey/index.html
M	play/journey/journey.js
M	play/opening/opening.js
M	play/prologue/prologue.js
M	play/story/dialogue.js
M	play/story/doubt-stage.js
M	play/title-screen.js
M	play/visual-v2/shelf.js
M	play/worldmap-v4/completion-feedback.js
M	play/worldmap-v4/index.html
M	play/worldmap-v4/worldmap.js
M	right-effort/book/index.html
M	seven-factors/book/index.html
M	six-senses/book/index.html
M	twelve-links/book/index.html
```

</details>

<details>
<summary>PR196：6 檔，merge d214d9c</summary>

```text
M	docs/GAME_ANTIGRAVITY_HANDOFF.md
M	docs/HANDOFF.md
M	game_antigravity/index.html
A	game_antigravity/language-choice-validation-20261212.json
M	game_antigravity/shelf.html
M	game_antigravity/styles.css
```

</details>

<details>
<summary>PR197：422 檔，merge 00ca93c</summary>

```text
M	docs/HANDOFF.md
A	docs/reader/COVERAGE.md
A	docs/reader/README.md
A	docs/reader/REQUIREMENTS.md
A	docs/reader/SCREENSHOTS.md
A	docs/reader/VALIDATION.md
A	docs/reader/coverage.json
A	docs/reader/evidence/corpus-validation.json
A	docs/reader/evidence/cover-validation.json
A	docs/reader/evidence/entry-validation.json
A	docs/reader/evidence/independent-review.json
A	docs/reader/evidence/layout-validation.json
A	docs/reader/evidence/offline-validation.json
A	docs/reader/evidence/ui-validation.json
A	docs/reader/screenshots/en-phone-landscape.png
A	docs/reader/screenshots/ja-ipad.png
A	docs/reader/screenshots/topics-new-covers.png
A	docs/reader/screenshots/zh-Hans-desktop.png
A	docs/reader/screenshots/zh-Hant-phone.png
A	docs/reader/validation.json
M	game/index.html
M	game_antigravity/app.js
M	game_antigravity/cutscenes.js
M	game_antigravity/index.html
M	game_antigravity/shelf.html
M	game_antigravity/styles.css
A	guide-book-assets.json
M	play/journey/entry.js
M	play/journey/index.html
M	play/journey/journey.js
A	play/sutra-reader-entry.js
M	play/title-screen.css
M	play/title-screen.js
M	scripts/build-game-entry.py
A	scripts/build-guide-book-assets.cjs
A	scripts/build-sutra-reader.py
A	scripts/check-sutra-reader-corpus.py
A	scripts/check-sutra-reader-entry.cjs
A	scripts/check-sutra-reader-offline.mjs
A	scripts/check-sutra-reader-ui.cjs
A	scripts/requirements-sutra-reader.txt
A	sutra-reader/data/index.json
A	sutra-reader/data/texts/an10.176-bilingual.json
A	sutra-reader/data/texts/an10.176-ja-kansai.json
A	sutra-reader/data/texts/an10.53-bilingual.json
A	sutra-reader/data/texts/an10.53-ja-kansai.json
A	sutra-reader/data/texts/an11.1-bilingual.json
A	sutra-reader/data/texts/an11.1-ja-kansai.json
A	sutra-reader/data/texts/an3.65-bilingual.json
A	sutra-reader/data/texts/an3.65-ja-kansai.json
A	sutra-reader/data/texts/an4.14-bilingual.json
A	sutra-reader/data/texts/an4.14-ja-kansai.json
A	sutra-reader/data/texts/an4.170-bilingual.json
A	sutra-reader/data/texts/an4.170-ja-kansai.json
A	sutra-reader/data/texts/an4.49-bilingual.json
A	sutra-reader/data/texts/an4.49-ja-kansai.json
A	sutra-reader/data/texts/an4.88-bilingual.json
A	sutra-reader/data/texts/an4.88-ja-kansai.json
A	sutra-reader/data/texts/an5.15-bilingual.json
A	sutra-reader/data/texts/an5.15-ja-kansai.json
A	sutra-reader/data/texts/an5.98-bilingual.json
A	sutra-reader/data/texts/an5.98-ja-kansai.json
A	sutra-reader/data/texts/an6.55-bilingual.json
A	sutra-reader/data/texts/an6.55-ja-kansai.json
A	sutra-reader/data/texts/anban-original.json
A	sutra-reader/data/texts/bhavanakrama-original.json
A	sutra-reader/data/texts/da5-original.json
A	sutra-reader/data/texts/da9-original.json
A	sutra-reader/data/texts/dn2-bilingual.json
A	sutra-reader/data/texts/dn2-ja-kansai.json
A	sutra-reader/data/texts/dn27-bilingual.json
A	sutra-reader/data/texts/dn27-ja-kansai.json
A	sutra-reader/data/texts/dn33-bilingual.json
A	sutra-reader/data/texts/dn33-ja-kansai.json
A	sutra-reader/data/texts/ea12.1-original.json
A	sutra-reader/data/texts/ea25.1-original.json
A	sutra-reader/data/texts/ea28.7-original.json
A	sutra-reader/data/texts/ma102-original.json
A	sutra-reader/data/texts/ma16-original.json
A	sutra-reader/data/texts/ma189-original.json
A	sutra-reader/data/texts/ma200-original.json
A	sutra-reader/data/texts/ma30-original.json
A	sutra-reader/data/texts/ma42-original.json
A	sutra-reader/data/texts/ma95-original.json
A	sutra-reader/data/texts/ma98-original.json
A	sutra-reader/data/texts/mn10-bilingual.json
A	sutra-reader/data/texts/mn10-ja-kansai.json
A	sutra-reader/data/texts/mn117-bilingual.json
A	sutra-reader/data/texts/mn117-ja-kansai.json
A	sutra-reader/data/texts/mn118-bilingual.json
A	sutra-reader/data/texts/mn118-ja-kansai.json
A	sutra-reader/data/texts/mn148-bilingual.json
A	sutra-reader/data/texts/mn148-ja-kansai.json
A	sutra-reader/data/texts/mn19-bilingual.json
A	sutra-reader/data/texts/mn19-ja-kansai.json
A	sutra-reader/data/texts/mn22-bilingual.json
A	sutra-reader/data/texts/mn22-ja-kansai.json
A	sutra-reader/data/texts/mn28-bilingual.json
A	sutra-reader/data/texts/mn28-ja-kansai.json
A	sutra-reader/data/texts/sa1039-original.json
A	sutra-reader/data/texts/sa198-original.json
A	sutra-reader/data/texts/sa241-original.json
A	sutra-reader/data/texts/sa245-original.json
A	sutra-reader/data/texts/sa250-original.json
A	sutra-reader/data/texts/sa254-original.json
A	sutra-reader/data/texts/sa262-original.json
A	sutra-reader/data/texts/sa266-original.json
A	sutra-reader/data/texts/sa273-original.json
A	sutra-reader/data/texts/sa285-original.json
A	sutra-reader/data/texts/sa287-original.json
A	sutra-reader/data/texts/sa289-original.json
A	sutra-reader/data/texts/sa291-original.json
A	sutra-reader/data/texts/sa292-original.json
A	sutra-reader/data/texts/sa297-original.json
A	sutra-reader/data/texts/sa298-original.json
A	sutra-reader/data/texts/sa304-original.json
A	sutra-reader/data/texts/sa322-original.json
A	sutra-reader/data/texts/sa360-original.json
A	sutra-reader/data/texts/sa379-original.json
A	sutra-reader/data/texts/sa41-original.json
A	sutra-reader/data/texts/sa45-original.json
A	sutra-reader/data/texts/sa455-original.json
A	sutra-reader/data/texts/sa46-original.json
A	sutra-reader/data/texts/sa464-original.json
A	sutra-reader/data/texts/sa468-original.json
A	sutra-reader/data/texts/sa483-original.json
A	sutra-reader/data/texts/sa490-original.json
A	sutra-reader/data/texts/sa55-original.json
A	sutra-reader/data/texts/sa554-original.json
A	sutra-reader/data/texts/sa560-original.json
A	sutra-reader/data/texts/sa561-original.json
A	sutra-reader/data/texts/sa58-original.json
A	sutra-reader/data/texts/sa61-original.json
A	sutra-reader/data/texts/sa621-original.json
A	sutra-reader/data/texts/sa646-original.json
A	sutra-reader/data/texts/sa647-original.json
A	sutra-reader/data/texts/sa654-original.json
A	sutra-reader/data/texts/sa675-original.json
A	sutra-reader/data/texts/sa71-original.json
A	sutra-reader/data/texts/sa713-original.json
A	sutra-reader/data/texts/sa714-original.json
A	sutra-reader/data/texts/sa715-original.json
A	sutra-reader/data/texts/sa748-original.json
A	sutra-reader/data/texts/sa749-original.json
A	sutra-reader/data/texts/sa771-original.json
A	sutra-reader/data/texts/sa777-original.json
A	sutra-reader/data/texts/sa784-original.json
A	sutra-reader/data/texts/sa785-original.json
A	sutra-reader/data/texts/sa801-original.json
A	sutra-reader/data/texts/sa802-original.json
A	sutra-reader/data/texts/sa803-original.json
A	sutra-reader/data/texts/sa810-original.json
A	sutra-reader/data/texts/sa843-original.json
A	sutra-reader/data/texts/sa877-original.json
A	sutra-reader/data/texts/sa879-original.json
A	sutra-reader/data/texts/sa892-original.json
A	sutra-reader/data/texts/sn12.2-bilingual.json
A	sutra-reader/data/texts/sn12.2-ja-kansai.json
A	sutra-reader/data/texts/sn12.35-bilingual.json
A	sutra-reader/data/texts/sn12.35-ja-kansai.json
A	sutra-reader/data/texts/sn12.39-bilingual.json
A	sutra-reader/data/texts/sn12.39-ja-kansai.json
A	sutra-reader/data/texts/sn12.51-bilingual.json
A	sutra-reader/data/texts/sn12.51-ja-kansai.json
A	sutra-reader/data/texts/sn12.61-bilingual.json
A	sutra-reader/data/texts/sn12.61-ja-kansai.json
A	sutra-reader/data/texts/sn12.65-bilingual.json
A	sutra-reader/data/texts/sn12.65-ja-kansai.json
A	sutra-reader/data/texts/sn12.66-bilingual.json
A	sutra-reader/data/texts/sn12.66-ja-kansai.json
A	sutra-reader/data/texts/sn14.9-bilingual.json
A	sutra-reader/data/texts/sn14.9-ja-kansai.json
A	sutra-reader/data/texts/sn22.105-bilingual.json
A	sutra-reader/data/texts/sn22.105-ja-kansai.json
A	sutra-reader/data/texts/sn22.47-bilingual.json
A	sutra-reader/data/texts/sn22.47-ja-kansai.json
A	sutra-reader/data/texts/sn22.48-bilingual.json
A	sutra-reader/data/texts/sn22.48-ja-kansai.json
A	sutra-reader/data/texts/sn22.56-bilingual.json
A	sutra-reader/data/texts/sn22.56-ja-kansai.json
A	sutra-reader/data/texts/sn22.79-bilingual.json
A	sutra-reader/data/texts/sn22.79-ja-kansai.json
A	sutra-reader/data/texts/sn22.82-bilingual.json
A	sutra-reader/data/texts/sn22.82-ja-kansai.json
A	sutra-reader/data/texts/sn22.90-bilingual.json
A	sutra-reader/data/texts/sn22.90-ja-kansai.json
A	sutra-reader/data/texts/sn22.91-bilingual.json
A	sutra-reader/data/texts/sn22.91-ja-kansai.json
A	sutra-reader/data/texts/sn22.99-bilingual.json
A	sutra-reader/data/texts/sn22.99-ja-kansai.json
A	sutra-reader/data/texts/sn35.230-bilingual.json
A	sutra-reader/data/texts/sn35.230-ja-kansai.json
A	sutra-reader/data/texts/sn35.232-bilingual.json
A	sutra-reader/data/texts/sn35.232-ja-kansai.json
A	sutra-reader/data/texts/sn35.235-bilingual.json
A	sutra-reader/data/texts/sn35.235-ja-kansai.json
A	sutra-reader/data/texts/sn36.3-bilingual.json
A	sutra-reader/data/texts/sn36.3-ja-kansai.json
A	sutra-reader/data/texts/sn36.31-bilingual.json
A	sutra-reader/data/texts/sn36.31-ja-kansai.json
A	sutra-reader/data/texts/sn38.16-bilingual.json
A	sutra-reader/data/texts/sn38.16-ja-kansai.json
A	sutra-reader/data/texts/sn45.1-bilingual.json
A	sutra-reader/data/texts/sn45.1-ja-kansai.json
A	sutra-reader/data/texts/sn45.21-bilingual.json
A	sutra-reader/data/texts/sn45.21-ja-kansai.json
A	sutra-reader/data/texts/sn45.34-bilingual.json
A	sutra-reader/data/texts/sn45.34-ja-kansai.json
A	sutra-reader/data/texts/sn46.51-bilingual.json
A	sutra-reader/data/texts/sn46.51-ja-kansai.json
A	sutra-reader/data/texts/sn46.52-bilingual.json
A	sutra-reader/data/texts/sn46.52-ja-kansai.json
A	sutra-reader/data/texts/sn46.53-bilingual.json
A	sutra-reader/data/texts/sn46.53-ja-kansai.json
A	sutra-reader/data/texts/sn46.55-bilingual.json
A	sutra-reader/data/texts/sn46.55-ja-kansai.json
A	sutra-reader/data/texts/sn47.4-bilingual.json
A	sutra-reader/data/texts/sn47.4-ja-kansai.json
A	sutra-reader/data/texts/sn48.10-bilingual.json
A	sutra-reader/data/texts/sn48.10-ja-kansai.json
A	sutra-reader/data/texts/sn48.43-bilingual.json
A	sutra-reader/data/texts/sn48.43-ja-kansai.json
A	sutra-reader/data/texts/sn48.52-bilingual.json
A	sutra-reader/data/texts/sn48.52-ja-kansai.json
A	sutra-reader/data/texts/sn48.8-bilingual.json
A	sutra-reader/data/texts/sn48.8-ja-kansai.json
A	sutra-reader/data/texts/sn49.1-12-bilingual.json
A	sutra-reader/data/texts/sn49.1-12-ja-kansai.json
A	sutra-reader/data/texts/sn49.23-34-bilingual.json
A	sutra-reader/data/texts/sn49.23-34-ja-kansai.json
A	sutra-reader/data/texts/sn51.11-bilingual.json
A	sutra-reader/data/texts/sn51.11-ja-kansai.json
A	sutra-reader/data/texts/sn51.13-bilingual.json
A	sutra-reader/data/texts/sn51.13-ja-kansai.json
A	sutra-reader/data/texts/sn51.15-bilingual.json
A	sutra-reader/data/texts/sn51.15-ja-kansai.json
A	sutra-reader/data/texts/sn51.20-bilingual.json
A	sutra-reader/data/texts/sn51.20-ja-kansai.json
A	sutra-reader/data/texts/sn51.22-bilingual.json
A	sutra-reader/data/texts/sn51.22-ja-kansai.json
A	sutra-reader/data/texts/sn54.13-bilingual.json
A	sutra-reader/data/texts/sn54.13-ja-kansai.json
A	sutra-reader/data/texts/sn55.1-bilingual.json
A	sutra-reader/data/texts/sn55.1-ja-kansai.json
A	sutra-reader/data/texts/sn55.5-bilingual.json
A	sutra-reader/data/texts/sn55.5-ja-kansai.json
A	sutra-reader/data/texts/sn56.11-bilingual.json
A	sutra-reader/data/texts/sn56.11-ja-kansai.json
A	sutra-reader/data/texts/sn56.21-bilingual.json
A	sutra-reader/data/texts/sn56.21-ja-kansai.json
A	sutra-reader/data/texts/t1558+t1542-original.json
A	sutra-reader/data/texts/t251-original.json
A	sutra-reader/data/texts/ud1.10-bilingual.json
A	sutra-reader/data/texts/ud1.10-ja-kansai.json
A	sutra-reader/i18n.js
A	sutra-reader/index.html
A	sutra-reader/japanese/README.md
A	sutra-reader/japanese/audit-originals.py
A	sutra-reader/japanese/build.py
A	sutra-reader/japanese/manifest.json
A	sutra-reader/japanese/original-witness-pending.json
A	sutra-reader/japanese/research.json
A	sutra-reader/japanese/research/ja-agama-research.json
A	sutra-reader/japanese/research/sn-directory.json
A	sutra-reader/japanese/research/sn46.51-kansai-api.json
A	sutra-reader/japanese/research/sn46.51-suttaplex.json
A	sutra-reader/japanese/research/sn46.52-kansai-api.json
A	sutra-reader/japanese/research/sn46.52-suttaplex.json
A	sutra-reader/japanese/research/sn46.53-kansai-api.json
A	sutra-reader/japanese/research/sn46.53-suttaplex.json
A	sutra-reader/japanese/research/sn46.55-kansai-api.json
A	sutra-reader/japanese/research/sn46.55-suttaplex.json
A	sutra-reader/japanese/retrieval.json
A	sutra-reader/japanese/ruby-terms.json
A	sutra-reader/japanese/sources/an10.176.html
A	sutra-reader/japanese/sources/an10.53.html
A	sutra-reader/japanese/sources/an11.1.html
A	sutra-reader/japanese/sources/an3.65.html
A	sutra-reader/japanese/sources/an4.14.html
A	sutra-reader/japanese/sources/an4.170.html
A	sutra-reader/japanese/sources/an4.49.html
A	sutra-reader/japanese/sources/an4.88.html
A	sutra-reader/japanese/sources/an5.15.html
A	sutra-reader/japanese/sources/an5.98.html
A	sutra-reader/japanese/sources/an6.55.html
A	sutra-reader/japanese/sources/dn2.html
A	sutra-reader/japanese/sources/dn27.html
A	sutra-reader/japanese/sources/dn33.html
A	sutra-reader/japanese/sources/mn10.html
A	sutra-reader/japanese/sources/mn117.html
A	sutra-reader/japanese/sources/mn118.html
A	sutra-reader/japanese/sources/mn148.html
A	sutra-reader/japanese/sources/mn19.html
A	sutra-reader/japanese/sources/mn22.html
A	sutra-reader/japanese/sources/mn28.html
A	sutra-reader/japanese/sources/sn12.2.html
A	sutra-reader/japanese/sources/sn12.35.html
A	sutra-reader/japanese/sources/sn12.39.html
A	sutra-reader/japanese/sources/sn12.51.html
A	sutra-reader/japanese/sources/sn12.61.html
A	sutra-reader/japanese/sources/sn12.65.html
A	sutra-reader/japanese/sources/sn12.66.html
A	sutra-reader/japanese/sources/sn14.9.html
A	sutra-reader/japanese/sources/sn22.105.html
A	sutra-reader/japanese/sources/sn22.47.html
A	sutra-reader/japanese/sources/sn22.48.html
A	sutra-reader/japanese/sources/sn22.56.html
A	sutra-reader/japanese/sources/sn22.79.html
A	sutra-reader/japanese/sources/sn22.82.html
A	sutra-reader/japanese/sources/sn22.90.html
A	sutra-reader/japanese/sources/sn22.91.html
A	sutra-reader/japanese/sources/sn22.99.html
A	sutra-reader/japanese/sources/sn35.230.html
A	sutra-reader/japanese/sources/sn35.232.html
A	sutra-reader/japanese/sources/sn35.235.html
A	sutra-reader/japanese/sources/sn36.3.html
A	sutra-reader/japanese/sources/sn36.31.html
A	sutra-reader/japanese/sources/sn38.16.html
A	sutra-reader/japanese/sources/sn45.1.html
A	sutra-reader/japanese/sources/sn45.21.html
A	sutra-reader/japanese/sources/sn45.34.html
A	sutra-reader/japanese/sources/sn46.51.html
A	sutra-reader/japanese/sources/sn46.52.html
A	sutra-reader/japanese/sources/sn46.53.html
A	sutra-reader/japanese/sources/sn46.55.html
A	sutra-reader/japanese/sources/sn47.4.html
A	sutra-reader/japanese/sources/sn48.10.html
A	sutra-reader/japanese/sources/sn48.43.html
A	sutra-reader/japanese/sources/sn48.52.html
A	sutra-reader/japanese/sources/sn48.8.html
A	sutra-reader/japanese/sources/sn49.1-12.html
A	sutra-reader/japanese/sources/sn49.23-34.html
A	sutra-reader/japanese/sources/sn51.11.html
A	sutra-reader/japanese/sources/sn51.13.html
A	sutra-reader/japanese/sources/sn51.15.html
A	sutra-reader/japanese/sources/sn51.20.html
A	sutra-reader/japanese/sources/sn51.22.html
A	sutra-reader/japanese/sources/sn54.13.html
A	sutra-reader/japanese/sources/sn55.1.html
A	sutra-reader/japanese/sources/sn55.5.html
A	sutra-reader/japanese/sources/sn56.11.html
A	sutra-reader/japanese/sources/sn56.21.html
A	sutra-reader/japanese/sources/ud1.10.html
A	sutra-reader/japanese/texts/an10.176-ja-kansai.json
A	sutra-reader/japanese/texts/an10.53-ja-kansai.json
A	sutra-reader/japanese/texts/an11.1-ja-kansai.json
A	sutra-reader/japanese/texts/an3.65-ja-kansai.json
A	sutra-reader/japanese/texts/an4.14-ja-kansai.json
A	sutra-reader/japanese/texts/an4.170-ja-kansai.json
A	sutra-reader/japanese/texts/an4.49-ja-kansai.json
A	sutra-reader/japanese/texts/an4.88-ja-kansai.json
A	sutra-reader/japanese/texts/an5.15-ja-kansai.json
A	sutra-reader/japanese/texts/an5.98-ja-kansai.json
A	sutra-reader/japanese/texts/an6.55-ja-kansai.json
A	sutra-reader/japanese/texts/dn2-ja-kansai.json
A	sutra-reader/japanese/texts/dn27-ja-kansai.json
A	sutra-reader/japanese/texts/dn33-ja-kansai.json
A	sutra-reader/japanese/texts/mn10-ja-kansai.json
A	sutra-reader/japanese/texts/mn117-ja-kansai.json
A	sutra-reader/japanese/texts/mn118-ja-kansai.json
A	sutra-reader/japanese/texts/mn148-ja-kansai.json
A	sutra-reader/japanese/texts/mn19-ja-kansai.json
A	sutra-reader/japanese/texts/mn22-ja-kansai.json
A	sutra-reader/japanese/texts/mn28-ja-kansai.json
A	sutra-reader/japanese/texts/sn12.2-ja-kansai.json
A	sutra-reader/japanese/texts/sn12.35-ja-kansai.json
A	sutra-reader/japanese/texts/sn12.39-ja-kansai.json
A	sutra-reader/japanese/texts/sn12.51-ja-kansai.json
A	sutra-reader/japanese/texts/sn12.61-ja-kansai.json
A	sutra-reader/japanese/texts/sn12.65-ja-kansai.json
A	sutra-reader/japanese/texts/sn12.66-ja-kansai.json
A	sutra-reader/japanese/texts/sn14.9-ja-kansai.json
A	sutra-reader/japanese/texts/sn22.105-ja-kansai.json
A	sutra-reader/japanese/texts/sn22.47-ja-kansai.json
A	sutra-reader/japanese/texts/sn22.48-ja-kansai.json
A	sutra-reader/japanese/texts/sn22.56-ja-kansai.json
A	sutra-reader/japanese/texts/sn22.79-ja-kansai.json
A	sutra-reader/japanese/texts/sn22.82-ja-kansai.json
A	sutra-reader/japanese/texts/sn22.90-ja-kansai.json
A	sutra-reader/japanese/texts/sn22.91-ja-kansai.json
A	sutra-reader/japanese/texts/sn22.99-ja-kansai.json
A	sutra-reader/japanese/texts/sn35.230-ja-kansai.json
A	sutra-reader/japanese/texts/sn35.232-ja-kansai.json
A	sutra-reader/japanese/texts/sn35.235-ja-kansai.json
A	sutra-reader/japanese/texts/sn36.3-ja-kansai.json
A	sutra-reader/japanese/texts/sn36.31-ja-kansai.json
A	sutra-reader/japanese/texts/sn38.16-ja-kansai.json
A	sutra-reader/japanese/texts/sn45.1-ja-kansai.json
A	sutra-reader/japanese/texts/sn45.21-ja-kansai.json
A	sutra-reader/japanese/texts/sn45.34-ja-kansai.json
A	sutra-reader/japanese/texts/sn46.51-ja-kansai.json
A	sutra-reader/japanese/texts/sn46.52-ja-kansai.json
A	sutra-reader/japanese/texts/sn46.53-ja-kansai.json
A	sutra-reader/japanese/texts/sn46.55-ja-kansai.json
A	sutra-reader/japanese/texts/sn47.4-ja-kansai.json
A	sutra-reader/japanese/texts/sn48.10-ja-kansai.json
A	sutra-reader/japanese/texts/sn48.43-ja-kansai.json
A	sutra-reader/japanese/texts/sn48.52-ja-kansai.json
A	sutra-reader/japanese/texts/sn48.8-ja-kansai.json
A	sutra-reader/japanese/texts/sn49.1-12-ja-kansai.json
A	sutra-reader/japanese/texts/sn49.23-34-ja-kansai.json
A	sutra-reader/japanese/texts/sn51.11-ja-kansai.json
A	sutra-reader/japanese/texts/sn51.13-ja-kansai.json
A	sutra-reader/japanese/texts/sn51.15-ja-kansai.json
A	sutra-reader/japanese/texts/sn51.20-ja-kansai.json
A	sutra-reader/japanese/texts/sn51.22-ja-kansai.json
A	sutra-reader/japanese/texts/sn54.13-ja-kansai.json
A	sutra-reader/japanese/texts/sn55.1-ja-kansai.json
A	sutra-reader/japanese/texts/sn55.5-ja-kansai.json
A	sutra-reader/japanese/texts/sn56.11-ja-kansai.json
A	sutra-reader/japanese/texts/sn56.21-ja-kansai.json
A	sutra-reader/japanese/texts/ud1.10-ja-kansai.json
A	sutra-reader/japanese/verification.json
A	sutra-reader/manifest.en.webmanifest
A	sutra-reader/manifest.ja.webmanifest
A	sutra-reader/manifest.webmanifest
A	sutra-reader/manifest.zh-Hans.webmanifest
A	sutra-reader/offline.js
A	sutra-reader/reader.css
A	sutra-reader/reader.js
A	sutra-reader/state.js
A	sutra-reader/sw.js
```

</details>

## 接手入口

下一位AI先讀 [NEXT_AI_PROMPT_2026-12-12.md](NEXT_AI_PROMPT_2026-12-12.md)、[AGENTS.md](../AGENTS.md)、[PROJECT.md](PROJECT.md)、[HANDOFF.md](HANDOFF.md)、[GAME_ANTIGRAVITY_HANDOFF.md](GAME_ANTIGRAVITY_HANDOFF.md)、本日交接與讀經來源涵蓋。先verify main／工作區／實際路由與作者最新指示，再動手。舊段落是歷史，不是完成證據。私人artifact若不在新環境，只能引用其公開驗證索引與來源綁定，不宣稱已讀缺失私有檔。

## PR198 的精確改檔清單

```text
M	anapana/book/index.html
M	anapana/index.html
M	docs/HANDOFF.md
A	docs/guide-assets/README.md
A	docs/guide-assets/evidence/book-browser.json
A	docs/guide-assets/evidence/book-source-protection.json
A	docs/guide-assets/evidence/corpus-preservation.json
A	docs/guide-assets/evidence/css44-delta.json
A	docs/guide-assets/evidence/focused-ui.json
A	docs/guide-assets/evidence/guide-browser.json
A	docs/guide-assets/legacy-covers/six-senses-original.provenance.json
A	docs/guide-assets/legacy-covers/six-senses-original.webp
A	docs/guide-assets/screenshots/five-aggregates-en-preview.png
A	docs/guide-assets/screenshots/five-roots-powers-zh-Hans-preview.png
A	docs/guide-assets/screenshots/four-jhanas-ja-preview.png
A	docs/guide-assets/screenshots/twelve-links-zh-Hant-preview.png
A	docs/guide-assets/validation.json
M	docs/reader/COVERAGE.md
M	docs/reader/SCREENSHOTS.md
M	docs/reader/coverage.json
A	docs/reader/releases/197/live-bytes.json
A	docs/reader/releases/197/public-smoke.json
A	docs/reader/releases/197/release-proof.json
A	docs/reader/screenshots/public-en.png
A	docs/reader/screenshots/public-ja.png
A	docs/reader/screenshots/public-zh-Hans.png
A	docs/reader/screenshots/public-zh-Hant.png
M	eightfold-path/book/index.html
M	eightfold-path/index.html
M	five-aggregates/book/index.html
M	five-aggregates/index.html
M	five-roots-powers/book/index.html
M	five-roots-powers/index.html
M	four-fruits-ten-fetters/book/index.html
M	four-fruits-ten-fetters/index.html
M	four-jhanas/book/index.html
M	four-jhanas/index.html
M	four-purities-six-recollections/book/index.html
M	four-purities-six-recollections/index.html
M	four-truths/book/index.html
M	four-truths/index.html
M	guide-book-assets.json
A	guide-reader.css
A	guide-reader.js
M	iddhipada/book/index.html
M	iddhipada/index.html
M	mindfulness/book/index.html
M	mindfulness/index.html
M	reader-layout.js
M	right-effort/book/index.html
M	right-effort/index.html
M	scripts/build-four-truths-bilingual.py
A	scripts/build-guide-reader.py
M	scripts/guide_bilingual.py
A	scripts/guide_reader.py
M	seven-factors/book/index.html
M	seven-factors/index.html
M	six-senses/book/index.html
M	six-senses/index.html
M	sutra-reader/data/index.json
M	sutra-reader/data/texts/an10.176-bilingual.json
M	sutra-reader/data/texts/an10.176-ja-kansai.json
M	sutra-reader/data/texts/an10.53-bilingual.json
M	sutra-reader/data/texts/an10.53-ja-kansai.json
M	sutra-reader/data/texts/an11.1-bilingual.json
M	sutra-reader/data/texts/an11.1-ja-kansai.json
M	sutra-reader/data/texts/an3.65-bilingual.json
M	sutra-reader/data/texts/an3.65-ja-kansai.json
M	sutra-reader/data/texts/an4.14-bilingual.json
M	sutra-reader/data/texts/an4.14-ja-kansai.json
M	sutra-reader/data/texts/an4.170-bilingual.json
M	sutra-reader/data/texts/an4.170-ja-kansai.json
M	sutra-reader/data/texts/an4.49-bilingual.json
M	sutra-reader/data/texts/an4.49-ja-kansai.json
M	sutra-reader/data/texts/an4.88-bilingual.json
M	sutra-reader/data/texts/an4.88-ja-kansai.json
M	sutra-reader/data/texts/an5.15-bilingual.json
M	sutra-reader/data/texts/an5.15-ja-kansai.json
M	sutra-reader/data/texts/an5.98-bilingual.json
M	sutra-reader/data/texts/an5.98-ja-kansai.json
M	sutra-reader/data/texts/an6.55-bilingual.json
M	sutra-reader/data/texts/an6.55-ja-kansai.json
M	sutra-reader/data/texts/anban-original.json
M	sutra-reader/data/texts/bhavanakrama-original.json
M	sutra-reader/data/texts/da5-original.json
M	sutra-reader/data/texts/da9-original.json
M	sutra-reader/data/texts/dn2-bilingual.json
M	sutra-reader/data/texts/dn2-ja-kansai.json
M	sutra-reader/data/texts/dn27-bilingual.json
M	sutra-reader/data/texts/dn27-ja-kansai.json
M	sutra-reader/data/texts/dn33-bilingual.json
M	sutra-reader/data/texts/dn33-ja-kansai.json
M	sutra-reader/data/texts/ea12.1-original.json
M	sutra-reader/data/texts/ea25.1-original.json
M	sutra-reader/data/texts/ea28.7-original.json
M	sutra-reader/data/texts/ma102-original.json
M	sutra-reader/data/texts/ma16-original.json
M	sutra-reader/data/texts/ma189-original.json
M	sutra-reader/data/texts/ma200-original.json
M	sutra-reader/data/texts/ma30-original.json
M	sutra-reader/data/texts/ma42-original.json
M	sutra-reader/data/texts/ma95-original.json
M	sutra-reader/data/texts/ma98-original.json
M	sutra-reader/data/texts/mn10-bilingual.json
M	sutra-reader/data/texts/mn10-ja-kansai.json
M	sutra-reader/data/texts/mn117-bilingual.json
M	sutra-reader/data/texts/mn117-ja-kansai.json
M	sutra-reader/data/texts/mn118-bilingual.json
M	sutra-reader/data/texts/mn118-ja-kansai.json
M	sutra-reader/data/texts/mn148-bilingual.json
M	sutra-reader/data/texts/mn148-ja-kansai.json
M	sutra-reader/data/texts/mn19-bilingual.json
M	sutra-reader/data/texts/mn19-ja-kansai.json
M	sutra-reader/data/texts/mn22-bilingual.json
M	sutra-reader/data/texts/mn22-ja-kansai.json
M	sutra-reader/data/texts/mn28-bilingual.json
M	sutra-reader/data/texts/mn28-ja-kansai.json
M	sutra-reader/data/texts/sa1039-original.json
M	sutra-reader/data/texts/sa198-original.json
M	sutra-reader/data/texts/sa241-original.json
M	sutra-reader/data/texts/sa245-original.json
M	sutra-reader/data/texts/sa250-original.json
M	sutra-reader/data/texts/sa254-original.json
M	sutra-reader/data/texts/sa262-original.json
M	sutra-reader/data/texts/sa266-original.json
M	sutra-reader/data/texts/sa273-original.json
M	sutra-reader/data/texts/sa285-original.json
M	sutra-reader/data/texts/sa287-original.json
M	sutra-reader/data/texts/sa289-original.json
M	sutra-reader/data/texts/sa291-original.json
M	sutra-reader/data/texts/sa292-original.json
M	sutra-reader/data/texts/sa297-original.json
M	sutra-reader/data/texts/sa298-original.json
M	sutra-reader/data/texts/sa304-original.json
M	sutra-reader/data/texts/sa322-original.json
M	sutra-reader/data/texts/sa360-original.json
M	sutra-reader/data/texts/sa379-original.json
M	sutra-reader/data/texts/sa41-original.json
M	sutra-reader/data/texts/sa45-original.json
M	sutra-reader/data/texts/sa455-original.json
M	sutra-reader/data/texts/sa46-original.json
M	sutra-reader/data/texts/sa464-original.json
M	sutra-reader/data/texts/sa468-original.json
M	sutra-reader/data/texts/sa483-original.json
M	sutra-reader/data/texts/sa490-original.json
M	sutra-reader/data/texts/sa55-original.json
M	sutra-reader/data/texts/sa554-original.json
M	sutra-reader/data/texts/sa560-original.json
M	sutra-reader/data/texts/sa561-original.json
M	sutra-reader/data/texts/sa58-original.json
M	sutra-reader/data/texts/sa61-original.json
M	sutra-reader/data/texts/sa621-original.json
M	sutra-reader/data/texts/sa646-original.json
M	sutra-reader/data/texts/sa647-original.json
M	sutra-reader/data/texts/sa654-original.json
M	sutra-reader/data/texts/sa675-original.json
M	sutra-reader/data/texts/sa71-original.json
M	sutra-reader/data/texts/sa713-original.json
M	sutra-reader/data/texts/sa714-original.json
M	sutra-reader/data/texts/sa715-original.json
M	sutra-reader/data/texts/sa748-original.json
M	sutra-reader/data/texts/sa749-original.json
M	sutra-reader/data/texts/sa771-original.json
M	sutra-reader/data/texts/sa777-original.json
M	sutra-reader/data/texts/sa784-original.json
M	sutra-reader/data/texts/sa785-original.json
M	sutra-reader/data/texts/sa801-original.json
M	sutra-reader/data/texts/sa802-original.json
M	sutra-reader/data/texts/sa803-original.json
M	sutra-reader/data/texts/sa810-original.json
M	sutra-reader/data/texts/sa843-original.json
M	sutra-reader/data/texts/sa877-original.json
M	sutra-reader/data/texts/sa879-original.json
M	sutra-reader/data/texts/sa892-original.json
M	sutra-reader/data/texts/sn12.2-bilingual.json
M	sutra-reader/data/texts/sn12.2-ja-kansai.json
M	sutra-reader/data/texts/sn12.35-bilingual.json
M	sutra-reader/data/texts/sn12.35-ja-kansai.json
M	sutra-reader/data/texts/sn12.39-bilingual.json
M	sutra-reader/data/texts/sn12.39-ja-kansai.json
M	sutra-reader/data/texts/sn12.51-bilingual.json
M	sutra-reader/data/texts/sn12.51-ja-kansai.json
M	sutra-reader/data/texts/sn12.61-bilingual.json
M	sutra-reader/data/texts/sn12.61-ja-kansai.json
M	sutra-reader/data/texts/sn12.65-bilingual.json
M	sutra-reader/data/texts/sn12.65-ja-kansai.json
M	sutra-reader/data/texts/sn12.66-bilingual.json
M	sutra-reader/data/texts/sn12.66-ja-kansai.json
M	sutra-reader/data/texts/sn14.9-bilingual.json
M	sutra-reader/data/texts/sn14.9-ja-kansai.json
M	sutra-reader/data/texts/sn22.105-bilingual.json
M	sutra-reader/data/texts/sn22.105-ja-kansai.json
M	sutra-reader/data/texts/sn22.47-bilingual.json
M	sutra-reader/data/texts/sn22.47-ja-kansai.json
M	sutra-reader/data/texts/sn22.48-bilingual.json
M	sutra-reader/data/texts/sn22.48-ja-kansai.json
M	sutra-reader/data/texts/sn22.56-bilingual.json
M	sutra-reader/data/texts/sn22.56-ja-kansai.json
M	sutra-reader/data/texts/sn22.79-bilingual.json
M	sutra-reader/data/texts/sn22.79-ja-kansai.json
M	sutra-reader/data/texts/sn22.82-bilingual.json
M	sutra-reader/data/texts/sn22.82-ja-kansai.json
M	sutra-reader/data/texts/sn22.90-bilingual.json
M	sutra-reader/data/texts/sn22.90-ja-kansai.json
M	sutra-reader/data/texts/sn22.91-bilingual.json
M	sutra-reader/data/texts/sn22.91-ja-kansai.json
M	sutra-reader/data/texts/sn22.99-bilingual.json
M	sutra-reader/data/texts/sn22.99-ja-kansai.json
M	sutra-reader/data/texts/sn35.230-bilingual.json
M	sutra-reader/data/texts/sn35.230-ja-kansai.json
M	sutra-reader/data/texts/sn35.232-bilingual.json
M	sutra-reader/data/texts/sn35.232-ja-kansai.json
M	sutra-reader/data/texts/sn35.235-bilingual.json
M	sutra-reader/data/texts/sn35.235-ja-kansai.json
M	sutra-reader/data/texts/sn36.3-bilingual.json
M	sutra-reader/data/texts/sn36.3-ja-kansai.json
M	sutra-reader/data/texts/sn36.31-bilingual.json
M	sutra-reader/data/texts/sn36.31-ja-kansai.json
M	sutra-reader/data/texts/sn38.16-bilingual.json
M	sutra-reader/data/texts/sn38.16-ja-kansai.json
M	sutra-reader/data/texts/sn45.1-bilingual.json
M	sutra-reader/data/texts/sn45.1-ja-kansai.json
M	sutra-reader/data/texts/sn45.21-bilingual.json
M	sutra-reader/data/texts/sn45.21-ja-kansai.json
M	sutra-reader/data/texts/sn45.34-bilingual.json
M	sutra-reader/data/texts/sn45.34-ja-kansai.json
M	sutra-reader/data/texts/sn46.51-bilingual.json
M	sutra-reader/data/texts/sn46.51-ja-kansai.json
M	sutra-reader/data/texts/sn46.52-bilingual.json
M	sutra-reader/data/texts/sn46.52-ja-kansai.json
M	sutra-reader/data/texts/sn46.53-bilingual.json
M	sutra-reader/data/texts/sn46.53-ja-kansai.json
M	sutra-reader/data/texts/sn46.55-bilingual.json
M	sutra-reader/data/texts/sn46.55-ja-kansai.json
M	sutra-reader/data/texts/sn47.4-bilingual.json
M	sutra-reader/data/texts/sn47.4-ja-kansai.json
M	sutra-reader/data/texts/sn48.10-bilingual.json
M	sutra-reader/data/texts/sn48.10-ja-kansai.json
M	sutra-reader/data/texts/sn48.43-bilingual.json
M	sutra-reader/data/texts/sn48.43-ja-kansai.json
M	sutra-reader/data/texts/sn48.52-bilingual.json
M	sutra-reader/data/texts/sn48.52-ja-kansai.json
M	sutra-reader/data/texts/sn48.8-bilingual.json
M	sutra-reader/data/texts/sn48.8-ja-kansai.json
M	sutra-reader/data/texts/sn49.1-12-bilingual.json
M	sutra-reader/data/texts/sn49.1-12-ja-kansai.json
M	sutra-reader/data/texts/sn49.23-34-bilingual.json
M	sutra-reader/data/texts/sn49.23-34-ja-kansai.json
M	sutra-reader/data/texts/sn51.11-bilingual.json
M	sutra-reader/data/texts/sn51.11-ja-kansai.json
M	sutra-reader/data/texts/sn51.13-bilingual.json
M	sutra-reader/data/texts/sn51.13-ja-kansai.json
M	sutra-reader/data/texts/sn51.15-bilingual.json
M	sutra-reader/data/texts/sn51.15-ja-kansai.json
M	sutra-reader/data/texts/sn51.20-bilingual.json
M	sutra-reader/data/texts/sn51.20-ja-kansai.json
M	sutra-reader/data/texts/sn51.22-bilingual.json
M	sutra-reader/data/texts/sn51.22-ja-kansai.json
M	sutra-reader/data/texts/sn54.13-bilingual.json
M	sutra-reader/data/texts/sn54.13-ja-kansai.json
M	sutra-reader/data/texts/sn55.1-bilingual.json
M	sutra-reader/data/texts/sn55.1-ja-kansai.json
M	sutra-reader/data/texts/sn55.5-bilingual.json
M	sutra-reader/data/texts/sn55.5-ja-kansai.json
M	sutra-reader/data/texts/sn56.11-bilingual.json
M	sutra-reader/data/texts/sn56.11-ja-kansai.json
M	sutra-reader/data/texts/sn56.21-bilingual.json
M	sutra-reader/data/texts/sn56.21-ja-kansai.json
M	sutra-reader/data/texts/t1558+t1542-original.json
M	sutra-reader/data/texts/t251-original.json
M	sutra-reader/data/texts/ud1.10-bilingual.json
M	sutra-reader/data/texts/ud1.10-ja-kansai.json
M	twelve-links/book/index.html
M	twelve-links/index.html
```


### PR199 精確變更清單（第一父提交→merge）

```text
M	anapana/index.html
A	docs/DAILY_HANDOFF_2026-12-12.md
M	docs/HANDOFF.md
A	docs/NEXT_AI_PROMPT_2026-12-12.md
A	docs/game-playtest/README.md
A	docs/game-playtest/evidence/corpus-preservation.json
A	docs/game-playtest/evidence/durable-scene-smoke.json
A	docs/game-playtest/evidence/durable-smoke.json
A	docs/game-playtest/evidence/exploratory-play.json
A	docs/game-playtest/evidence/guide-query-return.json
A	docs/game-playtest/evidence/host-target-review.json
A	docs/game-playtest/evidence/provider-final-cohort.json
A	docs/game-playtest/evidence/provider-final-summary.json
A	docs/game-playtest/evidence/reader-retry-offline.json
A	docs/game-playtest/evidence/scripture-dialogs.json
M	docs/guide-assets/README.md
A	docs/guide-assets/releases/198/live-bytes.json
A	docs/guide-assets/releases/198/status.json
M	docs/reader/COVERAGE.md
M	docs/reader/coverage.json
M	eightfold-path/index.html
M	five-aggregates/index.html
M	five-roots-powers/index.html
M	four-fruits-ten-fetters/index.html
M	four-jhanas/index.html
M	four-purities-six-recollections/index.html
M	four-truths/index.html
M	game_antigravity/app.js
M	game_antigravity/city.html
M	game_antigravity/city.js
M	game_antigravity/index.html
M	game_antigravity/reader-host.js
M	game_antigravity/reader.html
M	game_antigravity/reader.js
M	game_antigravity/shelf.html
M	game_antigravity/shelf.js
M	guide-reader.js
M	iddhipada/index.html
M	mindfulness/index.html
M	right-effort/index.html
A	scripts/check-game-scripture-dialogs.mjs
A	scripts/check-guide-readers.mjs
M	scripts/check-sutra-reader-offline.mjs
M	scripts/guide_reader.py
M	seven-factors/index.html
M	six-senses/index.html
M	sutra-reader/data/index.json
M	sutra-reader/data/texts/an10.176-bilingual.json
M	sutra-reader/data/texts/an10.176-ja-kansai.json
M	sutra-reader/data/texts/an10.53-bilingual.json
M	sutra-reader/data/texts/an10.53-ja-kansai.json
M	sutra-reader/data/texts/an11.1-bilingual.json
M	sutra-reader/data/texts/an11.1-ja-kansai.json
M	sutra-reader/data/texts/an3.65-bilingual.json
M	sutra-reader/data/texts/an3.65-ja-kansai.json
M	sutra-reader/data/texts/an4.14-bilingual.json
M	sutra-reader/data/texts/an4.14-ja-kansai.json
M	sutra-reader/data/texts/an4.170-bilingual.json
M	sutra-reader/data/texts/an4.170-ja-kansai.json
M	sutra-reader/data/texts/an4.49-bilingual.json
M	sutra-reader/data/texts/an4.49-ja-kansai.json
M	sutra-reader/data/texts/an4.88-bilingual.json
M	sutra-reader/data/texts/an4.88-ja-kansai.json
M	sutra-reader/data/texts/an5.15-bilingual.json
M	sutra-reader/data/texts/an5.15-ja-kansai.json
M	sutra-reader/data/texts/an5.98-bilingual.json
M	sutra-reader/data/texts/an5.98-ja-kansai.json
M	sutra-reader/data/texts/an6.55-bilingual.json
M	sutra-reader/data/texts/an6.55-ja-kansai.json
M	sutra-reader/data/texts/anban-original.json
M	sutra-reader/data/texts/bhavanakrama-original.json
M	sutra-reader/data/texts/da5-original.json
M	sutra-reader/data/texts/da9-original.json
M	sutra-reader/data/texts/dn2-bilingual.json
M	sutra-reader/data/texts/dn2-ja-kansai.json
M	sutra-reader/data/texts/dn27-bilingual.json
M	sutra-reader/data/texts/dn27-ja-kansai.json
M	sutra-reader/data/texts/dn33-bilingual.json
M	sutra-reader/data/texts/dn33-ja-kansai.json
M	sutra-reader/data/texts/ea12.1-original.json
M	sutra-reader/data/texts/ea25.1-original.json
M	sutra-reader/data/texts/ea28.7-original.json
M	sutra-reader/data/texts/ma102-original.json
M	sutra-reader/data/texts/ma16-original.json
M	sutra-reader/data/texts/ma189-original.json
M	sutra-reader/data/texts/ma200-original.json
M	sutra-reader/data/texts/ma30-original.json
M	sutra-reader/data/texts/ma42-original.json
M	sutra-reader/data/texts/ma95-original.json
M	sutra-reader/data/texts/ma98-original.json
M	sutra-reader/data/texts/mn10-bilingual.json
M	sutra-reader/data/texts/mn10-ja-kansai.json
M	sutra-reader/data/texts/mn117-bilingual.json
M	sutra-reader/data/texts/mn117-ja-kansai.json
M	sutra-reader/data/texts/mn118-bilingual.json
M	sutra-reader/data/texts/mn118-ja-kansai.json
M	sutra-reader/data/texts/mn148-bilingual.json
M	sutra-reader/data/texts/mn148-ja-kansai.json
M	sutra-reader/data/texts/mn19-bilingual.json
M	sutra-reader/data/texts/mn19-ja-kansai.json
M	sutra-reader/data/texts/mn22-bilingual.json
M	sutra-reader/data/texts/mn22-ja-kansai.json
M	sutra-reader/data/texts/mn28-bilingual.json
M	sutra-reader/data/texts/mn28-ja-kansai.json
M	sutra-reader/data/texts/sa1039-original.json
M	sutra-reader/data/texts/sa198-original.json
M	sutra-reader/data/texts/sa241-original.json
M	sutra-reader/data/texts/sa245-original.json
M	sutra-reader/data/texts/sa250-original.json
M	sutra-reader/data/texts/sa254-original.json
M	sutra-reader/data/texts/sa262-original.json
M	sutra-reader/data/texts/sa266-original.json
M	sutra-reader/data/texts/sa273-original.json
M	sutra-reader/data/texts/sa285-original.json
M	sutra-reader/data/texts/sa287-original.json
M	sutra-reader/data/texts/sa289-original.json
M	sutra-reader/data/texts/sa291-original.json
M	sutra-reader/data/texts/sa292-original.json
M	sutra-reader/data/texts/sa297-original.json
M	sutra-reader/data/texts/sa298-original.json
M	sutra-reader/data/texts/sa304-original.json
M	sutra-reader/data/texts/sa322-original.json
M	sutra-reader/data/texts/sa360-original.json
M	sutra-reader/data/texts/sa379-original.json
M	sutra-reader/data/texts/sa41-original.json
M	sutra-reader/data/texts/sa45-original.json
M	sutra-reader/data/texts/sa455-original.json
M	sutra-reader/data/texts/sa46-original.json
M	sutra-reader/data/texts/sa464-original.json
M	sutra-reader/data/texts/sa468-original.json
M	sutra-reader/data/texts/sa483-original.json
M	sutra-reader/data/texts/sa490-original.json
M	sutra-reader/data/texts/sa55-original.json
M	sutra-reader/data/texts/sa554-original.json
M	sutra-reader/data/texts/sa560-original.json
M	sutra-reader/data/texts/sa561-original.json
M	sutra-reader/data/texts/sa58-original.json
M	sutra-reader/data/texts/sa61-original.json
M	sutra-reader/data/texts/sa621-original.json
M	sutra-reader/data/texts/sa646-original.json
M	sutra-reader/data/texts/sa647-original.json
M	sutra-reader/data/texts/sa654-original.json
M	sutra-reader/data/texts/sa675-original.json
M	sutra-reader/data/texts/sa71-original.json
M	sutra-reader/data/texts/sa713-original.json
M	sutra-reader/data/texts/sa714-original.json
M	sutra-reader/data/texts/sa715-original.json
M	sutra-reader/data/texts/sa748-original.json
M	sutra-reader/data/texts/sa749-original.json
M	sutra-reader/data/texts/sa771-original.json
M	sutra-reader/data/texts/sa777-original.json
M	sutra-reader/data/texts/sa784-original.json
M	sutra-reader/data/texts/sa785-original.json
M	sutra-reader/data/texts/sa801-original.json
M	sutra-reader/data/texts/sa802-original.json
M	sutra-reader/data/texts/sa803-original.json
M	sutra-reader/data/texts/sa810-original.json
M	sutra-reader/data/texts/sa843-original.json
M	sutra-reader/data/texts/sa877-original.json
M	sutra-reader/data/texts/sa879-original.json
M	sutra-reader/data/texts/sa892-original.json
M	sutra-reader/data/texts/sn12.2-bilingual.json
M	sutra-reader/data/texts/sn12.2-ja-kansai.json
M	sutra-reader/data/texts/sn12.35-bilingual.json
M	sutra-reader/data/texts/sn12.35-ja-kansai.json
M	sutra-reader/data/texts/sn12.39-bilingual.json
M	sutra-reader/data/texts/sn12.39-ja-kansai.json
M	sutra-reader/data/texts/sn12.51-bilingual.json
M	sutra-reader/data/texts/sn12.51-ja-kansai.json
M	sutra-reader/data/texts/sn12.61-bilingual.json
M	sutra-reader/data/texts/sn12.61-ja-kansai.json
M	sutra-reader/data/texts/sn12.65-bilingual.json
M	sutra-reader/data/texts/sn12.65-ja-kansai.json
M	sutra-reader/data/texts/sn12.66-bilingual.json
M	sutra-reader/data/texts/sn12.66-ja-kansai.json
M	sutra-reader/data/texts/sn14.9-bilingual.json
M	sutra-reader/data/texts/sn14.9-ja-kansai.json
M	sutra-reader/data/texts/sn22.105-bilingual.json
M	sutra-reader/data/texts/sn22.105-ja-kansai.json
M	sutra-reader/data/texts/sn22.47-bilingual.json
M	sutra-reader/data/texts/sn22.47-ja-kansai.json
M	sutra-reader/data/texts/sn22.48-bilingual.json
M	sutra-reader/data/texts/sn22.48-ja-kansai.json
M	sutra-reader/data/texts/sn22.56-bilingual.json
M	sutra-reader/data/texts/sn22.56-ja-kansai.json
M	sutra-reader/data/texts/sn22.79-bilingual.json
M	sutra-reader/data/texts/sn22.79-ja-kansai.json
M	sutra-reader/data/texts/sn22.82-bilingual.json
M	sutra-reader/data/texts/sn22.82-ja-kansai.json
M	sutra-reader/data/texts/sn22.90-bilingual.json
M	sutra-reader/data/texts/sn22.90-ja-kansai.json
M	sutra-reader/data/texts/sn22.91-bilingual.json
M	sutra-reader/data/texts/sn22.91-ja-kansai.json
M	sutra-reader/data/texts/sn22.99-bilingual.json
M	sutra-reader/data/texts/sn22.99-ja-kansai.json
M	sutra-reader/data/texts/sn35.230-bilingual.json
M	sutra-reader/data/texts/sn35.230-ja-kansai.json
M	sutra-reader/data/texts/sn35.232-bilingual.json
M	sutra-reader/data/texts/sn35.232-ja-kansai.json
M	sutra-reader/data/texts/sn35.235-bilingual.json
M	sutra-reader/data/texts/sn35.235-ja-kansai.json
M	sutra-reader/data/texts/sn36.3-bilingual.json
M	sutra-reader/data/texts/sn36.3-ja-kansai.json
M	sutra-reader/data/texts/sn36.31-bilingual.json
M	sutra-reader/data/texts/sn36.31-ja-kansai.json
M	sutra-reader/data/texts/sn38.16-bilingual.json
M	sutra-reader/data/texts/sn38.16-ja-kansai.json
M	sutra-reader/data/texts/sn45.1-bilingual.json
M	sutra-reader/data/texts/sn45.1-ja-kansai.json
M	sutra-reader/data/texts/sn45.21-bilingual.json
M	sutra-reader/data/texts/sn45.21-ja-kansai.json
M	sutra-reader/data/texts/sn45.34-bilingual.json
M	sutra-reader/data/texts/sn45.34-ja-kansai.json
M	sutra-reader/data/texts/sn46.51-bilingual.json
M	sutra-reader/data/texts/sn46.51-ja-kansai.json
M	sutra-reader/data/texts/sn46.52-bilingual.json
M	sutra-reader/data/texts/sn46.52-ja-kansai.json
M	sutra-reader/data/texts/sn46.53-bilingual.json
M	sutra-reader/data/texts/sn46.53-ja-kansai.json
M	sutra-reader/data/texts/sn46.55-bilingual.json
M	sutra-reader/data/texts/sn46.55-ja-kansai.json
M	sutra-reader/data/texts/sn47.4-bilingual.json
M	sutra-reader/data/texts/sn47.4-ja-kansai.json
M	sutra-reader/data/texts/sn48.10-bilingual.json
M	sutra-reader/data/texts/sn48.10-ja-kansai.json
M	sutra-reader/data/texts/sn48.43-bilingual.json
M	sutra-reader/data/texts/sn48.43-ja-kansai.json
M	sutra-reader/data/texts/sn48.52-bilingual.json
M	sutra-reader/data/texts/sn48.52-ja-kansai.json
M	sutra-reader/data/texts/sn48.8-bilingual.json
M	sutra-reader/data/texts/sn48.8-ja-kansai.json
M	sutra-reader/data/texts/sn49.1-12-bilingual.json
M	sutra-reader/data/texts/sn49.1-12-ja-kansai.json
M	sutra-reader/data/texts/sn49.23-34-bilingual.json
M	sutra-reader/data/texts/sn49.23-34-ja-kansai.json
M	sutra-reader/data/texts/sn51.11-bilingual.json
M	sutra-reader/data/texts/sn51.11-ja-kansai.json
M	sutra-reader/data/texts/sn51.13-bilingual.json
M	sutra-reader/data/texts/sn51.13-ja-kansai.json
M	sutra-reader/data/texts/sn51.15-bilingual.json
M	sutra-reader/data/texts/sn51.15-ja-kansai.json
M	sutra-reader/data/texts/sn51.20-bilingual.json
M	sutra-reader/data/texts/sn51.20-ja-kansai.json
M	sutra-reader/data/texts/sn51.22-bilingual.json
M	sutra-reader/data/texts/sn51.22-ja-kansai.json
M	sutra-reader/data/texts/sn54.13-bilingual.json
M	sutra-reader/data/texts/sn54.13-ja-kansai.json
M	sutra-reader/data/texts/sn55.1-bilingual.json
M	sutra-reader/data/texts/sn55.1-ja-kansai.json
M	sutra-reader/data/texts/sn55.5-bilingual.json
M	sutra-reader/data/texts/sn55.5-ja-kansai.json
M	sutra-reader/data/texts/sn56.11-bilingual.json
M	sutra-reader/data/texts/sn56.11-ja-kansai.json
M	sutra-reader/data/texts/sn56.21-bilingual.json
M	sutra-reader/data/texts/sn56.21-ja-kansai.json
M	sutra-reader/data/texts/t1558+t1542-original.json
M	sutra-reader/data/texts/t251-original.json
M	sutra-reader/data/texts/ud1.10-bilingual.json
M	sutra-reader/data/texts/ud1.10-ja-kansai.json
M	sutra-reader/index.html
M	sutra-reader/offline.js
M	sutra-reader/reader.js
M	sutra-reader/sw.js
M	twelve-links/index.html
```


### PR200 精確變更清單（第一父提交→merge）

```text
M	docs/DAILY_HANDOFF_2026-12-12.md
M	docs/HANDOFF.md
M	docs/NEXT_AI_PROMPT_2026-12-12.md
A	docs/reader/releases/199/live-bytes.json
A	docs/reader/releases/199/public-en.png
A	docs/reader/releases/199/public-ja.png
A	docs/reader/releases/199/public-smoke.json
A	docs/reader/releases/199/public-zh-Hans.png
A	docs/reader/releases/199/public-zh-Hant.png
A	docs/reader/releases/199/release-proof.json
A	docs/sea-water/README.md
A	docs/sea-water/validation/camp-portrait-D-after.jpg
A	docs/sea-water/validation/d-only-base-c-3.json
A	docs/sea-water/validation/d-only-smoke.mjs
A	docs/sea-water/validation/field-cameras-6.json
A	docs/sea-water/validation/integration-hook-3.json
A	docs/sea-water/validation/mindfulness-south-D-after.jpg
A	docs/sea-water/validation/native-mask-19.json
A	docs/sea-water/validation/wisdom-south-D-after.jpg
M	game_antigravity/app.js
M	game_antigravity/index.html
A	game_antigravity/northern-water-gates.js
A	game_antigravity/ocean-context-data.js
A	game_antigravity/ocean-context.js
M	game_antigravity/world.js
A	scripts/check-ocean-context.mjs
```


### PR201 精確變更清單（第一父提交→merge）

```text
M	docs/DAILY_HANDOFF_2026-12-12.md
M	docs/HANDOFF.md
M	docs/NEXT_AI_PROMPT_2026-12-12.md
M	docs/game-playtest/README.md
M	docs/guide-assets/README.md
A	docs/harbor-approach/README.md
A	docs/harbor-approach/validation.json
M	docs/reader/README.md
M	docs/reader/SCREENSHOTS.md
M	docs/reader/VALIDATION.md
M	docs/sea-water/README.md
A	docs/sea-water/releases/200/camp-portrait-public-D.jpg
A	docs/sea-water/releases/200/initial-fixture-failure.json
A	docs/sea-water/releases/200/live-bytes.json
A	docs/sea-water/releases/200/mindfulness-south-public-D.jpg
A	docs/sea-water/releases/200/public-sea.json
A	docs/sea-water/releases/200/release-proof.json
A	docs/sea-water/releases/200/wisdom-south-public-D.jpg
M	game25D/continuous/navigation.js
M	game_antigravity/app.js
M	game_antigravity/index.html
M	game_antigravity/terrain-patch.js
M	game_antigravity/world.js
A	scripts/check-harbor-approach.mjs
```


### PR202 精確變更清單（第一父提交→merge）

```text
M	docs/DAILY_HANDOFF_2026-12-12.md
M	docs/HANDOFF.md
M	docs/NEXT_AI_PROMPT_2026-12-12.md
M	docs/harbor-approach/README.md
A	docs/harbor-approach/releases/201/initial-harness-prefetch-failure.json
A	docs/harbor-approach/releases/201/live-bytes.json
A	docs/harbor-approach/releases/201/near-harbor-arrived-public-E.jpg
A	docs/harbor-approach/releases/201/near-harbor-start-public-E.jpg
A	docs/harbor-approach/releases/201/public-harbor.json
A	docs/harbor-approach/releases/201/public-harbor.mjs
A	docs/harbor-approach/releases/201/status.json
A	docs/releases/2026-12-12-final/asset-preservation-through-201.json
M	docs/sea-water/README.md
A	docs/sea-water/occlusion-f/README.md
A	docs/sea-water/occlusion-f/validation/C-full.jpg
A	docs/sea-water/occlusion-f/validation/E-full.jpg
A	docs/sea-water/occlusion-f/validation/E-only-mouth-unmasked.jpg
A	docs/sea-water/occlusion-f/validation/check-product.mjs
A	docs/sea-water/occlusion-f/validation/diagnosis.json
A	docs/sea-water/occlusion-f/validation/native-mask-18.json
A	docs/sea-water/occlusion-f/validation/near-harbor-F-after.jpg
A	docs/sea-water/occlusion-f/validation/near-harbor-F-portrait.jpg
A	docs/sea-water/occlusion-f/validation/product-cameras-4.json
M	game_antigravity/app.js
M	game_antigravity/index.html
M	game_antigravity/ocean-context-data.js
M	game_antigravity/ocean-context.js
M	game_antigravity/world.js
M	scripts/check-ocean-context.mjs
```
