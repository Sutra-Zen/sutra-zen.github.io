# 十三專頁中英對讀：精簡來源審核包

本目錄是可安全複製進repo文件區的10檔證據包，沒有程式執行檔、搜尋dump、瀏覽器profile或完整翻譯副本。實際資料已在scripture-bilingual/data，本包只保存審核、固定來源／hash、授權、映射、修正與MN10來源選擇證據。

建議整個目錄複製到docs/all-guides-bilingual-review/；以下檔案互相以同目錄名稱引用，沒有需連回workspace的運作依賴：

1. cross-group-audits.md：A／B／C最終審核摘要及真實人工範圍。
2. audit-status.json：原始跨組報告快照／hash、人工unit IDs及現在狀態。
3. source-pins.json：66個選用data的來源pins、作者、授權及目前data SHA。
4. license-evidence.md：CC0與BY-NC-SA4.0分語證據及限制。
5. parallel-mapping-evidence.json：91卡的選用／例外與官方巴利候選type、resembling、原回應hash。
6. mn10-source-choice.md：optional未回採建議1的實際來源決策，不冒稱明示確認。
7. mn10-supplement-provenance.json：32個DN22補讀單元的全部原IDs、來源與文字hash。
8. corrections-verification.json：A／C發現的定向修正核對及MN10渲染QA完成證據。
9. package-manifest.json：此10檔allowlist、SHA與bytes；不自指hash。

本README是第10檔。目前13專頁有91卡、66個選用資料集、1853個不同義段／2003個跨頁渲染實例。沒有宣稱全部2003實例均由人工逐義讀完。四聖諦既有pilot另留原證據。

資料字符／來源完整性與渲染QA分開記。MN10的18題記在data完整存在，renderer形狀與原序缺陷已修復；root獨立來源定位核對及3頁12／12定向重測通過，整體有效56／56（不是把重測另加成68）。正式部署、實體iPad／iPhone Safari及發布證據也不在本來源包中。

英文Bhikkhu Sujato CC0；中文莊春江與對讀重排依CC BY-NC-SA4.0，保留署名與未改寫說明。完整證據範圍見license-evidence.md。
