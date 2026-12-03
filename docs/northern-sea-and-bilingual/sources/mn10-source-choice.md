# MN10實際選用來源及DN22明示補讀

目前scripture-bilingual/data/mn10.json已選用方案1：完整保留Sujato較短MN10與莊春江較長MN10；只對中文多出的32段四諦詳解，加入Sujato DN22相應英文，逐段標示enSourceUid=dn22、zhSourceUid=mn10及sourceNote。supplementalSources明列DN22原commit／URL／hash／CC0。不是用自譯補文，也不把DN22英譯冒稱為MN10英譯。

來源呈現的optional偏好問答未收到回覆；依原「完整中英對讀」任務採問題中的建議1，並在發布前清楚披露。這不是作者曾明示選擇的紀錄。共享reviewStatus現為selected-for-publication-with-attributed-dn22-supplement，三張卡（mindfulness的MA98、EA12.1及seven-factors的MN10）皆使用同一份資料。

原英MN10正文233個seg、中文59正文段與18題記完整。DN22只用18.0–21.37共225個原seg，配32段中文；不是收錄完整DN22。每段來源IDs及去Unicode空白後文字hash見mn10-supplement-provenance.json，正文既在repo data，不重複包入。

長版證據：SC固定MN10中文、官方API與現行mirror相同；原站公開備份MN010.htm不只中文，附巴利也含四諦詳解。VRI系tipitaka-xml固定commit 539a6e4afe9f2daa08946dc6289bd04ae44b07fc 的romn/s0201m.mul.xml明列第10經Mahāsatipaṭṭhānasuttaṃ，§120–135為四諦詳解，§136回到觀法。故這是可核實版本差異，不能稱SC誤貼DN22。備份與VRI只作版本證據，沒有取代既定SC中文來源。

原莊站在研究環境403，未宣稱直接讀取成功；非官方備份亦不代表原作者／家屬背書。英文原略文與空seg不展開。來源資料18題記完備；其render分類／位置修正已完成，18個原sourceParagraphIndex經獨立核對，3頁12／12定向重測通過。
