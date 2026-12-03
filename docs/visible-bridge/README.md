# 大地圖橋景在 WebKit 消失（2026-12-03）

基準為已發布 main `a894ffbe5199d4e4fb99a7963ddb371273918227`，分支 `fix/visible-bridge-mask`。作者的 iPad 畫面顯示十善業道街末端只剩海岸。前輪 Chromium 通行及圖片檔案核對通過，沒有涵蓋這個 WebKit 大圖合成問題，不能據此宣稱所有裝置已修好。

## 已重現的原因

Linux WebKitGTK 2.54.3 實際整張大圖在 CSS viewport2048×945 時，新橋 PNG 已 decode、場景 ready、元素尺寸位置正確，仍整張不見。移除同元素的 CSS mask 後橋立即出現。相同遮罩在 isolated 小場景、甚至同引擎1024×472時能顯示，SVG轉canvas的原遮罩中心alpha也為255；因此不是已證實的圖片下載失敗、全透明來源或快取問題，而是 CSS mask 在大型 transform／isolation 世界裡的畫面合成問題。

初輪猜測、正常小probe與實際大圖失敗的證據都保留，不把小probe通過當作修復證明。來源與 before/after 的檔案、測試值記於 `validation.json`。

## 修正

僅改橋景顯示與必要的載入版本鏈。初始化沿用原本已證實有效的Gaussian SVG alpha，在原生1024×1536尺寸將既有橋圖與alpha合成一次PNG，以普通IMG顯示。SVG僅用於準備靜態alpha，實際大型場景不再使用CSS mask或SVG filter，也沒有另一個逐幀renderer。世界與總覽共用同一準備結果，影像decode後才掛上畫面。

合成時檢查橋心alpha至少250、外角alpha至多5；準備失敗由既有載入錯誤流程處理，不再靜默放入透明道路。暫用的兩個canvas在編碼後重設為1×1，釋放緩衝區。這是初始化的靜態顯示準備，沒有新增RAF或更動小貓渲染／腳步。

初輪Path2D fill加shadowBlur雖修好缺橋，高DPI視覺發現海面柔邊較硬，故撤回此alpha改法，恢復與基準完全相同的Gaussian輪廓；保留初輪來源與測試證據，最後另做兩引擎定向畫面驗證。

原生橋圖檔、其他原畫、地形／道路／碰撞／速度、舊位置回復、書籍資格與存檔來源都保持。程式中的局部cache cohort改為 `visible-bridge-2`；未改的terrain仍沿用 `unified-effort-bridge-1`，共享單例URL維持原值。

## 驗證界線

最終Gaussian版本已在原本會消失的完整WebKit大圖中驗證北口／中橋／南岸和總覽，2048×945及1024×472各3腳點皆可見、來源穩定；原生圓盤和進度保持在先行普通IMG候選驗證通過。Chromium真DPR2／3的最終定向畫面與總覽3組通過，另保留先行普通IMG候選的完整往返／進度驗證，不把兩個alpha版本混算為同一輪完整行走。檢查的是螢幕木板像素而非只查DOM或ready。Linux WebKitGTK與Chromium高DPI仍不等於實體iPad Safari／安裝PWA。

發布沿原PR → main/root managed Pages，合併後另核對精確merge SHA、Pages run與正常TLS正式檔案。發布證據另存 `/workspace/artifacts/sutrazen-visible-bridge-release/release-proof.json` 與本輪PR。
