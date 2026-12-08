// Four-language overlays for the unchanged 110-step Eightfold Path book.
window.EIGHTFOLD_PATH_I18N = (() => {
  const SUPPORTED = [
  "zh-Hant",
  "zh-Hans",
  "en",
  "ja"
];
  const UI = {
  "zh-Hant": {
    "docTitle": "八正道與十善業道｜SutraZen 翻頁繪本",
    "h1": "八正道與十善業道翻頁繪本",
    "backPortrait": "‹ 八正道與十善業道導讀",
    "backLandscape": "‹ 回簡介",
    "brand": "SutraZen · 佛法繪本",
    "prev": "上一頁",
    "next": "下一頁",
    "contents": "目錄 ▾",
    "openVerse": "本頁經文",
    "close": "關閉",
    "sourceLink": "查看經典出處",
    "readOriginal": "閱讀原經",
    "backMap": "回修道地圖",
    "hint": "在畫面上左右滑動，也可以使用方向鍵翻頁。",
    "pagePos": "{i} / {n} 頁",
    "overlayAria": "圖中的文字",
    "navigationAria": "繪本翻頁",
    "selectAria": "選擇分鏡",
    "verseAria": "本頁經文，可捲動閱讀",
    "captionAria": "本頁口白，可捲動閱讀",
    "textAria": "本頁文字，可捲動閱讀",
    "restart": "回到第一頁",
    "closeSubtitles": "關閉字幕",
    "openSubtitles": "打開字幕",
    "focusPrefix": "，目前閱讀",
    "originalSuffix": "，原始插畫",
    "panelNames": {
      "tl": "左上格",
      "tr": "右上格",
      "bl": "左下格",
      "br": "右下格"
    }
  },
  "zh-Hans": {
    "docTitle": "八正道与十善业道｜SutraZen 翻页绘本",
    "h1": "八正道与十善业道翻页绘本",
    "backPortrait": "‹ 八正道与十善业道导读",
    "backLandscape": "‹ 回简介",
    "brand": "SutraZen · 佛法绘本",
    "prev": "上一页",
    "next": "下一页",
    "contents": "目录 ▾",
    "openVerse": "本页经文",
    "close": "关闭",
    "sourceLink": "查看经典出处",
    "readOriginal": "阅读原经",
    "backMap": "回修道地图",
    "hint": "在画面上左右滑动，也可以使用方向键翻页。",
    "pagePos": "{i} / {n} 页",
    "overlayAria": "图中的文字",
    "navigationAria": "绘本翻页",
    "selectAria": "选择分镜",
    "verseAria": "本页经文，可卷动阅读",
    "captionAria": "本页口白，可卷动阅读",
    "textAria": "本页文字，可卷动阅读",
    "restart": "回到第一页",
    "closeSubtitles": "关闭字幕",
    "openSubtitles": "打开字幕",
    "focusPrefix": "，目前阅读",
    "originalSuffix": "，原始插画",
    "panelNames": {
      "tl": "左上格",
      "tr": "右上格",
      "bl": "左下格",
      "br": "右下格"
    }
  },
  "en": {
    "docTitle": "The Noble Eightfold Path and Ten Skillful Actions | SutraZen Picture Book",
    "h1": "The Noble Eightfold Path and Ten Skillful Actions Picture Book",
    "backPortrait": "‹ Eightfold Path Guide",
    "backLandscape": "‹ Guide",
    "brand": "SutraZen · Dharma Picture Book",
    "prev": "Prev",
    "next": "Next",
    "contents": "Scenes ▾",
    "openVerse": "Scripture",
    "close": "Close",
    "sourceLink": "Canonical source",
    "readOriginal": "Original Sutta",
    "backMap": "Practice Map",
    "hint": "Swipe left or right, or use arrow keys to turn pages.",
    "pagePos": "{i} / {n} pages",
    "overlayAria": "Labels in the illustration",
    "navigationAria": "Picture book pages",
    "selectAria": "Choose a scene",
    "verseAria": "Scripture for this page; scroll to read",
    "captionAria": "This page’s narration; scroll to read",
    "textAria": "This page’s text; scroll to read",
    "restart": "Read Again",
    "closeSubtitles": "Hide Captions",
    "openSubtitles": "Show Captions",
    "focusPrefix": "; reading panel: ",
    "originalSuffix": "; original illustration",
    "panelNames": {
      "tl": "top left",
      "tr": "top right",
      "bl": "bottom left",
      "br": "bottom right"
    }
  },
  "ja": {
    "docTitle": "八正道と十善業道｜SutraZen 絵本リーダー",
    "h1": "八正道と十善業道 絵本リーダー",
    "backPortrait": "‹ 八正道と十善業道ガイド",
    "backLandscape": "‹ 解説へ",
    "brand": "SutraZen · 仏法絵本",
    "prev": "前へ",
    "next": "次へ",
    "contents": "目次 ▾",
    "openVerse": "本頁の経文",
    "close": "閉じる",
    "sourceLink": "原典・出典を見る",
    "readOriginal": "原典を読む",
    "backMap": "修行マップへ",
    "hint": "左右にスワイプするか、矢印キーでページをめくれます。",
    "pagePos": "{i} / {n} 頁",
    "overlayAria": "絵の中のことば",
    "navigationAria": "絵本のページ送り",
    "selectAria": "場面を選ぶ",
    "verseAria": "本頁の経文。スクロールして読めます。",
    "captionAria": "本頁の語り。スクロールして読めます",
    "textAria": "本頁の文章。スクロールして読めます",
    "restart": "最初から読む",
    "closeSubtitles": "字幕を閉じる",
    "openSubtitles": "字幕を開く",
    "focusPrefix": "、現在のコマ：",
    "originalSuffix": "、原画イラスト",
    "panelNames": {
      "tl": "左上のコマ",
      "tr": "右上のコマ",
      "bl": "左下のコマ",
      "br": "右下のコマ"
    }
  }
};
  const EDITIONS = {
  "zh-Hans": {
    "lang": "zh-Hans",
    "bookTitle": "八正道与十善业道",
    "totalPages": 110,
    "pages": [
      {
        "scene": 1,
        "subtitle": 1,
        "title": "片头｜黑暗中摸索",
        "timeApprox": "00:00–00:08",
        "lines": [
          "在太阳还没出来之前，我们习惯在黑暗中摸索，以为我们所认知的就是真实。"
        ],
        "image": "../../docs/eightfold-path/assets/01-darkness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "",
        "verseLabel": "",
        "source": null
      },
      {
        "scene": 2,
        "subtitle": 1,
        "title": "正见｜看清地图",
        "timeApprox": "00:08–00:14",
        "lines": [
          "阳光洒下，小猫终于看清了手中这张名为「正见」的地图。"
        ],
        "image": "../../docs/eightfold-path/assets/02-right-view.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "如日出前相，谓明相初光。如是比丘正尽苦边、究竟苦边前相者，所谓正见。",
        "verseLabel": "《杂阿含经》第748经〈日出〉（节录）",
        "source": "../#sa748"
      },
      {
        "scene": 2,
        "subtitle": 2,
        "title": "正见｜看清地图",
        "timeApprox": "00:14–00:18",
        "lines": [
          "表面上，这张地图标示著「哪里安全，哪里危险」。"
        ],
        "image": "../../docs/eightfold-path/assets/02-right-view.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正见？谓说有施、有说、有斋，有善行、有恶行，有善恶行果报，有此世、有他世，有父母、有众生生，有阿罗汉善到、善向，有此世、他世自知作证具足住：『我生已尽，梵行已立，所作已作，自知不受后有。』",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 2,
        "subtitle": 3,
        "title": "正见｜看清地图",
        "timeApprox": "00:18–00:24",
        "lines": [
          "它告诉我们：相信布施与善行是有价值的，相信善恶都有回报；"
        ],
        "image": "../../docs/eightfold-path/assets/02-right-view.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正见？谓说有施、有说、有斋，有善行、有恶行，有善恶行果报，有此世、有他世，有父母、有众生生，有阿罗汉善到、善向，有此世、他世自知作证具足住：『我生已尽，梵行已立，所作已作，自知不受后有。』",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 2,
        "subtitle": 4,
        "title": "正见｜看清地图",
        "timeApprox": "00:24–00:30",
        "lines": [
          "相信有前世与来世，相信父母有养育之恩；"
        ],
        "image": "../../docs/eightfold-path/assets/02-right-view.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正见？谓说有施、有说、有斋，有善行、有恶行，有善恶行果报，有此世、有他世，有父母、有众生生，有阿罗汉善到、善向，有此世、他世自知作证具足住：『我生已尽，梵行已立，所作已作，自知不受后有。』",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 2,
        "subtitle": 5,
        "title": "正见｜看清地图",
        "timeApprox": "00:30–00:35",
        "lines": [
          "并且相信，这世上真有修行证悟的阿罗汉，已经彻底超越了轮回的苦。"
        ],
        "image": "../../docs/eightfold-path/assets/02-right-view.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正见？谓说有施、有说、有斋，有善行、有恶行，有善恶行果报，有此世、有他世，有父母、有众生生，有阿罗汉善到、善向，有此世、他世自知作证具足住：『我生已尽，梵行已立，所作已作，自知不受后有。』",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 2,
        "subtitle": 6,
        "title": "正见｜看清地图",
        "timeApprox": "00:35–00:40",
        "lines": [
          "但这还不够，「正见」地图还有更深层的指引。"
        ],
        "image": "../../docs/eightfold-path/assets/02-right-view.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正见是圣、出世间，无漏、不取，正尽苦，转向苦边？谓圣弟子苦苦思惟，集、灭、道道思惟，无漏思惟相应，于法选择，分别推求，觉知黠慧，开觉观察，是名正见是圣、出世间，无漏、不取，正尽苦，转向苦边。",
        "verseLabel": "《杂阿含经》第785经〈邪正〉（节录）",
        "source": "../#sa785"
      },
      {
        "scene": 2,
        "subtitle": 7,
        "title": "正见｜看清地图",
        "timeApprox": "00:40–00:45",
        "lines": [
          "要渡过眼前这条生老病死的「生死之流」，"
        ],
        "image": "../../docs/eightfold-path/assets/02-right-view.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正见是圣、出世间，无漏、不取，正尽苦，转向苦边？谓圣弟子苦苦思惟，集、灭、道道思惟，无漏思惟相应，于法选择，分别推求，觉知黠慧，开觉观察，是名正见是圣、出世间，无漏、不取，正尽苦，转向苦边。",
        "verseLabel": "《杂阿含经》第785经〈邪正〉（节录）",
        "source": "../#sa785"
      },
      {
        "scene": 2,
        "subtitle": 8,
        "title": "正见｜看清地图",
        "timeApprox": "00:45–00:50",
        "lines": [
          "我们需要看透「苦」的真相，以及烦恼止息的路径。"
        ],
        "image": "../../docs/eightfold-path/assets/02-right-view.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正见是圣、出世间，无漏、不取，正尽苦，转向苦边？谓圣弟子苦苦思惟，集、灭、道道思惟，无漏思惟相应，于法选择，分别推求，觉知黠慧，开觉观察，是名正见是圣、出世间，无漏、不取，正尽苦，转向苦边。",
        "verseLabel": "《杂阿含经》第785经〈邪正〉（节录）",
        "source": "../#sa785"
      },
      {
        "scene": 2,
        "subtitle": 9,
        "title": "正见｜看清地图",
        "timeApprox": "00:50–00:54",
        "lines": [
          "只有看懂了这条隐藏的路线，"
        ],
        "image": "../../docs/eightfold-path/assets/02-right-view.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正见是圣、出世间，无漏、不取，正尽苦，转向苦边？谓圣弟子苦苦思惟，集、灭、道道思惟，无漏思惟相应，于法选择，分别推求，觉知黠慧，开觉观察，是名正见是圣、出世间，无漏、不取，正尽苦，转向苦边。",
        "verseLabel": "《杂阿含经》第785经〈邪正〉（节录）",
        "source": "../#sa785"
      },
      {
        "scene": 2,
        "subtitle": 10,
        "title": "正见｜看清地图",
        "timeApprox": "00:54–00:58",
        "lines": [
          "我们才能从不停打转的岸边，真正出发，前往安稳的彼岸。"
        ],
        "image": "../../docs/eightfold-path/assets/02-right-view.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正见是圣、出世间，无漏、不取，正尽苦，转向苦边？谓圣弟子苦苦思惟，集、灭、道道思惟，无漏思惟相应，于法选择，分别推求，觉知黠慧，开觉观察，是名正见是圣、出世间，无漏、不取，正尽苦，转向苦边。",
        "verseLabel": "《杂阿含经》第785经〈邪正〉（节录）",
        "source": "../#sa785"
      },
      {
        "scene": 3,
        "subtitle": 1,
        "title": "正志｜校正罗盘",
        "timeApprox": "00:59–01:04",
        "lines": [
          "有了地图，我们还需要一个不受干扰的罗盘。"
        ],
        "image": "../../docs/eightfold-path/assets/03-right-intention.webp",
        "dimensions": [
          1536,
          864
        ],
        "focusPanel": null,
        "verse": "何等为正志？谓出要志、无恚志、不害志。",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 3,
        "subtitle": 2,
        "title": "正志｜校正罗盘",
        "timeApprox": "01:04–01:09",
        "lines": [
          "过去，我们心里的指针总是疯狂乱转。"
        ],
        "image": "../../docs/eightfold-path/assets/03-right-intention.webp",
        "dimensions": [
          1536,
          864
        ],
        "focusPanel": null,
        "verse": "何等为正志？谓出要志、无恚志、不害志。",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 3,
        "subtitle": 3,
        "title": "正志｜校正罗盘",
        "timeApprox": "01:09–01:17",
        "lines": [
          "一下倒向「贪婪」，想抓取喜欢的；一下偏向「愤怒」，想推开讨厌的。"
        ],
        "image": "../../docs/eightfold-path/assets/03-right-intention.webp",
        "dimensions": [
          1536,
          864
        ],
        "focusPanel": null,
        "verse": "何等为正志？谓出要志、无恚志、不害志。",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 3,
        "subtitle": 4,
        "title": "正志｜校正罗盘",
        "timeApprox": "01:17–01:22",
        "lines": [
          "为了让混乱停下来，小猫想起了佛陀沉重的叮咛："
        ],
        "image": "../../docs/eightfold-path/assets/03-right-intention.webp",
        "dimensions": [
          1536,
          864
        ],
        "focusPanel": null,
        "verse": "我今宁以炽然铁枪以贯其目，不以眼识取于色相，堕三恶趣，长夜受苦。我从今日当正思惟：「观眼无常、有为、心缘生法，若色、眼识、眼触、眼触因缘生受，内觉若苦、若乐、不苦不乐，彼亦无常、有为、心缘生法。",
        "verseLabel": "《杂阿含经》第241经〈烧热〉（节录）",
        "source": "../#sa241"
      },
      {
        "scene": 3,
        "subtitle": 5,
        "title": "正志｜校正罗盘",
        "timeApprox": "01:22–01:29",
        "lines": [
          "「宁可眼睛被烧热的铁枪刺中，也不要被欲望的画面勾走。」"
        ],
        "image": "../../docs/eightfold-path/assets/03-right-intention.webp",
        "dimensions": [
          1536,
          864
        ],
        "focusPanel": null,
        "verse": "我今宁以炽然铁枪以贯其目，不以眼识取于色相，堕三恶趣，长夜受苦。我从今日当正思惟：「观眼无常、有为、心缘生法，若色、眼识、眼触、眼触因缘生受，内觉若苦、若乐、不苦不乐，彼亦无常、有为、心缘生法。",
        "verseLabel": "《杂阿含经》第241经〈烧热〉（节录）",
        "source": "../#sa241"
      },
      {
        "scene": 3,
        "subtitle": 6,
        "title": "正志｜校正罗盘",
        "timeApprox": "01:29–01:35",
        "lines": [
          "抱著这份如铁枪般坚定的决心，小猫终于将指针校正回三个安全的方向："
        ],
        "image": "../../docs/eightfold-path/assets/03-right-intention.webp",
        "dimensions": [
          1536,
          864
        ],
        "focusPanel": null,
        "verse": "何等为正志？谓出要志、无恚志、不害志。",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 3,
        "subtitle": 7,
        "title": "正志｜校正罗盘",
        "timeApprox": "01:35–01:40",
        "lines": [
          "第一是「离欲」，学会松开手，不再执著一定要拥有。"
        ],
        "image": "../../docs/eightfold-path/assets/03-right-intention.webp",
        "dimensions": [
          1536,
          864
        ],
        "focusPanel": null,
        "verse": "何等为正志？谓出要志、无恚志、不害志。",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 3,
        "subtitle": 8,
        "title": "正志｜校正罗盘",
        "timeApprox": "01:40–01:45",
        "lines": [
          "第二是「不生气」，把心里的刺拔掉，不再怀抱敌意。"
        ],
        "image": "../../docs/eightfold-path/assets/03-right-intention.webp",
        "dimensions": [
          1536,
          864
        ],
        "focusPanel": null,
        "verse": "何等为正志？谓出要志、无恚志、不害志。",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 3,
        "subtitle": 9,
        "title": "正志｜校正罗盘",
        "timeApprox": "01:45–01:50",
        "lines": [
          "第三是「不害」，温柔对待每一个生命，不造成伤害。"
        ],
        "image": "../../docs/eightfold-path/assets/03-right-intention.webp",
        "dimensions": [
          1536,
          864
        ],
        "focusPanel": null,
        "verse": "何等为正志？谓出要志、无恚志、不害志。",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 3,
        "subtitle": 10,
        "title": "正志｜校正罗盘",
        "timeApprox": "01:50–01:57",
        "lines": [
          "当指针不再摇摆，我们就能顺著真理的水流，穿越烦恼，直达彼岸。"
        ],
        "image": "../../docs/eightfold-path/assets/03-right-intention.webp",
        "dimensions": [
          1536,
          864
        ],
        "focusPanel": null,
        "verse": "何等为正志？谓出要志、无恚志、不害志。",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 4,
        "subtitle": 1,
        "title": "反例｜恶行使心不安",
        "timeApprox": "01:57–02:04",
        "lines": [
          "但是，森林里总是充满诱惑。有时候，我们为了求快，"
        ],
        "image": "../../docs/eightfold-path/assets/04-unwholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tl",
        "verse": "世尊答曰：「阿难！持戒者，令不悔义。阿难！若有持戒者，便得不悔。」复问：「世尊！不悔为何义？」世尊答曰：「阿难！不悔者，令欢悦义。阿难！若有不悔者，便得欢悦。」复问：「世尊！欢悦为何义？」世尊答曰：「阿难！欢悦者，令喜义。阿难！若有欢悦者，便得喜。」复问：「世尊！喜为何义？」世尊答曰：「阿难！喜者，令止义。阿难！若有喜者，便得止身。」复问：「世尊！止为何义？」世尊答曰：「阿难！止者，令乐义。阿难！若有止者，便得觉乐。」复问：「世尊！乐为何义？」世尊答曰：「阿难！乐者，令定义。阿难！若有乐者，便得定心。」复问：「世尊！定为何义？」世尊答曰：「阿难！定者，令见如实、知如真义。阿难！若有定者，便得见如实、知如真。」复问：「世尊！见如实、知如真为何义？」世尊答曰：「阿难！见如实、知如真者，令厌义。阿难！若有见如实、知如真者，便得厌。」复问：「世尊！厌为何义？」世尊答曰：「阿难！厌者，令无欲义。阿难！若有厌者，便得无欲。」复问：「世尊！无欲为何义？」世尊答曰：「阿难！无欲者，令解脱义。阿难！若有无欲者，便得解脱一切婬、怒、痴。是为，阿难！因持戒便得不悔，因不悔便得欢悦，因欢悦便得喜，因喜便得止，因止便得乐，因乐便得定。",
        "verseLabel": "《中阿含经》第42经〈何义经〉（节录）",
        "source": "../#ma42"
      },
      {
        "scene": 4,
        "subtitle": 2,
        "title": "反例｜恶行使心不安",
        "timeApprox": "02:04–02:09",
        "lines": [
          "会想：「稍微违规一下应该没关系？」"
        ],
        "image": "../../docs/eightfold-path/assets/04-unwholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tl",
        "verse": "世尊答曰：「阿难！持戒者，令不悔义。阿难！若有持戒者，便得不悔。」复问：「世尊！不悔为何义？」世尊答曰：「阿难！不悔者，令欢悦义。阿难！若有不悔者，便得欢悦。」复问：「世尊！欢悦为何义？」世尊答曰：「阿难！欢悦者，令喜义。阿难！若有欢悦者，便得喜。」复问：「世尊！喜为何义？」世尊答曰：「阿难！喜者，令止义。阿难！若有喜者，便得止身。」复问：「世尊！止为何义？」世尊答曰：「阿难！止者，令乐义。阿难！若有止者，便得觉乐。」复问：「世尊！乐为何义？」世尊答曰：「阿难！乐者，令定义。阿难！若有乐者，便得定心。」复问：「世尊！定为何义？」世尊答曰：「阿难！定者，令见如实、知如真义。阿难！若有定者，便得见如实、知如真。」复问：「世尊！见如实、知如真为何义？」世尊答曰：「阿难！见如实、知如真者，令厌义。阿难！若有见如实、知如真者，便得厌。」复问：「世尊！厌为何义？」世尊答曰：「阿难！厌者，令无欲义。阿难！若有厌者，便得无欲。」复问：「世尊！无欲为何义？」世尊答曰：「阿难！无欲者，令解脱义。阿难！若有无欲者，便得解脱一切婬、怒、痴。是为，阿难！因持戒便得不悔，因不悔便得欢悦，因欢悦便得喜，因喜便得止，因止便得乐，因乐便得定。",
        "verseLabel": "《中阿含经》第42经〈何义经〉（节录）",
        "source": "../#ma42"
      },
      {
        "scene": 4,
        "subtitle": 3,
        "title": "反例｜恶行使心不安",
        "timeApprox": "02:09–02:15",
        "lines": [
          "于是，小猫偷偷砍了不该砍的树，却意外摔碎了无辜的鸟蛋。"
        ],
        "image": "../../docs/eightfold-path/assets/04-unwholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tr",
        "verse": "世尊答曰：「阿难！持戒者，令不悔义。阿难！若有持戒者，便得不悔。」复问：「世尊！不悔为何义？」世尊答曰：「阿难！不悔者，令欢悦义。阿难！若有不悔者，便得欢悦。」复问：「世尊！欢悦为何义？」世尊答曰：「阿难！欢悦者，令喜义。阿难！若有欢悦者，便得喜。」复问：「世尊！喜为何义？」世尊答曰：「阿难！喜者，令止义。阿难！若有喜者，便得止身。」复问：「世尊！止为何义？」世尊答曰：「阿难！止者，令乐义。阿难！若有止者，便得觉乐。」复问：「世尊！乐为何义？」世尊答曰：「阿难！乐者，令定义。阿难！若有乐者，便得定心。」复问：「世尊！定为何义？」世尊答曰：「阿难！定者，令见如实、知如真义。阿难！若有定者，便得见如实、知如真。」复问：「世尊！见如实、知如真为何义？」世尊答曰：「阿难！见如实、知如真者，令厌义。阿难！若有见如实、知如真者，便得厌。」复问：「世尊！厌为何义？」世尊答曰：「阿难！厌者，令无欲义。阿难！若有厌者，便得无欲。」复问：「世尊！无欲为何义？」世尊答曰：「阿难！无欲者，令解脱义。阿难！若有无欲者，便得解脱一切婬、怒、痴。是为，阿难！因持戒便得不悔，因不悔便得欢悦，因欢悦便得喜，因喜便得止，因止便得乐，因乐便得定。",
        "verseLabel": "《中阿含经》第42经〈何义经〉（节录）",
        "source": "../#ma42"
      },
      {
        "scene": 4,
        "subtitle": 4,
        "title": "反例｜恶行使心不安",
        "timeApprox": "02:15–02:21",
        "lines": [
          "当守护者来问话时，为了保护自己，小猫把斧头藏在背后，说了谎话。"
        ],
        "image": "../../docs/eightfold-path/assets/04-unwholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "bl",
        "verse": "世尊答曰：「阿难！持戒者，令不悔义。阿难！若有持戒者，便得不悔。」复问：「世尊！不悔为何义？」世尊答曰：「阿难！不悔者，令欢悦义。阿难！若有不悔者，便得欢悦。」复问：「世尊！欢悦为何义？」世尊答曰：「阿难！欢悦者，令喜义。阿难！若有欢悦者，便得喜。」复问：「世尊！喜为何义？」世尊答曰：「阿难！喜者，令止义。阿难！若有喜者，便得止身。」复问：「世尊！止为何义？」世尊答曰：「阿难！止者，令乐义。阿难！若有止者，便得觉乐。」复问：「世尊！乐为何义？」世尊答曰：「阿难！乐者，令定义。阿难！若有乐者，便得定心。」复问：「世尊！定为何义？」世尊答曰：「阿难！定者，令见如实、知如真义。阿难！若有定者，便得见如实、知如真。」复问：「世尊！见如实、知如真为何义？」世尊答曰：「阿难！见如实、知如真者，令厌义。阿难！若有见如实、知如真者，便得厌。」复问：「世尊！厌为何义？」世尊答曰：「阿难！厌者，令无欲义。阿难！若有厌者，便得无欲。」复问：「世尊！无欲为何义？」世尊答曰：「阿难！无欲者，令解脱义。阿难！若有无欲者，便得解脱一切婬、怒、痴。是为，阿难！因持戒便得不悔，因不悔便得欢悦，因欢悦便得喜，因喜便得止，因止便得乐，因乐便得定。",
        "verseLabel": "《中阿含经》第42经〈何义经〉（节录）",
        "source": "../#ma42"
      },
      {
        "scene": 4,
        "subtitle": 5,
        "title": "反例｜恶行使心不安",
        "timeApprox": "02:21–02:27",
        "lines": [
          "虽然木筏好像很快就造好了，但当晚，小猫却睡不著了。"
        ],
        "image": "../../docs/eightfold-path/assets/04-unwholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "br",
        "verse": "世尊答曰：「阿难！持戒者，令不悔义。阿难！若有持戒者，便得不悔。」复问：「世尊！不悔为何义？」世尊答曰：「阿难！不悔者，令欢悦义。阿难！若有不悔者，便得欢悦。」复问：「世尊！欢悦为何义？」世尊答曰：「阿难！欢悦者，令喜义。阿难！若有欢悦者，便得喜。」复问：「世尊！喜为何义？」世尊答曰：「阿难！喜者，令止义。阿难！若有喜者，便得止身。」复问：「世尊！止为何义？」世尊答曰：「阿难！止者，令乐义。阿难！若有止者，便得觉乐。」复问：「世尊！乐为何义？」世尊答曰：「阿难！乐者，令定义。阿难！若有乐者，便得定心。」复问：「世尊！定为何义？」世尊答曰：「阿难！定者，令见如实、知如真义。阿难！若有定者，便得见如实、知如真。」复问：「世尊！见如实、知如真为何义？」世尊答曰：「阿难！见如实、知如真者，令厌义。阿难！若有见如实、知如真者，便得厌。」复问：「世尊！厌为何义？」世尊答曰：「阿难！厌者，令无欲义。阿难！若有厌者，便得无欲。」复问：「世尊！无欲为何义？」世尊答曰：「阿难！无欲者，令解脱义。阿难！若有无欲者，便得解脱一切婬、怒、痴。是为，阿难！因持戒便得不悔，因不悔便得欢悦，因欢悦便得喜，因喜便得止，因止便得乐，因乐便得定。",
        "verseLabel": "《中阿含经》第42经〈何义经〉（节录）",
        "source": "../#ma42"
      },
      {
        "scene": 4,
        "subtitle": 6,
        "title": "反例｜恶行使心不安",
        "timeApprox": "02:27–02:34",
        "lines": [
          "破碎的蛋、说谎的恐惧，变成了恶梦，在心里吵个不停。"
        ],
        "image": "../../docs/eightfold-path/assets/04-unwholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "br",
        "verse": "世尊答曰：「阿难！持戒者，令不悔义。阿难！若有持戒者，便得不悔。」复问：「世尊！不悔为何义？」世尊答曰：「阿难！不悔者，令欢悦义。阿难！若有不悔者，便得欢悦。」复问：「世尊！欢悦为何义？」世尊答曰：「阿难！欢悦者，令喜义。阿难！若有欢悦者，便得喜。」复问：「世尊！喜为何义？」世尊答曰：「阿难！喜者，令止义。阿难！若有喜者，便得止身。」复问：「世尊！止为何义？」世尊答曰：「阿难！止者，令乐义。阿难！若有止者，便得觉乐。」复问：「世尊！乐为何义？」世尊答曰：「阿难！乐者，令定义。阿难！若有乐者，便得定心。」复问：「世尊！定为何义？」世尊答曰：「阿难！定者，令见如实、知如真义。阿难！若有定者，便得见如实、知如真。」复问：「世尊！见如实、知如真为何义？」世尊答曰：「阿难！见如实、知如真者，令厌义。阿难！若有见如实、知如真者，便得厌。」复问：「世尊！厌为何义？」世尊答曰：「阿难！厌者，令无欲义。阿难！若有厌者，便得无欲。」复问：「世尊！无欲为何义？」世尊答曰：「阿难！无欲者，令解脱义。阿难！若有无欲者，便得解脱一切婬、怒、痴。是为，阿难！因持戒便得不悔，因不悔便得欢悦，因欢悦便得喜，因喜便得止，因止便得乐，因乐便得定。",
        "verseLabel": "《中阿含经》第42经〈何义经〉（节录）",
        "source": "../#ma42"
      },
      {
        "scene": 4,
        "subtitle": 7,
        "title": "反例｜恶行使心不安",
        "timeApprox": "02:34–02:40",
        "lines": [
          "佛陀说：我们之所以要守规矩，不是为了讨好谁，而是为了「没有后悔」。"
        ],
        "image": "../../docs/eightfold-path/assets/04-unwholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "br",
        "verse": "世尊答曰：「阿难！持戒者，令不悔义。阿难！若有持戒者，便得不悔。」复问：「世尊！不悔为何义？」世尊答曰：「阿难！不悔者，令欢悦义。阿难！若有不悔者，便得欢悦。」复问：「世尊！欢悦为何义？」世尊答曰：「阿难！欢悦者，令喜义。阿难！若有欢悦者，便得喜。」复问：「世尊！喜为何义？」世尊答曰：「阿难！喜者，令止义。阿难！若有喜者，便得止身。」复问：「世尊！止为何义？」世尊答曰：「阿难！止者，令乐义。阿难！若有止者，便得觉乐。」复问：「世尊！乐为何义？」世尊答曰：「阿难！乐者，令定义。阿难！若有乐者，便得定心。」复问：「世尊！定为何义？」世尊答曰：「阿难！定者，令见如实、知如真义。阿难！若有定者，便得见如实、知如真。」复问：「世尊！见如实、知如真为何义？」世尊答曰：「阿难！见如实、知如真者，令厌义。阿难！若有见如实、知如真者，便得厌。」复问：「世尊！厌为何义？」世尊答曰：「阿难！厌者，令无欲义。阿难！若有厌者，便得无欲。」复问：「世尊！无欲为何义？」世尊答曰：「阿难！无欲者，令解脱义。阿难！若有无欲者，便得解脱一切婬、怒、痴。是为，阿难！因持戒便得不悔，因不悔便得欢悦，因欢悦便得喜，因喜便得止，因止便得乐，因乐便得定。",
        "verseLabel": "《中阿含经》第42经〈何义经〉（节录）",
        "source": "../#ma42"
      },
      {
        "scene": 4,
        "subtitle": 8,
        "title": "反例｜恶行使心不安",
        "timeApprox": "02:40–02:45",
        "lines": [
          "一旦心里有了疙瘩，快乐就进不来，心也静不下来。"
        ],
        "image": "../../docs/eightfold-path/assets/04-unwholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "br",
        "verse": "世尊答曰：「阿难！持戒者，令不悔义。阿难！若有持戒者，便得不悔。」复问：「世尊！不悔为何义？」世尊答曰：「阿难！不悔者，令欢悦义。阿难！若有不悔者，便得欢悦。」复问：「世尊！欢悦为何义？」世尊答曰：「阿难！欢悦者，令喜义。阿难！若有欢悦者，便得喜。」复问：「世尊！喜为何义？」世尊答曰：「阿难！喜者，令止义。阿难！若有喜者，便得止身。」复问：「世尊！止为何义？」世尊答曰：「阿难！止者，令乐义。阿难！若有止者，便得觉乐。」复问：「世尊！乐为何义？」世尊答曰：「阿难！乐者，令定义。阿难！若有乐者，便得定心。」复问：「世尊！定为何义？」世尊答曰：「阿难！定者，令见如实、知如真义。阿难！若有定者，便得见如实、知如真。」复问：「世尊！见如实、知如真为何义？」世尊答曰：「阿难！见如实、知如真者，令厌义。阿难！若有见如实、知如真者，便得厌。」复问：「世尊！厌为何义？」世尊答曰：「阿难！厌者，令无欲义。阿难！若有厌者，便得无欲。」复问：「世尊！无欲为何义？」世尊答曰：「阿难！无欲者，令解脱义。阿难！若有无欲者，便得解脱一切婬、怒、痴。是为，阿难！因持戒便得不悔，因不悔便得欢悦，因欢悦便得喜，因喜便得止，因止便得乐，因乐便得定。",
        "verseLabel": "《中阿含经》第42经〈何义经〉（节录）",
        "source": "../#ma42"
      },
      {
        "scene": 4,
        "subtitle": 9,
        "title": "反例｜恶行使心不安",
        "timeApprox": "02:45–02:50",
        "lines": [
          "漏水的船，是无法在风浪中保持稳定的。"
        ],
        "image": "../../docs/eightfold-path/assets/04-unwholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "br",
        "verse": "世尊答曰：「阿难！持戒者，令不悔义。阿难！若有持戒者，便得不悔。」复问：「世尊！不悔为何义？」世尊答曰：「阿难！不悔者，令欢悦义。阿难！若有不悔者，便得欢悦。」复问：「世尊！欢悦为何义？」世尊答曰：「阿难！欢悦者，令喜义。阿难！若有欢悦者，便得喜。」复问：「世尊！喜为何义？」世尊答曰：「阿难！喜者，令止义。阿难！若有喜者，便得止身。」复问：「世尊！止为何义？」世尊答曰：「阿难！止者，令乐义。阿难！若有止者，便得觉乐。」复问：「世尊！乐为何义？」世尊答曰：「阿难！乐者，令定义。阿难！若有乐者，便得定心。」复问：「世尊！定为何义？」世尊答曰：「阿难！定者，令见如实、知如真义。阿难！若有定者，便得见如实、知如真。」复问：「世尊！见如实、知如真为何义？」世尊答曰：「阿难！见如实、知如真者，令厌义。阿难！若有见如实、知如真者，便得厌。」复问：「世尊！厌为何义？」世尊答曰：「阿难！厌者，令无欲义。阿难！若有厌者，便得无欲。」复问：「世尊！无欲为何义？」世尊答曰：「阿难！无欲者，令解脱义。阿难！若有无欲者，便得解脱一切婬、怒、痴。是为，阿难！因持戒便得不悔，因不悔便得欢悦，因欢悦便得喜，因喜便得止，因止便得乐，因乐便得定。",
        "verseLabel": "《中阿含经》第42经〈何义经〉（节录）",
        "source": "../#ma42"
      },
      {
        "scene": 4,
        "subtitle": 10,
        "title": "反例｜恶行使心不安",
        "timeApprox": "02:50–02:55",
        "lines": [
          "这就是为什么，想要前往彼岸，我们必须先修补这些行为的破洞。"
        ],
        "image": "../../docs/eightfold-path/assets/04-unwholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "br",
        "verse": "世尊答曰：「阿难！持戒者，令不悔义。阿难！若有持戒者，便得不悔。」复问：「世尊！不悔为何义？」世尊答曰：「阿难！不悔者，令欢悦义。阿难！若有不悔者，便得欢悦。」复问：「世尊！欢悦为何义？」世尊答曰：「阿难！欢悦者，令喜义。阿难！若有欢悦者，便得喜。」复问：「世尊！喜为何义？」世尊答曰：「阿难！喜者，令止义。阿难！若有喜者，便得止身。」复问：「世尊！止为何义？」世尊答曰：「阿难！止者，令乐义。阿难！若有止者，便得觉乐。」复问：「世尊！乐为何义？」世尊答曰：「阿难！乐者，令定义。阿难！若有乐者，便得定心。」复问：「世尊！定为何义？」世尊答曰：「阿难！定者，令见如实、知如真义。阿难！若有定者，便得见如实、知如真。」复问：「世尊！见如实、知如真为何义？」世尊答曰：「阿难！见如实、知如真者，令厌义。阿难！若有见如实、知如真者，便得厌。」复问：「世尊！厌为何义？」世尊答曰：「阿难！厌者，令无欲义。阿难！若有厌者，便得无欲。」复问：「世尊！无欲为何义？」世尊答曰：「阿难！无欲者，令解脱义。阿难！若有无欲者，便得解脱一切婬、怒、痴。是为，阿难！因持戒便得不悔，因不悔便得欢悦，因欢悦便得喜，因喜便得止，因止便得乐，因乐便得定。",
        "verseLabel": "《中阿含经》第42经〈何义经〉（节录）",
        "source": "../#ma42"
      },
      {
        "scene": 5,
        "subtitle": 1,
        "title": "正语｜惭愧与诚实",
        "timeApprox": "02:55–03:04",
        "lines": [
          "当太阳升起，光线照进了心里，小猫看见了昨晚做的恶梦，感到一阵惭愧。"
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tl",
        "verse": "若起明为前相，生诸善法。时，惭愧随生，惭愧生已，能生正见，正见生已，起正志、正语、正业、正命、正方便、正念、正定，次第而起。",
        "verseLabel": "《杂阿含经》第749经〈无明〉（节录）",
        "source": "../#sa749"
      },
      {
        "scene": 5,
        "subtitle": 2,
        "title": "正语｜惭愧与诚实",
        "timeApprox": "03:04–03:13",
        "lines": [
          "这份羞耻心像是一场及时雨，洗去了贪婪的冲动。于是，小猫决定重新开始。"
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tl",
        "verse": "若起明为前相，生诸善法。时，惭愧随生，惭愧生已，能生正见，正见生已，起正志、正语、正业、正命、正方便、正念、正定，次第而起。",
        "verseLabel": "《杂阿含经》第749经〈无明〉（节录）",
        "source": "../#sa749"
      },
      {
        "scene": 5,
        "subtitle": 3,
        "title": "正语｜惭愧与诚实",
        "timeApprox": "03:13–03:20",
        "lines": [
          "他鼓起勇气，走向黑熊守护者，深深鞠躬说：「对不起，昨天是我说谎了。」"
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tl",
        "verse": "何等为正语？谓离妄语、离两舌、离恶口、离绮语。",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 5,
        "subtitle": 4,
        "title": "正语｜惭愧与诚实",
        "timeApprox": "03:20–03:25",
        "lines": [
          "这是「正语」中的不妄语，诚实让心里的石头放下了。"
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tl",
        "verse": "何等为正语？谓离妄语、离两舌、离恶口、离绮语。",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 5,
        "subtitle": 5,
        "title": "正语｜惭愧与诚实",
        "timeApprox": "03:25–03:32",
        "lines": [
          "小猫终于明白，语言是用来连结彼此的桥梁，而不是伤害的武器。"
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tl",
        "verse": "离于妄语，审谛实说，远离两舌，不传此向彼，传彼向此，共相破坏，离者令和，和者随喜，远离恶口，不刚强，多人乐其所说。离于坏语，谛说、时说、实说、义说、法说、见说。",
        "verseLabel": "《杂阿含经》第1039经〈淳陀〉（节录）",
        "source": "../#sa1039"
      },
      {
        "scene": 5,
        "subtitle": 6,
        "title": "正语｜惭愧与诚实",
        "timeApprox": "03:32–03:39",
        "lines": [
          "因此，他在心里许下了四个约定：不妄语，不说谎话欺骗别人；"
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tl",
        "verse": "离于妄语，审谛实说，远离两舌，不传此向彼，传彼向此，共相破坏，离者令和，和者随喜，远离恶口，不刚强，多人乐其所说。离于坏语，谛说、时说、实说、义说、法说、见说。",
        "verseLabel": "《杂阿含经》第1039经〈淳陀〉（节录）",
        "source": "../#sa1039"
      },
      {
        "scene": 5,
        "subtitle": 7,
        "title": "正语｜惭愧与诚实",
        "timeApprox": "03:39–03:45",
        "lines": [
          "不两舌，不说坏话挑拨感情；不恶口，不说粗话刺伤人心；"
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tl",
        "verse": "离于妄语，审谛实说，远离两舌，不传此向彼，传彼向此，共相破坏，离者令和，和者随喜，远离恶口，不刚强，多人乐其所说。离于坏语，谛说、时说、实说、义说、法说、见说。",
        "verseLabel": "《杂阿含经》第1039经〈淳陀〉（节录）",
        "source": "../#sa1039"
      },
      {
        "scene": 5,
        "subtitle": 8,
        "title": "正语｜惭愧与诚实",
        "timeApprox": "03:45–03:53",
        "lines": [
          "不绮语，不说没有意义的废话浪费时间。只说温暖、真实且有用的话。"
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tl",
        "verse": "离于妄语，审谛实说，远离两舌，不传此向彼，传彼向此，共相破坏，离者令和，和者随喜，远离恶口，不刚强，多人乐其所说。离于坏语，谛说、时说、实说、义说、法说、见说。",
        "verseLabel": "《杂阿含经》第1039经〈淳陀〉（节录）",
        "source": "../#sa1039"
      },
      {
        "scene": 6,
        "subtitle": 1,
        "title": "正业｜不偷盗、不杀生与无悔",
        "timeApprox": "03:53–04:00",
        "lines": [
          "接著，他回到河边。这一次，他不再砍树。只捡拾地上允许取用的漂流木，"
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tr",
        "verse": "谓有人不杀生，离杀生，舍刀杖，惭愧，悲念一切众生。不偷盗，远离偷盗，与者取，不与不取，净心不贪。",
        "verseLabel": "《杂阿含经》第1039经〈淳陀〉（节录）",
        "source": "../#sa1039"
      },
      {
        "scene": 6,
        "subtitle": 2,
        "title": "正业｜不偷盗、不杀生与无悔",
        "timeApprox": "04:00–04:06",
        "lines": [
          "尊重森林的给予。这是正业中的「不偷盗」。"
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tr",
        "verse": "谓有人不杀生，离杀生，舍刀杖，惭愧，悲念一切众生。不偷盗，远离偷盗，与者取，不与不取，净心不贪。",
        "verseLabel": "《杂阿含经》第1039经〈淳陀〉（节录）",
        "source": "../#sa1039"
      },
      {
        "scene": 6,
        "subtitle": 3,
        "title": "正业｜不偷盗、不杀生与无悔",
        "timeApprox": "04:06–04:13",
        "lines": [
          "当他发现木头上有只小虫时，他轻轻地把虫移到安全的草地上。"
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "bl",
        "verse": "谓有人不杀生，离杀生，舍刀杖，惭愧，悲念一切众生。不偷盗，远离偷盗，与者取，不与不取，净心不贪。",
        "verseLabel": "《杂阿含经》第1039经〈淳陀〉（节录）",
        "source": "../#sa1039"
      },
      {
        "scene": 6,
        "subtitle": 4,
        "title": "正业｜不偷盗、不杀生与无悔",
        "timeApprox": "04:13–04:18",
        "lines": [
          "这是正业中的「不杀生」，也是对生命的温柔。"
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "bl",
        "verse": "谓有人不杀生，离杀生，舍刀杖，惭愧，悲念一切众生。不偷盗，远离偷盗，与者取，不与不取，净心不贪。",
        "verseLabel": "《杂阿含经》第1039经〈淳陀〉（节录）",
        "source": "../#sa1039"
      },
      {
        "scene": 6,
        "subtitle": 5,
        "title": "正业｜不偷盗、不杀生与无悔",
        "timeApprox": "04:18–04:25",
        "lines": [
          "那一天晚上，小猫躺在修好的木筏上，睡得好香好甜。没有恶梦。"
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "br",
        "verse": "世尊答曰：「阿难！持戒者，令不悔义。阿难！若有持戒者，便得不悔。」复问：「世尊！不悔为何义？」世尊答曰：「阿难！不悔者，令欢悦义。阿难！若有不悔者，便得欢悦。」复问：「世尊！欢悦为何义？」世尊答曰：「阿难！欢悦者，令喜义。阿难！若有欢悦者，便得喜。」复问：「世尊！喜为何义？」世尊答曰：「阿难！喜者，令止义。阿难！若有喜者，便得止身。」复问：「世尊！止为何义？」世尊答曰：「阿难！止者，令乐义。阿难！若有止者，便得觉乐。」复问：「世尊！乐为何义？」世尊答曰：「阿难！乐者，令定义。阿难！若有乐者，便得定心。」复问：「世尊！定为何义？」世尊答曰：「阿难！定者，令见如实、知如真义。阿难！若有定者，便得见如实、知如真。」复问：「世尊！见如实、知如真为何义？」世尊答曰：「阿难！见如实、知如真者，令厌义。阿难！若有见如实、知如真者，便得厌。」复问：「世尊！厌为何义？」世尊答曰：「阿难！厌者，令无欲义。阿难！若有厌者，便得无欲。」复问：「世尊！无欲为何义？」世尊答曰：「阿难！无欲者，令解脱义。阿难！若有无欲者，便得解脱一切婬、怒、痴。是为，阿难！因持戒便得不悔，因不悔便得欢悦，因欢悦便得喜，因喜便得止，因止便得乐，因乐便得定。",
        "verseLabel": "《中阿含经》第42经〈何义经〉（节录）",
        "source": "../#ma42"
      },
      {
        "scene": 6,
        "subtitle": 6,
        "title": "正业｜不偷盗、不杀生与无悔",
        "timeApprox": "04:25–04:29",
        "lines": [
          "佛陀告诉伽蓝人一个秘密：做好事，不是为了讨好神，"
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "br",
        "verse": "如是，伽蓝！多闻圣弟子心无结无怨，无恚无诤，便得四安隐住处。",
        "verseLabel": "《中阿含经》第16经〈伽蓝经〉（节录）",
        "source": "../#ma16"
      },
      {
        "scene": 6,
        "subtitle": 7,
        "title": "正业｜不偷盗、不杀生与无悔",
        "timeApprox": "04:29–04:35",
        "lines": [
          "而是为了现在就活得安心。因为行为干净了，心就不会后悔。"
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "br",
        "verse": "如是，伽蓝！多闻圣弟子心无结无怨，无恚无诤，便得四安隐住处。",
        "verseLabel": "《中阿含经》第16经〈伽蓝经〉（节录）",
        "source": "../#ma16"
      },
      {
        "scene": 6,
        "subtitle": 8,
        "title": "正业｜不偷盗、不杀生与无悔",
        "timeApprox": "04:35–04:42",
        "lines": [
          "名为「无悔」的木筏，才能载著我们，平稳地航向安静的水域。"
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "br",
        "verse": "世尊答曰：「阿难！持戒者，令不悔义。阿难！若有持戒者，便得不悔。」复问：「世尊！不悔为何义？」世尊答曰：「阿难！不悔者，令欢悦义。阿难！若有不悔者，便得欢悦。」复问：「世尊！欢悦为何义？」世尊答曰：「阿难！欢悦者，令喜义。阿难！若有欢悦者，便得喜。」复问：「世尊！喜为何义？」世尊答曰：「阿难！喜者，令止义。阿难！若有喜者，便得止身。」复问：「世尊！止为何义？」世尊答曰：「阿难！止者，令乐义。阿难！若有止者，便得觉乐。」复问：「世尊！乐为何义？」世尊答曰：「阿难！乐者，令定义。阿难！若有乐者，便得定心。」复问：「世尊！定为何义？」世尊答曰：「阿难！定者，令见如实、知如真义。阿难！若有定者，便得见如实、知如真。」复问：「世尊！见如实、知如真为何义？」世尊答曰：「阿难！见如实、知如真者，令厌义。阿难！若有见如实、知如真者，便得厌。」复问：「世尊！厌为何义？」世尊答曰：「阿难！厌者，令无欲义。阿难！若有厌者，便得无欲。」复问：「世尊！无欲为何义？」世尊答曰：「阿难！无欲者，令解脱义。阿难！若有无欲者，便得解脱一切婬、怒、痴。是为，阿难！因持戒便得不悔，因不悔便得欢悦，因欢悦便得喜，因喜便得止，因止便得乐，因乐便得定。",
        "verseLabel": "《中阿含经》第42经〈何义经〉（节录）",
        "source": "../#ma42"
      },
      {
        "scene": 7,
        "subtitle": 1,
        "title": "正业｜不邪淫",
        "timeApprox": "04:42–04:49",
        "lines": [
          "同时，小猫学会了尊重界线。看见森林里其他动物的伴侣与家庭，"
        ],
        "image": "../../docs/eightfold-path/assets/07-right-action-swans.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正业？谓离杀、盗、婬。",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 7,
        "subtitle": 2,
        "title": "正业｜不邪淫",
        "timeApprox": "04:49–04:55",
        "lines": [
          "他只是静静经过，绝不随意干扰。这是正业中的「不邪淫」。"
        ],
        "image": "../../docs/eightfold-path/assets/07-right-action-swans.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正业？谓离杀、盗、婬。",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 7,
        "subtitle": 3,
        "title": "正业｜不邪淫",
        "timeApprox": "04:55–05:00",
        "lines": [
          "守护他人的承诺与亲密关系，就是守护自己内心的纯净。"
        ],
        "image": "../../docs/eightfold-path/assets/07-right-action-swans.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正业？谓离杀、盗、婬。",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 8,
        "subtitle": 1,
        "title": "正命｜清净的生活所需",
        "timeApprox": "05:00–05:07",
        "lines": [
          "木筏造好了，但渡河的旅程还很长，小猫需要维持体力。"
        ],
        "image": "../../docs/eightfold-path/assets/08-right-livelihood.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正命？谓如法求衣服、饮食、卧具、汤药，非不如法。",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 8,
        "subtitle": 2,
        "title": "正命｜清净的生活所需",
        "timeApprox": "05:07–05:12",
        "lines": [
          "这就是「正命」，选择一种清净的生存方式。"
        ],
        "image": "../../docs/eightfold-path/assets/08-right-livelihood.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正命？谓如法求衣服、饮食、卧具、汤药，非不如法。",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 8,
        "subtitle": 3,
        "title": "正命｜清净的生活所需",
        "timeApprox": "05:12–05:18",
        "lines": [
          "在这个森林里，有些动物为了食物会去设陷阱、去抢夺。"
        ],
        "image": "../../docs/eightfold-path/assets/08-right-livelihood.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正命？谓如法求衣服、饮食、卧具、汤药，非不如法。",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 8,
        "subtitle": 4,
        "title": "正命｜清净的生活所需",
        "timeApprox": "05:18–05:24",
        "lines": [
          "但小猫记得地图上的指引：「吃下不干净的食物，身体会生病；"
        ],
        "image": "../../docs/eightfold-path/assets/08-right-livelihood.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正命？谓如法求衣服、饮食、卧具、汤药，非不如法。",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 8,
        "subtitle": 5,
        "title": "正命｜清净的生活所需",
        "timeApprox": "05:24–05:28",
        "lines": [
          "用伤害换来的粮食，心灵会沉重。」"
        ],
        "image": "../../docs/eightfold-path/assets/08-right-livelihood.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正命？谓如法求衣服、饮食、卧具、汤药，非不如法。",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 8,
        "subtitle": 6,
        "title": "正命｜清净的生活所需",
        "timeApprox": "05:28–05:34",
        "lines": [
          "于是，他用诚实的劳动，换取刚好足够的果实与药草。"
        ],
        "image": "../../docs/eightfold-path/assets/08-right-livelihood.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正命？谓如法求衣服、饮食、卧具、汤药，非不如法。",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 8,
        "subtitle": 7,
        "title": "正命｜清净的生活所需",
        "timeApprox": "05:34–05:38",
        "lines": [
          "他不贪心，也不囤积多余的财宝。"
        ],
        "image": "../../docs/eightfold-path/assets/08-right-livelihood.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正命？谓如法求衣服、饮食、卧具、汤药，非不如法。",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 8,
        "subtitle": 8,
        "title": "正命｜清净的生活所需",
        "timeApprox": "05:38–05:42",
        "lines": [
          "佛陀说：「如法地获取生活所需，守住欲望的界线。」"
        ],
        "image": "../../docs/eightfold-path/assets/08-right-livelihood.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正命？谓如法求衣服、饮食、卧具、汤药，非不如法。",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 8,
        "subtitle": 9,
        "title": "正命｜清净的生活所需",
        "timeApprox": "05:42–05:49",
        "lines": [
          "只有行囊是轻盈且干净的，我们才能在前往彼岸的风浪中，保持平衡，不会沉没。"
        ],
        "image": "../../docs/eightfold-path/assets/08-right-livelihood.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正命？谓如法求衣服、饮食、卧具、汤药，非不如法。",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 9,
        "subtitle": 1,
        "title": "正方便／正精进｜逆流划桨",
        "timeApprox": "05:49–05:55",
        "lines": [
          "木筏终于下水了，但小猫发现，河流的水流比想像中更急。"
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正方便？谓欲、精进、方便、出离、勤竞、堪能常行不退。",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 9,
        "subtitle": 2,
        "title": "正方便／正精进｜逆流划桨",
        "timeApprox": "05:55–06:01",
        "lines": [
          "这条名为「轮回」的大河，总是想把我们冲回下游，"
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正方便？谓欲、精进、方便、出离、勤竞、堪能常行不退。",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 9,
        "subtitle": 3,
        "title": "正方便／正精进｜逆流划桨",
        "timeApprox": "06:01–06:05",
        "lines": [
          "冲回那个充满贪爱与黑暗的老地方。"
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正方便？谓欲、精进、方便、出离、勤竞、堪能常行不退。",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 9,
        "subtitle": 4,
        "title": "正方便／正精进｜逆流划桨",
        "timeApprox": "06:05–06:10",
        "lines": [
          "这时候，我们需要「正方便」，也就是正确的努力。"
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正方便？谓欲、精进、方便、出离、勤竞、堪能常行不退。",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 9,
        "subtitle": 5,
        "title": "正方便／正精进｜逆流划桨",
        "timeApprox": "06:10–06:15",
        "lines": [
          "过去，我们也很努力，忙著追逐快乐、忙著逃避痛苦，"
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正方便世、俗，有漏、有取，转向善趣？谓欲、精进、方便超出、坚固建立，堪能造作精进、心法摄受、常、不休息，是名正方便世、俗，有漏、有取，转向善趣。何等为正方便是圣、出世间，无漏、不取，尽苦，转向苦边？谓圣弟子苦苦思惟，集、灭、道道思惟，无漏忆念相应心法，欲、精进、方便、勤踊，超出、建立坚固、堪能造作精进，心法摄受、常、不休息，是名正方便是圣、出世间，无漏、不取，正尽苦，转向苦边。",
        "verseLabel": "《杂阿含经》第785经〈邪正〉（节录）",
        "source": "../#sa785"
      },
      {
        "scene": 9,
        "subtitle": 6,
        "title": "正方便／正精进｜逆流划桨",
        "timeApprox": "06:15–06:20",
        "lines": [
          "结果却让自己更累。这是世俗的有漏努力。"
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正方便世、俗，有漏、有取，转向善趣？谓欲、精进、方便超出、坚固建立，堪能造作精进、心法摄受、常、不休息，是名正方便世、俗，有漏、有取，转向善趣。何等为正方便是圣、出世间，无漏、不取，尽苦，转向苦边？谓圣弟子苦苦思惟，集、灭、道道思惟，无漏忆念相应心法，欲、精进、方便、勤踊，超出、建立坚固、堪能造作精进，心法摄受、常、不休息，是名正方便是圣、出世间，无漏、不取，正尽苦，转向苦边。",
        "verseLabel": "《杂阿含经》第785经〈邪正〉（节录）",
        "source": "../#sa785"
      },
      {
        "scene": 9,
        "subtitle": 7,
        "title": "正方便／正精进｜逆流划桨",
        "timeApprox": "06:20–06:28",
        "lines": [
          "但现在，小猫的努力有了新的目标，「逆流而上」，这是出世间的无漏努力。"
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正方便世、俗，有漏、有取，转向善趣？谓欲、精进、方便超出、坚固建立，堪能造作精进、心法摄受、常、不休息，是名正方便世、俗，有漏、有取，转向善趣。何等为正方便是圣、出世间，无漏、不取，尽苦，转向苦边？谓圣弟子苦苦思惟，集、灭、道道思惟，无漏忆念相应心法，欲、精进、方便、勤踊，超出、建立坚固、堪能造作精进，心法摄受、常、不休息，是名正方便是圣、出世间，无漏、不取，正尽苦，转向苦边。",
        "verseLabel": "《杂阿含经》第785经〈邪正〉（节录）",
        "source": "../#sa785"
      },
      {
        "scene": 9,
        "subtitle": 8,
        "title": "正方便／正精进｜逆流划桨",
        "timeApprox": "06:28–06:34",
        "lines": [
          "这需要一股持续不断的力气：看到前方漂来的恶念浮木，用力把它推开；"
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "我于内法中，不见一法，未生恶不善法令不生，已生恶不善法令灭，未生善法令生，已生善法重生令增广，如说正思惟。",
        "verseLabel": "《杂阿含经》第777经〈一法〉（节录）",
        "source": "../#sa777"
      },
      {
        "scene": 9,
        "subtitle": 9,
        "title": "正方便／正精进｜逆流划桨",
        "timeApprox": "06:34–06:38",
        "lines": [
          "看到干净的善念水道，奋力划过去。"
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "我于内法中，不见一法，未生恶不善法令不生，已生恶不善法令灭，未生善法令生，已生善法重生令增广，如说正思惟。",
        "verseLabel": "《杂阿含经》第777经〈一法〉（节录）",
        "source": "../#sa777"
      },
      {
        "scene": 9,
        "subtitle": 10,
        "title": "正方便／正精进｜逆流划桨",
        "timeApprox": "06:38–06:45",
        "lines": [
          "这不是蛮力，而是一种「不让心随波逐流」的坚持。佛陀说：「常不休息。」"
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "我于内法中，不见一法，未生恶不善法令不生，已生恶不善法令灭，未生善法令生，已生善法重生令增广，如说正思惟。",
        "verseLabel": "《杂阿含经》第777经〈一法〉（节录）",
        "source": "../#sa777"
      },
      {
        "scene": 9,
        "subtitle": 11,
        "title": "正方便／正精进｜逆流划桨",
        "timeApprox": "06:45–06:50",
        "lines": [
          "因为在湍急的生死流中，只要一停下来，我们就会后退。"
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "我于内法中，不见一法，未生恶不善法令不生，已生恶不善法令灭，未生善法令生，已生善法重生令增广，如说正思惟。",
        "verseLabel": "《杂阿含经》第777经〈一法〉（节录）",
        "source": "../#sa777"
      },
      {
        "scene": 9,
        "subtitle": 12,
        "title": "正方便／正精进｜逆流划桨",
        "timeApprox": "06:50–06:55",
        "lines": [
          "只有握紧桨持续不断地划，这股不想回头的勇气，"
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "我于内法中，不见一法，未生恶不善法令不生，已生恶不善法令灭，未生善法令生，已生善法重生令增广，如说正思惟。",
        "verseLabel": "《杂阿含经》第777经〈一法〉（节录）",
        "source": "../#sa777"
      },
      {
        "scene": 9,
        "subtitle": 13,
        "title": "正方便／正精进｜逆流划桨",
        "timeApprox": "06:55–06:59",
        "lines": [
          "终将带我们穿越风浪，抵达彼岸。"
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "我于内法中，不见一法，未生恶不善法令不生，已生恶不善法令灭，未生善法令生，已生善法重生令增广，如说正思惟。",
        "verseLabel": "《杂阿含经》第777经〈一法〉（节录）",
        "source": "../#sa777"
      },
      {
        "scene": 10,
        "subtitle": 1,
        "title": "正念｜记得方向、看清浪头",
        "timeApprox": "06:59–07:05",
        "lines": [
          "船在逆流中前进，这时我们需要一位最清醒的守门人，叫做「正念」。"
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正念？谓念随顺，念不妄、不虚。",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 10,
        "subtitle": 2,
        "title": "正念｜记得方向、看清浪头",
        "timeApprox": "07:05–07:10",
        "lines": [
          "小猫站在船头，睁大眼睛，时刻执行著两项重要的任务。"
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正念？谓念随顺，念不妄、不虚。",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 10,
        "subtitle": 3,
        "title": "正念｜记得方向、看清浪头",
        "timeApprox": "07:10–07:18",
        "lines": [
          "第一项任务是「记得」（世俗正念）：记得手中的地图，记得我们要去哪里。"
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正念世、俗，有漏、有取，转向善趣？若念、随念、重念、忆念，不妄、不虚，是名正念世、俗，有漏、有取，正向善趣。何等为正念是圣、出世间，无漏、不取，转向苦边？谓圣弟子苦苦思惟，集、灭、道道思惟，无漏思惟相应，若念、随念、重念、忆念，不妄、不虚，是名正念是圣、出世间，无漏、不取，转向苦边。",
        "verseLabel": "《杂阿含经》第785经〈邪正〉（节录）",
        "source": "../#sa785"
      },
      {
        "scene": 10,
        "subtitle": 4,
        "title": "正念｜记得方向、看清浪头",
        "timeApprox": "07:18–07:24",
        "lines": [
          "如果不小心分神了，就像那只爱乱跑的猴子又想去抓路边的树枝，"
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正念世、俗，有漏、有取，转向善趣？若念、随念、重念、忆念，不妄、不虚，是名正念世、俗，有漏、有取，正向善趣。何等为正念是圣、出世间，无漏、不取，转向苦边？谓圣弟子苦苦思惟，集、灭、道道思惟，无漏思惟相应，若念、随念、重念、忆念，不妄、不虚，是名正念是圣、出世间，无漏、不取，转向苦边。",
        "verseLabel": "《杂阿含经》第785经〈邪正〉（节录）",
        "source": "../#sa785"
      },
      {
        "scene": 10,
        "subtitle": 5,
        "title": "正念｜记得方向、看清浪头",
        "timeApprox": "07:24–07:29",
        "lines": [
          "正念会温柔地提醒：「嘿，回来！那不是我们要去的方向。」"
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正念世、俗，有漏、有取，转向善趣？若念、随念、重念、忆念，不妄、不虚，是名正念世、俗，有漏、有取，正向善趣。何等为正念是圣、出世间，无漏、不取，转向苦边？谓圣弟子苦苦思惟，集、灭、道道思惟，无漏思惟相应，若念、随念、重念、忆念，不妄、不虚，是名正念是圣、出世间，无漏、不取，转向苦边。",
        "verseLabel": "《杂阿含经》第785经〈邪正〉（节录）",
        "source": "../#sa785"
      },
      {
        "scene": 10,
        "subtitle": 6,
        "title": "正念｜记得方向、看清浪头",
        "timeApprox": "07:29–07:32",
        "lines": [
          "第二项任务是「看清」（出世间正念）："
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正念世、俗，有漏、有取，转向善趣？若念、随念、重念、忆念，不妄、不虚，是名正念世、俗，有漏、有取，正向善趣。何等为正念是圣、出世间，无漏、不取，转向苦边？谓圣弟子苦苦思惟，集、灭、道道思惟，无漏思惟相应，若念、随念、重念、忆念，不妄、不虚，是名正念是圣、出世间，无漏、不取，转向苦边。",
        "verseLabel": "《杂阿含经》第785经〈邪正〉（节录）",
        "source": "../#sa785"
      },
      {
        "scene": 10,
        "subtitle": 7,
        "title": "正念｜记得方向、看清浪头",
        "timeApprox": "07:32–07:37",
        "lines": [
          "这条河上随时会打来名为「贪爱」与「愤怒」的巨浪。"
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正念世、俗，有漏、有取，转向善趣？若念、随念、重念、忆念，不妄、不虚，是名正念世、俗，有漏、有取，正向善趣。何等为正念是圣、出世间，无漏、不取，转向苦边？谓圣弟子苦苦思惟，集、灭、道道思惟，无漏思惟相应，若念、随念、重念、忆念，不妄、不虚，是名正念是圣、出世间，无漏、不取，转向苦边。",
        "verseLabel": "《杂阿含经》第785经〈邪正〉（节录）",
        "source": "../#sa785"
      },
      {
        "scene": 10,
        "subtitle": 8,
        "title": "正念｜记得方向、看清浪头",
        "timeApprox": "07:37–07:42",
        "lines": [
          "如果没有看清楚，我们很容易就被卷进水里喝毒水。"
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正念世、俗，有漏、有取，转向善趣？若念、随念、重念、忆念，不妄、不虚，是名正念世、俗，有漏、有取，正向善趣。何等为正念是圣、出世间，无漏、不取，转向苦边？谓圣弟子苦苦思惟，集、灭、道道思惟，无漏思惟相应，若念、随念、重念、忆念，不妄、不虚，是名正念是圣、出世间，无漏、不取，转向苦边。",
        "verseLabel": "《杂阿含经》第785经〈邪正〉（节录）",
        "source": "../#sa785"
      },
      {
        "scene": 10,
        "subtitle": 9,
        "title": "正念｜记得方向、看清浪头",
        "timeApprox": "07:42–07:48",
        "lines": [
          "但有了正念，小猫能清清楚楚地看著每一个浪头打过来。"
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正念世、俗，有漏、有取，转向善趣？若念、随念、重念、忆念，不妄、不虚，是名正念世、俗，有漏、有取，正向善趣。何等为正念是圣、出世间，无漏、不取，转向苦边？谓圣弟子苦苦思惟，集、灭、道道思惟，无漏思惟相应，若念、随念、重念、忆念，不妄、不虚，是名正念是圣、出世间，无漏、不取，转向苦边。",
        "verseLabel": "《杂阿含经》第785经〈邪正〉（节录）",
        "source": "../#sa785"
      },
      {
        "scene": 10,
        "subtitle": 10,
        "title": "正念｜记得方向、看清浪头",
        "timeApprox": "07:48–07:51",
        "lines": [
          "他运用四圣谛的智慧看著浪花："
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正念世、俗，有漏、有取，转向善趣？若念、随念、重念、忆念，不妄、不虚，是名正念世、俗，有漏、有取，正向善趣。何等为正念是圣、出世间，无漏、不取，转向苦边？谓圣弟子苦苦思惟，集、灭、道道思惟，无漏思惟相应，若念、随念、重念、忆念，不妄、不虚，是名正念是圣、出世间，无漏、不取，转向苦边。",
        "verseLabel": "《杂阿含经》第785经〈邪正〉（节录）",
        "source": "../#sa785"
      },
      {
        "scene": 10,
        "subtitle": 11,
        "title": "正念｜记得方向、看清浪头",
        "timeApprox": "07:51–07:56",
        "lines": [
          "「喔！这是一个生气的浪（苦），是因为我不喜欢被泼湿（集）。」"
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正念世、俗，有漏、有取，转向善趣？若念、随念、重念、忆念，不妄、不虚，是名正念世、俗，有漏、有取，正向善趣。何等为正念是圣、出世间，无漏、不取，转向苦边？谓圣弟子苦苦思惟，集、灭、道道思惟，无漏思惟相应，若念、随念、重念、忆念，不妄、不虚，是名正念是圣、出世间，无漏、不取，转向苦边。",
        "verseLabel": "《杂阿含经》第785经〈邪正〉（节录）",
        "source": "../#sa785"
      },
      {
        "scene": 10,
        "subtitle": 12,
        "title": "正念｜记得方向、看清浪头",
        "timeApprox": "07:56–08:01",
        "lines": [
          "因为看见了，所以不被卷走。他不对浪花发脾气，"
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正念世、俗，有漏、有取，转向善趣？若念、随念、重念、忆念，不妄、不虚，是名正念世、俗，有漏、有取，正向善趣。何等为正念是圣、出世间，无漏、不取，转向苦边？谓圣弟子苦苦思惟，集、灭、道道思惟，无漏思惟相应，若念、随念、重念、忆念，不妄、不虚，是名正念是圣、出世间，无漏、不取，转向苦边。",
        "verseLabel": "《杂阿含经》第785经〈邪正〉（节录）",
        "source": "../#sa785"
      },
      {
        "scene": 10,
        "subtitle": 13,
        "title": "正念｜记得方向、看清浪头",
        "timeApprox": "08:01–08:09",
        "lines": [
          "也不跳进水里追逐浪花。只是稳稳地站著，让浪头从船边流过。"
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正念世、俗，有漏、有取，转向善趣？若念、随念、重念、忆念，不妄、不虚，是名正念世、俗，有漏、有取，正向善趣。何等为正念是圣、出世间，无漏、不取，转向苦边？谓圣弟子苦苦思惟，集、灭、道道思惟，无漏思惟相应，若念、随念、重念、忆念，不妄、不虚，是名正念是圣、出世间，无漏、不取，转向苦边。",
        "verseLabel": "《杂阿含经》第785经〈邪正〉（节录）",
        "source": "../#sa785"
      },
      {
        "scene": 10,
        "subtitle": 14,
        "title": "正念｜记得方向、看清浪头",
        "timeApprox": "08:09–08:14",
        "lines": [
          "这份清澈的觉知，守护著木筏，让心在风浪中依然保持安稳。"
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正念世、俗，有漏、有取，转向善趣？若念、随念、重念、忆念，不妄、不虚，是名正念世、俗，有漏、有取，正向善趣。何等为正念是圣、出世间，无漏、不取，转向苦边？谓圣弟子苦苦思惟，集、灭、道道思惟，无漏思惟相应，若念、随念、重念、忆念，不妄、不虚，是名正念是圣、出世间，无漏、不取，转向苦边。",
        "verseLabel": "《杂阿含经》第785经〈邪正〉（节录）",
        "source": "../#sa785"
      },
      {
        "scene": 11,
        "subtitle": 1,
        "title": "正定｜澄澈水面",
        "timeApprox": "08:14–08:20",
        "lines": [
          "在经历了「正方便」的奋力划桨，与「正念」的时刻守望之后，"
        ],
        "image": "../../docs/eightfold-path/assets/11-right-concentration.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正定？谓住心不乱、坚固、摄持、寂止、三昧、一心。",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 11,
        "subtitle": 2,
        "title": "正定｜澄澈水面",
        "timeApprox": "08:20–08:25",
        "lines": [
          "小猫终于来到了一片不可思议的水域。"
        ],
        "image": "../../docs/eightfold-path/assets/11-right-concentration.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正定？谓住心不乱、坚固、摄持、寂止、三昧、一心。",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 11,
        "subtitle": 3,
        "title": "正定｜澄澈水面",
        "timeApprox": "08:25–08:30",
        "lines": [
          "这里没有风，也没有浪。这就是「正定」。"
        ],
        "image": "../../docs/eightfold-path/assets/11-right-concentration.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正定？谓住心不乱、坚固、摄持、寂止、三昧、一心。",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 11,
        "subtitle": 4,
        "title": "正定｜澄澈水面",
        "timeApprox": "08:30–08:36",
        "lines": [
          "过去，我们的心像是一杯混浊摇晃的水，什么都看不清楚。"
        ],
        "image": "../../docs/eightfold-path/assets/11-right-concentration.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正定？谓住心不乱、坚固、摄持、寂止、三昧、一心。",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 11,
        "subtitle": 5,
        "title": "正定｜澄澈水面",
        "timeApprox": "08:36–08:43",
        "lines": [
          "但现在，因为不再随意抓取，也不再被情绪搅动，这杯水终于完全静了下来。"
        ],
        "image": "../../docs/eightfold-path/assets/11-right-concentration.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正定？谓住心不乱、坚固、摄持、寂止、三昧、一心。",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 11,
        "subtitle": 6,
        "title": "正定｜澄澈水面",
        "timeApprox": "08:43–08:48",
        "lines": [
          "小猫把心收摄回来，安住在这份深邃的宁静里。"
        ],
        "image": "../../docs/eightfold-path/assets/11-right-concentration.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正定？谓住心不乱、坚固、摄持、寂止、三昧、一心。",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 11,
        "subtitle": 7,
        "title": "正定｜澄澈水面",
        "timeApprox": "08:48–08:52",
        "lines": [
          "这不仅是放松，更是一种极致的专注。"
        ],
        "image": "../../docs/eightfold-path/assets/11-right-concentration.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等为正定？谓住心不乱、坚固、摄持、寂止、三昧、一心。",
        "verseLabel": "《杂阿含经》第784经〈邪正〉（节录）",
        "source": "../#sa784"
      },
      {
        "scene": 11,
        "subtitle": 8,
        "title": "正定｜澄澈水面",
        "timeApprox": "08:52–08:59",
        "lines": [
          "佛陀说：「因定，便得见如实。」就像眼前这片如镜子般的水面，"
        ],
        "image": "../../docs/eightfold-path/assets/11-right-concentration.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "阿难！多闻圣弟子因定便得见如实、知如真，因见如实、知如真，便得厌，因厌便得无欲，因无欲便得解脱，因解脱便知解脱，生已尽，梵行已立，所作已办，不更受有，知如真。阿难！是为法法相益，法法相因，如是此戒趣至第一，谓度此岸，得至彼岸。",
        "verseLabel": "《中阿含经》第42经〈何义经〉（节录）",
        "source": "../#ma42"
      },
      {
        "scene": 11,
        "subtitle": 9,
        "title": "正定｜澄澈水面",
        "timeApprox": "08:59–09:04",
        "lines": [
          "只有当波纹完全消失时，四圣谛的真理才能像天上的月亮，"
        ],
        "image": "../../docs/eightfold-path/assets/11-right-concentration.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "阿难！多闻圣弟子因定便得见如实、知如真，因见如实、知如真，便得厌，因厌便得无欲，因无欲便得解脱，因解脱便知解脱，生已尽，梵行已立，所作已办，不更受有，知如真。阿难！是为法法相益，法法相因，如是此戒趣至第一，谓度此岸，得至彼岸。",
        "verseLabel": "《中阿含经》第42经〈何义经〉（节录）",
        "source": "../#ma42"
      },
      {
        "scene": 11,
        "subtitle": 10,
        "title": "正定｜澄澈水面",
        "timeApprox": "09:04–09:09",
        "lines": [
          "毫无扭曲地、完整地映照在我们心里。"
        ],
        "image": "../../docs/eightfold-path/assets/11-right-concentration.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "阿难！多闻圣弟子因定便得见如实、知如真，因见如实、知如真，便得厌，因厌便得无欲，因无欲便得解脱，因解脱便知解脱，生已尽，梵行已立，所作已办，不更受有，知如真。阿难！是为法法相益，法法相因，如是此戒趣至第一，谓度此岸，得至彼岸。",
        "verseLabel": "《中阿含经》第42经〈何义经〉（节录）",
        "source": "../#ma42"
      },
      {
        "scene": 11,
        "subtitle": 11,
        "title": "正定｜澄澈水面",
        "timeApprox": "09:09–09:14",
        "lines": [
          "木筏终于载著小猫，在清澈的月光下，稳稳地靠向了彼岸。"
        ],
        "image": "../../docs/eightfold-path/assets/11-right-concentration.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "阿难！多闻圣弟子因定便得见如实、知如真，因见如实、知如真，便得厌，因厌便得无欲，因无欲便得解脱，因解脱便知解脱，生已尽，梵行已立，所作已办，不更受有，知如真。阿难！是为法法相益，法法相因，如是此戒趣至第一，谓度此岸，得至彼岸。",
        "verseLabel": "《中阿含经》第42经〈何义经〉（节录）",
        "source": "../#ma42"
      },
      {
        "scene": 12,
        "subtitle": 1,
        "title": "抵岸｜筏喻与等舍",
        "timeApprox": "09:14–09:21",
        "lines": [
          "终于，木筏轻轻地触碰到了对岸的沙滩。小猫抵达了安全的地方。"
        ],
        "image": "../../docs/eightfold-path/assets/12-leaving-raft.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "如是。我为汝等长夜说栰喻法，欲令弃舍，不欲令受。若汝等知我长夜说栰喻法者，当以舍是法，况非法耶？",
        "verseLabel": "《中阿含经》第200经〈阿梨咤经〉（节录）",
        "source": "../#ma200"
      },
      {
        "scene": 12,
        "subtitle": 2,
        "title": "抵岸｜筏喻与等舍",
        "timeApprox": "09:21–09:24",
        "lines": [
          "这时候，最后一个问题来了："
        ],
        "image": "../../docs/eightfold-path/assets/12-leaving-raft.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "如是。我为汝等长夜说栰喻法，欲令弃舍，不欲令受。若汝等知我长夜说栰喻法者，当以舍是法，况非法耶？",
        "verseLabel": "《中阿含经》第200经〈阿梨咤经〉（节录）",
        "source": "../#ma200"
      },
      {
        "scene": 12,
        "subtitle": 3,
        "title": "抵岸｜筏喻与等舍",
        "timeApprox": "09:24–09:30",
        "lines": [
          "这个陪伴我们度过惊涛骇浪的木筏，该如何处理呢？"
        ],
        "image": "../../docs/eightfold-path/assets/12-leaving-raft.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "如是。我为汝等长夜说栰喻法，欲令弃舍，不欲令受。若汝等知我长夜说栰喻法者，当以舍是法，况非法耶？",
        "verseLabel": "《中阿含经》第200经〈阿梨咤经〉（节录）",
        "source": "../#ma200"
      },
      {
        "scene": 12,
        "subtitle": 4,
        "title": "抵岸｜筏喻与等舍",
        "timeApprox": "09:30–09:33",
        "lines": [
          "是要把它背在背上，继续赶路吗？"
        ],
        "image": "../../docs/eightfold-path/assets/12-leaving-raft.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "如是。我为汝等长夜说栰喻法，欲令弃舍，不欲令受。若汝等知我长夜说栰喻法者，当以舍是法，况非法耶？",
        "verseLabel": "《中阿含经》第200经〈阿梨咤经〉（节录）",
        "source": "../#ma200"
      },
      {
        "scene": 12,
        "subtitle": 5,
        "title": "抵岸｜筏喻与等舍",
        "timeApprox": "09:33–09:41",
        "lines": [
          "不，那样太沉重了。佛陀笑著说：「渡河是为了登岸，登岸后就该放下。」"
        ],
        "image": "../../docs/eightfold-path/assets/12-leaving-raft.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "如是。我为汝等长夜说栰喻法，欲令弃舍，不欲令受。若汝等知我长夜说栰喻法者，当以舍是法，况非法耶？",
        "verseLabel": "《中阿含经》第200经〈阿梨咤经〉（节录）",
        "source": "../#ma200"
      },
      {
        "scene": 12,
        "subtitle": 6,
        "title": "抵岸｜筏喻与等舍",
        "timeApprox": "09:41–09:46",
        "lines": [
          "于是，小猫回头，对著木筏（八正道）深深地道谢。"
        ],
        "image": "../../docs/eightfold-path/assets/12-leaving-raft.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "如是。我为汝等长夜说栰喻法，欲令弃舍，不欲令受。若汝等知我长夜说栰喻法者，当以舍是法，况非法耶？",
        "verseLabel": "《中阿含经》第200经〈阿梨咤经〉（节录）",
        "source": "../#ma200"
      },
      {
        "scene": 12,
        "subtitle": 7,
        "title": "抵岸｜筏喻与等舍",
        "timeApprox": "09:46–09:51",
        "lines": [
          "感谢正见引路，感谢正定安神。但现在，是时候告别了。"
        ],
        "image": "../../docs/eightfold-path/assets/12-leaving-raft.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "如是。我为汝等长夜说栰喻法，欲令弃舍，不欲令受。若汝等知我长夜说栰喻法者，当以舍是法，况非法耶？",
        "verseLabel": "《中阿含经》第200经〈阿梨咤经〉（节录）",
        "source": "../#ma200"
      },
      {
        "scene": 12,
        "subtitle": 8,
        "title": "抵岸｜筏喻与等舍",
        "timeApprox": "09:51–09:56",
        "lines": [
          "小猫轻轻跳上岸，连同对「好」的执著也一起放下。"
        ],
        "image": "../../docs/eightfold-path/assets/12-leaving-raft.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "如是。我为汝等长夜说栰喻法，欲令弃舍，不欲令受。若汝等知我长夜说栰喻法者，当以舍是法，况非法耶？",
        "verseLabel": "《中阿含经》第200经〈阿梨咤经〉（节录）",
        "source": "../#ma200"
      },
      {
        "scene": 12,
        "subtitle": 9,
        "title": "抵岸｜筏喻与等舍",
        "timeApprox": "09:56–10:02",
        "lines": [
          "此刻的他，两手空空，却拥有前所未有的自由。"
        ],
        "image": "../../docs/eightfold-path/assets/12-leaving-raft.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "如是。我为汝等长夜说栰喻法，欲令弃舍，不欲令受。若汝等知我长夜说栰喻法者，当以舍是法，况非法耶？",
        "verseLabel": "《中阿含经》第200经〈阿梨咤经〉（节录）",
        "source": "../#ma200"
      },
      {
        "scene": 12,
        "subtitle": 10,
        "title": "抵岸｜筏喻与等舍",
        "timeApprox": "10:02–10:08",
        "lines": [
          "这就是古仙人走过的最后一步：法尚应舍，何况非法？"
        ],
        "image": "../../docs/eightfold-path/assets/12-leaving-raft.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "如是。我为汝等长夜说栰喻法，欲令弃舍，不欲令受。若汝等知我长夜说栰喻法者，当以舍是法，况非法耶？",
        "verseLabel": "《中阿含经》第200经〈阿梨咤经〉（节录）",
        "source": "../#ma200"
      },
      {
        "scene": 12,
        "subtitle": 11,
        "title": "抵岸｜筏喻与等舍",
        "timeApprox": "10:08–10:13",
        "lines": [
          "在解脱的彼岸，没有恐惧，没有束缚，只有无限宽广的安宁。"
        ],
        "image": "../../docs/eightfold-path/assets/12-leaving-raft.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "如是。我为汝等长夜说栰喻法，欲令弃舍，不欲令受。若汝等知我长夜说栰喻法者，当以舍是法，况非法耶？",
        "verseLabel": "《中阿含经》第200经〈阿梨咤经〉（节录）",
        "source": "../#ma200"
      },
      {
        "scene": 13,
        "subtitle": 1,
        "title": "总结",
        "timeApprox": "10:13–10:32",
        "lines": [],
        "image": null,
        "dimensions": null,
        "focusPanel": null,
        "verse": "",
        "verseLabel": "",
        "source": null
      },
      {
        "scene": 14,
        "subtitle": 1,
        "title": "制作说明｜温柔的起点",
        "timeApprox": null,
        "lines": [
          "本绘本所呈现的内容，系以《杂阿含经》第784经为主，参照相关经典所制作。",
          "为了让读者更亲近佛法，我们以图文并茂的方式，用白话语言说明经意。",
          "然而，绘本的诠释难免简略，无法完全涵盖原经的深义。解读仍请以原经文为准。",
          "我们诚挚地鼓励读者参阅原经文，细细品味佛陀的智慧与慈悲。",
          "也希望这本绘本能成为您走入经藏的起点。"
        ],
        "image": null,
        "dimensions": null,
        "focusPanel": null,
        "verse": "",
        "verseLabel": "",
        "source": null,
        "afterword": true
      }
    ],
    "stringMap": {
      "《雜阿含經》第771經〈彼岸〉（節錄）": "《杂阿含经》第771经〈彼岸〉（节录）",
      "一切諸世間，徘徊遊此岸。": "一切诸世间，徘徊游此岸。",
      "不惡口，不綺語": "不恶口，不绮语",
      "八正道：正命": "八正道：正命",
      "八正道：正定": "八正道：正定",
      "八正道：正志": "八正道：正志",
      "八正道：正念": "八正道：正念",
      "八正道：正方便": "八正道：正方便",
      "八正道：正業": "八正道：正业",
      "八正道：正見": "八正道：正见",
      "八正道：正語": "八正道：正语",
      "十善業道：不偷盜": "十善业道：不偷盗",
      "十善業道：不妄語，不兩舌，": "十善业道：不妄语，不两舌，",
      "十善業道：不殺生": "十善业道：不杀生",
      "十善業道：不貪，不瞋恚": "十善业道：不贪，不瞋恚",
      "十善業道：不邪淫": "十善业道：不邪淫",
      "十善業道：正見": "十善业道：正见",
      "十惡業：偷盜": "十恶业：偷盗",
      "十惡業：妄語": "十恶业：妄语",
      "十惡業：殺生": "十恶业：杀生",
      "希有諸人民，能度於彼岸，": "希有诸人民，能度于彼岸，",
      "心不定": "心不定",
      "斯等能度彼，生死難度岸。": "斯等能度彼，生死难度岸。",
      "於此正法律，能善隨順者，": "于此正法律，能善随顺者，",
      "由戒生定": "由戒生定",
      "等捨": "等舍"
    },
    "sceneTitles": {
      "1": "片头｜黑暗中摸索",
      "2": "正见｜看清地图",
      "3": "正志｜校正罗盘",
      "4": "反例｜恶行使心不安",
      "5": "正语｜惭愧与诚实",
      "6": "正业｜不偷盗、不杀生与无悔",
      "7": "正业｜不邪淫",
      "8": "正命｜清净的生活所需",
      "9": "正方便／正精进｜逆流划桨",
      "10": "正念｜记得方向、看清浪头",
      "11": "正定｜澄澈水面",
      "12": "抵岸｜筏喻与等舍",
      "13": "总结",
      "14": "制作说明｜温柔的起点"
    },
    "summary": {
      "headers": [
        "八正道",
        "十善业道与修习的关系"
      ],
      "rows": [
        [
          "正见",
          "不邪见"
        ],
        [
          "正志",
          "不贪欲、不瞋恚"
        ],
        [
          "正语",
          "不妄语、不两舌、不恶口、不绮语"
        ],
        [
          "正业",
          "不杀生、不偷盗、不邪淫"
        ],
        [
          "正命",
          "如法谋生，落实身、口、意的善行"
        ],
        [
          "正方便、正念、正定",
          "支持善行与解脱的修习；非额外三项十善"
        ]
      ],
      "explanation": "十善是身三、口四、意三的善行。这份对照说明彼此关联，八正道与十善并非逐项等同。"
    },
    "shoreVerse": {
      "heading": "等舍",
      "lines": [
        "希有诸人民，能度于彼岸，",
        "一切诸世间，徘徊游此岸。",
        "于此正法律，能善随顺者，",
        "斯等能度彼，生死难度岸。"
      ],
      "citation": "《杂阿含经》第771经〈彼岸〉（节录）",
      "source": "../#sa771"
    }
  },
  "en": {
    "lang": "en",
    "bookTitle": "The Noble Eightfold Path and Ten Skillful Actions",
    "pages": [
      {
        "scene": 1,
        "subtitle": 1,
        "title": "Opening | Feeling Our Way in the Dark",
        "timeApprox": "00:00–00:08",
        "lines": [
          "Before the sun rises, we feel our way through the dark, believing that what we know must be the truth."
        ],
        "image": "../../docs/eightfold-path/assets/01-darkness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "",
        "verseLabel": "",
        "source": null,
        "index": 0,
        "sourceLabel": "",
        "quoteId": null
      },
      {
        "scene": 2,
        "subtitle": 1,
        "title": "Right View | Reading the Map",
        "timeApprox": "00:08–00:14",
        "lines": [
          "Sunlight falls, and the kitten can finally see the map in his paws. Its name is ‘right view’."
        ],
        "image": "../../docs/eightfold-path/assets/02-right-view.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "“Mendicants, the dawn is the forerunner and harbinger of the sunrise. In the same way accomplishment in rational application of mind is the forerunner and harbinger of the noble eightfold path for a mendicant. A mendicant accomplished in rational application of mind can expect to develop and cultivate the noble eightfold path.",
        "verseLabel": "SN45.55 · Accomplishment in Rational Application of Mind (1st) — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 748",
        "source": "https://suttacentral.net/sn45.55/en/sujato",
        "index": 1,
        "sourceLabel": "SN45.55 · Accomplishment in Rational Application of Mind (1st) — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 748",
        "quoteId": "sa748-dawn"
      },
      {
        "scene": 2,
        "subtitle": 2,
        "title": "Right View | Reading the Map",
        "timeApprox": "00:14–00:18",
        "lines": [
          "At first, this map shows us which places are safe and which are dangerous."
        ],
        "image": "../../docs/eightfold-path/assets/02-right-view.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right view that is accompanied by defilements, partakes of good deeds, and ripens in attachments? ‘There is meaning in giving, sacrifice, and offerings. There are fruits and results of good and bad deeds. There is an afterlife. There are such things as mother and father, and beings that are reborn spontaneously. And there are ascetics and brahmins who are rightly comported and rightly practiced, and who describe the afterlife after realizing it with their own insight.’ This is right view that is accompanied by defilements, partakes of good deeds, and ripens in attachments.",
        "verseLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/mn117/en/sujato",
        "index": 2,
        "sourceLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-worldly-view"
      },
      {
        "scene": 2,
        "subtitle": 3,
        "title": "Right View | Reading the Map",
        "timeApprox": "00:18–00:24",
        "lines": [
          "It tells us that giving and good deeds have value, and that good and bad actions have consequences;"
        ],
        "image": "../../docs/eightfold-path/assets/02-right-view.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right view that is accompanied by defilements, partakes of good deeds, and ripens in attachments? ‘There is meaning in giving, sacrifice, and offerings. There are fruits and results of good and bad deeds. There is an afterlife. There are such things as mother and father, and beings that are reborn spontaneously. And there are ascetics and brahmins who are rightly comported and rightly practiced, and who describe the afterlife after realizing it with their own insight.’ This is right view that is accompanied by defilements, partakes of good deeds, and ripens in attachments.",
        "verseLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/mn117/en/sujato",
        "index": 3,
        "sourceLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-worldly-view"
      },
      {
        "scene": 2,
        "subtitle": 4,
        "title": "Right View | Reading the Map",
        "timeApprox": "00:24–00:30",
        "lines": [
          "that there are past and future lives, and that we owe gratitude to the parents who raised us;"
        ],
        "image": "../../docs/eightfold-path/assets/02-right-view.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right view that is accompanied by defilements, partakes of good deeds, and ripens in attachments? ‘There is meaning in giving, sacrifice, and offerings. There are fruits and results of good and bad deeds. There is an afterlife. There are such things as mother and father, and beings that are reborn spontaneously. And there are ascetics and brahmins who are rightly comported and rightly practiced, and who describe the afterlife after realizing it with their own insight.’ This is right view that is accompanied by defilements, partakes of good deeds, and ripens in attachments.",
        "verseLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/mn117/en/sujato",
        "index": 4,
        "sourceLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-worldly-view"
      },
      {
        "scene": 2,
        "subtitle": 5,
        "title": "Right View | Reading the Map",
        "timeApprox": "00:30–00:35",
        "lines": [
          "and that there really are perfected ones, or arahants, who have practiced and awakened, completely going beyond the suffering of rebirth."
        ],
        "image": "../../docs/eightfold-path/assets/02-right-view.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right view that is accompanied by defilements, partakes of good deeds, and ripens in attachments? ‘There is meaning in giving, sacrifice, and offerings. There are fruits and results of good and bad deeds. There is an afterlife. There are such things as mother and father, and beings that are reborn spontaneously. And there are ascetics and brahmins who are rightly comported and rightly practiced, and who describe the afterlife after realizing it with their own insight.’ This is right view that is accompanied by defilements, partakes of good deeds, and ripens in attachments.",
        "verseLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/mn117/en/sujato",
        "index": 5,
        "sourceLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-worldly-view"
      },
      {
        "scene": 2,
        "subtitle": 6,
        "title": "Right View | Reading the Map",
        "timeApprox": "00:35–00:40",
        "lines": [
          "But this is not enough. The map of right view has deeper guidance, too."
        ],
        "image": "../../docs/eightfold-path/assets/02-right-view.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right view that is noble, undefiled, transcendent, a factor of the path? It’s the wisdom—the faculty of wisdom, the power of wisdom, the awakening factor of investigation of principles, and right view as a factor of the path—in one intent on the noble, intent on the undefiled, who possesses the noble path and develops the noble path. This is called right view that is noble, undefiled, transcendent, a factor of the path.",
        "verseLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "source": "https://suttacentral.net/mn117/en/sujato",
        "index": 6,
        "sourceLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "quoteId": "sa785-noble-view"
      },
      {
        "scene": 2,
        "subtitle": 7,
        "title": "Right View | Reading the Map",
        "timeApprox": "00:40–00:45",
        "lines": [
          "To cross this stream of birth, aging, illness, and death,"
        ],
        "image": "../../docs/eightfold-path/assets/02-right-view.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right view that is noble, undefiled, transcendent, a factor of the path? It’s the wisdom—the faculty of wisdom, the power of wisdom, the awakening factor of investigation of principles, and right view as a factor of the path—in one intent on the noble, intent on the undefiled, who possesses the noble path and develops the noble path. This is called right view that is noble, undefiled, transcendent, a factor of the path.",
        "verseLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "source": "https://suttacentral.net/mn117/en/sujato",
        "index": 7,
        "sourceLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "quoteId": "sa785-noble-view"
      },
      {
        "scene": 2,
        "subtitle": 8,
        "title": "Right View | Reading the Map",
        "timeApprox": "00:45–00:50",
        "lines": [
          "we need to see the truth of suffering and the path on which our troubles come to an end."
        ],
        "image": "../../docs/eightfold-path/assets/02-right-view.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right view that is noble, undefiled, transcendent, a factor of the path? It’s the wisdom—the faculty of wisdom, the power of wisdom, the awakening factor of investigation of principles, and right view as a factor of the path—in one intent on the noble, intent on the undefiled, who possesses the noble path and develops the noble path. This is called right view that is noble, undefiled, transcendent, a factor of the path.",
        "verseLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "source": "https://suttacentral.net/mn117/en/sujato",
        "index": 8,
        "sourceLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "quoteId": "sa785-noble-view"
      },
      {
        "scene": 2,
        "subtitle": 9,
        "title": "Right View | Reading the Map",
        "timeApprox": "00:50–00:54",
        "lines": [
          "Only when we understand this hidden route"
        ],
        "image": "../../docs/eightfold-path/assets/02-right-view.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right view that is noble, undefiled, transcendent, a factor of the path? It’s the wisdom—the faculty of wisdom, the power of wisdom, the awakening factor of investigation of principles, and right view as a factor of the path—in one intent on the noble, intent on the undefiled, who possesses the noble path and develops the noble path. This is called right view that is noble, undefiled, transcendent, a factor of the path.",
        "verseLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "source": "https://suttacentral.net/mn117/en/sujato",
        "index": 9,
        "sourceLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "quoteId": "sa785-noble-view"
      },
      {
        "scene": 2,
        "subtitle": 10,
        "title": "Right View | Reading the Map",
        "timeApprox": "00:54–00:58",
        "lines": [
          "can we truly leave the shore where we keep going in circles and set out for the safety of the far shore."
        ],
        "image": "../../docs/eightfold-path/assets/02-right-view.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right view that is noble, undefiled, transcendent, a factor of the path? It’s the wisdom—the faculty of wisdom, the power of wisdom, the awakening factor of investigation of principles, and right view as a factor of the path—in one intent on the noble, intent on the undefiled, who possesses the noble path and develops the noble path. This is called right view that is noble, undefiled, transcendent, a factor of the path.",
        "verseLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "source": "https://suttacentral.net/mn117/en/sujato",
        "index": 10,
        "sourceLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "quoteId": "sa785-noble-view"
      },
      {
        "scene": 3,
        "subtitle": 1,
        "title": "Right Purpose | Setting the Compass",
        "timeApprox": "00:59–01:04",
        "lines": [
          "With a map, we also need a compass that will not be thrown off course."
        ],
        "image": "../../docs/eightfold-path/assets/03-right-intention.webp",
        "dimensions": [
          1536,
          864
        ],
        "focusPanel": null,
        "verse": "And what is right purpose? The purpose of renunciation, good will, and harmlessness. This is called right purpose.",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 11,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-purpose"
      },
      {
        "scene": 3,
        "subtitle": 2,
        "title": "Right Purpose | Setting the Compass",
        "timeApprox": "01:04–01:09",
        "lines": [
          "In the past, the needle in our hearts kept spinning wildly."
        ],
        "image": "../../docs/eightfold-path/assets/03-right-intention.webp",
        "dimensions": [
          1536,
          864
        ],
        "focusPanel": null,
        "verse": "And what is right purpose? The purpose of renunciation, good will, and harmlessness. This is called right purpose.",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 12,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-purpose"
      },
      {
        "scene": 3,
        "subtitle": 3,
        "title": "Right Purpose | Setting the Compass",
        "timeApprox": "01:09–01:17",
        "lines": [
          "One moment it swung toward greed, wanting to grasp what we liked; the next it swung toward anger, wanting to push away what we disliked."
        ],
        "image": "../../docs/eightfold-path/assets/03-right-intention.webp",
        "dimensions": [
          1536,
          864
        ],
        "focusPanel": null,
        "verse": "And what is right purpose? The purpose of renunciation, good will, and harmlessness. This is called right purpose.",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 13,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-purpose"
      },
      {
        "scene": 3,
        "subtitle": 4,
        "title": "Right Purpose | Setting the Compass",
        "timeApprox": "01:17–01:22",
        "lines": [
          "To quiet this confusion, the kitten remembered the Buddha’s solemn warning:"
        ],
        "image": "../../docs/eightfold-path/assets/03-right-intention.webp",
        "dimensions": [
          1536,
          864
        ],
        "focusPanel": null,
        "verse": "You’d be better off mutilating your eye faculty with a red-hot iron nail, burning, blazing, and glowing, than getting caught up in the features by way of the details in sights known by the eye. Should consciousness tied to gratification in the features or details continue to remain, and you were to die at that time, it’s possible you would go to one of two destinations: hell or the animal realm. I speak having seen this drawback.\n\nA learned noble disciple reflects on this: ‘Forget mutilating the eye faculty with a red-hot iron nail, burning, blazing, and glowing! I’d better focus on the fact that the eye, sights, eye consciousness, and eye contact are impermanent. And the painful, pleasant, or neutral feeling that arises dependent on eye contact is also impermanent.",
        "verseLabel": "SN35.235 · The Exposition on Burning — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 241",
        "source": "https://suttacentral.net/sn35.235/en/sujato",
        "index": 14,
        "sourceLabel": "SN35.235 · The Exposition on Burning — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 241",
        "quoteId": "sa241-burning"
      },
      {
        "scene": 3,
        "subtitle": 5,
        "title": "Right Purpose | Setting the Compass",
        "timeApprox": "01:22–01:29",
        "lines": [
          "It would be better for a red-hot iron spear to pierce the eye than for enticing sights to carry the mind away."
        ],
        "image": "../../docs/eightfold-path/assets/03-right-intention.webp",
        "dimensions": [
          1536,
          864
        ],
        "focusPanel": null,
        "verse": "You’d be better off mutilating your eye faculty with a red-hot iron nail, burning, blazing, and glowing, than getting caught up in the features by way of the details in sights known by the eye. Should consciousness tied to gratification in the features or details continue to remain, and you were to die at that time, it’s possible you would go to one of two destinations: hell or the animal realm. I speak having seen this drawback.\n\nA learned noble disciple reflects on this: ‘Forget mutilating the eye faculty with a red-hot iron nail, burning, blazing, and glowing! I’d better focus on the fact that the eye, sights, eye consciousness, and eye contact are impermanent. And the painful, pleasant, or neutral feeling that arises dependent on eye contact is also impermanent.",
        "verseLabel": "SN35.235 · The Exposition on Burning — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 241",
        "source": "https://suttacentral.net/sn35.235/en/sujato",
        "index": 15,
        "sourceLabel": "SN35.235 · The Exposition on Burning — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 241",
        "quoteId": "sa241-burning"
      },
      {
        "scene": 3,
        "subtitle": 6,
        "title": "Right Purpose | Setting the Compass",
        "timeApprox": "01:29–01:35",
        "lines": [
          "With a resolve as firm as that iron spear, the kitten finally turned the needle toward three safe directions:"
        ],
        "image": "../../docs/eightfold-path/assets/03-right-intention.webp",
        "dimensions": [
          1536,
          864
        ],
        "focusPanel": null,
        "verse": "And what is right purpose? The purpose of renunciation, good will, and harmlessness. This is called right purpose.",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 16,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-purpose"
      },
      {
        "scene": 3,
        "subtitle": 7,
        "title": "Right Purpose | Setting the Compass",
        "timeApprox": "01:35–01:40",
        "lines": [
          "First, renunciation: learning to open our paws and let go of the need to possess things."
        ],
        "image": "../../docs/eightfold-path/assets/03-right-intention.webp",
        "dimensions": [
          1536,
          864
        ],
        "focusPanel": null,
        "verse": "And what is right purpose? The purpose of renunciation, good will, and harmlessness. This is called right purpose.",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 17,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-purpose"
      },
      {
        "scene": 3,
        "subtitle": 8,
        "title": "Right Purpose | Setting the Compass",
        "timeApprox": "01:40–01:45",
        "lines": [
          "Second, good will: pulling the thorns out of our hearts and no longer holding on to hostility."
        ],
        "image": "../../docs/eightfold-path/assets/03-right-intention.webp",
        "dimensions": [
          1536,
          864
        ],
        "focusPanel": null,
        "verse": "And what is right purpose? The purpose of renunciation, good will, and harmlessness. This is called right purpose.",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 18,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-purpose"
      },
      {
        "scene": 3,
        "subtitle": 9,
        "title": "Right Purpose | Setting the Compass",
        "timeApprox": "01:45–01:50",
        "lines": [
          "Third, harmlessness: treating every life gently, without causing harm."
        ],
        "image": "../../docs/eightfold-path/assets/03-right-intention.webp",
        "dimensions": [
          1536,
          864
        ],
        "focusPanel": null,
        "verse": "And what is right purpose? The purpose of renunciation, good will, and harmlessness. This is called right purpose.",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 19,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-purpose"
      },
      {
        "scene": 3,
        "subtitle": 10,
        "title": "Right Purpose | Setting the Compass",
        "timeApprox": "01:50–01:57",
        "lines": [
          "When the needle stops wavering, we can follow the current of truth through our troubles, all the way to the far shore."
        ],
        "image": "../../docs/eightfold-path/assets/03-right-intention.webp",
        "dimensions": [
          1536,
          864
        ],
        "focusPanel": null,
        "verse": "And what is right purpose? The purpose of renunciation, good will, and harmlessness. This is called right purpose.",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 20,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-purpose"
      },
      {
        "scene": 4,
        "subtitle": 1,
        "title": "A Warning | Harmful Deeds Unsettle the Heart",
        "timeApprox": "01:57–02:04",
        "lines": [
          "But the forest is full of temptations. Sometimes, when we want to finish quickly,"
        ],
        "image": "../../docs/eightfold-path/assets/04-unwholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tl",
        "verse": "So, Ānanda, the goal and benefit of skillful ethics is not having regrets. Joy is the goal and benefit of not having regrets. Rapture is the goal and benefit of joy. Tranquility is the goal and benefit of rapture. Bliss is the goal and benefit of tranquility. Immersion is the goal and benefit of bliss. Truly knowing and seeing is the goal and benefit of immersion. Disillusionment is the goal and benefit of truly knowing and seeing. Dispassion is the goal and benefit of disillusionment. And knowledge and vision of freedom is the goal and benefit of dispassion. So, Ānanda, skillful ethics progressively lead up to the highest.”",
        "verseLabel": "AN11.1 · What’s the Goal? — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 42",
        "source": "https://suttacentral.net/an11.1/en/sujato",
        "index": 21,
        "sourceLabel": "AN11.1 · What’s the Goal? — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 42",
        "quoteId": "ma42-no-regrets"
      },
      {
        "scene": 4,
        "subtitle": 2,
        "title": "A Warning | Harmful Deeds Unsettle the Heart",
        "timeApprox": "02:04–02:09",
        "lines": [
          "we think, ‘Surely bending the rules just a little won’t hurt?’"
        ],
        "image": "../../docs/eightfold-path/assets/04-unwholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tl",
        "verse": "So, Ānanda, the goal and benefit of skillful ethics is not having regrets. Joy is the goal and benefit of not having regrets. Rapture is the goal and benefit of joy. Tranquility is the goal and benefit of rapture. Bliss is the goal and benefit of tranquility. Immersion is the goal and benefit of bliss. Truly knowing and seeing is the goal and benefit of immersion. Disillusionment is the goal and benefit of truly knowing and seeing. Dispassion is the goal and benefit of disillusionment. And knowledge and vision of freedom is the goal and benefit of dispassion. So, Ānanda, skillful ethics progressively lead up to the highest.”",
        "verseLabel": "AN11.1 · What’s the Goal? — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 42",
        "source": "https://suttacentral.net/an11.1/en/sujato",
        "index": 22,
        "sourceLabel": "AN11.1 · What’s the Goal? — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 42",
        "quoteId": "ma42-no-regrets"
      },
      {
        "scene": 4,
        "subtitle": 3,
        "title": "A Warning | Harmful Deeds Unsettle the Heart",
        "timeApprox": "02:09–02:15",
        "lines": [
          "So the kitten secretly cut down a tree he was not allowed to take—and accidentally broke an innocent bird’s egg."
        ],
        "image": "../../docs/eightfold-path/assets/04-unwholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tr",
        "verse": "So, Ānanda, the goal and benefit of skillful ethics is not having regrets. Joy is the goal and benefit of not having regrets. Rapture is the goal and benefit of joy. Tranquility is the goal and benefit of rapture. Bliss is the goal and benefit of tranquility. Immersion is the goal and benefit of bliss. Truly knowing and seeing is the goal and benefit of immersion. Disillusionment is the goal and benefit of truly knowing and seeing. Dispassion is the goal and benefit of disillusionment. And knowledge and vision of freedom is the goal and benefit of dispassion. So, Ānanda, skillful ethics progressively lead up to the highest.”",
        "verseLabel": "AN11.1 · What’s the Goal? — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 42",
        "source": "https://suttacentral.net/an11.1/en/sujato",
        "index": 23,
        "sourceLabel": "AN11.1 · What’s the Goal? — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 42",
        "quoteId": "ma42-no-regrets"
      },
      {
        "scene": 4,
        "subtitle": 4,
        "title": "A Warning | Harmful Deeds Unsettle the Heart",
        "timeApprox": "02:15–02:21",
        "lines": [
          "When the guardian came to ask what had happened, the kitten hid the axe behind his back and lied to protect himself."
        ],
        "image": "../../docs/eightfold-path/assets/04-unwholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "bl",
        "verse": "So, Ānanda, the goal and benefit of skillful ethics is not having regrets. Joy is the goal and benefit of not having regrets. Rapture is the goal and benefit of joy. Tranquility is the goal and benefit of rapture. Bliss is the goal and benefit of tranquility. Immersion is the goal and benefit of bliss. Truly knowing and seeing is the goal and benefit of immersion. Disillusionment is the goal and benefit of truly knowing and seeing. Dispassion is the goal and benefit of disillusionment. And knowledge and vision of freedom is the goal and benefit of dispassion. So, Ānanda, skillful ethics progressively lead up to the highest.”",
        "verseLabel": "AN11.1 · What’s the Goal? — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 42",
        "source": "https://suttacentral.net/an11.1/en/sujato",
        "index": 24,
        "sourceLabel": "AN11.1 · What’s the Goal? — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 42",
        "quoteId": "ma42-no-regrets"
      },
      {
        "scene": 4,
        "subtitle": 5,
        "title": "A Warning | Harmful Deeds Unsettle the Heart",
        "timeApprox": "02:21–02:27",
        "lines": [
          "The raft seemed to be finished quickly. But that night, the kitten could not sleep."
        ],
        "image": "../../docs/eightfold-path/assets/04-unwholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "br",
        "verse": "So, Ānanda, the goal and benefit of skillful ethics is not having regrets. Joy is the goal and benefit of not having regrets. Rapture is the goal and benefit of joy. Tranquility is the goal and benefit of rapture. Bliss is the goal and benefit of tranquility. Immersion is the goal and benefit of bliss. Truly knowing and seeing is the goal and benefit of immersion. Disillusionment is the goal and benefit of truly knowing and seeing. Dispassion is the goal and benefit of disillusionment. And knowledge and vision of freedom is the goal and benefit of dispassion. So, Ānanda, skillful ethics progressively lead up to the highest.”",
        "verseLabel": "AN11.1 · What’s the Goal? — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 42",
        "source": "https://suttacentral.net/an11.1/en/sujato",
        "index": 25,
        "sourceLabel": "AN11.1 · What’s the Goal? — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 42",
        "quoteId": "ma42-no-regrets"
      },
      {
        "scene": 4,
        "subtitle": 6,
        "title": "A Warning | Harmful Deeds Unsettle the Heart",
        "timeApprox": "02:27–02:34",
        "lines": [
          "The broken egg and the fear of being caught in his lie became nightmares, clamoring inside his heart."
        ],
        "image": "../../docs/eightfold-path/assets/04-unwholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "br",
        "verse": "So, Ānanda, the goal and benefit of skillful ethics is not having regrets. Joy is the goal and benefit of not having regrets. Rapture is the goal and benefit of joy. Tranquility is the goal and benefit of rapture. Bliss is the goal and benefit of tranquility. Immersion is the goal and benefit of bliss. Truly knowing and seeing is the goal and benefit of immersion. Disillusionment is the goal and benefit of truly knowing and seeing. Dispassion is the goal and benefit of disillusionment. And knowledge and vision of freedom is the goal and benefit of dispassion. So, Ānanda, skillful ethics progressively lead up to the highest.”",
        "verseLabel": "AN11.1 · What’s the Goal? — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 42",
        "source": "https://suttacentral.net/an11.1/en/sujato",
        "index": 26,
        "sourceLabel": "AN11.1 · What’s the Goal? — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 42",
        "quoteId": "ma42-no-regrets"
      },
      {
        "scene": 4,
        "subtitle": 7,
        "title": "A Warning | Harmful Deeds Unsettle the Heart",
        "timeApprox": "02:34–02:40",
        "lines": [
          "The Buddha taught that we keep ethical rules so that we can live without regret, rather than to win someone’s approval."
        ],
        "image": "../../docs/eightfold-path/assets/04-unwholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "br",
        "verse": "So, Ānanda, the goal and benefit of skillful ethics is not having regrets. Joy is the goal and benefit of not having regrets. Rapture is the goal and benefit of joy. Tranquility is the goal and benefit of rapture. Bliss is the goal and benefit of tranquility. Immersion is the goal and benefit of bliss. Truly knowing and seeing is the goal and benefit of immersion. Disillusionment is the goal and benefit of truly knowing and seeing. Dispassion is the goal and benefit of disillusionment. And knowledge and vision of freedom is the goal and benefit of dispassion. So, Ānanda, skillful ethics progressively lead up to the highest.”",
        "verseLabel": "AN11.1 · What’s the Goal? — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 42",
        "source": "https://suttacentral.net/an11.1/en/sujato",
        "index": 27,
        "sourceLabel": "AN11.1 · What’s the Goal? — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 42",
        "quoteId": "ma42-no-regrets"
      },
      {
        "scene": 4,
        "subtitle": 8,
        "title": "A Warning | Harmful Deeds Unsettle the Heart",
        "timeApprox": "02:40–02:45",
        "lines": [
          "When something weighs on our hearts, joy cannot enter, and our minds cannot settle."
        ],
        "image": "../../docs/eightfold-path/assets/04-unwholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "br",
        "verse": "So, Ānanda, the goal and benefit of skillful ethics is not having regrets. Joy is the goal and benefit of not having regrets. Rapture is the goal and benefit of joy. Tranquility is the goal and benefit of rapture. Bliss is the goal and benefit of tranquility. Immersion is the goal and benefit of bliss. Truly knowing and seeing is the goal and benefit of immersion. Disillusionment is the goal and benefit of truly knowing and seeing. Dispassion is the goal and benefit of disillusionment. And knowledge and vision of freedom is the goal and benefit of dispassion. So, Ānanda, skillful ethics progressively lead up to the highest.”",
        "verseLabel": "AN11.1 · What’s the Goal? — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 42",
        "source": "https://suttacentral.net/an11.1/en/sujato",
        "index": 28,
        "sourceLabel": "AN11.1 · What’s the Goal? — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 42",
        "quoteId": "ma42-no-regrets"
      },
      {
        "scene": 4,
        "subtitle": 9,
        "title": "A Warning | Harmful Deeds Unsettle the Heart",
        "timeApprox": "02:45–02:50",
        "lines": [
          "A leaking boat cannot stay steady in a storm."
        ],
        "image": "../../docs/eightfold-path/assets/04-unwholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "br",
        "verse": "So, Ānanda, the goal and benefit of skillful ethics is not having regrets. Joy is the goal and benefit of not having regrets. Rapture is the goal and benefit of joy. Tranquility is the goal and benefit of rapture. Bliss is the goal and benefit of tranquility. Immersion is the goal and benefit of bliss. Truly knowing and seeing is the goal and benefit of immersion. Disillusionment is the goal and benefit of truly knowing and seeing. Dispassion is the goal and benefit of disillusionment. And knowledge and vision of freedom is the goal and benefit of dispassion. So, Ānanda, skillful ethics progressively lead up to the highest.”",
        "verseLabel": "AN11.1 · What’s the Goal? — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 42",
        "source": "https://suttacentral.net/an11.1/en/sujato",
        "index": 29,
        "sourceLabel": "AN11.1 · What’s the Goal? — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 42",
        "quoteId": "ma42-no-regrets"
      },
      {
        "scene": 4,
        "subtitle": 10,
        "title": "A Warning | Harmful Deeds Unsettle the Heart",
        "timeApprox": "02:50–02:55",
        "lines": [
          "That is why, before setting out for the far shore, we must mend the holes in our conduct."
        ],
        "image": "../../docs/eightfold-path/assets/04-unwholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "br",
        "verse": "So, Ānanda, the goal and benefit of skillful ethics is not having regrets. Joy is the goal and benefit of not having regrets. Rapture is the goal and benefit of joy. Tranquility is the goal and benefit of rapture. Bliss is the goal and benefit of tranquility. Immersion is the goal and benefit of bliss. Truly knowing and seeing is the goal and benefit of immersion. Disillusionment is the goal and benefit of truly knowing and seeing. Dispassion is the goal and benefit of disillusionment. And knowledge and vision of freedom is the goal and benefit of dispassion. So, Ānanda, skillful ethics progressively lead up to the highest.”",
        "verseLabel": "AN11.1 · What’s the Goal? — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 42",
        "source": "https://suttacentral.net/an11.1/en/sujato",
        "index": 30,
        "sourceLabel": "AN11.1 · What’s the Goal? — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 42",
        "quoteId": "ma42-no-regrets"
      },
      {
        "scene": 5,
        "subtitle": 1,
        "title": "Right Speech | Conscience and Honesty",
        "timeApprox": "02:55–03:04",
        "lines": [
          "As the sun rose and light reached his heart, the kitten remembered the night’s nightmares and felt ashamed of what he had done."
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tl",
        "verse": "Knowledge leads the attainment of skillful qualities, with conscience and prudence following along. A knowing one, firm in knowledge, produces right view. Right view produces right purpose. Right purpose produces right speech. Right speech produces right action. Right action produces right livelihood. Right livelihood produces right effort. Right effort produces right mindfulness. Right mindfulness produces right immersion.”",
        "verseLabel": "SN45.1 · Ignorance — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 749",
        "source": "https://suttacentral.net/sn45.1/en/sujato",
        "index": 31,
        "sourceLabel": "SN45.1 · Ignorance — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 749",
        "quoteId": "sa749-knowledge"
      },
      {
        "scene": 5,
        "subtitle": 2,
        "title": "Right Speech | Conscience and Honesty",
        "timeApprox": "03:04–03:13",
        "lines": [
          "This conscience was like welcome rain, washing away his greedy impulse. The kitten decided to begin again."
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tl",
        "verse": "Knowledge leads the attainment of skillful qualities, with conscience and prudence following along. A knowing one, firm in knowledge, produces right view. Right view produces right purpose. Right purpose produces right speech. Right speech produces right action. Right action produces right livelihood. Right livelihood produces right effort. Right effort produces right mindfulness. Right mindfulness produces right immersion.”",
        "verseLabel": "SN45.1 · Ignorance — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 749",
        "source": "https://suttacentral.net/sn45.1/en/sujato",
        "index": 32,
        "sourceLabel": "SN45.1 · Ignorance — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 749",
        "quoteId": "sa749-knowledge"
      },
      {
        "scene": 5,
        "subtitle": 3,
        "title": "Right Speech | Conscience and Honesty",
        "timeApprox": "03:13–03:20",
        "lines": [
          "He gathered his courage, walked up to the black bear guardian, and bowed deeply. ‘I’m sorry. Yesterday I told a lie.’"
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tl",
        "verse": "And what is right speech? Refraining from speech that’s false, backbiting, harsh, or nonsensical. This is called right speech.",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 33,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-speech"
      },
      {
        "scene": 5,
        "subtitle": 4,
        "title": "Right Speech | Conscience and Honesty",
        "timeApprox": "03:20–03:25",
        "lines": [
          "This is the truthfulness of right speech. Being honest lifted the stone from his heart."
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tl",
        "verse": "And what is right speech? Refraining from speech that’s false, backbiting, harsh, or nonsensical. This is called right speech.",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 34,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-speech"
      },
      {
        "scene": 5,
        "subtitle": 5,
        "title": "Right Speech | Conscience and Honesty",
        "timeApprox": "03:25–03:32",
        "lines": [
          "The kitten finally understood that words are a bridge connecting us to each other, rather than a weapon for causing harm."
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tl",
        "verse": "And how is purity fourfold by way of speech? It’s when someone gives up lying. They’re summoned to a council, an assembly, a family meeting, a guild, or to the royal court, and asked to bear witness: ‘Please, my friend, say what you know.’ Not knowing, they say ‘I don’t know.’ Knowing, they say ‘I know.’ Not seeing, they say ‘I don’t see.’ And seeing, they say ‘I see.’ So they don’t deliberately lie for the sake of themselves or another, or for some trivial worldly reason. They give up backbiting. They don’t repeat in one place what they heard in another so as to divide people against each other. Instead, they reconcile those who are divided and support those who are united, delighting in harmony, loving harmony, speaking words that promote harmony. They give up harsh speech. They speak in a way that’s mellow, pleasing to the ear, endearing, going to the heart, polite, and likable and agreeable to the people. They give up talking nonsense. Their words are timely, true, and meaningful, in line with the teaching and training. They say things at the right time which are valuable, reasonable, succinct, and beneficial.",
        "verseLabel": "AN10.176 · With Cunda — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 1039",
        "source": "https://suttacentral.net/an10.176/en/sujato",
        "index": 35,
        "sourceLabel": "AN10.176 · With Cunda — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 1039",
        "quoteId": "sa1039-wholesome-speech"
      },
      {
        "scene": 5,
        "subtitle": 6,
        "title": "Right Speech | Conscience and Honesty",
        "timeApprox": "03:32–03:39",
        "lines": [
          "So he made four promises in his heart: no lying—no deceiving others with false words;"
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tl",
        "verse": "And how is purity fourfold by way of speech? It’s when someone gives up lying. They’re summoned to a council, an assembly, a family meeting, a guild, or to the royal court, and asked to bear witness: ‘Please, my friend, say what you know.’ Not knowing, they say ‘I don’t know.’ Knowing, they say ‘I know.’ Not seeing, they say ‘I don’t see.’ And seeing, they say ‘I see.’ So they don’t deliberately lie for the sake of themselves or another, or for some trivial worldly reason. They give up backbiting. They don’t repeat in one place what they heard in another so as to divide people against each other. Instead, they reconcile those who are divided and support those who are united, delighting in harmony, loving harmony, speaking words that promote harmony. They give up harsh speech. They speak in a way that’s mellow, pleasing to the ear, endearing, going to the heart, polite, and likable and agreeable to the people. They give up talking nonsense. Their words are timely, true, and meaningful, in line with the teaching and training. They say things at the right time which are valuable, reasonable, succinct, and beneficial.",
        "verseLabel": "AN10.176 · With Cunda — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 1039",
        "source": "https://suttacentral.net/an10.176/en/sujato",
        "index": 36,
        "sourceLabel": "AN10.176 · With Cunda — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 1039",
        "quoteId": "sa1039-wholesome-speech"
      },
      {
        "scene": 5,
        "subtitle": 7,
        "title": "Right Speech | Conscience and Honesty",
        "timeApprox": "03:39–03:45",
        "lines": [
          "no divisive speech—no stirring up trouble between friends; no harsh speech—no cruel words that wound the heart;"
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tl",
        "verse": "And how is purity fourfold by way of speech? It’s when someone gives up lying. They’re summoned to a council, an assembly, a family meeting, a guild, or to the royal court, and asked to bear witness: ‘Please, my friend, say what you know.’ Not knowing, they say ‘I don’t know.’ Knowing, they say ‘I know.’ Not seeing, they say ‘I don’t see.’ And seeing, they say ‘I see.’ So they don’t deliberately lie for the sake of themselves or another, or for some trivial worldly reason. They give up backbiting. They don’t repeat in one place what they heard in another so as to divide people against each other. Instead, they reconcile those who are divided and support those who are united, delighting in harmony, loving harmony, speaking words that promote harmony. They give up harsh speech. They speak in a way that’s mellow, pleasing to the ear, endearing, going to the heart, polite, and likable and agreeable to the people. They give up talking nonsense. Their words are timely, true, and meaningful, in line with the teaching and training. They say things at the right time which are valuable, reasonable, succinct, and beneficial.",
        "verseLabel": "AN10.176 · With Cunda — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 1039",
        "source": "https://suttacentral.net/an10.176/en/sujato",
        "index": 37,
        "sourceLabel": "AN10.176 · With Cunda — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 1039",
        "quoteId": "sa1039-wholesome-speech"
      },
      {
        "scene": 5,
        "subtitle": 8,
        "title": "Right Speech | Conscience and Honesty",
        "timeApprox": "03:45–03:53",
        "lines": [
          "and no idle chatter—no wasting time with pointless talk. He would speak words that were kind, true, and useful."
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tl",
        "verse": "And how is purity fourfold by way of speech? It’s when someone gives up lying. They’re summoned to a council, an assembly, a family meeting, a guild, or to the royal court, and asked to bear witness: ‘Please, my friend, say what you know.’ Not knowing, they say ‘I don’t know.’ Knowing, they say ‘I know.’ Not seeing, they say ‘I don’t see.’ And seeing, they say ‘I see.’ So they don’t deliberately lie for the sake of themselves or another, or for some trivial worldly reason. They give up backbiting. They don’t repeat in one place what they heard in another so as to divide people against each other. Instead, they reconcile those who are divided and support those who are united, delighting in harmony, loving harmony, speaking words that promote harmony. They give up harsh speech. They speak in a way that’s mellow, pleasing to the ear, endearing, going to the heart, polite, and likable and agreeable to the people. They give up talking nonsense. Their words are timely, true, and meaningful, in line with the teaching and training. They say things at the right time which are valuable, reasonable, succinct, and beneficial.",
        "verseLabel": "AN10.176 · With Cunda — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 1039",
        "source": "https://suttacentral.net/an10.176/en/sujato",
        "index": 38,
        "sourceLabel": "AN10.176 · With Cunda — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 1039",
        "quoteId": "sa1039-wholesome-speech"
      },
      {
        "scene": 6,
        "subtitle": 1,
        "title": "Right Action | No Stealing, No Killing, No Regrets",
        "timeApprox": "03:53–04:00",
        "lines": [
          "Next, he returned to the river. This time he cut down no trees. He gathered only driftwood that he was allowed to take,"
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tr",
        "verse": "It’s when someone gives up killing living creatures, renouncing the rod and the sword. They’re scrupulous and kind, living full of sympathy for all living beings. They give up stealing. They don’t, with the intention to commit theft, take the wealth or belongings of others from village or wilderness.",
        "verseLabel": "AN10.176 · With Cunda — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 1039",
        "source": "https://suttacentral.net/an10.176/en/sujato",
        "index": 39,
        "sourceLabel": "AN10.176 · With Cunda — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 1039",
        "quoteId": "sa1039-wholesome-action"
      },
      {
        "scene": 6,
        "subtitle": 2,
        "title": "Right Action | No Stealing, No Killing, No Regrets",
        "timeApprox": "04:00–04:06",
        "lines": [
          "respecting what the forest offered. This is refraining from stealing, part of right action."
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tr",
        "verse": "It’s when someone gives up killing living creatures, renouncing the rod and the sword. They’re scrupulous and kind, living full of sympathy for all living beings. They give up stealing. They don’t, with the intention to commit theft, take the wealth or belongings of others from village or wilderness.",
        "verseLabel": "AN10.176 · With Cunda — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 1039",
        "source": "https://suttacentral.net/an10.176/en/sujato",
        "index": 40,
        "sourceLabel": "AN10.176 · With Cunda — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 1039",
        "quoteId": "sa1039-wholesome-action"
      },
      {
        "scene": 6,
        "subtitle": 3,
        "title": "Right Action | No Stealing, No Killing, No Regrets",
        "timeApprox": "04:06–04:13",
        "lines": [
          "When he found a little insect on a piece of wood, he gently moved him to the safety of the grass."
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "bl",
        "verse": "It’s when someone gives up killing living creatures, renouncing the rod and the sword. They’re scrupulous and kind, living full of sympathy for all living beings. They give up stealing. They don’t, with the intention to commit theft, take the wealth or belongings of others from village or wilderness.",
        "verseLabel": "AN10.176 · With Cunda — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 1039",
        "source": "https://suttacentral.net/an10.176/en/sujato",
        "index": 41,
        "sourceLabel": "AN10.176 · With Cunda — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 1039",
        "quoteId": "sa1039-wholesome-action"
      },
      {
        "scene": 6,
        "subtitle": 4,
        "title": "Right Action | No Stealing, No Killing, No Regrets",
        "timeApprox": "04:13–04:18",
        "lines": [
          "This is refraining from killing, part of right action—and a gentle care for life."
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "bl",
        "verse": "It’s when someone gives up killing living creatures, renouncing the rod and the sword. They’re scrupulous and kind, living full of sympathy for all living beings. They give up stealing. They don’t, with the intention to commit theft, take the wealth or belongings of others from village or wilderness.",
        "verseLabel": "AN10.176 · With Cunda — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 1039",
        "source": "https://suttacentral.net/an10.176/en/sujato",
        "index": 42,
        "sourceLabel": "AN10.176 · With Cunda — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 1039",
        "quoteId": "sa1039-wholesome-action"
      },
      {
        "scene": 6,
        "subtitle": 5,
        "title": "Right Action | No Stealing, No Killing, No Regrets",
        "timeApprox": "04:18–04:25",
        "lines": [
          "That night the kitten lay on his repaired raft and slept soundly and sweetly, without nightmares."
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "br",
        "verse": "So, Ānanda, the goal and benefit of skillful ethics is not having regrets. Joy is the goal and benefit of not having regrets. Rapture is the goal and benefit of joy. Tranquility is the goal and benefit of rapture. Bliss is the goal and benefit of tranquility. Immersion is the goal and benefit of bliss. Truly knowing and seeing is the goal and benefit of immersion. Disillusionment is the goal and benefit of truly knowing and seeing. Dispassion is the goal and benefit of disillusionment. And knowledge and vision of freedom is the goal and benefit of dispassion. So, Ānanda, skillful ethics progressively lead up to the highest.”",
        "verseLabel": "AN11.1 · What’s the Goal? — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 42",
        "source": "https://suttacentral.net/an11.1/en/sujato",
        "index": 43,
        "sourceLabel": "AN11.1 · What’s the Goal? — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 42",
        "quoteId": "ma42-no-regrets"
      },
      {
        "scene": 6,
        "subtitle": 6,
        "title": "Right Action | No Stealing, No Killing, No Regrets",
        "timeApprox": "04:25–04:29",
        "lines": [
          "The Buddha shared a secret with the Kālāmas: we do good deeds to find peace in our lives right now, rather than to please a god."
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "br",
        "verse": "When that noble disciple has a mind that’s free of enmity and ill will, uncorrupted and purified, they’ve won four consolations in this very life.",
        "verseLabel": "AN3.65 · With the Kālāmas of Kesamutta — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 16",
        "source": "https://suttacentral.net/an3.65/en/sujato",
        "index": 44,
        "sourceLabel": "AN3.65 · With the Kālāmas of Kesamutta — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 16",
        "quoteId": "ma16-consolations"
      },
      {
        "scene": 6,
        "subtitle": 7,
        "title": "Right Action | No Stealing, No Killing, No Regrets",
        "timeApprox": "04:29–04:35",
        "lines": [
          "When our conduct is clean, our hearts have no cause for regret."
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "br",
        "verse": "When that noble disciple has a mind that’s free of enmity and ill will, uncorrupted and purified, they’ve won four consolations in this very life.",
        "verseLabel": "AN3.65 · With the Kālāmas of Kesamutta — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 16",
        "source": "https://suttacentral.net/an3.65/en/sujato",
        "index": 45,
        "sourceLabel": "AN3.65 · With the Kālāmas of Kesamutta — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 16",
        "quoteId": "ma16-consolations"
      },
      {
        "scene": 6,
        "subtitle": 8,
        "title": "Right Action | No Stealing, No Killing, No Regrets",
        "timeApprox": "04:35–04:42",
        "lines": [
          "A raft called ‘no regrets’ can carry us steadily toward quiet waters."
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "br",
        "verse": "So, Ānanda, the goal and benefit of skillful ethics is not having regrets. Joy is the goal and benefit of not having regrets. Rapture is the goal and benefit of joy. Tranquility is the goal and benefit of rapture. Bliss is the goal and benefit of tranquility. Immersion is the goal and benefit of bliss. Truly knowing and seeing is the goal and benefit of immersion. Disillusionment is the goal and benefit of truly knowing and seeing. Dispassion is the goal and benefit of disillusionment. And knowledge and vision of freedom is the goal and benefit of dispassion. So, Ānanda, skillful ethics progressively lead up to the highest.”",
        "verseLabel": "AN11.1 · What’s the Goal? — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 42",
        "source": "https://suttacentral.net/an11.1/en/sujato",
        "index": 46,
        "sourceLabel": "AN11.1 · What’s the Goal? — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 42",
        "quoteId": "ma42-no-regrets"
      },
      {
        "scene": 7,
        "subtitle": 1,
        "title": "Right Action | Respecting Relationships",
        "timeApprox": "04:42–04:49",
        "lines": [
          "The kitten also learned to respect boundaries. When he saw the partners and families of other animals in the forest,"
        ],
        "image": "../../docs/eightfold-path/assets/07-right-action-swans.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right action? Refraining from killing living creatures, stealing, and unchastity. This is called right action.",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 47,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-action"
      },
      {
        "scene": 7,
        "subtitle": 2,
        "title": "Right Action | Respecting Relationships",
        "timeApprox": "04:49–04:55",
        "lines": [
          "he passed by quietly, without interfering. This is refraining from sexual misconduct, part of right action."
        ],
        "image": "../../docs/eightfold-path/assets/07-right-action-swans.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right action? Refraining from killing living creatures, stealing, and unchastity. This is called right action.",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 48,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-action"
      },
      {
        "scene": 7,
        "subtitle": 3,
        "title": "Right Action | Respecting Relationships",
        "timeApprox": "04:55–05:00",
        "lines": [
          "Protecting other people’s commitments and intimate relationships also protects the purity of our own hearts."
        ],
        "image": "../../docs/eightfold-path/assets/07-right-action-swans.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right action? Refraining from killing living creatures, stealing, and unchastity. This is called right action.",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 49,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-action"
      },
      {
        "scene": 8,
        "subtitle": 1,
        "title": "Right Livelihood | Clean and Honest Necessities",
        "timeApprox": "05:00–05:07",
        "lines": [
          "The raft was ready, but the river crossing would be long. The kitten needed to keep up his strength."
        ],
        "image": "../../docs/eightfold-path/assets/08-right-livelihood.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right livelihood? It’s when a noble disciple gives up wrong livelihood and earns a living by right livelihood. This is called right livelihood.",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 50,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-livelihood"
      },
      {
        "scene": 8,
        "subtitle": 2,
        "title": "Right Livelihood | Clean and Honest Necessities",
        "timeApprox": "05:07–05:12",
        "lines": [
          "This is right livelihood: choosing an honest, wholesome way to support life."
        ],
        "image": "../../docs/eightfold-path/assets/08-right-livelihood.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right livelihood? It’s when a noble disciple gives up wrong livelihood and earns a living by right livelihood. This is called right livelihood.",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 51,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-livelihood"
      },
      {
        "scene": 8,
        "subtitle": 3,
        "title": "Right Livelihood | Clean and Honest Necessities",
        "timeApprox": "05:12–05:18",
        "lines": [
          "In this forest, some animals set traps or stole from others to get food."
        ],
        "image": "../../docs/eightfold-path/assets/08-right-livelihood.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right livelihood? It’s when a noble disciple gives up wrong livelihood and earns a living by right livelihood. This is called right livelihood.",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 52,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-livelihood"
      },
      {
        "scene": 8,
        "subtitle": 4,
        "title": "Right Livelihood | Clean and Honest Necessities",
        "timeApprox": "05:18–05:24",
        "lines": [
          "But the kitten remembered the map’s guidance: ‘Unclean food can make the body ill;"
        ],
        "image": "../../docs/eightfold-path/assets/08-right-livelihood.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right livelihood? It’s when a noble disciple gives up wrong livelihood and earns a living by right livelihood. This is called right livelihood.",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 53,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-livelihood"
      },
      {
        "scene": 8,
        "subtitle": 5,
        "title": "Right Livelihood | Clean and Honest Necessities",
        "timeApprox": "05:24–05:28",
        "lines": [
          "food obtained by causing harm makes the heart heavy.’"
        ],
        "image": "../../docs/eightfold-path/assets/08-right-livelihood.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right livelihood? It’s when a noble disciple gives up wrong livelihood and earns a living by right livelihood. This is called right livelihood.",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 54,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-livelihood"
      },
      {
        "scene": 8,
        "subtitle": 6,
        "title": "Right Livelihood | Clean and Honest Necessities",
        "timeApprox": "05:28–05:34",
        "lines": [
          "So, through honest work, he earned just enough fruit and medicinal herbs."
        ],
        "image": "../../docs/eightfold-path/assets/08-right-livelihood.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right livelihood? It’s when a noble disciple gives up wrong livelihood and earns a living by right livelihood. This is called right livelihood.",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 55,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-livelihood"
      },
      {
        "scene": 8,
        "subtitle": 7,
        "title": "Right Livelihood | Clean and Honest Necessities",
        "timeApprox": "05:34–05:38",
        "lines": [
          "He was not greedy, and he did not hoard more treasure than he needed."
        ],
        "image": "../../docs/eightfold-path/assets/08-right-livelihood.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right livelihood? It’s when a noble disciple gives up wrong livelihood and earns a living by right livelihood. This is called right livelihood.",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 56,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-livelihood"
      },
      {
        "scene": 8,
        "subtitle": 8,
        "title": "Right Livelihood | Clean and Honest Necessities",
        "timeApprox": "05:38–05:42",
        "lines": [
          "The Buddha taught us to obtain life’s necessities honestly and to keep desire within bounds."
        ],
        "image": "../../docs/eightfold-path/assets/08-right-livelihood.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right livelihood? It’s when a noble disciple gives up wrong livelihood and earns a living by right livelihood. This is called right livelihood.",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 57,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-livelihood"
      },
      {
        "scene": 8,
        "subtitle": 9,
        "title": "Right Livelihood | Clean and Honest Necessities",
        "timeApprox": "05:42–05:49",
        "lines": [
          "With a light, clean pack, we can keep our balance in the wind and waves on the way to the far shore, without sinking."
        ],
        "image": "../../docs/eightfold-path/assets/08-right-livelihood.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right livelihood? It’s when a noble disciple gives up wrong livelihood and earns a living by right livelihood. This is called right livelihood.",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 58,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-livelihood"
      },
      {
        "scene": 9,
        "subtitle": 1,
        "title": "Right Effort | Paddling Against the Current",
        "timeApprox": "05:49–05:55",
        "lines": [
          "At last the raft entered the water. But the kitten found that the current was stronger than he had imagined."
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right effort? It’s when a mendicant generates enthusiasm, tries, makes an effort, exerts the mind, and strives so that bad, unskillful qualities don’t arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that bad, unskillful qualities that have arisen are given up. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed. This is called right effort.",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 59,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-effort"
      },
      {
        "scene": 9,
        "subtitle": 2,
        "title": "Right Effort | Paddling Against the Current",
        "timeApprox": "05:55–06:01",
        "lines": [
          "This great river called the round of rebirth keeps trying to sweep us downstream,"
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right effort? It’s when a mendicant generates enthusiasm, tries, makes an effort, exerts the mind, and strives so that bad, unskillful qualities don’t arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that bad, unskillful qualities that have arisen are given up. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed. This is called right effort.",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 60,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-effort"
      },
      {
        "scene": 9,
        "subtitle": 3,
        "title": "Right Effort | Paddling Against the Current",
        "timeApprox": "06:01–06:05",
        "lines": [
          "back to the old place filled with craving and darkness."
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right effort? It’s when a mendicant generates enthusiasm, tries, makes an effort, exerts the mind, and strives so that bad, unskillful qualities don’t arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that bad, unskillful qualities that have arisen are given up. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed. This is called right effort.",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 61,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-effort"
      },
      {
        "scene": 9,
        "subtitle": 4,
        "title": "Right Effort | Paddling Against the Current",
        "timeApprox": "06:05–06:10",
        "lines": [
          "Now we need right effort: putting our energy in the right direction."
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right effort? It’s when a mendicant generates enthusiasm, tries, makes an effort, exerts the mind, and strives so that bad, unskillful qualities don’t arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that bad, unskillful qualities that have arisen are given up. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed. This is called right effort.",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 62,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-effort"
      },
      {
        "scene": 9,
        "subtitle": 5,
        "title": "Right Effort | Paddling Against the Current",
        "timeApprox": "06:10–06:15",
        "lines": [
          "In the past, we worked hard, too—busy chasing pleasure and running away from pain,"
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "They make an effort to give up wrong view and embrace right view: that’s their right effort. Mindfully they give up wrong view and embrace right view: that’s their right mindfulness. So these three things keep running and circling around right view, namely: right view, right effort, and right mindfulness.",
        "verseLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "source": "https://suttacentral.net/mn117/en/sujato",
        "index": 63,
        "sourceLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "quoteId": "sa785-effort"
      },
      {
        "scene": 9,
        "subtitle": 6,
        "title": "Right Effort | Paddling Against the Current",
        "timeApprox": "06:15–06:20",
        "lines": [
          "only to grow more tired. This is worldly effort that is still accompanied by defilements."
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "They make an effort to give up wrong view and embrace right view: that’s their right effort. Mindfully they give up wrong view and embrace right view: that’s their right mindfulness. So these three things keep running and circling around right view, namely: right view, right effort, and right mindfulness.",
        "verseLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "source": "https://suttacentral.net/mn117/en/sujato",
        "index": 64,
        "sourceLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "quoteId": "sa785-effort"
      },
      {
        "scene": 9,
        "subtitle": 7,
        "title": "Right Effort | Paddling Against the Current",
        "timeApprox": "06:20–06:28",
        "lines": [
          "Now the kitten’s effort had a new goal: going against the current. This is transcendent effort, free of defilements."
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "They make an effort to give up wrong view and embrace right view: that’s their right effort. Mindfully they give up wrong view and embrace right view: that’s their right mindfulness. So these three things keep running and circling around right view, namely: right view, right effort, and right mindfulness.",
        "verseLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "source": "https://suttacentral.net/mn117/en/sujato",
        "index": 65,
        "sourceLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "quoteId": "sa785-effort"
      },
      {
        "scene": 9,
        "subtitle": 8,
        "title": "Right Effort | Paddling Against the Current",
        "timeApprox": "06:28–06:34",
        "lines": [
          "It takes steady strength: when a log of unskillful thoughts drifts toward us, we push it away;"
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right effort? It’s when a mendicant generates enthusiasm, tries, makes an effort, exerts the mind, and strives so that bad, unskillful qualities don’t arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that bad, unskillful qualities that have arisen are given up. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed. This is called right effort.",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 777",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 66,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 777",
        "quoteId": "sa777-four-efforts"
      },
      {
        "scene": 9,
        "subtitle": 9,
        "title": "Right Effort | Paddling Against the Current",
        "timeApprox": "06:34–06:38",
        "lines": [
          "when we see a clear channel of skillful thoughts, we paddle toward it with all our strength."
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right effort? It’s when a mendicant generates enthusiasm, tries, makes an effort, exerts the mind, and strives so that bad, unskillful qualities don’t arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that bad, unskillful qualities that have arisen are given up. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed. This is called right effort.",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 777",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 67,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 777",
        "quoteId": "sa777-four-efforts"
      },
      {
        "scene": 9,
        "subtitle": 10,
        "title": "Right Effort | Paddling Against the Current",
        "timeApprox": "06:38–06:45",
        "lines": [
          "This is a resolve to keep our hearts from drifting with the current, beyond mere brute force. The Buddha urged us to keep going without rest."
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right effort? It’s when a mendicant generates enthusiasm, tries, makes an effort, exerts the mind, and strives so that bad, unskillful qualities don’t arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that bad, unskillful qualities that have arisen are given up. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed. This is called right effort.",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 777",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 68,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 777",
        "quoteId": "sa777-four-efforts"
      },
      {
        "scene": 9,
        "subtitle": 11,
        "title": "Right Effort | Paddling Against the Current",
        "timeApprox": "06:45–06:50",
        "lines": [
          "In the rushing stream of birth and death, the moment we stop, we slip backward."
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right effort? It’s when a mendicant generates enthusiasm, tries, makes an effort, exerts the mind, and strives so that bad, unskillful qualities don’t arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that bad, unskillful qualities that have arisen are given up. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed. This is called right effort.",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 777",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 69,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 777",
        "quoteId": "sa777-four-efforts"
      },
      {
        "scene": 9,
        "subtitle": 12,
        "title": "Right Effort | Paddling Against the Current",
        "timeApprox": "06:50–06:55",
        "lines": [
          "We hold the paddle firmly and keep rowing. This courage to keep going, without turning back,"
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right effort? It’s when a mendicant generates enthusiasm, tries, makes an effort, exerts the mind, and strives so that bad, unskillful qualities don’t arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that bad, unskillful qualities that have arisen are given up. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed. This is called right effort.",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 777",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 70,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 777",
        "quoteId": "sa777-four-efforts"
      },
      {
        "scene": 9,
        "subtitle": 13,
        "title": "Right Effort | Paddling Against the Current",
        "timeApprox": "06:55–06:59",
        "lines": [
          "will carry us through the wind and waves to the far shore."
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right effort? It’s when a mendicant generates enthusiasm, tries, makes an effort, exerts the mind, and strives so that bad, unskillful qualities don’t arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that bad, unskillful qualities that have arisen are given up. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed. This is called right effort.",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 777",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 71,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 777",
        "quoteId": "sa777-four-efforts"
      },
      {
        "scene": 10,
        "subtitle": 1,
        "title": "Right Mindfulness | Remembering the Way, Seeing the Waves",
        "timeApprox": "06:59–07:05",
        "lines": [
          "As the raft moves against the current, we need an alert gatekeeper called right mindfulness."
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right mindfulness? It’s when a mendicant meditates by observing an aspect of the body—keen, aware, and mindful, rid of covetousness and displeasure for the world. They meditate observing an aspect of feelings—keen, aware, and mindful, rid of covetousness and displeasure for the world. They meditate observing an aspect of the mind—keen, aware, and mindful, rid of covetousness and displeasure for the world. They meditate observing an aspect of principles—keen, aware, and mindful, rid of covetousness and displeasure for the world. This is called right mindfulness.",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 72,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-mindfulness"
      },
      {
        "scene": 10,
        "subtitle": 2,
        "title": "Right Mindfulness | Remembering the Way, Seeing the Waves",
        "timeApprox": "07:05–07:10",
        "lines": [
          "The kitten stood at the bow with his eyes wide open, always watching over two important tasks."
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right mindfulness? It’s when a mendicant meditates by observing an aspect of the body—keen, aware, and mindful, rid of covetousness and displeasure for the world. They meditate observing an aspect of feelings—keen, aware, and mindful, rid of covetousness and displeasure for the world. They meditate observing an aspect of the mind—keen, aware, and mindful, rid of covetousness and displeasure for the world. They meditate observing an aspect of principles—keen, aware, and mindful, rid of covetousness and displeasure for the world. This is called right mindfulness.",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 73,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-mindfulness"
      },
      {
        "scene": 10,
        "subtitle": 3,
        "title": "Right Mindfulness | Remembering the Way, Seeing the Waves",
        "timeApprox": "07:10–07:18",
        "lines": [
          "The first task is remembering—worldly mindfulness: remembering the map in our paws and where we mean to go."
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "They make an effort to give up wrong view and embrace right view: that’s their right effort. Mindfully they give up wrong view and embrace right view: that’s their right mindfulness. So these three things keep running and circling around right view, namely: right view, right effort, and right mindfulness.",
        "verseLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "source": "https://suttacentral.net/mn117/en/sujato",
        "index": 74,
        "sourceLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "quoteId": "sa785-mindfulness"
      },
      {
        "scene": 10,
        "subtitle": 4,
        "title": "Right Mindfulness | Remembering the Way, Seeing the Waves",
        "timeApprox": "07:18–07:24",
        "lines": [
          "If we get distracted, like a restless monkey reaching for a branch along the bank,"
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "They make an effort to give up wrong view and embrace right view: that’s their right effort. Mindfully they give up wrong view and embrace right view: that’s their right mindfulness. So these three things keep running and circling around right view, namely: right view, right effort, and right mindfulness.",
        "verseLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "source": "https://suttacentral.net/mn117/en/sujato",
        "index": 75,
        "sourceLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "quoteId": "sa785-mindfulness"
      },
      {
        "scene": 10,
        "subtitle": 5,
        "title": "Right Mindfulness | Remembering the Way, Seeing the Waves",
        "timeApprox": "07:24–07:29",
        "lines": [
          "mindfulness gently reminds us, ‘Come back! That isn’t the way we’re going.’"
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "They make an effort to give up wrong view and embrace right view: that’s their right effort. Mindfully they give up wrong view and embrace right view: that’s their right mindfulness. So these three things keep running and circling around right view, namely: right view, right effort, and right mindfulness.",
        "verseLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "source": "https://suttacentral.net/mn117/en/sujato",
        "index": 76,
        "sourceLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "quoteId": "sa785-mindfulness"
      },
      {
        "scene": 10,
        "subtitle": 6,
        "title": "Right Mindfulness | Remembering the Way, Seeing the Waves",
        "timeApprox": "07:29–07:32",
        "lines": [
          "The second task is seeing clearly—transcendent mindfulness:"
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "They make an effort to give up wrong view and embrace right view: that’s their right effort. Mindfully they give up wrong view and embrace right view: that’s their right mindfulness. So these three things keep running and circling around right view, namely: right view, right effort, and right mindfulness.",
        "verseLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "source": "https://suttacentral.net/mn117/en/sujato",
        "index": 77,
        "sourceLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "quoteId": "sa785-mindfulness"
      },
      {
        "scene": 10,
        "subtitle": 7,
        "title": "Right Mindfulness | Remembering the Way, Seeing the Waves",
        "timeApprox": "07:32–07:37",
        "lines": [
          "on this river, great waves called craving and anger can strike at any time."
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "They make an effort to give up wrong view and embrace right view: that’s their right effort. Mindfully they give up wrong view and embrace right view: that’s their right mindfulness. So these three things keep running and circling around right view, namely: right view, right effort, and right mindfulness.",
        "verseLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "source": "https://suttacentral.net/mn117/en/sujato",
        "index": 78,
        "sourceLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "quoteId": "sa785-mindfulness"
      },
      {
        "scene": 10,
        "subtitle": 8,
        "title": "Right Mindfulness | Remembering the Way, Seeing the Waves",
        "timeApprox": "07:37–07:42",
        "lines": [
          "Without seeing clearly, we can easily be swept into the water and swallow its poison."
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "They make an effort to give up wrong view and embrace right view: that’s their right effort. Mindfully they give up wrong view and embrace right view: that’s their right mindfulness. So these three things keep running and circling around right view, namely: right view, right effort, and right mindfulness.",
        "verseLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "source": "https://suttacentral.net/mn117/en/sujato",
        "index": 79,
        "sourceLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "quoteId": "sa785-mindfulness"
      },
      {
        "scene": 10,
        "subtitle": 9,
        "title": "Right Mindfulness | Remembering the Way, Seeing the Waves",
        "timeApprox": "07:42–07:48",
        "lines": [
          "With mindfulness, the kitten could clearly see each wave as it approached."
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "They make an effort to give up wrong view and embrace right view: that’s their right effort. Mindfully they give up wrong view and embrace right view: that’s their right mindfulness. So these three things keep running and circling around right view, namely: right view, right effort, and right mindfulness.",
        "verseLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "source": "https://suttacentral.net/mn117/en/sujato",
        "index": 80,
        "sourceLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "quoteId": "sa785-mindfulness"
      },
      {
        "scene": 10,
        "subtitle": 10,
        "title": "Right Mindfulness | Remembering the Way, Seeing the Waves",
        "timeApprox": "07:48–07:51",
        "lines": [
          "He looked at the waves with the wisdom of the four noble truths:"
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "They make an effort to give up wrong view and embrace right view: that’s their right effort. Mindfully they give up wrong view and embrace right view: that’s their right mindfulness. So these three things keep running and circling around right view, namely: right view, right effort, and right mindfulness.",
        "verseLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "source": "https://suttacentral.net/mn117/en/sujato",
        "index": 81,
        "sourceLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "quoteId": "sa785-mindfulness"
      },
      {
        "scene": 10,
        "subtitle": 11,
        "title": "Right Mindfulness | Remembering the Way, Seeing the Waves",
        "timeApprox": "07:51–07:56",
        "lines": [
          "‘Oh! Here is a wave of anger—suffering. It arose because I don’t like being splashed—the origin of suffering.’"
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "They make an effort to give up wrong view and embrace right view: that’s their right effort. Mindfully they give up wrong view and embrace right view: that’s their right mindfulness. So these three things keep running and circling around right view, namely: right view, right effort, and right mindfulness.",
        "verseLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "source": "https://suttacentral.net/mn117/en/sujato",
        "index": 82,
        "sourceLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "quoteId": "sa785-mindfulness"
      },
      {
        "scene": 10,
        "subtitle": 12,
        "title": "Right Mindfulness | Remembering the Way, Seeing the Waves",
        "timeApprox": "07:56–08:01",
        "lines": [
          "Because he could see it, he was not swept away. He did not lose his temper at the waves,"
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "They make an effort to give up wrong view and embrace right view: that’s their right effort. Mindfully they give up wrong view and embrace right view: that’s their right mindfulness. So these three things keep running and circling around right view, namely: right view, right effort, and right mindfulness.",
        "verseLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "source": "https://suttacentral.net/mn117/en/sujato",
        "index": 83,
        "sourceLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "quoteId": "sa785-mindfulness"
      },
      {
        "scene": 10,
        "subtitle": 13,
        "title": "Right Mindfulness | Remembering the Way, Seeing the Waves",
        "timeApprox": "08:01–08:09",
        "lines": [
          "and he did not jump into the water to chase them. He simply stood steadily and let them flow past the raft."
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "They make an effort to give up wrong view and embrace right view: that’s their right effort. Mindfully they give up wrong view and embrace right view: that’s their right mindfulness. So these three things keep running and circling around right view, namely: right view, right effort, and right mindfulness.",
        "verseLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "source": "https://suttacentral.net/mn117/en/sujato",
        "index": 84,
        "sourceLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "quoteId": "sa785-mindfulness"
      },
      {
        "scene": 10,
        "subtitle": 14,
        "title": "Right Mindfulness | Remembering the Way, Seeing the Waves",
        "timeApprox": "08:09–08:14",
        "lines": [
          "This clear awareness guards the raft and keeps the heart steady amid the wind and waves."
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "They make an effort to give up wrong view and embrace right view: that’s their right effort. Mindfully they give up wrong view and embrace right view: that’s their right mindfulness. So these three things keep running and circling around right view, namely: right view, right effort, and right mindfulness.",
        "verseLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "source": "https://suttacentral.net/mn117/en/sujato",
        "index": 85,
        "sourceLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "quoteId": "sa785-mindfulness"
      },
      {
        "scene": 11,
        "subtitle": 1,
        "title": "Right Immersion | Clear, Still Water",
        "timeApprox": "08:14–08:20",
        "lines": [
          "After paddling hard with right effort and keeping watch with right mindfulness,"
        ],
        "image": "../../docs/eightfold-path/assets/11-right-concentration.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right immersion? It’s when a mendicant, quite secluded from sensual pleasures, secluded from unskillful qualities, enters and remains in the first absorption, which has the rapture and bliss born of seclusion, while placing the mind and keeping it connected. As the placing of the mind and keeping it connected are stilled, they enter and remain in the second absorption, which has the rapture and bliss born of immersion, with internal clarity and mind at one, without placing the mind and keeping it connected. And with the fading away of rapture, they enter and remain in the third absorption, where they meditate with equanimity, mindful and aware, experiencing for themselves the bliss of which the noble ones declare, ‘Equanimous and mindful, one meditates in bliss.’ With the giving up of pleasure and pain and the disappearance of former happiness and sadness, they enter and remain in the fourth absorption, without pleasure or pain, with pure equanimity and mindfulness. This is called right immersion.”",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 86,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-immersion"
      },
      {
        "scene": 11,
        "subtitle": 2,
        "title": "Right Immersion | Clear, Still Water",
        "timeApprox": "08:20–08:25",
        "lines": [
          "the kitten finally reached an extraordinary stretch of water."
        ],
        "image": "../../docs/eightfold-path/assets/11-right-concentration.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right immersion? It’s when a mendicant, quite secluded from sensual pleasures, secluded from unskillful qualities, enters and remains in the first absorption, which has the rapture and bliss born of seclusion, while placing the mind and keeping it connected. As the placing of the mind and keeping it connected are stilled, they enter and remain in the second absorption, which has the rapture and bliss born of immersion, with internal clarity and mind at one, without placing the mind and keeping it connected. And with the fading away of rapture, they enter and remain in the third absorption, where they meditate with equanimity, mindful and aware, experiencing for themselves the bliss of which the noble ones declare, ‘Equanimous and mindful, one meditates in bliss.’ With the giving up of pleasure and pain and the disappearance of former happiness and sadness, they enter and remain in the fourth absorption, without pleasure or pain, with pure equanimity and mindfulness. This is called right immersion.”",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 87,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-immersion"
      },
      {
        "scene": 11,
        "subtitle": 3,
        "title": "Right Immersion | Clear, Still Water",
        "timeApprox": "08:25–08:30",
        "lines": [
          "Here there was no wind and no wave. This is right immersion."
        ],
        "image": "../../docs/eightfold-path/assets/11-right-concentration.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right immersion? It’s when a mendicant, quite secluded from sensual pleasures, secluded from unskillful qualities, enters and remains in the first absorption, which has the rapture and bliss born of seclusion, while placing the mind and keeping it connected. As the placing of the mind and keeping it connected are stilled, they enter and remain in the second absorption, which has the rapture and bliss born of immersion, with internal clarity and mind at one, without placing the mind and keeping it connected. And with the fading away of rapture, they enter and remain in the third absorption, where they meditate with equanimity, mindful and aware, experiencing for themselves the bliss of which the noble ones declare, ‘Equanimous and mindful, one meditates in bliss.’ With the giving up of pleasure and pain and the disappearance of former happiness and sadness, they enter and remain in the fourth absorption, without pleasure or pain, with pure equanimity and mindfulness. This is called right immersion.”",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 88,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-immersion"
      },
      {
        "scene": 11,
        "subtitle": 4,
        "title": "Right Immersion | Clear, Still Water",
        "timeApprox": "08:30–08:36",
        "lines": [
          "Our minds used to be like a cup of muddy, shaking water: we could see nothing clearly."
        ],
        "image": "../../docs/eightfold-path/assets/11-right-concentration.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right immersion? It’s when a mendicant, quite secluded from sensual pleasures, secluded from unskillful qualities, enters and remains in the first absorption, which has the rapture and bliss born of seclusion, while placing the mind and keeping it connected. As the placing of the mind and keeping it connected are stilled, they enter and remain in the second absorption, which has the rapture and bliss born of immersion, with internal clarity and mind at one, without placing the mind and keeping it connected. And with the fading away of rapture, they enter and remain in the third absorption, where they meditate with equanimity, mindful and aware, experiencing for themselves the bliss of which the noble ones declare, ‘Equanimous and mindful, one meditates in bliss.’ With the giving up of pleasure and pain and the disappearance of former happiness and sadness, they enter and remain in the fourth absorption, without pleasure or pain, with pure equanimity and mindfulness. This is called right immersion.”",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 89,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-immersion"
      },
      {
        "scene": 11,
        "subtitle": 5,
        "title": "Right Immersion | Clear, Still Water",
        "timeApprox": "08:36–08:43",
        "lines": [
          "Now, as we stop grasping at will and are no longer stirred by our emotions, the water finally grows completely still."
        ],
        "image": "../../docs/eightfold-path/assets/11-right-concentration.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right immersion? It’s when a mendicant, quite secluded from sensual pleasures, secluded from unskillful qualities, enters and remains in the first absorption, which has the rapture and bliss born of seclusion, while placing the mind and keeping it connected. As the placing of the mind and keeping it connected are stilled, they enter and remain in the second absorption, which has the rapture and bliss born of immersion, with internal clarity and mind at one, without placing the mind and keeping it connected. And with the fading away of rapture, they enter and remain in the third absorption, where they meditate with equanimity, mindful and aware, experiencing for themselves the bliss of which the noble ones declare, ‘Equanimous and mindful, one meditates in bliss.’ With the giving up of pleasure and pain and the disappearance of former happiness and sadness, they enter and remain in the fourth absorption, without pleasure or pain, with pure equanimity and mindfulness. This is called right immersion.”",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 90,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-immersion"
      },
      {
        "scene": 11,
        "subtitle": 6,
        "title": "Right Immersion | Clear, Still Water",
        "timeApprox": "08:43–08:48",
        "lines": [
          "The kitten gathered his mind and rested in this deep stillness."
        ],
        "image": "../../docs/eightfold-path/assets/11-right-concentration.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right immersion? It’s when a mendicant, quite secluded from sensual pleasures, secluded from unskillful qualities, enters and remains in the first absorption, which has the rapture and bliss born of seclusion, while placing the mind and keeping it connected. As the placing of the mind and keeping it connected are stilled, they enter and remain in the second absorption, which has the rapture and bliss born of immersion, with internal clarity and mind at one, without placing the mind and keeping it connected. And with the fading away of rapture, they enter and remain in the third absorption, where they meditate with equanimity, mindful and aware, experiencing for themselves the bliss of which the noble ones declare, ‘Equanimous and mindful, one meditates in bliss.’ With the giving up of pleasure and pain and the disappearance of former happiness and sadness, they enter and remain in the fourth absorption, without pleasure or pain, with pure equanimity and mindfulness. This is called right immersion.”",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 91,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-immersion"
      },
      {
        "scene": 11,
        "subtitle": 7,
        "title": "Right Immersion | Clear, Still Water",
        "timeApprox": "08:48–08:52",
        "lines": [
          "This is more than relaxation. It is a profound collectedness of mind."
        ],
        "image": "../../docs/eightfold-path/assets/11-right-concentration.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "And what is right immersion? It’s when a mendicant, quite secluded from sensual pleasures, secluded from unskillful qualities, enters and remains in the first absorption, which has the rapture and bliss born of seclusion, while placing the mind and keeping it connected. As the placing of the mind and keeping it connected are stilled, they enter and remain in the second absorption, which has the rapture and bliss born of immersion, with internal clarity and mind at one, without placing the mind and keeping it connected. And with the fading away of rapture, they enter and remain in the third absorption, where they meditate with equanimity, mindful and aware, experiencing for themselves the bliss of which the noble ones declare, ‘Equanimous and mindful, one meditates in bliss.’ With the giving up of pleasure and pain and the disappearance of former happiness and sadness, they enter and remain in the fourth absorption, without pleasure or pain, with pure equanimity and mindfulness. This is called right immersion.”",
        "verseLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "index": 92,
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "quoteId": "sa784-immersion"
      },
      {
        "scene": 11,
        "subtitle": 8,
        "title": "Right Immersion | Clear, Still Water",
        "timeApprox": "08:52–08:59",
        "lines": [
          "The Buddha taught that immersion lets us see things as they truly are. Like this mirrorlike water before us,"
        ],
        "image": "../../docs/eightfold-path/assets/11-right-concentration.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "Truly knowing and seeing is the goal and benefit of immersion. Disillusionment is the goal and benefit of truly knowing and seeing. Dispassion is the goal and benefit of disillusionment. And knowledge and vision of freedom is the goal and benefit of dispassion. So, Ānanda, skillful ethics progressively lead up to the highest.”",
        "verseLabel": "AN11.1 · What’s the Goal? — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 42",
        "source": "https://suttacentral.net/an11.1/en/sujato",
        "index": 93,
        "sourceLabel": "AN11.1 · What’s the Goal? — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 42",
        "quoteId": "ma42-insight"
      },
      {
        "scene": 11,
        "subtitle": 9,
        "title": "Right Immersion | Clear, Still Water",
        "timeApprox": "08:59–09:04",
        "lines": [
          "only when the ripples have completely vanished can the truth of the four noble truths, like the moon above,"
        ],
        "image": "../../docs/eightfold-path/assets/11-right-concentration.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "Truly knowing and seeing is the goal and benefit of immersion. Disillusionment is the goal and benefit of truly knowing and seeing. Dispassion is the goal and benefit of disillusionment. And knowledge and vision of freedom is the goal and benefit of dispassion. So, Ānanda, skillful ethics progressively lead up to the highest.”",
        "verseLabel": "AN11.1 · What’s the Goal? — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 42",
        "source": "https://suttacentral.net/an11.1/en/sujato",
        "index": 94,
        "sourceLabel": "AN11.1 · What’s the Goal? — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 42",
        "quoteId": "ma42-insight"
      },
      {
        "scene": 11,
        "subtitle": 10,
        "title": "Right Immersion | Clear, Still Water",
        "timeApprox": "09:04–09:09",
        "lines": [
          "be reflected fully in our hearts, without distortion."
        ],
        "image": "../../docs/eightfold-path/assets/11-right-concentration.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "Truly knowing and seeing is the goal and benefit of immersion. Disillusionment is the goal and benefit of truly knowing and seeing. Dispassion is the goal and benefit of disillusionment. And knowledge and vision of freedom is the goal and benefit of dispassion. So, Ānanda, skillful ethics progressively lead up to the highest.”",
        "verseLabel": "AN11.1 · What’s the Goal? — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 42",
        "source": "https://suttacentral.net/an11.1/en/sujato",
        "index": 95,
        "sourceLabel": "AN11.1 · What’s the Goal? — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 42",
        "quoteId": "ma42-insight"
      },
      {
        "scene": 11,
        "subtitle": 11,
        "title": "Right Immersion | Clear, Still Water",
        "timeApprox": "09:09–09:14",
        "lines": [
          "At last, in the clear moonlight, the raft carried the kitten steadily toward the far shore."
        ],
        "image": "../../docs/eightfold-path/assets/11-right-concentration.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "Truly knowing and seeing is the goal and benefit of immersion. Disillusionment is the goal and benefit of truly knowing and seeing. Dispassion is the goal and benefit of disillusionment. And knowledge and vision of freedom is the goal and benefit of dispassion. So, Ānanda, skillful ethics progressively lead up to the highest.”",
        "verseLabel": "AN11.1 · What’s the Goal? — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 42",
        "source": "https://suttacentral.net/an11.1/en/sujato",
        "index": 96,
        "sourceLabel": "AN11.1 · What’s the Goal? — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 42",
        "quoteId": "ma42-insight"
      },
      {
        "scene": 12,
        "subtitle": 1,
        "title": "Reaching the Shore | The Raft and Equanimity",
        "timeApprox": "09:14–09:21",
        "lines": [
          "Finally the raft gently touched the sand on the opposite bank. The kitten had reached safety."
        ],
        "image": "../../docs/eightfold-path/assets/12-leaving-raft.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "In the same way, I have taught a simile of the teaching as a raft: for crossing over, not for holding on. By understanding the simile of the raft, you will even give up the teachings, let alone what is not the teachings.",
        "verseLabel": "MN22 · The Simile of the Cobra — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 200",
        "source": "https://suttacentral.net/mn22/en/sujato",
        "index": 97,
        "sourceLabel": "MN22 · The Simile of the Cobra — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 200",
        "quoteId": "ma200-raft"
      },
      {
        "scene": 12,
        "subtitle": 2,
        "title": "Reaching the Shore | The Raft and Equanimity",
        "timeApprox": "09:21–09:24",
        "lines": [
          "Then one last question arose:"
        ],
        "image": "../../docs/eightfold-path/assets/12-leaving-raft.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "In the same way, I have taught a simile of the teaching as a raft: for crossing over, not for holding on. By understanding the simile of the raft, you will even give up the teachings, let alone what is not the teachings.",
        "verseLabel": "MN22 · The Simile of the Cobra — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 200",
        "source": "https://suttacentral.net/mn22/en/sujato",
        "index": 98,
        "sourceLabel": "MN22 · The Simile of the Cobra — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 200",
        "quoteId": "ma200-raft"
      },
      {
        "scene": 12,
        "subtitle": 3,
        "title": "Reaching the Shore | The Raft and Equanimity",
        "timeApprox": "09:24–09:30",
        "lines": [
          "what should we do with the raft that has carried us through all those storms?"
        ],
        "image": "../../docs/eightfold-path/assets/12-leaving-raft.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "In the same way, I have taught a simile of the teaching as a raft: for crossing over, not for holding on. By understanding the simile of the raft, you will even give up the teachings, let alone what is not the teachings.",
        "verseLabel": "MN22 · The Simile of the Cobra — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 200",
        "source": "https://suttacentral.net/mn22/en/sujato",
        "index": 99,
        "sourceLabel": "MN22 · The Simile of the Cobra — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 200",
        "quoteId": "ma200-raft"
      },
      {
        "scene": 12,
        "subtitle": 4,
        "title": "Reaching the Shore | The Raft and Equanimity",
        "timeApprox": "09:30–09:33",
        "lines": [
          "Should we put it on our backs and carry it on our journey?"
        ],
        "image": "../../docs/eightfold-path/assets/12-leaving-raft.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "In the same way, I have taught a simile of the teaching as a raft: for crossing over, not for holding on. By understanding the simile of the raft, you will even give up the teachings, let alone what is not the teachings.",
        "verseLabel": "MN22 · The Simile of the Cobra — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 200",
        "source": "https://suttacentral.net/mn22/en/sujato",
        "index": 100,
        "sourceLabel": "MN22 · The Simile of the Cobra — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 200",
        "quoteId": "ma200-raft"
      },
      {
        "scene": 12,
        "subtitle": 5,
        "title": "Reaching the Shore | The Raft and Equanimity",
        "timeApprox": "09:33–09:41",
        "lines": [
          "No, that would be too heavy. The Buddha smiled and taught: we cross the river to reach the shore; once there, we should let go."
        ],
        "image": "../../docs/eightfold-path/assets/12-leaving-raft.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "In the same way, I have taught a simile of the teaching as a raft: for crossing over, not for holding on. By understanding the simile of the raft, you will even give up the teachings, let alone what is not the teachings.",
        "verseLabel": "MN22 · The Simile of the Cobra — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 200",
        "source": "https://suttacentral.net/mn22/en/sujato",
        "index": 101,
        "sourceLabel": "MN22 · The Simile of the Cobra — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 200",
        "quoteId": "ma200-raft"
      },
      {
        "scene": 12,
        "subtitle": 6,
        "title": "Reaching the Shore | The Raft and Equanimity",
        "timeApprox": "09:41–09:46",
        "lines": [
          "So the kitten turned back and bowed in deep gratitude to the raft—the noble eightfold path."
        ],
        "image": "../../docs/eightfold-path/assets/12-leaving-raft.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "In the same way, I have taught a simile of the teaching as a raft: for crossing over, not for holding on. By understanding the simile of the raft, you will even give up the teachings, let alone what is not the teachings.",
        "verseLabel": "MN22 · The Simile of the Cobra — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 200",
        "source": "https://suttacentral.net/mn22/en/sujato",
        "index": 102,
        "sourceLabel": "MN22 · The Simile of the Cobra — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 200",
        "quoteId": "ma200-raft"
      },
      {
        "scene": 12,
        "subtitle": 7,
        "title": "Reaching the Shore | The Raft and Equanimity",
        "timeApprox": "09:46–09:51",
        "lines": [
          "Thank you, right view, for showing the way. Thank you, right immersion, for settling the heart. Now it was time to say goodbye."
        ],
        "image": "../../docs/eightfold-path/assets/12-leaving-raft.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "In the same way, I have taught a simile of the teaching as a raft: for crossing over, not for holding on. By understanding the simile of the raft, you will even give up the teachings, let alone what is not the teachings.",
        "verseLabel": "MN22 · The Simile of the Cobra — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 200",
        "source": "https://suttacentral.net/mn22/en/sujato",
        "index": 103,
        "sourceLabel": "MN22 · The Simile of the Cobra — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 200",
        "quoteId": "ma200-raft"
      },
      {
        "scene": 12,
        "subtitle": 8,
        "title": "Reaching the Shore | The Raft and Equanimity",
        "timeApprox": "09:51–09:56",
        "lines": [
          "The kitten lightly leaped ashore, letting go even of his attachment to what is good."
        ],
        "image": "../../docs/eightfold-path/assets/12-leaving-raft.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "In the same way, I have taught a simile of the teaching as a raft: for crossing over, not for holding on. By understanding the simile of the raft, you will even give up the teachings, let alone what is not the teachings.",
        "verseLabel": "MN22 · The Simile of the Cobra — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 200",
        "source": "https://suttacentral.net/mn22/en/sujato",
        "index": 104,
        "sourceLabel": "MN22 · The Simile of the Cobra — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 200",
        "quoteId": "ma200-raft"
      },
      {
        "scene": 12,
        "subtitle": 9,
        "title": "Reaching the Shore | The Raft and Equanimity",
        "timeApprox": "09:56–10:02",
        "lines": [
          "His paws were empty, yet he had a freedom he had never known before."
        ],
        "image": "../../docs/eightfold-path/assets/12-leaving-raft.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "In the same way, I have taught a simile of the teaching as a raft: for crossing over, not for holding on. By understanding the simile of the raft, you will even give up the teachings, let alone what is not the teachings.",
        "verseLabel": "MN22 · The Simile of the Cobra — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 200",
        "source": "https://suttacentral.net/mn22/en/sujato",
        "index": 105,
        "sourceLabel": "MN22 · The Simile of the Cobra — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 200",
        "quoteId": "ma200-raft"
      },
      {
        "scene": 12,
        "subtitle": 10,
        "title": "Reaching the Shore | The Raft and Equanimity",
        "timeApprox": "10:02–10:08",
        "lines": [
          "This is the final step walked by the ancient sages: even the teachings are to be given up, let alone what is not the teachings."
        ],
        "image": "../../docs/eightfold-path/assets/12-leaving-raft.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "In the same way, I have taught a simile of the teaching as a raft: for crossing over, not for holding on. By understanding the simile of the raft, you will even give up the teachings, let alone what is not the teachings.",
        "verseLabel": "MN22 · The Simile of the Cobra — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 200",
        "source": "https://suttacentral.net/mn22/en/sujato",
        "index": 106,
        "sourceLabel": "MN22 · The Simile of the Cobra — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 200",
        "quoteId": "ma200-raft"
      },
      {
        "scene": 12,
        "subtitle": 11,
        "title": "Reaching the Shore | The Raft and Equanimity",
        "timeApprox": "10:08–10:13",
        "lines": [
          "On the far shore of liberation, there is no fear and no bondage, only peace as wide as the sky."
        ],
        "image": "../../docs/eightfold-path/assets/12-leaving-raft.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "In the same way, I have taught a simile of the teaching as a raft: for crossing over, not for holding on. By understanding the simile of the raft, you will even give up the teachings, let alone what is not the teachings.",
        "verseLabel": "MN22 · The Simile of the Cobra — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 200",
        "source": "https://suttacentral.net/mn22/en/sujato",
        "index": 107,
        "sourceLabel": "MN22 · The Simile of the Cobra — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 200",
        "quoteId": "ma200-raft"
      },
      {
        "scene": 13,
        "subtitle": 1,
        "title": "Summary",
        "timeApprox": "10:13–10:32",
        "lines": [],
        "image": null,
        "dimensions": null,
        "focusPanel": null,
        "verse": "",
        "verseLabel": "",
        "source": null,
        "index": 108,
        "sourceLabel": "",
        "quoteId": null
      },
      {
        "scene": 14,
        "subtitle": 1,
        "title": "Production Note | A Starting Point",
        "timeApprox": null,
        "lines": [
          "This picture book is based mainly on Saṃyukta Āgama discourse 784, with reference to related canonical discourses.",
          "To help readers become more familiar with the Dharma, we use pictures and everyday language to explain their meaning.",
          "A picture book’s interpretation is necessarily brief and cannot convey all the depth of the original discourses. Please rely on the original texts when interpreting the teachings.",
          "We sincerely encourage readers to read the original discourses and explore the Buddha’s wisdom and compassion for themselves.",
          "We hope this picture book can be a starting point for your journey into the scriptures."
        ],
        "image": null,
        "dimensions": null,
        "focusPanel": null,
        "verse": "",
        "verseLabel": "",
        "source": null,
        "afterword": true,
        "index": 109,
        "sourceLabel": "",
        "quoteId": null
      }
    ],
    "labels": {
      "八正道：正見": "Eightfold path: right view",
      "十善業道：正見": "Ten skillful actions: right view",
      "八正道：正志": "Eightfold path: right purpose",
      "十善業道：不貪，不瞋恚": "Ten skillful actions: no greed or ill will",
      "十惡業：偷盜": "Ten harmful acts: theft",
      "十惡業：殺生": "Ten harmful acts: killing",
      "十惡業：妄語": "Ten harmful acts: lying",
      "心不定": "An unsettled mind",
      "八正道：正語": "Eightfold path: right speech",
      "十善業道：不妄語，不兩舌，": "Ten skillful actions: no lying or divisive speech,",
      "不惡口，不綺語": "no harsh speech or idle chatter",
      "十善業道：不偷盜": "Ten skillful actions: no stealing",
      "十善業道：不殺生": "Ten skillful actions: no killing",
      "由戒生定": "Ethics leads to immersion",
      "八正道：正業": "Eightfold path: right action",
      "十善業道：不邪淫": "Ten skillful actions: no sexual misconduct",
      "八正道：正命": "Eightfold path: right livelihood",
      "八正道：正方便": "Eightfold path: right effort",
      "八正道：正念": "Eightfold path: right mindfulness",
      "八正道：正定": "Eightfold path: right immersion",
      "等捨": "Equanimity",
      "DANGER": "DANGER",
      "TOXIC": "TOXIC",
      "禁止砍伐": "No tree cutting",
      "希有諸人民，能度於彼岸，": "“Few are those among humans who cross to the far shore.",
      "一切諸世間，徘徊遊此岸。": "The rest just run around on the near shore.",
      "於此正法律，能善隨順者，": "When the teaching is well explained, the people who practice accordingly",
      "斯等能度彼，生死難度岸。": "will cross over Death’s dominion so hard to pass."
    },
    "stringMap": {
      "八正道：正見": "Eightfold path: right view",
      "十善業道：正見": "Ten skillful actions: right view",
      "八正道：正志": "Eightfold path: right purpose",
      "十善業道：不貪，不瞋恚": "Ten skillful actions: no greed or ill will",
      "十惡業：偷盜": "Ten harmful acts: theft",
      "十惡業：殺生": "Ten harmful acts: killing",
      "十惡業：妄語": "Ten harmful acts: lying",
      "心不定": "An unsettled mind",
      "八正道：正語": "Eightfold path: right speech",
      "十善業道：不妄語，不兩舌，": "Ten skillful actions: no lying or divisive speech,",
      "不惡口，不綺語": "no harsh speech or idle chatter",
      "十善業道：不偷盜": "Ten skillful actions: no stealing",
      "十善業道：不殺生": "Ten skillful actions: no killing",
      "由戒生定": "Ethics leads to immersion",
      "八正道：正業": "Eightfold path: right action",
      "十善業道：不邪淫": "Ten skillful actions: no sexual misconduct",
      "八正道：正命": "Eightfold path: right livelihood",
      "八正道：正方便": "Eightfold path: right effort",
      "八正道：正念": "Eightfold path: right mindfulness",
      "八正道：正定": "Eightfold path: right immersion",
      "等捨": "Equanimity",
      "DANGER": "DANGER",
      "TOXIC": "TOXIC",
      "禁止砍伐": "No tree cutting",
      "希有諸人民，能度於彼岸，": "“Few are those among humans who cross to the far shore.",
      "一切諸世間，徘徊遊此岸。": "The rest just run around on the near shore.",
      "於此正法律，能善隨順者，": "When the teaching is well explained, the people who practice accordingly",
      "斯等能度彼，生死難度岸。": "will cross over Death’s dominion so hard to pass."
    },
    "sceneTitles": {
      "1": "Opening | Feeling Our Way in the Dark",
      "2": "Right View | Reading the Map",
      "3": "Right Purpose | Setting the Compass",
      "4": "A Warning | Harmful Deeds Unsettle the Heart",
      "5": "Right Speech | Conscience and Honesty",
      "6": "Right Action | No Stealing, No Killing, No Regrets",
      "7": "Right Action | Respecting Relationships",
      "8": "Right Livelihood | Clean and Honest Necessities",
      "9": "Right Effort | Paddling Against the Current",
      "10": "Right Mindfulness | Remembering the Way, Seeing the Waves",
      "11": "Right Immersion | Clear, Still Water",
      "12": "Reaching the Shore | The Raft and Equanimity",
      "13": "Summary",
      "14": "Production Note | A Starting Point"
    },
    "summary": {
      "headers": [
        "Noble eightfold path",
        "Connection with the ten skillful actions and practice"
      ],
      "rows": [
        [
          "Right view",
          "No wrong view"
        ],
        [
          "Right purpose",
          "No covetousness or ill will"
        ],
        [
          "Right speech",
          "No lying, divisive speech, harsh speech, or idle chatter"
        ],
        [
          "Right action",
          "No killing, stealing, or sexual misconduct"
        ],
        [
          "Right livelihood",
          "Earn a living honestly; put skillful actions of body, speech, and mind into practice"
        ],
        [
          "Right effort, right mindfulness, right immersion",
          "Practices that support skillful conduct and liberation; these are not three additional skillful actions"
        ]
      ],
      "explanation": "The ten skillful actions comprise three of body, four of speech, and three of mind. This comparison shows their connections; the noble eightfold path and the ten skillful actions do not correspond item by item."
    },
    "shoreVerse": {
      "heading": "Equanimity",
      "lines": [
        "“Few are those among humans who cross to the far shore.",
        "The rest just run around on the near shore.",
        "When the teaching is well explained, the people who practice accordingly",
        "will cross over Death’s dominion so hard to pass."
      ],
      "citation": "SN 45.34 · Going to the Far Shore — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 771 (excerpt)",
      "source": "https://suttacentral.net/sn45.34/en/sujato",
      "quoteId": "sa771-far-shore-verse"
    },
    "ui": {
      "docTitle": "The Noble Eightfold Path and Ten Skillful Actions | SutraZen Picture Book",
      "h1": "The Noble Eightfold Path and Ten Skillful Actions Picture Book",
      "backPortrait": "‹ Eightfold Path Guide",
      "backLandscape": "‹ Guide",
      "brand": "SutraZen · Dharma Picture Book",
      "prev": "Prev",
      "next": "Next",
      "contents": "Scenes ▾",
      "openVerse": "Scripture",
      "close": "Close",
      "sourceLink": "Canonical source",
      "readOriginal": "Original Sutta",
      "backMap": "Practice Map",
      "hint": "Swipe left or right, or use arrow keys to turn pages.",
      "summaryAria": "Eightfold Path and Ten Skillful Actions Summary",
      "scenePrefix": "Scene {n} · {title}",
      "pagePos": "{i} / {n} pages",
      "overlayAria": "Labels in the illustration",
      "navigationAria": "Picture book pages",
      "selectAria": "Choose a scene",
      "verseAria": "Scripture for this page; scroll to read",
      "panelNames": {
        "tl": "top left",
        "tr": "top right",
        "bl": "bottom left",
        "br": "bottom right"
      },
      "focusPrefix": "; reading panel: ",
      "originalSuffix": "; original illustration",
      "noScript": "Enable JavaScript to turn pages, or ",
      "watchVideo": "watch the original video",
      "restart": "Read Again",
      "showCaptions": "Show Captions",
      "hideCaptions": "Hide Captions"
    },
    "editorialNote": "This picture book is based mainly on Saṃyukta Āgama discourse 784, with reference to related canonical discourses.\nTo help readers become more familiar with the Dharma, we use pictures and everyday language to explain their meaning.\nA picture book’s interpretation is necessarily brief and cannot convey all the depth of the original discourses. Please rely on the original texts when interpreting the teachings.\nWe sincerely encourage readers to read the original discourses and explore the Buddha’s wisdom and compassion for themselves.\nWe hope this picture book can be a starting point for your journey into the scriptures.",
    "canonicalCredits": "English canonical excerpts: Bhikkhu Sujato / SuttaCentral, CC0 1.0. The picture-book narration is an illustrated retelling based on the Chinese Āgamas. English scripture quotes come from Pāli texts: full parallels and related comparisons are identified separately, and their wording may differ from the Chinese.",
    "sources": [
      {
        "uid": "an10.176",
        "url": "https://suttacentral.net/an10.176/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/an/an10/an10.176_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/an/an10/an10.176_translation-en-sujato.json",
        "rawSHA256": "20607dfa1901f35bacb6710870935a0b0b5279e72708483550e0ec86a58ed506",
        "localFile": "official/an10.176_translation-en-sujato.json",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      },
      {
        "uid": "an11.1",
        "url": "https://suttacentral.net/an11.1/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/an/an11/an11.1_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/an/an11/an11.1_translation-en-sujato.json",
        "rawSHA256": "64ee31c4e3209f4aaab1c0653be62b9419f895d8a39ef671eaed1a998daa297e",
        "localFile": "official/an11.1_translation-en-sujato.json",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      },
      {
        "uid": "an3.65",
        "url": "https://suttacentral.net/an3.65/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/an/an3/an3.65_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/an/an3/an3.65_translation-en-sujato.json",
        "rawSHA256": "bd6d82e806eaf07f3d6e65a0a6a900002e620ade400b8fc81ff3d300b312f5b2",
        "localFile": "official/an3.65_translation-en-sujato.json",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      },
      {
        "uid": "mn117",
        "url": "https://suttacentral.net/mn117/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/mn/mn117_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/mn/mn117_translation-en-sujato.json",
        "rawSHA256": "935da410c2de459a2c42d500bd925ebbb6aa2686ecc995394f88222d29750df8",
        "localFile": "official/mn117_translation-en-sujato.json",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      },
      {
        "uid": "mn22",
        "url": "https://suttacentral.net/mn22/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/mn/mn22_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/mn/mn22_translation-en-sujato.json",
        "rawSHA256": "28be395adcf6b1ac28facd1067d221c3078281c1a53bfec01574a0e4ca96300a",
        "localFile": "official/mn22_translation-en-sujato.json",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      },
      {
        "uid": "sn35.235",
        "url": "https://suttacentral.net/sn35.235/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/sn/sn35/sn35.235_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/sn/sn35/sn35.235_translation-en-sujato.json",
        "rawSHA256": "ca89a6511870d2ec426c714aeef795b37d89356261cd800612e3df12721b079b",
        "localFile": "official/sn35.235_translation-en-sujato.json",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      },
      {
        "uid": "sn45.1",
        "url": "https://suttacentral.net/sn45.1/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/sn/sn45/sn45.1_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/sn/sn45/sn45.1_translation-en-sujato.json",
        "rawSHA256": "75e71afddc4d231a7af6379b741403259c6d9fb2b068b41ad455234973567189",
        "localFile": "official/sn45.1_translation-en-sujato.json",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      },
      {
        "uid": "sn45.34",
        "url": "https://suttacentral.net/sn45.34/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/sn/sn45/sn45.34_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/sn/sn45/sn45.34_translation-en-sujato.json",
        "rawSHA256": "c2f13e37ef9ae801c26971f96cd64d7c743753f6d07e647fa3546517df79c657",
        "localFile": "official/sn45.34_translation-en-sujato.json",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      },
      {
        "uid": "sn45.55",
        "url": "https://suttacentral.net/sn45.55/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/sn/sn45/sn45.55_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/sn/sn45/sn45.55_translation-en-sujato.json",
        "rawSHA256": "571c0f925aec06be09b7f7e57079e0e6145a2b5c8b1764cc283e05ae7efc39a8",
        "localFile": "official/sn45.55_translation-en-sujato.json",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      },
      {
        "uid": "sn45.8",
        "url": "https://suttacentral.net/sn45.8/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/sn/sn45/sn45.8_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/sn/sn45/sn45.8_translation-en-sujato.json",
        "rawSHA256": "e07251d8f0d0bf57e51de976b6bf7cca01d04a1d7716efae7f21dbab0e8eab7f",
        "localFile": "official/sn45.8_translation-en-sujato.json",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      }
    ],
    "quotes": [
      {
        "id": "sa748-dawn",
        "uid": "sn45.55",
        "chineseSource": "SA 748",
        "relation": "related",
        "text": "“Mendicants, the dawn is the forerunner and harbinger of the sunrise. In the same way accomplishment in rational application of mind is the forerunner and harbinger of the noble eightfold path for a mendicant. A mendicant accomplished in rational application of mind can expect to develop and cultivate the noble eightfold path.",
        "source": "https://suttacentral.net/sn45.55/en/sujato",
        "sourceLabel": "SN45.55 · Accomplishment in Rational Application of Mind (1st) — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 748",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "sn45.55:1.1",
          "sn45.55:1.2",
          "sn45.55:1.3"
        ],
        "segmentGroups": [
          [
            "sn45.55:1.1",
            "sn45.55:1.2",
            "sn45.55:1.3"
          ]
        ],
        "comparisonNote": "Official metadata marks SN45.55 as resembling SA748. Both use the dawn simile; SA748 emphasizes right view, while this Pāli passage emphasizes rational application of mind."
      },
      {
        "id": "sa784-worldly-view",
        "uid": "mn117",
        "chineseSource": "SA 784",
        "relation": "related",
        "text": "And what is right view that is accompanied by defilements, partakes of good deeds, and ripens in attachments? ‘There is meaning in giving, sacrifice, and offerings. There are fruits and results of good and bad deeds. There is an afterlife. There are such things as mother and father, and beings that are reborn spontaneously. And there are ascetics and brahmins who are rightly comported and rightly practiced, and who describe the afterlife after realizing it with their own insight.’ This is right view that is accompanied by defilements, partakes of good deeds, and ripens in attachments.",
        "source": "https://suttacentral.net/mn117/en/sujato",
        "sourceLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn117:7.1",
          "mn117:7.2",
          "mn117:7.3"
        ],
        "segmentGroups": [
          [
            "mn117:7.1",
            "mn117:7.2",
            "mn117:7.3"
          ]
        ],
        "comparisonNote": "The full Pāli parallel to SA784 is SN45.21, whose English text lacks these detailed definitions. This related MN117 passage supplies the worldly-right-view definition; MN117 is a full parallel to MA189, not SA784.",
        "guideParagraphIndices": [
          179
        ],
        "guidePath": "eightfold-path/index.html"
      },
      {
        "id": "sa785-noble-view",
        "uid": "mn117",
        "chineseSource": "SA 785",
        "relation": "related",
        "text": "And what is right view that is noble, undefiled, transcendent, a factor of the path? It’s the wisdom—the faculty of wisdom, the power of wisdom, the awakening factor of investigation of principles, and right view as a factor of the path—in one intent on the noble, intent on the undefiled, who possesses the noble path and develops the noble path. This is called right view that is noble, undefiled, transcendent, a factor of the path.",
        "source": "https://suttacentral.net/mn117/en/sujato",
        "sourceLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn117:8.1",
          "mn117:8.2",
          "mn117:8.3"
        ],
        "segmentGroups": [
          [
            "mn117:8.1",
            "mn117:8.2",
            "mn117:8.3"
          ]
        ],
        "comparisonNote": "Official metadata marks MN117 and SA785 as resembling, not full parallels. The Chinese passage explicitly frames contemplation in terms of the four truths; this Pāli definition describes wisdom as a noble path factor.",
        "guideParagraphIndices": [
          180
        ],
        "guidePath": "eightfold-path/index.html"
      },
      {
        "id": "sa784-purpose",
        "uid": "sn45.8",
        "chineseSource": "SA 784",
        "relation": "related",
        "text": "And what is right purpose? The purpose of renunciation, good will, and harmlessness. This is called right purpose.",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "sn45.8:4.1",
          "sn45.8:4.2",
          "sn45.8:4.3"
        ],
        "segmentGroups": [
          [
            "sn45.8:4.1",
            "sn45.8:4.2",
            "sn45.8:4.3"
          ]
        ],
        "comparisonNote": "SN45.8 resembles SA784 and supplies related detailed path definitions. The full parallel SN45.21 gives the path list without these definitions."
      },
      {
        "id": "sa241-burning",
        "uid": "sn35.235",
        "chineseSource": "SA 241",
        "relation": "full",
        "text": "You’d be better off mutilating your eye faculty with a red-hot iron nail, burning, blazing, and glowing, than getting caught up in the features by way of the details in sights known by the eye. Should consciousness tied to gratification in the features or details continue to remain, and you were to die at that time, it’s possible you would go to one of two destinations: hell or the animal realm. I speak having seen this drawback.\n\nA learned noble disciple reflects on this: ‘Forget mutilating the eye faculty with a red-hot iron nail, burning, blazing, and glowing! I’d better focus on the fact that the eye, sights, eye consciousness, and eye contact are impermanent. And the painful, pleasant, or neutral feeling that arises dependent on eye contact is also impermanent.",
        "source": "https://suttacentral.net/sn35.235/en/sujato",
        "sourceLabel": "SN35.235 · The Exposition on Burning — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 241",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "sn35.235:1.4",
          "sn35.235:1.5",
          "sn35.235:1.6",
          "sn35.235:1.7",
          "sn35.235:7.1",
          "sn35.235:7.2",
          "sn35.235:7.3",
          "sn35.235:7.4"
        ],
        "segmentGroups": [
          [
            "sn35.235:1.4",
            "sn35.235:1.5",
            "sn35.235:1.6",
            "sn35.235:1.7"
          ],
          [
            "sn35.235:7.1",
            "sn35.235:7.2",
            "sn35.235:7.3",
            "sn35.235:7.4"
          ]
        ],
        "comparisonNote": "Two separate verbatim excerpts. The Pāli eye simile says a red-hot iron nail; the Chinese narration refers to an iron spear. The Pāli passage lists hell and the animal realm, while the Chinese excerpt says the three bad destinations. These distinctions are retained.",
        "guideParagraphIndices": [
          69
        ],
        "guidePath": "eightfold-path/index.html"
      },
      {
        "id": "ma42-no-regrets",
        "uid": "an11.1",
        "chineseSource": "MA 42",
        "relation": "full",
        "text": "So, Ānanda, the goal and benefit of skillful ethics is not having regrets. Joy is the goal and benefit of not having regrets. Rapture is the goal and benefit of joy. Tranquility is the goal and benefit of rapture. Bliss is the goal and benefit of tranquility. Immersion is the goal and benefit of bliss. Truly knowing and seeing is the goal and benefit of immersion. Disillusionment is the goal and benefit of truly knowing and seeing. Dispassion is the goal and benefit of disillusionment. And knowledge and vision of freedom is the goal and benefit of dispassion. So, Ānanda, skillful ethics progressively lead up to the highest.”",
        "source": "https://suttacentral.net/an11.1/en/sujato",
        "sourceLabel": "AN11.1 · What’s the Goal? — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 42",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an11.1:11.1",
          "an11.1:11.2",
          "an11.1:11.3",
          "an11.1:11.4",
          "an11.1:11.5",
          "an11.1:11.6",
          "an11.1:11.7",
          "an11.1:11.8",
          "an11.1:11.9",
          "an11.1:11.10",
          "an11.1:11.11"
        ],
        "segmentGroups": [
          [
            "an11.1:11.1",
            "an11.1:11.2",
            "an11.1:11.3",
            "an11.1:11.4",
            "an11.1:11.5",
            "an11.1:11.6",
            "an11.1:11.7",
            "an11.1:11.8",
            "an11.1:11.9",
            "an11.1:11.10",
            "an11.1:11.11"
          ]
        ],
        "comparisonNote": "This contiguous Pāli summary preserves all stages without expanding the official dialogue’s canonical ellipses. MA42 and AN11.1 are full parallels; their formulations are distinct.",
        "guideParagraphIndices": [
          166
        ],
        "guidePath": "eightfold-path/index.html"
      },
      {
        "id": "sa749-knowledge",
        "uid": "sn45.1",
        "chineseSource": "SA 749",
        "relation": "full",
        "text": "Knowledge leads the attainment of skillful qualities, with conscience and prudence following along. A knowing one, firm in knowledge, produces right view. Right view produces right purpose. Right purpose produces right speech. Right speech produces right action. Right action produces right livelihood. Right livelihood produces right effort. Right effort produces right mindfulness. Right mindfulness produces right immersion.”",
        "source": "https://suttacentral.net/sn45.1/en/sujato",
        "sourceLabel": "SN45.1 · Ignorance — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 749",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "sn45.1:3.1",
          "sn45.1:3.2",
          "sn45.1:3.3",
          "sn45.1:3.4",
          "sn45.1:3.5",
          "sn45.1:3.6",
          "sn45.1:3.7",
          "sn45.1:3.8",
          "sn45.1:3.9"
        ],
        "segmentGroups": [
          [
            "sn45.1:3.1",
            "sn45.1:3.2",
            "sn45.1:3.3",
            "sn45.1:3.4",
            "sn45.1:3.5",
            "sn45.1:3.6",
            "sn45.1:3.7",
            "sn45.1:3.8",
            "sn45.1:3.9"
          ]
        ],
        "comparisonNote": "An excerpt from the Pāli parallel, not a translation of the Chinese Āgama wording."
      },
      {
        "id": "sa784-speech",
        "uid": "sn45.8",
        "chineseSource": "SA 784",
        "relation": "related",
        "text": "And what is right speech? Refraining from speech that’s false, backbiting, harsh, or nonsensical. This is called right speech.",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "sn45.8:5.1",
          "sn45.8:5.2",
          "sn45.8:5.3"
        ],
        "segmentGroups": [
          [
            "sn45.8:5.1",
            "sn45.8:5.2",
            "sn45.8:5.3"
          ]
        ],
        "comparisonNote": "A related Pāli teaching, not a direct translation or an assertion of a full parallel to the Chinese Āgama discourse."
      },
      {
        "id": "sa1039-wholesome-speech",
        "uid": "an10.176",
        "chineseSource": "SA 1039",
        "relation": "full",
        "text": "And how is purity fourfold by way of speech? It’s when someone gives up lying. They’re summoned to a council, an assembly, a family meeting, a guild, or to the royal court, and asked to bear witness: ‘Please, my friend, say what you know.’ Not knowing, they say ‘I don’t know.’ Knowing, they say ‘I know.’ Not seeing, they say ‘I don’t see.’ And seeing, they say ‘I see.’ So they don’t deliberately lie for the sake of themselves or another, or for some trivial worldly reason. They give up backbiting. They don’t repeat in one place what they heard in another so as to divide people against each other. Instead, they reconcile those who are divided and support those who are united, delighting in harmony, loving harmony, speaking words that promote harmony. They give up harsh speech. They speak in a way that’s mellow, pleasing to the ear, endearing, going to the heart, polite, and likable and agreeable to the people. They give up talking nonsense. Their words are timely, true, and meaningful, in line with the teaching and training. They say things at the right time which are valuable, reasonable, succinct, and beneficial.",
        "source": "https://suttacentral.net/an10.176/en/sujato",
        "sourceLabel": "AN10.176 · With Cunda — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 1039",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an10.176:29.1",
          "an10.176:29.2",
          "an10.176:30.1",
          "an10.176:31.1",
          "an10.176:32.1",
          "an10.176:32.2"
        ],
        "segmentGroups": [
          [
            "an10.176:29.1",
            "an10.176:29.2",
            "an10.176:30.1",
            "an10.176:31.1",
            "an10.176:32.1",
            "an10.176:32.2"
          ]
        ],
        "comparisonNote": "An excerpt from the Pāli parallel, not a translation of the Chinese Āgama wording."
      },
      {
        "id": "sa1039-wholesome-action",
        "uid": "an10.176",
        "chineseSource": "SA 1039",
        "relation": "full",
        "text": "It’s when someone gives up killing living creatures, renouncing the rod and the sword. They’re scrupulous and kind, living full of sympathy for all living beings. They give up stealing. They don’t, with the intention to commit theft, take the wealth or belongings of others from village or wilderness.",
        "source": "https://suttacentral.net/an10.176/en/sujato",
        "sourceLabel": "AN10.176 · With Cunda — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 1039",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an10.176:25.2",
          "an10.176:26.1"
        ],
        "segmentGroups": [
          [
            "an10.176:25.2",
            "an10.176:26.1"
          ]
        ],
        "comparisonNote": "An excerpt from the Pāli parallel, not a translation of the Chinese Āgama wording."
      },
      {
        "id": "ma16-consolations",
        "uid": "an3.65",
        "chineseSource": "MA 16",
        "relation": "full",
        "text": "When that noble disciple has a mind that’s free of enmity and ill will, uncorrupted and purified, they’ve won four consolations in this very life.",
        "source": "https://suttacentral.net/an3.65/en/sujato",
        "sourceLabel": "AN3.65 · With the Kālāmas of Kesamutta — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 16",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an3.65:43.1",
          "an3.65:43.2"
        ],
        "segmentGroups": [
          [
            "an3.65:43.1",
            "an3.65:43.2"
          ]
        ],
        "comparisonNote": "An excerpt from the Pāli parallel, not a translation of the Chinese Āgama wording.",
        "guideParagraphIndices": [
          135
        ],
        "guidePath": "eightfold-path/index.html"
      },
      {
        "id": "sa784-action",
        "uid": "sn45.8",
        "chineseSource": "SA 784",
        "relation": "related",
        "text": "And what is right action? Refraining from killing living creatures, stealing, and unchastity. This is called right action.",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "sn45.8:6.1",
          "sn45.8:6.2",
          "sn45.8:6.3"
        ],
        "segmentGroups": [
          [
            "sn45.8:6.1",
            "sn45.8:6.2",
            "sn45.8:6.3"
          ]
        ],
        "comparisonNote": "A related detailed path definition from SN45.8, which resembles SA784. Sujato renders the third abstention here as unchastity; the story explains the Chinese passage through respect for relationships and refraining from sexual misconduct."
      },
      {
        "id": "sa784-livelihood",
        "uid": "sn45.8",
        "chineseSource": "SA 784",
        "relation": "related",
        "text": "And what is right livelihood? It’s when a noble disciple gives up wrong livelihood and earns a living by right livelihood. This is called right livelihood.",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "sn45.8:7.1",
          "sn45.8:7.2",
          "sn45.8:7.3"
        ],
        "segmentGroups": [
          [
            "sn45.8:7.1",
            "sn45.8:7.2",
            "sn45.8:7.3"
          ]
        ],
        "comparisonNote": "A related Pāli definition. SA784 specifically names robes, food, bedding and medicine; SN45.8 gives the general rule of abandoning wrong livelihood. The English quote does not add the Chinese list to Sujato’s words."
      },
      {
        "id": "sa784-effort",
        "uid": "sn45.8",
        "chineseSource": "SA 784",
        "relation": "related",
        "text": "And what is right effort? It’s when a mendicant generates enthusiasm, tries, makes an effort, exerts the mind, and strives so that bad, unskillful qualities don’t arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that bad, unskillful qualities that have arisen are given up. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed. This is called right effort.",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "sn45.8:8.1",
          "sn45.8:8.2",
          "sn45.8:8.3",
          "sn45.8:8.4",
          "sn45.8:8.5",
          "sn45.8:8.6"
        ],
        "segmentGroups": [
          [
            "sn45.8:8.1",
            "sn45.8:8.2",
            "sn45.8:8.3",
            "sn45.8:8.4",
            "sn45.8:8.5",
            "sn45.8:8.6"
          ]
        ],
        "comparisonNote": "A related Pāli teaching, not a direct translation or an assertion of a full parallel to the Chinese Āgama discourse."
      },
      {
        "id": "sa785-effort",
        "uid": "mn117",
        "chineseSource": "SA 785",
        "relation": "related",
        "text": "They make an effort to give up wrong view and embrace right view: that’s their right effort. Mindfully they give up wrong view and embrace right view: that’s their right mindfulness. So these three things keep running and circling around right view, namely: right view, right effort, and right mindfulness.",
        "source": "https://suttacentral.net/mn117/en/sujato",
        "sourceLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn117:9.1",
          "mn117:9.2",
          "mn117:9.3"
        ],
        "segmentGroups": [
          [
            "mn117:9.1",
            "mn117:9.2",
            "mn117:9.3"
          ]
        ],
        "comparisonNote": "Related Pāli comparison, not a full parallel. SA785 explicitly distinguishes mundane and transcendent effort. MN117 describes right effort and right mindfulness supporting right view; its wording is quoted without inventing the Chinese distinction in English scripture.",
        "guideParagraphIndices": [
          181
        ],
        "guidePath": "eightfold-path/index.html"
      },
      {
        "id": "sa777-four-efforts",
        "uid": "sn45.8",
        "chineseSource": "SA 777",
        "relation": "related",
        "text": "And what is right effort? It’s when a mendicant generates enthusiasm, tries, makes an effort, exerts the mind, and strives so that bad, unskillful qualities don’t arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that bad, unskillful qualities that have arisen are given up. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed. This is called right effort.",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 777",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "sn45.8:8.1",
          "sn45.8:8.2",
          "sn45.8:8.3",
          "sn45.8:8.4",
          "sn45.8:8.5",
          "sn45.8:8.6"
        ],
        "segmentGroups": [
          [
            "sn45.8:8.1",
            "sn45.8:8.2",
            "sn45.8:8.3",
            "sn45.8:8.4",
            "sn45.8:8.5",
            "sn45.8:8.6"
          ]
        ],
        "comparisonNote": "Thematic comparison on the four efforts, not a full parallel. Official metadata groups SA777 within SA775–777 and marks that group as resembling SN45.76 and SN45.83. This full SN45.8 definition matches the four tasks described by the Chinese excerpt without expanding an abbreviated Pāli formula."
      },
      {
        "id": "sa784-mindfulness",
        "uid": "sn45.8",
        "chineseSource": "SA 784",
        "relation": "related",
        "text": "And what is right mindfulness? It’s when a mendicant meditates by observing an aspect of the body—keen, aware, and mindful, rid of covetousness and displeasure for the world. They meditate observing an aspect of feelings—keen, aware, and mindful, rid of covetousness and displeasure for the world. They meditate observing an aspect of the mind—keen, aware, and mindful, rid of covetousness and displeasure for the world. They meditate observing an aspect of principles—keen, aware, and mindful, rid of covetousness and displeasure for the world. This is called right mindfulness.",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "sn45.8:9.1",
          "sn45.8:9.2",
          "sn45.8:9.3",
          "sn45.8:9.4",
          "sn45.8:9.5",
          "sn45.8:9.6"
        ],
        "segmentGroups": [
          [
            "sn45.8:9.1",
            "sn45.8:9.2",
            "sn45.8:9.3",
            "sn45.8:9.4",
            "sn45.8:9.5",
            "sn45.8:9.6"
          ]
        ],
        "comparisonNote": "Related Pāli definition from SN45.8, which resembles SA784. The Chinese definition emphasizes faithful remembering; the Pāli definition describes the four kinds of mindfulness meditation. Both source traditions remain distinguished."
      },
      {
        "id": "sa785-mindfulness",
        "uid": "mn117",
        "chineseSource": "SA 785",
        "relation": "related",
        "text": "They make an effort to give up wrong view and embrace right view: that’s their right effort. Mindfully they give up wrong view and embrace right view: that’s their right mindfulness. So these three things keep running and circling around right view, namely: right view, right effort, and right mindfulness.",
        "source": "https://suttacentral.net/mn117/en/sujato",
        "sourceLabel": "MN117 · The Great Forty — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 785",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn117:9.1",
          "mn117:9.2",
          "mn117:9.3"
        ],
        "segmentGroups": [
          [
            "mn117:9.1",
            "mn117:9.2",
            "mn117:9.3"
          ]
        ],
        "comparisonNote": "Related Pāli comparison, not a full parallel. SA785 separately defines mundane and transcendent remembering, while MN117 describes mindful abandoning of wrong view and embracing right view. The story’s Chinese-based explanation is not inserted into this canonical quote.",
        "guideParagraphIndices": [
          181
        ],
        "guidePath": "eightfold-path/index.html"
      },
      {
        "id": "sa784-immersion",
        "uid": "sn45.8",
        "chineseSource": "SA 784",
        "relation": "related",
        "text": "And what is right immersion? It’s when a mendicant, quite secluded from sensual pleasures, secluded from unskillful qualities, enters and remains in the first absorption, which has the rapture and bliss born of seclusion, while placing the mind and keeping it connected. As the placing of the mind and keeping it connected are stilled, they enter and remain in the second absorption, which has the rapture and bliss born of immersion, with internal clarity and mind at one, without placing the mind and keeping it connected. And with the fading away of rapture, they enter and remain in the third absorption, where they meditate with equanimity, mindful and aware, experiencing for themselves the bliss of which the noble ones declare, ‘Equanimous and mindful, one meditates in bliss.’ With the giving up of pleasure and pain and the disappearance of former happiness and sadness, they enter and remain in the fourth absorption, without pleasure or pain, with pure equanimity and mindfulness. This is called right immersion.”",
        "source": "https://suttacentral.net/sn45.8/en/sujato",
        "sourceLabel": "SN45.8 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 784",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "sn45.8:10.1",
          "sn45.8:10.2",
          "sn45.8:10.3",
          "sn45.8:10.4",
          "sn45.8:10.5",
          "sn45.8:10.6"
        ],
        "segmentGroups": [
          [
            "sn45.8:10.1",
            "sn45.8:10.2",
            "sn45.8:10.3",
            "sn45.8:10.4",
            "sn45.8:10.5",
            "sn45.8:10.6"
          ]
        ],
        "comparisonNote": "A related Pāli definition. SA784 defines stable unification of mind; SN45.8 sets out the four absorptions. The longer Pāli definition is preserved verbatim as its own tradition, not presented as a translation of the Chinese wording."
      },
      {
        "id": "ma42-insight",
        "uid": "an11.1",
        "chineseSource": "MA 42",
        "relation": "full",
        "text": "Truly knowing and seeing is the goal and benefit of immersion. Disillusionment is the goal and benefit of truly knowing and seeing. Dispassion is the goal and benefit of disillusionment. And knowledge and vision of freedom is the goal and benefit of dispassion. So, Ānanda, skillful ethics progressively lead up to the highest.”",
        "source": "https://suttacentral.net/an11.1/en/sujato",
        "sourceLabel": "AN11.1 · What’s the Goal? — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 42",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an11.1:11.7",
          "an11.1:11.8",
          "an11.1:11.9",
          "an11.1:11.10",
          "an11.1:11.11"
        ],
        "segmentGroups": [
          [
            "an11.1:11.7",
            "an11.1:11.8",
            "an11.1:11.9",
            "an11.1:11.10",
            "an11.1:11.11"
          ]
        ],
        "comparisonNote": "An excerpt from the Pāli parallel, not a translation of the Chinese Āgama wording.",
        "guideParagraphIndices": [
          166
        ],
        "guidePath": "eightfold-path/index.html"
      },
      {
        "id": "ma200-raft",
        "uid": "mn22",
        "chineseSource": "MA 200",
        "relation": "full",
        "text": "In the same way, I have taught a simile of the teaching as a raft: for crossing over, not for holding on. By understanding the simile of the raft, you will even give up the teachings, let alone what is not the teachings.",
        "source": "https://suttacentral.net/mn22/en/sujato",
        "sourceLabel": "MN22 · The Simile of the Cobra — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to MA 200",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn22:13.26",
          "mn22:14.1"
        ],
        "segmentGroups": [
          [
            "mn22:13.26",
            "mn22:14.1"
          ]
        ],
        "comparisonNote": "An excerpt from the Pāli parallel, not a translation of the Chinese Āgama wording.",
        "guideParagraphIndices": [
          252
        ],
        "guidePath": "eightfold-path/index.html"
      },
      {
        "id": "sa771-far-shore-verse",
        "uid": "sn45.34",
        "chineseSource": "SA 771",
        "relation": "full",
        "text": "“Few are those among humans who cross to the far shore. The rest just run around on the near shore. When the teaching is well explained, the people who practice accordingly will cross over Death’s dominion so hard to pass.",
        "source": "https://suttacentral.net/sn45.34/en/sujato",
        "sourceLabel": "SN45.34 · Going to the Far Shore — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 771",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "sn45.34:3.1",
          "sn45.34:3.2",
          "sn45.34:3.3",
          "sn45.34:3.4",
          "sn45.34:4.1",
          "sn45.34:4.2",
          "sn45.34:4.3",
          "sn45.34:4.4"
        ],
        "segmentGroups": [
          [
            "sn45.34:3.1",
            "sn45.34:3.2",
            "sn45.34:3.3",
            "sn45.34:3.4",
            "sn45.34:4.1",
            "sn45.34:4.2",
            "sn45.34:4.3",
            "sn45.34:4.4"
          ]
        ],
        "comparisonNote": "The first eight Pāli verse lines correspond to the four paired Chinese verse lines. The excerpt ends at the sentence boundary without an invented closing quotation mark or ellipsis. Equanimity is the author’s teaching heading, kept separate from the canonical title Going to the Far Shore.",
        "guideParagraphIndices": [
          89
        ],
        "guidePath": "eightfold-path/index.html"
      }
    ]
  },
  "ja": {
    "lang": "ja",
    "bookTitle": "八正道と十善業道",
    "totalPages": 110,
    "sceneTitles": {
      "1": "はじまり｜暗闇の中を手探りで",
      "2": "正見｜地図を読み取る",
      "3": "正志｜羅針盤を合わせる",
      "4": "悪い行いが心を乱す",
      "5": "正語｜恥じる心と正直さ",
      "6": "正業｜盗まず、殺さず、後悔なく",
      "7": "正業｜不邪淫",
      "8": "正命｜清らかな暮らしの糧",
      "9": "正方便・正精進｜流れに逆らって漕ぐ",
      "10": "正念｜行く先を忘れず、波を見る",
      "11": "正定｜澄みわたる水面",
      "12": "岸に着く｜いかだのたとえと捨",
      "13": "まとめ",
      "14": "制作について｜経蔵への入り口"
    },
    "pages": [
      {
        "scene": 1,
        "subtitle": 1,
        "title": "はじまり｜暗闇の中を手探りで",
        "timeApprox": "00:00–00:08",
        "lines": [
          "まだ太陽が昇らないうちは、私たちは暗闇の中を手探りで進み、自分に見えているものこそ本当だと思いがちです。"
        ],
        "image": "../../docs/eightfold-path/assets/01-darkness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "",
        "verseLabel": "",
        "source": null,
        "index": 0
      },
      {
        "scene": 2,
        "subtitle": 1,
        "title": "正見｜地図を読み取る",
        "timeApprox": "00:08–00:14",
        "lines": [
          "日の光が差しこむと、子猫は手にした「正見」という地図を、ようやくはっきり見ることができました。"
        ],
        "image": "../../docs/eightfold-path/assets/02-right-view.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "「比丘たちよ、昇りつつある太陽には、これが先行となり、これが前兆となります。すなわち、この、日の出です。比丘たちよ、まさしく、このように、まさに、比丘にとって、聖なる八つの支分ある道の生起には、これが先行となり、これが前兆となります。すなわち、この、根源のままに意を為すこと（如理作意）の成就です。",
        "verseLabel": "相応部45.55（根源のままに意を為すことの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第748経（漢訳は正見、下記は如理作意）と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.55/jpn/kansai",
        "index": 1,
        "sourceLabel": "相応部45.55（根源のままに意を為すことの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第748経（漢訳は正見、下記は如理作意）と対照（関連教説・漢訳と異なる））",
        "quoteId": "dawn-right-view"
      },
      {
        "scene": 2,
        "subtitle": 2,
        "title": "正見｜地図を読み取る",
        "timeApprox": "00:14–00:18",
        "lines": [
          "一見すると、その地図には「どこが安全で、どこが危険か」が記されています。"
        ],
        "image": "../../docs/eightfold-path/assets/02-right-view.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、煩悩を有し、功徳を分有し、〔生存の〕依り所あるものを報いとする、正しい見解なのですか。『布施された〔施物の果〕は存在する』『祭祀された〔供物の果〕は存在する』『捧げられたもの〔の果〕は存在する』『諸々の善く為され悪しく為された行為の果たる報いは存在する』『この世は存在する』『他の世は存在する』『母は存在する』『父は存在する』『化生の有情たちは存在する』『すなわち、そして、この世を、さらに、他の世を、自ら、証知して、実証して、〔他者に〕知らせる、世における正しい至達者にして正しい実践者たる沙門や婆羅門たちは存在する』とは、比丘たちよ、これは、煩悩を有し、功徳を分有し、〔生存の〕依り所あるものを報いとする、正しい見解です。",
        "verseLabel": "中部117（大いなる四十なるものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正見と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/mn117/jpn/kansai",
        "index": 2,
        "sourceLabel": "中部117（大いなる四十なるものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正見と対照（関連教説・漢訳と異なる））",
        "quoteId": "worldly-right-view"
      },
      {
        "scene": 2,
        "subtitle": 3,
        "title": "正見｜地図を読み取る",
        "timeApprox": "00:18–00:24",
        "lines": [
          "布施や善い行いには価値があり、善い行いにも悪い行いにも、その報いがあること。"
        ],
        "image": "../../docs/eightfold-path/assets/02-right-view.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、煩悩を有し、功徳を分有し、〔生存の〕依り所あるものを報いとする、正しい見解なのですか。『布施された〔施物の果〕は存在する』『祭祀された〔供物の果〕は存在する』『捧げられたもの〔の果〕は存在する』『諸々の善く為され悪しく為された行為の果たる報いは存在する』『この世は存在する』『他の世は存在する』『母は存在する』『父は存在する』『化生の有情たちは存在する』『すなわち、そして、この世を、さらに、他の世を、自ら、証知して、実証して、〔他者に〕知らせる、世における正しい至達者にして正しい実践者たる沙門や婆羅門たちは存在する』とは、比丘たちよ、これは、煩悩を有し、功徳を分有し、〔生存の〕依り所あるものを報いとする、正しい見解です。",
        "verseLabel": "中部117（大いなる四十なるものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正見と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/mn117/jpn/kansai",
        "index": 3,
        "sourceLabel": "中部117（大いなる四十なるものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正見と対照（関連教説・漢訳と異なる））",
        "quoteId": "worldly-right-view"
      },
      {
        "scene": 2,
        "subtitle": 4,
        "title": "正見｜地図を読み取る",
        "timeApprox": "00:24–00:30",
        "lines": [
          "前の生と次の生があり、父母には育ててくれた恩があること。"
        ],
        "image": "../../docs/eightfold-path/assets/02-right-view.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、煩悩を有し、功徳を分有し、〔生存の〕依り所あるものを報いとする、正しい見解なのですか。『布施された〔施物の果〕は存在する』『祭祀された〔供物の果〕は存在する』『捧げられたもの〔の果〕は存在する』『諸々の善く為され悪しく為された行為の果たる報いは存在する』『この世は存在する』『他の世は存在する』『母は存在する』『父は存在する』『化生の有情たちは存在する』『すなわち、そして、この世を、さらに、他の世を、自ら、証知して、実証して、〔他者に〕知らせる、世における正しい至達者にして正しい実践者たる沙門や婆羅門たちは存在する』とは、比丘たちよ、これは、煩悩を有し、功徳を分有し、〔生存の〕依り所あるものを報いとする、正しい見解です。",
        "verseLabel": "中部117（大いなる四十なるものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正見と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/mn117/jpn/kansai",
        "index": 4,
        "sourceLabel": "中部117（大いなる四十なるものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正見と対照（関連教説・漢訳と異なる））",
        "quoteId": "worldly-right-view"
      },
      {
        "scene": 2,
        "subtitle": 5,
        "title": "正見｜地図を読み取る",
        "timeApprox": "00:30–00:35",
        "lines": [
          "そしてこの世には、修行して悟り、輪廻の苦しみをすっかり越えた阿羅漢がいることを、地図は教えています。"
        ],
        "image": "../../docs/eightfold-path/assets/02-right-view.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、煩悩を有し、功徳を分有し、〔生存の〕依り所あるものを報いとする、正しい見解なのですか。『布施された〔施物の果〕は存在する』『祭祀された〔供物の果〕は存在する』『捧げられたもの〔の果〕は存在する』『諸々の善く為され悪しく為された行為の果たる報いは存在する』『この世は存在する』『他の世は存在する』『母は存在する』『父は存在する』『化生の有情たちは存在する』『すなわち、そして、この世を、さらに、他の世を、自ら、証知して、実証して、〔他者に〕知らせる、世における正しい至達者にして正しい実践者たる沙門や婆羅門たちは存在する』とは、比丘たちよ、これは、煩悩を有し、功徳を分有し、〔生存の〕依り所あるものを報いとする、正しい見解です。",
        "verseLabel": "中部117（大いなる四十なるものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正見と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/mn117/jpn/kansai",
        "index": 5,
        "sourceLabel": "中部117（大いなる四十なるものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正見と対照（関連教説・漢訳と異なる））",
        "quoteId": "worldly-right-view"
      },
      {
        "scene": 2,
        "subtitle": 6,
        "title": "正見｜地図を読み取る",
        "timeApprox": "00:35–00:40",
        "lines": [
          "でも、それだけではありません。「正見」の地図には、もっと深い道案内があります。"
        ],
        "image": "../../docs/eightfold-path/assets/02-right-view.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、聖なるものにして、煩悩なく、世〔俗〕を超えるものであり、道の支分たる、正しい見解なのですか。比丘たちよ、すなわち、まさに、聖なる心の者であり、煩悩なき心の者である、聖なる道を保有する者の、聖なる道を修めている者の、智慧、智慧の機能（慧根）、智慧の力（慧力）、法（真理）の判別という正覚の支分（択法覚支）、正しい見解という道の支分は、比丘たちよ、これは、聖なるものにして、煩悩なく、世〔俗〕を超えるものであり、道の支分たる、正しい見解と説かれます。",
        "verseLabel": "中部117（大いなる四十なるものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第785経と対照（類似経））",
        "source": "https://suttacentral.net/mn117/jpn/kansai",
        "index": 6,
        "sourceLabel": "中部117（大いなる四十なるものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第785経と対照（類似経））",
        "quoteId": "noble-right-view"
      },
      {
        "scene": 2,
        "subtitle": 7,
        "title": "正見｜地図を読み取る",
        "timeApprox": "00:40–00:45",
        "lines": [
          "目の前に流れる、生老病死の「生死の流れ」を渡るには、"
        ],
        "image": "../../docs/eightfold-path/assets/02-right-view.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、聖なるものにして、煩悩なく、世〔俗〕を超えるものであり、道の支分たる、正しい見解なのですか。比丘たちよ、すなわち、まさに、聖なる心の者であり、煩悩なき心の者である、聖なる道を保有する者の、聖なる道を修めている者の、智慧、智慧の機能（慧根）、智慧の力（慧力）、法（真理）の判別という正覚の支分（択法覚支）、正しい見解という道の支分は、比丘たちよ、これは、聖なるものにして、煩悩なく、世〔俗〕を超えるものであり、道の支分たる、正しい見解と説かれます。",
        "verseLabel": "中部117（大いなる四十なるものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第785経と対照（類似経））",
        "source": "https://suttacentral.net/mn117/jpn/kansai",
        "index": 7,
        "sourceLabel": "中部117（大いなる四十なるものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第785経と対照（類似経））",
        "quoteId": "noble-right-view"
      },
      {
        "scene": 2,
        "subtitle": 8,
        "title": "正見｜地図を読み取る",
        "timeApprox": "00:45–00:50",
        "lines": [
          "「苦」の真実と、煩悩が静まる道筋を、見抜く必要があるのです。"
        ],
        "image": "../../docs/eightfold-path/assets/02-right-view.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、聖なるものにして、煩悩なく、世〔俗〕を超えるものであり、道の支分たる、正しい見解なのですか。比丘たちよ、すなわち、まさに、聖なる心の者であり、煩悩なき心の者である、聖なる道を保有する者の、聖なる道を修めている者の、智慧、智慧の機能（慧根）、智慧の力（慧力）、法（真理）の判別という正覚の支分（択法覚支）、正しい見解という道の支分は、比丘たちよ、これは、聖なるものにして、煩悩なく、世〔俗〕を超えるものであり、道の支分たる、正しい見解と説かれます。",
        "verseLabel": "中部117（大いなる四十なるものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第785経と対照（類似経））",
        "source": "https://suttacentral.net/mn117/jpn/kansai",
        "index": 8,
        "sourceLabel": "中部117（大いなる四十なるものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第785経と対照（類似経））",
        "quoteId": "noble-right-view"
      },
      {
        "scene": 2,
        "subtitle": 9,
        "title": "正見｜地図を読み取る",
        "timeApprox": "00:50–00:54",
        "lines": [
          "この隠れた道筋を読み取って初めて、"
        ],
        "image": "../../docs/eightfold-path/assets/02-right-view.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、聖なるものにして、煩悩なく、世〔俗〕を超えるものであり、道の支分たる、正しい見解なのですか。比丘たちよ、すなわち、まさに、聖なる心の者であり、煩悩なき心の者である、聖なる道を保有する者の、聖なる道を修めている者の、智慧、智慧の機能（慧根）、智慧の力（慧力）、法（真理）の判別という正覚の支分（択法覚支）、正しい見解という道の支分は、比丘たちよ、これは、聖なるものにして、煩悩なく、世〔俗〕を超えるものであり、道の支分たる、正しい見解と説かれます。",
        "verseLabel": "中部117（大いなる四十なるものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第785経と対照（類似経））",
        "source": "https://suttacentral.net/mn117/jpn/kansai",
        "index": 9,
        "sourceLabel": "中部117（大いなる四十なるものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第785経と対照（類似経））",
        "quoteId": "noble-right-view"
      },
      {
        "scene": 2,
        "subtitle": 10,
        "title": "正見｜地図を読み取る",
        "timeApprox": "00:54–00:58",
        "lines": [
          "同じ所をぐるぐる歩いていた岸辺から、本当に旅立ち、安らかな向こう岸へ進めます。"
        ],
        "image": "../../docs/eightfold-path/assets/02-right-view.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、聖なるものにして、煩悩なく、世〔俗〕を超えるものであり、道の支分たる、正しい見解なのですか。比丘たちよ、すなわち、まさに、聖なる心の者であり、煩悩なき心の者である、聖なる道を保有する者の、聖なる道を修めている者の、智慧、智慧の機能（慧根）、智慧の力（慧力）、法（真理）の判別という正覚の支分（択法覚支）、正しい見解という道の支分は、比丘たちよ、これは、聖なるものにして、煩悩なく、世〔俗〕を超えるものであり、道の支分たる、正しい見解と説かれます。",
        "verseLabel": "中部117（大いなる四十なるものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第785経と対照（類似経））",
        "source": "https://suttacentral.net/mn117/jpn/kansai",
        "index": 10,
        "sourceLabel": "中部117（大いなる四十なるものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第785経と対照（類似経））",
        "quoteId": "noble-right-view"
      },
      {
        "scene": 3,
        "subtitle": 1,
        "title": "正志｜羅針盤を合わせる",
        "timeApprox": "00:59–01:04",
        "lines": [
          "地図を手にしたら、次には、何ものにも惑わされない羅針盤が必要です。"
        ],
        "image": "../../docs/eightfold-path/assets/03-right-intention.webp",
        "dimensions": [
          1536,
          864
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、正しい思惟なのですか。比丘たちよ、すなわち、まさに、離欲の思考であり、憎悪なき思考であり、悩害なき思考です。比丘たちよ、これは、正しい思惟と説かれます。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正志と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 11,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正志と対照（関連教説・漢訳と異なる））",
        "quoteId": "right-intention"
      },
      {
        "scene": 3,
        "subtitle": 2,
        "title": "正志｜羅針盤を合わせる",
        "timeApprox": "01:04–01:09",
        "lines": [
          "これまで私たちの心の針は、くるくると激しく回っていました。"
        ],
        "image": "../../docs/eightfold-path/assets/03-right-intention.webp",
        "dimensions": [
          1536,
          864
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、正しい思惟なのですか。比丘たちよ、すなわち、まさに、離欲の思考であり、憎悪なき思考であり、悩害なき思考です。比丘たちよ、これは、正しい思惟と説かれます。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正志と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 12,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正志と対照（関連教説・漢訳と異なる））",
        "quoteId": "right-intention"
      },
      {
        "scene": 3,
        "subtitle": 3,
        "title": "正志｜羅針盤を合わせる",
        "timeApprox": "01:09–01:17",
        "lines": [
          "好きなものをつかもうとして「貪り」へ傾いたり、嫌なものを押しのけようとして「怒り」へ向いたり。"
        ],
        "image": "../../docs/eightfold-path/assets/03-right-intention.webp",
        "dimensions": [
          1536,
          864
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、正しい思惟なのですか。比丘たちよ、すなわち、まさに、離欲の思考であり、憎悪なき思考であり、悩害なき思考です。比丘たちよ、これは、正しい思惟と説かれます。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正志と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 13,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正志と対照（関連教説・漢訳と異なる））",
        "quoteId": "right-intention"
      },
      {
        "scene": 3,
        "subtitle": 4,
        "title": "正志｜羅針盤を合わせる",
        "timeApprox": "01:17–01:22",
        "lines": [
          "その混乱を止めようと、子猫はブッダの厳しい戒めを思い出しました。"
        ],
        "image": "../../docs/eightfold-path/assets/03-right-intention.webp",
        "dimensions": [
          1536,
          864
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、そこにおいて、有聞の聖なる弟子は、かくのごとく深慮します。『燃え盛り、灼熱し、光を有するものと成った、熱せられた鉄の箆で、眼の機能が擦り付けられたとして、とりあえず、そのままにしておけ。さあ、わたしは、これだけに意を為すのだ。かくのごとく、眼は、無常である。諸々の形態は、無常である。眼の識知〔作用〕は、無常である。眼の接触は、無常である。すなわち、また、この、眼の接触という縁あることから生起する、感受されたものであるなら、あるいは、安楽も、あるいは、苦痛も、あるいは、苦でもなく楽でもないものも、それもまた無常である。",
        "verseLabel": "相応部35.235（燃え盛るものの教相の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第241経対応）",
        "source": "https://suttacentral.net/sn35.235/jpn/kansai",
        "index": 14,
        "sourceLabel": "相応部35.235（燃え盛るものの教相の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第241経対応）",
        "quoteId": "burning-iron"
      },
      {
        "scene": 3,
        "subtitle": 5,
        "title": "正志｜羅針盤を合わせる",
        "timeApprox": "01:22–01:29",
        "lines": [
          "その戒めを絵本の言葉で表すと、「欲望をかき立てる姿に心を奪われるくらいなら、熱した鉄の槍で目を刺されるほうがよい」というほどです。"
        ],
        "image": "../../docs/eightfold-path/assets/03-right-intention.webp",
        "dimensions": [
          1536,
          864
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、そこにおいて、有聞の聖なる弟子は、かくのごとく深慮します。『燃え盛り、灼熱し、光を有するものと成った、熱せられた鉄の箆で、眼の機能が擦り付けられたとして、とりあえず、そのままにしておけ。さあ、わたしは、これだけに意を為すのだ。かくのごとく、眼は、無常である。諸々の形態は、無常である。眼の識知〔作用〕は、無常である。眼の接触は、無常である。すなわち、また、この、眼の接触という縁あることから生起する、感受されたものであるなら、あるいは、安楽も、あるいは、苦痛も、あるいは、苦でもなく楽でもないものも、それもまた無常である。",
        "verseLabel": "相応部35.235（燃え盛るものの教相の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第241経対応）",
        "source": "https://suttacentral.net/sn35.235/jpn/kansai",
        "index": 15,
        "sourceLabel": "相応部35.235（燃え盛るものの教相の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第241経対応）",
        "quoteId": "burning-iron"
      },
      {
        "scene": 3,
        "subtitle": 6,
        "title": "正志｜羅針盤を合わせる",
        "timeApprox": "01:29–01:35",
        "lines": [
          "鉄の槍のように揺るがない決意で、子猫は針を、三つの安全な方向へ合わせました。"
        ],
        "image": "../../docs/eightfold-path/assets/03-right-intention.webp",
        "dimensions": [
          1536,
          864
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、正しい思惟なのですか。比丘たちよ、すなわち、まさに、離欲の思考であり、憎悪なき思考であり、悩害なき思考です。比丘たちよ、これは、正しい思惟と説かれます。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正志と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 16,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正志と対照（関連教説・漢訳と異なる））",
        "quoteId": "right-intention"
      },
      {
        "scene": 3,
        "subtitle": 7,
        "title": "正志｜羅針盤を合わせる",
        "timeApprox": "01:35–01:40",
        "lines": [
          "一つ目は「離欲」。手をゆるめて、どうしても手に入れたいという思いを手放すこと。"
        ],
        "image": "../../docs/eightfold-path/assets/03-right-intention.webp",
        "dimensions": [
          1536,
          864
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、正しい思惟なのですか。比丘たちよ、すなわち、まさに、離欲の思考であり、憎悪なき思考であり、悩害なき思考です。比丘たちよ、これは、正しい思惟と説かれます。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正志と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 17,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正志と対照（関連教説・漢訳と異なる））",
        "quoteId": "right-intention"
      },
      {
        "scene": 3,
        "subtitle": 8,
        "title": "正志｜羅針盤を合わせる",
        "timeApprox": "01:40–01:45",
        "lines": [
          "二つ目は「怒らないこと」。心のとげを抜き、敵意を抱かないこと。"
        ],
        "image": "../../docs/eightfold-path/assets/03-right-intention.webp",
        "dimensions": [
          1536,
          864
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、正しい思惟なのですか。比丘たちよ、すなわち、まさに、離欲の思考であり、憎悪なき思考であり、悩害なき思考です。比丘たちよ、これは、正しい思惟と説かれます。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正志と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 18,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正志と対照（関連教説・漢訳と異なる））",
        "quoteId": "right-intention"
      },
      {
        "scene": 3,
        "subtitle": 9,
        "title": "正志｜羅針盤を合わせる",
        "timeApprox": "01:45–01:50",
        "lines": [
          "三つ目は「害さないこと」。一つ一つの命を大切にし、傷つけないこと。"
        ],
        "image": "../../docs/eightfold-path/assets/03-right-intention.webp",
        "dimensions": [
          1536,
          864
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、正しい思惟なのですか。比丘たちよ、すなわち、まさに、離欲の思考であり、憎悪なき思考であり、悩害なき思考です。比丘たちよ、これは、正しい思惟と説かれます。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正志と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 19,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正志と対照（関連教説・漢訳と異なる））",
        "quoteId": "right-intention"
      },
      {
        "scene": 3,
        "subtitle": 10,
        "title": "正志｜羅針盤を合わせる",
        "timeApprox": "01:50–01:57",
        "lines": [
          "針が揺れなくなれば、真理の流れに沿って、煩悩を越え、向こう岸へ進めます。"
        ],
        "image": "../../docs/eightfold-path/assets/03-right-intention.webp",
        "dimensions": [
          1536,
          864
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、正しい思惟なのですか。比丘たちよ、すなわち、まさに、離欲の思考であり、憎悪なき思考であり、悩害なき思考です。比丘たちよ、これは、正しい思惟と説かれます。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正志と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 20,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正志と対照（関連教説・漢訳と異なる））",
        "quoteId": "right-intention"
      },
      {
        "scene": 4,
        "subtitle": 1,
        "title": "悪い行いが心を乱す",
        "timeApprox": "01:57–02:04",
        "lines": [
          "けれども、森の中は誘惑でいっぱいです。早く済ませたくて、つい、"
        ],
        "image": "../../docs/eightfold-path/assets/04-unwholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tl",
        "verse": "尊き方よ、諸々の善なる戒は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、諸々の善なる戒は、後悔なくあることを義（目的）とし、後悔なくあることを福利とします」と。\n（３）「尊き方よ、また、後悔なくあることは、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、後悔なくあることは、歓喜を義（目的）とし、歓喜を福利とします」と。\n（４）「尊き方よ、また、歓喜は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、歓喜は、喜悦を義（目的）とし、喜悦を福利とします」と。\n（５）「尊き方よ、また、喜悦は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、喜悦は、静息を義（目的）とし、静息を福利とします」と。\n（６）「尊き方よ、また、静息は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、静息は、安楽を義（目的）とし、安楽を福利とします」と。\n（７）「尊き方よ、また、安楽は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、安楽は、禅定を義（目的）とし、禅定を福利とします」と。\n（８）「尊き方よ、また、禅定は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、禅定は、事実のとおりの知見を義（目的）とし、事実のとおりの知見を福利とします」と。",
        "verseLabel": "増支部11.1（「何を義として」の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第42経対応）",
        "source": "https://suttacentral.net/an11.1/jpn/kansai",
        "index": 21,
        "sourceLabel": "増支部11.1（「何を義として」の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第42経対応）",
        "quoteId": "virtue-to-immersion"
      },
      {
        "scene": 4,
        "subtitle": 2,
        "title": "悪い行いが心を乱す",
        "timeApprox": "02:04–02:09",
        "lines": [
          "「少しくらい、きまりを破っても大丈夫かな」と思うことがあります。"
        ],
        "image": "../../docs/eightfold-path/assets/04-unwholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tl",
        "verse": "尊き方よ、諸々の善なる戒は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、諸々の善なる戒は、後悔なくあることを義（目的）とし、後悔なくあることを福利とします」と。\n（３）「尊き方よ、また、後悔なくあることは、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、後悔なくあることは、歓喜を義（目的）とし、歓喜を福利とします」と。\n（４）「尊き方よ、また、歓喜は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、歓喜は、喜悦を義（目的）とし、喜悦を福利とします」と。\n（５）「尊き方よ、また、喜悦は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、喜悦は、静息を義（目的）とし、静息を福利とします」と。\n（６）「尊き方よ、また、静息は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、静息は、安楽を義（目的）とし、安楽を福利とします」と。\n（７）「尊き方よ、また、安楽は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、安楽は、禅定を義（目的）とし、禅定を福利とします」と。\n（８）「尊き方よ、また、禅定は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、禅定は、事実のとおりの知見を義（目的）とし、事実のとおりの知見を福利とします」と。",
        "verseLabel": "増支部11.1（「何を義として」の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第42経対応）",
        "source": "https://suttacentral.net/an11.1/jpn/kansai",
        "index": 22,
        "sourceLabel": "増支部11.1（「何を義として」の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第42経対応）",
        "quoteId": "virtue-to-immersion"
      },
      {
        "scene": 4,
        "subtitle": 3,
        "title": "悪い行いが心を乱す",
        "timeApprox": "02:09–02:15",
        "lines": [
          "子猫はこっそり、切ってはいけない木を切り、うっかり罪のない鳥の卵まで割ってしまいました。"
        ],
        "image": "../../docs/eightfold-path/assets/04-unwholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tr",
        "verse": "尊き方よ、諸々の善なる戒は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、諸々の善なる戒は、後悔なくあることを義（目的）とし、後悔なくあることを福利とします」と。\n（３）「尊き方よ、また、後悔なくあることは、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、後悔なくあることは、歓喜を義（目的）とし、歓喜を福利とします」と。\n（４）「尊き方よ、また、歓喜は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、歓喜は、喜悦を義（目的）とし、喜悦を福利とします」と。\n（５）「尊き方よ、また、喜悦は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、喜悦は、静息を義（目的）とし、静息を福利とします」と。\n（６）「尊き方よ、また、静息は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、静息は、安楽を義（目的）とし、安楽を福利とします」と。\n（７）「尊き方よ、また、安楽は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、安楽は、禅定を義（目的）とし、禅定を福利とします」と。\n（８）「尊き方よ、また、禅定は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、禅定は、事実のとおりの知見を義（目的）とし、事実のとおりの知見を福利とします」と。",
        "verseLabel": "増支部11.1（「何を義として」の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第42経対応）",
        "source": "https://suttacentral.net/an11.1/jpn/kansai",
        "index": 23,
        "sourceLabel": "増支部11.1（「何を義として」の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第42経対応）",
        "quoteId": "virtue-to-immersion"
      },
      {
        "scene": 4,
        "subtitle": 4,
        "title": "悪い行いが心を乱す",
        "timeApprox": "02:15–02:21",
        "lines": [
          "森の守り手に尋ねられると、自分を守ろうと斧を背中に隠し、うそをつきました。"
        ],
        "image": "../../docs/eightfold-path/assets/04-unwholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "bl",
        "verse": "尊き方よ、諸々の善なる戒は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、諸々の善なる戒は、後悔なくあることを義（目的）とし、後悔なくあることを福利とします」と。\n（３）「尊き方よ、また、後悔なくあることは、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、後悔なくあることは、歓喜を義（目的）とし、歓喜を福利とします」と。\n（４）「尊き方よ、また、歓喜は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、歓喜は、喜悦を義（目的）とし、喜悦を福利とします」と。\n（５）「尊き方よ、また、喜悦は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、喜悦は、静息を義（目的）とし、静息を福利とします」と。\n（６）「尊き方よ、また、静息は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、静息は、安楽を義（目的）とし、安楽を福利とします」と。\n（７）「尊き方よ、また、安楽は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、安楽は、禅定を義（目的）とし、禅定を福利とします」と。\n（８）「尊き方よ、また、禅定は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、禅定は、事実のとおりの知見を義（目的）とし、事実のとおりの知見を福利とします」と。",
        "verseLabel": "増支部11.1（「何を義として」の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第42経対応）",
        "source": "https://suttacentral.net/an11.1/jpn/kansai",
        "index": 24,
        "sourceLabel": "増支部11.1（「何を義として」の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第42経対応）",
        "quoteId": "virtue-to-immersion"
      },
      {
        "scene": 4,
        "subtitle": 5,
        "title": "悪い行いが心を乱す",
        "timeApprox": "02:21–02:27",
        "lines": [
          "いかだは早くできたように見えましたが、その晩、子猫は眠れませんでした。"
        ],
        "image": "../../docs/eightfold-path/assets/04-unwholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "br",
        "verse": "尊き方よ、諸々の善なる戒は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、諸々の善なる戒は、後悔なくあることを義（目的）とし、後悔なくあることを福利とします」と。\n（３）「尊き方よ、また、後悔なくあることは、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、後悔なくあることは、歓喜を義（目的）とし、歓喜を福利とします」と。\n（４）「尊き方よ、また、歓喜は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、歓喜は、喜悦を義（目的）とし、喜悦を福利とします」と。\n（５）「尊き方よ、また、喜悦は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、喜悦は、静息を義（目的）とし、静息を福利とします」と。\n（６）「尊き方よ、また、静息は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、静息は、安楽を義（目的）とし、安楽を福利とします」と。\n（７）「尊き方よ、また、安楽は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、安楽は、禅定を義（目的）とし、禅定を福利とします」と。\n（８）「尊き方よ、また、禅定は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、禅定は、事実のとおりの知見を義（目的）とし、事実のとおりの知見を福利とします」と。",
        "verseLabel": "増支部11.1（「何を義として」の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第42経対応）",
        "source": "https://suttacentral.net/an11.1/jpn/kansai",
        "index": 25,
        "sourceLabel": "増支部11.1（「何を義として」の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第42経対応）",
        "quoteId": "virtue-to-immersion"
      },
      {
        "scene": 4,
        "subtitle": 6,
        "title": "悪い行いが心を乱す",
        "timeApprox": "02:27–02:34",
        "lines": [
          "割れた卵と、うそがばれる怖さが悪い夢になり、心の中で騒ぎ続けます。"
        ],
        "image": "../../docs/eightfold-path/assets/04-unwholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "br",
        "verse": "尊き方よ、諸々の善なる戒は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、諸々の善なる戒は、後悔なくあることを義（目的）とし、後悔なくあることを福利とします」と。\n（３）「尊き方よ、また、後悔なくあることは、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、後悔なくあることは、歓喜を義（目的）とし、歓喜を福利とします」と。\n（４）「尊き方よ、また、歓喜は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、歓喜は、喜悦を義（目的）とし、喜悦を福利とします」と。\n（５）「尊き方よ、また、喜悦は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、喜悦は、静息を義（目的）とし、静息を福利とします」と。\n（６）「尊き方よ、また、静息は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、静息は、安楽を義（目的）とし、安楽を福利とします」と。\n（７）「尊き方よ、また、安楽は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、安楽は、禅定を義（目的）とし、禅定を福利とします」と。\n（８）「尊き方よ、また、禅定は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、禅定は、事実のとおりの知見を義（目的）とし、事実のとおりの知見を福利とします」と。",
        "verseLabel": "増支部11.1（「何を義として」の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第42経対応）",
        "source": "https://suttacentral.net/an11.1/jpn/kansai",
        "index": 26,
        "sourceLabel": "増支部11.1（「何を義として」の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第42経対応）",
        "quoteId": "virtue-to-immersion"
      },
      {
        "scene": 4,
        "subtitle": 7,
        "title": "悪い行いが心を乱す",
        "timeApprox": "02:34–02:40",
        "lines": [
          "ブッダの教えでは、きまりを守るのは誰かに気に入られるためではなく、「後悔しないため」なのです。"
        ],
        "image": "../../docs/eightfold-path/assets/04-unwholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "br",
        "verse": "尊き方よ、諸々の善なる戒は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、諸々の善なる戒は、後悔なくあることを義（目的）とし、後悔なくあることを福利とします」と。\n（３）「尊き方よ、また、後悔なくあることは、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、後悔なくあることは、歓喜を義（目的）とし、歓喜を福利とします」と。\n（４）「尊き方よ、また、歓喜は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、歓喜は、喜悦を義（目的）とし、喜悦を福利とします」と。\n（５）「尊き方よ、また、喜悦は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、喜悦は、静息を義（目的）とし、静息を福利とします」と。\n（６）「尊き方よ、また、静息は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、静息は、安楽を義（目的）とし、安楽を福利とします」と。\n（７）「尊き方よ、また、安楽は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、安楽は、禅定を義（目的）とし、禅定を福利とします」と。\n（８）「尊き方よ、また、禅定は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、禅定は、事実のとおりの知見を義（目的）とし、事実のとおりの知見を福利とします」と。",
        "verseLabel": "増支部11.1（「何を義として」の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第42経対応）",
        "source": "https://suttacentral.net/an11.1/jpn/kansai",
        "index": 27,
        "sourceLabel": "増支部11.1（「何を義として」の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第42経対応）",
        "quoteId": "virtue-to-immersion"
      },
      {
        "scene": 4,
        "subtitle": 8,
        "title": "悪い行いが心を乱す",
        "timeApprox": "02:40–02:45",
        "lines": [
          "心にわだかまりがあると、喜びは入ってこられず、心も静まりません。"
        ],
        "image": "../../docs/eightfold-path/assets/04-unwholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "br",
        "verse": "尊き方よ、諸々の善なる戒は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、諸々の善なる戒は、後悔なくあることを義（目的）とし、後悔なくあることを福利とします」と。\n（３）「尊き方よ、また、後悔なくあることは、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、後悔なくあることは、歓喜を義（目的）とし、歓喜を福利とします」と。\n（４）「尊き方よ、また、歓喜は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、歓喜は、喜悦を義（目的）とし、喜悦を福利とします」と。\n（５）「尊き方よ、また、喜悦は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、喜悦は、静息を義（目的）とし、静息を福利とします」と。\n（６）「尊き方よ、また、静息は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、静息は、安楽を義（目的）とし、安楽を福利とします」と。\n（７）「尊き方よ、また、安楽は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、安楽は、禅定を義（目的）とし、禅定を福利とします」と。\n（８）「尊き方よ、また、禅定は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、禅定は、事実のとおりの知見を義（目的）とし、事実のとおりの知見を福利とします」と。",
        "verseLabel": "増支部11.1（「何を義として」の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第42経対応）",
        "source": "https://suttacentral.net/an11.1/jpn/kansai",
        "index": 28,
        "sourceLabel": "増支部11.1（「何を義として」の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第42経対応）",
        "quoteId": "virtue-to-immersion"
      },
      {
        "scene": 4,
        "subtitle": 9,
        "title": "悪い行いが心を乱す",
        "timeApprox": "02:45–02:50",
        "lines": [
          "水の漏れる舟では、風や波の中で安定していられません。"
        ],
        "image": "../../docs/eightfold-path/assets/04-unwholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "br",
        "verse": "尊き方よ、諸々の善なる戒は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、諸々の善なる戒は、後悔なくあることを義（目的）とし、後悔なくあることを福利とします」と。\n（３）「尊き方よ、また、後悔なくあることは、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、後悔なくあることは、歓喜を義（目的）とし、歓喜を福利とします」と。\n（４）「尊き方よ、また、歓喜は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、歓喜は、喜悦を義（目的）とし、喜悦を福利とします」と。\n（５）「尊き方よ、また、喜悦は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、喜悦は、静息を義（目的）とし、静息を福利とします」と。\n（６）「尊き方よ、また、静息は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、静息は、安楽を義（目的）とし、安楽を福利とします」と。\n（７）「尊き方よ、また、安楽は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、安楽は、禅定を義（目的）とし、禅定を福利とします」と。\n（８）「尊き方よ、また、禅定は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、禅定は、事実のとおりの知見を義（目的）とし、事実のとおりの知見を福利とします」と。",
        "verseLabel": "増支部11.1（「何を義として」の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第42経対応）",
        "source": "https://suttacentral.net/an11.1/jpn/kansai",
        "index": 29,
        "sourceLabel": "増支部11.1（「何を義として」の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第42経対応）",
        "quoteId": "virtue-to-immersion"
      },
      {
        "scene": 4,
        "subtitle": 10,
        "title": "悪い行いが心を乱す",
        "timeApprox": "02:50–02:55",
        "lines": [
          "だから向こう岸へ進むには、まず、行いにあいた穴をふさぐ必要があるのです。"
        ],
        "image": "../../docs/eightfold-path/assets/04-unwholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "br",
        "verse": "尊き方よ、諸々の善なる戒は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、諸々の善なる戒は、後悔なくあることを義（目的）とし、後悔なくあることを福利とします」と。\n（３）「尊き方よ、また、後悔なくあることは、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、後悔なくあることは、歓喜を義（目的）とし、歓喜を福利とします」と。\n（４）「尊き方よ、また、歓喜は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、歓喜は、喜悦を義（目的）とし、喜悦を福利とします」と。\n（５）「尊き方よ、また、喜悦は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、喜悦は、静息を義（目的）とし、静息を福利とします」と。\n（６）「尊き方よ、また、静息は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、静息は、安楽を義（目的）とし、安楽を福利とします」と。\n（７）「尊き方よ、また、安楽は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、安楽は、禅定を義（目的）とし、禅定を福利とします」と。\n（８）「尊き方よ、また、禅定は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、禅定は、事実のとおりの知見を義（目的）とし、事実のとおりの知見を福利とします」と。",
        "verseLabel": "増支部11.1（「何を義として」の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第42経対応）",
        "source": "https://suttacentral.net/an11.1/jpn/kansai",
        "index": 30,
        "sourceLabel": "増支部11.1（「何を義として」の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第42経対応）",
        "quoteId": "virtue-to-immersion"
      },
      {
        "scene": 5,
        "subtitle": 1,
        "title": "正語｜恥じる心と正直さ",
        "timeApprox": "02:55–03:04",
        "lines": [
          "太陽が昇り、心にも光が差すと、子猫は昨夜の悪い夢を思い出し、自分の行いを恥じました。"
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tl",
        "verse": "比丘たちよ、しかしながら、まさに、明知を先行として、諸々の善なる法（性質）への入定あることから、まさしく、ただちに、恥〔の思い〕と〔良心の〕咎め（慚愧）があります。比丘たちよ、明知を具した知ある者には、正しい見解（正見）が発生します。正しい見解ある者には、正しい思惟（正思惟）が発生します。正しい思惟ある者には、正しい言葉（正語）が発生します。正しい言葉ある者には、正しい行業（正業）が発生します。正しい行業ある者には、正しい生き方（正命）が発生します。正しい生き方ある者には、正しい努力（正精進）が発生します。正しい努力ある者には、正しい気づき（正念）が発生します。正しい気づきある者には、正しい禅定（正定）が発生します。",
        "verseLabel": "相応部45.1（無明の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第749経対応）",
        "source": "https://suttacentral.net/sn45.1/jpn/kansai",
        "index": 31,
        "sourceLabel": "相応部45.1（無明の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第749経対応）",
        "quoteId": "knowledge-and-conscience"
      },
      {
        "scene": 5,
        "subtitle": 2,
        "title": "正語｜恥じる心と正直さ",
        "timeApprox": "03:04–03:13",
        "lines": [
          "その恥じる心は、ちょうどよい時に降る雨のように、貪りの衝動を洗い流しました。子猫はやり直すことにしました。"
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tl",
        "verse": "比丘たちよ、しかしながら、まさに、明知を先行として、諸々の善なる法（性質）への入定あることから、まさしく、ただちに、恥〔の思い〕と〔良心の〕咎め（慚愧）があります。比丘たちよ、明知を具した知ある者には、正しい見解（正見）が発生します。正しい見解ある者には、正しい思惟（正思惟）が発生します。正しい思惟ある者には、正しい言葉（正語）が発生します。正しい言葉ある者には、正しい行業（正業）が発生します。正しい行業ある者には、正しい生き方（正命）が発生します。正しい生き方ある者には、正しい努力（正精進）が発生します。正しい努力ある者には、正しい気づき（正念）が発生します。正しい気づきある者には、正しい禅定（正定）が発生します。",
        "verseLabel": "相応部45.1（無明の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第749経対応）",
        "source": "https://suttacentral.net/sn45.1/jpn/kansai",
        "index": 32,
        "sourceLabel": "相応部45.1（無明の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第749経対応）",
        "quoteId": "knowledge-and-conscience"
      },
      {
        "scene": 5,
        "subtitle": 3,
        "title": "正語｜恥じる心と正直さ",
        "timeApprox": "03:13–03:20",
        "lines": [
          "勇気を出して、森を守る黒熊のもとへ行き、深く頭を下げました。「ごめんなさい。昨日、うそをつきました。」"
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tl",
        "verse": "比丘たちよ、では、どのようなものが、正しい言葉なのですか。比丘たちよ、すなわち、まさに、虚偽を説くことから離れている〔生き方〕であり、中傷の言葉から離れている〔生き方〕であり、粗暴な言葉から離れている〔生き方〕であり、雑駁な虚論から離れている〔生き方〕です。比丘たちよ、これは、正しい言葉と説かれます。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正語と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 33,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正語と対照（関連教説・漢訳と異なる））",
        "quoteId": "right-speech"
      },
      {
        "scene": 5,
        "subtitle": 4,
        "title": "正語｜恥じる心と正直さ",
        "timeApprox": "03:20–03:25",
        "lines": [
          "これは「正語」の中の、うそをつかないこと。正直に話すと、心の重い石が下りたようでした。"
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tl",
        "verse": "比丘たちよ、では、どのようなものが、正しい言葉なのですか。比丘たちよ、すなわち、まさに、虚偽を説くことから離れている〔生き方〕であり、中傷の言葉から離れている〔生き方〕であり、粗暴な言葉から離れている〔生き方〕であり、雑駁な虚論から離れている〔生き方〕です。比丘たちよ、これは、正しい言葉と説かれます。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正語と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 34,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正語と対照（関連教説・漢訳と異なる））",
        "quoteId": "right-speech"
      },
      {
        "scene": 5,
        "subtitle": 5,
        "title": "正語｜恥じる心と正直さ",
        "timeApprox": "03:25–03:32",
        "lines": [
          "子猫はようやくわかりました。言葉は互いをつなぐ橋であり、相手を傷つける武器にしてはいけないのです。"
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tl",
        "verse": "チュンダよ、では、どのように、四種類のものとして、言葉による清廉が有るのですか。チュンダよ、ここに、一部の者は、（４）虚偽を説くことを捨棄して、虚偽を説くことから離間した者として〔世に〕有ります。あるいは、集会に赴き、あるいは、衆に赴き、あるいは、親族の中に赴き、あるいは、組合の中に赴き、あるいは、王宮の中に赴き、〔証人として〕連れ出され、『さて、人士たる者よ、さあ、〔おまえが〕それを知るなら、それを説け』と、証言を尋ねられたなら、彼は、あるいは、知っていないなら、『知らない』と言い、あるいは、知っているなら、『知る』と言い、あるいは、見ていないなら、『見ない』と言い、あるいは、見ているなら、『見る』と言います。かくのごとく、あるいは、自己を因として、あるいは、他者を因として、あるいは、何らかの或る財貨を因として、正知しつつ虚偽を語る者として〔世に〕有りません。\n（５）中傷の言葉を捨棄して、中傷の言葉から離間した者として〔世に〕有ります。こちらで聞いて〔そののち〕、こちらの者たちを分裂させるために、そちらで告知する者ではなく、あるいは、そちらで聞いて〔そののち〕、そちらの者たちを分裂させるために、こちらの者たちに告知する者ではなく、かくのごとく、あるいは、分裂した者たちを和解する者として、あるいは、融和している者たちに〔さらなる融和を〕付与する者として、和合を喜びとする者として、和合を喜ぶ者として、和合を愉悦とする者として、和合を作り為す言葉を語る者として、〔世に〕有ります。\n（６）粗暴な言葉を捨棄して、粗暴な言葉から離間した者として〔世に〕有ります。すなわち、その言葉が、無欠で、耳に楽しく、愛すべきで、心臓に至り、上品で、多くの人々にとって愛らしく、多くの人々の意に適うものであるなら、そのような形態の言葉を語る者として〔世に〕有ります。\n（７）雑駁な虚論を捨棄して、雑駁な虚論から離間した者として〔世に〕有ります。〔正しい〕時に説く者として、事実を説く者として、義（意味）を説く者として、法（教え）を説く者として、律を説く者として、安置する〔価値〕ある言葉を⸺〔正しい〕時に、理由を有し、結末がある、義（道理）を伴った〔言葉〕を⸺語る者として、〔世に〕有ります。チュンダよ、このように、まさに、四種類のものとして、言葉による清廉が有ります。",
        "verseLabel": "増支部10.176（チュンダの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第1039経対応）",
        "source": "https://suttacentral.net/an10.176/jpn/kansai",
        "index": 35,
        "sourceLabel": "増支部10.176（チュンダの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第1039経対応）",
        "quoteId": "four-speech-practices"
      },
      {
        "scene": 5,
        "subtitle": 6,
        "title": "正語｜恥じる心と正直さ",
        "timeApprox": "03:32–03:39",
        "lines": [
          "そこで心の中で、四つの約束をしました。不妄語――うそをついて人をだまさないこと。"
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tl",
        "verse": "チュンダよ、では、どのように、四種類のものとして、言葉による清廉が有るのですか。チュンダよ、ここに、一部の者は、（４）虚偽を説くことを捨棄して、虚偽を説くことから離間した者として〔世に〕有ります。あるいは、集会に赴き、あるいは、衆に赴き、あるいは、親族の中に赴き、あるいは、組合の中に赴き、あるいは、王宮の中に赴き、〔証人として〕連れ出され、『さて、人士たる者よ、さあ、〔おまえが〕それを知るなら、それを説け』と、証言を尋ねられたなら、彼は、あるいは、知っていないなら、『知らない』と言い、あるいは、知っているなら、『知る』と言い、あるいは、見ていないなら、『見ない』と言い、あるいは、見ているなら、『見る』と言います。かくのごとく、あるいは、自己を因として、あるいは、他者を因として、あるいは、何らかの或る財貨を因として、正知しつつ虚偽を語る者として〔世に〕有りません。\n（５）中傷の言葉を捨棄して、中傷の言葉から離間した者として〔世に〕有ります。こちらで聞いて〔そののち〕、こちらの者たちを分裂させるために、そちらで告知する者ではなく、あるいは、そちらで聞いて〔そののち〕、そちらの者たちを分裂させるために、こちらの者たちに告知する者ではなく、かくのごとく、あるいは、分裂した者たちを和解する者として、あるいは、融和している者たちに〔さらなる融和を〕付与する者として、和合を喜びとする者として、和合を喜ぶ者として、和合を愉悦とする者として、和合を作り為す言葉を語る者として、〔世に〕有ります。\n（６）粗暴な言葉を捨棄して、粗暴な言葉から離間した者として〔世に〕有ります。すなわち、その言葉が、無欠で、耳に楽しく、愛すべきで、心臓に至り、上品で、多くの人々にとって愛らしく、多くの人々の意に適うものであるなら、そのような形態の言葉を語る者として〔世に〕有ります。\n（７）雑駁な虚論を捨棄して、雑駁な虚論から離間した者として〔世に〕有ります。〔正しい〕時に説く者として、事実を説く者として、義（意味）を説く者として、法（教え）を説く者として、律を説く者として、安置する〔価値〕ある言葉を⸺〔正しい〕時に、理由を有し、結末がある、義（道理）を伴った〔言葉〕を⸺語る者として、〔世に〕有ります。チュンダよ、このように、まさに、四種類のものとして、言葉による清廉が有ります。",
        "verseLabel": "増支部10.176（チュンダの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第1039経対応）",
        "source": "https://suttacentral.net/an10.176/jpn/kansai",
        "index": 36,
        "sourceLabel": "増支部10.176（チュンダの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第1039経対応）",
        "quoteId": "four-speech-practices"
      },
      {
        "scene": 5,
        "subtitle": 7,
        "title": "正語｜恥じる心と正直さ",
        "timeApprox": "03:39–03:45",
        "lines": [
          "不両舌――仲を裂く言葉を伝えないこと。不悪口――乱暴な言葉で心を傷つけないこと。"
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tl",
        "verse": "チュンダよ、では、どのように、四種類のものとして、言葉による清廉が有るのですか。チュンダよ、ここに、一部の者は、（４）虚偽を説くことを捨棄して、虚偽を説くことから離間した者として〔世に〕有ります。あるいは、集会に赴き、あるいは、衆に赴き、あるいは、親族の中に赴き、あるいは、組合の中に赴き、あるいは、王宮の中に赴き、〔証人として〕連れ出され、『さて、人士たる者よ、さあ、〔おまえが〕それを知るなら、それを説け』と、証言を尋ねられたなら、彼は、あるいは、知っていないなら、『知らない』と言い、あるいは、知っているなら、『知る』と言い、あるいは、見ていないなら、『見ない』と言い、あるいは、見ているなら、『見る』と言います。かくのごとく、あるいは、自己を因として、あるいは、他者を因として、あるいは、何らかの或る財貨を因として、正知しつつ虚偽を語る者として〔世に〕有りません。\n（５）中傷の言葉を捨棄して、中傷の言葉から離間した者として〔世に〕有ります。こちらで聞いて〔そののち〕、こちらの者たちを分裂させるために、そちらで告知する者ではなく、あるいは、そちらで聞いて〔そののち〕、そちらの者たちを分裂させるために、こちらの者たちに告知する者ではなく、かくのごとく、あるいは、分裂した者たちを和解する者として、あるいは、融和している者たちに〔さらなる融和を〕付与する者として、和合を喜びとする者として、和合を喜ぶ者として、和合を愉悦とする者として、和合を作り為す言葉を語る者として、〔世に〕有ります。\n（６）粗暴な言葉を捨棄して、粗暴な言葉から離間した者として〔世に〕有ります。すなわち、その言葉が、無欠で、耳に楽しく、愛すべきで、心臓に至り、上品で、多くの人々にとって愛らしく、多くの人々の意に適うものであるなら、そのような形態の言葉を語る者として〔世に〕有ります。\n（７）雑駁な虚論を捨棄して、雑駁な虚論から離間した者として〔世に〕有ります。〔正しい〕時に説く者として、事実を説く者として、義（意味）を説く者として、法（教え）を説く者として、律を説く者として、安置する〔価値〕ある言葉を⸺〔正しい〕時に、理由を有し、結末がある、義（道理）を伴った〔言葉〕を⸺語る者として、〔世に〕有ります。チュンダよ、このように、まさに、四種類のものとして、言葉による清廉が有ります。",
        "verseLabel": "増支部10.176（チュンダの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第1039経対応）",
        "source": "https://suttacentral.net/an10.176/jpn/kansai",
        "index": 37,
        "sourceLabel": "増支部10.176（チュンダの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第1039経対応）",
        "quoteId": "four-speech-practices"
      },
      {
        "scene": 5,
        "subtitle": 8,
        "title": "正語｜恥じる心と正直さ",
        "timeApprox": "03:45–03:53",
        "lines": [
          "不綺語――意味のないおしゃべりで時を浪費しないこと。温かく、真実で、役に立つことを話すのです。"
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tl",
        "verse": "チュンダよ、では、どのように、四種類のものとして、言葉による清廉が有るのですか。チュンダよ、ここに、一部の者は、（４）虚偽を説くことを捨棄して、虚偽を説くことから離間した者として〔世に〕有ります。あるいは、集会に赴き、あるいは、衆に赴き、あるいは、親族の中に赴き、あるいは、組合の中に赴き、あるいは、王宮の中に赴き、〔証人として〕連れ出され、『さて、人士たる者よ、さあ、〔おまえが〕それを知るなら、それを説け』と、証言を尋ねられたなら、彼は、あるいは、知っていないなら、『知らない』と言い、あるいは、知っているなら、『知る』と言い、あるいは、見ていないなら、『見ない』と言い、あるいは、見ているなら、『見る』と言います。かくのごとく、あるいは、自己を因として、あるいは、他者を因として、あるいは、何らかの或る財貨を因として、正知しつつ虚偽を語る者として〔世に〕有りません。\n（５）中傷の言葉を捨棄して、中傷の言葉から離間した者として〔世に〕有ります。こちらで聞いて〔そののち〕、こちらの者たちを分裂させるために、そちらで告知する者ではなく、あるいは、そちらで聞いて〔そののち〕、そちらの者たちを分裂させるために、こちらの者たちに告知する者ではなく、かくのごとく、あるいは、分裂した者たちを和解する者として、あるいは、融和している者たちに〔さらなる融和を〕付与する者として、和合を喜びとする者として、和合を喜ぶ者として、和合を愉悦とする者として、和合を作り為す言葉を語る者として、〔世に〕有ります。\n（６）粗暴な言葉を捨棄して、粗暴な言葉から離間した者として〔世に〕有ります。すなわち、その言葉が、無欠で、耳に楽しく、愛すべきで、心臓に至り、上品で、多くの人々にとって愛らしく、多くの人々の意に適うものであるなら、そのような形態の言葉を語る者として〔世に〕有ります。\n（７）雑駁な虚論を捨棄して、雑駁な虚論から離間した者として〔世に〕有ります。〔正しい〕時に説く者として、事実を説く者として、義（意味）を説く者として、法（教え）を説く者として、律を説く者として、安置する〔価値〕ある言葉を⸺〔正しい〕時に、理由を有し、結末がある、義（道理）を伴った〔言葉〕を⸺語る者として、〔世に〕有ります。チュンダよ、このように、まさに、四種類のものとして、言葉による清廉が有ります。",
        "verseLabel": "増支部10.176（チュンダの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第1039経対応）",
        "source": "https://suttacentral.net/an10.176/jpn/kansai",
        "index": 38,
        "sourceLabel": "増支部10.176（チュンダの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第1039経対応）",
        "quoteId": "four-speech-practices"
      },
      {
        "scene": 6,
        "subtitle": 1,
        "title": "正業｜盗まず、殺さず、後悔なく",
        "timeApprox": "03:53–04:00",
        "lines": [
          "それから川辺へ戻りました。今度は木を切りません。地面にある、持ち帰ってよい流木だけを拾い、"
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tr",
        "verse": "チュンダよ、では、どのように、三種類のものとして、身体による清廉が有るのですか。チュンダよ、ここに、一部の者は、（１）命あるものを殺すことを捨棄して、命あるものを殺すことから離間した者として〔世に〕有ります。棒を置いた者として、刃を置いた者として、恥を知る者として、憐憫〔の思い〕を起こした者として、一切の命ある生類たちに利益と慈しみ〔の思い〕ある者として、〔世に〕住みます。\n（２）与えられていないものを取ることを捨棄して、与えられていないものを取ることから離間した者として〔世に〕有ります。すなわち、それが、他者のものであり、あるいは、村に置かれ、あるいは、林に置かれた、他者の富や資益物であるなら、〔まさに〕その、〔誰にも〕与えられていない、〔取ると〕盗みと見なされるものを取る者として〔世に〕有りません。",
        "verseLabel": "増支部10.176（チュンダの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第1039経対応）",
        "source": "https://suttacentral.net/an10.176/jpn/kansai",
        "index": 39,
        "sourceLabel": "増支部10.176（チュンダの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第1039経対応）",
        "quoteId": "life-and-property"
      },
      {
        "scene": 6,
        "subtitle": 2,
        "title": "正業｜盗まず、殺さず、後悔なく",
        "timeApprox": "04:00–04:06",
        "lines": [
          "森からの恵みを大切にします。これは正業の中の「盗まないこと」です。"
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "tr",
        "verse": "チュンダよ、では、どのように、三種類のものとして、身体による清廉が有るのですか。チュンダよ、ここに、一部の者は、（１）命あるものを殺すことを捨棄して、命あるものを殺すことから離間した者として〔世に〕有ります。棒を置いた者として、刃を置いた者として、恥を知る者として、憐憫〔の思い〕を起こした者として、一切の命ある生類たちに利益と慈しみ〔の思い〕ある者として、〔世に〕住みます。\n（２）与えられていないものを取ることを捨棄して、与えられていないものを取ることから離間した者として〔世に〕有ります。すなわち、それが、他者のものであり、あるいは、村に置かれ、あるいは、林に置かれた、他者の富や資益物であるなら、〔まさに〕その、〔誰にも〕与えられていない、〔取ると〕盗みと見なされるものを取る者として〔世に〕有りません。",
        "verseLabel": "増支部10.176（チュンダの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第1039経対応）",
        "source": "https://suttacentral.net/an10.176/jpn/kansai",
        "index": 40,
        "sourceLabel": "増支部10.176（チュンダの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第1039経対応）",
        "quoteId": "life-and-property"
      },
      {
        "scene": 6,
        "subtitle": 3,
        "title": "正業｜盗まず、殺さず、後悔なく",
        "timeApprox": "04:06–04:13",
        "lines": [
          "木に小さな虫がいるのを見つけると、そっと安全な草むらへ移しました。"
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "bl",
        "verse": "チュンダよ、では、どのように、三種類のものとして、身体による清廉が有るのですか。チュンダよ、ここに、一部の者は、（１）命あるものを殺すことを捨棄して、命あるものを殺すことから離間した者として〔世に〕有ります。棒を置いた者として、刃を置いた者として、恥を知る者として、憐憫〔の思い〕を起こした者として、一切の命ある生類たちに利益と慈しみ〔の思い〕ある者として、〔世に〕住みます。\n（２）与えられていないものを取ることを捨棄して、与えられていないものを取ることから離間した者として〔世に〕有ります。すなわち、それが、他者のものであり、あるいは、村に置かれ、あるいは、林に置かれた、他者の富や資益物であるなら、〔まさに〕その、〔誰にも〕与えられていない、〔取ると〕盗みと見なされるものを取る者として〔世に〕有りません。",
        "verseLabel": "増支部10.176（チュンダの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第1039経対応）",
        "source": "https://suttacentral.net/an10.176/jpn/kansai",
        "index": 41,
        "sourceLabel": "増支部10.176（チュンダの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第1039経対応）",
        "quoteId": "life-and-property"
      },
      {
        "scene": 6,
        "subtitle": 4,
        "title": "正業｜盗まず、殺さず、後悔なく",
        "timeApprox": "04:13–04:18",
        "lines": [
          "これは正業の中の「生きものを殺さないこと」。命を大切にする優しさです。"
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "bl",
        "verse": "チュンダよ、では、どのように、三種類のものとして、身体による清廉が有るのですか。チュンダよ、ここに、一部の者は、（１）命あるものを殺すことを捨棄して、命あるものを殺すことから離間した者として〔世に〕有ります。棒を置いた者として、刃を置いた者として、恥を知る者として、憐憫〔の思い〕を起こした者として、一切の命ある生類たちに利益と慈しみ〔の思い〕ある者として、〔世に〕住みます。\n（２）与えられていないものを取ることを捨棄して、与えられていないものを取ることから離間した者として〔世に〕有ります。すなわち、それが、他者のものであり、あるいは、村に置かれ、あるいは、林に置かれた、他者の富や資益物であるなら、〔まさに〕その、〔誰にも〕与えられていない、〔取ると〕盗みと見なされるものを取る者として〔世に〕有りません。",
        "verseLabel": "増支部10.176（チュンダの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第1039経対応）",
        "source": "https://suttacentral.net/an10.176/jpn/kansai",
        "index": 42,
        "sourceLabel": "増支部10.176（チュンダの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第1039経対応）",
        "quoteId": "life-and-property"
      },
      {
        "scene": 6,
        "subtitle": 5,
        "title": "正業｜盗まず、殺さず、後悔なく",
        "timeApprox": "04:18–04:25",
        "lines": [
          "その晩、子猫は直したいかだの上で、ぐっすり眠りました。悪い夢も見ませんでした。"
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "br",
        "verse": "尊き方よ、諸々の善なる戒は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、諸々の善なる戒は、後悔なくあることを義（目的）とし、後悔なくあることを福利とします」と。\n（３）「尊き方よ、また、後悔なくあることは、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、後悔なくあることは、歓喜を義（目的）とし、歓喜を福利とします」と。\n（４）「尊き方よ、また、歓喜は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、歓喜は、喜悦を義（目的）とし、喜悦を福利とします」と。\n（５）「尊き方よ、また、喜悦は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、喜悦は、静息を義（目的）とし、静息を福利とします」と。\n（６）「尊き方よ、また、静息は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、静息は、安楽を義（目的）とし、安楽を福利とします」と。\n（７）「尊き方よ、また、安楽は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、安楽は、禅定を義（目的）とし、禅定を福利とします」と。\n（８）「尊き方よ、また、禅定は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、禅定は、事実のとおりの知見を義（目的）とし、事実のとおりの知見を福利とします」と。",
        "verseLabel": "増支部11.1（「何を義として」の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第42経対応）",
        "source": "https://suttacentral.net/an11.1/jpn/kansai",
        "index": 43,
        "sourceLabel": "増支部11.1（「何を義として」の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第42経対応）",
        "quoteId": "virtue-to-immersion"
      },
      {
        "scene": 6,
        "subtitle": 6,
        "title": "正業｜盗まず、殺さず、後悔なく",
        "timeApprox": "04:25–04:29",
        "lines": [
          "ブッダはカーラーマの人々に、大切なことを伝えました。善い行いは、神に気に入られるためではなく、"
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "br",
        "verse": "カーラーマ〔族〕の者たちよ、それで、まさに、その聖なる弟子は、このように、怨念〔の思い〕なき心の者となり、憎悪していない心の者となり、このように、汚染なき心の者となり、このように、清浄なる心の者となります。彼には、まさしく、所見の法（現世）において、四つの安堵が到達するところと成ります。",
        "verseLabel": "増支部3.65（ケーサムッタの者たちの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第16経対応）",
        "source": "https://suttacentral.net/an3.65/jpn/kansai",
        "index": 44,
        "sourceLabel": "増支部3.65（ケーサムッタの者たちの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第16経対応）",
        "quoteId": "four-assurances"
      },
      {
        "scene": 6,
        "subtitle": 7,
        "title": "正業｜盗まず、殺さず、後悔なく",
        "timeApprox": "04:29–04:35",
        "lines": [
          "今ここで、安心して暮らすためのものです。行いが清らかであれば、心に後悔が残りません。"
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "br",
        "verse": "カーラーマ〔族〕の者たちよ、それで、まさに、その聖なる弟子は、このように、怨念〔の思い〕なき心の者となり、憎悪していない心の者となり、このように、汚染なき心の者となり、このように、清浄なる心の者となります。彼には、まさしく、所見の法（現世）において、四つの安堵が到達するところと成ります。",
        "verseLabel": "増支部3.65（ケーサムッタの者たちの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第16経対応）",
        "source": "https://suttacentral.net/an3.65/jpn/kansai",
        "index": 45,
        "sourceLabel": "増支部3.65（ケーサムッタの者たちの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第16経対応）",
        "quoteId": "four-assurances"
      },
      {
        "scene": 6,
        "subtitle": 8,
        "title": "正業｜盗まず、殺さず、後悔なく",
        "timeApprox": "04:35–04:42",
        "lines": [
          "「後悔のない心」といういかだこそが、私たちを穏やかな水域へ、安定して運んでくれます。"
        ],
        "image": "../../docs/eightfold-path/assets/05-wholesome-actions.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": "br",
        "verse": "尊き方よ、諸々の善なる戒は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、諸々の善なる戒は、後悔なくあることを義（目的）とし、後悔なくあることを福利とします」と。\n（３）「尊き方よ、また、後悔なくあることは、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、後悔なくあることは、歓喜を義（目的）とし、歓喜を福利とします」と。\n（４）「尊き方よ、また、歓喜は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、歓喜は、喜悦を義（目的）とし、喜悦を福利とします」と。\n（５）「尊き方よ、また、喜悦は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、喜悦は、静息を義（目的）とし、静息を福利とします」と。\n（６）「尊き方よ、また、静息は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、静息は、安楽を義（目的）とし、安楽を福利とします」と。\n（７）「尊き方よ、また、安楽は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、安楽は、禅定を義（目的）とし、禅定を福利とします」と。\n（８）「尊き方よ、また、禅定は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、禅定は、事実のとおりの知見を義（目的）とし、事実のとおりの知見を福利とします」と。",
        "verseLabel": "増支部11.1（「何を義として」の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第42経対応）",
        "source": "https://suttacentral.net/an11.1/jpn/kansai",
        "index": 46,
        "sourceLabel": "増支部11.1（「何を義として」の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第42経対応）",
        "quoteId": "virtue-to-immersion"
      },
      {
        "scene": 7,
        "subtitle": 1,
        "title": "正業｜不邪淫",
        "timeApprox": "04:42–04:49",
        "lines": [
          "子猫は、相手との境界を尊重することも学びました。森の仲間の伴侶や家族を見かけても、"
        ],
        "image": "../../docs/eightfold-path/assets/07-right-action-swans.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、煩悩を有し、功徳を分有し、〔生存の〕依り所あるものを報いとする、正しい行業なのですか。命あるものを殺すことから離れている〔生き方〕であり、与えられていないものを取ることから離れている〔生き方〕であり、諸々の欲望〔の対象〕にたいする誤った行ないから離れている〔生き方〕です。比丘たちよ、これは、煩悩を有し、功徳を分有し、〔生存の〕依り所あるものを報いとする、正しい行業です。",
        "verseLabel": "中部117（大いなる四十なるものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正業と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/mn117/jpn/kansai",
        "index": 47,
        "sourceLabel": "中部117（大いなる四十なるものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正業と対照（関連教説・漢訳と異なる））",
        "quoteId": "right-action"
      },
      {
        "scene": 7,
        "subtitle": 2,
        "title": "正業｜不邪淫",
        "timeApprox": "04:49–04:55",
        "lines": [
          "静かに通り過ぎ、むやみに立ち入りません。これは正業の中の「不邪淫」です。"
        ],
        "image": "../../docs/eightfold-path/assets/07-right-action-swans.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、煩悩を有し、功徳を分有し、〔生存の〕依り所あるものを報いとする、正しい行業なのですか。命あるものを殺すことから離れている〔生き方〕であり、与えられていないものを取ることから離れている〔生き方〕であり、諸々の欲望〔の対象〕にたいする誤った行ないから離れている〔生き方〕です。比丘たちよ、これは、煩悩を有し、功徳を分有し、〔生存の〕依り所あるものを報いとする、正しい行業です。",
        "verseLabel": "中部117（大いなる四十なるものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正業と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/mn117/jpn/kansai",
        "index": 48,
        "sourceLabel": "中部117（大いなる四十なるものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正業と対照（関連教説・漢訳と異なる））",
        "quoteId": "right-action"
      },
      {
        "scene": 7,
        "subtitle": 3,
        "title": "正業｜不邪淫",
        "timeApprox": "04:55–05:00",
        "lines": [
          "相手の約束や親密な関係を守ることは、自分の心の清らかさを守ることでもあります。"
        ],
        "image": "../../docs/eightfold-path/assets/07-right-action-swans.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、煩悩を有し、功徳を分有し、〔生存の〕依り所あるものを報いとする、正しい行業なのですか。命あるものを殺すことから離れている〔生き方〕であり、与えられていないものを取ることから離れている〔生き方〕であり、諸々の欲望〔の対象〕にたいする誤った行ないから離れている〔生き方〕です。比丘たちよ、これは、煩悩を有し、功徳を分有し、〔生存の〕依り所あるものを報いとする、正しい行業です。",
        "verseLabel": "中部117（大いなる四十なるものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正業と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/mn117/jpn/kansai",
        "index": 49,
        "sourceLabel": "中部117（大いなる四十なるものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正業と対照（関連教説・漢訳と異なる））",
        "quoteId": "right-action"
      },
      {
        "scene": 8,
        "subtitle": 1,
        "title": "正命｜清らかな暮らしの糧",
        "timeApprox": "05:00–05:07",
        "lines": [
          "いかだはできましたが、川を渡る旅はまだ長く続きます。子猫は体力を保たなければなりません。"
        ],
        "image": "../../docs/eightfold-path/assets/08-right-livelihood.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、正しい生き方なのですか。比丘たちよ、ここに、聖なる弟子が、誤った生き方を捨棄して、正しい生き方によって、生計を営みます。比丘たちよ、これは、正しい生き方と説かれます。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正命（衣食等の列挙は漢訳）と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 50,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正命（衣食等の列挙は漢訳）と対照（関連教説・漢訳と異なる））",
        "quoteId": "right-livelihood"
      },
      {
        "scene": 8,
        "subtitle": 2,
        "title": "正命｜清らかな暮らしの糧",
        "timeApprox": "05:07–05:12",
        "lines": [
          "ここで大切なのが「正命」。清らかな方法で暮らしを支えることです。"
        ],
        "image": "../../docs/eightfold-path/assets/08-right-livelihood.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、正しい生き方なのですか。比丘たちよ、ここに、聖なる弟子が、誤った生き方を捨棄して、正しい生き方によって、生計を営みます。比丘たちよ、これは、正しい生き方と説かれます。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正命（衣食等の列挙は漢訳）と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 51,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正命（衣食等の列挙は漢訳）と対照（関連教説・漢訳と異なる））",
        "quoteId": "right-livelihood"
      },
      {
        "scene": 8,
        "subtitle": 3,
        "title": "正命｜清らかな暮らしの糧",
        "timeApprox": "05:12–05:18",
        "lines": [
          "この森には、食べもののために、わなを仕掛けたり、奪ったりする動物もいます。"
        ],
        "image": "../../docs/eightfold-path/assets/08-right-livelihood.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、正しい生き方なのですか。比丘たちよ、ここに、聖なる弟子が、誤った生き方を捨棄して、正しい生き方によって、生計を営みます。比丘たちよ、これは、正しい生き方と説かれます。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正命（衣食等の列挙は漢訳）と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 52,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正命（衣食等の列挙は漢訳）と対照（関連教説・漢訳と異なる））",
        "quoteId": "right-livelihood"
      },
      {
        "scene": 8,
        "subtitle": 4,
        "title": "正命｜清らかな暮らしの糧",
        "timeApprox": "05:18–05:24",
        "lines": [
          "けれども子猫は、地図の教えを覚えていました。「汚れた食べものを食べれば、身体が病む。"
        ],
        "image": "../../docs/eightfold-path/assets/08-right-livelihood.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、正しい生き方なのですか。比丘たちよ、ここに、聖なる弟子が、誤った生き方を捨棄して、正しい生き方によって、生計を営みます。比丘たちよ、これは、正しい生き方と説かれます。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正命（衣食等の列挙は漢訳）と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 53,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正命（衣食等の列挙は漢訳）と対照（関連教説・漢訳と異なる））",
        "quoteId": "right-livelihood"
      },
      {
        "scene": 8,
        "subtitle": 5,
        "title": "正命｜清らかな暮らしの糧",
        "timeApprox": "05:24–05:28",
        "lines": [
          "傷つけて手に入れた食べものは、心を重くする。」"
        ],
        "image": "../../docs/eightfold-path/assets/08-right-livelihood.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、正しい生き方なのですか。比丘たちよ、ここに、聖なる弟子が、誤った生き方を捨棄して、正しい生き方によって、生計を営みます。比丘たちよ、これは、正しい生き方と説かれます。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正命（衣食等の列挙は漢訳）と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 54,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正命（衣食等の列挙は漢訳）と対照（関連教説・漢訳と異なる））",
        "quoteId": "right-livelihood"
      },
      {
        "scene": 8,
        "subtitle": 6,
        "title": "正命｜清らかな暮らしの糧",
        "timeApprox": "05:28–05:34",
        "lines": [
          "そこで、正直に働いて、ちょうど足りるだけの果実と薬草を手に入れました。"
        ],
        "image": "../../docs/eightfold-path/assets/08-right-livelihood.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、正しい生き方なのですか。比丘たちよ、ここに、聖なる弟子が、誤った生き方を捨棄して、正しい生き方によって、生計を営みます。比丘たちよ、これは、正しい生き方と説かれます。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正命（衣食等の列挙は漢訳）と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 55,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正命（衣食等の列挙は漢訳）と対照（関連教説・漢訳と異なる））",
        "quoteId": "right-livelihood"
      },
      {
        "scene": 8,
        "subtitle": 7,
        "title": "正命｜清らかな暮らしの糧",
        "timeApprox": "05:34–05:38",
        "lines": [
          "欲張らず、余分な宝をためこむこともしません。"
        ],
        "image": "../../docs/eightfold-path/assets/08-right-livelihood.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、正しい生き方なのですか。比丘たちよ、ここに、聖なる弟子が、誤った生き方を捨棄して、正しい生き方によって、生計を営みます。比丘たちよ、これは、正しい生き方と説かれます。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正命（衣食等の列挙は漢訳）と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 56,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正命（衣食等の列挙は漢訳）と対照（関連教説・漢訳と異なる））",
        "quoteId": "right-livelihood"
      },
      {
        "scene": 8,
        "subtitle": 8,
        "title": "正命｜清らかな暮らしの糧",
        "timeApprox": "05:38–05:42",
        "lines": [
          "ブッダの教えにならい、道理にかなう方法で必要なものを得て、欲望の限度を守ります。"
        ],
        "image": "../../docs/eightfold-path/assets/08-right-livelihood.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、正しい生き方なのですか。比丘たちよ、ここに、聖なる弟子が、誤った生き方を捨棄して、正しい生き方によって、生計を営みます。比丘たちよ、これは、正しい生き方と説かれます。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正命（衣食等の列挙は漢訳）と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 57,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正命（衣食等の列挙は漢訳）と対照（関連教説・漢訳と異なる））",
        "quoteId": "right-livelihood"
      },
      {
        "scene": 8,
        "subtitle": 9,
        "title": "正命｜清らかな暮らしの糧",
        "timeApprox": "05:42–05:49",
        "lines": [
          "荷物が軽く、清らかであってこそ、向こう岸へ向かう風や波の中でも、沈まずに釣り合いを保てます。"
        ],
        "image": "../../docs/eightfold-path/assets/08-right-livelihood.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、正しい生き方なのですか。比丘たちよ、ここに、聖なる弟子が、誤った生き方を捨棄して、正しい生き方によって、生計を営みます。比丘たちよ、これは、正しい生き方と説かれます。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正命（衣食等の列挙は漢訳）と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 58,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正命（衣食等の列挙は漢訳）と対照（関連教説・漢訳と異なる））",
        "quoteId": "right-livelihood"
      },
      {
        "scene": 9,
        "subtitle": 1,
        "title": "正方便・正精進｜流れに逆らって漕ぐ",
        "timeApprox": "05:49–05:55",
        "lines": [
          "いかだがついに水に浮かびました。けれども流れは、子猫が思っていたよりずっと速いのでした。"
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、正しい努力なのですか。比丘たちよ、ここに、比丘が、諸々の〔いまだ〕生起していない悪しき善ならざる法（性質）の生起なきために、欲〔の思い〕（意欲）を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した悪しき善ならざる法（性質）の捨棄のために、欲〔の思い〕を生じさせ……略……。諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ……略……。諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。比丘たちよ、これは、正しい努力と説かれます。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正方便（下記は四正勤）と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 59,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正方便（下記は四正勤）と対照（関連教説・漢訳と異なる））",
        "quoteId": "right-effort-definition"
      },
      {
        "scene": 9,
        "subtitle": 2,
        "title": "正方便・正精進｜流れに逆らって漕ぐ",
        "timeApprox": "05:55–06:01",
        "lines": [
          "「輪廻」というこの大きな川は、いつも私たちを下流へ押し戻そうとします。"
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、正しい努力なのですか。比丘たちよ、ここに、比丘が、諸々の〔いまだ〕生起していない悪しき善ならざる法（性質）の生起なきために、欲〔の思い〕（意欲）を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した悪しき善ならざる法（性質）の捨棄のために、欲〔の思い〕を生じさせ……略……。諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ……略……。諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。比丘たちよ、これは、正しい努力と説かれます。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正方便（下記は四正勤）と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 60,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正方便（下記は四正勤）と対照（関連教説・漢訳と異なる））",
        "quoteId": "right-effort-definition"
      },
      {
        "scene": 9,
        "subtitle": 3,
        "title": "正方便・正精進｜流れに逆らって漕ぐ",
        "timeApprox": "06:01–06:05",
        "lines": [
          "貪りと暗闇に満ちた、もとの場所へと。"
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、正しい努力なのですか。比丘たちよ、ここに、比丘が、諸々の〔いまだ〕生起していない悪しき善ならざる法（性質）の生起なきために、欲〔の思い〕（意欲）を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した悪しき善ならざる法（性質）の捨棄のために、欲〔の思い〕を生じさせ……略……。諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ……略……。諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。比丘たちよ、これは、正しい努力と説かれます。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正方便（下記は四正勤）と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 61,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正方便（下記は四正勤）と対照（関連教説・漢訳と異なる））",
        "quoteId": "right-effort-definition"
      },
      {
        "scene": 9,
        "subtitle": 4,
        "title": "正方便・正精進｜流れに逆らって漕ぐ",
        "timeApprox": "06:05–06:10",
        "lines": [
          "ここで必要なのが「正方便」、つまり正しい努力です。"
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、正しい努力なのですか。比丘たちよ、ここに、比丘が、諸々の〔いまだ〕生起していない悪しき善ならざる法（性質）の生起なきために、欲〔の思い〕（意欲）を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した悪しき善ならざる法（性質）の捨棄のために、欲〔の思い〕を生じさせ……略……。諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ……略……。諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。比丘たちよ、これは、正しい努力と説かれます。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正方便（下記は四正勤）と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 62,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正方便（下記は四正勤）と対照（関連教説・漢訳と異なる））",
        "quoteId": "right-effort-definition"
      },
      {
        "scene": 9,
        "subtitle": 5,
        "title": "正方便・正精進｜流れに逆らって漕ぐ",
        "timeApprox": "06:10–06:15",
        "lines": [
          "これまでも私たちは、楽しみを追い、苦しみから逃れようと、懸命に努力していました。"
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等為正方便世、俗，有漏、有取，轉向善趣？謂欲、精進、方便超出、堅固建立，堪能造作精進、心法攝受、常、不休息，是名正方便世、俗，有漏、有取，轉向善趣。何等為正方便是聖、出世間，無漏、不取，盡苦，轉向苦邊？謂聖弟子苦苦思惟，集、滅、道道思惟，無漏憶念相應心法，欲、精進、方便、勤踊，超出、建立堅固、堪能造作精進，心法攝受、常、不休息，是名正方便是聖、出世間，無漏、不取，正盡苦，轉向苦邊。",
        "verseLabel": "『雑阿含経』第785経（漢文原典・大正蔵 T02n0099_p0203c16–25／東京大学SAT・CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "index": 63,
        "sourceLabel": "『雑阿含経』第785経（漢文原典・大正蔵 T02n0099_p0203c16–25／東京大学SAT・CBETA本文照合）",
        "quoteId": "two-kinds-of-effort"
      },
      {
        "scene": 9,
        "subtitle": 6,
        "title": "正方便・正精進｜流れに逆らって漕ぐ",
        "timeApprox": "06:15–06:20",
        "lines": [
          "けれども、かえって疲れるばかり。これは、煩悩を伴う、世俗の努力です。"
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等為正方便世、俗，有漏、有取，轉向善趣？謂欲、精進、方便超出、堅固建立，堪能造作精進、心法攝受、常、不休息，是名正方便世、俗，有漏、有取，轉向善趣。何等為正方便是聖、出世間，無漏、不取，盡苦，轉向苦邊？謂聖弟子苦苦思惟，集、滅、道道思惟，無漏憶念相應心法，欲、精進、方便、勤踊，超出、建立堅固、堪能造作精進，心法攝受、常、不休息，是名正方便是聖、出世間，無漏、不取，正盡苦，轉向苦邊。",
        "verseLabel": "『雑阿含経』第785経（漢文原典・大正蔵 T02n0099_p0203c16–25／東京大学SAT・CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "index": 64,
        "sourceLabel": "『雑阿含経』第785経（漢文原典・大正蔵 T02n0099_p0203c16–25／東京大学SAT・CBETA本文照合）",
        "quoteId": "two-kinds-of-effort"
      },
      {
        "scene": 9,
        "subtitle": 7,
        "title": "正方便・正精進｜流れに逆らって漕ぐ",
        "timeApprox": "06:20–06:28",
        "lines": [
          "今、子猫の努力には、新しい目標があります。「流れに逆らって進むこと」。これは、世間を超える、煩悩を離れた努力です。"
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等為正方便世、俗，有漏、有取，轉向善趣？謂欲、精進、方便超出、堅固建立，堪能造作精進、心法攝受、常、不休息，是名正方便世、俗，有漏、有取，轉向善趣。何等為正方便是聖、出世間，無漏、不取，盡苦，轉向苦邊？謂聖弟子苦苦思惟，集、滅、道道思惟，無漏憶念相應心法，欲、精進、方便、勤踊，超出、建立堅固、堪能造作精進，心法攝受、常、不休息，是名正方便是聖、出世間，無漏、不取，正盡苦，轉向苦邊。",
        "verseLabel": "『雑阿含経』第785経（漢文原典・大正蔵 T02n0099_p0203c16–25／東京大学SAT・CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "index": 65,
        "sourceLabel": "『雑阿含経』第785経（漢文原典・大正蔵 T02n0099_p0203c16–25／東京大学SAT・CBETA本文照合）",
        "quoteId": "two-kinds-of-effort"
      },
      {
        "scene": 9,
        "subtitle": 8,
        "title": "正方便・正精進｜流れに逆らって漕ぐ",
        "timeApprox": "06:28–06:34",
        "lines": [
          "そのためには、絶え間ない力が必要です。悪い思いという流木が近づいたら、力をこめて押しのけ、"
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、正しい努力なのですか。比丘たちよ、ここに、比丘が、諸々の〔いまだ〕生起していない悪しき善ならざる法（性質）の生起なきために、欲〔の思い〕（意欲）を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した悪しき善ならざる法（性質）の捨棄のために、欲〔の思い〕を生じさせ……略……。諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ……略……。諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。比丘たちよ、これは、正しい努力と説かれます。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第777経（漢訳は正思惟、下記は四正勤）と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 66,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第777経（漢訳は正思惟、下記は四正勤）と対照（関連教説・漢訳と異なる））",
        "quoteId": "careful-attention"
      },
      {
        "scene": 9,
        "subtitle": 9,
        "title": "正方便・正精進｜流れに逆らって漕ぐ",
        "timeApprox": "06:34–06:38",
        "lines": [
          "善い思いという清らかな水路が見えたら、懸命にそちらへ漕いでゆきます。"
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、正しい努力なのですか。比丘たちよ、ここに、比丘が、諸々の〔いまだ〕生起していない悪しき善ならざる法（性質）の生起なきために、欲〔の思い〕（意欲）を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した悪しき善ならざる法（性質）の捨棄のために、欲〔の思い〕を生じさせ……略……。諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ……略……。諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。比丘たちよ、これは、正しい努力と説かれます。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第777経（漢訳は正思惟、下記は四正勤）と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 67,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第777経（漢訳は正思惟、下記は四正勤）と対照（関連教説・漢訳と異なる））",
        "quoteId": "careful-attention"
      },
      {
        "scene": 9,
        "subtitle": 10,
        "title": "正方便・正精進｜流れに逆らって漕ぐ",
        "timeApprox": "06:38–06:45",
        "lines": [
          "これは力任せではなく、「心を流れに任せない」という粘り強さです。教えにならい、休まず続けます。"
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、正しい努力なのですか。比丘たちよ、ここに、比丘が、諸々の〔いまだ〕生起していない悪しき善ならざる法（性質）の生起なきために、欲〔の思い〕（意欲）を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した悪しき善ならざる法（性質）の捨棄のために、欲〔の思い〕を生じさせ……略……。諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ……略……。諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。比丘たちよ、これは、正しい努力と説かれます。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第777経（漢訳は正思惟、下記は四正勤）と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 68,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第777経（漢訳は正思惟、下記は四正勤）と対照（関連教説・漢訳と異なる））",
        "quoteId": "careful-attention"
      },
      {
        "scene": 9,
        "subtitle": 11,
        "title": "正方便・正精進｜流れに逆らって漕ぐ",
        "timeApprox": "06:45–06:50",
        "lines": [
          "生と死の急流では、手を止めると、たちまち後ろへ流されてしまうからです。"
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、正しい努力なのですか。比丘たちよ、ここに、比丘が、諸々の〔いまだ〕生起していない悪しき善ならざる法（性質）の生起なきために、欲〔の思い〕（意欲）を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した悪しき善ならざる法（性質）の捨棄のために、欲〔の思い〕を生じさせ……略……。諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ……略……。諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。比丘たちよ、これは、正しい努力と説かれます。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第777経（漢訳は正思惟、下記は四正勤）と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 69,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第777経（漢訳は正思惟、下記は四正勤）と対照（関連教説・漢訳と異なる））",
        "quoteId": "careful-attention"
      },
      {
        "scene": 9,
        "subtitle": 12,
        "title": "正方便・正精進｜流れに逆らって漕ぐ",
        "timeApprox": "06:50–06:55",
        "lines": [
          "櫂をしっかり握り、漕ぎ続けること。その引き返さない勇気が、"
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、正しい努力なのですか。比丘たちよ、ここに、比丘が、諸々の〔いまだ〕生起していない悪しき善ならざる法（性質）の生起なきために、欲〔の思い〕（意欲）を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した悪しき善ならざる法（性質）の捨棄のために、欲〔の思い〕を生じさせ……略……。諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ……略……。諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。比丘たちよ、これは、正しい努力と説かれます。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第777経（漢訳は正思惟、下記は四正勤）と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 70,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第777経（漢訳は正思惟、下記は四正勤）と対照（関連教説・漢訳と異なる））",
        "quoteId": "careful-attention"
      },
      {
        "scene": 9,
        "subtitle": 13,
        "title": "正方便・正精進｜流れに逆らって漕ぐ",
        "timeApprox": "06:55–06:59",
        "lines": [
          "いつか私たちを風や波の向こうへ、向こう岸まで運んでくれます。"
        ],
        "image": "../../docs/eightfold-path/assets/09-right-effort.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、正しい努力なのですか。比丘たちよ、ここに、比丘が、諸々の〔いまだ〕生起していない悪しき善ならざる法（性質）の生起なきために、欲〔の思い〕（意欲）を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した悪しき善ならざる法（性質）の捨棄のために、欲〔の思い〕を生じさせ……略……。諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ……略……。諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。比丘たちよ、これは、正しい努力と説かれます。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第777経（漢訳は正思惟、下記は四正勤）と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 71,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第777経（漢訳は正思惟、下記は四正勤）と対照（関連教説・漢訳と異なる））",
        "quoteId": "careful-attention"
      },
      {
        "scene": 10,
        "subtitle": 1,
        "title": "正念｜行く先を忘れず、波を見る",
        "timeApprox": "06:59–07:05",
        "lines": [
          "舟が流れに逆らって進むとき、私たちには、よく目を覚ました門番が必要です。その名は「正念」です。"
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、正しい気づきなのですか。比丘たちよ、ここに、比丘が、身体（身）における身体の随観ある者として〔世に〕住みます⸺熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。諸々の感受（受）における感受の随観ある者として〔世に〕住みます⸺熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。心における心の随観ある者として〔世に〕住みます⸺熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。諸々の法（性質）における法（性質）の随観ある者として〔世に〕住みます⸺熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。比丘たちよ、これは、正しい気づきと説かれます。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正念（下記は四念処）と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 72,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正念（下記は四念処）と対照（関連教説・漢訳と異なる））",
        "quoteId": "mindfulness-definition"
      },
      {
        "scene": 10,
        "subtitle": 2,
        "title": "正念｜行く先を忘れず、波を見る",
        "timeApprox": "07:05–07:10",
        "lines": [
          "子猫は舟の先に立ち、目を大きく開いて、二つの大切な役目を果たします。"
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、正しい気づきなのですか。比丘たちよ、ここに、比丘が、身体（身）における身体の随観ある者として〔世に〕住みます⸺熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。諸々の感受（受）における感受の随観ある者として〔世に〕住みます⸺熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。心における心の随観ある者として〔世に〕住みます⸺熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。諸々の法（性質）における法（性質）の随観ある者として〔世に〕住みます⸺熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。比丘たちよ、これは、正しい気づきと説かれます。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正念（下記は四念処）と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 73,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正念（下記は四念処）と対照（関連教説・漢訳と異なる））",
        "quoteId": "mindfulness-definition"
      },
      {
        "scene": 10,
        "subtitle": 3,
        "title": "正念｜行く先を忘れず、波を見る",
        "timeApprox": "07:10–07:18",
        "lines": [
          "一つ目は「覚えていること」（世俗の正念）。手にした地図を覚え、どこへ向かうのかを忘れないこと。"
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等為正念世、俗，有漏、有取，轉向善趣？若念、隨念、重念、憶念，不妄、不虛，是名正念世、俗，有漏、有取，正向善趣。何等為正念是聖、出世間，無漏、不取，轉向苦邊？謂聖弟子苦苦思惟，集、滅、道道思惟，無漏思惟相應，若念、隨念、重念、憶念，不妄、不虛，是名正念是聖、出世間，無漏、不取，轉向苦邊。",
        "verseLabel": "『雑阿含経』第785経（漢文原典・大正蔵 T02n0099_p0203c27–0204a05／東京大学SAT・CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "index": 74,
        "sourceLabel": "『雑阿含経』第785経（漢文原典・大正蔵 T02n0099_p0203c27–0204a05／東京大学SAT・CBETA本文照合）",
        "quoteId": "two-kinds-of-mindfulness"
      },
      {
        "scene": 10,
        "subtitle": 4,
        "title": "正念｜行く先を忘れず、波を見る",
        "timeApprox": "07:18–07:24",
        "lines": [
          "気がそれると、落ち着きのない猿が、道端の枝をつかもうとするようなものです。"
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等為正念世、俗，有漏、有取，轉向善趣？若念、隨念、重念、憶念，不妄、不虛，是名正念世、俗，有漏、有取，正向善趣。何等為正念是聖、出世間，無漏、不取，轉向苦邊？謂聖弟子苦苦思惟，集、滅、道道思惟，無漏思惟相應，若念、隨念、重念、憶念，不妄、不虛，是名正念是聖、出世間，無漏、不取，轉向苦邊。",
        "verseLabel": "『雑阿含経』第785経（漢文原典・大正蔵 T02n0099_p0203c27–0204a05／東京大学SAT・CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "index": 75,
        "sourceLabel": "『雑阿含経』第785経（漢文原典・大正蔵 T02n0099_p0203c27–0204a05／東京大学SAT・CBETA本文照合）",
        "quoteId": "two-kinds-of-mindfulness"
      },
      {
        "scene": 10,
        "subtitle": 5,
        "title": "正念｜行く先を忘れず、波を見る",
        "timeApprox": "07:24–07:29",
        "lines": [
          "正念は優しく呼びかけます。「さあ、戻っておいで。私たちが向かうのは、そちらではないよ。」"
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等為正念世、俗，有漏、有取，轉向善趣？若念、隨念、重念、憶念，不妄、不虛，是名正念世、俗，有漏、有取，正向善趣。何等為正念是聖、出世間，無漏、不取，轉向苦邊？謂聖弟子苦苦思惟，集、滅、道道思惟，無漏思惟相應，若念、隨念、重念、憶念，不妄、不虛，是名正念是聖、出世間，無漏、不取，轉向苦邊。",
        "verseLabel": "『雑阿含経』第785経（漢文原典・大正蔵 T02n0099_p0203c27–0204a05／東京大学SAT・CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "index": 76,
        "sourceLabel": "『雑阿含経』第785経（漢文原典・大正蔵 T02n0099_p0203c27–0204a05／東京大学SAT・CBETA本文照合）",
        "quoteId": "two-kinds-of-mindfulness"
      },
      {
        "scene": 10,
        "subtitle": 6,
        "title": "正念｜行く先を忘れず、波を見る",
        "timeApprox": "07:29–07:32",
        "lines": [
          "二つ目は「はっきり見ること」（世間を超える正念）です。"
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等為正念世、俗，有漏、有取，轉向善趣？若念、隨念、重念、憶念，不妄、不虛，是名正念世、俗，有漏、有取，正向善趣。何等為正念是聖、出世間，無漏、不取，轉向苦邊？謂聖弟子苦苦思惟，集、滅、道道思惟，無漏思惟相應，若念、隨念、重念、憶念，不妄、不虛，是名正念是聖、出世間，無漏、不取，轉向苦邊。",
        "verseLabel": "『雑阿含経』第785経（漢文原典・大正蔵 T02n0099_p0203c27–0204a05／東京大学SAT・CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "index": 77,
        "sourceLabel": "『雑阿含経』第785経（漢文原典・大正蔵 T02n0099_p0203c27–0204a05／東京大学SAT・CBETA本文照合）",
        "quoteId": "two-kinds-of-mindfulness"
      },
      {
        "scene": 10,
        "subtitle": 7,
        "title": "正念｜行く先を忘れず、波を見る",
        "timeApprox": "07:32–07:37",
        "lines": [
          "この川では、「貪り」や「怒り」という大きな波が、いつでも押し寄せてきます。"
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等為正念世、俗，有漏、有取，轉向善趣？若念、隨念、重念、憶念，不妄、不虛，是名正念世、俗，有漏、有取，正向善趣。何等為正念是聖、出世間，無漏、不取，轉向苦邊？謂聖弟子苦苦思惟，集、滅、道道思惟，無漏思惟相應，若念、隨念、重念、憶念，不妄、不虛，是名正念是聖、出世間，無漏、不取，轉向苦邊。",
        "verseLabel": "『雑阿含経』第785経（漢文原典・大正蔵 T02n0099_p0203c27–0204a05／東京大学SAT・CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "index": 78,
        "sourceLabel": "『雑阿含経』第785経（漢文原典・大正蔵 T02n0099_p0203c27–0204a05／東京大学SAT・CBETA本文照合）",
        "quoteId": "two-kinds-of-mindfulness"
      },
      {
        "scene": 10,
        "subtitle": 8,
        "title": "正念｜行く先を忘れず、波を見る",
        "timeApprox": "07:37–07:42",
        "lines": [
          "よく見ていないと、たやすく巻きこまれ、毒の水を飲んでしまいます。"
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等為正念世、俗，有漏、有取，轉向善趣？若念、隨念、重念、憶念，不妄、不虛，是名正念世、俗，有漏、有取，正向善趣。何等為正念是聖、出世間，無漏、不取，轉向苦邊？謂聖弟子苦苦思惟，集、滅、道道思惟，無漏思惟相應，若念、隨念、重念、憶念，不妄、不虛，是名正念是聖、出世間，無漏、不取，轉向苦邊。",
        "verseLabel": "『雑阿含経』第785経（漢文原典・大正蔵 T02n0099_p0203c27–0204a05／東京大学SAT・CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "index": 79,
        "sourceLabel": "『雑阿含経』第785経（漢文原典・大正蔵 T02n0099_p0203c27–0204a05／東京大学SAT・CBETA本文照合）",
        "quoteId": "two-kinds-of-mindfulness"
      },
      {
        "scene": 10,
        "subtitle": 9,
        "title": "正念｜行く先を忘れず、波を見る",
        "timeApprox": "07:42–07:48",
        "lines": [
          "でも、正念があれば、子猫は一つ一つの波が近づくのを、はっきり見ていられます。"
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等為正念世、俗，有漏、有取，轉向善趣？若念、隨念、重念、憶念，不妄、不虛，是名正念世、俗，有漏、有取，正向善趣。何等為正念是聖、出世間，無漏、不取，轉向苦邊？謂聖弟子苦苦思惟，集、滅、道道思惟，無漏思惟相應，若念、隨念、重念、憶念，不妄、不虛，是名正念是聖、出世間，無漏、不取，轉向苦邊。",
        "verseLabel": "『雑阿含経』第785経（漢文原典・大正蔵 T02n0099_p0203c27–0204a05／東京大学SAT・CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "index": 80,
        "sourceLabel": "『雑阿含経』第785経（漢文原典・大正蔵 T02n0099_p0203c27–0204a05／東京大学SAT・CBETA本文照合）",
        "quoteId": "two-kinds-of-mindfulness"
      },
      {
        "scene": 10,
        "subtitle": 10,
        "title": "正念｜行く先を忘れず、波を見る",
        "timeApprox": "07:48–07:51",
        "lines": [
          "四聖諦の智慧で、波を見つめます。"
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等為正念世、俗，有漏、有取，轉向善趣？若念、隨念、重念、憶念，不妄、不虛，是名正念世、俗，有漏、有取，正向善趣。何等為正念是聖、出世間，無漏、不取，轉向苦邊？謂聖弟子苦苦思惟，集、滅、道道思惟，無漏思惟相應，若念、隨念、重念、憶念，不妄、不虛，是名正念是聖、出世間，無漏、不取，轉向苦邊。",
        "verseLabel": "『雑阿含経』第785経（漢文原典・大正蔵 T02n0099_p0203c27–0204a05／東京大学SAT・CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "index": 81,
        "sourceLabel": "『雑阿含経』第785経（漢文原典・大正蔵 T02n0099_p0203c27–0204a05／東京大学SAT・CBETA本文照合）",
        "quoteId": "two-kinds-of-mindfulness"
      },
      {
        "scene": 10,
        "subtitle": 11,
        "title": "正念｜行く先を忘れず、波を見る",
        "timeApprox": "07:51–07:56",
        "lines": [
          "「ああ、これは怒りの波だね（苦）。水をかけられるのが嫌で起こったんだ（集）。」"
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等為正念世、俗，有漏、有取，轉向善趣？若念、隨念、重念、憶念，不妄、不虛，是名正念世、俗，有漏、有取，正向善趣。何等為正念是聖、出世間，無漏、不取，轉向苦邊？謂聖弟子苦苦思惟，集、滅、道道思惟，無漏思惟相應，若念、隨念、重念、憶念，不妄、不虛，是名正念是聖、出世間，無漏、不取，轉向苦邊。",
        "verseLabel": "『雑阿含経』第785経（漢文原典・大正蔵 T02n0099_p0203c27–0204a05／東京大学SAT・CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "index": 82,
        "sourceLabel": "『雑阿含経』第785経（漢文原典・大正蔵 T02n0099_p0203c27–0204a05／東京大学SAT・CBETA本文照合）",
        "quoteId": "two-kinds-of-mindfulness"
      },
      {
        "scene": 10,
        "subtitle": 12,
        "title": "正念｜行く先を忘れず、波を見る",
        "timeApprox": "07:56–08:01",
        "lines": [
          "見えているから、巻きこまれません。波に向かって怒ったり、"
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等為正念世、俗，有漏、有取，轉向善趣？若念、隨念、重念、憶念，不妄、不虛，是名正念世、俗，有漏、有取，正向善趣。何等為正念是聖、出世間，無漏、不取，轉向苦邊？謂聖弟子苦苦思惟，集、滅、道道思惟，無漏思惟相應，若念、隨念、重念、憶念，不妄、不虛，是名正念是聖、出世間，無漏、不取，轉向苦邊。",
        "verseLabel": "『雑阿含経』第785経（漢文原典・大正蔵 T02n0099_p0203c27–0204a05／東京大学SAT・CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "index": 83,
        "sourceLabel": "『雑阿含経』第785経（漢文原典・大正蔵 T02n0099_p0203c27–0204a05／東京大学SAT・CBETA本文照合）",
        "quoteId": "two-kinds-of-mindfulness"
      },
      {
        "scene": 10,
        "subtitle": 13,
        "title": "正念｜行く先を忘れず、波を見る",
        "timeApprox": "08:01–08:09",
        "lines": [
          "水に飛びこんで波を追いかけたりもしません。ただ安定して立ち、波が舟のそばを流れるに任せます。"
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等為正念世、俗，有漏、有取，轉向善趣？若念、隨念、重念、憶念，不妄、不虛，是名正念世、俗，有漏、有取，正向善趣。何等為正念是聖、出世間，無漏、不取，轉向苦邊？謂聖弟子苦苦思惟，集、滅、道道思惟，無漏思惟相應，若念、隨念、重念、憶念，不妄、不虛，是名正念是聖、出世間，無漏、不取，轉向苦邊。",
        "verseLabel": "『雑阿含経』第785経（漢文原典・大正蔵 T02n0099_p0203c27–0204a05／東京大学SAT・CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "index": 84,
        "sourceLabel": "『雑阿含経』第785経（漢文原典・大正蔵 T02n0099_p0203c27–0204a05／東京大学SAT・CBETA本文照合）",
        "quoteId": "two-kinds-of-mindfulness"
      },
      {
        "scene": 10,
        "subtitle": 14,
        "title": "正念｜行く先を忘れず、波を見る",
        "timeApprox": "08:09–08:14",
        "lines": [
          "この澄んだ気づきが、いかだを守り、風や波の中でも心を安らかに保ってくれます。"
        ],
        "image": "../../docs/eightfold-path/assets/10-right-mindfulness.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "何等為正念世、俗，有漏、有取，轉向善趣？若念、隨念、重念、憶念，不妄、不虛，是名正念世、俗，有漏、有取，正向善趣。何等為正念是聖、出世間，無漏、不取，轉向苦邊？謂聖弟子苦苦思惟，集、滅、道道思惟，無漏思惟相應，若念、隨念、重念、憶念，不妄、不虛，是名正念是聖、出世間，無漏、不取，轉向苦邊。",
        "verseLabel": "『雑阿含経』第785経（漢文原典・大正蔵 T02n0099_p0203c27–0204a05／東京大学SAT・CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "index": 85,
        "sourceLabel": "『雑阿含経』第785経（漢文原典・大正蔵 T02n0099_p0203c27–0204a05／東京大学SAT・CBETA本文照合）",
        "quoteId": "two-kinds-of-mindfulness"
      },
      {
        "scene": 11,
        "subtitle": 1,
        "title": "正定｜澄みわたる水面",
        "timeApprox": "08:14–08:20",
        "lines": [
          "「正方便」で懸命に漕ぎ、「正念」でいつも見守り続けた、その先に、"
        ],
        "image": "../../docs/eightfold-path/assets/11-right-concentration.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、正しい禅定なのですか。比丘たちよ、ここに、比丘が、まさしく、諸々の欲望〔の対象〕から離れて、諸々の善ならざる法（性質）から離れて、〔粗雑なる〕思考を有し（有尋）、〔微細なる〕想念を有し（有伺）、遠離から生じる喜悦と安楽（喜楽）がある、第一の瞑想（初禅・第一禅）を成就して〔世に〕住みます。〔粗雑なる〕思考と〔微細なる〕想念の寂止あることから、内なる清信あり、心の専一なる状態あり、思考なく（無尋）、想念なく（無伺）、禅定から生じる喜悦と安楽がある、第二の瞑想（第二禅）を成就して〔世に〕住みます。さらに、喜悦の離貪あることから、そして、放捨の者として〔世に〕住み、かつまた、気づきと正知の者として〔世に住み〕、そして、身体による安楽を得知し、すなわち、その者のことを、聖者たちが、『放捨の者であり、気づきある者であり、安楽の住ある者である』と告げ知らせるところの、第三の瞑想（第三禅）を成就して〔世に〕住みます。かつまた、安楽の捨棄あることから、かつまた、苦痛の捨棄あることから、まさしく、過去において、悦意と失意の滅至あることから、苦でもなく楽でもない、放捨（捨）による気づきの完全なる清浄たる、第四の瞑想（第四禅）を成就して〔世に〕住みます。比丘たちよ、これは、正しい禅定と説かれます」と。〔以上が〕第八となる。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正定（下記は四禅）と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 86,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正定（下記は四禅）と対照（関連教説・漢訳と異なる））",
        "quoteId": "immersion-definition"
      },
      {
        "scene": 11,
        "subtitle": 2,
        "title": "正定｜澄みわたる水面",
        "timeApprox": "08:20–08:25",
        "lines": [
          "子猫はついに、不思議なほど静かな水域へたどり着きました。"
        ],
        "image": "../../docs/eightfold-path/assets/11-right-concentration.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、正しい禅定なのですか。比丘たちよ、ここに、比丘が、まさしく、諸々の欲望〔の対象〕から離れて、諸々の善ならざる法（性質）から離れて、〔粗雑なる〕思考を有し（有尋）、〔微細なる〕想念を有し（有伺）、遠離から生じる喜悦と安楽（喜楽）がある、第一の瞑想（初禅・第一禅）を成就して〔世に〕住みます。〔粗雑なる〕思考と〔微細なる〕想念の寂止あることから、内なる清信あり、心の専一なる状態あり、思考なく（無尋）、想念なく（無伺）、禅定から生じる喜悦と安楽がある、第二の瞑想（第二禅）を成就して〔世に〕住みます。さらに、喜悦の離貪あることから、そして、放捨の者として〔世に〕住み、かつまた、気づきと正知の者として〔世に住み〕、そして、身体による安楽を得知し、すなわち、その者のことを、聖者たちが、『放捨の者であり、気づきある者であり、安楽の住ある者である』と告げ知らせるところの、第三の瞑想（第三禅）を成就して〔世に〕住みます。かつまた、安楽の捨棄あることから、かつまた、苦痛の捨棄あることから、まさしく、過去において、悦意と失意の滅至あることから、苦でもなく楽でもない、放捨（捨）による気づきの完全なる清浄たる、第四の瞑想（第四禅）を成就して〔世に〕住みます。比丘たちよ、これは、正しい禅定と説かれます」と。〔以上が〕第八となる。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正定（下記は四禅）と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 87,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正定（下記は四禅）と対照（関連教説・漢訳と異なる））",
        "quoteId": "immersion-definition"
      },
      {
        "scene": 11,
        "subtitle": 3,
        "title": "正定｜澄みわたる水面",
        "timeApprox": "08:25–08:30",
        "lines": [
          "ここには風も波もありません。これが「正定」です。"
        ],
        "image": "../../docs/eightfold-path/assets/11-right-concentration.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、正しい禅定なのですか。比丘たちよ、ここに、比丘が、まさしく、諸々の欲望〔の対象〕から離れて、諸々の善ならざる法（性質）から離れて、〔粗雑なる〕思考を有し（有尋）、〔微細なる〕想念を有し（有伺）、遠離から生じる喜悦と安楽（喜楽）がある、第一の瞑想（初禅・第一禅）を成就して〔世に〕住みます。〔粗雑なる〕思考と〔微細なる〕想念の寂止あることから、内なる清信あり、心の専一なる状態あり、思考なく（無尋）、想念なく（無伺）、禅定から生じる喜悦と安楽がある、第二の瞑想（第二禅）を成就して〔世に〕住みます。さらに、喜悦の離貪あることから、そして、放捨の者として〔世に〕住み、かつまた、気づきと正知の者として〔世に住み〕、そして、身体による安楽を得知し、すなわち、その者のことを、聖者たちが、『放捨の者であり、気づきある者であり、安楽の住ある者である』と告げ知らせるところの、第三の瞑想（第三禅）を成就して〔世に〕住みます。かつまた、安楽の捨棄あることから、かつまた、苦痛の捨棄あることから、まさしく、過去において、悦意と失意の滅至あることから、苦でもなく楽でもない、放捨（捨）による気づきの完全なる清浄たる、第四の瞑想（第四禅）を成就して〔世に〕住みます。比丘たちよ、これは、正しい禅定と説かれます」と。〔以上が〕第八となる。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正定（下記は四禅）と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 88,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正定（下記は四禅）と対照（関連教説・漢訳と異なる））",
        "quoteId": "immersion-definition"
      },
      {
        "scene": 11,
        "subtitle": 4,
        "title": "正定｜澄みわたる水面",
        "timeApprox": "08:30–08:36",
        "lines": [
          "以前の心は、揺れる濁り水のコップのようで、何もはっきり見えませんでした。"
        ],
        "image": "../../docs/eightfold-path/assets/11-right-concentration.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、正しい禅定なのですか。比丘たちよ、ここに、比丘が、まさしく、諸々の欲望〔の対象〕から離れて、諸々の善ならざる法（性質）から離れて、〔粗雑なる〕思考を有し（有尋）、〔微細なる〕想念を有し（有伺）、遠離から生じる喜悦と安楽（喜楽）がある、第一の瞑想（初禅・第一禅）を成就して〔世に〕住みます。〔粗雑なる〕思考と〔微細なる〕想念の寂止あることから、内なる清信あり、心の専一なる状態あり、思考なく（無尋）、想念なく（無伺）、禅定から生じる喜悦と安楽がある、第二の瞑想（第二禅）を成就して〔世に〕住みます。さらに、喜悦の離貪あることから、そして、放捨の者として〔世に〕住み、かつまた、気づきと正知の者として〔世に住み〕、そして、身体による安楽を得知し、すなわち、その者のことを、聖者たちが、『放捨の者であり、気づきある者であり、安楽の住ある者である』と告げ知らせるところの、第三の瞑想（第三禅）を成就して〔世に〕住みます。かつまた、安楽の捨棄あることから、かつまた、苦痛の捨棄あることから、まさしく、過去において、悦意と失意の滅至あることから、苦でもなく楽でもない、放捨（捨）による気づきの完全なる清浄たる、第四の瞑想（第四禅）を成就して〔世に〕住みます。比丘たちよ、これは、正しい禅定と説かれます」と。〔以上が〕第八となる。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正定（下記は四禅）と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 89,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正定（下記は四禅）と対照（関連教説・漢訳と異なる））",
        "quoteId": "immersion-definition"
      },
      {
        "scene": 11,
        "subtitle": 5,
        "title": "正定｜澄みわたる水面",
        "timeApprox": "08:36–08:43",
        "lines": [
          "今はもう、むやみにつかまず、感情にもかき乱されません。コップの水は、すっかり静まりました。"
        ],
        "image": "../../docs/eightfold-path/assets/11-right-concentration.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、正しい禅定なのですか。比丘たちよ、ここに、比丘が、まさしく、諸々の欲望〔の対象〕から離れて、諸々の善ならざる法（性質）から離れて、〔粗雑なる〕思考を有し（有尋）、〔微細なる〕想念を有し（有伺）、遠離から生じる喜悦と安楽（喜楽）がある、第一の瞑想（初禅・第一禅）を成就して〔世に〕住みます。〔粗雑なる〕思考と〔微細なる〕想念の寂止あることから、内なる清信あり、心の専一なる状態あり、思考なく（無尋）、想念なく（無伺）、禅定から生じる喜悦と安楽がある、第二の瞑想（第二禅）を成就して〔世に〕住みます。さらに、喜悦の離貪あることから、そして、放捨の者として〔世に〕住み、かつまた、気づきと正知の者として〔世に住み〕、そして、身体による安楽を得知し、すなわち、その者のことを、聖者たちが、『放捨の者であり、気づきある者であり、安楽の住ある者である』と告げ知らせるところの、第三の瞑想（第三禅）を成就して〔世に〕住みます。かつまた、安楽の捨棄あることから、かつまた、苦痛の捨棄あることから、まさしく、過去において、悦意と失意の滅至あることから、苦でもなく楽でもない、放捨（捨）による気づきの完全なる清浄たる、第四の瞑想（第四禅）を成就して〔世に〕住みます。比丘たちよ、これは、正しい禅定と説かれます」と。〔以上が〕第八となる。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正定（下記は四禅）と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 90,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正定（下記は四禅）と対照（関連教説・漢訳と異なる））",
        "quoteId": "immersion-definition"
      },
      {
        "scene": 11,
        "subtitle": 6,
        "title": "正定｜澄みわたる水面",
        "timeApprox": "08:43–08:48",
        "lines": [
          "子猫は心をまとめ、この深い静けさの中に安住します。"
        ],
        "image": "../../docs/eightfold-path/assets/11-right-concentration.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、正しい禅定なのですか。比丘たちよ、ここに、比丘が、まさしく、諸々の欲望〔の対象〕から離れて、諸々の善ならざる法（性質）から離れて、〔粗雑なる〕思考を有し（有尋）、〔微細なる〕想念を有し（有伺）、遠離から生じる喜悦と安楽（喜楽）がある、第一の瞑想（初禅・第一禅）を成就して〔世に〕住みます。〔粗雑なる〕思考と〔微細なる〕想念の寂止あることから、内なる清信あり、心の専一なる状態あり、思考なく（無尋）、想念なく（無伺）、禅定から生じる喜悦と安楽がある、第二の瞑想（第二禅）を成就して〔世に〕住みます。さらに、喜悦の離貪あることから、そして、放捨の者として〔世に〕住み、かつまた、気づきと正知の者として〔世に住み〕、そして、身体による安楽を得知し、すなわち、その者のことを、聖者たちが、『放捨の者であり、気づきある者であり、安楽の住ある者である』と告げ知らせるところの、第三の瞑想（第三禅）を成就して〔世に〕住みます。かつまた、安楽の捨棄あることから、かつまた、苦痛の捨棄あることから、まさしく、過去において、悦意と失意の滅至あることから、苦でもなく楽でもない、放捨（捨）による気づきの完全なる清浄たる、第四の瞑想（第四禅）を成就して〔世に〕住みます。比丘たちよ、これは、正しい禅定と説かれます」と。〔以上が〕第八となる。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正定（下記は四禅）と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 91,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正定（下記は四禅）と対照（関連教説・漢訳と異なる））",
        "quoteId": "immersion-definition"
      },
      {
        "scene": 11,
        "subtitle": 7,
        "title": "正定｜澄みわたる水面",
        "timeApprox": "08:48–08:52",
        "lines": [
          "ただくつろぐだけではなく、深く心が一つに集まっているのです。"
        ],
        "image": "../../docs/eightfold-path/assets/11-right-concentration.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、では、どのようなものが、正しい禅定なのですか。比丘たちよ、ここに、比丘が、まさしく、諸々の欲望〔の対象〕から離れて、諸々の善ならざる法（性質）から離れて、〔粗雑なる〕思考を有し（有尋）、〔微細なる〕想念を有し（有伺）、遠離から生じる喜悦と安楽（喜楽）がある、第一の瞑想（初禅・第一禅）を成就して〔世に〕住みます。〔粗雑なる〕思考と〔微細なる〕想念の寂止あることから、内なる清信あり、心の専一なる状態あり、思考なく（無尋）、想念なく（無伺）、禅定から生じる喜悦と安楽がある、第二の瞑想（第二禅）を成就して〔世に〕住みます。さらに、喜悦の離貪あることから、そして、放捨の者として〔世に〕住み、かつまた、気づきと正知の者として〔世に住み〕、そして、身体による安楽を得知し、すなわち、その者のことを、聖者たちが、『放捨の者であり、気づきある者であり、安楽の住ある者である』と告げ知らせるところの、第三の瞑想（第三禅）を成就して〔世に〕住みます。かつまた、安楽の捨棄あることから、かつまた、苦痛の捨棄あることから、まさしく、過去において、悦意と失意の滅至あることから、苦でもなく楽でもない、放捨（捨）による気づきの完全なる清浄たる、第四の瞑想（第四禅）を成就して〔世に〕住みます。比丘たちよ、これは、正しい禅定と説かれます」と。〔以上が〕第八となる。",
        "verseLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正定（下記は四禅）と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "index": 92,
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正定（下記は四禅）と対照（関連教説・漢訳と異なる））",
        "quoteId": "immersion-definition"
      },
      {
        "scene": 11,
        "subtitle": 8,
        "title": "正定｜澄みわたる水面",
        "timeApprox": "08:52–08:59",
        "lines": [
          "ブッダの教えでは、定によって、ありのままに見られるようになります。目の前の鏡のような水面も、"
        ],
        "image": "../../docs/eightfold-path/assets/11-right-concentration.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "禅定は、事実のとおりの知見を義（目的）とし、事実のとおりの知見を福利とします。事実のとおりの知見は、厭離を義（目的）とし、厭離を福利とします。厭離は、離貪を義（目的）とし、離貪を福利とします。離貪は、解脱の知見を義（目的）とし、解脱の知見を福利とします。アーナンダよ、かくのごとく、まさに、諸々の善なる戒は、順次に、至高なるものへと至り行きます」と。〔以上が〕第一となる。",
        "verseLabel": "増支部11.1（「何を義として」の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第42経対応）",
        "source": "https://suttacentral.net/an11.1/jpn/kansai",
        "index": 93,
        "sourceLabel": "増支部11.1（「何を義として」の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第42経対応）",
        "quoteId": "immersion-to-release"
      },
      {
        "scene": 11,
        "subtitle": 9,
        "title": "正定｜澄みわたる水面",
        "timeApprox": "08:59–09:04",
        "lines": [
          "波紋がすっかり消えて初めて、四聖諦の真理を、空の月のように、"
        ],
        "image": "../../docs/eightfold-path/assets/11-right-concentration.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "禅定は、事実のとおりの知見を義（目的）とし、事実のとおりの知見を福利とします。事実のとおりの知見は、厭離を義（目的）とし、厭離を福利とします。厭離は、離貪を義（目的）とし、離貪を福利とします。離貪は、解脱の知見を義（目的）とし、解脱の知見を福利とします。アーナンダよ、かくのごとく、まさに、諸々の善なる戒は、順次に、至高なるものへと至り行きます」と。〔以上が〕第一となる。",
        "verseLabel": "増支部11.1（「何を義として」の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第42経対応）",
        "source": "https://suttacentral.net/an11.1/jpn/kansai",
        "index": 94,
        "sourceLabel": "増支部11.1（「何を義として」の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第42経対応）",
        "quoteId": "immersion-to-release"
      },
      {
        "scene": 11,
        "subtitle": 10,
        "title": "正定｜澄みわたる水面",
        "timeApprox": "09:04–09:09",
        "lines": [
          "ゆがめず、余すところなく、私たちの心に映すことができるのです。"
        ],
        "image": "../../docs/eightfold-path/assets/11-right-concentration.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "禅定は、事実のとおりの知見を義（目的）とし、事実のとおりの知見を福利とします。事実のとおりの知見は、厭離を義（目的）とし、厭離を福利とします。厭離は、離貪を義（目的）とし、離貪を福利とします。離貪は、解脱の知見を義（目的）とし、解脱の知見を福利とします。アーナンダよ、かくのごとく、まさに、諸々の善なる戒は、順次に、至高なるものへと至り行きます」と。〔以上が〕第一となる。",
        "verseLabel": "増支部11.1（「何を義として」の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第42経対応）",
        "source": "https://suttacentral.net/an11.1/jpn/kansai",
        "index": 95,
        "sourceLabel": "増支部11.1（「何を義として」の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第42経対応）",
        "quoteId": "immersion-to-release"
      },
      {
        "scene": 11,
        "subtitle": 11,
        "title": "正定｜澄みわたる水面",
        "timeApprox": "09:09–09:14",
        "lines": [
          "いかだは子猫を乗せて、澄んだ月明かりの下、向こう岸へ静かに近づいてゆきました。"
        ],
        "image": "../../docs/eightfold-path/assets/11-right-concentration.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "禅定は、事実のとおりの知見を義（目的）とし、事実のとおりの知見を福利とします。事実のとおりの知見は、厭離を義（目的）とし、厭離を福利とします。厭離は、離貪を義（目的）とし、離貪を福利とします。離貪は、解脱の知見を義（目的）とし、解脱の知見を福利とします。アーナンダよ、かくのごとく、まさに、諸々の善なる戒は、順次に、至高なるものへと至り行きます」と。〔以上が〕第一となる。",
        "verseLabel": "増支部11.1（「何を義として」の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第42経対応）",
        "source": "https://suttacentral.net/an11.1/jpn/kansai",
        "index": 96,
        "sourceLabel": "増支部11.1（「何を義として」の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第42経対応）",
        "quoteId": "immersion-to-release"
      },
      {
        "scene": 12,
        "subtitle": 1,
        "title": "岸に着く｜いかだのたとえと捨",
        "timeApprox": "09:14–09:21",
        "lines": [
          "ついに、いかだが向こう岸の砂浜に、そっと触れました。子猫は安全な場所に着いたのです。"
        ],
        "image": "../../docs/eightfold-path/assets/12-leaving-raft.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、まさしく、このように、まさに、超脱を義（目的）として、筏の喩えの法（教え）が、わたしによって説示されました——掴み取ることを義（目的）として、ではなく。比丘たちよ、あなたたちに説示された筏の喩えの法（教え）を了知しているなら、あなたたちによって、諸々の法（教え）もまた捨棄されるべきです。ましてや、諸々の法（教え）ならざるものは〔言うまでもありません〕。",
        "verseLabel": "中部22（蛇の喩えの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第200経対応）",
        "source": "https://suttacentral.net/mn22/jpn/kansai",
        "index": 97,
        "sourceLabel": "中部22（蛇の喩えの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第200経対応）",
        "quoteId": "raft"
      },
      {
        "scene": 12,
        "subtitle": 2,
        "title": "岸に着く｜いかだのたとえと捨",
        "timeApprox": "09:21–09:24",
        "lines": [
          "ここで、最後の問いが浮かびました。"
        ],
        "image": "../../docs/eightfold-path/assets/12-leaving-raft.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、まさしく、このように、まさに、超脱を義（目的）として、筏の喩えの法（教え）が、わたしによって説示されました——掴み取ることを義（目的）として、ではなく。比丘たちよ、あなたたちに説示された筏の喩えの法（教え）を了知しているなら、あなたたちによって、諸々の法（教え）もまた捨棄されるべきです。ましてや、諸々の法（教え）ならざるものは〔言うまでもありません〕。",
        "verseLabel": "中部22（蛇の喩えの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第200経対応）",
        "source": "https://suttacentral.net/mn22/jpn/kansai",
        "index": 98,
        "sourceLabel": "中部22（蛇の喩えの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第200経対応）",
        "quoteId": "raft"
      },
      {
        "scene": 12,
        "subtitle": 3,
        "title": "岸に着く｜いかだのたとえと捨",
        "timeApprox": "09:24–09:30",
        "lines": [
          "荒れた流れを一緒に越えてきた、このいかだを、どうしたらよいのでしょう。"
        ],
        "image": "../../docs/eightfold-path/assets/12-leaving-raft.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、まさしく、このように、まさに、超脱を義（目的）として、筏の喩えの法（教え）が、わたしによって説示されました——掴み取ることを義（目的）として、ではなく。比丘たちよ、あなたたちに説示された筏の喩えの法（教え）を了知しているなら、あなたたちによって、諸々の法（教え）もまた捨棄されるべきです。ましてや、諸々の法（教え）ならざるものは〔言うまでもありません〕。",
        "verseLabel": "中部22（蛇の喩えの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第200経対応）",
        "source": "https://suttacentral.net/mn22/jpn/kansai",
        "index": 99,
        "sourceLabel": "中部22（蛇の喩えの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第200経対応）",
        "quoteId": "raft"
      },
      {
        "scene": 12,
        "subtitle": 4,
        "title": "岸に着く｜いかだのたとえと捨",
        "timeApprox": "09:30–09:33",
        "lines": [
          "背中に担いで、この先も旅を続けるのでしょうか。"
        ],
        "image": "../../docs/eightfold-path/assets/12-leaving-raft.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、まさしく、このように、まさに、超脱を義（目的）として、筏の喩えの法（教え）が、わたしによって説示されました——掴み取ることを義（目的）として、ではなく。比丘たちよ、あなたたちに説示された筏の喩えの法（教え）を了知しているなら、あなたたちによって、諸々の法（教え）もまた捨棄されるべきです。ましてや、諸々の法（教え）ならざるものは〔言うまでもありません〕。",
        "verseLabel": "中部22（蛇の喩えの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第200経対応）",
        "source": "https://suttacentral.net/mn22/jpn/kansai",
        "index": 100,
        "sourceLabel": "中部22（蛇の喩えの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第200経対応）",
        "quoteId": "raft"
      },
      {
        "scene": 12,
        "subtitle": 5,
        "title": "岸に着く｜いかだのたとえと捨",
        "timeApprox": "09:33–09:41",
        "lines": [
          "いいえ、それでは重すぎます。ブッダのいかだのたとえを、絵本の言葉で表すなら、「川を渡るのは岸に上がるため。上がったら、いかだは手放そう」ということです。"
        ],
        "image": "../../docs/eightfold-path/assets/12-leaving-raft.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、まさしく、このように、まさに、超脱を義（目的）として、筏の喩えの法（教え）が、わたしによって説示されました——掴み取ることを義（目的）として、ではなく。比丘たちよ、あなたたちに説示された筏の喩えの法（教え）を了知しているなら、あなたたちによって、諸々の法（教え）もまた捨棄されるべきです。ましてや、諸々の法（教え）ならざるものは〔言うまでもありません〕。",
        "verseLabel": "中部22（蛇の喩えの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第200経対応）",
        "source": "https://suttacentral.net/mn22/jpn/kansai",
        "index": 101,
        "sourceLabel": "中部22（蛇の喩えの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第200経対応）",
        "quoteId": "raft"
      },
      {
        "scene": 12,
        "subtitle": 6,
        "title": "岸に着く｜いかだのたとえと捨",
        "timeApprox": "09:41–09:46",
        "lines": [
          "子猫は振り返り、いかだ（八正道）に深く感謝しました。"
        ],
        "image": "../../docs/eightfold-path/assets/12-leaving-raft.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、まさしく、このように、まさに、超脱を義（目的）として、筏の喩えの法（教え）が、わたしによって説示されました——掴み取ることを義（目的）として、ではなく。比丘たちよ、あなたたちに説示された筏の喩えの法（教え）を了知しているなら、あなたたちによって、諸々の法（教え）もまた捨棄されるべきです。ましてや、諸々の法（教え）ならざるものは〔言うまでもありません〕。",
        "verseLabel": "中部22（蛇の喩えの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第200経対応）",
        "source": "https://suttacentral.net/mn22/jpn/kansai",
        "index": 102,
        "sourceLabel": "中部22（蛇の喩えの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第200経対応）",
        "quoteId": "raft"
      },
      {
        "scene": 12,
        "subtitle": 7,
        "title": "岸に着く｜いかだのたとえと捨",
        "timeApprox": "09:46–09:51",
        "lines": [
          "道を示した正見に、心を静めた正定に、ありがとう。でも今は、お別れの時です。"
        ],
        "image": "../../docs/eightfold-path/assets/12-leaving-raft.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、まさしく、このように、まさに、超脱を義（目的）として、筏の喩えの法（教え）が、わたしによって説示されました——掴み取ることを義（目的）として、ではなく。比丘たちよ、あなたたちに説示された筏の喩えの法（教え）を了知しているなら、あなたたちによって、諸々の法（教え）もまた捨棄されるべきです。ましてや、諸々の法（教え）ならざるものは〔言うまでもありません〕。",
        "verseLabel": "中部22（蛇の喩えの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第200経対応）",
        "source": "https://suttacentral.net/mn22/jpn/kansai",
        "index": 103,
        "sourceLabel": "中部22（蛇の喩えの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第200経対応）",
        "quoteId": "raft"
      },
      {
        "scene": 12,
        "subtitle": 8,
        "title": "岸に着く｜いかだのたとえと捨",
        "timeApprox": "09:51–09:56",
        "lines": [
          "子猫は軽やかに岸へ上がり、「善いもの」への執着も、一緒に手放しました。"
        ],
        "image": "../../docs/eightfold-path/assets/12-leaving-raft.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、まさしく、このように、まさに、超脱を義（目的）として、筏の喩えの法（教え）が、わたしによって説示されました——掴み取ることを義（目的）として、ではなく。比丘たちよ、あなたたちに説示された筏の喩えの法（教え）を了知しているなら、あなたたちによって、諸々の法（教え）もまた捨棄されるべきです。ましてや、諸々の法（教え）ならざるものは〔言うまでもありません〕。",
        "verseLabel": "中部22（蛇の喩えの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第200経対応）",
        "source": "https://suttacentral.net/mn22/jpn/kansai",
        "index": 104,
        "sourceLabel": "中部22（蛇の喩えの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第200経対応）",
        "quoteId": "raft"
      },
      {
        "scene": 12,
        "subtitle": 9,
        "title": "岸に着く｜いかだのたとえと捨",
        "timeApprox": "09:56–10:02",
        "lines": [
          "その両手は空っぽです。それでも、これまでにない自由がありました。"
        ],
        "image": "../../docs/eightfold-path/assets/12-leaving-raft.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、まさしく、このように、まさに、超脱を義（目的）として、筏の喩えの法（教え）が、わたしによって説示されました——掴み取ることを義（目的）として、ではなく。比丘たちよ、あなたたちに説示された筏の喩えの法（教え）を了知しているなら、あなたたちによって、諸々の法（教え）もまた捨棄されるべきです。ましてや、諸々の法（教え）ならざるものは〔言うまでもありません〕。",
        "verseLabel": "中部22（蛇の喩えの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第200経対応）",
        "source": "https://suttacentral.net/mn22/jpn/kansai",
        "index": 105,
        "sourceLabel": "中部22（蛇の喩えの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第200経対応）",
        "quoteId": "raft"
      },
      {
        "scene": 12,
        "subtitle": 10,
        "title": "岸に着く｜いかだのたとえと捨",
        "timeApprox": "10:02–10:08",
        "lines": [
          "これが、昔の聖者たちが歩んだ最後の一歩です。教えさえ手放すのですから、教えに反するものは、なおさらです。"
        ],
        "image": "../../docs/eightfold-path/assets/12-leaving-raft.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、まさしく、このように、まさに、超脱を義（目的）として、筏の喩えの法（教え）が、わたしによって説示されました——掴み取ることを義（目的）として、ではなく。比丘たちよ、あなたたちに説示された筏の喩えの法（教え）を了知しているなら、あなたたちによって、諸々の法（教え）もまた捨棄されるべきです。ましてや、諸々の法（教え）ならざるものは〔言うまでもありません〕。",
        "verseLabel": "中部22（蛇の喩えの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第200経対応）",
        "source": "https://suttacentral.net/mn22/jpn/kansai",
        "index": 106,
        "sourceLabel": "中部22（蛇の喩えの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第200経対応）",
        "quoteId": "raft"
      },
      {
        "scene": 12,
        "subtitle": 11,
        "title": "岸に着く｜いかだのたとえと捨",
        "timeApprox": "10:08–10:13",
        "lines": [
          "解き放たれた向こう岸には、恐れも束縛もなく、果てしなく広い安らぎがあるのでした。"
        ],
        "image": "../../docs/eightfold-path/assets/12-leaving-raft.webp",
        "dimensions": [
          2752,
          1536
        ],
        "focusPanel": null,
        "verse": "比丘たちよ、まさしく、このように、まさに、超脱を義（目的）として、筏の喩えの法（教え）が、わたしによって説示されました——掴み取ることを義（目的）として、ではなく。比丘たちよ、あなたたちに説示された筏の喩えの法（教え）を了知しているなら、あなたたちによって、諸々の法（教え）もまた捨棄されるべきです。ましてや、諸々の法（教え）ならざるものは〔言うまでもありません〕。",
        "verseLabel": "中部22（蛇の喩えの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第200経対応）",
        "source": "https://suttacentral.net/mn22/jpn/kansai",
        "index": 107,
        "sourceLabel": "中部22（蛇の喩えの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第200経対応）",
        "quoteId": "raft"
      },
      {
        "scene": 13,
        "subtitle": 1,
        "title": "まとめ",
        "timeApprox": "10:13–10:32",
        "lines": [],
        "image": null,
        "dimensions": null,
        "focusPanel": null,
        "verse": "",
        "verseLabel": "",
        "source": null,
        "index": 108
      },
      {
        "scene": 14,
        "subtitle": 1,
        "title": "制作について｜経蔵への入り口",
        "timeApprox": null,
        "lines": [
          "この絵本は、『雑阿含経』第784経を中心に、関連する経典を参照して制作しました。",
          "仏教の教えに親しんでいただけるよう、絵と言葉を使い、経典の意味をわかりやすく伝えています。",
          "絵本の説明は簡略で、原典の深い意味をすべて表すことはできません。解釈するときは、原典の経文をよりどころにしてください。",
          "SuttaCentralの関西パーリ語実習会訳と、東京大学SAT大正新脩大蔵経も参照し、ブッダの智慧と慈悲をじっくり味わっていただければ幸いです。",
          "この絵本が、皆さんにとって経蔵へ歩み入るきっかけとなりますように。"
        ],
        "image": null,
        "dimensions": null,
        "focusPanel": null,
        "verse": "",
        "verseLabel": "",
        "source": null,
        "afterword": true,
        "index": 109
      }
    ],
    "labels": {
      "八正道：正見": {
        "text": "八正道：正見",
        "html": "<ruby>八正道<rt>はっしょうどう</rt></ruby>：<ruby>正見<rt>しょうけん</rt></ruby>"
      },
      "十善業道：正見": {
        "text": "十善業道：正見",
        "html": "<ruby>十善業道<rt>じゅうぜんごうどう</rt></ruby>：<ruby>正見<rt>しょうけん</rt></ruby>"
      },
      "八正道：正志": {
        "text": "八正道：正志",
        "html": "<ruby>八正道<rt>はっしょうどう</rt></ruby>：<ruby>正志<rt>しょうし</rt></ruby>"
      },
      "十善業道：不貪，不瞋恚": {
        "text": "十善業道：不貪、不瞋恚",
        "html": "<ruby>十善業道<rt>じゅうぜんごうどう</rt></ruby>：<ruby>不貪<rt>ふとん</rt></ruby>、<ruby>不瞋恚<rt>ふしんに</rt></ruby>"
      },
      "十惡業：偷盜": {
        "text": "十悪業：盗み",
        "html": "<ruby>十悪業<rt>じゅうあくごう</rt></ruby>：<ruby>盗み<rt>ぬすみ</rt></ruby>"
      },
      "十惡業：殺生": {
        "text": "十悪業：殺生",
        "html": "<ruby>十悪業<rt>じゅうあくごう</rt></ruby>：<ruby>殺生<rt>せっしょう</rt></ruby>"
      },
      "十惡業：妄語": {
        "text": "十悪業：妄語",
        "html": "<ruby>十悪業<rt>じゅうあくごう</rt></ruby>：<ruby>妄語<rt>もうご</rt></ruby>"
      },
      "心不定": {
        "text": "心が落ち着かない",
        "html": "<ruby>心<rt>こころ</rt></ruby>が<ruby>落ち着かない<rt>おちつかない</rt></ruby>"
      },
      "八正道：正語": {
        "text": "八正道：正語",
        "html": "<ruby>八正道<rt>はっしょうどう</rt></ruby>：<ruby>正語<rt>しょうご</rt></ruby>"
      },
      "十善業道：不妄語，不兩舌，": {
        "text": "十善業道：不妄語、不両舌、",
        "html": "<ruby>十善業道<rt>じゅうぜんごうどう</rt></ruby>：<ruby>不妄語<rt>ふもうご</rt></ruby>、<ruby>不両舌<rt>ふりょうぜつ</rt></ruby>、"
      },
      "不惡口，不綺語": {
        "text": "不悪口、不綺語",
        "html": "<ruby>不悪口<rt>ふあっく</rt></ruby>、<ruby>不綺語<rt>ふきご</rt></ruby>"
      },
      "十善業道：不偷盜": {
        "text": "十善業道：不偸盗",
        "html": "<ruby>十善業道<rt>じゅうぜんごうどう</rt></ruby>：<ruby>不偸盗<rt>ふちゅうとう</rt></ruby>"
      },
      "十善業道：不殺生": {
        "text": "十善業道：不殺生",
        "html": "<ruby>十善業道<rt>じゅうぜんごうどう</rt></ruby>：<ruby>不殺生<rt>ふせっしょう</rt></ruby>"
      },
      "由戒生定": {
        "text": "戒から定が生まれる",
        "html": "<ruby>戒<rt>かい</rt></ruby>から<ruby>定<rt>じょう</rt></ruby>が生まれる"
      },
      "八正道：正業": {
        "text": "八正道：正業",
        "html": "<ruby>八正道<rt>はっしょうどう</rt></ruby>：<ruby>正業<rt>しょうごう</rt></ruby>"
      },
      "十善業道：不邪淫": {
        "text": "十善業道：不邪淫",
        "html": "<ruby>十善業道<rt>じゅうぜんごうどう</rt></ruby>：<ruby>不邪淫<rt>ふじゃいん</rt></ruby>"
      },
      "八正道：正命": {
        "text": "八正道：正命",
        "html": "<ruby>八正道<rt>はっしょうどう</rt></ruby>：<ruby>正命<rt>しょうみょう</rt></ruby>"
      },
      "八正道：正方便": {
        "text": "八正道：正方便",
        "html": "<ruby>八正道<rt>はっしょうどう</rt></ruby>：<ruby>正方便<rt>しょうほうべん</rt></ruby>"
      },
      "八正道：正念": {
        "text": "八正道：正念",
        "html": "<ruby>八正道<rt>はっしょうどう</rt></ruby>：<ruby>正念<rt>しょうねん</rt></ruby>"
      },
      "八正道：正定": {
        "text": "八正道：正定",
        "html": "<ruby>八正道<rt>はっしょうどう</rt></ruby>：<ruby>正定<rt>しょうじょう</rt></ruby>"
      },
      "等捨": {
        "text": "捨",
        "html": "<ruby>捨<rt>しゃ</rt></ruby>"
      },
      "DANGER": {
        "text": "危険",
        "html": "<ruby>危険<rt>きけん</rt></ruby>"
      },
      "TOXIC": {
        "text": "有毒",
        "html": "<ruby>有毒<rt>ゆうどく</rt></ruby>"
      },
      "DANGER\nTOXIC": {
        "text": "危険\n有毒",
        "html": "<ruby>危険<rt>きけん</rt></ruby><br><ruby>有毒<rt>ゆうどく</rt></ruby>"
      },
      "禁止砍伐": {
        "text": "伐採禁止",
        "html": "<ruby>伐採禁止<rt>ばっさいきんし</rt></ruby>"
      },
      "希有諸人民，能度於彼岸，": {
        "text": "彼ら、人として彼岸に至る者たち⸺人間たちにおいて、彼らは、僅かである。",
        "html": "彼ら、人として彼岸に至る者たち⸺人間たちにおいて、彼らは、僅かである。"
      },
      "一切諸世間，徘徊遊此岸。": {
        "text": "そこで、この、他の人々は、まさしく、岸辺を走り回っている（迷いの世界を輪廻している）。",
        "html": "そこで、この、他の人々は、まさしく、岸辺を走り回っている（迷いの世界を輪廻している）。"
      },
      "於此正法律，能善隨順者，": {
        "text": "しかしながら、彼ら、まさに、正しく告げ知らされた法（教え）において、法（教え）に従い転じ行く者たち⸺",
        "html": "しかしながら、彼ら、まさに、正しく告げ知らされた法（教え）において、法（教え）に従い転じ行く者たち⸺"
      },
      "斯等能度彼，生死難度岸。": {
        "text": "彼らは、人として、極めて超え難い死魔の領域を〔超え渡って〕、彼岸に至り行くであろう。",
        "html": "彼らは、人として、極めて超え難い死魔の領域を〔超え渡って〕、彼岸に至り行くであろう。"
      },
      "《雜阿含經》第771經〈彼岸〉（節錄）": {
        "text": "相応部45.34（彼岸に至るものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第771経対応）",
        "html": "相応部45.34（彼岸に至るものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第771経対応）"
      }
    },
    "stringMap": {
      "八正道：正見": "八正道：正見",
      "十善業道：正見": "十善業道：正見",
      "八正道：正志": "八正道：正志",
      "十善業道：不貪，不瞋恚": "十善業道：不貪、不瞋恚",
      "十惡業：偷盜": "十悪業：盗み",
      "十惡業：殺生": "十悪業：殺生",
      "十惡業：妄語": "十悪業：妄語",
      "心不定": "心が落ち着かない",
      "八正道：正語": "八正道：正語",
      "十善業道：不妄語，不兩舌，": "十善業道：不妄語、不両舌、",
      "不惡口，不綺語": "不悪口、不綺語",
      "十善業道：不偷盜": "十善業道：不偸盗",
      "十善業道：不殺生": "十善業道：不殺生",
      "由戒生定": "戒から定が生まれる",
      "八正道：正業": "八正道：正業",
      "十善業道：不邪淫": "十善業道：不邪淫",
      "八正道：正命": "八正道：正命",
      "八正道：正方便": "八正道：正方便",
      "八正道：正念": "八正道：正念",
      "八正道：正定": "八正道：正定",
      "等捨": "捨",
      "DANGER": "危険",
      "TOXIC": "有毒",
      "DANGER\nTOXIC": "危険\n有毒",
      "禁止砍伐": "伐採禁止",
      "希有諸人民，能度於彼岸，": "彼ら、人として彼岸に至る者たち⸺人間たちにおいて、彼らは、僅かである。",
      "一切諸世間，徘徊遊此岸。": "そこで、この、他の人々は、まさしく、岸辺を走り回っている（迷いの世界を輪廻している）。",
      "於此正法律，能善隨順者，": "しかしながら、彼ら、まさに、正しく告げ知らされた法（教え）において、法（教え）に従い転じ行く者たち⸺",
      "斯等能度彼，生死難度岸。": "彼らは、人として、極めて超え難い死魔の領域を〔超え渡って〕、彼岸に至り行くであろう。",
      "《雜阿含經》第771經〈彼岸〉（節錄）": "相応部45.34（彼岸に至るものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第771経対応）",
      "八正道": "八正道",
      "十善業道與修習的關係": "十善業道・修行との関係",
      "正見": "正見",
      "不邪見": "邪見を離れる",
      "正志": "正志",
      "不貪欲、不瞋恚": "貪欲と瞋恚を離れる",
      "正語": "正語",
      "不妄語、不兩舌、不惡口、不綺語": "妄語・両舌・悪口・綺語を離れる",
      "正業": "正業",
      "不殺生、不偷盜、不邪淫": "殺生・盗み・邪淫を離れる",
      "正命": "正命",
      "如法謀生，落實身、口、意的善行": "道理にかなう生計を立て、身体・言葉・心の善い行いを実践する",
      "正方便、正念、正定": "正方便・正念・正定",
      "支持善行與解脫的修習；非額外三項十善": "善い行いと解脱を支える修行。十善に三項を加えるものではない",
      "十善是身三、口四、意三的善行。這份對照說明彼此關聯，八正道與十善並非逐項等同。": "十善とは、身体の三つ、言葉の四つ、心の三つの善い行いです。この表は両者の関係を示したもので、八正道と十善が一項ずつ同じものという意味ではありません。"
    },
    "rubyLabels": {
      "八正道：正見": "<ruby>八正道<rt>はっしょうどう</rt></ruby>：<ruby>正見<rt>しょうけん</rt></ruby>",
      "十善業道：正見": "<ruby>十善業道<rt>じゅうぜんごうどう</rt></ruby>：<ruby>正見<rt>しょうけん</rt></ruby>",
      "八正道：正志": "<ruby>八正道<rt>はっしょうどう</rt></ruby>：<ruby>正志<rt>しょうし</rt></ruby>",
      "十善業道：不貪，不瞋恚": "<ruby>十善業道<rt>じゅうぜんごうどう</rt></ruby>：<ruby>不貪<rt>ふとん</rt></ruby>、<ruby>不瞋恚<rt>ふしんに</rt></ruby>",
      "十惡業：偷盜": "<ruby>十悪業<rt>じゅうあくごう</rt></ruby>：<ruby>盗み<rt>ぬすみ</rt></ruby>",
      "十惡業：殺生": "<ruby>十悪業<rt>じゅうあくごう</rt></ruby>：<ruby>殺生<rt>せっしょう</rt></ruby>",
      "十惡業：妄語": "<ruby>十悪業<rt>じゅうあくごう</rt></ruby>：<ruby>妄語<rt>もうご</rt></ruby>",
      "心不定": "<ruby>心<rt>こころ</rt></ruby>が<ruby>落ち着かない<rt>おちつかない</rt></ruby>",
      "八正道：正語": "<ruby>八正道<rt>はっしょうどう</rt></ruby>：<ruby>正語<rt>しょうご</rt></ruby>",
      "十善業道：不妄語，不兩舌，": "<ruby>十善業道<rt>じゅうぜんごうどう</rt></ruby>：<ruby>不妄語<rt>ふもうご</rt></ruby>、<ruby>不両舌<rt>ふりょうぜつ</rt></ruby>、",
      "不惡口，不綺語": "<ruby>不悪口<rt>ふあっく</rt></ruby>、<ruby>不綺語<rt>ふきご</rt></ruby>",
      "十善業道：不偷盜": "<ruby>十善業道<rt>じゅうぜんごうどう</rt></ruby>：<ruby>不偸盗<rt>ふちゅうとう</rt></ruby>",
      "十善業道：不殺生": "<ruby>十善業道<rt>じゅうぜんごうどう</rt></ruby>：<ruby>不殺生<rt>ふせっしょう</rt></ruby>",
      "由戒生定": "<ruby>戒<rt>かい</rt></ruby>から<ruby>定<rt>じょう</rt></ruby>が生まれる",
      "八正道：正業": "<ruby>八正道<rt>はっしょうどう</rt></ruby>：<ruby>正業<rt>しょうごう</rt></ruby>",
      "十善業道：不邪淫": "<ruby>十善業道<rt>じゅうぜんごうどう</rt></ruby>：<ruby>不邪淫<rt>ふじゃいん</rt></ruby>",
      "八正道：正命": "<ruby>八正道<rt>はっしょうどう</rt></ruby>：<ruby>正命<rt>しょうみょう</rt></ruby>",
      "八正道：正方便": "<ruby>八正道<rt>はっしょうどう</rt></ruby>：<ruby>正方便<rt>しょうほうべん</rt></ruby>",
      "八正道：正念": "<ruby>八正道<rt>はっしょうどう</rt></ruby>：<ruby>正念<rt>しょうねん</rt></ruby>",
      "八正道：正定": "<ruby>八正道<rt>はっしょうどう</rt></ruby>：<ruby>正定<rt>しょうじょう</rt></ruby>",
      "等捨": "<ruby>捨<rt>しゃ</rt></ruby>",
      "DANGER": "<ruby>危険<rt>きけん</rt></ruby>",
      "TOXIC": "<ruby>有毒<rt>ゆうどく</rt></ruby>",
      "DANGER\nTOXIC": "<ruby>危険<rt>きけん</rt></ruby><br><ruby>有毒<rt>ゆうどく</rt></ruby>",
      "禁止砍伐": "<ruby>伐採禁止<rt>ばっさいきんし</rt></ruby>",
      "希有諸人民，能度於彼岸，": "彼ら、人として彼岸に至る者たち⸺人間たちにおいて、彼らは、僅かである。",
      "一切諸世間，徘徊遊此岸。": "そこで、この、他の人々は、まさしく、岸辺を走り回っている（迷いの世界を輪廻している）。",
      "於此正法律，能善隨順者，": "しかしながら、彼ら、まさに、正しく告げ知らされた法（教え）において、法（教え）に従い転じ行く者たち⸺",
      "斯等能度彼，生死難度岸。": "彼らは、人として、極めて超え難い死魔の領域を〔超え渡って〕、彼岸に至り行くであろう。",
      "《雜阿含經》第771經〈彼岸〉（節錄）": "相応部45.34（彼岸に至るものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第771経対応）"
    },
    "summary": {
      "headers": [
        "八正道",
        "十善業道・修行との関係"
      ],
      "rows": [
        [
          "正見",
          "邪見を離れる"
        ],
        [
          "正志",
          "貪欲と瞋恚を離れる"
        ],
        [
          "正語",
          "妄語・両舌・悪口・綺語を離れる"
        ],
        [
          "正業",
          "殺生・盗み・邪淫を離れる"
        ],
        [
          "正命",
          "道理にかなう生計を立て、身体・言葉・心の善い行いを実践する"
        ],
        [
          "正方便・正念・正定",
          "善い行いと解脱を支える修行。十善に三項を加えるものではない"
        ]
      ],
      "explanation": "十善とは、身体の三つ、言葉の四つ、心の三つの善い行いです。この表は両者の関係を示したもので、八正道と十善が一項ずつ同じものという意味ではありません。"
    },
    "shoreVerse": {
      "heading": "捨",
      "lines": [
        "彼ら、人として彼岸に至る者たち⸺人間たちにおいて、彼らは、僅かである。",
        "そこで、この、他の人々は、まさしく、岸辺を走り回っている（迷いの世界を輪廻している）。",
        "しかしながら、彼ら、まさに、正しく告げ知らされた法（教え）において、法（教え）に従い転じ行く者たち⸺",
        "彼らは、人として、極めて超え難い死魔の領域を〔超え渡って〕、彼岸に至り行くであろう。"
      ],
      "citation": "相応部45.34（彼岸に至るものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第771経対応）",
      "source": "https://suttacentral.net/sn45.34/jpn/kansai",
      "quoteId": "shore-verse",
      "text": "彼ら、人として彼岸に至る者たち⸺人間たちにおいて、彼らは、僅かである。そこで、この、他の人々は、まさしく、岸辺を走り回っている（迷いの世界を輪廻している）。\nしかしながら、彼ら、まさに、正しく告げ知らされた法（教え）において、法（教え）に従い転じ行く者たち⸺彼らは、人として、極めて超え難い死魔の領域を〔超え渡って〕、彼岸に至り行くであろう。",
      "attribution": {
        "translator": "関西パーリ語実習会",
        "provider": "SuttaCentral",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/"
      }
    },
    "ui": {
      "docTitle": "八正道と十善業道｜SutraZen 絵本リーダー",
      "h1": "八正道と十善業道 絵本リーダー",
      "backPortrait": "‹ 八正道と十善業道ガイド",
      "backLandscape": "‹ 解説へ",
      "brand": "SutraZen · 仏法絵本",
      "prev": "前へ",
      "next": "次へ",
      "contents": "目次 ▾",
      "scenePrefix": "第{n}幕 · {title}",
      "pagePos": "{i} / {n} 頁",
      "openVerse": "本頁の経文",
      "close": "閉じる",
      "sourceLink": "原典・出典を見る",
      "readOriginal": "原典を読む",
      "backMap": "修行マップへ",
      "hint": "左右にスワイプするか、矢印キーでページをめくれます。",
      "summaryAria": "八正道と十善業道のまとめ",
      "overlayAria": "絵の中のことば",
      "navigationAria": "絵本のページ送り",
      "selectAria": "場面を選ぶ",
      "imageAlt": "{title}：原画に基づく絵本イラスト。",
      "verseAria": "本頁の経文。スクロールして読めます。",
      "panelNames": {
        "tl": "左上のコマ",
        "tr": "右上のコマ",
        "bl": "左下のコマ",
        "br": "右下のコマ"
      },
      "focusPrefix": "、現在のコマ：",
      "originalSuffix": "、原画イラスト",
      "hideSubtitles": "字幕を隠す",
      "showSubtitles": "字幕を表示",
      "restart": "最初から読む",
      "noscript": "JavaScriptを有効にするとページをめくれます。",
      "watchOriginal": "オリジナル動画を見る"
    },
    "editorialNote": [
      "この絵本は、『雑阿含経』第784経を中心に、関連する経典を参照して制作しました。",
      "仏教の教えに親しんでいただけるよう、絵と言葉を使い、経典の意味をわかりやすく伝えています。",
      "絵本の説明は簡略で、原典の深い意味をすべて表すことはできません。解釈するときは、原典の経文をよりどころにしてください。",
      "SuttaCentralの関西パーリ語実習会訳と、東京大学SAT大正新脩大蔵経も参照し、ブッダの智慧と慈悲をじっくり味わっていただければ幸いです。",
      "この絵本が、皆さんにとって経蔵へ歩み入るきっかけとなりますように。"
    ],
    "sources": [
      {
        "uid": "sn45.1",
        "path": "html_text/jpn/pli/sutta/sn/sn45/sn45.1.html",
        "rawUrl": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn45/sn45.1.html",
        "commit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "2ff0a640bf2daa3fc2719a23d6b98d8ab3a675fd8b3debecca5aa6cbc793d475",
        "bytes": 4430,
        "source": "https://suttacentral.net/sn45.1/jpn/kansai",
        "translator": "関西パーリ語実習会",
        "provider": "SuttaCentral",
        "license": "CC BY-NC-ND 3.0",
        "gitBlobSha1": "d87def45a2cde3db4b6d2ce2af28c02df77d97c1",
        "title": "45.1. 無明の経",
        "quoteIds": [
          "knowledge-and-conscience"
        ],
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "quotePolicy": "Exact unchanged excerpts; source punctuation and ellipses preserved. Line wrapping is presentation only."
      },
      {
        "uid": "sn45.2",
        "path": "html_text/jpn/pli/sutta/sn/sn45/sn45.2.html",
        "rawUrl": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn45/sn45.2.html",
        "commit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "cdf4ac06e444777b836d4e99a1a67060925303e4c0a9be4818a6d6cf0b3112e2",
        "bytes": 5412,
        "source": "https://suttacentral.net/sn45.2/jpn/kansai",
        "translator": "関西パーリ語実習会",
        "provider": "SuttaCentral",
        "license": "CC BY-NC-ND 3.0",
        "gitBlobSha1": "8246c19ecceefd8e42ff034f8361acd0f5036258",
        "title": "45.2. 半分の経",
        "quoteIds": [],
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "quotePolicy": "Exact unchanged excerpts; source punctuation and ellipses preserved. Line wrapping is presentation only."
      },
      {
        "uid": "sn45.4",
        "path": "html_text/jpn/pli/sutta/sn/sn45/sn45.4.html",
        "rawUrl": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn45/sn45.4.html",
        "commit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "d7dc23f5298f1faff56b3f4fecc1f6b0c8ccc2c57d98c172e70e2869d726e166",
        "bytes": 7815,
        "source": "https://suttacentral.net/sn45.4/jpn/kansai",
        "translator": "関西パーリ語実習会",
        "provider": "SuttaCentral",
        "license": "CC BY-NC-ND 3.0",
        "gitBlobSha1": "1b569f54be8985c81b9e2e2e7760de91d179fe50",
        "title": "45.4. ジャーヌッソーニ婆羅門の経",
        "quoteIds": [],
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "quotePolicy": "Exact unchanged excerpts; source punctuation and ellipses preserved. Line wrapping is presentation only."
      },
      {
        "uid": "sn45.8",
        "path": "html_text/jpn/pli/sutta/sn/sn45/sn45.8.html",
        "rawUrl": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn45/sn45.8.html",
        "commit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "2b7cd81e707dae710869af0e97340d9ccaf413a21fc2f6876f3e030bf3d682f1",
        "bytes": 9121,
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "translator": "関西パーリ語実習会",
        "provider": "SuttaCentral",
        "license": "CC BY-NC-ND 3.0",
        "gitBlobSha1": "54820dda4bc577325beed34018131d6fba176ad3",
        "title": "45.8. 区分の経",
        "quoteIds": [
          "right-intention",
          "right-speech",
          "right-livelihood",
          "right-effort-definition",
          "careful-attention",
          "mindfulness-definition",
          "immersion-definition"
        ],
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "quotePolicy": "Exact unchanged excerpts; source punctuation and ellipses preserved. Line wrapping is presentation only."
      },
      {
        "uid": "mn117",
        "path": "html_text/jpn/pli/sutta/mn/mn117.html",
        "rawUrl": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn117.html",
        "commit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "7adb5ad086b9ed07606377646131d4c6062f783dfcc8ae17d894369af7080151",
        "bytes": 28462,
        "source": "https://suttacentral.net/mn117/jpn/kansai",
        "translator": "関西パーリ語実習会",
        "provider": "SuttaCentral",
        "license": "CC BY-NC-ND 3.0",
        "gitBlobSha1": "4063916d142d4c39edf6f4de1bfedef60616bbee",
        "title": "117. 大いなる四十なるものの経",
        "quoteIds": [
          "worldly-right-view",
          "noble-right-view",
          "right-action"
        ],
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "quotePolicy": "Exact unchanged excerpts; source punctuation and ellipses preserved. Line wrapping is presentation only."
      },
      {
        "uid": "sn35.235",
        "path": "html_text/jpn/pli/sutta/sn/sn35/sn35.235.html",
        "rawUrl": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn35/sn35.235.html",
        "commit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "35ba951d4f9908f50166620e8b7139a63bdb0d19c3f1bf5d79c7a6bc560b0c8f",
        "bytes": 12055,
        "source": "https://suttacentral.net/sn35.235/jpn/kansai",
        "translator": "関西パーリ語実習会",
        "provider": "SuttaCentral",
        "license": "CC BY-NC-ND 3.0",
        "gitBlobSha1": "f29b6b9b56d2722327a3088eb744ea4571783b73",
        "title": "35.235. 燃え盛るものの教相の経",
        "quoteIds": [
          "burning-iron"
        ],
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "quotePolicy": "Exact unchanged excerpts; source punctuation and ellipses preserved. Line wrapping is presentation only."
      },
      {
        "uid": "an10.1",
        "path": "html_text/jpn/pli/sutta/an/an10/an10.1.html",
        "rawUrl": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an10/an10.1.html",
        "commit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "dd63d22f8b450618c60009c0fb08230ecc3f310528e5d4989d09785f9c4a88d3",
        "bytes": 5989,
        "source": "https://suttacentral.net/an10.1/jpn/kansai",
        "translator": "関西パーリ語実習会",
        "provider": "SuttaCentral",
        "license": "CC BY-NC-ND 3.0",
        "gitBlobSha1": "ad85093da698cce7f84a020a9d501558eb58299a",
        "title": "10.1. 「何を義として」の経",
        "quoteIds": [],
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "quotePolicy": "Exact unchanged excerpts; source punctuation and ellipses preserved. Line wrapping is presentation only."
      },
      {
        "uid": "an11.1",
        "path": "html_text/jpn/pli/sutta/an/an11/an11.1.html",
        "rawUrl": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an11/an11.1.html",
        "commit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "62758e3efff16b6706a561f034c1e5f2ad693b2f046c7438155e243980b37004",
        "bytes": 6334,
        "source": "https://suttacentral.net/an11.1/jpn/kansai",
        "translator": "関西パーリ語実習会",
        "provider": "SuttaCentral",
        "license": "CC BY-NC-ND 3.0",
        "gitBlobSha1": "b02752d195ad2fab217f316768ae1d9f99e82db3",
        "title": "11.1. 「何を義として」の経",
        "quoteIds": [
          "virtue-to-immersion",
          "immersion-to-release"
        ],
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "quotePolicy": "Exact unchanged excerpts; source punctuation and ellipses preserved. Line wrapping is presentation only."
      },
      {
        "uid": "an3.65",
        "path": "html_text/jpn/pli/sutta/an/an3/an3.65.html",
        "rawUrl": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an3/an3.65.html",
        "commit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "88f044bf666ba32598cf14163ef7603ef85c6abf7d7adc72d41bf88e9744b0c9",
        "bytes": 28449,
        "source": "https://suttacentral.net/an3.65/jpn/kansai",
        "translator": "関西パーリ語実習会",
        "provider": "SuttaCentral",
        "license": "CC BY-NC-ND 3.0",
        "gitBlobSha1": "4e6652fadd059b5edbaa308c217448a27fc401df",
        "title": "3.65. ケーサムッタの者たちの経",
        "quoteIds": [
          "four-assurances"
        ],
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "quotePolicy": "Exact unchanged excerpts; source punctuation and ellipses preserved. Line wrapping is presentation only."
      },
      {
        "uid": "an10.176",
        "path": "html_text/jpn/pli/sutta/an/an10/an10.176.html",
        "rawUrl": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an10/an10.176.html",
        "commit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "38627f5bbd0186f0b0599d20c1cbc601e3ee0733a78d6267e0d10054ba4afa04",
        "bytes": 27637,
        "source": "https://suttacentral.net/an10.176/jpn/kansai",
        "translator": "関西パーリ語実習会",
        "provider": "SuttaCentral",
        "license": "CC BY-NC-ND 3.0",
        "gitBlobSha1": "035b08a09b7038a8223980c5c50f4fae82dd6319",
        "title": "10.176. チュンダの経",
        "quoteIds": [
          "four-speech-practices",
          "life-and-property"
        ],
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "quotePolicy": "Exact unchanged excerpts; source punctuation and ellipses preserved. Line wrapping is presentation only."
      },
      {
        "uid": "mn22",
        "path": "html_text/jpn/pli/sutta/mn/mn22.html",
        "rawUrl": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn22.html",
        "commit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "3d625851076d689e9d61fad2d5813426fffb5f3bdc66d5f1af7c6acd4da67c96",
        "bytes": 73236,
        "source": "https://suttacentral.net/mn22/jpn/kansai",
        "translator": "関西パーリ語実習会",
        "provider": "SuttaCentral",
        "license": "CC BY-NC-ND 3.0",
        "gitBlobSha1": "ac55599e97d28e022cbb092df3374959ae9a2e97",
        "title": "22. 蛇の喩えの経",
        "quoteIds": [
          "raft"
        ],
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "quotePolicy": "Exact unchanged excerpts; source punctuation and ellipses preserved. Line wrapping is presentation only."
      },
      {
        "uid": "sn45.34",
        "path": "html_text/jpn/pli/sutta/sn/sn45/sn45.34.html",
        "rawUrl": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn45/sn45.34.html",
        "commit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "e752e280b96e88d4c20333617f97e172dbcc9cac8a505ddd9e124e648888ea65",
        "bytes": 3696,
        "source": "https://suttacentral.net/sn45.34/jpn/kansai",
        "translator": "関西パーリ語実習会",
        "provider": "SuttaCentral",
        "license": "CC BY-NC-ND 3.0",
        "gitBlobSha1": "02722e07dd6ce745015d13dacaa139a2b5eb5efc",
        "title": "45.34. 彼岸に至るものの経",
        "quoteIds": [
          "shore-verse"
        ],
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "quotePolicy": "Exact unchanged excerpts; source punctuation and ellipses preserved. Line wrapping is presentation only."
      },
      {
        "uid": "sn45.21",
        "path": "html_text/jpn/pli/sutta/sn/sn45/sn45.21.html",
        "rawUrl": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn45/sn45.21.html",
        "commit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "757c90918d2b6cb8101967cda2f036cf3ebea44365e8953972a41d3d65b20e52",
        "bytes": 1906,
        "source": "https://suttacentral.net/sn45.21/jpn/kansai",
        "translator": "関西パーリ語実習会",
        "provider": "SuttaCentral",
        "license": "CC BY-NC-ND 3.0",
        "gitBlobSha1": "1a04299dddfb9106192ee79cc17e16fc7d35d7bd",
        "title": "45.21. 誤った〔道〕たることの経",
        "quoteIds": [],
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "quotePolicy": "Exact unchanged excerpts; source punctuation and ellipses preserved. Line wrapping is presentation only."
      },
      {
        "uid": "sn45.55",
        "path": "html_text/jpn/pli/sutta/sn/sn45/sn45.55.html",
        "rawUrl": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn45/sn45.55.html",
        "commit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "70f9eba95a6378b2c568656f88d1ba23ad1af4c71724eaa4e7655c7d83705b75",
        "bytes": 2468,
        "source": "https://suttacentral.net/sn45.55/jpn/kansai",
        "translator": "関西パーリ語実習会",
        "provider": "SuttaCentral",
        "license": "CC BY-NC-ND 3.0",
        "gitBlobSha1": "407857a9c245012fdc10fe7740f41d936fe25685",
        "title": "45.55. 根源のままに意を為すことの経",
        "quoteIds": [
          "dawn-right-view"
        ],
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "quotePolicy": "Exact unchanged excerpts; source punctuation and ellipses preserved. Line wrapping is presentation only."
      },
      {
        "uid": "an10.111",
        "path": "html_text/jpn/pli/sutta/an/an10/an10.111.html",
        "rawUrl": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an10/an10.111.html",
        "commit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "978ddc361705886b02f046b241e46cfae5619a5c186afc92872103fc4a7fd03c",
        "bytes": 3211,
        "source": "https://suttacentral.net/an10.111/jpn/kansai",
        "translator": "関西パーリ語実習会",
        "provider": "SuttaCentral",
        "license": "CC BY-NC-ND 3.0",
        "gitBlobSha1": "36629da3d13447176ddd41f1d3833c815e8fb526",
        "title": "10.111. 第一の〔もはや〕学ぶことなきものの経",
        "quoteIds": [],
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "quotePolicy": "Exact unchanged excerpts; source punctuation and ellipses preserved. Line wrapping is presentation only."
      },
      {
        "uid": "sn45.76",
        "path": "html_text/jpn/pli/sutta/sn/sn45/sn45.76.html",
        "rawUrl": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn45/sn45.76.html",
        "commit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "79c63a88e00b8b32b3b7afb9a03f7aaf84930c076c2480ecad7e69c4191b4e30",
        "bytes": 2652,
        "source": "https://suttacentral.net/sn45.76/jpn/kansai",
        "translator": "関西パーリ語実習会",
        "provider": "SuttaCentral",
        "license": "CC BY-NC-ND 3.0",
        "gitBlobSha1": "56ec59aac88538b07864c4cde687ce6e2bef1d87",
        "title": "45.76. 根源のままに意を為すことの経",
        "quoteIds": [],
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "quotePolicy": "Exact unchanged excerpts; source punctuation and ellipses preserved. Line wrapping is presentation only."
      },
      {
        "uid": "sn45.83",
        "path": "html_text/jpn/pli/sutta/sn/sn45/sn45.83.html",
        "rawUrl": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn45/sn45.83.html",
        "commit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "7107e2904e9190843fff06f8a47d432cc355eb90d5995abcc3b11aad9f500d50",
        "bytes": 2084,
        "source": "https://suttacentral.net/sn45.83/jpn/kansai",
        "translator": "関西パーリ語実習会",
        "provider": "SuttaCentral",
        "license": "CC BY-NC-ND 3.0",
        "gitBlobSha1": "d378faa2b3bd6ae12301d3f6c5e74aaad97187bd",
        "title": "45.83. 根源のままに意を為すことの経",
        "quoteIds": [],
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "quotePolicy": "Exact unchanged excerpts; source punctuation and ellipses preserved. Line wrapping is presentation only."
      },
      {
        "repository": "https://github.com/cbeta-org/xml-p5",
        "commit": "7a838f655fbcc8232caccf9c155857e658452779",
        "path": "T/T02/T02n0099.xml",
        "rawUrl": "https://raw.githubusercontent.com/cbeta-org/xml-p5/7a838f655fbcc8232caccf9c155857e658452779/T/T02/T02n0099.xml",
        "sha256": "f3feac589d7714d819c78934b674e232a7a0bbe55d35dc4ea337487cb862019e",
        "bytes": 6350734,
        "note": "SAT network access blocked with proxy CONNECT403. Authoritative CBETA Taisho XML verifies original Chinese text and Taisho locators; SAT citation links are untested online.",
        "uid": "T02n0099",
        "provider": "CBETA／東京大学SAT大正新脩大蔵経",
        "displayURL": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "quoteIds": [
          "two-kinds-of-effort",
          "two-kinds-of-mindfulness"
        ],
        "sections": [
          {
            "uid": "sa748",
            "reference": "T02n0099",
            "firstLine": "0198b06",
            "lastLine": "0198b13",
            "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/"
          },
          {
            "uid": "sa749",
            "reference": "T02n0099",
            "firstLine": "0198b15",
            "lastLine": "0198b25",
            "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/"
          },
          {
            "uid": "sa771",
            "reference": "T02n0099",
            "firstLine": "0201a26",
            "lastLine": "0201b10",
            "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/"
          },
          {
            "uid": "sa777",
            "reference": "T02n0099",
            "firstLine": "0201c10",
            "lastLine": "0201c28",
            "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/"
          },
          {
            "uid": "sa784",
            "reference": "T02n0099",
            "firstLine": "0203a02",
            "lastLine": "0203a18",
            "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/"
          },
          {
            "uid": "sa785",
            "reference": "T02n0099",
            "firstLine": "0203a20",
            "lastLine": "0204a15",
            "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/"
          }
        ],
        "quotePolicy": "Exact Chinese canonical text. Explicitly labelled 漢文原典; no invented Japanese scripture translation."
      }
    ],
    "quotes": {
      "dawn-right-view": {
        "id": "dawn-right-view",
        "uid": "sn45.55",
        "segments": [
          {
            "paragraphIndex": 0,
            "start": 0,
            "end": 149,
            "text": "「比丘たちよ、昇りつつある太陽には、これが先行となり、これが前兆となります。すなわち、この、日の出です。比丘たちよ、まさしく、このように、まさに、比丘にとって、聖なる八つの支分ある道の生起には、これが先行となり、これが前兆となります。すなわち、この、根源のままに意を為すこと（如理作意）の成就です。"
          }
        ],
        "body": "「比丘たちよ、昇りつつある太陽には、これが先行となり、これが前兆となります。すなわち、この、日の出です。比丘たちよ、まさしく、このように、まさに、比丘にとって、聖なる八つの支分ある道の生起には、これが先行となり、これが前兆となります。すなわち、この、根源のままに意を為すこと（如理作意）の成就です。",
        "sourceLabel": "相応部45.55（根源のままに意を為すことの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第748経（漢訳は正見、下記は如理作意）と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.55/jpn/kansai",
        "relation": "related",
        "originalReference": "漢訳『雑阿含経』第748経（漢訳は正見、下記は如理作意）",
        "verbatim": true,
        "sha256": "507b1fdae1874536ef6b97e80a2308149d7a8dc57583be2cb4a5d31c6fe1cf3c",
        "sourceSha256": "70f9eba95a6378b2c568656f88d1ba23ad1af4c71724eaa4e7655c7d83705b75",
        "formatting": "Source characters unchanged. Newlines join separate contiguous excerpts; source ellipses remain unexpanded.",
        "note": "SA748とSN45.55は類似経です。SN45.55は如理作意を八正道の前兆とし、SA748の正見と苦の終わりという文言とは異なります。漢文原典はSATと固定CBETA本文から参照できます。"
      },
      "worldly-right-view": {
        "id": "worldly-right-view",
        "uid": "mn117",
        "segments": [
          {
            "paragraphIndex": 3,
            "start": 169,
            "end": 500,
            "text": "比丘たちよ、では、どのようなものが、煩悩を有し、功徳を分有し、〔生存の〕依り所あるものを報いとする、正しい見解なのですか。『布施された〔施物の果〕は存在する』『祭祀された〔供物の果〕は存在する』『捧げられたもの〔の果〕は存在する』『諸々の善く為され悪しく為された行為の果たる報いは存在する』『この世は存在する』『他の世は存在する』『母は存在する』『父は存在する』『化生の有情たちは存在する』『すなわち、そして、この世を、さらに、他の世を、自ら、証知して、実証して、〔他者に〕知らせる、世における正しい至達者にして正しい実践者たる沙門や婆羅門たちは存在する』とは、比丘たちよ、これは、煩悩を有し、功徳を分有し、〔生存の〕依り所あるものを報いとする、正しい見解です。"
          }
        ],
        "body": "比丘たちよ、では、どのようなものが、煩悩を有し、功徳を分有し、〔生存の〕依り所あるものを報いとする、正しい見解なのですか。『布施された〔施物の果〕は存在する』『祭祀された〔供物の果〕は存在する』『捧げられたもの〔の果〕は存在する』『諸々の善く為され悪しく為された行為の果たる報いは存在する』『この世は存在する』『他の世は存在する』『母は存在する』『父は存在する』『化生の有情たちは存在する』『すなわち、そして、この世を、さらに、他の世を、自ら、証知して、実証して、〔他者に〕知らせる、世における正しい至達者にして正しい実践者たる沙門や婆羅門たちは存在する』とは、比丘たちよ、これは、煩悩を有し、功徳を分有し、〔生存の〕依り所あるものを報いとする、正しい見解です。",
        "sourceLabel": "中部117（大いなる四十なるものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正見と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/mn117/jpn/kansai",
        "relation": "related",
        "originalReference": "漢訳『雑阿含経』第784経の正見",
        "verbatim": true,
        "sha256": "8fea920f1338597197ba7c4af49fe29405c778ee1229be497cb86079df2778ba",
        "sourceSha256": "7adb5ad086b9ed07606377646131d4c6062f783dfcc8ae17d894369af7080151",
        "formatting": "Source characters unchanged. Newlines join separate contiguous excerpts; source ellipses remain unexpanded.",
        "note": "SA784の直接の並行経SN45.21は道支の定義を省略します。ここではMN117の世俗の正見を比較引用し、漢訳の阿羅漢・不受後有という結びを補いません。"
      },
      "noble-right-view": {
        "id": "noble-right-view",
        "uid": "mn117",
        "segments": [
          {
            "paragraphIndex": 4,
            "start": 0,
            "end": 241,
            "text": "比丘たちよ、では、どのようなものが、聖なるものにして、煩悩なく、世〔俗〕を超えるものであり、道の支分たる、正しい見解なのですか。比丘たちよ、すなわち、まさに、聖なる心の者であり、煩悩なき心の者である、聖なる道を保有する者の、聖なる道を修めている者の、智慧、智慧の機能（慧根）、智慧の力（慧力）、法（真理）の判別という正覚の支分（択法覚支）、正しい見解という道の支分は、比丘たちよ、これは、聖なるものにして、煩悩なく、世〔俗〕を超えるものであり、道の支分たる、正しい見解と説かれます。"
          }
        ],
        "body": "比丘たちよ、では、どのようなものが、聖なるものにして、煩悩なく、世〔俗〕を超えるものであり、道の支分たる、正しい見解なのですか。比丘たちよ、すなわち、まさに、聖なる心の者であり、煩悩なき心の者である、聖なる道を保有する者の、聖なる道を修めている者の、智慧、智慧の機能（慧根）、智慧の力（慧力）、法（真理）の判別という正覚の支分（択法覚支）、正しい見解という道の支分は、比丘たちよ、これは、聖なるものにして、煩悩なく、世〔俗〕を超えるものであり、道の支分たる、正しい見解と説かれます。",
        "sourceLabel": "中部117（大いなる四十なるものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第785経と対照（類似経））",
        "source": "https://suttacentral.net/mn117/jpn/kansai",
        "relation": "resembling",
        "originalReference": "漢訳『雑阿含経』第785経",
        "verbatim": true,
        "sha256": "6a09918b646888682f5701cea55c7b2ada04a92f832658f26c74556b1d982521",
        "sourceSha256": "7adb5ad086b9ed07606377646131d4c6062f783dfcc8ae17d894369af7080151",
        "formatting": "Source characters unchanged. Newlines join separate contiguous excerpts; source ellipses remain unexpanded.",
        "note": "MN117は慧・慧根・慧力・択法覚支を挙げます。SA785の四聖諦を思惟するという句を付け加えません。"
      },
      "right-intention": {
        "id": "right-intention",
        "uid": "sn45.8",
        "segments": [
          {
            "paragraphIndex": 3,
            "start": 0,
            "end": 94,
            "text": "比丘たちよ、では、どのようなものが、正しい思惟なのですか。比丘たちよ、すなわち、まさに、離欲の思考であり、憎悪なき思考であり、悩害なき思考です。比丘たちよ、これは、正しい思惟と説かれます。"
          }
        ],
        "body": "比丘たちよ、では、どのようなものが、正しい思惟なのですか。比丘たちよ、すなわち、まさに、離欲の思考であり、憎悪なき思考であり、悩害なき思考です。比丘たちよ、これは、正しい思惟と説かれます。",
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正志と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "relation": "related",
        "originalReference": "漢訳『雑阿含経』第784経の正志",
        "verbatim": true,
        "sha256": "dea5d018ca08b0bb270f8b27e5bc9cc4d6b8548c1809578b28ab57b2d6879c24",
        "sourceSha256": "2b7cd81e707dae710869af0e97340d9ccaf413a21fc2f6876f3e030bf3d682f1",
        "formatting": "Source characters unchanged. Newlines join separate contiguous excerpts; source ellipses remain unexpanded."
      },
      "burning-iron": {
        "id": "burning-iron",
        "uid": "sn35.235",
        "segments": [
          {
            "paragraphIndex": 6,
            "start": 0,
            "end": 267,
            "text": "比丘たちよ、そこにおいて、有聞の聖なる弟子は、かくのごとく深慮します。『燃え盛り、灼熱し、光を有するものと成った、熱せられた鉄の箆で、眼の機能が擦り付けられたとして、とりあえず、そのままにしておけ。さあ、わたしは、これだけに意を為すのだ。かくのごとく、眼は、無常である。諸々の形態は、無常である。眼の識知〔作用〕は、無常である。眼の接触は、無常である。すなわち、また、この、眼の接触という縁あることから生起する、感受されたものであるなら、あるいは、安楽も、あるいは、苦痛も、あるいは、苦でもなく楽でもないものも、それもまた無常である。"
          }
        ],
        "body": "比丘たちよ、そこにおいて、有聞の聖なる弟子は、かくのごとく深慮します。『燃え盛り、灼熱し、光を有するものと成った、熱せられた鉄の箆で、眼の機能が擦り付けられたとして、とりあえず、そのままにしておけ。さあ、わたしは、これだけに意を為すのだ。かくのごとく、眼は、無常である。諸々の形態は、無常である。眼の識知〔作用〕は、無常である。眼の接触は、無常である。すなわち、また、この、眼の接触という縁あることから生起する、感受されたものであるなら、あるいは、安楽も、あるいは、苦痛も、あるいは、苦でもなく楽でもないものも、それもまた無常である。",
        "sourceLabel": "相応部35.235（燃え盛るものの教相の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第241経対応）",
        "source": "https://suttacentral.net/sn35.235/jpn/kansai",
        "relation": "parallel",
        "originalReference": "漢訳『雑阿含経』第241経",
        "verbatim": true,
        "sha256": "fdd59630fa4b610296ee7d656a591ba61dad55d2e6100f120b254d807c5921cc",
        "sourceSha256": "35ba951d4f9908f50166620e8b7139a63bdb0d19c3f1bf5d79c7a6bc560b0c8f",
        "formatting": "Source characters unchanged. Newlines join separate contiguous excerpts; source ellipses remain unexpanded.",
        "note": "SN35.235の眼は「鉄の箆」、耳は「鉄の杭」であり、漢訳の鉄槍と同一語ではありません。日本語訳を改変せず引用します。"
      },
      "virtue-to-immersion": {
        "id": "virtue-to-immersion",
        "uid": "an11.1",
        "segments": [
          {
            "paragraphIndex": 0,
            "start": 190,
            "end": 284,
            "text": "尊き方よ、諸々の善なる戒は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、諸々の善なる戒は、後悔なくあることを義（目的）とし、後悔なくあることを福利とします」と。"
          },
          {
            "paragraphIndex": 1,
            "start": 0,
            "end": 91,
            "text": "（３）「尊き方よ、また、後悔なくあることは、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、後悔なくあることは、歓喜を義（目的）とし、歓喜を福利とします」と。"
          },
          {
            "paragraphIndex": 2,
            "start": 0,
            "end": 79,
            "text": "（４）「尊き方よ、また、歓喜は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、歓喜は、喜悦を義（目的）とし、喜悦を福利とします」と。"
          },
          {
            "paragraphIndex": 3,
            "start": 0,
            "end": 79,
            "text": "（５）「尊き方よ、また、喜悦は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、喜悦は、静息を義（目的）とし、静息を福利とします」と。"
          },
          {
            "paragraphIndex": 4,
            "start": 0,
            "end": 79,
            "text": "（６）「尊き方よ、また、静息は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、静息は、安楽を義（目的）とし、安楽を福利とします」と。"
          },
          {
            "paragraphIndex": 5,
            "start": 0,
            "end": 79,
            "text": "（７）「尊き方よ、また、安楽は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、安楽は、禅定を義（目的）とし、禅定を福利とします」と。"
          },
          {
            "paragraphIndex": 6,
            "start": 0,
            "end": 93,
            "text": "（８）「尊き方よ、また、禅定は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、禅定は、事実のとおりの知見を義（目的）とし、事実のとおりの知見を福利とします」と。"
          }
        ],
        "body": "尊き方よ、諸々の善なる戒は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、諸々の善なる戒は、後悔なくあることを義（目的）とし、後悔なくあることを福利とします」と。\n（３）「尊き方よ、また、後悔なくあることは、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、後悔なくあることは、歓喜を義（目的）とし、歓喜を福利とします」と。\n（４）「尊き方よ、また、歓喜は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、歓喜は、喜悦を義（目的）とし、喜悦を福利とします」と。\n（５）「尊き方よ、また、喜悦は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、喜悦は、静息を義（目的）とし、静息を福利とします」と。\n（６）「尊き方よ、また、静息は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、静息は、安楽を義（目的）とし、安楽を福利とします」と。\n（７）「尊き方よ、また、安楽は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、安楽は、禅定を義（目的）とし、禅定を福利とします」と。\n（８）「尊き方よ、また、禅定は、何を義（目的）とし、何を福利とするのですか」と。「アーナンダよ、まさに、禅定は、事実のとおりの知見を義（目的）とし、事実のとおりの知見を福利とします」と。",
        "sourceLabel": "増支部11.1（「何を義として」の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第42経対応）",
        "source": "https://suttacentral.net/an11.1/jpn/kansai",
        "relation": "parallel",
        "originalReference": "漢訳『中阿含経』第42経",
        "verbatim": true,
        "sha256": "8c9b1d8dccfa31f365e6d044cebd4c6bb01afbb6a48a5354cb57786ff7ab548d",
        "sourceSha256": "62758e3efff16b6706a561f034c1e5f2ad693b2f046c7438155e243980b37004",
        "formatting": "Source characters unchanged. Newlines join separate contiguous excerpts; source ellipses remain unexpanded.",
        "note": "最初の問いの開き括弧がない形は、公式関西訳の本文どおりです。括弧や番号を補正していません。"
      },
      "knowledge-and-conscience": {
        "id": "knowledge-and-conscience",
        "uid": "sn45.1",
        "segments": [
          {
            "paragraphIndex": 2,
            "start": 0,
            "end": 312,
            "text": "比丘たちよ、しかしながら、まさに、明知を先行として、諸々の善なる法（性質）への入定あることから、まさしく、ただちに、恥〔の思い〕と〔良心の〕咎め（慚愧）があります。比丘たちよ、明知を具した知ある者には、正しい見解（正見）が発生します。正しい見解ある者には、正しい思惟（正思惟）が発生します。正しい思惟ある者には、正しい言葉（正語）が発生します。正しい言葉ある者には、正しい行業（正業）が発生します。正しい行業ある者には、正しい生き方（正命）が発生します。正しい生き方ある者には、正しい努力（正精進）が発生します。正しい努力ある者には、正しい気づき（正念）が発生します。正しい気づきある者には、正しい禅定（正定）が発生します。"
          }
        ],
        "body": "比丘たちよ、しかしながら、まさに、明知を先行として、諸々の善なる法（性質）への入定あることから、まさしく、ただちに、恥〔の思い〕と〔良心の〕咎め（慚愧）があります。比丘たちよ、明知を具した知ある者には、正しい見解（正見）が発生します。正しい見解ある者には、正しい思惟（正思惟）が発生します。正しい思惟ある者には、正しい言葉（正語）が発生します。正しい言葉ある者には、正しい行業（正業）が発生します。正しい行業ある者には、正しい生き方（正命）が発生します。正しい生き方ある者には、正しい努力（正精進）が発生します。正しい努力ある者には、正しい気づき（正念）が発生します。正しい気づきある者には、正しい禅定（正定）が発生します。",
        "sourceLabel": "相応部45.1（無明の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第749経対応）",
        "source": "https://suttacentral.net/sn45.1/jpn/kansai",
        "relation": "parallel",
        "originalReference": "漢訳『雑阿含経』第749経",
        "verbatim": true,
        "sha256": "82b50ad048045d23f5f04432fee303c29888f80b309fd779f0edb166661b352f",
        "sourceSha256": "2ff0a640bf2daa3fc2719a23d6b98d8ab3a675fd8b3debecca5aa6cbc793d475",
        "formatting": "Source characters unchanged. Newlines join separate contiguous excerpts; source ellipses remain unexpanded."
      },
      "right-speech": {
        "id": "right-speech",
        "uid": "sn45.8",
        "segments": [
          {
            "paragraphIndex": 4,
            "start": 0,
            "end": 151,
            "text": "比丘たちよ、では、どのようなものが、正しい言葉なのですか。比丘たちよ、すなわち、まさに、虚偽を説くことから離れている〔生き方〕であり、中傷の言葉から離れている〔生き方〕であり、粗暴な言葉から離れている〔生き方〕であり、雑駁な虚論から離れている〔生き方〕です。比丘たちよ、これは、正しい言葉と説かれます。"
          }
        ],
        "body": "比丘たちよ、では、どのようなものが、正しい言葉なのですか。比丘たちよ、すなわち、まさに、虚偽を説くことから離れている〔生き方〕であり、中傷の言葉から離れている〔生き方〕であり、粗暴な言葉から離れている〔生き方〕であり、雑駁な虚論から離れている〔生き方〕です。比丘たちよ、これは、正しい言葉と説かれます。",
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正語と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "relation": "related",
        "originalReference": "漢訳『雑阿含経』第784経の正語",
        "verbatim": true,
        "sha256": "51f1ce97d297d04e6e2c7d364fdcf515e644e63de32ad806636973ec9f0c1fc8",
        "sourceSha256": "2b7cd81e707dae710869af0e97340d9ccaf413a21fc2f6876f3e030bf3d682f1",
        "formatting": "Source characters unchanged. Newlines join separate contiguous excerpts; source ellipses remain unexpanded."
      },
      "four-speech-practices": {
        "id": "four-speech-practices",
        "uid": "an10.176",
        "segments": [
          {
            "paragraphIndex": 26,
            "start": 0,
            "end": 386,
            "text": "チュンダよ、では、どのように、四種類のものとして、言葉による清廉が有るのですか。チュンダよ、ここに、一部の者は、（４）虚偽を説くことを捨棄して、虚偽を説くことから離間した者として〔世に〕有ります。あるいは、集会に赴き、あるいは、衆に赴き、あるいは、親族の中に赴き、あるいは、組合の中に赴き、あるいは、王宮の中に赴き、〔証人として〕連れ出され、『さて、人士たる者よ、さあ、〔おまえが〕それを知るなら、それを説け』と、証言を尋ねられたなら、彼は、あるいは、知っていないなら、『知らない』と言い、あるいは、知っているなら、『知る』と言い、あるいは、見ていないなら、『見ない』と言い、あるいは、見ているなら、『見る』と言います。かくのごとく、あるいは、自己を因として、あるいは、他者を因として、あるいは、何らかの或る財貨を因として、正知しつつ虚偽を語る者として〔世に〕有りません。"
          },
          {
            "paragraphIndex": 27,
            "start": 0,
            "end": 261,
            "text": "（５）中傷の言葉を捨棄して、中傷の言葉から離間した者として〔世に〕有ります。こちらで聞いて〔そののち〕、こちらの者たちを分裂させるために、そちらで告知する者ではなく、あるいは、そちらで聞いて〔そののち〕、そちらの者たちを分裂させるために、こちらの者たちに告知する者ではなく、かくのごとく、あるいは、分裂した者たちを和解する者として、あるいは、融和している者たちに〔さらなる融和を〕付与する者として、和合を喜びとする者として、和合を喜ぶ者として、和合を愉悦とする者として、和合を作り為す言葉を語る者として、〔世に〕有ります。"
          },
          {
            "paragraphIndex": 28,
            "start": 0,
            "end": 133,
            "text": "（６）粗暴な言葉を捨棄して、粗暴な言葉から離間した者として〔世に〕有ります。すなわち、その言葉が、無欠で、耳に楽しく、愛すべきで、心臓に至り、上品で、多くの人々にとって愛らしく、多くの人々の意に適うものであるなら、そのような形態の言葉を語る者として〔世に〕有ります。"
          },
          {
            "paragraphIndex": 29,
            "start": 0,
            "end": 201,
            "text": "（７）雑駁な虚論を捨棄して、雑駁な虚論から離間した者として〔世に〕有ります。〔正しい〕時に説く者として、事実を説く者として、義（意味）を説く者として、法（教え）を説く者として、律を説く者として、安置する〔価値〕ある言葉を⸺〔正しい〕時に、理由を有し、結末がある、義（道理）を伴った〔言葉〕を⸺語る者として、〔世に〕有ります。チュンダよ、このように、まさに、四種類のものとして、言葉による清廉が有ります。"
          }
        ],
        "body": "チュンダよ、では、どのように、四種類のものとして、言葉による清廉が有るのですか。チュンダよ、ここに、一部の者は、（４）虚偽を説くことを捨棄して、虚偽を説くことから離間した者として〔世に〕有ります。あるいは、集会に赴き、あるいは、衆に赴き、あるいは、親族の中に赴き、あるいは、組合の中に赴き、あるいは、王宮の中に赴き、〔証人として〕連れ出され、『さて、人士たる者よ、さあ、〔おまえが〕それを知るなら、それを説け』と、証言を尋ねられたなら、彼は、あるいは、知っていないなら、『知らない』と言い、あるいは、知っているなら、『知る』と言い、あるいは、見ていないなら、『見ない』と言い、あるいは、見ているなら、『見る』と言います。かくのごとく、あるいは、自己を因として、あるいは、他者を因として、あるいは、何らかの或る財貨を因として、正知しつつ虚偽を語る者として〔世に〕有りません。\n（５）中傷の言葉を捨棄して、中傷の言葉から離間した者として〔世に〕有ります。こちらで聞いて〔そののち〕、こちらの者たちを分裂させるために、そちらで告知する者ではなく、あるいは、そちらで聞いて〔そののち〕、そちらの者たちを分裂させるために、こちらの者たちに告知する者ではなく、かくのごとく、あるいは、分裂した者たちを和解する者として、あるいは、融和している者たちに〔さらなる融和を〕付与する者として、和合を喜びとする者として、和合を喜ぶ者として、和合を愉悦とする者として、和合を作り為す言葉を語る者として、〔世に〕有ります。\n（６）粗暴な言葉を捨棄して、粗暴な言葉から離間した者として〔世に〕有ります。すなわち、その言葉が、無欠で、耳に楽しく、愛すべきで、心臓に至り、上品で、多くの人々にとって愛らしく、多くの人々の意に適うものであるなら、そのような形態の言葉を語る者として〔世に〕有ります。\n（７）雑駁な虚論を捨棄して、雑駁な虚論から離間した者として〔世に〕有ります。〔正しい〕時に説く者として、事実を説く者として、義（意味）を説く者として、法（教え）を説く者として、律を説く者として、安置する〔価値〕ある言葉を⸺〔正しい〕時に、理由を有し、結末がある、義（道理）を伴った〔言葉〕を⸺語る者として、〔世に〕有ります。チュンダよ、このように、まさに、四種類のものとして、言葉による清廉が有ります。",
        "sourceLabel": "増支部10.176（チュンダの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第1039経対応）",
        "source": "https://suttacentral.net/an10.176/jpn/kansai",
        "relation": "parallel",
        "originalReference": "漢訳『雑阿含経』第1039経",
        "verbatim": true,
        "sha256": "9e6dcb0f70c1f9df95e3a050f3ff2d1ba66e196f3710f24c9fa20393c855eb24",
        "sourceSha256": "38627f5bbd0186f0b0599d20c1cbc601e3ee0733a78d6267e0d10054ba4afa04",
        "formatting": "Source characters unchanged. Newlines join separate contiguous excerpts; source ellipses remain unexpanded."
      },
      "life-and-property": {
        "id": "life-and-property",
        "uid": "an10.176",
        "segments": [
          {
            "paragraphIndex": 23,
            "start": 0,
            "end": 188,
            "text": "チュンダよ、では、どのように、三種類のものとして、身体による清廉が有るのですか。チュンダよ、ここに、一部の者は、（１）命あるものを殺すことを捨棄して、命あるものを殺すことから離間した者として〔世に〕有ります。棒を置いた者として、刃を置いた者として、恥を知る者として、憐憫〔の思い〕を起こした者として、一切の命ある生類たちに利益と慈しみ〔の思い〕ある者として、〔世に〕住みます。"
          },
          {
            "paragraphIndex": 24,
            "start": 0,
            "end": 167,
            "text": "（２）与えられていないものを取ることを捨棄して、与えられていないものを取ることから離間した者として〔世に〕有ります。すなわち、それが、他者のものであり、あるいは、村に置かれ、あるいは、林に置かれた、他者の富や資益物であるなら、〔まさに〕その、〔誰にも〕与えられていない、〔取ると〕盗みと見なされるものを取る者として〔世に〕有りません。"
          }
        ],
        "body": "チュンダよ、では、どのように、三種類のものとして、身体による清廉が有るのですか。チュンダよ、ここに、一部の者は、（１）命あるものを殺すことを捨棄して、命あるものを殺すことから離間した者として〔世に〕有ります。棒を置いた者として、刃を置いた者として、恥を知る者として、憐憫〔の思い〕を起こした者として、一切の命ある生類たちに利益と慈しみ〔の思い〕ある者として、〔世に〕住みます。\n（２）与えられていないものを取ることを捨棄して、与えられていないものを取ることから離間した者として〔世に〕有ります。すなわち、それが、他者のものであり、あるいは、村に置かれ、あるいは、林に置かれた、他者の富や資益物であるなら、〔まさに〕その、〔誰にも〕与えられていない、〔取ると〕盗みと見なされるものを取る者として〔世に〕有りません。",
        "sourceLabel": "増支部10.176（チュンダの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第1039経対応）",
        "source": "https://suttacentral.net/an10.176/jpn/kansai",
        "relation": "parallel",
        "originalReference": "漢訳『雑阿含経』第1039経",
        "verbatim": true,
        "sha256": "4f61c94f8ac6e34e57b4c74ee5d6b246d21a20f3ffbb72002cdd570989c59491",
        "sourceSha256": "38627f5bbd0186f0b0599d20c1cbc601e3ee0733a78d6267e0d10054ba4afa04",
        "formatting": "Source characters unchanged. Newlines join separate contiguous excerpts; source ellipses remain unexpanded."
      },
      "four-assurances": {
        "id": "four-assurances",
        "uid": "an3.65",
        "segments": [
          {
            "paragraphIndex": 42,
            "start": 0,
            "end": 144,
            "text": "カーラーマ〔族〕の者たちよ、それで、まさに、その聖なる弟子は、このように、怨念〔の思い〕なき心の者となり、憎悪していない心の者となり、このように、汚染なき心の者となり、このように、清浄なる心の者となります。彼には、まさしく、所見の法（現世）において、四つの安堵が到達するところと成ります。"
          }
        ],
        "body": "カーラーマ〔族〕の者たちよ、それで、まさに、その聖なる弟子は、このように、怨念〔の思い〕なき心の者となり、憎悪していない心の者となり、このように、汚染なき心の者となり、このように、清浄なる心の者となります。彼には、まさしく、所見の法（現世）において、四つの安堵が到達するところと成ります。",
        "sourceLabel": "増支部3.65（ケーサムッタの者たちの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第16経対応）",
        "source": "https://suttacentral.net/an3.65/jpn/kansai",
        "relation": "parallel",
        "originalReference": "漢訳『中阿含経』第16経",
        "verbatim": true,
        "sha256": "1b9c80b638d8e8deb878b705ea4f40ecaa3103e7a87ca4b87f68d7c5ba75295b",
        "sourceSha256": "88f044bf666ba32598cf14163ef7603ef85c6abf7d7adc72d41bf88e9744b0c9",
        "formatting": "Source characters unchanged. Newlines join separate contiguous excerpts; source ellipses remain unexpanded."
      },
      "right-action": {
        "id": "right-action",
        "uid": "mn117",
        "segments": [
          {
            "paragraphIndex": 10,
            "start": 385,
            "end": 589,
            "text": "比丘たちよ、では、どのようなものが、煩悩を有し、功徳を分有し、〔生存の〕依り所あるものを報いとする、正しい行業なのですか。命あるものを殺すことから離れている〔生き方〕であり、与えられていないものを取ることから離れている〔生き方〕であり、諸々の欲望〔の対象〕にたいする誤った行ないから離れている〔生き方〕です。比丘たちよ、これは、煩悩を有し、功徳を分有し、〔生存の〕依り所あるものを報いとする、正しい行業です。"
          }
        ],
        "body": "比丘たちよ、では、どのようなものが、煩悩を有し、功徳を分有し、〔生存の〕依り所あるものを報いとする、正しい行業なのですか。命あるものを殺すことから離れている〔生き方〕であり、与えられていないものを取ることから離れている〔生き方〕であり、諸々の欲望〔の対象〕にたいする誤った行ないから離れている〔生き方〕です。比丘たちよ、これは、煩悩を有し、功徳を分有し、〔生存の〕依り所あるものを報いとする、正しい行業です。",
        "sourceLabel": "中部117（大いなる四十なるものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正業と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/mn117/jpn/kansai",
        "relation": "related",
        "originalReference": "漢訳『雑阿含経』第784経の正業",
        "verbatim": true,
        "sha256": "dbe19e8af638b4321ede329293e294db8431bb363b200a5a3a0559d146069f76",
        "sourceSha256": "7adb5ad086b9ed07606377646131d4c6062f783dfcc8ae17d894369af7080151",
        "formatting": "Source characters unchanged. Newlines join separate contiguous excerpts; source ellipses remain unexpanded.",
        "note": "SN45.8は非梵行を離れると説きます。この在家の場面では、邪淫を離れると説くMN117の実際の文を比較引用します。"
      },
      "right-livelihood": {
        "id": "right-livelihood",
        "uid": "sn45.8",
        "segments": [
          {
            "paragraphIndex": 6,
            "start": 0,
            "end": 101,
            "text": "比丘たちよ、では、どのようなものが、正しい生き方なのですか。比丘たちよ、ここに、聖なる弟子が、誤った生き方を捨棄して、正しい生き方によって、生計を営みます。比丘たちよ、これは、正しい生き方と説かれます。"
          }
        ],
        "body": "比丘たちよ、では、どのようなものが、正しい生き方なのですか。比丘たちよ、ここに、聖なる弟子が、誤った生き方を捨棄して、正しい生き方によって、生計を営みます。比丘たちよ、これは、正しい生き方と説かれます。",
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正命（衣食等の列挙は漢訳）と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "relation": "related",
        "originalReference": "漢訳『雑阿含経』第784経の正命（衣食等の列挙は漢訳）",
        "verbatim": true,
        "sha256": "81aa927f4e722fabb3b14765f7e9caa9e68f6392df6a2c2b766976d3d55334a7",
        "sourceSha256": "2b7cd81e707dae710869af0e97340d9ccaf413a21fc2f6876f3e030bf3d682f1",
        "formatting": "Source characters unchanged. Newlines join separate contiguous excerpts; source ellipses remain unexpanded.",
        "note": "SN45.8は一般的な正命の説明です。SA784の衣服・飲食・臥具・湯薬の具体的列挙をこの関西訳に追加しません。SAT原典 T02n0099_p0203a12–13も参照できます。"
      },
      "right-effort-definition": {
        "id": "right-effort-definition",
        "uid": "sn45.8",
        "segments": [
          {
            "paragraphIndex": 7,
            "start": 0,
            "end": 340,
            "text": "比丘たちよ、では、どのようなものが、正しい努力なのですか。比丘たちよ、ここに、比丘が、諸々の〔いまだ〕生起していない悪しき善ならざる法（性質）の生起なきために、欲〔の思い〕（意欲）を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した悪しき善ならざる法（性質）の捨棄のために、欲〔の思い〕を生じさせ……略……。諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ……略……。諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。比丘たちよ、これは、正しい努力と説かれます。"
          }
        ],
        "body": "比丘たちよ、では、どのようなものが、正しい努力なのですか。比丘たちよ、ここに、比丘が、諸々の〔いまだ〕生起していない悪しき善ならざる法（性質）の生起なきために、欲〔の思い〕（意欲）を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した悪しき善ならざる法（性質）の捨棄のために、欲〔の思い〕を生じさせ……略……。諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ……略……。諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。比丘たちよ、これは、正しい努力と説かれます。",
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正方便（下記は四正勤）と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "relation": "related",
        "originalReference": "漢訳『雑阿含経』第784経の正方便（下記は四正勤）",
        "verbatim": true,
        "sha256": "a70f51e329151845085e68275c9204e91de13583a531d4b20ad07227cbd3daa3",
        "sourceSha256": "2b7cd81e707dae710869af0e97340d9ccaf413a21fc2f6876f3e030bf3d682f1",
        "formatting": "Source characters unchanged. Newlines join separate contiguous excerpts; source ellipses remain unexpanded.",
        "note": "SA784は意欲・精進・方便・出離・勤競などを挙げます。SN45.8は四正勤を述べる関連教説です。SAT原典 T02n0099_p0203a13–15も参照できます。"
      },
      "two-kinds-of-effort": {
        "id": "two-kinds-of-effort",
        "uid": "sa785",
        "body": "何等為正方便世、俗，有漏、有取，轉向善趣？謂欲、精進、方便超出、堅固建立，堪能造作精進、心法攝受、常、不休息，是名正方便世、俗，有漏、有取，轉向善趣。何等為正方便是聖、出世間，無漏、不取，盡苦，轉向苦邊？謂聖弟子苦苦思惟，集、滅、道道思惟，無漏憶念相應心法，欲、精進、方便、勤踊，超出、建立堅固、堪能造作精進，心法攝受、常、不休息，是名正方便是聖、出世間，無漏、不取，正盡苦，轉向苦邊。",
        "sourceLabel": "『雑阿含経』第785経（漢文原典・大正蔵 T02n0099_p0203c16–25／東京大学SAT・CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "relation": "Chinese-only excerpt; no matching expanded Kansai passage",
        "originalReference": "T02n0099_p0203c16–25",
        "verbatim": true,
        "sha256": "98b560f8780eea348489e869b2cb73ee8454ab86d5d8128dfd372cde1f9b5c9a",
        "sourceSha256": "f3feac589d7714d819c78934b674e232a7a0bbe55d35dc4ea337487cb862019e",
        "cachedSection": "sa785-taisho.txt",
        "note": "MN117にはこの世俗／出世間の正方便の定義に当たる文章がありません。別の文章を関西訳として作りません。",
        "verification": "Chinese characters verified against pinned CBETA Taisho XML. SAT link provided for access; live SAT request blocked by proxy CONNECT403."
      },
      "careful-attention": {
        "id": "careful-attention",
        "uid": "sn45.8",
        "segments": [
          {
            "paragraphIndex": 7,
            "start": 0,
            "end": 340,
            "text": "比丘たちよ、では、どのようなものが、正しい努力なのですか。比丘たちよ、ここに、比丘が、諸々の〔いまだ〕生起していない悪しき善ならざる法（性質）の生起なきために、欲〔の思い〕（意欲）を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した悪しき善ならざる法（性質）の捨棄のために、欲〔の思い〕を生じさせ……略……。諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ……略……。諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。比丘たちよ、これは、正しい努力と説かれます。"
          }
        ],
        "body": "比丘たちよ、では、どのようなものが、正しい努力なのですか。比丘たちよ、ここに、比丘が、諸々の〔いまだ〕生起していない悪しき善ならざる法（性質）の生起なきために、欲〔の思い〕（意欲）を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した悪しき善ならざる法（性質）の捨棄のために、欲〔の思い〕を生じさせ……略……。諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ……略……。諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。比丘たちよ、これは、正しい努力と説かれます。",
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第777経（漢訳は正思惟、下記は四正勤）と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "relation": "related",
        "originalReference": "漢訳『雑阿含経』第777経（漢訳は正思惟、下記は四正勤）",
        "verbatim": true,
        "sha256": "a70f51e329151845085e68275c9204e91de13583a531d4b20ad07227cbd3daa3",
        "sourceSha256": "2b7cd81e707dae710869af0e97340d9ccaf413a21fc2f6876f3e030bf3d682f1",
        "formatting": "Source characters unchanged. Newlines join separate contiguous excerpts; source ellipses remain unexpanded.",
        "note": "SA775–777とSN45.76/SN45.83は類似関係ですが、当該四句は同文ではありません。ここでは四正勤を述べる実在のSN45.8を関連教説として比較します。SAT原典 T02n0099_p0201c18–21も参照できます。"
      },
      "mindfulness-definition": {
        "id": "mindfulness-definition",
        "uid": "sn45.8",
        "segments": [
          {
            "paragraphIndex": 8,
            "start": 0,
            "end": 403,
            "text": "比丘たちよ、では、どのようなものが、正しい気づきなのですか。比丘たちよ、ここに、比丘が、身体（身）における身体の随観ある者として〔世に〕住みます⸺熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。諸々の感受（受）における感受の随観ある者として〔世に〕住みます⸺熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。心における心の随観ある者として〔世に〕住みます⸺熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。諸々の法（性質）における法（性質）の随観ある者として〔世に〕住みます⸺熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。比丘たちよ、これは、正しい気づきと説かれます。"
          }
        ],
        "body": "比丘たちよ、では、どのようなものが、正しい気づきなのですか。比丘たちよ、ここに、比丘が、身体（身）における身体の随観ある者として〔世に〕住みます⸺熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。諸々の感受（受）における感受の随観ある者として〔世に〕住みます⸺熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。心における心の随観ある者として〔世に〕住みます⸺熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。諸々の法（性質）における法（性質）の随観ある者として〔世に〕住みます⸺熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。比丘たちよ、これは、正しい気づきと説かれます。",
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正念（下記は四念処）と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "relation": "related",
        "originalReference": "漢訳『雑阿含経』第784経の正念（下記は四念処）",
        "verbatim": true,
        "sha256": "485611b3e7e60c8c108bd6e78c6c1691fc295aa60022f668a13b6e4bc0173657",
        "sourceSha256": "2b7cd81e707dae710869af0e97340d9ccaf413a21fc2f6876f3e030bf3d682f1",
        "formatting": "Source characters unchanged. Newlines join separate contiguous excerpts; source ellipses remain unexpanded.",
        "note": "SA784は念隨順、念不妄、不虛と説きます。SN45.8は四念処を説く関連教説です。SAT原典 T02n0099_p0203a15–16も参照できます。"
      },
      "two-kinds-of-mindfulness": {
        "id": "two-kinds-of-mindfulness",
        "uid": "sa785",
        "body": "何等為正念世、俗，有漏、有取，轉向善趣？若念、隨念、重念、憶念，不妄、不虛，是名正念世、俗，有漏、有取，正向善趣。何等為正念是聖、出世間，無漏、不取，轉向苦邊？謂聖弟子苦苦思惟，集、滅、道道思惟，無漏思惟相應，若念、隨念、重念、憶念，不妄、不虛，是名正念是聖、出世間，無漏、不取，轉向苦邊。",
        "sourceLabel": "『雑阿含経』第785経（漢文原典・大正蔵 T02n0099_p0203c27–0204a05／東京大学SAT・CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "relation": "Chinese-only excerpt; no matching expanded Kansai passage",
        "originalReference": "T02n0099_p0203c27–0204a05",
        "verbatim": true,
        "sha256": "2fb02a26b4b1406254562ddd54f5f078729a2ff9a3492aa78476604186380d0e",
        "sourceSha256": "f3feac589d7714d819c78934b674e232a7a0bbe55d35dc4ea337487cb862019e",
        "cachedSection": "sa785-taisho.txt",
        "note": "SA785の世俗／出世間の正念の定義に当たる関西訳の文章はMN117にありません。漢文原典を引用します。",
        "verification": "Chinese characters verified against pinned CBETA Taisho XML. SAT link provided for access; live SAT request blocked by proxy CONNECT403."
      },
      "immersion-definition": {
        "id": "immersion-definition",
        "uid": "sn45.8",
        "segments": [
          {
            "paragraphIndex": 9,
            "start": 0,
            "end": 576,
            "text": "比丘たちよ、では、どのようなものが、正しい禅定なのですか。比丘たちよ、ここに、比丘が、まさしく、諸々の欲望〔の対象〕から離れて、諸々の善ならざる法（性質）から離れて、〔粗雑なる〕思考を有し（有尋）、〔微細なる〕想念を有し（有伺）、遠離から生じる喜悦と安楽（喜楽）がある、第一の瞑想（初禅・第一禅）を成就して〔世に〕住みます。〔粗雑なる〕思考と〔微細なる〕想念の寂止あることから、内なる清信あり、心の専一なる状態あり、思考なく（無尋）、想念なく（無伺）、禅定から生じる喜悦と安楽がある、第二の瞑想（第二禅）を成就して〔世に〕住みます。さらに、喜悦の離貪あることから、そして、放捨の者として〔世に〕住み、かつまた、気づきと正知の者として〔世に住み〕、そして、身体による安楽を得知し、すなわち、その者のことを、聖者たちが、『放捨の者であり、気づきある者であり、安楽の住ある者である』と告げ知らせるところの、第三の瞑想（第三禅）を成就して〔世に〕住みます。かつまた、安楽の捨棄あることから、かつまた、苦痛の捨棄あることから、まさしく、過去において、悦意と失意の滅至あることから、苦でもなく楽でもない、放捨（捨）による気づきの完全なる清浄たる、第四の瞑想（第四禅）を成就して〔世に〕住みます。比丘たちよ、これは、正しい禅定と説かれます」と。〔以上が〕第八となる。"
          }
        ],
        "body": "比丘たちよ、では、どのようなものが、正しい禅定なのですか。比丘たちよ、ここに、比丘が、まさしく、諸々の欲望〔の対象〕から離れて、諸々の善ならざる法（性質）から離れて、〔粗雑なる〕思考を有し（有尋）、〔微細なる〕想念を有し（有伺）、遠離から生じる喜悦と安楽（喜楽）がある、第一の瞑想（初禅・第一禅）を成就して〔世に〕住みます。〔粗雑なる〕思考と〔微細なる〕想念の寂止あることから、内なる清信あり、心の専一なる状態あり、思考なく（無尋）、想念なく（無伺）、禅定から生じる喜悦と安楽がある、第二の瞑想（第二禅）を成就して〔世に〕住みます。さらに、喜悦の離貪あることから、そして、放捨の者として〔世に〕住み、かつまた、気づきと正知の者として〔世に住み〕、そして、身体による安楽を得知し、すなわち、その者のことを、聖者たちが、『放捨の者であり、気づきある者であり、安楽の住ある者である』と告げ知らせるところの、第三の瞑想（第三禅）を成就して〔世に〕住みます。かつまた、安楽の捨棄あることから、かつまた、苦痛の捨棄あることから、まさしく、過去において、悦意と失意の滅至あることから、苦でもなく楽でもない、放捨（捨）による気づきの完全なる清浄たる、第四の瞑想（第四禅）を成就して〔世に〕住みます。比丘たちよ、これは、正しい禅定と説かれます」と。〔以上が〕第八となる。",
        "sourceLabel": "相応部45.8（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第784経の正定（下記は四禅）と対照（関連教説・漢訳と異なる））",
        "source": "https://suttacentral.net/sn45.8/jpn/kansai",
        "relation": "related",
        "originalReference": "漢訳『雑阿含経』第784経の正定（下記は四禅）",
        "verbatim": true,
        "sha256": "7aeeddad26673f6c3aa8484dbe70aaaab8834e38cc7fb2f5fe0e1630a9cae47b",
        "sourceSha256": "2b7cd81e707dae710869af0e97340d9ccaf413a21fc2f6876f3e030bf3d682f1",
        "formatting": "Source characters unchanged. Newlines join separate contiguous excerpts; source ellipses remain unexpanded.",
        "note": "SN45.8は四禅を説明します。SA784の住心不乱・一心という定義とは異なる関連教説です。SAT原典 T02n0099_p0203a15–17も参照できます。"
      },
      "immersion-to-release": {
        "id": "immersion-to-release",
        "uid": "an11.1",
        "segments": [
          {
            "paragraphIndex": 10,
            "start": 191,
            "end": 377,
            "text": "禅定は、事実のとおりの知見を義（目的）とし、事実のとおりの知見を福利とします。事実のとおりの知見は、厭離を義（目的）とし、厭離を福利とします。厭離は、離貪を義（目的）とし、離貪を福利とします。離貪は、解脱の知見を義（目的）とし、解脱の知見を福利とします。アーナンダよ、かくのごとく、まさに、諸々の善なる戒は、順次に、至高なるものへと至り行きます」と。〔以上が〕第一となる。"
          }
        ],
        "body": "禅定は、事実のとおりの知見を義（目的）とし、事実のとおりの知見を福利とします。事実のとおりの知見は、厭離を義（目的）とし、厭離を福利とします。厭離は、離貪を義（目的）とし、離貪を福利とします。離貪は、解脱の知見を義（目的）とし、解脱の知見を福利とします。アーナンダよ、かくのごとく、まさに、諸々の善なる戒は、順次に、至高なるものへと至り行きます」と。〔以上が〕第一となる。",
        "sourceLabel": "増支部11.1（「何を義として」の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第42経対応）",
        "source": "https://suttacentral.net/an11.1/jpn/kansai",
        "relation": "parallel",
        "originalReference": "漢訳『中阿含経』第42経",
        "verbatim": true,
        "sha256": "e0a599ffcb8a718e29e816aa0e4da188ca0a5030c32fde96f8291f8193a683a5",
        "sourceSha256": "62758e3efff16b6706a561f034c1e5f2ad693b2f046c7438155e243980b37004",
        "formatting": "Source characters unchanged. Newlines join separate contiguous excerpts; source ellipses remain unexpanded.",
        "note": "AN11.1の結びを逐字引用します。SA/MAの「此岸から彼岸へ」という文句や阿羅漢の定型句は補いません。"
      },
      "raft": {
        "id": "raft",
        "uid": "mn22",
        "segments": [
          {
            "paragraphIndex": 12,
            "start": 1178,
            "end": 1361,
            "text": "比丘たちよ、まさしく、このように、まさに、超脱を義（目的）として、筏の喩えの法（教え）が、わたしによって説示されました——掴み取ることを義（目的）として、ではなく。比丘たちよ、あなたたちに説示された筏の喩えの法（教え）を了知しているなら、あなたたちによって、諸々の法（教え）もまた捨棄されるべきです。ましてや、諸々の法（教え）ならざるものは〔言うまでもありません〕。"
          }
        ],
        "body": "比丘たちよ、まさしく、このように、まさに、超脱を義（目的）として、筏の喩えの法（教え）が、わたしによって説示されました——掴み取ることを義（目的）として、ではなく。比丘たちよ、あなたたちに説示された筏の喩えの法（教え）を了知しているなら、あなたたちによって、諸々の法（教え）もまた捨棄されるべきです。ましてや、諸々の法（教え）ならざるものは〔言うまでもありません〕。",
        "sourceLabel": "中部22（蛇の喩えの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第200経対応）",
        "source": "https://suttacentral.net/mn22/jpn/kansai",
        "relation": "parallel",
        "originalReference": "漢訳『中阿含経』第200経",
        "verbatim": true,
        "sha256": "216e04f785f625a45ec53f2daa274f5478f39508c346eb182ac7fdba4d70b6c0",
        "sourceSha256": "3d625851076d689e9d61fad2d5813426fffb5f3bdc66d5f1af7c6acd4da67c96",
        "formatting": "Source characters unchanged. Newlines join separate contiguous excerpts; source ellipses remain unexpanded."
      },
      "shore-verse": {
        "id": "shore-verse",
        "uid": "sn45.34",
        "segments": [
          {
            "paragraphIndex": 2,
            "start": 12,
            "end": 90,
            "text": "彼ら、人として彼岸に至る者たち⸺人間たちにおいて、彼らは、僅かである。そこで、この、他の人々は、まさしく、岸辺を走り回っている（迷いの世界を輪廻している）。"
          },
          {
            "paragraphIndex": 3,
            "start": 0,
            "end": 92,
            "text": "しかしながら、彼ら、まさに、正しく告げ知らされた法（教え）において、法（教え）に従い転じ行く者たち⸺彼らは、人として、極めて超え難い死魔の領域を〔超え渡って〕、彼岸に至り行くであろう。"
          }
        ],
        "body": "彼ら、人として彼岸に至る者たち⸺人間たちにおいて、彼らは、僅かである。そこで、この、他の人々は、まさしく、岸辺を走り回っている（迷いの世界を輪廻している）。\nしかしながら、彼ら、まさに、正しく告げ知らされた法（教え）において、法（教え）に従い転じ行く者たち⸺彼らは、人として、極めて超え難い死魔の領域を〔超え渡って〕、彼岸に至り行くであろう。",
        "sourceLabel": "相応部45.34（彼岸に至るものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第771経対応）",
        "source": "https://suttacentral.net/sn45.34/jpn/kansai",
        "relation": "parallel",
        "originalReference": "漢訳『雑阿含経』第771経",
        "verbatim": true,
        "sha256": "54c1a6539f7138e42f71f24a29aff1a411fa7f9d9a812f575c909cba2ba16a82",
        "sourceSha256": "e752e280b96e88d4c20333617f97e172dbcc9cac8a505ddd9e124e648888ea65",
        "formatting": "Source characters unchanged. Newlines join separate contiguous excerpts; source ellipses remain unexpanded."
      }
    },
    "notes": [
      "物語の日本語は絵本の翻訳です。経文欄は関西パーリ語実習会訳の逐字引用、または「漢文原典」と明示した大正蔵の原文です。物語中のたとえや会話を、経典の逐字訳と混同しないでください。",
      "関西訳はSuttaCentral公式sc-dataの固定コミットから取得しました。句読点、括弧、訳注、略記は原文のままです。CC BY-NC-ND 3.0と訳者名を各引用に表示します。",
      "SA784の直接の並行経SN45.21は、道支を省略して列挙します。定義の比較に使うSN45.8とMN117を、同一本文として扱いません。",
      "SA785とMN117は類似関係です。正方便・正念の二種の説明を、MN117にあるものとして補作しません。漢文原典と大正蔵の位置を明記します。",
      "SATへのオンライン接続はプロキシのCONNECT403で失敗しました。SATの本文を閲覧できたとは主張しません。漢文はCBETA公式XMLの固定コミットで照合し、SATは指定された閲覧先として示しています。",
      "第12幕の彼岸の偈はSN45.34の実在する関西訳です。二つの偈の段落を、語句を変更せず四つの表示行に分けます。元の中国語の字数に合わせた創作訳ではありません。",
      "原本に般若心経の場面はないため、この版にも追加していません。"
    ]
  }
};
  const ART_LAYOUT = {
  "schema": 1,
  "bookId": "eightfold-path",
  "coordinateBasis": "Percent of the unchanged original-aspect central frame, separately registered for every painting.",
  "wideSuccessOnly": true,
  "inscriptions": [
    {
      "scene": "03-right-intention",
      "id": "poison-warning",
      "left": 32.0,
      "top": 59.556,
      "width": 12.5,
      "safeBox": [
        25.75,
        55.556,
        38.25,
        63.556
      ],
      "kind": "sign",
      "sizes": {
        "zh-Hant": 2,
        "zh-Hans": 2,
        "en": 2,
        "ja": 1.8
      },
      "text": {
        "zh-Hant": {
          "text": "DANGER\nTOXIC",
          "html": "<span class=\"art-inscription-head\">DANGER</span><span class=\"art-inscription-head\">TOXIC</span>"
        },
        "zh-Hans": {
          "text": "DANGER\nTOXIC",
          "html": "<span class=\"art-inscription-head\">DANGER</span><span class=\"art-inscription-head\">TOXIC</span>"
        },
        "en": {
          "text": "DANGER\nTOXIC",
          "html": "<span class=\"art-inscription-head\">DANGER</span><span class=\"art-inscription-head\">TOXIC</span>"
        },
        "ja": {
          "text": "危険・有毒",
          "html": "<ruby>危険<rt>きけん</rt></ruby>・<ruby>有毒<rt>ゆうどく</rt></ruby>"
        }
      },
      "originalText": "DANGER\nTOXIC",
      "originalSource": "docs/eightfold-path/assets/03-right-intention.webp",
      "panel": null,
      "reason": "Clean real sign surface from reviewed full-frame redraw; preserve skull/red-X symbols."
    },
    {
      "scene": "04-unwholesome-actions",
      "id": "no-tree-cutting",
      "left": 39.724000000000004,
      "top": 27.9105,
      "width": 11.166000000000004,
      "safeBox": [
        34.141,
        24.627,
        45.307,
        31.3
      ],
      "kind": "sign",
      "sizes": {
        "zh-Hant": 2.2,
        "zh-Hans": 2.2,
        "en": 1.8,
        "ja": 1.8
      },
      "text": {
        "zh-Hant": "禁止砍伐",
        "zh-Hans": "禁止砍伐",
        "en": {
          "text": "No logging",
          "html": "<span class=\"art-inscription-head\">No logging</span>"
        },
        "ja": {
          "text": "伐採禁止",
          "html": "<ruby>伐採禁止<rt>ばっさいきんし</rt></ruby>"
        }
      },
      "originalText": "禁止砍伐",
      "originalSource": "docs/eightfold-path/assets/04-unwholesome-actions.webp",
      "panel": "tl",
      "reason": "Clean real sign surface from reviewed full-frame redraw; preserve skull/red-X symbols."
    }
  ],
  "teaching": [
    {
      "scene": 2,
      "overlayId": "right-view",
      "languages": {
        "zh-Hant": {
          "x": 6,
          "y": 31,
          "width": 49,
          "fontFactor": 1,
          "wrap": false,
          "compact": false,
          "planningMode": "fixed-measured"
        },
        "zh-Hans": {
          "x": 6,
          "y": 31,
          "width": 49,
          "fontFactor": 1,
          "wrap": false,
          "compact": false,
          "planningMode": "fixed-measured"
        },
        "en": {
          "x": 6,
          "y": 31,
          "width": 49,
          "fontFactor": 1,
          "wrap": false,
          "compact": false,
          "planningMode": "fixed-measured"
        },
        "ja": {
          "x": 6,
          "y": 31,
          "width": 49,
          "fontFactor": 1,
          "wrap": false,
          "compact": false,
          "planningMode": "fixed-measured"
        }
      },
      "reason": "Wide-only candidate reflow/position from independently measured paper/glyph/core/band/panel geometry; requires actual browser acceptance for all cues.",
      "planningInput": "english/geometry/recommended-plan.json"
    },
    {
      "scene": 3,
      "overlayId": "right-intention-topic",
      "languages": {
        "zh-Hant": {
          "x": 1,
          "y": 16,
          "width": 41,
          "wrap": true,
          "compact": false,
          "fontFactor": 1,
          "portrait": {
            "x": 1,
            "y": 12,
            "width": 48
          }
        },
        "zh-Hans": {
          "x": 1,
          "y": 16,
          "width": 41,
          "wrap": true,
          "compact": false,
          "fontFactor": 1,
          "portrait": {
            "x": 1,
            "y": 12,
            "width": 48
          }
        },
        "en": {
          "x": 1,
          "y": 16,
          "width": 41,
          "wrap": true,
          "compact": false,
          "fontFactor": 0.925,
          "portrait": {
            "x": 1,
            "y": 6,
            "width": 48
          }
        },
        "ja": {
          "x": 1,
          "y": 16,
          "width": 41,
          "wrap": true,
          "compact": false,
          "fontFactor": 0.85,
          "portrait": {
            "x": 1,
            "y": 12,
            "width": 48
          }
        }
      },
      "reason": "Repainted left props lower to reserve a broad quiet teaching zone, preserving natural full terms instead of a narrow right column.",
      "planningInput": "english/geometry/recommended-plan.json"
    },
    {
      "scene": 4,
      "overlayId": "unwholesome-tl",
      "languages": {
        "zh-Hant": {
          "x": 17.3,
          "y": 12,
          "width": 31.4,
          "wrap": true,
          "compact": true,
          "fontFactor": 1
        },
        "zh-Hans": {
          "x": 17.3,
          "y": 12,
          "width": 31.4,
          "wrap": true,
          "compact": true,
          "fontFactor": 1
        },
        "en": {
          "x": 17.3,
          "y": 13,
          "width": 31.4,
          "wrap": true,
          "compact": true,
          "fontFactor": 1,
          "shortLandscape": {
            "x": 24.2,
            "y": 19.5,
            "width": 10.2,
            "fontFactor": 0.66
          },
          "portrait": {
            "x": 17.3,
            "y": 1,
            "width": 31.4
          }
        },
        "ja": {
          "x": 16.9,
          "y": 14.8,
          "width": 31.4,
          "wrap": true,
          "compact": true,
          "fontFactor": 1,
          "shortLandscape": {
            "x": 16.9,
            "y": 16.7,
            "width": 31.4,
            "fontFactor": 0.9
          },
          "portrait": {
            "x": 16.9,
            "y": 1,
            "width": 31.4
          }
        }
      },
      "reason": "Compact native-font labels use the quiet strip above the lowered sign; the faithful shorter English term fits one natural row.",
      "planningInput": "english/geometry/recommended-plan.json"
    },
    {
      "scene": 4,
      "overlayId": "unwholesome-tr",
      "languages": {
        "zh-Hant": {
          "x": 55,
          "y": 17.592,
          "width": 19.332,
          "fontFactor": 1,
          "wrap": false,
          "compact": true,
          "planningMode": "compact-measured-line-width"
        },
        "zh-Hans": {
          "x": 55,
          "y": 17.592,
          "width": 19.332,
          "fontFactor": 1,
          "wrap": false,
          "compact": true,
          "planningMode": "compact-measured-line-width"
        },
        "en": {
          "x": 50.3,
          "y": 17.2,
          "width": 31.4,
          "fontFactor": 0.95,
          "wrap": true,
          "compact": true,
          "planningMode": "last-resort-permitted-font-and-wrap-estimate"
        },
        "ja": {
          "x": 55,
          "y": 15.676,
          "width": 19.336,
          "fontFactor": 1,
          "wrap": false,
          "compact": true,
          "planningMode": "compact-measured-line-width"
        }
      },
      "reason": "Wide-only candidate reflow/position from independently measured paper/glyph/core/band/panel geometry; requires actual browser acceptance for all cues.",
      "planningInput": "english/geometry/recommended-plan.json"
    },
    {
      "scene": 4,
      "overlayId": "unwholesome-bl",
      "languages": {
        "zh-Hant": {
          "x": 18.307,
          "y": 56.995,
          "width": 19.332,
          "fontFactor": 1,
          "wrap": false,
          "compact": true,
          "planningMode": "compact-measured-line-width"
        },
        "zh-Hans": {
          "x": 18.307,
          "y": 56.995,
          "width": 19.332,
          "fontFactor": 1,
          "wrap": false,
          "compact": true,
          "planningMode": "compact-measured-line-width"
        },
        "en": {
          "x": 18.31,
          "y": 56.95,
          "width": 31.4,
          "fontFactor": 1,
          "wrap": true,
          "compact": true,
          "planningMode": "last-resort-permitted-font-and-wrap-estimate"
        },
        "ja": {
          "x": 18.307,
          "y": 55.079,
          "width": 19.336,
          "fontFactor": 1,
          "wrap": false,
          "compact": true,
          "planningMode": "compact-measured-line-width"
        }
      },
      "reason": "Wide-only candidate reflow/position from independently measured paper/glyph/core/band/panel geometry; requires actual browser acceptance for all cues.",
      "planningInput": "english/geometry/recommended-plan.json"
    },
    {
      "scene": 4,
      "overlayId": "unwholesome-br",
      "languages": {
        "zh-Hant": {
          "x": 55,
          "y": 67.697,
          "width": 10.937,
          "fontFactor": 1,
          "wrap": false,
          "compact": true,
          "planningMode": "compact-measured-line-width"
        },
        "zh-Hans": {
          "x": 55,
          "y": 67.697,
          "width": 10.937,
          "fontFactor": 1,
          "wrap": false,
          "compact": true,
          "planningMode": "compact-measured-line-width"
        },
        "en": {
          "x": 50.307,
          "y": 54.627,
          "width": 16.5,
          "fontFactor": 1,
          "wrap": true,
          "compact": false,
          "planningMode": "controlled-wrap-estimate"
        },
        "ja": {
          "x": 50.307,
          "y": 59.509,
          "width": 16.5,
          "fontFactor": 0.85,
          "wrap": true,
          "compact": false,
          "planningMode": "last-resort-permitted-font-and-wrap-estimate"
        }
      },
      "reason": "Wide-only candidate reflow/position from independently measured paper/glyph/core/band/panel geometry; requires actual browser acceptance for all cues.",
      "planningInput": "english/geometry/recommended-plan.json"
    },
    {
      "scene": 5,
      "overlayId": "right-speech",
      "languages": {
        "zh-Hant": {
          "x": 34.65,
          "y": 18,
          "width": 15.1,
          "wrap": true,
          "compact": false,
          "fontFactor": 1
        },
        "zh-Hans": {
          "x": 34.65,
          "y": 18,
          "width": 15.1,
          "wrap": true,
          "compact": false,
          "fontFactor": 1
        },
        "en": {
          "x": 34.65,
          "y": 18,
          "width": 15.1,
          "wrap": true,
          "compact": false,
          "fontFactor": 0.9,
          "portrait": {
            "x": 2,
            "y": 3,
            "width": 46
          },
          "shortLandscape": {
            "x": 34.65,
            "y": 24,
            "width": 15.1,
            "fontFactor": 1
          }
        },
        "ja": {
          "x": 34.65,
          "y": 18,
          "width": 15.1,
          "wrap": true,
          "compact": false,
          "fontFactor": 1
        }
      },
      "reason": "Coherently shifted TL pair reserves a wider right column where complete Chinese terms and English words fit at native Chinese/Japanese fonts.",
      "planningInput": "english/geometry/recommended-plan.json"
    },
    {
      "scene": 5,
      "overlayId": "right-speech-wholesome",
      "languages": {
        "zh-Hant": {
          "x": 50.474,
          "y": 14.686,
          "width": 25.0,
          "fontFactor": 1,
          "wrap": true,
          "compact": false,
          "planningMode": "controlled-wrap-estimate"
        },
        "zh-Hans": {
          "x": 50.474,
          "y": 14.686,
          "width": 25.0,
          "fontFactor": 1,
          "wrap": true,
          "compact": false,
          "planningMode": "controlled-wrap-estimate"
        },
        "en": {
          "x": 50.474,
          "y": 17.167,
          "width": 25.0,
          "fontFactor": 0.9,
          "wrap": true,
          "compact": false,
          "planningMode": "last-resort-permitted-font-and-wrap-estimate",
          "portrait": {
            "x": 50.3,
            "y": 3,
            "width": 25.35
          },
          "shortLandscape": {
            "x": 50.3,
            "y": 24,
            "width": 25.35,
            "fontFactor": 0.76
          }
        },
        "ja": {
          "x": 50.474,
          "y": 14.686,
          "width": 25.0,
          "fontFactor": 0.95,
          "wrap": true,
          "compact": false,
          "planningMode": "last-resort-permitted-font-and-wrap-estimate",
          "portrait": {
            "x": 50.3,
            "y": 3,
            "width": 25.35
          },
          "shortLandscape": {
            "x": 50.3,
            "y": 17,
            "width": 25.35,
            "fontFactor": 1
          }
        }
      },
      "reason": "Wide-only candidate reflow/position from independently measured paper/glyph/core/band/panel geometry; requires actual browser acceptance for all cues.",
      "planningInput": "english/geometry/recommended-plan.json"
    },
    {
      "scene": 6,
      "overlayId": "right-action-wood",
      "languages": {
        "zh-Hant": {
          "x": 34.65,
          "y": 18,
          "width": 15.1,
          "wrap": true,
          "compact": false,
          "fontFactor": 1
        },
        "zh-Hans": {
          "x": 34.65,
          "y": 18,
          "width": 15.1,
          "wrap": true,
          "compact": false,
          "fontFactor": 1
        },
        "en": {
          "x": 34.65,
          "y": 18,
          "width": 15.1,
          "wrap": true,
          "compact": false,
          "fontFactor": 0.9,
          "portrait": {
            "x": 34.65,
            "y": 1,
            "width": 15.1
          },
          "shortLandscape": {
            "x": 34.65,
            "y": 19.5,
            "width": 15.1,
            "fontFactor": 0.95
          }
        },
        "ja": {
          "x": 34.65,
          "y": 18,
          "width": 15.1,
          "wrap": true,
          "compact": false,
          "fontFactor": 1
        }
      },
      "reason": "Coherently shifted TL pair reserves a wider right column where complete Chinese terms and English words fit at native Chinese/Japanese fonts.",
      "planningInput": "english/geometry/recommended-plan.json"
    },
    {
      "scene": 6,
      "overlayId": "right-action-life",
      "languages": {
        "zh-Hant": {
          "x": 34.65,
          "y": 18,
          "width": 15.1,
          "wrap": true,
          "compact": false,
          "fontFactor": 1
        },
        "zh-Hans": {
          "x": 34.65,
          "y": 18,
          "width": 15.1,
          "wrap": true,
          "compact": false,
          "fontFactor": 1
        },
        "en": {
          "x": 34.65,
          "y": 18,
          "width": 15.1,
          "wrap": true,
          "compact": false,
          "fontFactor": 0.9,
          "portrait": {
            "x": 34.65,
            "y": 1,
            "width": 15.1
          },
          "shortLandscape": {
            "x": 34.65,
            "y": 19.5,
            "width": 15.1,
            "fontFactor": 0.95
          }
        },
        "ja": {
          "x": 34.65,
          "y": 18,
          "width": 15.1,
          "wrap": true,
          "compact": false,
          "fontFactor": 1
        }
      },
      "reason": "Coherently shifted TL pair reserves a wider right column where complete Chinese terms and English words fit at native Chinese/Japanese fonts.",
      "planningInput": "english/geometry/recommended-plan.json"
    },
    {
      "scene": 6,
      "overlayId": "right-action-calm",
      "languages": {
        "zh-Hant": {
          "x": 55,
          "y": 52,
          "width": 39,
          "fontFactor": 1,
          "wrap": false,
          "compact": false,
          "planningMode": "fixed-measured"
        },
        "zh-Hans": {
          "x": 55,
          "y": 52,
          "width": 39,
          "fontFactor": 1,
          "wrap": false,
          "compact": false,
          "planningMode": "fixed-measured"
        },
        "en": {
          "x": 55,
          "y": 52,
          "width": 39,
          "fontFactor": 1,
          "wrap": false,
          "compact": false,
          "planningMode": "fixed-measured",
          "portrait": {
            "x": 51,
            "y": 52,
            "width": 27.5
          }
        },
        "ja": {
          "x": 55,
          "y": 52,
          "width": 39,
          "fontFactor": 1,
          "wrap": false,
          "compact": false,
          "planningMode": "fixed-measured"
        }
      },
      "reason": "Wide-only candidate reflow/position from independently measured paper/glyph/core/band/panel geometry; requires actual browser acceptance for all cues.",
      "planningInput": "english/geometry/recommended-plan.json"
    },
    {
      "scene": 7,
      "overlayId": "right-action-swans",
      "languages": {
        "zh-Hant": {
          "x": 3,
          "y": 11.187,
          "width": 51,
          "fontFactor": 1,
          "wrap": false,
          "compact": false,
          "planningMode": "fixed-measured"
        },
        "zh-Hans": {
          "x": 3,
          "y": 11.187,
          "width": 51,
          "fontFactor": 1,
          "wrap": false,
          "compact": false,
          "planningMode": "fixed-measured"
        },
        "en": {
          "x": 42.141,
          "y": 17.167,
          "width": 23.5,
          "fontFactor": 1,
          "wrap": true,
          "compact": false,
          "planningMode": "controlled-wrap-estimate"
        },
        "ja": {
          "x": 30.391,
          "y": 14.686,
          "width": 27.563,
          "fontFactor": 1,
          "wrap": false,
          "compact": true,
          "planningMode": "compact-measured-line-width"
        }
      },
      "reason": "Wide-only candidate reflow/position from independently measured paper/glyph/core/band/panel geometry; requires actual browser acceptance for all cues.",
      "planningInput": "english/geometry/recommended-plan.json"
    },
    {
      "scene": 11,
      "overlayId": "right-concentration",
      "x": 4,
      "y": 26,
      "width": 26,
      "reason": "Keep native text/font below the full moon; wide-success positioning only.",
      "languages": {
        "en": {
          "x": 4,
          "y": 22,
          "width": 26
        },
        "zh-Hant": {},
        "zh-Hans": {},
        "ja": {}
      }
    },
    {
      "scene": 12,
      "overlayId": "equanimity",
      "languages": {
        "zh-Hant": {
          "x": 4,
          "y": 17,
          "width": 14,
          "compact": true
        },
        "zh-Hans": {
          "x": 4,
          "y": 17,
          "width": 14,
          "compact": true
        },
        "en": {
          "x": 0,
          "y": 15,
          "width": 25,
          "compact": true,
          "fontFactor": 0.85,
          "shortLandscape": {
            "x": 0,
            "y": 15,
            "width": 25,
            "fontFactor": 0.65
          }
        },
        "ja": {
          "x": 4,
          "y": 17,
          "width": 10,
          "compact": true
        }
      },
      "reason": "Compact English term remains large/readable while clearing the distant stupa and neighboring canonical poem at all caption lengths."
    },
    {
      "scene": 12,
      "overlayId": "shore-verse",
      "languages": {
        "zh-Hant": {
          "x": 35,
          "y": 16,
          "width": 63
        },
        "zh-Hans": {
          "x": 35,
          "y": 16,
          "width": 63
        },
        "en": {
          "x": 26,
          "y": 15,
          "width": 73,
          "flowVerse": true,
          "cardSafeBox": [
            26,
            15,
            99,
            52
          ]
        },
        "ja": {
          "x": 26,
          "y": 15,
          "width": 73,
          "flowVerse": true,
          "cardSafeBox": [
            26,
            15,
            99,
            52
          ]
        }
      },
      "reason": "Long translated verse flows naturally through four retained source paragraph nodes, above the cat and right of the stupa, preserving every character and full citation."
    },
    {
      "scene": 10,
      "overlayId": "right-mindfulness",
      "languages": {
        "en": {
          "x": 4,
          "y": 15,
          "width": 63,
          "compact": true,
          "fontFactor": 0.9
        },
        "zh-Hant": {},
        "zh-Hans": {},
        "ja": {}
      },
      "reason": "Targeted English sizing stays above the source minimum and clears both long-caption shifts and the cat/wave cores; all native Chinese sizes retained."
    }
  ]
};
  const ART_RATIOS = {
  "01-darkness": 1.7916666666666667,
  "02-right-view": 1.7916666666666667,
  "03-right-intention": 1.7777777777777777,
  "04-unwholesome-actions": 1.7916666666666667,
  "05-wholesome-actions": 1.7916666666666667,
  "07-right-action-swans": 1.7916666666666667,
  "08-right-livelihood": 1.7916666666666667,
  "09-right-effort": 1.7916666666666667,
  "10-right-mindfulness": 1.7916666666666667,
  "11-right-concentration": 1.7916666666666667,
  "12-leaving-raft": 1.7916666666666667
};
  const AVAILABLE_WIDE = [
  "01-darkness",
  "02-right-view",
  "03-right-intention",
  "04-unwholesome-actions",
  "05-wholesome-actions",
  "07-right-action-swans",
  "08-right-livelihood",
  "09-right-effort",
  "10-right-mindfulness",
  "11-right-concentration",
  "12-leaving-raft"
];
  const SUMMARY_HEADERS = [
  "八正道",
  "十善業道與修習的關係"
];
  const SUMMARY_EXPLANATION = "十善是身三、口四、意三的善行。這份對照說明彼此關聯，八正道與十善並非逐項等同。";
  const WIDE_SCALE = 2612 / (1080 * (2752 / 1536));
  const WIDE_IMAGES = new Set(AVAILABLE_WIDE);
  function normalizeLang(raw) {
    const value = typeof raw === 'string' ? raw.trim().toLowerCase() : '';
    if (['zh-hans', 'zh-cn', 'zh-sg', 'hans'].includes(value)) return 'zh-Hans';
    if (value === 'en' || value.startsWith('en-')) return 'en';
    if (['ja', 'jp', 'jpn'].includes(value) || value.startsWith('ja-')) return 'ja';
    return 'zh-Hant';
  }
  function resolveLang() {
    try { const query = new URLSearchParams(location.search).get('lang'); if (query) return normalizeLang(query); } catch {}
    try {
      if (window.parent !== window) {
        const parentURL = new URL(window.parent.location.href);
        if (parentURL.origin === location.origin && parentURL.pathname.endsWith('/game_antigravity/reader.html') && parentURL.searchParams.get('book') === 'eightfold-path') {
          const query = parentURL.searchParams.get('lang'); if (query) return normalizeLang(query);
        }
      }
    } catch { /* A cross-origin embedding cannot supply a language. */ }
    try { const prefs = JSON.parse(localStorage.getItem('sutrazen.ag.prefs.v1') || 'null'); if (prefs?.lang) return normalizeLang(prefs.lang); } catch {}
    return 'zh-Hant';
  }
  function artKey(name) { return String(name || '').split(/[?#]/)[0].split('/').pop().replace(/\.(?:webp|jpe?g|png)$/i, '').replace(/-wide$/, ''); }
  function getArtRatio(name) { return ART_RATIOS[artKey(name)] || 2752 / 1536; }
  function getWideSrc(name) { const key = artKey(name); return WIDE_IMAGES.has(key) ? 'images/wide/' + key + '-wide.jpg?v=eightfold-wide-1' : ''; }
  function getWideScale(name) { return 2612 / (1080 * getArtRatio(name)); }
  function getUI(lang) {
    const value = UI[normalizeLang(lang)];
    return {...value, pagePos: (i, n) => value.pagePos.replace('{i}', String(i)).replace('{n}', String(n))};
  }
  function getLocalizedPages(basePages, lang) {
    const normalized = normalizeLang(lang);
    if (normalized === 'zh-Hant') return basePages;
    const edition = EDITIONS[normalized];
    if (!edition || edition.pages.length !== basePages.length) throw new Error('Eightfold Path requires a complete 110-page translation.');
    return basePages.map((base, index) => {
      const translated = edition.pages[index];
      if (!translated || !Array.isArray(translated.lines) || translated.lines.length !== base.lines.length) throw new Error('Eightfold Path translation changed an authored page break.');
      // All scene, subtitle, image, panel and progression fields stay native.
      return {...base, title:translated.title, lines:translated.lines, verse:translated.verse,
        verseLabel:translated.verseLabel || '', source:translated.source,
        sourceLabel:translated.sourceLabel, quoteId:translated.quoteId};
    });
  }
  function getSceneTitle(scene, lang, fallback) { return EDITIONS[normalizeLang(lang)]?.sceneTitles?.[String(scene)] || fallback; }
  function getLabel(text, lang) {
    const normalized = normalizeLang(lang);
    if (normalized === 'zh-Hant') return {text};
    const edition = EDITIONS[normalized];
    const value = edition?.stringMap?.[text] || edition?.labels?.[text];
    const ruby = edition?.rubyLabels?.[text];
    if (!value) throw new Error('Missing Eightfold Path label translation: ' + text);
    return typeof value === 'string' ? {text:value, ...(ruby ? {html:ruby} : {})} : {...value};
  }
  function getLocalizedOverlays(baseOverlays, lang) {
    const normalized = normalizeLang(lang);
    if (normalized === 'zh-Hant') return baseOverlays;
    const edition = EDITIONS[normalized];
    return baseOverlays.map(base => {
      if (base.kind === 'verse') {
        const translated = edition?.shoreVerse;
        if (!translated || translated.lines.length !== base.lines.length) throw new Error('Missing complete four-paragraph shore verse.');
        return {...base, heading:translated.heading || getLabel(base.heading, lang).text,
          lines:translated.lines, citation:translated.citation || translated.sourceLabel,
          source:translated.source, quoteId:translated.quoteId};
      }
      return {...base, lines:base.lines.map(text => getLabel(text, lang).text)};
    });
  }
  function getSummary(baseRows, lang) {
    const normalized = normalizeLang(lang);
    return normalized === 'zh-Hant' ? {headers:SUMMARY_HEADERS, rows:baseRows, explanation:SUMMARY_EXPLANATION} : EDITIONS[normalized].summary;
  }
  function getSceneArtLabels(name, lang) {
    const normalized = normalizeLang(lang), key = artKey(name);
    return (ART_LAYOUT.inscriptions || []).filter(item => artKey(item.scene) === key).map(item => {
      const value = item.text?.[normalized];
      if (!value) throw new Error('Missing Eightfold Path image inscription translation: ' + item.id);
      return {...item, size:item.sizes?.[normalized] || item.size || 3,
        ...(typeof value === 'string' ? {text:value} : value)};
    });
  }
  function getTeachingArtLayout(scene, overlayId, lang) {
    const base = (ART_LAYOUT.teaching || []).find(item => String(item.scene) === String(scene) && item.overlayId === overlayId);
    if (!base) return null;
    const variant = base.languages?.[normalizeLang(lang)] || {};
    return {...base, ...variant, ...((base.portrait || variant.portrait) ? {portrait:{...base.portrait,...variant.portrait}} : {})};
  }
  return Object.freeze({SUPPORTED,WIDE_SCALE,WIDE_IMAGES,normalizeLang,resolveLang,getUI,getLocalizedPages,
    getSceneTitle,getLabel,getLocalizedOverlays,getSummary,getWideSrc,getWideScale,getArtRatio,
    getSceneArtLabels,getTeachingArtLayout});

})();
