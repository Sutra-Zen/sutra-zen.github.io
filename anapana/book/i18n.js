// Four-language presentation of the unchanged authored picture book.
window.ANAPANA_I18N = (() => {
  const BOOK_ID = "anapana";
  const PAGE_COUNT = 119;
  const SUPPORTED = [
  "zh-Hant",
  "zh-Hans",
  "en",
  "ja"
];
  const UI = {
  "zh-Hant": {
    "docTitle": "安那般那與止觀｜SutraZen 翻頁繪本",
    "h1": "安那般那與止觀翻頁繪本",
    "backPortrait": "‹ 安那般那與止觀導讀",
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
    "docTitle": "安那般那与止观｜SutraZen 翻页绘本",
    "h1": "安那般那与止观翻页绘本",
    "backPortrait": "‹ 安那般那与止观导读",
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
    "docTitle": "Mindfulness of Breathing, Serenity and Insight | SutraZen Picture Book",
    "h1": "Mindfulness of Breathing, Serenity and Insight Picture Book",
    "backPortrait": "‹ Mindfulness of Breathing, Serenity and Insight Guide",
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
    "docTitle": "安那般那と止観｜SutraZen 絵本リーダー",
    "h1": "安那般那と止観 絵本リーダー",
    "backPortrait": "‹ 安那般那と止観ガイド",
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
    "bookTitle": "安那般那与止观",
    "totalPages": 119,
    "pages": [
      {
        "scene": "S01",
        "title": "安那般那・入息与出息",
        "paragraphId": "S01-P01",
        "paragraphNumber": 1,
        "lines": [
          "在修行的路上，我们都渴望让心获得真正的平静，"
        ],
        "quotes": [
          {
            "id": "Q01",
            "source": "杂阿含经第802经",
            "text": "若比丘修习安那般那念，多修习者，得身心止息，有觉有观寂灭，纯一明分想修习满足。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q01",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S01.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S01",
        "title": "安那般那・入息与出息",
        "paragraphId": "S01-P02",
        "paragraphNumber": 2,
        "lines": [
          "甚至开启心灵深处那股不可思议的专注力量。"
        ],
        "quotes": [
          {
            "id": "Q01",
            "source": "杂阿含经第802经",
            "text": "若比丘修习安那般那念，多修习者，得身心止息，有觉有观寂灭，纯一明分想修习满足。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q01",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S01.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S01",
        "title": "安那般那・入息与出息",
        "paragraphId": "S01-P03",
        "paragraphNumber": 3,
        "lines": [
          "佛陀指导了一个人人都能就地发动禅定的方式，叫做「安那般那」。"
        ],
        "quotes": [
          {
            "id": "Q01",
            "source": "杂阿含经第802经",
            "text": "若比丘修习安那般那念，多修习者，得身心止息，有觉有观寂灭，纯一明分想修习满足。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q01",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S01.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S01",
        "title": "安那般那・入息与出息",
        "paragraphId": "S01-P04",
        "paragraphNumber": 4,
        "lines": [
          "这个名字听起来很神秘，"
        ],
        "quotes": [
          {
            "id": "Q01",
            "source": "杂阿含经第802经",
            "text": "若比丘修习安那般那念，多修习者，得身心止息，有觉有观寂灭，纯一明分想修习满足。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q01",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S01.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S01",
        "title": "安那般那・入息与出息",
        "paragraphId": "S01-P05",
        "paragraphNumber": 5,
        "lines": [
          "但从古印度梵语的语言学来说明，它其实非常平易近人："
        ],
        "quotes": [
          {
            "id": "Q01",
            "source": "杂阿含经第802经",
            "text": "若比丘修习安那般那念，多修习者，得身心止息，有觉有观寂灭，纯一明分想修习满足。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q01",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S01.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S01",
        "title": "安那般那・入息与出息",
        "paragraphId": "S01-P06",
        "paragraphNumber": 6,
        "lines": [
          "「安那」指的是吸气，「般那」则是呼气。"
        ],
        "quotes": [
          {
            "id": "Q01",
            "source": "杂阿含经第802经",
            "text": "若比丘修习安那般那念，多修习者，得身心止息，有觉有观寂灭，纯一明分想修习满足。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q01",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S01.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S01",
        "title": "安那般那・入息与出息",
        "paragraphId": "S01-P07",
        "paragraphNumber": 7,
        "lines": [
          "也就是透过我们每一个当下的呼吸，来培育清明觉照的正念。"
        ],
        "quotes": [
          {
            "id": "Q01",
            "source": "杂阿含经第802经",
            "text": "若比丘修习安那般那念，多修习者，得身心止息，有觉有观寂灭，纯一明分想修习满足。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q01",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S01.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S02",
        "title": "禅定准备・轻装检查清单",
        "paragraphId": "S02-P01",
        "paragraphNumber": 1,
        "lines": [
          "在开始前，佛陀叮咛我们先帮身心完成一张「轻装检查清单」。"
        ],
        "quotes": [
          {
            "id": "Q02",
            "source": "杂阿含经第801经",
            "text": "住于净戒、波罗提木叉律仪，威仪行处具足，于微细罪能生怖畏，受持学戒。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q02",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S02.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S02",
        "title": "禅定准备・轻装检查清单",
        "paragraphId": "S02-P02",
        "paragraphNumber": 2,
        "lines": [
          "第一，安住在净戒中，像小猫小心翼翼不踩伤花朵，避免产生悔恨的心。"
        ],
        "quotes": [
          {
            "id": "Q02",
            "source": "杂阿含经第801经",
            "text": "住于净戒、波罗提木叉律仪，威仪行处具足，于微细罪能生怖畏，受持学戒。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q02",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S02.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S02",
        "title": "禅定准备・轻装检查清单",
        "paragraphId": "S02-P03",
        "paragraphNumber": 3,
        "lines": [
          "第二，给生活减重，暂时卸下沉重的心理行李与繁杂事务；"
        ],
        "quotes": [
          {
            "id": "Q03",
            "source": "杂阿含经第801经",
            "text": "少欲、少事、少务，是名二法多所饶益修习安那般那念。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q03",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S02.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S02",
        "title": "禅定准备・轻装检查清单",
        "paragraphId": "S02-P04",
        "paragraphNumber": 4,
        "lines": [
          "第三，让身体刚刚好的舒服，饮食适量，不昏沉也不饥饿。"
        ],
        "quotes": [
          {
            "id": "Q04",
            "source": "杂阿含经第801经",
            "text": "饮食知量，多少得中，不为饮食起求欲想，精勤思惟，是名三法多所饶益修安那般那念。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q04",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S02.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S02",
        "title": "禅定准备・轻装检查清单",
        "paragraphId": "S02-P05",
        "paragraphNumber": 5,
        "lines": [
          "第四，用清凉的露水拍拍脸，唤醒沉睡懈怠的心。"
        ],
        "quotes": [
          {
            "id": "Q05",
            "source": "杂阿含经第801经",
            "text": "初夜、后夜不著睡眠，精勤思惟，是名四法多所饶益修安那般那念。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q05",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S02.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S02",
        "title": "禅定准备・轻装检查清单",
        "paragraphId": "S02-P06",
        "paragraphNumber": 6,
        "lines": [
          "第五，选择安静不被打扰的环境。"
        ],
        "quotes": [
          {
            "quoteId": "sa803",
            "source": "《杂阿含经》第803经",
            "text": "或入林中、闲房、树下，或空露地，端身正坐，系念面前。",
            "relation": "原文对读",
            "verification": "canonical/sa803.html；节录末标点作句号",
            "originalRelation": "原文對讀"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S02.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S03",
        "title": "远离五盖",
        "paragraphId": "S03-P01",
        "paragraphNumber": 1,
        "lines": [
          "当这一切准备就绪，"
        ],
        "quotes": [
          {
            "id": "Q06",
            "source": "杂阿含经第803经",
            "text": "端身正坐，系念面前，断世贪爱，离欲清净，瞋恚、睡眠、掉悔、疑断，度诸疑惑，于诸善法心得决定，远离五盖烦恼于心，令慧力羸，为障碍分，不趣涅槃。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q06",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S03.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S03",
        "title": "远离五盖",
        "paragraphId": "S03-P02",
        "paragraphNumber": 2,
        "lines": [
          "我们可以远离贪欲、瞋恚、昏沉睡眠、掉举追悔，以及疑惑的五盖烦恼。"
        ],
        "quotes": [
          {
            "id": "Q06",
            "source": "杂阿含经第803经",
            "text": "端身正坐，系念面前，断世贪爱，离欲清净，瞋恚、睡眠、掉悔、疑断，度诸疑惑，于诸善法心得决定，远离五盖烦恼于心，令慧力羸，为障碍分，不趣涅槃。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q06",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S03.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S03",
        "title": "远离五盖",
        "paragraphId": "S03-P03",
        "paragraphNumber": 3,
        "lines": [
          "接著让我们跟著小猫一起正念专注，学习「安那般那」呼吸法。"
        ],
        "quotes": [
          {
            "id": "Q06",
            "source": "杂阿含经第803经",
            "text": "端身正坐，系念面前，断世贪爱，离欲清净，瞋恚、睡眠、掉悔、疑断，度诸疑惑，于诸善法心得决定，远离五盖烦恼于心，令慧力羸，为障碍分，不趣涅槃。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q06",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S03.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "十六胜行・身随观",
        "paragraphId": "S04-P01",
        "paragraphNumber": 1,
        "lines": [
          "首先，是带领我们安顿身体的「身随观」："
        ],
        "quotes": [
          {
            "id": "Q07",
            "source": "杂阿含经第803经",
            "text": "念于内息，系念善学，念于外息，系念善学。息长、息短。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q07",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S04.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "十六胜行・身随观",
        "paragraphId": "S04-P02",
        "paragraphNumber": 2,
        "lines": [
          "第一【知息长】：当你吸气长、呼气长的时候，不要去控制它。"
        ],
        "quotes": [
          {
            "id": "Q07",
            "source": "杂阿含经第803经",
            "text": "念于内息，系念善学，念于外息，系念善学。息长、息短。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q07",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S04.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "十六胜行・身随观",
        "paragraphId": "S04-P03",
        "paragraphNumber": 3,
        "lines": [
          "只是单纯地知道：「现在的呼吸正长长地进出。」"
        ],
        "quotes": [
          {
            "id": "Q07",
            "source": "杂阿含经第803经",
            "text": "念于内息，系念善学，念于外息，系念善学。息长、息短。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q07",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S04.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "十六胜行・身随观",
        "paragraphId": "S04-P04",
        "paragraphNumber": 4,
        "lines": [
          "第二【知息短】：当吸气短、呼气短的时候，"
        ],
        "quotes": [
          {
            "id": "Q07",
            "source": "杂阿含经第803经",
            "text": "念于内息，系念善学，念于外息，系念善学。息长、息短。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q07",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S04.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "十六胜行・身随观",
        "paragraphId": "S04-P05",
        "paragraphNumber": 5,
        "lines": [
          "也只是清明地看著它：「此时的呼吸正短暂而细微。」"
        ],
        "quotes": [
          {
            "id": "Q07",
            "source": "杂阿含经第803经",
            "text": "念于内息，系念善学，念于外息，系念善学。息长、息短。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q07",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S04.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "十六胜行・身随观",
        "paragraphId": "S04-P06",
        "paragraphNumber": 6,
        "lines": [
          "第三【觉一切身】：接著，不要只盯著鼻头呼吸。"
        ],
        "quotes": [
          {
            "id": "Q08",
            "source": "杂阿含经第803经",
            "text": "觉知一切身入息，于一切身入息善学；觉知一切身出息，于一切身出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q08",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S04.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "十六胜行・身随观",
        "paragraphId": "S04-P07",
        "paragraphNumber": 7,
        "lines": [
          "把你的觉察力像毛毯一样铺开，感受全身上下随著呼吸产生的微细波动。"
        ],
        "quotes": [
          {
            "id": "Q08",
            "source": "杂阿含经第803经",
            "text": "觉知一切身入息，于一切身入息善学；觉知一切身出息，于一切身出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q08",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S04.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "十六胜行・身随观",
        "paragraphId": "S04-P08",
        "paragraphNumber": 8,
        "lines": [
          "第四【身行息】："
        ],
        "quotes": [
          {
            "id": "Q09",
            "source": "杂阿含经第803经",
            "text": "觉知一切身行息入息，于一切身行息入息善学；觉知一切身行息出息，于一切身行息出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q09",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S04.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "十六胜行・身随观",
        "paragraphId": "S04-P09",
        "paragraphNumber": 9,
        "lines": [
          "当全身上下都沉浸在呼吸中，紧绷的肌肉放松了，狂奔的杂念也踩了煞车。"
        ],
        "quotes": [
          {
            "id": "Q09",
            "source": "杂阿含经第803经",
            "text": "觉知一切身行息入息，于一切身行息入息善学；觉知一切身行息出息，于一切身行息出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q09",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S04.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "十六胜行・身随观",
        "paragraphId": "S04-P10",
        "paragraphNumber": 10,
        "lines": [
          "身体和呼吸，在这一刻达到了前所未有的极致平静。"
        ],
        "quotes": [
          {
            "id": "Q09",
            "source": "杂阿含经第803经",
            "text": "觉知一切身行息入息，于一切身行息入息善学；觉知一切身行息出息，于一切身行息出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q09",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S04.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "十六胜行・身随观",
        "paragraphId": "S04-P11",
        "paragraphNumber": 11,
        "lines": [
          "此时的我们，正以热心、正知与正念，调伏世间的贪婪与忧愁。"
        ],
        "quotes": [
          {
            "id": "Q10",
            "source": "中部118经・入出息念经",
            "text": "我说这样是在诸身中的一种，即：吸气与呼气。比丘们！因此，在这里，在那时，比丘在身上随看身地住：热心的、正知的、有念的，调伏世间中的贪婪、忧恼。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q10",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S04.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "十六胜行・受随观",
        "paragraphId": "S05-P01",
        "paragraphNumber": 1,
        "lines": [
          "当身体完全平静下来后，心灵的感官开始变得敏锐。"
        ],
        "quotes": [
          {
            "id": "Q11",
            "source": "杂阿含经第803经",
            "text": "觉知喜入息，于觉知喜入息善学；觉知喜出息，于觉知喜出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q11",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "十六胜行・受随观",
        "paragraphId": "S05-P02",
        "paragraphNumber": 2,
        "lines": [
          "接下来，我们进入调和情绪与感受的「受随观」："
        ],
        "quotes": [
          {
            "id": "Q11",
            "source": "杂阿含经第803经",
            "text": "觉知喜入息，于觉知喜入息善学；觉知喜出息，于觉知喜出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q11",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "十六胜行・受随观",
        "paragraphId": "S05-P03",
        "paragraphNumber": 3,
        "lines": [
          "第一【觉知喜】："
        ],
        "quotes": [
          {
            "id": "Q11",
            "source": "杂阿含经第803经",
            "text": "觉知喜入息，于觉知喜入息善学；觉知喜出息，于觉知喜出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q11",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "十六胜行・受随观",
        "paragraphId": "S05-P04",
        "paragraphNumber": 4,
        "lines": [
          "随著呼吸越来越清凉，内心会自然涌现出一股如泉水般的喜悦。"
        ],
        "quotes": [
          {
            "id": "Q11",
            "source": "杂阿含经第803经",
            "text": "觉知喜入息，于觉知喜入息善学；觉知喜出息，于觉知喜出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q11",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "十六胜行・受随观",
        "paragraphId": "S05-P05",
        "paragraphNumber": 5,
        "lines": [
          "此时，清楚地觉察这份愉悦，不抗拒，也不贪恋。"
        ],
        "quotes": [
          {
            "id": "Q11",
            "source": "杂阿含经第803经",
            "text": "觉知喜入息，于觉知喜入息善学；觉知喜出息，于觉知喜出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q11",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "十六胜行・受随观",
        "paragraphId": "S05-P06",
        "paragraphNumber": 6,
        "lines": [
          "第二【觉知乐】："
        ],
        "quotes": [
          {
            "id": "Q12",
            "source": "杂阿含经第803经",
            "text": "觉知乐入息，于觉知乐入息善学；觉知乐出息，于觉知乐出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q12",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "十六胜行・受随观",
        "paragraphId": "S05-P07",
        "paragraphNumber": 7,
        "lines": [
          "渐渐地，雀跃的喜悦沉淀下来，化作一种深深的、温暖的舒适与满足。"
        ],
        "quotes": [
          {
            "id": "Q12",
            "source": "杂阿含经第803经",
            "text": "觉知乐入息，于觉知乐入息善学；觉知乐出息，于觉知乐出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q12",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "十六胜行・受随观",
        "paragraphId": "S05-P08",
        "paragraphNumber": 8,
        "lines": [
          "这是一种被全然疗愈的「乐」，全身上下都像包在温柔的光芒里。"
        ],
        "quotes": [
          {
            "id": "Q12",
            "source": "杂阿含经第803经",
            "text": "觉知乐入息，于觉知乐入息善学；觉知乐出息，于觉知乐出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q12",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "十六胜行・受随观",
        "paragraphId": "S05-P09",
        "paragraphNumber": 9,
        "lines": [
          "第三【觉知心行】："
        ],
        "quotes": [
          {
            "id": "Q13",
            "source": "杂阿含经第803经",
            "text": "觉知心行入息，于觉知心行入息善学；觉知心行出息，于觉知心行出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q13",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "十六胜行・受随观",
        "paragraphId": "S05-P10",
        "paragraphNumber": 10,
        "lines": [
          "这时候，佛陀提醒我们去观察：这些美好的感受，会如何引发心灵的波动？"
        ],
        "quotes": [
          {
            "id": "Q13",
            "source": "杂阿含经第803经",
            "text": "觉知心行入息，于觉知心行入息善学；觉知心行出息，于觉知心行出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q13",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "十六胜行・受随观",
        "paragraphId": "S05-P11",
        "paragraphNumber": 11,
        "lines": [
          "感受会带来想法，想法会带来情绪。"
        ],
        "quotes": [
          {
            "id": "Q13",
            "source": "杂阿含经第803经",
            "text": "觉知心行入息，于觉知心行入息善学；觉知心行出息，于觉知心行出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q13",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "十六胜行・受随观",
        "paragraphId": "S05-P12",
        "paragraphNumber": 12,
        "lines": [
          "看著内心像水面一样泛起微细的涟漪，只是看著，不被它带走。"
        ],
        "quotes": [
          {
            "id": "Q13",
            "source": "杂阿含经第803经",
            "text": "觉知心行入息，于觉知心行入息善学；觉知心行出息，于觉知心行出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q13",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "十六胜行・受随观",
        "paragraphId": "S05-P13",
        "paragraphNumber": 13,
        "lines": [
          "第四【心行息】：当你只是纯粹地陪伴，不对这些情绪编织更多的故事，"
        ],
        "quotes": [
          {
            "id": "Q14",
            "source": "杂阿含经第803经",
            "text": "觉知心行息入息，于觉知心行息入息善学；觉知心行息出息，于觉知心行息出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q14",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "十六胜行・受随观",
        "paragraphId": "S05-P14",
        "paragraphNumber": 14,
        "lines": [
          "心灵的涟漪自然会渐渐扩散、平息。"
        ],
        "quotes": [
          {
            "id": "Q14",
            "source": "杂阿含经第803经",
            "text": "觉知心行息入息，于觉知心行息入息善学；觉知心行息出息，于觉知心行息出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q14",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "十六胜行・受随观",
        "paragraphId": "S05-P15",
        "paragraphNumber": 15,
        "lines": [
          "最终，心平静得像一面没有波纹的镜子，倒映著绝对的宁静。"
        ],
        "quotes": [
          {
            "id": "Q14",
            "source": "杂阿含经第803经",
            "text": "觉知心行息入息，于觉知心行息入息善学；觉知心行息出息，于觉知心行息出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q14",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "十六胜行・受随观",
        "paragraphId": "S05-P16",
        "paragraphNumber": 16,
        "lines": [
          "看清了情绪与感受的起伏，就这样安住在诸受之中，调伏世间的贪婪与忧愁。"
        ],
        "quotes": [
          {
            "id": "Q15",
            "source": "中部118经・入出息念经",
            "text": "这样是在诸受中受的一种，即：吸气与呼气的好好作意。比丘们！因此，在这里，在那时，比丘在诸受上随看受地住：热心的、正知的、有念的，调伏世间中的贪婪、忧恼。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q15",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "十六胜行・心随观",
        "paragraphId": "S06-P01",
        "paragraphNumber": 1,
        "lines": [
          "身体放松了，情绪平息了，现在我们要来面对修行的总指挥官：我们的心。"
        ],
        "quotes": [
          {
            "id": "Q16",
            "source": "杂阿含经第803经",
            "text": "觉知心入息，于觉知心入息善学；觉知心出息，于觉知心出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q16",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "十六胜行・心随观",
        "paragraphId": "S06-P02",
        "paragraphNumber": 2,
        "lines": [
          "接下来，进入观照与引导心灵的「心随观」："
        ],
        "quotes": [
          {
            "id": "Q16",
            "source": "杂阿含经第803经",
            "text": "觉知心入息，于觉知心入息善学；觉知心出息，于觉知心出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q16",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "十六胜行・心随观",
        "paragraphId": "S06-P03",
        "paragraphNumber": 3,
        "lines": [
          "第一【觉知心】：静静地转过身来，看看你现在的心。它是清澈明亮的？"
        ],
        "quotes": [
          {
            "id": "Q16",
            "source": "杂阿含经第803经",
            "text": "觉知心入息，于觉知心入息善学；觉知心出息，于觉知心出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q16",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "十六胜行・心随观",
        "paragraphId": "S06-P04",
        "paragraphNumber": 4,
        "lines": [
          "还是有点放逸、或是有些昏沉？如实地看著它此刻的模样。"
        ],
        "quotes": [
          {
            "id": "Q16",
            "source": "杂阿含经第803经",
            "text": "觉知心入息，于觉知心入息善学；觉知心出息，于觉知心出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q16",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "十六胜行・心随观",
        "paragraphId": "S06-P05",
        "paragraphNumber": 5,
        "lines": [
          "第二【令心喜】：如果发现心变得有点沉闷、提不起劲，"
        ],
        "quotes": [
          {
            "id": "Q17",
            "source": "杂阿含经第803经",
            "text": "觉知心悦入息，于觉知心悦入息善学；觉知心悦出息，于觉知心悦出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q17",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "十六胜行・心随观",
        "paragraphId": "S06-P06",
        "paragraphNumber": 6,
        "lines": [
          "在心底点亮一盏快乐的灯，让心重新欢喜跳跃起来。"
        ],
        "quotes": [
          {
            "id": "Q17",
            "source": "杂阿含经第803经",
            "text": "觉知心悦入息，于觉知心悦入息善学；觉知心悦出息，于觉知心悦出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q17",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "十六胜行・心随观",
        "paragraphId": "S06-P07",
        "paragraphNumber": 7,
        "lines": [
          "第三【令心摄】：当心充满了活力，我们要把它散落四处的注意力回收。"
        ],
        "quotes": [
          {
            "id": "Q18",
            "source": "杂阿含经第803经",
            "text": "觉知心定入息，于觉知心定入息善学；觉知心定出息，于觉知心定出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q18",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "十六胜行・心随观",
        "paragraphId": "S06-P08",
        "paragraphNumber": 8,
        "lines": [
          "让心安定，不再动摇。"
        ],
        "quotes": [
          {
            "id": "Q18",
            "source": "杂阿含经第803经",
            "text": "觉知心定入息，于觉知心定入息善学；觉知心定出息，于觉知心定出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q18",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "十六胜行・心随观",
        "paragraphId": "S06-P09",
        "paragraphNumber": 9,
        "lines": [
          "第四【令心解脱】：最后，连这份「专注的力气」也轻轻放下。"
        ],
        "quotes": [
          {
            "id": "Q19",
            "source": "杂阿含经第803经",
            "text": "觉知心解脱入息，于觉知心解脱入息善学；觉知心解脱出息，于觉知心解脱出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q19",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "十六胜行・心随观",
        "paragraphId": "S06-P10",
        "paragraphNumber": 10,
        "lines": [
          "解开所有隐形的束缚与执著，让心彻底解放，"
        ],
        "quotes": [
          {
            "id": "Q19",
            "source": "杂阿含经第803经",
            "text": "觉知心解脱入息，于觉知心解脱入息善学；觉知心解脱出息，于觉知心解脱出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q19",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "十六胜行・心随观",
        "paragraphId": "S06-P11",
        "paragraphNumber": 11,
        "lines": [
          "如同飞向无边星空的小鸟，体验到前所未有的自由与广阔。"
        ],
        "quotes": [
          {
            "id": "Q19",
            "source": "杂阿含经第803经",
            "text": "觉知心解脱入息，于觉知心解脱入息善学；觉知心解脱出息，于觉知心解脱出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q19",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "十六胜行・心随观",
        "paragraphId": "S06-P12",
        "paragraphNumber": 12,
        "lines": [
          "佛陀说，只有正念清明的人，才能成功观照心灵。"
        ],
        "quotes": [
          {
            "id": "Q20",
            "source": "中部118经・入出息念经",
            "text": "比丘们！我不说念已忘失、不正知者有入出息念。比丘们！因此，在这里，在那时，比丘在心上随看心地住：热心的、正知的、有念的，调伏世间中的贪婪、忧恼。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q20",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "十六胜行・心随观",
        "paragraphId": "S06-P13",
        "paragraphNumber": 13,
        "lines": [
          "此时，这颗不忘失、正知的心，已经牢牢调伏了世间的贪婪与忧愁。"
        ],
        "quotes": [
          {
            "id": "Q20",
            "source": "中部118经・入出息念经",
            "text": "比丘们！我不说念已忘失、不正知者有入出息念。比丘们！因此，在这里，在那时，比丘在心上随看心地住：热心的、正知的、有念的，调伏世间中的贪婪、忧恼。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q20",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "十六胜行・法随观",
        "paragraphId": "S07-P01",
        "paragraphNumber": 1,
        "lines": [
          "最后，小猫带著那颗清澈与自由的心，走向彻底开悟的「法随观」："
        ],
        "quotes": [
          {
            "id": "Q21",
            "source": "杂阿含经第803经",
            "text": "观察无常入息，于观察无常入息善学；观察无常出息，于观察无常出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q21",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "十六胜行・法随观",
        "paragraphId": "S07-P02",
        "paragraphNumber": 2,
        "lines": [
          "第一【观无常】："
        ],
        "quotes": [
          {
            "id": "Q21",
            "source": "杂阿含经第803经",
            "text": "观察无常入息，于观察无常入息善学；观察无常出息，于观察无常出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q21",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "十六胜行・法随观",
        "paragraphId": "S07-P03",
        "paragraphNumber": 3,
        "lines": [
          "看著呼吸的生起与灭去，小猫发现，这世间没有任何事物是永恒不变的。"
        ],
        "quotes": [
          {
            "id": "Q21",
            "source": "杂阿含经第803经",
            "text": "观察无常入息，于观察无常入息善学；观察无常出息，于观察无常出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q21",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "十六胜行・法随观",
        "paragraphId": "S07-P04",
        "paragraphNumber": 4,
        "lines": [
          "不论是快乐、痛苦、还是念头，都像风中的落叶与繁花，来了，又走了。"
        ],
        "quotes": [
          {
            "id": "Q21",
            "source": "杂阿含经第803经",
            "text": "观察无常入息，于观察无常入息善学；观察无常出息，于观察无常出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q21",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "十六胜行・法随观",
        "paragraphId": "S07-P05",
        "paragraphNumber": 5,
        "lines": [
          "第二【观断】："
        ],
        "quotes": [
          {
            "id": "Q22",
            "source": "杂阿含经第803经",
            "text": "观察断入息，于观察断入息善学；观察断出息，于观察断出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q22",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "十六胜行・法随观",
        "paragraphId": "S07-P06",
        "paragraphNumber": 6,
        "lines": [
          "既然一切都在无常改变，原本紧紧抓在手里的执著，就显得如此虚幻。"
        ],
        "quotes": [
          {
            "id": "Q22",
            "source": "杂阿含经第803经",
            "text": "观察断入息，于观察断入息善学；观察断出息，于观察断出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q22",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "十六胜行・法随观",
        "paragraphId": "S07-P07",
        "paragraphNumber": 7,
        "lines": [
          "小猫轻轻松开了手，那些绑住心灵的隐形锁链寸寸「断」裂，化作微尘。"
        ],
        "quotes": [
          {
            "id": "Q22",
            "source": "杂阿含经第803经",
            "text": "观察断入息，于观察断入息善学；观察断出息，于观察断出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q22",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "十六胜行・法随观",
        "paragraphId": "S07-P08",
        "paragraphNumber": 8,
        "lines": [
          "第三【观无欲】：当执著断开了，"
        ],
        "quotes": [
          {
            "id": "Q23",
            "source": "杂阿含经第803经",
            "text": "观察无欲入息，于观察无欲入息善学；观察无欲出息，于观察无欲出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q23",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "十六胜行・法随观",
        "paragraphId": "S07-P09",
        "paragraphNumber": 9,
        "lines": [
          "内心那些因为对外境执著而升起的焦虑与贪婪，也彻底失去了燃料。"
        ],
        "quotes": [
          {
            "id": "Q23",
            "source": "杂阿含经第803经",
            "text": "观察无欲入息，于观察无欲入息善学；观察无欲出息，于观察无欲出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q23",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "十六胜行・法随观",
        "paragraphId": "S07-P10",
        "paragraphNumber": 10,
        "lines": [
          "心灵的火焰冷却下来，进入了没有渴望、没有负担的「无欲」状态。"
        ],
        "quotes": [
          {
            "id": "Q23",
            "source": "杂阿含经第803经",
            "text": "观察无欲入息，于观察无欲入息善学；观察无欲出息，于观察无欲出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q23",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "十六胜行・法随观",
        "paragraphId": "S07-P11",
        "paragraphNumber": 11,
        "lines": [
          "第四【观灭】：最后，连最微细的烦恼也完全「灭」去，消散在虚空中。"
        ],
        "quotes": [
          {
            "id": "Q24",
            "source": "杂阿含经第803经",
            "text": "观察灭入息，于观察灭入息善学；观察灭出息，于观察灭出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q24",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "十六胜行・法随观",
        "paragraphId": "S07-P12",
        "paragraphNumber": 12,
        "lines": [
          "痛苦止息了，心灵迎来了前所未有、极度清凉的寂静。"
        ],
        "quotes": [
          {
            "id": "Q24",
            "source": "杂阿含经第803经",
            "text": "观察灭入息，于观察灭入息善学；观察灭出息，于观察灭出息善学。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q24",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "十六胜行・法随观",
        "paragraphId": "S07-P13",
        "paragraphNumber": 13,
        "lines": [
          "当我们以智慧看见世间的贪婪与忧愁被彻底舍断，"
        ],
        "quotes": [
          {
            "id": "Q25",
            "source": "中部118经・入出息念经",
            "text": "凡是能以智慧照见那里贪忧已被断除的人，他就是一个善于保持平静观照的人。比丘们！因此，在那个当下，比丘就是在法上随观法而住：热心的、正知的、有念的，调伏了世间的贪婪与忧愁。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q25",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "十六胜行・法随观",
        "paragraphId": "S07-P14",
        "paragraphNumber": 14,
        "lines": [
          "小猫就成了一个最安稳的善旁观者。"
        ],
        "quotes": [
          {
            "id": "Q25",
            "source": "中部118经・入出息念经",
            "text": "凡是能以智慧照见那里贪忧已被断除的人，他就是一个善于保持平静观照的人。比丘们！因此，在那个当下，比丘就是在法上随观法而住：热心的、正知的、有念的，调伏了世间的贪婪与忧愁。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q25",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "十六胜行・法随观",
        "paragraphId": "S07-P15",
        "paragraphNumber": 15,
        "lines": [
          "十六个阶梯走完，四念处也在此刻，不可思议地圆满了。"
        ],
        "quotes": [
          {
            "id": "Q26",
            "source": "中部118经・入出息念经",
            "text": "因此，在那个当下，比丘就是在法上随观法而住：热心的、正知的、有念的，调伏了世间的贪婪与忧愁。比丘们！入出息念这么已修习、这么已多作使四念住完成。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q26",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "止观双修・四种方式",
        "paragraphId": "S08-P01",
        "paragraphNumber": 1,
        "lines": [
          "这就是佛陀所传授的止观双修。"
        ],
        "quotes": [
          {
            "id": "Q27",
            "source": "杂阿含经第464经",
            "text": "修习于止，终成于观，修习观已，亦成于止。谓圣弟子止、观俱修，得诸解脱界。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q27",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "止观双修・四种方式",
        "paragraphId": "S08-P02",
        "paragraphNumber": 2,
        "lines": [
          "透过呼吸，我们让身体止息下来，培育了「止」的定力；"
        ],
        "quotes": [
          {
            "id": "Q27",
            "source": "杂阿含经第464经",
            "text": "修习于止，终成于观，修习观已，亦成于止。谓圣弟子止、观俱修，得诸解脱界。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q27",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "止观双修・四种方式",
        "paragraphId": "S08-P03",
        "paragraphNumber": 3,
        "lines": [
          "又在呼吸的生灭中看清无常，开启了「观」的智慧。"
        ],
        "quotes": [
          {
            "id": "Q27",
            "source": "杂阿含经第464经",
            "text": "修习于止，终成于观，修习观已，亦成于止。谓圣弟子止、观俱修，得诸解脱界。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q27",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "止观双修・四种方式",
        "paragraphId": "S08-P04",
        "paragraphNumber": 4,
        "lines": [
          "「止观」两位使者齐心协力，终于把我们的心，稳稳地送到解脱的彼岸。"
        ],
        "quotes": [
          {
            "id": "Q27",
            "source": "杂阿含经第464经",
            "text": "修习于止，终成于观，修习观已，亦成于止。谓圣弟子止、观俱修，得诸解脱界。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q27",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "止观双修・四种方式",
        "paragraphId": "S08-P05",
        "paragraphNumber": 5,
        "lines": [
          "另外佛陀的弟子阿难也说明了，每个人的特质不同，适合的修行风格也完全不同。"
        ],
        "quotes": [
          {
            "id": "Q28",
            "source": "杂阿含经第560经",
            "text": "若比丘、比丘尼坐，作如是住心：善住心、局住心、调伏心、止观一心、等受，分别于法、量度，修习多修习已，得断诸使。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q28",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "止观双修・四种方式",
        "paragraphId": "S08-P06",
        "paragraphNumber": 6,
        "lines": [
          "【先止后观】的修行人："
        ],
        "quotes": [
          {
            "id": "Q28",
            "source": "杂阿含经第560经",
            "text": "若比丘、比丘尼坐，作如是住心：善住心、局住心、调伏心、止观一心、等受，分别于法、量度，修习多修习已，得断诸使。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q28",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "止观双修・四种方式",
        "paragraphId": "S08-P07",
        "paragraphNumber": 7,
        "lines": [
          "你喜欢先把船锚定好，先透过方法让心完全安定（止），"
        ],
        "quotes": [
          {
            "id": "Q28",
            "source": "杂阿含经第560经",
            "text": "若比丘、比丘尼坐，作如是住心：善住心、局住心、调伏心、止观一心、等受，分别于法、量度，修习多修习已，得断诸使。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q28",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "止观双修・四种方式",
        "paragraphId": "S08-P08",
        "paragraphNumber": 8,
        "lines": [
          "当心变得像止水一样平静时，再睁开智慧的眼去剖析世间的实相（观）。"
        ],
        "quotes": [
          {
            "id": "Q28",
            "source": "杂阿含经第560经",
            "text": "若比丘、比丘尼坐，作如是住心：善住心、局住心、调伏心、止观一心、等受，分别于法、量度，修习多修习已，得断诸使。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q28",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "止观双修・四种方式",
        "paragraphId": "S08-P09",
        "paragraphNumber": 9,
        "lines": [
          "【先观后止】的修行人："
        ],
        "quotes": [
          {
            "id": "Q29",
            "source": "杂阿含经第560经",
            "text": "比丘、比丘尼正坐思惟，于法选择、思量，住心：善住、局住、调伏、止观一心、等受，如是正向多住，得离诸使。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q29",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "止观双修・四种方式",
        "paragraphId": "S08-P10",
        "paragraphNumber": 10,
        "lines": [
          "你是理性思考者，喜欢先在生活中思维佛法、选择与思量真理（观），"
        ],
        "quotes": [
          {
            "id": "Q29",
            "source": "杂阿含经第560经",
            "text": "比丘、比丘尼正坐思惟，于法选择、思量，住心：善住、局住、调伏、止观一心、等受，如是正向多住，得离诸使。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q29",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "止观双修・四种方式",
        "paragraphId": "S08-P11",
        "paragraphNumber": 11,
        "lines": [
          "当大脑想通了、看透了，浮躁的心自然而然就会安顿沉淀下来（止）。"
        ],
        "quotes": [
          {
            "id": "Q29",
            "source": "杂阿含经第560经",
            "text": "比丘、比丘尼正坐思惟，于法选择、思量，住心：善住、局住、调伏、止观一心、等受，如是正向多住，得离诸使。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q29",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "止观双修・四种方式",
        "paragraphId": "S08-P12",
        "paragraphNumber": 12,
        "lines": [
          "【掉乱后止】的修行人：如果思绪被焦虑与杂念的大风吹得东倒西歪，"
        ],
        "quotes": [
          {
            "id": "Q30",
            "source": "杂阿含经第560经",
            "text": "比丘、比丘尼为掉乱所持，以调伏心坐，正坐住心：善住心、局住心、调伏、止观一心、等受住。如是正向多住已，则断诸使。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q30",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "止观双修・四种方式",
        "paragraphId": "S08-P13",
        "paragraphNumber": 13,
        "lines": [
          "别气馁，佛陀说，这时我们要先用特殊的技巧，调伏这颗狂奔的心。"
        ],
        "quotes": [
          {
            "id": "Q30",
            "source": "杂阿含经第560经",
            "text": "比丘、比丘尼为掉乱所持，以调伏心坐，正坐住心：善住心、局住心、调伏、止观一心、等受住。如是正向多住已，则断诸使。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q30",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "止观双修・四种方式",
        "paragraphId": "S08-P14",
        "paragraphNumber": 14,
        "lines": [
          "【止观并行】的修行人："
        ],
        "quotes": [
          {
            "id": "Q31",
            "source": "杂阿含经第560经",
            "text": "比丘、比丘尼止观和合俱行，作如是正向多住，则断诸使。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q31",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "止观双修・四种方式",
        "paragraphId": "S08-P15",
        "paragraphNumber": 15,
        "lines": [
          "你的定力与智慧像双手一样，齐头并进、和合俱行，在呼吸间同步成长。"
        ],
        "quotes": [
          {
            "id": "Q31",
            "source": "杂阿含经第560经",
            "text": "比丘、比丘尼止观和合俱行，作如是正向多住，则断诸使。",
            "sourceType": "canonical",
            "verification": "transcribed_from_video_not_externally_collated",
            "quoteId": "Q31",
            "relation": "影片下缘引文",
            "originalRelation": "影片下緣引文"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S09",
        "title": "论师实修手记・转场",
        "paragraphId": "S09-P01",
        "paragraphNumber": 1,
        "lines": [
          "但是，现代人的大脑真的太疲惫、太散乱了。"
        ],
        "quotes": [],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S09.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S09",
        "title": "论师实修手记・转场",
        "paragraphId": "S09-P02",
        "paragraphNumber": 2,
        "lines": [
          "我们常常才刚坐下一分钟，内心就变成了这片森林里横冲直撞的猕猴。"
        ],
        "quotes": [],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S09.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S09",
        "title": "论师实修手记・转场",
        "paragraphId": "S09-P03",
        "paragraphNumber": 3,
        "lines": [
          "一下子想著等一下要吃什么，一下子焦虑著未来的难题。"
        ],
        "quotes": [],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S09.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S09",
        "title": "论师实修手记・转场",
        "paragraphId": "S09-P04",
        "paragraphNumber": 4,
        "lines": [
          "就在小猫感到挫折的时候，天空突然亮起了一道温暖的光，"
        ],
        "quotes": [],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S09.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S09",
        "title": "论师实修手记・转场",
        "paragraphId": "S09-P05",
        "paragraphNumber": 5,
        "lines": [
          "一本凝聚了后世无数禅师智慧的《论师实修手记》来到了你身边。"
        ],
        "quotes": [],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S09.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S09",
        "title": "论师实修手记・转场",
        "paragraphId": "S09-P06",
        "paragraphNumber": 6,
        "lines": [
          "这虽然不是阿含经中佛陀的原话，却是流传千年的超实用辅助。"
        ],
        "quotes": [],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S09.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "论师调身・四格姿势",
        "paragraphId": "S10-P01",
        "paragraphNumber": 1,
        "lines": [
          "首先该如何调整我们的身体呢？"
        ],
        "quotes": [
          {
            "id": "Q32",
            "source": "莲花戒大师《修次中编／下编》（《菩提道次第广论》卷十四引述）",
            "text": "如《修次中编》、《下编》所说，于安乐具身具八法。足者，谓全跏趺，如毘卢遮那佛坐，或半跏趺。",
            "sourceType": "commentarial",
            "verification": "CBETA_Guanglun_quotation",
            "quoteId": "Q32",
            "relation": "原文对读",
            "originalRelation": "原文對讀"
          }
        ],
        "sourceNote": null,
        "context": "论师实修补充",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "论师调身・四格姿势",
        "paragraphId": "S10-P02",
        "paragraphNumber": 2,
        "lines": [
          "莲华戒大师在《修次中编》、《下编》，列出了一套物理调身指引。"
        ],
        "quotes": [
          {
            "id": "Q32",
            "source": "莲花戒大师《修次中编／下编》（《菩提道次第广论》卷十四引述）",
            "text": "如《修次中编》、《下编》所说，于安乐具身具八法。足者，谓全跏趺，如毘卢遮那佛坐，或半跏趺。",
            "sourceType": "commentarial",
            "verification": "CBETA_Guanglun_quotation",
            "quoteId": "Q32",
            "relation": "原文对读",
            "originalRelation": "原文對讀"
          }
        ],
        "sourceNote": null,
        "context": "论师实修补充",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "论师调身・四格姿势",
        "paragraphId": "S10-P03",
        "paragraphNumber": 3,
        "lines": [
          "第一【稳固坐姿】，双脚：选择单盘或双盘。"
        ],
        "quotes": [
          {
            "id": "Q32",
            "source": "莲花戒大师《修次中编／下编》（《菩提道次第广论》卷十四引述）",
            "text": "如《修次中编》、《下编》所说，于安乐具身具八法。足者，谓全跏趺，如毘卢遮那佛坐，或半跏趺。",
            "sourceType": "commentarial",
            "verification": "CBETA_Guanglun_quotation",
            "quoteId": "Q32",
            "relation": "原文对读",
            "originalRelation": "原文對讀"
          }
        ],
        "sourceNote": null,
        "context": "论师实修补充",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "论师调身・四格姿势",
        "paragraphId": "S10-P04",
        "paragraphNumber": 4,
        "lines": [
          "至于双手，不用死板限制，只要交叠放松在膝上或腹前即可。"
        ],
        "quotes": [
          {
            "id": "Q32",
            "source": "莲花戒大师《修次中编／下编》（《菩提道次第广论》卷十四引述）",
            "text": "如《修次中编》、《下编》所说，于安乐具身具八法。足者，谓全跏趺，如毘卢遮那佛坐，或半跏趺。",
            "sourceType": "commentarial",
            "verification": "CBETA_Guanglun_quotation",
            "quoteId": "Q32",
            "relation": "原文对读",
            "originalRelation": "原文對讀"
          }
        ],
        "sourceNote": null,
        "context": "论师实修补充",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "论师调身・四格姿势",
        "paragraphId": "S10-P05",
        "paragraphNumber": 5,
        "lines": [
          "第二【中轴对齐】，身体：让脊椎自然竖直，不要后仰也不要前屈；"
        ],
        "quotes": [
          {
            "id": "Q33",
            "source": "莲花戒大师《修次中编／下编》（《菩提道次第广论》卷十四引述）",
            "text": "身者，谓非过后仰，莫太前屈，端身内念。",
            "sourceType": "commentarial",
            "verification": "CBETA_Guanglun_quotation",
            "quoteId": "Q33",
            "relation": "原文对读",
            "originalRelation": "原文對讀"
          }
        ],
        "sourceNote": null,
        "context": "论师实修补充",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "论师调身・四格姿势",
        "paragraphId": "S10-P06",
        "paragraphNumber": 6,
        "lines": [
          "肩膀：保持平齐放松。"
        ],
        "quotes": [
          {
            "id": "Q34",
            "source": "莲花戒大师《修次中编／下编》（《菩提道次第广论》卷十四引述）",
            "text": "肩者，谓平齐而住。",
            "sourceType": "commentarial",
            "verification": "CBETA_Guanglun_quotation",
            "quoteId": "Q34",
            "relation": "原文对读",
            "originalRelation": "原文對讀"
          }
        ],
        "sourceNote": null,
        "context": "论师实修补充",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "论师调身・四格姿势",
        "paragraphId": "S10-P07",
        "paragraphNumber": 7,
        "lines": [
          "头部：不要偏斜。让鼻子与肚脐，正直地对齐在同一条垂直线上。"
        ],
        "quotes": [
          {
            "id": "Q35",
            "source": "莲花戒大师《修次中编／下编》（《菩提道次第广论》卷十四引述）",
            "text": "头者，莫扬，莫低，莫歪一方，自鼻至脐正直而住。",
            "sourceType": "commentarial",
            "verification": "CBETA_Guanglun_quotation",
            "quoteId": "Q35",
            "relation": "原文对读",
            "originalRelation": "原文對讀"
          }
        ],
        "sourceNote": null,
        "context": "论师实修补充",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "论师调身・四格姿势",
        "paragraphId": "S10-P08",
        "paragraphNumber": 8,
        "lines": [
          "第三【微调五官】，"
        ],
        "quotes": [
          {
            "id": "Q36",
            "source": "莲花戒大师《修次中编／下编》（《菩提道次第广论》卷十四引述）",
            "text": "眼者，谓不应太开，亦非太闭，垂注鼻端。",
            "sourceType": "commentarial",
            "verification": "CBETA_Guanglun_quotation",
            "quoteId": "Q36",
            "relation": "原文对读",
            "originalRelation": "原文對讀"
          }
        ],
        "sourceNote": null,
        "context": "论师实修补充",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "论师调身・四格姿势",
        "paragraphId": "S10-P09",
        "paragraphNumber": 9,
        "lines": [
          "双眼：把眼皮轻轻垂下，微张三分、垂注鼻端，"
        ],
        "quotes": [
          {
            "id": "Q36",
            "source": "莲花戒大师《修次中编／下编》（《菩提道次第广论》卷十四引述）",
            "text": "眼者，谓不应太开，亦非太闭，垂注鼻端。",
            "sourceType": "commentarial",
            "verification": "CBETA_Guanglun_quotation",
            "quoteId": "Q36",
            "relation": "原文对读",
            "originalRelation": "原文對讀"
          }
        ],
        "sourceNote": null,
        "context": "论师实修补充",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "论师调身・四格姿势",
        "paragraphId": "S10-P10",
        "paragraphNumber": 10,
        "lines": [
          "眼睛微张能让我们不昏沉、意识专注在出入息的鼻端；"
        ],
        "quotes": [
          {
            "id": "Q36",
            "source": "莲花戒大师《修次中编／下编》（《菩提道次第广论》卷十四引述）",
            "text": "眼者，谓不应太开，亦非太闭，垂注鼻端。",
            "sourceType": "commentarial",
            "verification": "CBETA_Guanglun_quotation",
            "quoteId": "Q36",
            "relation": "原文对读",
            "originalRelation": "原文對讀"
          }
        ],
        "sourceNote": null,
        "context": "论师实修补充",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "论师调身・四格姿势",
        "paragraphId": "S10-P11",
        "paragraphNumber": 11,
        "lines": [
          "牙齿嘴唇：自然闭合。舌尖：轻轻顶住上排牙齿内侧的齿龈。"
        ],
        "quotes": [
          {
            "id": "Q37",
            "source": "莲花戒大师《修次中编／下编》（《菩提道次第广论》卷十四引述）",
            "text": "齿与唇者，随自然住。舌者，令抵上齿。",
            "sourceType": "commentarial",
            "verification": "CBETA_Guanglun_quotation",
            "quoteId": "Q37",
            "relation": "原文对读",
            "originalRelation": "原文對讀"
          }
        ],
        "sourceNote": null,
        "context": "论师实修补充",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "论师调身・四格姿势",
        "paragraphId": "S10-P12",
        "paragraphNumber": 12,
        "lines": [
          "第四【徐徐而转】，当硬体对齐后，大师叮咛："
        ],
        "quotes": [
          {
            "id": "Q38",
            "source": "莲花戒大师《修次中编／下编》（《菩提道次第广论》卷十四引述）",
            "text": "息者，内外出入莫令有声、粗猛急滑，必使出入无所知觉，全无功用徐徐而转。",
            "sourceType": "commentarial",
            "verification": "CBETA_Guanglun_quotation",
            "quoteId": "Q38",
            "relation": "原文对读",
            "originalRelation": "原文對讀"
          }
        ],
        "sourceNote": null,
        "context": "论师实修补充",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "论师调身・四格姿势",
        "paragraphId": "S10-P13",
        "paragraphNumber": 13,
        "lines": [
          "让入息与出息维持在没有声音、不再粗猛急促的状态。"
        ],
        "quotes": [
          {
            "id": "Q38",
            "source": "莲花戒大师《修次中编／下编》（《菩提道次第广论》卷十四引述）",
            "text": "息者，内外出入莫令有声、粗猛急滑，必使出入无所知觉，全无功用徐徐而转。",
            "sourceType": "commentarial",
            "verification": "CBETA_Guanglun_quotation",
            "quoteId": "Q38",
            "relation": "原文对读",
            "originalRelation": "原文對讀"
          }
        ],
        "sourceNote": null,
        "context": "论师实修补充",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "论师调身・四格姿势",
        "paragraphId": "S10-P14",
        "paragraphNumber": 14,
        "lines": [
          "在全然放松中，呼吸开始全无功用地、徐徐而转。"
        ],
        "quotes": [
          {
            "id": "Q38",
            "source": "莲花戒大师《修次中编／下编》（《菩提道次第广论》卷十四引述）",
            "text": "息者，内外出入莫令有声、粗猛急滑，必使出入无所知觉，全无功用徐徐而转。",
            "sourceType": "commentarial",
            "verification": "CBETA_Guanglun_quotation",
            "quoteId": "Q38",
            "relation": "原文对读",
            "originalRelation": "原文對讀"
          }
        ],
        "sourceNote": null,
        "context": "论师实修补充",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S11",
        "title": "论师调心・数息随息止与收尾",
        "paragraphId": "S11-P01",
        "paragraphNumber": 1,
        "lines": [
          "身体调整好了，再来如何调心呢？首先是【数息：数数降噪】："
        ],
        "quotes": [
          {
            "id": "Q39",
            "source": "《安般守意经》金刚寺本",
            "text": "数为何等？入息出息，数十息无得过，十息无得减。十息：入息至竟投一，出息至竟投二。若投二意误，更从一投起。若至九投意误，更从一数起，令莫误。十息：入息出息数，是名为数。何用是数？但从是断家中念。",
            "sourceType": "commentarial",
            "verification": "thesis_quotation",
            "quoteId": "Q39",
            "relation": "原文对读",
            "originalRelation": "原文對讀"
          }
        ],
        "sourceNote": null,
        "context": "论师实修补充",
        "image": "../assets/S11.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S11",
        "title": "论师调心・数息随息止与收尾",
        "paragraphId": "S11-P02",
        "paragraphNumber": 2,
        "lines": [
          "当心太乱、抓不准呼吸时，就给大脑一份单纯的工作。"
        ],
        "quotes": [
          {
            "id": "Q39",
            "source": "《安般守意经》金刚寺本",
            "text": "数为何等？入息出息，数十息无得过，十息无得减。十息：入息至竟投一，出息至竟投二。若投二意误，更从一投起。若至九投意误，更从一数起，令莫误。十息：入息出息数，是名为数。何用是数？但从是断家中念。",
            "sourceType": "commentarial",
            "verification": "thesis_quotation",
            "quoteId": "Q39",
            "relation": "原文对读",
            "originalRelation": "原文對讀"
          }
        ],
        "sourceNote": null,
        "context": "论师实修补充",
        "image": "../assets/S11.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S11",
        "title": "论师调心・数息随息止与收尾",
        "paragraphId": "S11-P03",
        "paragraphNumber": 3,
        "lines": [
          "吸气、呼气，在心里默数「一、二、三」……一路数到「十」。"
        ],
        "quotes": [
          {
            "id": "Q39",
            "source": "《安般守意经》金刚寺本",
            "text": "数为何等？入息出息，数十息无得过，十息无得减。十息：入息至竟投一，出息至竟投二。若投二意误，更从一投起。若至九投意误，更从一数起，令莫误。十息：入息出息数，是名为数。何用是数？但从是断家中念。",
            "sourceType": "commentarial",
            "verification": "thesis_quotation",
            "quoteId": "Q39",
            "relation": "原文对读",
            "originalRelation": "原文對讀"
          }
        ],
        "sourceNote": null,
        "context": "论师实修补充",
        "image": "../assets/S11.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S11",
        "title": "论师调心・数息随息止与收尾",
        "paragraphId": "S11-P04",
        "paragraphNumber": 4,
        "lines": [
          "用数字当缰绳，把心神收回来。"
        ],
        "quotes": [
          {
            "id": "Q39",
            "source": "《安般守意经》金刚寺本",
            "text": "数为何等？入息出息，数十息无得过，十息无得减。十息：入息至竟投一，出息至竟投二。若投二意误，更从一投起。若至九投意误，更从一数起，令莫误。十息：入息出息数，是名为数。何用是数？但从是断家中念。",
            "sourceType": "commentarial",
            "verification": "thesis_quotation",
            "quoteId": "Q39",
            "relation": "原文对读",
            "originalRelation": "原文對讀"
          }
        ],
        "sourceNote": null,
        "context": "论师实修补充",
        "image": "../assets/S11.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S11",
        "title": "论师调心・数息随息止与收尾",
        "paragraphId": "S11-P05",
        "paragraphNumber": 5,
        "lines": [
          "再来是【随息：跟随呼吸】："
        ],
        "quotes": [
          {
            "id": "Q40",
            "source": "《安般守意经》金刚寺本",
            "text": "随为何等？入息至竟，当随莫投一；出息至竟，当随莫投二，是名随。何用是随？但从是断外念。",
            "sourceType": "commentarial",
            "verification": "thesis_quotation",
            "quoteId": "Q40",
            "relation": "原文对读",
            "originalRelation": "原文對讀"
          }
        ],
        "sourceNote": null,
        "context": "论师实修补充",
        "image": "../assets/S11.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S11",
        "title": "论师调心・数息随息止与收尾",
        "paragraphId": "S11-P06",
        "paragraphNumber": 6,
        "lines": [
          "当心念逐渐安定，我们就可以松开手、不再数数了。"
        ],
        "quotes": [
          {
            "id": "Q40",
            "source": "《安般守意经》金刚寺本",
            "text": "随为何等？入息至竟，当随莫投一；出息至竟，当随莫投二，是名随。何用是随？但从是断外念。",
            "sourceType": "commentarial",
            "verification": "thesis_quotation",
            "quoteId": "Q40",
            "relation": "原文对读",
            "originalRelation": "原文對讀"
          }
        ],
        "sourceNote": null,
        "context": "论师实修补充",
        "image": "../assets/S11.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S11",
        "title": "论师调心・数息随息止与收尾",
        "paragraphId": "S11-P07",
        "paragraphNumber": 7,
        "lines": [
          "心念只是纯粹地「跟随」著呼吸在鼻头的微细进出。"
        ],
        "quotes": [
          {
            "id": "Q40",
            "source": "《安般守意经》金刚寺本",
            "text": "随为何等？入息至竟，当随莫投一；出息至竟，当随莫投二，是名随。何用是随？但从是断外念。",
            "sourceType": "commentarial",
            "verification": "thesis_quotation",
            "quoteId": "Q40",
            "relation": "原文对读",
            "originalRelation": "原文對讀"
          }
        ],
        "sourceNote": null,
        "context": "论师实修补充",
        "image": "../assets/S11.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S11",
        "title": "论师调心・数息随息止与收尾",
        "paragraphId": "S11-P08",
        "paragraphNumber": 8,
        "lines": [
          "最后是【止：正念就绪】：当你只是纯粹地陪伴呼吸，"
        ],
        "quotes": [
          {
            "id": "Q41",
            "source": "《安般守意经》金刚寺本",
            "text": "止为何等，入息至竟，遍止鼻头。莫随。出息至竟，著鼻头，莫随。是为止。何用是止？但欲从是止念。",
            "sourceType": "commentarial",
            "verification": "author_supplied_correction",
            "quoteId": "Q41",
            "relation": "原文对读",
            "originalRelation": "原文對讀"
          }
        ],
        "sourceNote": null,
        "context": "论师实修补充",
        "image": "../assets/S11.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S11",
        "title": "论师调心・数息随息止与收尾",
        "paragraphId": "S11-P09",
        "paragraphNumber": 9,
        "lines": [
          "心灵的波浪终于完全停「止」，稳稳地锚定在当下。"
        ],
        "quotes": [
          {
            "id": "Q41",
            "source": "《安般守意经》金刚寺本",
            "text": "止为何等，入息至竟，遍止鼻头。莫随。出息至竟，著鼻头，莫随。是为止。何用是止？但欲从是止念。",
            "sourceType": "commentarial",
            "verification": "author_supplied_correction",
            "quoteId": "Q41",
            "relation": "原文对读",
            "originalRelation": "原文對讀"
          }
        ],
        "sourceNote": null,
        "context": "论师实修补充",
        "image": "../assets/S11.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S11",
        "title": "论师调心・数息随息止与收尾",
        "paragraphId": "S11-P10",
        "paragraphNumber": 10,
        "lines": [
          "身体正直了，心也安静了。现在，硬体与软体都已完美就绪。"
        ],
        "quotes": [
          {
            "id": "Q41",
            "source": "《安般守意经》金刚寺本",
            "text": "止为何等，入息至竟，遍止鼻头。莫随。出息至竟，著鼻头，莫随。是为止。何用是止？但欲从是止念。",
            "sourceType": "commentarial",
            "verification": "author_supplied_correction",
            "quoteId": "Q41",
            "relation": "原文对读",
            "originalRelation": "原文對讀"
          }
        ],
        "sourceNote": null,
        "context": "论师实修补充",
        "image": "../assets/S11.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S11",
        "title": "论师调心・数息随息止与收尾",
        "paragraphId": "S11-P11",
        "paragraphNumber": 11,
        "lines": [
          "我们就可以正式接回佛陀亲传的十六胜行大道，"
        ],
        "quotes": [
          {
            "id": "Q41",
            "source": "《安般守意经》金刚寺本",
            "text": "止为何等，入息至竟，遍止鼻头。莫随。出息至竟，著鼻头，莫随。是为止。何用是止？但欲从是止念。",
            "sourceType": "commentarial",
            "verification": "author_supplied_correction",
            "quoteId": "Q41",
            "relation": "原文对读",
            "originalRelation": "原文對讀"
          }
        ],
        "sourceNote": null,
        "context": "论师实修补充",
        "image": "../assets/S11.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S11",
        "title": "论师调心・数息随息止与收尾",
        "paragraphId": "S11-P12",
        "paragraphNumber": 12,
        "lines": [
          "重新去如实体验那第一步：吸气长时，知吸气长……"
        ],
        "quotes": [
          {
            "id": "Q41",
            "source": "《安般守意经》金刚寺本",
            "text": "止为何等，入息至竟，遍止鼻头。莫随。出息至竟，著鼻头，莫随。是为止。何用是止？但欲从是止念。",
            "sourceType": "commentarial",
            "verification": "author_supplied_correction",
            "quoteId": "Q41",
            "relation": "原文对读",
            "originalRelation": "原文對讀"
          }
        ],
        "sourceNote": null,
        "context": "论师实修补充",
        "image": "../assets/S11.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S12",
        "title": "片尾修行总览",
        "lines": [],
        "quotes": [],
        "sourceNote": null,
        "context": null,
        "image": null,
        "dimensions": null,
        "afterword": true,
        "textSummary": [
          {
            "title": "一、禅定准备",
            "paragraphs": [
              "持戒无悔，少欲少务，饮食知量，警策清醒，空闲寂静。"
            ],
            "rows": []
          },
          {
            "title": "二、远离五盖",
            "paragraphs": [
              "断世贪欲、离诸瞋恚、清净惛沉睡眠、断除掉举追悔、度越一切疑惑。"
            ],
            "rows": []
          },
          {
            "title": "三、禅定调身（后世论师建议）",
            "paragraphs": [
              "足者，谓全跏趺，如毘卢遮那佛坐，或半跏趺。",
              "眼者，不应太开，亦非太闭，垂注鼻端。",
              "身者，谓非过后仰，莫太前屈，端身内念。",
              "肩者，谓平齐而住。",
              "头者，莫扬，莫低，莫歪一方，且鼻至脐正直而住。",
              "齿与唇者，随自然住。",
              "舌者，令抵上齿。",
              "息者，内外出入莫令有声、粗猛急滑，必使出入无所知觉，全无功用徐徐而转。"
            ],
            "rows": []
          },
          {
            "title": "四、禅定调心（后世论师建议）",
            "paragraphs": [
              "数息 → 随息 → 止。"
            ],
            "rows": []
          },
          {
            "title": "五、十六胜行（止观双运）",
            "paragraphs": [],
            "rows": [
              [
                "身随观",
                "知息长 → 知息短 → 觉一切身 → 身行息"
              ],
              [
                "受随观",
                "觉知喜 → 觉知乐 → 觉知心行 → 心行息"
              ],
              [
                "心随观",
                "觉知心 → 觉知心悦 → 觉知心定 → 觉知心解脱"
              ],
              [
                "法随观",
                "观察无常 → 观察断 → 观察无欲 → 观察灭"
              ]
            ]
          }
        ],
        "editorialNote": [
          "本绘本以《杂阿含经》803经为主，参照出处所列经典；调身与调心另采论师补充，与阿含主体分开对读。",
          "口白是影片的白话诠释，解读仍请以原经文为准。也希望这本绘本能成为您走入经藏的起点。"
        ]
      }
    ],
    "stringMap": {
      "1": "1",
      "1 持戒無悔": "1 持戒无悔",
      "10": "10",
      "2": "2",
      "2 少欲少務": "2 少欲少务",
      "3": "3",
      "3 飲食知量": "3 饮食知量",
      "4": "4",
      "4 警策清醒": "4 警策清醒",
      "5": "5",
      "5 空閑寂靜": "5 空闲寂静",
      "6": "6",
      "7": "7",
      "8": "8",
      "9": "9",
      "中軸對齊": "中轴对齐",
      "令心喜": "令心喜",
      "令心攝": "令心摄",
      "令心解脫": "令心解脱",
      "先止後觀": "先止后观",
      "先觀後止": "先观后止",
      "十六勝行對照": "十六胜行对照",
      "十六勝行：受隨觀": "十六胜行：受随观",
      "十六勝行：心隨觀": "十六胜行：心随观",
      "十六勝行：法隨觀": "十六胜行：法随观",
      "十六勝行：身隨觀": "十六胜行：身随观",
      "安那（Āna）：入息": "安那（Āna）：入息",
      "徐徐而轉": "徐徐而转",
      "微調五官": "微调五官",
      "心行息": "心行息",
      "惛沉": "惛沉",
      "掉亂後止": "掉乱后止",
      "掉亂心": "掉乱心",
      "掉悔": "掉悔",
      "數息": "数息",
      "數息：數數降噪": "数息：数数降噪",
      "止": "止",
      "止觀並行": "止观并行",
      "止（Samatha）": "止（Samatha）",
      "止：正念就緒": "止：正念就绪",
      "由左到右：": "由左到右：",
      "疑": "疑",
      "眼微開": "眼微开",
      "瞋恚": "瞋恚",
      "知息短": "知息短",
      "知息長": "知息长",
      "穩固坐姿": "稳固坐姿",
      "舌抵上顎": "舌抵上颚",
      "般那（Apāna）：出息": "般那（Apāna）：出息",
      "覺一切身": "觉一切身",
      "覺知喜": "觉知喜",
      "覺知心": "觉知心",
      "覺知心行": "觉知心行",
      "覺知樂": "觉知乐",
      "觀斷": "观断",
      "觀滅": "观灭",
      "觀無常": "观无常",
      "觀無欲": "观无欲",
      "觀（Vipassana）": "观（Vipassana）",
      "論師實修手記": "论师实修手记",
      "貪欲": "贪欲",
      "身行息": "身行息",
      "閱讀說明": "阅读说明",
      "隨息": "随息",
      "隨息：跟隨呼吸": "随息：跟随呼吸",
      "齒唇自然合": "齿唇自然合"
    },
    "sceneTitles": {
      "S01": "安那般那・入息与出息",
      "S02": "禅定准备・轻装检查清单",
      "S03": "远离五盖",
      "S04": "十六胜行・身随观",
      "S05": "十六胜行・受随观",
      "S06": "十六胜行・心随观",
      "S07": "十六胜行・法随观",
      "S08": "止观双修・四种方式",
      "S09": "论师实修手记・转场",
      "S10": "论师调身・四格姿势",
      "S11": "论师调心・数息随息止与收尾",
      "S12": "片尾修行总览"
    },
    "artworkDescriptions": {
      "S01": "两只侧身闭眼的小猫分别呼吸，金色与蓝色气流呈现入息和出息。",
      "S02": "小猫透过轻装行走、整理行囊、适量饮食、洗脸保持清醒及安静坐禅，呈现五项禅定准备。",
      "S03": "披斗篷的小猫持杖走在森林中，周围五只小怪兽象征贪欲、瞋恚、惛沉、掉悔与疑。",
      "S04": "四栏森林中的小猫依序呈现知息长、知息短、觉一切身与身行息。",
      "S05": "四栏坐禅的小猫，分别呈现觉知喜、觉知乐、觉知心行与心行息。",
      "S06": "四栏小猫依序呈现觉知心、令心喜、令心摄与令心解脱；最后一栏可见敞开的鸟笼。",
      "S07": "四栏森林中的小猫，分别示意观无常、观断、观无欲与观灭。",
      "S08": "四栏以小猫、不同顺序的路径和止观标示，呈现先止后观、先观后止、掉乱后止与止观并行。",
      "S09": "森林中的小猫面对猿猴与心事，右侧受光的卷轴引入论师的实修补充。",
      "S10": "四栏示意稳固坐姿、中轴对齐、微调五官与徐徐呼吸，五官图卡分别呈现眼、齿唇和舌头。",
      "S11": "三栏坐禅的小猫分别示范数息、随息与止；数息栏旁有一至十的数字牌。",
      "S12": "以文字及表格汇整禅定准备、五盖、调身、十六胜行与调心，并附阅读说明。"
    }
  },
  "en": {
    "title": "安那般那與止觀",
    "layout": "caption-art-scripture",
    "scenes": [
      {
        "id": "S01",
        "title": "安那般那・入息與出息",
        "image": "assets/S01.png",
        "alt": "安那（Āna）：入息；般那（Apāna）：出息。兩個標題已烘焙於原圖，不另加。",
        "dimensions": [
          1672,
          941
        ],
        "start": 0,
        "artOverlay": [],
        "sourceType": "canonical_with_narration",
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S02",
        "title": "禪定準備・輕裝檢查清單",
        "image": "assets/S02.png",
        "alt": "1 持戒無悔；2 少欲少務；3 飲食知量；4 警策清醒；5 空閑寂靜。五塊木牌已有文字。",
        "dimensions": [
          1672,
          941
        ],
        "start": 7,
        "artOverlay": [],
        "sourceType": "canonical_with_narration",
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S03",
        "title": "遠離五蓋",
        "image": "assets/S03.png",
        "alt": "無中文名稱，五個名稱須新增，見下表。",
        "dimensions": [
          1672,
          941
        ],
        "start": 13,
        "artOverlay": [
          {
            "text": "貪欲",
            "x": 13.5,
            "y": 50.0,
            "width": 12.0,
            "color": "#000000",
            "fontSizeCqw": 5.0,
            "anchor": "top-left",
            "textAlign": "center",
            "visible": "entire_scene",
            "mobileMode": "scale_with_image"
          },
          {
            "text": "瞋恚",
            "x": 28.0,
            "y": 37.0,
            "width": 12.0,
            "color": "#000000",
            "fontSizeCqw": 5.0,
            "anchor": "top-left",
            "textAlign": "center",
            "visible": "entire_scene",
            "mobileMode": "scale_with_image"
          },
          {
            "text": "惛沉",
            "x": 45.0,
            "y": 24.0,
            "width": 13.0,
            "color": "#000000",
            "fontSizeCqw": 5.0,
            "anchor": "top-left",
            "textAlign": "center",
            "visible": "entire_scene",
            "mobileMode": "scale_with_image"
          },
          {
            "text": "掉悔",
            "x": 62.0,
            "y": 37.0,
            "width": 13.0,
            "color": "#000000",
            "fontSizeCqw": 5.0,
            "anchor": "top-left",
            "textAlign": "center",
            "visible": "entire_scene",
            "mobileMode": "scale_with_image"
          },
          {
            "text": "疑",
            "x": 82.0,
            "y": 50.0,
            "width": 8.0,
            "color": "#000000",
            "fontSizeCqw": 5.0,
            "anchor": "top-left",
            "textAlign": "center",
            "visible": "entire_scene",
            "mobileMode": "scale_with_image"
          }
        ],
        "sourceType": "canonical_with_narration",
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S04",
        "title": "十六勝行・身隨觀",
        "image": "assets/S04.png",
        "alt": "知息長、知息短、覺一切身、身行息，四格直書已存在。",
        "dimensions": [
          1672,
          941
        ],
        "start": 16,
        "artOverlay": [
          {
            "text": "十六勝行：身隨觀",
            "x": 27.0,
            "y": 84.0,
            "width": 48.0,
            "color": "#ffffff",
            "fontSizeCqw": 4.8,
            "anchor": "top-left",
            "textAlign": "center",
            "visible": "entire_scene",
            "mobileMode": "scale_with_image"
          }
        ],
        "sourceType": "canonical_with_narration",
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S05",
        "title": "十六勝行・受隨觀",
        "image": "assets/S05.png",
        "alt": "覺知喜、覺知樂、覺知心行、心行息，四格直書已存在。",
        "dimensions": [
          1672,
          941
        ],
        "start": 27,
        "artOverlay": [
          {
            "text": "十六勝行：受隨觀",
            "x": 27.0,
            "y": 84.0,
            "width": 48.0,
            "color": "#ffffff",
            "fontSizeCqw": 4.8,
            "anchor": "top-left",
            "textAlign": "center",
            "visible": "entire_scene",
            "mobileMode": "scale_with_image"
          }
        ],
        "sourceType": "canonical_with_narration",
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S06",
        "title": "十六勝行・心隨觀",
        "image": "assets/S06.png",
        "alt": "覺知心、令心喜、令心攝、令心解脫，四格直書已存在。",
        "dimensions": [
          1672,
          941
        ],
        "start": 43,
        "artOverlay": [
          {
            "text": "十六勝行：心隨觀",
            "x": 27.0,
            "y": 84.0,
            "width": 48.0,
            "color": "#ffffff",
            "fontSizeCqw": 4.8,
            "anchor": "top-left",
            "textAlign": "center",
            "visible": "entire_scene",
            "mobileMode": "scale_with_image"
          }
        ],
        "sourceType": "canonical_with_narration",
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S07",
        "title": "十六勝行・法隨觀",
        "image": "assets/S07.png",
        "alt": "觀無常、觀斷、觀無欲、觀滅，四格直書已存在。",
        "dimensions": [
          1672,
          941
        ],
        "start": 56,
        "artOverlay": [
          {
            "text": "十六勝行：法隨觀",
            "x": 27.0,
            "y": 84.0,
            "width": 48.0,
            "color": "#ffffff",
            "fontSizeCqw": 4.8,
            "anchor": "top-left",
            "textAlign": "center",
            "visible": "entire_scene",
            "mobileMode": "scale_with_image"
          }
        ],
        "sourceType": "canonical_with_narration",
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S08",
        "title": "止觀雙修・四種方式",
        "image": "assets/S08.png",
        "alt": "先止後觀、先觀後止、掉亂後止、止觀並行；止（Samatha）、觀（Vipassana）、掉亂心及箭頭均已存在。",
        "dimensions": [
          1672,
          941
        ],
        "start": 71,
        "artOverlay": [],
        "sourceType": "canonical_with_narration",
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S09",
        "title": "論師實修手記・轉場",
        "image": "assets/S09.png",
        "alt": "卷軸上的「論師實修手記」已存在。",
        "dimensions": [
          1672,
          941
        ],
        "start": 86,
        "artOverlay": [],
        "sourceType": "narration",
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S10",
        "title": "論師調身・四格姿勢",
        "image": "assets/S10.png",
        "alt": "穩固坐姿、中軸對齊、微調五官、徐徐而轉，四個標題已存在；第三格下緣三個小圖的說明文字尚未存在。",
        "dimensions": [
          1672,
          941
        ],
        "start": 92,
        "artOverlay": [
          {
            "text": "眼微開",
            "x": 52.0,
            "y": 87.0,
            "width": 6.2,
            "color": "#fff5d8",
            "fontSizeCqw": 1.4,
            "anchor": "top-left",
            "textAlign": "center",
            "visible": "entire_scene",
            "mobileMode": "outside_image_when_width_below_600px"
          },
          {
            "text": "齒唇自然合",
            "x": 59.1,
            "y": 87.0,
            "width": 7.3,
            "color": "#fff5d8",
            "fontSizeCqw": 1.4,
            "anchor": "top-left",
            "textAlign": "center",
            "visible": "entire_scene",
            "mobileMode": "outside_image_when_width_below_600px"
          },
          {
            "text": "舌抵上顎",
            "x": 67.1,
            "y": 87.0,
            "width": 6.2,
            "color": "#fff5d8",
            "fontSizeCqw": 1.4,
            "anchor": "top-left",
            "textAlign": "center",
            "visible": "entire_scene",
            "mobileMode": "outside_image_when_width_below_600px"
          }
        ],
        "sourceType": "commentarial",
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S11",
        "title": "論師調心・數息隨息止與收尾",
        "image": "assets/S11.png",
        "alt": "數息：數數降噪；隨息：跟隨呼吸；止：正念就緒；1–10數字皆已存在。",
        "dimensions": [
          1672,
          941
        ],
        "start": 106,
        "artOverlay": [],
        "sourceType": "commentarial",
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S12",
        "title": "片尾修行總覽",
        "image": null,
        "alt": "片尾修行總覽",
        "dimensions": null,
        "start": 118,
        "artOverlay": [],
        "sourceType": null,
        "darkOverlayOpacity": 0,
        "summaryRows": []
      }
    ],
    "pages": [
      {
        "scene": "S01",
        "title": "Ānāpāna: Breathing In and Out",
        "paragraphId": "S01-P01",
        "paragraphNumber": 1,
        "lines": [
          "On the path of practice, we all long for genuine peace of mind,"
        ],
        "quotes": [
          {
            "id": "Q01",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); related comparison to SA802",
            "text": "Mendicants, when mindfulness of breathing is developed and cultivated it is very fruitful and beneficial.\n\nWhen the mind is full of rapture, the body and mind become tranquil.",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q01",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第802經",
            "originalRelation": "影片下緣引文",
            "originalText": "若比丘修習安那般那念，多修習者，得身心止息，有覺有觀寂滅，純一明分想修習滿足。",
            "originalChineseText": "若比丘修習安那般那念，多修習者，得身心止息，有覺有觀寂滅，純一明分想修習滿足。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第802經",
            "originalSourceHref": "../index.html#Q01",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); related comparison to SA802",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "SA802 has no full Pāli parallel identified in the consulted SuttaCentral metadata. These related MN118 passages describe the benefits of mindfulness of breathing and tranquility of body and mind, rather than translating every Chinese phrase.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S01.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 0
      },
      {
        "scene": "S01",
        "title": "Ānāpāna: Breathing In and Out",
        "paragraphId": "S01-P02",
        "paragraphNumber": 2,
        "lines": [
          "and even to awaken the remarkable power of attention deep within us."
        ],
        "quotes": [
          {
            "id": "Q01",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); related comparison to SA802",
            "text": "Mendicants, when mindfulness of breathing is developed and cultivated it is very fruitful and beneficial.\n\nWhen the mind is full of rapture, the body and mind become tranquil.",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q01",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第802經",
            "originalRelation": "影片下緣引文",
            "originalText": "若比丘修習安那般那念，多修習者，得身心止息，有覺有觀寂滅，純一明分想修習滿足。",
            "originalChineseText": "若比丘修習安那般那念，多修習者，得身心止息，有覺有觀寂滅，純一明分想修習滿足。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第802經",
            "originalSourceHref": "../index.html#Q01",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); related comparison to SA802",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "SA802 has no full Pāli parallel identified in the consulted SuttaCentral metadata. These related MN118 passages describe the benefits of mindfulness of breathing and tranquility of body and mind, rather than translating every Chinese phrase.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S01.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 1
      },
      {
        "scene": "S01",
        "title": "Ānāpāna: Breathing In and Out",
        "paragraphId": "S01-P03",
        "paragraphNumber": 3,
        "lines": [
          "The Buddha taught a way of beginning meditation wherever we are, called ānāpāna."
        ],
        "quotes": [
          {
            "id": "Q01",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); related comparison to SA802",
            "text": "Mendicants, when mindfulness of breathing is developed and cultivated it is very fruitful and beneficial.\n\nWhen the mind is full of rapture, the body and mind become tranquil.",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q01",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第802經",
            "originalRelation": "影片下緣引文",
            "originalText": "若比丘修習安那般那念，多修習者，得身心止息，有覺有觀寂滅，純一明分想修習滿足。",
            "originalChineseText": "若比丘修習安那般那念，多修習者，得身心止息，有覺有觀寂滅，純一明分想修習滿足。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第802經",
            "originalSourceHref": "../index.html#Q01",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); related comparison to SA802",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "SA802 has no full Pāli parallel identified in the consulted SuttaCentral metadata. These related MN118 passages describe the benefits of mindfulness of breathing and tranquility of body and mind, rather than translating every Chinese phrase.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S01.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 2
      },
      {
        "scene": "S01",
        "title": "Ānāpāna: Breathing In and Out",
        "paragraphId": "S01-P04",
        "paragraphNumber": 4,
        "lines": [
          "The name may sound mysterious,"
        ],
        "quotes": [
          {
            "id": "Q01",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); related comparison to SA802",
            "text": "Mendicants, when mindfulness of breathing is developed and cultivated it is very fruitful and beneficial.\n\nWhen the mind is full of rapture, the body and mind become tranquil.",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q01",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第802經",
            "originalRelation": "影片下緣引文",
            "originalText": "若比丘修習安那般那念，多修習者，得身心止息，有覺有觀寂滅，純一明分想修習滿足。",
            "originalChineseText": "若比丘修習安那般那念，多修習者，得身心止息，有覺有觀寂滅，純一明分想修習滿足。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第802經",
            "originalSourceHref": "../index.html#Q01",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); related comparison to SA802",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "SA802 has no full Pāli parallel identified in the consulted SuttaCentral metadata. These related MN118 passages describe the benefits of mindfulness of breathing and tranquility of body and mind, rather than translating every Chinese phrase.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S01.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 3
      },
      {
        "scene": "S01",
        "title": "Ānāpāna: Breathing In and Out",
        "paragraphId": "S01-P05",
        "paragraphNumber": 5,
        "lines": [
          "but explained through the language of ancient Indian Sanskrit, it is quite approachable."
        ],
        "quotes": [
          {
            "id": "Q01",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); related comparison to SA802",
            "text": "Mendicants, when mindfulness of breathing is developed and cultivated it is very fruitful and beneficial.\n\nWhen the mind is full of rapture, the body and mind become tranquil.",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q01",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第802經",
            "originalRelation": "影片下緣引文",
            "originalText": "若比丘修習安那般那念，多修習者，得身心止息，有覺有觀寂滅，純一明分想修習滿足。",
            "originalChineseText": "若比丘修習安那般那念，多修習者，得身心止息，有覺有觀寂滅，純一明分想修習滿足。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第802經",
            "originalSourceHref": "../index.html#Q01",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); related comparison to SA802",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "SA802 has no full Pāli parallel identified in the consulted SuttaCentral metadata. These related MN118 passages describe the benefits of mindfulness of breathing and tranquility of body and mind, rather than translating every Chinese phrase.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S01.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 4
      },
      {
        "scene": "S01",
        "title": "Ānāpāna: Breathing In and Out",
        "paragraphId": "S01-P06",
        "paragraphNumber": 6,
        "lines": [
          "“Āna” means breathing in, and “apāna” means breathing out."
        ],
        "quotes": [
          {
            "id": "Q01",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); related comparison to SA802",
            "text": "Mendicants, when mindfulness of breathing is developed and cultivated it is very fruitful and beneficial.\n\nWhen the mind is full of rapture, the body and mind become tranquil.",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q01",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第802經",
            "originalRelation": "影片下緣引文",
            "originalText": "若比丘修習安那般那念，多修習者，得身心止息，有覺有觀寂滅，純一明分想修習滿足。",
            "originalChineseText": "若比丘修習安那般那念，多修習者，得身心止息，有覺有觀寂滅，純一明分想修習滿足。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第802經",
            "originalSourceHref": "../index.html#Q01",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); related comparison to SA802",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "SA802 has no full Pāli parallel identified in the consulted SuttaCentral metadata. These related MN118 passages describe the benefits of mindfulness of breathing and tranquility of body and mind, rather than translating every Chinese phrase.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S01.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 5
      },
      {
        "scene": "S01",
        "title": "Ānāpāna: Breathing In and Out",
        "paragraphId": "S01-P07",
        "paragraphNumber": 7,
        "lines": [
          "It means cultivating clear, attentive mindfulness through each breath in the present."
        ],
        "quotes": [
          {
            "id": "Q01",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); related comparison to SA802",
            "text": "Mendicants, when mindfulness of breathing is developed and cultivated it is very fruitful and beneficial.\n\nWhen the mind is full of rapture, the body and mind become tranquil.",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q01",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第802經",
            "originalRelation": "影片下緣引文",
            "originalText": "若比丘修習安那般那念，多修習者，得身心止息，有覺有觀寂滅，純一明分想修習滿足。",
            "originalChineseText": "若比丘修習安那般那念，多修習者，得身心止息，有覺有觀寂滅，純一明分想修習滿足。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第802經",
            "originalSourceHref": "../index.html#Q01",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); related comparison to SA802",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "SA802 has no full Pāli parallel identified in the consulted SuttaCentral metadata. These related MN118 passages describe the benefits of mindfulness of breathing and tranquility of body and mind, rather than translating every Chinese phrase.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S01.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 6
      },
      {
        "scene": "S02",
        "title": "Preparing for Meditation: A Travel-Light Checklist",
        "paragraphId": "S02-P01",
        "paragraphNumber": 1,
        "lines": [
          "Before we begin, the Buddha reminds us to prepare our bodies and minds with a “travel-light checklist.”"
        ],
        "quotes": [
          {
            "id": "Q02",
            "source": "MN 107 · With Moggallāna the Accountant — Bhikkhu Sujato / SuttaCentral (CC0); related ethics formula",
            "text": "‘Come, mendicant, be ethical and restrained in the monastic code, conducting yourself well and resorting for alms in suitable places. Seeing danger in the slightest fault, keep the rules you’ve undertaken.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q02",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第801經",
            "originalRelation": "影片下緣引文",
            "originalText": "住於淨戒、波羅提木叉律儀，威儀行處具足，於微細罪能生怖畏，受持學戒。",
            "originalChineseText": "住於淨戒、波羅提木叉律儀，威儀行處具足，於微細罪能生怖畏，受持學戒。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第801經",
            "originalSourceHref": "../index.html#Q02",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 107 · With Moggallāna the Accountant — Bhikkhu Sujato / SuttaCentral (CC0); related ethics formula",
            "sourceHref": "https://suttacentral.net/mn107/en/sujato",
            "comparisonNote": "SA801’s breathing preparations parallel AN5.96–98 as a group. Those Pāli texts do not contain this ethics sentence; MN107 supplies a separately identified related training formula.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S02.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 7
      },
      {
        "scene": "S02",
        "title": "Preparing for Meditation: A Travel-Light Checklist",
        "paragraphId": "S02-P02",
        "paragraphNumber": 2,
        "lines": [
          "First, settle in pure ethical conduct. Like the kitten taking care not to tread on flowers, avoid giving rise to remorse."
        ],
        "quotes": [
          {
            "id": "Q02",
            "source": "MN 107 · With Moggallāna the Accountant — Bhikkhu Sujato / SuttaCentral (CC0); related ethics formula",
            "text": "‘Come, mendicant, be ethical and restrained in the monastic code, conducting yourself well and resorting for alms in suitable places. Seeing danger in the slightest fault, keep the rules you’ve undertaken.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q02",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第801經",
            "originalRelation": "影片下緣引文",
            "originalText": "住於淨戒、波羅提木叉律儀，威儀行處具足，於微細罪能生怖畏，受持學戒。",
            "originalChineseText": "住於淨戒、波羅提木叉律儀，威儀行處具足，於微細罪能生怖畏，受持學戒。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第801經",
            "originalSourceHref": "../index.html#Q02",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 107 · With Moggallāna the Accountant — Bhikkhu Sujato / SuttaCentral (CC0); related ethics formula",
            "sourceHref": "https://suttacentral.net/mn107/en/sujato",
            "comparisonNote": "SA801’s breathing preparations parallel AN5.96–98 as a group. Those Pāli texts do not contain this ethics sentence; MN107 supplies a separately identified related training formula.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S02.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 8
      },
      {
        "scene": "S02",
        "title": "Preparing for Meditation: A Travel-Light Checklist",
        "paragraphId": "S02-P03",
        "paragraphNumber": 3,
        "lines": [
          "Second, lighten your life, setting aside heavy mental baggage and complicated duties for a while."
        ],
        "quotes": [
          {
            "id": "Q03",
            "source": "AN 5.98 · In the Wilderness — Bhikkhu Sujato / SuttaCentral (CC0); parallel group AN5.96–98 to SA801",
            "text": "It’s when a mendicant has few obligations and duties, and is unburdensome and contented with life’s necessities.",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q03",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第801經",
            "originalRelation": "影片下緣引文",
            "originalText": "少欲、少事、少務，是名二法多所饒益修習安那般那念。",
            "originalChineseText": "少欲、少事、少務，是名二法多所饒益修習安那般那念。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第801經",
            "originalSourceHref": "../index.html#Q03",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "AN 5.98 · In the Wilderness — Bhikkhu Sujato / SuttaCentral (CC0); parallel group AN5.96–98 to SA801",
            "sourceHref": "https://suttacentral.net/an5.98/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S02.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 9
      },
      {
        "scene": "S02",
        "title": "Preparing for Meditation: A Travel-Light Checklist",
        "paragraphId": "S02-P04",
        "paragraphNumber": 4,
        "lines": [
          "Third, help the body feel comfortable: eat in moderation, becoming neither drowsy nor hungry."
        ],
        "quotes": [
          {
            "id": "Q04",
            "source": "AN 5.98 · In the Wilderness — Bhikkhu Sujato / SuttaCentral (CC0); parallel group AN5.96–98 to SA801",
            "text": "They eat little, not devoted to filling their stomach.",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q04",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第801經",
            "originalRelation": "影片下緣引文",
            "originalText": "飲食知量，多少得中，不為飲食起求欲想，精勤思惟，是名三法多所饒益修安那般那念。",
            "originalChineseText": "飲食知量，多少得中，不為飲食起求欲想，精勤思惟，是名三法多所饒益修安那般那念。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第801經",
            "originalSourceHref": "../index.html#Q04",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "AN 5.98 · In the Wilderness — Bhikkhu Sujato / SuttaCentral (CC0); parallel group AN5.96–98 to SA801",
            "sourceHref": "https://suttacentral.net/an5.98/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S02.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 10
      },
      {
        "scene": "S02",
        "title": "Preparing for Meditation: A Travel-Light Checklist",
        "paragraphId": "S02-P05",
        "paragraphNumber": 5,
        "lines": [
          "Fourth, pat your face with cool dew and wake the mind from sleepiness and laziness."
        ],
        "quotes": [
          {
            "id": "Q05",
            "source": "AN 5.98 · In the Wilderness — Bhikkhu Sujato / SuttaCentral (CC0); parallel group AN5.96–98 to SA801",
            "text": "They are rarely drowsy, and are dedicated to wakefulness.",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q05",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第801經",
            "originalRelation": "影片下緣引文",
            "originalText": "初夜、後夜不著睡眠，精勤思惟，是名四法多所饒益修安那般那念。",
            "originalChineseText": "初夜、後夜不著睡眠，精勤思惟，是名四法多所饒益修安那般那念。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第801經",
            "originalSourceHref": "../index.html#Q05",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "AN 5.98 · In the Wilderness — Bhikkhu Sujato / SuttaCentral (CC0); parallel group AN5.96–98 to SA801",
            "sourceHref": "https://suttacentral.net/an5.98/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S02.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 11
      },
      {
        "scene": "S02",
        "title": "Preparing for Meditation: A Travel-Light Checklist",
        "paragraphId": "S02-P06",
        "paragraphNumber": 6,
        "lines": [
          "Fifth, choose a quiet place where you will not be disturbed."
        ],
        "quotes": [
          {
            "quoteId": "sa803",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "It’s when a mendicant—gone to a wilderness, or to the root of a tree, or to an empty hut—sits down cross-legged, sets their body straight, and brings mindfulness to the present.",
            "relation": "Verbatim Pāli comparison",
            "verification": "official_verbatim_excerpt",
            "originalSource": "《雜阿含經》第803經",
            "originalRelation": "原文對讀",
            "originalText": "或入林中、閑房、樹下，或空露地，端身正坐，繫念面前。",
            "originalChineseText": "或入林中、閑房、樹下，或空露地，端身正坐，繫念面前。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "《雜阿含經》第803經",
            "originalSourceHref": "../index.html#sa803",
            "originalVerification": "canonical/sa803.html；節錄末標點作句號",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "SA803 parallels MN118’s sixteen-step section (16.1–22.1), rather than the whole discourse.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S02.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 12
      },
      {
        "scene": "S03",
        "title": "Leaving the Five Hindrances Behind",
        "paragraphId": "S03-P01",
        "paragraphNumber": 1,
        "lines": [
          "When all these preparations are complete,"
        ],
        "quotes": [
          {
            "id": "Q06",
            "source": "MN 39 · The Longer Discourse at Assapura — Bhikkhu Sujato / SuttaCentral (CC0); related five-hindrance comparison",
            "text": "Giving up covetousness for the world, they meditate with a heart rid of covetousness, cleansing the mind of covetousness. Giving up ill will and malevolence, they meditate with a mind rid of ill will, full of sympathy for all living beings, cleansing the mind of ill will. Giving up dullness and drowsiness, they meditate with a mind rid of dullness and drowsiness, perceiving light, mindful and aware, cleansing the mind of dullness and drowsiness. Giving up restlessness and remorse, they meditate without restlessness, their mind settled internally, cleansing the mind of restlessness and remorse. Giving up doubt, they meditate having gone beyond doubt, not undecided about skillful qualities, cleansing the mind of doubt.\n\nThey give up these five hindrances, corruptions of the heart that weaken wisdom.",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q06",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "端身正坐，繫念面前，斷世貪愛，離欲清淨，瞋恚、睡眠、掉悔、疑斷，度諸疑惑，於諸善法心得決定，遠離五蓋煩惱於心，令慧力羸，為障礙分，不趣涅槃。",
            "originalChineseText": "端身正坐，繫念面前，斷世貪愛，離欲清淨，瞋恚、睡眠、掉悔、疑斷，度諸疑惑，於諸善法心得決定，遠離五蓋煩惱於心，令慧力羸，為障礙分，不趣涅槃。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q06",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 39 · The Longer Discourse at Assapura — Bhikkhu Sujato / SuttaCentral (CC0); related five-hindrance comparison",
            "sourceHref": "https://suttacentral.net/mn39/en/sujato",
            "comparisonNote": "MN118’s sixteen-step section does not include this preparatory five-hindrance formula. The related MN39 passage is quoted separately; it is not claimed to be a translation or full parallel of SA803.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S03.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 13
      },
      {
        "scene": "S03",
        "title": "Leaving the Five Hindrances Behind",
        "paragraphId": "S03-P02",
        "paragraphNumber": 2,
        "lines": [
          "we can move away from the five hindrances: sensual desire, ill will, dullness and drowsiness, restlessness and remorse, and doubt."
        ],
        "quotes": [
          {
            "id": "Q06",
            "source": "MN 39 · The Longer Discourse at Assapura — Bhikkhu Sujato / SuttaCentral (CC0); related five-hindrance comparison",
            "text": "Giving up covetousness for the world, they meditate with a heart rid of covetousness, cleansing the mind of covetousness. Giving up ill will and malevolence, they meditate with a mind rid of ill will, full of sympathy for all living beings, cleansing the mind of ill will. Giving up dullness and drowsiness, they meditate with a mind rid of dullness and drowsiness, perceiving light, mindful and aware, cleansing the mind of dullness and drowsiness. Giving up restlessness and remorse, they meditate without restlessness, their mind settled internally, cleansing the mind of restlessness and remorse. Giving up doubt, they meditate having gone beyond doubt, not undecided about skillful qualities, cleansing the mind of doubt.\n\nThey give up these five hindrances, corruptions of the heart that weaken wisdom.",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q06",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "端身正坐，繫念面前，斷世貪愛，離欲清淨，瞋恚、睡眠、掉悔、疑斷，度諸疑惑，於諸善法心得決定，遠離五蓋煩惱於心，令慧力羸，為障礙分，不趣涅槃。",
            "originalChineseText": "端身正坐，繫念面前，斷世貪愛，離欲清淨，瞋恚、睡眠、掉悔、疑斷，度諸疑惑，於諸善法心得決定，遠離五蓋煩惱於心，令慧力羸，為障礙分，不趣涅槃。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q06",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 39 · The Longer Discourse at Assapura — Bhikkhu Sujato / SuttaCentral (CC0); related five-hindrance comparison",
            "sourceHref": "https://suttacentral.net/mn39/en/sujato",
            "comparisonNote": "MN118’s sixteen-step section does not include this preparatory five-hindrance formula. The related MN39 passage is quoted separately; it is not claimed to be a translation or full parallel of SA803.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S03.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 14
      },
      {
        "scene": "S03",
        "title": "Leaving the Five Hindrances Behind",
        "paragraphId": "S03-P03",
        "paragraphNumber": 3,
        "lines": [
          "Now let us follow the kitten, pay mindful attention, and learn mindfulness of breathing."
        ],
        "quotes": [
          {
            "id": "Q06",
            "source": "MN 39 · The Longer Discourse at Assapura — Bhikkhu Sujato / SuttaCentral (CC0); related five-hindrance comparison",
            "text": "Giving up covetousness for the world, they meditate with a heart rid of covetousness, cleansing the mind of covetousness. Giving up ill will and malevolence, they meditate with a mind rid of ill will, full of sympathy for all living beings, cleansing the mind of ill will. Giving up dullness and drowsiness, they meditate with a mind rid of dullness and drowsiness, perceiving light, mindful and aware, cleansing the mind of dullness and drowsiness. Giving up restlessness and remorse, they meditate without restlessness, their mind settled internally, cleansing the mind of restlessness and remorse. Giving up doubt, they meditate having gone beyond doubt, not undecided about skillful qualities, cleansing the mind of doubt.\n\nThey give up these five hindrances, corruptions of the heart that weaken wisdom.",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q06",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "端身正坐，繫念面前，斷世貪愛，離欲清淨，瞋恚、睡眠、掉悔、疑斷，度諸疑惑，於諸善法心得決定，遠離五蓋煩惱於心，令慧力羸，為障礙分，不趣涅槃。",
            "originalChineseText": "端身正坐，繫念面前，斷世貪愛，離欲清淨，瞋恚、睡眠、掉悔、疑斷，度諸疑惑，於諸善法心得決定，遠離五蓋煩惱於心，令慧力羸，為障礙分，不趣涅槃。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q06",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 39 · The Longer Discourse at Assapura — Bhikkhu Sujato / SuttaCentral (CC0); related five-hindrance comparison",
            "sourceHref": "https://suttacentral.net/mn39/en/sujato",
            "comparisonNote": "MN118’s sixteen-step section does not include this preparatory five-hindrance formula. The related MN39 passage is quoted separately; it is not claimed to be a translation or full parallel of SA803.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S03.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 15
      },
      {
        "scene": "S04",
        "title": "The Sixteen Practices: Observing the Body",
        "paragraphId": "S04-P01",
        "paragraphNumber": 1,
        "lines": [
          "We begin with observing the body, which helps us settle physically."
        ],
        "quotes": [
          {
            "id": "Q07",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "Just mindful, they breathe in. Mindful, they breathe out. Breathing in heavily they know: ‘I’m breathing in heavily.’ Breathing out heavily they know: ‘I’m breathing out heavily.’ Breathing in lightly they know: ‘I’m breathing in lightly.’ Breathing out lightly they know: ‘I’m breathing out lightly.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q07",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "念於內息，繫念善學，念於外息，繫念善學。息長、息短。",
            "originalChineseText": "念於內息，繫念善學，念於外息，繫念善學。息長、息短。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q07",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "The Chinese says long/short; Sujato renders the Pāli here as heavily/lightly. The narration follows the Chinese story while this quotation retains Sujato’s exact wording.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S04.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 16
      },
      {
        "scene": "S04",
        "title": "The Sixteen Practices: Observing the Body",
        "paragraphId": "S04-P02",
        "paragraphNumber": 2,
        "lines": [
          "First, know a long breath: when you breathe in or out at length, do not try to control it."
        ],
        "quotes": [
          {
            "id": "Q07",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "Just mindful, they breathe in. Mindful, they breathe out. Breathing in heavily they know: ‘I’m breathing in heavily.’ Breathing out heavily they know: ‘I’m breathing out heavily.’ Breathing in lightly they know: ‘I’m breathing in lightly.’ Breathing out lightly they know: ‘I’m breathing out lightly.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q07",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "念於內息，繫念善學，念於外息，繫念善學。息長、息短。",
            "originalChineseText": "念於內息，繫念善學，念於外息，繫念善學。息長、息短。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q07",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "The Chinese says long/short; Sujato renders the Pāli here as heavily/lightly. The narration follows the Chinese story while this quotation retains Sujato’s exact wording.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S04.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 17
      },
      {
        "scene": "S04",
        "title": "The Sixteen Practices: Observing the Body",
        "paragraphId": "S04-P03",
        "paragraphNumber": 3,
        "lines": [
          "Simply know, “The breath is now moving in and out at length.”"
        ],
        "quotes": [
          {
            "id": "Q07",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "Just mindful, they breathe in. Mindful, they breathe out. Breathing in heavily they know: ‘I’m breathing in heavily.’ Breathing out heavily they know: ‘I’m breathing out heavily.’ Breathing in lightly they know: ‘I’m breathing in lightly.’ Breathing out lightly they know: ‘I’m breathing out lightly.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q07",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "念於內息，繫念善學，念於外息，繫念善學。息長、息短。",
            "originalChineseText": "念於內息，繫念善學，念於外息，繫念善學。息長、息短。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q07",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "The Chinese says long/short; Sujato renders the Pāli here as heavily/lightly. The narration follows the Chinese story while this quotation retains Sujato’s exact wording.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S04.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 18
      },
      {
        "scene": "S04",
        "title": "The Sixteen Practices: Observing the Body",
        "paragraphId": "S04-P04",
        "paragraphNumber": 4,
        "lines": [
          "Second, know a short breath: when the in-breath and out-breath are short,"
        ],
        "quotes": [
          {
            "id": "Q07",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "Just mindful, they breathe in. Mindful, they breathe out. Breathing in heavily they know: ‘I’m breathing in heavily.’ Breathing out heavily they know: ‘I’m breathing out heavily.’ Breathing in lightly they know: ‘I’m breathing in lightly.’ Breathing out lightly they know: ‘I’m breathing out lightly.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q07",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "念於內息，繫念善學，念於外息，繫念善學。息長、息短。",
            "originalChineseText": "念於內息，繫念善學，念於外息，繫念善學。息長、息短。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q07",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "The Chinese says long/short; Sujato renders the Pāli here as heavily/lightly. The narration follows the Chinese story while this quotation retains Sujato’s exact wording.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S04.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 19
      },
      {
        "scene": "S04",
        "title": "The Sixteen Practices: Observing the Body",
        "paragraphId": "S04-P05",
        "paragraphNumber": 5,
        "lines": [
          "just watch clearly: “The breath is now brief and subtle.”"
        ],
        "quotes": [
          {
            "id": "Q07",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "Just mindful, they breathe in. Mindful, they breathe out. Breathing in heavily they know: ‘I’m breathing in heavily.’ Breathing out heavily they know: ‘I’m breathing out heavily.’ Breathing in lightly they know: ‘I’m breathing in lightly.’ Breathing out lightly they know: ‘I’m breathing out lightly.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q07",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "念於內息，繫念善學，念於外息，繫念善學。息長、息短。",
            "originalChineseText": "念於內息，繫念善學，念於外息，繫念善學。息長、息短。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q07",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "The Chinese says long/short; Sujato renders the Pāli here as heavily/lightly. The narration follows the Chinese story while this quotation retains Sujato’s exact wording.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S04.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 20
      },
      {
        "scene": "S04",
        "title": "The Sixteen Practices: Observing the Body",
        "paragraphId": "S04-P06",
        "paragraphNumber": 6,
        "lines": [
          "Third, experience the whole body: do not keep your attention fixed only on the breath at the nose."
        ],
        "quotes": [
          {
            "id": "Q08",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "They practice like this: ‘I’ll breathe in experiencing the whole body.’ They practice like this: ‘I’ll breathe out experiencing the whole body.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q08",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "覺知一切身入息，於一切身入息善學；覺知一切身出息，於一切身出息善學。",
            "originalChineseText": "覺知一切身入息，於一切身入息善學；覺知一切身出息，於一切身出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q08",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S04.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 21
      },
      {
        "scene": "S04",
        "title": "The Sixteen Practices: Observing the Body",
        "paragraphId": "S04-P07",
        "paragraphNumber": 7,
        "lines": [
          "Spread awareness like a blanket, feeling the subtle movements throughout the body as you breathe."
        ],
        "quotes": [
          {
            "id": "Q08",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "They practice like this: ‘I’ll breathe in experiencing the whole body.’ They practice like this: ‘I’ll breathe out experiencing the whole body.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q08",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "覺知一切身入息，於一切身入息善學；覺知一切身出息，於一切身出息善學。",
            "originalChineseText": "覺知一切身入息，於一切身入息善學；覺知一切身出息，於一切身出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q08",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S04.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 22
      },
      {
        "scene": "S04",
        "title": "The Sixteen Practices: Observing the Body",
        "paragraphId": "S04-P08",
        "paragraphNumber": 8,
        "lines": [
          "Fourth, still the physical process."
        ],
        "quotes": [
          {
            "id": "Q09",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "They practice like this: ‘I’ll breathe in stilling the physical process.’ They practice like this: ‘I’ll breathe out stilling the physical process.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q09",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "覺知一切身行息入息，於一切身行息入息善學；覺知一切身行息出息，於一切身行息出息善學。",
            "originalChineseText": "覺知一切身行息入息，於一切身行息入息善學；覺知一切身行息出息，於一切身行息出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q09",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S04.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 23
      },
      {
        "scene": "S04",
        "title": "The Sixteen Practices: Observing the Body",
        "paragraphId": "S04-P09",
        "paragraphNumber": 9,
        "lines": [
          "As the whole body rests in the breath, tense muscles relax and racing thoughts put on the brakes."
        ],
        "quotes": [
          {
            "id": "Q09",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "They practice like this: ‘I’ll breathe in stilling the physical process.’ They practice like this: ‘I’ll breathe out stilling the physical process.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q09",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "覺知一切身行息入息，於一切身行息入息善學；覺知一切身行息出息，於一切身行息出息善學。",
            "originalChineseText": "覺知一切身行息入息，於一切身行息入息善學；覺知一切身行息出息，於一切身行息出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q09",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S04.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 24
      },
      {
        "scene": "S04",
        "title": "The Sixteen Practices: Observing the Body",
        "paragraphId": "S04-P10",
        "paragraphNumber": 10,
        "lines": [
          "Body and breath reach a depth of calm we have never experienced before."
        ],
        "quotes": [
          {
            "id": "Q09",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "They practice like this: ‘I’ll breathe in stilling the physical process.’ They practice like this: ‘I’ll breathe out stilling the physical process.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q09",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "覺知一切身行息入息，於一切身行息入息善學；覺知一切身行息出息，於一切身行息出息善學。",
            "originalChineseText": "覺知一切身行息入息，於一切身行息入息善學；覺知一切身行息出息，於一切身行息出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q09",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S04.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 25
      },
      {
        "scene": "S04",
        "title": "The Sixteen Practices: Observing the Body",
        "paragraphId": "S04-P11",
        "paragraphNumber": 11,
        "lines": [
          "At this time, with keen effort, awareness, and mindfulness, we subdue covetousness and sorrow for the world."
        ],
        "quotes": [
          {
            "id": "Q10",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "text": "For I say that the in-breaths and out-breaths are an aspect of the body. That’s why at that time a mendicant is meditating by observing an aspect of the body—keen, aware, and mindful, rid of covetousness and displeasure for the world.",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q10",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "中部118經・入出息念經",
            "originalRelation": "影片下緣引文",
            "originalText": "我說這樣是在諸身中的一種，即：吸氣與呼氣。比丘們！因此，在這裡，在那時，比丘在身上隨看身地住：熱心的、正知的、有念的，調伏世間中的貪婪、憂惱。",
            "originalChineseText": "我說這樣是在諸身中的一種，即：吸氣與呼氣。比丘們！因此，在這裡，在那時，比丘在身上隨看身地住：熱心的、正知的、有念的，調伏世間中的貪婪、憂惱。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "中部118經・入出息念經",
            "originalSourceHref": "../index.html#Q10",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S04.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 26
      },
      {
        "scene": "S05",
        "title": "The Sixteen Practices: Observing Feelings",
        "paragraphId": "S05-P01",
        "paragraphNumber": 1,
        "lines": [
          "As the body grows completely still, the mind’s sensitivity begins to sharpen."
        ],
        "quotes": [
          {
            "id": "Q11",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "They practice like this: ‘I’ll breathe in experiencing rapture.’ They practice like this: ‘I’ll breathe out experiencing rapture.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q11",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "覺知喜入息，於覺知喜入息善學；覺知喜出息，於覺知喜出息善學。",
            "originalChineseText": "覺知喜入息，於覺知喜入息善學；覺知喜出息，於覺知喜出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q11",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 27
      },
      {
        "scene": "S05",
        "title": "The Sixteen Practices: Observing Feelings",
        "paragraphId": "S05-P02",
        "paragraphNumber": 2,
        "lines": [
          "Next, we enter the observation of feelings, bringing emotions and sensations into harmony."
        ],
        "quotes": [
          {
            "id": "Q11",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "They practice like this: ‘I’ll breathe in experiencing rapture.’ They practice like this: ‘I’ll breathe out experiencing rapture.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q11",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "覺知喜入息，於覺知喜入息善學；覺知喜出息，於覺知喜出息善學。",
            "originalChineseText": "覺知喜入息，於覺知喜入息善學；覺知喜出息，於覺知喜出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q11",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 28
      },
      {
        "scene": "S05",
        "title": "The Sixteen Practices: Observing Feelings",
        "paragraphId": "S05-P03",
        "paragraphNumber": 3,
        "lines": [
          "First, experience rapture."
        ],
        "quotes": [
          {
            "id": "Q11",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "They practice like this: ‘I’ll breathe in experiencing rapture.’ They practice like this: ‘I’ll breathe out experiencing rapture.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q11",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "覺知喜入息，於覺知喜入息善學；覺知喜出息，於覺知喜出息善學。",
            "originalChineseText": "覺知喜入息，於覺知喜入息善學；覺知喜出息，於覺知喜出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q11",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 29
      },
      {
        "scene": "S05",
        "title": "The Sixteen Practices: Observing Feelings",
        "paragraphId": "S05-P04",
        "paragraphNumber": 4,
        "lines": [
          "As the breath becomes increasingly cool and refreshing, joy naturally wells up within us like spring water."
        ],
        "quotes": [
          {
            "id": "Q11",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "They practice like this: ‘I’ll breathe in experiencing rapture.’ They practice like this: ‘I’ll breathe out experiencing rapture.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q11",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "覺知喜入息，於覺知喜入息善學；覺知喜出息，於覺知喜出息善學。",
            "originalChineseText": "覺知喜入息，於覺知喜入息善學；覺知喜出息，於覺知喜出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q11",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 30
      },
      {
        "scene": "S05",
        "title": "The Sixteen Practices: Observing Feelings",
        "paragraphId": "S05-P05",
        "paragraphNumber": 5,
        "lines": [
          "Clearly notice this delight, neither resisting it nor clinging to it."
        ],
        "quotes": [
          {
            "id": "Q11",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "They practice like this: ‘I’ll breathe in experiencing rapture.’ They practice like this: ‘I’ll breathe out experiencing rapture.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q11",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "覺知喜入息，於覺知喜入息善學；覺知喜出息，於覺知喜出息善學。",
            "originalChineseText": "覺知喜入息，於覺知喜入息善學；覺知喜出息，於覺知喜出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q11",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 31
      },
      {
        "scene": "S05",
        "title": "The Sixteen Practices: Observing Feelings",
        "paragraphId": "S05-P06",
        "paragraphNumber": 6,
        "lines": [
          "Second, experience bliss."
        ],
        "quotes": [
          {
            "id": "Q12",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "They practice like this: ‘I’ll breathe in experiencing bliss.’ They practice like this: ‘I’ll breathe out experiencing bliss.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q12",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "覺知樂入息，於覺知樂入息善學；覺知樂出息，於覺知樂出息善學。",
            "originalChineseText": "覺知樂入息，於覺知樂入息善學；覺知樂出息，於覺知樂出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q12",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 32
      },
      {
        "scene": "S05",
        "title": "The Sixteen Practices: Observing Feelings",
        "paragraphId": "S05-P07",
        "paragraphNumber": 7,
        "lines": [
          "Gradually, the lively joy settles into a deep, warm comfort and contentment."
        ],
        "quotes": [
          {
            "id": "Q12",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "They practice like this: ‘I’ll breathe in experiencing bliss.’ They practice like this: ‘I’ll breathe out experiencing bliss.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q12",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "覺知樂入息，於覺知樂入息善學；覺知樂出息，於覺知樂出息善學。",
            "originalChineseText": "覺知樂入息，於覺知樂入息善學；覺知樂出息，於覺知樂出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q12",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 33
      },
      {
        "scene": "S05",
        "title": "The Sixteen Practices: Observing Feelings",
        "paragraphId": "S05-P08",
        "paragraphNumber": 8,
        "lines": [
          "This bliss feels thoroughly healing, as though the whole body were wrapped in gentle light."
        ],
        "quotes": [
          {
            "id": "Q12",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "They practice like this: ‘I’ll breathe in experiencing bliss.’ They practice like this: ‘I’ll breathe out experiencing bliss.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q12",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "覺知樂入息，於覺知樂入息善學；覺知樂出息，於覺知樂出息善學。",
            "originalChineseText": "覺知樂入息，於覺知樂入息善學；覺知樂出息，於覺知樂出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q12",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 34
      },
      {
        "scene": "S05",
        "title": "The Sixteen Practices: Observing Feelings",
        "paragraphId": "S05-P09",
        "paragraphNumber": 9,
        "lines": [
          "Third, experience the mental process."
        ],
        "quotes": [
          {
            "id": "Q13",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "They practice like this: ‘I’ll breathe in experiencing the mental process.’ They practice like this: ‘I’ll breathe out experiencing the mental process.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q13",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "覺知心行入息，於覺知心行入息善學；覺知心行出息，於覺知心行出息善學。",
            "originalChineseText": "覺知心行入息，於覺知心行入息善學；覺知心行出息，於覺知心行出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q13",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 35
      },
      {
        "scene": "S05",
        "title": "The Sixteen Practices: Observing Feelings",
        "paragraphId": "S05-P10",
        "paragraphNumber": 10,
        "lines": [
          "Now the Buddha reminds us to observe: how do these pleasant feelings stir the mind?"
        ],
        "quotes": [
          {
            "id": "Q13",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "They practice like this: ‘I’ll breathe in experiencing the mental process.’ They practice like this: ‘I’ll breathe out experiencing the mental process.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q13",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "覺知心行入息，於覺知心行入息善學；覺知心行出息，於覺知心行出息善學。",
            "originalChineseText": "覺知心行入息，於覺知心行入息善學；覺知心行出息，於覺知心行出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q13",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 36
      },
      {
        "scene": "S05",
        "title": "The Sixteen Practices: Observing Feelings",
        "paragraphId": "S05-P11",
        "paragraphNumber": 11,
        "lines": [
          "Feelings bring thoughts, and thoughts bring emotions."
        ],
        "quotes": [
          {
            "id": "Q13",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "They practice like this: ‘I’ll breathe in experiencing the mental process.’ They practice like this: ‘I’ll breathe out experiencing the mental process.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q13",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "覺知心行入息，於覺知心行入息善學；覺知心行出息，於覺知心行出息善學。",
            "originalChineseText": "覺知心行入息，於覺知心行入息善學；覺知心行出息，於覺知心行出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q13",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 37
      },
      {
        "scene": "S05",
        "title": "The Sixteen Practices: Observing Feelings",
        "paragraphId": "S05-P12",
        "paragraphNumber": 12,
        "lines": [
          "Watch the subtle ripples spreading across the mind like water. Simply watch, without being carried away."
        ],
        "quotes": [
          {
            "id": "Q13",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "They practice like this: ‘I’ll breathe in experiencing the mental process.’ They practice like this: ‘I’ll breathe out experiencing the mental process.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q13",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "覺知心行入息，於覺知心行入息善學；覺知心行出息，於覺知心行出息善學。",
            "originalChineseText": "覺知心行入息，於覺知心行入息善學；覺知心行出息，於覺知心行出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q13",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 38
      },
      {
        "scene": "S05",
        "title": "The Sixteen Practices: Observing Feelings",
        "paragraphId": "S05-P13",
        "paragraphNumber": 13,
        "lines": [
          "Fourth, still the mental process: simply keep company with these feelings, without weaving more stories around them."
        ],
        "quotes": [
          {
            "id": "Q14",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "They practice like this: ‘I’ll breathe in stilling the mental process.’ They practice like this: ‘I’ll breathe out stilling the mental process.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q14",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "覺知心行息入息，於覺知心行息入息善學；覺知心行息出息，於覺知心行息出息善學。",
            "originalChineseText": "覺知心行息入息，於覺知心行息入息善學；覺知心行息出息，於覺知心行息出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q14",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 39
      },
      {
        "scene": "S05",
        "title": "The Sixteen Practices: Observing Feelings",
        "paragraphId": "S05-P14",
        "paragraphNumber": 14,
        "lines": [
          "The ripples of the mind will naturally spread out and gradually settle."
        ],
        "quotes": [
          {
            "id": "Q14",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "They practice like this: ‘I’ll breathe in stilling the mental process.’ They practice like this: ‘I’ll breathe out stilling the mental process.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q14",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "覺知心行息入息，於覺知心行息入息善學；覺知心行息出息，於覺知心行息出息善學。",
            "originalChineseText": "覺知心行息入息，於覺知心行息入息善學；覺知心行息出息，於覺知心行息出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q14",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 40
      },
      {
        "scene": "S05",
        "title": "The Sixteen Practices: Observing Feelings",
        "paragraphId": "S05-P15",
        "paragraphNumber": 15,
        "lines": [
          "At last the mind is as still as a mirror without a ripple, reflecting utter quiet."
        ],
        "quotes": [
          {
            "id": "Q14",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "They practice like this: ‘I’ll breathe in stilling the mental process.’ They practice like this: ‘I’ll breathe out stilling the mental process.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q14",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "覺知心行息入息，於覺知心行息入息善學；覺知心行息出息，於覺知心行息出息善學。",
            "originalChineseText": "覺知心行息入息，於覺知心行息入息善學；覺知心行息出息，於覺知心行息出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q14",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 41
      },
      {
        "scene": "S05",
        "title": "The Sixteen Practices: Observing Feelings",
        "paragraphId": "S05-P16",
        "paragraphNumber": 16,
        "lines": [
          "Seeing the rise and fall of emotions and feelings, we dwell among feelings in this way and subdue covetousness and sorrow for the world."
        ],
        "quotes": [
          {
            "id": "Q15",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "text": "For I say that careful application of mind to the in-breaths and out-breaths is an aspect of feelings. That’s why at that time a mendicant is meditating by observing an aspect of feelings—keen, aware, and mindful, rid of covetousness and displeasure for the world.",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q15",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "中部118經・入出息念經",
            "originalRelation": "影片下緣引文",
            "originalText": "這樣是在諸受中受的一種，即：吸氣與呼氣的好好作意。比丘們！因此，在這裡，在那時，比丘在諸受上隨看受地住：熱心的、正知的、有念的，調伏世間中的貪婪、憂惱。",
            "originalChineseText": "這樣是在諸受中受的一種，即：吸氣與呼氣的好好作意。比丘們！因此，在這裡，在那時，比丘在諸受上隨看受地住：熱心的、正知的、有念的，調伏世間中的貪婪、憂惱。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "中部118經・入出息念經",
            "originalSourceHref": "../index.html#Q15",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 42
      },
      {
        "scene": "S06",
        "title": "The Sixteen Practices: Observing the Mind",
        "paragraphId": "S06-P01",
        "paragraphNumber": 1,
        "lines": [
          "The body is relaxed and emotions have settled. Now we turn to the commander of our practice: the mind itself."
        ],
        "quotes": [
          {
            "id": "Q16",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "They practice like this: ‘I’ll breathe in experiencing the mind.’ They practice like this: ‘I’ll breathe out experiencing the mind.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q16",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "覺知心入息，於覺知心入息善學；覺知心出息，於覺知心出息善學。",
            "originalChineseText": "覺知心入息，於覺知心入息善學；覺知心出息，於覺知心出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q16",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 43
      },
      {
        "scene": "S06",
        "title": "The Sixteen Practices: Observing the Mind",
        "paragraphId": "S06-P02",
        "paragraphNumber": 2,
        "lines": [
          "Next comes observing the mind, seeing it clearly and guiding it."
        ],
        "quotes": [
          {
            "id": "Q16",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "They practice like this: ‘I’ll breathe in experiencing the mind.’ They practice like this: ‘I’ll breathe out experiencing the mind.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q16",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "覺知心入息，於覺知心入息善學；覺知心出息，於覺知心出息善學。",
            "originalChineseText": "覺知心入息，於覺知心入息善學；覺知心出息，於覺知心出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q16",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 44
      },
      {
        "scene": "S06",
        "title": "The Sixteen Practices: Observing the Mind",
        "paragraphId": "S06-P03",
        "paragraphNumber": 3,
        "lines": [
          "First, experience the mind: turn quietly inward and look at your mind right now. Is it clear and bright?"
        ],
        "quotes": [
          {
            "id": "Q16",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "They practice like this: ‘I’ll breathe in experiencing the mind.’ They practice like this: ‘I’ll breathe out experiencing the mind.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q16",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "覺知心入息，於覺知心入息善學；覺知心出息，於覺知心出息善學。",
            "originalChineseText": "覺知心入息，於覺知心入息善學；覺知心出息，於覺知心出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q16",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 45
      },
      {
        "scene": "S06",
        "title": "The Sixteen Practices: Observing the Mind",
        "paragraphId": "S06-P04",
        "paragraphNumber": 4,
        "lines": [
          "Or is it a little distracted or drowsy? See it just as it is at this moment."
        ],
        "quotes": [
          {
            "id": "Q16",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "They practice like this: ‘I’ll breathe in experiencing the mind.’ They practice like this: ‘I’ll breathe out experiencing the mind.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q16",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "覺知心入息，於覺知心入息善學；覺知心出息，於覺知心出息善學。",
            "originalChineseText": "覺知心入息，於覺知心入息善學；覺知心出息，於覺知心出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q16",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 46
      },
      {
        "scene": "S06",
        "title": "The Sixteen Practices: Observing the Mind",
        "paragraphId": "S06-P05",
        "paragraphNumber": 5,
        "lines": [
          "Second, gladden the mind: if you find it rather dull and lacking energy,"
        ],
        "quotes": [
          {
            "id": "Q17",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "They practice like this: ‘I’ll breathe in gladdening the mind.’ They practice like this: ‘I’ll breathe out gladdening the mind.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q17",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "覺知心悅入息，於覺知心悅入息善學；覺知心悅出息，於覺知心悅出息善學。",
            "originalChineseText": "覺知心悅入息，於覺知心悅入息善學；覺知心悅出息，於覺知心悅出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q17",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 47
      },
      {
        "scene": "S06",
        "title": "The Sixteen Practices: Observing the Mind",
        "paragraphId": "S06-P06",
        "paragraphNumber": 6,
        "lines": [
          "light a lamp of happiness within, letting the mind become joyful and lively again."
        ],
        "quotes": [
          {
            "id": "Q17",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "They practice like this: ‘I’ll breathe in gladdening the mind.’ They practice like this: ‘I’ll breathe out gladdening the mind.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q17",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "覺知心悅入息，於覺知心悅入息善學；覺知心悅出息，於覺知心悅出息善學。",
            "originalChineseText": "覺知心悅入息，於覺知心悅入息善學；覺知心悅出息，於覺知心悅出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q17",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 48
      },
      {
        "scene": "S06",
        "title": "The Sixteen Practices: Observing the Mind",
        "paragraphId": "S06-P07",
        "paragraphNumber": 7,
        "lines": [
          "Third, gather the mind: once it is full of energy, bring back the attention scattered in every direction."
        ],
        "quotes": [
          {
            "id": "Q18",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "They practice like this: ‘I’ll breathe in immersing the mind in samādhi.’ They practice like this: ‘I’ll breathe out immersing the mind in samādhi.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q18",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "覺知心定入息，於覺知心定入息善學；覺知心定出息，於覺知心定出息善學。",
            "originalChineseText": "覺知心定入息，於覺知心定入息善學；覺知心定出息，於覺知心定出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q18",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 49
      },
      {
        "scene": "S06",
        "title": "The Sixteen Practices: Observing the Mind",
        "paragraphId": "S06-P08",
        "paragraphNumber": 8,
        "lines": [
          "Let the mind settle and stop wavering."
        ],
        "quotes": [
          {
            "id": "Q18",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "They practice like this: ‘I’ll breathe in immersing the mind in samādhi.’ They practice like this: ‘I’ll breathe out immersing the mind in samādhi.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q18",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "覺知心定入息，於覺知心定入息善學；覺知心定出息，於覺知心定出息善學。",
            "originalChineseText": "覺知心定入息，於覺知心定入息善學；覺知心定出息，於覺知心定出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q18",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 50
      },
      {
        "scene": "S06",
        "title": "The Sixteen Practices: Observing the Mind",
        "paragraphId": "S06-P09",
        "paragraphNumber": 9,
        "lines": [
          "Fourth, free the mind: finally, gently set down even the effort of concentrating."
        ],
        "quotes": [
          {
            "id": "Q19",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "They practice like this: ‘I’ll breathe in freeing the mind.’ They practice like this: ‘I’ll breathe out freeing the mind.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q19",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "覺知心解脫入息，於覺知心解脫入息善學；覺知心解脫出息，於覺知心解脫出息善學。",
            "originalChineseText": "覺知心解脫入息，於覺知心解脫入息善學；覺知心解脫出息，於覺知心解脫出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q19",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 51
      },
      {
        "scene": "S06",
        "title": "The Sixteen Practices: Observing the Mind",
        "paragraphId": "S06-P10",
        "paragraphNumber": 10,
        "lines": [
          "Untie every invisible bond and attachment, allowing the mind to become completely free,"
        ],
        "quotes": [
          {
            "id": "Q19",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "They practice like this: ‘I’ll breathe in freeing the mind.’ They practice like this: ‘I’ll breathe out freeing the mind.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q19",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "覺知心解脫入息，於覺知心解脫入息善學；覺知心解脫出息，於覺知心解脫出息善學。",
            "originalChineseText": "覺知心解脫入息，於覺知心解脫入息善學；覺知心解脫出息，於覺知心解脫出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q19",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 52
      },
      {
        "scene": "S06",
        "title": "The Sixteen Practices: Observing the Mind",
        "paragraphId": "S06-P11",
        "paragraphNumber": 11,
        "lines": [
          "like a little bird flying into a boundless starry sky, discovering unprecedented freedom and space."
        ],
        "quotes": [
          {
            "id": "Q19",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "They practice like this: ‘I’ll breathe in freeing the mind.’ They practice like this: ‘I’ll breathe out freeing the mind.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q19",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "覺知心解脫入息，於覺知心解脫入息善學；覺知心解脫出息，於覺知心解脫出息善學。",
            "originalChineseText": "覺知心解脫入息，於覺知心解脫入息善學；覺知心解脫出息，於覺知心解脫出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q19",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 53
      },
      {
        "scene": "S06",
        "title": "The Sixteen Practices: Observing the Mind",
        "paragraphId": "S06-P12",
        "paragraphNumber": 12,
        "lines": [
          "The Buddha says that only a person with clear mindfulness can successfully observe the mind."
        ],
        "quotes": [
          {
            "id": "Q20",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "text": "There is no development of mindfulness of breathing for someone who is unmindful and lacks awareness, I say. That’s why at that time a mendicant is meditating by observing an aspect of the mind—keen, aware, and mindful, rid of covetousness and displeasure for the world.",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q20",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "中部118經・入出息念經",
            "originalRelation": "影片下緣引文",
            "originalText": "比丘們！我不說念已忘失、不正知者有入出息念。比丘們！因此，在這裡，在那時，比丘在心上隨看心地住：熱心的、正知的、有念的，調伏世間中的貪婪、憂惱。",
            "originalChineseText": "比丘們！我不說念已忘失、不正知者有入出息念。比丘們！因此，在這裡，在那時，比丘在心上隨看心地住：熱心的、正知的、有念的，調伏世間中的貪婪、憂惱。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "中部118經・入出息念經",
            "originalSourceHref": "../index.html#Q20",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 54
      },
      {
        "scene": "S06",
        "title": "The Sixteen Practices: Observing the Mind",
        "paragraphId": "S06-P13",
        "paragraphNumber": 13,
        "lines": [
          "At this time, the mind, unforgetful and aware, has firmly subdued covetousness and sorrow for the world."
        ],
        "quotes": [
          {
            "id": "Q20",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "text": "There is no development of mindfulness of breathing for someone who is unmindful and lacks awareness, I say. That’s why at that time a mendicant is meditating by observing an aspect of the mind—keen, aware, and mindful, rid of covetousness and displeasure for the world.",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q20",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "中部118經・入出息念經",
            "originalRelation": "影片下緣引文",
            "originalText": "比丘們！我不說念已忘失、不正知者有入出息念。比丘們！因此，在這裡，在那時，比丘在心上隨看心地住：熱心的、正知的、有念的，調伏世間中的貪婪、憂惱。",
            "originalChineseText": "比丘們！我不說念已忘失、不正知者有入出息念。比丘們！因此，在這裡，在那時，比丘在心上隨看心地住：熱心的、正知的、有念的，調伏世間中的貪婪、憂惱。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "中部118經・入出息念經",
            "originalSourceHref": "../index.html#Q20",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 55
      },
      {
        "scene": "S07",
        "title": "The Sixteen Practices: Observing Principles",
        "paragraphId": "S07-P01",
        "paragraphNumber": 1,
        "lines": [
          "Finally, with a clear and free mind, the kitten approaches observing principles on the way to full awakening."
        ],
        "quotes": [
          {
            "id": "Q21",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "They practice like this: ‘I’ll breathe in observing impermanence.’ They practice like this: ‘I’ll breathe out observing impermanence.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q21",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "觀察無常入息，於觀察無常入息善學；觀察無常出息，於觀察無常出息善學。",
            "originalChineseText": "觀察無常入息，於觀察無常入息善學；觀察無常出息，於觀察無常出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q21",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "The Chinese final tetrad is impermanence → abandoning → dispassion → cessation; MN118 is impermanence → fading away → cessation → letting go. The book preserves the Chinese story order and maps the corresponding meaning here without rearranging the official quotation.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 56
      },
      {
        "scene": "S07",
        "title": "The Sixteen Practices: Observing Principles",
        "paragraphId": "S07-P02",
        "paragraphNumber": 2,
        "lines": [
          "First, observe impermanence."
        ],
        "quotes": [
          {
            "id": "Q21",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "They practice like this: ‘I’ll breathe in observing impermanence.’ They practice like this: ‘I’ll breathe out observing impermanence.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q21",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "觀察無常入息，於觀察無常入息善學；觀察無常出息，於觀察無常出息善學。",
            "originalChineseText": "觀察無常入息，於觀察無常入息善學；觀察無常出息，於觀察無常出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q21",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "The Chinese final tetrad is impermanence → abandoning → dispassion → cessation; MN118 is impermanence → fading away → cessation → letting go. The book preserves the Chinese story order and maps the corresponding meaning here without rearranging the official quotation.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 57
      },
      {
        "scene": "S07",
        "title": "The Sixteen Practices: Observing Principles",
        "paragraphId": "S07-P03",
        "paragraphNumber": 3,
        "lines": [
          "Watching the breath arise and pass away, the kitten discovers that nothing in this world remains unchanged forever."
        ],
        "quotes": [
          {
            "id": "Q21",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "They practice like this: ‘I’ll breathe in observing impermanence.’ They practice like this: ‘I’ll breathe out observing impermanence.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q21",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "觀察無常入息，於觀察無常入息善學；觀察無常出息，於觀察無常出息善學。",
            "originalChineseText": "觀察無常入息，於觀察無常入息善學；觀察無常出息，於觀察無常出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q21",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "The Chinese final tetrad is impermanence → abandoning → dispassion → cessation; MN118 is impermanence → fading away → cessation → letting go. The book preserves the Chinese story order and maps the corresponding meaning here without rearranging the official quotation.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 58
      },
      {
        "scene": "S07",
        "title": "The Sixteen Practices: Observing Principles",
        "paragraphId": "S07-P04",
        "paragraphNumber": 4,
        "lines": [
          "Happiness, pain, and thoughts are all like falling leaves and flowers in the wind: they come and go."
        ],
        "quotes": [
          {
            "id": "Q21",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "text": "They practice like this: ‘I’ll breathe in observing impermanence.’ They practice like this: ‘I’ll breathe out observing impermanence.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q21",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "觀察無常入息，於觀察無常入息善學；觀察無常出息，於觀察無常出息善學。",
            "originalChineseText": "觀察無常入息，於觀察無常入息善學；觀察無常出息，於觀察無常出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q21",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "The Chinese final tetrad is impermanence → abandoning → dispassion → cessation; MN118 is impermanence → fading away → cessation → letting go. The book preserves the Chinese story order and maps the corresponding meaning here without rearranging the official quotation.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 59
      },
      {
        "scene": "S07",
        "title": "The Sixteen Practices: Observing Principles",
        "paragraphId": "S07-P05",
        "paragraphNumber": 5,
        "lines": [
          "Second, observe letting go."
        ],
        "quotes": [
          {
            "id": "Q22",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section with different order",
            "text": "They practice like this: ‘I’ll breathe in observing letting go.’ They practice like this: ‘I’ll breathe out observing letting go.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q22",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "觀察斷入息，於觀察斷入息善學；觀察斷出息，於觀察斷出息善學。",
            "originalChineseText": "觀察斷入息，於觀察斷入息善學；觀察斷出息，於觀察斷出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q22",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section with different order",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "Chinese 觀斷 is compared with MN118’s observing letting go, which occurs last in the Pāli tetrad, rather than second as in the Chinese story.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 60
      },
      {
        "scene": "S07",
        "title": "The Sixteen Practices: Observing Principles",
        "paragraphId": "S07-P06",
        "paragraphNumber": 6,
        "lines": [
          "Since everything is changing, the attachments once held tightly in our paws begin to seem so insubstantial."
        ],
        "quotes": [
          {
            "id": "Q22",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section with different order",
            "text": "They practice like this: ‘I’ll breathe in observing letting go.’ They practice like this: ‘I’ll breathe out observing letting go.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q22",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "觀察斷入息，於觀察斷入息善學；觀察斷出息，於觀察斷出息善學。",
            "originalChineseText": "觀察斷入息，於觀察斷入息善學；觀察斷出息，於觀察斷出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q22",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section with different order",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "Chinese 觀斷 is compared with MN118’s observing letting go, which occurs last in the Pāli tetrad, rather than second as in the Chinese story.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 61
      },
      {
        "scene": "S07",
        "title": "The Sixteen Practices: Observing Principles",
        "paragraphId": "S07-P07",
        "paragraphNumber": 7,
        "lines": [
          "The kitten gently opens his paws. The invisible chains binding the mind break apart, turning into fine dust."
        ],
        "quotes": [
          {
            "id": "Q22",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section with different order",
            "text": "They practice like this: ‘I’ll breathe in observing letting go.’ They practice like this: ‘I’ll breathe out observing letting go.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q22",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "觀察斷入息，於觀察斷入息善學；觀察斷出息，於觀察斷出息善學。",
            "originalChineseText": "觀察斷入息，於觀察斷入息善學；觀察斷出息，於觀察斷出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q22",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section with different order",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "Chinese 觀斷 is compared with MN118’s observing letting go, which occurs last in the Pāli tetrad, rather than second as in the Chinese story.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 62
      },
      {
        "scene": "S07",
        "title": "The Sixteen Practices: Observing Principles",
        "paragraphId": "S07-P08",
        "paragraphNumber": 8,
        "lines": [
          "Third, observe fading away: when attachment has been cut,"
        ],
        "quotes": [
          {
            "id": "Q23",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section with different order",
            "text": "They practice like this: ‘I’ll breathe in observing fading away.’ They practice like this: ‘I’ll breathe out observing fading away.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q23",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "觀察無欲入息，於觀察無欲入息善學；觀察無欲出息，於觀察無欲出息善學。",
            "originalChineseText": "觀察無欲入息，於觀察無欲入息善學；觀察無欲出息，於觀察無欲出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q23",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section with different order",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "Chinese 觀無欲 is compared with MN118’s observing fading away, which occurs second in the Pāli tetrad, rather than third as in the Chinese story.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 63
      },
      {
        "scene": "S07",
        "title": "The Sixteen Practices: Observing Principles",
        "paragraphId": "S07-P09",
        "paragraphNumber": 9,
        "lines": [
          "the anxiety and greed fueled by clinging to external things lose their fuel as well."
        ],
        "quotes": [
          {
            "id": "Q23",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section with different order",
            "text": "They practice like this: ‘I’ll breathe in observing fading away.’ They practice like this: ‘I’ll breathe out observing fading away.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q23",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "觀察無欲入息，於觀察無欲入息善學；觀察無欲出息，於觀察無欲出息善學。",
            "originalChineseText": "觀察無欲入息，於觀察無欲入息善學；觀察無欲出息，於觀察無欲出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q23",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section with different order",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "Chinese 觀無欲 is compared with MN118’s observing fading away, which occurs second in the Pāli tetrad, rather than third as in the Chinese story.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 64
      },
      {
        "scene": "S07",
        "title": "The Sixteen Practices: Observing Principles",
        "paragraphId": "S07-P10",
        "paragraphNumber": 10,
        "lines": [
          "The flames within cool down, and the mind enters a state without desire or burden."
        ],
        "quotes": [
          {
            "id": "Q23",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section with different order",
            "text": "They practice like this: ‘I’ll breathe in observing fading away.’ They practice like this: ‘I’ll breathe out observing fading away.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q23",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "觀察無欲入息，於觀察無欲入息善學；觀察無欲出息，於觀察無欲出息善學。",
            "originalChineseText": "觀察無欲入息，於觀察無欲入息善學；觀察無欲出息，於觀察無欲出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q23",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section with different order",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "Chinese 觀無欲 is compared with MN118’s observing fading away, which occurs second in the Pāli tetrad, rather than third as in the Chinese story.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 65
      },
      {
        "scene": "S07",
        "title": "The Sixteen Practices: Observing Principles",
        "paragraphId": "S07-P11",
        "paragraphNumber": 11,
        "lines": [
          "Fourth, observe cessation: at last, even the most subtle troubles cease completely, dissolving into space."
        ],
        "quotes": [
          {
            "id": "Q24",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section with different order",
            "text": "They practice like this: ‘I’ll breathe in observing cessation.’ They practice like this: ‘I’ll breathe out observing cessation.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q24",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "觀察滅入息，於觀察滅入息善學；觀察滅出息，於觀察滅出息善學。",
            "originalChineseText": "觀察滅入息，於觀察滅入息善學；觀察滅出息，於觀察滅出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q24",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section with different order",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "Chinese 觀滅 is compared with MN118’s observing cessation, which occurs third in the Pāli tetrad, rather than fourth as in the Chinese story.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 66
      },
      {
        "scene": "S07",
        "title": "The Sixteen Practices: Observing Principles",
        "paragraphId": "S07-P12",
        "paragraphNumber": 12,
        "lines": [
          "Suffering comes to rest, and the mind welcomes an unprecedented coolness and peace."
        ],
        "quotes": [
          {
            "id": "Q24",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section with different order",
            "text": "They practice like this: ‘I’ll breathe in observing cessation.’ They practice like this: ‘I’ll breathe out observing cessation.’",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q24",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第803經",
            "originalRelation": "影片下緣引文",
            "originalText": "觀察滅入息，於觀察滅入息善學；觀察滅出息，於觀察滅出息善學。",
            "originalChineseText": "觀察滅入息，於觀察滅入息善學；觀察滅出息，於觀察滅出息善學。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第803經",
            "originalSourceHref": "../index.html#Q24",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section with different order",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "Chinese 觀滅 is compared with MN118’s observing cessation, which occurs third in the Pāli tetrad, rather than fourth as in the Chinese story.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 67
      },
      {
        "scene": "S07",
        "title": "The Sixteen Practices: Observing Principles",
        "paragraphId": "S07-P13",
        "paragraphNumber": 13,
        "lines": [
          "When wisdom sees covetousness and sorrow for the world fully given up,"
        ],
        "quotes": [
          {
            "id": "Q25",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "text": "Having seen with wisdom the giving up of covetousness and displeasure, they watch over closely with equanimity. That’s why at that time a mendicant is meditating by observing an aspect of principles—keen, aware, and mindful, rid of covetousness and displeasure for the world.",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q25",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "中部118經・入出息念經",
            "originalRelation": "影片下緣引文",
            "originalText": "凡是能以智慧照見那裡貪憂已被斷除的人，他就是一個善於保持平靜觀照的人。比丘們！因此，在那個當下，比丘就是在法上隨觀法而住：熱心的、正知的、有念的，調伏了世間的貪婪與憂愁。",
            "originalChineseText": "凡是能以智慧照見那裡貪憂已被斷除的人，他就是一個善於保持平靜觀照的人。比丘們！因此，在那個當下，比丘就是在法上隨觀法而住：熱心的、正知的、有念的，調伏了世間的貪婪與憂愁。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "中部118經・入出息念經",
            "originalSourceHref": "../index.html#Q25",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 68
      },
      {
        "scene": "S07",
        "title": "The Sixteen Practices: Observing Principles",
        "paragraphId": "S07-P14",
        "paragraphNumber": 14,
        "lines": [
          "the kitten becomes a deeply steady, skillful observer."
        ],
        "quotes": [
          {
            "id": "Q25",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "text": "Having seen with wisdom the giving up of covetousness and displeasure, they watch over closely with equanimity. That’s why at that time a mendicant is meditating by observing an aspect of principles—keen, aware, and mindful, rid of covetousness and displeasure for the world.",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q25",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "中部118經・入出息念經",
            "originalRelation": "影片下緣引文",
            "originalText": "凡是能以智慧照見那裡貪憂已被斷除的人，他就是一個善於保持平靜觀照的人。比丘們！因此，在那個當下，比丘就是在法上隨觀法而住：熱心的、正知的、有念的，調伏了世間的貪婪與憂愁。",
            "originalChineseText": "凡是能以智慧照見那裡貪憂已被斷除的人，他就是一個善於保持平靜觀照的人。比丘們！因此，在那個當下，比丘就是在法上隨觀法而住：熱心的、正知的、有念的，調伏了世間的貪婪與憂愁。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "中部118經・入出息念經",
            "originalSourceHref": "../index.html#Q25",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 69
      },
      {
        "scene": "S07",
        "title": "The Sixteen Practices: Observing Principles",
        "paragraphId": "S07-P15",
        "paragraphNumber": 15,
        "lines": [
          "With all sixteen steps completed, the four kinds of mindfulness meditation are wonderfully fulfilled as well."
        ],
        "quotes": [
          {
            "id": "Q26",
            "source": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "text": "That’s why at that time a mendicant is meditating by observing an aspect of principles—keen, aware, and mindful, rid of covetousness and displeasure for the world. That’s how mindfulness of breathing, when developed and cultivated, fulfills the four kinds of mindfulness meditation.",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q26",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "中部118經・入出息念經",
            "originalRelation": "影片下緣引文",
            "originalText": "因此，在那個當下，比丘就是在法上隨觀法而住：熱心的、正知的、有念的，調伏了世間的貪婪與憂愁。比丘們！入出息念這麼已修習、這麼已多作使四念住完成。",
            "originalChineseText": "因此，在那個當下，比丘就是在法上隨觀法而住：熱心的、正知的、有念的，調伏了世間的貪婪與憂愁。比丘們！入出息念這麼已修習、這麼已多作使四念住完成。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "中部118經・入出息念經",
            "originalSourceHref": "../index.html#Q26",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "sourceHref": "https://suttacentral.net/mn118/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 70
      },
      {
        "scene": "S08",
        "title": "Serenity and Discernment: Four Ways to Practice",
        "paragraphId": "S08-P01",
        "paragraphNumber": 1,
        "lines": [
          "This is the joint cultivation of serenity and discernment taught by the Buddha."
        ],
        "quotes": [
          {
            "id": "Q27",
            "source": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); related comparison to SA464",
            "text": "Take a mendicant who develops serenity before discernment.\n\nAnother mendicant develops discernment before serenity.\n\nAnother mendicant develops serenity and discernment in conjunction.",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q27",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第464經",
            "originalRelation": "影片下緣引文",
            "originalText": "修習於止，終成於觀，修習觀已，亦成於止。謂聖弟子止、觀俱修，得諸解脫界。",
            "originalChineseText": "修習於止，終成於觀，修習觀已，亦成於止。謂聖弟子止、觀俱修，得諸解脫界。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第464經",
            "originalSourceHref": "../index.html#Q27",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); related comparison to SA464",
            "sourceHref": "https://suttacentral.net/an4.170/en/sujato",
            "comparisonNote": "SA464 has no full Pāli parallel identified in the consulted metadata. These three related AN4.170 passages describe serenity before discernment, discernment before serenity, and their joint cultivation; they are not a direct translation of SA464.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 71
      },
      {
        "scene": "S08",
        "title": "Serenity and Discernment: Four Ways to Practice",
        "paragraphId": "S08-P02",
        "paragraphNumber": 2,
        "lines": [
          "Through breathing, we let the body come to rest and cultivate the steadiness of serenity."
        ],
        "quotes": [
          {
            "id": "Q27",
            "source": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); related comparison to SA464",
            "text": "Take a mendicant who develops serenity before discernment.\n\nAnother mendicant develops discernment before serenity.\n\nAnother mendicant develops serenity and discernment in conjunction.",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q27",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第464經",
            "originalRelation": "影片下緣引文",
            "originalText": "修習於止，終成於觀，修習觀已，亦成於止。謂聖弟子止、觀俱修，得諸解脫界。",
            "originalChineseText": "修習於止，終成於觀，修習觀已，亦成於止。謂聖弟子止、觀俱修，得諸解脫界。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第464經",
            "originalSourceHref": "../index.html#Q27",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); related comparison to SA464",
            "sourceHref": "https://suttacentral.net/an4.170/en/sujato",
            "comparisonNote": "SA464 has no full Pāli parallel identified in the consulted metadata. These three related AN4.170 passages describe serenity before discernment, discernment before serenity, and their joint cultivation; they are not a direct translation of SA464.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 72
      },
      {
        "scene": "S08",
        "title": "Serenity and Discernment: Four Ways to Practice",
        "paragraphId": "S08-P03",
        "paragraphNumber": 3,
        "lines": [
          "By seeing impermanence in the arising and passing of the breath, we awaken the wisdom of discernment."
        ],
        "quotes": [
          {
            "id": "Q27",
            "source": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); related comparison to SA464",
            "text": "Take a mendicant who develops serenity before discernment.\n\nAnother mendicant develops discernment before serenity.\n\nAnother mendicant develops serenity and discernment in conjunction.",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q27",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第464經",
            "originalRelation": "影片下緣引文",
            "originalText": "修習於止，終成於觀，修習觀已，亦成於止。謂聖弟子止、觀俱修，得諸解脫界。",
            "originalChineseText": "修習於止，終成於觀，修習觀已，亦成於止。謂聖弟子止、觀俱修，得諸解脫界。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第464經",
            "originalSourceHref": "../index.html#Q27",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); related comparison to SA464",
            "sourceHref": "https://suttacentral.net/an4.170/en/sujato",
            "comparisonNote": "SA464 has no full Pāli parallel identified in the consulted metadata. These three related AN4.170 passages describe serenity before discernment, discernment before serenity, and their joint cultivation; they are not a direct translation of SA464.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 73
      },
      {
        "scene": "S08",
        "title": "Serenity and Discernment: Four Ways to Practice",
        "paragraphId": "S08-P04",
        "paragraphNumber": 4,
        "lines": [
          "Working together, the two messengers, serenity and discernment, carry our minds safely to the far shore of freedom."
        ],
        "quotes": [
          {
            "id": "Q27",
            "source": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); related comparison to SA464",
            "text": "Take a mendicant who develops serenity before discernment.\n\nAnother mendicant develops discernment before serenity.\n\nAnother mendicant develops serenity and discernment in conjunction.",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q27",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第464經",
            "originalRelation": "影片下緣引文",
            "originalText": "修習於止，終成於觀，修習觀已，亦成於止。謂聖弟子止、觀俱修，得諸解脫界。",
            "originalChineseText": "修習於止，終成於觀，修習觀已，亦成於止。謂聖弟子止、觀俱修，得諸解脫界。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第464經",
            "originalSourceHref": "../index.html#Q27",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); related comparison to SA464",
            "sourceHref": "https://suttacentral.net/an4.170/en/sujato",
            "comparisonNote": "SA464 has no full Pāli parallel identified in the consulted metadata. These three related AN4.170 passages describe serenity before discernment, discernment before serenity, and their joint cultivation; they are not a direct translation of SA464.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 74
      },
      {
        "scene": "S08",
        "title": "Serenity and Discernment: Four Ways to Practice",
        "paragraphId": "S08-P05",
        "paragraphNumber": 5,
        "lines": [
          "The Buddha’s disciple Ānanda also explained that people have different dispositions and may suit quite different styles of practice."
        ],
        "quotes": [
          {
            "id": "Q28",
            "source": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA560",
            "text": "Take a mendicant who develops serenity before discernment. As they do so, the path is born in them. They cultivate, develop, and make much of it. By doing so, they give up the fetters and eliminate the underlying tendencies.",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q28",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第560經",
            "originalRelation": "影片下緣引文",
            "originalText": "若比丘、比丘尼坐，作如是住心：善住心、局住心、調伏心、止觀一心、等受，分別於法、量度，修習多修習已，得斷諸使。",
            "originalChineseText": "若比丘、比丘尼坐，作如是住心：善住心、局住心、調伏心、止觀一心、等受，分別於法、量度，修習多修習已，得斷諸使。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第560經",
            "originalSourceHref": "../index.html#Q28",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA560",
            "sourceHref": "https://suttacentral.net/an4.170/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 75
      },
      {
        "scene": "S08",
        "title": "Serenity and Discernment: Four Ways to Practice",
        "paragraphId": "S08-P06",
        "paragraphNumber": 6,
        "lines": [
          "For those who practice serenity before discernment:"
        ],
        "quotes": [
          {
            "id": "Q28",
            "source": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA560",
            "text": "Take a mendicant who develops serenity before discernment. As they do so, the path is born in them. They cultivate, develop, and make much of it. By doing so, they give up the fetters and eliminate the underlying tendencies.",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q28",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第560經",
            "originalRelation": "影片下緣引文",
            "originalText": "若比丘、比丘尼坐，作如是住心：善住心、局住心、調伏心、止觀一心、等受，分別於法、量度，修習多修習已，得斷諸使。",
            "originalChineseText": "若比丘、比丘尼坐，作如是住心：善住心、局住心、調伏心、止觀一心、等受，分別於法、量度，修習多修習已，得斷諸使。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第560經",
            "originalSourceHref": "../index.html#Q28",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA560",
            "sourceHref": "https://suttacentral.net/an4.170/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 76
      },
      {
        "scene": "S08",
        "title": "Serenity and Discernment: Four Ways to Practice",
        "paragraphId": "S08-P07",
        "paragraphNumber": 7,
        "lines": [
          "you like to anchor the boat first, using a method to settle the mind completely in serenity."
        ],
        "quotes": [
          {
            "id": "Q28",
            "source": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA560",
            "text": "Take a mendicant who develops serenity before discernment. As they do so, the path is born in them. They cultivate, develop, and make much of it. By doing so, they give up the fetters and eliminate the underlying tendencies.",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q28",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第560經",
            "originalRelation": "影片下緣引文",
            "originalText": "若比丘、比丘尼坐，作如是住心：善住心、局住心、調伏心、止觀一心、等受，分別於法、量度，修習多修習已，得斷諸使。",
            "originalChineseText": "若比丘、比丘尼坐，作如是住心：善住心、局住心、調伏心、止觀一心、等受，分別於法、量度，修習多修習已，得斷諸使。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第560經",
            "originalSourceHref": "../index.html#Q28",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA560",
            "sourceHref": "https://suttacentral.net/an4.170/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 77
      },
      {
        "scene": "S08",
        "title": "Serenity and Discernment: Four Ways to Practice",
        "paragraphId": "S08-P08",
        "paragraphNumber": 8,
        "lines": [
          "Once it is as calm as still water, you open the eyes of wisdom to examine the true nature of the world through discernment."
        ],
        "quotes": [
          {
            "id": "Q28",
            "source": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA560",
            "text": "Take a mendicant who develops serenity before discernment. As they do so, the path is born in them. They cultivate, develop, and make much of it. By doing so, they give up the fetters and eliminate the underlying tendencies.",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q28",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第560經",
            "originalRelation": "影片下緣引文",
            "originalText": "若比丘、比丘尼坐，作如是住心：善住心、局住心、調伏心、止觀一心、等受，分別於法、量度，修習多修習已，得斷諸使。",
            "originalChineseText": "若比丘、比丘尼坐，作如是住心：善住心、局住心、調伏心、止觀一心、等受，分別於法、量度，修習多修習已，得斷諸使。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第560經",
            "originalSourceHref": "../index.html#Q28",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA560",
            "sourceHref": "https://suttacentral.net/an4.170/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 78
      },
      {
        "scene": "S08",
        "title": "Serenity and Discernment: Four Ways to Practice",
        "paragraphId": "S08-P09",
        "paragraphNumber": 9,
        "lines": [
          "For those who practice discernment before serenity:"
        ],
        "quotes": [
          {
            "id": "Q29",
            "source": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA560",
            "text": "Another mendicant develops discernment before serenity. As they do so, the path is born in them. They cultivate, develop, and make much of it. By doing so, they give up the fetters and eliminate the underlying tendencies.",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q29",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第560經",
            "originalRelation": "影片下緣引文",
            "originalText": "比丘、比丘尼正坐思惟，於法選擇、思量，住心：善住、局住、調伏、止觀一心、等受，如是正向多住，得離諸使。",
            "originalChineseText": "比丘、比丘尼正坐思惟，於法選擇、思量，住心：善住、局住、調伏、止觀一心、等受，如是正向多住，得離諸使。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第560經",
            "originalSourceHref": "../index.html#Q29",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA560",
            "sourceHref": "https://suttacentral.net/an4.170/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 79
      },
      {
        "scene": "S08",
        "title": "Serenity and Discernment: Four Ways to Practice",
        "paragraphId": "S08-P10",
        "paragraphNumber": 10,
        "lines": [
          "you are a reflective thinker, first contemplating the teaching in daily life and investigating and considering what is true."
        ],
        "quotes": [
          {
            "id": "Q29",
            "source": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA560",
            "text": "Another mendicant develops discernment before serenity. As they do so, the path is born in them. They cultivate, develop, and make much of it. By doing so, they give up the fetters and eliminate the underlying tendencies.",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q29",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第560經",
            "originalRelation": "影片下緣引文",
            "originalText": "比丘、比丘尼正坐思惟，於法選擇、思量，住心：善住、局住、調伏、止觀一心、等受，如是正向多住，得離諸使。",
            "originalChineseText": "比丘、比丘尼正坐思惟，於法選擇、思量，住心：善住、局住、調伏、止觀一心、等受，如是正向多住，得離諸使。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第560經",
            "originalSourceHref": "../index.html#Q29",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA560",
            "sourceHref": "https://suttacentral.net/an4.170/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 80
      },
      {
        "scene": "S08",
        "title": "Serenity and Discernment: Four Ways to Practice",
        "paragraphId": "S08-P11",
        "paragraphNumber": 11,
        "lines": [
          "As understanding becomes clear, the restless mind naturally settles into serenity."
        ],
        "quotes": [
          {
            "id": "Q29",
            "source": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA560",
            "text": "Another mendicant develops discernment before serenity. As they do so, the path is born in them. They cultivate, develop, and make much of it. By doing so, they give up the fetters and eliminate the underlying tendencies.",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q29",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第560經",
            "originalRelation": "影片下緣引文",
            "originalText": "比丘、比丘尼正坐思惟，於法選擇、思量，住心：善住、局住、調伏、止觀一心、等受，如是正向多住，得離諸使。",
            "originalChineseText": "比丘、比丘尼正坐思惟，於法選擇、思量，住心：善住、局住、調伏、止觀一心、等受，如是正向多住，得離諸使。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第560經",
            "originalSourceHref": "../index.html#Q29",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA560",
            "sourceHref": "https://suttacentral.net/an4.170/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 81
      },
      {
        "scene": "S08",
        "title": "Serenity and Discernment: Four Ways to Practice",
        "paragraphId": "S08-P12",
        "paragraphNumber": 12,
        "lines": [
          "For those who settle after restlessness: if the strong winds of anxiety and distraction toss your thoughts about,"
        ],
        "quotes": [
          {
            "id": "Q30",
            "source": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA560",
            "text": "Another mendicant’s heart is seized by restlessness to realize the teaching. But there comes a time when their mind is stilled internally; it settles, unifies, and becomes immersed in samādhi. The path is born in them. They cultivate, develop, and make much of it. By doing so, they give up the fetters and eliminate the underlying tendencies.",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q30",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第560經",
            "originalRelation": "影片下緣引文",
            "originalText": "比丘、比丘尼為掉亂所持，以調伏心坐，正坐住心：善住心、局住心、調伏、止觀一心、等受住。如是正向多住已，則斷諸使。",
            "originalChineseText": "比丘、比丘尼為掉亂所持，以調伏心坐，正坐住心：善住心、局住心、調伏、止觀一心、等受住。如是正向多住已，則斷諸使。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第560經",
            "originalSourceHref": "../index.html#Q30",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA560",
            "sourceHref": "https://suttacentral.net/an4.170/en/sujato",
            "comparisonNote": "The original narration attributes this guidance to the Buddha; in the quoted Pāli discourse the speaker is Ānanda. The two attributions are kept distinct.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 82
      },
      {
        "scene": "S08",
        "title": "Serenity and Discernment: Four Ways to Practice",
        "paragraphId": "S08-P13",
        "paragraphNumber": 13,
        "lines": [
          "do not lose heart. The Buddha says that we must first use particular skills to tame this racing mind."
        ],
        "quotes": [
          {
            "id": "Q30",
            "source": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA560",
            "text": "Another mendicant’s heart is seized by restlessness to realize the teaching. But there comes a time when their mind is stilled internally; it settles, unifies, and becomes immersed in samādhi. The path is born in them. They cultivate, develop, and make much of it. By doing so, they give up the fetters and eliminate the underlying tendencies.",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q30",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第560經",
            "originalRelation": "影片下緣引文",
            "originalText": "比丘、比丘尼為掉亂所持，以調伏心坐，正坐住心：善住心、局住心、調伏、止觀一心、等受住。如是正向多住已，則斷諸使。",
            "originalChineseText": "比丘、比丘尼為掉亂所持，以調伏心坐，正坐住心：善住心、局住心、調伏、止觀一心、等受住。如是正向多住已，則斷諸使。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第560經",
            "originalSourceHref": "../index.html#Q30",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA560",
            "sourceHref": "https://suttacentral.net/an4.170/en/sujato",
            "comparisonNote": "The original narration attributes this guidance to the Buddha; in the quoted Pāli discourse the speaker is Ānanda. The two attributions are kept distinct.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 83
      },
      {
        "scene": "S08",
        "title": "Serenity and Discernment: Four Ways to Practice",
        "paragraphId": "S08-P14",
        "paragraphNumber": 14,
        "lines": [
          "For those who practice serenity and discernment together:"
        ],
        "quotes": [
          {
            "id": "Q31",
            "source": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA560",
            "text": "Another mendicant develops serenity and discernment in conjunction. As they do so, the path is born in them. They cultivate, develop, and make much of it. By doing so, they give up the fetters and eliminate the underlying tendencies.",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q31",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第560經",
            "originalRelation": "影片下緣引文",
            "originalText": "比丘、比丘尼止觀和合俱行，作如是正向多住，則斷諸使。",
            "originalChineseText": "比丘、比丘尼止觀和合俱行，作如是正向多住，則斷諸使。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第560經",
            "originalSourceHref": "../index.html#Q31",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA560",
            "sourceHref": "https://suttacentral.net/an4.170/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 84
      },
      {
        "scene": "S08",
        "title": "Serenity and Discernment: Four Ways to Practice",
        "paragraphId": "S08-P15",
        "paragraphNumber": 15,
        "lines": [
          "your steadiness and wisdom are like two hands, moving forward together in harmony and growing with every breath."
        ],
        "quotes": [
          {
            "id": "Q31",
            "source": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA560",
            "text": "Another mendicant develops serenity and discernment in conjunction. As they do so, the path is born in them. They cultivate, develop, and make much of it. By doing so, they give up the fetters and eliminate the underlying tendencies.",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q31",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第560經",
            "originalRelation": "影片下緣引文",
            "originalText": "比丘、比丘尼止觀和合俱行，作如是正向多住，則斷諸使。",
            "originalChineseText": "比丘、比丘尼止觀和合俱行，作如是正向多住，則斷諸使。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第560經",
            "originalSourceHref": "../index.html#Q31",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "sourceLabel": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA560",
            "sourceHref": "https://suttacentral.net/an4.170/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 85
      },
      {
        "scene": "S09",
        "title": "A Meditation Teachers’ Practice Notebook",
        "paragraphId": "S09-P01",
        "paragraphNumber": 1,
        "lines": [
          "But the modern mind can be so tired and scattered."
        ],
        "quotes": [],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S09.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 86
      },
      {
        "scene": "S09",
        "title": "A Meditation Teachers’ Practice Notebook",
        "paragraphId": "S09-P02",
        "paragraphNumber": 2,
        "lines": [
          "Often, only a minute after sitting down, our minds have become monkeys rushing wildly through this forest."
        ],
        "quotes": [],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S09.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 87
      },
      {
        "scene": "S09",
        "title": "A Meditation Teachers’ Practice Notebook",
        "paragraphId": "S09-P03",
        "paragraphNumber": 3,
        "lines": [
          "One moment we wonder what to eat later; the next, we worry about future difficulties."
        ],
        "quotes": [],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S09.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 88
      },
      {
        "scene": "S09",
        "title": "A Meditation Teachers’ Practice Notebook",
        "paragraphId": "S09-P04",
        "paragraphNumber": 4,
        "lines": [
          "Just as the kitten feels discouraged, a warm light suddenly shines in the sky."
        ],
        "quotes": [],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S09.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 89
      },
      {
        "scene": "S09",
        "title": "A Meditation Teachers’ Practice Notebook",
        "paragraphId": "S09-P05",
        "paragraphNumber": 5,
        "lines": [
          "A “Meditation Teachers’ Practice Notebook,” gathering the wisdom of many later teachers, arrives beside you."
        ],
        "quotes": [],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S09.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 90
      },
      {
        "scene": "S09",
        "title": "A Meditation Teachers’ Practice Notebook",
        "paragraphId": "S09-P06",
        "paragraphNumber": 6,
        "lines": [
          "These are not the Buddha’s own words in the Āgamas, but practical supports handed down for centuries."
        ],
        "quotes": [],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S09.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 91
      },
      {
        "scene": "S10",
        "title": "Teachers’ Advice on Posture: Four Panels",
        "paragraphId": "S10-P01",
        "paragraphNumber": 1,
        "lines": [
          "First, how should we adjust the body?"
        ],
        "quotes": [
          {
            "id": "Q32",
            "source": "Kamalaśīla · Stages of Meditation, quoted in Lamrim Chenmo, vol. 14",
            "text": "As the middle and final Stages of Meditation explain, sit comfortably with the eight aspects of posture. For the legs, sit in full lotus like Vairocana Buddha, or in half lotus.",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q32",
            "relation": "Editorial English rendering of the cited Chinese text; later teaching, not a Sujato or Āgama quotation",
            "originalSource": "蓮花戒大師《修次中編／下編》（《菩提道次第廣論》卷十四引述）",
            "originalRelation": "原文對讀",
            "originalText": "如《修次中編》、《下編》所說，於安樂具身具八法。足者，謂全跏趺，如毘盧遮那佛坐，或半跏趺。",
            "originalChineseText": "如《修次中編》、《下編》所說，於安樂具身具八法。足者，謂全跏趺，如毘盧遮那佛坐，或半跏趺。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "蓮花戒大師《修次中編／下編》（《菩提道次第廣論》卷十四引述）",
            "originalSourceHref": "../index.html#Q32",
            "originalVerification": "CBETA_Guanglun_quotation",
            "sourceHref": "../#Q32",
            "comparisonNote": "The original Chinese quotation is retained for comparison. This English rendering is newly prepared for the picture book and is not attributed to Bhikkhu Sujato.",
            "translationKind": "editorial-translation"
          }
        ],
        "sourceNote": null,
        "context": "Practical advice from later teachers",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 92
      },
      {
        "scene": "S10",
        "title": "Teachers’ Advice on Posture: Four Panels",
        "paragraphId": "S10-P02",
        "paragraphNumber": 2,
        "lines": [
          "Master Kamalaśīla set out physical guidelines for meditation in the middle and final Stages of Meditation."
        ],
        "quotes": [
          {
            "id": "Q32",
            "source": "Kamalaśīla · Stages of Meditation, quoted in Lamrim Chenmo, vol. 14",
            "text": "As the middle and final Stages of Meditation explain, sit comfortably with the eight aspects of posture. For the legs, sit in full lotus like Vairocana Buddha, or in half lotus.",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q32",
            "relation": "Editorial English rendering of the cited Chinese text; later teaching, not a Sujato or Āgama quotation",
            "originalSource": "蓮花戒大師《修次中編／下編》（《菩提道次第廣論》卷十四引述）",
            "originalRelation": "原文對讀",
            "originalText": "如《修次中編》、《下編》所說，於安樂具身具八法。足者，謂全跏趺，如毘盧遮那佛坐，或半跏趺。",
            "originalChineseText": "如《修次中編》、《下編》所說，於安樂具身具八法。足者，謂全跏趺，如毘盧遮那佛坐，或半跏趺。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "蓮花戒大師《修次中編／下編》（《菩提道次第廣論》卷十四引述）",
            "originalSourceHref": "../index.html#Q32",
            "originalVerification": "CBETA_Guanglun_quotation",
            "sourceHref": "../#Q32",
            "comparisonNote": "The original Chinese quotation is retained for comparison. This English rendering is newly prepared for the picture book and is not attributed to Bhikkhu Sujato.",
            "translationKind": "editorial-translation"
          }
        ],
        "sourceNote": null,
        "context": "Practical advice from later teachers",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 93
      },
      {
        "scene": "S10",
        "title": "Teachers’ Advice on Posture: Four Panels",
        "paragraphId": "S10-P03",
        "paragraphNumber": 3,
        "lines": [
          "First, a steady sitting posture: choose a half-lotus or full-lotus position for your legs."
        ],
        "quotes": [
          {
            "id": "Q32",
            "source": "Kamalaśīla · Stages of Meditation, quoted in Lamrim Chenmo, vol. 14",
            "text": "As the middle and final Stages of Meditation explain, sit comfortably with the eight aspects of posture. For the legs, sit in full lotus like Vairocana Buddha, or in half lotus.",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q32",
            "relation": "Editorial English rendering of the cited Chinese text; later teaching, not a Sujato or Āgama quotation",
            "originalSource": "蓮花戒大師《修次中編／下編》（《菩提道次第廣論》卷十四引述）",
            "originalRelation": "原文對讀",
            "originalText": "如《修次中編》、《下編》所說，於安樂具身具八法。足者，謂全跏趺，如毘盧遮那佛坐，或半跏趺。",
            "originalChineseText": "如《修次中編》、《下編》所說，於安樂具身具八法。足者，謂全跏趺，如毘盧遮那佛坐，或半跏趺。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "蓮花戒大師《修次中編／下編》（《菩提道次第廣論》卷十四引述）",
            "originalSourceHref": "../index.html#Q32",
            "originalVerification": "CBETA_Guanglun_quotation",
            "sourceHref": "../#Q32",
            "comparisonNote": "The original Chinese quotation is retained for comparison. This English rendering is newly prepared for the picture book and is not attributed to Bhikkhu Sujato.",
            "translationKind": "editorial-translation"
          }
        ],
        "sourceNote": null,
        "context": "Practical advice from later teachers",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 94
      },
      {
        "scene": "S10",
        "title": "Teachers’ Advice on Posture: Four Panels",
        "paragraphId": "S10-P04",
        "paragraphNumber": 4,
        "lines": [
          "The hands need not be held rigidly; simply rest them, one over the other, on the lap or in front of the belly."
        ],
        "quotes": [
          {
            "id": "Q32",
            "source": "Kamalaśīla · Stages of Meditation, quoted in Lamrim Chenmo, vol. 14",
            "text": "As the middle and final Stages of Meditation explain, sit comfortably with the eight aspects of posture. For the legs, sit in full lotus like Vairocana Buddha, or in half lotus.",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q32",
            "relation": "Editorial English rendering of the cited Chinese text; later teaching, not a Sujato or Āgama quotation",
            "originalSource": "蓮花戒大師《修次中編／下編》（《菩提道次第廣論》卷十四引述）",
            "originalRelation": "原文對讀",
            "originalText": "如《修次中編》、《下編》所說，於安樂具身具八法。足者，謂全跏趺，如毘盧遮那佛坐，或半跏趺。",
            "originalChineseText": "如《修次中編》、《下編》所說，於安樂具身具八法。足者，謂全跏趺，如毘盧遮那佛坐，或半跏趺。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "蓮花戒大師《修次中編／下編》（《菩提道次第廣論》卷十四引述）",
            "originalSourceHref": "../index.html#Q32",
            "originalVerification": "CBETA_Guanglun_quotation",
            "sourceHref": "../#Q32",
            "comparisonNote": "The original Chinese quotation is retained for comparison. This English rendering is newly prepared for the picture book and is not attributed to Bhikkhu Sujato.",
            "translationKind": "editorial-translation"
          }
        ],
        "sourceNote": null,
        "context": "Practical advice from later teachers",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 95
      },
      {
        "scene": "S10",
        "title": "Teachers’ Advice on Posture: Four Panels",
        "paragraphId": "S10-P05",
        "paragraphNumber": 5,
        "lines": [
          "Second, align the central axis: let the spine rise naturally, neither leaning back nor bending forward."
        ],
        "quotes": [
          {
            "id": "Q33",
            "source": "Kamalaśīla · Stages of Meditation, quoted in Lamrim Chenmo, vol. 14",
            "text": "For the body, neither lean too far backward nor bend too far forward; sit upright and turn attention inward.",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q33",
            "relation": "Editorial English rendering of the cited Chinese text; later teaching, not a Sujato or Āgama quotation",
            "originalSource": "蓮花戒大師《修次中編／下編》（《菩提道次第廣論》卷十四引述）",
            "originalRelation": "原文對讀",
            "originalText": "身者，謂非過後仰，莫太前屈，端身內念。",
            "originalChineseText": "身者，謂非過後仰，莫太前屈，端身內念。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "蓮花戒大師《修次中編／下編》（《菩提道次第廣論》卷十四引述）",
            "originalSourceHref": "../index.html#Q33",
            "originalVerification": "CBETA_Guanglun_quotation",
            "sourceHref": "../#Q33",
            "comparisonNote": "The original Chinese quotation is retained for comparison. This English rendering is newly prepared for the picture book and is not attributed to Bhikkhu Sujato.",
            "translationKind": "editorial-translation"
          }
        ],
        "sourceNote": null,
        "context": "Practical advice from later teachers",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 96
      },
      {
        "scene": "S10",
        "title": "Teachers’ Advice on Posture: Four Panels",
        "paragraphId": "S10-P06",
        "paragraphNumber": 6,
        "lines": [
          "Keep the shoulders level and relaxed."
        ],
        "quotes": [
          {
            "id": "Q34",
            "source": "Kamalaśīla · Stages of Meditation, quoted in Lamrim Chenmo, vol. 14",
            "text": "Keep the shoulders level.",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q34",
            "relation": "Editorial English rendering of the cited Chinese text; later teaching, not a Sujato or Āgama quotation",
            "originalSource": "蓮花戒大師《修次中編／下編》（《菩提道次第廣論》卷十四引述）",
            "originalRelation": "原文對讀",
            "originalText": "肩者，謂平齊而住。",
            "originalChineseText": "肩者，謂平齊而住。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "蓮花戒大師《修次中編／下編》（《菩提道次第廣論》卷十四引述）",
            "originalSourceHref": "../index.html#Q34",
            "originalVerification": "CBETA_Guanglun_quotation",
            "sourceHref": "../#Q34",
            "comparisonNote": "The original Chinese quotation is retained for comparison. This English rendering is newly prepared for the picture book and is not attributed to Bhikkhu Sujato.",
            "translationKind": "editorial-translation"
          }
        ],
        "sourceNote": null,
        "context": "Practical advice from later teachers",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 97
      },
      {
        "scene": "S10",
        "title": "Teachers’ Advice on Posture: Four Panels",
        "paragraphId": "S10-P07",
        "paragraphNumber": 7,
        "lines": [
          "Do not tilt the head. Let the nose and navel line up along the same vertical axis."
        ],
        "quotes": [
          {
            "id": "Q35",
            "source": "Kamalaśīla · Stages of Meditation, quoted in Lamrim Chenmo, vol. 14",
            "text": "Do not raise, lower, or tilt the head to either side; keep the line from the nose to the navel straight.",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q35",
            "relation": "Editorial English rendering of the cited Chinese text; later teaching, not a Sujato or Āgama quotation",
            "originalSource": "蓮花戒大師《修次中編／下編》（《菩提道次第廣論》卷十四引述）",
            "originalRelation": "原文對讀",
            "originalText": "頭者，莫揚，莫低，莫歪一方，自鼻至臍正直而住。",
            "originalChineseText": "頭者，莫揚，莫低，莫歪一方，自鼻至臍正直而住。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "蓮花戒大師《修次中編／下編》（《菩提道次第廣論》卷十四引述）",
            "originalSourceHref": "../index.html#Q35",
            "originalVerification": "CBETA_Guanglun_quotation",
            "sourceHref": "../#Q35",
            "comparisonNote": "The original Chinese quotation is retained for comparison. This English rendering is newly prepared for the picture book and is not attributed to Bhikkhu Sujato.",
            "translationKind": "editorial-translation"
          }
        ],
        "sourceNote": null,
        "context": "Practical advice from later teachers",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 98
      },
      {
        "scene": "S10",
        "title": "Teachers’ Advice on Posture: Four Panels",
        "paragraphId": "S10-P08",
        "paragraphNumber": 8,
        "lines": [
          "Third, make small adjustments to the face."
        ],
        "quotes": [
          {
            "id": "Q36",
            "source": "Kamalaśīla · Stages of Meditation, quoted in Lamrim Chenmo, vol. 14",
            "text": "The eyes should be neither too open nor too tightly closed; direct the gaze down toward the tip of the nose.",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q36",
            "relation": "Editorial English rendering of the cited Chinese text; later teaching, not a Sujato or Āgama quotation",
            "originalSource": "蓮花戒大師《修次中編／下編》（《菩提道次第廣論》卷十四引述）",
            "originalRelation": "原文對讀",
            "originalText": "眼者，謂不應太開，亦非太閉，垂注鼻端。",
            "originalChineseText": "眼者，謂不應太開，亦非太閉，垂注鼻端。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "蓮花戒大師《修次中編／下編》（《菩提道次第廣論》卷十四引述）",
            "originalSourceHref": "../index.html#Q36",
            "originalVerification": "CBETA_Guanglun_quotation",
            "sourceHref": "../#Q36",
            "comparisonNote": "The original Chinese quotation is retained for comparison. This English rendering is newly prepared for the picture book and is not attributed to Bhikkhu Sujato.",
            "translationKind": "editorial-translation"
          }
        ],
        "sourceNote": null,
        "context": "Practical advice from later teachers",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 99
      },
      {
        "scene": "S10",
        "title": "Teachers’ Advice on Posture: Four Panels",
        "paragraphId": "S10-P09",
        "paragraphNumber": 9,
        "lines": [
          "Let the eyelids lower gently, leaving the eyes about a third open and the gaze directed toward the tip of the nose."
        ],
        "quotes": [
          {
            "id": "Q36",
            "source": "Kamalaśīla · Stages of Meditation, quoted in Lamrim Chenmo, vol. 14",
            "text": "The eyes should be neither too open nor too tightly closed; direct the gaze down toward the tip of the nose.",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q36",
            "relation": "Editorial English rendering of the cited Chinese text; later teaching, not a Sujato or Āgama quotation",
            "originalSource": "蓮花戒大師《修次中編／下編》（《菩提道次第廣論》卷十四引述）",
            "originalRelation": "原文對讀",
            "originalText": "眼者，謂不應太開，亦非太閉，垂注鼻端。",
            "originalChineseText": "眼者，謂不應太開，亦非太閉，垂注鼻端。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "蓮花戒大師《修次中編／下編》（《菩提道次第廣論》卷十四引述）",
            "originalSourceHref": "../index.html#Q36",
            "originalVerification": "CBETA_Guanglun_quotation",
            "sourceHref": "../#Q36",
            "comparisonNote": "The original Chinese quotation is retained for comparison. This English rendering is newly prepared for the picture book and is not attributed to Bhikkhu Sujato.",
            "translationKind": "editorial-translation"
          }
        ],
        "sourceNote": null,
        "context": "Practical advice from later teachers",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 100
      },
      {
        "scene": "S10",
        "title": "Teachers’ Advice on Posture: Four Panels",
        "paragraphId": "S10-P10",
        "paragraphNumber": 10,
        "lines": [
          "Keeping the eyes slightly open helps us stay awake and attend to the breath moving at the nose."
        ],
        "quotes": [
          {
            "id": "Q36",
            "source": "Kamalaśīla · Stages of Meditation, quoted in Lamrim Chenmo, vol. 14",
            "text": "The eyes should be neither too open nor too tightly closed; direct the gaze down toward the tip of the nose.",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q36",
            "relation": "Editorial English rendering of the cited Chinese text; later teaching, not a Sujato or Āgama quotation",
            "originalSource": "蓮花戒大師《修次中編／下編》（《菩提道次第廣論》卷十四引述）",
            "originalRelation": "原文對讀",
            "originalText": "眼者，謂不應太開，亦非太閉，垂注鼻端。",
            "originalChineseText": "眼者，謂不應太開，亦非太閉，垂注鼻端。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "蓮花戒大師《修次中編／下編》（《菩提道次第廣論》卷十四引述）",
            "originalSourceHref": "../index.html#Q36",
            "originalVerification": "CBETA_Guanglun_quotation",
            "sourceHref": "../#Q36",
            "comparisonNote": "The original Chinese quotation is retained for comparison. This English rendering is newly prepared for the picture book and is not attributed to Bhikkhu Sujato.",
            "translationKind": "editorial-translation"
          }
        ],
        "sourceNote": null,
        "context": "Practical advice from later teachers",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 101
      },
      {
        "scene": "S10",
        "title": "Teachers’ Advice on Posture: Four Panels",
        "paragraphId": "S10-P11",
        "paragraphNumber": 11,
        "lines": [
          "Let the teeth and lips close naturally. Rest the tip of the tongue gently against the gums behind the upper teeth."
        ],
        "quotes": [
          {
            "id": "Q37",
            "source": "Kamalaśīla · Stages of Meditation, quoted in Lamrim Chenmo, vol. 14",
            "text": "Let the teeth and lips rest naturally. Place the tongue against the upper teeth.",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q37",
            "relation": "Editorial English rendering of the cited Chinese text; later teaching, not a Sujato or Āgama quotation",
            "originalSource": "蓮花戒大師《修次中編／下編》（《菩提道次第廣論》卷十四引述）",
            "originalRelation": "原文對讀",
            "originalText": "齒與唇者，隨自然住。舌者，令抵上齒。",
            "originalChineseText": "齒與唇者，隨自然住。舌者，令抵上齒。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "蓮花戒大師《修次中編／下編》（《菩提道次第廣論》卷十四引述）",
            "originalSourceHref": "../index.html#Q37",
            "originalVerification": "CBETA_Guanglun_quotation",
            "sourceHref": "../#Q37",
            "comparisonNote": "The original Chinese quotation is retained for comparison. This English rendering is newly prepared for the picture book and is not attributed to Bhikkhu Sujato.",
            "translationKind": "editorial-translation"
          }
        ],
        "sourceNote": null,
        "context": "Practical advice from later teachers",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 102
      },
      {
        "scene": "S10",
        "title": "Teachers’ Advice on Posture: Four Panels",
        "paragraphId": "S10-P12",
        "paragraphNumber": 12,
        "lines": [
          "Fourth, let the breath move gently: once the body’s “hardware” is aligned, the teacher reminds us"
        ],
        "quotes": [
          {
            "id": "Q38",
            "source": "Kamalaśīla · Stages of Meditation, quoted in Lamrim Chenmo, vol. 14",
            "text": "Let the breath move in and out without sound, roughness, force, haste, or slipping. Let it flow so gently and effortlessly that its movement is barely noticed.",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q38",
            "relation": "Editorial English rendering of the cited Chinese text; later teaching, not a Sujato or Āgama quotation",
            "originalSource": "蓮花戒大師《修次中編／下編》（《菩提道次第廣論》卷十四引述）",
            "originalRelation": "原文對讀",
            "originalText": "息者，內外出入莫令有聲、粗猛急滑，必使出入無所知覺，全無功用徐徐而轉。",
            "originalChineseText": "息者，內外出入莫令有聲、粗猛急滑，必使出入無所知覺，全無功用徐徐而轉。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "蓮花戒大師《修次中編／下編》（《菩提道次第廣論》卷十四引述）",
            "originalSourceHref": "../index.html#Q38",
            "originalVerification": "CBETA_Guanglun_quotation",
            "sourceHref": "../#Q38",
            "comparisonNote": "The original Chinese quotation is retained for comparison. This English rendering is newly prepared for the picture book and is not attributed to Bhikkhu Sujato.",
            "translationKind": "editorial-translation"
          }
        ],
        "sourceNote": null,
        "context": "Practical advice from later teachers",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 103
      },
      {
        "scene": "S10",
        "title": "Teachers’ Advice on Posture: Four Panels",
        "paragraphId": "S10-P13",
        "paragraphNumber": 13,
        "lines": [
          "to let the in-breath and out-breath become silent, neither rough nor hurried."
        ],
        "quotes": [
          {
            "id": "Q38",
            "source": "Kamalaśīla · Stages of Meditation, quoted in Lamrim Chenmo, vol. 14",
            "text": "Let the breath move in and out without sound, roughness, force, haste, or slipping. Let it flow so gently and effortlessly that its movement is barely noticed.",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q38",
            "relation": "Editorial English rendering of the cited Chinese text; later teaching, not a Sujato or Āgama quotation",
            "originalSource": "蓮花戒大師《修次中編／下編》（《菩提道次第廣論》卷十四引述）",
            "originalRelation": "原文對讀",
            "originalText": "息者，內外出入莫令有聲、粗猛急滑，必使出入無所知覺，全無功用徐徐而轉。",
            "originalChineseText": "息者，內外出入莫令有聲、粗猛急滑，必使出入無所知覺，全無功用徐徐而轉。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "蓮花戒大師《修次中編／下編》（《菩提道次第廣論》卷十四引述）",
            "originalSourceHref": "../index.html#Q38",
            "originalVerification": "CBETA_Guanglun_quotation",
            "sourceHref": "../#Q38",
            "comparisonNote": "The original Chinese quotation is retained for comparison. This English rendering is newly prepared for the picture book and is not attributed to Bhikkhu Sujato.",
            "translationKind": "editorial-translation"
          }
        ],
        "sourceNote": null,
        "context": "Practical advice from later teachers",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 104
      },
      {
        "scene": "S10",
        "title": "Teachers’ Advice on Posture: Four Panels",
        "paragraphId": "S10-P14",
        "paragraphNumber": 14,
        "lines": [
          "In complete relaxation, the breath begins to flow slowly and gently, without forcing."
        ],
        "quotes": [
          {
            "id": "Q38",
            "source": "Kamalaśīla · Stages of Meditation, quoted in Lamrim Chenmo, vol. 14",
            "text": "Let the breath move in and out without sound, roughness, force, haste, or slipping. Let it flow so gently and effortlessly that its movement is barely noticed.",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q38",
            "relation": "Editorial English rendering of the cited Chinese text; later teaching, not a Sujato or Āgama quotation",
            "originalSource": "蓮花戒大師《修次中編／下編》（《菩提道次第廣論》卷十四引述）",
            "originalRelation": "原文對讀",
            "originalText": "息者，內外出入莫令有聲、粗猛急滑，必使出入無所知覺，全無功用徐徐而轉。",
            "originalChineseText": "息者，內外出入莫令有聲、粗猛急滑，必使出入無所知覺，全無功用徐徐而轉。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "蓮花戒大師《修次中編／下編》（《菩提道次第廣論》卷十四引述）",
            "originalSourceHref": "../index.html#Q38",
            "originalVerification": "CBETA_Guanglun_quotation",
            "sourceHref": "../#Q38",
            "comparisonNote": "The original Chinese quotation is retained for comparison. This English rendering is newly prepared for the picture book and is not attributed to Bhikkhu Sujato.",
            "translationKind": "editorial-translation"
          }
        ],
        "sourceNote": null,
        "context": "Practical advice from later teachers",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 105
      },
      {
        "scene": "S11",
        "title": "Teachers’ Advice on the Mind: Counting, Following, and Stilling",
        "paragraphId": "S11-P01",
        "paragraphNumber": 1,
        "lines": [
          "With the body adjusted, how do we settle the mind? First, count the breath: use numbers to quiet the noise."
        ],
        "quotes": [
          {
            "id": "Q39",
            "source": "Ānāpānasmṛti teaching · Kongōji manuscript",
            "text": "What is counting? Count the in-breaths and out-breaths up to ten, neither more nor fewer. At the end of an in-breath, count one; at the end of an out-breath, count two. If attention goes astray while counting two, start again from one. If it goes astray at nine, start counting again from one, taking care not to lose count. Counting ten in-breaths and out-breaths is called counting. What is counting for? It is used to cut off thoughts of household life.",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q39",
            "relation": "Editorial English rendering of the cited Chinese text; later teaching, not a Sujato or Āgama quotation",
            "originalSource": "《安般守意經》金剛寺本",
            "originalRelation": "原文對讀",
            "originalText": "數為何等？入息出息，數十息无得過，十息无得減。十息：入息至竟投一，出息至竟投二。若投二意誤，更從一投起。若至九投意誤，更從一數起，令莫誤。十息：入息出息數，是名為數。何用是數？但從是斷家中念。",
            "originalChineseText": "數為何等？入息出息，數十息无得過，十息无得減。十息：入息至竟投一，出息至竟投二。若投二意誤，更從一投起。若至九投意誤，更從一數起，令莫誤。十息：入息出息數，是名為數。何用是數？但從是斷家中念。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "《安般守意經》金剛寺本",
            "originalSourceHref": "../index.html#Q39",
            "originalVerification": "thesis_quotation",
            "sourceHref": "../#Q39",
            "comparisonNote": "The original Chinese quotation is retained for comparison. This English rendering is newly prepared for the picture book and is not attributed to Bhikkhu Sujato.",
            "translationKind": "editorial-translation"
          }
        ],
        "sourceNote": null,
        "context": "Practical advice from later teachers",
        "image": "../assets/S11.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 106
      },
      {
        "scene": "S11",
        "title": "Teachers’ Advice on the Mind: Counting, Following, and Stilling",
        "paragraphId": "S11-P02",
        "paragraphNumber": 2,
        "lines": [
          "When the mind is too scattered to stay with the breath, give it a simple task."
        ],
        "quotes": [
          {
            "id": "Q39",
            "source": "Ānāpānasmṛti teaching · Kongōji manuscript",
            "text": "What is counting? Count the in-breaths and out-breaths up to ten, neither more nor fewer. At the end of an in-breath, count one; at the end of an out-breath, count two. If attention goes astray while counting two, start again from one. If it goes astray at nine, start counting again from one, taking care not to lose count. Counting ten in-breaths and out-breaths is called counting. What is counting for? It is used to cut off thoughts of household life.",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q39",
            "relation": "Editorial English rendering of the cited Chinese text; later teaching, not a Sujato or Āgama quotation",
            "originalSource": "《安般守意經》金剛寺本",
            "originalRelation": "原文對讀",
            "originalText": "數為何等？入息出息，數十息无得過，十息无得減。十息：入息至竟投一，出息至竟投二。若投二意誤，更從一投起。若至九投意誤，更從一數起，令莫誤。十息：入息出息數，是名為數。何用是數？但從是斷家中念。",
            "originalChineseText": "數為何等？入息出息，數十息无得過，十息无得減。十息：入息至竟投一，出息至竟投二。若投二意誤，更從一投起。若至九投意誤，更從一數起，令莫誤。十息：入息出息數，是名為數。何用是數？但從是斷家中念。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "《安般守意經》金剛寺本",
            "originalSourceHref": "../index.html#Q39",
            "originalVerification": "thesis_quotation",
            "sourceHref": "../#Q39",
            "comparisonNote": "The original Chinese quotation is retained for comparison. This English rendering is newly prepared for the picture book and is not attributed to Bhikkhu Sujato.",
            "translationKind": "editorial-translation"
          }
        ],
        "sourceNote": null,
        "context": "Practical advice from later teachers",
        "image": "../assets/S11.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 107
      },
      {
        "scene": "S11",
        "title": "Teachers’ Advice on the Mind: Counting, Following, and Stilling",
        "paragraphId": "S11-P03",
        "paragraphNumber": 3,
        "lines": [
          "As you breathe in and out, silently count “one, two, three” all the way to ten."
        ],
        "quotes": [
          {
            "id": "Q39",
            "source": "Ānāpānasmṛti teaching · Kongōji manuscript",
            "text": "What is counting? Count the in-breaths and out-breaths up to ten, neither more nor fewer. At the end of an in-breath, count one; at the end of an out-breath, count two. If attention goes astray while counting two, start again from one. If it goes astray at nine, start counting again from one, taking care not to lose count. Counting ten in-breaths and out-breaths is called counting. What is counting for? It is used to cut off thoughts of household life.",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q39",
            "relation": "Editorial English rendering of the cited Chinese text; later teaching, not a Sujato or Āgama quotation",
            "originalSource": "《安般守意經》金剛寺本",
            "originalRelation": "原文對讀",
            "originalText": "數為何等？入息出息，數十息无得過，十息无得減。十息：入息至竟投一，出息至竟投二。若投二意誤，更從一投起。若至九投意誤，更從一數起，令莫誤。十息：入息出息數，是名為數。何用是數？但從是斷家中念。",
            "originalChineseText": "數為何等？入息出息，數十息无得過，十息无得減。十息：入息至竟投一，出息至竟投二。若投二意誤，更從一投起。若至九投意誤，更從一數起，令莫誤。十息：入息出息數，是名為數。何用是數？但從是斷家中念。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "《安般守意經》金剛寺本",
            "originalSourceHref": "../index.html#Q39",
            "originalVerification": "thesis_quotation",
            "sourceHref": "../#Q39",
            "comparisonNote": "The original Chinese quotation is retained for comparison. This English rendering is newly prepared for the picture book and is not attributed to Bhikkhu Sujato.",
            "translationKind": "editorial-translation"
          }
        ],
        "sourceNote": null,
        "context": "Practical advice from later teachers",
        "image": "../assets/S11.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 108
      },
      {
        "scene": "S11",
        "title": "Teachers’ Advice on the Mind: Counting, Following, and Stilling",
        "paragraphId": "S11-P04",
        "paragraphNumber": 4,
        "lines": [
          "Use the numbers as reins to bring attention back."
        ],
        "quotes": [
          {
            "id": "Q39",
            "source": "Ānāpānasmṛti teaching · Kongōji manuscript",
            "text": "What is counting? Count the in-breaths and out-breaths up to ten, neither more nor fewer. At the end of an in-breath, count one; at the end of an out-breath, count two. If attention goes astray while counting two, start again from one. If it goes astray at nine, start counting again from one, taking care not to lose count. Counting ten in-breaths and out-breaths is called counting. What is counting for? It is used to cut off thoughts of household life.",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q39",
            "relation": "Editorial English rendering of the cited Chinese text; later teaching, not a Sujato or Āgama quotation",
            "originalSource": "《安般守意經》金剛寺本",
            "originalRelation": "原文對讀",
            "originalText": "數為何等？入息出息，數十息无得過，十息无得減。十息：入息至竟投一，出息至竟投二。若投二意誤，更從一投起。若至九投意誤，更從一數起，令莫誤。十息：入息出息數，是名為數。何用是數？但從是斷家中念。",
            "originalChineseText": "數為何等？入息出息，數十息无得過，十息无得減。十息：入息至竟投一，出息至竟投二。若投二意誤，更從一投起。若至九投意誤，更從一數起，令莫誤。十息：入息出息數，是名為數。何用是數？但從是斷家中念。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "《安般守意經》金剛寺本",
            "originalSourceHref": "../index.html#Q39",
            "originalVerification": "thesis_quotation",
            "sourceHref": "../#Q39",
            "comparisonNote": "The original Chinese quotation is retained for comparison. This English rendering is newly prepared for the picture book and is not attributed to Bhikkhu Sujato.",
            "translationKind": "editorial-translation"
          }
        ],
        "sourceNote": null,
        "context": "Practical advice from later teachers",
        "image": "../assets/S11.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 109
      },
      {
        "scene": "S11",
        "title": "Teachers’ Advice on the Mind: Counting, Following, and Stilling",
        "paragraphId": "S11-P05",
        "paragraphNumber": 5,
        "lines": [
          "Next comes following the breath."
        ],
        "quotes": [
          {
            "id": "Q40",
            "source": "Ānāpānasmṛti teaching · Kongōji manuscript",
            "text": "What is following? Follow an in-breath to its end without counting one; follow an out-breath to its end without counting two. This is called following. What is following for? It is used to cut off outward thoughts.",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q40",
            "relation": "Editorial English rendering of the cited Chinese text; later teaching, not a Sujato or Āgama quotation",
            "originalSource": "《安般守意經》金剛寺本",
            "originalRelation": "原文對讀",
            "originalText": "隨為何等？入息至竟，當隨莫投一；出息至竟，當隨莫投二，是名隨。何用是隨？但從是斷外念。",
            "originalChineseText": "隨為何等？入息至竟，當隨莫投一；出息至竟，當隨莫投二，是名隨。何用是隨？但從是斷外念。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "《安般守意經》金剛寺本",
            "originalSourceHref": "../index.html#Q40",
            "originalVerification": "thesis_quotation",
            "sourceHref": "../#Q40",
            "comparisonNote": "The original Chinese quotation is retained for comparison. This English rendering is newly prepared for the picture book and is not attributed to Bhikkhu Sujato.",
            "translationKind": "editorial-translation"
          }
        ],
        "sourceNote": null,
        "context": "Practical advice from later teachers",
        "image": "../assets/S11.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 110
      },
      {
        "scene": "S11",
        "title": "Teachers’ Advice on the Mind: Counting, Following, and Stilling",
        "paragraphId": "S11-P06",
        "paragraphNumber": 6,
        "lines": [
          "As the mind gradually settles, we can loosen our grip and stop counting."
        ],
        "quotes": [
          {
            "id": "Q40",
            "source": "Ānāpānasmṛti teaching · Kongōji manuscript",
            "text": "What is following? Follow an in-breath to its end without counting one; follow an out-breath to its end without counting two. This is called following. What is following for? It is used to cut off outward thoughts.",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q40",
            "relation": "Editorial English rendering of the cited Chinese text; later teaching, not a Sujato or Āgama quotation",
            "originalSource": "《安般守意經》金剛寺本",
            "originalRelation": "原文對讀",
            "originalText": "隨為何等？入息至竟，當隨莫投一；出息至竟，當隨莫投二，是名隨。何用是隨？但從是斷外念。",
            "originalChineseText": "隨為何等？入息至竟，當隨莫投一；出息至竟，當隨莫投二，是名隨。何用是隨？但從是斷外念。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "《安般守意經》金剛寺本",
            "originalSourceHref": "../index.html#Q40",
            "originalVerification": "thesis_quotation",
            "sourceHref": "../#Q40",
            "comparisonNote": "The original Chinese quotation is retained for comparison. This English rendering is newly prepared for the picture book and is not attributed to Bhikkhu Sujato.",
            "translationKind": "editorial-translation"
          }
        ],
        "sourceNote": null,
        "context": "Practical advice from later teachers",
        "image": "../assets/S11.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 111
      },
      {
        "scene": "S11",
        "title": "Teachers’ Advice on the Mind: Counting, Following, and Stilling",
        "paragraphId": "S11-P07",
        "paragraphNumber": 7,
        "lines": [
          "The mind simply follows the subtle movement of breath in and out at the nose."
        ],
        "quotes": [
          {
            "id": "Q40",
            "source": "Ānāpānasmṛti teaching · Kongōji manuscript",
            "text": "What is following? Follow an in-breath to its end without counting one; follow an out-breath to its end without counting two. This is called following. What is following for? It is used to cut off outward thoughts.",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q40",
            "relation": "Editorial English rendering of the cited Chinese text; later teaching, not a Sujato or Āgama quotation",
            "originalSource": "《安般守意經》金剛寺本",
            "originalRelation": "原文對讀",
            "originalText": "隨為何等？入息至竟，當隨莫投一；出息至竟，當隨莫投二，是名隨。何用是隨？但從是斷外念。",
            "originalChineseText": "隨為何等？入息至竟，當隨莫投一；出息至竟，當隨莫投二，是名隨。何用是隨？但從是斷外念。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "《安般守意經》金剛寺本",
            "originalSourceHref": "../index.html#Q40",
            "originalVerification": "thesis_quotation",
            "sourceHref": "../#Q40",
            "comparisonNote": "The original Chinese quotation is retained for comparison. This English rendering is newly prepared for the picture book and is not attributed to Bhikkhu Sujato.",
            "translationKind": "editorial-translation"
          }
        ],
        "sourceNote": null,
        "context": "Practical advice from later teachers",
        "image": "../assets/S11.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 112
      },
      {
        "scene": "S11",
        "title": "Teachers’ Advice on the Mind: Counting, Following, and Stilling",
        "paragraphId": "S11-P08",
        "paragraphNumber": 8,
        "lines": [
          "Finally, stilling: mindfulness is ready. As you simply keep company with the breath,"
        ],
        "quotes": [
          {
            "id": "Q41",
            "source": "Ānāpānasmṛti teaching · Kongōji manuscript",
            "text": "What is stilling? At the end of an in-breath, let attention remain at the tip of the nose; do not follow. At the end of an out-breath, place attention at the tip of the nose; do not follow. This is stilling. What is stilling for? It is used to bring thoughts to rest.",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q41",
            "relation": "Editorial English rendering of the cited Chinese text; later teaching, not a Sujato or Āgama quotation",
            "originalSource": "《安般守意經》金剛寺本",
            "originalRelation": "原文對讀",
            "originalText": "止爲何等，入息至竟，遍止鼻頭。莫隨。出息至竟，著鼻頭，莫隨。是爲止。何用是止？但欲從是止念。",
            "originalChineseText": "止爲何等，入息至竟，遍止鼻頭。莫隨。出息至竟，著鼻頭，莫隨。是爲止。何用是止？但欲從是止念。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "《安般守意經》金剛寺本",
            "originalSourceHref": "../index.html#Q41",
            "originalVerification": "author_supplied_correction",
            "sourceHref": "../#Q41",
            "comparisonNote": "The original Chinese quotation is retained for comparison. This English rendering is newly prepared for the picture book and is not attributed to Bhikkhu Sujato.",
            "translationKind": "editorial-translation"
          }
        ],
        "sourceNote": null,
        "context": "Practical advice from later teachers",
        "image": "../assets/S11.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 113
      },
      {
        "scene": "S11",
        "title": "Teachers’ Advice on the Mind: Counting, Following, and Stilling",
        "paragraphId": "S11-P09",
        "paragraphNumber": 9,
        "lines": [
          "the waves of the mind at last grow still, firmly anchored in the present."
        ],
        "quotes": [
          {
            "id": "Q41",
            "source": "Ānāpānasmṛti teaching · Kongōji manuscript",
            "text": "What is stilling? At the end of an in-breath, let attention remain at the tip of the nose; do not follow. At the end of an out-breath, place attention at the tip of the nose; do not follow. This is stilling. What is stilling for? It is used to bring thoughts to rest.",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q41",
            "relation": "Editorial English rendering of the cited Chinese text; later teaching, not a Sujato or Āgama quotation",
            "originalSource": "《安般守意經》金剛寺本",
            "originalRelation": "原文對讀",
            "originalText": "止爲何等，入息至竟，遍止鼻頭。莫隨。出息至竟，著鼻頭，莫隨。是爲止。何用是止？但欲從是止念。",
            "originalChineseText": "止爲何等，入息至竟，遍止鼻頭。莫隨。出息至竟，著鼻頭，莫隨。是爲止。何用是止？但欲從是止念。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "《安般守意經》金剛寺本",
            "originalSourceHref": "../index.html#Q41",
            "originalVerification": "author_supplied_correction",
            "sourceHref": "../#Q41",
            "comparisonNote": "The original Chinese quotation is retained for comparison. This English rendering is newly prepared for the picture book and is not attributed to Bhikkhu Sujato.",
            "translationKind": "editorial-translation"
          }
        ],
        "sourceNote": null,
        "context": "Practical advice from later teachers",
        "image": "../assets/S11.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 114
      },
      {
        "scene": "S11",
        "title": "Teachers’ Advice on the Mind: Counting, Following, and Stilling",
        "paragraphId": "S11-P10",
        "paragraphNumber": 10,
        "lines": [
          "The body is upright and the mind is quiet. Now our “hardware” and “software” are both perfectly ready."
        ],
        "quotes": [
          {
            "id": "Q41",
            "source": "Ānāpānasmṛti teaching · Kongōji manuscript",
            "text": "What is stilling? At the end of an in-breath, let attention remain at the tip of the nose; do not follow. At the end of an out-breath, place attention at the tip of the nose; do not follow. This is stilling. What is stilling for? It is used to bring thoughts to rest.",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q41",
            "relation": "Editorial English rendering of the cited Chinese text; later teaching, not a Sujato or Āgama quotation",
            "originalSource": "《安般守意經》金剛寺本",
            "originalRelation": "原文對讀",
            "originalText": "止爲何等，入息至竟，遍止鼻頭。莫隨。出息至竟，著鼻頭，莫隨。是爲止。何用是止？但欲從是止念。",
            "originalChineseText": "止爲何等，入息至竟，遍止鼻頭。莫隨。出息至竟，著鼻頭，莫隨。是爲止。何用是止？但欲從是止念。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "《安般守意經》金剛寺本",
            "originalSourceHref": "../index.html#Q41",
            "originalVerification": "author_supplied_correction",
            "sourceHref": "../#Q41",
            "comparisonNote": "The original Chinese quotation is retained for comparison. This English rendering is newly prepared for the picture book and is not attributed to Bhikkhu Sujato.",
            "translationKind": "editorial-translation"
          }
        ],
        "sourceNote": null,
        "context": "Practical advice from later teachers",
        "image": "../assets/S11.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 115
      },
      {
        "scene": "S11",
        "title": "Teachers’ Advice on the Mind: Counting, Following, and Stilling",
        "paragraphId": "S11-P11",
        "paragraphNumber": 11,
        "lines": [
          "We can return to the broad path of the sixteen practices taught by the Buddha himself,"
        ],
        "quotes": [
          {
            "id": "Q41",
            "source": "Ānāpānasmṛti teaching · Kongōji manuscript",
            "text": "What is stilling? At the end of an in-breath, let attention remain at the tip of the nose; do not follow. At the end of an out-breath, place attention at the tip of the nose; do not follow. This is stilling. What is stilling for? It is used to bring thoughts to rest.",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q41",
            "relation": "Editorial English rendering of the cited Chinese text; later teaching, not a Sujato or Āgama quotation",
            "originalSource": "《安般守意經》金剛寺本",
            "originalRelation": "原文對讀",
            "originalText": "止爲何等，入息至竟，遍止鼻頭。莫隨。出息至竟，著鼻頭，莫隨。是爲止。何用是止？但欲從是止念。",
            "originalChineseText": "止爲何等，入息至竟，遍止鼻頭。莫隨。出息至竟，著鼻頭，莫隨。是爲止。何用是止？但欲從是止念。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "《安般守意經》金剛寺本",
            "originalSourceHref": "../index.html#Q41",
            "originalVerification": "author_supplied_correction",
            "sourceHref": "../#Q41",
            "comparisonNote": "The original Chinese quotation is retained for comparison. This English rendering is newly prepared for the picture book and is not attributed to Bhikkhu Sujato.",
            "translationKind": "editorial-translation"
          }
        ],
        "sourceNote": null,
        "context": "Practical advice from later teachers",
        "image": "../assets/S11.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 116
      },
      {
        "scene": "S11",
        "title": "Teachers’ Advice on the Mind: Counting, Following, and Stilling",
        "paragraphId": "S11-P12",
        "paragraphNumber": 12,
        "lines": [
          "and experience that first step anew, just as it is: when breathing in at length, know the long in-breath."
        ],
        "quotes": [
          {
            "id": "Q41",
            "source": "Ānāpānasmṛti teaching · Kongōji manuscript",
            "text": "What is stilling? At the end of an in-breath, let attention remain at the tip of the nose; do not follow. At the end of an out-breath, place attention at the tip of the nose; do not follow. This is stilling. What is stilling for? It is used to bring thoughts to rest.",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q41",
            "relation": "Editorial English rendering of the cited Chinese text; later teaching, not a Sujato or Āgama quotation",
            "originalSource": "《安般守意經》金剛寺本",
            "originalRelation": "原文對讀",
            "originalText": "止爲何等，入息至竟，遍止鼻頭。莫隨。出息至竟，著鼻頭，莫隨。是爲止。何用是止？但欲從是止念。",
            "originalChineseText": "止爲何等，入息至竟，遍止鼻頭。莫隨。出息至竟，著鼻頭，莫隨。是爲止。何用是止？但欲從是止念。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "《安般守意經》金剛寺本",
            "originalSourceHref": "../index.html#Q41",
            "originalVerification": "author_supplied_correction",
            "sourceHref": "../#Q41",
            "comparisonNote": "The original Chinese quotation is retained for comparison. This English rendering is newly prepared for the picture book and is not attributed to Bhikkhu Sujato.",
            "translationKind": "editorial-translation"
          }
        ],
        "sourceNote": null,
        "context": "Practical advice from later teachers",
        "image": "../assets/S11.webp",
        "dimensions": [
          1672,
          941
        ],
        "index": 117
      },
      {
        "scene": "S12",
        "title": "An Overview of the Practice",
        "lines": [],
        "quotes": [],
        "sourceNote": null,
        "context": null,
        "image": null,
        "dimensions": null,
        "afterword": true,
        "textSummary": [
          {
            "title": "1. Preparing for meditation",
            "paragraphs": [
              "Ethical conduct without remorse; few wishes and duties; eating in moderation; staying alert and awake; quiet seclusion."
            ],
            "rows": []
          },
          {
            "title": "2. Leaving the five hindrances behind",
            "paragraphs": [
              "Give up sensual desire for the world, leave ill will behind, clear away dullness and drowsiness, abandon restlessness and remorse, and go beyond doubt."
            ],
            "rows": []
          },
          {
            "title": "3. Adjusting the body (advice from later teachers)",
            "paragraphs": [
              "Legs: sit in full lotus, as Vairocana Buddha does, or in half lotus.",
              "Eyes: neither wide open nor tightly closed; lower the gaze toward the tip of the nose.",
              "Body: do not lean too far backward or bend too far forward; sit upright with attention turned inward.",
              "Shoulders: keep them level.",
              "Head: do not lift, lower, or tilt it to either side; keep the nose and navel aligned.",
              "Teeth and lips: let them rest naturally.",
              "Tongue: place it against the upper teeth.",
              "Breath: let the in-breath and out-breath be silent, neither rough nor hurried; let them move gently and effortlessly, without a sense of forcing."
            ],
            "rows": []
          },
          {
            "title": "4. Adjusting the mind (advice from later teachers)",
            "paragraphs": [
              "Count the breath → follow the breath → stilling."
            ],
            "rows": []
          },
          {
            "title": "5. The sixteen practices (serenity and discernment together)",
            "paragraphs": [],
            "rows": [
              [
                "Observing the body",
                "Know a long breath → know a short breath → experience the whole body → still the physical process"
              ],
              [
                "Observing feelings",
                "Experience rapture → experience bliss → experience the mental process → still the mental process"
              ],
              [
                "Observing the mind",
                "Experience the mind → gladden the mind → gather the mind → free the mind"
              ],
              [
                "Observing principles",
                "Observe impermanence → observe letting go → observe fading away → observe cessation"
              ]
            ]
          }
        ],
        "editorialNote": [
          "This picture book is based primarily on Saṃyukta Āgama 803 and also draws on the discourses listed in the sources. Advice from later teachers on adjusting the body and mind is presented separately from the Āgama teaching.",
          "The narration is the video’s everyday-language interpretation. Please let the original scriptures guide your understanding. We also hope this book can be a starting point for your journey into the discourses."
        ],
        "index": 118
      }
    ],
    "lang": "en",
    "bookTitle": "Mindfulness of Breathing, Serenity, and Discernment",
    "totalPages": 119,
    "stringMap": {
      "貪欲": "Sensual Desire",
      "瞋恚": "Ill Will",
      "惛沉": "Dullness",
      "掉悔": "Restlessness and Remorse",
      "疑": "Doubt",
      "十六勝行：身隨觀": "Sixteen practices: observing the body",
      "十六勝行：受隨觀": "Sixteen practices: observing feelings",
      "十六勝行：心隨觀": "Sixteen practices: observing the mind",
      "十六勝行：法隨觀": "Sixteen practices: observing principles",
      "眼微開": "Eyes slightly open",
      "齒唇自然合": "Teeth and lips resting naturally",
      "舌抵上顎": "Tongue at the upper palate",
      "知息長": "Know a long breath",
      "知息短": "Know a short breath",
      "覺一切身": "Experience the whole body",
      "身行息": "Still the physical process",
      "覺知喜": "Experience rapture",
      "覺知樂": "Experience bliss",
      "覺知心行": "Experience the mental process",
      "心行息": "Still the mental process",
      "覺知心": "Experience the mind",
      "令心喜": "Gladden the mind",
      "令心攝": "Gather the mind",
      "令心解脫": "Free the mind",
      "觀無常": "Observe impermanence",
      "觀斷": "Observe letting go",
      "觀無欲": "Observe fading away",
      "觀滅": "Observe cessation",
      "先止後觀": "Serenity before discernment",
      "先觀後止": "Discernment before serenity",
      "掉亂後止": "Settling after restlessness",
      "止觀並行": "Serenity and discernment together",
      "穩固坐姿": "A steady sitting posture",
      "中軸對齊": "Align the central axis",
      "微調五官": "Fine adjustments to the face",
      "徐徐而轉": "Let the breath move gently",
      "數息": "Count the breath",
      "隨息": "Follow the breath",
      "止": "Stilling",
      "十六勝行對照": "The sixteen steps at a glance",
      "閱讀說明": "Reading note",
      "由左到右：": "From left to right: ",
      "安那": "Āna: breathing in",
      "般那": "Apāna: breathing out",
      "持戒無悔": "Ethics without remorse",
      "少欲少務": "Few wishes and duties",
      "飲食知量": "Eat in moderation",
      "警策清醒": "Stay alert and awake",
      "空閑寂靜": "Quiet seclusion",
      "論師實修手記": "Meditation Teachers’ Practice Notebook",
      "止（Samatha）": "Serenity (samatha)",
      "觀（Vipassana）": "Discernment (vipassanā)",
      "掉亂心": "A restless mind",
      "數息：數數降噪": "Count the breath: quiet the noise",
      "隨息：跟隨呼吸": "Follow the breath",
      "止：正念就緒": "Stilling: mindfulness is ready",
      "安那（Āna）：入息": "Āna: Breathing In",
      "般那（Apāna）：出息": "Apāna: Breathing Out",
      "1 持戒無悔": "1 Ethics without Remorse",
      "2 少欲少務": "2 Few Wishes and Duties",
      "3 飲食知量": "3 Eat in Moderation",
      "4 警策清醒": "4 Stay Alert and Awake",
      "5 空閑寂靜": "5 Quiet Seclusion",
      "觀": "Discernment",
      "（Samatha）": "(samatha)",
      "（Vipassana）": "(vipassanā)",
      "1": "1",
      "2": "2",
      "3": "3",
      "4": "4",
      "5": "5",
      "6": "6",
      "7": "7",
      "8": "8",
      "9": "9",
      "10": "10"
    },
    "labels": {
      "貪欲": "Sensual Desire",
      "瞋恚": "Ill Will",
      "惛沉": "Dullness",
      "掉悔": "Restlessness and Remorse",
      "疑": "Doubt",
      "十六勝行：身隨觀": "Sixteen practices: observing the body",
      "十六勝行：受隨觀": "Sixteen practices: observing feelings",
      "十六勝行：心隨觀": "Sixteen practices: observing the mind",
      "十六勝行：法隨觀": "Sixteen practices: observing principles",
      "眼微開": "Eyes slightly open",
      "齒唇自然合": "Teeth and lips resting naturally",
      "舌抵上顎": "Tongue at the upper palate",
      "知息長": "Know a long breath",
      "知息短": "Know a short breath",
      "覺一切身": "Experience the whole body",
      "身行息": "Still the physical process",
      "覺知喜": "Experience rapture",
      "覺知樂": "Experience bliss",
      "覺知心行": "Experience the mental process",
      "心行息": "Still the mental process",
      "覺知心": "Experience the mind",
      "令心喜": "Gladden the mind",
      "令心攝": "Gather the mind",
      "令心解脫": "Free the mind",
      "觀無常": "Observe impermanence",
      "觀斷": "Observe letting go",
      "觀無欲": "Observe fading away",
      "觀滅": "Observe cessation",
      "先止後觀": "Serenity before discernment",
      "先觀後止": "Discernment before serenity",
      "掉亂後止": "Settling after restlessness",
      "止觀並行": "Serenity and discernment together",
      "穩固坐姿": "A steady sitting posture",
      "中軸對齊": "Align the central axis",
      "微調五官": "Fine adjustments to the face",
      "徐徐而轉": "Let the breath move gently",
      "數息": "Count the breath",
      "隨息": "Follow the breath",
      "止": "Stilling",
      "十六勝行對照": "The sixteen steps at a glance",
      "閱讀說明": "Reading note",
      "由左到右：": "From left to right: ",
      "安那": "Āna: breathing in",
      "般那": "Apāna: breathing out",
      "持戒無悔": "Ethics without remorse",
      "少欲少務": "Few wishes and duties",
      "飲食知量": "Eat in moderation",
      "警策清醒": "Stay alert and awake",
      "空閑寂靜": "Quiet seclusion",
      "論師實修手記": "Meditation Teachers’ Practice Notebook",
      "止（Samatha）": "Serenity (samatha)",
      "觀（Vipassana）": "Discernment (vipassanā)",
      "掉亂心": "A restless mind",
      "數息：數數降噪": "Count the breath: quiet the noise",
      "隨息：跟隨呼吸": "Follow the breath",
      "止：正念就緒": "Stilling: mindfulness is ready"
    },
    "sceneTitles": {
      "S01": "Ānāpāna: Breathing In and Out",
      "S02": "Preparing for Meditation: A Travel-Light Checklist",
      "S03": "Leaving the Five Hindrances Behind",
      "S04": "The Sixteen Practices: Observing the Body",
      "S05": "The Sixteen Practices: Observing Feelings",
      "S06": "The Sixteen Practices: Observing the Mind",
      "S07": "The Sixteen Practices: Observing Principles",
      "S08": "Serenity and Discernment: Four Ways to Practice",
      "S09": "A Meditation Teachers’ Practice Notebook",
      "S10": "Teachers’ Advice on Posture: Four Panels",
      "S11": "Teachers’ Advice on the Mind: Counting, Following, and Stilling",
      "S12": "An Overview of the Practice"
    },
    "artworkDescriptions": {
      "S01": "Ānāpāna: Breathing In and Out",
      "S02": "Preparing for Meditation: A Travel-Light Checklist",
      "S03": "Leaving the Five Hindrances Behind",
      "S04": "The Sixteen Practices: Observing the Body",
      "S05": "The Sixteen Practices: Observing Feelings",
      "S06": "The Sixteen Practices: Observing the Mind",
      "S07": "The Sixteen Practices: Observing Principles",
      "S08": "Serenity and Discernment: Four Ways to Practice",
      "S09": "A Meditation Teachers’ Practice Notebook",
      "S10": "Teachers’ Advice on Posture: Four Panels",
      "S11": "Teachers’ Advice on the Mind: Counting, Following, and Stilling",
      "S12": "An Overview of the Practice"
    },
    "ui": {},
    "canonicalCredits": "English Pāli excerpts: Bhikkhu Sujato / SuttaCentral / CC0. Chinese Āgama originals and later commentarial teaching are separately identified.",
    "sources": [
      {
        "id": "Q01",
        "uid": "mn118",
        "chineseSource": "雜阿含經第802經",
        "relation": "related comparison to SA802",
        "text": "Mendicants, when mindfulness of breathing is developed and cultivated it is very fruitful and beneficial.\n\nWhen the mind is full of rapture, the body and mind become tranquil.",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); related comparison to SA802",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:15.1",
          "mn118:34.1"
        ],
        "segmentGroups": [
          [
            "mn118:15.1"
          ],
          [
            "mn118:34.1"
          ]
        ],
        "comparisonNote": "SA802 has no full Pāli parallel identified in the consulted SuttaCentral metadata. These related MN118 passages describe the benefits of mindfulness of breathing and tranquility of body and mind, rather than translating every Chinese phrase.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q02",
        "uid": "mn107",
        "chineseSource": "雜阿含經第801經",
        "relation": "related ethics formula",
        "text": "‘Come, mendicant, be ethical and restrained in the monastic code, conducting yourself well and resorting for alms in suitable places. Seeing danger in the slightest fault, keep the rules you’ve undertaken.’",
        "source": "https://suttacentral.net/mn107/en/sujato",
        "sourceLabel": "MN 107 · With Moggallāna the Accountant — Bhikkhu Sujato / SuttaCentral (CC0); related ethics formula",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn107:3.4"
        ],
        "segmentGroups": [
          [
            "mn107:3.4"
          ]
        ],
        "comparisonNote": "SA801’s breathing preparations parallel AN5.96–98 as a group. Those Pāli texts do not contain this ethics sentence; MN107 supplies a separately identified related training formula.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q03",
        "uid": "an5.98",
        "chineseSource": "雜阿含經第801經",
        "relation": "parallel group AN5.96–98 to SA801",
        "text": "It’s when a mendicant has few obligations and duties, and is unburdensome and contented with life’s necessities.",
        "source": "https://suttacentral.net/an5.98/en/sujato",
        "sourceLabel": "AN 5.98 · In the Wilderness — Bhikkhu Sujato / SuttaCentral (CC0); parallel group AN5.96–98 to SA801",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an5.98:1.3"
        ],
        "segmentGroups": [
          [
            "an5.98:1.3"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q04",
        "uid": "an5.98",
        "chineseSource": "雜阿含經第801經",
        "relation": "parallel group AN5.96–98 to SA801",
        "text": "They eat little, not devoted to filling their stomach.",
        "source": "https://suttacentral.net/an5.98/en/sujato",
        "sourceLabel": "AN 5.98 · In the Wilderness — Bhikkhu Sujato / SuttaCentral (CC0); parallel group AN5.96–98 to SA801",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an5.98:1.4"
        ],
        "segmentGroups": [
          [
            "an5.98:1.4"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q05",
        "uid": "an5.98",
        "chineseSource": "雜阿含經第801經",
        "relation": "parallel group AN5.96–98 to SA801",
        "text": "They are rarely drowsy, and are dedicated to wakefulness.",
        "source": "https://suttacentral.net/an5.98/en/sujato",
        "sourceLabel": "AN 5.98 · In the Wilderness — Bhikkhu Sujato / SuttaCentral (CC0); parallel group AN5.96–98 to SA801",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an5.98:1.5"
        ],
        "segmentGroups": [
          [
            "an5.98:1.5"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "sa803",
        "uid": "mn118",
        "chineseSource": "《雜阿含經》第803經",
        "relation": "parallel section to SA803",
        "text": "It’s when a mendicant—gone to a wilderness, or to the root of a tree, or to an empty hut—sits down cross-legged, sets their body straight, and brings mindfulness to the present.",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:17.1"
        ],
        "segmentGroups": [
          [
            "mn118:17.1"
          ]
        ],
        "comparisonNote": "SA803 parallels MN118’s sixteen-step section (16.1–22.1), rather than the whole discourse.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q06",
        "uid": "mn39",
        "chineseSource": "雜阿含經第803經",
        "relation": "related five-hindrance comparison",
        "text": "Giving up covetousness for the world, they meditate with a heart rid of covetousness, cleansing the mind of covetousness. Giving up ill will and malevolence, they meditate with a mind rid of ill will, full of sympathy for all living beings, cleansing the mind of ill will. Giving up dullness and drowsiness, they meditate with a mind rid of dullness and drowsiness, perceiving light, mindful and aware, cleansing the mind of dullness and drowsiness. Giving up restlessness and remorse, they meditate without restlessness, their mind settled internally, cleansing the mind of restlessness and remorse. Giving up doubt, they meditate having gone beyond doubt, not undecided about skillful qualities, cleansing the mind of doubt.\n\nThey give up these five hindrances, corruptions of the heart that weaken wisdom.",
        "source": "https://suttacentral.net/mn39/en/sujato",
        "sourceLabel": "MN 39 · The Longer Discourse at Assapura — Bhikkhu Sujato / SuttaCentral (CC0); related five-hindrance comparison",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn39:13.2",
          "mn39:13.3",
          "mn39:13.4",
          "mn39:13.5",
          "mn39:13.6",
          "mn39:15.1"
        ],
        "segmentGroups": [
          [
            "mn39:13.2",
            "mn39:13.3",
            "mn39:13.4",
            "mn39:13.5",
            "mn39:13.6"
          ],
          [
            "mn39:15.1"
          ]
        ],
        "comparisonNote": "MN118’s sixteen-step section does not include this preparatory five-hindrance formula. The related MN39 passage is quoted separately; it is not claimed to be a translation or full parallel of SA803.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q07",
        "uid": "mn118",
        "chineseSource": "雜阿含經第803經",
        "relation": "parallel section to SA803",
        "text": "Just mindful, they breathe in. Mindful, they breathe out. Breathing in heavily they know: ‘I’m breathing in heavily.’ Breathing out heavily they know: ‘I’m breathing out heavily.’ Breathing in lightly they know: ‘I’m breathing in lightly.’ Breathing out lightly they know: ‘I’m breathing out lightly.’",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:17.2",
          "mn118:18.1",
          "mn118:18.2"
        ],
        "segmentGroups": [
          [
            "mn118:17.2",
            "mn118:18.1",
            "mn118:18.2"
          ]
        ],
        "comparisonNote": "The Chinese says long/short; Sujato renders the Pāli here as heavily/lightly. The narration follows the Chinese story while this quotation retains Sujato’s exact wording.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q08",
        "uid": "mn118",
        "chineseSource": "雜阿含經第803經",
        "relation": "parallel section to SA803",
        "text": "They practice like this: ‘I’ll breathe in experiencing the whole body.’ They practice like this: ‘I’ll breathe out experiencing the whole body.’",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:18.3"
        ],
        "segmentGroups": [
          [
            "mn118:18.3"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q09",
        "uid": "mn118",
        "chineseSource": "雜阿含經第803經",
        "relation": "parallel section to SA803",
        "text": "They practice like this: ‘I’ll breathe in stilling the physical process.’ They practice like this: ‘I’ll breathe out stilling the physical process.’",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:18.4"
        ],
        "segmentGroups": [
          [
            "mn118:18.4"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q10",
        "uid": "mn118",
        "chineseSource": "中部118經・入出息念經",
        "relation": "same Pāli source",
        "text": "For I say that the in-breaths and out-breaths are an aspect of the body. That’s why at that time a mendicant is meditating by observing an aspect of the body—keen, aware, and mindful, rid of covetousness and displeasure for the world.",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:24.6",
          "mn118:24.7"
        ],
        "segmentGroups": [
          [
            "mn118:24.6",
            "mn118:24.7"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q11",
        "uid": "mn118",
        "chineseSource": "雜阿含經第803經",
        "relation": "parallel section to SA803",
        "text": "They practice like this: ‘I’ll breathe in experiencing rapture.’ They practice like this: ‘I’ll breathe out experiencing rapture.’",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:19.1"
        ],
        "segmentGroups": [
          [
            "mn118:19.1"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q12",
        "uid": "mn118",
        "chineseSource": "雜阿含經第803經",
        "relation": "parallel section to SA803",
        "text": "They practice like this: ‘I’ll breathe in experiencing bliss.’ They practice like this: ‘I’ll breathe out experiencing bliss.’",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:19.2"
        ],
        "segmentGroups": [
          [
            "mn118:19.2"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q13",
        "uid": "mn118",
        "chineseSource": "雜阿含經第803經",
        "relation": "parallel section to SA803",
        "text": "They practice like this: ‘I’ll breathe in experiencing the mental process.’ They practice like this: ‘I’ll breathe out experiencing the mental process.’",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:19.3"
        ],
        "segmentGroups": [
          [
            "mn118:19.3"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q14",
        "uid": "mn118",
        "chineseSource": "雜阿含經第803經",
        "relation": "parallel section to SA803",
        "text": "They practice like this: ‘I’ll breathe in stilling the mental process.’ They practice like this: ‘I’ll breathe out stilling the mental process.’",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:19.4"
        ],
        "segmentGroups": [
          [
            "mn118:19.4"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q15",
        "uid": "mn118",
        "chineseSource": "中部118經・入出息念經",
        "relation": "same Pāli source",
        "text": "For I say that careful application of mind to the in-breaths and out-breaths is an aspect of feelings. That’s why at that time a mendicant is meditating by observing an aspect of feelings—keen, aware, and mindful, rid of covetousness and displeasure for the world.",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:25.6",
          "mn118:25.7"
        ],
        "segmentGroups": [
          [
            "mn118:25.6",
            "mn118:25.7"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q16",
        "uid": "mn118",
        "chineseSource": "雜阿含經第803經",
        "relation": "parallel section to SA803",
        "text": "They practice like this: ‘I’ll breathe in experiencing the mind.’ They practice like this: ‘I’ll breathe out experiencing the mind.’",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:20.1"
        ],
        "segmentGroups": [
          [
            "mn118:20.1"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q17",
        "uid": "mn118",
        "chineseSource": "雜阿含經第803經",
        "relation": "parallel section to SA803",
        "text": "They practice like this: ‘I’ll breathe in gladdening the mind.’ They practice like this: ‘I’ll breathe out gladdening the mind.’",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:20.2"
        ],
        "segmentGroups": [
          [
            "mn118:20.2"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q18",
        "uid": "mn118",
        "chineseSource": "雜阿含經第803經",
        "relation": "parallel section to SA803",
        "text": "They practice like this: ‘I’ll breathe in immersing the mind in samādhi.’ They practice like this: ‘I’ll breathe out immersing the mind in samādhi.’",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:20.3"
        ],
        "segmentGroups": [
          [
            "mn118:20.3"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q19",
        "uid": "mn118",
        "chineseSource": "雜阿含經第803經",
        "relation": "parallel section to SA803",
        "text": "They practice like this: ‘I’ll breathe in freeing the mind.’ They practice like this: ‘I’ll breathe out freeing the mind.’",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:20.4"
        ],
        "segmentGroups": [
          [
            "mn118:20.4"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q20",
        "uid": "mn118",
        "chineseSource": "中部118經・入出息念經",
        "relation": "same Pāli source",
        "text": "There is no development of mindfulness of breathing for someone who is unmindful and lacks awareness, I say. That’s why at that time a mendicant is meditating by observing an aspect of the mind—keen, aware, and mindful, rid of covetousness and displeasure for the world.",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:26.6",
          "mn118:26.7"
        ],
        "segmentGroups": [
          [
            "mn118:26.6",
            "mn118:26.7"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q21",
        "uid": "mn118",
        "chineseSource": "雜阿含經第803經",
        "relation": "parallel section to SA803",
        "text": "They practice like this: ‘I’ll breathe in observing impermanence.’ They practice like this: ‘I’ll breathe out observing impermanence.’",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:21.1"
        ],
        "segmentGroups": [
          [
            "mn118:21.1"
          ]
        ],
        "comparisonNote": "The Chinese final tetrad is impermanence → abandoning → dispassion → cessation; MN118 is impermanence → fading away → cessation → letting go. The book preserves the Chinese story order and maps the corresponding meaning here without rearranging the official quotation.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q22",
        "uid": "mn118",
        "chineseSource": "雜阿含經第803經",
        "relation": "parallel section with different order",
        "text": "They practice like this: ‘I’ll breathe in observing letting go.’ They practice like this: ‘I’ll breathe out observing letting go.’",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section with different order",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:21.4"
        ],
        "segmentGroups": [
          [
            "mn118:21.4"
          ]
        ],
        "comparisonNote": "Chinese 觀斷 is compared with MN118’s observing letting go, which occurs last in the Pāli tetrad, rather than second as in the Chinese story.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q23",
        "uid": "mn118",
        "chineseSource": "雜阿含經第803經",
        "relation": "parallel section with different order",
        "text": "They practice like this: ‘I’ll breathe in observing fading away.’ They practice like this: ‘I’ll breathe out observing fading away.’",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section with different order",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:21.2"
        ],
        "segmentGroups": [
          [
            "mn118:21.2"
          ]
        ],
        "comparisonNote": "Chinese 觀無欲 is compared with MN118’s observing fading away, which occurs second in the Pāli tetrad, rather than third as in the Chinese story.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q24",
        "uid": "mn118",
        "chineseSource": "雜阿含經第803經",
        "relation": "parallel section with different order",
        "text": "They practice like this: ‘I’ll breathe in observing cessation.’ They practice like this: ‘I’ll breathe out observing cessation.’",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section with different order",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:21.3"
        ],
        "segmentGroups": [
          [
            "mn118:21.3"
          ]
        ],
        "comparisonNote": "Chinese 觀滅 is compared with MN118’s observing cessation, which occurs third in the Pāli tetrad, rather than fourth as in the Chinese story.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q25",
        "uid": "mn118",
        "chineseSource": "中部118經・入出息念經",
        "relation": "same Pāli source",
        "text": "Having seen with wisdom the giving up of covetousness and displeasure, they watch over closely with equanimity. That’s why at that time a mendicant is meditating by observing an aspect of principles—keen, aware, and mindful, rid of covetousness and displeasure for the world.",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:27.6",
          "mn118:27.7"
        ],
        "segmentGroups": [
          [
            "mn118:27.6",
            "mn118:27.7"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q26",
        "uid": "mn118",
        "chineseSource": "中部118經・入出息念經",
        "relation": "same Pāli source",
        "text": "That’s why at that time a mendicant is meditating by observing an aspect of principles—keen, aware, and mindful, rid of covetousness and displeasure for the world. That’s how mindfulness of breathing, when developed and cultivated, fulfills the four kinds of mindfulness meditation.",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:27.7",
          "mn118:28.1"
        ],
        "segmentGroups": [
          [
            "mn118:27.7",
            "mn118:28.1"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q27",
        "uid": "an4.170",
        "chineseSource": "雜阿含經第464經",
        "relation": "related comparison to SA464",
        "text": "Take a mendicant who develops serenity before discernment.\n\nAnother mendicant develops discernment before serenity.\n\nAnother mendicant develops serenity and discernment in conjunction.",
        "source": "https://suttacentral.net/an4.170/en/sujato",
        "sourceLabel": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); related comparison to SA464",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an4.170:3.2",
          "an4.170:4.1",
          "an4.170:5.1"
        ],
        "segmentGroups": [
          [
            "an4.170:3.2"
          ],
          [
            "an4.170:4.1"
          ],
          [
            "an4.170:5.1"
          ]
        ],
        "comparisonNote": "SA464 has no full Pāli parallel identified in the consulted metadata. These three related AN4.170 passages describe serenity before discernment, discernment before serenity, and their joint cultivation; they are not a direct translation of SA464.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q28",
        "uid": "an4.170",
        "chineseSource": "雜阿含經第560經",
        "relation": "parallel to SA560",
        "text": "Take a mendicant who develops serenity before discernment. As they do so, the path is born in them. They cultivate, develop, and make much of it. By doing so, they give up the fetters and eliminate the underlying tendencies.",
        "source": "https://suttacentral.net/an4.170/en/sujato",
        "sourceLabel": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA560",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an4.170:3.2",
          "an4.170:3.3",
          "an4.170:3.4",
          "an4.170:3.5"
        ],
        "segmentGroups": [
          [
            "an4.170:3.2",
            "an4.170:3.3",
            "an4.170:3.4",
            "an4.170:3.5"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q29",
        "uid": "an4.170",
        "chineseSource": "雜阿含經第560經",
        "relation": "parallel to SA560",
        "text": "Another mendicant develops discernment before serenity. As they do so, the path is born in them. They cultivate, develop, and make much of it. By doing so, they give up the fetters and eliminate the underlying tendencies.",
        "source": "https://suttacentral.net/an4.170/en/sujato",
        "sourceLabel": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA560",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an4.170:4.1",
          "an4.170:4.2",
          "an4.170:4.3",
          "an4.170:4.4"
        ],
        "segmentGroups": [
          [
            "an4.170:4.1",
            "an4.170:4.2",
            "an4.170:4.3",
            "an4.170:4.4"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q30",
        "uid": "an4.170",
        "chineseSource": "雜阿含經第560經",
        "relation": "parallel to SA560",
        "text": "Another mendicant’s heart is seized by restlessness to realize the teaching. But there comes a time when their mind is stilled internally; it settles, unifies, and becomes immersed in samādhi. The path is born in them. They cultivate, develop, and make much of it. By doing so, they give up the fetters and eliminate the underlying tendencies.",
        "source": "https://suttacentral.net/an4.170/en/sujato",
        "sourceLabel": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA560",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an4.170:6.1",
          "an4.170:6.2",
          "an4.170:6.3",
          "an4.170:6.4",
          "an4.170:6.5"
        ],
        "segmentGroups": [
          [
            "an4.170:6.1",
            "an4.170:6.2",
            "an4.170:6.3",
            "an4.170:6.4",
            "an4.170:6.5"
          ]
        ],
        "comparisonNote": "The original narration attributes this guidance to the Buddha; in the quoted Pāli discourse the speaker is Ānanda. The two attributions are kept distinct.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q31",
        "uid": "an4.170",
        "chineseSource": "雜阿含經第560經",
        "relation": "parallel to SA560",
        "text": "Another mendicant develops serenity and discernment in conjunction. As they do so, the path is born in them. They cultivate, develop, and make much of it. By doing so, they give up the fetters and eliminate the underlying tendencies.",
        "source": "https://suttacentral.net/an4.170/en/sujato",
        "sourceLabel": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA560",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an4.170:5.1",
          "an4.170:5.2",
          "an4.170:5.3",
          "an4.170:5.4"
        ],
        "segmentGroups": [
          [
            "an4.170:5.1",
            "an4.170:5.2",
            "an4.170:5.3",
            "an4.170:5.4"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      }
    ],
    "quotes": {
      "Q01": {
        "id": "Q01",
        "uid": "mn118",
        "chineseSource": "雜阿含經第802經",
        "relation": "related comparison to SA802",
        "text": "Mendicants, when mindfulness of breathing is developed and cultivated it is very fruitful and beneficial.\n\nWhen the mind is full of rapture, the body and mind become tranquil.",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); related comparison to SA802",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:15.1",
          "mn118:34.1"
        ],
        "segmentGroups": [
          [
            "mn118:15.1"
          ],
          [
            "mn118:34.1"
          ]
        ],
        "comparisonNote": "SA802 has no full Pāli parallel identified in the consulted SuttaCentral metadata. These related MN118 passages describe the benefits of mindfulness of breathing and tranquility of body and mind, rather than translating every Chinese phrase.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q02": {
        "id": "Q02",
        "uid": "mn107",
        "chineseSource": "雜阿含經第801經",
        "relation": "related ethics formula",
        "text": "‘Come, mendicant, be ethical and restrained in the monastic code, conducting yourself well and resorting for alms in suitable places. Seeing danger in the slightest fault, keep the rules you’ve undertaken.’",
        "source": "https://suttacentral.net/mn107/en/sujato",
        "sourceLabel": "MN 107 · With Moggallāna the Accountant — Bhikkhu Sujato / SuttaCentral (CC0); related ethics formula",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn107:3.4"
        ],
        "segmentGroups": [
          [
            "mn107:3.4"
          ]
        ],
        "comparisonNote": "SA801’s breathing preparations parallel AN5.96–98 as a group. Those Pāli texts do not contain this ethics sentence; MN107 supplies a separately identified related training formula.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q03": {
        "id": "Q03",
        "uid": "an5.98",
        "chineseSource": "雜阿含經第801經",
        "relation": "parallel group AN5.96–98 to SA801",
        "text": "It’s when a mendicant has few obligations and duties, and is unburdensome and contented with life’s necessities.",
        "source": "https://suttacentral.net/an5.98/en/sujato",
        "sourceLabel": "AN 5.98 · In the Wilderness — Bhikkhu Sujato / SuttaCentral (CC0); parallel group AN5.96–98 to SA801",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an5.98:1.3"
        ],
        "segmentGroups": [
          [
            "an5.98:1.3"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q04": {
        "id": "Q04",
        "uid": "an5.98",
        "chineseSource": "雜阿含經第801經",
        "relation": "parallel group AN5.96–98 to SA801",
        "text": "They eat little, not devoted to filling their stomach.",
        "source": "https://suttacentral.net/an5.98/en/sujato",
        "sourceLabel": "AN 5.98 · In the Wilderness — Bhikkhu Sujato / SuttaCentral (CC0); parallel group AN5.96–98 to SA801",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an5.98:1.4"
        ],
        "segmentGroups": [
          [
            "an5.98:1.4"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q05": {
        "id": "Q05",
        "uid": "an5.98",
        "chineseSource": "雜阿含經第801經",
        "relation": "parallel group AN5.96–98 to SA801",
        "text": "They are rarely drowsy, and are dedicated to wakefulness.",
        "source": "https://suttacentral.net/an5.98/en/sujato",
        "sourceLabel": "AN 5.98 · In the Wilderness — Bhikkhu Sujato / SuttaCentral (CC0); parallel group AN5.96–98 to SA801",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an5.98:1.5"
        ],
        "segmentGroups": [
          [
            "an5.98:1.5"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "sa803": {
        "id": "sa803",
        "uid": "mn118",
        "chineseSource": "《雜阿含經》第803經",
        "relation": "parallel section to SA803",
        "text": "It’s when a mendicant—gone to a wilderness, or to the root of a tree, or to an empty hut—sits down cross-legged, sets their body straight, and brings mindfulness to the present.",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:17.1"
        ],
        "segmentGroups": [
          [
            "mn118:17.1"
          ]
        ],
        "comparisonNote": "SA803 parallels MN118’s sixteen-step section (16.1–22.1), rather than the whole discourse.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q06": {
        "id": "Q06",
        "uid": "mn39",
        "chineseSource": "雜阿含經第803經",
        "relation": "related five-hindrance comparison",
        "text": "Giving up covetousness for the world, they meditate with a heart rid of covetousness, cleansing the mind of covetousness. Giving up ill will and malevolence, they meditate with a mind rid of ill will, full of sympathy for all living beings, cleansing the mind of ill will. Giving up dullness and drowsiness, they meditate with a mind rid of dullness and drowsiness, perceiving light, mindful and aware, cleansing the mind of dullness and drowsiness. Giving up restlessness and remorse, they meditate without restlessness, their mind settled internally, cleansing the mind of restlessness and remorse. Giving up doubt, they meditate having gone beyond doubt, not undecided about skillful qualities, cleansing the mind of doubt.\n\nThey give up these five hindrances, corruptions of the heart that weaken wisdom.",
        "source": "https://suttacentral.net/mn39/en/sujato",
        "sourceLabel": "MN 39 · The Longer Discourse at Assapura — Bhikkhu Sujato / SuttaCentral (CC0); related five-hindrance comparison",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn39:13.2",
          "mn39:13.3",
          "mn39:13.4",
          "mn39:13.5",
          "mn39:13.6",
          "mn39:15.1"
        ],
        "segmentGroups": [
          [
            "mn39:13.2",
            "mn39:13.3",
            "mn39:13.4",
            "mn39:13.5",
            "mn39:13.6"
          ],
          [
            "mn39:15.1"
          ]
        ],
        "comparisonNote": "MN118’s sixteen-step section does not include this preparatory five-hindrance formula. The related MN39 passage is quoted separately; it is not claimed to be a translation or full parallel of SA803.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q07": {
        "id": "Q07",
        "uid": "mn118",
        "chineseSource": "雜阿含經第803經",
        "relation": "parallel section to SA803",
        "text": "Just mindful, they breathe in. Mindful, they breathe out. Breathing in heavily they know: ‘I’m breathing in heavily.’ Breathing out heavily they know: ‘I’m breathing out heavily.’ Breathing in lightly they know: ‘I’m breathing in lightly.’ Breathing out lightly they know: ‘I’m breathing out lightly.’",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:17.2",
          "mn118:18.1",
          "mn118:18.2"
        ],
        "segmentGroups": [
          [
            "mn118:17.2",
            "mn118:18.1",
            "mn118:18.2"
          ]
        ],
        "comparisonNote": "The Chinese says long/short; Sujato renders the Pāli here as heavily/lightly. The narration follows the Chinese story while this quotation retains Sujato’s exact wording.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q08": {
        "id": "Q08",
        "uid": "mn118",
        "chineseSource": "雜阿含經第803經",
        "relation": "parallel section to SA803",
        "text": "They practice like this: ‘I’ll breathe in experiencing the whole body.’ They practice like this: ‘I’ll breathe out experiencing the whole body.’",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:18.3"
        ],
        "segmentGroups": [
          [
            "mn118:18.3"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q09": {
        "id": "Q09",
        "uid": "mn118",
        "chineseSource": "雜阿含經第803經",
        "relation": "parallel section to SA803",
        "text": "They practice like this: ‘I’ll breathe in stilling the physical process.’ They practice like this: ‘I’ll breathe out stilling the physical process.’",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:18.4"
        ],
        "segmentGroups": [
          [
            "mn118:18.4"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q10": {
        "id": "Q10",
        "uid": "mn118",
        "chineseSource": "中部118經・入出息念經",
        "relation": "same Pāli source",
        "text": "For I say that the in-breaths and out-breaths are an aspect of the body. That’s why at that time a mendicant is meditating by observing an aspect of the body—keen, aware, and mindful, rid of covetousness and displeasure for the world.",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:24.6",
          "mn118:24.7"
        ],
        "segmentGroups": [
          [
            "mn118:24.6",
            "mn118:24.7"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q11": {
        "id": "Q11",
        "uid": "mn118",
        "chineseSource": "雜阿含經第803經",
        "relation": "parallel section to SA803",
        "text": "They practice like this: ‘I’ll breathe in experiencing rapture.’ They practice like this: ‘I’ll breathe out experiencing rapture.’",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:19.1"
        ],
        "segmentGroups": [
          [
            "mn118:19.1"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q12": {
        "id": "Q12",
        "uid": "mn118",
        "chineseSource": "雜阿含經第803經",
        "relation": "parallel section to SA803",
        "text": "They practice like this: ‘I’ll breathe in experiencing bliss.’ They practice like this: ‘I’ll breathe out experiencing bliss.’",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:19.2"
        ],
        "segmentGroups": [
          [
            "mn118:19.2"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q13": {
        "id": "Q13",
        "uid": "mn118",
        "chineseSource": "雜阿含經第803經",
        "relation": "parallel section to SA803",
        "text": "They practice like this: ‘I’ll breathe in experiencing the mental process.’ They practice like this: ‘I’ll breathe out experiencing the mental process.’",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:19.3"
        ],
        "segmentGroups": [
          [
            "mn118:19.3"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q14": {
        "id": "Q14",
        "uid": "mn118",
        "chineseSource": "雜阿含經第803經",
        "relation": "parallel section to SA803",
        "text": "They practice like this: ‘I’ll breathe in stilling the mental process.’ They practice like this: ‘I’ll breathe out stilling the mental process.’",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:19.4"
        ],
        "segmentGroups": [
          [
            "mn118:19.4"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q15": {
        "id": "Q15",
        "uid": "mn118",
        "chineseSource": "中部118經・入出息念經",
        "relation": "same Pāli source",
        "text": "For I say that careful application of mind to the in-breaths and out-breaths is an aspect of feelings. That’s why at that time a mendicant is meditating by observing an aspect of feelings—keen, aware, and mindful, rid of covetousness and displeasure for the world.",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:25.6",
          "mn118:25.7"
        ],
        "segmentGroups": [
          [
            "mn118:25.6",
            "mn118:25.7"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q16": {
        "id": "Q16",
        "uid": "mn118",
        "chineseSource": "雜阿含經第803經",
        "relation": "parallel section to SA803",
        "text": "They practice like this: ‘I’ll breathe in experiencing the mind.’ They practice like this: ‘I’ll breathe out experiencing the mind.’",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:20.1"
        ],
        "segmentGroups": [
          [
            "mn118:20.1"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q17": {
        "id": "Q17",
        "uid": "mn118",
        "chineseSource": "雜阿含經第803經",
        "relation": "parallel section to SA803",
        "text": "They practice like this: ‘I’ll breathe in gladdening the mind.’ They practice like this: ‘I’ll breathe out gladdening the mind.’",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:20.2"
        ],
        "segmentGroups": [
          [
            "mn118:20.2"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q18": {
        "id": "Q18",
        "uid": "mn118",
        "chineseSource": "雜阿含經第803經",
        "relation": "parallel section to SA803",
        "text": "They practice like this: ‘I’ll breathe in immersing the mind in samādhi.’ They practice like this: ‘I’ll breathe out immersing the mind in samādhi.’",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:20.3"
        ],
        "segmentGroups": [
          [
            "mn118:20.3"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q19": {
        "id": "Q19",
        "uid": "mn118",
        "chineseSource": "雜阿含經第803經",
        "relation": "parallel section to SA803",
        "text": "They practice like this: ‘I’ll breathe in freeing the mind.’ They practice like this: ‘I’ll breathe out freeing the mind.’",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:20.4"
        ],
        "segmentGroups": [
          [
            "mn118:20.4"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q20": {
        "id": "Q20",
        "uid": "mn118",
        "chineseSource": "中部118經・入出息念經",
        "relation": "same Pāli source",
        "text": "There is no development of mindfulness of breathing for someone who is unmindful and lacks awareness, I say. That’s why at that time a mendicant is meditating by observing an aspect of the mind—keen, aware, and mindful, rid of covetousness and displeasure for the world.",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:26.6",
          "mn118:26.7"
        ],
        "segmentGroups": [
          [
            "mn118:26.6",
            "mn118:26.7"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q21": {
        "id": "Q21",
        "uid": "mn118",
        "chineseSource": "雜阿含經第803經",
        "relation": "parallel section to SA803",
        "text": "They practice like this: ‘I’ll breathe in observing impermanence.’ They practice like this: ‘I’ll breathe out observing impermanence.’",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section to SA803",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:21.1"
        ],
        "segmentGroups": [
          [
            "mn118:21.1"
          ]
        ],
        "comparisonNote": "The Chinese final tetrad is impermanence → abandoning → dispassion → cessation; MN118 is impermanence → fading away → cessation → letting go. The book preserves the Chinese story order and maps the corresponding meaning here without rearranging the official quotation.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q22": {
        "id": "Q22",
        "uid": "mn118",
        "chineseSource": "雜阿含經第803經",
        "relation": "parallel section with different order",
        "text": "They practice like this: ‘I’ll breathe in observing letting go.’ They practice like this: ‘I’ll breathe out observing letting go.’",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section with different order",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:21.4"
        ],
        "segmentGroups": [
          [
            "mn118:21.4"
          ]
        ],
        "comparisonNote": "Chinese 觀斷 is compared with MN118’s observing letting go, which occurs last in the Pāli tetrad, rather than second as in the Chinese story.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q23": {
        "id": "Q23",
        "uid": "mn118",
        "chineseSource": "雜阿含經第803經",
        "relation": "parallel section with different order",
        "text": "They practice like this: ‘I’ll breathe in observing fading away.’ They practice like this: ‘I’ll breathe out observing fading away.’",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section with different order",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:21.2"
        ],
        "segmentGroups": [
          [
            "mn118:21.2"
          ]
        ],
        "comparisonNote": "Chinese 觀無欲 is compared with MN118’s observing fading away, which occurs second in the Pāli tetrad, rather than third as in the Chinese story.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q24": {
        "id": "Q24",
        "uid": "mn118",
        "chineseSource": "雜阿含經第803經",
        "relation": "parallel section with different order",
        "text": "They practice like this: ‘I’ll breathe in observing cessation.’ They practice like this: ‘I’ll breathe out observing cessation.’",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); parallel section with different order",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:21.3"
        ],
        "segmentGroups": [
          [
            "mn118:21.3"
          ]
        ],
        "comparisonNote": "Chinese 觀滅 is compared with MN118’s observing cessation, which occurs third in the Pāli tetrad, rather than fourth as in the Chinese story.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q25": {
        "id": "Q25",
        "uid": "mn118",
        "chineseSource": "中部118經・入出息念經",
        "relation": "same Pāli source",
        "text": "Having seen with wisdom the giving up of covetousness and displeasure, they watch over closely with equanimity. That’s why at that time a mendicant is meditating by observing an aspect of principles—keen, aware, and mindful, rid of covetousness and displeasure for the world.",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:27.6",
          "mn118:27.7"
        ],
        "segmentGroups": [
          [
            "mn118:27.6",
            "mn118:27.7"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q26": {
        "id": "Q26",
        "uid": "mn118",
        "chineseSource": "中部118經・入出息念經",
        "relation": "same Pāli source",
        "text": "That’s why at that time a mendicant is meditating by observing an aspect of principles—keen, aware, and mindful, rid of covetousness and displeasure for the world. That’s how mindfulness of breathing, when developed and cultivated, fulfills the four kinds of mindfulness meditation.",
        "source": "https://suttacentral.net/mn118/en/sujato",
        "sourceLabel": "MN 118 · Mindfulness of Breathing — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn118:27.7",
          "mn118:28.1"
        ],
        "segmentGroups": [
          [
            "mn118:27.7",
            "mn118:28.1"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q27": {
        "id": "Q27",
        "uid": "an4.170",
        "chineseSource": "雜阿含經第464經",
        "relation": "related comparison to SA464",
        "text": "Take a mendicant who develops serenity before discernment.\n\nAnother mendicant develops discernment before serenity.\n\nAnother mendicant develops serenity and discernment in conjunction.",
        "source": "https://suttacentral.net/an4.170/en/sujato",
        "sourceLabel": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); related comparison to SA464",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an4.170:3.2",
          "an4.170:4.1",
          "an4.170:5.1"
        ],
        "segmentGroups": [
          [
            "an4.170:3.2"
          ],
          [
            "an4.170:4.1"
          ],
          [
            "an4.170:5.1"
          ]
        ],
        "comparisonNote": "SA464 has no full Pāli parallel identified in the consulted metadata. These three related AN4.170 passages describe serenity before discernment, discernment before serenity, and their joint cultivation; they are not a direct translation of SA464.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q28": {
        "id": "Q28",
        "uid": "an4.170",
        "chineseSource": "雜阿含經第560經",
        "relation": "parallel to SA560",
        "text": "Take a mendicant who develops serenity before discernment. As they do so, the path is born in them. They cultivate, develop, and make much of it. By doing so, they give up the fetters and eliminate the underlying tendencies.",
        "source": "https://suttacentral.net/an4.170/en/sujato",
        "sourceLabel": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA560",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an4.170:3.2",
          "an4.170:3.3",
          "an4.170:3.4",
          "an4.170:3.5"
        ],
        "segmentGroups": [
          [
            "an4.170:3.2",
            "an4.170:3.3",
            "an4.170:3.4",
            "an4.170:3.5"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q29": {
        "id": "Q29",
        "uid": "an4.170",
        "chineseSource": "雜阿含經第560經",
        "relation": "parallel to SA560",
        "text": "Another mendicant develops discernment before serenity. As they do so, the path is born in them. They cultivate, develop, and make much of it. By doing so, they give up the fetters and eliminate the underlying tendencies.",
        "source": "https://suttacentral.net/an4.170/en/sujato",
        "sourceLabel": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA560",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an4.170:4.1",
          "an4.170:4.2",
          "an4.170:4.3",
          "an4.170:4.4"
        ],
        "segmentGroups": [
          [
            "an4.170:4.1",
            "an4.170:4.2",
            "an4.170:4.3",
            "an4.170:4.4"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q30": {
        "id": "Q30",
        "uid": "an4.170",
        "chineseSource": "雜阿含經第560經",
        "relation": "parallel to SA560",
        "text": "Another mendicant’s heart is seized by restlessness to realize the teaching. But there comes a time when their mind is stilled internally; it settles, unifies, and becomes immersed in samādhi. The path is born in them. They cultivate, develop, and make much of it. By doing so, they give up the fetters and eliminate the underlying tendencies.",
        "source": "https://suttacentral.net/an4.170/en/sujato",
        "sourceLabel": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA560",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an4.170:6.1",
          "an4.170:6.2",
          "an4.170:6.3",
          "an4.170:6.4",
          "an4.170:6.5"
        ],
        "segmentGroups": [
          [
            "an4.170:6.1",
            "an4.170:6.2",
            "an4.170:6.3",
            "an4.170:6.4",
            "an4.170:6.5"
          ]
        ],
        "comparisonNote": "The original narration attributes this guidance to the Buddha; in the quoted Pāli discourse the speaker is Ānanda. The two attributions are kept distinct.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q31": {
        "id": "Q31",
        "uid": "an4.170",
        "chineseSource": "雜阿含經第560經",
        "relation": "parallel to SA560",
        "text": "Another mendicant develops serenity and discernment in conjunction. As they do so, the path is born in them. They cultivate, develop, and make much of it. By doing so, they give up the fetters and eliminate the underlying tendencies.",
        "source": "https://suttacentral.net/an4.170/en/sujato",
        "sourceLabel": "AN 4.170 · In Conjunction — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA560",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an4.170:5.1",
          "an4.170:5.2",
          "an4.170:5.3",
          "an4.170:5.4"
        ],
        "segmentGroups": [
          [
            "an4.170:5.1",
            "an4.170:5.2",
            "an4.170:5.3",
            "an4.170:5.4"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      }
    }
  },
  "ja": {
    "lang": "ja",
    "bookTitle": "安那般那と止観",
    "totalPages": 119,
    "sceneTitles": {
      "S01": "安那般那：吸う息、吐く息",
      "S02": "瞑想の準備：身軽になるチェックリスト",
      "S03": "五蓋から離れる",
      "S04": "十六の実践：身随観",
      "S05": "十六の実践：受随観",
      "S06": "十六の実践：心随観",
      "S07": "十六の実践：法随観",
      "S08": "止と観：四つの道",
      "S09": "論師の実践手帖へ",
      "S10": "体を調える：四つのコマ",
      "S11": "心を調える：数息・随息・止",
      "S12": "実践のまとめ"
    },
    "scenes": [
      {
        "id": "S01",
        "title": "安那般那：吸う息、吐く息",
        "image": "assets/S01.png",
        "alt": "吸う息と吐く息に気づく小猫",
        "dimensions": [
          1672,
          941
        ],
        "start": 0,
        "artOverlay": [],
        "sourceType": "canonical_with_narration",
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S02",
        "title": "瞑想の準備：身軽になるチェックリスト",
        "image": "assets/S02.png",
        "alt": "戒・身軽さ・適量の食事・目覚め・静かな場所を示す五つの準備",
        "dimensions": [
          1672,
          941
        ],
        "start": 7,
        "artOverlay": [],
        "sourceType": "canonical_with_narration",
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S03",
        "title": "五蓋から離れる",
        "image": "assets/S03.png",
        "alt": "小猫を囲む、貪欲・瞋恚・昏沈・掉挙と後悔・疑いの五つの障害",
        "dimensions": [
          1672,
          941
        ],
        "start": 13,
        "artOverlay": [
          {
            "text": "貪欲",
            "x": 13.5,
            "y": 50,
            "width": 12,
            "color": "#000000",
            "fontSizeCqw": 5,
            "anchor": "top-left",
            "textAlign": "center",
            "visible": "entire_scene",
            "mobileMode": "scale_with_image"
          },
          {
            "text": "瞋恚",
            "x": 28,
            "y": 37,
            "width": 12,
            "color": "#000000",
            "fontSizeCqw": 5,
            "anchor": "top-left",
            "textAlign": "center",
            "visible": "entire_scene",
            "mobileMode": "scale_with_image"
          },
          {
            "text": "昏沈",
            "x": 45,
            "y": 24,
            "width": 13,
            "color": "#000000",
            "fontSizeCqw": 5,
            "anchor": "top-left",
            "textAlign": "center",
            "visible": "entire_scene",
            "mobileMode": "scale_with_image"
          },
          {
            "text": "掉挙・後悔",
            "x": 62,
            "y": 37,
            "width": 13,
            "color": "#000000",
            "fontSizeCqw": 5,
            "anchor": "top-left",
            "textAlign": "center",
            "visible": "entire_scene",
            "mobileMode": "scale_with_image"
          },
          {
            "text": "疑い",
            "x": 82,
            "y": 50,
            "width": 8,
            "color": "#000000",
            "fontSizeCqw": 5,
            "anchor": "top-left",
            "textAlign": "center",
            "visible": "entire_scene",
            "mobileMode": "scale_with_image"
          }
        ],
        "sourceType": "canonical_with_narration",
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S04",
        "title": "十六の実践：身随観",
        "image": "assets/S04.png",
        "alt": "長い息、短い息、全身を感じること、身行を静めることを示す四コマ",
        "dimensions": [
          1672,
          941
        ],
        "start": 16,
        "artOverlay": [
          {
            "text": "十六の実践：身随観",
            "x": 27,
            "y": 84,
            "width": 48,
            "color": "#ffffff",
            "fontSizeCqw": 4.8,
            "anchor": "top-left",
            "textAlign": "center",
            "visible": "entire_scene",
            "mobileMode": "scale_with_image"
          }
        ],
        "sourceType": "canonical_with_narration",
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S05",
        "title": "十六の実践：受随観",
        "image": "assets/S05.png",
        "alt": "喜、楽、心行を感じ、心行を静める四コマ",
        "dimensions": [
          1672,
          941
        ],
        "start": 27,
        "artOverlay": [
          {
            "text": "十六の実践：受随観",
            "x": 27,
            "y": 84,
            "width": 48,
            "color": "#ffffff",
            "fontSizeCqw": 4.8,
            "anchor": "top-left",
            "textAlign": "center",
            "visible": "entire_scene",
            "mobileMode": "scale_with_image"
          }
        ],
        "sourceType": "canonical_with_narration",
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S06",
        "title": "十六の実践：心随観",
        "image": "assets/S06.png",
        "alt": "心を知り、喜ばせ、収め、解き放つ四コマ",
        "dimensions": [
          1672,
          941
        ],
        "start": 43,
        "artOverlay": [
          {
            "text": "十六の実践：心随観",
            "x": 27,
            "y": 84,
            "width": 48,
            "color": "#ffffff",
            "fontSizeCqw": 4.8,
            "anchor": "top-left",
            "textAlign": "center",
            "visible": "entire_scene",
            "mobileMode": "scale_with_image"
          }
        ],
        "sourceType": "canonical_with_narration",
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S07",
        "title": "十六の実践：法随観",
        "image": "assets/S07.png",
        "alt": "無常、断、無欲、滅を観る四コマ",
        "dimensions": [
          1672,
          941
        ],
        "start": 56,
        "artOverlay": [
          {
            "text": "十六の実践：法随観",
            "x": 27,
            "y": 84,
            "width": 48,
            "color": "#ffffff",
            "fontSizeCqw": 4.8,
            "anchor": "top-left",
            "textAlign": "center",
            "visible": "entire_scene",
            "mobileMode": "scale_with_image"
          }
        ],
        "sourceType": "canonical_with_narration",
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S08",
        "title": "止と観：四つの道",
        "image": "assets/S08.png",
        "alt": "先に止、先に観、乱れを静める、止観をともに進める四つの道",
        "dimensions": [
          1672,
          941
        ],
        "start": 71,
        "artOverlay": [],
        "sourceType": "canonical_with_narration",
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S09",
        "title": "論師の実践手帖へ",
        "image": "assets/S09.png",
        "alt": "散らばる猿のような心と、光の中から現れる実践手帖",
        "dimensions": [
          1672,
          941
        ],
        "start": 86,
        "artOverlay": [],
        "sourceType": "narration",
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S10",
        "title": "体を調える：四つのコマ",
        "image": "assets/S10.png",
        "alt": "坐り方、体の軸、顔まわり、自然な呼吸を示す四コマ",
        "dimensions": [
          1672,
          941
        ],
        "start": 92,
        "artOverlay": [
          {
            "text": "目は少し開ける",
            "x": 52,
            "y": 87,
            "width": 6.2,
            "color": "#fff5d8",
            "fontSizeCqw": 1.4,
            "anchor": "top-left",
            "textAlign": "center",
            "visible": "entire_scene",
            "mobileMode": "outside_image_when_width_below_600px"
          },
          {
            "text": "歯と唇は自然に",
            "x": 59.1,
            "y": 87,
            "width": 7.3,
            "color": "#fff5d8",
            "fontSizeCqw": 1.4,
            "anchor": "top-left",
            "textAlign": "center",
            "visible": "entire_scene",
            "mobileMode": "outside_image_when_width_below_600px"
          },
          {
            "text": "舌を上あごに",
            "x": 67.1,
            "y": 87,
            "width": 6.2,
            "color": "#fff5d8",
            "fontSizeCqw": 1.4,
            "anchor": "top-left",
            "textAlign": "center",
            "visible": "entire_scene",
            "mobileMode": "outside_image_when_width_below_600px"
          }
        ],
        "sourceType": "commentarial",
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S11",
        "title": "心を調える：数息・随息・止",
        "image": "assets/S11.png",
        "alt": "数息、随息、止を示す三コマ",
        "dimensions": [
          1672,
          941
        ],
        "start": 106,
        "artOverlay": [],
        "sourceType": "commentarial",
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S12",
        "title": "実践のまとめ",
        "image": null,
        "alt": "瞑想の準備、五蓋、調身、調心、十六の実践のまとめ",
        "dimensions": null,
        "start": 118,
        "artOverlay": [],
        "sourceType": null,
        "darkOverlayOpacity": 0,
        "summaryRows": []
      }
    ],
    "pages": [
      {
        "scene": "S01",
        "title": "安那般那：吸う息、吐く息",
        "paragraphId": "S01-P01",
        "paragraphNumber": 1,
        "lines": [
          "修行の道で、私たちはみな、心に本当の静けさを得たいと願っています。"
        ],
        "quotes": [
          {
            "id": "Q01",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "喜悦の意ある者の、身体もまた静息し、心もまた静息します。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q01",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "漢訳SA802の逐語訳ではなく、呼吸の修習による身心の静息を述べる関連箇所MN118を引用します。漢訳の有覚有観・明分想を、この一文に付け足していません。",
            "relationNote": "漢訳SA802の逐語訳ではなく、呼吸の修習による身心の静息を述べる関連箇所MN118を引用します。漢訳の有覚有観・明分想を、この一文に付け足していません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第802経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "若比丘修習安那般那念，多修習者，得身心止息，有覺有觀寂滅，純一明分想修習滿足。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S01.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S01",
        "title": "安那般那：吸う息、吐く息",
        "paragraphId": "S01-P02",
        "paragraphNumber": 2,
        "lines": [
          "さらには、心の奥にある、思いもよらない集中の力を開きたいとも願います。"
        ],
        "quotes": [
          {
            "id": "Q01",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "喜悦の意ある者の、身体もまた静息し、心もまた静息します。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q01",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "漢訳SA802の逐語訳ではなく、呼吸の修習による身心の静息を述べる関連箇所MN118を引用します。漢訳の有覚有観・明分想を、この一文に付け足していません。",
            "relationNote": "漢訳SA802の逐語訳ではなく、呼吸の修習による身心の静息を述べる関連箇所MN118を引用します。漢訳の有覚有観・明分想を、この一文に付け足していません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第802経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "若比丘修習安那般那念，多修習者，得身心止息，有覺有觀寂滅，純一明分想修習滿足。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S01.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S01",
        "title": "安那般那：吸う息、吐く息",
        "paragraphId": "S01-P03",
        "paragraphNumber": 3,
        "lines": [
          "仏陀は、誰でもその場で禅定を育める方法を教えてくださいました。それが「安那般那」です。"
        ],
        "quotes": [
          {
            "id": "Q01",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "喜悦の意ある者の、身体もまた静息し、心もまた静息します。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q01",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "漢訳SA802の逐語訳ではなく、呼吸の修習による身心の静息を述べる関連箇所MN118を引用します。漢訳の有覚有観・明分想を、この一文に付け足していません。",
            "relationNote": "漢訳SA802の逐語訳ではなく、呼吸の修習による身心の静息を述べる関連箇所MN118を引用します。漢訳の有覚有観・明分想を、この一文に付け足していません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第802経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "若比丘修習安那般那念，多修習者，得身心止息，有覺有觀寂滅，純一明分想修習滿足。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S01.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S01",
        "title": "安那般那：吸う息、吐く息",
        "paragraphId": "S01-P04",
        "paragraphNumber": 4,
        "lines": [
          "この名前は、少し神秘的に聞こえるかもしれません。"
        ],
        "quotes": [
          {
            "id": "Q01",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "喜悦の意ある者の、身体もまた静息し、心もまた静息します。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q01",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "漢訳SA802の逐語訳ではなく、呼吸の修習による身心の静息を述べる関連箇所MN118を引用します。漢訳の有覚有観・明分想を、この一文に付け足していません。",
            "relationNote": "漢訳SA802の逐語訳ではなく、呼吸の修習による身心の静息を述べる関連箇所MN118を引用します。漢訳の有覚有観・明分想を、この一文に付け足していません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第802経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "若比丘修習安那般那念，多修習者，得身心止息，有覺有觀寂滅，純一明分想修習滿足。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S01.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S01",
        "title": "安那般那：吸う息、吐く息",
        "paragraphId": "S01-P05",
        "paragraphNumber": 5,
        "lines": [
          "でも、古代インドのサンスクリット語から言葉の意味をたどると、とても身近なものなのです。"
        ],
        "quotes": [
          {
            "id": "Q01",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "喜悦の意ある者の、身体もまた静息し、心もまた静息します。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q01",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "漢訳SA802の逐語訳ではなく、呼吸の修習による身心の静息を述べる関連箇所MN118を引用します。漢訳の有覚有観・明分想を、この一文に付け足していません。",
            "relationNote": "漢訳SA802の逐語訳ではなく、呼吸の修習による身心の静息を述べる関連箇所MN118を引用します。漢訳の有覚有観・明分想を、この一文に付け足していません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第802経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "若比丘修習安那般那念，多修習者，得身心止息，有覺有觀寂滅，純一明分想修習滿足。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S01.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S01",
        "title": "安那般那：吸う息、吐く息",
        "paragraphId": "S01-P06",
        "paragraphNumber": 6,
        "lines": [
          "「安那」は息を吸うこと、「般那」は息を吐くこと。"
        ],
        "quotes": [
          {
            "id": "Q01",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "喜悦の意ある者の、身体もまた静息し、心もまた静息します。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q01",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "漢訳SA802の逐語訳ではなく、呼吸の修習による身心の静息を述べる関連箇所MN118を引用します。漢訳の有覚有観・明分想を、この一文に付け足していません。",
            "relationNote": "漢訳SA802の逐語訳ではなく、呼吸の修習による身心の静息を述べる関連箇所MN118を引用します。漢訳の有覚有観・明分想を、この一文に付け足していません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第802経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "若比丘修習安那般那念，多修習者，得身心止息，有覺有觀寂滅，純一明分想修習滿足。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S01.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S01",
        "title": "安那般那：吸う息、吐く息",
        "paragraphId": "S01-P07",
        "paragraphNumber": 7,
        "lines": [
          "今この瞬間の一息一息を通して、澄んだ気づきである正念を育むのです。"
        ],
        "quotes": [
          {
            "id": "Q01",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "喜悦の意ある者の、身体もまた静息し、心もまた静息します。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q01",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "漢訳SA802の逐語訳ではなく、呼吸の修習による身心の静息を述べる関連箇所MN118を引用します。漢訳の有覚有観・明分想を、この一文に付け足していません。",
            "relationNote": "漢訳SA802の逐語訳ではなく、呼吸の修習による身心の静息を述べる関連箇所MN118を引用します。漢訳の有覚有観・明分想を、この一文に付け足していません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第802経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "若比丘修習安那般那念，多修習者，得身心止息，有覺有觀寂滅，純一明分想修習滿足。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S01.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S02",
        "title": "瞑想の準備：身軽になるチェックリスト",
        "paragraphId": "S02-P01",
        "paragraphNumber": 1,
        "lines": [
          "始める前に、心と体の「身軽になるためのチェックリスト」を整えましょう、と仏陀は教えてくださいます。"
        ],
        "quotes": [
          {
            "id": "Q02",
            "source": "MN107〈ガナカ・モッガッラーナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『比丘よ、さあ、あなたは、戒ある者として〔世に〕有りなさい。戒条（波羅提木叉：戒律条項）による統御によって統御された者として〔世に〕住みなさい。〔正しい〕習行と〔正しい〕境涯を成就した者として、諸々の微量の罪過について恐怖を見る者として、〔戒を〕受持して、諸々の学びの境処（戒律）において学びなさい』と。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q02",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN107〈ガナカ・モッガッラーナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn107/jpn/kansai",
            "sourceNote": "漢訳SA801全体の平行経群はAN5.96–98です。それらの関西訳は戒の準備を同じ文で列挙しないため、この頁では関連するMN107の戒の定型句を引用しています。",
            "relationNote": "漢訳SA801全体の平行経群はAN5.96–98です。それらの関西訳は戒の準備を同じ文で列挙しないため、この頁では関連するMN107の戒の定型句を引用しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第801経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "住於淨戒、波羅提木叉律儀，威儀行處具足，於微細罪能生怖畏，受持學戒。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S02.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S02",
        "title": "瞑想の準備：身軽になるチェックリスト",
        "paragraphId": "S02-P02",
        "paragraphNumber": 2,
        "lines": [
          "第一に、清らかな戒に落ち着くこと。花を踏まないよう気を配る小猫のように、後悔を生まないようにします。"
        ],
        "quotes": [
          {
            "id": "Q02",
            "source": "MN107〈ガナカ・モッガッラーナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『比丘よ、さあ、あなたは、戒ある者として〔世に〕有りなさい。戒条（波羅提木叉：戒律条項）による統御によって統御された者として〔世に〕住みなさい。〔正しい〕習行と〔正しい〕境涯を成就した者として、諸々の微量の罪過について恐怖を見る者として、〔戒を〕受持して、諸々の学びの境処（戒律）において学びなさい』と。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q02",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN107〈ガナカ・モッガッラーナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn107/jpn/kansai",
            "sourceNote": "漢訳SA801全体の平行経群はAN5.96–98です。それらの関西訳は戒の準備を同じ文で列挙しないため、この頁では関連するMN107の戒の定型句を引用しています。",
            "relationNote": "漢訳SA801全体の平行経群はAN5.96–98です。それらの関西訳は戒の準備を同じ文で列挙しないため、この頁では関連するMN107の戒の定型句を引用しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第801経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "住於淨戒、波羅提木叉律儀，威儀行處具足，於微細罪能生怖畏，受持學戒。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S02.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S02",
        "title": "瞑想の準備：身軽になるチェックリスト",
        "paragraphId": "S02-P03",
        "paragraphNumber": 3,
        "lines": [
          "第二に、暮らしを身軽にすること。重い心の荷物や、込み入った用事を、しばらく下ろしましょう。"
        ],
        "quotes": [
          {
            "id": "Q03",
            "source": "AN5.98〈林にある者の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "（１）雑事少なく、義務少なく、扶養し易く、諸々の生きるための必需品について善く満ち足りている者として〔世に〕有ります。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q03",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN5.98〈林にある者の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an5.98/jpn/kansai",
            "sourceNote": "漢訳SA801に対する平行経群AN5.96–98のうち、AN5.98の関西訳から該当する準備を抜粋しています。列挙の数と構成は漢訳と異なります。",
            "relationNote": "漢訳SA801に対する平行経群AN5.96–98のうち、AN5.98の関西訳から該当する準備を抜粋しています。列挙の数と構成は漢訳と異なります。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第801経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S02.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S02",
        "title": "瞑想の準備：身軽になるチェックリスト",
        "paragraphId": "S02-P04",
        "paragraphNumber": 4,
        "lines": [
          "第三に、体をちょうどよく快適にすること。食事は適量にして、眠気にも空腹にも偏らないようにします。"
        ],
        "quotes": [
          {
            "id": "Q04",
            "source": "AN5.98〈林にある者の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "（２）食少なく、飽食ならざることに専念する者として〔世に〕有ります。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q04",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN5.98〈林にある者の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an5.98/jpn/kansai",
            "sourceNote": "漢訳SA801に対する平行経群AN5.96–98のうち、AN5.98の関西訳から該当する準備を抜粋しています。列挙の数と構成は漢訳と異なります。",
            "relationNote": "漢訳SA801に対する平行経群AN5.96–98のうち、AN5.98の関西訳から該当する準備を抜粋しています。列挙の数と構成は漢訳と異なります。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第801経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S02.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S02",
        "title": "瞑想の準備：身軽になるチェックリスト",
        "paragraphId": "S02-P05",
        "paragraphNumber": 5,
        "lines": [
          "第四に、ひんやりした露で顔を軽くたたき、眠く怠けがちな心を目覚めさせること。"
        ],
        "quotes": [
          {
            "id": "Q05",
            "source": "AN5.98〈林にある者の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "（３）睡眠少なく、〔眠らずに〕起きていることに専念する者として〔世に〕有ります。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q05",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN5.98〈林にある者の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an5.98/jpn/kansai",
            "sourceNote": "漢訳SA801に対する平行経群AN5.96–98のうち、AN5.98の関西訳から該当する準備を抜粋しています。列挙の数と構成は漢訳と異なります。",
            "relationNote": "漢訳SA801に対する平行経群AN5.96–98のうち、AN5.98の関西訳から該当する準備を抜粋しています。列挙の数と構成は漢訳と異なります。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第801経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S02.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S02",
        "title": "瞑想の準備：身軽になるチェックリスト",
        "paragraphId": "S02-P06",
        "paragraphNumber": 6,
        "lines": [
          "第五に、静かで邪魔されない場所を選ぶことです。"
        ],
        "quotes": [
          {
            "quoteId": "sa803",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、ここに、比丘が、あるいは、林に赴き、あるいは、木の根元に赴き、あるいは、空家に赴き、〔瞑想のために〕坐ります——結跏を組んで、身体を真っすぐに立てて、全面に気づきを現起させて。",
            "relation": "原資料の漢文引用に対応",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階に対応するMN118の一節。林・樹下・空屋と坐り方を述べる原文です。MN118全体をSA803全体の逐語訳とはしていません。",
            "relationNote": "SA803の十六段階に対応するMN118の一節。林・樹下・空屋と坐り方を述べる原文です。MN118全体をSA803全体の逐語訳とはしていません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原文對讀",
            "originalVerification": "canonical/sa803.html；節錄末標點作句號",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S02.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S03",
        "title": "五蓋から離れる",
        "paragraphId": "S03-P01",
        "paragraphNumber": 1,
        "lines": [
          "これらの準備が整うと、"
        ],
        "quotes": [
          {
            "id": "Q06",
            "source": "MN39〈大いなるアッサプラの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "彼は、世における強欲〔の思い〕を捨棄して、強欲〔の思い〕が離れ去った心で〔世に〕住み、強欲〔の思い〕から心を完全に清めます。憎悪〔の思い〕と憤怒〔の思い〕を捨棄して、憎悪していない心の者として〔世に〕住み、一切の命ある生類たちに利益と慈しみ〔の思い〕ある者となり、憎悪〔の思い〕と憤怒〔の思い〕から心を完全に清めます。〔心の〕沈滞と眠気を捨棄して、〔心の〕沈滞と眠気が離れ去った者として〔世に〕住み、光明の表象ある気づきと正知の者となり、〔心の〕沈滞と眠気から心を完全に清めます。〔心の〕高揚と悔恨を捨棄して、〔心が〕高揚しない者として〔世に〕住み、内に寂止した心の者となり、〔心の〕高揚と悔恨から心を完全に清めます。疑惑〔の思い〕を捨棄して、疑惑〔の思い〕を超えた者として〔世に〕住み、諸々の善なる法（性質）について懐疑なき者となり、疑惑〔の思い〕から心を完全に清めます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q06",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN39〈大いなるアッサプラの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn39/jpn/kansai",
            "sourceNote": "MN118の十六段階には、ここでの五蓋の詳説がありません。五蓋を離れる関連箇所MN39を、原文のまま引用しています。MN39をSA803全体の平行経とはしていません。",
            "relationNote": "MN118の十六段階には、ここでの五蓋の詳説がありません。五蓋を離れる関連箇所MN39を、原文のまま引用しています。MN39をSA803全体の平行経とはしていません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "端身正坐，繫念面前，斷世貪愛，離欲清淨，瞋恚、睡眠、掉悔、疑斷，度諸疑惑，於諸善法心得決定，遠離五蓋煩惱於心，令慧力羸，為障礙分，不趣涅槃。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S03.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S03",
        "title": "五蓋から離れる",
        "paragraphId": "S03-P02",
        "paragraphNumber": 2,
        "lines": [
          "貪欲、瞋恚、昏沈と眠気、掉挙と後悔、そして疑いという、五蓋の煩悩から離れていけます。"
        ],
        "quotes": [
          {
            "id": "Q06",
            "source": "MN39〈大いなるアッサプラの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "彼は、世における強欲〔の思い〕を捨棄して、強欲〔の思い〕が離れ去った心で〔世に〕住み、強欲〔の思い〕から心を完全に清めます。憎悪〔の思い〕と憤怒〔の思い〕を捨棄して、憎悪していない心の者として〔世に〕住み、一切の命ある生類たちに利益と慈しみ〔の思い〕ある者となり、憎悪〔の思い〕と憤怒〔の思い〕から心を完全に清めます。〔心の〕沈滞と眠気を捨棄して、〔心の〕沈滞と眠気が離れ去った者として〔世に〕住み、光明の表象ある気づきと正知の者となり、〔心の〕沈滞と眠気から心を完全に清めます。〔心の〕高揚と悔恨を捨棄して、〔心が〕高揚しない者として〔世に〕住み、内に寂止した心の者となり、〔心の〕高揚と悔恨から心を完全に清めます。疑惑〔の思い〕を捨棄して、疑惑〔の思い〕を超えた者として〔世に〕住み、諸々の善なる法（性質）について懐疑なき者となり、疑惑〔の思い〕から心を完全に清めます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q06",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN39〈大いなるアッサプラの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn39/jpn/kansai",
            "sourceNote": "MN118の十六段階には、ここでの五蓋の詳説がありません。五蓋を離れる関連箇所MN39を、原文のまま引用しています。MN39をSA803全体の平行経とはしていません。",
            "relationNote": "MN118の十六段階には、ここでの五蓋の詳説がありません。五蓋を離れる関連箇所MN39を、原文のまま引用しています。MN39をSA803全体の平行経とはしていません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "端身正坐，繫念面前，斷世貪愛，離欲清淨，瞋恚、睡眠、掉悔、疑斷，度諸疑惑，於諸善法心得決定，遠離五蓋煩惱於心，令慧力羸，為障礙分，不趣涅槃。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S03.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S03",
        "title": "五蓋から離れる",
        "paragraphId": "S03-P03",
        "paragraphNumber": 3,
        "lines": [
          "さあ、小猫と一緒に、正念をもって心を向け、「安那般那」の呼吸の学びを始めましょう。"
        ],
        "quotes": [
          {
            "id": "Q06",
            "source": "MN39〈大いなるアッサプラの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "彼は、世における強欲〔の思い〕を捨棄して、強欲〔の思い〕が離れ去った心で〔世に〕住み、強欲〔の思い〕から心を完全に清めます。憎悪〔の思い〕と憤怒〔の思い〕を捨棄して、憎悪していない心の者として〔世に〕住み、一切の命ある生類たちに利益と慈しみ〔の思い〕ある者となり、憎悪〔の思い〕と憤怒〔の思い〕から心を完全に清めます。〔心の〕沈滞と眠気を捨棄して、〔心の〕沈滞と眠気が離れ去った者として〔世に〕住み、光明の表象ある気づきと正知の者となり、〔心の〕沈滞と眠気から心を完全に清めます。〔心の〕高揚と悔恨を捨棄して、〔心が〕高揚しない者として〔世に〕住み、内に寂止した心の者となり、〔心の〕高揚と悔恨から心を完全に清めます。疑惑〔の思い〕を捨棄して、疑惑〔の思い〕を超えた者として〔世に〕住み、諸々の善なる法（性質）について懐疑なき者となり、疑惑〔の思い〕から心を完全に清めます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q06",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN39〈大いなるアッサプラの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn39/jpn/kansai",
            "sourceNote": "MN118の十六段階には、ここでの五蓋の詳説がありません。五蓋を離れる関連箇所MN39を、原文のまま引用しています。MN39をSA803全体の平行経とはしていません。",
            "relationNote": "MN118の十六段階には、ここでの五蓋の詳説がありません。五蓋を離れる関連箇所MN39を、原文のまま引用しています。MN39をSA803全体の平行経とはしていません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "端身正坐，繫念面前，斷世貪愛，離欲清淨，瞋恚、睡眠、掉悔、疑斷，度諸疑惑，於諸善法心得決定，遠離五蓋煩惱於心，令慧力羸，為障礙分，不趣涅槃。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S03.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "十六の実践：身随観",
        "paragraphId": "S04-P01",
        "paragraphNumber": 1,
        "lines": [
          "最初は、体を落ち着かせる「身随観」です。"
        ],
        "quotes": [
          {
            "id": "Q07",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "彼は、まさしく、気づきある者として出息し、まさしく、気づきある者として入息します。\n\nあるいは、長く出息しつつ、『〔わたしは〕長く出息する』と覚知し、あるいは、長く入息しつつ、『〔わたしは〕長く入息する』と覚知します。あるいは、短く出息しつつ、『〔わたしは〕短く出息する』と覚知し、あるいは、短く入息しつつ、『〔わたしは〕短く入息する』と覚知します。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q07",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階と対応するMN118の一節を引用。関西訳では出息、入息の順に述べられています。",
            "relationNote": "SA803の十六段階と対応するMN118の一節を引用。関西訳では出息、入息の順に述べられています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S04.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "十六の実践：身随観",
        "paragraphId": "S04-P02",
        "paragraphNumber": 2,
        "lines": [
          "第一は【息が長いと知る】。長く吸い、長く吐いているとき、それを操ろうとはしません。"
        ],
        "quotes": [
          {
            "id": "Q07",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "彼は、まさしく、気づきある者として出息し、まさしく、気づきある者として入息します。\n\nあるいは、長く出息しつつ、『〔わたしは〕長く出息する』と覚知し、あるいは、長く入息しつつ、『〔わたしは〕長く入息する』と覚知します。あるいは、短く出息しつつ、『〔わたしは〕短く出息する』と覚知し、あるいは、短く入息しつつ、『〔わたしは〕短く入息する』と覚知します。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q07",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階と対応するMN118の一節を引用。関西訳では出息、入息の順に述べられています。",
            "relationNote": "SA803の十六段階と対応するMN118の一節を引用。関西訳では出息、入息の順に述べられています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S04.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "十六の実践：身随観",
        "paragraphId": "S04-P03",
        "paragraphNumber": 3,
        "lines": [
          "ただ、「今、息は長く出入りしている」と知るのです。"
        ],
        "quotes": [
          {
            "id": "Q07",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "彼は、まさしく、気づきある者として出息し、まさしく、気づきある者として入息します。\n\nあるいは、長く出息しつつ、『〔わたしは〕長く出息する』と覚知し、あるいは、長く入息しつつ、『〔わたしは〕長く入息する』と覚知します。あるいは、短く出息しつつ、『〔わたしは〕短く出息する』と覚知し、あるいは、短く入息しつつ、『〔わたしは〕短く入息する』と覚知します。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q07",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階と対応するMN118の一節を引用。関西訳では出息、入息の順に述べられています。",
            "relationNote": "SA803の十六段階と対応するMN118の一節を引用。関西訳では出息、入息の順に述べられています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S04.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "十六の実践：身随観",
        "paragraphId": "S04-P04",
        "paragraphNumber": 4,
        "lines": [
          "第二は【息が短いと知る】。短く吸い、短く吐いているときも、"
        ],
        "quotes": [
          {
            "id": "Q07",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "彼は、まさしく、気づきある者として出息し、まさしく、気づきある者として入息します。\n\nあるいは、長く出息しつつ、『〔わたしは〕長く出息する』と覚知し、あるいは、長く入息しつつ、『〔わたしは〕長く入息する』と覚知します。あるいは、短く出息しつつ、『〔わたしは〕短く出息する』と覚知し、あるいは、短く入息しつつ、『〔わたしは〕短く入息する』と覚知します。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q07",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階と対応するMN118の一節を引用。関西訳では出息、入息の順に述べられています。",
            "relationNote": "SA803の十六段階と対応するMN118の一節を引用。関西訳では出息、入息の順に述べられています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S04.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "十六の実践：身随観",
        "paragraphId": "S04-P05",
        "paragraphNumber": 5,
        "lines": [
          "「今の息は短く、かすかだ」と、澄んだ気づきで見守ります。"
        ],
        "quotes": [
          {
            "id": "Q07",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "彼は、まさしく、気づきある者として出息し、まさしく、気づきある者として入息します。\n\nあるいは、長く出息しつつ、『〔わたしは〕長く出息する』と覚知し、あるいは、長く入息しつつ、『〔わたしは〕長く入息する』と覚知します。あるいは、短く出息しつつ、『〔わたしは〕短く出息する』と覚知し、あるいは、短く入息しつつ、『〔わたしは〕短く入息する』と覚知します。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q07",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階と対応するMN118の一節を引用。関西訳では出息、入息の順に述べられています。",
            "relationNote": "SA803の十六段階と対応するMN118の一節を引用。関西訳では出息、入息の順に述べられています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S04.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "十六の実践：身随観",
        "paragraphId": "S04-P06",
        "paragraphNumber": 6,
        "lines": [
          "第三は【すべての身を感じ取る】。ここでは、鼻先の呼吸だけを見つめ続けるのではありません。"
        ],
        "quotes": [
          {
            "id": "Q08",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕一切の身体の得知ある者として、出息するのだ』と学び、『〔わたしは〕一切の身体の得知ある者として、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q08",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階と対応するMN118の一節を引用。関西訳では出息、入息の順に述べられています。",
            "relationNote": "SA803の十六段階と対応するMN118の一節を引用。関西訳では出息、入息の順に述べられています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "覺知一切身入息，於一切身入息善學；覺知一切身出息，於一切身出息善學。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S04.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "十六の実践：身随観",
        "paragraphId": "S04-P07",
        "paragraphNumber": 7,
        "lines": [
          "毛布を広げるように気づきを広げ、呼吸とともに体じゅうに生じる、かすかな動きを感じます。"
        ],
        "quotes": [
          {
            "id": "Q08",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕一切の身体の得知ある者として、出息するのだ』と学び、『〔わたしは〕一切の身体の得知ある者として、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q08",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階と対応するMN118の一節を引用。関西訳では出息、入息の順に述べられています。",
            "relationNote": "SA803の十六段階と対応するMN118の一節を引用。関西訳では出息、入息の順に述べられています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "覺知一切身入息，於一切身入息善學；覺知一切身出息，於一切身出息善學。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S04.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "十六の実践：身随観",
        "paragraphId": "S04-P08",
        "paragraphNumber": 8,
        "lines": [
          "第四は【身行を静める】。"
        ],
        "quotes": [
          {
            "id": "Q09",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕身体の形成〔作用〕を静息させつつ、出息するのだ』と学び、『〔わたしは〕身体の形成〔作用〕を静息させつつ、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q09",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階と対応するMN118の一節を引用。関西訳では出息、入息の順に述べられています。",
            "relationNote": "SA803の十六段階と対応するMN118の一節を引用。関西訳では出息、入息の順に述べられています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S04.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "十六の実践：身随観",
        "paragraphId": "S04-P09",
        "paragraphNumber": 9,
        "lines": [
          "体全体が呼吸に包まれると、こわばった筋肉がほぐれ、駆け回る雑念にもブレーキがかかります。"
        ],
        "quotes": [
          {
            "id": "Q09",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕身体の形成〔作用〕を静息させつつ、出息するのだ』と学び、『〔わたしは〕身体の形成〔作用〕を静息させつつ、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q09",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階と対応するMN118の一節を引用。関西訳では出息、入息の順に述べられています。",
            "relationNote": "SA803の十六段階と対応するMN118の一節を引用。関西訳では出息、入息の順に述べられています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S04.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "十六の実践：身随観",
        "paragraphId": "S04-P10",
        "paragraphNumber": 10,
        "lines": [
          "体と呼吸は、この瞬間、これまでにないほど深く静まります。"
        ],
        "quotes": [
          {
            "id": "Q09",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕身体の形成〔作用〕を静息させつつ、出息するのだ』と学び、『〔わたしは〕身体の形成〔作用〕を静息させつつ、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q09",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階と対応するMN118の一節を引用。関西訳では出息、入息の順に述べられています。",
            "relationNote": "SA803の十六段階と対応するMN118の一節を引用。関西訳では出息、入息の順に述べられています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S04.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "十六の実践：身随観",
        "paragraphId": "S04-P11",
        "paragraphNumber": 11,
        "lines": [
          "そのとき私たちは、熱意、正知、正念をもって、世間の貪りと憂いを調えています。"
        ],
        "quotes": [
          {
            "id": "Q10",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、諸々の身体において、このように、身体にとっての随一のものと、わたしは説きます。すなわち、この、出息と入息です。比丘たちよ、それゆえに、ここに、比丘は、その時点において、身体における身体の随観ある者として〔世に〕住みます——熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q10",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "",
            "relationNote": "",
            "originalSourceHref": "https://suttacentral.net/mn118",
            "originalSourceLabel": "パーリ原典 MN118｜SuttaCentral",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S04.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "十六の実践：受随観",
        "paragraphId": "S05-P01",
        "paragraphNumber": 1,
        "lines": [
          "体がすっかり静まると、心の感覚が少しずつ繊細になります。"
        ],
        "quotes": [
          {
            "id": "Q11",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕喜悦の得知ある者として、出息するのだ』と学び、『〔わたしは〕喜悦の得知ある者として、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q11",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "relationNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "十六の実践：受随観",
        "paragraphId": "S05-P02",
        "paragraphNumber": 2,
        "lines": [
          "次は、感情と感受を調える「受随観」に入ります。"
        ],
        "quotes": [
          {
            "id": "Q11",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕喜悦の得知ある者として、出息するのだ』と学び、『〔わたしは〕喜悦の得知ある者として、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q11",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "relationNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "十六の実践：受随観",
        "paragraphId": "S05-P03",
        "paragraphNumber": 3,
        "lines": [
          "第一は【喜を感じ取る】。"
        ],
        "quotes": [
          {
            "id": "Q11",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕喜悦の得知ある者として、出息するのだ』と学び、『〔わたしは〕喜悦の得知ある者として、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q11",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "relationNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "十六の実践：受随観",
        "paragraphId": "S05-P04",
        "paragraphNumber": 4,
        "lines": [
          "呼吸がいっそう涼やかになるにつれ、心から泉のような喜びが自然に湧いてきます。"
        ],
        "quotes": [
          {
            "id": "Q11",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕喜悦の得知ある者として、出息するのだ』と学び、『〔わたしは〕喜悦の得知ある者として、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q11",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "relationNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "十六の実践：受随観",
        "paragraphId": "S05-P05",
        "paragraphNumber": 5,
        "lines": [
          "そのうれしさをはっきりと感じ、拒まず、貪りもしません。"
        ],
        "quotes": [
          {
            "id": "Q11",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕喜悦の得知ある者として、出息するのだ』と学び、『〔わたしは〕喜悦の得知ある者として、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q11",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "relationNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "十六の実践：受随観",
        "paragraphId": "S05-P06",
        "paragraphNumber": 6,
        "lines": [
          "第二は【楽を感じ取る】。"
        ],
        "quotes": [
          {
            "id": "Q12",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕安楽の得知ある者として、出息するのだ』と学び、『〔わたしは〕安楽の得知ある者として、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q12",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "relationNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "十六の実践：受随観",
        "paragraphId": "S05-P07",
        "paragraphNumber": 7,
        "lines": [
          "やがて、弾む喜びが落ち着き、深く温かな心地よさと満足へと変わります。"
        ],
        "quotes": [
          {
            "id": "Q12",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕安楽の得知ある者として、出息するのだ』と学び、『〔わたしは〕安楽の得知ある者として、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q12",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "relationNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "十六の実践：受随観",
        "paragraphId": "S05-P08",
        "paragraphNumber": 8,
        "lines": [
          "それは、すっかり癒やされたような「楽」。体じゅうが、やさしい光に包まれたようです。"
        ],
        "quotes": [
          {
            "id": "Q12",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕安楽の得知ある者として、出息するのだ』と学び、『〔わたしは〕安楽の得知ある者として、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q12",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "relationNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "十六の実践：受随観",
        "paragraphId": "S05-P09",
        "paragraphNumber": 9,
        "lines": [
          "第三は【心行を感じ取る】。"
        ],
        "quotes": [
          {
            "id": "Q13",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕心の形成〔作用〕の得知ある者として、出息するのだ』と学び、『〔わたしは〕心の形成〔作用〕の得知ある者として、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q13",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "relationNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "十六の実践：受随観",
        "paragraphId": "S05-P10",
        "paragraphNumber": 10,
        "lines": [
          "ここで仏陀は、こうした心地よい感受が、心にどんな動きを起こすか観察するよう、教えてくださいます。"
        ],
        "quotes": [
          {
            "id": "Q13",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕心の形成〔作用〕の得知ある者として、出息するのだ』と学び、『〔わたしは〕心の形成〔作用〕の得知ある者として、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q13",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "relationNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "十六の実践：受随観",
        "paragraphId": "S05-P11",
        "paragraphNumber": 11,
        "lines": [
          "感受が思いを生み、思いが感情を生みます。"
        ],
        "quotes": [
          {
            "id": "Q13",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕心の形成〔作用〕の得知ある者として、出息するのだ』と学び、『〔わたしは〕心の形成〔作用〕の得知ある者として、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q13",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "relationNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "十六の実践：受随観",
        "paragraphId": "S05-P12",
        "paragraphNumber": 12,
        "lines": [
          "水面のような心に、かすかな波紋が広がるのを、ただ見つめ、流されないでいます。"
        ],
        "quotes": [
          {
            "id": "Q13",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕心の形成〔作用〕の得知ある者として、出息するのだ』と学び、『〔わたしは〕心の形成〔作用〕の得知ある者として、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q13",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "relationNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "十六の実践：受随観",
        "paragraphId": "S05-P13",
        "paragraphNumber": 13,
        "lines": [
          "第四は【心行を静める】。ただ寄り添い、感情にさらに物語を編み足さずにいると、"
        ],
        "quotes": [
          {
            "id": "Q14",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕心の形成〔作用〕を静息させつつ、出息するのだ』と学び、『〔わたしは〕心の形成〔作用〕を静息させつつ、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q14",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "relationNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "十六の実践：受随観",
        "paragraphId": "S05-P14",
        "paragraphNumber": 14,
        "lines": [
          "心の波紋は、おのずと広がり、静まっていきます。"
        ],
        "quotes": [
          {
            "id": "Q14",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕心の形成〔作用〕を静息させつつ、出息するのだ』と学び、『〔わたしは〕心の形成〔作用〕を静息させつつ、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q14",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "relationNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "十六の実践：受随観",
        "paragraphId": "S05-P15",
        "paragraphNumber": 15,
        "lines": [
          "やがて、心は波一つない鏡のように静まり、深い静けさを映します。"
        ],
        "quotes": [
          {
            "id": "Q14",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕心の形成〔作用〕を静息させつつ、出息するのだ』と学び、『〔わたしは〕心の形成〔作用〕を静息させつつ、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q14",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "relationNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "十六の実践：受随観",
        "paragraphId": "S05-P16",
        "paragraphNumber": 16,
        "lines": [
          "感情と感受の移り変わりをはっきり見て、感受の中にこのように落ち着き、世間の貪りと憂いを調えます。"
        ],
        "quotes": [
          {
            "id": "Q15",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、諸々の感受において、このように、感受にとっての随一のものと、わたしは説きます。すなわち、この、諸々の出息と入息に善くしっかりと意を為すことです。比丘たちよ、それゆえに、ここに、比丘は、その時点において、諸々の感受における感受の随観ある者として〔世に〕住みます——熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q15",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "",
            "relationNote": "",
            "originalSourceHref": "https://suttacentral.net/mn118",
            "originalSourceLabel": "パーリ原典 MN118｜SuttaCentral",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S05.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "十六の実践：心随観",
        "paragraphId": "S06-P01",
        "paragraphNumber": 1,
        "lines": [
          "体がほぐれ、感情も静まりました。今度は、修行の総指揮官、私たちの心に向き合います。"
        ],
        "quotes": [
          {
            "id": "Q16",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕心の得知ある者として、出息するのだ』と学び、『〔わたしは〕心の得知ある者として、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q16",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "relationNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "十六の実践：心随観",
        "paragraphId": "S06-P02",
        "paragraphNumber": 2,
        "lines": [
          "心を観察し、導く「心随観」に入ります。"
        ],
        "quotes": [
          {
            "id": "Q16",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕心の得知ある者として、出息するのだ』と学び、『〔わたしは〕心の得知ある者として、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q16",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "relationNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "十六の実践：心随観",
        "paragraphId": "S06-P03",
        "paragraphNumber": 3,
        "lines": [
          "第一は【心を感じ取る】。静かに振り返り、今の心を見てください。澄んで、明るいでしょうか。"
        ],
        "quotes": [
          {
            "id": "Q16",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕心の得知ある者として、出息するのだ』と学び、『〔わたしは〕心の得知ある者として、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q16",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "relationNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "十六の実践：心随観",
        "paragraphId": "S06-P04",
        "paragraphNumber": 4,
        "lines": [
          "それとも、少し散漫だったり、眠く沈んでいたりしますか。今の姿を、そのまま見つめます。"
        ],
        "quotes": [
          {
            "id": "Q16",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕心の得知ある者として、出息するのだ』と学び、『〔わたしは〕心の得知ある者として、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q16",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "relationNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "十六の実践：心随観",
        "paragraphId": "S06-P05",
        "paragraphNumber": 5,
        "lines": [
          "第二は【心を喜ばせる】。心が少し沈み、元気が出ないと気づいたら、"
        ],
        "quotes": [
          {
            "id": "Q17",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕心を大いに歓喜させつつ、出息するのだ』と学び、『〔わたしは〕心を大いに歓喜させつつ、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q17",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "relationNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "十六の実践：心随観",
        "paragraphId": "S06-P06",
        "paragraphNumber": 6,
        "lines": [
          "心の奥に喜びの灯をともし、心をもう一度、明るく弾ませます。"
        ],
        "quotes": [
          {
            "id": "Q17",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕心を大いに歓喜させつつ、出息するのだ』と学び、『〔わたしは〕心を大いに歓喜させつつ、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q17",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "relationNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "十六の実践：心随観",
        "paragraphId": "S06-P07",
        "paragraphNumber": 7,
        "lines": [
          "第三は【心を収める】。心に活力が満ちたら、あちこちに散らばった注意を集めます。"
        ],
        "quotes": [
          {
            "id": "Q18",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕心を定めつつ、出息するのだ』と学び、『〔わたしは〕心を定めつつ、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q18",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "relationNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "十六の実践：心随観",
        "paragraphId": "S06-P08",
        "paragraphNumber": 8,
        "lines": [
          "心を落ち着かせ、揺れ動かないようにします。"
        ],
        "quotes": [
          {
            "id": "Q18",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕心を定めつつ、出息するのだ』と学び、『〔わたしは〕心を定めつつ、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q18",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "relationNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "十六の実践：心随観",
        "paragraphId": "S06-P09",
        "paragraphNumber": 9,
        "lines": [
          "第四は【心を解き放つ】。最後には、「集中しようとする力」さえ、そっと手放します。"
        ],
        "quotes": [
          {
            "id": "Q19",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕心を解脱させつつ、出息するのだ』と学び、『〔わたしは〕心を解脱させつつ、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q19",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "relationNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "十六の実践：心随観",
        "paragraphId": "S06-P10",
        "paragraphNumber": 10,
        "lines": [
          "見えない束縛や執着をほどき、心をすっかり自由にすると、"
        ],
        "quotes": [
          {
            "id": "Q19",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕心を解脱させつつ、出息するのだ』と学び、『〔わたしは〕心を解脱させつつ、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q19",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "relationNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "十六の実践：心随観",
        "paragraphId": "S06-P11",
        "paragraphNumber": 11,
        "lines": [
          "果てのない星空へ飛ぶ小鳥のように、これまでにない自由と広がりを味わいます。"
        ],
        "quotes": [
          {
            "id": "Q19",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕心を解脱させつつ、出息するのだ』と学び、『〔わたしは〕心を解脱させつつ、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q19",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "relationNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "十六の実践：心随観",
        "paragraphId": "S06-P12",
        "paragraphNumber": 12,
        "lines": [
          "仏陀は、正念の明らかな人こそ、心をきちんと観察できる、と説かれました。"
        ],
        "quotes": [
          {
            "id": "Q20",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、わたしは、気づきが忘却された者のために、正知なき者のために、呼吸についての気づきを説きません。比丘たちよ、それゆえに、ここに、比丘は、その時点において、心における心の随観ある者として〔世に〕住みます——熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q20",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "",
            "relationNote": "",
            "originalSourceHref": "https://suttacentral.net/mn118",
            "originalSourceLabel": "パーリ原典 MN118｜SuttaCentral",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "十六の実践：心随観",
        "paragraphId": "S06-P13",
        "paragraphNumber": 13,
        "lines": [
          "そのとき、気づきを忘れず正知をもつ心は、世間の貪りと憂いをしっかり調えています。"
        ],
        "quotes": [
          {
            "id": "Q20",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、わたしは、気づきが忘却された者のために、正知なき者のために、呼吸についての気づきを説きません。比丘たちよ、それゆえに、ここに、比丘は、その時点において、心における心の随観ある者として〔世に〕住みます——熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q20",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "",
            "relationNote": "",
            "originalSourceHref": "https://suttacentral.net/mn118",
            "originalSourceLabel": "パーリ原典 MN118｜SuttaCentral",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S06.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "十六の実践：法随観",
        "paragraphId": "S07-P01",
        "paragraphNumber": 1,
        "lines": [
          "最後に、小猫は澄んだ自由な心を携え、徹底した目覚めへ向かう「法随観」へ進みます。"
        ],
        "quotes": [
          {
            "id": "Q21",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕無常の随観ある者として、出息するのだ』と学び、『〔わたしは〕無常の随観ある者として、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q21",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "relationNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "十六の実践：法随観",
        "paragraphId": "S07-P02",
        "paragraphNumber": 2,
        "lines": [
          "第一は【無常を観る】。"
        ],
        "quotes": [
          {
            "id": "Q21",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕無常の随観ある者として、出息するのだ』と学び、『〔わたしは〕無常の随観ある者として、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q21",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "relationNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "十六の実践：法随観",
        "paragraphId": "S07-P03",
        "paragraphNumber": 3,
        "lines": [
          "呼吸が生じ、消えていくのを見て、小猫は、この世には永遠に変わらないものなどないと気づきます。"
        ],
        "quotes": [
          {
            "id": "Q21",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕無常の随観ある者として、出息するのだ』と学び、『〔わたしは〕無常の随観ある者として、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q21",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "relationNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "十六の実践：法随観",
        "paragraphId": "S07-P04",
        "paragraphNumber": 4,
        "lines": [
          "喜びも、苦しみも、思いも、風に舞う落ち葉や花のように、現れては去っていきます。"
        ],
        "quotes": [
          {
            "id": "Q21",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕無常の随観ある者として、出息するのだ』と学び、『〔わたしは〕無常の随観ある者として、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q21",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "relationNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "十六の実践：法随観",
        "paragraphId": "S07-P05",
        "paragraphNumber": 5,
        "lines": [
          "第二は【断を観る】。"
        ],
        "quotes": [
          {
            "id": "Q22",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕放棄の随観ある者として、出息するのだ』と学び、『〔わたしは〕放棄の随観ある者として、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q22",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "漢訳SA803の末尾は「無常・断・無欲・滅」の順です。MN118は「無常・離貪・止滅・放棄」の順であり、同じ配列ではありません。この頁では意味を対照する該当句を、関西訳のまま引用します。",
            "relationNote": "漢訳SA803の末尾は「無常・断・無欲・滅」の順です。MN118は「無常・離貪・止滅・放棄」の順であり、同じ配列ではありません。この頁では意味を対照する該当句を、関西訳のまま引用します。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "觀察斷入息，於觀察斷入息善學；觀察斷出息，於觀察斷出息善學。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "十六の実践：法随観",
        "paragraphId": "S07-P06",
        "paragraphNumber": 6,
        "lines": [
          "すべてが無常に変わるなら、ぎゅっと握りしめていた執着も、なんとはかないものでしょう。"
        ],
        "quotes": [
          {
            "id": "Q22",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕放棄の随観ある者として、出息するのだ』と学び、『〔わたしは〕放棄の随観ある者として、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q22",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "漢訳SA803の末尾は「無常・断・無欲・滅」の順です。MN118は「無常・離貪・止滅・放棄」の順であり、同じ配列ではありません。この頁では意味を対照する該当句を、関西訳のまま引用します。",
            "relationNote": "漢訳SA803の末尾は「無常・断・無欲・滅」の順です。MN118は「無常・離貪・止滅・放棄」の順であり、同じ配列ではありません。この頁では意味を対照する該当句を、関西訳のまま引用します。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "觀察斷入息，於觀察斷入息善學；觀察斷出息，於觀察斷出息善學。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "十六の実践：法随観",
        "paragraphId": "S07-P07",
        "paragraphNumber": 7,
        "lines": [
          "小猫がそっと手を開くと、心を縛っていた見えない鎖が次々に「断」たれ、細かな塵へと変わります。"
        ],
        "quotes": [
          {
            "id": "Q22",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕放棄の随観ある者として、出息するのだ』と学び、『〔わたしは〕放棄の随観ある者として、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q22",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "漢訳SA803の末尾は「無常・断・無欲・滅」の順です。MN118は「無常・離貪・止滅・放棄」の順であり、同じ配列ではありません。この頁では意味を対照する該当句を、関西訳のまま引用します。",
            "relationNote": "漢訳SA803の末尾は「無常・断・無欲・滅」の順です。MN118は「無常・離貪・止滅・放棄」の順であり、同じ配列ではありません。この頁では意味を対照する該当句を、関西訳のまま引用します。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "觀察斷入息，於觀察斷入息善學；觀察斷出息，於觀察斷出息善學。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "十六の実践：法随観",
        "paragraphId": "S07-P08",
        "paragraphNumber": 8,
        "lines": [
          "第三は【無欲を観る】。執着が断たれると、"
        ],
        "quotes": [
          {
            "id": "Q23",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕離貪の随観ある者として、出息するのだ』と学び、『〔わたしは〕離貪の随観ある者として、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q23",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "漢訳SA803の末尾は「無常・断・無欲・滅」の順です。MN118は「無常・離貪・止滅・放棄」の順であり、同じ配列ではありません。この頁では意味を対照する該当句を、関西訳のまま引用します。",
            "relationNote": "漢訳SA803の末尾は「無常・断・無欲・滅」の順です。MN118は「無常・離貪・止滅・放棄」の順であり、同じ配列ではありません。この頁では意味を対照する該当句を、関西訳のまま引用します。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "觀察無欲入息，於觀察無欲入息善學；觀察無欲出息，於觀察無欲出息善學。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "十六の実践：法随観",
        "paragraphId": "S07-P09",
        "paragraphNumber": 9,
        "lines": [
          "外のものに執着することで生まれていた不安や貪りも、すっかり燃料を失います。"
        ],
        "quotes": [
          {
            "id": "Q23",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕離貪の随観ある者として、出息するのだ』と学び、『〔わたしは〕離貪の随観ある者として、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q23",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "漢訳SA803の末尾は「無常・断・無欲・滅」の順です。MN118は「無常・離貪・止滅・放棄」の順であり、同じ配列ではありません。この頁では意味を対照する該当句を、関西訳のまま引用します。",
            "relationNote": "漢訳SA803の末尾は「無常・断・無欲・滅」の順です。MN118は「無常・離貪・止滅・放棄」の順であり、同じ配列ではありません。この頁では意味を対照する該当句を、関西訳のまま引用します。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "觀察無欲入息，於觀察無欲入息善學；觀察無欲出息，於觀察無欲出息善學。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "十六の実践：法随観",
        "paragraphId": "S07-P10",
        "paragraphNumber": 10,
        "lines": [
          "心の炎は冷め、渇望も重荷もない、「無欲」の状態に入ります。"
        ],
        "quotes": [
          {
            "id": "Q23",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕離貪の随観ある者として、出息するのだ』と学び、『〔わたしは〕離貪の随観ある者として、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q23",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "漢訳SA803の末尾は「無常・断・無欲・滅」の順です。MN118は「無常・離貪・止滅・放棄」の順であり、同じ配列ではありません。この頁では意味を対照する該当句を、関西訳のまま引用します。",
            "relationNote": "漢訳SA803の末尾は「無常・断・無欲・滅」の順です。MN118は「無常・離貪・止滅・放棄」の順であり、同じ配列ではありません。この頁では意味を対照する該当句を、関西訳のまま引用します。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "觀察無欲入息，於觀察無欲入息善學；觀察無欲出息，於觀察無欲出息善學。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "十六の実践：法随観",
        "paragraphId": "S07-P11",
        "paragraphNumber": 11,
        "lines": [
          "第四は【滅を観る】。最後には、もっともかすかな煩悩もすっかり「滅」し、空へ消えていきます。"
        ],
        "quotes": [
          {
            "id": "Q24",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕止滅の随観ある者として、出息するのだ』と学び、『〔わたしは〕止滅の随観ある者として、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q24",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "漢訳SA803の末尾は「無常・断・無欲・滅」の順です。MN118は「無常・離貪・止滅・放棄」の順であり、同じ配列ではありません。この頁では意味を対照する該当句を、関西訳のまま引用します。",
            "relationNote": "漢訳SA803の末尾は「無常・断・無欲・滅」の順です。MN118は「無常・離貪・止滅・放棄」の順であり、同じ配列ではありません。この頁では意味を対照する該当句を、関西訳のまま引用します。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "觀察滅入息，於觀察滅入息善學；觀察滅出息，於觀察滅出息善學。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "十六の実践：法随観",
        "paragraphId": "S07-P12",
        "paragraphNumber": 12,
        "lines": [
          "苦しみが止み、心に、これまでにない、ひんやりと澄みきった静けさが訪れます。"
        ],
        "quotes": [
          {
            "id": "Q24",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "『〔わたしは〕止滅の随観ある者として、出息するのだ』と学び、『〔わたしは〕止滅の随観ある者として、入息するのだ』と学びます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q24",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "漢訳SA803の末尾は「無常・断・無欲・滅」の順です。MN118は「無常・離貪・止滅・放棄」の順であり、同じ配列ではありません。この頁では意味を対照する該当句を、関西訳のまま引用します。",
            "relationNote": "漢訳SA803の末尾は「無常・断・無欲・滅」の順です。MN118は「無常・離貪・止滅・放棄」の順であり、同じ配列ではありません。この頁では意味を対照する該当句を、関西訳のまま引用します。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "觀察滅入息，於觀察滅入息善學；觀察滅出息，於觀察滅出息善學。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "十六の実践：法随観",
        "paragraphId": "S07-P13",
        "paragraphNumber": 13,
        "lines": [
          "智慧によって、世間の貪りと憂いがすっかり捨てられたと見るとき、"
        ],
        "quotes": [
          {
            "id": "Q25",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "彼は、すなわち、それが、諸々の強欲〔の思い〕と失意〔の思い〕の捨棄として有るなら、それを、智慧によって見て、善くしっかりと点検する者と成ります。比丘たちよ、それゆえに、ここに、比丘は、その時点において、諸々の法（性質）における法（性質）の随観ある者として〔世に〕住みます——熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q25",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "",
            "relationNote": "",
            "originalSourceHref": "https://suttacentral.net/mn118",
            "originalSourceLabel": "パーリ原典 MN118｜SuttaCentral",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "十六の実践：法随観",
        "paragraphId": "S07-P14",
        "paragraphNumber": 14,
        "lines": [
          "小猫は、もっとも安らかな、よく見守る者になります。"
        ],
        "quotes": [
          {
            "id": "Q25",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "彼は、すなわち、それが、諸々の強欲〔の思い〕と失意〔の思い〕の捨棄として有るなら、それを、智慧によって見て、善くしっかりと点検する者と成ります。比丘たちよ、それゆえに、ここに、比丘は、その時点において、諸々の法（性質）における法（性質）の随観ある者として〔世に〕住みます——熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q25",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "",
            "relationNote": "",
            "originalSourceHref": "https://suttacentral.net/mn118",
            "originalSourceLabel": "パーリ原典 MN118｜SuttaCentral",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "十六の実践：法随観",
        "paragraphId": "S07-P15",
        "paragraphNumber": 15,
        "lines": [
          "十六の階段を歩み終えると、この瞬間、四念処も不思議なほど豊かに完成します。"
        ],
        "quotes": [
          {
            "id": "Q26",
            "source": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、それゆえに、ここに、比丘は、その時点において、諸々の法（性質）における法（性質）の随観ある者として〔世に〕住みます——熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。\n\n比丘たちよ、このように、まさに、呼吸についての気づきが修められ、このように多く為されたなら、四つの気づきの確立を円満成就させます。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q26",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
            "sourceNote": "",
            "relationNote": "",
            "originalSourceHref": "https://suttacentral.net/mn118",
            "originalSourceLabel": "パーリ原典 MN118｜SuttaCentral",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S07.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "止と観：四つの道",
        "paragraphId": "S08-P01",
        "paragraphNumber": 1,
        "lines": [
          "これが、仏陀の伝えてくださった、止と観をともに修める道です。"
        ],
        "quotes": [
          {
            "id": "Q27",
            "source": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "どのようなものが、四つのものなのですか。友よ、ここに、比丘が、〔心の〕止寂（奢摩他・止：集中瞑想）を先行とする〔あるがままの〕観察（毘鉢舎那・観：観察瞑想）を修行します。彼が、〔心の〕止寂を先行とする〔あるがままの〕観察を修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するもの（結）は捨棄され、諸々の悪習（随眠：潜在煩悩）は終息と成ります。\n\n友よ、さらに、また、他に、比丘が、〔あるがままの〕観察を先行とする〔心の〕止寂を修行します。彼が、〔あるがままの〕観察を先行とする〔心の〕止寂を修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するものは捨棄され、諸々の悪習は終息と成ります。\n\n友よ、さらに、また、他に、比丘が、〔心の〕止寂と〔あるがままの〕観察を双連のものとして修行します。彼が、〔心の〕止寂と〔あるがままの〕観察を双連のものとして修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するものは捨棄され、諸々の悪習は終息と成ります。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q27",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an4.170/jpn/kansai",
            "sourceNote": "漢訳SA464全体の平行経と確定したものではありません。止が先行する道、観が先行する道、二つをともに修める道を述べる関連経AN4.170から、その三つの箇所を原文で引用しています。",
            "relationNote": "漢訳SA464全体の平行経と確定したものではありません。止が先行する道、観が先行する道、二つをともに修める道を述べる関連経AN4.170から、その三つの箇所を原文で引用しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第464経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "修習於止，終成於觀，修習觀已，亦成於止。謂聖弟子止、觀俱修，得諸解脫界。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "止と観：四つの道",
        "paragraphId": "S08-P02",
        "paragraphNumber": 2,
        "lines": [
          "呼吸を通して体を静め、「止」の定の力を育て、"
        ],
        "quotes": [
          {
            "id": "Q27",
            "source": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "どのようなものが、四つのものなのですか。友よ、ここに、比丘が、〔心の〕止寂（奢摩他・止：集中瞑想）を先行とする〔あるがままの〕観察（毘鉢舎那・観：観察瞑想）を修行します。彼が、〔心の〕止寂を先行とする〔あるがままの〕観察を修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するもの（結）は捨棄され、諸々の悪習（随眠：潜在煩悩）は終息と成ります。\n\n友よ、さらに、また、他に、比丘が、〔あるがままの〕観察を先行とする〔心の〕止寂を修行します。彼が、〔あるがままの〕観察を先行とする〔心の〕止寂を修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するものは捨棄され、諸々の悪習は終息と成ります。\n\n友よ、さらに、また、他に、比丘が、〔心の〕止寂と〔あるがままの〕観察を双連のものとして修行します。彼が、〔心の〕止寂と〔あるがままの〕観察を双連のものとして修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するものは捨棄され、諸々の悪習は終息と成ります。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q27",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an4.170/jpn/kansai",
            "sourceNote": "漢訳SA464全体の平行経と確定したものではありません。止が先行する道、観が先行する道、二つをともに修める道を述べる関連経AN4.170から、その三つの箇所を原文で引用しています。",
            "relationNote": "漢訳SA464全体の平行経と確定したものではありません。止が先行する道、観が先行する道、二つをともに修める道を述べる関連経AN4.170から、その三つの箇所を原文で引用しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第464経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "修習於止，終成於觀，修習觀已，亦成於止。謂聖弟子止、觀俱修，得諸解脫界。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "止と観：四つの道",
        "paragraphId": "S08-P03",
        "paragraphNumber": 3,
        "lines": [
          "呼吸の生滅の中に無常を見て、「観」の智慧を開くのです。"
        ],
        "quotes": [
          {
            "id": "Q27",
            "source": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "どのようなものが、四つのものなのですか。友よ、ここに、比丘が、〔心の〕止寂（奢摩他・止：集中瞑想）を先行とする〔あるがままの〕観察（毘鉢舎那・観：観察瞑想）を修行します。彼が、〔心の〕止寂を先行とする〔あるがままの〕観察を修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するもの（結）は捨棄され、諸々の悪習（随眠：潜在煩悩）は終息と成ります。\n\n友よ、さらに、また、他に、比丘が、〔あるがままの〕観察を先行とする〔心の〕止寂を修行します。彼が、〔あるがままの〕観察を先行とする〔心の〕止寂を修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するものは捨棄され、諸々の悪習は終息と成ります。\n\n友よ、さらに、また、他に、比丘が、〔心の〕止寂と〔あるがままの〕観察を双連のものとして修行します。彼が、〔心の〕止寂と〔あるがままの〕観察を双連のものとして修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するものは捨棄され、諸々の悪習は終息と成ります。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q27",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an4.170/jpn/kansai",
            "sourceNote": "漢訳SA464全体の平行経と確定したものではありません。止が先行する道、観が先行する道、二つをともに修める道を述べる関連経AN4.170から、その三つの箇所を原文で引用しています。",
            "relationNote": "漢訳SA464全体の平行経と確定したものではありません。止が先行する道、観が先行する道、二つをともに修める道を述べる関連経AN4.170から、その三つの箇所を原文で引用しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第464経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "修習於止，終成於觀，修習觀已，亦成於止。謂聖弟子止、觀俱修，得諸解脫界。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "止と観：四つの道",
        "paragraphId": "S08-P04",
        "paragraphNumber": 4,
        "lines": [
          "「止」と「観」という二人の使者が力を合わせ、ついに私たちの心を、解脱の彼岸へ確かに届けます。"
        ],
        "quotes": [
          {
            "id": "Q27",
            "source": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "どのようなものが、四つのものなのですか。友よ、ここに、比丘が、〔心の〕止寂（奢摩他・止：集中瞑想）を先行とする〔あるがままの〕観察（毘鉢舎那・観：観察瞑想）を修行します。彼が、〔心の〕止寂を先行とする〔あるがままの〕観察を修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するもの（結）は捨棄され、諸々の悪習（随眠：潜在煩悩）は終息と成ります。\n\n友よ、さらに、また、他に、比丘が、〔あるがままの〕観察を先行とする〔心の〕止寂を修行します。彼が、〔あるがままの〕観察を先行とする〔心の〕止寂を修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するものは捨棄され、諸々の悪習は終息と成ります。\n\n友よ、さらに、また、他に、比丘が、〔心の〕止寂と〔あるがままの〕観察を双連のものとして修行します。彼が、〔心の〕止寂と〔あるがままの〕観察を双連のものとして修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するものは捨棄され、諸々の悪習は終息と成ります。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q27",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an4.170/jpn/kansai",
            "sourceNote": "漢訳SA464全体の平行経と確定したものではありません。止が先行する道、観が先行する道、二つをともに修める道を述べる関連経AN4.170から、その三つの箇所を原文で引用しています。",
            "relationNote": "漢訳SA464全体の平行経と確定したものではありません。止が先行する道、観が先行する道、二つをともに修める道を述べる関連経AN4.170から、その三つの箇所を原文で引用しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第464経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "修習於止，終成於觀，修習觀已，亦成於止。謂聖弟子止、觀俱修，得諸解脫界。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "止と観：四つの道",
        "paragraphId": "S08-P05",
        "paragraphNumber": 5,
        "lines": [
          "また、仏陀の弟子アーナンダは、人それぞれ性質が異なり、ふさわしい修行の進め方も異なる、と説明しました。"
        ],
        "quotes": [
          {
            "id": "Q28",
            "source": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "どのようなものが、四つのものなのですか。友よ、ここに、比丘が、〔心の〕止寂（奢摩他・止：集中瞑想）を先行とする〔あるがままの〕観察（毘鉢舎那・観：観察瞑想）を修行します。彼が、〔心の〕止寂を先行とする〔あるがままの〕観察を修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するもの（結）は捨棄され、諸々の悪習（随眠：潜在煩悩）は終息と成ります。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q28",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an4.170/jpn/kansai",
            "sourceNote": "漢訳SA560全体の平行経。四つの道のうち、この頁に対応する箇所を原文で引用しています。配列は漢訳と異なります。",
            "relationNote": "漢訳SA560全体の平行経。四つの道のうち、この頁に対応する箇所を原文で引用しています。配列は漢訳と異なります。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第560経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "止と観：四つの道",
        "paragraphId": "S08-P06",
        "paragraphNumber": 6,
        "lines": [
          "【先に止、後に観】の修行者は、"
        ],
        "quotes": [
          {
            "id": "Q28",
            "source": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "どのようなものが、四つのものなのですか。友よ、ここに、比丘が、〔心の〕止寂（奢摩他・止：集中瞑想）を先行とする〔あるがままの〕観察（毘鉢舎那・観：観察瞑想）を修行します。彼が、〔心の〕止寂を先行とする〔あるがままの〕観察を修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するもの（結）は捨棄され、諸々の悪習（随眠：潜在煩悩）は終息と成ります。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q28",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an4.170/jpn/kansai",
            "sourceNote": "漢訳SA560全体の平行経。四つの道のうち、この頁に対応する箇所を原文で引用しています。配列は漢訳と異なります。",
            "relationNote": "漢訳SA560全体の平行経。四つの道のうち、この頁に対応する箇所を原文で引用しています。配列は漢訳と異なります。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第560経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "止と観：四つの道",
        "paragraphId": "S08-P07",
        "paragraphNumber": 7,
        "lines": [
          "まず船の錨を下ろすように、方法を用いて心を十分に落ち着かせることを好みます。これが止です。"
        ],
        "quotes": [
          {
            "id": "Q28",
            "source": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "どのようなものが、四つのものなのですか。友よ、ここに、比丘が、〔心の〕止寂（奢摩他・止：集中瞑想）を先行とする〔あるがままの〕観察（毘鉢舎那・観：観察瞑想）を修行します。彼が、〔心の〕止寂を先行とする〔あるがままの〕観察を修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するもの（結）は捨棄され、諸々の悪習（随眠：潜在煩悩）は終息と成ります。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q28",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an4.170/jpn/kansai",
            "sourceNote": "漢訳SA560全体の平行経。四つの道のうち、この頁に対応する箇所を原文で引用しています。配列は漢訳と異なります。",
            "relationNote": "漢訳SA560全体の平行経。四つの道のうち、この頁に対応する箇所を原文で引用しています。配列は漢訳と異なります。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第560経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "止と観：四つの道",
        "paragraphId": "S08-P08",
        "paragraphNumber": 8,
        "lines": [
          "心が静かな水のように澄んだら、智慧の眼を開き、世間の真実のあり方をよく調べます。これが観です。"
        ],
        "quotes": [
          {
            "id": "Q28",
            "source": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "どのようなものが、四つのものなのですか。友よ、ここに、比丘が、〔心の〕止寂（奢摩他・止：集中瞑想）を先行とする〔あるがままの〕観察（毘鉢舎那・観：観察瞑想）を修行します。彼が、〔心の〕止寂を先行とする〔あるがままの〕観察を修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するもの（結）は捨棄され、諸々の悪習（随眠：潜在煩悩）は終息と成ります。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q28",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an4.170/jpn/kansai",
            "sourceNote": "漢訳SA560全体の平行経。四つの道のうち、この頁に対応する箇所を原文で引用しています。配列は漢訳と異なります。",
            "relationNote": "漢訳SA560全体の平行経。四つの道のうち、この頁に対応する箇所を原文で引用しています。配列は漢訳と異なります。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第560経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "止と観：四つの道",
        "paragraphId": "S08-P09",
        "paragraphNumber": 9,
        "lines": [
          "【先に観、後に止】の修行者は、"
        ],
        "quotes": [
          {
            "id": "Q29",
            "source": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "友よ、さらに、また、他に、比丘が、〔あるがままの〕観察を先行とする〔心の〕止寂を修行します。彼が、〔あるがままの〕観察を先行とする〔心の〕止寂を修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するものは捨棄され、諸々の悪習は終息と成ります。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q29",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an4.170/jpn/kansai",
            "sourceNote": "漢訳SA560全体の平行経。四つの道のうち、この頁に対応する箇所を原文で引用しています。配列は漢訳と異なります。",
            "relationNote": "漢訳SA560全体の平行経。四つの道のうち、この頁に対応する箇所を原文で引用しています。配列は漢訳と異なります。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第560経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "止と観：四つの道",
        "paragraphId": "S08-P10",
        "paragraphNumber": 10,
        "lines": [
          "理性的に考えることを好み、まず暮らしの中で仏法を思い、真理を選び、吟味します。これが観です。"
        ],
        "quotes": [
          {
            "id": "Q29",
            "source": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "友よ、さらに、また、他に、比丘が、〔あるがままの〕観察を先行とする〔心の〕止寂を修行します。彼が、〔あるがままの〕観察を先行とする〔心の〕止寂を修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するものは捨棄され、諸々の悪習は終息と成ります。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q29",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an4.170/jpn/kansai",
            "sourceNote": "漢訳SA560全体の平行経。四つの道のうち、この頁に対応する箇所を原文で引用しています。配列は漢訳と異なります。",
            "relationNote": "漢訳SA560全体の平行経。四つの道のうち、この頁に対応する箇所を原文で引用しています。配列は漢訳と異なります。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第560経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "止と観：四つの道",
        "paragraphId": "S08-P11",
        "paragraphNumber": 11,
        "lines": [
          "理解が深まり、見通せるようになると、そわそわしていた心も自然に落ち着いていきます。これが止です。"
        ],
        "quotes": [
          {
            "id": "Q29",
            "source": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "友よ、さらに、また、他に、比丘が、〔あるがままの〕観察を先行とする〔心の〕止寂を修行します。彼が、〔あるがままの〕観察を先行とする〔心の〕止寂を修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するものは捨棄され、諸々の悪習は終息と成ります。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q29",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an4.170/jpn/kansai",
            "sourceNote": "漢訳SA560全体の平行経。四つの道のうち、この頁に対応する箇所を原文で引用しています。配列は漢訳と異なります。",
            "relationNote": "漢訳SA560全体の平行経。四つの道のうち、この頁に対応する箇所を原文で引用しています。配列は漢訳と異なります。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第560経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "止と観：四つの道",
        "paragraphId": "S08-P12",
        "paragraphNumber": 12,
        "lines": [
          "【乱れた後に止】の修行者は、不安や雑念の強い風に、思いをあちこちへ吹き飛ばされることがあります。"
        ],
        "quotes": [
          {
            "id": "Q30",
            "source": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "友よ、さらに、また、他に、比丘に、法（教え）にたいする〔心の〕高揚によって執持された意図が有ります。友よ、すなわち、その心が、まさしく、内に、確立し、静止し、専一と成り、定められる、その時と成り、彼に、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するものは捨棄され、諸々の悪習は終息と成ります。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q30",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an4.170/jpn/kansai",
            "sourceNote": "漢訳SA560全体の平行経。四つの道のうち、この頁に対応する箇所を原文で引用しています。配列は漢訳と異なります。",
            "relationNote": "漢訳SA560全体の平行経。四つの道のうち、この頁に対応する箇所を原文で引用しています。配列は漢訳と異なります。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第560経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "止と観：四つの道",
        "paragraphId": "S08-P13",
        "paragraphNumber": 13,
        "lines": [
          "でも、気を落とさないで。仏陀は、そのときこそ、特別な工夫で駆け回る心を調えるよう、教えてくださいます。"
        ],
        "quotes": [
          {
            "id": "Q30",
            "source": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "友よ、さらに、また、他に、比丘に、法（教え）にたいする〔心の〕高揚によって執持された意図が有ります。友よ、すなわち、その心が、まさしく、内に、確立し、静止し、専一と成り、定められる、その時と成り、彼に、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するものは捨棄され、諸々の悪習は終息と成ります。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q30",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an4.170/jpn/kansai",
            "sourceNote": "漢訳SA560全体の平行経。四つの道のうち、この頁に対応する箇所を原文で引用しています。配列は漢訳と異なります。",
            "relationNote": "漢訳SA560全体の平行経。四つの道のうち、この頁に対応する箇所を原文で引用しています。配列は漢訳と異なります。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第560経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "止と観：四つの道",
        "paragraphId": "S08-P14",
        "paragraphNumber": 14,
        "lines": [
          "【止と観をともに進める】修行者は、"
        ],
        "quotes": [
          {
            "id": "Q31",
            "source": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "友よ、さらに、また、他に、比丘が、〔心の〕止寂と〔あるがままの〕観察を双連のものとして修行します。彼が、〔心の〕止寂と〔あるがままの〕観察を双連のものとして修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するものは捨棄され、諸々の悪習は終息と成ります。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q31",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an4.170/jpn/kansai",
            "sourceNote": "漢訳SA560全体の平行経。四つの道のうち、この頁に対応する箇所を原文で引用しています。配列は漢訳と異なります。",
            "relationNote": "漢訳SA560全体の平行経。四つの道のうち、この頁に対応する箇所を原文で引用しています。配列は漢訳と異なります。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第560経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "止と観：四つの道",
        "paragraphId": "S08-P15",
        "paragraphNumber": 15,
        "lines": [
          "両手のように、定と智慧を並んで働かせます。二つは一つになり、呼吸とともに育っていきます。"
        ],
        "quotes": [
          {
            "id": "Q31",
            "source": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "友よ、さらに、また、他に、比丘が、〔心の〕止寂と〔あるがままの〕観察を双連のものとして修行します。彼が、〔心の〕止寂と〔あるがままの〕観察を双連のものとして修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するものは捨棄され、諸々の悪習は終息と成ります。",
            "sourceType": "canonical",
            "verification": "official_verbatim_excerpt",
            "quoteId": "Q31",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an4.170/jpn/kansai",
            "sourceNote": "漢訳SA560全体の平行経。四つの道のうち、この頁に対応する箇所を原文で引用しています。配列は漢訳と異なります。",
            "relationNote": "漢訳SA560全体の平行経。四つの道のうち、この頁に対応する箇所を原文で引用しています。配列は漢訳と異なります。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第560経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "影片下緣引文",
            "originalVerification": "transcribed_from_video_not_externally_collated",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S08.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S09",
        "title": "論師の実践手帖へ",
        "paragraphId": "S09-P01",
        "paragraphNumber": 1,
        "lines": [
          "とはいえ、現代を生きる私たちの頭は、本当に疲れ、散らばっています。"
        ],
        "quotes": [],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S09.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S09",
        "title": "論師の実践手帖へ",
        "paragraphId": "S09-P02",
        "paragraphNumber": 2,
        "lines": [
          "坐ってまだ一分もたたないうちに、心が、この森を駆け回る猿になってしまうことも、よくあります。"
        ],
        "quotes": [],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S09.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S09",
        "title": "論師の実践手帖へ",
        "paragraphId": "S09-P03",
        "paragraphNumber": 3,
        "lines": [
          "次に何を食べようかと考えたかと思うと、今度は、先々の難題が心配になります。"
        ],
        "quotes": [],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S09.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S09",
        "title": "論師の実践手帖へ",
        "paragraphId": "S09-P04",
        "paragraphNumber": 4,
        "lines": [
          "小猫がくじけそうになった、そのとき、空に温かな光が差しました。"
        ],
        "quotes": [],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S09.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S09",
        "title": "論師の実践手帖へ",
        "paragraphId": "S09-P05",
        "paragraphNumber": 5,
        "lines": [
          "後の時代の、数えきれない禅の師たちの智慧を集めた『論師の実践手帖』が、あなたのそばにやってきたのです。"
        ],
        "quotes": [],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S09.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S09",
        "title": "論師の実践手帖へ",
        "paragraphId": "S09-P06",
        "paragraphNumber": 6,
        "lines": [
          "阿含経の中の仏陀の言葉そのものではありませんが、千年にわたって伝わる、とても役立つ補助なのです。"
        ],
        "quotes": [],
        "sourceNote": null,
        "context": null,
        "image": "../assets/S09.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "体を調える：四つのコマ",
        "paragraphId": "S10-P01",
        "paragraphNumber": 1,
        "lines": [
          "まず、体をどのように調えればよいのでしょう。"
        ],
        "quotes": [
          {
            "id": "Q32",
            "source": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
            "text": "『修習次第』の中篇と後篇に説かれるように、心地よい坐具に坐り、体に八つの要点を備える。脚は、毘盧遮那仏のように結跏趺坐にするか、半跏趺坐にする。",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q32",
            "relation": "原資料の漢文引用に対応",
            "sourceLabel": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
            "sourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
            "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "relationNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "originalSourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
            "originalSourceLabel": "CBETA B10n0067『菩提道次第広論』巻十四",
            "originalRelation": "原文對讀",
            "originalVerification": "CBETA_Guanglun_quotation",
            "translationKind": "editorial-translation",
            "originalChineseText": "如《修次中編》、《下編》所說，於安樂具身具八法。足者，謂全跏趺，如毘盧遮那佛坐，或半跏趺。",
            "originalChineseLabel": "原資料の漢文引用"
          }
        ],
        "sourceNote": null,
        "context": "後世の論師による実践の補助",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "体を調える：四つのコマ",
        "paragraphId": "S10-P02",
        "paragraphNumber": 2,
        "lines": [
          "蓮華戒大師は『修習次第』の中篇と後篇で、体を調えるための手順を示しました。"
        ],
        "quotes": [
          {
            "id": "Q32",
            "source": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
            "text": "『修習次第』の中篇と後篇に説かれるように、心地よい坐具に坐り、体に八つの要点を備える。脚は、毘盧遮那仏のように結跏趺坐にするか、半跏趺坐にする。",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q32",
            "relation": "原資料の漢文引用に対応",
            "sourceLabel": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
            "sourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
            "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "relationNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "originalSourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
            "originalSourceLabel": "CBETA B10n0067『菩提道次第広論』巻十四",
            "originalRelation": "原文對讀",
            "originalVerification": "CBETA_Guanglun_quotation",
            "translationKind": "editorial-translation",
            "originalChineseText": "如《修次中編》、《下編》所說，於安樂具身具八法。足者，謂全跏趺，如毘盧遮那佛坐，或半跏趺。",
            "originalChineseLabel": "原資料の漢文引用"
          }
        ],
        "sourceNote": null,
        "context": "後世の論師による実践の補助",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "体を調える：四つのコマ",
        "paragraphId": "S10-P03",
        "paragraphNumber": 3,
        "lines": [
          "第一は【安定した坐り方】。脚は、半跏趺坐か結跏趺坐を選びます。"
        ],
        "quotes": [
          {
            "id": "Q32",
            "source": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
            "text": "『修習次第』の中篇と後篇に説かれるように、心地よい坐具に坐り、体に八つの要点を備える。脚は、毘盧遮那仏のように結跏趺坐にするか、半跏趺坐にする。",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q32",
            "relation": "原資料の漢文引用に対応",
            "sourceLabel": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
            "sourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
            "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "relationNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "originalSourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
            "originalSourceLabel": "CBETA B10n0067『菩提道次第広論』巻十四",
            "originalRelation": "原文對讀",
            "originalVerification": "CBETA_Guanglun_quotation",
            "translationKind": "editorial-translation",
            "originalChineseText": "如《修次中編》、《下編》所說，於安樂具身具八法。足者，謂全跏趺，如毘盧遮那佛坐，或半跏趺。",
            "originalChineseLabel": "原資料の漢文引用"
          }
        ],
        "sourceNote": null,
        "context": "後世の論師による実践の補助",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "体を調える：四つのコマ",
        "paragraphId": "S10-P04",
        "paragraphNumber": 4,
        "lines": [
          "手は、形に厳しくこだわらなくてかまいません。膝の上やお腹の前で、重ねてゆったり置きます。"
        ],
        "quotes": [
          {
            "id": "Q32",
            "source": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
            "text": "『修習次第』の中篇と後篇に説かれるように、心地よい坐具に坐り、体に八つの要点を備える。脚は、毘盧遮那仏のように結跏趺坐にするか、半跏趺坐にする。",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q32",
            "relation": "原資料の漢文引用に対応",
            "sourceLabel": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
            "sourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
            "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "relationNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "originalSourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
            "originalSourceLabel": "CBETA B10n0067『菩提道次第広論』巻十四",
            "originalRelation": "原文對讀",
            "originalVerification": "CBETA_Guanglun_quotation",
            "translationKind": "editorial-translation",
            "originalChineseText": "如《修次中編》、《下編》所說，於安樂具身具八法。足者，謂全跏趺，如毘盧遮那佛坐，或半跏趺。",
            "originalChineseLabel": "原資料の漢文引用"
          }
        ],
        "sourceNote": null,
        "context": "後世の論師による実践の補助",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "体を調える：四つのコマ",
        "paragraphId": "S10-P05",
        "paragraphNumber": 5,
        "lines": [
          "第二は【体の軸を整える】。背骨を自然に起こし、後ろへのけぞらず、前に曲がりすぎないようにします。"
        ],
        "quotes": [
          {
            "id": "Q33",
            "source": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
            "text": "体は、後ろにのけぞりすぎず、前にかがみすぎず、まっすぐにして内に気づきを向ける。",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q33",
            "relation": "原資料の漢文引用に対応",
            "sourceLabel": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
            "sourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
            "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "relationNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "originalSourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
            "originalSourceLabel": "CBETA B10n0067『菩提道次第広論』巻十四",
            "originalRelation": "原文對讀",
            "originalVerification": "CBETA_Guanglun_quotation",
            "translationKind": "editorial-translation",
            "originalChineseText": "身者，謂非過後仰，莫太前屈，端身內念。",
            "originalChineseLabel": "原資料の漢文引用"
          }
        ],
        "sourceNote": null,
        "context": "後世の論師による実践の補助",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "体を調える：四つのコマ",
        "paragraphId": "S10-P06",
        "paragraphNumber": 6,
        "lines": [
          "肩は、左右をそろえて、力を抜きます。"
        ],
        "quotes": [
          {
            "id": "Q34",
            "source": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
            "text": "両肩は、左右をそろえて保つ。",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q34",
            "relation": "原資料の漢文引用に対応",
            "sourceLabel": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
            "sourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
            "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "relationNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "originalSourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
            "originalSourceLabel": "CBETA B10n0067『菩提道次第広論』巻十四",
            "originalRelation": "原文對讀",
            "originalVerification": "CBETA_Guanglun_quotation",
            "translationKind": "editorial-translation",
            "originalChineseText": "肩者，謂平齊而住。",
            "originalChineseLabel": "原資料の漢文引用"
          }
        ],
        "sourceNote": null,
        "context": "後世の論師による実践の補助",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "体を調える：四つのコマ",
        "paragraphId": "S10-P07",
        "paragraphNumber": 7,
        "lines": [
          "頭は、傾けません。鼻とへそが、一つの垂直な線上にそろうようにします。"
        ],
        "quotes": [
          {
            "id": "Q35",
            "source": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
            "text": "頭は、上げず、下げず、片側へ傾けず、鼻からへそまでをまっすぐにそろえて保つ。",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q35",
            "relation": "原資料の漢文引用に対応",
            "sourceLabel": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
            "sourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
            "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "relationNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "originalSourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
            "originalSourceLabel": "CBETA B10n0067『菩提道次第広論』巻十四",
            "originalRelation": "原文對讀",
            "originalVerification": "CBETA_Guanglun_quotation",
            "translationKind": "editorial-translation",
            "originalChineseText": "頭者，莫揚，莫低，莫歪一方，自鼻至臍正直而住。",
            "originalChineseLabel": "原資料の漢文引用"
          }
        ],
        "sourceNote": null,
        "context": "後世の論師による実践の補助",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "体を調える：四つのコマ",
        "paragraphId": "S10-P08",
        "paragraphNumber": 8,
        "lines": [
          "第三は【顔まわりを整える】。"
        ],
        "quotes": [
          {
            "id": "Q36",
            "source": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
            "text": "目は、開きすぎず、閉じすぎず、鼻先へ視線を落とす。",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q36",
            "relation": "原資料の漢文引用に対応",
            "sourceLabel": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
            "sourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
            "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "relationNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "originalSourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
            "originalSourceLabel": "CBETA B10n0067『菩提道次第広論』巻十四",
            "originalRelation": "原文對讀",
            "originalVerification": "CBETA_Guanglun_quotation",
            "translationKind": "editorial-translation",
            "originalChineseText": "眼者，謂不應太開，亦非太閉，垂注鼻端。",
            "originalChineseLabel": "原資料の漢文引用"
          }
        ],
        "sourceNote": null,
        "context": "後世の論師による実践の補助",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "体を調える：四つのコマ",
        "paragraphId": "S10-P09",
        "paragraphNumber": 9,
        "lines": [
          "まぶたをそっと下ろし、目は少しだけ開け、鼻先へ視線を落とします。"
        ],
        "quotes": [
          {
            "id": "Q36",
            "source": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
            "text": "目は、開きすぎず、閉じすぎず、鼻先へ視線を落とす。",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q36",
            "relation": "原資料の漢文引用に対応",
            "sourceLabel": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
            "sourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
            "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "relationNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "originalSourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
            "originalSourceLabel": "CBETA B10n0067『菩提道次第広論』巻十四",
            "originalRelation": "原文對讀",
            "originalVerification": "CBETA_Guanglun_quotation",
            "translationKind": "editorial-translation",
            "originalChineseText": "眼者，謂不應太開，亦非太閉，垂注鼻端。",
            "originalChineseLabel": "原資料の漢文引用"
          }
        ],
        "sourceNote": null,
        "context": "後世の論師による実践の補助",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "体を調える：四つのコマ",
        "paragraphId": "S10-P10",
        "paragraphNumber": 10,
        "lines": [
          "少し目を開けることで眠気を防ぎ、息が出入りする鼻先に、意識を向けられます。"
        ],
        "quotes": [
          {
            "id": "Q36",
            "source": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
            "text": "目は、開きすぎず、閉じすぎず、鼻先へ視線を落とす。",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q36",
            "relation": "原資料の漢文引用に対応",
            "sourceLabel": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
            "sourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
            "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "relationNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "originalSourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
            "originalSourceLabel": "CBETA B10n0067『菩提道次第広論』巻十四",
            "originalRelation": "原文對讀",
            "originalVerification": "CBETA_Guanglun_quotation",
            "translationKind": "editorial-translation",
            "originalChineseText": "眼者，謂不應太開，亦非太閉，垂注鼻端。",
            "originalChineseLabel": "原資料の漢文引用"
          }
        ],
        "sourceNote": null,
        "context": "後世の論師による実践の補助",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "体を調える：四つのコマ",
        "paragraphId": "S10-P11",
        "paragraphNumber": 11,
        "lines": [
          "歯と唇は、自然に閉じます。舌先は、上の歯の内側の歯茎に、そっと添えます。"
        ],
        "quotes": [
          {
            "id": "Q37",
            "source": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
            "text": "歯と唇は、自然な状態に保つ。舌は、上の歯に添える。",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q37",
            "relation": "原資料の漢文引用に対応",
            "sourceLabel": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
            "sourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
            "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "relationNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "originalSourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
            "originalSourceLabel": "CBETA B10n0067『菩提道次第広論』巻十四",
            "originalRelation": "原文對讀",
            "originalVerification": "CBETA_Guanglun_quotation",
            "translationKind": "editorial-translation",
            "originalChineseText": "齒與唇者，隨自然住。舌者，令抵上齒。",
            "originalChineseLabel": "原資料の漢文引用"
          }
        ],
        "sourceNote": null,
        "context": "後世の論師による実践の補助",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "体を調える：四つのコマ",
        "paragraphId": "S10-P12",
        "paragraphNumber": 12,
        "lines": [
          "第四は【ゆるやかに巡らせる】。体の仕組みが整ったら、大師はこう勧めます。"
        ],
        "quotes": [
          {
            "id": "Q38",
            "source": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
            "text": "息は、出入りに音を立てず、荒々しく急にならないようにする。出入りをことさらに意識せず、まったく力まず、ゆるやかに巡るようにする。",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q38",
            "relation": "原資料の漢文引用に対応",
            "sourceLabel": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
            "sourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
            "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "relationNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "originalSourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
            "originalSourceLabel": "CBETA B10n0067『菩提道次第広論』巻十四",
            "originalRelation": "原文對讀",
            "originalVerification": "CBETA_Guanglun_quotation",
            "translationKind": "editorial-translation",
            "originalChineseText": "息者，內外出入莫令有聲、粗猛急滑，必使出入無所知覺，全無功用徐徐而轉。",
            "originalChineseLabel": "原資料の漢文引用"
          }
        ],
        "sourceNote": null,
        "context": "後世の論師による実践の補助",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "体を調える：四つのコマ",
        "paragraphId": "S10-P13",
        "paragraphNumber": 13,
        "lines": [
          "吸う息も吐く息も、音を立てず、荒々しく急にならないようにします。"
        ],
        "quotes": [
          {
            "id": "Q38",
            "source": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
            "text": "息は、出入りに音を立てず、荒々しく急にならないようにする。出入りをことさらに意識せず、まったく力まず、ゆるやかに巡るようにする。",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q38",
            "relation": "原資料の漢文引用に対応",
            "sourceLabel": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
            "sourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
            "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "relationNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "originalSourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
            "originalSourceLabel": "CBETA B10n0067『菩提道次第広論』巻十四",
            "originalRelation": "原文對讀",
            "originalVerification": "CBETA_Guanglun_quotation",
            "translationKind": "editorial-translation",
            "originalChineseText": "息者，內外出入莫令有聲、粗猛急滑，必使出入無所知覺，全無功用徐徐而轉。",
            "originalChineseLabel": "原資料の漢文引用"
          }
        ],
        "sourceNote": null,
        "context": "後世の論師による実践の補助",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "体を調える：四つのコマ",
        "paragraphId": "S10-P14",
        "paragraphNumber": 14,
        "lines": [
          "すっかり力が抜けると、呼吸は、ことさら力を加えなくても、ゆっくりと巡り始めます。"
        ],
        "quotes": [
          {
            "id": "Q38",
            "source": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
            "text": "息は、出入りに音を立てず、荒々しく急にならないようにする。出入りをことさらに意識せず、まったく力まず、ゆるやかに巡るようにする。",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q38",
            "relation": "原資料の漢文引用に対応",
            "sourceLabel": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
            "sourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
            "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "relationNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "originalSourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
            "originalSourceLabel": "CBETA B10n0067『菩提道次第広論』巻十四",
            "originalRelation": "原文對讀",
            "originalVerification": "CBETA_Guanglun_quotation",
            "translationKind": "editorial-translation",
            "originalChineseText": "息者，內外出入莫令有聲、粗猛急滑，必使出入無所知覺，全無功用徐徐而轉。",
            "originalChineseLabel": "原資料の漢文引用"
          }
        ],
        "sourceNote": null,
        "context": "後世の論師による実践の補助",
        "image": "../assets/S10.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S11",
        "title": "心を調える：数息・随息・止",
        "paragraphId": "S11-P01",
        "paragraphNumber": 1,
        "lines": [
          "体が整ったら、心をどう調えましょう。まずは【数息――数えて雑音を静める】です。"
        ],
        "quotes": [
          {
            "id": "Q39",
            "source": "『安般守意経』金剛寺本｜漢文引用からの本絵本編集訳",
            "text": "「数」とは何か。入る息、出る息を十まで数え、十を超えず、十に足りなくもしない。入る息が終わったところで一、出る息が終わったところで二と数える。二で心が誤ったなら、もう一度一から始める。九まで進んで誤ったときも、一から数え直し、誤らないようにする。息の出入りを十まで数える、これを「数」という。何のために数えるのか。これによって家のことを思う念を断つためである。",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q39",
            "relation": "原資料の漢文引用に対応",
            "sourceLabel": "『安般守意経』金剛寺本｜漢文引用からの本絵本編集訳",
            "sourceHref": "../../docs/anapana/references/212202.pdf#page=130",
            "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "relationNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "originalSourceHref": "../../docs/anapana/references/212202.pdf#page=130",
            "originalSourceLabel": "金剛寺本研究論文PDF・原文引用頁",
            "originalRelation": "原文對讀",
            "originalVerification": "thesis_quotation",
            "translationKind": "editorial-translation",
            "originalChineseText": "數為何等？入息出息，數十息无得過，十息无得減。十息：入息至竟投一，出息至竟投二。若投二意誤，更從一投起。若至九投意誤，更從一數起，令莫誤。十息：入息出息數，是名為數。何用是數？但從是斷家中念。",
            "originalChineseLabel": "原資料の漢文引用"
          }
        ],
        "sourceNote": null,
        "context": "後世の論師による実践の補助",
        "image": "../assets/S11.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S11",
        "title": "心を調える：数息・随息・止",
        "paragraphId": "S11-P02",
        "paragraphNumber": 2,
        "lines": [
          "心が乱れすぎて、息を捉えられないときは、頭に一つだけ、簡単な仕事を渡しましょう。"
        ],
        "quotes": [
          {
            "id": "Q39",
            "source": "『安般守意経』金剛寺本｜漢文引用からの本絵本編集訳",
            "text": "「数」とは何か。入る息、出る息を十まで数え、十を超えず、十に足りなくもしない。入る息が終わったところで一、出る息が終わったところで二と数える。二で心が誤ったなら、もう一度一から始める。九まで進んで誤ったときも、一から数え直し、誤らないようにする。息の出入りを十まで数える、これを「数」という。何のために数えるのか。これによって家のことを思う念を断つためである。",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q39",
            "relation": "原資料の漢文引用に対応",
            "sourceLabel": "『安般守意経』金剛寺本｜漢文引用からの本絵本編集訳",
            "sourceHref": "../../docs/anapana/references/212202.pdf#page=130",
            "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "relationNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "originalSourceHref": "../../docs/anapana/references/212202.pdf#page=130",
            "originalSourceLabel": "金剛寺本研究論文PDF・原文引用頁",
            "originalRelation": "原文對讀",
            "originalVerification": "thesis_quotation",
            "translationKind": "editorial-translation",
            "originalChineseText": "數為何等？入息出息，數十息无得過，十息无得減。十息：入息至竟投一，出息至竟投二。若投二意誤，更從一投起。若至九投意誤，更從一數起，令莫誤。十息：入息出息數，是名為數。何用是數？但從是斷家中念。",
            "originalChineseLabel": "原資料の漢文引用"
          }
        ],
        "sourceNote": null,
        "context": "後世の論師による実践の補助",
        "image": "../assets/S11.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S11",
        "title": "心を調える：数息・随息・止",
        "paragraphId": "S11-P03",
        "paragraphNumber": 3,
        "lines": [
          "吸って、吐いて、心の中で「一、二、三」……と、十まで数えます。"
        ],
        "quotes": [
          {
            "id": "Q39",
            "source": "『安般守意経』金剛寺本｜漢文引用からの本絵本編集訳",
            "text": "「数」とは何か。入る息、出る息を十まで数え、十を超えず、十に足りなくもしない。入る息が終わったところで一、出る息が終わったところで二と数える。二で心が誤ったなら、もう一度一から始める。九まで進んで誤ったときも、一から数え直し、誤らないようにする。息の出入りを十まで数える、これを「数」という。何のために数えるのか。これによって家のことを思う念を断つためである。",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q39",
            "relation": "原資料の漢文引用に対応",
            "sourceLabel": "『安般守意経』金剛寺本｜漢文引用からの本絵本編集訳",
            "sourceHref": "../../docs/anapana/references/212202.pdf#page=130",
            "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "relationNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "originalSourceHref": "../../docs/anapana/references/212202.pdf#page=130",
            "originalSourceLabel": "金剛寺本研究論文PDF・原文引用頁",
            "originalRelation": "原文對讀",
            "originalVerification": "thesis_quotation",
            "translationKind": "editorial-translation",
            "originalChineseText": "數為何等？入息出息，數十息无得過，十息无得減。十息：入息至竟投一，出息至竟投二。若投二意誤，更從一投起。若至九投意誤，更從一數起，令莫誤。十息：入息出息數，是名為數。何用是數？但從是斷家中念。",
            "originalChineseLabel": "原資料の漢文引用"
          }
        ],
        "sourceNote": null,
        "context": "後世の論師による実践の補助",
        "image": "../assets/S11.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S11",
        "title": "心を調える：数息・随息・止",
        "paragraphId": "S11-P04",
        "paragraphNumber": 4,
        "lines": [
          "数を手綱にして、心を今ここへ引き戻すのです。"
        ],
        "quotes": [
          {
            "id": "Q39",
            "source": "『安般守意経』金剛寺本｜漢文引用からの本絵本編集訳",
            "text": "「数」とは何か。入る息、出る息を十まで数え、十を超えず、十に足りなくもしない。入る息が終わったところで一、出る息が終わったところで二と数える。二で心が誤ったなら、もう一度一から始める。九まで進んで誤ったときも、一から数え直し、誤らないようにする。息の出入りを十まで数える、これを「数」という。何のために数えるのか。これによって家のことを思う念を断つためである。",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q39",
            "relation": "原資料の漢文引用に対応",
            "sourceLabel": "『安般守意経』金剛寺本｜漢文引用からの本絵本編集訳",
            "sourceHref": "../../docs/anapana/references/212202.pdf#page=130",
            "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "relationNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "originalSourceHref": "../../docs/anapana/references/212202.pdf#page=130",
            "originalSourceLabel": "金剛寺本研究論文PDF・原文引用頁",
            "originalRelation": "原文對讀",
            "originalVerification": "thesis_quotation",
            "translationKind": "editorial-translation",
            "originalChineseText": "數為何等？入息出息，數十息无得過，十息无得減。十息：入息至竟投一，出息至竟投二。若投二意誤，更從一投起。若至九投意誤，更從一數起，令莫誤。十息：入息出息數，是名為數。何用是數？但從是斷家中念。",
            "originalChineseLabel": "原資料の漢文引用"
          }
        ],
        "sourceNote": null,
        "context": "後世の論師による実践の補助",
        "image": "../assets/S11.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S11",
        "title": "心を調える：数息・随息・止",
        "paragraphId": "S11-P05",
        "paragraphNumber": 5,
        "lines": [
          "次は【随息――呼吸についていく】です。"
        ],
        "quotes": [
          {
            "id": "Q40",
            "source": "『安般守意経』金剛寺本｜漢文引用からの本絵本編集訳",
            "text": "「随」とは何か。入る息が終わるまで、それに添い、一とは数えない。出る息が終わるまで、それに添い、二とは数えない。これを「随」という。何のために随うのか。これによって外へ向かう念を断つためである。",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q40",
            "relation": "原資料の漢文引用に対応",
            "sourceLabel": "『安般守意経』金剛寺本｜漢文引用からの本絵本編集訳",
            "sourceHref": "../../docs/anapana/references/212202.pdf#page=130",
            "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "relationNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "originalSourceHref": "../../docs/anapana/references/212202.pdf#page=130",
            "originalSourceLabel": "金剛寺本研究論文PDF・原文引用頁",
            "originalRelation": "原文對讀",
            "originalVerification": "thesis_quotation",
            "translationKind": "editorial-translation",
            "originalChineseText": "隨為何等？入息至竟，當隨莫投一；出息至竟，當隨莫投二，是名隨。何用是隨？但從是斷外念。",
            "originalChineseLabel": "原資料の漢文引用"
          }
        ],
        "sourceNote": null,
        "context": "後世の論師による実践の補助",
        "image": "../assets/S11.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S11",
        "title": "心を調える：数息・随息・止",
        "paragraphId": "S11-P06",
        "paragraphNumber": 6,
        "lines": [
          "心が少しずつ落ち着いたら、手を緩め、もう数えなくてもよいのです。"
        ],
        "quotes": [
          {
            "id": "Q40",
            "source": "『安般守意経』金剛寺本｜漢文引用からの本絵本編集訳",
            "text": "「随」とは何か。入る息が終わるまで、それに添い、一とは数えない。出る息が終わるまで、それに添い、二とは数えない。これを「随」という。何のために随うのか。これによって外へ向かう念を断つためである。",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q40",
            "relation": "原資料の漢文引用に対応",
            "sourceLabel": "『安般守意経』金剛寺本｜漢文引用からの本絵本編集訳",
            "sourceHref": "../../docs/anapana/references/212202.pdf#page=130",
            "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "relationNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "originalSourceHref": "../../docs/anapana/references/212202.pdf#page=130",
            "originalSourceLabel": "金剛寺本研究論文PDF・原文引用頁",
            "originalRelation": "原文對讀",
            "originalVerification": "thesis_quotation",
            "translationKind": "editorial-translation",
            "originalChineseText": "隨為何等？入息至竟，當隨莫投一；出息至竟，當隨莫投二，是名隨。何用是隨？但從是斷外念。",
            "originalChineseLabel": "原資料の漢文引用"
          }
        ],
        "sourceNote": null,
        "context": "後世の論師による実践の補助",
        "image": "../assets/S11.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S11",
        "title": "心を調える：数息・随息・止",
        "paragraphId": "S11-P07",
        "paragraphNumber": 7,
        "lines": [
          "鼻先でかすかに出入りする息に、ただ心を添え、「ついていき」ます。"
        ],
        "quotes": [
          {
            "id": "Q40",
            "source": "『安般守意経』金剛寺本｜漢文引用からの本絵本編集訳",
            "text": "「随」とは何か。入る息が終わるまで、それに添い、一とは数えない。出る息が終わるまで、それに添い、二とは数えない。これを「随」という。何のために随うのか。これによって外へ向かう念を断つためである。",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q40",
            "relation": "原資料の漢文引用に対応",
            "sourceLabel": "『安般守意経』金剛寺本｜漢文引用からの本絵本編集訳",
            "sourceHref": "../../docs/anapana/references/212202.pdf#page=130",
            "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "relationNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "originalSourceHref": "../../docs/anapana/references/212202.pdf#page=130",
            "originalSourceLabel": "金剛寺本研究論文PDF・原文引用頁",
            "originalRelation": "原文對讀",
            "originalVerification": "thesis_quotation",
            "translationKind": "editorial-translation",
            "originalChineseText": "隨為何等？入息至竟，當隨莫投一；出息至竟，當隨莫投二，是名隨。何用是隨？但從是斷外念。",
            "originalChineseLabel": "原資料の漢文引用"
          }
        ],
        "sourceNote": null,
        "context": "後世の論師による実践の補助",
        "image": "../assets/S11.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S11",
        "title": "心を調える：数息・随息・止",
        "paragraphId": "S11-P08",
        "paragraphNumber": 8,
        "lines": [
          "最後は【止――正念の準備が整う】。ただ、息に寄り添っていると、"
        ],
        "quotes": [
          {
            "id": "Q41",
            "source": "『安般守意経』金剛寺本｜漢文引用からの本絵本編集訳",
            "text": "「止」とは何か。入る息が終わるまで、鼻先にとどめ、追いかけない。出る息が終わるまで、鼻先に置き、追いかけない。これが「止」である。何のために止めるのか。これによって念を止めることを目指すためである。",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q41",
            "relation": "原資料の漢文引用に対応",
            "sourceLabel": "『安般守意経』金剛寺本｜漢文引用からの本絵本編集訳",
            "sourceHref": "../../docs/anapana/references/212202.pdf#page=130",
            "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "relationNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "originalSourceHref": "../../docs/anapana/references/212202.pdf#page=130",
            "originalSourceLabel": "金剛寺本研究論文PDF・原文引用頁",
            "originalRelation": "原文對讀",
            "originalVerification": "author_supplied_correction",
            "translationKind": "editorial-translation",
            "originalChineseText": "止爲何等，入息至竟，遍止鼻頭。莫隨。出息至竟，著鼻頭，莫隨。是爲止。何用是止？但欲從是止念。",
            "originalChineseLabel": "原資料の漢文引用"
          }
        ],
        "sourceNote": null,
        "context": "後世の論師による実践の補助",
        "image": "../assets/S11.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S11",
        "title": "心を調える：数息・随息・止",
        "paragraphId": "S11-P09",
        "paragraphNumber": 9,
        "lines": [
          "心の波がようやくすっかり「止」まり、今ここに、確かに錨を下ろします。"
        ],
        "quotes": [
          {
            "id": "Q41",
            "source": "『安般守意経』金剛寺本｜漢文引用からの本絵本編集訳",
            "text": "「止」とは何か。入る息が終わるまで、鼻先にとどめ、追いかけない。出る息が終わるまで、鼻先に置き、追いかけない。これが「止」である。何のために止めるのか。これによって念を止めることを目指すためである。",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q41",
            "relation": "原資料の漢文引用に対応",
            "sourceLabel": "『安般守意経』金剛寺本｜漢文引用からの本絵本編集訳",
            "sourceHref": "../../docs/anapana/references/212202.pdf#page=130",
            "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "relationNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "originalSourceHref": "../../docs/anapana/references/212202.pdf#page=130",
            "originalSourceLabel": "金剛寺本研究論文PDF・原文引用頁",
            "originalRelation": "原文對讀",
            "originalVerification": "author_supplied_correction",
            "translationKind": "editorial-translation",
            "originalChineseText": "止爲何等，入息至竟，遍止鼻頭。莫隨。出息至竟，著鼻頭，莫隨。是爲止。何用是止？但欲從是止念。",
            "originalChineseLabel": "原資料の漢文引用"
          }
        ],
        "sourceNote": null,
        "context": "後世の論師による実践の補助",
        "image": "../assets/S11.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S11",
        "title": "心を調える：数息・随息・止",
        "paragraphId": "S11-P10",
        "paragraphNumber": 10,
        "lines": [
          "体がまっすぐになり、心も静まりました。体という仕組みも、心という働きも、いま、十分に整いました。"
        ],
        "quotes": [
          {
            "id": "Q41",
            "source": "『安般守意経』金剛寺本｜漢文引用からの本絵本編集訳",
            "text": "「止」とは何か。入る息が終わるまで、鼻先にとどめ、追いかけない。出る息が終わるまで、鼻先に置き、追いかけない。これが「止」である。何のために止めるのか。これによって念を止めることを目指すためである。",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q41",
            "relation": "原資料の漢文引用に対応",
            "sourceLabel": "『安般守意経』金剛寺本｜漢文引用からの本絵本編集訳",
            "sourceHref": "../../docs/anapana/references/212202.pdf#page=130",
            "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "relationNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "originalSourceHref": "../../docs/anapana/references/212202.pdf#page=130",
            "originalSourceLabel": "金剛寺本研究論文PDF・原文引用頁",
            "originalRelation": "原文對讀",
            "originalVerification": "author_supplied_correction",
            "translationKind": "editorial-translation",
            "originalChineseText": "止爲何等，入息至竟，遍止鼻頭。莫隨。出息至竟，著鼻頭，莫隨。是爲止。何用是止？但欲從是止念。",
            "originalChineseLabel": "原資料の漢文引用"
          }
        ],
        "sourceNote": null,
        "context": "後世の論師による実践の補助",
        "image": "../assets/S11.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S11",
        "title": "心を調える：数息・随息・止",
        "paragraphId": "S11-P11",
        "paragraphNumber": 11,
        "lines": [
          "ここから、仏陀の直接伝えてくださった、十六のすぐれた実践の道へ戻り、"
        ],
        "quotes": [
          {
            "id": "Q41",
            "source": "『安般守意経』金剛寺本｜漢文引用からの本絵本編集訳",
            "text": "「止」とは何か。入る息が終わるまで、鼻先にとどめ、追いかけない。出る息が終わるまで、鼻先に置き、追いかけない。これが「止」である。何のために止めるのか。これによって念を止めることを目指すためである。",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q41",
            "relation": "原資料の漢文引用に対応",
            "sourceLabel": "『安般守意経』金剛寺本｜漢文引用からの本絵本編集訳",
            "sourceHref": "../../docs/anapana/references/212202.pdf#page=130",
            "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "relationNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "originalSourceHref": "../../docs/anapana/references/212202.pdf#page=130",
            "originalSourceLabel": "金剛寺本研究論文PDF・原文引用頁",
            "originalRelation": "原文對讀",
            "originalVerification": "author_supplied_correction",
            "translationKind": "editorial-translation",
            "originalChineseText": "止爲何等，入息至竟，遍止鼻頭。莫隨。出息至竟，著鼻頭，莫隨。是爲止。何用是止？但欲從是止念。",
            "originalChineseLabel": "原資料の漢文引用"
          }
        ],
        "sourceNote": null,
        "context": "後世の論師による実践の補助",
        "image": "../assets/S11.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S11",
        "title": "心を調える：数息・随息・止",
        "paragraphId": "S11-P12",
        "paragraphNumber": 12,
        "lines": [
          "第一歩を、もう一度、そのままに味わってみましょう。長く吸うとき、長く吸っていると知る……。"
        ],
        "quotes": [
          {
            "id": "Q41",
            "source": "『安般守意経』金剛寺本｜漢文引用からの本絵本編集訳",
            "text": "「止」とは何か。入る息が終わるまで、鼻先にとどめ、追いかけない。出る息が終わるまで、鼻先に置き、追いかけない。これが「止」である。何のために止めるのか。これによって念を止めることを目指すためである。",
            "sourceType": "commentarial",
            "verification": "editorial_translation_with_original_chinese",
            "quoteId": "Q41",
            "relation": "原資料の漢文引用に対応",
            "sourceLabel": "『安般守意経』金剛寺本｜漢文引用からの本絵本編集訳",
            "sourceHref": "../../docs/anapana/references/212202.pdf#page=130",
            "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "relationNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
            "originalSourceHref": "../../docs/anapana/references/212202.pdf#page=130",
            "originalSourceLabel": "金剛寺本研究論文PDF・原文引用頁",
            "originalRelation": "原文對讀",
            "originalVerification": "author_supplied_correction",
            "translationKind": "editorial-translation",
            "originalChineseText": "止爲何等，入息至竟，遍止鼻頭。莫隨。出息至竟，著鼻頭，莫隨。是爲止。何用是止？但欲從是止念。",
            "originalChineseLabel": "原資料の漢文引用"
          }
        ],
        "sourceNote": null,
        "context": "後世の論師による実践の補助",
        "image": "../assets/S11.webp",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S12",
        "title": "実践のまとめ",
        "lines": [],
        "quotes": [],
        "sourceNote": null,
        "context": null,
        "image": null,
        "dimensions": null,
        "afterword": true,
        "textSummary": [
          {
            "title": "一、瞑想の準備",
            "paragraphs": [
              "戒を守って後悔せず、欲と用事を少なくし、食事を適量にし、よく目を覚まし、静かな場所に身を置きます。"
            ],
            "rows": []
          },
          {
            "title": "二、五蓋から離れる",
            "paragraphs": [
              "世間の貪欲を断ち、瞋恚を離れ、昏沈と眠気を清め、掉挙と後悔を断ち、すべての疑いを越えていきます。"
            ],
            "rows": []
          },
          {
            "title": "三、体を調える（後世の論師の勧め）",
            "paragraphs": [
              "脚は、毘盧遮那仏のように結跏趺坐にするか、半跏趺坐にします。",
              "目は、開きすぎず、閉じすぎず、鼻先へ視線を落とします。",
              "体は、後ろにのけぞりすぎず、前にかがみすぎず、まっすぐにして内に気づきを向けます。",
              "両肩は、左右をそろえて保ちます。",
              "頭は、上げず、下げず、片側へ傾けず、鼻からへそまでをまっすぐにそろえます。",
              "歯と唇は、自然な状態に保ちます。",
              "舌は、上の歯に添えます。",
              "息は、音を立てず、荒々しく急にならず、出入りをことさらに意識せず、力まず、ゆるやかに巡らせます。"
            ],
            "rows": []
          },
          {
            "title": "四、心を調える（後世の論師の勧め）",
            "paragraphs": [
              "数息 → 随息 → 止。"
            ],
            "rows": []
          },
          {
            "title": "五、十六のすぐれた実践（止観をともに）",
            "paragraphs": [],
            "rows": [
              [
                "身随観",
                "長い息を知る → 短い息を知る → すべての身を感じる → 身行を静める"
              ],
              [
                "受随観",
                "喜を感じる → 楽を感じる → 心行を感じる → 心行を静める"
              ],
              [
                "心随観",
                "心を感じる → 心を喜ばせる → 心を定める → 心を解き放つ"
              ],
              [
                "法随観",
                "無常を観る → 断を観る → 無欲を観る → 滅を観る"
              ]
            ]
          }
        ],
        "editorialNote": [
          "この絵本は『雑阿含経』第803経を中心に、出典に挙げた諸経を参照しています。調身と調心には後世の論師の補助を用い、阿含経の本文と分けて対照しています。日本語の経典対照はSuttaCentralの関西パーリ語実習会訳、漢訳の大正蔵原典は東京大学SATをご参照ください。論書や金剛寺本の引用は、実際のCBETA資料・研究論文へ別に案内しています。",
          "語りは、動画の教えを日常の言葉で説明したものです。解釈にあたっては、原典をよりどころとしてください。この絵本が、あなたが経蔵へ歩み入るための出発点となることを願っています。"
        ]
      }
    ],
    "labels": {
      "四正勤": "四正勤",
      "精進之帆": "精進の帆",
      "戒": "戒",
      "依戒為地": "戒を大地に",
      "已生惡令滅": "生じた悪を断つ",
      "未生惡令不起": "まだない悪を防ぐ",
      "未生善令起": "まだない善を生む",
      "未生善令生起": "まだない善を生む",
      "已生善令增長": "生じた善を育てる",
      "生欲": "生欲",
      "方便": "方便",
      "精勤": "精勤",
      "心攝受": "心摂受",
      "眼": "眼",
      "耳": "耳",
      "鼻": "鼻",
      "舌": "舌",
      "身": "身",
      "意": "意",
      "存續": "存続",
      "安住": "安住",
      "不消失": "消えない",
      "不忘失": "忘れない",
      "增加": "増大",
      "擴大": "広大",
      "廣大": "広大",
      "修習": "修習",
      "圓滿": "円満",
      "存續／安住": "存続／安住",
      "不消失／不忘失": "消えない／忘れない",
      "擴大／廣大": "広がる／広大",
      "五蓋": "五蓋",
      "善法": "善の法",
      "惡法": "悪の法",
      "自知之明": "自分をよく知る",
      "中道精進": "中道の精進",
      "太緊": "張りすぎ",
      "太鬆": "緩みすぎ",
      "不緊不鬆": "きつすぎず、緩すぎず",
      "涅槃": "涅槃",
      "彼岸": "彼岸",
      "已生惡法，願它止息。\n未生惡法，願它不生。\n未生善法，願它生起。\n已生善法，願它增長。": "生じた悪が、静まりますように。\nまだない悪が、生じませんように。\nまだない善が、生まれますように。\n生じた善が、育ちますように。",
      "安那": "安那",
      "般那": "般那",
      "入息": "入息",
      "出息": "出息",
      "吸氣": "吸う息",
      "呼氣": "吐く息",
      "持戒無悔": "戒を守り、後悔しない",
      "少欲少務": "欲と用事を少なく",
      "飲食知量": "食事を適量に",
      "警策清醒": "目を覚まして",
      "空閑寂靜": "静かな場所へ",
      "貪欲": "貪欲",
      "瞋恚": "瞋恚",
      "惛沉": "昏沈",
      "昏沉": "昏沈",
      "掉悔": "掉挙・後悔",
      "疑": "疑い",
      "十六勝行：身隨觀": "十六の実践：身随観",
      "十六勝行：受隨觀": "十六の実践：受随観",
      "十六勝行：心隨觀": "十六の実践：心随観",
      "十六勝行：法隨觀": "十六の実践：法随観",
      "十六勝行對照": "十六の実践・対照表",
      "閱讀說明": "読むにあたって",
      "由左到右：": "左から右へ：",
      "身隨觀": "身随観",
      "受隨觀": "受随観",
      "心隨觀": "心随観",
      "法隨觀": "法随観",
      "知息長": "長い息を知る",
      "知息短": "短い息を知る",
      "覺一切身": "すべての身を感じる",
      "身行息": "身行を静める",
      "覺知喜": "喜を感じる",
      "覺知樂": "楽を感じる",
      "覺知心行": "心行を感じる",
      "心行息": "心行を静める",
      "覺知心": "心を感じる",
      "令心喜": "心を喜ばせる",
      "覺知心悅": "心を喜ばせる",
      "令心攝": "心を収める",
      "覺知心定": "心を定める",
      "令心解脫": "心を解き放つ",
      "覺知心解脫": "心を解き放つ",
      "觀無常": "無常を観る",
      "觀察無常": "無常を観る",
      "觀斷": "断を観る",
      "觀察斷": "断を観る",
      "觀無欲": "無欲を観る",
      "觀察無欲": "無欲を観る",
      "觀滅": "滅を観る",
      "觀察滅": "滅を観る",
      "先止後觀": "先に止、後に観",
      "先觀後止": "先に観、後に止",
      "掉亂後止": "乱れた後に止",
      "止觀並行": "止と観をともに",
      "止": "止",
      "觀": "観",
      "止觀": "止観",
      "論師實修手記": "論師の実践手帖",
      "穩固坐姿": "安定した坐り方",
      "中軸對齊": "体の軸を整える",
      "微調五官": "顔まわりを整える",
      "徐徐而轉": "ゆるやかに巡る",
      "眼微開": "目は少し開ける",
      "齒唇自然合": "歯と唇は自然に",
      "舌抵上顎": "舌を上あごに",
      "數息": "数息",
      "隨息": "随息",
      "數數降噪": "数えて静める",
      "跟隨呼吸": "呼吸に添う",
      "正念就緒": "正念の準備が整う",
      "① 生欲\n點燃內心的火花": "① 生欲\n心の火花をともす",
      "② 方便\n尋找智慧的工具": "② 方便\n智慧の道具を探す",
      "③ 精勤\n滴下汗水的\n主動投入": "③ 精勤\n汗を流して\n自ら取り組む",
      "④ 心攝受\n收攝身心的\n全然安住": "④ 心摂受\n身と心を収め\nすっかり落ち着く",
      "我一定要\n讓這裡\n變得清淨！": "ここを\nきっと\n清らかにするぞ！",
      "啊！\n原來可以\n這樣做！": "あっ！\nこうすれば\nいいんだ！",
      "方便實修": "方便の実践",
      "四念處": "四念処",
      "不淨觀": "不浄観",
      "觀息觀": "呼吸を観る",
      "八正道": "八正道",
      "① 存續／安住": "① 存続／安住",
      "② 不消失／不忘失": "② 消えない／忘れない",
      "③ 增加": "③ 増大",
      "④ 擴大／廣大": "④ 広がる／広大",
      "⑤ 修習": "⑤ 修習",
      "⑥ 圓滿": "⑥ 円満",
      "安那（Āna）：入息": "安那（Āna）：吸う息",
      "般那（Apāna）：出息": "般那（Apāna）：吐く息",
      "1 持戒無悔": "1 戒を守り、後悔しない",
      "2 少欲少務": "2 欲と用事を少なく",
      "3 飲食知量": "3 食事を適量に",
      "4 警策清醒": "4 目を覚まして",
      "5 空閑寂靜": "5 静かな場所へ",
      "止（Samatha）": "止（Samatha）",
      "觀（Vipassana）": "観（Vipassana）",
      "掉亂心": "乱れる心",
      "（Samatha）": "（Samatha）",
      "（Vipassana）": "（Vipassana）",
      "數息：數數降噪": "数息：数えて雑念を静める",
      "隨息：跟隨呼吸": "随息：呼吸に添う",
      "止：正念就緒": "止：正念の準備が整う",
      "1": "1",
      "2": "2",
      "3": "3",
      "4": "4",
      "5": "5",
      "6": "6",
      "7": "7",
      "8": "8",
      "9": "9",
      "10": "10",
      "安那般那・入息與出息": "安那般那：吸う息、吐く息",
      "在修行的路上，我們都渴望讓心獲得真正的平靜，": "修行の道で、私たちはみな、心に本当の静けさを得たいと願っています。",
      "甚至開啟心靈深處那股不可思議的專注力量。": "さらには、心の奥にある、思いもよらない集中の力を開きたいとも願います。",
      "佛陀指導了一個人人都能就地發動禪定的方式，叫做「安那般那」。": "仏陀は、誰でもその場で禅定を育める方法を教えてくださいました。それが「安那般那」です。",
      "這個名字聽起來很神秘，": "この名前は、少し神秘的に聞こえるかもしれません。",
      "但從古印度梵語的語言學來說明，它其實非常平易近人：": "でも、古代インドのサンスクリット語から言葉の意味をたどると、とても身近なものなのです。",
      "「安那」指的是吸氣，「般那」則是呼氣。": "「安那」は息を吸うこと、「般那」は息を吐くこと。",
      "也就是透過我們每一個當下的呼吸，來培育清明覺照的正念。": "今この瞬間の一息一息を通して、澄んだ気づきである正念を育むのです。",
      "禪定準備・輕裝檢查清單": "瞑想の準備：身軽になるチェックリスト",
      "在開始前，佛陀叮嚀我們先幫身心完成一張「輕裝檢查清單」。": "始める前に、心と体の「身軽になるためのチェックリスト」を整えましょう、と仏陀は教えてくださいます。",
      "第一，安住在淨戒中，像小貓小心翼翼不踩傷花朵，避免產生悔恨的心。": "第一に、清らかな戒に落ち着くこと。花を踏まないよう気を配る小猫のように、後悔を生まないようにします。",
      "第二，給生活減重，暫時卸下沉重的心理行李與繁雜事務；": "第二に、暮らしを身軽にすること。重い心の荷物や、込み入った用事を、しばらく下ろしましょう。",
      "第三，讓身體剛剛好的舒服，飲食適量，不昏沉也不飢餓。": "第三に、体をちょうどよく快適にすること。食事は適量にして、眠気にも空腹にも偏らないようにします。",
      "第四，用清涼的露水拍拍臉，喚醒沉睡懈怠的心。": "第四に、ひんやりした露で顔を軽くたたき、眠く怠けがちな心を目覚めさせること。",
      "第五，選擇安靜不被打擾的環境。": "第五に、静かで邪魔されない場所を選ぶことです。",
      "遠離五蓋": "五蓋から離れる",
      "當這一切準備就緒，": "これらの準備が整うと、",
      "我們可以遠離貪欲、瞋恚、昏沉睡眠、掉舉追悔，以及疑惑的五蓋煩惱。": "貪欲、瞋恚、昏沈と眠気、掉挙と後悔、そして疑いという、五蓋の煩悩から離れていけます。",
      "接著讓我們跟著小貓一起正念專注，學習「安那般那」呼吸法。": "さあ、小猫と一緒に、正念をもって心を向け、「安那般那」の呼吸の学びを始めましょう。",
      "十六勝行・身隨觀": "十六の実践：身随観",
      "首先，是帶領我們安頓身體的「身隨觀」：": "最初は、体を落ち着かせる「身随観」です。",
      "第一【知息長】：當你吸氣長、呼氣長的時候，不要去控制它。": "第一は【息が長いと知る】。長く吸い、長く吐いているとき、それを操ろうとはしません。",
      "只是單純地知道：「現在的呼吸正長長地進出。」": "ただ、「今、息は長く出入りしている」と知るのです。",
      "第二【知息短】：當吸氣短、呼氣短的時候，": "第二は【息が短いと知る】。短く吸い、短く吐いているときも、",
      "也只是清明地看著它：「此時的呼吸正短暫而細微。」": "「今の息は短く、かすかだ」と、澄んだ気づきで見守ります。",
      "第三【覺一切身】：接著，不要只盯著鼻頭呼吸。": "第三は【すべての身を感じ取る】。ここでは、鼻先の呼吸だけを見つめ続けるのではありません。",
      "把你的覺察力像毛毯一樣鋪開，感受全身上下隨著呼吸產生的微細波動。": "毛布を広げるように気づきを広げ、呼吸とともに体じゅうに生じる、かすかな動きを感じます。",
      "第四【身行息】：": "第四は【身行を静める】。",
      "當全身上下都沉浸在呼吸中，緊繃的肌肉放鬆了，狂奔的雜念也踩了煞車。": "体全体が呼吸に包まれると、こわばった筋肉がほぐれ、駆け回る雑念にもブレーキがかかります。",
      "身體和呼吸，在這一刻達到了前所未有的極致平靜。": "体と呼吸は、この瞬間、これまでにないほど深く静まります。",
      "此時的我們，正以熱心、正知與正念，調伏世間的貪婪與憂愁。": "そのとき私たちは、熱意、正知、正念をもって、世間の貪りと憂いを調えています。",
      "十六勝行・受隨觀": "十六の実践：受随観",
      "當身體完全平靜下來後，心靈的感官開始變得敏銳。": "体がすっかり静まると、心の感覚が少しずつ繊細になります。",
      "接下來，我們進入調和情緒與感受的「受隨觀」：": "次は、感情と感受を調える「受随観」に入ります。",
      "第一【覺知喜】：": "第一は【喜を感じ取る】。",
      "隨著呼吸越來越清涼，內心會自然湧現出一股如泉水般的喜悅。": "呼吸がいっそう涼やかになるにつれ、心から泉のような喜びが自然に湧いてきます。",
      "此時，清楚地覺察這份愉悅，不抗拒，也不貪戀。": "そのうれしさをはっきりと感じ、拒まず、貪りもしません。",
      "第二【覺知樂】：": "第二は【楽を感じ取る】。",
      "漸漸地，雀躍的喜悅沉澱下來，化作一種深深的、溫暖的舒適與滿足。": "やがて、弾む喜びが落ち着き、深く温かな心地よさと満足へと変わります。",
      "這是一種被全然療癒的「樂」，全身上下都像包在溫柔的光芒裡。": "それは、すっかり癒やされたような「楽」。体じゅうが、やさしい光に包まれたようです。",
      "第三【覺知心行】：": "第三は【心行を感じ取る】。",
      "這時候，佛陀提醒我們去觀察：這些美好的感受，會如何引發心靈的波動？": "ここで仏陀は、こうした心地よい感受が、心にどんな動きを起こすか観察するよう、教えてくださいます。",
      "感受會帶來想法，想法會帶來情緒。": "感受が思いを生み、思いが感情を生みます。",
      "看著內心像水面一樣泛起微細的漣漪，只是看著，不被它帶走。": "水面のような心に、かすかな波紋が広がるのを、ただ見つめ、流されないでいます。",
      "第四【心行息】：當你只是純粹地陪伴，不對這些情緒編織更多的故事，": "第四は【心行を静める】。ただ寄り添い、感情にさらに物語を編み足さずにいると、",
      "心靈的漣漪自然會漸漸擴散、平息。": "心の波紋は、おのずと広がり、静まっていきます。",
      "最終，心平靜得像一面沒有波紋的鏡子，倒映著絕對的寧靜。": "やがて、心は波一つない鏡のように静まり、深い静けさを映します。",
      "看清了情緒與感受的起伏，就這樣安住在諸受之中，調伏世間的貪婪與憂愁。": "感情と感受の移り変わりをはっきり見て、感受の中にこのように落ち着き、世間の貪りと憂いを調えます。",
      "十六勝行・心隨觀": "十六の実践：心随観",
      "身體放鬆了，情緒平息了，現在我們要來面對修行的總指揮官：我們的心。": "体がほぐれ、感情も静まりました。今度は、修行の総指揮官、私たちの心に向き合います。",
      "接下來，進入觀照與引導心靈的「心隨觀」：": "心を観察し、導く「心随観」に入ります。",
      "第一【覺知心】：靜靜地轉過身來，看看你現在的心。它是清澈明亮的？": "第一は【心を感じ取る】。静かに振り返り、今の心を見てください。澄んで、明るいでしょうか。",
      "還是有點放逸、或是有些昏沉？如實地看著它此刻的模樣。": "それとも、少し散漫だったり、眠く沈んでいたりしますか。今の姿を、そのまま見つめます。",
      "第二【令心喜】：如果發現心變得有點沉悶、提不起勁，": "第二は【心を喜ばせる】。心が少し沈み、元気が出ないと気づいたら、",
      "在心底點亮一盞快樂的燈，讓心重新歡喜跳躍起來。": "心の奥に喜びの灯をともし、心をもう一度、明るく弾ませます。",
      "第三【令心攝】：當心充滿了活力，我們要把它散落四處的注意力回收。": "第三は【心を収める】。心に活力が満ちたら、あちこちに散らばった注意を集めます。",
      "讓心安定，不再動搖。": "心を落ち着かせ、揺れ動かないようにします。",
      "第四【令心解脫】：最後，連這份「專注的力氣」也輕輕放下。": "第四は【心を解き放つ】。最後には、「集中しようとする力」さえ、そっと手放します。",
      "解開所有隱形的束縛與執著，讓心徹底解放，": "見えない束縛や執着をほどき、心をすっかり自由にすると、",
      "如同飛向無邊星空的小鳥，體驗到前所未有的自由與廣闊。": "果てのない星空へ飛ぶ小鳥のように、これまでにない自由と広がりを味わいます。",
      "佛陀說，只有正念清明的人，才能成功觀照心靈。": "仏陀は、正念の明らかな人こそ、心をきちんと観察できる、と説かれました。",
      "此時，這顆不忘失、正知的心，已經牢牢調伏了世間的貪婪與憂愁。": "そのとき、気づきを忘れず正知をもつ心は、世間の貪りと憂いをしっかり調えています。",
      "十六勝行・法隨觀": "十六の実践：法随観",
      "最後，小貓帶著那顆清澈與自由的心，走向徹底開悟的「法隨觀」：": "最後に、小猫は澄んだ自由な心を携え、徹底した目覚めへ向かう「法随観」へ進みます。",
      "第一【觀無常】：": "第一は【無常を観る】。",
      "看著呼吸的生起與滅去，小貓發現，這世間沒有任何事物是永恆不變的。": "呼吸が生じ、消えていくのを見て、小猫は、この世には永遠に変わらないものなどないと気づきます。",
      "不論是快樂、痛苦、還是念頭，都像風中的落葉與繁花，來了，又走了。": "喜びも、苦しみも、思いも、風に舞う落ち葉や花のように、現れては去っていきます。",
      "第二【觀斷】：": "第二は【断を観る】。",
      "既然一切都在無常改變，原本緊緊抓在手裡的執著，就顯得如此虛幻。": "すべてが無常に変わるなら、ぎゅっと握りしめていた執着も、なんとはかないものでしょう。",
      "小貓輕輕鬆開了手，那些綁住心靈的隱形鎖鏈寸寸「斷」裂，化作微塵。": "小猫がそっと手を開くと、心を縛っていた見えない鎖が次々に「断」たれ、細かな塵へと変わります。",
      "第三【觀無欲】：當執著斷開了，": "第三は【無欲を観る】。執着が断たれると、",
      "內心那些因為對外境執著而升起的焦慮與貪婪，也徹底失去了燃料。": "外のものに執着することで生まれていた不安や貪りも、すっかり燃料を失います。",
      "心靈的火焰冷卻下來，進入了沒有渴望、沒有負擔的「無欲」狀態。": "心の炎は冷め、渇望も重荷もない、「無欲」の状態に入ります。",
      "第四【觀滅】：最後，連最微細的煩惱也完全「滅」去，消散在虛空中。": "第四は【滅を観る】。最後には、もっともかすかな煩悩もすっかり「滅」し、空へ消えていきます。",
      "痛苦止息了，心靈迎來了前所未有、極度清涼的寂靜。": "苦しみが止み、心に、これまでにない、ひんやりと澄みきった静けさが訪れます。",
      "當我們以智慧看見世間的貪婪與憂愁被徹底捨斷，": "智慧によって、世間の貪りと憂いがすっかり捨てられたと見るとき、",
      "小貓就成了一個最安穩的善旁觀者。": "小猫は、もっとも安らかな、よく見守る者になります。",
      "十六個階梯走完，四念處也在此刻，不可思議地圓滿了。": "十六の階段を歩み終えると、この瞬間、四念処も不思議なほど豊かに完成します。",
      "止觀雙修・四種方式": "止と観：四つの道",
      "這就是佛陀所傳授的止觀雙修。": "これが、仏陀の伝えてくださった、止と観をともに修める道です。",
      "透過呼吸，我們讓身體止息下來，培育了「止」的定力；": "呼吸を通して体を静め、「止」の定の力を育て、",
      "又在呼吸的生滅中看清無常，開啟了「觀」的智慧。": "呼吸の生滅の中に無常を見て、「観」の智慧を開くのです。",
      "「止觀」兩位使者齊心協力，終於把我們的心，穩穩地送到解脫的彼岸。": "「止」と「観」という二人の使者が力を合わせ、ついに私たちの心を、解脱の彼岸へ確かに届けます。",
      "另外佛陀的弟子阿難也說明了，每個人的特質不同，適合的修行風格也完全不同。": "また、仏陀の弟子アーナンダは、人それぞれ性質が異なり、ふさわしい修行の進め方も異なる、と説明しました。",
      "【先止後觀】的修行人：": "【先に止、後に観】の修行者は、",
      "你喜歡先把船錨定好，先透過方法讓心完全安定（止），": "まず船の錨を下ろすように、方法を用いて心を十分に落ち着かせることを好みます。これが止です。",
      "當心變得像止水一樣平靜時，再睜開智慧的眼去剖析世間的實相（觀）。": "心が静かな水のように澄んだら、智慧の眼を開き、世間の真実のあり方をよく調べます。これが観です。",
      "【先觀後止】的修行人：": "【先に観、後に止】の修行者は、",
      "你是理性思考者，喜歡先在生活中思維佛法、選擇與思量真理（觀），": "理性的に考えることを好み、まず暮らしの中で仏法を思い、真理を選び、吟味します。これが観です。",
      "當大腦想通了、看透了，浮躁的心自然而然就會安頓沉澱下來（止）。": "理解が深まり、見通せるようになると、そわそわしていた心も自然に落ち着いていきます。これが止です。",
      "【掉亂後止】的修行人：如果思緒被焦慮與雜念的大風吹得東倒西歪，": "【乱れた後に止】の修行者は、不安や雑念の強い風に、思いをあちこちへ吹き飛ばされることがあります。",
      "別氣餒，佛陀說，這時我們要先用特殊的技巧，調伏這顆狂奔的心。": "でも、気を落とさないで。仏陀は、そのときこそ、特別な工夫で駆け回る心を調えるよう、教えてくださいます。",
      "【止觀並行】的修行人：": "【止と観をともに進める】修行者は、",
      "你的定力與智慧像雙手一樣，齊頭並進、和合俱行，在呼吸間同步成長。": "両手のように、定と智慧を並んで働かせます。二つは一つになり、呼吸とともに育っていきます。",
      "論師實修手記・轉場": "論師の実践手帖へ",
      "但是，現代人的大腦真的太疲憊、太散亂了。": "とはいえ、現代を生きる私たちの頭は、本当に疲れ、散らばっています。",
      "我們常常才剛坐下一分鐘，內心就變成了這片森林裡橫衝直撞的獼猴。": "坐ってまだ一分もたたないうちに、心が、この森を駆け回る猿になってしまうことも、よくあります。",
      "一下子想著等一下要吃什麼，一下子焦慮著未來的難題。": "次に何を食べようかと考えたかと思うと、今度は、先々の難題が心配になります。",
      "就在小貓感到挫折的時候，天空突然亮起了一道溫暖的光，": "小猫がくじけそうになった、そのとき、空に温かな光が差しました。",
      "一本凝聚了後世無數禪師智慧的《論師實修手記》來到了你身邊。": "後の時代の、数えきれない禅の師たちの智慧を集めた『論師の実践手帖』が、あなたのそばにやってきたのです。",
      "這雖然不是阿含經中佛陀的原話，卻是流傳千年的超實用輔助。": "阿含経の中の仏陀の言葉そのものではありませんが、千年にわたって伝わる、とても役立つ補助なのです。",
      "論師調身・四格姿勢": "体を調える：四つのコマ",
      "首先該如何調整我們的身體呢？": "まず、体をどのように調えればよいのでしょう。",
      "論師實修補充": "後世の論師による実践の補助",
      "蓮華戒大師在《修次中編》、《下編》，列出了一套物理調身指引。": "蓮華戒大師は『修習次第』の中篇と後篇で、体を調えるための手順を示しました。",
      "第一【穩固坐姿】，雙腳：選擇單盤或雙盤。": "第一は【安定した坐り方】。脚は、半跏趺坐か結跏趺坐を選びます。",
      "至於雙手，不用死板限制，只要交疊放鬆在膝上或腹前即可。": "手は、形に厳しくこだわらなくてかまいません。膝の上やお腹の前で、重ねてゆったり置きます。",
      "第二【中軸對齊】，身體：讓脊椎自然豎直，不要後仰也不要前屈；": "第二は【体の軸を整える】。背骨を自然に起こし、後ろへのけぞらず、前に曲がりすぎないようにします。",
      "肩膀：保持平齊放鬆。": "肩は、左右をそろえて、力を抜きます。",
      "頭部：不要偏斜。讓鼻子與肚臍，正直地對齊在同一條垂直線上。": "頭は、傾けません。鼻とへそが、一つの垂直な線上にそろうようにします。",
      "第三【微調五官】，": "第三は【顔まわりを整える】。",
      "雙眼：把眼皮輕輕垂下，微張三分、垂注鼻端，": "まぶたをそっと下ろし、目は少しだけ開け、鼻先へ視線を落とします。",
      "眼睛微張能讓我們不昏沉、意識專注在出入息的鼻端；": "少し目を開けることで眠気を防ぎ、息が出入りする鼻先に、意識を向けられます。",
      "牙齒嘴唇：自然閉合。舌尖：輕輕頂住上排牙齒內側的齒齦。": "歯と唇は、自然に閉じます。舌先は、上の歯の内側の歯茎に、そっと添えます。",
      "第四【徐徐而轉】，當硬體對齊後，大師叮嚀：": "第四は【ゆるやかに巡らせる】。体の仕組みが整ったら、大師はこう勧めます。",
      "讓入息與出息維持在沒有聲音、不再粗猛急促的狀態。": "吸う息も吐く息も、音を立てず、荒々しく急にならないようにします。",
      "在全然放鬆中，呼吸開始全無功用地、徐徐而轉。": "すっかり力が抜けると、呼吸は、ことさら力を加えなくても、ゆっくりと巡り始めます。",
      "論師調心・數息隨息止與收尾": "心を調える：数息・随息・止",
      "身體調整好了，再來如何調心呢？首先是【數息：數數降噪】：": "体が整ったら、心をどう調えましょう。まずは【数息――数えて雑音を静める】です。",
      "當心太亂、抓不準呼吸時，就給大腦一份單純的工作。": "心が乱れすぎて、息を捉えられないときは、頭に一つだけ、簡単な仕事を渡しましょう。",
      "吸氣、呼氣，在心裡默數「一、二、三」……一路數到「十」。": "吸って、吐いて、心の中で「一、二、三」……と、十まで数えます。",
      "用數字當韁繩，把心神收回來。": "数を手綱にして、心を今ここへ引き戻すのです。",
      "再來是【隨息：跟隨呼吸】：": "次は【随息――呼吸についていく】です。",
      "當心念逐漸安定，我們就可以鬆開手、不再數數了。": "心が少しずつ落ち着いたら、手を緩め、もう数えなくてもよいのです。",
      "心念只是純粹地「跟隨」著呼吸在鼻頭的微細進出。": "鼻先でかすかに出入りする息に、ただ心を添え、「ついていき」ます。",
      "最後是【止：正念就緒】：當你只是純粹地陪伴呼吸，": "最後は【止――正念の準備が整う】。ただ、息に寄り添っていると、",
      "心靈的波浪終於完全停「止」，穩穩地錨定在當下。": "心の波がようやくすっかり「止」まり、今ここに、確かに錨を下ろします。",
      "身體正直了，心也安靜了。現在，硬體與軟體都已完美就緒。": "体がまっすぐになり、心も静まりました。体という仕組みも、心という働きも、いま、十分に整いました。",
      "我們就可以正式接回佛陀親傳的十六勝行大道，": "ここから、仏陀の直接伝えてくださった、十六のすぐれた実践の道へ戻り、",
      "重新去如實體驗那第一步：吸氣長時，知吸氣長……": "第一歩を、もう一度、そのままに味わってみましょう。長く吸うとき、長く吸っていると知る……。",
      "片尾修行總覽": "瞑想の準備、五蓋、調身、調心、十六の実践のまとめ",
      "安那（Āna）：入息；般那（Apāna）：出息。兩個標題已烘焙於原圖，不另加。": "吸う息と吐く息に気づく小猫",
      "1 持戒無悔；2 少欲少務；3 飲食知量；4 警策清醒；5 空閑寂靜。五塊木牌已有文字。": "戒・身軽さ・適量の食事・目覚め・静かな場所を示す五つの準備",
      "無中文名稱，五個名稱須新增，見下表。": "小猫を囲む、貪欲・瞋恚・昏沈・掉挙と後悔・疑いの五つの障害",
      "知息長、知息短、覺一切身、身行息，四格直書已存在。": "長い息、短い息、全身を感じること、身行を静めることを示す四コマ",
      "覺知喜、覺知樂、覺知心行、心行息，四格直書已存在。": "喜、楽、心行を感じ、心行を静める四コマ",
      "覺知心、令心喜、令心攝、令心解脫，四格直書已存在。": "心を知り、喜ばせ、収め、解き放つ四コマ",
      "觀無常、觀斷、觀無欲、觀滅，四格直書已存在。": "無常、断、無欲、滅を観る四コマ",
      "先止後觀、先觀後止、掉亂後止、止觀並行；止（Samatha）、觀（Vipassana）、掉亂心及箭頭均已存在。": "先に止、先に観、乱れを静める、止観をともに進める四つの道",
      "卷軸上的「論師實修手記」已存在。": "散らばる猿のような心と、光の中から現れる実践手帖",
      "穩固坐姿、中軸對齊、微調五官、徐徐而轉，四個標題已存在；第三格下緣三個小圖的說明文字尚未存在。": "坐り方、体の軸、顔まわり、自然な呼吸を示す四コマ",
      "數息：數數降噪；隨息：跟隨呼吸；止：正念就緒；1–10數字皆已存在。": "数息、随息、止を示す三コマ"
    },
    "stringMap": {
      "四正勤": "四正勤",
      "精進之帆": "精進の帆",
      "戒": "戒",
      "依戒為地": "戒を大地に",
      "已生惡令滅": "生じた悪を断つ",
      "未生惡令不起": "まだない悪を防ぐ",
      "未生善令起": "まだない善を生む",
      "未生善令生起": "まだない善を生む",
      "已生善令增長": "生じた善を育てる",
      "生欲": "生欲",
      "方便": "方便",
      "精勤": "精勤",
      "心攝受": "心摂受",
      "眼": "眼",
      "耳": "耳",
      "鼻": "鼻",
      "舌": "舌",
      "身": "身",
      "意": "意",
      "存續": "存続",
      "安住": "安住",
      "不消失": "消えない",
      "不忘失": "忘れない",
      "增加": "増大",
      "擴大": "広大",
      "廣大": "広大",
      "修習": "修習",
      "圓滿": "円満",
      "存續／安住": "存続／安住",
      "不消失／不忘失": "消えない／忘れない",
      "擴大／廣大": "広がる／広大",
      "五蓋": "五蓋",
      "善法": "善の法",
      "惡法": "悪の法",
      "自知之明": "自分をよく知る",
      "中道精進": "中道の精進",
      "太緊": "張りすぎ",
      "太鬆": "緩みすぎ",
      "不緊不鬆": "きつすぎず、緩すぎず",
      "涅槃": "涅槃",
      "彼岸": "彼岸",
      "已生惡法，願它止息。\n未生惡法，願它不生。\n未生善法，願它生起。\n已生善法，願它增長。": "生じた悪が、静まりますように。\nまだない悪が、生じませんように。\nまだない善が、生まれますように。\n生じた善が、育ちますように。",
      "安那": "安那",
      "般那": "般那",
      "入息": "入息",
      "出息": "出息",
      "吸氣": "吸う息",
      "呼氣": "吐く息",
      "持戒無悔": "戒を守り、後悔しない",
      "少欲少務": "欲と用事を少なく",
      "飲食知量": "食事を適量に",
      "警策清醒": "目を覚まして",
      "空閑寂靜": "静かな場所へ",
      "貪欲": "貪欲",
      "瞋恚": "瞋恚",
      "惛沉": "昏沈",
      "昏沉": "昏沈",
      "掉悔": "掉挙・後悔",
      "疑": "疑い",
      "十六勝行：身隨觀": "十六の実践：身随観",
      "十六勝行：受隨觀": "十六の実践：受随観",
      "十六勝行：心隨觀": "十六の実践：心随観",
      "十六勝行：法隨觀": "十六の実践：法随観",
      "十六勝行對照": "十六の実践・対照表",
      "閱讀說明": "読むにあたって",
      "由左到右：": "左から右へ：",
      "身隨觀": "身随観",
      "受隨觀": "受随観",
      "心隨觀": "心随観",
      "法隨觀": "法随観",
      "知息長": "長い息を知る",
      "知息短": "短い息を知る",
      "覺一切身": "すべての身を感じる",
      "身行息": "身行を静める",
      "覺知喜": "喜を感じる",
      "覺知樂": "楽を感じる",
      "覺知心行": "心行を感じる",
      "心行息": "心行を静める",
      "覺知心": "心を感じる",
      "令心喜": "心を喜ばせる",
      "覺知心悅": "心を喜ばせる",
      "令心攝": "心を収める",
      "覺知心定": "心を定める",
      "令心解脫": "心を解き放つ",
      "覺知心解脫": "心を解き放つ",
      "觀無常": "無常を観る",
      "觀察無常": "無常を観る",
      "觀斷": "断を観る",
      "觀察斷": "断を観る",
      "觀無欲": "無欲を観る",
      "觀察無欲": "無欲を観る",
      "觀滅": "滅を観る",
      "觀察滅": "滅を観る",
      "先止後觀": "先に止、後に観",
      "先觀後止": "先に観、後に止",
      "掉亂後止": "乱れた後に止",
      "止觀並行": "止と観をともに",
      "止": "止",
      "觀": "観",
      "止觀": "止観",
      "論師實修手記": "論師の実践手帖",
      "穩固坐姿": "安定した坐り方",
      "中軸對齊": "体の軸を整える",
      "微調五官": "顔まわりを整える",
      "徐徐而轉": "ゆるやかに巡る",
      "眼微開": "目は少し開ける",
      "齒唇自然合": "歯と唇は自然に",
      "舌抵上顎": "舌を上あごに",
      "數息": "数息",
      "隨息": "随息",
      "數數降噪": "数えて静める",
      "跟隨呼吸": "呼吸に添う",
      "正念就緒": "正念の準備が整う",
      "① 生欲\n點燃內心的火花": "① 生欲\n心の火花をともす",
      "② 方便\n尋找智慧的工具": "② 方便\n智慧の道具を探す",
      "③ 精勤\n滴下汗水的\n主動投入": "③ 精勤\n汗を流して\n自ら取り組む",
      "④ 心攝受\n收攝身心的\n全然安住": "④ 心摂受\n身と心を収め\nすっかり落ち着く",
      "我一定要\n讓這裡\n變得清淨！": "ここを\nきっと\n清らかにするぞ！",
      "啊！\n原來可以\n這樣做！": "あっ！\nこうすれば\nいいんだ！",
      "方便實修": "方便の実践",
      "四念處": "四念処",
      "不淨觀": "不浄観",
      "觀息觀": "呼吸を観る",
      "八正道": "八正道",
      "① 存續／安住": "① 存続／安住",
      "② 不消失／不忘失": "② 消えない／忘れない",
      "③ 增加": "③ 増大",
      "④ 擴大／廣大": "④ 広がる／広大",
      "⑤ 修習": "⑤ 修習",
      "⑥ 圓滿": "⑥ 円満",
      "安那（Āna）：入息": "安那（Āna）：吸う息",
      "般那（Apāna）：出息": "般那（Apāna）：吐く息",
      "1 持戒無悔": "1 戒を守り、後悔しない",
      "2 少欲少務": "2 欲と用事を少なく",
      "3 飲食知量": "3 食事を適量に",
      "4 警策清醒": "4 目を覚まして",
      "5 空閑寂靜": "5 静かな場所へ",
      "止（Samatha）": "止（Samatha）",
      "觀（Vipassana）": "観（Vipassana）",
      "掉亂心": "乱れる心",
      "（Samatha）": "（Samatha）",
      "（Vipassana）": "（Vipassana）",
      "數息：數數降噪": "数息：数えて雑念を静める",
      "隨息：跟隨呼吸": "随息：呼吸に添う",
      "止：正念就緒": "止：正念の準備が整う",
      "1": "1",
      "2": "2",
      "3": "3",
      "4": "4",
      "5": "5",
      "6": "6",
      "7": "7",
      "8": "8",
      "9": "9",
      "10": "10",
      "安那般那・入息與出息": "安那般那：吸う息、吐く息",
      "在修行的路上，我們都渴望讓心獲得真正的平靜，": "修行の道で、私たちはみな、心に本当の静けさを得たいと願っています。",
      "甚至開啟心靈深處那股不可思議的專注力量。": "さらには、心の奥にある、思いもよらない集中の力を開きたいとも願います。",
      "佛陀指導了一個人人都能就地發動禪定的方式，叫做「安那般那」。": "仏陀は、誰でもその場で禅定を育める方法を教えてくださいました。それが「安那般那」です。",
      "這個名字聽起來很神秘，": "この名前は、少し神秘的に聞こえるかもしれません。",
      "但從古印度梵語的語言學來說明，它其實非常平易近人：": "でも、古代インドのサンスクリット語から言葉の意味をたどると、とても身近なものなのです。",
      "「安那」指的是吸氣，「般那」則是呼氣。": "「安那」は息を吸うこと、「般那」は息を吐くこと。",
      "也就是透過我們每一個當下的呼吸，來培育清明覺照的正念。": "今この瞬間の一息一息を通して、澄んだ気づきである正念を育むのです。",
      "禪定準備・輕裝檢查清單": "瞑想の準備：身軽になるチェックリスト",
      "在開始前，佛陀叮嚀我們先幫身心完成一張「輕裝檢查清單」。": "始める前に、心と体の「身軽になるためのチェックリスト」を整えましょう、と仏陀は教えてくださいます。",
      "第一，安住在淨戒中，像小貓小心翼翼不踩傷花朵，避免產生悔恨的心。": "第一に、清らかな戒に落ち着くこと。花を踏まないよう気を配る小猫のように、後悔を生まないようにします。",
      "第二，給生活減重，暫時卸下沉重的心理行李與繁雜事務；": "第二に、暮らしを身軽にすること。重い心の荷物や、込み入った用事を、しばらく下ろしましょう。",
      "第三，讓身體剛剛好的舒服，飲食適量，不昏沉也不飢餓。": "第三に、体をちょうどよく快適にすること。食事は適量にして、眠気にも空腹にも偏らないようにします。",
      "第四，用清涼的露水拍拍臉，喚醒沉睡懈怠的心。": "第四に、ひんやりした露で顔を軽くたたき、眠く怠けがちな心を目覚めさせること。",
      "第五，選擇安靜不被打擾的環境。": "第五に、静かで邪魔されない場所を選ぶことです。",
      "遠離五蓋": "五蓋から離れる",
      "當這一切準備就緒，": "これらの準備が整うと、",
      "我們可以遠離貪欲、瞋恚、昏沉睡眠、掉舉追悔，以及疑惑的五蓋煩惱。": "貪欲、瞋恚、昏沈と眠気、掉挙と後悔、そして疑いという、五蓋の煩悩から離れていけます。",
      "接著讓我們跟著小貓一起正念專注，學習「安那般那」呼吸法。": "さあ、小猫と一緒に、正念をもって心を向け、「安那般那」の呼吸の学びを始めましょう。",
      "十六勝行・身隨觀": "十六の実践：身随観",
      "首先，是帶領我們安頓身體的「身隨觀」：": "最初は、体を落ち着かせる「身随観」です。",
      "第一【知息長】：當你吸氣長、呼氣長的時候，不要去控制它。": "第一は【息が長いと知る】。長く吸い、長く吐いているとき、それを操ろうとはしません。",
      "只是單純地知道：「現在的呼吸正長長地進出。」": "ただ、「今、息は長く出入りしている」と知るのです。",
      "第二【知息短】：當吸氣短、呼氣短的時候，": "第二は【息が短いと知る】。短く吸い、短く吐いているときも、",
      "也只是清明地看著它：「此時的呼吸正短暫而細微。」": "「今の息は短く、かすかだ」と、澄んだ気づきで見守ります。",
      "第三【覺一切身】：接著，不要只盯著鼻頭呼吸。": "第三は【すべての身を感じ取る】。ここでは、鼻先の呼吸だけを見つめ続けるのではありません。",
      "把你的覺察力像毛毯一樣鋪開，感受全身上下隨著呼吸產生的微細波動。": "毛布を広げるように気づきを広げ、呼吸とともに体じゅうに生じる、かすかな動きを感じます。",
      "第四【身行息】：": "第四は【身行を静める】。",
      "當全身上下都沉浸在呼吸中，緊繃的肌肉放鬆了，狂奔的雜念也踩了煞車。": "体全体が呼吸に包まれると、こわばった筋肉がほぐれ、駆け回る雑念にもブレーキがかかります。",
      "身體和呼吸，在這一刻達到了前所未有的極致平靜。": "体と呼吸は、この瞬間、これまでにないほど深く静まります。",
      "此時的我們，正以熱心、正知與正念，調伏世間的貪婪與憂愁。": "そのとき私たちは、熱意、正知、正念をもって、世間の貪りと憂いを調えています。",
      "十六勝行・受隨觀": "十六の実践：受随観",
      "當身體完全平靜下來後，心靈的感官開始變得敏銳。": "体がすっかり静まると、心の感覚が少しずつ繊細になります。",
      "接下來，我們進入調和情緒與感受的「受隨觀」：": "次は、感情と感受を調える「受随観」に入ります。",
      "第一【覺知喜】：": "第一は【喜を感じ取る】。",
      "隨著呼吸越來越清涼，內心會自然湧現出一股如泉水般的喜悅。": "呼吸がいっそう涼やかになるにつれ、心から泉のような喜びが自然に湧いてきます。",
      "此時，清楚地覺察這份愉悅，不抗拒，也不貪戀。": "そのうれしさをはっきりと感じ、拒まず、貪りもしません。",
      "第二【覺知樂】：": "第二は【楽を感じ取る】。",
      "漸漸地，雀躍的喜悅沉澱下來，化作一種深深的、溫暖的舒適與滿足。": "やがて、弾む喜びが落ち着き、深く温かな心地よさと満足へと変わります。",
      "這是一種被全然療癒的「樂」，全身上下都像包在溫柔的光芒裡。": "それは、すっかり癒やされたような「楽」。体じゅうが、やさしい光に包まれたようです。",
      "第三【覺知心行】：": "第三は【心行を感じ取る】。",
      "這時候，佛陀提醒我們去觀察：這些美好的感受，會如何引發心靈的波動？": "ここで仏陀は、こうした心地よい感受が、心にどんな動きを起こすか観察するよう、教えてくださいます。",
      "感受會帶來想法，想法會帶來情緒。": "感受が思いを生み、思いが感情を生みます。",
      "看著內心像水面一樣泛起微細的漣漪，只是看著，不被它帶走。": "水面のような心に、かすかな波紋が広がるのを、ただ見つめ、流されないでいます。",
      "第四【心行息】：當你只是純粹地陪伴，不對這些情緒編織更多的故事，": "第四は【心行を静める】。ただ寄り添い、感情にさらに物語を編み足さずにいると、",
      "心靈的漣漪自然會漸漸擴散、平息。": "心の波紋は、おのずと広がり、静まっていきます。",
      "最終，心平靜得像一面沒有波紋的鏡子，倒映著絕對的寧靜。": "やがて、心は波一つない鏡のように静まり、深い静けさを映します。",
      "看清了情緒與感受的起伏，就這樣安住在諸受之中，調伏世間的貪婪與憂愁。": "感情と感受の移り変わりをはっきり見て、感受の中にこのように落ち着き、世間の貪りと憂いを調えます。",
      "十六勝行・心隨觀": "十六の実践：心随観",
      "身體放鬆了，情緒平息了，現在我們要來面對修行的總指揮官：我們的心。": "体がほぐれ、感情も静まりました。今度は、修行の総指揮官、私たちの心に向き合います。",
      "接下來，進入觀照與引導心靈的「心隨觀」：": "心を観察し、導く「心随観」に入ります。",
      "第一【覺知心】：靜靜地轉過身來，看看你現在的心。它是清澈明亮的？": "第一は【心を感じ取る】。静かに振り返り、今の心を見てください。澄んで、明るいでしょうか。",
      "還是有點放逸、或是有些昏沉？如實地看著它此刻的模樣。": "それとも、少し散漫だったり、眠く沈んでいたりしますか。今の姿を、そのまま見つめます。",
      "第二【令心喜】：如果發現心變得有點沉悶、提不起勁，": "第二は【心を喜ばせる】。心が少し沈み、元気が出ないと気づいたら、",
      "在心底點亮一盞快樂的燈，讓心重新歡喜跳躍起來。": "心の奥に喜びの灯をともし、心をもう一度、明るく弾ませます。",
      "第三【令心攝】：當心充滿了活力，我們要把它散落四處的注意力回收。": "第三は【心を収める】。心に活力が満ちたら、あちこちに散らばった注意を集めます。",
      "讓心安定，不再動搖。": "心を落ち着かせ、揺れ動かないようにします。",
      "第四【令心解脫】：最後，連這份「專注的力氣」也輕輕放下。": "第四は【心を解き放つ】。最後には、「集中しようとする力」さえ、そっと手放します。",
      "解開所有隱形的束縛與執著，讓心徹底解放，": "見えない束縛や執着をほどき、心をすっかり自由にすると、",
      "如同飛向無邊星空的小鳥，體驗到前所未有的自由與廣闊。": "果てのない星空へ飛ぶ小鳥のように、これまでにない自由と広がりを味わいます。",
      "佛陀說，只有正念清明的人，才能成功觀照心靈。": "仏陀は、正念の明らかな人こそ、心をきちんと観察できる、と説かれました。",
      "此時，這顆不忘失、正知的心，已經牢牢調伏了世間的貪婪與憂愁。": "そのとき、気づきを忘れず正知をもつ心は、世間の貪りと憂いをしっかり調えています。",
      "十六勝行・法隨觀": "十六の実践：法随観",
      "最後，小貓帶著那顆清澈與自由的心，走向徹底開悟的「法隨觀」：": "最後に、小猫は澄んだ自由な心を携え、徹底した目覚めへ向かう「法随観」へ進みます。",
      "第一【觀無常】：": "第一は【無常を観る】。",
      "看著呼吸的生起與滅去，小貓發現，這世間沒有任何事物是永恆不變的。": "呼吸が生じ、消えていくのを見て、小猫は、この世には永遠に変わらないものなどないと気づきます。",
      "不論是快樂、痛苦、還是念頭，都像風中的落葉與繁花，來了，又走了。": "喜びも、苦しみも、思いも、風に舞う落ち葉や花のように、現れては去っていきます。",
      "第二【觀斷】：": "第二は【断を観る】。",
      "既然一切都在無常改變，原本緊緊抓在手裡的執著，就顯得如此虛幻。": "すべてが無常に変わるなら、ぎゅっと握りしめていた執着も、なんとはかないものでしょう。",
      "小貓輕輕鬆開了手，那些綁住心靈的隱形鎖鏈寸寸「斷」裂，化作微塵。": "小猫がそっと手を開くと、心を縛っていた見えない鎖が次々に「断」たれ、細かな塵へと変わります。",
      "第三【觀無欲】：當執著斷開了，": "第三は【無欲を観る】。執着が断たれると、",
      "內心那些因為對外境執著而升起的焦慮與貪婪，也徹底失去了燃料。": "外のものに執着することで生まれていた不安や貪りも、すっかり燃料を失います。",
      "心靈的火焰冷卻下來，進入了沒有渴望、沒有負擔的「無欲」狀態。": "心の炎は冷め、渇望も重荷もない、「無欲」の状態に入ります。",
      "第四【觀滅】：最後，連最微細的煩惱也完全「滅」去，消散在虛空中。": "第四は【滅を観る】。最後には、もっともかすかな煩悩もすっかり「滅」し、空へ消えていきます。",
      "痛苦止息了，心靈迎來了前所未有、極度清涼的寂靜。": "苦しみが止み、心に、これまでにない、ひんやりと澄みきった静けさが訪れます。",
      "當我們以智慧看見世間的貪婪與憂愁被徹底捨斷，": "智慧によって、世間の貪りと憂いがすっかり捨てられたと見るとき、",
      "小貓就成了一個最安穩的善旁觀者。": "小猫は、もっとも安らかな、よく見守る者になります。",
      "十六個階梯走完，四念處也在此刻，不可思議地圓滿了。": "十六の階段を歩み終えると、この瞬間、四念処も不思議なほど豊かに完成します。",
      "止觀雙修・四種方式": "止と観：四つの道",
      "這就是佛陀所傳授的止觀雙修。": "これが、仏陀の伝えてくださった、止と観をともに修める道です。",
      "透過呼吸，我們讓身體止息下來，培育了「止」的定力；": "呼吸を通して体を静め、「止」の定の力を育て、",
      "又在呼吸的生滅中看清無常，開啟了「觀」的智慧。": "呼吸の生滅の中に無常を見て、「観」の智慧を開くのです。",
      "「止觀」兩位使者齊心協力，終於把我們的心，穩穩地送到解脫的彼岸。": "「止」と「観」という二人の使者が力を合わせ、ついに私たちの心を、解脱の彼岸へ確かに届けます。",
      "另外佛陀的弟子阿難也說明了，每個人的特質不同，適合的修行風格也完全不同。": "また、仏陀の弟子アーナンダは、人それぞれ性質が異なり、ふさわしい修行の進め方も異なる、と説明しました。",
      "【先止後觀】的修行人：": "【先に止、後に観】の修行者は、",
      "你喜歡先把船錨定好，先透過方法讓心完全安定（止），": "まず船の錨を下ろすように、方法を用いて心を十分に落ち着かせることを好みます。これが止です。",
      "當心變得像止水一樣平靜時，再睜開智慧的眼去剖析世間的實相（觀）。": "心が静かな水のように澄んだら、智慧の眼を開き、世間の真実のあり方をよく調べます。これが観です。",
      "【先觀後止】的修行人：": "【先に観、後に止】の修行者は、",
      "你是理性思考者，喜歡先在生活中思維佛法、選擇與思量真理（觀），": "理性的に考えることを好み、まず暮らしの中で仏法を思い、真理を選び、吟味します。これが観です。",
      "當大腦想通了、看透了，浮躁的心自然而然就會安頓沉澱下來（止）。": "理解が深まり、見通せるようになると、そわそわしていた心も自然に落ち着いていきます。これが止です。",
      "【掉亂後止】的修行人：如果思緒被焦慮與雜念的大風吹得東倒西歪，": "【乱れた後に止】の修行者は、不安や雑念の強い風に、思いをあちこちへ吹き飛ばされることがあります。",
      "別氣餒，佛陀說，這時我們要先用特殊的技巧，調伏這顆狂奔的心。": "でも、気を落とさないで。仏陀は、そのときこそ、特別な工夫で駆け回る心を調えるよう、教えてくださいます。",
      "【止觀並行】的修行人：": "【止と観をともに進める】修行者は、",
      "你的定力與智慧像雙手一樣，齊頭並進、和合俱行，在呼吸間同步成長。": "両手のように、定と智慧を並んで働かせます。二つは一つになり、呼吸とともに育っていきます。",
      "論師實修手記・轉場": "論師の実践手帖へ",
      "但是，現代人的大腦真的太疲憊、太散亂了。": "とはいえ、現代を生きる私たちの頭は、本当に疲れ、散らばっています。",
      "我們常常才剛坐下一分鐘，內心就變成了這片森林裡橫衝直撞的獼猴。": "坐ってまだ一分もたたないうちに、心が、この森を駆け回る猿になってしまうことも、よくあります。",
      "一下子想著等一下要吃什麼，一下子焦慮著未來的難題。": "次に何を食べようかと考えたかと思うと、今度は、先々の難題が心配になります。",
      "就在小貓感到挫折的時候，天空突然亮起了一道溫暖的光，": "小猫がくじけそうになった、そのとき、空に温かな光が差しました。",
      "一本凝聚了後世無數禪師智慧的《論師實修手記》來到了你身邊。": "後の時代の、数えきれない禅の師たちの智慧を集めた『論師の実践手帖』が、あなたのそばにやってきたのです。",
      "這雖然不是阿含經中佛陀的原話，卻是流傳千年的超實用輔助。": "阿含経の中の仏陀の言葉そのものではありませんが、千年にわたって伝わる、とても役立つ補助なのです。",
      "論師調身・四格姿勢": "体を調える：四つのコマ",
      "首先該如何調整我們的身體呢？": "まず、体をどのように調えればよいのでしょう。",
      "論師實修補充": "後世の論師による実践の補助",
      "蓮華戒大師在《修次中編》、《下編》，列出了一套物理調身指引。": "蓮華戒大師は『修習次第』の中篇と後篇で、体を調えるための手順を示しました。",
      "第一【穩固坐姿】，雙腳：選擇單盤或雙盤。": "第一は【安定した坐り方】。脚は、半跏趺坐か結跏趺坐を選びます。",
      "至於雙手，不用死板限制，只要交疊放鬆在膝上或腹前即可。": "手は、形に厳しくこだわらなくてかまいません。膝の上やお腹の前で、重ねてゆったり置きます。",
      "第二【中軸對齊】，身體：讓脊椎自然豎直，不要後仰也不要前屈；": "第二は【体の軸を整える】。背骨を自然に起こし、後ろへのけぞらず、前に曲がりすぎないようにします。",
      "肩膀：保持平齊放鬆。": "肩は、左右をそろえて、力を抜きます。",
      "頭部：不要偏斜。讓鼻子與肚臍，正直地對齊在同一條垂直線上。": "頭は、傾けません。鼻とへそが、一つの垂直な線上にそろうようにします。",
      "第三【微調五官】，": "第三は【顔まわりを整える】。",
      "雙眼：把眼皮輕輕垂下，微張三分、垂注鼻端，": "まぶたをそっと下ろし、目は少しだけ開け、鼻先へ視線を落とします。",
      "眼睛微張能讓我們不昏沉、意識專注在出入息的鼻端；": "少し目を開けることで眠気を防ぎ、息が出入りする鼻先に、意識を向けられます。",
      "牙齒嘴唇：自然閉合。舌尖：輕輕頂住上排牙齒內側的齒齦。": "歯と唇は、自然に閉じます。舌先は、上の歯の内側の歯茎に、そっと添えます。",
      "第四【徐徐而轉】，當硬體對齊後，大師叮嚀：": "第四は【ゆるやかに巡らせる】。体の仕組みが整ったら、大師はこう勧めます。",
      "讓入息與出息維持在沒有聲音、不再粗猛急促的狀態。": "吸う息も吐く息も、音を立てず、荒々しく急にならないようにします。",
      "在全然放鬆中，呼吸開始全無功用地、徐徐而轉。": "すっかり力が抜けると、呼吸は、ことさら力を加えなくても、ゆっくりと巡り始めます。",
      "論師調心・數息隨息止與收尾": "心を調える：数息・随息・止",
      "身體調整好了，再來如何調心呢？首先是【數息：數數降噪】：": "体が整ったら、心をどう調えましょう。まずは【数息――数えて雑音を静める】です。",
      "當心太亂、抓不準呼吸時，就給大腦一份單純的工作。": "心が乱れすぎて、息を捉えられないときは、頭に一つだけ、簡単な仕事を渡しましょう。",
      "吸氣、呼氣，在心裡默數「一、二、三」……一路數到「十」。": "吸って、吐いて、心の中で「一、二、三」……と、十まで数えます。",
      "用數字當韁繩，把心神收回來。": "数を手綱にして、心を今ここへ引き戻すのです。",
      "再來是【隨息：跟隨呼吸】：": "次は【随息――呼吸についていく】です。",
      "當心念逐漸安定，我們就可以鬆開手、不再數數了。": "心が少しずつ落ち着いたら、手を緩め、もう数えなくてもよいのです。",
      "心念只是純粹地「跟隨」著呼吸在鼻頭的微細進出。": "鼻先でかすかに出入りする息に、ただ心を添え、「ついていき」ます。",
      "最後是【止：正念就緒】：當你只是純粹地陪伴呼吸，": "最後は【止――正念の準備が整う】。ただ、息に寄り添っていると、",
      "心靈的波浪終於完全停「止」，穩穩地錨定在當下。": "心の波がようやくすっかり「止」まり、今ここに、確かに錨を下ろします。",
      "身體正直了，心也安靜了。現在，硬體與軟體都已完美就緒。": "体がまっすぐになり、心も静まりました。体という仕組みも、心という働きも、いま、十分に整いました。",
      "我們就可以正式接回佛陀親傳的十六勝行大道，": "ここから、仏陀の直接伝えてくださった、十六のすぐれた実践の道へ戻り、",
      "重新去如實體驗那第一步：吸氣長時，知吸氣長……": "第一歩を、もう一度、そのままに味わってみましょう。長く吸うとき、長く吸っていると知る……。",
      "片尾修行總覽": "瞑想の準備、五蓋、調身、調心、十六の実践のまとめ",
      "安那（Āna）：入息；般那（Apāna）：出息。兩個標題已烘焙於原圖，不另加。": "吸う息と吐く息に気づく小猫",
      "1 持戒無悔；2 少欲少務；3 飲食知量；4 警策清醒；5 空閑寂靜。五塊木牌已有文字。": "戒・身軽さ・適量の食事・目覚め・静かな場所を示す五つの準備",
      "無中文名稱，五個名稱須新增，見下表。": "小猫を囲む、貪欲・瞋恚・昏沈・掉挙と後悔・疑いの五つの障害",
      "知息長、知息短、覺一切身、身行息，四格直書已存在。": "長い息、短い息、全身を感じること、身行を静めることを示す四コマ",
      "覺知喜、覺知樂、覺知心行、心行息，四格直書已存在。": "喜、楽、心行を感じ、心行を静める四コマ",
      "覺知心、令心喜、令心攝、令心解脫，四格直書已存在。": "心を知り、喜ばせ、収め、解き放つ四コマ",
      "觀無常、觀斷、觀無欲、觀滅，四格直書已存在。": "無常、断、無欲、滅を観る四コマ",
      "先止後觀、先觀後止、掉亂後止、止觀並行；止（Samatha）、觀（Vipassana）、掉亂心及箭頭均已存在。": "先に止、先に観、乱れを静める、止観をともに進める四つの道",
      "卷軸上的「論師實修手記」已存在。": "散らばる猿のような心と、光の中から現れる実践手帖",
      "穩固坐姿、中軸對齊、微調五官、徐徐而轉，四個標題已存在；第三格下緣三個小圖的說明文字尚未存在。": "坐り方、体の軸、顔まわり、自然な呼吸を示す四コマ",
      "數息：數數降噪；隨息：跟隨呼吸；止：正念就緒；1–10數字皆已存在。": "数息、随息、止を示す三コマ"
    },
    "rubyLabels": {
      "四正勤": "<ruby>四正勤<rt>ししょうごん</rt></ruby>",
      "精進之帆": "<ruby>精進<rt>しょうじん</rt></ruby>の<ruby>帆<rt>ほ</rt></ruby>",
      "戒": "<ruby>戒<rt>かい</rt></ruby>",
      "依戒為地": "<ruby>戒<rt>かい</rt></ruby>を<ruby>大地<rt>だいち</rt></ruby>に",
      "已生惡令滅": "<ruby>生じた<rt>しょうじた</rt></ruby><ruby>悪<rt>あく</rt></ruby>を<ruby>断つ<rt>たつ</rt></ruby>",
      "未生惡令不起": "まだない<ruby>悪<rt>あく</rt></ruby>を<ruby>防ぐ<rt>ふせぐ</rt></ruby>",
      "未生善令起": "まだない<ruby>善<rt>ぜん</rt></ruby>を<ruby>生む<rt>うむ</rt></ruby>",
      "未生善令生起": "まだない<ruby>善<rt>ぜん</rt></ruby>を<ruby>生む<rt>うむ</rt></ruby>",
      "已生善令增長": "<ruby>生じた<rt>しょうじた</rt></ruby><ruby>善<rt>ぜん</rt></ruby>を<ruby>育てる<rt>そだてる</rt></ruby>",
      "生欲": "<ruby>生欲<rt>しょうよく</rt></ruby>",
      "方便": "<ruby>方便<rt>ほうべん</rt></ruby>",
      "精勤": "<ruby>精勤<rt>せいきん</rt></ruby>",
      "心攝受": "<ruby>心摂受<rt>しんしょうじゅ</rt></ruby>",
      "眼": "<ruby>眼<rt>げん</rt></ruby>",
      "耳": "<ruby>耳<rt>に</rt></ruby>",
      "鼻": "<ruby>鼻<rt>び</rt></ruby>",
      "舌": "<ruby>舌<rt>ぜつ</rt></ruby>",
      "身": "<ruby>身<rt>しん</rt></ruby>",
      "意": "<ruby>意<rt>い</rt></ruby>",
      "存續": "<ruby>存続<rt>そんぞく</rt></ruby>",
      "安住": "<ruby>安住<rt>あんじゅう</rt></ruby>",
      "不消失": "<ruby>消えない<rt>きえない</rt></ruby>",
      "不忘失": "<ruby>忘れない<rt>わすれない</rt></ruby>",
      "增加": "<ruby>増大<rt>ぞうだい</rt></ruby>",
      "擴大": "<ruby>広大<rt>こうだい</rt></ruby>",
      "廣大": "<ruby>広大<rt>こうだい</rt></ruby>",
      "修習": "<ruby>修習<rt>しゅじゅう</rt></ruby>",
      "圓滿": "<ruby>円満<rt>えんまん</rt></ruby>",
      "存續／安住": "<ruby>存続<rt>そんぞく</rt></ruby>／<ruby>安住<rt>あんじゅう</rt></ruby>",
      "不消失／不忘失": "<ruby>消えない<rt>きえない</rt></ruby>／<ruby>忘れない<rt>わすれない</rt></ruby>",
      "擴大／廣大": "<ruby>広がる<rt>ひろがる</rt></ruby>／<ruby>広大<rt>こうだい</rt></ruby>",
      "五蓋": "<ruby>五蓋<rt>ごがい</rt></ruby>",
      "善法": "<ruby>善<rt>ぜん</rt></ruby>の法",
      "惡法": "<ruby>悪<rt>あく</rt></ruby>の法",
      "自知之明": "<ruby>自分<rt>じぶん</rt></ruby>をよく<ruby>知る<rt>しる</rt></ruby>",
      "中道精進": "<ruby>中道<rt>ちゅうどう</rt></ruby>の<ruby>精進<rt>しょうじん</rt></ruby>",
      "太緊": "<ruby>張り<rt>はり</rt></ruby>すぎ",
      "太鬆": "<ruby>緩み<rt>ゆるみ</rt></ruby>すぎ",
      "不緊不鬆": "きつすぎず、<ruby>緩すぎず<rt>ゆるすぎず</rt></ruby>",
      "涅槃": "<ruby>涅槃<rt>ねはん</rt></ruby>",
      "彼岸": "<ruby>彼岸<rt>ひがん</rt></ruby>",
      "已生惡法，願它止息。\n未生惡法，願它不生。\n未生善法，願它生起。\n已生善法，願它增長。": "<ruby>生じた<rt>しょうじた</rt></ruby><ruby>悪<rt>あく</rt></ruby>が、静まりますように。<br>まだない<ruby>悪<rt>あく</rt></ruby>が、生じませんように。<br>まだない<ruby>善<rt>ぜん</rt></ruby>が、生まれますように。<br><ruby>生じた<rt>しょうじた</rt></ruby><ruby>善<rt>ぜん</rt></ruby>が、育ちますように。",
      "安那": "<ruby>安那<rt>あんな</rt></ruby>",
      "般那": "<ruby>般那<rt>はんな</rt></ruby>",
      "入息": "<ruby>入息<rt>にっそく</rt></ruby>",
      "出息": "<ruby>出息<rt>しゅっそく</rt></ruby>",
      "吸氣": "吸う<ruby>息<rt>いき</rt></ruby>",
      "呼氣": "吐く<ruby>息<rt>いき</rt></ruby>",
      "持戒無悔": "<ruby>戒<rt>かい</rt></ruby>を<ruby>守り<rt>まもり</rt></ruby>、<ruby>後悔<rt>こうかい</rt></ruby>しない",
      "少欲少務": "<ruby>欲<rt>よく</rt></ruby>と<ruby>用事<rt>ようじ</rt></ruby>を<ruby>少なく<rt>すくなく</rt></ruby>",
      "飲食知量": "<ruby>食事<rt>しょくじ</rt></ruby>を<ruby>適量<rt>てきりょう</rt></ruby>に",
      "警策清醒": "<ruby>目<rt>め</rt></ruby>を<ruby>覚まして<rt>さまして</rt></ruby>",
      "空閑寂靜": "<ruby>静かな<rt>しずかな</rt></ruby><ruby>場所<rt>ばしょ</rt></ruby>へ",
      "貪欲": "<ruby>貪欲<rt>とんよく</rt></ruby>",
      "瞋恚": "<ruby>瞋恚<rt>しんに</rt></ruby>",
      "惛沉": "<ruby>昏沈<rt>こんじん</rt></ruby>",
      "昏沉": "<ruby>昏沈<rt>こんじん</rt></ruby>",
      "掉悔": "<ruby>掉挙<rt>じょうこ</rt></ruby>・<ruby>後悔<rt>こうかい</rt></ruby>",
      "疑": "<ruby>疑い<rt>うたがい</rt></ruby>",
      "十六勝行：身隨觀": "十六の<ruby>実践<rt>じっせん</rt></ruby>：<ruby>身随観<rt>しんずいかん</rt></ruby>",
      "十六勝行：受隨觀": "十六の<ruby>実践<rt>じっせん</rt></ruby>：<ruby>受随観<rt>じゅずいかん</rt></ruby>",
      "十六勝行：心隨觀": "十六の<ruby>実践<rt>じっせん</rt></ruby>：<ruby>心随観<rt>しんずいかん</rt></ruby>",
      "十六勝行：法隨觀": "十六の<ruby>実践<rt>じっせん</rt></ruby>：<ruby>法随観<rt>ほうずいかん</rt></ruby>",
      "十六勝行對照": "十六の<ruby>実践<rt>じっせん</rt></ruby>・<ruby>対照表<rt>たいしょうひょう</rt></ruby>",
      "閱讀說明": "<ruby>読む<rt>よむ</rt></ruby>にあたって",
      "由左到右：": "<ruby>左<rt>ひだり</rt></ruby>から<ruby>右<rt>みぎ</rt></ruby>へ：",
      "身隨觀": "<ruby>身随観<rt>しんずいかん</rt></ruby>",
      "受隨觀": "<ruby>受随観<rt>じゅずいかん</rt></ruby>",
      "心隨觀": "<ruby>心随観<rt>しんずいかん</rt></ruby>",
      "法隨觀": "<ruby>法随観<rt>ほうずいかん</rt></ruby>",
      "知息長": "<ruby>長い<rt>ながい</rt></ruby><ruby>息<rt>いき</rt></ruby>を<ruby>知る<rt>しる</rt></ruby>",
      "知息短": "<ruby>短い<rt>みじかい</rt></ruby><ruby>息<rt>いき</rt></ruby>を<ruby>知る<rt>しる</rt></ruby>",
      "覺一切身": "すべての<ruby>身<rt>しん</rt></ruby>を<ruby>感じる<rt>かんじる</rt></ruby>",
      "身行息": "<ruby>身行<rt>しんぎょう</rt></ruby>を<ruby>静める<rt>しずめる</rt></ruby>",
      "覺知喜": "<ruby>喜<rt>き</rt></ruby>を<ruby>感じる<rt>かんじる</rt></ruby>",
      "覺知樂": "<ruby>楽<rt>らく</rt></ruby>を<ruby>感じる<rt>かんじる</rt></ruby>",
      "覺知心行": "<ruby>心行<rt>しんぎょう</rt></ruby>を<ruby>感じる<rt>かんじる</rt></ruby>",
      "心行息": "<ruby>心行<rt>しんぎょう</rt></ruby>を<ruby>静める<rt>しずめる</rt></ruby>",
      "覺知心": "<ruby>心<rt>こころ</rt></ruby>を<ruby>感じる<rt>かんじる</rt></ruby>",
      "令心喜": "<ruby>心<rt>こころ</rt></ruby>を<ruby>喜ばせる<rt>よろこばせる</rt></ruby>",
      "覺知心悅": "<ruby>心<rt>こころ</rt></ruby>を<ruby>喜ばせる<rt>よろこばせる</rt></ruby>",
      "令心攝": "<ruby>心<rt>こころ</rt></ruby>を<ruby>収める<rt>おさめる</rt></ruby>",
      "覺知心定": "<ruby>心<rt>こころ</rt></ruby>を<ruby>定める<rt>さだめる</rt></ruby>",
      "令心解脫": "<ruby>心<rt>こころ</rt></ruby>を<ruby>解き放つ<rt>ときはなつ</rt></ruby>",
      "覺知心解脫": "<ruby>心<rt>こころ</rt></ruby>を<ruby>解き放つ<rt>ときはなつ</rt></ruby>",
      "觀無常": "<ruby>無常<rt>むじょう</rt></ruby>を<ruby>観る<rt>みる</rt></ruby>",
      "觀察無常": "<ruby>無常<rt>むじょう</rt></ruby>を<ruby>観る<rt>みる</rt></ruby>",
      "觀斷": "<ruby>断<rt>だん</rt></ruby>を<ruby>観る<rt>みる</rt></ruby>",
      "觀察斷": "<ruby>断<rt>だん</rt></ruby>を<ruby>観る<rt>みる</rt></ruby>",
      "觀無欲": "<ruby>無欲<rt>むよく</rt></ruby>を<ruby>観る<rt>みる</rt></ruby>",
      "觀察無欲": "<ruby>無欲<rt>むよく</rt></ruby>を<ruby>観る<rt>みる</rt></ruby>",
      "觀滅": "<ruby>滅<rt>めつ</rt></ruby>を<ruby>観る<rt>みる</rt></ruby>",
      "觀察滅": "<ruby>滅<rt>めつ</rt></ruby>を<ruby>観る<rt>みる</rt></ruby>",
      "先止後觀": "先に<ruby>止<rt>し</rt></ruby>、後に<ruby>観<rt>かん</rt></ruby>",
      "先觀後止": "先に<ruby>観<rt>かん</rt></ruby>、後に<ruby>止<rt>し</rt></ruby>",
      "掉亂後止": "乱れた後に<ruby>止<rt>し</rt></ruby>",
      "止觀並行": "<ruby>止<rt>し</rt></ruby>と<ruby>観<rt>かん</rt></ruby>をともに",
      "止": "<ruby>止<rt>し</rt></ruby>",
      "觀": "<ruby>観<rt>かん</rt></ruby>",
      "止觀": "<ruby>止観<rt>しかん</rt></ruby>",
      "論師實修手記": "<ruby>論師<rt>ろんし</rt></ruby>の<ruby>実践<rt>じっせん</rt></ruby><ruby>手帖<rt>てちょう</rt></ruby>",
      "穩固坐姿": "<ruby>安定<rt>あんてい</rt></ruby>した<ruby>坐り方<rt>すわりかた</rt></ruby>",
      "中軸對齊": "<ruby>体<rt>からだ</rt></ruby>の<ruby>軸<rt>じく</rt></ruby>を<ruby>整える<rt>ととのえる</rt></ruby>",
      "微調五官": "<ruby>顔<rt>かお</rt></ruby>まわりを<ruby>整える<rt>ととのえる</rt></ruby>",
      "徐徐而轉": "ゆるやかに<ruby>巡る<rt>めぐる</rt></ruby>",
      "眼微開": "<ruby>目<rt>め</rt></ruby>は少し開ける",
      "齒唇自然合": "<ruby>歯<rt>は</rt></ruby>と<ruby>唇<rt>くちびる</rt></ruby>は<ruby>自然<rt>しぜん</rt></ruby>に",
      "舌抵上顎": "<ruby>舌<rt>ぜつ</rt></ruby>を上あごに",
      "數息": "<ruby>数息<rt>すそく</rt></ruby>",
      "隨息": "<ruby>随息<rt>ずいそく</rt></ruby>",
      "數數降噪": "<ruby>数えて<rt>かぞえて</rt></ruby><ruby>静める<rt>しずめる</rt></ruby>",
      "跟隨呼吸": "<ruby>呼吸<rt>こきゅう</rt></ruby>に<ruby>添う<rt>そう</rt></ruby>",
      "正念就緒": "<ruby>正念<rt>しょうねん</rt></ruby>の<ruby>準備<rt>じゅんび</rt></ruby>が<ruby>整う<rt>ととのう</rt></ruby>",
      "① 生欲\n點燃內心的火花": "① <ruby>生欲<rt>しょうよく</rt></ruby><br><ruby>心<rt>こころ</rt></ruby>の<ruby>火花<rt>ひばな</rt></ruby>をともす",
      "② 方便\n尋找智慧的工具": "② <ruby>方便<rt>ほうべん</rt></ruby><br><ruby>智慧<rt>ちえ</rt></ruby>の<ruby>道具<rt>どうぐ</rt></ruby>を探す",
      "③ 精勤\n滴下汗水的\n主動投入": "③ <ruby>精勤<rt>せいきん</rt></ruby><br><ruby>汗<rt>あせ</rt></ruby>を流して<br>自ら取り組む",
      "④ 心攝受\n收攝身心的\n全然安住": "④ <ruby>心摂受<rt>しんしょうじゅ</rt></ruby><br><ruby>身<rt>しん</rt></ruby>と<ruby>心<rt>こころ</rt></ruby>を収め<br>すっかり落ち着く",
      "我一定要\n讓這裡\n變得清淨！": "ここを<br>きっと<br><ruby>清らか<rt>きよらか</rt></ruby>にするぞ！",
      "啊！\n原來可以\n這樣做！": "あっ！<br>こうすれば<br>いいんだ！",
      "方便實修": "<ruby>方便<rt>ほうべん</rt></ruby>の<ruby>実践<rt>じっせん</rt></ruby>",
      "四念處": "<ruby>四念処<rt>しねんじょ</rt></ruby>",
      "不淨觀": "<ruby>不浄観<rt>ふじょうかん</rt></ruby>",
      "觀息觀": "<ruby>呼吸<rt>こきゅう</rt></ruby>を<ruby>観る<rt>みる</rt></ruby>",
      "八正道": "<ruby>八正道<rt>はっしょうどう</rt></ruby>",
      "① 存續／安住": "① <ruby>存続<rt>そんぞく</rt></ruby>／<ruby>安住<rt>あんじゅう</rt></ruby>",
      "② 不消失／不忘失": "② <ruby>消えない<rt>きえない</rt></ruby>／<ruby>忘れない<rt>わすれない</rt></ruby>",
      "③ 增加": "③ <ruby>増大<rt>ぞうだい</rt></ruby>",
      "④ 擴大／廣大": "④ <ruby>広がる<rt>ひろがる</rt></ruby>／<ruby>広大<rt>こうだい</rt></ruby>",
      "⑤ 修習": "⑤ <ruby>修習<rt>しゅじゅう</rt></ruby>",
      "⑥ 圓滿": "⑥ <ruby>円満<rt>えんまん</rt></ruby>",
      "安那（Āna）：入息": "<ruby>安那<rt>あんな</rt></ruby>（Āna）：吸う<ruby>息<rt>いき</rt></ruby>",
      "般那（Apāna）：出息": "<ruby>般那<rt>はんな</rt></ruby>（Apāna）：吐く<ruby>息<rt>いき</rt></ruby>",
      "1 持戒無悔": "1 <ruby>戒<rt>かい</rt></ruby>を<ruby>守り<rt>まもり</rt></ruby>、<ruby>後悔<rt>こうかい</rt></ruby>しない",
      "2 少欲少務": "2 <ruby>欲<rt>よく</rt></ruby>と<ruby>用事<rt>ようじ</rt></ruby>を<ruby>少なく<rt>すくなく</rt></ruby>",
      "3 飲食知量": "3 <ruby>食事<rt>しょくじ</rt></ruby>を<ruby>適量<rt>てきりょう</rt></ruby>に",
      "4 警策清醒": "4 <ruby>目<rt>め</rt></ruby>を<ruby>覚まして<rt>さまして</rt></ruby>",
      "5 空閑寂靜": "5 <ruby>静かな<rt>しずかな</rt></ruby><ruby>場所<rt>ばしょ</rt></ruby>へ",
      "止（Samatha）": "<ruby>止<rt>し</rt></ruby>（Samatha）",
      "觀（Vipassana）": "<ruby>観<rt>かん</rt></ruby>（Vipassana）",
      "掉亂心": "<ruby>乱れる<rt>みだれる</rt></ruby><ruby>心<rt>こころ</rt></ruby>",
      "（Samatha）": "（Samatha）",
      "（Vipassana）": "（Vipassana）",
      "數息：數數降噪": "<ruby>数息<rt>すそく</rt></ruby>：<ruby>数えて<rt>かぞえて</rt></ruby><ruby>雑念<rt>ざつねん</rt></ruby>を<ruby>静める<rt>しずめる</rt></ruby>",
      "隨息：跟隨呼吸": "<ruby>随息<rt>ずいそく</rt></ruby>：<ruby>呼吸<rt>こきゅう</rt></ruby>に<ruby>添う<rt>そう</rt></ruby>",
      "止：正念就緒": "<ruby>止<rt>し</rt></ruby>：<ruby>正念<rt>しょうねん</rt></ruby>の<ruby>準備<rt>じゅんび</rt></ruby>が<ruby>整う<rt>ととのう</rt></ruby>",
      "1": "1",
      "2": "2",
      "3": "3",
      "4": "4",
      "5": "5",
      "6": "6",
      "7": "7",
      "8": "8",
      "9": "9",
      "10": "10"
    },
    "artworkDescriptions": {
      "S01": "吸う息と吐く息に気づく小猫",
      "S02": "戒・身軽さ・適量の食事・目覚め・静かな場所を示す五つの準備",
      "S03": "小猫を囲む、貪欲・瞋恚・昏沈・掉挙と後悔・疑いの五つの障害",
      "S04": "長い息、短い息、全身を感じること、身行を静めることを示す四コマ",
      "S05": "喜、楽、心行を感じ、心行を静める四コマ",
      "S06": "心を知り、喜ばせ、収め、解き放つ四コマ",
      "S07": "無常、断、無欲、滅を観る四コマ",
      "S08": "先に止、先に観、乱れを静める、止観をともに進める四つの道",
      "S09": "散らばる猿のような心と、光の中から現れる実践手帖",
      "S10": "坐り方、体の軸、顔まわり、自然な呼吸を示す四コマ",
      "S11": "数息、随息、止を示す三コマ",
      "S12": "瞑想の準備、五蓋、調身、調心、十六の実践のまとめ"
    },
    "sceneDescriptions": {
      "S01": "吸う息と吐く息に気づく小猫",
      "S02": "戒・身軽さ・適量の食事・目覚め・静かな場所を示す五つの準備",
      "S03": "小猫を囲む、貪欲・瞋恚・昏沈・掉挙と後悔・疑いの五つの障害",
      "S04": "長い息、短い息、全身を感じること、身行を静めることを示す四コマ",
      "S05": "喜、楽、心行を感じ、心行を静める四コマ",
      "S06": "心を知り、喜ばせ、収め、解き放つ四コマ",
      "S07": "無常、断、無欲、滅を観る四コマ",
      "S08": "先に止、先に観、乱れを静める、止観をともに進める四つの道",
      "S09": "散らばる猿のような心と、光の中から現れる実践手帖",
      "S10": "坐り方、体の軸、顔まわり、自然な呼吸を示す四コマ",
      "S11": "数息、随息、止を示す三コマ",
      "S12": "瞑想の準備、五蓋、調身、調心、十六の実践のまとめ"
    },
    "imageDescriptions": {
      "assets/S01.png": "吸う息と吐く息に気づく小猫",
      "assets/S02.png": "戒・身軽さ・適量の食事・目覚め・静かな場所を示す五つの準備",
      "assets/S03.png": "小猫を囲む、貪欲・瞋恚・昏沈・掉挙と後悔・疑いの五つの障害",
      "assets/S04.png": "長い息、短い息、全身を感じること、身行を静めることを示す四コマ",
      "assets/S05.png": "喜、楽、心行を感じ、心行を静める四コマ",
      "assets/S06.png": "心を知り、喜ばせ、収め、解き放つ四コマ",
      "assets/S07.png": "無常、断、無欲、滅を観る四コマ",
      "assets/S08.png": "先に止、先に観、乱れを静める、止観をともに進める四つの道",
      "assets/S09.png": "散らばる猿のような心と、光の中から現れる実践手帖",
      "assets/S10.png": "坐り方、体の軸、顔まわり、自然な呼吸を示す四コマ",
      "assets/S11.png": "数息、随息、止を示す三コマ"
    },
    "sources": {
      "Q01": {
        "id": "Q01",
        "uid": "mn118",
        "text": "喜悦の意ある者の、身体もまた静息し、心もまた静息します。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "sa802",
        "relation": "related-excerpt",
        "sourceNote": "漢訳SA802の逐語訳ではなく、呼吸の修習による身心の静息を述べる関連箇所MN118を引用します。漢訳の有覚有観・明分想を、この一文に付け足していません。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 20,
            "start": 0,
            "end": 28,
            "text": "喜悦の意ある者の、身体もまた静息し、心もまた静息します。",
            "sha256": "feaf4fe7259a6212c8316fff2187f072e5125e2cf0e70db91f063a2e6ffca10d"
          }
        ],
        "textSHA256": "feaf4fe7259a6212c8316fff2187f072e5125e2cf0e70db91f063a2e6ffca10d",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第802経（大正蔵 T02n0099）｜東京大学SAT",
        "originalChineseText": "若比丘修習安那般那念，多修習者，得身心止息，有覺有觀寂滅，純一明分想修習滿足。",
        "originalChineseLabel": "絵本が参照する漢訳原文",
        "originalChineseSHA256": "55adecdc2117224e630eb065fa20426e7c88633636c6959a3f987420b9422339"
      },
      "Q02": {
        "id": "Q02",
        "uid": "mn107",
        "text": "『比丘よ、さあ、あなたは、戒ある者として〔世に〕有りなさい。戒条（波羅提木叉：戒律条項）による統御によって統御された者として〔世に〕住みなさい。〔正しい〕習行と〔正しい〕境涯を成就した者として、諸々の微量の罪過について恐怖を見る者として、〔戒を〕受持して、諸々の学びの境処（戒律）において学びなさい』と。",
        "sourceLabel": "MN107〈ガナカ・モッガッラーナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn107/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn107/jpn/kansai",
        "original": "sa801",
        "relation": "related-formula",
        "sourceNote": "漢訳SA801全体の平行経群はAN5.96–98です。それらの関西訳は戒の準備を同じ文で列挙しないため、この頁では関連するMN107の戒の定型句を引用しています。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn107",
            "paragraphIndex": 2,
            "start": 203,
            "end": 355,
            "text": "『比丘よ、さあ、あなたは、戒ある者として〔世に〕有りなさい。戒条（波羅提木叉：戒律条項）による統御によって統御された者として〔世に〕住みなさい。〔正しい〕習行と〔正しい〕境涯を成就した者として、諸々の微量の罪過について恐怖を見る者として、〔戒を〕受持して、諸々の学びの境処（戒律）において学びなさい』と。",
            "sha256": "59b4816284da2c1f5b1c04e020e13b7d47e7abd160139ff412453eeadbcca103"
          }
        ],
        "textSHA256": "59b4816284da2c1f5b1c04e020e13b7d47e7abd160139ff412453eeadbcca103",
        "sourceFile": {
          "uid": "mn107",
          "path": "html_text/jpn/pli/sutta/mn/mn107.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn107.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 27505,
          "sha256": "65cb06da2cd15fbdd0ef8fc67be52bf314a088a99754e62944850a5407b237dd",
          "source": "https://suttacentral.net/mn107/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn107.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "107. ガナカ・モッガッラーナの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "222f87c754dda1359a842784e14ec6bd36b4f99f"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第801経（大正蔵 T02n0099）｜東京大学SAT",
        "originalChineseText": "住於淨戒、波羅提木叉律儀，威儀行處具足，於微細罪能生怖畏，受持學戒。",
        "originalChineseLabel": "絵本が参照する漢訳原文",
        "originalChineseSHA256": "71fb92a69124a941883e8496565bd67f1fdfbb093052ce2d0c065677f5142063"
      },
      "Q03": {
        "id": "Q03",
        "uid": "an5.98",
        "text": "（１）雑事少なく、義務少なく、扶養し易く、諸々の生きるための必需品について善く満ち足りている者として〔世に〕有ります。",
        "sourceLabel": "AN5.98〈林にある者の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/an5.98/jpn/kansai",
        "sourceHref": "https://suttacentral.net/an5.98/jpn/kansai",
        "original": "sa801",
        "relation": "parallel-group-excerpt",
        "sourceNote": "漢訳SA801に対する平行経群AN5.96–98のうち、AN5.98の関西訳から該当する準備を抜粋しています。列挙の数と構成は漢訳と異なります。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "an5.98",
            "paragraphIndex": 0,
            "start": 117,
            "end": 176,
            "text": "（１）雑事少なく、義務少なく、扶養し易く、諸々の生きるための必需品について善く満ち足りている者として〔世に〕有ります。",
            "sha256": "990df197a5cdbde0474873cf0102918fc2686ba81d4f51a384e857668823111b"
          }
        ],
        "textSHA256": "990df197a5cdbde0474873cf0102918fc2686ba81d4f51a384e857668823111b",
        "sourceFile": {
          "uid": "an5.98",
          "path": "html_text/jpn/pli/sutta/an/an5/an5.98.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an5/an5.98.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 2397,
          "sha256": "f67b71b455232c3239a194343c2bb53afa2750fd113d4fa19019028df54241b3",
          "source": "https://suttacentral.net/an5.98/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/an5.98.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "5.98. 林にある者の経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "031df03e3052ea3d13cead9bd7721f132d26bfe4"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第801経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q04": {
        "id": "Q04",
        "uid": "an5.98",
        "text": "（２）食少なく、飽食ならざることに専念する者として〔世に〕有ります。",
        "sourceLabel": "AN5.98〈林にある者の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/an5.98/jpn/kansai",
        "sourceHref": "https://suttacentral.net/an5.98/jpn/kansai",
        "original": "sa801",
        "relation": "parallel-group-excerpt",
        "sourceNote": "漢訳SA801に対する平行経群AN5.96–98のうち、AN5.98の関西訳から該当する準備を抜粋しています。列挙の数と構成は漢訳と異なります。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "an5.98",
            "paragraphIndex": 0,
            "start": 176,
            "end": 210,
            "text": "（２）食少なく、飽食ならざることに専念する者として〔世に〕有ります。",
            "sha256": "b99f27f33e9d3a6f43fee972cde1cb5fd7b252e5b2939d12a45e0f6351e145e2"
          }
        ],
        "textSHA256": "b99f27f33e9d3a6f43fee972cde1cb5fd7b252e5b2939d12a45e0f6351e145e2",
        "sourceFile": {
          "uid": "an5.98",
          "path": "html_text/jpn/pli/sutta/an/an5/an5.98.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an5/an5.98.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 2397,
          "sha256": "f67b71b455232c3239a194343c2bb53afa2750fd113d4fa19019028df54241b3",
          "source": "https://suttacentral.net/an5.98/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/an5.98.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "5.98. 林にある者の経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "031df03e3052ea3d13cead9bd7721f132d26bfe4"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第801経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q05": {
        "id": "Q05",
        "uid": "an5.98",
        "text": "（３）睡眠少なく、〔眠らずに〕起きていることに専念する者として〔世に〕有ります。",
        "sourceLabel": "AN5.98〈林にある者の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/an5.98/jpn/kansai",
        "sourceHref": "https://suttacentral.net/an5.98/jpn/kansai",
        "original": "sa801",
        "relation": "parallel-group-excerpt",
        "sourceNote": "漢訳SA801に対する平行経群AN5.96–98のうち、AN5.98の関西訳から該当する準備を抜粋しています。列挙の数と構成は漢訳と異なります。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "an5.98",
            "paragraphIndex": 0,
            "start": 210,
            "end": 250,
            "text": "（３）睡眠少なく、〔眠らずに〕起きていることに専念する者として〔世に〕有ります。",
            "sha256": "db4e41f623aef4d06c17ec5f6374ad38976a3b6f3fb40564c11e457eb144ad96"
          }
        ],
        "textSHA256": "db4e41f623aef4d06c17ec5f6374ad38976a3b6f3fb40564c11e457eb144ad96",
        "sourceFile": {
          "uid": "an5.98",
          "path": "html_text/jpn/pli/sutta/an/an5/an5.98.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an5/an5.98.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 2397,
          "sha256": "f67b71b455232c3239a194343c2bb53afa2750fd113d4fa19019028df54241b3",
          "source": "https://suttacentral.net/an5.98/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/an5.98.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "5.98. 林にある者の経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "031df03e3052ea3d13cead9bd7721f132d26bfe4"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第801経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "sa803": {
        "id": "sa803",
        "uid": "mn118",
        "text": "比丘たちよ、ここに、比丘が、あるいは、林に赴き、あるいは、木の根元に赴き、あるいは、空家に赴き、〔瞑想のために〕坐ります——結跏を組んで、身体を真っすぐに立てて、全面に気づきを現起させて。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "sa803",
        "relation": "section-parallel",
        "sourceNote": "SA803の十六段階に対応するMN118の一節。林・樹下・空屋と坐り方を述べる原文です。MN118全体をSA803全体の逐語訳とはしていません。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 6,
            "start": 70,
            "end": 164,
            "text": "比丘たちよ、ここに、比丘が、あるいは、林に赴き、あるいは、木の根元に赴き、あるいは、空家に赴き、〔瞑想のために〕坐ります——結跏を組んで、身体を真っすぐに立てて、全面に気づきを現起させて。",
            "sha256": "333fe4857cdbcd900c34937a1545bc6e5e085500a6103be84ed1b053afdb15f6"
          }
        ],
        "textSHA256": "333fe4857cdbcd900c34937a1545bc6e5e085500a6103be84ed1b053afdb15f6",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q06": {
        "id": "Q06",
        "uid": "mn39",
        "text": "彼は、世における強欲〔の思い〕を捨棄して、強欲〔の思い〕が離れ去った心で〔世に〕住み、強欲〔の思い〕から心を完全に清めます。憎悪〔の思い〕と憤怒〔の思い〕を捨棄して、憎悪していない心の者として〔世に〕住み、一切の命ある生類たちに利益と慈しみ〔の思い〕ある者となり、憎悪〔の思い〕と憤怒〔の思い〕から心を完全に清めます。〔心の〕沈滞と眠気を捨棄して、〔心の〕沈滞と眠気が離れ去った者として〔世に〕住み、光明の表象ある気づきと正知の者となり、〔心の〕沈滞と眠気から心を完全に清めます。〔心の〕高揚と悔恨を捨棄して、〔心が〕高揚しない者として〔世に〕住み、内に寂止した心の者となり、〔心の〕高揚と悔恨から心を完全に清めます。疑惑〔の思い〕を捨棄して、疑惑〔の思い〕を超えた者として〔世に〕住み、諸々の善なる法（性質）について懐疑なき者となり、疑惑〔の思い〕から心を完全に清めます。",
        "sourceLabel": "MN39〈大いなるアッサプラの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn39/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn39/jpn/kansai",
        "original": "sa803",
        "relation": "related-excerpt",
        "sourceNote": "MN118の十六段階には、ここでの五蓋の詳説がありません。五蓋を離れる関連箇所MN39を、原文のまま引用しています。MN39をSA803全体の平行経とはしていません。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn39",
            "paragraphIndex": 11,
            "start": 167,
            "end": 554,
            "text": "彼は、世における強欲〔の思い〕を捨棄して、強欲〔の思い〕が離れ去った心で〔世に〕住み、強欲〔の思い〕から心を完全に清めます。憎悪〔の思い〕と憤怒〔の思い〕を捨棄して、憎悪していない心の者として〔世に〕住み、一切の命ある生類たちに利益と慈しみ〔の思い〕ある者となり、憎悪〔の思い〕と憤怒〔の思い〕から心を完全に清めます。〔心の〕沈滞と眠気を捨棄して、〔心の〕沈滞と眠気が離れ去った者として〔世に〕住み、光明の表象ある気づきと正知の者となり、〔心の〕沈滞と眠気から心を完全に清めます。〔心の〕高揚と悔恨を捨棄して、〔心が〕高揚しない者として〔世に〕住み、内に寂止した心の者となり、〔心の〕高揚と悔恨から心を完全に清めます。疑惑〔の思い〕を捨棄して、疑惑〔の思い〕を超えた者として〔世に〕住み、諸々の善なる法（性質）について懐疑なき者となり、疑惑〔の思い〕から心を完全に清めます。",
            "sha256": "0933fe688c873bde0238560767d93ad5305e5f166b7ccb0d65cde5d204d886e5"
          }
        ],
        "textSHA256": "0933fe688c873bde0238560767d93ad5305e5f166b7ccb0d65cde5d204d886e5",
        "sourceFile": {
          "uid": "mn39",
          "path": "html_text/jpn/pli/sutta/mn/mn39.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn39.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 55200,
          "sha256": "acb1b9774177caef8f2d6788004256fe8eb46f6e843172fc56c23683e6d2f9fc",
          "source": "https://suttacentral.net/mn39/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn39.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "39. 大いなるアッサプラの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "4a3b7bf3bcdf180cefb5d5d87905f8ca8a6600ed"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
        "originalChineseText": "端身正坐，繫念面前，斷世貪愛，離欲清淨，瞋恚、睡眠、掉悔、疑斷，度諸疑惑，於諸善法心得決定，遠離五蓋煩惱於心，令慧力羸，為障礙分，不趣涅槃。",
        "originalChineseLabel": "絵本が参照する漢訳原文",
        "originalChineseSHA256": "5a462e0b0080c09bc2e5b05e83f476490386d43ea9752eaecc15150426c23bf4"
      },
      "Q07": {
        "id": "Q07",
        "uid": "mn118",
        "text": "彼は、まさしく、気づきある者として出息し、まさしく、気づきある者として入息します。\n\nあるいは、長く出息しつつ、『〔わたしは〕長く出息する』と覚知し、あるいは、長く入息しつつ、『〔わたしは〕長く入息する』と覚知します。あるいは、短く出息しつつ、『〔わたしは〕短く出息する』と覚知し、あるいは、短く入息しつつ、『〔わたしは〕短く入息する』と覚知します。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "sa803",
        "relation": "section-parallel",
        "sourceNote": "SA803の十六段階と対応するMN118の一節を引用。関西訳では出息、入息の順に述べられています。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 6,
            "start": 164,
            "end": 205,
            "text": "彼は、まさしく、気づきある者として出息し、まさしく、気づきある者として入息します。",
            "sha256": "4a179fa2aa3670640f21ff5d53d00cc4df76a92e2e8464f272d60956a92d0e31"
          },
          {
            "uid": "mn118",
            "paragraphIndex": 7,
            "start": 0,
            "end": 132,
            "text": "あるいは、長く出息しつつ、『〔わたしは〕長く出息する』と覚知し、あるいは、長く入息しつつ、『〔わたしは〕長く入息する』と覚知します。あるいは、短く出息しつつ、『〔わたしは〕短く出息する』と覚知し、あるいは、短く入息しつつ、『〔わたしは〕短く入息する』と覚知します。",
            "sha256": "f5dcbdeab0e241cbc94c17ce256c1ec76d626e6201aa7ce7d49af47b58411d0e"
          }
        ],
        "textSHA256": "23c444cafc4410219298d79d8f678bf1539f27e17c4118249a5cd7ab1e428676",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q08": {
        "id": "Q08",
        "uid": "mn118",
        "text": "『〔わたしは〕一切の身体の得知ある者として、出息するのだ』と学び、『〔わたしは〕一切の身体の得知ある者として、入息するのだ』と学びます。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "sa803",
        "relation": "section-parallel",
        "sourceNote": "SA803の十六段階と対応するMN118の一節を引用。関西訳では出息、入息の順に述べられています。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 7,
            "start": 132,
            "end": 200,
            "text": "『〔わたしは〕一切の身体の得知ある者として、出息するのだ』と学び、『〔わたしは〕一切の身体の得知ある者として、入息するのだ』と学びます。",
            "sha256": "d4cd331e969b56298b0bd3dff454d42f807a83136bdbf780cd82d529146c7a78"
          }
        ],
        "textSHA256": "d4cd331e969b56298b0bd3dff454d42f807a83136bdbf780cd82d529146c7a78",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
        "originalChineseText": "覺知一切身入息，於一切身入息善學；覺知一切身出息，於一切身出息善學。",
        "originalChineseLabel": "絵本が参照する漢訳原文",
        "originalChineseSHA256": "f17930341848189c2f819ebd1a8bf16acc101199c4a1b78353af509b806d33fa"
      },
      "Q09": {
        "id": "Q09",
        "uid": "mn118",
        "text": "『〔わたしは〕身体の形成〔作用〕を静息させつつ、出息するのだ』と学び、『〔わたしは〕身体の形成〔作用〕を静息させつつ、入息するのだ』と学びます。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "sa803",
        "relation": "section-parallel",
        "sourceNote": "SA803の十六段階と対応するMN118の一節を引用。関西訳では出息、入息の順に述べられています。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 7,
            "start": 200,
            "end": 272,
            "text": "『〔わたしは〕身体の形成〔作用〕を静息させつつ、出息するのだ』と学び、『〔わたしは〕身体の形成〔作用〕を静息させつつ、入息するのだ』と学びます。",
            "sha256": "8cb468c7fc923e3cd96297e6e98cb87ab301d9e252a3460b551a714c2d4b1e42"
          }
        ],
        "textSHA256": "8cb468c7fc923e3cd96297e6e98cb87ab301d9e252a3460b551a714c2d4b1e42",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q10": {
        "id": "Q10",
        "uid": "mn118",
        "text": "比丘たちよ、諸々の身体において、このように、身体にとっての随一のものと、わたしは説きます。すなわち、この、出息と入息です。比丘たちよ、それゆえに、ここに、比丘は、その時点において、身体における身体の随観ある者として〔世に〕住みます——熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "mn118",
        "relation": "same-pali-sutta",
        "sourceNote": "",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 11,
            "start": 470,
            "end": 641,
            "text": "比丘たちよ、諸々の身体において、このように、身体にとっての随一のものと、わたしは説きます。すなわち、この、出息と入息です。比丘たちよ、それゆえに、ここに、比丘は、その時点において、身体における身体の随観ある者として〔世に〕住みます——熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。",
            "sha256": "4a38f4f44a7b89256d9807ddf7b6dfa65ae583ad0c5a5f294183fd8f6c1f8d44"
          }
        ],
        "textSHA256": "4a38f4f44a7b89256d9807ddf7b6dfa65ae583ad0c5a5f294183fd8f6c1f8d44",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://suttacentral.net/mn118",
        "originalSourceLabel": "パーリ原典 MN118｜SuttaCentral"
      },
      "Q11": {
        "id": "Q11",
        "uid": "mn118",
        "text": "『〔わたしは〕喜悦の得知ある者として、出息するのだ』と学び、『〔わたしは〕喜悦の得知ある者として、入息するのだ』と学びます。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "sa803",
        "relation": "section-parallel",
        "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 8,
            "start": 0,
            "end": 62,
            "text": "『〔わたしは〕喜悦の得知ある者として、出息するのだ』と学び、『〔わたしは〕喜悦の得知ある者として、入息するのだ』と学びます。",
            "sha256": "63baccf6dff1fb864d023aea9cfd21c083fcc13de30d40be720ab1e1338bbbc5"
          }
        ],
        "textSHA256": "63baccf6dff1fb864d023aea9cfd21c083fcc13de30d40be720ab1e1338bbbc5",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q12": {
        "id": "Q12",
        "uid": "mn118",
        "text": "『〔わたしは〕安楽の得知ある者として、出息するのだ』と学び、『〔わたしは〕安楽の得知ある者として、入息するのだ』と学びます。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "sa803",
        "relation": "section-parallel",
        "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 8,
            "start": 62,
            "end": 124,
            "text": "『〔わたしは〕安楽の得知ある者として、出息するのだ』と学び、『〔わたしは〕安楽の得知ある者として、入息するのだ』と学びます。",
            "sha256": "f4c95c16c8d51dda91e989f35aca8b9b3284e4b81a2c29aaea0400ab09075eda"
          }
        ],
        "textSHA256": "f4c95c16c8d51dda91e989f35aca8b9b3284e4b81a2c29aaea0400ab09075eda",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q13": {
        "id": "Q13",
        "uid": "mn118",
        "text": "『〔わたしは〕心の形成〔作用〕の得知ある者として、出息するのだ』と学び、『〔わたしは〕心の形成〔作用〕の得知ある者として、入息するのだ』と学びます。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "sa803",
        "relation": "section-parallel",
        "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 8,
            "start": 124,
            "end": 198,
            "text": "『〔わたしは〕心の形成〔作用〕の得知ある者として、出息するのだ』と学び、『〔わたしは〕心の形成〔作用〕の得知ある者として、入息するのだ』と学びます。",
            "sha256": "37fd84e825d3b9ef3085dae503630837351ee3c340d3189b107713545b3b6ca2"
          }
        ],
        "textSHA256": "37fd84e825d3b9ef3085dae503630837351ee3c340d3189b107713545b3b6ca2",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q14": {
        "id": "Q14",
        "uid": "mn118",
        "text": "『〔わたしは〕心の形成〔作用〕を静息させつつ、出息するのだ』と学び、『〔わたしは〕心の形成〔作用〕を静息させつつ、入息するのだ』と学びます。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "sa803",
        "relation": "section-parallel",
        "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 8,
            "start": 198,
            "end": 268,
            "text": "『〔わたしは〕心の形成〔作用〕を静息させつつ、出息するのだ』と学び、『〔わたしは〕心の形成〔作用〕を静息させつつ、入息するのだ』と学びます。",
            "sha256": "26c454c752a862756332a21a492eff37c3bf87eeabf53772b6be2abcb411c832"
          }
        ],
        "textSHA256": "26c454c752a862756332a21a492eff37c3bf87eeabf53772b6be2abcb411c832",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q16": {
        "id": "Q16",
        "uid": "mn118",
        "text": "『〔わたしは〕心の得知ある者として、出息するのだ』と学び、『〔わたしは〕心の得知ある者として、入息するのだ』と学びます。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "sa803",
        "relation": "section-parallel",
        "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 9,
            "start": 0,
            "end": 60,
            "text": "『〔わたしは〕心の得知ある者として、出息するのだ』と学び、『〔わたしは〕心の得知ある者として、入息するのだ』と学びます。",
            "sha256": "fc7695cbdfca68f445e0cfeac8d447bd146b7483d71a58329e477175d618284b"
          }
        ],
        "textSHA256": "fc7695cbdfca68f445e0cfeac8d447bd146b7483d71a58329e477175d618284b",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q17": {
        "id": "Q17",
        "uid": "mn118",
        "text": "『〔わたしは〕心を大いに歓喜させつつ、出息するのだ』と学び、『〔わたしは〕心を大いに歓喜させつつ、入息するのだ』と学びます。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "sa803",
        "relation": "section-parallel",
        "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 9,
            "start": 60,
            "end": 122,
            "text": "『〔わたしは〕心を大いに歓喜させつつ、出息するのだ』と学び、『〔わたしは〕心を大いに歓喜させつつ、入息するのだ』と学びます。",
            "sha256": "435293fd10c0803969dfdb509aeb0dfd4f0b3034808bbda3ff9e154bdfb52879"
          }
        ],
        "textSHA256": "435293fd10c0803969dfdb509aeb0dfd4f0b3034808bbda3ff9e154bdfb52879",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q18": {
        "id": "Q18",
        "uid": "mn118",
        "text": "『〔わたしは〕心を定めつつ、出息するのだ』と学び、『〔わたしは〕心を定めつつ、入息するのだ』と学びます。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "sa803",
        "relation": "section-parallel",
        "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 9,
            "start": 122,
            "end": 174,
            "text": "『〔わたしは〕心を定めつつ、出息するのだ』と学び、『〔わたしは〕心を定めつつ、入息するのだ』と学びます。",
            "sha256": "678e45b19949f9c13cb37b5f3cfa9d22035b97bb214c3522ea4cc99addd56b92"
          }
        ],
        "textSHA256": "678e45b19949f9c13cb37b5f3cfa9d22035b97bb214c3522ea4cc99addd56b92",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q19": {
        "id": "Q19",
        "uid": "mn118",
        "text": "『〔わたしは〕心を解脱させつつ、出息するのだ』と学び、『〔わたしは〕心を解脱させつつ、入息するのだ』と学びます。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "sa803",
        "relation": "section-parallel",
        "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 9,
            "start": 174,
            "end": 230,
            "text": "『〔わたしは〕心を解脱させつつ、出息するのだ』と学び、『〔わたしは〕心を解脱させつつ、入息するのだ』と学びます。",
            "sha256": "b8e765372173308e740d921299fb8a1273ed7c25268e618cc5cf92d4b1c09ab3"
          }
        ],
        "textSHA256": "b8e765372173308e740d921299fb8a1273ed7c25268e618cc5cf92d4b1c09ab3",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q21": {
        "id": "Q21",
        "uid": "mn118",
        "text": "『〔わたしは〕無常の随観ある者として、出息するのだ』と学び、『〔わたしは〕無常の随観ある者として、入息するのだ』と学びます。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "sa803",
        "relation": "section-parallel",
        "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 10,
            "start": 0,
            "end": 62,
            "text": "『〔わたしは〕無常の随観ある者として、出息するのだ』と学び、『〔わたしは〕無常の随観ある者として、入息するのだ』と学びます。",
            "sha256": "49ca135f4ac371f0298fce53bde212c52daff004bb91e4c09820a78431005c4d"
          }
        ],
        "textSHA256": "49ca135f4ac371f0298fce53bde212c52daff004bb91e4c09820a78431005c4d",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q22": {
        "id": "Q22",
        "uid": "mn118",
        "text": "『〔わたしは〕放棄の随観ある者として、出息するのだ』と学び、『〔わたしは〕放棄の随観ある者として、入息するのだ』と学びます。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "sa803",
        "relation": "section-parallel-variant",
        "sourceNote": "漢訳SA803の末尾は「無常・断・無欲・滅」の順です。MN118は「無常・離貪・止滅・放棄」の順であり、同じ配列ではありません。この頁では意味を対照する該当句を、関西訳のまま引用します。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 10,
            "start": 186,
            "end": 248,
            "text": "『〔わたしは〕放棄の随観ある者として、出息するのだ』と学び、『〔わたしは〕放棄の随観ある者として、入息するのだ』と学びます。",
            "sha256": "3705db6f149cccc6ca4d89fa245b9cc0e6f7f354628a8e55d4ae5e86d90d1e5f"
          }
        ],
        "textSHA256": "3705db6f149cccc6ca4d89fa245b9cc0e6f7f354628a8e55d4ae5e86d90d1e5f",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
        "originalChineseText": "觀察斷入息，於觀察斷入息善學；觀察斷出息，於觀察斷出息善學。",
        "originalChineseLabel": "絵本が参照する漢訳原文",
        "originalChineseSHA256": "81fcaf3be5782def7c718cbf8896c4a1e334000790f947cb336014c9322517c2"
      },
      "Q23": {
        "id": "Q23",
        "uid": "mn118",
        "text": "『〔わたしは〕離貪の随観ある者として、出息するのだ』と学び、『〔わたしは〕離貪の随観ある者として、入息するのだ』と学びます。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "sa803",
        "relation": "section-parallel-variant",
        "sourceNote": "漢訳SA803の末尾は「無常・断・無欲・滅」の順です。MN118は「無常・離貪・止滅・放棄」の順であり、同じ配列ではありません。この頁では意味を対照する該当句を、関西訳のまま引用します。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 10,
            "start": 62,
            "end": 124,
            "text": "『〔わたしは〕離貪の随観ある者として、出息するのだ』と学び、『〔わたしは〕離貪の随観ある者として、入息するのだ』と学びます。",
            "sha256": "04381884d00f5d9888302968ec449b23571d02811b130305b18fa045110c119f"
          }
        ],
        "textSHA256": "04381884d00f5d9888302968ec449b23571d02811b130305b18fa045110c119f",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
        "originalChineseText": "觀察無欲入息，於觀察無欲入息善學；觀察無欲出息，於觀察無欲出息善學。",
        "originalChineseLabel": "絵本が参照する漢訳原文",
        "originalChineseSHA256": "50a100ba365a585b31b275ad02f998bfc4fcb804f0c668101d8ad3fba91f56e5"
      },
      "Q24": {
        "id": "Q24",
        "uid": "mn118",
        "text": "『〔わたしは〕止滅の随観ある者として、出息するのだ』と学び、『〔わたしは〕止滅の随観ある者として、入息するのだ』と学びます。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "sa803",
        "relation": "section-parallel-variant",
        "sourceNote": "漢訳SA803の末尾は「無常・断・無欲・滅」の順です。MN118は「無常・離貪・止滅・放棄」の順であり、同じ配列ではありません。この頁では意味を対照する該当句を、関西訳のまま引用します。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 10,
            "start": 124,
            "end": 186,
            "text": "『〔わたしは〕止滅の随観ある者として、出息するのだ』と学び、『〔わたしは〕止滅の随観ある者として、入息するのだ』と学びます。",
            "sha256": "a04e1c814b8747370f37621611f346766b012bf49bbd04642598d5477ad4d978"
          }
        ],
        "textSHA256": "a04e1c814b8747370f37621611f346766b012bf49bbd04642598d5477ad4d978",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
        "originalChineseText": "觀察滅入息，於觀察滅入息善學；觀察滅出息，於觀察滅出息善學。",
        "originalChineseLabel": "絵本が参照する漢訳原文",
        "originalChineseSHA256": "970c07595a025e3d7b06f0677a756d847a077c569cc20920ae57345872c5ba4b"
      },
      "Q15": {
        "id": "Q15",
        "uid": "mn118",
        "text": "比丘たちよ、諸々の感受において、このように、感受にとっての随一のものと、わたしは説きます。すなわち、この、諸々の出息と入息に善くしっかりと意を為すことです。比丘たちよ、それゆえに、ここに、比丘は、その時点において、諸々の感受における感受の随観ある者として〔世に〕住みます——熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "mn118",
        "relation": "same-pali-sutta",
        "sourceNote": "",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 12,
            "start": 398,
            "end": 589,
            "text": "比丘たちよ、諸々の感受において、このように、感受にとっての随一のものと、わたしは説きます。すなわち、この、諸々の出息と入息に善くしっかりと意を為すことです。比丘たちよ、それゆえに、ここに、比丘は、その時点において、諸々の感受における感受の随観ある者として〔世に〕住みます——熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。",
            "sha256": "da3ca72853407b81a961613e56c5bbe71d5d65e55dadba3ab31dc4608628cd2b"
          }
        ],
        "textSHA256": "da3ca72853407b81a961613e56c5bbe71d5d65e55dadba3ab31dc4608628cd2b",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://suttacentral.net/mn118",
        "originalSourceLabel": "パーリ原典 MN118｜SuttaCentral"
      },
      "Q20": {
        "id": "Q20",
        "uid": "mn118",
        "text": "比丘たちよ、わたしは、気づきが忘却された者のために、正知なき者のために、呼吸についての気づきを説きません。比丘たちよ、それゆえに、ここに、比丘は、その時点において、心における心の随観ある者として〔世に〕住みます——熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "mn118",
        "relation": "same-pali-sutta",
        "sourceNote": "",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 13,
            "start": 359,
            "end": 520,
            "text": "比丘たちよ、わたしは、気づきが忘却された者のために、正知なき者のために、呼吸についての気づきを説きません。比丘たちよ、それゆえに、ここに、比丘は、その時点において、心における心の随観ある者として〔世に〕住みます——熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。",
            "sha256": "cdb054052a8fd10f642b0449f95d929fdae575afa5c6bddb9a8f305a53bf843b"
          }
        ],
        "textSHA256": "cdb054052a8fd10f642b0449f95d929fdae575afa5c6bddb9a8f305a53bf843b",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://suttacentral.net/mn118",
        "originalSourceLabel": "パーリ原典 MN118｜SuttaCentral"
      },
      "Q25": {
        "id": "Q25",
        "uid": "mn118",
        "text": "彼は、すなわち、それが、諸々の強欲〔の思い〕と失意〔の思い〕の捨棄として有るなら、それを、智慧によって見て、善くしっかりと点検する者と成ります。比丘たちよ、それゆえに、ここに、比丘は、その時点において、諸々の法（性質）における法（性質）の随観ある者として〔世に〕住みます——熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "mn118",
        "relation": "same-pali-sutta",
        "sourceNote": "",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 14,
            "start": 382,
            "end": 573,
            "text": "彼は、すなわち、それが、諸々の強欲〔の思い〕と失意〔の思い〕の捨棄として有るなら、それを、智慧によって見て、善くしっかりと点検する者と成ります。比丘たちよ、それゆえに、ここに、比丘は、その時点において、諸々の法（性質）における法（性質）の随観ある者として〔世に〕住みます——熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。",
            "sha256": "176c52533a0c28ec7d18e89941c1dba7e747bf249c131c836c53a7dfc2ed1688"
          }
        ],
        "textSHA256": "176c52533a0c28ec7d18e89941c1dba7e747bf249c131c836c53a7dfc2ed1688",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://suttacentral.net/mn118",
        "originalSourceLabel": "パーリ原典 MN118｜SuttaCentral"
      },
      "Q26": {
        "id": "Q26",
        "uid": "mn118",
        "text": "比丘たちよ、それゆえに、ここに、比丘は、その時点において、諸々の法（性質）における法（性質）の随観ある者として〔世に〕住みます——熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。\n\n比丘たちよ、このように、まさに、呼吸についての気づきが修められ、このように多く為されたなら、四つの気づきの確立を円満成就させます。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "mn118",
        "relation": "same-pali-sutta",
        "sourceNote": "",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 14,
            "start": 454,
            "end": 573,
            "text": "比丘たちよ、それゆえに、ここに、比丘は、その時点において、諸々の法（性質）における法（性質）の随観ある者として〔世に〕住みます——熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。",
            "sha256": "e376107cd3bada7fc333217e839061f3311459a2ac6e0fcdf65759e337ef68ce"
          },
          {
            "uid": "mn118",
            "paragraphIndex": 15,
            "start": 0,
            "end": 65,
            "text": "比丘たちよ、このように、まさに、呼吸についての気づきが修められ、このように多く為されたなら、四つの気づきの確立を円満成就させます。",
            "sha256": "66f48870139d2127432ecd1d046bb6610d6890fb8e6c979b0392387d8d4b69c7"
          }
        ],
        "textSHA256": "599958afbc99a65b9b6705af74b02433d1a85bcf6c5d4b90deb0a8557c592857",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://suttacentral.net/mn118",
        "originalSourceLabel": "パーリ原典 MN118｜SuttaCentral"
      },
      "Q27": {
        "id": "Q27",
        "uid": "an4.170",
        "text": "どのようなものが、四つのものなのですか。友よ、ここに、比丘が、〔心の〕止寂（奢摩他・止：集中瞑想）を先行とする〔あるがままの〕観察（毘鉢舎那・観：観察瞑想）を修行します。彼が、〔心の〕止寂を先行とする〔あるがままの〕観察を修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するもの（結）は捨棄され、諸々の悪習（随眠：潜在煩悩）は終息と成ります。\n\n友よ、さらに、また、他に、比丘が、〔あるがままの〕観察を先行とする〔心の〕止寂を修行します。彼が、〔あるがままの〕観察を先行とする〔心の〕止寂を修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するものは捨棄され、諸々の悪習は終息と成ります。\n\n友よ、さらに、また、他に、比丘が、〔心の〕止寂と〔あるがままの〕観察を双連のものとして修行します。彼が、〔心の〕止寂と〔あるがままの〕観察を双連のものとして修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するものは捨棄され、諸々の悪習は終息と成ります。",
        "sourceLabel": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/an4.170/jpn/kansai",
        "sourceHref": "https://suttacentral.net/an4.170/jpn/kansai",
        "original": "sa464",
        "relation": "related-excerpt",
        "sourceNote": "漢訳SA464全体の平行経と確定したものではありません。止が先行する道、観が先行する道、二つをともに修める道を述べる関連経AN4.170から、その三つの箇所を原文で引用しています。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "an4.170",
            "paragraphIndex": 2,
            "start": 0,
            "end": 216,
            "text": "どのようなものが、四つのものなのですか。友よ、ここに、比丘が、〔心の〕止寂（奢摩他・止：集中瞑想）を先行とする〔あるがままの〕観察（毘鉢舎那・観：観察瞑想）を修行します。彼が、〔心の〕止寂を先行とする〔あるがままの〕観察を修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するもの（結）は捨棄され、諸々の悪習（随眠：潜在煩悩）は終息と成ります。",
            "sha256": "22d14e4074413c45733e4dce7466ff7f14a80fedb29519172b2e20fae2ecc1af"
          },
          {
            "uid": "an4.170",
            "paragraphIndex": 3,
            "start": 0,
            "end": 165,
            "text": "友よ、さらに、また、他に、比丘が、〔あるがままの〕観察を先行とする〔心の〕止寂を修行します。彼が、〔あるがままの〕観察を先行とする〔心の〕止寂を修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するものは捨棄され、諸々の悪習は終息と成ります。",
            "sha256": "f73be1969a131e7c65981233770ab112a91e2c12c837a023f36505fde42d162e"
          },
          {
            "uid": "an4.170",
            "paragraphIndex": 4,
            "start": 0,
            "end": 171,
            "text": "友よ、さらに、また、他に、比丘が、〔心の〕止寂と〔あるがままの〕観察を双連のものとして修行します。彼が、〔心の〕止寂と〔あるがままの〕観察を双連のものとして修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するものは捨棄され、諸々の悪習は終息と成ります。",
            "sha256": "c0ebfaa0412d902ff89954f55dd8e7a0f5862619a5fd06235e9b5b74ff13e020"
          }
        ],
        "textSHA256": "a6b6fabeeef0dc64b3e289f54a1d6b77abeb2f1f9e55a3386617faffa5dab138",
        "sourceFile": {
          "uid": "an4.170",
          "path": "html_text/jpn/pli/sutta/an/an4/an4.170.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an4/an4.170.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 5444,
          "sha256": "2d4f0f36efe1d0629ae09f331ecc9224dcecde0b8c6d5d7c15e1f2238df8e0cc",
          "source": "https://suttacentral.net/an4.170/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/an4.170.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "4.170. 双連のものの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "b03108564e654ea73d1cf0fdb9eca64dfd3e62e5"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第464経（大正蔵 T02n0099）｜東京大学SAT",
        "originalChineseText": "修習於止，終成於觀，修習觀已，亦成於止。謂聖弟子止、觀俱修，得諸解脫界。",
        "originalChineseLabel": "絵本が参照する漢訳原文",
        "originalChineseSHA256": "2e358d737a177b74e936dad27a388d58b3f697d86094c8535dc8d1db2f18200c"
      },
      "Q28": {
        "id": "Q28",
        "uid": "an4.170",
        "text": "どのようなものが、四つのものなのですか。友よ、ここに、比丘が、〔心の〕止寂（奢摩他・止：集中瞑想）を先行とする〔あるがままの〕観察（毘鉢舎那・観：観察瞑想）を修行します。彼が、〔心の〕止寂を先行とする〔あるがままの〕観察を修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するもの（結）は捨棄され、諸々の悪習（随眠：潜在煩悩）は終息と成ります。",
        "sourceLabel": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/an4.170/jpn/kansai",
        "sourceHref": "https://suttacentral.net/an4.170/jpn/kansai",
        "original": "sa560",
        "relation": "full-parallel",
        "sourceNote": "漢訳SA560全体の平行経。四つの道のうち、この頁に対応する箇所を原文で引用しています。配列は漢訳と異なります。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "an4.170",
            "paragraphIndex": 2,
            "start": 0,
            "end": 216,
            "text": "どのようなものが、四つのものなのですか。友よ、ここに、比丘が、〔心の〕止寂（奢摩他・止：集中瞑想）を先行とする〔あるがままの〕観察（毘鉢舎那・観：観察瞑想）を修行します。彼が、〔心の〕止寂を先行とする〔あるがままの〕観察を修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するもの（結）は捨棄され、諸々の悪習（随眠：潜在煩悩）は終息と成ります。",
            "sha256": "22d14e4074413c45733e4dce7466ff7f14a80fedb29519172b2e20fae2ecc1af"
          }
        ],
        "textSHA256": "22d14e4074413c45733e4dce7466ff7f14a80fedb29519172b2e20fae2ecc1af",
        "sourceFile": {
          "uid": "an4.170",
          "path": "html_text/jpn/pli/sutta/an/an4/an4.170.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an4/an4.170.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 5444,
          "sha256": "2d4f0f36efe1d0629ae09f331ecc9224dcecde0b8c6d5d7c15e1f2238df8e0cc",
          "source": "https://suttacentral.net/an4.170/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/an4.170.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "4.170. 双連のものの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "b03108564e654ea73d1cf0fdb9eca64dfd3e62e5"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第560経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q29": {
        "id": "Q29",
        "uid": "an4.170",
        "text": "友よ、さらに、また、他に、比丘が、〔あるがままの〕観察を先行とする〔心の〕止寂を修行します。彼が、〔あるがままの〕観察を先行とする〔心の〕止寂を修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するものは捨棄され、諸々の悪習は終息と成ります。",
        "sourceLabel": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/an4.170/jpn/kansai",
        "sourceHref": "https://suttacentral.net/an4.170/jpn/kansai",
        "original": "sa560",
        "relation": "full-parallel",
        "sourceNote": "漢訳SA560全体の平行経。四つの道のうち、この頁に対応する箇所を原文で引用しています。配列は漢訳と異なります。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "an4.170",
            "paragraphIndex": 3,
            "start": 0,
            "end": 165,
            "text": "友よ、さらに、また、他に、比丘が、〔あるがままの〕観察を先行とする〔心の〕止寂を修行します。彼が、〔あるがままの〕観察を先行とする〔心の〕止寂を修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するものは捨棄され、諸々の悪習は終息と成ります。",
            "sha256": "f73be1969a131e7c65981233770ab112a91e2c12c837a023f36505fde42d162e"
          }
        ],
        "textSHA256": "f73be1969a131e7c65981233770ab112a91e2c12c837a023f36505fde42d162e",
        "sourceFile": {
          "uid": "an4.170",
          "path": "html_text/jpn/pli/sutta/an/an4/an4.170.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an4/an4.170.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 5444,
          "sha256": "2d4f0f36efe1d0629ae09f331ecc9224dcecde0b8c6d5d7c15e1f2238df8e0cc",
          "source": "https://suttacentral.net/an4.170/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/an4.170.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "4.170. 双連のものの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "b03108564e654ea73d1cf0fdb9eca64dfd3e62e5"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第560経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q30": {
        "id": "Q30",
        "uid": "an4.170",
        "text": "友よ、さらに、また、他に、比丘に、法（教え）にたいする〔心の〕高揚によって執持された意図が有ります。友よ、すなわち、その心が、まさしく、内に、確立し、静止し、専一と成り、定められる、その時と成り、彼に、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するものは捨棄され、諸々の悪習は終息と成ります。",
        "sourceLabel": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/an4.170/jpn/kansai",
        "sourceHref": "https://suttacentral.net/an4.170/jpn/kansai",
        "original": "sa560",
        "relation": "full-parallel",
        "sourceNote": "漢訳SA560全体の平行経。四つの道のうち、この頁に対応する箇所を原文で引用しています。配列は漢訳と異なります。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "an4.170",
            "paragraphIndex": 5,
            "start": 0,
            "end": 186,
            "text": "友よ、さらに、また、他に、比丘に、法（教え）にたいする〔心の〕高揚によって執持された意図が有ります。友よ、すなわち、その心が、まさしく、内に、確立し、静止し、専一と成り、定められる、その時と成り、彼に、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するものは捨棄され、諸々の悪習は終息と成ります。",
            "sha256": "0651ec008db405a5cd872715020c905de71c7f57a2f2ee7a12d50eb5b19fba4f"
          }
        ],
        "textSHA256": "0651ec008db405a5cd872715020c905de71c7f57a2f2ee7a12d50eb5b19fba4f",
        "sourceFile": {
          "uid": "an4.170",
          "path": "html_text/jpn/pli/sutta/an/an4/an4.170.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an4/an4.170.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 5444,
          "sha256": "2d4f0f36efe1d0629ae09f331ecc9224dcecde0b8c6d5d7c15e1f2238df8e0cc",
          "source": "https://suttacentral.net/an4.170/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/an4.170.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "4.170. 双連のものの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "b03108564e654ea73d1cf0fdb9eca64dfd3e62e5"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第560経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q31": {
        "id": "Q31",
        "uid": "an4.170",
        "text": "友よ、さらに、また、他に、比丘が、〔心の〕止寂と〔あるがままの〕観察を双連のものとして修行します。彼が、〔心の〕止寂と〔あるがままの〕観察を双連のものとして修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するものは捨棄され、諸々の悪習は終息と成ります。",
        "sourceLabel": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/an4.170/jpn/kansai",
        "sourceHref": "https://suttacentral.net/an4.170/jpn/kansai",
        "original": "sa560",
        "relation": "full-parallel",
        "sourceNote": "漢訳SA560全体の平行経。四つの道のうち、この頁に対応する箇所を原文で引用しています。配列は漢訳と異なります。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "an4.170",
            "paragraphIndex": 4,
            "start": 0,
            "end": 171,
            "text": "友よ、さらに、また、他に、比丘が、〔心の〕止寂と〔あるがままの〕観察を双連のものとして修行します。彼が、〔心の〕止寂と〔あるがままの〕観察を双連のものとして修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するものは捨棄され、諸々の悪習は終息と成ります。",
            "sha256": "c0ebfaa0412d902ff89954f55dd8e7a0f5862619a5fd06235e9b5b74ff13e020"
          }
        ],
        "textSHA256": "c0ebfaa0412d902ff89954f55dd8e7a0f5862619a5fd06235e9b5b74ff13e020",
        "sourceFile": {
          "uid": "an4.170",
          "path": "html_text/jpn/pli/sutta/an/an4/an4.170.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an4/an4.170.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 5444,
          "sha256": "2d4f0f36efe1d0629ae09f331ecc9224dcecde0b8c6d5d7c15e1f2238df8e0cc",
          "source": "https://suttacentral.net/an4.170/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/an4.170.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "4.170. 双連のものの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "b03108564e654ea73d1cf0fdb9eca64dfd3e62e5"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第560経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q32": {
        "id": "Q32",
        "uid": "commentarial-bhavanakrama",
        "text": "『修習次第』の中篇と後篇に説かれるように、心地よい坐具に坐り、体に八つの要点を備える。脚は、毘盧遮那仏のように結跏趺坐にするか、半跏趺坐にする。",
        "sourceLabel": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
        "source": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "sourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "original": "bhavanakrama",
        "relation": "editorial-translation-of-chinese-commentary",
        "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
        "translator": "SutraZen editorial rendering of the preserved Chinese quotation",
        "license": "Editorial translation; original-source access retained",
        "parts": [],
        "textSHA256": "c4d184ce42f11297dd8aa50f8afb8b0bd5aa19b8a981022a33ffd7ed6b80be22",
        "originalChineseText": "如《修次中編》、《下編》所說，於安樂具身具八法。足者，謂全跏趺，如毘盧遮那佛坐，或半跏趺。",
        "originalChineseLabel": "原資料の漢文引用",
        "originalSourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "originalSourceLabel": "CBETA B10n0067『菩提道次第広論』巻十四",
        "originalChineseSHA256": "b68868eff2a8253ab7b6e2b342069adb7801b952c1329ea0fb925ebd53f3ac6d"
      },
      "Q33": {
        "id": "Q33",
        "uid": "commentarial-bhavanakrama",
        "text": "体は、後ろにのけぞりすぎず、前にかがみすぎず、まっすぐにして内に気づきを向ける。",
        "sourceLabel": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
        "source": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "sourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "original": "bhavanakrama",
        "relation": "editorial-translation-of-chinese-commentary",
        "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
        "translator": "SutraZen editorial rendering of the preserved Chinese quotation",
        "license": "Editorial translation; original-source access retained",
        "parts": [],
        "textSHA256": "65b1a2563ac8430e94a7e2045aa41cc571f154d8a7f632bb5e3a170dc62fda3a",
        "originalChineseText": "身者，謂非過後仰，莫太前屈，端身內念。",
        "originalChineseLabel": "原資料の漢文引用",
        "originalSourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "originalSourceLabel": "CBETA B10n0067『菩提道次第広論』巻十四",
        "originalChineseSHA256": "0e28ef72b1384d3fe5984c745a9877651efdffd02235f04b0230545b675e205e"
      },
      "Q34": {
        "id": "Q34",
        "uid": "commentarial-bhavanakrama",
        "text": "両肩は、左右をそろえて保つ。",
        "sourceLabel": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
        "source": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "sourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "original": "bhavanakrama",
        "relation": "editorial-translation-of-chinese-commentary",
        "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
        "translator": "SutraZen editorial rendering of the preserved Chinese quotation",
        "license": "Editorial translation; original-source access retained",
        "parts": [],
        "textSHA256": "7391fae0b9f3a398319ad0e31474eacd5bf94991ac2d6e6c1c1b7ad14f83d823",
        "originalChineseText": "肩者，謂平齊而住。",
        "originalChineseLabel": "原資料の漢文引用",
        "originalSourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "originalSourceLabel": "CBETA B10n0067『菩提道次第広論』巻十四",
        "originalChineseSHA256": "aff8085cd76406643bac17694cc7228f68c7b583b95db0e199403c6b91c7218a"
      },
      "Q35": {
        "id": "Q35",
        "uid": "commentarial-bhavanakrama",
        "text": "頭は、上げず、下げず、片側へ傾けず、鼻からへそまでをまっすぐにそろえて保つ。",
        "sourceLabel": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
        "source": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "sourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "original": "bhavanakrama",
        "relation": "editorial-translation-of-chinese-commentary",
        "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
        "translator": "SutraZen editorial rendering of the preserved Chinese quotation",
        "license": "Editorial translation; original-source access retained",
        "parts": [],
        "textSHA256": "3a5b28aba15364204482bcdaeba449325272a84c7f908e47f20861b2c78fd7a1",
        "originalChineseText": "頭者，莫揚，莫低，莫歪一方，自鼻至臍正直而住。",
        "originalChineseLabel": "原資料の漢文引用",
        "originalSourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "originalSourceLabel": "CBETA B10n0067『菩提道次第広論』巻十四",
        "originalChineseSHA256": "98924ef9c91f65c6829d819a6baa25590b22031e668975a2d2a0630bfd098683"
      },
      "Q36": {
        "id": "Q36",
        "uid": "commentarial-bhavanakrama",
        "text": "目は、開きすぎず、閉じすぎず、鼻先へ視線を落とす。",
        "sourceLabel": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
        "source": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "sourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "original": "bhavanakrama",
        "relation": "editorial-translation-of-chinese-commentary",
        "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
        "translator": "SutraZen editorial rendering of the preserved Chinese quotation",
        "license": "Editorial translation; original-source access retained",
        "parts": [],
        "textSHA256": "29b38db769ba196be59dd1c6ee62391f7f6f2fe2655921d79c95056defeeed20",
        "originalChineseText": "眼者，謂不應太開，亦非太閉，垂注鼻端。",
        "originalChineseLabel": "原資料の漢文引用",
        "originalSourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "originalSourceLabel": "CBETA B10n0067『菩提道次第広論』巻十四",
        "originalChineseSHA256": "9ef143ab1622236cffe45ef15a7608371caaf7da2349cafb62264f2bfbd35b1d"
      },
      "Q37": {
        "id": "Q37",
        "uid": "commentarial-bhavanakrama",
        "text": "歯と唇は、自然な状態に保つ。舌は、上の歯に添える。",
        "sourceLabel": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
        "source": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "sourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "original": "bhavanakrama",
        "relation": "editorial-translation-of-chinese-commentary",
        "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
        "translator": "SutraZen editorial rendering of the preserved Chinese quotation",
        "license": "Editorial translation; original-source access retained",
        "parts": [],
        "textSHA256": "e65a534494ef1fa0a2ab3a70663b0452d581e8e0ce8624de41288c3fd2c91de3",
        "originalChineseText": "齒與唇者，隨自然住。舌者，令抵上齒。",
        "originalChineseLabel": "原資料の漢文引用",
        "originalSourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "originalSourceLabel": "CBETA B10n0067『菩提道次第広論』巻十四",
        "originalChineseSHA256": "5ff09094bb436ba04df0926c4738dce261b775958235893e4550eeb73e854982"
      },
      "Q38": {
        "id": "Q38",
        "uid": "commentarial-bhavanakrama",
        "text": "息は、出入りに音を立てず、荒々しく急にならないようにする。出入りをことさらに意識せず、まったく力まず、ゆるやかに巡るようにする。",
        "sourceLabel": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
        "source": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "sourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "original": "bhavanakrama",
        "relation": "editorial-translation-of-chinese-commentary",
        "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
        "translator": "SutraZen editorial rendering of the preserved Chinese quotation",
        "license": "Editorial translation; original-source access retained",
        "parts": [],
        "textSHA256": "a4f09aaa6d7f8bb113fdffa15fc5bd7a7aac2fcf29438445ea2716d8902295bb",
        "originalChineseText": "息者，內外出入莫令有聲、粗猛急滑，必使出入無所知覺，全無功用徐徐而轉。",
        "originalChineseLabel": "原資料の漢文引用",
        "originalSourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "originalSourceLabel": "CBETA B10n0067『菩提道次第広論』巻十四",
        "originalChineseSHA256": "782d6938d55c4eff8c416aca4c42a2e3fd1cd7900c44200b686d4c981b40726f"
      },
      "Q39": {
        "id": "Q39",
        "uid": "commentarial-kongoji-anban",
        "text": "「数」とは何か。入る息、出る息を十まで数え、十を超えず、十に足りなくもしない。入る息が終わったところで一、出る息が終わったところで二と数える。二で心が誤ったなら、もう一度一から始める。九まで進んで誤ったときも、一から数え直し、誤らないようにする。息の出入りを十まで数える、これを「数」という。何のために数えるのか。これによって家のことを思う念を断つためである。",
        "sourceLabel": "『安般守意経』金剛寺本｜漢文引用からの本絵本編集訳",
        "source": "../../docs/anapana/references/212202.pdf#page=130",
        "sourceHref": "../../docs/anapana/references/212202.pdf#page=130",
        "original": "anban",
        "relation": "editorial-translation-of-chinese-commentary",
        "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
        "translator": "SutraZen editorial rendering of the preserved Chinese quotation",
        "license": "Editorial translation; original-source access retained",
        "parts": [],
        "textSHA256": "a19b9df8aba9401a1117dac4f9f0206337f7ecac1b102d3025437a4f2edca4b4",
        "originalChineseText": "數為何等？入息出息，數十息无得過，十息无得減。十息：入息至竟投一，出息至竟投二。若投二意誤，更從一投起。若至九投意誤，更從一數起，令莫誤。十息：入息出息數，是名為數。何用是數？但從是斷家中念。",
        "originalChineseLabel": "原資料の漢文引用",
        "originalSourceHref": "../../docs/anapana/references/212202.pdf#page=130",
        "originalSourceLabel": "金剛寺本研究論文PDF・原文引用頁",
        "originalChineseSHA256": "1bbfc14da008772db1e1a01a81ebbe6423365eaf8518469f0231e1ee5d920860"
      },
      "Q40": {
        "id": "Q40",
        "uid": "commentarial-kongoji-anban",
        "text": "「随」とは何か。入る息が終わるまで、それに添い、一とは数えない。出る息が終わるまで、それに添い、二とは数えない。これを「随」という。何のために随うのか。これによって外へ向かう念を断つためである。",
        "sourceLabel": "『安般守意経』金剛寺本｜漢文引用からの本絵本編集訳",
        "source": "../../docs/anapana/references/212202.pdf#page=130",
        "sourceHref": "../../docs/anapana/references/212202.pdf#page=130",
        "original": "anban",
        "relation": "editorial-translation-of-chinese-commentary",
        "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
        "translator": "SutraZen editorial rendering of the preserved Chinese quotation",
        "license": "Editorial translation; original-source access retained",
        "parts": [],
        "textSHA256": "6047a4610620af7d9c1e1402b95ca32fedaccb2a8cbace49fdc51b4197604ceb",
        "originalChineseText": "隨為何等？入息至竟，當隨莫投一；出息至竟，當隨莫投二，是名隨。何用是隨？但從是斷外念。",
        "originalChineseLabel": "原資料の漢文引用",
        "originalSourceHref": "../../docs/anapana/references/212202.pdf#page=130",
        "originalSourceLabel": "金剛寺本研究論文PDF・原文引用頁",
        "originalChineseSHA256": "ac10def3c6d34366807dd43b7735dc9ba4d01283bce27a91ddb4400fe0329a5e"
      },
      "Q41": {
        "id": "Q41",
        "uid": "commentarial-kongoji-anban",
        "text": "「止」とは何か。入る息が終わるまで、鼻先にとどめ、追いかけない。出る息が終わるまで、鼻先に置き、追いかけない。これが「止」である。何のために止めるのか。これによって念を止めることを目指すためである。",
        "sourceLabel": "『安般守意経』金剛寺本｜漢文引用からの本絵本編集訳",
        "source": "../../docs/anapana/references/212202.pdf#page=130",
        "sourceHref": "../../docs/anapana/references/212202.pdf#page=130",
        "original": "anban",
        "relation": "editorial-translation-of-chinese-commentary",
        "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
        "translator": "SutraZen editorial rendering of the preserved Chinese quotation",
        "license": "Editorial translation; original-source access retained",
        "parts": [],
        "textSHA256": "dcb8c337f170c711adab6f0ae2a442fd8ccfa20aa6594bc4305dfbe7d2f5efea",
        "originalChineseText": "止爲何等，入息至竟，遍止鼻頭。莫隨。出息至竟，著鼻頭，莫隨。是爲止。何用是止？但欲從是止念。",
        "originalChineseLabel": "原資料の漢文引用",
        "originalSourceHref": "../../docs/anapana/references/212202.pdf#page=130",
        "originalSourceLabel": "金剛寺本研究論文PDF・原文引用頁",
        "originalChineseSHA256": "2e0ca26f1f5da14e06f4818750e1ec3089f862d0f1608fbbfcc8b41629ea4542"
      }
    },
    "quotes": {
      "Q01": {
        "id": "Q01",
        "uid": "mn118",
        "text": "喜悦の意ある者の、身体もまた静息し、心もまた静息します。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "sa802",
        "relation": "related-excerpt",
        "sourceNote": "漢訳SA802の逐語訳ではなく、呼吸の修習による身心の静息を述べる関連箇所MN118を引用します。漢訳の有覚有観・明分想を、この一文に付け足していません。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 20,
            "start": 0,
            "end": 28,
            "text": "喜悦の意ある者の、身体もまた静息し、心もまた静息します。",
            "sha256": "feaf4fe7259a6212c8316fff2187f072e5125e2cf0e70db91f063a2e6ffca10d"
          }
        ],
        "textSHA256": "feaf4fe7259a6212c8316fff2187f072e5125e2cf0e70db91f063a2e6ffca10d",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第802経（大正蔵 T02n0099）｜東京大学SAT",
        "originalChineseText": "若比丘修習安那般那念，多修習者，得身心止息，有覺有觀寂滅，純一明分想修習滿足。",
        "originalChineseLabel": "絵本が参照する漢訳原文",
        "originalChineseSHA256": "55adecdc2117224e630eb065fa20426e7c88633636c6959a3f987420b9422339"
      },
      "Q02": {
        "id": "Q02",
        "uid": "mn107",
        "text": "『比丘よ、さあ、あなたは、戒ある者として〔世に〕有りなさい。戒条（波羅提木叉：戒律条項）による統御によって統御された者として〔世に〕住みなさい。〔正しい〕習行と〔正しい〕境涯を成就した者として、諸々の微量の罪過について恐怖を見る者として、〔戒を〕受持して、諸々の学びの境処（戒律）において学びなさい』と。",
        "sourceLabel": "MN107〈ガナカ・モッガッラーナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn107/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn107/jpn/kansai",
        "original": "sa801",
        "relation": "related-formula",
        "sourceNote": "漢訳SA801全体の平行経群はAN5.96–98です。それらの関西訳は戒の準備を同じ文で列挙しないため、この頁では関連するMN107の戒の定型句を引用しています。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn107",
            "paragraphIndex": 2,
            "start": 203,
            "end": 355,
            "text": "『比丘よ、さあ、あなたは、戒ある者として〔世に〕有りなさい。戒条（波羅提木叉：戒律条項）による統御によって統御された者として〔世に〕住みなさい。〔正しい〕習行と〔正しい〕境涯を成就した者として、諸々の微量の罪過について恐怖を見る者として、〔戒を〕受持して、諸々の学びの境処（戒律）において学びなさい』と。",
            "sha256": "59b4816284da2c1f5b1c04e020e13b7d47e7abd160139ff412453eeadbcca103"
          }
        ],
        "textSHA256": "59b4816284da2c1f5b1c04e020e13b7d47e7abd160139ff412453eeadbcca103",
        "sourceFile": {
          "uid": "mn107",
          "path": "html_text/jpn/pli/sutta/mn/mn107.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn107.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 27505,
          "sha256": "65cb06da2cd15fbdd0ef8fc67be52bf314a088a99754e62944850a5407b237dd",
          "source": "https://suttacentral.net/mn107/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn107.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "107. ガナカ・モッガッラーナの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "222f87c754dda1359a842784e14ec6bd36b4f99f"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第801経（大正蔵 T02n0099）｜東京大学SAT",
        "originalChineseText": "住於淨戒、波羅提木叉律儀，威儀行處具足，於微細罪能生怖畏，受持學戒。",
        "originalChineseLabel": "絵本が参照する漢訳原文",
        "originalChineseSHA256": "71fb92a69124a941883e8496565bd67f1fdfbb093052ce2d0c065677f5142063"
      },
      "Q03": {
        "id": "Q03",
        "uid": "an5.98",
        "text": "（１）雑事少なく、義務少なく、扶養し易く、諸々の生きるための必需品について善く満ち足りている者として〔世に〕有ります。",
        "sourceLabel": "AN5.98〈林にある者の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/an5.98/jpn/kansai",
        "sourceHref": "https://suttacentral.net/an5.98/jpn/kansai",
        "original": "sa801",
        "relation": "parallel-group-excerpt",
        "sourceNote": "漢訳SA801に対する平行経群AN5.96–98のうち、AN5.98の関西訳から該当する準備を抜粋しています。列挙の数と構成は漢訳と異なります。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "an5.98",
            "paragraphIndex": 0,
            "start": 117,
            "end": 176,
            "text": "（１）雑事少なく、義務少なく、扶養し易く、諸々の生きるための必需品について善く満ち足りている者として〔世に〕有ります。",
            "sha256": "990df197a5cdbde0474873cf0102918fc2686ba81d4f51a384e857668823111b"
          }
        ],
        "textSHA256": "990df197a5cdbde0474873cf0102918fc2686ba81d4f51a384e857668823111b",
        "sourceFile": {
          "uid": "an5.98",
          "path": "html_text/jpn/pli/sutta/an/an5/an5.98.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an5/an5.98.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 2397,
          "sha256": "f67b71b455232c3239a194343c2bb53afa2750fd113d4fa19019028df54241b3",
          "source": "https://suttacentral.net/an5.98/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/an5.98.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "5.98. 林にある者の経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "031df03e3052ea3d13cead9bd7721f132d26bfe4"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第801経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q04": {
        "id": "Q04",
        "uid": "an5.98",
        "text": "（２）食少なく、飽食ならざることに専念する者として〔世に〕有ります。",
        "sourceLabel": "AN5.98〈林にある者の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/an5.98/jpn/kansai",
        "sourceHref": "https://suttacentral.net/an5.98/jpn/kansai",
        "original": "sa801",
        "relation": "parallel-group-excerpt",
        "sourceNote": "漢訳SA801に対する平行経群AN5.96–98のうち、AN5.98の関西訳から該当する準備を抜粋しています。列挙の数と構成は漢訳と異なります。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "an5.98",
            "paragraphIndex": 0,
            "start": 176,
            "end": 210,
            "text": "（２）食少なく、飽食ならざることに専念する者として〔世に〕有ります。",
            "sha256": "b99f27f33e9d3a6f43fee972cde1cb5fd7b252e5b2939d12a45e0f6351e145e2"
          }
        ],
        "textSHA256": "b99f27f33e9d3a6f43fee972cde1cb5fd7b252e5b2939d12a45e0f6351e145e2",
        "sourceFile": {
          "uid": "an5.98",
          "path": "html_text/jpn/pli/sutta/an/an5/an5.98.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an5/an5.98.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 2397,
          "sha256": "f67b71b455232c3239a194343c2bb53afa2750fd113d4fa19019028df54241b3",
          "source": "https://suttacentral.net/an5.98/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/an5.98.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "5.98. 林にある者の経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "031df03e3052ea3d13cead9bd7721f132d26bfe4"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第801経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q05": {
        "id": "Q05",
        "uid": "an5.98",
        "text": "（３）睡眠少なく、〔眠らずに〕起きていることに専念する者として〔世に〕有ります。",
        "sourceLabel": "AN5.98〈林にある者の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/an5.98/jpn/kansai",
        "sourceHref": "https://suttacentral.net/an5.98/jpn/kansai",
        "original": "sa801",
        "relation": "parallel-group-excerpt",
        "sourceNote": "漢訳SA801に対する平行経群AN5.96–98のうち、AN5.98の関西訳から該当する準備を抜粋しています。列挙の数と構成は漢訳と異なります。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "an5.98",
            "paragraphIndex": 0,
            "start": 210,
            "end": 250,
            "text": "（３）睡眠少なく、〔眠らずに〕起きていることに専念する者として〔世に〕有ります。",
            "sha256": "db4e41f623aef4d06c17ec5f6374ad38976a3b6f3fb40564c11e457eb144ad96"
          }
        ],
        "textSHA256": "db4e41f623aef4d06c17ec5f6374ad38976a3b6f3fb40564c11e457eb144ad96",
        "sourceFile": {
          "uid": "an5.98",
          "path": "html_text/jpn/pli/sutta/an/an5/an5.98.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an5/an5.98.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 2397,
          "sha256": "f67b71b455232c3239a194343c2bb53afa2750fd113d4fa19019028df54241b3",
          "source": "https://suttacentral.net/an5.98/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/an5.98.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "5.98. 林にある者の経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "031df03e3052ea3d13cead9bd7721f132d26bfe4"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第801経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "sa803": {
        "id": "sa803",
        "uid": "mn118",
        "text": "比丘たちよ、ここに、比丘が、あるいは、林に赴き、あるいは、木の根元に赴き、あるいは、空家に赴き、〔瞑想のために〕坐ります——結跏を組んで、身体を真っすぐに立てて、全面に気づきを現起させて。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "sa803",
        "relation": "section-parallel",
        "sourceNote": "SA803の十六段階に対応するMN118の一節。林・樹下・空屋と坐り方を述べる原文です。MN118全体をSA803全体の逐語訳とはしていません。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 6,
            "start": 70,
            "end": 164,
            "text": "比丘たちよ、ここに、比丘が、あるいは、林に赴き、あるいは、木の根元に赴き、あるいは、空家に赴き、〔瞑想のために〕坐ります——結跏を組んで、身体を真っすぐに立てて、全面に気づきを現起させて。",
            "sha256": "333fe4857cdbcd900c34937a1545bc6e5e085500a6103be84ed1b053afdb15f6"
          }
        ],
        "textSHA256": "333fe4857cdbcd900c34937a1545bc6e5e085500a6103be84ed1b053afdb15f6",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q06": {
        "id": "Q06",
        "uid": "mn39",
        "text": "彼は、世における強欲〔の思い〕を捨棄して、強欲〔の思い〕が離れ去った心で〔世に〕住み、強欲〔の思い〕から心を完全に清めます。憎悪〔の思い〕と憤怒〔の思い〕を捨棄して、憎悪していない心の者として〔世に〕住み、一切の命ある生類たちに利益と慈しみ〔の思い〕ある者となり、憎悪〔の思い〕と憤怒〔の思い〕から心を完全に清めます。〔心の〕沈滞と眠気を捨棄して、〔心の〕沈滞と眠気が離れ去った者として〔世に〕住み、光明の表象ある気づきと正知の者となり、〔心の〕沈滞と眠気から心を完全に清めます。〔心の〕高揚と悔恨を捨棄して、〔心が〕高揚しない者として〔世に〕住み、内に寂止した心の者となり、〔心の〕高揚と悔恨から心を完全に清めます。疑惑〔の思い〕を捨棄して、疑惑〔の思い〕を超えた者として〔世に〕住み、諸々の善なる法（性質）について懐疑なき者となり、疑惑〔の思い〕から心を完全に清めます。",
        "sourceLabel": "MN39〈大いなるアッサプラの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn39/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn39/jpn/kansai",
        "original": "sa803",
        "relation": "related-excerpt",
        "sourceNote": "MN118の十六段階には、ここでの五蓋の詳説がありません。五蓋を離れる関連箇所MN39を、原文のまま引用しています。MN39をSA803全体の平行経とはしていません。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn39",
            "paragraphIndex": 11,
            "start": 167,
            "end": 554,
            "text": "彼は、世における強欲〔の思い〕を捨棄して、強欲〔の思い〕が離れ去った心で〔世に〕住み、強欲〔の思い〕から心を完全に清めます。憎悪〔の思い〕と憤怒〔の思い〕を捨棄して、憎悪していない心の者として〔世に〕住み、一切の命ある生類たちに利益と慈しみ〔の思い〕ある者となり、憎悪〔の思い〕と憤怒〔の思い〕から心を完全に清めます。〔心の〕沈滞と眠気を捨棄して、〔心の〕沈滞と眠気が離れ去った者として〔世に〕住み、光明の表象ある気づきと正知の者となり、〔心の〕沈滞と眠気から心を完全に清めます。〔心の〕高揚と悔恨を捨棄して、〔心が〕高揚しない者として〔世に〕住み、内に寂止した心の者となり、〔心の〕高揚と悔恨から心を完全に清めます。疑惑〔の思い〕を捨棄して、疑惑〔の思い〕を超えた者として〔世に〕住み、諸々の善なる法（性質）について懐疑なき者となり、疑惑〔の思い〕から心を完全に清めます。",
            "sha256": "0933fe688c873bde0238560767d93ad5305e5f166b7ccb0d65cde5d204d886e5"
          }
        ],
        "textSHA256": "0933fe688c873bde0238560767d93ad5305e5f166b7ccb0d65cde5d204d886e5",
        "sourceFile": {
          "uid": "mn39",
          "path": "html_text/jpn/pli/sutta/mn/mn39.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn39.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 55200,
          "sha256": "acb1b9774177caef8f2d6788004256fe8eb46f6e843172fc56c23683e6d2f9fc",
          "source": "https://suttacentral.net/mn39/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn39.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "39. 大いなるアッサプラの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "4a3b7bf3bcdf180cefb5d5d87905f8ca8a6600ed"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
        "originalChineseText": "端身正坐，繫念面前，斷世貪愛，離欲清淨，瞋恚、睡眠、掉悔、疑斷，度諸疑惑，於諸善法心得決定，遠離五蓋煩惱於心，令慧力羸，為障礙分，不趣涅槃。",
        "originalChineseLabel": "絵本が参照する漢訳原文",
        "originalChineseSHA256": "5a462e0b0080c09bc2e5b05e83f476490386d43ea9752eaecc15150426c23bf4"
      },
      "Q07": {
        "id": "Q07",
        "uid": "mn118",
        "text": "彼は、まさしく、気づきある者として出息し、まさしく、気づきある者として入息します。\n\nあるいは、長く出息しつつ、『〔わたしは〕長く出息する』と覚知し、あるいは、長く入息しつつ、『〔わたしは〕長く入息する』と覚知します。あるいは、短く出息しつつ、『〔わたしは〕短く出息する』と覚知し、あるいは、短く入息しつつ、『〔わたしは〕短く入息する』と覚知します。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "sa803",
        "relation": "section-parallel",
        "sourceNote": "SA803の十六段階と対応するMN118の一節を引用。関西訳では出息、入息の順に述べられています。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 6,
            "start": 164,
            "end": 205,
            "text": "彼は、まさしく、気づきある者として出息し、まさしく、気づきある者として入息します。",
            "sha256": "4a179fa2aa3670640f21ff5d53d00cc4df76a92e2e8464f272d60956a92d0e31"
          },
          {
            "uid": "mn118",
            "paragraphIndex": 7,
            "start": 0,
            "end": 132,
            "text": "あるいは、長く出息しつつ、『〔わたしは〕長く出息する』と覚知し、あるいは、長く入息しつつ、『〔わたしは〕長く入息する』と覚知します。あるいは、短く出息しつつ、『〔わたしは〕短く出息する』と覚知し、あるいは、短く入息しつつ、『〔わたしは〕短く入息する』と覚知します。",
            "sha256": "f5dcbdeab0e241cbc94c17ce256c1ec76d626e6201aa7ce7d49af47b58411d0e"
          }
        ],
        "textSHA256": "23c444cafc4410219298d79d8f678bf1539f27e17c4118249a5cd7ab1e428676",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q08": {
        "id": "Q08",
        "uid": "mn118",
        "text": "『〔わたしは〕一切の身体の得知ある者として、出息するのだ』と学び、『〔わたしは〕一切の身体の得知ある者として、入息するのだ』と学びます。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "sa803",
        "relation": "section-parallel",
        "sourceNote": "SA803の十六段階と対応するMN118の一節を引用。関西訳では出息、入息の順に述べられています。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 7,
            "start": 132,
            "end": 200,
            "text": "『〔わたしは〕一切の身体の得知ある者として、出息するのだ』と学び、『〔わたしは〕一切の身体の得知ある者として、入息するのだ』と学びます。",
            "sha256": "d4cd331e969b56298b0bd3dff454d42f807a83136bdbf780cd82d529146c7a78"
          }
        ],
        "textSHA256": "d4cd331e969b56298b0bd3dff454d42f807a83136bdbf780cd82d529146c7a78",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
        "originalChineseText": "覺知一切身入息，於一切身入息善學；覺知一切身出息，於一切身出息善學。",
        "originalChineseLabel": "絵本が参照する漢訳原文",
        "originalChineseSHA256": "f17930341848189c2f819ebd1a8bf16acc101199c4a1b78353af509b806d33fa"
      },
      "Q09": {
        "id": "Q09",
        "uid": "mn118",
        "text": "『〔わたしは〕身体の形成〔作用〕を静息させつつ、出息するのだ』と学び、『〔わたしは〕身体の形成〔作用〕を静息させつつ、入息するのだ』と学びます。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "sa803",
        "relation": "section-parallel",
        "sourceNote": "SA803の十六段階と対応するMN118の一節を引用。関西訳では出息、入息の順に述べられています。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 7,
            "start": 200,
            "end": 272,
            "text": "『〔わたしは〕身体の形成〔作用〕を静息させつつ、出息するのだ』と学び、『〔わたしは〕身体の形成〔作用〕を静息させつつ、入息するのだ』と学びます。",
            "sha256": "8cb468c7fc923e3cd96297e6e98cb87ab301d9e252a3460b551a714c2d4b1e42"
          }
        ],
        "textSHA256": "8cb468c7fc923e3cd96297e6e98cb87ab301d9e252a3460b551a714c2d4b1e42",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q10": {
        "id": "Q10",
        "uid": "mn118",
        "text": "比丘たちよ、諸々の身体において、このように、身体にとっての随一のものと、わたしは説きます。すなわち、この、出息と入息です。比丘たちよ、それゆえに、ここに、比丘は、その時点において、身体における身体の随観ある者として〔世に〕住みます——熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "mn118",
        "relation": "same-pali-sutta",
        "sourceNote": "",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 11,
            "start": 470,
            "end": 641,
            "text": "比丘たちよ、諸々の身体において、このように、身体にとっての随一のものと、わたしは説きます。すなわち、この、出息と入息です。比丘たちよ、それゆえに、ここに、比丘は、その時点において、身体における身体の随観ある者として〔世に〕住みます——熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。",
            "sha256": "4a38f4f44a7b89256d9807ddf7b6dfa65ae583ad0c5a5f294183fd8f6c1f8d44"
          }
        ],
        "textSHA256": "4a38f4f44a7b89256d9807ddf7b6dfa65ae583ad0c5a5f294183fd8f6c1f8d44",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://suttacentral.net/mn118",
        "originalSourceLabel": "パーリ原典 MN118｜SuttaCentral"
      },
      "Q11": {
        "id": "Q11",
        "uid": "mn118",
        "text": "『〔わたしは〕喜悦の得知ある者として、出息するのだ』と学び、『〔わたしは〕喜悦の得知ある者として、入息するのだ』と学びます。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "sa803",
        "relation": "section-parallel",
        "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 8,
            "start": 0,
            "end": 62,
            "text": "『〔わたしは〕喜悦の得知ある者として、出息するのだ』と学び、『〔わたしは〕喜悦の得知ある者として、入息するのだ』と学びます。",
            "sha256": "63baccf6dff1fb864d023aea9cfd21c083fcc13de30d40be720ab1e1338bbbc5"
          }
        ],
        "textSHA256": "63baccf6dff1fb864d023aea9cfd21c083fcc13de30d40be720ab1e1338bbbc5",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q12": {
        "id": "Q12",
        "uid": "mn118",
        "text": "『〔わたしは〕安楽の得知ある者として、出息するのだ』と学び、『〔わたしは〕安楽の得知ある者として、入息するのだ』と学びます。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "sa803",
        "relation": "section-parallel",
        "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 8,
            "start": 62,
            "end": 124,
            "text": "『〔わたしは〕安楽の得知ある者として、出息するのだ』と学び、『〔わたしは〕安楽の得知ある者として、入息するのだ』と学びます。",
            "sha256": "f4c95c16c8d51dda91e989f35aca8b9b3284e4b81a2c29aaea0400ab09075eda"
          }
        ],
        "textSHA256": "f4c95c16c8d51dda91e989f35aca8b9b3284e4b81a2c29aaea0400ab09075eda",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q13": {
        "id": "Q13",
        "uid": "mn118",
        "text": "『〔わたしは〕心の形成〔作用〕の得知ある者として、出息するのだ』と学び、『〔わたしは〕心の形成〔作用〕の得知ある者として、入息するのだ』と学びます。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "sa803",
        "relation": "section-parallel",
        "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 8,
            "start": 124,
            "end": 198,
            "text": "『〔わたしは〕心の形成〔作用〕の得知ある者として、出息するのだ』と学び、『〔わたしは〕心の形成〔作用〕の得知ある者として、入息するのだ』と学びます。",
            "sha256": "37fd84e825d3b9ef3085dae503630837351ee3c340d3189b107713545b3b6ca2"
          }
        ],
        "textSHA256": "37fd84e825d3b9ef3085dae503630837351ee3c340d3189b107713545b3b6ca2",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q14": {
        "id": "Q14",
        "uid": "mn118",
        "text": "『〔わたしは〕心の形成〔作用〕を静息させつつ、出息するのだ』と学び、『〔わたしは〕心の形成〔作用〕を静息させつつ、入息するのだ』と学びます。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "sa803",
        "relation": "section-parallel",
        "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 8,
            "start": 198,
            "end": 268,
            "text": "『〔わたしは〕心の形成〔作用〕を静息させつつ、出息するのだ』と学び、『〔わたしは〕心の形成〔作用〕を静息させつつ、入息するのだ』と学びます。",
            "sha256": "26c454c752a862756332a21a492eff37c3bf87eeabf53772b6be2abcb411c832"
          }
        ],
        "textSHA256": "26c454c752a862756332a21a492eff37c3bf87eeabf53772b6be2abcb411c832",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q16": {
        "id": "Q16",
        "uid": "mn118",
        "text": "『〔わたしは〕心の得知ある者として、出息するのだ』と学び、『〔わたしは〕心の得知ある者として、入息するのだ』と学びます。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "sa803",
        "relation": "section-parallel",
        "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 9,
            "start": 0,
            "end": 60,
            "text": "『〔わたしは〕心の得知ある者として、出息するのだ』と学び、『〔わたしは〕心の得知ある者として、入息するのだ』と学びます。",
            "sha256": "fc7695cbdfca68f445e0cfeac8d447bd146b7483d71a58329e477175d618284b"
          }
        ],
        "textSHA256": "fc7695cbdfca68f445e0cfeac8d447bd146b7483d71a58329e477175d618284b",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q17": {
        "id": "Q17",
        "uid": "mn118",
        "text": "『〔わたしは〕心を大いに歓喜させつつ、出息するのだ』と学び、『〔わたしは〕心を大いに歓喜させつつ、入息するのだ』と学びます。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "sa803",
        "relation": "section-parallel",
        "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 9,
            "start": 60,
            "end": 122,
            "text": "『〔わたしは〕心を大いに歓喜させつつ、出息するのだ』と学び、『〔わたしは〕心を大いに歓喜させつつ、入息するのだ』と学びます。",
            "sha256": "435293fd10c0803969dfdb509aeb0dfd4f0b3034808bbda3ff9e154bdfb52879"
          }
        ],
        "textSHA256": "435293fd10c0803969dfdb509aeb0dfd4f0b3034808bbda3ff9e154bdfb52879",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q18": {
        "id": "Q18",
        "uid": "mn118",
        "text": "『〔わたしは〕心を定めつつ、出息するのだ』と学び、『〔わたしは〕心を定めつつ、入息するのだ』と学びます。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "sa803",
        "relation": "section-parallel",
        "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 9,
            "start": 122,
            "end": 174,
            "text": "『〔わたしは〕心を定めつつ、出息するのだ』と学び、『〔わたしは〕心を定めつつ、入息するのだ』と学びます。",
            "sha256": "678e45b19949f9c13cb37b5f3cfa9d22035b97bb214c3522ea4cc99addd56b92"
          }
        ],
        "textSHA256": "678e45b19949f9c13cb37b5f3cfa9d22035b97bb214c3522ea4cc99addd56b92",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q19": {
        "id": "Q19",
        "uid": "mn118",
        "text": "『〔わたしは〕心を解脱させつつ、出息するのだ』と学び、『〔わたしは〕心を解脱させつつ、入息するのだ』と学びます。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "sa803",
        "relation": "section-parallel",
        "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 9,
            "start": 174,
            "end": 230,
            "text": "『〔わたしは〕心を解脱させつつ、出息するのだ』と学び、『〔わたしは〕心を解脱させつつ、入息するのだ』と学びます。",
            "sha256": "b8e765372173308e740d921299fb8a1273ed7c25268e618cc5cf92d4b1c09ab3"
          }
        ],
        "textSHA256": "b8e765372173308e740d921299fb8a1273ed7c25268e618cc5cf92d4b1c09ab3",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q21": {
        "id": "Q21",
        "uid": "mn118",
        "text": "『〔わたしは〕無常の随観ある者として、出息するのだ』と学び、『〔わたしは〕無常の随観ある者として、入息するのだ』と学びます。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "sa803",
        "relation": "section-parallel",
        "sourceNote": "SA803の十六段階に対応するMN118の一節を引用。関西訳では出息、入息の順です。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 10,
            "start": 0,
            "end": 62,
            "text": "『〔わたしは〕無常の随観ある者として、出息するのだ』と学び、『〔わたしは〕無常の随観ある者として、入息するのだ』と学びます。",
            "sha256": "49ca135f4ac371f0298fce53bde212c52daff004bb91e4c09820a78431005c4d"
          }
        ],
        "textSHA256": "49ca135f4ac371f0298fce53bde212c52daff004bb91e4c09820a78431005c4d",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q22": {
        "id": "Q22",
        "uid": "mn118",
        "text": "『〔わたしは〕放棄の随観ある者として、出息するのだ』と学び、『〔わたしは〕放棄の随観ある者として、入息するのだ』と学びます。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "sa803",
        "relation": "section-parallel-variant",
        "sourceNote": "漢訳SA803の末尾は「無常・断・無欲・滅」の順です。MN118は「無常・離貪・止滅・放棄」の順であり、同じ配列ではありません。この頁では意味を対照する該当句を、関西訳のまま引用します。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 10,
            "start": 186,
            "end": 248,
            "text": "『〔わたしは〕放棄の随観ある者として、出息するのだ』と学び、『〔わたしは〕放棄の随観ある者として、入息するのだ』と学びます。",
            "sha256": "3705db6f149cccc6ca4d89fa245b9cc0e6f7f354628a8e55d4ae5e86d90d1e5f"
          }
        ],
        "textSHA256": "3705db6f149cccc6ca4d89fa245b9cc0e6f7f354628a8e55d4ae5e86d90d1e5f",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
        "originalChineseText": "觀察斷入息，於觀察斷入息善學；觀察斷出息，於觀察斷出息善學。",
        "originalChineseLabel": "絵本が参照する漢訳原文",
        "originalChineseSHA256": "81fcaf3be5782def7c718cbf8896c4a1e334000790f947cb336014c9322517c2"
      },
      "Q23": {
        "id": "Q23",
        "uid": "mn118",
        "text": "『〔わたしは〕離貪の随観ある者として、出息するのだ』と学び、『〔わたしは〕離貪の随観ある者として、入息するのだ』と学びます。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "sa803",
        "relation": "section-parallel-variant",
        "sourceNote": "漢訳SA803の末尾は「無常・断・無欲・滅」の順です。MN118は「無常・離貪・止滅・放棄」の順であり、同じ配列ではありません。この頁では意味を対照する該当句を、関西訳のまま引用します。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 10,
            "start": 62,
            "end": 124,
            "text": "『〔わたしは〕離貪の随観ある者として、出息するのだ』と学び、『〔わたしは〕離貪の随観ある者として、入息するのだ』と学びます。",
            "sha256": "04381884d00f5d9888302968ec449b23571d02811b130305b18fa045110c119f"
          }
        ],
        "textSHA256": "04381884d00f5d9888302968ec449b23571d02811b130305b18fa045110c119f",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
        "originalChineseText": "觀察無欲入息，於觀察無欲入息善學；觀察無欲出息，於觀察無欲出息善學。",
        "originalChineseLabel": "絵本が参照する漢訳原文",
        "originalChineseSHA256": "50a100ba365a585b31b275ad02f998bfc4fcb804f0c668101d8ad3fba91f56e5"
      },
      "Q24": {
        "id": "Q24",
        "uid": "mn118",
        "text": "『〔わたしは〕止滅の随観ある者として、出息するのだ』と学び、『〔わたしは〕止滅の随観ある者として、入息するのだ』と学びます。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "sa803",
        "relation": "section-parallel-variant",
        "sourceNote": "漢訳SA803の末尾は「無常・断・無欲・滅」の順です。MN118は「無常・離貪・止滅・放棄」の順であり、同じ配列ではありません。この頁では意味を対照する該当句を、関西訳のまま引用します。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 10,
            "start": 124,
            "end": 186,
            "text": "『〔わたしは〕止滅の随観ある者として、出息するのだ』と学び、『〔わたしは〕止滅の随観ある者として、入息するのだ』と学びます。",
            "sha256": "a04e1c814b8747370f37621611f346766b012bf49bbd04642598d5477ad4d978"
          }
        ],
        "textSHA256": "a04e1c814b8747370f37621611f346766b012bf49bbd04642598d5477ad4d978",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第803経（大正蔵 T02n0099）｜東京大学SAT",
        "originalChineseText": "觀察滅入息，於觀察滅入息善學；觀察滅出息，於觀察滅出息善學。",
        "originalChineseLabel": "絵本が参照する漢訳原文",
        "originalChineseSHA256": "970c07595a025e3d7b06f0677a756d847a077c569cc20920ae57345872c5ba4b"
      },
      "Q15": {
        "id": "Q15",
        "uid": "mn118",
        "text": "比丘たちよ、諸々の感受において、このように、感受にとっての随一のものと、わたしは説きます。すなわち、この、諸々の出息と入息に善くしっかりと意を為すことです。比丘たちよ、それゆえに、ここに、比丘は、その時点において、諸々の感受における感受の随観ある者として〔世に〕住みます——熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "mn118",
        "relation": "same-pali-sutta",
        "sourceNote": "",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 12,
            "start": 398,
            "end": 589,
            "text": "比丘たちよ、諸々の感受において、このように、感受にとっての随一のものと、わたしは説きます。すなわち、この、諸々の出息と入息に善くしっかりと意を為すことです。比丘たちよ、それゆえに、ここに、比丘は、その時点において、諸々の感受における感受の随観ある者として〔世に〕住みます——熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。",
            "sha256": "da3ca72853407b81a961613e56c5bbe71d5d65e55dadba3ab31dc4608628cd2b"
          }
        ],
        "textSHA256": "da3ca72853407b81a961613e56c5bbe71d5d65e55dadba3ab31dc4608628cd2b",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://suttacentral.net/mn118",
        "originalSourceLabel": "パーリ原典 MN118｜SuttaCentral"
      },
      "Q20": {
        "id": "Q20",
        "uid": "mn118",
        "text": "比丘たちよ、わたしは、気づきが忘却された者のために、正知なき者のために、呼吸についての気づきを説きません。比丘たちよ、それゆえに、ここに、比丘は、その時点において、心における心の随観ある者として〔世に〕住みます——熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "mn118",
        "relation": "same-pali-sutta",
        "sourceNote": "",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 13,
            "start": 359,
            "end": 520,
            "text": "比丘たちよ、わたしは、気づきが忘却された者のために、正知なき者のために、呼吸についての気づきを説きません。比丘たちよ、それゆえに、ここに、比丘は、その時点において、心における心の随観ある者として〔世に〕住みます——熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。",
            "sha256": "cdb054052a8fd10f642b0449f95d929fdae575afa5c6bddb9a8f305a53bf843b"
          }
        ],
        "textSHA256": "cdb054052a8fd10f642b0449f95d929fdae575afa5c6bddb9a8f305a53bf843b",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://suttacentral.net/mn118",
        "originalSourceLabel": "パーリ原典 MN118｜SuttaCentral"
      },
      "Q25": {
        "id": "Q25",
        "uid": "mn118",
        "text": "彼は、すなわち、それが、諸々の強欲〔の思い〕と失意〔の思い〕の捨棄として有るなら、それを、智慧によって見て、善くしっかりと点検する者と成ります。比丘たちよ、それゆえに、ここに、比丘は、その時点において、諸々の法（性質）における法（性質）の随観ある者として〔世に〕住みます——熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "mn118",
        "relation": "same-pali-sutta",
        "sourceNote": "",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 14,
            "start": 382,
            "end": 573,
            "text": "彼は、すなわち、それが、諸々の強欲〔の思い〕と失意〔の思い〕の捨棄として有るなら、それを、智慧によって見て、善くしっかりと点検する者と成ります。比丘たちよ、それゆえに、ここに、比丘は、その時点において、諸々の法（性質）における法（性質）の随観ある者として〔世に〕住みます——熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。",
            "sha256": "176c52533a0c28ec7d18e89941c1dba7e747bf249c131c836c53a7dfc2ed1688"
          }
        ],
        "textSHA256": "176c52533a0c28ec7d18e89941c1dba7e747bf249c131c836c53a7dfc2ed1688",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://suttacentral.net/mn118",
        "originalSourceLabel": "パーリ原典 MN118｜SuttaCentral"
      },
      "Q26": {
        "id": "Q26",
        "uid": "mn118",
        "text": "比丘たちよ、それゆえに、ここに、比丘は、その時点において、諸々の法（性質）における法（性質）の随観ある者として〔世に〕住みます——熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。\n\n比丘たちよ、このように、まさに、呼吸についての気づきが修められ、このように多く為されたなら、四つの気づきの確立を円満成就させます。",
        "sourceLabel": "MN118〈呼吸についての気づきの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn118/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn118/jpn/kansai",
        "original": "mn118",
        "relation": "same-pali-sutta",
        "sourceNote": "",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn118",
            "paragraphIndex": 14,
            "start": 454,
            "end": 573,
            "text": "比丘たちよ、それゆえに、ここに、比丘は、その時点において、諸々の法（性質）における法（性質）の随観ある者として〔世に〕住みます——熱情ある者となり、正知の者となり、気づきある者となり、世における強欲〔の思い〕と失意〔の思い〕を取り除いて。",
            "sha256": "e376107cd3bada7fc333217e839061f3311459a2ac6e0fcdf65759e337ef68ce"
          },
          {
            "uid": "mn118",
            "paragraphIndex": 15,
            "start": 0,
            "end": 65,
            "text": "比丘たちよ、このように、まさに、呼吸についての気づきが修められ、このように多く為されたなら、四つの気づきの確立を円満成就させます。",
            "sha256": "66f48870139d2127432ecd1d046bb6610d6890fb8e6c979b0392387d8d4b69c7"
          }
        ],
        "textSHA256": "599958afbc99a65b9b6705af74b02433d1a85bcf6c5d4b90deb0a8557c592857",
        "sourceFile": {
          "uid": "mn118",
          "path": "html_text/jpn/pli/sutta/mn/mn118.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn118.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 38813,
          "sha256": "f78aef7003e8bf616254e3204e2da87f082dcb1ffbf51e2c3f1e163136aceb54",
          "source": "https://suttacentral.net/mn118/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/mn118.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group , 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "118. 呼吸についての気づきの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "8fdfcd607cc2f2580f396f23678afc86692b9239"
        },
        "originalSourceHref": "https://suttacentral.net/mn118",
        "originalSourceLabel": "パーリ原典 MN118｜SuttaCentral"
      },
      "Q27": {
        "id": "Q27",
        "uid": "an4.170",
        "text": "どのようなものが、四つのものなのですか。友よ、ここに、比丘が、〔心の〕止寂（奢摩他・止：集中瞑想）を先行とする〔あるがままの〕観察（毘鉢舎那・観：観察瞑想）を修行します。彼が、〔心の〕止寂を先行とする〔あるがままの〕観察を修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するもの（結）は捨棄され、諸々の悪習（随眠：潜在煩悩）は終息と成ります。\n\n友よ、さらに、また、他に、比丘が、〔あるがままの〕観察を先行とする〔心の〕止寂を修行します。彼が、〔あるがままの〕観察を先行とする〔心の〕止寂を修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するものは捨棄され、諸々の悪習は終息と成ります。\n\n友よ、さらに、また、他に、比丘が、〔心の〕止寂と〔あるがままの〕観察を双連のものとして修行します。彼が、〔心の〕止寂と〔あるがままの〕観察を双連のものとして修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するものは捨棄され、諸々の悪習は終息と成ります。",
        "sourceLabel": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/an4.170/jpn/kansai",
        "sourceHref": "https://suttacentral.net/an4.170/jpn/kansai",
        "original": "sa464",
        "relation": "related-excerpt",
        "sourceNote": "漢訳SA464全体の平行経と確定したものではありません。止が先行する道、観が先行する道、二つをともに修める道を述べる関連経AN4.170から、その三つの箇所を原文で引用しています。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "an4.170",
            "paragraphIndex": 2,
            "start": 0,
            "end": 216,
            "text": "どのようなものが、四つのものなのですか。友よ、ここに、比丘が、〔心の〕止寂（奢摩他・止：集中瞑想）を先行とする〔あるがままの〕観察（毘鉢舎那・観：観察瞑想）を修行します。彼が、〔心の〕止寂を先行とする〔あるがままの〕観察を修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するもの（結）は捨棄され、諸々の悪習（随眠：潜在煩悩）は終息と成ります。",
            "sha256": "22d14e4074413c45733e4dce7466ff7f14a80fedb29519172b2e20fae2ecc1af"
          },
          {
            "uid": "an4.170",
            "paragraphIndex": 3,
            "start": 0,
            "end": 165,
            "text": "友よ、さらに、また、他に、比丘が、〔あるがままの〕観察を先行とする〔心の〕止寂を修行します。彼が、〔あるがままの〕観察を先行とする〔心の〕止寂を修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するものは捨棄され、諸々の悪習は終息と成ります。",
            "sha256": "f73be1969a131e7c65981233770ab112a91e2c12c837a023f36505fde42d162e"
          },
          {
            "uid": "an4.170",
            "paragraphIndex": 4,
            "start": 0,
            "end": 171,
            "text": "友よ、さらに、また、他に、比丘が、〔心の〕止寂と〔あるがままの〕観察を双連のものとして修行します。彼が、〔心の〕止寂と〔あるがままの〕観察を双連のものとして修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するものは捨棄され、諸々の悪習は終息と成ります。",
            "sha256": "c0ebfaa0412d902ff89954f55dd8e7a0f5862619a5fd06235e9b5b74ff13e020"
          }
        ],
        "textSHA256": "a6b6fabeeef0dc64b3e289f54a1d6b77abeb2f1f9e55a3386617faffa5dab138",
        "sourceFile": {
          "uid": "an4.170",
          "path": "html_text/jpn/pli/sutta/an/an4/an4.170.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an4/an4.170.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 5444,
          "sha256": "2d4f0f36efe1d0629ae09f331ecc9224dcecde0b8c6d5d7c15e1f2238df8e0cc",
          "source": "https://suttacentral.net/an4.170/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/an4.170.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "4.170. 双連のものの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "b03108564e654ea73d1cf0fdb9eca64dfd3e62e5"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第464経（大正蔵 T02n0099）｜東京大学SAT",
        "originalChineseText": "修習於止，終成於觀，修習觀已，亦成於止。謂聖弟子止、觀俱修，得諸解脫界。",
        "originalChineseLabel": "絵本が参照する漢訳原文",
        "originalChineseSHA256": "2e358d737a177b74e936dad27a388d58b3f697d86094c8535dc8d1db2f18200c"
      },
      "Q28": {
        "id": "Q28",
        "uid": "an4.170",
        "text": "どのようなものが、四つのものなのですか。友よ、ここに、比丘が、〔心の〕止寂（奢摩他・止：集中瞑想）を先行とする〔あるがままの〕観察（毘鉢舎那・観：観察瞑想）を修行します。彼が、〔心の〕止寂を先行とする〔あるがままの〕観察を修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するもの（結）は捨棄され、諸々の悪習（随眠：潜在煩悩）は終息と成ります。",
        "sourceLabel": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/an4.170/jpn/kansai",
        "sourceHref": "https://suttacentral.net/an4.170/jpn/kansai",
        "original": "sa560",
        "relation": "full-parallel",
        "sourceNote": "漢訳SA560全体の平行経。四つの道のうち、この頁に対応する箇所を原文で引用しています。配列は漢訳と異なります。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "an4.170",
            "paragraphIndex": 2,
            "start": 0,
            "end": 216,
            "text": "どのようなものが、四つのものなのですか。友よ、ここに、比丘が、〔心の〕止寂（奢摩他・止：集中瞑想）を先行とする〔あるがままの〕観察（毘鉢舎那・観：観察瞑想）を修行します。彼が、〔心の〕止寂を先行とする〔あるがままの〕観察を修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するもの（結）は捨棄され、諸々の悪習（随眠：潜在煩悩）は終息と成ります。",
            "sha256": "22d14e4074413c45733e4dce7466ff7f14a80fedb29519172b2e20fae2ecc1af"
          }
        ],
        "textSHA256": "22d14e4074413c45733e4dce7466ff7f14a80fedb29519172b2e20fae2ecc1af",
        "sourceFile": {
          "uid": "an4.170",
          "path": "html_text/jpn/pli/sutta/an/an4/an4.170.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an4/an4.170.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 5444,
          "sha256": "2d4f0f36efe1d0629ae09f331ecc9224dcecde0b8c6d5d7c15e1f2238df8e0cc",
          "source": "https://suttacentral.net/an4.170/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/an4.170.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "4.170. 双連のものの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "b03108564e654ea73d1cf0fdb9eca64dfd3e62e5"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第560経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q29": {
        "id": "Q29",
        "uid": "an4.170",
        "text": "友よ、さらに、また、他に、比丘が、〔あるがままの〕観察を先行とする〔心の〕止寂を修行します。彼が、〔あるがままの〕観察を先行とする〔心の〕止寂を修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するものは捨棄され、諸々の悪習は終息と成ります。",
        "sourceLabel": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/an4.170/jpn/kansai",
        "sourceHref": "https://suttacentral.net/an4.170/jpn/kansai",
        "original": "sa560",
        "relation": "full-parallel",
        "sourceNote": "漢訳SA560全体の平行経。四つの道のうち、この頁に対応する箇所を原文で引用しています。配列は漢訳と異なります。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "an4.170",
            "paragraphIndex": 3,
            "start": 0,
            "end": 165,
            "text": "友よ、さらに、また、他に、比丘が、〔あるがままの〕観察を先行とする〔心の〕止寂を修行します。彼が、〔あるがままの〕観察を先行とする〔心の〕止寂を修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するものは捨棄され、諸々の悪習は終息と成ります。",
            "sha256": "f73be1969a131e7c65981233770ab112a91e2c12c837a023f36505fde42d162e"
          }
        ],
        "textSHA256": "f73be1969a131e7c65981233770ab112a91e2c12c837a023f36505fde42d162e",
        "sourceFile": {
          "uid": "an4.170",
          "path": "html_text/jpn/pli/sutta/an/an4/an4.170.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an4/an4.170.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 5444,
          "sha256": "2d4f0f36efe1d0629ae09f331ecc9224dcecde0b8c6d5d7c15e1f2238df8e0cc",
          "source": "https://suttacentral.net/an4.170/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/an4.170.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "4.170. 双連のものの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "b03108564e654ea73d1cf0fdb9eca64dfd3e62e5"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第560経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q30": {
        "id": "Q30",
        "uid": "an4.170",
        "text": "友よ、さらに、また、他に、比丘に、法（教え）にたいする〔心の〕高揚によって執持された意図が有ります。友よ、すなわち、その心が、まさしく、内に、確立し、静止し、専一と成り、定められる、その時と成り、彼に、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するものは捨棄され、諸々の悪習は終息と成ります。",
        "sourceLabel": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/an4.170/jpn/kansai",
        "sourceHref": "https://suttacentral.net/an4.170/jpn/kansai",
        "original": "sa560",
        "relation": "full-parallel",
        "sourceNote": "漢訳SA560全体の平行経。四つの道のうち、この頁に対応する箇所を原文で引用しています。配列は漢訳と異なります。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "an4.170",
            "paragraphIndex": 5,
            "start": 0,
            "end": 186,
            "text": "友よ、さらに、また、他に、比丘に、法（教え）にたいする〔心の〕高揚によって執持された意図が有ります。友よ、すなわち、その心が、まさしく、内に、確立し、静止し、専一と成り、定められる、その時と成り、彼に、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するものは捨棄され、諸々の悪習は終息と成ります。",
            "sha256": "0651ec008db405a5cd872715020c905de71c7f57a2f2ee7a12d50eb5b19fba4f"
          }
        ],
        "textSHA256": "0651ec008db405a5cd872715020c905de71c7f57a2f2ee7a12d50eb5b19fba4f",
        "sourceFile": {
          "uid": "an4.170",
          "path": "html_text/jpn/pli/sutta/an/an4/an4.170.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an4/an4.170.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 5444,
          "sha256": "2d4f0f36efe1d0629ae09f331ecc9224dcecde0b8c6d5d7c15e1f2238df8e0cc",
          "source": "https://suttacentral.net/an4.170/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/an4.170.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "4.170. 双連のものの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "b03108564e654ea73d1cf0fdb9eca64dfd3e62e5"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第560経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q31": {
        "id": "Q31",
        "uid": "an4.170",
        "text": "友よ、さらに、また、他に、比丘が、〔心の〕止寂と〔あるがままの〕観察を双連のものとして修行します。彼が、〔心の〕止寂と〔あるがままの〕観察を双連のものとして修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するものは捨棄され、諸々の悪習は終息と成ります。",
        "sourceLabel": "AN4.170〈双連のものの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/an4.170/jpn/kansai",
        "sourceHref": "https://suttacentral.net/an4.170/jpn/kansai",
        "original": "sa560",
        "relation": "full-parallel",
        "sourceNote": "漢訳SA560全体の平行経。四つの道のうち、この頁に対応する箇所を原文で引用しています。配列は漢訳と異なります。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "an4.170",
            "paragraphIndex": 4,
            "start": 0,
            "end": 171,
            "text": "友よ、さらに、また、他に、比丘が、〔心の〕止寂と〔あるがままの〕観察を双連のものとして修行します。彼が、〔心の〕止寂と〔あるがままの〕観察を双連のものとして修行していると、道が生み出されます。彼は、その道を、習修し、修め、多く為します。彼が、その道を、習修し、修め、多く為していると、諸々の束縛するものは捨棄され、諸々の悪習は終息と成ります。",
            "sha256": "c0ebfaa0412d902ff89954f55dd8e7a0f5862619a5fd06235e9b5b74ff13e020"
          }
        ],
        "textSHA256": "c0ebfaa0412d902ff89954f55dd8e7a0f5862619a5fd06235e9b5b74ff13e020",
        "sourceFile": {
          "uid": "an4.170",
          "path": "html_text/jpn/pli/sutta/an/an4/an4.170.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an4/an4.170.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 5444,
          "sha256": "2d4f0f36efe1d0629ae09f331ecc9224dcecde0b8c6d5d7c15e1f2238df8e0cc",
          "source": "https://suttacentral.net/an4.170/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/an4.170.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "4.170. 双連のものの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "b03108564e654ea73d1cf0fdb9eca64dfd3e62e5"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第560経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q32": {
        "id": "Q32",
        "uid": "commentarial-bhavanakrama",
        "text": "『修習次第』の中篇と後篇に説かれるように、心地よい坐具に坐り、体に八つの要点を備える。脚は、毘盧遮那仏のように結跏趺坐にするか、半跏趺坐にする。",
        "sourceLabel": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
        "source": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "sourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "original": "bhavanakrama",
        "relation": "editorial-translation-of-chinese-commentary",
        "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
        "translator": "SutraZen editorial rendering of the preserved Chinese quotation",
        "license": "Editorial translation; original-source access retained",
        "parts": [],
        "textSHA256": "c4d184ce42f11297dd8aa50f8afb8b0bd5aa19b8a981022a33ffd7ed6b80be22",
        "originalChineseText": "如《修次中編》、《下編》所說，於安樂具身具八法。足者，謂全跏趺，如毘盧遮那佛坐，或半跏趺。",
        "originalChineseLabel": "原資料の漢文引用",
        "originalSourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "originalSourceLabel": "CBETA B10n0067『菩提道次第広論』巻十四",
        "originalChineseSHA256": "b68868eff2a8253ab7b6e2b342069adb7801b952c1329ea0fb925ebd53f3ac6d"
      },
      "Q33": {
        "id": "Q33",
        "uid": "commentarial-bhavanakrama",
        "text": "体は、後ろにのけぞりすぎず、前にかがみすぎず、まっすぐにして内に気づきを向ける。",
        "sourceLabel": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
        "source": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "sourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "original": "bhavanakrama",
        "relation": "editorial-translation-of-chinese-commentary",
        "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
        "translator": "SutraZen editorial rendering of the preserved Chinese quotation",
        "license": "Editorial translation; original-source access retained",
        "parts": [],
        "textSHA256": "65b1a2563ac8430e94a7e2045aa41cc571f154d8a7f632bb5e3a170dc62fda3a",
        "originalChineseText": "身者，謂非過後仰，莫太前屈，端身內念。",
        "originalChineseLabel": "原資料の漢文引用",
        "originalSourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "originalSourceLabel": "CBETA B10n0067『菩提道次第広論』巻十四",
        "originalChineseSHA256": "0e28ef72b1384d3fe5984c745a9877651efdffd02235f04b0230545b675e205e"
      },
      "Q34": {
        "id": "Q34",
        "uid": "commentarial-bhavanakrama",
        "text": "両肩は、左右をそろえて保つ。",
        "sourceLabel": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
        "source": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "sourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "original": "bhavanakrama",
        "relation": "editorial-translation-of-chinese-commentary",
        "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
        "translator": "SutraZen editorial rendering of the preserved Chinese quotation",
        "license": "Editorial translation; original-source access retained",
        "parts": [],
        "textSHA256": "7391fae0b9f3a398319ad0e31474eacd5bf94991ac2d6e6c1c1b7ad14f83d823",
        "originalChineseText": "肩者，謂平齊而住。",
        "originalChineseLabel": "原資料の漢文引用",
        "originalSourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "originalSourceLabel": "CBETA B10n0067『菩提道次第広論』巻十四",
        "originalChineseSHA256": "aff8085cd76406643bac17694cc7228f68c7b583b95db0e199403c6b91c7218a"
      },
      "Q35": {
        "id": "Q35",
        "uid": "commentarial-bhavanakrama",
        "text": "頭は、上げず、下げず、片側へ傾けず、鼻からへそまでをまっすぐにそろえて保つ。",
        "sourceLabel": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
        "source": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "sourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "original": "bhavanakrama",
        "relation": "editorial-translation-of-chinese-commentary",
        "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
        "translator": "SutraZen editorial rendering of the preserved Chinese quotation",
        "license": "Editorial translation; original-source access retained",
        "parts": [],
        "textSHA256": "3a5b28aba15364204482bcdaeba449325272a84c7f908e47f20861b2c78fd7a1",
        "originalChineseText": "頭者，莫揚，莫低，莫歪一方，自鼻至臍正直而住。",
        "originalChineseLabel": "原資料の漢文引用",
        "originalSourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "originalSourceLabel": "CBETA B10n0067『菩提道次第広論』巻十四",
        "originalChineseSHA256": "98924ef9c91f65c6829d819a6baa25590b22031e668975a2d2a0630bfd098683"
      },
      "Q36": {
        "id": "Q36",
        "uid": "commentarial-bhavanakrama",
        "text": "目は、開きすぎず、閉じすぎず、鼻先へ視線を落とす。",
        "sourceLabel": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
        "source": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "sourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "original": "bhavanakrama",
        "relation": "editorial-translation-of-chinese-commentary",
        "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
        "translator": "SutraZen editorial rendering of the preserved Chinese quotation",
        "license": "Editorial translation; original-source access retained",
        "parts": [],
        "textSHA256": "29b38db769ba196be59dd1c6ee62391f7f6f2fe2655921d79c95056defeeed20",
        "originalChineseText": "眼者，謂不應太開，亦非太閉，垂注鼻端。",
        "originalChineseLabel": "原資料の漢文引用",
        "originalSourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "originalSourceLabel": "CBETA B10n0067『菩提道次第広論』巻十四",
        "originalChineseSHA256": "9ef143ab1622236cffe45ef15a7608371caaf7da2349cafb62264f2bfbd35b1d"
      },
      "Q37": {
        "id": "Q37",
        "uid": "commentarial-bhavanakrama",
        "text": "歯と唇は、自然な状態に保つ。舌は、上の歯に添える。",
        "sourceLabel": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
        "source": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "sourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "original": "bhavanakrama",
        "relation": "editorial-translation-of-chinese-commentary",
        "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
        "translator": "SutraZen editorial rendering of the preserved Chinese quotation",
        "license": "Editorial translation; original-source access retained",
        "parts": [],
        "textSHA256": "e65a534494ef1fa0a2ab3a70663b0452d581e8e0ce8624de41288c3fd2c91de3",
        "originalChineseText": "齒與唇者，隨自然住。舌者，令抵上齒。",
        "originalChineseLabel": "原資料の漢文引用",
        "originalSourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "originalSourceLabel": "CBETA B10n0067『菩提道次第広論』巻十四",
        "originalChineseSHA256": "5ff09094bb436ba04df0926c4738dce261b775958235893e4550eeb73e854982"
      },
      "Q38": {
        "id": "Q38",
        "uid": "commentarial-bhavanakrama",
        "text": "息は、出入りに音を立てず、荒々しく急にならないようにする。出入りをことさらに意識せず、まったく力まず、ゆるやかに巡るようにする。",
        "sourceLabel": "蓮華戒『修習次第』中篇・後篇／『菩提道次第広論』巻十四所引｜漢文からの本絵本編集訳",
        "source": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "sourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "original": "bhavanakrama",
        "relation": "editorial-translation-of-chinese-commentary",
        "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
        "translator": "SutraZen editorial rendering of the preserved Chinese quotation",
        "license": "Editorial translation; original-source access retained",
        "parts": [],
        "textSHA256": "a4f09aaa6d7f8bb113fdffa15fc5bd7a7aac2fcf29438445ea2716d8902295bb",
        "originalChineseText": "息者，內外出入莫令有聲、粗猛急滑，必使出入無所知覺，全無功用徐徐而轉。",
        "originalChineseLabel": "原資料の漢文引用",
        "originalSourceHref": "https://cbetaonline.dila.edu.tw/zh-tw/B10n0067_p0715a13",
        "originalSourceLabel": "CBETA B10n0067『菩提道次第広論』巻十四",
        "originalChineseSHA256": "782d6938d55c4eff8c416aca4c42a2e3fd1cd7900c44200b686d4c981b40726f"
      },
      "Q39": {
        "id": "Q39",
        "uid": "commentarial-kongoji-anban",
        "text": "「数」とは何か。入る息、出る息を十まで数え、十を超えず、十に足りなくもしない。入る息が終わったところで一、出る息が終わったところで二と数える。二で心が誤ったなら、もう一度一から始める。九まで進んで誤ったときも、一から数え直し、誤らないようにする。息の出入りを十まで数える、これを「数」という。何のために数えるのか。これによって家のことを思う念を断つためである。",
        "sourceLabel": "『安般守意経』金剛寺本｜漢文引用からの本絵本編集訳",
        "source": "../../docs/anapana/references/212202.pdf#page=130",
        "sourceHref": "../../docs/anapana/references/212202.pdf#page=130",
        "original": "anban",
        "relation": "editorial-translation-of-chinese-commentary",
        "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
        "translator": "SutraZen editorial rendering of the preserved Chinese quotation",
        "license": "Editorial translation; original-source access retained",
        "parts": [],
        "textSHA256": "a19b9df8aba9401a1117dac4f9f0206337f7ecac1b102d3025437a4f2edca4b4",
        "originalChineseText": "數為何等？入息出息，數十息无得過，十息无得減。十息：入息至竟投一，出息至竟投二。若投二意誤，更從一投起。若至九投意誤，更從一數起，令莫誤。十息：入息出息數，是名為數。何用是數？但從是斷家中念。",
        "originalChineseLabel": "原資料の漢文引用",
        "originalSourceHref": "../../docs/anapana/references/212202.pdf#page=130",
        "originalSourceLabel": "金剛寺本研究論文PDF・原文引用頁",
        "originalChineseSHA256": "1bbfc14da008772db1e1a01a81ebbe6423365eaf8518469f0231e1ee5d920860"
      },
      "Q40": {
        "id": "Q40",
        "uid": "commentarial-kongoji-anban",
        "text": "「随」とは何か。入る息が終わるまで、それに添い、一とは数えない。出る息が終わるまで、それに添い、二とは数えない。これを「随」という。何のために随うのか。これによって外へ向かう念を断つためである。",
        "sourceLabel": "『安般守意経』金剛寺本｜漢文引用からの本絵本編集訳",
        "source": "../../docs/anapana/references/212202.pdf#page=130",
        "sourceHref": "../../docs/anapana/references/212202.pdf#page=130",
        "original": "anban",
        "relation": "editorial-translation-of-chinese-commentary",
        "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
        "translator": "SutraZen editorial rendering of the preserved Chinese quotation",
        "license": "Editorial translation; original-source access retained",
        "parts": [],
        "textSHA256": "6047a4610620af7d9c1e1402b95ca32fedaccb2a8cbace49fdc51b4197604ceb",
        "originalChineseText": "隨為何等？入息至竟，當隨莫投一；出息至竟，當隨莫投二，是名隨。何用是隨？但從是斷外念。",
        "originalChineseLabel": "原資料の漢文引用",
        "originalSourceHref": "../../docs/anapana/references/212202.pdf#page=130",
        "originalSourceLabel": "金剛寺本研究論文PDF・原文引用頁",
        "originalChineseSHA256": "ac10def3c6d34366807dd43b7735dc9ba4d01283bce27a91ddb4400fe0329a5e"
      },
      "Q41": {
        "id": "Q41",
        "uid": "commentarial-kongoji-anban",
        "text": "「止」とは何か。入る息が終わるまで、鼻先にとどめ、追いかけない。出る息が終わるまで、鼻先に置き、追いかけない。これが「止」である。何のために止めるのか。これによって念を止めることを目指すためである。",
        "sourceLabel": "『安般守意経』金剛寺本｜漢文引用からの本絵本編集訳",
        "source": "../../docs/anapana/references/212202.pdf#page=130",
        "sourceHref": "../../docs/anapana/references/212202.pdf#page=130",
        "original": "anban",
        "relation": "editorial-translation-of-chinese-commentary",
        "sourceNote": "これは漢文引用からの編集上の日本語訳です。関西パーリ語実習会の経典訳でも、SAT収録の日本語訳でもありません。漢文原文と実際の掲載資料を、別に確認できます。",
        "translator": "SutraZen editorial rendering of the preserved Chinese quotation",
        "license": "Editorial translation; original-source access retained",
        "parts": [],
        "textSHA256": "dcb8c337f170c711adab6f0ae2a442fd8ccfa20aa6594bc4305dfbe7d2f5efea",
        "originalChineseText": "止爲何等，入息至竟，遍止鼻頭。莫隨。出息至竟，著鼻頭，莫隨。是爲止。何用是止？但欲從是止念。",
        "originalChineseLabel": "原資料の漢文引用",
        "originalSourceHref": "../../docs/anapana/references/212202.pdf#page=130",
        "originalSourceLabel": "金剛寺本研究論文PDF・原文引用頁",
        "originalChineseSHA256": "2e0ca26f1f5da14e06f4818750e1ec3089f862d0f1608fbbfcc8b41629ea4542"
      }
    },
    "ui": {
      "docTitle": "安那般那と止観｜SutraZen 絵本リーダー",
      "h1": "安那般那と止観 絵本リーダー",
      "backPortrait": "‹ 安那般那と止観ガイド",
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
    "editorialLinks": [
      {
        "href": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "label": "漢訳原典｜東京大学SAT大正新脩大蔵経"
      }
    ],
    "editorialNote": [
      "この絵本は『雑阿含経』第803経を中心に、出典に挙げた諸経を参照しています。調身と調心には後世の論師の補助を用い、阿含経の本文と分けて対照しています。日本語の経典対照はSuttaCentralの関西パーリ語実習会訳、漢訳の大正蔵原典は東京大学SATをご参照ください。論書や金剛寺本の引用は、実際のCBETA資料・研究論文へ別に案内しています。",
      "語りは、動画の教えを日常の言葉で説明したものです。解釈にあたっては、原典をよりどころとしてください。この絵本が、あなたが経蔵へ歩み入るための出発点となることを願っています。"
    ]
  }
};
  const ART_LAYOUT = {
  "schema": 1,
  "bookId": "anapana",
  "scenes": {
    "S03": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "artRevision": 3,
      "fullWideGuards": {
        "mainKittenAndStaff": [
          40,
          30,
          17.8,
          43.2
        ],
        "pinkDesire": [
          14.9,
          29.5,
          16.2,
          34.1
        ],
        "orangeAnger": [
          28.5,
          10.8,
          14.4,
          33.5
        ],
        "sleepySloth": [
          45.1,
          2.5,
          8.9,
          18.2
        ],
        "purpleButterfly": [
          57.5,
          15.2,
          13.5,
          28.9
        ],
        "blueDoubt": [
          68.8,
          30,
          15.3,
          32
        ]
      },
      "reuseOf": "mindfulness/book/images/wide/S19-wide.webp"
    },
    "S01": {
      "ready": true,
      "artRevision": 4,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "deliverySHA256": "4413a2c5cf0773b50cd5dfe0f9c96f6dcaa590dc055da1acec7faf2efc266c0b",
      "fullWideGuards": {
        "left_head_ears_back_face": [
          17.137,
          28.0397,
          16.3161,
          37.9653
        ],
        "right_head_ears_back_face": [
          55.413,
          25.1861,
          18.471000000000004,
          41.811400000000006
        ],
        "left_complete_robe_crossed_arms_and_folded_lap": [
          17.137,
          64.8883,
          17.598799999999997,
          34.9876
        ],
        "right_complete_robe_crossed_arms_and_folded_lap": [
          56.3879,
          65.2605,
          18.060500000000005,
          34.61540000000001
        ],
        "left_crossed_paw_a": [
          21.293,
          67.3697,
          4.104600000000001,
          6.079400000000007
        ],
        "left_crossed_paw_b": [
          26.8343,
          67.1216,
          3.694200000000002,
          6.203500000000005
        ],
        "right_crossed_paw_a": [
          60.5952,
          67.7419,
          4.104599999999998,
          5.955399999999997
        ],
        "right_crossed_paw_b": [
          66.1878,
          67.4938,
          4.0020000000000095,
          6.203500000000005
        ]
      }
    },
    "S04": {
      "ready": true,
      "artRevision": 6,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "deliverySHA256": "60edae8003cb9fb6d0101b00771c6df2704de9eedf6215f9c7e74e6ef97ea868",
      "fullWideGuards": {
        "kitten-1": [
          17.5,
          38,
          12.5,
          41
        ],
        "kitten-2": [
          34,
          38,
          12.5,
          41
        ],
        "kitten-3": [
          54,
          38,
          12.5,
          41
        ],
        "kitten-4": [
          72,
          38,
          12.5,
          41
        ]
      }
    },
    "S05": {
      "ready": true,
      "artRevision": 3,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "deliverySHA256": "c9b3fabb2b4c469f54bd36793bb684be1debfc0ab648fc2bb1b8b5f24817dadf",
      "fullWideGuards": {
        "kitten-1": [
          17.0,
          38,
          12.5,
          41
        ],
        "kitten-2": [
          34,
          38,
          12.5,
          41
        ],
        "kitten-3": [
          54,
          38,
          12.5,
          41
        ],
        "kitten-4": [
          72,
          38,
          12.5,
          41
        ]
      }
    },
    "S06": {
      "ready": true,
      "artRevision": 4,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "deliverySHA256": "395a97fd4b7395a28744d6d91eb78a44673ec3b4c674cba8bd4900297b55bbbf",
      "fullWideGuards": {
        "kitten-1": [
          17.9,
          38,
          12.5,
          41
        ],
        "kitten-2": [
          34,
          38,
          12.5,
          41
        ],
        "kitten-3": [
          54,
          38,
          12.5,
          41
        ],
        "kitten-4": [
          72,
          38,
          12.5,
          41
        ],
        "open-birdcage-upper": [
          80.8,
          13.7,
          5.8,
          10.5
        ],
        "open-birdcage-middle": [
          80.4,
          26,
          3.8,
          8.7
        ],
        "open-birdcage-lower": [
          85.8,
          32.8,
          3.6,
          8.3
        ],
        "upper-cage-full-outline": [
          82.7091,
          13.3995,
          5.438699999999997,
          13.7717
        ]
      }
    },
    "S09": {
      "ready": true,
      "artRevision": 1,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "deliverySHA256": "de10783f4a849de8597315c5aa451b635f842b70e3bf3f962dc1ed0e33f9e9ff",
      "fullWideGuards": {
        "central-kitten": [
          34.5,
          32,
          17,
          49
        ],
        "upper-monkey": [
          36,
          15,
          12,
          22
        ],
        "left-monkey-group": [
          17,
          25,
          19,
          61
        ],
        "right-monkey-group": [
          51.5,
          37,
          12,
          49
        ],
        "thought-fish-phone-cake": [
          18,
          6.5,
          18.4,
          26
        ]
      }
    },
    "S10": {
      "ready": true,
      "artRevision": 4,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "deliverySHA256": "6e05cd69d4b1d4380cff2029b40edf4a9bf5f2110d58a58b9a87f4be93f627c5",
      "fullWideGuards": {
        "posture-cat": [
          16.0,
          29.0,
          12.4,
          45.5
        ],
        "side-cat": [
          34,
          26,
          12.5,
          47.5
        ],
        "facial-cat-face": [
          51,
          22.5,
          17,
          36
        ],
        "facial-tiles": [
          51,
          69,
          17.5,
          11.5
        ],
        "breathing-cat": [
          73.5,
          31,
          12.2,
          43
        ]
      }
    },
    "S11": {
      "ready": true,
      "artRevision": 1,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "deliverySHA256": "36d415020724ec2462d18efd1ee49ebad9eedd8166f8a92ac5a7d1407c5f314c",
      "fullWideGuards": {
        "counting-cat": [
          16,
          37,
          11.7,
          40
        ],
        "following-cat": [
          41,
          37,
          12.5,
          40
        ],
        "stilling-cat": [
          71,
          37,
          11.7,
          40
        ],
        "third_actual_halo_ring_quarter_1": [
          75.7311,
          49.0074,
          7.747600000000006,
          18.61050000000001
        ],
        "third_actual_halo_ring_quarter_4": [
          75.7311,
          30.397,
          7.747600000000006,
          18.6104
        ]
      }
    },
    "S02": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "artRevision": 9,
      "nativeCenterPreserved": true,
      "deliverySHA256": "517a1962c271bc218128187f63e6d33f6868dfa9e83410bdede9ad610b2a60c0",
      "fullWideGuards": {
        "walking-full-head": [
          28.8,
          16.0,
          5.2,
          9.8
        ],
        "unloading-full-head": [
          64.6,
          15.3,
          5.5,
          10.2
        ],
        "moderate-eating-face-paws-bowl": [
          25.8,
          44.1,
          7.3,
          16.0
        ],
        "washing-face-paws-water": [
          65.5,
          44.0,
          15.5,
          16.8
        ],
        "central-meditator": [
          46,
          29,
          7.9,
          28
        ]
      }
    },
    "S07": {
      "ready": true,
      "artRevision": 8,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "deliverySHA256": "50648414b0f28ad1baae6be15768290c745e223ad3a8e79ad2a92837330696f0",
      "fullWideGuards": {
        "kitten-1": [
          17.5,
          38,
          12.5,
          41
        ],
        "kitten-2": [
          34,
          38,
          12.5,
          41
        ],
        "kitten-3": [
          54,
          38,
          12.5,
          41
        ],
        "kitten-4": [
          72.8065674704977,
          38.33746898263028,
          11.800923550538727,
          39.2059553349876
        ],
        "small-oil-lamp-left-of-fourth-kitten": [
          70.2411493073371,
          72.45657568238212,
          3.0271934325295007,
          5.459057071960316
        ]
      },
      "priorDeliverySHA256": "14758562eceb3567ef02e3d2bcd13a180813fc1a6fb43b4d4a4ea2cf321de0bb",
      "targetedCorrectionRevision": 2,
      "protectedContours": {
        "head_including_ears_back_face": [
          [
            75.37198563365828,
            38.46153846153847
          ],
          [
            75.98768599281684,
            38.83374689826303
          ],
          [
            76.91123653155464,
            39.950372208436725
          ],
          [
            77.52693689071319,
            41.3151364764268
          ],
          [
            78.14263724987173,
            40.57071960297767
          ],
          [
            79.22011287839918,
            40.57071960297767
          ],
          [
            80.24628014366341,
            41.06699751861042
          ],
          [
            80.70805541303233,
            40.074441687344915
          ],
          [
            81.27244740892765,
            38.83374689826303
          ],
          [
            81.73422267829656,
            38.33746898263028
          ],
          [
            82.09338122113905,
            38.95781637717122
          ],
          [
            82.45253976398152,
            40.94292803970223
          ],
          [
            82.65777321703438,
            43.30024813895781
          ],
          [
            82.65777321703438,
            45.28535980148883
          ],
          [
            82.45253976398152,
            46.40198511166253
          ],
          [
            82.81169830682401,
            48.51116625310174
          ],
          [
            83.06824012314007,
            50.86848635235732
          ],
          [
            83.06824012314007,
            52.977667493796524
          ],
          [
            82.81169830682401,
            54.59057071960298
          ],
          [
            82.24730631092868,
            56.07940446650124
          ],
          [
            81.37506413545408,
            57.32009925558312
          ],
          [
            80.19497178040021,
            58.188585607940446
          ],
          [
            78.96357106208312,
            58.56079404466501
          ],
          [
            77.73217034376604,
            58.188585607940446
          ],
          [
            76.65469471523858,
            57.32009925558312
          ],
          [
            75.78245253976398,
            56.203473945409435
          ],
          [
            75.0128270908158,
            54.71464019851117
          ],
          [
            74.39712673165727,
            53.2258064516129
          ],
          [
            74.14058491534121,
            51.488833746898266
          ],
          [
            74.19189327860441,
            49.62779156327544
          ],
          [
            74.34581836839405,
            48.01488833746898
          ],
          [
            74.60236018471011,
            46.40198511166253
          ],
          [
            74.34581836839405,
            44.78908188585608
          ],
          [
            74.29451000513083,
            42.92803970223325
          ],
          [
            74.5510518214469,
            40.81885856079405
          ],
          [
            74.85890200102617,
            39.33002481389578
          ]
        ],
        "torso_and_forearms": [
          [
            76.29553617239611,
            57.32009925558312
          ],
          [
            80.96459722934839,
            57.5682382133995
          ],
          [
            81.73422267829656,
            59.42928039702233
          ],
          [
            82.40123140071832,
            62.28287841191067
          ],
          [
            82.91431503335043,
            65.38461538461539
          ],
          [
            83.01693175987685,
            68.11414392059554
          ],
          [
            82.40123140071832,
            70.22332506203473
          ],
          [
            81.42637249871728,
            71.58808933002481
          ],
          [
            79.83581323755772,
            72.20843672456576
          ],
          [
            78.19394561313494,
            71.712158808933
          ],
          [
            76.85992816829143,
            70.47146401985111
          ],
          [
            75.73114417650076,
            68.85856079404466
          ],
          [
            75.06413545407902,
            66.62531017369727
          ],
          [
            75.26936890713186,
            64.01985111662532
          ],
          [
            75.78245253976398,
            60.7940446650124
          ]
        ],
        "supporting_paws": [
          [
            77.27039507439713,
            67.4937965260546
          ],
          [
            78.14263724987173,
            66.74937965260546
          ],
          [
            79.11749615187276,
            66.99751861042184
          ],
          [
            79.7331965110313,
            67.99007444168734
          ],
          [
            80.55413032324269,
            67.12158808933002
          ],
          [
            81.52898922524372,
            66.99751861042184
          ],
          [
            82.50384812724474,
            67.74193548387096
          ],
          [
            82.60646485377117,
            68.98263027295285
          ],
          [
            82.09338122113905,
            70.34739454094293
          ],
          [
            81.11852231913802,
            71.21588089330024
          ],
          [
            80.19497178040021,
            71.33995037220843
          ],
          [
            79.27142124166238,
            70.84367245657567
          ],
          [
            78.14263724987173,
            70.5955334987593
          ],
          [
            77.32170343766033,
            69.4789081885856
          ]
        ],
        "folded_legs": [
          [
            75.26936890713186,
            67.99007444168734
          ],
          [
            76.39815289892252,
            68.23821339950372
          ],
          [
            77.68086198050283,
            69.72704714640199
          ],
          [
            78.65572088250384,
            71.33995037220843
          ],
          [
            79.57927142124166,
            72.58064516129032
          ],
          [
            80.91328886608518,
            70.71960297766749
          ],
          [
            81.83683940482298,
            68.61042183622828
          ],
          [
            83.17085684966649,
            68.23821339950372
          ],
          [
            83.94048229861467,
            69.23076923076923
          ],
          [
            84.45356593124679,
            71.09181141439205
          ],
          [
            84.60749102103642,
            73.20099255583126
          ],
          [
            84.40225756798358,
            75.18610421836229
          ],
          [
            83.73524884556183,
            76.55086848635236
          ],
          [
            82.65777321703438,
            77.2952853598015
          ],
          [
            81.4776808619805,
            77.1712158808933
          ],
          [
            80.40020523345305,
            75.93052109181141
          ],
          [
            79.68188814776809,
            75.06203473945409
          ],
          [
            78.75833760903028,
            76.92307692307693
          ],
          [
            77.42432016418677,
            77.54342431761788
          ],
          [
            76.09030271934326,
            77.41935483870968
          ],
          [
            74.80759363776296,
            76.42679900744417
          ],
          [
            73.88404309902515,
            74.93796526054591
          ],
          [
            73.52488455618266,
            72.95285359801488
          ],
          [
            73.6788096459723,
            70.71960297766749
          ],
          [
            74.34581836839405,
            68.73449131513648
          ]
        ],
        "tail": [
          [
            74.44843509492047,
            65.63275434243177
          ],
          [
            73.6788096459723,
            65.75682382133995
          ],
          [
            73.11441765007696,
            66.99751861042184
          ],
          [
            72.8065674704977,
            68.98263027295285
          ],
          [
            72.96049256028732,
            71.33995037220843
          ],
          [
            73.57619291944587,
            73.20099255583126
          ],
          [
            74.44843509492047,
            73.94540942928039
          ],
          [
            75.32067727039508,
            73.32506203473945
          ],
          [
            75.8337609030272,
            71.46401985111662
          ],
          [
            75.67983581323756,
            69.10669975186104
          ],
          [
            75.16675218060543,
            66.99751861042184
          ]
        ],
        "extinguished_lamp_and_black_wick": [
          [
            71.42124166239097,
            72.45657568238212
          ],
          [
            71.78040020523345,
            72.45657568238212
          ],
          [
            71.9343252950231,
            73.8213399503722
          ],
          [
            73.16572601334018,
            74.06947890818859
          ],
          [
            73.2683427398666,
            75.43424317617865
          ],
          [
            72.8065674704977,
            77.1712158808933
          ],
          [
            72.0369420215495,
            77.91563275434244
          ],
          [
            71.11339148281169,
            77.54342431761788
          ],
          [
            70.44638276038995,
            76.55086848635236
          ],
          [
            70.2411493073371,
            74.44168734491315
          ],
          [
            71.21600820933813,
            73.69727047146401
          ]
        ]
      }
    },
    "S08": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "artRevision": 12,
      "nativeCenterPreserved": true,
      "deliverySHA256": "28959b9e7575088bf80cb7349af0fc6ae7bd29413cd2d20f847753ce354cdf09",
      "fullWideGuards": {
        "serenity-first-cat": [
          13.23077,
          51.11663,
          11.33333,
          34.61538
        ],
        "magnifying-glass-leaf": [
          22.92308,
          68.11414,
          6.461540000000003,
          17.86600999999999
        ],
        "insight-leaf-upper-cat": [
          36.76923,
          48.3871,
          6.666669999999996,
          17.99007000000001
        ],
        "insight-calm-lower-cat": [
          36.82051,
          69.72705,
          5.384619999999998,
          15.384609999999995
        ],
        "anchor-cat": [
          53.53846,
          52.60546,
          12.0,
          34.24318
        ],
        "together-cat": [
          74.92308,
          52.48139,
          11.641019999999997,
          34.11911
        ]
      },
      "priorDeliverySHA256": "e879d41ff4ea7f1b76aeef69240ad047891816388190c116ef556ed886fb0762",
      "targetedCorrectionRevision": 2,
      "protectedContours": {
        "first_head": [
          [
            15.38462,
            51.48883
          ],
          [
            16,
            51.36476
          ],
          [
            17.48718,
            53.47395
          ],
          [
            18.30769,
            52.97767
          ],
          [
            19.94872,
            52.97767
          ],
          [
            20.76923,
            53.47395
          ],
          [
            21.79487,
            51.36476
          ],
          [
            22.35897,
            51.11663
          ],
          [
            22.71795,
            52.10918
          ],
          [
            22.92308,
            55.58313
          ],
          [
            22.82051,
            57.81638
          ],
          [
            23.17949,
            60.54591
          ],
          [
            23.17949,
            63.3995
          ],
          [
            22.87179,
            65.26055
          ],
          [
            22.25641,
            66.50124
          ],
          [
            21.23077,
            67.36973
          ],
          [
            20.05128,
            67.74194
          ],
          [
            18.87179,
            67.24566
          ],
          [
            17.69231,
            66.37717
          ],
          [
            16.46154,
            65.13648
          ],
          [
            15.64103,
            63.52357
          ],
          [
            15.17949,
            61.53846
          ],
          [
            15.02564,
            58.933
          ],
          [
            15.17949,
            56.45161
          ]
        ],
        "first_body_and_full_robe": [
          [
            16.71795,
            66.62531
          ],
          [
            21.58974,
            66.62531
          ],
          [
            22.35897,
            69.47891
          ],
          [
            22.97436,
            73.07692
          ],
          [
            22.92308,
            76.05459
          ],
          [
            22.30769,
            77.91563
          ],
          [
            21.17949,
            79.2804
          ],
          [
            20.10256,
            79.40447
          ],
          [
            18.71795,
            78.78412
          ],
          [
            17.58974,
            77.29529
          ],
          [
            16.30769,
            76.4268
          ],
          [
            15.53846,
            74.56576
          ],
          [
            15.4359,
            72.08437
          ],
          [
            15.89744,
            68.85856
          ]
        ],
        "first_paws": [
          [
            17.4359,
            75.55831
          ],
          [
            17.89744,
            74.93797
          ],
          [
            18.61538,
            75.1861
          ],
          [
            19.17949,
            75.80645
          ],
          [
            19.53846,
            76.17866
          ],
          [
            20,
            75.55831
          ],
          [
            20.66667,
            75.43424
          ],
          [
            21.23077,
            75.80645
          ],
          [
            21.74359,
            77.04715
          ],
          [
            21.48718,
            78.41191
          ],
          [
            20.66667,
            79.40447
          ],
          [
            19.79487,
            79.52854
          ],
          [
            18.97436,
            79.15633
          ],
          [
            18.30769,
            78.90819
          ],
          [
            17.69231,
            77.91563
          ]
        ],
        "first_folded_legs": [
          [
            15.53846,
            77.91563
          ],
          [
            16.46154,
            77.91563
          ],
          [
            17.64103,
            79.15633
          ],
          [
            18.71795,
            80.52109
          ],
          [
            19.94872,
            80.76923
          ],
          [
            20.87179,
            79.03226
          ],
          [
            21.89744,
            77.91563
          ],
          [
            22.92308,
            78.41191
          ],
          [
            24.05128,
            79.77667
          ],
          [
            24.51282,
            81.63772
          ],
          [
            24.5641,
            83.62283
          ],
          [
            24.05128,
            84.86352
          ],
          [
            23.12821,
            85.73201
          ],
          [
            22,
            85.73201
          ],
          [
            21.02564,
            85.11166
          ],
          [
            20.20513,
            83.87097
          ],
          [
            19.33333,
            85.11166
          ],
          [
            18.05128,
            85.73201
          ],
          [
            16.82051,
            85.48387
          ],
          [
            15.79487,
            84.36725
          ],
          [
            15.28205,
            82.87841
          ],
          [
            15.17949,
            80.64516
          ]
        ],
        "first_tail": [
          [
            15.64103,
            76.17866
          ],
          [
            15.02564,
            75.31017
          ],
          [
            14.25641,
            75.68238
          ],
          [
            13.58974,
            77.17122
          ],
          [
            13.23077,
            79.40447
          ],
          [
            13.23077,
            81.63772
          ],
          [
            13.69231,
            83.62283
          ],
          [
            14.46154,
            84.61538
          ],
          [
            15.4359,
            84.49132
          ],
          [
            15.94872,
            83.49876
          ],
          [
            16.15385,
            81.26551
          ],
          [
            16,
            78.78412
          ]
        ],
        "first_magnifier_full_handle": [
          [
            27.02564,
            79.40447
          ],
          [
            27.58974,
            79.03226
          ],
          [
            28,
            80.14888
          ],
          [
            28.61538,
            81.76179
          ],
          [
            29.33333,
            84.11911
          ],
          [
            29.38462,
            85.11166
          ],
          [
            29.12821,
            85.85608
          ],
          [
            28.66667,
            85.98015
          ],
          [
            28.10256,
            84.49132
          ],
          [
            27.53846,
            82.5062
          ],
          [
            26.92308,
            80.76923
          ]
        ],
        "second_upper_cat": [
          [
            37.23077,
            50.12407
          ],
          [
            37.58974,
            50.12407
          ],
          [
            38.30769,
            51.48883
          ],
          [
            39.23077,
            51.24069
          ],
          [
            40,
            51.86104
          ],
          [
            40.61538,
            49.25558
          ],
          [
            41.02564,
            48.3871
          ],
          [
            41.28205,
            49.25558
          ],
          [
            41.58974,
            51.48883
          ],
          [
            41.58974,
            53.59801
          ],
          [
            41.94872,
            54.96278
          ],
          [
            41.89744,
            56.94789
          ],
          [
            41.33333,
            58.80893
          ],
          [
            40.87179,
            59.67742
          ],
          [
            40.97436,
            61.29032
          ],
          [
            41.53846,
            60.29777
          ],
          [
            41.94872,
            57.69231
          ],
          [
            42.30769,
            57.3201
          ],
          [
            42.5641,
            58.06452
          ],
          [
            42.61538,
            59.92556
          ],
          [
            42.15385,
            62.40695
          ],
          [
            41.58974,
            62.90323
          ],
          [
            41.84615,
            64.26799
          ],
          [
            41.48718,
            65.88089
          ],
          [
            40.5641,
            66.37717
          ],
          [
            39.69231,
            65.75682
          ],
          [
            39.12821,
            65.75682
          ],
          [
            38.25641,
            66.2531
          ],
          [
            37.38462,
            65.38462
          ],
          [
            36.92308,
            64.14392
          ],
          [
            36.76923,
            62.40695
          ],
          [
            37.12821,
            60.29777
          ],
          [
            37.4359,
            59.18114
          ],
          [
            36.92308,
            57.56824
          ],
          [
            36.76923,
            55.45906
          ],
          [
            36.92308,
            53.72208
          ],
          [
            36.82051,
            51.6129
          ]
        ],
        "second_held_leaf": [
          [
            42.05128,
            57.56824
          ],
          [
            41.89744,
            55.58313
          ],
          [
            42.15385,
            53.59801
          ],
          [
            42.71795,
            52.10918
          ],
          [
            43.23077,
            51.48883
          ],
          [
            43.4359,
            53.59801
          ],
          [
            43.28205,
            55.21092
          ],
          [
            42.82051,
            56.82382
          ],
          [
            42.41026,
            57.69231
          ]
        ],
        "second_lower_cat": [
          [
            37.89744,
            69.85112
          ],
          [
            38.35897,
            69.72705
          ],
          [
            39.17949,
            70.7196
          ],
          [
            40.05128,
            70.59553
          ],
          [
            40.71795,
            71.09181
          ],
          [
            41.4359,
            69.97519
          ],
          [
            41.84615,
            69.85112
          ],
          [
            42.05128,
            71.71216
          ],
          [
            41.89744,
            73.07692
          ],
          [
            42.20513,
            74.68983
          ],
          [
            42.20513,
            76.55087
          ],
          [
            41.94872,
            78.28784
          ],
          [
            41.28205,
            79.65261
          ],
          [
            41.53846,
            81.26551
          ],
          [
            41.74359,
            83.00248
          ],
          [
            41.48718,
            84.49132
          ],
          [
            40.76923,
            85.11166
          ],
          [
            40,
            84.73945
          ],
          [
            39.38462,
            84.98759
          ],
          [
            38.61538,
            84.86352
          ],
          [
            37.94872,
            84.24318
          ],
          [
            37.38462,
            84.61538
          ],
          [
            36.87179,
            83.87097
          ],
          [
            36.82051,
            82.75434
          ],
          [
            37.17949,
            81.01737
          ],
          [
            37.69231,
            79.65261
          ],
          [
            37.23077,
            78.0397
          ],
          [
            37.07692,
            76.4268
          ],
          [
            37.12821,
            74.56576
          ],
          [
            37.53846,
            72.95285
          ],
          [
            37.58974,
            71.21588
          ]
        ],
        "third_head": [
          [
            56.66667,
            52.72953
          ],
          [
            57.17949,
            52.60546
          ],
          [
            58.10256,
            53.97022
          ],
          [
            58.92308,
            53.47395
          ],
          [
            60,
            53.22581
          ],
          [
            60.82051,
            53.97022
          ],
          [
            61.89744,
            52.60546
          ],
          [
            62.51282,
            52.60546
          ],
          [
            62.92308,
            54.09429
          ],
          [
            63.12821,
            57.3201
          ],
          [
            63.23077,
            59.92556
          ],
          [
            63.4359,
            62.03474
          ],
          [
            63.23077,
            64.14392
          ],
          [
            62.61538,
            65.75682
          ],
          [
            61.64103,
            66.99752
          ],
          [
            60.51282,
            67.61787
          ],
          [
            59.33333,
            67.24566
          ],
          [
            58.20513,
            66.50124
          ],
          [
            57.07692,
            65.13648
          ],
          [
            56.51282,
            63.27543
          ],
          [
            56.25641,
            61.16625
          ],
          [
            56.30769,
            58.933
          ],
          [
            56.35897,
            55.95533
          ]
        ],
        "third_body_and_robe": [
          [
            57.33333,
            66.12903
          ],
          [
            62.10256,
            66.50124
          ],
          [
            62.71795,
            68.61042
          ],
          [
            63.58974,
            72.08437
          ],
          [
            63.64103,
            76.17866
          ],
          [
            63.02564,
            78.78412
          ],
          [
            62.10256,
            80.27295
          ],
          [
            59.84615,
            81.01737
          ],
          [
            58.10256,
            79.65261
          ],
          [
            56.66667,
            78.53598
          ],
          [
            55.64103,
            76.4268
          ],
          [
            55.48718,
            73.44913
          ],
          [
            56,
            70.22333
          ]
        ],
        "third_paws_left": [
          [
            56.66667,
            74.8139
          ],
          [
            57.23077,
            74.93797
          ],
          [
            57.89744,
            76.17866
          ],
          [
            58.41026,
            77.29529
          ],
          [
            58.25641,
            78.78412
          ],
          [
            57.69231,
            79.77667
          ],
          [
            56.87179,
            79.40447
          ],
          [
            56.30769,
            77.91563
          ],
          [
            56.20513,
            76.4268
          ]
        ],
        "third_paws_right": [
          [
            62.05128,
            76.30273
          ],
          [
            62.61538,
            75.31017
          ],
          [
            63.17949,
            75.43424
          ],
          [
            63.74359,
            76.55087
          ],
          [
            63.53846,
            78.28784
          ],
          [
            62.92308,
            79.52854
          ],
          [
            62.20513,
            79.40447
          ],
          [
            61.79487,
            78.28784
          ]
        ],
        "third_folded_legs_and_tail": [
          [
            55.17949,
            78.28784
          ],
          [
            54.35897,
            78.0397
          ],
          [
            53.79487,
            79.15633
          ],
          [
            53.53846,
            80.8933
          ],
          [
            53.69231,
            83.12655
          ],
          [
            54.20513,
            84.73945
          ],
          [
            55.02564,
            85.60794
          ],
          [
            56.05128,
            86.22829
          ],
          [
            57.58974,
            86.84864
          ],
          [
            59.02564,
            86.35236
          ],
          [
            60.05128,
            85.23573
          ],
          [
            60.82051,
            86.35236
          ],
          [
            62.15385,
            86.84864
          ],
          [
            63.48718,
            86.47643
          ],
          [
            64.61538,
            85.11166
          ],
          [
            65.4359,
            83.12655
          ],
          [
            65.53846,
            80.76923
          ],
          [
            65.17949,
            79.03226
          ],
          [
            64.20513,
            78.28784
          ],
          [
            63.33333,
            78.66005
          ],
          [
            62.05128,
            80.27295
          ],
          [
            60.51282,
            81.51365
          ],
          [
            59.07692,
            80.27295
          ],
          [
            57.74359,
            79.15633
          ],
          [
            56.41026,
            79.15633
          ]
        ],
        "third_anchor": [
          [
            59.33333,
            69.23077
          ],
          [
            59.79487,
            67.99007
          ],
          [
            60.35897,
            68.23821
          ],
          [
            60.76923,
            69.35484
          ],
          [
            60.5641,
            70.7196
          ],
          [
            60.10256,
            71.33995
          ],
          [
            60.20513,
            72.45658
          ],
          [
            61.28205,
            72.33251
          ],
          [
            61.28205,
            73.69727
          ],
          [
            60.30769,
            73.94541
          ],
          [
            60.35897,
            77.91563
          ],
          [
            61.07692,
            76.67494
          ],
          [
            61.38462,
            76.92308
          ],
          [
            61.53846,
            78.78412
          ],
          [
            60.87179,
            80.64516
          ],
          [
            60,
            81.76179
          ],
          [
            59.07692,
            80.76923
          ],
          [
            58.46154,
            79.15633
          ],
          [
            58.25641,
            77.04715
          ],
          [
            58.66667,
            76.79901
          ],
          [
            59.4359,
            78.41191
          ],
          [
            59.4359,
            73.94541
          ],
          [
            58.51282,
            73.94541
          ],
          [
            58.46154,
            72.45658
          ],
          [
            59.38462,
            72.45658
          ],
          [
            59.38462,
            71.21588
          ],
          [
            58.97436,
            70.22333
          ]
        ],
        "fourth_head": [
          [
            77.74359,
            52.72953
          ],
          [
            78.35897,
            52.60546
          ],
          [
            79.17949,
            53.84615
          ],
          [
            80.30769,
            53.34988
          ],
          [
            81.53846,
            53.84615
          ],
          [
            82.41026,
            52.72953
          ],
          [
            83.07692,
            52.48139
          ],
          [
            83.48718,
            53.59801
          ],
          [
            83.74359,
            56.32754
          ],
          [
            83.79487,
            58.933
          ],
          [
            84.05128,
            61.16625
          ],
          [
            83.84615,
            63.89578
          ],
          [
            83.23077,
            65.75682
          ],
          [
            82.25641,
            67.12159
          ],
          [
            81.12821,
            67.866
          ],
          [
            79.89744,
            67.36973
          ],
          [
            78.71795,
            66.2531
          ],
          [
            77.74359,
            64.88834
          ],
          [
            77.12821,
            62.77916
          ],
          [
            76.97436,
            60.54591
          ],
          [
            77.17949,
            58.06452
          ],
          [
            77.12821,
            55.45906
          ],
          [
            77.4359,
            53.47395
          ]
        ],
        "fourth_body": [
          [
            78.5641,
            66.62531
          ],
          [
            83.02564,
            66.50124
          ],
          [
            83.84615,
            68.85856
          ],
          [
            84.46154,
            72.20844
          ],
          [
            84.87179,
            75.31017
          ],
          [
            84.5641,
            77.79156
          ],
          [
            83.84615,
            79.65261
          ],
          [
            82.41026,
            81.14144
          ],
          [
            80.82051,
            81.01737
          ],
          [
            79.38462,
            79.65261
          ],
          [
            78,
            78.78412
          ],
          [
            77.12821,
            76.55087
          ],
          [
            77.07692,
            73.69727
          ],
          [
            77.64103,
            69.72705
          ]
        ],
        "fourth_paws": [
          [
            78.97436,
            76.67494
          ],
          [
            79.64103,
            76.17866
          ],
          [
            80.30769,
            76.79901
          ],
          [
            80.97436,
            77.29529
          ],
          [
            81.38462,
            76.79901
          ],
          [
            82.15385,
            76.30273
          ],
          [
            82.92308,
            76.55087
          ],
          [
            83.38462,
            77.66749
          ],
          [
            83.12821,
            79.15633
          ],
          [
            82.51282,
            80.02481
          ],
          [
            81.69231,
            80.02481
          ],
          [
            81.02564,
            79.40447
          ],
          [
            80.35897,
            79.90074
          ],
          [
            79.58974,
            79.2804
          ],
          [
            79.07692,
            78.28784
          ]
        ],
        "fourth_folded_legs_and_tail": [
          [
            77.4359,
            78.53598
          ],
          [
            76.5641,
            77.66749
          ],
          [
            75.84615,
            77.91563
          ],
          [
            75.23077,
            79.2804
          ],
          [
            74.92308,
            81.14144
          ],
          [
            75.07692,
            83.62283
          ],
          [
            75.58974,
            85.11166
          ],
          [
            76.5641,
            85.73201
          ],
          [
            77.79487,
            86.47643
          ],
          [
            79.17949,
            86.47643
          ],
          [
            80.30769,
            85.60794
          ],
          [
            81.12821,
            84.36725
          ],
          [
            81.89744,
            85.85608
          ],
          [
            83.17949,
            86.6005
          ],
          [
            84.46154,
            86.10422
          ],
          [
            85.53846,
            84.86352
          ],
          [
            86.30769,
            83.25062
          ],
          [
            86.5641,
            81.01737
          ],
          [
            86.15385,
            79.2804
          ],
          [
            85.4359,
            78.53598
          ],
          [
            84.35897,
            78.53598
          ],
          [
            83.28205,
            79.77667
          ],
          [
            82.25641,
            81.01737
          ],
          [
            81.07692,
            81.63772
          ],
          [
            79.84615,
            80.39702
          ],
          [
            78.76923,
            79.2804
          ]
        ],
        "first_magnifier_rim_and_glass": [
          [
            28.35897,
            74.56576
          ],
          [
            28.32564,
            75.57444
          ],
          [
            28.22615,
            76.55955
          ],
          [
            28.06256,
            77.49504
          ],
          [
            27.84,
            78.35732
          ],
          [
            27.56308,
            79.12779
          ],
          [
            27.23846,
            79.78536
          ],
          [
            26.87487,
            80.3139
          ],
          [
            26.48103,
            80.70099
          ],
          [
            26.06615,
            80.93797
          ],
          [
            25.64103,
            81.01737
          ],
          [
            25.2159,
            80.93797
          ],
          [
            24.80103,
            80.70099
          ],
          [
            24.40718,
            80.3139
          ],
          [
            24.04359,
            79.78536
          ],
          [
            23.71897,
            79.12779
          ],
          [
            23.44205,
            78.35732
          ],
          [
            23.21949,
            77.49504
          ],
          [
            23.0559,
            76.55955
          ],
          [
            22.95641,
            75.57444
          ],
          [
            22.92308,
            74.56576
          ],
          [
            22.95641,
            73.55707
          ],
          [
            23.0559,
            72.57196
          ],
          [
            23.21949,
            71.63648
          ],
          [
            23.44205,
            70.77419
          ],
          [
            23.71897,
            70.00372
          ],
          [
            24.04359,
            69.34615
          ],
          [
            24.40718,
            68.81762
          ],
          [
            24.80103,
            68.43052
          ],
          [
            25.2159,
            68.19355
          ],
          [
            25.64103,
            68.11414
          ],
          [
            26.06615,
            68.19355
          ],
          [
            26.48103,
            68.43052
          ],
          [
            26.87487,
            68.81762
          ],
          [
            27.23846,
            69.34615
          ],
          [
            27.56308,
            70.00372
          ],
          [
            27.84,
            70.77419
          ],
          [
            28.06256,
            71.63648
          ],
          [
            28.22615,
            72.57196
          ],
          [
            28.32564,
            73.55707
          ]
        ],
        "third_loose_rope_left": [
          [
            57.07692,
            59.05707
          ],
          [
            55.48718,
            58.43672
          ],
          [
            53.64103,
            59.05707
          ],
          [
            52.41026,
            60.79404
          ],
          [
            51.64103,
            62.90323
          ],
          [
            51.69231,
            65.01241
          ],
          [
            52.20513,
            66.62531
          ],
          [
            53.64103,
            67.24566
          ],
          [
            55.17949,
            66.99752
          ],
          [
            55.69231,
            68.23821
          ],
          [
            55.38462,
            70.22333
          ],
          [
            54.71795,
            72.20844
          ],
          [
            54.25641,
            74.19355
          ],
          [
            54.5641,
            75.68238
          ],
          [
            55.79487,
            76.30273
          ],
          [
            56.46154,
            76.92308
          ],
          [
            56.66667,
            75.93052
          ],
          [
            55.38462,
            74.8139
          ],
          [
            55.02564,
            74.19355
          ],
          [
            55.53846,
            72.20844
          ],
          [
            56.30769,
            69.85112
          ],
          [
            56.41026,
            67.99007
          ],
          [
            56.10256,
            66.50124
          ],
          [
            55.38462,
            65.63275
          ],
          [
            53.79487,
            65.88089
          ],
          [
            52.71795,
            65.50868
          ],
          [
            52.25641,
            64.14392
          ],
          [
            52.46154,
            62.65509
          ],
          [
            53.38462,
            60.79404
          ],
          [
            54.46154,
            60.1737
          ],
          [
            55.69231,
            60.04963
          ],
          [
            57.02564,
            60.54591
          ]
        ],
        "third_loose_rope_right": [
          [
            62.76923,
            64.88834
          ],
          [
            63.94872,
            63.3995
          ],
          [
            65.17949,
            62.40695
          ],
          [
            66.25641,
            62.90323
          ],
          [
            66.92308,
            64.6402
          ],
          [
            66.97436,
            66.62531
          ],
          [
            66.61538,
            68.48635
          ],
          [
            65.74359,
            69.85112
          ],
          [
            64.30769,
            70.96774
          ],
          [
            62.71795,
            72.08437
          ],
          [
            62.5641,
            73.07692
          ],
          [
            64.05128,
            72.58065
          ],
          [
            65.74359,
            71.46402
          ],
          [
            66.87179,
            69.85112
          ],
          [
            67.48718,
            67.61787
          ],
          [
            67.64103,
            65.63275
          ],
          [
            67.38462,
            63.64764
          ],
          [
            66.71795,
            62.03474
          ],
          [
            65.84615,
            61.53846
          ],
          [
            64.97436,
            61.53846
          ],
          [
            63.84615,
            62.40695
          ],
          [
            62.61538,
            63.77171
          ]
        ]
      }
    }
  },
  "inscriptions": [
    {
      "id": "S01-inscription-1",
      "scene": "S01",
      "labelKey": "安那（Āna）：入息",
      "left": 24.81891170476697,
      "top": 19.5,
      "width": 39.47305732766259,
      "size": 3.2,
      "sizes": {
        "en": 2.7,
        "ja": 2.8
      },
      "kind": "glow",
      "color": "#263c24",
      "backgroundZone": [
        5.082383040935678,
        15,
        44.55544036859826,
        24
      ]
    },
    {
      "id": "S01-inscription-2",
      "scene": "S01",
      "labelKey": "般那（Apāna）：出息",
      "left": 75.18108829523302,
      "top": 19.5,
      "width": 39.47305732766259,
      "size": 3.2,
      "sizes": {
        "en": 2.7,
        "ja": 2.8
      },
      "kind": "glow",
      "color": "#263c24",
      "backgroundZone": [
        55.44455963140174,
        15,
        94.91761695906433,
        24
      ]
    },
    {
      "id": "S04-inscription-1",
      "scene": "S04",
      "labelKey": "知息長",
      "left": 12.568652534113065,
      "top": 20.5,
      "width": 19.055958709906076,
      "size": 3.4,
      "sizes": {
        "en": 2.4,
        "ja": 2.7
      },
      "kind": "glow",
      "color": "#263c24",
      "backgroundZone": [
        3.0406731791600268,
        14.5,
        22.0966318890661,
        26.5
      ]
    },
    {
      "id": "S04-inscription-2",
      "scene": "S04",
      "labelKey": "知息短",
      "left": 37.477512847776005,
      "top": 20.5,
      "width": 19.055958709906076,
      "size": 3.4,
      "sizes": {
        "en": 2.4,
        "ja": 2.7
      },
      "kind": "glow",
      "color": "#263c24",
      "backgroundZone": [
        27.94953349282296,
        14.5,
        47.00549220272904,
        26.5
      ]
    },
    {
      "id": "S04-inscription-3",
      "scene": "S04",
      "labelKey": "覺一切身",
      "left": 63.33917109693425,
      "top": 20.5,
      "width": 19.055958709906076,
      "size": 3.4,
      "sizes": {
        "en": 2.4,
        "ja": 2.7
      },
      "kind": "glow",
      "color": "#263c24",
      "backgroundZone": [
        53.81119174198121,
        14.5,
        72.86715045188728,
        26.5
      ],
      "languages": {
        "ja": {
          "top": 22,
          "backgroundZone": [
            53.81119174198121,
            13.4,
            72.86715045188728,
            28.5
          ]
        }
      }
    },
    {
      "id": "S04-inscription-4",
      "scene": "S04",
      "labelKey": "身行息",
      "left": 88.79248737373737,
      "top": 20.5,
      "width": 19.055958709906076,
      "size": 3.4,
      "sizes": {
        "en": 2.4,
        "ja": 2.7
      },
      "kind": "glow",
      "color": "#263c24",
      "backgroundZone": [
        79.26450801878433,
        14.5,
        98.32046672869042,
        26.5
      ]
    },
    {
      "id": "S05-inscription-1",
      "scene": "S05",
      "labelKey": "覺知喜",
      "left": 12.568652534113065,
      "top": 20.5,
      "width": 19.055958709906076,
      "size": 3.4,
      "sizes": {
        "en": 2.4,
        "ja": 2.7
      },
      "kind": "glow",
      "color": "#263c24",
      "backgroundZone": [
        3.0406731791600268,
        14.5,
        22.0966318890661,
        26.5
      ]
    },
    {
      "id": "S05-inscription-2",
      "scene": "S05",
      "labelKey": "覺知樂",
      "left": 37.477512847776005,
      "top": 20.5,
      "width": 19.055958709906076,
      "size": 3.4,
      "sizes": {
        "en": 2.4,
        "ja": 2.7
      },
      "kind": "glow",
      "color": "#263c24",
      "backgroundZone": [
        27.94953349282296,
        14.5,
        47.00549220272904,
        26.5
      ]
    },
    {
      "id": "S05-inscription-3",
      "scene": "S05",
      "labelKey": "覺知心行",
      "left": 63.33917109693425,
      "top": 20.5,
      "width": 19.055958709906076,
      "size": 3.4,
      "sizes": {
        "en": 2.4,
        "ja": 2.7
      },
      "kind": "glow",
      "color": "#263c24",
      "backgroundZone": [
        53.81119174198121,
        14.5,
        72.86715045188728,
        26.5
      ]
    },
    {
      "id": "S05-inscription-4",
      "scene": "S05",
      "labelKey": "心行息",
      "left": 88.79248737373737,
      "top": 20.5,
      "width": 19.055958709906076,
      "size": 3.4,
      "sizes": {
        "en": 2.4,
        "ja": 2.7
      },
      "kind": "glow",
      "color": "#263c24",
      "backgroundZone": [
        79.26450801878433,
        14.5,
        98.32046672869042,
        26.5
      ]
    },
    {
      "id": "S06-inscription-1",
      "scene": "S06",
      "labelKey": "覺知心",
      "left": 12.568652534113065,
      "top": 20.5,
      "width": 19.055958709906076,
      "size": 3.4,
      "sizes": {
        "en": 2.4,
        "ja": 2.7
      },
      "kind": "glow",
      "color": "#263c24",
      "backgroundZone": [
        3.0406731791600268,
        14.5,
        22.0966318890661,
        26.5
      ]
    },
    {
      "id": "S06-inscription-2",
      "scene": "S06",
      "labelKey": "令心喜",
      "left": 37.477512847776005,
      "top": 20.5,
      "width": 19.055958709906076,
      "size": 3.4,
      "sizes": {
        "en": 2.4,
        "ja": 2.7
      },
      "kind": "glow",
      "color": "#263c24",
      "backgroundZone": [
        27.94953349282296,
        14.5,
        47.00549220272904,
        26.5
      ]
    },
    {
      "id": "S06-inscription-3",
      "scene": "S06",
      "labelKey": "令心攝",
      "left": 63.33917109693425,
      "top": 20.5,
      "width": 19.055958709906076,
      "size": 3.4,
      "sizes": {
        "en": 2.4,
        "ja": 2.7
      },
      "kind": "glow",
      "color": "#263c24",
      "backgroundZone": [
        53.81119174198121,
        14.5,
        72.86715045188728,
        26.5
      ]
    },
    {
      "id": "S06-inscription-4",
      "scene": "S06",
      "labelKey": "令心解脫",
      "left": 82.5993007930179,
      "top": 26.5,
      "width": 9.936321327308168,
      "size": 3.4,
      "sizes": {
        "en": 2.4,
        "ja": 2.7
      },
      "kind": "glow",
      "color": "#263c24",
      "backgroundZone": [
        77.6311401293638,
        15.5,
        89.06471535530747,
        33.5
      ]
    },
    {
      "id": "S09-inscription-1",
      "scene": "S09",
      "labelKey": "論師實修手記",
      "left": 79.94507797270954,
      "top": 42.5,
      "width": 10.889119262803472,
      "size": 3.4,
      "sizes": {
        "en": 2.2,
        "ja": 2.5
      },
      "kind": "paper",
      "safeBox": [
        74.50051834130781,
        27,
        85.38963760411129,
        58
      ]
    },
    {
      "id": "S10-inscription-1",
      "scene": "S10",
      "labelKey": "穩固坐姿",
      "left": 12.296424552542979,
      "top": 18.5,
      "width": 19.055958709906076,
      "size": 3.2,
      "sizes": {
        "en": 2.3,
        "ja": 2.5
      },
      "kind": "glow",
      "color": "#263c24",
      "backgroundZone": [
        2.768445197589941,
        13,
        21.82440390749602,
        24
      ]
    },
    {
      "id": "S10-inscription-2",
      "scene": "S10",
      "labelKey": "中軸對齊",
      "left": 37.34139885699096,
      "top": 18.5,
      "width": 19.055958709906076,
      "size": 3.2,
      "sizes": {
        "en": 2.3,
        "ja": 2.5
      },
      "kind": "glow",
      "color": "#263c24",
      "backgroundZone": [
        27.813419502037927,
        13,
        46.869378211944,
        24
      ]
    },
    {
      "id": "S10-inscription-3",
      "scene": "S10",
      "labelKey": "微調五官",
      "left": 63.20305710614921,
      "top": 18.5,
      "width": 19.055958709906076,
      "size": 3.2,
      "sizes": {
        "en": 2.3,
        "ja": 2.5
      },
      "kind": "glow",
      "color": "#263c24",
      "backgroundZone": [
        50.17507775119618,
        13,
        76.23103646110225,
        24
      ],
      "languages": {
        "ja": {
          "width": 26
        }
      }
    },
    {
      "id": "S10-inscription-4",
      "scene": "S10",
      "labelKey": "徐徐而轉",
      "left": 89.06471535530747,
      "top": 18.5,
      "width": 19.055958709906076,
      "size": 3.2,
      "sizes": {
        "en": 2.3,
        "ja": 2.5
      },
      "kind": "glow",
      "color": "#263c24",
      "backgroundZone": [
        79.53673600035442,
        13,
        98.5926947102605,
        24
      ]
    },
    {
      "id": "S11-inscription-1",
      "scene": "S11",
      "labelKey": "數息：數數降噪",
      "left": 16.65207225766437,
      "top": 23.5,
      "width": 25.861658249158246,
      "size": 3.2,
      "sizes": {
        "en": 2.4,
        "ja": 2.6
      },
      "kind": "glow",
      "color": "#263c24",
      "backgroundZone": [
        3.721243133085244,
        16,
        29.582901382243488,
        31
      ]
    },
    {
      "id": "S11-inscription-2",
      "scene": "S11",
      "labelKey": "隨息：跟隨呼吸",
      "left": 49.591658027644876,
      "top": 23.5,
      "width": 25.861658249158246,
      "size": 3.2,
      "sizes": {
        "en": 2.4,
        "ja": 2.6
      },
      "kind": "glow",
      "color": "#263c24",
      "backgroundZone": [
        36.66082890306575,
        16,
        62.522487152223995,
        31
      ]
    },
    {
      "id": "S11-inscription-3",
      "scene": "S11",
      "labelKey": "止：正念就緒",
      "left": 84.70906765018607,
      "top": 23.5,
      "width": 25.861658249158246,
      "size": 3.2,
      "sizes": {
        "en": 2.4,
        "ja": 2.6
      },
      "kind": "glow",
      "color": "#263c24",
      "backgroundZone": [
        71.77823852560694,
        16,
        97.6398967747652,
        31
      ]
    },
    {
      "id": "S11-inscription-4",
      "scene": "S11",
      "labelKey": "1",
      "left": 24.342512737019327,
      "top": 37.1,
      "width": 2.994507797270955,
      "size": 2.4,
      "sizes": {
        "en": 2.4,
        "ja": 2.4
      },
      "kind": "paper",
      "safeBox": [
        22.845258838383845,
        35.1,
        25.839766635654794,
        39.1
      ]
    },
    {
      "id": "S11-inscription-5",
      "scene": "S11",
      "labelKey": "2",
      "left": 28.970388423710798,
      "top": 37.1,
      "width": 2.994507797270955,
      "size": 2.4,
      "sizes": {
        "en": 2.4,
        "ja": 2.4
      },
      "kind": "paper",
      "safeBox": [
        27.47313452507532,
        35.1,
        30.46764232234628,
        39.1
      ]
    },
    {
      "id": "S11-inscription-6",
      "scene": "S11",
      "labelKey": "3",
      "left": 24.342512737019327,
      "top": 43.5,
      "width": 2.994507797270955,
      "size": 2.4,
      "sizes": {
        "en": 2.4,
        "ja": 2.4
      },
      "kind": "paper",
      "safeBox": [
        22.845258838383845,
        41.5,
        25.839766635654794,
        45.5
      ]
    },
    {
      "id": "S11-inscription-7",
      "scene": "S11",
      "labelKey": "4",
      "left": 28.970388423710798,
      "top": 43.5,
      "width": 2.994507797270955,
      "size": 2.4,
      "sizes": {
        "en": 2.4,
        "ja": 2.4
      },
      "kind": "paper",
      "safeBox": [
        27.47313452507532,
        41.5,
        30.46764232234628,
        45.5
      ]
    },
    {
      "id": "S11-inscription-8",
      "scene": "S11",
      "labelKey": "5",
      "left": 24.342512737019327,
      "top": 49.900000000000006,
      "width": 2.994507797270955,
      "size": 2.4,
      "sizes": {
        "en": 2.4,
        "ja": 2.4
      },
      "kind": "paper",
      "safeBox": [
        22.845258838383845,
        47.900000000000006,
        25.839766635654794,
        51.900000000000006
      ]
    },
    {
      "id": "S11-inscription-9",
      "scene": "S11",
      "labelKey": "6",
      "left": 28.970388423710798,
      "top": 49.900000000000006,
      "width": 2.994507797270955,
      "size": 2.4,
      "sizes": {
        "en": 2.4,
        "ja": 2.4
      },
      "kind": "paper",
      "safeBox": [
        27.47313452507532,
        47.900000000000006,
        30.46764232234628,
        51.900000000000006
      ]
    },
    {
      "id": "S11-inscription-10",
      "scene": "S11",
      "labelKey": "7",
      "left": 24.342512737019327,
      "top": 56.300000000000004,
      "width": 2.994507797270955,
      "size": 2.4,
      "sizes": {
        "en": 2.4,
        "ja": 2.4
      },
      "kind": "paper",
      "safeBox": [
        22.845258838383845,
        54.300000000000004,
        25.839766635654794,
        58.300000000000004
      ]
    },
    {
      "id": "S11-inscription-11",
      "scene": "S11",
      "labelKey": "8",
      "left": 28.970388423710798,
      "top": 56.300000000000004,
      "width": 2.994507797270955,
      "size": 2.4,
      "sizes": {
        "en": 2.4,
        "ja": 2.4
      },
      "kind": "paper",
      "safeBox": [
        27.47313452507532,
        54.300000000000004,
        30.46764232234628,
        58.300000000000004
      ]
    },
    {
      "id": "S11-inscription-12",
      "scene": "S11",
      "labelKey": "9",
      "left": 24.342512737019327,
      "top": 62.7,
      "width": 2.994507797270955,
      "size": 2.4,
      "sizes": {
        "en": 2.4,
        "ja": 2.4
      },
      "kind": "paper",
      "safeBox": [
        22.845258838383845,
        60.7,
        25.839766635654794,
        64.7
      ]
    },
    {
      "id": "S11-inscription-13",
      "scene": "S11",
      "labelKey": "10",
      "left": 28.970388423710798,
      "top": 62.7,
      "width": 2.994507797270955,
      "size": 2.4,
      "sizes": {
        "en": 2.4,
        "ja": 2.4
      },
      "kind": "paper",
      "safeBox": [
        27.47313452507532,
        60.7,
        30.46764232234628,
        64.7
      ]
    },
    {
      "id": "S07-inscription-1",
      "scene": "S07",
      "labelKey": "觀無常",
      "left": 12.568652534113065,
      "top": 20.5,
      "width": 19.055958709906076,
      "size": 3.4,
      "sizes": {
        "en": 2.4,
        "ja": 2.7
      },
      "kind": "glow",
      "color": "#263c24",
      "backgroundZone": [
        3.0406731791600268,
        14.5,
        22.0966318890661,
        26.5
      ]
    },
    {
      "id": "S07-inscription-2",
      "scene": "S07",
      "labelKey": "觀斷",
      "left": 37.477512847776005,
      "top": 20.5,
      "width": 19.055958709906076,
      "size": 3.4,
      "sizes": {
        "en": 2.4,
        "ja": 2.7
      },
      "kind": "glow",
      "color": "#263c24",
      "backgroundZone": [
        27.94953349282296,
        14.5,
        47.00549220272904,
        26.5
      ]
    },
    {
      "id": "S07-inscription-3",
      "scene": "S07",
      "labelKey": "觀無欲",
      "left": 63.33917109693425,
      "top": 20.5,
      "width": 19.055958709906076,
      "size": 3.4,
      "sizes": {
        "en": 2.4,
        "ja": 2.7
      },
      "kind": "glow",
      "color": "#263c24",
      "backgroundZone": [
        53.81119174198121,
        14.5,
        72.86715045188728,
        26.5
      ]
    },
    {
      "id": "S07-inscription-4",
      "scene": "S07",
      "labelKey": "觀滅",
      "left": 88.79248737373737,
      "top": 20.5,
      "width": 19.055958709906076,
      "size": 3.4,
      "sizes": {
        "en": 2.4,
        "ja": 2.7
      },
      "kind": "glow",
      "color": "#263c24",
      "backgroundZone": [
        79.26450801878433,
        14.5,
        98.32046672869042,
        26.5
      ]
    },
    {
      "id": "S02-inscription-1",
      "scene": "S02",
      "labelKey": "1 持戒無悔",
      "left": 19.76227694710261,
      "top": 38.835,
      "width": 26.88251318004607,
      "size": 2.9,
      "sizes": {
        "en": 2,
        "ja": 2.1
      },
      "kind": "paper",
      "safeBox": [
        6.321020357079573,
        35.36,
        33.20353353712564,
        42.31
      ]
    },
    {
      "id": "S02-inscription-2",
      "scene": "S02",
      "labelKey": "2 少欲少務",
      "left": 80.47592253677122,
      "top": 38.835,
      "width": 27.086684166223634,
      "size": 2.9,
      "sizes": {
        "en": 2,
        "ja": 2.1
      },
      "kind": "paper",
      "safeBox": [
        66.9325804536594,
        35.36,
        94.01926461988305,
        42.31
      ]
    },
    {
      "id": "S02-inscription-3",
      "scene": "S02",
      "labelKey": "3 飲食知量",
      "left": 21.27994794435584,
      "top": 66.15,
      "width": 21.778238525606945,
      "size": 2.9,
      "sizes": {
        "en": 2,
        "ja": 2.1
      },
      "kind": "paper",
      "safeBox": [
        10.39082868155237,
        62.4,
        32.16906720715931,
        69.9
      ]
    },
    {
      "id": "S02-inscription-4",
      "scene": "S02",
      "labelKey": "4 警策清醒",
      "left": 79.26450801878433,
      "top": 66.45,
      "width": 23.411606415027464,
      "size": 2.9,
      "sizes": {
        "en": 2,
        "ja": 2.1
      },
      "kind": "paper",
      "safeBox": [
        67.5587048112706,
        62.9,
        90.97031122629807,
        70.0
      ]
    },
    {
      "id": "S02-inscription-5",
      "scene": "S02",
      "labelKey": "5 空閑寂靜",
      "left": 50.0,
      "top": 66.35,
      "width": 22.322694488747118,
      "size": 2.9,
      "sizes": {
        "en": 2,
        "ja": 2.1
      },
      "kind": "paper",
      "safeBox": [
        38.838652755626434,
        62.8,
        61.16134724437355,
        69.89999999999999
      ]
    },
    {
      "id": "S08-inscription-1",
      "scene": "S08",
      "labelKey": "先止後觀",
      "left": 9.584615043825572,
      "top": 15.75682382133995,
      "width": 18.986156663349643,
      "size": 3.2,
      "sizes": {
        "en": 2.1,
        "ja": 2.3
      },
      "kind": "paper",
      "color": "#263c24",
      "safeBox": [
        0.09153671215075576,
        11.166253101736972,
        19.0776933755004,
        20.34739454094293
      ],
      "fullWidePaperBox": [
        348.2667,
        120.5955,
        712.6072,
        219.7519
      ],
      "paperFieldKey": "title-first",
      "languages": {}
    },
    {
      "id": "S08-inscription-2",
      "scene": "S08",
      "labelKey": "先觀後止",
      "left": 36.28389785166102,
      "top": 15.75682382133995,
      "width": 18.497542337454615,
      "size": 3.2,
      "sizes": {
        "en": 2.1,
        "ja": 2.3
      },
      "kind": "paper",
      "color": "#263c24",
      "safeBox": [
        27.035126682933708,
        11.166253101736972,
        45.532669020388326,
        20.34739454094293
      ],
      "fullWidePaperBox": [
        865.3087,
        120.5955,
        1220.2728,
        219.7519
      ],
      "paperFieldKey": "title-second",
      "languages": {}
    },
    {
      "id": "S08-inscription-3",
      "scene": "S08",
      "labelKey": "掉亂後止",
      "left": 63.22748782244397,
      "top": 15.75682382133995,
      "width": 19.33516689613181,
      "size": 3.2,
      "sizes": {
        "en": 2.1,
        "ja": 2.3
      },
      "kind": "paper",
      "color": "#263c24",
      "safeBox": [
        53.559904374378064,
        11.166253101736972,
        72.89507127050987,
        20.34739454094293
      ],
      "fullWidePaperBox": [
        1374.3138,
        120.5955,
        1745.3518,
        219.7519
      ],
      "paperFieldKey": "title-third",
      "languages": {
        "en": {
          "shortLandscape": {
            "top": 16.682749747265877
          }
        }
      }
    },
    {
      "id": "S08-inscription-4",
      "scene": "S08",
      "labelKey": "止觀並行",
      "left": 90.31068188633978,
      "top": 16.563275434243174,
      "width": 18.776750523680345,
      "size": 3.2,
      "sizes": {
        "en": 2.1,
        "ja": 2.3
      },
      "kind": "paper",
      "color": "#263c24",
      "languages": {
        "en": {
          "lineHeight": 0.98,
          "top": 17.026238397206136,
          "shortLandscape": {
            "left": 90.97380132862588,
            "top": 16.62531017369727,
            "width": 22.057446711832675,
            "safeBox": [
              79.94507797270956,
              12.40694789081886,
              102.00252468454222,
              20.843672456575682
            ]
          }
        }
      },
      "safeBox": [
        80.9223066244996,
        10.297766749379653,
        99.69905714817995,
        22.8287841191067
      ],
      "fullWidePaperBox": [
        1899.3928,
        111.2159,
        2259.7149,
        246.5509
      ],
      "paperFieldKey": "title-fourth",
      "paperResponsiveMeasurement": "Short landscape only uses the actual wider cream interior [1404,100,1720,168] of the same title plaque; Pad keeps central-safe base rectangle."
    },
    {
      "id": "S08-inscription-5",
      "scene": "S08",
      "labelKey": "止（Samatha）",
      "left": 9.514812997269146,
      "top": 29.094292803970223,
      "width": 18.00892801155959,
      "size": 2,
      "sizes": {
        "en": 1.8,
        "ja": 2.1
      },
      "kind": "paper",
      "safeBox": [
        0.5103489914893515,
        26.054590570719604,
        18.51927700304894,
        32.13399503722084
      ],
      "languages": {
        "en": {
          "lineHeight": 1
        },
        "ja": {
          "top": 29.64984835952578
        }
      },
      "fontFeatures": "\"palt\" 1",
      "fullWidePaperBox": [
        356.3036,
        281.3896,
        701.8913,
        347.0471
      ],
      "paperFieldKey": "serenity-first",
      "text": {
        "zh-Hant": "止",
        "zh-Hans": "止",
        "en": "Serenity",
        "ja": {
          "text": "止",
          "html": "<ruby>止<rt>し</rt></ruby>"
        }
      }
    },
    {
      "id": "S08-inscription-6",
      "scene": "S08",
      "labelKey": "觀（Vipassana）",
      "left": 9.514812997269146,
      "top": 41.99751861042184,
      "width": 18.00892801155959,
      "size": 2,
      "sizes": {
        "en": 1.8,
        "ja": 2.1
      },
      "kind": "paper",
      "safeBox": [
        0.5103489914893515,
        39.08188585607941,
        18.51927700304894,
        44.913151364764275
      ],
      "languages": {
        "en": {
          "lineHeight": 1
        },
        "ja": {
          "top": 42.5530741659774
        }
      },
      "fontFeatures": "\"palt\" 1",
      "fullWidePaperBox": [
        356.3036,
        422.0844,
        701.8913,
        485.062
      ],
      "paperFieldKey": "discernment-first",
      "text": {
        "zh-Hant": "觀",
        "zh-Hans": "观",
        "en": "Discernment",
        "ja": {
          "text": "観",
          "html": "<ruby>観<rt>かん</rt></ruby>"
        }
      }
    },
    {
      "id": "S08-inscription-7",
      "scene": "S08",
      "labelKey": "觀（Vipassana）",
      "left": 36.45840296805209,
      "top": 29.094292803970223,
      "width": 20.382197594478296,
      "size": 2,
      "sizes": {
        "en": 1.8,
        "ja": 2.1
      },
      "kind": "paper",
      "safeBox": [
        26.267304170812942,
        26.054590570719604,
        46.64950176529124,
        32.13399503722084
      ],
      "languages": {
        "en": {
          "lineHeight": 1
        },
        "ja": {
          "top": 29.64984835952578
        }
      },
      "fullWidePaperBox": [
        850.5744,
        281.3896,
        1241.7046,
        347.0471
      ],
      "paperFieldKey": "discernment-second",
      "text": {
        "zh-Hant": "觀",
        "zh-Hans": "观",
        "en": "Discernment",
        "ja": {
          "text": "観",
          "html": "<ruby>観<rt>かん</rt></ruby>"
        }
      }
    },
    {
      "id": "S08-inscription-8",
      "scene": "S08",
      "labelKey": "止（Samatha）",
      "left": 36.45840296805209,
      "top": 41.99751861042184,
      "width": 20.382197594478296,
      "size": 2,
      "sizes": {
        "en": 1.8,
        "ja": 2.1
      },
      "kind": "paper",
      "safeBox": [
        26.267304170812942,
        39.08188585607941,
        46.64950176529124,
        44.913151364764275
      ],
      "languages": {
        "en": {
          "lineHeight": 1
        },
        "ja": {
          "top": 42.5530741659774
        }
      },
      "fullWidePaperBox": [
        850.5744,
        422.0844,
        1241.7046,
        485.062
      ],
      "paperFieldKey": "serenity-second",
      "text": {
        "zh-Hant": "止",
        "zh-Hans": "止",
        "en": "Serenity",
        "ja": {
          "text": "止",
          "html": "<ruby>止<rt>し</rt></ruby>"
        }
      }
    },
    {
      "id": "S08-inscription-9",
      "scene": "S08",
      "labelKey": "掉亂心",
      "left": 63.64630010178255,
      "top": 29.094292803970223,
      "width": 20.59160373414759,
      "size": 2,
      "sizes": {
        "en": 1.8,
        "ja": 2.1
      },
      "kind": "paper",
      "safeBox": [
        53.35049823470876,
        26.054590570719604,
        73.94210196885635,
        32.13399503722084
      ],
      "languages": {
        "en": {
          "lineHeight": 1
        },
        "ja": {
          "top": 29.64984835952578
        }
      },
      "fullWidePaperBox": [
        1370.2954,
        281.3896,
        1765.4441,
        347.0471
      ],
      "paperFieldKey": "restlessness-third"
    },
    {
      "id": "S08-inscription-10",
      "scene": "S08",
      "labelKey": "止（Samatha）",
      "left": 63.64630010178255,
      "top": 41.99751861042184,
      "width": 20.59160373414759,
      "size": 2,
      "sizes": {
        "en": 1.8,
        "ja": 2.1
      },
      "kind": "paper",
      "safeBox": [
        53.35049823470876,
        39.08188585607941,
        73.94210196885635,
        44.913151364764275
      ],
      "languages": {
        "en": {
          "lineHeight": 1
        },
        "ja": {
          "top": 42.5530741659774
        }
      },
      "fullWidePaperBox": [
        1370.2954,
        422.0844,
        1765.4441,
        485.062
      ],
      "paperFieldKey": "serenity-third",
      "text": {
        "zh-Hant": "止",
        "zh-Hans": "止",
        "en": "Serenity",
        "ja": {
          "text": "止",
          "html": "<ruby>止<rt>し</rt></ruby>"
        }
      }
    },
    {
      "id": "S08-inscription-11",
      "scene": "S08",
      "labelKey": "止（Samatha）",
      "left": 90.90399928206946,
      "top": 34.42928039702234,
      "width": 15.496054335528019,
      "size": 2.3,
      "sizes": {
        "en": 1.9,
        "ja": 2.1
      },
      "kind": "paper",
      "color": "#263c24",
      "safeBox": [
        83.15597211430546,
        31.63771712158809,
        98.65202644983346,
        37.220843672456574
      ],
      "fullWidePaperBox": [
        1942.2564102564104,
        341.6873449131514,
        2239.622564102564,
        401.98511166253104
      ],
      "paperFieldKey": "serenity-fourth",
      "languages": {
        "ja": {
          "top": 34.984835952577896
        }
      },
      "text": {
        "zh-Hant": "止",
        "zh-Hans": "止",
        "en": "Serenity",
        "ja": {
          "text": "止",
          "html": "<ruby>止<rt>し</rt></ruby>"
        }
      },
      "paperFitMeasurement": "Actual rounded cream fill [1450,255,1672,300], min nativeRGB248/226/175 over all9990pixels, no edge/background; original JA position/font retained."
    },
    {
      "id": "S08-inscription-12",
      "scene": "S08",
      "labelKey": "觀（Vipassana）",
      "left": 90.90399928206946,
      "top": 44.91315136476427,
      "width": 15.496054335528019,
      "size": 2.3,
      "sizes": {
        "en": 1.9,
        "ja": 2.1
      },
      "kind": "paper",
      "color": "#263c24",
      "safeBox": [
        83.15597211430546,
        42.18362282878412,
        98.65202644983346,
        47.64267990074442
      ],
      "fullWidePaperBox": [
        1942.2564102564104,
        455.5831265508685,
        2239.622564102564,
        514.5409429280397
      ],
      "paperFieldKey": "discernment-fourth",
      "languages": {
        "ja": {
          "top": 45.468706920319825,
          "shortLandscape": {
            "top": 45.190929142542046
          }
        }
      },
      "text": {
        "zh-Hant": "觀",
        "zh-Hans": "观",
        "en": "Discernment",
        "ja": {
          "text": "観",
          "html": "<ruby>観<rt>かん</rt></ruby>"
        }
      },
      "paperFitMeasurement": "Actual cream interior [1450,340,1672,384], source-pixel verified; full Japanese base/ruby at original font."
    }
  ],
  "teaching": [
    {
      "scene": "S03",
      "overlayId": "S03-0",
      "x": 9.601367534999117,
      "y": 65.2,
      "width": 13,
      "languages": {
        "en": {
          "fontSizeCqw": 2.6,
          "width": 16,
          "x": 6.443522948786108,
          "y": 65.2
        },
        "ja": {
          "fontSizeCqw": 3.5,
          "width": 15,
          "x": 9.165802764486974,
          "y": 65.2
        },
        "zh-Hant": {
          "shortLandscape": {
            "y": 64.69
          }
        }
      },
      "align": "left"
    },
    {
      "scene": "S03",
      "overlayId": "S03-1",
      "x": 25.25447647527911,
      "y": 44.7,
      "width": 13,
      "languages": {
        "en": {
          "fontSizeCqw": 2.6,
          "width": 16,
          "x": 24.37,
          "y": 44.73
        },
        "ja": {
          "fontSizeCqw": 3.5,
          "width": 15,
          "x": 24.818911704766972,
          "y": 44.7
        }
      },
      "align": "left"
    },
    {
      "scene": "S03",
      "overlayId": "S03-2",
      "x": 45.53546110225057,
      "y": 19.8,
      "width": 13,
      "languages": {
        "en": {
          "fontSizeCqw": 2.6,
          "width": 16,
          "x": 42.513730506822625,
          "y": 22.3
        },
        "ja": {
          "fontSizeCqw": 3.5,
          "width": 15,
          "x": 45.23601032252349,
          "y": 20.8
        }
      },
      "align": "left"
    },
    {
      "scene": "S03",
      "overlayId": "S03-3",
      "x": 64.98,
      "y": 44.6,
      "width": 13,
      "languages": {
        "en": {
          "fontSizeCqw": 2.6,
          "width": 16,
          "x": 58.87,
          "y": 45.03
        },
        "ja": {
          "fontSizeCqw": 3.5,
          "width": 15,
          "x": 65.24476696792487,
          "y": 44.6
        }
      },
      "align": "left"
    },
    {
      "scene": "S03",
      "overlayId": "S03-4",
      "x": 83.56571012759171,
      "y": 63.2,
      "width": 8,
      "languages": {
        "en": {
          "fontSizeCqw": 2.6,
          "width": 13,
          "x": 77.22279815700868,
          "y": 63.2
        },
        "ja": {
          "fontSizeCqw": 3.5,
          "width": 12,
          "x": 79.94507797270956,
          "y": 63.2
        }
      },
      "align": "left"
    },
    {
      "scene": "S04",
      "overlayId": "S04-0",
      "x": 26,
      "y": 27,
      "width": 48,
      "languages": {
        "en": {
          "fontSizeCqw": 2.8,
          "x": 12.5,
          "width": 75
        },
        "ja": {
          "fontSizeCqw": 3.2,
          "x": 12.5,
          "width": 75,
          "y": 28.5
        }
      }
    },
    {
      "scene": "S05",
      "overlayId": "S05-0",
      "x": 26,
      "y": 27,
      "width": 48,
      "languages": {
        "en": {
          "fontSizeCqw": 2.8,
          "x": 12.5,
          "width": 75
        },
        "ja": {
          "fontSizeCqw": 3.2,
          "x": 12.5,
          "width": 75
        }
      }
    },
    {
      "scene": "S06",
      "overlayId": "S06-0",
      "x": 26,
      "y": 27,
      "width": 48,
      "languages": {
        "en": {
          "fontSizeCqw": 2.8,
          "x": 12.5,
          "width": 75
        },
        "ja": {
          "fontSizeCqw": 3.2,
          "x": 12.5,
          "width": 75
        }
      }
    },
    {
      "scene": "S07",
      "overlayId": "S07-0",
      "x": 26,
      "y": 27,
      "width": 48,
      "languages": {
        "en": {
          "fontSizeCqw": 2.8,
          "x": 12.5,
          "width": 75
        },
        "ja": {
          "fontSizeCqw": 3.2,
          "x": 12.5,
          "width": 75
        }
      }
    },
    {
      "scene": "S10",
      "overlayId": "S10-0",
      "x": 51.5,
      "y": 81.5,
      "width": 8.1,
      "languages": {
        "en": {
          "fontSizeCqw": 2.0
        },
        "ja": {
          "fontSizeCqw": 2.0
        }
      }
    },
    {
      "scene": "S10",
      "overlayId": "S10-1",
      "x": 59.9,
      "y": 81.5,
      "width": 8.1,
      "languages": {
        "en": {
          "fontSizeCqw": 2.0
        },
        "ja": {
          "fontSizeCqw": 2.0
        }
      }
    },
    {
      "scene": "S10",
      "overlayId": "S10-2",
      "x": 68.2,
      "y": 81.5,
      "width": 8.1,
      "languages": {
        "en": {
          "fontSizeCqw": 2.0
        },
        "ja": {
          "fontSizeCqw": 2.0
        }
      }
    }
  ],
  "panelPolygons": {
    "S04": {
      "coordinateBasis": "wide-percent",
      "panels": {
        "p1": [
          [
            0,
            0
          ],
          [
            30.3,
            0
          ],
          [
            30.3,
            100
          ],
          [
            0,
            100
          ]
        ],
        "p2": [
          [
            30.3,
            0
          ],
          [
            50.0,
            0
          ],
          [
            50.0,
            100
          ],
          [
            30.3,
            100
          ]
        ],
        "p3": [
          [
            50.0,
            0
          ],
          [
            69.6,
            0
          ],
          [
            69.6,
            100
          ],
          [
            50.0,
            100
          ]
        ],
        "p4": [
          [
            69.6,
            0
          ],
          [
            100,
            0
          ],
          [
            100,
            100
          ],
          [
            69.6,
            100
          ]
        ]
      }
    },
    "S05": {
      "coordinateBasis": "wide-percent",
      "panels": {
        "p1": [
          [
            0,
            0
          ],
          [
            30.30245022970903,
            0
          ],
          [
            30.30245022970903,
            100
          ],
          [
            0,
            100
          ]
        ],
        "p2": [
          [
            30.30245022970903,
            0
          ],
          [
            50.05742725880551,
            0
          ],
          [
            50.05742725880551,
            100
          ],
          [
            30.30245022970903,
            100
          ]
        ],
        "p3": [
          [
            50.05742725880551,
            0
          ],
          [
            67.99387442572741,
            0
          ],
          [
            67.99387442572741,
            100
          ],
          [
            50.05742725880551,
            100
          ]
        ],
        "p4": [
          [
            67.99387442572741,
            0
          ],
          [
            100,
            0
          ],
          [
            100,
            100
          ],
          [
            67.99387442572741,
            100
          ]
        ]
      },
      "measurement": {
        "image": "images/wide/S05-wide.jpg",
        "nativeDimensions": [
          2612,
          1080
        ],
        "dividerCenterX": [
          791.5,
          1307.5,
          1776
        ],
        "method": "Midpoints of the actual continuous cream divider strokes, verified over full height. Full-height masks continue across outer wings."
      }
    },
    "S06": {
      "coordinateBasis": "wide-percent",
      "panels": {
        "p1": [
          [
            0,
            0
          ],
          [
            30.3,
            0
          ],
          [
            30.3,
            100
          ],
          [
            0,
            100
          ]
        ],
        "p2": [
          [
            30.3,
            0
          ],
          [
            50.0,
            0
          ],
          [
            50.0,
            100
          ],
          [
            30.3,
            100
          ]
        ],
        "p3": [
          [
            50.0,
            0
          ],
          [
            69.6,
            0
          ],
          [
            69.6,
            100
          ],
          [
            50.0,
            100
          ]
        ],
        "p4": [
          [
            69.6,
            0
          ],
          [
            100,
            0
          ],
          [
            100,
            100
          ],
          [
            69.6,
            100
          ]
        ]
      }
    },
    "S10": {
      "coordinateBasis": "wide-percent",
      "panels": {
        "p1": [
          [
            0,
            0
          ],
          [
            30.3,
            0
          ],
          [
            30.3,
            100
          ],
          [
            0,
            100
          ]
        ],
        "p2": [
          [
            30.3,
            0
          ],
          [
            50,
            0
          ],
          [
            50,
            100
          ],
          [
            30.3,
            100
          ]
        ],
        "p3": [
          [
            50,
            0
          ],
          [
            69.6,
            0
          ],
          [
            69.6,
            100
          ],
          [
            50,
            100
          ]
        ],
        "p4": [
          [
            69.6,
            0
          ],
          [
            100,
            0
          ],
          [
            100,
            100
          ],
          [
            69.6,
            100
          ]
        ]
      }
    },
    "S11": {
      "coordinateBasis": "wide-percent",
      "panels": {
        "p1": [
          [
            0,
            0
          ],
          [
            37.8,
            0
          ],
          [
            37.8,
            100
          ],
          [
            0,
            100
          ]
        ],
        "p2": [
          [
            37.8,
            0
          ],
          [
            62.2,
            0
          ],
          [
            62.2,
            100
          ],
          [
            37.8,
            100
          ]
        ],
        "p3": [
          [
            62.2,
            0
          ],
          [
            100,
            0
          ],
          [
            100,
            100
          ],
          [
            62.2,
            100
          ]
        ]
      }
    },
    "S07": {
      "coordinateBasis": "wide-percent",
      "panels": {
        "p1": [
          [
            0,
            0
          ],
          [
            30.169317598768597,
            0
          ],
          [
            30.169317598768597,
            100
          ],
          [
            0,
            100
          ]
        ],
        "p2": [
          [
            30.169317598768597,
            0
          ],
          [
            49.97434581836839,
            0
          ],
          [
            49.97434581836839,
            100
          ],
          [
            30.169317598768597,
            100
          ]
        ],
        "p3": [
          [
            49.97434581836839,
            0
          ],
          [
            69.62544894817854,
            0
          ],
          [
            69.62544894817854,
            100
          ],
          [
            49.97434581836839,
            100
          ]
        ],
        "p4": [
          [
            69.62544894817854,
            0
          ],
          [
            100,
            0
          ],
          [
            100,
            100
          ],
          [
            69.62544894817854,
            100
          ]
        ]
      },
      "measurement": {
        "image": "images/wide/S07-wide-v2.jpg",
        "dividerNativeX": [
          589,
          975,
          1358
        ],
        "integerCropXYXY": [
          1,
          0,
          1950,
          806
        ],
        "method": "Actual new cream divider centerlines, normalized after integer crop; original panel-focus-data.js remains byte-identical."
      }
    },
    "S08": {
      "coordinateBasis": "wide-percent",
      "panels": {
        "p1": [
          [
            0,
            0
          ],
          [
            30.153846153846153,
            0
          ],
          [
            30.153846153846153,
            100
          ],
          [
            0,
            100
          ]
        ],
        "p2": [
          [
            30.153846153846153,
            0
          ],
          [
            49.94871794871795,
            0
          ],
          [
            49.94871794871795,
            100
          ],
          [
            30.153846153846153,
            100
          ]
        ],
        "p3": [
          [
            49.94871794871795,
            0
          ],
          [
            69.84615384615384,
            0
          ],
          [
            69.84615384615384,
            100
          ],
          [
            49.94871794871795,
            100
          ]
        ],
        "p4": [
          [
            69.84615384615384,
            0
          ],
          [
            100,
            0
          ],
          [
            100,
            100
          ],
          [
            69.84615384615384,
            100
          ]
        ]
      },
      "measurement": {
        "image": "images/wide/S08-wide-v3.webp",
        "nativeDimensions": [
          1950,
          807
        ],
        "integerCropXYXY": [
          0,
          0,
          1950,
          806
        ],
        "dividerNativeX": [
          588,
          974,
          1362
        ],
        "method": "Centerlines of the three actual continuous cream separators on accepted r4 native; normalized to cropped delivery."
      }
    }
  }
};
  const ART = [
  {
    "image": "../assets/S01.webp",
    "key": "S01",
    "ratio": 1.7768331562167907,
    "wide": "images/wide/S01-wide.webp?v=anapana-wide-20261208-1-4413a2c5cf07"
  },
  {
    "image": "../assets/S02.webp",
    "key": "S02",
    "ratio": 1.7768331562167907,
    "wide": "images/wide/S02-wide.webp?v=anapana-wide-20261208-1-517a1962c271"
  },
  {
    "image": "../assets/S03.webp",
    "key": "S03",
    "ratio": 1.7768331562167907,
    "wide": "images/wide/S03-wide.webp?v=anapana-wide-20261208-1-eaf64769e71e"
  },
  {
    "image": "../assets/S04.webp",
    "key": "S04",
    "ratio": 1.7768331562167907,
    "wide": "images/wide/S04-wide.jpg?v=anapana-wide-20261208-1-60edae8003cb"
  },
  {
    "image": "../assets/S05.webp",
    "key": "S05",
    "ratio": 1.7768331562167907,
    "wide": "images/wide/S05-wide.jpg?v=anapana-wide-20261208-1-c9b3fabb2b4c"
  },
  {
    "image": "../assets/S06.webp",
    "key": "S06",
    "ratio": 1.7768331562167907,
    "wide": "images/wide/S06-wide.jpg?v=anapana-wide-20261208-1-395a97fd4b73"
  },
  {
    "image": "../assets/S07.webp",
    "key": "S07",
    "ratio": 1.7768331562167907,
    "wide": "images/wide/S07-wide-v2.jpg?v=targeted-corrections-2"
  },
  {
    "image": "../assets/S08.webp",
    "key": "S08",
    "ratio": 1.7768331562167907,
    "wide": "images/wide/S08-wide-v3.webp?v=targeted-corrections-3"
  },
  {
    "image": "../assets/S09.webp",
    "key": "S09",
    "ratio": 1.7768331562167907,
    "wide": "images/wide/S09-wide.jpg?v=anapana-wide-20261208-1-de10783f4a84"
  },
  {
    "image": "../assets/S10.webp",
    "key": "S10",
    "ratio": 1.7768331562167907,
    "wide": "images/wide/S10-wide.jpg?v=anapana-wide-20261208-1-6e05cd69d4b1"
  },
  {
    "image": "../assets/S11.webp",
    "key": "S11",
    "ratio": 1.7768331562167907,
    "wide": "images/wide/S11-wide.jpg?v=anapana-wide-20261208-1-36d415020724"
  }
];
  const ARTWORK_DESCRIPTIONS = {
  "S01": "兩隻側身閉眼的小貓分別呼吸，金色與藍色氣流呈現入息和出息。",
  "S02": "小貓透過輕裝行走、整理行囊、適量飲食、洗臉保持清醒及安靜坐禪，呈現五項禪定準備。",
  "S03": "披斗篷的小貓持杖走在森林中，周圍五隻小怪獸象徵貪欲、瞋恚、惛沉、掉悔與疑。",
  "S04": "四欄森林中的小貓依序呈現知息長、知息短、覺一切身與身行息。",
  "S05": "四欄坐禪的小貓，分別呈現覺知喜、覺知樂、覺知心行與心行息。",
  "S06": "四欄小貓依序呈現覺知心、令心喜、令心攝與令心解脫；最後一欄可見敞開的鳥籠。",
  "S07": "四欄森林中的小貓，分別示意觀無常、觀斷、觀無欲與觀滅。",
  "S08": "四欄以小貓、不同順序的路徑和止觀標示，呈現先止後觀、先觀後止、掉亂後止與止觀並行。",
  "S09": "森林中的小貓面對猿猴與心事，右側受光的卷軸引入論師的實修補充。",
  "S10": "四欄示意穩固坐姿、中軸對齊、微調五官與徐徐呼吸，五官圖卡分別呈現眼、齒唇和舌頭。",
  "S11": "三欄坐禪的小貓分別示範數息、隨息與止；數息欄旁有一至十的數字牌。",
  "S12": "以文字及表格彙整禪定準備、五蓋、調身、十六勝行與調心，並附閱讀說明。"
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
    return base.map((p,i)=>{const t=edition.pages[i];if(t.scene!==p.scene||!Array.isArray(t.lines)||t.lines.length!==p.lines.length)throw new Error('Translation changed authored page or paragraph structure.');const q={...p,title:t.title,lines:t.lines};for(const k of ['quotes','verse','verseLabel','source','sourceLabel','quoteId','comparisonNote','sourceNote','relationNote','originalSourceHref','originalSourceLabel','originalChineseText','originalChineseLabel','context','textSummary','editorialNote'])if(Object.hasOwn(t,k))q[k]=t[k];return q;});
  }
  function getLabel(text,lang){const l=normalizeLang(lang);if(l==='zh-Hant')return{text};const e=EDITIONS[l],v=e?.stringMap?.[text]||e?.labels?.[text],ruby=e?.rubyLabels?.[text];if(!v)throw new Error('Missing '+BOOK_ID+' label translation: '+text);return typeof v==='string'?{text:v,...(ruby?{html:ruby}:{})}:{...v};}
  function getSceneTitle(scene,lang,fallback){return EDITIONS[normalizeLang(lang)]?.sceneTitles?.[scene]||fallback;}
  function getArtworkDescription(scene,lang,fallback){return EDITIONS[normalizeLang(lang)]?.artworkDescriptions?.[scene]||ARTWORK_DESCRIPTIONS[scene]||fallback||'';}
  function getSummaryRows(rows,lang){return rows.map(text=>getLabel(text,lang));}
  function getSceneArtLabels(name,lang){const l=normalizeLang(lang),key=artKey(name);return(ART_LAYOUT.inscriptions||[]).filter(x=>artKey(x.scene)===key).map(x=>{const explicit=x.text?.[l],label=explicit?(typeof explicit==='string'?{text:explicit}:explicit):getLabel(x.labelKey,l);return{...x,size:x.sizes?.[l]||x.size||3,...x.languages?.[l],...label};});}
  function getTeachingArtLayout(scene,id,lang){const b=(ART_LAYOUT.teaching||[]).find(x=>x.scene===scene&&x.overlayId===id);if(!b)return null;const v=b.languages?.[normalizeLang(lang)]||{};return{...b,...v,portrait:{...b.portrait,...v.portrait},shortLandscape:{...b.shortLandscape,...v.shortLandscape}};}
  function getPanelPolygons(scene){return ART_LAYOUT.panelPolygons?.[scene]||null;}
  function getArtworkGuards(scene){return ART_LAYOUT.scenes?.[scene]?.fullWideGuards||{};}
  return Object.freeze({BOOK_ID,PAGE_COUNT,SUPPORTED,WIDE_SCALE,WIDE_IMAGES,normalizeLang,resolveLang,getUI,artKey,getWideSrc,getWideScale,getArtRatio,getLocalizedPages,getLabel,getSceneTitle,getArtworkDescription,getSummaryRows,getSceneArtLabels,getTeachingArtLayout,getPanelPolygons,getArtworkGuards});

})();
