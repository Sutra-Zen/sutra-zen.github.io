# 專頁原經中英對照

資料與對照只用於主題導讀頁，不改十四本繪本讀器、故事、進度或遊戲存檔。四聖諦已發布的試版獨立保留。

- `guide-map.json` 列出13頁原卡與所選南傳經，包含同經、平行、部分平行、相關及無直接對應的證據。
- `data/{uid}.json` 保存原文字句、段落／segment來源與對齊決策。
- `bilingual.js`／`bilingual.css` 沿四聖諦的原生展開和每經中文切換。無JS仍可讀兩語，沒有跨站執行時抓文。
- `attribution.html` 為讀者顯示來源與授權，從實際選定的資料建立。

執行 `python3 -B scripts/build-guide-bilingual.py` 產靜態HTML；`--check` 查同步。資料尚有明示 `pending-*` 或 `publish:false` 的原卡時，預設拒絕發布；開發中可明示 `--allow-pending` 先排已完成的卡，這個旗標不表示全頁內容已可發布。

`guide_bilingual.strip_guide_bilingual()` 只去掉有專屬註記的新增內容，可精確還原原HTML。真正產導讀頁的四個既有builder已掛接同一helper，重建不會抹掉中英對照；只產book資料的builder未改。

原譯文偶有簡單HTML強調標記。顯示時以HTML parser取安全純文字，`br/j`保留為換行，原JSON不修改。canonical譯文字串可由每單元的 `[data-source-translation]` 讀取；編輯性缺段說明另有 `data-bilingual-editorial`，不算原譯文。單側缺譯必須有對齊註記，雙側空單元拒絕。攝頌／經末題記依其原語言保留，有 `afterUnitId` 時放在對應段後。

以其他經補讀的段落必須有可見 `sourceNote`，並用 `data-source-sutta`／原始segment ID清楚保留其真正來源，不默認成主經英文。
