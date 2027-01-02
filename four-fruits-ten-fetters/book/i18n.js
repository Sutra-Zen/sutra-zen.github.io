// Four-language presentation of the unchanged authored picture book.
window.FOUR_FRUITS_I18N = (() => {
  const BOOK_ID = "four-fruits-ten-fetters";
  const PAGE_COUNT = 75;
  const SUPPORTED = [
  "zh-Hant",
  "zh-Hans",
  "en",
  "ja"
];
  const UI = {
  "zh-Hant": {
    "docTitle": "四向四果與十結｜SutraZen 翻頁繪本",
    "h1": "四向四果與十結翻頁繪本",
    "backPortrait": "‹ 四向四果與十結導讀",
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
    "originalSuffix": "，原始插畫",
    "readingPanelPrefix": "，目前閱讀：",
    "additionalSource": "查看經典出處 · "
  },
  "zh-Hans": {
    "docTitle": "四向四果与十结｜SutraZen 翻页绘本",
    "h1": "四向四果与十结翻页绘本",
    "backPortrait": "‹ 四向四果与十结导读",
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
    "originalSuffix": "，原始插画",
    "readingPanelPrefix": "，目前阅读：",
    "additionalSource": "查看经典出处 · "
  },
  "en": {
    "docTitle": "Four Paths, Four Fruits, and Ten Fetters | SutraZen Picture Book",
    "h1": "Four Paths, Four Fruits, and Ten Fetters Picture Book",
    "backPortrait": "‹ Four Paths and Fruits Guide",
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
    "originalSuffix": "; original illustration",
    "readingPanelPrefix": "; currently reading: ",
    "additionalSource": "Canonical source · "
  },
  "ja": {
    "docTitle": "四向四果と十結｜SutraZen 絵本リーダー",
    "h1": "四向四果と十結 絵本リーダー",
    "backPortrait": "‹ 四向四果と十結ガイド",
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
    "originalSuffix": "、原画イラスト",
    "readingPanelPrefix": "、現在読む場面：",
    "additionalSource": "原典・出典 · "
  }
};
  const EDITIONS = {
  "zh-Hans": {
    "lang": "zh-Hans",
    "bookTitle": "四向四果与十结",
    "totalPages": 75,
    "pages": [
      {
        "scene": "S01",
        "subtitle": 1,
        "at": "00:00",
        "title": "彼岸是什么",
        "lines": [
          "学习佛法的过程中，经常会听到一个词，叫做「度过生死河流，到达彼岸」。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s01.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "涅槃者，贪欲永尽，瞋恚永尽，愚痴永尽，一切诸烦恼永尽，是名涅槃。",
        "verseLabel": "《杂阿含经》第490经",
        "scriptureCue": "SA490",
        "scriptureCueAt": "00:00",
        "source": "../#sa490"
      },
      {
        "scene": "S01",
        "subtitle": 2,
        "at": "00:08",
        "title": "彼岸是什么",
        "lines": [
          "很多读者可能会好奇：「到底要修到什么程度，才算是真正到了彼岸呢？"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s01.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "涅槃者，贪欲永尽，瞋恚永尽，愚痴永尽，一切诸烦恼永尽，是名涅槃。",
        "verseLabel": "《杂阿含经》第490经",
        "scriptureCue": "SA490",
        "scriptureCueAt": "00:00",
        "source": "../#sa490"
      },
      {
        "scene": "S01",
        "subtitle": 3,
        "at": "00:14",
        "title": "彼岸是什么",
        "lines": [
          "到了彼岸之后，是不是会飞天遁地，或者跑到某个神秘的仙境呢？」"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s01.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "涅槃者，贪欲永尽，瞋恚永尽，愚痴永尽，一切诸烦恼永尽，是名涅槃。",
        "verseLabel": "《杂阿含经》第490经",
        "scriptureCue": "SA490",
        "scriptureCueAt": "00:00",
        "source": "../#sa490"
      },
      {
        "scene": "S01",
        "subtitle": 4,
        "at": "00:20",
        "title": "彼岸是什么",
        "lines": [
          "其实，佛陀的智慧大弟子舍利弗，曾给过一个非常明确又踏实的答案。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s01.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "涅槃者，贪欲永尽，瞋恚永尽，愚痴永尽，一切诸烦恼永尽，是名涅槃。",
        "verseLabel": "《杂阿含经》第490经",
        "scriptureCue": "SA490",
        "scriptureCueAt": "00:00",
        "source": "../#sa490"
      },
      {
        "scene": "S01",
        "subtitle": 5,
        "at": "00:28",
        "title": "彼岸是什么",
        "lines": [
          "他说：「所谓涅槃，也就是到彼岸，"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s01.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "涅槃者，贪欲永尽，瞋恚永尽，愚痴永尽，一切诸烦恼永尽，是名涅槃。",
        "verseLabel": "《杂阿含经》第490经",
        "scriptureCue": "SA490",
        "scriptureCueAt": "00:00",
        "source": "../#sa490"
      },
      {
        "scene": "S01",
        "subtitle": 6,
        "at": "00:32",
        "title": "彼岸是什么",
        "lines": [
          "就是贪欲永尽、瞋恚永尽、愚痴永尽，一切诸烦恼永尽。」"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s01.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "涅槃者，贪欲永尽，瞋恚永尽，愚痴永尽，一切诸烦恼永尽，是名涅槃。",
        "verseLabel": "《杂阿含经》第490经",
        "scriptureCue": "SA490",
        "scriptureCueAt": "00:00",
        "source": "../#sa490"
      },
      {
        "scene": "S02",
        "subtitle": 1,
        "at": "00:38",
        "title": "断开十结",
        "lines": [
          "许多人以为，佛教的「涅槃」或「灭谛」，"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s02.webp",
        "dimensions": [
          1375,
          768
        ],
        "verse": "复有五法，谓五下结：身见结、戒盗结、疑结、贪欲结、瞋恚结。\n\n复有五法，谓五上结：色爱、无色爱、无明、慢、掉。",
        "verseLabel": "《长阿含经》第9经〈众集经〉",
        "scriptureCue": "DA・眾集經",
        "scriptureCueAt": "00:38",
        "source": "../#da9"
      },
      {
        "scene": "S02",
        "subtitle": 2,
        "at": "00:42",
        "title": "断开十结",
        "lines": [
          "是获得某种神奇的超能力，或是飞升到某个神秘的地方。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s02.webp",
        "dimensions": [
          1375,
          768
        ],
        "verse": "复有五法，谓五下结：身见结、戒盗结、疑结、贪欲结、瞋恚结。\n\n复有五法，谓五上结：色爱、无色爱、无明、慢、掉。",
        "verseLabel": "《长阿含经》第9经〈众集经〉",
        "scriptureCue": "DA・眾集經",
        "scriptureCueAt": "00:38",
        "source": "../#da9"
      },
      {
        "scene": "S02",
        "subtitle": 3,
        "at": "00:48",
        "title": "断开十结",
        "lines": [
          "但其实，解脱的重点不在于「获得」什么，反而是「舍去」什么。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s02.webp",
        "dimensions": [
          1375,
          768
        ],
        "verse": "复有五法，谓五下结：身见结、戒盗结、疑结、贪欲结、瞋恚结。\n\n复有五法，谓五上结：色爱、无色爱、无明、慢、掉。",
        "verseLabel": "《长阿含经》第9经〈众集经〉",
        "scriptureCue": "DA・眾集經",
        "scriptureCueAt": "00:38",
        "source": "../#da9"
      },
      {
        "scene": "S02",
        "subtitle": 4,
        "at": "00:54",
        "title": "断开十结",
        "lines": [
          "这是一场彻头彻尾的「减法净化工程」。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s02.webp",
        "dimensions": [
          1375,
          768
        ],
        "verse": "复有五法，谓五下结：身见结、戒盗结、疑结、贪欲结、瞋恚结。\n\n复有五法，谓五上结：色爱、无色爱、无明、慢、掉。",
        "verseLabel": "《长阿含经》第9经〈众集经〉",
        "scriptureCue": "DA・眾集經",
        "scriptureCueAt": "00:38",
        "source": "../#da9"
      },
      {
        "scene": "S02",
        "subtitle": 5,
        "at": "00:58",
        "title": "断开十结",
        "lines": [
          "真正的解脱，就是精确且不可逆转地，"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s02.webp",
        "dimensions": [
          1375,
          768
        ],
        "verse": "复有五法，谓五下结：身见结、戒盗结、疑结、贪欲结、瞋恚结。\n\n复有五法，谓五上结：色爱、无色爱、无明、慢、掉。",
        "verseLabel": "《长阿含经》第9经〈众集经〉",
        "scriptureCue": "DA・眾集經",
        "scriptureCueAt": "00:38",
        "source": "../#da9"
      },
      {
        "scene": "S02",
        "subtitle": 6,
        "at": "01:02",
        "title": "断开十结",
        "lines": [
          "切断将我们绑在生死轮回中的十条心理锁链。这在佛法中，被称为「十结」。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s02.webp",
        "dimensions": [
          1375,
          768
        ],
        "verse": "复有五法，谓五下结：身见结、戒盗结、疑结、贪欲结、瞋恚结。\n\n复有五法，谓五上结：色爱、无色爱、无明、慢、掉。",
        "verseLabel": "《长阿含经》第9经〈众集经〉",
        "scriptureCue": "DA・眾集經",
        "scriptureCueAt": "00:38",
        "source": "../#da9"
      },
      {
        "scene": "S02",
        "subtitle": 7,
        "at": "01:10",
        "title": "断开十结",
        "lines": [
          "它们包含了将我们绑在欲界的「五下分结」：身见、戒取、疑、贪欲、瞋恚；"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s02.webp",
        "dimensions": [
          1375,
          768
        ],
        "verse": "复有五法，谓五下结：身见结、戒盗结、疑结、贪欲结、瞋恚结。\n\n复有五法，谓五上结：色爱、无色爱、无明、慢、掉。",
        "verseLabel": "《长阿含经》第9经〈众集经〉",
        "scriptureCue": "DA・眾集經",
        "scriptureCueAt": "00:38",
        "source": "../#da9"
      },
      {
        "scene": "S02",
        "subtitle": 8,
        "at": "01:18",
        "title": "断开十结",
        "lines": [
          "以及潜藏在更深层意识中的五上分结：色爱、无色爱、憍慢、掉举、无明。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s02.webp",
        "dimensions": [
          1375,
          768
        ],
        "verse": "复有五法，谓五下结：身见结、戒盗结、疑结、贪欲结、瞋恚结。\n\n复有五法，谓五上结：色爱、无色爱、无明、慢、掉。",
        "verseLabel": "《长阿含经》第9经〈众集经〉",
        "scriptureCue": "DA・眾集經",
        "scriptureCueAt": "00:38",
        "source": "../#da9"
      },
      {
        "scene": "S03",
        "subtitle": 1,
        "at": "01:26",
        "title": "四种姓",
        "lines": [
          "这条切断锁链的道路，对所有人都是敞开的。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s03.webp",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "婆悉咤！诸婆罗门种、居士、首陀罗种亦应如是笃信于佛、信法、信众，成就圣戒。",
        "verseLabel": "《长阿含经》第5经〈初小缘经〉",
        "scriptureCue": "DA・初小緣經",
        "scriptureCueAt": "01:26",
        "source": "../#da5"
      },
      {
        "scene": "S03",
        "subtitle": 2,
        "at": "01:30",
        "title": "四种姓",
        "lines": [
          "在《长阿含经·初小缘经》中，佛陀打破了当时社会的种姓阶级神话。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s03.webp",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "婆悉咤！诸婆罗门种、居士、首陀罗种亦应如是笃信于佛、信法、信众，成就圣戒。",
        "verseLabel": "《长阿含经》第5经〈初小缘经〉",
        "scriptureCue": "DA・初小緣經",
        "scriptureCueAt": "01:26",
        "source": "../#da5"
      },
      {
        "scene": "S03",
        "subtitle": 3,
        "at": "01:36",
        "title": "四种姓",
        "lines": [
          "他宣告：不论是出身于高贵的刹帝利、婆罗门，还是平民的居士、首陀罗；"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s03.webp",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "婆悉咤！诸婆罗门种、居士、首陀罗种亦应如是笃信于佛、信法、信众，成就圣戒。",
        "verseLabel": "《长阿含经》第5经〈初小缘经〉",
        "scriptureCue": "DA・初小緣經",
        "scriptureCueAt": "01:26",
        "source": "../#da5"
      },
      {
        "scene": "S04",
        "subtitle": 1,
        "at": "01:44",
        "title": "同一条修行路",
        "lines": [
          "只要能笃信佛、法、僧三宝，成就圣戒，"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s04.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "婆悉咤！诸婆罗门种、居士、首陀罗种亦应如是笃信于佛、信法、信众，成就圣戒。",
        "verseLabel": "《长阿含经》第5经〈初小缘经〉",
        "scriptureCue": "DA・初小緣經",
        "scriptureCueAt": "01:44",
        "source": "../#da5"
      },
      {
        "scene": "S04",
        "subtitle": 2,
        "at": "01:50",
        "title": "同一条修行路",
        "lines": [
          "都能平等地进入「四向四果」的修行阶位。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s04.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "婆悉咤！诸婆罗门种、居士、首陀罗种亦应如是笃信于佛、信法、信众，成就圣戒。",
        "verseLabel": "《长阿含经》第5经〈初小缘经〉",
        "scriptureCue": "DA・初小緣經",
        "scriptureCueAt": "01:44",
        "source": "../#da5"
      },
      {
        "scene": "S04",
        "subtitle": 3,
        "at": "01:54",
        "title": "同一条修行路",
        "lines": [
          "这不仅是客观衡量修证境界的标准，更是佛教众生平等理念的最具体实践。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s04.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "婆悉咤！诸婆罗门种、居士、首陀罗种亦应如是笃信于佛、信法、信众，成就圣戒。",
        "verseLabel": "《长阿含经》第5经〈初小缘经〉",
        "scriptureCue": "DA・初小緣經",
        "scriptureCueAt": "01:44",
        "source": "../#da5"
      },
      {
        "scene": "S04",
        "subtitle": 4,
        "at": "02:02",
        "title": "同一条修行路",
        "lines": [
          "因为真正的尊贵，来自于内心的净化，而非外在的血统。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s04.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "婆悉咤！诸婆罗门种、居士、首陀罗种亦应如是笃信于佛、信法、信众，成就圣戒。",
        "verseLabel": "《长阿含经》第5经〈初小缘经〉",
        "scriptureCue": "DA・初小緣經",
        "scriptureCueAt": "01:44",
        "source": "../#da5"
      },
      {
        "scene": "S05",
        "subtitle": 1,
        "at": "02:06",
        "title": "凡夫绕柱",
        "lines": [
          "凡夫就像一只狗，被名为「贪爱」的皮带，"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s05.webp",
        "dimensions": [
          1375,
          768
        ],
        "verse": "比丘！譬如狗子系柱，彼系不断，长夜绕柱，轮回而转。如是，比丘！愚夫众生不如实知色、色集、色灭、色味、色患、色离，长夜轮回，顺色而转。如是不如实知受、想、行、识、识集、识灭、识味、识患、识离，长夜轮回，顺识而转。",
        "verseLabel": "《杂阿含经》第266经",
        "scriptureCue": "SA266",
        "scriptureCueAt": "02:06",
        "source": "../#sa266"
      },
      {
        "scene": "S05",
        "subtitle": 2,
        "at": "02:12",
        "title": "凡夫绕柱",
        "lines": [
          "紧紧拴在代表我们身心的「五受阴」这根柱子上。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s05.webp",
        "dimensions": [
          1375,
          768
        ],
        "verse": "比丘！譬如狗子系柱，彼系不断，长夜绕柱，轮回而转。如是，比丘！愚夫众生不如实知色、色集、色灭、色味、色患、色离，长夜轮回，顺色而转。如是不如实知受、想、行、识、识集、识灭、识味、识患、识离，长夜轮回，顺识而转。",
        "verseLabel": "《杂阿含经》第266经",
        "scriptureCue": "SA266",
        "scriptureCueAt": "02:06",
        "source": "../#sa266"
      },
      {
        "scene": "S05",
        "subtitle": 3,
        "at": "02:16",
        "title": "凡夫绕柱",
        "lines": [
          "无论怎么用力奔跑，都只能盲目地绕著圈圈，不断在生死之流中轮回。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s05.webp",
        "dimensions": [
          1375,
          768
        ],
        "verse": "比丘！譬如狗子系柱，彼系不断，长夜绕柱，轮回而转。如是，比丘！愚夫众生不如实知色、色集、色灭、色味、色患、色离，长夜轮回，顺色而转。如是不如实知受、想、行、识、识集、识灭、识味、识患、识离，长夜轮回，顺识而转。",
        "verseLabel": "《杂阿含经》第266经",
        "scriptureCue": "SA266",
        "scriptureCueAt": "02:06",
        "source": "../#sa266"
      },
      {
        "scene": "S06",
        "subtitle": 1,
        "at": "02:22",
        "title": "初果须陀洹",
        "lines": [
          "解脱的第一关，称为初果「须陀洹」。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s06.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "彼云何名为似黄蓝花沙门？或有一人，断三结使，成须陀洹不退转法，必至涅槃，极迟经七死七生；或复家家、一种，犹如黄蓝之花朝取暮长。此比丘亦复如是，三结使尽，成须陀洹，不退转法必至涅槃，极迟至七死七生，若求方便勇猛意者，家家、一种便成道迹，是谓名为黄蓝花沙门。",
        "verseLabel": "《增壹阿含经》28.7 · 黄蓝花沙门",
        "scriptureCue": "EA・黃藍花沙門",
        "scriptureCueAt": "02:22",
        "source": "../#ea28-7"
      },
      {
        "scene": "S06",
        "subtitle": 2,
        "at": "02:26",
        "title": "初果须陀洹",
        "lines": [
          "修行人在这里断了前三个结：破除了以为有恒常自我的「身见」，"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s06.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "彼云何名为似黄蓝花沙门？或有一人，断三结使，成须陀洹不退转法，必至涅槃，极迟经七死七生；或复家家、一种，犹如黄蓝之花朝取暮长。此比丘亦复如是，三结使尽，成须陀洹，不退转法必至涅槃，极迟至七死七生，若求方便勇猛意者，家家、一种便成道迹，是谓名为黄蓝花沙门。",
        "verseLabel": "《增壹阿含经》28.7 · 黄蓝花沙门",
        "scriptureCue": "EA・黃藍花沙門",
        "scriptureCueAt": "02:22",
        "source": "../#ea28-7"
      },
      {
        "scene": "S06",
        "subtitle": 3,
        "at": "02:34",
        "title": "初果须陀洹",
        "lines": [
          "不再迷信盲目仪式的「戒禁取」，以及断除了对真理的「疑」。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s06.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "彼云何名为似黄蓝花沙门？或有一人，断三结使，成须陀洹不退转法，必至涅槃，极迟经七死七生；或复家家、一种，犹如黄蓝之花朝取暮长。此比丘亦复如是，三结使尽，成须陀洹，不退转法必至涅槃，极迟至七死七生，若求方便勇猛意者，家家、一种便成道迹，是谓名为黄蓝花沙门。",
        "verseLabel": "《增壹阿含经》28.7 · 黄蓝花沙门",
        "scriptureCue": "EA・黃藍花沙門",
        "scriptureCueAt": "02:22",
        "source": "../#ea28-7"
      },
      {
        "scene": "S06",
        "subtitle": 4,
        "at": "02:38",
        "title": "初果须陀洹",
        "lines": [
          "这就像那只被拴在柱子上的狗，终于被智慧之剑切断了皮带，不再盲目打转。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s06.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "彼云何名为似黄蓝花沙门？或有一人，断三结使，成须陀洹不退转法，必至涅槃，极迟经七死七生；或复家家、一种，犹如黄蓝之花朝取暮长。此比丘亦复如是，三结使尽，成须陀洹，不退转法必至涅槃，极迟至七死七生，若求方便勇猛意者，家家、一种便成道迹，是谓名为黄蓝花沙门。",
        "verseLabel": "《增壹阿含经》28.7 · 黄蓝花沙门",
        "scriptureCue": "EA・黃藍花沙門",
        "scriptureCueAt": "02:22",
        "source": "../#ea28-7"
      },
      {
        "scene": "S06",
        "subtitle": 5,
        "at": "02:46",
        "title": "初果须陀洹",
        "lines": [
          "佛陀形容初果圣者就像是「黄蓝花」，"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s06.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "彼云何名为似黄蓝花沙门？或有一人，断三结使，成须陀洹不退转法，必至涅槃，极迟经七死七生；或复家家、一种，犹如黄蓝之花朝取暮长。此比丘亦复如是，三结使尽，成须陀洹，不退转法必至涅槃，极迟至七死七生，若求方便勇猛意者，家家、一种便成道迹，是谓名为黄蓝花沙门。",
        "verseLabel": "《增壹阿含经》28.7 · 黄蓝花沙门",
        "scriptureCue": "EA・黃藍花沙門",
        "scriptureCueAt": "02:22",
        "source": "../#ea28-7"
      },
      {
        "scene": "S06",
        "subtitle": 6,
        "at": "02:50",
        "title": "初果须陀洹",
        "lines": [
          "即使在早晨被采摘，到了晚上依然能继续生长发育。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s06.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "彼云何名为似黄蓝花沙门？或有一人，断三结使，成须陀洹不退转法，必至涅槃，极迟经七死七生；或复家家、一种，犹如黄蓝之花朝取暮长。此比丘亦复如是，三结使尽，成须陀洹，不退转法必至涅槃，极迟至七死七生，若求方便勇猛意者，家家、一种便成道迹，是谓名为黄蓝花沙门。",
        "verseLabel": "《增壹阿含经》28.7 · 黄蓝花沙门",
        "scriptureCue": "EA・黃藍花沙門",
        "scriptureCueAt": "02:22",
        "source": "../#ea28-7"
      },
      {
        "scene": "S06",
        "subtitle": 7,
        "at": "02:56",
        "title": "初果须陀洹",
        "lines": [
          "这象征著他们道心坚固，生生不息，已步入解脱之流，绝对不再堕入三恶道。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s06.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "彼云何名为似黄蓝花沙门？或有一人，断三结使，成须陀洹不退转法，必至涅槃，极迟经七死七生；或复家家、一种，犹如黄蓝之花朝取暮长。此比丘亦复如是，三结使尽，成须陀洹，不退转法必至涅槃，极迟至七死七生，若求方便勇猛意者，家家、一种便成道迹，是谓名为黄蓝花沙门。",
        "verseLabel": "《增壹阿含经》28.7 · 黄蓝花沙门",
        "scriptureCue": "EA・黃藍花沙門",
        "scriptureCueAt": "02:22",
        "source": "../#ea28-7"
      },
      {
        "scene": "S06",
        "subtitle": 8,
        "at": "03:02",
        "title": "初果须陀洹",
        "lines": [
          "最多只需在天上与人间往返受生七次，就必定能抵达苦的尽头，证得涅槃。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s06.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "彼云何名为似黄蓝花沙门？或有一人，断三结使，成须陀洹不退转法，必至涅槃，极迟经七死七生；或复家家、一种，犹如黄蓝之花朝取暮长。此比丘亦复如是，三结使尽，成须陀洹，不退转法必至涅槃，极迟至七死七生，若求方便勇猛意者，家家、一种便成道迹，是谓名为黄蓝花沙门。",
        "verseLabel": "《增壹阿含经》28.7 · 黄蓝花沙门",
        "scriptureCue": "EA・黃藍花沙門",
        "scriptureCueAt": "02:22",
        "source": "../#ea28-7"
      },
      {
        "scene": "S07",
        "subtitle": 1,
        "at": "03:10",
        "title": "欲贪与瞋恚",
        "lines": [
          "凡夫的心，常常被两股强大的力量干扰。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s07.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "婆罗门！犹如水钵被胭脂或姜黄或蓼蓝或紫檀［等染料］混入，在那里，当有眼的男子观察自己的面貌时，他不能如实知见。",
        "verseLabel": "《相应部》46.55〈伤歌逻经〉· 庄春江译",
        "scriptureCue": "SN46.55 欲貪／染色水",
        "scriptureCueAt": "03:10",
        "source": "../#sn46-55"
      },
      {
        "scene": "S07",
        "subtitle": 2,
        "at": "03:14",
        "title": "欲贪与瞋恚",
        "lines": [
          "第一个是「欲贪」。它就像在纯净的水中，混入了鲜艳的染料。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s07.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "婆罗门！犹如水钵被胭脂或姜黄或蓼蓝或紫檀［等染料］混入，在那里，当有眼的男子观察自己的面貌时，他不能如实知见。",
        "verseLabel": "《相应部》46.55〈伤歌逻经〉· 庄春江译",
        "scriptureCue": "SN46.55 欲貪／染色水",
        "scriptureCueAt": "03:10",
        "source": "../#sn46-55"
      },
      {
        "scene": "S07",
        "subtitle": 3,
        "at": "03:20",
        "title": "欲贪与瞋恚",
        "lines": [
          "贪爱虽然看起来色彩缤纷、充满诱惑，"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s07.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "婆罗门！犹如水钵被胭脂或姜黄或蓼蓝或紫檀［等染料］混入，在那里，当有眼的男子观察自己的面貌时，他不能如实知见。",
        "verseLabel": "《相应部》46.55〈伤歌逻经〉· 庄春江译",
        "scriptureCue": "SN46.55 欲貪／染色水",
        "scriptureCueAt": "03:10",
        "source": "../#sn46-55"
      },
      {
        "scene": "S07",
        "subtitle": 4,
        "at": "03:24",
        "title": "欲贪与瞋恚",
        "lines": [
          "却会让内心失去清澈度，蒙蔽我们看清真相的双眼。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s07.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "婆罗门！犹如水钵被胭脂或姜黄或蓼蓝或紫檀［等染料］混入，在那里，当有眼的男子观察自己的面貌时，他不能如实知见。",
        "verseLabel": "《相应部》46.55〈伤歌逻经〉· 庄春江译",
        "scriptureCue": "SN46.55 欲貪／染色水",
        "scriptureCueAt": "03:10",
        "source": "../#sn46-55"
      },
      {
        "scene": "S07",
        "subtitle": 5,
        "at": "03:30",
        "title": "欲贪与瞋恚",
        "lines": [
          "第二个是「瞋恚」。它就像是在水盆底下猛烈燃烧的烈火。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s07.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "婆罗门！犹如水钵被火加热沸腾起泡，在那里，当有眼的男子观察自己的面貌时，他不能如实知见。",
        "verseLabel": "《相应部》46.55〈伤歌逻经〉· 庄春江译",
        "scriptureCue": "SN46.55 瞋恚／沸水",
        "scriptureCueAt": "03:30",
        "source": "../#sn46-55"
      },
      {
        "scene": "S07",
        "subtitle": 6,
        "at": "03:36",
        "title": "欲贪与瞋恚",
        "lines": [
          "当人发怒时，内心就像沸水一样翻腾冒泡，根本无法平静下来看清事实。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s07.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "婆罗门！犹如水钵被火加热沸腾起泡，在那里，当有眼的男子观察自己的面貌时，他不能如实知见。",
        "verseLabel": "《相应部》46.55〈伤歌逻经〉· 庄春江译",
        "scriptureCue": "SN46.55 瞋恚／沸水",
        "scriptureCueAt": "03:30",
        "source": "../#sn46-55"
      },
      {
        "scene": "S08",
        "subtitle": 1,
        "at": "03:44",
        "title": "二果斯陀含",
        "lines": [
          "解脱的第二关，是二果「斯陀含」。修行人除了断除前三结，"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s08.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "彼云何名为邠陀利花沙门？或有一人，三结使尽，婬、怒、痴薄，成斯陀含，来至此世尽于苦际。若小迟者，来至此世尽于苦际；若勇猛者，即于此间尽于苦际。犹如邠陀利花，晨朝剖花，向暮萎死，是谓邠陀利花沙门。",
        "verseLabel": "《增壹阿含经》28.7 · 邠陀利花沙门",
        "scriptureCue": "EA・邠陀利花沙門",
        "scriptureCueAt": "03:44",
        "source": "../#ea28-7"
      },
      {
        "scene": "S08",
        "subtitle": 2,
        "at": "03:50",
        "title": "二果斯陀含",
        "lines": [
          "更大幅消减了「欲贪」与「瞋恚」这两股驱动力。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s08.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "彼云何名为邠陀利花沙门？或有一人，三结使尽，婬、怒、痴薄，成斯陀含，来至此世尽于苦际。若小迟者，来至此世尽于苦际；若勇猛者，即于此间尽于苦际。犹如邠陀利花，晨朝剖花，向暮萎死，是谓邠陀利花沙门。",
        "verseLabel": "《增壹阿含经》28.7 · 邠陀利花沙门",
        "scriptureCue": "EA・邠陀利花沙門",
        "scriptureCueAt": "03:44",
        "source": "../#ea28-7"
      },
      {
        "scene": "S08",
        "subtitle": 3,
        "at": "03:56",
        "title": "二果斯陀含",
        "lines": [
          "如果说凡夫的情绪像沸腾的浊水，那二果圣者就像是被抽去了底下的烈火。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s08.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "彼云何名为邠陀利花沙门？或有一人，三结使尽，婬、怒、痴薄，成斯陀含，来至此世尽于苦际。若小迟者，来至此世尽于苦际；若勇猛者，即于此间尽于苦际。犹如邠陀利花，晨朝剖花，向暮萎死，是谓邠陀利花沙门。",
        "verseLabel": "《增壹阿含经》28.7 · 邠陀利花沙门",
        "scriptureCue": "EA・邠陀利花沙門",
        "scriptureCueAt": "03:44",
        "source": "../#ea28-7"
      },
      {
        "scene": "S08",
        "subtitle": 4,
        "at": "04:02",
        "title": "二果斯陀含",
        "lines": [
          "即使偶尔还有情绪的微波，也只像是温水，很快就会平静冷却。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s08.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "彼云何名为邠陀利花沙门？或有一人，三结使尽，婬、怒、痴薄，成斯陀含，来至此世尽于苦际。若小迟者，来至此世尽于苦际；若勇猛者，即于此间尽于苦际。犹如邠陀利花，晨朝剖花，向暮萎死，是谓邠陀利花沙门。",
        "verseLabel": "《增壹阿含经》28.7 · 邠陀利花沙门",
        "scriptureCue": "EA・邠陀利花沙門",
        "scriptureCueAt": "03:44",
        "source": "../#ea28-7"
      },
      {
        "scene": "S08",
        "subtitle": 5,
        "at": "04:10",
        "title": "二果斯陀含",
        "lines": [
          "佛陀以「邠陀利花」比喻二果圣者。花在清晨剖开，到傍晚便枯萎。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s08.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "彼云何名为邠陀利花沙门？或有一人，三结使尽，婬、怒、痴薄，成斯陀含，来至此世尽于苦际。若小迟者，来至此世尽于苦际；若勇猛者，即于此间尽于苦际。犹如邠陀利花，晨朝剖花，向暮萎死，是谓邠陀利花沙门。",
        "verseLabel": "《增壹阿含经》28.7 · 邠陀利花沙门",
        "scriptureCue": "EA・邠陀利花沙門",
        "scriptureCueAt": "03:44",
        "source": "../#ea28-7"
      },
      {
        "scene": "S08",
        "subtitle": 6,
        "at": "04:16",
        "title": "二果斯陀含",
        "lines": [
          "这象征著他们在轮回中受苦的时日已经极其短暂了，"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s08.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "彼云何名为邠陀利花沙门？或有一人，三结使尽，婬、怒、痴薄，成斯陀含，来至此世尽于苦际。若小迟者，来至此世尽于苦际；若勇猛者，即于此间尽于苦际。犹如邠陀利花，晨朝剖花，向暮萎死，是谓邠陀利花沙门。",
        "verseLabel": "《增壹阿含经》28.7 · 邠陀利花沙门",
        "scriptureCue": "EA・邠陀利花沙門",
        "scriptureCueAt": "03:44",
        "source": "../#ea28-7"
      },
      {
        "scene": "S08",
        "subtitle": 7,
        "at": "04:20",
        "title": "二果斯陀含",
        "lines": [
          "最多只需在天上与人间往返受生一次，就能抵达解脱的终点。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s08.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "彼云何名为邠陀利花沙门？或有一人，三结使尽，婬、怒、痴薄，成斯陀含，来至此世尽于苦际。若小迟者，来至此世尽于苦际；若勇猛者，即于此间尽于苦际。犹如邠陀利花，晨朝剖花，向暮萎死，是谓邠陀利花沙门。",
        "verseLabel": "《增壹阿含经》28.7 · 邠陀利花沙门",
        "scriptureCue": "EA・邠陀利花沙門",
        "scriptureCueAt": "03:44",
        "source": "../#ea28-7"
      },
      {
        "scene": "S09",
        "subtitle": 1,
        "at": "04:26",
        "title": "三果阿那含",
        "lines": [
          "解脱的第三关，是三果「阿那含」。在这里，修行人迎来了巨大的升华。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s09.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "云何断关？谓断五下分结。",
        "verseLabel": "《杂阿含经》第71经",
        "scriptureCue": "SA71",
        "scriptureCueAt": "04:26",
        "source": "../#sa71"
      },
      {
        "scene": "S09",
        "subtitle": 2,
        "at": "04:34",
        "title": "三果阿那含",
        "lines": [
          "他们彻底断除了「欲贪」与「瞋恚」，"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s09.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "云何断关？谓断五下分结。",
        "verseLabel": "《杂阿含经》第71经",
        "scriptureCue": "SA71",
        "scriptureCueAt": "04:26",
        "source": "../#sa71"
      },
      {
        "scene": "S09",
        "subtitle": 3,
        "at": "04:38",
        "title": "三果阿那含",
        "lines": [
          "将把人绑在欲界的五条粗重锁链「五下分结」全数断尽。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s09.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "云何断关？谓断五下分结。",
        "verseLabel": "《杂阿含经》第71经",
        "scriptureCue": "SA71",
        "scriptureCueAt": "04:26",
        "source": "../#sa71"
      },
      {
        "scene": "S09",
        "subtitle": 4,
        "at": "04:44",
        "title": "三果阿那含",
        "lines": [
          "佛陀形容这个境界叫做「断关」，"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s09.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "云何断关？谓断五下分结。",
        "verseLabel": "《杂阿含经》第71经",
        "scriptureCue": "SA71",
        "scriptureCueAt": "04:26",
        "source": "../#sa71"
      },
      {
        "scene": "S09",
        "subtitle": 5,
        "at": "04:48",
        "title": "三果阿那含",
        "lines": [
          "就像是打破了将众生关在欲界牢笼里的那道门闩。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s09.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "云何断关？谓断五下分结。",
        "verseLabel": "《杂阿含经》第71经",
        "scriptureCue": "SA71",
        "scriptureCueAt": "04:26",
        "source": "../#sa71"
      },
      {
        "scene": "S09",
        "subtitle": 6,
        "at": "04:52",
        "title": "三果阿那含",
        "lines": [
          "佛陀也称呼他们为「柔软沙门」。因为三果圣者的心性已彻底调柔，"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s09.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "彼云何柔软沙门？或有一人断五下分结，成阿那含，即于彼般涅槃，不来此世，是谓柔软沙门。",
        "verseLabel": "《增壹阿含经》28.7 · 柔软沙门",
        "scriptureCue": "EA 28.7 柔軟沙門",
        "scriptureCueAt": "04:52",
        "source": "../#ea28-7"
      },
      {
        "scene": "S09",
        "subtitle": 7,
        "at": "05:00",
        "title": "三果阿那含",
        "lines": [
          "永远不再被欲界的粗重烦恼与情绪所激荡。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s09.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "彼云何柔软沙门？或有一人断五下分结，成阿那含，即于彼般涅槃，不来此世，是谓柔软沙门。",
        "verseLabel": "《增壹阿含经》28.7 · 柔软沙门",
        "scriptureCue": "EA 28.7 柔軟沙門",
        "scriptureCueAt": "04:52",
        "source": "../#ea28-7"
      },
      {
        "scene": "S09",
        "subtitle": 8,
        "at": "05:04",
        "title": "三果阿那含",
        "lines": [
          "他们在此生结束后，将直接迎向清净的高层天界，"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s09.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "彼云何柔软沙门？或有一人断五下分结，成阿那含，即于彼般涅槃，不来此世，是谓柔软沙门。",
        "verseLabel": "《增壹阿含经》28.7 · 柔软沙门",
        "scriptureCue": "EA 28.7 柔軟沙門",
        "scriptureCueAt": "04:52",
        "source": "../#ea28-7"
      },
      {
        "scene": "S09",
        "subtitle": 9,
        "at": "05:10",
        "title": "三果阿那含",
        "lines": [
          "永远不会再回到这个充满烦恼的世间。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s09.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "彼云何柔软沙门？或有一人断五下分结，成阿那含，即于彼般涅槃，不来此世，是谓柔软沙门。",
        "verseLabel": "《增壹阿含经》28.7 · 柔软沙门",
        "scriptureCue": "EA 28.7 柔軟沙門",
        "scriptureCueAt": "04:52",
        "source": "../#ea28-7"
      },
      {
        "scene": "S10",
        "subtitle": 1,
        "at": "05:14",
        "title": "四果阿罗汉",
        "lines": [
          "最后一关，是四果「阿罗汉」。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s10.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "彼云何柔软中柔软沙门？或有一人有漏尽，成无漏心解脱、智慧解脱，于现法中自身作证而自游戏：生死已尽，梵行已立，所作已办，更不复受胎，如实知之。是谓柔软中柔软沙门。",
        "verseLabel": "《增壹阿含经》28.7 · 柔软中柔软沙门",
        "scriptureCue": "EA 28.7 柔軟中柔軟沙門",
        "scriptureCueAt": "05:14",
        "source": "../#ea28-7"
      },
      {
        "scene": "S10",
        "subtitle": 2,
        "at": "05:18",
        "title": "四果阿罗汉",
        "lines": [
          "在这里，修行人运用极细微的智慧，拔除了最后五条隐形的丝线「五上分结」，"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s10.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "彼云何柔软中柔软沙门？或有一人有漏尽，成无漏心解脱、智慧解脱，于现法中自身作证而自游戏：生死已尽，梵行已立，所作已办，更不复受胎，如实知之。是谓柔软中柔软沙门。",
        "verseLabel": "《增壹阿含经》28.7 · 柔软中柔软沙门",
        "scriptureCue": "EA 28.7 柔軟中柔軟沙門",
        "scriptureCueAt": "05:14",
        "source": "../#ea28-7"
      },
      {
        "scene": "S10",
        "subtitle": 3,
        "at": "05:26",
        "title": "四果阿罗汉",
        "lines": [
          "包含对「色界」与「无色界」高深禅定的贪爱（色爱与无色爱），"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s10.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "彼云何柔软中柔软沙门？或有一人有漏尽，成无漏心解脱、智慧解脱，于现法中自身作证而自游戏：生死已尽，梵行已立，所作已办，更不复受胎，如实知之。是谓柔软中柔软沙门。",
        "verseLabel": "《增壹阿含经》28.7 · 柔软中柔软沙门",
        "scriptureCue": "EA 28.7 柔軟中柔軟沙門",
        "scriptureCueAt": "05:14",
        "source": "../#ea28-7"
      },
      {
        "scene": "S10",
        "subtitle": 4,
        "at": "05:30",
        "title": "四果阿罗汉",
        "lines": [
          "微细的心灵动荡（掉举）、潜在的自我优越感（慢），"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s10.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "彼云何柔软中柔软沙门？或有一人有漏尽，成无漏心解脱、智慧解脱，于现法中自身作证而自游戏：生死已尽，梵行已立，所作已办，更不复受胎，如实知之。是谓柔软中柔软沙门。",
        "verseLabel": "《增壹阿含经》28.7 · 柔软中柔软沙门",
        "scriptureCue": "EA 28.7 柔軟中柔軟沙門",
        "scriptureCueAt": "05:14",
        "source": "../#ea28-7"
      },
      {
        "scene": "S10",
        "subtitle": 5,
        "at": "05:34",
        "title": "四果阿罗汉",
        "lines": [
          "以及最深层的盲点（无明）。十结全断，这场解脱的减法工程终于完成。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s10.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "彼云何柔软中柔软沙门？或有一人有漏尽，成无漏心解脱、智慧解脱，于现法中自身作证而自游戏：生死已尽，梵行已立，所作已办，更不复受胎，如实知之。是谓柔软中柔软沙门。",
        "verseLabel": "《增壹阿含经》28.7 · 柔软中柔软沙门",
        "scriptureCue": "EA 28.7 柔軟中柔軟沙門",
        "scriptureCueAt": "05:14",
        "source": "../#ea28-7"
      },
      {
        "scene": "S10",
        "subtitle": 6,
        "at": "05:40",
        "title": "四果阿罗汉",
        "lines": [
          "就如同被闪电截断了树冠的棕榈树，烦恼永远不再生长。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s10.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "断其根本，如截多罗树头，于未来世成不生法。",
        "verseLabel": "《杂阿含经》第297经〈大空法经〉",
        "scriptureCue": "SA297",
        "scriptureCueAt": "05:40",
        "source": "../#sa297"
      },
      {
        "scene": "S10",
        "subtitle": 7,
        "at": "05:46",
        "title": "四果阿罗汉",
        "lines": [
          "佛陀尊称他们为柔软中柔软沙门。这代表他们的心智已彻底卸下所有重担，"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s10.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "彼云何柔软中柔软沙门？或有一人有漏尽，成无漏心解脱、智慧解脱，于现法中自身作证而自游戏：生死已尽，梵行已立，所作已办，更不复受胎，如实知之。是谓柔软中柔软沙门。",
        "verseLabel": "《增壹阿含经》28.7 · 柔软中柔软沙门",
        "scriptureCue": "EA 28.7 柔軟中柔軟沙門",
        "scriptureCueAt": "05:46",
        "source": "../#ea28-7"
      },
      {
        "scene": "S10",
        "subtitle": 8,
        "at": "05:54",
        "title": "四果阿罗汉",
        "lines": [
          "达到了最极致的清净、无著与绝对的自由。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s10.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "彼云何柔软中柔软沙门？或有一人有漏尽，成无漏心解脱、智慧解脱，于现法中自身作证而自游戏：生死已尽，梵行已立，所作已办，更不复受胎，如实知之。是谓柔软中柔软沙门。",
        "verseLabel": "《增壹阿含经》28.7 · 柔软中柔软沙门",
        "scriptureCue": "EA 28.7 柔軟中柔軟沙門",
        "scriptureCueAt": "05:46",
        "source": "../#ea28-7"
      },
      {
        "scene": "S11",
        "subtitle": 1,
        "at": "06:00",
        "title": "现世安隐",
        "lines": [
          "或许有些读者看到这里会觉得：「断除十结、不再轮回，"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "复次，伽蓝！若有所作，必不作恶，我不犯世怖与不怖，常当慈愍一切世间，我心不与众生共诤，无浊欢悦。如是，伽蓝！多闻圣弟子心无结无怨，无恚无诤，是谓得第四安隐住处。",
        "verseLabel": "《中阿含经》第16经〈伽蓝经〉",
        "scriptureCue": "MA・伽藍經",
        "scriptureCueAt": "06:00",
        "source": "../#ma16"
      },
      {
        "scene": "S11",
        "subtitle": 2,
        "at": "06:04",
        "title": "现世安隐",
        "lines": [
          "听起来实在太遥远了。甚至，我连到底有没有来世都不知道！」"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "复次，伽蓝！若有所作，必不作恶，我不犯世怖与不怖，常当慈愍一切世间，我心不与众生共诤，无浊欢悦。如是，伽蓝！多闻圣弟子心无结无怨，无恚无诤，是谓得第四安隐住处。",
        "verseLabel": "《中阿含经》第16经〈伽蓝经〉",
        "scriptureCue": "MA・伽藍經",
        "scriptureCueAt": "06:00",
        "source": "../#ma16"
      },
      {
        "scene": "S11",
        "subtitle": 3,
        "at": "06:12",
        "title": "现世安隐",
        "lines": [
          "其实，早在两千多年前，佛陀对「伽蓝人」开示时，"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "复次，伽蓝！若有所作，必不作恶，我不犯世怖与不怖，常当慈愍一切世间，我心不与众生共诤，无浊欢悦。如是，伽蓝！多闻圣弟子心无结无怨，无恚无诤，是谓得第四安隐住处。",
        "verseLabel": "《中阿含经》第16经〈伽蓝经〉",
        "scriptureCue": "MA・伽藍經",
        "scriptureCueAt": "06:00",
        "source": "../#ma16"
      },
      {
        "scene": "S11",
        "subtitle": 4,
        "at": "06:18",
        "title": "现世安隐",
        "lines": [
          "就给出了一个非常贴近人性的答案。佛陀说：我们不需要盲目迷信，"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "复次，伽蓝！若有所作，必不作恶，我不犯世怖与不怖，常当慈愍一切世间，我心不与众生共诤，无浊欢悦。如是，伽蓝！多闻圣弟子心无结无怨，无恚无诤，是谓得第四安隐住处。",
        "verseLabel": "《中阿含经》第16经〈伽蓝经〉",
        "scriptureCue": "MA・伽藍經",
        "scriptureCueAt": "06:00",
        "source": "../#ma16"
      },
      {
        "scene": "S11",
        "subtitle": 5,
        "at": "06:24",
        "title": "现世安隐",
        "lines": [
          "只要去亲自验证「什么对自己当下有益」就可以了。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "复次，伽蓝！若有所作，必不作恶，我不犯世怖与不怖，常当慈愍一切世间，我心不与众生共诤，无浊欢悦。如是，伽蓝！多闻圣弟子心无结无怨，无恚无诤，是谓得第四安隐住处。",
        "verseLabel": "《中阿含经》第16经〈伽蓝经〉",
        "scriptureCue": "MA・伽藍經",
        "scriptureCueAt": "06:00",
        "source": "../#ma16"
      },
      {
        "scene": "S11",
        "subtitle": 6,
        "at": "06:30",
        "title": "现世安隐",
        "lines": [
          "如果我们先放下对来世或升天的讨论，"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "复次，伽蓝！若有所作，必不作恶，我不犯世怖与不怖，常当慈愍一切世间，我心不与众生共诤，无浊欢悦。如是，伽蓝！多闻圣弟子心无结无怨，无恚无诤，是谓得第四安隐住处。",
        "verseLabel": "《中阿含经》第16经〈伽蓝经〉",
        "scriptureCue": "MA・伽藍經",
        "scriptureCueAt": "06:00",
        "source": "../#ma16"
      },
      {
        "scene": "S11",
        "subtitle": 7,
        "at": "06:34",
        "title": "现世安隐",
        "lines": [
          "光是能在「此生此世」减少贪欲、瞋恚与愚痴，"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "复次，伽蓝！若有所作，必不作恶，我不犯世怖与不怖，常当慈愍一切世间，我心不与众生共诤，无浊欢悦。如是，伽蓝！多闻圣弟子心无结无怨，无恚无诤，是谓得第四安隐住处。",
        "verseLabel": "《中阿含经》第16经〈伽蓝经〉",
        "scriptureCue": "MA・伽藍經",
        "scriptureCueAt": "06:00",
        "source": "../#ma16"
      },
      {
        "scene": "S11",
        "subtitle": 8,
        "at": "06:38",
        "title": "现世安隐",
        "lines": [
          "我们就不会因为作恶而受苦，并且能与众生无诤，内心充满无浊的欢悦。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "复次，伽蓝！若有所作，必不作恶，我不犯世怖与不怖，常当慈愍一切世间，我心不与众生共诤，无浊欢悦。如是，伽蓝！多闻圣弟子心无结无怨，无恚无诤，是谓得第四安隐住处。",
        "verseLabel": "《中阿含经》第16经〈伽蓝经〉",
        "scriptureCue": "MA・伽藍經",
        "scriptureCueAt": "06:00",
        "source": "../#ma16"
      },
      {
        "scene": "S11",
        "subtitle": 9,
        "at": "06:46",
        "title": "现世安隐",
        "lines": [
          "这份因为「不作恶、不贪、不瞋」而带来的清明与自在，"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "复次，伽蓝！若有所作，必不作恶，我不犯世怖与不怖，常当慈愍一切世间，我心不与众生共诤，无浊欢悦。如是，伽蓝！多闻圣弟子心无结无怨，无恚无诤，是谓得第四安隐住处。",
        "verseLabel": "《中阿含经》第16经〈伽蓝经〉",
        "scriptureCue": "MA・伽藍經",
        "scriptureCueAt": "06:00",
        "source": "../#ma16"
      },
      {
        "scene": "S11",
        "subtitle": 10,
        "at": "06:52",
        "title": "现世安隐",
        "lines": [
          "就是我们在现代高压生活中，随时可以抵达的「心理舒适圈」（安隐处）。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "复次，伽蓝！若有所作，必不作恶，我不犯世怖与不怖，常当慈愍一切世间，我心不与众生共诤，无浊欢悦。如是，伽蓝！多闻圣弟子心无结无怨，无恚无诤，是谓得第四安隐住处。",
        "verseLabel": "《中阿含经》第16经〈伽蓝经〉",
        "scriptureCue": "MA・伽藍經",
        "scriptureCueAt": "06:00",
        "source": "../#ma16"
      },
      {
        "scene": "S11",
        "subtitle": 11,
        "at": "06:56",
        "title": "现世安隐",
        "lines": [
          "解脱，从来不仅是死后的去向；"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "复次，伽蓝！若有所作，必不作恶，我不犯世怖与不怖，常当慈愍一切世间，我心不与众生共诤，无浊欢悦。如是，伽蓝！多闻圣弟子心无结无怨，无恚无诤，是谓得第四安隐住处。",
        "verseLabel": "《中阿含经》第16经〈伽蓝经〉",
        "scriptureCue": "MA・伽藍經",
        "scriptureCueAt": "06:00",
        "source": "../#ma16"
      },
      {
        "scene": "S11",
        "subtitle": 12,
        "at": "07:00",
        "title": "现世安隐",
        "lines": [
          "只要我们愿意开始这场心灵的减法工程，当下，就是最美的彼岸。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "复次，伽蓝！若有所作，必不作恶，我不犯世怖与不怖，常当慈愍一切世间，我心不与众生共诤，无浊欢悦。如是，伽蓝！多闻圣弟子心无结无怨，无恚无诤，是谓得第四安隐住处。",
        "verseLabel": "《中阿含经》第16经〈伽蓝经〉",
        "scriptureCue": "MA・伽藍經",
        "scriptureCueAt": "06:00",
        "source": "../#ma16"
      },
      {
        "scene": "afterword",
        "subtitle": 1,
        "at": null,
        "title": "制作说明｜温柔的起点",
        "lines": [
          "本绘本所呈现的内容，系以《增壹阿含经》卷二十〈声闻品第二十八〉第七经为主，参照相关阿含经典与《相应部》所制作。",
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
      "五受陰": "五受阴",
      "慢": "慢",
      "戒取": "戒取",
      "掉舉": "掉举",
      "無明": "无明",
      "無色愛": "无色爱",
      "疑": "疑",
      "瞋": "瞋",
      "瞋恚": "瞋恚",
      "色愛": "色爱",
      "貪": "贪",
      "貪愛": "贪爱",
      "貪欲": "贪欲",
      "身見": "身见"
    },
    "sceneTitles": {
      "S01": "彼岸是什么",
      "S02": "断开十结",
      "S03": "四种姓",
      "S04": "同一条修行路",
      "S05": "凡夫绕柱",
      "S06": "初果须陀洹",
      "S07": "欲贪与瞋恚",
      "S08": "二果斯陀含",
      "S09": "三果阿那含",
      "S10": "四果阿罗汉",
      "S11": "现世安隐",
      "afterword": "制作说明｜温柔的起点"
    },
    "artworkDescriptions": {
      "S01": "小猫想像飞天超人与云上城堡，思索彼岸的意义。",
      "S02": "小猫安坐于锁链之间。左侧：身见、戒取、疑、贪欲、瞋恚；右侧：色爱、无色爱、慢、掉举、无明。",
      "S03": "四只小猫分别穿白袍持羽、戴王冠持剑、背钱袋和持工具，表示不同社会出身。",
      "S04": "四只穿著相同衣服的小猫走在金光下的同一条阶梯上。",
      "S05": "小狗绕著木柱奔跑，柱上直排五受阴，皮带上写贪爱。",
      "S06": "智慧之剑斩断皮带，小狗离开木柱，象征初果断三结。",
      "S07": "欲望云将彩色染料注入水锅，底下烈火使水沸腾。",
      "S08": "撤去底火的水锅，水面转为清澈平静。",
      "S09": "木门的门闩断裂，左侧贪、右侧瞋二字完整可见，门缝透出光芒。",
      "S10": "闪电截断棕榈树的树冠，保留树干、断裂处与坠落的树冠。",
      "S11": "繁忙办公室中，小猫安坐在光罩内，周围人们仍为各种事情烦心。",
      "afterword": ""
    }
  },
  "en": {
    "lang": "en",
    "bookTitle": "Four Paths, Four Fruits, and Ten Fetters",
    "totalPages": 75,
    "pages": [
      {
        "scene": "S01",
        "subtitle": 1,
        "at": "00:00",
        "title": "What Is the Far Shore?",
        "lines": [
          "When learning the Buddha’s teaching, we often hear of “crossing the river of birth and death and reaching the far shore.”"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s01.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "“Reverend, the ending of greed, hate, and delusion is called extinguishment.”",
        "verseLabel": "SN38.1 · A Question About Extinguishment — Bhikkhu Sujato / SuttaCentral (CC0); related comparison for SA 490, not a translation of the Chinese excerpt; SN 38.16 is the listed whole-discourse parallel to SA 490 but does not contain this definition of extinguishment",
        "scriptureCue": "SA490",
        "scriptureCueAt": "00:00",
        "source": "https://suttacentral.net/sn38.1/en/sujato",
        "index": 0,
        "sourceLabel": "SN38.1 · A Question About Extinguishment — Bhikkhu Sujato / SuttaCentral (CC0); related comparison for SA 490, not a translation of the Chinese excerpt; SN 38.16 is the listed whole-discourse parallel to SA 490 but does not contain this definition of extinguishment",
        "quoteId": "F01",
        "comparisonNote": "SN 38.16 is the listed whole-discourse parallel to SA 490 but does not contain this definition of extinguishment. This exact related formula is from SN 38.1."
      },
      {
        "scene": "S01",
        "subtitle": 2,
        "at": "00:08",
        "title": "What Is the Far Shore?",
        "lines": [
          "You may wonder, “How far must we practice before we have really reached that shore?"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s01.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "“Reverend, the ending of greed, hate, and delusion is called extinguishment.”",
        "verseLabel": "SN38.1 · A Question About Extinguishment — Bhikkhu Sujato / SuttaCentral (CC0); related comparison for SA 490, not a translation of the Chinese excerpt; SN 38.16 is the listed whole-discourse parallel to SA 490 but does not contain this definition of extinguishment",
        "scriptureCue": "SA490",
        "scriptureCueAt": "00:00",
        "source": "https://suttacentral.net/sn38.1/en/sujato",
        "index": 1,
        "sourceLabel": "SN38.1 · A Question About Extinguishment — Bhikkhu Sujato / SuttaCentral (CC0); related comparison for SA 490, not a translation of the Chinese excerpt; SN 38.16 is the listed whole-discourse parallel to SA 490 but does not contain this definition of extinguishment",
        "quoteId": "F01",
        "comparisonNote": "SN 38.16 is the listed whole-discourse parallel to SA 490 but does not contain this definition of extinguishment. This exact related formula is from SN 38.1."
      },
      {
        "scene": "S01",
        "subtitle": 3,
        "at": "00:14",
        "title": "What Is the Far Shore?",
        "lines": [
          "Does reaching it mean we can fly through the sky, travel through the earth, or enter some mysterious paradise?”"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s01.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "“Reverend, the ending of greed, hate, and delusion is called extinguishment.”",
        "verseLabel": "SN38.1 · A Question About Extinguishment — Bhikkhu Sujato / SuttaCentral (CC0); related comparison for SA 490, not a translation of the Chinese excerpt; SN 38.16 is the listed whole-discourse parallel to SA 490 but does not contain this definition of extinguishment",
        "scriptureCue": "SA490",
        "scriptureCueAt": "00:00",
        "source": "https://suttacentral.net/sn38.1/en/sujato",
        "index": 2,
        "sourceLabel": "SN38.1 · A Question About Extinguishment — Bhikkhu Sujato / SuttaCentral (CC0); related comparison for SA 490, not a translation of the Chinese excerpt; SN 38.16 is the listed whole-discourse parallel to SA 490 but does not contain this definition of extinguishment",
        "quoteId": "F01",
        "comparisonNote": "SN 38.16 is the listed whole-discourse parallel to SA 490 but does not contain this definition of extinguishment. This exact related formula is from SN 38.1."
      },
      {
        "scene": "S01",
        "subtitle": 4,
        "at": "00:20",
        "title": "What Is the Far Shore?",
        "lines": [
          "In fact, Sāriputta, one of the Buddha’s foremost disciples in wisdom, gave a very clear, down-to-earth answer."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s01.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "“Reverend, the ending of greed, hate, and delusion is called extinguishment.”",
        "verseLabel": "SN38.1 · A Question About Extinguishment — Bhikkhu Sujato / SuttaCentral (CC0); related comparison for SA 490, not a translation of the Chinese excerpt; SN 38.16 is the listed whole-discourse parallel to SA 490 but does not contain this definition of extinguishment",
        "scriptureCue": "SA490",
        "scriptureCueAt": "00:00",
        "source": "https://suttacentral.net/sn38.1/en/sujato",
        "index": 3,
        "sourceLabel": "SN38.1 · A Question About Extinguishment — Bhikkhu Sujato / SuttaCentral (CC0); related comparison for SA 490, not a translation of the Chinese excerpt; SN 38.16 is the listed whole-discourse parallel to SA 490 but does not contain this definition of extinguishment",
        "quoteId": "F01",
        "comparisonNote": "SN 38.16 is the listed whole-discourse parallel to SA 490 but does not contain this definition of extinguishment. This exact related formula is from SN 38.1."
      },
      {
        "scene": "S01",
        "subtitle": 5,
        "at": "00:28",
        "title": "What Is the Far Shore?",
        "lines": [
          "He explained that extinguishment—reaching the far shore—"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s01.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "“Reverend, the ending of greed, hate, and delusion is called extinguishment.”",
        "verseLabel": "SN38.1 · A Question About Extinguishment — Bhikkhu Sujato / SuttaCentral (CC0); related comparison for SA 490, not a translation of the Chinese excerpt; SN 38.16 is the listed whole-discourse parallel to SA 490 but does not contain this definition of extinguishment",
        "scriptureCue": "SA490",
        "scriptureCueAt": "00:00",
        "source": "https://suttacentral.net/sn38.1/en/sujato",
        "index": 4,
        "sourceLabel": "SN38.1 · A Question About Extinguishment — Bhikkhu Sujato / SuttaCentral (CC0); related comparison for SA 490, not a translation of the Chinese excerpt; SN 38.16 is the listed whole-discourse parallel to SA 490 but does not contain this definition of extinguishment",
        "quoteId": "F01",
        "comparisonNote": "SN 38.16 is the listed whole-discourse parallel to SA 490 but does not contain this definition of extinguishment. This exact related formula is from SN 38.1."
      },
      {
        "scene": "S01",
        "subtitle": 6,
        "at": "00:32",
        "title": "What Is the Far Shore?",
        "lines": [
          "means the complete ending of greed, hate, delusion, and all the defilements."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s01.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "“Reverend, the ending of greed, hate, and delusion is called extinguishment.”",
        "verseLabel": "SN38.1 · A Question About Extinguishment — Bhikkhu Sujato / SuttaCentral (CC0); related comparison for SA 490, not a translation of the Chinese excerpt; SN 38.16 is the listed whole-discourse parallel to SA 490 but does not contain this definition of extinguishment",
        "scriptureCue": "SA490",
        "scriptureCueAt": "00:00",
        "source": "https://suttacentral.net/sn38.1/en/sujato",
        "index": 5,
        "sourceLabel": "SN38.1 · A Question About Extinguishment — Bhikkhu Sujato / SuttaCentral (CC0); related comparison for SA 490, not a translation of the Chinese excerpt; SN 38.16 is the listed whole-discourse parallel to SA 490 but does not contain this definition of extinguishment",
        "quoteId": "F01",
        "comparisonNote": "SN 38.16 is the listed whole-discourse parallel to SA 490 but does not contain this definition of extinguishment. This exact related formula is from SN 38.1."
      },
      {
        "scene": "S02",
        "subtitle": 1,
        "at": "00:38",
        "title": "Cutting the Ten Fetters",
        "lines": [
          "Many people imagine that Buddhist extinguishment, or the truth of cessation,"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s02.webp",
        "dimensions": [
          1375,
          768
        ],
        "verse": "Five lower fetters: substantialist view, doubt, misapprehension of precepts and observances, sensual desire, and ill will.\n\nFive higher fetters: desire for rebirth in the realm of luminous form, desire for rebirth in the formless realm, conceit, restlessness, and ignorance.",
        "verseLabel": "DN33 · Reciting in Concert — Bhikkhu Sujato / SuttaCentral (CC0); parallel to DA 9; The Chinese and Pāli order of the fetters differs",
        "scriptureCue": "DA・眾集經",
        "scriptureCueAt": "00:38",
        "source": "https://suttacentral.net/dn33/en/sujato",
        "index": 6,
        "sourceLabel": "DN33 · Reciting in Concert — Bhikkhu Sujato / SuttaCentral (CC0); parallel to DA 9; The Chinese and Pāli order of the fetters differs",
        "quoteId": "F02",
        "comparisonNote": "The Chinese and Pāli order of the fetters differs. Each list keeps its own original order."
      },
      {
        "scene": "S02",
        "subtitle": 2,
        "at": "00:42",
        "title": "Cutting the Ten Fetters",
        "lines": [
          "means gaining magical powers or ascending to a mysterious place."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s02.webp",
        "dimensions": [
          1375,
          768
        ],
        "verse": "Five lower fetters: substantialist view, doubt, misapprehension of precepts and observances, sensual desire, and ill will.\n\nFive higher fetters: desire for rebirth in the realm of luminous form, desire for rebirth in the formless realm, conceit, restlessness, and ignorance.",
        "verseLabel": "DN33 · Reciting in Concert — Bhikkhu Sujato / SuttaCentral (CC0); parallel to DA 9; The Chinese and Pāli order of the fetters differs",
        "scriptureCue": "DA・眾集經",
        "scriptureCueAt": "00:38",
        "source": "https://suttacentral.net/dn33/en/sujato",
        "index": 7,
        "sourceLabel": "DN33 · Reciting in Concert — Bhikkhu Sujato / SuttaCentral (CC0); parallel to DA 9; The Chinese and Pāli order of the fetters differs",
        "quoteId": "F02",
        "comparisonNote": "The Chinese and Pāli order of the fetters differs. Each list keeps its own original order."
      },
      {
        "scene": "S02",
        "subtitle": 3,
        "at": "00:48",
        "title": "Cutting the Ten Fetters",
        "lines": [
          "But the point of liberation is not what we gain. It is what we let go of."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s02.webp",
        "dimensions": [
          1375,
          768
        ],
        "verse": "Five lower fetters: substantialist view, doubt, misapprehension of precepts and observances, sensual desire, and ill will.\n\nFive higher fetters: desire for rebirth in the realm of luminous form, desire for rebirth in the formless realm, conceit, restlessness, and ignorance.",
        "verseLabel": "DN33 · Reciting in Concert — Bhikkhu Sujato / SuttaCentral (CC0); parallel to DA 9; The Chinese and Pāli order of the fetters differs",
        "scriptureCue": "DA・眾集經",
        "scriptureCueAt": "00:38",
        "source": "https://suttacentral.net/dn33/en/sujato",
        "index": 8,
        "sourceLabel": "DN33 · Reciting in Concert — Bhikkhu Sujato / SuttaCentral (CC0); parallel to DA 9; The Chinese and Pāli order of the fetters differs",
        "quoteId": "F02",
        "comparisonNote": "The Chinese and Pāli order of the fetters differs. Each list keeps its own original order."
      },
      {
        "scene": "S02",
        "subtitle": 4,
        "at": "00:54",
        "title": "Cutting the Ten Fetters",
        "lines": [
          "It is a thorough process of cleansing by subtraction."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s02.webp",
        "dimensions": [
          1375,
          768
        ],
        "verse": "Five lower fetters: substantialist view, doubt, misapprehension of precepts and observances, sensual desire, and ill will.\n\nFive higher fetters: desire for rebirth in the realm of luminous form, desire for rebirth in the formless realm, conceit, restlessness, and ignorance.",
        "verseLabel": "DN33 · Reciting in Concert — Bhikkhu Sujato / SuttaCentral (CC0); parallel to DA 9; The Chinese and Pāli order of the fetters differs",
        "scriptureCue": "DA・眾集經",
        "scriptureCueAt": "00:38",
        "source": "https://suttacentral.net/dn33/en/sujato",
        "index": 9,
        "sourceLabel": "DN33 · Reciting in Concert — Bhikkhu Sujato / SuttaCentral (CC0); parallel to DA 9; The Chinese and Pāli order of the fetters differs",
        "quoteId": "F02",
        "comparisonNote": "The Chinese and Pāli order of the fetters differs. Each list keeps its own original order."
      },
      {
        "scene": "S02",
        "subtitle": 5,
        "at": "00:58",
        "title": "Cutting the Ten Fetters",
        "lines": [
          "True liberation means precisely and irreversibly"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s02.webp",
        "dimensions": [
          1375,
          768
        ],
        "verse": "Five lower fetters: substantialist view, doubt, misapprehension of precepts and observances, sensual desire, and ill will.\n\nFive higher fetters: desire for rebirth in the realm of luminous form, desire for rebirth in the formless realm, conceit, restlessness, and ignorance.",
        "verseLabel": "DN33 · Reciting in Concert — Bhikkhu Sujato / SuttaCentral (CC0); parallel to DA 9; The Chinese and Pāli order of the fetters differs",
        "scriptureCue": "DA・眾集經",
        "scriptureCueAt": "00:38",
        "source": "https://suttacentral.net/dn33/en/sujato",
        "index": 10,
        "sourceLabel": "DN33 · Reciting in Concert — Bhikkhu Sujato / SuttaCentral (CC0); parallel to DA 9; The Chinese and Pāli order of the fetters differs",
        "quoteId": "F02",
        "comparisonNote": "The Chinese and Pāli order of the fetters differs. Each list keeps its own original order."
      },
      {
        "scene": "S02",
        "subtitle": 6,
        "at": "01:02",
        "title": "Cutting the Ten Fetters",
        "lines": [
          "cutting the ten mental chains that bind us to repeated birth and death. In the teaching, these are called the ten fetters."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s02.webp",
        "dimensions": [
          1375,
          768
        ],
        "verse": "Five lower fetters: substantialist view, doubt, misapprehension of precepts and observances, sensual desire, and ill will.\n\nFive higher fetters: desire for rebirth in the realm of luminous form, desire for rebirth in the formless realm, conceit, restlessness, and ignorance.",
        "verseLabel": "DN33 · Reciting in Concert — Bhikkhu Sujato / SuttaCentral (CC0); parallel to DA 9; The Chinese and Pāli order of the fetters differs",
        "scriptureCue": "DA・眾集經",
        "scriptureCueAt": "00:38",
        "source": "https://suttacentral.net/dn33/en/sujato",
        "index": 11,
        "sourceLabel": "DN33 · Reciting in Concert — Bhikkhu Sujato / SuttaCentral (CC0); parallel to DA 9; The Chinese and Pāli order of the fetters differs",
        "quoteId": "F02",
        "comparisonNote": "The Chinese and Pāli order of the fetters differs. Each list keeps its own original order."
      },
      {
        "scene": "S02",
        "subtitle": 7,
        "at": "01:10",
        "title": "Cutting the Ten Fetters",
        "lines": [
          "They include the five lower fetters that bind us to the sense realm: substantialist view, misapprehension of precepts and observances, doubt, sensual desire, and ill will;"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s02.webp",
        "dimensions": [
          1375,
          768
        ],
        "verse": "Five lower fetters: substantialist view, doubt, misapprehension of precepts and observances, sensual desire, and ill will.\n\nFive higher fetters: desire for rebirth in the realm of luminous form, desire for rebirth in the formless realm, conceit, restlessness, and ignorance.",
        "verseLabel": "DN33 · Reciting in Concert — Bhikkhu Sujato / SuttaCentral (CC0); parallel to DA 9; The Chinese and Pāli order of the fetters differs",
        "scriptureCue": "DA・眾集經",
        "scriptureCueAt": "00:38",
        "source": "https://suttacentral.net/dn33/en/sujato",
        "index": 12,
        "sourceLabel": "DN33 · Reciting in Concert — Bhikkhu Sujato / SuttaCentral (CC0); parallel to DA 9; The Chinese and Pāli order of the fetters differs",
        "quoteId": "F02",
        "comparisonNote": "The Chinese and Pāli order of the fetters differs. Each list keeps its own original order."
      },
      {
        "scene": "S02",
        "subtitle": 8,
        "at": "01:18",
        "title": "Cutting the Ten Fetters",
        "lines": [
          "and the five higher fetters hidden more deeply: desire for rebirth in the realm of luminous form, desire for rebirth in the formless realm, conceit, restlessness, and ignorance."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s02.webp",
        "dimensions": [
          1375,
          768
        ],
        "verse": "Five lower fetters: substantialist view, doubt, misapprehension of precepts and observances, sensual desire, and ill will.\n\nFive higher fetters: desire for rebirth in the realm of luminous form, desire for rebirth in the formless realm, conceit, restlessness, and ignorance.",
        "verseLabel": "DN33 · Reciting in Concert — Bhikkhu Sujato / SuttaCentral (CC0); parallel to DA 9; The Chinese and Pāli order of the fetters differs",
        "scriptureCue": "DA・眾集經",
        "scriptureCueAt": "00:38",
        "source": "https://suttacentral.net/dn33/en/sujato",
        "index": 13,
        "sourceLabel": "DN33 · Reciting in Concert — Bhikkhu Sujato / SuttaCentral (CC0); parallel to DA 9; The Chinese and Pāli order of the fetters differs",
        "quoteId": "F02",
        "comparisonNote": "The Chinese and Pāli order of the fetters differs. Each list keeps its own original order."
      },
      {
        "scene": "S03",
        "subtitle": 1,
        "at": "01:26",
        "title": "The Four Social Classes",
        "lines": [
          "This path of cutting the chains is open to everyone."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s03.webp",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "Vāseṭṭha, you have different births, names, clans, and families, yet have gone forth from the lay life to homelessness. When they ask you what you are, you claim to be ascetics who follow the Sakyan. But only when someone has faith in the Realized One—settled, rooted, and planted deep, strong, not to be shifted by any ascetic or brahmin or god or Māra or divinity or by anyone in the world—is it appropriate for them to say: ‘I am the Buddha’s bosom son, born from his mouth, born of principle, created by principle, heir to principle.’\n\nAn aristocrat, brahmin, peasant, menial, or ascetic who is restrained in body, speech, and mind, and develops the seven qualities on the side of awakening, becomes extinguished in this very life.",
        "verseLabel": "DN27 · What Came First — Bhikkhu Sujato / SuttaCentral (CC0); parallel to DA 5; The parallel Pāli excerpts emphasize confidence in the Buddha and equal access to ethical restraint and awakening factors",
        "scriptureCue": "DA・初小緣經",
        "scriptureCueAt": "01:26",
        "source": "https://suttacentral.net/dn27/en/sujato",
        "index": 14,
        "sourceLabel": "DN27 · What Came First — Bhikkhu Sujato / SuttaCentral (CC0); parallel to DA 5; The parallel Pāli excerpts emphasize confidence in the Buddha and equal access to ethical restraint and awakening factors",
        "quoteId": "F03",
        "comparisonNote": "The parallel Pāli excerpts emphasize confidence in the Buddha and equal access to ethical restraint and awakening factors. They do not repeat the exact Chinese three-jewels formula."
      },
      {
        "scene": "S03",
        "subtitle": 2,
        "at": "01:30",
        "title": "The Four Social Classes",
        "lines": [
          "In the Dīrgha Āgama’s Discourse on Origins, the Buddha challenges the myth of hereditary caste rank."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s03.webp",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "Vāseṭṭha, you have different births, names, clans, and families, yet have gone forth from the lay life to homelessness. When they ask you what you are, you claim to be ascetics who follow the Sakyan. But only when someone has faith in the Realized One—settled, rooted, and planted deep, strong, not to be shifted by any ascetic or brahmin or god or Māra or divinity or by anyone in the world—is it appropriate for them to say: ‘I am the Buddha’s bosom son, born from his mouth, born of principle, created by principle, heir to principle.’\n\nAn aristocrat, brahmin, peasant, menial, or ascetic who is restrained in body, speech, and mind, and develops the seven qualities on the side of awakening, becomes extinguished in this very life.",
        "verseLabel": "DN27 · What Came First — Bhikkhu Sujato / SuttaCentral (CC0); parallel to DA 5; The parallel Pāli excerpts emphasize confidence in the Buddha and equal access to ethical restraint and awakening factors",
        "scriptureCue": "DA・初小緣經",
        "scriptureCueAt": "01:26",
        "source": "https://suttacentral.net/dn27/en/sujato",
        "index": 15,
        "sourceLabel": "DN27 · What Came First — Bhikkhu Sujato / SuttaCentral (CC0); parallel to DA 5; The parallel Pāli excerpts emphasize confidence in the Buddha and equal access to ethical restraint and awakening factors",
        "quoteId": "F03",
        "comparisonNote": "The parallel Pāli excerpts emphasize confidence in the Buddha and equal access to ethical restraint and awakening factors. They do not repeat the exact Chinese three-jewels formula."
      },
      {
        "scene": "S03",
        "subtitle": 3,
        "at": "01:36",
        "title": "The Four Social Classes",
        "lines": [
          "Whether someone comes from an aristocratic or brahmin family, or from the classes of householders or workers,"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s03.webp",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "Vāseṭṭha, you have different births, names, clans, and families, yet have gone forth from the lay life to homelessness. When they ask you what you are, you claim to be ascetics who follow the Sakyan. But only when someone has faith in the Realized One—settled, rooted, and planted deep, strong, not to be shifted by any ascetic or brahmin or god or Māra or divinity or by anyone in the world—is it appropriate for them to say: ‘I am the Buddha’s bosom son, born from his mouth, born of principle, created by principle, heir to principle.’\n\nAn aristocrat, brahmin, peasant, menial, or ascetic who is restrained in body, speech, and mind, and develops the seven qualities on the side of awakening, becomes extinguished in this very life.",
        "verseLabel": "DN27 · What Came First — Bhikkhu Sujato / SuttaCentral (CC0); parallel to DA 5; The parallel Pāli excerpts emphasize confidence in the Buddha and equal access to ethical restraint and awakening factors",
        "scriptureCue": "DA・初小緣經",
        "scriptureCueAt": "01:26",
        "source": "https://suttacentral.net/dn27/en/sujato",
        "index": 16,
        "sourceLabel": "DN27 · What Came First — Bhikkhu Sujato / SuttaCentral (CC0); parallel to DA 5; The parallel Pāli excerpts emphasize confidence in the Buddha and equal access to ethical restraint and awakening factors",
        "quoteId": "F03",
        "comparisonNote": "The parallel Pāli excerpts emphasize confidence in the Buddha and equal access to ethical restraint and awakening factors. They do not repeat the exact Chinese three-jewels formula."
      },
      {
        "scene": "S04",
        "subtitle": 1,
        "at": "01:44",
        "title": "One Shared Path of Practice",
        "lines": [
          "if they have deep confidence in the Buddha, the teaching, and the Saṅgha, and fulfill noble ethical conduct,"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s04.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "Vāseṭṭha, you have different births, names, clans, and families, yet have gone forth from the lay life to homelessness. When they ask you what you are, you claim to be ascetics who follow the Sakyan. But only when someone has faith in the Realized One—settled, rooted, and planted deep, strong, not to be shifted by any ascetic or brahmin or god or Māra or divinity or by anyone in the world—is it appropriate for them to say: ‘I am the Buddha’s bosom son, born from his mouth, born of principle, created by principle, heir to principle.’\n\nAn aristocrat, brahmin, peasant, menial, or ascetic who is restrained in body, speech, and mind, and develops the seven qualities on the side of awakening, becomes extinguished in this very life.",
        "verseLabel": "DN27 · What Came First — Bhikkhu Sujato / SuttaCentral (CC0); parallel to DA 5; The parallel Pāli excerpts emphasize confidence in the Buddha and equal access to ethical restraint and awakening factors",
        "scriptureCue": "DA・初小緣經",
        "scriptureCueAt": "01:44",
        "source": "https://suttacentral.net/dn27/en/sujato",
        "index": 17,
        "sourceLabel": "DN27 · What Came First — Bhikkhu Sujato / SuttaCentral (CC0); parallel to DA 5; The parallel Pāli excerpts emphasize confidence in the Buddha and equal access to ethical restraint and awakening factors",
        "quoteId": "F03",
        "comparisonNote": "The parallel Pāli excerpts emphasize confidence in the Buddha and equal access to ethical restraint and awakening factors. They do not repeat the exact Chinese three-jewels formula."
      },
      {
        "scene": "S04",
        "subtitle": 2,
        "at": "01:50",
        "title": "One Shared Path of Practice",
        "lines": [
          "they can equally enter the four paths and four fruits of practice."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s04.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "Vāseṭṭha, you have different births, names, clans, and families, yet have gone forth from the lay life to homelessness. When they ask you what you are, you claim to be ascetics who follow the Sakyan. But only when someone has faith in the Realized One—settled, rooted, and planted deep, strong, not to be shifted by any ascetic or brahmin or god or Māra or divinity or by anyone in the world—is it appropriate for them to say: ‘I am the Buddha’s bosom son, born from his mouth, born of principle, created by principle, heir to principle.’\n\nAn aristocrat, brahmin, peasant, menial, or ascetic who is restrained in body, speech, and mind, and develops the seven qualities on the side of awakening, becomes extinguished in this very life.",
        "verseLabel": "DN27 · What Came First — Bhikkhu Sujato / SuttaCentral (CC0); parallel to DA 5; The parallel Pāli excerpts emphasize confidence in the Buddha and equal access to ethical restraint and awakening factors",
        "scriptureCue": "DA・初小緣經",
        "scriptureCueAt": "01:44",
        "source": "https://suttacentral.net/dn27/en/sujato",
        "index": 18,
        "sourceLabel": "DN27 · What Came First — Bhikkhu Sujato / SuttaCentral (CC0); parallel to DA 5; The parallel Pāli excerpts emphasize confidence in the Buddha and equal access to ethical restraint and awakening factors",
        "quoteId": "F03",
        "comparisonNote": "The parallel Pāli excerpts emphasize confidence in the Buddha and equal access to ethical restraint and awakening factors. They do not repeat the exact Chinese three-jewels formula."
      },
      {
        "scene": "S04",
        "subtitle": 3,
        "at": "01:54",
        "title": "One Shared Path of Practice",
        "lines": [
          "These are not only ways to describe attainment. They also give concrete expression to the Buddhist understanding that all beings are equal."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s04.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "Vāseṭṭha, you have different births, names, clans, and families, yet have gone forth from the lay life to homelessness. When they ask you what you are, you claim to be ascetics who follow the Sakyan. But only when someone has faith in the Realized One—settled, rooted, and planted deep, strong, not to be shifted by any ascetic or brahmin or god or Māra or divinity or by anyone in the world—is it appropriate for them to say: ‘I am the Buddha’s bosom son, born from his mouth, born of principle, created by principle, heir to principle.’\n\nAn aristocrat, brahmin, peasant, menial, or ascetic who is restrained in body, speech, and mind, and develops the seven qualities on the side of awakening, becomes extinguished in this very life.",
        "verseLabel": "DN27 · What Came First — Bhikkhu Sujato / SuttaCentral (CC0); parallel to DA 5; The parallel Pāli excerpts emphasize confidence in the Buddha and equal access to ethical restraint and awakening factors",
        "scriptureCue": "DA・初小緣經",
        "scriptureCueAt": "01:44",
        "source": "https://suttacentral.net/dn27/en/sujato",
        "index": 19,
        "sourceLabel": "DN27 · What Came First — Bhikkhu Sujato / SuttaCentral (CC0); parallel to DA 5; The parallel Pāli excerpts emphasize confidence in the Buddha and equal access to ethical restraint and awakening factors",
        "quoteId": "F03",
        "comparisonNote": "The parallel Pāli excerpts emphasize confidence in the Buddha and equal access to ethical restraint and awakening factors. They do not repeat the exact Chinese three-jewels formula."
      },
      {
        "scene": "S04",
        "subtitle": 4,
        "at": "02:02",
        "title": "One Shared Path of Practice",
        "lines": [
          "True nobility comes from a purified heart, not from one’s ancestry."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s04.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "Vāseṭṭha, you have different births, names, clans, and families, yet have gone forth from the lay life to homelessness. When they ask you what you are, you claim to be ascetics who follow the Sakyan. But only when someone has faith in the Realized One—settled, rooted, and planted deep, strong, not to be shifted by any ascetic or brahmin or god or Māra or divinity or by anyone in the world—is it appropriate for them to say: ‘I am the Buddha’s bosom son, born from his mouth, born of principle, created by principle, heir to principle.’\n\nAn aristocrat, brahmin, peasant, menial, or ascetic who is restrained in body, speech, and mind, and develops the seven qualities on the side of awakening, becomes extinguished in this very life.",
        "verseLabel": "DN27 · What Came First — Bhikkhu Sujato / SuttaCentral (CC0); parallel to DA 5; The parallel Pāli excerpts emphasize confidence in the Buddha and equal access to ethical restraint and awakening factors",
        "scriptureCue": "DA・初小緣經",
        "scriptureCueAt": "01:44",
        "source": "https://suttacentral.net/dn27/en/sujato",
        "index": 20,
        "sourceLabel": "DN27 · What Came First — Bhikkhu Sujato / SuttaCentral (CC0); parallel to DA 5; The parallel Pāli excerpts emphasize confidence in the Buddha and equal access to ethical restraint and awakening factors",
        "quoteId": "F03",
        "comparisonNote": "The parallel Pāli excerpts emphasize confidence in the Buddha and equal access to ethical restraint and awakening factors. They do not repeat the exact Chinese three-jewels formula."
      },
      {
        "scene": "S05",
        "subtitle": 1,
        "at": "02:06",
        "title": "An Ordinary Person Circles the Post",
        "lines": [
          "An ordinary person is like a dog whose leash, called craving,"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s05.webp",
        "dimensions": [
          1375,
          768
        ],
        "verse": "Suppose a hound on a leash was tethered to a strong post or pillar. It would just keep running and circling around that post or pillar. In the same way, take an unlearned ordinary person who has not seen the noble ones, and is neither skilled nor trained in their teaching. They’ve not seen true persons, and are neither skilled nor trained in their teaching. They regard form … feeling … perception … choices … consciousness as self, self as having consciousness, consciousness in self, or self in consciousness. They just keep running and circling around form, feeling, perception, choices, and consciousness. Doing so, they’re not freed from form, feeling, perception, choices, and consciousness. They’re not freed from rebirth, old age, and death, from sorrow, lamentation, pain, sadness, and distress. They’re not freed from suffering, I say.",
        "verseLabel": "SN22.99 · A Leash — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 266; The Chinese and Pāli descriptions of attachment to the aggregates differ; this is the exact Pāli hound-and-post passage",
        "scriptureCue": "SA266",
        "scriptureCueAt": "02:06",
        "source": "https://suttacentral.net/sn22.99/en/sujato",
        "index": 21,
        "sourceLabel": "SN22.99 · A Leash — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 266; The Chinese and Pāli descriptions of attachment to the aggregates differ; this is the exact Pāli hound-and-post passage",
        "quoteId": "F04",
        "comparisonNote": "The Chinese and Pāli descriptions of attachment to the aggregates differ; this is the exact Pāli hound-and-post passage."
      },
      {
        "scene": "S05",
        "subtitle": 2,
        "at": "02:12",
        "title": "An Ordinary Person Circles the Post",
        "lines": [
          "binds him tightly to a post representing the five grasping aggregates of body and mind."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s05.webp",
        "dimensions": [
          1375,
          768
        ],
        "verse": "Suppose a hound on a leash was tethered to a strong post or pillar. It would just keep running and circling around that post or pillar. In the same way, take an unlearned ordinary person who has not seen the noble ones, and is neither skilled nor trained in their teaching. They’ve not seen true persons, and are neither skilled nor trained in their teaching. They regard form … feeling … perception … choices … consciousness as self, self as having consciousness, consciousness in self, or self in consciousness. They just keep running and circling around form, feeling, perception, choices, and consciousness. Doing so, they’re not freed from form, feeling, perception, choices, and consciousness. They’re not freed from rebirth, old age, and death, from sorrow, lamentation, pain, sadness, and distress. They’re not freed from suffering, I say.",
        "verseLabel": "SN22.99 · A Leash — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 266; The Chinese and Pāli descriptions of attachment to the aggregates differ; this is the exact Pāli hound-and-post passage",
        "scriptureCue": "SA266",
        "scriptureCueAt": "02:06",
        "source": "https://suttacentral.net/sn22.99/en/sujato",
        "index": 22,
        "sourceLabel": "SN22.99 · A Leash — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 266; The Chinese and Pāli descriptions of attachment to the aggregates differ; this is the exact Pāli hound-and-post passage",
        "quoteId": "F04",
        "comparisonNote": "The Chinese and Pāli descriptions of attachment to the aggregates differ; this is the exact Pāli hound-and-post passage."
      },
      {
        "scene": "S05",
        "subtitle": 3,
        "at": "02:16",
        "title": "An Ordinary Person Circles the Post",
        "lines": [
          "No matter how hard he runs, he only circles blindly, going round and round in the stream of birth and death."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s05.webp",
        "dimensions": [
          1375,
          768
        ],
        "verse": "Suppose a hound on a leash was tethered to a strong post or pillar. It would just keep running and circling around that post or pillar. In the same way, take an unlearned ordinary person who has not seen the noble ones, and is neither skilled nor trained in their teaching. They’ve not seen true persons, and are neither skilled nor trained in their teaching. They regard form … feeling … perception … choices … consciousness as self, self as having consciousness, consciousness in self, or self in consciousness. They just keep running and circling around form, feeling, perception, choices, and consciousness. Doing so, they’re not freed from form, feeling, perception, choices, and consciousness. They’re not freed from rebirth, old age, and death, from sorrow, lamentation, pain, sadness, and distress. They’re not freed from suffering, I say.",
        "verseLabel": "SN22.99 · A Leash — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 266; The Chinese and Pāli descriptions of attachment to the aggregates differ; this is the exact Pāli hound-and-post passage",
        "scriptureCue": "SA266",
        "scriptureCueAt": "02:06",
        "source": "https://suttacentral.net/sn22.99/en/sujato",
        "index": 23,
        "sourceLabel": "SN22.99 · A Leash — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 266; The Chinese and Pāli descriptions of attachment to the aggregates differ; this is the exact Pāli hound-and-post passage",
        "quoteId": "F04",
        "comparisonNote": "The Chinese and Pāli descriptions of attachment to the aggregates differ; this is the exact Pāli hound-and-post passage."
      },
      {
        "scene": "S06",
        "subtitle": 1,
        "at": "02:22",
        "title": "The First Fruit: Stream-Entry",
        "lines": [
          "The first gate of freedom is the first fruit: stream-entry."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s06.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "And how is an individual a confirmed ascetic? It’s when a mendicant—with the ending of three fetters—is a stream-enterer, not liable to be reborn in the underworld, assured, destined for awakening. That’s how an individual is a confirmed ascetic.",
        "verseLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Chinese yellow-blue flower simile differs from the Pāli confirmed ascetic",
        "scriptureCue": "EA・黃藍花沙門",
        "scriptureCueAt": "02:22",
        "source": "https://suttacentral.net/an4.88/en/sujato",
        "index": 24,
        "sourceLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Chinese yellow-blue flower simile differs from the Pāli confirmed ascetic",
        "quoteId": "F05",
        "comparisonNote": "The Chinese yellow-blue flower simile differs from the Pāli confirmed ascetic. The Pāli excerpt does not include the Chinese seven-lives detail."
      },
      {
        "scene": "S06",
        "subtitle": 2,
        "at": "02:26",
        "title": "The First Fruit: Stream-Entry",
        "lines": [
          "Here, practitioners end the first three fetters. They break through the substantialist view that imagines a permanent self,"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s06.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "And how is an individual a confirmed ascetic? It’s when a mendicant—with the ending of three fetters—is a stream-enterer, not liable to be reborn in the underworld, assured, destined for awakening. That’s how an individual is a confirmed ascetic.",
        "verseLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Chinese yellow-blue flower simile differs from the Pāli confirmed ascetic",
        "scriptureCue": "EA・黃藍花沙門",
        "scriptureCueAt": "02:22",
        "source": "https://suttacentral.net/an4.88/en/sujato",
        "index": 25,
        "sourceLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Chinese yellow-blue flower simile differs from the Pāli confirmed ascetic",
        "quoteId": "F05",
        "comparisonNote": "The Chinese yellow-blue flower simile differs from the Pāli confirmed ascetic. The Pāli excerpt does not include the Chinese seven-lives detail."
      },
      {
        "scene": "S06",
        "subtitle": 3,
        "at": "02:34",
        "title": "The First Fruit: Stream-Entry",
        "lines": [
          "give up blind reliance on mere rituals and observances, and end doubt about the truth."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s06.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "And how is an individual a confirmed ascetic? It’s when a mendicant—with the ending of three fetters—is a stream-enterer, not liable to be reborn in the underworld, assured, destined for awakening. That’s how an individual is a confirmed ascetic.",
        "verseLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Chinese yellow-blue flower simile differs from the Pāli confirmed ascetic",
        "scriptureCue": "EA・黃藍花沙門",
        "scriptureCueAt": "02:22",
        "source": "https://suttacentral.net/an4.88/en/sujato",
        "index": 26,
        "sourceLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Chinese yellow-blue flower simile differs from the Pāli confirmed ascetic",
        "quoteId": "F05",
        "comparisonNote": "The Chinese yellow-blue flower simile differs from the Pāli confirmed ascetic. The Pāli excerpt does not include the Chinese seven-lives detail."
      },
      {
        "scene": "S06",
        "subtitle": 4,
        "at": "02:38",
        "title": "The First Fruit: Stream-Entry",
        "lines": [
          "It is as though wisdom’s sword has cut the dog’s leash at last, so he no longer has to run blindly in circles."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s06.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "And how is an individual a confirmed ascetic? It’s when a mendicant—with the ending of three fetters—is a stream-enterer, not liable to be reborn in the underworld, assured, destined for awakening. That’s how an individual is a confirmed ascetic.",
        "verseLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Chinese yellow-blue flower simile differs from the Pāli confirmed ascetic",
        "scriptureCue": "EA・黃藍花沙門",
        "scriptureCueAt": "02:22",
        "source": "https://suttacentral.net/an4.88/en/sujato",
        "index": 27,
        "sourceLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Chinese yellow-blue flower simile differs from the Pāli confirmed ascetic",
        "quoteId": "F05",
        "comparisonNote": "The Chinese yellow-blue flower simile differs from the Pāli confirmed ascetic. The Pāli excerpt does not include the Chinese seven-lives detail."
      },
      {
        "scene": "S06",
        "subtitle": 5,
        "at": "02:46",
        "title": "The First Fruit: Stream-Entry",
        "lines": [
          "The Chinese discourse compares a stream-enterer to the yellow-blue flower."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s06.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "And how is an individual a confirmed ascetic? It’s when a mendicant—with the ending of three fetters—is a stream-enterer, not liable to be reborn in the underworld, assured, destined for awakening. That’s how an individual is a confirmed ascetic.",
        "verseLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Chinese yellow-blue flower simile differs from the Pāli confirmed ascetic",
        "scriptureCue": "EA・黃藍花沙門",
        "scriptureCueAt": "02:22",
        "source": "https://suttacentral.net/an4.88/en/sujato",
        "index": 28,
        "sourceLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Chinese yellow-blue flower simile differs from the Pāli confirmed ascetic",
        "quoteId": "F05",
        "comparisonNote": "The Chinese yellow-blue flower simile differs from the Pāli confirmed ascetic. The Pāli excerpt does not include the Chinese seven-lives detail."
      },
      {
        "scene": "S06",
        "subtitle": 6,
        "at": "02:50",
        "title": "The First Fruit: Stream-Entry",
        "lines": [
          "Even after being picked in the morning, it can keep growing by evening."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s06.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "And how is an individual a confirmed ascetic? It’s when a mendicant—with the ending of three fetters—is a stream-enterer, not liable to be reborn in the underworld, assured, destined for awakening. That’s how an individual is a confirmed ascetic.",
        "verseLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Chinese yellow-blue flower simile differs from the Pāli confirmed ascetic",
        "scriptureCue": "EA・黃藍花沙門",
        "scriptureCueAt": "02:22",
        "source": "https://suttacentral.net/an4.88/en/sujato",
        "index": 29,
        "sourceLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Chinese yellow-blue flower simile differs from the Pāli confirmed ascetic",
        "quoteId": "F05",
        "comparisonNote": "The Chinese yellow-blue flower simile differs from the Pāli confirmed ascetic. The Pāli excerpt does not include the Chinese seven-lives detail."
      },
      {
        "scene": "S06",
        "subtitle": 7,
        "at": "02:56",
        "title": "The First Fruit: Stream-Entry",
        "lines": [
          "This represents a firm and living commitment to the path. Stream-enterers have entered the stream of freedom and will no longer fall into the three lower realms."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s06.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "And how is an individual a confirmed ascetic? It’s when a mendicant—with the ending of three fetters—is a stream-enterer, not liable to be reborn in the underworld, assured, destined for awakening. That’s how an individual is a confirmed ascetic.",
        "verseLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Chinese yellow-blue flower simile differs from the Pāli confirmed ascetic",
        "scriptureCue": "EA・黃藍花沙門",
        "scriptureCueAt": "02:22",
        "source": "https://suttacentral.net/an4.88/en/sujato",
        "index": 30,
        "sourceLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Chinese yellow-blue flower simile differs from the Pāli confirmed ascetic",
        "quoteId": "F05",
        "comparisonNote": "The Chinese yellow-blue flower simile differs from the Pāli confirmed ascetic. The Pāli excerpt does not include the Chinese seven-lives detail."
      },
      {
        "scene": "S06",
        "subtitle": 8,
        "at": "03:02",
        "title": "The First Fruit: Stream-Entry",
        "lines": [
          "After no more than seven further lives among gods and humans, they will reach the end of suffering and realize extinguishment."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s06.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "And how is an individual a confirmed ascetic? It’s when a mendicant—with the ending of three fetters—is a stream-enterer, not liable to be reborn in the underworld, assured, destined for awakening. That’s how an individual is a confirmed ascetic.",
        "verseLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Chinese yellow-blue flower simile differs from the Pāli confirmed ascetic",
        "scriptureCue": "EA・黃藍花沙門",
        "scriptureCueAt": "02:22",
        "source": "https://suttacentral.net/an4.88/en/sujato",
        "index": 31,
        "sourceLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Chinese yellow-blue flower simile differs from the Pāli confirmed ascetic",
        "quoteId": "F05",
        "comparisonNote": "The Chinese yellow-blue flower simile differs from the Pāli confirmed ascetic. The Pāli excerpt does not include the Chinese seven-lives detail."
      },
      {
        "scene": "S07",
        "subtitle": 1,
        "at": "03:10",
        "title": "Sensual Desire and Ill Will",
        "lines": [
          "Two powerful forces often disturb an ordinary person’s mind."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s07.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "Suppose there was a bowl of water that was mixed with dye such as red lac, turmeric, indigo, or rose madder. Even a person with clear eyes checking their own reflection wouldn’t truly know it or see it.",
        "verseLabel": "SN46.55 · With Saṅgārava — Bhikkhu Sujato / SuttaCentral (CC0)",
        "scriptureCue": "SN46.55 欲貪／染色水",
        "scriptureCueAt": "03:10",
        "source": "https://suttacentral.net/sn46.55/en/sujato",
        "index": 32,
        "sourceLabel": "SN46.55 · With Saṅgārava — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "F06",
        "comparisonNote": ""
      },
      {
        "scene": "S07",
        "subtitle": 2,
        "at": "03:14",
        "title": "Sensual Desire and Ill Will",
        "lines": [
          "The first is sensual desire. It is like adding vivid dye to pure water."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s07.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "Suppose there was a bowl of water that was mixed with dye such as red lac, turmeric, indigo, or rose madder. Even a person with clear eyes checking their own reflection wouldn’t truly know it or see it.",
        "verseLabel": "SN46.55 · With Saṅgārava — Bhikkhu Sujato / SuttaCentral (CC0)",
        "scriptureCue": "SN46.55 欲貪／染色水",
        "scriptureCueAt": "03:10",
        "source": "https://suttacentral.net/sn46.55/en/sujato",
        "index": 33,
        "sourceLabel": "SN46.55 · With Saṅgārava — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "F06",
        "comparisonNote": ""
      },
      {
        "scene": "S07",
        "subtitle": 3,
        "at": "03:20",
        "title": "Sensual Desire and Ill Will",
        "lines": [
          "Craving may look colorful and enticing,"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s07.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "Suppose there was a bowl of water that was mixed with dye such as red lac, turmeric, indigo, or rose madder. Even a person with clear eyes checking their own reflection wouldn’t truly know it or see it.",
        "verseLabel": "SN46.55 · With Saṅgārava — Bhikkhu Sujato / SuttaCentral (CC0)",
        "scriptureCue": "SN46.55 欲貪／染色水",
        "scriptureCueAt": "03:10",
        "source": "https://suttacentral.net/sn46.55/en/sujato",
        "index": 34,
        "sourceLabel": "SN46.55 · With Saṅgārava — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "F06",
        "comparisonNote": ""
      },
      {
        "scene": "S07",
        "subtitle": 4,
        "at": "03:24",
        "title": "Sensual Desire and Ill Will",
        "lines": [
          "but it takes away the mind’s clarity and prevents us from seeing what is true."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s07.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "Suppose there was a bowl of water that was mixed with dye such as red lac, turmeric, indigo, or rose madder. Even a person with clear eyes checking their own reflection wouldn’t truly know it or see it.",
        "verseLabel": "SN46.55 · With Saṅgārava — Bhikkhu Sujato / SuttaCentral (CC0)",
        "scriptureCue": "SN46.55 欲貪／染色水",
        "scriptureCueAt": "03:10",
        "source": "https://suttacentral.net/sn46.55/en/sujato",
        "index": 35,
        "sourceLabel": "SN46.55 · With Saṅgārava — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "F06",
        "comparisonNote": ""
      },
      {
        "scene": "S07",
        "subtitle": 5,
        "at": "03:30",
        "title": "Sensual Desire and Ill Will",
        "lines": [
          "The second is ill will. It is like a fierce fire burning beneath a bowl of water."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s07.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "Suppose there was a bowl of water that was heated by fire, boiling and bubbling. Even a person with clear eyes checking their own reflection wouldn’t truly know it or see it.",
        "verseLabel": "SN46.55 · With Saṅgārava — Bhikkhu Sujato / SuttaCentral (CC0)",
        "scriptureCue": "SN46.55 瞋恚／沸水",
        "scriptureCueAt": "03:30",
        "source": "https://suttacentral.net/sn46.55/en/sujato",
        "index": 36,
        "sourceLabel": "SN46.55 · With Saṅgārava — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "F07",
        "comparisonNote": ""
      },
      {
        "scene": "S07",
        "subtitle": 6,
        "at": "03:36",
        "title": "Sensual Desire and Ill Will",
        "lines": [
          "When we become angry, the mind boils and bubbles. It cannot grow still enough to see clearly."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s07.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "Suppose there was a bowl of water that was heated by fire, boiling and bubbling. Even a person with clear eyes checking their own reflection wouldn’t truly know it or see it.",
        "verseLabel": "SN46.55 · With Saṅgārava — Bhikkhu Sujato / SuttaCentral (CC0)",
        "scriptureCue": "SN46.55 瞋恚／沸水",
        "scriptureCueAt": "03:30",
        "source": "https://suttacentral.net/sn46.55/en/sujato",
        "index": 37,
        "sourceLabel": "SN46.55 · With Saṅgārava — Bhikkhu Sujato / SuttaCentral (CC0)",
        "quoteId": "F07",
        "comparisonNote": ""
      },
      {
        "scene": "S08",
        "subtitle": 1,
        "at": "03:44",
        "title": "The Second Fruit: Once-Returning",
        "lines": [
          "The second gate is the second fruit: once-returning. Besides ending the first three fetters,"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s08.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "And how is an individual a white lotus ascetic? It’s when a mendicant—with the ending of three fetters, and the weakening of greed, hate, and delusion—is a once-returner. They come back to this world once only, then make an end of suffering. That’s how an individual is a white lotus ascetic.",
        "verseLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Pāli white-lotus ascetic passage preserves its wording; the Chinese morning-to-evening flower simile remains in the authored narration",
        "scriptureCue": "EA・邠陀利花沙門",
        "scriptureCueAt": "03:44",
        "source": "https://suttacentral.net/an4.88/en/sujato",
        "index": 38,
        "sourceLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Pāli white-lotus ascetic passage preserves its wording; the Chinese morning-to-evening flower simile remains in the authored narration",
        "quoteId": "F08",
        "comparisonNote": "The Pāli white-lotus ascetic passage preserves its wording; the Chinese morning-to-evening flower simile remains in the authored narration."
      },
      {
        "scene": "S08",
        "subtitle": 2,
        "at": "03:50",
        "title": "The Second Fruit: Once-Returning",
        "lines": [
          "practitioners greatly weaken the driving forces of sensual desire and ill will."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s08.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "And how is an individual a white lotus ascetic? It’s when a mendicant—with the ending of three fetters, and the weakening of greed, hate, and delusion—is a once-returner. They come back to this world once only, then make an end of suffering. That’s how an individual is a white lotus ascetic.",
        "verseLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Pāli white-lotus ascetic passage preserves its wording; the Chinese morning-to-evening flower simile remains in the authored narration",
        "scriptureCue": "EA・邠陀利花沙門",
        "scriptureCueAt": "03:44",
        "source": "https://suttacentral.net/an4.88/en/sujato",
        "index": 39,
        "sourceLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Pāli white-lotus ascetic passage preserves its wording; the Chinese morning-to-evening flower simile remains in the authored narration",
        "quoteId": "F08",
        "comparisonNote": "The Pāli white-lotus ascetic passage preserves its wording; the Chinese morning-to-evening flower simile remains in the authored narration."
      },
      {
        "scene": "S08",
        "subtitle": 3,
        "at": "03:56",
        "title": "The Second Fruit: Once-Returning",
        "lines": [
          "If an ordinary person’s emotions are like boiling, cloudy water, a once-returner is like water whose fire has been taken away."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s08.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "And how is an individual a white lotus ascetic? It’s when a mendicant—with the ending of three fetters, and the weakening of greed, hate, and delusion—is a once-returner. They come back to this world once only, then make an end of suffering. That’s how an individual is a white lotus ascetic.",
        "verseLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Pāli white-lotus ascetic passage preserves its wording; the Chinese morning-to-evening flower simile remains in the authored narration",
        "scriptureCue": "EA・邠陀利花沙門",
        "scriptureCueAt": "03:44",
        "source": "https://suttacentral.net/an4.88/en/sujato",
        "index": 40,
        "sourceLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Pāli white-lotus ascetic passage preserves its wording; the Chinese morning-to-evening flower simile remains in the authored narration",
        "quoteId": "F08",
        "comparisonNote": "The Pāli white-lotus ascetic passage preserves its wording; the Chinese morning-to-evening flower simile remains in the authored narration."
      },
      {
        "scene": "S08",
        "subtitle": 4,
        "at": "04:02",
        "title": "The Second Fruit: Once-Returning",
        "lines": [
          "Even when small ripples of emotion remain, they are like warm water that soon settles and cools."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s08.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "And how is an individual a white lotus ascetic? It’s when a mendicant—with the ending of three fetters, and the weakening of greed, hate, and delusion—is a once-returner. They come back to this world once only, then make an end of suffering. That’s how an individual is a white lotus ascetic.",
        "verseLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Pāli white-lotus ascetic passage preserves its wording; the Chinese morning-to-evening flower simile remains in the authored narration",
        "scriptureCue": "EA・邠陀利花沙門",
        "scriptureCueAt": "03:44",
        "source": "https://suttacentral.net/an4.88/en/sujato",
        "index": 41,
        "sourceLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Pāli white-lotus ascetic passage preserves its wording; the Chinese morning-to-evening flower simile remains in the authored narration",
        "quoteId": "F08",
        "comparisonNote": "The Pāli white-lotus ascetic passage preserves its wording; the Chinese morning-to-evening flower simile remains in the authored narration."
      },
      {
        "scene": "S08",
        "subtitle": 5,
        "at": "04:10",
        "title": "The Second Fruit: Once-Returning",
        "lines": [
          "The Chinese discourse compares a once-returner to the puṇḍarīka flower: it opens in the morning and withers by evening."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s08.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "And how is an individual a white lotus ascetic? It’s when a mendicant—with the ending of three fetters, and the weakening of greed, hate, and delusion—is a once-returner. They come back to this world once only, then make an end of suffering. That’s how an individual is a white lotus ascetic.",
        "verseLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Pāli white-lotus ascetic passage preserves its wording; the Chinese morning-to-evening flower simile remains in the authored narration",
        "scriptureCue": "EA・邠陀利花沙門",
        "scriptureCueAt": "03:44",
        "source": "https://suttacentral.net/an4.88/en/sujato",
        "index": 42,
        "sourceLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Pāli white-lotus ascetic passage preserves its wording; the Chinese morning-to-evening flower simile remains in the authored narration",
        "quoteId": "F08",
        "comparisonNote": "The Pāli white-lotus ascetic passage preserves its wording; the Chinese morning-to-evening flower simile remains in the authored narration."
      },
      {
        "scene": "S08",
        "subtitle": 6,
        "at": "04:16",
        "title": "The Second Fruit: Once-Returning",
        "lines": [
          "This represents how little time they still have to suffer in repeated rebirth."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s08.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "And how is an individual a white lotus ascetic? It’s when a mendicant—with the ending of three fetters, and the weakening of greed, hate, and delusion—is a once-returner. They come back to this world once only, then make an end of suffering. That’s how an individual is a white lotus ascetic.",
        "verseLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Pāli white-lotus ascetic passage preserves its wording; the Chinese morning-to-evening flower simile remains in the authored narration",
        "scriptureCue": "EA・邠陀利花沙門",
        "scriptureCueAt": "03:44",
        "source": "https://suttacentral.net/an4.88/en/sujato",
        "index": 43,
        "sourceLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Pāli white-lotus ascetic passage preserves its wording; the Chinese morning-to-evening flower simile remains in the authored narration",
        "quoteId": "F08",
        "comparisonNote": "The Pāli white-lotus ascetic passage preserves its wording; the Chinese morning-to-evening flower simile remains in the authored narration."
      },
      {
        "scene": "S08",
        "subtitle": 7,
        "at": "04:20",
        "title": "The Second Fruit: Once-Returning",
        "lines": [
          "After returning at most once to this world, they will reach the end of the path to freedom."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s08.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "And how is an individual a white lotus ascetic? It’s when a mendicant—with the ending of three fetters, and the weakening of greed, hate, and delusion—is a once-returner. They come back to this world once only, then make an end of suffering. That’s how an individual is a white lotus ascetic.",
        "verseLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Pāli white-lotus ascetic passage preserves its wording; the Chinese morning-to-evening flower simile remains in the authored narration",
        "scriptureCue": "EA・邠陀利花沙門",
        "scriptureCueAt": "03:44",
        "source": "https://suttacentral.net/an4.88/en/sujato",
        "index": 44,
        "sourceLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Pāli white-lotus ascetic passage preserves its wording; the Chinese morning-to-evening flower simile remains in the authored narration",
        "quoteId": "F08",
        "comparisonNote": "The Pāli white-lotus ascetic passage preserves its wording; the Chinese morning-to-evening flower simile remains in the authored narration."
      },
      {
        "scene": "S09",
        "subtitle": 1,
        "at": "04:26",
        "title": "The Third Fruit: Non-Returning",
        "lines": [
          "The third gate is the third fruit: non-returning. Here the practice reaches a great transformation."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s09.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "And how is a mendicant unimpeded? It’s when a mendicant has given up the five lower fetters, cut them off at the root, made them like a palm stump, obliterated them, so they’re unable to arise in the future. That’s how a mendicant is unimpeded.",
        "verseLabel": "MN22 · The Simile of the Cobra — Bhikkhu Sujato / SuttaCentral (CC0); related comparison for SA 71, not a translation of the Chinese excerpt; The Pāli metaphor is unimpeded, not the Chinese crossbar",
        "scriptureCue": "SA71",
        "scriptureCueAt": "04:26",
        "source": "https://suttacentral.net/mn22/en/sujato",
        "index": 45,
        "sourceLabel": "MN22 · The Simile of the Cobra — Bhikkhu Sujato / SuttaCentral (CC0); related comparison for SA 71, not a translation of the Chinese excerpt; The Pāli metaphor is unimpeded, not the Chinese crossbar",
        "quoteId": "F09",
        "comparisonNote": "The Pāli metaphor is unimpeded, not the Chinese crossbar. The listed whole-discourse parallel SN 22.105 does not contain this five-lower-fetters formula; this related passage is from MN 22."
      },
      {
        "scene": "S09",
        "subtitle": 2,
        "at": "04:34",
        "title": "The Third Fruit: Non-Returning",
        "lines": [
          "Sensual desire and ill will are completely ended,"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s09.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "And how is a mendicant unimpeded? It’s when a mendicant has given up the five lower fetters, cut them off at the root, made them like a palm stump, obliterated them, so they’re unable to arise in the future. That’s how a mendicant is unimpeded.",
        "verseLabel": "MN22 · The Simile of the Cobra — Bhikkhu Sujato / SuttaCentral (CC0); related comparison for SA 71, not a translation of the Chinese excerpt; The Pāli metaphor is unimpeded, not the Chinese crossbar",
        "scriptureCue": "SA71",
        "scriptureCueAt": "04:26",
        "source": "https://suttacentral.net/mn22/en/sujato",
        "index": 46,
        "sourceLabel": "MN22 · The Simile of the Cobra — Bhikkhu Sujato / SuttaCentral (CC0); related comparison for SA 71, not a translation of the Chinese excerpt; The Pāli metaphor is unimpeded, not the Chinese crossbar",
        "quoteId": "F09",
        "comparisonNote": "The Pāli metaphor is unimpeded, not the Chinese crossbar. The listed whole-discourse parallel SN 22.105 does not contain this five-lower-fetters formula; this related passage is from MN 22."
      },
      {
        "scene": "S09",
        "subtitle": 3,
        "at": "04:38",
        "title": "The Third Fruit: Non-Returning",
        "lines": [
          "so all five heavy chains binding one to the sense realm—the five lower fetters—are cut."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s09.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "And how is a mendicant unimpeded? It’s when a mendicant has given up the five lower fetters, cut them off at the root, made them like a palm stump, obliterated them, so they’re unable to arise in the future. That’s how a mendicant is unimpeded.",
        "verseLabel": "MN22 · The Simile of the Cobra — Bhikkhu Sujato / SuttaCentral (CC0); related comparison for SA 71, not a translation of the Chinese excerpt; The Pāli metaphor is unimpeded, not the Chinese crossbar",
        "scriptureCue": "SA71",
        "scriptureCueAt": "04:26",
        "source": "https://suttacentral.net/mn22/en/sujato",
        "index": 47,
        "sourceLabel": "MN22 · The Simile of the Cobra — Bhikkhu Sujato / SuttaCentral (CC0); related comparison for SA 71, not a translation of the Chinese excerpt; The Pāli metaphor is unimpeded, not the Chinese crossbar",
        "quoteId": "F09",
        "comparisonNote": "The Pāli metaphor is unimpeded, not the Chinese crossbar. The listed whole-discourse parallel SN 22.105 does not contain this five-lower-fetters formula; this related passage is from MN 22."
      },
      {
        "scene": "S09",
        "subtitle": 4,
        "at": "04:44",
        "title": "The Third Fruit: Non-Returning",
        "lines": [
          "The Chinese discourse describes this as breaking through a barrier,"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s09.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "And how is a mendicant unimpeded? It’s when a mendicant has given up the five lower fetters, cut them off at the root, made them like a palm stump, obliterated them, so they’re unable to arise in the future. That’s how a mendicant is unimpeded.",
        "verseLabel": "MN22 · The Simile of the Cobra — Bhikkhu Sujato / SuttaCentral (CC0); related comparison for SA 71, not a translation of the Chinese excerpt; The Pāli metaphor is unimpeded, not the Chinese crossbar",
        "scriptureCue": "SA71",
        "scriptureCueAt": "04:26",
        "source": "https://suttacentral.net/mn22/en/sujato",
        "index": 48,
        "sourceLabel": "MN22 · The Simile of the Cobra — Bhikkhu Sujato / SuttaCentral (CC0); related comparison for SA 71, not a translation of the Chinese excerpt; The Pāli metaphor is unimpeded, not the Chinese crossbar",
        "quoteId": "F09",
        "comparisonNote": "The Pāli metaphor is unimpeded, not the Chinese crossbar. The listed whole-discourse parallel SN 22.105 does not contain this five-lower-fetters formula; this related passage is from MN 22."
      },
      {
        "scene": "S09",
        "subtitle": 5,
        "at": "04:48",
        "title": "The Third Fruit: Non-Returning",
        "lines": [
          "as though the crossbar of the gate confining beings to the sense realm has been broken."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s09.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "And how is a mendicant unimpeded? It’s when a mendicant has given up the five lower fetters, cut them off at the root, made them like a palm stump, obliterated them, so they’re unable to arise in the future. That’s how a mendicant is unimpeded.",
        "verseLabel": "MN22 · The Simile of the Cobra — Bhikkhu Sujato / SuttaCentral (CC0); related comparison for SA 71, not a translation of the Chinese excerpt; The Pāli metaphor is unimpeded, not the Chinese crossbar",
        "scriptureCue": "SA71",
        "scriptureCueAt": "04:26",
        "source": "https://suttacentral.net/mn22/en/sujato",
        "index": 49,
        "sourceLabel": "MN22 · The Simile of the Cobra — Bhikkhu Sujato / SuttaCentral (CC0); related comparison for SA 71, not a translation of the Chinese excerpt; The Pāli metaphor is unimpeded, not the Chinese crossbar",
        "quoteId": "F09",
        "comparisonNote": "The Pāli metaphor is unimpeded, not the Chinese crossbar. The listed whole-discourse parallel SN 22.105 does not contain this five-lower-fetters formula; this related passage is from MN 22."
      },
      {
        "scene": "S09",
        "subtitle": 6,
        "at": "04:52",
        "title": "The Third Fruit: Non-Returning",
        "lines": [
          "It also calls them “gentle ascetics,” for a non-returner’s heart has become thoroughly well-tamed."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s09.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "And how is an individual a pink lotus ascetic? It’s when a mendicant—with the ending of the five lower fetters—is reborn spontaneously. They’re extinguished there, and are not liable to return from that world. That’s how an individual is a pink lotus ascetic.",
        "verseLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Chinese gentle ascetic corresponds in this parallel to the Pāli pink-lotus ascetic; the distinct names are preserved",
        "scriptureCue": "EA 28.7 柔軟沙門",
        "scriptureCueAt": "04:52",
        "source": "https://suttacentral.net/an4.88/en/sujato",
        "index": 50,
        "sourceLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Chinese gentle ascetic corresponds in this parallel to the Pāli pink-lotus ascetic; the distinct names are preserved",
        "quoteId": "F10",
        "comparisonNote": "The Chinese gentle ascetic corresponds in this parallel to the Pāli pink-lotus ascetic; the distinct names are preserved."
      },
      {
        "scene": "S09",
        "subtitle": 7,
        "at": "05:00",
        "title": "The Third Fruit: Non-Returning",
        "lines": [
          "They will never again be shaken by the coarse troubles and emotions of the sense realm."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s09.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "And how is an individual a pink lotus ascetic? It’s when a mendicant—with the ending of the five lower fetters—is reborn spontaneously. They’re extinguished there, and are not liable to return from that world. That’s how an individual is a pink lotus ascetic.",
        "verseLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Chinese gentle ascetic corresponds in this parallel to the Pāli pink-lotus ascetic; the distinct names are preserved",
        "scriptureCue": "EA 28.7 柔軟沙門",
        "scriptureCueAt": "04:52",
        "source": "https://suttacentral.net/an4.88/en/sujato",
        "index": 51,
        "sourceLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Chinese gentle ascetic corresponds in this parallel to the Pāli pink-lotus ascetic; the distinct names are preserved",
        "quoteId": "F10",
        "comparisonNote": "The Chinese gentle ascetic corresponds in this parallel to the Pāli pink-lotus ascetic; the distinct names are preserved."
      },
      {
        "scene": "S09",
        "subtitle": 8,
        "at": "05:04",
        "title": "The Third Fruit: Non-Returning",
        "lines": [
          "At the end of this life, they are reborn in a pure, higher heavenly realm,"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s09.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "And how is an individual a pink lotus ascetic? It’s when a mendicant—with the ending of the five lower fetters—is reborn spontaneously. They’re extinguished there, and are not liable to return from that world. That’s how an individual is a pink lotus ascetic.",
        "verseLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Chinese gentle ascetic corresponds in this parallel to the Pāli pink-lotus ascetic; the distinct names are preserved",
        "scriptureCue": "EA 28.7 柔軟沙門",
        "scriptureCueAt": "04:52",
        "source": "https://suttacentral.net/an4.88/en/sujato",
        "index": 52,
        "sourceLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Chinese gentle ascetic corresponds in this parallel to the Pāli pink-lotus ascetic; the distinct names are preserved",
        "quoteId": "F10",
        "comparisonNote": "The Chinese gentle ascetic corresponds in this parallel to the Pāli pink-lotus ascetic; the distinct names are preserved."
      },
      {
        "scene": "S09",
        "subtitle": 9,
        "at": "05:10",
        "title": "The Third Fruit: Non-Returning",
        "lines": [
          "and will not return to this troubled world."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s09.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "And how is an individual a pink lotus ascetic? It’s when a mendicant—with the ending of the five lower fetters—is reborn spontaneously. They’re extinguished there, and are not liable to return from that world. That’s how an individual is a pink lotus ascetic.",
        "verseLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Chinese gentle ascetic corresponds in this parallel to the Pāli pink-lotus ascetic; the distinct names are preserved",
        "scriptureCue": "EA 28.7 柔軟沙門",
        "scriptureCueAt": "04:52",
        "source": "https://suttacentral.net/an4.88/en/sujato",
        "index": 53,
        "sourceLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Chinese gentle ascetic corresponds in this parallel to the Pāli pink-lotus ascetic; the distinct names are preserved",
        "quoteId": "F10",
        "comparisonNote": "The Chinese gentle ascetic corresponds in this parallel to the Pāli pink-lotus ascetic; the distinct names are preserved."
      },
      {
        "scene": "S10",
        "subtitle": 1,
        "at": "05:14",
        "title": "The Fourth Fruit: The Perfected One",
        "lines": [
          "The final gate is the fourth fruit: the perfected one, the arahant."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s10.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "And how is an individual a delicate ascetic of ascetics? It’s when a mendicant realizes the undefiled freedom of heart and freedom by wisdom. And they live having realized it with their own insight in this very life due to the ending of defilements. That’s how an individual is a delicate ascetic of ascetics.",
        "verseLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7",
        "scriptureCue": "EA 28.7 柔軟中柔軟沙門",
        "scriptureCueAt": "05:14",
        "source": "https://suttacentral.net/an4.88/en/sujato",
        "index": 54,
        "sourceLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7",
        "quoteId": "F11",
        "comparisonNote": ""
      },
      {
        "scene": "S10",
        "subtitle": 2,
        "at": "05:18",
        "title": "The Fourth Fruit: The Perfected One",
        "lines": [
          "With very subtle wisdom, practitioners remove the last five invisible threads, the five higher fetters."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s10.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "And how is an individual a delicate ascetic of ascetics? It’s when a mendicant realizes the undefiled freedom of heart and freedom by wisdom. And they live having realized it with their own insight in this very life due to the ending of defilements. That’s how an individual is a delicate ascetic of ascetics.",
        "verseLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7",
        "scriptureCue": "EA 28.7 柔軟中柔軟沙門",
        "scriptureCueAt": "05:14",
        "source": "https://suttacentral.net/an4.88/en/sujato",
        "index": 55,
        "sourceLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7",
        "quoteId": "F11",
        "comparisonNote": ""
      },
      {
        "scene": "S10",
        "subtitle": 3,
        "at": "05:26",
        "title": "The Fourth Fruit: The Perfected One",
        "lines": [
          "These include attachment to the refined meditative realms of luminous form and the formless,"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s10.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "And how is an individual a delicate ascetic of ascetics? It’s when a mendicant realizes the undefiled freedom of heart and freedom by wisdom. And they live having realized it with their own insight in this very life due to the ending of defilements. That’s how an individual is a delicate ascetic of ascetics.",
        "verseLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7",
        "scriptureCue": "EA 28.7 柔軟中柔軟沙門",
        "scriptureCueAt": "05:14",
        "source": "https://suttacentral.net/an4.88/en/sujato",
        "index": 56,
        "sourceLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7",
        "quoteId": "F11",
        "comparisonNote": ""
      },
      {
        "scene": "S10",
        "subtitle": 4,
        "at": "05:30",
        "title": "The Fourth Fruit: The Perfected One",
        "lines": [
          "subtle mental restlessness, an underlying sense of superiority—conceit—"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s10.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "And how is an individual a delicate ascetic of ascetics? It’s when a mendicant realizes the undefiled freedom of heart and freedom by wisdom. And they live having realized it with their own insight in this very life due to the ending of defilements. That’s how an individual is a delicate ascetic of ascetics.",
        "verseLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7",
        "scriptureCue": "EA 28.7 柔軟中柔軟沙門",
        "scriptureCueAt": "05:14",
        "source": "https://suttacentral.net/an4.88/en/sujato",
        "index": 57,
        "sourceLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7",
        "quoteId": "F11",
        "comparisonNote": ""
      },
      {
        "scene": "S10",
        "subtitle": 5,
        "at": "05:34",
        "title": "The Fourth Fruit: The Perfected One",
        "lines": [
          "and the deepest blind spot, ignorance. All ten fetters are ended. The work of liberation by subtraction is complete."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s10.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "And how is an individual a delicate ascetic of ascetics? It’s when a mendicant realizes the undefiled freedom of heart and freedom by wisdom. And they live having realized it with their own insight in this very life due to the ending of defilements. That’s how an individual is a delicate ascetic of ascetics.",
        "verseLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7",
        "scriptureCue": "EA 28.7 柔軟中柔軟沙門",
        "scriptureCueAt": "05:14",
        "source": "https://suttacentral.net/an4.88/en/sujato",
        "index": 58,
        "sourceLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7",
        "quoteId": "F11",
        "comparisonNote": ""
      },
      {
        "scene": "S10",
        "subtitle": 6,
        "at": "05:40",
        "title": "The Fourth Fruit: The Perfected One",
        "lines": [
          "Like a palm tree whose crown has been cut off, the defilements can never grow again."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s10.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "These are all cut off at the root, made like a palm stump, obliterated, and unable to arise in the future.",
        "verseLabel": "SN12.35 · Ignorance is a Requirement — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 297; The palm-stump formula is excerpted from the context of mistaken questions ending when ignorance ceases",
        "scriptureCue": "SA297",
        "scriptureCueAt": "05:40",
        "source": "https://suttacentral.net/sn12.35/en/sujato",
        "index": 59,
        "sourceLabel": "SN12.35 · Ignorance is a Requirement — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 297; The palm-stump formula is excerpted from the context of mistaken questions ending when ignorance ceases",
        "quoteId": "F12",
        "comparisonNote": "The palm-stump formula is excerpted from the context of mistaken questions ending when ignorance ceases. The official full parallel covers SN 12.35–36."
      },
      {
        "scene": "S10",
        "subtitle": 7,
        "at": "05:46",
        "title": "The Fourth Fruit: The Perfected One",
        "lines": [
          "The Chinese discourse honors them as “the gentlest among gentle ascetics.” Their hearts have laid down every burden,"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s10.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "And how is an individual a delicate ascetic of ascetics? It’s when a mendicant realizes the undefiled freedom of heart and freedom by wisdom. And they live having realized it with their own insight in this very life due to the ending of defilements. That’s how an individual is a delicate ascetic of ascetics.",
        "verseLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7",
        "scriptureCue": "EA 28.7 柔軟中柔軟沙門",
        "scriptureCueAt": "05:46",
        "source": "https://suttacentral.net/an4.88/en/sujato",
        "index": 60,
        "sourceLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7",
        "quoteId": "F11",
        "comparisonNote": ""
      },
      {
        "scene": "S10",
        "subtitle": 8,
        "at": "05:54",
        "title": "The Fourth Fruit: The Perfected One",
        "lines": [
          "reaching complete purity, nonattachment, and freedom."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s10.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "And how is an individual a delicate ascetic of ascetics? It’s when a mendicant realizes the undefiled freedom of heart and freedom by wisdom. And they live having realized it with their own insight in this very life due to the ending of defilements. That’s how an individual is a delicate ascetic of ascetics.",
        "verseLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7",
        "scriptureCue": "EA 28.7 柔軟中柔軟沙門",
        "scriptureCueAt": "05:46",
        "source": "https://suttacentral.net/an4.88/en/sujato",
        "index": 61,
        "sourceLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7",
        "quoteId": "F11",
        "comparisonNote": ""
      },
      {
        "scene": "S11",
        "subtitle": 1,
        "at": "06:00",
        "title": "Safety in This Very Life",
        "lines": [
          "At this point you may be thinking, “Ending the ten fetters and no longer being reborn"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "When that noble disciple has a mind that’s free of enmity and ill will, uncorrupted and purified, they’ve won four consolations in this very life. ‘If it turns out there is another world, and good and bad deeds have a result, then—when the body breaks up, after death—I’ll be reborn in a good place, a heavenly realm.’ This is the first consolation they’ve won. ‘If it turns out there is no other world, and good and bad deeds don’t have a result, then in this very life I’ll keep myself free of enmity and ill will, untroubled and happy.’ This is the second consolation they’ve won. ‘If it turns out that bad things happen to people who do bad things, then since I have no bad intentions, and since I’m not doing anything bad, how can suffering touch me?’ This is the third consolation they’ve won. ‘If it turns out that bad things don’t happen to people who do bad things, then I still see myself pure on both sides.’ This is the fourth consolation they’ve won.",
        "verseLabel": "AN3.65 · With the Kālāmas of Kesamutta — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 16; The Chinese and Pāli word the four assurances differently",
        "scriptureCue": "MA・伽藍經",
        "scriptureCueAt": "06:00",
        "source": "https://suttacentral.net/an3.65/en/sujato",
        "index": 62,
        "sourceLabel": "AN3.65 · With the Kālāmas of Kesamutta — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 16; The Chinese and Pāli word the four assurances differently",
        "quoteId": "F13",
        "comparisonNote": "The Chinese and Pāli word the four assurances differently. The complete four-consolation Pāli sequence is retained, rather than calling one rewritten sentence the fourth."
      },
      {
        "scene": "S11",
        "subtitle": 2,
        "at": "06:04",
        "title": "Safety in This Very Life",
        "lines": [
          "sounds very far away. I am not even sure whether there is a next life!”"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "When that noble disciple has a mind that’s free of enmity and ill will, uncorrupted and purified, they’ve won four consolations in this very life. ‘If it turns out there is another world, and good and bad deeds have a result, then—when the body breaks up, after death—I’ll be reborn in a good place, a heavenly realm.’ This is the first consolation they’ve won. ‘If it turns out there is no other world, and good and bad deeds don’t have a result, then in this very life I’ll keep myself free of enmity and ill will, untroubled and happy.’ This is the second consolation they’ve won. ‘If it turns out that bad things happen to people who do bad things, then since I have no bad intentions, and since I’m not doing anything bad, how can suffering touch me?’ This is the third consolation they’ve won. ‘If it turns out that bad things don’t happen to people who do bad things, then I still see myself pure on both sides.’ This is the fourth consolation they’ve won.",
        "verseLabel": "AN3.65 · With the Kālāmas of Kesamutta — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 16; The Chinese and Pāli word the four assurances differently",
        "scriptureCue": "MA・伽藍經",
        "scriptureCueAt": "06:00",
        "source": "https://suttacentral.net/an3.65/en/sujato",
        "index": 63,
        "sourceLabel": "AN3.65 · With the Kālāmas of Kesamutta — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 16; The Chinese and Pāli word the four assurances differently",
        "quoteId": "F13",
        "comparisonNote": "The Chinese and Pāli word the four assurances differently. The complete four-consolation Pāli sequence is retained, rather than calling one rewritten sentence the fourth."
      },
      {
        "scene": "S11",
        "subtitle": 3,
        "at": "06:12",
        "title": "Safety in This Very Life",
        "lines": [
          "More than two thousand years ago, when the Buddha spoke to the Kālāmas,"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "When that noble disciple has a mind that’s free of enmity and ill will, uncorrupted and purified, they’ve won four consolations in this very life. ‘If it turns out there is another world, and good and bad deeds have a result, then—when the body breaks up, after death—I’ll be reborn in a good place, a heavenly realm.’ This is the first consolation they’ve won. ‘If it turns out there is no other world, and good and bad deeds don’t have a result, then in this very life I’ll keep myself free of enmity and ill will, untroubled and happy.’ This is the second consolation they’ve won. ‘If it turns out that bad things happen to people who do bad things, then since I have no bad intentions, and since I’m not doing anything bad, how can suffering touch me?’ This is the third consolation they’ve won. ‘If it turns out that bad things don’t happen to people who do bad things, then I still see myself pure on both sides.’ This is the fourth consolation they’ve won.",
        "verseLabel": "AN3.65 · With the Kālāmas of Kesamutta — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 16; The Chinese and Pāli word the four assurances differently",
        "scriptureCue": "MA・伽藍經",
        "scriptureCueAt": "06:00",
        "source": "https://suttacentral.net/an3.65/en/sujato",
        "index": 64,
        "sourceLabel": "AN3.65 · With the Kālāmas of Kesamutta — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 16; The Chinese and Pāli word the four assurances differently",
        "quoteId": "F13",
        "comparisonNote": "The Chinese and Pāli word the four assurances differently. The complete four-consolation Pāli sequence is retained, rather than calling one rewritten sentence the fourth."
      },
      {
        "scene": "S11",
        "subtitle": 4,
        "at": "06:18",
        "title": "Safety in This Very Life",
        "lines": [
          "he gave a deeply human answer: we need not rely on blind belief."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "When that noble disciple has a mind that’s free of enmity and ill will, uncorrupted and purified, they’ve won four consolations in this very life. ‘If it turns out there is another world, and good and bad deeds have a result, then—when the body breaks up, after death—I’ll be reborn in a good place, a heavenly realm.’ This is the first consolation they’ve won. ‘If it turns out there is no other world, and good and bad deeds don’t have a result, then in this very life I’ll keep myself free of enmity and ill will, untroubled and happy.’ This is the second consolation they’ve won. ‘If it turns out that bad things happen to people who do bad things, then since I have no bad intentions, and since I’m not doing anything bad, how can suffering touch me?’ This is the third consolation they’ve won. ‘If it turns out that bad things don’t happen to people who do bad things, then I still see myself pure on both sides.’ This is the fourth consolation they’ve won.",
        "verseLabel": "AN3.65 · With the Kālāmas of Kesamutta — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 16; The Chinese and Pāli word the four assurances differently",
        "scriptureCue": "MA・伽藍經",
        "scriptureCueAt": "06:00",
        "source": "https://suttacentral.net/an3.65/en/sujato",
        "index": 65,
        "sourceLabel": "AN3.65 · With the Kālāmas of Kesamutta — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 16; The Chinese and Pāli word the four assurances differently",
        "quoteId": "F13",
        "comparisonNote": "The Chinese and Pāli word the four assurances differently. The complete four-consolation Pāli sequence is retained, rather than calling one rewritten sentence the fourth."
      },
      {
        "scene": "S11",
        "subtitle": 5,
        "at": "06:24",
        "title": "Safety in This Very Life",
        "lines": [
          "We can examine for ourselves what is beneficial here and now."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "When that noble disciple has a mind that’s free of enmity and ill will, uncorrupted and purified, they’ve won four consolations in this very life. ‘If it turns out there is another world, and good and bad deeds have a result, then—when the body breaks up, after death—I’ll be reborn in a good place, a heavenly realm.’ This is the first consolation they’ve won. ‘If it turns out there is no other world, and good and bad deeds don’t have a result, then in this very life I’ll keep myself free of enmity and ill will, untroubled and happy.’ This is the second consolation they’ve won. ‘If it turns out that bad things happen to people who do bad things, then since I have no bad intentions, and since I’m not doing anything bad, how can suffering touch me?’ This is the third consolation they’ve won. ‘If it turns out that bad things don’t happen to people who do bad things, then I still see myself pure on both sides.’ This is the fourth consolation they’ve won.",
        "verseLabel": "AN3.65 · With the Kālāmas of Kesamutta — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 16; The Chinese and Pāli word the four assurances differently",
        "scriptureCue": "MA・伽藍經",
        "scriptureCueAt": "06:00",
        "source": "https://suttacentral.net/an3.65/en/sujato",
        "index": 66,
        "sourceLabel": "AN3.65 · With the Kālāmas of Kesamutta — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 16; The Chinese and Pāli word the four assurances differently",
        "quoteId": "F13",
        "comparisonNote": "The Chinese and Pāli word the four assurances differently. The complete four-consolation Pāli sequence is retained, rather than calling one rewritten sentence the fourth."
      },
      {
        "scene": "S11",
        "subtitle": 6,
        "at": "06:30",
        "title": "Safety in This Very Life",
        "lines": [
          "Even if we set aside discussion of future lives or rebirth in heaven,"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "When that noble disciple has a mind that’s free of enmity and ill will, uncorrupted and purified, they’ve won four consolations in this very life. ‘If it turns out there is another world, and good and bad deeds have a result, then—when the body breaks up, after death—I’ll be reborn in a good place, a heavenly realm.’ This is the first consolation they’ve won. ‘If it turns out there is no other world, and good and bad deeds don’t have a result, then in this very life I’ll keep myself free of enmity and ill will, untroubled and happy.’ This is the second consolation they’ve won. ‘If it turns out that bad things happen to people who do bad things, then since I have no bad intentions, and since I’m not doing anything bad, how can suffering touch me?’ This is the third consolation they’ve won. ‘If it turns out that bad things don’t happen to people who do bad things, then I still see myself pure on both sides.’ This is the fourth consolation they’ve won.",
        "verseLabel": "AN3.65 · With the Kālāmas of Kesamutta — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 16; The Chinese and Pāli word the four assurances differently",
        "scriptureCue": "MA・伽藍經",
        "scriptureCueAt": "06:00",
        "source": "https://suttacentral.net/an3.65/en/sujato",
        "index": 67,
        "sourceLabel": "AN3.65 · With the Kālāmas of Kesamutta — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 16; The Chinese and Pāli word the four assurances differently",
        "quoteId": "F13",
        "comparisonNote": "The Chinese and Pāli word the four assurances differently. The complete four-consolation Pāli sequence is retained, rather than calling one rewritten sentence the fourth."
      },
      {
        "scene": "S11",
        "subtitle": 7,
        "at": "06:34",
        "title": "Safety in This Very Life",
        "lines": [
          "simply reducing greed, hate, and delusion in this very life"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "When that noble disciple has a mind that’s free of enmity and ill will, uncorrupted and purified, they’ve won four consolations in this very life. ‘If it turns out there is another world, and good and bad deeds have a result, then—when the body breaks up, after death—I’ll be reborn in a good place, a heavenly realm.’ This is the first consolation they’ve won. ‘If it turns out there is no other world, and good and bad deeds don’t have a result, then in this very life I’ll keep myself free of enmity and ill will, untroubled and happy.’ This is the second consolation they’ve won. ‘If it turns out that bad things happen to people who do bad things, then since I have no bad intentions, and since I’m not doing anything bad, how can suffering touch me?’ This is the third consolation they’ve won. ‘If it turns out that bad things don’t happen to people who do bad things, then I still see myself pure on both sides.’ This is the fourth consolation they’ve won.",
        "verseLabel": "AN3.65 · With the Kālāmas of Kesamutta — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 16; The Chinese and Pāli word the four assurances differently",
        "scriptureCue": "MA・伽藍經",
        "scriptureCueAt": "06:00",
        "source": "https://suttacentral.net/an3.65/en/sujato",
        "index": 68,
        "sourceLabel": "AN3.65 · With the Kālāmas of Kesamutta — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 16; The Chinese and Pāli word the four assurances differently",
        "quoteId": "F13",
        "comparisonNote": "The Chinese and Pāli word the four assurances differently. The complete four-consolation Pāli sequence is retained, rather than calling one rewritten sentence the fourth."
      },
      {
        "scene": "S11",
        "subtitle": 8,
        "at": "06:38",
        "title": "Safety in This Very Life",
        "lines": [
          "means we need not suffer from doing harm. We can live without conflict with others, our hearts filled with clear, untroubled joy."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "When that noble disciple has a mind that’s free of enmity and ill will, uncorrupted and purified, they’ve won four consolations in this very life. ‘If it turns out there is another world, and good and bad deeds have a result, then—when the body breaks up, after death—I’ll be reborn in a good place, a heavenly realm.’ This is the first consolation they’ve won. ‘If it turns out there is no other world, and good and bad deeds don’t have a result, then in this very life I’ll keep myself free of enmity and ill will, untroubled and happy.’ This is the second consolation they’ve won. ‘If it turns out that bad things happen to people who do bad things, then since I have no bad intentions, and since I’m not doing anything bad, how can suffering touch me?’ This is the third consolation they’ve won. ‘If it turns out that bad things don’t happen to people who do bad things, then I still see myself pure on both sides.’ This is the fourth consolation they’ve won.",
        "verseLabel": "AN3.65 · With the Kālāmas of Kesamutta — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 16; The Chinese and Pāli word the four assurances differently",
        "scriptureCue": "MA・伽藍經",
        "scriptureCueAt": "06:00",
        "source": "https://suttacentral.net/an3.65/en/sujato",
        "index": 69,
        "sourceLabel": "AN3.65 · With the Kālāmas of Kesamutta — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 16; The Chinese and Pāli word the four assurances differently",
        "quoteId": "F13",
        "comparisonNote": "The Chinese and Pāli word the four assurances differently. The complete four-consolation Pāli sequence is retained, rather than calling one rewritten sentence the fourth."
      },
      {
        "scene": "S11",
        "subtitle": 9,
        "at": "06:46",
        "title": "Safety in This Very Life",
        "lines": [
          "This clarity and ease, born of not doing harm, not being greedy, and not hating,"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "When that noble disciple has a mind that’s free of enmity and ill will, uncorrupted and purified, they’ve won four consolations in this very life. ‘If it turns out there is another world, and good and bad deeds have a result, then—when the body breaks up, after death—I’ll be reborn in a good place, a heavenly realm.’ This is the first consolation they’ve won. ‘If it turns out there is no other world, and good and bad deeds don’t have a result, then in this very life I’ll keep myself free of enmity and ill will, untroubled and happy.’ This is the second consolation they’ve won. ‘If it turns out that bad things happen to people who do bad things, then since I have no bad intentions, and since I’m not doing anything bad, how can suffering touch me?’ This is the third consolation they’ve won. ‘If it turns out that bad things don’t happen to people who do bad things, then I still see myself pure on both sides.’ This is the fourth consolation they’ve won.",
        "verseLabel": "AN3.65 · With the Kālāmas of Kesamutta — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 16; The Chinese and Pāli word the four assurances differently",
        "scriptureCue": "MA・伽藍經",
        "scriptureCueAt": "06:00",
        "source": "https://suttacentral.net/an3.65/en/sujato",
        "index": 70,
        "sourceLabel": "AN3.65 · With the Kālāmas of Kesamutta — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 16; The Chinese and Pāli word the four assurances differently",
        "quoteId": "F13",
        "comparisonNote": "The Chinese and Pāli word the four assurances differently. The complete four-consolation Pāli sequence is retained, rather than calling one rewritten sentence the fourth."
      },
      {
        "scene": "S11",
        "subtitle": 10,
        "at": "06:52",
        "title": "Safety in This Very Life",
        "lines": [
          "is a safe dwelling we can reach within the pressures of modern life."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "When that noble disciple has a mind that’s free of enmity and ill will, uncorrupted and purified, they’ve won four consolations in this very life. ‘If it turns out there is another world, and good and bad deeds have a result, then—when the body breaks up, after death—I’ll be reborn in a good place, a heavenly realm.’ This is the first consolation they’ve won. ‘If it turns out there is no other world, and good and bad deeds don’t have a result, then in this very life I’ll keep myself free of enmity and ill will, untroubled and happy.’ This is the second consolation they’ve won. ‘If it turns out that bad things happen to people who do bad things, then since I have no bad intentions, and since I’m not doing anything bad, how can suffering touch me?’ This is the third consolation they’ve won. ‘If it turns out that bad things don’t happen to people who do bad things, then I still see myself pure on both sides.’ This is the fourth consolation they’ve won.",
        "verseLabel": "AN3.65 · With the Kālāmas of Kesamutta — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 16; The Chinese and Pāli word the four assurances differently",
        "scriptureCue": "MA・伽藍經",
        "scriptureCueAt": "06:00",
        "source": "https://suttacentral.net/an3.65/en/sujato",
        "index": 71,
        "sourceLabel": "AN3.65 · With the Kālāmas of Kesamutta — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 16; The Chinese and Pāli word the four assurances differently",
        "quoteId": "F13",
        "comparisonNote": "The Chinese and Pāli word the four assurances differently. The complete four-consolation Pāli sequence is retained, rather than calling one rewritten sentence the fourth."
      },
      {
        "scene": "S11",
        "subtitle": 11,
        "at": "06:56",
        "title": "Safety in This Very Life",
        "lines": [
          "Liberation has never been only about where we go after death."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "When that noble disciple has a mind that’s free of enmity and ill will, uncorrupted and purified, they’ve won four consolations in this very life. ‘If it turns out there is another world, and good and bad deeds have a result, then—when the body breaks up, after death—I’ll be reborn in a good place, a heavenly realm.’ This is the first consolation they’ve won. ‘If it turns out there is no other world, and good and bad deeds don’t have a result, then in this very life I’ll keep myself free of enmity and ill will, untroubled and happy.’ This is the second consolation they’ve won. ‘If it turns out that bad things happen to people who do bad things, then since I have no bad intentions, and since I’m not doing anything bad, how can suffering touch me?’ This is the third consolation they’ve won. ‘If it turns out that bad things don’t happen to people who do bad things, then I still see myself pure on both sides.’ This is the fourth consolation they’ve won.",
        "verseLabel": "AN3.65 · With the Kālāmas of Kesamutta — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 16; The Chinese and Pāli word the four assurances differently",
        "scriptureCue": "MA・伽藍經",
        "scriptureCueAt": "06:00",
        "source": "https://suttacentral.net/an3.65/en/sujato",
        "index": 72,
        "sourceLabel": "AN3.65 · With the Kālāmas of Kesamutta — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 16; The Chinese and Pāli word the four assurances differently",
        "quoteId": "F13",
        "comparisonNote": "The Chinese and Pāli word the four assurances differently. The complete four-consolation Pāli sequence is retained, rather than calling one rewritten sentence the fourth."
      },
      {
        "scene": "S11",
        "subtitle": 12,
        "at": "07:00",
        "title": "Safety in This Very Life",
        "lines": [
          "When we begin this work of letting go, the present itself can be the beautiful far shore."
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "When that noble disciple has a mind that’s free of enmity and ill will, uncorrupted and purified, they’ve won four consolations in this very life. ‘If it turns out there is another world, and good and bad deeds have a result, then—when the body breaks up, after death—I’ll be reborn in a good place, a heavenly realm.’ This is the first consolation they’ve won. ‘If it turns out there is no other world, and good and bad deeds don’t have a result, then in this very life I’ll keep myself free of enmity and ill will, untroubled and happy.’ This is the second consolation they’ve won. ‘If it turns out that bad things happen to people who do bad things, then since I have no bad intentions, and since I’m not doing anything bad, how can suffering touch me?’ This is the third consolation they’ve won. ‘If it turns out that bad things don’t happen to people who do bad things, then I still see myself pure on both sides.’ This is the fourth consolation they’ve won.",
        "verseLabel": "AN3.65 · With the Kālāmas of Kesamutta — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 16; The Chinese and Pāli word the four assurances differently",
        "scriptureCue": "MA・伽藍經",
        "scriptureCueAt": "06:00",
        "source": "https://suttacentral.net/an3.65/en/sujato",
        "index": 73,
        "sourceLabel": "AN3.65 · With the Kālāmas of Kesamutta — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 16; The Chinese and Pāli word the four assurances differently",
        "quoteId": "F13",
        "comparisonNote": "The Chinese and Pāli word the four assurances differently. The complete four-consolation Pāli sequence is retained, rather than calling one rewritten sentence the fourth."
      },
      {
        "scene": "afterword",
        "subtitle": 1,
        "at": null,
        "title": "Editorial Note | A Starting Point in the Scriptures",
        "lines": [
          "This picture book is based mainly on Ekottarika Āgama 28.7, with reference to related Āgama discourses and the Linked Discourses.",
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
        "index": 74
      }
    ],
    "labels": {
      "製作說明｜走入經藏的起點": "Editorial Note | A Starting Point in the Scriptures",
      "製作說明｜溫柔的起點": "Editorial Note | A Starting Point in the Scriptures",
      "正念": "Mindfulness",
      "不放逸": "Heedfulness",
      "放逸": "Heedlessness",
      "便知": "Know It",
      "便知！": "Know It!",
      "便知墨水": "“Know It” Ink",
      "快轉": "Fast-Forward",
      "倒退": "Rewind",
      "倒轉": "Rewind",
      "離別": "Farewell",
      "貪欲": "Sensual Desire",
      "瞋恚": "Ill Will",
      "惛沉": "Dullness",
      "掉悔": "Restlessness and Remorse",
      "疑": "Doubt",
      "貪": "Greed",
      "瞋": "Hate",
      "癡": "Delusion",
      "無明": "Ignorance",
      "身見": "Substantialist View",
      "戒取": "Misapprehension of Precepts and Observances",
      "戒禁取": "Misapprehension of Precepts and Observances",
      "貪愛": "Craving",
      "五受陰": "Five Grasping Aggregates",
      "色愛": "Desire for Luminous Form",
      "無色愛": "Desire for the Formless",
      "慢": "Conceit",
      "憍慢": "Conceit",
      "掉舉": "Restlessness",
      "五下分結": "Five Lower Fetters",
      "五上分結": "Five Higher Fetters",
      "十結": "Ten Fetters",
      "彼岸": "The Far Shore",
      "四向四果": "Four Paths and Four Fruits",
      "婆羅門": "Brahmin",
      "剎帝利": "Aristocrat",
      "居士": "Householder",
      "首陀羅": "Worker",
      "放逸：掉舉追悔蓋": "Heedlessness: Restlessness and Remorse",
      "放逸：惛沉睡眠蓋": "Heedlessness: Dullness and Drowsiness",
      "四顛倒": "Four Distortions",
      "淨顛倒": "Distortion About Purity",
      "觀身不淨": "See the Body as Impure",
      "觀受是苦": "See Feelings as Suffering",
      "觀心無常": "See the Mind as Impermanent",
      "觀法無我": "See Principles as Not-Self",
      "A Wandering Mind Is an Unhappy Mind": "A Wandering Mind Is an Unhappy Mind",
      "Matthew A. Killingsworth* and Daniel T. Gilbert": "Matthew A. Killingsworth* and Daniel T. Gilbert",
      "專注當下\n才會快樂": "Stay with the Present\nFind Happiness",
      "專心走路": "Walk Mindfully",
      "靜靜站立": "Stand Still",
      "端正坐著": "Sit Upright",
      "閉眼入睡": "Close Your Eyes to Sleep",
      "早晨睜開眼睛": "Open Your Eyes in the Morning",
      "行": "Walking",
      "住": "Standing",
      "坐": "Sitting",
      "臥": "Lying Down",
      "寤": "Waking",
      "吸氣": "Breathe In",
      "呼氣": "Breathe Out",
      "淨": "Pure",
      "常": "Permanent",
      "樂": "Happiness",
      "我": "Self",
      "骨架（地）": "Skeleton (Earth)",
      "液體（水）": "Fluids (Water)",
      "溫暖（火）": "Warmth (Fire)",
      "氣流（風）": "Airflow (Air)",
      "心念處觀測站": "Mind-Observation Station",
      "觀測重點：\n☑ 身體\n☑ 感受\n☑ 想法\n☑ 心念\n☑ 自己\n☑ 他人": "Observe:\n☑ Body\n☑ Feelings\n☑ Thoughts\n☑ States of Mind\n☑ Yourself\n☑ Others",
      "觀測日誌": "Observation Log",
      "記錄": "Record",
      "覺的圖鑑": "A Field Guide to Feelings",
      "感受有很多種，\n我們一起來認識它們，\n便知就能不被牽著走！": "Feelings come in many kinds.\nLet us get to know them—\nknowing helps us stay free!",
      "1.身與心": "1. Body and Mind",
      "2.食與無食": "2. Worldly and Unworldly",
      "3.欲與無欲": "3. With and Without Desire",
      "身體不適的苦受": "Painful Bodily Feeling",
      "心情難過的苦受": "Painful Mental Feeling",
      "感官的樂受": "Sensory Pleasure",
      "出世間的清淨受": "Pure Unworldly Feeling",
      "伴隨欲望的樂受": "Pleasure with Desire",
      "放下執著的樂受": "Pleasure in Letting Go",
      "前四格：飽滿、發脹、腐壞、啃食": "First four panels: ripe, swollen, rotten, and eaten",
      "後兩格：果核與灰土": "Last two panels: core and dust",
      "左格：樂顛倒": "Left panel: distortion about happiness",
      "中格：觀受是苦": "Middle panel: seeing feelings as suffering",
      "右格：離苦解脫": "Right panel: freedom from suffering",
      "左格：樂受生起": "Left panel: pleasant feeling arises",
      "右格：便知樂受生起": "Right panel: knowing that pleasant feeling has arisen",
      "左格：苦受生起": "Left panel: painful feeling arises",
      "右格：便知苦受生起": "Right panel: knowing that painful feeling has arisen",
      "第一欄上下對照：身與心": "First column, top and bottom: body and mind",
      "第二欄上下對照：食與無食": "Second column, top and bottom: worldly and unworldly",
      "第三欄上下對照：欲與無欲": "Third column, top and bottom: with and without desire",
      "左格：怒氣升起": "Left panel: anger arises",
      "右格：怒氣消融": "Right panel: anger fades",
      "原片下方引文對應": "Source quotation shown in the original video",
      "承接上一幕引文（非本幕下方字幕）": "Quotation continued from the preceding scene",
      "彼岸是什麼": "What Is the Far Shore?",
      "斷開十結": "Cutting the Ten Fetters",
      "四種姓": "The Four Social Classes",
      "同一條修行路": "One Shared Path of Practice",
      "凡夫繞柱": "An Ordinary Person Circles the Post",
      "初果須陀洹": "The First Fruit: Stream-Entry",
      "欲貪與瞋恚": "Sensual Desire and Ill Will",
      "二果斯陀含": "The Second Fruit: Once-Returning",
      "三果阿那含": "The Third Fruit: Non-Returning",
      "四果阿羅漢": "The Fourth Fruit: The Perfected One",
      "現世安隱": "Safety in This Very Life",
      "學習佛法的過程中，經常會聽到一個詞，叫做「度過生死河流，到達彼岸」。": "When learning the Buddha’s teaching, we often hear of “crossing the river of birth and death and reaching the far shore.”",
      "很多讀者可能會好奇：「到底要修到什麼程度，才算是真正到了彼岸呢？": "You may wonder, “How far must we practice before we have really reached that shore?",
      "到了彼岸之後，是不是會飛天遁地，或者跑到某個神祕的仙境呢？」": "Does reaching it mean we can fly through the sky, travel through the earth, or enter some mysterious paradise?”",
      "其實，佛陀的智慧大弟子舍利弗，曾給過一個非常明確又踏實的答案。": "In fact, Sāriputta, one of the Buddha’s foremost disciples in wisdom, gave a very clear, down-to-earth answer.",
      "他說：「所謂涅槃，也就是到彼岸，": "He explained that extinguishment—reaching the far shore—",
      "就是貪欲永盡、瞋恚永盡、愚癡永盡，一切諸煩惱永盡。」": "means the complete ending of greed, hate, delusion, and all the defilements.",
      "許多人以為，佛教的「涅槃」或「滅諦」，": "Many people imagine that Buddhist extinguishment, or the truth of cessation,",
      "是獲得某種神奇的超能力，或是飛昇到某個神祕的地方。": "means gaining magical powers or ascending to a mysterious place.",
      "但其實，解脫的重點不在於「獲得」什麼，反而是「捨去」什麼。": "But the point of liberation is not what we gain. It is what we let go of.",
      "這是一場徹頭徹尾的「減法淨化工程」。": "It is a thorough process of cleansing by subtraction.",
      "真正的解脫，就是精確且不可逆轉地，": "True liberation means precisely and irreversibly",
      "切斷將我們綁在生死輪迴中的十條心理鎖鏈。這在佛法中，被稱為「十結」。": "cutting the ten mental chains that bind us to repeated birth and death. In the teaching, these are called the ten fetters.",
      "它們包含了將我們綁在欲界的「五下分結」：身見、戒取、疑、貪欲、瞋恚；": "They include the five lower fetters that bind us to the sense realm: substantialist view, misapprehension of precepts and observances, doubt, sensual desire, and ill will;",
      "以及潛藏在更深層意識中的五上分結：色愛、無色愛、憍慢、掉舉、無明。": "and the five higher fetters hidden more deeply: desire for rebirth in the realm of luminous form, desire for rebirth in the formless realm, conceit, restlessness, and ignorance.",
      "這條切斷鎖鏈的道路，對所有人都是敞開的。": "This path of cutting the chains is open to everyone.",
      "在《長阿含經·初小緣經》中，佛陀打破了當時社會的種姓階級神話。": "In the Dīrgha Āgama’s Discourse on Origins, the Buddha challenges the myth of hereditary caste rank.",
      "他宣告：不論是出身於高貴的剎帝利、婆羅門，還是平民的居士、首陀羅；": "Whether someone comes from an aristocratic or brahmin family, or from the classes of householders or workers,",
      "只要能篤信佛、法、僧三寶，成就聖戒，": "if they have deep confidence in the Buddha, the teaching, and the Saṅgha, and fulfill noble ethical conduct,",
      "都能平等地進入「四向四果」的修行階位。": "they can equally enter the four paths and four fruits of practice.",
      "這不僅是客觀衡量修證境界的標準，更是佛教眾生平等理念的最具體實踐。": "These are not only ways to describe attainment. They also give concrete expression to the Buddhist understanding that all beings are equal.",
      "因為真正的尊貴，來自於內心的淨化，而非外在的血統。": "True nobility comes from a purified heart, not from one’s ancestry.",
      "凡夫就像一隻狗，被名為「貪愛」的皮帶，": "An ordinary person is like a dog whose leash, called craving,",
      "緊緊拴在代表我們身心的「五受陰」這根柱子上。": "binds him tightly to a post representing the five grasping aggregates of body and mind.",
      "無論怎麼用力奔跑，都只能盲目地繞著圈圈，不斷在生死之流中輪迴。": "No matter how hard he runs, he only circles blindly, going round and round in the stream of birth and death.",
      "解脫的第一關，稱為初果「須陀洹」。": "The first gate of freedom is the first fruit: stream-entry.",
      "修行人在這裡斷了前三個結：破除了以為有恆常自我的「身見」，": "Here, practitioners end the first three fetters. They break through the substantialist view that imagines a permanent self,",
      "不再迷信盲目儀式的「戒禁取」，以及斷除了對真理的「疑」。": "give up blind reliance on mere rituals and observances, and end doubt about the truth.",
      "這就像那隻被拴在柱子上的狗，終於被智慧之劍切斷了皮帶，不再盲目打轉。": "It is as though wisdom’s sword has cut the dog’s leash at last, so he no longer has to run blindly in circles.",
      "佛陀形容初果聖者就像是「黃藍花」，": "The Chinese discourse compares a stream-enterer to the yellow-blue flower.",
      "即使在早晨被採摘，到了晚上依然能繼續生長發育。": "Even after being picked in the morning, it can keep growing by evening.",
      "這象徵著他們道心堅固，生生不息，已步入解脫之流，絕對不再墮入三惡道。": "This represents a firm and living commitment to the path. Stream-enterers have entered the stream of freedom and will no longer fall into the three lower realms.",
      "最多只需在天上與人間往返受生七次，就必定能抵達苦的盡頭，證得涅槃。": "After no more than seven further lives among gods and humans, they will reach the end of suffering and realize extinguishment.",
      "凡夫的心，常常被兩股強大的力量干擾。": "Two powerful forces often disturb an ordinary person’s mind.",
      "第一個是「欲貪」。它就像在純淨的水中，混入了鮮豔的染料。": "The first is sensual desire. It is like adding vivid dye to pure water.",
      "貪愛雖然看起來色彩繽紛、充滿誘惑，": "Craving may look colorful and enticing,",
      "卻會讓內心失去清澈度，蒙蔽我們看清真相的雙眼。": "but it takes away the mind’s clarity and prevents us from seeing what is true.",
      "第二個是「瞋恚」。它就像是在水盆底下猛烈燃燒的烈火。": "The second is ill will. It is like a fierce fire burning beneath a bowl of water.",
      "當人發怒時，內心就像沸水一樣翻騰冒泡，根本無法平靜下來看清事實。": "When we become angry, the mind boils and bubbles. It cannot grow still enough to see clearly.",
      "解脫的第二關，是二果「斯陀含」。修行人除了斷除前三結，": "The second gate is the second fruit: once-returning. Besides ending the first three fetters,",
      "更大幅消減了「欲貪」與「瞋恚」這兩股驅動力。": "practitioners greatly weaken the driving forces of sensual desire and ill will.",
      "如果說凡夫的情緒像沸騰的濁水，那二果聖者就像是被抽去了底下的烈火。": "If an ordinary person’s emotions are like boiling, cloudy water, a once-returner is like water whose fire has been taken away.",
      "即使偶爾還有情緒的微波，也只像是溫水，很快就會平靜冷卻。": "Even when small ripples of emotion remain, they are like warm water that soon settles and cools.",
      "佛陀以「邠陀利花」比喻二果聖者。花在清晨剖開，到傍晚便枯萎。": "The Chinese discourse compares a once-returner to the puṇḍarīka flower: it opens in the morning and withers by evening.",
      "這象徵著他們在輪迴中受苦的時日已經極其短暫了，": "This represents how little time they still have to suffer in repeated rebirth.",
      "最多只需在天上與人間往返受生一次，就能抵達解脫的終點。": "After returning at most once to this world, they will reach the end of the path to freedom.",
      "解脫的第三關，是三果「阿那含」。在這裡，修行人迎來了巨大的昇華。": "The third gate is the third fruit: non-returning. Here the practice reaches a great transformation.",
      "他們徹底斷除了「欲貪」與「瞋恚」，": "Sensual desire and ill will are completely ended,",
      "將把人綁在欲界的五條粗重鎖鏈「五下分結」全數斷盡。": "so all five heavy chains binding one to the sense realm—the five lower fetters—are cut.",
      "佛陀形容這個境界叫做「斷關」，": "The Chinese discourse describes this as breaking through a barrier,",
      "就像是打破了將眾生關在欲界牢籠裡的那道門閂。": "as though the crossbar of the gate confining beings to the sense realm has been broken.",
      "佛陀也稱呼他們為「柔軟沙門」。因為三果聖者的心性已徹底調柔，": "It also calls them “gentle ascetics,” for a non-returner’s heart has become thoroughly well-tamed.",
      "永遠不再被欲界的粗重煩惱與情緒所激盪。": "They will never again be shaken by the coarse troubles and emotions of the sense realm.",
      "他們在此生結束後，將直接迎向清淨的高層天界，": "At the end of this life, they are reborn in a pure, higher heavenly realm,",
      "永遠不會再回到這個充滿煩惱的世間。": "and will not return to this troubled world.",
      "最後一關，是四果「阿羅漢」。": "The final gate is the fourth fruit: the perfected one, the arahant.",
      "在這裡，修行人運用極細微的智慧，拔除了最後五條隱形的絲線「五上分結」，": "With very subtle wisdom, practitioners remove the last five invisible threads, the five higher fetters.",
      "包含對「色界」與「無色界」高深禪定的貪愛（色愛與無色愛），": "These include attachment to the refined meditative realms of luminous form and the formless,",
      "微細的心靈動盪（掉舉）、潛在的自我優越感（慢），": "subtle mental restlessness, an underlying sense of superiority—conceit—",
      "以及最深層的盲點（無明）。十結全斷，這場解脫的減法工程終於完成。": "and the deepest blind spot, ignorance. All ten fetters are ended. The work of liberation by subtraction is complete.",
      "就如同被閃電截斷了樹冠的棕櫚樹，煩惱永遠不再生長。": "Like a palm tree whose crown has been cut off, the defilements can never grow again.",
      "佛陀尊稱他們為柔軟中柔軟沙門。這代表他們的心智已徹底卸下所有重擔，": "The Chinese discourse honors them as “the gentlest among gentle ascetics.” Their hearts have laid down every burden,",
      "達到了最極致的清淨、無著與絕對的自由。": "reaching complete purity, nonattachment, and freedom.",
      "或許有些讀者看到這裡會覺得：「斷除十結、不再輪迴，": "At this point you may be thinking, “Ending the ten fetters and no longer being reborn",
      "聽起來實在太遙遠了。甚至，我連到底有沒有來世都不知道！」": "sounds very far away. I am not even sure whether there is a next life!”",
      "其實，早在兩千多年前，佛陀對「伽藍人」開示時，": "More than two thousand years ago, when the Buddha spoke to the Kālāmas,",
      "就給出了一個非常貼近人性的答案。佛陀說：我們不需要盲目迷信，": "he gave a deeply human answer: we need not rely on blind belief.",
      "只要去親自驗證「什麼對自己當下有益」就可以了。": "We can examine for ourselves what is beneficial here and now.",
      "如果我們先放下對來世或升天的討論，": "Even if we set aside discussion of future lives or rebirth in heaven,",
      "光是能在「此生此世」減少貪欲、瞋恚與愚癡，": "simply reducing greed, hate, and delusion in this very life",
      "我們就不會因為作惡而受苦，並且能與眾生無諍，內心充滿無濁的歡悅。": "means we need not suffer from doing harm. We can live without conflict with others, our hearts filled with clear, untroubled joy.",
      "這份因為「不作惡、不貪、不瞋」而帶來的清明與自在，": "This clarity and ease, born of not doing harm, not being greedy, and not hating,",
      "就是我們在現代高壓生活中，隨時可以抵達的「心理舒適圈」（安隱處）。": "is a safe dwelling we can reach within the pressures of modern life.",
      "解脫，從來不僅是死後的去向；": "Liberation has never been only about where we go after death.",
      "只要我們願意開始這場心靈的減法工程，當下，就是最美的彼岸。": "When we begin this work of letting go, the present itself can be the beautiful far shore.",
      "本繪本所呈現的內容，係以《增壹阿含經》卷二十〈聲聞品第二十八〉第七經為主，參照相關阿含經典與《相應部》所製作。": "This picture book is based mainly on Ekottarika Āgama 28.7, with reference to related Āgama discourses and the Linked Discourses.",
      "為了讓讀者更親近佛法，我們以圖文並茂的方式，用白話語言說明經意。": "To help readers become more familiar with the Dharma, we explain the teachings through pictures and everyday language.",
      "然而，繪本的詮釋難免簡略，無法完全涵蓋原經的深義。解讀仍請以原經文為準。": "A picture book’s interpretation is necessarily brief and cannot convey all the depth of the original discourses. Please rely on the original texts when interpreting the teachings.",
      "我們誠摯地鼓勵讀者參閱原經文，細細品味佛陀的智慧與慈悲。": "We sincerely encourage readers to read the original discourses and savor the Buddha’s wisdom and compassion.",
      "也希望這本繪本能成為您走入經藏的起點。": "We hope this picture book can be a starting point for your journey into the scriptures."
    },
    "stringMap": {
      "製作說明｜走入經藏的起點": "Editorial Note | A Starting Point in the Scriptures",
      "製作說明｜溫柔的起點": "Editorial Note | A Starting Point in the Scriptures",
      "正念": "Mindfulness",
      "不放逸": "Heedfulness",
      "放逸": "Heedlessness",
      "便知": "Know It",
      "便知！": "Know It!",
      "便知墨水": "“Know It” Ink",
      "快轉": "Fast-Forward",
      "倒退": "Rewind",
      "倒轉": "Rewind",
      "離別": "Farewell",
      "貪欲": "Sensual Desire",
      "瞋恚": "Ill Will",
      "惛沉": "Dullness",
      "掉悔": "Restlessness and Remorse",
      "疑": "Doubt",
      "貪": "Greed",
      "瞋": "Hate",
      "癡": "Delusion",
      "無明": "Ignorance",
      "身見": "Substantialist View",
      "戒取": "Misapprehension of Precepts and Observances",
      "戒禁取": "Misapprehension of Precepts and Observances",
      "貪愛": "Craving",
      "五受陰": "Five Grasping Aggregates",
      "色愛": "Desire for Luminous Form",
      "無色愛": "Desire for the Formless",
      "慢": "Conceit",
      "憍慢": "Conceit",
      "掉舉": "Restlessness",
      "五下分結": "Five Lower Fetters",
      "五上分結": "Five Higher Fetters",
      "十結": "Ten Fetters",
      "彼岸": "The Far Shore",
      "四向四果": "Four Paths and Four Fruits",
      "婆羅門": "Brahmin",
      "剎帝利": "Aristocrat",
      "居士": "Householder",
      "首陀羅": "Worker",
      "放逸：掉舉追悔蓋": "Heedlessness: Restlessness and Remorse",
      "放逸：惛沉睡眠蓋": "Heedlessness: Dullness and Drowsiness",
      "四顛倒": "Four Distortions",
      "淨顛倒": "Distortion About Purity",
      "觀身不淨": "See the Body as Impure",
      "觀受是苦": "See Feelings as Suffering",
      "觀心無常": "See the Mind as Impermanent",
      "觀法無我": "See Principles as Not-Self",
      "A Wandering Mind Is an Unhappy Mind": "A Wandering Mind Is an Unhappy Mind",
      "Matthew A. Killingsworth* and Daniel T. Gilbert": "Matthew A. Killingsworth* and Daniel T. Gilbert",
      "專注當下\n才會快樂": "Stay with the Present\nFind Happiness",
      "專心走路": "Walk Mindfully",
      "靜靜站立": "Stand Still",
      "端正坐著": "Sit Upright",
      "閉眼入睡": "Close Your Eyes to Sleep",
      "早晨睜開眼睛": "Open Your Eyes in the Morning",
      "行": "Walking",
      "住": "Standing",
      "坐": "Sitting",
      "臥": "Lying Down",
      "寤": "Waking",
      "吸氣": "Breathe In",
      "呼氣": "Breathe Out",
      "淨": "Pure",
      "常": "Permanent",
      "樂": "Happiness",
      "我": "Self",
      "骨架（地）": "Skeleton (Earth)",
      "液體（水）": "Fluids (Water)",
      "溫暖（火）": "Warmth (Fire)",
      "氣流（風）": "Airflow (Air)",
      "心念處觀測站": "Mind-Observation Station",
      "觀測重點：\n☑ 身體\n☑ 感受\n☑ 想法\n☑ 心念\n☑ 自己\n☑ 他人": "Observe:\n☑ Body\n☑ Feelings\n☑ Thoughts\n☑ States of Mind\n☑ Yourself\n☑ Others",
      "觀測日誌": "Observation Log",
      "記錄": "Record",
      "覺的圖鑑": "A Field Guide to Feelings",
      "感受有很多種，\n我們一起來認識它們，\n便知就能不被牽著走！": "Feelings come in many kinds.\nLet us get to know them—\nknowing helps us stay free!",
      "1.身與心": "1. Body and Mind",
      "2.食與無食": "2. Worldly and Unworldly",
      "3.欲與無欲": "3. With and Without Desire",
      "身體不適的苦受": "Painful Bodily Feeling",
      "心情難過的苦受": "Painful Mental Feeling",
      "感官的樂受": "Sensory Pleasure",
      "出世間的清淨受": "Pure Unworldly Feeling",
      "伴隨欲望的樂受": "Pleasure with Desire",
      "放下執著的樂受": "Pleasure in Letting Go",
      "前四格：飽滿、發脹、腐壞、啃食": "First four panels: ripe, swollen, rotten, and eaten",
      "後兩格：果核與灰土": "Last two panels: core and dust",
      "左格：樂顛倒": "Left panel: distortion about happiness",
      "中格：觀受是苦": "Middle panel: seeing feelings as suffering",
      "右格：離苦解脫": "Right panel: freedom from suffering",
      "左格：樂受生起": "Left panel: pleasant feeling arises",
      "右格：便知樂受生起": "Right panel: knowing that pleasant feeling has arisen",
      "左格：苦受生起": "Left panel: painful feeling arises",
      "右格：便知苦受生起": "Right panel: knowing that painful feeling has arisen",
      "第一欄上下對照：身與心": "First column, top and bottom: body and mind",
      "第二欄上下對照：食與無食": "Second column, top and bottom: worldly and unworldly",
      "第三欄上下對照：欲與無欲": "Third column, top and bottom: with and without desire",
      "左格：怒氣升起": "Left panel: anger arises",
      "右格：怒氣消融": "Right panel: anger fades",
      "原片下方引文對應": "Source quotation shown in the original video",
      "承接上一幕引文（非本幕下方字幕）": "Quotation continued from the preceding scene",
      "彼岸是什麼": "What Is the Far Shore?",
      "斷開十結": "Cutting the Ten Fetters",
      "四種姓": "The Four Social Classes",
      "同一條修行路": "One Shared Path of Practice",
      "凡夫繞柱": "An Ordinary Person Circles the Post",
      "初果須陀洹": "The First Fruit: Stream-Entry",
      "欲貪與瞋恚": "Sensual Desire and Ill Will",
      "二果斯陀含": "The Second Fruit: Once-Returning",
      "三果阿那含": "The Third Fruit: Non-Returning",
      "四果阿羅漢": "The Fourth Fruit: The Perfected One",
      "現世安隱": "Safety in This Very Life",
      "學習佛法的過程中，經常會聽到一個詞，叫做「度過生死河流，到達彼岸」。": "When learning the Buddha’s teaching, we often hear of “crossing the river of birth and death and reaching the far shore.”",
      "很多讀者可能會好奇：「到底要修到什麼程度，才算是真正到了彼岸呢？": "You may wonder, “How far must we practice before we have really reached that shore?",
      "到了彼岸之後，是不是會飛天遁地，或者跑到某個神祕的仙境呢？」": "Does reaching it mean we can fly through the sky, travel through the earth, or enter some mysterious paradise?”",
      "其實，佛陀的智慧大弟子舍利弗，曾給過一個非常明確又踏實的答案。": "In fact, Sāriputta, one of the Buddha’s foremost disciples in wisdom, gave a very clear, down-to-earth answer.",
      "他說：「所謂涅槃，也就是到彼岸，": "He explained that extinguishment—reaching the far shore—",
      "就是貪欲永盡、瞋恚永盡、愚癡永盡，一切諸煩惱永盡。」": "means the complete ending of greed, hate, delusion, and all the defilements.",
      "許多人以為，佛教的「涅槃」或「滅諦」，": "Many people imagine that Buddhist extinguishment, or the truth of cessation,",
      "是獲得某種神奇的超能力，或是飛昇到某個神祕的地方。": "means gaining magical powers or ascending to a mysterious place.",
      "但其實，解脫的重點不在於「獲得」什麼，反而是「捨去」什麼。": "But the point of liberation is not what we gain. It is what we let go of.",
      "這是一場徹頭徹尾的「減法淨化工程」。": "It is a thorough process of cleansing by subtraction.",
      "真正的解脫，就是精確且不可逆轉地，": "True liberation means precisely and irreversibly",
      "切斷將我們綁在生死輪迴中的十條心理鎖鏈。這在佛法中，被稱為「十結」。": "cutting the ten mental chains that bind us to repeated birth and death. In the teaching, these are called the ten fetters.",
      "它們包含了將我們綁在欲界的「五下分結」：身見、戒取、疑、貪欲、瞋恚；": "They include the five lower fetters that bind us to the sense realm: substantialist view, misapprehension of precepts and observances, doubt, sensual desire, and ill will;",
      "以及潛藏在更深層意識中的五上分結：色愛、無色愛、憍慢、掉舉、無明。": "and the five higher fetters hidden more deeply: desire for rebirth in the realm of luminous form, desire for rebirth in the formless realm, conceit, restlessness, and ignorance.",
      "這條切斷鎖鏈的道路，對所有人都是敞開的。": "This path of cutting the chains is open to everyone.",
      "在《長阿含經·初小緣經》中，佛陀打破了當時社會的種姓階級神話。": "In the Dīrgha Āgama’s Discourse on Origins, the Buddha challenges the myth of hereditary caste rank.",
      "他宣告：不論是出身於高貴的剎帝利、婆羅門，還是平民的居士、首陀羅；": "Whether someone comes from an aristocratic or brahmin family, or from the classes of householders or workers,",
      "只要能篤信佛、法、僧三寶，成就聖戒，": "if they have deep confidence in the Buddha, the teaching, and the Saṅgha, and fulfill noble ethical conduct,",
      "都能平等地進入「四向四果」的修行階位。": "they can equally enter the four paths and four fruits of practice.",
      "這不僅是客觀衡量修證境界的標準，更是佛教眾生平等理念的最具體實踐。": "These are not only ways to describe attainment. They also give concrete expression to the Buddhist understanding that all beings are equal.",
      "因為真正的尊貴，來自於內心的淨化，而非外在的血統。": "True nobility comes from a purified heart, not from one’s ancestry.",
      "凡夫就像一隻狗，被名為「貪愛」的皮帶，": "An ordinary person is like a dog whose leash, called craving,",
      "緊緊拴在代表我們身心的「五受陰」這根柱子上。": "binds him tightly to a post representing the five grasping aggregates of body and mind.",
      "無論怎麼用力奔跑，都只能盲目地繞著圈圈，不斷在生死之流中輪迴。": "No matter how hard he runs, he only circles blindly, going round and round in the stream of birth and death.",
      "解脫的第一關，稱為初果「須陀洹」。": "The first gate of freedom is the first fruit: stream-entry.",
      "修行人在這裡斷了前三個結：破除了以為有恆常自我的「身見」，": "Here, practitioners end the first three fetters. They break through the substantialist view that imagines a permanent self,",
      "不再迷信盲目儀式的「戒禁取」，以及斷除了對真理的「疑」。": "give up blind reliance on mere rituals and observances, and end doubt about the truth.",
      "這就像那隻被拴在柱子上的狗，終於被智慧之劍切斷了皮帶，不再盲目打轉。": "It is as though wisdom’s sword has cut the dog’s leash at last, so he no longer has to run blindly in circles.",
      "佛陀形容初果聖者就像是「黃藍花」，": "The Chinese discourse compares a stream-enterer to the yellow-blue flower.",
      "即使在早晨被採摘，到了晚上依然能繼續生長發育。": "Even after being picked in the morning, it can keep growing by evening.",
      "這象徵著他們道心堅固，生生不息，已步入解脫之流，絕對不再墮入三惡道。": "This represents a firm and living commitment to the path. Stream-enterers have entered the stream of freedom and will no longer fall into the three lower realms.",
      "最多只需在天上與人間往返受生七次，就必定能抵達苦的盡頭，證得涅槃。": "After no more than seven further lives among gods and humans, they will reach the end of suffering and realize extinguishment.",
      "凡夫的心，常常被兩股強大的力量干擾。": "Two powerful forces often disturb an ordinary person’s mind.",
      "第一個是「欲貪」。它就像在純淨的水中，混入了鮮豔的染料。": "The first is sensual desire. It is like adding vivid dye to pure water.",
      "貪愛雖然看起來色彩繽紛、充滿誘惑，": "Craving may look colorful and enticing,",
      "卻會讓內心失去清澈度，蒙蔽我們看清真相的雙眼。": "but it takes away the mind’s clarity and prevents us from seeing what is true.",
      "第二個是「瞋恚」。它就像是在水盆底下猛烈燃燒的烈火。": "The second is ill will. It is like a fierce fire burning beneath a bowl of water.",
      "當人發怒時，內心就像沸水一樣翻騰冒泡，根本無法平靜下來看清事實。": "When we become angry, the mind boils and bubbles. It cannot grow still enough to see clearly.",
      "解脫的第二關，是二果「斯陀含」。修行人除了斷除前三結，": "The second gate is the second fruit: once-returning. Besides ending the first three fetters,",
      "更大幅消減了「欲貪」與「瞋恚」這兩股驅動力。": "practitioners greatly weaken the driving forces of sensual desire and ill will.",
      "如果說凡夫的情緒像沸騰的濁水，那二果聖者就像是被抽去了底下的烈火。": "If an ordinary person’s emotions are like boiling, cloudy water, a once-returner is like water whose fire has been taken away.",
      "即使偶爾還有情緒的微波，也只像是溫水，很快就會平靜冷卻。": "Even when small ripples of emotion remain, they are like warm water that soon settles and cools.",
      "佛陀以「邠陀利花」比喻二果聖者。花在清晨剖開，到傍晚便枯萎。": "The Chinese discourse compares a once-returner to the puṇḍarīka flower: it opens in the morning and withers by evening.",
      "這象徵著他們在輪迴中受苦的時日已經極其短暫了，": "This represents how little time they still have to suffer in repeated rebirth.",
      "最多只需在天上與人間往返受生一次，就能抵達解脫的終點。": "After returning at most once to this world, they will reach the end of the path to freedom.",
      "解脫的第三關，是三果「阿那含」。在這裡，修行人迎來了巨大的昇華。": "The third gate is the third fruit: non-returning. Here the practice reaches a great transformation.",
      "他們徹底斷除了「欲貪」與「瞋恚」，": "Sensual desire and ill will are completely ended,",
      "將把人綁在欲界的五條粗重鎖鏈「五下分結」全數斷盡。": "so all five heavy chains binding one to the sense realm—the five lower fetters—are cut.",
      "佛陀形容這個境界叫做「斷關」，": "The Chinese discourse describes this as breaking through a barrier,",
      "就像是打破了將眾生關在欲界牢籠裡的那道門閂。": "as though the crossbar of the gate confining beings to the sense realm has been broken.",
      "佛陀也稱呼他們為「柔軟沙門」。因為三果聖者的心性已徹底調柔，": "It also calls them “gentle ascetics,” for a non-returner’s heart has become thoroughly well-tamed.",
      "永遠不再被欲界的粗重煩惱與情緒所激盪。": "They will never again be shaken by the coarse troubles and emotions of the sense realm.",
      "他們在此生結束後，將直接迎向清淨的高層天界，": "At the end of this life, they are reborn in a pure, higher heavenly realm,",
      "永遠不會再回到這個充滿煩惱的世間。": "and will not return to this troubled world.",
      "最後一關，是四果「阿羅漢」。": "The final gate is the fourth fruit: the perfected one, the arahant.",
      "在這裡，修行人運用極細微的智慧，拔除了最後五條隱形的絲線「五上分結」，": "With very subtle wisdom, practitioners remove the last five invisible threads, the five higher fetters.",
      "包含對「色界」與「無色界」高深禪定的貪愛（色愛與無色愛），": "These include attachment to the refined meditative realms of luminous form and the formless,",
      "微細的心靈動盪（掉舉）、潛在的自我優越感（慢），": "subtle mental restlessness, an underlying sense of superiority—conceit—",
      "以及最深層的盲點（無明）。十結全斷，這場解脫的減法工程終於完成。": "and the deepest blind spot, ignorance. All ten fetters are ended. The work of liberation by subtraction is complete.",
      "就如同被閃電截斷了樹冠的棕櫚樹，煩惱永遠不再生長。": "Like a palm tree whose crown has been cut off, the defilements can never grow again.",
      "佛陀尊稱他們為柔軟中柔軟沙門。這代表他們的心智已徹底卸下所有重擔，": "The Chinese discourse honors them as “the gentlest among gentle ascetics.” Their hearts have laid down every burden,",
      "達到了最極致的清淨、無著與絕對的自由。": "reaching complete purity, nonattachment, and freedom.",
      "或許有些讀者看到這裡會覺得：「斷除十結、不再輪迴，": "At this point you may be thinking, “Ending the ten fetters and no longer being reborn",
      "聽起來實在太遙遠了。甚至，我連到底有沒有來世都不知道！」": "sounds very far away. I am not even sure whether there is a next life!”",
      "其實，早在兩千多年前，佛陀對「伽藍人」開示時，": "More than two thousand years ago, when the Buddha spoke to the Kālāmas,",
      "就給出了一個非常貼近人性的答案。佛陀說：我們不需要盲目迷信，": "he gave a deeply human answer: we need not rely on blind belief.",
      "只要去親自驗證「什麼對自己當下有益」就可以了。": "We can examine for ourselves what is beneficial here and now.",
      "如果我們先放下對來世或升天的討論，": "Even if we set aside discussion of future lives or rebirth in heaven,",
      "光是能在「此生此世」減少貪欲、瞋恚與愚癡，": "simply reducing greed, hate, and delusion in this very life",
      "我們就不會因為作惡而受苦，並且能與眾生無諍，內心充滿無濁的歡悅。": "means we need not suffer from doing harm. We can live without conflict with others, our hearts filled with clear, untroubled joy.",
      "這份因為「不作惡、不貪、不瞋」而帶來的清明與自在，": "This clarity and ease, born of not doing harm, not being greedy, and not hating,",
      "就是我們在現代高壓生活中，隨時可以抵達的「心理舒適圈」（安隱處）。": "is a safe dwelling we can reach within the pressures of modern life.",
      "解脫，從來不僅是死後的去向；": "Liberation has never been only about where we go after death.",
      "只要我們願意開始這場心靈的減法工程，當下，就是最美的彼岸。": "When we begin this work of letting go, the present itself can be the beautiful far shore.",
      "本繪本所呈現的內容，係以《增壹阿含經》卷二十〈聲聞品第二十八〉第七經為主，參照相關阿含經典與《相應部》所製作。": "This picture book is based mainly on Ekottarika Āgama 28.7, with reference to related Āgama discourses and the Linked Discourses.",
      "為了讓讀者更親近佛法，我們以圖文並茂的方式，用白話語言說明經意。": "To help readers become more familiar with the Dharma, we explain the teachings through pictures and everyday language.",
      "然而，繪本的詮釋難免簡略，無法完全涵蓋原經的深義。解讀仍請以原經文為準。": "A picture book’s interpretation is necessarily brief and cannot convey all the depth of the original discourses. Please rely on the original texts when interpreting the teachings.",
      "我們誠摯地鼓勵讀者參閱原經文，細細品味佛陀的智慧與慈悲。": "We sincerely encourage readers to read the original discourses and savor the Buddha’s wisdom and compassion.",
      "也希望這本繪本能成為您走入經藏的起點。": "We hope this picture book can be a starting point for your journey into the scriptures."
    },
    "sceneTitles": {
      "S01": "What Is the Far Shore?",
      "S02": "Cutting the Ten Fetters",
      "S03": "The Four Social Classes",
      "S04": "One Shared Path of Practice",
      "S05": "An Ordinary Person Circles the Post",
      "S06": "The First Fruit: Stream-Entry",
      "S07": "Sensual Desire and Ill Will",
      "S08": "The Second Fruit: Once-Returning",
      "S09": "The Third Fruit: Non-Returning",
      "S10": "The Fourth Fruit: The Perfected One",
      "S11": "Safety in This Very Life",
      "afterword": "Editorial Note | A Starting Point in the Scriptures"
    },
    "artworkDescriptions": {
      "S01": "The kitten imagines a flying hero and a castle in the clouds while wondering about the far shore.",
      "S02": "The kitten sits amid ten chains: five lower fetters on the left and five higher fetters on the right.",
      "S03": "Four kittens with different clothing and tools represent four social backgrounds.",
      "S04": "Four kittens wearing the same clothes follow one sunlit staircase.",
      "S05": "A dog runs around a post representing the five grasping aggregates, tied by the leash of craving.",
      "S06": "Wisdom’s sword cuts the leash and the dog leaves the post, representing the first fruit and the ending of three fetters.",
      "S07": "A cloud of desire adds colorful dye to a water pot while a fire underneath makes it boil.",
      "S08": "With the fire removed, the pot of water becomes clear and calm.",
      "S09": "A gate’s broken crossbar lets light shine through, with greed on the left and hate on the right.",
      "S10": "Lightning cuts off a palm tree’s crown; the trunk, break, and falling crown remain visible.",
      "S11": "In a busy office, the kitten rests within a shelter of light while people around him are troubled."
    },
    "ui": {
      "docTitle": "Four Paths, Four Fruits, and Ten Fetters | SutraZen Picture Book",
      "h1": "Four Paths, Four Fruits, and Ten Fetters Picture Book",
      "backPortrait": "‹ Four Paths and Fruits Guide",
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
      "originalSuffix": "; original illustration",
      "currentReading": ", now reading: ",
      "additionalSource": "Canonical source · "
    },
    "editorialNote": "This picture book is based mainly on Ekottarika Āgama 28.7, with reference to related Āgama discourses and the Linked Discourses.\nTo help readers become more familiar with the Dharma, we explain the teachings through pictures and everyday language.\nA picture book’s interpretation is necessarily brief and cannot convey all the depth of the original discourses. Please rely on the original texts when interpreting the teachings.\nWe sincerely encourage readers to read the original discourses and savor the Buddha’s wisdom and compassion.\nWe hope this picture book can be a starting point for your journey into the scriptures.",
    "canonicalCredits": "English canonical excerpts: Bhikkhu Sujato / SuttaCentral, CC0 1.0. Picture-book narration is an illustrated retelling based on the cited Chinese and Pāli discourses. Full-discourse parallels, excerpt-level related comparisons, and textual differences are identified separately; Pāli comparisons are not new English translations of the Chinese originals.",
    "summaryRows": [],
    "sources": [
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
        "uid": "an4.88",
        "url": "https://suttacentral.net/an4.88/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/an/an4/an4.88_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/an/an4/an4.88_translation-en-sujato.json",
        "rawSHA256": "bcfbd98b1006ca4f053d75a958bd3b3fbb0b24c678ee171c4ac23336e4954b0a",
        "localFile": "official/an4.88_translation-en-sujato.json",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      },
      {
        "uid": "dn27",
        "url": "https://suttacentral.net/dn27/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/dn/dn27_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/dn/dn27_translation-en-sujato.json",
        "rawSHA256": "760011f798dd670408c341b213a1c99d277276d4d9572517a8a7234fb8dd92aa",
        "localFile": "official/dn27_translation-en-sujato.json",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      },
      {
        "uid": "dn33",
        "url": "https://suttacentral.net/dn33/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/dn/dn33_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/dn/dn33_translation-en-sujato.json",
        "rawSHA256": "98c343fc82378222786d5ea0773a2ab62f593a73b947cc677eca51bb3d058405",
        "localFile": "official/dn33_translation-en-sujato.json",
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
        "uid": "sn12.35",
        "url": "https://suttacentral.net/sn12.35/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/sn/sn12/sn12.35_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/sn/sn12/sn12.35_translation-en-sujato.json",
        "rawSHA256": "3695f5c0744fe24af67fe84cdc42c7a80587a988bd3cea1741e58c87fa4885be",
        "localFile": "official/sn12.35_translation-en-sujato.json",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      },
      {
        "uid": "sn22.105",
        "url": "https://suttacentral.net/sn22.105/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/sn/sn22/sn22.105_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/sn/sn22/sn22.105_translation-en-sujato.json",
        "rawSHA256": "ead0279f075fd57744714c84564490cb1eaf5251d50b389efdca63f0c17ce7c2",
        "localFile": "official/sn22.105_translation-en-sujato.json",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      },
      {
        "uid": "sn22.99",
        "url": "https://suttacentral.net/sn22.99/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/sn/sn22/sn22.99_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/sn/sn22/sn22.99_translation-en-sujato.json",
        "rawSHA256": "165d6a3d9abee86b1239ea81552e4ac9087a2755fe10b5cd5387d5adc7c0c6bc",
        "localFile": "official/sn22.99_translation-en-sujato.json",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      },
      {
        "uid": "sn38.1",
        "url": "https://suttacentral.net/sn38.1/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/sn/sn38/sn38.1_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/sn/sn38/sn38.1_translation-en-sujato.json",
        "rawSHA256": "77a2ff95048ffcfbf2d8cf6804e8c9014d05390a47ccfb52dc86e830b998e857",
        "localFile": "official/sn38.1_translation-en-sujato.json",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      },
      {
        "uid": "sn38.16",
        "url": "https://suttacentral.net/sn38.16/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/sn/sn38/sn38.16_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/sn/sn38/sn38.16_translation-en-sujato.json",
        "rawSHA256": "4b59f05b9e31c8033bd8ececc10dfef276f4ad343496aaa7c6c58ef4291068a0",
        "localFile": "official/sn38.16_translation-en-sujato.json",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      },
      {
        "uid": "sn46.55",
        "url": "https://suttacentral.net/sn46.55/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/sn/sn46/sn46.55_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/sn/sn46/sn46.55_translation-en-sujato.json",
        "rawSHA256": "cbdf97933da9eaefec050c0652c702681345ed678efcfeacc0b06a86c57c2be6",
        "localFile": "official/sn46.55_translation-en-sujato.json",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      }
    ],
    "quotes": [
      {
        "id": "F01",
        "uid": "sn38.1",
        "chineseSource": "SA 490",
        "relation": "related",
        "text": "“Reverend, the ending of greed, hate, and delusion is called extinguishment.”",
        "source": "https://suttacentral.net/sn38.1/en/sujato",
        "sourceLabel": "SN38.1 · A Question About Extinguishment — Bhikkhu Sujato / SuttaCentral (CC0); related comparison for SA 490, not a translation of the Chinese excerpt; SN 38.16 is the listed whole-discourse parallel to SA 490 but does not contain this definition of extinguishment",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "sn38.1:2.3",
          "sn38.1:2.4"
        ],
        "segmentGroups": [
          [
            "sn38.1:2.3",
            "sn38.1:2.4"
          ]
        ],
        "comparisonNote": "SN 38.16 is the listed whole-discourse parallel to SA 490 but does not contain this definition of extinguishment. This exact related formula is from SN 38.1.",
        "substring": null,
        "rendering": "Strip only translator HTML markup; trim segment boundary whitespace; join segments with spaces (verse lines with newline), groups with blank line. No wording replacement."
      },
      {
        "id": "F02",
        "uid": "dn33",
        "chineseSource": "DA 9",
        "relation": "full parallel",
        "text": "Five lower fetters: substantialist view, doubt, misapprehension of precepts and observances, sensual desire, and ill will.\n\nFive higher fetters: desire for rebirth in the realm of luminous form, desire for rebirth in the formless realm, conceit, restlessness, and ignorance.",
        "source": "https://suttacentral.net/dn33/en/sujato",
        "sourceLabel": "DN33 · Reciting in Concert — Bhikkhu Sujato / SuttaCentral (CC0); parallel to DA 9; The Chinese and Pāli order of the fetters differs",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "dn33:2.1.20",
          "dn33:2.1.21",
          "dn33:2.1.22",
          "dn33:2.1.23"
        ],
        "segmentGroups": [
          [
            "dn33:2.1.20",
            "dn33:2.1.21"
          ],
          [
            "dn33:2.1.22",
            "dn33:2.1.23"
          ]
        ],
        "comparisonNote": "The Chinese and Pāli order of the fetters differs. Each list keeps its own original order.",
        "substring": null,
        "rendering": "Strip only translator HTML markup; trim segment boundary whitespace; join segments with spaces (verse lines with newline), groups with blank line. No wording replacement."
      },
      {
        "id": "F03",
        "uid": "dn27",
        "chineseSource": "DA 5",
        "relation": "full parallel",
        "text": "Vāseṭṭha, you have different births, names, clans, and families, yet have gone forth from the lay life to homelessness. When they ask you what you are, you claim to be ascetics who follow the Sakyan. But only when someone has faith in the Realized One—settled, rooted, and planted deep, strong, not to be shifted by any ascetic or brahmin or god or Māra or divinity or by anyone in the world—is it appropriate for them to say: ‘I am the Buddha’s bosom son, born from his mouth, born of principle, created by principle, heir to principle.’\n\nAn aristocrat, brahmin, peasant, menial, or ascetic who is restrained in body, speech, and mind, and develops the seven qualities on the side of awakening, becomes extinguished in this very life.",
        "source": "https://suttacentral.net/dn27/en/sujato",
        "sourceLabel": "DN27 · What Came First — Bhikkhu Sujato / SuttaCentral (CC0); parallel to DA 5; The parallel Pāli excerpts emphasize confidence in the Buddha and equal access to ethical restraint and awakening factors",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "dn27:9.1",
          "dn27:9.2",
          "dn27:9.3",
          "dn27:9.4",
          "dn27:30.1",
          "dn27:30.2",
          "dn27:30.3",
          "dn27:30.4",
          "dn27:30.5"
        ],
        "segmentGroups": [
          [
            "dn27:9.1",
            "dn27:9.2",
            "dn27:9.3",
            "dn27:9.4"
          ],
          [
            "dn27:30.1",
            "dn27:30.2",
            "dn27:30.3",
            "dn27:30.4",
            "dn27:30.5"
          ]
        ],
        "comparisonNote": "The parallel Pāli excerpts emphasize confidence in the Buddha and equal access to ethical restraint and awakening factors. They do not repeat the exact Chinese three-jewels formula.",
        "substring": null,
        "rendering": "Strip only translator HTML markup; trim segment boundary whitespace; join segments with spaces (verse lines with newline), groups with blank line. No wording replacement."
      },
      {
        "id": "F04",
        "uid": "sn22.99",
        "chineseSource": "SA 266",
        "relation": "full parallel",
        "text": "Suppose a hound on a leash was tethered to a strong post or pillar. It would just keep running and circling around that post or pillar. In the same way, take an unlearned ordinary person who has not seen the noble ones, and is neither skilled nor trained in their teaching. They’ve not seen true persons, and are neither skilled nor trained in their teaching. They regard form … feeling … perception … choices … consciousness as self, self as having consciousness, consciousness in self, or self in consciousness. They just keep running and circling around form, feeling, perception, choices, and consciousness. Doing so, they’re not freed from form, feeling, perception, choices, and consciousness. They’re not freed from rebirth, old age, and death, from sorrow, lamentation, pain, sadness, and distress. They’re not freed from suffering, I say.",
        "source": "https://suttacentral.net/sn22.99/en/sujato",
        "sourceLabel": "SN22.99 · A Leash — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 266; The Chinese and Pāli descriptions of attachment to the aggregates differ; this is the exact Pāli hound-and-post passage",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "sn22.99:2.1",
          "sn22.99:2.2",
          "sn22.99:2.3",
          "sn22.99:2.4",
          "sn22.99:2.5",
          "sn22.99:2.6",
          "sn22.99:2.7",
          "sn22.99:2.8",
          "sn22.99:2.9",
          "sn22.99:2.10"
        ],
        "segmentGroups": [
          [
            "sn22.99:2.1",
            "sn22.99:2.2",
            "sn22.99:2.3",
            "sn22.99:2.4",
            "sn22.99:2.5",
            "sn22.99:2.6",
            "sn22.99:2.7",
            "sn22.99:2.8",
            "sn22.99:2.9",
            "sn22.99:2.10"
          ]
        ],
        "comparisonNote": "The Chinese and Pāli descriptions of attachment to the aggregates differ; this is the exact Pāli hound-and-post passage.",
        "substring": null,
        "rendering": "Strip only translator HTML markup; trim segment boundary whitespace; join segments with spaces (verse lines with newline), groups with blank line. No wording replacement."
      },
      {
        "id": "F05",
        "uid": "an4.88",
        "chineseSource": "EA 28.7",
        "relation": "full parallel",
        "text": "And how is an individual a confirmed ascetic? It’s when a mendicant—with the ending of three fetters—is a stream-enterer, not liable to be reborn in the underworld, assured, destined for awakening. That’s how an individual is a confirmed ascetic.",
        "source": "https://suttacentral.net/an4.88/en/sujato",
        "sourceLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Chinese yellow-blue flower simile differs from the Pāli confirmed ascetic",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an4.88:2.1",
          "an4.88:2.2",
          "an4.88:2.3"
        ],
        "segmentGroups": [
          [
            "an4.88:2.1",
            "an4.88:2.2",
            "an4.88:2.3"
          ]
        ],
        "comparisonNote": "The Chinese yellow-blue flower simile differs from the Pāli confirmed ascetic. The Pāli excerpt does not include the Chinese seven-lives detail.",
        "substring": null,
        "rendering": "Strip only translator HTML markup; trim segment boundary whitespace; join segments with spaces (verse lines with newline), groups with blank line. No wording replacement."
      },
      {
        "id": "F06",
        "uid": "sn46.55",
        "chineseSource": "SN 46.55",
        "relation": "same text",
        "text": "Suppose there was a bowl of water that was mixed with dye such as red lac, turmeric, indigo, or rose madder. Even a person with clear eyes checking their own reflection wouldn’t truly know it or see it.",
        "source": "https://suttacentral.net/sn46.55/en/sujato",
        "sourceLabel": "SN46.55 · With Saṅgārava — Bhikkhu Sujato / SuttaCentral (CC0)",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "sn46.55:4.1",
          "sn46.55:4.2"
        ],
        "segmentGroups": [
          [
            "sn46.55:4.1",
            "sn46.55:4.2"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip only translator HTML markup; trim segment boundary whitespace; join segments with spaces (verse lines with newline), groups with blank line. No wording replacement."
      },
      {
        "id": "F07",
        "uid": "sn46.55",
        "chineseSource": "SN 46.55",
        "relation": "same text",
        "text": "Suppose there was a bowl of water that was heated by fire, boiling and bubbling. Even a person with clear eyes checking their own reflection wouldn’t truly know it or see it.",
        "source": "https://suttacentral.net/sn46.55/en/sujato",
        "sourceLabel": "SN46.55 · With Saṅgārava — Bhikkhu Sujato / SuttaCentral (CC0)",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "sn46.55:6.1",
          "sn46.55:6.2"
        ],
        "segmentGroups": [
          [
            "sn46.55:6.1",
            "sn46.55:6.2"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip only translator HTML markup; trim segment boundary whitespace; join segments with spaces (verse lines with newline), groups with blank line. No wording replacement."
      },
      {
        "id": "F08",
        "uid": "an4.88",
        "chineseSource": "EA 28.7",
        "relation": "full parallel",
        "text": "And how is an individual a white lotus ascetic? It’s when a mendicant—with the ending of three fetters, and the weakening of greed, hate, and delusion—is a once-returner. They come back to this world once only, then make an end of suffering. That’s how an individual is a white lotus ascetic.",
        "source": "https://suttacentral.net/an4.88/en/sujato",
        "sourceLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Pāli white-lotus ascetic passage preserves its wording; the Chinese morning-to-evening flower simile remains in the authored narration",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an4.88:3.1",
          "an4.88:3.2",
          "an4.88:3.3"
        ],
        "segmentGroups": [
          [
            "an4.88:3.1",
            "an4.88:3.2",
            "an4.88:3.3"
          ]
        ],
        "comparisonNote": "The Pāli white-lotus ascetic passage preserves its wording; the Chinese morning-to-evening flower simile remains in the authored narration.",
        "substring": null,
        "rendering": "Strip only translator HTML markup; trim segment boundary whitespace; join segments with spaces (verse lines with newline), groups with blank line. No wording replacement."
      },
      {
        "id": "F09",
        "uid": "mn22",
        "chineseSource": "SA 71",
        "relation": "related",
        "text": "And how is a mendicant unimpeded? It’s when a mendicant has given up the five lower fetters, cut them off at the root, made them like a palm stump, obliterated them, so they’re unable to arise in the future. That’s how a mendicant is unimpeded.",
        "source": "https://suttacentral.net/mn22/en/sujato",
        "sourceLabel": "MN22 · The Simile of the Cobra — Bhikkhu Sujato / SuttaCentral (CC0); related comparison for SA 71, not a translation of the Chinese excerpt; The Pāli metaphor is unimpeded, not the Chinese crossbar",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn22:34.1",
          "mn22:34.2",
          "mn22:34.3"
        ],
        "segmentGroups": [
          [
            "mn22:34.1",
            "mn22:34.2",
            "mn22:34.3"
          ]
        ],
        "comparisonNote": "The Pāli metaphor is unimpeded, not the Chinese crossbar. The listed whole-discourse parallel SN 22.105 does not contain this five-lower-fetters formula; this related passage is from MN 22.",
        "substring": null,
        "rendering": "Strip only translator HTML markup; trim segment boundary whitespace; join segments with spaces (verse lines with newline), groups with blank line. No wording replacement."
      },
      {
        "id": "F10",
        "uid": "an4.88",
        "chineseSource": "EA 28.7",
        "relation": "full parallel",
        "text": "And how is an individual a pink lotus ascetic? It’s when a mendicant—with the ending of the five lower fetters—is reborn spontaneously. They’re extinguished there, and are not liable to return from that world. That’s how an individual is a pink lotus ascetic.",
        "source": "https://suttacentral.net/an4.88/en/sujato",
        "sourceLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7; The Chinese gentle ascetic corresponds in this parallel to the Pāli pink-lotus ascetic; the distinct names are preserved",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an4.88:4.1",
          "an4.88:4.2",
          "an4.88:4.3"
        ],
        "segmentGroups": [
          [
            "an4.88:4.1",
            "an4.88:4.2",
            "an4.88:4.3"
          ]
        ],
        "comparisonNote": "The Chinese gentle ascetic corresponds in this parallel to the Pāli pink-lotus ascetic; the distinct names are preserved.",
        "substring": null,
        "rendering": "Strip only translator HTML markup; trim segment boundary whitespace; join segments with spaces (verse lines with newline), groups with blank line. No wording replacement."
      },
      {
        "id": "F11",
        "uid": "an4.88",
        "chineseSource": "EA 28.7",
        "relation": "full parallel",
        "text": "And how is an individual a delicate ascetic of ascetics? It’s when a mendicant realizes the undefiled freedom of heart and freedom by wisdom. And they live having realized it with their own insight in this very life due to the ending of defilements. That’s how an individual is a delicate ascetic of ascetics.",
        "source": "https://suttacentral.net/an4.88/en/sujato",
        "sourceLabel": "AN4.88 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 28.7",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an4.88:5.1",
          "an4.88:5.2",
          "an4.88:5.3"
        ],
        "segmentGroups": [
          [
            "an4.88:5.1",
            "an4.88:5.2",
            "an4.88:5.3"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip only translator HTML markup; trim segment boundary whitespace; join segments with spaces (verse lines with newline), groups with blank line. No wording replacement."
      },
      {
        "id": "F12",
        "uid": "sn12.35",
        "chineseSource": "SA 297",
        "relation": "full parallel",
        "text": "These are all cut off at the root, made like a palm stump, obliterated, and unable to arise in the future.",
        "source": "https://suttacentral.net/sn12.35/en/sujato",
        "sourceLabel": "SN12.35 · Ignorance is a Requirement — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 297; The palm-stump formula is excerpted from the context of mistaken questions ending when ignorance ceases",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "sn12.35:5.3"
        ],
        "segmentGroups": [
          [
            "sn12.35:5.3"
          ]
        ],
        "comparisonNote": "The palm-stump formula is excerpted from the context of mistaken questions ending when ignorance ceases. The official full parallel covers SN 12.35–36.",
        "substring": "These are all cut off at the root, made like a palm stump, obliterated, and unable to arise in the future.",
        "rendering": "Strip only translator HTML markup; trim segment boundary whitespace; join segments with spaces (verse lines with newline), groups with blank line. No wording replacement."
      },
      {
        "id": "F13",
        "uid": "an3.65",
        "chineseSource": "MA 16",
        "relation": "full parallel",
        "text": "When that noble disciple has a mind that’s free of enmity and ill will, uncorrupted and purified, they’ve won four consolations in this very life. ‘If it turns out there is another world, and good and bad deeds have a result, then—when the body breaks up, after death—I’ll be reborn in a good place, a heavenly realm.’ This is the first consolation they’ve won. ‘If it turns out there is no other world, and good and bad deeds don’t have a result, then in this very life I’ll keep myself free of enmity and ill will, untroubled and happy.’ This is the second consolation they’ve won. ‘If it turns out that bad things happen to people who do bad things, then since I have no bad intentions, and since I’m not doing anything bad, how can suffering touch me?’ This is the third consolation they’ve won. ‘If it turns out that bad things don’t happen to people who do bad things, then I still see myself pure on both sides.’ This is the fourth consolation they’ve won.",
        "source": "https://suttacentral.net/an3.65/en/sujato",
        "sourceLabel": "AN3.65 · With the Kālāmas of Kesamutta — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 16; The Chinese and Pāli word the four assurances differently",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an3.65:43.1",
          "an3.65:43.2",
          "an3.65:43.3",
          "an3.65:44.1",
          "an3.65:45.1",
          "an3.65:45.2",
          "an3.65:46.1"
        ],
        "segmentGroups": [
          [
            "an3.65:43.1",
            "an3.65:43.2",
            "an3.65:43.3",
            "an3.65:44.1",
            "an3.65:45.1",
            "an3.65:45.2",
            "an3.65:46.1"
          ]
        ],
        "comparisonNote": "The Chinese and Pāli word the four assurances differently. The complete four-consolation Pāli sequence is retained, rather than calling one rewritten sentence the fourth.",
        "substring": null,
        "rendering": "Strip only translator HTML markup; trim segment boundary whitespace; join segments with spaces (verse lines with newline), groups with blank line. No wording replacement."
      }
    ]
  },
  "ja": {
    "lang": "ja",
    "bookTitle": "四向四果と十結",
    "totalPages": 75,
    "sceneTitles": {
      "S01": "彼岸とは",
      "S02": "十結を断つ",
      "S03": "四つの階級",
      "S04": "同じ修行の道",
      "S05": "柱を巡る凡夫",
      "S06": "初果・預流",
      "S07": "欲望と怒り",
      "S08": "二果・一来",
      "S09": "三果・不還",
      "S10": "四果・阿羅漢",
      "S11": "今の世での安らぎ",
      "afterword": "制作について｜経蔵への入り口"
    },
    "scenes": [
      {
        "id": "S01",
        "title": "彼岸とは",
        "start": 0,
        "topSubtitleLayout": {
          "align": "left",
          "color": "black"
        },
        "artOverlay": []
      },
      {
        "id": "S02",
        "title": "十結を断つ",
        "start": 6,
        "topSubtitleLayout": {
          "align": "left",
          "color": "white"
        },
        "artOverlay": []
      },
      {
        "id": "S03",
        "title": "四つの階級",
        "start": 14,
        "topSubtitleLayout": {
          "align": "left",
          "color": "white"
        },
        "artOverlay": []
      },
      {
        "id": "S04",
        "title": "同じ修行の道",
        "start": 17,
        "topSubtitleLayout": {
          "align": "left",
          "color": "white"
        },
        "artOverlay": []
      },
      {
        "id": "S05",
        "title": "柱を巡る凡夫",
        "start": 21,
        "topSubtitleLayout": {
          "align": "left",
          "color": "white"
        },
        "artOverlay": []
      },
      {
        "id": "S06",
        "title": "初果・預流",
        "start": 24,
        "topSubtitleLayout": {
          "align": "left",
          "color": "white"
        },
        "artOverlay": []
      },
      {
        "id": "S07",
        "title": "欲望と怒り",
        "start": 32,
        "topSubtitleLayout": {
          "align": "left",
          "color": "white"
        },
        "artOverlay": []
      },
      {
        "id": "S08",
        "title": "二果・一来",
        "start": 38,
        "topSubtitleLayout": {
          "align": "left",
          "color": "white"
        },
        "artOverlay": []
      },
      {
        "id": "S09",
        "title": "三果・不還",
        "start": 45,
        "topSubtitleLayout": {
          "align": "left",
          "color": "white"
        },
        "artOverlay": []
      },
      {
        "id": "S10",
        "title": "四果・阿羅漢",
        "start": 54,
        "topSubtitleLayout": {
          "align": "left",
          "color": "black"
        },
        "artOverlay": []
      },
      {
        "id": "S11",
        "title": "今の世での安らぎ",
        "start": 62,
        "topSubtitleLayout": {
          "align": "left",
          "color": "white"
        },
        "artOverlay": []
      },
      {
        "id": "afterword",
        "title": "制作について｜経蔵への入り口",
        "start": 74,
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
        "at": "00:00",
        "title": "彼岸とは",
        "lines": [
          "仏法を学んでいると、「生死の川を渡り、彼岸に至る」という言葉を、よく耳にします。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s01.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "「友よ、すなわち、まさに、貪欲の滅尽であり、憤怒の滅尽であり、迷妄の滅尽であり、これは、涅槃と説かれます」と。",
        "verseLabel": "SN38.1〈涅槃についての問いの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "SA490",
        "scriptureCueAt": "00:00",
        "source": "https://suttacentral.net/sn38.1/jpn/kansai",
        "quoteId": "SA490",
        "sourceNote": "漢訳SA490全体の平行経はSN38.16です。ここでは涅槃の定義を示す関連経SN38.1を引用しています。SN38.1をSA490の全訳とはしていません。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『雑阿含経』第490経（大正蔵 T02n0099）｜東京大学SAT",
        "originalTaishoId": "T02n0099",
        "originalChineseText": "涅槃者，貪欲永盡，瞋恚永盡，愚癡永盡，一切諸煩惱永盡，是名涅槃。",
        "originalChineseLabel": "漢訳『雑阿含経』第490経（大正蔵 T02n0099）｜東京大学SAT｜元の絵本に掲載された引用文"
      },
      {
        "scene": "S01",
        "subtitle": 2,
        "at": "00:08",
        "title": "彼岸とは",
        "lines": [
          "どこまで修行すれば、本当に彼岸に着いたと言えるのだろう。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s01.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "「友よ、すなわち、まさに、貪欲の滅尽であり、憤怒の滅尽であり、迷妄の滅尽であり、これは、涅槃と説かれます」と。",
        "verseLabel": "SN38.1〈涅槃についての問いの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "SA490",
        "scriptureCueAt": "00:00",
        "source": "https://suttacentral.net/sn38.1/jpn/kansai",
        "quoteId": "SA490",
        "sourceNote": "漢訳SA490全体の平行経はSN38.16です。ここでは涅槃の定義を示す関連経SN38.1を引用しています。SN38.1をSA490の全訳とはしていません。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『雑阿含経』第490経（大正蔵 T02n0099）｜東京大学SAT",
        "originalTaishoId": "T02n0099",
        "originalChineseText": "涅槃者，貪欲永盡，瞋恚永盡，愚癡永盡，一切諸煩惱永盡，是名涅槃。",
        "originalChineseLabel": "漢訳『雑阿含経』第490経（大正蔵 T02n0099）｜東京大学SAT｜元の絵本に掲載された引用文"
      },
      {
        "scene": "S01",
        "subtitle": 3,
        "at": "00:14",
        "title": "彼岸とは",
        "lines": [
          "着いたら、空を飛んだり、地中に潜ったり、どこか不思議な仙境へ行くのだろうか。そんな疑問をもつ方もいるでしょう。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s01.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "「友よ、すなわち、まさに、貪欲の滅尽であり、憤怒の滅尽であり、迷妄の滅尽であり、これは、涅槃と説かれます」と。",
        "verseLabel": "SN38.1〈涅槃についての問いの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "SA490",
        "scriptureCueAt": "00:00",
        "source": "https://suttacentral.net/sn38.1/jpn/kansai",
        "quoteId": "SA490",
        "sourceNote": "漢訳SA490全体の平行経はSN38.16です。ここでは涅槃の定義を示す関連経SN38.1を引用しています。SN38.1をSA490の全訳とはしていません。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『雑阿含経』第490経（大正蔵 T02n0099）｜東京大学SAT",
        "originalTaishoId": "T02n0099",
        "originalChineseText": "涅槃者，貪欲永盡，瞋恚永盡，愚癡永盡，一切諸煩惱永盡，是名涅槃。",
        "originalChineseLabel": "漢訳『雑阿含経』第490経（大正蔵 T02n0099）｜東京大学SAT｜元の絵本に掲載された引用文"
      },
      {
        "scene": "S01",
        "subtitle": 4,
        "at": "00:20",
        "title": "彼岸とは",
        "lines": [
          "実は、智慧第一といわれる仏弟子サーリプッタは、とても明確で、地に足のついた答えを示しました。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s01.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "「友よ、すなわち、まさに、貪欲の滅尽であり、憤怒の滅尽であり、迷妄の滅尽であり、これは、涅槃と説かれます」と。",
        "verseLabel": "SN38.1〈涅槃についての問いの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "SA490",
        "scriptureCueAt": "00:00",
        "source": "https://suttacentral.net/sn38.1/jpn/kansai",
        "quoteId": "SA490",
        "sourceNote": "漢訳SA490全体の平行経はSN38.16です。ここでは涅槃の定義を示す関連経SN38.1を引用しています。SN38.1をSA490の全訳とはしていません。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『雑阿含経』第490経（大正蔵 T02n0099）｜東京大学SAT",
        "originalTaishoId": "T02n0099",
        "originalChineseText": "涅槃者，貪欲永盡，瞋恚永盡，愚癡永盡，一切諸煩惱永盡，是名涅槃。",
        "originalChineseLabel": "漢訳『雑阿含経』第490経（大正蔵 T02n0099）｜東京大学SAT｜元の絵本に掲載された引用文"
      },
      {
        "scene": "S01",
        "subtitle": 5,
        "at": "00:28",
        "title": "彼岸とは",
        "lines": [
          "涅槃、つまり彼岸に至るとは、"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s01.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "「友よ、すなわち、まさに、貪欲の滅尽であり、憤怒の滅尽であり、迷妄の滅尽であり、これは、涅槃と説かれます」と。",
        "verseLabel": "SN38.1〈涅槃についての問いの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "SA490",
        "scriptureCueAt": "00:00",
        "source": "https://suttacentral.net/sn38.1/jpn/kansai",
        "quoteId": "SA490",
        "sourceNote": "漢訳SA490全体の平行経はSN38.16です。ここでは涅槃の定義を示す関連経SN38.1を引用しています。SN38.1をSA490の全訳とはしていません。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『雑阿含経』第490経（大正蔵 T02n0099）｜東京大学SAT",
        "originalTaishoId": "T02n0099",
        "originalChineseText": "涅槃者，貪欲永盡，瞋恚永盡，愚癡永盡，一切諸煩惱永盡，是名涅槃。",
        "originalChineseLabel": "漢訳『雑阿含経』第490経（大正蔵 T02n0099）｜東京大学SAT｜元の絵本に掲載された引用文"
      },
      {
        "scene": "S01",
        "subtitle": 6,
        "at": "00:32",
        "title": "彼岸とは",
        "lines": [
          "貪りが永遠に尽き、怒りが永遠に尽き、迷いが永遠に尽き、あらゆる煩悩が尽きることなのです。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s01.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "「友よ、すなわち、まさに、貪欲の滅尽であり、憤怒の滅尽であり、迷妄の滅尽であり、これは、涅槃と説かれます」と。",
        "verseLabel": "SN38.1〈涅槃についての問いの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "SA490",
        "scriptureCueAt": "00:00",
        "source": "https://suttacentral.net/sn38.1/jpn/kansai",
        "quoteId": "SA490",
        "sourceNote": "漢訳SA490全体の平行経はSN38.16です。ここでは涅槃の定義を示す関連経SN38.1を引用しています。SN38.1をSA490の全訳とはしていません。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『雑阿含経』第490経（大正蔵 T02n0099）｜東京大学SAT",
        "originalTaishoId": "T02n0099",
        "originalChineseText": "涅槃者，貪欲永盡，瞋恚永盡，愚癡永盡，一切諸煩惱永盡，是名涅槃。",
        "originalChineseLabel": "漢訳『雑阿含経』第490経（大正蔵 T02n0099）｜東京大学SAT｜元の絵本に掲載された引用文"
      },
      {
        "scene": "S02",
        "subtitle": 1,
        "at": "00:38",
        "title": "十結を断つ",
        "lines": [
          "仏教の「涅槃」や「滅諦」とは、"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s02.webp",
        "dimensions": [
          1375,
          768
        ],
        "verse": "五つの下なる域に束縛するもの（五下分結：人を欲界に束縛する五つの煩悩）があります。身体を有するという見解（有身見：実体として自己が存在するという見解）であり、疑惑〔の思い〕（疑：仏法僧にたいする疑惑）であり、戒や掟への偏執（戒禁取：無意味な戒や掟への執着）であり、欲望〔の対象〕にたいする欲〔の思い〕（欲貪）であり、憎悪〔の思い〕（瞋恚）です。\n\n五つの上なる域に束縛するもの（五上分結：人を色界と無色界に束縛する五つの煩悩）があります。形態にたいする貪り〔の思い〕（色貪）であり、形態なきものにたいする貪り〔の思い〕（無色貪）であり、〔我想の〕思量（慢）であり、〔心の〕高揚（掉挙）であり、無明です。",
        "verseLabel": "DN33〈合誦の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "DA・眾集經",
        "scriptureCueAt": "00:38",
        "source": "https://suttacentral.net/dn33/jpn/kansai",
        "quoteId": "DA9",
        "sourceNote": "漢訳DA9の五上結は色愛・無色愛・無明・慢・掉の順です。以下のDN33は色貪・無色貪・慢・掉挙・無明の順であり、語と順序の違いを保っています。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『長阿含経』第9経（大正蔵 T01n0001）｜東京大学SAT",
        "originalTaishoId": "T01n0001"
      },
      {
        "scene": "S02",
        "subtitle": 2,
        "at": "00:42",
        "title": "十結を断つ",
        "lines": [
          "不思議な超能力を得たり、神秘的な場所へ昇ったりすることだと思う人もいます。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s02.webp",
        "dimensions": [
          1375,
          768
        ],
        "verse": "五つの下なる域に束縛するもの（五下分結：人を欲界に束縛する五つの煩悩）があります。身体を有するという見解（有身見：実体として自己が存在するという見解）であり、疑惑〔の思い〕（疑：仏法僧にたいする疑惑）であり、戒や掟への偏執（戒禁取：無意味な戒や掟への執着）であり、欲望〔の対象〕にたいする欲〔の思い〕（欲貪）であり、憎悪〔の思い〕（瞋恚）です。\n\n五つの上なる域に束縛するもの（五上分結：人を色界と無色界に束縛する五つの煩悩）があります。形態にたいする貪り〔の思い〕（色貪）であり、形態なきものにたいする貪り〔の思い〕（無色貪）であり、〔我想の〕思量（慢）であり、〔心の〕高揚（掉挙）であり、無明です。",
        "verseLabel": "DN33〈合誦の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "DA・眾集經",
        "scriptureCueAt": "00:38",
        "source": "https://suttacentral.net/dn33/jpn/kansai",
        "quoteId": "DA9",
        "sourceNote": "漢訳DA9の五上結は色愛・無色愛・無明・慢・掉の順です。以下のDN33は色貪・無色貪・慢・掉挙・無明の順であり、語と順序の違いを保っています。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『長阿含経』第9経（大正蔵 T01n0001）｜東京大学SAT",
        "originalTaishoId": "T01n0001"
      },
      {
        "scene": "S02",
        "subtitle": 3,
        "at": "00:48",
        "title": "十結を断つ",
        "lines": [
          "けれども、解脱で大切なのは、何かを「手に入れる」ことより、何を「手放す」か、ということです。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s02.webp",
        "dimensions": [
          1375,
          768
        ],
        "verse": "五つの下なる域に束縛するもの（五下分結：人を欲界に束縛する五つの煩悩）があります。身体を有するという見解（有身見：実体として自己が存在するという見解）であり、疑惑〔の思い〕（疑：仏法僧にたいする疑惑）であり、戒や掟への偏執（戒禁取：無意味な戒や掟への執着）であり、欲望〔の対象〕にたいする欲〔の思い〕（欲貪）であり、憎悪〔の思い〕（瞋恚）です。\n\n五つの上なる域に束縛するもの（五上分結：人を色界と無色界に束縛する五つの煩悩）があります。形態にたいする貪り〔の思い〕（色貪）であり、形態なきものにたいする貪り〔の思い〕（無色貪）であり、〔我想の〕思量（慢）であり、〔心の〕高揚（掉挙）であり、無明です。",
        "verseLabel": "DN33〈合誦の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "DA・眾集經",
        "scriptureCueAt": "00:38",
        "source": "https://suttacentral.net/dn33/jpn/kansai",
        "quoteId": "DA9",
        "sourceNote": "漢訳DA9の五上結は色愛・無色愛・無明・慢・掉の順です。以下のDN33は色貪・無色貪・慢・掉挙・無明の順であり、語と順序の違いを保っています。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『長阿含経』第9経（大正蔵 T01n0001）｜東京大学SAT",
        "originalTaishoId": "T01n0001"
      },
      {
        "scene": "S02",
        "subtitle": 4,
        "at": "00:54",
        "title": "十結を断つ",
        "lines": [
          "心の引き算によって、すみずみまで清めていく営みなのです。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s02.webp",
        "dimensions": [
          1375,
          768
        ],
        "verse": "五つの下なる域に束縛するもの（五下分結：人を欲界に束縛する五つの煩悩）があります。身体を有するという見解（有身見：実体として自己が存在するという見解）であり、疑惑〔の思い〕（疑：仏法僧にたいする疑惑）であり、戒や掟への偏執（戒禁取：無意味な戒や掟への執着）であり、欲望〔の対象〕にたいする欲〔の思い〕（欲貪）であり、憎悪〔の思い〕（瞋恚）です。\n\n五つの上なる域に束縛するもの（五上分結：人を色界と無色界に束縛する五つの煩悩）があります。形態にたいする貪り〔の思い〕（色貪）であり、形態なきものにたいする貪り〔の思い〕（無色貪）であり、〔我想の〕思量（慢）であり、〔心の〕高揚（掉挙）であり、無明です。",
        "verseLabel": "DN33〈合誦の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "DA・眾集經",
        "scriptureCueAt": "00:38",
        "source": "https://suttacentral.net/dn33/jpn/kansai",
        "quoteId": "DA9",
        "sourceNote": "漢訳DA9の五上結は色愛・無色愛・無明・慢・掉の順です。以下のDN33は色貪・無色貪・慢・掉挙・無明の順であり、語と順序の違いを保っています。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『長阿含経』第9経（大正蔵 T01n0001）｜東京大学SAT",
        "originalTaishoId": "T01n0001"
      },
      {
        "scene": "S02",
        "subtitle": 5,
        "at": "00:58",
        "title": "十結を断つ",
        "lines": [
          "本当の解脱とは、私たちを生死の輪廻につなぎとめる、"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s02.webp",
        "dimensions": [
          1375,
          768
        ],
        "verse": "五つの下なる域に束縛するもの（五下分結：人を欲界に束縛する五つの煩悩）があります。身体を有するという見解（有身見：実体として自己が存在するという見解）であり、疑惑〔の思い〕（疑：仏法僧にたいする疑惑）であり、戒や掟への偏執（戒禁取：無意味な戒や掟への執着）であり、欲望〔の対象〕にたいする欲〔の思い〕（欲貪）であり、憎悪〔の思い〕（瞋恚）です。\n\n五つの上なる域に束縛するもの（五上分結：人を色界と無色界に束縛する五つの煩悩）があります。形態にたいする貪り〔の思い〕（色貪）であり、形態なきものにたいする貪り〔の思い〕（無色貪）であり、〔我想の〕思量（慢）であり、〔心の〕高揚（掉挙）であり、無明です。",
        "verseLabel": "DN33〈合誦の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "DA・眾集經",
        "scriptureCueAt": "00:38",
        "source": "https://suttacentral.net/dn33/jpn/kansai",
        "quoteId": "DA9",
        "sourceNote": "漢訳DA9の五上結は色愛・無色愛・無明・慢・掉の順です。以下のDN33は色貪・無色貪・慢・掉挙・無明の順であり、語と順序の違いを保っています。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『長阿含経』第9経（大正蔵 T01n0001）｜東京大学SAT",
        "originalTaishoId": "T01n0001"
      },
      {
        "scene": "S02",
        "subtitle": 6,
        "at": "01:02",
        "title": "十結を断つ",
        "lines": [
          "十本の心の鎖を、確かに、後戻りできないかたちで断つこと。仏法では、これを「十結」と呼びます。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s02.webp",
        "dimensions": [
          1375,
          768
        ],
        "verse": "五つの下なる域に束縛するもの（五下分結：人を欲界に束縛する五つの煩悩）があります。身体を有するという見解（有身見：実体として自己が存在するという見解）であり、疑惑〔の思い〕（疑：仏法僧にたいする疑惑）であり、戒や掟への偏執（戒禁取：無意味な戒や掟への執着）であり、欲望〔の対象〕にたいする欲〔の思い〕（欲貪）であり、憎悪〔の思い〕（瞋恚）です。\n\n五つの上なる域に束縛するもの（五上分結：人を色界と無色界に束縛する五つの煩悩）があります。形態にたいする貪り〔の思い〕（色貪）であり、形態なきものにたいする貪り〔の思い〕（無色貪）であり、〔我想の〕思量（慢）であり、〔心の〕高揚（掉挙）であり、無明です。",
        "verseLabel": "DN33〈合誦の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "DA・眾集經",
        "scriptureCueAt": "00:38",
        "source": "https://suttacentral.net/dn33/jpn/kansai",
        "quoteId": "DA9",
        "sourceNote": "漢訳DA9の五上結は色愛・無色愛・無明・慢・掉の順です。以下のDN33は色貪・無色貪・慢・掉挙・無明の順であり、語と順序の違いを保っています。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『長阿含経』第9経（大正蔵 T01n0001）｜東京大学SAT",
        "originalTaishoId": "T01n0001"
      },
      {
        "scene": "S02",
        "subtitle": 7,
        "at": "01:10",
        "title": "十結を断つ",
        "lines": [
          "そこには、私たちを欲界につなぐ「五下分結」があります。有身見、戒禁取、疑い、欲望、怒りです。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s02.webp",
        "dimensions": [
          1375,
          768
        ],
        "verse": "五つの下なる域に束縛するもの（五下分結：人を欲界に束縛する五つの煩悩）があります。身体を有するという見解（有身見：実体として自己が存在するという見解）であり、疑惑〔の思い〕（疑：仏法僧にたいする疑惑）であり、戒や掟への偏執（戒禁取：無意味な戒や掟への執着）であり、欲望〔の対象〕にたいする欲〔の思い〕（欲貪）であり、憎悪〔の思い〕（瞋恚）です。\n\n五つの上なる域に束縛するもの（五上分結：人を色界と無色界に束縛する五つの煩悩）があります。形態にたいする貪り〔の思い〕（色貪）であり、形態なきものにたいする貪り〔の思い〕（無色貪）であり、〔我想の〕思量（慢）であり、〔心の〕高揚（掉挙）であり、無明です。",
        "verseLabel": "DN33〈合誦の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "DA・眾集經",
        "scriptureCueAt": "00:38",
        "source": "https://suttacentral.net/dn33/jpn/kansai",
        "quoteId": "DA9",
        "sourceNote": "漢訳DA9の五上結は色愛・無色愛・無明・慢・掉の順です。以下のDN33は色貪・無色貪・慢・掉挙・無明の順であり、語と順序の違いを保っています。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『長阿含経』第9経（大正蔵 T01n0001）｜東京大学SAT",
        "originalTaishoId": "T01n0001"
      },
      {
        "scene": "S02",
        "subtitle": 8,
        "at": "01:18",
        "title": "十結を断つ",
        "lines": [
          "さらに、心の深いところに潜む「五上分結」。色への愛着、無色への愛着、慢、掉挙、無明です。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s02.webp",
        "dimensions": [
          1375,
          768
        ],
        "verse": "五つの下なる域に束縛するもの（五下分結：人を欲界に束縛する五つの煩悩）があります。身体を有するという見解（有身見：実体として自己が存在するという見解）であり、疑惑〔の思い〕（疑：仏法僧にたいする疑惑）であり、戒や掟への偏執（戒禁取：無意味な戒や掟への執着）であり、欲望〔の対象〕にたいする欲〔の思い〕（欲貪）であり、憎悪〔の思い〕（瞋恚）です。\n\n五つの上なる域に束縛するもの（五上分結：人を色界と無色界に束縛する五つの煩悩）があります。形態にたいする貪り〔の思い〕（色貪）であり、形態なきものにたいする貪り〔の思い〕（無色貪）であり、〔我想の〕思量（慢）であり、〔心の〕高揚（掉挙）であり、無明です。",
        "verseLabel": "DN33〈合誦の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "DA・眾集經",
        "scriptureCueAt": "00:38",
        "source": "https://suttacentral.net/dn33/jpn/kansai",
        "quoteId": "DA9",
        "sourceNote": "漢訳DA9の五上結は色愛・無色愛・無明・慢・掉の順です。以下のDN33は色貪・無色貪・慢・掉挙・無明の順であり、語と順序の違いを保っています。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『長阿含経』第9経（大正蔵 T01n0001）｜東京大学SAT",
        "originalTaishoId": "T01n0001"
      },
      {
        "scene": "S03",
        "subtitle": 1,
        "at": "01:26",
        "title": "四つの階級",
        "lines": [
          "この鎖を断っていく道は、誰にでも開かれています。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s03.webp",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "ヴァーセッタよ、まさに、これらの四つの階級のなかで、その比丘が、阿羅漢として、煩悩の滅尽者として、〔梵行の〕完成者として、為すべきことを為した者として、〔生の〕重荷を置いた者として、自らの義（目的）に至り得た者として、〔迷いの〕生存に束縛するものの完全なる滅尽者として、正しい了知による解脱者として、〔世に〕有るなら、彼は、それら〔の四つの階級〕のなかの至高の者と告げ知らされます──まさしく、法（正義）によって──法（正義）ならざることによって、ではなく。ヴァーセッタよ、まさに、法（正義）は、この人々において、最勝のものとしてあります──まさしく、そして、所見の法（現世）において、さらに、未来の運命としても。\n\nヴァーセッタよ、あなたたちは、まさに、種々なる生まれの者たちとして、種々なる名の者たちとして、種々なる姓の者たちとして、種々なる家の者たちとして、〔世に〕存し、家から家なきへと出家したのです。『あなたたちは、どのような者たちなのですか』と尋ねられ、〔そのように〕存しているなら、『釈子たる沙門たちとして、〔わたしたちは〕存しています』と明言しなさい。ヴァーセッタよ、また、まさに、すなわち、その者の、如来にたいする信が、固着し、根元から生じ、確立し、堅固で、あるいは、沙門によって、あるいは、婆羅門によって、あるいは、天〔の神〕によって、あるいは、悪魔によって、あるいは、梵〔天〕によって、あるいは、世において、誰であれ、動かしようがないなら、彼にとって、このことは、言葉たるに健全なるものがあります。『世尊の、子として、正嫡として、口から生まれた者として、法（教え）から生じる者として、法（教え）によって化作された者として、法（教え）の相続者として、〔わたしは〕存している』と。それは、何を因とするのですか。ヴァーセッタよ、なぜなら、『法（真理）の身体』とはまた、『梵の身体』とはまた、『法（真理）と成った者』とはまた、『梵と成った者』とはまた、これは、如来の同義語であるからです。",
        "verseLabel": "DN27〈始源の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "DA・初小緣經",
        "scriptureCueAt": "01:26",
        "source": "https://suttacentral.net/dn27/jpn/kansai",
        "quoteId": "DA5",
        "sourceNote": "漢訳DA5全体の平行経。四階級の平等と如来への信の箇所を抜粋しています。漢訳の仏・法・僧への信と聖戒を挙げる文に、完全な逐語対応を与えるものではありません。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『長阿含経』第5経（大正蔵 T01n0001）｜東京大学SAT",
        "originalTaishoId": "T01n0001"
      },
      {
        "scene": "S03",
        "subtitle": 2,
        "at": "01:30",
        "title": "四つの階級",
        "lines": [
          "『長阿含経』の「初小縁経」で、仏陀は、当時の社会の階級をめぐる思い込みを打ち破りました。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s03.webp",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "ヴァーセッタよ、まさに、これらの四つの階級のなかで、その比丘が、阿羅漢として、煩悩の滅尽者として、〔梵行の〕完成者として、為すべきことを為した者として、〔生の〕重荷を置いた者として、自らの義（目的）に至り得た者として、〔迷いの〕生存に束縛するものの完全なる滅尽者として、正しい了知による解脱者として、〔世に〕有るなら、彼は、それら〔の四つの階級〕のなかの至高の者と告げ知らされます──まさしく、法（正義）によって──法（正義）ならざることによって、ではなく。ヴァーセッタよ、まさに、法（正義）は、この人々において、最勝のものとしてあります──まさしく、そして、所見の法（現世）において、さらに、未来の運命としても。\n\nヴァーセッタよ、あなたたちは、まさに、種々なる生まれの者たちとして、種々なる名の者たちとして、種々なる姓の者たちとして、種々なる家の者たちとして、〔世に〕存し、家から家なきへと出家したのです。『あなたたちは、どのような者たちなのですか』と尋ねられ、〔そのように〕存しているなら、『釈子たる沙門たちとして、〔わたしたちは〕存しています』と明言しなさい。ヴァーセッタよ、また、まさに、すなわち、その者の、如来にたいする信が、固着し、根元から生じ、確立し、堅固で、あるいは、沙門によって、あるいは、婆羅門によって、あるいは、天〔の神〕によって、あるいは、悪魔によって、あるいは、梵〔天〕によって、あるいは、世において、誰であれ、動かしようがないなら、彼にとって、このことは、言葉たるに健全なるものがあります。『世尊の、子として、正嫡として、口から生まれた者として、法（教え）から生じる者として、法（教え）によって化作された者として、法（教え）の相続者として、〔わたしは〕存している』と。それは、何を因とするのですか。ヴァーセッタよ、なぜなら、『法（真理）の身体』とはまた、『梵の身体』とはまた、『法（真理）と成った者』とはまた、『梵と成った者』とはまた、これは、如来の同義語であるからです。",
        "verseLabel": "DN27〈始源の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "DA・初小緣經",
        "scriptureCueAt": "01:26",
        "source": "https://suttacentral.net/dn27/jpn/kansai",
        "quoteId": "DA5",
        "sourceNote": "漢訳DA5全体の平行経。四階級の平等と如来への信の箇所を抜粋しています。漢訳の仏・法・僧への信と聖戒を挙げる文に、完全な逐語対応を与えるものではありません。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『長阿含経』第5経（大正蔵 T01n0001）｜東京大学SAT",
        "originalTaishoId": "T01n0001"
      },
      {
        "scene": "S03",
        "subtitle": 3,
        "at": "01:36",
        "title": "四つの階級",
        "lines": [
          "王族のクシャトリヤや婆羅門に生まれた人も、一般の居士や隷民に生まれた人も、"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s03.webp",
        "dimensions": [
          2752,
          1536
        ],
        "verse": "ヴァーセッタよ、まさに、これらの四つの階級のなかで、その比丘が、阿羅漢として、煩悩の滅尽者として、〔梵行の〕完成者として、為すべきことを為した者として、〔生の〕重荷を置いた者として、自らの義（目的）に至り得た者として、〔迷いの〕生存に束縛するものの完全なる滅尽者として、正しい了知による解脱者として、〔世に〕有るなら、彼は、それら〔の四つの階級〕のなかの至高の者と告げ知らされます──まさしく、法（正義）によって──法（正義）ならざることによって、ではなく。ヴァーセッタよ、まさに、法（正義）は、この人々において、最勝のものとしてあります──まさしく、そして、所見の法（現世）において、さらに、未来の運命としても。\n\nヴァーセッタよ、あなたたちは、まさに、種々なる生まれの者たちとして、種々なる名の者たちとして、種々なる姓の者たちとして、種々なる家の者たちとして、〔世に〕存し、家から家なきへと出家したのです。『あなたたちは、どのような者たちなのですか』と尋ねられ、〔そのように〕存しているなら、『釈子たる沙門たちとして、〔わたしたちは〕存しています』と明言しなさい。ヴァーセッタよ、また、まさに、すなわち、その者の、如来にたいする信が、固着し、根元から生じ、確立し、堅固で、あるいは、沙門によって、あるいは、婆羅門によって、あるいは、天〔の神〕によって、あるいは、悪魔によって、あるいは、梵〔天〕によって、あるいは、世において、誰であれ、動かしようがないなら、彼にとって、このことは、言葉たるに健全なるものがあります。『世尊の、子として、正嫡として、口から生まれた者として、法（教え）から生じる者として、法（教え）によって化作された者として、法（教え）の相続者として、〔わたしは〕存している』と。それは、何を因とするのですか。ヴァーセッタよ、なぜなら、『法（真理）の身体』とはまた、『梵の身体』とはまた、『法（真理）と成った者』とはまた、『梵と成った者』とはまた、これは、如来の同義語であるからです。",
        "verseLabel": "DN27〈始源の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "DA・初小緣經",
        "scriptureCueAt": "01:26",
        "source": "https://suttacentral.net/dn27/jpn/kansai",
        "quoteId": "DA5",
        "sourceNote": "漢訳DA5全体の平行経。四階級の平等と如来への信の箇所を抜粋しています。漢訳の仏・法・僧への信と聖戒を挙げる文に、完全な逐語対応を与えるものではありません。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『長阿含経』第5経（大正蔵 T01n0001）｜東京大学SAT",
        "originalTaishoId": "T01n0001"
      },
      {
        "scene": "S04",
        "subtitle": 1,
        "at": "01:44",
        "title": "同じ修行の道",
        "lines": [
          "仏・法・僧の三宝を深く信じ、聖なる戒を成就すれば、"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s04.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "ヴァーセッタよ、まさに、これらの四つの階級のなかで、その比丘が、阿羅漢として、煩悩の滅尽者として、〔梵行の〕完成者として、為すべきことを為した者として、〔生の〕重荷を置いた者として、自らの義（目的）に至り得た者として、〔迷いの〕生存に束縛するものの完全なる滅尽者として、正しい了知による解脱者として、〔世に〕有るなら、彼は、それら〔の四つの階級〕のなかの至高の者と告げ知らされます──まさしく、法（正義）によって──法（正義）ならざることによって、ではなく。ヴァーセッタよ、まさに、法（正義）は、この人々において、最勝のものとしてあります──まさしく、そして、所見の法（現世）において、さらに、未来の運命としても。\n\nヴァーセッタよ、あなたたちは、まさに、種々なる生まれの者たちとして、種々なる名の者たちとして、種々なる姓の者たちとして、種々なる家の者たちとして、〔世に〕存し、家から家なきへと出家したのです。『あなたたちは、どのような者たちなのですか』と尋ねられ、〔そのように〕存しているなら、『釈子たる沙門たちとして、〔わたしたちは〕存しています』と明言しなさい。ヴァーセッタよ、また、まさに、すなわち、その者の、如来にたいする信が、固着し、根元から生じ、確立し、堅固で、あるいは、沙門によって、あるいは、婆羅門によって、あるいは、天〔の神〕によって、あるいは、悪魔によって、あるいは、梵〔天〕によって、あるいは、世において、誰であれ、動かしようがないなら、彼にとって、このことは、言葉たるに健全なるものがあります。『世尊の、子として、正嫡として、口から生まれた者として、法（教え）から生じる者として、法（教え）によって化作された者として、法（教え）の相続者として、〔わたしは〕存している』と。それは、何を因とするのですか。ヴァーセッタよ、なぜなら、『法（真理）の身体』とはまた、『梵の身体』とはまた、『法（真理）と成った者』とはまた、『梵と成った者』とはまた、これは、如来の同義語であるからです。",
        "verseLabel": "DN27〈始源の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "DA・初小緣經",
        "scriptureCueAt": "01:44",
        "source": "https://suttacentral.net/dn27/jpn/kansai",
        "quoteId": "DA5",
        "sourceNote": "漢訳DA5全体の平行経。四階級の平等と如来への信の箇所を抜粋しています。漢訳の仏・法・僧への信と聖戒を挙げる文に、完全な逐語対応を与えるものではありません。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『長阿含経』第5経（大正蔵 T01n0001）｜東京大学SAT",
        "originalTaishoId": "T01n0001"
      },
      {
        "scene": "S04",
        "subtitle": 2,
        "at": "01:50",
        "title": "同じ修行の道",
        "lines": [
          "等しく、四向四果という修行の段階に進めるのです。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s04.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "ヴァーセッタよ、まさに、これらの四つの階級のなかで、その比丘が、阿羅漢として、煩悩の滅尽者として、〔梵行の〕完成者として、為すべきことを為した者として、〔生の〕重荷を置いた者として、自らの義（目的）に至り得た者として、〔迷いの〕生存に束縛するものの完全なる滅尽者として、正しい了知による解脱者として、〔世に〕有るなら、彼は、それら〔の四つの階級〕のなかの至高の者と告げ知らされます──まさしく、法（正義）によって──法（正義）ならざることによって、ではなく。ヴァーセッタよ、まさに、法（正義）は、この人々において、最勝のものとしてあります──まさしく、そして、所見の法（現世）において、さらに、未来の運命としても。\n\nヴァーセッタよ、あなたたちは、まさに、種々なる生まれの者たちとして、種々なる名の者たちとして、種々なる姓の者たちとして、種々なる家の者たちとして、〔世に〕存し、家から家なきへと出家したのです。『あなたたちは、どのような者たちなのですか』と尋ねられ、〔そのように〕存しているなら、『釈子たる沙門たちとして、〔わたしたちは〕存しています』と明言しなさい。ヴァーセッタよ、また、まさに、すなわち、その者の、如来にたいする信が、固着し、根元から生じ、確立し、堅固で、あるいは、沙門によって、あるいは、婆羅門によって、あるいは、天〔の神〕によって、あるいは、悪魔によって、あるいは、梵〔天〕によって、あるいは、世において、誰であれ、動かしようがないなら、彼にとって、このことは、言葉たるに健全なるものがあります。『世尊の、子として、正嫡として、口から生まれた者として、法（教え）から生じる者として、法（教え）によって化作された者として、法（教え）の相続者として、〔わたしは〕存している』と。それは、何を因とするのですか。ヴァーセッタよ、なぜなら、『法（真理）の身体』とはまた、『梵の身体』とはまた、『法（真理）と成った者』とはまた、『梵と成った者』とはまた、これは、如来の同義語であるからです。",
        "verseLabel": "DN27〈始源の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "DA・初小緣經",
        "scriptureCueAt": "01:44",
        "source": "https://suttacentral.net/dn27/jpn/kansai",
        "quoteId": "DA5",
        "sourceNote": "漢訳DA5全体の平行経。四階級の平等と如来への信の箇所を抜粋しています。漢訳の仏・法・僧への信と聖戒を挙げる文に、完全な逐語対応を与えるものではありません。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『長阿含経』第5経（大正蔵 T01n0001）｜東京大学SAT",
        "originalTaishoId": "T01n0001"
      },
      {
        "scene": "S04",
        "subtitle": 3,
        "at": "01:54",
        "title": "同じ修行の道",
        "lines": [
          "これは、修行の到達を客観的に確かめる目安であるとともに、すべての人を平等とする仏教の考えを、具体的に示しています。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s04.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "ヴァーセッタよ、まさに、これらの四つの階級のなかで、その比丘が、阿羅漢として、煩悩の滅尽者として、〔梵行の〕完成者として、為すべきことを為した者として、〔生の〕重荷を置いた者として、自らの義（目的）に至り得た者として、〔迷いの〕生存に束縛するものの完全なる滅尽者として、正しい了知による解脱者として、〔世に〕有るなら、彼は、それら〔の四つの階級〕のなかの至高の者と告げ知らされます──まさしく、法（正義）によって──法（正義）ならざることによって、ではなく。ヴァーセッタよ、まさに、法（正義）は、この人々において、最勝のものとしてあります──まさしく、そして、所見の法（現世）において、さらに、未来の運命としても。\n\nヴァーセッタよ、あなたたちは、まさに、種々なる生まれの者たちとして、種々なる名の者たちとして、種々なる姓の者たちとして、種々なる家の者たちとして、〔世に〕存し、家から家なきへと出家したのです。『あなたたちは、どのような者たちなのですか』と尋ねられ、〔そのように〕存しているなら、『釈子たる沙門たちとして、〔わたしたちは〕存しています』と明言しなさい。ヴァーセッタよ、また、まさに、すなわち、その者の、如来にたいする信が、固着し、根元から生じ、確立し、堅固で、あるいは、沙門によって、あるいは、婆羅門によって、あるいは、天〔の神〕によって、あるいは、悪魔によって、あるいは、梵〔天〕によって、あるいは、世において、誰であれ、動かしようがないなら、彼にとって、このことは、言葉たるに健全なるものがあります。『世尊の、子として、正嫡として、口から生まれた者として、法（教え）から生じる者として、法（教え）によって化作された者として、法（教え）の相続者として、〔わたしは〕存している』と。それは、何を因とするのですか。ヴァーセッタよ、なぜなら、『法（真理）の身体』とはまた、『梵の身体』とはまた、『法（真理）と成った者』とはまた、『梵と成った者』とはまた、これは、如来の同義語であるからです。",
        "verseLabel": "DN27〈始源の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "DA・初小緣經",
        "scriptureCueAt": "01:44",
        "source": "https://suttacentral.net/dn27/jpn/kansai",
        "quoteId": "DA5",
        "sourceNote": "漢訳DA5全体の平行経。四階級の平等と如来への信の箇所を抜粋しています。漢訳の仏・法・僧への信と聖戒を挙げる文に、完全な逐語対応を与えるものではありません。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『長阿含経』第5経（大正蔵 T01n0001）｜東京大学SAT",
        "originalTaishoId": "T01n0001"
      },
      {
        "scene": "S04",
        "subtitle": 4,
        "at": "02:02",
        "title": "同じ修行の道",
        "lines": [
          "本当の尊さは、血筋ではなく、内なる心の清らかさから生まれるからです。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s04.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "ヴァーセッタよ、まさに、これらの四つの階級のなかで、その比丘が、阿羅漢として、煩悩の滅尽者として、〔梵行の〕完成者として、為すべきことを為した者として、〔生の〕重荷を置いた者として、自らの義（目的）に至り得た者として、〔迷いの〕生存に束縛するものの完全なる滅尽者として、正しい了知による解脱者として、〔世に〕有るなら、彼は、それら〔の四つの階級〕のなかの至高の者と告げ知らされます──まさしく、法（正義）によって──法（正義）ならざることによって、ではなく。ヴァーセッタよ、まさに、法（正義）は、この人々において、最勝のものとしてあります──まさしく、そして、所見の法（現世）において、さらに、未来の運命としても。\n\nヴァーセッタよ、あなたたちは、まさに、種々なる生まれの者たちとして、種々なる名の者たちとして、種々なる姓の者たちとして、種々なる家の者たちとして、〔世に〕存し、家から家なきへと出家したのです。『あなたたちは、どのような者たちなのですか』と尋ねられ、〔そのように〕存しているなら、『釈子たる沙門たちとして、〔わたしたちは〕存しています』と明言しなさい。ヴァーセッタよ、また、まさに、すなわち、その者の、如来にたいする信が、固着し、根元から生じ、確立し、堅固で、あるいは、沙門によって、あるいは、婆羅門によって、あるいは、天〔の神〕によって、あるいは、悪魔によって、あるいは、梵〔天〕によって、あるいは、世において、誰であれ、動かしようがないなら、彼にとって、このことは、言葉たるに健全なるものがあります。『世尊の、子として、正嫡として、口から生まれた者として、法（教え）から生じる者として、法（教え）によって化作された者として、法（教え）の相続者として、〔わたしは〕存している』と。それは、何を因とするのですか。ヴァーセッタよ、なぜなら、『法（真理）の身体』とはまた、『梵の身体』とはまた、『法（真理）と成った者』とはまた、『梵と成った者』とはまた、これは、如来の同義語であるからです。",
        "verseLabel": "DN27〈始源の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "DA・初小緣經",
        "scriptureCueAt": "01:44",
        "source": "https://suttacentral.net/dn27/jpn/kansai",
        "quoteId": "DA5",
        "sourceNote": "漢訳DA5全体の平行経。四階級の平等と如来への信の箇所を抜粋しています。漢訳の仏・法・僧への信と聖戒を挙げる文に、完全な逐語対応を与えるものではありません。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『長阿含経』第5経（大正蔵 T01n0001）｜東京大学SAT",
        "originalTaishoId": "T01n0001"
      },
      {
        "scene": "S05",
        "subtitle": 1,
        "at": "02:06",
        "title": "柱を巡る凡夫",
        "lines": [
          "凡夫は、「渇愛」という綱によって、"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s05.webp",
        "dimensions": [
          1375,
          768
        ],
        "verse": "比丘たちよ、それは、たとえば、また、革紐によって結縛された犬が、堅固な、あるいは、杭に、あるいは、柱に、連結されたなら、まさしく、その、あるいは、杭〔の周囲〕を、あるいは、柱〔の周囲〕を、遍く随走し、遍く随転するようなものです。比丘たちよ、まさしく、このように、まさに、無聞の凡夫は、聖者たちと会見しない者であり……略……正なる人士たちの法（教え）において教導されず、形態を、自己〔の観点〕から等しく随観し……略……。感受〔作用〕を、自己〔の観点〕から等しく随観し……。表象〔作用〕を、自己〔の観点〕から等しく随観し……。諸々の形成〔作用〕を、自己〔の観点〕から等しく随観し……。識知〔作用〕を、自己〔の観点〕から等しく随観し、あるいは、識知〔作用〕あるものを、自己と〔等しく随観し〕、あるいは、自己のうちに、識知〔作用〕を〔等しく随観し〕、あるいは、識知〔作用〕のうちに、自己を〔等しく随観します〕。彼は、まさしく、形態に、遍く随走し、遍く随転し、まさしく、感受〔作用〕に……略……まさしく、表象〔作用〕に……まさしく、諸々の形成〔作用〕に……まさしく、識知〔作用〕に、遍く随走し、遍く随転します。彼は、形態に、遍く随走しながら、遍く随転しながら、感受〔作用〕に……略……表象〔作用〕に……諸々の形成〔作用〕に……識知〔作用〕に、遍く随走しながら、遍く随転しながら、形態から完全に解き放たれず、感受〔作用〕から完全に解き放たれず、表象〔作用〕から完全に解き放たれず、諸々の形成〔作用〕から完全に解き放たれず、識知〔作用〕から完全に解き放たれず、生から、老から、死から、諸々の憂いから、諸々の嘆きから、諸々の苦痛から、諸々の失意から、諸々の葛藤から、完全に解き放たれません。『〔彼は〕苦しみから完全に解き放たれない』と、〔わたしは〕説きます。",
        "verseLabel": "SN22.99〈革紐の結縛の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "SA266",
        "scriptureCueAt": "02:06",
        "source": "https://suttacentral.net/sn22.99/jpn/kansai",
        "quoteId": "SA266",
        "sourceNote": "漢訳SA266全体の平行経。犬と五蘊の譬えを原文のまま引用しています。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『雑阿含経』第266経（大正蔵 T02n0099）｜東京大学SAT",
        "originalTaishoId": "T02n0099"
      },
      {
        "scene": "S05",
        "subtitle": 2,
        "at": "02:12",
        "title": "柱を巡る凡夫",
        "lines": [
          "私たちの心身を表す「五取蘊」という柱に、しっかりつながれた犬のようなものです。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s05.webp",
        "dimensions": [
          1375,
          768
        ],
        "verse": "比丘たちよ、それは、たとえば、また、革紐によって結縛された犬が、堅固な、あるいは、杭に、あるいは、柱に、連結されたなら、まさしく、その、あるいは、杭〔の周囲〕を、あるいは、柱〔の周囲〕を、遍く随走し、遍く随転するようなものです。比丘たちよ、まさしく、このように、まさに、無聞の凡夫は、聖者たちと会見しない者であり……略……正なる人士たちの法（教え）において教導されず、形態を、自己〔の観点〕から等しく随観し……略……。感受〔作用〕を、自己〔の観点〕から等しく随観し……。表象〔作用〕を、自己〔の観点〕から等しく随観し……。諸々の形成〔作用〕を、自己〔の観点〕から等しく随観し……。識知〔作用〕を、自己〔の観点〕から等しく随観し、あるいは、識知〔作用〕あるものを、自己と〔等しく随観し〕、あるいは、自己のうちに、識知〔作用〕を〔等しく随観し〕、あるいは、識知〔作用〕のうちに、自己を〔等しく随観します〕。彼は、まさしく、形態に、遍く随走し、遍く随転し、まさしく、感受〔作用〕に……略……まさしく、表象〔作用〕に……まさしく、諸々の形成〔作用〕に……まさしく、識知〔作用〕に、遍く随走し、遍く随転します。彼は、形態に、遍く随走しながら、遍く随転しながら、感受〔作用〕に……略……表象〔作用〕に……諸々の形成〔作用〕に……識知〔作用〕に、遍く随走しながら、遍く随転しながら、形態から完全に解き放たれず、感受〔作用〕から完全に解き放たれず、表象〔作用〕から完全に解き放たれず、諸々の形成〔作用〕から完全に解き放たれず、識知〔作用〕から完全に解き放たれず、生から、老から、死から、諸々の憂いから、諸々の嘆きから、諸々の苦痛から、諸々の失意から、諸々の葛藤から、完全に解き放たれません。『〔彼は〕苦しみから完全に解き放たれない』と、〔わたしは〕説きます。",
        "verseLabel": "SN22.99〈革紐の結縛の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "SA266",
        "scriptureCueAt": "02:06",
        "source": "https://suttacentral.net/sn22.99/jpn/kansai",
        "quoteId": "SA266",
        "sourceNote": "漢訳SA266全体の平行経。犬と五蘊の譬えを原文のまま引用しています。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『雑阿含経』第266経（大正蔵 T02n0099）｜東京大学SAT",
        "originalTaishoId": "T02n0099"
      },
      {
        "scene": "S05",
        "subtitle": 3,
        "at": "02:16",
        "title": "柱を巡る凡夫",
        "lines": [
          "どれほど懸命に走っても、ただぐるぐる回り、生死の流れの中を巡り続けます。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s05.webp",
        "dimensions": [
          1375,
          768
        ],
        "verse": "比丘たちよ、それは、たとえば、また、革紐によって結縛された犬が、堅固な、あるいは、杭に、あるいは、柱に、連結されたなら、まさしく、その、あるいは、杭〔の周囲〕を、あるいは、柱〔の周囲〕を、遍く随走し、遍く随転するようなものです。比丘たちよ、まさしく、このように、まさに、無聞の凡夫は、聖者たちと会見しない者であり……略……正なる人士たちの法（教え）において教導されず、形態を、自己〔の観点〕から等しく随観し……略……。感受〔作用〕を、自己〔の観点〕から等しく随観し……。表象〔作用〕を、自己〔の観点〕から等しく随観し……。諸々の形成〔作用〕を、自己〔の観点〕から等しく随観し……。識知〔作用〕を、自己〔の観点〕から等しく随観し、あるいは、識知〔作用〕あるものを、自己と〔等しく随観し〕、あるいは、自己のうちに、識知〔作用〕を〔等しく随観し〕、あるいは、識知〔作用〕のうちに、自己を〔等しく随観します〕。彼は、まさしく、形態に、遍く随走し、遍く随転し、まさしく、感受〔作用〕に……略……まさしく、表象〔作用〕に……まさしく、諸々の形成〔作用〕に……まさしく、識知〔作用〕に、遍く随走し、遍く随転します。彼は、形態に、遍く随走しながら、遍く随転しながら、感受〔作用〕に……略……表象〔作用〕に……諸々の形成〔作用〕に……識知〔作用〕に、遍く随走しながら、遍く随転しながら、形態から完全に解き放たれず、感受〔作用〕から完全に解き放たれず、表象〔作用〕から完全に解き放たれず、諸々の形成〔作用〕から完全に解き放たれず、識知〔作用〕から完全に解き放たれず、生から、老から、死から、諸々の憂いから、諸々の嘆きから、諸々の苦痛から、諸々の失意から、諸々の葛藤から、完全に解き放たれません。『〔彼は〕苦しみから完全に解き放たれない』と、〔わたしは〕説きます。",
        "verseLabel": "SN22.99〈革紐の結縛の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "SA266",
        "scriptureCueAt": "02:06",
        "source": "https://suttacentral.net/sn22.99/jpn/kansai",
        "quoteId": "SA266",
        "sourceNote": "漢訳SA266全体の平行経。犬と五蘊の譬えを原文のまま引用しています。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『雑阿含経』第266経（大正蔵 T02n0099）｜東京大学SAT",
        "originalTaishoId": "T02n0099"
      },
      {
        "scene": "S06",
        "subtitle": 1,
        "at": "02:22",
        "title": "初果・預流",
        "lines": [
          "解脱の第一の関門は、初果の「須陀洹」、すなわち預流果です。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s06.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、では、どのように、人は、〔心の〕動揺なき沙門と成るのですか。比丘たちよ、ここに、比丘が、三つの束縛するもの（三結：有身見・疑・戒禁取）の完全なる滅尽あることから、預流たる者と成り、堕所の法（性質）なき者と〔成り〕、決定の者と〔成り〕、正覚を行き着く所とする者と〔成ります〕。比丘たちよ、このように、まさに、人は、〔心の〕動揺なき沙門と成ります。",
        "verseLabel": "AN4.88〈束縛するものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "EA・黃藍花沙門",
        "scriptureCueAt": "02:22",
        "source": "https://suttacentral.net/an4.88/jpn/kansai",
        "quoteId": "EA-FIRST",
        "sourceNote": "漢訳EA28.7とAN4.88は全体の平行経ですが、四種の名と花の譬えは一致しません。以下のAN4.88の名称と内容は原文のままです。絵本の黄藍花・邠陀利花の成長と枯れる譬えは漢訳に基づきます。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『増一阿含経』第28品第7経（大正蔵 T02n0125）｜東京大学SAT",
        "originalTaishoId": "T02n0125"
      },
      {
        "scene": "S06",
        "subtitle": 2,
        "at": "02:26",
        "title": "初果・預流",
        "lines": [
          "ここで、修行者は最初の三つの結を断ちます。変わらない自己があると思う「有身見」を破り、"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s06.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、では、どのように、人は、〔心の〕動揺なき沙門と成るのですか。比丘たちよ、ここに、比丘が、三つの束縛するもの（三結：有身見・疑・戒禁取）の完全なる滅尽あることから、預流たる者と成り、堕所の法（性質）なき者と〔成り〕、決定の者と〔成り〕、正覚を行き着く所とする者と〔成ります〕。比丘たちよ、このように、まさに、人は、〔心の〕動揺なき沙門と成ります。",
        "verseLabel": "AN4.88〈束縛するものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "EA・黃藍花沙門",
        "scriptureCueAt": "02:22",
        "source": "https://suttacentral.net/an4.88/jpn/kansai",
        "quoteId": "EA-FIRST",
        "sourceNote": "漢訳EA28.7とAN4.88は全体の平行経ですが、四種の名と花の譬えは一致しません。以下のAN4.88の名称と内容は原文のままです。絵本の黄藍花・邠陀利花の成長と枯れる譬えは漢訳に基づきます。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『増一阿含経』第28品第7経（大正蔵 T02n0125）｜東京大学SAT",
        "originalTaishoId": "T02n0125"
      },
      {
        "scene": "S06",
        "subtitle": 3,
        "at": "02:34",
        "title": "初果・預流",
        "lines": [
          "儀式を盲信する「戒禁取」を離れ、真理への「疑い」を断ちます。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s06.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、では、どのように、人は、〔心の〕動揺なき沙門と成るのですか。比丘たちよ、ここに、比丘が、三つの束縛するもの（三結：有身見・疑・戒禁取）の完全なる滅尽あることから、預流たる者と成り、堕所の法（性質）なき者と〔成り〕、決定の者と〔成り〕、正覚を行き着く所とする者と〔成ります〕。比丘たちよ、このように、まさに、人は、〔心の〕動揺なき沙門と成ります。",
        "verseLabel": "AN4.88〈束縛するものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "EA・黃藍花沙門",
        "scriptureCueAt": "02:22",
        "source": "https://suttacentral.net/an4.88/jpn/kansai",
        "quoteId": "EA-FIRST",
        "sourceNote": "漢訳EA28.7とAN4.88は全体の平行経ですが、四種の名と花の譬えは一致しません。以下のAN4.88の名称と内容は原文のままです。絵本の黄藍花・邠陀利花の成長と枯れる譬えは漢訳に基づきます。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『増一阿含経』第28品第7経（大正蔵 T02n0125）｜東京大学SAT",
        "originalTaishoId": "T02n0125"
      },
      {
        "scene": "S06",
        "subtitle": 4,
        "at": "02:38",
        "title": "初果・預流",
        "lines": [
          "柱につながれた犬の綱を、智慧の剣がついに断ち、もう、やみくもに回らなくなるようなものです。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s06.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、では、どのように、人は、〔心の〕動揺なき沙門と成るのですか。比丘たちよ、ここに、比丘が、三つの束縛するもの（三結：有身見・疑・戒禁取）の完全なる滅尽あることから、預流たる者と成り、堕所の法（性質）なき者と〔成り〕、決定の者と〔成り〕、正覚を行き着く所とする者と〔成ります〕。比丘たちよ、このように、まさに、人は、〔心の〕動揺なき沙門と成ります。",
        "verseLabel": "AN4.88〈束縛するものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "EA・黃藍花沙門",
        "scriptureCueAt": "02:22",
        "source": "https://suttacentral.net/an4.88/jpn/kansai",
        "quoteId": "EA-FIRST",
        "sourceNote": "漢訳EA28.7とAN4.88は全体の平行経ですが、四種の名と花の譬えは一致しません。以下のAN4.88の名称と内容は原文のままです。絵本の黄藍花・邠陀利花の成長と枯れる譬えは漢訳に基づきます。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『増一阿含経』第28品第7経（大正蔵 T02n0125）｜東京大学SAT",
        "originalTaishoId": "T02n0125"
      },
      {
        "scene": "S06",
        "subtitle": 5,
        "at": "02:46",
        "title": "初果・預流",
        "lines": [
          "仏陀は、初果の聖者を「黄藍花」にたとえています。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s06.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、では、どのように、人は、〔心の〕動揺なき沙門と成るのですか。比丘たちよ、ここに、比丘が、三つの束縛するもの（三結：有身見・疑・戒禁取）の完全なる滅尽あることから、預流たる者と成り、堕所の法（性質）なき者と〔成り〕、決定の者と〔成り〕、正覚を行き着く所とする者と〔成ります〕。比丘たちよ、このように、まさに、人は、〔心の〕動揺なき沙門と成ります。",
        "verseLabel": "AN4.88〈束縛するものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "EA・黃藍花沙門",
        "scriptureCueAt": "02:22",
        "source": "https://suttacentral.net/an4.88/jpn/kansai",
        "quoteId": "EA-FIRST",
        "sourceNote": "漢訳EA28.7とAN4.88は全体の平行経ですが、四種の名と花の譬えは一致しません。以下のAN4.88の名称と内容は原文のままです。絵本の黄藍花・邠陀利花の成長と枯れる譬えは漢訳に基づきます。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『増一阿含経』第28品第7経（大正蔵 T02n0125）｜東京大学SAT",
        "originalTaishoId": "T02n0125"
      },
      {
        "scene": "S06",
        "subtitle": 6,
        "at": "02:50",
        "title": "初果・預流",
        "lines": [
          "朝に摘まれても、夕方には、なお成長していく花です。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s06.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、では、どのように、人は、〔心の〕動揺なき沙門と成るのですか。比丘たちよ、ここに、比丘が、三つの束縛するもの（三結：有身見・疑・戒禁取）の完全なる滅尽あることから、預流たる者と成り、堕所の法（性質）なき者と〔成り〕、決定の者と〔成り〕、正覚を行き着く所とする者と〔成ります〕。比丘たちよ、このように、まさに、人は、〔心の〕動揺なき沙門と成ります。",
        "verseLabel": "AN4.88〈束縛するものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "EA・黃藍花沙門",
        "scriptureCueAt": "02:22",
        "source": "https://suttacentral.net/an4.88/jpn/kansai",
        "quoteId": "EA-FIRST",
        "sourceNote": "漢訳EA28.7とAN4.88は全体の平行経ですが、四種の名と花の譬えは一致しません。以下のAN4.88の名称と内容は原文のままです。絵本の黄藍花・邠陀利花の成長と枯れる譬えは漢訳に基づきます。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『増一阿含経』第28品第7経（大正蔵 T02n0125）｜東京大学SAT",
        "originalTaishoId": "T02n0125"
      },
      {
        "scene": "S06",
        "subtitle": 7,
        "at": "02:56",
        "title": "初果・預流",
        "lines": [
          "これは、その道心が揺るがず、絶えず育つことを表します。解脱の流れに入り、三悪道に堕ちることは、もうありません。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s06.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、では、どのように、人は、〔心の〕動揺なき沙門と成るのですか。比丘たちよ、ここに、比丘が、三つの束縛するもの（三結：有身見・疑・戒禁取）の完全なる滅尽あることから、預流たる者と成り、堕所の法（性質）なき者と〔成り〕、決定の者と〔成り〕、正覚を行き着く所とする者と〔成ります〕。比丘たちよ、このように、まさに、人は、〔心の〕動揺なき沙門と成ります。",
        "verseLabel": "AN4.88〈束縛するものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "EA・黃藍花沙門",
        "scriptureCueAt": "02:22",
        "source": "https://suttacentral.net/an4.88/jpn/kansai",
        "quoteId": "EA-FIRST",
        "sourceNote": "漢訳EA28.7とAN4.88は全体の平行経ですが、四種の名と花の譬えは一致しません。以下のAN4.88の名称と内容は原文のままです。絵本の黄藍花・邠陀利花の成長と枯れる譬えは漢訳に基づきます。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『増一阿含経』第28品第7経（大正蔵 T02n0125）｜東京大学SAT",
        "originalTaishoId": "T02n0125"
      },
      {
        "scene": "S06",
        "subtitle": 8,
        "at": "03:02",
        "title": "初果・預流",
        "lines": [
          "天と人の世界に生まれることが、どれほど長くても七回以内に、必ず苦の終わりに至り、涅槃を実現します。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s06.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、では、どのように、人は、〔心の〕動揺なき沙門と成るのですか。比丘たちよ、ここに、比丘が、三つの束縛するもの（三結：有身見・疑・戒禁取）の完全なる滅尽あることから、預流たる者と成り、堕所の法（性質）なき者と〔成り〕、決定の者と〔成り〕、正覚を行き着く所とする者と〔成ります〕。比丘たちよ、このように、まさに、人は、〔心の〕動揺なき沙門と成ります。",
        "verseLabel": "AN4.88〈束縛するものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "EA・黃藍花沙門",
        "scriptureCueAt": "02:22",
        "source": "https://suttacentral.net/an4.88/jpn/kansai",
        "quoteId": "EA-FIRST",
        "sourceNote": "漢訳EA28.7とAN4.88は全体の平行経ですが、四種の名と花の譬えは一致しません。以下のAN4.88の名称と内容は原文のままです。絵本の黄藍花・邠陀利花の成長と枯れる譬えは漢訳に基づきます。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『増一阿含経』第28品第7経（大正蔵 T02n0125）｜東京大学SAT",
        "originalTaishoId": "T02n0125"
      },
      {
        "scene": "S07",
        "subtitle": 1,
        "at": "03:10",
        "title": "欲望と怒り",
        "lines": [
          "凡夫の心は、二つの強い力によって、よく乱されます。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s07.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "婆羅門よ、それは、たとえば、また、あるいは、染料が、あるいは、鬱金が、あるいは、青色〔の染料〕が、あるいは、緋色〔の染料〕が、混ざっている水鉢があり、そこにおいて、人が、眼によって、自らの顔の形相を注視しているなら、事実のとおりに覚知しないであろうし見ないであろうように、",
        "verseLabel": "AN5.193〈サンガーラヴァ婆羅門の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "SN46.55 欲貪／染色水",
        "scriptureCueAt": "03:10",
        "source": "https://suttacentral.net/an5.193/jpn/kansai",
        "quoteId": "SN46.55-DYE",
        "sourceNote": "SN46.55の関西訳は公式日本語データに収録されていません。公式に全体の平行経とされるAN5.193の、水鉢の譬えの関西訳を引用しています。SN46.55の日本語訳と偽って表示していません。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳原典｜東京大学SAT大正新脩大蔵経"
      },
      {
        "scene": "S07",
        "subtitle": 2,
        "at": "03:14",
        "title": "欲望と怒り",
        "lines": [
          "一つめは「欲望」。澄んだ水に、鮮やかな染料を混ぜるようなものです。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s07.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "婆羅門よ、それは、たとえば、また、あるいは、染料が、あるいは、鬱金が、あるいは、青色〔の染料〕が、あるいは、緋色〔の染料〕が、混ざっている水鉢があり、そこにおいて、人が、眼によって、自らの顔の形相を注視しているなら、事実のとおりに覚知しないであろうし見ないであろうように、",
        "verseLabel": "AN5.193〈サンガーラヴァ婆羅門の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "SN46.55 欲貪／染色水",
        "scriptureCueAt": "03:10",
        "source": "https://suttacentral.net/an5.193/jpn/kansai",
        "quoteId": "SN46.55-DYE",
        "sourceNote": "SN46.55の関西訳は公式日本語データに収録されていません。公式に全体の平行経とされるAN5.193の、水鉢の譬えの関西訳を引用しています。SN46.55の日本語訳と偽って表示していません。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳原典｜東京大学SAT大正新脩大蔵経"
      },
      {
        "scene": "S07",
        "subtitle": 3,
        "at": "03:20",
        "title": "欲望と怒り",
        "lines": [
          "貪る思いは、色とりどりで、魅力的に見えても、"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s07.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "婆羅門よ、それは、たとえば、また、あるいは、染料が、あるいは、鬱金が、あるいは、青色〔の染料〕が、あるいは、緋色〔の染料〕が、混ざっている水鉢があり、そこにおいて、人が、眼によって、自らの顔の形相を注視しているなら、事実のとおりに覚知しないであろうし見ないであろうように、",
        "verseLabel": "AN5.193〈サンガーラヴァ婆羅門の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "SN46.55 欲貪／染色水",
        "scriptureCueAt": "03:10",
        "source": "https://suttacentral.net/an5.193/jpn/kansai",
        "quoteId": "SN46.55-DYE",
        "sourceNote": "SN46.55の関西訳は公式日本語データに収録されていません。公式に全体の平行経とされるAN5.193の、水鉢の譬えの関西訳を引用しています。SN46.55の日本語訳と偽って表示していません。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳原典｜東京大学SAT大正新脩大蔵経"
      },
      {
        "scene": "S07",
        "subtitle": 4,
        "at": "03:24",
        "title": "欲望と怒り",
        "lines": [
          "心の透明さを失わせ、本当の姿を見る目を曇らせます。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s07.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "婆羅門よ、それは、たとえば、また、あるいは、染料が、あるいは、鬱金が、あるいは、青色〔の染料〕が、あるいは、緋色〔の染料〕が、混ざっている水鉢があり、そこにおいて、人が、眼によって、自らの顔の形相を注視しているなら、事実のとおりに覚知しないであろうし見ないであろうように、",
        "verseLabel": "AN5.193〈サンガーラヴァ婆羅門の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "SN46.55 欲貪／染色水",
        "scriptureCueAt": "03:10",
        "source": "https://suttacentral.net/an5.193/jpn/kansai",
        "quoteId": "SN46.55-DYE",
        "sourceNote": "SN46.55の関西訳は公式日本語データに収録されていません。公式に全体の平行経とされるAN5.193の、水鉢の譬えの関西訳を引用しています。SN46.55の日本語訳と偽って表示していません。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳原典｜東京大学SAT大正新脩大蔵経"
      },
      {
        "scene": "S07",
        "subtitle": 5,
        "at": "03:30",
        "title": "欲望と怒り",
        "lines": [
          "二つめは「怒り」。水鉢の下で、激しく燃える火のようなものです。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s07.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "婆羅門よ、それは、たとえば、また、火によって熱せられ、沸騰し泡立った水鉢があり、そこにおいて、人が、眼によって、自らの顔の形相を注視しているなら、事実のとおりに覚知しないであろうし見ないであろうように、",
        "verseLabel": "AN5.193〈サンガーラヴァ婆羅門の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "SN46.55 瞋恚／沸水",
        "scriptureCueAt": "03:30",
        "source": "https://suttacentral.net/an5.193/jpn/kansai",
        "quoteId": "SN46.55-BOILING",
        "sourceNote": "SN46.55の関西訳は公式日本語データに収録されていません。公式に全体の平行経とされるAN5.193の、水鉢の譬えの関西訳を引用しています。SN46.55の日本語訳と偽って表示していません。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳原典｜東京大学SAT大正新脩大蔵経"
      },
      {
        "scene": "S07",
        "subtitle": 6,
        "at": "03:36",
        "title": "欲望と怒り",
        "lines": [
          "怒っていると、心は熱湯のように沸き立ち、泡立ち、落ち着いて事実を見ることができません。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s07.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "婆羅門よ、それは、たとえば、また、火によって熱せられ、沸騰し泡立った水鉢があり、そこにおいて、人が、眼によって、自らの顔の形相を注視しているなら、事実のとおりに覚知しないであろうし見ないであろうように、",
        "verseLabel": "AN5.193〈サンガーラヴァ婆羅門の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "SN46.55 瞋恚／沸水",
        "scriptureCueAt": "03:30",
        "source": "https://suttacentral.net/an5.193/jpn/kansai",
        "quoteId": "SN46.55-BOILING",
        "sourceNote": "SN46.55の関西訳は公式日本語データに収録されていません。公式に全体の平行経とされるAN5.193の、水鉢の譬えの関西訳を引用しています。SN46.55の日本語訳と偽って表示していません。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳原典｜東京大学SAT大正新脩大蔵経"
      },
      {
        "scene": "S08",
        "subtitle": 1,
        "at": "03:44",
        "title": "二果・一来",
        "lines": [
          "第二の関門は、二果の「斯陀含」、すなわち一来果です。最初の三結を断つだけでなく、"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s08.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、では、どのように、人は、白蓮たる沙門と成るのですか。比丘たちよ、ここに、比丘が、三つの束縛するものの完全なる滅尽あることから、貪欲と憤怒と迷妄の希薄なることから、一来たる者と成り、一度だけ、この世に帰り来て、苦しみの終極を為します。比丘たちよ、このように、まさに、人は、白蓮たる沙門と成ります。",
        "verseLabel": "AN4.88〈束縛するものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "EA・邠陀利花沙門",
        "scriptureCueAt": "03:44",
        "source": "https://suttacentral.net/an4.88/jpn/kansai",
        "quoteId": "EA-SECOND",
        "sourceNote": "漢訳EA28.7とAN4.88は全体の平行経ですが、四種の名と花の譬えは一致しません。以下のAN4.88の名称と内容は原文のままです。絵本の黄藍花・邠陀利花の成長と枯れる譬えは漢訳に基づきます。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『増一阿含経』第28品第7経（大正蔵 T02n0125）｜東京大学SAT",
        "originalTaishoId": "T02n0125"
      },
      {
        "scene": "S08",
        "subtitle": 2,
        "at": "03:50",
        "title": "二果・一来",
        "lines": [
          "欲望と怒りという二つの力を、大きく弱めています。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s08.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、では、どのように、人は、白蓮たる沙門と成るのですか。比丘たちよ、ここに、比丘が、三つの束縛するものの完全なる滅尽あることから、貪欲と憤怒と迷妄の希薄なることから、一来たる者と成り、一度だけ、この世に帰り来て、苦しみの終極を為します。比丘たちよ、このように、まさに、人は、白蓮たる沙門と成ります。",
        "verseLabel": "AN4.88〈束縛するものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "EA・邠陀利花沙門",
        "scriptureCueAt": "03:44",
        "source": "https://suttacentral.net/an4.88/jpn/kansai",
        "quoteId": "EA-SECOND",
        "sourceNote": "漢訳EA28.7とAN4.88は全体の平行経ですが、四種の名と花の譬えは一致しません。以下のAN4.88の名称と内容は原文のままです。絵本の黄藍花・邠陀利花の成長と枯れる譬えは漢訳に基づきます。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『増一阿含経』第28品第7経（大正蔵 T02n0125）｜東京大学SAT",
        "originalTaishoId": "T02n0125"
      },
      {
        "scene": "S08",
        "subtitle": 3,
        "at": "03:56",
        "title": "二果・一来",
        "lines": [
          "凡夫の感情が、沸き立つ濁り水のようだとすれば、二果の聖者は、下から燃やしていた火を取り除いたようなものです。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s08.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、では、どのように、人は、白蓮たる沙門と成るのですか。比丘たちよ、ここに、比丘が、三つの束縛するものの完全なる滅尽あることから、貪欲と憤怒と迷妄の希薄なることから、一来たる者と成り、一度だけ、この世に帰り来て、苦しみの終極を為します。比丘たちよ、このように、まさに、人は、白蓮たる沙門と成ります。",
        "verseLabel": "AN4.88〈束縛するものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "EA・邠陀利花沙門",
        "scriptureCueAt": "03:44",
        "source": "https://suttacentral.net/an4.88/jpn/kansai",
        "quoteId": "EA-SECOND",
        "sourceNote": "漢訳EA28.7とAN4.88は全体の平行経ですが、四種の名と花の譬えは一致しません。以下のAN4.88の名称と内容は原文のままです。絵本の黄藍花・邠陀利花の成長と枯れる譬えは漢訳に基づきます。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『増一阿含経』第28品第7経（大正蔵 T02n0125）｜東京大学SAT",
        "originalTaishoId": "T02n0125"
      },
      {
        "scene": "S08",
        "subtitle": 4,
        "at": "04:02",
        "title": "二果・一来",
        "lines": [
          "ときどき感情のさざ波が立っても、ぬるい水のように、ほどなく静まり、冷めていきます。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s08.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、では、どのように、人は、白蓮たる沙門と成るのですか。比丘たちよ、ここに、比丘が、三つの束縛するものの完全なる滅尽あることから、貪欲と憤怒と迷妄の希薄なることから、一来たる者と成り、一度だけ、この世に帰り来て、苦しみの終極を為します。比丘たちよ、このように、まさに、人は、白蓮たる沙門と成ります。",
        "verseLabel": "AN4.88〈束縛するものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "EA・邠陀利花沙門",
        "scriptureCueAt": "03:44",
        "source": "https://suttacentral.net/an4.88/jpn/kansai",
        "quoteId": "EA-SECOND",
        "sourceNote": "漢訳EA28.7とAN4.88は全体の平行経ですが、四種の名と花の譬えは一致しません。以下のAN4.88の名称と内容は原文のままです。絵本の黄藍花・邠陀利花の成長と枯れる譬えは漢訳に基づきます。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『増一阿含経』第28品第7経（大正蔵 T02n0125）｜東京大学SAT",
        "originalTaishoId": "T02n0125"
      },
      {
        "scene": "S08",
        "subtitle": 5,
        "at": "04:10",
        "title": "二果・一来",
        "lines": [
          "仏陀は、二果の聖者を「邠陀利花」にたとえます。朝に花を開き、夕方にはしぼむ花です。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s08.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、では、どのように、人は、白蓮たる沙門と成るのですか。比丘たちよ、ここに、比丘が、三つの束縛するものの完全なる滅尽あることから、貪欲と憤怒と迷妄の希薄なることから、一来たる者と成り、一度だけ、この世に帰り来て、苦しみの終極を為します。比丘たちよ、このように、まさに、人は、白蓮たる沙門と成ります。",
        "verseLabel": "AN4.88〈束縛するものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "EA・邠陀利花沙門",
        "scriptureCueAt": "03:44",
        "source": "https://suttacentral.net/an4.88/jpn/kansai",
        "quoteId": "EA-SECOND",
        "sourceNote": "漢訳EA28.7とAN4.88は全体の平行経ですが、四種の名と花の譬えは一致しません。以下のAN4.88の名称と内容は原文のままです。絵本の黄藍花・邠陀利花の成長と枯れる譬えは漢訳に基づきます。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『増一阿含経』第28品第7経（大正蔵 T02n0125）｜東京大学SAT",
        "originalTaishoId": "T02n0125"
      },
      {
        "scene": "S08",
        "subtitle": 6,
        "at": "04:16",
        "title": "二果・一来",
        "lines": [
          "輪廻の中で苦しむ日々が、もう、とても短いことを表しています。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s08.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、では、どのように、人は、白蓮たる沙門と成るのですか。比丘たちよ、ここに、比丘が、三つの束縛するものの完全なる滅尽あることから、貪欲と憤怒と迷妄の希薄なることから、一来たる者と成り、一度だけ、この世に帰り来て、苦しみの終極を為します。比丘たちよ、このように、まさに、人は、白蓮たる沙門と成ります。",
        "verseLabel": "AN4.88〈束縛するものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "EA・邠陀利花沙門",
        "scriptureCueAt": "03:44",
        "source": "https://suttacentral.net/an4.88/jpn/kansai",
        "quoteId": "EA-SECOND",
        "sourceNote": "漢訳EA28.7とAN4.88は全体の平行経ですが、四種の名と花の譬えは一致しません。以下のAN4.88の名称と内容は原文のままです。絵本の黄藍花・邠陀利花の成長と枯れる譬えは漢訳に基づきます。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『増一阿含経』第28品第7経（大正蔵 T02n0125）｜東京大学SAT",
        "originalTaishoId": "T02n0125"
      },
      {
        "scene": "S08",
        "subtitle": 7,
        "at": "04:20",
        "title": "二果・一来",
        "lines": [
          "多くても、天と人の世界へ、あと一度生まれるだけで、解脱の終着点に至ります。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s08.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、では、どのように、人は、白蓮たる沙門と成るのですか。比丘たちよ、ここに、比丘が、三つの束縛するものの完全なる滅尽あることから、貪欲と憤怒と迷妄の希薄なることから、一来たる者と成り、一度だけ、この世に帰り来て、苦しみの終極を為します。比丘たちよ、このように、まさに、人は、白蓮たる沙門と成ります。",
        "verseLabel": "AN4.88〈束縛するものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "EA・邠陀利花沙門",
        "scriptureCueAt": "03:44",
        "source": "https://suttacentral.net/an4.88/jpn/kansai",
        "quoteId": "EA-SECOND",
        "sourceNote": "漢訳EA28.7とAN4.88は全体の平行経ですが、四種の名と花の譬えは一致しません。以下のAN4.88の名称と内容は原文のままです。絵本の黄藍花・邠陀利花の成長と枯れる譬えは漢訳に基づきます。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『増一阿含経』第28品第7経（大正蔵 T02n0125）｜東京大学SAT",
        "originalTaishoId": "T02n0125"
      },
      {
        "scene": "S09",
        "subtitle": 1,
        "at": "04:26",
        "title": "三果・不還",
        "lines": [
          "第三の関門は、三果の「阿那含」、すなわち不還果です。ここで、修行者は大きな高まりを迎えます。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s09.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、では、どのように、比丘は、閂なき者と成るのですか。比丘たちよ、ここに、比丘の、五つの下なる域に束縛するもの（五下分結：人を欲界に束縛する五つの煩悩）が〔すでに〕捨棄され、根が断ち切られ、基盤なきターラ〔樹〕のように作り為され、状態なきものに作り為され、未来に生起なき法（性質）と成ります。比丘たちよ、このように、まさに、比丘は、閂なき者と成ります。",
        "verseLabel": "MN22〈蛇の喩えの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "SA71",
        "scriptureCueAt": "04:26",
        "source": "https://suttacentral.net/mn22/jpn/kansai",
        "quoteId": "SA71",
        "sourceNote": "漢訳SA71全体の平行経はSN22.105です。ここでは五下分結を断つ閂の譬えに対応する関連経MN22を引用しています。MN22をSA71の全訳とはしていません。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『雑阿含経』第71経（大正蔵 T02n0099）｜東京大学SAT",
        "originalTaishoId": "T02n0099",
        "originalChineseText": "云何斷關？謂斷五下分結。",
        "originalChineseLabel": "漢訳『雑阿含経』第71経（大正蔵 T02n0099）｜東京大学SAT｜元の絵本に掲載された引用文"
      },
      {
        "scene": "S09",
        "subtitle": 2,
        "at": "04:34",
        "title": "三果・不還",
        "lines": [
          "欲望と怒りを、すっかり断ち、"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s09.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、では、どのように、比丘は、閂なき者と成るのですか。比丘たちよ、ここに、比丘の、五つの下なる域に束縛するもの（五下分結：人を欲界に束縛する五つの煩悩）が〔すでに〕捨棄され、根が断ち切られ、基盤なきターラ〔樹〕のように作り為され、状態なきものに作り為され、未来に生起なき法（性質）と成ります。比丘たちよ、このように、まさに、比丘は、閂なき者と成ります。",
        "verseLabel": "MN22〈蛇の喩えの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "SA71",
        "scriptureCueAt": "04:26",
        "source": "https://suttacentral.net/mn22/jpn/kansai",
        "quoteId": "SA71",
        "sourceNote": "漢訳SA71全体の平行経はSN22.105です。ここでは五下分結を断つ閂の譬えに対応する関連経MN22を引用しています。MN22をSA71の全訳とはしていません。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『雑阿含経』第71経（大正蔵 T02n0099）｜東京大学SAT",
        "originalTaishoId": "T02n0099",
        "originalChineseText": "云何斷關？謂斷五下分結。",
        "originalChineseLabel": "漢訳『雑阿含経』第71経（大正蔵 T02n0099）｜東京大学SAT｜元の絵本に掲載された引用文"
      },
      {
        "scene": "S09",
        "subtitle": 3,
        "at": "04:38",
        "title": "三果・不還",
        "lines": [
          "人を欲界につなぐ五本の重い鎖、「五下分結」を、ことごとく断ち切っています。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s09.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、では、どのように、比丘は、閂なき者と成るのですか。比丘たちよ、ここに、比丘の、五つの下なる域に束縛するもの（五下分結：人を欲界に束縛する五つの煩悩）が〔すでに〕捨棄され、根が断ち切られ、基盤なきターラ〔樹〕のように作り為され、状態なきものに作り為され、未来に生起なき法（性質）と成ります。比丘たちよ、このように、まさに、比丘は、閂なき者と成ります。",
        "verseLabel": "MN22〈蛇の喩えの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "SA71",
        "scriptureCueAt": "04:26",
        "source": "https://suttacentral.net/mn22/jpn/kansai",
        "quoteId": "SA71",
        "sourceNote": "漢訳SA71全体の平行経はSN22.105です。ここでは五下分結を断つ閂の譬えに対応する関連経MN22を引用しています。MN22をSA71の全訳とはしていません。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『雑阿含経』第71経（大正蔵 T02n0099）｜東京大学SAT",
        "originalTaishoId": "T02n0099",
        "originalChineseText": "云何斷關？謂斷五下分結。",
        "originalChineseLabel": "漢訳『雑阿含経』第71経（大正蔵 T02n0099）｜東京大学SAT｜元の絵本に掲載された引用文"
      },
      {
        "scene": "S09",
        "subtitle": 4,
        "at": "04:44",
        "title": "三果・不還",
        "lines": [
          "仏陀は、この境地を「関を断つ」と表します。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s09.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、では、どのように、比丘は、閂なき者と成るのですか。比丘たちよ、ここに、比丘の、五つの下なる域に束縛するもの（五下分結：人を欲界に束縛する五つの煩悩）が〔すでに〕捨棄され、根が断ち切られ、基盤なきターラ〔樹〕のように作り為され、状態なきものに作り為され、未来に生起なき法（性質）と成ります。比丘たちよ、このように、まさに、比丘は、閂なき者と成ります。",
        "verseLabel": "MN22〈蛇の喩えの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "SA71",
        "scriptureCueAt": "04:26",
        "source": "https://suttacentral.net/mn22/jpn/kansai",
        "quoteId": "SA71",
        "sourceNote": "漢訳SA71全体の平行経はSN22.105です。ここでは五下分結を断つ閂の譬えに対応する関連経MN22を引用しています。MN22をSA71の全訳とはしていません。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『雑阿含経』第71経（大正蔵 T02n0099）｜東京大学SAT",
        "originalTaishoId": "T02n0099",
        "originalChineseText": "云何斷關？謂斷五下分結。",
        "originalChineseLabel": "漢訳『雑阿含経』第71経（大正蔵 T02n0099）｜東京大学SAT｜元の絵本に掲載された引用文"
      },
      {
        "scene": "S09",
        "subtitle": 5,
        "at": "04:48",
        "title": "三果・不還",
        "lines": [
          "生きものを欲界の牢につなぎとめていた、門のかんぬきを壊すようなものです。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s09.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、では、どのように、比丘は、閂なき者と成るのですか。比丘たちよ、ここに、比丘の、五つの下なる域に束縛するもの（五下分結：人を欲界に束縛する五つの煩悩）が〔すでに〕捨棄され、根が断ち切られ、基盤なきターラ〔樹〕のように作り為され、状態なきものに作り為され、未来に生起なき法（性質）と成ります。比丘たちよ、このように、まさに、比丘は、閂なき者と成ります。",
        "verseLabel": "MN22〈蛇の喩えの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "SA71",
        "scriptureCueAt": "04:26",
        "source": "https://suttacentral.net/mn22/jpn/kansai",
        "quoteId": "SA71",
        "sourceNote": "漢訳SA71全体の平行経はSN22.105です。ここでは五下分結を断つ閂の譬えに対応する関連経MN22を引用しています。MN22をSA71の全訳とはしていません。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『雑阿含経』第71経（大正蔵 T02n0099）｜東京大学SAT",
        "originalTaishoId": "T02n0099",
        "originalChineseText": "云何斷關？謂斷五下分結。",
        "originalChineseLabel": "漢訳『雑阿含経』第71経（大正蔵 T02n0099）｜東京大学SAT｜元の絵本に掲載された引用文"
      },
      {
        "scene": "S09",
        "subtitle": 6,
        "at": "04:52",
        "title": "三果・不還",
        "lines": [
          "また、「柔軟なる沙門」とも呼ばれます。三果の聖者の心は、すっかり柔らかく調えられ、"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s09.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、では、どのように、人は、赤蓮たる沙門と成るのですか。比丘たちよ、ここに、比丘が、五つの下なる域に束縛するもの（五下分結：人を欲界に束縛する五つの煩悩）の完全なる滅尽あることから、化生の者と成り、そこにおいて、完全なる涅槃に到達する者と〔成り〕、その世から戻り来る法（性質）なき者と〔成ります〕。比丘たちよ、このように、まさに、人は、赤蓮たる沙門と成ります。",
        "verseLabel": "AN4.88〈束縛するものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "EA 28.7 柔軟沙門",
        "scriptureCueAt": "04:52",
        "source": "https://suttacentral.net/an4.88/jpn/kansai",
        "quoteId": "EA-THIRD",
        "sourceNote": "漢訳EA28.7とAN4.88は全体の平行経ですが、四種の名と花の譬えは一致しません。以下のAN4.88の名称と内容は原文のままです。絵本の黄藍花・邠陀利花の成長と枯れる譬えは漢訳に基づきます。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『増一阿含経』第28品第7経（大正蔵 T02n0125）｜東京大学SAT",
        "originalTaishoId": "T02n0125"
      },
      {
        "scene": "S09",
        "subtitle": 7,
        "at": "05:00",
        "title": "三果・不還",
        "lines": [
          "欲界の重い煩悩や感情に、もう揺さぶられないからです。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s09.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、では、どのように、人は、赤蓮たる沙門と成るのですか。比丘たちよ、ここに、比丘が、五つの下なる域に束縛するもの（五下分結：人を欲界に束縛する五つの煩悩）の完全なる滅尽あることから、化生の者と成り、そこにおいて、完全なる涅槃に到達する者と〔成り〕、その世から戻り来る法（性質）なき者と〔成ります〕。比丘たちよ、このように、まさに、人は、赤蓮たる沙門と成ります。",
        "verseLabel": "AN4.88〈束縛するものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "EA 28.7 柔軟沙門",
        "scriptureCueAt": "04:52",
        "source": "https://suttacentral.net/an4.88/jpn/kansai",
        "quoteId": "EA-THIRD",
        "sourceNote": "漢訳EA28.7とAN4.88は全体の平行経ですが、四種の名と花の譬えは一致しません。以下のAN4.88の名称と内容は原文のままです。絵本の黄藍花・邠陀利花の成長と枯れる譬えは漢訳に基づきます。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『増一阿含経』第28品第7経（大正蔵 T02n0125）｜東京大学SAT",
        "originalTaishoId": "T02n0125"
      },
      {
        "scene": "S09",
        "subtitle": 8,
        "at": "05:04",
        "title": "三果・不還",
        "lines": [
          "この命を終えると、清らかな高い天の世界へ生まれ、"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s09.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、では、どのように、人は、赤蓮たる沙門と成るのですか。比丘たちよ、ここに、比丘が、五つの下なる域に束縛するもの（五下分結：人を欲界に束縛する五つの煩悩）の完全なる滅尽あることから、化生の者と成り、そこにおいて、完全なる涅槃に到達する者と〔成り〕、その世から戻り来る法（性質）なき者と〔成ります〕。比丘たちよ、このように、まさに、人は、赤蓮たる沙門と成ります。",
        "verseLabel": "AN4.88〈束縛するものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "EA 28.7 柔軟沙門",
        "scriptureCueAt": "04:52",
        "source": "https://suttacentral.net/an4.88/jpn/kansai",
        "quoteId": "EA-THIRD",
        "sourceNote": "漢訳EA28.7とAN4.88は全体の平行経ですが、四種の名と花の譬えは一致しません。以下のAN4.88の名称と内容は原文のままです。絵本の黄藍花・邠陀利花の成長と枯れる譬えは漢訳に基づきます。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『増一阿含経』第28品第7経（大正蔵 T02n0125）｜東京大学SAT",
        "originalTaishoId": "T02n0125"
      },
      {
        "scene": "S09",
        "subtitle": 9,
        "at": "05:10",
        "title": "三果・不還",
        "lines": [
          "煩悩の多いこの世には、二度と戻ってきません。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s09.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、では、どのように、人は、赤蓮たる沙門と成るのですか。比丘たちよ、ここに、比丘が、五つの下なる域に束縛するもの（五下分結：人を欲界に束縛する五つの煩悩）の完全なる滅尽あることから、化生の者と成り、そこにおいて、完全なる涅槃に到達する者と〔成り〕、その世から戻り来る法（性質）なき者と〔成ります〕。比丘たちよ、このように、まさに、人は、赤蓮たる沙門と成ります。",
        "verseLabel": "AN4.88〈束縛するものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "EA 28.7 柔軟沙門",
        "scriptureCueAt": "04:52",
        "source": "https://suttacentral.net/an4.88/jpn/kansai",
        "quoteId": "EA-THIRD",
        "sourceNote": "漢訳EA28.7とAN4.88は全体の平行経ですが、四種の名と花の譬えは一致しません。以下のAN4.88の名称と内容は原文のままです。絵本の黄藍花・邠陀利花の成長と枯れる譬えは漢訳に基づきます。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『増一阿含経』第28品第7経（大正蔵 T02n0125）｜東京大学SAT",
        "originalTaishoId": "T02n0125"
      },
      {
        "scene": "S10",
        "subtitle": 1,
        "at": "05:14",
        "title": "四果・阿羅漢",
        "lines": [
          "最後の関門は、四果の「阿羅漢」です。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s10.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、では、どのように、人は、沙門たちにおける繊細なる沙門と成るのですか。比丘たちよ、ここに、比丘が、諸々の煩悩の滅尽あることから、煩悩なきものとして、〔止寂の〕心による解脱を、〔観察の〕智慧による解脱を、まさしく、所見の法（現世）において、自ら、証知して、実証して、成就して、〔世に〕住みます。比丘たちよ、このように、まさに、人は、沙門たちにおける繊細なる沙門と成ります。比丘たちよ、まさに、これらの四つの人たちが、世において等しく見出されつつ存しています」と。〔以上が〕第八となる。",
        "verseLabel": "AN4.88〈束縛するものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "EA 28.7 柔軟中柔軟沙門",
        "scriptureCueAt": "05:14",
        "source": "https://suttacentral.net/an4.88/jpn/kansai",
        "quoteId": "EA-FOURTH",
        "sourceNote": "漢訳EA28.7とAN4.88は全体の平行経ですが、四種の名と花の譬えは一致しません。以下のAN4.88の名称と内容は原文のままです。絵本の黄藍花・邠陀利花の成長と枯れる譬えは漢訳に基づきます。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『増一阿含経』第28品第7経（大正蔵 T02n0125）｜東京大学SAT",
        "originalTaishoId": "T02n0125"
      },
      {
        "scene": "S10",
        "subtitle": 2,
        "at": "05:18",
        "title": "四果・阿羅漢",
        "lines": [
          "修行者は、ごく精妙な智慧によって、最後の見えない五本の糸、「五上分結」を抜き去ります。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s10.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、では、どのように、人は、沙門たちにおける繊細なる沙門と成るのですか。比丘たちよ、ここに、比丘が、諸々の煩悩の滅尽あることから、煩悩なきものとして、〔止寂の〕心による解脱を、〔観察の〕智慧による解脱を、まさしく、所見の法（現世）において、自ら、証知して、実証して、成就して、〔世に〕住みます。比丘たちよ、このように、まさに、人は、沙門たちにおける繊細なる沙門と成ります。比丘たちよ、まさに、これらの四つの人たちが、世において等しく見出されつつ存しています」と。〔以上が〕第八となる。",
        "verseLabel": "AN4.88〈束縛するものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "EA 28.7 柔軟中柔軟沙門",
        "scriptureCueAt": "05:14",
        "source": "https://suttacentral.net/an4.88/jpn/kansai",
        "quoteId": "EA-FOURTH",
        "sourceNote": "漢訳EA28.7とAN4.88は全体の平行経ですが、四種の名と花の譬えは一致しません。以下のAN4.88の名称と内容は原文のままです。絵本の黄藍花・邠陀利花の成長と枯れる譬えは漢訳に基づきます。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『増一阿含経』第28品第7経（大正蔵 T02n0125）｜東京大学SAT",
        "originalTaishoId": "T02n0125"
      },
      {
        "scene": "S10",
        "subtitle": 3,
        "at": "05:26",
        "title": "四果・阿羅漢",
        "lines": [
          "それは、色界と無色界の深い禅定への愛着である、色愛と無色愛、"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s10.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、では、どのように、人は、沙門たちにおける繊細なる沙門と成るのですか。比丘たちよ、ここに、比丘が、諸々の煩悩の滅尽あることから、煩悩なきものとして、〔止寂の〕心による解脱を、〔観察の〕智慧による解脱を、まさしく、所見の法（現世）において、自ら、証知して、実証して、成就して、〔世に〕住みます。比丘たちよ、このように、まさに、人は、沙門たちにおける繊細なる沙門と成ります。比丘たちよ、まさに、これらの四つの人たちが、世において等しく見出されつつ存しています」と。〔以上が〕第八となる。",
        "verseLabel": "AN4.88〈束縛するものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "EA 28.7 柔軟中柔軟沙門",
        "scriptureCueAt": "05:14",
        "source": "https://suttacentral.net/an4.88/jpn/kansai",
        "quoteId": "EA-FOURTH",
        "sourceNote": "漢訳EA28.7とAN4.88は全体の平行経ですが、四種の名と花の譬えは一致しません。以下のAN4.88の名称と内容は原文のままです。絵本の黄藍花・邠陀利花の成長と枯れる譬えは漢訳に基づきます。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『増一阿含経』第28品第7経（大正蔵 T02n0125）｜東京大学SAT",
        "originalTaishoId": "T02n0125"
      },
      {
        "scene": "S10",
        "subtitle": 4,
        "at": "05:30",
        "title": "四果・阿羅漢",
        "lines": [
          "心のかすかな動揺である掉挙、ひそかな自己への高ぶりである慢、"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s10.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、では、どのように、人は、沙門たちにおける繊細なる沙門と成るのですか。比丘たちよ、ここに、比丘が、諸々の煩悩の滅尽あることから、煩悩なきものとして、〔止寂の〕心による解脱を、〔観察の〕智慧による解脱を、まさしく、所見の法（現世）において、自ら、証知して、実証して、成就して、〔世に〕住みます。比丘たちよ、このように、まさに、人は、沙門たちにおける繊細なる沙門と成ります。比丘たちよ、まさに、これらの四つの人たちが、世において等しく見出されつつ存しています」と。〔以上が〕第八となる。",
        "verseLabel": "AN4.88〈束縛するものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "EA 28.7 柔軟中柔軟沙門",
        "scriptureCueAt": "05:14",
        "source": "https://suttacentral.net/an4.88/jpn/kansai",
        "quoteId": "EA-FOURTH",
        "sourceNote": "漢訳EA28.7とAN4.88は全体の平行経ですが、四種の名と花の譬えは一致しません。以下のAN4.88の名称と内容は原文のままです。絵本の黄藍花・邠陀利花の成長と枯れる譬えは漢訳に基づきます。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『増一阿含経』第28品第7経（大正蔵 T02n0125）｜東京大学SAT",
        "originalTaishoId": "T02n0125"
      },
      {
        "scene": "S10",
        "subtitle": 5,
        "at": "05:34",
        "title": "四果・阿羅漢",
        "lines": [
          "そして、最も奥にある見えない盲点、無明です。十結がすべて断たれ、解脱の引き算が、ついに完成します。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s10.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、では、どのように、人は、沙門たちにおける繊細なる沙門と成るのですか。比丘たちよ、ここに、比丘が、諸々の煩悩の滅尽あることから、煩悩なきものとして、〔止寂の〕心による解脱を、〔観察の〕智慧による解脱を、まさしく、所見の法（現世）において、自ら、証知して、実証して、成就して、〔世に〕住みます。比丘たちよ、このように、まさに、人は、沙門たちにおける繊細なる沙門と成ります。比丘たちよ、まさに、これらの四つの人たちが、世において等しく見出されつつ存しています」と。〔以上が〕第八となる。",
        "verseLabel": "AN4.88〈束縛するものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "EA 28.7 柔軟中柔軟沙門",
        "scriptureCueAt": "05:14",
        "source": "https://suttacentral.net/an4.88/jpn/kansai",
        "quoteId": "EA-FOURTH",
        "sourceNote": "漢訳EA28.7とAN4.88は全体の平行経ですが、四種の名と花の譬えは一致しません。以下のAN4.88の名称と内容は原文のままです。絵本の黄藍花・邠陀利花の成長と枯れる譬えは漢訳に基づきます。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『増一阿含経』第28品第7経（大正蔵 T02n0125）｜東京大学SAT",
        "originalTaishoId": "T02n0125"
      },
      {
        "scene": "S10",
        "subtitle": 6,
        "at": "05:40",
        "title": "四果・阿羅漢",
        "lines": [
          "雷によって頂を断たれた椰子の木のように、煩悩は、もう生えてきません。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s10.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "全てが〔すでに〕捨棄され、根が断ち切られ、基盤なきターラ〔樹〕（切断された椰子の木）のように作り為され、状態なきものに作り為され、未来に生起なき法（性質）と成ります。",
        "verseLabel": "SN12.35〈無明という縁の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "SA297",
        "scriptureCueAt": "05:40",
        "source": "https://suttacentral.net/sn12.35/jpn/kansai",
        "quoteId": "SA297",
        "sourceNote": "漢訳SA297全体の平行経SN12.35–36の一節。原典は無明の止滅により諸見解が捨てられる文脈です。絵本の落雷は不可逆性を表す物語上の表現です。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『雑阿含経』第297経（大正蔵 T02n0099）｜東京大学SAT",
        "originalTaishoId": "T02n0099"
      },
      {
        "scene": "S10",
        "subtitle": 7,
        "at": "05:46",
        "title": "四果・阿羅漢",
        "lines": [
          "仏陀は、「柔軟なる沙門の中でも、さらに柔軟なる沙門」とたたえます。心が、すべての荷をすっかり下ろし、"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s10.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、では、どのように、人は、沙門たちにおける繊細なる沙門と成るのですか。比丘たちよ、ここに、比丘が、諸々の煩悩の滅尽あることから、煩悩なきものとして、〔止寂の〕心による解脱を、〔観察の〕智慧による解脱を、まさしく、所見の法（現世）において、自ら、証知して、実証して、成就して、〔世に〕住みます。比丘たちよ、このように、まさに、人は、沙門たちにおける繊細なる沙門と成ります。比丘たちよ、まさに、これらの四つの人たちが、世において等しく見出されつつ存しています」と。〔以上が〕第八となる。",
        "verseLabel": "AN4.88〈束縛するものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "EA 28.7 柔軟中柔軟沙門",
        "scriptureCueAt": "05:46",
        "source": "https://suttacentral.net/an4.88/jpn/kansai",
        "quoteId": "EA-FOURTH",
        "sourceNote": "漢訳EA28.7とAN4.88は全体の平行経ですが、四種の名と花の譬えは一致しません。以下のAN4.88の名称と内容は原文のままです。絵本の黄藍花・邠陀利花の成長と枯れる譬えは漢訳に基づきます。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『増一阿含経』第28品第7経（大正蔵 T02n0125）｜東京大学SAT",
        "originalTaishoId": "T02n0125"
      },
      {
        "scene": "S10",
        "subtitle": 8,
        "at": "05:54",
        "title": "四果・阿羅漢",
        "lines": [
          "この上なく清らかで、何にもとらわれない自由に至ったことを表しています。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s10.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "比丘たちよ、では、どのように、人は、沙門たちにおける繊細なる沙門と成るのですか。比丘たちよ、ここに、比丘が、諸々の煩悩の滅尽あることから、煩悩なきものとして、〔止寂の〕心による解脱を、〔観察の〕智慧による解脱を、まさしく、所見の法（現世）において、自ら、証知して、実証して、成就して、〔世に〕住みます。比丘たちよ、このように、まさに、人は、沙門たちにおける繊細なる沙門と成ります。比丘たちよ、まさに、これらの四つの人たちが、世において等しく見出されつつ存しています」と。〔以上が〕第八となる。",
        "verseLabel": "AN4.88〈束縛するものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "EA 28.7 柔軟中柔軟沙門",
        "scriptureCueAt": "05:46",
        "source": "https://suttacentral.net/an4.88/jpn/kansai",
        "quoteId": "EA-FOURTH",
        "sourceNote": "漢訳EA28.7とAN4.88は全体の平行経ですが、四種の名と花の譬えは一致しません。以下のAN4.88の名称と内容は原文のままです。絵本の黄藍花・邠陀利花の成長と枯れる譬えは漢訳に基づきます。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『増一阿含経』第28品第7経（大正蔵 T02n0125）｜東京大学SAT",
        "originalTaishoId": "T02n0125"
      },
      {
        "scene": "S11",
        "subtitle": 1,
        "at": "06:00",
        "title": "今の世での安らぎ",
        "lines": [
          "ここまで読んで、「十結を断ち、もう輪廻しないなんて、"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "『また、まさに、それで、もし、他の世が存在せず、諸々の善行と悪行の行為の果たる報いがないとして、そこで、わたしは、まさしく、所見の法（現世）において、怨念〔の思い〕なく、憎悪〔の思い〕なく、煩悶〔の思い〕なく、安楽なる自己を守り抜く』と、彼には、この第二の安堵が到達するところと成ります。\n\n『また、まさに、それで、もし、〔悪行を〕為している者に、悪しき〔報い〕が作り為されないとして、そこで、わたしは、まさしく、両者〔の観点〕によって、清浄なる自己を等しく随観するであろう』と、彼には、この第四の安堵が到達するところと成ります。",
        "verseLabel": "AN3.65〈ケーサムッタの者たちの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "MA・伽藍經",
        "scriptureCueAt": "06:00",
        "source": "https://suttacentral.net/an3.65/jpn/kansai",
        "quoteId": "MA16",
        "sourceNote": "漢訳MA16の「第四安隠住処」とAN3.65の四つの安堵は、説明と順序が異なります。以下はAN3.65の第二・第四の安堵の原文です。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『中阿含経』第16経（大正蔵 T01n0026）｜東京大学SAT",
        "originalTaishoId": "T01n0026"
      },
      {
        "scene": "S11",
        "subtitle": 2,
        "at": "06:04",
        "title": "今の世での安らぎ",
        "lines": [
          "ずいぶん遠い話だ。そもそも、来世があるかどうかもわからない」と思う方もいるでしょう。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "『また、まさに、それで、もし、他の世が存在せず、諸々の善行と悪行の行為の果たる報いがないとして、そこで、わたしは、まさしく、所見の法（現世）において、怨念〔の思い〕なく、憎悪〔の思い〕なく、煩悶〔の思い〕なく、安楽なる自己を守り抜く』と、彼には、この第二の安堵が到達するところと成ります。\n\n『また、まさに、それで、もし、〔悪行を〕為している者に、悪しき〔報い〕が作り為されないとして、そこで、わたしは、まさしく、両者〔の観点〕によって、清浄なる自己を等しく随観するであろう』と、彼には、この第四の安堵が到達するところと成ります。",
        "verseLabel": "AN3.65〈ケーサムッタの者たちの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "MA・伽藍經",
        "scriptureCueAt": "06:00",
        "source": "https://suttacentral.net/an3.65/jpn/kansai",
        "quoteId": "MA16",
        "sourceNote": "漢訳MA16の「第四安隠住処」とAN3.65の四つの安堵は、説明と順序が異なります。以下はAN3.65の第二・第四の安堵の原文です。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『中阿含経』第16経（大正蔵 T01n0026）｜東京大学SAT",
        "originalTaishoId": "T01n0026"
      },
      {
        "scene": "S11",
        "subtitle": 3,
        "at": "06:12",
        "title": "今の世での安らぎ",
        "lines": [
          "実は、二千年以上も前、仏陀がカーラーマの人々に教えを説いたとき、"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "『また、まさに、それで、もし、他の世が存在せず、諸々の善行と悪行の行為の果たる報いがないとして、そこで、わたしは、まさしく、所見の法（現世）において、怨念〔の思い〕なく、憎悪〔の思い〕なく、煩悶〔の思い〕なく、安楽なる自己を守り抜く』と、彼には、この第二の安堵が到達するところと成ります。\n\n『また、まさに、それで、もし、〔悪行を〕為している者に、悪しき〔報い〕が作り為されないとして、そこで、わたしは、まさしく、両者〔の観点〕によって、清浄なる自己を等しく随観するであろう』と、彼には、この第四の安堵が到達するところと成ります。",
        "verseLabel": "AN3.65〈ケーサムッタの者たちの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "MA・伽藍經",
        "scriptureCueAt": "06:00",
        "source": "https://suttacentral.net/an3.65/jpn/kansai",
        "quoteId": "MA16",
        "sourceNote": "漢訳MA16の「第四安隠住処」とAN3.65の四つの安堵は、説明と順序が異なります。以下はAN3.65の第二・第四の安堵の原文です。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『中阿含経』第16経（大正蔵 T01n0026）｜東京大学SAT",
        "originalTaishoId": "T01n0026"
      },
      {
        "scene": "S11",
        "subtitle": 4,
        "at": "06:18",
        "title": "今の世での安らぎ",
        "lines": [
          "人の心に寄り添う答えを示していました。何でも、むやみに信じる必要はありません。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "『また、まさに、それで、もし、他の世が存在せず、諸々の善行と悪行の行為の果たる報いがないとして、そこで、わたしは、まさしく、所見の法（現世）において、怨念〔の思い〕なく、憎悪〔の思い〕なく、煩悶〔の思い〕なく、安楽なる自己を守り抜く』と、彼には、この第二の安堵が到達するところと成ります。\n\n『また、まさに、それで、もし、〔悪行を〕為している者に、悪しき〔報い〕が作り為されないとして、そこで、わたしは、まさしく、両者〔の観点〕によって、清浄なる自己を等しく随観するであろう』と、彼には、この第四の安堵が到達するところと成ります。",
        "verseLabel": "AN3.65〈ケーサムッタの者たちの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "MA・伽藍經",
        "scriptureCueAt": "06:00",
        "source": "https://suttacentral.net/an3.65/jpn/kansai",
        "quoteId": "MA16",
        "sourceNote": "漢訳MA16の「第四安隠住処」とAN3.65の四つの安堵は、説明と順序が異なります。以下はAN3.65の第二・第四の安堵の原文です。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『中阿含経』第16経（大正蔵 T01n0026）｜東京大学SAT",
        "originalTaishoId": "T01n0026"
      },
      {
        "scene": "S11",
        "subtitle": 5,
        "at": "06:24",
        "title": "今の世での安らぎ",
        "lines": [
          "今、自分にとって何がよいことなのかを、自分で確かめていけばよいのです。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "『また、まさに、それで、もし、他の世が存在せず、諸々の善行と悪行の行為の果たる報いがないとして、そこで、わたしは、まさしく、所見の法（現世）において、怨念〔の思い〕なく、憎悪〔の思い〕なく、煩悶〔の思い〕なく、安楽なる自己を守り抜く』と、彼には、この第二の安堵が到達するところと成ります。\n\n『また、まさに、それで、もし、〔悪行を〕為している者に、悪しき〔報い〕が作り為されないとして、そこで、わたしは、まさしく、両者〔の観点〕によって、清浄なる自己を等しく随観するであろう』と、彼には、この第四の安堵が到達するところと成ります。",
        "verseLabel": "AN3.65〈ケーサムッタの者たちの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "MA・伽藍經",
        "scriptureCueAt": "06:00",
        "source": "https://suttacentral.net/an3.65/jpn/kansai",
        "quoteId": "MA16",
        "sourceNote": "漢訳MA16の「第四安隠住処」とAN3.65の四つの安堵は、説明と順序が異なります。以下はAN3.65の第二・第四の安堵の原文です。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『中阿含経』第16経（大正蔵 T01n0026）｜東京大学SAT",
        "originalTaishoId": "T01n0026"
      },
      {
        "scene": "S11",
        "subtitle": 6,
        "at": "06:30",
        "title": "今の世での安らぎ",
        "lines": [
          "来世や天への生まれ変わりについての議論を、いったん脇に置いてみましょう。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "『また、まさに、それで、もし、他の世が存在せず、諸々の善行と悪行の行為の果たる報いがないとして、そこで、わたしは、まさしく、所見の法（現世）において、怨念〔の思い〕なく、憎悪〔の思い〕なく、煩悶〔の思い〕なく、安楽なる自己を守り抜く』と、彼には、この第二の安堵が到達するところと成ります。\n\n『また、まさに、それで、もし、〔悪行を〕為している者に、悪しき〔報い〕が作り為されないとして、そこで、わたしは、まさしく、両者〔の観点〕によって、清浄なる自己を等しく随観するであろう』と、彼には、この第四の安堵が到達するところと成ります。",
        "verseLabel": "AN3.65〈ケーサムッタの者たちの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "MA・伽藍經",
        "scriptureCueAt": "06:00",
        "source": "https://suttacentral.net/an3.65/jpn/kansai",
        "quoteId": "MA16",
        "sourceNote": "漢訳MA16の「第四安隠住処」とAN3.65の四つの安堵は、説明と順序が異なります。以下はAN3.65の第二・第四の安堵の原文です。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『中阿含経』第16経（大正蔵 T01n0026）｜東京大学SAT",
        "originalTaishoId": "T01n0026"
      },
      {
        "scene": "S11",
        "subtitle": 7,
        "at": "06:34",
        "title": "今の世での安らぎ",
        "lines": [
          "ただ、この一生、この今の世で、貪り、怒り、迷いを減らすだけでも、"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "『また、まさに、それで、もし、他の世が存在せず、諸々の善行と悪行の行為の果たる報いがないとして、そこで、わたしは、まさしく、所見の法（現世）において、怨念〔の思い〕なく、憎悪〔の思い〕なく、煩悶〔の思い〕なく、安楽なる自己を守り抜く』と、彼には、この第二の安堵が到達するところと成ります。\n\n『また、まさに、それで、もし、〔悪行を〕為している者に、悪しき〔報い〕が作り為されないとして、そこで、わたしは、まさしく、両者〔の観点〕によって、清浄なる自己を等しく随観するであろう』と、彼には、この第四の安堵が到達するところと成ります。",
        "verseLabel": "AN3.65〈ケーサムッタの者たちの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "MA・伽藍經",
        "scriptureCueAt": "06:00",
        "source": "https://suttacentral.net/an3.65/jpn/kansai",
        "quoteId": "MA16",
        "sourceNote": "漢訳MA16の「第四安隠住処」とAN3.65の四つの安堵は、説明と順序が異なります。以下はAN3.65の第二・第四の安堵の原文です。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『中阿含経』第16経（大正蔵 T01n0026）｜東京大学SAT",
        "originalTaishoId": "T01n0026"
      },
      {
        "scene": "S11",
        "subtitle": 8,
        "at": "06:38",
        "title": "今の世での安らぎ",
        "lines": [
          "悪をなして苦しむことを避け、生きものたちと争わず、濁りのない喜びを心に満たせます。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "『また、まさに、それで、もし、他の世が存在せず、諸々の善行と悪行の行為の果たる報いがないとして、そこで、わたしは、まさしく、所見の法（現世）において、怨念〔の思い〕なく、憎悪〔の思い〕なく、煩悶〔の思い〕なく、安楽なる自己を守り抜く』と、彼には、この第二の安堵が到達するところと成ります。\n\n『また、まさに、それで、もし、〔悪行を〕為している者に、悪しき〔報い〕が作り為されないとして、そこで、わたしは、まさしく、両者〔の観点〕によって、清浄なる自己を等しく随観するであろう』と、彼には、この第四の安堵が到達するところと成ります。",
        "verseLabel": "AN3.65〈ケーサムッタの者たちの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "MA・伽藍經",
        "scriptureCueAt": "06:00",
        "source": "https://suttacentral.net/an3.65/jpn/kansai",
        "quoteId": "MA16",
        "sourceNote": "漢訳MA16の「第四安隠住処」とAN3.65の四つの安堵は、説明と順序が異なります。以下はAN3.65の第二・第四の安堵の原文です。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『中阿含経』第16経（大正蔵 T01n0026）｜東京大学SAT",
        "originalTaishoId": "T01n0026"
      },
      {
        "scene": "S11",
        "subtitle": 9,
        "at": "06:46",
        "title": "今の世での安らぎ",
        "lines": [
          "悪をなさず、貪らず、怒らないことから生まれる、この明晰さと自由さこそ、"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "『また、まさに、それで、もし、他の世が存在せず、諸々の善行と悪行の行為の果たる報いがないとして、そこで、わたしは、まさしく、所見の法（現世）において、怨念〔の思い〕なく、憎悪〔の思い〕なく、煩悶〔の思い〕なく、安楽なる自己を守り抜く』と、彼には、この第二の安堵が到達するところと成ります。\n\n『また、まさに、それで、もし、〔悪行を〕為している者に、悪しき〔報い〕が作り為されないとして、そこで、わたしは、まさしく、両者〔の観点〕によって、清浄なる自己を等しく随観するであろう』と、彼には、この第四の安堵が到達するところと成ります。",
        "verseLabel": "AN3.65〈ケーサムッタの者たちの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "MA・伽藍經",
        "scriptureCueAt": "06:00",
        "source": "https://suttacentral.net/an3.65/jpn/kansai",
        "quoteId": "MA16",
        "sourceNote": "漢訳MA16の「第四安隠住処」とAN3.65の四つの安堵は、説明と順序が異なります。以下はAN3.65の第二・第四の安堵の原文です。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『中阿含経』第16経（大正蔵 T01n0026）｜東京大学SAT",
        "originalTaishoId": "T01n0026"
      },
      {
        "scene": "S11",
        "subtitle": 10,
        "at": "06:52",
        "title": "今の世での安らぎ",
        "lines": [
          "慌ただしい現代の暮らしの中でも、いつでも帰れる、心の安らかな居場所なのです。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "『また、まさに、それで、もし、他の世が存在せず、諸々の善行と悪行の行為の果たる報いがないとして、そこで、わたしは、まさしく、所見の法（現世）において、怨念〔の思い〕なく、憎悪〔の思い〕なく、煩悶〔の思い〕なく、安楽なる自己を守り抜く』と、彼には、この第二の安堵が到達するところと成ります。\n\n『また、まさに、それで、もし、〔悪行を〕為している者に、悪しき〔報い〕が作り為されないとして、そこで、わたしは、まさしく、両者〔の観点〕によって、清浄なる自己を等しく随観するであろう』と、彼には、この第四の安堵が到達するところと成ります。",
        "verseLabel": "AN3.65〈ケーサムッタの者たちの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "MA・伽藍經",
        "scriptureCueAt": "06:00",
        "source": "https://suttacentral.net/an3.65/jpn/kansai",
        "quoteId": "MA16",
        "sourceNote": "漢訳MA16の「第四安隠住処」とAN3.65の四つの安堵は、説明と順序が異なります。以下はAN3.65の第二・第四の安堵の原文です。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『中阿含経』第16経（大正蔵 T01n0026）｜東京大学SAT",
        "originalTaishoId": "T01n0026"
      },
      {
        "scene": "S11",
        "subtitle": 11,
        "at": "06:56",
        "title": "今の世での安らぎ",
        "lines": [
          "解脱は、死んだあとの行き先だけを語るものではありません。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "『また、まさに、それで、もし、他の世が存在せず、諸々の善行と悪行の行為の果たる報いがないとして、そこで、わたしは、まさしく、所見の法（現世）において、怨念〔の思い〕なく、憎悪〔の思い〕なく、煩悶〔の思い〕なく、安楽なる自己を守り抜く』と、彼には、この第二の安堵が到達するところと成ります。\n\n『また、まさに、それで、もし、〔悪行を〕為している者に、悪しき〔報い〕が作り為されないとして、そこで、わたしは、まさしく、両者〔の観点〕によって、清浄なる自己を等しく随観するであろう』と、彼には、この第四の安堵が到達するところと成ります。",
        "verseLabel": "AN3.65〈ケーサムッタの者たちの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "MA・伽藍經",
        "scriptureCueAt": "06:00",
        "source": "https://suttacentral.net/an3.65/jpn/kansai",
        "quoteId": "MA16",
        "sourceNote": "漢訳MA16の「第四安隠住処」とAN3.65の四つの安堵は、説明と順序が異なります。以下はAN3.65の第二・第四の安堵の原文です。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『中阿含経』第16経（大正蔵 T01n0026）｜東京大学SAT",
        "originalTaishoId": "T01n0026"
      },
      {
        "scene": "S11",
        "subtitle": 12,
        "at": "07:00",
        "title": "今の世での安らぎ",
        "lines": [
          "心の引き算を始めようとするなら、今この場所が、いちばん美しい彼岸になります。"
        ],
        "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
        "dimensions": [
          1376,
          768
        ],
        "verse": "『また、まさに、それで、もし、他の世が存在せず、諸々の善行と悪行の行為の果たる報いがないとして、そこで、わたしは、まさしく、所見の法（現世）において、怨念〔の思い〕なく、憎悪〔の思い〕なく、煩悶〔の思い〕なく、安楽なる自己を守り抜く』と、彼には、この第二の安堵が到達するところと成ります。\n\n『また、まさに、それで、もし、〔悪行を〕為している者に、悪しき〔報い〕が作り為されないとして、そこで、わたしは、まさしく、両者〔の観点〕によって、清浄なる自己を等しく随観するであろう』と、彼には、この第四の安堵が到達するところと成ります。",
        "verseLabel": "AN3.65〈ケーサムッタの者たちの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "scriptureCue": "MA・伽藍經",
        "scriptureCueAt": "06:00",
        "source": "https://suttacentral.net/an3.65/jpn/kansai",
        "quoteId": "MA16",
        "sourceNote": "漢訳MA16の「第四安隠住処」とAN3.65の四つの安堵は、説明と順序が異なります。以下はAN3.65の第二・第四の安堵の原文です。",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『中阿含経』第16経（大正蔵 T01n0026）｜東京大学SAT",
        "originalTaishoId": "T01n0026"
      },
      {
        "scene": "afterword",
        "subtitle": 1,
        "at": null,
        "title": "制作について｜経蔵への入り口",
        "lines": [
          "この絵本は、『増一阿含経』巻二十「声聞品第二十八」第七経を中心に、関連する阿含経典と『相応部』を参照して制作しました。",
          "読者の皆さんに仏法を身近に感じていただけるよう、絵とやさしい言葉で、経の意味を説明しています。",
          "ただし、絵本の解釈は簡略であり、原経の深い意味をすべて表すことはできません。解釈の基準は、原経典に置いてください。",
          "ぜひ原経典を参照し、仏陀の智慧と思いやりを、ゆっくり味わっていただきたいと思います。 日本語の対照はSuttaCentralの関西パーリ語実習会訳、漢訳原典は東京大学SAT大正新脩大蔵経をご参照ください。",
          "この絵本が、皆さんの経蔵への入り口となれば幸いです。"
        ],
        "image": null,
        "dimensions": null,
        "verse": "",
        "verseLabel": "",
        "source": null,
        "afterword": true
      }
    ],
    "labels": {
      "A Wandering Mind Is an Unhappy Mind": "心がさまようと、人は幸せではない",
      "Matthew A. Killingsworth* and Daniel T. Gilbert": "Matthew A. Killingsworth* and Daniel T. Gilbert",
      "專注當下\n才會快樂": "今ここに気づく\n幸せはそこから",
      "快轉": "早送り",
      "離別": "別れ",
      "倒退": "巻き戻し",
      "專心走路": "歩みに気づく",
      "靜靜站立": "静かに立つ",
      "端正坐著": "姿勢を正して坐る",
      "閉眼入睡": "目を閉じて眠る",
      "早晨睜開眼睛": "朝、目を覚ます",
      "行": "歩く",
      "住": "立つ",
      "坐": "坐る",
      "臥": "臥す",
      "寤": "目覚める",
      "吸氣": "息を吸う",
      "呼氣": "息を吐く",
      "淨": "浄",
      "常": "常",
      "樂": "楽",
      "我": "我",
      "四顛倒": "四顛倒",
      "淨顛倒": "浄顛倒",
      "不放逸": "不放逸",
      "放逸：掉舉追悔蓋": "放逸：掉挙と後悔の蓋",
      "放逸：惛沉睡眠蓋": "放逸：昏沈と眠気の蓋",
      "骨架（地）": "骨格（地）",
      "液體（水）": "液体（水）",
      "溫暖（火）": "温かさ（火）",
      "氣流（風）": "気流（風）",
      "觀身不淨": "観身不浄",
      "觀受是苦": "観受是苦",
      "觀心無常": "観心無常",
      "觀法無我": "観法無我",
      "貪欲": "貪欲",
      "欲貪": "欲貪",
      "瞋恚": "瞋恚",
      "惛沉": "昏沈",
      "掉悔": "掉挙・後悔",
      "疑": "疑い",
      "心念處觀測站": "心念処の観測所",
      "觀測重點：\n☑ 身體\n☑ 感受\n☑ 想法\n☑ 心念\n☑ 自己\n☑ 他人": "観測すること：\n☑ 体\n☑ 感受\n☑ 思い\n☑ 心の状態\n☑ 自分\n☑ 他者",
      "觀測日誌": "観測日誌",
      "記錄": "記録",
      "覺的圖鑑": "感受の図鑑",
      "感受有很多種，\n我們一起來認識它們，\n便知就能不被牽著走！": "感受にはいろいろな種類があるよ。\n一緒に見分けてみよう。\nただ知れば、振り回されない！",
      "1.身與心": "1.体と心",
      "2.食與無食": "2.世俗と非俗",
      "3.欲與無欲": "3.欲と離欲",
      "身體不適的苦受": "体のつらい感受",
      "心情難過的苦受": "心のつらい感受",
      "感官的樂受": "感覚の楽しさ",
      "出世間的清淨受": "世俗を離れた清らかな感受",
      "伴隨欲望的樂受": "欲を伴う楽しさ",
      "放下執著的樂受": "執着を手放した楽しさ",
      "便知": "ただ知る",
      "便知！": "ただ知る！",
      "便知墨水": "ただ知るインク",
      "樂顛倒—以苦為樂": "楽顛倒――苦を楽と思う",
      "受念處—觀受是苦": "受念処――観受是苦",
      "四聖諦—離苦解脫": "四聖諦――苦からの解脱",
      "樂受生起": "楽しい感受が生じる",
      "便知樂受生起": "楽しい感受を、ただ知る",
      "苦受生起": "苦しい感受が生じる",
      "便知苦受生起": "苦しい感受を、ただ知る",
      "時間暫停": "ひととき、立ち止まる",
      "向內看": "内を観る",
      "向外看": "外を観る",
      "苦受": "苦受",
      "樂受": "楽受",
      "憂受": "憂いの感受",
      "喜受": "喜びの感受",
      "怒氣升起": "怒りが生じる",
      "喜悅生起": "喜びが生じる",
      "怒氣消融": "怒りが消えていく",
      "1念": "1 念",
      "2擇法": "2 択法",
      "3精進": "3 精進",
      "4喜": "4 喜",
      "5息": "5 軽安",
      "6定": "6 定",
      "7捨": "7 捨",
      "前四格：飽滿、發脹、腐壞、啃食": "最初の四コマ：実り、膨張、腐敗、食べられる",
      "後兩格：果核與灰土": "後の二コマ：芯と土",
      "左格：樂顛倒": "左のコマ：楽顛倒",
      "中格：觀受是苦": "中央のコマ：観受是苦",
      "右格：離苦解脫": "右のコマ：苦からの解脱",
      "左格：樂受生起": "左のコマ：楽受の生起",
      "右格：便知樂受生起": "右のコマ：楽受の生起を知る",
      "左格：苦受生起": "左のコマ：苦受の生起",
      "右格：便知苦受生起": "右のコマ：苦受の生起を知る",
      "第一欄上下對照：身與心": "第一列の上下：体と心",
      "第二欄上下對照：食與無食": "第二列の上下：世俗と非俗",
      "第三欄上下對照：欲與無欲": "第三列の上下：欲と離欲",
      "左格：怒氣升起": "左のコマ：怒りが生じる",
      "右格：怒氣消融": "右のコマ：怒りが消えていく",
      "彼岸": "彼岸",
      "十結": "十結",
      "凡夫": "凡夫",
      "初果": "初果",
      "二果": "二果",
      "三果": "三果",
      "四果": "四果",
      "須陀洹": "預流",
      "斯陀含": "一来",
      "阿那含": "不還",
      "阿羅漢": "阿羅漢",
      "三結": "三結",
      "身見": "有身見",
      "戒取": "戒禁取",
      "戒禁取": "戒禁取",
      "色愛": "色愛",
      "無色愛": "無色愛",
      "憍慢": "慢",
      "慢": "慢",
      "掉": "掉挙",
      "掉舉": "掉挙",
      "無明": "無明",
      "四種姓": "四つの階級",
      "剎帝利": "クシャトリヤ",
      "婆羅門": "婆羅門",
      "居士": "居士",
      "首陀羅": "シュードラ",
      "黃藍花": "黄藍花",
      "邠陀利花": "邠陀利花",
      "柔軟沙門": "柔軟なる沙門",
      "柔軟中柔軟沙門": "柔軟なる沙門の中でも柔軟なる沙門",
      "安隱處": "安らかな居場所",
      "五受陰": "五取蘊",
      "五上分結": "五上分結",
      "五下分結": "五下分結",
      "無貪": "貪りなし",
      "無瞋": "怒りなし",
      "無癡": "迷いなし",
      "貪愛": "渇愛",
      "貪": "貪",
      "瞋": "瞋",
      "念": "念",
      "擇法": "択法",
      "精進": "精進",
      "喜": "喜",
      "息": "軽安",
      "定": "定",
      "捨": "捨",
      "1 念": "1 念",
      "2 擇法": "2 択法",
      "3 精進": "3 精進",
      "4 喜": "4 喜",
      "5 息": "5 軽安",
      "6 定": "6 定",
      "7 捨": "7 捨",
      "抓住刺藤，心生煩惱": "とげの蔓をつかみ、心に煩いが生じる",
      "抓到水果，心生歡喜": "果物をつかみ、心に喜びが生じる",
      "放下刺藤，心歸平靜": "とげの蔓を手放し、心が静まる",
      "紅潤飽滿的蘋果": "赤く実った林檎",
      "脹相、青瘀相（初期變化）": "膨張相・青瘀相（初期の変化）",
      "壞相、血塗相": "壊相・血塗相",
      "噉相、散相（被啃食與分解）": "噉相・散相（食べられ、分解される）",
      "骨相、白骨相（只剩骨架）": "骨相・白骨相（骨だけが残る）",
      "燒相、灰土相（回歸大地）": "焼相・灰土相（土に還る）",
      "樂顛倒-以苦為樂": "楽顛倒――苦を楽と思う",
      "受念處-觀受是苦": "受念処――感受の苦を観る",
      "四聖諦-離苦解脫": "四聖諦――苦からの解脱",
      "POPPING": "ぱん！",
      "骨架(地)": "骨格（地）",
      "液體(水)": "液体（水）",
      "溫暖(火)": "温かさ（火）",
      "氣流(風)": "気流（風）",
      "脹相、青瘀相(初期變化)": "膨張相・青瘀相（初期の変化）",
      "噉相、散相(被啃食與分解)": "噉相・散相（食べられ、分解される）",
      "骨相、白骨相(只剩骨架)": "骨相・白骨相（骨だけが残る）",
      "燒相、灰土相(回歸大地)": "焼相・灰土相（土に還る）"
    },
    "stringMap": {
      "A Wandering Mind Is an Unhappy Mind": "心がさまようと、人は幸せではない",
      "Matthew A. Killingsworth* and Daniel T. Gilbert": "Matthew A. Killingsworth* and Daniel T. Gilbert",
      "專注當下\n才會快樂": "今ここに気づく\n幸せはそこから",
      "快轉": "早送り",
      "離別": "別れ",
      "倒退": "巻き戻し",
      "專心走路": "歩みに気づく",
      "靜靜站立": "静かに立つ",
      "端正坐著": "姿勢を正して坐る",
      "閉眼入睡": "目を閉じて眠る",
      "早晨睜開眼睛": "朝、目を覚ます",
      "行": "歩く",
      "住": "立つ",
      "坐": "坐る",
      "臥": "臥す",
      "寤": "目覚める",
      "吸氣": "息を吸う",
      "呼氣": "息を吐く",
      "淨": "浄",
      "常": "常",
      "樂": "楽",
      "我": "我",
      "四顛倒": "四顛倒",
      "淨顛倒": "浄顛倒",
      "不放逸": "不放逸",
      "放逸：掉舉追悔蓋": "放逸：掉挙と後悔の蓋",
      "放逸：惛沉睡眠蓋": "放逸：昏沈と眠気の蓋",
      "骨架（地）": "骨格（地）",
      "液體（水）": "液体（水）",
      "溫暖（火）": "温かさ（火）",
      "氣流（風）": "気流（風）",
      "觀身不淨": "観身不浄",
      "觀受是苦": "観受是苦",
      "觀心無常": "観心無常",
      "觀法無我": "観法無我",
      "貪欲": "貪欲",
      "欲貪": "欲貪",
      "瞋恚": "瞋恚",
      "惛沉": "昏沈",
      "掉悔": "掉挙・後悔",
      "疑": "疑い",
      "心念處觀測站": "心念処の観測所",
      "觀測重點：\n☑ 身體\n☑ 感受\n☑ 想法\n☑ 心念\n☑ 自己\n☑ 他人": "観測すること：\n☑ 体\n☑ 感受\n☑ 思い\n☑ 心の状態\n☑ 自分\n☑ 他者",
      "觀測日誌": "観測日誌",
      "記錄": "記録",
      "覺的圖鑑": "感受の図鑑",
      "感受有很多種，\n我們一起來認識它們，\n便知就能不被牽著走！": "感受にはいろいろな種類があるよ。\n一緒に見分けてみよう。\nただ知れば、振り回されない！",
      "1.身與心": "1.体と心",
      "2.食與無食": "2.世俗と非俗",
      "3.欲與無欲": "3.欲と離欲",
      "身體不適的苦受": "体のつらい感受",
      "心情難過的苦受": "心のつらい感受",
      "感官的樂受": "感覚の楽しさ",
      "出世間的清淨受": "世俗を離れた清らかな感受",
      "伴隨欲望的樂受": "欲を伴う楽しさ",
      "放下執著的樂受": "執着を手放した楽しさ",
      "便知": "ただ知る",
      "便知！": "ただ知る！",
      "便知墨水": "ただ知るインク",
      "樂顛倒—以苦為樂": "楽顛倒――苦を楽と思う",
      "受念處—觀受是苦": "受念処――観受是苦",
      "四聖諦—離苦解脫": "四聖諦――苦からの解脱",
      "樂受生起": "楽しい感受が生じる",
      "便知樂受生起": "楽しい感受を、ただ知る",
      "苦受生起": "苦しい感受が生じる",
      "便知苦受生起": "苦しい感受を、ただ知る",
      "時間暫停": "ひととき、立ち止まる",
      "向內看": "内を観る",
      "向外看": "外を観る",
      "苦受": "苦受",
      "樂受": "楽受",
      "憂受": "憂いの感受",
      "喜受": "喜びの感受",
      "怒氣升起": "怒りが生じる",
      "喜悅生起": "喜びが生じる",
      "怒氣消融": "怒りが消えていく",
      "1念": "1 念",
      "2擇法": "2 択法",
      "3精進": "3 精進",
      "4喜": "4 喜",
      "5息": "5 軽安",
      "6定": "6 定",
      "7捨": "7 捨",
      "前四格：飽滿、發脹、腐壞、啃食": "最初の四コマ：実り、膨張、腐敗、食べられる",
      "後兩格：果核與灰土": "後の二コマ：芯と土",
      "左格：樂顛倒": "左のコマ：楽顛倒",
      "中格：觀受是苦": "中央のコマ：観受是苦",
      "右格：離苦解脫": "右のコマ：苦からの解脱",
      "左格：樂受生起": "左のコマ：楽受の生起",
      "右格：便知樂受生起": "右のコマ：楽受の生起を知る",
      "左格：苦受生起": "左のコマ：苦受の生起",
      "右格：便知苦受生起": "右のコマ：苦受の生起を知る",
      "第一欄上下對照：身與心": "第一列の上下：体と心",
      "第二欄上下對照：食與無食": "第二列の上下：世俗と非俗",
      "第三欄上下對照：欲與無欲": "第三列の上下：欲と離欲",
      "左格：怒氣升起": "左のコマ：怒りが生じる",
      "右格：怒氣消融": "右のコマ：怒りが消えていく",
      "彼岸": "彼岸",
      "十結": "十結",
      "凡夫": "凡夫",
      "初果": "初果",
      "二果": "二果",
      "三果": "三果",
      "四果": "四果",
      "須陀洹": "預流",
      "斯陀含": "一来",
      "阿那含": "不還",
      "阿羅漢": "阿羅漢",
      "三結": "三結",
      "身見": "有身見",
      "戒取": "戒禁取",
      "戒禁取": "戒禁取",
      "色愛": "色愛",
      "無色愛": "無色愛",
      "憍慢": "慢",
      "慢": "慢",
      "掉": "掉挙",
      "掉舉": "掉挙",
      "無明": "無明",
      "四種姓": "四つの階級",
      "剎帝利": "クシャトリヤ",
      "婆羅門": "婆羅門",
      "居士": "居士",
      "首陀羅": "シュードラ",
      "黃藍花": "黄藍花",
      "邠陀利花": "邠陀利花",
      "柔軟沙門": "柔軟なる沙門",
      "柔軟中柔軟沙門": "柔軟なる沙門の中でも柔軟なる沙門",
      "安隱處": "安らかな居場所",
      "五受陰": "五取蘊",
      "五上分結": "五上分結",
      "五下分結": "五下分結",
      "無貪": "貪りなし",
      "無瞋": "怒りなし",
      "無癡": "迷いなし",
      "彼岸是什麼": "彼岸とは",
      "學習佛法的過程中，經常會聽到一個詞，叫做「度過生死河流，到達彼岸」。": "仏法を学んでいると、「生死の川を渡り、彼岸に至る」という言葉を、よく耳にします。",
      "很多讀者可能會好奇：「到底要修到什麼程度，才算是真正到了彼岸呢？": "どこまで修行すれば、本当に彼岸に着いたと言えるのだろう。",
      "到了彼岸之後，是不是會飛天遁地，或者跑到某個神祕的仙境呢？」": "着いたら、空を飛んだり、地中に潜ったり、どこか不思議な仙境へ行くのだろうか。そんな疑問をもつ方もいるでしょう。",
      "其實，佛陀的智慧大弟子舍利弗，曾給過一個非常明確又踏實的答案。": "実は、智慧第一といわれる仏弟子サーリプッタは、とても明確で、地に足のついた答えを示しました。",
      "他說：「所謂涅槃，也就是到彼岸，": "涅槃、つまり彼岸に至るとは、",
      "就是貪欲永盡、瞋恚永盡、愚癡永盡，一切諸煩惱永盡。」": "貪りが永遠に尽き、怒りが永遠に尽き、迷いが永遠に尽き、あらゆる煩悩が尽きることなのです。",
      "斷開十結": "十結を断つ",
      "許多人以為，佛教的「涅槃」或「滅諦」，": "仏教の「涅槃」や「滅諦」とは、",
      "是獲得某種神奇的超能力，或是飛昇到某個神祕的地方。": "不思議な超能力を得たり、神秘的な場所へ昇ったりすることだと思う人もいます。",
      "但其實，解脫的重點不在於「獲得」什麼，反而是「捨去」什麼。": "けれども、解脱で大切なのは、何かを「手に入れる」ことより、何を「手放す」か、ということです。",
      "這是一場徹頭徹尾的「減法淨化工程」。": "心の引き算によって、すみずみまで清めていく営みなのです。",
      "真正的解脫，就是精確且不可逆轉地，": "本当の解脱とは、私たちを生死の輪廻につなぎとめる、",
      "切斷將我們綁在生死輪迴中的十條心理鎖鏈。這在佛法中，被稱為「十結」。": "十本の心の鎖を、確かに、後戻りできないかたちで断つこと。仏法では、これを「十結」と呼びます。",
      "它們包含了將我們綁在欲界的「五下分結」：身見、戒取、疑、貪欲、瞋恚；": "そこには、私たちを欲界につなぐ「五下分結」があります。有身見、戒禁取、疑い、欲望、怒りです。",
      "以及潛藏在更深層意識中的五上分結：色愛、無色愛、憍慢、掉舉、無明。": "さらに、心の深いところに潜む「五上分結」。色への愛着、無色への愛着、慢、掉挙、無明です。",
      "這條切斷鎖鏈的道路，對所有人都是敞開的。": "この鎖を断っていく道は、誰にでも開かれています。",
      "在《長阿含經·初小緣經》中，佛陀打破了當時社會的種姓階級神話。": "『長阿含経』の「初小縁経」で、仏陀は、当時の社会の階級をめぐる思い込みを打ち破りました。",
      "他宣告：不論是出身於高貴的剎帝利、婆羅門，還是平民的居士、首陀羅；": "王族のクシャトリヤや婆羅門に生まれた人も、一般の居士や隷民に生まれた人も、",
      "同一條修行路": "同じ修行の道",
      "只要能篤信佛、法、僧三寶，成就聖戒，": "仏・法・僧の三宝を深く信じ、聖なる戒を成就すれば、",
      "都能平等地進入「四向四果」的修行階位。": "等しく、四向四果という修行の段階に進めるのです。",
      "這不僅是客觀衡量修證境界的標準，更是佛教眾生平等理念的最具體實踐。": "これは、修行の到達を客観的に確かめる目安であるとともに、すべての人を平等とする仏教の考えを、具体的に示しています。",
      "因為真正的尊貴，來自於內心的淨化，而非外在的血統。": "本当の尊さは、血筋ではなく、内なる心の清らかさから生まれるからです。",
      "凡夫繞柱": "柱を巡る凡夫",
      "凡夫就像一隻狗，被名為「貪愛」的皮帶，": "凡夫は、「渇愛」という綱によって、",
      "緊緊拴在代表我們身心的「五受陰」這根柱子上。": "私たちの心身を表す「五取蘊」という柱に、しっかりつながれた犬のようなものです。",
      "無論怎麼用力奔跑，都只能盲目地繞著圈圈，不斷在生死之流中輪迴。": "どれほど懸命に走っても、ただぐるぐる回り、生死の流れの中を巡り続けます。",
      "初果須陀洹": "初果・預流",
      "解脫的第一關，稱為初果「須陀洹」。": "解脱の第一の関門は、初果の「須陀洹」、すなわち預流果です。",
      "修行人在這裡斷了前三個結：破除了以為有恆常自我的「身見」，": "ここで、修行者は最初の三つの結を断ちます。変わらない自己があると思う「有身見」を破り、",
      "不再迷信盲目儀式的「戒禁取」，以及斷除了對真理的「疑」。": "儀式を盲信する「戒禁取」を離れ、真理への「疑い」を断ちます。",
      "這就像那隻被拴在柱子上的狗，終於被智慧之劍切斷了皮帶，不再盲目打轉。": "柱につながれた犬の綱を、智慧の剣がついに断ち、もう、やみくもに回らなくなるようなものです。",
      "佛陀形容初果聖者就像是「黃藍花」，": "仏陀は、初果の聖者を「黄藍花」にたとえています。",
      "即使在早晨被採摘，到了晚上依然能繼續生長發育。": "朝に摘まれても、夕方には、なお成長していく花です。",
      "這象徵著他們道心堅固，生生不息，已步入解脫之流，絕對不再墮入三惡道。": "これは、その道心が揺るがず、絶えず育つことを表します。解脱の流れに入り、三悪道に堕ちることは、もうありません。",
      "最多只需在天上與人間往返受生七次，就必定能抵達苦的盡頭，證得涅槃。": "天と人の世界に生まれることが、どれほど長くても七回以内に、必ず苦の終わりに至り、涅槃を実現します。",
      "欲貪與瞋恚": "欲望と怒り",
      "凡夫的心，常常被兩股強大的力量干擾。": "凡夫の心は、二つの強い力によって、よく乱されます。",
      "第一個是「欲貪」。它就像在純淨的水中，混入了鮮豔的染料。": "一つめは「欲望」。澄んだ水に、鮮やかな染料を混ぜるようなものです。",
      "貪愛雖然看起來色彩繽紛、充滿誘惑，": "貪る思いは、色とりどりで、魅力的に見えても、",
      "卻會讓內心失去清澈度，蒙蔽我們看清真相的雙眼。": "心の透明さを失わせ、本当の姿を見る目を曇らせます。",
      "第二個是「瞋恚」。它就像是在水盆底下猛烈燃燒的烈火。": "二つめは「怒り」。水鉢の下で、激しく燃える火のようなものです。",
      "當人發怒時，內心就像沸水一樣翻騰冒泡，根本無法平靜下來看清事實。": "怒っていると、心は熱湯のように沸き立ち、泡立ち、落ち着いて事実を見ることができません。",
      "二果斯陀含": "二果・一来",
      "解脫的第二關，是二果「斯陀含」。修行人除了斷除前三結，": "第二の関門は、二果の「斯陀含」、すなわち一来果です。最初の三結を断つだけでなく、",
      "更大幅消減了「欲貪」與「瞋恚」這兩股驅動力。": "欲望と怒りという二つの力を、大きく弱めています。",
      "如果說凡夫的情緒像沸騰的濁水，那二果聖者就像是被抽去了底下的烈火。": "凡夫の感情が、沸き立つ濁り水のようだとすれば、二果の聖者は、下から燃やしていた火を取り除いたようなものです。",
      "即使偶爾還有情緒的微波，也只像是溫水，很快就會平靜冷卻。": "ときどき感情のさざ波が立っても、ぬるい水のように、ほどなく静まり、冷めていきます。",
      "佛陀以「邠陀利花」比喻二果聖者。花在清晨剖開，到傍晚便枯萎。": "仏陀は、二果の聖者を「邠陀利花」にたとえます。朝に花を開き、夕方にはしぼむ花です。",
      "這象徵著他們在輪迴中受苦的時日已經極其短暫了，": "輪廻の中で苦しむ日々が、もう、とても短いことを表しています。",
      "最多只需在天上與人間往返受生一次，就能抵達解脫的終點。": "多くても、天と人の世界へ、あと一度生まれるだけで、解脱の終着点に至ります。",
      "三果阿那含": "三果・不還",
      "解脫的第三關，是三果「阿那含」。在這裡，修行人迎來了巨大的昇華。": "第三の関門は、三果の「阿那含」、すなわち不還果です。ここで、修行者は大きな高まりを迎えます。",
      "他們徹底斷除了「欲貪」與「瞋恚」，": "欲望と怒りを、すっかり断ち、",
      "將把人綁在欲界的五條粗重鎖鏈「五下分結」全數斷盡。": "人を欲界につなぐ五本の重い鎖、「五下分結」を、ことごとく断ち切っています。",
      "佛陀形容這個境界叫做「斷關」，": "仏陀は、この境地を「関を断つ」と表します。",
      "就像是打破了將眾生關在欲界牢籠裡的那道門閂。": "生きものを欲界の牢につなぎとめていた、門のかんぬきを壊すようなものです。",
      "佛陀也稱呼他們為「柔軟沙門」。因為三果聖者的心性已徹底調柔，": "また、「柔軟なる沙門」とも呼ばれます。三果の聖者の心は、すっかり柔らかく調えられ、",
      "永遠不再被欲界的粗重煩惱與情緒所激盪。": "欲界の重い煩悩や感情に、もう揺さぶられないからです。",
      "他們在此生結束後，將直接迎向清淨的高層天界，": "この命を終えると、清らかな高い天の世界へ生まれ、",
      "永遠不會再回到這個充滿煩惱的世間。": "煩悩の多いこの世には、二度と戻ってきません。",
      "四果阿羅漢": "四果・阿羅漢",
      "最後一關，是四果「阿羅漢」。": "最後の関門は、四果の「阿羅漢」です。",
      "在這裡，修行人運用極細微的智慧，拔除了最後五條隱形的絲線「五上分結」，": "修行者は、ごく精妙な智慧によって、最後の見えない五本の糸、「五上分結」を抜き去ります。",
      "包含對「色界」與「無色界」高深禪定的貪愛（色愛與無色愛），": "それは、色界と無色界の深い禅定への愛着である、色愛と無色愛、",
      "微細的心靈動盪（掉舉）、潛在的自我優越感（慢），": "心のかすかな動揺である掉挙、ひそかな自己への高ぶりである慢、",
      "以及最深層的盲點（無明）。十結全斷，這場解脫的減法工程終於完成。": "そして、最も奥にある見えない盲点、無明です。十結がすべて断たれ、解脱の引き算が、ついに完成します。",
      "就如同被閃電截斷了樹冠的棕櫚樹，煩惱永遠不再生長。": "雷によって頂を断たれた椰子の木のように、煩悩は、もう生えてきません。",
      "佛陀尊稱他們為柔軟中柔軟沙門。這代表他們的心智已徹底卸下所有重擔，": "仏陀は、「柔軟なる沙門の中でも、さらに柔軟なる沙門」とたたえます。心が、すべての荷をすっかり下ろし、",
      "達到了最極致的清淨、無著與絕對的自由。": "この上なく清らかで、何にもとらわれない自由に至ったことを表しています。",
      "現世安隱": "今の世での安らぎ",
      "或許有些讀者看到這裡會覺得：「斷除十結、不再輪迴，": "ここまで読んで、「十結を断ち、もう輪廻しないなんて、",
      "聽起來實在太遙遠了。甚至，我連到底有沒有來世都不知道！」": "ずいぶん遠い話だ。そもそも、来世があるかどうかもわからない」と思う方もいるでしょう。",
      "其實，早在兩千多年前，佛陀對「伽藍人」開示時，": "実は、二千年以上も前、仏陀がカーラーマの人々に教えを説いたとき、",
      "就給出了一個非常貼近人性的答案。佛陀說：我們不需要盲目迷信，": "人の心に寄り添う答えを示していました。何でも、むやみに信じる必要はありません。",
      "只要去親自驗證「什麼對自己當下有益」就可以了。": "今、自分にとって何がよいことなのかを、自分で確かめていけばよいのです。",
      "如果我們先放下對來世或升天的討論，": "来世や天への生まれ変わりについての議論を、いったん脇に置いてみましょう。",
      "光是能在「此生此世」減少貪欲、瞋恚與愚癡，": "ただ、この一生、この今の世で、貪り、怒り、迷いを減らすだけでも、",
      "我們就不會因為作惡而受苦，並且能與眾生無諍，內心充滿無濁的歡悅。": "悪をなして苦しむことを避け、生きものたちと争わず、濁りのない喜びを心に満たせます。",
      "這份因為「不作惡、不貪、不瞋」而帶來的清明與自在，": "悪をなさず、貪らず、怒らないことから生まれる、この明晰さと自由さこそ、",
      "就是我們在現代高壓生活中，隨時可以抵達的「心理舒適圈」（安隱處）。": "慌ただしい現代の暮らしの中でも、いつでも帰れる、心の安らかな居場所なのです。",
      "解脫，從來不僅是死後的去向；": "解脱は、死んだあとの行き先だけを語るものではありません。",
      "只要我們願意開始這場心靈的減法工程，當下，就是最美的彼岸。": "心の引き算を始めようとするなら、今この場所が、いちばん美しい彼岸になります。",
      "製作說明｜溫柔的起點": "制作について｜経蔵への入り口",
      "本繪本所呈現的內容，係以《增壹阿含經》卷二十〈聲聞品第二十八〉第七經為主，參照相關阿含經典與《相應部》所製作。": "この絵本は、『増一阿含経』巻二十「声聞品第二十八」第七経を中心に、関連する阿含経典と『相応部』を参照して制作しました。",
      "為了讓讀者更親近佛法，我們以圖文並茂的方式，用白話語言說明經意。": "読者の皆さんに仏法を身近に感じていただけるよう、絵とやさしい言葉で、経の意味を説明しています。",
      "然而，繪本的詮釋難免簡略，無法完全涵蓋原經的深義。解讀仍請以原經文為準。": "ただし、絵本の解釈は簡略であり、原経の深い意味をすべて表すことはできません。解釈の基準は、原経典に置いてください。",
      "我們誠摯地鼓勵讀者參閱原經文，細細品味佛陀的智慧與慈悲。": "ぜひ原経典を参照し、仏陀の智慧と思いやりを、ゆっくり味わっていただきたいと思います。 日本語の対照はSuttaCentralの関西パーリ語実習会訳、漢訳原典は東京大学SAT大正新脩大蔵経をご参照ください。",
      "也希望這本繪本能成為您走入經藏的起點。": "この絵本が、皆さんの経蔵への入り口となれば幸いです。",
      "貪愛": "渇愛",
      "貪": "貪",
      "瞋": "瞋",
      "念": "念",
      "擇法": "択法",
      "精進": "精進",
      "喜": "喜",
      "息": "軽安",
      "定": "定",
      "捨": "捨",
      "1 念": "1 念",
      "2 擇法": "2 択法",
      "3 精進": "3 精進",
      "4 喜": "4 喜",
      "5 息": "5 軽安",
      "6 定": "6 定",
      "7 捨": "7 捨",
      "抓住刺藤，心生煩惱": "とげの蔓をつかみ、心に煩いが生じる",
      "抓到水果，心生歡喜": "果物をつかみ、心に喜びが生じる",
      "放下刺藤，心歸平靜": "とげの蔓を手放し、心が静まる",
      "紅潤飽滿的蘋果": "赤く実った林檎",
      "脹相、青瘀相（初期變化）": "膨張相・青瘀相（初期の変化）",
      "壞相、血塗相": "壊相・血塗相",
      "噉相、散相（被啃食與分解）": "噉相・散相（食べられ、分解される）",
      "骨相、白骨相（只剩骨架）": "骨相・白骨相（骨だけが残る）",
      "燒相、灰土相（回歸大地）": "焼相・灰土相（土に還る）",
      "樂顛倒-以苦為樂": "楽顛倒――苦を楽と思う",
      "受念處-觀受是苦": "受念処――感受の苦を観る",
      "四聖諦-離苦解脫": "四聖諦――苦からの解脱",
      "POPPING": "ぱん！",
      "骨架(地)": "骨格（地）",
      "液體(水)": "液体（水）",
      "溫暖(火)": "温かさ（火）",
      "氣流(風)": "気流（風）",
      "脹相、青瘀相(初期變化)": "膨張相・青瘀相（初期の変化）",
      "噉相、散相(被啃食與分解)": "噉相・散相（食べられ、分解される）",
      "骨相、白骨相(只剩骨架)": "骨相・白骨相（骨だけが残る）",
      "燒相、灰土相(回歸大地)": "焼相・灰土相（土に還る）"
    },
    "rubyLabels": {
      "A Wandering Mind Is an Unhappy Mind": "<ruby>心<rt>こころ</rt></ruby>がさまようと、人は幸せではない",
      "專注當下\n才會快樂": "今ここに気づく<br>幸せはそこから",
      "快轉": "早送り",
      "離別": "別れ",
      "倒退": "巻き戻し",
      "專心走路": "歩みに気づく",
      "靜靜站立": "静かに立つ",
      "端正坐著": "姿勢を正して坐る",
      "閉眼入睡": "目を閉じて眠る",
      "早晨睜開眼睛": "朝、目を覚ます",
      "行": "歩く",
      "住": "立つ",
      "坐": "坐る",
      "臥": "臥す",
      "寤": "目覚める",
      "吸氣": "息を吸う",
      "呼氣": "息を吐く",
      "淨": "<ruby>浄<rt>じょう</rt></ruby>",
      "常": "<ruby>常<rt>じょう</rt></ruby>",
      "樂": "<ruby>楽<rt>らく</rt></ruby>",
      "我": "<ruby>我<rt>が</rt></ruby>",
      "四顛倒": "<ruby>四顛倒<rt>してんどう</rt></ruby>",
      "淨顛倒": "<ruby>浄顛倒<rt>じょうてんどう</rt></ruby>",
      "不放逸": "<ruby>不放逸<rt>ふほういつ</rt></ruby>",
      "放逸：掉舉追悔蓋": "<ruby>放逸<rt>ほういつ</rt></ruby>：<ruby>掉挙<rt>じょうこ</rt></ruby>と<ruby>後悔<rt>こうかい</rt></ruby>の蓋",
      "放逸：惛沉睡眠蓋": "<ruby>放逸<rt>ほういつ</rt></ruby>：<ruby>昏沈<rt>こんじん</rt></ruby>と眠気の蓋",
      "骨架（地）": "<ruby>骨格<rt>こっかく</rt></ruby>（<ruby>地<rt>ち</rt></ruby>）",
      "液體（水）": "<ruby>液体<rt>えきたい</rt></ruby>（<ruby>水<rt>すい</rt></ruby>）",
      "溫暖（火）": "温かさ（<ruby>火<rt>か</rt></ruby>）",
      "氣流（風）": "<ruby>気流<rt>きりゅう</rt></ruby>（<ruby>風<rt>ふう</rt></ruby>）",
      "觀身不淨": "<ruby>観身不浄<rt>かんしんふじょう</rt></ruby>",
      "觀受是苦": "<ruby>観受是苦<rt>かんじゅぜく</rt></ruby>",
      "觀心無常": "<ruby>観心無常<rt>かんしんむじょう</rt></ruby>",
      "觀法無我": "<ruby>観法無我<rt>かんぽうむが</rt></ruby>",
      "貪欲": "<ruby>貪欲<rt>とんよく</rt></ruby>",
      "欲貪": "<ruby>欲貪<rt>よくとん</rt></ruby>",
      "瞋恚": "<ruby>瞋恚<rt>しんに</rt></ruby>",
      "惛沉": "<ruby>昏沈<rt>こんじん</rt></ruby>",
      "掉悔": "<ruby>掉挙<rt>じょうこ</rt></ruby>・<ruby>後悔<rt>こうかい</rt></ruby>",
      "疑": "<ruby>疑い<rt>うたがい</rt></ruby>",
      "心念處觀測站": "<ruby>心念処<rt>しんねんじょ</rt></ruby>の<ruby>観測<rt>かんそく</rt></ruby>所",
      "觀測重點：\n☑ 身體\n☑ 感受\n☑ 想法\n☑ 心念\n☑ 自己\n☑ 他人": "<ruby>観測<rt>かんそく</rt></ruby>すること：<br>☑ <ruby>体<rt>からだ</rt></ruby><br>☑ <ruby>感受<rt>かんじゅ</rt></ruby><br>☑ 思い<br>☑ <ruby>心<rt>こころ</rt></ruby>の状態<br>☑ 自分<br>☑ 他者",
      "觀測日誌": "<ruby>観測<rt>かんそく</rt></ruby><ruby>日誌<rt>にっし</rt></ruby>",
      "記錄": "<ruby>記録<rt>きろく</rt></ruby>",
      "覺的圖鑑": "<ruby>感受<rt>かんじゅ</rt></ruby>の<ruby>図鑑<rt>ずかん</rt></ruby>",
      "感受有很多種，\n我們一起來認識它們，\n便知就能不被牽著走！": "<ruby>感受<rt>かんじゅ</rt></ruby>にはいろいろな種類があるよ。<br>一緒に見分けてみよう。<br>ただ知れば、振り回されない！",
      "1.身與心": "1.<ruby>体<rt>からだ</rt></ruby>と<ruby>心<rt>こころ</rt></ruby>",
      "2.食與無食": "2.<ruby>世俗<rt>せぞく</rt></ruby>と<ruby>非俗<rt>ひぞく</rt></ruby>",
      "3.欲與無欲": "3.<ruby>欲<rt>よく</rt></ruby>と<ruby>離欲<rt>りよく</rt></ruby>",
      "身體不適的苦受": "<ruby>体<rt>からだ</rt></ruby>のつらい<ruby>感受<rt>かんじゅ</rt></ruby>",
      "心情難過的苦受": "<ruby>心<rt>こころ</rt></ruby>のつらい<ruby>感受<rt>かんじゅ</rt></ruby>",
      "感官的樂受": "感覚の<ruby>楽しさ<rt>たのしさ</rt></ruby>",
      "出世間的清淨受": "<ruby>世俗<rt>せぞく</rt></ruby>を離れた清らかな<ruby>感受<rt>かんじゅ</rt></ruby>",
      "伴隨欲望的樂受": "<ruby>欲<rt>よく</rt></ruby>を伴う<ruby>楽しさ<rt>たのしさ</rt></ruby>",
      "放下執著的樂受": "<ruby>執着<rt>しゅうじゃく</rt></ruby>を手放した<ruby>楽しさ<rt>たのしさ</rt></ruby>",
      "便知": "ただ<ruby>知る<rt>しる</rt></ruby>",
      "便知！": "ただ<ruby>知る<rt>しる</rt></ruby>！",
      "便知墨水": "ただ<ruby>知る<rt>しる</rt></ruby>インク",
      "樂顛倒—以苦為樂": "<ruby>楽<rt>らく</rt></ruby>顛倒――苦を<ruby>楽<rt>らく</rt></ruby>と思う",
      "受念處—觀受是苦": "<ruby>受念処<rt>じゅねんじょ</rt></ruby>――<ruby>観受是苦<rt>かんじゅぜく</rt></ruby>",
      "四聖諦—離苦解脫": "四聖諦――苦からの解脱",
      "樂受生起": "<ruby>楽しい<rt>たのしい</rt></ruby><ruby>感受<rt>かんじゅ</rt></ruby>が生じる",
      "便知樂受生起": "<ruby>楽しい<rt>たのしい</rt></ruby><ruby>感受<rt>かんじゅ</rt></ruby>を、ただ<ruby>知る<rt>しる</rt></ruby>",
      "苦受生起": "<ruby>苦しい<rt>くるしい</rt></ruby><ruby>感受<rt>かんじゅ</rt></ruby>が生じる",
      "便知苦受生起": "<ruby>苦しい<rt>くるしい</rt></ruby><ruby>感受<rt>かんじゅ</rt></ruby>を、ただ<ruby>知る<rt>しる</rt></ruby>",
      "時間暫停": "ひととき、立ち止まる",
      "向內看": "内を観る",
      "向外看": "外を観る",
      "苦受": "<ruby>苦受<rt>くじゅ</rt></ruby>",
      "樂受": "<ruby>楽受<rt>らくじゅ</rt></ruby>",
      "憂受": "憂いの<ruby>感受<rt>かんじゅ</rt></ruby>",
      "喜受": "<ruby>喜び<rt>よろこび</rt></ruby>の<ruby>感受<rt>かんじゅ</rt></ruby>",
      "怒氣升起": "<ruby>怒り<rt>いかり</rt></ruby>が生じる",
      "喜悅生起": "<ruby>喜び<rt>よろこび</rt></ruby>が生じる",
      "怒氣消融": "<ruby>怒り<rt>いかり</rt></ruby>が消えていく",
      "1念": "1 <ruby>念<rt>ねん</rt></ruby>",
      "2擇法": "2 <ruby>択法<rt>たくほう</rt></ruby>",
      "3精進": "3 <ruby>精進<rt>しょうじん</rt></ruby>",
      "4喜": "4 <ruby>喜<rt>き</rt></ruby>",
      "5息": "5 <ruby>軽安<rt>きょうあん</rt></ruby>",
      "6定": "6 <ruby>定<rt>じょう</rt></ruby>",
      "7捨": "7 <ruby>捨<rt>しゃ</rt></ruby>",
      "前四格：飽滿、發脹、腐壞、啃食": "最初の四コマ：実り、膨張、腐敗、食べられる",
      "後兩格：果核與灰土": "後の二コマ：芯と土",
      "左格：樂顛倒": "左のコマ：<ruby>楽<rt>らく</rt></ruby>顛倒",
      "中格：觀受是苦": "中央のコマ：<ruby>観受是苦<rt>かんじゅぜく</rt></ruby>",
      "右格：離苦解脫": "右のコマ：苦からの解脱",
      "左格：樂受生起": "左のコマ：<ruby>楽受<rt>らくじゅ</rt></ruby>の生起",
      "右格：便知樂受生起": "右のコマ：<ruby>楽受<rt>らくじゅ</rt></ruby>の生起を<ruby>知る<rt>しる</rt></ruby>",
      "左格：苦受生起": "左のコマ：<ruby>苦受<rt>くじゅ</rt></ruby>の生起",
      "右格：便知苦受生起": "右のコマ：<ruby>苦受<rt>くじゅ</rt></ruby>の生起を<ruby>知る<rt>しる</rt></ruby>",
      "第一欄上下對照：身與心": "第一列の上下：<ruby>体<rt>からだ</rt></ruby>と<ruby>心<rt>こころ</rt></ruby>",
      "第二欄上下對照：食與無食": "第二列の上下：<ruby>世俗<rt>せぞく</rt></ruby>と<ruby>非俗<rt>ひぞく</rt></ruby>",
      "第三欄上下對照：欲與無欲": "第三列の上下：<ruby>欲<rt>よく</rt></ruby>と<ruby>離欲<rt>りよく</rt></ruby>",
      "左格：怒氣升起": "左のコマ：<ruby>怒り<rt>いかり</rt></ruby>が生じる",
      "右格：怒氣消融": "右のコマ：<ruby>怒り<rt>いかり</rt></ruby>が消えていく",
      "彼岸": "<ruby>彼岸<rt>ひがん</rt></ruby>",
      "十結": "<ruby>十結<rt>じっけつ</rt></ruby>",
      "凡夫": "<ruby>凡夫<rt>ぼんぷ</rt></ruby>",
      "初果": "<ruby>初果<rt>しょか</rt></ruby>",
      "二果": "<ruby>二果<rt>にか</rt></ruby>",
      "三果": "<ruby>三果<rt>さんか</rt></ruby>",
      "四果": "<ruby>四果<rt>しか</rt></ruby>",
      "須陀洹": "<ruby>預流<rt>よる</rt></ruby>",
      "斯陀含": "<ruby>一来<rt>いちらい</rt></ruby>",
      "阿那含": "<ruby>不還<rt>ふげん</rt></ruby>",
      "阿羅漢": "<ruby>阿羅漢<rt>あらかん</rt></ruby>",
      "三結": "<ruby>三結<rt>さんけつ</rt></ruby>",
      "身見": "<ruby>有身見<rt>うしんけん</rt></ruby>",
      "戒取": "<ruby>戒禁取<rt>かいごんじゅ</rt></ruby>",
      "戒禁取": "<ruby>戒禁取<rt>かいごんじゅ</rt></ruby>",
      "色愛": "<ruby>色愛<rt>しきあい</rt></ruby>",
      "無色愛": "<ruby>無色愛<rt>むしきあい</rt></ruby>",
      "憍慢": "<ruby>慢<rt>まん</rt></ruby>",
      "慢": "<ruby>慢<rt>まん</rt></ruby>",
      "掉": "<ruby>掉挙<rt>じょうこ</rt></ruby>",
      "掉舉": "<ruby>掉挙<rt>じょうこ</rt></ruby>",
      "無明": "<ruby>無明<rt>むみょう</rt></ruby>",
      "四種姓": "四つの階級",
      "婆羅門": "<ruby>婆羅門<rt>ばらもん</rt></ruby>",
      "居士": "<ruby>居士<rt>こじ</rt></ruby>",
      "黃藍花": "<ruby>黄藍花<rt>こうらんげ</rt></ruby>",
      "邠陀利花": "<ruby>邠陀利花<rt>ふんだりけ</rt></ruby>",
      "柔軟沙門": "柔軟なる沙門",
      "柔軟中柔軟沙門": "柔軟なる沙門の中でも柔軟なる沙門",
      "安隱處": "安らかな居場所",
      "五受陰": "<ruby>五取蘊<rt>ごしゅうん</rt></ruby>",
      "五上分結": "<ruby>五上分結<rt>ごじょうぶんけつ</rt></ruby>",
      "五下分結": "<ruby>五下分結<rt>ごげぶんけつ</rt></ruby>",
      "無貪": "<ruby>貪<rt>とん</rt></ruby>りなし",
      "無瞋": "<ruby>怒り<rt>いかり</rt></ruby>なし",
      "無癡": "迷いなし",
      "貪愛": "<ruby>渇愛<rt>かつあい</rt></ruby>",
      "貪": "<ruby>貪<rt>とん</rt></ruby>",
      "瞋": "<ruby>瞋<rt>しん</rt></ruby>",
      "念": "<ruby>念<rt>ねん</rt></ruby>",
      "擇法": "<ruby>択法<rt>たくほう</rt></ruby>",
      "精進": "<ruby>精進<rt>しょうじん</rt></ruby>",
      "喜": "<ruby>喜<rt>き</rt></ruby>",
      "息": "<ruby>軽安<rt>きょうあん</rt></ruby>",
      "定": "<ruby>定<rt>じょう</rt></ruby>",
      "捨": "<ruby>捨<rt>しゃ</rt></ruby>",
      "1 念": "1 <ruby>念<rt>ねん</rt></ruby>",
      "2 擇法": "2 <ruby>択法<rt>たくほう</rt></ruby>",
      "3 精進": "3 <ruby>精進<rt>しょうじん</rt></ruby>",
      "4 喜": "4 <ruby>喜<rt>き</rt></ruby>",
      "5 息": "5 <ruby>軽安<rt>きょうあん</rt></ruby>",
      "6 定": "6 <ruby>定<rt>じょう</rt></ruby>",
      "7 捨": "7 <ruby>捨<rt>しゃ</rt></ruby>",
      "抓住刺藤，心生煩惱": "とげの蔓をつかみ、<ruby>心<rt>こころ</rt></ruby>に煩いが生じる",
      "抓到水果，心生歡喜": "果物をつかみ、<ruby>心<rt>こころ</rt></ruby>に<ruby>喜び<rt>よろこび</rt></ruby>が生じる",
      "放下刺藤，心歸平靜": "とげの蔓を手放し、<ruby>心<rt>こころ</rt></ruby>が静まる",
      "紅潤飽滿的蘋果": "赤く実った<ruby>林檎<rt>りんご</rt></ruby>",
      "脹相、青瘀相（初期變化）": "<ruby>膨張相<rt>ぼうちょうそう</rt></ruby>・<ruby>青瘀相<rt>しょうおそう</rt></ruby>（初期の変化）",
      "壞相、血塗相": "<ruby>壊相<rt>えそう</rt></ruby>・<ruby>血塗相<rt>けちずそう</rt></ruby>",
      "噉相、散相（被啃食與分解）": "<ruby>噉相<rt>たんそう</rt></ruby>・<ruby>散相<rt>さんそう</rt></ruby>（食べられ、分解される）",
      "骨相、白骨相（只剩骨架）": "<ruby>骨相<rt>こつそう</rt></ruby>・<ruby>白骨相<rt>はっこつそう</rt></ruby>（骨だけが残る）",
      "燒相、灰土相（回歸大地）": "<ruby>焼相<rt>しょうそう</rt></ruby>・<ruby>灰土相<rt>かいどそう</rt></ruby>（土に還る）",
      "樂顛倒-以苦為樂": "<ruby>楽<rt>らく</rt></ruby>顛倒――苦を<ruby>楽<rt>らく</rt></ruby>と思う",
      "受念處-觀受是苦": "<ruby>受念処<rt>じゅねんじょ</rt></ruby>――<ruby>感受<rt>かんじゅ</rt></ruby>の苦を観る",
      "四聖諦-離苦解脫": "四聖諦――苦からの解脱",
      "骨架(地)": "<ruby>骨格<rt>こっかく</rt></ruby>（<ruby>地<rt>ち</rt></ruby>）",
      "液體(水)": "<ruby>液体<rt>えきたい</rt></ruby>（<ruby>水<rt>すい</rt></ruby>）",
      "溫暖(火)": "温かさ（<ruby>火<rt>か</rt></ruby>）",
      "氣流(風)": "<ruby>気流<rt>きりゅう</rt></ruby>（<ruby>風<rt>ふう</rt></ruby>）",
      "脹相、青瘀相(初期變化)": "<ruby>膨張相<rt>ぼうちょうそう</rt></ruby>・<ruby>青瘀相<rt>しょうおそう</rt></ruby>（初期の変化）",
      "噉相、散相(被啃食與分解)": "<ruby>噉相<rt>たんそう</rt></ruby>・<ruby>散相<rt>さんそう</rt></ruby>（食べられ、分解される）",
      "骨相、白骨相(只剩骨架)": "<ruby>骨相<rt>こつそう</rt></ruby>・<ruby>白骨相<rt>はっこつそう</rt></ruby>（骨だけが残る）",
      "燒相、灰土相(回歸大地)": "<ruby>焼相<rt>しょうそう</rt></ruby>・<ruby>灰土相<rt>かいどそう</rt></ruby>（土に還る）"
    },
    "summaryRows": [],
    "ui": {
      "docTitle": "四向四果と十結｜SutraZen 絵本リーダー",
      "h1": "四向四果と十結 絵本リーダー",
      "backPortrait": "‹ 四向四果と十結ガイド",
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
      "この絵本は、『増一阿含経』巻二十「声聞品第二十八」第七経を中心に、関連する阿含経典と『相応部』を参照して制作しました。",
      "読者の皆さんに仏法を身近に感じていただけるよう、絵とやさしい言葉で、経の意味を説明しています。",
      "ただし、絵本の解釈は簡略であり、原経の深い意味をすべて表すことはできません。解釈の基準は、原経典に置いてください。",
      "ぜひ原経典を参照し、仏陀の智慧と思いやりを、ゆっくり味わっていただきたいと思います。 日本語の対照はSuttaCentralの関西パーリ語実習会訳、漢訳原典は東京大学SAT大正新脩大蔵経をご参照ください。",
      "この絵本が、皆さんの経蔵への入り口となれば幸いです。"
    ],
    "artworkDescriptions": {
      "S01": "小猫が、生死の川の向こうにある彼岸を見つめる。",
      "S02": "小猫が、十結を表す心の鎖を断つ。",
      "S03": "異なる四つの階級の装いをした小猫たち。",
      "S04": "出自にかかわらず、同じ修行の道を歩む小猫たち。",
      "S05": "五取蘊という柱に、渇愛の綱でつながれた犬が回る。",
      "S06": "初果を表す花と、最初の三結を断つ譬え。",
      "S07": "欲望を表す染まった水と、怒りを表す沸き立つ水。",
      "S08": "二果を表す花と、火が弱まり静まる水の譬え。",
      "S09": "五下分結を断つ、開かれた門の譬え。",
      "S10": "五上分結が断たれ、頂を失った椰子の木の譬え。",
      "S11": "貪り・怒り・迷いを減らした、今の世での安らぎ。",
      "afterword": "この絵本と原典についての制作説明。"
    },
    "sceneDescriptions": {
      "S01": "小猫が、生死の川の向こうにある彼岸を見つめる。",
      "S02": "小猫が、十結を表す心の鎖を断つ。",
      "S03": "異なる四つの階級の装いをした小猫たち。",
      "S04": "出自にかかわらず、同じ修行の道を歩む小猫たち。",
      "S05": "五取蘊という柱に、渇愛の綱でつながれた犬が回る。",
      "S06": "初果を表す花と、最初の三結を断つ譬え。",
      "S07": "欲望を表す染まった水と、怒りを表す沸き立つ水。",
      "S08": "二果を表す花と、火が弱まり静まる水の譬え。",
      "S09": "五下分結を断つ、開かれた門の譬え。",
      "S10": "五上分結が断たれ、頂を失った椰子の木の譬え。",
      "S11": "貪り・怒り・迷いを減らした、今の世での安らぎ。",
      "afterword": "この絵本と原典についての制作説明。"
    },
    "imageDescriptions": {
      "../../docs/four-fruits-ten-fetters/assets/s01.webp": "小猫が、生死の川の向こうにある彼岸を見つめる。",
      "../../docs/four-fruits-ten-fetters/assets/s02.webp": "小猫が、十結を表す心の鎖を断つ。",
      "../../docs/four-fruits-ten-fetters/assets/s03.webp": "異なる四つの階級の装いをした小猫たち。",
      "../../docs/four-fruits-ten-fetters/assets/s04.webp": "出自にかかわらず、同じ修行の道を歩む小猫たち。",
      "../../docs/four-fruits-ten-fetters/assets/s05.webp": "五取蘊という柱に、渇愛の綱でつながれた犬が回る。",
      "../../docs/four-fruits-ten-fetters/assets/s06.webp": "初果を表す花と、最初の三結を断つ譬え。",
      "../../docs/four-fruits-ten-fetters/assets/s07.webp": "欲望を表す染まった水と、怒りを表す沸き立つ水。",
      "../../docs/four-fruits-ten-fetters/assets/s08.webp": "二果を表す花と、火が弱まり静まる水の譬え。",
      "../../docs/four-fruits-ten-fetters/assets/s09.webp": "五下分結を断つ、開かれた門の譬え。",
      "../../docs/four-fruits-ten-fetters/assets/s10.webp": "五上分結が断たれ、頂を失った椰子の木の譬え。",
      "../../docs/four-fruits-ten-fetters/assets/s11.webp": "貪り・怒り・迷いを減らした、今の世での安らぎ。"
    },
    "sources": {
      "sn38.1": {
        "uid": "sn38.1",
        "path": "html_text/jpn/pli/sutta/sn/sn38/sn38.1.html",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn38/sn38.1.html",
        "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "fd88e08867105174d5bd6236ae052071afa8915b42deb36476d7b7fa7e3cec39",
        "gitBlobSHA1": "d4cedbf8a775947069f88b5b526799d184395538",
        "bytes": 3338,
        "source": "https://suttacentral.net/sn38.1/jpn/kansai",
        "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/sn38.1.html",
        "result": "pass",
        "title": "38.1. 涅槃についての問いの経",
        "provider": "SuttaCentral",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "footerVerbatimText": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
        "footerVerified": true
      },
      "dn33": {
        "uid": "dn33",
        "path": "html_text/jpn/pli/sutta/dn/dn33.html",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/dn/dn33.html",
        "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "e596a33473c36c27d3f37d47ab0410dca8f749c1c6d8e7295c1f01416c1534a5",
        "gitBlobSHA1": "9adb9110765c5dea1fca40c8fcee2f02bd555108",
        "bytes": 235167,
        "source": "https://suttacentral.net/dn33/jpn/kansai",
        "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/dn33.html",
        "result": "pass",
        "title": "33. 合誦の経",
        "provider": "SuttaCentral",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "footerVerbatimText": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
        "footerVerified": true
      },
      "dn27": {
        "uid": "dn27",
        "path": "html_text/jpn/pli/sutta/dn/dn27.html",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/dn/dn27.html",
        "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "85b365ab825cfabe0b6a49991647fa02c38c92aa9d280bdb9fd3ccb357e980b8",
        "gitBlobSHA1": "05b826725acdf8765dd17b9f1c957ea0f6a2c266",
        "bytes": 67909,
        "source": "https://suttacentral.net/dn27/jpn/kansai",
        "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/dn27.html",
        "result": "pass",
        "title": "27. 始源の経",
        "provider": "SuttaCentral",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "footerVerbatimText": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
        "footerVerified": true
      },
      "sn22.99": {
        "uid": "sn22.99",
        "path": "html_text/jpn/pli/sutta/sn/sn22/sn22.99.html",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn22/sn22.99.html",
        "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "8f99dab6af60fa6c35cc2592c9e04bbee14735155e2b56748830094ddcaf64a7",
        "gitBlobSHA1": "f2cf52e6c733e1632cfdf477d7c6c67c937cc9ac",
        "bytes": 8619,
        "source": "https://suttacentral.net/sn22.99/jpn/kansai",
        "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/sn22.99.html",
        "result": "pass",
        "title": "22.99. 革紐の結縛の経",
        "provider": "SuttaCentral",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "footerVerbatimText": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
        "footerVerified": true
      },
      "an4.88": {
        "uid": "an4.88",
        "path": "html_text/jpn/pli/sutta/an/an4/an4.88.html",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an4/an4.88.html",
        "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "8691eeda0ca82393b2af800a90a6e2ed42f7c5a33a46a72647be1fb7dead7f42",
        "gitBlobSHA1": "3ebbb7e70020bd1f5ad73b056630067216357af2",
        "bytes": 3953,
        "source": "https://suttacentral.net/an4.88/jpn/kansai",
        "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/an4.88.html",
        "result": "pass",
        "title": "4.88. 束縛するものの経",
        "provider": "SuttaCentral",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "footerVerbatimText": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
        "footerVerified": true
      },
      "an5.193": {
        "uid": "an5.193",
        "path": "html_text/jpn/pli/sutta/an/an5/an5.193.html",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an5/an5.193.html",
        "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "8f513b5b67d01589568ae71d55d3025591d0282fcdabf2cf23e98860c8ed55e9",
        "gitBlobSHA1": "bff0637afc2f17e3e772334d24bf6eef037c7f17",
        "bytes": 22747,
        "source": "https://suttacentral.net/an5.193/jpn/kansai",
        "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/an5.193.html",
        "result": "pass",
        "title": "5.193. サンガーラヴァ婆羅門の経",
        "provider": "SuttaCentral",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "footerVerbatimText": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
        "footerVerified": true
      },
      "mn22": {
        "uid": "mn22",
        "path": "html_text/jpn/pli/sutta/mn/mn22.html",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn22.html",
        "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "3d625851076d689e9d61fad2d5813426fffb5f3bdc66d5f1af7c6acd4da67c96",
        "gitBlobSHA1": "ac55599e97d28e022cbb092df3374959ae9a2e97",
        "bytes": 73236,
        "source": "https://suttacentral.net/mn22/jpn/kansai",
        "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/mn22.html",
        "result": "pass",
        "title": "22. 蛇の喩えの経",
        "provider": "SuttaCentral",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group, 2023",
        "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group, 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
        "footerVerified": true
      },
      "sn12.35": {
        "uid": "sn12.35",
        "path": "html_text/jpn/pli/sutta/sn/sn12/sn12.35.html",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn12/sn12.35.html",
        "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "f5cccca3c94ef20dc2819ddb7ccc5589e8de536866e915a01dc253ca84abd340",
        "gitBlobSHA1": "98838cc1ee8433d222beca00260a39382e706b85",
        "bytes": 13191,
        "source": "https://suttacentral.net/sn12.35/jpn/kansai",
        "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/sn12.35.html",
        "result": "pass",
        "title": "12.35. 無明という縁の経",
        "provider": "SuttaCentral",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "footerVerbatimText": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
        "footerVerified": true
      },
      "an3.65": {
        "uid": "an3.65",
        "path": "html_text/jpn/pli/sutta/an/an3/an3.65.html",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an3/an3.65.html",
        "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "88f044bf666ba32598cf14163ef7603ef85c6abf7d7adc72d41bf88e9744b0c9",
        "gitBlobSHA1": "4e6652fadd059b5edbaa308c217448a27fc401df",
        "bytes": 28449,
        "source": "https://suttacentral.net/an3.65/jpn/kansai",
        "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/an3.65.html",
        "result": "pass",
        "title": "3.65. ケーサムッタの者たちの経",
        "provider": "SuttaCentral",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "footerVerbatimText": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
        "footerVerified": true
      }
    },
    "quotes": {
      "SA490": {
        "id": "SA490",
        "uid": "sn38.1",
        "text": "「友よ、すなわち、まさに、貪欲の滅尽であり、憤怒の滅尽であり、迷妄の滅尽であり、これは、涅槃と説かれます」と。",
        "sourceLabel": "SN38.1〈涅槃についての問いの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/sn38.1/jpn/kansai",
        "sourceHref": "https://suttacentral.net/sn38.1/jpn/kansai",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『雑阿含経』第490経（大正蔵 T02n0099）｜東京大学SAT",
        "original": "sa490",
        "relation": "related-excerpt",
        "sourceNote": "漢訳SA490全体の平行経はSN38.16です。ここでは涅槃の定義を示す関連経SN38.1を引用しています。SN38.1をSA490の全訳とはしていません。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "sn38.1",
            "paragraphIndex": 1,
            "start": 58,
            "end": 113,
            "text": "「友よ、すなわち、まさに、貪欲の滅尽であり、憤怒の滅尽であり、迷妄の滅尽であり、これは、涅槃と説かれます」と。",
            "sha256": "748c3ef106d91a8018ad408d2ae87896ce74016cfd70fccd91c653fa70d92e9f"
          }
        ],
        "textSHA256": "748c3ef106d91a8018ad408d2ae87896ce74016cfd70fccd91c653fa70d92e9f",
        "sourceFile": {
          "uid": "sn38.1",
          "path": "html_text/jpn/pli/sutta/sn/sn38/sn38.1.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn38/sn38.1.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "sha256": "fd88e08867105174d5bd6236ae052071afa8915b42deb36476d7b7fa7e3cec39",
          "gitBlobSHA1": "d4cedbf8a775947069f88b5b526799d184395538",
          "bytes": 3338,
          "source": "https://suttacentral.net/sn38.1/jpn/kansai",
          "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/sn38.1.html",
          "result": "pass",
          "title": "38.1. 涅槃についての問いの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
          "footerVerbatimText": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
          "footerVerified": true
        },
        "originalTaishoId": "T02n0099",
        "originalChineseText": "涅槃者，貪欲永盡，瞋恚永盡，愚癡永盡，一切諸煩惱永盡，是名涅槃。",
        "originalChineseLabel": "漢訳『雑阿含経』第490経（大正蔵 T02n0099）｜東京大学SAT｜元の絵本に掲載された引用文"
      },
      "DA9": {
        "id": "DA9",
        "uid": "dn33",
        "text": "五つの下なる域に束縛するもの（五下分結：人を欲界に束縛する五つの煩悩）があります。身体を有するという見解（有身見：実体として自己が存在するという見解）であり、疑惑〔の思い〕（疑：仏法僧にたいする疑惑）であり、戒や掟への偏執（戒禁取：無意味な戒や掟への執着）であり、欲望〔の対象〕にたいする欲〔の思い〕（欲貪）であり、憎悪〔の思い〕（瞋恚）です。\n\n五つの上なる域に束縛するもの（五上分結：人を色界と無色界に束縛する五つの煩悩）があります。形態にたいする貪り〔の思い〕（色貪）であり、形態なきものにたいする貪り〔の思い〕（無色貪）であり、〔我想の〕思量（慢）であり、〔心の〕高揚（掉挙）であり、無明です。",
        "sourceLabel": "DN33〈合誦の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/dn33/jpn/kansai",
        "sourceHref": "https://suttacentral.net/dn33/jpn/kansai",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『長阿含経』第9経（大正蔵 T01n0001）｜東京大学SAT",
        "original": "da9",
        "relation": "full-parallel",
        "sourceNote": "漢訳DA9の五上結は色愛・無色愛・無明・慢・掉の順です。以下のDN33は色貪・無色貪・慢・掉挙・無明の順であり、語と順序の違いを保っています。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "dn33",
            "paragraphIndex": 176,
            "start": 0,
            "end": 172,
            "text": "五つの下なる域に束縛するもの（五下分結：人を欲界に束縛する五つの煩悩）があります。身体を有するという見解（有身見：実体として自己が存在するという見解）であり、疑惑〔の思い〕（疑：仏法僧にたいする疑惑）であり、戒や掟への偏執（戒禁取：無意味な戒や掟への執着）であり、欲望〔の対象〕にたいする欲〔の思い〕（欲貪）であり、憎悪〔の思い〕（瞋恚）です。",
            "sha256": "ecae3c3643aac08806ecf9bb522ddffb2f25dd273c2ccdcf830848f65441e3a9"
          },
          {
            "uid": "dn33",
            "paragraphIndex": 177,
            "start": 0,
            "end": 127,
            "text": "五つの上なる域に束縛するもの（五上分結：人を色界と無色界に束縛する五つの煩悩）があります。形態にたいする貪り〔の思い〕（色貪）であり、形態なきものにたいする貪り〔の思い〕（無色貪）であり、〔我想の〕思量（慢）であり、〔心の〕高揚（掉挙）であり、無明です。",
            "sha256": "f7dae9e7ab98cce7580de4e45f687dd3eb32c9ac4548a9a71e1922fef7b87a88"
          }
        ],
        "textSHA256": "ec0c3df8ca540571199490d9efe5259c6c8a038ceb0d44c2723c4a52aac72b7d",
        "sourceFile": {
          "uid": "dn33",
          "path": "html_text/jpn/pli/sutta/dn/dn33.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/dn/dn33.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "sha256": "e596a33473c36c27d3f37d47ab0410dca8f749c1c6d8e7295c1f01416c1534a5",
          "gitBlobSHA1": "9adb9110765c5dea1fca40c8fcee2f02bd555108",
          "bytes": 235167,
          "source": "https://suttacentral.net/dn33/jpn/kansai",
          "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/dn33.html",
          "result": "pass",
          "title": "33. 合誦の経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
          "footerVerbatimText": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
          "footerVerified": true
        },
        "originalTaishoId": "T01n0001"
      },
      "DA5": {
        "id": "DA5",
        "uid": "dn27",
        "text": "ヴァーセッタよ、まさに、これらの四つの階級のなかで、その比丘が、阿羅漢として、煩悩の滅尽者として、〔梵行の〕完成者として、為すべきことを為した者として、〔生の〕重荷を置いた者として、自らの義（目的）に至り得た者として、〔迷いの〕生存に束縛するものの完全なる滅尽者として、正しい了知による解脱者として、〔世に〕有るなら、彼は、それら〔の四つの階級〕のなかの至高の者と告げ知らされます──まさしく、法（正義）によって──法（正義）ならざることによって、ではなく。ヴァーセッタよ、まさに、法（正義）は、この人々において、最勝のものとしてあります──まさしく、そして、所見の法（現世）において、さらに、未来の運命としても。\n\nヴァーセッタよ、あなたたちは、まさに、種々なる生まれの者たちとして、種々なる名の者たちとして、種々なる姓の者たちとして、種々なる家の者たちとして、〔世に〕存し、家から家なきへと出家したのです。『あなたたちは、どのような者たちなのですか』と尋ねられ、〔そのように〕存しているなら、『釈子たる沙門たちとして、〔わたしたちは〕存しています』と明言しなさい。ヴァーセッタよ、また、まさに、すなわち、その者の、如来にたいする信が、固着し、根元から生じ、確立し、堅固で、あるいは、沙門によって、あるいは、婆羅門によって、あるいは、天〔の神〕によって、あるいは、悪魔によって、あるいは、梵〔天〕によって、あるいは、世において、誰であれ、動かしようがないなら、彼にとって、このことは、言葉たるに健全なるものがあります。『世尊の、子として、正嫡として、口から生まれた者として、法（教え）から生じる者として、法（教え）によって化作された者として、法（教え）の相続者として、〔わたしは〕存している』と。それは、何を因とするのですか。ヴァーセッタよ、なぜなら、『法（真理）の身体』とはまた、『梵の身体』とはまた、『法（真理）と成った者』とはまた、『梵と成った者』とはまた、これは、如来の同義語であるからです。",
        "sourceLabel": "DN27〈始源の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/dn27/jpn/kansai",
        "sourceHref": "https://suttacentral.net/dn27/jpn/kansai",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『長阿含経』第5経（大正蔵 T01n0001）｜東京大学SAT",
        "original": "da5",
        "relation": "full-parallel",
        "sourceNote": "漢訳DA5全体の平行経。四階級の平等と如来への信の箇所を抜粋しています。漢訳の仏・法・僧への信と聖戒を挙げる文に、完全な逐語対応を与えるものではありません。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "dn27",
            "paragraphIndex": 41,
            "start": 0,
            "end": 307,
            "text": "ヴァーセッタよ、まさに、これらの四つの階級のなかで、その比丘が、阿羅漢として、煩悩の滅尽者として、〔梵行の〕完成者として、為すべきことを為した者として、〔生の〕重荷を置いた者として、自らの義（目的）に至り得た者として、〔迷いの〕生存に束縛するものの完全なる滅尽者として、正しい了知による解脱者として、〔世に〕有るなら、彼は、それら〔の四つの階級〕のなかの至高の者と告げ知らされます──まさしく、法（正義）によって──法（正義）ならざることによって、ではなく。ヴァーセッタよ、まさに、法（正義）は、この人々において、最勝のものとしてあります──まさしく、そして、所見の法（現世）において、さらに、未来の運命としても。",
            "sha256": "17c1ab16033fd476da733a4205ca48103f18685d59ff7cebe71eafaf5493fd81"
          },
          {
            "uid": "dn27",
            "paragraphIndex": 9,
            "start": 0,
            "end": 542,
            "text": "ヴァーセッタよ、あなたたちは、まさに、種々なる生まれの者たちとして、種々なる名の者たちとして、種々なる姓の者たちとして、種々なる家の者たちとして、〔世に〕存し、家から家なきへと出家したのです。『あなたたちは、どのような者たちなのですか』と尋ねられ、〔そのように〕存しているなら、『釈子たる沙門たちとして、〔わたしたちは〕存しています』と明言しなさい。ヴァーセッタよ、また、まさに、すなわち、その者の、如来にたいする信が、固着し、根元から生じ、確立し、堅固で、あるいは、沙門によって、あるいは、婆羅門によって、あるいは、天〔の神〕によって、あるいは、悪魔によって、あるいは、梵〔天〕によって、あるいは、世において、誰であれ、動かしようがないなら、彼にとって、このことは、言葉たるに健全なるものがあります。『世尊の、子として、正嫡として、口から生まれた者として、法（教え）から生じる者として、法（教え）によって化作された者として、法（教え）の相続者として、〔わたしは〕存している』と。それは、何を因とするのですか。ヴァーセッタよ、なぜなら、『法（真理）の身体』とはまた、『梵の身体』とはまた、『法（真理）と成った者』とはまた、『梵と成った者』とはまた、これは、如来の同義語であるからです。",
            "sha256": "2000a0e94eadc306f7f9fb8ea709adbd66d75a780b2239f0591ff4a8dc0e69df"
          }
        ],
        "textSHA256": "1038f71187082b8179c728b9b6a8bc972e29e4fdda578e6739e6d6bc8b0337e4",
        "sourceFile": {
          "uid": "dn27",
          "path": "html_text/jpn/pli/sutta/dn/dn27.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/dn/dn27.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "sha256": "85b365ab825cfabe0b6a49991647fa02c38c92aa9d280bdb9fd3ccb357e980b8",
          "gitBlobSHA1": "05b826725acdf8765dd17b9f1c957ea0f6a2c266",
          "bytes": 67909,
          "source": "https://suttacentral.net/dn27/jpn/kansai",
          "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/dn27.html",
          "result": "pass",
          "title": "27. 始源の経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
          "footerVerbatimText": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
          "footerVerified": true
        },
        "originalTaishoId": "T01n0001"
      },
      "SA266": {
        "id": "SA266",
        "uid": "sn22.99",
        "text": "比丘たちよ、それは、たとえば、また、革紐によって結縛された犬が、堅固な、あるいは、杭に、あるいは、柱に、連結されたなら、まさしく、その、あるいは、杭〔の周囲〕を、あるいは、柱〔の周囲〕を、遍く随走し、遍く随転するようなものです。比丘たちよ、まさしく、このように、まさに、無聞の凡夫は、聖者たちと会見しない者であり……略……正なる人士たちの法（教え）において教導されず、形態を、自己〔の観点〕から等しく随観し……略……。感受〔作用〕を、自己〔の観点〕から等しく随観し……。表象〔作用〕を、自己〔の観点〕から等しく随観し……。諸々の形成〔作用〕を、自己〔の観点〕から等しく随観し……。識知〔作用〕を、自己〔の観点〕から等しく随観し、あるいは、識知〔作用〕あるものを、自己と〔等しく随観し〕、あるいは、自己のうちに、識知〔作用〕を〔等しく随観し〕、あるいは、識知〔作用〕のうちに、自己を〔等しく随観します〕。彼は、まさしく、形態に、遍く随走し、遍く随転し、まさしく、感受〔作用〕に……略……まさしく、表象〔作用〕に……まさしく、諸々の形成〔作用〕に……まさしく、識知〔作用〕に、遍く随走し、遍く随転します。彼は、形態に、遍く随走しながら、遍く随転しながら、感受〔作用〕に……略……表象〔作用〕に……諸々の形成〔作用〕に……識知〔作用〕に、遍く随走しながら、遍く随転しながら、形態から完全に解き放たれず、感受〔作用〕から完全に解き放たれず、表象〔作用〕から完全に解き放たれず、諸々の形成〔作用〕から完全に解き放たれず、識知〔作用〕から完全に解き放たれず、生から、老から、死から、諸々の憂いから、諸々の嘆きから、諸々の苦痛から、諸々の失意から、諸々の葛藤から、完全に解き放たれません。『〔彼は〕苦しみから完全に解き放たれない』と、〔わたしは〕説きます。",
        "sourceLabel": "SN22.99〈革紐の結縛の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/sn22.99/jpn/kansai",
        "sourceHref": "https://suttacentral.net/sn22.99/jpn/kansai",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『雑阿含経』第266経（大正蔵 T02n0099）｜東京大学SAT",
        "original": "sa266",
        "relation": "full-parallel",
        "sourceNote": "漢訳SA266全体の平行経。犬と五蘊の譬えを原文のまま引用しています。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "sn22.99",
            "paragraphIndex": 1,
            "start": 0,
            "end": 771,
            "text": "比丘たちよ、それは、たとえば、また、革紐によって結縛された犬が、堅固な、あるいは、杭に、あるいは、柱に、連結されたなら、まさしく、その、あるいは、杭〔の周囲〕を、あるいは、柱〔の周囲〕を、遍く随走し、遍く随転するようなものです。比丘たちよ、まさしく、このように、まさに、無聞の凡夫は、聖者たちと会見しない者であり……略……正なる人士たちの法（教え）において教導されず、形態を、自己〔の観点〕から等しく随観し……略……。感受〔作用〕を、自己〔の観点〕から等しく随観し……。表象〔作用〕を、自己〔の観点〕から等しく随観し……。諸々の形成〔作用〕を、自己〔の観点〕から等しく随観し……。識知〔作用〕を、自己〔の観点〕から等しく随観し、あるいは、識知〔作用〕あるものを、自己と〔等しく随観し〕、あるいは、自己のうちに、識知〔作用〕を〔等しく随観し〕、あるいは、識知〔作用〕のうちに、自己を〔等しく随観します〕。彼は、まさしく、形態に、遍く随走し、遍く随転し、まさしく、感受〔作用〕に……略……まさしく、表象〔作用〕に……まさしく、諸々の形成〔作用〕に……まさしく、識知〔作用〕に、遍く随走し、遍く随転します。彼は、形態に、遍く随走しながら、遍く随転しながら、感受〔作用〕に……略……表象〔作用〕に……諸々の形成〔作用〕に……識知〔作用〕に、遍く随走しながら、遍く随転しながら、形態から完全に解き放たれず、感受〔作用〕から完全に解き放たれず、表象〔作用〕から完全に解き放たれず、諸々の形成〔作用〕から完全に解き放たれず、識知〔作用〕から完全に解き放たれず、生から、老から、死から、諸々の憂いから、諸々の嘆きから、諸々の苦痛から、諸々の失意から、諸々の葛藤から、完全に解き放たれません。『〔彼は〕苦しみから完全に解き放たれない』と、〔わたしは〕説きます。",
            "sha256": "0143b172fc1bc921e1adf19b967409a5a8a1642b22cb467276e02421c8703984"
          }
        ],
        "textSHA256": "0143b172fc1bc921e1adf19b967409a5a8a1642b22cb467276e02421c8703984",
        "sourceFile": {
          "uid": "sn22.99",
          "path": "html_text/jpn/pli/sutta/sn/sn22/sn22.99.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn22/sn22.99.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "sha256": "8f99dab6af60fa6c35cc2592c9e04bbee14735155e2b56748830094ddcaf64a7",
          "gitBlobSHA1": "f2cf52e6c733e1632cfdf477d7c6c67c937cc9ac",
          "bytes": 8619,
          "source": "https://suttacentral.net/sn22.99/jpn/kansai",
          "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/sn22.99.html",
          "result": "pass",
          "title": "22.99. 革紐の結縛の経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
          "footerVerbatimText": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
          "footerVerified": true
        },
        "originalTaishoId": "T02n0099"
      },
      "EA-FIRST": {
        "id": "EA-FIRST",
        "uid": "an4.88",
        "text": "比丘たちよ、では、どのように、人は、〔心の〕動揺なき沙門と成るのですか。比丘たちよ、ここに、比丘が、三つの束縛するもの（三結：有身見・疑・戒禁取）の完全なる滅尽あることから、預流たる者と成り、堕所の法（性質）なき者と〔成り〕、決定の者と〔成り〕、正覚を行き着く所とする者と〔成ります〕。比丘たちよ、このように、まさに、人は、〔心の〕動揺なき沙門と成ります。",
        "sourceLabel": "AN4.88〈束縛するものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/an4.88/jpn/kansai",
        "sourceHref": "https://suttacentral.net/an4.88/jpn/kansai",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『増一阿含経』第28品第7経（大正蔵 T02n0125）｜東京大学SAT",
        "original": "ea28.7",
        "relation": "full-parallel",
        "sourceNote": "漢訳EA28.7とAN4.88は全体の平行経ですが、四種の名と花の譬えは一致しません。以下のAN4.88の名称と内容は原文のままです。絵本の黄藍花・邠陀利花の成長と枯れる譬えは漢訳に基づきます。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "an4.88",
            "paragraphIndex": 1,
            "start": 0,
            "end": 178,
            "text": "比丘たちよ、では、どのように、人は、〔心の〕動揺なき沙門と成るのですか。比丘たちよ、ここに、比丘が、三つの束縛するもの（三結：有身見・疑・戒禁取）の完全なる滅尽あることから、預流たる者と成り、堕所の法（性質）なき者と〔成り〕、決定の者と〔成り〕、正覚を行き着く所とする者と〔成ります〕。比丘たちよ、このように、まさに、人は、〔心の〕動揺なき沙門と成ります。",
            "sha256": "ab157452e6ddcc29b54419154b0d7cfbb03d7f64953fc6e8fa626b0bb1bb3220"
          }
        ],
        "textSHA256": "ab157452e6ddcc29b54419154b0d7cfbb03d7f64953fc6e8fa626b0bb1bb3220",
        "sourceFile": {
          "uid": "an4.88",
          "path": "html_text/jpn/pli/sutta/an/an4/an4.88.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an4/an4.88.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "sha256": "8691eeda0ca82393b2af800a90a6e2ed42f7c5a33a46a72647be1fb7dead7f42",
          "gitBlobSHA1": "3ebbb7e70020bd1f5ad73b056630067216357af2",
          "bytes": 3953,
          "source": "https://suttacentral.net/an4.88/jpn/kansai",
          "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/an4.88.html",
          "result": "pass",
          "title": "4.88. 束縛するものの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
          "footerVerbatimText": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
          "footerVerified": true
        },
        "originalTaishoId": "T02n0125"
      },
      "EA-SECOND": {
        "id": "EA-SECOND",
        "uid": "an4.88",
        "text": "比丘たちよ、では、どのように、人は、白蓮たる沙門と成るのですか。比丘たちよ、ここに、比丘が、三つの束縛するものの完全なる滅尽あることから、貪欲と憤怒と迷妄の希薄なることから、一来たる者と成り、一度だけ、この世に帰り来て、苦しみの終極を為します。比丘たちよ、このように、まさに、人は、白蓮たる沙門と成ります。",
        "sourceLabel": "AN4.88〈束縛するものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/an4.88/jpn/kansai",
        "sourceHref": "https://suttacentral.net/an4.88/jpn/kansai",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『増一阿含経』第28品第7経（大正蔵 T02n0125）｜東京大学SAT",
        "original": "ea28.7",
        "relation": "full-parallel",
        "sourceNote": "漢訳EA28.7とAN4.88は全体の平行経ですが、四種の名と花の譬えは一致しません。以下のAN4.88の名称と内容は原文のままです。絵本の黄藍花・邠陀利花の成長と枯れる譬えは漢訳に基づきます。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "an4.88",
            "paragraphIndex": 2,
            "start": 0,
            "end": 153,
            "text": "比丘たちよ、では、どのように、人は、白蓮たる沙門と成るのですか。比丘たちよ、ここに、比丘が、三つの束縛するものの完全なる滅尽あることから、貪欲と憤怒と迷妄の希薄なることから、一来たる者と成り、一度だけ、この世に帰り来て、苦しみの終極を為します。比丘たちよ、このように、まさに、人は、白蓮たる沙門と成ります。",
            "sha256": "24f14c92ae797007dd3e58fd1731bde7d6ce96bf61fe173f30c2b1d1bbf21815"
          }
        ],
        "textSHA256": "24f14c92ae797007dd3e58fd1731bde7d6ce96bf61fe173f30c2b1d1bbf21815",
        "sourceFile": {
          "uid": "an4.88",
          "path": "html_text/jpn/pli/sutta/an/an4/an4.88.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an4/an4.88.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "sha256": "8691eeda0ca82393b2af800a90a6e2ed42f7c5a33a46a72647be1fb7dead7f42",
          "gitBlobSHA1": "3ebbb7e70020bd1f5ad73b056630067216357af2",
          "bytes": 3953,
          "source": "https://suttacentral.net/an4.88/jpn/kansai",
          "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/an4.88.html",
          "result": "pass",
          "title": "4.88. 束縛するものの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
          "footerVerbatimText": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
          "footerVerified": true
        },
        "originalTaishoId": "T02n0125"
      },
      "EA-THIRD": {
        "id": "EA-THIRD",
        "uid": "an4.88",
        "text": "比丘たちよ、では、どのように、人は、赤蓮たる沙門と成るのですか。比丘たちよ、ここに、比丘が、五つの下なる域に束縛するもの（五下分結：人を欲界に束縛する五つの煩悩）の完全なる滅尽あることから、化生の者と成り、そこにおいて、完全なる涅槃に到達する者と〔成り〕、その世から戻り来る法（性質）なき者と〔成ります〕。比丘たちよ、このように、まさに、人は、赤蓮たる沙門と成ります。",
        "sourceLabel": "AN4.88〈束縛するものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/an4.88/jpn/kansai",
        "sourceHref": "https://suttacentral.net/an4.88/jpn/kansai",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『増一阿含経』第28品第7経（大正蔵 T02n0125）｜東京大学SAT",
        "original": "ea28.7",
        "relation": "full-parallel",
        "sourceNote": "漢訳EA28.7とAN4.88は全体の平行経ですが、四種の名と花の譬えは一致しません。以下のAN4.88の名称と内容は原文のままです。絵本の黄藍花・邠陀利花の成長と枯れる譬えは漢訳に基づきます。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "an4.88",
            "paragraphIndex": 3,
            "start": 0,
            "end": 184,
            "text": "比丘たちよ、では、どのように、人は、赤蓮たる沙門と成るのですか。比丘たちよ、ここに、比丘が、五つの下なる域に束縛するもの（五下分結：人を欲界に束縛する五つの煩悩）の完全なる滅尽あることから、化生の者と成り、そこにおいて、完全なる涅槃に到達する者と〔成り〕、その世から戻り来る法（性質）なき者と〔成ります〕。比丘たちよ、このように、まさに、人は、赤蓮たる沙門と成ります。",
            "sha256": "4f47302ea977edbde2d9fb0989826a88b0250376140d0a2d2dd1c7031fb9ffb5"
          }
        ],
        "textSHA256": "4f47302ea977edbde2d9fb0989826a88b0250376140d0a2d2dd1c7031fb9ffb5",
        "sourceFile": {
          "uid": "an4.88",
          "path": "html_text/jpn/pli/sutta/an/an4/an4.88.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an4/an4.88.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "sha256": "8691eeda0ca82393b2af800a90a6e2ed42f7c5a33a46a72647be1fb7dead7f42",
          "gitBlobSHA1": "3ebbb7e70020bd1f5ad73b056630067216357af2",
          "bytes": 3953,
          "source": "https://suttacentral.net/an4.88/jpn/kansai",
          "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/an4.88.html",
          "result": "pass",
          "title": "4.88. 束縛するものの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
          "footerVerbatimText": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
          "footerVerified": true
        },
        "originalTaishoId": "T02n0125"
      },
      "EA-FOURTH": {
        "id": "EA-FOURTH",
        "uid": "an4.88",
        "text": "比丘たちよ、では、どのように、人は、沙門たちにおける繊細なる沙門と成るのですか。比丘たちよ、ここに、比丘が、諸々の煩悩の滅尽あることから、煩悩なきものとして、〔止寂の〕心による解脱を、〔観察の〕智慧による解脱を、まさしく、所見の法（現世）において、自ら、証知して、実証して、成就して、〔世に〕住みます。比丘たちよ、このように、まさに、人は、沙門たちにおける繊細なる沙門と成ります。比丘たちよ、まさに、これらの四つの人たちが、世において等しく見出されつつ存しています」と。〔以上が〕第八となる。",
        "sourceLabel": "AN4.88〈束縛するものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/an4.88/jpn/kansai",
        "sourceHref": "https://suttacentral.net/an4.88/jpn/kansai",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『増一阿含経』第28品第7経（大正蔵 T02n0125）｜東京大学SAT",
        "original": "ea28.7",
        "relation": "full-parallel",
        "sourceNote": "漢訳EA28.7とAN4.88は全体の平行経ですが、四種の名と花の譬えは一致しません。以下のAN4.88の名称と内容は原文のままです。絵本の黄藍花・邠陀利花の成長と枯れる譬えは漢訳に基づきます。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "an4.88",
            "paragraphIndex": 4,
            "start": 0,
            "end": 246,
            "text": "比丘たちよ、では、どのように、人は、沙門たちにおける繊細なる沙門と成るのですか。比丘たちよ、ここに、比丘が、諸々の煩悩の滅尽あることから、煩悩なきものとして、〔止寂の〕心による解脱を、〔観察の〕智慧による解脱を、まさしく、所見の法（現世）において、自ら、証知して、実証して、成就して、〔世に〕住みます。比丘たちよ、このように、まさに、人は、沙門たちにおける繊細なる沙門と成ります。比丘たちよ、まさに、これらの四つの人たちが、世において等しく見出されつつ存しています」と。〔以上が〕第八となる。",
            "sha256": "ce102a8ef2eea2f50f9b7038251170a740b108479fc34496c24e5a8344bb7861"
          }
        ],
        "textSHA256": "ce102a8ef2eea2f50f9b7038251170a740b108479fc34496c24e5a8344bb7861",
        "sourceFile": {
          "uid": "an4.88",
          "path": "html_text/jpn/pli/sutta/an/an4/an4.88.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an4/an4.88.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "sha256": "8691eeda0ca82393b2af800a90a6e2ed42f7c5a33a46a72647be1fb7dead7f42",
          "gitBlobSHA1": "3ebbb7e70020bd1f5ad73b056630067216357af2",
          "bytes": 3953,
          "source": "https://suttacentral.net/an4.88/jpn/kansai",
          "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/an4.88.html",
          "result": "pass",
          "title": "4.88. 束縛するものの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
          "footerVerbatimText": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
          "footerVerified": true
        },
        "originalTaishoId": "T02n0125"
      },
      "SN46.55-DYE": {
        "id": "SN46.55-DYE",
        "uid": "an5.193",
        "text": "婆羅門よ、それは、たとえば、また、あるいは、染料が、あるいは、鬱金が、あるいは、青色〔の染料〕が、あるいは、緋色〔の染料〕が、混ざっている水鉢があり、そこにおいて、人が、眼によって、自らの顔の形相を注視しているなら、事実のとおりに覚知しないであろうし見ないであろうように、",
        "sourceLabel": "AN5.193〈サンガーラヴァ婆羅門の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/an5.193/jpn/kansai",
        "sourceHref": "https://suttacentral.net/an5.193/jpn/kansai",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳原典｜東京大学SAT大正新脩大蔵経",
        "original": "sn46.55",
        "relation": "full-parallel",
        "sourceNote": "SN46.55の関西訳は公式日本語データに収録されていません。公式に全体の平行経とされるAN5.193の、水鉢の譬えの関西訳を引用しています。SN46.55の日本語訳と偽って表示していません。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "an5.193",
            "paragraphIndex": 1,
            "start": 310,
            "end": 446,
            "text": "婆羅門よ、それは、たとえば、また、あるいは、染料が、あるいは、鬱金が、あるいは、青色〔の染料〕が、あるいは、緋色〔の染料〕が、混ざっている水鉢があり、そこにおいて、人が、眼によって、自らの顔の形相を注視しているなら、事実のとおりに覚知しないであろうし見ないであろうように、",
            "sha256": "4aff2f7b92bcab6dce0c4099d7cd96b901776bd90a72c7e5fee65c386a48713a"
          }
        ],
        "textSHA256": "4aff2f7b92bcab6dce0c4099d7cd96b901776bd90a72c7e5fee65c386a48713a",
        "sourceFile": {
          "uid": "an5.193",
          "path": "html_text/jpn/pli/sutta/an/an5/an5.193.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an5/an5.193.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "sha256": "8f513b5b67d01589568ae71d55d3025591d0282fcdabf2cf23e98860c8ed55e9",
          "gitBlobSHA1": "bff0637afc2f17e3e772334d24bf6eef037c7f17",
          "bytes": 22747,
          "source": "https://suttacentral.net/an5.193/jpn/kansai",
          "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/an5.193.html",
          "result": "pass",
          "title": "5.193. サンガーラヴァ婆羅門の経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
          "footerVerbatimText": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
          "footerVerified": true
        }
      },
      "SN46.55-BOILING": {
        "id": "SN46.55-BOILING",
        "uid": "an5.193",
        "text": "婆羅門よ、それは、たとえば、また、火によって熱せられ、沸騰し泡立った水鉢があり、そこにおいて、人が、眼によって、自らの顔の形相を注視しているなら、事実のとおりに覚知しないであろうし見ないであろうように、",
        "sourceLabel": "AN5.193〈サンガーラヴァ婆羅門の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/an5.193/jpn/kansai",
        "sourceHref": "https://suttacentral.net/an5.193/jpn/kansai",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳原典｜東京大学SAT大正新脩大蔵経",
        "original": "sn46.55",
        "relation": "full-parallel",
        "sourceNote": "SN46.55の関西訳は公式日本語データに収録されていません。公式に全体の平行経とされるAN5.193の、水鉢の譬えの関西訳を引用しています。SN46.55の日本語訳と偽って表示していません。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "an5.193",
            "paragraphIndex": 2,
            "start": 264,
            "end": 365,
            "text": "婆羅門よ、それは、たとえば、また、火によって熱せられ、沸騰し泡立った水鉢があり、そこにおいて、人が、眼によって、自らの顔の形相を注視しているなら、事実のとおりに覚知しないであろうし見ないであろうように、",
            "sha256": "1f4a3dcf8027f1f976952937e76cb03cedce680e2cce32013ebc831365d8ee8a"
          }
        ],
        "textSHA256": "1f4a3dcf8027f1f976952937e76cb03cedce680e2cce32013ebc831365d8ee8a",
        "sourceFile": {
          "uid": "an5.193",
          "path": "html_text/jpn/pli/sutta/an/an5/an5.193.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an5/an5.193.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "sha256": "8f513b5b67d01589568ae71d55d3025591d0282fcdabf2cf23e98860c8ed55e9",
          "gitBlobSHA1": "bff0637afc2f17e3e772334d24bf6eef037c7f17",
          "bytes": 22747,
          "source": "https://suttacentral.net/an5.193/jpn/kansai",
          "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/an5.193.html",
          "result": "pass",
          "title": "5.193. サンガーラヴァ婆羅門の経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
          "footerVerbatimText": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
          "footerVerified": true
        }
      },
      "SA71": {
        "id": "SA71",
        "uid": "mn22",
        "text": "比丘たちよ、では、どのように、比丘は、閂なき者と成るのですか。比丘たちよ、ここに、比丘の、五つの下なる域に束縛するもの（五下分結：人を欲界に束縛する五つの煩悩）が〔すでに〕捨棄され、根が断ち切られ、基盤なきターラ〔樹〕のように作り為され、状態なきものに作り為され、未来に生起なき法（性質）と成ります。比丘たちよ、このように、まさに、比丘は、閂なき者と成ります。",
        "sourceLabel": "MN22〈蛇の喩えの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn22/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn22/jpn/kansai",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『雑阿含経』第71経（大正蔵 T02n0099）｜東京大学SAT",
        "original": "sa71",
        "relation": "related-excerpt",
        "sourceNote": "漢訳SA71全体の平行経はSN22.105です。ここでは五下分結を断つ閂の譬えに対応する関連経MN22を引用しています。MN22をSA71の全訳とはしていません。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn22",
            "paragraphIndex": 43,
            "start": 0,
            "end": 180,
            "text": "比丘たちよ、では、どのように、比丘は、閂なき者と成るのですか。比丘たちよ、ここに、比丘の、五つの下なる域に束縛するもの（五下分結：人を欲界に束縛する五つの煩悩）が〔すでに〕捨棄され、根が断ち切られ、基盤なきターラ〔樹〕のように作り為され、状態なきものに作り為され、未来に生起なき法（性質）と成ります。比丘たちよ、このように、まさに、比丘は、閂なき者と成ります。",
            "sha256": "233a9212ac842ba303a91011c3aea731325a9606693e7509636fd9e19c9ca310"
          }
        ],
        "textSHA256": "233a9212ac842ba303a91011c3aea731325a9606693e7509636fd9e19c9ca310",
        "sourceFile": {
          "uid": "mn22",
          "path": "html_text/jpn/pli/sutta/mn/mn22.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn22.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "sha256": "3d625851076d689e9d61fad2d5813426fffb5f3bdc66d5f1af7c6acd4da67c96",
          "gitBlobSHA1": "ac55599e97d28e022cbb092df3374959ae9a2e97",
          "bytes": 73236,
          "source": "https://suttacentral.net/mn22/jpn/kansai",
          "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/mn22.html",
          "result": "pass",
          "title": "22. 蛇の喩えの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group, 2023",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group, 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
          "footerVerified": true
        },
        "originalTaishoId": "T02n0099",
        "originalChineseText": "云何斷關？謂斷五下分結。",
        "originalChineseLabel": "漢訳『雑阿含経』第71経（大正蔵 T02n0099）｜東京大学SAT｜元の絵本に掲載された引用文"
      },
      "SA297": {
        "id": "SA297",
        "uid": "sn12.35",
        "text": "全てが〔すでに〕捨棄され、根が断ち切られ、基盤なきターラ〔樹〕（切断された椰子の木）のように作り為され、状態なきものに作り為され、未来に生起なき法（性質）と成ります。",
        "sourceLabel": "SN12.35〈無明という縁の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/sn12.35/jpn/kansai",
        "sourceHref": "https://suttacentral.net/sn12.35/jpn/kansai",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『雑阿含経』第297経（大正蔵 T02n0099）｜東京大学SAT",
        "original": "sa297",
        "relation": "full-parallel",
        "sourceNote": "漢訳SA297全体の平行経SN12.35–36の一節。原典は無明の止滅により諸見解が捨てられる文脈です。絵本の落雷は不可逆性を表す物語上の表現です。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "sn12.35",
            "paragraphIndex": 4,
            "start": 307,
            "end": 390,
            "text": "全てが〔すでに〕捨棄され、根が断ち切られ、基盤なきターラ〔樹〕（切断された椰子の木）のように作り為され、状態なきものに作り為され、未来に生起なき法（性質）と成ります。",
            "sha256": "7ee3931e32f354c4a73aadcaaf6e313394d5711c75f55977bdbedd91979e36b7"
          }
        ],
        "textSHA256": "7ee3931e32f354c4a73aadcaaf6e313394d5711c75f55977bdbedd91979e36b7",
        "sourceFile": {
          "uid": "sn12.35",
          "path": "html_text/jpn/pli/sutta/sn/sn12/sn12.35.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn12/sn12.35.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "sha256": "f5cccca3c94ef20dc2819ddb7ccc5589e8de536866e915a01dc253ca84abd340",
          "gitBlobSHA1": "98838cc1ee8433d222beca00260a39382e706b85",
          "bytes": 13191,
          "source": "https://suttacentral.net/sn12.35/jpn/kansai",
          "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/sn12.35.html",
          "result": "pass",
          "title": "12.35. 無明という縁の経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
          "footerVerbatimText": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
          "footerVerified": true
        },
        "originalTaishoId": "T02n0099"
      },
      "MA16": {
        "id": "MA16",
        "uid": "an3.65",
        "text": "『また、まさに、それで、もし、他の世が存在せず、諸々の善行と悪行の行為の果たる報いがないとして、そこで、わたしは、まさしく、所見の法（現世）において、怨念〔の思い〕なく、憎悪〔の思い〕なく、煩悶〔の思い〕なく、安楽なる自己を守り抜く』と、彼には、この第二の安堵が到達するところと成ります。\n\n『また、まさに、それで、もし、〔悪行を〕為している者に、悪しき〔報い〕が作り為されないとして、そこで、わたしは、まさしく、両者〔の観点〕によって、清浄なる自己を等しく随観するであろう』と、彼には、この第四の安堵が到達するところと成ります。",
        "sourceLabel": "AN3.65〈ケーサムッタの者たちの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/an3.65/jpn/kansai",
        "sourceHref": "https://suttacentral.net/an3.65/jpn/kansai",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『中阿含経』第16経（大正蔵 T01n0026）｜東京大学SAT",
        "original": "ma16",
        "relation": "full-parallel",
        "sourceNote": "漢訳MA16の「第四安隠住処」とAN3.65の四つの安堵は、説明と順序が異なります。以下はAN3.65の第二・第四の安堵の原文です。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "an3.65",
            "paragraphIndex": 43,
            "start": 0,
            "end": 144,
            "text": "『また、まさに、それで、もし、他の世が存在せず、諸々の善行と悪行の行為の果たる報いがないとして、そこで、わたしは、まさしく、所見の法（現世）において、怨念〔の思い〕なく、憎悪〔の思い〕なく、煩悶〔の思い〕なく、安楽なる自己を守り抜く』と、彼には、この第二の安堵が到達するところと成ります。",
            "sha256": "bbfd5c1db170cfed317d3ed1a920fc408807f0c4b3cb33b75e7f4d65a65bf2ce"
          },
          {
            "uid": "an3.65",
            "paragraphIndex": 45,
            "start": 0,
            "end": 119,
            "text": "『また、まさに、それで、もし、〔悪行を〕為している者に、悪しき〔報い〕が作り為されないとして、そこで、わたしは、まさしく、両者〔の観点〕によって、清浄なる自己を等しく随観するであろう』と、彼には、この第四の安堵が到達するところと成ります。",
            "sha256": "48ddacb525502b68ae7b62cb0257ed0f6af7192e5c24bbb3da782cd5fd9d6d4a"
          }
        ],
        "textSHA256": "aa8c4ecae31ee36a2d71e338cf1656846d4935c22fc87e904ea4819e72104a38",
        "sourceFile": {
          "uid": "an3.65",
          "path": "html_text/jpn/pli/sutta/an/an3/an3.65.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an3/an3.65.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "sha256": "88f044bf666ba32598cf14163ef7603ef85c6abf7d7adc72d41bf88e9744b0c9",
          "gitBlobSHA1": "4e6652fadd059b5edbaa308c217448a27fc401df",
          "bytes": 28449,
          "source": "https://suttacentral.net/an3.65/jpn/kansai",
          "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/an3.65.html",
          "result": "pass",
          "title": "3.65. ケーサムッタの者たちの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
          "footerVerbatimText": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
          "footerVerified": true
        },
        "originalTaishoId": "T01n0026"
      }
    },
    "notes": [
      "物語の説明と、原典をそのまま引用した経文を区別しています。",
      "漢訳とパーリ平行経の相違は、各引用の出典注で明示しています。"
    ],
    "editorialLinks": [
      {
        "text": "SuttaCentralの関西パーリ語実習会訳",
        "href": "https://suttacentral.net/an4.88/jpn/kansai"
      },
      {
        "text": "東京大学SAT大正新脩大蔵経",
        "href": "https://21dzk.l.u-tokyo.ac.jp/SAT/"
      }
    ]
  }
};
  const ART_LAYOUT = {
  "schema": 1,
  "bookId": "four-fruits-ten-fetters",
  "scenes": {
    "S01": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true
    },
    "S02": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "labelFieldMeasurement": {
        "image": "images/wide/S02-top-fields-v4.webp",
        "nativeDimensions": [
          2612,
          1080
        ],
        "method": "First left/right quiet-gold fields locally repainted downward toward the existing y190 word centers. The two usable interior measurement boxes below are centered at y190; softly painted halo boundaries are not hard rectangular signs. Other eight field measurements and every word coordinate/size remain unchanged.",
        "originalAspectRatio": 1.7903645833333333
      }
    },
    "S03": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true
    },
    "S04": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true
    },
    "S06": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true
    },
    "S07": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true
    },
    "S05": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "fullWideGuards": {
        "dogHead": [
          49,
          29,
          19,
          32
        ],
        "postLeashAttachment": [
          29,
          40,
          6,
          11
        ],
        "tautLeash": [
          31,
          46,
          31,
          20
        ]
      }
    },
    "S08": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true
    },
    "S09": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true
    },
    "S10": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true
    },
    "S11": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true
    }
  },
  "inscriptions": [
    {
      "id": "S02-left-1",
      "scene": "S02",
      "labelKey": "身見",
      "left": 12.135416666666664,
      "top": 17.59259259259259,
      "width": 17.604166666666664,
      "size": 3.2,
      "sizes": {
        "zh-Hant": 3.2,
        "zh-Hans": 3.2,
        "en": 1.8,
        "ja": 3.0
      },
      "kind": "paper",
      "color": "#432b12",
      "anchor": "Actual quiet-gold field between the two corresponding broken-chain strokes",
      "safeBox": {
        "left": 3.6614141414141415,
        "right": 21.141818181818184,
        "top": 11.851851851851853,
        "bottom": 23.333333333333332
      },
      "fullWideFieldBox": [
        410,
        128,
        338,
        124
      ]
    },
    {
      "id": "S02-left-2",
      "scene": "S02",
      "labelKey": "戒取",
      "left": 12.135416666666664,
      "top": 31.203703703703706,
      "width": 17.604166666666664,
      "size": 3.2,
      "sizes": {
        "zh-Hant": 3.2,
        "zh-Hans": 3.2,
        "en": 1.8,
        "ja": 3.0
      },
      "kind": "paper",
      "color": "#432b12",
      "anchor": "Actual quiet-gold field between the two corresponding broken-chain strokes",
      "safeBox": {
        "left": 3.6614141414141415,
        "right": 21.141818181818184,
        "top": 26.296296296296294,
        "bottom": 36.11111111111111
      },
      "fullWideFieldBox": [
        410,
        284,
        338,
        106
      ],
      "languages": {
        "en": {
          "top": 31.481481481481485,
          "portrait": {
            "top": 31.759259259259263
          },
          "largePortrait": {
            "top": 31.481481481481485
          }
        }
      }
    },
    {
      "id": "S02-left-3",
      "scene": "S02",
      "labelKey": "疑",
      "left": 12.135416666666664,
      "top": 46.75925925925926,
      "width": 17.604166666666664,
      "size": 3.2,
      "sizes": {
        "zh-Hant": 3.2,
        "zh-Hans": 3.2,
        "en": 1.8,
        "ja": 3.0
      },
      "kind": "paper",
      "color": "#432b12",
      "anchor": "Actual quiet-gold field between the two corresponding broken-chain strokes",
      "safeBox": {
        "left": 3.6614141414141415,
        "right": 21.141818181818184,
        "top": 41.85185185185185,
        "bottom": 51.66666666666667
      },
      "fullWideFieldBox": [
        410,
        452,
        338,
        106
      ]
    },
    {
      "id": "S02-left-4",
      "scene": "S02",
      "labelKey": "貪欲",
      "left": 12.135416666666664,
      "top": 62.361111111111114,
      "width": 17.604166666666664,
      "size": 3.2,
      "sizes": {
        "zh-Hant": 3.2,
        "zh-Hans": 3.2,
        "en": 1.8,
        "ja": 3.0
      },
      "kind": "paper",
      "color": "#432b12",
      "anchor": "Actual quiet-gold field between the two corresponding broken-chain strokes",
      "safeBox": {
        "left": 3.6614141414141415,
        "right": 21.141818181818184,
        "top": 57.407407407407405,
        "bottom": 67.31481481481481
      },
      "fullWideFieldBox": [
        410,
        620,
        338,
        107
      ]
    },
    {
      "id": "S02-left-5",
      "scene": "S02",
      "labelKey": "瞋恚",
      "left": 12.135416666666664,
      "top": 76.57407407407408,
      "width": 17.604166666666664,
      "size": 3.2,
      "sizes": {
        "zh-Hant": 3.2,
        "zh-Hans": 3.2,
        "en": 1.8,
        "ja": 3.0
      },
      "kind": "paper",
      "color": "#432b12",
      "anchor": "Actual quiet-gold field between the two corresponding broken-chain strokes",
      "safeBox": {
        "left": 3.6614141414141415,
        "right": 21.141818181818184,
        "top": 71.66666666666667,
        "bottom": 83.7037037037037
      },
      "fullWideFieldBox": [
        410,
        774,
        338,
        130
      ]
    },
    {
      "id": "S02-right-1",
      "scene": "S02",
      "labelKey": "色愛",
      "left": 90.10416666666666,
      "top": 17.59259259259259,
      "width": 17.291666666666657,
      "size": 3.2,
      "sizes": {
        "zh-Hant": 3.2,
        "zh-Hans": 3.2,
        "en": 1.8,
        "ja": 3.0
      },
      "kind": "paper",
      "color": "#432b12",
      "anchor": "Actual quiet-gold field between the two corresponding broken-chain strokes",
      "safeBox": {
        "left": 81.23717171717172,
        "right": 98.40727272727273,
        "top": 11.851851851851853,
        "bottom": 23.333333333333332
      },
      "fullWideFieldBox": [
        1910,
        128,
        332,
        124
      ]
    },
    {
      "id": "S02-right-2",
      "scene": "S02",
      "labelKey": "無色愛",
      "left": 90.10416666666666,
      "top": 31.203703703703706,
      "width": 17.291666666666657,
      "size": 3.2,
      "sizes": {
        "zh-Hant": 3.2,
        "zh-Hans": 3.2,
        "en": 1.8,
        "ja": 3.0
      },
      "kind": "paper",
      "color": "#432b12",
      "anchor": "Actual quiet-gold field between the two corresponding broken-chain strokes",
      "safeBox": {
        "left": 81.23717171717172,
        "right": 98.40727272727273,
        "top": 26.296296296296294,
        "bottom": 36.11111111111111
      },
      "fullWideFieldBox": [
        1910,
        284,
        332,
        106
      ]
    },
    {
      "id": "S02-right-3",
      "scene": "S02",
      "labelKey": "慢",
      "left": 90.10416666666666,
      "top": 46.75925925925926,
      "width": 17.291666666666657,
      "size": 3.2,
      "sizes": {
        "zh-Hant": 3.2,
        "zh-Hans": 3.2,
        "en": 1.8,
        "ja": 3.0
      },
      "kind": "paper",
      "color": "#432b12",
      "anchor": "Actual quiet-gold field between the two corresponding broken-chain strokes",
      "safeBox": {
        "left": 81.23717171717172,
        "right": 98.40727272727273,
        "top": 41.85185185185185,
        "bottom": 51.66666666666667
      },
      "fullWideFieldBox": [
        1910,
        452,
        332,
        106
      ]
    },
    {
      "id": "S02-right-4",
      "scene": "S02",
      "labelKey": "掉舉",
      "left": 90.10416666666666,
      "top": 62.361111111111114,
      "width": 17.291666666666657,
      "size": 3.2,
      "sizes": {
        "zh-Hant": 3.2,
        "zh-Hans": 3.2,
        "en": 1.8,
        "ja": 3.0
      },
      "kind": "paper",
      "color": "#432b12",
      "anchor": "Actual quiet-gold field between the two corresponding broken-chain strokes",
      "safeBox": {
        "left": 81.23717171717172,
        "right": 98.40727272727273,
        "top": 57.407407407407405,
        "bottom": 67.31481481481481
      },
      "fullWideFieldBox": [
        1910,
        620,
        332,
        107
      ]
    },
    {
      "id": "S02-right-5",
      "scene": "S02",
      "labelKey": "無明",
      "left": 90.10416666666666,
      "top": 76.57407407407408,
      "width": 17.291666666666657,
      "size": 3.2,
      "sizes": {
        "zh-Hant": 3.2,
        "zh-Hans": 3.2,
        "en": 1.8,
        "ja": 3.0
      },
      "kind": "paper",
      "color": "#432b12",
      "anchor": "Actual quiet-gold field between the two corresponding broken-chain strokes",
      "safeBox": {
        "left": 81.23717171717172,
        "right": 98.40727272727273,
        "top": 71.66666666666667,
        "bottom": 83.7037037037037
      },
      "fullWideFieldBox": [
        1910,
        774,
        332,
        130
      ],
      "languages": {
        "zh-Hant": {
          "phoneLandscape": {
            "top": 75.46296296296296
          }
        }
      }
    },
    {
      "id": "S05-post",
      "scene": "S05",
      "labelKey": "五受陰",
      "left": 20.025839793281655,
      "top": 27,
      "width": 8.578811369509044,
      "size": 2.6,
      "sizes": {
        "zh-Hant": 2.6,
        "zh-Hans": 2.6,
        "en": 1.6,
        "ja": 2.3
      },
      "kind": "paper",
      "anchor": "Wooden post front, above the attached leash",
      "fullWidePaperBox": [
        643,
        140,
        166,
        286
      ],
      "safeBox": {
        "left": 15.736434108527131,
        "right": 24.315245478036175,
        "top": 12.962962962962962,
        "bottom": 39.44444444444444
      },
      "languages": {
        "en": {
          "letterSpacing": "-.025em"
        }
      }
    },
    {
      "id": "S05-leash-tag",
      "scene": "S05",
      "labelKey": "貪愛",
      "left": 41.42118863049096,
      "top": 59.35185185185185,
      "width": 7.493540051679587,
      "size": 2.1,
      "sizes": {
        "zh-Hant": 2.1,
        "zh-Hans": 2.1,
        "en": 1.5,
        "ja": 1.6
      },
      "rot": 8,
      "kind": "paper",
      "anchor": "Physical paper tag tied into the taut leash, between the knots",
      "fullWidePaperBox": [
        1068,
        606,
        145,
        70
      ],
      "safeBox": {
        "left": 37.70025839793282,
        "right": 45.1937984496124,
        "top": 56.11111111111111,
        "bottom": 62.59259259259259
      }
    },
    {
      "id": "S09-beam-1",
      "scene": "S09",
      "labelKey": "貪",
      "left": 31.796992248062022,
      "top": 42.125,
      "width": 15.510015503875971,
      "size": 3.0,
      "sizes": {
        "zh-Hant": 3.0,
        "zh-Hans": 3.0,
        "en": 2.5,
        "ja": 2.4
      },
      "rot": 8,
      "kind": "paper",
      "anchor": "Actual blank wooden beam face; label follows its beam tangent",
      "fullWidePaperBox": [
        30.77,
        38.34,
        11.49,
        7.57
      ],
      "safeBox": {
        "left": 24.04198449612403,
        "right": 39.55200000000001,
        "top": 38.34,
        "bottom": 45.910000000000004
      }
    },
    {
      "id": "S09-beam-2",
      "scene": "S09",
      "labelKey": "瞋",
      "left": 67.8250439276486,
      "top": 40.14,
      "width": 15.159049095607235,
      "size": 3.0,
      "sizes": {
        "zh-Hant": 3.0,
        "zh-Hans": 3.0,
        "en": 2.5,
        "ja": 2.4
      },
      "rot": -10,
      "kind": "paper",
      "anchor": "Actual blank wooden beam face; label follows its beam tangent",
      "fullWidePaperBox": [
        57.59,
        36.23,
        11.23,
        7.82
      ],
      "safeBox": {
        "left": 60.24551937984497,
        "right": 75.40456847545222,
        "top": 36.23,
        "bottom": 44.05
      }
    }
  ],
  "teaching": []
};
  const ART = [
  {
    "image": "../../docs/four-fruits-ten-fetters/assets/s01.webp",
    "key": "S01",
    "ratio": 1.7916666666666667,
    "wide": "images/wide/S01-wide.jpg?v=four-fruits-ten-fetters-wide-1"
  },
  {
    "image": "../../docs/four-fruits-ten-fetters/assets/s02.webp",
    "key": "S02",
    "ratio": 1.7903645833333333,
    "wide": "images/wide/S02-top-fields-v4.webp?v=fruits-s02-align-20270102-1-26152cb0be07"
  },
  {
    "image": "../../docs/four-fruits-ten-fetters/assets/s03.webp",
    "key": "S03",
    "ratio": 1.7916666666666667,
    "wide": "images/wide/S03-wide.webp?v=four-fruits-ten-fetters-wide-1"
  },
  {
    "image": "../../docs/four-fruits-ten-fetters/assets/s04.webp",
    "key": "S04",
    "ratio": 1.7916666666666667,
    "wide": "images/wide/S04-wide.webp?v=four-fruits-ten-fetters-wide-1"
  },
  {
    "image": "../../docs/four-fruits-ten-fetters/assets/s05.webp",
    "key": "S05",
    "ratio": 1.7903645833333333,
    "wide": "images/wide/S05-wide.webp?v=four-fruits-ten-fetters-wide-1"
  },
  {
    "image": "../../docs/four-fruits-ten-fetters/assets/s06.webp",
    "key": "S06",
    "ratio": 1.7916666666666667,
    "wide": "images/wide/S06-wide.jpg?v=four-fruits-ten-fetters-wide-1"
  },
  {
    "image": "../../docs/four-fruits-ten-fetters/assets/s07.webp",
    "key": "S07",
    "ratio": 1.7916666666666667,
    "wide": "images/wide/S07-wide-v2.webp?v=targeted-corrections-2"
  },
  {
    "image": "../../docs/four-fruits-ten-fetters/assets/s08.webp",
    "key": "S08",
    "ratio": 1.7916666666666667,
    "wide": "images/wide/S08-wide.jpg?v=four-fruits-ten-fetters-wide-1"
  },
  {
    "image": "../../docs/four-fruits-ten-fetters/assets/s09.webp",
    "key": "S09",
    "ratio": 1.7916666666666667,
    "wide": "images/wide/S09-wide.jpg?v=four-fruits-ten-fetters-wide-1"
  },
  {
    "image": "../../docs/four-fruits-ten-fetters/assets/s10.webp",
    "key": "S10",
    "ratio": 1.7916666666666667,
    "wide": "images/wide/S10-wide.jpg?v=four-fruits-ten-fetters-wide-1"
  },
  {
    "image": "../../docs/four-fruits-ten-fetters/assets/s11.webp",
    "key": "S11",
    "ratio": 1.7916666666666667,
    "wide": "images/wide/S11-wide.jpg?v=four-fruits-ten-fetters-wide-1"
  }
];
  const ARTWORK_DESCRIPTIONS = {
  "S01": "小貓想像飛天超人與雲上城堡，思索彼岸的意義。",
  "S02": "小貓安坐於鎖鏈之間。左側：身見、戒取、疑、貪欲、瞋恚；右側：色愛、無色愛、慢、掉舉、無明。",
  "S03": "四隻小貓分別穿白袍持羽、戴王冠持劍、背錢袋和持工具，表示不同社會出身。",
  "S04": "四隻穿著相同衣服的小貓走在金光下的同一條階梯上。",
  "S05": "小狗繞著木柱奔跑，柱上直排五受陰，皮帶上寫貪愛。",
  "S06": "智慧之劍斬斷皮帶，小狗離開木柱，象徵初果斷三結。",
  "S07": "欲望雲將彩色染料注入水鍋，底下烈火使水沸騰。",
  "S08": "撤去底火的水鍋，水面轉為清澈平靜。",
  "S09": "木門的門閂斷裂，左側貪、右側瞋二字完整可見，門縫透出光芒。",
  "S10": "閃電截斷棕櫚樹的樹冠，保留樹幹、斷裂處與墜落的樹冠。",
  "S11": "繁忙辦公室中，小貓安坐在光罩內，周圍人們仍為各種事情煩心。",
  "afterword": ""
};
  const WIDE_SCALE=2612/(1080*(16/9));
  const WIDE_IMAGES=new Set(ART.filter(item=>item.wide).map(item=>item.key));
  function normalizeLang(raw){const s=typeof raw==='string'?raw.trim().toLowerCase():'';if(['zh-hans','zh-cn','zh-sg','hans'].includes(s))return'zh-Hans';if(s==='en'||s.startsWith('en-'))return'en';if(['ja','jp','jpn'].includes(s)||s.startsWith('ja-'))return'ja';return'zh-Hant';}
  function resolveLang(){
    try{const q=new URLSearchParams(location.search).get('lang');if(q)return normalizeLang(q);}catch{}
    try{if(window.parent!==window){const u=new URL(window.parent.location.href);if(u.origin===location.origin&&u.pathname.endsWith('/game_antigravity/reader.html')&&u.searchParams.get('book')===BOOK_ID){const q=u.searchParams.get('lang');if(q)return normalizeLang(q);}}}catch{}
    try{const p=JSON.parse(localStorage.getItem('sutrazen.ag.prefs.v1')||'null');if(p?.lang)return normalizeLang(p.lang);}catch{}
    return'zh-Hant';
  }
  function artKey(name){const clean=String(name||'').split(/[?#]/)[0];let path='';try{path=new URL(clean,location.href).pathname;}catch{}return ART.find(a=>a.key===clean||a.image===clean||(path&&new URL(a.image,location.href).pathname===path))?.key||clean.split('/').pop().replace(/\.(?:webp|jpe?g|png)$/i,'').replace(/-wide$/,'');}
  function getArtRatio(name){return ART.find(a=>a.key===artKey(name))?.ratio||16/9;}
  function getWideScale(name){return 2612/(1080*getArtRatio(name));}
  function getWideSrc(name){return ART.find(a=>a.key===artKey(name))?.wide||'';}
  function getUI(lang){const value=UI[normalizeLang(lang)];return{...value,pagePos:(i,n)=>value.pagePos.replace('{i}',String(i)).replace('{n}',String(n))};}
  function getLocalizedPages(base,lang){
    const l=normalizeLang(lang);if(l==='zh-Hant')return base;
    const edition=EDITIONS[l];if(!edition||edition.pages.length!==PAGE_COUNT)throw new Error(BOOK_ID+' requires its complete '+PAGE_COUNT+'-page translation.');
    return base.map((p,i)=>{const t=edition.pages[i];if(t.scene!==p.scene||!Array.isArray(t.lines)||t.lines.length!==p.lines.length)throw new Error('Translation changed authored page or paragraph structure.');const q={...p,title:t.title,lines:t.lines};for(const k of ['quotes','verse','verseLabel','source','sourceLabel','quoteId','comparisonNote','sourceNote','relationNote','originalSourceHref','originalSourceLabel','originalChineseText','originalChineseLabel'])if(Object.hasOwn(t,k))q[k]=t[k];return q;});
  }
  function getLabel(text,lang){const l=normalizeLang(lang);if(l==='zh-Hant')return{text};const e=EDITIONS[l],v=e?.stringMap?.[text]||e?.labels?.[text],ruby=e?.rubyLabels?.[text];if(!v)throw new Error('Missing '+BOOK_ID+' label translation: '+text);return typeof v==='string'?{text:v,...(ruby?{html:ruby}:{})}:{...v};}
  function getSceneTitle(scene,lang,fallback){return EDITIONS[normalizeLang(lang)]?.sceneTitles?.[scene]||fallback;}
  function getArtworkDescription(scene,lang,fallback){return EDITIONS[normalizeLang(lang)]?.artworkDescriptions?.[scene]||ARTWORK_DESCRIPTIONS[scene]||fallback||'';}
  function getSummaryRows(rows,lang){return rows.map(text=>getLabel(text,lang));}
  function getSceneArtLabels(name,lang){const l=normalizeLang(lang),key=artKey(name);return(ART_LAYOUT.inscriptions||[]).filter(x=>artKey(x.scene)===key).map(x=>{const explicit=x.text?.[l],label=explicit?(typeof explicit==='string'?{text:explicit}:explicit):getLabel(x.labelKey,l);return{...x,size:x.sizes?.[l]||x.size||3,...x.languages?.[l],...label};});}
  function getTeachingArtLayout(scene,id,lang){const b=(ART_LAYOUT.teaching||[]).find(x=>x.scene===scene&&x.overlayId===id);if(!b)return null;const v=b.languages?.[normalizeLang(lang)]||{};return{...b,...v,portrait:{...b.portrait,...v.portrait},shortLandscape:{...b.shortLandscape,...v.shortLandscape}};}
  function getPanelPolygons(scene){return ART_LAYOUT.panelPolygons?.[scene]||null;}
  return Object.freeze({BOOK_ID,PAGE_COUNT,SUPPORTED,WIDE_SCALE,WIDE_IMAGES,normalizeLang,resolveLang,getUI,artKey,getWideSrc,getWideScale,getArtRatio,getLocalizedPages,getLabel,getSceneTitle,getArtworkDescription,getSummaryRows,getSceneArtLabels,getTeachingArtLayout,getPanelPolygons});

})();
