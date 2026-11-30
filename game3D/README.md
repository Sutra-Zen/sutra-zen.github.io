# SutraZen 立體山海試作

初版獨立分支：`feat/game3d-preview`，基準：`f6eeecfbe2af75762725bd2ec9ca7db48d68a026`。兩點眼更新分支：`feat/game3d-dot-eyes`，基準：`3a87866c1c7a9405fab32a8024aca65c088289a5`。四腳伴貓更新分支：`feat/game3d-running-companion`，基準：`e34671ba9c944c9f8d1916f718a5e7e1996045ad`。目前預覽：`/game3D/?v=running-kitten-1&view=explore`。所有既有2D遊戲與14本繪本檔案保持原樣；更新限定於這個獨立route與文件。

這一輪先確認小橘貓與法輪的模型／視角。也加入全世界粗輪廓、封閉五陰湖及木燈塔，供探索操作；不是完成整套3D遊戲或最終美術。沒有自動切換或替代原`/game/`入口。

另有獨立[法輪遺跡美術與Q版角色樣板](./art-study/README.md)，網址`/game3D/art-study/?v=art-study-1&view=close`。加入圓耳短手造型、毛布與石材紋理、分枝草木、柔霧和真正伴貓投影陰影，供與本版對照；這些修改不套入本頁預設場景。

## 操作

- 預設北上世界全景；「探索視角」走近法輪與小貓，「側面近景」看表情與輪緣厚度。
- 單指／滑鼠拖曳旋轉，雙指／滾輪縮放；也有＋／−與左右旋轉按鈕。「回到全景」復原北上構圖。
- 點三地標模型或地名只選取並移近鏡頭，不改已讀或對話段落。
- 明確「接續原有主線」按鈕才進入原2D的必要對話；已讀本可按合法複習入口。鎖定地標仍能看模型，但沒有越級閱讀。
- 下方城池／書架／設定沿用原模組；第一輪這些跨頁仍返回2D。音樂預設與原遊戲相同，開關只在設定。
- 載入3D失敗會提供原2D入口。
- 原本的站姿袍貓保留，旁邊新增無衣服、黑點眼的四腳小橘貓，沿草地短跑線小跑。`?view=explore`或`?view=close`可直接打開相應構圖；不帶view仍是北上世界全景。

## 本地預覽

在repo root用`python3 -m http.server 3040 --bind 0.0.0.0`（若原預覽已在3040，直接沿用），開啟`http://localhost:3040/game3D/`。不支援直接file://開ESM；無需建置或外部CDN。

## 模型與資料

`world.js`、`ruin.js`、`kitten.js`均建立真正的平滑mesh/volume。小貓約28.4k triangles，鏤空石輪／階座約44.9k，世界含湖岸／塔／重複樹草約99.7k；遠景樹石草以instancing合批。DPR上限與手機陰影成本受控，主角輪廓保留；MSAA依裝置允許啟用。實際手機效能仍待實機測試。

小貓依作者兩點眼參考，將兩個`#4b2a12`深咖啡實心圓直接繪入1024×512臉部貼圖，與頭部毛色共用霧面材質。圓點以臉部實體座標反算UV，側面自然壓縮／遮擋，沒有眼球、眼白、虹膜、高光或眼框模型。原37個其他mesh的幾何與中立姿態保持；頸部pivot帶動臉、耳、鼻、嘴與鬍鬚。探索／近景／地標有輕微轉頭、歪頭與耳朵朝向，單純轉鏡頭時保持姿態，不讓眼睛追著鏡頭。

`running-kitten.js`另建真正四足模型，與原站貓並存，不替換或修改原`kitten.js`。圓臉點眼、粉鼻小嘴、橘白毛色、白胸白腳與收細彎尾保留示意圖方向；四隻腳以對角步態交替，支撐腳在世界座標鎖定以減少滑行。跑線位置與朝向獨立於鏡頭，沒有點地標就傳送小貓的機制。移動小貓用跟隨的柔和接地陰影，保留原世界陰影快取，避免每幀重畫整張地圖的樹木陰影。離開分頁暫停跑步時間；減少動態效果偏好會讓他安靜站在旁邊，改回偏好可恢復。

新增第二角色後，「側面近景」距離稍拉遠並平移，使石輪及兩貓全身在手機上都能避開下方資訊卡；探索視角保持原樣。伴貓驗證與真正執行截圖另存`docs/game3D-running-kitten-validation.json`與`review/running-kitten/`，不覆蓋以前的證據。

資料權威來自未修改的play/worldmap-v4/data.js；1600×900世界映射為160×90，x=(u−800)/10,z=(v−450)/10，北在−z。法輪(1312,630)、五陰湖(1312,414)、六念燈塔(432,405)使用原ID／bookId。母圖實檔1672×941完整對應此座標，不裁切取代地形。

造型參考原`kitten-traveler-portrait-concept.png`、`kitten-rowboat-concept.png`、`city-dharma-dock-concept.png`、SutraZen母圖及繪本，未修改原檔。Three.js r180來自npm官方套件；MIT LICENSE與SHA在vendor內。參考網站minwt.com/island於此環境受proxy403阻擋，未聲稱已觀察其實際互動或使用其素材。

## 遊戲銜接界線

預覽不複製主線引擎，亦不寫入完成／seen／pending／2D camera。主線連`/game/?v=music-settings-1&story=required&focus=current#map`，讓原`getRequiredStoryEvent`恢復pending並逐段前進；review使用原catalog reader與collectionReview參數，原bridge再驗資格。這一版不把完整對話搬到3D背景上。

初版驗證記錄在`docs/game3D-validation.json`，三張原始執行截圖留在`review/`。本輪兩點眼驗證在`docs/game3D-dot-eyes-validation.json`，正面／側面近景與iPhone探索尺寸截圖在`review/dot-eyes/`。390×844、390×724及375×667沿用真正探索距離，沒有為截圖放大角色；短畫面遠眼投影寬約3.35–3.71 CSSpx，實際截圖仍能辨認兩點，保留參考比例。Linux Chromium軟體WebGL與WebKitGTK結果不等同Safari實機；沒有以軟體渲染RAF數字宣稱iPad FPS。確切merge SHA、Pages與正式站證據在發布PR。

全地圖美術預覽（2026-11-30）：[/game3D/art-study/?v=full-world-1](https://sutra-zen.github.io/game3D/art-study/?v=full-world-1)；32地標、北方九島／中部六湖／南方橋路、完整分區草木與更蓬鬆的短尾。詳見[本輪範圍](art-study/README.md)及[驗證記錄](../docs/city-full-world-art-validation.json)。
