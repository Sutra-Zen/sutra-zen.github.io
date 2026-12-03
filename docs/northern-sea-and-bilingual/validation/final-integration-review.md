# 本輪最終唯讀整合審核

本次重點為相對 origin/main 的共享程式與建置整合，沒有重讀所有經文，也沒有開瀏覽器、GPU、修改 repository 或發布。

審核發現一個確定回歸，已由root修正並通過定向複核；目前所查範圍未見其他明顯邏輯或發布阻擋。

## 已修：峽灣預設近岸出生點

fjord/geography.js把northsea出口插到portals[0]，原entryPixel依索引取得，意外從近岸{x:1786.25,y:600,height:0.4}改成遠岸{x:687.5,y:306.25,height:0.29583333333333334}。root改成依sandsea出口ID取原arrival。重新Node載入後，default entry與origin/main精確相等；扣除唯一新增northsea portal，其餘原峽灣geography整體deepEqual通過。

## 共享遊戲檢查

實讀region-scene、regions、region-fast-travel、fjord選船與地理／地形diff，以及northsea控制器、資格別名、navigation、traveller及入口版本參數。Node完成9組結構／原始檔檢查、105個北境七讀點×15進度前綴資格對照。

原routeOrder仍14本，七個北境地景只引用原five-roots-powers與seven-factors；所有別名與canonical書籍資格一致。原資格、story flow/data/store/pending、opening、音樂、journey、world progression、小貓、峽灣渡船、2D與3D入口及四聖諦頁等16個核心檔與origin/main逐位元組相同。共享controller的新hook都有原行為fallback；選船await後仍重查進度簽章、必經劇情、近距與資格。原position key/schema保留，北境使用獨立v1位置key；程式沒有新增讀畢、故事或收藏授權寫入。

七個區域入口一致載入northern-sea-1的regions與region-scene；未改的故事／音樂／存檔單例URL維持原cohort。遠港northsea voyage與原harbor上船點精確重合且可行走，雙向arrival通過實體地表檢查。

## 跨區最快路線

以真實七區地形與原資格，在wisdom入口、fjord近岸渡口、fjord遠岸港各自計畫前往兩本北境書，共6案例通過。每個northsea leg精確採自訂navigation.seconds，等於seaDistance/16.8 + landDistance/5.6，並優於全程按陸速計費；路線總時間等於所有leg相加。近岸保留faith-ferry十秒，遠港不多搭一次峽灣渡船。real regions.js wrapper在遠港兩本均選northsea出口，估時相符；progress快照未被改寫。

| 起點 | 五根五力估時（秒） | 七覺支估時（秒） |
| --- | ---: | ---: |
| 王都入口 | 24.333 | 27.337 |
| 峽灣近岸渡口 | 12.590 | 15.595 |
| 三十七道品遠岸港 | 2.590 | 5.595 |

證據：[結構與原檔](final-northsea-integration-audit.json)、[6案例成本與全部legs](final-northsea-fast-travel-audit.json)。沒有重跑既有64組內部路徑或瀏覽器矩陣；既有區域報告只作先前證據閱讀，不算本審核的新測試。

## 導讀與原內容

獨立helper對13頁移除專屬新增塊後，逐位元組等origin/main；原來源卡、href、節錄與原HTML保留。四聖諦原試版25個tracked檔無diff，所有book/reader與共享reader檔無diff；helper重套idempotent，bilingual --check、4個既有builder --check及SEO --check通過。詳見[導讀整合審核](final-guide-integration-audit.md)。

本結果只涵蓋唯讀diff、靜態程式邏輯與上述CPU案例；不宣稱實體Safari、PWA安裝、正式站、視覺或裝置FPS驗證。最終Git暫存、PR、exact merge SHA及Pages公開驗證由release owner處理。
