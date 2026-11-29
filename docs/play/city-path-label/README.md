# 舌門字牌與四禪庭園留白

接續PR117 main `65a8f010b8924f2ee7ca7855f25e7a06c828e65b`。作者截圖中的字是八正道與十善業道場景「道路與善行生活」。另外「城界與五陰觀察角」原本也在同一位置，被舌門遮住；道路牌移開後仍會露出城界殘字，因此兩者一併處理。

只改本城池CSS的兩個牌位。道路牌移到城內路面，右邊x824.98、底邊y634.01固定；城界牌移到舌門左下，右邊固定x650.03、中心y800.04。各自使用右下／右中transform origin，原字體與鏡頭marker scale保持，文字放大時朝離開城門的方向展開。原道路、城界、六門PNG／viewBox與slot座標不變，點按仍沿原規則。

四禪庭園及其定光效從(1360,185)同步左移到(1310,185)，尺寸維持330×190／240寬，四幅小景與右上樹林留出空隙，仍在城外。原夥伴、五根樹、守門熊、無念圈、retired果位、原心聲、閱讀與結局規則不動。

全遊戲依賴query與城池scene.css query同步path-label-1，14讀本只改bridge query。未變動的片頭內容版本／readerRefresh保持；原美術與書內原文／原經／步數保持。focused驗證見 `validation-summary.json`，exact-SHA managed Pages及正式站結果記於PR。WebKitGTK非實體iPadSafari，未測App封裝。
