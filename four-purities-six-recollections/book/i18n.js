// Four-language presentation of the unchanged 95-page Four Purities book.
window.FOUR_PURITIES_I18N = (() => {
  const SUPPORTED = [
  "zh-Hant",
  "zh-Hans",
  "en",
  "ja"
];
  const UI = {
  "zh-Hant": {
    "docTitle": "四不壞淨與六念｜SutraZen 翻頁繪本",
    "h1": "四不壞淨與六念翻頁繪本",
    "backPortrait": "‹ 四不壞淨與六念導讀",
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
    "originalSuffix": "，原始插畫"
  },
  "zh-Hans": {
    "docTitle": "四不坏净与六念｜SutraZen 翻页绘本",
    "h1": "四不坏净与六念翻页绘本",
    "backPortrait": "‹ 四不坏净与六念导读",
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
    "originalSuffix": "，原始插画"
  },
  "en": {
    "docTitle": "Four Unshakable Purities and Six Recollections | SutraZen Picture Book",
    "h1": "Four Unshakable Purities and Six Recollections Picture Book",
    "backPortrait": "‹ Four Purities and Six Recollections Guide",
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
    "originalSuffix": "; original illustration"
  },
  "ja": {
    "docTitle": "四不壊浄と六念｜SutraZen 絵本リーダー",
    "h1": "四不壊浄と六念 絵本リーダー",
    "backPortrait": "‹ 四不壊浄と六念ガイド",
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
    "captionAria": "本頁の物語",
    "textAria": "本頁の文章",
    "restart": "最初から読む",
    "closeSubtitles": "字幕を隠す",
    "openSubtitles": "字幕を表示",
    "originalSuffix": "、原画イラスト"
  }
};
  const EDITIONS = {
  "zh-Hans": {
    "lang": "zh-Hans",
    "bookTitle": "四不坏净与六念",
    "totalPages": 95,
    "pages": [
      {
        "scene": "S01",
        "subtitle": 1,
        "atSec": 1,
        "title": "随法行与随信行",
        "lines": [
          "在修行的这条小河畔，每个人的起点都不太一样喔！"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
        "dimensions": [
          1679,
          937
        ],
        "verse": "比丘！若于此法以智慧思惟、观察、分别、忍，是名随信行；超升离生，越凡夫地，未得须陀洹果，中间不死，必得须陀洹果。\n\n比丘！若于此法增上智慧思惟、观察、忍，是名随法行；超升离生，越凡夫地，未得须陀洹果，中间不死，必得须陀洹果。",
        "verseLabel": "《杂阿含经》第61经",
        "source": "../#sa61",
        "quoteKey": "S01",
        "end": false
      },
      {
        "scene": "S01",
        "subtitle": 2,
        "atSec": 7,
        "title": "随法行与随信行",
        "lines": [
          "你看，这只戴著学士帽、穿著学士袍的「随法行」猫咪，"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
        "dimensions": [
          1679,
          937
        ],
        "verse": "比丘！若于此法以智慧思惟、观察、分别、忍，是名随信行；超升离生，越凡夫地，未得须陀洹果，中间不死，必得须陀洹果。\n\n比丘！若于此法增上智慧思惟、观察、忍，是名随法行；超升离生，越凡夫地，未得须陀洹果，中间不死，必得须陀洹果。",
        "verseLabel": "《杂阿含经》第61经",
        "source": "../#sa61",
        "quoteKey": "S01",
        "end": false
      },
      {
        "scene": "S01",
        "subtitle": 3,
        "atSec": 11,
        "title": "随法行与随信行",
        "lines": [
          "他拥有著敏锐的智慧，凡事都喜欢拿著放大镜专注地观察、思惟，"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
        "dimensions": [
          1679,
          937
        ],
        "verse": "比丘！若于此法以智慧思惟、观察、分别、忍，是名随信行；超升离生，越凡夫地，未得须陀洹果，中间不死，必得须陀洹果。\n\n比丘！若于此法增上智慧思惟、观察、忍，是名随法行；超升离生，越凡夫地，未得须陀洹果，中间不死，必得须陀洹果。",
        "verseLabel": "《杂阿含经》第61经",
        "source": "../#sa61",
        "quoteKey": "S01",
        "end": false
      },
      {
        "scene": "S01",
        "subtitle": 4,
        "atSec": 19,
        "title": "随法行与随信行",
        "lines": [
          "看清了书本中漂浮的逻辑，非得把生命的无常彻底想明白了，"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
        "dimensions": [
          1679,
          937
        ],
        "verse": "比丘！若于此法以智慧思惟、观察、分别、忍，是名随信行；超升离生，越凡夫地，未得须陀洹果，中间不死，必得须陀洹果。\n\n比丘！若于此法增上智慧思惟、观察、忍，是名随法行；超升离生，越凡夫地，未得须陀洹果，中间不死，必得须陀洹果。",
        "verseLabel": "《杂阿含经》第61经",
        "source": "../#sa61",
        "quoteKey": "S01",
        "end": false
      },
      {
        "scene": "S01",
        "subtitle": 5,
        "atSec": 23,
        "title": "随法行与随信行",
        "lines": [
          "才肯迈出安心的下一步。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
        "dimensions": [
          1679,
          937
        ],
        "verse": "比丘！若于此法以智慧思惟、观察、分别、忍，是名随信行；超升离生，越凡夫地，未得须陀洹果，中间不死，必得须陀洹果。\n\n比丘！若于此法增上智慧思惟、观察、忍，是名随法行；超升离生，越凡夫地，未得须陀洹果，中间不死，必得须陀洹果。",
        "verseLabel": "《杂阿含经》第61经",
        "source": "../#sa61",
        "quoteKey": "S01",
        "end": false
      },
      {
        "scene": "S01",
        "subtitle": 6,
        "atSec": 27,
        "title": "随法行与随信行",
        "lines": [
          "而另一边，是这只双手合十、眼神澄澈的「随信行」小兔，"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
        "dimensions": [
          1679,
          937
        ],
        "verse": "比丘！若于此法以智慧思惟、观察、分别、忍，是名随信行；超升离生，越凡夫地，未得须陀洹果，中间不死，必得须陀洹果。\n\n比丘！若于此法增上智慧思惟、观察、忍，是名随法行；超升离生，越凡夫地，未得须陀洹果，中间不死，必得须陀洹果。",
        "verseLabel": "《杂阿含经》第61经",
        "source": "../#sa61",
        "quoteKey": "S01",
        "end": false
      },
      {
        "scene": "S01",
        "subtitle": 7,
        "atSec": 33,
        "title": "随法行与随信行",
        "lines": [
          "虽然他不像猫咪那样理性思辨，但只要听闻了清净的佛法，"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
        "dimensions": [
          1679,
          937
        ],
        "verse": "比丘！若于此法以智慧思惟、观察、分别、忍，是名随信行；超升离生，越凡夫地，未得须陀洹果，中间不死，必得须陀洹果。\n\n比丘！若于此法增上智慧思惟、观察、忍，是名随法行；超升离生，越凡夫地，未得须陀洹果，中间不死，必得须陀洹果。",
        "verseLabel": "《杂阿含经》第61经",
        "source": "../#sa61",
        "quoteKey": "S01",
        "end": false
      },
      {
        "scene": "S01",
        "subtitle": 8,
        "atSec": 39,
        "title": "随法行与随信行",
        "lines": [
          "心中就会自然生起无比纯净的信任与安定，身边就自然盛开出了莲花。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
        "dimensions": [
          1679,
          937
        ],
        "verse": "比丘！若于此法以智慧思惟、观察、分别、忍，是名随信行；超升离生，越凡夫地，未得须陀洹果，中间不死，必得须陀洹果。\n\n比丘！若于此法增上智慧思惟、观察、忍，是名随法行；超升离生，越凡夫地，未得须陀洹果，中间不死，必得须陀洹果。",
        "verseLabel": "《杂阿含经》第61经",
        "source": "../#sa61",
        "quoteKey": "S01",
        "end": false
      },
      {
        "scene": "S01",
        "subtitle": 9,
        "atSec": 45,
        "title": "随法行与随信行",
        "lines": [
          "你看，当这两股不同的力量在主流汇合，他们都已经超越了凡夫的境界！"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
        "dimensions": [
          1679,
          937
        ],
        "verse": "比丘！若于此法以智慧思惟、观察、分别、忍，是名随信行；超升离生，越凡夫地，未得须陀洹果，中间不死，必得须陀洹果。\n\n比丘！若于此法增上智慧思惟、观察、忍，是名随法行；超升离生，越凡夫地，未得须陀洹果，中间不死，必得须陀洹果。",
        "verseLabel": "《杂阿含经》第61经",
        "source": "../#sa61",
        "quoteKey": "S01",
        "end": false
      },
      {
        "scene": "S01",
        "subtitle": 10,
        "atSec": 53,
        "title": "随法行与随信行",
        "lines": [
          "不管是猫咪那种理性的观察智慧，还是小兔那份感性的信任信心，"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
        "dimensions": [
          1679,
          937
        ],
        "verse": "比丘！若于此法以智慧思惟、观察、分别、忍，是名随信行；超升离生，越凡夫地，未得须陀洹果，中间不死，必得须陀洹果。\n\n比丘！若于此法增上智慧思惟、观察、忍，是名随法行；超升离生，越凡夫地，未得须陀洹果，中间不死，必得须陀洹果。",
        "verseLabel": "《杂阿含经》第61经",
        "source": "../#sa61",
        "quoteKey": "S01",
        "end": false
      },
      {
        "scene": "S01",
        "subtitle": 11,
        "atSec": 59,
        "title": "随法行与随信行",
        "lines": [
          "只要目标一致，顺著河流主流而下，他们都已经成为了「须陀洹」，"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
        "dimensions": [
          1679,
          937
        ],
        "verse": "比丘！若于此法以智慧思惟、观察、分别、忍，是名随信行；超升离生，越凡夫地，未得须陀洹果，中间不死，必得须陀洹果。\n\n比丘！若于此法增上智慧思惟、观察、忍，是名随法行；超升离生，越凡夫地，未得须陀洹果，中间不死，必得须陀洹果。",
        "verseLabel": "《杂阿含经》第61经",
        "source": "../#sa61",
        "quoteKey": "S01",
        "end": false
      },
      {
        "scene": "S01",
        "subtitle": 12,
        "atSec": 65,
        "title": "随法行与随信行",
        "lines": [
          "中间永不死去，必定能走向彼岸那光芒温暖的「涅槃」寂静！"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
        "dimensions": [
          1679,
          937
        ],
        "verse": "比丘！若于此法以智慧思惟、观察、分别、忍，是名随信行；超升离生，越凡夫地，未得须陀洹果，中间不死，必得须陀洹果。\n\n比丘！若于此法增上智慧思惟、观察、忍，是名随法行；超升离生，越凡夫地，未得须陀洹果，中间不死，必得须陀洹果。",
        "verseLabel": "《杂阿含经》第61经",
        "source": "../#sa61",
        "quoteKey": "S01",
        "end": false
      },
      {
        "scene": "S02",
        "subtitle": 1,
        "atSec": 71,
        "title": "四入流分",
        "lines": [
          "那么，我们该怎么驾驶生命的小船，"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0395.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "如汝所说，流者，谓八圣道。入流分者有四种，谓亲近善男子、听正法、内正思惟、法次法向。入流者成就四法，谓于佛不坏净、于法不坏净、于僧不坏净、圣戒成就。",
        "verseLabel": "《杂阿含经》第843经",
        "source": "../#sa843",
        "quoteKey": "S02",
        "end": false
      },
      {
        "scene": "S02",
        "subtitle": 2,
        "atSec": 75,
        "title": "四入流分",
        "lines": [
          "正式驶入这条名为「八正道」的清净大河呢？"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0395.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "如汝所说，流者，谓八圣道。入流分者有四种，谓亲近善男子、听正法、内正思惟、法次法向。入流者成就四法，谓于佛不坏净、于法不坏净、于僧不坏净、圣戒成就。",
        "verseLabel": "《杂阿含经》第843经",
        "source": "../#sa843",
        "quoteKey": "S02",
        "end": false
      },
      {
        "scene": "S02",
        "subtitle": 3,
        "atSec": 79,
        "title": "四入流分",
        "lines": [
          "佛陀给了一份称为「四入流分」的航行指南："
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0395.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "如汝所说，流者，谓八圣道。入流分者有四种，谓亲近善男子、听正法、内正思惟、法次法向。入流者成就四法，谓于佛不坏净、于法不坏净、于僧不坏净、圣戒成就。",
        "verseLabel": "《杂阿含经》第843经",
        "source": "../#sa843",
        "quoteKey": "S02",
        "end": false
      },
      {
        "scene": "S02",
        "subtitle": 4,
        "atSec": 83,
        "title": "四入流分",
        "lines": [
          "首先，是找到能为你提灯引路的导航员「亲近善知识」；"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0395.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "如汝所说，流者，谓八圣道。入流分者有四种，谓亲近善男子、听正法、内正思惟、法次法向。入流者成就四法，谓于佛不坏净、于法不坏净、于僧不坏净、圣戒成就。",
        "verseLabel": "《杂阿含经》第843经",
        "source": "../#sa843",
        "quoteKey": "S02",
        "end": false
      },
      {
        "scene": "S02",
        "subtitle": 5,
        "atSec": 89,
        "title": "四入流分",
        "lines": [
          "接著，专心读懂他给你的航海图，也就是「听闻正法」。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0395.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "如汝所说，流者，谓八圣道。入流分者有四种，谓亲近善男子、听正法、内正思惟、法次法向。入流者成就四法，谓于佛不坏净、于法不坏净、于僧不坏净、圣戒成就。",
        "verseLabel": "《杂阿含经》第843经",
        "source": "../#sa843",
        "quoteKey": "S02",
        "end": false
      },
      {
        "scene": "S02",
        "subtitle": 6,
        "atSec": 95,
        "title": "四入流分",
        "lines": [
          "有了外部的指引后，我们必须转向内心，"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0395.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "如汝所说，流者，谓八圣道。入流分者有四种，谓亲近善男子、听正法、内正思惟、法次法向。入流者成就四法，谓于佛不坏净、于法不坏净、于僧不坏净、圣戒成就。",
        "verseLabel": "《杂阿含经》第843经",
        "source": "../#sa843",
        "quoteKey": "S02",
        "end": false
      },
      {
        "scene": "S02",
        "subtitle": 7,
        "atSec": 99,
        "title": "四入流分",
        "lines": [
          "用正确的逻辑去核对指南针，也就是「内正思惟」；"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0395.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "如汝所说，流者，谓八圣道。入流分者有四种，谓亲近善男子、听正法、内正思惟、法次法向。入流者成就四法，谓于佛不坏净、于法不坏净、于僧不坏净、圣戒成就。",
        "verseLabel": "《杂阿含经》第843经",
        "source": "../#sa843",
        "quoteKey": "S02",
        "end": false
      },
      {
        "scene": "S02",
        "subtitle": 8,
        "atSec": 103,
        "title": "四入流分",
        "lines": [
          "最后，也是最重要的一步，就是亲自握住船桨，"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0395.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "如汝所说，流者，谓八圣道。入流分者有四种，谓亲近善男子、听正法、内正思惟、法次法向。入流者成就四法，谓于佛不坏净、于法不坏净、于僧不坏净、圣戒成就。",
        "verseLabel": "《杂阿含经》第843经",
        "source": "../#sa843",
        "quoteKey": "S02",
        "end": false
      },
      {
        "scene": "S02",
        "subtitle": 9,
        "atSec": 109,
        "title": "四入流分",
        "lines": [
          "在生活中确实地划动它，也就是「法次法向」。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0395.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "如汝所说，流者，谓八圣道。入流分者有四种，谓亲近善男子、听正法、内正思惟、法次法向。入流者成就四法，谓于佛不坏净、于法不坏净、于僧不坏净、圣戒成就。",
        "verseLabel": "《杂阿含经》第843经",
        "source": "../#sa843",
        "quoteKey": "S02",
        "end": false
      },
      {
        "scene": "S03",
        "subtitle": 1,
        "atSec": 113,
        "title": "转轮王与圣弟子",
        "lines": [
          "想像一下，如果有人拥有全世界的财富与权力，"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0396.jpeg",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "",
        "verseLabel": "《相应部》55.1〈转轮王经〉· 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S03",
        "end": false
      },
      {
        "scene": "S03",
        "subtitle": 2,
        "atSec": 119,
        "title": "转轮王与圣弟子",
        "lines": [
          "甚至死后还能升上天堂，享受无尽的派对。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0396.jpeg",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "",
        "verseLabel": "《相应部》55.1〈转轮王经〉· 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S03",
        "end": false
      },
      {
        "scene": "S03",
        "subtitle": 3,
        "atSec": 123,
        "title": "转轮王与圣弟子",
        "lines": [
          "这样的人，是不是最安全的呢？佛陀摇摇头说：「不是的。」"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0396.jpeg",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "",
        "verseLabel": "《相应部》55.1〈转轮王经〉· 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S03",
        "end": false
      },
      {
        "scene": "S03",
        "subtitle": 4,
        "atSec": 129,
        "title": "转轮王与圣弟子",
        "lines": [
          "就像左边这位拥有统治权的转轮圣王，"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0396.jpeg",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "",
        "verseLabel": "《相应部》55.1〈转轮王经〉· 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S03",
        "end": false
      },
      {
        "scene": "S03",
        "subtitle": 5,
        "atSec": 133,
        "title": "转轮王与圣弟子",
        "lines": [
          "即使他拥有一切，但因为心里没有真正的依靠，他的王座底下，"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0396.jpeg",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "",
        "verseLabel": "《相应部》55.1〈转轮王经〉· 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S03",
        "end": false
      },
      {
        "scene": "S03",
        "subtitle": 6,
        "atSec": 139,
        "title": "转轮王与圣弟子",
        "lines": [
          "依然藏著通往痛苦深渊「地狱界、畜生界、饿鬼界」的陷阱。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0396.jpeg",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "",
        "verseLabel": "《相应部》55.1〈转轮王经〉· 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S03",
        "end": false
      },
      {
        "scene": "S03",
        "subtitle": 7,
        "atSec": 145,
        "title": "转轮王与圣弟子",
        "lines": [
          "但你看看右边这位圣弟子，他或许只能吃著简单的粗茶淡饭，"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0396.jpeg",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "",
        "verseLabel": "《相应部》55.1〈转轮王经〉· 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S03",
        "end": false
      },
      {
        "scene": "S03",
        "subtitle": 8,
        "atSec": 151,
        "title": "转轮王与圣弟子",
        "lines": [
          "披著缝补过的旧斗篷；但他的内心，却拥有了四把无坚不摧的保护伞！"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0396.jpeg",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "",
        "verseLabel": "《相应部》55.1〈转轮王经〉· 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S03",
        "end": false
      },
      {
        "scene": "S03",
        "subtitle": 9,
        "atSec": 159,
        "title": "转轮王与圣弟子",
        "lines": [
          "这四股力量化为金色的防护罩，"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0396.jpeg",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "",
        "verseLabel": "《相应部》55.1〈转轮王经〉· 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S03",
        "end": false
      },
      {
        "scene": "S03",
        "subtitle": 10,
        "atSec": 163,
        "title": "转轮王与圣弟子",
        "lines": [
          "让他彻底斩断了掉入痛苦深渊的可能，获得了真正的自由。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0396.jpeg",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "",
        "verseLabel": "《相应部》55.1〈转轮王经〉· 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S03",
        "end": false
      },
      {
        "scene": "S03",
        "subtitle": 11,
        "atSec": 169,
        "title": "转轮王与圣弟子",
        "lines": [
          "究竟是哪四股神奇的力量，竟然比全世界的财富与权力还要强大呢？"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0396.jpeg",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "",
        "verseLabel": "《相应部》55.1〈转轮王经〉· 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S03",
        "end": false
      },
      {
        "scene": "S04",
        "subtitle": 1,
        "atSec": 175,
        "title": "佛不坏净",
        "lines": [
          "这第一股让内心强大、永不动摇的力量，就是对佛陀深深信任的「佛不坏净」。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘们！这里，圣弟子对佛具备不坏净：『像这样，那世尊是阿罗汉、遍正觉者、明与行具足者、善逝、世间知者、被调伏人的无上调御者、人天之师、佛陀、世尊。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S04",
        "end": false
      },
      {
        "scene": "S04",
        "subtitle": 2,
        "atSec": 183,
        "title": "佛不坏净",
        "lines": [
          "佛陀究竟是谁？祂不只是供桌上的神像，而是一位最完美的生命导师："
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘们！这里，圣弟子对佛具备不坏净：『像这样，那世尊是阿罗汉、遍正觉者、明与行具足者、善逝、世间知者、被调伏人的无上调御者、人天之师、佛陀、世尊。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S04",
        "end": false
      },
      {
        "scene": "S04",
        "subtitle": 3,
        "atSec": 189,
        "title": "佛不坏净",
        "lines": [
          "祂像一位「阿罗汉」，已经断开了所有痛苦的锁链，值得我们最诚心的致敬；"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘们！这里，圣弟子对佛具备不坏净：『像这样，那世尊是阿罗汉、遍正觉者、明与行具足者、善逝、世间知者、被调伏人的无上调御者、人天之师、佛陀、世尊。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S04",
        "end": false
      },
      {
        "scene": "S04",
        "subtitle": 4,
        "atSec": 197,
        "title": "佛不坏净",
        "lines": [
          "祂是一位「等正觉者」，靠自己的智慧，彻底看清了宇宙运行的真相。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘们！这里，圣弟子对佛具备不坏净：『像这样，那世尊是阿罗汉、遍正觉者、明与行具足者、善逝、世间知者、被调伏人的无上调御者、人天之师、佛陀、世尊。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S04",
        "end": false
      },
      {
        "scene": "S04",
        "subtitle": 5,
        "atSec": 203,
        "title": "佛不坏净",
        "lines": [
          "祂说到做到，智慧与行为完美合一，是「明行足」；"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘们！这里，圣弟子对佛具备不坏净：『像这样，那世尊是阿罗汉、遍正觉者、明与行具足者、善逝、世间知者、被调伏人的无上调御者、人天之师、佛陀、世尊。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S04",
        "end": false
      },
      {
        "scene": "S04",
        "subtitle": 6,
        "atSec": 209,
        "title": "佛不坏净",
        "lines": [
          "祂走在最安稳的解脱之路上，永不退转，是「善逝」。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘们！这里，圣弟子对佛具备不坏净：『像这样，那世尊是阿罗汉、遍正觉者、明与行具足者、善逝、世间知者、被调伏人的无上调御者、人天之师、佛陀、世尊。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S04",
        "end": false
      },
      {
        "scene": "S04",
        "subtitle": 7,
        "atSec": 215,
        "title": "佛不坏净",
        "lines": [
          "祂完全了解我们身处的这份复杂世界，是「世间解」；"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘们！这里，圣弟子对佛具备不坏净：『像这样，那世尊是阿罗汉、遍正觉者、明与行具足者、善逝、世间知者、被调伏人的无上调御者、人天之师、佛陀、世尊。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S04",
        "end": false
      },
      {
        "scene": "S04",
        "subtitle": 8,
        "atSec": 219,
        "title": "佛不坏净",
        "lines": [
          "对于难以调教的人心，祂是最有耐心的导师，这就是「无上士、调御丈夫」。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘们！这里，圣弟子对佛具备不坏净：『像这样，那世尊是阿罗汉、遍正觉者、明与行具足者、善逝、世间知者、被调伏人的无上调御者、人天之师、佛陀、世尊。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S04",
        "end": false
      },
      {
        "scene": "S04",
        "subtitle": 9,
        "atSec": 227,
        "title": "佛不坏净",
        "lines": [
          "不管是天上的神灵还是人间的我们，祂都是指引方向的「天人师」。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘们！这里，圣弟子对佛具备不坏净：『像这样，那世尊是阿罗汉、遍正觉者、明与行具足者、善逝、世间知者、被调伏人的无上调御者、人天之师、佛陀、世尊。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S04",
        "end": false
      },
      {
        "scene": "S04",
        "subtitle": 10,
        "atSec": 233,
        "title": "佛不坏净",
        "lines": [
          "祂是彻底醒觉的「佛陀」，也是这世间最珍贵、最值得尊崇的长者「世尊」。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘们！这里，圣弟子对佛具备不坏净：『像这样，那世尊是阿罗汉、遍正觉者、明与行具足者、善逝、世间知者、被调伏人的无上调御者、人天之师、佛陀、世尊。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S04",
        "end": false
      },
      {
        "scene": "S04",
        "subtitle": 11,
        "atSec": 241,
        "title": "佛不坏净",
        "lines": [
          "当我们心里装著佛陀的这十种光芒，"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘们！这里，圣弟子对佛具备不坏净：『像这样，那世尊是阿罗汉、遍正觉者、明与行具足者、善逝、世间知者、被调伏人的无上调御者、人天之师、佛陀、世尊。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S04",
        "end": false
      },
      {
        "scene": "S04",
        "subtitle": 12,
        "atSec": 243,
        "title": "佛不坏净",
        "lines": [
          "就像在黑暗的海上看到了永不熄灭的灯塔，小船再也不会因为恐惧而摇晃了。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘们！这里，圣弟子对佛具备不坏净：『像这样，那世尊是阿罗汉、遍正觉者、明与行具足者、善逝、世间知者、被调伏人的无上调御者、人天之师、佛陀、世尊。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S04",
        "end": false
      },
      {
        "scene": "S05",
        "subtitle": 1,
        "atSec": 251,
        "title": "法不坏净",
        "lines": [
          "这第二股不再动摇的力量，是对真理正法的绝对信心「法不坏净」。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0399.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "对法具备不坏净：『法是被世尊善说的、直接可见的、即时的、请你来见的、能引导的、智者应该自己经验的。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S05",
        "end": false
      },
      {
        "scene": "S05",
        "subtitle": 2,
        "atSec": 257,
        "title": "法不坏净",
        "lines": [
          "佛法不是什么神秘的咒语，而是一张无比清晰的导航地图。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0399.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "对法具备不坏净：『法是被世尊善说的、直接可见的、即时的、请你来见的、能引导的、智者应该自己经验的。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S05",
        "end": false
      },
      {
        "scene": "S05",
        "subtitle": 3,
        "atSec": 263,
        "title": "法不坏净",
        "lines": [
          "这份真理是「善说的」，佛陀把路线画得明明白白，没有一点隐瞒。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0399.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "对法具备不坏净：『法是被世尊善说的、直接可见的、即时的、请你来见的、能引导的、智者应该自己经验的。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S05",
        "end": false
      },
      {
        "scene": "S05",
        "subtitle": 4,
        "atSec": 269,
        "title": "法不坏净",
        "lines": [
          "它不需要等到下辈子才兑现，它是「即时的、非时的」；"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0399.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "对法具备不坏净：『法是被世尊善说的、直接可见的、即时的、请你来见的、能引导的、智者应该自己经验的。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S05",
        "end": false
      },
      {
        "scene": "S05",
        "subtitle": 5,
        "atSec": 275,
        "title": "法不坏净",
        "lines": [
          "只要你当下照著做，立刻就能感受到「直接可见」的改变，"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0399.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "对法具备不坏净：『法是被世尊善说的、直接可见的、即时的、请你来见的、能引导的、智者应该自己经验的。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S05",
        "end": false
      },
      {
        "scene": "S05",
        "subtitle": 6,
        "atSec": 279,
        "title": "法不坏净",
        "lines": [
          "佛陀从不强迫我们盲目相信，这条河永远敞开著大门，"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0399.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "对法具备不坏净：『法是被世尊善说的、直接可见的、即时的、请你来见的、能引导的、智者应该自己经验的。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S05",
        "end": false
      },
      {
        "scene": "S05",
        "subtitle": 7,
        "atSec": 285,
        "title": "法不坏净",
        "lines": [
          "向世界发出邀请：「请你自己来看看吧！」。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0399.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "对法具备不坏净：『法是被世尊善说的、直接可见的、即时的、请你来见的、能引导的、智者应该自己经验的。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S05",
        "end": false
      },
      {
        "scene": "S05",
        "subtitle": 8,
        "atSec": 289,
        "title": "法不坏净",
        "lines": [
          "这股真理的水流是「能引导的」，"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0399.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "对法具备不坏净：『法是被世尊善说的、直接可见的、即时的、请你来见的、能引导的、智者应该自己经验的。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S05",
        "end": false
      },
      {
        "scene": "S05",
        "subtitle": 9,
        "atSec": 293,
        "title": "法不坏净",
        "lines": [
          "它会稳稳地推著小船，朝著没有痛苦的彼岸前进。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0399.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "对法具备不坏净：『法是被世尊善说的、直接可见的、即时的、请你来见的、能引导的、智者应该自己经验的。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S05",
        "end": false
      },
      {
        "scene": "S05",
        "subtitle": 10,
        "atSec": 297,
        "title": "法不坏净",
        "lines": [
          "不过，别人说水有多甜都没用；真理的清凉，必须像喝水一样，"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0399.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "对法具备不坏净：『法是被世尊善说的、直接可见的、即时的、请你来见的、能引导的、智者应该自己经验的。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S05",
        "end": false
      },
      {
        "scene": "S05",
        "subtitle": 11,
        "atSec": 305,
        "title": "法不坏净",
        "lines": [
          "当你亲自喝下了这口清凉的水，你对这条航线，就再也不会有任何怀疑了。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0399.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "对法具备不坏净：『法是被世尊善说的、直接可见的、即时的、请你来见的、能引导的、智者应该自己经验的。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S05",
        "end": false
      },
      {
        "scene": "S06",
        "subtitle": 1,
        "atSec": 311,
        "title": "僧不坏净",
        "lines": [
          "这第三股让我们无比安心的力量，是对僧团的深深敬意与信任的「僧不坏净」。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "对僧团具备不坏净：『世尊的弟子僧团是依善而行者，世尊的弟子僧团是依正直而行者，世尊的弟子僧团是依真理而行者，世尊的弟子僧团是如法而行者，即：四双之人、八辈之士，这世尊的弟子僧团应该被奉献、应该被供奉、应该被供养、应该被合掌，为世间的无上福田。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S06",
        "end": false
      },
      {
        "scene": "S06",
        "subtitle": 2,
        "atSec": 319,
        "title": "僧不坏净",
        "lines": [
          "不过，这里说的僧团，指的不是普通的旅人，"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "对僧团具备不坏净：『世尊的弟子僧团是依善而行者，世尊的弟子僧团是依正直而行者，世尊的弟子僧团是依真理而行者，世尊的弟子僧团是如法而行者，即：四双之人、八辈之士，这世尊的弟子僧团应该被奉献、应该被供奉、应该被供养、应该被合掌，为世间的无上福田。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S06",
        "end": false
      },
      {
        "scene": "S06",
        "subtitle": 3,
        "atSec": 323,
        "title": "僧不坏净",
        "lines": [
          "而是那些已经成功走在解脱道上的前辈们。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "对僧团具备不坏净：『世尊的弟子僧团是依善而行者，世尊的弟子僧团是依正直而行者，世尊的弟子僧团是依真理而行者，世尊的弟子僧团是如法而行者，即：四双之人、八辈之士，这世尊的弟子僧团应该被奉献、应该被供奉、应该被供养、应该被合掌，为世间的无上福田。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S06",
        "end": false
      },
      {
        "scene": "S06",
        "subtitle": 4,
        "atSec": 327,
        "title": "僧不坏净",
        "lines": [
          "他们听从了佛陀的导航，不偏不倚、诚实且正直地航行，"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "对僧团具备不坏净：『世尊的弟子僧团是依善而行者，世尊的弟子僧团是依正直而行者，世尊的弟子僧团是依真理而行者，世尊的弟子僧团是如法而行者，即：四双之人、八辈之士，这世尊的弟子僧团应该被奉献、应该被供奉、应该被供养、应该被合掌，为世间的无上福田。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S06",
        "end": false
      },
      {
        "scene": "S06",
        "subtitle": 5,
        "atSec": 333,
        "title": "僧不坏净",
        "lines": [
          "是「善向、正向、直向、等向」的实践者。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "对僧团具备不坏净：『世尊的弟子僧团是依善而行者，世尊的弟子僧团是依正直而行者，世尊的弟子僧团是依真理而行者，世尊的弟子僧团是如法而行者，即：四双之人、八辈之士，这世尊的弟子僧团应该被奉献、应该被供奉、应该被供养、应该被合掌，为世间的无上福田。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S06",
        "end": false
      },
      {
        "scene": "S06",
        "subtitle": 6,
        "atSec": 339,
        "title": "僧不坏净",
        "lines": [
          "这群学长姐中，有的刚进入圣流，有的已经完全觉悟，"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "对僧团具备不坏净：『世尊的弟子僧团是依善而行者，世尊的弟子僧团是依正直而行者，世尊的弟子僧团是依真理而行者，世尊的弟子僧团是如法而行者，即：四双之人、八辈之士，这世尊的弟子僧团应该被奉献、应该被供奉、应该被供养、应该被合掌，为世间的无上福田。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S06",
        "end": false
      },
      {
        "scene": "S06",
        "subtitle": 7,
        "atSec": 345,
        "title": "僧不坏净",
        "lines": [
          "总共有四个阶段、八种层次的境界，他们就是「四双八辈」圣弟子！"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "对僧团具备不坏净：『世尊的弟子僧团是依善而行者，世尊的弟子僧团是依正直而行者，世尊的弟子僧团是依真理而行者，世尊的弟子僧团是如法而行者，即：四双之人、八辈之士，这世尊的弟子僧团应该被奉献、应该被供奉、应该被供养、应该被合掌，为世间的无上福田。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S06",
        "end": false
      },
      {
        "scene": "S06",
        "subtitle": 8,
        "atSec": 351,
        "title": "僧不坏净",
        "lines": [
          "他们的小船装满了「戒律、禅定与智慧」，"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "具足戒、定、慧、解脱、解脱知见，供养、恭敬、尊重之处，堪为世间无上福田。",
        "verseLabel": "《杂阿含经》第554经 · 五分功德与福田",
        "source": "../#sa554",
        "quoteKey": "S06b",
        "end": false
      },
      {
        "scene": "S06",
        "subtitle": 9,
        "atSec": 355,
        "title": "僧不坏净",
        "lines": [
          "早就挣脱了烦恼的麻绳，获得了真正的自由与清晰的视野。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "具足戒、定、慧、解脱、解脱知见，供养、恭敬、尊重之处，堪为世间无上福田。",
        "verseLabel": "《杂阿含经》第554经 · 五分功德与福田",
        "source": "../#sa554",
        "quoteKey": "S06b",
        "end": false
      },
      {
        "scene": "S06",
        "subtitle": 10,
        "atSec": 361,
        "title": "僧不坏净",
        "lines": [
          "看著他们安稳前进的背影，我们心里会生起莫大的勇气："
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "具足戒、定、慧、解脱、解脱知见，供养、恭敬、尊重之处，堪为世间无上福田。",
        "verseLabel": "《杂阿含经》第554经 · 五分功德与福田",
        "source": "../#sa554",
        "quoteKey": "S06b",
        "end": false
      },
      {
        "scene": "S06",
        "subtitle": 11,
        "atSec": 367,
        "title": "僧不坏净",
        "lines": [
          "「原来这条航线是真的，原来抵达彼岸是做得到的！」"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "具足戒、定、慧、解脱、解脱知见，供养、恭敬、尊重之处，堪为世间无上福田。",
        "verseLabel": "《杂阿含经》第554经 · 五分功德与福田",
        "source": "../#sa554",
        "quoteKey": "S06b",
        "end": false
      },
      {
        "scene": "S06",
        "subtitle": 12,
        "atSec": 371,
        "title": "僧不坏净",
        "lines": [
          "当我们带著恭敬的心，向这群充满智慧的圣者合掌致敬、学习与分享时，"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "具足戒、定、慧、解脱、解脱知见，供养、恭敬、尊重之处，堪为世间无上福田。",
        "verseLabel": "《杂阿含经》第554经 · 五分功德与福田",
        "source": "../#sa554",
        "quoteKey": "S06b",
        "end": false
      },
      {
        "scene": "S06",
        "subtitle": 13,
        "atSec": 379,
        "title": "僧不坏净",
        "lines": [
          "就像是把最珍贵的善意种子，轻轻播种在世界上最肥沃的土壤里。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "具足戒、定、慧、解脱、解脱知见，供养、恭敬、尊重之处，堪为世间无上福田。",
        "verseLabel": "《杂阿含经》第554经 · 五分功德与福田",
        "source": "../#sa554",
        "quoteKey": "S06b",
        "end": false
      },
      {
        "scene": "S06",
        "subtitle": 14,
        "atSec": 385,
        "title": "僧不坏净",
        "lines": [
          "他们，正是这世间能让善意结出最丰硕果实的「无上福田」。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "具足戒、定、慧、解脱、解脱知见，供养、恭敬、尊重之处，堪为世间无上福田。",
        "verseLabel": "《杂阿含经》第554经 · 五分功德与福田",
        "source": "../#sa554",
        "quoteKey": "S06b",
        "end": false
      },
      {
        "scene": "S07",
        "subtitle": 1,
        "atSec": 391,
        "title": "圣戒成就",
        "lines": [
          "最后，这股让内心彻底安定的力量，是我们亲自守护的「圣戒成就」。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "具备圣者所爱戒：『无毁坏的、无瑕疵的、无污点的、无杂色的、自由的、智者所称赞的、不取著的、导向定的。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S07",
        "end": false
      },
      {
        "scene": "S07",
        "subtitle": 2,
        "atSec": 397,
        "title": "圣戒成就",
        "lines": [
          "戒律，并不是限制自由的锁链，而是这艘船最坚固、最可靠的船身。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "具备圣者所爱戒：『无毁坏的、无瑕疵的、无污点的、无杂色的、自由的、智者所称赞的、不取著的、导向定的。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S07",
        "end": false
      },
      {
        "scene": "S07",
        "subtitle": 3,
        "atSec": 403,
        "title": "圣戒成就",
        "lines": [
          "这艘船的木材是「无毁坏、无瑕疵」的，没有任何裂缝，"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "具备圣者所爱戒：『无毁坏的、无瑕疵的、无污点的、无杂色的、自由的、智者所称赞的、不取著的、导向定的。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S07",
        "end": false
      },
      {
        "scene": "S07",
        "subtitle": 4,
        "atSec": 409,
        "title": "圣戒成就",
        "lines": [
          "所以烦恼的苦水永远无法渗透进来；"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "具备圣者所爱戒：『无毁坏的、无瑕疵的、无污点的、无杂色的、自由的、智者所称赞的、不取著的、导向定的。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S07",
        "end": false
      },
      {
        "scene": "S07",
        "subtitle": 5,
        "atSec": 413,
        "title": "圣戒成就",
        "lines": [
          "它是「无污点、无杂色」的，让我们能挺起胸膛，活得光明磊落。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "具备圣者所爱戒：『无毁坏的、无瑕疵的、无污点的、无杂色的、自由的、智者所称赞的、不取著的、导向定的。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S07",
        "end": false
      },
      {
        "scene": "S07",
        "subtitle": 6,
        "atSec": 421,
        "title": "圣戒成就",
        "lines": [
          "佛陀说，这是一种「自由」的戒，"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "具备圣者所爱戒：『无毁坏的、无瑕疵的、无污点的、无杂色的、自由的、智者所称赞的、不取著的、导向定的。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S07",
        "end": false
      },
      {
        "scene": "S07",
        "subtitle": 7,
        "atSec": 423,
        "title": "圣戒成就",
        "lines": [
          "因为我们不再被坏习惯拉扯，也不再被罪恶感束缚。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "具备圣者所爱戒：『无毁坏的、无瑕疵的、无污点的、无杂色的、自由的、智者所称赞的、不取著的、导向定的。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S07",
        "end": false
      },
      {
        "scene": "S07",
        "subtitle": 8,
        "atSec": 429,
        "title": "圣戒成就",
        "lines": [
          "这份自律与清净，连最有智慧的人都会为你拍手称赞。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "具备圣者所爱戒：『无毁坏的、无瑕疵的、无污点的、无杂色的、自由的、智者所称赞的、不取著的、导向定的。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S07",
        "end": false
      },
      {
        "scene": "S07",
        "subtitle": 9,
        "atSec": 435,
        "title": "圣戒成就",
        "lines": [
          "我们持守它，并不是为了交换什么奖励，"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "具备圣者所爱戒：『无毁坏的、无瑕疵的、无污点的、无杂色的、自由的、智者所称赞的、不取著的、导向定的。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S07",
        "end": false
      },
      {
        "scene": "S07",
        "subtitle": 10,
        "atSec": 439,
        "title": "圣戒成就",
        "lines": [
          "而是因为唯有这份不心虚的平静，能让心像平静的湖面一样，"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "具备圣者所爱戒：『无毁坏的、无瑕疵的、无污点的、无杂色的、自由的、智者所称赞的、不取著的、导向定的。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S07",
        "end": false
      },
      {
        "scene": "S07",
        "subtitle": 11,
        "atSec": 443,
        "title": "圣戒成就",
        "lines": [
          "导向「定境」的深处。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "具备圣者所爱戒：『无毁坏的、无瑕疵的、无污点的、无杂色的、自由的、智者所称赞的、不取著的、导向定的。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S07",
        "end": false
      },
      {
        "scene": "S07",
        "subtitle": 12,
        "atSec": 445,
        "title": "圣戒成就",
        "lines": [
          "当这四股力量，佛、法、僧、戒，在我们心里汇聚成这座金色的防护罩时，"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "具备圣者所爱戒：『无毁坏的、无瑕疵的、无污点的、无杂色的、自由的、智者所称赞的、不取著的、导向定的。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S07",
        "end": false
      },
      {
        "scene": "S07",
        "subtitle": 13,
        "atSec": 453,
        "title": "圣戒成就",
        "lines": [
          "不论外面的风浪再大，这艘小船都已经获得了永远的平安。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "具备圣者所爱戒：『无毁坏的、无瑕疵的、无污点的、无杂色的、自由的、智者所称赞的、不取著的、导向定的。』",
        "verseLabel": "《相应部》55.1 · 庄春江译",
        "source": "../#sn55-1",
        "quoteKey": "S07",
        "end": false
      },
      {
        "scene": "S08",
        "subtitle": 1,
        "atSec": 459,
        "title": "六念",
        "lines": [
          "拥有「四不坏净」就像获得了生命中最强大的保险。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
        "dimensions": [
          1678,
          937
        ],
        "verse": "世尊说依四不坏净，增六念处，我悉成就，我当修习念佛功德，念法、念僧、念戒、念施、念天。",
        "verseLabel": "《杂阿含经》第554经",
        "source": "../#sa554",
        "quoteKey": "S08",
        "end": false
      },
      {
        "scene": "S08",
        "subtitle": 2,
        "atSec": 465,
        "title": "六念",
        "lines": [
          "但如果你正面临病痛、恐惧或不安的风浪时，该怎么办呢？"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
        "dimensions": [
          1678,
          937
        ],
        "verse": "世尊说依四不坏净，增六念处，我悉成就，我当修习念佛功德，念法、念僧、念戒、念施、念天。",
        "verseLabel": "《杂阿含经》第554经",
        "source": "../#sa554",
        "quoteKey": "S08",
        "end": false
      },
      {
        "scene": "S08",
        "subtitle": 3,
        "atSec": 469,
        "title": "六念",
        "lines": [
          "在杂阿含经554经中，诃梨聚落主长者在病痛中，学会了「六念」这门修法。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
        "dimensions": [
          1678,
          937
        ],
        "verse": "世尊说依四不坏净，增六念处，我悉成就，我当修习念佛功德，念法、念僧、念戒、念施、念天。",
        "verseLabel": "《杂阿含经》第554经",
        "source": "../#sa554",
        "quoteKey": "S08",
        "end": false
      },
      {
        "scene": "S08",
        "subtitle": 4,
        "atSec": 477,
        "title": "六念",
        "lines": [
          "这就像是把心转向四种已经拥有的宝藏：念佛、念法、念僧、念戒。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
        "dimensions": [
          1678,
          937
        ],
        "verse": "世尊说依四不坏净，增六念处，我悉成就，我当修习念佛功德，念法、念僧、念戒、念施、念天。",
        "verseLabel": "《杂阿含经》第554经",
        "source": "../#sa554",
        "quoteKey": "S08",
        "end": false
      },
      {
        "scene": "S08",
        "subtitle": 5,
        "atSec": 485,
        "title": "六念",
        "lines": [
          "每念一次，就像是在黑暗中点亮一盏灯，"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
        "dimensions": [
          1678,
          937
        ],
        "verse": "世尊说依四不坏净，增六念处，我悉成就，我当修习念佛功德，念法、念僧、念戒、念施、念天。",
        "verseLabel": "《杂阿含经》第554经",
        "source": "../#sa554",
        "quoteKey": "S08",
        "end": false
      },
      {
        "scene": "S08",
        "subtitle": 6,
        "atSec": 489,
        "title": "六念",
        "lines": [
          "让散乱的心重新校准，回到这四种清净的力量上。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
        "dimensions": [
          1678,
          937
        ],
        "verse": "世尊说依四不坏净，增六念处，我悉成就，我当修习念佛功德，念法、念僧、念戒、念施、念天。",
        "verseLabel": "《杂阿含经》第554经",
        "source": "../#sa554",
        "quoteKey": "S08",
        "end": false
      },
      {
        "scene": "S08",
        "subtitle": 7,
        "atSec": 495,
        "title": "六念",
        "lines": [
          "除此之外，还要加上两份温暖的练习："
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
        "dimensions": [
          1678,
          937
        ],
        "verse": "世尊说依四不坏净，增六念处，我悉成就，我当修习念佛功德，念法、念僧、念戒、念施、念天。",
        "verseLabel": "《杂阿含经》第554经",
        "source": "../#sa554",
        "quoteKey": "S08",
        "end": false
      },
      {
        "scene": "S08",
        "subtitle": 8,
        "atSec": 499,
        "title": "六念",
        "lines": [
          "「念布施」：回忆自己曾经分享、给予的快乐，让心变得开阔且富有；"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
        "dimensions": [
          1678,
          937
        ],
        "verse": "世尊说依四不坏净，增六念处，我悉成就，我当修习念佛功德，念法、念僧、念戒、念施、念天。",
        "verseLabel": "《杂阿含经》第554经",
        "source": "../#sa554",
        "quoteKey": "S08",
        "end": false
      },
      {
        "scene": "S08",
        "subtitle": 9,
        "atSec": 505,
        "title": "六念",
        "lines": [
          "「念天」：思惟那些因善行而发光的高尚生命，提醒自己也拥有同样的潜质。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
        "dimensions": [
          1678,
          937
        ],
        "verse": "世尊说依四不坏净，增六念处，我悉成就，我当修习念佛功德，念法、念僧、念戒、念施、念天。",
        "verseLabel": "《杂阿含经》第554经",
        "source": "../#sa554",
        "quoteKey": "S08",
        "end": false
      },
      {
        "scene": "S08",
        "subtitle": 10,
        "atSec": 513,
        "title": "六念",
        "lines": [
          "透过这六种思惟，你的心会超越身体的痛苦。这就是依四不坏净，增六念处。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
        "dimensions": [
          1678,
          937
        ],
        "verse": "世尊说依四不坏净，增六念处，我悉成就，我当修习念佛功德，念法、念僧、念戒、念施、念天。",
        "verseLabel": "《杂阿含经》第554经",
        "source": "../#sa554",
        "quoteKey": "S08",
        "end": false
      },
      {
        "scene": "S08",
        "subtitle": 11,
        "atSec": 521,
        "title": "六念",
        "lines": [
          "让原本坚固的信心，化为当下每一口呼吸的平静。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
        "dimensions": [
          1678,
          937
        ],
        "verse": "世尊说依四不坏净，增六念处，我悉成就，我当修习念佛功德，念法、念僧、念戒、念施、念天。",
        "verseLabel": "《杂阿含经》第554经",
        "source": "../#sa554",
        "quoteKey": "S08",
        "end": false
      },
      {
        "scene": "END",
        "subtitle": 1,
        "atSec": 525,
        "title": "收尾",
        "lines": [],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
        "dimensions": [
          1678,
          937
        ],
        "verse": "",
        "verseLabel": "",
        "source": null,
        "quoteKey": null,
        "end": true
      },
      {
        "scene": "afterword",
        "subtitle": 1,
        "atSec": null,
        "title": "制作说明｜温柔的起点",
        "lines": [
          "本绘本所呈现的内容，系以《相应部》55.1〈转轮王经〉为主，参照《杂阿含经》第61、554、843经所制作。",
          "为了让读者更亲近佛法，我们以图文并茂的方式，用白话语言说明经意。",
          "然而，绘本的诠释难免简略，无法完全涵盖原经的深义。解读仍请以原经文为准。",
          "我们诚挚地鼓励读者参阅原经文，细细品味佛陀的智慧与慈悲。",
          "也希望这本绘本能成为您走入经藏的起点。"
        ],
        "image": null,
        "dimensions": null,
        "verse": "",
        "verseLabel": "",
        "source": null,
        "afterword": true
      }
    ],
    "stringMap": {
      "佛不壞淨": "佛不坏净",
      "僧不壞淨": "僧不坏净",
      "內正思惟": "内正思惟",
      "六念": "六念",
      "四入流分": "四入流分",
      "從此以後，無論風雨，\n這艘船將永不沉沒。": "从此以后，无论风雨，\n这艘船将永不沉没。",
      "念佛": "念佛",
      "念僧": "念僧",
      "念天": "念天",
      "念戒": "念戒",
      "念施": "念施",
      "念法": "念法",
      "法不壞淨": "法不坏净",
      "法次法向": "法次法向",
      "涅槃": "涅槃",
      "聖戒成就": "圣戒成就",
      "聽聞正法": "听闻正法",
      "親近善友": "亲近善友",
      "隨信行": "随信行",
      "隨法行": "随法行",
      "須陀洹": "须陀洹"
    },
    "sceneTitles": {
      "S01": "随法行与随信行",
      "S02": "四入流分",
      "S03": "转轮王与圣弟子",
      "S04": "佛不坏净",
      "S05": "法不坏净",
      "S06": "僧不坏净",
      "S07": "圣戒成就",
      "S08": "六念",
      "END": "收尾",
      "afterword": "制作说明｜温柔的起点"
    },
    "artworkDescriptions": {
      "S01": "小猫随法行、兔子随信行，两条溪流合入须陀洹与涅槃的主流；原图四处标示完整保留。",
      "S02": "船上小猫与兔子，四张木牌分别写亲近善友、听闻正法、内正思惟、法次法向。",
      "S03": "左边转轮王坐在云上宝座、下方漩涡；右边衣著朴素的兔子在金色光罩中读书。",
      "S04": "远方佛像放射光芒，湖面小船载著小猫与兔子。",
      "S05": "书本发出光芒，小猫望远方、兔子手捧清水，乘船航行。",
      "S06": "小猫与兔子合掌乘船，右上鹿、象与田地完整可见。",
      "S07": "小猫持望远镜与兔子乘船，白色金光罩护住船身。",
      "S08": "小船航行在波浪中，六张原图木牌：念佛、念法、念僧、念戒、念施、念天。",
      "END": "沿用六念完整原图，覆盖六成五暗幕，显示两行收尾语。"
    }
  },
  "en": {
    "lang": "en",
    "bookTitle": "Four Unshakable Purities and Six Recollections",
    "totalPages": 95,
    "pages": [
      {
        "scene": "S01",
        "subtitle": 1,
        "atSec": 1,
        "title": "Followers of Teachings and Followers by Faith",
        "lines": [
          "Here beside the little river of practice, everyone begins in a slightly different place!"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
        "dimensions": [
          1679,
          937
        ],
        "verse": "“Mendicants, form is impermanent, decaying, and perishing. Feeling, perception, choices, and consciousness are impermanent, decaying, and perishing. Someone who has faith and confidence in these teachings is called a follower by faith. They’ve stepped into the sure path, they’ve stepped into the level of the true person, and they’ve passed beyond the level of the untrue person. They can’t do any deed which would make them be reborn in hell, the animal realm, or the ghost realm. They can’t die without realizing the fruit of stream-entry.\n\nSomeone who accepts these teachings after deliberating them with a degree of wisdom is called a follower of teachings. They’ve stepped into the sure path, they’ve stepped into the level of the true person, and they’ve passed beyond the level of the untrue person. They can’t do any deed which would make them be reborn in hell, the animal realm, or the ghost realm. They can’t die without realizing the fruit of stream-entry. Someone who understands and sees these principles is called a stream-enterer, not liable to be reborn in the underworld, assured, destined for awakening.”",
        "verseLabel": "SN 25.10 · The Aggregates — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 61, not a translation of that Chinese text",
        "source": "https://suttacentral.net/sn25.10/en/sujato",
        "quoteKey": "S01",
        "end": false,
        "index": 0,
        "sourceLabel": "SN 25.10 · The Aggregates — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 61, not a translation of that Chinese text",
        "quoteId": "sa61-followers"
      },
      {
        "scene": "S01",
        "subtitle": 2,
        "atSec": 7,
        "title": "Followers of Teachings and Followers by Faith",
        "lines": [
          "Look at this kitten in his graduation cap and gown, a ‘follower of teachings’."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
        "dimensions": [
          1679,
          937
        ],
        "verse": "“Mendicants, form is impermanent, decaying, and perishing. Feeling, perception, choices, and consciousness are impermanent, decaying, and perishing. Someone who has faith and confidence in these teachings is called a follower by faith. They’ve stepped into the sure path, they’ve stepped into the level of the true person, and they’ve passed beyond the level of the untrue person. They can’t do any deed which would make them be reborn in hell, the animal realm, or the ghost realm. They can’t die without realizing the fruit of stream-entry.\n\nSomeone who accepts these teachings after deliberating them with a degree of wisdom is called a follower of teachings. They’ve stepped into the sure path, they’ve stepped into the level of the true person, and they’ve passed beyond the level of the untrue person. They can’t do any deed which would make them be reborn in hell, the animal realm, or the ghost realm. They can’t die without realizing the fruit of stream-entry. Someone who understands and sees these principles is called a stream-enterer, not liable to be reborn in the underworld, assured, destined for awakening.”",
        "verseLabel": "SN 25.10 · The Aggregates — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 61, not a translation of that Chinese text",
        "source": "https://suttacentral.net/sn25.10/en/sujato",
        "quoteKey": "S01",
        "end": false,
        "index": 1,
        "sourceLabel": "SN 25.10 · The Aggregates — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 61, not a translation of that Chinese text",
        "quoteId": "sa61-followers"
      },
      {
        "scene": "S01",
        "subtitle": 3,
        "atSec": 11,
        "title": "Followers of Teachings and Followers by Faith",
        "lines": [
          "He has a sharp mind, and likes to examine everything closely with his magnifying glass and think it through."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
        "dimensions": [
          1679,
          937
        ],
        "verse": "“Mendicants, form is impermanent, decaying, and perishing. Feeling, perception, choices, and consciousness are impermanent, decaying, and perishing. Someone who has faith and confidence in these teachings is called a follower by faith. They’ve stepped into the sure path, they’ve stepped into the level of the true person, and they’ve passed beyond the level of the untrue person. They can’t do any deed which would make them be reborn in hell, the animal realm, or the ghost realm. They can’t die without realizing the fruit of stream-entry.\n\nSomeone who accepts these teachings after deliberating them with a degree of wisdom is called a follower of teachings. They’ve stepped into the sure path, they’ve stepped into the level of the true person, and they’ve passed beyond the level of the untrue person. They can’t do any deed which would make them be reborn in hell, the animal realm, or the ghost realm. They can’t die without realizing the fruit of stream-entry. Someone who understands and sees these principles is called a stream-enterer, not liable to be reborn in the underworld, assured, destined for awakening.”",
        "verseLabel": "SN 25.10 · The Aggregates — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 61, not a translation of that Chinese text",
        "source": "https://suttacentral.net/sn25.10/en/sujato",
        "quoteKey": "S01",
        "end": false,
        "index": 2,
        "sourceLabel": "SN 25.10 · The Aggregates — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 61, not a translation of that Chinese text",
        "quoteId": "sa61-followers"
      },
      {
        "scene": "S01",
        "subtitle": 4,
        "atSec": 19,
        "title": "Followers of Teachings and Followers by Faith",
        "lines": [
          "He follows the reasoning floating among the books, determined to understand life’s impermanence completely"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
        "dimensions": [
          1679,
          937
        ],
        "verse": "“Mendicants, form is impermanent, decaying, and perishing. Feeling, perception, choices, and consciousness are impermanent, decaying, and perishing. Someone who has faith and confidence in these teachings is called a follower by faith. They’ve stepped into the sure path, they’ve stepped into the level of the true person, and they’ve passed beyond the level of the untrue person. They can’t do any deed which would make them be reborn in hell, the animal realm, or the ghost realm. They can’t die without realizing the fruit of stream-entry.\n\nSomeone who accepts these teachings after deliberating them with a degree of wisdom is called a follower of teachings. They’ve stepped into the sure path, they’ve stepped into the level of the true person, and they’ve passed beyond the level of the untrue person. They can’t do any deed which would make them be reborn in hell, the animal realm, or the ghost realm. They can’t die without realizing the fruit of stream-entry. Someone who understands and sees these principles is called a stream-enterer, not liable to be reborn in the underworld, assured, destined for awakening.”",
        "verseLabel": "SN 25.10 · The Aggregates — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 61, not a translation of that Chinese text",
        "source": "https://suttacentral.net/sn25.10/en/sujato",
        "quoteKey": "S01",
        "end": false,
        "index": 3,
        "sourceLabel": "SN 25.10 · The Aggregates — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 61, not a translation of that Chinese text",
        "quoteId": "sa61-followers"
      },
      {
        "scene": "S01",
        "subtitle": 5,
        "atSec": 23,
        "title": "Followers of Teachings and Followers by Faith",
        "lines": [
          "before he feels ready to take his next step."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
        "dimensions": [
          1679,
          937
        ],
        "verse": "“Mendicants, form is impermanent, decaying, and perishing. Feeling, perception, choices, and consciousness are impermanent, decaying, and perishing. Someone who has faith and confidence in these teachings is called a follower by faith. They’ve stepped into the sure path, they’ve stepped into the level of the true person, and they’ve passed beyond the level of the untrue person. They can’t do any deed which would make them be reborn in hell, the animal realm, or the ghost realm. They can’t die without realizing the fruit of stream-entry.\n\nSomeone who accepts these teachings after deliberating them with a degree of wisdom is called a follower of teachings. They’ve stepped into the sure path, they’ve stepped into the level of the true person, and they’ve passed beyond the level of the untrue person. They can’t do any deed which would make them be reborn in hell, the animal realm, or the ghost realm. They can’t die without realizing the fruit of stream-entry. Someone who understands and sees these principles is called a stream-enterer, not liable to be reborn in the underworld, assured, destined for awakening.”",
        "verseLabel": "SN 25.10 · The Aggregates — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 61, not a translation of that Chinese text",
        "source": "https://suttacentral.net/sn25.10/en/sujato",
        "quoteKey": "S01",
        "end": false,
        "index": 4,
        "sourceLabel": "SN 25.10 · The Aggregates — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 61, not a translation of that Chinese text",
        "quoteId": "sa61-followers"
      },
      {
        "scene": "S01",
        "subtitle": 6,
        "atSec": 27,
        "title": "Followers of Teachings and Followers by Faith",
        "lines": [
          "On the other side is a little rabbit, a ‘follower by faith’, with clear eyes and his palms joined together."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
        "dimensions": [
          1679,
          937
        ],
        "verse": "“Mendicants, form is impermanent, decaying, and perishing. Feeling, perception, choices, and consciousness are impermanent, decaying, and perishing. Someone who has faith and confidence in these teachings is called a follower by faith. They’ve stepped into the sure path, they’ve stepped into the level of the true person, and they’ve passed beyond the level of the untrue person. They can’t do any deed which would make them be reborn in hell, the animal realm, or the ghost realm. They can’t die without realizing the fruit of stream-entry.\n\nSomeone who accepts these teachings after deliberating them with a degree of wisdom is called a follower of teachings. They’ve stepped into the sure path, they’ve stepped into the level of the true person, and they’ve passed beyond the level of the untrue person. They can’t do any deed which would make them be reborn in hell, the animal realm, or the ghost realm. They can’t die without realizing the fruit of stream-entry. Someone who understands and sees these principles is called a stream-enterer, not liable to be reborn in the underworld, assured, destined for awakening.”",
        "verseLabel": "SN 25.10 · The Aggregates — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 61, not a translation of that Chinese text",
        "source": "https://suttacentral.net/sn25.10/en/sujato",
        "quoteKey": "S01",
        "end": false,
        "index": 5,
        "sourceLabel": "SN 25.10 · The Aggregates — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 61, not a translation of that Chinese text",
        "quoteId": "sa61-followers"
      },
      {
        "scene": "S01",
        "subtitle": 7,
        "atSec": 33,
        "title": "Followers of Teachings and Followers by Faith",
        "lines": [
          "He does not reason things out quite like the kitten. But whenever he hears the pure teaching of the Buddha,"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
        "dimensions": [
          1679,
          937
        ],
        "verse": "“Mendicants, form is impermanent, decaying, and perishing. Feeling, perception, choices, and consciousness are impermanent, decaying, and perishing. Someone who has faith and confidence in these teachings is called a follower by faith. They’ve stepped into the sure path, they’ve stepped into the level of the true person, and they’ve passed beyond the level of the untrue person. They can’t do any deed which would make them be reborn in hell, the animal realm, or the ghost realm. They can’t die without realizing the fruit of stream-entry.\n\nSomeone who accepts these teachings after deliberating them with a degree of wisdom is called a follower of teachings. They’ve stepped into the sure path, they’ve stepped into the level of the true person, and they’ve passed beyond the level of the untrue person. They can’t do any deed which would make them be reborn in hell, the animal realm, or the ghost realm. They can’t die without realizing the fruit of stream-entry. Someone who understands and sees these principles is called a stream-enterer, not liable to be reborn in the underworld, assured, destined for awakening.”",
        "verseLabel": "SN 25.10 · The Aggregates — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 61, not a translation of that Chinese text",
        "source": "https://suttacentral.net/sn25.10/en/sujato",
        "quoteKey": "S01",
        "end": false,
        "index": 6,
        "sourceLabel": "SN 25.10 · The Aggregates — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 61, not a translation of that Chinese text",
        "quoteId": "sa61-followers"
      },
      {
        "scene": "S01",
        "subtitle": 8,
        "atSec": 39,
        "title": "Followers of Teachings and Followers by Faith",
        "lines": [
          "a deep, clear trust and steadiness arise naturally in his heart, and lotuses bloom all around him."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
        "dimensions": [
          1679,
          937
        ],
        "verse": "“Mendicants, form is impermanent, decaying, and perishing. Feeling, perception, choices, and consciousness are impermanent, decaying, and perishing. Someone who has faith and confidence in these teachings is called a follower by faith. They’ve stepped into the sure path, they’ve stepped into the level of the true person, and they’ve passed beyond the level of the untrue person. They can’t do any deed which would make them be reborn in hell, the animal realm, or the ghost realm. They can’t die without realizing the fruit of stream-entry.\n\nSomeone who accepts these teachings after deliberating them with a degree of wisdom is called a follower of teachings. They’ve stepped into the sure path, they’ve stepped into the level of the true person, and they’ve passed beyond the level of the untrue person. They can’t do any deed which would make them be reborn in hell, the animal realm, or the ghost realm. They can’t die without realizing the fruit of stream-entry. Someone who understands and sees these principles is called a stream-enterer, not liable to be reborn in the underworld, assured, destined for awakening.”",
        "verseLabel": "SN 25.10 · The Aggregates — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 61, not a translation of that Chinese text",
        "source": "https://suttacentral.net/sn25.10/en/sujato",
        "quoteKey": "S01",
        "end": false,
        "index": 7,
        "sourceLabel": "SN 25.10 · The Aggregates — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 61, not a translation of that Chinese text",
        "quoteId": "sa61-followers"
      },
      {
        "scene": "S01",
        "subtitle": 9,
        "atSec": 45,
        "title": "Followers of Teachings and Followers by Faith",
        "lines": [
          "Look! When these two different strengths meet in the main stream, both friends have gone beyond the ordinary person’s level."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
        "dimensions": [
          1679,
          937
        ],
        "verse": "“Mendicants, form is impermanent, decaying, and perishing. Feeling, perception, choices, and consciousness are impermanent, decaying, and perishing. Someone who has faith and confidence in these teachings is called a follower by faith. They’ve stepped into the sure path, they’ve stepped into the level of the true person, and they’ve passed beyond the level of the untrue person. They can’t do any deed which would make them be reborn in hell, the animal realm, or the ghost realm. They can’t die without realizing the fruit of stream-entry.\n\nSomeone who accepts these teachings after deliberating them with a degree of wisdom is called a follower of teachings. They’ve stepped into the sure path, they’ve stepped into the level of the true person, and they’ve passed beyond the level of the untrue person. They can’t do any deed which would make them be reborn in hell, the animal realm, or the ghost realm. They can’t die without realizing the fruit of stream-entry. Someone who understands and sees these principles is called a stream-enterer, not liable to be reborn in the underworld, assured, destined for awakening.”",
        "verseLabel": "SN 25.10 · The Aggregates — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 61, not a translation of that Chinese text",
        "source": "https://suttacentral.net/sn25.10/en/sujato",
        "quoteKey": "S01",
        "end": false,
        "index": 8,
        "sourceLabel": "SN 25.10 · The Aggregates — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 61, not a translation of that Chinese text",
        "quoteId": "sa61-followers"
      },
      {
        "scene": "S01",
        "subtitle": 10,
        "atSec": 53,
        "title": "Followers of Teachings and Followers by Faith",
        "lines": [
          "Whether it is the kitten’s wisdom of careful observation or the rabbit’s heartfelt trust,"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
        "dimensions": [
          1679,
          937
        ],
        "verse": "“Mendicants, form is impermanent, decaying, and perishing. Feeling, perception, choices, and consciousness are impermanent, decaying, and perishing. Someone who has faith and confidence in these teachings is called a follower by faith. They’ve stepped into the sure path, they’ve stepped into the level of the true person, and they’ve passed beyond the level of the untrue person. They can’t do any deed which would make them be reborn in hell, the animal realm, or the ghost realm. They can’t die without realizing the fruit of stream-entry.\n\nSomeone who accepts these teachings after deliberating them with a degree of wisdom is called a follower of teachings. They’ve stepped into the sure path, they’ve stepped into the level of the true person, and they’ve passed beyond the level of the untrue person. They can’t do any deed which would make them be reborn in hell, the animal realm, or the ghost realm. They can’t die without realizing the fruit of stream-entry. Someone who understands and sees these principles is called a stream-enterer, not liable to be reborn in the underworld, assured, destined for awakening.”",
        "verseLabel": "SN 25.10 · The Aggregates — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 61, not a translation of that Chinese text",
        "source": "https://suttacentral.net/sn25.10/en/sujato",
        "quoteKey": "S01",
        "end": false,
        "index": 9,
        "sourceLabel": "SN 25.10 · The Aggregates — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 61, not a translation of that Chinese text",
        "quoteId": "sa61-followers"
      },
      {
        "scene": "S01",
        "subtitle": 11,
        "atSec": 59,
        "title": "Followers of Teachings and Followers by Faith",
        "lines": [
          "with the same destination, following the main current, they have both become ‘stream-enterers’,"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
        "dimensions": [
          1679,
          937
        ],
        "verse": "“Mendicants, form is impermanent, decaying, and perishing. Feeling, perception, choices, and consciousness are impermanent, decaying, and perishing. Someone who has faith and confidence in these teachings is called a follower by faith. They’ve stepped into the sure path, they’ve stepped into the level of the true person, and they’ve passed beyond the level of the untrue person. They can’t do any deed which would make them be reborn in hell, the animal realm, or the ghost realm. They can’t die without realizing the fruit of stream-entry.\n\nSomeone who accepts these teachings after deliberating them with a degree of wisdom is called a follower of teachings. They’ve stepped into the sure path, they’ve stepped into the level of the true person, and they’ve passed beyond the level of the untrue person. They can’t do any deed which would make them be reborn in hell, the animal realm, or the ghost realm. They can’t die without realizing the fruit of stream-entry. Someone who understands and sees these principles is called a stream-enterer, not liable to be reborn in the underworld, assured, destined for awakening.”",
        "verseLabel": "SN 25.10 · The Aggregates — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 61, not a translation of that Chinese text",
        "source": "https://suttacentral.net/sn25.10/en/sujato",
        "quoteKey": "S01",
        "end": false,
        "index": 10,
        "sourceLabel": "SN 25.10 · The Aggregates — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 61, not a translation of that Chinese text",
        "quoteId": "sa61-followers"
      },
      {
        "scene": "S01",
        "subtitle": 12,
        "atSec": 65,
        "title": "Followers of Teachings and Followers by Faith",
        "lines": [
          "with death unable to interrupt their progress, certain to reach the warm, radiant stillness of ‘nirvana’ on the far shore!"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
        "dimensions": [
          1679,
          937
        ],
        "verse": "“Mendicants, form is impermanent, decaying, and perishing. Feeling, perception, choices, and consciousness are impermanent, decaying, and perishing. Someone who has faith and confidence in these teachings is called a follower by faith. They’ve stepped into the sure path, they’ve stepped into the level of the true person, and they’ve passed beyond the level of the untrue person. They can’t do any deed which would make them be reborn in hell, the animal realm, or the ghost realm. They can’t die without realizing the fruit of stream-entry.\n\nSomeone who accepts these teachings after deliberating them with a degree of wisdom is called a follower of teachings. They’ve stepped into the sure path, they’ve stepped into the level of the true person, and they’ve passed beyond the level of the untrue person. They can’t do any deed which would make them be reborn in hell, the animal realm, or the ghost realm. They can’t die without realizing the fruit of stream-entry. Someone who understands and sees these principles is called a stream-enterer, not liable to be reborn in the underworld, assured, destined for awakening.”",
        "verseLabel": "SN 25.10 · The Aggregates — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 61, not a translation of that Chinese text",
        "source": "https://suttacentral.net/sn25.10/en/sujato",
        "quoteKey": "S01",
        "end": false,
        "index": 11,
        "sourceLabel": "SN 25.10 · The Aggregates — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 61, not a translation of that Chinese text",
        "quoteId": "sa61-followers"
      },
      {
        "scene": "S02",
        "subtitle": 1,
        "atSec": 71,
        "title": "Four Factors for Stream-Entry",
        "lines": [
          "So how do we steer the little boat of our lives"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0395.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "“Sir, the factors for stream-entry are associating with true persons, listening to the true teaching, rational application of mind, and practicing in line with the teaching.”\n\n“Sir, the stream is simply this noble eightfold path, that is: right view, right purpose, right speech, right action, right livelihood, right effort, right mindfulness, and right immersion.”\n\n“Sir, anyone who possesses this noble eightfold path is called a stream-enterer, the venerable of such name and such clan.”",
        "verseLabel": "SN 55.5 · With Sāriputta (2nd) — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 843",
        "source": "https://suttacentral.net/sn55.5/en/sujato",
        "quoteKey": "S02",
        "end": false,
        "index": 12,
        "sourceLabel": "SN 55.5 · With Sāriputta (2nd) — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 843",
        "quoteId": "sa843-stream-factors"
      },
      {
        "scene": "S02",
        "subtitle": 2,
        "atSec": 75,
        "title": "Four Factors for Stream-Entry",
        "lines": [
          "into this great, clear river called the ‘noble eightfold path’?"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0395.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "“Sir, the factors for stream-entry are associating with true persons, listening to the true teaching, rational application of mind, and practicing in line with the teaching.”\n\n“Sir, the stream is simply this noble eightfold path, that is: right view, right purpose, right speech, right action, right livelihood, right effort, right mindfulness, and right immersion.”\n\n“Sir, anyone who possesses this noble eightfold path is called a stream-enterer, the venerable of such name and such clan.”",
        "verseLabel": "SN 55.5 · With Sāriputta (2nd) — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 843",
        "source": "https://suttacentral.net/sn55.5/en/sujato",
        "quoteKey": "S02",
        "end": false,
        "index": 13,
        "sourceLabel": "SN 55.5 · With Sāriputta (2nd) — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 843",
        "quoteId": "sa843-stream-factors"
      },
      {
        "scene": "S02",
        "subtitle": 3,
        "atSec": 79,
        "title": "Four Factors for Stream-Entry",
        "lines": [
          "The Buddha gave us a sailing guide called the ‘four factors for stream-entry’."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0395.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "“Sir, the factors for stream-entry are associating with true persons, listening to the true teaching, rational application of mind, and practicing in line with the teaching.”\n\n“Sir, the stream is simply this noble eightfold path, that is: right view, right purpose, right speech, right action, right livelihood, right effort, right mindfulness, and right immersion.”\n\n“Sir, anyone who possesses this noble eightfold path is called a stream-enterer, the venerable of such name and such clan.”",
        "verseLabel": "SN 55.5 · With Sāriputta (2nd) — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 843",
        "source": "https://suttacentral.net/sn55.5/en/sujato",
        "quoteKey": "S02",
        "end": false,
        "index": 14,
        "sourceLabel": "SN 55.5 · With Sāriputta (2nd) — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 843",
        "quoteId": "sa843-stream-factors"
      },
      {
        "scene": "S02",
        "subtitle": 4,
        "atSec": 83,
        "title": "Four Factors for Stream-Entry",
        "lines": [
          "First, find a guide who can hold up a lantern and show the way: ‘associate with good friends’."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0395.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "“Sir, the factors for stream-entry are associating with true persons, listening to the true teaching, rational application of mind, and practicing in line with the teaching.”\n\n“Sir, the stream is simply this noble eightfold path, that is: right view, right purpose, right speech, right action, right livelihood, right effort, right mindfulness, and right immersion.”\n\n“Sir, anyone who possesses this noble eightfold path is called a stream-enterer, the venerable of such name and such clan.”",
        "verseLabel": "SN 55.5 · With Sāriputta (2nd) — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 843",
        "source": "https://suttacentral.net/sn55.5/en/sujato",
        "quoteKey": "S02",
        "end": false,
        "index": 15,
        "sourceLabel": "SN 55.5 · With Sāriputta (2nd) — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 843",
        "quoteId": "sa843-stream-factors"
      },
      {
        "scene": "S02",
        "subtitle": 5,
        "atSec": 89,
        "title": "Four Factors for Stream-Entry",
        "lines": [
          "Next, study the chart they give you with care: ‘listen to the true teaching’."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0395.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "“Sir, the factors for stream-entry are associating with true persons, listening to the true teaching, rational application of mind, and practicing in line with the teaching.”\n\n“Sir, the stream is simply this noble eightfold path, that is: right view, right purpose, right speech, right action, right livelihood, right effort, right mindfulness, and right immersion.”\n\n“Sir, anyone who possesses this noble eightfold path is called a stream-enterer, the venerable of such name and such clan.”",
        "verseLabel": "SN 55.5 · With Sāriputta (2nd) — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 843",
        "source": "https://suttacentral.net/sn55.5/en/sujato",
        "quoteKey": "S02",
        "end": false,
        "index": 16,
        "sourceLabel": "SN 55.5 · With Sāriputta (2nd) — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 843",
        "quoteId": "sa843-stream-factors"
      },
      {
        "scene": "S02",
        "subtitle": 6,
        "atSec": 95,
        "title": "Four Factors for Stream-Entry",
        "lines": [
          "Once we have guidance from outside, we need to turn inward,"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0395.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "“Sir, the factors for stream-entry are associating with true persons, listening to the true teaching, rational application of mind, and practicing in line with the teaching.”\n\n“Sir, the stream is simply this noble eightfold path, that is: right view, right purpose, right speech, right action, right livelihood, right effort, right mindfulness, and right immersion.”\n\n“Sir, anyone who possesses this noble eightfold path is called a stream-enterer, the venerable of such name and such clan.”",
        "verseLabel": "SN 55.5 · With Sāriputta (2nd) — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 843",
        "source": "https://suttacentral.net/sn55.5/en/sujato",
        "quoteKey": "S02",
        "end": false,
        "index": 17,
        "sourceLabel": "SN 55.5 · With Sāriputta (2nd) — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 843",
        "quoteId": "sa843-stream-factors"
      },
      {
        "scene": "S02",
        "subtitle": 7,
        "atSec": 99,
        "title": "Four Factors for Stream-Entry",
        "lines": [
          "checking our compass with sound reasoning: ‘rational application of mind’."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0395.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "“Sir, the factors for stream-entry are associating with true persons, listening to the true teaching, rational application of mind, and practicing in line with the teaching.”\n\n“Sir, the stream is simply this noble eightfold path, that is: right view, right purpose, right speech, right action, right livelihood, right effort, right mindfulness, and right immersion.”\n\n“Sir, anyone who possesses this noble eightfold path is called a stream-enterer, the venerable of such name and such clan.”",
        "verseLabel": "SN 55.5 · With Sāriputta (2nd) — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 843",
        "source": "https://suttacentral.net/sn55.5/en/sujato",
        "quoteKey": "S02",
        "end": false,
        "index": 18,
        "sourceLabel": "SN 55.5 · With Sāriputta (2nd) — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 843",
        "quoteId": "sa843-stream-factors"
      },
      {
        "scene": "S02",
        "subtitle": 8,
        "atSec": 103,
        "title": "Four Factors for Stream-Entry",
        "lines": [
          "Finally comes the most important step: take the oars in your own paws"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0395.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "“Sir, the factors for stream-entry are associating with true persons, listening to the true teaching, rational application of mind, and practicing in line with the teaching.”\n\n“Sir, the stream is simply this noble eightfold path, that is: right view, right purpose, right speech, right action, right livelihood, right effort, right mindfulness, and right immersion.”\n\n“Sir, anyone who possesses this noble eightfold path is called a stream-enterer, the venerable of such name and such clan.”",
        "verseLabel": "SN 55.5 · With Sāriputta (2nd) — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 843",
        "source": "https://suttacentral.net/sn55.5/en/sujato",
        "quoteKey": "S02",
        "end": false,
        "index": 19,
        "sourceLabel": "SN 55.5 · With Sāriputta (2nd) — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 843",
        "quoteId": "sa843-stream-factors"
      },
      {
        "scene": "S02",
        "subtitle": 9,
        "atSec": 109,
        "title": "Four Factors for Stream-Entry",
        "lines": [
          "and actually row in daily life: ‘practice in line with the teaching’."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0395.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "“Sir, the factors for stream-entry are associating with true persons, listening to the true teaching, rational application of mind, and practicing in line with the teaching.”\n\n“Sir, the stream is simply this noble eightfold path, that is: right view, right purpose, right speech, right action, right livelihood, right effort, right mindfulness, and right immersion.”\n\n“Sir, anyone who possesses this noble eightfold path is called a stream-enterer, the venerable of such name and such clan.”",
        "verseLabel": "SN 55.5 · With Sāriputta (2nd) — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 843",
        "source": "https://suttacentral.net/sn55.5/en/sujato",
        "quoteKey": "S02",
        "end": false,
        "index": 20,
        "sourceLabel": "SN 55.5 · With Sāriputta (2nd) — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 843",
        "quoteId": "sa843-stream-factors"
      },
      {
        "scene": "S03",
        "subtitle": 1,
        "atSec": 113,
        "title": "The Wheel-Turning Monarch and the Noble Disciple",
        "lines": [
          "Imagine someone who has all the wealth and power in the world,"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0396.jpeg",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "“Mendicants, suppose a wheel-turning monarch were to rule as sovereign lord over these four continents. And when his body breaks up, after death, he’s reborn in a good place, a heavenly realm, in the company of the gods of the thirty-three. There he amuses himself in the Garden of Delight, escorted by a band of nymphs, and supplied and provided with the five kinds of heavenly sensual stimulation. Still, as he’s lacking four things, he’s not exempt from hell, the animal realm, or the ghost realm. He’s not exempt from places of loss, bad places, the underworld.\n\nNow suppose a noble disciple wears rags and feeds on scraps of almsfood. Still, as they have four things, they’re exempt from hell, the animal realm, or the ghost realm. They’re exempt from places of loss, bad places, the underworld. What four?",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S03",
        "end": false,
        "index": 21,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-monarch",
        "citationAddition": "English excerpt supplied for the original scene’s source-only citation; Traditional Chinese verse body remains empty."
      },
      {
        "scene": "S03",
        "subtitle": 2,
        "atSec": 119,
        "title": "The Wheel-Turning Monarch and the Noble Disciple",
        "lines": [
          "and who can even go to heaven after death and enjoy endless celebrations."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0396.jpeg",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "“Mendicants, suppose a wheel-turning monarch were to rule as sovereign lord over these four continents. And when his body breaks up, after death, he’s reborn in a good place, a heavenly realm, in the company of the gods of the thirty-three. There he amuses himself in the Garden of Delight, escorted by a band of nymphs, and supplied and provided with the five kinds of heavenly sensual stimulation. Still, as he’s lacking four things, he’s not exempt from hell, the animal realm, or the ghost realm. He’s not exempt from places of loss, bad places, the underworld.\n\nNow suppose a noble disciple wears rags and feeds on scraps of almsfood. Still, as they have four things, they’re exempt from hell, the animal realm, or the ghost realm. They’re exempt from places of loss, bad places, the underworld. What four?",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S03",
        "end": false,
        "index": 22,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-monarch",
        "citationAddition": "English excerpt supplied for the original scene’s source-only citation; Traditional Chinese verse body remains empty."
      },
      {
        "scene": "S03",
        "subtitle": 3,
        "atSec": 123,
        "title": "The Wheel-Turning Monarch and the Noble Disciple",
        "lines": [
          "Would that person be the safest of all? The Buddha shakes his head and says, ‘No.’"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0396.jpeg",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "“Mendicants, suppose a wheel-turning monarch were to rule as sovereign lord over these four continents. And when his body breaks up, after death, he’s reborn in a good place, a heavenly realm, in the company of the gods of the thirty-three. There he amuses himself in the Garden of Delight, escorted by a band of nymphs, and supplied and provided with the five kinds of heavenly sensual stimulation. Still, as he’s lacking four things, he’s not exempt from hell, the animal realm, or the ghost realm. He’s not exempt from places of loss, bad places, the underworld.\n\nNow suppose a noble disciple wears rags and feeds on scraps of almsfood. Still, as they have four things, they’re exempt from hell, the animal realm, or the ghost realm. They’re exempt from places of loss, bad places, the underworld. What four?",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S03",
        "end": false,
        "index": 23,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-monarch",
        "citationAddition": "English excerpt supplied for the original scene’s source-only citation; Traditional Chinese verse body remains empty."
      },
      {
        "scene": "S03",
        "subtitle": 4,
        "atSec": 129,
        "title": "The Wheel-Turning Monarch and the Noble Disciple",
        "lines": [
          "Like the wheel-turning monarch on the left, who rules over his realm:"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0396.jpeg",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "“Mendicants, suppose a wheel-turning monarch were to rule as sovereign lord over these four continents. And when his body breaks up, after death, he’s reborn in a good place, a heavenly realm, in the company of the gods of the thirty-three. There he amuses himself in the Garden of Delight, escorted by a band of nymphs, and supplied and provided with the five kinds of heavenly sensual stimulation. Still, as he’s lacking four things, he’s not exempt from hell, the animal realm, or the ghost realm. He’s not exempt from places of loss, bad places, the underworld.\n\nNow suppose a noble disciple wears rags and feeds on scraps of almsfood. Still, as they have four things, they’re exempt from hell, the animal realm, or the ghost realm. They’re exempt from places of loss, bad places, the underworld. What four?",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S03",
        "end": false,
        "index": 24,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-monarch",
        "citationAddition": "English excerpt supplied for the original scene’s source-only citation; Traditional Chinese verse body remains empty."
      },
      {
        "scene": "S03",
        "subtitle": 5,
        "atSec": 133,
        "title": "The Wheel-Turning Monarch and the Noble Disciple",
        "lines": [
          "he may have everything, yet without a true refuge in his heart, beneath his throne"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0396.jpeg",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "“Mendicants, suppose a wheel-turning monarch were to rule as sovereign lord over these four continents. And when his body breaks up, after death, he’s reborn in a good place, a heavenly realm, in the company of the gods of the thirty-three. There he amuses himself in the Garden of Delight, escorted by a band of nymphs, and supplied and provided with the five kinds of heavenly sensual stimulation. Still, as he’s lacking four things, he’s not exempt from hell, the animal realm, or the ghost realm. He’s not exempt from places of loss, bad places, the underworld.\n\nNow suppose a noble disciple wears rags and feeds on scraps of almsfood. Still, as they have four things, they’re exempt from hell, the animal realm, or the ghost realm. They’re exempt from places of loss, bad places, the underworld. What four?",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S03",
        "end": false,
        "index": 25,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-monarch",
        "citationAddition": "English excerpt supplied for the original scene’s source-only citation; Traditional Chinese verse body remains empty."
      },
      {
        "scene": "S03",
        "subtitle": 6,
        "atSec": 139,
        "title": "The Wheel-Turning Monarch and the Noble Disciple",
        "lines": [
          "there are still hidden traps leading into the depths of suffering: hell, the animal realm, and the ghost realm."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0396.jpeg",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "“Mendicants, suppose a wheel-turning monarch were to rule as sovereign lord over these four continents. And when his body breaks up, after death, he’s reborn in a good place, a heavenly realm, in the company of the gods of the thirty-three. There he amuses himself in the Garden of Delight, escorted by a band of nymphs, and supplied and provided with the five kinds of heavenly sensual stimulation. Still, as he’s lacking four things, he’s not exempt from hell, the animal realm, or the ghost realm. He’s not exempt from places of loss, bad places, the underworld.\n\nNow suppose a noble disciple wears rags and feeds on scraps of almsfood. Still, as they have four things, they’re exempt from hell, the animal realm, or the ghost realm. They’re exempt from places of loss, bad places, the underworld. What four?",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S03",
        "end": false,
        "index": 26,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-monarch",
        "citationAddition": "English excerpt supplied for the original scene’s source-only citation; Traditional Chinese verse body remains empty."
      },
      {
        "scene": "S03",
        "subtitle": 7,
        "atSec": 145,
        "title": "The Wheel-Turning Monarch and the Noble Disciple",
        "lines": [
          "Now look at the noble disciple on the right. He may have only simple food to eat"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0396.jpeg",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "“Mendicants, suppose a wheel-turning monarch were to rule as sovereign lord over these four continents. And when his body breaks up, after death, he’s reborn in a good place, a heavenly realm, in the company of the gods of the thirty-three. There he amuses himself in the Garden of Delight, escorted by a band of nymphs, and supplied and provided with the five kinds of heavenly sensual stimulation. Still, as he’s lacking four things, he’s not exempt from hell, the animal realm, or the ghost realm. He’s not exempt from places of loss, bad places, the underworld.\n\nNow suppose a noble disciple wears rags and feeds on scraps of almsfood. Still, as they have four things, they’re exempt from hell, the animal realm, or the ghost realm. They’re exempt from places of loss, bad places, the underworld. What four?",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S03",
        "end": false,
        "index": 27,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-monarch",
        "citationAddition": "English excerpt supplied for the original scene’s source-only citation; Traditional Chinese verse body remains empty."
      },
      {
        "scene": "S03",
        "subtitle": 8,
        "atSec": 151,
        "title": "The Wheel-Turning Monarch and the Noble Disciple",
        "lines": [
          "and an old, patched cloak to wear, yet in his heart he has four indestructible shelters!"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0396.jpeg",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "“Mendicants, suppose a wheel-turning monarch were to rule as sovereign lord over these four continents. And when his body breaks up, after death, he’s reborn in a good place, a heavenly realm, in the company of the gods of the thirty-three. There he amuses himself in the Garden of Delight, escorted by a band of nymphs, and supplied and provided with the five kinds of heavenly sensual stimulation. Still, as he’s lacking four things, he’s not exempt from hell, the animal realm, or the ghost realm. He’s not exempt from places of loss, bad places, the underworld.\n\nNow suppose a noble disciple wears rags and feeds on scraps of almsfood. Still, as they have four things, they’re exempt from hell, the animal realm, or the ghost realm. They’re exempt from places of loss, bad places, the underworld. What four?",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S03",
        "end": false,
        "index": 28,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-monarch",
        "citationAddition": "English excerpt supplied for the original scene’s source-only citation; Traditional Chinese verse body remains empty."
      },
      {
        "scene": "S03",
        "subtitle": 9,
        "atSec": 159,
        "title": "The Wheel-Turning Monarch and the Noble Disciple",
        "lines": [
          "These four strengths become a golden shield,"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0396.jpeg",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "“Mendicants, suppose a wheel-turning monarch were to rule as sovereign lord over these four continents. And when his body breaks up, after death, he’s reborn in a good place, a heavenly realm, in the company of the gods of the thirty-three. There he amuses himself in the Garden of Delight, escorted by a band of nymphs, and supplied and provided with the five kinds of heavenly sensual stimulation. Still, as he’s lacking four things, he’s not exempt from hell, the animal realm, or the ghost realm. He’s not exempt from places of loss, bad places, the underworld.\n\nNow suppose a noble disciple wears rags and feeds on scraps of almsfood. Still, as they have four things, they’re exempt from hell, the animal realm, or the ghost realm. They’re exempt from places of loss, bad places, the underworld. What four?",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S03",
        "end": false,
        "index": 29,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-monarch",
        "citationAddition": "English excerpt supplied for the original scene’s source-only citation; Traditional Chinese verse body remains empty."
      },
      {
        "scene": "S03",
        "subtitle": 10,
        "atSec": 163,
        "title": "The Wheel-Turning Monarch and the Noble Disciple",
        "lines": [
          "cutting off every possibility of falling into those depths of suffering and bringing him true freedom."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0396.jpeg",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "“Mendicants, suppose a wheel-turning monarch were to rule as sovereign lord over these four continents. And when his body breaks up, after death, he’s reborn in a good place, a heavenly realm, in the company of the gods of the thirty-three. There he amuses himself in the Garden of Delight, escorted by a band of nymphs, and supplied and provided with the five kinds of heavenly sensual stimulation. Still, as he’s lacking four things, he’s not exempt from hell, the animal realm, or the ghost realm. He’s not exempt from places of loss, bad places, the underworld.\n\nNow suppose a noble disciple wears rags and feeds on scraps of almsfood. Still, as they have four things, they’re exempt from hell, the animal realm, or the ghost realm. They’re exempt from places of loss, bad places, the underworld. What four?",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S03",
        "end": false,
        "index": 30,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-monarch",
        "citationAddition": "English excerpt supplied for the original scene’s source-only citation; Traditional Chinese verse body remains empty."
      },
      {
        "scene": "S03",
        "subtitle": 11,
        "atSec": 169,
        "title": "The Wheel-Turning Monarch and the Noble Disciple",
        "lines": [
          "What are these four wondrous strengths, greater even than all the wealth and power in the world?"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0396.jpeg",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "“Mendicants, suppose a wheel-turning monarch were to rule as sovereign lord over these four continents. And when his body breaks up, after death, he’s reborn in a good place, a heavenly realm, in the company of the gods of the thirty-three. There he amuses himself in the Garden of Delight, escorted by a band of nymphs, and supplied and provided with the five kinds of heavenly sensual stimulation. Still, as he’s lacking four things, he’s not exempt from hell, the animal realm, or the ghost realm. He’s not exempt from places of loss, bad places, the underworld.\n\nNow suppose a noble disciple wears rags and feeds on scraps of almsfood. Still, as they have four things, they’re exempt from hell, the animal realm, or the ghost realm. They’re exempt from places of loss, bad places, the underworld. What four?",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S03",
        "end": false,
        "index": 31,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-monarch",
        "citationAddition": "English excerpt supplied for the original scene’s source-only citation; Traditional Chinese verse body remains empty."
      },
      {
        "scene": "S04",
        "subtitle": 1,
        "atSec": 175,
        "title": "Unshakable Confidence in the Buddha",
        "lines": [
          "The first strength that makes the heart firm and unshakable is deep trust in the Buddha: ‘unshakable confidence in the Buddha’."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "It’s when a noble disciple has experiential confidence in the Buddha: ‘That Blessed One is perfected, a fully awakened Buddha, accomplished in knowledge and conduct, holy, knower of the world, supreme guide for those fit for training, teacher of gods and humans, awakened, blessed.’",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S04",
        "end": false,
        "index": 32,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-buddha"
      },
      {
        "scene": "S04",
        "subtitle": 2,
        "atSec": 183,
        "title": "Unshakable Confidence in the Buddha",
        "lines": [
          "Who is the Buddha? More than an image on an altar, he is the most accomplished guide for life."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "It’s when a noble disciple has experiential confidence in the Buddha: ‘That Blessed One is perfected, a fully awakened Buddha, accomplished in knowledge and conduct, holy, knower of the world, supreme guide for those fit for training, teacher of gods and humans, awakened, blessed.’",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S04",
        "end": false,
        "index": 33,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-buddha"
      },
      {
        "scene": "S04",
        "subtitle": 3,
        "atSec": 189,
        "title": "Unshakable Confidence in the Buddha",
        "lines": [
          "As a ‘perfected one’, he has broken every chain of suffering and deserves our most heartfelt respect."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "It’s when a noble disciple has experiential confidence in the Buddha: ‘That Blessed One is perfected, a fully awakened Buddha, accomplished in knowledge and conduct, holy, knower of the world, supreme guide for those fit for training, teacher of gods and humans, awakened, blessed.’",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S04",
        "end": false,
        "index": 34,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-buddha"
      },
      {
        "scene": "S04",
        "subtitle": 4,
        "atSec": 197,
        "title": "Unshakable Confidence in the Buddha",
        "lines": [
          "As a ‘fully awakened Buddha’, he has seen the truth of how the world works through his own wisdom."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "It’s when a noble disciple has experiential confidence in the Buddha: ‘That Blessed One is perfected, a fully awakened Buddha, accomplished in knowledge and conduct, holy, knower of the world, supreme guide for those fit for training, teacher of gods and humans, awakened, blessed.’",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S04",
        "end": false,
        "index": 35,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-buddha"
      },
      {
        "scene": "S04",
        "subtitle": 5,
        "atSec": 203,
        "title": "Unshakable Confidence in the Buddha",
        "lines": [
          "His actions match his words, with wisdom and conduct in complete harmony: ‘accomplished in knowledge and conduct’."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "It’s when a noble disciple has experiential confidence in the Buddha: ‘That Blessed One is perfected, a fully awakened Buddha, accomplished in knowledge and conduct, holy, knower of the world, supreme guide for those fit for training, teacher of gods and humans, awakened, blessed.’",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S04",
        "end": false,
        "index": 36,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-buddha"
      },
      {
        "scene": "S04",
        "subtitle": 6,
        "atSec": 209,
        "title": "Unshakable Confidence in the Buddha",
        "lines": [
          "He has traveled the safest path to freedom, never turning back: the ‘Well-Gone One’."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "It’s when a noble disciple has experiential confidence in the Buddha: ‘That Blessed One is perfected, a fully awakened Buddha, accomplished in knowledge and conduct, holy, knower of the world, supreme guide for those fit for training, teacher of gods and humans, awakened, blessed.’",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S04",
        "end": false,
        "index": 37,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-buddha"
      },
      {
        "scene": "S04",
        "subtitle": 7,
        "atSec": 215,
        "title": "Unshakable Confidence in the Buddha",
        "lines": [
          "He understands this complex world of ours completely: ‘knower of the world’."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "It’s when a noble disciple has experiential confidence in the Buddha: ‘That Blessed One is perfected, a fully awakened Buddha, accomplished in knowledge and conduct, holy, knower of the world, supreme guide for those fit for training, teacher of gods and humans, awakened, blessed.’",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S04",
        "end": false,
        "index": 38,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-buddha"
      },
      {
        "scene": "S04",
        "subtitle": 8,
        "atSec": 219,
        "title": "Unshakable Confidence in the Buddha",
        "lines": [
          "For minds that are difficult to train, he is the most patient teacher: ‘supreme guide for those fit for training’."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "It’s when a noble disciple has experiential confidence in the Buddha: ‘That Blessed One is perfected, a fully awakened Buddha, accomplished in knowledge and conduct, holy, knower of the world, supreme guide for those fit for training, teacher of gods and humans, awakened, blessed.’",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S04",
        "end": false,
        "index": 39,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-buddha"
      },
      {
        "scene": "S04",
        "subtitle": 9,
        "atSec": 227,
        "title": "Unshakable Confidence in the Buddha",
        "lines": [
          "For gods in the heavens and for us here on earth, he is the ‘teacher of gods and humans’, showing the way."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "It’s when a noble disciple has experiential confidence in the Buddha: ‘That Blessed One is perfected, a fully awakened Buddha, accomplished in knowledge and conduct, holy, knower of the world, supreme guide for those fit for training, teacher of gods and humans, awakened, blessed.’",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S04",
        "end": false,
        "index": 40,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-buddha"
      },
      {
        "scene": "S04",
        "subtitle": 10,
        "atSec": 233,
        "title": "Unshakable Confidence in the Buddha",
        "lines": [
          "He is the fully ‘awakened’ Buddha, and the ‘Blessed One’, the most precious and honored elder in the world."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "It’s when a noble disciple has experiential confidence in the Buddha: ‘That Blessed One is perfected, a fully awakened Buddha, accomplished in knowledge and conduct, holy, knower of the world, supreme guide for those fit for training, teacher of gods and humans, awakened, blessed.’",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S04",
        "end": false,
        "index": 41,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-buddha"
      },
      {
        "scene": "S04",
        "subtitle": 11,
        "atSec": 241,
        "title": "Unshakable Confidence in the Buddha",
        "lines": [
          "When we hold these ten radiant qualities of the Buddha in our hearts,"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "It’s when a noble disciple has experiential confidence in the Buddha: ‘That Blessed One is perfected, a fully awakened Buddha, accomplished in knowledge and conduct, holy, knower of the world, supreme guide for those fit for training, teacher of gods and humans, awakened, blessed.’",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S04",
        "end": false,
        "index": 42,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-buddha"
      },
      {
        "scene": "S04",
        "subtitle": 12,
        "atSec": 243,
        "title": "Unshakable Confidence in the Buddha",
        "lines": [
          "it is like seeing a lighthouse that never goes dark upon the night sea. Fear no longer makes our little boat tremble."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "It’s when a noble disciple has experiential confidence in the Buddha: ‘That Blessed One is perfected, a fully awakened Buddha, accomplished in knowledge and conduct, holy, knower of the world, supreme guide for those fit for training, teacher of gods and humans, awakened, blessed.’",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S04",
        "end": false,
        "index": 43,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-buddha"
      },
      {
        "scene": "S05",
        "subtitle": 1,
        "atSec": 251,
        "title": "Unshakable Confidence in the Teaching",
        "lines": [
          "The second unshakable strength is complete trust in the true teaching: ‘unshakable confidence in the teaching’."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0399.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "They have experiential confidence in the teaching: ‘The teaching is well explained by the Buddha—apparent in the present life, immediately effective, inviting inspection, relevant, so that sensible people can know it for themselves.’",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S05",
        "end": false,
        "index": 44,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-teaching"
      },
      {
        "scene": "S05",
        "subtitle": 2,
        "atSec": 257,
        "title": "Unshakable Confidence in the Teaching",
        "lines": [
          "The Buddha’s teaching is a wonderfully clear chart to guide our journey, rather than some mysterious spell."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0399.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "They have experiential confidence in the teaching: ‘The teaching is well explained by the Buddha—apparent in the present life, immediately effective, inviting inspection, relevant, so that sensible people can know it for themselves.’",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S05",
        "end": false,
        "index": 45,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-teaching"
      },
      {
        "scene": "S05",
        "subtitle": 3,
        "atSec": 263,
        "title": "Unshakable Confidence in the Teaching",
        "lines": [
          "This truth is ‘well explained’: the Buddha has drawn the route clearly, keeping nothing hidden."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0399.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "They have experiential confidence in the teaching: ‘The teaching is well explained by the Buddha—apparent in the present life, immediately effective, inviting inspection, relevant, so that sensible people can know it for themselves.’",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S05",
        "end": false,
        "index": 46,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-teaching"
      },
      {
        "scene": "S05",
        "subtitle": 4,
        "atSec": 269,
        "title": "Unshakable Confidence in the Teaching",
        "lines": [
          "We do not have to wait for another life for it to work. It is ‘immediately effective’, without waiting for a particular time."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0399.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "They have experiential confidence in the teaching: ‘The teaching is well explained by the Buddha—apparent in the present life, immediately effective, inviting inspection, relevant, so that sensible people can know it for themselves.’",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S05",
        "end": false,
        "index": 47,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-teaching"
      },
      {
        "scene": "S05",
        "subtitle": 5,
        "atSec": 275,
        "title": "Unshakable Confidence in the Teaching",
        "lines": [
          "When you put it into practice here and now, you can see the changes for yourself."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0399.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "They have experiential confidence in the teaching: ‘The teaching is well explained by the Buddha—apparent in the present life, immediately effective, inviting inspection, relevant, so that sensible people can know it for themselves.’",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S05",
        "end": false,
        "index": 48,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-teaching"
      },
      {
        "scene": "S05",
        "subtitle": 6,
        "atSec": 279,
        "title": "Unshakable Confidence in the Teaching",
        "lines": [
          "The Buddha never forces us to believe blindly. This river always leaves its door open,"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0399.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "They have experiential confidence in the teaching: ‘The teaching is well explained by the Buddha—apparent in the present life, immediately effective, inviting inspection, relevant, so that sensible people can know it for themselves.’",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S05",
        "end": false,
        "index": 49,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-teaching"
      },
      {
        "scene": "S05",
        "subtitle": 7,
        "atSec": 285,
        "title": "Unshakable Confidence in the Teaching",
        "lines": [
          "inviting the whole world: ‘Come and see for yourself!’"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0399.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "They have experiential confidence in the teaching: ‘The teaching is well explained by the Buddha—apparent in the present life, immediately effective, inviting inspection, relevant, so that sensible people can know it for themselves.’",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S05",
        "end": false,
        "index": 50,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-teaching"
      },
      {
        "scene": "S05",
        "subtitle": 8,
        "atSec": 289,
        "title": "Unshakable Confidence in the Teaching",
        "lines": [
          "This current of truth can guide us,"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0399.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "They have experiential confidence in the teaching: ‘The teaching is well explained by the Buddha—apparent in the present life, immediately effective, inviting inspection, relevant, so that sensible people can know it for themselves.’",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S05",
        "end": false,
        "index": 51,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-teaching"
      },
      {
        "scene": "S05",
        "subtitle": 9,
        "atSec": 293,
        "title": "Unshakable Confidence in the Teaching",
        "lines": [
          "steadily carrying our little boat toward the far shore beyond suffering."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0399.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "They have experiential confidence in the teaching: ‘The teaching is well explained by the Buddha—apparent in the present life, immediately effective, inviting inspection, relevant, so that sensible people can know it for themselves.’",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S05",
        "end": false,
        "index": 52,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-teaching"
      },
      {
        "scene": "S05",
        "subtitle": 10,
        "atSec": 297,
        "title": "Unshakable Confidence in the Teaching",
        "lines": [
          "Yet no description of how sweet the water tastes can help. Like the coolness of drinking water, the truth must be experienced firsthand."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0399.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "They have experiential confidence in the teaching: ‘The teaching is well explained by the Buddha—apparent in the present life, immediately effective, inviting inspection, relevant, so that sensible people can know it for themselves.’",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S05",
        "end": false,
        "index": 53,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-teaching"
      },
      {
        "scene": "S05",
        "subtitle": 11,
        "atSec": 305,
        "title": "Unshakable Confidence in the Teaching",
        "lines": [
          "Once you have taken that cool drink for yourself, you will no longer doubt this route."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0399.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "They have experiential confidence in the teaching: ‘The teaching is well explained by the Buddha—apparent in the present life, immediately effective, inviting inspection, relevant, so that sensible people can know it for themselves.’",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S05",
        "end": false,
        "index": 54,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-teaching"
      },
      {
        "scene": "S06",
        "subtitle": 1,
        "atSec": 311,
        "title": "Unshakable Confidence in the Saṅgha",
        "lines": [
          "The third strength that brings us such reassurance is deep respect and trust in the Saṅgha: ‘unshakable confidence in the Saṅgha’."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "They have experiential confidence in the Saṅgha: ‘The Saṅgha of the Buddha’s disciples is practicing the way that’s good, direct, systematic, and proper. It consists of the four pairs, the eight individual persons. This is the Saṅgha of the Buddha’s disciples that is worthy of offerings dedicated to the gods, worthy of hospitality, worthy of a religious donation, worthy of greeting with cupped palms, and is the supreme field of merit for the world.’",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S06",
        "end": false,
        "index": 55,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-sangha"
      },
      {
        "scene": "S06",
        "subtitle": 2,
        "atSec": 319,
        "title": "Unshakable Confidence in the Saṅgha",
        "lines": [
          "Here, the Saṅgha means more than ordinary travelers."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "They have experiential confidence in the Saṅgha: ‘The Saṅgha of the Buddha’s disciples is practicing the way that’s good, direct, systematic, and proper. It consists of the four pairs, the eight individual persons. This is the Saṅgha of the Buddha’s disciples that is worthy of offerings dedicated to the gods, worthy of hospitality, worthy of a religious donation, worthy of greeting with cupped palms, and is the supreme field of merit for the world.’",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S06",
        "end": false,
        "index": 56,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-sangha"
      },
      {
        "scene": "S06",
        "subtitle": 3,
        "atSec": 323,
        "title": "Unshakable Confidence in the Saṅgha",
        "lines": [
          "It means those ahead of us who are successfully following the path to freedom."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "They have experiential confidence in the Saṅgha: ‘The Saṅgha of the Buddha’s disciples is practicing the way that’s good, direct, systematic, and proper. It consists of the four pairs, the eight individual persons. This is the Saṅgha of the Buddha’s disciples that is worthy of offerings dedicated to the gods, worthy of hospitality, worthy of a religious donation, worthy of greeting with cupped palms, and is the supreme field of merit for the world.’",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S06",
        "end": false,
        "index": 57,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-sangha"
      },
      {
        "scene": "S06",
        "subtitle": 4,
        "atSec": 327,
        "title": "Unshakable Confidence in the Saṅgha",
        "lines": [
          "They have followed the Buddha’s directions, sailing honestly and uprightly, without straying off course."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "They have experiential confidence in the Saṅgha: ‘The Saṅgha of the Buddha’s disciples is practicing the way that’s good, direct, systematic, and proper. It consists of the four pairs, the eight individual persons. This is the Saṅgha of the Buddha’s disciples that is worthy of offerings dedicated to the gods, worthy of hospitality, worthy of a religious donation, worthy of greeting with cupped palms, and is the supreme field of merit for the world.’",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S06",
        "end": false,
        "index": 58,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-sangha"
      },
      {
        "scene": "S06",
        "subtitle": 5,
        "atSec": 333,
        "title": "Unshakable Confidence in the Saṅgha",
        "lines": [
          "They practice the way that is ‘good, direct, systematic, and proper’."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "They have experiential confidence in the Saṅgha: ‘The Saṅgha of the Buddha’s disciples is practicing the way that’s good, direct, systematic, and proper. It consists of the four pairs, the eight individual persons. This is the Saṅgha of the Buddha’s disciples that is worthy of offerings dedicated to the gods, worthy of hospitality, worthy of a religious donation, worthy of greeting with cupped palms, and is the supreme field of merit for the world.’",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S06",
        "end": false,
        "index": 59,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-sangha"
      },
      {
        "scene": "S06",
        "subtitle": 6,
        "atSec": 339,
        "title": "Unshakable Confidence in the Saṅgha",
        "lines": [
          "Among these more experienced friends, some have just entered the noble stream, while others are fully awakened."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "They have experiential confidence in the Saṅgha: ‘The Saṅgha of the Buddha’s disciples is practicing the way that’s good, direct, systematic, and proper. It consists of the four pairs, the eight individual persons. This is the Saṅgha of the Buddha’s disciples that is worthy of offerings dedicated to the gods, worthy of hospitality, worthy of a religious donation, worthy of greeting with cupped palms, and is the supreme field of merit for the world.’",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S06",
        "end": false,
        "index": 60,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-sangha"
      },
      {
        "scene": "S06",
        "subtitle": 7,
        "atSec": 345,
        "title": "Unshakable Confidence in the Saṅgha",
        "lines": [
          "There are four stages and eight levels altogether: the noble disciples called the ‘four pairs, the eight individual persons’!"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "They have experiential confidence in the Saṅgha: ‘The Saṅgha of the Buddha’s disciples is practicing the way that’s good, direct, systematic, and proper. It consists of the four pairs, the eight individual persons. This is the Saṅgha of the Buddha’s disciples that is worthy of offerings dedicated to the gods, worthy of hospitality, worthy of a religious donation, worthy of greeting with cupped palms, and is the supreme field of merit for the world.’",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S06",
        "end": false,
        "index": 61,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-sangha"
      },
      {
        "scene": "S06",
        "subtitle": 8,
        "atSec": 351,
        "title": "Unshakable Confidence in the Saṅgha",
        "lines": [
          "Their little boats are filled with ‘ethics, immersion, and wisdom’."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "“Mendicants, a mendicant with five qualities is worthy of offerings dedicated to the gods, worthy of hospitality, worthy of a religious donation, worthy of veneration with cupped palms, and is the supreme field of merit for the world.\n\nWhat five? It’s when they have the entire spectrum of the adept’s ethics, immersion, wisdom, freedom, and knowledge and vision of freedom. A mendicant with these five qualities … is the supreme field of merit for the world.”",
        "verseLabel": "AN 5.108 · An adept — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "source": "https://suttacentral.net/an5.108/en/sujato",
        "quoteKey": "S06b",
        "end": false,
        "index": 62,
        "sourceLabel": "AN 5.108 · An adept — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "quoteId": "sa554-five-qualities"
      },
      {
        "scene": "S06",
        "subtitle": 9,
        "atSec": 355,
        "title": "Unshakable Confidence in the Saṅgha",
        "lines": [
          "They have already broken free of the ropes of affliction, gaining true freedom and a clear view."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "“Mendicants, a mendicant with five qualities is worthy of offerings dedicated to the gods, worthy of hospitality, worthy of a religious donation, worthy of veneration with cupped palms, and is the supreme field of merit for the world.\n\nWhat five? It’s when they have the entire spectrum of the adept’s ethics, immersion, wisdom, freedom, and knowledge and vision of freedom. A mendicant with these five qualities … is the supreme field of merit for the world.”",
        "verseLabel": "AN 5.108 · An adept — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "source": "https://suttacentral.net/an5.108/en/sujato",
        "quoteKey": "S06b",
        "end": false,
        "index": 63,
        "sourceLabel": "AN 5.108 · An adept — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "quoteId": "sa554-five-qualities"
      },
      {
        "scene": "S06",
        "subtitle": 10,
        "atSec": 361,
        "title": "Unshakable Confidence in the Saṅgha",
        "lines": [
          "Watching them sail steadily ahead fills our hearts with courage:"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "“Mendicants, a mendicant with five qualities is worthy of offerings dedicated to the gods, worthy of hospitality, worthy of a religious donation, worthy of veneration with cupped palms, and is the supreme field of merit for the world.\n\nWhat five? It’s when they have the entire spectrum of the adept’s ethics, immersion, wisdom, freedom, and knowledge and vision of freedom. A mendicant with these five qualities … is the supreme field of merit for the world.”",
        "verseLabel": "AN 5.108 · An adept — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "source": "https://suttacentral.net/an5.108/en/sujato",
        "quoteKey": "S06b",
        "end": false,
        "index": 64,
        "sourceLabel": "AN 5.108 · An adept — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "quoteId": "sa554-five-qualities"
      },
      {
        "scene": "S06",
        "subtitle": 11,
        "atSec": 367,
        "title": "Unshakable Confidence in the Saṅgha",
        "lines": [
          "‘So this route is real! Reaching the far shore really is possible!’"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "“Mendicants, a mendicant with five qualities is worthy of offerings dedicated to the gods, worthy of hospitality, worthy of a religious donation, worthy of veneration with cupped palms, and is the supreme field of merit for the world.\n\nWhat five? It’s when they have the entire spectrum of the adept’s ethics, immersion, wisdom, freedom, and knowledge and vision of freedom. A mendicant with these five qualities … is the supreme field of merit for the world.”",
        "verseLabel": "AN 5.108 · An adept — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "source": "https://suttacentral.net/an5.108/en/sujato",
        "quoteKey": "S06b",
        "end": false,
        "index": 65,
        "sourceLabel": "AN 5.108 · An adept — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "quoteId": "sa554-five-qualities"
      },
      {
        "scene": "S06",
        "subtitle": 12,
        "atSec": 371,
        "title": "Unshakable Confidence in the Saṅgha",
        "lines": [
          "When we respectfully join our palms before these wise noble ones, learning from them and sharing with them,"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "“Mendicants, a mendicant with five qualities is worthy of offerings dedicated to the gods, worthy of hospitality, worthy of a religious donation, worthy of veneration with cupped palms, and is the supreme field of merit for the world.\n\nWhat five? It’s when they have the entire spectrum of the adept’s ethics, immersion, wisdom, freedom, and knowledge and vision of freedom. A mendicant with these five qualities … is the supreme field of merit for the world.”",
        "verseLabel": "AN 5.108 · An adept — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "source": "https://suttacentral.net/an5.108/en/sujato",
        "quoteKey": "S06b",
        "end": false,
        "index": 66,
        "sourceLabel": "AN 5.108 · An adept — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "quoteId": "sa554-five-qualities"
      },
      {
        "scene": "S06",
        "subtitle": 13,
        "atSec": 379,
        "title": "Unshakable Confidence in the Saṅgha",
        "lines": [
          "it is like gently planting our most precious seeds of kindness in the richest soil in the world."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "“Mendicants, a mendicant with five qualities is worthy of offerings dedicated to the gods, worthy of hospitality, worthy of a religious donation, worthy of veneration with cupped palms, and is the supreme field of merit for the world.\n\nWhat five? It’s when they have the entire spectrum of the adept’s ethics, immersion, wisdom, freedom, and knowledge and vision of freedom. A mendicant with these five qualities … is the supreme field of merit for the world.”",
        "verseLabel": "AN 5.108 · An adept — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "source": "https://suttacentral.net/an5.108/en/sujato",
        "quoteKey": "S06b",
        "end": false,
        "index": 67,
        "sourceLabel": "AN 5.108 · An adept — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "quoteId": "sa554-five-qualities"
      },
      {
        "scene": "S06",
        "subtitle": 14,
        "atSec": 385,
        "title": "Unshakable Confidence in the Saṅgha",
        "lines": [
          "They are the ‘supreme field of merit’, where kindness can bear its most abundant fruit."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "“Mendicants, a mendicant with five qualities is worthy of offerings dedicated to the gods, worthy of hospitality, worthy of a religious donation, worthy of veneration with cupped palms, and is the supreme field of merit for the world.\n\nWhat five? It’s when they have the entire spectrum of the adept’s ethics, immersion, wisdom, freedom, and knowledge and vision of freedom. A mendicant with these five qualities … is the supreme field of merit for the world.”",
        "verseLabel": "AN 5.108 · An adept — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "source": "https://suttacentral.net/an5.108/en/sujato",
        "quoteKey": "S06b",
        "end": false,
        "index": 68,
        "sourceLabel": "AN 5.108 · An adept — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "quoteId": "sa554-five-qualities"
      },
      {
        "scene": "S07",
        "subtitle": 1,
        "atSec": 391,
        "title": "Accomplishment in Noble Ethics",
        "lines": [
          "The final strength that brings deep steadiness to the heart is the ‘accomplishment in noble ethics’ that we safeguard ourselves."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "Furthermore, a noble disciple’s ethical conduct is loved by the noble ones, unbroken, impeccable, spotless, and unmarred, liberating, praised by sensible people, not mistaken, and leading to immersion.",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S07",
        "end": false,
        "index": 69,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-ethics"
      },
      {
        "scene": "S07",
        "subtitle": 2,
        "atSec": 397,
        "title": "Accomplishment in Noble Ethics",
        "lines": [
          "Ethical precepts are the strongest, most reliable hull for this boat, rather than chains that restrict our freedom."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "Furthermore, a noble disciple’s ethical conduct is loved by the noble ones, unbroken, impeccable, spotless, and unmarred, liberating, praised by sensible people, not mistaken, and leading to immersion.",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S07",
        "end": false,
        "index": 70,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-ethics"
      },
      {
        "scene": "S07",
        "subtitle": 3,
        "atSec": 403,
        "title": "Accomplishment in Noble Ethics",
        "lines": [
          "The boat’s timbers are ‘unbroken and impeccable’, without a single crack,"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "Furthermore, a noble disciple’s ethical conduct is loved by the noble ones, unbroken, impeccable, spotless, and unmarred, liberating, praised by sensible people, not mistaken, and leading to immersion.",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S07",
        "end": false,
        "index": 71,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-ethics"
      },
      {
        "scene": "S07",
        "subtitle": 4,
        "atSec": 409,
        "title": "Accomplishment in Noble Ethics",
        "lines": [
          "so the bitter waters of affliction can never seep inside."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "Furthermore, a noble disciple’s ethical conduct is loved by the noble ones, unbroken, impeccable, spotless, and unmarred, liberating, praised by sensible people, not mistaken, and leading to immersion.",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S07",
        "end": false,
        "index": 72,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-ethics"
      },
      {
        "scene": "S07",
        "subtitle": 5,
        "atSec": 413,
        "title": "Accomplishment in Noble Ethics",
        "lines": [
          "They are ‘spotless and unmarred’, helping us stand tall and live openly and honestly."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "Furthermore, a noble disciple’s ethical conduct is loved by the noble ones, unbroken, impeccable, spotless, and unmarred, liberating, praised by sensible people, not mistaken, and leading to immersion.",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S07",
        "end": false,
        "index": 73,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-ethics"
      },
      {
        "scene": "S07",
        "subtitle": 6,
        "atSec": 421,
        "title": "Accomplishment in Noble Ethics",
        "lines": [
          "The Buddha says this ethical conduct is ‘liberating’,"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "Furthermore, a noble disciple’s ethical conduct is loved by the noble ones, unbroken, impeccable, spotless, and unmarred, liberating, praised by sensible people, not mistaken, and leading to immersion.",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S07",
        "end": false,
        "index": 74,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-ethics"
      },
      {
        "scene": "S07",
        "subtitle": 7,
        "atSec": 423,
        "title": "Accomplishment in Noble Ethics",
        "lines": [
          "because bad habits no longer pull us about, and guilt no longer binds us."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "Furthermore, a noble disciple’s ethical conduct is loved by the noble ones, unbroken, impeccable, spotless, and unmarred, liberating, praised by sensible people, not mistaken, and leading to immersion.",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S07",
        "end": false,
        "index": 75,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-ethics"
      },
      {
        "scene": "S07",
        "subtitle": 8,
        "atSec": 429,
        "title": "Accomplishment in Noble Ethics",
        "lines": [
          "Even the wisest people praise this purity and self-discipline."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "Furthermore, a noble disciple’s ethical conduct is loved by the noble ones, unbroken, impeccable, spotless, and unmarred, liberating, praised by sensible people, not mistaken, and leading to immersion.",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S07",
        "end": false,
        "index": 76,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-ethics"
      },
      {
        "scene": "S07",
        "subtitle": 9,
        "atSec": 435,
        "title": "Accomplishment in Noble Ethics",
        "lines": [
          "We keep these precepts without seeking some reward in return."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "Furthermore, a noble disciple’s ethical conduct is loved by the noble ones, unbroken, impeccable, spotless, and unmarred, liberating, praised by sensible people, not mistaken, and leading to immersion.",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S07",
        "end": false,
        "index": 77,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-ethics"
      },
      {
        "scene": "S07",
        "subtitle": 10,
        "atSec": 439,
        "title": "Accomplishment in Noble Ethics",
        "lines": [
          "We keep them because this peace of a clear conscience lets the mind grow still like the surface of a quiet lake,"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "Furthermore, a noble disciple’s ethical conduct is loved by the noble ones, unbroken, impeccable, spotless, and unmarred, liberating, praised by sensible people, not mistaken, and leading to immersion.",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S07",
        "end": false,
        "index": 78,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-ethics"
      },
      {
        "scene": "S07",
        "subtitle": 11,
        "atSec": 443,
        "title": "Accomplishment in Noble Ethics",
        "lines": [
          "leading into the depths of ‘immersion’."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "Furthermore, a noble disciple’s ethical conduct is loved by the noble ones, unbroken, impeccable, spotless, and unmarred, liberating, praised by sensible people, not mistaken, and leading to immersion.",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S07",
        "end": false,
        "index": 79,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-ethics"
      },
      {
        "scene": "S07",
        "subtitle": 12,
        "atSec": 445,
        "title": "Accomplishment in Noble Ethics",
        "lines": [
          "When these four strengths—the Buddha, the teaching, the Saṅgha, and ethics—come together as a golden shield in our hearts,"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "Furthermore, a noble disciple’s ethical conduct is loved by the noble ones, unbroken, impeccable, spotless, and unmarred, liberating, praised by sensible people, not mistaken, and leading to immersion.",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S07",
        "end": false,
        "index": 80,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-ethics"
      },
      {
        "scene": "S07",
        "subtitle": 13,
        "atSec": 453,
        "title": "Accomplishment in Noble Ethics",
        "lines": [
          "however fierce the wind and waves outside, this little boat has found lasting safety."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "Furthermore, a noble disciple’s ethical conduct is loved by the noble ones, unbroken, impeccable, spotless, and unmarred, liberating, praised by sensible people, not mistaken, and leading to immersion.",
        "verseLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "quoteKey": "S07",
        "end": false,
        "index": 81,
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "sn55-1-ethics"
      },
      {
        "scene": "S08",
        "subtitle": 1,
        "atSec": 459,
        "title": "Six Recollections",
        "lines": [
          "Having the ‘four unshakable purities’ is like having the strongest protection in life."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
        "dimensions": [
          1678,
          937
        ],
        "verse": "Firstly, a noble disciple recollects the Realized One: ‘That Blessed One is perfected, a fully awakened Buddha, accomplished in knowledge and conduct, holy, knower of the world, supreme guide for those fit for training, teacher of gods and humans, awakened, blessed.’ When a noble disciple recollects the Realized One their mind is not full of greed, hate, and delusion. At that time their mind is quite unswerving, based on the Realized One. A noble disciple whose mind is unswerving finds inspiration in the meaning and the teaching, and finds joy connected with the teaching. When they’re joyful, rapture springs up. When the mind is full of rapture, the body becomes tranquil. When the body is tranquil, they feel bliss. And when they’re blissful, the mind becomes immersed in samādhi.\n\nFurthermore, a noble disciple recollects the teaching: ‘The teaching is well explained by the Buddha—apparent in the present life, immediately effective, inviting inspection, relevant, so that sensible people can know it for themselves.’\n\nFurthermore, a noble disciple recollects the Saṅgha: ‘The Saṅgha of the Buddha’s disciples is practicing the way that’s good, direct, systematic, and proper. It consists of the four pairs, the eight individual persons. This is the Saṅgha of the Buddha’s disciples that is worthy of offerings dedicated to the gods, worthy of hospitality, worthy of a religious donation, worthy of greeting with cupped palms, and is the supreme field of merit for the world.’\n\nFurthermore, a noble disciple recollects their own ethical precepts, which are intact, impeccable, spotless, and unmarred, liberating, praised by sensible people, not mistaken, and leading to immersion.\n\nFurthermore, a noble disciple recollects their generosity: ‘I’m so fortunate, so very fortunate! Among people full of the stain of stinginess I live at home with heart rid of the stain of stinginess, freely generous, open-handed, loving to let go, committed to charity, loving to give and to share.’\n\nFurthermore, a noble disciple recollects the deities: ‘There are the gods of the four great kings, the gods of the thirty-three, the gods of Yama, the joyful gods, the gods who love to create, the gods who control what is created by others, the gods of the Divinity’s host, and gods even higher than these. When those deities passed away from here, they were reborn there because of their faith, ethics, learning, generosity, and wisdom. I, too, have the same kind of faith, ethics, learning, generosity, and wisdom.’",
        "verseLabel": "AN 6.10 · With Mahānāma — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "source": "https://suttacentral.net/an6.10/en/sujato",
        "quoteKey": "S08",
        "end": false,
        "index": 82,
        "sourceLabel": "AN 6.10 · With Mahānāma — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "quoteId": "sa554-six-recollections"
      },
      {
        "scene": "S08",
        "subtitle": 2,
        "atSec": 465,
        "title": "Six Recollections",
        "lines": [
          "But what can you do when waves of illness, fear, or unease rise around you?"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
        "dimensions": [
          1678,
          937
        ],
        "verse": "Firstly, a noble disciple recollects the Realized One: ‘That Blessed One is perfected, a fully awakened Buddha, accomplished in knowledge and conduct, holy, knower of the world, supreme guide for those fit for training, teacher of gods and humans, awakened, blessed.’ When a noble disciple recollects the Realized One their mind is not full of greed, hate, and delusion. At that time their mind is quite unswerving, based on the Realized One. A noble disciple whose mind is unswerving finds inspiration in the meaning and the teaching, and finds joy connected with the teaching. When they’re joyful, rapture springs up. When the mind is full of rapture, the body becomes tranquil. When the body is tranquil, they feel bliss. And when they’re blissful, the mind becomes immersed in samādhi.\n\nFurthermore, a noble disciple recollects the teaching: ‘The teaching is well explained by the Buddha—apparent in the present life, immediately effective, inviting inspection, relevant, so that sensible people can know it for themselves.’\n\nFurthermore, a noble disciple recollects the Saṅgha: ‘The Saṅgha of the Buddha’s disciples is practicing the way that’s good, direct, systematic, and proper. It consists of the four pairs, the eight individual persons. This is the Saṅgha of the Buddha’s disciples that is worthy of offerings dedicated to the gods, worthy of hospitality, worthy of a religious donation, worthy of greeting with cupped palms, and is the supreme field of merit for the world.’\n\nFurthermore, a noble disciple recollects their own ethical precepts, which are intact, impeccable, spotless, and unmarred, liberating, praised by sensible people, not mistaken, and leading to immersion.\n\nFurthermore, a noble disciple recollects their generosity: ‘I’m so fortunate, so very fortunate! Among people full of the stain of stinginess I live at home with heart rid of the stain of stinginess, freely generous, open-handed, loving to let go, committed to charity, loving to give and to share.’\n\nFurthermore, a noble disciple recollects the deities: ‘There are the gods of the four great kings, the gods of the thirty-three, the gods of Yama, the joyful gods, the gods who love to create, the gods who control what is created by others, the gods of the Divinity’s host, and gods even higher than these. When those deities passed away from here, they were reborn there because of their faith, ethics, learning, generosity, and wisdom. I, too, have the same kind of faith, ethics, learning, generosity, and wisdom.’",
        "verseLabel": "AN 6.10 · With Mahānāma — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "source": "https://suttacentral.net/an6.10/en/sujato",
        "quoteKey": "S08",
        "end": false,
        "index": 83,
        "sourceLabel": "AN 6.10 · With Mahānāma — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "quoteId": "sa554-six-recollections"
      },
      {
        "scene": "S08",
        "subtitle": 3,
        "atSec": 469,
        "title": "Six Recollections",
        "lines": [
          "In Saṃyukta Āgama discourse 554, the elder who was chief of Hari village learned the practice of the ‘six recollections’ while he was ill."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
        "dimensions": [
          1678,
          937
        ],
        "verse": "Firstly, a noble disciple recollects the Realized One: ‘That Blessed One is perfected, a fully awakened Buddha, accomplished in knowledge and conduct, holy, knower of the world, supreme guide for those fit for training, teacher of gods and humans, awakened, blessed.’ When a noble disciple recollects the Realized One their mind is not full of greed, hate, and delusion. At that time their mind is quite unswerving, based on the Realized One. A noble disciple whose mind is unswerving finds inspiration in the meaning and the teaching, and finds joy connected with the teaching. When they’re joyful, rapture springs up. When the mind is full of rapture, the body becomes tranquil. When the body is tranquil, they feel bliss. And when they’re blissful, the mind becomes immersed in samādhi.\n\nFurthermore, a noble disciple recollects the teaching: ‘The teaching is well explained by the Buddha—apparent in the present life, immediately effective, inviting inspection, relevant, so that sensible people can know it for themselves.’\n\nFurthermore, a noble disciple recollects the Saṅgha: ‘The Saṅgha of the Buddha’s disciples is practicing the way that’s good, direct, systematic, and proper. It consists of the four pairs, the eight individual persons. This is the Saṅgha of the Buddha’s disciples that is worthy of offerings dedicated to the gods, worthy of hospitality, worthy of a religious donation, worthy of greeting with cupped palms, and is the supreme field of merit for the world.’\n\nFurthermore, a noble disciple recollects their own ethical precepts, which are intact, impeccable, spotless, and unmarred, liberating, praised by sensible people, not mistaken, and leading to immersion.\n\nFurthermore, a noble disciple recollects their generosity: ‘I’m so fortunate, so very fortunate! Among people full of the stain of stinginess I live at home with heart rid of the stain of stinginess, freely generous, open-handed, loving to let go, committed to charity, loving to give and to share.’\n\nFurthermore, a noble disciple recollects the deities: ‘There are the gods of the four great kings, the gods of the thirty-three, the gods of Yama, the joyful gods, the gods who love to create, the gods who control what is created by others, the gods of the Divinity’s host, and gods even higher than these. When those deities passed away from here, they were reborn there because of their faith, ethics, learning, generosity, and wisdom. I, too, have the same kind of faith, ethics, learning, generosity, and wisdom.’",
        "verseLabel": "AN 6.10 · With Mahānāma — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "source": "https://suttacentral.net/an6.10/en/sujato",
        "quoteKey": "S08",
        "end": false,
        "index": 84,
        "sourceLabel": "AN 6.10 · With Mahānāma — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "quoteId": "sa554-six-recollections"
      },
      {
        "scene": "S08",
        "subtitle": 4,
        "atSec": 477,
        "title": "Six Recollections",
        "lines": [
          "It is like turning the heart toward four treasures already within reach: recollection of the Buddha, the teaching, the Saṅgha, and ethics."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
        "dimensions": [
          1678,
          937
        ],
        "verse": "Firstly, a noble disciple recollects the Realized One: ‘That Blessed One is perfected, a fully awakened Buddha, accomplished in knowledge and conduct, holy, knower of the world, supreme guide for those fit for training, teacher of gods and humans, awakened, blessed.’ When a noble disciple recollects the Realized One their mind is not full of greed, hate, and delusion. At that time their mind is quite unswerving, based on the Realized One. A noble disciple whose mind is unswerving finds inspiration in the meaning and the teaching, and finds joy connected with the teaching. When they’re joyful, rapture springs up. When the mind is full of rapture, the body becomes tranquil. When the body is tranquil, they feel bliss. And when they’re blissful, the mind becomes immersed in samādhi.\n\nFurthermore, a noble disciple recollects the teaching: ‘The teaching is well explained by the Buddha—apparent in the present life, immediately effective, inviting inspection, relevant, so that sensible people can know it for themselves.’\n\nFurthermore, a noble disciple recollects the Saṅgha: ‘The Saṅgha of the Buddha’s disciples is practicing the way that’s good, direct, systematic, and proper. It consists of the four pairs, the eight individual persons. This is the Saṅgha of the Buddha’s disciples that is worthy of offerings dedicated to the gods, worthy of hospitality, worthy of a religious donation, worthy of greeting with cupped palms, and is the supreme field of merit for the world.’\n\nFurthermore, a noble disciple recollects their own ethical precepts, which are intact, impeccable, spotless, and unmarred, liberating, praised by sensible people, not mistaken, and leading to immersion.\n\nFurthermore, a noble disciple recollects their generosity: ‘I’m so fortunate, so very fortunate! Among people full of the stain of stinginess I live at home with heart rid of the stain of stinginess, freely generous, open-handed, loving to let go, committed to charity, loving to give and to share.’\n\nFurthermore, a noble disciple recollects the deities: ‘There are the gods of the four great kings, the gods of the thirty-three, the gods of Yama, the joyful gods, the gods who love to create, the gods who control what is created by others, the gods of the Divinity’s host, and gods even higher than these. When those deities passed away from here, they were reborn there because of their faith, ethics, learning, generosity, and wisdom. I, too, have the same kind of faith, ethics, learning, generosity, and wisdom.’",
        "verseLabel": "AN 6.10 · With Mahānāma — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "source": "https://suttacentral.net/an6.10/en/sujato",
        "quoteKey": "S08",
        "end": false,
        "index": 85,
        "sourceLabel": "AN 6.10 · With Mahānāma — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "quoteId": "sa554-six-recollections"
      },
      {
        "scene": "S08",
        "subtitle": 5,
        "atSec": 485,
        "title": "Six Recollections",
        "lines": [
          "Each recollection is like lighting a lamp in the darkness,"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
        "dimensions": [
          1678,
          937
        ],
        "verse": "Firstly, a noble disciple recollects the Realized One: ‘That Blessed One is perfected, a fully awakened Buddha, accomplished in knowledge and conduct, holy, knower of the world, supreme guide for those fit for training, teacher of gods and humans, awakened, blessed.’ When a noble disciple recollects the Realized One their mind is not full of greed, hate, and delusion. At that time their mind is quite unswerving, based on the Realized One. A noble disciple whose mind is unswerving finds inspiration in the meaning and the teaching, and finds joy connected with the teaching. When they’re joyful, rapture springs up. When the mind is full of rapture, the body becomes tranquil. When the body is tranquil, they feel bliss. And when they’re blissful, the mind becomes immersed in samādhi.\n\nFurthermore, a noble disciple recollects the teaching: ‘The teaching is well explained by the Buddha—apparent in the present life, immediately effective, inviting inspection, relevant, so that sensible people can know it for themselves.’\n\nFurthermore, a noble disciple recollects the Saṅgha: ‘The Saṅgha of the Buddha’s disciples is practicing the way that’s good, direct, systematic, and proper. It consists of the four pairs, the eight individual persons. This is the Saṅgha of the Buddha’s disciples that is worthy of offerings dedicated to the gods, worthy of hospitality, worthy of a religious donation, worthy of greeting with cupped palms, and is the supreme field of merit for the world.’\n\nFurthermore, a noble disciple recollects their own ethical precepts, which are intact, impeccable, spotless, and unmarred, liberating, praised by sensible people, not mistaken, and leading to immersion.\n\nFurthermore, a noble disciple recollects their generosity: ‘I’m so fortunate, so very fortunate! Among people full of the stain of stinginess I live at home with heart rid of the stain of stinginess, freely generous, open-handed, loving to let go, committed to charity, loving to give and to share.’\n\nFurthermore, a noble disciple recollects the deities: ‘There are the gods of the four great kings, the gods of the thirty-three, the gods of Yama, the joyful gods, the gods who love to create, the gods who control what is created by others, the gods of the Divinity’s host, and gods even higher than these. When those deities passed away from here, they were reborn there because of their faith, ethics, learning, generosity, and wisdom. I, too, have the same kind of faith, ethics, learning, generosity, and wisdom.’",
        "verseLabel": "AN 6.10 · With Mahānāma — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "source": "https://suttacentral.net/an6.10/en/sujato",
        "quoteKey": "S08",
        "end": false,
        "index": 86,
        "sourceLabel": "AN 6.10 · With Mahānāma — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "quoteId": "sa554-six-recollections"
      },
      {
        "scene": "S08",
        "subtitle": 6,
        "atSec": 489,
        "title": "Six Recollections",
        "lines": [
          "helping the scattered mind find its bearings again and return to these four pure strengths."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
        "dimensions": [
          1678,
          937
        ],
        "verse": "Firstly, a noble disciple recollects the Realized One: ‘That Blessed One is perfected, a fully awakened Buddha, accomplished in knowledge and conduct, holy, knower of the world, supreme guide for those fit for training, teacher of gods and humans, awakened, blessed.’ When a noble disciple recollects the Realized One their mind is not full of greed, hate, and delusion. At that time their mind is quite unswerving, based on the Realized One. A noble disciple whose mind is unswerving finds inspiration in the meaning and the teaching, and finds joy connected with the teaching. When they’re joyful, rapture springs up. When the mind is full of rapture, the body becomes tranquil. When the body is tranquil, they feel bliss. And when they’re blissful, the mind becomes immersed in samādhi.\n\nFurthermore, a noble disciple recollects the teaching: ‘The teaching is well explained by the Buddha—apparent in the present life, immediately effective, inviting inspection, relevant, so that sensible people can know it for themselves.’\n\nFurthermore, a noble disciple recollects the Saṅgha: ‘The Saṅgha of the Buddha’s disciples is practicing the way that’s good, direct, systematic, and proper. It consists of the four pairs, the eight individual persons. This is the Saṅgha of the Buddha’s disciples that is worthy of offerings dedicated to the gods, worthy of hospitality, worthy of a religious donation, worthy of greeting with cupped palms, and is the supreme field of merit for the world.’\n\nFurthermore, a noble disciple recollects their own ethical precepts, which are intact, impeccable, spotless, and unmarred, liberating, praised by sensible people, not mistaken, and leading to immersion.\n\nFurthermore, a noble disciple recollects their generosity: ‘I’m so fortunate, so very fortunate! Among people full of the stain of stinginess I live at home with heart rid of the stain of stinginess, freely generous, open-handed, loving to let go, committed to charity, loving to give and to share.’\n\nFurthermore, a noble disciple recollects the deities: ‘There are the gods of the four great kings, the gods of the thirty-three, the gods of Yama, the joyful gods, the gods who love to create, the gods who control what is created by others, the gods of the Divinity’s host, and gods even higher than these. When those deities passed away from here, they were reborn there because of their faith, ethics, learning, generosity, and wisdom. I, too, have the same kind of faith, ethics, learning, generosity, and wisdom.’",
        "verseLabel": "AN 6.10 · With Mahānāma — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "source": "https://suttacentral.net/an6.10/en/sujato",
        "quoteKey": "S08",
        "end": false,
        "index": 87,
        "sourceLabel": "AN 6.10 · With Mahānāma — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "quoteId": "sa554-six-recollections"
      },
      {
        "scene": "S08",
        "subtitle": 7,
        "atSec": 495,
        "title": "Six Recollections",
        "lines": [
          "Then add two more heartwarming practices."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
        "dimensions": [
          1678,
          937
        ],
        "verse": "Firstly, a noble disciple recollects the Realized One: ‘That Blessed One is perfected, a fully awakened Buddha, accomplished in knowledge and conduct, holy, knower of the world, supreme guide for those fit for training, teacher of gods and humans, awakened, blessed.’ When a noble disciple recollects the Realized One their mind is not full of greed, hate, and delusion. At that time their mind is quite unswerving, based on the Realized One. A noble disciple whose mind is unswerving finds inspiration in the meaning and the teaching, and finds joy connected with the teaching. When they’re joyful, rapture springs up. When the mind is full of rapture, the body becomes tranquil. When the body is tranquil, they feel bliss. And when they’re blissful, the mind becomes immersed in samādhi.\n\nFurthermore, a noble disciple recollects the teaching: ‘The teaching is well explained by the Buddha—apparent in the present life, immediately effective, inviting inspection, relevant, so that sensible people can know it for themselves.’\n\nFurthermore, a noble disciple recollects the Saṅgha: ‘The Saṅgha of the Buddha’s disciples is practicing the way that’s good, direct, systematic, and proper. It consists of the four pairs, the eight individual persons. This is the Saṅgha of the Buddha’s disciples that is worthy of offerings dedicated to the gods, worthy of hospitality, worthy of a religious donation, worthy of greeting with cupped palms, and is the supreme field of merit for the world.’\n\nFurthermore, a noble disciple recollects their own ethical precepts, which are intact, impeccable, spotless, and unmarred, liberating, praised by sensible people, not mistaken, and leading to immersion.\n\nFurthermore, a noble disciple recollects their generosity: ‘I’m so fortunate, so very fortunate! Among people full of the stain of stinginess I live at home with heart rid of the stain of stinginess, freely generous, open-handed, loving to let go, committed to charity, loving to give and to share.’\n\nFurthermore, a noble disciple recollects the deities: ‘There are the gods of the four great kings, the gods of the thirty-three, the gods of Yama, the joyful gods, the gods who love to create, the gods who control what is created by others, the gods of the Divinity’s host, and gods even higher than these. When those deities passed away from here, they were reborn there because of their faith, ethics, learning, generosity, and wisdom. I, too, have the same kind of faith, ethics, learning, generosity, and wisdom.’",
        "verseLabel": "AN 6.10 · With Mahānāma — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "source": "https://suttacentral.net/an6.10/en/sujato",
        "quoteKey": "S08",
        "end": false,
        "index": 88,
        "sourceLabel": "AN 6.10 · With Mahānāma — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "quoteId": "sa554-six-recollections"
      },
      {
        "scene": "S08",
        "subtitle": 8,
        "atSec": 499,
        "title": "Six Recollections",
        "lines": [
          "‘Recollection of generosity’: remember the joy of giving and sharing, letting the heart grow spacious and rich."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
        "dimensions": [
          1678,
          937
        ],
        "verse": "Firstly, a noble disciple recollects the Realized One: ‘That Blessed One is perfected, a fully awakened Buddha, accomplished in knowledge and conduct, holy, knower of the world, supreme guide for those fit for training, teacher of gods and humans, awakened, blessed.’ When a noble disciple recollects the Realized One their mind is not full of greed, hate, and delusion. At that time their mind is quite unswerving, based on the Realized One. A noble disciple whose mind is unswerving finds inspiration in the meaning and the teaching, and finds joy connected with the teaching. When they’re joyful, rapture springs up. When the mind is full of rapture, the body becomes tranquil. When the body is tranquil, they feel bliss. And when they’re blissful, the mind becomes immersed in samādhi.\n\nFurthermore, a noble disciple recollects the teaching: ‘The teaching is well explained by the Buddha—apparent in the present life, immediately effective, inviting inspection, relevant, so that sensible people can know it for themselves.’\n\nFurthermore, a noble disciple recollects the Saṅgha: ‘The Saṅgha of the Buddha’s disciples is practicing the way that’s good, direct, systematic, and proper. It consists of the four pairs, the eight individual persons. This is the Saṅgha of the Buddha’s disciples that is worthy of offerings dedicated to the gods, worthy of hospitality, worthy of a religious donation, worthy of greeting with cupped palms, and is the supreme field of merit for the world.’\n\nFurthermore, a noble disciple recollects their own ethical precepts, which are intact, impeccable, spotless, and unmarred, liberating, praised by sensible people, not mistaken, and leading to immersion.\n\nFurthermore, a noble disciple recollects their generosity: ‘I’m so fortunate, so very fortunate! Among people full of the stain of stinginess I live at home with heart rid of the stain of stinginess, freely generous, open-handed, loving to let go, committed to charity, loving to give and to share.’\n\nFurthermore, a noble disciple recollects the deities: ‘There are the gods of the four great kings, the gods of the thirty-three, the gods of Yama, the joyful gods, the gods who love to create, the gods who control what is created by others, the gods of the Divinity’s host, and gods even higher than these. When those deities passed away from here, they were reborn there because of their faith, ethics, learning, generosity, and wisdom. I, too, have the same kind of faith, ethics, learning, generosity, and wisdom.’",
        "verseLabel": "AN 6.10 · With Mahānāma — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "source": "https://suttacentral.net/an6.10/en/sujato",
        "quoteKey": "S08",
        "end": false,
        "index": 89,
        "sourceLabel": "AN 6.10 · With Mahānāma — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "quoteId": "sa554-six-recollections"
      },
      {
        "scene": "S08",
        "subtitle": 9,
        "atSec": 505,
        "title": "Six Recollections",
        "lines": [
          "‘Recollection of the deities’: reflect on noble beings who shine through their good deeds, reminding yourself that you have the same potential."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
        "dimensions": [
          1678,
          937
        ],
        "verse": "Firstly, a noble disciple recollects the Realized One: ‘That Blessed One is perfected, a fully awakened Buddha, accomplished in knowledge and conduct, holy, knower of the world, supreme guide for those fit for training, teacher of gods and humans, awakened, blessed.’ When a noble disciple recollects the Realized One their mind is not full of greed, hate, and delusion. At that time their mind is quite unswerving, based on the Realized One. A noble disciple whose mind is unswerving finds inspiration in the meaning and the teaching, and finds joy connected with the teaching. When they’re joyful, rapture springs up. When the mind is full of rapture, the body becomes tranquil. When the body is tranquil, they feel bliss. And when they’re blissful, the mind becomes immersed in samādhi.\n\nFurthermore, a noble disciple recollects the teaching: ‘The teaching is well explained by the Buddha—apparent in the present life, immediately effective, inviting inspection, relevant, so that sensible people can know it for themselves.’\n\nFurthermore, a noble disciple recollects the Saṅgha: ‘The Saṅgha of the Buddha’s disciples is practicing the way that’s good, direct, systematic, and proper. It consists of the four pairs, the eight individual persons. This is the Saṅgha of the Buddha’s disciples that is worthy of offerings dedicated to the gods, worthy of hospitality, worthy of a religious donation, worthy of greeting with cupped palms, and is the supreme field of merit for the world.’\n\nFurthermore, a noble disciple recollects their own ethical precepts, which are intact, impeccable, spotless, and unmarred, liberating, praised by sensible people, not mistaken, and leading to immersion.\n\nFurthermore, a noble disciple recollects their generosity: ‘I’m so fortunate, so very fortunate! Among people full of the stain of stinginess I live at home with heart rid of the stain of stinginess, freely generous, open-handed, loving to let go, committed to charity, loving to give and to share.’\n\nFurthermore, a noble disciple recollects the deities: ‘There are the gods of the four great kings, the gods of the thirty-three, the gods of Yama, the joyful gods, the gods who love to create, the gods who control what is created by others, the gods of the Divinity’s host, and gods even higher than these. When those deities passed away from here, they were reborn there because of their faith, ethics, learning, generosity, and wisdom. I, too, have the same kind of faith, ethics, learning, generosity, and wisdom.’",
        "verseLabel": "AN 6.10 · With Mahānāma — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "source": "https://suttacentral.net/an6.10/en/sujato",
        "quoteKey": "S08",
        "end": false,
        "index": 90,
        "sourceLabel": "AN 6.10 · With Mahānāma — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "quoteId": "sa554-six-recollections"
      },
      {
        "scene": "S08",
        "subtitle": 10,
        "atSec": 513,
        "title": "Six Recollections",
        "lines": [
          "Through these six reflections, your mind can rise beyond the body’s pain. This is developing the six recollections on the basis of the four unshakable purities."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
        "dimensions": [
          1678,
          937
        ],
        "verse": "Firstly, a noble disciple recollects the Realized One: ‘That Blessed One is perfected, a fully awakened Buddha, accomplished in knowledge and conduct, holy, knower of the world, supreme guide for those fit for training, teacher of gods and humans, awakened, blessed.’ When a noble disciple recollects the Realized One their mind is not full of greed, hate, and delusion. At that time their mind is quite unswerving, based on the Realized One. A noble disciple whose mind is unswerving finds inspiration in the meaning and the teaching, and finds joy connected with the teaching. When they’re joyful, rapture springs up. When the mind is full of rapture, the body becomes tranquil. When the body is tranquil, they feel bliss. And when they’re blissful, the mind becomes immersed in samādhi.\n\nFurthermore, a noble disciple recollects the teaching: ‘The teaching is well explained by the Buddha—apparent in the present life, immediately effective, inviting inspection, relevant, so that sensible people can know it for themselves.’\n\nFurthermore, a noble disciple recollects the Saṅgha: ‘The Saṅgha of the Buddha’s disciples is practicing the way that’s good, direct, systematic, and proper. It consists of the four pairs, the eight individual persons. This is the Saṅgha of the Buddha’s disciples that is worthy of offerings dedicated to the gods, worthy of hospitality, worthy of a religious donation, worthy of greeting with cupped palms, and is the supreme field of merit for the world.’\n\nFurthermore, a noble disciple recollects their own ethical precepts, which are intact, impeccable, spotless, and unmarred, liberating, praised by sensible people, not mistaken, and leading to immersion.\n\nFurthermore, a noble disciple recollects their generosity: ‘I’m so fortunate, so very fortunate! Among people full of the stain of stinginess I live at home with heart rid of the stain of stinginess, freely generous, open-handed, loving to let go, committed to charity, loving to give and to share.’\n\nFurthermore, a noble disciple recollects the deities: ‘There are the gods of the four great kings, the gods of the thirty-three, the gods of Yama, the joyful gods, the gods who love to create, the gods who control what is created by others, the gods of the Divinity’s host, and gods even higher than these. When those deities passed away from here, they were reborn there because of their faith, ethics, learning, generosity, and wisdom. I, too, have the same kind of faith, ethics, learning, generosity, and wisdom.’",
        "verseLabel": "AN 6.10 · With Mahānāma — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "source": "https://suttacentral.net/an6.10/en/sujato",
        "quoteKey": "S08",
        "end": false,
        "index": 91,
        "sourceLabel": "AN 6.10 · With Mahānāma — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "quoteId": "sa554-six-recollections"
      },
      {
        "scene": "S08",
        "subtitle": 11,
        "atSec": 521,
        "title": "Six Recollections",
        "lines": [
          "Let your firm confidence become the peace of each breath, right here and now."
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
        "dimensions": [
          1678,
          937
        ],
        "verse": "Firstly, a noble disciple recollects the Realized One: ‘That Blessed One is perfected, a fully awakened Buddha, accomplished in knowledge and conduct, holy, knower of the world, supreme guide for those fit for training, teacher of gods and humans, awakened, blessed.’ When a noble disciple recollects the Realized One their mind is not full of greed, hate, and delusion. At that time their mind is quite unswerving, based on the Realized One. A noble disciple whose mind is unswerving finds inspiration in the meaning and the teaching, and finds joy connected with the teaching. When they’re joyful, rapture springs up. When the mind is full of rapture, the body becomes tranquil. When the body is tranquil, they feel bliss. And when they’re blissful, the mind becomes immersed in samādhi.\n\nFurthermore, a noble disciple recollects the teaching: ‘The teaching is well explained by the Buddha—apparent in the present life, immediately effective, inviting inspection, relevant, so that sensible people can know it for themselves.’\n\nFurthermore, a noble disciple recollects the Saṅgha: ‘The Saṅgha of the Buddha’s disciples is practicing the way that’s good, direct, systematic, and proper. It consists of the four pairs, the eight individual persons. This is the Saṅgha of the Buddha’s disciples that is worthy of offerings dedicated to the gods, worthy of hospitality, worthy of a religious donation, worthy of greeting with cupped palms, and is the supreme field of merit for the world.’\n\nFurthermore, a noble disciple recollects their own ethical precepts, which are intact, impeccable, spotless, and unmarred, liberating, praised by sensible people, not mistaken, and leading to immersion.\n\nFurthermore, a noble disciple recollects their generosity: ‘I’m so fortunate, so very fortunate! Among people full of the stain of stinginess I live at home with heart rid of the stain of stinginess, freely generous, open-handed, loving to let go, committed to charity, loving to give and to share.’\n\nFurthermore, a noble disciple recollects the deities: ‘There are the gods of the four great kings, the gods of the thirty-three, the gods of Yama, the joyful gods, the gods who love to create, the gods who control what is created by others, the gods of the Divinity’s host, and gods even higher than these. When those deities passed away from here, they were reborn there because of their faith, ethics, learning, generosity, and wisdom. I, too, have the same kind of faith, ethics, learning, generosity, and wisdom.’",
        "verseLabel": "AN 6.10 · With Mahānāma — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "source": "https://suttacentral.net/an6.10/en/sujato",
        "quoteKey": "S08",
        "end": false,
        "index": 92,
        "sourceLabel": "AN 6.10 · With Mahānāma — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "quoteId": "sa554-six-recollections"
      },
      {
        "scene": "END",
        "subtitle": 1,
        "atSec": 525,
        "title": "Closing",
        "lines": [],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
        "dimensions": [
          1678,
          937
        ],
        "verse": "",
        "verseLabel": "",
        "source": null,
        "quoteKey": null,
        "end": true,
        "index": 93,
        "sourceLabel": "",
        "quoteId": null
      },
      {
        "scene": "afterword",
        "subtitle": 1,
        "atSec": null,
        "title": "About This Book | A Gentle Beginning",
        "lines": [
          "This picture book is based mainly on SN 55.1, A Wheel-Turning Monarch, with reference to Saṃyukta Āgama discourses 61, 554, and 843.",
          "To help readers become more familiar with the Dharma, we explain the teachings through pictures and everyday language.",
          "A picture book’s interpretation is necessarily brief and cannot convey all the depth of the original discourses. Please rely on the original texts when interpreting the teachings.",
          "We sincerely encourage readers to read the original discourses and savor the Buddha’s wisdom and compassion.",
          "We hope this picture book can be a starting point for your journey into the scriptures."
        ],
        "image": null,
        "dimensions": null,
        "verse": "",
        "verseLabel": "",
        "source": null,
        "afterword": true,
        "index": 94,
        "sourceLabel": "",
        "quoteId": null
      }
    ],
    "labels": {
      "隨法行": "Follower of teachings",
      "隨信行": "Follower by faith",
      "須陀洹": "Stream-entry",
      "涅槃": "Nirvana / Cessation",
      "Dharma-follower\n隨法行": "Follower of teachings",
      "Faith-follower\n隨信行": "Follower by faith",
      "Stream-entry\n須陀洹": "Stream-entry",
      "Nirvana / Cessation\n涅槃": "Nirvana / Cessation",
      "親近善友": "Associate with good friends",
      "聽聞正法": "Listen to the true teaching",
      "內正思惟": "Rational application of mind",
      "法次法向": "Practice in line with the teaching",
      "念佛": "Recollect the Buddha",
      "念法": "Recollect the teaching",
      "念僧": "Recollect the Saṅgha",
      "念戒": "Recollect ethics",
      "念施": "Recollect generosity",
      "念天": "Recollect the deities",
      "四入流分": "Four factors for stream-entry",
      "佛不壞淨": "Unshakable confidence in the Buddha",
      "法不壞淨": "Unshakable confidence in the teaching",
      "僧不壞淨": "Unshakable confidence in the Saṅgha",
      "聖戒成就": "Accomplishment in noble ethics",
      "六念": "Six recollections",
      "從此以後，無論風雨，\n這艘船將永不沉沒。": "From now on, through wind and rain,\nthis boat will never sink."
    },
    "stringMap": {
      "隨法行": "Follower of teachings",
      "隨信行": "Follower by faith",
      "須陀洹": "Stream-entry",
      "涅槃": "Nirvana / Cessation",
      "Dharma-follower\n隨法行": "Follower of teachings",
      "Faith-follower\n隨信行": "Follower by faith",
      "Stream-entry\n須陀洹": "Stream-entry",
      "Nirvana / Cessation\n涅槃": "Nirvana / Cessation",
      "親近善友": "Associate with good friends",
      "聽聞正法": "Listen to the true teaching",
      "內正思惟": "Rational application of mind",
      "法次法向": "Practice in line with the teaching",
      "念佛": "Recollect the Buddha",
      "念法": "Recollect the teaching",
      "念僧": "Recollect the Saṅgha",
      "念戒": "Recollect ethics",
      "念施": "Recollect generosity",
      "念天": "Recollect the deities",
      "四入流分": "Four factors for stream-entry",
      "佛不壞淨": "Unshakable confidence in the Buddha",
      "法不壞淨": "Unshakable confidence in the teaching",
      "僧不壞淨": "Unshakable confidence in the Saṅgha",
      "聖戒成就": "Accomplishment in noble ethics",
      "六念": "Six recollections",
      "從此以後，無論風雨，\n這艘船將永不沉沒。": "From now on, through wind and rain,\nthis boat will never sink."
    },
    "sceneTitles": {
      "S01": "Followers of Teachings and Followers by Faith",
      "S02": "Four Factors for Stream-Entry",
      "S03": "The Wheel-Turning Monarch and the Noble Disciple",
      "S04": "Unshakable Confidence in the Buddha",
      "S05": "Unshakable Confidence in the Teaching",
      "S06": "Unshakable Confidence in the Saṅgha",
      "S07": "Accomplishment in Noble Ethics",
      "S08": "Six Recollections",
      "END": "Closing",
      "afterword": "About This Book | A Gentle Beginning"
    },
    "artworkDescriptions": {
      "S01": "A kitten follows the teaching through careful study, while a rabbit follows by faith. Their two streams join the main current toward stream-entry and nirvana; all four illustrated labels are provided as web text.",
      "S02": "An owl holds a lantern beside the kitten and rabbit in a wooden boat. Four signs show good friends, the true teaching, rational application of mind, and practice in line with the teaching.",
      "S03": "On the left, a worried lion monarch sits on a throne among clouds above a dark whirlpool. On the right, a simply dressed rabbit eats beneath a tree inside a golden shield.",
      "S04": "A distant image of the Buddha sends rays of light across a lake toward a little boat carrying the kitten and rabbit.",
      "S05": "An open book shines above the river. The kitten looks through a telescope while the rabbit cups cool water in his paws as they sail.",
      "S06": "The kitten and rabbit join their palms in a boat. A deer and an elephant, standing upright in robes, appear beside a golden field on the right bank.",
      "S07": "The kitten looks through a telescope as he and the rabbit sail inside a golden shield that protects the entire boat.",
      "S08": "The little boat sails through great waves beneath a golden shield. Six signs name recollection of the Buddha, the teaching, the Saṅgha, ethics, generosity, and the deities.",
      "END": "The complete six-recollections illustration returns beneath a dark shade, with a two-line closing message."
    },
    "ui": {
      "docTitle": "Four Unshakable Purities and Six Recollections | SutraZen Picture Book",
      "h1": "Four Unshakable Purities and Six Recollections Picture Book",
      "backPortrait": "‹ Four Purities and Six Recollections Guide",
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
      "scenePrefix": "Scene {n} · {title}",
      "pagePos": "{i} / {n} pages",
      "overlayAria": "Labels in the illustration",
      "navigationAria": "Picture book pages",
      "selectAria": "Choose a scene",
      "verseAria": "Scripture for this page; scroll to read",
      "captionAria": "This page’s narration; scroll to read",
      "textAria": "This page’s text; scroll to read",
      "noScript": "Enable JavaScript to turn pages, or ",
      "watchVideo": "watch the original video",
      "restart": "Read Again",
      "showCaptions": "Show Captions",
      "hideCaptions": "Hide Captions",
      "closeSubtitles": "Hide Captions",
      "openSubtitles": "Show Captions",
      "originalSuffix": "; original illustration"
    },
    "editorialNote": "This picture book is based mainly on SN 55.1, A Wheel-Turning Monarch, with reference to Saṃyukta Āgama discourses 61, 554, and 843.\nTo help readers become more familiar with the Dharma, we explain the teachings through pictures and everyday language.\nA picture book’s interpretation is necessarily brief and cannot convey all the depth of the original discourses. Please rely on the original texts when interpreting the teachings.\nWe sincerely encourage readers to read the original discourses and savor the Buddha’s wisdom and compassion.\nWe hope this picture book can be a starting point for your journey into the scriptures.",
    "canonicalCredits": "English canonical excerpts: Bhikkhu Sujato / SuttaCentral, CC0 1.0. The picture-book narration is an illustrated retelling based on the cited Chinese and Pāli discourses. Full parallels and related Pāli comparisons are identified separately. Related comparisons are not English translations of the Chinese originals; their source context remains available in the guide.",
    "sources": [
      {
        "uid": "an5.108",
        "url": "https://suttacentral.net/an5.108/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/an/an5/an5.108_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/an/an5/an5.108_translation-en-sujato.json",
        "rawSHA256": "efda6c8f8c3977effc82bc05b4f24ce0c1e24e9fd804a26b673594c5ecbfbb33",
        "localFile": "official/an5.108_translation-en-sujato.json",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      },
      {
        "uid": "an6.10",
        "url": "https://suttacentral.net/an6.10/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/an/an6/an6.10_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/an/an6/an6.10_translation-en-sujato.json",
        "rawSHA256": "0c05957f13c6d93f0c919702aa7e32328e8f1984ceba12630882f4c743074725",
        "localFile": "official/an6.10_translation-en-sujato.json",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      },
      {
        "uid": "sn25.10",
        "url": "https://suttacentral.net/sn25.10/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/sn/sn25/sn25.10_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/sn/sn25/sn25.10_translation-en-sujato.json",
        "rawSHA256": "0d81c69a145713ba12ea4ec6ab94f52a97b2aa2fa2a59254907a780759c1743d",
        "localFile": "official/sn25.10_translation-en-sujato.json",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      },
      {
        "uid": "sn55.1",
        "url": "https://suttacentral.net/sn55.1/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/sn/sn55/sn55.1_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/sn/sn55/sn55.1_translation-en-sujato.json",
        "rawSHA256": "a057743267395411c2d4bae9d7bddde8b95a9d9bda31feecaf61e6b1b628898e",
        "localFile": "official/sn55.1_translation-en-sujato.json",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      },
      {
        "uid": "sn55.5",
        "url": "https://suttacentral.net/sn55.5/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/sn/sn55/sn55.5_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/sn/sn55/sn55.5_translation-en-sujato.json",
        "rawSHA256": "36e72113bff61c2285409bbaa6f5f61fbc29c141015ad194a8b2b41ab7bf1c22",
        "localFile": "official/sn55.5_translation-en-sujato.json",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      }
    ],
    "quotes": [
      {
        "id": "sa61-followers",
        "uid": "sn25.10",
        "chineseSource": "SA 61",
        "relation": "related",
        "text": "“Mendicants, form is impermanent, decaying, and perishing. Feeling, perception, choices, and consciousness are impermanent, decaying, and perishing. Someone who has faith and confidence in these teachings is called a follower by faith. They’ve stepped into the sure path, they’ve stepped into the level of the true person, and they’ve passed beyond the level of the untrue person. They can’t do any deed which would make them be reborn in hell, the animal realm, or the ghost realm. They can’t die without realizing the fruit of stream-entry.\n\nSomeone who accepts these teachings after deliberating them with a degree of wisdom is called a follower of teachings. They’ve stepped into the sure path, they’ve stepped into the level of the true person, and they’ve passed beyond the level of the untrue person. They can’t do any deed which would make them be reborn in hell, the animal realm, or the ghost realm. They can’t die without realizing the fruit of stream-entry. Someone who understands and sees these principles is called a stream-enterer, not liable to be reborn in the underworld, assured, destined for awakening.”",
        "source": "https://suttacentral.net/sn25.10/en/sujato",
        "sourceLabel": "SN 25.10 · The Aggregates — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 61, not a translation of that Chinese text",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "sn25.10:1.2",
          "sn25.10:1.3",
          "sn25.10:1.4",
          "sn25.10:1.5",
          "sn25.10:1.6",
          "sn25.10:1.7",
          "sn25.10:1.8",
          "sn25.10:1.9",
          "sn25.10:2.1",
          "sn25.10:2.2",
          "sn25.10:2.3",
          "sn25.10:2.4",
          "sn25.10:2.5"
        ],
        "segmentGroups": [
          [
            "sn25.10:1.2",
            "sn25.10:1.3",
            "sn25.10:1.4",
            "sn25.10:1.5",
            "sn25.10:1.6",
            "sn25.10:1.7",
            "sn25.10:1.8",
            "sn25.10:1.9"
          ],
          [
            "sn25.10:2.1",
            "sn25.10:2.2",
            "sn25.10:2.3",
            "sn25.10:2.4",
            "sn25.10:2.5"
          ]
        ],
        "comparisonNote": "Both discuss impermanent aggregates, followers by faith and of teachings, and the fruit of stream-entry. No full parallel is asserted: pinned official relationship metadata does not list SA61, and the official suttaplex API reports no parallels. SN25.10 distinguishes followers who cannot die before realizing the fruit from those already called stream-enterers. The authored picture-book narration is retained as a retelling and does not replace that canonical distinction.",
        "guideParagraphIndexes": null,
        "chineseOriginalGuide": "../#sa61",
        "chineseOriginalSource": "https://suttacentral.net/sa61/lzh/taisho",
        "chineseOriginalSAT": null
      },
      {
        "id": "sa843-stream-factors",
        "uid": "sn55.5",
        "chineseSource": "SA 843",
        "relation": "full",
        "text": "“Sir, the factors for stream-entry are associating with true persons, listening to the true teaching, rational application of mind, and practicing in line with the teaching.”\n\n“Sir, the stream is simply this noble eightfold path, that is: right view, right purpose, right speech, right action, right livelihood, right effort, right mindfulness, and right immersion.”\n\n“Sir, anyone who possesses this noble eightfold path is called a stream-enterer, the venerable of such name and such clan.”",
        "source": "https://suttacentral.net/sn55.5/en/sujato",
        "sourceLabel": "SN 55.5 · With Sāriputta (2nd) — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 843",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "sn55.5:1.4",
          "sn55.5:2.3",
          "sn55.5:2.4",
          "sn55.5:3.3"
        ],
        "segmentGroups": [
          [
            "sn55.5:1.4"
          ],
          [
            "sn55.5:2.3",
            "sn55.5:2.4"
          ],
          [
            "sn55.5:3.3"
          ]
        ],
        "comparisonNote": "Official relationship metadata lists SN55.5 and SA843 as full parallels. The selected English paragraphs cover factors for stream-entry, the stream, and the stream-enterer. SA843 additionally describes four qualities of a stream-enterer; that Chinese wording is not silently inserted into Sujato’s SN55.5.",
        "guideParagraphIndexes": [
          2,
          5,
          8
        ],
        "chineseOriginalGuide": "../#sa843",
        "chineseOriginalSource": "https://suttacentral.net/sa843/lzh/taisho",
        "chineseOriginalSAT": null
      },
      {
        "id": "sn55-1-monarch",
        "uid": "sn55.1",
        "chineseSource": "SN 55.1",
        "relation": "same",
        "text": "“Mendicants, suppose a wheel-turning monarch were to rule as sovereign lord over these four continents. And when his body breaks up, after death, he’s reborn in a good place, a heavenly realm, in the company of the gods of the thirty-three. There he amuses himself in the Garden of Delight, escorted by a band of nymphs, and supplied and provided with the five kinds of heavenly sensual stimulation. Still, as he’s lacking four things, he’s not exempt from hell, the animal realm, or the ghost realm. He’s not exempt from places of loss, bad places, the underworld.\n\nNow suppose a noble disciple wears rags and feeds on scraps of almsfood. Still, as they have four things, they’re exempt from hell, the animal realm, or the ghost realm. They’re exempt from places of loss, bad places, the underworld. What four?",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "sn55.1:1.3",
          "sn55.1:1.4",
          "sn55.1:2.1"
        ],
        "segmentGroups": [
          [
            "sn55.1:1.3"
          ],
          [
            "sn55.1:1.4",
            "sn55.1:2.1"
          ]
        ],
        "comparisonNote": "The original Traditional Chinese scene has a source label but an empty verse body. This English canonical excerpt is an explicit addition for that source-only citation, drawn verbatim from the existing guide’s English comparison paragraphs; the Traditional Chinese original is not changed.",
        "guideParagraphIndexes": [
          2,
          3
        ],
        "chineseOriginalGuide": "../#sn55-1",
        "chineseOriginalSource": null,
        "chineseOriginalSAT": null
      },
      {
        "id": "sn55-1-buddha",
        "uid": "sn55.1",
        "chineseSource": "SN 55.1",
        "relation": "same",
        "text": "It’s when a noble disciple has experiential confidence in the Buddha: ‘That Blessed One is perfected, a fully awakened Buddha, accomplished in knowledge and conduct, holy, knower of the world, supreme guide for those fit for training, teacher of gods and humans, awakened, blessed.’",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "sn55.1:2.2",
          "sn55.1:2.3"
        ],
        "segmentGroups": [
          [
            "sn55.1:2.2",
            "sn55.1:2.3"
          ]
        ],
        "comparisonNote": "Same Pāli discourse as the existing Zhuang Chunjiang Chinese citation; exact Sujato English wording from the guide.",
        "guideParagraphIndexes": [
          4
        ],
        "chineseOriginalGuide": "../#sn55-1",
        "chineseOriginalSource": null,
        "chineseOriginalSAT": null
      },
      {
        "id": "sn55-1-teaching",
        "uid": "sn55.1",
        "chineseSource": "SN 55.1",
        "relation": "same",
        "text": "They have experiential confidence in the teaching: ‘The teaching is well explained by the Buddha—apparent in the present life, immediately effective, inviting inspection, relevant, so that sensible people can know it for themselves.’",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "sn55.1:2.4",
          "sn55.1:2.5"
        ],
        "segmentGroups": [
          [
            "sn55.1:2.4",
            "sn55.1:2.5"
          ]
        ],
        "comparisonNote": "Same Pāli discourse as the existing Zhuang Chunjiang Chinese citation; exact Sujato English wording from the guide.",
        "guideParagraphIndexes": [
          5
        ],
        "chineseOriginalGuide": "../#sn55-1",
        "chineseOriginalSource": null,
        "chineseOriginalSAT": null
      },
      {
        "id": "sn55-1-sangha",
        "uid": "sn55.1",
        "chineseSource": "SN 55.1",
        "relation": "same",
        "text": "They have experiential confidence in the Saṅgha: ‘The Saṅgha of the Buddha’s disciples is practicing the way that’s good, direct, systematic, and proper. It consists of the four pairs, the eight individual persons. This is the Saṅgha of the Buddha’s disciples that is worthy of offerings dedicated to the gods, worthy of hospitality, worthy of a religious donation, worthy of greeting with cupped palms, and is the supreme field of merit for the world.’",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "sn55.1:2.6",
          "sn55.1:2.7"
        ],
        "segmentGroups": [
          [
            "sn55.1:2.6",
            "sn55.1:2.7"
          ]
        ],
        "comparisonNote": "Same Pāli discourse as the existing Zhuang Chunjiang Chinese citation; exact Sujato English wording from the guide.",
        "guideParagraphIndexes": [
          6
        ],
        "chineseOriginalGuide": "../#sn55-1",
        "chineseOriginalSource": null,
        "chineseOriginalSAT": null
      },
      {
        "id": "sa554-five-qualities",
        "uid": "an5.108",
        "chineseSource": "SA 554",
        "relation": "related",
        "text": "“Mendicants, a mendicant with five qualities is worthy of offerings dedicated to the gods, worthy of hospitality, worthy of a religious donation, worthy of veneration with cupped palms, and is the supreme field of merit for the world.\n\nWhat five? It’s when they have the entire spectrum of the adept’s ethics, immersion, wisdom, freedom, and knowledge and vision of freedom. A mendicant with these five qualities … is the supreme field of merit for the world.”",
        "source": "https://suttacentral.net/an5.108/en/sujato",
        "sourceLabel": "AN 5.108 · An adept — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an5.108:1.1",
          "an5.108:2.1",
          "an5.108:2.2",
          "an5.108:2.3"
        ],
        "segmentGroups": [
          [
            "an5.108:1.1"
          ],
          [
            "an5.108:2.1",
            "an5.108:2.2",
            "an5.108:2.3"
          ]
        ],
        "comparisonNote": "A related Pāli teaching on the adept’s five qualities and the supreme field of merit. This is not an English translation or a claimed full parallel of the Chinese discourse in which Mahākaccāna visits the sick chief of Hari village. The Chinese original remains available from the guide at #sa554. Official suttaplex API SA554 reports parallel_count=0; pinned relationship metadata lists SA551/552/553 with their respective Hāliddikāni parallels, but not SA554.",
        "guideParagraphIndexes": null,
        "chineseOriginalGuide": "../#sa554",
        "chineseOriginalSource": "https://suttacentral.net/sa554/lzh/taisho",
        "chineseOriginalSAT": "https://21dzk.l.u-tokyo.ac.jp/SAT2018/T0099_.02.0145a24.html"
      },
      {
        "id": "sn55-1-ethics",
        "uid": "sn55.1",
        "chineseSource": "SN 55.1",
        "relation": "same",
        "text": "Furthermore, a noble disciple’s ethical conduct is loved by the noble ones, unbroken, impeccable, spotless, and unmarred, liberating, praised by sensible people, not mistaken, and leading to immersion.",
        "source": "https://suttacentral.net/sn55.1/en/sujato",
        "sourceLabel": "SN 55.1 · A Wheel-Turning Monarch — Bhikkhu Sujato / SuttaCentral (CC0)",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "sn55.1:2.8"
        ],
        "segmentGroups": [
          [
            "sn55.1:2.8"
          ]
        ],
        "comparisonNote": "Same Pāli discourse as the existing Zhuang Chunjiang Chinese citation; exact Sujato English wording from the guide.",
        "guideParagraphIndexes": [
          7
        ],
        "chineseOriginalGuide": "../#sn55-1",
        "chineseOriginalSource": null,
        "chineseOriginalSAT": null
      },
      {
        "id": "sa554-six-recollections",
        "uid": "an6.10",
        "chineseSource": "SA 554",
        "relation": "related",
        "text": "Firstly, a noble disciple recollects the Realized One: ‘That Blessed One is perfected, a fully awakened Buddha, accomplished in knowledge and conduct, holy, knower of the world, supreme guide for those fit for training, teacher of gods and humans, awakened, blessed.’ When a noble disciple recollects the Realized One their mind is not full of greed, hate, and delusion. At that time their mind is quite unswerving, based on the Realized One. A noble disciple whose mind is unswerving finds inspiration in the meaning and the teaching, and finds joy connected with the teaching. When they’re joyful, rapture springs up. When the mind is full of rapture, the body becomes tranquil. When the body is tranquil, they feel bliss. And when they’re blissful, the mind becomes immersed in samādhi.\n\nFurthermore, a noble disciple recollects the teaching: ‘The teaching is well explained by the Buddha—apparent in the present life, immediately effective, inviting inspection, relevant, so that sensible people can know it for themselves.’\n\nFurthermore, a noble disciple recollects the Saṅgha: ‘The Saṅgha of the Buddha’s disciples is practicing the way that’s good, direct, systematic, and proper. It consists of the four pairs, the eight individual persons. This is the Saṅgha of the Buddha’s disciples that is worthy of offerings dedicated to the gods, worthy of hospitality, worthy of a religious donation, worthy of greeting with cupped palms, and is the supreme field of merit for the world.’\n\nFurthermore, a noble disciple recollects their own ethical precepts, which are intact, impeccable, spotless, and unmarred, liberating, praised by sensible people, not mistaken, and leading to immersion.\n\nFurthermore, a noble disciple recollects their generosity: ‘I’m so fortunate, so very fortunate! Among people full of the stain of stinginess I live at home with heart rid of the stain of stinginess, freely generous, open-handed, loving to let go, committed to charity, loving to give and to share.’\n\nFurthermore, a noble disciple recollects the deities: ‘There are the gods of the four great kings, the gods of the thirty-three, the gods of Yama, the joyful gods, the gods who love to create, the gods who control what is created by others, the gods of the Divinity’s host, and gods even higher than these. When those deities passed away from here, they were reborn there because of their faith, ethics, learning, generosity, and wisdom. I, too, have the same kind of faith, ethics, learning, generosity, and wisdom.’",
        "source": "https://suttacentral.net/an6.10/en/sujato",
        "sourceLabel": "AN 6.10 · With Mahānāma — Bhikkhu Sujato / SuttaCentral (CC0); related Pāli comparison for SA 554, not a translation of that Chinese text",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an6.10:2.2",
          "an6.10:2.3",
          "an6.10:2.4",
          "an6.10:2.5",
          "an6.10:2.6",
          "an6.10:2.7",
          "an6.10:3.1",
          "an6.10:3.2",
          "an6.10:4.1",
          "an6.10:4.2",
          "an6.10:5.1",
          "an6.10:6.1",
          "an6.10:6.2",
          "an6.10:6.3",
          "an6.10:7.1",
          "an6.10:7.2",
          "an6.10:7.3"
        ],
        "segmentGroups": [
          [
            "an6.10:2.2",
            "an6.10:2.3",
            "an6.10:2.4",
            "an6.10:2.5",
            "an6.10:2.6",
            "an6.10:2.7"
          ],
          [
            "an6.10:3.1",
            "an6.10:3.2"
          ],
          [
            "an6.10:4.1",
            "an6.10:4.2"
          ],
          [
            "an6.10:5.1"
          ],
          [
            "an6.10:6.1",
            "an6.10:6.2",
            "an6.10:6.3"
          ],
          [
            "an6.10:7.1",
            "an6.10:7.2",
            "an6.10:7.3"
          ]
        ],
        "comparisonNote": "A related Pāli teaching giving all six recollections. It is addressed to Mahānāma, not the sick chief of Hari village, and is not an English translation or a claimed full parallel of SA554. AN11.11, AN11.12, AN11.13, SN22.3, SN22.4, SN35.130, SN41.10, and SN55.54 were also inspected. AN11.12 mentions Mahānāma’s recent recovery, but the interlocutor and setting differ. Preserve access to the actual Chinese original through the guide at #sa554.",
        "guideParagraphIndexes": null,
        "chineseOriginalGuide": "../#sa554",
        "chineseOriginalSource": "https://suttacentral.net/sa554/lzh/taisho",
        "chineseOriginalSAT": "https://21dzk.l.u-tokyo.ac.jp/SAT2018/T0099_.02.0145a24.html"
      }
    ]
  },
  "ja": {
    "lang": "ja",
    "bookTitle": "四不壊浄と六念",
    "totalPages": 95,
    "sceneTitles": {
      "S01": "随法行と随信行",
      "S02": "四入流分",
      "S03": "転輪王と聖なる弟子",
      "S04": "仏不壊浄",
      "S05": "法不壊浄",
      "S06": "僧不壊浄",
      "S07": "聖戒の成就",
      "S08": "六念",
      "END": "おわり",
      "afterword": "制作について｜経蔵への入り口"
    },
    "scenes": [
      {
        "id": "S01",
        "title": "随法行と随信行",
        "start": 0,
        "topSubtitleLayout": {
          "align": "left",
          "color": "black"
        },
        "artOverlay": []
      },
      {
        "id": "S02",
        "title": "四入流分",
        "start": 12,
        "topSubtitleLayout": {
          "align": "left",
          "color": "black"
        },
        "artOverlay": [
          {
            "text": "四入流分",
            "xPct": 43,
            "yPct": 19,
            "maxWidthPct": 28,
            "fontSizePctOfImageWidth": 6,
            "anchor": "center",
            "align": "center",
            "color": "#ffffff",
            "safeArea": "原画に対応する表示範囲。実際の配置はリーダーの検証記録を参照。",
            "startSec": 71,
            "endSec": 113,
            "portraitOverride": "縦向きでも元の絵に対する位置を保ちます。"
          }
        ]
      },
      {
        "id": "S03",
        "title": "転輪王と聖なる弟子",
        "start": 21,
        "topSubtitleLayout": {
          "align": "left",
          "color": "black"
        },
        "artOverlay": []
      },
      {
        "id": "S04",
        "title": "仏不壊浄",
        "start": 32,
        "topSubtitleLayout": {
          "align": "left",
          "color": "black"
        },
        "artOverlay": [
          {
            "text": "仏不壊浄",
            "xPct": 50,
            "yPct": 37,
            "maxWidthPct": 45,
            "fontSizePctOfImageWidth": 9,
            "anchor": "center",
            "align": "center",
            "color": "#ffffff",
            "safeArea": "原画に対応する表示範囲。実際の配置はリーダーの検証記録を参照。",
            "startSec": 175,
            "endSec": 251,
            "portraitOverride": "縦向きでも元の絵に対する位置を保ちます。"
          }
        ]
      },
      {
        "id": "S05",
        "title": "法不壊浄",
        "start": 44,
        "topSubtitleLayout": {
          "align": "left",
          "color": "black"
        },
        "artOverlay": [
          {
            "text": "法不壊浄",
            "xPct": 50,
            "yPct": 30,
            "maxWidthPct": 45,
            "fontSizePctOfImageWidth": 9,
            "anchor": "center",
            "align": "center",
            "color": "#ffffff",
            "safeArea": "原画に対応する表示範囲。実際の配置はリーダーの検証記録を参照。",
            "startSec": 251,
            "endSec": 311,
            "portraitOverride": "縦向きでも元の絵に対する位置を保ちます。"
          }
        ]
      },
      {
        "id": "S06",
        "title": "僧不壊浄",
        "start": 55,
        "topSubtitleLayout": {
          "align": "left",
          "color": "black"
        },
        "artOverlay": [
          {
            "text": "僧不壊浄",
            "xPct": 41,
            "yPct": 24,
            "maxWidthPct": 45,
            "fontSizePctOfImageWidth": 9,
            "anchor": "center",
            "align": "center",
            "color": "#ffffff",
            "safeArea": "原画に対応する表示範囲。実際の配置はリーダーの検証記録を参照。",
            "startSec": 311,
            "endSec": 391,
            "portraitOverride": "縦向きでも元の絵に対する位置を保ちます。"
          }
        ]
      },
      {
        "id": "S07",
        "title": "聖戒の成就",
        "start": 69,
        "topSubtitleLayout": {
          "align": "left",
          "color": "black"
        },
        "artOverlay": [
          {
            "text": "聖戒の成就",
            "xPct": 50,
            "yPct": 30,
            "maxWidthPct": 45,
            "fontSizePctOfImageWidth": 9,
            "anchor": "center",
            "align": "center",
            "color": "#ffffff",
            "safeArea": "原画に対応する表示範囲。実際の配置はリーダーの検証記録を参照。",
            "startSec": 391,
            "endSec": 459,
            "portraitOverride": "縦向きでも元の絵に対する位置を保ちます。"
          }
        ]
      },
      {
        "id": "S08",
        "title": "六念",
        "start": 82,
        "topSubtitleLayout": {
          "align": "left",
          "color": "black"
        },
        "artOverlay": [
          {
            "text": "六念",
            "xPct": 50,
            "yPct": 30,
            "maxWidthPct": 22,
            "fontSizePctOfImageWidth": 9,
            "anchor": "center",
            "align": "center",
            "color": "#ffffff",
            "safeArea": "原画に対応する表示範囲。実際の配置はリーダーの検証記録を参照。",
            "startSec": 459,
            "endSec": 525,
            "portraitOverride": "縦向きでも元の絵に対する位置を保ちます。"
          }
        ]
      },
      {
        "id": "END",
        "title": "おわり",
        "start": 93,
        "topSubtitleLayout": {
          "align": "left",
          "color": "black"
        },
        "artOverlay": [
          {
            "text": "これからは、どんな風雨の中でも、\nこの舟は、もう沈みません。",
            "xPct": 50,
            "yPct": 54,
            "maxWidthPct": 82,
            "fontSizePctOfImageWidth": 7.2,
            "anchor": "center",
            "align": "center",
            "color": "#ffffff",
            "startSec": 525,
            "endSec": 531.367,
            "safeArea": "原画に対応する表示範囲。実際の配置はリーダーの検証記録を参照。",
            "portraitOverride": "縦向きでも元の絵に対する位置を保ちます。"
          }
        ]
      },
      {
        "id": "afterword",
        "title": "制作について｜経蔵への入り口",
        "start": 94,
        "topSubtitleLayout": {
          "align": "left",
          "color": "white"
        },
        "artOverlay": []
      }
    ],
    "pages": [
      {
        "scene": "S01",
        "subtitle": 1,
        "atSec": 1,
        "title": "随法行と随信行",
        "lines": [
          "修行という小さな川のほとりでは、誰もが少しずつ違うところから歩み始めます。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
        "dimensions": [
          1679,
          937
        ],
        "verse": "比丘たちよ、彼が、これらの法（性質）を、このように、信を置き、信念するなら、この者は、『信に従い行く者として、正しい〔道〕たることの決定に参入した者であり、正なる人士の境地に参入した者であり、凡夫の境地を超克した者であり、すなわち、行為を為して〔そののち〕、あるいは、地獄に〔再生し〕、あるいは、畜生の胎に〔再生し〕、あるいは、餓鬼の境域に再生することになる、その行為を為すことが不可能となり、さらに、すなわち、預流果を実証しないあいだ、それまでは、命を終えることが不可能となる』〔と〕説かれます。\n比丘たちよ、彼に、まさに、これらの法（性質）が、このように、智慧によって、適量に納得があり受認されるなら、この者は、『法（教え）に従い行く者として、正しい〔道〕たることの決定に参入した者であり、正なる人士の境地に参入した者であり、凡夫の境地を超克した者であり、すなわち、行為を為して〔そののち〕、あるいは、地獄に〔再生し〕、あるいは、畜生の胎に〔再生し〕、あるいは、餓鬼の境域に再生することになる、その行為を為すことが不可能となり、さらに、すなわち、預流果を実証しないあいだ、それまでは、命を終えることが不可能となる』〔と〕説かれます。",
        "verseLabel": "相応部25.10（範疇の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第61経と対照（関連教説・同一本文ではない））",
        "source": "https://suttacentral.net/sn25.10/jpn/kansai",
        "quoteKey": "S01",
        "end": false,
        "index": 0,
        "imageAlt": "随法行の子猫と随信行のうさぎ。二つの小川が、須陀洹と涅槃へ続く本流に合わさります。絵の中には四つの学習用のことばがあります。",
        "sourceLabel": "相応部25.10（範疇の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第61経と対照（関連教説・同一本文ではない））",
        "quoteId": "sa61-followers"
      },
      {
        "scene": "S01",
        "subtitle": 2,
        "atSec": 7,
        "title": "随法行と随信行",
        "lines": [
          "ほら、学士帽とガウンを身につけた「随法行」の子猫がいます。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
        "dimensions": [
          1679,
          937
        ],
        "verse": "比丘たちよ、彼が、これらの法（性質）を、このように、信を置き、信念するなら、この者は、『信に従い行く者として、正しい〔道〕たることの決定に参入した者であり、正なる人士の境地に参入した者であり、凡夫の境地を超克した者であり、すなわち、行為を為して〔そののち〕、あるいは、地獄に〔再生し〕、あるいは、畜生の胎に〔再生し〕、あるいは、餓鬼の境域に再生することになる、その行為を為すことが不可能となり、さらに、すなわち、預流果を実証しないあいだ、それまでは、命を終えることが不可能となる』〔と〕説かれます。\n比丘たちよ、彼に、まさに、これらの法（性質）が、このように、智慧によって、適量に納得があり受認されるなら、この者は、『法（教え）に従い行く者として、正しい〔道〕たることの決定に参入した者であり、正なる人士の境地に参入した者であり、凡夫の境地を超克した者であり、すなわち、行為を為して〔そののち〕、あるいは、地獄に〔再生し〕、あるいは、畜生の胎に〔再生し〕、あるいは、餓鬼の境域に再生することになる、その行為を為すことが不可能となり、さらに、すなわち、預流果を実証しないあいだ、それまでは、命を終えることが不可能となる』〔と〕説かれます。",
        "verseLabel": "相応部25.10（範疇の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第61経と対照（関連教説・同一本文ではない））",
        "source": "https://suttacentral.net/sn25.10/jpn/kansai",
        "quoteKey": "S01",
        "end": false,
        "index": 1,
        "imageAlt": "随法行の子猫と随信行のうさぎ。二つの小川が、須陀洹と涅槃へ続く本流に合わさります。絵の中には四つの学習用のことばがあります。",
        "sourceLabel": "相応部25.10（範疇の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第61経と対照（関連教説・同一本文ではない））",
        "quoteId": "sa61-followers"
      },
      {
        "scene": "S01",
        "subtitle": 3,
        "atSec": 11,
        "title": "随法行と随信行",
        "lines": [
          "鋭い智慧を持つ彼は、何事も虫眼鏡を手に、じっくり観察して考えるのが好きです。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
        "dimensions": [
          1679,
          937
        ],
        "verse": "比丘たちよ、彼が、これらの法（性質）を、このように、信を置き、信念するなら、この者は、『信に従い行く者として、正しい〔道〕たることの決定に参入した者であり、正なる人士の境地に参入した者であり、凡夫の境地を超克した者であり、すなわち、行為を為して〔そののち〕、あるいは、地獄に〔再生し〕、あるいは、畜生の胎に〔再生し〕、あるいは、餓鬼の境域に再生することになる、その行為を為すことが不可能となり、さらに、すなわち、預流果を実証しないあいだ、それまでは、命を終えることが不可能となる』〔と〕説かれます。\n比丘たちよ、彼に、まさに、これらの法（性質）が、このように、智慧によって、適量に納得があり受認されるなら、この者は、『法（教え）に従い行く者として、正しい〔道〕たることの決定に参入した者であり、正なる人士の境地に参入した者であり、凡夫の境地を超克した者であり、すなわち、行為を為して〔そののち〕、あるいは、地獄に〔再生し〕、あるいは、畜生の胎に〔再生し〕、あるいは、餓鬼の境域に再生することになる、その行為を為すことが不可能となり、さらに、すなわち、預流果を実証しないあいだ、それまでは、命を終えることが不可能となる』〔と〕説かれます。",
        "verseLabel": "相応部25.10（範疇の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第61経と対照（関連教説・同一本文ではない））",
        "source": "https://suttacentral.net/sn25.10/jpn/kansai",
        "quoteKey": "S01",
        "end": false,
        "index": 2,
        "imageAlt": "随法行の子猫と随信行のうさぎ。二つの小川が、須陀洹と涅槃へ続く本流に合わさります。絵の中には四つの学習用のことばがあります。",
        "sourceLabel": "相応部25.10（範疇の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第61経と対照（関連教説・同一本文ではない））",
        "quoteId": "sa61-followers"
      },
      {
        "scene": "S01",
        "subtitle": 4,
        "atSec": 19,
        "title": "随法行と随信行",
        "lines": [
          "本の上に浮かぶ筋道を読み取り、命の無常をすっかり納得するまで考えてから、"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
        "dimensions": [
          1679,
          937
        ],
        "verse": "比丘たちよ、彼が、これらの法（性質）を、このように、信を置き、信念するなら、この者は、『信に従い行く者として、正しい〔道〕たることの決定に参入した者であり、正なる人士の境地に参入した者であり、凡夫の境地を超克した者であり、すなわち、行為を為して〔そののち〕、あるいは、地獄に〔再生し〕、あるいは、畜生の胎に〔再生し〕、あるいは、餓鬼の境域に再生することになる、その行為を為すことが不可能となり、さらに、すなわち、預流果を実証しないあいだ、それまでは、命を終えることが不可能となる』〔と〕説かれます。\n比丘たちよ、彼に、まさに、これらの法（性質）が、このように、智慧によって、適量に納得があり受認されるなら、この者は、『法（教え）に従い行く者として、正しい〔道〕たることの決定に参入した者であり、正なる人士の境地に参入した者であり、凡夫の境地を超克した者であり、すなわち、行為を為して〔そののち〕、あるいは、地獄に〔再生し〕、あるいは、畜生の胎に〔再生し〕、あるいは、餓鬼の境域に再生することになる、その行為を為すことが不可能となり、さらに、すなわち、預流果を実証しないあいだ、それまでは、命を終えることが不可能となる』〔と〕説かれます。",
        "verseLabel": "相応部25.10（範疇の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第61経と対照（関連教説・同一本文ではない））",
        "source": "https://suttacentral.net/sn25.10/jpn/kansai",
        "quoteKey": "S01",
        "end": false,
        "index": 3,
        "imageAlt": "随法行の子猫と随信行のうさぎ。二つの小川が、須陀洹と涅槃へ続く本流に合わさります。絵の中には四つの学習用のことばがあります。",
        "sourceLabel": "相応部25.10（範疇の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第61経と対照（関連教説・同一本文ではない））",
        "quoteId": "sa61-followers"
      },
      {
        "scene": "S01",
        "subtitle": 5,
        "atSec": 23,
        "title": "随法行と随信行",
        "lines": [
          "ようやく安心して、次の一歩を踏み出します。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
        "dimensions": [
          1679,
          937
        ],
        "verse": "比丘たちよ、彼が、これらの法（性質）を、このように、信を置き、信念するなら、この者は、『信に従い行く者として、正しい〔道〕たることの決定に参入した者であり、正なる人士の境地に参入した者であり、凡夫の境地を超克した者であり、すなわち、行為を為して〔そののち〕、あるいは、地獄に〔再生し〕、あるいは、畜生の胎に〔再生し〕、あるいは、餓鬼の境域に再生することになる、その行為を為すことが不可能となり、さらに、すなわち、預流果を実証しないあいだ、それまでは、命を終えることが不可能となる』〔と〕説かれます。\n比丘たちよ、彼に、まさに、これらの法（性質）が、このように、智慧によって、適量に納得があり受認されるなら、この者は、『法（教え）に従い行く者として、正しい〔道〕たることの決定に参入した者であり、正なる人士の境地に参入した者であり、凡夫の境地を超克した者であり、すなわち、行為を為して〔そののち〕、あるいは、地獄に〔再生し〕、あるいは、畜生の胎に〔再生し〕、あるいは、餓鬼の境域に再生することになる、その行為を為すことが不可能となり、さらに、すなわち、預流果を実証しないあいだ、それまでは、命を終えることが不可能となる』〔と〕説かれます。",
        "verseLabel": "相応部25.10（範疇の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第61経と対照（関連教説・同一本文ではない））",
        "source": "https://suttacentral.net/sn25.10/jpn/kansai",
        "quoteKey": "S01",
        "end": false,
        "index": 4,
        "imageAlt": "随法行の子猫と随信行のうさぎ。二つの小川が、須陀洹と涅槃へ続く本流に合わさります。絵の中には四つの学習用のことばがあります。",
        "sourceLabel": "相応部25.10（範疇の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第61経と対照（関連教説・同一本文ではない））",
        "quoteId": "sa61-followers"
      },
      {
        "scene": "S01",
        "subtitle": 6,
        "atSec": 27,
        "title": "随法行と随信行",
        "lines": [
          "もう一方には、手を合わせ、澄んだ目をした「随信行」の子うさぎがいます。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
        "dimensions": [
          1679,
          937
        ],
        "verse": "比丘たちよ、彼が、これらの法（性質）を、このように、信を置き、信念するなら、この者は、『信に従い行く者として、正しい〔道〕たることの決定に参入した者であり、正なる人士の境地に参入した者であり、凡夫の境地を超克した者であり、すなわち、行為を為して〔そののち〕、あるいは、地獄に〔再生し〕、あるいは、畜生の胎に〔再生し〕、あるいは、餓鬼の境域に再生することになる、その行為を為すことが不可能となり、さらに、すなわち、預流果を実証しないあいだ、それまでは、命を終えることが不可能となる』〔と〕説かれます。\n比丘たちよ、彼に、まさに、これらの法（性質）が、このように、智慧によって、適量に納得があり受認されるなら、この者は、『法（教え）に従い行く者として、正しい〔道〕たることの決定に参入した者であり、正なる人士の境地に参入した者であり、凡夫の境地を超克した者であり、すなわち、行為を為して〔そののち〕、あるいは、地獄に〔再生し〕、あるいは、畜生の胎に〔再生し〕、あるいは、餓鬼の境域に再生することになる、その行為を為すことが不可能となり、さらに、すなわち、預流果を実証しないあいだ、それまでは、命を終えることが不可能となる』〔と〕説かれます。",
        "verseLabel": "相応部25.10（範疇の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第61経と対照（関連教説・同一本文ではない））",
        "source": "https://suttacentral.net/sn25.10/jpn/kansai",
        "quoteKey": "S01",
        "end": false,
        "index": 5,
        "imageAlt": "随法行の子猫と随信行のうさぎ。二つの小川が、須陀洹と涅槃へ続く本流に合わさります。絵の中には四つの学習用のことばがあります。",
        "sourceLabel": "相応部25.10（範疇の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第61経と対照（関連教説・同一本文ではない））",
        "quoteId": "sa61-followers"
      },
      {
        "scene": "S01",
        "subtitle": 7,
        "atSec": 33,
        "title": "随法行と随信行",
        "lines": [
          "彼は子猫のように理屈を考え抜くわけではありません。それでも、清らかな仏の教えを聞くと、"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
        "dimensions": [
          1679,
          937
        ],
        "verse": "比丘たちよ、彼が、これらの法（性質）を、このように、信を置き、信念するなら、この者は、『信に従い行く者として、正しい〔道〕たることの決定に参入した者であり、正なる人士の境地に参入した者であり、凡夫の境地を超克した者であり、すなわち、行為を為して〔そののち〕、あるいは、地獄に〔再生し〕、あるいは、畜生の胎に〔再生し〕、あるいは、餓鬼の境域に再生することになる、その行為を為すことが不可能となり、さらに、すなわち、預流果を実証しないあいだ、それまでは、命を終えることが不可能となる』〔と〕説かれます。\n比丘たちよ、彼に、まさに、これらの法（性質）が、このように、智慧によって、適量に納得があり受認されるなら、この者は、『法（教え）に従い行く者として、正しい〔道〕たることの決定に参入した者であり、正なる人士の境地に参入した者であり、凡夫の境地を超克した者であり、すなわち、行為を為して〔そののち〕、あるいは、地獄に〔再生し〕、あるいは、畜生の胎に〔再生し〕、あるいは、餓鬼の境域に再生することになる、その行為を為すことが不可能となり、さらに、すなわち、預流果を実証しないあいだ、それまでは、命を終えることが不可能となる』〔と〕説かれます。",
        "verseLabel": "相応部25.10（範疇の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第61経と対照（関連教説・同一本文ではない））",
        "source": "https://suttacentral.net/sn25.10/jpn/kansai",
        "quoteKey": "S01",
        "end": false,
        "index": 6,
        "imageAlt": "随法行の子猫と随信行のうさぎ。二つの小川が、須陀洹と涅槃へ続く本流に合わさります。絵の中には四つの学習用のことばがあります。",
        "sourceLabel": "相応部25.10（範疇の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第61経と対照（関連教説・同一本文ではない））",
        "quoteId": "sa61-followers"
      },
      {
        "scene": "S01",
        "subtitle": 8,
        "atSec": 39,
        "title": "随法行と随信行",
        "lines": [
          "心にとても清らかな信頼と落ち着きが自然に生まれ、そばには蓮の花が咲きました。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
        "dimensions": [
          1679,
          937
        ],
        "verse": "比丘たちよ、彼が、これらの法（性質）を、このように、信を置き、信念するなら、この者は、『信に従い行く者として、正しい〔道〕たることの決定に参入した者であり、正なる人士の境地に参入した者であり、凡夫の境地を超克した者であり、すなわち、行為を為して〔そののち〕、あるいは、地獄に〔再生し〕、あるいは、畜生の胎に〔再生し〕、あるいは、餓鬼の境域に再生することになる、その行為を為すことが不可能となり、さらに、すなわち、預流果を実証しないあいだ、それまでは、命を終えることが不可能となる』〔と〕説かれます。\n比丘たちよ、彼に、まさに、これらの法（性質）が、このように、智慧によって、適量に納得があり受認されるなら、この者は、『法（教え）に従い行く者として、正しい〔道〕たることの決定に参入した者であり、正なる人士の境地に参入した者であり、凡夫の境地を超克した者であり、すなわち、行為を為して〔そののち〕、あるいは、地獄に〔再生し〕、あるいは、畜生の胎に〔再生し〕、あるいは、餓鬼の境域に再生することになる、その行為を為すことが不可能となり、さらに、すなわち、預流果を実証しないあいだ、それまでは、命を終えることが不可能となる』〔と〕説かれます。",
        "verseLabel": "相応部25.10（範疇の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第61経と対照（関連教説・同一本文ではない））",
        "source": "https://suttacentral.net/sn25.10/jpn/kansai",
        "quoteKey": "S01",
        "end": false,
        "index": 7,
        "imageAlt": "随法行の子猫と随信行のうさぎ。二つの小川が、須陀洹と涅槃へ続く本流に合わさります。絵の中には四つの学習用のことばがあります。",
        "sourceLabel": "相応部25.10（範疇の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第61経と対照（関連教説・同一本文ではない））",
        "quoteId": "sa61-followers"
      },
      {
        "scene": "S01",
        "subtitle": 9,
        "atSec": 45,
        "title": "随法行と随信行",
        "lines": [
          "ほら、この違う二つの力が川の本流で合わさると、二人とも凡夫の境地を越えています。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
        "dimensions": [
          1679,
          937
        ],
        "verse": "比丘たちよ、彼が、これらの法（性質）を、このように、信を置き、信念するなら、この者は、『信に従い行く者として、正しい〔道〕たることの決定に参入した者であり、正なる人士の境地に参入した者であり、凡夫の境地を超克した者であり、すなわち、行為を為して〔そののち〕、あるいは、地獄に〔再生し〕、あるいは、畜生の胎に〔再生し〕、あるいは、餓鬼の境域に再生することになる、その行為を為すことが不可能となり、さらに、すなわち、預流果を実証しないあいだ、それまでは、命を終えることが不可能となる』〔と〕説かれます。\n比丘たちよ、彼に、まさに、これらの法（性質）が、このように、智慧によって、適量に納得があり受認されるなら、この者は、『法（教え）に従い行く者として、正しい〔道〕たることの決定に参入した者であり、正なる人士の境地に参入した者であり、凡夫の境地を超克した者であり、すなわち、行為を為して〔そののち〕、あるいは、地獄に〔再生し〕、あるいは、畜生の胎に〔再生し〕、あるいは、餓鬼の境域に再生することになる、その行為を為すことが不可能となり、さらに、すなわち、預流果を実証しないあいだ、それまでは、命を終えることが不可能となる』〔と〕説かれます。",
        "verseLabel": "相応部25.10（範疇の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第61経と対照（関連教説・同一本文ではない））",
        "source": "https://suttacentral.net/sn25.10/jpn/kansai",
        "quoteKey": "S01",
        "end": false,
        "index": 8,
        "imageAlt": "随法行の子猫と随信行のうさぎ。二つの小川が、須陀洹と涅槃へ続く本流に合わさります。絵の中には四つの学習用のことばがあります。",
        "sourceLabel": "相応部25.10（範疇の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第61経と対照（関連教説・同一本文ではない））",
        "quoteId": "sa61-followers"
      },
      {
        "scene": "S01",
        "subtitle": 10,
        "atSec": 53,
        "title": "随法行と随信行",
        "lines": [
          "子猫のように物事を観察する智慧も、子うさぎのように心から信じる力も、"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
        "dimensions": [
          1679,
          937
        ],
        "verse": "比丘たちよ、彼が、これらの法（性質）を、このように、信を置き、信念するなら、この者は、『信に従い行く者として、正しい〔道〕たることの決定に参入した者であり、正なる人士の境地に参入した者であり、凡夫の境地を超克した者であり、すなわち、行為を為して〔そののち〕、あるいは、地獄に〔再生し〕、あるいは、畜生の胎に〔再生し〕、あるいは、餓鬼の境域に再生することになる、その行為を為すことが不可能となり、さらに、すなわち、預流果を実証しないあいだ、それまでは、命を終えることが不可能となる』〔と〕説かれます。\n比丘たちよ、彼に、まさに、これらの法（性質）が、このように、智慧によって、適量に納得があり受認されるなら、この者は、『法（教え）に従い行く者として、正しい〔道〕たることの決定に参入した者であり、正なる人士の境地に参入した者であり、凡夫の境地を超克した者であり、すなわち、行為を為して〔そののち〕、あるいは、地獄に〔再生し〕、あるいは、畜生の胎に〔再生し〕、あるいは、餓鬼の境域に再生することになる、その行為を為すことが不可能となり、さらに、すなわち、預流果を実証しないあいだ、それまでは、命を終えることが不可能となる』〔と〕説かれます。",
        "verseLabel": "相応部25.10（範疇の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第61経と対照（関連教説・同一本文ではない））",
        "source": "https://suttacentral.net/sn25.10/jpn/kansai",
        "quoteKey": "S01",
        "end": false,
        "index": 9,
        "imageAlt": "随法行の子猫と随信行のうさぎ。二つの小川が、須陀洹と涅槃へ続く本流に合わさります。絵の中には四つの学習用のことばがあります。",
        "sourceLabel": "相応部25.10（範疇の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第61経と対照（関連教説・同一本文ではない））",
        "quoteId": "sa61-followers"
      },
      {
        "scene": "S01",
        "subtitle": 11,
        "atSec": 59,
        "title": "随法行と随信行",
        "lines": [
          "目指すところが同じで、本流に沿って進むなら、二人はともに「須陀洹」となり、"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
        "dimensions": [
          1679,
          937
        ],
        "verse": "比丘たちよ、彼が、これらの法（性質）を、このように、信を置き、信念するなら、この者は、『信に従い行く者として、正しい〔道〕たることの決定に参入した者であり、正なる人士の境地に参入した者であり、凡夫の境地を超克した者であり、すなわち、行為を為して〔そののち〕、あるいは、地獄に〔再生し〕、あるいは、畜生の胎に〔再生し〕、あるいは、餓鬼の境域に再生することになる、その行為を為すことが不可能となり、さらに、すなわち、預流果を実証しないあいだ、それまでは、命を終えることが不可能となる』〔と〕説かれます。\n比丘たちよ、彼に、まさに、これらの法（性質）が、このように、智慧によって、適量に納得があり受認されるなら、この者は、『法（教え）に従い行く者として、正しい〔道〕たることの決定に参入した者であり、正なる人士の境地に参入した者であり、凡夫の境地を超克した者であり、すなわち、行為を為して〔そののち〕、あるいは、地獄に〔再生し〕、あるいは、畜生の胎に〔再生し〕、あるいは、餓鬼の境域に再生することになる、その行為を為すことが不可能となり、さらに、すなわち、預流果を実証しないあいだ、それまでは、命を終えることが不可能となる』〔と〕説かれます。",
        "verseLabel": "相応部25.10（範疇の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第61経と対照（関連教説・同一本文ではない））",
        "source": "https://suttacentral.net/sn25.10/jpn/kansai",
        "quoteKey": "S01",
        "end": false,
        "index": 10,
        "imageAlt": "随法行の子猫と随信行のうさぎ。二つの小川が、須陀洹と涅槃へ続く本流に合わさります。絵の中には四つの学習用のことばがあります。",
        "sourceLabel": "相応部25.10（範疇の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第61経と対照（関連教説・同一本文ではない））",
        "quoteId": "sa61-followers"
      },
      {
        "scene": "S01",
        "subtitle": 12,
        "atSec": 65,
        "title": "随法行と随信行",
        "lines": [
          "その実りを得る前に命を終えることなく、必ず彼岸のあたたかな光に包まれた「涅槃」の静けさへと向かいます。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
        "dimensions": [
          1679,
          937
        ],
        "verse": "比丘たちよ、彼が、これらの法（性質）を、このように、信を置き、信念するなら、この者は、『信に従い行く者として、正しい〔道〕たることの決定に参入した者であり、正なる人士の境地に参入した者であり、凡夫の境地を超克した者であり、すなわち、行為を為して〔そののち〕、あるいは、地獄に〔再生し〕、あるいは、畜生の胎に〔再生し〕、あるいは、餓鬼の境域に再生することになる、その行為を為すことが不可能となり、さらに、すなわち、預流果を実証しないあいだ、それまでは、命を終えることが不可能となる』〔と〕説かれます。\n比丘たちよ、彼に、まさに、これらの法（性質）が、このように、智慧によって、適量に納得があり受認されるなら、この者は、『法（教え）に従い行く者として、正しい〔道〕たることの決定に参入した者であり、正なる人士の境地に参入した者であり、凡夫の境地を超克した者であり、すなわち、行為を為して〔そののち〕、あるいは、地獄に〔再生し〕、あるいは、畜生の胎に〔再生し〕、あるいは、餓鬼の境域に再生することになる、その行為を為すことが不可能となり、さらに、すなわち、預流果を実証しないあいだ、それまでは、命を終えることが不可能となる』〔と〕説かれます。",
        "verseLabel": "相応部25.10（範疇の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第61経と対照（関連教説・同一本文ではない））",
        "source": "https://suttacentral.net/sn25.10/jpn/kansai",
        "quoteKey": "S01",
        "end": false,
        "index": 11,
        "imageAlt": "随法行の子猫と随信行のうさぎ。二つの小川が、須陀洹と涅槃へ続く本流に合わさります。絵の中には四つの学習用のことばがあります。",
        "sourceLabel": "相応部25.10（範疇の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第61経と対照（関連教説・同一本文ではない））",
        "quoteId": "sa61-followers"
      },
      {
        "scene": "S02",
        "subtitle": 1,
        "atSec": 71,
        "title": "四入流分",
        "lines": [
          "それでは、私たちは命の小舟をどのように操り、"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0395.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "「サーリプッタよ、善きかな、善きかな。サーリプッタよ、まさに、正なる人士に慣れ親しむことは、預流の支分であり、正なる法（教え）を聞くことは、預流の支分であり、根源のままに意を為すことは、預流の支分であり、法（教え）を法（教え）のままに実践することは、預流の支分です。\n「尊き方よ、まさに、まさしく、この、聖なる八つの支分ある道（八正道・八聖道）は、流れです。それは、すなわち、この、正しい見解（正見）であり、正しい思惟（正思惟）であり、正しい言葉（正語）であり、正しい行業（正業）であり、正しい生き方（正命）であり、正しい努力（正精進）であり、正しい気づき（正念）であり、正しい禅定（正定）です」と。",
        "verseLabel": "相応部55.5（第二のサーリプッタの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第843経対応）",
        "source": "https://suttacentral.net/sn55.5/jpn/kansai",
        "quoteKey": "S02",
        "end": false,
        "index": 12,
        "imageAlt": "舟に乗る子猫とうさぎ。四枚の木札に、善友に親しむ・正法を聞く・如理作意・教えに従って実践する、のことばがあります。",
        "sourceLabel": "相応部55.5（第二のサーリプッタの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第843経対応）",
        "quoteId": "sa843-stream-factors"
      },
      {
        "scene": "S02",
        "subtitle": 2,
        "atSec": 75,
        "title": "四入流分",
        "lines": [
          "「八正道」という名の清らかな大河へ、漕ぎ出せばよいのでしょう。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0395.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "「サーリプッタよ、善きかな、善きかな。サーリプッタよ、まさに、正なる人士に慣れ親しむことは、預流の支分であり、正なる法（教え）を聞くことは、預流の支分であり、根源のままに意を為すことは、預流の支分であり、法（教え）を法（教え）のままに実践することは、預流の支分です。\n「尊き方よ、まさに、まさしく、この、聖なる八つの支分ある道（八正道・八聖道）は、流れです。それは、すなわち、この、正しい見解（正見）であり、正しい思惟（正思惟）であり、正しい言葉（正語）であり、正しい行業（正業）であり、正しい生き方（正命）であり、正しい努力（正精進）であり、正しい気づき（正念）であり、正しい禅定（正定）です」と。",
        "verseLabel": "相応部55.5（第二のサーリプッタの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第843経対応）",
        "source": "https://suttacentral.net/sn55.5/jpn/kansai",
        "quoteKey": "S02",
        "end": false,
        "index": 13,
        "imageAlt": "舟に乗る子猫とうさぎ。四枚の木札に、善友に親しむ・正法を聞く・如理作意・教えに従って実践する、のことばがあります。",
        "sourceLabel": "相応部55.5（第二のサーリプッタの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第843経対応）",
        "quoteId": "sa843-stream-factors"
      },
      {
        "scene": "S02",
        "subtitle": 3,
        "atSec": 79,
        "title": "四入流分",
        "lines": [
          "ブッダは、「四入流分」という航海の手引きを授けてくださいました。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0395.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "「サーリプッタよ、善きかな、善きかな。サーリプッタよ、まさに、正なる人士に慣れ親しむことは、預流の支分であり、正なる法（教え）を聞くことは、預流の支分であり、根源のままに意を為すことは、預流の支分であり、法（教え）を法（教え）のままに実践することは、預流の支分です。\n「尊き方よ、まさに、まさしく、この、聖なる八つの支分ある道（八正道・八聖道）は、流れです。それは、すなわち、この、正しい見解（正見）であり、正しい思惟（正思惟）であり、正しい言葉（正語）であり、正しい行業（正業）であり、正しい生き方（正命）であり、正しい努力（正精進）であり、正しい気づき（正念）であり、正しい禅定（正定）です」と。",
        "verseLabel": "相応部55.5（第二のサーリプッタの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第843経対応）",
        "source": "https://suttacentral.net/sn55.5/jpn/kansai",
        "quoteKey": "S02",
        "end": false,
        "index": 14,
        "imageAlt": "舟に乗る子猫とうさぎ。四枚の木札に、善友に親しむ・正法を聞く・如理作意・教えに従って実践する、のことばがあります。",
        "sourceLabel": "相応部55.5（第二のサーリプッタの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第843経対応）",
        "quoteId": "sa843-stream-factors"
      },
      {
        "scene": "S02",
        "subtitle": 4,
        "atSec": 83,
        "title": "四入流分",
        "lines": [
          "まずは、灯りを掲げて道を示してくれる案内役を見つけること。「善知識に親しむ」です。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0395.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "「サーリプッタよ、善きかな、善きかな。サーリプッタよ、まさに、正なる人士に慣れ親しむことは、預流の支分であり、正なる法（教え）を聞くことは、預流の支分であり、根源のままに意を為すことは、預流の支分であり、法（教え）を法（教え）のままに実践することは、預流の支分です。\n「尊き方よ、まさに、まさしく、この、聖なる八つの支分ある道（八正道・八聖道）は、流れです。それは、すなわち、この、正しい見解（正見）であり、正しい思惟（正思惟）であり、正しい言葉（正語）であり、正しい行業（正業）であり、正しい生き方（正命）であり、正しい努力（正精進）であり、正しい気づき（正念）であり、正しい禅定（正定）です」と。",
        "verseLabel": "相応部55.5（第二のサーリプッタの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第843経対応）",
        "source": "https://suttacentral.net/sn55.5/jpn/kansai",
        "quoteKey": "S02",
        "end": false,
        "index": 15,
        "imageAlt": "舟に乗る子猫とうさぎ。四枚の木札に、善友に親しむ・正法を聞く・如理作意・教えに従って実践する、のことばがあります。",
        "sourceLabel": "相応部55.5（第二のサーリプッタの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第843経対応）",
        "quoteId": "sa843-stream-factors"
      },
      {
        "scene": "S02",
        "subtitle": 5,
        "atSec": 89,
        "title": "四入流分",
        "lines": [
          "次に、その人から渡された海図を、心をこめて読み取ります。「正しい教えを聞く」です。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0395.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "「サーリプッタよ、善きかな、善きかな。サーリプッタよ、まさに、正なる人士に慣れ親しむことは、預流の支分であり、正なる法（教え）を聞くことは、預流の支分であり、根源のままに意を為すことは、預流の支分であり、法（教え）を法（教え）のままに実践することは、預流の支分です。\n「尊き方よ、まさに、まさしく、この、聖なる八つの支分ある道（八正道・八聖道）は、流れです。それは、すなわち、この、正しい見解（正見）であり、正しい思惟（正思惟）であり、正しい言葉（正語）であり、正しい行業（正業）であり、正しい生き方（正命）であり、正しい努力（正精進）であり、正しい気づき（正念）であり、正しい禅定（正定）です」と。",
        "verseLabel": "相応部55.5（第二のサーリプッタの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第843経対応）",
        "source": "https://suttacentral.net/sn55.5/jpn/kansai",
        "quoteKey": "S02",
        "end": false,
        "index": 16,
        "imageAlt": "舟に乗る子猫とうさぎ。四枚の木札に、善友に親しむ・正法を聞く・如理作意・教えに従って実践する、のことばがあります。",
        "sourceLabel": "相応部55.5（第二のサーリプッタの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第843経対応）",
        "quoteId": "sa843-stream-factors"
      },
      {
        "scene": "S02",
        "subtitle": 6,
        "atSec": 95,
        "title": "四入流分",
        "lines": [
          "外からの導きを受け取ったら、今度は自分の内側に目を向け、"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0395.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "「サーリプッタよ、善きかな、善きかな。サーリプッタよ、まさに、正なる人士に慣れ親しむことは、預流の支分であり、正なる法（教え）を聞くことは、預流の支分であり、根源のままに意を為すことは、預流の支分であり、法（教え）を法（教え）のままに実践することは、預流の支分です。\n「尊き方よ、まさに、まさしく、この、聖なる八つの支分ある道（八正道・八聖道）は、流れです。それは、すなわち、この、正しい見解（正見）であり、正しい思惟（正思惟）であり、正しい言葉（正語）であり、正しい行業（正業）であり、正しい生き方（正命）であり、正しい努力（正精進）であり、正しい気づき（正念）であり、正しい禅定（正定）です」と。",
        "verseLabel": "相応部55.5（第二のサーリプッタの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第843経対応）",
        "source": "https://suttacentral.net/sn55.5/jpn/kansai",
        "quoteKey": "S02",
        "end": false,
        "index": 17,
        "imageAlt": "舟に乗る子猫とうさぎ。四枚の木札に、善友に親しむ・正法を聞く・如理作意・教えに従って実践する、のことばがあります。",
        "sourceLabel": "相応部55.5（第二のサーリプッタの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第843経対応）",
        "quoteId": "sa843-stream-factors"
      },
      {
        "scene": "S02",
        "subtitle": 7,
        "atSec": 99,
        "title": "四入流分",
        "lines": [
          "正しい筋道で羅針盤を確かめます。これが「如理作意」です。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0395.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "「サーリプッタよ、善きかな、善きかな。サーリプッタよ、まさに、正なる人士に慣れ親しむことは、預流の支分であり、正なる法（教え）を聞くことは、預流の支分であり、根源のままに意を為すことは、預流の支分であり、法（教え）を法（教え）のままに実践することは、預流の支分です。\n「尊き方よ、まさに、まさしく、この、聖なる八つの支分ある道（八正道・八聖道）は、流れです。それは、すなわち、この、正しい見解（正見）であり、正しい思惟（正思惟）であり、正しい言葉（正語）であり、正しい行業（正業）であり、正しい生き方（正命）であり、正しい努力（正精進）であり、正しい気づき（正念）であり、正しい禅定（正定）です」と。",
        "verseLabel": "相応部55.5（第二のサーリプッタの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第843経対応）",
        "source": "https://suttacentral.net/sn55.5/jpn/kansai",
        "quoteKey": "S02",
        "end": false,
        "index": 18,
        "imageAlt": "舟に乗る子猫とうさぎ。四枚の木札に、善友に親しむ・正法を聞く・如理作意・教えに従って実践する、のことばがあります。",
        "sourceLabel": "相応部55.5（第二のサーリプッタの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第843経対応）",
        "quoteId": "sa843-stream-factors"
      },
      {
        "scene": "S02",
        "subtitle": 8,
        "atSec": 103,
        "title": "四入流分",
        "lines": [
          "そして最後の、とても大切な一歩は、自分の手で櫂を握り、"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0395.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "「サーリプッタよ、善きかな、善きかな。サーリプッタよ、まさに、正なる人士に慣れ親しむことは、預流の支分であり、正なる法（教え）を聞くことは、預流の支分であり、根源のままに意を為すことは、預流の支分であり、法（教え）を法（教え）のままに実践することは、預流の支分です。\n「尊き方よ、まさに、まさしく、この、聖なる八つの支分ある道（八正道・八聖道）は、流れです。それは、すなわち、この、正しい見解（正見）であり、正しい思惟（正思惟）であり、正しい言葉（正語）であり、正しい行業（正業）であり、正しい生き方（正命）であり、正しい努力（正精進）であり、正しい気づき（正念）であり、正しい禅定（正定）です」と。",
        "verseLabel": "相応部55.5（第二のサーリプッタの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第843経対応）",
        "source": "https://suttacentral.net/sn55.5/jpn/kansai",
        "quoteKey": "S02",
        "end": false,
        "index": 19,
        "imageAlt": "舟に乗る子猫とうさぎ。四枚の木札に、善友に親しむ・正法を聞く・如理作意・教えに従って実践する、のことばがあります。",
        "sourceLabel": "相応部55.5（第二のサーリプッタの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第843経対応）",
        "quoteId": "sa843-stream-factors"
      },
      {
        "scene": "S02",
        "subtitle": 9,
        "atSec": 109,
        "title": "四入流分",
        "lines": [
          "暮らしの中で実際に漕いでみること。「教えに従って実践する」です。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0395.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "「サーリプッタよ、善きかな、善きかな。サーリプッタよ、まさに、正なる人士に慣れ親しむことは、預流の支分であり、正なる法（教え）を聞くことは、預流の支分であり、根源のままに意を為すことは、預流の支分であり、法（教え）を法（教え）のままに実践することは、預流の支分です。\n「尊き方よ、まさに、まさしく、この、聖なる八つの支分ある道（八正道・八聖道）は、流れです。それは、すなわち、この、正しい見解（正見）であり、正しい思惟（正思惟）であり、正しい言葉（正語）であり、正しい行業（正業）であり、正しい生き方（正命）であり、正しい努力（正精進）であり、正しい気づき（正念）であり、正しい禅定（正定）です」と。",
        "verseLabel": "相応部55.5（第二のサーリプッタの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第843経対応）",
        "source": "https://suttacentral.net/sn55.5/jpn/kansai",
        "quoteKey": "S02",
        "end": false,
        "index": 20,
        "imageAlt": "舟に乗る子猫とうさぎ。四枚の木札に、善友に親しむ・正法を聞く・如理作意・教えに従って実践する、のことばがあります。",
        "sourceLabel": "相応部55.5（第二のサーリプッタの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第843経対応）",
        "quoteId": "sa843-stream-factors"
      },
      {
        "scene": "S03",
        "subtitle": 1,
        "atSec": 113,
        "title": "転輪王と聖なる弟子",
        "lines": [
          "想像してみてください。もし、世界じゅうの富と権力を持ち、"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0396.jpeg",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "「比丘たちよ、たとえ、何であれ、転輪王が、四つの洲の権力者にして君主たる王権を為して、身体の破壊ののち、死後において、善き境遇（善趣）に、天上の世に、三十三天〔の神々〕たちの同類として再生し、彼が、そこにおいて、〔天の〕ナンダナ林において、仙女たちの群れに取り囲まれ、かつまた、天の五つの欲望の属性（五妙欲）を供与され、保有する者と成り、〔それらを〕楽しむも、彼が、四つの法（性質）を具備していないなら、そこで、まさに、彼は、まさしく、地獄から完全に解き放たれず、畜生の胎から完全に解き放たれず、餓鬼の境域から完全に解き放たれず、悪所と悪趣と堕所から完全に解き放たれていないのです。比丘たちよ、たとえ、何であれ、聖なる弟子が、〔施しの〕握り飯によって〔身を〕保ち行き、かつまた、諸々のぼろ布を〔身に〕付けるも、彼が、四つの法（性質）を具備しているなら、そこで、まさに、彼は、地獄から完全に解き放たれ、畜生の胎から完全に解き放たれ、餓鬼の境域から完全に解き放たれ、悪所と悪趣と堕所から完全に解き放たれているのです。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S03",
        "end": false,
        "index": 21,
        "imageAlt": "左は、雲の玉座に座る転輪王と、その下の渦。右は、金色の守りの輪の中で本を読む、質素な服のうさぎです。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-monarch"
      },
      {
        "scene": "S03",
        "subtitle": 2,
        "atSec": 119,
        "title": "転輪王と聖なる弟子",
        "lines": [
          "死んだ後も天に生まれて、楽しい宴を味わえる人がいたら。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0396.jpeg",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "「比丘たちよ、たとえ、何であれ、転輪王が、四つの洲の権力者にして君主たる王権を為して、身体の破壊ののち、死後において、善き境遇（善趣）に、天上の世に、三十三天〔の神々〕たちの同類として再生し、彼が、そこにおいて、〔天の〕ナンダナ林において、仙女たちの群れに取り囲まれ、かつまた、天の五つの欲望の属性（五妙欲）を供与され、保有する者と成り、〔それらを〕楽しむも、彼が、四つの法（性質）を具備していないなら、そこで、まさに、彼は、まさしく、地獄から完全に解き放たれず、畜生の胎から完全に解き放たれず、餓鬼の境域から完全に解き放たれず、悪所と悪趣と堕所から完全に解き放たれていないのです。比丘たちよ、たとえ、何であれ、聖なる弟子が、〔施しの〕握り飯によって〔身を〕保ち行き、かつまた、諸々のぼろ布を〔身に〕付けるも、彼が、四つの法（性質）を具備しているなら、そこで、まさに、彼は、地獄から完全に解き放たれ、畜生の胎から完全に解き放たれ、餓鬼の境域から完全に解き放たれ、悪所と悪趣と堕所から完全に解き放たれているのです。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S03",
        "end": false,
        "index": 22,
        "imageAlt": "左は、雲の玉座に座る転輪王と、その下の渦。右は、金色の守りの輪の中で本を読む、質素な服のうさぎです。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-monarch"
      },
      {
        "scene": "S03",
        "subtitle": 3,
        "atSec": 123,
        "title": "転輪王と聖なる弟子",
        "lines": [
          "その人は、誰よりも安心なのでしょうか。ブッダは首を振って、「そうではありません」と言われます。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0396.jpeg",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "「比丘たちよ、たとえ、何であれ、転輪王が、四つの洲の権力者にして君主たる王権を為して、身体の破壊ののち、死後において、善き境遇（善趣）に、天上の世に、三十三天〔の神々〕たちの同類として再生し、彼が、そこにおいて、〔天の〕ナンダナ林において、仙女たちの群れに取り囲まれ、かつまた、天の五つの欲望の属性（五妙欲）を供与され、保有する者と成り、〔それらを〕楽しむも、彼が、四つの法（性質）を具備していないなら、そこで、まさに、彼は、まさしく、地獄から完全に解き放たれず、畜生の胎から完全に解き放たれず、餓鬼の境域から完全に解き放たれず、悪所と悪趣と堕所から完全に解き放たれていないのです。比丘たちよ、たとえ、何であれ、聖なる弟子が、〔施しの〕握り飯によって〔身を〕保ち行き、かつまた、諸々のぼろ布を〔身に〕付けるも、彼が、四つの法（性質）を具備しているなら、そこで、まさに、彼は、地獄から完全に解き放たれ、畜生の胎から完全に解き放たれ、餓鬼の境域から完全に解き放たれ、悪所と悪趣と堕所から完全に解き放たれているのです。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S03",
        "end": false,
        "index": 23,
        "imageAlt": "左は、雲の玉座に座る転輪王と、その下の渦。右は、金色の守りの輪の中で本を読む、質素な服のうさぎです。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-monarch"
      },
      {
        "scene": "S03",
        "subtitle": 4,
        "atSec": 129,
        "title": "転輪王と聖なる弟子",
        "lines": [
          "たとえば、左側の、世界を治める転輪聖王。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0396.jpeg",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "「比丘たちよ、たとえ、何であれ、転輪王が、四つの洲の権力者にして君主たる王権を為して、身体の破壊ののち、死後において、善き境遇（善趣）に、天上の世に、三十三天〔の神々〕たちの同類として再生し、彼が、そこにおいて、〔天の〕ナンダナ林において、仙女たちの群れに取り囲まれ、かつまた、天の五つの欲望の属性（五妙欲）を供与され、保有する者と成り、〔それらを〕楽しむも、彼が、四つの法（性質）を具備していないなら、そこで、まさに、彼は、まさしく、地獄から完全に解き放たれず、畜生の胎から完全に解き放たれず、餓鬼の境域から完全に解き放たれず、悪所と悪趣と堕所から完全に解き放たれていないのです。比丘たちよ、たとえ、何であれ、聖なる弟子が、〔施しの〕握り飯によって〔身を〕保ち行き、かつまた、諸々のぼろ布を〔身に〕付けるも、彼が、四つの法（性質）を具備しているなら、そこで、まさに、彼は、地獄から完全に解き放たれ、畜生の胎から完全に解き放たれ、餓鬼の境域から完全に解き放たれ、悪所と悪趣と堕所から完全に解き放たれているのです。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S03",
        "end": false,
        "index": 24,
        "imageAlt": "左は、雲の玉座に座る転輪王と、その下の渦。右は、金色の守りの輪の中で本を読む、質素な服のうさぎです。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-monarch"
      },
      {
        "scene": "S03",
        "subtitle": 5,
        "atSec": 133,
        "title": "転輪王と聖なる弟子",
        "lines": [
          "何もかも持っていても、心に本当のよりどころがなければ、その玉座の下には、"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0396.jpeg",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "「比丘たちよ、たとえ、何であれ、転輪王が、四つの洲の権力者にして君主たる王権を為して、身体の破壊ののち、死後において、善き境遇（善趣）に、天上の世に、三十三天〔の神々〕たちの同類として再生し、彼が、そこにおいて、〔天の〕ナンダナ林において、仙女たちの群れに取り囲まれ、かつまた、天の五つの欲望の属性（五妙欲）を供与され、保有する者と成り、〔それらを〕楽しむも、彼が、四つの法（性質）を具備していないなら、そこで、まさに、彼は、まさしく、地獄から完全に解き放たれず、畜生の胎から完全に解き放たれず、餓鬼の境域から完全に解き放たれず、悪所と悪趣と堕所から完全に解き放たれていないのです。比丘たちよ、たとえ、何であれ、聖なる弟子が、〔施しの〕握り飯によって〔身を〕保ち行き、かつまた、諸々のぼろ布を〔身に〕付けるも、彼が、四つの法（性質）を具備しているなら、そこで、まさに、彼は、地獄から完全に解き放たれ、畜生の胎から完全に解き放たれ、餓鬼の境域から完全に解き放たれ、悪所と悪趣と堕所から完全に解き放たれているのです。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S03",
        "end": false,
        "index": 25,
        "imageAlt": "左は、雲の玉座に座る転輪王と、その下の渦。右は、金色の守りの輪の中で本を読む、質素な服のうさぎです。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-monarch"
      },
      {
        "scene": "S03",
        "subtitle": 6,
        "atSec": 139,
        "title": "転輪王と聖なる弟子",
        "lines": [
          "苦しみの深みである「地獄・畜生・餓鬼」の世界へ落ちる穴が、まだ隠れています。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0396.jpeg",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "「比丘たちよ、たとえ、何であれ、転輪王が、四つの洲の権力者にして君主たる王権を為して、身体の破壊ののち、死後において、善き境遇（善趣）に、天上の世に、三十三天〔の神々〕たちの同類として再生し、彼が、そこにおいて、〔天の〕ナンダナ林において、仙女たちの群れに取り囲まれ、かつまた、天の五つの欲望の属性（五妙欲）を供与され、保有する者と成り、〔それらを〕楽しむも、彼が、四つの法（性質）を具備していないなら、そこで、まさに、彼は、まさしく、地獄から完全に解き放たれず、畜生の胎から完全に解き放たれず、餓鬼の境域から完全に解き放たれず、悪所と悪趣と堕所から完全に解き放たれていないのです。比丘たちよ、たとえ、何であれ、聖なる弟子が、〔施しの〕握り飯によって〔身を〕保ち行き、かつまた、諸々のぼろ布を〔身に〕付けるも、彼が、四つの法（性質）を具備しているなら、そこで、まさに、彼は、地獄から完全に解き放たれ、畜生の胎から完全に解き放たれ、餓鬼の境域から完全に解き放たれ、悪所と悪趣と堕所から完全に解き放たれているのです。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S03",
        "end": false,
        "index": 26,
        "imageAlt": "左は、雲の玉座に座る転輪王と、その下の渦。右は、金色の守りの輪の中で本を読む、質素な服のうさぎです。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-monarch"
      },
      {
        "scene": "S03",
        "subtitle": 7,
        "atSec": 145,
        "title": "転輪王と聖なる弟子",
        "lines": [
          "一方、右側の聖なる弟子を見てください。食べられるのは、質素なごはんだけかもしれません。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0396.jpeg",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "「比丘たちよ、たとえ、何であれ、転輪王が、四つの洲の権力者にして君主たる王権を為して、身体の破壊ののち、死後において、善き境遇（善趣）に、天上の世に、三十三天〔の神々〕たちの同類として再生し、彼が、そこにおいて、〔天の〕ナンダナ林において、仙女たちの群れに取り囲まれ、かつまた、天の五つの欲望の属性（五妙欲）を供与され、保有する者と成り、〔それらを〕楽しむも、彼が、四つの法（性質）を具備していないなら、そこで、まさに、彼は、まさしく、地獄から完全に解き放たれず、畜生の胎から完全に解き放たれず、餓鬼の境域から完全に解き放たれず、悪所と悪趣と堕所から完全に解き放たれていないのです。比丘たちよ、たとえ、何であれ、聖なる弟子が、〔施しの〕握り飯によって〔身を〕保ち行き、かつまた、諸々のぼろ布を〔身に〕付けるも、彼が、四つの法（性質）を具備しているなら、そこで、まさに、彼は、地獄から完全に解き放たれ、畜生の胎から完全に解き放たれ、餓鬼の境域から完全に解き放たれ、悪所と悪趣と堕所から完全に解き放たれているのです。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S03",
        "end": false,
        "index": 27,
        "imageAlt": "左は、雲の玉座に座る転輪王と、その下の渦。右は、金色の守りの輪の中で本を読む、質素な服のうさぎです。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-monarch"
      },
      {
        "scene": "S03",
        "subtitle": 8,
        "atSec": 151,
        "title": "転輪王と聖なる弟子",
        "lines": [
          "まとっているのも、つぎの当たった古いマント。それでも心には、何にも破られない四本の傘があるのです。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0396.jpeg",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "「比丘たちよ、たとえ、何であれ、転輪王が、四つの洲の権力者にして君主たる王権を為して、身体の破壊ののち、死後において、善き境遇（善趣）に、天上の世に、三十三天〔の神々〕たちの同類として再生し、彼が、そこにおいて、〔天の〕ナンダナ林において、仙女たちの群れに取り囲まれ、かつまた、天の五つの欲望の属性（五妙欲）を供与され、保有する者と成り、〔それらを〕楽しむも、彼が、四つの法（性質）を具備していないなら、そこで、まさに、彼は、まさしく、地獄から完全に解き放たれず、畜生の胎から完全に解き放たれず、餓鬼の境域から完全に解き放たれず、悪所と悪趣と堕所から完全に解き放たれていないのです。比丘たちよ、たとえ、何であれ、聖なる弟子が、〔施しの〕握り飯によって〔身を〕保ち行き、かつまた、諸々のぼろ布を〔身に〕付けるも、彼が、四つの法（性質）を具備しているなら、そこで、まさに、彼は、地獄から完全に解き放たれ、畜生の胎から完全に解き放たれ、餓鬼の境域から完全に解き放たれ、悪所と悪趣と堕所から完全に解き放たれているのです。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S03",
        "end": false,
        "index": 28,
        "imageAlt": "左は、雲の玉座に座る転輪王と、その下の渦。右は、金色の守りの輪の中で本を読む、質素な服のうさぎです。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-monarch"
      },
      {
        "scene": "S03",
        "subtitle": 9,
        "atSec": 159,
        "title": "転輪王と聖なる弟子",
        "lines": [
          "この四つの力は、金色の守りの輪となり、"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0396.jpeg",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "「比丘たちよ、たとえ、何であれ、転輪王が、四つの洲の権力者にして君主たる王権を為して、身体の破壊ののち、死後において、善き境遇（善趣）に、天上の世に、三十三天〔の神々〕たちの同類として再生し、彼が、そこにおいて、〔天の〕ナンダナ林において、仙女たちの群れに取り囲まれ、かつまた、天の五つの欲望の属性（五妙欲）を供与され、保有する者と成り、〔それらを〕楽しむも、彼が、四つの法（性質）を具備していないなら、そこで、まさに、彼は、まさしく、地獄から完全に解き放たれず、畜生の胎から完全に解き放たれず、餓鬼の境域から完全に解き放たれず、悪所と悪趣と堕所から完全に解き放たれていないのです。比丘たちよ、たとえ、何であれ、聖なる弟子が、〔施しの〕握り飯によって〔身を〕保ち行き、かつまた、諸々のぼろ布を〔身に〕付けるも、彼が、四つの法（性質）を具備しているなら、そこで、まさに、彼は、地獄から完全に解き放たれ、畜生の胎から完全に解き放たれ、餓鬼の境域から完全に解き放たれ、悪所と悪趣と堕所から完全に解き放たれているのです。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S03",
        "end": false,
        "index": 29,
        "imageAlt": "左は、雲の玉座に座る転輪王と、その下の渦。右は、金色の守りの輪の中で本を読む、質素な服のうさぎです。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-monarch"
      },
      {
        "scene": "S03",
        "subtitle": 10,
        "atSec": 163,
        "title": "転輪王と聖なる弟子",
        "lines": [
          "彼が苦しみの深みへ落ちる可能性をすっかり断ち、本当の自由をもたらします。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0396.jpeg",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "「比丘たちよ、たとえ、何であれ、転輪王が、四つの洲の権力者にして君主たる王権を為して、身体の破壊ののち、死後において、善き境遇（善趣）に、天上の世に、三十三天〔の神々〕たちの同類として再生し、彼が、そこにおいて、〔天の〕ナンダナ林において、仙女たちの群れに取り囲まれ、かつまた、天の五つの欲望の属性（五妙欲）を供与され、保有する者と成り、〔それらを〕楽しむも、彼が、四つの法（性質）を具備していないなら、そこで、まさに、彼は、まさしく、地獄から完全に解き放たれず、畜生の胎から完全に解き放たれず、餓鬼の境域から完全に解き放たれず、悪所と悪趣と堕所から完全に解き放たれていないのです。比丘たちよ、たとえ、何であれ、聖なる弟子が、〔施しの〕握り飯によって〔身を〕保ち行き、かつまた、諸々のぼろ布を〔身に〕付けるも、彼が、四つの法（性質）を具備しているなら、そこで、まさに、彼は、地獄から完全に解き放たれ、畜生の胎から完全に解き放たれ、餓鬼の境域から完全に解き放たれ、悪所と悪趣と堕所から完全に解き放たれているのです。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S03",
        "end": false,
        "index": 30,
        "imageAlt": "左は、雲の玉座に座る転輪王と、その下の渦。右は、金色の守りの輪の中で本を読む、質素な服のうさぎです。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-monarch"
      },
      {
        "scene": "S03",
        "subtitle": 11,
        "atSec": 169,
        "title": "転輪王と聖なる弟子",
        "lines": [
          "世界じゅうの富や権力よりも頼もしい、この四つの不思議な力とは、何でしょう。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0396.jpeg",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "「比丘たちよ、たとえ、何であれ、転輪王が、四つの洲の権力者にして君主たる王権を為して、身体の破壊ののち、死後において、善き境遇（善趣）に、天上の世に、三十三天〔の神々〕たちの同類として再生し、彼が、そこにおいて、〔天の〕ナンダナ林において、仙女たちの群れに取り囲まれ、かつまた、天の五つの欲望の属性（五妙欲）を供与され、保有する者と成り、〔それらを〕楽しむも、彼が、四つの法（性質）を具備していないなら、そこで、まさに、彼は、まさしく、地獄から完全に解き放たれず、畜生の胎から完全に解き放たれず、餓鬼の境域から完全に解き放たれず、悪所と悪趣と堕所から完全に解き放たれていないのです。比丘たちよ、たとえ、何であれ、聖なる弟子が、〔施しの〕握り飯によって〔身を〕保ち行き、かつまた、諸々のぼろ布を〔身に〕付けるも、彼が、四つの法（性質）を具備しているなら、そこで、まさに、彼は、地獄から完全に解き放たれ、畜生の胎から完全に解き放たれ、餓鬼の境域から完全に解き放たれ、悪所と悪趣と堕所から完全に解き放たれているのです。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S03",
        "end": false,
        "index": 31,
        "imageAlt": "左は、雲の玉座に座る転輪王と、その下の渦。右は、金色の守りの輪の中で本を読む、質素な服のうさぎです。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-monarch"
      },
      {
        "scene": "S04",
        "subtitle": 1,
        "atSec": 175,
        "title": "仏不壊浄",
        "lines": [
          "心を強くし、揺るがなくしてくれる最初の力は、ブッダへの深い信頼、「仏不壊浄」です。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、ここに、聖なる弟子が、覚者にたいする確固たる清信を具備した者として〔世に〕有ります。『かくのごとくもまた、彼は、世尊は、阿羅漢であり、正等覚者であり、明知と行ないの成就者であり、善き至達者であり、世〔の一切〕を知る者であり、無上なる者であり、調御されるべき人の馭者であり、天〔の神々〕と人間たちの教師であり、覚者であり、世尊である』と。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S04",
        "end": false,
        "index": 32,
        "imageAlt": "遠くの仏像から光が差し、湖の小舟には子猫とうさぎが乗っています。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-buddha"
      },
      {
        "scene": "S04",
        "subtitle": 2,
        "atSec": 183,
        "title": "仏不壊浄",
        "lines": [
          "ブッダとは、どのような方なのでしょう。お供えの前にある像というだけでなく、命を導く、この上ない先生です。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、ここに、聖なる弟子が、覚者にたいする確固たる清信を具備した者として〔世に〕有ります。『かくのごとくもまた、彼は、世尊は、阿羅漢であり、正等覚者であり、明知と行ないの成就者であり、善き至達者であり、世〔の一切〕を知る者であり、無上なる者であり、調御されるべき人の馭者であり、天〔の神々〕と人間たちの教師であり、覚者であり、世尊である』と。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S04",
        "end": false,
        "index": 33,
        "imageAlt": "遠くの仏像から光が差し、湖の小舟には子猫とうさぎが乗っています。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-buddha"
      },
      {
        "scene": "S04",
        "subtitle": 3,
        "atSec": 189,
        "title": "仏不壊浄",
        "lines": [
          "苦しみの鎖をすべて断ち、心からの敬意に値する「阿羅漢」。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、ここに、聖なる弟子が、覚者にたいする確固たる清信を具備した者として〔世に〕有ります。『かくのごとくもまた、彼は、世尊は、阿羅漢であり、正等覚者であり、明知と行ないの成就者であり、善き至達者であり、世〔の一切〕を知る者であり、無上なる者であり、調御されるべき人の馭者であり、天〔の神々〕と人間たちの教師であり、覚者であり、世尊である』と。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S04",
        "end": false,
        "index": 34,
        "imageAlt": "遠くの仏像から光が差し、湖の小舟には子猫とうさぎが乗っています。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-buddha"
      },
      {
        "scene": "S04",
        "subtitle": 4,
        "atSec": 197,
        "title": "仏不壊浄",
        "lines": [
          "自らの智慧で、世界の成り立ちをすっかり見通した「等正覚者」。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、ここに、聖なる弟子が、覚者にたいする確固たる清信を具備した者として〔世に〕有ります。『かくのごとくもまた、彼は、世尊は、阿羅漢であり、正等覚者であり、明知と行ないの成就者であり、善き至達者であり、世〔の一切〕を知る者であり、無上なる者であり、調御されるべき人の馭者であり、天〔の神々〕と人間たちの教師であり、覚者であり、世尊である』と。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S04",
        "end": false,
        "index": 35,
        "imageAlt": "遠くの仏像から光が差し、湖の小舟には子猫とうさぎが乗っています。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-buddha"
      },
      {
        "scene": "S04",
        "subtitle": 5,
        "atSec": 203,
        "title": "仏不壊浄",
        "lines": [
          "語ったことを行い、智慧と行いが一つになっているので、「明行足」。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、ここに、聖なる弟子が、覚者にたいする確固たる清信を具備した者として〔世に〕有ります。『かくのごとくもまた、彼は、世尊は、阿羅漢であり、正等覚者であり、明知と行ないの成就者であり、善き至達者であり、世〔の一切〕を知る者であり、無上なる者であり、調御されるべき人の馭者であり、天〔の神々〕と人間たちの教師であり、覚者であり、世尊である』と。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S04",
        "end": false,
        "index": 36,
        "imageAlt": "遠くの仏像から光が差し、湖の小舟には子猫とうさぎが乗っています。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-buddha"
      },
      {
        "scene": "S04",
        "subtitle": 6,
        "atSec": 209,
        "title": "仏不壊浄",
        "lines": [
          "最も安らかな解脱の道を歩み、後戻りしない「善逝」。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、ここに、聖なる弟子が、覚者にたいする確固たる清信を具備した者として〔世に〕有ります。『かくのごとくもまた、彼は、世尊は、阿羅漢であり、正等覚者であり、明知と行ないの成就者であり、善き至達者であり、世〔の一切〕を知る者であり、無上なる者であり、調御されるべき人の馭者であり、天〔の神々〕と人間たちの教師であり、覚者であり、世尊である』と。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S04",
        "end": false,
        "index": 37,
        "imageAlt": "遠くの仏像から光が差し、湖の小舟には子猫とうさぎが乗っています。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-buddha"
      },
      {
        "scene": "S04",
        "subtitle": 7,
        "atSec": 215,
        "title": "仏不壊浄",
        "lines": [
          "私たちが暮らす複雑な世界を、すっかり知っておられる「世間解」。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、ここに、聖なる弟子が、覚者にたいする確固たる清信を具備した者として〔世に〕有ります。『かくのごとくもまた、彼は、世尊は、阿羅漢であり、正等覚者であり、明知と行ないの成就者であり、善き至達者であり、世〔の一切〕を知る者であり、無上なる者であり、調御されるべき人の馭者であり、天〔の神々〕と人間たちの教師であり、覚者であり、世尊である』と。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S04",
        "end": false,
        "index": 38,
        "imageAlt": "遠くの仏像から光が差し、湖の小舟には子猫とうさぎが乗っています。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-buddha"
      },
      {
        "scene": "S04",
        "subtitle": 8,
        "atSec": 219,
        "title": "仏不壊浄",
        "lines": [
          "導くことが難しい人の心にも、根気強く向き合う先生。それが「無上士・調御丈夫」です。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、ここに、聖なる弟子が、覚者にたいする確固たる清信を具備した者として〔世に〕有ります。『かくのごとくもまた、彼は、世尊は、阿羅漢であり、正等覚者であり、明知と行ないの成就者であり、善き至達者であり、世〔の一切〕を知る者であり、無上なる者であり、調御されるべき人の馭者であり、天〔の神々〕と人間たちの教師であり、覚者であり、世尊である』と。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S04",
        "end": false,
        "index": 39,
        "imageAlt": "遠くの仏像から光が差し、湖の小舟には子猫とうさぎが乗っています。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-buddha"
      },
      {
        "scene": "S04",
        "subtitle": 9,
        "atSec": 227,
        "title": "仏不壊浄",
        "lines": [
          "天に住む神々にも、人である私たちにも、進む方角を示す「天人師」。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、ここに、聖なる弟子が、覚者にたいする確固たる清信を具備した者として〔世に〕有ります。『かくのごとくもまた、彼は、世尊は、阿羅漢であり、正等覚者であり、明知と行ないの成就者であり、善き至達者であり、世〔の一切〕を知る者であり、無上なる者であり、調御されるべき人の馭者であり、天〔の神々〕と人間たちの教師であり、覚者であり、世尊である』と。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S04",
        "end": false,
        "index": 40,
        "imageAlt": "遠くの仏像から光が差し、湖の小舟には子猫とうさぎが乗っています。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-buddha"
      },
      {
        "scene": "S04",
        "subtitle": 10,
        "atSec": 233,
        "title": "仏不壊浄",
        "lines": [
          "すっかり目覚めた「仏陀」であり、世の中で最も尊い、敬うべき「世尊」です。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、ここに、聖なる弟子が、覚者にたいする確固たる清信を具備した者として〔世に〕有ります。『かくのごとくもまた、彼は、世尊は、阿羅漢であり、正等覚者であり、明知と行ないの成就者であり、善き至達者であり、世〔の一切〕を知る者であり、無上なる者であり、調御されるべき人の馭者であり、天〔の神々〕と人間たちの教師であり、覚者であり、世尊である』と。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S04",
        "end": false,
        "index": 41,
        "imageAlt": "遠くの仏像から光が差し、湖の小舟には子猫とうさぎが乗っています。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-buddha"
      },
      {
        "scene": "S04",
        "subtitle": 11,
        "atSec": 241,
        "title": "仏不壊浄",
        "lines": [
          "ブッダのこの十の輝きを、心に大切に抱くと、"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、ここに、聖なる弟子が、覚者にたいする確固たる清信を具備した者として〔世に〕有ります。『かくのごとくもまた、彼は、世尊は、阿羅漢であり、正等覚者であり、明知と行ないの成就者であり、善き至達者であり、世〔の一切〕を知る者であり、無上なる者であり、調御されるべき人の馭者であり、天〔の神々〕と人間たちの教師であり、覚者であり、世尊である』と。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S04",
        "end": false,
        "index": 42,
        "imageAlt": "遠くの仏像から光が差し、湖の小舟には子猫とうさぎが乗っています。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-buddha"
      },
      {
        "scene": "S04",
        "subtitle": 12,
        "atSec": 243,
        "title": "仏不壊浄",
        "lines": [
          "暗い海の上で、消えることのない灯台を見つけたように、小舟はもう恐れに揺らがなくなります。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、ここに、聖なる弟子が、覚者にたいする確固たる清信を具備した者として〔世に〕有ります。『かくのごとくもまた、彼は、世尊は、阿羅漢であり、正等覚者であり、明知と行ないの成就者であり、善き至達者であり、世〔の一切〕を知る者であり、無上なる者であり、調御されるべき人の馭者であり、天〔の神々〕と人間たちの教師であり、覚者であり、世尊である』と。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S04",
        "end": false,
        "index": 43,
        "imageAlt": "遠くの仏像から光が差し、湖の小舟には子猫とうさぎが乗っています。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-buddha"
      },
      {
        "scene": "S05",
        "subtitle": 1,
        "atSec": 251,
        "title": "法不壊浄",
        "lines": [
          "二つ目の揺るがない力は、真理である正しい教えへの確かな信頼、「法不壊浄」です。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0399.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "法（教え）にたいする確固たる清信を具備した者として〔世に〕有ります。『法（教え）は、世尊によって見事に告げ知らされたものであり、現に見られるものであり、時を要さないものであり、来て見るものであり、導くものであり、識者たちによって各自それぞれに知られるべきものである』と。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S05",
        "end": false,
        "index": 44,
        "imageAlt": "本から光が広がり、子猫は遠くを眺め、うさぎは清らかな水を両手にすくい、舟で進みます。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-teaching"
      },
      {
        "scene": "S05",
        "subtitle": 2,
        "atSec": 257,
        "title": "法不壊浄",
        "lines": [
          "仏の教えは、謎めいた呪文ではなく、とてもわかりやすい航海の地図です。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0399.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "法（教え）にたいする確固たる清信を具備した者として〔世に〕有ります。『法（教え）は、世尊によって見事に告げ知らされたものであり、現に見られるものであり、時を要さないものであり、来て見るものであり、導くものであり、識者たちによって各自それぞれに知られるべきものである』と。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S05",
        "end": false,
        "index": 45,
        "imageAlt": "本から光が広がり、子猫は遠くを眺め、うさぎは清らかな水を両手にすくい、舟で進みます。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-teaching"
      },
      {
        "scene": "S05",
        "subtitle": 3,
        "atSec": 263,
        "title": "法不壊浄",
        "lines": [
          "この真理は「善く説かれた」もの。ブッダは何も隠さず、道筋をはっきり描いてくださいました。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0399.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "法（教え）にたいする確固たる清信を具備した者として〔世に〕有ります。『法（教え）は、世尊によって見事に告げ知らされたものであり、現に見られるものであり、時を要さないものであり、来て見るものであり、導くものであり、識者たちによって各自それぞれに知られるべきものである』と。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S05",
        "end": false,
        "index": 46,
        "imageAlt": "本から光が広がり、子猫は遠くを眺め、うさぎは清らかな水を両手にすくい、舟で進みます。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-teaching"
      },
      {
        "scene": "S05",
        "subtitle": 4,
        "atSec": 269,
        "title": "法不壊浄",
        "lines": [
          "来世まで待たなければ役立たないものではありません。「今、時を待たずに」確かめられます。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0399.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "法（教え）にたいする確固たる清信を具備した者として〔世に〕有ります。『法（教え）は、世尊によって見事に告げ知らされたものであり、現に見られるものであり、時を要さないものであり、来て見るものであり、導くものであり、識者たちによって各自それぞれに知られるべきものである』と。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S05",
        "end": false,
        "index": 47,
        "imageAlt": "本から光が広がり、子猫は遠くを眺め、うさぎは清らかな水を両手にすくい、舟で進みます。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-teaching"
      },
      {
        "scene": "S05",
        "subtitle": 5,
        "atSec": 275,
        "title": "法不壊浄",
        "lines": [
          "今ここで、そのとおりに行えば、「自分で見られる」変化を感じ取れます。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0399.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "法（教え）にたいする確固たる清信を具備した者として〔世に〕有ります。『法（教え）は、世尊によって見事に告げ知らされたものであり、現に見られるものであり、時を要さないものであり、来て見るものであり、導くものであり、識者たちによって各自それぞれに知られるべきものである』と。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S05",
        "end": false,
        "index": 48,
        "imageAlt": "本から光が広がり、子猫は遠くを眺め、うさぎは清らかな水を両手にすくい、舟で進みます。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-teaching"
      },
      {
        "scene": "S05",
        "subtitle": 6,
        "atSec": 279,
        "title": "法不壊浄",
        "lines": [
          "ブッダは、確かめもせずに信じるよう、押しつけたりしません。この川の入り口は、いつでも開いていて、"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0399.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "法（教え）にたいする確固たる清信を具備した者として〔世に〕有ります。『法（教え）は、世尊によって見事に告げ知らされたものであり、現に見られるものであり、時を要さないものであり、来て見るものであり、導くものであり、識者たちによって各自それぞれに知られるべきものである』と。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S05",
        "end": false,
        "index": 49,
        "imageAlt": "本から光が広がり、子猫は遠くを眺め、うさぎは清らかな水を両手にすくい、舟で進みます。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-teaching"
      },
      {
        "scene": "S05",
        "subtitle": 7,
        "atSec": 285,
        "title": "法不壊浄",
        "lines": [
          "世界に向けて、「どうぞ、自分で来て見てください」と呼びかけています。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0399.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "法（教え）にたいする確固たる清信を具備した者として〔世に〕有ります。『法（教え）は、世尊によって見事に告げ知らされたものであり、現に見られるものであり、時を要さないものであり、来て見るものであり、導くものであり、識者たちによって各自それぞれに知られるべきものである』と。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S05",
        "end": false,
        "index": 50,
        "imageAlt": "本から光が広がり、子猫は遠くを眺め、うさぎは清らかな水を両手にすくい、舟で進みます。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-teaching"
      },
      {
        "scene": "S05",
        "subtitle": 8,
        "atSec": 289,
        "title": "法不壊浄",
        "lines": [
          "この真理の流れには、「導く」力があります。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0399.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "法（教え）にたいする確固たる清信を具備した者として〔世に〕有ります。『法（教え）は、世尊によって見事に告げ知らされたものであり、現に見られるものであり、時を要さないものであり、来て見るものであり、導くものであり、識者たちによって各自それぞれに知られるべきものである』と。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S05",
        "end": false,
        "index": 51,
        "imageAlt": "本から光が広がり、子猫は遠くを眺め、うさぎは清らかな水を両手にすくい、舟で進みます。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-teaching"
      },
      {
        "scene": "S05",
        "subtitle": 9,
        "atSec": 293,
        "title": "法不壊浄",
        "lines": [
          "小舟をしっかりと押して、苦しみのない彼岸へと進ませてくれるのです。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0399.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "法（教え）にたいする確固たる清信を具備した者として〔世に〕有ります。『法（教え）は、世尊によって見事に告げ知らされたものであり、現に見られるものであり、時を要さないものであり、来て見るものであり、導くものであり、識者たちによって各自それぞれに知られるべきものである』と。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S05",
        "end": false,
        "index": 52,
        "imageAlt": "本から光が広がり、子猫は遠くを眺め、うさぎは清らかな水を両手にすくい、舟で進みます。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-teaching"
      },
      {
        "scene": "S05",
        "subtitle": 10,
        "atSec": 297,
        "title": "法不壊浄",
        "lines": [
          "けれども、水がどれほど甘いかを人に聞くだけではわかりません。真理の涼しさは、水を飲むように、自分で味わうものです。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0399.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "法（教え）にたいする確固たる清信を具備した者として〔世に〕有ります。『法（教え）は、世尊によって見事に告げ知らされたものであり、現に見られるものであり、時を要さないものであり、来て見るものであり、導くものであり、識者たちによって各自それぞれに知られるべきものである』と。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S05",
        "end": false,
        "index": 53,
        "imageAlt": "本から光が広がり、子猫は遠くを眺め、うさぎは清らかな水を両手にすくい、舟で進みます。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-teaching"
      },
      {
        "scene": "S05",
        "subtitle": 11,
        "atSec": 305,
        "title": "法不壊浄",
        "lines": [
          "その涼しい水を自分で飲んだとき、この航路への疑いは、もうなくなります。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0399.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "法（教え）にたいする確固たる清信を具備した者として〔世に〕有ります。『法（教え）は、世尊によって見事に告げ知らされたものであり、現に見られるものであり、時を要さないものであり、来て見るものであり、導くものであり、識者たちによって各自それぞれに知られるべきものである』と。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S05",
        "end": false,
        "index": 54,
        "imageAlt": "本から光が広がり、子猫は遠くを眺め、うさぎは清らかな水を両手にすくい、舟で進みます。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-teaching"
      },
      {
        "scene": "S06",
        "subtitle": 1,
        "atSec": 311,
        "title": "僧不壊浄",
        "lines": [
          "三つ目の、心をとても安心させてくれる力は、僧団への深い敬意と信頼、「僧不壊浄」です。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "僧団にたいする確固たる清信を具備した者として〔世に〕有ります。『世尊の弟子の僧団は、善き実践者であり、世尊の弟子の僧団は、真っすぐな実践者であり、世尊の弟子の僧団は、正理の実践者であり、世尊の弟子の僧団は、適正の実践者であり、すなわち、この、四つの人士の組（四双：預流・一来・不還・阿羅漢の各々における道にある者と果にある者の計四組）にして、八者の人士たる人（八輩：預流・一来・不還・阿羅漢の各々における道にある者と果にある者の計八人）であり、〔まさに〕この、世尊の弟子の僧団は、〔供物を〕捧げられるべき者であり、〔供物を〕贈られるべき者であり、〔供物を〕施与されるべき者であり、合掌を為されるべき者であり、世〔の人々〕にとって、無上なる功徳の田畑（福田）である』と。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S06",
        "end": false,
        "index": 55,
        "imageAlt": "子猫とうさぎが、舟の上で手を合わせています。右上には鹿と象、そして田畑があります。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-sangha"
      },
      {
        "scene": "S06",
        "subtitle": 2,
        "atSec": 319,
        "title": "僧不壊浄",
        "lines": [
          "ただし、ここでいう僧団は、普通の旅人の集まりではありません。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "僧団にたいする確固たる清信を具備した者として〔世に〕有ります。『世尊の弟子の僧団は、善き実践者であり、世尊の弟子の僧団は、真っすぐな実践者であり、世尊の弟子の僧団は、正理の実践者であり、世尊の弟子の僧団は、適正の実践者であり、すなわち、この、四つの人士の組（四双：預流・一来・不還・阿羅漢の各々における道にある者と果にある者の計四組）にして、八者の人士たる人（八輩：預流・一来・不還・阿羅漢の各々における道にある者と果にある者の計八人）であり、〔まさに〕この、世尊の弟子の僧団は、〔供物を〕捧げられるべき者であり、〔供物を〕贈られるべき者であり、〔供物を〕施与されるべき者であり、合掌を為されるべき者であり、世〔の人々〕にとって、無上なる功徳の田畑（福田）である』と。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S06",
        "end": false,
        "index": 56,
        "imageAlt": "子猫とうさぎが、舟の上で手を合わせています。右上には鹿と象、そして田畑があります。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-sangha"
      },
      {
        "scene": "S06",
        "subtitle": 3,
        "atSec": 323,
        "title": "僧不壊浄",
        "lines": [
          "すでに解脱の道を、確かに歩んでいる先輩たちです。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "僧団にたいする確固たる清信を具備した者として〔世に〕有ります。『世尊の弟子の僧団は、善き実践者であり、世尊の弟子の僧団は、真っすぐな実践者であり、世尊の弟子の僧団は、正理の実践者であり、世尊の弟子の僧団は、適正の実践者であり、すなわち、この、四つの人士の組（四双：預流・一来・不還・阿羅漢の各々における道にある者と果にある者の計四組）にして、八者の人士たる人（八輩：預流・一来・不還・阿羅漢の各々における道にある者と果にある者の計八人）であり、〔まさに〕この、世尊の弟子の僧団は、〔供物を〕捧げられるべき者であり、〔供物を〕贈られるべき者であり、〔供物を〕施与されるべき者であり、合掌を為されるべき者であり、世〔の人々〕にとって、無上なる功徳の田畑（福田）である』と。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S06",
        "end": false,
        "index": 57,
        "imageAlt": "子猫とうさぎが、舟の上で手を合わせています。右上には鹿と象、そして田畑があります。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-sangha"
      },
      {
        "scene": "S06",
        "subtitle": 4,
        "atSec": 327,
        "title": "僧不壊浄",
        "lines": [
          "彼らはブッダの導きに従い、道を外れず、誠実に、まっすぐ航海しています。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "僧団にたいする確固たる清信を具備した者として〔世に〕有ります。『世尊の弟子の僧団は、善き実践者であり、世尊の弟子の僧団は、真っすぐな実践者であり、世尊の弟子の僧団は、正理の実践者であり、世尊の弟子の僧団は、適正の実践者であり、すなわち、この、四つの人士の組（四双：預流・一来・不還・阿羅漢の各々における道にある者と果にある者の計四組）にして、八者の人士たる人（八輩：預流・一来・不還・阿羅漢の各々における道にある者と果にある者の計八人）であり、〔まさに〕この、世尊の弟子の僧団は、〔供物を〕捧げられるべき者であり、〔供物を〕贈られるべき者であり、〔供物を〕施与されるべき者であり、合掌を為されるべき者であり、世〔の人々〕にとって、無上なる功徳の田畑（福田）である』と。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S06",
        "end": false,
        "index": 58,
        "imageAlt": "子猫とうさぎが、舟の上で手を合わせています。右上には鹿と象、そして田畑があります。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-sangha"
      },
      {
        "scene": "S06",
        "subtitle": 5,
        "atSec": 333,
        "title": "僧不壊浄",
        "lines": [
          "「善向・正向・直向・等向」を実践する人々なのです。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "僧団にたいする確固たる清信を具備した者として〔世に〕有ります。『世尊の弟子の僧団は、善き実践者であり、世尊の弟子の僧団は、真っすぐな実践者であり、世尊の弟子の僧団は、正理の実践者であり、世尊の弟子の僧団は、適正の実践者であり、すなわち、この、四つの人士の組（四双：預流・一来・不還・阿羅漢の各々における道にある者と果にある者の計四組）にして、八者の人士たる人（八輩：預流・一来・不還・阿羅漢の各々における道にある者と果にある者の計八人）であり、〔まさに〕この、世尊の弟子の僧団は、〔供物を〕捧げられるべき者であり、〔供物を〕贈られるべき者であり、〔供物を〕施与されるべき者であり、合掌を為されるべき者であり、世〔の人々〕にとって、無上なる功徳の田畑（福田）である』と。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S06",
        "end": false,
        "index": 59,
        "imageAlt": "子猫とうさぎが、舟の上で手を合わせています。右上には鹿と象、そして田畑があります。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-sangha"
      },
      {
        "scene": "S06",
        "subtitle": 6,
        "atSec": 339,
        "title": "僧不壊浄",
        "lines": [
          "この先輩たちの中には、聖なる流れに入ったばかりの人も、すっかり悟った人もいます。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "僧団にたいする確固たる清信を具備した者として〔世に〕有ります。『世尊の弟子の僧団は、善き実践者であり、世尊の弟子の僧団は、真っすぐな実践者であり、世尊の弟子の僧団は、正理の実践者であり、世尊の弟子の僧団は、適正の実践者であり、すなわち、この、四つの人士の組（四双：預流・一来・不還・阿羅漢の各々における道にある者と果にある者の計四組）にして、八者の人士たる人（八輩：預流・一来・不還・阿羅漢の各々における道にある者と果にある者の計八人）であり、〔まさに〕この、世尊の弟子の僧団は、〔供物を〕捧げられるべき者であり、〔供物を〕贈られるべき者であり、〔供物を〕施与されるべき者であり、合掌を為されるべき者であり、世〔の人々〕にとって、無上なる功徳の田畑（福田）である』と。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S06",
        "end": false,
        "index": 60,
        "imageAlt": "子猫とうさぎが、舟の上で手を合わせています。右上には鹿と象、そして田畑があります。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-sangha"
      },
      {
        "scene": "S06",
        "subtitle": 7,
        "atSec": 345,
        "title": "僧不壊浄",
        "lines": [
          "四つの段階に、それぞれ向かう人と実りを得た人。あわせて八種の、「四双八輩」の聖なる弟子たちです。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "僧団にたいする確固たる清信を具備した者として〔世に〕有ります。『世尊の弟子の僧団は、善き実践者であり、世尊の弟子の僧団は、真っすぐな実践者であり、世尊の弟子の僧団は、正理の実践者であり、世尊の弟子の僧団は、適正の実践者であり、すなわち、この、四つの人士の組（四双：預流・一来・不還・阿羅漢の各々における道にある者と果にある者の計四組）にして、八者の人士たる人（八輩：預流・一来・不還・阿羅漢の各々における道にある者と果にある者の計八人）であり、〔まさに〕この、世尊の弟子の僧団は、〔供物を〕捧げられるべき者であり、〔供物を〕贈られるべき者であり、〔供物を〕施与されるべき者であり、合掌を為されるべき者であり、世〔の人々〕にとって、無上なる功徳の田畑（福田）である』と。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S06",
        "end": false,
        "index": 61,
        "imageAlt": "子猫とうさぎが、舟の上で手を合わせています。右上には鹿と象、そして田畑があります。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-sangha"
      },
      {
        "scene": "S06",
        "subtitle": 8,
        "atSec": 351,
        "title": "僧不壊浄",
        "lines": [
          "彼らの小舟には、「戒・定・慧」がいっぱいに積まれています。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "具足戒、定、慧、解脫、解脫知見，供養、恭敬、尊重之處，堪為世間無上福田。",
        "verseLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145b20–22／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "quoteKey": "S06b",
        "end": false,
        "index": 62,
        "imageAlt": "子猫とうさぎが、舟の上で手を合わせています。右上には鹿と象、そして田畑があります。",
        "sourceLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145b20–22／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "quoteId": "sa554-five-qualities"
      },
      {
        "scene": "S06",
        "subtitle": 9,
        "atSec": 355,
        "title": "僧不壊浄",
        "lines": [
          "すでに煩悩の縄から抜け出して、本当の自由と、澄みきった見通しを得ています。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "具足戒、定、慧、解脫、解脫知見，供養、恭敬、尊重之處，堪為世間無上福田。",
        "verseLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145b20–22／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "quoteKey": "S06b",
        "end": false,
        "index": 63,
        "imageAlt": "子猫とうさぎが、舟の上で手を合わせています。右上には鹿と象、そして田畑があります。",
        "sourceLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145b20–22／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "quoteId": "sa554-five-qualities"
      },
      {
        "scene": "S06",
        "subtitle": 10,
        "atSec": 361,
        "title": "僧不壊浄",
        "lines": [
          "その安らかな船出を見守ると、私たちの心にも、大きな勇気が湧いてきます。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "具足戒、定、慧、解脫、解脫知見，供養、恭敬、尊重之處，堪為世間無上福田。",
        "verseLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145b20–22／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "quoteKey": "S06b",
        "end": false,
        "index": 64,
        "imageAlt": "子猫とうさぎが、舟の上で手を合わせています。右上には鹿と象、そして田畑があります。",
        "sourceLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145b20–22／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "quoteId": "sa554-five-qualities"
      },
      {
        "scene": "S06",
        "subtitle": 11,
        "atSec": 367,
        "title": "僧不壊浄",
        "lines": [
          "「この航路は、本当にあるんだ。彼岸へたどり着くことは、できるんだ！」"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "具足戒、定、慧、解脫、解脫知見，供養、恭敬、尊重之處，堪為世間無上福田。",
        "verseLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145b20–22／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "quoteKey": "S06b",
        "end": false,
        "index": 65,
        "imageAlt": "子猫とうさぎが、舟の上で手を合わせています。右上には鹿と象、そして田畑があります。",
        "sourceLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145b20–22／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "quoteId": "sa554-five-qualities"
      },
      {
        "scene": "S06",
        "subtitle": 12,
        "atSec": 371,
        "title": "僧不壊浄",
        "lines": [
          "智慧ある聖者たちに、敬う心で手を合わせ、教えを学び、分かち合うとき、"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "具足戒、定、慧、解脫、解脫知見，供養、恭敬、尊重之處，堪為世間無上福田。",
        "verseLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145b20–22／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "quoteKey": "S06b",
        "end": false,
        "index": 66,
        "imageAlt": "子猫とうさぎが、舟の上で手を合わせています。右上には鹿と象、そして田畑があります。",
        "sourceLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145b20–22／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "quoteId": "sa554-five-qualities"
      },
      {
        "scene": "S06",
        "subtitle": 13,
        "atSec": 379,
        "title": "僧不壊浄",
        "lines": [
          "私たちは、大切な善意の種を、世界でいちばん豊かな土に、そっとまいているのです。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "具足戒、定、慧、解脫、解脫知見，供養、恭敬、尊重之處，堪為世間無上福田。",
        "verseLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145b20–22／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "quoteKey": "S06b",
        "end": false,
        "index": 67,
        "imageAlt": "子猫とうさぎが、舟の上で手を合わせています。右上には鹿と象、そして田畑があります。",
        "sourceLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145b20–22／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "quoteId": "sa554-five-qualities"
      },
      {
        "scene": "S06",
        "subtitle": 14,
        "atSec": 385,
        "title": "僧不壊浄",
        "lines": [
          "彼らこそ、善意に最も豊かな実りをもたらす、この世の「無上福田」です。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
        "dimensions": [
          1679,
          937
        ],
        "verse": "具足戒、定、慧、解脫、解脫知見，供養、恭敬、尊重之處，堪為世間無上福田。",
        "verseLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145b20–22／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "quoteKey": "S06b",
        "end": false,
        "index": 68,
        "imageAlt": "子猫とうさぎが、舟の上で手を合わせています。右上には鹿と象、そして田畑があります。",
        "sourceLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145b20–22／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "quoteId": "sa554-five-qualities"
      },
      {
        "scene": "S07",
        "subtitle": 1,
        "atSec": 391,
        "title": "聖戒の成就",
        "lines": [
          "最後に心をすっかり落ち着かせる力は、私たちが自ら守る、「聖戒の成就」です。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "聖者たちに愛される諸戒を具備した者として〔世に〕有ります⸺破断ならず、切断ならず、斑紋ならず、雑色ならず、〔渇愛から〕自由で、識者たちに賞賛され、偏執されず、禅定を等しく転起させる〔諸戒〕を。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S07",
        "end": false,
        "index": 69,
        "imageAlt": "望遠鏡を持つ子猫とうさぎが舟に乗り、白と金の光の輪が船体を守っています。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-ethics"
      },
      {
        "scene": "S07",
        "subtitle": 2,
        "atSec": 397,
        "title": "聖戒の成就",
        "lines": [
          "戒は、自由を縛る鎖ではなく、この舟の、最も丈夫で頼もしい船体です。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "聖者たちに愛される諸戒を具備した者として〔世に〕有ります⸺破断ならず、切断ならず、斑紋ならず、雑色ならず、〔渇愛から〕自由で、識者たちに賞賛され、偏執されず、禅定を等しく転起させる〔諸戒〕を。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S07",
        "end": false,
        "index": 70,
        "imageAlt": "望遠鏡を持つ子猫とうさぎが舟に乗り、白と金の光の輪が船体を守っています。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-ethics"
      },
      {
        "scene": "S07",
        "subtitle": 3,
        "atSec": 403,
        "title": "聖戒の成就",
        "lines": [
          "舟の木材は「壊れず、欠けもなく」、ひび割れがありません。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "聖者たちに愛される諸戒を具備した者として〔世に〕有ります⸺破断ならず、切断ならず、斑紋ならず、雑色ならず、〔渇愛から〕自由で、識者たちに賞賛され、偏執されず、禅定を等しく転起させる〔諸戒〕を。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S07",
        "end": false,
        "index": 71,
        "imageAlt": "望遠鏡を持つ子猫とうさぎが舟に乗り、白と金の光の輪が船体を守っています。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-ethics"
      },
      {
        "scene": "S07",
        "subtitle": 4,
        "atSec": 409,
        "title": "聖戒の成就",
        "lines": [
          "だから、煩悩という苦い水も、中にしみ込むことができません。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "聖者たちに愛される諸戒を具備した者として〔世に〕有ります⸺破断ならず、切断ならず、斑紋ならず、雑色ならず、〔渇愛から〕自由で、識者たちに賞賛され、偏執されず、禅定を等しく転起させる〔諸戒〕を。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S07",
        "end": false,
        "index": 72,
        "imageAlt": "望遠鏡を持つ子猫とうさぎが舟に乗り、白と金の光の輪が船体を守っています。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-ethics"
      },
      {
        "scene": "S07",
        "subtitle": 5,
        "atSec": 413,
        "title": "聖戒の成就",
        "lines": [
          "「汚れも、まだらもない」ので、私たちは胸を張り、晴れやかに生きられます。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "聖者たちに愛される諸戒を具備した者として〔世に〕有ります⸺破断ならず、切断ならず、斑紋ならず、雑色ならず、〔渇愛から〕自由で、識者たちに賞賛され、偏執されず、禅定を等しく転起させる〔諸戒〕を。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S07",
        "end": false,
        "index": 73,
        "imageAlt": "望遠鏡を持つ子猫とうさぎが舟に乗り、白と金の光の輪が船体を守っています。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-ethics"
      },
      {
        "scene": "S07",
        "subtitle": 6,
        "atSec": 421,
        "title": "聖戒の成就",
        "lines": [
          "ブッダは、これを「自由な」戒と説かれました。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "聖者たちに愛される諸戒を具備した者として〔世に〕有ります⸺破断ならず、切断ならず、斑紋ならず、雑色ならず、〔渇愛から〕自由で、識者たちに賞賛され、偏執されず、禅定を等しく転起させる〔諸戒〕を。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S07",
        "end": false,
        "index": 74,
        "imageAlt": "望遠鏡を持つ子猫とうさぎが舟に乗り、白と金の光の輪が船体を守っています。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-ethics"
      },
      {
        "scene": "S07",
        "subtitle": 7,
        "atSec": 423,
        "title": "聖戒の成就",
        "lines": [
          "もう悪い習慣に引きずられず、罪悪感にも縛られなくなるからです。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "聖者たちに愛される諸戒を具備した者として〔世に〕有ります⸺破断ならず、切断ならず、斑紋ならず、雑色ならず、〔渇愛から〕自由で、識者たちに賞賛され、偏執されず、禅定を等しく転起させる〔諸戒〕を。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S07",
        "end": false,
        "index": 75,
        "imageAlt": "望遠鏡を持つ子猫とうさぎが舟に乗り、白と金の光の輪が船体を守っています。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-ethics"
      },
      {
        "scene": "S07",
        "subtitle": 8,
        "atSec": 429,
        "title": "聖戒の成就",
        "lines": [
          "この自律と清らかさには、最も智慧のある人さえ、拍手を送ってくれます。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "聖者たちに愛される諸戒を具備した者として〔世に〕有ります⸺破断ならず、切断ならず、斑紋ならず、雑色ならず、〔渇愛から〕自由で、識者たちに賞賛され、偏執されず、禅定を等しく転起させる〔諸戒〕を。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S07",
        "end": false,
        "index": 76,
        "imageAlt": "望遠鏡を持つ子猫とうさぎが舟に乗り、白と金の光の輪が船体を守っています。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-ethics"
      },
      {
        "scene": "S07",
        "subtitle": 9,
        "atSec": 435,
        "title": "聖戒の成就",
        "lines": [
          "何かのごほうびと引き換えにしようとして、戒を守るのではありません。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "聖者たちに愛される諸戒を具備した者として〔世に〕有ります⸺破断ならず、切断ならず、斑紋ならず、雑色ならず、〔渇愛から〕自由で、識者たちに賞賛され、偏執されず、禅定を等しく転起させる〔諸戒〕を。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S07",
        "end": false,
        "index": 77,
        "imageAlt": "望遠鏡を持つ子猫とうさぎが舟に乗り、白と金の光の輪が船体を守っています。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-ethics"
      },
      {
        "scene": "S07",
        "subtitle": 10,
        "atSec": 439,
        "title": "聖戒の成就",
        "lines": [
          "やましいところのない、この静けさこそが、心を穏やかな湖のようにして、"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "聖者たちに愛される諸戒を具備した者として〔世に〕有ります⸺破断ならず、切断ならず、斑紋ならず、雑色ならず、〔渇愛から〕自由で、識者たちに賞賛され、偏執されず、禅定を等しく転起させる〔諸戒〕を。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S07",
        "end": false,
        "index": 78,
        "imageAlt": "望遠鏡を持つ子猫とうさぎが舟に乗り、白と金の光の輪が船体を守っています。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-ethics"
      },
      {
        "scene": "S07",
        "subtitle": 11,
        "atSec": 443,
        "title": "聖戒の成就",
        "lines": [
          "「定」の深みへと導いてくれるからです。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "聖者たちに愛される諸戒を具備した者として〔世に〕有ります⸺破断ならず、切断ならず、斑紋ならず、雑色ならず、〔渇愛から〕自由で、識者たちに賞賛され、偏執されず、禅定を等しく転起させる〔諸戒〕を。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S07",
        "end": false,
        "index": 79,
        "imageAlt": "望遠鏡を持つ子猫とうさぎが舟に乗り、白と金の光の輪が船体を守っています。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-ethics"
      },
      {
        "scene": "S07",
        "subtitle": 12,
        "atSec": 445,
        "title": "聖戒の成就",
        "lines": [
          "仏・法・僧・戒という四つの力が、心の中で、この金色の守りの輪になったとき、"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "聖者たちに愛される諸戒を具備した者として〔世に〕有ります⸺破断ならず、切断ならず、斑紋ならず、雑色ならず、〔渇愛から〕自由で、識者たちに賞賛され、偏執されず、禅定を等しく転起させる〔諸戒〕を。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S07",
        "end": false,
        "index": 80,
        "imageAlt": "望遠鏡を持つ子猫とうさぎが舟に乗り、白と金の光の輪が船体を守っています。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-ethics"
      },
      {
        "scene": "S07",
        "subtitle": 13,
        "atSec": 453,
        "title": "聖戒の成就",
        "lines": [
          "外の風や波がどれほど大きくても、この小舟は、揺るがない安らぎを得ています。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "verse": "聖者たちに愛される諸戒を具備した者として〔世に〕有ります⸺破断ならず、切断ならず、斑紋ならず、雑色ならず、〔渇愛から〕自由で、識者たちに賞賛され、偏執されず、禅定を等しく転起させる〔諸戒〕を。",
        "verseLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "quoteKey": "S07",
        "end": false,
        "index": 81,
        "imageAlt": "望遠鏡を持つ子猫とうさぎが舟に乗り、白と金の光の輪が船体を守っています。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "quoteId": "sn55-1-ethics"
      },
      {
        "scene": "S08",
        "subtitle": 1,
        "atSec": 459,
        "title": "六念",
        "lines": [
          "「四不壊浄」を備えることは、命にとって、この上なく頼もしい備えを得るようなものです。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
        "dimensions": [
          1678,
          937
        ],
        "verse": "世尊說依四不壞淨，增六念處，我悉成就，我當修習念佛功德，念法、念僧、念戒、念施、念天。",
        "verseLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145c02–04／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "quoteKey": "S08",
        "end": false,
        "index": 82,
        "imageAlt": "波の中を進む小舟。六枚の木札には、念仏・念法・念僧・念戒・念施・念天のことばがあります。",
        "sourceLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145c02–04／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "quoteId": "sa554-six-recollections"
      },
      {
        "scene": "S08",
        "subtitle": 2,
        "atSec": 465,
        "title": "六念",
        "lines": [
          "それでも、病気や恐れ、不安の波に向き合っているときは、どうしたらよいのでしょう。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
        "dimensions": [
          1678,
          937
        ],
        "verse": "世尊說依四不壞淨，增六念處，我悉成就，我當修習念佛功德，念法、念僧、念戒、念施、念天。",
        "verseLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145c02–04／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "quoteKey": "S08",
        "end": false,
        "index": 83,
        "imageAlt": "波の中を進む小舟。六枚の木札には、念仏・念法・念僧・念戒・念施・念天のことばがあります。",
        "sourceLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145c02–04／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "quoteId": "sa554-six-recollections"
      },
      {
        "scene": "S08",
        "subtitle": 3,
        "atSec": 469,
        "title": "六念",
        "lines": [
          "『雑阿含経』第554経では、訶梨聚落の長者が、病の中で「六念」という修行を学びました。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
        "dimensions": [
          1678,
          937
        ],
        "verse": "世尊說依四不壞淨，增六念處，我悉成就，我當修習念佛功德，念法、念僧、念戒、念施、念天。",
        "verseLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145c02–04／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "quoteKey": "S08",
        "end": false,
        "index": 84,
        "imageAlt": "波の中を進む小舟。六枚の木札には、念仏・念法・念僧・念戒・念施・念天のことばがあります。",
        "sourceLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145c02–04／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "quoteId": "sa554-six-recollections"
      },
      {
        "scene": "S08",
        "subtitle": 4,
        "atSec": 477,
        "title": "六念",
        "lines": [
          "それは、すでに持っている四つの宝に、心を向け直すようなこと。念仏・念法・念僧・念戒です。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
        "dimensions": [
          1678,
          937
        ],
        "verse": "世尊說依四不壞淨，增六念處，我悉成就，我當修習念佛功德，念法、念僧、念戒、念施、念天。",
        "verseLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145c02–04／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "quoteKey": "S08",
        "end": false,
        "index": 85,
        "imageAlt": "波の中を進む小舟。六枚の木札には、念仏・念法・念僧・念戒・念施・念天のことばがあります。",
        "sourceLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145c02–04／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "quoteId": "sa554-six-recollections"
      },
      {
        "scene": "S08",
        "subtitle": 5,
        "atSec": 485,
        "title": "六念",
        "lines": [
          "思い起こすたび、暗闇に一つ、灯りがともります。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
        "dimensions": [
          1678,
          937
        ],
        "verse": "世尊說依四不壞淨，增六念處，我悉成就，我當修習念佛功德，念法、念僧、念戒、念施、念天。",
        "verseLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145c02–04／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "quoteKey": "S08",
        "end": false,
        "index": 86,
        "imageAlt": "波の中を進む小舟。六枚の木札には、念仏・念法・念僧・念戒・念施・念天のことばがあります。",
        "sourceLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145c02–04／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "quoteId": "sa554-six-recollections"
      },
      {
        "scene": "S08",
        "subtitle": 6,
        "atSec": 489,
        "title": "六念",
        "lines": [
          "散らばった心を整え直し、この四つの清らかな力へ、もう一度帰るのです。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
        "dimensions": [
          1678,
          937
        ],
        "verse": "世尊說依四不壞淨，增六念處，我悉成就，我當修習念佛功德，念法、念僧、念戒、念施、念天。",
        "verseLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145c02–04／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "quoteKey": "S08",
        "end": false,
        "index": 87,
        "imageAlt": "波の中を進む小舟。六枚の木札には、念仏・念法・念僧・念戒・念施・念天のことばがあります。",
        "sourceLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145c02–04／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "quoteId": "sa554-six-recollections"
      },
      {
        "scene": "S08",
        "subtitle": 7,
        "atSec": 495,
        "title": "六念",
        "lines": [
          "さらに、あたたかな二つの練習を加えましょう。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
        "dimensions": [
          1678,
          937
        ],
        "verse": "世尊說依四不壞淨，增六念處，我悉成就，我當修習念佛功德，念法、念僧、念戒、念施、念天。",
        "verseLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145c02–04／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "quoteKey": "S08",
        "end": false,
        "index": 88,
        "imageAlt": "波の中を進む小舟。六枚の木札には、念仏・念法・念僧・念戒・念施・念天のことばがあります。",
        "sourceLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145c02–04／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "quoteId": "sa554-six-recollections"
      },
      {
        "scene": "S08",
        "subtitle": 8,
        "atSec": 499,
        "title": "六念",
        "lines": [
          "「念施」では、かつて分かち合い、与えた喜びを思い出します。心は広く、豊かになります。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
        "dimensions": [
          1678,
          937
        ],
        "verse": "世尊說依四不壞淨，增六念處，我悉成就，我當修習念佛功德，念法、念僧、念戒、念施、念天。",
        "verseLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145c02–04／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "quoteKey": "S08",
        "end": false,
        "index": 89,
        "imageAlt": "波の中を進む小舟。六枚の木札には、念仏・念法・念僧・念戒・念施・念天のことばがあります。",
        "sourceLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145c02–04／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "quoteId": "sa554-six-recollections"
      },
      {
        "scene": "S08",
        "subtitle": 9,
        "atSec": 505,
        "title": "六念",
        "lines": [
          "「念天」では、善い行いによって輝く尊い命を思い、その資質が自分にもあることを確かめます。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
        "dimensions": [
          1678,
          937
        ],
        "verse": "世尊說依四不壞淨，增六念處，我悉成就，我當修習念佛功德，念法、念僧、念戒、念施、念天。",
        "verseLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145c02–04／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "quoteKey": "S08",
        "end": false,
        "index": 90,
        "imageAlt": "波の中を進む小舟。六枚の木札には、念仏・念法・念僧・念戒・念施・念天のことばがあります。",
        "sourceLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145c02–04／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "quoteId": "sa554-six-recollections"
      },
      {
        "scene": "S08",
        "subtitle": 10,
        "atSec": 513,
        "title": "六念",
        "lines": [
          "この六つを思い起こすことで、心は体の苦しみを越えていきます。これが、四不壊浄に基づいて、六念を育てることです。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
        "dimensions": [
          1678,
          937
        ],
        "verse": "世尊說依四不壞淨，增六念處，我悉成就，我當修習念佛功德，念法、念僧、念戒、念施、念天。",
        "verseLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145c02–04／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "quoteKey": "S08",
        "end": false,
        "index": 91,
        "imageAlt": "波の中を進む小舟。六枚の木札には、念仏・念法・念僧・念戒・念施・念天のことばがあります。",
        "sourceLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145c02–04／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "quoteId": "sa554-six-recollections"
      },
      {
        "scene": "S08",
        "subtitle": 11,
        "atSec": 521,
        "title": "六念",
        "lines": [
          "すでにある堅い信頼を、今この一息ごとの、静けさへとつないでいきましょう。"
        ],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
        "dimensions": [
          1678,
          937
        ],
        "verse": "世尊說依四不壞淨，增六念處，我悉成就，我當修習念佛功德，念法、念僧、念戒、念施、念天。",
        "verseLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145c02–04／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "quoteKey": "S08",
        "end": false,
        "index": 92,
        "imageAlt": "波の中を進む小舟。六枚の木札には、念仏・念法・念僧・念戒・念施・念天のことばがあります。",
        "sourceLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145c02–04／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "quoteId": "sa554-six-recollections"
      },
      {
        "scene": "END",
        "subtitle": 1,
        "atSec": 525,
        "title": "おわり",
        "lines": [],
        "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
        "dimensions": [
          1678,
          937
        ],
        "verse": "",
        "verseLabel": "",
        "source": null,
        "quoteKey": null,
        "end": true,
        "index": 93,
        "imageAlt": "六念の絵に暗い幕を重ね、中央に二行の結びのことばを示します。"
      },
      {
        "scene": "afterword",
        "subtitle": 1,
        "atSec": null,
        "title": "制作について｜経蔵への入り口",
        "lines": [
          "この絵本は、『相応部』55.1「転輪王の経」を中心に、『雑阿含経』第61・554・843経を参照して制作しました。",
          "仏の教えを身近に感じていただけるよう、絵とやさしい言葉で、経の意味を説明しています。",
          "ただし、絵本の説明は簡潔で、原典の深い意味をすべて伝えるものではありません。解釈にあたっては、原典の経文をよりどころにしてください。",
          "ぜひ原典を開き、ブッダの智慧と慈悲を、ゆっくり味わってください。日本語のパーリ経典はSuttaCentralの関西パーリ語実習会訳を、漢訳経典は東京大学SAT大正新脩大蔵経を案内しています。",
          "この絵本が、経蔵へ歩み入るきっかけとなることを願っています。"
        ],
        "image": null,
        "dimensions": null,
        "verse": "",
        "verseLabel": "",
        "source": null,
        "afterword": true,
        "index": 94,
        "imageAlt": "この絵本の典拠と、原典を参照するための案内です。"
      }
    ],
    "labels": {
      "隨法行": {
        "text": "随法行",
        "html": "<ruby>随法行<rt>ずいほうぎょう</rt></ruby>"
      },
      "隨信行": {
        "text": "随信行",
        "html": "<ruby>随信行<rt>ずいしんぎょう</rt></ruby>"
      },
      "須陀洹": {
        "text": "須陀洹",
        "html": "<ruby>須陀洹<rt>しゅだおん</rt></ruby>"
      },
      "涅槃": {
        "text": "涅槃",
        "html": "<ruby>涅槃<rt>ねはん</rt></ruby>"
      },
      "四入流分": {
        "text": "四入流分",
        "html": "<ruby>四入流分<rt>しにゅうるぶん</rt></ruby>"
      },
      "親近善友": {
        "text": "善友に親しむ",
        "html": "<ruby>善友<rt>ぜんゆう</rt></ruby>に<ruby>親しむ<rt>したしむ</rt></ruby>"
      },
      "親近善知識": {
        "text": "善知識に親しむ",
        "html": "<ruby>善知識<rt>ぜんちしき</rt></ruby>に<ruby>親しむ<rt>したしむ</rt></ruby>"
      },
      "聽聞正法": {
        "text": "正法を聞く",
        "html": "<ruby>正法<rt>しょうぼう</rt></ruby>を<ruby>聞く<rt>きく</rt></ruby>"
      },
      "內正思惟": {
        "text": "如理作意",
        "html": "<ruby>如理作意<rt>にょりさい</rt></ruby>"
      },
      "法次法向": {
        "text": "教えに従って実践する",
        "html": "<ruby>教え<rt>おしえ</rt></ruby>に<ruby>従って<rt>したがって</rt></ruby><ruby>実践する<rt>じっせんする</rt></ruby>"
      },
      "佛不壞淨": {
        "text": "仏不壊浄",
        "html": "<ruby>仏不壊浄<rt>ぶつふえじょう</rt></ruby>"
      },
      "法不壞淨": {
        "text": "法不壊浄",
        "html": "<ruby>法不壊浄<rt>ほうふえじょう</rt></ruby>"
      },
      "僧不壞淨": {
        "text": "僧不壊浄",
        "html": "<ruby>僧不壊浄<rt>そうふえじょう</rt></ruby>"
      },
      "聖戒成就": {
        "text": "聖戒の成就",
        "html": "<ruby>聖戒<rt>しょうかい</rt></ruby>の<ruby>成就<rt>じょうじゅ</rt></ruby>"
      },
      "四不壞淨": {
        "text": "四不壊浄",
        "html": "<ruby>四不壊浄<rt>しふえじょう</rt></ruby>"
      },
      "六念": {
        "text": "六念",
        "html": "<ruby>六念<rt>ろくねん</rt></ruby>"
      },
      "念佛": {
        "text": "念仏",
        "html": "<ruby>念仏<rt>ねんぶつ</rt></ruby>"
      },
      "念法": {
        "text": "念法",
        "html": "<ruby>念法<rt>ねんぽう</rt></ruby>"
      },
      "念僧": {
        "text": "念僧",
        "html": "<ruby>念僧<rt>ねんそう</rt></ruby>"
      },
      "念戒": {
        "text": "念戒",
        "html": "<ruby>念戒<rt>ねんかい</rt></ruby>"
      },
      "念施": {
        "text": "念施",
        "html": "<ruby>念施<rt>ねんせ</rt></ruby>"
      },
      "念布施": {
        "text": "念施",
        "html": "<ruby>念施<rt>ねんせ</rt></ruby>"
      },
      "念天": {
        "text": "念天",
        "html": "<ruby>念天<rt>ねんてん</rt></ruby>"
      },
      "從此以後，無論風雨，\n這艘船將永不沉沒。": {
        "text": "これからは、どんな風雨の中でも、\nこの舟は、もう沈みません。",
        "html": "これからは、どんな風雨の中でも、<br>この舟は、もう沈みません。"
      }
    },
    "stringMap": {
      "隨法行": "随法行",
      "隨信行": "随信行",
      "須陀洹": "須陀洹",
      "涅槃": "涅槃",
      "四入流分": "四入流分",
      "親近善友": "善友に親しむ",
      "親近善知識": "善知識に親しむ",
      "聽聞正法": "正法を聞く",
      "內正思惟": "如理作意",
      "法次法向": "教えに従って実践する",
      "佛不壞淨": "仏不壊浄",
      "法不壞淨": "法不壊浄",
      "僧不壞淨": "僧不壊浄",
      "聖戒成就": "聖戒の成就",
      "四不壞淨": "四不壊浄",
      "六念": "六念",
      "念佛": "念仏",
      "念法": "念法",
      "念僧": "念僧",
      "念戒": "念戒",
      "念施": "念施",
      "念布施": "念施",
      "念天": "念天",
      "從此以後，無論風雨，\n這艘船將永不沉沒。": "これからは、どんな風雨の中でも、\nこの舟は、もう沈みません。"
    },
    "rubyLabels": {
      "隨法行": "<ruby>随法行<rt>ずいほうぎょう</rt></ruby>",
      "隨信行": "<ruby>随信行<rt>ずいしんぎょう</rt></ruby>",
      "須陀洹": "<ruby>須陀洹<rt>しゅだおん</rt></ruby>",
      "涅槃": "<ruby>涅槃<rt>ねはん</rt></ruby>",
      "四入流分": "<ruby>四入流分<rt>しにゅうるぶん</rt></ruby>",
      "親近善友": "<ruby>善友<rt>ぜんゆう</rt></ruby>に<ruby>親しむ<rt>したしむ</rt></ruby>",
      "親近善知識": "<ruby>善知識<rt>ぜんちしき</rt></ruby>に<ruby>親しむ<rt>したしむ</rt></ruby>",
      "聽聞正法": "<ruby>正法<rt>しょうぼう</rt></ruby>を<ruby>聞く<rt>きく</rt></ruby>",
      "內正思惟": "<ruby>如理作意<rt>にょりさい</rt></ruby>",
      "法次法向": "<ruby>教え<rt>おしえ</rt></ruby>に<ruby>従って<rt>したがって</rt></ruby><ruby>実践する<rt>じっせんする</rt></ruby>",
      "佛不壞淨": "<ruby>仏不壊浄<rt>ぶつふえじょう</rt></ruby>",
      "法不壞淨": "<ruby>法不壊浄<rt>ほうふえじょう</rt></ruby>",
      "僧不壞淨": "<ruby>僧不壊浄<rt>そうふえじょう</rt></ruby>",
      "聖戒成就": "<ruby>聖戒<rt>しょうかい</rt></ruby>の<ruby>成就<rt>じょうじゅ</rt></ruby>",
      "四不壞淨": "<ruby>四不壊浄<rt>しふえじょう</rt></ruby>",
      "六念": "<ruby>六念<rt>ろくねん</rt></ruby>",
      "念佛": "<ruby>念仏<rt>ねんぶつ</rt></ruby>",
      "念法": "<ruby>念法<rt>ねんぽう</rt></ruby>",
      "念僧": "<ruby>念僧<rt>ねんそう</rt></ruby>",
      "念戒": "<ruby>念戒<rt>ねんかい</rt></ruby>",
      "念施": "<ruby>念施<rt>ねんせ</rt></ruby>",
      "念布施": "<ruby>念施<rt>ねんせ</rt></ruby>",
      "念天": "<ruby>念天<rt>ねんてん</rt></ruby>",
      "從此以後，無論風雨，\n這艘船將永不沉沒。": "これからは、どんな風雨の中でも、<br>この舟は、もう沈みません。"
    },
    "ui": {
      "docTitle": "四不壊浄と六念｜SutraZen 絵本リーダー",
      "h1": "四不壊浄と六念 絵本リーダー",
      "backPortrait": "‹ 四不壊浄と六念ガイド",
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
      "overlayAria": "絵の中のことば",
      "navigationAria": "絵本のページ送り",
      "selectAria": "場面を選ぶ",
      "imageAlt": "{title}：原画に基づく絵本イラスト。",
      "verseAria": "本頁の経文。スクロールして読めます。",
      "originalSuffix": "、原画イラスト",
      "hideSubtitles": "字幕を隠す",
      "showSubtitles": "字幕を表示",
      "restart": "最初から読む",
      "noscript": "JavaScriptを有効にするとページをめくれます。",
      "watchOriginal": "オリジナル動画を見る",
      "openSubtitles": "字幕を表示",
      "closeSubtitles": "字幕を隠す",
      "captionAria": "本頁の物語",
      "textAria": "本頁の文章"
    },
    "editorialNote": [
      "この絵本は、『相応部』55.1「転輪王の経」を中心に、『雑阿含経』第61・554・843経を参照して制作しました。",
      "仏の教えを身近に感じていただけるよう、絵とやさしい言葉で、経の意味を説明しています。",
      "ただし、絵本の説明は簡潔で、原典の深い意味をすべて伝えるものではありません。解釈にあたっては、原典の経文をよりどころにしてください。",
      "ぜひ原典を開き、ブッダの智慧と慈悲を、ゆっくり味わってください。日本語のパーリ経典はSuttaCentralの関西パーリ語実習会訳を、漢訳経典は東京大学SAT大正新脩大蔵経を案内しています。",
      "この絵本が、経蔵へ歩み入るきっかけとなることを願っています。"
    ],
    "artworkDescriptions": {
      "S01": "随法行の子猫と随信行のうさぎ。二つの小川が、須陀洹と涅槃へ続く本流に合わさります。絵の中には四つの学習用のことばがあります。",
      "S02": "舟に乗る子猫とうさぎ。四枚の木札に、善友に親しむ・正法を聞く・如理作意・教えに従って実践する、のことばがあります。",
      "S03": "左は、雲の玉座に座る転輪王と、その下の渦。右は、金色の守りの輪の中で本を読む、質素な服のうさぎです。",
      "S04": "遠くの仏像から光が差し、湖の小舟には子猫とうさぎが乗っています。",
      "S05": "本から光が広がり、子猫は遠くを眺め、うさぎは清らかな水を両手にすくい、舟で進みます。",
      "S06": "子猫とうさぎが、舟の上で手を合わせています。右上には鹿と象、そして田畑があります。",
      "S07": "望遠鏡を持つ子猫とうさぎが舟に乗り、白と金の光の輪が船体を守っています。",
      "S08": "波の中を進む小舟。六枚の木札には、念仏・念法・念僧・念戒・念施・念天のことばがあります。",
      "END": "六念の絵に暗い幕を重ね、中央に二行の結びのことばを示します。",
      "afterword": "この絵本の典拠と、原典を参照するための案内です。"
    },
    "sceneDescriptions": {
      "S01": "随法行の子猫と随信行のうさぎ。二つの小川が、須陀洹と涅槃へ続く本流に合わさります。絵の中には四つの学習用のことばがあります。",
      "S02": "舟に乗る子猫とうさぎ。四枚の木札に、善友に親しむ・正法を聞く・如理作意・教えに従って実践する、のことばがあります。",
      "S03": "左は、雲の玉座に座る転輪王と、その下の渦。右は、金色の守りの輪の中で本を読む、質素な服のうさぎです。",
      "S04": "遠くの仏像から光が差し、湖の小舟には子猫とうさぎが乗っています。",
      "S05": "本から光が広がり、子猫は遠くを眺め、うさぎは清らかな水を両手にすくい、舟で進みます。",
      "S06": "子猫とうさぎが、舟の上で手を合わせています。右上には鹿と象、そして田畑があります。",
      "S07": "望遠鏡を持つ子猫とうさぎが舟に乗り、白と金の光の輪が船体を守っています。",
      "S08": "波の中を進む小舟。六枚の木札には、念仏・念法・念僧・念戒・念施・念天のことばがあります。",
      "END": "六念の絵に暗い幕を重ね、中央に二行の結びのことばを示します。",
      "afterword": "この絵本の典拠と、原典を参照するための案内です。"
    },
    "imageDescriptions": {
      "../../docs/four-purities-six-recollections/assets/S01-corrected.png": "随法行の子猫と随信行のうさぎ。二つの小川が、須陀洹と涅槃へ続く本流に合わさります。絵の中には四つの学習用のことばがあります。",
      "../../docs/four-purities-six-recollections/assets/IMG_0395.jpeg": "舟に乗る子猫とうさぎ。四枚の木札に、善友に親しむ・正法を聞く・如理作意・教えに従って実践する、のことばがあります。",
      "../../docs/four-purities-six-recollections/assets/IMG_0396.jpeg": "左は、雲の玉座に座る転輪王と、その下の渦。右は、金色の守りの輪の中で本を読む、質素な服のうさぎです。",
      "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg": "遠くの仏像から光が差し、湖の小舟には子猫とうさぎが乗っています。",
      "../../docs/four-purities-six-recollections/assets/IMG_0399.jpeg": "本から光が広がり、子猫は遠くを眺め、うさぎは清らかな水を両手にすくい、舟で進みます。",
      "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG": "子猫とうさぎが、舟の上で手を合わせています。右上には鹿と象、そして田畑があります。",
      "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg": "望遠鏡を持つ子猫とうさぎが舟に乗り、白と金の光の輪が船体を守っています。",
      "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG": "六念の絵に暗い幕を重ね、中央に二行の結びのことばを示します。"
    },
    "endText": "これからは、どんな風雨の中でも、\nこの舟は、もう沈みません。",
    "sources": [
      {
        "uid": "sn55.1",
        "path": "html_text/jpn/pli/sutta/sn/sn55/sn55.1.html",
        "commit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "rawUrl": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn55/sn55.1.html",
        "sha256": "0d71ada70625f73baad737940bc1c920ca625236cbb55c62cac05258c46cdf8c",
        "gitBlobSha1": "06ba9691f844df9a417b26e7c8e1d4bbb740a3cc",
        "bytes": 5914,
        "cachedFile": "source-cache/sn55.1.html",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "provider": "SuttaCentral",
        "translator": "関西パーリ語実習会",
        "title": "55.1. 転輪王の経",
        "license": "CC BY-NC-ND 3.0",
        "footerVerbatimText": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
        "footerVerified": true,
        "quotePolicy": "Exact unmodified source excerpts; source punctuation, annotations and ellipses preserved.",
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "quoteIds": [
          "sn55-1-monarch",
          "sn55-1-buddha",
          "sn55-1-teaching",
          "sn55-1-sangha",
          "sn55-1-ethics"
        ]
      },
      {
        "uid": "sn55.5",
        "path": "html_text/jpn/pli/sutta/sn/sn55/sn55.5.html",
        "commit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "rawUrl": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn55/sn55.5.html",
        "sha256": "034a24908a7b40d9e15d9cd7725e7913335b76dbbae69f34931fd4ac72214510",
        "gitBlobSha1": "a6fe3407a74855f47c5778bcbbf826c0c036db64",
        "bytes": 4795,
        "cachedFile": "source-cache/sn55.5.html",
        "source": "https://suttacentral.net/sn55.5/jpn/kansai",
        "provider": "SuttaCentral",
        "translator": "関西パーリ語実習会",
        "title": "55.5. 第二のサーリプッタの経",
        "license": "CC BY-NC-ND 3.0",
        "footerVerbatimText": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
        "footerVerified": true,
        "quotePolicy": "Exact unmodified source excerpts; source punctuation, annotations and ellipses preserved.",
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "quoteIds": [
          "sa843-stream-factors"
        ]
      },
      {
        "uid": "sn25.10",
        "path": "html_text/jpn/pli/sutta/sn/sn25/sn25.10.html",
        "commit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "rawUrl": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn25/sn25.10.html",
        "sha256": "2c55be09f4164cb43011e355ea2e73f6f977ece1d7a7a285e8c796bf81ed272f",
        "gitBlobSha1": "871d827a8c67522b15364d8e6bb3caa7746a51da",
        "bytes": 4329,
        "cachedFile": "source-cache/sn25.10.html",
        "source": "https://suttacentral.net/sn25.10/jpn/kansai",
        "provider": "SuttaCentral",
        "translator": "関西パーリ語実習会",
        "title": "25.10. 範疇の経",
        "license": "CC BY-NC-ND 3.0",
        "footerVerbatimText": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
        "footerVerified": true,
        "quotePolicy": "Exact unmodified source excerpts; source punctuation, annotations and ellipses preserved.",
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "quoteIds": [
          "sa61-followers"
        ]
      },
      {
        "uid": "an5.108",
        "path": "html_text/jpn/pli/sutta/an/an5/an5.108.html",
        "commit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "rawUrl": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an5/an5.108.html",
        "sha256": "7d2cd8ba0c94ff2d09d8f5d6f5400d4b669f84a56d6e8be2f7f979c9f492443d",
        "gitBlobSha1": "47971fe594d1094688c2aa54397b7c3709800d23",
        "bytes": 2824,
        "cachedFile": "source-cache/an5.108.html",
        "source": "https://suttacentral.net/an5.108/jpn/kansai",
        "provider": "SuttaCentral",
        "translator": "関西パーリ語実習会",
        "title": "5.108. 〔もはや〕学ぶことなきものの経",
        "license": "CC BY-NC-ND 3.0",
        "footerVerbatimText": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
        "footerVerified": true,
        "quotePolicy": "Exact unmodified source excerpts; source punctuation, annotations and ellipses preserved.",
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "quoteIds": []
      },
      {
        "uid": "an6.10",
        "path": "html_text/jpn/pli/sutta/an/an6/an6.10.html",
        "commit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "rawUrl": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an6/an6.10.html",
        "sha256": "7b4ede537039ded6655b1e62f9ad9099ad419a2a998c466a167e3fb9069b854d",
        "gitBlobSha1": "4f3e294f590c08e20967305bfa73a9892c033e78",
        "bytes": 18025,
        "cachedFile": "source-cache/an6.10.html",
        "source": "https://suttacentral.net/an6.10/jpn/kansai",
        "provider": "SuttaCentral",
        "translator": "関西パーリ語実習会",
        "title": "6.10. マハー・ナーマの経",
        "license": "CC BY-NC-ND 3.0",
        "footerVerbatimText": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
        "footerVerified": true,
        "quotePolicy": "Exact unmodified source excerpts; source punctuation, annotations and ellipses preserved.",
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "quoteIds": []
      },
      {
        "uid": "sa554",
        "path": "html_text/lzh/sutta/sa/sa501-600/sa554.html",
        "commit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "rawUrl": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/lzh/sutta/sa/sa501-600/sa554.html",
        "sha256": "b5ceecd9204f5a56de591ac91ce1dfb134484b887c94268f93ec8d0948e40871",
        "gitBlobSha1": "8b9950a36ae4ed270806efd80a098f4e3125b165",
        "bytes": 6684,
        "cachedFile": "source-cache/sa554.html",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "provider": "東京大学SAT（閲覧先）／SuttaCentral掲載CBETA大正蔵本文（照合資料）",
        "translator": "求那跋陀羅",
        "title": "SA 554（五五四） 訶梨",
        "license": "古典漢訳本文（大正蔵・CBETA提供）",
        "footerVerbatimText": "This Chinese translation of the Saṁyuktāgama of the Sarvāstivāda (說一切有部) school was done by Guṇabhadra (求那跋陀羅) in the Song state (宋), dated to 435–443 CE. The text is from CBETA, which is based on the Taishō edition of the Chinese canon. Prepared for SuttaCentral by Bhikkhu Sujato.",
        "footerVerified": true,
        "quotePolicy": "Exact unmodified source excerpts; source punctuation, annotations and ellipses preserved.",
        "quoteIds": [
          "sa554-five-qualities",
          "sa554-six-recollections"
        ]
      },
      {
        "uid": "T02n0099",
        "repository": "https://github.com/cbeta-org/xml-p5",
        "commit": "7a838f655fbcc8232caccf9c155857e658452779",
        "path": "T/T02/T02n0099.xml",
        "rawUrl": "https://raw.githubusercontent.com/cbeta-org/xml-p5/7a838f655fbcc8232caccf9c155857e658452779/T/T02/T02n0099.xml",
        "cachedFile": "source-cache/T02n0099.xml",
        "sha256": "f3feac589d7714d819c78934b674e232a7a0bbe55d35dc4ea337487cb862019e",
        "bytes": 6350734,
        "provider": "CBETA（照合）／東京大学SAT大正新脩大蔵経（閲覧先）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "translator": "求那跋陀羅",
        "quotePolicy": "Exact Chinese canonical text; both quotes independently verified against pinned official CBETA Taisho XML. SAT online request blocked by CONNECT 403.",
        "quoteIds": [
          "sa554-five-qualities",
          "sa554-six-recollections"
        ]
      }
    ],
    "quotes": {
      "sa61-followers": {
        "id": "sa61-followers",
        "uid": "sn25.10",
        "segments": [
          {
            "paragraphIndex": 0,
            "start": 177,
            "end": 426,
            "text": "比丘たちよ、彼が、これらの法（性質）を、このように、信を置き、信念するなら、この者は、『信に従い行く者として、正しい〔道〕たることの決定に参入した者であり、正なる人士の境地に参入した者であり、凡夫の境地を超克した者であり、すなわち、行為を為して〔そののち〕、あるいは、地獄に〔再生し〕、あるいは、畜生の胎に〔再生し〕、あるいは、餓鬼の境域に再生することになる、その行為を為すことが不可能となり、さらに、すなわち、預流果を実証しないあいだ、それまでは、命を終えることが不可能となる』〔と〕説かれます。"
          },
          {
            "paragraphIndex": 1,
            "start": 0,
            "end": 268,
            "text": "比丘たちよ、彼に、まさに、これらの法（性質）が、このように、智慧によって、適量に納得があり受認されるなら、この者は、『法（教え）に従い行く者として、正しい〔道〕たることの決定に参入した者であり、正なる人士の境地に参入した者であり、凡夫の境地を超克した者であり、すなわち、行為を為して〔そののち〕、あるいは、地獄に〔再生し〕、あるいは、畜生の胎に〔再生し〕、あるいは、餓鬼の境域に再生することになる、その行為を為すことが不可能となり、さらに、すなわち、預流果を実証しないあいだ、それまでは、命を終えることが不可能となる』〔と〕説かれます。"
          }
        ],
        "body": "比丘たちよ、彼が、これらの法（性質）を、このように、信を置き、信念するなら、この者は、『信に従い行く者として、正しい〔道〕たることの決定に参入した者であり、正なる人士の境地に参入した者であり、凡夫の境地を超克した者であり、すなわち、行為を為して〔そののち〕、あるいは、地獄に〔再生し〕、あるいは、畜生の胎に〔再生し〕、あるいは、餓鬼の境域に再生することになる、その行為を為すことが不可能となり、さらに、すなわち、預流果を実証しないあいだ、それまでは、命を終えることが不可能となる』〔と〕説かれます。\n比丘たちよ、彼に、まさに、これらの法（性質）が、このように、智慧によって、適量に納得があり受認されるなら、この者は、『法（教え）に従い行く者として、正しい〔道〕たることの決定に参入した者であり、正なる人士の境地に参入した者であり、凡夫の境地を超克した者であり、すなわち、行為を為して〔そののち〕、あるいは、地獄に〔再生し〕、あるいは、畜生の胎に〔再生し〕、あるいは、餓鬼の境域に再生することになる、その行為を為すことが不可能となり、さらに、すなわち、預流果を実証しないあいだ、それまでは、命を終えることが不可能となる』〔と〕説かれます。",
        "sourceLabel": "相応部25.10（範疇の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第61経と対照（関連教説・同一本文ではない））",
        "source": "https://suttacentral.net/sn25.10/jpn/kansai",
        "relation": "related",
        "originalReference": "漢訳『雑阿含経』第61経",
        "verbatim": true,
        "sha256": "cb6488a21f21ac370103af7a2aeeb5ea3e331cf45b75a3ff49e2ac464b722d2f",
        "sourceSha256": "2c55be09f4164cb43011e355ea2e73f6f977ece1d7a7a285e8c796bf81ed272f",
        "note": "SA61の直接の平行経としては断定しません。SN25.10は五蘊の無常と随信行・随法行を述べる関連経です。両者を預流果以前の者として述べ、果を得る前の不死を説きます。絵本のたとえと原典の厳密な区別は経文で確認してください。",
        "formatting": "Source characters unchanged; paragraph separators join only exact excerpts. No ruby inside canonical text."
      },
      "sa843-stream-factors": {
        "id": "sa843-stream-factors",
        "uid": "sn55.5",
        "segments": [
          {
            "paragraphIndex": 0,
            "start": 295,
            "end": 428,
            "text": "「サーリプッタよ、善きかな、善きかな。サーリプッタよ、まさに、正なる人士に慣れ親しむことは、預流の支分であり、正なる法（教え）を聞くことは、預流の支分であり、根源のままに意を為すことは、預流の支分であり、法（教え）を法（教え）のままに実践することは、預流の支分です。"
          },
          {
            "paragraphIndex": 1,
            "start": 69,
            "end": 235,
            "text": "「尊き方よ、まさに、まさしく、この、聖なる八つの支分ある道（八正道・八聖道）は、流れです。それは、すなわち、この、正しい見解（正見）であり、正しい思惟（正思惟）であり、正しい言葉（正語）であり、正しい行業（正業）であり、正しい生き方（正命）であり、正しい努力（正精進）であり、正しい気づき（正念）であり、正しい禅定（正定）です」と。"
          }
        ],
        "body": "「サーリプッタよ、善きかな、善きかな。サーリプッタよ、まさに、正なる人士に慣れ親しむことは、預流の支分であり、正なる法（教え）を聞くことは、預流の支分であり、根源のままに意を為すことは、預流の支分であり、法（教え）を法（教え）のままに実践することは、預流の支分です。\n「尊き方よ、まさに、まさしく、この、聖なる八つの支分ある道（八正道・八聖道）は、流れです。それは、すなわち、この、正しい見解（正見）であり、正しい思惟（正思惟）であり、正しい言葉（正語）であり、正しい行業（正業）であり、正しい生き方（正命）であり、正しい努力（正精進）であり、正しい気づき（正念）であり、正しい禅定（正定）です」と。",
        "sourceLabel": "相応部55.5（第二のサーリプッタの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第843経対応）",
        "source": "https://suttacentral.net/sn55.5/jpn/kansai",
        "relation": "parallel",
        "originalReference": "漢訳『雑阿含経』第843経",
        "verbatim": true,
        "sha256": "ef583de33983704f402c47fdf95e117807c1f527822c0e5418e1bcf253e8e2d3",
        "sourceSha256": "034a24908a7b40d9e15d9cd7725e7913335b76dbbae69f34931fd4ac72214510",
        "note": "公式new_parallels.jsonにSA843とSN55.5のfull対応があります。SN55.5の第三問は八正道を備えた預流者とし、漢訳の四不壊浄の列挙とは同文ではありません。",
        "formatting": "Source characters unchanged; paragraph separators join only exact excerpts. No ruby inside canonical text."
      },
      "sn55-1-monarch": {
        "id": "sn55-1-monarch",
        "uid": "sn55.1",
        "segments": [
          {
            "paragraphIndex": 0,
            "start": 41,
            "end": 497,
            "text": "「比丘たちよ、たとえ、何であれ、転輪王が、四つの洲の権力者にして君主たる王権を為して、身体の破壊ののち、死後において、善き境遇（善趣）に、天上の世に、三十三天〔の神々〕たちの同類として再生し、彼が、そこにおいて、〔天の〕ナンダナ林において、仙女たちの群れに取り囲まれ、かつまた、天の五つの欲望の属性（五妙欲）を供与され、保有する者と成り、〔それらを〕楽しむも、彼が、四つの法（性質）を具備していないなら、そこで、まさに、彼は、まさしく、地獄から完全に解き放たれず、畜生の胎から完全に解き放たれず、餓鬼の境域から完全に解き放たれず、悪所と悪趣と堕所から完全に解き放たれていないのです。比丘たちよ、たとえ、何であれ、聖なる弟子が、〔施しの〕握り飯によって〔身を〕保ち行き、かつまた、諸々のぼろ布を〔身に〕付けるも、彼が、四つの法（性質）を具備しているなら、そこで、まさに、彼は、地獄から完全に解き放たれ、畜生の胎から完全に解き放たれ、餓鬼の境域から完全に解き放たれ、悪所と悪趣と堕所から完全に解き放たれているのです。"
          }
        ],
        "body": "「比丘たちよ、たとえ、何であれ、転輪王が、四つの洲の権力者にして君主たる王権を為して、身体の破壊ののち、死後において、善き境遇（善趣）に、天上の世に、三十三天〔の神々〕たちの同類として再生し、彼が、そこにおいて、〔天の〕ナンダナ林において、仙女たちの群れに取り囲まれ、かつまた、天の五つの欲望の属性（五妙欲）を供与され、保有する者と成り、〔それらを〕楽しむも、彼が、四つの法（性質）を具備していないなら、そこで、まさに、彼は、まさしく、地獄から完全に解き放たれず、畜生の胎から完全に解き放たれず、餓鬼の境域から完全に解き放たれず、悪所と悪趣と堕所から完全に解き放たれていないのです。比丘たちよ、たとえ、何であれ、聖なる弟子が、〔施しの〕握り飯によって〔身を〕保ち行き、かつまた、諸々のぼろ布を〔身に〕付けるも、彼が、四つの法（性質）を具備しているなら、そこで、まさに、彼は、地獄から完全に解き放たれ、畜生の胎から完全に解き放たれ、餓鬼の境域から完全に解き放たれ、悪所と悪趣と堕所から完全に解き放たれているのです。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "relation": "same",
        "originalReference": "同一のパーリ原典SN55.1",
        "verbatim": true,
        "sha256": "4c9f62186445c91baf554ace1c1fc0b4a6cc3f8e00ff41501f69d70c76ca1853",
        "sourceSha256": "0d71ada70625f73baad737940bc1c920ca625236cbb55c62cac05258c46cdf8c",
        "note": "繁体字の原版は出典名のみを示す場面です。この日本語版では、同じ典拠SN55.1の転輪王と質素な弟子の比較を、関西パーリ語実習会訳から逐字で補っています。繁体字原版は変更しません。",
        "formatting": "Source characters unchanged; paragraph separators join only exact excerpts. No ruby inside canonical text."
      },
      "sn55-1-buddha": {
        "id": "sn55-1-buddha",
        "uid": "sn55.1",
        "segments": [
          {
            "paragraphIndex": 1,
            "start": 20,
            "end": 194,
            "text": "比丘たちよ、ここに、聖なる弟子が、覚者にたいする確固たる清信を具備した者として〔世に〕有ります。『かくのごとくもまた、彼は、世尊は、阿羅漢であり、正等覚者であり、明知と行ないの成就者であり、善き至達者であり、世〔の一切〕を知る者であり、無上なる者であり、調御されるべき人の馭者であり、天〔の神々〕と人間たちの教師であり、覚者であり、世尊である』と。"
          }
        ],
        "body": "比丘たちよ、ここに、聖なる弟子が、覚者にたいする確固たる清信を具備した者として〔世に〕有ります。『かくのごとくもまた、彼は、世尊は、阿羅漢であり、正等覚者であり、明知と行ないの成就者であり、善き至達者であり、世〔の一切〕を知る者であり、無上なる者であり、調御されるべき人の馭者であり、天〔の神々〕と人間たちの教師であり、覚者であり、世尊である』と。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "relation": "same",
        "originalReference": "同一のパーリ原典SN55.1",
        "verbatim": true,
        "sha256": "71ec45111177fe86de74c0738bc8902a0283f93dc8cb8d28c8208163063a8cfc",
        "sourceSha256": "0d71ada70625f73baad737940bc1c920ca625236cbb55c62cac05258c46cdf8c",
        "note": "",
        "formatting": "Source characters unchanged; paragraph separators join only exact excerpts. No ruby inside canonical text."
      },
      "sn55-1-teaching": {
        "id": "sn55-1-teaching",
        "uid": "sn55.1",
        "segments": [
          {
            "paragraphIndex": 1,
            "start": 194,
            "end": 329,
            "text": "法（教え）にたいする確固たる清信を具備した者として〔世に〕有ります。『法（教え）は、世尊によって見事に告げ知らされたものであり、現に見られるものであり、時を要さないものであり、来て見るものであり、導くものであり、識者たちによって各自それぞれに知られるべきものである』と。"
          }
        ],
        "body": "法（教え）にたいする確固たる清信を具備した者として〔世に〕有ります。『法（教え）は、世尊によって見事に告げ知らされたものであり、現に見られるものであり、時を要さないものであり、来て見るものであり、導くものであり、識者たちによって各自それぞれに知られるべきものである』と。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "relation": "same",
        "originalReference": "同一のパーリ原典SN55.1",
        "verbatim": true,
        "sha256": "97c1eeccf08080f41c94ed6a81492ad18f5e6f7367dad25daa11ec5d93c9928f",
        "sourceSha256": "0d71ada70625f73baad737940bc1c920ca625236cbb55c62cac05258c46cdf8c",
        "note": "",
        "formatting": "Source characters unchanged; paragraph separators join only exact excerpts. No ruby inside canonical text."
      },
      "sn55-1-sangha": {
        "id": "sn55-1-sangha",
        "uid": "sn55.1",
        "segments": [
          {
            "paragraphIndex": 1,
            "start": 329,
            "end": 663,
            "text": "僧団にたいする確固たる清信を具備した者として〔世に〕有ります。『世尊の弟子の僧団は、善き実践者であり、世尊の弟子の僧団は、真っすぐな実践者であり、世尊の弟子の僧団は、正理の実践者であり、世尊の弟子の僧団は、適正の実践者であり、すなわち、この、四つの人士の組（四双：預流・一来・不還・阿羅漢の各々における道にある者と果にある者の計四組）にして、八者の人士たる人（八輩：預流・一来・不還・阿羅漢の各々における道にある者と果にある者の計八人）であり、〔まさに〕この、世尊の弟子の僧団は、〔供物を〕捧げられるべき者であり、〔供物を〕贈られるべき者であり、〔供物を〕施与されるべき者であり、合掌を為されるべき者であり、世〔の人々〕にとって、無上なる功徳の田畑（福田）である』と。"
          }
        ],
        "body": "僧団にたいする確固たる清信を具備した者として〔世に〕有ります。『世尊の弟子の僧団は、善き実践者であり、世尊の弟子の僧団は、真っすぐな実践者であり、世尊の弟子の僧団は、正理の実践者であり、世尊の弟子の僧団は、適正の実践者であり、すなわち、この、四つの人士の組（四双：預流・一来・不還・阿羅漢の各々における道にある者と果にある者の計四組）にして、八者の人士たる人（八輩：預流・一来・不還・阿羅漢の各々における道にある者と果にある者の計八人）であり、〔まさに〕この、世尊の弟子の僧団は、〔供物を〕捧げられるべき者であり、〔供物を〕贈られるべき者であり、〔供物を〕施与されるべき者であり、合掌を為されるべき者であり、世〔の人々〕にとって、無上なる功徳の田畑（福田）である』と。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "relation": "same",
        "originalReference": "同一のパーリ原典SN55.1",
        "verbatim": true,
        "sha256": "779c0f33dab6c2a0f2b2488b742e14311305e5661f19e363587c20a590acfd02",
        "sourceSha256": "0d71ada70625f73baad737940bc1c920ca625236cbb55c62cac05258c46cdf8c",
        "note": "",
        "formatting": "Source characters unchanged; paragraph separators join only exact excerpts. No ruby inside canonical text."
      },
      "sa554-five-qualities": {
        "id": "sa554-five-qualities",
        "uid": "sa554",
        "segments": [
          {
            "paragraphIndex": 8,
            "start": 180,
            "end": 216,
            "text": "具足戒、定、慧、解脫、解脫知見，供養、恭敬、尊重之處，堪為世間無上福田。"
          }
        ],
        "body": "具足戒、定、慧、解脫、解脫知見，供養、恭敬、尊重之處，堪為世間無上福田。",
        "sourceLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145b20–22／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "relation": "Chinese-canonical",
        "originalReference": "『雑阿含経』第554経",
        "verbatim": true,
        "sha256": "b132f5520b72826b849f9d96c72c76bff35cf11c4bda595da4bea5fb589f82f0",
        "sourceSha256": "b5ceecd9204f5a56de591ac91ce1dfb134484b887c94268f93ec8d0948e40871",
        "note": "漢訳の当該文を漢文原典として引用します。対応する独立したパーリ平行経は確認していません。AN5.108は五分の徳と福田を述べる関連教説であり、同一本文ではありません。",
        "formatting": "Source characters unchanged; paragraph separators join only exact excerpts. No ruby inside canonical text.",
        "independentCBETASha256": "f3feac589d7714d819c78934b674e232a7a0bbe55d35dc4ea337487cb862019e",
        "independentCBETAVerbatim": true
      },
      "sn55-1-ethics": {
        "id": "sn55-1-ethics",
        "uid": "sn55.1",
        "segments": [
          {
            "paragraphIndex": 1,
            "start": 663,
            "end": 759,
            "text": "聖者たちに愛される諸戒を具備した者として〔世に〕有ります⸺破断ならず、切断ならず、斑紋ならず、雑色ならず、〔渇愛から〕自由で、識者たちに賞賛され、偏執されず、禅定を等しく転起させる〔諸戒〕を。"
          }
        ],
        "body": "聖者たちに愛される諸戒を具備した者として〔世に〕有ります⸺破断ならず、切断ならず、斑紋ならず、雑色ならず、〔渇愛から〕自由で、識者たちに賞賛され、偏執されず、禅定を等しく転起させる〔諸戒〕を。",
        "sourceLabel": "相応部55.1（転輪王の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／同一のパーリ原典SN55.1の引用）",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai",
        "relation": "same",
        "originalReference": "同一のパーリ原典SN55.1",
        "verbatim": true,
        "sha256": "53694549cc033271fd0a740d6099ab0b36e93446b442cc401b2a8661a5fc70fb",
        "sourceSha256": "0d71ada70625f73baad737940bc1c920ca625236cbb55c62cac05258c46cdf8c",
        "note": "",
        "formatting": "Source characters unchanged; paragraph separators join only exact excerpts. No ruby inside canonical text."
      },
      "sa554-six-recollections": {
        "id": "sa554-six-recollections",
        "uid": "sa554",
        "segments": [
          {
            "paragraphIndex": 9,
            "start": 12,
            "end": 55,
            "text": "世尊說依四不壞淨，增六念處，我悉成就，我當修習念佛功德，念法、念僧、念戒、念施、念天。"
          }
        ],
        "body": "世尊說依四不壞淨，增六念處，我悉成就，我當修習念佛功德，念法、念僧、念戒、念施、念天。",
        "sourceLabel": "『雑阿含経』第554経（漢文原典・求那跋陀羅訳／大正蔵 T02n0099_p0145c02–04／東京大学SAT・SuttaCentral掲載CBETA本文照合）",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "relation": "Chinese-canonical",
        "originalReference": "『雑阿含経』第554経",
        "verbatim": true,
        "sha256": "cc50566d64099cbaddbc328ced32c5b4db8ebb771558c9706b00bed7ae5c9f6a",
        "sourceSha256": "b5ceecd9204f5a56de591ac91ce1dfb134484b887c94268f93ec8d0948e40871",
        "note": "病に苦しむ訶梨聚落主長者の場面は漢訳SA554の本文です。AN6.10はマハー・ナーマへの六随念の教説で、同じ病人の物語ではありません。",
        "formatting": "Source characters unchanged; paragraph separators join only exact excerpts. No ruby inside canonical text.",
        "independentCBETASha256": "f3feac589d7714d819c78934b674e232a7a0bbe55d35dc4ea337487cb862019e",
        "independentCBETAVerbatim": true
      }
    },
    "notes": [
      "物語の日本語は絵本の翻訳です。経文欄は関西パーリ語実習会訳の逐字引用、または「漢文原典」と明示した大正蔵の原文です。たとえや会話と、原典の逐字引用を区別します。",
      "関西訳はSuttaCentral公式sc-dataの固定コミットから取得しました。句読点、括弧、訳注、略記は原文のままです。各引用に訳者・提供元・CC BY-NC-ND 3.0を表示します。",
      "SA843とSN55.5は公式資料で平行経と確認できます。SA61とSN25.10、SA554とAN5.108・AN6.10については、直接の平行経と断定しません。",
      "随信行・随法行について、経文は預流果の実証以前と、その前に命を終えないことを述べます。絵本の「中間不死」は、身体が永遠に死なないという意味ではありません。",
      "SA554の二箇所は漢文原典を保持しました。日本語の経文として創作せず、大正蔵の位置とSATへの閲覧先を明記しています。本文は固定sc-dataに掲載されたCBETA大正蔵本文と、別途取得したCBETA公式XMLの固定コミットとの双方で逐字照合しました。",
      "SATへの接続はプロキシのCONNECT 403で失敗しました。SATの本文をオンライン閲覧できたとは主張しません。SuttaCentralの公開ウェブ画面と固定データ倉庫の照合も区別しています。",
      "ふりがなは絵の中の学習用語にのみ付け、経文には付け加えていません。原本に般若心経の場面はないため、この版にも追加していません。"
    ],
    "editorialLinks": [
      {
        "text": "SuttaCentralの関西パーリ語実習会訳",
        "source": "https://suttacentral.net/sn55.1/jpn/kansai"
      },
      {
        "text": "東京大学SAT大正新脩大蔵経",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/"
      }
    ]
  }
};
  const ART_LAYOUT = {
  "schema": 1,
  "bookId": "four-purities-six-recollections",
  "coordinateBasis": "Original-aspect centered artwork frame; positions and boxes from decoded final JPEG measurements.",
  "candidateStatus": "2026-12-12 selected tone/character/bank PNGs: actual physical sign interiors and critical features rebound; current browser preflight pending. Original central registrations, text, typography, page model and prior art retained.",
  "inscriptions": [
    {
      "id": "dharma-follower",
      "scene": "S01",
      "kind": "sign",
      "labelKey": "隨法行",
      "originalText": "隨法行",
      "left": 39.48450907727263,
      "top": 21.52777777777778,
      "width": 15.863664438709108,
      "size": 2.5,
      "sizes": {
        "zh-Hant": 2.6,
        "zh-Hans": 2.6,
        "en": 1.8,
        "ja": 2.8
      },
      "safeBox": [
        31.552676857918073,
        15.74074074074074,
        47.41634129662718,
        27.314814814814813
      ],
      "blankBox": [
        31.552676857918073,
        15.74074074074074,
        47.41634129662718,
        27.314814814814813
      ],
      "labelCenter": [
        39.48450907727263,
        21.52777777777778
      ],
      "sourceCoordinateBasis": "actual original-aspect central frame, percentages",
      "text": {
        "zh-Hant": {
          "text": "Dharma-follower\n隨法行",
          "html": "<span class=\"art-inscription-detail\">Dharma-follower</span><span class=\"art-inscription-head\">隨法行</span>"
        },
        "zh-Hans": {
          "text": "Dharma-follower\n随法行",
          "html": "<span class=\"art-inscription-detail\">Dharma-follower</span><span class=\"art-inscription-head\">随法行</span>"
        },
        "en": "Follower of teachings",
        "ja": {
          "text": "随法行",
          "html": "<ruby>随法行<rt>ずいほうぎょう</rt></ruby>"
        }
      },
      "languages": {
        "zh-Hant": {
          "portrait": {
            "detailTrackingEm": -0.015
          },
          "shortLandscape": {
            "detailTrackingEm": -0.015
          }
        },
        "zh-Hans": {
          "portrait": {
            "detailTrackingEm": -0.015
          },
          "shortLandscape": {
            "detailTrackingEm": -0.015
          }
        }
      }
    },
    {
      "id": "faith-follower",
      "scene": "S01",
      "kind": "sign",
      "labelKey": "隨信行",
      "originalText": "隨信行",
      "left": 38.29602607372113,
      "top": 69.9074074074074,
      "width": 14.520161912955245,
      "size": 2.5,
      "sizes": {
        "zh-Hant": 2.6,
        "zh-Hans": 2.6,
        "en": 1.9,
        "ja": 2.8
      },
      "safeBox": [
        31.035945117243507,
        64.9074074074074,
        45.55610703019875,
        74.9074074074074
      ],
      "blankBox": [
        31.035945117243507,
        64.9074074074074,
        45.55610703019875,
        74.9074074074074
      ],
      "labelCenter": [
        38.29602607372113,
        69.9074074074074
      ],
      "sourceCoordinateBasis": "actual original-aspect central frame, percentages",
      "text": {
        "zh-Hant": {
          "text": "Faith-follower\n隨信行",
          "html": "<span class=\"art-inscription-detail\">Faith-follower</span><span class=\"art-inscription-head\">隨信行</span>"
        },
        "zh-Hans": {
          "text": "Faith-follower\n随信行",
          "html": "<span class=\"art-inscription-detail\">Faith-follower</span><span class=\"art-inscription-head\">随信行</span>"
        },
        "en": "Follower by faith",
        "ja": {
          "text": "随信行",
          "html": "<ruby>随信行<rt>ずいしんぎょう</rt></ruby>"
        }
      },
      "languages": {
        "zh-Hant": {
          "portrait": {
            "left": 38.096026
          },
          "shortLandscape": {
            "pictureAnchored": true
          }
        },
        "zh-Hans": {
          "portrait": {
            "left": 38.096026
          },
          "shortLandscape": {
            "pictureAnchored": true
          }
        }
      }
    },
    {
      "id": "stream-entry",
      "scene": "S01",
      "kind": "sign",
      "labelKey": "須陀洹",
      "originalText": "須陀洹",
      "left": 59.99875918205281,
      "top": 25.648148148148145,
      "width": 14.313469216685426,
      "size": 2.5,
      "sizes": {
        "zh-Hant": 2.6,
        "zh-Hans": 2.6,
        "en": 2.2,
        "ja": 2.8
      },
      "safeBox": [
        52.8420245737101,
        20.833333333333332,
        67.15549379039552,
        30.462962962962962
      ],
      "blankBox": [
        52.8420245737101,
        20.833333333333332,
        67.15549379039552,
        30.462962962962962
      ],
      "labelCenter": [
        59.99875918205281,
        25.648148148148145
      ],
      "sourceCoordinateBasis": "actual original-aspect central frame, percentages",
      "text": {
        "zh-Hant": {
          "text": "Stream-entry\n須陀洹",
          "html": "<span class=\"art-inscription-detail\">Stream-entry</span><span class=\"art-inscription-head\">須陀洹</span>"
        },
        "zh-Hans": {
          "text": "Stream-entry\n须陀洹",
          "html": "<span class=\"art-inscription-detail\">Stream-entry</span><span class=\"art-inscription-head\">须陀洹</span>"
        },
        "en": "Stream-entry",
        "ja": {
          "text": "須陀洹",
          "html": "<ruby>須陀洹<rt>しゅだおん</rt></ruby>"
        }
      }
    },
    {
      "id": "nirvana",
      "scene": "S01",
      "kind": "sign",
      "labelKey": "涅槃",
      "originalText": "涅槃",
      "left": 86.5587706527254,
      "top": 38.84259259259259,
      "width": 17.62055235700261,
      "size": 2.5,
      "sizes": {
        "zh-Hant": 2.6,
        "zh-Hans": 2.6,
        "en": 2.0,
        "ja": 3.0
      },
      "safeBox": [
        77.74849447422409,
        33.61111111111111,
        95.3690468312267,
        44.07407407407407
      ],
      "blankBox": [
        77.74849447422409,
        33.61111111111111,
        95.3690468312267,
        44.07407407407407
      ],
      "labelCenter": [
        86.5587706527254,
        38.84259259259259
      ],
      "sourceCoordinateBasis": "actual original-aspect central frame, percentages",
      "text": {
        "zh-Hant": {
          "text": "Nirvana / Cessation\n涅槃",
          "html": "<span class=\"art-inscription-detail\">Nirvana / Cessation</span><span class=\"art-inscription-head\">涅槃</span>"
        },
        "zh-Hans": {
          "text": "Nirvana / Cessation\n涅槃",
          "html": "<span class=\"art-inscription-detail\">Nirvana / Cessation</span><span class=\"art-inscription-head\">涅槃</span>"
        },
        "en": "Nirvana / Cessation",
        "ja": {
          "text": "涅槃",
          "html": "<ruby>涅槃<rt>ねはん</rt></ruby>"
        }
      }
    },
    {
      "id": "associate-good-friends",
      "scene": "S02",
      "kind": "sign",
      "labelKey": "親近善友",
      "originalText": "親近善友",
      "left": 11.679587,
      "top": 23.888889,
      "width": 18.552972,
      "size": 2.8,
      "sizes": {
        "zh-Hant": 2.8,
        "zh-Hans": 2.8,
        "en": 1.8,
        "ja": 2.0
      },
      "safeBox": [
        2.403101,
        19.074074,
        20.956072,
        28.703704
      ],
      "blankBox": [
        2.403101,
        19.074074,
        20.956072,
        28.703704
      ],
      "labelCenter": [
        11.679587,
        23.888889
      ],
      "sourceCoordinateBasis": "actual original-aspect central frame, percentages",
      "text": {
        "zh-Hant": "親近善友",
        "zh-Hans": "亲近善友",
        "en": "Associate with good friends",
        "ja": {
          "text": "善友に親しむ",
          "html": "<ruby>善友<rt>ぜんゆう</rt></ruby>に<ruby>親しむ<rt>したしむ</rt></ruby>"
        }
      },
      "languages": {
        "en": {
          "top": 24.088889
        }
      }
    },
    {
      "id": "hear-true-teaching",
      "scene": "S02",
      "kind": "sign",
      "labelKey": "聽聞正法",
      "originalText": "聽聞正法",
      "left": 9.121447,
      "top": 71.666667,
      "width": 20.361757,
      "size": 2.8,
      "sizes": {
        "zh-Hant": 2.8,
        "zh-Hans": 2.8,
        "en": 1.8,
        "ja": 2.3
      },
      "safeBox": [
        -1.059432,
        66.666667,
        19.302326,
        76.666667
      ],
      "blankBox": [
        -1.059432,
        66.666667,
        19.302326,
        76.666667
      ],
      "labelCenter": [
        9.121447,
        71.666667
      ],
      "sourceCoordinateBasis": "actual original-aspect central frame, percentages",
      "text": {
        "zh-Hant": "聽聞正法",
        "zh-Hans": "听闻正法",
        "en": "Listen to the true teaching",
        "ja": {
          "text": "正法を聞く",
          "html": "<ruby>正法<rt>しょうぼう</rt></ruby>を<ruby>聞く<rt>きく</rt></ruby>"
        }
      },
      "languages": {
        "en": {
          "opticalCenter": true,
          "shortLandscape": {
            "pictureAnchored": true
          }
        },
        "zh-Hant": {
          "shortLandscape": {
            "pictureAnchored": true
          }
        },
        "zh-Hans": {
          "shortLandscape": {
            "pictureAnchored": true
          }
        },
        "ja": {
          "shortLandscape": {
            "pictureAnchored": true
          }
        }
      }
    },
    {
      "id": "careful-attention",
      "scene": "S02",
      "kind": "sign",
      "labelKey": "內正思惟",
      "originalText": "內正思惟",
      "left": 56.149871,
      "top": 26.712963,
      "width": 19.018088,
      "size": 2.8,
      "sizes": {
        "zh-Hant": 2.8,
        "zh-Hans": 2.8,
        "en": 1.8,
        "ja": 2.5
      },
      "safeBox": [
        46.640827,
        21.481481,
        65.658915,
        31.944444
      ],
      "blankBox": [
        46.640827,
        21.481481,
        65.658915,
        31.944444
      ],
      "labelCenter": [
        56.149871,
        26.712963
      ],
      "sourceCoordinateBasis": "actual original-aspect central frame, percentages",
      "text": {
        "zh-Hant": "內正思惟",
        "zh-Hans": "内正思惟",
        "en": "Rational application of mind",
        "ja": {
          "text": "如理作意",
          "html": "<ruby>如理作意<rt>にょりさい</rt></ruby>"
        }
      },
      "languages": {
        "en": {
          "opticalCenter": true
        },
        "ja": {
          "top": 27.112963
        }
      }
    },
    {
      "id": "practice-in-accordance",
      "scene": "S02",
      "kind": "sign",
      "labelKey": "法次法向",
      "originalText": "法次法向",
      "left": 93.307494,
      "top": 56.25,
      "width": 16.744186,
      "size": 2.8,
      "sizes": {
        "zh-Hant": 2.8,
        "zh-Hans": 2.8,
        "en": 1.8,
        "ja": 2.0
      },
      "safeBox": [
        84.935401,
        49.444444,
        101.679587,
        63.055556
      ],
      "blankBox": [
        84.935401,
        49.444444,
        101.679587,
        63.055556
      ],
      "labelCenter": [
        93.307494,
        56.25
      ],
      "sourceCoordinateBasis": "actual original-aspect central frame, percentages",
      "text": {
        "zh-Hant": "法次法向",
        "zh-Hans": "法次法向",
        "en": "Practice in line with the teaching",
        "ja": {
          "text": "教えに従って実践する",
          "html": "<ruby>教え<rt>おしえ</rt></ruby>に<ruby>従って<rt>したがって</rt></ruby><ruby>実践する<rt>じっせんする</rt></ruby>"
        }
      },
      "languages": {
        "ja": {
          "shortLandscape": {
            "pictureAnchored": true
          }
        },
        "en": {
          "width": 13.157136
        }
      }
    },
    {
      "id": "recollection-dhamma",
      "scene": "S08",
      "kind": "sign",
      "labelKey": "念法",
      "originalText": "念法",
      "left": 21.821337,
      "top": 41.574074,
      "width": 17.372533,
      "size": 2.55,
      "sizes": {
        "zh-Hant": 2.55,
        "zh-Hans": 2.55,
        "en": 1.8,
        "ja": 2.2
      },
      "safeBox": [
        13.13507,
        37.87037,
        30.507604,
        45.277778
      ],
      "blankBox": [
        13.13507,
        37.87037,
        30.507604,
        45.277778
      ],
      "labelCenter": [
        21.821337,
        41.574074
      ],
      "sourceCoordinateBasis": "actual original-aspect central frame, percentages",
      "text": {
        "zh-Hant": "念法",
        "zh-Hans": "念法",
        "en": "Recollect the teaching",
        "ja": {
          "text": "念法",
          "html": "<ruby>念法<rt>ねんぽう</rt></ruby>"
        }
      },
      "languages": {
        "ja": {
          "top": 41.974074
        },
        "en": {
          "top": 41.774074
        }
      }
    },
    {
      "id": "recollection-devas",
      "scene": "S08",
      "kind": "sign",
      "labelKey": "念天",
      "originalText": "念天",
      "left": 64.192739,
      "top": 21.435185,
      "width": 14.218591,
      "size": 2.55,
      "sizes": {
        "zh-Hant": 2.55,
        "zh-Hans": 2.55,
        "en": 1.8,
        "ja": 2.2
      },
      "safeBox": [
        57.083444,
        17.962963,
        71.302035,
        24.907407
      ],
      "blankBox": [
        57.083444,
        17.962963,
        71.302035,
        24.907407
      ],
      "labelCenter": [
        64.192739,
        21.435185
      ],
      "sourceCoordinateBasis": "actual original-aspect central frame, percentages",
      "text": {
        "zh-Hant": "念天",
        "zh-Hans": "念天",
        "en": "Recollect the deities",
        "ja": {
          "text": "念天",
          "html": "<ruby>念天<rt>ねんてん</rt></ruby>"
        }
      },
      "languages": {
        "ja": {
          "top": 21.835185
        },
        "en": {
          "top": 21.635185
        }
      }
    },
    {
      "id": "recollection-sangha",
      "scene": "S08",
      "kind": "sign",
      "labelKey": "念僧",
      "originalText": "念僧",
      "left": 81.125789,
      "top": 49.259259,
      "width": 17.579349,
      "size": 2.55,
      "sizes": {
        "zh-Hant": 2.55,
        "zh-Hans": 2.55,
        "en": 1.8,
        "ja": 2.2
      },
      "safeBox": [
        72.336114,
        45.555556,
        89.915464,
        52.962963
      ],
      "blankBox": [
        72.336114,
        45.555556,
        89.915464,
        52.962963
      ],
      "labelCenter": [
        81.125789,
        49.259259
      ],
      "sourceCoordinateBasis": "actual original-aspect central frame, percentages",
      "text": {
        "zh-Hant": "念僧",
        "zh-Hans": "念僧",
        "en": "Recollect the Saṅgha",
        "ja": {
          "text": "念僧",
          "html": "<ruby>念僧<rt>ねんそう</rt></ruby>"
        }
      },
      "languages": {
        "ja": {
          "top": 49.659259
        },
        "en": {
          "top": 49.459259
        }
      }
    },
    {
      "id": "recollection-buddha",
      "scene": "S08",
      "kind": "sign",
      "labelKey": "念佛",
      "originalText": "念佛",
      "left": 49.405404,
      "top": 47.083333,
      "width": 22.181003,
      "size": 2.55,
      "sizes": {
        "zh-Hant": 2.55,
        "zh-Hans": 2.55,
        "en": 1.8,
        "ja": 2.2
      },
      "safeBox": [
        38.314903,
        43.796296,
        60.495906,
        50.37037
      ],
      "blankBox": [
        38.314903,
        43.796296,
        60.495906,
        50.37037
      ],
      "labelCenter": [
        49.405404,
        47.083333
      ],
      "sourceCoordinateBasis": "actual original-aspect central frame, percentages",
      "text": {
        "zh-Hant": "念佛",
        "zh-Hans": "念佛",
        "en": "Recollect the Buddha",
        "ja": {
          "text": "念仏",
          "html": "<ruby>念仏<rt>ねんぶつ</rt></ruby>"
        }
      },
      "languages": {
        "ja": {
          "top": 47.483333
        },
        "en": {
          "top": 47.283333
        }
      }
    },
    {
      "id": "recollection-generosity",
      "scene": "S08",
      "kind": "sign",
      "labelKey": "念施",
      "originalText": "念施",
      "left": 50.077556,
      "top": 70.787037,
      "width": 13.081104,
      "size": 2.55,
      "sizes": {
        "zh-Hant": 2.55,
        "zh-Hans": 2.55,
        "en": 1.8,
        "ja": 2.2
      },
      "safeBox": [
        43.537004,
        67.407407,
        56.618108,
        74.166667
      ],
      "blankBox": [
        43.537004,
        67.407407,
        56.618108,
        74.166667
      ],
      "labelCenter": [
        50.077556,
        70.787037
      ],
      "sourceCoordinateBasis": "actual original-aspect central frame, percentages",
      "text": {
        "zh-Hant": "念施",
        "zh-Hans": "念施",
        "en": "Recollect generosity",
        "ja": {
          "text": "念施",
          "html": "<ruby>念施<rt>ねんせ</rt></ruby>"
        }
      },
      "languages": {
        "ja": {
          "top": 71.287037,
          "shortLandscape": {
            "pictureAnchored": true
          }
        }
      }
    },
    {
      "id": "recollection-ethics",
      "scene": "S08",
      "kind": "sign",
      "labelKey": "念戒",
      "originalText": "念戒",
      "left": 81.436013,
      "top": 69.814815,
      "width": 17.889573,
      "size": 2.55,
      "sizes": {
        "zh-Hant": 2.55,
        "zh-Hans": 2.55,
        "en": 1.8,
        "ja": 2.2
      },
      "safeBox": [
        72.491226,
        66.388889,
        90.380799,
        73.240741
      ],
      "blankBox": [
        72.491226,
        66.388889,
        90.380799,
        73.240741
      ],
      "labelCenter": [
        81.436013,
        69.814815
      ],
      "sourceCoordinateBasis": "actual original-aspect central frame, percentages",
      "text": {
        "zh-Hant": "念戒",
        "zh-Hans": "念戒",
        "en": "Recollect ethics",
        "ja": {
          "text": "念戒",
          "html": "<ruby>念戒<rt>ねんかい</rt></ruby>"
        }
      },
      "languages": {
        "ja": {
          "top": 70.314815,
          "shortLandscape": {
            "pictureAnchored": true
          }
        }
      }
    }
  ],
  "teaching": [
    {
      "scene": "S02",
      "overlayId": "S02-0",
      "x": 43,
      "y": 19,
      "width": 28,
      "languages": {
        "zh-Hant": {
          "x": 80.5,
          "y": 22.5,
          "shortLandscape": {
            "x": 83.3,
            "y": 22.9
          }
        },
        "zh-Hans": {
          "x": 80.5,
          "y": 22.5,
          "shortLandscape": {
            "x": 83.3,
            "y": 22.9
          }
        },
        "en": {
          "x": 63,
          "y": 19,
          "width": 57,
          "fontSizeCqw": 3.8,
          "shortLandscape": {
            "y": 24,
            "x": 84,
            "width": 30
          }
        },
        "ja": {
          "x": 87.3,
          "y": 23,
          "width": 22,
          "fontSizeCqw": 5.2,
          "shortLandscape": {
            "x": 87.3,
            "y": 24.28
          }
        }
      }
    },
    {
      "scene": "S04",
      "overlayId": "S04-0",
      "x": 50,
      "y": 37,
      "width": 45,
      "languages": {
        "zh-Hant": {
          "y": 33
        },
        "zh-Hans": {
          "y": 33
        },
        "en": {
          "x": 50,
          "y": 33,
          "width": 88,
          "fontSizeCqw": 4.4
        },
        "ja": {
          "x": 50,
          "y": 34,
          "width": 60,
          "fontSizeCqw": 6.5
        }
      }
    },
    {
      "scene": "S05",
      "overlayId": "S05-0",
      "x": 50,
      "y": 30,
      "width": 45,
      "languages": {
        "zh-Hant": {},
        "zh-Hans": {},
        "en": {
          "x": 50,
          "y": 30,
          "width": 72,
          "fontSizeCqw": 4.2
        },
        "ja": {
          "x": 50,
          "y": 31,
          "width": 60,
          "fontSizeCqw": 6.5
        }
      }
    },
    {
      "scene": "S06",
      "overlayId": "S06-0",
      "x": 41,
      "y": 24,
      "width": 45,
      "languages": {
        "zh-Hant": {},
        "zh-Hans": {},
        "en": {
          "x": 36,
          "y": 22,
          "width": 62,
          "fontSizeCqw": 4.2
        },
        "ja": {
          "x": 38,
          "y": 24,
          "width": 60,
          "fontSizeCqw": 6.5
        }
      }
    },
    {
      "scene": "S07",
      "overlayId": "S07-0",
      "x": 50,
      "y": 30,
      "width": 45,
      "languages": {
        "zh-Hant": {},
        "zh-Hans": {},
        "en": {
          "x": 50,
          "y": 28,
          "width": 55,
          "fontSizeCqw": 4.2
        },
        "ja": {
          "x": 50,
          "y": 28,
          "width": 60,
          "fontSizeCqw": 6.5
        }
      }
    },
    {
      "scene": "S08",
      "overlayId": "S08-0",
      "x": 48.5,
      "y": 30,
      "width": 22,
      "languages": {
        "zh-Hant": {
          "y": 59,
          "x": 14.5
        },
        "zh-Hans": {
          "y": 59,
          "x": 14.5
        },
        "en": {
          "x": 13.0,
          "y": 60.1,
          "width": 30,
          "fontSizeCqw": 4.8,
          "portrait": {
            "y": 81.4
          }
        },
        "ja": {
          "x": 16.5,
          "y": 59,
          "width": 32,
          "fontSizeCqw": 7
        }
      }
    },
    {
      "scene": "END",
      "overlayId": "END-0",
      "x": 50,
      "y": 54,
      "width": 82,
      "languages": {
        "zh-Hant": {},
        "zh-Hans": {},
        "en": {
          "x": 50,
          "y": 54,
          "width": 90,
          "fontSizeCqw": 5,
          "portrait": {
            "width": 70
          }
        },
        "ja": {
          "x": 50,
          "y": 54,
          "width": 94,
          "fontSizeCqw": 5.7,
          "portrait": {
            "width": 70,
            "y": 59
          },
          "shortLandscape": {
            "width": 80
          }
        }
      }
    }
  ],
  "criticalRegions": [
    {
      "scene": "S01",
      "regions": [
        {
          "id": "teacher-whole",
          "panel": null,
          "percentXYXY": [
            10.1869,
            9.4293,
            30.0415,
            39.206
          ]
        },
        {
          "id": "teacher-face",
          "panel": null,
          "percentXYXY": [
            17.3816,
            13.8958,
            25.9599,
            26.799
          ]
        },
        {
          "id": "teacher-ears",
          "panel": null,
          "percentXYXY": [
            18.2118,
            13.7717,
            25.3373,
            18.4864
          ]
        },
        {
          "id": "teacher-left-eye",
          "panel": null,
          "percentXYXY": [
            21.0481,
            19.9752,
            22.3626,
            22.4566
          ]
        },
        {
          "id": "teacher-right-eye",
          "panel": null,
          "percentXYXY": [
            23.677,
            20.3474,
            24.9914,
            22.4566
          ]
        },
        {
          "id": "teacher-magnifier",
          "panel": null,
          "percentXYXY": [
            25.3373,
            18.2382,
            29.6265,
            28.7841
          ]
        },
        {
          "id": "teacher-magnifier-paw",
          "panel": null,
          "percentXYXY": [
            25.1298,
            26.3027,
            27.4819,
            32.134
          ]
        },
        {
          "id": "teacher-other-paw",
          "panel": null,
          "percentXYXY": [
            18.7652,
            29.5285,
            21.6016,
            33.2506
          ]
        },
        {
          "id": "teacher-tail",
          "panel": null,
          "percentXYXY": [
            10.1869,
            18.7345,
            14.6144,
            33.871
          ]
        },
        {
          "id": "closed-bank-books",
          "panel": null,
          "percentXYXY": [
            2.0928,
            25.5583,
            10.3252,
            35.2357
          ]
        },
        {
          "id": "left-open-book",
          "panel": null,
          "percentXYXY": [
            3.8915,
            37.0968,
            13.715,
            47.7667
          ]
        },
        {
          "id": "middle-open-book",
          "panel": null,
          "percentXYXY": [
            24.7839,
            36.3524,
            34.1232,
            45.5335
          ]
        },
        {
          "id": "upper-open-book",
          "panel": null,
          "percentXYXY": [
            32.8779,
            32.134,
            41.4563,
            40.4467
          ]
        },
        {
          "id": "prayer-rabbit-whole",
          "panel": null,
          "percentXYXY": [
            8.4574,
            55.5831,
            21.8783,
            86.8486
          ]
        },
        {
          "id": "prayer-rabbit-face",
          "panel": null,
          "percentXYXY": [
            13.4383,
            58.6849,
            20.4947,
            69.3548
          ]
        },
        {
          "id": "prayer-rabbit-ears",
          "panel": null,
          "percentXYXY": [
            8.4574,
            55.7072,
            14.9603,
            63.0273
          ]
        },
        {
          "id": "prayer-rabbit-visible-eye",
          "panel": null,
          "percentXYXY": [
            16.4823,
            62.1588,
            17.7967,
            64.3921
          ]
        },
        {
          "id": "prayer-rabbit-joined-paws",
          "panel": null,
          "percentXYXY": [
            18.2118,
            68.2382,
            20.7022,
            74.6898
          ]
        },
        {
          "id": "prayer-rabbit-tail",
          "panel": null,
          "percentXYXY": [
            11.3629,
            76.3027,
            13.9226,
            81.1414
          ]
        },
        {
          "id": "walking-cat-whole",
          "panel": null,
          "percentXYXY": [
            44.5002,
            35.3598,
            59.3047,
            66.129
          ]
        },
        {
          "id": "walking-cat-face",
          "panel": null,
          "percentXYXY": [
            50.173,
            37.2208,
            58.1287,
            48.5112
          ]
        },
        {
          "id": "walking-cat-ears",
          "panel": null,
          "percentXYXY": [
            50.9339,
            35.3598,
            56.33,
            40.8189
          ]
        },
        {
          "id": "walking-cat-left-eye",
          "panel": null,
          "percentXYXY": [
            53.5628,
            41.067,
            54.808,
            43.7965
          ]
        },
        {
          "id": "walking-cat-right-eye",
          "panel": null,
          "percentXYXY": [
            55.9149,
            40.8189,
            57.0218,
            43.3002
          ]
        },
        {
          "id": "walking-cat-tail",
          "panel": null,
          "percentXYXY": [
            44.5694,
            45.7816,
            48.9277,
            55.2109
          ]
        },
        {
          "id": "walking-cat-feet",
          "panel": null,
          "percentXYXY": [
            49.6887,
            59.3052,
            58.1978,
            66.005
          ]
        },
        {
          "id": "walking-rabbit-whole",
          "panel": null,
          "percentXYXY": [
            58.0595,
            34.6154,
            66.7762,
            64.3921
          ]
        },
        {
          "id": "walking-rabbit-face",
          "panel": null,
          "percentXYXY": [
            59.5814,
            40.4467,
            65.3926,
            49.0074
          ]
        },
        {
          "id": "walking-rabbit-ears",
          "panel": null,
          "percentXYXY": [
            57.9211,
            34.7395,
            63.4555,
            42.4318
          ]
        },
        {
          "id": "walking-rabbit-left-eye",
          "panel": null,
          "percentXYXY": [
            61.5877,
            42.6799,
            62.6254,
            45.1613
          ]
        },
        {
          "id": "walking-rabbit-right-eye",
          "panel": null,
          "percentXYXY": [
            63.6631,
            42.1836,
            64.6316,
            44.665
          ]
        },
        {
          "id": "walking-rabbit-joined-paws",
          "panel": null,
          "percentXYXY": [
            61.726,
            50.1241,
            65.0467,
            54.8387
          ]
        },
        {
          "id": "walking-rabbit-feet",
          "panel": null,
          "percentXYXY": [
            59.3739,
            60.9181,
            65.946,
            64.3921
          ]
        },
        {
          "id": "upper-stream-entry",
          "panel": null,
          "percentXYXY": [
            0.0174,
            13.6476,
            10.1177,
            21.2159
          ]
        },
        {
          "id": "lower-faith-stream",
          "panel": null,
          "percentXYXY": [
            0.0174,
            80.8933,
            10.5328,
            91.1911
          ]
        },
        {
          "id": "two-stream-merge",
          "panel": null,
          "percentXYXY": [
            35.7835,
            55.0868,
            45.5379,
            63.0273
          ]
        },
        {
          "id": "merged-river",
          "panel": null,
          "percentXYXY": [
            66.7762,
            55.0868,
            89.2597,
            66.8734
          ]
        },
        {
          "id": "nirvana-far-shore",
          "panel": null,
          "percentXYXY": [
            85.4548,
            47.8908,
            97.0079,
            56.6998
          ]
        },
        {
          "id": "bodhi-trunk-central-edge",
          "panel": null,
          "percentXYXY": [
            97.838,
            12.4069,
            99.9826,
            50.9926
          ]
        }
      ]
    },
    {
      "scene": "S02",
      "regions": [
        {
          "id": "owl-face",
          "panel": null,
          "percentXYXY": [
            23.6737,
            21.464,
            35.6434,
            38.2134
          ]
        },
        {
          "id": "owl-left-eye",
          "panel": null,
          "percentXYXY": [
            28.5861,
            28.7841,
            31.492,
            33.2506
          ]
        },
        {
          "id": "owl-right-eye",
          "panel": null,
          "percentXYXY": [
            32.5299,
            28.536,
            34.4671,
            33.0025
          ]
        },
        {
          "id": "owl-beak",
          "panel": null,
          "percentXYXY": [
            30.8693,
            31.6377,
            33.5677,
            36.2283
          ]
        },
        {
          "id": "owl-torso",
          "panel": null,
          "percentXYXY": [
            25.6802,
            36.7246,
            35.6434,
            55.335
          ]
        },
        {
          "id": "owl-folded-wing",
          "panel": null,
          "percentXYXY": [
            32.1147,
            36.1042,
            38.6877,
            60.9181
          ]
        },
        {
          "id": "owl-lantern-wing-upper",
          "panel": null,
          "percentXYXY": [
            14.1949,
            33.7469,
            26.2337,
            42.6799
          ]
        },
        {
          "id": "owl-lantern-wing-feathers",
          "panel": null,
          "percentXYXY": [
            16.2705,
            40.5707,
            25.9569,
            49.3797
          ]
        },
        {
          "id": "owl-lantern-grip",
          "panel": null,
          "percentXYXY": [
            15.9246,
            39.4541,
            18.7613,
            44.9132
          ]
        },
        {
          "id": "owl-talons",
          "panel": null,
          "percentXYXY": [
            26.0261,
            54.2184,
            32.2531,
            59.8015
          ]
        },
        {
          "id": "lantern-body-and-loop",
          "panel": null,
          "percentXYXY": [
            13.7105,
            40.6948,
            20.5602,
            62.0347
          ]
        },
        {
          "id": "compass",
          "panel": null,
          "percentXYXY": [
            39.172,
            43.3002,
            45.7449,
            57.6923
          ]
        },
        {
          "id": "cat-cap-and-tassel",
          "panel": null,
          "percentXYXY": [
            46.9211,
            33.4988,
            61.5891,
            47.3945
          ]
        },
        {
          "id": "cat-face-ears",
          "panel": null,
          "percentXYXY": [
            48.7892,
            38.0893,
            60.1361,
            53.1017
          ]
        },
        {
          "id": "cat-left-eye",
          "panel": null,
          "percentXYXY": [
            50.2422,
            43.7965,
            52.1103,
            47.1464
          ]
        },
        {
          "id": "cat-right-eye",
          "panel": null,
          "percentXYXY": [
            53.494,
            44.0447,
            55.5005,
            47.7667
          ]
        },
        {
          "id": "cat-left-map-paw",
          "panel": null,
          "percentXYXY": [
            45.4681,
            55.9553,
            47.8897,
            60.9181
          ]
        },
        {
          "id": "cat-right-map-paw",
          "panel": null,
          "percentXYXY": [
            54.3935,
            58.1886,
            57.7145,
            63.2754
          ]
        },
        {
          "id": "cat-map",
          "panel": null,
          "percentXYXY": [
            47.0595,
            51.861,
            56.3308,
            65.7568
          ]
        },
        {
          "id": "cat-robe-left",
          "panel": null,
          "percentXYXY": [
            45.3298,
            51.1166,
            54.947,
            66.9975
          ]
        },
        {
          "id": "cat-robe-right",
          "panel": null,
          "percentXYXY": [
            55.6389,
            50.9926,
            61.7275,
            67.1216
          ]
        },
        {
          "id": "cat-tail",
          "panel": null,
          "percentXYXY": [
            60.067,
            46.8983,
            64.6334,
            66.8734
          ]
        },
        {
          "id": "rabbit-two-ears",
          "panel": null,
          "percentXYXY": [
            68.6463,
            29.6526,
            78.1944,
            42.804
          ]
        },
        {
          "id": "rabbit-face",
          "panel": null,
          "percentXYXY": [
            65.0485,
            39.5782,
            74.5966,
            53.3499
          ]
        },
        {
          "id": "rabbit-left-eye",
          "panel": null,
          "percentXYXY": [
            66.2939,
            43.7965,
            67.9545,
            47.2705
          ]
        },
        {
          "id": "rabbit-right-eye",
          "panel": null,
          "percentXYXY": [
            69.4074,
            45.1613,
            70.9988,
            48.5112
          ]
        },
        {
          "id": "rabbit-two-connected-forearms",
          "panel": null,
          "percentXYXY": [
            64.2183,
            52.3573,
            74.8041,
            64.3921
          ]
        },
        {
          "id": "rabbit-upper-oar-grip",
          "panel": null,
          "percentXYXY": [
            64.495,
            53.598,
            68.2312,
            59.1811
          ]
        },
        {
          "id": "rabbit-lower-oar-grip",
          "panel": null,
          "percentXYXY": [
            68.2312,
            59.5533,
            72.3825,
            64.6402
          ]
        },
        {
          "id": "rabbit-seated-body",
          "panel": null,
          "percentXYXY": [
            63.8031,
            59.9256,
            69.6842,
            65.8809
          ]
        },
        {
          "id": "single-oar-shaft-upper",
          "panel": null,
          "percentXYXY": [
            66.9166,
            57.196,
            71.4139,
            65.6328
          ]
        },
        {
          "id": "single-oar-shaft-middle",
          "panel": null,
          "percentXYXY": [
            70.5144,
            64.0199,
            75.0809,
            72.2084
          ]
        },
        {
          "id": "single-oar-shaft-lower",
          "panel": null,
          "percentXYXY": [
            74.1814,
            70.8437,
            78.6787,
            78.4119
          ]
        },
        {
          "id": "single-oar-one-blade",
          "panel": null,
          "percentXYXY": [
            77.2257,
            75.062,
            86.2895,
            86.3524
          ]
        },
        {
          "id": "boat-visible-bow",
          "panel": null,
          "percentXYXY": [
            22.5667,
            56.0794,
            27.4791,
            71.9603
          ]
        },
        {
          "id": "boat-near-gunwale",
          "panel": null,
          "percentXYXY": [
            26.0953,
            59.8015,
            71.6215,
            70.5955
          ]
        },
        {
          "id": "boat-far-gunwale",
          "panel": null,
          "percentXYXY": [
            63.2496,
            48.3871,
            81.7922,
            56.8238
          ]
        },
        {
          "id": "boat-front-hull-upper",
          "panel": null,
          "percentXYXY": [
            26.5796,
            68.6104,
            74.1814,
            80.6452
          ]
        },
        {
          "id": "boat-front-hull-bottom",
          "panel": null,
          "percentXYXY": [
            30.385,
            79.5285,
            67.8853,
            87.3449
          ]
        },
        {
          "id": "boat-visible-stern",
          "panel": null,
          "percentXYXY": [
            74.389,
            61.1663,
            80.7544,
            74.938
          ]
        }
      ]
    },
    {
      "scene": "S03",
      "regions": [
        {
          "id": "lion-king-whole",
          "panel": null,
          "percentXYXY": [
            18.561,
            15.509,
            39.128,
            76.799
          ]
        },
        {
          "id": "lion-crown",
          "panel": null,
          "percentXYXY": [
            21.262,
            15.633,
            31.511,
            27.667
          ]
        },
        {
          "id": "lion-face",
          "panel": null,
          "percentXYXY": [
            23.201,
            27.295,
            33.034,
            44.045
          ]
        },
        {
          "id": "lion-left-eye",
          "panel": null,
          "percentXYXY": [
            25.417,
            31.514,
            27.702,
            34.988
          ]
        },
        {
          "id": "lion-right-eye",
          "panel": null,
          "percentXYXY": [
            29.226,
            31.514,
            31.303,
            34.864
          ]
        },
        {
          "id": "lion-left-ear",
          "panel": null,
          "percentXYXY": [
            20.639,
            26.799,
            24.586,
            33.127
          ]
        },
        {
          "id": "lion-right-ear",
          "panel": null,
          "percentXYXY": [
            31.026,
            26.179,
            33.38,
            32.63
          ]
        },
        {
          "id": "lion-left-paw",
          "panel": null,
          "percentXYXY": [
            21.124,
            48.635,
            26.109,
            53.846
          ]
        },
        {
          "id": "lion-right-paw",
          "panel": null,
          "percentXYXY": [
            34.488,
            46.774,
            39.128,
            51.861
          ]
        },
        {
          "id": "lion-feet",
          "panel": null,
          "percentXYXY": [
            25.763,
            66.501,
            38.089,
            72.457
          ]
        },
        {
          "id": "lion-tail",
          "panel": null,
          "percentXYXY": [
            25.555,
            66.501,
            33.45,
            77.047
          ]
        },
        {
          "id": "throne-complete",
          "panel": null,
          "percentXYXY": [
            15.445,
            26.551,
            39.613,
            72.953
          ]
        },
        {
          "id": "heavenly-bird-phoenix",
          "panel": null,
          "percentXYXY": [
            3.05,
            2.109,
            20.985,
            40.074
          ]
        },
        {
          "id": "heavenly-bird-pink",
          "panel": null,
          "percentXYXY": [
            30.749,
            3.102,
            38.505,
            17.618
          ]
        },
        {
          "id": "heavenly-bird-blue",
          "panel": null,
          "percentXYXY": [
            37.258,
            13.151,
            48.477,
            28.784
          ]
        },
        {
          "id": "heavenly-bird-green",
          "panel": null,
          "percentXYXY": [
            40.167,
            29.28,
            50.277,
            54.467
          ]
        },
        {
          "id": "heavenly-bird-left",
          "panel": null,
          "percentXYXY": [
            2.911,
            36.352,
            12.952,
            60.67
          ]
        },
        {
          "id": "cloud-and-jewels",
          "panel": null,
          "percentXYXY": [
            5.612,
            57.444,
            49.169,
            82.01
          ]
        },
        {
          "id": "dark-whirlpool",
          "panel": null,
          "percentXYXY": [
            16.138,
            80.521,
            41.69,
            95.658
          ]
        },
        {
          "id": "rabbit-whole",
          "panel": null,
          "percentXYXY": [
            65.096,
            37.345,
            87.532,
            86.973
          ]
        },
        {
          "id": "rabbit-head-face",
          "panel": null,
          "percentXYXY": [
            71.051,
            48.759,
            81.162,
            63.4
          ]
        },
        {
          "id": "rabbit-eyes",
          "panel": null,
          "percentXYXY": [
            72.436,
            53.722,
            78.807,
            58.065
          ]
        },
        {
          "id": "rabbit-ears",
          "panel": null,
          "percentXYXY": [
            73.614,
            37.097,
            84.209,
            52.854
          ]
        },
        {
          "id": "rabbit-bread-paw",
          "panel": null,
          "percentXYXY": [
            68.766,
            63.027,
            73.129,
            69.231
          ]
        },
        {
          "id": "rabbit-bowl-paw",
          "panel": null,
          "percentXYXY": [
            74.652,
            70.968,
            79.638,
            76.303
          ]
        },
        {
          "id": "rabbit-rice-bowl",
          "panel": null,
          "percentXYXY": [
            69.805,
            68.859,
            77.699,
            76.055
          ]
        },
        {
          "id": "rabbit-feet",
          "panel": null,
          "percentXYXY": [
            65.096,
            73.945,
            77.768,
            86.849
          ]
        },
        {
          "id": "golden-protective-halo",
          "panel": null,
          "percentXYXY": [
            56.094,
            33.499,
            96.673,
            92.06
          ]
        },
        {
          "id": "tree-trunk-root",
          "panel": null,
          "percentXYXY": [
            79.153,
            10.546,
            95.357,
            82.382
          ]
        }
      ]
    },
    {
      "scene": "S04",
      "regions": [
        {
          "id": "buddha-head-ushnisha",
          "panel": null,
          "percentXYXY": [
            45.7449,
            2.1092,
            54.1167,
            23.8213
          ]
        },
        {
          "id": "buddha-human-face",
          "panel": null,
          "percentXYXY": [
            47.1287,
            10.9181,
            53.2173,
            22.5806
          ]
        },
        {
          "id": "buddha-closed-eyes",
          "panel": null,
          "percentXYXY": [
            47.8206,
            14.0199,
            52.8021,
            16.129
          ]
        },
        {
          "id": "buddha-long-ears",
          "panel": null,
          "percentXYXY": [
            45.7449,
            12.2829,
            53.9783,
            22.3325
          ]
        },
        {
          "id": "buddha-hands-lap",
          "panel": null,
          "percentXYXY": [
            47.6822,
            42.928,
            54.947,
            52.1092
          ]
        },
        {
          "id": "boat-complete",
          "panel": null,
          "percentXYXY": [
            35.0898,
            75.1861,
            62.9037,
            88.3375
          ]
        },
        {
          "id": "boat-near-gunwale",
          "panel": null,
          "percentXYXY": [
            35.2282,
            77.6675,
            62.2118,
            81.3896
          ]
        },
        {
          "id": "boat-interior",
          "panel": null,
          "percentXYXY": [
            36.1277,
            75.4342,
            62.4194,
            79.4045
          ]
        },
        {
          "id": "cat-whole",
          "panel": null,
          "percentXYXY": [
            37.0963,
            61.0422,
            49.1351,
            80.5211
          ]
        },
        {
          "id": "cat-cap",
          "panel": null,
          "percentXYXY": [
            39.7255,
            61.0422,
            46.8519,
            70.2233
          ]
        },
        {
          "id": "cat-face",
          "panel": null,
          "percentXYXY": [
            41.1784,
            64.268,
            47.5438,
            73.201
          ]
        },
        {
          "id": "cat-left-eye",
          "panel": null,
          "percentXYXY": [
            43.6692,
            67.9901,
            44.8454,
            70.5955
          ]
        },
        {
          "id": "cat-right-eye",
          "panel": null,
          "percentXYXY": [
            45.8141,
            67.7419,
            46.7827,
            70.2233
          ]
        },
        {
          "id": "cat-ears",
          "panel": null,
          "percentXYXY": [
            41.386,
            64.268,
            46.2984,
            68.3623
          ]
        },
        {
          "id": "cat-left-book-paw",
          "panel": null,
          "percentXYXY": [
            45.1222,
            76.0546,
            46.7135,
            78.9082
          ]
        },
        {
          "id": "cat-right-magnifier-paw",
          "panel": null,
          "percentXYXY": [
            47.613,
            71.5881,
            49.1351,
            75.5583
          ]
        },
        {
          "id": "cat-tail",
          "panel": null,
          "percentXYXY": [
            37.0963,
            72.0844,
            41.2476,
            80.1489
          ]
        },
        {
          "id": "book",
          "panel": null,
          "percentXYXY": [
            46.2984,
            73.4491,
            51.1416,
            80.1489
          ]
        },
        {
          "id": "magnifier",
          "panel": null,
          "percentXYXY": [
            47.8206,
            67.3697,
            50.6573,
            75.1861
          ]
        },
        {
          "id": "rabbit-whole",
          "panel": null,
          "percentXYXY": [
            53.0097,
            61.0422,
            60.4821,
            79.2804
          ]
        },
        {
          "id": "rabbit-face",
          "panel": null,
          "percentXYXY": [
            53.0789,
            67.6179,
            57.9221,
            74.6898
          ]
        },
        {
          "id": "rabbit-visible-eye",
          "panel": null,
          "percentXYXY": [
            54.1167,
            69.603,
            55.1546,
            71.7122
          ]
        },
        {
          "id": "rabbit-ears",
          "panel": null,
          "percentXYXY": [
            54.601,
            61.0422,
            60.4821,
            69.1067
          ]
        },
        {
          "id": "rabbit-paws",
          "panel": null,
          "percentXYXY": [
            53.2173,
            76.1787,
            56.8151,
            79.2804
          ]
        },
        {
          "id": "oar-shaft",
          "panel": null,
          "percentXYXY": [
            46.8519,
            74.5658,
            52.0411,
            89.33
          ]
        },
        {
          "id": "oar-blade",
          "panel": null,
          "percentXYXY": [
            42.9082,
            87.9653,
            47.267,
            95.2854
          ]
        }
      ]
    },
    {
      "scene": "S05",
      "regions": [
        {
          "id": "kitten-cap-and-tassel",
          "panel": null,
          "percentXYXY": [
            30.1774,
            46.8983,
            40.2098,
            57.6923
          ]
        },
        {
          "id": "kitten-face-and-ears",
          "panel": null,
          "percentXYXY": [
            32.6682,
            50.9926,
            40.4866,
            62.531
          ]
        },
        {
          "id": "kitten-telescope-eye-and-relaxed-fellow-lid",
          "panel": null,
          "percentXYXY": [
            36.4044,
            55.7072,
            40.1406,
            59.1811
          ]
        },
        {
          "id": "kitten-two-telescope-paws",
          "panel": null,
          "percentXYXY": [
            40.0714,
            55.335,
            45.3298,
            64.3921
          ]
        },
        {
          "id": "kitten-forearms-and-robe",
          "panel": null,
          "percentXYXY": [
            31.7688,
            61.4144,
            44.3611,
            74.6898
          ]
        },
        {
          "id": "kitten-striped-tail",
          "panel": null,
          "percentXYXY": [
            27.064,
            57.3201,
            32.4607,
            73.8213
          ]
        },
        {
          "id": "gold-telescope-full",
          "panel": null,
          "percentXYXY": [
            39.6563,
            54.4665,
            50.3805,
            60.1737
          ]
        },
        {
          "id": "rabbit-face-and-two-ears",
          "panel": null,
          "percentXYXY": [
            60.4821,
            52.7295,
            70.5144,
            70.2233
          ]
        },
        {
          "id": "rabbit-eyelids",
          "panel": null,
          "percentXYXY": [
            66.0172,
            64.5161,
            69.7534,
            66.7494
          ]
        },
        {
          "id": "rabbit-two-cupping-paws",
          "panel": null,
          "percentXYXY": [
            66.3631,
            71.2159,
            71.1371,
            76.0546
          ]
        },
        {
          "id": "rabbit-water-drips",
          "panel": null,
          "percentXYXY": [
            67.6085,
            74.1935,
            70.3761,
            86.8486
          ]
        },
        {
          "id": "rabbit-tail-and-body",
          "panel": null,
          "percentXYXY": [
            58.1989,
            65.8809,
            68.2312,
            74.1935
          ]
        },
        {
          "id": "boat-complete-hull-and-gunwales",
          "panel": null,
          "percentXYXY": [
            22.9818,
            64.8883,
            76.3263,
            86.3524
          ]
        },
        {
          "id": "boat-interior-benches",
          "panel": null,
          "percentXYXY": [
            44.0844,
            68.1141,
            60.828,
            75.1861
          ]
        },
        {
          "id": "near-oar-complete-shaft-blade-lock",
          "panel": null,
          "percentXYXY": [
            32.3915,
            66.129,
            52.1103,
            93.5484
          ]
        },
        {
          "id": "far-oar-complete-shaft-blade-lock",
          "panel": null,
          "percentXYXY": [
            54.1167,
            61.4144,
            87.604,
            82.7543
          ]
        },
        {
          "id": "violet-pennant-and-mast",
          "panel": null,
          "percentXYXY": [
            16.2705,
            50.4963,
            27.2715,
            73.8213
          ]
        },
        {
          "id": "glowing-book-map-pages",
          "panel": null,
          "percentXYXY": [
            36.4044,
            1.2407,
            62.4886,
            17.2457
          ]
        }
      ]
    },
    {
      "scene": "S06",
      "regions": [
        {
          "id": "kitten-cap-and-tassel",
          "panel": null,
          "percentXYXY": [
            30.8025,
            40.3226,
            41.2487,
            53.1017
          ]
        },
        {
          "id": "kitten-face-and-ears",
          "panel": null,
          "percentXYXY": [
            32.6012,
            44.7891,
            42.1481,
            57.6923
          ]
        },
        {
          "id": "kitten-natural-two-closed-eyelids",
          "panel": null,
          "percentXYXY": [
            36.6137,
            50.8685,
            41.3871,
            54.0943
          ]
        },
        {
          "id": "kitten-joined-prayer-paws-and-arms",
          "panel": null,
          "percentXYXY": [
            38.5507,
            57.4442,
            43.1858,
            68.3623
          ]
        },
        {
          "id": "kitten-robe-and-seated-body",
          "panel": null,
          "percentXYXY": [
            31.2176,
            57.3201,
            44.1543,
            71.5881
          ]
        },
        {
          "id": "kitten-tail",
          "panel": null,
          "percentXYXY": [
            25.6832,
            54.0943,
            31.4251,
            70.7196
          ]
        },
        {
          "id": "rabbit-face-and-two-ears",
          "panel": null,
          "percentXYXY": [
            52.3175,
            46.0298,
            63.9398,
            64.0199
          ]
        },
        {
          "id": "rabbit-two-closed-eyelids",
          "panel": null,
          "percentXYXY": [
            59.3047,
            58.5608,
            63.4555,
            61.6625
          ]
        },
        {
          "id": "rabbit-prayer-paws-and-forearms",
          "panel": null,
          "percentXYXY": [
            60.6883,
            62.531,
            64.6316,
            68.2382
          ]
        },
        {
          "id": "rabbit-body-and-tail",
          "panel": null,
          "percentXYXY": [
            55.569,
            63.3995,
            64.009,
            70.7196
          ]
        },
        {
          "id": "boat-hull-gunwales-and-benches",
          "panel": null,
          "percentXYXY": [
            22.0858,
            60.67,
            76.1155,
            83.3747
          ]
        },
        {
          "id": "resting-gold-telescope",
          "panel": null,
          "percentXYXY": [
            46.4372,
            65.3846,
            55.0847,
            71.8362
          ]
        },
        {
          "id": "near-complete-oar-and-lock",
          "panel": null,
          "percentXYXY": [
            32.3937,
            62.2829,
            48.7893,
            90.4467
          ]
        },
        {
          "id": "far-complete-oar-and-lock",
          "panel": null,
          "percentXYXY": [
            63.1096,
            58.5608,
            84.6938,
            80.0248
          ]
        },
        {
          "id": "violet-pennant-and-mast",
          "panel": null,
          "percentXYXY": [
            13.5075,
            45.7816,
            25.614,
            70.9677
          ]
        },
        {
          "id": "deer-face-and-ears",
          "panel": null,
          "percentXYXY": [
            76.5997,
            21.34,
            83.1718,
            30.273
          ]
        },
        {
          "id": "deer-full-antlers",
          "panel": null,
          "percentXYXY": [
            76.4614,
            15.0124,
            83.3102,
            23.8213
          ]
        },
        {
          "id": "deer-two-connected-prayer-forelimbs-hoof-tips",
          "panel": null,
          "percentXYXY": [
            76.3922,
            29.6526,
            83.3102,
            39.0819
          ]
        },
        {
          "id": "deer-robed-body-and-two-hindlegs",
          "panel": null,
          "percentXYXY": [
            77.1532,
            35.2357,
            84.3479,
            47.7667
          ]
        },
        {
          "id": "elephant-head-and-both-ears",
          "panel": null,
          "percentXYXY": [
            84.0712,
            18.7345,
            95.2784,
            33.871
          ]
        },
        {
          "id": "elephant-distinct-trunk-and-tusks",
          "panel": null,
          "percentXYXY": [
            85.1089,
            24.5658,
            89.3981,
            33.1266
          ]
        },
        {
          "id": "elephant-exactly-two-prayer-forearms",
          "panel": null,
          "percentXYXY": [
            86.0774,
            29.4045,
            94.5174,
            40.3226
          ]
        },
        {
          "id": "elephant-body-hindlegs-and-tail",
          "panel": null,
          "percentXYXY": [
            86.3541,
            37.5931,
            95.2784,
            47.6427
          ]
        }
      ]
    },
    {
      "scene": "S07",
      "regions": [
        {
          "id": "kitten-cap-and-tassel",
          "panel": null,
          "percentXYXY": [
            32.3223,
            43.7965,
            41.8703,
            54.3424
          ]
        },
        {
          "id": "kitten-face-and-ears",
          "panel": null,
          "percentXYXY": [
            34.4671,
            47.0223,
            42.3547,
            59.1811
          ]
        },
        {
          "id": "kitten-telescope-eye-and-relaxed-fellow-lid",
          "panel": null,
          "percentXYXY": [
            38.1341,
            53.7221,
            41.6628,
            55.9553
          ]
        },
        {
          "id": "kitten-two-holding-paws",
          "panel": null,
          "percentXYXY": [
            41.1784,
            52.2333,
            46.4368,
            61.4144
          ]
        },
        {
          "id": "kitten-forearms-and-purple-robe",
          "panel": null,
          "percentXYXY": [
            33.7753,
            58.933,
            46.0908,
            71.9603
          ]
        },
        {
          "id": "kitten-striped-tail",
          "panel": null,
          "percentXYXY": [
            28.0326,
            55.2109,
            33.8444,
            69.8511
          ]
        },
        {
          "id": "gold-telescope-full",
          "panel": null,
          "percentXYXY": [
            41.0401,
            51.9851,
            51.0724,
            56.9479
          ]
        },
        {
          "id": "rabbit-face-and-two-ears",
          "panel": null,
          "percentXYXY": [
            59.9286,
            49.0074,
            69.6842,
            68.7345
          ]
        },
        {
          "id": "rabbit-two-natural-eyelids",
          "panel": null,
          "percentXYXY": [
            65.602,
            61.1663,
            69.1999,
            64.3921
          ]
        },
        {
          "id": "rabbit-two-paws-over-bow-rail",
          "panel": null,
          "percentXYXY": [
            63.4572,
            66.9975,
            68.7847,
            71.8362
          ]
        },
        {
          "id": "rabbit-body-and-tail",
          "panel": null,
          "percentXYXY": [
            57.0918,
            62.7792,
            66.4323,
            70.9677
          ]
        },
        {
          "id": "one-coherent-translucent-wooden-hull",
          "panel": null,
          "percentXYXY": [
            23.3278,
            62.1588,
            76.2571,
            83.995
          ]
        },
        {
          "id": "boat-interior-benches",
          "panel": null,
          "percentXYXY": [
            45.399,
            66.3772,
            54.601,
            71.464
          ]
        },
        {
          "id": "near-complete-oar-and-lock",
          "panel": null,
          "percentXYXY": [
            30.5926,
            63.8958,
            52.6638,
            91.1911
          ]
        },
        {
          "id": "far-complete-oar-and-lock",
          "panel": null,
          "percentXYXY": [
            49.9654,
            59.4293,
            83.937,
            82.2581
          ]
        },
        {
          "id": "violet-pennant-and-mast",
          "panel": null,
          "percentXYXY": [
            18.2078,
            49.7519,
            28.8629,
            69.3548
          ]
        },
        {
          "id": "protective-halo-arch-segment-01",
          "panel": null,
          "percentXYXY": [
            90.327,
            76.198,
            91.106,
            87.469
          ]
        },
        {
          "id": "protective-halo-arch-segment-02",
          "panel": null,
          "percentXYXY": [
            89.246,
            65.852,
            90.743,
            76.943
          ]
        },
        {
          "id": "protective-halo-arch-segment-03",
          "panel": null,
          "percentXYXY": [
            87.464,
            55.863,
            89.661,
            66.596
          ]
        },
        {
          "id": "protective-halo-arch-segment-04",
          "panel": null,
          "percentXYXY": [
            85.011,
            46.402,
            87.879,
            56.607
          ]
        },
        {
          "id": "protective-halo-arch-segment-05",
          "panel": null,
          "percentXYXY": [
            81.931,
            37.631,
            85.427,
            47.146
          ]
        },
        {
          "id": "protective-halo-arch-segment-06",
          "panel": null,
          "percentXYXY": [
            78.275,
            29.7,
            82.346,
            38.375
          ]
        },
        {
          "id": "protective-halo-arch-segment-07",
          "panel": null,
          "percentXYXY": [
            74.107,
            22.744,
            78.691,
            30.444
          ]
        },
        {
          "id": "protective-halo-arch-segment-08",
          "panel": null,
          "percentXYXY": [
            69.497,
            16.884,
            74.522,
            23.489
          ]
        },
        {
          "id": "protective-halo-arch-segment-09",
          "panel": null,
          "percentXYXY": [
            64.524,
            12.218,
            69.912,
            17.628
          ]
        },
        {
          "id": "protective-halo-arch-segment-10",
          "panel": null,
          "percentXYXY": [
            59.274,
            8.827,
            64.939,
            12.963
          ]
        },
        {
          "id": "protective-halo-arch-segment-11",
          "panel": null,
          "percentXYXY": [
            53.836,
            6.769,
            59.689,
            9.572
          ]
        },
        {
          "id": "protective-halo-arch-segment-12",
          "panel": null,
          "percentXYXY": [
            48.303,
            6.079,
            54.251,
            7.514
          ]
        },
        {
          "id": "protective-halo-arch-segment-13",
          "panel": null,
          "percentXYXY": [
            42.771,
            6.079,
            48.719,
            7.514
          ]
        },
        {
          "id": "protective-halo-arch-segment-14",
          "panel": null,
          "percentXYXY": [
            37.333,
            6.769,
            43.186,
            9.572
          ]
        },
        {
          "id": "protective-halo-arch-segment-15",
          "panel": null,
          "percentXYXY": [
            32.082,
            8.827,
            37.748,
            12.963
          ]
        },
        {
          "id": "protective-halo-arch-segment-16",
          "panel": null,
          "percentXYXY": [
            27.11,
            12.218,
            32.498,
            17.628
          ]
        },
        {
          "id": "protective-halo-arch-segment-17",
          "panel": null,
          "percentXYXY": [
            22.5,
            16.884,
            27.525,
            23.489
          ]
        },
        {
          "id": "protective-halo-arch-segment-18",
          "panel": null,
          "percentXYXY": [
            18.331,
            22.744,
            22.915,
            30.444
          ]
        },
        {
          "id": "protective-halo-arch-segment-19",
          "panel": null,
          "percentXYXY": [
            14.675,
            29.7,
            18.747,
            38.375
          ]
        },
        {
          "id": "protective-halo-arch-segment-20",
          "panel": null,
          "percentXYXY": [
            11.595,
            37.631,
            15.091,
            47.146
          ]
        },
        {
          "id": "protective-halo-arch-segment-21",
          "panel": null,
          "percentXYXY": [
            9.143,
            46.402,
            12.011,
            56.607
          ]
        },
        {
          "id": "protective-halo-arch-segment-22",
          "panel": null,
          "percentXYXY": [
            7.361,
            55.863,
            9.558,
            66.596
          ]
        },
        {
          "id": "protective-halo-arch-segment-23",
          "panel": null,
          "percentXYXY": [
            6.279,
            65.852,
            7.776,
            76.943
          ]
        },
        {
          "id": "protective-halo-arch-segment-24",
          "panel": null,
          "percentXYXY": [
            5.916,
            76.198,
            6.694,
            87.469
          ]
        },
        {
          "id": "protective-halo-waterline-ring",
          "panel": null,
          "percentXYXY": [
            5.778,
            84.739,
            91.244,
            95.906
          ]
        }
      ]
    },
    {
      "scene": "S08",
      "regions": [
        {
          "id": "human-Buddha-hair-ushnisha-face-ears",
          "panel": null,
          "percentXYXY": [
            45.3968,
            4.2184,
            54.6032,
            26.1787
          ]
        },
        {
          "id": "human-Buddha-left-eyelid",
          "panel": null,
          "percentXYXY": [
            47.4734,
            15.6328,
            49.0655,
            17.6179
          ]
        },
        {
          "id": "human-Buddha-right-eyelid",
          "panel": null,
          "percentXYXY": [
            50.9345,
            15.6328,
            52.8727,
            17.7419
          ]
        },
        {
          "id": "human-Buddha-left-robe-shoulder",
          "panel": null,
          "percentXYXY": [
            35.9827,
            29.5285,
            43.6663,
            42.4318
          ]
        },
        {
          "id": "human-Buddha-right-robe-shoulder",
          "panel": null,
          "percentXYXY": [
            56.403,
            29.7767,
            61.733,
            42.5558
          ]
        },
        {
          "id": "open-Dharma-book-pages",
          "panel": null,
          "percentXYXY": [
            11.7552,
            17.1216,
            32.2447,
            36.6005
          ]
        },
        {
          "id": "deer-antlers-ears-face",
          "panel": null,
          "percentXYXY": [
            73.4314,
            19.1067,
            80.2151,
            31.8859
          ]
        },
        {
          "id": "deer-two-prayer-forearms-hooves",
          "panel": null,
          "percentXYXY": [
            74.3313,
            30.6452,
            78.7615,
            37.3449
          ]
        },
        {
          "id": "deer-robe-two-hindlegs",
          "panel": null,
          "percentXYXY": [
            74.6082,
            36.4764,
            80.0767,
            44.1687
          ]
        },
        {
          "id": "elephant-head-two-ears",
          "panel": null,
          "percentXYXY": [
            80.3535,
            22.4566,
            89.3523,
            34.8635
          ]
        },
        {
          "id": "elephant-trunk-tusks",
          "panel": null,
          "percentXYXY": [
            80.9073,
            27.5434,
            84.8529,
            35.3598
          ]
        },
        {
          "id": "elephant-two-prayer-forearms",
          "panel": null,
          "percentXYXY": [
            81.3226,
            31.8859,
            87.4833,
            38.7097
          ]
        },
        {
          "id": "elephant-robe-two-hindlegs-tail",
          "panel": null,
          "percentXYXY": [
            81.738,
            37.0968,
            89.1446,
            44.0447
          ]
        },
        {
          "id": "deva-1-face-body-ribbons",
          "panel": null,
          "percentXYXY": [
            14.8702,
            3.9702,
            28.5068,
            15.6328
          ]
        },
        {
          "id": "deva-2-face-body-ribbons",
          "panel": null,
          "percentXYXY": [
            27.8838,
            4.2184,
            41.5204,
            18.9826
          ]
        },
        {
          "id": "deva-3-face-body-ribbons",
          "panel": null,
          "percentXYXY": [
            59.4487,
            2.9777,
            72.8084,
            16.3772
          ]
        },
        {
          "id": "deva-4-face-body-ribbons",
          "panel": null,
          "percentXYXY": [
            74.1236,
            2.9777,
            89.3523,
            13.7717
          ]
        },
        {
          "id": "kitten-cap-tassel",
          "panel": null,
          "percentXYXY": [
            33.7676,
            53.3499,
            40.759,
            61.9107
          ]
        },
        {
          "id": "kitten-face-ears",
          "panel": null,
          "percentXYXY": [
            34.8059,
            56.2035,
            41.9357,
            65.2605
          ]
        },
        {
          "id": "kitten-two-closed-eyelids",
          "panel": null,
          "percentXYXY": [
            37.021,
            60.67,
            40.8974,
            62.6551
          ]
        },
        {
          "id": "kitten-two-prayer-paws-forearms",
          "panel": null,
          "percentXYXY": [
            37.2979,
            65.1365,
            42.974,
            72.4566
          ]
        },
        {
          "id": "kitten-robe-seated-body",
          "panel": null,
          "percentXYXY": [
            34.3214,
            65.0124,
            42.5587,
            75.8065
          ]
        },
        {
          "id": "kitten-tail",
          "panel": null,
          "percentXYXY": [
            30.5834,
            63.8958,
            34.7367,
            73.3251
          ]
        },
        {
          "id": "rabbit-two-ears",
          "panel": null,
          "percentXYXY": [
            56.7491,
            52.8536,
            63.3943,
            60.4218
          ]
        },
        {
          "id": "rabbit-face",
          "panel": null,
          "percentXYXY": [
            59.0334,
            59.4293,
            64.2942,
            66.6253
          ]
        },
        {
          "id": "rabbit-two-closed-eyelids",
          "panel": null,
          "percentXYXY": [
            59.4487,
            62.7792,
            63.602,
            64.7643
          ]
        },
        {
          "id": "rabbit-two-prayer-paws-forearms",
          "panel": null,
          "percentXYXY": [
            58.6181,
            66.005,
            64.1558,
            70.5955
          ]
        },
        {
          "id": "rabbit-seated-body",
          "panel": null,
          "percentXYXY": [
            58.2027,
            68.9826,
            64.6403,
            75.3102
          ]
        },
        {
          "id": "blue-bird-whole-body-tail",
          "panel": null,
          "percentXYXY": [
            42.974,
            56.5757,
            49.5501,
            62.0347
          ]
        },
        {
          "id": "blue-bird-face-eye",
          "panel": null,
          "percentXYXY": [
            46.9197,
            56.8238,
            48.9963,
            59.5533
          ]
        },
        {
          "id": "blue-bird-beak",
          "panel": null,
          "percentXYXY": [
            48.7194,
            58.1886,
            49.6193,
            59.6774
          ]
        },
        {
          "id": "blue-bird-two-feet",
          "panel": null,
          "percentXYXY": [
            45.466,
            60.2978,
            47.5426,
            62.1588
          ]
        },
        {
          "id": "drinking-brown-bird-body-tail",
          "panel": null,
          "percentXYXY": [
            49.204,
            55.335,
            52.8035,
            62.1588
          ]
        },
        {
          "id": "drinking-brown-bird-face",
          "panel": null,
          "percentXYXY": [
            49.5501,
            59.0571,
            51.0729,
            62.0347
          ]
        },
        {
          "id": "drinking-brown-bird-beak-in-water",
          "panel": null,
          "percentXYXY": [
            49.9654,
            61.0422,
            50.5884,
            63.1514
          ]
        },
        {
          "id": "drinking-brown-bird-feet",
          "panel": null,
          "percentXYXY": [
            51.0037,
            60.0496,
            52.2497,
            62.0347
          ]
        },
        {
          "id": "yellow-bird-whole-body-tail",
          "panel": null,
          "percentXYXY": [
            53.0111,
            56.3275,
            57.4413,
            62.1588
          ]
        },
        {
          "id": "yellow-bird-face-eye",
          "panel": null,
          "percentXYXY": [
            53.2188,
            56.3275,
            55.157,
            59.4293
          ]
        },
        {
          "id": "yellow-bird-beak",
          "panel": null,
          "percentXYXY": [
            52.7342,
            58.0645,
            53.6341,
            59.4293
          ]
        },
        {
          "id": "yellow-bird-two-feet",
          "panel": null,
          "percentXYXY": [
            54.0494,
            60.2978,
            55.5723,
            62.1588
          ]
        },
        {
          "id": "birdbath-visible-blue-water",
          "panel": null,
          "percentXYXY": [
            44.9122,
            62.0347,
            55.7108,
            64.5161
          ]
        },
        {
          "id": "birdbath-visible-gold-rim-bowl",
          "panel": null,
          "percentXYXY": [
            43.597,
            61.5385,
            56.5414,
            66.3772
          ]
        },
        {
          "id": "boat-visible-left-gunwale",
          "panel": null,
          "percentXYXY": [
            29.822,
            68.7345,
            34.3906,
            74.1935
          ]
        },
        {
          "id": "boat-visible-right-gunwale",
          "panel": null,
          "percentXYXY": [
            64.225,
            68.3623,
            67.8937,
            74.0695
          ]
        },
        {
          "id": "boat-near-left-gunwale",
          "panel": null,
          "percentXYXY": [
            32.1755,
            73.3251,
            42.5587,
            76.9231
          ]
        },
        {
          "id": "boat-near-right-gunwale",
          "panel": null,
          "percentXYXY": [
            57.9951,
            73.3251,
            66.3016,
            76.9231
          ]
        },
        {
          "id": "boat-front-hull-upper",
          "panel": null,
          "percentXYXY": [
            32.1063,
            76.5509,
            66.3016,
            82.6303
          ]
        },
        {
          "id": "boat-front-hull-bottom",
          "panel": null,
          "percentXYXY": [
            35.2905,
            81.5136,
            63.3251,
            86.3524
          ]
        },
        {
          "id": "left-resting-oar-lock",
          "panel": null,
          "percentXYXY": [
            32.1063,
            73.3251,
            34.9444,
            77.1712
          ]
        },
        {
          "id": "left-resting-oar-shaft",
          "panel": null,
          "percentXYXY": [
            30.0297,
            75.6824,
            33.8368,
            81.3896
          ]
        },
        {
          "id": "left-resting-oar-blade",
          "panel": null,
          "percentXYXY": [
            28.0915,
            79.9007,
            31.8294,
            84.9876
          ]
        },
        {
          "id": "right-resting-oar-lock",
          "panel": null,
          "percentXYXY": [
            62.4944,
            73.201,
            65.1941,
            77.1712
          ]
        },
        {
          "id": "right-resting-oar-shaft",
          "panel": null,
          "percentXYXY": [
            63.8789,
            75.5583,
            67.4784,
            81.7618
          ]
        },
        {
          "id": "right-resting-oar-blade",
          "panel": null,
          "percentXYXY": [
            65.8863,
            80.1489,
            69.2089,
            85.4839
          ]
        },
        {
          "id": "pennant-mast",
          "panel": null,
          "percentXYXY": [
            31.068,
            52.6055,
            34.4598,
            72.0844
          ]
        },
        {
          "id": "pennant-visible-cloth",
          "panel": null,
          "percentXYXY": [
            24.3535,
            54.5906,
            32.5216,
            63.3995
          ]
        },
        {
          "id": "visible-halo-left-upper-arc",
          "panel": null,
          "percentXYXY": [
            36.5365,
            51.737,
            39.1669,
            55.4591
          ]
        },
        {
          "id": "visible-halo-left-middle-upper",
          "panel": null,
          "percentXYXY": [
            33.0754,
            55.4591,
            36.4672,
            62.4069
          ]
        },
        {
          "id": "visible-halo-left-middle-lower",
          "panel": null,
          "percentXYXY": [
            29.7528,
            62.2829,
            33.2138,
            69.727
          ]
        },
        {
          "id": "visible-halo-left-lower-arc",
          "panel": null,
          "percentXYXY": [
            27.33,
            69.2308,
            30.0297,
            79.4045
          ]
        },
        {
          "id": "visible-halo-right-upper-arc",
          "panel": null,
          "percentXYXY": [
            60.0025,
            51.737,
            62.356,
            55.2109
          ]
        },
        {
          "id": "visible-halo-right-middle-upper",
          "panel": null,
          "percentXYXY": [
            62.2176,
            54.9628,
            65.4017,
            62.1588
          ]
        },
        {
          "id": "visible-halo-right-middle-lower",
          "panel": null,
          "percentXYXY": [
            65.1249,
            62.0347,
            67.9629,
            69.3548
          ]
        },
        {
          "id": "visible-halo-right-lower-arc",
          "panel": null,
          "percentXYXY": [
            67.6168,
            69.2308,
            70.1088,
            79.1563
          ]
        },
        {
          "id": "visible-halo-waterline-left",
          "panel": null,
          "percentXYXY": [
            20.2002,
            76.3027,
            29.7528,
            79.5285
          ]
        },
        {
          "id": "visible-halo-waterline-right",
          "panel": null,
          "percentXYXY": [
            68.5859,
            76.3027,
            78.2077,
            79.4045
          ]
        },
        {
          "id": "visible-halo-waterline-left-lower",
          "panel": null,
          "percentXYXY": [
            23.5921,
            80.273,
            31.4833,
            83.1266
          ]
        },
        {
          "id": "visible-halo-waterline-right-lower",
          "panel": null,
          "percentXYXY": [
            66.3708,
            80.1489,
            74.539,
            83.1266
          ]
        },
        {
          "id": "visible-halo-waterline-below-hull",
          "panel": null,
          "percentXYXY": [
            32.1755,
            85.3598,
            66.2324,
            88.2134
          ]
        }
      ]
    }
  ],
  "assetGeometry": [
    {
      "scene": "S01",
      "originalRef": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
      "deliverySHA256": "bbdb2fbb663095f1662bb7edf33899f0d29d6a882501ab2f466f986141d1144f",
      "centralRegistration": {
        "coordinateBasis": "original-aspect centered frame, percent0..100",
        "deliveryXYWH": [
          338.3799359658484,
          0,
          1935.2401280683032,
          1080
        ],
        "originalAspect": 1.791889007470651,
        "wideScale": 1.3497033066419606,
        "reviewPixelCropXYXY": [
          338,
          0,
          2274,
          1080
        ]
      },
      "blankBoxes": [
        {
          "id": "dharma-follower",
          "box": [
            31.552676857918073,
            15.74074074074074,
            47.41634129662718,
            27.314814814814813
          ]
        },
        {
          "id": "faith-follower",
          "box": [
            31.035945117243507,
            64.9074074074074,
            45.55610703019875,
            74.9074074074074
          ]
        },
        {
          "id": "stream-entry",
          "box": [
            52.8420245737101,
            20.833333333333332,
            67.15549379039552,
            30.462962962962962
          ]
        },
        {
          "id": "nirvana",
          "box": [
            77.74849447422409,
            33.61111111111111,
            95.3690468312267,
            44.07407407407407
          ]
        }
      ]
    },
    {
      "scene": "S02",
      "originalRef": "../../docs/four-purities-six-recollections/assets/IMG_0395.jpeg",
      "deliverySHA256": "f26abea3b9889a7a50dc444bf91cecc78c5f9b206863de4c37144d734607e525",
      "centralRegistration": {
        "coordinateBasis": "original-aspect centered frame, percent0..100",
        "deliveryXYWH": [
          338.5,
          0,
          1935.0,
          1080
        ],
        "originalAspect": 1.7916666666666667,
        "wideScale": 1.3498708010335918,
        "reviewPixelCropXYXY": [
          338,
          0,
          2274,
          1080
        ]
      },
      "blankBoxes": [
        {
          "id": "associate-good-friends",
          "box": [
            2.403101,
            19.074074,
            20.956072,
            28.703704
          ]
        },
        {
          "id": "hear-true-teaching",
          "box": [
            -1.059432,
            66.666667,
            19.302326,
            76.666667
          ]
        },
        {
          "id": "careful-attention",
          "box": [
            46.640827,
            21.481481,
            65.658915,
            31.944444
          ]
        },
        {
          "id": "practice-in-accordance",
          "box": [
            84.935401,
            49.444444,
            101.679587,
            63.055556
          ]
        }
      ]
    },
    {
      "scene": "S03",
      "originalRef": "../../docs/four-purities-six-recollections/assets/IMG_0396.jpeg",
      "deliverySHA256": "01e43268e2d849e9633eae878156212b2ccac34e7b7201c047ed4010184b46ad",
      "centralRegistration": {
        "coordinateBasis": "original-aspect centered frame, percent0..100",
        "deliveryXYWH": [
          338.5,
          0,
          1935.0,
          1080
        ],
        "originalAspect": 1.7916666666666667,
        "wideScale": 1.3498708010335918,
        "reviewPixelCropXYXY": [
          338,
          0,
          2274,
          1080
        ]
      },
      "blankBoxes": []
    },
    {
      "scene": "S04",
      "originalRef": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
      "deliverySHA256": "0d5a2d4129aff7708b2b5c0fd1de43b3dce4e81674add0ba87e5092b8e89dc6a",
      "centralRegistration": {
        "coordinateBasis": "original-aspect centered frame, percent0..100",
        "deliveryXYWH": [
          338.5,
          0,
          1935.0,
          1080
        ],
        "originalAspect": 1.7916666666666667,
        "wideScale": 1.3498708010335918,
        "reviewPixelCropXYXY": [
          338,
          0,
          2274,
          1080
        ]
      },
      "blankBoxes": []
    },
    {
      "scene": "S05",
      "originalRef": "../../docs/four-purities-six-recollections/assets/IMG_0399.jpeg",
      "deliverySHA256": "711ff57bf4bccbf7768354669613c5f52d83fcb10b83b75b828094a330dc0a62",
      "centralRegistration": {
        "coordinateBasis": "original-aspect centered frame, percent0..100",
        "deliveryXYWH": [
          338.5,
          0,
          1935,
          1080
        ],
        "originalAspect": 1.7916666666666667,
        "wideScale": 1.3498708010335918,
        "reviewPixelCropXYXY": [
          338,
          0,
          2274,
          1080
        ],
        "reviewCropDisclosure": "Enclosing floor/ceil integer crop of the exact source-aspect center; direct decoded final JPEG pixels with no resampling."
      },
      "blankBoxes": []
    },
    {
      "scene": "S06",
      "originalRef": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
      "deliverySHA256": "ec04b7d5252e2ccc93c0b51262745896b596efb423abc45f0aab8a21860029de",
      "centralRegistration": {
        "coordinateBasis": "original-aspect centered frame, percent0..100",
        "deliveryXYWH": [
          338.3799359658484,
          0,
          1935.2401280683032,
          1080
        ],
        "originalAspect": 1.791889007470651,
        "wideScale": 1.3497033066419606,
        "reviewPixelCropXYXY": [
          338,
          0,
          2274,
          1080
        ],
        "reviewCropDisclosure": "Enclosing floor/ceil integer crop of the exact source-aspect center; direct decoded final JPEG pixels with no resampling."
      },
      "blankBoxes": []
    },
    {
      "scene": "S07",
      "originalRef": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
      "deliverySHA256": "0d6eef08b9a8c6a2605def188daba5339410cd388b4a7460ef9f070b8d9e8084",
      "centralRegistration": {
        "coordinateBasis": "original-aspect centered frame, percent0..100",
        "deliveryXYWH": [
          338.5,
          0,
          1935.0,
          1080
        ],
        "originalAspect": 1.7916666666666667,
        "wideScale": 1.3498708010335918,
        "reviewPixelCropXYXY": [
          338,
          0,
          2274,
          1080
        ],
        "reviewCropDisclosure": "Enclosing floor/ceil integer crop of the exact source-aspect center; direct decoded final JPEG pixels with no resampling."
      },
      "blankBoxes": []
    },
    {
      "scene": "S08",
      "originalRef": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
      "deliverySHA256": "c1044c908bc40fe2f1341b785464986a6e819371da29f485d3fab14774170b3d",
      "centralRegistration": {
        "coordinateBasis": "original-aspect centered frame, percent0..100",
        "deliveryXYWH": [
          338.9562433297758,
          0,
          1934.0875133404484,
          1080
        ],
        "originalAspect": 1.7908217716115262,
        "wideScale": 1.350507659029709,
        "reviewPixelCropXYXY": [
          338,
          0,
          2274,
          1080
        ],
        "reviewCropDisclosure": "Enclosing floor/ceil integer crop of the exact source-aspect center; direct decoded final JPEG pixels with no resampling."
      },
      "blankBoxes": [
        {
          "id": "recollection-dhamma",
          "box": [
            13.13507,
            37.87037,
            30.507604,
            45.277778
          ]
        },
        {
          "id": "recollection-devas",
          "box": [
            57.083444,
            17.962963,
            71.302035,
            24.907407
          ]
        },
        {
          "id": "recollection-sangha",
          "box": [
            72.336114,
            45.555556,
            89.915464,
            52.962963
          ]
        },
        {
          "id": "recollection-buddha",
          "box": [
            38.314903,
            43.796296,
            60.495906,
            50.37037
          ]
        },
        {
          "id": "recollection-generosity",
          "box": [
            43.537004,
            67.407407,
            56.618108,
            74.166667
          ]
        },
        {
          "id": "recollection-ethics",
          "box": [
            72.491226,
            66.388889,
            90.380799,
            73.240741
          ]
        }
      ]
    }
  ]
};
  const ART = [
  {
    "image": "../../docs/four-purities-six-recollections/assets/S01-corrected.png",
    "key": "S01",
    "ratio": 1.791889007470651,
    "wide": "images/wide/S01-tone-v3.webp?v=purities-tone-20261212-1"
  },
  {
    "image": "../../docs/four-purities-six-recollections/assets/IMG_0395.jpeg",
    "key": "S02",
    "ratio": 1.7916666666666667,
    "wide": "images/wide/S02-tone-v3.webp?v=purities-tone-20261212-1"
  },
  {
    "image": "../../docs/four-purities-six-recollections/assets/IMG_0396.jpeg",
    "key": "S03",
    "ratio": 1.7916666666666667,
    "wide": "images/wide/S03-tone-v2.webp?v=purities-tone-20261212-1"
  },
  {
    "image": "../../docs/four-purities-six-recollections/assets/IMG_0397.jpeg",
    "key": "S04",
    "ratio": 1.7916666666666667,
    "wide": "images/wide/S04-tone-v2.webp?v=purities-tone-20261212-1"
  },
  {
    "image": "../../docs/four-purities-six-recollections/assets/IMG_0399.jpeg",
    "key": "S05",
    "ratio": 1.7916666666666667,
    "wide": "images/wide/S05-tone-v2.webp?v=purities-tone-20261212-1"
  },
  {
    "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/274BF7CF-9EEF-438B-BA22-767002BDA676.PNG",
    "key": "S06",
    "ratio": 1.791889007470651,
    "wide": "images/wide/S06-tone-v2.webp?v=purities-tone-20261212-1"
  },
  {
    "image": "../../docs/four-purities-six-recollections/assets/IMG_0401.jpeg",
    "key": "S07",
    "ratio": 1.7916666666666667,
    "wide": "images/wide/S07-tone-v2.webp?v=purities-tone-20261212-1"
  },
  {
    "image": "../../docs/four-purities-six-recollections/assets/approved-replacements/2026-11-28-monk-limbs/315A7E03-BF5A-4E7F-959B-E5EC0A6DD298.PNG",
    "key": "S08",
    "ratio": 1.7908217716115262,
    "wide": "images/wide/S08-tone-v3.webp?v=purities-tone-20261212-1"
  }
];
  const ARTWORK_DESCRIPTIONS = {
  "S01": "小貓隨法行、兔子隨信行，兩條溪流合入須陀洹與涅槃的主流；原圖四處標示完整保留。",
  "S02": "船上小貓與兔子，四張木牌分別寫親近善友、聽聞正法、內正思惟、法次法向。",
  "S03": "左邊轉輪王坐在雲上寶座、下方漩渦；右邊衣著樸素的兔子在金色光罩中讀書。",
  "S04": "遠方佛像放射光芒，湖面小船載著小貓與兔子。",
  "S05": "書本發出光芒，小貓望遠方、兔子手捧清水，乘船航行。",
  "S06": "小貓與兔子合掌乘船，右上鹿、象與田地完整可見。",
  "S07": "小貓持望遠鏡與兔子乘船，白色金光罩護住船身。",
  "S08": "小船航行在波浪中，六張原圖木牌：念佛、念法、念僧、念戒、念施、念天。",
  "END": "沿用六念完整原圖，覆蓋六成五暗幕，顯示兩行收尾語。"
};
  const WIDE_SCALE = 2612 / (1080 * (1376 / 768));
  const WIDE_IMAGES = new Set(ART.filter(item => item.wide).map(item => item.key));
  function normalizeLang(raw) {
    const value = typeof raw === 'string' ? raw.trim().toLowerCase() : '';
    if (['zh-hans','zh-cn','zh-sg','hans'].includes(value)) return 'zh-Hans';
    if (value === 'en' || value.startsWith('en-')) return 'en';
    if (['ja','jp','jpn'].includes(value) || value.startsWith('ja-')) return 'ja';
    return 'zh-Hant';
  }
  function resolveLang() {
    // An explicit book query wins; the matching outer reader supplies a fallback.
    try { const query = new URLSearchParams(location.search).get('lang'); if (query) return normalizeLang(query); } catch {}
    try {
      if (window.parent !== window) {
        const parentURL = new URL(window.parent.location.href);
        if (parentURL.origin === location.origin && parentURL.pathname.endsWith('/game_antigravity/reader.html') && parentURL.searchParams.get('book') === 'four-purities-six-recollections') {
          const query = parentURL.searchParams.get('lang'); if (query) return normalizeLang(query);
        }
      }
    } catch { /* Cross-origin embeds do not supply a preference. */ }
    try { const prefs = JSON.parse(localStorage.getItem('sutrazen.ag.prefs.v1') || 'null'); if (prefs?.lang) return normalizeLang(prefs.lang); } catch {}
    return 'zh-Hant';
  }
  function artKey(name) {
    const clean = String(name || '').split(/[?#]/)[0];
    let resolved = '';
    try { resolved = new URL(clean,location.href).pathname; } catch {}
    const item = ART.find(item => item.image === clean || item.key === clean || (resolved && new URL(item.image,location.href).pathname === resolved));
    return item?.key || clean.split('/').pop().replace(/\.(?:webp|jpe?g|png)$/i,'').replace(/-wide$/,'');
  }
  function getArtRatio(name) { return ART.find(item => item.key === artKey(name))?.ratio || 1376 / 768; }
  function getWideSrc(name) { return ART.find(item => item.key === artKey(name))?.wide || ''; }
  function getWideScale(name) { return 2612 / (1080 * getArtRatio(name)); }
  function getUI(lang) {
    const value = UI[normalizeLang(lang)];
    return {...value,pagePos:(i,n) => value.pagePos.replace('{i}',String(i)).replace('{n}',String(n))};
  }
  function getLocalizedPages(basePages,lang) {
    const normalized = normalizeLang(lang);
    if (normalized === 'zh-Hant') return basePages;
    const edition = EDITIONS[normalized];
    if (!edition || edition.pages.length !== basePages.length) throw new Error('Four Purities requires a complete 95-page translation.');
    return basePages.map((base,index) => {
      const translated = edition.pages[index];
      if (!translated || !Array.isArray(translated.lines) || translated.lines.length !== base.lines.length) throw new Error('Four Purities translation changed an authored paragraph break.');
      return {...base,title:translated.title,lines:translated.lines,verse:translated.verse,
        verseLabel:translated.verseLabel || '',source:translated.source,
        sourceLabel:translated.sourceLabel,quoteId:translated.quoteId};
    });
  }
  function getSceneTitle(scene,lang,fallback) { return EDITIONS[normalizeLang(lang)]?.sceneTitles?.[String(scene)] || fallback; }
  function getArtworkDescription(scene,lang,fallback) { return EDITIONS[normalizeLang(lang)]?.artworkDescriptions?.[String(scene)] || ARTWORK_DESCRIPTIONS[scene] || fallback || ''; }
  function getLabel(text,lang) {
    const normalized = normalizeLang(lang);
    if (normalized === 'zh-Hant') return {text};
    const edition = EDITIONS[normalized];
    const value = edition?.stringMap?.[text] || edition?.labels?.[text];
    const ruby = edition?.rubyLabels?.[text];
    if (!value) throw new Error('Missing Four Purities label translation: ' + text);
    return typeof value === 'string' ? {text:value,...(ruby ? {html:ruby} : {})} : {...value};
  }
  function getLocalizedOverlays(baseOverlays,lang) {
    if (normalizeLang(lang) === 'zh-Hant') return baseOverlays;
    return baseOverlays.map(base => ({...base,text:getLabel(base.text,lang).text}));
  }
  function getSceneArtLabels(name,lang) {
    const normalized = normalizeLang(lang), key = artKey(name);
    return (ART_LAYOUT.inscriptions || []).filter(item => artKey(item.scene) === key).map(item => {
      const explicit = item.text?.[normalized];
      const label = explicit ? (typeof explicit === 'string' ? {text:explicit} : explicit) : getLabel(item.labelKey,normalized);
      const native = normalized === 'zh-Hant' ? item.nativeText : normalized === 'zh-Hans' && item.nativeHansText ? item.nativeHansText : null;
      return {...item,size:item.sizes?.[normalized] || item.size || 3,...item.languages?.[normalized],...label,...(native ? {text:native,html:null} : {})};
    });
  }
  function getTeachingArtLayout(scene,overlayId,lang) {
    const layout = (ART_LAYOUT.teaching || []).find(item => item.scene === String(scene) && item.overlayId === overlayId);
    if (!layout) return null;
    const variant = layout.languages?.[normalizeLang(lang)] || {};
    return {...layout,...variant,portrait:{...layout.portrait,...variant.portrait}};
  }
  return Object.freeze({SUPPORTED,WIDE_SCALE,WIDE_IMAGES,normalizeLang,resolveLang,getUI,getLocalizedPages,
    getSceneTitle,getArtworkDescription,getLabel,getLocalizedOverlays,getWideSrc,getWideScale,getArtRatio,getSceneArtLabels,getTeachingArtLayout});

})();
