// Four-language presentation of the unchanged authored picture book.
window.MINDFULNESS_I18N = (() => {
  const BOOK_ID = "mindfulness";
  const PAGE_COUNT = 115;
  const SUPPORTED = [
  "zh-Hant",
  "zh-Hans",
  "en",
  "ja"
];
  const UI = {
  "zh-Hant": {
    "docTitle": "四念處與四顛倒｜SutraZen 翻頁繪本",
    "h1": "四念處與四顛倒翻頁繪本",
    "backPortrait": "‹ 四念處與四顛倒導讀",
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
    "docTitle": "四念处与四颠倒｜SutraZen 翻页绘本",
    "h1": "四念处与四颠倒翻页绘本",
    "backPortrait": "‹ 四念处与四颠倒导读",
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
    "docTitle": "Four Kinds of Mindfulness Meditation and Four Distortions | SutraZen Picture Book",
    "h1": "Four Kinds of Mindfulness Meditation and Four Distortions Picture Book",
    "backPortrait": "‹ Mindfulness Guide",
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
    "docTitle": "四念処と四顛倒｜SutraZen 絵本リーダー",
    "h1": "四念処と四顛倒 絵本リーダー",
    "backPortrait": "‹ 四念処と四顛倒ガイド",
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
    "bookTitle": "四念处与四颠倒",
    "totalPages": 115,
    "pages": [
      {
        "scene": "S01",
        "title": "研究引子",
        "paragraphId": "S01-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "哈佛大学有一项著名的研究指出：「分心的心，是不快乐的心。」"
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/76AE6FE5-595C-4432-8012-5F6F3C5F23F2.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S01",
        "title": "研究引子",
        "paragraphId": "S01-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "我们常常以为，要得到快乐就必须去做快乐的事，例如娱乐或休息，或者避开不喜欢的事，例如工作或做家事。"
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/76AE6FE5-595C-4432-8012-5F6F3C5F23F2.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S01",
        "title": "研究引子",
        "paragraphId": "S01-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "但数据告诉我们，即使你在做一份无聊的工作，只要你专注在当下，你的快乐度也会高于你坐在办公桌前、心神漂移去想著放假计划。"
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/76AE6FE5-595C-4432-8012-5F6F3C5F23F2.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S01",
        "title": "研究引子",
        "paragraphId": "S01-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "简言之，「正念」与活在当下，是提升日常幸福感最有效且成本最低的方式。"
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/76AE6FE5-595C-4432-8012-5F6F3C5F23F2.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S02",
        "title": "想快转的爸爸",
        "paragraphId": "S02-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "现代生活太忙碌，我们的大脑为了自救，发展出了两种逃避当下的模式。"
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/E91F2803-66D8-4CEE-A752-EB17F52DDBA9.png",
        "dimensions": [
          1665,
          945
        ]
      },
      {
        "scene": "S02",
        "title": "想快转的爸爸",
        "paragraphId": "S02-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "第一种是「时光机模式」，让我们的心思飞到过去和未来。"
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/E91F2803-66D8-4CEE-A752-EB17F52DDBA9.png",
        "dimensions": [
          1665,
          945
        ]
      },
      {
        "scene": "S02",
        "title": "想快转的爸爸",
        "paragraphId": "S02-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "例如当小孩吵闹时，我们觉得好累，心里只想著「赶快长大吧」，大脑就像按下了快转键，借由幻想未来，来逃避现在的辛苦。"
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/E91F2803-66D8-4CEE-A752-EB17F52DDBA9.png",
        "dimensions": [
          1665,
          945
        ]
      },
      {
        "scene": "S03",
        "title": "想倒退的爸爸",
        "paragraphId": "S03-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "可是，当孩子真的长大成人了，我们又开始后悔，想按下倒转键，懊恼自己过去没有好好专注在孩子成长的当下。"
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/BD74B990-D46B-4DB8-9D64-049D9A0B2118.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S03",
        "title": "想倒退的爸爸",
        "paragraphId": "S03-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "在佛法中，这种思绪永远在过去和未来游荡、焦躁不安的状态，类似五盖中的掉悔，也就是五种障碍中的「掉举不安与懊悔」。"
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/BD74B990-D46B-4DB8-9D64-049D9A0B2118.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S03",
        "title": "想倒退的爸爸",
        "paragraphId": "S03-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "这是一种「放逸」，心念散乱，没有安住在当下的分心状态。"
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/BD74B990-D46B-4DB8-9D64-049D9A0B2118.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "人在餐桌，心不在",
        "paragraphId": "S04-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "第二种是「自动导航模式」。就像家人亲友难得聚餐，大家却低著头，双眼无神地滑著手机，看著无意义的社群资讯与短影音。"
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/00250A9F-F6B8-41BB-AE01-FB2A85DCE5AD.jpeg",
        "dimensions": [
          1677,
          938
        ]
      },
      {
        "scene": "S04",
        "title": "人在餐桌，心不在",
        "paragraphId": "S04-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "身体坐在餐桌前，心却完全放空。这种逃避现实的大脑省电模式，类似五盖，也就是五种障碍之中的「惛沉障碍」。"
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/00250A9F-F6B8-41BB-AE01-FB2A85DCE5AD.jpeg",
        "dimensions": [
          1677,
          938
        ]
      },
      {
        "scene": "S04",
        "title": "人在餐桌，心不在",
        "paragraphId": "S04-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "这也是一种「放逸」，心念散乱，没有安住在当下的分心状态。"
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/00250A9F-F6B8-41BB-AE01-FB2A85DCE5AD.jpeg",
        "dimensions": [
          1677,
          938
        ]
      },
      {
        "scene": "S05",
        "title": "回到当下",
        "paragraphId": "S05-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "不论是焦躁地想按遥控器快转倒转，还是麻木地滑手机自动导航，这在佛经中都称为「放逸」。该如何改善呢？"
        ],
        "quotes": [
          {
            "quoteId": "Q01",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3
                ],
                "focus": "四念处；不放逸行，正念、正智"
              }
            ],
            "source": "杂阿含经第621经",
            "text": "当以四念处教令修习…精勤方便，不放逸行，正念、正智。",
            "evidenceFrames": [
              "references/scripture-proof/a014.jpg"
            ],
            "afterParagraph": 3,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/8ACD7BAD-64C1-476B-A4AD-7A63F5A2048E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "回到当下",
        "paragraphId": "S05-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "「四念处」可以让我们拥有正念，「不放逸」地觉知此时此刻。"
        ],
        "quotes": [
          {
            "quoteId": "Q01",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3
                ],
                "focus": "四念处；不放逸行，正念、正智"
              }
            ],
            "source": "杂阿含经第621经",
            "text": "当以四念处教令修习…精勤方便，不放逸行，正念、正智。",
            "evidenceFrames": [
              "references/scripture-proof/a014.jpg"
            ],
            "afterParagraph": 3,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/8ACD7BAD-64C1-476B-A4AD-7A63F5A2048E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "回到当下",
        "paragraphId": "S05-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "这，就是身念处的开始。「找回遗失已久的锚，第一步：身念处。」"
        ],
        "quotes": [
          {
            "quoteId": "Q01",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3
                ],
                "focus": "四念处；不放逸行，正念、正智"
              }
            ],
            "source": "杂阿含经第621经",
            "text": "当以四念处教令修习…精勤方便，不放逸行，正念、正智。",
            "evidenceFrames": [
              "references/scripture-proof/a014.jpg"
            ],
            "afterParagraph": 3,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/8ACD7BAD-64C1-476B-A4AD-7A63F5A2048E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "D01",
        "title": "观身",
        "sectionDivider": true,
        "lines": [
          "四念处 · 第一段",
          "回到身体与呼吸，看见真实的四大组合"
        ],
        "quotes": [],
        "image": "",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "身念处：日常姿势",
        "paragraphId": "S06-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "身念处的修行在日常生活中。走路时知道在走路；站著、坐著、甚至晚上躺下睡觉、早晨清醒睁开眼睛的那一刻，"
        ],
        "quotes": [
          {
            "quoteId": "Q02",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1
                ],
                "focus": "行、住、坐、卧、眠、寤的如实知"
              }
            ],
            "source": "中阿含因品念处经",
            "text": "行则知行，住则知住，坐则知坐，卧则知卧，眠则知眠，寤则知寤，眠寤则知眠寤。",
            "evidenceFrames": [
              "references/scripture-proof/a016.jpg"
            ],
            "afterParagraph": 1,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0527.jpeg",
        "dimensions": [
          1376,
          768
        ]
      },
      {
        "scene": "S06",
        "title": "身念处：日常姿势",
        "paragraphId": "S06-P01",
        "paragraphNumber": 1,
        "part": 2,
        "lines": [
          "都清清楚楚地知道身体现在的状态。"
        ],
        "quotes": [
          {
            "quoteId": "Q02",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1
                ],
                "focus": "行、住、坐、卧、眠、寤的如实知"
              }
            ],
            "source": "中阿含因品念处经",
            "text": "行则知行，住则知住，坐则知坐，卧则知卧，眠则知眠，寤则知寤，眠寤则知眠寤。",
            "evidenceFrames": [
              "references/scripture-proof/a016.jpg"
            ],
            "afterParagraph": 1,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0527.jpeg",
        "dimensions": [
          1376,
          768
        ]
      },
      {
        "scene": "S07",
        "title": "身念处：呼吸",
        "paragraphId": "S07-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "身念处也可以「观呼吸」。不需要刻意控制，只要单纯地看著。"
        ],
        "quotes": [
          {
            "quoteId": "Q03",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "入出息及长短的如实知"
              }
            ],
            "source": "中阿含因品念处经",
            "text": "念入息即知念入息，念出息即知念出息。入息长即知入息长，出息长即知出息长，入息短即知入息短，出息短即知出息短。",
            "evidenceFrames": [
              "references/scripture-proof/a018.jpg"
            ],
            "afterParagraph": 2,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0528.jpeg",
        "dimensions": [
          1376,
          768
        ]
      },
      {
        "scene": "S07",
        "title": "身念处：呼吸",
        "paragraphId": "S07-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "吸气长时，心里知道「我现在吸气长」；呼气短时，知道「我现在呼气短」。"
        ],
        "quotes": [
          {
            "quoteId": "Q03",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "入出息及长短的如实知"
              }
            ],
            "source": "中阿含因品念处经",
            "text": "念入息即知念入息，念出息即知念出息。入息长即知入息长，出息长即知出息长，入息短即知入息短，出息短即知出息短。",
            "evidenceFrames": [
              "references/scripture-proof/a018.jpg"
            ],
            "afterParagraph": 2,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0528.jpeg",
        "dimensions": [
          1376,
          768
        ]
      },
      {
        "scene": "S08",
        "title": "四颠倒总览",
        "paragraphId": "S08-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "当我们的心透过呼吸与日常觉知稳定下来，就像手电筒终于拿稳了。"
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/C2350C0A-3A01-42DD-95F1-346029469087.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "四颠倒总览",
        "paragraphId": "S08-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "这时，手电筒的光，将照向大脑最深处的四个终极幻觉。"
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/C2350C0A-3A01-42DD-95F1-346029469087.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "四颠倒总览",
        "paragraphId": "S08-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "《颠倒经》里面说到，众生因为缺乏觉察，心被混乱、想法被扭曲，总是在生活中产生四种颠倒：以无常为常、以苦为乐、以无我为我，"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  3
                ],
                "focus": "四种颠倒"
              }
            ],
            "source": "增支部4集49经 颠倒经",
            "text": "以无常为常想，以苦为乐想，以无我为我想，以不净为净想，众生被邪见杀害，心被混乱、想被扭曲。",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 3,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/C2350C0A-3A01-42DD-95F1-346029469087.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "四颠倒总览",
        "paragraphId": "S08-P03",
        "paragraphNumber": 3,
        "part": 2,
        "lines": [
          "以及「以不净为净」。"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  3
                ],
                "focus": "四种颠倒"
              }
            ],
            "source": "增支部4集49经 颠倒经",
            "text": "以无常为常想，以苦为乐想，以无我为我想，以不净为净想，众生被邪见杀害，心被混乱、想被扭曲。",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 3,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/C2350C0A-3A01-42DD-95F1-346029469087.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S09",
        "title": "净颠倒",
        "paragraphId": "S09-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "什么是「以不净为净」的颠倒呢？"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "以不净为净想"
              }
            ],
            "source": "增支部4集49经 颠倒经",
            "text": "以无常为常想，以苦为乐想，以无我为我想，以不净为净想，众生被邪见杀害，心被混乱、想被扭曲。",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0532.jpeg",
        "dimensions": [
          1376,
          768
        ]
      },
      {
        "scene": "S09",
        "title": "净颠倒",
        "paragraphId": "S09-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "就像这只爱漂亮的小猫，天天看著镜子里自己蓬松柔软、完美无瑕的毛发，打从心底觉得：「我的身体是多么清净、多么完美、多么永恒！」"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "以不净为净想"
              }
            ],
            "source": "增支部4集49经 颠倒经",
            "text": "以无常为常想，以苦为乐想，以无我为我想，以不净为净想，众生被邪见杀害，心被混乱、想被扭曲。",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0532.jpeg",
        "dimensions": [
          1376,
          768
        ]
      },
      {
        "scene": "S09",
        "title": "净颠倒",
        "paragraphId": "S09-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "我们总以为眼前的肉体是一个完整、纯洁的个体。但大脑的这层粉红滤镜，却让我们遗忘了身体本质上，只是由各种不净的元素，"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "以不净为净想"
              }
            ],
            "source": "增支部4集49经 颠倒经",
            "text": "以无常为常想，以苦为乐想，以无我为我想，以不净为净想，众生被邪见杀害，心被混乱、想被扭曲。",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0532.jpeg",
        "dimensions": [
          1376,
          768
        ]
      },
      {
        "scene": "S09",
        "title": "净颠倒",
        "paragraphId": "S09-P03",
        "paragraphNumber": 3,
        "part": 2,
        "lines": [
          "暂时组合而成的容器。"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "以不净为净想"
              }
            ],
            "source": "增支部4集49经 颠倒经",
            "text": "以无常为常想，以苦为乐想，以无我为我想，以不净为净想，众生被邪见杀害，心被混乱、想被扭曲。",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0532.jpeg",
        "dimensions": [
          1376,
          768
        ]
      },
      {
        "scene": "S09",
        "title": "净颠倒",
        "paragraphId": "S09-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "为了打破这层扭曲的幻觉，佛陀在「身念处」的下一阶段，留给了我们一把微观的解剖刀。"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "以不净为净想"
              }
            ],
            "source": "增支部4集49经 颠倒经",
            "text": "以无常为常想，以苦为乐想，以无我为我想，以不净为净想，众生被邪见杀害，心被混乱、想被扭曲。",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0532.jpeg",
        "dimensions": [
          1376,
          768
        ]
      },
      {
        "scene": "S09",
        "title": "净颠倒",
        "paragraphId": "S09-P05",
        "paragraphNumber": 5,
        "part": 1,
        "lines": [
          "接下来，我们要跟著小猫，一起拆解这个精致的容器，看清身体背后的真相。"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "以不净为净想"
              }
            ],
            "source": "增支部4集49经 颠倒经",
            "text": "以无常为常想，以苦为乐想，以无我为我想，以不净为净想，众生被邪见杀害，心被混乱、想被扭曲。",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0532.jpeg",
        "dimensions": [
          1376,
          768
        ]
      },
      {
        "scene": "S10",
        "title": "观身不净：四界",
        "paragraphId": "S10-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "我们的大脑常有一种错觉，以为这个身体是恒常不变、完美无瑕的。"
        ],
        "quotes": [
          {
            "quoteId": "Q05",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "观见种种不净充满；身体部位的列举"
              }
            ],
            "source": "因品念处经",
            "text": "观见种种不净充满，我此身中有发、毛、爪、齿、麁细薄肤、皮、肉、筋、骨、心、肾、肝、肺、大肠、小肠、脾、胃、抟粪、脑及脑根、泪、汗、涕、唾、脓、血、肪、髓、涎、痰、小便。",
            "evidenceFrames": [
              "references/scripture-proof/a028.jpg"
            ],
            "afterParagraph": 2,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/A6D74077-1A27-421A-AACD-F417404038BE.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "观身不净：四界",
        "paragraphId": "S10-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "但如果我们透过觉察的魔镜，就会看到一个由大自然零件组成的奇妙世界。从头到脚，我们有著保暖的毛发与皮肤、有著支撑身体的骨头与肌肉；"
        ],
        "quotes": [
          {
            "quoteId": "Q05",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "观见种种不净充满；身体部位的列举"
              }
            ],
            "source": "因品念处经",
            "text": "观见种种不净充满，我此身中有发、毛、爪、齿、麁细薄肤、皮、肉、筋、骨、心、肾、肝、肺、大肠、小肠、脾、胃、抟粪、脑及脑根、泪、汗、涕、唾、脓、血、肪、髓、涎、痰、小便。",
            "evidenceFrames": [
              "references/scripture-proof/a028.jpg"
            ],
            "afterParagraph": 2,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/A6D74077-1A27-421A-AACD-F417404038BE.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "观身不净：四界",
        "paragraphId": "S10-P02",
        "paragraphNumber": 2,
        "part": 2,
        "lines": [
          "在我们看不见的体内，还有心、肝、脾、肺、肾这些辛勤工作的内脏器官。甚至连我们的眼泪、汗水、唾液与血液，"
        ],
        "quotes": [
          {
            "quoteId": "Q05",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "观见种种不净充满；身体部位的列举"
              }
            ],
            "source": "因品念处经",
            "text": "观见种种不净充满，我此身中有发、毛、爪、齿、麁细薄肤、皮、肉、筋、骨、心、肾、肝、肺、大肠、小肠、脾、胃、抟粪、脑及脑根、泪、汗、涕、唾、脓、血、肪、髓、涎、痰、小便。",
            "evidenceFrames": [
              "references/scripture-proof/a028.jpg"
            ],
            "afterParagraph": 2,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/A6D74077-1A27-421A-AACD-F417404038BE.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "观身不净：四界",
        "paragraphId": "S10-P02",
        "paragraphNumber": 2,
        "part": 3,
        "lines": [
          "都是这个身体不可或缺的流动零件。"
        ],
        "quotes": [
          {
            "quoteId": "Q05",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "观见种种不净充满；身体部位的列举"
              }
            ],
            "source": "因品念处经",
            "text": "观见种种不净充满，我此身中有发、毛、爪、齿、麁细薄肤、皮、肉、筋、骨、心、肾、肝、肺、大肠、小肠、脾、胃、抟粪、脑及脑根、泪、汗、涕、唾、脓、血、肪、髓、涎、痰、小便。",
            "evidenceFrames": [
              "references/scripture-proof/a028.jpg"
            ],
            "afterParagraph": 2,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/A6D74077-1A27-421A-AACD-F417404038BE.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "观身不净：四界",
        "paragraphId": "S10-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "佛陀教导我们，这些看似复杂的零件，其实只是四大元素的暂时组合：坚硬的骨骼与指甲属于「地」；流动的血液与水分属于「水」；"
        ],
        "quotes": [
          {
            "quoteId": "Q06",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  3,
                  4
                ],
                "focus": "地界、水界、火界、风界；观内身、观外身"
              }
            ],
            "source": "中阿含经 因品念处经",
            "text": "我此身中，地界、水界、火界、风界、空界、识界。如是比丘观内身如身，观外身如身，立念在身，有知有见，有明有达，是谓比丘观身如身。",
            "evidenceFrames": [
              "references/scripture-proof/a031.jpg"
            ],
            "afterParagraph": 4,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/A6D74077-1A27-421A-AACD-F417404038BE.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "观身不净：四界",
        "paragraphId": "S10-P03",
        "paragraphNumber": 3,
        "part": 2,
        "lines": [
          "维持运作的体温属于「火」，而我们的一呼一吸，则是穿梭其中的「风」。"
        ],
        "quotes": [
          {
            "quoteId": "Q06",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  3,
                  4
                ],
                "focus": "地界、水界、火界、风界；观内身、观外身"
              }
            ],
            "source": "中阿含经 因品念处经",
            "text": "我此身中，地界、水界、火界、风界、空界、识界。如是比丘观内身如身，观外身如身，立念在身，有知有见，有明有达，是谓比丘观身如身。",
            "evidenceFrames": [
              "references/scripture-proof/a031.jpg"
            ],
            "afterParagraph": 4,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/A6D74077-1A27-421A-AACD-F417404038BE.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "观身不净：四界",
        "paragraphId": "S10-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "身体会流汗、会生病、也有一天会变老。当小猫看清了这点，他反而放松地笑了。因为他明白，不需要再为外表的完美而焦虑，这个身体，"
        ],
        "quotes": [
          {
            "quoteId": "Q06",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  3,
                  4
                ],
                "focus": "地界、水界、火界、风界；观内身、观外身"
              }
            ],
            "source": "中阿含经 因品念处经",
            "text": "我此身中，地界、水界、火界、风界、空界、识界。如是比丘观内身如身，观外身如身，立念在身，有知有见，有明有达，是谓比丘观身如身。",
            "evidenceFrames": [
              "references/scripture-proof/a031.jpg"
            ],
            "afterParagraph": 4,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/A6D74077-1A27-421A-AACD-F417404038BE.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "观身不净：四界",
        "paragraphId": "S10-P04",
        "paragraphNumber": 4,
        "part": 2,
        "lines": [
          "只是大自然暂时借给他的一件奇妙外衣。"
        ],
        "quotes": [
          {
            "quoteId": "Q06",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  3,
                  4
                ],
                "focus": "地界、水界、火界、风界；观内身、观外身"
              }
            ],
            "source": "中阿含经 因品念处经",
            "text": "我此身中，地界、水界、火界、风界、空界、识界。如是比丘观内身如身，观外身如身，立念在身，有知有见，有明有达，是谓比丘观身如身。",
            "evidenceFrames": [
              "references/scripture-proof/a031.jpg"
            ],
            "afterParagraph": 4,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/A6D74077-1A27-421A-AACD-F417404038BE.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S11",
        "title": "观身不净：变坏譬喻",
        "paragraphId": "S11-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "我们总以为完美的状态能永恒。但你看这颗苹果从红润饱满，到青紫发胀；随后破裂腐坏流汁。接著被虫鸟啃食分散，直到甜美褪去，"
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4
                ],
                "focus": "见已自比；我此身亦复如是"
              }
            ],
            "source": "中阿含经 因品念处经",
            "text": "比丘观身如身：比丘者，如本见息道，骨白如螺、青犹鸽色、赤若血涂、腐坏碎糜，见已自比：「我此身亦复如是，俱有此法，终不得离。」",
            "evidenceFrames": [
              "references/scripture-proof/a036.jpg"
            ],
            "afterParagraph": 4,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0541.jpeg",
        "dimensions": [
          1376,
          768
        ]
      },
      {
        "scene": "S11",
        "title": "观身不净：变坏譬喻",
        "paragraphId": "S11-P01",
        "paragraphNumber": 1,
        "part": 2,
        "lines": [
          "只剩如白骨般的孤独果核，最终化为灰土，彻底回归大地。"
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4
                ],
                "focus": "见已自比；我此身亦复如是"
              }
            ],
            "source": "中阿含经 因品念处经",
            "text": "比丘观身如身：比丘者，如本见息道，骨白如螺、青犹鸽色、赤若血涂、腐坏碎糜，见已自比：「我此身亦复如是，俱有此法，终不得离。」",
            "evidenceFrames": [
              "references/scripture-proof/a036.jpg"
            ],
            "afterParagraph": 4,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0541.jpeg",
        "dimensions": [
          1376,
          768
        ]
      },
      {
        "scene": "S11",
        "title": "观身不净：变坏譬喻",
        "paragraphId": "S11-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "佛陀要我们去凝视这个过程，并非要我们厌恶世界，而是要在心里自比：只要是肉身，最终都会遵循这份大自然的规律，走向消散。"
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4
                ],
                "focus": "见已自比；我此身亦复如是"
              }
            ],
            "source": "中阿含经 因品念处经",
            "text": "比丘观身如身：比丘者，如本见息道，骨白如螺、青犹鸽色、赤若血涂、腐坏碎糜，见已自比：「我此身亦复如是，俱有此法，终不得离。」",
            "evidenceFrames": [
              "references/scripture-proof/a036.jpg"
            ],
            "afterParagraph": 4,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0541.jpeg",
        "dimensions": [
          1376,
          768
        ]
      },
      {
        "scene": "S11",
        "title": "观身不净：变坏譬喻",
        "paragraphId": "S11-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "当我们真正看清这个真相，我们就放下了对外表完美的盲目贪恋，也释放了对衰老与死亡的恐惧。"
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4
                ],
                "focus": "见已自比；我此身亦复如是"
              }
            ],
            "source": "中阿含经 因品念处经",
            "text": "比丘观身如身：比丘者，如本见息道，骨白如螺、青犹鸽色、赤若血涂、腐坏碎糜，见已自比：「我此身亦复如是，俱有此法，终不得离。」",
            "evidenceFrames": [
              "references/scripture-proof/a036.jpg"
            ],
            "afterParagraph": 4,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0541.jpeg",
        "dimensions": [
          1376,
          768
        ]
      },
      {
        "scene": "S11",
        "title": "观身不净：变坏譬喻",
        "paragraphId": "S11-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "只要将心安住在这个会呼吸、由四大暂时组合的身体上。你就找回了生命中，那座最稳固、最能让你回到当下的锚。这，就是身念处。"
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4
                ],
                "focus": "见已自比；我此身亦复如是"
              }
            ],
            "source": "中阿含经 因品念处经",
            "text": "比丘观身如身：比丘者，如本见息道，骨白如螺、青犹鸽色、赤若血涂、腐坏碎糜，见已自比：「我此身亦复如是，俱有此法，终不得离。」",
            "evidenceFrames": [
              "references/scripture-proof/a036.jpg"
            ],
            "afterParagraph": 4,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0541.jpeg",
        "dimensions": [
          1376,
          768
        ]
      },
      {
        "scene": "D02",
        "title": "观受",
        "sectionDivider": true,
        "lines": [
          "四念处 · 第二段",
          "觉察乐受、苦受与不苦不乐受的来去"
        ],
        "quotes": [],
        "image": "",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S12",
        "title": "观受是苦",
        "paragraphId": "S12-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "你看左边的小猫，正沉浸在「乐颠倒」的粉红滤镜里。他紧紧抱著装满美食与赞美的彩虹泡泡，误把短暂的感官享受，当成了永恒的快乐。"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4
                ],
                "focus": "以苦为乐想"
              }
            ],
            "source": "增支部4集49经 颠倒经",
            "text": "以无常为常想，以苦为乐想，以无我为我想，以不净为净想，众生被邪见杀害，心被混乱、想被扭曲。",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 4,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0589.jpeg",
        "dimensions": [
          1374,
          768
        ]
      },
      {
        "scene": "S12",
        "title": "观受是苦",
        "paragraphId": "S12-P01",
        "paragraphNumber": 1,
        "part": 2,
        "lines": [
          "却不知道，泡泡的本质注定幻灭。"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4
                ],
                "focus": "以苦为乐想"
              }
            ],
            "source": "增支部4集49经 颠倒经",
            "text": "以无常为常想，以苦为乐想，以无我为我想，以不净为净想，众生被邪见杀害，心被混乱、想被扭曲。",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 4,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0589.jpeg",
        "dimensions": [
          1374,
          768
        ]
      },
      {
        "scene": "S12",
        "title": "观受是苦",
        "paragraphId": "S12-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "啪！条件一变，画面中间的泡泡瞬间破裂，化为冰冷的雨云淋得他浑身湿透。"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4
                ],
                "focus": "以苦为乐想"
              }
            ],
            "source": "增支部4集49经 颠倒经",
            "text": "以无常为常想，以苦为乐想，以无我为我想，以不净为净想，众生被邪见杀害，心被混乱、想被扭曲。",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 4,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0589.jpeg",
        "dimensions": [
          1374,
          768
        ]
      },
      {
        "scene": "S12",
        "title": "观受是苦",
        "paragraphId": "S12-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "受念处的关键就在于「观受是苦」。勇敢看清快乐的无常与变异，我们才能在感受的巨浪中，踩下明觉的煞车。"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4
                ],
                "focus": "以苦为乐想"
              }
            ],
            "source": "增支部4集49经 颠倒经",
            "text": "以无常为常想，以苦为乐想，以无我为我想，以不净为净想，众生被邪见杀害，心被混乱、想被扭曲。",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 4,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0589.jpeg",
        "dimensions": [
          1374,
          768
        ]
      },
      {
        "scene": "S12",
        "title": "观受是苦",
        "paragraphId": "S12-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "看透真相后，右边的小猫不再疯狂追逐泡泡。他放松地坐下，心自带防护罩。外在风雨依旧，但他如实知苦、断除贪爱，"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4
                ],
                "focus": "以苦为乐想"
              }
            ],
            "source": "增支部4集49经 颠倒经",
            "text": "以无常为常想，以苦为乐想，以无我为我想，以不净为净想，众生被邪见杀害，心被混乱、想被扭曲。",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 4,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0589.jpeg",
        "dimensions": [
          1374,
          768
        ]
      },
      {
        "scene": "S12",
        "title": "观受是苦",
        "paragraphId": "S12-P04",
        "paragraphNumber": 4,
        "part": 2,
        "lines": [
          "证得了四圣谛的「离苦解脱」，找回心灵真正的自由。"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4
                ],
                "focus": "以苦为乐想"
              }
            ],
            "source": "增支部4集49经 颠倒经",
            "text": "以无常为常想，以苦为乐想，以无我为我想，以不净为净想，众生被邪见杀害，心被混乱、想被扭曲。",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 4,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0589.jpeg",
        "dimensions": [
          1374,
          768
        ]
      },
      {
        "scene": "S13",
        "title": "便知乐受",
        "paragraphId": "S13-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "经文说：「觉乐觉时，便知觉乐觉。」在日常生活中，这该怎么做呢？"
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "觉乐觉时，便知觉乐觉。"
              }
            ],
            "source": "中阿含经 因品念处经",
            "text": "觉乐觉时，便知觉乐觉。觉苦觉时，便知觉苦觉。觉不苦不乐觉时，便知觉不苦不乐觉。",
            "evidenceFrames": [
              "references/scripture-proof/a046.jpg",
              "references/scripture-proof/b002.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/B403B03F-8A20-4FBA-AB70-792401ED5DFA.jpeg",
        "dimensions": [
          1681,
          935
        ]
      },
      {
        "scene": "S13",
        "title": "便知乐受",
        "paragraphId": "S13-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "看看左图，当最爱的顶级罐头一出现，小猫双眼冒爱心，乐受生起，立刻被欲望的锁链牢牢套住。"
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "觉乐觉时，便知觉乐觉。"
              }
            ],
            "source": "中阿含经 因品念处经",
            "text": "觉乐觉时，便知觉乐觉。觉苦觉时，便知觉苦觉。觉不苦不乐觉时，便知觉不苦不乐觉。",
            "evidenceFrames": [
              "references/scripture-proof/a046.jpg",
              "references/scripture-proof/b002.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/B403B03F-8A20-4FBA-AB70-792401ED5DFA.jpeg",
        "dimensions": [
          1681,
          935
        ]
      },
      {
        "scene": "S13",
        "title": "便知乐受",
        "paragraphId": "S13-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "这时，大脑的自动导航会催促你进入「放逸」，甚至生起「贪心」。"
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "觉乐觉时，便知觉乐觉。"
              }
            ],
            "source": "中阿含经 因品念处经",
            "text": "觉乐觉时，便知觉乐觉。觉苦觉时，便知觉苦觉。觉不苦不乐觉时，便知觉不苦不乐觉。",
            "evidenceFrames": [
              "references/scripture-proof/a046.jpg",
              "references/scripture-proof/b002.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/B403B03F-8A20-4FBA-AB70-792401ED5DFA.jpeg",
        "dimensions": [
          1681,
          935
        ]
      },
      {
        "scene": "S13",
        "title": "便知乐受",
        "paragraphId": "S13-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "但在关键的零点几秒，受念处教我们像右图拉下「便知」的手煞车。心里平静地说声：「快乐的感受生起了。」"
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "觉乐觉时，便知觉乐觉。"
              }
            ],
            "source": "中阿含经 因品念处经",
            "text": "觉乐觉时，便知觉乐觉。觉苦觉时，便知觉苦觉。觉不苦不乐觉时，便知觉不苦不乐觉。",
            "evidenceFrames": [
              "references/scripture-proof/a046.jpg",
              "references/scripture-proof/b002.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/B403B03F-8A20-4FBA-AB70-792401ED5DFA.jpeg",
        "dimensions": [
          1681,
          935
        ]
      },
      {
        "scene": "S13",
        "title": "便知乐受",
        "paragraphId": "S13-P05",
        "paragraphNumber": 5,
        "part": 1,
        "lines": [
          "啪！时间暂停，锁链碎裂。你依然能欣赏这个罐头，但你，已经不再是它的奴隶。"
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "觉乐觉时，便知觉乐觉。"
              }
            ],
            "source": "中阿含经 因品念处经",
            "text": "觉乐觉时，便知觉乐觉。觉苦觉时，便知觉苦觉。觉不苦不乐觉时，便知觉不苦不乐觉。",
            "evidenceFrames": [
              "references/scripture-proof/a046.jpg",
              "references/scripture-proof/b002.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/B403B03F-8A20-4FBA-AB70-792401ED5DFA.jpeg",
        "dimensions": [
          1681,
          935
        ]
      },
      {
        "scene": "S14",
        "title": "便知苦受",
        "paragraphId": "S14-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "经文接著说：「觉苦觉时，便知觉苦觉。」那遇到痛苦时，我们又该怎么踩煞车呢？"
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "觉苦觉时，便知觉苦觉。"
              }
            ],
            "source": "中阿含经 因品念处经",
            "text": "觉乐觉时，便知觉乐觉。觉苦觉时，便知觉苦觉。觉不苦不乐觉时，便知觉不苦不乐觉。",
            "evidenceFrames": [
              "references/scripture-proof/a046.jpg",
              "references/scripture-proof/b002.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/662A414E-1B2E-4B67-B848-DD8528F029CB.jpeg",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S14",
        "title": "便知苦受",
        "paragraphId": "S14-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "看看左边，当暴雨和闪电突然劈下来，小猫被淋得浑身湿透，心被「苦受」的锁链死死套牢。"
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "觉苦觉时，便知觉苦觉。"
              }
            ],
            "source": "中阿含经 因品念处经",
            "text": "觉乐觉时，便知觉乐觉。觉苦觉时，便知觉苦觉。觉不苦不乐觉时，便知觉不苦不乐觉。",
            "evidenceFrames": [
              "references/scripture-proof/a046.jpg",
              "references/scripture-proof/b002.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/662A414E-1B2E-4B67-B848-DD8528F029CB.jpeg",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S14",
        "title": "便知苦受",
        "paragraphId": "S14-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "这时，大脑本能地想抱怨，愤怒与怨恨的「瞋心」正蠢蠢欲动。"
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "觉苦觉时，便知觉苦觉。"
              }
            ],
            "source": "中阿含经 因品念处经",
            "text": "觉乐觉时，便知觉乐觉。觉苦觉时，便知觉苦觉。觉不苦不乐觉时，便知觉不苦不乐觉。",
            "evidenceFrames": [
              "references/scripture-proof/a046.jpg",
              "references/scripture-proof/b002.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/662A414E-1B2E-4B67-B848-DD8528F029CB.jpeg",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S14",
        "title": "便知苦受",
        "paragraphId": "S14-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "但在抓狂爆发前，小猫敏捷地在右边拉下「便知」的手煞车。心里平静地说声：「痛苦的感受生起了。」"
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "觉苦觉时，便知觉苦觉。"
              }
            ],
            "source": "中阿含经 因品念处经",
            "text": "觉乐觉时，便知觉乐觉。觉苦觉时，便知觉苦觉。觉不苦不乐觉时，便知觉不苦不乐觉。",
            "evidenceFrames": [
              "references/scripture-proof/a046.jpg",
              "references/scripture-proof/b002.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/662A414E-1B2E-4B67-B848-DD8528F029CB.jpeg",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S14",
        "title": "便知苦受",
        "paragraphId": "S14-P05",
        "paragraphNumber": 5,
        "part": 1,
        "lines": [
          "啪！时间暂停，瞋心的锁链瞬间碎裂。外面的大雨虽然还在下，但你的内心，已经放晴了。"
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "觉苦觉时，便知觉苦觉。"
              }
            ],
            "source": "中阿含经 因品念处经",
            "text": "觉乐觉时，便知觉乐觉。觉苦觉时，便知觉苦觉。觉不苦不乐觉时，便知觉不苦不乐觉。",
            "evidenceFrames": [
              "references/scripture-proof/a046.jpg",
              "references/scripture-proof/b002.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/662A414E-1B2E-4B67-B848-DD8528F029CB.jpeg",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S15",
        "title": "感受图鉴",
        "paragraphId": "S15-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "学会了在苦乐中踩煞车，佛陀接著带我们把镜头拉近，看清感受更微细的「三种基因对比」。"
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "身／心的感受分类"
              }
            ],
            "source": "因品念处经",
            "text": "觉乐身、苦身、不苦不乐身；乐心、苦心、不苦不乐心；乐食、苦食、不苦不乐食、乐无食、苦无食、不苦不乐无食；乐欲、苦欲、不苦不乐欲。乐无欲觉、苦无欲觉、不苦不乐无欲觉时，便知觉不苦不乐无欲觉。",
            "evidenceFrames": [
              "references/scripture-proof/b006.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/D86791B4-6640-4FD4-BA5D-EF3E04B87F97.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S15",
        "title": "感受图鉴",
        "paragraphId": "S15-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "首先，去分辨这份感受是来自肉体，还是心灵？（身与心）"
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "身／心的感受分类"
              }
            ],
            "source": "因品念处经",
            "text": "觉乐身、苦身、不苦不乐身；乐心、苦心、不苦不乐心；乐食、苦食、不苦不乐食、乐无食、苦无食、不苦不乐无食；乐欲、苦欲、不苦不乐欲。乐无欲觉、苦无欲觉、不苦不乐无欲觉时，便知觉不苦不乐无欲觉。",
            "evidenceFrames": [
              "references/scripture-proof/b006.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/D86791B4-6640-4FD4-BA5D-EF3E04B87F97.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S15",
        "title": "感受图鉴",
        "paragraphId": "S15-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "是因为感官物欲得到满足的世俗享乐，还是远离物欲、内心沉静的精神法喜？"
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  3
                ],
                "focus": "食／无食的感受分类"
              }
            ],
            "source": "因品念处经",
            "text": "觉乐身、苦身、不苦不乐身；乐心、苦心、不苦不乐心；乐食、苦食、不苦不乐食、乐无食、苦无食、不苦不乐无食；乐欲、苦欲、不苦不乐欲。乐无欲觉、苦无欲觉、不苦不乐无欲觉时，便知觉不苦不乐无欲觉。",
            "evidenceFrames": [
              "references/scripture-proof/b006.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/D86791B4-6640-4FD4-BA5D-EF3E04B87F97.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S15",
        "title": "感受图鉴",
        "paragraphId": "S15-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "还有，这份快乐背后，是带著「好想抓紧」的焦虑欲望，还是不求回报的全然自在？（欲与无欲）"
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  4,
                  5
                ],
                "focus": "欲／无欲；便知"
              }
            ],
            "source": "因品念处经",
            "text": "觉乐身、苦身、不苦不乐身；乐心、苦心、不苦不乐心；乐食、苦食、不苦不乐食、乐无食、苦无食、不苦不乐无食；乐欲、苦欲、不苦不乐欲。乐无欲觉、苦无欲觉、不苦不乐无欲觉时，便知觉不苦不乐无欲觉。",
            "evidenceFrames": [
              "references/scripture-proof/b006.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/D86791B4-6640-4FD4-BA5D-EF3E04B87F97.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S15",
        "title": "感受图鉴",
        "paragraphId": "S15-P05",
        "paragraphNumber": 5,
        "part": 1,
        "lines": [
          "不论感受怎么变化，小猫都在图鉴上盖上「便知」的印章。看清它、分类它，它就只是大脑的一颗零件，再也无法绑架你。"
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  4,
                  5
                ],
                "focus": "欲／无欲；便知"
              }
            ],
            "source": "因品念处经",
            "text": "觉乐身、苦身、不苦不乐身；乐心、苦心、不苦不乐心；乐食、苦食、不苦不乐食、乐无食、苦无食、不苦不乐无食；乐欲、苦欲、不苦不乐欲。乐无欲觉、苦无欲觉、不苦不乐无欲觉时，便知觉不苦不乐无欲觉。",
            "evidenceFrames": [
              "references/scripture-proof/b006.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/D86791B4-6640-4FD4-BA5D-EF3E04B87F97.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S16",
        "title": "内外观受",
        "paragraphId": "S16-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "当这把觉察的透视镜越来越清晰，你不仅能向内看透自己内心情绪的风浪，当外在环境变化，或是看见身边的人在生气、焦虑时，"
        ],
        "quotes": [
          {
            "quoteId": "Q10",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1
                ],
                "focus": "观内觉如觉，观外觉如觉"
              }
            ],
            "source": "中阿含经 因品念处经",
            "text": "如是比丘观内觉如觉，观外觉如觉，立念在觉，有知有见，有明有达，是谓比丘观觉如觉。若比丘、比丘尼如是少少观觉如觉者，是谓观觉如觉念处。",
            "evidenceFrames": [
              "references/scripture-proof/b011.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/236DF7C4-998F-425E-8C89-C3AE82F54330.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S16",
        "title": "内外观受",
        "paragraphId": "S16-P01",
        "paragraphNumber": 1,
        "part": 2,
        "lines": [
          "你也能穿透表象，看见他们背后的感受浪潮。"
        ],
        "quotes": [
          {
            "quoteId": "Q10",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1
                ],
                "focus": "观内觉如觉，观外觉如觉"
              }
            ],
            "source": "中阿含经 因品念处经",
            "text": "如是比丘观内觉如觉，观外觉如觉，立念在觉，有知有见，有明有达，是谓比丘观觉如觉。若比丘、比丘尼如是少少观觉如觉者，是谓观觉如觉念处。",
            "evidenceFrames": [
              "references/scripture-proof/b011.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/236DF7C4-998F-425E-8C89-C3AE82F54330.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S16",
        "title": "内外观受",
        "paragraphId": "S16-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "面对如此庞杂的感受运作，佛陀在经文最后叮咛我们要「少少观」。修行的觉察力无法一步登天。"
        ],
        "quotes": [
          {
            "quoteId": "Q10",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  2,
                  3
                ],
                "focus": "少少观觉如觉"
              }
            ],
            "source": "中阿含经 因品念处经",
            "text": "如是比丘观内觉如觉，观外觉如觉，立念在觉，有知有见，有明有达，是谓比丘观觉如觉。若比丘、比丘尼如是少少观觉如觉者，是谓观觉如觉念处。",
            "evidenceFrames": [
              "references/scripture-proof/b011.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/236DF7C4-998F-425E-8C89-C3AE82F54330.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S16",
        "title": "内外观受",
        "paragraphId": "S16-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "我们必须从微小的局部开始，渐次地、深入地去剖析每一个生起的感受。"
        ],
        "quotes": [
          {
            "quoteId": "Q10",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  2,
                  3
                ],
                "focus": "少少观觉如觉"
              }
            ],
            "source": "中阿含经 因品念处经",
            "text": "如是比丘观内觉如觉，观外觉如觉，立念在觉，有知有见，有明有达，是谓比丘观觉如觉。若比丘、比丘尼如是少少观觉如觉者，是谓观觉如觉念处。",
            "evidenceFrames": [
              "references/scripture-proof/b011.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/236DF7C4-998F-425E-8C89-C3AE82F54330.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S16",
        "title": "内外观受",
        "paragraphId": "S16-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "当你能够这样微密且持续地观察，你便不再卷入盲目的情绪冲突，而是带著清明与慈悲，立念在觉。"
        ],
        "quotes": [
          {
            "quoteId": "Q10",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  4,
                  5
                ],
                "focus": "立念在觉，有知有见，有明有达"
              }
            ],
            "source": "中阿含经 因品念处经",
            "text": "如是比丘观内觉如觉，观外觉如觉，立念在觉，有知有见，有明有达，是谓比丘观觉如觉。若比丘、比丘尼如是少少观觉如觉者，是谓观觉如觉念处。",
            "evidenceFrames": [
              "references/scripture-proof/b011.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/236DF7C4-998F-425E-8C89-C3AE82F54330.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S16",
        "title": "内外观受",
        "paragraphId": "S16-P05",
        "paragraphNumber": 5,
        "part": 1,
        "lines": [
          "这就是佛陀所说的：「有知有见，有明有达。」透过一点一滴如实的觉察，你终于拥有了看穿一切感受幻术的终极智慧。"
        ],
        "quotes": [
          {
            "quoteId": "Q10",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  4,
                  5
                ],
                "focus": "立念在觉，有知有见，有明有达"
              }
            ],
            "source": "中阿含经 因品念处经",
            "text": "如是比丘观内觉如觉，观外觉如觉，立念在觉，有知有见，有明有达，是谓比丘观觉如觉。若比丘、比丘尼如是少少观觉如觉者，是谓观觉如觉念处。",
            "evidenceFrames": [
              "references/scripture-proof/b011.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/236DF7C4-998F-425E-8C89-C3AE82F54330.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "D03",
        "title": "观心",
        "sectionDivider": true,
        "lines": [
          "四念处 · 第三段",
          "静看念头与情绪如天气般生起、消散"
        ],
        "quotes": [],
        "image": "",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S17",
        "title": "心念处观测站",
        "paragraphId": "S17-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "来到四念处的第三站：「心念处」。首先，我们要成为客观的气象观测员。"
        ],
        "quotes": [
          {
            "quoteId": "Q11",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "有欲／无欲、有恚／无恚，知如真"
              }
            ],
            "source": "中阿含经 因品念处经",
            "text": "云何观心如心念处？比丘者，有欲心知有欲心如真，无欲心知无欲心如真，有恚、无恚，有痴、无痴，有秽污、无秽污。有合、有散，有下、有高，有小、有大，修、不修，定、不定，有不解脱心知不解脱心如真，有解脱心知解脱心如真。",
            "evidenceFrames": [
              "references/scripture-proof/b015.jpg"
            ],
            "afterParagraph": 2,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/7DB731F6-CA65-4F5F-A665-5221D2194981.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S17",
        "title": "心念处观测站",
        "paragraphId": "S17-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "如经文所说，当心里生起贪爱或愤怒时，如实记录：现在是有欲心、有恚心；当烦恼消散，也如实记录：「现在是无欲心、无恚心」。"
        ],
        "quotes": [
          {
            "quoteId": "Q11",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "有欲／无欲、有恚／无恚，知如真"
              }
            ],
            "source": "中阿含经 因品念处经",
            "text": "云何观心如心念处？比丘者，有欲心知有欲心如真，无欲心知无欲心如真，有恚、无恚，有痴、无痴，有秽污、无秽污。有合、有散，有下、有高，有小、有大，修、不修，定、不定，有不解脱心知不解脱心如真，有解脱心知解脱心如真。",
            "evidenceFrames": [
              "references/scripture-proof/b015.jpg"
            ],
            "afterParagraph": 2,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/7DB731F6-CA65-4F5F-A665-5221D2194981.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S18",
        "title": "观心无常",
        "paragraphId": "S18-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "当你记录久了，你会好奇：这些散乱的心、专注的心，到底从何而来？"
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5,
                  6
                ],
                "focus": "观习法，观尽法，并观习尽之法"
              }
            ],
            "source": "增壹阿含经壹入道品第十二",
            "text": "观习法，观尽法，并观习尽之法，思惟法观而自娱乐。",
            "evidenceFrames": [
              "references/scripture-proof/b019.jpg"
            ],
            "afterParagraph": 6,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/B8B53DDC-3F80-45AF-A76C-09EBC836A630.jpeg",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S18",
        "title": "观心无常",
        "paragraphId": "S18-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "我们的心，就像一只在森林里游荡的猿猴。他不停地攀捉树枝，「放一取一」，从来没有一刻停歇。猿猴抓的树枝，就是外在的「因缘境界」。"
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5,
                  6
                ],
                "focus": "观习法，观尽法，并观习尽之法"
              }
            ],
            "source": "增壹阿含经壹入道品第十二",
            "text": "观习法，观尽法，并观习尽之法，思惟法观而自娱乐。",
            "evidenceFrames": [
              "references/scripture-proof/b019.jpg"
            ],
            "afterParagraph": 6,
            "originalRelation": "原片下方引文對應"
          },
          {
            "quoteId": "Q15",
            "relation": "跨幕补充对照（非本幕下方字幕）",
            "mappings": [
              {
                "paragraphs": [
                  2,
                  3,
                  4
                ],
                "focus": "猿猴攀枝、放一取一、心意识异生异灭"
              }
            ],
            "source": "杂阿含第289经",
            "text": "犹如猕猴游林树间，须臾处处，攀捉枝条，放一取一，彼心、意、识亦复如是，异生、异灭。",
            "evidenceFrames": [
              "references/scripture-proof/b034.jpg"
            ],
            "afterParagraph": 4,
            "originalRelation": "跨幕補充對照（非本幕下方字幕）"
          }
        ],
        "image": "../../docs/mindfulness/assets/B8B53DDC-3F80-45AF-A76C-09EBC836A630.jpeg",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S18",
        "title": "观心无常",
        "paragraphId": "S18-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "当心抓住了讨厌的境界，「瞋心」就生起了；当心抓住了喜欢的境界，「贪欲」就生起了。当因缘过去、心放开了手，这些烦恼与渴望，"
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5,
                  6
                ],
                "focus": "观习法，观尽法，并观习尽之法"
              }
            ],
            "source": "增壹阿含经壹入道品第十二",
            "text": "观习法，观尽法，并观习尽之法，思惟法观而自娱乐。",
            "evidenceFrames": [
              "references/scripture-proof/b019.jpg"
            ],
            "afterParagraph": 6,
            "originalRelation": "原片下方引文對應"
          },
          {
            "quoteId": "Q15",
            "relation": "跨幕补充对照（非本幕下方字幕）",
            "mappings": [
              {
                "paragraphs": [
                  2,
                  3,
                  4
                ],
                "focus": "猿猴攀枝、放一取一、心意识异生异灭"
              }
            ],
            "source": "杂阿含第289经",
            "text": "犹如猕猴游林树间，须臾处处，攀捉枝条，放一取一，彼心、意、识亦复如是，异生、异灭。",
            "evidenceFrames": [
              "references/scripture-proof/b034.jpg"
            ],
            "afterParagraph": 4,
            "originalRelation": "跨幕補充對照（非本幕下方字幕）"
          }
        ],
        "image": "../../docs/mindfulness/assets/B8B53DDC-3F80-45AF-A76C-09EBC836A630.jpeg",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S18",
        "title": "观心无常",
        "paragraphId": "S18-P03",
        "paragraphNumber": 3,
        "part": 2,
        "lines": [
          "也就跟著灭去了。"
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5,
                  6
                ],
                "focus": "观习法，观尽法，并观习尽之法"
              }
            ],
            "source": "增壹阿含经壹入道品第十二",
            "text": "观习法，观尽法，并观习尽之法，思惟法观而自娱乐。",
            "evidenceFrames": [
              "references/scripture-proof/b019.jpg"
            ],
            "afterParagraph": 6,
            "originalRelation": "原片下方引文對應"
          },
          {
            "quoteId": "Q15",
            "relation": "跨幕补充对照（非本幕下方字幕）",
            "mappings": [
              {
                "paragraphs": [
                  2,
                  3,
                  4
                ],
                "focus": "猿猴攀枝、放一取一、心意识异生异灭"
              }
            ],
            "source": "杂阿含第289经",
            "text": "犹如猕猴游林树间，须臾处处，攀捉枝条，放一取一，彼心、意、识亦复如是，异生、异灭。",
            "evidenceFrames": [
              "references/scripture-proof/b034.jpg"
            ],
            "afterParagraph": 4,
            "originalRelation": "跨幕補充對照（非本幕下方字幕）"
          }
        ],
        "image": "../../docs/mindfulness/assets/B8B53DDC-3F80-45AF-A76C-09EBC836A630.jpeg",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S18",
        "title": "观心无常",
        "paragraphId": "S18-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "我们的心，就是这样跟著各种因缘条件，不断地生起、灭去、再生起。"
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5,
                  6
                ],
                "focus": "观习法，观尽法，并观习尽之法"
              }
            ],
            "source": "增壹阿含经壹入道品第十二",
            "text": "观习法，观尽法，并观习尽之法，思惟法观而自娱乐。",
            "evidenceFrames": [
              "references/scripture-proof/b019.jpg"
            ],
            "afterParagraph": 6,
            "originalRelation": "原片下方引文對應"
          },
          {
            "quoteId": "Q15",
            "relation": "跨幕补充对照（非本幕下方字幕）",
            "mappings": [
              {
                "paragraphs": [
                  2,
                  3,
                  4
                ],
                "focus": "猿猴攀枝、放一取一、心意识异生异灭"
              }
            ],
            "source": "杂阿含第289经",
            "text": "犹如猕猴游林树间，须臾处处，攀捉枝条，放一取一，彼心、意、识亦复如是，异生、异灭。",
            "evidenceFrames": [
              "references/scripture-proof/b034.jpg"
            ],
            "afterParagraph": 4,
            "originalRelation": "跨幕補充對照（非本幕下方字幕）"
          }
        ],
        "image": "../../docs/mindfulness/assets/B8B53DDC-3F80-45AF-A76C-09EBC836A630.jpeg",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S18",
        "title": "观心无常",
        "paragraphId": "S18-P05",
        "paragraphNumber": 5,
        "part": 1,
        "lines": [
          "看懂了这只因缘猿猴，我们就能打破大脑的「常颠倒」。我们总以为心是一个固定不变的实体。但其实，根本没有一个固定的心，"
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5,
                  6
                ],
                "focus": "观习法，观尽法，并观习尽之法"
              }
            ],
            "source": "增壹阿含经壹入道品第十二",
            "text": "观习法，观尽法，并观习尽之法，思惟法观而自娱乐。",
            "evidenceFrames": [
              "references/scripture-proof/b019.jpg"
            ],
            "afterParagraph": 6,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/B8B53DDC-3F80-45AF-A76C-09EBC836A630.jpeg",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S18",
        "title": "观心无常",
        "paragraphId": "S18-P05",
        "paragraphNumber": 5,
        "part": 2,
        "lines": [
          "只有无数个跟著境界快速生灭的「状态」。"
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5,
                  6
                ],
                "focus": "观习法，观尽法，并观习尽之法"
              }
            ],
            "source": "增壹阿含经壹入道品第十二",
            "text": "观习法，观尽法，并观习尽之法，思惟法观而自娱乐。",
            "evidenceFrames": [
              "references/scripture-proof/b019.jpg"
            ],
            "afterParagraph": 6,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/B8B53DDC-3F80-45AF-A76C-09EBC836A630.jpeg",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S18",
        "title": "观心无常",
        "paragraphId": "S18-P06",
        "paragraphNumber": 6,
        "part": 1,
        "lines": [
          "「观心无常」，就是看见心的因缘生灭。因缘还在继续，但看透真相的你，已经不再随之起舞。这，就是心念处的自由。"
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5,
                  6
                ],
                "focus": "观习法，观尽法，并观习尽之法"
              }
            ],
            "source": "增壹阿含经壹入道品第十二",
            "text": "观习法，观尽法，并观习尽之法，思惟法观而自娱乐。",
            "evidenceFrames": [
              "references/scripture-proof/b019.jpg"
            ],
            "afterParagraph": 6,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/B8B53DDC-3F80-45AF-A76C-09EBC836A630.jpeg",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "D04",
        "title": "观法",
        "sectionDivider": true,
        "lines": [
          "四念处 · 第四段",
          "辨认五盖障碍，长养七觉支，照见无我"
        ],
        "quotes": [],
        "image": "",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S19",
        "title": "法念处：辨认五盖",
        "paragraphId": "S19-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "来到四念处的最后一站：「法念处」。"
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "欲、瞋恚、睡眠、掉悔、疑及其生灭"
              }
            ],
            "source": "中阿含经 因品念处经",
            "text": "内实有欲知有欲如真，内实无欲知无欲如真，若未生欲而生者知如真，若已生欲灭不复生者知如真。如是瞋恚、睡眠、掉悔。内实有疑知有疑如真，内实无疑知无疑如真，若未生疑而生者知如真，若已生疑灭不复生者知如真。",
            "evidenceFrames": [
              "references/scripture-proof/b025.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/95D90BB7-2405-4DCC-BAA1-20C484761D9E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S19",
        "title": "法念处：辨认五盖",
        "paragraphId": "S19-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "此时，小猫的觉察力已经非常敏锐，他准备走向内心真正的清净与解脱。"
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "欲、瞋恚、睡眠、掉悔、疑及其生灭"
              }
            ],
            "source": "中阿含经 因品念处经",
            "text": "内实有欲知有欲如真，内实无欲知无欲如真，若未生欲而生者知如真，若已生欲灭不复生者知如真。如是瞋恚、睡眠、掉悔。内实有疑知有疑如真，内实无疑知无疑如真，若未生疑而生者知如真，若已生疑灭不复生者知如真。",
            "evidenceFrames": [
              "references/scripture-proof/b025.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/95D90BB7-2405-4DCC-BAA1-20C484761D9E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S19",
        "title": "法念处：辨认五盖",
        "paragraphId": "S19-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "然而在路上，挡在他面前的，是心智迷宫里的五个终极反派，佛陀称之为「五盖」，它们像厚厚的盖子一样，遮蔽了我们的智慧之光。"
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "欲、瞋恚、睡眠、掉悔、疑及其生灭"
              }
            ],
            "source": "中阿含经 因品念处经",
            "text": "内实有欲知有欲如真，内实无欲知无欲如真，若未生欲而生者知如真，若已生欲灭不复生者知如真。如是瞋恚、睡眠、掉悔。内实有疑知有疑如真，内实无疑知无疑如真，若未生疑而生者知如真，若已生疑灭不复生者知如真。",
            "evidenceFrames": [
              "references/scripture-proof/b025.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/95D90BB7-2405-4DCC-BAA1-20C484761D9E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S19",
        "title": "法念处：辨认五盖",
        "paragraphId": "S19-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "黏著不放的「贪欲」、火爆的「瞋恚」、让人昏沉想睡的「惛沉睡眠」、让心浮躁不安的「掉举追悔」，"
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "欲、瞋恚、睡眠、掉悔、疑及其生灭"
              }
            ],
            "source": "中阿含经 因品念处经",
            "text": "内实有欲知有欲如真，内实无欲知无欲如真，若未生欲而生者知如真，若已生欲灭不复生者知如真。如是瞋恚、睡眠、掉悔。内实有疑知有疑如真，内实无疑知无疑如真，若未生疑而生者知如真，若已生疑灭不复生者知如真。",
            "evidenceFrames": [
              "references/scripture-proof/b025.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/95D90BB7-2405-4DCC-BAA1-20C484761D9E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S19",
        "title": "法念处：辨认五盖",
        "paragraphId": "S19-P04",
        "paragraphNumber": 4,
        "part": 2,
        "lines": [
          "以及在十字路口犹豫不决、怀疑修行的「疑」。"
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "欲、瞋恚、睡眠、掉悔、疑及其生灭"
              }
            ],
            "source": "中阿含经 因品念处经",
            "text": "内实有欲知有欲如真，内实无欲知无欲如真，若未生欲而生者知如真，若已生欲灭不复生者知如真。如是瞋恚、睡眠、掉悔。内实有疑知有疑如真，内实无疑知无疑如真，若未生疑而生者知如真，若已生疑灭不复生者知如真。",
            "evidenceFrames": [
              "references/scripture-proof/b025.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/95D90BB7-2405-4DCC-BAA1-20C484761D9E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S19",
        "title": "法念处：辨认五盖",
        "paragraphId": "S19-P05",
        "paragraphNumber": 5,
        "part": 1,
        "lines": [
          "这五只小怪兽，无时无刻不在阻碍我们回到当下。"
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "欲、瞋恚、睡眠、掉悔、疑及其生灭"
              }
            ],
            "source": "中阿含经 因品念处经",
            "text": "内实有欲知有欲如真，内实无欲知无欲如真，若未生欲而生者知如真，若已生欲灭不复生者知如真。如是瞋恚、睡眠、掉悔。内实有疑知有疑如真，内实无疑知无疑如真，若未生疑而生者知如真，若已生疑灭不复生者知如真。",
            "evidenceFrames": [
              "references/scripture-proof/b025.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/95D90BB7-2405-4DCC-BAA1-20C484761D9E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S20",
        "title": "法念处：七觉支",
        "paragraphId": "S20-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "面对这五个反派，佛陀教导我们不需要用愤怒去对抗。"
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "relation": "承接上一幕引文（非本幕下方字幕）",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "内实有欲／无欲及已生灭去"
              }
            ],
            "source": "中阿含经 因品念处经",
            "text": "内实有欲知有欲如真，内实无欲知无欲如真，若未生欲而生者知如真，若已生欲灭不复生者知如真。如是瞋恚、睡眠、掉悔。内实有疑知有疑如真，内实无疑知无疑如真，若未生疑而生者知如真，若已生疑灭不复生者知如真。",
            "evidenceFrames": [
              "references/scripture-proof/b025.jpg"
            ],
            "afterParagraph": 2,
            "originalRelation": "承接上一幕引文（非本幕下方字幕）"
          }
        ],
        "image": "../../docs/mindfulness/assets/9BFFC0D8-7F5B-4FDB-AA41-0022B5F476DB.jpeg",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S20",
        "title": "法念处：七觉支",
        "paragraphId": "S20-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "当贪欲或怀疑生起时，小猫平静地看著它：「喔，反派小怪兽出现了。」当它们消失时，也如实觉察：「喔，反派离开了。」"
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "relation": "承接上一幕引文（非本幕下方字幕）",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "内实有欲／无欲及已生灭去"
              }
            ],
            "source": "中阿含经 因品念处经",
            "text": "内实有欲知有欲如真，内实无欲知无欲如真，若未生欲而生者知如真，若已生欲灭不复生者知如真。如是瞋恚、睡眠、掉悔。内实有疑知有疑如真，内实无疑知无疑如真，若未生疑而生者知如真，若已生疑灭不复生者知如真。",
            "evidenceFrames": [
              "references/scripture-proof/b025.jpg"
            ],
            "afterParagraph": 2,
            "originalRelation": "承接上一幕引文（非本幕下方字幕）"
          }
        ],
        "image": "../../docs/mindfulness/assets/9BFFC0D8-7F5B-4FDB-AA41-0022B5F476DB.jpeg",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S20",
        "title": "法念处：七觉支",
        "paragraphId": "S20-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "同时，小猫点亮了内心的终极解药「七觉支」。"
        ],
        "quotes": [
          {
            "quoteId": "Q14",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  3,
                  4,
                  5
                ],
                "focus": "念、择法、精进、喜、息、定、舍；转修增广"
              }
            ],
            "source": "因品念处经",
            "text": "内实有念觉支知有念觉支如真，内实无念觉支知无念觉支如真，若未生念觉支而生者知如真，若已生念觉支便住不忘而不衰退，转修增广者知如真。如是择法、精进、喜、息、定。比丘者，内实有舍觉支知有舍觉支如真，内实无舍觉支知无舍觉支如真，若未生舍觉支而生者知如真，若已生舍觉支便住不忘而不衰退，转修增广者知如真。",
            "evidenceFrames": [
              "references/scripture-proof/b030.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/9BFFC0D8-7F5B-4FDB-AA41-0022B5F476DB.jpeg",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S20",
        "title": "法念处：七觉支",
        "paragraphId": "S20-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "保持稳固的「念」、仔细辨别的「择法」、永不放弃的「精进」、内心涌现的「喜悦」、身心轻安的「息」、安稳不动的「定」、平等的「舍」。"
        ],
        "quotes": [
          {
            "quoteId": "Q14",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  3,
                  4,
                  5
                ],
                "focus": "念、择法、精进、喜、息、定、舍；转修增广"
              }
            ],
            "source": "因品念处经",
            "text": "内实有念觉支知有念觉支如真，内实无念觉支知无念觉支如真，若未生念觉支而生者知如真，若已生念觉支便住不忘而不衰退，转修增广者知如真。如是择法、精进、喜、息、定。比丘者，内实有舍觉支知有舍觉支如真，内实无舍觉支知无舍觉支如真，若未生舍觉支而生者知如真，若已生舍觉支便住不忘而不衰退，转修增广者知如真。",
            "evidenceFrames": [
              "references/scripture-proof/b030.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/9BFFC0D8-7F5B-4FDB-AA41-0022B5F476DB.jpeg",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S20",
        "title": "法念处：七觉支",
        "paragraphId": "S20-P05",
        "paragraphNumber": 5,
        "part": 1,
        "lines": [
          "当这七种觉醒的光明道具亮起，心灵进入了初禅到四禅的极致清净。五只小怪兽发现自己被彻底看穿，便在光芒中，渐渐化为无害的烟雾而消散。"
        ],
        "quotes": [
          {
            "quoteId": "Q14",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  3,
                  4,
                  5
                ],
                "focus": "念、择法、精进、喜、息、定、舍；转修增广"
              }
            ],
            "source": "因品念处经",
            "text": "内实有念觉支知有念觉支如真，内实无念觉支知无念觉支如真，若未生念觉支而生者知如真，若已生念觉支便住不忘而不衰退，转修增广者知如真。如是择法、精进、喜、息、定。比丘者，内实有舍觉支知有舍觉支如真，内实无舍觉支知无舍觉支如真，若未生舍觉支而生者知如真，若已生舍觉支便住不忘而不衰退，转修增广者知如真。",
            "evidenceFrames": [
              "references/scripture-proof/b030.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/9BFFC0D8-7F5B-4FDB-AA41-0022B5F476DB.jpeg",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S21",
        "title": "放下刺藤",
        "paragraphId": "S21-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "这时候，小猫迎来了生命中更深一层的洞察。"
        ],
        "quotes": [
          {
            "quoteId": "Q15",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3
                ],
                "focus": "心、意、识，异生、异灭"
              }
            ],
            "source": "杂阿含第289经",
            "text": "犹如猕猴游林树间，须臾处处，攀捉枝条，放一取一，彼心、意、识亦复如是，异生、异灭。",
            "evidenceFrames": [
              "references/scripture-proof/b034.jpg"
            ],
            "afterParagraph": 3,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/3DF2D5E4-25B8-47F8-B159-56DD4189763D.jpeg",
        "dimensions": [
          1536,
          864
        ]
      },
      {
        "scene": "S21",
        "title": "放下刺藤",
        "paragraphId": "S21-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "看著左边的画面，当心盲目抓住讨厌的刺藤时，痛苦与怒气就因缘而生；"
        ],
        "quotes": [
          {
            "quoteId": "Q15",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3
                ],
                "focus": "心、意、识，异生、异灭"
              }
            ],
            "source": "杂阿含第289经",
            "text": "犹如猕猴游林树间，须臾处处，攀捉枝条，放一取一，彼心、意、识亦复如是，异生、异灭。",
            "evidenceFrames": [
              "references/scripture-proof/b034.jpg"
            ],
            "afterParagraph": 3,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/3DF2D5E4-25B8-47F8-B159-56DD4189763D.jpeg",
        "dimensions": [
          1536,
          864
        ]
      },
      {
        "scene": "S21",
        "title": "放下刺藤",
        "paragraphId": "S21-P02",
        "paragraphNumber": 2,
        "part": 2,
        "lines": [
          "再看看右边，当心选择放开手、安住在清净的莲花上时，怒气就因缘而灭。"
        ],
        "quotes": [
          {
            "quoteId": "Q15",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3
                ],
                "focus": "心、意、识，异生、异灭"
              }
            ],
            "source": "杂阿含第289经",
            "text": "犹如猕猴游林树间，须臾处处，攀捉枝条，放一取一，彼心、意、识亦复如是，异生、异灭。",
            "evidenceFrames": [
              "references/scripture-proof/b034.jpg"
            ],
            "afterParagraph": 3,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/3DF2D5E4-25B8-47F8-B159-56DD4189763D.jpeg",
        "dimensions": [
          1536,
          864
        ]
      },
      {
        "scene": "S21",
        "title": "放下刺藤",
        "paragraphId": "S21-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "不管是烦恼还是清净，都只是跟著条件因缘，在不停地生起、灭去……"
        ],
        "quotes": [
          {
            "quoteId": "Q15",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3
                ],
                "focus": "心、意、识，异生、异灭"
              }
            ],
            "source": "杂阿含第289经",
            "text": "犹如猕猴游林树间，须臾处处，攀捉枝条，放一取一，彼心、意、识亦复如是，异生、异灭。",
            "evidenceFrames": [
              "references/scripture-proof/b034.jpg"
            ],
            "afterParagraph": 3,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/3DF2D5E4-25B8-47F8-B159-56DD4189763D.jpeg",
        "dimensions": [
          1536,
          864
        ]
      },
      {
        "scene": "S22",
        "title": "观法无我",
        "paragraphId": "S22-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "那大脑一直以来以为烦恼或清净的那个「我」，到底在哪里？"
        ],
        "quotes": [
          {
            "quoteId": "Q16",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "如实正观世间集灭，不生有无见"
              }
            ],
            "source": "杂阿含第262经",
            "text": "如实正观世间集者，则不生世间无见；如实正观世间灭，则不生世间有见。",
            "evidenceFrames": [
              "references/scripture-proof/b037.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/45459DE4-E662-49FB-81B6-B914997A03C9.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S22",
        "title": "观法无我",
        "paragraphId": "S22-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "我们总是执著地认为「这是我的痛苦、我的性格、我的身体」，这就是最后的大魔王：「我颠倒」。"
        ],
        "quotes": [
          {
            "quoteId": "Q16",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "如实正观世间集灭，不生有无见"
              }
            ],
            "source": "杂阿含第262经",
            "text": "如实正观世间集者，则不生世间无见；如实正观世间灭，则不生世间有见。",
            "evidenceFrames": [
              "references/scripture-proof/b037.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/45459DE4-E662-49FB-81B6-B914997A03C9.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S22",
        "title": "观法无我",
        "paragraphId": "S22-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "在法念处的世界里，佛法带我们看清真相：如实正观世间集者，则不生世间无见；如实正观世间灭，则不生世间有见。"
        ],
        "quotes": [
          {
            "quoteId": "Q16",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "如实正观世间集灭，不生有无见"
              }
            ],
            "source": "杂阿含第262经",
            "text": "如实正观世间集者，则不生世间无见；如实正观世间灭，则不生世间有见。",
            "evidenceFrames": [
              "references/scripture-proof/b037.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/45459DE4-E662-49FB-81B6-B914997A03C9.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S22",
        "title": "观法无我",
        "paragraphId": "S22-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "心智的运作，只是一场由因缘共同编织出来的舞台剧。根本没有一个固定不变的「我」在控制一切！"
        ],
        "quotes": [
          {
            "quoteId": "Q16",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "如实正观世间集灭，不生有无见"
              }
            ],
            "source": "杂阿含第262经",
            "text": "如实正观世间集者，则不生世间无见；如实正观世间灭，则不生世间有见。",
            "evidenceFrames": [
              "references/scripture-proof/b037.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/45459DE4-E662-49FB-81B6-B914997A03C9.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S22",
        "title": "观法无我",
        "paragraphId": "S22-P05",
        "paragraphNumber": 5,
        "part": 1,
        "lines": [
          "领悟到「观法无我」，这个「我执」也被彻底看破了。"
        ],
        "quotes": [
          {
            "quoteId": "Q16",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "如实正观世间集灭，不生有无见"
              }
            ],
            "source": "杂阿含第262经",
            "text": "如实正观世间集者，则不生世间无见；如实正观世间灭，则不生世间有见。",
            "evidenceFrames": [
              "references/scripture-proof/b037.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/45459DE4-E662-49FB-81B6-B914997A03C9.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S23",
        "title": "牧牛守田",
        "paragraphId": "S23-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "听完「身、受、心、法」四个章节，你可能会觉得：修行是不是一件很累、一辈子都要神经紧绷的事？"
        ],
        "quotes": [
          {
            "quoteId": "Q17",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "牧牛儿执杖往遮；不受、断、除、吐"
              }
            ],
            "source": "中阿含经 因品念经",
            "text": "是故牧牛儿执杖往遮。我亦如是，生欲念，不受、断、除、吐，生恚念、害念，不受、断、除、吐。所以者何？我见因此故，必生无量恶不善之法。",
            "evidenceFrames": [
              "references/scripture-proof/b040.jpg"
            ],
            "afterParagraph": 2,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/CED3CE88-8343-4D7A-870F-4B2FAD34E1CA.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S23",
        "title": "牧牛守田",
        "paragraphId": "S23-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "佛陀用牧牛比喻：春天谷物未收成前，牧牛人必须时刻警戒，用「觉察的杖」阻挡狂乱的心冲入诱惑的稻田，避免不善的心念践踏我们的生活。"
        ],
        "quotes": [
          {
            "quoteId": "Q17",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "牧牛儿执杖往遮；不受、断、除、吐"
              }
            ],
            "source": "中阿含经 因品念经",
            "text": "是故牧牛儿执杖往遮。我亦如是，生欲念，不受、断、除、吐，生恚念、害念，不受、断、除、吐。所以者何？我见因此故，必生无量恶不善之法。",
            "evidenceFrames": [
              "references/scripture-proof/b040.jpg"
            ],
            "afterParagraph": 2,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/CED3CE88-8343-4D7A-870F-4B2FAD34E1CA.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S23",
        "title": "牧牛守田",
        "paragraphId": "S23-P02",
        "paragraphNumber": 2,
        "part": 2,
        "lines": [
          "修行初期，需要这份警觉与守护。"
        ],
        "quotes": [
          {
            "quoteId": "Q17",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "牧牛儿执杖往遮；不受、断、除、吐"
              }
            ],
            "source": "中阿含经 因品念经",
            "text": "是故牧牛儿执杖往遮。我亦如是，生欲念，不受、断、除、吐，生恚念、害念，不受、断、除、吐。所以者何？我见因此故，必生无量恶不善之法。",
            "evidenceFrames": [
              "references/scripture-proof/b040.jpg"
            ],
            "afterParagraph": 2,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/CED3CE88-8343-4D7A-870F-4B2FAD34E1CA.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S24",
        "title": "收成后安住",
        "paragraphId": "S24-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "但是，这种紧绷防范并不是修行的终点。"
        ],
        "quotes": [
          {
            "quoteId": "Q18",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "我牛在群中；无欲念、无恚念、无害念；向法次法"
              }
            ],
            "source": "中阿含经 因品念经",
            "text": "是故彼作是念：「我牛在群中。」我亦如是，生无欲念已，复生念向法次法，生无恚念、无害念已，复生念向法次法。所以者何？我不见因此生无量恶不善之法。",
            "evidenceFrames": [
              "references/scripture-proof/b044.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/D36D3E3A-5B66-4701-B27C-42DF12C06155.png",
        "dimensions": [
          1672,
          940
        ]
      },
      {
        "scene": "S24",
        "title": "收成后安住",
        "paragraphId": "S24-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "到了秋天，当所有的谷物都收成完毕了，田地里一片干净，再也没有什么会被践踏破坏。这时，牧牛人放下那根曾经紧握的棍子，"
        ],
        "quotes": [
          {
            "quoteId": "Q18",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "我牛在群中；无欲念、无恚念、无害念；向法次法"
              }
            ],
            "source": "中阿含经 因品念经",
            "text": "是故彼作是念：「我牛在群中。」我亦如是，生无欲念已，复生念向法次法，生无恚念、无害念已，复生念向法次法。所以者何？我不见因此生无量恶不善之法。",
            "evidenceFrames": [
              "references/scripture-proof/b044.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/D36D3E3A-5B66-4701-B27C-42DF12C06155.png",
        "dimensions": [
          1672,
          940
        ]
      },
      {
        "scene": "S24",
        "title": "收成后安住",
        "paragraphId": "S24-P02",
        "paragraphNumber": 2,
        "part": 2,
        "lines": [
          "放心地让平静的牛群待在广阔的田野中，自己在树下乘凉、悠闲地躺著。"
        ],
        "quotes": [
          {
            "quoteId": "Q18",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "我牛在群中；无欲念、无恚念、无害念；向法次法"
              }
            ],
            "source": "中阿含经 因品念经",
            "text": "是故彼作是念：「我牛在群中。」我亦如是，生无欲念已，复生念向法次法，生无恚念、无害念已，复生念向法次法。所以者何？我不见因此生无量恶不善之法。",
            "evidenceFrames": [
              "references/scripture-proof/b044.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/D36D3E3A-5B66-4701-B27C-42DF12C06155.png",
        "dimensions": [
          1672,
          940
        ]
      },
      {
        "scene": "S24",
        "title": "收成后安住",
        "paragraphId": "S24-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "这，就是四念处修持圆满的状态。当你透过一次次的觉察，断除了贪瞋痴的恶法，你的心田已经回归最初的干净。"
        ],
        "quotes": [
          {
            "quoteId": "Q18",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "我牛在群中；无欲念、无恚念、无害念；向法次法"
              }
            ],
            "source": "中阿含经 因品念经",
            "text": "是故彼作是念：「我牛在群中。」我亦如是，生无欲念已，复生念向法次法，生无恚念、无害念已，复生念向法次法。所以者何？我不见因此生无量恶不善之法。",
            "evidenceFrames": [
              "references/scripture-proof/b044.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/D36D3E3A-5B66-4701-B27C-42DF12C06155.png",
        "dimensions": [
          1672,
          940
        ]
      },
      {
        "scene": "S24",
        "title": "收成后安住",
        "paragraphId": "S24-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "这时，你不再需要刻意对抗、不再需要用力控制。你的心将变得像这片收成后的田野一样，无比开阔、放松且放下。"
        ],
        "quotes": [
          {
            "quoteId": "Q18",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "我牛在群中；无欲念、无恚念、无害念；向法次法"
              }
            ],
            "source": "中阿含经 因品念经",
            "text": "是故彼作是念：「我牛在群中。」我亦如是，生无欲念已，复生念向法次法，生无恚念、无害念已，复生念向法次法。所以者何？我不见因此生无量恶不善之法。",
            "evidenceFrames": [
              "references/scripture-proof/b044.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/D36D3E3A-5B66-4701-B27C-42DF12C06155.png",
        "dimensions": [
          1672,
          940
        ]
      },
      {
        "scene": "S24",
        "title": "收成后安住",
        "paragraphId": "S24-P05",
        "paragraphNumber": 5,
        "part": 1,
        "lines": [
          "你只是安住在当下，静静地享受那份真正的涅槃与自由。"
        ],
        "quotes": [
          {
            "quoteId": "Q18",
            "relation": "原片下方引文对应",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "我牛在群中；无欲念、无恚念、无害念；向法次法"
              }
            ],
            "source": "中阿含经 因品念经",
            "text": "是故彼作是念：「我牛在群中。」我亦如是，生无欲念已，复生念向法次法，生无恚念、无害念已，复生念向法次法。所以者何？我不见因此生无量恶不善之法。",
            "evidenceFrames": [
              "references/scripture-proof/b044.jpg"
            ],
            "afterParagraph": 5,
            "originalRelation": "原片下方引文對應"
          }
        ],
        "image": "../../docs/mindfulness/assets/D36D3E3A-5B66-4701-B27C-42DF12C06155.png",
        "dimensions": [
          1672,
          940
        ]
      },
      {
        "scene": "S25",
        "title": "四念处总结",
        "lines": [],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/D36D3E3A-5B66-4701-B27C-42DF12C06155.png",
        "dimensions": [
          1672,
          940
        ],
        "summary": true
      },
      {
        "scene": "afterword",
        "title": "制作说明｜走入经藏的起点",
        "lines": [
          "本绘本所呈现的内容，系以《中阿含经》〈念处经〉为主，参照《中阿含经》〈念经〉、《杂阿含经》、《增壹阿含经》及《增支部》〈颠倒经〉所制作。",
          "为了让读者更亲近佛法，我们以图文并茂的方式，用白话语言说明经意。",
          "然而，绘本的诠释难免简略，无法完全涵盖原经的深义。解读仍请以原经文为准。",
          "我们诚挚地鼓励读者参阅原经文，细细品味佛陀的智慧与慈悲。",
          "也希望这本绘本能成为您走入经藏的起点。"
        ],
        "quotes": [],
        "image": null,
        "dimensions": null,
        "afterword": true
      }
    ],
    "stringMap": {
      "1.身與心": "1.身与心",
      "2.食與無食": "2.食与无食",
      "3.欲與無欲": "3.欲与无欲",
      "A Wandering Mind Is an Unhappy Mind": "A Wandering Mind Is an Unhappy Mind",
      "Matthew A. Killingsworth* and Daniel T. Gilbert": "Matthew A. Killingsworth* and Daniel T. Gilbert",
      "POPPING": "POPPING",
      "不放逸": "不放逸",
      "中格：觀受是苦": "中格：观受是苦",
      "伴隨欲望的樂受": "伴随欲望的乐受",
      "住": "住",
      "便知": "便知",
      "便知墨水": "便知墨水",
      "便知樂受生起": "便知乐受生起",
      "便知苦受生起": "便知苦受生起",
      "便知！": "便知！",
      "倒退": "倒退",
      "出世間的清淨受": "出世间的清净受",
      "前四格：飽滿、發脹、腐壞、啃食": "前四格：饱满、发胀、腐坏、啃食",
      "受念處-觀受是苦": "受念处-观受是苦",
      "右格：便知樂受生起": "右格：便知乐受生起",
      "右格：便知苦受生起": "右格：便知苦受生起",
      "右格：怒氣消融": "右格：怒气消融",
      "右格：離苦解脫": "右格：离苦解脱",
      "向內看": "向内看",
      "向外看": "向外看",
      "吸氣": "吸气",
      "呼氣": "呼气",
      "喜": "喜",
      "喜受": "喜受",
      "喜悅生起": "喜悦生起",
      "噉相、散相（被啃食與分解）": "噉相、散相（被啃食与分解）",
      "四聖諦-離苦解脫": "四圣谛-离苦解脱",
      "四顛倒": "四颠倒",
      "坐": "坐",
      "壞相、血塗相": "坏相、血涂相",
      "定": "定",
      "寤": "寤",
      "專心走路": "专心走路",
      "專注當下\n才會快樂": "专注当下\n才会快乐",
      "左格：怒氣升起": "左格：怒气升起",
      "左格：樂受生起": "左格：乐受生起",
      "左格：樂顛倒": "左格：乐颠倒",
      "左格：苦受生起": "左格：苦受生起",
      "常": "常",
      "後兩格：果核與灰土": "后两格：果核与灰土",
      "心念處觀測站": "心念处观测站",
      "心情難過的苦受": "心情难过的苦受",
      "快轉": "快转",
      "念": "念",
      "怒氣升起": "怒气升起",
      "怒氣消融": "怒气消融",
      "息": "息",
      "惛沉": "惛沉",
      "感受有很多種，\n我們一起來認識它們，\n便知就能不被牽著走！": "感受有很多种，\n我们一起来认识它们，\n便知就能不被牵著走！",
      "感官的樂受": "感官的乐受",
      "憂受": "忧受",
      "我": "我",
      "抓住刺藤，心生煩惱": "抓住刺藤，心生烦恼",
      "抓到水果，心生歡喜": "抓到水果，心生欢喜",
      "捨": "舍",
      "掉悔": "掉悔",
      "擇法": "择法",
      "放下刺藤，心歸平靜": "放下刺藤，心归平静",
      "放下執著的樂受": "放下执著的乐受",
      "放逸：惛沉睡眠蓋": "放逸：惛沉睡眠盖",
      "放逸：掉舉追悔蓋": "放逸：掉举追悔盖",
      "早晨睜開眼睛": "早晨睁开眼睛",
      "時間暫停": "时间暂停",
      "樂": "乐",
      "樂受": "乐受",
      "樂受生起": "乐受生起",
      "樂顛倒-以苦為樂": "乐颠倒-以苦为乐",
      "氣流（風）": "气流（风）",
      "液體（水）": "液体（水）",
      "淨": "净",
      "淨顛倒": "净颠倒",
      "溫暖（火）": "温暖（火）",
      "燒相、灰土相（回歸大地）": "烧相、灰土相（回归大地）",
      "疑": "疑",
      "瞋恚": "瞋恚",
      "端正坐著": "端正坐著",
      "第一欄上下對照：身與心": "第一栏上下对照：身与心",
      "第三欄上下對照：欲與無欲": "第三栏上下对照：欲与无欲",
      "第二欄上下對照：食與無食": "第二栏上下对照：食与无食",
      "精進": "精进",
      "紅潤飽滿的蘋果": "红润饱满的苹果",
      "脹相、青瘀相（初期變化）": "胀相、青瘀相（初期变化）",
      "臥": "卧",
      "苦受": "苦受",
      "苦受生起": "苦受生起",
      "行": "行",
      "覺的圖鑑": "觉的图鉴",
      "觀受：釐清三受・分辨身心、食與無食、欲與無欲。 → 破「樂」顛倒（觀受是苦）": "观受：厘清三受・分辨身心、食与无食、欲与无欲。 → 破「乐」颠倒（观受是苦）",
      "觀心無常": "观心无常",
      "觀心：覺察心境天氣（有無貪瞋癡）・洞見因緣生滅 → 破「常」顛倒（觀心無常）": "观心：觉察心境天气（有无贪瞋痴）・洞见因缘生灭 → 破「常」颠倒（观心无常）",
      "觀法無我": "观法无我",
      "觀法：點亮七覺支的光明道具・徹底擊碎我執。 → 破「我」顛倒（觀法無我）": "观法：点亮七觉支的光明道具・彻底击碎我执。 → 破「我」颠倒（观法无我）",
      "觀測日誌": "观测日志",
      "觀測重點：\n☑ 身體\n☑ 感受\n☑ 想法\n☑ 心念\n☑ 自己\n☑ 他人": "观测重点：\n☑ 身体\n☑ 感受\n☑ 想法\n☑ 心念\n☑ 自己\n☑ 他人",
      "觀身不淨": "观身不净",
      "觀身：觀呼吸・觀行住坐臥・四界分別觀・不淨觀・死屍觀 → 破「淨」顛倒（觀身不淨）": "观身：观呼吸・观行住坐卧・四界分别观・不净观・死尸观 → 破「净」颠倒（观身不净）",
      "記錄": "记录",
      "貪欲": "贪欲",
      "身體不適的苦受": "身体不适的苦受",
      "閉眼入睡": "闭眼入睡",
      "離別": "离别",
      "靜靜站立": "静静站立",
      "骨架（地）": "骨架（地）",
      "骨相、白骨相（只剩骨架）": "骨相、白骨相（只剩骨架）"
    },
    "sceneTitles": {
      "S01": "研究引子",
      "S02": "想快转的爸爸",
      "S03": "想倒退的爸爸",
      "S04": "人在餐桌，心不在",
      "S05": "回到当下",
      "S06": "身念处：日常姿势",
      "S07": "身念处：呼吸",
      "S08": "四颠倒总览",
      "S09": "净颠倒",
      "S10": "观身不净：四界",
      "S11": "观身不净：变坏譬喻",
      "S12": "观受是苦",
      "S13": "便知乐受",
      "S14": "便知苦受",
      "S15": "感受图鉴",
      "S16": "内外观受",
      "S17": "心念处观测站",
      "S18": "观心无常",
      "S19": "法念处：辨认五盖",
      "S20": "法念处：七觉支",
      "S21": "放下刺藤",
      "S22": "观法无我",
      "S23": "牧牛守田",
      "S24": "收成后安住",
      "S25": "四念处总结",
      "afterword": "制作说明｜走入经藏的起点",
      "D01": "观身",
      "D02": "观受",
      "D03": "观心",
      "D04": "观法"
    },
    "artworkDescriptions": {
      "S01": "走神与幸福感的研究",
      "S02": "爸爸被孩子围住，想快转到孩子长大",
      "S03": "车站送别，想回到孩子小时候",
      "S04": "全家看手机，透明猫影飘在头上",
      "S05": "全家专注共餐",
      "S06": "五格行住坐卧与醒来",
      "S07": "吸气与呼气双格",
      "S08": "森林中净常乐我四个幻象",
      "S09": "镜中理想化的白猫与玫瑰",
      "S10": "镜中骨架、液体、温暖与气流",
      "S11": "苹果从红润到腐败、分解、回归大地",
      "S12": "三格由追逐乐到看见苦，再到离苦",
      "S13": "罐头牵动喜爱，按下便知，锁链断开",
      "S14": "暴雨中的苦受，按下便知",
      "S15": "身心、食无食、欲无欲三组对照",
      "S16": "小猫手持向内、向外两面镜",
      "S17": "小猫观测晴雨风暴",
      "S18": "左猴抓刺藤生怒，右猴抓水果欢喜",
      "S19": "五只怪物围绕小猫",
      "S20": "七色觉支光芒与护罩",
      "S21": "左猴抓藤，右猴放手站上莲花",
      "S22": "小猫移开面具，露出内部星空",
      "S23": "稻田尚未收成，牧牛者阻止牛冲入",
      "S24": "收割后牛群安稳，小猫树下休息",
      "S25": "沿用牧牛安稳图，加深色遮罩与四行总结",
      "D01": "观身",
      "D02": "观受",
      "D03": "观心",
      "D04": "观法"
    }
  },
  "en": {
    "lang": "en",
    "bookTitle": "Four Kinds of Mindfulness Meditation and Four Distortions",
    "totalPages": 115,
    "pages": [
      {
        "scene": "S01",
        "title": "Research and Mind-Wandering",
        "paragraphId": "S01-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "A well-known Harvard University study found that “a wandering mind is an unhappy mind.”"
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/76AE6FE5-595C-4432-8012-5F6F3C5F23F2.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 0
      },
      {
        "scene": "S01",
        "title": "Research and Mind-Wandering",
        "paragraphId": "S01-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "We often think happiness means doing enjoyable things, such as having fun or resting, and avoiding things we dislike, such as work or housework."
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/76AE6FE5-595C-4432-8012-5F6F3C5F23F2.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 1
      },
      {
        "scene": "S01",
        "title": "Research and Mind-Wandering",
        "paragraphId": "S01-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "Yet the data suggest that even during a boring task, staying with the present can make us happier than sitting at a desk while our mind drifts off to holiday plans."
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/76AE6FE5-595C-4432-8012-5F6F3C5F23F2.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 2
      },
      {
        "scene": "S01",
        "title": "Research and Mind-Wandering",
        "paragraphId": "S01-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "In short, mindfulness and living in the present are among the most effective, least costly ways to bring more happiness into daily life."
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/76AE6FE5-595C-4432-8012-5F6F3C5F23F2.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 3
      },
      {
        "scene": "S02",
        "title": "A Father Who Wants to Fast-Forward",
        "paragraphId": "S02-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "Modern life is so busy that our brains have developed two ways to escape the present in an effort to cope."
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/E91F2803-66D8-4CEE-A752-EB17F52DDBA9.png",
        "dimensions": [
          1665,
          945
        ],
        "index": 4
      },
      {
        "scene": "S02",
        "title": "A Father Who Wants to Fast-Forward",
        "paragraphId": "S02-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "The first is “time-machine mode”: our thoughts fly into the past or the future."
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/E91F2803-66D8-4CEE-A752-EB17F52DDBA9.png",
        "dimensions": [
          1665,
          945
        ],
        "index": 5
      },
      {
        "scene": "S02",
        "title": "A Father Who Wants to Fast-Forward",
        "paragraphId": "S02-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "When the children are noisy, for example, we feel exhausted and think, “Please grow up soon!” It is as though the brain presses fast-forward, imagining the future to escape the strain of the present."
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/E91F2803-66D8-4CEE-A752-EB17F52DDBA9.png",
        "dimensions": [
          1665,
          945
        ],
        "index": 6
      },
      {
        "scene": "S03",
        "title": "A Father Who Wants to Rewind",
        "paragraphId": "S03-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "But once the children really have grown up, we regret it and want to press rewind, wishing we had paid more attention while they were growing."
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/BD74B990-D46B-4DB8-9D64-049D9A0B2118.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 7
      },
      {
        "scene": "S03",
        "title": "A Father Who Wants to Rewind",
        "paragraphId": "S03-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "In Buddhist teaching, this restless wandering between past and future resembles restlessness and remorse, one of the five hindrances."
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/BD74B990-D46B-4DB8-9D64-049D9A0B2118.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 8
      },
      {
        "scene": "S03",
        "title": "A Father Who Wants to Rewind",
        "paragraphId": "S03-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "This is a kind of heedlessness: a distracted, scattered mind that has not settled in the present."
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/BD74B990-D46B-4DB8-9D64-049D9A0B2118.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 9
      },
      {
        "scene": "S04",
        "title": "At the Table, but Elsewhere in Mind",
        "paragraphId": "S04-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "The second is “autopilot mode.” Family and friends finally gather for a meal, yet everyone looks down at a phone, listlessly scrolling through empty social-media updates and short videos."
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/00250A9F-F6B8-41BB-AE01-FB2A85DCE5AD.jpeg",
        "dimensions": [
          1677,
          938
        ],
        "index": 10
      },
      {
        "scene": "S04",
        "title": "At the Table, but Elsewhere in Mind",
        "paragraphId": "S04-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "Our bodies sit at the table, but our minds have switched off. This energy-saving escape from reality resembles the hindrance of dullness and drowsiness."
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/00250A9F-F6B8-41BB-AE01-FB2A85DCE5AD.jpeg",
        "dimensions": [
          1677,
          938
        ],
        "index": 11
      },
      {
        "scene": "S04",
        "title": "At the Table, but Elsewhere in Mind",
        "paragraphId": "S04-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "This, too, is heedlessness: a distracted, scattered mind that has not settled in the present."
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/00250A9F-F6B8-41BB-AE01-FB2A85DCE5AD.jpeg",
        "dimensions": [
          1677,
          938
        ],
        "index": 12
      },
      {
        "scene": "S05",
        "title": "Returning to the Present",
        "paragraphId": "S05-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "Whether we impatiently press fast-forward or rewind, or numbly scroll on autopilot, the discourses call this heedlessness. How can we change it?"
        ],
        "quotes": [
          {
            "quoteId": "Q01",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3
                ],
                "focus": "四念處；不放逸行，正念、正智"
              }
            ],
            "source": "SN47.4 · At Sālā — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 621",
            "text": "Please, reverends, meditate observing an aspect of the body—keen, aware, at one, with minds that are clear, immersed and unified in samādhi, so as to truly know the body. Meditate observing an aspect of feelings—keen, aware, at one, with minds that are clear, immersed and unified in samādhi, so as to truly know feelings. Meditate observing an aspect of the mind—keen, aware, at one, with minds that are clear, immersed and unified in samādhi, so as to truly know the mind. Meditate observing an aspect of principles—keen, aware, at one, with minds that are clear, immersed and unified in samādhi, so as to truly know principles.",
            "evidenceFrames": [
              "references/scripture-proof/a014.jpg"
            ],
            "afterParagraph": 3,
            "sourceHref": "https://suttacentral.net/sn47.4/en/sujato",
            "sourceLabel": "SN47.4 · At Sālā — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 621",
            "originalSource": "雜阿含經第621經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/8ACD7BAD-64C1-476B-A4AD-7A63F5A2048E.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 13
      },
      {
        "scene": "S05",
        "title": "Returning to the Present",
        "paragraphId": "S05-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "The four kinds of mindfulness meditation help us be mindful, aware of this very moment without heedlessness."
        ],
        "quotes": [
          {
            "quoteId": "Q01",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3
                ],
                "focus": "四念處；不放逸行，正念、正智"
              }
            ],
            "source": "SN47.4 · At Sālā — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 621",
            "text": "Please, reverends, meditate observing an aspect of the body—keen, aware, at one, with minds that are clear, immersed and unified in samādhi, so as to truly know the body. Meditate observing an aspect of feelings—keen, aware, at one, with minds that are clear, immersed and unified in samādhi, so as to truly know feelings. Meditate observing an aspect of the mind—keen, aware, at one, with minds that are clear, immersed and unified in samādhi, so as to truly know the mind. Meditate observing an aspect of principles—keen, aware, at one, with minds that are clear, immersed and unified in samādhi, so as to truly know principles.",
            "evidenceFrames": [
              "references/scripture-proof/a014.jpg"
            ],
            "afterParagraph": 3,
            "sourceHref": "https://suttacentral.net/sn47.4/en/sujato",
            "sourceLabel": "SN47.4 · At Sālā — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 621",
            "originalSource": "雜阿含經第621經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/8ACD7BAD-64C1-476B-A4AD-7A63F5A2048E.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 14
      },
      {
        "scene": "S05",
        "title": "Returning to the Present",
        "paragraphId": "S05-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "This is where mindfulness of the body begins: “Find your long-lost anchor. Step one: the body.”"
        ],
        "quotes": [
          {
            "quoteId": "Q01",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3
                ],
                "focus": "四念處；不放逸行，正念、正智"
              }
            ],
            "source": "SN47.4 · At Sālā — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 621",
            "text": "Please, reverends, meditate observing an aspect of the body—keen, aware, at one, with minds that are clear, immersed and unified in samādhi, so as to truly know the body. Meditate observing an aspect of feelings—keen, aware, at one, with minds that are clear, immersed and unified in samādhi, so as to truly know feelings. Meditate observing an aspect of the mind—keen, aware, at one, with minds that are clear, immersed and unified in samādhi, so as to truly know the mind. Meditate observing an aspect of principles—keen, aware, at one, with minds that are clear, immersed and unified in samādhi, so as to truly know principles.",
            "evidenceFrames": [
              "references/scripture-proof/a014.jpg"
            ],
            "afterParagraph": 3,
            "sourceHref": "https://suttacentral.net/sn47.4/en/sujato",
            "sourceLabel": "SN47.4 · At Sālā — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 621",
            "originalSource": "雜阿含經第621經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/8ACD7BAD-64C1-476B-A4AD-7A63F5A2048E.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 15
      },
      {
        "scene": "D01",
        "title": "Contemplation of the Body",
        "sectionDivider": true,
        "lines": [
          "Four Foundations of Mindfulness · Part 1",
          "Returning to posture, breath, and the body as it really is"
        ],
        "quotes": [],
        "image": "",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "The Body: Everyday Postures",
        "paragraphId": "S06-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "Mindfulness of the body belongs in daily life. Know when you are walking, standing, or sitting—even as you lie down to sleep, or open your eyes on waking—"
        ],
        "quotes": [
          {
            "quoteId": "Q02",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1
                ],
                "focus": "行、住、坐、臥、眠、寤的如實知"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "text": "Furthermore, when a mendicant is walking they know: ‘I am walking.’ When standing they know: ‘I am standing.’ When sitting they know: ‘I am sitting.’ And when lying down they know: ‘I am lying down.’ Whatever posture their body is in, they know it.\n\nFurthermore, a mendicant acts with situational awareness when going out and coming back; when looking ahead and aside; when bending and extending the limbs; when bearing the outer robe, bowl and robes; when eating, drinking, chewing, and tasting; when urinating and defecating; when walking, standing, sitting, sleeping, waking, speaking, and keeping silent.",
            "evidenceFrames": [
              "references/scripture-proof/a016.jpg"
            ],
            "afterParagraph": 1,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "originalSource": "中阿含因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0527.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "index": 16
      },
      {
        "scene": "S06",
        "title": "The Body: Everyday Postures",
        "paragraphId": "S06-P01",
        "paragraphNumber": 1,
        "part": 2,
        "lines": [
          "clearly knowing the body’s present state."
        ],
        "quotes": [
          {
            "quoteId": "Q02",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1
                ],
                "focus": "行、住、坐、臥、眠、寤的如實知"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "text": "Furthermore, when a mendicant is walking they know: ‘I am walking.’ When standing they know: ‘I am standing.’ When sitting they know: ‘I am sitting.’ And when lying down they know: ‘I am lying down.’ Whatever posture their body is in, they know it.\n\nFurthermore, a mendicant acts with situational awareness when going out and coming back; when looking ahead and aside; when bending and extending the limbs; when bearing the outer robe, bowl and robes; when eating, drinking, chewing, and tasting; when urinating and defecating; when walking, standing, sitting, sleeping, waking, speaking, and keeping silent.",
            "evidenceFrames": [
              "references/scripture-proof/a016.jpg"
            ],
            "afterParagraph": 1,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "originalSource": "中阿含因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0527.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "index": 17
      },
      {
        "scene": "S07",
        "title": "The Body: Breathing",
        "paragraphId": "S07-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "We can also observe the breath. There is no need to force it; simply watch."
        ],
        "quotes": [
          {
            "quoteId": "Q03",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "入出息及長短的如實知"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; Sujato uses heavily/lightly; the Chinese narration uses long/short",
            "text": "Just mindful, they breathe in. Mindful, they breathe out. Breathing in heavily they know: ‘I’m breathing in heavily.’ Breathing out heavily they know: ‘I’m breathing out heavily.’ Breathing in lightly they know: ‘I’m breathing in lightly.’ Breathing out lightly they know: ‘I’m breathing out lightly.’",
            "evidenceFrames": [
              "references/scripture-proof/a018.jpg"
            ],
            "afterParagraph": 2,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; Sujato uses heavily/lightly; the Chinese narration uses long/short",
            "originalSource": "中阿含因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "Sujato uses heavily/lightly; the Chinese narration uses long/short. The source wording is retained verbatim."
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0528.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "index": 18
      },
      {
        "scene": "S07",
        "title": "The Body: Breathing",
        "paragraphId": "S07-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "When an in-breath is long, know, “This in-breath is long.” When an out-breath is short, know, “This out-breath is short.”"
        ],
        "quotes": [
          {
            "quoteId": "Q03",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "入出息及長短的如實知"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; Sujato uses heavily/lightly; the Chinese narration uses long/short",
            "text": "Just mindful, they breathe in. Mindful, they breathe out. Breathing in heavily they know: ‘I’m breathing in heavily.’ Breathing out heavily they know: ‘I’m breathing out heavily.’ Breathing in lightly they know: ‘I’m breathing in lightly.’ Breathing out lightly they know: ‘I’m breathing out lightly.’",
            "evidenceFrames": [
              "references/scripture-proof/a018.jpg"
            ],
            "afterParagraph": 2,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; Sujato uses heavily/lightly; the Chinese narration uses long/short",
            "originalSource": "中阿含因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "Sujato uses heavily/lightly; the Chinese narration uses long/short. The source wording is retained verbatim."
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0528.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "index": 19
      },
      {
        "scene": "S08",
        "title": "The Four Distortions",
        "paragraphId": "S08-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "As breathing and everyday awareness steady the mind, it is as though we can finally hold our flashlight still."
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/C2350C0A-3A01-42DD-95F1-346029469087.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 20
      },
      {
        "scene": "S08",
        "title": "The Four Distortions",
        "paragraphId": "S08-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "Now its light can reach the four deepest illusions in the mind."
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/C2350C0A-3A01-42DD-95F1-346029469087.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 21
      },
      {
        "scene": "S08",
        "title": "The Four Distortions",
        "paragraphId": "S08-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "The Discourse on Perversions describes how, without awareness, living beings become confused and their perceptions distorted. Again and again, they mistake the impermanent for permanent, suffering for happiness, and not-self for self,"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  3
                ],
                "focus": "四種顛倒"
              }
            ],
            "source": "AN4.49 · Perversions — Bhikkhu Sujato / SuttaCentral (CC0); Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity",
            "text": "Perceiving impermanence as permanence,\nsuffering as happiness,\nnot-self as self,\nand ugliness as beauty—\nsentient beings are ruined by wrong view,\nderanged, out of their minds.",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 3,
            "sourceHref": "https://suttacentral.net/an4.49/en/sujato",
            "sourceLabel": "AN4.49 · Perversions — Bhikkhu Sujato / SuttaCentral (CC0); Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity",
            "originalSource": "增支部4集49經 顛倒經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity."
          }
        ],
        "image": "../../docs/mindfulness/assets/C2350C0A-3A01-42DD-95F1-346029469087.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 22
      },
      {
        "scene": "S08",
        "title": "The Four Distortions",
        "paragraphId": "S08-P03",
        "paragraphNumber": 3,
        "part": 2,
        "lines": [
          "and the impure for pure."
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  3
                ],
                "focus": "四種顛倒"
              }
            ],
            "source": "AN4.49 · Perversions — Bhikkhu Sujato / SuttaCentral (CC0); Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity",
            "text": "Perceiving impermanence as permanence,\nsuffering as happiness,\nnot-self as self,\nand ugliness as beauty—\nsentient beings are ruined by wrong view,\nderanged, out of their minds.",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 3,
            "sourceHref": "https://suttacentral.net/an4.49/en/sujato",
            "sourceLabel": "AN4.49 · Perversions — Bhikkhu Sujato / SuttaCentral (CC0); Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity",
            "originalSource": "增支部4集49經 顛倒經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity."
          }
        ],
        "image": "../../docs/mindfulness/assets/C2350C0A-3A01-42DD-95F1-346029469087.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 23
      },
      {
        "scene": "S09",
        "title": "The Distortion About Purity",
        "paragraphId": "S09-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "What does it mean to mistake the impure for pure?"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "以不淨為淨想"
              }
            ],
            "source": "AN4.49 · Perversions — Bhikkhu Sujato / SuttaCentral (CC0); Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity",
            "text": "Perceiving impermanence as permanence,\nsuffering as happiness,\nnot-self as self,\nand ugliness as beauty—\nsentient beings are ruined by wrong view,\nderanged, out of their minds.",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/an4.49/en/sujato",
            "sourceLabel": "AN4.49 · Perversions — Bhikkhu Sujato / SuttaCentral (CC0); Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity",
            "originalSource": "增支部4集49經 顛倒經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity."
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0532.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "index": 24
      },
      {
        "scene": "S09",
        "title": "The Distortion About Purity",
        "paragraphId": "S09-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "Look at this kitten, who loves to look handsome. Every day he admires his soft, fluffy, flawless fur in the mirror and thinks, “My body is so pure, so perfect, so everlasting!”"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "以不淨為淨想"
              }
            ],
            "source": "AN4.49 · Perversions — Bhikkhu Sujato / SuttaCentral (CC0); Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity",
            "text": "Perceiving impermanence as permanence,\nsuffering as happiness,\nnot-self as self,\nand ugliness as beauty—\nsentient beings are ruined by wrong view,\nderanged, out of their minds.",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/an4.49/en/sujato",
            "sourceLabel": "AN4.49 · Perversions — Bhikkhu Sujato / SuttaCentral (CC0); Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity",
            "originalSource": "增支部4集49經 顛倒經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity."
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0532.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "index": 25
      },
      {
        "scene": "S09",
        "title": "The Distortion About Purity",
        "paragraphId": "S09-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "We imagine the body before us to be one complete, pure being. But this rosy filter makes us forget that the body is really a container temporarily assembled"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "以不淨為淨想"
              }
            ],
            "source": "AN4.49 · Perversions — Bhikkhu Sujato / SuttaCentral (CC0); Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity",
            "text": "Perceiving impermanence as permanence,\nsuffering as happiness,\nnot-self as self,\nand ugliness as beauty—\nsentient beings are ruined by wrong view,\nderanged, out of their minds.",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/an4.49/en/sujato",
            "sourceLabel": "AN4.49 · Perversions — Bhikkhu Sujato / SuttaCentral (CC0); Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity",
            "originalSource": "增支部4集49經 顛倒經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity."
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0532.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "index": 26
      },
      {
        "scene": "S09",
        "title": "The Distortion About Purity",
        "paragraphId": "S09-P03",
        "paragraphNumber": 3,
        "part": 2,
        "lines": [
          "from many impure components."
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "以不淨為淨想"
              }
            ],
            "source": "AN4.49 · Perversions — Bhikkhu Sujato / SuttaCentral (CC0); Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity",
            "text": "Perceiving impermanence as permanence,\nsuffering as happiness,\nnot-self as self,\nand ugliness as beauty—\nsentient beings are ruined by wrong view,\nderanged, out of their minds.",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/an4.49/en/sujato",
            "sourceLabel": "AN4.49 · Perversions — Bhikkhu Sujato / SuttaCentral (CC0); Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity",
            "originalSource": "增支部4集49經 顛倒經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity."
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0532.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "index": 27
      },
      {
        "scene": "S09",
        "title": "The Distortion About Purity",
        "paragraphId": "S09-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "To break through this distorted illusion, the Buddha gives us a tool for looking closely in the next stage of mindfulness of the body."
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "以不淨為淨想"
              }
            ],
            "source": "AN4.49 · Perversions — Bhikkhu Sujato / SuttaCentral (CC0); Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity",
            "text": "Perceiving impermanence as permanence,\nsuffering as happiness,\nnot-self as self,\nand ugliness as beauty—\nsentient beings are ruined by wrong view,\nderanged, out of their minds.",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/an4.49/en/sujato",
            "sourceLabel": "AN4.49 · Perversions — Bhikkhu Sujato / SuttaCentral (CC0); Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity",
            "originalSource": "增支部4集49經 顛倒經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity."
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0532.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "index": 28
      },
      {
        "scene": "S09",
        "title": "The Distortion About Purity",
        "paragraphId": "S09-P05",
        "paragraphNumber": 5,
        "part": 1,
        "lines": [
          "Let us follow the kitten as he takes this delicate container apart and sees what the body is made of."
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "以不淨為淨想"
              }
            ],
            "source": "AN4.49 · Perversions — Bhikkhu Sujato / SuttaCentral (CC0); Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity",
            "text": "Perceiving impermanence as permanence,\nsuffering as happiness,\nnot-self as self,\nand ugliness as beauty—\nsentient beings are ruined by wrong view,\nderanged, out of their minds.",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/an4.49/en/sujato",
            "sourceLabel": "AN4.49 · Perversions — Bhikkhu Sujato / SuttaCentral (CC0); Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity",
            "originalSource": "增支部4集49經 顛倒經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity."
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0532.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "index": 29
      },
      {
        "scene": "S10",
        "title": "The Body: The Four Elements",
        "paragraphId": "S10-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "Our brains often give us the impression that this body is unchanging and flawless."
        ],
        "quotes": [
          {
            "quoteId": "Q05",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "觀見種種不淨充滿；身體部位的列舉"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The Chinese and Pāli lists of body parts differ; neither list is silently harmonized",
            "text": "Furthermore, a mendicant examines their own body, up from the soles of the feet and down from the tips of the hairs, wrapped in skin and full of many kinds of filth. ‘In this body there is head hair, body hair, nails, teeth, skin, flesh, sinews, bones, bone marrow, kidneys, heart, liver, diaphragm, spleen, lungs, intestines, mesentery, undigested food, feces, bile, phlegm, pus, blood, sweat, fat, tears, grease, saliva, snot, synovial fluid, urine.’",
            "evidenceFrames": [
              "references/scripture-proof/a028.jpg"
            ],
            "afterParagraph": 2,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The Chinese and Pāli lists of body parts differ; neither list is silently harmonized",
            "originalSource": "因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "The Chinese and Pāli lists of body parts differ; neither list is silently harmonized."
          }
        ],
        "image": "../../docs/mindfulness/assets/A6D74077-1A27-421A-AACD-F417404038BE.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 30
      },
      {
        "scene": "S10",
        "title": "The Body: The Four Elements",
        "paragraphId": "S10-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "Through the mirror of awareness, however, we discover a remarkable world of parts borrowed from nature. From head to toe, hair and skin keep us warm, while bones and muscles support us."
        ],
        "quotes": [
          {
            "quoteId": "Q05",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "觀見種種不淨充滿；身體部位的列舉"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The Chinese and Pāli lists of body parts differ; neither list is silently harmonized",
            "text": "Furthermore, a mendicant examines their own body, up from the soles of the feet and down from the tips of the hairs, wrapped in skin and full of many kinds of filth. ‘In this body there is head hair, body hair, nails, teeth, skin, flesh, sinews, bones, bone marrow, kidneys, heart, liver, diaphragm, spleen, lungs, intestines, mesentery, undigested food, feces, bile, phlegm, pus, blood, sweat, fat, tears, grease, saliva, snot, synovial fluid, urine.’",
            "evidenceFrames": [
              "references/scripture-proof/a028.jpg"
            ],
            "afterParagraph": 2,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The Chinese and Pāli lists of body parts differ; neither list is silently harmonized",
            "originalSource": "因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "The Chinese and Pāli lists of body parts differ; neither list is silently harmonized."
          }
        ],
        "image": "../../docs/mindfulness/assets/A6D74077-1A27-421A-AACD-F417404038BE.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 31
      },
      {
        "scene": "S10",
        "title": "The Body: The Four Elements",
        "paragraphId": "S10-P02",
        "paragraphNumber": 2,
        "part": 2,
        "lines": [
          "Hidden inside, the heart, liver, spleen, lungs, and kidneys work hard. Even our tears, sweat, saliva, and blood"
        ],
        "quotes": [
          {
            "quoteId": "Q05",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "觀見種種不淨充滿；身體部位的列舉"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The Chinese and Pāli lists of body parts differ; neither list is silently harmonized",
            "text": "Furthermore, a mendicant examines their own body, up from the soles of the feet and down from the tips of the hairs, wrapped in skin and full of many kinds of filth. ‘In this body there is head hair, body hair, nails, teeth, skin, flesh, sinews, bones, bone marrow, kidneys, heart, liver, diaphragm, spleen, lungs, intestines, mesentery, undigested food, feces, bile, phlegm, pus, blood, sweat, fat, tears, grease, saliva, snot, synovial fluid, urine.’",
            "evidenceFrames": [
              "references/scripture-proof/a028.jpg"
            ],
            "afterParagraph": 2,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The Chinese and Pāli lists of body parts differ; neither list is silently harmonized",
            "originalSource": "因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "The Chinese and Pāli lists of body parts differ; neither list is silently harmonized."
          }
        ],
        "image": "../../docs/mindfulness/assets/A6D74077-1A27-421A-AACD-F417404038BE.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 32
      },
      {
        "scene": "S10",
        "title": "The Body: The Four Elements",
        "paragraphId": "S10-P02",
        "paragraphNumber": 2,
        "part": 3,
        "lines": [
          "are essential flowing parts of this body."
        ],
        "quotes": [
          {
            "quoteId": "Q05",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "觀見種種不淨充滿；身體部位的列舉"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The Chinese and Pāli lists of body parts differ; neither list is silently harmonized",
            "text": "Furthermore, a mendicant examines their own body, up from the soles of the feet and down from the tips of the hairs, wrapped in skin and full of many kinds of filth. ‘In this body there is head hair, body hair, nails, teeth, skin, flesh, sinews, bones, bone marrow, kidneys, heart, liver, diaphragm, spleen, lungs, intestines, mesentery, undigested food, feces, bile, phlegm, pus, blood, sweat, fat, tears, grease, saliva, snot, synovial fluid, urine.’",
            "evidenceFrames": [
              "references/scripture-proof/a028.jpg"
            ],
            "afterParagraph": 2,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The Chinese and Pāli lists of body parts differ; neither list is silently harmonized",
            "originalSource": "因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "The Chinese and Pāli lists of body parts differ; neither list is silently harmonized."
          }
        ],
        "image": "../../docs/mindfulness/assets/A6D74077-1A27-421A-AACD-F417404038BE.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 33
      },
      {
        "scene": "S10",
        "title": "The Body: The Four Elements",
        "paragraphId": "S10-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "The Buddha teaches that these seemingly complicated parts are a temporary combination of four elements. Hard bones and nails belong to “earth”; flowing blood and moisture belong to “water.”"
        ],
        "quotes": [
          {
            "quoteId": "Q06",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  3,
                  4
                ],
                "focus": "地界、水界、火界、風界；觀內身、觀外身"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The Chinese excerpt lists six elements, including space and consciousness; MN 10 lists four bodily elements",
            "text": "Furthermore, a mendicant examines their own body, whatever its placement or posture, according to the elements: ‘In this body there is the earth element, the water element, the fire element, and the air element.’",
            "evidenceFrames": [
              "references/scripture-proof/a031.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The Chinese excerpt lists six elements, including space and consciousness; MN 10 lists four bodily elements",
            "originalSource": "中阿含經 因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "The Chinese excerpt lists six elements, including space and consciousness; MN 10 lists four bodily elements. The picture-book explanation uses four."
          }
        ],
        "image": "../../docs/mindfulness/assets/A6D74077-1A27-421A-AACD-F417404038BE.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 34
      },
      {
        "scene": "S10",
        "title": "The Body: The Four Elements",
        "paragraphId": "S10-P03",
        "paragraphNumber": 3,
        "part": 2,
        "lines": [
          "The warmth that keeps the body running belongs to “fire,” while each breath is the “air” moving through it."
        ],
        "quotes": [
          {
            "quoteId": "Q06",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  3,
                  4
                ],
                "focus": "地界、水界、火界、風界；觀內身、觀外身"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The Chinese excerpt lists six elements, including space and consciousness; MN 10 lists four bodily elements",
            "text": "Furthermore, a mendicant examines their own body, whatever its placement or posture, according to the elements: ‘In this body there is the earth element, the water element, the fire element, and the air element.’",
            "evidenceFrames": [
              "references/scripture-proof/a031.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The Chinese excerpt lists six elements, including space and consciousness; MN 10 lists four bodily elements",
            "originalSource": "中阿含經 因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "The Chinese excerpt lists six elements, including space and consciousness; MN 10 lists four bodily elements. The picture-book explanation uses four."
          }
        ],
        "image": "../../docs/mindfulness/assets/A6D74077-1A27-421A-AACD-F417404038BE.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 35
      },
      {
        "scene": "S10",
        "title": "The Body: The Four Elements",
        "paragraphId": "S10-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "The body sweats, falls ill, and will one day grow old. Seeing this, the kitten smiles and relaxes. He realizes he no longer needs to worry about looking perfect. This body"
        ],
        "quotes": [
          {
            "quoteId": "Q06",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  3,
                  4
                ],
                "focus": "地界、水界、火界、風界；觀內身、觀外身"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The Chinese excerpt lists six elements, including space and consciousness; MN 10 lists four bodily elements",
            "text": "Furthermore, a mendicant examines their own body, whatever its placement or posture, according to the elements: ‘In this body there is the earth element, the water element, the fire element, and the air element.’",
            "evidenceFrames": [
              "references/scripture-proof/a031.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The Chinese excerpt lists six elements, including space and consciousness; MN 10 lists four bodily elements",
            "originalSource": "中阿含經 因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "The Chinese excerpt lists six elements, including space and consciousness; MN 10 lists four bodily elements. The picture-book explanation uses four."
          }
        ],
        "image": "../../docs/mindfulness/assets/A6D74077-1A27-421A-AACD-F417404038BE.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 36
      },
      {
        "scene": "S10",
        "title": "The Body: The Four Elements",
        "paragraphId": "S10-P04",
        "paragraphNumber": 4,
        "part": 2,
        "lines": [
          "is simply a wonderful coat that nature has lent him for a while."
        ],
        "quotes": [
          {
            "quoteId": "Q06",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  3,
                  4
                ],
                "focus": "地界、水界、火界、風界；觀內身、觀外身"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The Chinese excerpt lists six elements, including space and consciousness; MN 10 lists four bodily elements",
            "text": "Furthermore, a mendicant examines their own body, whatever its placement or posture, according to the elements: ‘In this body there is the earth element, the water element, the fire element, and the air element.’",
            "evidenceFrames": [
              "references/scripture-proof/a031.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The Chinese excerpt lists six elements, including space and consciousness; MN 10 lists four bodily elements",
            "originalSource": "中阿含經 因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "The Chinese excerpt lists six elements, including space and consciousness; MN 10 lists four bodily elements. The picture-book explanation uses four."
          }
        ],
        "image": "../../docs/mindfulness/assets/A6D74077-1A27-421A-AACD-F417404038BE.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 37
      },
      {
        "scene": "S11",
        "title": "The Body: A Metaphor for Decay",
        "paragraphId": "S11-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "We assume a perfect condition can last forever. But watch this apple: first red and plump, then bruised and swollen, then split, rotten, and leaking. Insects and birds eat it and scatter the pieces, until its sweetness is gone,"
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4
                ],
                "focus": "見已自比；我此身亦復如是"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; These are exact selected passages from the Pāli cemetery contemplations, whose sequence and wording differ from the Chinese excerpt",
            "text": "White bones, the color of shells …\n\nBones rotted and crumbled to powder. They’d compare it with their own body: ‘This body is also of that same nature, that same kind, and cannot go beyond that.’",
            "evidenceFrames": [
              "references/scripture-proof/a036.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; These are exact selected passages from the Pāli cemetery contemplations, whose sequence and wording differ from the Chinese excerpt",
            "originalSource": "中阿含經 因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "These are exact selected passages from the Pāli cemetery contemplations, whose sequence and wording differ from the Chinese excerpt."
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0541.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "index": 38
      },
      {
        "scene": "S11",
        "title": "The Body: A Metaphor for Decay",
        "paragraphId": "S11-P01",
        "paragraphNumber": 1,
        "part": 2,
        "lines": [
          "and only a lonely core, like bare bones, remains. Finally it becomes dust and returns completely to the earth."
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4
                ],
                "focus": "見已自比；我此身亦復如是"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; These are exact selected passages from the Pāli cemetery contemplations, whose sequence and wording differ from the Chinese excerpt",
            "text": "White bones, the color of shells …\n\nBones rotted and crumbled to powder. They’d compare it with their own body: ‘This body is also of that same nature, that same kind, and cannot go beyond that.’",
            "evidenceFrames": [
              "references/scripture-proof/a036.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; These are exact selected passages from the Pāli cemetery contemplations, whose sequence and wording differ from the Chinese excerpt",
            "originalSource": "中阿含經 因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "These are exact selected passages from the Pāli cemetery contemplations, whose sequence and wording differ from the Chinese excerpt."
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0541.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "index": 39
      },
      {
        "scene": "S11",
        "title": "The Body: A Metaphor for Decay",
        "paragraphId": "S11-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "The Buddha asks us to look at this process, not to hate the world, but to reflect: every physical body follows this law of nature and eventually falls apart."
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4
                ],
                "focus": "見已自比；我此身亦復如是"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; These are exact selected passages from the Pāli cemetery contemplations, whose sequence and wording differ from the Chinese excerpt",
            "text": "White bones, the color of shells …\n\nBones rotted and crumbled to powder. They’d compare it with their own body: ‘This body is also of that same nature, that same kind, and cannot go beyond that.’",
            "evidenceFrames": [
              "references/scripture-proof/a036.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; These are exact selected passages from the Pāli cemetery contemplations, whose sequence and wording differ from the Chinese excerpt",
            "originalSource": "中阿含經 因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "These are exact selected passages from the Pāli cemetery contemplations, whose sequence and wording differ from the Chinese excerpt."
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0541.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "index": 40
      },
      {
        "scene": "S11",
        "title": "The Body: A Metaphor for Decay",
        "paragraphId": "S11-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "When we truly see this, we let go of our blind attachment to a perfect appearance, and release our fear of aging and death."
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4
                ],
                "focus": "見已自比；我此身亦復如是"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; These are exact selected passages from the Pāli cemetery contemplations, whose sequence and wording differ from the Chinese excerpt",
            "text": "White bones, the color of shells …\n\nBones rotted and crumbled to powder. They’d compare it with their own body: ‘This body is also of that same nature, that same kind, and cannot go beyond that.’",
            "evidenceFrames": [
              "references/scripture-proof/a036.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; These are exact selected passages from the Pāli cemetery contemplations, whose sequence and wording differ from the Chinese excerpt",
            "originalSource": "中阿含經 因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "These are exact selected passages from the Pāli cemetery contemplations, whose sequence and wording differ from the Chinese excerpt."
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0541.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "index": 41
      },
      {
        "scene": "S11",
        "title": "The Body: A Metaphor for Decay",
        "paragraphId": "S11-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "Let the mind rest with this breathing body, temporarily composed of the four elements. You have found the steady anchor that brings you back to the present. This is mindfulness of the body."
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4
                ],
                "focus": "見已自比；我此身亦復如是"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; These are exact selected passages from the Pāli cemetery contemplations, whose sequence and wording differ from the Chinese excerpt",
            "text": "White bones, the color of shells …\n\nBones rotted and crumbled to powder. They’d compare it with their own body: ‘This body is also of that same nature, that same kind, and cannot go beyond that.’",
            "evidenceFrames": [
              "references/scripture-proof/a036.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; These are exact selected passages from the Pāli cemetery contemplations, whose sequence and wording differ from the Chinese excerpt",
            "originalSource": "中阿含經 因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "These are exact selected passages from the Pāli cemetery contemplations, whose sequence and wording differ from the Chinese excerpt."
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0541.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "index": 42
      },
      {
        "scene": "D02",
        "title": "Contemplation of Feelings",
        "sectionDivider": true,
        "lines": [
          "Four Foundations of Mindfulness · Part 2",
          "Knowing pleasant, painful, and neutral feelings as they arise and pass"
        ],
        "quotes": [],
        "image": "",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S12",
        "title": "Seeing Feelings as Suffering",
        "paragraphId": "S12-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "On the left, the kitten is caught in the rosy filter of the distortion about happiness. He hugs a rainbow bubble filled with delicious food and praise, mistaking brief sensory pleasure for lasting happiness."
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4
                ],
                "focus": "以苦為樂想"
              }
            ],
            "source": "AN4.49 · Perversions — Bhikkhu Sujato / SuttaCentral (CC0); Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity",
            "text": "Perceiving impermanence as permanence,\nsuffering as happiness,\nnot-self as self,\nand ugliness as beauty—\nsentient beings are ruined by wrong view,\nderanged, out of their minds.",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/an4.49/en/sujato",
            "sourceLabel": "AN4.49 · Perversions — Bhikkhu Sujato / SuttaCentral (CC0); Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity",
            "originalSource": "增支部4集49經 顛倒經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity."
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0589.jpeg",
        "dimensions": [
          1374,
          768
        ],
        "index": 43
      },
      {
        "scene": "S12",
        "title": "Seeing Feelings as Suffering",
        "paragraphId": "S12-P01",
        "paragraphNumber": 1,
        "part": 2,
        "lines": [
          "He does not yet see that the bubble is bound to burst."
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4
                ],
                "focus": "以苦為樂想"
              }
            ],
            "source": "AN4.49 · Perversions — Bhikkhu Sujato / SuttaCentral (CC0); Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity",
            "text": "Perceiving impermanence as permanence,\nsuffering as happiness,\nnot-self as self,\nand ugliness as beauty—\nsentient beings are ruined by wrong view,\nderanged, out of their minds.",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/an4.49/en/sujato",
            "sourceLabel": "AN4.49 · Perversions — Bhikkhu Sujato / SuttaCentral (CC0); Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity",
            "originalSource": "增支部4集49經 顛倒經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity."
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0589.jpeg",
        "dimensions": [
          1374,
          768
        ],
        "index": 44
      },
      {
        "scene": "S12",
        "title": "Seeing Feelings as Suffering",
        "paragraphId": "S12-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "Pop! Conditions change. In the middle picture, the bubble bursts into a cold rain cloud that leaves him soaking wet."
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4
                ],
                "focus": "以苦為樂想"
              }
            ],
            "source": "AN4.49 · Perversions — Bhikkhu Sujato / SuttaCentral (CC0); Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity",
            "text": "Perceiving impermanence as permanence,\nsuffering as happiness,\nnot-self as self,\nand ugliness as beauty—\nsentient beings are ruined by wrong view,\nderanged, out of their minds.",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/an4.49/en/sujato",
            "sourceLabel": "AN4.49 · Perversions — Bhikkhu Sujato / SuttaCentral (CC0); Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity",
            "originalSource": "增支部4集49經 顛倒經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity."
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0589.jpeg",
        "dimensions": [
          1374,
          768
        ],
        "index": 45
      },
      {
        "scene": "S12",
        "title": "Seeing Feelings as Suffering",
        "paragraphId": "S12-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "The key to mindfulness of feelings is to see feelings as suffering. By bravely seeing how happiness changes and passes, we can apply the brake of clear awareness amid the waves of feeling."
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4
                ],
                "focus": "以苦為樂想"
              }
            ],
            "source": "AN4.49 · Perversions — Bhikkhu Sujato / SuttaCentral (CC0); Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity",
            "text": "Perceiving impermanence as permanence,\nsuffering as happiness,\nnot-self as self,\nand ugliness as beauty—\nsentient beings are ruined by wrong view,\nderanged, out of their minds.",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/an4.49/en/sujato",
            "sourceLabel": "AN4.49 · Perversions — Bhikkhu Sujato / SuttaCentral (CC0); Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity",
            "originalSource": "增支部4集49經 顛倒經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity."
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0589.jpeg",
        "dimensions": [
          1374,
          768
        ],
        "index": 46
      },
      {
        "scene": "S12",
        "title": "Seeing Feelings as Suffering",
        "paragraphId": "S12-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "Having seen the truth, the kitten on the right no longer chases bubbles desperately. He sits down and relaxes, with a shelter within his own heart. The wind and rain continue outside, but he understands suffering as it is and cuts off craving,"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4
                ],
                "focus": "以苦為樂想"
              }
            ],
            "source": "AN4.49 · Perversions — Bhikkhu Sujato / SuttaCentral (CC0); Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity",
            "text": "Perceiving impermanence as permanence,\nsuffering as happiness,\nnot-self as self,\nand ugliness as beauty—\nsentient beings are ruined by wrong view,\nderanged, out of their minds.",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/an4.49/en/sujato",
            "sourceLabel": "AN4.49 · Perversions — Bhikkhu Sujato / SuttaCentral (CC0); Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity",
            "originalSource": "增支部4集49經 顛倒經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity."
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0589.jpeg",
        "dimensions": [
          1374,
          768
        ],
        "index": 47
      },
      {
        "scene": "S12",
        "title": "Seeing Feelings as Suffering",
        "paragraphId": "S12-P04",
        "paragraphNumber": 4,
        "part": 2,
        "lines": [
          "realizing the Four Noble Truths’ freedom from suffering and finding true freedom of heart."
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4
                ],
                "focus": "以苦為樂想"
              }
            ],
            "source": "AN4.49 · Perversions — Bhikkhu Sujato / SuttaCentral (CC0); Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity",
            "text": "Perceiving impermanence as permanence,\nsuffering as happiness,\nnot-self as self,\nand ugliness as beauty—\nsentient beings are ruined by wrong view,\nderanged, out of their minds.",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/an4.49/en/sujato",
            "sourceLabel": "AN4.49 · Perversions — Bhikkhu Sujato / SuttaCentral (CC0); Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity",
            "originalSource": "增支部4集49經 顛倒經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity."
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0589.jpeg",
        "dimensions": [
          1374,
          768
        ],
        "index": 48
      },
      {
        "scene": "S13",
        "title": "Knowing a Pleasant Feeling",
        "paragraphId": "S13-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "The parallel Pāli text says: “It’s when a mendicant who feels a pleasant feeling knows: ‘I feel a pleasant feeling.’” How can we practice this in daily life?"
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "覺樂覺時，便知覺樂覺。"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "text": "It’s when a mendicant who feels a pleasant feeling knows: ‘I feel a pleasant feeling.’ When they feel a painful feeling, they know: ‘I feel a painful feeling.’ When they feel a neutral feeling, they know: ‘I feel a neutral feeling.’",
            "evidenceFrames": [
              "references/scripture-proof/a046.jpg",
              "references/scripture-proof/b002.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "originalSource": "中阿含經 因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/B403B03F-8A20-4FBA-AB70-792401ED5DFA.jpeg",
        "dimensions": [
          1681,
          935
        ],
        "index": 49
      },
      {
        "scene": "S13",
        "title": "Knowing a Pleasant Feeling",
        "paragraphId": "S13-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "On the left, the kitten’s favorite premium canned food appears. Hearts light up in his eyes, a pleasant feeling arises, and the chain of desire immediately catches him."
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "覺樂覺時，便知覺樂覺。"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "text": "It’s when a mendicant who feels a pleasant feeling knows: ‘I feel a pleasant feeling.’ When they feel a painful feeling, they know: ‘I feel a painful feeling.’ When they feel a neutral feeling, they know: ‘I feel a neutral feeling.’",
            "evidenceFrames": [
              "references/scripture-proof/a046.jpg",
              "references/scripture-proof/b002.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "originalSource": "中阿含經 因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/B403B03F-8A20-4FBA-AB70-792401ED5DFA.jpeg",
        "dimensions": [
          1681,
          935
        ],
        "index": 50
      },
      {
        "scene": "S13",
        "title": "Knowing a Pleasant Feeling",
        "paragraphId": "S13-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "At that moment, the brain’s autopilot urges us toward heedlessness, and greed may arise."
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "覺樂覺時，便知覺樂覺。"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "text": "It’s when a mendicant who feels a pleasant feeling knows: ‘I feel a pleasant feeling.’ When they feel a painful feeling, they know: ‘I feel a painful feeling.’ When they feel a neutral feeling, they know: ‘I feel a neutral feeling.’",
            "evidenceFrames": [
              "references/scripture-proof/a046.jpg",
              "references/scripture-proof/b002.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "originalSource": "中阿含經 因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/B403B03F-8A20-4FBA-AB70-792401ED5DFA.jpeg",
        "dimensions": [
          1681,
          935
        ],
        "index": 51
      },
      {
        "scene": "S13",
        "title": "Knowing a Pleasant Feeling",
        "paragraphId": "S13-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "But in that crucial fraction of a second, mindfulness of feelings teaches us to pull the “Know It” handbrake, as on the right. Quietly note, “A pleasant feeling has arisen.”"
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "覺樂覺時，便知覺樂覺。"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "text": "It’s when a mendicant who feels a pleasant feeling knows: ‘I feel a pleasant feeling.’ When they feel a painful feeling, they know: ‘I feel a painful feeling.’ When they feel a neutral feeling, they know: ‘I feel a neutral feeling.’",
            "evidenceFrames": [
              "references/scripture-proof/a046.jpg",
              "references/scripture-proof/b002.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "originalSource": "中阿含經 因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/B403B03F-8A20-4FBA-AB70-792401ED5DFA.jpeg",
        "dimensions": [
          1681,
          935
        ],
        "index": 52
      },
      {
        "scene": "S13",
        "title": "Knowing a Pleasant Feeling",
        "paragraphId": "S13-P05",
        "paragraphNumber": 5,
        "part": 1,
        "lines": [
          "Click! Time seems to pause and the chains break. You can still appreciate the food, but you are no longer its servant."
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "覺樂覺時，便知覺樂覺。"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "text": "It’s when a mendicant who feels a pleasant feeling knows: ‘I feel a pleasant feeling.’ When they feel a painful feeling, they know: ‘I feel a painful feeling.’ When they feel a neutral feeling, they know: ‘I feel a neutral feeling.’",
            "evidenceFrames": [
              "references/scripture-proof/a046.jpg",
              "references/scripture-proof/b002.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "originalSource": "中阿含經 因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/B403B03F-8A20-4FBA-AB70-792401ED5DFA.jpeg",
        "dimensions": [
          1681,
          935
        ],
        "index": 53
      },
      {
        "scene": "S14",
        "title": "Knowing a Painful Feeling",
        "paragraphId": "S14-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "The Pāli text goes on: “When they feel a painful feeling, they know: ‘I feel a painful feeling.’” How do we apply the brake when pain arrives?"
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "覺苦覺時，便知覺苦覺。"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "text": "It’s when a mendicant who feels a pleasant feeling knows: ‘I feel a pleasant feeling.’ When they feel a painful feeling, they know: ‘I feel a painful feeling.’ When they feel a neutral feeling, they know: ‘I feel a neutral feeling.’",
            "evidenceFrames": [
              "references/scripture-proof/a046.jpg",
              "references/scripture-proof/b002.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "originalSource": "中阿含經 因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/662A414E-1B2E-4B67-B848-DD8528F029CB.jpeg",
        "dimensions": [
          1672,
          941
        ],
        "index": 54
      },
      {
        "scene": "S14",
        "title": "Knowing a Painful Feeling",
        "paragraphId": "S14-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "On the left, rain and lightning suddenly strike. The kitten is soaked through, his heart caught tightly in the chain of painful feeling."
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "覺苦覺時，便知覺苦覺。"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "text": "It’s when a mendicant who feels a pleasant feeling knows: ‘I feel a pleasant feeling.’ When they feel a painful feeling, they know: ‘I feel a painful feeling.’ When they feel a neutral feeling, they know: ‘I feel a neutral feeling.’",
            "evidenceFrames": [
              "references/scripture-proof/a046.jpg",
              "references/scripture-proof/b002.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "originalSource": "中阿含經 因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/662A414E-1B2E-4B67-B848-DD8528F029CB.jpeg",
        "dimensions": [
          1672,
          941
        ],
        "index": 55
      },
      {
        "scene": "S14",
        "title": "Knowing a Painful Feeling",
        "paragraphId": "S14-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "The brain instinctively wants to complain. Anger and resentment are ready to flare up."
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "覺苦覺時，便知覺苦覺。"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "text": "It’s when a mendicant who feels a pleasant feeling knows: ‘I feel a pleasant feeling.’ When they feel a painful feeling, they know: ‘I feel a painful feeling.’ When they feel a neutral feeling, they know: ‘I feel a neutral feeling.’",
            "evidenceFrames": [
              "references/scripture-proof/a046.jpg",
              "references/scripture-proof/b002.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "originalSource": "中阿含經 因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/662A414E-1B2E-4B67-B848-DD8528F029CB.jpeg",
        "dimensions": [
          1672,
          941
        ],
        "index": 56
      },
      {
        "scene": "S14",
        "title": "Knowing a Painful Feeling",
        "paragraphId": "S14-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "Before he bursts out, the kitten quickly pulls the “Know It” handbrake on the right. Quietly note, “A painful feeling has arisen.”"
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "覺苦覺時，便知覺苦覺。"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "text": "It’s when a mendicant who feels a pleasant feeling knows: ‘I feel a pleasant feeling.’ When they feel a painful feeling, they know: ‘I feel a painful feeling.’ When they feel a neutral feeling, they know: ‘I feel a neutral feeling.’",
            "evidenceFrames": [
              "references/scripture-proof/a046.jpg",
              "references/scripture-proof/b002.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "originalSource": "中阿含經 因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/662A414E-1B2E-4B67-B848-DD8528F029CB.jpeg",
        "dimensions": [
          1672,
          941
        ],
        "index": 57
      },
      {
        "scene": "S14",
        "title": "Knowing a Painful Feeling",
        "paragraphId": "S14-P05",
        "paragraphNumber": 5,
        "part": 1,
        "lines": [
          "Click! Time seems to pause and the chain of anger breaks. It is still pouring outside, but the sky within has cleared."
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "覺苦覺時，便知覺苦覺。"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "text": "It’s when a mendicant who feels a pleasant feeling knows: ‘I feel a pleasant feeling.’ When they feel a painful feeling, they know: ‘I feel a painful feeling.’ When they feel a neutral feeling, they know: ‘I feel a neutral feeling.’",
            "evidenceFrames": [
              "references/scripture-proof/a046.jpg",
              "references/scripture-proof/b002.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "originalSource": "中阿含經 因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/662A414E-1B2E-4B67-B848-DD8528F029CB.jpeg",
        "dimensions": [
          1672,
          941
        ],
        "index": 58
      },
      {
        "scene": "S15",
        "title": "A Field Guide to Feelings",
        "paragraphId": "S15-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "Once we have learned to brake amid pleasure and pain, the Buddha brings the lens closer, helping us distinguish three finer comparisons within feelings."
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "身／心的感受分類"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The classifications differ",
            "text": "When they feel a pleasant feeling of the flesh, they know: ‘I feel a pleasant feeling of the flesh.’ When they feel a pleasant feeling not of the flesh, they know: ‘I feel a pleasant feeling not of the flesh.’ When they feel a painful feeling of the flesh, they know: ‘I feel a painful feeling of the flesh.’ When they feel a painful feeling not of the flesh, they know: ‘I feel a painful feeling not of the flesh.’ When they feel a neutral feeling of the flesh, they know: ‘I feel a neutral feeling of the flesh.’ When they feel a neutral feeling not of the flesh, they know: ‘I feel a neutral feeling not of the flesh.’",
            "evidenceFrames": [
              "references/scripture-proof/b006.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The classifications differ",
            "originalSource": "因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "The classifications differ. MA 98 includes body/mind, food/no-food, and desire/no-desire; this exact Pāli passage distinguishes feelings of the flesh and not of the flesh."
          }
        ],
        "image": "../../docs/mindfulness/assets/D86791B4-6640-4FD4-BA5D-EF3E04B87F97.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 59
      },
      {
        "scene": "S15",
        "title": "A Field Guide to Feelings",
        "paragraphId": "S15-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "First, does this feeling come from the body or the mind?"
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "身／心的感受分類"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The classifications differ",
            "text": "When they feel a pleasant feeling of the flesh, they know: ‘I feel a pleasant feeling of the flesh.’ When they feel a pleasant feeling not of the flesh, they know: ‘I feel a pleasant feeling not of the flesh.’ When they feel a painful feeling of the flesh, they know: ‘I feel a painful feeling of the flesh.’ When they feel a painful feeling not of the flesh, they know: ‘I feel a painful feeling not of the flesh.’ When they feel a neutral feeling of the flesh, they know: ‘I feel a neutral feeling of the flesh.’ When they feel a neutral feeling not of the flesh, they know: ‘I feel a neutral feeling not of the flesh.’",
            "evidenceFrames": [
              "references/scripture-proof/b006.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The classifications differ",
            "originalSource": "因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "The classifications differ. MA 98 includes body/mind, food/no-food, and desire/no-desire; this exact Pāli passage distinguishes feelings of the flesh and not of the flesh."
          }
        ],
        "image": "../../docs/mindfulness/assets/D86791B4-6640-4FD4-BA5D-EF3E04B87F97.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 60
      },
      {
        "scene": "S15",
        "title": "A Field Guide to Feelings",
        "paragraphId": "S15-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "Is it worldly pleasure from satisfying the senses, or the joy of a quiet heart that has turned away from material desires?"
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  3
                ],
                "focus": "食／無食的感受分類"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The classifications differ",
            "text": "When they feel a pleasant feeling of the flesh, they know: ‘I feel a pleasant feeling of the flesh.’ When they feel a pleasant feeling not of the flesh, they know: ‘I feel a pleasant feeling not of the flesh.’ When they feel a painful feeling of the flesh, they know: ‘I feel a painful feeling of the flesh.’ When they feel a painful feeling not of the flesh, they know: ‘I feel a painful feeling not of the flesh.’ When they feel a neutral feeling of the flesh, they know: ‘I feel a neutral feeling of the flesh.’ When they feel a neutral feeling not of the flesh, they know: ‘I feel a neutral feeling not of the flesh.’",
            "evidenceFrames": [
              "references/scripture-proof/b006.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The classifications differ",
            "originalSource": "因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "The classifications differ. MA 98 includes body/mind, food/no-food, and desire/no-desire; this exact Pāli passage distinguishes feelings of the flesh and not of the flesh."
          }
        ],
        "image": "../../docs/mindfulness/assets/D86791B4-6640-4FD4-BA5D-EF3E04B87F97.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 61
      },
      {
        "scene": "S15",
        "title": "A Field Guide to Feelings",
        "paragraphId": "S15-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "And does this happiness carry the anxious desire to hold on, or the ease of wanting nothing in return? Is it with desire, or without it?"
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  4,
                  5
                ],
                "focus": "欲／無欲；便知"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The classifications differ",
            "text": "When they feel a pleasant feeling of the flesh, they know: ‘I feel a pleasant feeling of the flesh.’ When they feel a pleasant feeling not of the flesh, they know: ‘I feel a pleasant feeling not of the flesh.’ When they feel a painful feeling of the flesh, they know: ‘I feel a painful feeling of the flesh.’ When they feel a painful feeling not of the flesh, they know: ‘I feel a painful feeling not of the flesh.’ When they feel a neutral feeling of the flesh, they know: ‘I feel a neutral feeling of the flesh.’ When they feel a neutral feeling not of the flesh, they know: ‘I feel a neutral feeling not of the flesh.’",
            "evidenceFrames": [
              "references/scripture-proof/b006.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The classifications differ",
            "originalSource": "因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "The classifications differ. MA 98 includes body/mind, food/no-food, and desire/no-desire; this exact Pāli passage distinguishes feelings of the flesh and not of the flesh."
          }
        ],
        "image": "../../docs/mindfulness/assets/D86791B4-6640-4FD4-BA5D-EF3E04B87F97.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 62
      },
      {
        "scene": "S15",
        "title": "A Field Guide to Feelings",
        "paragraphId": "S15-P05",
        "paragraphNumber": 5,
        "part": 1,
        "lines": [
          "Whatever changes, the kitten stamps “Know It” in his field guide. See it and recognize its kind: it becomes simply a part of the mind’s workings, no longer able to take you hostage."
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  4,
                  5
                ],
                "focus": "欲／無欲；便知"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The classifications differ",
            "text": "When they feel a pleasant feeling of the flesh, they know: ‘I feel a pleasant feeling of the flesh.’ When they feel a pleasant feeling not of the flesh, they know: ‘I feel a pleasant feeling not of the flesh.’ When they feel a painful feeling of the flesh, they know: ‘I feel a painful feeling of the flesh.’ When they feel a painful feeling not of the flesh, they know: ‘I feel a painful feeling not of the flesh.’ When they feel a neutral feeling of the flesh, they know: ‘I feel a neutral feeling of the flesh.’ When they feel a neutral feeling not of the flesh, they know: ‘I feel a neutral feeling not of the flesh.’",
            "evidenceFrames": [
              "references/scripture-proof/b006.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The classifications differ",
            "originalSource": "因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "The classifications differ. MA 98 includes body/mind, food/no-food, and desire/no-desire; this exact Pāli passage distinguishes feelings of the flesh and not of the flesh."
          }
        ],
        "image": "../../docs/mindfulness/assets/D86791B4-6640-4FD4-BA5D-EF3E04B87F97.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 63
      },
      {
        "scene": "S16",
        "title": "Observing Feelings Within and Without",
        "paragraphId": "S16-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "As this lens of awareness grows clearer, you can look within at your own waves of emotion. When circumstances change, or you see someone nearby feeling angry or anxious,"
        ],
        "quotes": [
          {
            "quoteId": "Q10",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1
                ],
                "focus": "觀內覺如覺，觀外覺如覺"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; This is the parallel Pāli refrain on observing feelings, not a new English translation of the Chinese wording little by little",
            "text": "And so they meditate observing an aspect of feelings internally, externally, and both internally and externally. With respect to feelings, they meditate observing the liability to originate, to vanish, and to originate and vanish. Or mindfulness is established that feelings exist, to the extent necessary for knowledge and mindfulness. They meditate independent, not grasping at anything in the world. That’s how a mendicant meditates by observing an aspect of feelings.",
            "evidenceFrames": [
              "references/scripture-proof/b011.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; This is the parallel Pāli refrain on observing feelings, not a new English translation of the Chinese wording little by little",
            "originalSource": "中阿含經 因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "This is the parallel Pāli refrain on observing feelings, not a new English translation of the Chinese wording little by little."
          }
        ],
        "image": "../../docs/mindfulness/assets/236DF7C4-998F-425E-8C89-C3AE82F54330.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 64
      },
      {
        "scene": "S16",
        "title": "Observing Feelings Within and Without",
        "paragraphId": "S16-P01",
        "paragraphNumber": 1,
        "part": 2,
        "lines": [
          "you can also look beyond appearances and recognize the waves of feeling behind them."
        ],
        "quotes": [
          {
            "quoteId": "Q10",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1
                ],
                "focus": "觀內覺如覺，觀外覺如覺"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; This is the parallel Pāli refrain on observing feelings, not a new English translation of the Chinese wording little by little",
            "text": "And so they meditate observing an aspect of feelings internally, externally, and both internally and externally. With respect to feelings, they meditate observing the liability to originate, to vanish, and to originate and vanish. Or mindfulness is established that feelings exist, to the extent necessary for knowledge and mindfulness. They meditate independent, not grasping at anything in the world. That’s how a mendicant meditates by observing an aspect of feelings.",
            "evidenceFrames": [
              "references/scripture-proof/b011.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; This is the parallel Pāli refrain on observing feelings, not a new English translation of the Chinese wording little by little",
            "originalSource": "中阿含經 因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "This is the parallel Pāli refrain on observing feelings, not a new English translation of the Chinese wording little by little."
          }
        ],
        "image": "../../docs/mindfulness/assets/236DF7C4-998F-425E-8C89-C3AE82F54330.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 65
      },
      {
        "scene": "S16",
        "title": "Observing Feelings Within and Without",
        "paragraphId": "S16-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "Faced with these many kinds of feeling, the Buddha reminds us to observe little by little. Awareness does not become complete in a single leap."
        ],
        "quotes": [
          {
            "quoteId": "Q10",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  2,
                  3
                ],
                "focus": "少少觀覺如覺"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; This is the parallel Pāli refrain on observing feelings, not a new English translation of the Chinese wording little by little",
            "text": "And so they meditate observing an aspect of feelings internally, externally, and both internally and externally. With respect to feelings, they meditate observing the liability to originate, to vanish, and to originate and vanish. Or mindfulness is established that feelings exist, to the extent necessary for knowledge and mindfulness. They meditate independent, not grasping at anything in the world. That’s how a mendicant meditates by observing an aspect of feelings.",
            "evidenceFrames": [
              "references/scripture-proof/b011.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; This is the parallel Pāli refrain on observing feelings, not a new English translation of the Chinese wording little by little",
            "originalSource": "中阿含經 因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "This is the parallel Pāli refrain on observing feelings, not a new English translation of the Chinese wording little by little."
          }
        ],
        "image": "../../docs/mindfulness/assets/236DF7C4-998F-425E-8C89-C3AE82F54330.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 66
      },
      {
        "scene": "S16",
        "title": "Observing Feelings Within and Without",
        "paragraphId": "S16-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "We begin with small details, gradually looking more closely into each feeling that arises."
        ],
        "quotes": [
          {
            "quoteId": "Q10",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  2,
                  3
                ],
                "focus": "少少觀覺如覺"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; This is the parallel Pāli refrain on observing feelings, not a new English translation of the Chinese wording little by little",
            "text": "And so they meditate observing an aspect of feelings internally, externally, and both internally and externally. With respect to feelings, they meditate observing the liability to originate, to vanish, and to originate and vanish. Or mindfulness is established that feelings exist, to the extent necessary for knowledge and mindfulness. They meditate independent, not grasping at anything in the world. That’s how a mendicant meditates by observing an aspect of feelings.",
            "evidenceFrames": [
              "references/scripture-proof/b011.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; This is the parallel Pāli refrain on observing feelings, not a new English translation of the Chinese wording little by little",
            "originalSource": "中阿含經 因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "This is the parallel Pāli refrain on observing feelings, not a new English translation of the Chinese wording little by little."
          }
        ],
        "image": "../../docs/mindfulness/assets/236DF7C4-998F-425E-8C89-C3AE82F54330.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 67
      },
      {
        "scene": "S16",
        "title": "Observing Feelings Within and Without",
        "paragraphId": "S16-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "With this gentle, continuous observation, we are no longer swept into blind emotional conflict. With clarity and compassion, we establish mindfulness of feelings."
        ],
        "quotes": [
          {
            "quoteId": "Q10",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  4,
                  5
                ],
                "focus": "立念在覺，有知有見，有明有達"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; This is the parallel Pāli refrain on observing feelings, not a new English translation of the Chinese wording little by little",
            "text": "And so they meditate observing an aspect of feelings internally, externally, and both internally and externally. With respect to feelings, they meditate observing the liability to originate, to vanish, and to originate and vanish. Or mindfulness is established that feelings exist, to the extent necessary for knowledge and mindfulness. They meditate independent, not grasping at anything in the world. That’s how a mendicant meditates by observing an aspect of feelings.",
            "evidenceFrames": [
              "references/scripture-proof/b011.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; This is the parallel Pāli refrain on observing feelings, not a new English translation of the Chinese wording little by little",
            "originalSource": "中阿含經 因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "This is the parallel Pāli refrain on observing feelings, not a new English translation of the Chinese wording little by little."
          }
        ],
        "image": "../../docs/mindfulness/assets/236DF7C4-998F-425E-8C89-C3AE82F54330.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 68
      },
      {
        "scene": "S16",
        "title": "Observing Feelings Within and Without",
        "paragraphId": "S16-P05",
        "paragraphNumber": 5,
        "part": 1,
        "lines": [
          "The text describes knowing and seeing clearly, with understanding. Through awareness developed little by little, you gain the wisdom to see through the tricks that feelings play."
        ],
        "quotes": [
          {
            "quoteId": "Q10",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  4,
                  5
                ],
                "focus": "立念在覺，有知有見，有明有達"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; This is the parallel Pāli refrain on observing feelings, not a new English translation of the Chinese wording little by little",
            "text": "And so they meditate observing an aspect of feelings internally, externally, and both internally and externally. With respect to feelings, they meditate observing the liability to originate, to vanish, and to originate and vanish. Or mindfulness is established that feelings exist, to the extent necessary for knowledge and mindfulness. They meditate independent, not grasping at anything in the world. That’s how a mendicant meditates by observing an aspect of feelings.",
            "evidenceFrames": [
              "references/scripture-proof/b011.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; This is the parallel Pāli refrain on observing feelings, not a new English translation of the Chinese wording little by little",
            "originalSource": "中阿含經 因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "This is the parallel Pāli refrain on observing feelings, not a new English translation of the Chinese wording little by little."
          }
        ],
        "image": "../../docs/mindfulness/assets/236DF7C4-998F-425E-8C89-C3AE82F54330.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 69
      },
      {
        "scene": "D03",
        "title": "Contemplation of the Mind",
        "sectionDivider": true,
        "lines": [
          "Four Foundations of Mindfulness · Part 3",
          "Watching thoughts and moods shift like passing weather"
        ],
        "quotes": [],
        "image": "",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S17",
        "title": "A Mind-Observation Station",
        "paragraphId": "S17-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "Now we reach the third stop: mindfulness of the mind. First, become an impartial observer of its weather."
        ],
        "quotes": [
          {
            "quoteId": "Q11",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "有欲／無欲、有恚／無恚，知如真"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The Chinese and Pāli enumerations of mental states differ; the Pāli wording is quoted unchanged",
            "text": "It’s when a mendicant understands mind with greed as ‘mind with greed,’ and mind without greed as ‘mind without greed.’ They understand mind with hate as ‘mind with hate,’ and mind without hate as ‘mind without hate.’ They understand mind with delusion as ‘mind with delusion,’ and mind without delusion as ‘mind without delusion.’ They know constricted mind as ‘constricted mind,’ and scattered mind as ‘scattered mind.’ They know expansive mind as ‘expansive mind,’ and unexpansive mind as ‘unexpansive mind.’ They know mind that is not supreme as ‘mind that is not supreme,’ and mind that is supreme as ‘mind that is supreme.’ They know mind immersed in samādhi as ‘mind immersed in samādhi,’ and mind not immersed in samādhi as ‘mind not immersed in samādhi.’ They know freed mind as ‘freed mind,’ and unfreed mind as ‘unfreed mind.’",
            "evidenceFrames": [
              "references/scripture-proof/b015.jpg"
            ],
            "afterParagraph": 2,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The Chinese and Pāli enumerations of mental states differ; the Pāli wording is quoted unchanged",
            "originalSource": "中阿含經 因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "The Chinese and Pāli enumerations of mental states differ; the Pāli wording is quoted unchanged."
          }
        ],
        "image": "../../docs/mindfulness/assets/7DB731F6-CA65-4F5F-A665-5221D2194981.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 70
      },
      {
        "scene": "S17",
        "title": "A Mind-Observation Station",
        "paragraphId": "S17-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "As the text teaches, when greed or anger arises, record it honestly: a mind with greed, a mind with hate. When those troubles fade, record that honestly too: “Now the mind is without greed, without hate.”"
        ],
        "quotes": [
          {
            "quoteId": "Q11",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "有欲／無欲、有恚／無恚，知如真"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The Chinese and Pāli enumerations of mental states differ; the Pāli wording is quoted unchanged",
            "text": "It’s when a mendicant understands mind with greed as ‘mind with greed,’ and mind without greed as ‘mind without greed.’ They understand mind with hate as ‘mind with hate,’ and mind without hate as ‘mind without hate.’ They understand mind with delusion as ‘mind with delusion,’ and mind without delusion as ‘mind without delusion.’ They know constricted mind as ‘constricted mind,’ and scattered mind as ‘scattered mind.’ They know expansive mind as ‘expansive mind,’ and unexpansive mind as ‘unexpansive mind.’ They know mind that is not supreme as ‘mind that is not supreme,’ and mind that is supreme as ‘mind that is supreme.’ They know mind immersed in samādhi as ‘mind immersed in samādhi,’ and mind not immersed in samādhi as ‘mind not immersed in samādhi.’ They know freed mind as ‘freed mind,’ and unfreed mind as ‘unfreed mind.’",
            "evidenceFrames": [
              "references/scripture-proof/b015.jpg"
            ],
            "afterParagraph": 2,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The Chinese and Pāli enumerations of mental states differ; the Pāli wording is quoted unchanged",
            "originalSource": "中阿含經 因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "The Chinese and Pāli enumerations of mental states differ; the Pāli wording is quoted unchanged."
          }
        ],
        "image": "../../docs/mindfulness/assets/7DB731F6-CA65-4F5F-A665-5221D2194981.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 71
      },
      {
        "scene": "S18",
        "title": "Seeing the Mind as Impermanent",
        "paragraphId": "S18-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "After observing for a while, you may wonder: where do these scattered and focused states of mind come from?"
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5,
                  6
                ],
                "focus": "觀習法，觀盡法，并觀習盡之法"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 12.1",
            "text": "With respect to the mind, they meditate observing the liability to originate, to vanish, and to originate and vanish.",
            "evidenceFrames": [
              "references/scripture-proof/b019.jpg"
            ],
            "afterParagraph": 6,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 12.1",
            "originalSource": "增壹阿含經壹入道品第十二",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/B8B53DDC-3F80-45AF-A76C-09EBC836A630.jpeg",
        "dimensions": [
          1672,
          941
        ],
        "index": 72
      },
      {
        "scene": "S18",
        "title": "Seeing the Mind as Impermanent",
        "paragraphId": "S18-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "The mind is like a monkey wandering through a forest. He keeps grabbing branches, letting one go and taking another, without a moment’s rest. The branches he grasps are the conditions and experiences around him."
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5,
                  6
                ],
                "focus": "觀習法，觀盡法，并觀習盡之法"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 12.1",
            "text": "With respect to the mind, they meditate observing the liability to originate, to vanish, and to originate and vanish.",
            "evidenceFrames": [
              "references/scripture-proof/b019.jpg"
            ],
            "afterParagraph": 6,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 12.1",
            "originalSource": "增壹阿含經壹入道品第十二",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          },
          {
            "quoteId": "Q15",
            "relation": "跨幕補充對照（非本幕下方字幕）",
            "mappings": [
              {
                "paragraphs": [
                  2,
                  3,
                  4
                ],
                "focus": "猿猴攀枝、放一取一、心意識異生異滅"
              }
            ],
            "source": "SN12.61 · Unlearned — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 289",
            "text": "It’s like a monkey moving through the forest. It grabs hold of one branch, lets it go, and grabs another; then it lets that go and grabs yet another.",
            "evidenceFrames": [
              "references/scripture-proof/b034.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/sn12.61/en/sujato",
            "sourceLabel": "SN12.61 · Unlearned — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 289",
            "originalSource": "雜阿含第289經",
            "originalRelation": "跨幕補充對照（非本幕下方字幕）",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/B8B53DDC-3F80-45AF-A76C-09EBC836A630.jpeg",
        "dimensions": [
          1672,
          941
        ],
        "index": 73
      },
      {
        "scene": "S18",
        "title": "Seeing the Mind as Impermanent",
        "paragraphId": "S18-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "When the mind grasps something it dislikes, anger arises. When it grasps something it likes, desire arises. As conditions pass and the mind lets go, those troubles and longings"
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5,
                  6
                ],
                "focus": "觀習法，觀盡法，并觀習盡之法"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 12.1",
            "text": "With respect to the mind, they meditate observing the liability to originate, to vanish, and to originate and vanish.",
            "evidenceFrames": [
              "references/scripture-proof/b019.jpg"
            ],
            "afterParagraph": 6,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 12.1",
            "originalSource": "增壹阿含經壹入道品第十二",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          },
          {
            "quoteId": "Q15",
            "relation": "跨幕補充對照（非本幕下方字幕）",
            "mappings": [
              {
                "paragraphs": [
                  2,
                  3,
                  4
                ],
                "focus": "猿猴攀枝、放一取一、心意識異生異滅"
              }
            ],
            "source": "SN12.61 · Unlearned — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 289",
            "text": "It’s like a monkey moving through the forest. It grabs hold of one branch, lets it go, and grabs another; then it lets that go and grabs yet another.",
            "evidenceFrames": [
              "references/scripture-proof/b034.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/sn12.61/en/sujato",
            "sourceLabel": "SN12.61 · Unlearned — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 289",
            "originalSource": "雜阿含第289經",
            "originalRelation": "跨幕補充對照（非本幕下方字幕）",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/B8B53DDC-3F80-45AF-A76C-09EBC836A630.jpeg",
        "dimensions": [
          1672,
          941
        ],
        "index": 74
      },
      {
        "scene": "S18",
        "title": "Seeing the Mind as Impermanent",
        "paragraphId": "S18-P03",
        "paragraphNumber": 3,
        "part": 2,
        "lines": [
          "also pass away."
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5,
                  6
                ],
                "focus": "觀習法，觀盡法，并觀習盡之法"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 12.1",
            "text": "With respect to the mind, they meditate observing the liability to originate, to vanish, and to originate and vanish.",
            "evidenceFrames": [
              "references/scripture-proof/b019.jpg"
            ],
            "afterParagraph": 6,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 12.1",
            "originalSource": "增壹阿含經壹入道品第十二",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          },
          {
            "quoteId": "Q15",
            "relation": "跨幕補充對照（非本幕下方字幕）",
            "mappings": [
              {
                "paragraphs": [
                  2,
                  3,
                  4
                ],
                "focus": "猿猴攀枝、放一取一、心意識異生異滅"
              }
            ],
            "source": "SN12.61 · Unlearned — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 289",
            "text": "It’s like a monkey moving through the forest. It grabs hold of one branch, lets it go, and grabs another; then it lets that go and grabs yet another.",
            "evidenceFrames": [
              "references/scripture-proof/b034.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/sn12.61/en/sujato",
            "sourceLabel": "SN12.61 · Unlearned — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 289",
            "originalSource": "雜阿含第289經",
            "originalRelation": "跨幕補充對照（非本幕下方字幕）",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/B8B53DDC-3F80-45AF-A76C-09EBC836A630.jpeg",
        "dimensions": [
          1672,
          941
        ],
        "index": 75
      },
      {
        "scene": "S18",
        "title": "Seeing the Mind as Impermanent",
        "paragraphId": "S18-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "In this way, the mind keeps arising, ceasing, and arising again as conditions change."
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5,
                  6
                ],
                "focus": "觀習法，觀盡法，并觀習盡之法"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 12.1",
            "text": "With respect to the mind, they meditate observing the liability to originate, to vanish, and to originate and vanish.",
            "evidenceFrames": [
              "references/scripture-proof/b019.jpg"
            ],
            "afterParagraph": 6,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 12.1",
            "originalSource": "增壹阿含經壹入道品第十二",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          },
          {
            "quoteId": "Q15",
            "relation": "跨幕補充對照（非本幕下方字幕）",
            "mappings": [
              {
                "paragraphs": [
                  2,
                  3,
                  4
                ],
                "focus": "猿猴攀枝、放一取一、心意識異生異滅"
              }
            ],
            "source": "SN12.61 · Unlearned — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 289",
            "text": "It’s like a monkey moving through the forest. It grabs hold of one branch, lets it go, and grabs another; then it lets that go and grabs yet another.",
            "evidenceFrames": [
              "references/scripture-proof/b034.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/sn12.61/en/sujato",
            "sourceLabel": "SN12.61 · Unlearned — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 289",
            "originalSource": "雜阿含第289經",
            "originalRelation": "跨幕補充對照（非本幕下方字幕）",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/B8B53DDC-3F80-45AF-A76C-09EBC836A630.jpeg",
        "dimensions": [
          1672,
          941
        ],
        "index": 76
      },
      {
        "scene": "S18",
        "title": "Seeing the Mind as Impermanent",
        "paragraphId": "S18-P05",
        "paragraphNumber": 5,
        "part": 1,
        "lines": [
          "Understanding this monkey of conditions helps us break through the distortion about permanence. We assume the mind is a fixed thing. In fact, there is no fixed mind,"
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5,
                  6
                ],
                "focus": "觀習法，觀盡法，并觀習盡之法"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 12.1",
            "text": "With respect to the mind, they meditate observing the liability to originate, to vanish, and to originate and vanish.",
            "evidenceFrames": [
              "references/scripture-proof/b019.jpg"
            ],
            "afterParagraph": 6,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 12.1",
            "originalSource": "增壹阿含經壹入道品第十二",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/B8B53DDC-3F80-45AF-A76C-09EBC836A630.jpeg",
        "dimensions": [
          1672,
          941
        ],
        "index": 77
      },
      {
        "scene": "S18",
        "title": "Seeing the Mind as Impermanent",
        "paragraphId": "S18-P05",
        "paragraphNumber": 5,
        "part": 2,
        "lines": [
          "only countless states rapidly arising and passing in dependence on experience."
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5,
                  6
                ],
                "focus": "觀習法，觀盡法，并觀習盡之法"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 12.1",
            "text": "With respect to the mind, they meditate observing the liability to originate, to vanish, and to originate and vanish.",
            "evidenceFrames": [
              "references/scripture-proof/b019.jpg"
            ],
            "afterParagraph": 6,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 12.1",
            "originalSource": "增壹阿含經壹入道品第十二",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/B8B53DDC-3F80-45AF-A76C-09EBC836A630.jpeg",
        "dimensions": [
          1672,
          941
        ],
        "index": 78
      },
      {
        "scene": "S18",
        "title": "Seeing the Mind as Impermanent",
        "paragraphId": "S18-P06",
        "paragraphNumber": 6,
        "part": 1,
        "lines": [
          "To see the mind as impermanent is to see its conditioned arising and ceasing. Conditions continue to change, but once you see what is happening, you no longer have to dance along. This is the freedom of mindfulness of the mind."
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5,
                  6
                ],
                "focus": "觀習法，觀盡法，并觀習盡之法"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 12.1",
            "text": "With respect to the mind, they meditate observing the liability to originate, to vanish, and to originate and vanish.",
            "evidenceFrames": [
              "references/scripture-proof/b019.jpg"
            ],
            "afterParagraph": 6,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 12.1",
            "originalSource": "增壹阿含經壹入道品第十二",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/B8B53DDC-3F80-45AF-A76C-09EBC836A630.jpeg",
        "dimensions": [
          1672,
          941
        ],
        "index": 79
      },
      {
        "scene": "D04",
        "title": "Contemplation of Dhammas",
        "sectionDivider": true,
        "lines": [
          "Four Foundations of Mindfulness · Part 4",
          "Recognizing the five hindrances, cultivating the seven factors, and seeing non-self"
        ],
        "quotes": [],
        "image": "",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S19",
        "title": "Principles: Recognizing the Five Hindrances",
        "paragraphId": "S19-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "Now we come to the final stop: mindfulness of principles."
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "欲、瞋恚、睡眠、掉悔、疑及其生滅"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "text": "It’s when a mendicant who has sensual desire in them understands: ‘I have sensual desire in me.’ When they don’t have sensual desire in them, they understand: ‘I don’t have sensual desire in me.’ They understand how sensual desire arises; how, when it’s already arisen, it’s given up; and how, once it’s given up, it doesn’t arise again in the future. When they have ill will in them, they understand: ‘I have ill will in me.’ When they don’t have ill will in them, they understand: ‘I don’t have ill will in me.’ They understand how ill will arises; how, when it’s already arisen, it’s given up; and how, once it’s given up, it doesn’t arise again in the future. When they have dullness and drowsiness in them, they understand: ‘I have dullness and drowsiness in me.’ When they don’t have dullness and drowsiness in them, they understand: ‘I don’t have dullness and drowsiness in me.’ They understand how dullness and drowsiness arise; how, when they’ve already arisen, they’re given up; and how, once they’re given up, they don’t arise again in the future. When they have restlessness and remorse in them, they understand: ‘I have restlessness and remorse in me.’ When they don’t have restlessness and remorse in them, they understand: ‘I don’t have restlessness and remorse in me.’ They understand how restlessness and remorse arise; how, when they’ve already arisen, they’re given up; and how, once they’re given up, they don’t arise again in the future. When they have doubt in them, they understand: ‘I have doubt in me.’ When they don’t have doubt in them, they understand: ‘I don’t have doubt in me.’ They understand how doubt arises; how, when it’s already arisen, it’s given up; and how, once it’s given up, it doesn’t arise again in the future.",
            "evidenceFrames": [
              "references/scripture-proof/b025.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "originalSource": "中阿含經 因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/95D90BB7-2405-4DCC-BAA1-20C484761D9E.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 80
      },
      {
        "scene": "S19",
        "title": "Principles: Recognizing the Five Hindrances",
        "paragraphId": "S19-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "The kitten’s awareness is now very keen. He is ready to move toward genuine purity and freedom within."
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "欲、瞋恚、睡眠、掉悔、疑及其生滅"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "text": "It’s when a mendicant who has sensual desire in them understands: ‘I have sensual desire in me.’ When they don’t have sensual desire in them, they understand: ‘I don’t have sensual desire in me.’ They understand how sensual desire arises; how, when it’s already arisen, it’s given up; and how, once it’s given up, it doesn’t arise again in the future. When they have ill will in them, they understand: ‘I have ill will in me.’ When they don’t have ill will in them, they understand: ‘I don’t have ill will in me.’ They understand how ill will arises; how, when it’s already arisen, it’s given up; and how, once it’s given up, it doesn’t arise again in the future. When they have dullness and drowsiness in them, they understand: ‘I have dullness and drowsiness in me.’ When they don’t have dullness and drowsiness in them, they understand: ‘I don’t have dullness and drowsiness in me.’ They understand how dullness and drowsiness arise; how, when they’ve already arisen, they’re given up; and how, once they’re given up, they don’t arise again in the future. When they have restlessness and remorse in them, they understand: ‘I have restlessness and remorse in me.’ When they don’t have restlessness and remorse in them, they understand: ‘I don’t have restlessness and remorse in me.’ They understand how restlessness and remorse arise; how, when they’ve already arisen, they’re given up; and how, once they’re given up, they don’t arise again in the future. When they have doubt in them, they understand: ‘I have doubt in me.’ When they don’t have doubt in them, they understand: ‘I don’t have doubt in me.’ They understand how doubt arises; how, when it’s already arisen, it’s given up; and how, once it’s given up, it doesn’t arise again in the future.",
            "evidenceFrames": [
              "references/scripture-proof/b025.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "originalSource": "中阿含經 因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/95D90BB7-2405-4DCC-BAA1-20C484761D9E.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 81
      },
      {
        "scene": "S19",
        "title": "Principles: Recognizing the Five Hindrances",
        "paragraphId": "S19-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "Along the way, however, five great villains in the mind’s maze block his path. The Buddha calls them the five hindrances: like thick lids, they hide the light of wisdom."
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "欲、瞋恚、睡眠、掉悔、疑及其生滅"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "text": "It’s when a mendicant who has sensual desire in them understands: ‘I have sensual desire in me.’ When they don’t have sensual desire in them, they understand: ‘I don’t have sensual desire in me.’ They understand how sensual desire arises; how, when it’s already arisen, it’s given up; and how, once it’s given up, it doesn’t arise again in the future. When they have ill will in them, they understand: ‘I have ill will in me.’ When they don’t have ill will in them, they understand: ‘I don’t have ill will in me.’ They understand how ill will arises; how, when it’s already arisen, it’s given up; and how, once it’s given up, it doesn’t arise again in the future. When they have dullness and drowsiness in them, they understand: ‘I have dullness and drowsiness in me.’ When they don’t have dullness and drowsiness in them, they understand: ‘I don’t have dullness and drowsiness in me.’ They understand how dullness and drowsiness arise; how, when they’ve already arisen, they’re given up; and how, once they’re given up, they don’t arise again in the future. When they have restlessness and remorse in them, they understand: ‘I have restlessness and remorse in me.’ When they don’t have restlessness and remorse in them, they understand: ‘I don’t have restlessness and remorse in me.’ They understand how restlessness and remorse arise; how, when they’ve already arisen, they’re given up; and how, once they’re given up, they don’t arise again in the future. When they have doubt in them, they understand: ‘I have doubt in me.’ When they don’t have doubt in them, they understand: ‘I don’t have doubt in me.’ They understand how doubt arises; how, when it’s already arisen, it’s given up; and how, once it’s given up, it doesn’t arise again in the future.",
            "evidenceFrames": [
              "references/scripture-proof/b025.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "originalSource": "中阿含經 因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/95D90BB7-2405-4DCC-BAA1-20C484761D9E.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 82
      },
      {
        "scene": "S19",
        "title": "Principles: Recognizing the Five Hindrances",
        "paragraphId": "S19-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "There is sticky sensual desire, fiery ill will, dullness and drowsiness that make us sleepy, and restlessness and remorse that leave the mind unsettled,"
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "欲、瞋恚、睡眠、掉悔、疑及其生滅"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "text": "It’s when a mendicant who has sensual desire in them understands: ‘I have sensual desire in me.’ When they don’t have sensual desire in them, they understand: ‘I don’t have sensual desire in me.’ They understand how sensual desire arises; how, when it’s already arisen, it’s given up; and how, once it’s given up, it doesn’t arise again in the future. When they have ill will in them, they understand: ‘I have ill will in me.’ When they don’t have ill will in them, they understand: ‘I don’t have ill will in me.’ They understand how ill will arises; how, when it’s already arisen, it’s given up; and how, once it’s given up, it doesn’t arise again in the future. When they have dullness and drowsiness in them, they understand: ‘I have dullness and drowsiness in me.’ When they don’t have dullness and drowsiness in them, they understand: ‘I don’t have dullness and drowsiness in me.’ They understand how dullness and drowsiness arise; how, when they’ve already arisen, they’re given up; and how, once they’re given up, they don’t arise again in the future. When they have restlessness and remorse in them, they understand: ‘I have restlessness and remorse in me.’ When they don’t have restlessness and remorse in them, they understand: ‘I don’t have restlessness and remorse in me.’ They understand how restlessness and remorse arise; how, when they’ve already arisen, they’re given up; and how, once they’re given up, they don’t arise again in the future. When they have doubt in them, they understand: ‘I have doubt in me.’ When they don’t have doubt in them, they understand: ‘I don’t have doubt in me.’ They understand how doubt arises; how, when it’s already arisen, it’s given up; and how, once it’s given up, it doesn’t arise again in the future.",
            "evidenceFrames": [
              "references/scripture-proof/b025.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "originalSource": "中阿含經 因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/95D90BB7-2405-4DCC-BAA1-20C484761D9E.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 83
      },
      {
        "scene": "S19",
        "title": "Principles: Recognizing the Five Hindrances",
        "paragraphId": "S19-P04",
        "paragraphNumber": 4,
        "part": 2,
        "lines": [
          "as well as doubt, hesitating at the crossroads and questioning the practice."
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "欲、瞋恚、睡眠、掉悔、疑及其生滅"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "text": "It’s when a mendicant who has sensual desire in them understands: ‘I have sensual desire in me.’ When they don’t have sensual desire in them, they understand: ‘I don’t have sensual desire in me.’ They understand how sensual desire arises; how, when it’s already arisen, it’s given up; and how, once it’s given up, it doesn’t arise again in the future. When they have ill will in them, they understand: ‘I have ill will in me.’ When they don’t have ill will in them, they understand: ‘I don’t have ill will in me.’ They understand how ill will arises; how, when it’s already arisen, it’s given up; and how, once it’s given up, it doesn’t arise again in the future. When they have dullness and drowsiness in them, they understand: ‘I have dullness and drowsiness in me.’ When they don’t have dullness and drowsiness in them, they understand: ‘I don’t have dullness and drowsiness in me.’ They understand how dullness and drowsiness arise; how, when they’ve already arisen, they’re given up; and how, once they’re given up, they don’t arise again in the future. When they have restlessness and remorse in them, they understand: ‘I have restlessness and remorse in me.’ When they don’t have restlessness and remorse in them, they understand: ‘I don’t have restlessness and remorse in me.’ They understand how restlessness and remorse arise; how, when they’ve already arisen, they’re given up; and how, once they’re given up, they don’t arise again in the future. When they have doubt in them, they understand: ‘I have doubt in me.’ When they don’t have doubt in them, they understand: ‘I don’t have doubt in me.’ They understand how doubt arises; how, when it’s already arisen, it’s given up; and how, once it’s given up, it doesn’t arise again in the future.",
            "evidenceFrames": [
              "references/scripture-proof/b025.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "originalSource": "中阿含經 因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/95D90BB7-2405-4DCC-BAA1-20C484761D9E.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 84
      },
      {
        "scene": "S19",
        "title": "Principles: Recognizing the Five Hindrances",
        "paragraphId": "S19-P05",
        "paragraphNumber": 5,
        "part": 1,
        "lines": [
          "These five little monsters are always getting in the way of our return to the present."
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "欲、瞋恚、睡眠、掉悔、疑及其生滅"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "text": "It’s when a mendicant who has sensual desire in them understands: ‘I have sensual desire in me.’ When they don’t have sensual desire in them, they understand: ‘I don’t have sensual desire in me.’ They understand how sensual desire arises; how, when it’s already arisen, it’s given up; and how, once it’s given up, it doesn’t arise again in the future. When they have ill will in them, they understand: ‘I have ill will in me.’ When they don’t have ill will in them, they understand: ‘I don’t have ill will in me.’ They understand how ill will arises; how, when it’s already arisen, it’s given up; and how, once it’s given up, it doesn’t arise again in the future. When they have dullness and drowsiness in them, they understand: ‘I have dullness and drowsiness in me.’ When they don’t have dullness and drowsiness in them, they understand: ‘I don’t have dullness and drowsiness in me.’ They understand how dullness and drowsiness arise; how, when they’ve already arisen, they’re given up; and how, once they’re given up, they don’t arise again in the future. When they have restlessness and remorse in them, they understand: ‘I have restlessness and remorse in me.’ When they don’t have restlessness and remorse in them, they understand: ‘I don’t have restlessness and remorse in me.’ They understand how restlessness and remorse arise; how, when they’ve already arisen, they’re given up; and how, once they’re given up, they don’t arise again in the future. When they have doubt in them, they understand: ‘I have doubt in me.’ When they don’t have doubt in them, they understand: ‘I don’t have doubt in me.’ They understand how doubt arises; how, when it’s already arisen, it’s given up; and how, once it’s given up, it doesn’t arise again in the future.",
            "evidenceFrames": [
              "references/scripture-proof/b025.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "originalSource": "中阿含經 因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/95D90BB7-2405-4DCC-BAA1-20C484761D9E.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 85
      },
      {
        "scene": "S20",
        "title": "Principles: The Seven Awakening Factors",
        "paragraphId": "S20-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "The Buddha teaches us that we do not have to fight these five villains with anger."
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "relation": "Quotation continued from the preceding scene",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "內實有欲／無欲及已生滅去"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "text": "It’s when a mendicant who has sensual desire in them understands: ‘I have sensual desire in me.’ When they don’t have sensual desire in them, they understand: ‘I don’t have sensual desire in me.’ They understand how sensual desire arises; how, when it’s already arisen, it’s given up; and how, once it’s given up, it doesn’t arise again in the future. When they have ill will in them, they understand: ‘I have ill will in me.’ When they don’t have ill will in them, they understand: ‘I don’t have ill will in me.’ They understand how ill will arises; how, when it’s already arisen, it’s given up; and how, once it’s given up, it doesn’t arise again in the future. When they have dullness and drowsiness in them, they understand: ‘I have dullness and drowsiness in me.’ When they don’t have dullness and drowsiness in them, they understand: ‘I don’t have dullness and drowsiness in me.’ They understand how dullness and drowsiness arise; how, when they’ve already arisen, they’re given up; and how, once they’re given up, they don’t arise again in the future. When they have restlessness and remorse in them, they understand: ‘I have restlessness and remorse in me.’ When they don’t have restlessness and remorse in them, they understand: ‘I don’t have restlessness and remorse in me.’ They understand how restlessness and remorse arise; how, when they’ve already arisen, they’re given up; and how, once they’re given up, they don’t arise again in the future. When they have doubt in them, they understand: ‘I have doubt in me.’ When they don’t have doubt in them, they understand: ‘I don’t have doubt in me.’ They understand how doubt arises; how, when it’s already arisen, it’s given up; and how, once it’s given up, it doesn’t arise again in the future.",
            "evidenceFrames": [
              "references/scripture-proof/b025.jpg"
            ],
            "afterParagraph": 2,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "originalSource": "中阿含經 因品念處經",
            "originalRelation": "承接上一幕引文（非本幕下方字幕）",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/9BFFC0D8-7F5B-4FDB-AA41-0022B5F476DB.jpeg",
        "dimensions": [
          1672,
          941
        ],
        "index": 86
      },
      {
        "scene": "S20",
        "title": "Principles: The Seven Awakening Factors",
        "paragraphId": "S20-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "When desire or doubt arises, the kitten calmly notices, “Oh, a little villain has appeared.” When they disappear, he notices that truthfully too: “Oh, the villain has gone.”"
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "relation": "Quotation continued from the preceding scene",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "內實有欲／無欲及已生滅去"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "text": "It’s when a mendicant who has sensual desire in them understands: ‘I have sensual desire in me.’ When they don’t have sensual desire in them, they understand: ‘I don’t have sensual desire in me.’ They understand how sensual desire arises; how, when it’s already arisen, it’s given up; and how, once it’s given up, it doesn’t arise again in the future. When they have ill will in them, they understand: ‘I have ill will in me.’ When they don’t have ill will in them, they understand: ‘I don’t have ill will in me.’ They understand how ill will arises; how, when it’s already arisen, it’s given up; and how, once it’s given up, it doesn’t arise again in the future. When they have dullness and drowsiness in them, they understand: ‘I have dullness and drowsiness in me.’ When they don’t have dullness and drowsiness in them, they understand: ‘I don’t have dullness and drowsiness in me.’ They understand how dullness and drowsiness arise; how, when they’ve already arisen, they’re given up; and how, once they’re given up, they don’t arise again in the future. When they have restlessness and remorse in them, they understand: ‘I have restlessness and remorse in me.’ When they don’t have restlessness and remorse in them, they understand: ‘I don’t have restlessness and remorse in me.’ They understand how restlessness and remorse arise; how, when they’ve already arisen, they’re given up; and how, once they’re given up, they don’t arise again in the future. When they have doubt in them, they understand: ‘I have doubt in me.’ When they don’t have doubt in them, they understand: ‘I don’t have doubt in me.’ They understand how doubt arises; how, when it’s already arisen, it’s given up; and how, once it’s given up, it doesn’t arise again in the future.",
            "evidenceFrames": [
              "references/scripture-proof/b025.jpg"
            ],
            "afterParagraph": 2,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
            "originalSource": "中阿含經 因品念處經",
            "originalRelation": "承接上一幕引文（非本幕下方字幕）",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/9BFFC0D8-7F5B-4FDB-AA41-0022B5F476DB.jpeg",
        "dimensions": [
          1672,
          941
        ],
        "index": 87
      },
      {
        "scene": "S20",
        "title": "Principles: The Seven Awakening Factors",
        "paragraphId": "S20-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "At the same time, the kitten lights up the seven awakening factors, the remedies within his own heart."
        ],
        "quotes": [
          {
            "quoteId": "Q14",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  3,
                  4,
                  5
                ],
                "focus": "念、擇法、精進、喜、息、定、捨；轉修增廣"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The Pāli text preserves its own abbreviated middle awakening-factor passages; they are not expanded with invented words",
            "text": "It’s when a mendicant who has the awakening factor of mindfulness in them understands: ‘I have the awakening factor of mindfulness in me.’ When they don’t have the awakening factor of mindfulness in them, they understand: ‘I don’t have the awakening factor of mindfulness in me.’ They understand how the awakening factor of mindfulness that has not arisen comes to arise; and how the awakening factor of mindfulness that has arisen becomes fully developed. When they have the awakening factor of investigation of principles … energy … rapture … tranquility … immersion … equanimity in them, they understand: ‘I have the awakening factor of equanimity in me.’ When they don’t have the awakening factor of equanimity in them, they understand: ‘I don’t have the awakening factor of equanimity in me.’ They understand how the awakening factor of equanimity that has not arisen comes to arise; and how the awakening factor of equanimity that has arisen becomes fully developed.",
            "evidenceFrames": [
              "references/scripture-proof/b030.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The Pāli text preserves its own abbreviated middle awakening-factor passages; they are not expanded with invented words",
            "originalSource": "因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "The Pāli text preserves its own abbreviated middle awakening-factor passages; they are not expanded with invented words."
          }
        ],
        "image": "../../docs/mindfulness/assets/9BFFC0D8-7F5B-4FDB-AA41-0022B5F476DB.jpeg",
        "dimensions": [
          1672,
          941
        ],
        "index": 88
      },
      {
        "scene": "S20",
        "title": "Principles: The Seven Awakening Factors",
        "paragraphId": "S20-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "There is steady mindfulness, careful investigation of principles, energy that does not give up, rapture arising within, tranquility of body and mind, stable immersion, and even-minded equanimity."
        ],
        "quotes": [
          {
            "quoteId": "Q14",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  3,
                  4,
                  5
                ],
                "focus": "念、擇法、精進、喜、息、定、捨；轉修增廣"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The Pāli text preserves its own abbreviated middle awakening-factor passages; they are not expanded with invented words",
            "text": "It’s when a mendicant who has the awakening factor of mindfulness in them understands: ‘I have the awakening factor of mindfulness in me.’ When they don’t have the awakening factor of mindfulness in them, they understand: ‘I don’t have the awakening factor of mindfulness in me.’ They understand how the awakening factor of mindfulness that has not arisen comes to arise; and how the awakening factor of mindfulness that has arisen becomes fully developed. When they have the awakening factor of investigation of principles … energy … rapture … tranquility … immersion … equanimity in them, they understand: ‘I have the awakening factor of equanimity in me.’ When they don’t have the awakening factor of equanimity in them, they understand: ‘I don’t have the awakening factor of equanimity in me.’ They understand how the awakening factor of equanimity that has not arisen comes to arise; and how the awakening factor of equanimity that has arisen becomes fully developed.",
            "evidenceFrames": [
              "references/scripture-proof/b030.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The Pāli text preserves its own abbreviated middle awakening-factor passages; they are not expanded with invented words",
            "originalSource": "因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "The Pāli text preserves its own abbreviated middle awakening-factor passages; they are not expanded with invented words."
          }
        ],
        "image": "../../docs/mindfulness/assets/9BFFC0D8-7F5B-4FDB-AA41-0022B5F476DB.jpeg",
        "dimensions": [
          1672,
          941
        ],
        "index": 89
      },
      {
        "scene": "S20",
        "title": "Principles: The Seven Awakening Factors",
        "paragraphId": "S20-P05",
        "paragraphNumber": 5,
        "part": 1,
        "lines": [
          "As these seven bright tools of awakening shine, the mind enters the profound purity of the first through fourth absorptions. Seen through completely, the five little monsters gradually dissolve into harmless wisps of smoke."
        ],
        "quotes": [
          {
            "quoteId": "Q14",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  3,
                  4,
                  5
                ],
                "focus": "念、擇法、精進、喜、息、定、捨；轉修增廣"
              }
            ],
            "source": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The Pāli text preserves its own abbreviated middle awakening-factor passages; they are not expanded with invented words",
            "text": "It’s when a mendicant who has the awakening factor of mindfulness in them understands: ‘I have the awakening factor of mindfulness in me.’ When they don’t have the awakening factor of mindfulness in them, they understand: ‘I don’t have the awakening factor of mindfulness in me.’ They understand how the awakening factor of mindfulness that has not arisen comes to arise; and how the awakening factor of mindfulness that has arisen becomes fully developed. When they have the awakening factor of investigation of principles … energy … rapture … tranquility … immersion … equanimity in them, they understand: ‘I have the awakening factor of equanimity in me.’ When they don’t have the awakening factor of equanimity in them, they understand: ‘I don’t have the awakening factor of equanimity in me.’ They understand how the awakening factor of equanimity that has not arisen comes to arise; and how the awakening factor of equanimity that has arisen becomes fully developed.",
            "evidenceFrames": [
              "references/scripture-proof/b030.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/en/sujato",
            "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The Pāli text preserves its own abbreviated middle awakening-factor passages; they are not expanded with invented words",
            "originalSource": "因品念處經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "The Pāli text preserves its own abbreviated middle awakening-factor passages; they are not expanded with invented words."
          }
        ],
        "image": "../../docs/mindfulness/assets/9BFFC0D8-7F5B-4FDB-AA41-0022B5F476DB.jpeg",
        "dimensions": [
          1672,
          941
        ],
        "index": 90
      },
      {
        "scene": "S21",
        "title": "Letting Go of the Thorny Vine",
        "paragraphId": "S21-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "Now the kitten comes to a deeper insight into life."
        ],
        "quotes": [
          {
            "quoteId": "Q15",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3
                ],
                "focus": "心、意、識，異生、異滅"
              }
            ],
            "source": "SN12.61 · Unlearned — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 289",
            "text": "It’s like a monkey moving through the forest. It grabs hold of one branch, lets it go, and grabs another; then it lets that go and grabs yet another.",
            "evidenceFrames": [
              "references/scripture-proof/b034.jpg"
            ],
            "afterParagraph": 3,
            "sourceHref": "https://suttacentral.net/sn12.61/en/sujato",
            "sourceLabel": "SN12.61 · Unlearned — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 289",
            "originalSource": "雜阿含第289經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/3DF2D5E4-25B8-47F8-B159-56DD4189763D.jpeg",
        "dimensions": [
          1536,
          864
        ],
        "index": 91
      },
      {
        "scene": "S21",
        "title": "Letting Go of the Thorny Vine",
        "paragraphId": "S21-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "Look on the left: when the mind blindly clutches a thorny vine it dislikes, pain and anger arise through conditions."
        ],
        "quotes": [
          {
            "quoteId": "Q15",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3
                ],
                "focus": "心、意、識，異生、異滅"
              }
            ],
            "source": "SN12.61 · Unlearned — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 289",
            "text": "It’s like a monkey moving through the forest. It grabs hold of one branch, lets it go, and grabs another; then it lets that go and grabs yet another.",
            "evidenceFrames": [
              "references/scripture-proof/b034.jpg"
            ],
            "afterParagraph": 3,
            "sourceHref": "https://suttacentral.net/sn12.61/en/sujato",
            "sourceLabel": "SN12.61 · Unlearned — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 289",
            "originalSource": "雜阿含第289經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/3DF2D5E4-25B8-47F8-B159-56DD4189763D.jpeg",
        "dimensions": [
          1536,
          864
        ],
        "index": 92
      },
      {
        "scene": "S21",
        "title": "Letting Go of the Thorny Vine",
        "paragraphId": "S21-P02",
        "paragraphNumber": 2,
        "part": 2,
        "lines": [
          "Then look on the right: when the mind lets go and rests on a pure lotus, anger ceases through conditions."
        ],
        "quotes": [
          {
            "quoteId": "Q15",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3
                ],
                "focus": "心、意、識，異生、異滅"
              }
            ],
            "source": "SN12.61 · Unlearned — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 289",
            "text": "It’s like a monkey moving through the forest. It grabs hold of one branch, lets it go, and grabs another; then it lets that go and grabs yet another.",
            "evidenceFrames": [
              "references/scripture-proof/b034.jpg"
            ],
            "afterParagraph": 3,
            "sourceHref": "https://suttacentral.net/sn12.61/en/sujato",
            "sourceLabel": "SN12.61 · Unlearned — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 289",
            "originalSource": "雜阿含第289經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/3DF2D5E4-25B8-47F8-B159-56DD4189763D.jpeg",
        "dimensions": [
          1536,
          864
        ],
        "index": 93
      },
      {
        "scene": "S21",
        "title": "Letting Go of the Thorny Vine",
        "paragraphId": "S21-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "Whether trouble or purity, these states keep arising and ceasing as conditions change…"
        ],
        "quotes": [
          {
            "quoteId": "Q15",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3
                ],
                "focus": "心、意、識，異生、異滅"
              }
            ],
            "source": "SN12.61 · Unlearned — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 289",
            "text": "It’s like a monkey moving through the forest. It grabs hold of one branch, lets it go, and grabs another; then it lets that go and grabs yet another.",
            "evidenceFrames": [
              "references/scripture-proof/b034.jpg"
            ],
            "afterParagraph": 3,
            "sourceHref": "https://suttacentral.net/sn12.61/en/sujato",
            "sourceLabel": "SN12.61 · Unlearned — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 289",
            "originalSource": "雜阿含第289經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/3DF2D5E4-25B8-47F8-B159-56DD4189763D.jpeg",
        "dimensions": [
          1536,
          864
        ],
        "index": 94
      },
      {
        "scene": "S22",
        "title": "Seeing Principles as Not-Self",
        "paragraphId": "S22-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "Then where is that “self” the mind has always imagined to be troubled or pure?"
        ],
        "quotes": [
          {
            "quoteId": "Q16",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "如實正觀世間集滅，不生有無見"
              }
            ],
            "source": "SN22.90 · With Channa — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 262",
            "text": "But for one who truly sees the origin of the world with right understanding, the concept of non-existence regarding the world does not occur. And for one who truly sees the cessation of the world with right understanding, the concept of existence regarding the world does not occur.",
            "evidenceFrames": [
              "references/scripture-proof/b037.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/sn22.90/en/sujato",
            "sourceLabel": "SN22.90 · With Channa — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 262",
            "originalSource": "雜阿含第262經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/45459DE4-E662-49FB-81B6-B914997A03C9.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 95
      },
      {
        "scene": "S22",
        "title": "Seeing Principles as Not-Self",
        "paragraphId": "S22-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "We cling to thoughts such as “my pain, my personality, my body.” This is the last great villain: the distortion about self."
        ],
        "quotes": [
          {
            "quoteId": "Q16",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "如實正觀世間集滅，不生有無見"
              }
            ],
            "source": "SN22.90 · With Channa — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 262",
            "text": "But for one who truly sees the origin of the world with right understanding, the concept of non-existence regarding the world does not occur. And for one who truly sees the cessation of the world with right understanding, the concept of existence regarding the world does not occur.",
            "evidenceFrames": [
              "references/scripture-proof/b037.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/sn22.90/en/sujato",
            "sourceLabel": "SN22.90 · With Channa — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 262",
            "originalSource": "雜阿含第262經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/45459DE4-E662-49FB-81B6-B914997A03C9.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 96
      },
      {
        "scene": "S22",
        "title": "Seeing Principles as Not-Self",
        "paragraphId": "S22-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "In mindfulness of principles, the teaching helps us see clearly: when the world’s arising is rightly understood, the view that it does not exist does not arise; when the world’s ceasing is rightly understood, the view that it exists does not arise."
        ],
        "quotes": [
          {
            "quoteId": "Q16",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "如實正觀世間集滅，不生有無見"
              }
            ],
            "source": "SN22.90 · With Channa — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 262",
            "text": "But for one who truly sees the origin of the world with right understanding, the concept of non-existence regarding the world does not occur. And for one who truly sees the cessation of the world with right understanding, the concept of existence regarding the world does not occur.",
            "evidenceFrames": [
              "references/scripture-proof/b037.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/sn22.90/en/sujato",
            "sourceLabel": "SN22.90 · With Channa — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 262",
            "originalSource": "雜阿含第262經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/45459DE4-E662-49FB-81B6-B914997A03C9.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 97
      },
      {
        "scene": "S22",
        "title": "Seeing Principles as Not-Self",
        "paragraphId": "S22-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "The workings of the mind are like a play woven together by conditions. There is no fixed, unchanging “self” directing everything!"
        ],
        "quotes": [
          {
            "quoteId": "Q16",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "如實正觀世間集滅，不生有無見"
              }
            ],
            "source": "SN22.90 · With Channa — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 262",
            "text": "But for one who truly sees the origin of the world with right understanding, the concept of non-existence regarding the world does not occur. And for one who truly sees the cessation of the world with right understanding, the concept of existence regarding the world does not occur.",
            "evidenceFrames": [
              "references/scripture-proof/b037.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/sn22.90/en/sujato",
            "sourceLabel": "SN22.90 · With Channa — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 262",
            "originalSource": "雜阿含第262經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/45459DE4-E662-49FB-81B6-B914997A03C9.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 98
      },
      {
        "scene": "S22",
        "title": "Seeing Principles as Not-Self",
        "paragraphId": "S22-P05",
        "paragraphNumber": 5,
        "part": 1,
        "lines": [
          "Seeing principles as not-self, we also see through this attachment to self."
        ],
        "quotes": [
          {
            "quoteId": "Q16",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "如實正觀世間集滅，不生有無見"
              }
            ],
            "source": "SN22.90 · With Channa — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 262",
            "text": "But for one who truly sees the origin of the world with right understanding, the concept of non-existence regarding the world does not occur. And for one who truly sees the cessation of the world with right understanding, the concept of existence regarding the world does not occur.",
            "evidenceFrames": [
              "references/scripture-proof/b037.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/sn22.90/en/sujato",
            "sourceLabel": "SN22.90 · With Channa — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 262",
            "originalSource": "雜阿含第262經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": ""
          }
        ],
        "image": "../../docs/mindfulness/assets/45459DE4-E662-49FB-81B6-B914997A03C9.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 99
      },
      {
        "scene": "S23",
        "title": "The Cowherd Guards the Crops",
        "paragraphId": "S23-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "After hearing about body, feelings, mind, and principles, you may wonder: is practice exhausting? Must we stay tense and watchful for our whole lives?"
        ],
        "quotes": [
          {
            "quoteId": "Q17",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "牧牛兒執杖往遮；不受、斷、除、吐"
              }
            ],
            "source": "MN19 · Two Kinds of Thought — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 102; The Chinese story says spring; the Pāli cowherd passage says the last month of the rainy season in autumn",
            "text": "So I gave up, dispelled, and eliminated any sensual thoughts that arose. So I gave up, dispelled, and eliminated any cruel thoughts that arose.\n\nSuppose it’s the last month of the rainy season, in autumn, when the crops grow closely together, and a cowherd must take care of the cattle. He’d tap and poke them with his staff on this side and that to keep them in check. Why is that? For he sees that if they wander into the crops he could be executed, imprisoned, fined, or condemned. In the same way, I saw that unskillful qualities have the drawbacks of sordidness and corruption, and that skillful qualities have the benefit and cleansing power of renunciation.",
            "evidenceFrames": [
              "references/scripture-proof/b040.jpg"
            ],
            "afterParagraph": 2,
            "sourceHref": "https://suttacentral.net/mn19/en/sujato",
            "sourceLabel": "MN19 · Two Kinds of Thought — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 102; The Chinese story says spring; the Pāli cowherd passage says the last month of the rainy season in autumn",
            "originalSource": "中阿含經 因品念經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "The Chinese story says spring; the Pāli cowherd passage says the last month of the rainy season in autumn. Both source contexts remain distinct."
          }
        ],
        "image": "../../docs/mindfulness/assets/CED3CE88-8343-4D7A-870F-4B2FAD34E1CA.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 100
      },
      {
        "scene": "S23",
        "title": "The Cowherd Guards the Crops",
        "paragraphId": "S23-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "The Buddha offers the image of a cowherd. In spring, before the crops are harvested, he must stay alert. With the staff of awareness, he keeps the unruly mind from rushing into tempting fields, so unskillful thoughts do not trample our lives."
        ],
        "quotes": [
          {
            "quoteId": "Q17",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "牧牛兒執杖往遮；不受、斷、除、吐"
              }
            ],
            "source": "MN19 · Two Kinds of Thought — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 102; The Chinese story says spring; the Pāli cowherd passage says the last month of the rainy season in autumn",
            "text": "So I gave up, dispelled, and eliminated any sensual thoughts that arose. So I gave up, dispelled, and eliminated any cruel thoughts that arose.\n\nSuppose it’s the last month of the rainy season, in autumn, when the crops grow closely together, and a cowherd must take care of the cattle. He’d tap and poke them with his staff on this side and that to keep them in check. Why is that? For he sees that if they wander into the crops he could be executed, imprisoned, fined, or condemned. In the same way, I saw that unskillful qualities have the drawbacks of sordidness and corruption, and that skillful qualities have the benefit and cleansing power of renunciation.",
            "evidenceFrames": [
              "references/scripture-proof/b040.jpg"
            ],
            "afterParagraph": 2,
            "sourceHref": "https://suttacentral.net/mn19/en/sujato",
            "sourceLabel": "MN19 · Two Kinds of Thought — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 102; The Chinese story says spring; the Pāli cowherd passage says the last month of the rainy season in autumn",
            "originalSource": "中阿含經 因品念經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "The Chinese story says spring; the Pāli cowherd passage says the last month of the rainy season in autumn. Both source contexts remain distinct."
          }
        ],
        "image": "../../docs/mindfulness/assets/CED3CE88-8343-4D7A-870F-4B2FAD34E1CA.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 101
      },
      {
        "scene": "S23",
        "title": "The Cowherd Guards the Crops",
        "paragraphId": "S23-P02",
        "paragraphNumber": 2,
        "part": 2,
        "lines": [
          "In the early stages of practice, we need this watchfulness and care."
        ],
        "quotes": [
          {
            "quoteId": "Q17",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "牧牛兒執杖往遮；不受、斷、除、吐"
              }
            ],
            "source": "MN19 · Two Kinds of Thought — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 102; The Chinese story says spring; the Pāli cowherd passage says the last month of the rainy season in autumn",
            "text": "So I gave up, dispelled, and eliminated any sensual thoughts that arose. So I gave up, dispelled, and eliminated any cruel thoughts that arose.\n\nSuppose it’s the last month of the rainy season, in autumn, when the crops grow closely together, and a cowherd must take care of the cattle. He’d tap and poke them with his staff on this side and that to keep them in check. Why is that? For he sees that if they wander into the crops he could be executed, imprisoned, fined, or condemned. In the same way, I saw that unskillful qualities have the drawbacks of sordidness and corruption, and that skillful qualities have the benefit and cleansing power of renunciation.",
            "evidenceFrames": [
              "references/scripture-proof/b040.jpg"
            ],
            "afterParagraph": 2,
            "sourceHref": "https://suttacentral.net/mn19/en/sujato",
            "sourceLabel": "MN19 · Two Kinds of Thought — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 102; The Chinese story says spring; the Pāli cowherd passage says the last month of the rainy season in autumn",
            "originalSource": "中阿含經 因品念經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "The Chinese story says spring; the Pāli cowherd passage says the last month of the rainy season in autumn. Both source contexts remain distinct."
          }
        ],
        "image": "../../docs/mindfulness/assets/CED3CE88-8343-4D7A-870F-4B2FAD34E1CA.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 102
      },
      {
        "scene": "S24",
        "title": "Resting After the Harvest",
        "paragraphId": "S24-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "But this tense guarding is not the end of the path."
        ],
        "quotes": [
          {
            "quoteId": "Q18",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "我牛在群中；無欲念、無恚念、無害念；向法次法"
              }
            ],
            "source": "MN19 · Two Kinds of Thought — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 102; The Chinese story describes autumn after harvest; the Pāli passage says the last month of summer",
            "text": "Suppose it’s the last month of summer, when all the crops have been gathered within a village, and a cowherd must take care of the cattle. While at the root of a tree or in the open he need only be mindful that the cattle are there. In the same way I needed only to be mindful that those things were there.",
            "evidenceFrames": [
              "references/scripture-proof/b044.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn19/en/sujato",
            "sourceLabel": "MN19 · Two Kinds of Thought — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 102; The Chinese story describes autumn after harvest; the Pāli passage says the last month of summer",
            "originalSource": "中阿含經 因品念經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "The Chinese story describes autumn after harvest; the Pāli passage says the last month of summer. The quotation is not seasonally rewritten."
          }
        ],
        "image": "../../docs/mindfulness/assets/D36D3E3A-5B66-4701-B27C-42DF12C06155.png",
        "dimensions": [
          1672,
          940
        ],
        "index": 103
      },
      {
        "scene": "S24",
        "title": "Resting After the Harvest",
        "paragraphId": "S24-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "In autumn, once all the crops are gathered, the fields are clear. There is nothing left for the cattle to trample. The cowherd can put down the staff he once held so tightly,"
        ],
        "quotes": [
          {
            "quoteId": "Q18",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "我牛在群中；無欲念、無恚念、無害念；向法次法"
              }
            ],
            "source": "MN19 · Two Kinds of Thought — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 102; The Chinese story describes autumn after harvest; the Pāli passage says the last month of summer",
            "text": "Suppose it’s the last month of summer, when all the crops have been gathered within a village, and a cowherd must take care of the cattle. While at the root of a tree or in the open he need only be mindful that the cattle are there. In the same way I needed only to be mindful that those things were there.",
            "evidenceFrames": [
              "references/scripture-proof/b044.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn19/en/sujato",
            "sourceLabel": "MN19 · Two Kinds of Thought — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 102; The Chinese story describes autumn after harvest; the Pāli passage says the last month of summer",
            "originalSource": "中阿含經 因品念經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "The Chinese story describes autumn after harvest; the Pāli passage says the last month of summer. The quotation is not seasonally rewritten."
          }
        ],
        "image": "../../docs/mindfulness/assets/D36D3E3A-5B66-4701-B27C-42DF12C06155.png",
        "dimensions": [
          1672,
          940
        ],
        "index": 104
      },
      {
        "scene": "S24",
        "title": "Resting After the Harvest",
        "paragraphId": "S24-P02",
        "paragraphNumber": 2,
        "part": 2,
        "lines": [
          "let the peaceful cattle stay in the broad fields, and lie at ease in the shade of a tree."
        ],
        "quotes": [
          {
            "quoteId": "Q18",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "我牛在群中；無欲念、無恚念、無害念；向法次法"
              }
            ],
            "source": "MN19 · Two Kinds of Thought — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 102; The Chinese story describes autumn after harvest; the Pāli passage says the last month of summer",
            "text": "Suppose it’s the last month of summer, when all the crops have been gathered within a village, and a cowherd must take care of the cattle. While at the root of a tree or in the open he need only be mindful that the cattle are there. In the same way I needed only to be mindful that those things were there.",
            "evidenceFrames": [
              "references/scripture-proof/b044.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn19/en/sujato",
            "sourceLabel": "MN19 · Two Kinds of Thought — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 102; The Chinese story describes autumn after harvest; the Pāli passage says the last month of summer",
            "originalSource": "中阿含經 因品念經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "The Chinese story describes autumn after harvest; the Pāli passage says the last month of summer. The quotation is not seasonally rewritten."
          }
        ],
        "image": "../../docs/mindfulness/assets/D36D3E3A-5B66-4701-B27C-42DF12C06155.png",
        "dimensions": [
          1672,
          940
        ],
        "index": 105
      },
      {
        "scene": "S24",
        "title": "Resting After the Harvest",
        "paragraphId": "S24-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "This is the fulfillment of the four kinds of mindfulness meditation. Through awareness again and again, you have given up the unskillful qualities of greed, hate, and delusion. The field of the heart is clean once more."
        ],
        "quotes": [
          {
            "quoteId": "Q18",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "我牛在群中；無欲念、無恚念、無害念；向法次法"
              }
            ],
            "source": "MN19 · Two Kinds of Thought — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 102; The Chinese story describes autumn after harvest; the Pāli passage says the last month of summer",
            "text": "Suppose it’s the last month of summer, when all the crops have been gathered within a village, and a cowherd must take care of the cattle. While at the root of a tree or in the open he need only be mindful that the cattle are there. In the same way I needed only to be mindful that those things were there.",
            "evidenceFrames": [
              "references/scripture-proof/b044.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn19/en/sujato",
            "sourceLabel": "MN19 · Two Kinds of Thought — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 102; The Chinese story describes autumn after harvest; the Pāli passage says the last month of summer",
            "originalSource": "中阿含經 因品念經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "The Chinese story describes autumn after harvest; the Pāli passage says the last month of summer. The quotation is not seasonally rewritten."
          }
        ],
        "image": "../../docs/mindfulness/assets/D36D3E3A-5B66-4701-B27C-42DF12C06155.png",
        "dimensions": [
          1672,
          940
        ],
        "index": 106
      },
      {
        "scene": "S24",
        "title": "Resting After the Harvest",
        "paragraphId": "S24-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "You no longer need to struggle or control everything. The mind becomes like a field after harvest: open, relaxed, and letting go."
        ],
        "quotes": [
          {
            "quoteId": "Q18",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "我牛在群中；無欲念、無恚念、無害念；向法次法"
              }
            ],
            "source": "MN19 · Two Kinds of Thought — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 102; The Chinese story describes autumn after harvest; the Pāli passage says the last month of summer",
            "text": "Suppose it’s the last month of summer, when all the crops have been gathered within a village, and a cowherd must take care of the cattle. While at the root of a tree or in the open he need only be mindful that the cattle are there. In the same way I needed only to be mindful that those things were there.",
            "evidenceFrames": [
              "references/scripture-proof/b044.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn19/en/sujato",
            "sourceLabel": "MN19 · Two Kinds of Thought — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 102; The Chinese story describes autumn after harvest; the Pāli passage says the last month of summer",
            "originalSource": "中阿含經 因品念經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "The Chinese story describes autumn after harvest; the Pāli passage says the last month of summer. The quotation is not seasonally rewritten."
          }
        ],
        "image": "../../docs/mindfulness/assets/D36D3E3A-5B66-4701-B27C-42DF12C06155.png",
        "dimensions": [
          1672,
          940
        ],
        "index": 107
      },
      {
        "scene": "S24",
        "title": "Resting After the Harvest",
        "paragraphId": "S24-P05",
        "paragraphNumber": 5,
        "part": 1,
        "lines": [
          "You simply rest in the present, quietly enjoying that true extinguishment and freedom."
        ],
        "quotes": [
          {
            "quoteId": "Q18",
            "relation": "Source quotation shown in the original video",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "我牛在群中；無欲念、無恚念、無害念；向法次法"
              }
            ],
            "source": "MN19 · Two Kinds of Thought — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 102; The Chinese story describes autumn after harvest; the Pāli passage says the last month of summer",
            "text": "Suppose it’s the last month of summer, when all the crops have been gathered within a village, and a cowherd must take care of the cattle. While at the root of a tree or in the open he need only be mindful that the cattle are there. In the same way I needed only to be mindful that those things were there.",
            "evidenceFrames": [
              "references/scripture-proof/b044.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn19/en/sujato",
            "sourceLabel": "MN19 · Two Kinds of Thought — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 102; The Chinese story describes autumn after harvest; the Pāli passage says the last month of summer",
            "originalSource": "中阿含經 因品念經",
            "originalRelation": "原片下方引文對應",
            "comparisonNote": "The Chinese story describes autumn after harvest; the Pāli passage says the last month of summer. The quotation is not seasonally rewritten."
          }
        ],
        "image": "../../docs/mindfulness/assets/D36D3E3A-5B66-4701-B27C-42DF12C06155.png",
        "dimensions": [
          1672,
          940
        ],
        "index": 108
      },
      {
        "scene": "S25",
        "title": "The Four Mindfulness Practices: A Summary",
        "lines": [],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/D36D3E3A-5B66-4701-B27C-42DF12C06155.png",
        "dimensions": [
          1672,
          940
        ],
        "summary": true,
        "index": 109
      },
      {
        "scene": "afterword",
        "title": "Editorial Note | A Starting Point in the Scriptures",
        "lines": [
          "This picture book is based mainly on the Madhyama Āgama Discourse on Mindfulness, with reference to its Discourse on Thought, the Saṃyukta and Ekottarika Āgamas, and the Numbered Discourse on Perversions.",
          "To help readers become more familiar with the Dharma, we explain the teachings through pictures and everyday language.",
          "A picture book’s interpretation is necessarily brief and cannot convey all the depth of the original discourses. Please rely on the original texts when interpreting the teachings.",
          "We sincerely encourage readers to read the original discourses and savor the Buddha’s wisdom and compassion.",
          "We hope this picture book can be a starting point for your journey into the scriptures."
        ],
        "quotes": [],
        "image": null,
        "dimensions": null,
        "afterword": true,
        "index": 110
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
      "淨顛倒": "The Distortion About Purity",
      "觀身不淨": "See the Body as Impure",
      "觀受是苦": "Seeing Feelings as Suffering",
      "觀心無常": "Seeing the Mind as Impermanent",
      "觀法無我": "Seeing Principles as Not-Self",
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
      "心念處觀測站": "A Mind-Observation Station",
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
      "研究引子": "Research and Mind-Wandering",
      "想快轉的爸爸": "A Father Who Wants to Fast-Forward",
      "想倒退的爸爸": "A Father Who Wants to Rewind",
      "人在餐桌，心不在": "At the Table, but Elsewhere in Mind",
      "回到當下": "Returning to the Present",
      "身念處：日常姿勢": "The Body: Everyday Postures",
      "身念處：呼吸": "The Body: Breathing",
      "四顛倒總覽": "The Four Distortions",
      "觀身不淨：四界": "The Body: The Four Elements",
      "觀身不淨：變壞譬喻": "The Body: A Metaphor for Decay",
      "便知樂受": "Knowing a Pleasant Feeling",
      "便知苦受": "Knowing a Painful Feeling",
      "感受圖鑑": "A Field Guide to Feelings",
      "內外觀受": "Observing Feelings Within and Without",
      "法念處：辨認五蓋": "Principles: Recognizing the Five Hindrances",
      "法念處：七覺支": "Principles: The Seven Awakening Factors",
      "放下刺藤": "Letting Go of the Thorny Vine",
      "牧牛守田": "The Cowherd Guards the Crops",
      "收成後安住": "Resting After the Harvest",
      "四念處總結": "The Four Mindfulness Practices: A Summary",
      "走神與幸福感的研究": "A kitten explores research about mind-wandering and happiness.",
      "爸爸被孩子圍住，想快轉到孩子長大": "A father cat wishes to fast-forward while caring for his children.",
      "車站送別，想回到孩子小時候": "A father cat wishes he could rewind time after his children grow up.",
      "全家看手機，透明貓影飄在頭上": "A family sits together at a table while their attention stays on their phones.",
      "全家專注共餐": "The kitten returns his attention to the present moment.",
      "五格行住坐臥與醒來": "The kitten walks, stands, sits, lies down to sleep, and wakes in the morning.",
      "吸氣與呼氣雙格": "The kitten observes breathing in and breathing out.",
      "森林中淨常樂我四個幻象": "The kitten shines a light on the four distortions in a gentle forest.",
      "鏡中理想化的白貓與玫瑰": "The kitten admires his reflection and examines the distortion about purity.",
      "鏡中骨架、液體、溫暖與氣流": "The kitten sees the body as a temporary combination of earth, water, fire, and air.",
      "蘋果從紅潤到腐敗、分解、回歸大地": "Six panels show an apple ripening, swelling, rotting, being eaten, becoming a core, and returning to dust.",
      "三格由追逐樂到看見苦，再到離苦": "Three panels show a bubble of pleasure, its bursting into rain, and freedom from chasing it.",
      "罐頭牽動喜愛，按下便知，鎖鏈斷開": "Two panels show the kitten caught by pleasant feeling and applying the handbrake of knowing.",
      "暴雨中的苦受，按下便知": "Two panels show the kitten caught by painful feeling and applying the handbrake of knowing.",
      "身心、食無食、欲無欲三組對照": "A field guide compares feelings of body and mind, worldly and unworldly feelings, and feelings with and without desire.",
      "小貓手持向內、向外兩面鏡": "The kitten observes waves of feeling within himself and in others.",
      "小貓觀測晴雨風暴": "The kitten records changing states of mind at an observation station.",
      "左猴抓刺藤生怒，右猴抓水果歡喜": "A monkey grasps and releases branches, illustrating the conditioned changes of mind.",
      "五隻怪物圍繞小貓": "Five little monsters represent sensual desire, ill will, dullness, restlessness and remorse, and doubt.",
      "七色覺支光芒與護罩": "Seven luminous tools represent the seven awakening factors.",
      "左猴抓藤，右猴放手站上蓮花": "Two panels contrast grasping a thorny vine with letting go and resting on a lotus.",
      "小貓移開面具，露出內部星空": "The kitten sees a play of conditions without a fixed self directing it.",
      "稻田尚未收成，牧牛者阻止牛衝入": "A watchful cowherd keeps cattle from trampling unharvested crops.",
      "收割後牛群安穩，小貓樹下休息": "After the harvest, the cowherd rests while the cattle remain peacefully in an open field.",
      "沿用牧牛安穩圖，加深色遮罩與四行總結": "The peaceful cowherd illustration supports a four-part summary.",
      "觀身：觀呼吸・觀行住坐臥・四界分別觀・不淨觀・死屍觀 → 破「淨」顛倒（觀身不淨）": "Body: breathing; walking, standing, sitting and lying down; the four elements; impurity; and a corpse’s decay → see through the distortion about purity (the body is impure).",
      "觀受：釐清三受・分辨身心、食與無食、欲與無欲。 → 破「樂」顛倒（觀受是苦）": "Feelings: recognize the three feelings; distinguish body and mind, worldly and unworldly, and desire and no desire → see through the distortion about happiness (feelings are suffering).",
      "觀心：覺察心境天氣（有無貪瞋癡）・洞見因緣生滅 → 破「常」顛倒（觀心無常）": "Mind: observe its changing weather, with and without greed, hate, and delusion; see conditioned arising and ceasing → see through the distortion about permanence (the mind is impermanent).",
      "觀法：點亮七覺支的光明道具・徹底擊碎我執。 → 破「我」顛倒（觀法無我）": "Principles: light up the seven awakening factors and see through attachment to self → see through the distortion about self (principles are not-self).",
      "哈佛大學有一項著名的研究指出：「分心的心，是不快樂的心。」": "A well-known Harvard University study found that “a wandering mind is an unhappy mind.”",
      "我們常常以為，要得到快樂就必須去做快樂的事，例如娛樂或休息，或者避開不喜歡的事，例如工作或做家事。": "We often think happiness means doing enjoyable things, such as having fun or resting, and avoiding things we dislike, such as work or housework.",
      "但數據告訴我們，即使你在做一份無聊的工作，只要你專注在當下，你的快樂度也會高於你坐在辦公桌前、心神漂移去想著放假計畫。": "Yet the data suggest that even during a boring task, staying with the present can make us happier than sitting at a desk while our mind drifts off to holiday plans.",
      "簡言之，「正念」與活在當下，是提升日常幸福感最有效且成本最低的方式。": "In short, mindfulness and living in the present are among the most effective, least costly ways to bring more happiness into daily life.",
      "現代生活太忙碌，我們的大腦為了自救，發展出了兩種逃避當下的模式。": "Modern life is so busy that our brains have developed two ways to escape the present in an effort to cope.",
      "第一種是「時光機模式」，讓我們的心思飛到過去和未來。": "The first is “time-machine mode”: our thoughts fly into the past or the future.",
      "例如當小孩吵鬧時，我們覺得好累，心裡只想著「趕快長大吧」，大腦就像按下了快轉鍵，藉由幻想未來，來逃避現在的辛苦。": "When the children are noisy, for example, we feel exhausted and think, “Please grow up soon!” It is as though the brain presses fast-forward, imagining the future to escape the strain of the present.",
      "可是，當孩子真的長大成人了，我們又開始後悔，想按下倒轉鍵，懊惱自己過去沒有好好專注在孩子成長的當下。": "But once the children really have grown up, we regret it and want to press rewind, wishing we had paid more attention while they were growing.",
      "在佛法中，這種思緒永遠在過去和未來遊蕩、焦躁不安的狀態，類似五蓋中的掉悔，也就是五種障礙中的「掉舉不安與懊悔」。": "In Buddhist teaching, this restless wandering between past and future resembles restlessness and remorse, one of the five hindrances.",
      "這是一種「放逸」，心念散亂，沒有安住在當下的分心狀態。": "This is a kind of heedlessness: a distracted, scattered mind that has not settled in the present.",
      "第二種是「自動導航模式」。就像家人親友難得聚餐，大家卻低著頭，雙眼無神地滑著手機，看著無意義的社群資訊與短影音。": "The second is “autopilot mode.” Family and friends finally gather for a meal, yet everyone looks down at a phone, listlessly scrolling through empty social-media updates and short videos.",
      "身體坐在餐桌前，心卻完全放空。這種逃避現實的大腦省電模式，類似五蓋，也就是五種障礙之中的「惛沉障礙」。": "Our bodies sit at the table, but our minds have switched off. This energy-saving escape from reality resembles the hindrance of dullness and drowsiness.",
      "這也是一種「放逸」，心念散亂，沒有安住在當下的分心狀態。": "This, too, is heedlessness: a distracted, scattered mind that has not settled in the present.",
      "不論是焦躁地想按遙控器快轉倒轉，還是麻木地滑手機自動導航，這在佛經中都稱為「放逸」。該如何改善呢？": "Whether we impatiently press fast-forward or rewind, or numbly scroll on autopilot, the discourses call this heedlessness. How can we change it?",
      "「四念處」可以讓我們擁有正念，「不放逸」地覺知此時此刻。": "The four kinds of mindfulness meditation help us be mindful, aware of this very moment without heedlessness.",
      "這，就是身念處的開始。「找回遺失已久的錨，第一步：身念處。」": "This is where mindfulness of the body begins: “Find your long-lost anchor. Step one: the body.”",
      "身念處的修行在日常生活中。走路時知道在走路；站著、坐著、甚至晚上躺下睡覺、早晨清醒睜開眼睛的那一刻，": "Mindfulness of the body belongs in daily life. Know when you are walking, standing, or sitting—even as you lie down to sleep, or open your eyes on waking—",
      "都清清楚楚地知道身體現在的狀態。": "clearly knowing the body’s present state.",
      "身念處也可以「觀呼吸」。不需要刻意控制，只要單純地看著。": "We can also observe the breath. There is no need to force it; simply watch.",
      "吸氣長時，心裡知道「我現在吸氣長」；呼氣短時，知道「我現在呼氣短」。": "When an in-breath is long, know, “This in-breath is long.” When an out-breath is short, know, “This out-breath is short.”",
      "當我們的心透過呼吸與日常覺知穩定下來，就像手電筒終於拿穩了。": "As breathing and everyday awareness steady the mind, it is as though we can finally hold our flashlight still.",
      "這時，手電筒的光，將照向大腦最深處的四個終極幻覺。": "Now its light can reach the four deepest illusions in the mind.",
      "《顛倒經》裡面說到，眾生因為缺乏覺察，心被混亂、想法被扭曲，總是在生活中產生四種顛倒：以無常為常、以苦為樂、以無我為我，": "The Discourse on Perversions describes how, without awareness, living beings become confused and their perceptions distorted. Again and again, they mistake the impermanent for permanent, suffering for happiness, and not-self for self,",
      "以及「以不淨為淨」。": "and the impure for pure.",
      "什麼是「以不淨為淨」的顛倒呢？": "What does it mean to mistake the impure for pure?",
      "就像這隻愛漂亮的小貓，天天看著鏡子裡自己蓬鬆柔軟、完美無瑕的毛髮，打從心底覺得：「我的身體是多麼清淨、多麼完美、多麼永恆！」": "Look at this kitten, who loves to look handsome. Every day he admires his soft, fluffy, flawless fur in the mirror and thinks, “My body is so pure, so perfect, so everlasting!”",
      "我們總以為眼前的肉體是一個完整、純潔的個體。但大腦的這層粉紅濾鏡，卻讓我們遺忘了身體本質上，只是由各種不淨的元素，": "We imagine the body before us to be one complete, pure being. But this rosy filter makes us forget that the body is really a container temporarily assembled",
      "暫時組合而成的容器。": "from many impure components.",
      "為了打破這層扭曲的幻覺，佛陀在「身念處」的下一階段，留給了我們一把微觀的解剖刀。": "To break through this distorted illusion, the Buddha gives us a tool for looking closely in the next stage of mindfulness of the body.",
      "接下來，我們要跟著小貓，一起拆解這個精緻的容器，看清身體背後的真相。": "Let us follow the kitten as he takes this delicate container apart and sees what the body is made of.",
      "我們的大腦常有一種錯覺，以為這個身體是恆常不變、完美無瑕的。": "Our brains often give us the impression that this body is unchanging and flawless.",
      "但如果我們透過覺察的魔鏡，就會看到一個由大自然零件組成的奇妙世界。從頭到腳，我們有著保暖的毛髮與皮膚、有著支撐身體的骨頭與肌肉；": "Through the mirror of awareness, however, we discover a remarkable world of parts borrowed from nature. From head to toe, hair and skin keep us warm, while bones and muscles support us.",
      "在我們看不見的體內，還有心、肝、脾、肺、腎這些辛勤工作的內臟器官。甚至連我們的眼淚、汗水、唾液與血液，": "Hidden inside, the heart, liver, spleen, lungs, and kidneys work hard. Even our tears, sweat, saliva, and blood",
      "都是這個身體不可或缺的流動零件。": "are essential flowing parts of this body.",
      "佛陀教導我們，這些看似複雜的零件，其實只是四大元素的暫時組合：堅硬的骨骼與指甲屬於「地」；流動的血液與水分屬於「水」；": "The Buddha teaches that these seemingly complicated parts are a temporary combination of four elements. Hard bones and nails belong to “earth”; flowing blood and moisture belong to “water.”",
      "維持運作的體溫屬於「火」，而我們的一呼一吸，則是穿梭其中的「風」。": "The warmth that keeps the body running belongs to “fire,” while each breath is the “air” moving through it.",
      "身體會流汗、會生病、也有一天會變老。當小貓看清了這點，他反而放鬆地笑了。因為他明白，不需要再為外表的完美而焦慮，這個身體，": "The body sweats, falls ill, and will one day grow old. Seeing this, the kitten smiles and relaxes. He realizes he no longer needs to worry about looking perfect. This body",
      "只是大自然暫時借給他的一件奇妙外衣。": "is simply a wonderful coat that nature has lent him for a while.",
      "我們總以為完美的狀態能永恆。但你看這顆蘋果從紅潤飽滿，到青紫發脹；隨後破裂腐壞流汁。接著被蟲鳥啃食分散，直到甜美褪去，": "We assume a perfect condition can last forever. But watch this apple: first red and plump, then bruised and swollen, then split, rotten, and leaking. Insects and birds eat it and scatter the pieces, until its sweetness is gone,",
      "只剩如白骨般的孤獨果核，最終化為灰土，徹底回歸大地。": "and only a lonely core, like bare bones, remains. Finally it becomes dust and returns completely to the earth.",
      "佛陀要我們去凝視這個過程，並非要我們厭惡世界，而是要在心裡自比：只要是肉身，最終都會遵循這份大自然的規律，走向消散。": "The Buddha asks us to look at this process, not to hate the world, but to reflect: every physical body follows this law of nature and eventually falls apart.",
      "當我們真正看清這個真相，我們就放下了對外表完美的盲目貪戀，也釋放了對衰老與死亡的恐懼。": "When we truly see this, we let go of our blind attachment to a perfect appearance, and release our fear of aging and death.",
      "只要將心安住在這個會呼吸、由四大暫時組合的身體上。你就找回了生命中，那座最穩固、最能讓你回到當下的錨。這，就是身念處。": "Let the mind rest with this breathing body, temporarily composed of the four elements. You have found the steady anchor that brings you back to the present. This is mindfulness of the body.",
      "你看左邊的小貓，正沉浸在「樂顛倒」的粉紅濾鏡裡。他緊緊抱著裝滿美食與讚美的彩虹泡泡，誤把短暫的感官享受，當成了永恆的快樂。": "On the left, the kitten is caught in the rosy filter of the distortion about happiness. He hugs a rainbow bubble filled with delicious food and praise, mistaking brief sensory pleasure for lasting happiness.",
      "卻不知道，泡泡的本質註定幻滅。": "He does not yet see that the bubble is bound to burst.",
      "啪！條件一變，畫面中間的泡泡瞬間破裂，化為冰冷的雨雲淋得他渾身濕透。": "Pop! Conditions change. In the middle picture, the bubble bursts into a cold rain cloud that leaves him soaking wet.",
      "受念處的關鍵就在於「觀受是苦」。勇敢看清快樂的無常與變異，我們才能在感受的巨浪中，踩下明覺的煞車。": "The key to mindfulness of feelings is to see feelings as suffering. By bravely seeing how happiness changes and passes, we can apply the brake of clear awareness amid the waves of feeling.",
      "看透真相後，右邊的小貓不再瘋狂追逐泡泡。他放鬆地坐下，心自帶防護罩。外在風雨依舊，但他如實知苦、斷除貪愛，": "Having seen the truth, the kitten on the right no longer chases bubbles desperately. He sits down and relaxes, with a shelter within his own heart. The wind and rain continue outside, but he understands suffering as it is and cuts off craving,",
      "證得了四聖諦的「離苦解脫」，找回心靈真正的自由。": "realizing the Four Noble Truths’ freedom from suffering and finding true freedom of heart.",
      "經文說：「覺樂覺時，便知覺樂覺。」在日常生活中，這該怎麼做呢？": "The parallel Pāli text says: “It’s when a mendicant who feels a pleasant feeling knows: ‘I feel a pleasant feeling.’” How can we practice this in daily life?",
      "看看左圖，當最愛的頂級罐頭一出現，小貓雙眼冒愛心，樂受生起，立刻被欲望的鎖鏈牢牢套住。": "On the left, the kitten’s favorite premium canned food appears. Hearts light up in his eyes, a pleasant feeling arises, and the chain of desire immediately catches him.",
      "這時，大腦的自動導航會催促你進入「放逸」，甚至生起「貪心」。": "At that moment, the brain’s autopilot urges us toward heedlessness, and greed may arise.",
      "但在關鍵的零點幾秒，受念處教我們像右圖拉下「便知」的手煞車。心裡平靜地說聲：「快樂的感受生起了。」": "But in that crucial fraction of a second, mindfulness of feelings teaches us to pull the “Know It” handbrake, as on the right. Quietly note, “A pleasant feeling has arisen.”",
      "啪！時間暫停，鎖鏈碎裂。你依然能欣賞這個罐頭，但你，已經不再是它的奴隸。": "Click! Time seems to pause and the chains break. You can still appreciate the food, but you are no longer its servant.",
      "經文接著說：「覺苦覺時，便知覺苦覺。」那遇到痛苦時，我們又該怎麼踩煞車呢？": "The Pāli text goes on: “When they feel a painful feeling, they know: ‘I feel a painful feeling.’” How do we apply the brake when pain arrives?",
      "看看左邊，當暴雨和閃電突然劈下來，小貓被淋得渾身濕透，心被「苦受」的鎖鏈死死套牢。": "On the left, rain and lightning suddenly strike. The kitten is soaked through, his heart caught tightly in the chain of painful feeling.",
      "這時，大腦本能地想抱怨，憤怒與怨恨的「瞋心」正蠢蠢欲動。": "The brain instinctively wants to complain. Anger and resentment are ready to flare up.",
      "但在抓狂爆發前，小貓敏捷地在右邊拉下「便知」的手煞車。心裡平靜地說聲：「痛苦的感受生起了。」": "Before he bursts out, the kitten quickly pulls the “Know It” handbrake on the right. Quietly note, “A painful feeling has arisen.”",
      "啪！時間暫停，瞋心的鎖鏈瞬間碎裂。外面的大雨雖然還在下，但你的內心，已經放晴了。": "Click! Time seems to pause and the chain of anger breaks. It is still pouring outside, but the sky within has cleared.",
      "學會了在苦樂中踩煞車，佛陀接著帶我們把鏡頭拉近，看清感受更微細的「三種基因對比」。": "Once we have learned to brake amid pleasure and pain, the Buddha brings the lens closer, helping us distinguish three finer comparisons within feelings.",
      "首先，去分辨這份感受是來自肉體，還是心靈？（身與心）": "First, does this feeling come from the body or the mind?",
      "是因為感官物慾得到滿足的世俗享樂，還是遠離物慾、內心沉靜的精神法喜？": "Is it worldly pleasure from satisfying the senses, or the joy of a quiet heart that has turned away from material desires?",
      "還有，這份快樂背後，是帶著「好想抓緊」的焦慮欲望，還是不求回報的全然自在？（欲與無欲）": "And does this happiness carry the anxious desire to hold on, or the ease of wanting nothing in return? Is it with desire, or without it?",
      "不論感受怎麼變化，小貓都在圖鑑上蓋上「便知」的印章。看清它、分類它，它就只是大腦的一顆零件，再也無法綁架你。": "Whatever changes, the kitten stamps “Know It” in his field guide. See it and recognize its kind: it becomes simply a part of the mind’s workings, no longer able to take you hostage.",
      "當這把覺察的透視鏡越來越清晰，你不僅能向內看透自己內心情緒的風浪，當外在環境變化，或是看見身邊的人在生氣、焦慮時，": "As this lens of awareness grows clearer, you can look within at your own waves of emotion. When circumstances change, or you see someone nearby feeling angry or anxious,",
      "你也能穿透表象，看見他們背後的感受浪潮。": "you can also look beyond appearances and recognize the waves of feeling behind them.",
      "面對如此龐雜的感受運作，佛陀在經文最後叮嚀我們要「少少觀」。修行的覺察力無法一步登天。": "Faced with these many kinds of feeling, the Buddha reminds us to observe little by little. Awareness does not become complete in a single leap.",
      "我們必須從微小的局部開始，漸次地、深入地去剖析每一個生起的感受。": "We begin with small details, gradually looking more closely into each feeling that arises.",
      "當你能夠這樣微密且持續地觀察，你便不再捲入盲目的情緒衝突，而是帶著清明與慈悲，立念在覺。": "With this gentle, continuous observation, we are no longer swept into blind emotional conflict. With clarity and compassion, we establish mindfulness of feelings.",
      "這就是佛陀所說的：「有知有見，有明有達。」透過一點一滴如實的覺察，你終於擁有了看穿一切感受幻術的終極智慧。": "The text describes knowing and seeing clearly, with understanding. Through awareness developed little by little, you gain the wisdom to see through the tricks that feelings play.",
      "來到四念處的第三站：「心念處」。首先，我們要成為客觀的氣象觀測員。": "Now we reach the third stop: mindfulness of the mind. First, become an impartial observer of its weather.",
      "如經文所說，當心裡生起貪愛或憤怒時，如實記錄：現在是有欲心、有恚心；當煩惱消散，也如實記錄：「現在是無欲心、無恚心」。": "As the text teaches, when greed or anger arises, record it honestly: a mind with greed, a mind with hate. When those troubles fade, record that honestly too: “Now the mind is without greed, without hate.”",
      "當你記錄久了，你會好奇：這些散亂的心、專注的心，到底從何而來？": "After observing for a while, you may wonder: where do these scattered and focused states of mind come from?",
      "我們的心，就像一隻在森林裡遊蕩的猿猴。他不停地攀捉樹枝，「放一取一」，從來沒有一刻停歇。猿猴抓的樹枝，就是外在的「因緣境界」。": "The mind is like a monkey wandering through a forest. He keeps grabbing branches, letting one go and taking another, without a moment’s rest. The branches he grasps are the conditions and experiences around him.",
      "當心抓住了討厭的境界，「瞋心」就生起了；當心抓住了喜歡的境界，「貪欲」就生起了。當因緣過去、心放開了手，這些煩惱與渴望，": "When the mind grasps something it dislikes, anger arises. When it grasps something it likes, desire arises. As conditions pass and the mind lets go, those troubles and longings",
      "也就跟著滅去了。": "also pass away.",
      "我們的心，就是這樣跟著各種因緣條件，不斷地生起、滅去、再生起。": "In this way, the mind keeps arising, ceasing, and arising again as conditions change.",
      "看懂了這隻因緣猿猴，我們就能打破大腦的「常顛倒」。我們總以為心是一個固定不變的實體。但其實，根本沒有一個固定的心，": "Understanding this monkey of conditions helps us break through the distortion about permanence. We assume the mind is a fixed thing. In fact, there is no fixed mind,",
      "只有無數個跟著境界快速生滅的「狀態」。": "only countless states rapidly arising and passing in dependence on experience.",
      "「觀心無常」，就是看見心的因緣生滅。因緣還在繼續，但看透真相的你，已經不再隨之起舞。這，就是心念處的自由。": "To see the mind as impermanent is to see its conditioned arising and ceasing. Conditions continue to change, but once you see what is happening, you no longer have to dance along. This is the freedom of mindfulness of the mind.",
      "來到四念處的最後一站：「法念處」。": "Now we come to the final stop: mindfulness of principles.",
      "此時，小貓的覺察力已經非常敏銳，他準備走向內心真正的清淨與解脫。": "The kitten’s awareness is now very keen. He is ready to move toward genuine purity and freedom within.",
      "然而在路上，擋在他面前的，是心智迷宮裡的五個終極反派，佛陀稱之為「五蓋」，它們像厚厚的蓋子一樣，遮蔽了我們的智慧之光。": "Along the way, however, five great villains in the mind’s maze block his path. The Buddha calls them the five hindrances: like thick lids, they hide the light of wisdom.",
      "黏著不放的「貪欲」、火爆的「瞋恚」、讓人昏沉想睡的「惛沉睡眠」、讓心浮躁不安的「掉舉追悔」，": "There is sticky sensual desire, fiery ill will, dullness and drowsiness that make us sleepy, and restlessness and remorse that leave the mind unsettled,",
      "以及在十字路口猶豫不決、懷疑修行的「疑」。": "as well as doubt, hesitating at the crossroads and questioning the practice.",
      "這五隻小怪獸，無時無刻不在阻礙我們回到當下。": "These five little monsters are always getting in the way of our return to the present.",
      "面對這五個反派，佛陀教導我們不需要用憤怒去對抗。": "The Buddha teaches us that we do not have to fight these five villains with anger.",
      "當貪欲或懷疑生起時，小貓平靜地看著它：「喔，反派小怪獸出現了。」當它們消失時，也如實覺察：「喔，反派離開了。」": "When desire or doubt arises, the kitten calmly notices, “Oh, a little villain has appeared.” When they disappear, he notices that truthfully too: “Oh, the villain has gone.”",
      "同時，小貓點亮了內心的終極解藥「七覺支」。": "At the same time, the kitten lights up the seven awakening factors, the remedies within his own heart.",
      "保持穩固的「念」、仔細辨別的「擇法」、永不放棄的「精進」、內心湧現的「喜悅」、身心輕安的「息」、安穩不動的「定」、平等的「捨」。": "There is steady mindfulness, careful investigation of principles, energy that does not give up, rapture arising within, tranquility of body and mind, stable immersion, and even-minded equanimity.",
      "當這七種覺醒的光明道具亮起，心靈進入了初禪到四禪的極致清淨。五隻小怪獸發現自己被徹底看穿，便在光芒中，漸漸化為無害的煙霧而消散。": "As these seven bright tools of awakening shine, the mind enters the profound purity of the first through fourth absorptions. Seen through completely, the five little monsters gradually dissolve into harmless wisps of smoke.",
      "這時候，小貓迎來了生命中更深一層的洞察。": "Now the kitten comes to a deeper insight into life.",
      "看著左邊的畫面，當心盲目抓住討厭的刺藤時，痛苦與怒氣就因緣而生；": "Look on the left: when the mind blindly clutches a thorny vine it dislikes, pain and anger arise through conditions.",
      "再看看右邊，當心選擇放開手、安住在清淨的蓮花上時，怒氣就因緣而滅。": "Then look on the right: when the mind lets go and rests on a pure lotus, anger ceases through conditions.",
      "不管是煩惱還是清淨，都只是跟著條件因緣，在不停地生起、滅去……": "Whether trouble or purity, these states keep arising and ceasing as conditions change…",
      "那大腦一直以來以為煩惱或清淨的那個「我」，到底在哪裡？": "Then where is that “self” the mind has always imagined to be troubled or pure?",
      "我們總是執著地認為「這是我的痛苦、我的性格、我的身體」，這就是最後的大魔王：「我顛倒」。": "We cling to thoughts such as “my pain, my personality, my body.” This is the last great villain: the distortion about self.",
      "在法念處的世界裡，佛法帶我們看清真相：如實正觀世間集者，則不生世間無見；如實正觀世間滅，則不生世間有見。": "In mindfulness of principles, the teaching helps us see clearly: when the world’s arising is rightly understood, the view that it does not exist does not arise; when the world’s ceasing is rightly understood, the view that it exists does not arise.",
      "心智的運作，只是一場由因緣共同編織出來的舞台劇。根本沒有一個固定不變的「我」在控制一切！": "The workings of the mind are like a play woven together by conditions. There is no fixed, unchanging “self” directing everything!",
      "領悟到「觀法無我」，這個「我執」也被徹底看破了。": "Seeing principles as not-self, we also see through this attachment to self.",
      "聽完「身、受、心、法」四個章節，你可能會覺得：修行是不是一件很累、一輩子都要神經緊繃的事？": "After hearing about body, feelings, mind, and principles, you may wonder: is practice exhausting? Must we stay tense and watchful for our whole lives?",
      "佛陀用牧牛比喻：春天穀物未收成前，牧牛人必須時刻警戒，用「覺察的杖」阻擋狂亂的心衝入誘惑的稻田，避免不善的心念踐踏我們的生活。": "The Buddha offers the image of a cowherd. In spring, before the crops are harvested, he must stay alert. With the staff of awareness, he keeps the unruly mind from rushing into tempting fields, so unskillful thoughts do not trample our lives.",
      "修行初期，需要這份警覺與守護。": "In the early stages of practice, we need this watchfulness and care.",
      "但是，這種緊繃防範並不是修行的終點。": "But this tense guarding is not the end of the path.",
      "到了秋天，當所有的穀物都收成完畢了，田地裡一片乾淨，再也沒有什麼會被踐踏破壞。這時，牧牛人放下那根曾經緊握的棍子，": "In autumn, once all the crops are gathered, the fields are clear. There is nothing left for the cattle to trample. The cowherd can put down the staff he once held so tightly,",
      "放心地讓平靜的牛群待在廣闊的田野中，自己在樹下乘涼、悠閒地躺著。": "let the peaceful cattle stay in the broad fields, and lie at ease in the shade of a tree.",
      "這，就是四念處修持圓滿的狀態。當你透過一次次的覺察，斷除了貪瞋癡的惡法，你的心田已經回歸最初的乾淨。": "This is the fulfillment of the four kinds of mindfulness meditation. Through awareness again and again, you have given up the unskillful qualities of greed, hate, and delusion. The field of the heart is clean once more.",
      "這時，你不再需要刻意對抗、不再需要用力控制。你的心將變得像這片收成後的田野一樣，無比開闊、放鬆且放下。": "You no longer need to struggle or control everything. The mind becomes like a field after harvest: open, relaxed, and letting go.",
      "你只是安住在當下，靜靜地享受那份真正的涅槃與自由。": "You simply rest in the present, quietly enjoying that true extinguishment and freedom.",
      "本繪本所呈現的內容，係以《中阿含經》〈念處經〉為主，參照《中阿含經》〈念經〉、《雜阿含經》、《增壹阿含經》及《增支部》〈顛倒經〉所製作。": "This picture book is based mainly on the Madhyama Āgama Discourse on Mindfulness, with reference to its Discourse on Thought, the Saṃyukta and Ekottarika Āgamas, and the Numbered Discourse on Perversions.",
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
      "淨顛倒": "The Distortion About Purity",
      "觀身不淨": "See the Body as Impure",
      "觀受是苦": "Seeing Feelings as Suffering",
      "觀心無常": "Seeing the Mind as Impermanent",
      "觀法無我": "Seeing Principles as Not-Self",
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
      "心念處觀測站": "A Mind-Observation Station",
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
      "研究引子": "Research and Mind-Wandering",
      "想快轉的爸爸": "A Father Who Wants to Fast-Forward",
      "想倒退的爸爸": "A Father Who Wants to Rewind",
      "人在餐桌，心不在": "At the Table, but Elsewhere in Mind",
      "回到當下": "Returning to the Present",
      "身念處：日常姿勢": "The Body: Everyday Postures",
      "身念處：呼吸": "The Body: Breathing",
      "四顛倒總覽": "The Four Distortions",
      "觀身不淨：四界": "The Body: The Four Elements",
      "觀身不淨：變壞譬喻": "The Body: A Metaphor for Decay",
      "便知樂受": "Knowing a Pleasant Feeling",
      "便知苦受": "Knowing a Painful Feeling",
      "感受圖鑑": "A Field Guide to Feelings",
      "內外觀受": "Observing Feelings Within and Without",
      "法念處：辨認五蓋": "Principles: Recognizing the Five Hindrances",
      "法念處：七覺支": "Principles: The Seven Awakening Factors",
      "放下刺藤": "Letting Go of the Thorny Vine",
      "牧牛守田": "The Cowherd Guards the Crops",
      "收成後安住": "Resting After the Harvest",
      "四念處總結": "The Four Mindfulness Practices: A Summary",
      "走神與幸福感的研究": "A kitten explores research about mind-wandering and happiness.",
      "爸爸被孩子圍住，想快轉到孩子長大": "A father cat wishes to fast-forward while caring for his children.",
      "車站送別，想回到孩子小時候": "A father cat wishes he could rewind time after his children grow up.",
      "全家看手機，透明貓影飄在頭上": "A family sits together at a table while their attention stays on their phones.",
      "全家專注共餐": "The kitten returns his attention to the present moment.",
      "五格行住坐臥與醒來": "The kitten walks, stands, sits, lies down to sleep, and wakes in the morning.",
      "吸氣與呼氣雙格": "The kitten observes breathing in and breathing out.",
      "森林中淨常樂我四個幻象": "The kitten shines a light on the four distortions in a gentle forest.",
      "鏡中理想化的白貓與玫瑰": "The kitten admires his reflection and examines the distortion about purity.",
      "鏡中骨架、液體、溫暖與氣流": "The kitten sees the body as a temporary combination of earth, water, fire, and air.",
      "蘋果從紅潤到腐敗、分解、回歸大地": "Six panels show an apple ripening, swelling, rotting, being eaten, becoming a core, and returning to dust.",
      "三格由追逐樂到看見苦，再到離苦": "Three panels show a bubble of pleasure, its bursting into rain, and freedom from chasing it.",
      "罐頭牽動喜愛，按下便知，鎖鏈斷開": "Two panels show the kitten caught by pleasant feeling and applying the handbrake of knowing.",
      "暴雨中的苦受，按下便知": "Two panels show the kitten caught by painful feeling and applying the handbrake of knowing.",
      "身心、食無食、欲無欲三組對照": "A field guide compares feelings of body and mind, worldly and unworldly feelings, and feelings with and without desire.",
      "小貓手持向內、向外兩面鏡": "The kitten observes waves of feeling within himself and in others.",
      "小貓觀測晴雨風暴": "The kitten records changing states of mind at an observation station.",
      "左猴抓刺藤生怒，右猴抓水果歡喜": "A monkey grasps and releases branches, illustrating the conditioned changes of mind.",
      "五隻怪物圍繞小貓": "Five little monsters represent sensual desire, ill will, dullness, restlessness and remorse, and doubt.",
      "七色覺支光芒與護罩": "Seven luminous tools represent the seven awakening factors.",
      "左猴抓藤，右猴放手站上蓮花": "Two panels contrast grasping a thorny vine with letting go and resting on a lotus.",
      "小貓移開面具，露出內部星空": "The kitten sees a play of conditions without a fixed self directing it.",
      "稻田尚未收成，牧牛者阻止牛衝入": "A watchful cowherd keeps cattle from trampling unharvested crops.",
      "收割後牛群安穩，小貓樹下休息": "After the harvest, the cowherd rests while the cattle remain peacefully in an open field.",
      "沿用牧牛安穩圖，加深色遮罩與四行總結": "The peaceful cowherd illustration supports a four-part summary.",
      "觀身：觀呼吸・觀行住坐臥・四界分別觀・不淨觀・死屍觀 → 破「淨」顛倒（觀身不淨）": "Body: breathing; walking, standing, sitting and lying down; the four elements; impurity; and a corpse’s decay → see through the distortion about purity (the body is impure).",
      "觀受：釐清三受・分辨身心、食與無食、欲與無欲。 → 破「樂」顛倒（觀受是苦）": "Feelings: recognize the three feelings; distinguish body and mind, worldly and unworldly, and desire and no desire → see through the distortion about happiness (feelings are suffering).",
      "觀心：覺察心境天氣（有無貪瞋癡）・洞見因緣生滅 → 破「常」顛倒（觀心無常）": "Mind: observe its changing weather, with and without greed, hate, and delusion; see conditioned arising and ceasing → see through the distortion about permanence (the mind is impermanent).",
      "觀法：點亮七覺支的光明道具・徹底擊碎我執。 → 破「我」顛倒（觀法無我）": "Principles: light up the seven awakening factors and see through attachment to self → see through the distortion about self (principles are not-self).",
      "哈佛大學有一項著名的研究指出：「分心的心，是不快樂的心。」": "A well-known Harvard University study found that “a wandering mind is an unhappy mind.”",
      "我們常常以為，要得到快樂就必須去做快樂的事，例如娛樂或休息，或者避開不喜歡的事，例如工作或做家事。": "We often think happiness means doing enjoyable things, such as having fun or resting, and avoiding things we dislike, such as work or housework.",
      "但數據告訴我們，即使你在做一份無聊的工作，只要你專注在當下，你的快樂度也會高於你坐在辦公桌前、心神漂移去想著放假計畫。": "Yet the data suggest that even during a boring task, staying with the present can make us happier than sitting at a desk while our mind drifts off to holiday plans.",
      "簡言之，「正念」與活在當下，是提升日常幸福感最有效且成本最低的方式。": "In short, mindfulness and living in the present are among the most effective, least costly ways to bring more happiness into daily life.",
      "現代生活太忙碌，我們的大腦為了自救，發展出了兩種逃避當下的模式。": "Modern life is so busy that our brains have developed two ways to escape the present in an effort to cope.",
      "第一種是「時光機模式」，讓我們的心思飛到過去和未來。": "The first is “time-machine mode”: our thoughts fly into the past or the future.",
      "例如當小孩吵鬧時，我們覺得好累，心裡只想著「趕快長大吧」，大腦就像按下了快轉鍵，藉由幻想未來，來逃避現在的辛苦。": "When the children are noisy, for example, we feel exhausted and think, “Please grow up soon!” It is as though the brain presses fast-forward, imagining the future to escape the strain of the present.",
      "可是，當孩子真的長大成人了，我們又開始後悔，想按下倒轉鍵，懊惱自己過去沒有好好專注在孩子成長的當下。": "But once the children really have grown up, we regret it and want to press rewind, wishing we had paid more attention while they were growing.",
      "在佛法中，這種思緒永遠在過去和未來遊蕩、焦躁不安的狀態，類似五蓋中的掉悔，也就是五種障礙中的「掉舉不安與懊悔」。": "In Buddhist teaching, this restless wandering between past and future resembles restlessness and remorse, one of the five hindrances.",
      "這是一種「放逸」，心念散亂，沒有安住在當下的分心狀態。": "This is a kind of heedlessness: a distracted, scattered mind that has not settled in the present.",
      "第二種是「自動導航模式」。就像家人親友難得聚餐，大家卻低著頭，雙眼無神地滑著手機，看著無意義的社群資訊與短影音。": "The second is “autopilot mode.” Family and friends finally gather for a meal, yet everyone looks down at a phone, listlessly scrolling through empty social-media updates and short videos.",
      "身體坐在餐桌前，心卻完全放空。這種逃避現實的大腦省電模式，類似五蓋，也就是五種障礙之中的「惛沉障礙」。": "Our bodies sit at the table, but our minds have switched off. This energy-saving escape from reality resembles the hindrance of dullness and drowsiness.",
      "這也是一種「放逸」，心念散亂，沒有安住在當下的分心狀態。": "This, too, is heedlessness: a distracted, scattered mind that has not settled in the present.",
      "不論是焦躁地想按遙控器快轉倒轉，還是麻木地滑手機自動導航，這在佛經中都稱為「放逸」。該如何改善呢？": "Whether we impatiently press fast-forward or rewind, or numbly scroll on autopilot, the discourses call this heedlessness. How can we change it?",
      "「四念處」可以讓我們擁有正念，「不放逸」地覺知此時此刻。": "The four kinds of mindfulness meditation help us be mindful, aware of this very moment without heedlessness.",
      "這，就是身念處的開始。「找回遺失已久的錨，第一步：身念處。」": "This is where mindfulness of the body begins: “Find your long-lost anchor. Step one: the body.”",
      "身念處的修行在日常生活中。走路時知道在走路；站著、坐著、甚至晚上躺下睡覺、早晨清醒睜開眼睛的那一刻，": "Mindfulness of the body belongs in daily life. Know when you are walking, standing, or sitting—even as you lie down to sleep, or open your eyes on waking—",
      "都清清楚楚地知道身體現在的狀態。": "clearly knowing the body’s present state.",
      "身念處也可以「觀呼吸」。不需要刻意控制，只要單純地看著。": "We can also observe the breath. There is no need to force it; simply watch.",
      "吸氣長時，心裡知道「我現在吸氣長」；呼氣短時，知道「我現在呼氣短」。": "When an in-breath is long, know, “This in-breath is long.” When an out-breath is short, know, “This out-breath is short.”",
      "當我們的心透過呼吸與日常覺知穩定下來，就像手電筒終於拿穩了。": "As breathing and everyday awareness steady the mind, it is as though we can finally hold our flashlight still.",
      "這時，手電筒的光，將照向大腦最深處的四個終極幻覺。": "Now its light can reach the four deepest illusions in the mind.",
      "《顛倒經》裡面說到，眾生因為缺乏覺察，心被混亂、想法被扭曲，總是在生活中產生四種顛倒：以無常為常、以苦為樂、以無我為我，": "The Discourse on Perversions describes how, without awareness, living beings become confused and their perceptions distorted. Again and again, they mistake the impermanent for permanent, suffering for happiness, and not-self for self,",
      "以及「以不淨為淨」。": "and the impure for pure.",
      "什麼是「以不淨為淨」的顛倒呢？": "What does it mean to mistake the impure for pure?",
      "就像這隻愛漂亮的小貓，天天看著鏡子裡自己蓬鬆柔軟、完美無瑕的毛髮，打從心底覺得：「我的身體是多麼清淨、多麼完美、多麼永恆！」": "Look at this kitten, who loves to look handsome. Every day he admires his soft, fluffy, flawless fur in the mirror and thinks, “My body is so pure, so perfect, so everlasting!”",
      "我們總以為眼前的肉體是一個完整、純潔的個體。但大腦的這層粉紅濾鏡，卻讓我們遺忘了身體本質上，只是由各種不淨的元素，": "We imagine the body before us to be one complete, pure being. But this rosy filter makes us forget that the body is really a container temporarily assembled",
      "暫時組合而成的容器。": "from many impure components.",
      "為了打破這層扭曲的幻覺，佛陀在「身念處」的下一階段，留給了我們一把微觀的解剖刀。": "To break through this distorted illusion, the Buddha gives us a tool for looking closely in the next stage of mindfulness of the body.",
      "接下來，我們要跟著小貓，一起拆解這個精緻的容器，看清身體背後的真相。": "Let us follow the kitten as he takes this delicate container apart and sees what the body is made of.",
      "我們的大腦常有一種錯覺，以為這個身體是恆常不變、完美無瑕的。": "Our brains often give us the impression that this body is unchanging and flawless.",
      "但如果我們透過覺察的魔鏡，就會看到一個由大自然零件組成的奇妙世界。從頭到腳，我們有著保暖的毛髮與皮膚、有著支撐身體的骨頭與肌肉；": "Through the mirror of awareness, however, we discover a remarkable world of parts borrowed from nature. From head to toe, hair and skin keep us warm, while bones and muscles support us.",
      "在我們看不見的體內，還有心、肝、脾、肺、腎這些辛勤工作的內臟器官。甚至連我們的眼淚、汗水、唾液與血液，": "Hidden inside, the heart, liver, spleen, lungs, and kidneys work hard. Even our tears, sweat, saliva, and blood",
      "都是這個身體不可或缺的流動零件。": "are essential flowing parts of this body.",
      "佛陀教導我們，這些看似複雜的零件，其實只是四大元素的暫時組合：堅硬的骨骼與指甲屬於「地」；流動的血液與水分屬於「水」；": "The Buddha teaches that these seemingly complicated parts are a temporary combination of four elements. Hard bones and nails belong to “earth”; flowing blood and moisture belong to “water.”",
      "維持運作的體溫屬於「火」，而我們的一呼一吸，則是穿梭其中的「風」。": "The warmth that keeps the body running belongs to “fire,” while each breath is the “air” moving through it.",
      "身體會流汗、會生病、也有一天會變老。當小貓看清了這點，他反而放鬆地笑了。因為他明白，不需要再為外表的完美而焦慮，這個身體，": "The body sweats, falls ill, and will one day grow old. Seeing this, the kitten smiles and relaxes. He realizes he no longer needs to worry about looking perfect. This body",
      "只是大自然暫時借給他的一件奇妙外衣。": "is simply a wonderful coat that nature has lent him for a while.",
      "我們總以為完美的狀態能永恆。但你看這顆蘋果從紅潤飽滿，到青紫發脹；隨後破裂腐壞流汁。接著被蟲鳥啃食分散，直到甜美褪去，": "We assume a perfect condition can last forever. But watch this apple: first red and plump, then bruised and swollen, then split, rotten, and leaking. Insects and birds eat it and scatter the pieces, until its sweetness is gone,",
      "只剩如白骨般的孤獨果核，最終化為灰土，徹底回歸大地。": "and only a lonely core, like bare bones, remains. Finally it becomes dust and returns completely to the earth.",
      "佛陀要我們去凝視這個過程，並非要我們厭惡世界，而是要在心裡自比：只要是肉身，最終都會遵循這份大自然的規律，走向消散。": "The Buddha asks us to look at this process, not to hate the world, but to reflect: every physical body follows this law of nature and eventually falls apart.",
      "當我們真正看清這個真相，我們就放下了對外表完美的盲目貪戀，也釋放了對衰老與死亡的恐懼。": "When we truly see this, we let go of our blind attachment to a perfect appearance, and release our fear of aging and death.",
      "只要將心安住在這個會呼吸、由四大暫時組合的身體上。你就找回了生命中，那座最穩固、最能讓你回到當下的錨。這，就是身念處。": "Let the mind rest with this breathing body, temporarily composed of the four elements. You have found the steady anchor that brings you back to the present. This is mindfulness of the body.",
      "你看左邊的小貓，正沉浸在「樂顛倒」的粉紅濾鏡裡。他緊緊抱著裝滿美食與讚美的彩虹泡泡，誤把短暫的感官享受，當成了永恆的快樂。": "On the left, the kitten is caught in the rosy filter of the distortion about happiness. He hugs a rainbow bubble filled with delicious food and praise, mistaking brief sensory pleasure for lasting happiness.",
      "卻不知道，泡泡的本質註定幻滅。": "He does not yet see that the bubble is bound to burst.",
      "啪！條件一變，畫面中間的泡泡瞬間破裂，化為冰冷的雨雲淋得他渾身濕透。": "Pop! Conditions change. In the middle picture, the bubble bursts into a cold rain cloud that leaves him soaking wet.",
      "受念處的關鍵就在於「觀受是苦」。勇敢看清快樂的無常與變異，我們才能在感受的巨浪中，踩下明覺的煞車。": "The key to mindfulness of feelings is to see feelings as suffering. By bravely seeing how happiness changes and passes, we can apply the brake of clear awareness amid the waves of feeling.",
      "看透真相後，右邊的小貓不再瘋狂追逐泡泡。他放鬆地坐下，心自帶防護罩。外在風雨依舊，但他如實知苦、斷除貪愛，": "Having seen the truth, the kitten on the right no longer chases bubbles desperately. He sits down and relaxes, with a shelter within his own heart. The wind and rain continue outside, but he understands suffering as it is and cuts off craving,",
      "證得了四聖諦的「離苦解脫」，找回心靈真正的自由。": "realizing the Four Noble Truths’ freedom from suffering and finding true freedom of heart.",
      "經文說：「覺樂覺時，便知覺樂覺。」在日常生活中，這該怎麼做呢？": "The parallel Pāli text says: “It’s when a mendicant who feels a pleasant feeling knows: ‘I feel a pleasant feeling.’” How can we practice this in daily life?",
      "看看左圖，當最愛的頂級罐頭一出現，小貓雙眼冒愛心，樂受生起，立刻被欲望的鎖鏈牢牢套住。": "On the left, the kitten’s favorite premium canned food appears. Hearts light up in his eyes, a pleasant feeling arises, and the chain of desire immediately catches him.",
      "這時，大腦的自動導航會催促你進入「放逸」，甚至生起「貪心」。": "At that moment, the brain’s autopilot urges us toward heedlessness, and greed may arise.",
      "但在關鍵的零點幾秒，受念處教我們像右圖拉下「便知」的手煞車。心裡平靜地說聲：「快樂的感受生起了。」": "But in that crucial fraction of a second, mindfulness of feelings teaches us to pull the “Know It” handbrake, as on the right. Quietly note, “A pleasant feeling has arisen.”",
      "啪！時間暫停，鎖鏈碎裂。你依然能欣賞這個罐頭，但你，已經不再是它的奴隸。": "Click! Time seems to pause and the chains break. You can still appreciate the food, but you are no longer its servant.",
      "經文接著說：「覺苦覺時，便知覺苦覺。」那遇到痛苦時，我們又該怎麼踩煞車呢？": "The Pāli text goes on: “When they feel a painful feeling, they know: ‘I feel a painful feeling.’” How do we apply the brake when pain arrives?",
      "看看左邊，當暴雨和閃電突然劈下來，小貓被淋得渾身濕透，心被「苦受」的鎖鏈死死套牢。": "On the left, rain and lightning suddenly strike. The kitten is soaked through, his heart caught tightly in the chain of painful feeling.",
      "這時，大腦本能地想抱怨，憤怒與怨恨的「瞋心」正蠢蠢欲動。": "The brain instinctively wants to complain. Anger and resentment are ready to flare up.",
      "但在抓狂爆發前，小貓敏捷地在右邊拉下「便知」的手煞車。心裡平靜地說聲：「痛苦的感受生起了。」": "Before he bursts out, the kitten quickly pulls the “Know It” handbrake on the right. Quietly note, “A painful feeling has arisen.”",
      "啪！時間暫停，瞋心的鎖鏈瞬間碎裂。外面的大雨雖然還在下，但你的內心，已經放晴了。": "Click! Time seems to pause and the chain of anger breaks. It is still pouring outside, but the sky within has cleared.",
      "學會了在苦樂中踩煞車，佛陀接著帶我們把鏡頭拉近，看清感受更微細的「三種基因對比」。": "Once we have learned to brake amid pleasure and pain, the Buddha brings the lens closer, helping us distinguish three finer comparisons within feelings.",
      "首先，去分辨這份感受是來自肉體，還是心靈？（身與心）": "First, does this feeling come from the body or the mind?",
      "是因為感官物慾得到滿足的世俗享樂，還是遠離物慾、內心沉靜的精神法喜？": "Is it worldly pleasure from satisfying the senses, or the joy of a quiet heart that has turned away from material desires?",
      "還有，這份快樂背後，是帶著「好想抓緊」的焦慮欲望，還是不求回報的全然自在？（欲與無欲）": "And does this happiness carry the anxious desire to hold on, or the ease of wanting nothing in return? Is it with desire, or without it?",
      "不論感受怎麼變化，小貓都在圖鑑上蓋上「便知」的印章。看清它、分類它，它就只是大腦的一顆零件，再也無法綁架你。": "Whatever changes, the kitten stamps “Know It” in his field guide. See it and recognize its kind: it becomes simply a part of the mind’s workings, no longer able to take you hostage.",
      "當這把覺察的透視鏡越來越清晰，你不僅能向內看透自己內心情緒的風浪，當外在環境變化，或是看見身邊的人在生氣、焦慮時，": "As this lens of awareness grows clearer, you can look within at your own waves of emotion. When circumstances change, or you see someone nearby feeling angry or anxious,",
      "你也能穿透表象，看見他們背後的感受浪潮。": "you can also look beyond appearances and recognize the waves of feeling behind them.",
      "面對如此龐雜的感受運作，佛陀在經文最後叮嚀我們要「少少觀」。修行的覺察力無法一步登天。": "Faced with these many kinds of feeling, the Buddha reminds us to observe little by little. Awareness does not become complete in a single leap.",
      "我們必須從微小的局部開始，漸次地、深入地去剖析每一個生起的感受。": "We begin with small details, gradually looking more closely into each feeling that arises.",
      "當你能夠這樣微密且持續地觀察，你便不再捲入盲目的情緒衝突，而是帶著清明與慈悲，立念在覺。": "With this gentle, continuous observation, we are no longer swept into blind emotional conflict. With clarity and compassion, we establish mindfulness of feelings.",
      "這就是佛陀所說的：「有知有見，有明有達。」透過一點一滴如實的覺察，你終於擁有了看穿一切感受幻術的終極智慧。": "The text describes knowing and seeing clearly, with understanding. Through awareness developed little by little, you gain the wisdom to see through the tricks that feelings play.",
      "來到四念處的第三站：「心念處」。首先，我們要成為客觀的氣象觀測員。": "Now we reach the third stop: mindfulness of the mind. First, become an impartial observer of its weather.",
      "如經文所說，當心裡生起貪愛或憤怒時，如實記錄：現在是有欲心、有恚心；當煩惱消散，也如實記錄：「現在是無欲心、無恚心」。": "As the text teaches, when greed or anger arises, record it honestly: a mind with greed, a mind with hate. When those troubles fade, record that honestly too: “Now the mind is without greed, without hate.”",
      "當你記錄久了，你會好奇：這些散亂的心、專注的心，到底從何而來？": "After observing for a while, you may wonder: where do these scattered and focused states of mind come from?",
      "我們的心，就像一隻在森林裡遊蕩的猿猴。他不停地攀捉樹枝，「放一取一」，從來沒有一刻停歇。猿猴抓的樹枝，就是外在的「因緣境界」。": "The mind is like a monkey wandering through a forest. He keeps grabbing branches, letting one go and taking another, without a moment’s rest. The branches he grasps are the conditions and experiences around him.",
      "當心抓住了討厭的境界，「瞋心」就生起了；當心抓住了喜歡的境界，「貪欲」就生起了。當因緣過去、心放開了手，這些煩惱與渴望，": "When the mind grasps something it dislikes, anger arises. When it grasps something it likes, desire arises. As conditions pass and the mind lets go, those troubles and longings",
      "也就跟著滅去了。": "also pass away.",
      "我們的心，就是這樣跟著各種因緣條件，不斷地生起、滅去、再生起。": "In this way, the mind keeps arising, ceasing, and arising again as conditions change.",
      "看懂了這隻因緣猿猴，我們就能打破大腦的「常顛倒」。我們總以為心是一個固定不變的實體。但其實，根本沒有一個固定的心，": "Understanding this monkey of conditions helps us break through the distortion about permanence. We assume the mind is a fixed thing. In fact, there is no fixed mind,",
      "只有無數個跟著境界快速生滅的「狀態」。": "only countless states rapidly arising and passing in dependence on experience.",
      "「觀心無常」，就是看見心的因緣生滅。因緣還在繼續，但看透真相的你，已經不再隨之起舞。這，就是心念處的自由。": "To see the mind as impermanent is to see its conditioned arising and ceasing. Conditions continue to change, but once you see what is happening, you no longer have to dance along. This is the freedom of mindfulness of the mind.",
      "來到四念處的最後一站：「法念處」。": "Now we come to the final stop: mindfulness of principles.",
      "此時，小貓的覺察力已經非常敏銳，他準備走向內心真正的清淨與解脫。": "The kitten’s awareness is now very keen. He is ready to move toward genuine purity and freedom within.",
      "然而在路上，擋在他面前的，是心智迷宮裡的五個終極反派，佛陀稱之為「五蓋」，它們像厚厚的蓋子一樣，遮蔽了我們的智慧之光。": "Along the way, however, five great villains in the mind’s maze block his path. The Buddha calls them the five hindrances: like thick lids, they hide the light of wisdom.",
      "黏著不放的「貪欲」、火爆的「瞋恚」、讓人昏沉想睡的「惛沉睡眠」、讓心浮躁不安的「掉舉追悔」，": "There is sticky sensual desire, fiery ill will, dullness and drowsiness that make us sleepy, and restlessness and remorse that leave the mind unsettled,",
      "以及在十字路口猶豫不決、懷疑修行的「疑」。": "as well as doubt, hesitating at the crossroads and questioning the practice.",
      "這五隻小怪獸，無時無刻不在阻礙我們回到當下。": "These five little monsters are always getting in the way of our return to the present.",
      "面對這五個反派，佛陀教導我們不需要用憤怒去對抗。": "The Buddha teaches us that we do not have to fight these five villains with anger.",
      "當貪欲或懷疑生起時，小貓平靜地看著它：「喔，反派小怪獸出現了。」當它們消失時，也如實覺察：「喔，反派離開了。」": "When desire or doubt arises, the kitten calmly notices, “Oh, a little villain has appeared.” When they disappear, he notices that truthfully too: “Oh, the villain has gone.”",
      "同時，小貓點亮了內心的終極解藥「七覺支」。": "At the same time, the kitten lights up the seven awakening factors, the remedies within his own heart.",
      "保持穩固的「念」、仔細辨別的「擇法」、永不放棄的「精進」、內心湧現的「喜悅」、身心輕安的「息」、安穩不動的「定」、平等的「捨」。": "There is steady mindfulness, careful investigation of principles, energy that does not give up, rapture arising within, tranquility of body and mind, stable immersion, and even-minded equanimity.",
      "當這七種覺醒的光明道具亮起，心靈進入了初禪到四禪的極致清淨。五隻小怪獸發現自己被徹底看穿，便在光芒中，漸漸化為無害的煙霧而消散。": "As these seven bright tools of awakening shine, the mind enters the profound purity of the first through fourth absorptions. Seen through completely, the five little monsters gradually dissolve into harmless wisps of smoke.",
      "這時候，小貓迎來了生命中更深一層的洞察。": "Now the kitten comes to a deeper insight into life.",
      "看著左邊的畫面，當心盲目抓住討厭的刺藤時，痛苦與怒氣就因緣而生；": "Look on the left: when the mind blindly clutches a thorny vine it dislikes, pain and anger arise through conditions.",
      "再看看右邊，當心選擇放開手、安住在清淨的蓮花上時，怒氣就因緣而滅。": "Then look on the right: when the mind lets go and rests on a pure lotus, anger ceases through conditions.",
      "不管是煩惱還是清淨，都只是跟著條件因緣，在不停地生起、滅去……": "Whether trouble or purity, these states keep arising and ceasing as conditions change…",
      "那大腦一直以來以為煩惱或清淨的那個「我」，到底在哪裡？": "Then where is that “self” the mind has always imagined to be troubled or pure?",
      "我們總是執著地認為「這是我的痛苦、我的性格、我的身體」，這就是最後的大魔王：「我顛倒」。": "We cling to thoughts such as “my pain, my personality, my body.” This is the last great villain: the distortion about self.",
      "在法念處的世界裡，佛法帶我們看清真相：如實正觀世間集者，則不生世間無見；如實正觀世間滅，則不生世間有見。": "In mindfulness of principles, the teaching helps us see clearly: when the world’s arising is rightly understood, the view that it does not exist does not arise; when the world’s ceasing is rightly understood, the view that it exists does not arise.",
      "心智的運作，只是一場由因緣共同編織出來的舞台劇。根本沒有一個固定不變的「我」在控制一切！": "The workings of the mind are like a play woven together by conditions. There is no fixed, unchanging “self” directing everything!",
      "領悟到「觀法無我」，這個「我執」也被徹底看破了。": "Seeing principles as not-self, we also see through this attachment to self.",
      "聽完「身、受、心、法」四個章節，你可能會覺得：修行是不是一件很累、一輩子都要神經緊繃的事？": "After hearing about body, feelings, mind, and principles, you may wonder: is practice exhausting? Must we stay tense and watchful for our whole lives?",
      "佛陀用牧牛比喻：春天穀物未收成前，牧牛人必須時刻警戒，用「覺察的杖」阻擋狂亂的心衝入誘惑的稻田，避免不善的心念踐踏我們的生活。": "The Buddha offers the image of a cowherd. In spring, before the crops are harvested, he must stay alert. With the staff of awareness, he keeps the unruly mind from rushing into tempting fields, so unskillful thoughts do not trample our lives.",
      "修行初期，需要這份警覺與守護。": "In the early stages of practice, we need this watchfulness and care.",
      "但是，這種緊繃防範並不是修行的終點。": "But this tense guarding is not the end of the path.",
      "到了秋天，當所有的穀物都收成完畢了，田地裡一片乾淨，再也沒有什麼會被踐踏破壞。這時，牧牛人放下那根曾經緊握的棍子，": "In autumn, once all the crops are gathered, the fields are clear. There is nothing left for the cattle to trample. The cowherd can put down the staff he once held so tightly,",
      "放心地讓平靜的牛群待在廣闊的田野中，自己在樹下乘涼、悠閒地躺著。": "let the peaceful cattle stay in the broad fields, and lie at ease in the shade of a tree.",
      "這，就是四念處修持圓滿的狀態。當你透過一次次的覺察，斷除了貪瞋癡的惡法，你的心田已經回歸最初的乾淨。": "This is the fulfillment of the four kinds of mindfulness meditation. Through awareness again and again, you have given up the unskillful qualities of greed, hate, and delusion. The field of the heart is clean once more.",
      "這時，你不再需要刻意對抗、不再需要用力控制。你的心將變得像這片收成後的田野一樣，無比開闊、放鬆且放下。": "You no longer need to struggle or control everything. The mind becomes like a field after harvest: open, relaxed, and letting go.",
      "你只是安住在當下，靜靜地享受那份真正的涅槃與自由。": "You simply rest in the present, quietly enjoying that true extinguishment and freedom.",
      "本繪本所呈現的內容，係以《中阿含經》〈念處經〉為主，參照《中阿含經》〈念經〉、《雜阿含經》、《增壹阿含經》及《增支部》〈顛倒經〉所製作。": "This picture book is based mainly on the Madhyama Āgama Discourse on Mindfulness, with reference to its Discourse on Thought, the Saṃyukta and Ekottarika Āgamas, and the Numbered Discourse on Perversions.",
      "為了讓讀者更親近佛法，我們以圖文並茂的方式，用白話語言說明經意。": "To help readers become more familiar with the Dharma, we explain the teachings through pictures and everyday language.",
      "然而，繪本的詮釋難免簡略，無法完全涵蓋原經的深義。解讀仍請以原經文為準。": "A picture book’s interpretation is necessarily brief and cannot convey all the depth of the original discourses. Please rely on the original texts when interpreting the teachings.",
      "我們誠摯地鼓勵讀者參閱原經文，細細品味佛陀的智慧與慈悲。": "We sincerely encourage readers to read the original discourses and savor the Buddha’s wisdom and compassion.",
      "也希望這本繪本能成為您走入經藏的起點。": "We hope this picture book can be a starting point for your journey into the scriptures.",
      "POPPING": "POPPING",
      "便知樂受生起": "Knowing That Pleasant Feeling Has Arisen",
      "便知苦受生起": "Knowing That Painful Feeling Has Arisen",
      "受念處-觀受是苦": "Mindfulness of Feelings—See Feelings as Suffering",
      "向內看": "Look Within",
      "向外看": "Look Outward",
      "喜": "Rapture",
      "喜受": "Joyful Feeling",
      "喜悅生起": "Joy Arises",
      "噉相、散相（被啃食與分解）": "Being Eaten and Scattered (Consumed and Decomposing)",
      "四聖諦-離苦解脫": "The Four Noble Truths—Freedom from Suffering",
      "壞相、血塗相": "Decay and Bloodstaining",
      "定": "Immersion",
      "念": "Mindfulness",
      "怒氣升起": "Anger Arises",
      "怒氣消融": "Anger Dissolves",
      "息": "Tranquility",
      "憂受": "Sorrowful Feeling",
      "抓住刺藤，心生煩惱": "Grasping a Thorny Vine Brings Distress",
      "抓到水果，心生歡喜": "Taking Hold of Fruit Brings Joy",
      "捨": "Equanimity",
      "擇法": "Investigation of Principles",
      "放下刺藤，心歸平靜": "Letting Go of the Thorny Vine, the Mind Grows Calm",
      "時間暫停": "Time Paused",
      "樂受": "Pleasant Feeling",
      "樂受生起": "Pleasant Feeling Arises",
      "樂顛倒-以苦為樂": "Distortion About Happiness—Taking Suffering as Happiness",
      "燒相、灰土相（回歸大地）": "Burning and Ashes (Returning to the Earth)",
      "精進": "Energy",
      "紅潤飽滿的蘋果": "A Ripe, Plump Red Apple",
      "脹相、青瘀相（初期變化）": "Swelling and Blue-Black Discoloration (Early Changes)",
      "苦受": "Painful Feeling",
      "苦受生起": "Painful Feeling Arises",
      "骨相、白骨相（只剩骨架）": "Skeletal and White-Bone Stages (Only the Skeleton Remains)"
    },
    "sceneTitles": {
      "S01": "Research and Mind-Wandering",
      "S02": "A Father Who Wants to Fast-Forward",
      "S03": "A Father Who Wants to Rewind",
      "S04": "At the Table, but Elsewhere in Mind",
      "S05": "Returning to the Present",
      "S06": "The Body: Everyday Postures",
      "S07": "The Body: Breathing",
      "S08": "The Four Distortions",
      "S09": "The Distortion About Purity",
      "S10": "The Body: The Four Elements",
      "S11": "The Body: A Metaphor for Decay",
      "S12": "Seeing Feelings as Suffering",
      "S13": "Knowing a Pleasant Feeling",
      "S14": "Knowing a Painful Feeling",
      "S15": "A Field Guide to Feelings",
      "S16": "Observing Feelings Within and Without",
      "S17": "A Mind-Observation Station",
      "S18": "Seeing the Mind as Impermanent",
      "S19": "Principles: Recognizing the Five Hindrances",
      "S20": "Principles: The Seven Awakening Factors",
      "S21": "Letting Go of the Thorny Vine",
      "S22": "Seeing Principles as Not-Self",
      "S23": "The Cowherd Guards the Crops",
      "S24": "Resting After the Harvest",
      "S25": "The Four Mindfulness Practices: A Summary",
      "afterword": "Editorial Note | A Starting Point in the Scriptures",
      "D01": "Contemplation of the Body",
      "D02": "Contemplation of Feelings",
      "D03": "Contemplation of the Mind",
      "D04": "Contemplation of Dhammas"
    },
    "artworkDescriptions": {
      "S01": "A kitten explores research about mind-wandering and happiness.",
      "S02": "A father cat wishes to fast-forward while caring for his children.",
      "S03": "A father cat wishes he could rewind time after his children grow up.",
      "S04": "A family sits together at a table while their attention stays on their phones.",
      "S05": "The kitten returns his attention to the present moment.",
      "S06": "The kitten walks, stands, sits, lies down to sleep, and wakes in the morning.",
      "S07": "The kitten observes breathing in and breathing out.",
      "S08": "The kitten shines a light on the four distortions in a gentle forest.",
      "S09": "The kitten admires his reflection and examines the distortion about purity.",
      "S10": "The kitten sees the body as a temporary combination of earth, water, fire, and air.",
      "S11": "Six panels show an apple ripening, swelling, rotting, being eaten, becoming a core, and returning to dust.",
      "S12": "Three panels show a bubble of pleasure, its bursting into rain, and freedom from chasing it.",
      "S13": "Two panels show the kitten caught by pleasant feeling and applying the handbrake of knowing.",
      "S14": "Two panels show the kitten caught by painful feeling and applying the handbrake of knowing.",
      "S15": "A field guide compares feelings of body and mind, worldly and unworldly feelings, and feelings with and without desire.",
      "S16": "The kitten observes waves of feeling within himself and in others.",
      "S17": "The kitten records changing states of mind at an observation station.",
      "S18": "A monkey grasps and releases branches, illustrating the conditioned changes of mind.",
      "S19": "Five little monsters represent sensual desire, ill will, dullness, restlessness and remorse, and doubt.",
      "S20": "Seven luminous tools represent the seven awakening factors.",
      "S21": "Two panels contrast grasping a thorny vine with letting go and resting on a lotus.",
      "S22": "The kitten sees a play of conditions without a fixed self directing it.",
      "S23": "A watchful cowherd keeps cattle from trampling unharvested crops.",
      "S24": "After the harvest, the cowherd rests while the cattle remain peacefully in an open field.",
      "S25": "The peaceful cowherd illustration supports a four-part summary.",
      "D01": "Contemplation of the Body",
      "D02": "Contemplation of Feelings",
      "D03": "Contemplation of the Mind",
      "D04": "Contemplation of Dhammas"
    },
    "ui": {
      "docTitle": "Four Kinds of Mindfulness Meditation and Four Distortions | SutraZen Picture Book",
      "h1": "Four Kinds of Mindfulness Meditation and Four Distortions Picture Book",
      "backPortrait": "‹ Mindfulness Guide",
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
    "editorialNote": "This picture book is based mainly on the Madhyama Āgama Discourse on Mindfulness, with reference to its Discourse on Thought, the Saṃyukta and Ekottarika Āgamas, and the Numbered Discourse on Perversions.\nTo help readers become more familiar with the Dharma, we explain the teachings through pictures and everyday language.\nA picture book’s interpretation is necessarily brief and cannot convey all the depth of the original discourses. Please rely on the original texts when interpreting the teachings.\nWe sincerely encourage readers to read the original discourses and savor the Buddha’s wisdom and compassion.\nWe hope this picture book can be a starting point for your journey into the scriptures.",
    "canonicalCredits": "English canonical excerpts: Bhikkhu Sujato / SuttaCentral, CC0 1.0. Picture-book narration is an illustrated retelling based on the cited Chinese and Pāli discourses. Full-discourse parallels, excerpt-level related comparisons, and textual differences are identified separately; Pāli comparisons are not new English translations of the Chinese originals.",
    "summaryRows": [
      "Body: breathing; walking, standing, sitting and lying down; the four elements; impurity; and a corpse’s decay → see through the distortion about purity (the body is impure).",
      "Feelings: recognize the three feelings; distinguish body and mind, worldly and unworldly, and desire and no desire → see through the distortion about happiness (feelings are suffering).",
      "Mind: observe its changing weather, with and without greed, hate, and delusion; see conditioned arising and ceasing → see through the distortion about permanence (the mind is impermanent).",
      "Principles: light up the seven awakening factors and see through attachment to self → see through the distortion about self (principles are not-self)."
    ],
    "sources": [
      {
        "uid": "an4.49",
        "url": "https://suttacentral.net/an4.49/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/an/an4/an4.49_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/an/an4/an4.49_translation-en-sujato.json",
        "rawSHA256": "bd62d89e703b52b51cf00de86130919f16d4dd6075c8fddfd92f8cb5dfd4329d",
        "localFile": "official/an4.49_translation-en-sujato.json",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      },
      {
        "uid": "dn22",
        "url": "https://suttacentral.net/dn22/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/dn/dn22_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/dn/dn22_translation-en-sujato.json",
        "rawSHA256": "c5a8f449251ed64cc34a9eb4b2e20ed1d9982fcecd217c992bced884d465b004",
        "localFile": "official/dn22_translation-en-sujato.json",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      },
      {
        "uid": "mn10",
        "url": "https://suttacentral.net/mn10/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/mn/mn10_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/mn/mn10_translation-en-sujato.json",
        "rawSHA256": "42978efcb72b20be12180a9f76d22431016f19fdcc3c5962f9db27de0684f50e",
        "localFile": "official/mn10_translation-en-sujato.json",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      },
      {
        "uid": "mn19",
        "url": "https://suttacentral.net/mn19/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/mn/mn19_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/mn/mn19_translation-en-sujato.json",
        "rawSHA256": "9e490c450402083fbcf82626c3d031cd57bf1fa75e5509c14d2d2beb81881cd1",
        "localFile": "official/mn19_translation-en-sujato.json",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      },
      {
        "uid": "sn12.61",
        "url": "https://suttacentral.net/sn12.61/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/sn/sn12/sn12.61_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/sn/sn12/sn12.61_translation-en-sujato.json",
        "rawSHA256": "f1b3bb6efa9c75291e78a02cc190221da9a5739790c454cf8006fe4e9759da35",
        "localFile": "official/sn12.61_translation-en-sujato.json",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      },
      {
        "uid": "sn22.90",
        "url": "https://suttacentral.net/sn22.90/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/sn/sn22/sn22.90_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/sn/sn22/sn22.90_translation-en-sujato.json",
        "rawSHA256": "fda475855c85851bb76c490fc3a431a44a147187f8452d90293965e7168556a3",
        "localFile": "official/sn22.90_translation-en-sujato.json",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      },
      {
        "uid": "sn47.4",
        "url": "https://suttacentral.net/sn47.4/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/sn/sn47/sn47.4_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/sn/sn47/sn47.4_translation-en-sujato.json",
        "rawSHA256": "1383b5c550e424d916cca0b9c28a0e7b75e746b1a25ddccd058215c9494bc1cd",
        "localFile": "official/sn47.4_translation-en-sujato.json",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      }
    ],
    "quotes": [
      {
        "id": "Q01",
        "uid": "sn47.4",
        "chineseSource": "SA 621",
        "relation": "full parallel",
        "text": "Please, reverends, meditate observing an aspect of the body—keen, aware, at one, with minds that are clear, immersed and unified in samādhi, so as to truly know the body. Meditate observing an aspect of feelings—keen, aware, at one, with minds that are clear, immersed and unified in samādhi, so as to truly know feelings. Meditate observing an aspect of the mind—keen, aware, at one, with minds that are clear, immersed and unified in samādhi, so as to truly know the mind. Meditate observing an aspect of principles—keen, aware, at one, with minds that are clear, immersed and unified in samādhi, so as to truly know principles.",
        "source": "https://suttacentral.net/sn47.4/en/sujato",
        "sourceLabel": "SN47.4 · At Sālā — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 621",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "sn47.4:2.3",
          "sn47.4:2.4",
          "sn47.4:2.5",
          "sn47.4:2.6"
        ],
        "segmentGroups": [
          [
            "sn47.4:2.3",
            "sn47.4:2.4",
            "sn47.4:2.5",
            "sn47.4:2.6"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip only translator HTML markup; trim segment boundary whitespace; join segments with spaces (verse lines with newline), groups with blank line. No wording replacement."
      },
      {
        "id": "Q02",
        "uid": "mn10",
        "chineseSource": "MA 98",
        "relation": "full parallel",
        "text": "Furthermore, when a mendicant is walking they know: ‘I am walking.’ When standing they know: ‘I am standing.’ When sitting they know: ‘I am sitting.’ And when lying down they know: ‘I am lying down.’ Whatever posture their body is in, they know it.\n\nFurthermore, a mendicant acts with situational awareness when going out and coming back; when looking ahead and aside; when bending and extending the limbs; when bearing the outer robe, bowl and robes; when eating, drinking, chewing, and tasting; when urinating and defecating; when walking, standing, sitting, sleeping, waking, speaking, and keeping silent.",
        "source": "https://suttacentral.net/mn10/en/sujato",
        "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn10:6.1",
          "mn10:6.2",
          "mn10:8.1"
        ],
        "segmentGroups": [
          [
            "mn10:6.1",
            "mn10:6.2"
          ],
          [
            "mn10:8.1"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip only translator HTML markup; trim segment boundary whitespace; join segments with spaces (verse lines with newline), groups with blank line. No wording replacement."
      },
      {
        "id": "Q03",
        "uid": "mn10",
        "chineseSource": "MA 98",
        "relation": "full parallel",
        "text": "Just mindful, they breathe in. Mindful, they breathe out. Breathing in heavily they know: ‘I’m breathing in heavily.’ Breathing out heavily they know: ‘I’m breathing out heavily.’ Breathing in lightly they know: ‘I’m breathing in lightly.’ Breathing out lightly they know: ‘I’m breathing out lightly.’",
        "source": "https://suttacentral.net/mn10/en/sujato",
        "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; Sujato uses heavily/lightly; the Chinese narration uses long/short",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn10:4.3",
          "mn10:4.4",
          "mn10:4.5"
        ],
        "segmentGroups": [
          [
            "mn10:4.3",
            "mn10:4.4",
            "mn10:4.5"
          ]
        ],
        "comparisonNote": "Sujato uses heavily/lightly; the Chinese narration uses long/short. The source wording is retained verbatim.",
        "substring": null,
        "rendering": "Strip only translator HTML markup; trim segment boundary whitespace; join segments with spaces (verse lines with newline), groups with blank line. No wording replacement."
      },
      {
        "id": "Q04",
        "uid": "an4.49",
        "chineseSource": "AN 4.49",
        "relation": "same text",
        "text": "Perceiving impermanence as permanence,\nsuffering as happiness,\nnot-self as self,\nand ugliness as beauty—\nsentient beings are ruined by wrong view,\nderanged, out of their minds.",
        "source": "https://suttacentral.net/an4.49/en/sujato",
        "sourceLabel": "AN4.49 · Perversions — Bhikkhu Sujato / SuttaCentral (CC0); Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an4.49:3.1",
          "an4.49:3.2",
          "an4.49:3.3",
          "an4.49:3.4",
          "an4.49:3.5",
          "an4.49:3.6"
        ],
        "segmentGroups": [
          [
            "an4.49:3.1",
            "an4.49:3.2",
            "an4.49:3.3",
            "an4.49:3.4",
            "an4.49:3.5",
            "an4.49:3.6"
          ]
        ],
        "comparisonNote": "Sujato uses ugliness/beauty where the authored Chinese uses impurity/purity.",
        "substring": null,
        "rendering": "Strip only translator HTML markup; trim segment boundary whitespace; join segments with spaces (verse lines with newline), groups with blank line. No wording replacement."
      },
      {
        "id": "Q05",
        "uid": "mn10",
        "chineseSource": "MA 98",
        "relation": "full parallel",
        "text": "Furthermore, a mendicant examines their own body, up from the soles of the feet and down from the tips of the hairs, wrapped in skin and full of many kinds of filth. ‘In this body there is head hair, body hair, nails, teeth, skin, flesh, sinews, bones, bone marrow, kidneys, heart, liver, diaphragm, spleen, lungs, intestines, mesentery, undigested food, feces, bile, phlegm, pus, blood, sweat, fat, tears, grease, saliva, snot, synovial fluid, urine.’",
        "source": "https://suttacentral.net/mn10/en/sujato",
        "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The Chinese and Pāli lists of body parts differ; neither list is silently harmonized",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn10:10.1",
          "mn10:10.2"
        ],
        "segmentGroups": [
          [
            "mn10:10.1",
            "mn10:10.2"
          ]
        ],
        "comparisonNote": "The Chinese and Pāli lists of body parts differ; neither list is silently harmonized.",
        "substring": null,
        "rendering": "Strip only translator HTML markup; trim segment boundary whitespace; join segments with spaces (verse lines with newline), groups with blank line. No wording replacement."
      },
      {
        "id": "Q06",
        "uid": "mn10",
        "chineseSource": "MA 98",
        "relation": "full parallel",
        "text": "Furthermore, a mendicant examines their own body, whatever its placement or posture, according to the elements: ‘In this body there is the earth element, the water element, the fire element, and the air element.’",
        "source": "https://suttacentral.net/mn10/en/sujato",
        "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The Chinese excerpt lists six elements, including space and consciousness; MN 10 lists four bodily elements",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn10:12.1",
          "mn10:12.2"
        ],
        "segmentGroups": [
          [
            "mn10:12.1",
            "mn10:12.2"
          ]
        ],
        "comparisonNote": "The Chinese excerpt lists six elements, including space and consciousness; MN 10 lists four bodily elements. The picture-book explanation uses four.",
        "substring": null,
        "rendering": "Strip only translator HTML markup; trim segment boundary whitespace; join segments with spaces (verse lines with newline), groups with blank line. No wording replacement."
      },
      {
        "id": "Q07",
        "uid": "mn10",
        "chineseSource": "MA 98",
        "relation": "full parallel",
        "text": "White bones, the color of shells …\n\nBones rotted and crumbled to powder. They’d compare it with their own body: ‘This body is also of that same nature, that same kind, and cannot go beyond that.’",
        "source": "https://suttacentral.net/mn10/en/sujato",
        "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; These are exact selected passages from the Pāli cemetery contemplations, whose sequence and wording differ from the Chinese excerpt",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn10:26-28.1",
          "mn10:30.1",
          "mn10:30.2",
          "mn10:30.3"
        ],
        "segmentGroups": [
          [
            "mn10:26-28.1"
          ],
          [
            "mn10:30.1",
            "mn10:30.2",
            "mn10:30.3"
          ]
        ],
        "comparisonNote": "These are exact selected passages from the Pāli cemetery contemplations, whose sequence and wording differ from the Chinese excerpt.",
        "substring": null,
        "rendering": "Strip only translator HTML markup; trim segment boundary whitespace; join segments with spaces (verse lines with newline), groups with blank line. No wording replacement."
      },
      {
        "id": "Q08",
        "uid": "mn10",
        "chineseSource": "MA 98",
        "relation": "full parallel",
        "text": "It’s when a mendicant who feels a pleasant feeling knows: ‘I feel a pleasant feeling.’ When they feel a painful feeling, they know: ‘I feel a painful feeling.’ When they feel a neutral feeling, they know: ‘I feel a neutral feeling.’",
        "source": "https://suttacentral.net/mn10/en/sujato",
        "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn10:32.2",
          "mn10:32.3",
          "mn10:32.4"
        ],
        "segmentGroups": [
          [
            "mn10:32.2",
            "mn10:32.3",
            "mn10:32.4"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip only translator HTML markup; trim segment boundary whitespace; join segments with spaces (verse lines with newline), groups with blank line. No wording replacement."
      },
      {
        "id": "Q09",
        "uid": "mn10",
        "chineseSource": "MA 98",
        "relation": "full parallel",
        "text": "When they feel a pleasant feeling of the flesh, they know: ‘I feel a pleasant feeling of the flesh.’ When they feel a pleasant feeling not of the flesh, they know: ‘I feel a pleasant feeling not of the flesh.’ When they feel a painful feeling of the flesh, they know: ‘I feel a painful feeling of the flesh.’ When they feel a painful feeling not of the flesh, they know: ‘I feel a painful feeling not of the flesh.’ When they feel a neutral feeling of the flesh, they know: ‘I feel a neutral feeling of the flesh.’ When they feel a neutral feeling not of the flesh, they know: ‘I feel a neutral feeling not of the flesh.’",
        "source": "https://suttacentral.net/mn10/en/sujato",
        "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The classifications differ",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn10:32.5",
          "mn10:32.6",
          "mn10:32.7",
          "mn10:32.8",
          "mn10:32.9",
          "mn10:32.10"
        ],
        "segmentGroups": [
          [
            "mn10:32.5",
            "mn10:32.6",
            "mn10:32.7",
            "mn10:32.8",
            "mn10:32.9",
            "mn10:32.10"
          ]
        ],
        "comparisonNote": "The classifications differ. MA 98 includes body/mind, food/no-food, and desire/no-desire; this exact Pāli passage distinguishes feelings of the flesh and not of the flesh.",
        "substring": null,
        "rendering": "Strip only translator HTML markup; trim segment boundary whitespace; join segments with spaces (verse lines with newline), groups with blank line. No wording replacement."
      },
      {
        "id": "Q10",
        "uid": "mn10",
        "chineseSource": "MA 98",
        "relation": "full parallel",
        "text": "And so they meditate observing an aspect of feelings internally, externally, and both internally and externally. With respect to feelings, they meditate observing the liability to originate, to vanish, and to originate and vanish. Or mindfulness is established that feelings exist, to the extent necessary for knowledge and mindfulness. They meditate independent, not grasping at anything in the world. That’s how a mendicant meditates by observing an aspect of feelings.",
        "source": "https://suttacentral.net/mn10/en/sujato",
        "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; This is the parallel Pāli refrain on observing feelings, not a new English translation of the Chinese wording little by little",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn10:33.1",
          "mn10:33.2",
          "mn10:33.3",
          "mn10:33.4"
        ],
        "segmentGroups": [
          [
            "mn10:33.1",
            "mn10:33.2",
            "mn10:33.3",
            "mn10:33.4"
          ]
        ],
        "comparisonNote": "This is the parallel Pāli refrain on observing feelings, not a new English translation of the Chinese wording little by little.",
        "substring": null,
        "rendering": "Strip only translator HTML markup; trim segment boundary whitespace; join segments with spaces (verse lines with newline), groups with blank line. No wording replacement."
      },
      {
        "id": "Q11",
        "uid": "mn10",
        "chineseSource": "MA 98",
        "relation": "full parallel",
        "text": "It’s when a mendicant understands mind with greed as ‘mind with greed,’ and mind without greed as ‘mind without greed.’ They understand mind with hate as ‘mind with hate,’ and mind without hate as ‘mind without hate.’ They understand mind with delusion as ‘mind with delusion,’ and mind without delusion as ‘mind without delusion.’ They know constricted mind as ‘constricted mind,’ and scattered mind as ‘scattered mind.’ They know expansive mind as ‘expansive mind,’ and unexpansive mind as ‘unexpansive mind.’ They know mind that is not supreme as ‘mind that is not supreme,’ and mind that is supreme as ‘mind that is supreme.’ They know mind immersed in samādhi as ‘mind immersed in samādhi,’ and mind not immersed in samādhi as ‘mind not immersed in samādhi.’ They know freed mind as ‘freed mind,’ and unfreed mind as ‘unfreed mind.’",
        "source": "https://suttacentral.net/mn10/en/sujato",
        "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The Chinese and Pāli enumerations of mental states differ; the Pāli wording is quoted unchanged",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn10:34.2",
          "mn10:34.3",
          "mn10:34.4",
          "mn10:34.5",
          "mn10:34.6",
          "mn10:34.7",
          "mn10:34.8",
          "mn10:34.9",
          "mn10:34.10",
          "mn10:34.11",
          "mn10:34.12",
          "mn10:34.13",
          "mn10:34.14",
          "mn10:34.15",
          "mn10:34.16",
          "mn10:34.17"
        ],
        "segmentGroups": [
          [
            "mn10:34.2",
            "mn10:34.3",
            "mn10:34.4",
            "mn10:34.5",
            "mn10:34.6",
            "mn10:34.7",
            "mn10:34.8",
            "mn10:34.9",
            "mn10:34.10",
            "mn10:34.11",
            "mn10:34.12",
            "mn10:34.13",
            "mn10:34.14",
            "mn10:34.15",
            "mn10:34.16",
            "mn10:34.17"
          ]
        ],
        "comparisonNote": "The Chinese and Pāli enumerations of mental states differ; the Pāli wording is quoted unchanged.",
        "substring": null,
        "rendering": "Strip only translator HTML markup; trim segment boundary whitespace; join segments with spaces (verse lines with newline), groups with blank line. No wording replacement."
      },
      {
        "id": "Q12",
        "uid": "mn10",
        "chineseSource": "EA 12.1",
        "relation": "full parallel",
        "text": "With respect to the mind, they meditate observing the liability to originate, to vanish, and to originate and vanish.",
        "source": "https://suttacentral.net/mn10/en/sujato",
        "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to EA 12.1",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn10:35.2"
        ],
        "segmentGroups": [
          [
            "mn10:35.2"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip only translator HTML markup; trim segment boundary whitespace; join segments with spaces (verse lines with newline), groups with blank line. No wording replacement."
      },
      {
        "id": "Q13",
        "uid": "mn10",
        "chineseSource": "MA 98",
        "relation": "full parallel",
        "text": "It’s when a mendicant who has sensual desire in them understands: ‘I have sensual desire in me.’ When they don’t have sensual desire in them, they understand: ‘I don’t have sensual desire in me.’ They understand how sensual desire arises; how, when it’s already arisen, it’s given up; and how, once it’s given up, it doesn’t arise again in the future. When they have ill will in them, they understand: ‘I have ill will in me.’ When they don’t have ill will in them, they understand: ‘I don’t have ill will in me.’ They understand how ill will arises; how, when it’s already arisen, it’s given up; and how, once it’s given up, it doesn’t arise again in the future. When they have dullness and drowsiness in them, they understand: ‘I have dullness and drowsiness in me.’ When they don’t have dullness and drowsiness in them, they understand: ‘I don’t have dullness and drowsiness in me.’ They understand how dullness and drowsiness arise; how, when they’ve already arisen, they’re given up; and how, once they’re given up, they don’t arise again in the future. When they have restlessness and remorse in them, they understand: ‘I have restlessness and remorse in me.’ When they don’t have restlessness and remorse in them, they understand: ‘I don’t have restlessness and remorse in me.’ They understand how restlessness and remorse arise; how, when they’ve already arisen, they’re given up; and how, once they’re given up, they don’t arise again in the future. When they have doubt in them, they understand: ‘I have doubt in me.’ When they don’t have doubt in them, they understand: ‘I don’t have doubt in me.’ They understand how doubt arises; how, when it’s already arisen, it’s given up; and how, once it’s given up, it doesn’t arise again in the future.",
        "source": "https://suttacentral.net/mn10/en/sujato",
        "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn10:36.4",
          "mn10:36.5",
          "mn10:36.6",
          "mn10:36.7",
          "mn10:36.8"
        ],
        "segmentGroups": [
          [
            "mn10:36.4",
            "mn10:36.5",
            "mn10:36.6",
            "mn10:36.7",
            "mn10:36.8"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip only translator HTML markup; trim segment boundary whitespace; join segments with spaces (verse lines with newline), groups with blank line. No wording replacement."
      },
      {
        "id": "Q14",
        "uid": "mn10",
        "chineseSource": "MA 98",
        "relation": "full parallel",
        "text": "It’s when a mendicant who has the awakening factor of mindfulness in them understands: ‘I have the awakening factor of mindfulness in me.’ When they don’t have the awakening factor of mindfulness in them, they understand: ‘I don’t have the awakening factor of mindfulness in me.’ They understand how the awakening factor of mindfulness that has not arisen comes to arise; and how the awakening factor of mindfulness that has arisen becomes fully developed. When they have the awakening factor of investigation of principles … energy … rapture … tranquility … immersion … equanimity in them, they understand: ‘I have the awakening factor of equanimity in me.’ When they don’t have the awakening factor of equanimity in them, they understand: ‘I don’t have the awakening factor of equanimity in me.’ They understand how the awakening factor of equanimity that has not arisen comes to arise; and how the awakening factor of equanimity that has arisen becomes fully developed.",
        "source": "https://suttacentral.net/mn10/en/sujato",
        "sourceLabel": "MN10 · Mindfulness Meditation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 98; The Pāli text preserves its own abbreviated middle awakening-factor passages; they are not expanded with invented words",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn10:42.3",
          "mn10:42.4",
          "mn10:42.5",
          "mn10:42.6",
          "mn10:42.7",
          "mn10:42.8",
          "mn10:42.9"
        ],
        "segmentGroups": [
          [
            "mn10:42.3",
            "mn10:42.4",
            "mn10:42.5",
            "mn10:42.6",
            "mn10:42.7",
            "mn10:42.8",
            "mn10:42.9"
          ]
        ],
        "comparisonNote": "The Pāli text preserves its own abbreviated middle awakening-factor passages; they are not expanded with invented words.",
        "substring": null,
        "rendering": "Strip only translator HTML markup; trim segment boundary whitespace; join segments with spaces (verse lines with newline), groups with blank line. No wording replacement."
      },
      {
        "id": "Q15",
        "uid": "sn12.61",
        "chineseSource": "SA 289",
        "relation": "full parallel",
        "text": "It’s like a monkey moving through the forest. It grabs hold of one branch, lets it go, and grabs another; then it lets that go and grabs yet another.",
        "source": "https://suttacentral.net/sn12.61/en/sujato",
        "sourceLabel": "SN12.61 · Unlearned — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 289",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "sn12.61:4.2"
        ],
        "segmentGroups": [
          [
            "sn12.61:4.2"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip only translator HTML markup; trim segment boundary whitespace; join segments with spaces (verse lines with newline), groups with blank line. No wording replacement."
      },
      {
        "id": "Q16",
        "uid": "sn22.90",
        "chineseSource": "SA 262",
        "relation": "full parallel",
        "text": "But for one who truly sees the origin of the world with right understanding, the concept of non-existence regarding the world does not occur. And for one who truly sees the cessation of the world with right understanding, the concept of existence regarding the world does not occur.",
        "source": "https://suttacentral.net/sn22.90/en/sujato",
        "sourceLabel": "SN22.90 · With Channa — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA 262",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "sn22.90:9.3",
          "sn22.90:9.4"
        ],
        "segmentGroups": [
          [
            "sn22.90:9.3",
            "sn22.90:9.4"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip only translator HTML markup; trim segment boundary whitespace; join segments with spaces (verse lines with newline), groups with blank line. No wording replacement."
      },
      {
        "id": "Q17",
        "uid": "mn19",
        "chineseSource": "MA 102",
        "relation": "full parallel",
        "text": "So I gave up, dispelled, and eliminated any sensual thoughts that arose. So I gave up, dispelled, and eliminated any cruel thoughts that arose.\n\nSuppose it’s the last month of the rainy season, in autumn, when the crops grow closely together, and a cowherd must take care of the cattle. He’d tap and poke them with his staff on this side and that to keep them in check. Why is that? For he sees that if they wander into the crops he could be executed, imprisoned, fined, or condemned. In the same way, I saw that unskillful qualities have the drawbacks of sordidness and corruption, and that skillful qualities have the benefit and cleansing power of renunciation.",
        "source": "https://suttacentral.net/mn19/en/sujato",
        "sourceLabel": "MN19 · Two Kinds of Thought — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 102; The Chinese story says spring; the Pāli cowherd passage says the last month of the rainy season in autumn",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn19:3.9",
          "mn19:4-5.10",
          "mn19:7.1",
          "mn19:7.2",
          "mn19:7.3",
          "mn19:7.4",
          "mn19:7.5"
        ],
        "segmentGroups": [
          [
            "mn19:3.9",
            "mn19:4-5.10"
          ],
          [
            "mn19:7.1",
            "mn19:7.2",
            "mn19:7.3",
            "mn19:7.4",
            "mn19:7.5"
          ]
        ],
        "comparisonNote": "The Chinese story says spring; the Pāli cowherd passage says the last month of the rainy season in autumn. Both source contexts remain distinct.",
        "substring": null,
        "rendering": "Strip only translator HTML markup; trim segment boundary whitespace; join segments with spaces (verse lines with newline), groups with blank line. No wording replacement."
      },
      {
        "id": "Q18",
        "uid": "mn19",
        "chineseSource": "MA 102",
        "relation": "full parallel",
        "text": "Suppose it’s the last month of summer, when all the crops have been gathered within a village, and a cowherd must take care of the cattle. While at the root of a tree or in the open he need only be mindful that the cattle are there. In the same way I needed only to be mindful that those things were there.",
        "source": "https://suttacentral.net/mn19/en/sujato",
        "sourceLabel": "MN19 · Two Kinds of Thought — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA 102; The Chinese story describes autumn after harvest; the Pāli passage says the last month of summer",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "mn19:12.1",
          "mn19:12.2",
          "mn19:12.3",
          "mn19:12.4"
        ],
        "segmentGroups": [
          [
            "mn19:12.1",
            "mn19:12.2",
            "mn19:12.3",
            "mn19:12.4"
          ]
        ],
        "comparisonNote": "The Chinese story describes autumn after harvest; the Pāli passage says the last month of summer. The quotation is not seasonally rewritten.",
        "substring": null,
        "rendering": "Strip only translator HTML markup; trim segment boundary whitespace; join segments with spaces (verse lines with newline), groups with blank line. No wording replacement."
      }
    ]
  },
  "ja": {
    "lang": "ja",
    "bookTitle": "四念処と四顛倒",
    "totalPages": 115,
    "sceneTitles": {
      "S01": "研究のはじまり",
      "S02": "早送りしたいお父さん",
      "S03": "巻き戻したいお父さん",
      "S04": "体は食卓、心は留守",
      "S05": "今ここへ帰る",
      "S06": "身念処：日々の姿勢",
      "S07": "身念処：呼吸",
      "S08": "四顛倒の見取り図",
      "S09": "浄顛倒",
      "S10": "観身不浄：四界",
      "S11": "観身不浄：変わりゆく譬え",
      "S12": "観受是苦",
      "S13": "楽受を、そのまま知る",
      "S14": "苦受を、そのまま知る",
      "S15": "感受の図鑑",
      "S16": "内と外の感受を観る",
      "S17": "心念処の観測所",
      "S18": "観心無常",
      "S19": "法念処：五蓋を見分ける",
      "S20": "法念処：七覚支",
      "S21": "とげの蔓を手放す",
      "S22": "観法無我",
      "S23": "牛を見守り、田を守る",
      "S24": "収穫後の安らぎ",
      "S25": "四念処のまとめ",
      "afterword": "制作について｜経蔵への入り口",
      "D01": "観身",
      "D02": "観受",
      "D03": "観心",
      "D04": "観法"
    },
    "scenes": [
      {
        "id": "S01",
        "title": "研究のはじまり",
        "image": "assets/76AE6FE5-595C-4432-8012-5F6F3C5F23F2.png",
        "dimensions": [
          1672,
          941
        ],
        "alt": "心のさまよいと幸福についての研究",
        "paragraphs": [
          {
            "id": "S01-P01",
            "text": "ハーバード大学の有名な研究に、「心がさまよっていると、人は幸せではない」という報告があります。"
          },
          {
            "id": "S01-P02",
            "text": "私たちは、楽しむことや休むことで幸せになり、仕事や家事のような苦手なことを避ければよい、と考えがちです。"
          },
          {
            "id": "S01-P03",
            "text": "でも、データが教えるのは別のこと。退屈な仕事でも今ここに集中している人のほうが、机の前で休暇の計画に心を飛ばしている人より幸せなのです。"
          },
          {
            "id": "S01-P04",
            "text": "つまり、正念をもち、今を生きることは、日々の幸福を高めるための、とても効果的で、お金もほとんどかからない方法なのです。"
          }
        ],
        "quotes": [],
        "artOverlay": [],
        "bakedText": "論文標題與英文字；不是可逐字引用的論文掃描",
        "summaryRows": [],
        "scrimOpacity": 0,
        "reference": "references/a001.jpg",
        "start": 0
      },
      {
        "id": "S02",
        "title": "早送りしたいお父さん",
        "image": "assets/E91F2803-66D8-4CEE-A752-EB17F52DDBA9.png",
        "dimensions": [
          1665,
          945
        ],
        "alt": "子どもたちに囲まれ、早送りしたい父親",
        "paragraphs": [
          {
            "id": "S02-P01",
            "text": "慌ただしい現代の暮らしの中で、脳は自分を守ろうと、今ここから逃れる二つのモードを身につけました。"
          },
          {
            "id": "S02-P02",
            "text": "一つめは「タイムマシン・モード」。心を過去や未来へと飛ばしてしまいます。"
          },
          {
            "id": "S02-P03",
            "text": "たとえば子どもが騒ぐと、疲れきって「早く大きくなって」と思ってしまう。脳の早送りボタンを押すように、未来を思い描いて、今の大変さから逃れようとするのです。"
          }
        ],
        "quotes": [],
        "artOverlay": [
          {
            "text": "放逸：掉挙と後悔の蓋",
            "x": 3,
            "y": 57,
            "width": 48,
            "color": "white",
            "fontSizeCqw": 4.5,
            "align": "left"
          }
        ],
        "bakedText": "快轉",
        "summaryRows": [],
        "scrimOpacity": 0,
        "reference": "references/a006.jpg",
        "start": 4
      },
      {
        "id": "S03",
        "title": "巻き戻したいお父さん",
        "image": "assets/BD74B990-D46B-4DB8-9D64-049D9A0B2118.png",
        "dimensions": [
          1672,
          941
        ],
        "alt": "駅で別れ、幼いころへ戻りたい父親",
        "paragraphs": [
          {
            "id": "S03-P01",
            "text": "ところが、子どもが本当に大人になると、今度は巻き戻したくなります。成長する一瞬一瞬を、もっと大切に見つめればよかったと悔やむのです。"
          },
          {
            "id": "S03-P02",
            "text": "仏法では、過去と未来をさまよい、そわそわと落ち着かないこの心の状態は、五蓋の一つである掉挙と後悔に似ています。心の高ぶり、不安、悔やむ思いという障害です。"
          },
          {
            "id": "S03-P03",
            "text": "これは「放逸」の一つ。心が散らばり、今ここに落ち着かない状態です。"
          }
        ],
        "quotes": [],
        "artOverlay": [
          {
            "text": "放逸：掉挙と後悔の蓋",
            "x": 50,
            "y": 65,
            "width": 47,
            "color": "white",
            "fontSizeCqw": 4.5,
            "align": "left"
          }
        ],
        "bakedText": "離別、倒退",
        "summaryRows": [],
        "scrimOpacity": 0,
        "reference": "references/a008.jpg",
        "start": 7
      },
      {
        "id": "S04",
        "title": "体は食卓、心は留守",
        "image": "assets/00250A9F-F6B8-41BB-AE01-FB2A85DCE5AD.jpeg",
        "dimensions": [
          1677,
          938
        ],
        "alt": "家族がスマートフォンを眺め、心を表す猫の影が浮かぶ",
        "paragraphs": [
          {
            "id": "S04-P01",
            "text": "二つめは「自動操縦モード」。家族や友人と久しぶりに食卓を囲んでも、みんなうつむいて、ぼんやりとスマートフォンを眺め、意味もなく投稿や短い動画を送り続けてしまいます。"
          },
          {
            "id": "S04-P02",
            "text": "体は食卓にいても、心はすっかり留守。現実を避けるこの省エネ・モードは、五つの障害である五蓋のうち、昏沈という障害に似ています。"
          },
          {
            "id": "S04-P03",
            "text": "これも「放逸」の一つ。心が散らばり、今ここに落ち着いていません。"
          }
        ],
        "quotes": [],
        "artOverlay": [
          {
            "text": "放逸：昏沈と眠気の蓋",
            "x": 26,
            "y": 59,
            "width": 49,
            "color": "white",
            "fontSizeCqw": 4.5,
            "align": "left"
          }
        ],
        "bakedText": "無主要教學文字",
        "summaryRows": [],
        "scrimOpacity": 0,
        "reference": "references/a011.jpg",
        "start": 10
      },
      {
        "id": "S05",
        "title": "今ここへ帰る",
        "image": "assets/8ACD7BAD-64C1-476B-A4AD-7A63F5A2048E.png",
        "dimensions": [
          1672,
          941
        ],
        "alt": "家族が今ここに気づいて食卓を囲む",
        "paragraphs": [
          {
            "id": "S05-P01",
            "text": "焦ってリモコンの早送りや巻き戻しを押すことも、ぼんやりとスマートフォンを滑らせて自動操縦に入ることも、経典では「放逸」と呼ばれます。どうすればよいのでしょう。"
          },
          {
            "id": "S05-P02",
            "text": "四念処は、正念を育み、放逸にならず、この瞬間をはっきり知るための道です。"
          },
          {
            "id": "S05-P03",
            "text": "ここから、身念処が始まります。「長く見失っていた錨を取り戻す。その第一歩は、体を観ること」。"
          }
        ],
        "quotes": [
          {
            "quoteId": "Q01",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3
                ],
                "focus": "四念処と、不放逸・正念・正知"
              }
            ],
            "source": "SN47.4〈サーラーの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "「比丘たちよ、すなわち、それらの比丘たちが、新参者たちであり、出家したばかりであり、この法（教え）と律の入門者たちであるなら、比丘たちよ、まさに、それらの比丘たちは、四つの気づきの確立の修行のために、受持させられるべきであり、固着させられるべきであり、確立させられるべきです。どのようなものが、四つのものなのですか。『友よ、さあ、あなたたちは、身体における身体の随観ある者たちとして〔世に〕住みなさい⸺熱情ある者たちとなり、正知の者たちとなり、〔心が〕専一と成った者たちとなり、清らかな心の者たちとなり、〔心が〕定められた者たちとなり、一境の心の者たちとなり、身体を事実のとおりに知るために。諸々の感受における感受の随観ある者たちとして〔世に〕住みなさい⸺熱情ある者たちとなり、正知の者たちとなり、〔心が〕専一と成った者たちとなり、清らかな心の者たちとなり、〔心が〕定められた者たちとなり、一境の心の者たちとなり、諸々の感受を事実のとおりに知るために。心における心の随観ある者たちとして〔世に〕住みなさい⸺熱情ある者たちとなり、正知の者たちとなり、〔心が〕専一と成った者たちとなり、清らかな心の者たちとなり、〔心が〕定められた者たちとなり、一境の心の者たちとなり、心を事実のとおりに知るために。諸々の法（性質）における法（性質）の随観ある者たちとして〔世に〕住みなさい⸺熱情ある者たちとなり、正知の者たちとなり、〔心が〕専一と成った者たちとなり、清らかな心の者たちとなり、〔心が〕定められた者たちとなり、一境の心の者たちとなり、諸々の法（性質）を事実のとおりに知るために』〔と〕。",
            "evidenceFrames": [
              "references/scripture-proof/a014.jpg"
            ],
            "afterParagraph": 3,
            "sourceHref": "https://suttacentral.net/sn47.4/jpn/kansai",
            "sourceLabel": "SN47.4〈サーラーの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳SA621全体の平行経。以下は初学者に四念処を勧める箇所の抜粋です。漢訳の「不放逸行、正念、正智」と逐語的に同じ文ではありません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第621経（大正蔵 T02n0099）｜東京大学SAT",
            "originalTaishoId": "T02n0099"
          }
        ],
        "artOverlay": [
          {
            "text": "不放逸",
            "x": 39,
            "y": 68,
            "width": 23,
            "color": "white",
            "fontSizeCqw": 5,
            "align": "left"
          }
        ],
        "bakedText": "無主要教學文字",
        "summaryRows": [],
        "scrimOpacity": 0,
        "reference": "references/a014.jpg",
        "start": 13
      },
      {
        "id": "S06",
        "title": "身念処：日々の姿勢",
        "image": "assets/IMG_0527.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "alt": "歩く・立つ・坐る・臥す・目覚める五つの場面",
        "paragraphs": [
          {
            "id": "S06-P01",
            "text": "身念処は、毎日の暮らしの中で修めます。歩いているときは歩いていると知り、立つときも、坐るときも、夜に横になって眠るときも、朝、目を覚ますその瞬間も、今、体がどのような状態にあるのかを、はっきりと知ります。"
          }
        ],
        "quotes": [
          {
            "quoteId": "Q02",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1
                ],
                "focus": "歩く・立つ・坐る・臥す・眠る・目覚めることをそのまま知る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、さらに、また、他に、比丘が、あるいは、赴いているなら、『〔わたしは〕赴く』と覚知し、あるいは、立っているなら、『立っている者として、〔わたしは〕存している』と覚知し、あるいは、坐っているなら、『坐っている者として、〔わたしは〕存している』と覚知し、あるいは、臥しているなら、『臥している者として、〔わたしは〕存している』と覚知し、また、あるいは、そのとおり、そのとおりに、作為されたものとして、彼の身体が有るなら、そのとおり、そのとおりに、それを覚知します。\n\n赴いたとき、立ったとき、坐ったとき、眠っているとき、起きているとき、語っているとき、沈黙の状態のとき、正知を為す者として〔世に〕有ります。",
            "evidenceFrames": [
              "references/scripture-proof/a016.jpg"
            ],
            "afterParagraph": 1,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳MA98全体の平行経。姿勢と正知の二つの箇所から、原文を改めずに抜粋しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "artOverlay": [],
        "bakedText": "五格標題與底部姿勢文字",
        "summaryRows": [],
        "scrimOpacity": 0,
        "reference": "references/a016.jpg",
        "start": 16
      },
      {
        "id": "S07",
        "title": "身念処：呼吸",
        "image": "assets/IMG_0528.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "alt": "息を吸う場面と吐く場面",
        "paragraphs": [
          {
            "id": "S07-P01",
            "text": "身念処では、呼吸も観察します。無理に操る必要はありません。ただ、その様子を見つめます。"
          },
          {
            "id": "S07-P02",
            "text": "長く息を吸っているなら「今、長く吸っている」と知り、短く息を吐いているなら「今、短く吐いている」と知ります。"
          }
        ],
        "quotes": [
          {
            "quoteId": "Q03",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "息の出入りと長さをそのまま知る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "彼は、まさしく、気づきある者として出息し、まさしく、気づきある者として入息します。あるいは、長く出息しつつ、『〔わたしは〕長く出息する』と覚知し、あるいは、長く入息しつつ、『〔わたしは〕長く入息する』と覚知します。あるいは、短く出息しつつ、『〔わたしは〕短く出息する』と覚知し、あるいは、短く入息しつつ、『〔わたしは〕短く入息する』と覚知します。",
            "evidenceFrames": [
              "references/scripture-proof/a018.jpg"
            ],
            "afterParagraph": 2,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "artOverlay": [],
        "bakedText": "吸氣、呼氣",
        "summaryRows": [],
        "scrimOpacity": 0,
        "reference": "references/a017.jpg",
        "start": 18
      },
      {
        "id": "S08",
        "title": "四顛倒の見取り図",
        "image": "assets/C2350C0A-3A01-42DD-95F1-346029469087.png",
        "dimensions": [
          1672,
          941
        ],
        "alt": "森に現れる浄・常・楽・我の四つの思い違い",
        "paragraphs": [
          {
            "id": "S08-P01",
            "text": "呼吸と日々の気づきによって心が落ち着くと、ようやく懐中電灯をしっかり持てたようになります。"
          },
          {
            "id": "S08-P02",
            "text": "その光は、心の奥にある四つの大きな思い違いを照らしていきます。"
          },
          {
            "id": "S08-P03",
            "text": "『転倒の経』は、気づきが乏しいと、心やものの見方がゆがみ、四つの顛倒が生じると説きます。無常を常住と思い、苦を楽と思い、無我を我と思い、そして、不浄を清浄だと思ってしまうのです。"
          }
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  3
                ],
                "focus": "四つの顛倒"
              }
            ],
            "source": "AN4.49〈転倒の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "無常において、常住の表象ある者たち、そして、苦痛において、安楽の表象ある者たち、さらに、無我において、『自己である』と〔表象ある者たち〕、不浄において、浄美の表象ある者たちは、誤った見解に打破された有情たちであり、散乱した心の者たちであり、表象が離れる者たちである。",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 3,
            "sourceHref": "https://suttacentral.net/an4.49/jpn/kansai",
            "sourceLabel": "AN4.49〈転倒の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://suttacentral.net/an4.49",
            "originalSourceLabel": "パーリ原典 AN4.49｜SuttaCentral"
          }
        ],
        "artOverlay": [
          {
            "text": "四顛倒",
            "x": 43,
            "y": 42,
            "width": 22,
            "color": "black",
            "fontSizeCqw": 5,
            "align": "left"
          }
        ],
        "bakedText": "淨、常、樂、我",
        "summaryRows": [],
        "scrimOpacity": 0,
        "reference": "references/a020.jpg",
        "start": 20
      },
      {
        "id": "S09",
        "title": "浄顛倒",
        "image": "assets/IMG_0532.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "alt": "鏡に映る理想の白猫と薔薇",
        "paragraphs": [
          {
            "id": "S09-P01",
            "text": "不浄なものを清浄だと思う顛倒とは、どのようなものでしょう。"
          },
          {
            "id": "S09-P02",
            "text": "おしゃれ好きなこの小猫は、鏡に映る、ふわふわで、しみ一つない毛並みを毎日眺め、「僕の体は、なんて清らかで、完璧で、いつまでも変わらないんだろう」と心から思っています。"
          },
          {
            "id": "S09-P03",
            "text": "私たちは、目の前の体を、一つにまとまった清らかな存在だと思いがちです。でも、心のピンク色のフィルターによって、この体が、さまざまな不浄の要素から、一時的に組み立てられた器であることを忘れてしまいます。"
          },
          {
            "id": "S09-P04",
            "text": "この思い違いをほどくため、仏陀は身念処の次の段階に、細やかに観察するための小さな解剖刀を残してくださいました。"
          },
          {
            "id": "S09-P05",
            "text": "さあ、小猫と一緒に、この精巧な器をほどき、体の奥にある本当の姿を見てみましょう。"
          }
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "不浄を浄美と思うこと"
              }
            ],
            "source": "AN4.49〈転倒の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "無常において、常住の表象ある者たち、そして、苦痛において、安楽の表象ある者たち、さらに、無我において、『自己である』と〔表象ある者たち〕、不浄において、浄美の表象ある者たちは、誤った見解に打破された有情たちであり、散乱した心の者たちであり、表象が離れる者たちである。",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/an4.49/jpn/kansai",
            "sourceLabel": "AN4.49〈転倒の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://suttacentral.net/an4.49",
            "originalSourceLabel": "パーリ原典 AN4.49｜SuttaCentral"
          }
        ],
        "artOverlay": [
          {
            "text": "浄顛倒",
            "x": 59,
            "y": 13,
            "width": 22,
            "color": "black",
            "fontSizeCqw": 5,
            "align": "left"
          }
        ],
        "bakedText": "無主要教學文字",
        "summaryRows": [],
        "scrimOpacity": 0,
        "reference": "references/a023.jpg",
        "start": 24
      },
      {
        "id": "S10",
        "title": "観身不浄：四界",
        "image": "assets/A6D74077-1A27-421A-AACD-F417404038BE.png",
        "dimensions": [
          1672,
          941
        ],
        "alt": "鏡に映る骨・液体・温かさ・空気の流れ",
        "paragraphs": [
          {
            "id": "S10-P01",
            "text": "私たちの脳は、この体がいつまでも変わらず、完璧なものだと思い込みます。"
          },
          {
            "id": "S10-P02",
            "text": "けれども、気づきの鏡を通して見ると、自然の部品で組み立てられた不思議な世界が現れます。頭から足まで、温かさを守る毛や皮膚があり、体を支える骨や筋肉があります。見えない体内では、心臓、肝臓、脾臓、肺、腎臓などの臓器が、せっせと働いています。涙も、汗も、唾液も、血液も、この体に欠かせない、流れる部品なのです。"
          },
          {
            "id": "S10-P03",
            "text": "仏陀は、複雑に見えるこれらの部品も、四つの大きな要素が一時的に集まったものだと教えます。硬い骨や爪は「地」、流れる血や水分は「水」。働きを保つ体温は「火」、吸ったり吐いたりして体の中を通る息は「風」です。"
          },
          {
            "id": "S10-P04",
            "text": "体は汗をかき、病気になり、いつか年をとります。それがよく見えたとき、小猫はかえってほっとして、笑いました。見た目を完璧にしようと、もう思い悩まなくてよいのです。この体は、自然がしばらく貸してくれている、不思議な上着にすぎないとわかったからです。"
          }
        ],
        "quotes": [
          {
            "quoteId": "Q05",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "さまざまな不浄に満ちる体の観察と、体の部分の列挙"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、さらに、また、他に、比丘が、まさしく、この身体を、足の裏から上に、髪の頂から下に、皮膚を極限とし、種々なる流儀の不浄物に満ちているものと〔あるがままに〕注視します。『この身体には、諸々の髪と諸々の毛と諸々の爪と諸々の歯と皮膚と肉と腱と骨と骨髄と腎臓と心臓と肝臓と肋膜と脾臓と肺臓と腸と腸間膜と胃物と糞と胆汁と痰と膿と血と汗と脂肪と涙と膏と唾液と鼻水と髄液と尿が存在する』と。",
            "evidenceFrames": [
              "references/scripture-proof/a028.jpg"
            ],
            "afterParagraph": 2,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳MA98全体の平行経。身体の部分の列挙と順序には漢訳との違いがあります。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          },
          {
            "quoteId": "Q06",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  3,
                  4
                ],
                "focus": "地・水・火・風の界と、内と外の体の観察"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、さらに、また、他に、比丘が、まさしく、この身体を、止住しているとおりに、作為されたとおりに、界域（界）〔の観点〕から、〔あるがままに〕注視します。『この身体において、地の界域と水の界域と火の界域と風の界域が存在する』と。\n\nかくのごとく、あるいは、内に、身体における身体の随観ある者として〔世に〕住み……略……。比丘たちよ、このようにもまた、まさに、比丘は、身体における身体の随観ある者として〔世に〕住みます。",
            "evidenceFrames": [
              "references/scripture-proof/a031.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳MA98のこの引用は地・水・火・風・空・識の六界を挙げます。以下のMN10は地・水・火・風の四界を挙げています。両者の列挙を同一とはしていません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "artOverlay": [
          {
            "text": "観身不浄",
            "x": 54,
            "y": 6,
            "width": 30,
            "color": "black",
            "fontSizeCqw": 5,
            "align": "left"
          }
        ],
        "bakedText": "骨架（地）、液體（水）、溫暖（火）、氣流（風）",
        "summaryRows": [],
        "scrimOpacity": 0,
        "reference": "references/a028.jpg",
        "start": 30
      },
      {
        "id": "S11",
        "title": "観身不浄：変わりゆく譬え",
        "image": "assets/IMG_0541.jpeg",
        "dimensions": [
          1376,
          768
        ],
        "alt": "林檎が実り、傷み、分解され、大地に帰る六つの場面",
        "paragraphs": [
          {
            "id": "S11-P01",
            "text": "完璧な状態は永遠に続くと思いがちです。でも、この林檎を見てください。赤く実った姿から、青紫色に膨れ、やがて割れて、腐って汁が流れます。虫や鳥がついばみ、甘さも消え、白骨のような、ひとりぼっちの芯だけが残ります。最後には土となり、すっかり大地に帰っていきます。"
          },
          {
            "id": "S11-P02",
            "text": "仏陀がこの過程を見つめるよう教えるのは、世界を嫌わせるためではありません。私たちも自分に引き寄せて観るのです。体あるものは、いずれ自然のこの法則に従い、散り去っていくのだ、と。"
          },
          {
            "id": "S11-P03",
            "text": "その事実が本当に見えると、見た目の完璧さをむやみに求める思いがほどけ、老いや死への恐れもやわらいでいきます。"
          },
          {
            "id": "S11-P04",
            "text": "呼吸し、四つの要素が一時的に集まっているこの体に、心を落ち着けてみましょう。今ここへ帰るための、確かな錨が見つかります。これが、身念処です。"
          }
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4
                ],
                "focus": "見たものを自分に引き寄せ、この体も同じだと観る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "（７）比丘たちよ、さらに、また、他に、比丘が、それは、たとえば、また、墓所に捨てられた肉体を見るとします——白く、法螺貝の色に相似した、諸々の骨を。……略……（８）山積みされ、年を経た、諸々の骨を。……略……（９）腐敗し、細片の類の、諸々の骨を。彼は、まさしく、この身体に近しく集中します。『まさに、この身体もまた、このような法（性質）あるものであり、このような状態あるものであり、このような〔状態を〕超え行くことなきものである』と。",
            "evidenceFrames": [
              "references/scripture-proof/a036.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "artOverlay": [],
        "bakedText": "六格變化標題",
        "summaryRows": [],
        "scrimOpacity": 0,
        "reference": "references/a035.jpg",
        "start": 38
      },
      {
        "id": "S12",
        "title": "観受是苦",
        "image": "assets/IMG_0589.jpeg",
        "dimensions": [
          1374,
          768
        ],
        "alt": "楽しさを追い、苦を知り、解脱へ至る三つの場面",
        "paragraphs": [
          {
            "id": "S12-P01",
            "text": "左の小猫は、楽をめぐる顛倒のピンク色のフィルターに包まれています。ごちそうやほめ言葉を詰めた虹色の泡を抱きしめ、つかの間の感覚の楽しさを、永遠の幸せだと思い込んでいます。泡は、いつか消えてしまう性質だとは、まだ知りません。"
          },
          {
            "id": "S12-P02",
            "text": "ぱん！ 条件が変わると、真ん中の泡はたちまち割れ、冷たい雨雲となって、小猫をずぶぬれにしてしまいました。"
          },
          {
            "id": "S12-P03",
            "text": "受念処の大切なところは、感受に苦の性質があると観ること。楽しさも無常で、変わってしまうと勇気をもって見れば、感受の大波の中でも、はっきりした気づきのブレーキをかけられます。"
          },
          {
            "id": "S12-P04",
            "text": "本当の姿が見えた右の小猫は、もう夢中で泡を追いません。力を抜いて坐り、心には守りの光があります。外の風雨は続いていても、苦をありのままに知り、渇愛を断ち、四聖諦が示す、苦からの解脱を実現し、心の本当の自由を取り戻したのです。"
          }
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4
                ],
                "focus": "苦痛を安楽と思うこと"
              }
            ],
            "source": "AN4.49〈転倒の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "無常において、常住の表象ある者たち、そして、苦痛において、安楽の表象ある者たち、さらに、無我において、『自己である』と〔表象ある者たち〕、不浄において、浄美の表象ある者たちは、誤った見解に打破された有情たちであり、散乱した心の者たちであり、表象が離れる者たちである。",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/an4.49/jpn/kansai",
            "sourceLabel": "AN4.49〈転倒の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://suttacentral.net/an4.49",
            "originalSourceLabel": "パーリ原典 AN4.49｜SuttaCentral"
          }
        ],
        "artOverlay": [],
        "bakedText": "樂顛倒—以苦為樂；受念處—觀受是苦；四聖諦—離苦解脫",
        "summaryRows": [],
        "scrimOpacity": 0,
        "reference": "references/a041.jpg",
        "start": 43
      },
      {
        "id": "S13",
        "title": "楽受を、そのまま知る",
        "image": "assets/B403B03F-8A20-4FBA-AB70-792401ED5DFA.jpeg",
        "dimensions": [
          1681,
          935
        ],
        "alt": "缶詰への喜びを知るブレーキをかけ、鎖がほどける",
        "paragraphs": [
          {
            "id": "S13-P01",
            "text": "経文は、楽しい感受を感じているとき、その感受をそのまま知るよう説いています。毎日の暮らしでは、どうすればよいのでしょう。"
          },
          {
            "id": "S13-P02",
            "text": "左の絵では、大好きな特上の缶詰が現れると、小猫の目がハートに。楽しい感受が生じ、欲望の鎖に、すぐにつかまってしまいました。"
          },
          {
            "id": "S13-P03",
            "text": "すると、脳の自動操縦は、気づきを忘れさせ、「貪る心」まで呼び起こそうとします。"
          },
          {
            "id": "S13-P04",
            "text": "でも、その一瞬に、受念処は右の絵のような「ただ知る」ハンドブレーキを教えてくれます。心の中で静かに、「楽しい感受が生じた」と知るのです。"
          },
          {
            "id": "S13-P05",
            "text": "ぱちん！ 時間が止まり、鎖がほどけました。缶詰を楽しむことは、まだできます。でも、もう、その奴隷ではありません。"
          }
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "楽しい感受を、そのまま知る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、また、では、どのように、比丘は、諸々の感受における感受の随観ある者として〔世に〕住むのですか。比丘たちよ、ここに、比丘が、あるいは、安楽の感受（楽受）を感受しているなら、『〔わたしは〕安楽の感受を感受する』と覚知し、あるいは、苦痛の感受（苦受）を感受しているなら、『〔わたしは〕苦痛の感受を感受する』と覚知し、あるいは、苦でもなく楽でもない感受（不苦不楽受）を感受しているなら、『〔わたしは〕苦でもなく楽でもない感受を感受する』と覚知し、",
            "evidenceFrames": [
              "references/scripture-proof/a046.jpg",
              "references/scripture-proof/b002.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "artOverlay": [],
        "bakedText": "樂受生起、便知樂受生起、時間暫停、便知",
        "summaryRows": [],
        "scrimOpacity": 0,
        "reference": "references/a046.jpg",
        "start": 49
      },
      {
        "id": "S14",
        "title": "苦受を、そのまま知る",
        "image": "assets/662A414E-1B2E-4B67-B848-DD8528F029CB.jpeg",
        "dimensions": [
          1672,
          941
        ],
        "alt": "暴風雨の中、苦しい感受を知るブレーキをかける",
        "paragraphs": [
          {
            "id": "S14-P01",
            "text": "続いて経文は、苦しい感受を感じているとき、その感受をそのまま知るよう説きます。つらいときには、どうブレーキをかければよいのでしょう。"
          },
          {
            "id": "S14-P02",
            "text": "左の絵では、突然の大雨と雷に、小猫はずぶぬれ。心は、苦しい感受の鎖に、ぎゅっとつかまっています。"
          },
          {
            "id": "S14-P03",
            "text": "脳は思わず文句を言おうとし、怒りや恨みの心が、今にも動きだしそうです。"
          },
          {
            "id": "S14-P04",
            "text": "でも、怒りが爆発する前に、小猫は右の絵で、すばやく「ただ知る」ハンドブレーキを引きます。静かに、「苦しい感受が生じた」と知るのです。"
          },
          {
            "id": "S14-P05",
            "text": "ぱちん！ 時間が止まり、怒りの鎖がたちまちほどけました。外では雨が降り続いていても、心の空は、もう晴れています。"
          }
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "苦しい感受を、そのまま知る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、また、では、どのように、比丘は、諸々の感受における感受の随観ある者として〔世に〕住むのですか。比丘たちよ、ここに、比丘が、あるいは、安楽の感受（楽受）を感受しているなら、『〔わたしは〕安楽の感受を感受する』と覚知し、あるいは、苦痛の感受（苦受）を感受しているなら、『〔わたしは〕苦痛の感受を感受する』と覚知し、あるいは、苦でもなく楽でもない感受（不苦不楽受）を感受しているなら、『〔わたしは〕苦でもなく楽でもない感受を感受する』と覚知し、",
            "evidenceFrames": [
              "references/scripture-proof/a046.jpg",
              "references/scripture-proof/b002.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "artOverlay": [],
        "bakedText": "苦受生起、便知苦受生起、時間暫停、便知",
        "summaryRows": [],
        "scrimOpacity": 0,
        "reference": "references/b002.jpg",
        "start": 54
      },
      {
        "id": "S15",
        "title": "感受の図鑑",
        "image": "assets/D86791B4-6640-4FD4-BA5D-EF3E04B87F97.png",
        "dimensions": [
          1672,
          941
        ],
        "alt": "体と心、世俗と非俗、欲と離欲の三組の比較",
        "paragraphs": [
          {
            "id": "S15-P01",
            "text": "苦や楽の中でブレーキをかけることを覚えると、仏陀はさらに視点を近づけ、感受をもっと細かく見分ける、三つの組み合わせへと導いてくれます。"
          },
          {
            "id": "S15-P02",
            "text": "まず、この感受は体から生じたのか、心から生じたのかを見分けます。体と心の違いです。"
          },
          {
            "id": "S15-P03",
            "text": "感覚的な欲求が満たされた世俗の楽しみなのか。それとも、物欲を離れ、心が静まることから生じる、精神的な喜びなのか。"
          },
          {
            "id": "S15-P04",
            "text": "また、その喜びの奥には、「つかんで離したくない」という不安な欲望があるのでしょうか。それとも、見返りを求めない自由さがあるのでしょうか。欲があるか、離れているかの違いです。"
          },
          {
            "id": "S15-P05",
            "text": "どのような感受にも、小猫は図鑑に「ただ知る」の印を押します。はっきり見て、見分ければ、それは脳の一つの部品。もう、あなたを乗っ取ることはできません。"
          }
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "体と心の感受の分類"
              },
              {
                "paragraphs": [
                  3
                ],
                "focus": "世俗と非俗の感受の分類"
              },
              {
                "paragraphs": [
                  4,
                  5
                ],
                "focus": "欲と離欲を、そのまま知る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、また、では、どのように、比丘は、諸々の感受における感受の随観ある者として〔世に〕住むのですか。比丘たちよ、ここに、比丘が、あるいは、安楽の感受（楽受）を感受しているなら、『〔わたしは〕安楽の感受を感受する』と覚知し、あるいは、苦痛の感受（苦受）を感受しているなら、『〔わたしは〕苦痛の感受を感受する』と覚知し、あるいは、苦でもなく楽でもない感受（不苦不楽受）を感受しているなら、『〔わたしは〕苦でもなく楽でもない感受を感受する』と覚知し、あるいは、財貨を有する安楽（世俗の安楽）の感受を感受しているなら、『〔わたしは〕財貨を有する安楽の感受を感受する』と覚知し、あるいは、財貨なき安楽（非俗の安楽）の感受を感受しているなら、『〔わたしは〕財貨なき安楽の感受を感受する』と覚知し、あるいは、財貨を有する苦痛の感受を感受しているなら、『〔わたしは〕財貨を有する苦痛の感受を感受する』と覚知し、あるいは、財貨なき苦痛の感受を感受しているなら、『〔わたしは〕財貨なき苦痛の感受を感受する』と覚知し、あるいは、財貨を有する苦でもなく楽でもない感受を感受しているなら、『〔わたしは〕財貨を有する苦でもなく楽でもない感受を感受する』と覚知し、あるいは、財貨なき苦でもなく楽でもない感受を感受しているなら、『〔わたしは〕財貨なき苦でもなく楽でもない感受を感受する』と覚知します。",
            "evidenceFrames": [
              "references/scripture-proof/b006.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳MA98は身／心・食／無食・欲／無欲を列挙します。以下のMN10は世俗／非俗を含む九種の感受を挙げ、分類の文言と数は一致しません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "artOverlay": [],
        "bakedText": "覺的圖鑑；身與心、食與無食、欲與無欲；六幅圖說",
        "summaryRows": [],
        "scrimOpacity": 0,
        "reference": "references/b006.jpg",
        "start": 59
      },
      {
        "id": "S16",
        "title": "内と外の感受を観る",
        "image": "assets/236DF7C4-998F-425E-8C89-C3AE82F54330.png",
        "dimensions": [
          1672,
          941
        ],
        "alt": "小猫が内と外を観る二つの鏡を持つ",
        "paragraphs": [
          {
            "id": "S16-P01",
            "text": "気づきの透視鏡がくっきりしてくると、自分の心の波を内側から見つめられます。周りの状況が変わったときや、誰かが怒ったり、不安そうにしているときにも、表面だけではなく、その奥にある感受の波が見えてきます。"
          },
          {
            "id": "S16-P02",
            "text": "さまざまな感受の働きを前に、仏陀は経の結びで、少しずつ観ることを教えます。気づく力は、一足飛びには育ちません。"
          },
          {
            "id": "S16-P03",
            "text": "小さな一部分から始め、生じる感受の一つ一つを、少しずつ、深く見つめていくのです。"
          },
          {
            "id": "S16-P04",
            "text": "細やかな観察を続けられると、やみくもな感情の衝突に巻き込まれず、明晰さと思いやりをもって、感受に気づきを確立できます。"
          },
          {
            "id": "S16-P05",
            "text": "これが、知り、見て、明らかに理解するという、仏陀の教えです。少しずつ、ありのままに気づいていくことで、感受が見せる手品を見抜く智慧が育ちます。"
          }
        ],
        "quotes": [
          {
            "quoteId": "Q10",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1
                ],
                "focus": "内と外の感受を、感受として観る"
              },
              {
                "paragraphs": [
                  2,
                  3
                ],
                "focus": "少しずつ、感受を感受として観る"
              },
              {
                "paragraphs": [
                  4,
                  5
                ],
                "focus": "感受に気づきを確立し、知り、見て、明らかに理解する"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "かくのごとく、あるいは、内に、諸々の感受における感受の随観ある者として〔世に〕住み、あるいは、外に、諸々の感受における感受の随観ある者として〔世に〕住み、あるいは、内と外に、諸々の感受における感受の随観ある者として〔世に〕住みます。あるいは、諸々の感受において、集起の法（性質）の随観ある者として〔世に〕住み、あるいは、諸々の感受において、衰失の法（性質）の随観ある者として〔世に〕住み、あるいは、諸々の感受において、集起と衰失の法（性質）の随観ある者として〔世に〕住みます。また、あるいは、知あるためのみに、気づきあるためのみに、まさしく、そのかぎりにおいて、『諸々の感受が存在する』と、彼に、気づきが現起するところと成り、そして、依存なき者として〔世に〕住み、さらに、何であれ、世において、〔何も〕執取しません。比丘たちよ、このようにもまた、まさに、比丘は、諸々の感受における感受の随観ある者として〔世に〕住みます。",
            "evidenceFrames": [
              "references/scripture-proof/b011.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "「少少観」は漢訳MA98の表現です。以下はMN10の内・外の感受の観察の原文であり、「少少観」の日本語訳として関西訳に付け加えたものではありません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "artOverlay": [],
        "bakedText": "向內看、向外看、苦受、樂受、憂受、喜受",
        "summaryRows": [],
        "scrimOpacity": 0,
        "reference": "references/b011.jpg",
        "start": 64
      },
      {
        "id": "S17",
        "title": "心念処の観測所",
        "image": "assets/7DB731F6-CA65-4F5F-A665-5221D2194981.png",
        "dimensions": [
          1672,
          941
        ],
        "alt": "小猫が晴れや雨、嵐の心を観測する",
        "paragraphs": [
          {
            "id": "S17-P01",
            "text": "四念処の三つめの場所、「心念処」に来ました。まずは、客観的な気象観測員になってみましょう。"
          },
          {
            "id": "S17-P02",
            "text": "経の教えのとおり、欲望や怒りが生じたら、今は欲のある心、怒りのある心だと、そのまま記録します。煩悩が消えたら、今は欲のない心、怒りのない心だと、そのまま知ります。"
          }
        ],
        "quotes": [
          {
            "quoteId": "Q11",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "欲と怒りの有無を、ありのままに知る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、また、では、どのように、比丘は、心における心の随観ある者として〔世に〕住むのですか。比丘たちよ、ここに、比丘が、あるいは、貪欲を有する心を、『貪欲を有する心である』と覚知します。あるいは、貪欲を離れた心を、『貪欲を離れた心である』と覚知します。あるいは、憤怒を有する心を、『憤怒を有する心である』と覚知します。あるいは、憤怒を離れた心を、『憤怒を離れた心である』と覚知します。あるいは、迷妄を有する心を、『迷妄を有する心である』と覚知します。あるいは、迷妄を離れた心を、『迷妄を離れた心である』と覚知します。あるいは、退縮した心を、『退縮した心である』と覚知します。あるいは、散乱した心を、『散乱した心である』と覚知します。あるいは、莫大なる心を、『莫大なる心である』と覚知します。あるいは、莫大ならざる心を、『莫大ならざる心である』と覚知します。あるいは、有上なる心を、『有上なる心である』と覚知します。あるいは、無上なる心を、『無上なる心である』と覚知します。あるいは、定められた心を、『定められた心である』と覚知します。あるいは、定められていない心を、『定められていない心である』と覚知します。あるいは、解脱した心を、『解脱した心である』と覚知します。あるいは、解脱していない心を、『解脱していない心である』と覚知します。",
            "evidenceFrames": [
              "references/scripture-proof/b015.jpg"
            ],
            "afterParagraph": 2,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "artOverlay": [],
        "bakedText": "心念處觀測站、觀測重點清單",
        "summaryRows": [],
        "scrimOpacity": 0,
        "reference": "references/b015.jpg",
        "start": 70
      },
      {
        "id": "S18",
        "title": "観心無常",
        "image": "assets/B8B53DDC-3F80-45AF-A76C-09EBC836A630.jpeg",
        "dimensions": [
          1672,
          941
        ],
        "alt": "猿がとげの蔓や果物をつかむ二つの場面",
        "paragraphs": [
          {
            "id": "S18-P01",
            "text": "観測を続けていると、散らばった心や、集中した心は、いったいどこから来るのだろう、と気になってきます。"
          },
          {
            "id": "S18-P02",
            "text": "心は、森をさまよう猿のようなものです。枝をつかみ、一つを離しては別の一つをつかみ、少しも休みません。その枝は、外にあるさまざまな条件や状況です。"
          },
          {
            "id": "S18-P03",
            "text": "嫌な状況を心がつかむと怒りが生じ、好きな状況をつかむと欲望が生じます。条件が過ぎ去り、心が手を離すと、その煩悩や欲望も、それに従って消えていきます。"
          },
          {
            "id": "S18-P04",
            "text": "私たちの心は、このように、さまざまな条件に従って、生じ、消え、また生じるのです。"
          },
          {
            "id": "S18-P05",
            "text": "条件によって動くこの猿がよく見えれば、常住だと思う顛倒を破れます。心を、固定された実体だと考えがちですが、本当は、変わらない心が一つあるわけではなく、状況に従って、すばやく生じては消える、無数の状態があるのです。"
          },
          {
            "id": "S18-P06",
            "text": "「心を観て、その無常を知る」とは、心が条件によって生じ、消える様子を見ることです。条件は続いていても、本当の姿を見たあなたは、もう振り回されません。これが、心念処の自由です。"
          }
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5,
                  6
                ],
                "focus": "生起・消滅・その両方を観る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "あるいは、心において、集起の法（性質）の随観ある者として〔世に〕住み、あるいは、心において、衰失の法（性質）の随観ある者として〔世に〕住み、あるいは、心において、集起と衰失の法（性質）の随観ある者として〔世に〕住みます。",
            "evidenceFrames": [
              "references/scripture-proof/b019.jpg"
            ],
            "afterParagraph": 6,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳EA12.1全体の平行経。ここでは心の集起と衰失を観るMN10の箇所を引用しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『増一阿含経』第12品第1経（大正蔵 T02n0125）｜東京大学SAT",
            "originalTaishoId": "T02n0125"
          },
          {
            "quoteId": "Q15",
            "relation": "他場面を補う対照（この場面の下部字幕ではありません）",
            "mappings": [
              {
                "paragraphs": [
                  2,
                  3,
                  4
                ],
                "focus": "枝をつかんで移る猿と、心・意・識の生起と消滅"
              }
            ],
            "source": "SN12.61〈無聞の者の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、しかしながら、すなわち、まさに、この、『心』ともまた〔説かれ〕、『意』ともまた〔説かれ〕、『識知〔作用〕』ともまた説かれるものがあり、それは、そして、夜には、さらに、昼には、まさしく、他なるものとして生起し、他なるものとして止滅します。比丘たちよ、それは、たとえば、また、猿が、林のなかや森のなかを歩みつつ、枝を掴み、それを解き放っては、他のものを掴み、それを解き放っては、他のものを掴むように、比丘たちよ、まさしく、このように、まさに、すなわち、まさに、この、『心』ともまた〔説かれ〕、『意』ともまた〔説かれ〕、『識知〔作用〕』ともまた説かれるものがあり、それは、そして、夜には、さらに、昼には、まさしく、他なるものとして生起し、他なるものとして止滅します。",
            "evidenceFrames": [
              "references/scripture-proof/b034.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/sn12.61/jpn/kansai",
            "sourceLabel": "SN12.61〈無聞の者の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第289経（大正蔵 T02n0099）｜東京大学SAT",
            "originalTaishoId": "T02n0099"
          }
        ],
        "artOverlay": [
          {
            "text": "観心無常",
            "x": 39,
            "y": 40,
            "width": 25,
            "color": "white",
            "fontSizeCqw": 5,
            "align": "left"
          }
        ],
        "bakedText": "怒氣升起；喜悅生起；兩格副標",
        "summaryRows": [],
        "scrimOpacity": 0,
        "reference": "references/b020.jpg",
        "start": 72
      },
      {
        "id": "S19",
        "title": "法念処：五蓋を見分ける",
        "image": "assets/95D90BB7-2405-4DCC-BAA1-20C484761D9E.png",
        "dimensions": [
          1672,
          941
        ],
        "alt": "五つの小さな怪物が小猫を囲む",
        "paragraphs": [
          {
            "id": "S19-P01",
            "text": "四念処の最後の場所、「法念処」に来ました。"
          },
          {
            "id": "S19-P02",
            "text": "小猫の気づく力は、とても鋭くなりました。本当の心の清浄と解脱へ、進もうとしています。"
          },
          {
            "id": "S19-P03",
            "text": "けれども、道の前に立ちはだかるのは、心の迷路にいる五つの敵役。仏陀は「五蓋」と呼びました。厚いふたのように、智慧の光を覆ってしまうのです。"
          },
          {
            "id": "S19-P04",
            "text": "しがみついて離さない「欲望」、かっと燃え上がる「怒り」、眠く重くなる「昏沈と眠気」、そわそわして悔やむ「掉挙と後悔」、そして、分かれ道でためらい、修行を疑う「疑い」です。"
          },
          {
            "id": "S19-P05",
            "text": "この五匹の小さな怪物が、いつも、今ここへ帰る道をふさいでいます。"
          }
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "欲・怒り・眠気・掉挙と後悔・疑い、およびその生起と消滅"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、ここに、比丘が、あるいは、内に、欲望〔の対象〕にたいする欲〔の思い〕（欲貪）が存在しているのを、『わたしの内に、欲望〔の対象〕にたいする欲〔の思い〕が存在する』と覚知します。あるいは、内に、欲望〔の対象〕にたいする欲〔の思い〕が存在していないのを、『わたしの内に、欲望〔の対象〕にたいする欲〔の思い〕が存在しない』と覚知します。さらに、すなわち、〔いまだ〕生起していない欲望〔の対象〕にたいする欲〔の思い〕の生起が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕生起した欲望〔の対象〕にたいする欲〔の思い〕の捨棄が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕捨棄した欲望〔の対象〕にたいする欲〔の思い〕の未来に生起なきことが有るとおりに、そして、それを覚知します。\n\nあるいは、内に、憎悪〔の思い〕（瞋恚）が存在しているのを、『わたしの内に、憎悪〔の思い〕が存在する』と覚知します。\n\nあるいは、内に、〔心の〕沈滞と眠気（昏沈睡眠）が存在しているのを、『わたしの内に、〔心の〕沈滞と眠気が存在する』と覚知します。\n\nあるいは、内に、〔心の〕高揚と悔恨（掉挙悪作）が存在しているのを、『わたしの内に、〔心の〕高揚と悔恨が存在する』と覚知します。\n\nあるいは、内に、疑惑〔の思い〕（疑）が存在しているのを、『わたしの内に、疑惑〔の思い〕が存在する』と覚知します。あるいは、内に、疑惑〔の思い〕が存在していないのを、『わたしの内に、疑惑〔の思い〕が存在しない』と覚知します。さらに、すなわち、〔いまだ〕生起していない疑惑〔の思い〕の生起が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕生起した疑惑〔の思い〕の捨棄が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕捨棄した疑惑〔の思い〕の未来に生起なきことが有るとおりに、そして、それを覚知します。",
            "evidenceFrames": [
              "references/scripture-proof/b025.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "五蓋の箇所から抜粋。欲貪と疑についての全文、および中間の三蓋の最初の文を、原文のまま示しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "artOverlay": [
          {
            "text": "貪欲",
            "x": 13,
            "y": 51,
            "width": 13,
            "color": "black",
            "fontSizeCqw": 5,
            "align": "left"
          },
          {
            "text": "瞋恚",
            "x": 28,
            "y": 38,
            "width": 13,
            "color": "black",
            "fontSizeCqw": 5,
            "align": "left"
          },
          {
            "text": "昏沈",
            "x": 46,
            "y": 25,
            "width": 13,
            "color": "black",
            "fontSizeCqw": 5,
            "align": "left"
          },
          {
            "text": "掉挙・後悔",
            "x": 63,
            "y": 38,
            "width": 13,
            "color": "black",
            "fontSizeCqw": 5,
            "align": "left"
          },
          {
            "text": "疑い",
            "x": 83,
            "y": 51,
            "width": 8,
            "color": "black",
            "fontSizeCqw": 5,
            "align": "left"
          }
        ],
        "bakedText": "原圖沒有五蓋名稱",
        "summaryRows": [],
        "scrimOpacity": 0,
        "reference": "references/b025.jpg",
        "start": 80
      },
      {
        "id": "S20",
        "title": "法念処：七覚支",
        "image": "assets/9BFFC0D8-7F5B-4FDB-AA41-0022B5F476DB.jpeg",
        "dimensions": [
          1672,
          941
        ],
        "alt": "七覚支の七色の光と守りの光",
        "paragraphs": [
          {
            "id": "S20-P01",
            "text": "この五つの敵役に、怒りで立ち向かう必要はないと、仏陀は教えます。"
          },
          {
            "id": "S20-P02",
            "text": "欲望や疑いが生じたら、小猫は静かに見つめ、「あ、小さな敵役が現れた」と知ります。消えたときも、そのまま「あ、いなくなった」と気づきます。"
          },
          {
            "id": "S20-P03",
            "text": "同時に、小猫は、心の中の解毒剤、「七覚支」を灯しました。"
          },
          {
            "id": "S20-P04",
            "text": "揺るがない「念」、よく見分ける「択法」、あきらめない「精進」、湧き上がる「喜」、心身が軽やかになる「軽安」、安定した「定」、偏りのない「捨」です。"
          },
          {
            "id": "S20-P05",
            "text": "この七つの目覚めの道具が輝くと、心は初禅から第四禅へと、深い清浄に入っていきます。五匹の怪物は、すっかり見抜かれたと知り、光の中で、害のない煙となって消えていきました。"
          }
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "relation": "前場面の引用を受ける対照（この場面の下部字幕ではありません）",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "内なる欲の有無と、生起した欲の消滅"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、ここに、比丘が、あるいは、内に、欲望〔の対象〕にたいする欲〔の思い〕（欲貪）が存在しているのを、『わたしの内に、欲望〔の対象〕にたいする欲〔の思い〕が存在する』と覚知します。あるいは、内に、欲望〔の対象〕にたいする欲〔の思い〕が存在していないのを、『わたしの内に、欲望〔の対象〕にたいする欲〔の思い〕が存在しない』と覚知します。さらに、すなわち、〔いまだ〕生起していない欲望〔の対象〕にたいする欲〔の思い〕の生起が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕生起した欲望〔の対象〕にたいする欲〔の思い〕の捨棄が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕捨棄した欲望〔の対象〕にたいする欲〔の思い〕の未来に生起なきことが有るとおりに、そして、それを覚知します。\n\nあるいは、内に、憎悪〔の思い〕（瞋恚）が存在しているのを、『わたしの内に、憎悪〔の思い〕が存在する』と覚知します。\n\nあるいは、内に、〔心の〕沈滞と眠気（昏沈睡眠）が存在しているのを、『わたしの内に、〔心の〕沈滞と眠気が存在する』と覚知します。\n\nあるいは、内に、〔心の〕高揚と悔恨（掉挙悪作）が存在しているのを、『わたしの内に、〔心の〕高揚と悔恨が存在する』と覚知します。\n\nあるいは、内に、疑惑〔の思い〕（疑）が存在しているのを、『わたしの内に、疑惑〔の思い〕が存在する』と覚知します。あるいは、内に、疑惑〔の思い〕が存在していないのを、『わたしの内に、疑惑〔の思い〕が存在しない』と覚知します。さらに、すなわち、〔いまだ〕生起していない疑惑〔の思い〕の生起が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕生起した疑惑〔の思い〕の捨棄が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕捨棄した疑惑〔の思い〕の未来に生起なきことが有るとおりに、そして、それを覚知します。",
            "evidenceFrames": [
              "references/scripture-proof/b025.jpg"
            ],
            "afterParagraph": 2,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "五蓋の箇所から抜粋。欲貪と疑についての全文、および中間の三蓋の最初の文を、原文のまま示しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          },
          {
            "quoteId": "Q14",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  3,
                  4,
                  5
                ],
                "focus": "念・択法・精進・喜・軽安・定・捨を育て、広げる"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、さらに、また、他に、比丘が、七つの覚りの支分（七覚支）において、諸々の法（性質）における法（性質）の随観ある者として〔世に〕住みます。比丘たちよ、また、では、どのように、比丘は、七つの覚りの支分において、諸々の法（性質）における法（性質）の随観ある者として〔世に〕住むのですか。比丘たちよ、ここに、比丘が、あるいは、内に、気づきという正覚の支分（念覚支）が存在しているのを、『わたしの内に、気づきという正覚の支分が存在する』と覚知します。あるいは、内に、気づきという正覚の支分が存在していないのを、『わたしの内に、気づきという正覚の支分が存在しない』と覚知します。さらに、すなわち、〔いまだ〕生起していない気づきという正覚の支分の生起が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕生起した気づきという正覚の支分の修行の円満成就が有るとおりに、そして、それを覚知します。\n\nあるいは、内に、法（真理）の判別という正覚の支分（択法覚支）が存在しているのを、『わたしの内に、法（真理）の判別という正覚の支分が存在する』と覚知します。\n\nあるいは、内に、精進という正覚の支分（精進覚支）が存在しているのを、『わたしの内に、精進という正覚の支分が存在する』と覚知します。\n\nあるいは、内に、喜悦という正覚の支分（喜覚支）が存在しているのを、『わたしの内に、喜悦という正覚の支分が存在する』と覚知します。\n\nあるいは、内に、静息という正覚の支分（軽安覚支）が存在しているのを、『わたしの内に、静息という正覚の支分が存在する』と覚知します。\n\nあるいは、内に、禅定という正覚の支分（定覚支）が存在しているのを、『わたしの内に、禅定という正覚の支分が存在する』と覚知します。\n\nあるいは、内に、放捨という正覚の支分（捨覚支）が存在しているのを、『わたしの内に、放捨という正覚の支分が存在する』と覚知します。あるいは、内に、放捨という正覚の支分が存在していないのを、『わたしの内に、放捨という正覚の支分が存在しない』と覚知します。さらに、すなわち、〔いまだ〕生起していない放捨という正覚の支分の生起が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕生起した放捨という正覚の支分の修行の円満成就が有るとおりに、そして、それを覚知します。",
            "evidenceFrames": [
              "references/scripture-proof/b030.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "七覚支の箇所から抜粋。念と捨の全文、および中間の五覚支の最初の文を、原文のまま示しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "artOverlay": [],
        "bakedText": "1念、2擇法、3精進、4喜、5息、6定、7捨",
        "summaryRows": [],
        "scrimOpacity": 0,
        "reference": "references/b030.jpg",
        "start": 86
      },
      {
        "id": "S21",
        "title": "とげの蔓を手放す",
        "image": "assets/3DF2D5E4-25B8-47F8-B159-56DD4189763D.jpeg",
        "dimensions": [
          1536,
          864
        ],
        "alt": "猿が蔓をつかむ場面と、離して蓮に立つ場面",
        "paragraphs": [
          {
            "id": "S21-P01",
            "text": "ここで、小猫は、人生のさらに深いところを見通します。"
          },
          {
            "id": "S21-P02",
            "text": "左の絵を見てください。心が嫌なとげの蔓をむやみにつかむと、条件によって、苦しみや怒りが生じます。右の絵では、心が手を離し、清らかな蓮に落ち着くと、条件によって、怒りが消えていきます。"
          },
          {
            "id": "S21-P03",
            "text": "煩悩も、清らかさも、ただ、さまざまな条件に従って、生じては消えているのです……。"
          }
        ],
        "quotes": [
          {
            "quoteId": "Q15",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3
                ],
                "focus": "心・意・識が、異なるものとして生じ、消える"
              }
            ],
            "source": "SN12.61〈無聞の者の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、しかしながら、すなわち、まさに、この、『心』ともまた〔説かれ〕、『意』ともまた〔説かれ〕、『識知〔作用〕』ともまた説かれるものがあり、それは、そして、夜には、さらに、昼には、まさしく、他なるものとして生起し、他なるものとして止滅します。比丘たちよ、それは、たとえば、また、猿が、林のなかや森のなかを歩みつつ、枝を掴み、それを解き放っては、他のものを掴み、それを解き放っては、他のものを掴むように、比丘たちよ、まさしく、このように、まさに、すなわち、まさに、この、『心』ともまた〔説かれ〕、『意』ともまた〔説かれ〕、『識知〔作用〕』ともまた説かれるものがあり、それは、そして、夜には、さらに、昼には、まさしく、他なるものとして生起し、他なるものとして止滅します。",
            "evidenceFrames": [
              "references/scripture-proof/b034.jpg"
            ],
            "afterParagraph": 3,
            "sourceHref": "https://suttacentral.net/sn12.61/jpn/kansai",
            "sourceLabel": "SN12.61〈無聞の者の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第289経（大正蔵 T02n0099）｜東京大学SAT",
            "originalTaishoId": "T02n0099"
          }
        ],
        "artOverlay": [],
        "bakedText": "怒氣升起、怒氣消融；兩格副標",
        "summaryRows": [],
        "scrimOpacity": 0,
        "reference": "references/b034.jpg",
        "start": 91
      },
      {
        "id": "S22",
        "title": "観法無我",
        "image": "assets/45459DE4-E662-49FB-81B6-B914997A03C9.png",
        "dimensions": [
          1672,
          941
        ],
        "alt": "小猫が仮面を外すと、内側に星空が広がる",
        "paragraphs": [
          {
            "id": "S22-P01",
            "text": "では、煩悩や清らかさをもつと、ずっと思い込んできた、その「私」は、どこにいるのでしょう。"
          },
          {
            "id": "S22-P02",
            "text": "私たちは、「私の苦しみ、私の性格、私の体」と固く思い込みます。それが、最後の強敵、我をめぐる顛倒です。"
          },
          {
            "id": "S22-P03",
            "text": "法念処では、仏法が本当の姿を示します。世の生起をありのままに観る者には、世は存在しないという見解は生じず、世の止滅をありのままに観る者には、世は存在するという見解は生じません。"
          },
          {
            "id": "S22-P04",
            "text": "心の働きは、条件が織りなす舞台劇にすぎません。すべてを操る、変わらない「私」がいるのではないのです。"
          },
          {
            "id": "S22-P05",
            "text": "法を観て無我を知ると、この「私」への執着も、はっきり見破られます。"
          }
        ],
        "quotes": [
          {
            "quoteId": "Q16",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "世界の生起と消滅をありのままに観て、有と無の見解を離れる"
              }
            ],
            "source": "SN22.90〈チャンナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "カッチャーナよ、世の集起を、まさに、事実のとおりに、正しい智慧によって見ている者には、すなわち、世において存在なきことは、それは有りません。カッチャーナよ、世の止滅を、まさに、事実のとおりに、正しい智慧によって見ている者には、すなわち、世において存在あることは、それは有りません。",
            "evidenceFrames": [
              "references/scripture-proof/b037.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/sn22.90/jpn/kansai",
            "sourceLabel": "SN22.90〈チャンナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第262経（大正蔵 T02n0099）｜東京大学SAT",
            "originalTaishoId": "T02n0099"
          }
        ],
        "artOverlay": [
          {
            "text": "観法無我",
            "x": 47,
            "y": 39,
            "width": 25,
            "color": "white",
            "fontSizeCqw": 5,
            "align": "left"
          }
        ],
        "bakedText": "無主要教學文字",
        "summaryRows": [],
        "scrimOpacity": 0,
        "reference": "references/b037.jpg",
        "start": 95
      },
      {
        "id": "S23",
        "title": "牛を見守り、田を守る",
        "image": "assets/CED3CE88-8343-4D7A-870F-4B2FAD34E1CA.png",
        "dimensions": [
          1672,
          941
        ],
        "alt": "収穫前の田へ牛が入らないよう、牛飼いが守る",
        "paragraphs": [
          {
            "id": "S23-P01",
            "text": "身・受・心・法の四つの章を聞くと、修行とは、一生、気を張り詰めなければならない、疲れることなのだろうか、と思うかもしれません。"
          },
          {
            "id": "S23-P02",
            "text": "仏陀は牛飼いにたとえます。春、穀物を収穫する前、牛飼いは絶えず気を配り、気づきの杖で、暴れる心が誘惑の田に入り、善くない思いが暮らしを踏み荒らすのを防ぎます。修行の初めには、この注意深さと守りが必要です。"
          }
        ],
        "quotes": [
          {
            "quoteId": "Q17",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "杖で牛を防ぐように、善くない思いを受けず、断ち、除き、手放す"
              }
            ],
            "source": "MN19〈二種の思考の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、それは、たとえば、また、〔四つの〕雨期〔の月〕の最後の月となり、秋の時分の農繁期に、牛飼いが、牛たちを守っているようなものです。彼は、それらの牛たちを、そこかしこにおいて、棒によって打ち、逆に打ち、押さえ付け、防ぎ守ります。それは、何を因とするのですか。比丘たちよ、なぜなら、その牛飼いは、それ（牛の放置）を因縁として、あるいは、殴打を、あるいは、結縛を、あるいは、収奪を、あるいは、難詰を、見るからです。比丘たちよ、まさしく、このように、まさに、わたしは、諸々の善ならざる法（性質）の危険と卑賎と汚染を、諸々の善なる法（性質）の離欲と福利と浄化の側面を、見ました。",
            "evidenceFrames": [
              "references/scripture-proof/b040.jpg"
            ],
            "afterParagraph": 2,
            "sourceHref": "https://suttacentral.net/mn19/jpn/kansai",
            "sourceLabel": "MN19〈二種の思考の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳MA102全体の平行経。絵本の季節は物語上の表現です。MN19のこの箇所は雨期の最後の月、秋の農繁期を挙げます。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第102経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "artOverlay": [],
        "bakedText": "無主要教學文字",
        "summaryRows": [],
        "scrimOpacity": 0,
        "reference": "references/b041.jpg",
        "start": 100
      },
      {
        "id": "S24",
        "title": "収穫後の安らぎ",
        "image": "assets/D36D3E3A-5B66-4701-B27C-42DF12C06155.png",
        "dimensions": [
          1672,
          940
        ],
        "alt": "収穫後、牛たちが落ち着き、小猫が木陰で休む",
        "paragraphs": [
          {
            "id": "S24-P01",
            "text": "けれども、張り詰めて守り続けることが、修行の終着点ではありません。"
          },
          {
            "id": "S24-P02",
            "text": "秋になり、穀物がすべて刈り取られると、田は何もない広がりになります。もう、踏み荒らされるものはありません。牛飼いは、握りしめていた杖を置き、静かな牛たちを、広い野に安心して任せます。自分は木陰で涼み、ゆったり横になるのです。"
          },
          {
            "id": "S24-P03",
            "text": "これが、四念処の修行が満ちた姿です。気づきを重ね、貪り・怒り・迷いという善くない法を断つと、心の田は、もとの清らかさを取り戻します。"
          },
          {
            "id": "S24-P04",
            "text": "もう、無理に戦ったり、力で操ったりする必要はありません。収穫後の田のように、心は広がり、くつろぎ、手放していきます。"
          },
          {
            "id": "S24-P05",
            "text": "ただ今ここに落ち着き、本当の涅槃と自由を、静かに味わうのです。"
          }
        ],
        "quotes": [
          {
            "quoteId": "Q18",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "牛は群れにいる。離欲・無恚・無害の思いと、法に随う実践"
              }
            ],
            "source": "MN19〈二種の思考の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、それは、たとえば、また、〔四つの〕夏〔の月〕の最後の月となり、全ての作物が村の外れに運び込まれたとき、牛飼いが、牛たちを守っているようなものです。彼には、あるいは、木の根元に赴き、あるいは、野外に赴き、まさしく、気づきによって為すべきことが有ります。『これらの牛たちがいる』と。比丘たちよ、まさしく、このように、まさに、気づきによって為すべきことが有ります。『これらの法（性質）がある』と。",
            "evidenceFrames": [
              "references/scripture-proof/b044.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn19/jpn/kansai",
            "sourceLabel": "MN19〈二種の思考の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳MA102全体の平行経。絵本は秋の収穫後として描きますが、以下のMN19は夏の最後の月、収穫物を運び込んだ後の場面です。季節の相違を同一化していません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第102経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "artOverlay": [],
        "bakedText": "無主要教學文字",
        "summaryRows": [],
        "scrimOpacity": 0,
        "reference": "references/b045.jpg",
        "start": 103
      },
      {
        "id": "S25",
        "title": "四念処のまとめ",
        "image": "assets/D36D3E3A-5B66-4701-B27C-42DF12C06155.png",
        "dimensions": [
          1672,
          940
        ],
        "alt": "落ち着いた牛の絵に、暗い幕と四行のまとめを重ねる",
        "paragraphs": [],
        "quotes": [],
        "artOverlay": [],
        "bakedText": "無主要教學文字",
        "summaryRows": [
          "身の観察：呼吸・歩く、立つ、坐る、臥す・四界の観察・不浄の観察・死体の観察 →「浄」の顛倒を破る（観身不浄）",
          "感受の観察：三受を知り、体と心、世俗と非俗、欲と離欲を見分ける。→「楽」の顛倒を破る（観受是苦）",
          "心の観察：貪り・怒り・迷いの有無という心の天気に気づき、条件による生起と消滅を見抜く。→「常」の顛倒を破る（観心無常）",
          "法の観察：七覚支の光を灯し、自己への執着を打ち破る。→「我」の顛倒を破る（観法無我）"
        ],
        "scrimOpacity": 0.65,
        "reference": "references/b048.jpg",
        "start": 109
      }
    ],
    "pages": [
      {
        "scene": "S01",
        "title": "研究のはじまり",
        "paragraphId": "S01-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "ハーバード大学の有名な研究に、「心がさまよっていると、人は幸せではない」という報告があります。"
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/76AE6FE5-595C-4432-8012-5F6F3C5F23F2.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S01",
        "title": "研究のはじまり",
        "paragraphId": "S01-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "私たちは、楽しむことや休むことで幸せになり、仕事や家事のような苦手なことを避ければよい、と考えがちです。"
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/76AE6FE5-595C-4432-8012-5F6F3C5F23F2.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S01",
        "title": "研究のはじまり",
        "paragraphId": "S01-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "でも、データが教えるのは別のこと。退屈な仕事でも今ここに集中している人のほうが、机の前で休暇の計画に心を飛ばしている人より幸せなのです。"
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/76AE6FE5-595C-4432-8012-5F6F3C5F23F2.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S01",
        "title": "研究のはじまり",
        "paragraphId": "S01-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "つまり、正念をもち、今を生きることは、日々の幸福を高めるための、とても効果的で、お金もほとんどかからない方法なのです。"
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/76AE6FE5-595C-4432-8012-5F6F3C5F23F2.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S02",
        "title": "早送りしたいお父さん",
        "paragraphId": "S02-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "慌ただしい現代の暮らしの中で、脳は自分を守ろうと、今ここから逃れる二つのモードを身につけました。"
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/E91F2803-66D8-4CEE-A752-EB17F52DDBA9.png",
        "dimensions": [
          1665,
          945
        ]
      },
      {
        "scene": "S02",
        "title": "早送りしたいお父さん",
        "paragraphId": "S02-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "一つめは「タイムマシン・モード」。心を過去や未来へと飛ばしてしまいます。"
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/E91F2803-66D8-4CEE-A752-EB17F52DDBA9.png",
        "dimensions": [
          1665,
          945
        ]
      },
      {
        "scene": "S02",
        "title": "早送りしたいお父さん",
        "paragraphId": "S02-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "たとえば子どもが騒ぐと、疲れきって「早く大きくなって」と思ってしまう。脳の早送りボタンを押すように、未来を思い描いて、今の大変さから逃れようとするのです。"
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/E91F2803-66D8-4CEE-A752-EB17F52DDBA9.png",
        "dimensions": [
          1665,
          945
        ]
      },
      {
        "scene": "S03",
        "title": "巻き戻したいお父さん",
        "paragraphId": "S03-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "ところが、子どもが本当に大人になると、今度は巻き戻したくなります。成長する一瞬一瞬を、もっと大切に見つめればよかったと悔やむのです。"
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/BD74B990-D46B-4DB8-9D64-049D9A0B2118.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S03",
        "title": "巻き戻したいお父さん",
        "paragraphId": "S03-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "仏法では、過去と未来をさまよい、そわそわと落ち着かないこの心の状態は、五蓋の一つである掉挙と後悔に似ています。心の高ぶり、不安、悔やむ思いという障害です。"
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/BD74B990-D46B-4DB8-9D64-049D9A0B2118.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S03",
        "title": "巻き戻したいお父さん",
        "paragraphId": "S03-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "これは「放逸」の一つ。心が散らばり、今ここに落ち着かない状態です。"
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/BD74B990-D46B-4DB8-9D64-049D9A0B2118.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "体は食卓、心は留守",
        "paragraphId": "S04-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "二つめは「自動操縦モード」。家族や友人と久しぶりに食卓を囲んでも、みんなうつむいて、ぼんやりとスマートフォンを眺め、意味もなく投稿や短い動画を送り続けてしまいます。"
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/00250A9F-F6B8-41BB-AE01-FB2A85DCE5AD.jpeg",
        "dimensions": [
          1677,
          938
        ]
      },
      {
        "scene": "S04",
        "title": "体は食卓、心は留守",
        "paragraphId": "S04-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "体は食卓にいても、心はすっかり留守。現実を避けるこの省エネ・モードは、五つの障害である五蓋のうち、昏沈という障害に似ています。"
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/00250A9F-F6B8-41BB-AE01-FB2A85DCE5AD.jpeg",
        "dimensions": [
          1677,
          938
        ]
      },
      {
        "scene": "S04",
        "title": "体は食卓、心は留守",
        "paragraphId": "S04-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "これも「放逸」の一つ。心が散らばり、今ここに落ち着いていません。"
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/00250A9F-F6B8-41BB-AE01-FB2A85DCE5AD.jpeg",
        "dimensions": [
          1677,
          938
        ]
      },
      {
        "scene": "S05",
        "title": "今ここへ帰る",
        "paragraphId": "S05-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "焦ってリモコンの早送りや巻き戻しを押すことも、ぼんやりとスマートフォンを滑らせて自動操縦に入ることも、経典では「放逸」と呼ばれます。どうすればよいのでしょう。"
        ],
        "quotes": [
          {
            "quoteId": "Q01",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3
                ],
                "focus": "四念処と、不放逸・正念・正知"
              }
            ],
            "source": "SN47.4〈サーラーの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "「比丘たちよ、すなわち、それらの比丘たちが、新参者たちであり、出家したばかりであり、この法（教え）と律の入門者たちであるなら、比丘たちよ、まさに、それらの比丘たちは、四つの気づきの確立の修行のために、受持させられるべきであり、固着させられるべきであり、確立させられるべきです。どのようなものが、四つのものなのですか。『友よ、さあ、あなたたちは、身体における身体の随観ある者たちとして〔世に〕住みなさい⸺熱情ある者たちとなり、正知の者たちとなり、〔心が〕専一と成った者たちとなり、清らかな心の者たちとなり、〔心が〕定められた者たちとなり、一境の心の者たちとなり、身体を事実のとおりに知るために。諸々の感受における感受の随観ある者たちとして〔世に〕住みなさい⸺熱情ある者たちとなり、正知の者たちとなり、〔心が〕専一と成った者たちとなり、清らかな心の者たちとなり、〔心が〕定められた者たちとなり、一境の心の者たちとなり、諸々の感受を事実のとおりに知るために。心における心の随観ある者たちとして〔世に〕住みなさい⸺熱情ある者たちとなり、正知の者たちとなり、〔心が〕専一と成った者たちとなり、清らかな心の者たちとなり、〔心が〕定められた者たちとなり、一境の心の者たちとなり、心を事実のとおりに知るために。諸々の法（性質）における法（性質）の随観ある者たちとして〔世に〕住みなさい⸺熱情ある者たちとなり、正知の者たちとなり、〔心が〕専一と成った者たちとなり、清らかな心の者たちとなり、〔心が〕定められた者たちとなり、一境の心の者たちとなり、諸々の法（性質）を事実のとおりに知るために』〔と〕。",
            "evidenceFrames": [
              "references/scripture-proof/a014.jpg"
            ],
            "afterParagraph": 3,
            "sourceHref": "https://suttacentral.net/sn47.4/jpn/kansai",
            "sourceLabel": "SN47.4〈サーラーの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳SA621全体の平行経。以下は初学者に四念処を勧める箇所の抜粋です。漢訳の「不放逸行、正念、正智」と逐語的に同じ文ではありません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第621経（大正蔵 T02n0099）｜東京大学SAT",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/mindfulness/assets/8ACD7BAD-64C1-476B-A4AD-7A63F5A2048E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "今ここへ帰る",
        "paragraphId": "S05-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "四念処は、正念を育み、放逸にならず、この瞬間をはっきり知るための道です。"
        ],
        "quotes": [
          {
            "quoteId": "Q01",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3
                ],
                "focus": "四念処と、不放逸・正念・正知"
              }
            ],
            "source": "SN47.4〈サーラーの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "「比丘たちよ、すなわち、それらの比丘たちが、新参者たちであり、出家したばかりであり、この法（教え）と律の入門者たちであるなら、比丘たちよ、まさに、それらの比丘たちは、四つの気づきの確立の修行のために、受持させられるべきであり、固着させられるべきであり、確立させられるべきです。どのようなものが、四つのものなのですか。『友よ、さあ、あなたたちは、身体における身体の随観ある者たちとして〔世に〕住みなさい⸺熱情ある者たちとなり、正知の者たちとなり、〔心が〕専一と成った者たちとなり、清らかな心の者たちとなり、〔心が〕定められた者たちとなり、一境の心の者たちとなり、身体を事実のとおりに知るために。諸々の感受における感受の随観ある者たちとして〔世に〕住みなさい⸺熱情ある者たちとなり、正知の者たちとなり、〔心が〕専一と成った者たちとなり、清らかな心の者たちとなり、〔心が〕定められた者たちとなり、一境の心の者たちとなり、諸々の感受を事実のとおりに知るために。心における心の随観ある者たちとして〔世に〕住みなさい⸺熱情ある者たちとなり、正知の者たちとなり、〔心が〕専一と成った者たちとなり、清らかな心の者たちとなり、〔心が〕定められた者たちとなり、一境の心の者たちとなり、心を事実のとおりに知るために。諸々の法（性質）における法（性質）の随観ある者たちとして〔世に〕住みなさい⸺熱情ある者たちとなり、正知の者たちとなり、〔心が〕専一と成った者たちとなり、清らかな心の者たちとなり、〔心が〕定められた者たちとなり、一境の心の者たちとなり、諸々の法（性質）を事実のとおりに知るために』〔と〕。",
            "evidenceFrames": [
              "references/scripture-proof/a014.jpg"
            ],
            "afterParagraph": 3,
            "sourceHref": "https://suttacentral.net/sn47.4/jpn/kansai",
            "sourceLabel": "SN47.4〈サーラーの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳SA621全体の平行経。以下は初学者に四念処を勧める箇所の抜粋です。漢訳の「不放逸行、正念、正智」と逐語的に同じ文ではありません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第621経（大正蔵 T02n0099）｜東京大学SAT",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/mindfulness/assets/8ACD7BAD-64C1-476B-A4AD-7A63F5A2048E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "今ここへ帰る",
        "paragraphId": "S05-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "ここから、身念処が始まります。「長く見失っていた錨を取り戻す。その第一歩は、体を観ること」。"
        ],
        "quotes": [
          {
            "quoteId": "Q01",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3
                ],
                "focus": "四念処と、不放逸・正念・正知"
              }
            ],
            "source": "SN47.4〈サーラーの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "「比丘たちよ、すなわち、それらの比丘たちが、新参者たちであり、出家したばかりであり、この法（教え）と律の入門者たちであるなら、比丘たちよ、まさに、それらの比丘たちは、四つの気づきの確立の修行のために、受持させられるべきであり、固着させられるべきであり、確立させられるべきです。どのようなものが、四つのものなのですか。『友よ、さあ、あなたたちは、身体における身体の随観ある者たちとして〔世に〕住みなさい⸺熱情ある者たちとなり、正知の者たちとなり、〔心が〕専一と成った者たちとなり、清らかな心の者たちとなり、〔心が〕定められた者たちとなり、一境の心の者たちとなり、身体を事実のとおりに知るために。諸々の感受における感受の随観ある者たちとして〔世に〕住みなさい⸺熱情ある者たちとなり、正知の者たちとなり、〔心が〕専一と成った者たちとなり、清らかな心の者たちとなり、〔心が〕定められた者たちとなり、一境の心の者たちとなり、諸々の感受を事実のとおりに知るために。心における心の随観ある者たちとして〔世に〕住みなさい⸺熱情ある者たちとなり、正知の者たちとなり、〔心が〕専一と成った者たちとなり、清らかな心の者たちとなり、〔心が〕定められた者たちとなり、一境の心の者たちとなり、心を事実のとおりに知るために。諸々の法（性質）における法（性質）の随観ある者たちとして〔世に〕住みなさい⸺熱情ある者たちとなり、正知の者たちとなり、〔心が〕専一と成った者たちとなり、清らかな心の者たちとなり、〔心が〕定められた者たちとなり、一境の心の者たちとなり、諸々の法（性質）を事実のとおりに知るために』〔と〕。",
            "evidenceFrames": [
              "references/scripture-proof/a014.jpg"
            ],
            "afterParagraph": 3,
            "sourceHref": "https://suttacentral.net/sn47.4/jpn/kansai",
            "sourceLabel": "SN47.4〈サーラーの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳SA621全体の平行経。以下は初学者に四念処を勧める箇所の抜粋です。漢訳の「不放逸行、正念、正智」と逐語的に同じ文ではありません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第621経（大正蔵 T02n0099）｜東京大学SAT",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/mindfulness/assets/8ACD7BAD-64C1-476B-A4AD-7A63F5A2048E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "D01",
        "title": "観身",
        "sectionDivider": true,
        "lines": [
          "四念処・第一段",
          "身体と呼吸に立ち返り、ありのままの身体を観る"
        ],
        "quotes": [],
        "image": "",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "身念処：日々の姿勢",
        "paragraphId": "S06-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "身念処は、毎日の暮らしの中で修めます。歩いているときは歩いていると知り、立つときも、坐るときも、夜に横になって眠るときも、朝、目を覚ますその瞬間も、"
        ],
        "quotes": [
          {
            "quoteId": "Q02",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1
                ],
                "focus": "歩く・立つ・坐る・臥す・眠る・目覚めることをそのまま知る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、さらに、また、他に、比丘が、あるいは、赴いているなら、『〔わたしは〕赴く』と覚知し、あるいは、立っているなら、『立っている者として、〔わたしは〕存している』と覚知し、あるいは、坐っているなら、『坐っている者として、〔わたしは〕存している』と覚知し、あるいは、臥しているなら、『臥している者として、〔わたしは〕存している』と覚知し、また、あるいは、そのとおり、そのとおりに、作為されたものとして、彼の身体が有るなら、そのとおり、そのとおりに、それを覚知します。\n\n赴いたとき、立ったとき、坐ったとき、眠っているとき、起きているとき、語っているとき、沈黙の状態のとき、正知を為す者として〔世に〕有ります。",
            "evidenceFrames": [
              "references/scripture-proof/a016.jpg"
            ],
            "afterParagraph": 1,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳MA98全体の平行経。姿勢と正知の二つの箇所から、原文を改めずに抜粋しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0527.jpeg",
        "dimensions": [
          1376,
          768
        ]
      },
      {
        "scene": "S06",
        "title": "身念処：日々の姿勢",
        "paragraphId": "S06-P01",
        "paragraphNumber": 1,
        "part": 2,
        "lines": [
          "今、体がどのような状態にあるのかを、はっきりと知ります。"
        ],
        "quotes": [
          {
            "quoteId": "Q02",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1
                ],
                "focus": "歩く・立つ・坐る・臥す・眠る・目覚めることをそのまま知る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、さらに、また、他に、比丘が、あるいは、赴いているなら、『〔わたしは〕赴く』と覚知し、あるいは、立っているなら、『立っている者として、〔わたしは〕存している』と覚知し、あるいは、坐っているなら、『坐っている者として、〔わたしは〕存している』と覚知し、あるいは、臥しているなら、『臥している者として、〔わたしは〕存している』と覚知し、また、あるいは、そのとおり、そのとおりに、作為されたものとして、彼の身体が有るなら、そのとおり、そのとおりに、それを覚知します。\n\n赴いたとき、立ったとき、坐ったとき、眠っているとき、起きているとき、語っているとき、沈黙の状態のとき、正知を為す者として〔世に〕有ります。",
            "evidenceFrames": [
              "references/scripture-proof/a016.jpg"
            ],
            "afterParagraph": 1,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳MA98全体の平行経。姿勢と正知の二つの箇所から、原文を改めずに抜粋しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0527.jpeg",
        "dimensions": [
          1376,
          768
        ]
      },
      {
        "scene": "S07",
        "title": "身念処：呼吸",
        "paragraphId": "S07-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "身念処では、呼吸も観察します。無理に操る必要はありません。ただ、その様子を見つめます。"
        ],
        "quotes": [
          {
            "quoteId": "Q03",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "息の出入りと長さをそのまま知る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "彼は、まさしく、気づきある者として出息し、まさしく、気づきある者として入息します。あるいは、長く出息しつつ、『〔わたしは〕長く出息する』と覚知し、あるいは、長く入息しつつ、『〔わたしは〕長く入息する』と覚知します。あるいは、短く出息しつつ、『〔わたしは〕短く出息する』と覚知し、あるいは、短く入息しつつ、『〔わたしは〕短く入息する』と覚知します。",
            "evidenceFrames": [
              "references/scripture-proof/a018.jpg"
            ],
            "afterParagraph": 2,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0528.jpeg",
        "dimensions": [
          1376,
          768
        ]
      },
      {
        "scene": "S07",
        "title": "身念処：呼吸",
        "paragraphId": "S07-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "長く息を吸っているなら「今、長く吸っている」と知り、短く息を吐いているなら「今、短く吐いている」と知ります。"
        ],
        "quotes": [
          {
            "quoteId": "Q03",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "息の出入りと長さをそのまま知る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "彼は、まさしく、気づきある者として出息し、まさしく、気づきある者として入息します。あるいは、長く出息しつつ、『〔わたしは〕長く出息する』と覚知し、あるいは、長く入息しつつ、『〔わたしは〕長く入息する』と覚知します。あるいは、短く出息しつつ、『〔わたしは〕短く出息する』と覚知し、あるいは、短く入息しつつ、『〔わたしは〕短く入息する』と覚知します。",
            "evidenceFrames": [
              "references/scripture-proof/a018.jpg"
            ],
            "afterParagraph": 2,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0528.jpeg",
        "dimensions": [
          1376,
          768
        ]
      },
      {
        "scene": "S08",
        "title": "四顛倒の見取り図",
        "paragraphId": "S08-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "呼吸と日々の気づきによって心が落ち着くと、ようやく懐中電灯をしっかり持てたようになります。"
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/C2350C0A-3A01-42DD-95F1-346029469087.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "四顛倒の見取り図",
        "paragraphId": "S08-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "その光は、心の奥にある四つの大きな思い違いを照らしていきます。"
        ],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/C2350C0A-3A01-42DD-95F1-346029469087.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "四顛倒の見取り図",
        "paragraphId": "S08-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "『転倒の経』は、気づきが乏しいと、心やものの見方がゆがみ、四つの顛倒が生じると説きます。無常を常住と思い、苦を楽と思い、無我を我と思い、"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  3
                ],
                "focus": "四つの顛倒"
              }
            ],
            "source": "AN4.49〈転倒の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "無常において、常住の表象ある者たち、そして、苦痛において、安楽の表象ある者たち、さらに、無我において、『自己である』と〔表象ある者たち〕、不浄において、浄美の表象ある者たちは、誤った見解に打破された有情たちであり、散乱した心の者たちであり、表象が離れる者たちである。",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 3,
            "sourceHref": "https://suttacentral.net/an4.49/jpn/kansai",
            "sourceLabel": "AN4.49〈転倒の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://suttacentral.net/an4.49",
            "originalSourceLabel": "パーリ原典 AN4.49｜SuttaCentral"
          }
        ],
        "image": "../../docs/mindfulness/assets/C2350C0A-3A01-42DD-95F1-346029469087.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "四顛倒の見取り図",
        "paragraphId": "S08-P03",
        "paragraphNumber": 3,
        "part": 2,
        "lines": [
          "そして、不浄を清浄だと思ってしまうのです。"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  3
                ],
                "focus": "四つの顛倒"
              }
            ],
            "source": "AN4.49〈転倒の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "無常において、常住の表象ある者たち、そして、苦痛において、安楽の表象ある者たち、さらに、無我において、『自己である』と〔表象ある者たち〕、不浄において、浄美の表象ある者たちは、誤った見解に打破された有情たちであり、散乱した心の者たちであり、表象が離れる者たちである。",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 3,
            "sourceHref": "https://suttacentral.net/an4.49/jpn/kansai",
            "sourceLabel": "AN4.49〈転倒の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://suttacentral.net/an4.49",
            "originalSourceLabel": "パーリ原典 AN4.49｜SuttaCentral"
          }
        ],
        "image": "../../docs/mindfulness/assets/C2350C0A-3A01-42DD-95F1-346029469087.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S09",
        "title": "浄顛倒",
        "paragraphId": "S09-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "不浄なものを清浄だと思う顛倒とは、どのようなものでしょう。"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "不浄を浄美と思うこと"
              }
            ],
            "source": "AN4.49〈転倒の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "無常において、常住の表象ある者たち、そして、苦痛において、安楽の表象ある者たち、さらに、無我において、『自己である』と〔表象ある者たち〕、不浄において、浄美の表象ある者たちは、誤った見解に打破された有情たちであり、散乱した心の者たちであり、表象が離れる者たちである。",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/an4.49/jpn/kansai",
            "sourceLabel": "AN4.49〈転倒の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://suttacentral.net/an4.49",
            "originalSourceLabel": "パーリ原典 AN4.49｜SuttaCentral"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0532.jpeg",
        "dimensions": [
          1376,
          768
        ]
      },
      {
        "scene": "S09",
        "title": "浄顛倒",
        "paragraphId": "S09-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "おしゃれ好きなこの小猫は、鏡に映る、ふわふわで、しみ一つない毛並みを毎日眺め、「僕の体は、なんて清らかで、完璧で、いつまでも変わらないんだろう」と心から思っています。"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "不浄を浄美と思うこと"
              }
            ],
            "source": "AN4.49〈転倒の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "無常において、常住の表象ある者たち、そして、苦痛において、安楽の表象ある者たち、さらに、無我において、『自己である』と〔表象ある者たち〕、不浄において、浄美の表象ある者たちは、誤った見解に打破された有情たちであり、散乱した心の者たちであり、表象が離れる者たちである。",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/an4.49/jpn/kansai",
            "sourceLabel": "AN4.49〈転倒の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://suttacentral.net/an4.49",
            "originalSourceLabel": "パーリ原典 AN4.49｜SuttaCentral"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0532.jpeg",
        "dimensions": [
          1376,
          768
        ]
      },
      {
        "scene": "S09",
        "title": "浄顛倒",
        "paragraphId": "S09-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "私たちは、目の前の体を、一つにまとまった清らかな存在だと思いがちです。でも、心のピンク色のフィルターによって、この体が、さまざまな不浄の要素から、"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "不浄を浄美と思うこと"
              }
            ],
            "source": "AN4.49〈転倒の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "無常において、常住の表象ある者たち、そして、苦痛において、安楽の表象ある者たち、さらに、無我において、『自己である』と〔表象ある者たち〕、不浄において、浄美の表象ある者たちは、誤った見解に打破された有情たちであり、散乱した心の者たちであり、表象が離れる者たちである。",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/an4.49/jpn/kansai",
            "sourceLabel": "AN4.49〈転倒の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://suttacentral.net/an4.49",
            "originalSourceLabel": "パーリ原典 AN4.49｜SuttaCentral"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0532.jpeg",
        "dimensions": [
          1376,
          768
        ]
      },
      {
        "scene": "S09",
        "title": "浄顛倒",
        "paragraphId": "S09-P03",
        "paragraphNumber": 3,
        "part": 2,
        "lines": [
          "一時的に組み立てられた器であることを忘れてしまいます。"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "不浄を浄美と思うこと"
              }
            ],
            "source": "AN4.49〈転倒の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "無常において、常住の表象ある者たち、そして、苦痛において、安楽の表象ある者たち、さらに、無我において、『自己である』と〔表象ある者たち〕、不浄において、浄美の表象ある者たちは、誤った見解に打破された有情たちであり、散乱した心の者たちであり、表象が離れる者たちである。",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/an4.49/jpn/kansai",
            "sourceLabel": "AN4.49〈転倒の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://suttacentral.net/an4.49",
            "originalSourceLabel": "パーリ原典 AN4.49｜SuttaCentral"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0532.jpeg",
        "dimensions": [
          1376,
          768
        ]
      },
      {
        "scene": "S09",
        "title": "浄顛倒",
        "paragraphId": "S09-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "この思い違いをほどくため、仏陀は身念処の次の段階に、細やかに観察するための小さな解剖刀を残してくださいました。"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "不浄を浄美と思うこと"
              }
            ],
            "source": "AN4.49〈転倒の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "無常において、常住の表象ある者たち、そして、苦痛において、安楽の表象ある者たち、さらに、無我において、『自己である』と〔表象ある者たち〕、不浄において、浄美の表象ある者たちは、誤った見解に打破された有情たちであり、散乱した心の者たちであり、表象が離れる者たちである。",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/an4.49/jpn/kansai",
            "sourceLabel": "AN4.49〈転倒の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://suttacentral.net/an4.49",
            "originalSourceLabel": "パーリ原典 AN4.49｜SuttaCentral"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0532.jpeg",
        "dimensions": [
          1376,
          768
        ]
      },
      {
        "scene": "S09",
        "title": "浄顛倒",
        "paragraphId": "S09-P05",
        "paragraphNumber": 5,
        "part": 1,
        "lines": [
          "さあ、小猫と一緒に、この精巧な器をほどき、体の奥にある本当の姿を見てみましょう。"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "不浄を浄美と思うこと"
              }
            ],
            "source": "AN4.49〈転倒の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "無常において、常住の表象ある者たち、そして、苦痛において、安楽の表象ある者たち、さらに、無我において、『自己である』と〔表象ある者たち〕、不浄において、浄美の表象ある者たちは、誤った見解に打破された有情たちであり、散乱した心の者たちであり、表象が離れる者たちである。",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/an4.49/jpn/kansai",
            "sourceLabel": "AN4.49〈転倒の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://suttacentral.net/an4.49",
            "originalSourceLabel": "パーリ原典 AN4.49｜SuttaCentral"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0532.jpeg",
        "dimensions": [
          1376,
          768
        ]
      },
      {
        "scene": "S10",
        "title": "観身不浄：四界",
        "paragraphId": "S10-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "私たちの脳は、この体がいつまでも変わらず、完璧なものだと思い込みます。"
        ],
        "quotes": [
          {
            "quoteId": "Q05",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "さまざまな不浄に満ちる体の観察と、体の部分の列挙"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、さらに、また、他に、比丘が、まさしく、この身体を、足の裏から上に、髪の頂から下に、皮膚を極限とし、種々なる流儀の不浄物に満ちているものと〔あるがままに〕注視します。『この身体には、諸々の髪と諸々の毛と諸々の爪と諸々の歯と皮膚と肉と腱と骨と骨髄と腎臓と心臓と肝臓と肋膜と脾臓と肺臓と腸と腸間膜と胃物と糞と胆汁と痰と膿と血と汗と脂肪と涙と膏と唾液と鼻水と髄液と尿が存在する』と。",
            "evidenceFrames": [
              "references/scripture-proof/a028.jpg"
            ],
            "afterParagraph": 2,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳MA98全体の平行経。身体の部分の列挙と順序には漢訳との違いがあります。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/A6D74077-1A27-421A-AACD-F417404038BE.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "観身不浄：四界",
        "paragraphId": "S10-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "けれども、気づきの鏡を通して見ると、自然の部品で組み立てられた不思議な世界が現れます。頭から足まで、温かさを守る毛や皮膚があり、体を支える骨や筋肉があります。"
        ],
        "quotes": [
          {
            "quoteId": "Q05",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "さまざまな不浄に満ちる体の観察と、体の部分の列挙"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、さらに、また、他に、比丘が、まさしく、この身体を、足の裏から上に、髪の頂から下に、皮膚を極限とし、種々なる流儀の不浄物に満ちているものと〔あるがままに〕注視します。『この身体には、諸々の髪と諸々の毛と諸々の爪と諸々の歯と皮膚と肉と腱と骨と骨髄と腎臓と心臓と肝臓と肋膜と脾臓と肺臓と腸と腸間膜と胃物と糞と胆汁と痰と膿と血と汗と脂肪と涙と膏と唾液と鼻水と髄液と尿が存在する』と。",
            "evidenceFrames": [
              "references/scripture-proof/a028.jpg"
            ],
            "afterParagraph": 2,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳MA98全体の平行経。身体の部分の列挙と順序には漢訳との違いがあります。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/A6D74077-1A27-421A-AACD-F417404038BE.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "観身不浄：四界",
        "paragraphId": "S10-P02",
        "paragraphNumber": 2,
        "part": 2,
        "lines": [
          "見えない体内では、心臓、肝臓、脾臓、肺、腎臓などの臓器が、せっせと働いています。涙も、汗も、唾液も、血液も、"
        ],
        "quotes": [
          {
            "quoteId": "Q05",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "さまざまな不浄に満ちる体の観察と、体の部分の列挙"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、さらに、また、他に、比丘が、まさしく、この身体を、足の裏から上に、髪の頂から下に、皮膚を極限とし、種々なる流儀の不浄物に満ちているものと〔あるがままに〕注視します。『この身体には、諸々の髪と諸々の毛と諸々の爪と諸々の歯と皮膚と肉と腱と骨と骨髄と腎臓と心臓と肝臓と肋膜と脾臓と肺臓と腸と腸間膜と胃物と糞と胆汁と痰と膿と血と汗と脂肪と涙と膏と唾液と鼻水と髄液と尿が存在する』と。",
            "evidenceFrames": [
              "references/scripture-proof/a028.jpg"
            ],
            "afterParagraph": 2,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳MA98全体の平行経。身体の部分の列挙と順序には漢訳との違いがあります。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/A6D74077-1A27-421A-AACD-F417404038BE.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "観身不浄：四界",
        "paragraphId": "S10-P02",
        "paragraphNumber": 2,
        "part": 3,
        "lines": [
          "この体に欠かせない、流れる部品なのです。"
        ],
        "quotes": [
          {
            "quoteId": "Q05",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "さまざまな不浄に満ちる体の観察と、体の部分の列挙"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、さらに、また、他に、比丘が、まさしく、この身体を、足の裏から上に、髪の頂から下に、皮膚を極限とし、種々なる流儀の不浄物に満ちているものと〔あるがままに〕注視します。『この身体には、諸々の髪と諸々の毛と諸々の爪と諸々の歯と皮膚と肉と腱と骨と骨髄と腎臓と心臓と肝臓と肋膜と脾臓と肺臓と腸と腸間膜と胃物と糞と胆汁と痰と膿と血と汗と脂肪と涙と膏と唾液と鼻水と髄液と尿が存在する』と。",
            "evidenceFrames": [
              "references/scripture-proof/a028.jpg"
            ],
            "afterParagraph": 2,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳MA98全体の平行経。身体の部分の列挙と順序には漢訳との違いがあります。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/A6D74077-1A27-421A-AACD-F417404038BE.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "観身不浄：四界",
        "paragraphId": "S10-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "仏陀は、複雑に見えるこれらの部品も、四つの大きな要素が一時的に集まったものだと教えます。硬い骨や爪は「地」、流れる血や水分は「水」。"
        ],
        "quotes": [
          {
            "quoteId": "Q06",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  3,
                  4
                ],
                "focus": "地・水・火・風の界と、内と外の体の観察"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、さらに、また、他に、比丘が、まさしく、この身体を、止住しているとおりに、作為されたとおりに、界域（界）〔の観点〕から、〔あるがままに〕注視します。『この身体において、地の界域と水の界域と火の界域と風の界域が存在する』と。\n\nかくのごとく、あるいは、内に、身体における身体の随観ある者として〔世に〕住み……略……。比丘たちよ、このようにもまた、まさに、比丘は、身体における身体の随観ある者として〔世に〕住みます。",
            "evidenceFrames": [
              "references/scripture-proof/a031.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳MA98のこの引用は地・水・火・風・空・識の六界を挙げます。以下のMN10は地・水・火・風の四界を挙げています。両者の列挙を同一とはしていません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/A6D74077-1A27-421A-AACD-F417404038BE.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "観身不浄：四界",
        "paragraphId": "S10-P03",
        "paragraphNumber": 3,
        "part": 2,
        "lines": [
          "働きを保つ体温は「火」、吸ったり吐いたりして体の中を通る息は「風」です。"
        ],
        "quotes": [
          {
            "quoteId": "Q06",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  3,
                  4
                ],
                "focus": "地・水・火・風の界と、内と外の体の観察"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、さらに、また、他に、比丘が、まさしく、この身体を、止住しているとおりに、作為されたとおりに、界域（界）〔の観点〕から、〔あるがままに〕注視します。『この身体において、地の界域と水の界域と火の界域と風の界域が存在する』と。\n\nかくのごとく、あるいは、内に、身体における身体の随観ある者として〔世に〕住み……略……。比丘たちよ、このようにもまた、まさに、比丘は、身体における身体の随観ある者として〔世に〕住みます。",
            "evidenceFrames": [
              "references/scripture-proof/a031.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳MA98のこの引用は地・水・火・風・空・識の六界を挙げます。以下のMN10は地・水・火・風の四界を挙げています。両者の列挙を同一とはしていません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/A6D74077-1A27-421A-AACD-F417404038BE.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "観身不浄：四界",
        "paragraphId": "S10-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "体は汗をかき、病気になり、いつか年をとります。それがよく見えたとき、小猫はかえってほっとして、笑いました。見た目を完璧にしようと、もう思い悩まなくてよいのです。この体は、"
        ],
        "quotes": [
          {
            "quoteId": "Q06",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  3,
                  4
                ],
                "focus": "地・水・火・風の界と、内と外の体の観察"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、さらに、また、他に、比丘が、まさしく、この身体を、止住しているとおりに、作為されたとおりに、界域（界）〔の観点〕から、〔あるがままに〕注視します。『この身体において、地の界域と水の界域と火の界域と風の界域が存在する』と。\n\nかくのごとく、あるいは、内に、身体における身体の随観ある者として〔世に〕住み……略……。比丘たちよ、このようにもまた、まさに、比丘は、身体における身体の随観ある者として〔世に〕住みます。",
            "evidenceFrames": [
              "references/scripture-proof/a031.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳MA98のこの引用は地・水・火・風・空・識の六界を挙げます。以下のMN10は地・水・火・風の四界を挙げています。両者の列挙を同一とはしていません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/A6D74077-1A27-421A-AACD-F417404038BE.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "観身不浄：四界",
        "paragraphId": "S10-P04",
        "paragraphNumber": 4,
        "part": 2,
        "lines": [
          "自然がしばらく貸してくれている、不思議な上着にすぎないとわかったからです。"
        ],
        "quotes": [
          {
            "quoteId": "Q06",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  3,
                  4
                ],
                "focus": "地・水・火・風の界と、内と外の体の観察"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、さらに、また、他に、比丘が、まさしく、この身体を、止住しているとおりに、作為されたとおりに、界域（界）〔の観点〕から、〔あるがままに〕注視します。『この身体において、地の界域と水の界域と火の界域と風の界域が存在する』と。\n\nかくのごとく、あるいは、内に、身体における身体の随観ある者として〔世に〕住み……略……。比丘たちよ、このようにもまた、まさに、比丘は、身体における身体の随観ある者として〔世に〕住みます。",
            "evidenceFrames": [
              "references/scripture-proof/a031.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳MA98のこの引用は地・水・火・風・空・識の六界を挙げます。以下のMN10は地・水・火・風の四界を挙げています。両者の列挙を同一とはしていません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/A6D74077-1A27-421A-AACD-F417404038BE.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S11",
        "title": "観身不浄：変わりゆく譬え",
        "paragraphId": "S11-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "完璧な状態は永遠に続くと思いがちです。でも、この林檎を見てください。赤く実った姿から、青紫色に膨れ、やがて割れて、腐って汁が流れます。虫や鳥がついばみ、甘さも消え、"
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4
                ],
                "focus": "見たものを自分に引き寄せ、この体も同じだと観る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "（７）比丘たちよ、さらに、また、他に、比丘が、それは、たとえば、また、墓所に捨てられた肉体を見るとします——白く、法螺貝の色に相似した、諸々の骨を。……略……（８）山積みされ、年を経た、諸々の骨を。……略……（９）腐敗し、細片の類の、諸々の骨を。彼は、まさしく、この身体に近しく集中します。『まさに、この身体もまた、このような法（性質）あるものであり、このような状態あるものであり、このような〔状態を〕超え行くことなきものである』と。",
            "evidenceFrames": [
              "references/scripture-proof/a036.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0541.jpeg",
        "dimensions": [
          1376,
          768
        ]
      },
      {
        "scene": "S11",
        "title": "観身不浄：変わりゆく譬え",
        "paragraphId": "S11-P01",
        "paragraphNumber": 1,
        "part": 2,
        "lines": [
          "白骨のような、ひとりぼっちの芯だけが残ります。最後には土となり、すっかり大地に帰っていきます。"
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4
                ],
                "focus": "見たものを自分に引き寄せ、この体も同じだと観る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "（７）比丘たちよ、さらに、また、他に、比丘が、それは、たとえば、また、墓所に捨てられた肉体を見るとします——白く、法螺貝の色に相似した、諸々の骨を。……略……（８）山積みされ、年を経た、諸々の骨を。……略……（９）腐敗し、細片の類の、諸々の骨を。彼は、まさしく、この身体に近しく集中します。『まさに、この身体もまた、このような法（性質）あるものであり、このような状態あるものであり、このような〔状態を〕超え行くことなきものである』と。",
            "evidenceFrames": [
              "references/scripture-proof/a036.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0541.jpeg",
        "dimensions": [
          1376,
          768
        ]
      },
      {
        "scene": "S11",
        "title": "観身不浄：変わりゆく譬え",
        "paragraphId": "S11-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "仏陀がこの過程を見つめるよう教えるのは、世界を嫌わせるためではありません。私たちも自分に引き寄せて観るのです。体あるものは、いずれ自然のこの法則に従い、散り去っていくのだ、と。"
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4
                ],
                "focus": "見たものを自分に引き寄せ、この体も同じだと観る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "（７）比丘たちよ、さらに、また、他に、比丘が、それは、たとえば、また、墓所に捨てられた肉体を見るとします——白く、法螺貝の色に相似した、諸々の骨を。……略……（８）山積みされ、年を経た、諸々の骨を。……略……（９）腐敗し、細片の類の、諸々の骨を。彼は、まさしく、この身体に近しく集中します。『まさに、この身体もまた、このような法（性質）あるものであり、このような状態あるものであり、このような〔状態を〕超え行くことなきものである』と。",
            "evidenceFrames": [
              "references/scripture-proof/a036.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0541.jpeg",
        "dimensions": [
          1376,
          768
        ]
      },
      {
        "scene": "S11",
        "title": "観身不浄：変わりゆく譬え",
        "paragraphId": "S11-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "その事実が本当に見えると、見た目の完璧さをむやみに求める思いがほどけ、老いや死への恐れもやわらいでいきます。"
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4
                ],
                "focus": "見たものを自分に引き寄せ、この体も同じだと観る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "（７）比丘たちよ、さらに、また、他に、比丘が、それは、たとえば、また、墓所に捨てられた肉体を見るとします——白く、法螺貝の色に相似した、諸々の骨を。……略……（８）山積みされ、年を経た、諸々の骨を。……略……（９）腐敗し、細片の類の、諸々の骨を。彼は、まさしく、この身体に近しく集中します。『まさに、この身体もまた、このような法（性質）あるものであり、このような状態あるものであり、このような〔状態を〕超え行くことなきものである』と。",
            "evidenceFrames": [
              "references/scripture-proof/a036.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0541.jpeg",
        "dimensions": [
          1376,
          768
        ]
      },
      {
        "scene": "S11",
        "title": "観身不浄：変わりゆく譬え",
        "paragraphId": "S11-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "呼吸し、四つの要素が一時的に集まっているこの体に、心を落ち着けてみましょう。今ここへ帰るための、確かな錨が見つかります。これが、身念処です。"
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4
                ],
                "focus": "見たものを自分に引き寄せ、この体も同じだと観る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "（７）比丘たちよ、さらに、また、他に、比丘が、それは、たとえば、また、墓所に捨てられた肉体を見るとします——白く、法螺貝の色に相似した、諸々の骨を。……略……（８）山積みされ、年を経た、諸々の骨を。……略……（９）腐敗し、細片の類の、諸々の骨を。彼は、まさしく、この身体に近しく集中します。『まさに、この身体もまた、このような法（性質）あるものであり、このような状態あるものであり、このような〔状態を〕超え行くことなきものである』と。",
            "evidenceFrames": [
              "references/scripture-proof/a036.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0541.jpeg",
        "dimensions": [
          1376,
          768
        ]
      },
      {
        "scene": "D02",
        "title": "観受",
        "sectionDivider": true,
        "lines": [
          "四念処・第二段",
          "楽受・苦受・不苦不楽受の移ろいに気づく"
        ],
        "quotes": [],
        "image": "",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S12",
        "title": "観受是苦",
        "paragraphId": "S12-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "左の小猫は、楽をめぐる顛倒のピンク色のフィルターに包まれています。ごちそうやほめ言葉を詰めた虹色の泡を抱きしめ、つかの間の感覚の楽しさを、永遠の幸せだと思い込んでいます。"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4
                ],
                "focus": "苦痛を安楽と思うこと"
              }
            ],
            "source": "AN4.49〈転倒の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "無常において、常住の表象ある者たち、そして、苦痛において、安楽の表象ある者たち、さらに、無我において、『自己である』と〔表象ある者たち〕、不浄において、浄美の表象ある者たちは、誤った見解に打破された有情たちであり、散乱した心の者たちであり、表象が離れる者たちである。",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/an4.49/jpn/kansai",
            "sourceLabel": "AN4.49〈転倒の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://suttacentral.net/an4.49",
            "originalSourceLabel": "パーリ原典 AN4.49｜SuttaCentral"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0589.jpeg",
        "dimensions": [
          1374,
          768
        ]
      },
      {
        "scene": "S12",
        "title": "観受是苦",
        "paragraphId": "S12-P01",
        "paragraphNumber": 1,
        "part": 2,
        "lines": [
          "泡は、いつか消えてしまう性質だとは、まだ知りません。"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4
                ],
                "focus": "苦痛を安楽と思うこと"
              }
            ],
            "source": "AN4.49〈転倒の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "無常において、常住の表象ある者たち、そして、苦痛において、安楽の表象ある者たち、さらに、無我において、『自己である』と〔表象ある者たち〕、不浄において、浄美の表象ある者たちは、誤った見解に打破された有情たちであり、散乱した心の者たちであり、表象が離れる者たちである。",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/an4.49/jpn/kansai",
            "sourceLabel": "AN4.49〈転倒の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://suttacentral.net/an4.49",
            "originalSourceLabel": "パーリ原典 AN4.49｜SuttaCentral"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0589.jpeg",
        "dimensions": [
          1374,
          768
        ]
      },
      {
        "scene": "S12",
        "title": "観受是苦",
        "paragraphId": "S12-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "ぱん！ 条件が変わると、真ん中の泡はたちまち割れ、冷たい雨雲となって、小猫をずぶぬれにしてしまいました。"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4
                ],
                "focus": "苦痛を安楽と思うこと"
              }
            ],
            "source": "AN4.49〈転倒の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "無常において、常住の表象ある者たち、そして、苦痛において、安楽の表象ある者たち、さらに、無我において、『自己である』と〔表象ある者たち〕、不浄において、浄美の表象ある者たちは、誤った見解に打破された有情たちであり、散乱した心の者たちであり、表象が離れる者たちである。",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/an4.49/jpn/kansai",
            "sourceLabel": "AN4.49〈転倒の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://suttacentral.net/an4.49",
            "originalSourceLabel": "パーリ原典 AN4.49｜SuttaCentral"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0589.jpeg",
        "dimensions": [
          1374,
          768
        ]
      },
      {
        "scene": "S12",
        "title": "観受是苦",
        "paragraphId": "S12-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "受念処の大切なところは、感受に苦の性質があると観ること。楽しさも無常で、変わってしまうと勇気をもって見れば、感受の大波の中でも、はっきりした気づきのブレーキをかけられます。"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4
                ],
                "focus": "苦痛を安楽と思うこと"
              }
            ],
            "source": "AN4.49〈転倒の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "無常において、常住の表象ある者たち、そして、苦痛において、安楽の表象ある者たち、さらに、無我において、『自己である』と〔表象ある者たち〕、不浄において、浄美の表象ある者たちは、誤った見解に打破された有情たちであり、散乱した心の者たちであり、表象が離れる者たちである。",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/an4.49/jpn/kansai",
            "sourceLabel": "AN4.49〈転倒の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://suttacentral.net/an4.49",
            "originalSourceLabel": "パーリ原典 AN4.49｜SuttaCentral"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0589.jpeg",
        "dimensions": [
          1374,
          768
        ]
      },
      {
        "scene": "S12",
        "title": "観受是苦",
        "paragraphId": "S12-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "本当の姿が見えた右の小猫は、もう夢中で泡を追いません。力を抜いて坐り、心には守りの光があります。外の風雨は続いていても、苦をありのままに知り、渇愛を断ち、"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4
                ],
                "focus": "苦痛を安楽と思うこと"
              }
            ],
            "source": "AN4.49〈転倒の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "無常において、常住の表象ある者たち、そして、苦痛において、安楽の表象ある者たち、さらに、無我において、『自己である』と〔表象ある者たち〕、不浄において、浄美の表象ある者たちは、誤った見解に打破された有情たちであり、散乱した心の者たちであり、表象が離れる者たちである。",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/an4.49/jpn/kansai",
            "sourceLabel": "AN4.49〈転倒の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://suttacentral.net/an4.49",
            "originalSourceLabel": "パーリ原典 AN4.49｜SuttaCentral"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0589.jpeg",
        "dimensions": [
          1374,
          768
        ]
      },
      {
        "scene": "S12",
        "title": "観受是苦",
        "paragraphId": "S12-P04",
        "paragraphNumber": 4,
        "part": 2,
        "lines": [
          "四聖諦が示す、苦からの解脱を実現し、心の本当の自由を取り戻したのです。"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4
                ],
                "focus": "苦痛を安楽と思うこと"
              }
            ],
            "source": "AN4.49〈転倒の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "無常において、常住の表象ある者たち、そして、苦痛において、安楽の表象ある者たち、さらに、無我において、『自己である』と〔表象ある者たち〕、不浄において、浄美の表象ある者たちは、誤った見解に打破された有情たちであり、散乱した心の者たちであり、表象が離れる者たちである。",
            "evidenceFrames": [
              "references/scripture-proof/a020.jpg",
              "references/scripture-proof/a023.jpg",
              "references/scripture-proof/a040.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/an4.49/jpn/kansai",
            "sourceLabel": "AN4.49〈転倒の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://suttacentral.net/an4.49",
            "originalSourceLabel": "パーリ原典 AN4.49｜SuttaCentral"
          }
        ],
        "image": "../../docs/mindfulness/assets/IMG_0589.jpeg",
        "dimensions": [
          1374,
          768
        ]
      },
      {
        "scene": "S13",
        "title": "楽受を、そのまま知る",
        "paragraphId": "S13-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "経文は、楽しい感受を感じているとき、その感受をそのまま知るよう説いています。毎日の暮らしでは、どうすればよいのでしょう。"
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "楽しい感受を、そのまま知る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、また、では、どのように、比丘は、諸々の感受における感受の随観ある者として〔世に〕住むのですか。比丘たちよ、ここに、比丘が、あるいは、安楽の感受（楽受）を感受しているなら、『〔わたしは〕安楽の感受を感受する』と覚知し、あるいは、苦痛の感受（苦受）を感受しているなら、『〔わたしは〕苦痛の感受を感受する』と覚知し、あるいは、苦でもなく楽でもない感受（不苦不楽受）を感受しているなら、『〔わたしは〕苦でもなく楽でもない感受を感受する』と覚知し、",
            "evidenceFrames": [
              "references/scripture-proof/a046.jpg",
              "references/scripture-proof/b002.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/B403B03F-8A20-4FBA-AB70-792401ED5DFA.jpeg",
        "dimensions": [
          1681,
          935
        ]
      },
      {
        "scene": "S13",
        "title": "楽受を、そのまま知る",
        "paragraphId": "S13-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "左の絵では、大好きな特上の缶詰が現れると、小猫の目がハートに。楽しい感受が生じ、欲望の鎖に、すぐにつかまってしまいました。"
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "楽しい感受を、そのまま知る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、また、では、どのように、比丘は、諸々の感受における感受の随観ある者として〔世に〕住むのですか。比丘たちよ、ここに、比丘が、あるいは、安楽の感受（楽受）を感受しているなら、『〔わたしは〕安楽の感受を感受する』と覚知し、あるいは、苦痛の感受（苦受）を感受しているなら、『〔わたしは〕苦痛の感受を感受する』と覚知し、あるいは、苦でもなく楽でもない感受（不苦不楽受）を感受しているなら、『〔わたしは〕苦でもなく楽でもない感受を感受する』と覚知し、",
            "evidenceFrames": [
              "references/scripture-proof/a046.jpg",
              "references/scripture-proof/b002.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/B403B03F-8A20-4FBA-AB70-792401ED5DFA.jpeg",
        "dimensions": [
          1681,
          935
        ]
      },
      {
        "scene": "S13",
        "title": "楽受を、そのまま知る",
        "paragraphId": "S13-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "すると、脳の自動操縦は、気づきを忘れさせ、「貪る心」まで呼び起こそうとします。"
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "楽しい感受を、そのまま知る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、また、では、どのように、比丘は、諸々の感受における感受の随観ある者として〔世に〕住むのですか。比丘たちよ、ここに、比丘が、あるいは、安楽の感受（楽受）を感受しているなら、『〔わたしは〕安楽の感受を感受する』と覚知し、あるいは、苦痛の感受（苦受）を感受しているなら、『〔わたしは〕苦痛の感受を感受する』と覚知し、あるいは、苦でもなく楽でもない感受（不苦不楽受）を感受しているなら、『〔わたしは〕苦でもなく楽でもない感受を感受する』と覚知し、",
            "evidenceFrames": [
              "references/scripture-proof/a046.jpg",
              "references/scripture-proof/b002.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/B403B03F-8A20-4FBA-AB70-792401ED5DFA.jpeg",
        "dimensions": [
          1681,
          935
        ]
      },
      {
        "scene": "S13",
        "title": "楽受を、そのまま知る",
        "paragraphId": "S13-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "でも、その一瞬に、受念処は右の絵のような「ただ知る」ハンドブレーキを教えてくれます。心の中で静かに、「楽しい感受が生じた」と知るのです。"
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "楽しい感受を、そのまま知る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、また、では、どのように、比丘は、諸々の感受における感受の随観ある者として〔世に〕住むのですか。比丘たちよ、ここに、比丘が、あるいは、安楽の感受（楽受）を感受しているなら、『〔わたしは〕安楽の感受を感受する』と覚知し、あるいは、苦痛の感受（苦受）を感受しているなら、『〔わたしは〕苦痛の感受を感受する』と覚知し、あるいは、苦でもなく楽でもない感受（不苦不楽受）を感受しているなら、『〔わたしは〕苦でもなく楽でもない感受を感受する』と覚知し、",
            "evidenceFrames": [
              "references/scripture-proof/a046.jpg",
              "references/scripture-proof/b002.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/B403B03F-8A20-4FBA-AB70-792401ED5DFA.jpeg",
        "dimensions": [
          1681,
          935
        ]
      },
      {
        "scene": "S13",
        "title": "楽受を、そのまま知る",
        "paragraphId": "S13-P05",
        "paragraphNumber": 5,
        "part": 1,
        "lines": [
          "ぱちん！ 時間が止まり、鎖がほどけました。缶詰を楽しむことは、まだできます。でも、もう、その奴隷ではありません。"
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "楽しい感受を、そのまま知る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、また、では、どのように、比丘は、諸々の感受における感受の随観ある者として〔世に〕住むのですか。比丘たちよ、ここに、比丘が、あるいは、安楽の感受（楽受）を感受しているなら、『〔わたしは〕安楽の感受を感受する』と覚知し、あるいは、苦痛の感受（苦受）を感受しているなら、『〔わたしは〕苦痛の感受を感受する』と覚知し、あるいは、苦でもなく楽でもない感受（不苦不楽受）を感受しているなら、『〔わたしは〕苦でもなく楽でもない感受を感受する』と覚知し、",
            "evidenceFrames": [
              "references/scripture-proof/a046.jpg",
              "references/scripture-proof/b002.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/B403B03F-8A20-4FBA-AB70-792401ED5DFA.jpeg",
        "dimensions": [
          1681,
          935
        ]
      },
      {
        "scene": "S14",
        "title": "苦受を、そのまま知る",
        "paragraphId": "S14-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "続いて経文は、苦しい感受を感じているとき、その感受をそのまま知るよう説きます。つらいときには、どうブレーキをかければよいのでしょう。"
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "苦しい感受を、そのまま知る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、また、では、どのように、比丘は、諸々の感受における感受の随観ある者として〔世に〕住むのですか。比丘たちよ、ここに、比丘が、あるいは、安楽の感受（楽受）を感受しているなら、『〔わたしは〕安楽の感受を感受する』と覚知し、あるいは、苦痛の感受（苦受）を感受しているなら、『〔わたしは〕苦痛の感受を感受する』と覚知し、あるいは、苦でもなく楽でもない感受（不苦不楽受）を感受しているなら、『〔わたしは〕苦でもなく楽でもない感受を感受する』と覚知し、",
            "evidenceFrames": [
              "references/scripture-proof/a046.jpg",
              "references/scripture-proof/b002.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/662A414E-1B2E-4B67-B848-DD8528F029CB.jpeg",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S14",
        "title": "苦受を、そのまま知る",
        "paragraphId": "S14-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "左の絵では、突然の大雨と雷に、小猫はずぶぬれ。心は、苦しい感受の鎖に、ぎゅっとつかまっています。"
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "苦しい感受を、そのまま知る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、また、では、どのように、比丘は、諸々の感受における感受の随観ある者として〔世に〕住むのですか。比丘たちよ、ここに、比丘が、あるいは、安楽の感受（楽受）を感受しているなら、『〔わたしは〕安楽の感受を感受する』と覚知し、あるいは、苦痛の感受（苦受）を感受しているなら、『〔わたしは〕苦痛の感受を感受する』と覚知し、あるいは、苦でもなく楽でもない感受（不苦不楽受）を感受しているなら、『〔わたしは〕苦でもなく楽でもない感受を感受する』と覚知し、",
            "evidenceFrames": [
              "references/scripture-proof/a046.jpg",
              "references/scripture-proof/b002.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/662A414E-1B2E-4B67-B848-DD8528F029CB.jpeg",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S14",
        "title": "苦受を、そのまま知る",
        "paragraphId": "S14-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "脳は思わず文句を言おうとし、怒りや恨みの心が、今にも動きだしそうです。"
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "苦しい感受を、そのまま知る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、また、では、どのように、比丘は、諸々の感受における感受の随観ある者として〔世に〕住むのですか。比丘たちよ、ここに、比丘が、あるいは、安楽の感受（楽受）を感受しているなら、『〔わたしは〕安楽の感受を感受する』と覚知し、あるいは、苦痛の感受（苦受）を感受しているなら、『〔わたしは〕苦痛の感受を感受する』と覚知し、あるいは、苦でもなく楽でもない感受（不苦不楽受）を感受しているなら、『〔わたしは〕苦でもなく楽でもない感受を感受する』と覚知し、",
            "evidenceFrames": [
              "references/scripture-proof/a046.jpg",
              "references/scripture-proof/b002.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/662A414E-1B2E-4B67-B848-DD8528F029CB.jpeg",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S14",
        "title": "苦受を、そのまま知る",
        "paragraphId": "S14-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "でも、怒りが爆発する前に、小猫は右の絵で、すばやく「ただ知る」ハンドブレーキを引きます。静かに、「苦しい感受が生じた」と知るのです。"
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "苦しい感受を、そのまま知る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、また、では、どのように、比丘は、諸々の感受における感受の随観ある者として〔世に〕住むのですか。比丘たちよ、ここに、比丘が、あるいは、安楽の感受（楽受）を感受しているなら、『〔わたしは〕安楽の感受を感受する』と覚知し、あるいは、苦痛の感受（苦受）を感受しているなら、『〔わたしは〕苦痛の感受を感受する』と覚知し、あるいは、苦でもなく楽でもない感受（不苦不楽受）を感受しているなら、『〔わたしは〕苦でもなく楽でもない感受を感受する』と覚知し、",
            "evidenceFrames": [
              "references/scripture-proof/a046.jpg",
              "references/scripture-proof/b002.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/662A414E-1B2E-4B67-B848-DD8528F029CB.jpeg",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S14",
        "title": "苦受を、そのまま知る",
        "paragraphId": "S14-P05",
        "paragraphNumber": 5,
        "part": 1,
        "lines": [
          "ぱちん！ 時間が止まり、怒りの鎖がたちまちほどけました。外では雨が降り続いていても、心の空は、もう晴れています。"
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "苦しい感受を、そのまま知る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、また、では、どのように、比丘は、諸々の感受における感受の随観ある者として〔世に〕住むのですか。比丘たちよ、ここに、比丘が、あるいは、安楽の感受（楽受）を感受しているなら、『〔わたしは〕安楽の感受を感受する』と覚知し、あるいは、苦痛の感受（苦受）を感受しているなら、『〔わたしは〕苦痛の感受を感受する』と覚知し、あるいは、苦でもなく楽でもない感受（不苦不楽受）を感受しているなら、『〔わたしは〕苦でもなく楽でもない感受を感受する』と覚知し、",
            "evidenceFrames": [
              "references/scripture-proof/a046.jpg",
              "references/scripture-proof/b002.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/662A414E-1B2E-4B67-B848-DD8528F029CB.jpeg",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S15",
        "title": "感受の図鑑",
        "paragraphId": "S15-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "苦や楽の中でブレーキをかけることを覚えると、仏陀はさらに視点を近づけ、感受をもっと細かく見分ける、三つの組み合わせへと導いてくれます。"
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "体と心の感受の分類"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、また、では、どのように、比丘は、諸々の感受における感受の随観ある者として〔世に〕住むのですか。比丘たちよ、ここに、比丘が、あるいは、安楽の感受（楽受）を感受しているなら、『〔わたしは〕安楽の感受を感受する』と覚知し、あるいは、苦痛の感受（苦受）を感受しているなら、『〔わたしは〕苦痛の感受を感受する』と覚知し、あるいは、苦でもなく楽でもない感受（不苦不楽受）を感受しているなら、『〔わたしは〕苦でもなく楽でもない感受を感受する』と覚知し、あるいは、財貨を有する安楽（世俗の安楽）の感受を感受しているなら、『〔わたしは〕財貨を有する安楽の感受を感受する』と覚知し、あるいは、財貨なき安楽（非俗の安楽）の感受を感受しているなら、『〔わたしは〕財貨なき安楽の感受を感受する』と覚知し、あるいは、財貨を有する苦痛の感受を感受しているなら、『〔わたしは〕財貨を有する苦痛の感受を感受する』と覚知し、あるいは、財貨なき苦痛の感受を感受しているなら、『〔わたしは〕財貨なき苦痛の感受を感受する』と覚知し、あるいは、財貨を有する苦でもなく楽でもない感受を感受しているなら、『〔わたしは〕財貨を有する苦でもなく楽でもない感受を感受する』と覚知し、あるいは、財貨なき苦でもなく楽でもない感受を感受しているなら、『〔わたしは〕財貨なき苦でもなく楽でもない感受を感受する』と覚知します。",
            "evidenceFrames": [
              "references/scripture-proof/b006.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳MA98は身／心・食／無食・欲／無欲を列挙します。以下のMN10は世俗／非俗を含む九種の感受を挙げ、分類の文言と数は一致しません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/D86791B4-6640-4FD4-BA5D-EF3E04B87F97.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S15",
        "title": "感受の図鑑",
        "paragraphId": "S15-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "まず、この感受は体から生じたのか、心から生じたのかを見分けます。体と心の違いです。"
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "体と心の感受の分類"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、また、では、どのように、比丘は、諸々の感受における感受の随観ある者として〔世に〕住むのですか。比丘たちよ、ここに、比丘が、あるいは、安楽の感受（楽受）を感受しているなら、『〔わたしは〕安楽の感受を感受する』と覚知し、あるいは、苦痛の感受（苦受）を感受しているなら、『〔わたしは〕苦痛の感受を感受する』と覚知し、あるいは、苦でもなく楽でもない感受（不苦不楽受）を感受しているなら、『〔わたしは〕苦でもなく楽でもない感受を感受する』と覚知し、あるいは、財貨を有する安楽（世俗の安楽）の感受を感受しているなら、『〔わたしは〕財貨を有する安楽の感受を感受する』と覚知し、あるいは、財貨なき安楽（非俗の安楽）の感受を感受しているなら、『〔わたしは〕財貨なき安楽の感受を感受する』と覚知し、あるいは、財貨を有する苦痛の感受を感受しているなら、『〔わたしは〕財貨を有する苦痛の感受を感受する』と覚知し、あるいは、財貨なき苦痛の感受を感受しているなら、『〔わたしは〕財貨なき苦痛の感受を感受する』と覚知し、あるいは、財貨を有する苦でもなく楽でもない感受を感受しているなら、『〔わたしは〕財貨を有する苦でもなく楽でもない感受を感受する』と覚知し、あるいは、財貨なき苦でもなく楽でもない感受を感受しているなら、『〔わたしは〕財貨なき苦でもなく楽でもない感受を感受する』と覚知します。",
            "evidenceFrames": [
              "references/scripture-proof/b006.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳MA98は身／心・食／無食・欲／無欲を列挙します。以下のMN10は世俗／非俗を含む九種の感受を挙げ、分類の文言と数は一致しません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/D86791B4-6640-4FD4-BA5D-EF3E04B87F97.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S15",
        "title": "感受の図鑑",
        "paragraphId": "S15-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "感覚的な欲求が満たされた世俗の楽しみなのか。それとも、物欲を離れ、心が静まることから生じる、精神的な喜びなのか。"
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  3
                ],
                "focus": "世俗と非俗の感受の分類"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、また、では、どのように、比丘は、諸々の感受における感受の随観ある者として〔世に〕住むのですか。比丘たちよ、ここに、比丘が、あるいは、安楽の感受（楽受）を感受しているなら、『〔わたしは〕安楽の感受を感受する』と覚知し、あるいは、苦痛の感受（苦受）を感受しているなら、『〔わたしは〕苦痛の感受を感受する』と覚知し、あるいは、苦でもなく楽でもない感受（不苦不楽受）を感受しているなら、『〔わたしは〕苦でもなく楽でもない感受を感受する』と覚知し、あるいは、財貨を有する安楽（世俗の安楽）の感受を感受しているなら、『〔わたしは〕財貨を有する安楽の感受を感受する』と覚知し、あるいは、財貨なき安楽（非俗の安楽）の感受を感受しているなら、『〔わたしは〕財貨なき安楽の感受を感受する』と覚知し、あるいは、財貨を有する苦痛の感受を感受しているなら、『〔わたしは〕財貨を有する苦痛の感受を感受する』と覚知し、あるいは、財貨なき苦痛の感受を感受しているなら、『〔わたしは〕財貨なき苦痛の感受を感受する』と覚知し、あるいは、財貨を有する苦でもなく楽でもない感受を感受しているなら、『〔わたしは〕財貨を有する苦でもなく楽でもない感受を感受する』と覚知し、あるいは、財貨なき苦でもなく楽でもない感受を感受しているなら、『〔わたしは〕財貨なき苦でもなく楽でもない感受を感受する』と覚知します。",
            "evidenceFrames": [
              "references/scripture-proof/b006.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳MA98は身／心・食／無食・欲／無欲を列挙します。以下のMN10は世俗／非俗を含む九種の感受を挙げ、分類の文言と数は一致しません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/D86791B4-6640-4FD4-BA5D-EF3E04B87F97.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S15",
        "title": "感受の図鑑",
        "paragraphId": "S15-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "また、その喜びの奥には、「つかんで離したくない」という不安な欲望があるのでしょうか。それとも、見返りを求めない自由さがあるのでしょうか。欲があるか、離れているかの違いです。"
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  4,
                  5
                ],
                "focus": "欲と離欲を、そのまま知る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、また、では、どのように、比丘は、諸々の感受における感受の随観ある者として〔世に〕住むのですか。比丘たちよ、ここに、比丘が、あるいは、安楽の感受（楽受）を感受しているなら、『〔わたしは〕安楽の感受を感受する』と覚知し、あるいは、苦痛の感受（苦受）を感受しているなら、『〔わたしは〕苦痛の感受を感受する』と覚知し、あるいは、苦でもなく楽でもない感受（不苦不楽受）を感受しているなら、『〔わたしは〕苦でもなく楽でもない感受を感受する』と覚知し、あるいは、財貨を有する安楽（世俗の安楽）の感受を感受しているなら、『〔わたしは〕財貨を有する安楽の感受を感受する』と覚知し、あるいは、財貨なき安楽（非俗の安楽）の感受を感受しているなら、『〔わたしは〕財貨なき安楽の感受を感受する』と覚知し、あるいは、財貨を有する苦痛の感受を感受しているなら、『〔わたしは〕財貨を有する苦痛の感受を感受する』と覚知し、あるいは、財貨なき苦痛の感受を感受しているなら、『〔わたしは〕財貨なき苦痛の感受を感受する』と覚知し、あるいは、財貨を有する苦でもなく楽でもない感受を感受しているなら、『〔わたしは〕財貨を有する苦でもなく楽でもない感受を感受する』と覚知し、あるいは、財貨なき苦でもなく楽でもない感受を感受しているなら、『〔わたしは〕財貨なき苦でもなく楽でもない感受を感受する』と覚知します。",
            "evidenceFrames": [
              "references/scripture-proof/b006.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳MA98は身／心・食／無食・欲／無欲を列挙します。以下のMN10は世俗／非俗を含む九種の感受を挙げ、分類の文言と数は一致しません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/D86791B4-6640-4FD4-BA5D-EF3E04B87F97.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S15",
        "title": "感受の図鑑",
        "paragraphId": "S15-P05",
        "paragraphNumber": 5,
        "part": 1,
        "lines": [
          "どのような感受にも、小猫は図鑑に「ただ知る」の印を押します。はっきり見て、見分ければ、それは脳の一つの部品。もう、あなたを乗っ取ることはできません。"
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  4,
                  5
                ],
                "focus": "欲と離欲を、そのまま知る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、また、では、どのように、比丘は、諸々の感受における感受の随観ある者として〔世に〕住むのですか。比丘たちよ、ここに、比丘が、あるいは、安楽の感受（楽受）を感受しているなら、『〔わたしは〕安楽の感受を感受する』と覚知し、あるいは、苦痛の感受（苦受）を感受しているなら、『〔わたしは〕苦痛の感受を感受する』と覚知し、あるいは、苦でもなく楽でもない感受（不苦不楽受）を感受しているなら、『〔わたしは〕苦でもなく楽でもない感受を感受する』と覚知し、あるいは、財貨を有する安楽（世俗の安楽）の感受を感受しているなら、『〔わたしは〕財貨を有する安楽の感受を感受する』と覚知し、あるいは、財貨なき安楽（非俗の安楽）の感受を感受しているなら、『〔わたしは〕財貨なき安楽の感受を感受する』と覚知し、あるいは、財貨を有する苦痛の感受を感受しているなら、『〔わたしは〕財貨を有する苦痛の感受を感受する』と覚知し、あるいは、財貨なき苦痛の感受を感受しているなら、『〔わたしは〕財貨なき苦痛の感受を感受する』と覚知し、あるいは、財貨を有する苦でもなく楽でもない感受を感受しているなら、『〔わたしは〕財貨を有する苦でもなく楽でもない感受を感受する』と覚知し、あるいは、財貨なき苦でもなく楽でもない感受を感受しているなら、『〔わたしは〕財貨なき苦でもなく楽でもない感受を感受する』と覚知します。",
            "evidenceFrames": [
              "references/scripture-proof/b006.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳MA98は身／心・食／無食・欲／無欲を列挙します。以下のMN10は世俗／非俗を含む九種の感受を挙げ、分類の文言と数は一致しません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/D86791B4-6640-4FD4-BA5D-EF3E04B87F97.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S16",
        "title": "内と外の感受を観る",
        "paragraphId": "S16-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "気づきの透視鏡がくっきりしてくると、自分の心の波を内側から見つめられます。周りの状況が変わったときや、誰かが怒ったり、不安そうにしているときにも、"
        ],
        "quotes": [
          {
            "quoteId": "Q10",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1
                ],
                "focus": "内と外の感受を、感受として観る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "かくのごとく、あるいは、内に、諸々の感受における感受の随観ある者として〔世に〕住み、あるいは、外に、諸々の感受における感受の随観ある者として〔世に〕住み、あるいは、内と外に、諸々の感受における感受の随観ある者として〔世に〕住みます。あるいは、諸々の感受において、集起の法（性質）の随観ある者として〔世に〕住み、あるいは、諸々の感受において、衰失の法（性質）の随観ある者として〔世に〕住み、あるいは、諸々の感受において、集起と衰失の法（性質）の随観ある者として〔世に〕住みます。また、あるいは、知あるためのみに、気づきあるためのみに、まさしく、そのかぎりにおいて、『諸々の感受が存在する』と、彼に、気づきが現起するところと成り、そして、依存なき者として〔世に〕住み、さらに、何であれ、世において、〔何も〕執取しません。比丘たちよ、このようにもまた、まさに、比丘は、諸々の感受における感受の随観ある者として〔世に〕住みます。",
            "evidenceFrames": [
              "references/scripture-proof/b011.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "「少少観」は漢訳MA98の表現です。以下はMN10の内・外の感受の観察の原文であり、「少少観」の日本語訳として関西訳に付け加えたものではありません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/236DF7C4-998F-425E-8C89-C3AE82F54330.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S16",
        "title": "内と外の感受を観る",
        "paragraphId": "S16-P01",
        "paragraphNumber": 1,
        "part": 2,
        "lines": [
          "表面だけではなく、その奥にある感受の波が見えてきます。"
        ],
        "quotes": [
          {
            "quoteId": "Q10",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1
                ],
                "focus": "内と外の感受を、感受として観る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "かくのごとく、あるいは、内に、諸々の感受における感受の随観ある者として〔世に〕住み、あるいは、外に、諸々の感受における感受の随観ある者として〔世に〕住み、あるいは、内と外に、諸々の感受における感受の随観ある者として〔世に〕住みます。あるいは、諸々の感受において、集起の法（性質）の随観ある者として〔世に〕住み、あるいは、諸々の感受において、衰失の法（性質）の随観ある者として〔世に〕住み、あるいは、諸々の感受において、集起と衰失の法（性質）の随観ある者として〔世に〕住みます。また、あるいは、知あるためのみに、気づきあるためのみに、まさしく、そのかぎりにおいて、『諸々の感受が存在する』と、彼に、気づきが現起するところと成り、そして、依存なき者として〔世に〕住み、さらに、何であれ、世において、〔何も〕執取しません。比丘たちよ、このようにもまた、まさに、比丘は、諸々の感受における感受の随観ある者として〔世に〕住みます。",
            "evidenceFrames": [
              "references/scripture-proof/b011.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "「少少観」は漢訳MA98の表現です。以下はMN10の内・外の感受の観察の原文であり、「少少観」の日本語訳として関西訳に付け加えたものではありません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/236DF7C4-998F-425E-8C89-C3AE82F54330.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S16",
        "title": "内と外の感受を観る",
        "paragraphId": "S16-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "さまざまな感受の働きを前に、仏陀は経の結びで、少しずつ観ることを教えます。気づく力は、一足飛びには育ちません。"
        ],
        "quotes": [
          {
            "quoteId": "Q10",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  2,
                  3
                ],
                "focus": "少しずつ、感受を感受として観る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "かくのごとく、あるいは、内に、諸々の感受における感受の随観ある者として〔世に〕住み、あるいは、外に、諸々の感受における感受の随観ある者として〔世に〕住み、あるいは、内と外に、諸々の感受における感受の随観ある者として〔世に〕住みます。あるいは、諸々の感受において、集起の法（性質）の随観ある者として〔世に〕住み、あるいは、諸々の感受において、衰失の法（性質）の随観ある者として〔世に〕住み、あるいは、諸々の感受において、集起と衰失の法（性質）の随観ある者として〔世に〕住みます。また、あるいは、知あるためのみに、気づきあるためのみに、まさしく、そのかぎりにおいて、『諸々の感受が存在する』と、彼に、気づきが現起するところと成り、そして、依存なき者として〔世に〕住み、さらに、何であれ、世において、〔何も〕執取しません。比丘たちよ、このようにもまた、まさに、比丘は、諸々の感受における感受の随観ある者として〔世に〕住みます。",
            "evidenceFrames": [
              "references/scripture-proof/b011.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "「少少観」は漢訳MA98の表現です。以下はMN10の内・外の感受の観察の原文であり、「少少観」の日本語訳として関西訳に付け加えたものではありません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/236DF7C4-998F-425E-8C89-C3AE82F54330.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S16",
        "title": "内と外の感受を観る",
        "paragraphId": "S16-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "小さな一部分から始め、生じる感受の一つ一つを、少しずつ、深く見つめていくのです。"
        ],
        "quotes": [
          {
            "quoteId": "Q10",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  2,
                  3
                ],
                "focus": "少しずつ、感受を感受として観る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "かくのごとく、あるいは、内に、諸々の感受における感受の随観ある者として〔世に〕住み、あるいは、外に、諸々の感受における感受の随観ある者として〔世に〕住み、あるいは、内と外に、諸々の感受における感受の随観ある者として〔世に〕住みます。あるいは、諸々の感受において、集起の法（性質）の随観ある者として〔世に〕住み、あるいは、諸々の感受において、衰失の法（性質）の随観ある者として〔世に〕住み、あるいは、諸々の感受において、集起と衰失の法（性質）の随観ある者として〔世に〕住みます。また、あるいは、知あるためのみに、気づきあるためのみに、まさしく、そのかぎりにおいて、『諸々の感受が存在する』と、彼に、気づきが現起するところと成り、そして、依存なき者として〔世に〕住み、さらに、何であれ、世において、〔何も〕執取しません。比丘たちよ、このようにもまた、まさに、比丘は、諸々の感受における感受の随観ある者として〔世に〕住みます。",
            "evidenceFrames": [
              "references/scripture-proof/b011.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "「少少観」は漢訳MA98の表現です。以下はMN10の内・外の感受の観察の原文であり、「少少観」の日本語訳として関西訳に付け加えたものではありません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/236DF7C4-998F-425E-8C89-C3AE82F54330.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S16",
        "title": "内と外の感受を観る",
        "paragraphId": "S16-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "細やかな観察を続けられると、やみくもな感情の衝突に巻き込まれず、明晰さと思いやりをもって、感受に気づきを確立できます。"
        ],
        "quotes": [
          {
            "quoteId": "Q10",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  4,
                  5
                ],
                "focus": "感受に気づきを確立し、知り、見て、明らかに理解する"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "かくのごとく、あるいは、内に、諸々の感受における感受の随観ある者として〔世に〕住み、あるいは、外に、諸々の感受における感受の随観ある者として〔世に〕住み、あるいは、内と外に、諸々の感受における感受の随観ある者として〔世に〕住みます。あるいは、諸々の感受において、集起の法（性質）の随観ある者として〔世に〕住み、あるいは、諸々の感受において、衰失の法（性質）の随観ある者として〔世に〕住み、あるいは、諸々の感受において、集起と衰失の法（性質）の随観ある者として〔世に〕住みます。また、あるいは、知あるためのみに、気づきあるためのみに、まさしく、そのかぎりにおいて、『諸々の感受が存在する』と、彼に、気づきが現起するところと成り、そして、依存なき者として〔世に〕住み、さらに、何であれ、世において、〔何も〕執取しません。比丘たちよ、このようにもまた、まさに、比丘は、諸々の感受における感受の随観ある者として〔世に〕住みます。",
            "evidenceFrames": [
              "references/scripture-proof/b011.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "「少少観」は漢訳MA98の表現です。以下はMN10の内・外の感受の観察の原文であり、「少少観」の日本語訳として関西訳に付け加えたものではありません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/236DF7C4-998F-425E-8C89-C3AE82F54330.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S16",
        "title": "内と外の感受を観る",
        "paragraphId": "S16-P05",
        "paragraphNumber": 5,
        "part": 1,
        "lines": [
          "これが、知り、見て、明らかに理解するという、仏陀の教えです。少しずつ、ありのままに気づいていくことで、感受が見せる手品を見抜く智慧が育ちます。"
        ],
        "quotes": [
          {
            "quoteId": "Q10",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  4,
                  5
                ],
                "focus": "感受に気づきを確立し、知り、見て、明らかに理解する"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "かくのごとく、あるいは、内に、諸々の感受における感受の随観ある者として〔世に〕住み、あるいは、外に、諸々の感受における感受の随観ある者として〔世に〕住み、あるいは、内と外に、諸々の感受における感受の随観ある者として〔世に〕住みます。あるいは、諸々の感受において、集起の法（性質）の随観ある者として〔世に〕住み、あるいは、諸々の感受において、衰失の法（性質）の随観ある者として〔世に〕住み、あるいは、諸々の感受において、集起と衰失の法（性質）の随観ある者として〔世に〕住みます。また、あるいは、知あるためのみに、気づきあるためのみに、まさしく、そのかぎりにおいて、『諸々の感受が存在する』と、彼に、気づきが現起するところと成り、そして、依存なき者として〔世に〕住み、さらに、何であれ、世において、〔何も〕執取しません。比丘たちよ、このようにもまた、まさに、比丘は、諸々の感受における感受の随観ある者として〔世に〕住みます。",
            "evidenceFrames": [
              "references/scripture-proof/b011.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "「少少観」は漢訳MA98の表現です。以下はMN10の内・外の感受の観察の原文であり、「少少観」の日本語訳として関西訳に付け加えたものではありません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/236DF7C4-998F-425E-8C89-C3AE82F54330.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "D03",
        "title": "観心",
        "sectionDivider": true,
        "lines": [
          "四念処・第三段",
          "思いや感情が天気のように移ろうさまを静かに観る"
        ],
        "quotes": [],
        "image": "",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S17",
        "title": "心念処の観測所",
        "paragraphId": "S17-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "四念処の三つめの場所、「心念処」に来ました。まずは、客観的な気象観測員になってみましょう。"
        ],
        "quotes": [
          {
            "quoteId": "Q11",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "欲と怒りの有無を、ありのままに知る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、また、では、どのように、比丘は、心における心の随観ある者として〔世に〕住むのですか。比丘たちよ、ここに、比丘が、あるいは、貪欲を有する心を、『貪欲を有する心である』と覚知します。あるいは、貪欲を離れた心を、『貪欲を離れた心である』と覚知します。あるいは、憤怒を有する心を、『憤怒を有する心である』と覚知します。あるいは、憤怒を離れた心を、『憤怒を離れた心である』と覚知します。あるいは、迷妄を有する心を、『迷妄を有する心である』と覚知します。あるいは、迷妄を離れた心を、『迷妄を離れた心である』と覚知します。あるいは、退縮した心を、『退縮した心である』と覚知します。あるいは、散乱した心を、『散乱した心である』と覚知します。あるいは、莫大なる心を、『莫大なる心である』と覚知します。あるいは、莫大ならざる心を、『莫大ならざる心である』と覚知します。あるいは、有上なる心を、『有上なる心である』と覚知します。あるいは、無上なる心を、『無上なる心である』と覚知します。あるいは、定められた心を、『定められた心である』と覚知します。あるいは、定められていない心を、『定められていない心である』と覚知します。あるいは、解脱した心を、『解脱した心である』と覚知します。あるいは、解脱していない心を、『解脱していない心である』と覚知します。",
            "evidenceFrames": [
              "references/scripture-proof/b015.jpg"
            ],
            "afterParagraph": 2,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/7DB731F6-CA65-4F5F-A665-5221D2194981.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S17",
        "title": "心念処の観測所",
        "paragraphId": "S17-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "経の教えのとおり、欲望や怒りが生じたら、今は欲のある心、怒りのある心だと、そのまま記録します。煩悩が消えたら、今は欲のない心、怒りのない心だと、そのまま知ります。"
        ],
        "quotes": [
          {
            "quoteId": "Q11",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "欲と怒りの有無を、ありのままに知る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、また、では、どのように、比丘は、心における心の随観ある者として〔世に〕住むのですか。比丘たちよ、ここに、比丘が、あるいは、貪欲を有する心を、『貪欲を有する心である』と覚知します。あるいは、貪欲を離れた心を、『貪欲を離れた心である』と覚知します。あるいは、憤怒を有する心を、『憤怒を有する心である』と覚知します。あるいは、憤怒を離れた心を、『憤怒を離れた心である』と覚知します。あるいは、迷妄を有する心を、『迷妄を有する心である』と覚知します。あるいは、迷妄を離れた心を、『迷妄を離れた心である』と覚知します。あるいは、退縮した心を、『退縮した心である』と覚知します。あるいは、散乱した心を、『散乱した心である』と覚知します。あるいは、莫大なる心を、『莫大なる心である』と覚知します。あるいは、莫大ならざる心を、『莫大ならざる心である』と覚知します。あるいは、有上なる心を、『有上なる心である』と覚知します。あるいは、無上なる心を、『無上なる心である』と覚知します。あるいは、定められた心を、『定められた心である』と覚知します。あるいは、定められていない心を、『定められていない心である』と覚知します。あるいは、解脱した心を、『解脱した心である』と覚知します。あるいは、解脱していない心を、『解脱していない心である』と覚知します。",
            "evidenceFrames": [
              "references/scripture-proof/b015.jpg"
            ],
            "afterParagraph": 2,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/7DB731F6-CA65-4F5F-A665-5221D2194981.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S18",
        "title": "観心無常",
        "paragraphId": "S18-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "観測を続けていると、散らばった心や、集中した心は、いったいどこから来るのだろう、と気になってきます。"
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5,
                  6
                ],
                "focus": "生起・消滅・その両方を観る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "あるいは、心において、集起の法（性質）の随観ある者として〔世に〕住み、あるいは、心において、衰失の法（性質）の随観ある者として〔世に〕住み、あるいは、心において、集起と衰失の法（性質）の随観ある者として〔世に〕住みます。",
            "evidenceFrames": [
              "references/scripture-proof/b019.jpg"
            ],
            "afterParagraph": 6,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳EA12.1全体の平行経。ここでは心の集起と衰失を観るMN10の箇所を引用しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『増一阿含経』第12品第1経（大正蔵 T02n0125）｜東京大学SAT",
            "originalTaishoId": "T02n0125"
          }
        ],
        "image": "../../docs/mindfulness/assets/B8B53DDC-3F80-45AF-A76C-09EBC836A630.jpeg",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S18",
        "title": "観心無常",
        "paragraphId": "S18-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "心は、森をさまよう猿のようなものです。枝をつかみ、一つを離しては別の一つをつかみ、少しも休みません。その枝は、外にあるさまざまな条件や状況です。"
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5,
                  6
                ],
                "focus": "生起・消滅・その両方を観る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "あるいは、心において、集起の法（性質）の随観ある者として〔世に〕住み、あるいは、心において、衰失の法（性質）の随観ある者として〔世に〕住み、あるいは、心において、集起と衰失の法（性質）の随観ある者として〔世に〕住みます。",
            "evidenceFrames": [
              "references/scripture-proof/b019.jpg"
            ],
            "afterParagraph": 6,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳EA12.1全体の平行経。ここでは心の集起と衰失を観るMN10の箇所を引用しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『増一阿含経』第12品第1経（大正蔵 T02n0125）｜東京大学SAT",
            "originalTaishoId": "T02n0125"
          },
          {
            "quoteId": "Q15",
            "relation": "他場面を補う対照（この場面の下部字幕ではありません）",
            "mappings": [
              {
                "paragraphs": [
                  2,
                  3,
                  4
                ],
                "focus": "枝をつかんで移る猿と、心・意・識の生起と消滅"
              }
            ],
            "source": "SN12.61〈無聞の者の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、しかしながら、すなわち、まさに、この、『心』ともまた〔説かれ〕、『意』ともまた〔説かれ〕、『識知〔作用〕』ともまた説かれるものがあり、それは、そして、夜には、さらに、昼には、まさしく、他なるものとして生起し、他なるものとして止滅します。比丘たちよ、それは、たとえば、また、猿が、林のなかや森のなかを歩みつつ、枝を掴み、それを解き放っては、他のものを掴み、それを解き放っては、他のものを掴むように、比丘たちよ、まさしく、このように、まさに、すなわち、まさに、この、『心』ともまた〔説かれ〕、『意』ともまた〔説かれ〕、『識知〔作用〕』ともまた説かれるものがあり、それは、そして、夜には、さらに、昼には、まさしく、他なるものとして生起し、他なるものとして止滅します。",
            "evidenceFrames": [
              "references/scripture-proof/b034.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/sn12.61/jpn/kansai",
            "sourceLabel": "SN12.61〈無聞の者の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第289経（大正蔵 T02n0099）｜東京大学SAT",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/mindfulness/assets/B8B53DDC-3F80-45AF-A76C-09EBC836A630.jpeg",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S18",
        "title": "観心無常",
        "paragraphId": "S18-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "嫌な状況を心がつかむと怒りが生じ、好きな状況をつかむと欲望が生じます。条件が過ぎ去り、心が手を離すと、その煩悩や欲望も、"
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5,
                  6
                ],
                "focus": "生起・消滅・その両方を観る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "あるいは、心において、集起の法（性質）の随観ある者として〔世に〕住み、あるいは、心において、衰失の法（性質）の随観ある者として〔世に〕住み、あるいは、心において、集起と衰失の法（性質）の随観ある者として〔世に〕住みます。",
            "evidenceFrames": [
              "references/scripture-proof/b019.jpg"
            ],
            "afterParagraph": 6,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳EA12.1全体の平行経。ここでは心の集起と衰失を観るMN10の箇所を引用しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『増一阿含経』第12品第1経（大正蔵 T02n0125）｜東京大学SAT",
            "originalTaishoId": "T02n0125"
          },
          {
            "quoteId": "Q15",
            "relation": "他場面を補う対照（この場面の下部字幕ではありません）",
            "mappings": [
              {
                "paragraphs": [
                  2,
                  3,
                  4
                ],
                "focus": "枝をつかんで移る猿と、心・意・識の生起と消滅"
              }
            ],
            "source": "SN12.61〈無聞の者の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、しかしながら、すなわち、まさに、この、『心』ともまた〔説かれ〕、『意』ともまた〔説かれ〕、『識知〔作用〕』ともまた説かれるものがあり、それは、そして、夜には、さらに、昼には、まさしく、他なるものとして生起し、他なるものとして止滅します。比丘たちよ、それは、たとえば、また、猿が、林のなかや森のなかを歩みつつ、枝を掴み、それを解き放っては、他のものを掴み、それを解き放っては、他のものを掴むように、比丘たちよ、まさしく、このように、まさに、すなわち、まさに、この、『心』ともまた〔説かれ〕、『意』ともまた〔説かれ〕、『識知〔作用〕』ともまた説かれるものがあり、それは、そして、夜には、さらに、昼には、まさしく、他なるものとして生起し、他なるものとして止滅します。",
            "evidenceFrames": [
              "references/scripture-proof/b034.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/sn12.61/jpn/kansai",
            "sourceLabel": "SN12.61〈無聞の者の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第289経（大正蔵 T02n0099）｜東京大学SAT",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/mindfulness/assets/B8B53DDC-3F80-45AF-A76C-09EBC836A630.jpeg",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S18",
        "title": "観心無常",
        "paragraphId": "S18-P03",
        "paragraphNumber": 3,
        "part": 2,
        "lines": [
          "それに従って消えていきます。"
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5,
                  6
                ],
                "focus": "生起・消滅・その両方を観る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "あるいは、心において、集起の法（性質）の随観ある者として〔世に〕住み、あるいは、心において、衰失の法（性質）の随観ある者として〔世に〕住み、あるいは、心において、集起と衰失の法（性質）の随観ある者として〔世に〕住みます。",
            "evidenceFrames": [
              "references/scripture-proof/b019.jpg"
            ],
            "afterParagraph": 6,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳EA12.1全体の平行経。ここでは心の集起と衰失を観るMN10の箇所を引用しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『増一阿含経』第12品第1経（大正蔵 T02n0125）｜東京大学SAT",
            "originalTaishoId": "T02n0125"
          },
          {
            "quoteId": "Q15",
            "relation": "他場面を補う対照（この場面の下部字幕ではありません）",
            "mappings": [
              {
                "paragraphs": [
                  2,
                  3,
                  4
                ],
                "focus": "枝をつかんで移る猿と、心・意・識の生起と消滅"
              }
            ],
            "source": "SN12.61〈無聞の者の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、しかしながら、すなわち、まさに、この、『心』ともまた〔説かれ〕、『意』ともまた〔説かれ〕、『識知〔作用〕』ともまた説かれるものがあり、それは、そして、夜には、さらに、昼には、まさしく、他なるものとして生起し、他なるものとして止滅します。比丘たちよ、それは、たとえば、また、猿が、林のなかや森のなかを歩みつつ、枝を掴み、それを解き放っては、他のものを掴み、それを解き放っては、他のものを掴むように、比丘たちよ、まさしく、このように、まさに、すなわち、まさに、この、『心』ともまた〔説かれ〕、『意』ともまた〔説かれ〕、『識知〔作用〕』ともまた説かれるものがあり、それは、そして、夜には、さらに、昼には、まさしく、他なるものとして生起し、他なるものとして止滅します。",
            "evidenceFrames": [
              "references/scripture-proof/b034.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/sn12.61/jpn/kansai",
            "sourceLabel": "SN12.61〈無聞の者の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第289経（大正蔵 T02n0099）｜東京大学SAT",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/mindfulness/assets/B8B53DDC-3F80-45AF-A76C-09EBC836A630.jpeg",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S18",
        "title": "観心無常",
        "paragraphId": "S18-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "私たちの心は、このように、さまざまな条件に従って、生じ、消え、また生じるのです。"
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5,
                  6
                ],
                "focus": "生起・消滅・その両方を観る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "あるいは、心において、集起の法（性質）の随観ある者として〔世に〕住み、あるいは、心において、衰失の法（性質）の随観ある者として〔世に〕住み、あるいは、心において、集起と衰失の法（性質）の随観ある者として〔世に〕住みます。",
            "evidenceFrames": [
              "references/scripture-proof/b019.jpg"
            ],
            "afterParagraph": 6,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳EA12.1全体の平行経。ここでは心の集起と衰失を観るMN10の箇所を引用しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『増一阿含経』第12品第1経（大正蔵 T02n0125）｜東京大学SAT",
            "originalTaishoId": "T02n0125"
          },
          {
            "quoteId": "Q15",
            "relation": "他場面を補う対照（この場面の下部字幕ではありません）",
            "mappings": [
              {
                "paragraphs": [
                  2,
                  3,
                  4
                ],
                "focus": "枝をつかんで移る猿と、心・意・識の生起と消滅"
              }
            ],
            "source": "SN12.61〈無聞の者の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、しかしながら、すなわち、まさに、この、『心』ともまた〔説かれ〕、『意』ともまた〔説かれ〕、『識知〔作用〕』ともまた説かれるものがあり、それは、そして、夜には、さらに、昼には、まさしく、他なるものとして生起し、他なるものとして止滅します。比丘たちよ、それは、たとえば、また、猿が、林のなかや森のなかを歩みつつ、枝を掴み、それを解き放っては、他のものを掴み、それを解き放っては、他のものを掴むように、比丘たちよ、まさしく、このように、まさに、すなわち、まさに、この、『心』ともまた〔説かれ〕、『意』ともまた〔説かれ〕、『識知〔作用〕』ともまた説かれるものがあり、それは、そして、夜には、さらに、昼には、まさしく、他なるものとして生起し、他なるものとして止滅します。",
            "evidenceFrames": [
              "references/scripture-proof/b034.jpg"
            ],
            "afterParagraph": 4,
            "sourceHref": "https://suttacentral.net/sn12.61/jpn/kansai",
            "sourceLabel": "SN12.61〈無聞の者の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第289経（大正蔵 T02n0099）｜東京大学SAT",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/mindfulness/assets/B8B53DDC-3F80-45AF-A76C-09EBC836A630.jpeg",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S18",
        "title": "観心無常",
        "paragraphId": "S18-P05",
        "paragraphNumber": 5,
        "part": 1,
        "lines": [
          "条件によって動くこの猿がよく見えれば、常住だと思う顛倒を破れます。心を、固定された実体だと考えがちですが、本当は、変わらない心が一つあるわけではなく、"
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5,
                  6
                ],
                "focus": "生起・消滅・その両方を観る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "あるいは、心において、集起の法（性質）の随観ある者として〔世に〕住み、あるいは、心において、衰失の法（性質）の随観ある者として〔世に〕住み、あるいは、心において、集起と衰失の法（性質）の随観ある者として〔世に〕住みます。",
            "evidenceFrames": [
              "references/scripture-proof/b019.jpg"
            ],
            "afterParagraph": 6,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳EA12.1全体の平行経。ここでは心の集起と衰失を観るMN10の箇所を引用しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『増一阿含経』第12品第1経（大正蔵 T02n0125）｜東京大学SAT",
            "originalTaishoId": "T02n0125"
          }
        ],
        "image": "../../docs/mindfulness/assets/B8B53DDC-3F80-45AF-A76C-09EBC836A630.jpeg",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S18",
        "title": "観心無常",
        "paragraphId": "S18-P05",
        "paragraphNumber": 5,
        "part": 2,
        "lines": [
          "状況に従って、すばやく生じては消える、無数の状態があるのです。"
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5,
                  6
                ],
                "focus": "生起・消滅・その両方を観る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "あるいは、心において、集起の法（性質）の随観ある者として〔世に〕住み、あるいは、心において、衰失の法（性質）の随観ある者として〔世に〕住み、あるいは、心において、集起と衰失の法（性質）の随観ある者として〔世に〕住みます。",
            "evidenceFrames": [
              "references/scripture-proof/b019.jpg"
            ],
            "afterParagraph": 6,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳EA12.1全体の平行経。ここでは心の集起と衰失を観るMN10の箇所を引用しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『増一阿含経』第12品第1経（大正蔵 T02n0125）｜東京大学SAT",
            "originalTaishoId": "T02n0125"
          }
        ],
        "image": "../../docs/mindfulness/assets/B8B53DDC-3F80-45AF-A76C-09EBC836A630.jpeg",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S18",
        "title": "観心無常",
        "paragraphId": "S18-P06",
        "paragraphNumber": 6,
        "part": 1,
        "lines": [
          "「心を観て、その無常を知る」とは、心が条件によって生じ、消える様子を見ることです。条件は続いていても、本当の姿を見たあなたは、もう振り回されません。これが、心念処の自由です。"
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5,
                  6
                ],
                "focus": "生起・消滅・その両方を観る"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "あるいは、心において、集起の法（性質）の随観ある者として〔世に〕住み、あるいは、心において、衰失の法（性質）の随観ある者として〔世に〕住み、あるいは、心において、集起と衰失の法（性質）の随観ある者として〔世に〕住みます。",
            "evidenceFrames": [
              "references/scripture-proof/b019.jpg"
            ],
            "afterParagraph": 6,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳EA12.1全体の平行経。ここでは心の集起と衰失を観るMN10の箇所を引用しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『増一阿含経』第12品第1経（大正蔵 T02n0125）｜東京大学SAT",
            "originalTaishoId": "T02n0125"
          }
        ],
        "image": "../../docs/mindfulness/assets/B8B53DDC-3F80-45AF-A76C-09EBC836A630.jpeg",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "D04",
        "title": "観法",
        "sectionDivider": true,
        "lines": [
          "四念処・第四段",
          "五蓋を見分け、七覚支を育て、無我を観る"
        ],
        "quotes": [],
        "image": "",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S19",
        "title": "法念処：五蓋を見分ける",
        "paragraphId": "S19-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "四念処の最後の場所、「法念処」に来ました。"
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "欲・怒り・眠気・掉挙と後悔・疑い、およびその生起と消滅"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、ここに、比丘が、あるいは、内に、欲望〔の対象〕にたいする欲〔の思い〕（欲貪）が存在しているのを、『わたしの内に、欲望〔の対象〕にたいする欲〔の思い〕が存在する』と覚知します。あるいは、内に、欲望〔の対象〕にたいする欲〔の思い〕が存在していないのを、『わたしの内に、欲望〔の対象〕にたいする欲〔の思い〕が存在しない』と覚知します。さらに、すなわち、〔いまだ〕生起していない欲望〔の対象〕にたいする欲〔の思い〕の生起が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕生起した欲望〔の対象〕にたいする欲〔の思い〕の捨棄が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕捨棄した欲望〔の対象〕にたいする欲〔の思い〕の未来に生起なきことが有るとおりに、そして、それを覚知します。\n\nあるいは、内に、憎悪〔の思い〕（瞋恚）が存在しているのを、『わたしの内に、憎悪〔の思い〕が存在する』と覚知します。\n\nあるいは、内に、〔心の〕沈滞と眠気（昏沈睡眠）が存在しているのを、『わたしの内に、〔心の〕沈滞と眠気が存在する』と覚知します。\n\nあるいは、内に、〔心の〕高揚と悔恨（掉挙悪作）が存在しているのを、『わたしの内に、〔心の〕高揚と悔恨が存在する』と覚知します。\n\nあるいは、内に、疑惑〔の思い〕（疑）が存在しているのを、『わたしの内に、疑惑〔の思い〕が存在する』と覚知します。あるいは、内に、疑惑〔の思い〕が存在していないのを、『わたしの内に、疑惑〔の思い〕が存在しない』と覚知します。さらに、すなわち、〔いまだ〕生起していない疑惑〔の思い〕の生起が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕生起した疑惑〔の思い〕の捨棄が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕捨棄した疑惑〔の思い〕の未来に生起なきことが有るとおりに、そして、それを覚知します。",
            "evidenceFrames": [
              "references/scripture-proof/b025.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "五蓋の箇所から抜粋。欲貪と疑についての全文、および中間の三蓋の最初の文を、原文のまま示しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/95D90BB7-2405-4DCC-BAA1-20C484761D9E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S19",
        "title": "法念処：五蓋を見分ける",
        "paragraphId": "S19-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "小猫の気づく力は、とても鋭くなりました。本当の心の清浄と解脱へ、進もうとしています。"
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "欲・怒り・眠気・掉挙と後悔・疑い、およびその生起と消滅"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、ここに、比丘が、あるいは、内に、欲望〔の対象〕にたいする欲〔の思い〕（欲貪）が存在しているのを、『わたしの内に、欲望〔の対象〕にたいする欲〔の思い〕が存在する』と覚知します。あるいは、内に、欲望〔の対象〕にたいする欲〔の思い〕が存在していないのを、『わたしの内に、欲望〔の対象〕にたいする欲〔の思い〕が存在しない』と覚知します。さらに、すなわち、〔いまだ〕生起していない欲望〔の対象〕にたいする欲〔の思い〕の生起が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕生起した欲望〔の対象〕にたいする欲〔の思い〕の捨棄が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕捨棄した欲望〔の対象〕にたいする欲〔の思い〕の未来に生起なきことが有るとおりに、そして、それを覚知します。\n\nあるいは、内に、憎悪〔の思い〕（瞋恚）が存在しているのを、『わたしの内に、憎悪〔の思い〕が存在する』と覚知します。\n\nあるいは、内に、〔心の〕沈滞と眠気（昏沈睡眠）が存在しているのを、『わたしの内に、〔心の〕沈滞と眠気が存在する』と覚知します。\n\nあるいは、内に、〔心の〕高揚と悔恨（掉挙悪作）が存在しているのを、『わたしの内に、〔心の〕高揚と悔恨が存在する』と覚知します。\n\nあるいは、内に、疑惑〔の思い〕（疑）が存在しているのを、『わたしの内に、疑惑〔の思い〕が存在する』と覚知します。あるいは、内に、疑惑〔の思い〕が存在していないのを、『わたしの内に、疑惑〔の思い〕が存在しない』と覚知します。さらに、すなわち、〔いまだ〕生起していない疑惑〔の思い〕の生起が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕生起した疑惑〔の思い〕の捨棄が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕捨棄した疑惑〔の思い〕の未来に生起なきことが有るとおりに、そして、それを覚知します。",
            "evidenceFrames": [
              "references/scripture-proof/b025.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "五蓋の箇所から抜粋。欲貪と疑についての全文、および中間の三蓋の最初の文を、原文のまま示しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/95D90BB7-2405-4DCC-BAA1-20C484761D9E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S19",
        "title": "法念処：五蓋を見分ける",
        "paragraphId": "S19-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "けれども、道の前に立ちはだかるのは、心の迷路にいる五つの敵役。仏陀は「五蓋」と呼びました。厚いふたのように、智慧の光を覆ってしまうのです。"
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "欲・怒り・眠気・掉挙と後悔・疑い、およびその生起と消滅"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、ここに、比丘が、あるいは、内に、欲望〔の対象〕にたいする欲〔の思い〕（欲貪）が存在しているのを、『わたしの内に、欲望〔の対象〕にたいする欲〔の思い〕が存在する』と覚知します。あるいは、内に、欲望〔の対象〕にたいする欲〔の思い〕が存在していないのを、『わたしの内に、欲望〔の対象〕にたいする欲〔の思い〕が存在しない』と覚知します。さらに、すなわち、〔いまだ〕生起していない欲望〔の対象〕にたいする欲〔の思い〕の生起が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕生起した欲望〔の対象〕にたいする欲〔の思い〕の捨棄が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕捨棄した欲望〔の対象〕にたいする欲〔の思い〕の未来に生起なきことが有るとおりに、そして、それを覚知します。\n\nあるいは、内に、憎悪〔の思い〕（瞋恚）が存在しているのを、『わたしの内に、憎悪〔の思い〕が存在する』と覚知します。\n\nあるいは、内に、〔心の〕沈滞と眠気（昏沈睡眠）が存在しているのを、『わたしの内に、〔心の〕沈滞と眠気が存在する』と覚知します。\n\nあるいは、内に、〔心の〕高揚と悔恨（掉挙悪作）が存在しているのを、『わたしの内に、〔心の〕高揚と悔恨が存在する』と覚知します。\n\nあるいは、内に、疑惑〔の思い〕（疑）が存在しているのを、『わたしの内に、疑惑〔の思い〕が存在する』と覚知します。あるいは、内に、疑惑〔の思い〕が存在していないのを、『わたしの内に、疑惑〔の思い〕が存在しない』と覚知します。さらに、すなわち、〔いまだ〕生起していない疑惑〔の思い〕の生起が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕生起した疑惑〔の思い〕の捨棄が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕捨棄した疑惑〔の思い〕の未来に生起なきことが有るとおりに、そして、それを覚知します。",
            "evidenceFrames": [
              "references/scripture-proof/b025.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "五蓋の箇所から抜粋。欲貪と疑についての全文、および中間の三蓋の最初の文を、原文のまま示しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/95D90BB7-2405-4DCC-BAA1-20C484761D9E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S19",
        "title": "法念処：五蓋を見分ける",
        "paragraphId": "S19-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "しがみついて離さない「欲望」、かっと燃え上がる「怒り」、眠く重くなる「昏沈と眠気」、そわそわして悔やむ「掉挙と後悔」、"
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "欲・怒り・眠気・掉挙と後悔・疑い、およびその生起と消滅"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、ここに、比丘が、あるいは、内に、欲望〔の対象〕にたいする欲〔の思い〕（欲貪）が存在しているのを、『わたしの内に、欲望〔の対象〕にたいする欲〔の思い〕が存在する』と覚知します。あるいは、内に、欲望〔の対象〕にたいする欲〔の思い〕が存在していないのを、『わたしの内に、欲望〔の対象〕にたいする欲〔の思い〕が存在しない』と覚知します。さらに、すなわち、〔いまだ〕生起していない欲望〔の対象〕にたいする欲〔の思い〕の生起が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕生起した欲望〔の対象〕にたいする欲〔の思い〕の捨棄が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕捨棄した欲望〔の対象〕にたいする欲〔の思い〕の未来に生起なきことが有るとおりに、そして、それを覚知します。\n\nあるいは、内に、憎悪〔の思い〕（瞋恚）が存在しているのを、『わたしの内に、憎悪〔の思い〕が存在する』と覚知します。\n\nあるいは、内に、〔心の〕沈滞と眠気（昏沈睡眠）が存在しているのを、『わたしの内に、〔心の〕沈滞と眠気が存在する』と覚知します。\n\nあるいは、内に、〔心の〕高揚と悔恨（掉挙悪作）が存在しているのを、『わたしの内に、〔心の〕高揚と悔恨が存在する』と覚知します。\n\nあるいは、内に、疑惑〔の思い〕（疑）が存在しているのを、『わたしの内に、疑惑〔の思い〕が存在する』と覚知します。あるいは、内に、疑惑〔の思い〕が存在していないのを、『わたしの内に、疑惑〔の思い〕が存在しない』と覚知します。さらに、すなわち、〔いまだ〕生起していない疑惑〔の思い〕の生起が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕生起した疑惑〔の思い〕の捨棄が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕捨棄した疑惑〔の思い〕の未来に生起なきことが有るとおりに、そして、それを覚知します。",
            "evidenceFrames": [
              "references/scripture-proof/b025.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "五蓋の箇所から抜粋。欲貪と疑についての全文、および中間の三蓋の最初の文を、原文のまま示しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/95D90BB7-2405-4DCC-BAA1-20C484761D9E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S19",
        "title": "法念処：五蓋を見分ける",
        "paragraphId": "S19-P04",
        "paragraphNumber": 4,
        "part": 2,
        "lines": [
          "そして、分かれ道でためらい、修行を疑う「疑い」です。"
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "欲・怒り・眠気・掉挙と後悔・疑い、およびその生起と消滅"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、ここに、比丘が、あるいは、内に、欲望〔の対象〕にたいする欲〔の思い〕（欲貪）が存在しているのを、『わたしの内に、欲望〔の対象〕にたいする欲〔の思い〕が存在する』と覚知します。あるいは、内に、欲望〔の対象〕にたいする欲〔の思い〕が存在していないのを、『わたしの内に、欲望〔の対象〕にたいする欲〔の思い〕が存在しない』と覚知します。さらに、すなわち、〔いまだ〕生起していない欲望〔の対象〕にたいする欲〔の思い〕の生起が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕生起した欲望〔の対象〕にたいする欲〔の思い〕の捨棄が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕捨棄した欲望〔の対象〕にたいする欲〔の思い〕の未来に生起なきことが有るとおりに、そして、それを覚知します。\n\nあるいは、内に、憎悪〔の思い〕（瞋恚）が存在しているのを、『わたしの内に、憎悪〔の思い〕が存在する』と覚知します。\n\nあるいは、内に、〔心の〕沈滞と眠気（昏沈睡眠）が存在しているのを、『わたしの内に、〔心の〕沈滞と眠気が存在する』と覚知します。\n\nあるいは、内に、〔心の〕高揚と悔恨（掉挙悪作）が存在しているのを、『わたしの内に、〔心の〕高揚と悔恨が存在する』と覚知します。\n\nあるいは、内に、疑惑〔の思い〕（疑）が存在しているのを、『わたしの内に、疑惑〔の思い〕が存在する』と覚知します。あるいは、内に、疑惑〔の思い〕が存在していないのを、『わたしの内に、疑惑〔の思い〕が存在しない』と覚知します。さらに、すなわち、〔いまだ〕生起していない疑惑〔の思い〕の生起が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕生起した疑惑〔の思い〕の捨棄が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕捨棄した疑惑〔の思い〕の未来に生起なきことが有るとおりに、そして、それを覚知します。",
            "evidenceFrames": [
              "references/scripture-proof/b025.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "五蓋の箇所から抜粋。欲貪と疑についての全文、および中間の三蓋の最初の文を、原文のまま示しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/95D90BB7-2405-4DCC-BAA1-20C484761D9E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S19",
        "title": "法念処：五蓋を見分ける",
        "paragraphId": "S19-P05",
        "paragraphNumber": 5,
        "part": 1,
        "lines": [
          "この五匹の小さな怪物が、いつも、今ここへ帰る道をふさいでいます。"
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "欲・怒り・眠気・掉挙と後悔・疑い、およびその生起と消滅"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、ここに、比丘が、あるいは、内に、欲望〔の対象〕にたいする欲〔の思い〕（欲貪）が存在しているのを、『わたしの内に、欲望〔の対象〕にたいする欲〔の思い〕が存在する』と覚知します。あるいは、内に、欲望〔の対象〕にたいする欲〔の思い〕が存在していないのを、『わたしの内に、欲望〔の対象〕にたいする欲〔の思い〕が存在しない』と覚知します。さらに、すなわち、〔いまだ〕生起していない欲望〔の対象〕にたいする欲〔の思い〕の生起が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕生起した欲望〔の対象〕にたいする欲〔の思い〕の捨棄が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕捨棄した欲望〔の対象〕にたいする欲〔の思い〕の未来に生起なきことが有るとおりに、そして、それを覚知します。\n\nあるいは、内に、憎悪〔の思い〕（瞋恚）が存在しているのを、『わたしの内に、憎悪〔の思い〕が存在する』と覚知します。\n\nあるいは、内に、〔心の〕沈滞と眠気（昏沈睡眠）が存在しているのを、『わたしの内に、〔心の〕沈滞と眠気が存在する』と覚知します。\n\nあるいは、内に、〔心の〕高揚と悔恨（掉挙悪作）が存在しているのを、『わたしの内に、〔心の〕高揚と悔恨が存在する』と覚知します。\n\nあるいは、内に、疑惑〔の思い〕（疑）が存在しているのを、『わたしの内に、疑惑〔の思い〕が存在する』と覚知します。あるいは、内に、疑惑〔の思い〕が存在していないのを、『わたしの内に、疑惑〔の思い〕が存在しない』と覚知します。さらに、すなわち、〔いまだ〕生起していない疑惑〔の思い〕の生起が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕生起した疑惑〔の思い〕の捨棄が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕捨棄した疑惑〔の思い〕の未来に生起なきことが有るとおりに、そして、それを覚知します。",
            "evidenceFrames": [
              "references/scripture-proof/b025.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "五蓋の箇所から抜粋。欲貪と疑についての全文、および中間の三蓋の最初の文を、原文のまま示しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/95D90BB7-2405-4DCC-BAA1-20C484761D9E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S20",
        "title": "法念処：七覚支",
        "paragraphId": "S20-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "この五つの敵役に、怒りで立ち向かう必要はないと、仏陀は教えます。"
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "relation": "前場面の引用を受ける対照（この場面の下部字幕ではありません）",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "内なる欲の有無と、生起した欲の消滅"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、ここに、比丘が、あるいは、内に、欲望〔の対象〕にたいする欲〔の思い〕（欲貪）が存在しているのを、『わたしの内に、欲望〔の対象〕にたいする欲〔の思い〕が存在する』と覚知します。あるいは、内に、欲望〔の対象〕にたいする欲〔の思い〕が存在していないのを、『わたしの内に、欲望〔の対象〕にたいする欲〔の思い〕が存在しない』と覚知します。さらに、すなわち、〔いまだ〕生起していない欲望〔の対象〕にたいする欲〔の思い〕の生起が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕生起した欲望〔の対象〕にたいする欲〔の思い〕の捨棄が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕捨棄した欲望〔の対象〕にたいする欲〔の思い〕の未来に生起なきことが有るとおりに、そして、それを覚知します。\n\nあるいは、内に、憎悪〔の思い〕（瞋恚）が存在しているのを、『わたしの内に、憎悪〔の思い〕が存在する』と覚知します。\n\nあるいは、内に、〔心の〕沈滞と眠気（昏沈睡眠）が存在しているのを、『わたしの内に、〔心の〕沈滞と眠気が存在する』と覚知します。\n\nあるいは、内に、〔心の〕高揚と悔恨（掉挙悪作）が存在しているのを、『わたしの内に、〔心の〕高揚と悔恨が存在する』と覚知します。\n\nあるいは、内に、疑惑〔の思い〕（疑）が存在しているのを、『わたしの内に、疑惑〔の思い〕が存在する』と覚知します。あるいは、内に、疑惑〔の思い〕が存在していないのを、『わたしの内に、疑惑〔の思い〕が存在しない』と覚知します。さらに、すなわち、〔いまだ〕生起していない疑惑〔の思い〕の生起が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕生起した疑惑〔の思い〕の捨棄が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕捨棄した疑惑〔の思い〕の未来に生起なきことが有るとおりに、そして、それを覚知します。",
            "evidenceFrames": [
              "references/scripture-proof/b025.jpg"
            ],
            "afterParagraph": 2,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "五蓋の箇所から抜粋。欲貪と疑についての全文、および中間の三蓋の最初の文を、原文のまま示しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/9BFFC0D8-7F5B-4FDB-AA41-0022B5F476DB.jpeg",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S20",
        "title": "法念処：七覚支",
        "paragraphId": "S20-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "欲望や疑いが生じたら、小猫は静かに見つめ、「あ、小さな敵役が現れた」と知ります。消えたときも、そのまま「あ、いなくなった」と気づきます。"
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "relation": "前場面の引用を受ける対照（この場面の下部字幕ではありません）",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "内なる欲の有無と、生起した欲の消滅"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、ここに、比丘が、あるいは、内に、欲望〔の対象〕にたいする欲〔の思い〕（欲貪）が存在しているのを、『わたしの内に、欲望〔の対象〕にたいする欲〔の思い〕が存在する』と覚知します。あるいは、内に、欲望〔の対象〕にたいする欲〔の思い〕が存在していないのを、『わたしの内に、欲望〔の対象〕にたいする欲〔の思い〕が存在しない』と覚知します。さらに、すなわち、〔いまだ〕生起していない欲望〔の対象〕にたいする欲〔の思い〕の生起が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕生起した欲望〔の対象〕にたいする欲〔の思い〕の捨棄が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕捨棄した欲望〔の対象〕にたいする欲〔の思い〕の未来に生起なきことが有るとおりに、そして、それを覚知します。\n\nあるいは、内に、憎悪〔の思い〕（瞋恚）が存在しているのを、『わたしの内に、憎悪〔の思い〕が存在する』と覚知します。\n\nあるいは、内に、〔心の〕沈滞と眠気（昏沈睡眠）が存在しているのを、『わたしの内に、〔心の〕沈滞と眠気が存在する』と覚知します。\n\nあるいは、内に、〔心の〕高揚と悔恨（掉挙悪作）が存在しているのを、『わたしの内に、〔心の〕高揚と悔恨が存在する』と覚知します。\n\nあるいは、内に、疑惑〔の思い〕（疑）が存在しているのを、『わたしの内に、疑惑〔の思い〕が存在する』と覚知します。あるいは、内に、疑惑〔の思い〕が存在していないのを、『わたしの内に、疑惑〔の思い〕が存在しない』と覚知します。さらに、すなわち、〔いまだ〕生起していない疑惑〔の思い〕の生起が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕生起した疑惑〔の思い〕の捨棄が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕捨棄した疑惑〔の思い〕の未来に生起なきことが有るとおりに、そして、それを覚知します。",
            "evidenceFrames": [
              "references/scripture-proof/b025.jpg"
            ],
            "afterParagraph": 2,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "五蓋の箇所から抜粋。欲貪と疑についての全文、および中間の三蓋の最初の文を、原文のまま示しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/9BFFC0D8-7F5B-4FDB-AA41-0022B5F476DB.jpeg",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S20",
        "title": "法念処：七覚支",
        "paragraphId": "S20-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "同時に、小猫は、心の中の解毒剤、「七覚支」を灯しました。"
        ],
        "quotes": [
          {
            "quoteId": "Q14",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  3,
                  4,
                  5
                ],
                "focus": "念・択法・精進・喜・軽安・定・捨を育て、広げる"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、さらに、また、他に、比丘が、七つの覚りの支分（七覚支）において、諸々の法（性質）における法（性質）の随観ある者として〔世に〕住みます。比丘たちよ、また、では、どのように、比丘は、七つの覚りの支分において、諸々の法（性質）における法（性質）の随観ある者として〔世に〕住むのですか。比丘たちよ、ここに、比丘が、あるいは、内に、気づきという正覚の支分（念覚支）が存在しているのを、『わたしの内に、気づきという正覚の支分が存在する』と覚知します。あるいは、内に、気づきという正覚の支分が存在していないのを、『わたしの内に、気づきという正覚の支分が存在しない』と覚知します。さらに、すなわち、〔いまだ〕生起していない気づきという正覚の支分の生起が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕生起した気づきという正覚の支分の修行の円満成就が有るとおりに、そして、それを覚知します。\n\nあるいは、内に、法（真理）の判別という正覚の支分（択法覚支）が存在しているのを、『わたしの内に、法（真理）の判別という正覚の支分が存在する』と覚知します。\n\nあるいは、内に、精進という正覚の支分（精進覚支）が存在しているのを、『わたしの内に、精進という正覚の支分が存在する』と覚知します。\n\nあるいは、内に、喜悦という正覚の支分（喜覚支）が存在しているのを、『わたしの内に、喜悦という正覚の支分が存在する』と覚知します。\n\nあるいは、内に、静息という正覚の支分（軽安覚支）が存在しているのを、『わたしの内に、静息という正覚の支分が存在する』と覚知します。\n\nあるいは、内に、禅定という正覚の支分（定覚支）が存在しているのを、『わたしの内に、禅定という正覚の支分が存在する』と覚知します。\n\nあるいは、内に、放捨という正覚の支分（捨覚支）が存在しているのを、『わたしの内に、放捨という正覚の支分が存在する』と覚知します。あるいは、内に、放捨という正覚の支分が存在していないのを、『わたしの内に、放捨という正覚の支分が存在しない』と覚知します。さらに、すなわち、〔いまだ〕生起していない放捨という正覚の支分の生起が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕生起した放捨という正覚の支分の修行の円満成就が有るとおりに、そして、それを覚知します。",
            "evidenceFrames": [
              "references/scripture-proof/b030.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "七覚支の箇所から抜粋。念と捨の全文、および中間の五覚支の最初の文を、原文のまま示しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/9BFFC0D8-7F5B-4FDB-AA41-0022B5F476DB.jpeg",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S20",
        "title": "法念処：七覚支",
        "paragraphId": "S20-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "揺るがない「念」、よく見分ける「択法」、あきらめない「精進」、湧き上がる「喜」、心身が軽やかになる「軽安」、安定した「定」、偏りのない「捨」です。"
        ],
        "quotes": [
          {
            "quoteId": "Q14",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  3,
                  4,
                  5
                ],
                "focus": "念・択法・精進・喜・軽安・定・捨を育て、広げる"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、さらに、また、他に、比丘が、七つの覚りの支分（七覚支）において、諸々の法（性質）における法（性質）の随観ある者として〔世に〕住みます。比丘たちよ、また、では、どのように、比丘は、七つの覚りの支分において、諸々の法（性質）における法（性質）の随観ある者として〔世に〕住むのですか。比丘たちよ、ここに、比丘が、あるいは、内に、気づきという正覚の支分（念覚支）が存在しているのを、『わたしの内に、気づきという正覚の支分が存在する』と覚知します。あるいは、内に、気づきという正覚の支分が存在していないのを、『わたしの内に、気づきという正覚の支分が存在しない』と覚知します。さらに、すなわち、〔いまだ〕生起していない気づきという正覚の支分の生起が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕生起した気づきという正覚の支分の修行の円満成就が有るとおりに、そして、それを覚知します。\n\nあるいは、内に、法（真理）の判別という正覚の支分（択法覚支）が存在しているのを、『わたしの内に、法（真理）の判別という正覚の支分が存在する』と覚知します。\n\nあるいは、内に、精進という正覚の支分（精進覚支）が存在しているのを、『わたしの内に、精進という正覚の支分が存在する』と覚知します。\n\nあるいは、内に、喜悦という正覚の支分（喜覚支）が存在しているのを、『わたしの内に、喜悦という正覚の支分が存在する』と覚知します。\n\nあるいは、内に、静息という正覚の支分（軽安覚支）が存在しているのを、『わたしの内に、静息という正覚の支分が存在する』と覚知します。\n\nあるいは、内に、禅定という正覚の支分（定覚支）が存在しているのを、『わたしの内に、禅定という正覚の支分が存在する』と覚知します。\n\nあるいは、内に、放捨という正覚の支分（捨覚支）が存在しているのを、『わたしの内に、放捨という正覚の支分が存在する』と覚知します。あるいは、内に、放捨という正覚の支分が存在していないのを、『わたしの内に、放捨という正覚の支分が存在しない』と覚知します。さらに、すなわち、〔いまだ〕生起していない放捨という正覚の支分の生起が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕生起した放捨という正覚の支分の修行の円満成就が有るとおりに、そして、それを覚知します。",
            "evidenceFrames": [
              "references/scripture-proof/b030.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "七覚支の箇所から抜粋。念と捨の全文、および中間の五覚支の最初の文を、原文のまま示しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/9BFFC0D8-7F5B-4FDB-AA41-0022B5F476DB.jpeg",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S20",
        "title": "法念処：七覚支",
        "paragraphId": "S20-P05",
        "paragraphNumber": 5,
        "part": 1,
        "lines": [
          "この七つの目覚めの道具が輝くと、心は初禅から第四禅へと、深い清浄に入っていきます。五匹の怪物は、すっかり見抜かれたと知り、光の中で、害のない煙となって消えていきました。"
        ],
        "quotes": [
          {
            "quoteId": "Q14",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  3,
                  4,
                  5
                ],
                "focus": "念・択法・精進・喜・軽安・定・捨を育て、広げる"
              }
            ],
            "source": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、さらに、また、他に、比丘が、七つの覚りの支分（七覚支）において、諸々の法（性質）における法（性質）の随観ある者として〔世に〕住みます。比丘たちよ、また、では、どのように、比丘は、七つの覚りの支分において、諸々の法（性質）における法（性質）の随観ある者として〔世に〕住むのですか。比丘たちよ、ここに、比丘が、あるいは、内に、気づきという正覚の支分（念覚支）が存在しているのを、『わたしの内に、気づきという正覚の支分が存在する』と覚知します。あるいは、内に、気づきという正覚の支分が存在していないのを、『わたしの内に、気づきという正覚の支分が存在しない』と覚知します。さらに、すなわち、〔いまだ〕生起していない気づきという正覚の支分の生起が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕生起した気づきという正覚の支分の修行の円満成就が有るとおりに、そして、それを覚知します。\n\nあるいは、内に、法（真理）の判別という正覚の支分（択法覚支）が存在しているのを、『わたしの内に、法（真理）の判別という正覚の支分が存在する』と覚知します。\n\nあるいは、内に、精進という正覚の支分（精進覚支）が存在しているのを、『わたしの内に、精進という正覚の支分が存在する』と覚知します。\n\nあるいは、内に、喜悦という正覚の支分（喜覚支）が存在しているのを、『わたしの内に、喜悦という正覚の支分が存在する』と覚知します。\n\nあるいは、内に、静息という正覚の支分（軽安覚支）が存在しているのを、『わたしの内に、静息という正覚の支分が存在する』と覚知します。\n\nあるいは、内に、禅定という正覚の支分（定覚支）が存在しているのを、『わたしの内に、禅定という正覚の支分が存在する』と覚知します。\n\nあるいは、内に、放捨という正覚の支分（捨覚支）が存在しているのを、『わたしの内に、放捨という正覚の支分が存在する』と覚知します。あるいは、内に、放捨という正覚の支分が存在していないのを、『わたしの内に、放捨という正覚の支分が存在しない』と覚知します。さらに、すなわち、〔いまだ〕生起していない放捨という正覚の支分の生起が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕生起した放捨という正覚の支分の修行の円満成就が有るとおりに、そして、それを覚知します。",
            "evidenceFrames": [
              "references/scripture-proof/b030.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
            "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "七覚支の箇所から抜粋。念と捨の全文、および中間の五覚支の最初の文を、原文のまま示しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/9BFFC0D8-7F5B-4FDB-AA41-0022B5F476DB.jpeg",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S21",
        "title": "とげの蔓を手放す",
        "paragraphId": "S21-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "ここで、小猫は、人生のさらに深いところを見通します。"
        ],
        "quotes": [
          {
            "quoteId": "Q15",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3
                ],
                "focus": "心・意・識が、異なるものとして生じ、消える"
              }
            ],
            "source": "SN12.61〈無聞の者の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、しかしながら、すなわち、まさに、この、『心』ともまた〔説かれ〕、『意』ともまた〔説かれ〕、『識知〔作用〕』ともまた説かれるものがあり、それは、そして、夜には、さらに、昼には、まさしく、他なるものとして生起し、他なるものとして止滅します。比丘たちよ、それは、たとえば、また、猿が、林のなかや森のなかを歩みつつ、枝を掴み、それを解き放っては、他のものを掴み、それを解き放っては、他のものを掴むように、比丘たちよ、まさしく、このように、まさに、すなわち、まさに、この、『心』ともまた〔説かれ〕、『意』ともまた〔説かれ〕、『識知〔作用〕』ともまた説かれるものがあり、それは、そして、夜には、さらに、昼には、まさしく、他なるものとして生起し、他なるものとして止滅します。",
            "evidenceFrames": [
              "references/scripture-proof/b034.jpg"
            ],
            "afterParagraph": 3,
            "sourceHref": "https://suttacentral.net/sn12.61/jpn/kansai",
            "sourceLabel": "SN12.61〈無聞の者の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第289経（大正蔵 T02n0099）｜東京大学SAT",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/mindfulness/assets/3DF2D5E4-25B8-47F8-B159-56DD4189763D.jpeg",
        "dimensions": [
          1536,
          864
        ]
      },
      {
        "scene": "S21",
        "title": "とげの蔓を手放す",
        "paragraphId": "S21-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "左の絵を見てください。心が嫌なとげの蔓をむやみにつかむと、条件によって、苦しみや怒りが生じます。"
        ],
        "quotes": [
          {
            "quoteId": "Q15",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3
                ],
                "focus": "心・意・識が、異なるものとして生じ、消える"
              }
            ],
            "source": "SN12.61〈無聞の者の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、しかしながら、すなわち、まさに、この、『心』ともまた〔説かれ〕、『意』ともまた〔説かれ〕、『識知〔作用〕』ともまた説かれるものがあり、それは、そして、夜には、さらに、昼には、まさしく、他なるものとして生起し、他なるものとして止滅します。比丘たちよ、それは、たとえば、また、猿が、林のなかや森のなかを歩みつつ、枝を掴み、それを解き放っては、他のものを掴み、それを解き放っては、他のものを掴むように、比丘たちよ、まさしく、このように、まさに、すなわち、まさに、この、『心』ともまた〔説かれ〕、『意』ともまた〔説かれ〕、『識知〔作用〕』ともまた説かれるものがあり、それは、そして、夜には、さらに、昼には、まさしく、他なるものとして生起し、他なるものとして止滅します。",
            "evidenceFrames": [
              "references/scripture-proof/b034.jpg"
            ],
            "afterParagraph": 3,
            "sourceHref": "https://suttacentral.net/sn12.61/jpn/kansai",
            "sourceLabel": "SN12.61〈無聞の者の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第289経（大正蔵 T02n0099）｜東京大学SAT",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/mindfulness/assets/3DF2D5E4-25B8-47F8-B159-56DD4189763D.jpeg",
        "dimensions": [
          1536,
          864
        ]
      },
      {
        "scene": "S21",
        "title": "とげの蔓を手放す",
        "paragraphId": "S21-P02",
        "paragraphNumber": 2,
        "part": 2,
        "lines": [
          "右の絵では、心が手を離し、清らかな蓮に落ち着くと、条件によって、怒りが消えていきます。"
        ],
        "quotes": [
          {
            "quoteId": "Q15",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3
                ],
                "focus": "心・意・識が、異なるものとして生じ、消える"
              }
            ],
            "source": "SN12.61〈無聞の者の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、しかしながら、すなわち、まさに、この、『心』ともまた〔説かれ〕、『意』ともまた〔説かれ〕、『識知〔作用〕』ともまた説かれるものがあり、それは、そして、夜には、さらに、昼には、まさしく、他なるものとして生起し、他なるものとして止滅します。比丘たちよ、それは、たとえば、また、猿が、林のなかや森のなかを歩みつつ、枝を掴み、それを解き放っては、他のものを掴み、それを解き放っては、他のものを掴むように、比丘たちよ、まさしく、このように、まさに、すなわち、まさに、この、『心』ともまた〔説かれ〕、『意』ともまた〔説かれ〕、『識知〔作用〕』ともまた説かれるものがあり、それは、そして、夜には、さらに、昼には、まさしく、他なるものとして生起し、他なるものとして止滅します。",
            "evidenceFrames": [
              "references/scripture-proof/b034.jpg"
            ],
            "afterParagraph": 3,
            "sourceHref": "https://suttacentral.net/sn12.61/jpn/kansai",
            "sourceLabel": "SN12.61〈無聞の者の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第289経（大正蔵 T02n0099）｜東京大学SAT",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/mindfulness/assets/3DF2D5E4-25B8-47F8-B159-56DD4189763D.jpeg",
        "dimensions": [
          1536,
          864
        ]
      },
      {
        "scene": "S21",
        "title": "とげの蔓を手放す",
        "paragraphId": "S21-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "煩悩も、清らかさも、ただ、さまざまな条件に従って、生じては消えているのです……。"
        ],
        "quotes": [
          {
            "quoteId": "Q15",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3
                ],
                "focus": "心・意・識が、異なるものとして生じ、消える"
              }
            ],
            "source": "SN12.61〈無聞の者の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、しかしながら、すなわち、まさに、この、『心』ともまた〔説かれ〕、『意』ともまた〔説かれ〕、『識知〔作用〕』ともまた説かれるものがあり、それは、そして、夜には、さらに、昼には、まさしく、他なるものとして生起し、他なるものとして止滅します。比丘たちよ、それは、たとえば、また、猿が、林のなかや森のなかを歩みつつ、枝を掴み、それを解き放っては、他のものを掴み、それを解き放っては、他のものを掴むように、比丘たちよ、まさしく、このように、まさに、すなわち、まさに、この、『心』ともまた〔説かれ〕、『意』ともまた〔説かれ〕、『識知〔作用〕』ともまた説かれるものがあり、それは、そして、夜には、さらに、昼には、まさしく、他なるものとして生起し、他なるものとして止滅します。",
            "evidenceFrames": [
              "references/scripture-proof/b034.jpg"
            ],
            "afterParagraph": 3,
            "sourceHref": "https://suttacentral.net/sn12.61/jpn/kansai",
            "sourceLabel": "SN12.61〈無聞の者の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第289経（大正蔵 T02n0099）｜東京大学SAT",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/mindfulness/assets/3DF2D5E4-25B8-47F8-B159-56DD4189763D.jpeg",
        "dimensions": [
          1536,
          864
        ]
      },
      {
        "scene": "S22",
        "title": "観法無我",
        "paragraphId": "S22-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "では、煩悩や清らかさをもつと、ずっと思い込んできた、その「私」は、どこにいるのでしょう。"
        ],
        "quotes": [
          {
            "quoteId": "Q16",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "世界の生起と消滅をありのままに観て、有と無の見解を離れる"
              }
            ],
            "source": "SN22.90〈チャンナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "カッチャーナよ、世の集起を、まさに、事実のとおりに、正しい智慧によって見ている者には、すなわち、世において存在なきことは、それは有りません。カッチャーナよ、世の止滅を、まさに、事実のとおりに、正しい智慧によって見ている者には、すなわち、世において存在あることは、それは有りません。",
            "evidenceFrames": [
              "references/scripture-proof/b037.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/sn22.90/jpn/kansai",
            "sourceLabel": "SN22.90〈チャンナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第262経（大正蔵 T02n0099）｜東京大学SAT",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/mindfulness/assets/45459DE4-E662-49FB-81B6-B914997A03C9.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S22",
        "title": "観法無我",
        "paragraphId": "S22-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "私たちは、「私の苦しみ、私の性格、私の体」と固く思い込みます。それが、最後の強敵、我をめぐる顛倒です。"
        ],
        "quotes": [
          {
            "quoteId": "Q16",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "世界の生起と消滅をありのままに観て、有と無の見解を離れる"
              }
            ],
            "source": "SN22.90〈チャンナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "カッチャーナよ、世の集起を、まさに、事実のとおりに、正しい智慧によって見ている者には、すなわち、世において存在なきことは、それは有りません。カッチャーナよ、世の止滅を、まさに、事実のとおりに、正しい智慧によって見ている者には、すなわち、世において存在あることは、それは有りません。",
            "evidenceFrames": [
              "references/scripture-proof/b037.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/sn22.90/jpn/kansai",
            "sourceLabel": "SN22.90〈チャンナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第262経（大正蔵 T02n0099）｜東京大学SAT",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/mindfulness/assets/45459DE4-E662-49FB-81B6-B914997A03C9.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S22",
        "title": "観法無我",
        "paragraphId": "S22-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "法念処では、仏法が本当の姿を示します。世の生起をありのままに観る者には、世は存在しないという見解は生じず、世の止滅をありのままに観る者には、世は存在するという見解は生じません。"
        ],
        "quotes": [
          {
            "quoteId": "Q16",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "世界の生起と消滅をありのままに観て、有と無の見解を離れる"
              }
            ],
            "source": "SN22.90〈チャンナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "カッチャーナよ、世の集起を、まさに、事実のとおりに、正しい智慧によって見ている者には、すなわち、世において存在なきことは、それは有りません。カッチャーナよ、世の止滅を、まさに、事実のとおりに、正しい智慧によって見ている者には、すなわち、世において存在あることは、それは有りません。",
            "evidenceFrames": [
              "references/scripture-proof/b037.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/sn22.90/jpn/kansai",
            "sourceLabel": "SN22.90〈チャンナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第262経（大正蔵 T02n0099）｜東京大学SAT",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/mindfulness/assets/45459DE4-E662-49FB-81B6-B914997A03C9.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S22",
        "title": "観法無我",
        "paragraphId": "S22-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "心の働きは、条件が織りなす舞台劇にすぎません。すべてを操る、変わらない「私」がいるのではないのです。"
        ],
        "quotes": [
          {
            "quoteId": "Q16",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "世界の生起と消滅をありのままに観て、有と無の見解を離れる"
              }
            ],
            "source": "SN22.90〈チャンナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "カッチャーナよ、世の集起を、まさに、事実のとおりに、正しい智慧によって見ている者には、すなわち、世において存在なきことは、それは有りません。カッチャーナよ、世の止滅を、まさに、事実のとおりに、正しい智慧によって見ている者には、すなわち、世において存在あることは、それは有りません。",
            "evidenceFrames": [
              "references/scripture-proof/b037.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/sn22.90/jpn/kansai",
            "sourceLabel": "SN22.90〈チャンナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第262経（大正蔵 T02n0099）｜東京大学SAT",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/mindfulness/assets/45459DE4-E662-49FB-81B6-B914997A03C9.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S22",
        "title": "観法無我",
        "paragraphId": "S22-P05",
        "paragraphNumber": 5,
        "part": 1,
        "lines": [
          "法を観て無我を知ると、この「私」への執着も、はっきり見破られます。"
        ],
        "quotes": [
          {
            "quoteId": "Q16",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "世界の生起と消滅をありのままに観て、有と無の見解を離れる"
              }
            ],
            "source": "SN22.90〈チャンナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "カッチャーナよ、世の集起を、まさに、事実のとおりに、正しい智慧によって見ている者には、すなわち、世において存在なきことは、それは有りません。カッチャーナよ、世の止滅を、まさに、事実のとおりに、正しい智慧によって見ている者には、すなわち、世において存在あることは、それは有りません。",
            "evidenceFrames": [
              "references/scripture-proof/b037.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/sn22.90/jpn/kansai",
            "sourceLabel": "SN22.90〈チャンナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第262経（大正蔵 T02n0099）｜東京大学SAT",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/mindfulness/assets/45459DE4-E662-49FB-81B6-B914997A03C9.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S23",
        "title": "牛を見守り、田を守る",
        "paragraphId": "S23-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "身・受・心・法の四つの章を聞くと、修行とは、一生、気を張り詰めなければならない、疲れることなのだろうか、と思うかもしれません。"
        ],
        "quotes": [
          {
            "quoteId": "Q17",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "杖で牛を防ぐように、善くない思いを受けず、断ち、除き、手放す"
              }
            ],
            "source": "MN19〈二種の思考の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、それは、たとえば、また、〔四つの〕雨期〔の月〕の最後の月となり、秋の時分の農繁期に、牛飼いが、牛たちを守っているようなものです。彼は、それらの牛たちを、そこかしこにおいて、棒によって打ち、逆に打ち、押さえ付け、防ぎ守ります。それは、何を因とするのですか。比丘たちよ、なぜなら、その牛飼いは、それ（牛の放置）を因縁として、あるいは、殴打を、あるいは、結縛を、あるいは、収奪を、あるいは、難詰を、見るからです。比丘たちよ、まさしく、このように、まさに、わたしは、諸々の善ならざる法（性質）の危険と卑賎と汚染を、諸々の善なる法（性質）の離欲と福利と浄化の側面を、見ました。",
            "evidenceFrames": [
              "references/scripture-proof/b040.jpg"
            ],
            "afterParagraph": 2,
            "sourceHref": "https://suttacentral.net/mn19/jpn/kansai",
            "sourceLabel": "MN19〈二種の思考の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳MA102全体の平行経。絵本の季節は物語上の表現です。MN19のこの箇所は雨期の最後の月、秋の農繁期を挙げます。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第102経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/CED3CE88-8343-4D7A-870F-4B2FAD34E1CA.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S23",
        "title": "牛を見守り、田を守る",
        "paragraphId": "S23-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "仏陀は牛飼いにたとえます。春、穀物を収穫する前、牛飼いは絶えず気を配り、気づきの杖で、暴れる心が誘惑の田に入り、善くない思いが暮らしを踏み荒らすのを防ぎます。"
        ],
        "quotes": [
          {
            "quoteId": "Q17",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "杖で牛を防ぐように、善くない思いを受けず、断ち、除き、手放す"
              }
            ],
            "source": "MN19〈二種の思考の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、それは、たとえば、また、〔四つの〕雨期〔の月〕の最後の月となり、秋の時分の農繁期に、牛飼いが、牛たちを守っているようなものです。彼は、それらの牛たちを、そこかしこにおいて、棒によって打ち、逆に打ち、押さえ付け、防ぎ守ります。それは、何を因とするのですか。比丘たちよ、なぜなら、その牛飼いは、それ（牛の放置）を因縁として、あるいは、殴打を、あるいは、結縛を、あるいは、収奪を、あるいは、難詰を、見るからです。比丘たちよ、まさしく、このように、まさに、わたしは、諸々の善ならざる法（性質）の危険と卑賎と汚染を、諸々の善なる法（性質）の離欲と福利と浄化の側面を、見ました。",
            "evidenceFrames": [
              "references/scripture-proof/b040.jpg"
            ],
            "afterParagraph": 2,
            "sourceHref": "https://suttacentral.net/mn19/jpn/kansai",
            "sourceLabel": "MN19〈二種の思考の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳MA102全体の平行経。絵本の季節は物語上の表現です。MN19のこの箇所は雨期の最後の月、秋の農繁期を挙げます。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第102経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/CED3CE88-8343-4D7A-870F-4B2FAD34E1CA.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S23",
        "title": "牛を見守り、田を守る",
        "paragraphId": "S23-P02",
        "paragraphNumber": 2,
        "part": 2,
        "lines": [
          "修行の初めには、この注意深さと守りが必要です。"
        ],
        "quotes": [
          {
            "quoteId": "Q17",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2
                ],
                "focus": "杖で牛を防ぐように、善くない思いを受けず、断ち、除き、手放す"
              }
            ],
            "source": "MN19〈二種の思考の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、それは、たとえば、また、〔四つの〕雨期〔の月〕の最後の月となり、秋の時分の農繁期に、牛飼いが、牛たちを守っているようなものです。彼は、それらの牛たちを、そこかしこにおいて、棒によって打ち、逆に打ち、押さえ付け、防ぎ守ります。それは、何を因とするのですか。比丘たちよ、なぜなら、その牛飼いは、それ（牛の放置）を因縁として、あるいは、殴打を、あるいは、結縛を、あるいは、収奪を、あるいは、難詰を、見るからです。比丘たちよ、まさしく、このように、まさに、わたしは、諸々の善ならざる法（性質）の危険と卑賎と汚染を、諸々の善なる法（性質）の離欲と福利と浄化の側面を、見ました。",
            "evidenceFrames": [
              "references/scripture-proof/b040.jpg"
            ],
            "afterParagraph": 2,
            "sourceHref": "https://suttacentral.net/mn19/jpn/kansai",
            "sourceLabel": "MN19〈二種の思考の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳MA102全体の平行経。絵本の季節は物語上の表現です。MN19のこの箇所は雨期の最後の月、秋の農繁期を挙げます。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第102経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/CED3CE88-8343-4D7A-870F-4B2FAD34E1CA.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S24",
        "title": "収穫後の安らぎ",
        "paragraphId": "S24-P01",
        "paragraphNumber": 1,
        "part": 1,
        "lines": [
          "けれども、張り詰めて守り続けることが、修行の終着点ではありません。"
        ],
        "quotes": [
          {
            "quoteId": "Q18",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "牛は群れにいる。離欲・無恚・無害の思いと、法に随う実践"
              }
            ],
            "source": "MN19〈二種の思考の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、それは、たとえば、また、〔四つの〕夏〔の月〕の最後の月となり、全ての作物が村の外れに運び込まれたとき、牛飼いが、牛たちを守っているようなものです。彼には、あるいは、木の根元に赴き、あるいは、野外に赴き、まさしく、気づきによって為すべきことが有ります。『これらの牛たちがいる』と。比丘たちよ、まさしく、このように、まさに、気づきによって為すべきことが有ります。『これらの法（性質）がある』と。",
            "evidenceFrames": [
              "references/scripture-proof/b044.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn19/jpn/kansai",
            "sourceLabel": "MN19〈二種の思考の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳MA102全体の平行経。絵本は秋の収穫後として描きますが、以下のMN19は夏の最後の月、収穫物を運び込んだ後の場面です。季節の相違を同一化していません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第102経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/D36D3E3A-5B66-4701-B27C-42DF12C06155.png",
        "dimensions": [
          1672,
          940
        ]
      },
      {
        "scene": "S24",
        "title": "収穫後の安らぎ",
        "paragraphId": "S24-P02",
        "paragraphNumber": 2,
        "part": 1,
        "lines": [
          "秋になり、穀物がすべて刈り取られると、田は何もない広がりになります。もう、踏み荒らされるものはありません。牛飼いは、握りしめていた杖を置き、"
        ],
        "quotes": [
          {
            "quoteId": "Q18",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "牛は群れにいる。離欲・無恚・無害の思いと、法に随う実践"
              }
            ],
            "source": "MN19〈二種の思考の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、それは、たとえば、また、〔四つの〕夏〔の月〕の最後の月となり、全ての作物が村の外れに運び込まれたとき、牛飼いが、牛たちを守っているようなものです。彼には、あるいは、木の根元に赴き、あるいは、野外に赴き、まさしく、気づきによって為すべきことが有ります。『これらの牛たちがいる』と。比丘たちよ、まさしく、このように、まさに、気づきによって為すべきことが有ります。『これらの法（性質）がある』と。",
            "evidenceFrames": [
              "references/scripture-proof/b044.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn19/jpn/kansai",
            "sourceLabel": "MN19〈二種の思考の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳MA102全体の平行経。絵本は秋の収穫後として描きますが、以下のMN19は夏の最後の月、収穫物を運び込んだ後の場面です。季節の相違を同一化していません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第102経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/D36D3E3A-5B66-4701-B27C-42DF12C06155.png",
        "dimensions": [
          1672,
          940
        ]
      },
      {
        "scene": "S24",
        "title": "収穫後の安らぎ",
        "paragraphId": "S24-P02",
        "paragraphNumber": 2,
        "part": 2,
        "lines": [
          "静かな牛たちを、広い野に安心して任せます。自分は木陰で涼み、ゆったり横になるのです。"
        ],
        "quotes": [
          {
            "quoteId": "Q18",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "牛は群れにいる。離欲・無恚・無害の思いと、法に随う実践"
              }
            ],
            "source": "MN19〈二種の思考の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、それは、たとえば、また、〔四つの〕夏〔の月〕の最後の月となり、全ての作物が村の外れに運び込まれたとき、牛飼いが、牛たちを守っているようなものです。彼には、あるいは、木の根元に赴き、あるいは、野外に赴き、まさしく、気づきによって為すべきことが有ります。『これらの牛たちがいる』と。比丘たちよ、まさしく、このように、まさに、気づきによって為すべきことが有ります。『これらの法（性質）がある』と。",
            "evidenceFrames": [
              "references/scripture-proof/b044.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn19/jpn/kansai",
            "sourceLabel": "MN19〈二種の思考の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳MA102全体の平行経。絵本は秋の収穫後として描きますが、以下のMN19は夏の最後の月、収穫物を運び込んだ後の場面です。季節の相違を同一化していません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第102経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/D36D3E3A-5B66-4701-B27C-42DF12C06155.png",
        "dimensions": [
          1672,
          940
        ]
      },
      {
        "scene": "S24",
        "title": "収穫後の安らぎ",
        "paragraphId": "S24-P03",
        "paragraphNumber": 3,
        "part": 1,
        "lines": [
          "これが、四念処の修行が満ちた姿です。気づきを重ね、貪り・怒り・迷いという善くない法を断つと、心の田は、もとの清らかさを取り戻します。"
        ],
        "quotes": [
          {
            "quoteId": "Q18",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "牛は群れにいる。離欲・無恚・無害の思いと、法に随う実践"
              }
            ],
            "source": "MN19〈二種の思考の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、それは、たとえば、また、〔四つの〕夏〔の月〕の最後の月となり、全ての作物が村の外れに運び込まれたとき、牛飼いが、牛たちを守っているようなものです。彼には、あるいは、木の根元に赴き、あるいは、野外に赴き、まさしく、気づきによって為すべきことが有ります。『これらの牛たちがいる』と。比丘たちよ、まさしく、このように、まさに、気づきによって為すべきことが有ります。『これらの法（性質）がある』と。",
            "evidenceFrames": [
              "references/scripture-proof/b044.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn19/jpn/kansai",
            "sourceLabel": "MN19〈二種の思考の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳MA102全体の平行経。絵本は秋の収穫後として描きますが、以下のMN19は夏の最後の月、収穫物を運び込んだ後の場面です。季節の相違を同一化していません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第102経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/D36D3E3A-5B66-4701-B27C-42DF12C06155.png",
        "dimensions": [
          1672,
          940
        ]
      },
      {
        "scene": "S24",
        "title": "収穫後の安らぎ",
        "paragraphId": "S24-P04",
        "paragraphNumber": 4,
        "part": 1,
        "lines": [
          "もう、無理に戦ったり、力で操ったりする必要はありません。収穫後の田のように、心は広がり、くつろぎ、手放していきます。"
        ],
        "quotes": [
          {
            "quoteId": "Q18",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "牛は群れにいる。離欲・無恚・無害の思いと、法に随う実践"
              }
            ],
            "source": "MN19〈二種の思考の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、それは、たとえば、また、〔四つの〕夏〔の月〕の最後の月となり、全ての作物が村の外れに運び込まれたとき、牛飼いが、牛たちを守っているようなものです。彼には、あるいは、木の根元に赴き、あるいは、野外に赴き、まさしく、気づきによって為すべきことが有ります。『これらの牛たちがいる』と。比丘たちよ、まさしく、このように、まさに、気づきによって為すべきことが有ります。『これらの法（性質）がある』と。",
            "evidenceFrames": [
              "references/scripture-proof/b044.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn19/jpn/kansai",
            "sourceLabel": "MN19〈二種の思考の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳MA102全体の平行経。絵本は秋の収穫後として描きますが、以下のMN19は夏の最後の月、収穫物を運び込んだ後の場面です。季節の相違を同一化していません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第102経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/D36D3E3A-5B66-4701-B27C-42DF12C06155.png",
        "dimensions": [
          1672,
          940
        ]
      },
      {
        "scene": "S24",
        "title": "収穫後の安らぎ",
        "paragraphId": "S24-P05",
        "paragraphNumber": 5,
        "part": 1,
        "lines": [
          "ただ今ここに落ち着き、本当の涅槃と自由を、静かに味わうのです。"
        ],
        "quotes": [
          {
            "quoteId": "Q18",
            "relation": "元の映像の下部引用に対応",
            "mappings": [
              {
                "paragraphs": [
                  1,
                  2,
                  3,
                  4,
                  5
                ],
                "focus": "牛は群れにいる。離欲・無恚・無害の思いと、法に随う実践"
              }
            ],
            "source": "MN19〈二種の思考の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、それは、たとえば、また、〔四つの〕夏〔の月〕の最後の月となり、全ての作物が村の外れに運び込まれたとき、牛飼いが、牛たちを守っているようなものです。彼には、あるいは、木の根元に赴き、あるいは、野外に赴き、まさしく、気づきによって為すべきことが有ります。『これらの牛たちがいる』と。比丘たちよ、まさしく、このように、まさに、気づきによって為すべきことが有ります。『これらの法（性質）がある』と。",
            "evidenceFrames": [
              "references/scripture-proof/b044.jpg"
            ],
            "afterParagraph": 5,
            "sourceHref": "https://suttacentral.net/mn19/jpn/kansai",
            "sourceLabel": "MN19〈二種の思考の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceNote": "漢訳MA102全体の平行経。絵本は秋の収穫後として描きますが、以下のMN19は夏の最後の月、収穫物を運び込んだ後の場面です。季節の相違を同一化していません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第102経（大正蔵 T01n0026）｜東京大学SAT",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/mindfulness/assets/D36D3E3A-5B66-4701-B27C-42DF12C06155.png",
        "dimensions": [
          1672,
          940
        ]
      },
      {
        "scene": "S25",
        "title": "四念処のまとめ",
        "lines": [],
        "quotes": [],
        "image": "../../docs/mindfulness/assets/D36D3E3A-5B66-4701-B27C-42DF12C06155.png",
        "dimensions": [
          1672,
          940
        ],
        "summary": true
      },
      {
        "scene": "afterword",
        "title": "制作について｜経蔵への入り口",
        "lines": [
          "この絵本は、『中阿含経』の「念処経」を中心に、同経の「念経」、『雑阿含経』『増一阿含経』、および『増支部』の「転倒の経」を参照して制作しました。",
          "読者の皆さんに仏法を身近に感じていただけるよう、絵とやさしい言葉で、経の意味を説明しています。",
          "ただし、絵本の解釈は簡略であり、原経の深い意味をすべて表すことはできません。解釈の基準は、原経典に置いてください。",
          "ぜひ原経典を参照し、仏陀の智慧と思いやりを、ゆっくり味わっていただきたいと思います。 日本語の対照はSuttaCentralの関西パーリ語実習会訳、漢訳原典は東京大学SAT大正新脩大蔵経をご参照ください。",
          "この絵本が、皆さんの経蔵への入り口となれば幸いです。"
        ],
        "quotes": [],
        "image": null,
        "dimensions": null,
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
      "研究引子": "研究のはじまり",
      "哈佛大學有一項著名的研究指出：「分心的心，是不快樂的心。」": "ハーバード大学の有名な研究に、「心がさまよっていると、人は幸せではない」という報告があります。",
      "我們常常以為，要得到快樂就必須去做快樂的事，例如娛樂或休息，或者避開不喜歡的事，例如工作或做家事。": "私たちは、楽しむことや休むことで幸せになり、仕事や家事のような苦手なことを避ければよい、と考えがちです。",
      "但數據告訴我們，即使你在做一份無聊的工作，只要你專注在當下，你的快樂度也會高於你坐在辦公桌前、心神漂移去想著放假計畫。": "でも、データが教えるのは別のこと。退屈な仕事でも今ここに集中している人のほうが、机の前で休暇の計画に心を飛ばしている人より幸せなのです。",
      "簡言之，「正念」與活在當下，是提升日常幸福感最有效且成本最低的方式。": "つまり、正念をもち、今を生きることは、日々の幸福を高めるための、とても効果的で、お金もほとんどかからない方法なのです。",
      "想快轉的爸爸": "早送りしたいお父さん",
      "現代生活太忙碌，我們的大腦為了自救，發展出了兩種逃避當下的模式。": "慌ただしい現代の暮らしの中で、脳は自分を守ろうと、今ここから逃れる二つのモードを身につけました。",
      "第一種是「時光機模式」，讓我們的心思飛到過去和未來。": "一つめは「タイムマシン・モード」。心を過去や未来へと飛ばしてしまいます。",
      "例如當小孩吵鬧時，我們覺得好累，心裡只想著「趕快長大吧」，大腦就像按下了快轉鍵，藉由幻想未來，來逃避現在的辛苦。": "たとえば子どもが騒ぐと、疲れきって「早く大きくなって」と思ってしまう。脳の早送りボタンを押すように、未来を思い描いて、今の大変さから逃れようとするのです。",
      "想倒退的爸爸": "巻き戻したいお父さん",
      "可是，當孩子真的長大成人了，我們又開始後悔，想按下倒轉鍵，懊惱自己過去沒有好好專注在孩子成長的當下。": "ところが、子どもが本当に大人になると、今度は巻き戻したくなります。成長する一瞬一瞬を、もっと大切に見つめればよかったと悔やむのです。",
      "在佛法中，這種思緒永遠在過去和未來遊蕩、焦躁不安的狀態，類似五蓋中的掉悔，也就是五種障礙中的「掉舉不安與懊悔」。": "仏法では、過去と未来をさまよい、そわそわと落ち着かないこの心の状態は、五蓋の一つである掉挙と後悔に似ています。心の高ぶり、不安、悔やむ思いという障害です。",
      "這是一種「放逸」，心念散亂，沒有安住在當下的分心狀態。": "これは「放逸」の一つ。心が散らばり、今ここに落ち着かない状態です。",
      "人在餐桌，心不在": "体は食卓、心は留守",
      "第二種是「自動導航模式」。就像家人親友難得聚餐，大家卻低著頭，雙眼無神地滑著手機，看著無意義的社群資訊與短影音。": "二つめは「自動操縦モード」。家族や友人と久しぶりに食卓を囲んでも、みんなうつむいて、ぼんやりとスマートフォンを眺め、意味もなく投稿や短い動画を送り続けてしまいます。",
      "身體坐在餐桌前，心卻完全放空。這種逃避現實的大腦省電模式，類似五蓋，也就是五種障礙之中的「惛沉障礙」。": "体は食卓にいても、心はすっかり留守。現実を避けるこの省エネ・モードは、五つの障害である五蓋のうち、昏沈という障害に似ています。",
      "這也是一種「放逸」，心念散亂，沒有安住在當下的分心狀態。": "これも「放逸」の一つ。心が散らばり、今ここに落ち着いていません。",
      "回到當下": "今ここへ帰る",
      "不論是焦躁地想按遙控器快轉倒轉，還是麻木地滑手機自動導航，這在佛經中都稱為「放逸」。該如何改善呢？": "焦ってリモコンの早送りや巻き戻しを押すことも、ぼんやりとスマートフォンを滑らせて自動操縦に入ることも、経典では「放逸」と呼ばれます。どうすればよいのでしょう。",
      "「四念處」可以讓我們擁有正念，「不放逸」地覺知此時此刻。": "四念処は、正念を育み、放逸にならず、この瞬間をはっきり知るための道です。",
      "這，就是身念處的開始。「找回遺失已久的錨，第一步：身念處。」": "ここから、身念処が始まります。「長く見失っていた錨を取り戻す。その第一歩は、体を観ること」。",
      "身念處：日常姿勢": "身念処：日々の姿勢",
      "身念處的修行在日常生活中。走路時知道在走路；站著、坐著、甚至晚上躺下睡覺、早晨清醒睜開眼睛的那一刻，": "身念処は、毎日の暮らしの中で修めます。歩いているときは歩いていると知り、立つときも、坐るときも、夜に横になって眠るときも、朝、目を覚ますその瞬間も、",
      "都清清楚楚地知道身體現在的狀態。": "今、体がどのような状態にあるのかを、はっきりと知ります。",
      "身念處：呼吸": "身念処：呼吸",
      "身念處也可以「觀呼吸」。不需要刻意控制，只要單純地看著。": "身念処では、呼吸も観察します。無理に操る必要はありません。ただ、その様子を見つめます。",
      "吸氣長時，心裡知道「我現在吸氣長」；呼氣短時，知道「我現在呼氣短」。": "長く息を吸っているなら「今、長く吸っている」と知り、短く息を吐いているなら「今、短く吐いている」と知ります。",
      "四顛倒總覽": "四顛倒の見取り図",
      "當我們的心透過呼吸與日常覺知穩定下來，就像手電筒終於拿穩了。": "呼吸と日々の気づきによって心が落ち着くと、ようやく懐中電灯をしっかり持てたようになります。",
      "這時，手電筒的光，將照向大腦最深處的四個終極幻覺。": "その光は、心の奥にある四つの大きな思い違いを照らしていきます。",
      "《顛倒經》裡面說到，眾生因為缺乏覺察，心被混亂、想法被扭曲，總是在生活中產生四種顛倒：以無常為常、以苦為樂、以無我為我，": "『転倒の経』は、気づきが乏しいと、心やものの見方がゆがみ、四つの顛倒が生じると説きます。無常を常住と思い、苦を楽と思い、無我を我と思い、",
      "以及「以不淨為淨」。": "そして、不浄を清浄だと思ってしまうのです。",
      "什麼是「以不淨為淨」的顛倒呢？": "不浄なものを清浄だと思う顛倒とは、どのようなものでしょう。",
      "就像這隻愛漂亮的小貓，天天看著鏡子裡自己蓬鬆柔軟、完美無瑕的毛髮，打從心底覺得：「我的身體是多麼清淨、多麼完美、多麼永恆！」": "おしゃれ好きなこの小猫は、鏡に映る、ふわふわで、しみ一つない毛並みを毎日眺め、「僕の体は、なんて清らかで、完璧で、いつまでも変わらないんだろう」と心から思っています。",
      "我們總以為眼前的肉體是一個完整、純潔的個體。但大腦的這層粉紅濾鏡，卻讓我們遺忘了身體本質上，只是由各種不淨的元素，": "私たちは、目の前の体を、一つにまとまった清らかな存在だと思いがちです。でも、心のピンク色のフィルターによって、この体が、さまざまな不浄の要素から、",
      "暫時組合而成的容器。": "一時的に組み立てられた器であることを忘れてしまいます。",
      "為了打破這層扭曲的幻覺，佛陀在「身念處」的下一階段，留給了我們一把微觀的解剖刀。": "この思い違いをほどくため、仏陀は身念処の次の段階に、細やかに観察するための小さな解剖刀を残してくださいました。",
      "接下來，我們要跟著小貓，一起拆解這個精緻的容器，看清身體背後的真相。": "さあ、小猫と一緒に、この精巧な器をほどき、体の奥にある本当の姿を見てみましょう。",
      "觀身不淨：四界": "観身不浄：四界",
      "我們的大腦常有一種錯覺，以為這個身體是恆常不變、完美無瑕的。": "私たちの脳は、この体がいつまでも変わらず、完璧なものだと思い込みます。",
      "但如果我們透過覺察的魔鏡，就會看到一個由大自然零件組成的奇妙世界。從頭到腳，我們有著保暖的毛髮與皮膚、有著支撐身體的骨頭與肌肉；": "けれども、気づきの鏡を通して見ると、自然の部品で組み立てられた不思議な世界が現れます。頭から足まで、温かさを守る毛や皮膚があり、体を支える骨や筋肉があります。",
      "在我們看不見的體內，還有心、肝、脾、肺、腎這些辛勤工作的內臟器官。甚至連我們的眼淚、汗水、唾液與血液，": "見えない体内では、心臓、肝臓、脾臓、肺、腎臓などの臓器が、せっせと働いています。涙も、汗も、唾液も、血液も、",
      "都是這個身體不可或缺的流動零件。": "この体に欠かせない、流れる部品なのです。",
      "佛陀教導我們，這些看似複雜的零件，其實只是四大元素的暫時組合：堅硬的骨骼與指甲屬於「地」；流動的血液與水分屬於「水」；": "仏陀は、複雑に見えるこれらの部品も、四つの大きな要素が一時的に集まったものだと教えます。硬い骨や爪は「地」、流れる血や水分は「水」。",
      "維持運作的體溫屬於「火」，而我們的一呼一吸，則是穿梭其中的「風」。": "働きを保つ体温は「火」、吸ったり吐いたりして体の中を通る息は「風」です。",
      "身體會流汗、會生病、也有一天會變老。當小貓看清了這點，他反而放鬆地笑了。因為他明白，不需要再為外表的完美而焦慮，這個身體，": "体は汗をかき、病気になり、いつか年をとります。それがよく見えたとき、小猫はかえってほっとして、笑いました。見た目を完璧にしようと、もう思い悩まなくてよいのです。この体は、",
      "只是大自然暫時借給他的一件奇妙外衣。": "自然がしばらく貸してくれている、不思議な上着にすぎないとわかったからです。",
      "觀身不淨：變壞譬喻": "観身不浄：変わりゆく譬え",
      "我們總以為完美的狀態能永恆。但你看這顆蘋果從紅潤飽滿，到青紫發脹；隨後破裂腐壞流汁。接著被蟲鳥啃食分散，直到甜美褪去，": "完璧な状態は永遠に続くと思いがちです。でも、この林檎を見てください。赤く実った姿から、青紫色に膨れ、やがて割れて、腐って汁が流れます。虫や鳥がついばみ、甘さも消え、",
      "只剩如白骨般的孤獨果核，最終化為灰土，徹底回歸大地。": "白骨のような、ひとりぼっちの芯だけが残ります。最後には土となり、すっかり大地に帰っていきます。",
      "佛陀要我們去凝視這個過程，並非要我們厭惡世界，而是要在心裡自比：只要是肉身，最終都會遵循這份大自然的規律，走向消散。": "仏陀がこの過程を見つめるよう教えるのは、世界を嫌わせるためではありません。私たちも自分に引き寄せて観るのです。体あるものは、いずれ自然のこの法則に従い、散り去っていくのだ、と。",
      "當我們真正看清這個真相，我們就放下了對外表完美的盲目貪戀，也釋放了對衰老與死亡的恐懼。": "その事実が本当に見えると、見た目の完璧さをむやみに求める思いがほどけ、老いや死への恐れもやわらいでいきます。",
      "只要將心安住在這個會呼吸、由四大暫時組合的身體上。你就找回了生命中，那座最穩固、最能讓你回到當下的錨。這，就是身念處。": "呼吸し、四つの要素が一時的に集まっているこの体に、心を落ち着けてみましょう。今ここへ帰るための、確かな錨が見つかります。これが、身念処です。",
      "你看左邊的小貓，正沉浸在「樂顛倒」的粉紅濾鏡裡。他緊緊抱著裝滿美食與讚美的彩虹泡泡，誤把短暫的感官享受，當成了永恆的快樂。": "左の小猫は、楽をめぐる顛倒のピンク色のフィルターに包まれています。ごちそうやほめ言葉を詰めた虹色の泡を抱きしめ、つかの間の感覚の楽しさを、永遠の幸せだと思い込んでいます。",
      "卻不知道，泡泡的本質註定幻滅。": "泡は、いつか消えてしまう性質だとは、まだ知りません。",
      "啪！條件一變，畫面中間的泡泡瞬間破裂，化為冰冷的雨雲淋得他渾身濕透。": "ぱん！ 条件が変わると、真ん中の泡はたちまち割れ、冷たい雨雲となって、小猫をずぶぬれにしてしまいました。",
      "受念處的關鍵就在於「觀受是苦」。勇敢看清快樂的無常與變異，我們才能在感受的巨浪中，踩下明覺的煞車。": "受念処の大切なところは、感受に苦の性質があると観ること。楽しさも無常で、変わってしまうと勇気をもって見れば、感受の大波の中でも、はっきりした気づきのブレーキをかけられます。",
      "看透真相後，右邊的小貓不再瘋狂追逐泡泡。他放鬆地坐下，心自帶防護罩。外在風雨依舊，但他如實知苦、斷除貪愛，": "本当の姿が見えた右の小猫は、もう夢中で泡を追いません。力を抜いて坐り、心には守りの光があります。外の風雨は続いていても、苦をありのままに知り、渇愛を断ち、",
      "證得了四聖諦的「離苦解脫」，找回心靈真正的自由。": "四聖諦が示す、苦からの解脱を実現し、心の本当の自由を取り戻したのです。",
      "便知樂受": "楽受を、そのまま知る",
      "經文說：「覺樂覺時，便知覺樂覺。」在日常生活中，這該怎麼做呢？": "経文は、楽しい感受を感じているとき、その感受をそのまま知るよう説いています。毎日の暮らしでは、どうすればよいのでしょう。",
      "看看左圖，當最愛的頂級罐頭一出現，小貓雙眼冒愛心，樂受生起，立刻被欲望的鎖鏈牢牢套住。": "左の絵では、大好きな特上の缶詰が現れると、小猫の目がハートに。楽しい感受が生じ、欲望の鎖に、すぐにつかまってしまいました。",
      "這時，大腦的自動導航會催促你進入「放逸」，甚至生起「貪心」。": "すると、脳の自動操縦は、気づきを忘れさせ、「貪る心」まで呼び起こそうとします。",
      "但在關鍵的零點幾秒，受念處教我們像右圖拉下「便知」的手煞車。心裡平靜地說聲：「快樂的感受生起了。」": "でも、その一瞬に、受念処は右の絵のような「ただ知る」ハンドブレーキを教えてくれます。心の中で静かに、「楽しい感受が生じた」と知るのです。",
      "啪！時間暫停，鎖鏈碎裂。你依然能欣賞這個罐頭，但你，已經不再是它的奴隸。": "ぱちん！ 時間が止まり、鎖がほどけました。缶詰を楽しむことは、まだできます。でも、もう、その奴隷ではありません。",
      "便知苦受": "苦受を、そのまま知る",
      "經文接著說：「覺苦覺時，便知覺苦覺。」那遇到痛苦時，我們又該怎麼踩煞車呢？": "続いて経文は、苦しい感受を感じているとき、その感受をそのまま知るよう説きます。つらいときには、どうブレーキをかければよいのでしょう。",
      "看看左邊，當暴雨和閃電突然劈下來，小貓被淋得渾身濕透，心被「苦受」的鎖鏈死死套牢。": "左の絵では、突然の大雨と雷に、小猫はずぶぬれ。心は、苦しい感受の鎖に、ぎゅっとつかまっています。",
      "這時，大腦本能地想抱怨，憤怒與怨恨的「瞋心」正蠢蠢欲動。": "脳は思わず文句を言おうとし、怒りや恨みの心が、今にも動きだしそうです。",
      "但在抓狂爆發前，小貓敏捷地在右邊拉下「便知」的手煞車。心裡平靜地說聲：「痛苦的感受生起了。」": "でも、怒りが爆発する前に、小猫は右の絵で、すばやく「ただ知る」ハンドブレーキを引きます。静かに、「苦しい感受が生じた」と知るのです。",
      "啪！時間暫停，瞋心的鎖鏈瞬間碎裂。外面的大雨雖然還在下，但你的內心，已經放晴了。": "ぱちん！ 時間が止まり、怒りの鎖がたちまちほどけました。外では雨が降り続いていても、心の空は、もう晴れています。",
      "感受圖鑑": "感受の図鑑",
      "學會了在苦樂中踩煞車，佛陀接著帶我們把鏡頭拉近，看清感受更微細的「三種基因對比」。": "苦や楽の中でブレーキをかけることを覚えると、仏陀はさらに視点を近づけ、感受をもっと細かく見分ける、三つの組み合わせへと導いてくれます。",
      "首先，去分辨這份感受是來自肉體，還是心靈？（身與心）": "まず、この感受は体から生じたのか、心から生じたのかを見分けます。体と心の違いです。",
      "是因為感官物慾得到滿足的世俗享樂，還是遠離物慾、內心沉靜的精神法喜？": "感覚的な欲求が満たされた世俗の楽しみなのか。それとも、物欲を離れ、心が静まることから生じる、精神的な喜びなのか。",
      "還有，這份快樂背後，是帶著「好想抓緊」的焦慮欲望，還是不求回報的全然自在？（欲與無欲）": "また、その喜びの奥には、「つかんで離したくない」という不安な欲望があるのでしょうか。それとも、見返りを求めない自由さがあるのでしょうか。欲があるか、離れているかの違いです。",
      "不論感受怎麼變化，小貓都在圖鑑上蓋上「便知」的印章。看清它、分類它，它就只是大腦的一顆零件，再也無法綁架你。": "どのような感受にも、小猫は図鑑に「ただ知る」の印を押します。はっきり見て、見分ければ、それは脳の一つの部品。もう、あなたを乗っ取ることはできません。",
      "內外觀受": "内と外の感受を観る",
      "當這把覺察的透視鏡越來越清晰，你不僅能向內看透自己內心情緒的風浪，當外在環境變化，或是看見身邊的人在生氣、焦慮時，": "気づきの透視鏡がくっきりしてくると、自分の心の波を内側から見つめられます。周りの状況が変わったときや、誰かが怒ったり、不安そうにしているときにも、",
      "你也能穿透表象，看見他們背後的感受浪潮。": "表面だけではなく、その奥にある感受の波が見えてきます。",
      "面對如此龐雜的感受運作，佛陀在經文最後叮嚀我們要「少少觀」。修行的覺察力無法一步登天。": "さまざまな感受の働きを前に、仏陀は経の結びで、少しずつ観ることを教えます。気づく力は、一足飛びには育ちません。",
      "我們必須從微小的局部開始，漸次地、深入地去剖析每一個生起的感受。": "小さな一部分から始め、生じる感受の一つ一つを、少しずつ、深く見つめていくのです。",
      "當你能夠這樣微密且持續地觀察，你便不再捲入盲目的情緒衝突，而是帶著清明與慈悲，立念在覺。": "細やかな観察を続けられると、やみくもな感情の衝突に巻き込まれず、明晰さと思いやりをもって、感受に気づきを確立できます。",
      "這就是佛陀所說的：「有知有見，有明有達。」透過一點一滴如實的覺察，你終於擁有了看穿一切感受幻術的終極智慧。": "これが、知り、見て、明らかに理解するという、仏陀の教えです。少しずつ、ありのままに気づいていくことで、感受が見せる手品を見抜く智慧が育ちます。",
      "來到四念處的第三站：「心念處」。首先，我們要成為客觀的氣象觀測員。": "四念処の三つめの場所、「心念処」に来ました。まずは、客観的な気象観測員になってみましょう。",
      "如經文所說，當心裡生起貪愛或憤怒時，如實記錄：現在是有欲心、有恚心；當煩惱消散，也如實記錄：「現在是無欲心、無恚心」。": "経の教えのとおり、欲望や怒りが生じたら、今は欲のある心、怒りのある心だと、そのまま記録します。煩悩が消えたら、今は欲のない心、怒りのない心だと、そのまま知ります。",
      "當你記錄久了，你會好奇：這些散亂的心、專注的心，到底從何而來？": "観測を続けていると、散らばった心や、集中した心は、いったいどこから来るのだろう、と気になってきます。",
      "我們的心，就像一隻在森林裡遊蕩的猿猴。他不停地攀捉樹枝，「放一取一」，從來沒有一刻停歇。猿猴抓的樹枝，就是外在的「因緣境界」。": "心は、森をさまよう猿のようなものです。枝をつかみ、一つを離しては別の一つをつかみ、少しも休みません。その枝は、外にあるさまざまな条件や状況です。",
      "當心抓住了討厭的境界，「瞋心」就生起了；當心抓住了喜歡的境界，「貪欲」就生起了。當因緣過去、心放開了手，這些煩惱與渴望，": "嫌な状況を心がつかむと怒りが生じ、好きな状況をつかむと欲望が生じます。条件が過ぎ去り、心が手を離すと、その煩悩や欲望も、",
      "也就跟著滅去了。": "それに従って消えていきます。",
      "我們的心，就是這樣跟著各種因緣條件，不斷地生起、滅去、再生起。": "私たちの心は、このように、さまざまな条件に従って、生じ、消え、また生じるのです。",
      "看懂了這隻因緣猿猴，我們就能打破大腦的「常顛倒」。我們總以為心是一個固定不變的實體。但其實，根本沒有一個固定的心，": "条件によって動くこの猿がよく見えれば、常住だと思う顛倒を破れます。心を、固定された実体だと考えがちですが、本当は、変わらない心が一つあるわけではなく、",
      "只有無數個跟著境界快速生滅的「狀態」。": "状況に従って、すばやく生じては消える、無数の状態があるのです。",
      "「觀心無常」，就是看見心的因緣生滅。因緣還在繼續，但看透真相的你，已經不再隨之起舞。這，就是心念處的自由。": "「心を観て、その無常を知る」とは、心が条件によって生じ、消える様子を見ることです。条件は続いていても、本当の姿を見たあなたは、もう振り回されません。これが、心念処の自由です。",
      "法念處：辨認五蓋": "法念処：五蓋を見分ける",
      "來到四念處的最後一站：「法念處」。": "四念処の最後の場所、「法念処」に来ました。",
      "此時，小貓的覺察力已經非常敏銳，他準備走向內心真正的清淨與解脫。": "小猫の気づく力は、とても鋭くなりました。本当の心の清浄と解脱へ、進もうとしています。",
      "然而在路上，擋在他面前的，是心智迷宮裡的五個終極反派，佛陀稱之為「五蓋」，它們像厚厚的蓋子一樣，遮蔽了我們的智慧之光。": "けれども、道の前に立ちはだかるのは、心の迷路にいる五つの敵役。仏陀は「五蓋」と呼びました。厚いふたのように、智慧の光を覆ってしまうのです。",
      "黏著不放的「貪欲」、火爆的「瞋恚」、讓人昏沉想睡的「惛沉睡眠」、讓心浮躁不安的「掉舉追悔」，": "しがみついて離さない「欲望」、かっと燃え上がる「怒り」、眠く重くなる「昏沈と眠気」、そわそわして悔やむ「掉挙と後悔」、",
      "以及在十字路口猶豫不決、懷疑修行的「疑」。": "そして、分かれ道でためらい、修行を疑う「疑い」です。",
      "這五隻小怪獸，無時無刻不在阻礙我們回到當下。": "この五匹の小さな怪物が、いつも、今ここへ帰る道をふさいでいます。",
      "法念處：七覺支": "法念処：七覚支",
      "面對這五個反派，佛陀教導我們不需要用憤怒去對抗。": "この五つの敵役に、怒りで立ち向かう必要はないと、仏陀は教えます。",
      "當貪欲或懷疑生起時，小貓平靜地看著它：「喔，反派小怪獸出現了。」當它們消失時，也如實覺察：「喔，反派離開了。」": "欲望や疑いが生じたら、小猫は静かに見つめ、「あ、小さな敵役が現れた」と知ります。消えたときも、そのまま「あ、いなくなった」と気づきます。",
      "同時，小貓點亮了內心的終極解藥「七覺支」。": "同時に、小猫は、心の中の解毒剤、「七覚支」を灯しました。",
      "保持穩固的「念」、仔細辨別的「擇法」、永不放棄的「精進」、內心湧現的「喜悅」、身心輕安的「息」、安穩不動的「定」、平等的「捨」。": "揺るがない「念」、よく見分ける「択法」、あきらめない「精進」、湧き上がる「喜」、心身が軽やかになる「軽安」、安定した「定」、偏りのない「捨」です。",
      "當這七種覺醒的光明道具亮起，心靈進入了初禪到四禪的極致清淨。五隻小怪獸發現自己被徹底看穿，便在光芒中，漸漸化為無害的煙霧而消散。": "この七つの目覚めの道具が輝くと、心は初禅から第四禅へと、深い清浄に入っていきます。五匹の怪物は、すっかり見抜かれたと知り、光の中で、害のない煙となって消えていきました。",
      "放下刺藤": "とげの蔓を手放す",
      "這時候，小貓迎來了生命中更深一層的洞察。": "ここで、小猫は、人生のさらに深いところを見通します。",
      "看著左邊的畫面，當心盲目抓住討厭的刺藤時，痛苦與怒氣就因緣而生；": "左の絵を見てください。心が嫌なとげの蔓をむやみにつかむと、条件によって、苦しみや怒りが生じます。",
      "再看看右邊，當心選擇放開手、安住在清淨的蓮花上時，怒氣就因緣而滅。": "右の絵では、心が手を離し、清らかな蓮に落ち着くと、条件によって、怒りが消えていきます。",
      "不管是煩惱還是清淨，都只是跟著條件因緣，在不停地生起、滅去……": "煩悩も、清らかさも、ただ、さまざまな条件に従って、生じては消えているのです……。",
      "那大腦一直以來以為煩惱或清淨的那個「我」，到底在哪裡？": "では、煩悩や清らかさをもつと、ずっと思い込んできた、その「私」は、どこにいるのでしょう。",
      "我們總是執著地認為「這是我的痛苦、我的性格、我的身體」，這就是最後的大魔王：「我顛倒」。": "私たちは、「私の苦しみ、私の性格、私の体」と固く思い込みます。それが、最後の強敵、我をめぐる顛倒です。",
      "在法念處的世界裡，佛法帶我們看清真相：如實正觀世間集者，則不生世間無見；如實正觀世間滅，則不生世間有見。": "法念処では、仏法が本当の姿を示します。世の生起をありのままに観る者には、世は存在しないという見解は生じず、世の止滅をありのままに観る者には、世は存在するという見解は生じません。",
      "心智的運作，只是一場由因緣共同編織出來的舞台劇。根本沒有一個固定不變的「我」在控制一切！": "心の働きは、条件が織りなす舞台劇にすぎません。すべてを操る、変わらない「私」がいるのではないのです。",
      "領悟到「觀法無我」，這個「我執」也被徹底看破了。": "法を観て無我を知ると、この「私」への執着も、はっきり見破られます。",
      "牧牛守田": "牛を見守り、田を守る",
      "聽完「身、受、心、法」四個章節，你可能會覺得：修行是不是一件很累、一輩子都要神經緊繃的事？": "身・受・心・法の四つの章を聞くと、修行とは、一生、気を張り詰めなければならない、疲れることなのだろうか、と思うかもしれません。",
      "佛陀用牧牛比喻：春天穀物未收成前，牧牛人必須時刻警戒，用「覺察的杖」阻擋狂亂的心衝入誘惑的稻田，避免不善的心念踐踏我們的生活。": "仏陀は牛飼いにたとえます。春、穀物を収穫する前、牛飼いは絶えず気を配り、気づきの杖で、暴れる心が誘惑の田に入り、善くない思いが暮らしを踏み荒らすのを防ぎます。",
      "修行初期，需要這份警覺與守護。": "修行の初めには、この注意深さと守りが必要です。",
      "收成後安住": "収穫後の安らぎ",
      "但是，這種緊繃防範並不是修行的終點。": "けれども、張り詰めて守り続けることが、修行の終着点ではありません。",
      "到了秋天，當所有的穀物都收成完畢了，田地裡一片乾淨，再也沒有什麼會被踐踏破壞。這時，牧牛人放下那根曾經緊握的棍子，": "秋になり、穀物がすべて刈り取られると、田は何もない広がりになります。もう、踏み荒らされるものはありません。牛飼いは、握りしめていた杖を置き、",
      "放心地讓平靜的牛群待在廣闊的田野中，自己在樹下乘涼、悠閒地躺著。": "静かな牛たちを、広い野に安心して任せます。自分は木陰で涼み、ゆったり横になるのです。",
      "這，就是四念處修持圓滿的狀態。當你透過一次次的覺察，斷除了貪瞋癡的惡法，你的心田已經回歸最初的乾淨。": "これが、四念処の修行が満ちた姿です。気づきを重ね、貪り・怒り・迷いという善くない法を断つと、心の田は、もとの清らかさを取り戻します。",
      "這時，你不再需要刻意對抗、不再需要用力控制。你的心將變得像這片收成後的田野一樣，無比開闊、放鬆且放下。": "もう、無理に戦ったり、力で操ったりする必要はありません。収穫後の田のように、心は広がり、くつろぎ、手放していきます。",
      "你只是安住在當下，靜靜地享受那份真正的涅槃與自由。": "ただ今ここに落ち着き、本当の涅槃と自由を、静かに味わうのです。",
      "四念處總結": "四念処のまとめ",
      "製作說明｜走入經藏的起點": "制作について｜経蔵への入り口",
      "本繪本所呈現的內容，係以《中阿含經》〈念處經〉為主，參照《中阿含經》〈念經〉、《雜阿含經》、《增壹阿含經》及《增支部》〈顛倒經〉所製作。": "この絵本は、『中阿含経』の「念処経」を中心に、同経の「念経」、『雑阿含経』『増一阿含経』、および『増支部』の「転倒の経」を参照して制作しました。",
      "為了讓讀者更親近佛法，我們以圖文並茂的方式，用白話語言說明經意。": "読者の皆さんに仏法を身近に感じていただけるよう、絵とやさしい言葉で、経の意味を説明しています。",
      "然而，繪本的詮釋難免簡略，無法完全涵蓋原經的深義。解讀仍請以原經文為準。": "ただし、絵本の解釈は簡略であり、原経の深い意味をすべて表すことはできません。解釈の基準は、原経典に置いてください。",
      "我們誠摯地鼓勵讀者參閱原經文，細細品味佛陀的智慧與慈悲。": "ぜひ原経典を参照し、仏陀の智慧と思いやりを、ゆっくり味わっていただきたいと思います。 日本語の対照はSuttaCentralの関西パーリ語実習会訳、漢訳原典は東京大学SAT大正新脩大蔵経をご参照ください。",
      "也希望這本繪本能成為您走入經藏的起點。": "この絵本が、皆さんの経蔵への入り口となれば幸いです。",
      "走神與幸福感的研究": "心のさまよいと幸福についての研究",
      "爸爸被孩子圍住，想快轉到孩子長大": "子どもたちに囲まれ、早送りしたい父親",
      "車站送別，想回到孩子小時候": "駅で別れ、幼いころへ戻りたい父親",
      "全家看手機，透明貓影飄在頭上": "家族がスマートフォンを眺め、心を表す猫の影が浮かぶ",
      "全家專注共餐": "家族が今ここに気づいて食卓を囲む",
      "五格行住坐臥與醒來": "歩く・立つ・坐る・臥す・目覚める五つの場面",
      "身念處的修行在日常生活中。走路時知道在走路；站著、坐著、甚至晚上躺下睡覺、早晨清醒睜開眼睛的那一刻，都清清楚楚地知道身體現在的狀態。": "身念処は、毎日の暮らしの中で修めます。歩いているときは歩いていると知り、立つときも、坐るときも、夜に横になって眠るときも、朝、目を覚ますその瞬間も、今、体がどのような状態にあるのかを、はっきりと知ります。",
      "吸氣與呼氣雙格": "息を吸う場面と吐く場面",
      "森林中淨常樂我四個幻象": "森に現れる浄・常・楽・我の四つの思い違い",
      "《顛倒經》裡面說到，眾生因為缺乏覺察，心被混亂、想法被扭曲，總是在生活中產生四種顛倒：以無常為常、以苦為樂、以無我為我，以及「以不淨為淨」。": "『転倒の経』は、気づきが乏しいと、心やものの見方がゆがみ、四つの顛倒が生じると説きます。無常を常住と思い、苦を楽と思い、無我を我と思い、そして、不浄を清浄だと思ってしまうのです。",
      "鏡中理想化的白貓與玫瑰": "鏡に映る理想の白猫と薔薇",
      "我們總以為眼前的肉體是一個完整、純潔的個體。但大腦的這層粉紅濾鏡，卻讓我們遺忘了身體本質上，只是由各種不淨的元素，暫時組合而成的容器。": "私たちは、目の前の体を、一つにまとまった清らかな存在だと思いがちです。でも、心のピンク色のフィルターによって、この体が、さまざまな不浄の要素から、一時的に組み立てられた器であることを忘れてしまいます。",
      "鏡中骨架、液體、溫暖與氣流": "鏡に映る骨・液体・温かさ・空気の流れ",
      "但如果我們透過覺察的魔鏡，就會看到一個由大自然零件組成的奇妙世界。從頭到腳，我們有著保暖的毛髮與皮膚、有著支撐身體的骨頭與肌肉；在我們看不見的體內，還有心、肝、脾、肺、腎這些辛勤工作的內臟器官。甚至連我們的眼淚、汗水、唾液與血液，都是這個身體不可或缺的流動零件。": "けれども、気づきの鏡を通して見ると、自然の部品で組み立てられた不思議な世界が現れます。頭から足まで、温かさを守る毛や皮膚があり、体を支える骨や筋肉があります。見えない体内では、心臓、肝臓、脾臓、肺、腎臓などの臓器が、せっせと働いています。涙も、汗も、唾液も、血液も、この体に欠かせない、流れる部品なのです。",
      "佛陀教導我們，這些看似複雜的零件，其實只是四大元素的暫時組合：堅硬的骨骼與指甲屬於「地」；流動的血液與水分屬於「水」；維持運作的體溫屬於「火」，而我們的一呼一吸，則是穿梭其中的「風」。": "仏陀は、複雑に見えるこれらの部品も、四つの大きな要素が一時的に集まったものだと教えます。硬い骨や爪は「地」、流れる血や水分は「水」。働きを保つ体温は「火」、吸ったり吐いたりして体の中を通る息は「風」です。",
      "身體會流汗、會生病、也有一天會變老。當小貓看清了這點，他反而放鬆地笑了。因為他明白，不需要再為外表的完美而焦慮，這個身體，只是大自然暫時借給他的一件奇妙外衣。": "体は汗をかき、病気になり、いつか年をとります。それがよく見えたとき、小猫はかえってほっとして、笑いました。見た目を完璧にしようと、もう思い悩まなくてよいのです。この体は、自然がしばらく貸してくれている、不思議な上着にすぎないとわかったからです。",
      "蘋果從紅潤到腐敗、分解、回歸大地": "林檎が実り、傷み、分解され、大地に帰る六つの場面",
      "我們總以為完美的狀態能永恆。但你看這顆蘋果從紅潤飽滿，到青紫發脹；隨後破裂腐壞流汁。接著被蟲鳥啃食分散，直到甜美褪去，只剩如白骨般的孤獨果核，最終化為灰土，徹底回歸大地。": "完璧な状態は永遠に続くと思いがちです。でも、この林檎を見てください。赤く実った姿から、青紫色に膨れ、やがて割れて、腐って汁が流れます。虫や鳥がついばみ、甘さも消え、白骨のような、ひとりぼっちの芯だけが残ります。最後には土となり、すっかり大地に帰っていきます。",
      "三格由追逐樂到看見苦，再到離苦": "楽しさを追い、苦を知り、解脱へ至る三つの場面",
      "你看左邊的小貓，正沉浸在「樂顛倒」的粉紅濾鏡裡。他緊緊抱著裝滿美食與讚美的彩虹泡泡，誤把短暫的感官享受，當成了永恆的快樂。卻不知道，泡泡的本質註定幻滅。": "左の小猫は、楽をめぐる顛倒のピンク色のフィルターに包まれています。ごちそうやほめ言葉を詰めた虹色の泡を抱きしめ、つかの間の感覚の楽しさを、永遠の幸せだと思い込んでいます。泡は、いつか消えてしまう性質だとは、まだ知りません。",
      "看透真相後，右邊的小貓不再瘋狂追逐泡泡。他放鬆地坐下，心自帶防護罩。外在風雨依舊，但他如實知苦、斷除貪愛，證得了四聖諦的「離苦解脫」，找回心靈真正的自由。": "本当の姿が見えた右の小猫は、もう夢中で泡を追いません。力を抜いて坐り、心には守りの光があります。外の風雨は続いていても、苦をありのままに知り、渇愛を断ち、四聖諦が示す、苦からの解脱を実現し、心の本当の自由を取り戻したのです。",
      "罐頭牽動喜愛，按下便知，鎖鏈斷開": "缶詰への喜びを知るブレーキをかけ、鎖がほどける",
      "暴雨中的苦受，按下便知": "暴風雨の中、苦しい感受を知るブレーキをかける",
      "身心、食無食、欲無欲三組對照": "体と心、世俗と非俗、欲と離欲の三組の比較",
      "小貓手持向內、向外兩面鏡": "小猫が内と外を観る二つの鏡を持つ",
      "當這把覺察的透視鏡越來越清晰，你不僅能向內看透自己內心情緒的風浪，當外在環境變化，或是看見身邊的人在生氣、焦慮時，你也能穿透表象，看見他們背後的感受浪潮。": "気づきの透視鏡がくっきりしてくると、自分の心の波を内側から見つめられます。周りの状況が変わったときや、誰かが怒ったり、不安そうにしているときにも、表面だけではなく、その奥にある感受の波が見えてきます。",
      "小貓觀測晴雨風暴": "小猫が晴れや雨、嵐の心を観測する",
      "左猴抓刺藤生怒，右猴抓水果歡喜": "猿がとげの蔓や果物をつかむ二つの場面",
      "當心抓住了討厭的境界，「瞋心」就生起了；當心抓住了喜歡的境界，「貪欲」就生起了。當因緣過去、心放開了手，這些煩惱與渴望，也就跟著滅去了。": "嫌な状況を心がつかむと怒りが生じ、好きな状況をつかむと欲望が生じます。条件が過ぎ去り、心が手を離すと、その煩悩や欲望も、それに従って消えていきます。",
      "看懂了這隻因緣猿猴，我們就能打破大腦的「常顛倒」。我們總以為心是一個固定不變的實體。但其實，根本沒有一個固定的心，只有無數個跟著境界快速生滅的「狀態」。": "条件によって動くこの猿がよく見えれば、常住だと思う顛倒を破れます。心を、固定された実体だと考えがちですが、本当は、変わらない心が一つあるわけではなく、状況に従って、すばやく生じては消える、無数の状態があるのです。",
      "五隻怪物圍繞小貓": "五つの小さな怪物が小猫を囲む",
      "黏著不放的「貪欲」、火爆的「瞋恚」、讓人昏沉想睡的「惛沉睡眠」、讓心浮躁不安的「掉舉追悔」，以及在十字路口猶豫不決、懷疑修行的「疑」。": "しがみついて離さない「欲望」、かっと燃え上がる「怒り」、眠く重くなる「昏沈と眠気」、そわそわして悔やむ「掉挙と後悔」、そして、分かれ道でためらい、修行を疑う「疑い」です。",
      "七色覺支光芒與護罩": "七覚支の七色の光と守りの光",
      "左猴抓藤，右猴放手站上蓮花": "猿が蔓をつかむ場面と、離して蓮に立つ場面",
      "看著左邊的畫面，當心盲目抓住討厭的刺藤時，痛苦與怒氣就因緣而生；再看看右邊，當心選擇放開手、安住在清淨的蓮花上時，怒氣就因緣而滅。": "左の絵を見てください。心が嫌なとげの蔓をむやみにつかむと、条件によって、苦しみや怒りが生じます。右の絵では、心が手を離し、清らかな蓮に落ち着くと、条件によって、怒りが消えていきます。",
      "小貓移開面具，露出內部星空": "小猫が仮面を外すと、内側に星空が広がる",
      "稻田尚未收成，牧牛者阻止牛衝入": "収穫前の田へ牛が入らないよう、牛飼いが守る",
      "佛陀用牧牛比喻：春天穀物未收成前，牧牛人必須時刻警戒，用「覺察的杖」阻擋狂亂的心衝入誘惑的稻田，避免不善的心念踐踏我們的生活。修行初期，需要這份警覺與守護。": "仏陀は牛飼いにたとえます。春、穀物を収穫する前、牛飼いは絶えず気を配り、気づきの杖で、暴れる心が誘惑の田に入り、善くない思いが暮らしを踏み荒らすのを防ぎます。修行の初めには、この注意深さと守りが必要です。",
      "收割後牛群安穩，小貓樹下休息": "収穫後、牛たちが落ち着き、小猫が木陰で休む",
      "到了秋天，當所有的穀物都收成完畢了，田地裡一片乾淨，再也沒有什麼會被踐踏破壞。這時，牧牛人放下那根曾經緊握的棍子，放心地讓平靜的牛群待在廣闊的田野中，自己在樹下乘涼、悠閒地躺著。": "秋になり、穀物がすべて刈り取られると、田は何もない広がりになります。もう、踏み荒らされるものはありません。牛飼いは、握りしめていた杖を置き、静かな牛たちを、広い野に安心して任せます。自分は木陰で涼み、ゆったり横になるのです。",
      "沿用牧牛安穩圖，加深色遮罩與四行總結": "落ち着いた牛の絵に、暗い幕と四行のまとめを重ねる",
      "觀身：觀呼吸・觀行住坐臥・四界分別觀・不淨觀・死屍觀 → 破「淨」顛倒（觀身不淨）": "身の観察：呼吸・歩く、立つ、坐る、臥す・四界の観察・不浄の観察・死体の観察 →「浄」の顛倒を破る（観身不浄）",
      "觀受：釐清三受・分辨身心、食與無食、欲與無欲。 → 破「樂」顛倒（觀受是苦）": "感受の観察：三受を知り、体と心、世俗と非俗、欲と離欲を見分ける。→「楽」の顛倒を破る（観受是苦）",
      "觀心：覺察心境天氣（有無貪瞋癡）・洞見因緣生滅 → 破「常」顛倒（觀心無常）": "心の観察：貪り・怒り・迷いの有無という心の天気に気づき、条件による生起と消滅を見抜く。→「常」の顛倒を破る（観心無常）",
      "觀法：點亮七覺支的光明道具・徹底擊碎我執。 → 破「我」顛倒（觀法無我）": "法の観察：七覚支の光を灯し、自己への執着を打ち破る。→「我」の顛倒を破る（観法無我）",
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
    "summaryRows": [
      "身の観察：呼吸・歩く、立つ、坐る、臥す・四界の観察・不浄の観察・死体の観察 →「浄」の顛倒を破る（観身不浄）",
      "感受の観察：三受を知り、体と心、世俗と非俗、欲と離欲を見分ける。→「楽」の顛倒を破る（観受是苦）",
      "心の観察：貪り・怒り・迷いの有無という心の天気に気づき、条件による生起と消滅を見抜く。→「常」の顛倒を破る（観心無常）",
      "法の観察：七覚支の光を灯し、自己への執着を打ち破る。→「我」の顛倒を破る（観法無我）"
    ],
    "ui": {
      "docTitle": "四念処と四顛倒｜SutraZen 絵本リーダー",
      "h1": "四念処と四顛倒 絵本リーダー",
      "backPortrait": "‹ 四念処と四顛倒ガイド",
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
      "この絵本は、『中阿含経』の「念処経」を中心に、同経の「念経」、『雑阿含経』『増一阿含経』、および『増支部』の「転倒の経」を参照して制作しました。",
      "読者の皆さんに仏法を身近に感じていただけるよう、絵とやさしい言葉で、経の意味を説明しています。",
      "ただし、絵本の解釈は簡略であり、原経の深い意味をすべて表すことはできません。解釈の基準は、原経典に置いてください。",
      "ぜひ原経典を参照し、仏陀の智慧と思いやりを、ゆっくり味わっていただきたいと思います。 日本語の対照はSuttaCentralの関西パーリ語実習会訳、漢訳原典は東京大学SAT大正新脩大蔵経をご参照ください。",
      "この絵本が、皆さんの経蔵への入り口となれば幸いです。"
    ],
    "artworkDescriptions": {
      "S01": "心のさまよいと幸福についての研究",
      "S02": "子どもたちに囲まれ、早送りしたい父親",
      "S03": "駅で別れ、幼いころへ戻りたい父親",
      "S04": "家族がスマートフォンを眺め、心を表す猫の影が浮かぶ",
      "S05": "家族が今ここに気づいて食卓を囲む",
      "S06": "歩く・立つ・坐る・臥す・目覚める五つの場面",
      "S07": "息を吸う場面と吐く場面",
      "S08": "森に現れる浄・常・楽・我の四つの思い違い",
      "S09": "鏡に映る理想の白猫と薔薇",
      "S10": "鏡に映る骨・液体・温かさ・空気の流れ",
      "S11": "林檎が実り、傷み、分解され、大地に帰る六つの場面",
      "S12": "楽しさを追い、苦を知り、解脱へ至る三つの場面",
      "S13": "缶詰への喜びを知るブレーキをかけ、鎖がほどける",
      "S14": "暴風雨の中、苦しい感受を知るブレーキをかける",
      "S15": "体と心、世俗と非俗、欲と離欲の三組の比較",
      "S16": "小猫が内と外を観る二つの鏡を持つ",
      "S17": "小猫が晴れや雨、嵐の心を観測する",
      "S18": "猿がとげの蔓や果物をつかむ二つの場面",
      "S19": "五つの小さな怪物が小猫を囲む",
      "S20": "七覚支の七色の光と守りの光",
      "S21": "猿が蔓をつかむ場面と、離して蓮に立つ場面",
      "S22": "小猫が仮面を外すと、内側に星空が広がる",
      "S23": "収穫前の田へ牛が入らないよう、牛飼いが守る",
      "S24": "収穫後、牛たちが落ち着き、小猫が木陰で休む",
      "S25": "落ち着いた牛の絵に、暗い幕と四行のまとめを重ねる",
      "D01": "観身",
      "D02": "観受",
      "D03": "観心",
      "D04": "観法"
    },
    "sceneDescriptions": {
      "S01": "心のさまよいと幸福についての研究",
      "S02": "子どもたちに囲まれ、早送りしたい父親",
      "S03": "駅で別れ、幼いころへ戻りたい父親",
      "S04": "家族がスマートフォンを眺め、心を表す猫の影が浮かぶ",
      "S05": "家族が今ここに気づいて食卓を囲む",
      "S06": "歩く・立つ・坐る・臥す・目覚める五つの場面",
      "S07": "息を吸う場面と吐く場面",
      "S08": "森に現れる浄・常・楽・我の四つの思い違い",
      "S09": "鏡に映る理想の白猫と薔薇",
      "S10": "鏡に映る骨・液体・温かさ・空気の流れ",
      "S11": "林檎が実り、傷み、分解され、大地に帰る六つの場面",
      "S12": "楽しさを追い、苦を知り、解脱へ至る三つの場面",
      "S13": "缶詰への喜びを知るブレーキをかけ、鎖がほどける",
      "S14": "暴風雨の中、苦しい感受を知るブレーキをかける",
      "S15": "体と心、世俗と非俗、欲と離欲の三組の比較",
      "S16": "小猫が内と外を観る二つの鏡を持つ",
      "S17": "小猫が晴れや雨、嵐の心を観測する",
      "S18": "猿がとげの蔓や果物をつかむ二つの場面",
      "S19": "五つの小さな怪物が小猫を囲む",
      "S20": "七覚支の七色の光と守りの光",
      "S21": "猿が蔓をつかむ場面と、離して蓮に立つ場面",
      "S22": "小猫が仮面を外すと、内側に星空が広がる",
      "S23": "収穫前の田へ牛が入らないよう、牛飼いが守る",
      "S24": "収穫後、牛たちが落ち着き、小猫が木陰で休む",
      "S25": "落ち着いた牛の絵に、暗い幕と四行のまとめを重ねる"
    },
    "imageDescriptions": {
      "../../docs/mindfulness/assets/76AE6FE5-595C-4432-8012-5F6F3C5F23F2.png": "心のさまよいと幸福についての研究",
      "../../docs/mindfulness/assets/E91F2803-66D8-4CEE-A752-EB17F52DDBA9.png": "子どもたちに囲まれ、早送りしたい父親",
      "../../docs/mindfulness/assets/BD74B990-D46B-4DB8-9D64-049D9A0B2118.png": "駅で別れ、幼いころへ戻りたい父親",
      "../../docs/mindfulness/assets/00250A9F-F6B8-41BB-AE01-FB2A85DCE5AD.jpeg": "家族がスマートフォンを眺め、心を表す猫の影が浮かぶ",
      "../../docs/mindfulness/assets/8ACD7BAD-64C1-476B-A4AD-7A63F5A2048E.png": "家族が今ここに気づいて食卓を囲む",
      "../../docs/mindfulness/assets/IMG_0527.jpeg": "歩く・立つ・坐る・臥す・目覚める五つの場面",
      "../../docs/mindfulness/assets/IMG_0528.jpeg": "息を吸う場面と吐く場面",
      "../../docs/mindfulness/assets/C2350C0A-3A01-42DD-95F1-346029469087.png": "森に現れる浄・常・楽・我の四つの思い違い",
      "../../docs/mindfulness/assets/IMG_0532.jpeg": "鏡に映る理想の白猫と薔薇",
      "../../docs/mindfulness/assets/A6D74077-1A27-421A-AACD-F417404038BE.png": "鏡に映る骨・液体・温かさ・空気の流れ",
      "../../docs/mindfulness/assets/IMG_0541.jpeg": "林檎が実り、傷み、分解され、大地に帰る六つの場面",
      "../../docs/mindfulness/assets/IMG_0589.jpeg": "楽しさを追い、苦を知り、解脱へ至る三つの場面",
      "../../docs/mindfulness/assets/B403B03F-8A20-4FBA-AB70-792401ED5DFA.jpeg": "缶詰への喜びを知るブレーキをかけ、鎖がほどける",
      "../../docs/mindfulness/assets/662A414E-1B2E-4B67-B848-DD8528F029CB.jpeg": "暴風雨の中、苦しい感受を知るブレーキをかける",
      "../../docs/mindfulness/assets/D86791B4-6640-4FD4-BA5D-EF3E04B87F97.png": "体と心、世俗と非俗、欲と離欲の三組の比較",
      "../../docs/mindfulness/assets/236DF7C4-998F-425E-8C89-C3AE82F54330.png": "小猫が内と外を観る二つの鏡を持つ",
      "../../docs/mindfulness/assets/7DB731F6-CA65-4F5F-A665-5221D2194981.png": "小猫が晴れや雨、嵐の心を観測する",
      "../../docs/mindfulness/assets/B8B53DDC-3F80-45AF-A76C-09EBC836A630.jpeg": "猿がとげの蔓や果物をつかむ二つの場面",
      "../../docs/mindfulness/assets/95D90BB7-2405-4DCC-BAA1-20C484761D9E.png": "五つの小さな怪物が小猫を囲む",
      "../../docs/mindfulness/assets/9BFFC0D8-7F5B-4FDB-AA41-0022B5F476DB.jpeg": "七覚支の七色の光と守りの光",
      "../../docs/mindfulness/assets/3DF2D5E4-25B8-47F8-B159-56DD4189763D.jpeg": "猿が蔓をつかむ場面と、離して蓮に立つ場面",
      "../../docs/mindfulness/assets/45459DE4-E662-49FB-81B6-B914997A03C9.png": "小猫が仮面を外すと、内側に星空が広がる",
      "../../docs/mindfulness/assets/CED3CE88-8343-4D7A-870F-4B2FAD34E1CA.png": "収穫前の田へ牛が入らないよう、牛飼いが守る",
      "../../docs/mindfulness/assets/D36D3E3A-5B66-4701-B27C-42DF12C06155.png": "落ち着いた牛の絵に、暗い幕と四行のまとめを重ねる"
    },
    "sources": {
      "sn47.4": {
        "uid": "sn47.4",
        "path": "html_text/jpn/pli/sutta/sn/sn47/sn47.4.html",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn47/sn47.4.html",
        "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "90d56b936eb60810d179a4076e7785c9ebd4f4a6d3bf1c0bbc340d794f5d3724",
        "gitBlobSHA1": "f83af6458ba618f64995a81f4a6fcfa316a736ba",
        "bytes": 8924,
        "source": "https://suttacentral.net/sn47.4/jpn/kansai",
        "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/sn47.4.html",
        "result": "pass",
        "title": "47.4. サーラーの経",
        "provider": "SuttaCentral",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "footerVerbatimText": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
        "footerVerified": true
      },
      "mn10": {
        "uid": "mn10",
        "path": "html_text/jpn/pli/sutta/mn/mn10.html",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn10.html",
        "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "98f9f0420515e926a9a102c6a30c5236c4e41dece495c08cd36fc302b2fe7d30",
        "gitBlobSHA1": "86b7f195f460a53f4062697ac4a081761307bab0",
        "bytes": 95917,
        "source": "https://suttacentral.net/mn10/jpn/kansai",
        "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/mn10.html",
        "result": "pass",
        "title": "10. 大いなる気づきの確立の経",
        "provider": "SuttaCentral",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group, 2023",
        "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group, 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
        "footerVerified": true
      },
      "an4.49": {
        "uid": "an4.49",
        "path": "html_text/jpn/pli/sutta/an/an4/an4.49.html",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an4/an4.49.html",
        "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "8d1364259a5437c234a52ba05fbe7dba719cc10095c9d2406bb50d970fb13461",
        "gitBlobSHA1": "84db4c440aa4fbe1d74fbdef97050c2b101f9127",
        "bytes": 4514,
        "source": "https://suttacentral.net/an4.49/jpn/kansai",
        "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/an4.49.html",
        "result": "pass",
        "title": "4.49. 転倒の経",
        "provider": "SuttaCentral",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "footerVerbatimText": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
        "footerVerified": true
      },
      "sn12.61": {
        "uid": "sn12.61",
        "path": "html_text/jpn/pli/sutta/sn/sn12/sn12.61.html",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn12/sn12.61.html",
        "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "0d93dc9bc7aac9227ec786cb97222472a954338360cd2992009f1f88b9d1a5da",
        "gitBlobSHA1": "91ea758834c93e1b0716f358c1fdb759df516dd7",
        "bytes": 7838,
        "source": "https://suttacentral.net/sn12.61/jpn/kansai",
        "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/sn12.61.html",
        "result": "pass",
        "title": "12.61. 無聞の者の経",
        "provider": "SuttaCentral",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "footerVerbatimText": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
        "footerVerified": true
      },
      "sn22.90": {
        "uid": "sn22.90",
        "path": "html_text/jpn/pli/sutta/sn/sn22/sn22.90.html",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn22/sn22.90.html",
        "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "d4e35592cc29975302b6e60dac03e9566df3b445910fc6f1153f5f26a15d3f91",
        "gitBlobSHA1": "b56933bf6791a18e76bf57b04124dba32520b548",
        "bytes": 15216,
        "source": "https://suttacentral.net/sn22.90/jpn/kansai",
        "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/sn22.90.html",
        "result": "pass",
        "title": "22.90. チャンナの経",
        "provider": "SuttaCentral",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "footerVerbatimText": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
        "footerVerified": true
      },
      "mn19": {
        "uid": "mn19",
        "path": "html_text/jpn/pli/sutta/mn/mn19.html",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn19.html",
        "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "0db6bf0f07d0046109c3871f73a3a8410eb77cacc3483d6d26dc8fda48a11b00",
        "gitBlobSHA1": "bac19b0eb877e35dbf3e34fc317a3540a3a11327",
        "bytes": 29003,
        "source": "https://suttacentral.net/mn19/jpn/kansai",
        "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/mn19.html",
        "result": "pass",
        "title": "19. 二種の思考の経",
        "provider": "SuttaCentral",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group, 2023",
        "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group, 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
        "footerVerified": true
      }
    },
    "quotes": {
      "Q01": {
        "id": "Q01",
        "uid": "sn47.4",
        "text": "「比丘たちよ、すなわち、それらの比丘たちが、新参者たちであり、出家したばかりであり、この法（教え）と律の入門者たちであるなら、比丘たちよ、まさに、それらの比丘たちは、四つの気づきの確立の修行のために、受持させられるべきであり、固着させられるべきであり、確立させられるべきです。どのようなものが、四つのものなのですか。『友よ、さあ、あなたたちは、身体における身体の随観ある者たちとして〔世に〕住みなさい⸺熱情ある者たちとなり、正知の者たちとなり、〔心が〕専一と成った者たちとなり、清らかな心の者たちとなり、〔心が〕定められた者たちとなり、一境の心の者たちとなり、身体を事実のとおりに知るために。諸々の感受における感受の随観ある者たちとして〔世に〕住みなさい⸺熱情ある者たちとなり、正知の者たちとなり、〔心が〕専一と成った者たちとなり、清らかな心の者たちとなり、〔心が〕定められた者たちとなり、一境の心の者たちとなり、諸々の感受を事実のとおりに知るために。心における心の随観ある者たちとして〔世に〕住みなさい⸺熱情ある者たちとなり、正知の者たちとなり、〔心が〕専一と成った者たちとなり、清らかな心の者たちとなり、〔心が〕定められた者たちとなり、一境の心の者たちとなり、心を事実のとおりに知るために。諸々の法（性質）における法（性質）の随観ある者たちとして〔世に〕住みなさい⸺熱情ある者たちとなり、正知の者たちとなり、〔心が〕専一と成った者たちとなり、清らかな心の者たちとなり、〔心が〕定められた者たちとなり、一境の心の者たちとなり、諸々の法（性質）を事実のとおりに知るために』〔と〕。",
        "sourceLabel": "SN47.4〈サーラーの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/sn47.4/jpn/kansai",
        "sourceHref": "https://suttacentral.net/sn47.4/jpn/kansai",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『雑阿含経』第621経（大正蔵 T02n0099）｜東京大学SAT",
        "original": "sa621",
        "relation": "full-parallel",
        "sourceNote": "漢訳SA621全体の平行経。以下は初学者に四念処を勧める箇所の抜粋です。漢訳の「不放逸行、正念、正智」と逐語的に同じ文ではありません。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "sn47.4",
            "paragraphIndex": 1,
            "start": 0,
            "end": 690,
            "text": "「比丘たちよ、すなわち、それらの比丘たちが、新参者たちであり、出家したばかりであり、この法（教え）と律の入門者たちであるなら、比丘たちよ、まさに、それらの比丘たちは、四つの気づきの確立の修行のために、受持させられるべきであり、固着させられるべきであり、確立させられるべきです。どのようなものが、四つのものなのですか。『友よ、さあ、あなたたちは、身体における身体の随観ある者たちとして〔世に〕住みなさい⸺熱情ある者たちとなり、正知の者たちとなり、〔心が〕専一と成った者たちとなり、清らかな心の者たちとなり、〔心が〕定められた者たちとなり、一境の心の者たちとなり、身体を事実のとおりに知るために。諸々の感受における感受の随観ある者たちとして〔世に〕住みなさい⸺熱情ある者たちとなり、正知の者たちとなり、〔心が〕専一と成った者たちとなり、清らかな心の者たちとなり、〔心が〕定められた者たちとなり、一境の心の者たちとなり、諸々の感受を事実のとおりに知るために。心における心の随観ある者たちとして〔世に〕住みなさい⸺熱情ある者たちとなり、正知の者たちとなり、〔心が〕専一と成った者たちとなり、清らかな心の者たちとなり、〔心が〕定められた者たちとなり、一境の心の者たちとなり、心を事実のとおりに知るために。諸々の法（性質）における法（性質）の随観ある者たちとして〔世に〕住みなさい⸺熱情ある者たちとなり、正知の者たちとなり、〔心が〕専一と成った者たちとなり、清らかな心の者たちとなり、〔心が〕定められた者たちとなり、一境の心の者たちとなり、諸々の法（性質）を事実のとおりに知るために』〔と〕。",
            "sha256": "2a7fcde940e3fd3a540e6d521411deebc1e5828fe4bb95618389f0e504bb46e2"
          }
        ],
        "textSHA256": "2a7fcde940e3fd3a540e6d521411deebc1e5828fe4bb95618389f0e504bb46e2",
        "sourceFile": {
          "uid": "sn47.4",
          "path": "html_text/jpn/pli/sutta/sn/sn47/sn47.4.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn47/sn47.4.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "sha256": "90d56b936eb60810d179a4076e7785c9ebd4f4a6d3bf1c0bbc340d794f5d3724",
          "gitBlobSHA1": "f83af6458ba618f64995a81f4a6fcfa316a736ba",
          "bytes": 8924,
          "source": "https://suttacentral.net/sn47.4/jpn/kansai",
          "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/sn47.4.html",
          "result": "pass",
          "title": "47.4. サーラーの経",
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
      "Q02": {
        "id": "Q02",
        "uid": "mn10",
        "text": "比丘たちよ、さらに、また、他に、比丘が、あるいは、赴いているなら、『〔わたしは〕赴く』と覚知し、あるいは、立っているなら、『立っている者として、〔わたしは〕存している』と覚知し、あるいは、坐っているなら、『坐っている者として、〔わたしは〕存している』と覚知し、あるいは、臥しているなら、『臥している者として、〔わたしは〕存している』と覚知し、また、あるいは、そのとおり、そのとおりに、作為されたものとして、彼の身体が有るなら、そのとおり、そのとおりに、それを覚知します。\n\n赴いたとき、立ったとき、坐ったとき、眠っているとき、起きているとき、語っているとき、沈黙の状態のとき、正知を為す者として〔世に〕有ります。",
        "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn10/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
        "original": "ma98",
        "relation": "full-parallel",
        "sourceNote": "漢訳MA98全体の平行経。姿勢と正知の二つの箇所から、原文を改めずに抜粋しています。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn10",
            "paragraphIndex": 7,
            "start": 0,
            "end": 235,
            "text": "比丘たちよ、さらに、また、他に、比丘が、あるいは、赴いているなら、『〔わたしは〕赴く』と覚知し、あるいは、立っているなら、『立っている者として、〔わたしは〕存している』と覚知し、あるいは、坐っているなら、『坐っている者として、〔わたしは〕存している』と覚知し、あるいは、臥しているなら、『臥している者として、〔わたしは〕存している』と覚知し、また、あるいは、そのとおり、そのとおりに、作為されたものとして、彼の身体が有るなら、そのとおり、そのとおりに、それを覚知します。",
            "sha256": "1e435e758db675390e00ded541f38147f6a3acc653442a84a7d98b505b51288c"
          },
          {
            "uid": "mn10",
            "paragraphIndex": 9,
            "start": 213,
            "end": 282,
            "text": "赴いたとき、立ったとき、坐ったとき、眠っているとき、起きているとき、語っているとき、沈黙の状態のとき、正知を為す者として〔世に〕有ります。",
            "sha256": "6895ddb91f5e64acad393ed629a709321f67b7f631f4490c2ca8af1d4d48a0d3"
          }
        ],
        "textSHA256": "0a2f6bc35c588cbc69ff770e21fbd69a58e1ecc232920ad328a28f4b311cd7d5",
        "sourceFile": {
          "uid": "mn10",
          "path": "html_text/jpn/pli/sutta/mn/mn10.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn10.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "sha256": "98f9f0420515e926a9a102c6a30c5236c4e41dece495c08cd36fc302b2fe7d30",
          "gitBlobSHA1": "86b7f195f460a53f4062697ac4a081761307bab0",
          "bytes": 95917,
          "source": "https://suttacentral.net/mn10/jpn/kansai",
          "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/mn10.html",
          "result": "pass",
          "title": "10. 大いなる気づきの確立の経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group, 2023",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group, 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
          "footerVerified": true
        },
        "originalTaishoId": "T01n0026"
      },
      "Q03": {
        "id": "Q03",
        "uid": "mn10",
        "text": "彼は、まさしく、気づきある者として出息し、まさしく、気づきある者として入息します。あるいは、長く出息しつつ、『〔わたしは〕長く出息する』と覚知し、あるいは、長く入息しつつ、『〔わたしは〕長く入息する』と覚知します。あるいは、短く出息しつつ、『〔わたしは〕短く出息する』と覚知し、あるいは、短く入息しつつ、『〔わたしは〕短く入息する』と覚知します。",
        "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn10/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
        "original": "ma98",
        "relation": "full-parallel",
        "sourceNote": "",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn10",
            "paragraphIndex": 4,
            "start": 141,
            "end": 314,
            "text": "彼は、まさしく、気づきある者として出息し、まさしく、気づきある者として入息します。あるいは、長く出息しつつ、『〔わたしは〕長く出息する』と覚知し、あるいは、長く入息しつつ、『〔わたしは〕長く入息する』と覚知します。あるいは、短く出息しつつ、『〔わたしは〕短く出息する』と覚知し、あるいは、短く入息しつつ、『〔わたしは〕短く入息する』と覚知します。",
            "sha256": "dd4f62c0a3daaece37ea2d64691a21becc3349ac177386b3868b302080c62dd6"
          }
        ],
        "textSHA256": "dd4f62c0a3daaece37ea2d64691a21becc3349ac177386b3868b302080c62dd6",
        "sourceFile": {
          "uid": "mn10",
          "path": "html_text/jpn/pli/sutta/mn/mn10.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn10.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "sha256": "98f9f0420515e926a9a102c6a30c5236c4e41dece495c08cd36fc302b2fe7d30",
          "gitBlobSHA1": "86b7f195f460a53f4062697ac4a081761307bab0",
          "bytes": 95917,
          "source": "https://suttacentral.net/mn10/jpn/kansai",
          "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/mn10.html",
          "result": "pass",
          "title": "10. 大いなる気づきの確立の経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group, 2023",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group, 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
          "footerVerified": true
        },
        "originalTaishoId": "T01n0026"
      },
      "Q04": {
        "id": "Q04",
        "uid": "an4.49",
        "text": "無常において、常住の表象ある者たち、そして、苦痛において、安楽の表象ある者たち、さらに、無我において、『自己である』と〔表象ある者たち〕、不浄において、浄美の表象ある者たちは、誤った見解に打破された有情たちであり、散乱した心の者たちであり、表象が離れる者たちである。",
        "sourceLabel": "AN4.49〈転倒の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/an4.49/jpn/kansai",
        "sourceHref": "https://suttacentral.net/an4.49/jpn/kansai",
        "originalSourceHref": "https://suttacentral.net/an4.49",
        "originalSourceLabel": "パーリ原典 AN4.49｜SuttaCentral",
        "original": "an4.49",
        "relation": "same-pali-sutta",
        "sourceNote": "",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "an4.49",
            "paragraphIndex": 2,
            "start": 12,
            "end": 145,
            "text": "無常において、常住の表象ある者たち、そして、苦痛において、安楽の表象ある者たち、さらに、無我において、『自己である』と〔表象ある者たち〕、不浄において、浄美の表象ある者たちは、誤った見解に打破された有情たちであり、散乱した心の者たちであり、表象が離れる者たちである。",
            "sha256": "310c246a7e37c607d0819e26101933848fd6bac59089ccb2057cad3a891b70ac"
          }
        ],
        "textSHA256": "310c246a7e37c607d0819e26101933848fd6bac59089ccb2057cad3a891b70ac",
        "sourceFile": {
          "uid": "an4.49",
          "path": "html_text/jpn/pli/sutta/an/an4/an4.49.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an4/an4.49.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "sha256": "8d1364259a5437c234a52ba05fbe7dba719cc10095c9d2406bb50d970fb13461",
          "gitBlobSHA1": "84db4c440aa4fbe1d74fbdef97050c2b101f9127",
          "bytes": 4514,
          "source": "https://suttacentral.net/an4.49/jpn/kansai",
          "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/an4.49.html",
          "result": "pass",
          "title": "4.49. 転倒の経",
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
      "Q05": {
        "id": "Q05",
        "uid": "mn10",
        "text": "比丘たちよ、さらに、また、他に、比丘が、まさしく、この身体を、足の裏から上に、髪の頂から下に、皮膚を極限とし、種々なる流儀の不浄物に満ちているものと〔あるがままに〕注視します。『この身体には、諸々の髪と諸々の毛と諸々の爪と諸々の歯と皮膚と肉と腱と骨と骨髄と腎臓と心臓と肝臓と肋膜と脾臓と肺臓と腸と腸間膜と胃物と糞と胆汁と痰と膿と血と汗と脂肪と涙と膏と唾液と鼻水と髄液と尿が存在する』と。",
        "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn10/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
        "original": "ma98",
        "relation": "full-parallel",
        "sourceNote": "漢訳MA98全体の平行経。身体の部分の列挙と順序には漢訳との違いがあります。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn10",
            "paragraphIndex": 11,
            "start": 0,
            "end": 193,
            "text": "比丘たちよ、さらに、また、他に、比丘が、まさしく、この身体を、足の裏から上に、髪の頂から下に、皮膚を極限とし、種々なる流儀の不浄物に満ちているものと〔あるがままに〕注視します。『この身体には、諸々の髪と諸々の毛と諸々の爪と諸々の歯と皮膚と肉と腱と骨と骨髄と腎臓と心臓と肝臓と肋膜と脾臓と肺臓と腸と腸間膜と胃物と糞と胆汁と痰と膿と血と汗と脂肪と涙と膏と唾液と鼻水と髄液と尿が存在する』と。",
            "sha256": "01b55e1dec19e5d691cd64cd0e6a82bfa353b427b2cb363fe31c72e3c86fc590"
          }
        ],
        "textSHA256": "01b55e1dec19e5d691cd64cd0e6a82bfa353b427b2cb363fe31c72e3c86fc590",
        "sourceFile": {
          "uid": "mn10",
          "path": "html_text/jpn/pli/sutta/mn/mn10.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn10.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "sha256": "98f9f0420515e926a9a102c6a30c5236c4e41dece495c08cd36fc302b2fe7d30",
          "gitBlobSHA1": "86b7f195f460a53f4062697ac4a081761307bab0",
          "bytes": 95917,
          "source": "https://suttacentral.net/mn10/jpn/kansai",
          "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/mn10.html",
          "result": "pass",
          "title": "10. 大いなる気づきの確立の経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group, 2023",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group, 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
          "footerVerified": true
        },
        "originalTaishoId": "T01n0026"
      },
      "Q06": {
        "id": "Q06",
        "uid": "mn10",
        "text": "比丘たちよ、さらに、また、他に、比丘が、まさしく、この身体を、止住しているとおりに、作為されたとおりに、界域（界）〔の観点〕から、〔あるがままに〕注視します。『この身体において、地の界域と水の界域と火の界域と風の界域が存在する』と。\n\nかくのごとく、あるいは、内に、身体における身体の随観ある者として〔世に〕住み……略……。比丘たちよ、このようにもまた、まさに、比丘は、身体における身体の随観ある者として〔世に〕住みます。",
        "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn10/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
        "original": "ma98",
        "relation": "full-parallel",
        "sourceNote": "漢訳MA98のこの引用は地・水・火・風・空・識の六界を挙げます。以下のMN10は地・水・火・風の四界を挙げています。両者の列挙を同一とはしていません。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn10",
            "paragraphIndex": 15,
            "start": 0,
            "end": 116,
            "text": "比丘たちよ、さらに、また、他に、比丘が、まさしく、この身体を、止住しているとおりに、作為されたとおりに、界域（界）〔の観点〕から、〔あるがままに〕注視します。『この身体において、地の界域と水の界域と火の界域と風の界域が存在する』と。",
            "sha256": "97e72a95a5194cfeb282d0708e321b21dcdf4564224fa3feb0cce91e30198fe1"
          },
          {
            "uid": "mn10",
            "paragraphIndex": 13,
            "start": 0,
            "end": 93,
            "text": "かくのごとく、あるいは、内に、身体における身体の随観ある者として〔世に〕住み……略……。比丘たちよ、このようにもまた、まさに、比丘は、身体における身体の随観ある者として〔世に〕住みます。",
            "sha256": "9740cef92aa5997970934d70e0112be3d001c2c6d1e7012e7c5d8a3262f584f1"
          }
        ],
        "textSHA256": "89ce8b4c7a87eca0e42e7363f2fccdc118ce69cd67baea13c5f9b0517f9ddc2c",
        "sourceFile": {
          "uid": "mn10",
          "path": "html_text/jpn/pli/sutta/mn/mn10.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn10.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "sha256": "98f9f0420515e926a9a102c6a30c5236c4e41dece495c08cd36fc302b2fe7d30",
          "gitBlobSHA1": "86b7f195f460a53f4062697ac4a081761307bab0",
          "bytes": 95917,
          "source": "https://suttacentral.net/mn10/jpn/kansai",
          "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/mn10.html",
          "result": "pass",
          "title": "10. 大いなる気づきの確立の経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group, 2023",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group, 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
          "footerVerified": true
        },
        "originalTaishoId": "T01n0026"
      },
      "Q07": {
        "id": "Q07",
        "uid": "mn10",
        "text": "（７）比丘たちよ、さらに、また、他に、比丘が、それは、たとえば、また、墓所に捨てられた肉体を見るとします——白く、法螺貝の色に相似した、諸々の骨を。……略……（８）山積みされ、年を経た、諸々の骨を。……略……（９）腐敗し、細片の類の、諸々の骨を。彼は、まさしく、この身体に近しく集中します。『まさに、この身体もまた、このような法（性質）あるものであり、このような状態あるものであり、このような〔状態を〕超え行くことなきものである』と。",
        "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn10/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
        "original": "ma98",
        "relation": "full-parallel",
        "sourceNote": "",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn10",
            "paragraphIndex": 21,
            "start": 0,
            "end": 217,
            "text": "（７）比丘たちよ、さらに、また、他に、比丘が、それは、たとえば、また、墓所に捨てられた肉体を見るとします——白く、法螺貝の色に相似した、諸々の骨を。……略……（８）山積みされ、年を経た、諸々の骨を。……略……（９）腐敗し、細片の類の、諸々の骨を。彼は、まさしく、この身体に近しく集中します。『まさに、この身体もまた、このような法（性質）あるものであり、このような状態あるものであり、このような〔状態を〕超え行くことなきものである』と。",
            "sha256": "cd0e55e47aebf60da27843a8b6a5df72dd64a346cc55fc5a3ab000926c8afb64"
          }
        ],
        "textSHA256": "cd0e55e47aebf60da27843a8b6a5df72dd64a346cc55fc5a3ab000926c8afb64",
        "sourceFile": {
          "uid": "mn10",
          "path": "html_text/jpn/pli/sutta/mn/mn10.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn10.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "sha256": "98f9f0420515e926a9a102c6a30c5236c4e41dece495c08cd36fc302b2fe7d30",
          "gitBlobSHA1": "86b7f195f460a53f4062697ac4a081761307bab0",
          "bytes": 95917,
          "source": "https://suttacentral.net/mn10/jpn/kansai",
          "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/mn10.html",
          "result": "pass",
          "title": "10. 大いなる気づきの確立の経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group, 2023",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group, 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
          "footerVerified": true
        },
        "originalTaishoId": "T01n0026"
      },
      "Q08": {
        "id": "Q08",
        "uid": "mn10",
        "text": "比丘たちよ、また、では、どのように、比丘は、諸々の感受における感受の随観ある者として〔世に〕住むのですか。比丘たちよ、ここに、比丘が、あるいは、安楽の感受（楽受）を感受しているなら、『〔わたしは〕安楽の感受を感受する』と覚知し、あるいは、苦痛の感受（苦受）を感受しているなら、『〔わたしは〕苦痛の感受を感受する』と覚知し、あるいは、苦でもなく楽でもない感受（不苦不楽受）を感受しているなら、『〔わたしは〕苦でもなく楽でもない感受を感受する』と覚知し、",
        "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn10/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
        "original": "ma98",
        "relation": "full-parallel",
        "sourceNote": "",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn10",
            "paragraphIndex": 24,
            "start": 0,
            "end": 225,
            "text": "比丘たちよ、また、では、どのように、比丘は、諸々の感受における感受の随観ある者として〔世に〕住むのですか。比丘たちよ、ここに、比丘が、あるいは、安楽の感受（楽受）を感受しているなら、『〔わたしは〕安楽の感受を感受する』と覚知し、あるいは、苦痛の感受（苦受）を感受しているなら、『〔わたしは〕苦痛の感受を感受する』と覚知し、あるいは、苦でもなく楽でもない感受（不苦不楽受）を感受しているなら、『〔わたしは〕苦でもなく楽でもない感受を感受する』と覚知し、",
            "sha256": "cfb52a22ef92a25ce995dee714a7f3b43a88361eab26314fe98dca3996d4360d"
          }
        ],
        "textSHA256": "cfb52a22ef92a25ce995dee714a7f3b43a88361eab26314fe98dca3996d4360d",
        "sourceFile": {
          "uid": "mn10",
          "path": "html_text/jpn/pli/sutta/mn/mn10.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn10.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "sha256": "98f9f0420515e926a9a102c6a30c5236c4e41dece495c08cd36fc302b2fe7d30",
          "gitBlobSHA1": "86b7f195f460a53f4062697ac4a081761307bab0",
          "bytes": 95917,
          "source": "https://suttacentral.net/mn10/jpn/kansai",
          "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/mn10.html",
          "result": "pass",
          "title": "10. 大いなる気づきの確立の経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group, 2023",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group, 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
          "footerVerified": true
        },
        "originalTaishoId": "T01n0026"
      },
      "Q09": {
        "id": "Q09",
        "uid": "mn10",
        "text": "比丘たちよ、また、では、どのように、比丘は、諸々の感受における感受の随観ある者として〔世に〕住むのですか。比丘たちよ、ここに、比丘が、あるいは、安楽の感受（楽受）を感受しているなら、『〔わたしは〕安楽の感受を感受する』と覚知し、あるいは、苦痛の感受（苦受）を感受しているなら、『〔わたしは〕苦痛の感受を感受する』と覚知し、あるいは、苦でもなく楽でもない感受（不苦不楽受）を感受しているなら、『〔わたしは〕苦でもなく楽でもない感受を感受する』と覚知し、あるいは、財貨を有する安楽（世俗の安楽）の感受を感受しているなら、『〔わたしは〕財貨を有する安楽の感受を感受する』と覚知し、あるいは、財貨なき安楽（非俗の安楽）の感受を感受しているなら、『〔わたしは〕財貨なき安楽の感受を感受する』と覚知し、あるいは、財貨を有する苦痛の感受を感受しているなら、『〔わたしは〕財貨を有する苦痛の感受を感受する』と覚知し、あるいは、財貨なき苦痛の感受を感受しているなら、『〔わたしは〕財貨なき苦痛の感受を感受する』と覚知し、あるいは、財貨を有する苦でもなく楽でもない感受を感受しているなら、『〔わたしは〕財貨を有する苦でもなく楽でもない感受を感受する』と覚知し、あるいは、財貨なき苦でもなく楽でもない感受を感受しているなら、『〔わたしは〕財貨なき苦でもなく楽でもない感受を感受する』と覚知します。",
        "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn10/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
        "original": "ma98",
        "relation": "full-parallel",
        "sourceNote": "漢訳MA98は身／心・食／無食・欲／無欲を列挙します。以下のMN10は世俗／非俗を含む九種の感受を挙げ、分類の文言と数は一致しません。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn10",
            "paragraphIndex": 24,
            "start": 0,
            "end": 587,
            "text": "比丘たちよ、また、では、どのように、比丘は、諸々の感受における感受の随観ある者として〔世に〕住むのですか。比丘たちよ、ここに、比丘が、あるいは、安楽の感受（楽受）を感受しているなら、『〔わたしは〕安楽の感受を感受する』と覚知し、あるいは、苦痛の感受（苦受）を感受しているなら、『〔わたしは〕苦痛の感受を感受する』と覚知し、あるいは、苦でもなく楽でもない感受（不苦不楽受）を感受しているなら、『〔わたしは〕苦でもなく楽でもない感受を感受する』と覚知し、あるいは、財貨を有する安楽（世俗の安楽）の感受を感受しているなら、『〔わたしは〕財貨を有する安楽の感受を感受する』と覚知し、あるいは、財貨なき安楽（非俗の安楽）の感受を感受しているなら、『〔わたしは〕財貨なき安楽の感受を感受する』と覚知し、あるいは、財貨を有する苦痛の感受を感受しているなら、『〔わたしは〕財貨を有する苦痛の感受を感受する』と覚知し、あるいは、財貨なき苦痛の感受を感受しているなら、『〔わたしは〕財貨なき苦痛の感受を感受する』と覚知し、あるいは、財貨を有する苦でもなく楽でもない感受を感受しているなら、『〔わたしは〕財貨を有する苦でもなく楽でもない感受を感受する』と覚知し、あるいは、財貨なき苦でもなく楽でもない感受を感受しているなら、『〔わたしは〕財貨なき苦でもなく楽でもない感受を感受する』と覚知します。",
            "sha256": "bb3c556678326fb0161b48766a1452b625566be1cd0658b1081cd5ab93c7cfae"
          }
        ],
        "textSHA256": "bb3c556678326fb0161b48766a1452b625566be1cd0658b1081cd5ab93c7cfae",
        "sourceFile": {
          "uid": "mn10",
          "path": "html_text/jpn/pli/sutta/mn/mn10.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn10.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "sha256": "98f9f0420515e926a9a102c6a30c5236c4e41dece495c08cd36fc302b2fe7d30",
          "gitBlobSHA1": "86b7f195f460a53f4062697ac4a081761307bab0",
          "bytes": 95917,
          "source": "https://suttacentral.net/mn10/jpn/kansai",
          "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/mn10.html",
          "result": "pass",
          "title": "10. 大いなる気づきの確立の経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group, 2023",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group, 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
          "footerVerified": true
        },
        "originalTaishoId": "T01n0026"
      },
      "Q10": {
        "id": "Q10",
        "uid": "mn10",
        "text": "かくのごとく、あるいは、内に、諸々の感受における感受の随観ある者として〔世に〕住み、あるいは、外に、諸々の感受における感受の随観ある者として〔世に〕住み、あるいは、内と外に、諸々の感受における感受の随観ある者として〔世に〕住みます。あるいは、諸々の感受において、集起の法（性質）の随観ある者として〔世に〕住み、あるいは、諸々の感受において、衰失の法（性質）の随観ある者として〔世に〕住み、あるいは、諸々の感受において、集起と衰失の法（性質）の随観ある者として〔世に〕住みます。また、あるいは、知あるためのみに、気づきあるためのみに、まさしく、そのかぎりにおいて、『諸々の感受が存在する』と、彼に、気づきが現起するところと成り、そして、依存なき者として〔世に〕住み、さらに、何であれ、世において、〔何も〕執取しません。比丘たちよ、このようにもまた、まさに、比丘は、諸々の感受における感受の随観ある者として〔世に〕住みます。",
        "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn10/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
        "original": "ma98",
        "relation": "full-parallel",
        "sourceNote": "「少少観」は漢訳MA98の表現です。以下はMN10の内・外の感受の観察の原文であり、「少少観」の日本語訳として関西訳に付け加えたものではありません。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn10",
            "paragraphIndex": 24,
            "start": 587,
            "end": 997,
            "text": "かくのごとく、あるいは、内に、諸々の感受における感受の随観ある者として〔世に〕住み、あるいは、外に、諸々の感受における感受の随観ある者として〔世に〕住み、あるいは、内と外に、諸々の感受における感受の随観ある者として〔世に〕住みます。あるいは、諸々の感受において、集起の法（性質）の随観ある者として〔世に〕住み、あるいは、諸々の感受において、衰失の法（性質）の随観ある者として〔世に〕住み、あるいは、諸々の感受において、集起と衰失の法（性質）の随観ある者として〔世に〕住みます。また、あるいは、知あるためのみに、気づきあるためのみに、まさしく、そのかぎりにおいて、『諸々の感受が存在する』と、彼に、気づきが現起するところと成り、そして、依存なき者として〔世に〕住み、さらに、何であれ、世において、〔何も〕執取しません。比丘たちよ、このようにもまた、まさに、比丘は、諸々の感受における感受の随観ある者として〔世に〕住みます。",
            "sha256": "7ce55f3accf11d2e7465624ac008774cf094bb920fb34ac217a6b6e5c9ea2aa9"
          }
        ],
        "textSHA256": "7ce55f3accf11d2e7465624ac008774cf094bb920fb34ac217a6b6e5c9ea2aa9",
        "sourceFile": {
          "uid": "mn10",
          "path": "html_text/jpn/pli/sutta/mn/mn10.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn10.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "sha256": "98f9f0420515e926a9a102c6a30c5236c4e41dece495c08cd36fc302b2fe7d30",
          "gitBlobSHA1": "86b7f195f460a53f4062697ac4a081761307bab0",
          "bytes": 95917,
          "source": "https://suttacentral.net/mn10/jpn/kansai",
          "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/mn10.html",
          "result": "pass",
          "title": "10. 大いなる気づきの確立の経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group, 2023",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group, 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
          "footerVerified": true
        },
        "originalTaishoId": "T01n0026"
      },
      "Q11": {
        "id": "Q11",
        "uid": "mn10",
        "text": "比丘たちよ、また、では、どのように、比丘は、心における心の随観ある者として〔世に〕住むのですか。比丘たちよ、ここに、比丘が、あるいは、貪欲を有する心を、『貪欲を有する心である』と覚知します。あるいは、貪欲を離れた心を、『貪欲を離れた心である』と覚知します。あるいは、憤怒を有する心を、『憤怒を有する心である』と覚知します。あるいは、憤怒を離れた心を、『憤怒を離れた心である』と覚知します。あるいは、迷妄を有する心を、『迷妄を有する心である』と覚知します。あるいは、迷妄を離れた心を、『迷妄を離れた心である』と覚知します。あるいは、退縮した心を、『退縮した心である』と覚知します。あるいは、散乱した心を、『散乱した心である』と覚知します。あるいは、莫大なる心を、『莫大なる心である』と覚知します。あるいは、莫大ならざる心を、『莫大ならざる心である』と覚知します。あるいは、有上なる心を、『有上なる心である』と覚知します。あるいは、無上なる心を、『無上なる心である』と覚知します。あるいは、定められた心を、『定められた心である』と覚知します。あるいは、定められていない心を、『定められていない心である』と覚知します。あるいは、解脱した心を、『解脱した心である』と覚知します。あるいは、解脱していない心を、『解脱していない心である』と覚知します。",
        "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn10/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
        "original": "ma98",
        "relation": "full-parallel",
        "sourceNote": "",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn10",
            "paragraphIndex": 26,
            "start": 0,
            "end": 570,
            "text": "比丘たちよ、また、では、どのように、比丘は、心における心の随観ある者として〔世に〕住むのですか。比丘たちよ、ここに、比丘が、あるいは、貪欲を有する心を、『貪欲を有する心である』と覚知します。あるいは、貪欲を離れた心を、『貪欲を離れた心である』と覚知します。あるいは、憤怒を有する心を、『憤怒を有する心である』と覚知します。あるいは、憤怒を離れた心を、『憤怒を離れた心である』と覚知します。あるいは、迷妄を有する心を、『迷妄を有する心である』と覚知します。あるいは、迷妄を離れた心を、『迷妄を離れた心である』と覚知します。あるいは、退縮した心を、『退縮した心である』と覚知します。あるいは、散乱した心を、『散乱した心である』と覚知します。あるいは、莫大なる心を、『莫大なる心である』と覚知します。あるいは、莫大ならざる心を、『莫大ならざる心である』と覚知します。あるいは、有上なる心を、『有上なる心である』と覚知します。あるいは、無上なる心を、『無上なる心である』と覚知します。あるいは、定められた心を、『定められた心である』と覚知します。あるいは、定められていない心を、『定められていない心である』と覚知します。あるいは、解脱した心を、『解脱した心である』と覚知します。あるいは、解脱していない心を、『解脱していない心である』と覚知します。",
            "sha256": "0dfadf31a9cee839588c500fbbfd7020143aa8edc2acc9bab6a17ced8d1831e2"
          }
        ],
        "textSHA256": "0dfadf31a9cee839588c500fbbfd7020143aa8edc2acc9bab6a17ced8d1831e2",
        "sourceFile": {
          "uid": "mn10",
          "path": "html_text/jpn/pli/sutta/mn/mn10.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn10.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "sha256": "98f9f0420515e926a9a102c6a30c5236c4e41dece495c08cd36fc302b2fe7d30",
          "gitBlobSHA1": "86b7f195f460a53f4062697ac4a081761307bab0",
          "bytes": 95917,
          "source": "https://suttacentral.net/mn10/jpn/kansai",
          "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/mn10.html",
          "result": "pass",
          "title": "10. 大いなる気づきの確立の経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group, 2023",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group, 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
          "footerVerified": true
        },
        "originalTaishoId": "T01n0026"
      },
      "Q12": {
        "id": "Q12",
        "uid": "mn10",
        "text": "あるいは、心において、集起の法（性質）の随観ある者として〔世に〕住み、あるいは、心において、衰失の法（性質）の随観ある者として〔世に〕住み、あるいは、心において、集起と衰失の法（性質）の随観ある者として〔世に〕住みます。",
        "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn10/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『増一阿含経』第12品第1経（大正蔵 T02n0125）｜東京大学SAT",
        "original": "ea12.1",
        "relation": "full-parallel",
        "sourceNote": "漢訳EA12.1全体の平行経。ここでは心の集起と衰失を観るMN10の箇所を引用しています。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn10",
            "paragraphIndex": 26,
            "start": 671,
            "end": 781,
            "text": "あるいは、心において、集起の法（性質）の随観ある者として〔世に〕住み、あるいは、心において、衰失の法（性質）の随観ある者として〔世に〕住み、あるいは、心において、集起と衰失の法（性質）の随観ある者として〔世に〕住みます。",
            "sha256": "0f955ad10ae47e77b4df03be2de7e80b26e787090d6b38de7cea4b54975167e3"
          }
        ],
        "textSHA256": "0f955ad10ae47e77b4df03be2de7e80b26e787090d6b38de7cea4b54975167e3",
        "sourceFile": {
          "uid": "mn10",
          "path": "html_text/jpn/pli/sutta/mn/mn10.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn10.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "sha256": "98f9f0420515e926a9a102c6a30c5236c4e41dece495c08cd36fc302b2fe7d30",
          "gitBlobSHA1": "86b7f195f460a53f4062697ac4a081761307bab0",
          "bytes": 95917,
          "source": "https://suttacentral.net/mn10/jpn/kansai",
          "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/mn10.html",
          "result": "pass",
          "title": "10. 大いなる気づきの確立の経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group, 2023",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group, 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
          "footerVerified": true
        },
        "originalTaishoId": "T02n0125"
      },
      "Q13": {
        "id": "Q13",
        "uid": "mn10",
        "text": "比丘たちよ、ここに、比丘が、あるいは、内に、欲望〔の対象〕にたいする欲〔の思い〕（欲貪）が存在しているのを、『わたしの内に、欲望〔の対象〕にたいする欲〔の思い〕が存在する』と覚知します。あるいは、内に、欲望〔の対象〕にたいする欲〔の思い〕が存在していないのを、『わたしの内に、欲望〔の対象〕にたいする欲〔の思い〕が存在しない』と覚知します。さらに、すなわち、〔いまだ〕生起していない欲望〔の対象〕にたいする欲〔の思い〕の生起が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕生起した欲望〔の対象〕にたいする欲〔の思い〕の捨棄が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕捨棄した欲望〔の対象〕にたいする欲〔の思い〕の未来に生起なきことが有るとおりに、そして、それを覚知します。\n\nあるいは、内に、憎悪〔の思い〕（瞋恚）が存在しているのを、『わたしの内に、憎悪〔の思い〕が存在する』と覚知します。\n\nあるいは、内に、〔心の〕沈滞と眠気（昏沈睡眠）が存在しているのを、『わたしの内に、〔心の〕沈滞と眠気が存在する』と覚知します。\n\nあるいは、内に、〔心の〕高揚と悔恨（掉挙悪作）が存在しているのを、『わたしの内に、〔心の〕高揚と悔恨が存在する』と覚知します。\n\nあるいは、内に、疑惑〔の思い〕（疑）が存在しているのを、『わたしの内に、疑惑〔の思い〕が存在する』と覚知します。あるいは、内に、疑惑〔の思い〕が存在していないのを、『わたしの内に、疑惑〔の思い〕が存在しない』と覚知します。さらに、すなわち、〔いまだ〕生起していない疑惑〔の思い〕の生起が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕生起した疑惑〔の思い〕の捨棄が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕捨棄した疑惑〔の思い〕の未来に生起なきことが有るとおりに、そして、それを覚知します。",
        "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn10/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
        "original": "ma98",
        "relation": "full-parallel",
        "sourceNote": "五蓋の箇所から抜粋。欲貪と疑についての全文、および中間の三蓋の最初の文を、原文のまま示しています。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn10",
            "paragraphIndex": 29,
            "start": 0,
            "end": 360,
            "text": "比丘たちよ、ここに、比丘が、あるいは、内に、欲望〔の対象〕にたいする欲〔の思い〕（欲貪）が存在しているのを、『わたしの内に、欲望〔の対象〕にたいする欲〔の思い〕が存在する』と覚知します。あるいは、内に、欲望〔の対象〕にたいする欲〔の思い〕が存在していないのを、『わたしの内に、欲望〔の対象〕にたいする欲〔の思い〕が存在しない』と覚知します。さらに、すなわち、〔いまだ〕生起していない欲望〔の対象〕にたいする欲〔の思い〕の生起が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕生起した欲望〔の対象〕にたいする欲〔の思い〕の捨棄が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕捨棄した欲望〔の対象〕にたいする欲〔の思い〕の未来に生起なきことが有るとおりに、そして、それを覚知します。",
            "sha256": "0111c5f2304b0549f4ac3f3668b4b6696e7a496fa1744f0d7512d61fcbd29b01"
          },
          {
            "uid": "mn10",
            "paragraphIndex": 30,
            "start": 0,
            "end": 57,
            "text": "あるいは、内に、憎悪〔の思い〕（瞋恚）が存在しているのを、『わたしの内に、憎悪〔の思い〕が存在する』と覚知します。",
            "sha256": "edda997e0f747dcebebad7d8f1789e4bd6b3712fecbedd089be3fecbef3329b8"
          },
          {
            "uid": "mn10",
            "paragraphIndex": 31,
            "start": 0,
            "end": 63,
            "text": "あるいは、内に、〔心の〕沈滞と眠気（昏沈睡眠）が存在しているのを、『わたしの内に、〔心の〕沈滞と眠気が存在する』と覚知します。",
            "sha256": "15a5a1761f5078f05f3f477926d072629ffb7292787bc00e77a20290f3a2bd11"
          },
          {
            "uid": "mn10",
            "paragraphIndex": 32,
            "start": 0,
            "end": 63,
            "text": "あるいは、内に、〔心の〕高揚と悔恨（掉挙悪作）が存在しているのを、『わたしの内に、〔心の〕高揚と悔恨が存在する』と覚知します。",
            "sha256": "4992a62e87c8d5f276af318cf70182f066ed43ac0625184b281f2bfabd6f7adf"
          },
          {
            "uid": "mn10",
            "paragraphIndex": 33,
            "start": 0,
            "end": 268,
            "text": "あるいは、内に、疑惑〔の思い〕（疑）が存在しているのを、『わたしの内に、疑惑〔の思い〕が存在する』と覚知します。あるいは、内に、疑惑〔の思い〕が存在していないのを、『わたしの内に、疑惑〔の思い〕が存在しない』と覚知します。さらに、すなわち、〔いまだ〕生起していない疑惑〔の思い〕の生起が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕生起した疑惑〔の思い〕の捨棄が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕捨棄した疑惑〔の思い〕の未来に生起なきことが有るとおりに、そして、それを覚知します。",
            "sha256": "9cf09a92ef25d114faad3bc8a7e7addc84c899f80db2d37bbf9095551ed6b00b"
          }
        ],
        "textSHA256": "201454cd5bcaecb9d293b9f799c158a656528302dfdd3d0a573242e3396899d8",
        "sourceFile": {
          "uid": "mn10",
          "path": "html_text/jpn/pli/sutta/mn/mn10.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn10.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "sha256": "98f9f0420515e926a9a102c6a30c5236c4e41dece495c08cd36fc302b2fe7d30",
          "gitBlobSHA1": "86b7f195f460a53f4062697ac4a081761307bab0",
          "bytes": 95917,
          "source": "https://suttacentral.net/mn10/jpn/kansai",
          "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/mn10.html",
          "result": "pass",
          "title": "10. 大いなる気づきの確立の経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group, 2023",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group, 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
          "footerVerified": true
        },
        "originalTaishoId": "T01n0026"
      },
      "Q14": {
        "id": "Q14",
        "uid": "mn10",
        "text": "比丘たちよ、さらに、また、他に、比丘が、七つの覚りの支分（七覚支）において、諸々の法（性質）における法（性質）の随観ある者として〔世に〕住みます。比丘たちよ、また、では、どのように、比丘は、七つの覚りの支分において、諸々の法（性質）における法（性質）の随観ある者として〔世に〕住むのですか。比丘たちよ、ここに、比丘が、あるいは、内に、気づきという正覚の支分（念覚支）が存在しているのを、『わたしの内に、気づきという正覚の支分が存在する』と覚知します。あるいは、内に、気づきという正覚の支分が存在していないのを、『わたしの内に、気づきという正覚の支分が存在しない』と覚知します。さらに、すなわち、〔いまだ〕生起していない気づきという正覚の支分の生起が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕生起した気づきという正覚の支分の修行の円満成就が有るとおりに、そして、それを覚知します。\n\nあるいは、内に、法（真理）の判別という正覚の支分（択法覚支）が存在しているのを、『わたしの内に、法（真理）の判別という正覚の支分が存在する』と覚知します。\n\nあるいは、内に、精進という正覚の支分（精進覚支）が存在しているのを、『わたしの内に、精進という正覚の支分が存在する』と覚知します。\n\nあるいは、内に、喜悦という正覚の支分（喜覚支）が存在しているのを、『わたしの内に、喜悦という正覚の支分が存在する』と覚知します。\n\nあるいは、内に、静息という正覚の支分（軽安覚支）が存在しているのを、『わたしの内に、静息という正覚の支分が存在する』と覚知します。\n\nあるいは、内に、禅定という正覚の支分（定覚支）が存在しているのを、『わたしの内に、禅定という正覚の支分が存在する』と覚知します。\n\nあるいは、内に、放捨という正覚の支分（捨覚支）が存在しているのを、『わたしの内に、放捨という正覚の支分が存在する』と覚知します。あるいは、内に、放捨という正覚の支分が存在していないのを、『わたしの内に、放捨という正覚の支分が存在しない』と覚知します。さらに、すなわち、〔いまだ〕生起していない放捨という正覚の支分の生起が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕生起した放捨という正覚の支分の修行の円満成就が有るとおりに、そして、それを覚知します。",
        "sourceLabel": "MN10〈大いなる気づきの確立の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn10/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn10/jpn/kansai",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『中阿含経』第98経（大正蔵 T01n0026）｜東京大学SAT",
        "original": "ma98",
        "relation": "full-parallel",
        "sourceNote": "七覚支の箇所から抜粋。念と捨の全文、および中間の五覚支の最初の文を、原文のまま示しています。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn10",
            "paragraphIndex": 47,
            "start": 0,
            "end": 402,
            "text": "比丘たちよ、さらに、また、他に、比丘が、七つの覚りの支分（七覚支）において、諸々の法（性質）における法（性質）の随観ある者として〔世に〕住みます。比丘たちよ、また、では、どのように、比丘は、七つの覚りの支分において、諸々の法（性質）における法（性質）の随観ある者として〔世に〕住むのですか。比丘たちよ、ここに、比丘が、あるいは、内に、気づきという正覚の支分（念覚支）が存在しているのを、『わたしの内に、気づきという正覚の支分が存在する』と覚知します。あるいは、内に、気づきという正覚の支分が存在していないのを、『わたしの内に、気づきという正覚の支分が存在しない』と覚知します。さらに、すなわち、〔いまだ〕生起していない気づきという正覚の支分の生起が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕生起した気づきという正覚の支分の修行の円満成就が有るとおりに、そして、それを覚知します。",
            "sha256": "92a4d14ddf9213e715d39db112d08930d30d086937cabe3bbcf71bbe85996b86"
          },
          {
            "uid": "mn10",
            "paragraphIndex": 48,
            "start": 0,
            "end": 77,
            "text": "あるいは、内に、法（真理）の判別という正覚の支分（択法覚支）が存在しているのを、『わたしの内に、法（真理）の判別という正覚の支分が存在する』と覚知します。",
            "sha256": "fe46151472c937cf652b3bcb60e3eef826b6455607fa435cbf85bb93134eede7"
          },
          {
            "uid": "mn10",
            "paragraphIndex": 49,
            "start": 0,
            "end": 65,
            "text": "あるいは、内に、精進という正覚の支分（精進覚支）が存在しているのを、『わたしの内に、精進という正覚の支分が存在する』と覚知します。",
            "sha256": "20c3894b148bfb598f4f800f90b780166c7c6e709f2659f9e04a6951eb9971fd"
          },
          {
            "uid": "mn10",
            "paragraphIndex": 50,
            "start": 0,
            "end": 64,
            "text": "あるいは、内に、喜悦という正覚の支分（喜覚支）が存在しているのを、『わたしの内に、喜悦という正覚の支分が存在する』と覚知します。",
            "sha256": "c4c864d392b91d2406895d9707788e79ac6162de9f4284a835a15102d8d0f92e"
          },
          {
            "uid": "mn10",
            "paragraphIndex": 51,
            "start": 0,
            "end": 65,
            "text": "あるいは、内に、静息という正覚の支分（軽安覚支）が存在しているのを、『わたしの内に、静息という正覚の支分が存在する』と覚知します。",
            "sha256": "912e080c052f34517fc48bebccea3f65fa57c16874ae4107fe6c1136b8dfec86"
          },
          {
            "uid": "mn10",
            "paragraphIndex": 52,
            "start": 0,
            "end": 64,
            "text": "あるいは、内に、禅定という正覚の支分（定覚支）が存在しているのを、『わたしの内に、禅定という正覚の支分が存在する』と覚知します。",
            "sha256": "cff15ba2f0fc9e0dd728db57e924b9a5a560e0b194e14220dbce75e8677821ce"
          },
          {
            "uid": "mn10",
            "paragraphIndex": 53,
            "start": 0,
            "end": 237,
            "text": "あるいは、内に、放捨という正覚の支分（捨覚支）が存在しているのを、『わたしの内に、放捨という正覚の支分が存在する』と覚知します。あるいは、内に、放捨という正覚の支分が存在していないのを、『わたしの内に、放捨という正覚の支分が存在しない』と覚知します。さらに、すなわち、〔いまだ〕生起していない放捨という正覚の支分の生起が有るとおりに、そして、それを覚知します。さらに、すなわち、〔すでに〕生起した放捨という正覚の支分の修行の円満成就が有るとおりに、そして、それを覚知します。",
            "sha256": "4bfa62e2fe075d115d3d9df416a4fbf8ea258cdeaa728c40352a5f3bb56ff3d8"
          }
        ],
        "textSHA256": "2c37ca9bc31473ed1463e96d12f67387e0d164cce802f06ca0d6ddb554345728",
        "sourceFile": {
          "uid": "mn10",
          "path": "html_text/jpn/pli/sutta/mn/mn10.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn10.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "sha256": "98f9f0420515e926a9a102c6a30c5236c4e41dece495c08cd36fc302b2fe7d30",
          "gitBlobSHA1": "86b7f195f460a53f4062697ac4a081761307bab0",
          "bytes": 95917,
          "source": "https://suttacentral.net/mn10/jpn/kansai",
          "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/mn10.html",
          "result": "pass",
          "title": "10. 大いなる気づきの確立の経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group, 2023",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group, 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
          "footerVerified": true
        },
        "originalTaishoId": "T01n0026"
      },
      "Q15": {
        "id": "Q15",
        "uid": "sn12.61",
        "text": "比丘たちよ、しかしながら、すなわち、まさに、この、『心』ともまた〔説かれ〕、『意』ともまた〔説かれ〕、『識知〔作用〕』ともまた説かれるものがあり、それは、そして、夜には、さらに、昼には、まさしく、他なるものとして生起し、他なるものとして止滅します。比丘たちよ、それは、たとえば、また、猿が、林のなかや森のなかを歩みつつ、枝を掴み、それを解き放っては、他のものを掴み、それを解き放っては、他のものを掴むように、比丘たちよ、まさしく、このように、まさに、すなわち、まさに、この、『心』ともまた〔説かれ〕、『意』ともまた〔説かれ〕、『識知〔作用〕』ともまた説かれるものがあり、それは、そして、夜には、さらに、昼には、まさしく、他なるものとして生起し、他なるものとして止滅します。",
        "sourceLabel": "SN12.61〈無聞の者の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/sn12.61/jpn/kansai",
        "sourceHref": "https://suttacentral.net/sn12.61/jpn/kansai",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『雑阿含経』第289経（大正蔵 T02n0099）｜東京大学SAT",
        "original": "sa289",
        "relation": "full-parallel",
        "sourceNote": "",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "sn12.61",
            "paragraphIndex": 3,
            "start": 0,
            "end": 336,
            "text": "比丘たちよ、しかしながら、すなわち、まさに、この、『心』ともまた〔説かれ〕、『意』ともまた〔説かれ〕、『識知〔作用〕』ともまた説かれるものがあり、それは、そして、夜には、さらに、昼には、まさしく、他なるものとして生起し、他なるものとして止滅します。比丘たちよ、それは、たとえば、また、猿が、林のなかや森のなかを歩みつつ、枝を掴み、それを解き放っては、他のものを掴み、それを解き放っては、他のものを掴むように、比丘たちよ、まさしく、このように、まさに、すなわち、まさに、この、『心』ともまた〔説かれ〕、『意』ともまた〔説かれ〕、『識知〔作用〕』ともまた説かれるものがあり、それは、そして、夜には、さらに、昼には、まさしく、他なるものとして生起し、他なるものとして止滅します。",
            "sha256": "26cc95471651540e2f90d7dcf9900824fef79c43b542998cacd58d3dd44f4888"
          }
        ],
        "textSHA256": "26cc95471651540e2f90d7dcf9900824fef79c43b542998cacd58d3dd44f4888",
        "sourceFile": {
          "uid": "sn12.61",
          "path": "html_text/jpn/pli/sutta/sn/sn12/sn12.61.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn12/sn12.61.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "sha256": "0d93dc9bc7aac9227ec786cb97222472a954338360cd2992009f1f88b9d1a5da",
          "gitBlobSHA1": "91ea758834c93e1b0716f358c1fdb759df516dd7",
          "bytes": 7838,
          "source": "https://suttacentral.net/sn12.61/jpn/kansai",
          "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/sn12.61.html",
          "result": "pass",
          "title": "12.61. 無聞の者の経",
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
      "Q16": {
        "id": "Q16",
        "uid": "sn22.90",
        "text": "カッチャーナよ、世の集起を、まさに、事実のとおりに、正しい智慧によって見ている者には、すなわち、世において存在なきことは、それは有りません。カッチャーナよ、世の止滅を、まさに、事実のとおりに、正しい智慧によって見ている者には、すなわち、世において存在あることは、それは有りません。",
        "sourceLabel": "SN22.90〈チャンナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/sn22.90/jpn/kansai",
        "sourceHref": "https://suttacentral.net/sn22.90/jpn/kansai",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『雑阿含経』第262経（大正蔵 T02n0099）｜東京大学SAT",
        "original": "sa262",
        "relation": "full-parallel",
        "sourceNote": "",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "sn22.90",
            "paragraphIndex": 8,
            "start": 145,
            "end": 285,
            "text": "カッチャーナよ、世の集起を、まさに、事実のとおりに、正しい智慧によって見ている者には、すなわち、世において存在なきことは、それは有りません。カッチャーナよ、世の止滅を、まさに、事実のとおりに、正しい智慧によって見ている者には、すなわち、世において存在あることは、それは有りません。",
            "sha256": "54266e8a81c1a5e5013e919aaa6f2ff54447bc25b043510d09a18b71f6525cf8"
          }
        ],
        "textSHA256": "54266e8a81c1a5e5013e919aaa6f2ff54447bc25b043510d09a18b71f6525cf8",
        "sourceFile": {
          "uid": "sn22.90",
          "path": "html_text/jpn/pli/sutta/sn/sn22/sn22.90.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn22/sn22.90.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "sha256": "d4e35592cc29975302b6e60dac03e9566df3b445910fc6f1153f5f26a15d3f91",
          "gitBlobSHA1": "b56933bf6791a18e76bf57b04124dba32520b548",
          "bytes": 15216,
          "source": "https://suttacentral.net/sn22.90/jpn/kansai",
          "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/sn22.90.html",
          "result": "pass",
          "title": "22.90. チャンナの経",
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
      "Q17": {
        "id": "Q17",
        "uid": "mn19",
        "text": "比丘たちよ、それは、たとえば、また、〔四つの〕雨期〔の月〕の最後の月となり、秋の時分の農繁期に、牛飼いが、牛たちを守っているようなものです。彼は、それらの牛たちを、そこかしこにおいて、棒によって打ち、逆に打ち、押さえ付け、防ぎ守ります。それは、何を因とするのですか。比丘たちよ、なぜなら、その牛飼いは、それ（牛の放置）を因縁として、あるいは、殴打を、あるいは、結縛を、あるいは、収奪を、あるいは、難詰を、見るからです。比丘たちよ、まさしく、このように、まさに、わたしは、諸々の善ならざる法（性質）の危険と卑賎と汚染を、諸々の善なる法（性質）の離欲と福利と浄化の側面を、見ました。",
        "sourceLabel": "MN19〈二種の思考の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn19/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn19/jpn/kansai",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『中阿含経』第102経（大正蔵 T01n0026）｜東京大学SAT",
        "original": "ma102",
        "relation": "full-parallel",
        "sourceNote": "漢訳MA102全体の平行経。絵本の季節は物語上の表現です。MN19のこの箇所は雨期の最後の月、秋の農繁期を挙げます。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn19",
            "paragraphIndex": 4,
            "start": 256,
            "end": 545,
            "text": "比丘たちよ、それは、たとえば、また、〔四つの〕雨期〔の月〕の最後の月となり、秋の時分の農繁期に、牛飼いが、牛たちを守っているようなものです。彼は、それらの牛たちを、そこかしこにおいて、棒によって打ち、逆に打ち、押さえ付け、防ぎ守ります。それは、何を因とするのですか。比丘たちよ、なぜなら、その牛飼いは、それ（牛の放置）を因縁として、あるいは、殴打を、あるいは、結縛を、あるいは、収奪を、あるいは、難詰を、見るからです。比丘たちよ、まさしく、このように、まさに、わたしは、諸々の善ならざる法（性質）の危険と卑賎と汚染を、諸々の善なる法（性質）の離欲と福利と浄化の側面を、見ました。",
            "sha256": "868beb9d126c6424085cc9afc2d473158397339672d31b81216cbbef5fba5d16"
          }
        ],
        "textSHA256": "868beb9d126c6424085cc9afc2d473158397339672d31b81216cbbef5fba5d16",
        "sourceFile": {
          "uid": "mn19",
          "path": "html_text/jpn/pli/sutta/mn/mn19.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn19.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "sha256": "0db6bf0f07d0046109c3871f73a3a8410eb77cacc3483d6d26dc8fda48a11b00",
          "gitBlobSHA1": "bac19b0eb877e35dbf3e34fc317a3540a3a11327",
          "bytes": 29003,
          "source": "https://suttacentral.net/mn19/jpn/kansai",
          "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/mn19.html",
          "result": "pass",
          "title": "19. 二種の思考の経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group, 2023",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group, 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
          "footerVerified": true
        },
        "originalTaishoId": "T01n0026"
      },
      "Q18": {
        "id": "Q18",
        "uid": "mn19",
        "text": "比丘たちよ、それは、たとえば、また、〔四つの〕夏〔の月〕の最後の月となり、全ての作物が村の外れに運び込まれたとき、牛飼いが、牛たちを守っているようなものです。彼には、あるいは、木の根元に赴き、あるいは、野外に赴き、まさしく、気づきによって為すべきことが有ります。『これらの牛たちがいる』と。比丘たちよ、まさしく、このように、まさに、気づきによって為すべきことが有ります。『これらの法（性質）がある』と。",
        "sourceLabel": "MN19〈二種の思考の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/mn19/jpn/kansai",
        "sourceHref": "https://suttacentral.net/mn19/jpn/kansai",
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalSourceLabel": "漢訳『中阿含経』第102経（大正蔵 T01n0026）｜東京大学SAT",
        "original": "ma102",
        "relation": "full-parallel",
        "sourceNote": "漢訳MA102全体の平行経。絵本は秋の収穫後として描きますが、以下のMN19は夏の最後の月、収穫物を運び込んだ後の場面です。季節の相違を同一化していません。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "mn19",
            "paragraphIndex": 7,
            "start": 259,
            "end": 460,
            "text": "比丘たちよ、それは、たとえば、また、〔四つの〕夏〔の月〕の最後の月となり、全ての作物が村の外れに運び込まれたとき、牛飼いが、牛たちを守っているようなものです。彼には、あるいは、木の根元に赴き、あるいは、野外に赴き、まさしく、気づきによって為すべきことが有ります。『これらの牛たちがいる』と。比丘たちよ、まさしく、このように、まさに、気づきによって為すべきことが有ります。『これらの法（性質）がある』と。",
            "sha256": "4a0dc85efea0fa874af0c243f363ddabef9c437d4d270d57a4ccf321dfcd5ea3"
          }
        ],
        "textSHA256": "4a0dc85efea0fa874af0c243f363ddabef9c437d4d270d57a4ccf321dfcd5ea3",
        "sourceFile": {
          "uid": "mn19",
          "path": "html_text/jpn/pli/sutta/mn/mn19.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/mn/mn19.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "sha256": "0db6bf0f07d0046109c3871f73a3a8410eb77cacc3483d6d26dc8fda48a11b00",
          "gitBlobSHA1": "bac19b0eb877e35dbf3e34fc317a3540a3a11327",
          "bytes": 29003,
          "source": "https://suttacentral.net/mn19/jpn/kansai",
          "file": "/workspace/artifacts/mindfulness-fruits-multilingual/canonical-ja/mn19.html",
          "result": "pass",
          "title": "19. 二種の思考の経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "copyright": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group, 2023",
          "footerVerbatimText": "© 関西パーリ語実習会 Kansai Pāli Language Practice Group, 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License. Prepared for SuttaCentral by volunteers.",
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
        "href": "https://suttacentral.net/mn10/jpn/kansai"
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
  "bookId": "mindfulness",
  "scenes": {
    "S13": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "artRevision": 3,
      "fullWideGuards": {
        "leftKitten": [
          17.4,
          26,
          17,
          45
        ],
        "foodCan": [
          34,
          60,
          9,
          15
        ],
        "rightKitten": [
          55,
          31,
          12,
          34
        ],
        "realBrakeLever": [
          64.6,
          47,
          10.7,
          16
        ],
        "brakeBase": [
          63,
          63,
          21,
          12.3
        ]
      }
    },
    "S14": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "artRevision": 1,
      "fullWideGuards": {
        "leftKitten": [
          17.5,
          36,
          16,
          37
        ],
        "stormCloud": [
          23,
          23.5,
          14,
          12
        ],
        "rightKitten": [
          55.5,
          35,
          12,
          33
        ],
        "realBrakeLever": [
          65,
          50,
          10,
          16
        ],
        "brakeBase": [
          63,
          65,
          21,
          11.5
        ]
      }
    },
    "S18": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "artRevision": 3,
      "fullWideGuards": {
        "leftCat": [
          15.4,
          40.5,
          9.5,
          32
        ],
        "leftMonkey": [
          27.4,
          35,
          14,
          26
        ],
        "rightCat": [
          55.8,
          43,
          7.4,
          30
        ],
        "rightMonkey": [
          67.8,
          36,
          13.3,
          29.7
        ],
        "heldAndReachedFruit": [
          73.5,
          31.5,
          9.7,
          24
        ]
      }
    },
    "S01": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "artRevision": 2,
      "deliverySHA256": "949a4e706f8a6751f5acaff0948b6d49fbfd6342bb753a623f932daf64a79985",
      "fullWideGuards": [
        {
          "id": "chart",
          "kind": "story",
          "box": [
            37.404,
            42.432,
            64.187,
            83.871
          ]
        },
        {
          "id": "sticky-smile",
          "kind": "prop",
          "box": [
            22.268,
            72.208,
            25.09,
            78.04
          ]
        }
      ]
    },
    "S02": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "artRevision": 2,
      "deliverySHA256": "a65c485f574d689b5beae2b65d23ae918f9bc497450d4a77d66a90c8a0c2ccdc",
      "fullWideGuards": [
        {
          "id": "father-face",
          "kind": "face",
          "box": [
            44.33,
            22.829,
            54.746,
            45.285
          ]
        },
        {
          "id": "child-left-face",
          "kind": "face",
          "box": [
            30.426,
            37.593,
            37.147,
            53.474
          ]
        },
        {
          "id": "child-right-face",
          "kind": "face",
          "box": [
            38.122,
            40.447,
            44.433,
            55.831
          ]
        },
        {
          "id": "child-calico-face",
          "kind": "face",
          "box": [
            32.17,
            50.868,
            38.84,
            61.663
          ]
        },
        {
          "id": "child-grey-face",
          "kind": "face",
          "box": [
            47.46,
            10.794,
            53.669,
            23.697
          ]
        },
        {
          "id": "thought-4-adults",
          "kind": "story",
          "box": [
            59.21,
            8.065,
            85.634,
            37.345
          ]
        },
        {
          "id": "handheld-remote",
          "kind": "prop",
          "box": [
            54.695,
            45.285,
            59.21,
            54.467
          ]
        },
        {
          "id": "zoom-6keys",
          "kind": "prop",
          "box": [
            72.293,
            63.151,
            80.041,
            84.367
          ]
        }
      ]
    },
    "S03": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "artRevision": 3,
      "deliverySHA256": "88549cc37d282a8732de5cc6de8c9205a3f4a5394775d3bea75170712781f20a",
      "fullWideGuards": [
        {
          "id": "father-face",
          "kind": "face",
          "box": [
            32.016,
            29.901,
            44.33,
            56.576
          ]
        },
        {
          "id": "father-hands",
          "kind": "paws",
          "box": [
            35.249,
            40.323,
            48.076,
            72.208
          ]
        },
        {
          "id": "older-children",
          "kind": "story",
          "box": [
            50.744,
            46.65,
            79.887,
            85.98
          ]
        },
        {
          "id": "memory-four-kittens",
          "kind": "story",
          "box": [
            22.678,
            13.151,
            36.429,
            25.931
          ]
        },
        {
          "id": "handheld-remote",
          "kind": "prop",
          "box": [
            36.224,
            60.794,
            41.765,
            72.705
          ]
        },
        {
          "id": "zoom-6keys",
          "kind": "prop",
          "box": [
            18.984,
            58.933,
            26.629,
            78.04
          ]
        }
      ]
    },
    "S04": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "artRevision": 1,
      "deliverySHA256": "0a4279caa667241bd96ff0df37ae36dcf9e7ec08ed793588e1cbd90b6228fb34",
      "fullWideGuards": [
        {
          "id": "family-face-1",
          "kind": "face",
          "box": [
            30.99,
            36.973,
            37.66,
            50.496
          ]
        },
        {
          "id": "family-face-2",
          "kind": "face",
          "box": [
            38.276,
            25.434,
            47.101,
            45.285
          ]
        },
        {
          "id": "family-face-3",
          "kind": "face",
          "box": [
            49.051,
            26.055,
            57.106,
            46.278
          ]
        },
        {
          "id": "family-face-4",
          "kind": "face",
          "box": [
            59.928,
            35.732,
            67.727,
            51.365
          ]
        },
        {
          "id": "family-face-5",
          "kind": "face",
          "box": [
            35.249,
            50.868,
            43.971,
            66.129
          ]
        },
        {
          "id": "family-face-6",
          "kind": "face",
          "box": [
            55.977,
            49.876,
            63.776,
            66.129
          ]
        },
        {
          "id": "table-paws-food",
          "kind": "story",
          "box": [
            31.452,
            49.504,
            65.623,
            76.923
          ]
        }
      ]
    },
    "S05": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "artRevision": 1,
      "deliverySHA256": "b862f1e0b27b7ffe40d57c03ec6b86b15f1d5df6bc74d95645b3b15859687397",
      "fullWideGuards": [
        {
          "id": "family-face-1",
          "kind": "face",
          "box": [
            30.99,
            36.973,
            37.66,
            50.496
          ]
        },
        {
          "id": "family-face-2",
          "kind": "face",
          "box": [
            38.276,
            25.434,
            47.101,
            45.285
          ]
        },
        {
          "id": "family-face-3",
          "kind": "face",
          "box": [
            49.051,
            26.055,
            57.106,
            46.278
          ]
        },
        {
          "id": "family-face-4",
          "kind": "face",
          "box": [
            59.928,
            35.732,
            67.727,
            51.365
          ]
        },
        {
          "id": "family-face-5",
          "kind": "face",
          "box": [
            35.249,
            50.868,
            43.971,
            66.129
          ]
        },
        {
          "id": "family-face-6",
          "kind": "face",
          "box": [
            55.977,
            49.876,
            63.776,
            66.129
          ]
        },
        {
          "id": "table-paws-food",
          "kind": "story",
          "box": [
            31.452,
            49.504,
            65.623,
            76.923
          ]
        }
      ]
    },
    "S06": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "artRevision": 2,
      "deliverySHA256": "2df68add0fe73a8560ca9c52439e03e804101b4a4fb0f40500136ba3734c2c0f",
      "fullWideGuards": [
        {
          "id": "posture-art-1",
          "kind": "story",
          "box": [
            12.16,
            33.623,
            26.167,
            67.742
          ]
        },
        {
          "id": "posture-art-2",
          "kind": "story",
          "box": [
            27.604,
            33.623,
            41.508,
            67.742
          ]
        },
        {
          "id": "posture-art-3",
          "kind": "story",
          "box": [
            42.842,
            33.623,
            56.85,
            67.742
          ]
        },
        {
          "id": "posture-art-4",
          "kind": "story",
          "box": [
            58.389,
            33.623,
            72.293,
            67.742
          ]
        },
        {
          "id": "posture-art-5",
          "kind": "story",
          "box": [
            73.833,
            33.623,
            87.429,
            67.742
          ]
        }
      ]
    },
    "S07": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "artRevision": 2,
      "deliverySHA256": "7bd49d6b25063a790f13b7665f51b007f7481785fc983a72e988f84abd58d77b",
      "fullWideGuards": [
        {
          "id": "inhaling-kitten",
          "kind": "story",
          "box": [
            24.423,
            32.754,
            42.791,
            81.141
          ]
        },
        {
          "id": "exhaling-kitten",
          "kind": "story",
          "box": [
            59.979,
            32.878,
            78.348,
            80.769
          ]
        }
      ]
    },
    "S08": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "artRevision": 2,
      "deliverySHA256": "3f6987a1bf0a39dd2af478882fd26fdc21580771801865a178f7ef501e9f9ac1",
      "fullWideGuards": [
        {
          "id": "main-kitten",
          "kind": "story",
          "box": [
            42.022,
            46.65,
            56.696,
            83.871
          ]
        },
        {
          "id": "mirror-reflection-tl",
          "kind": "face",
          "box": [
            64.597,
            50.744,
            67.778,
            60.05
          ]
        },
        {
          "id": "mirror-reflection-tr",
          "kind": "face",
          "box": [
            71.832,
            45.285,
            75.731,
            54.467
          ]
        },
        {
          "id": "mirror-reflection-bl",
          "kind": "face",
          "box": [
            64.956,
            61.042,
            68.805,
            69.727
          ]
        },
        {
          "id": "mirror-reflection-br",
          "kind": "face",
          "box": [
            72.14,
            59.801,
            76.09,
            69.603
          ]
        }
      ]
    },
    "S09": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "artRevision": 1,
      "deliverySHA256": "96982d50d7445252d2f74d7bc7f4ef0a64c9b3f9342379f2da6a9a36edf5227f",
      "fullWideGuards": [
        {
          "id": "real-kitten",
          "kind": "story",
          "box": [
            25.244,
            25.682,
            47.255,
            89.082
          ]
        },
        {
          "id": "real-eyes",
          "kind": "face",
          "box": [
            35.659,
            43.052,
            44.792,
            55.707
          ]
        },
        {
          "id": "real-paws",
          "kind": "paws",
          "box": [
            33.864,
            78.412,
            47.05,
            88.71
          ]
        },
        {
          "id": "idealized-white-reflection",
          "kind": "story",
          "box": [
            57.26,
            34.119,
            71.473,
            82.382
          ]
        }
      ]
    },
    "S10": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "artRevision": 3,
      "deliverySHA256": "e689e467825edcb98375a3870c219dd1ae69bd6c7304411338e1775c41bc1d98",
      "fullWideGuards": [
        {
          "id": "real-kitten",
          "kind": "story",
          "box": [
            25.244,
            25.682,
            47.255,
            89.082
          ]
        },
        {
          "id": "real-eyes",
          "kind": "face",
          "box": [
            35.659,
            43.052,
            44.792,
            55.707
          ]
        },
        {
          "id": "real-paws",
          "kind": "paws",
          "box": [
            33.864,
            78.412,
            47.05,
            88.71
          ]
        },
        {
          "id": "bone-kitten-head",
          "kind": "face",
          "box": [
            58.15,
            24.85,
            70.55,
            49.7
          ]
        },
        {
          "id": "bone-kitten-body",
          "kind": "story",
          "box": [
            56.1,
            46.8,
            72.6,
            79.4
          ]
        },
        {
          "id": "bone-kitten-tail",
          "kind": "story",
          "box": [
            68.0,
            66.8,
            72.9,
            77.9
          ]
        }
      ],
      "wideImage": "images/wide/S10-wide-v2.webp",
      "userAuthorizedLabelOverlay": "Only the existing four mirror teaching labels may overlay the plump reflected torso. Keep face/eyes, outer kitten, controls and all other content clear."
    },
    "S11": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "artRevision": 2,
      "deliverySHA256": "478b309072d72b7e19d9bc0869b6087598146dca0f29fa04296ffd28c4ab3660",
      "fullWideGuards": [
        {
          "id": "apple-stage-art-1",
          "kind": "story",
          "box": [
            13.538,
            30.521,
            35.846,
            51.737
          ]
        },
        {
          "id": "apple-stage-art-2",
          "kind": "story",
          "box": [
            38.974,
            30.521,
            61.385,
            51.737
          ]
        },
        {
          "id": "apple-stage-art-3",
          "kind": "story",
          "box": [
            64.359,
            30.521,
            86.205,
            51.737
          ]
        },
        {
          "id": "apple-stage-art-4",
          "kind": "story",
          "box": [
            13.538,
            70.099,
            35.846,
            90.943
          ]
        },
        {
          "id": "apple-stage-art-5",
          "kind": "story",
          "box": [
            38.974,
            70.099,
            61.385,
            90.943
          ]
        },
        {
          "id": "apple-stage-art-6",
          "kind": "story",
          "box": [
            64.359,
            70.099,
            86.205,
            90.943
          ]
        }
      ]
    },
    "S12": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "artRevision": 4,
      "deliverySHA256": "d25f1028f64779987a4101554fabc43be4234527b060da5b401de21427573649",
      "fullWideGuards": [
        {
          "id": "left-cat",
          "kind": "story",
          "box": [
            14.623,
            46.03,
            28.322,
            92.06
          ]
        },
        {
          "id": "pleasure-bubble",
          "kind": "story",
          "box": [
            19.908,
            35.484,
            36.685,
            76.551
          ]
        },
        {
          "id": "middle-cat",
          "kind": "story",
          "box": [
            40.328,
            50.868,
            54.592,
            92.68
          ]
        },
        {
          "id": "middle-cloud",
          "kind": "prop",
          "box": [
            43.509,
            34.119,
            57.671,
            49.504
          ]
        },
        {
          "id": "right-cat",
          "kind": "story",
          "box": [
            70.036,
            57.072,
            84.659,
            91.687
          ]
        },
        {
          "id": "right-cloud",
          "kind": "prop",
          "box": [
            67.83,
            40.199,
            84.607,
            54.715
          ]
        }
      ]
    },
    "S15": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "artRevision": 6,
      "fullWideGuards": {
        "teacherFace": [
          24.2,
          34.3,
          13.3,
          25.2
        ],
        "stampPressingPaw": [
          34.3,
          55.2,
          3.2,
          5.8
        ],
        "inkJarBody": [
          19.4,
          58.2,
          6.3,
          14.2
        ],
        "stampBody": [
          31.8,
          59.7,
          7.5,
          13.3
        ],
        "illCat": [
          42,
          33.8,
          9.7,
          12.3
        ],
        "cryingCat": [
          42.2,
          54.5,
          9.3,
          12.3
        ],
        "sensePleasureCat": [
          54.4,
          33.3,
          9.2,
          12.3
        ],
        "meditationCat": [
          54.5,
          54.8,
          8.7,
          12.2
        ],
        "clutchingDollCat": [
          66.9,
          33.4,
          8.2,
          12.5
        ],
        "releasedCat": [
          66.6,
          54.6,
          9.3,
          12.5
        ]
      }
    },
    "S16": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "artRevision": 2,
      "fullWideGuards": {
        "mainCatFace": [
          38.5,
          9.5,
          20,
          49
        ],
        "leftMirror": [
          15.7,
          13.3,
          23.6,
          68.2
        ],
        "rightMirror": [
          57.9,
          13.3,
          24,
          68.2
        ],
        "leftReflectionCalmHeartCat": [
          23.6,
          35,
          8.3,
          26.8
        ],
        "purpleBodilyPainFace": [
          19.4,
          34,
          3.8,
          9.6
        ],
        "blueWorryFace": [
          19.2,
          49,
          3.8,
          9.5
        ],
        "yellowHappyFace": [
          32.2,
          34.4,
          3.3,
          9
        ],
        "pinkJoyFace": [
          32.6,
          47.5,
          3.8,
          10
        ]
      }
    },
    "S17": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "artRevision": 5,
      "fullWideGuards": {
        "kitten": [
          38,
          29.7,
          14.8,
          44.8
        ],
        "binocularGrip": [
          47,
          42.7,
          5.8,
          8.8
        ],
        "sun": [
          18.3,
          21.9,
          4.4,
          10.9
        ],
        "rainbow": [
          51.7,
          39.4,
          9.1,
          10.6
        ],
        "lightning": [
          84.8,
          18,
          8.3,
          25
        ],
        "notebookPaper": [
          59.8,
          53.3,
          6.3,
          11
        ],
        "trayBody": [
          25,
          62.5,
          9,
          13.5
        ]
      }
    },
    "S19": {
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
      }
    },
    "S20": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "artRevision": 2,
      "fullWideGuards": {
        "kittenAndStaff": [
          39.7,
          30.4,
          16.6,
          43.6
        ],
        "crystal": [
          53,
          30.4,
          2.8,
          7
        ],
        "pinkDesire": [
          15.5,
          22,
          13.2,
          25.8
        ],
        "orangeAnger": [
          17.7,
          48,
          13.1,
          29.7
        ],
        "sleepySloth": [
          74.1,
          16,
          9.2,
          20.5
        ],
        "purpleButterfly": [
          66,
          34.2,
          11.4,
          24.5
        ],
        "blueDoubt": [
          71.3,
          52,
          14.2,
          25.8
        ]
      }
    },
    "S21": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "artRevision": 1,
      "fullWideGuards": {
        "leftCat": [
          15.4,
          40.5,
          9.5,
          32
        ],
        "leftMonkey": [
          27.4,
          35,
          14,
          26
        ],
        "rightCat": [
          55.8,
          43,
          7.4,
          30
        ],
        "rightMonkey": [
          67.2,
          33.7,
          14.9,
          29
        ],
        "lotus": [
          64,
          55.8,
          22,
          18.3
        ]
      }
    },
    "S22": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "artRevision": 1,
      "fullWideGuards": {
        "headInteriorStarfield": [
          45.3,
          30.8,
          19.8,
          42.8
        ],
        "faceMask": [
          31.1,
          36,
          22.9,
          42.2
        ],
        "holdingPaw": [
          43,
          64,
          7.4,
          14.7
        ]
      }
    },
    "S23": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "artRevision": 3,
      "fullWideGuards": {
        "kittenFarmer": [
          55.8,
          23.4,
          16.8,
          40.6
        ],
        "staff": [
          67.5,
          30.4,
          2.8,
          34
        ],
        "chargingBuffalo": [
          24.4,
          27.6,
          22.8,
          33.8
        ],
        "wheatThoughtCloud": [
          43,
          12.3,
          9.2,
          17.3
        ]
      }
    },
    "S24": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "artRevision": 5,
      "fullWideGuards": {
        "recliningKitten": [
          17.5,
          30.8,
          22.1,
          44
        ],
        "separateStaff": [
          13.7,
          41,
          6.6,
          35.3
        ],
        "restingBuffalo": [
          49.8,
          49.8,
          22,
          22.5
        ]
      }
    }
  },
  "inscriptions": [
    {
      "id": "S13-inscription-1",
      "scene": "S13",
      "labelKey": "樂受生起",
      "left": 23.29738,
      "top": 19.6,
      "width": 32.68885,
      "size": 3.0,
      "sizes": {
        "zh-Hant": 3.0,
        "zh-Hans": 3.0,
        "en": 2.2,
        "ja": 2.2
      },
      "kind": "paper",
      "anchor": "Physical original-story paper or brake plaque; only the actual blank inner surface is used",
      "fullWidePaperBox": [
        18,
        16.4,
        24.3,
        6.4
      ],
      "safeBox": {
        "left": 6.95296,
        "right": 39.64181,
        "top": 16.4,
        "bottom": 22.799999999999997
      },
      "languages": {}
    },
    {
      "id": "S13-inscription-2",
      "scene": "S13",
      "labelKey": "便知樂受生起",
      "left": 70.44734,
      "top": 19.6,
      "width": 27.44249,
      "size": 3.0,
      "sizes": {
        "zh-Hant": 3.0,
        "zh-Hans": 3.0,
        "en": 1.7,
        "ja": 2.2
      },
      "kind": "paper",
      "anchor": "Physical original-story paper or brake plaque; only the actual blank inner surface is used",
      "fullWidePaperBox": [
        55,
        16.4,
        20.4,
        6.4
      ],
      "safeBox": {
        "left": 56.7261,
        "right": 84.16859,
        "top": 16.4,
        "bottom": 22.799999999999997
      },
      "languages": {}
    },
    {
      "id": "S13-inscription-3",
      "scene": "S13",
      "labelKey": "時間暫停",
      "left": 90.76017,
      "top": 36.0,
      "width": 11.0308,
      "size": 2.3,
      "sizes": {
        "zh-Hant": 2.3,
        "zh-Hans": 2.3,
        "en": 1.65,
        "ja": 2.1
      },
      "kind": "paper",
      "anchor": "Physical original-story paper or brake plaque; only the actual blank inner surface is used",
      "fullWidePaperBox": [
        76.2,
        31.5,
        8.2,
        9
      ],
      "safeBox": {
        "left": 85.24476,
        "right": 96.27557,
        "top": 31.5,
        "bottom": 40.5
      },
      "languages": {}
    },
    {
      "id": "S13-inscription-4",
      "scene": "S13",
      "labelKey": "便知",
      "left": 80.94006,
      "top": 68.35,
      "width": 16.68073,
      "size": 3.3,
      "sizes": {
        "zh-Hant": 3.3,
        "zh-Hans": 3.3,
        "en": 2.7,
        "ja": 2.8
      },
      "kind": "paper",
      "anchor": "Physical original-story paper or brake plaque; only the actual blank inner surface is used",
      "fullWidePaperBox": [
        66.8,
        65,
        12.4,
        6.7
      ],
      "safeBox": {
        "left": 72.5997,
        "right": 89.28042,
        "top": 65,
        "bottom": 71.7
      },
      "languages": {
        "ja": {
          "top": 68.72999999999999,
          "rubyOffset": ".1em"
        }
      }
    },
    {
      "id": "S14-inscription-1",
      "scene": "S14",
      "labelKey": "苦受生起",
      "left": 22.98137,
      "top": 19.6,
      "width": 33.0757,
      "size": 3.0,
      "sizes": {
        "zh-Hant": 3.0,
        "zh-Hans": 3.0,
        "en": 2.2,
        "ja": 2.2
      },
      "kind": "paper",
      "anchor": "Physical original-story paper or brake plaque; only the actual blank inner surface is used",
      "fullWidePaperBox": [
        18,
        16.4,
        24.3,
        6.4
      ],
      "safeBox": {
        "left": 6.44352,
        "right": 39.51922,
        "top": 16.4,
        "bottom": 22.799999999999997
      },
      "languages": {}
    },
    {
      "id": "S14-inscription-2",
      "scene": "S14",
      "labelKey": "便知苦受生起",
      "left": 70.68933,
      "top": 19.6,
      "width": 27.76725,
      "size": 3.0,
      "sizes": {
        "zh-Hant": 3.0,
        "zh-Hans": 3.0,
        "en": 1.7,
        "ja": 2.2
      },
      "kind": "paper",
      "anchor": "Physical original-story paper or brake plaque; only the actual blank inner surface is used",
      "fullWidePaperBox": [
        55,
        16.4,
        20.4,
        6.4
      ],
      "safeBox": {
        "left": 56.8057,
        "right": 84.57295,
        "top": 16.4,
        "bottom": 22.799999999999997
      },
      "languages": {}
    },
    {
      "id": "S14-inscription-3",
      "scene": "S14",
      "labelKey": "時間暫停",
      "left": 91.24254,
      "top": 36.0,
      "width": 11.16135,
      "size": 2.3,
      "sizes": {
        "zh-Hant": 2.3,
        "zh-Hans": 2.3,
        "en": 1.65,
        "ja": 2.1
      },
      "kind": "paper",
      "anchor": "Physical original-story paper or brake plaque; only the actual blank inner surface is used",
      "fullWidePaperBox": [
        76.2,
        31.5,
        8.2,
        9
      ],
      "safeBox": {
        "left": 85.66187,
        "right": 96.82321,
        "top": 31.5,
        "bottom": 40.5
      },
      "languages": {}
    },
    {
      "id": "S14-inscription-4",
      "scene": "S14",
      "labelKey": "便知",
      "left": 81.78262,
      "top": 70.7,
      "width": 17.01425,
      "size": 3.3,
      "sizes": {
        "zh-Hant": 3.3,
        "zh-Hans": 3.3,
        "en": 2.7,
        "ja": 2.8
      },
      "kind": "paper",
      "anchor": "Physical original-story paper or brake plaque; only the actual blank inner surface is used",
      "fullWidePaperBox": [
        67.1,
        67.3,
        12.5,
        6.8
      ],
      "safeBox": {
        "left": 73.27549,
        "right": 90.28974,
        "top": 67.3,
        "bottom": 74.1
      },
      "languages": {
        "ja": {
          "top": 71.08,
          "rubyOffset": ".1em"
        }
      }
    },
    {
      "id": "S18-inscription-1",
      "scene": "S18",
      "labelKey": "怒氣升起",
      "left": 23.79806,
      "top": 22.2,
      "width": 23.81995,
      "size": 2.2,
      "sizes": {
        "zh-Hant": 2.2,
        "zh-Hans": 2.2,
        "en": 1.8,
        "ja": 1.8
      },
      "kind": "paper",
      "anchor": "Physical original-story paper or brake plaque; only the actual blank inner surface is used",
      "fullWidePaperBox": [
        22,
        19.9,
        17.5,
        9.9
      ],
      "safeBox": {
        "left": 11.88808,
        "right": 35.70803,
        "top": 19.9,
        "bottom": 29.8
      },
      "languages": {
        "en": {
          "top": 21.7
        },
        "ja": {
          "top": 23.05,
          "rubyOffset": ".1em"
        }
      }
    },
    {
      "id": "S18-inscription-2",
      "scene": "S18",
      "labelKey": "抓住刺藤，心生煩惱",
      "left": 23.79806,
      "top": 27.15,
      "width": 23.81995,
      "size": 1.9,
      "sizes": {
        "zh-Hant": 1.9,
        "zh-Hans": 1.9,
        "en": 1.5,
        "ja": 1.3
      },
      "kind": "paper",
      "anchor": "Physical original-story paper or brake plaque; only the actual blank inner surface is used",
      "fullWidePaperBox": [
        22,
        19.9,
        17.5,
        9.9
      ],
      "safeBox": {
        "left": 11.88808,
        "right": 35.70803,
        "top": 19.9,
        "bottom": 29.8
      },
      "languages": {
        "ja": {
          "top": 27.85
        }
      }
    },
    {
      "id": "S18-inscription-3",
      "scene": "S18",
      "labelKey": "喜悅生起",
      "left": 77.01863,
      "top": 22.2,
      "width": 24.09218,
      "size": 2.2,
      "sizes": {
        "zh-Hant": 2.2,
        "zh-Hans": 2.2,
        "en": 1.8,
        "ja": 1.8
      },
      "kind": "paper",
      "anchor": "Physical original-story paper or brake plaque; only the actual blank inner surface is used",
      "fullWidePaperBox": [
        61,
        19.9,
        17.7,
        9.9
      ],
      "safeBox": {
        "left": 64.97254,
        "right": 89.06472,
        "top": 19.9,
        "bottom": 29.8
      },
      "languages": {
        "en": {
          "top": 21.7
        },
        "ja": {
          "top": 23.05,
          "rubyOffset": ".1em"
        }
      }
    },
    {
      "id": "S18-inscription-4",
      "scene": "S18",
      "labelKey": "抓到水果，心生歡喜",
      "left": 77.01863,
      "top": 27.15,
      "width": 24.09218,
      "size": 1.9,
      "sizes": {
        "zh-Hant": 1.9,
        "zh-Hans": 1.9,
        "en": 1.5,
        "ja": 1.3
      },
      "kind": "paper",
      "anchor": "Physical original-story paper or brake plaque; only the actual blank inner surface is used",
      "fullWidePaperBox": [
        61,
        19.9,
        17.7,
        9.9
      ],
      "safeBox": {
        "left": 64.97254,
        "right": 89.06472,
        "top": 19.9,
        "bottom": 29.8
      },
      "languages": {
        "ja": {
          "top": 27.85
        }
      }
    },
    {
      "id": "S01-paper-title",
      "scene": "S01",
      "labelKey": "A Wandering Mind Is an Unhappy Mind",
      "left": 38.44188,
      "top": 20.782,
      "width": 43.29922,
      "size": 3.0,
      "sizes": {
        "zh-Hant": 3.0,
        "zh-Hans": 3.0,
        "en": 3.0,
        "ja": 2.2
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        25.603,
        15.261,
        31.811,
        11.042000000000002
      ],
      "safeBox": {
        "left": 16.79227,
        "right": 60.09149,
        "top": 15.261,
        "bottom": 26.303
      },
      "languages": {
        "zh-Hant": {
          "top": 20.282
        },
        "zh-Hans": {
          "top": 20.282
        },
        "en": {
          "top": 20.282
        }
      },
      "text": {
        "zh-Hant": {
          "text": "A Wandering Mind Is an Unhappy Mind",
          "html": "<span style=\"display:block;line-height:.95\">A Wandering Mind Is an Unhappy Mind</span>"
        },
        "zh-Hans": {
          "text": "A Wandering Mind Is an Unhappy Mind",
          "html": "<span style=\"display:block;line-height:.95\">A Wandering Mind Is an Unhappy Mind</span>"
        },
        "en": {
          "text": "A Wandering Mind Is an Unhappy Mind",
          "html": "<span style=\"display:block;line-height:.95\">A Wandering Mind Is an Unhappy Mind</span>"
        }
      }
    },
    {
      "id": "S01-paper-authors",
      "scene": "S01",
      "labelKey": "Matthew A. Killingsworth* and Daniel T. Gilbert",
      "left": 38.79101,
      "top": 32.072,
      "width": 43.99749,
      "size": 1.5,
      "sizes": {
        "zh-Hant": 1.5,
        "zh-Hans": 1.5,
        "en": 1.5,
        "ja": 1.5
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        25.603,
        29.156,
        32.324,
        5.832000000000001
      ],
      "safeBox": {
        "left": 16.79227,
        "right": 60.78976,
        "top": 29.156,
        "bottom": 34.988
      },
      "languages": {}
    },
    {
      "id": "S01-sticky-note",
      "scene": "S01",
      "labelKey": "專注當下\n才會快樂",
      "left": 12.49719,
      "top": 62.841,
      "width": 12.77974,
      "size": 2.2,
      "sizes": {
        "zh-Hant": 2.2,
        "zh-Hans": 2.2,
        "en": 1.35,
        "ja": 1.6
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        17.753,
        55.211,
        9.389,
        15.260000000000005
      ],
      "safeBox": {
        "left": 6.10732,
        "right": 18.88706,
        "top": 55.211,
        "bottom": 70.471
      },
      "rot": -10,
      "languages": {}
    },
    {
      "id": "S02-fast-forward",
      "scene": "S02",
      "labelKey": "快轉",
      "left": 85.98942,
      "top": 89.268,
      "width": 15.98752,
      "size": 3.0,
      "sizes": {
        "zh-Hant": 3.0,
        "zh-Hans": 3.0,
        "en": 2.0,
        "ja": 2.4
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        70.395,
        85.36,
        11.647000000000006,
        7.8160000000000025
      ],
      "safeBox": {
        "left": 77.99566,
        "right": 93.98318,
        "top": 85.36,
        "bottom": 93.176
      },
      "languages": {
        "en": {
          "left": 85.18942
        }
      }
    },
    {
      "id": "S03-left-station-board",
      "scene": "S03",
      "labelKey": "離別",
      "left": 10.92576,
      "top": 36.725,
      "width": 11.0334,
      "size": 2.7,
      "sizes": {
        "zh-Hant": 2.7,
        "zh-Hans": 2.7,
        "en": 1.6,
        "ja": 2.2
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        17.24,
        33.127,
        8.106000000000002,
        7.195999999999998
      ],
      "safeBox": {
        "left": 5.40906,
        "right": 16.44246,
        "top": 33.127,
        "bottom": 40.323
      },
      "languages": {
        "zh-Hant": {
          "portrait": {
            "top": 37.725
          }
        },
        "zh-Hans": {
          "portrait": {
            "top": 37.725
          }
        },
        "ja": {
          "portrait": {
            "top": 37.725
          }
        }
      }
    },
    {
      "id": "S03-right-station-board",
      "scene": "S03",
      "labelKey": "離別",
      "left": 91.23914,
      "top": 36.2285,
      "width": 8.38054,
      "size": 2.7,
      "sizes": {
        "zh-Hant": 2.7,
        "zh-Hans": 2.7,
        "en": 1.6,
        "ja": 2.2
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        77.219,
        32.258,
        6.157000000000011,
        7.940999999999995
      ],
      "safeBox": {
        "left": 87.04887,
        "right": 95.42941,
        "top": 32.258,
        "bottom": 40.199
      },
      "languages": {}
    },
    {
      "id": "S03-rewind",
      "scene": "S03",
      "labelKey": "倒退",
      "left": 12.95113,
      "top": 82.9405,
      "width": 16.20301,
      "size": 3.0,
      "sizes": {
        "zh-Hant": 3.0,
        "zh-Hans": 3.0,
        "en": 2.0,
        "ja": 2.4
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        16.829,
        79.156,
        11.904,
        7.568999999999988
      ],
      "safeBox": {
        "left": 4.84963,
        "right": 21.05264,
        "top": 79.156,
        "bottom": 86.725
      },
      "languages": {
        "zh-Hant": {
          "left": 15.551129999999999,
          "shortLandscape": {
            "left": 16.55113
          }
        },
        "zh-Hans": {
          "left": 15.551129999999999,
          "shortLandscape": {
            "left": 16.55113
          }
        },
        "en": {
          "top": 81.9405
        },
        "ja": {
          "top": 81.5905
        }
      }
    },
    {
      "id": "S06-posture-heading-1",
      "scene": "S06",
      "labelKey": "專心走路",
      "left": 8.37471,
      "top": 24.1315,
      "width": 18.90764,
      "size": 2.0,
      "sizes": {
        "zh-Hant": 2.0,
        "zh-Hans": 2.0,
        "en": 1.6,
        "ja": 1.6
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        12.16,
        19.603,
        14.007000000000001,
        9.056999999999999
      ],
      "safeBox": {
        "left": -1.07911,
        "right": 17.82853,
        "top": 19.603,
        "bottom": 28.66
      },
      "languages": {}
    },
    {
      "id": "S06-posture-word-1",
      "scene": "S06",
      "labelKey": "行",
      "left": 8.37538,
      "top": 72.022,
      "width": 12.81297,
      "size": 3.4,
      "sizes": {
        "zh-Hant": 3.4,
        "zh-Hans": 3.4,
        "en": 2.0,
        "ja": 2.4
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        14.418,
        68.486,
        9.492,
        7.072000000000003
      ],
      "safeBox": {
        "left": 1.9689,
        "right": 14.78187,
        "top": 68.486,
        "bottom": 75.558
      },
      "languages": {}
    },
    {
      "id": "S06-posture-heading-2",
      "scene": "S06",
      "labelKey": "靜靜站立",
      "left": 29.1526,
      "top": 24.1315,
      "width": 18.7686,
      "size": 2.0,
      "sizes": {
        "zh-Hant": 2.0,
        "zh-Hans": 2.0,
        "en": 1.6,
        "ja": 1.6
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        27.604,
        19.603,
        13.904000000000003,
        9.056999999999999
      ],
      "safeBox": {
        "left": 19.76829,
        "right": 38.5369,
        "top": 19.603,
        "bottom": 28.66
      },
      "languages": {}
    },
    {
      "id": "S06-posture-word-2",
      "scene": "S06",
      "labelKey": "住",
      "left": 29.1526,
      "top": 72.022,
      "width": 12.67529,
      "size": 3.4,
      "sizes": {
        "zh-Hant": 3.4,
        "zh-Hans": 3.4,
        "en": 2.0,
        "ja": 2.4
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        29.861,
        68.486,
        9.389999999999997,
        7.072000000000003
      ],
      "safeBox": {
        "left": 22.81495,
        "right": 35.49024,
        "top": 68.486,
        "bottom": 75.558
      },
      "languages": {}
    },
    {
      "id": "S06-posture-heading-3",
      "scene": "S06",
      "labelKey": "端正坐著",
      "left": 49.79212,
      "top": 24.1315,
      "width": 18.90899,
      "size": 2.0,
      "sizes": {
        "zh-Hant": 2.0,
        "zh-Hans": 2.0,
        "en": 1.6,
        "ja": 1.6
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        42.842,
        19.603,
        14.008000000000003,
        9.056999999999999
      ],
      "safeBox": {
        "left": 40.33762,
        "right": 59.24661,
        "top": 19.603,
        "bottom": 28.66
      },
      "languages": {}
    },
    {
      "id": "S06-posture-word-3",
      "scene": "S06",
      "labelKey": "坐",
      "left": 49.79212,
      "top": 72.022,
      "width": 12.81297,
      "size": 3.4,
      "sizes": {
        "zh-Hant": 3.4,
        "zh-Hans": 3.4,
        "en": 2.0,
        "ja": 2.4
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        45.1,
        68.486,
        9.491999999999997,
        7.072000000000003
      ],
      "safeBox": {
        "left": 43.38563,
        "right": 56.19861,
        "top": 68.486,
        "bottom": 75.558
      },
      "languages": {}
    },
    {
      "id": "S06-posture-heading-4",
      "scene": "S06",
      "labelKey": "閉眼入睡",
      "left": 70.70837,
      "top": 24.1315,
      "width": 18.7686,
      "size": 2.0,
      "sizes": {
        "zh-Hant": 2.0,
        "zh-Hans": 2.0,
        "en": 1.6,
        "ja": 1.6
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        58.389,
        19.603,
        13.904000000000003,
        9.056999999999999
      ],
      "safeBox": {
        "left": 61.32407,
        "right": 80.09267,
        "top": 19.603,
        "bottom": 28.66
      },
      "languages": {}
    },
    {
      "id": "S06-posture-word-4",
      "scene": "S06",
      "labelKey": "臥",
      "left": 70.70837,
      "top": 72.022,
      "width": 12.67529,
      "size": 3.4,
      "sizes": {
        "zh-Hant": 3.4,
        "zh-Hans": 3.4,
        "en": 2.0,
        "ja": 2.4
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        60.646,
        68.486,
        9.39,
        7.072000000000003
      ],
      "safeBox": {
        "left": 64.37072,
        "right": 77.04601,
        "top": 68.486,
        "bottom": 75.558
      },
      "languages": {}
    },
    {
      "id": "S06-posture-heading-5",
      "scene": "S06",
      "labelKey": "早晨睜開眼睛",
      "left": 91.34789,
      "top": 24.1315,
      "width": 18.35284,
      "size": 2.0,
      "sizes": {
        "zh-Hant": 2.0,
        "zh-Hans": 2.0,
        "en": 1.6,
        "ja": 1.6
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        73.833,
        19.603,
        13.596000000000004,
        9.056999999999999
      ],
      "safeBox": {
        "left": 82.17147,
        "right": 100.52431,
        "top": 19.603,
        "bottom": 28.66
      },
      "languages": {}
    },
    {
      "id": "S06-posture-word-5",
      "scene": "S06",
      "labelKey": "寤",
      "left": 91.34789,
      "top": 72.022,
      "width": 12.25953,
      "size": 3.4,
      "sizes": {
        "zh-Hant": 3.4,
        "zh-Hans": 3.4,
        "en": 2.0,
        "ja": 2.4
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        76.09,
        68.486,
        9.081999999999994,
        7.072000000000003
      ],
      "safeBox": {
        "left": 85.21813,
        "right": 97.47766,
        "top": 68.486,
        "bottom": 75.558
      },
      "languages": {}
    },
    {
      "id": "S07-inhale",
      "scene": "S07",
      "labelKey": "吸氣",
      "left": 31.99205,
      "top": 23.573,
      "width": 26.94207,
      "size": 3.5,
      "sizes": {
        "zh-Hant": 3.5,
        "zh-Hans": 3.5,
        "en": 2.7,
        "ja": 2.8
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        26.68,
        17.99,
        19.959000000000003,
        11.166
      ],
      "safeBox": {
        "left": 18.52101,
        "right": 45.46308,
        "top": 17.99,
        "bottom": 29.156
      },
      "languages": {}
    },
    {
      "id": "S07-exhale",
      "scene": "S07",
      "labelKey": "呼氣",
      "left": 68.04237,
      "top": 23.573,
      "width": 26.87323,
      "size": 3.5,
      "sizes": {
        "zh-Hant": 3.5,
        "zh-Hans": 3.5,
        "en": 2.7,
        "ja": 2.8
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        53.412,
        17.99,
        19.907999999999994,
        11.166
      ],
      "safeBox": {
        "left": 54.60576,
        "right": 81.47899,
        "top": 17.99,
        "bottom": 29.156
      },
      "languages": {}
    },
    {
      "id": "S08-impermanent-is-permanent",
      "scene": "S08",
      "labelKey": "常",
      "left": 29.32837,
      "top": 26.799,
      "width": 5.6569,
      "size": 4.0,
      "sizes": {
        "zh-Hant": 4.0,
        "zh-Hans": 4.0,
        "en": 1.1,
        "ja": 3.5
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        32.735,
        21.216,
        4.155999999999999,
        11.165999999999997
      ],
      "safeBox": {
        "left": 26.49992,
        "right": 32.15682,
        "top": 21.216,
        "bottom": 32.382
      },
      "languages": {
        "en": {
          "letterSpacing": "-.03em"
        }
      }
    },
    {
      "id": "S08-suffering-is-pleasure",
      "scene": "S08",
      "labelKey": "樂",
      "left": 69.41462,
      "top": 24.5655,
      "width": 8.17092,
      "size": 4.0,
      "sizes": {
        "zh-Hant": 4.0,
        "zh-Hans": 4.0,
        "en": 1.4,
        "ja": 3.5
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        61.262,
        18.61,
        6.003,
        11.911000000000001
      ],
      "safeBox": {
        "left": 65.32916,
        "right": 73.50008,
        "top": 18.61,
        "bottom": 30.521
      },
      "languages": {}
    },
    {
      "id": "S08-impure-is-pure",
      "scene": "S08",
      "labelKey": "淨",
      "left": 21.99523,
      "top": 57.9405,
      "width": 8.17092,
      "size": 4.0,
      "sizes": {
        "zh-Hant": 4.0,
        "zh-Hans": 4.0,
        "en": 1.8,
        "ja": 3.5
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        26.424,
        51.365,
        6.003,
        13.151000000000003
      ],
      "safeBox": {
        "left": 17.90977,
        "right": 26.08069,
        "top": 51.365,
        "bottom": 64.516
      },
      "languages": {}
    },
    {
      "id": "S08-nonself-is-self",
      "scene": "S08",
      "labelKey": "我",
      "left": 77.58622,
      "top": 58.375,
      "width": 4.6796,
      "size": 4.0,
      "sizes": {
        "zh-Hant": 4.0,
        "zh-Hans": 4.0,
        "en": 1.8,
        "ja": 3.5
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        68.548,
        52.978,
        3.4380000000000024,
        10.793999999999997
      ],
      "safeBox": {
        "left": 75.24642,
        "right": 79.92602,
        "top": 52.978,
        "bottom": 63.772
      },
      "languages": {}
    },
    {
      "id": "S10-element-1",
      "scene": "S10",
      "labelKey": "骨架（地）",
      "left": 59.98668,
      "top": 44.293,
      "width": 7.75305,
      "size": 1.5,
      "sizes": {
        "zh-Hant": 1.5,
        "zh-Hans": 1.5,
        "en": 1.3,
        "ja": 1.3
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        54.489,
        40.943,
        5.696000000000005,
        6.700000000000003
      ],
      "safeBox": {
        "left": 56.11016,
        "right": 63.86321,
        "top": 40.943,
        "bottom": 47.643
      },
      "languages": {}
    },
    {
      "id": "S10-element-2",
      "scene": "S10",
      "labelKey": "氣流（風）",
      "left": 79.75112,
      "top": 44.355,
      "width": 8.03209,
      "size": 1.5,
      "sizes": {
        "zh-Hant": 1.5,
        "zh-Hans": 1.5,
        "en": 1.3,
        "ja": 1.3
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        68.907,
        41.067,
        5.9010000000000105,
        6.5760000000000005
      ],
      "safeBox": {
        "left": 75.73507,
        "right": 83.76716,
        "top": 41.067,
        "bottom": 47.643
      },
      "languages": {}
    },
    {
      "id": "S10-element-3",
      "scene": "S10",
      "labelKey": "液體（水）",
      "left": 60.37121,
      "top": 61.5385,
      "width": 7.54208,
      "size": 1.5,
      "sizes": {
        "zh-Hant": 1.5,
        "zh-Hans": 1.5,
        "en": 1.3,
        "ja": 1.3
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        54.849,
        58.437,
        5.541000000000004,
        6.203000000000003
      ],
      "safeBox": {
        "left": 56.60017,
        "right": 64.14224,
        "top": 58.437,
        "bottom": 64.64
      },
      "languages": {}
    },
    {
      "id": "S10-element-4",
      "scene": "S10",
      "labelKey": "溫暖（火）",
      "left": 79.33188,
      "top": 61.6005,
      "width": 7.33246,
      "size": 1.5,
      "sizes": {
        "zh-Hant": 1.5,
        "zh-Hans": 1.5,
        "en": 1.3,
        "ja": 1.3
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        68.856,
        58.561,
        5.3870000000000005,
        6.079000000000001
      ],
      "safeBox": {
        "left": 75.66565,
        "right": 82.99811,
        "top": 58.561,
        "bottom": 64.64
      },
      "languages": {}
    },
    {
      "id": "S11-apple-stage-1",
      "scene": "S11",
      "labelKey": "紅潤飽滿的蘋果",
      "left": 15.83747,
      "top": 22.3325,
      "width": 30.11292,
      "size": 2.0,
      "sizes": {
        "zh-Hant": 2.0,
        "zh-Hans": 2.0,
        "en": 1.35,
        "ja": 1.4
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        13.538,
        17.742,
        22.307999999999996,
        9.180999999999997
      ],
      "safeBox": {
        "left": 0.78101,
        "right": 30.89393,
        "top": 17.742,
        "bottom": 26.923
      },
      "languages": {}
    },
    {
      "id": "S11-apple-stage-2",
      "scene": "S11",
      "labelKey": "脹相、青瘀相（初期變化）",
      "left": 50.2423,
      "top": 22.3325,
      "width": 30.25195,
      "size": 2.0,
      "sizes": {
        "zh-Hant": 2.0,
        "zh-Hans": 2.0,
        "en": 1.35,
        "ja": 1.4
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        38.974,
        17.742,
        22.411,
        9.180999999999997
      ],
      "safeBox": {
        "left": 35.11632,
        "right": 65.36828,
        "top": 17.742,
        "bottom": 26.923
      },
      "languages": {}
    },
    {
      "id": "S11-apple-stage-3",
      "scene": "S11",
      "labelKey": "壞相、血塗相",
      "left": 84.12743,
      "top": 22.3325,
      "width": 29.48928,
      "size": 2.0,
      "sizes": {
        "zh-Hant": 2.0,
        "zh-Hans": 2.0,
        "en": 1.35,
        "ja": 1.4
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        64.359,
        17.742,
        21.846000000000004,
        9.180999999999997
      ],
      "safeBox": {
        "left": 69.38279,
        "right": 98.87207,
        "top": 17.742,
        "bottom": 26.923
      },
      "languages": {}
    },
    {
      "id": "S11-apple-stage-4",
      "scene": "S11",
      "labelKey": "噉相、散相（被啃食與分解）",
      "left": 15.83747,
      "top": 62.655,
      "width": 30.11292,
      "size": 2.0,
      "sizes": {
        "zh-Hant": 2.0,
        "zh-Hans": 2.0,
        "en": 1.35,
        "ja": 1.4
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        13.538,
        58.685,
        22.307999999999996,
        7.939999999999998
      ],
      "safeBox": {
        "left": 0.78101,
        "right": 30.89393,
        "top": 58.685,
        "bottom": 66.625
      },
      "languages": {}
    },
    {
      "id": "S11-apple-stage-5",
      "scene": "S11",
      "labelKey": "骨相、白骨相（只剩骨架）",
      "left": 50.2423,
      "top": 62.655,
      "width": 30.25195,
      "size": 2.0,
      "sizes": {
        "zh-Hant": 2.0,
        "zh-Hans": 2.0,
        "en": 1.35,
        "ja": 1.4
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        38.974,
        58.685,
        22.411,
        7.939999999999998
      ],
      "safeBox": {
        "left": 35.11632,
        "right": 65.36828,
        "top": 58.685,
        "bottom": 66.625
      },
      "languages": {}
    },
    {
      "id": "S11-apple-stage-6",
      "scene": "S11",
      "labelKey": "燒相、灰土相（回歸大地）",
      "left": 84.12743,
      "top": 62.655,
      "width": 29.48928,
      "size": 2.0,
      "sizes": {
        "zh-Hant": 2.0,
        "zh-Hans": 2.0,
        "en": 1.35,
        "ja": 1.4
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        64.359,
        58.685,
        21.846000000000004,
        7.939999999999998
      ],
      "safeBox": {
        "left": 69.38279,
        "right": 98.87207,
        "top": 58.685,
        "bottom": 66.625
      },
      "languages": {}
    },
    {
      "id": "S12-panel-heading-1",
      "scene": "S12",
      "labelKey": "樂顛倒-以苦為樂",
      "left": 15.94456,
      "top": 22.0225,
      "width": 27.67478,
      "size": 2.0,
      "sizes": {
        "zh-Hant": 2.0,
        "zh-Hans": 2.0,
        "en": 1.4,
        "ja": 1.6
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        14.572,
        17.494,
        20.471999999999998,
        9.056999999999999
      ],
      "safeBox": {
        "left": 2.10717,
        "right": 29.78195,
        "top": 17.494,
        "bottom": 26.551
      },
      "languages": {}
    },
    {
      "id": "S12-panel-heading-2",
      "scene": "S12",
      "labelKey": "受念處-觀受是苦",
      "left": 49.79182,
      "top": 22.0845,
      "width": 26.2878,
      "size": 2.0,
      "sizes": {
        "zh-Hant": 2.0,
        "zh-Hans": 2.0,
        "en": 1.4,
        "ja": 1.6
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        40.123,
        17.618,
        19.446000000000005,
        8.933
      ],
      "safeBox": {
        "left": 36.64792,
        "right": 62.93572,
        "top": 17.618,
        "bottom": 26.551
      },
      "languages": {}
    },
    {
      "id": "S12-panel-heading-3",
      "scene": "S12",
      "labelKey": "四聖諦-離苦解脫",
      "left": 84.33325,
      "top": 22.0845,
      "width": 28.23038,
      "size": 2.0,
      "sizes": {
        "zh-Hant": 2.0,
        "zh-Hans": 2.0,
        "en": 1.4,
        "ja": 1.6
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        64.956,
        17.618,
        20.882999999999996,
        8.933
      ],
      "safeBox": {
        "left": 70.21805,
        "right": 98.44844,
        "top": 17.618,
        "bottom": 26.551
      },
      "languages": {}
    },
    {
      "id": "S12-popping",
      "scene": "S12",
      "labelKey": "POPPING",
      "left": 49.30651,
      "top": 32.196,
      "width": 15.18923,
      "size": 1.4,
      "sizes": {
        "zh-Hant": 1.4,
        "zh-Hans": 1.4,
        "en": 1.4,
        "ja": 1.4
      },
      "kind": "paper",
      "anchor": "actual blank paper/sign/bubble/mirror area",
      "fullWidePaperBox": [
        43.869,
        30.273,
        11.235999999999997,
        3.846
      ],
      "safeBox": {
        "left": 41.7119,
        "right": 56.90112,
        "top": 30.273,
        "bottom": 34.119
      },
      "languages": {}
    },
    {
      "id": "S15-inscription-1",
      "scene": "S15",
      "labelKey": "覺的圖鑑",
      "left": 61.90997,
      "top": 23.0,
      "width": 25.18109,
      "size": 2.6,
      "sizes": {
        "zh-Hant": 2.6,
        "zh-Hans": 2.6,
        "en": 1.6,
        "ja": 2.0
      },
      "kind": "paper",
      "anchor": "Actual final physical paper/quiet semantic label area measured from selected plate",
      "fullWidePaperBox": [
        49.5,
        20.3,
        18.5,
        5.4
      ],
      "safeBox": {
        "left": 49.31943,
        "right": 74.50052,
        "top": 20.3,
        "bottom": 25.700000000000003
      },
      "languages": {
        "ja": {
          "rubyOffset": ".2em",
          "top": 23.025
        }
      }
    },
    {
      "id": "S15-inscription-2",
      "scene": "S15",
      "labelKey": "感受有很多種，\n我們一起來認識它們，\n便知就能不被牽著走！",
      "left": 23.52583,
      "top": 25.2,
      "width": 16.74202,
      "size": 1.5,
      "sizes": {
        "zh-Hant": 1.5,
        "zh-Hans": 1.5,
        "en": 1.25,
        "ja": 1.2
      },
      "kind": "paper",
      "anchor": "Actual final physical paper/quiet semantic label area measured from selected plate",
      "fullWidePaperBox": [
        24.4,
        18,
        12.3,
        14.4
      ],
      "safeBox": {
        "left": 15.15482,
        "right": 31.89684,
        "top": 18,
        "bottom": 32.4
      },
      "languages": {},
      "text": {
        "ja": {
          "text": "感受にはいろいろな種類があるよ。\n一緒に見分けてみよう。\nただ知れば、振り回されない！",
          "html": "<span style=\"white-space:normal\"><ruby>感受<rt>かんじゅ</rt></ruby>にはいろいろな種類があるよ。\n一緒に見分けてみよう。\nただ知れば、振り回されない！</span>"
        }
      }
    },
    {
      "id": "S15-inscription-3",
      "scene": "S15",
      "labelKey": "1.身與心",
      "left": 46.12075,
      "top": 30.25,
      "width": 12.6586,
      "size": 1.3,
      "sizes": {
        "zh-Hant": 1.3,
        "zh-Hans": 1.3,
        "en": 1.05,
        "ja": 1.05
      },
      "kind": "paper",
      "anchor": "Actual final physical paper/quiet semantic label area measured from selected plate",
      "fullWidePaperBox": [
        42.5,
        28.5,
        9.3,
        3.5
      ],
      "safeBox": {
        "left": 39.79145,
        "right": 52.45005,
        "top": 28.5,
        "bottom": 32.0
      },
      "languages": {}
    },
    {
      "id": "S15-inscription-4",
      "scene": "S15",
      "labelKey": "2.食與無食",
      "left": 62.31832,
      "top": 30.25,
      "width": 12.6586,
      "size": 1.3,
      "sizes": {
        "zh-Hant": 1.3,
        "zh-Hans": 1.3,
        "en": 1.05,
        "ja": 1.05
      },
      "kind": "paper",
      "anchor": "Actual final physical paper/quiet semantic label area measured from selected plate",
      "fullWidePaperBox": [
        54.4,
        28.5,
        9.3,
        3.5
      ],
      "safeBox": {
        "left": 55.98902,
        "right": 68.64762,
        "top": 28.5,
        "bottom": 32.0
      },
      "languages": {
        "en": {
          "letterSpacing": "-.015em"
        }
      }
    },
    {
      "id": "S15-inscription-5",
      "scene": "S15",
      "labelKey": "3.欲與無欲",
      "left": 78.37977,
      "top": 30.25,
      "width": 12.6586,
      "size": 1.3,
      "sizes": {
        "zh-Hant": 1.3,
        "zh-Hans": 1.3,
        "en": 1.05,
        "ja": 1.05
      },
      "kind": "paper",
      "anchor": "Actual final physical paper/quiet semantic label area measured from selected plate",
      "fullWidePaperBox": [
        66.2,
        28.5,
        9.3,
        3.5
      ],
      "safeBox": {
        "left": 72.05047,
        "right": 84.70907,
        "top": 28.5,
        "bottom": 32.0
      },
      "languages": {
        "en": {
          "top": 30.37
        }
      }
    },
    {
      "id": "S15-inscription-6",
      "scene": "S15",
      "labelKey": "身體不適的苦受",
      "left": 45.50824,
      "top": 50.1,
      "width": 12.52249,
      "size": 1.3,
      "sizes": {
        "zh-Hant": 1.3,
        "zh-Hans": 1.3,
        "en": 1.15,
        "ja": 1.05
      },
      "kind": "paper",
      "anchor": "Actual final physical paper/quiet semantic label area measured from selected plate",
      "fullWidePaperBox": [
        42.1,
        47.5,
        9.2,
        5.2
      ],
      "safeBox": {
        "left": 39.24699,
        "right": 51.76948,
        "top": 47.5,
        "bottom": 52.7
      },
      "languages": {}
    },
    {
      "id": "S15-inscription-7",
      "scene": "S15",
      "labelKey": "心情難過的苦受",
      "left": 45.37212,
      "top": 71.8,
      "width": 13.06694,
      "size": 1.3,
      "sizes": {
        "zh-Hant": 1.3,
        "zh-Hans": 1.3,
        "en": 1.15,
        "ja": 1.05
      },
      "kind": "paper",
      "anchor": "Actual final physical paper/quiet semantic label area measured from selected plate",
      "fullWidePaperBox": [
        41.8,
        69.4,
        9.6,
        4.8
      ],
      "safeBox": {
        "left": 38.83865,
        "right": 51.9056,
        "top": 69.4,
        "bottom": 74.2
      },
      "languages": {}
    },
    {
      "id": "S15-inscription-8",
      "scene": "S15",
      "labelKey": "感官的樂受",
      "left": 62.25026,
      "top": 50.1,
      "width": 12.79472,
      "size": 1.3,
      "sizes": {
        "zh-Hant": 1.3,
        "zh-Hans": 1.3,
        "en": 1.15,
        "ja": 1.05
      },
      "kind": "paper",
      "anchor": "Actual final physical paper/quiet semantic label area measured from selected plate",
      "fullWidePaperBox": [
        54.3,
        47.5,
        9.4,
        5.2
      ],
      "safeBox": {
        "left": 55.8529,
        "right": 68.64762,
        "top": 47.5,
        "bottom": 52.7
      },
      "languages": {}
    },
    {
      "id": "S15-inscription-9",
      "scene": "S15",
      "labelKey": "出世間的清淨受",
      "left": 62.11415,
      "top": 71.8,
      "width": 12.79472,
      "size": 1.3,
      "sizes": {
        "zh-Hant": 1.3,
        "zh-Hans": 1.3,
        "en": 1.15,
        "ja": 1.05
      },
      "kind": "paper",
      "anchor": "Actual final physical paper/quiet semantic label area measured from selected plate",
      "fullWidePaperBox": [
        54.2,
        69.4,
        9.4,
        4.8
      ],
      "safeBox": {
        "left": 55.71679,
        "right": 68.5115,
        "top": 69.4,
        "bottom": 74.2
      },
      "languages": {}
    },
    {
      "id": "S15-inscription-10",
      "scene": "S15",
      "labelKey": "伴隨欲望的樂受",
      "left": 78.72005,
      "top": 50.1,
      "width": 12.79472,
      "size": 1.3,
      "sizes": {
        "zh-Hant": 1.3,
        "zh-Hans": 1.3,
        "en": 1.15,
        "ja": 1.05
      },
      "kind": "paper",
      "anchor": "Actual final physical paper/quiet semantic label area measured from selected plate",
      "fullWidePaperBox": [
        66.4,
        47.5,
        9.4,
        5.2
      ],
      "safeBox": {
        "left": 72.32269,
        "right": 85.11741,
        "top": 47.5,
        "bottom": 52.7
      },
      "languages": {}
    },
    {
      "id": "S15-inscription-11",
      "scene": "S15",
      "labelKey": "放下執著的樂受",
      "left": 78.85617,
      "top": 71.8,
      "width": 13.06694,
      "size": 1.3,
      "sizes": {
        "zh-Hant": 1.3,
        "zh-Hans": 1.3,
        "en": 1.15,
        "ja": 1.05
      },
      "kind": "paper",
      "anchor": "Actual final physical paper/quiet semantic label area measured from selected plate",
      "fullWidePaperBox": [
        66.4,
        69.4,
        9.6,
        4.8
      ],
      "safeBox": {
        "left": 72.32269,
        "right": 85.38964,
        "top": 69.4,
        "bottom": 74.2
      },
      "languages": {}
    },
    {
      "id": "S15-inscription-12",
      "scene": "S15",
      "labelKey": "便知！",
      "left": 30.39959,
      "top": 69.55,
      "width": 7.35016,
      "size": 1.2,
      "sizes": {
        "zh-Hant": 1.2,
        "zh-Hans": 1.2,
        "en": 1.2,
        "ja": 1.05
      },
      "kind": "paper",
      "anchor": "Actual final physical paper/quiet semantic label area measured from selected plate",
      "fullWidePaperBox": [
        32.9,
        67.9,
        5.4,
        3.3
      ],
      "safeBox": {
        "left": 26.72451,
        "right": 34.07466,
        "top": 67.9,
        "bottom": 71.2
      },
      "languages": {
        "ja": {
          "rubyOffset": ".1em",
          "top": 69.61
        }
      }
    },
    {
      "id": "S15-inscription-13",
      "scene": "S15",
      "labelKey": "便知墨水",
      "left": 12.840880515683148,
      "top": 67.64999999999999,
      "width": 6.805699539252171,
      "size": 1.1,
      "sizes": {
        "zh-Hant": 1.1,
        "zh-Hans": 1.1,
        "en": 1.05,
        "ja": 1.05
      },
      "kind": "paper",
      "anchor": "Actual final physical paper/quiet semantic label area measured from selected plate",
      "fullWidePaperBox": [
        20.2,
        64.3,
        5,
        6.7
      ],
      "safeBox": {
        "left": 9.438030746057063,
        "right": 16.243730285309237,
        "top": 64.3,
        "bottom": 71.0
      },
      "languages": {},
      "text": {
        "ja": {
          "text": "ただ知るインク",
          "html": "ただ<ruby>知る<rt>しる</rt></ruby><br>インク"
        }
      }
    },
    {
      "id": "S16-inscription-1",
      "scene": "S16",
      "labelKey": "向內看",
      "left": 19.3063,
      "top": 21.65,
      "width": 11.84192,
      "size": 2.3,
      "sizes": {
        "zh-Hant": 2.3,
        "zh-Hans": 2.3,
        "en": 1.5,
        "ja": 2.0
      },
      "kind": "paper",
      "anchor": "Actual final physical paper/quiet semantic label area measured from selected plate",
      "fullWidePaperBox": [
        23.1,
        18.8,
        8.7,
        5.7
      ],
      "safeBox": {
        "left": 13.38534,
        "right": 25.22725,
        "top": 18.8,
        "bottom": 24.5
      },
      "languages": {}
    },
    {
      "id": "S16-inscription-2",
      "scene": "S16",
      "labelKey": "向外看",
      "left": 77.63114,
      "top": 21.65,
      "width": 11.7058,
      "size": 2.3,
      "sizes": {
        "zh-Hant": 2.3,
        "zh-Hans": 2.3,
        "en": 1.5,
        "ja": 2.0
      },
      "kind": "paper",
      "anchor": "Actual final physical paper/quiet semantic label area measured from selected plate",
      "fullWidePaperBox": [
        66,
        18.8,
        8.6,
        5.7
      ],
      "safeBox": {
        "left": 71.77824,
        "right": 83.48404,
        "top": 18.8,
        "bottom": 24.5
      },
      "languages": {}
    },
    {
      "id": "S16-inscription-3",
      "scene": "S16",
      "labelKey": "苦受",
      "left": 12.84088,
      "top": 30.5,
      "width": 8.16684,
      "size": 1.8,
      "sizes": {
        "zh-Hant": 1.8,
        "zh-Hans": 1.8,
        "en": 1.1,
        "ja": 1.3
      },
      "kind": "paper",
      "anchor": "Actual final physical paper/quiet semantic label area measured from selected plate",
      "fullWidePaperBox": [
        19.7,
        28.4,
        6,
        4.2
      ],
      "safeBox": {
        "left": 8.75746,
        "right": 16.9243,
        "top": 28.4,
        "bottom": 32.6
      },
      "languages": {
        "ja": {
          "top": 30.65
        }
      }
    },
    {
      "id": "S16-inscription-4",
      "scene": "S16",
      "labelKey": "樂受",
      "left": 25.83977,
      "top": 30.5,
      "width": 8.30295,
      "size": 1.8,
      "sizes": {
        "zh-Hant": 1.8,
        "zh-Hans": 1.8,
        "en": 1.1,
        "ja": 1.3
      },
      "kind": "paper",
      "anchor": "Actual final physical paper/quiet semantic label area measured from selected plate",
      "fullWidePaperBox": [
        29.2,
        28.4,
        6.1,
        4.2
      ],
      "safeBox": {
        "left": 21.68829,
        "right": 29.99124,
        "top": 28.4,
        "bottom": 32.6
      },
      "languages": {
        "ja": {
          "top": 30.65
        }
      }
    },
    {
      "id": "S16-inscription-5",
      "scene": "S16",
      "labelKey": "憂受",
      "left": 12.63671,
      "top": 63.8,
      "width": 8.30295,
      "size": 1.8,
      "sizes": {
        "zh-Hant": 1.8,
        "zh-Hans": 1.8,
        "en": 1.1,
        "ja": 1.3
      },
      "kind": "paper",
      "anchor": "Actual final physical paper/quiet semantic label area measured from selected plate",
      "fullWidePaperBox": [
        19.5,
        61.4,
        6.1,
        4.8
      ],
      "safeBox": {
        "left": 8.48523,
        "right": 16.78819,
        "top": 61.4,
        "bottom": 66.2
      },
      "languages": {}
    },
    {
      "id": "S16-inscription-6",
      "scene": "S16",
      "labelKey": "喜受",
      "left": 26.52034,
      "top": 63.8,
      "width": 8.30295,
      "size": 1.8,
      "sizes": {
        "zh-Hant": 1.8,
        "zh-Hans": 1.8,
        "en": 1.1,
        "ja": 1.3
      },
      "kind": "paper",
      "anchor": "Actual final physical paper/quiet semantic label area measured from selected plate",
      "fullWidePaperBox": [
        29.7,
        61.4,
        6.1,
        4.8
      ],
      "safeBox": {
        "left": 22.36886,
        "right": 30.67181,
        "top": 61.4,
        "bottom": 66.2
      },
      "languages": {}
    },
    {
      "id": "S17-inscription-1",
      "scene": "S17",
      "labelKey": "心念處觀測站",
      "left": 44.07904,
      "top": 23.55,
      "width": 30.08119,
      "size": 2.4,
      "sizes": {
        "zh-Hant": 2.4,
        "zh-Hans": 2.4,
        "en": 1.8,
        "ja": 1.8
      },
      "kind": "paper",
      "anchor": "Actual final physical paper/quiet semantic label area measured from selected plate",
      "fullWidePaperBox": [
        34.6,
        20.3,
        22.1,
        6.5
      ],
      "safeBox": {
        "left": 29.03845,
        "right": 59.11964,
        "top": 20.3,
        "bottom": 26.8
      },
      "languages": {}
    },
    {
      "id": "S17-inscription-2",
      "scene": "S17",
      "labelKey": "觀測重點：\n☑ 身體\n☑ 感受\n☑ 想法\n☑ 心念\n☑ 自己\n☑ 他人",
      "left": 21.68829,
      "top": 50,
      "width": 16.87813,
      "size": 1.3,
      "sizes": {
        "zh-Hant": 1.3,
        "zh-Hans": 1.3,
        "en": 1.2,
        "ja": 1.05
      },
      "kind": "glow",
      "anchor": "Actual final physical paper/quiet semantic label area measured from selected plate",
      "fullWidePaperBox": [
        23,
        39,
        12.4,
        22
      ],
      "safeBox": {
        "left": 13.24922,
        "right": 30.12736,
        "top": 39,
        "bottom": 61
      },
      "color": "#fff2cf",
      "languages": {}
    },
    {
      "id": "S17-inscription-3",
      "scene": "S17",
      "labelKey": "觀測日誌",
      "left": 67.62676,
      "top": 58.4,
      "width": 6.12513,
      "size": 1.1,
      "sizes": {
        "zh-Hant": 1.1,
        "zh-Hans": 1.1,
        "en": 1.1,
        "ja": 1.1
      },
      "kind": "paper",
      "anchor": "Actual final physical paper/quiet semantic label area measured from selected plate",
      "fullWidePaperBox": [
        60.7,
        54.9,
        4.5,
        7
      ],
      "safeBox": {
        "left": 64.5642,
        "right": 70.68933,
        "top": 54.9,
        "bottom": 61.9
      },
      "languages": {
        "en": {
          "letterSpacing": "-.045em"
        }
      }
    },
    {
      "id": "S17-inscription-4",
      "scene": "S17",
      "labelKey": "記錄",
      "left": 23.73,
      "top": 71.6,
      "width": 6.26124,
      "size": 1.4,
      "sizes": {
        "zh-Hant": 1.4,
        "zh-Hans": 1.4,
        "en": 1.3,
        "ja": 1.05
      },
      "kind": "paper",
      "anchor": "Actual final physical paper/quiet semantic label area measured from selected plate",
      "fullWidePaperBox": [
        28.4,
        70,
        4.6,
        3.2
      ],
      "safeBox": {
        "left": 20.59938,
        "right": 26.86062,
        "top": 70,
        "bottom": 73.2
      },
      "languages": {
        "ja": {
          "rubyOffset": ".16em",
          "top": 71.61999999999999
        }
      }
    },
    {
      "id": "S20-inscription-1",
      "scene": "S20",
      "labelKey": "念",
      "left": 25.36337,
      "top": 22.0,
      "width": 7.62238,
      "size": 2.6,
      "sizes": {
        "zh-Hant": 2.6,
        "zh-Hans": 2.6,
        "en": 1.1,
        "ja": 2.1
      },
      "kind": "glow",
      "anchor": "Actual final physical paper/quiet semantic label area measured from selected plate",
      "fullWidePaperBox": [
        29.1,
        16.1,
        5.6,
        11.8
      ],
      "safeBox": {
        "left": 21.55218,
        "right": 29.17456,
        "top": 16.1,
        "bottom": 27.900000000000002
      },
      "color": "#22383a",
      "text": {
        "zh-Hant": {
          "text": "1\n念"
        },
        "zh-Hans": {
          "text": "1\n念"
        },
        "en": {
          "text": "1\nMindfulness"
        },
        "ja": {
          "text": "1\n念",
          "html": "1<br><ruby>念<rt>ねん</rt></ruby>"
        }
      },
      "languages": {}
    },
    {
      "id": "S20-inscription-2",
      "scene": "S20",
      "labelKey": "擇法",
      "left": 34.07466,
      "top": 21.9,
      "width": 7.62238,
      "size": 2.6,
      "sizes": {
        "zh-Hant": 2.6,
        "zh-Hans": 2.6,
        "en": 1.1,
        "ja": 2.1
      },
      "kind": "glow",
      "anchor": "Actual final physical paper/quiet semantic label area measured from selected plate",
      "fullWidePaperBox": [
        35.5,
        16,
        5.6,
        11.8
      ],
      "safeBox": {
        "left": 30.26347,
        "right": 37.88585,
        "top": 16,
        "bottom": 27.8
      },
      "color": "#22383a",
      "text": {
        "zh-Hant": {
          "text": "2\n擇法"
        },
        "zh-Hans": {
          "text": "2\n择法"
        },
        "en": {
          "text": "2\nInvestigation of Principles"
        },
        "ja": {
          "text": "2\n択法",
          "html": "2<br><ruby>択法<rt>たくほう</rt></ruby>"
        }
      },
      "languages": {}
    },
    {
      "id": "S20-inscription-3",
      "scene": "S20",
      "labelKey": "精進",
      "left": 43.33041,
      "top": 21.9,
      "width": 7.62238,
      "size": 2.6,
      "sizes": {
        "zh-Hant": 2.6,
        "zh-Hans": 2.6,
        "en": 1.1,
        "ja": 2.1
      },
      "kind": "glow",
      "anchor": "Actual final physical paper/quiet semantic label area measured from selected plate",
      "fullWidePaperBox": [
        42.3,
        16,
        5.6,
        11.8
      ],
      "safeBox": {
        "left": 39.51922,
        "right": 47.14161,
        "top": 16,
        "bottom": 27.8
      },
      "color": "#22383a",
      "text": {
        "zh-Hant": {
          "text": "3\n精進"
        },
        "zh-Hans": {
          "text": "3\n精进"
        },
        "en": {
          "text": "3\nEnergy"
        },
        "ja": {
          "text": "3\n精進",
          "html": "3<br><ruby>精進<rt>しょうじん</rt></ruby>"
        }
      },
      "languages": {}
    },
    {
      "id": "S20-inscription-4",
      "scene": "S20",
      "labelKey": "喜",
      "left": 52.45005,
      "top": 21.9,
      "width": 7.62238,
      "size": 2.6,
      "sizes": {
        "zh-Hant": 2.6,
        "zh-Hans": 2.6,
        "en": 1.1,
        "ja": 2.1
      },
      "kind": "glow",
      "anchor": "Actual final physical paper/quiet semantic label area measured from selected plate",
      "fullWidePaperBox": [
        49,
        16,
        5.6,
        11.8
      ],
      "safeBox": {
        "left": 48.63886,
        "right": 56.26124,
        "top": 16,
        "bottom": 27.8
      },
      "color": "#22383a",
      "text": {
        "zh-Hant": {
          "text": "4\n喜"
        },
        "zh-Hans": {
          "text": "4\n喜"
        },
        "en": {
          "text": "4\nRapture"
        },
        "ja": {
          "text": "4\n喜",
          "html": "4<br><ruby>喜<rt>き</rt></ruby>"
        }
      },
      "languages": {}
    },
    {
      "id": "S20-inscription-5",
      "scene": "S20",
      "labelKey": "息",
      "left": 61.02523,
      "top": 21.9,
      "width": 7.62238,
      "size": 2.6,
      "sizes": {
        "zh-Hant": 2.6,
        "zh-Hans": 2.6,
        "en": 1.1,
        "ja": 2.1
      },
      "kind": "glow",
      "anchor": "Actual final physical paper/quiet semantic label area measured from selected plate",
      "fullWidePaperBox": [
        55.3,
        16,
        5.6,
        11.8
      ],
      "safeBox": {
        "left": 57.21404,
        "right": 64.83642,
        "top": 16,
        "bottom": 27.8
      },
      "color": "#22383a",
      "text": {
        "zh-Hant": {
          "text": "5\n息"
        },
        "zh-Hans": {
          "text": "5\n息"
        },
        "en": {
          "text": "5\nTranquility"
        },
        "ja": {
          "text": "5\n軽安",
          "html": "5<br><ruby>軽安<rt>きょうあん</rt></ruby>"
        }
      },
      "languages": {}
    },
    {
      "id": "S20-inscription-6",
      "scene": "S20",
      "labelKey": "定",
      "left": 69.05596,
      "top": 21.9,
      "width": 7.62238,
      "size": 2.6,
      "sizes": {
        "zh-Hant": 2.6,
        "zh-Hans": 2.6,
        "en": 1.1,
        "ja": 2.1
      },
      "kind": "glow",
      "anchor": "Actual final physical paper/quiet semantic label area measured from selected plate",
      "fullWidePaperBox": [
        61.2,
        16,
        5.6,
        11.8
      ],
      "safeBox": {
        "left": 65.24477,
        "right": 72.86715,
        "top": 16,
        "bottom": 27.8
      },
      "color": "#22383a",
      "text": {
        "zh-Hant": {
          "text": "6\n定"
        },
        "zh-Hans": {
          "text": "6\n定"
        },
        "en": {
          "text": "6\nImmersion"
        },
        "ja": {
          "text": "6\n定",
          "html": "6<br><ruby>定<rt>じょう</rt></ruby>"
        }
      },
      "languages": {}
    },
    {
      "id": "S20-inscription-7",
      "scene": "S20",
      "labelKey": "捨",
      "left": 76.95057,
      "top": 21.9,
      "width": 7.62238,
      "size": 2.6,
      "sizes": {
        "zh-Hant": 2.6,
        "zh-Hans": 2.6,
        "en": 1.1,
        "ja": 2.1
      },
      "kind": "glow",
      "anchor": "Actual final physical paper/quiet semantic label area measured from selected plate",
      "fullWidePaperBox": [
        67,
        16,
        5.6,
        11.8
      ],
      "safeBox": {
        "left": 73.13938,
        "right": 80.76176,
        "top": 16,
        "bottom": 27.8
      },
      "color": "#22383a",
      "text": {
        "zh-Hant": {
          "text": "7\n捨"
        },
        "zh-Hans": {
          "text": "7\n舍"
        },
        "en": {
          "text": "7\nEquanimity"
        },
        "ja": {
          "text": "7\n捨",
          "html": "7<br><ruby>捨<rt>しゃ</rt></ruby>"
        }
      },
      "languages": {}
    },
    {
      "id": "S21-inscription-1",
      "scene": "S21",
      "labelKey": "怒氣升起",
      "left": 23.81198,
      "top": 22.2,
      "width": 23.80729,
      "size": 2.2,
      "sizes": {
        "zh-Hant": 2.2,
        "zh-Hans": 2.2,
        "en": 1.8,
        "ja": 1.8
      },
      "kind": "paper",
      "anchor": "Actual final physical paper/quiet semantic label area measured from selected plate",
      "fullWidePaperBox": [
        22,
        19.9,
        17.5,
        9.9
      ],
      "safeBox": {
        "left": 11.90833,
        "right": 35.71563,
        "top": 19.9,
        "bottom": 29.8
      },
      "languages": {
        "en": {
          "top": 21.7
        },
        "ja": {
          "top": 23.05,
          "rubyOffset": ".1em"
        }
      }
    },
    {
      "id": "S21-inscription-2",
      "scene": "S21",
      "labelKey": "抓住刺藤，心生煩惱",
      "left": 23.81198,
      "top": 27.15,
      "width": 23.80729,
      "size": 1.9,
      "sizes": {
        "zh-Hant": 1.9,
        "zh-Hans": 1.9,
        "en": 1.5,
        "ja": 1.3
      },
      "kind": "paper",
      "anchor": "Actual final physical paper/quiet semantic label area measured from selected plate",
      "fullWidePaperBox": [
        22,
        19.9,
        17.5,
        9.9
      ],
      "safeBox": {
        "left": 11.90833,
        "right": 35.71563,
        "top": 19.9,
        "bottom": 29.8
      },
      "languages": {
        "ja": {
          "top": 27.85
        }
      }
    },
    {
      "id": "S21-inscription-3",
      "scene": "S21",
      "labelKey": "怒氣消融",
      "left": 77.00427,
      "top": 22.2,
      "width": 24.07937,
      "size": 2.2,
      "sizes": {
        "zh-Hant": 2.2,
        "zh-Hans": 2.2,
        "en": 1.8,
        "ja": 1.8
      },
      "kind": "paper",
      "anchor": "Actual final physical paper/quiet semantic label area measured from selected plate",
      "fullWidePaperBox": [
        61,
        19.9,
        17.7,
        9.9
      ],
      "safeBox": {
        "left": 64.96458,
        "right": 89.04396,
        "top": 19.9,
        "bottom": 29.8
      },
      "languages": {
        "en": {
          "top": 21.7
        },
        "ja": {
          "top": 23.05,
          "rubyOffset": ".1em"
        }
      }
    },
    {
      "id": "S21-inscription-4",
      "scene": "S21",
      "labelKey": "放下刺藤，心歸平靜",
      "left": 77.00427,
      "top": 27.15,
      "width": 24.07937,
      "size": 1.9,
      "sizes": {
        "zh-Hant": 1.9,
        "zh-Hans": 1.9,
        "en": 1.5,
        "ja": 1.3
      },
      "kind": "paper",
      "anchor": "Actual final physical paper/quiet semantic label area measured from selected plate",
      "fullWidePaperBox": [
        61,
        19.9,
        17.7,
        9.9
      ],
      "safeBox": {
        "left": 64.96458,
        "right": 89.04396,
        "top": 19.9,
        "bottom": 29.8
      },
      "languages": {
        "ja": {
          "top": 27.85
        }
      }
    }
  ],
  "teaching": [
    {
      "scene": "S02",
      "overlayId": "S02-0",
      "x": 3,
      "y": 68,
      "width": 48,
      "languages": {
        "en": {
          "fontSizeCqw": 2.9250000000000003,
          "width": 48
        },
        "ja": {
          "fontSizeCqw": 4.05,
          "width": 48
        }
      }
    },
    {
      "scene": "S03",
      "overlayId": "S03-0",
      "x": 50,
      "y": 20,
      "width": 47,
      "languages": {
        "en": {
          "fontSizeCqw": 2.9250000000000003,
          "width": 47
        },
        "ja": {
          "fontSizeCqw": 4.05,
          "width": 47
        }
      }
    },
    {
      "scene": "S04",
      "overlayId": "S04-0",
      "x": 26,
      "y": 80,
      "width": 49,
      "languages": {
        "en": {
          "fontSizeCqw": 2.9250000000000003,
          "width": 49
        },
        "ja": {
          "fontSizeCqw": 4.05,
          "width": 49
        }
      }
    },
    {
      "scene": "S05",
      "overlayId": "S05-0",
      "x": 10,
      "y": 20,
      "width": 23,
      "languages": {
        "en": {
          "fontSizeCqw": 3.2,
          "width": 35
        },
        "ja": {
          "fontSizeCqw": 4.5,
          "width": 26
        }
      }
    },
    {
      "scene": "S08",
      "overlayId": "S08-0",
      "x": 42.5,
      "y": 20.5,
      "width": 22,
      "languages": {
        "en": {
          "fontSizeCqw": 3.1,
          "x": 40.5,
          "y": 18.5,
          "width": 21
        },
        "ja": {
          "fontSizeCqw": 4.5,
          "x": 42.5,
          "y": 19.5,
          "width": 18
        }
      }
    },
    {
      "scene": "S09",
      "overlayId": "S09-0",
      "x": 59,
      "y": 20,
      "width": 22,
      "languages": {
        "en": {
          "fontSizeCqw": 3.2,
          "width": 35
        },
        "ja": {
          "fontSizeCqw": 4.5,
          "width": 26
        }
      }
    },
    {
      "scene": "S10",
      "overlayId": "S10-0",
      "x": 45,
      "y": 14,
      "width": 30,
      "languages": {
        "en": {
          "fontSizeCqw": 2.5,
          "width": 45,
          "x": 36,
          "y": 14.5,
          "shortLandscape": {
            "x": 37,
            "y": 9,
            "width": 45
          },
          "portrait": {
            "x": 40,
            "y": 10,
            "width": 45
          }
        },
        "ja": {
          "fontSizeCqw": 4.5,
          "width": 30,
          "x": 45,
          "y": 14.5,
          "shortLandscape": {
            "x": 45,
            "y": 10.5,
            "width": 30
          },
          "portrait": {
            "x": 45,
            "y": 10,
            "width": 30
          }
        }
      },
      "shortLandscape": {
        "x": 45,
        "y": 11,
        "width": 30
      },
      "portrait": {
        "x": 45,
        "y": 10,
        "width": 30
      }
    },
    {
      "scene": "S18",
      "overlayId": "S18-0",
      "x": 40.60813,
      "y": 20,
      "width": 25,
      "languages": {
        "en": {
          "fontSizeCqw": 2.7,
          "width": 20
        },
        "ja": {
          "fontSizeCqw": 4.5,
          "width": 25
        }
      }
    },
    {
      "scene": "S19",
      "overlayId": "S19-0",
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
            "y": 64.41
          }
        },
        "zh-Hans": {
          "shortLandscape": {
            "y": 64.41
          }
        }
      }
    },
    {
      "scene": "S19",
      "overlayId": "S19-1",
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
      }
    },
    {
      "scene": "S19",
      "overlayId": "S19-2",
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
      }
    },
    {
      "scene": "S19",
      "overlayId": "S19-3",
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
      }
    },
    {
      "scene": "S19",
      "overlayId": "S19-4",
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
      }
    },
    {
      "scene": "S22",
      "overlayId": "S22-0",
      "x": 40,
      "y": 15.5,
      "width": 25,
      "languages": {
        "en": {
          "fontSizeCqw": 2.6,
          "width": 35
        },
        "ja": {
          "fontSizeCqw": 4.5,
          "width": 26
        }
      }
    }
  ],
  "panelPolygons": {
    "S13": {
      "coordinateBasis": "wide-percent",
      "panels": {
        "s13-left": [
          [
            0,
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
            0,
            100
          ]
        ],
        "s13-right": [
          [
            50,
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
            50,
            100
          ]
        ]
      }
    },
    "S14": {
      "coordinateBasis": "wide-percent",
      "panels": {
        "s14-left": [
          [
            0,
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
            0,
            100
          ]
        ],
        "s14-right": [
          [
            50,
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
            50,
            100
          ]
        ]
      }
    },
    "S18": {
      "coordinateBasis": "wide-percent",
      "panels": {
        "s18-left": [
          [
            0,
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
            0,
            100
          ]
        ],
        "s18-right": [
          [
            50,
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
            50,
            100
          ]
        ]
      }
    },
    "S11": {
      "coordinateBasis": "wide-percent",
      "panels": {
        "s11-first-four": [
          [
            0,
            0
          ],
          [
            100,
            0
          ],
          [
            100,
            53.8
          ],
          [
            37.3,
            53.8
          ],
          [
            37.3,
            100
          ],
          [
            0,
            100
          ]
        ],
        "s11-last-two": [
          [
            37.3,
            53.8
          ],
          [
            100,
            53.8
          ],
          [
            100,
            100
          ],
          [
            37.3,
            100
          ]
        ]
      }
    },
    "S12": {
      "coordinateBasis": "wide-percent",
      "panels": {
        "s12-left": [
          [
            0,
            0
          ],
          [
            38.4,
            0
          ],
          [
            37.2,
            12
          ],
          [
            37.5,
            24
          ],
          [
            36.9,
            38
          ],
          [
            37.3,
            51
          ],
          [
            36.8,
            65
          ],
          [
            36.7,
            79
          ],
          [
            36.2,
            90
          ],
          [
            35.8,
            100
          ],
          [
            0,
            100
          ]
        ],
        "s12-middle": [
          [
            38.4,
            0
          ],
          [
            37.2,
            12
          ],
          [
            37.5,
            24
          ],
          [
            36.9,
            38
          ],
          [
            37.3,
            51
          ],
          [
            36.8,
            65
          ],
          [
            36.7,
            79
          ],
          [
            36.2,
            90
          ],
          [
            35.8,
            100
          ],
          [
            60.7,
            100
          ],
          [
            60.8,
            90
          ],
          [
            61.1,
            79
          ],
          [
            61.2,
            65
          ],
          [
            61.4,
            51
          ],
          [
            61.5,
            38
          ],
          [
            61.7,
            24
          ],
          [
            62.4,
            12
          ],
          [
            63.5,
            0
          ]
        ],
        "s12-right": [
          [
            63.5,
            0
          ],
          [
            62.4,
            12
          ],
          [
            61.7,
            24
          ],
          [
            61.5,
            38
          ],
          [
            61.4,
            51
          ],
          [
            61.2,
            65
          ],
          [
            61.1,
            79
          ],
          [
            60.8,
            90
          ],
          [
            60.7,
            100
          ],
          [
            100,
            100
          ],
          [
            100,
            0
          ]
        ]
      }
    },
    "S15": {
      "coordinateBasis": "wide-percent",
      "panels": {
        "s15-body-mind": [
          [
            41.5,
            27.4
          ],
          [
            53,
            27.4
          ],
          [
            52.9,
            75.7
          ],
          [
            40.3,
            75.7
          ]
        ],
        "s15-food-without-food": [
          [
            53,
            27.4
          ],
          [
            64.85,
            27.4
          ],
          [
            64.85,
            76.5
          ],
          [
            52.9,
            75.7
          ]
        ],
        "s15-desire-without-desire": [
          [
            64.85,
            27.4
          ],
          [
            76.9,
            27.4
          ],
          [
            77.8,
            77
          ],
          [
            64.85,
            76.5
          ]
        ]
      }
    },
    "S21": {
      "coordinateBasis": "wide-percent",
      "panels": {
        "s21-left": [
          [
            0,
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
            0,
            100
          ]
        ],
        "s21-right": [
          [
            50,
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
            50,
            100
          ]
        ]
      }
    }
  }
};
  const ART = [
  {
    "image": "../../docs/mindfulness/assets/76AE6FE5-595C-4432-8012-5F6F3C5F23F2.png",
    "key": "S01",
    "ratio": 1.7768331562167907,
    "wide": "images/wide/S01-wide.jpg?v=mindfulness-wide-20261208-1-949a4e706f8a"
  },
  {
    "image": "../../docs/mindfulness/assets/E91F2803-66D8-4CEE-A752-EB17F52DDBA9.png",
    "key": "S02",
    "ratio": 1.7619047619047619,
    "wide": "images/wide/S02-wide-remote-v2.webp?v=mindfulness-props-20261212-f1acc249f50a"
  },
  {
    "image": "../../docs/mindfulness/assets/BD74B990-D46B-4DB8-9D64-049D9A0B2118.png",
    "key": "S03",
    "ratio": 1.7768331562167907,
    "wide": "images/wide/S03-wide-remote-v2.webp?v=mindfulness-props-20261226-1"
  },
  {
    "image": "../../docs/mindfulness/assets/00250A9F-F6B8-41BB-AE01-FB2A85DCE5AD.jpeg",
    "key": "S04",
    "ratio": 1.7878464818763327,
    "wide": "images/wide/S04-wide.webp?v=mindfulness-wide-20261208-1-0a4279caa667"
  },
  {
    "image": "../../docs/mindfulness/assets/8ACD7BAD-64C1-476B-A4AD-7A63F5A2048E.png",
    "key": "S05",
    "ratio": 1.7768331562167907,
    "wide": "images/wide/S05-wide.webp?v=mindfulness-wide-20261208-1-b862f1e0b27b"
  },
  {
    "image": "../../docs/mindfulness/assets/IMG_0527.jpeg",
    "key": "S06",
    "ratio": 1.7916666666666667,
    "wide": "images/wide/S06-wide.jpg?v=mindfulness-wide-20261231-1-fd07905be5c9"
  },
  {
    "image": "../../docs/mindfulness/assets/IMG_0528.jpeg",
    "key": "S07",
    "ratio": 1.7916666666666667,
    "wide": "images/wide/S07-wide.jpg?v=mindfulness-anapana-art-20270101-1-af278492fa61"
  },
  {
    "image": "../../docs/mindfulness/assets/C2350C0A-3A01-42DD-95F1-346029469087.png",
    "key": "S08",
    "ratio": 1.7768331562167907,
    "wide": "images/wide/S08-wide.webp?v=mindfulness-anapana-art-20270101-1-7e87560ca665"
  },
  {
    "image": "../../docs/mindfulness/assets/IMG_0532.jpeg",
    "key": "S09",
    "ratio": 1.7916666666666667,
    "wide": "images/wide/S09-wide.webp?v=mindfulness-wide-20261208-1-96982d50d744"
  },
  {
    "image": "../../docs/mindfulness/assets/A6D74077-1A27-421A-AACD-F417404038BE.png",
    "key": "S10",
    "ratio": 1.7768331562167907,
    "wide": "images/wide/S10-wide-v2.webp?v=mirror-plump-20261209-e689e467825e"
  },
  {
    "image": "../../docs/mindfulness/assets/IMG_0541.jpeg",
    "key": "S11",
    "ratio": 1.7916666666666667,
    "wide": "images/wide/S11-wide.jpg?v=mindfulness-wide-20261208-1-478b309072d7"
  },
  {
    "image": "../../docs/mindfulness/assets/IMG_0589.jpeg",
    "key": "S12",
    "ratio": 1.7890625,
    "wide": "images/wide/S12-wide.webp?v=mindfulness-wide-20261208-1-d25f1028f647"
  },
  {
    "image": "../../docs/mindfulness/assets/B403B03F-8A20-4FBA-AB70-792401ED5DFA.jpeg",
    "key": "S13",
    "ratio": 1.797860962566845,
    "wide": "images/wide/S13-wide-sign-v2.webp?v=mindfulness-props-20261212-4fd0e137d655"
  },
  {
    "image": "../../docs/mindfulness/assets/662A414E-1B2E-4B67-B848-DD8528F029CB.jpeg",
    "key": "S14",
    "ratio": 1.7768331562167907,
    "wide": "images/wide/S14-wide-sign-v2.webp?v=mindfulness-props-20261212-debbf19433eb"
  },
  {
    "image": "../../docs/mindfulness/assets/D86791B4-6640-4FD4-BA5D-EF3E04B87F97.png",
    "key": "S15",
    "ratio": 1.7768331562167907,
    "wide": "images/wide/S15-wide.webp?v=mindfulness-anapana-art-20270101-1-ea0aea2de9c5"
  },
  {
    "image": "../../docs/mindfulness/assets/236DF7C4-998F-425E-8C89-C3AE82F54330.png",
    "key": "S16",
    "ratio": 1.7768331562167907,
    "wide": "images/wide/S16-wide.webp?v=mindfulness-anapana-art-20270101-1-3f68a7621c37"
  },
  {
    "image": "../../docs/mindfulness/assets/7DB731F6-CA65-4F5F-A665-5221D2194981.png",
    "key": "S17",
    "ratio": 1.7768331562167907,
    "wide": "images/wide/S17-wide.webp?v=mindfulness-wide-20261208-1-15f5751f12d2"
  },
  {
    "image": "../../docs/mindfulness/assets/B8B53DDC-3F80-45AF-A76C-09EBC836A630.jpeg",
    "key": "S18",
    "ratio": 1.7768331562167907,
    "wide": "images/wide/S18-wide.webp?v=mindfulness-wide-20261208-1-870c9da7e8e3"
  },
  {
    "image": "../../docs/mindfulness/assets/95D90BB7-2405-4DCC-BAA1-20C484761D9E.png",
    "key": "S19",
    "ratio": 1.7768331562167907,
    "wide": "images/wide/S19-wide.webp?v=mindfulness-wide-20261208-1-eaf64769e71e"
  },
  {
    "image": "../../docs/mindfulness/assets/9BFFC0D8-7F5B-4FDB-AA41-0022B5F476DB.jpeg",
    "key": "S20",
    "ratio": 1.7768331562167907,
    "wide": "images/wide/S20-wide.webp?v=mindfulness-wide-20261208-1-902c4d14a327"
  },
  {
    "image": "../../docs/mindfulness/assets/3DF2D5E4-25B8-47F8-B159-56DD4189763D.jpeg",
    "key": "S21",
    "ratio": 1.7777777777777777,
    "wide": "images/wide/S21-wide.webp?v=mindfulness-wide-20261208-1-dd1ab85c909d"
  },
  {
    "image": "../../docs/mindfulness/assets/45459DE4-E662-49FB-81B6-B914997A03C9.png",
    "key": "S22",
    "ratio": 1.7768331562167907,
    "wide": "images/wide/S22-wide.jpg?v=mindfulness-wide-20261208-1-bdc229c71e9f"
  },
  {
    "image": "../../docs/mindfulness/assets/CED3CE88-8343-4D7A-870F-4B2FAD34E1CA.png",
    "key": "S23",
    "ratio": 1.7768331562167907,
    "wide": "images/wide/S23-wide.webp?v=mindfulness-wide-20261208-1-ad7ae018fc65"
  },
  {
    "image": "../../docs/mindfulness/assets/D36D3E3A-5B66-4701-B27C-42DF12C06155.png",
    "key": "S24",
    "ratio": 1.778723404255319,
    "wide": "images/wide/S24-wide.webp?v=mindfulness-wide-20261208-1-11c8325e385c"
  }
];
  const ARTWORK_DESCRIPTIONS = {
  "S01": "走神與幸福感的研究",
  "S02": "爸爸被孩子圍住，想快轉到孩子長大",
  "S03": "車站送別，想回到孩子小時候",
  "S04": "全家看手機，透明貓影飄在頭上",
  "S05": "全家專注共餐",
  "S06": "五格行住坐臥與醒來",
  "S07": "吸氣與呼氣雙格",
  "S08": "森林中淨常樂我四個幻象",
  "S09": "鏡中理想化的白貓與玫瑰",
  "S10": "鏡中骨架、液體、溫暖與氣流",
  "S11": "蘋果從紅潤到腐敗、分解、回歸大地",
  "S12": "三格由追逐樂到看見苦，再到離苦",
  "S13": "罐頭牽動喜愛，按下便知，鎖鏈斷開",
  "S14": "暴雨中的苦受，按下便知",
  "S15": "身心、食無食、欲無欲三組對照",
  "S16": "小貓手持向內、向外兩面鏡",
  "S17": "小貓觀測晴雨風暴",
  "S18": "左猴抓刺藤生怒，右猴抓水果歡喜",
  "S19": "五隻怪物圍繞小貓",
  "S20": "七色覺支光芒與護罩",
  "S21": "左猴抓藤，右猴放手站上蓮花",
  "S22": "小貓移開面具，露出內部星空",
  "S23": "稻田尚未收成，牧牛者阻止牛衝入",
  "S24": "收割後牛群安穩，小貓樹下休息",
  "S25": "沿用牧牛安穩圖，加深色遮罩與四行總結",
  "D01": "觀身",
  "D02": "觀受",
  "D03": "觀心",
  "D04": "觀法"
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
