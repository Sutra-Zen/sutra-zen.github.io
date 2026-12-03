# 來源授權證據與適用範圍

英文 Bhikkhu Sujato 為 CC0 1.0；中文莊春江為 CC BY-NC-SA 4.0。中英分開標示；不把 SC legacy 中文一概視為CC0。SutraZen只重排原譯與語義段落，未自行翻譯或補寫來源略文。

## 英文直接證據

固定 bilara-data commit `f6d46478c00fe266557f4520d0ca6cf3af7a9f05` 的 LICENSE.md：

```text
# License

All translations created in Bilara and supported by SuttaCentral are dedicated to the Public Domain by means of the [Creative Commons Public Domain (CC0) license](https://creativecommons.org/public-domain/cc0/).

For more information about SuttaCentral licensing, please see https://suttacentral.net/licensing.
```

原檔SHA-256：`fb244eaafc121b9f5b14dbecb20ac407b3acf6eec8c5028fc1e3bd0afb1a6f3f`。來源：https://raw.githubusercontent.com/suttacentral/bilara-data/f6d46478c00fe266557f4520d0ca6cf3af7a9f05/LICENSE.md

## 莊譯官方同作者證據

SC AN4.169原footer逐行：

> 莊春江譯。
> 從 http://agama.buddhason.org/ 下載
> 由喜見比丘為SuttaCentral網站準備
> 此經由莊春江老師翻譯、整理與著述，現由家屬決議採創用 CC 授權開放分享。
> 除另有註明外，此經內容採用 創用 CC 姓名標示-非商業性-相同方式分享 4.0 國際 授權條款釋出

保存官方HTML的SHA-256：`90e1f1b9ea5815449a0b26b33bb76c6094b5b4a7a4685b946a1516bbfd82c02e`，bytes=3448。這是同作者另一經的官方直接授權證據，不宣稱每份早期legacy譯文footer都已明載此條款。

## 原站公開備份的總則

UD1.10中文採Yoshikichi99/zcj-reader公開備份，非SC中文鏡本。固定commit `ef4308bccd3f3683d8e89d75d26f9571fd963753` 的 `02_新项目_离线阅读器/文档/授权依据/menu.js` 含以下原始授權部分：

```javascript

function show_foot() {
    var licenseContent =
        '<div style="text-align: center; font-size: 0.9em; margin-top: 20px; border-top: 1px solid #ccc; padding-top: 10px;">' +
            '<p style="font-size: 1.2em;">莊春江讀經站</p>' +
            '<p>本站內容由莊春江老師翻譯、整理與著述，現由家屬決議採創用 CC 授權開放分享。</p>' +
            '<p>除另有註明外，本站內容採用 ' +
                '<a rel="license" href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hant" target="_blank">' +
                    '創用 CC 姓名標示-非商業性-相同方式分享 4.0 國際</a> 授權條款釋出。' +
            '</p>' +
            '<a rel="license" href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hant" target="_blank">' +
                '<img alt="創用 CC 授權條款" style="border-width:0" src="https://i.creativecommons.org/l/by-nc-sa/4.0/88x31.png" />' +
            '</a>' +
        '</div>';

    // 嘗試尋找專門的容器，若無則直接輸出
```

整個menu.js原檔SHA-256：`a7bcd980ad7a024ee5f8b0c2586fe56e38038287988c1928d4bdda8dc6a06e63`，bytes=25758。這是非官方公開備份提供的原站總則證據，未冒稱本環境直接讀取原站；原站在研究時403。備份repo不代表原作者或家屬背書。

## SC legacy內容依權利人條件

`licensing:14`：For certain of the material on SuttaCentral the copyright has been asserted by third parties. This includes many of the “legacy” translated texts; that is, those that were originally published elsewhere. In such cases the terms of the copyright are specified by the copyright asserter, who is usually the translator or original publisher. Such material is used in accord with the license, or by permission. The relevant copyright notices as specified by the asserter of copyright are included with the material.

保存官方licensing_en.json SHA-256：`bdbb5226b19888b8a1ad00e06ca5dc11f8f3738b101acddfa0c54258a875c187`。第三方公開轉引的 LICENSE-CONTENT.md SHA-256：`588c07daae9c72a2c1cdff097faa0cfe46f83cb176509b1ca2a1148644ed176c`；其站點總則轉引與上述直接備份相合。它是轉引，不冒稱直接原站讀取。

## 署名與重排說明

「莊春江譯；來源：莊春江工作站／SuttaCentral鏡本（UD1.10另明示公開備份）。本頁僅重排中英對讀，未改寫譯文；中譯與對讀重排依 CC BY-NC-SA 4.0 分享。」

CC0：https://creativecommons.org/publicdomain/zero/1.0/

CC BY-NC-SA 4.0：https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hant

## 可重現證據網址

- 官方同作者AN4.169固定HTML：https://raw.githubusercontent.com/suttacentral/sc-data/910f1e62bd588ec449e306bcf75e717398cd000e/html_text/zh/pli/sutta/an/an4/an4.169.html
- 官方legacy授權說明：https://suttacentral.net/localization/elements/licensing_en.json
- 第三方站點總則轉引固定檔：https://raw.githubusercontent.com/LZong-tw/buddhason-a4-print/821cab23af94f422b90aced332ce23ea0357781f/LICENSE-CONTENT.md
- 公開備份repository：https://github.com/Yoshikichi99/zcj-reader/tree/ef4308bccd3f3683d8e89d75d26f9571fd963753
