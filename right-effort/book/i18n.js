// Four-language presentation of the unchanged authored picture book.
window.RIGHT_EFFORT_I18N = (() => {
  const BOOK_ID = "right-effort";
  const PAGE_COUNT = 81;
  const SUPPORTED = [
  "zh-Hant",
  "zh-Hans",
  "en",
  "ja"
];
  const UI = {
  "zh-Hant": {
    "docTitle": "四正勤｜SutraZen 翻頁繪本",
    "h1": "四正勤翻頁繪本",
    "backPortrait": "‹ 四正勤導讀",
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
    "docTitle": "四正勤｜SutraZen 翻页绘本",
    "h1": "四正勤翻页绘本",
    "backPortrait": "‹ 四正勤导读",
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
    "docTitle": "The Four Right Efforts | SutraZen Picture Book",
    "h1": "The Four Right Efforts Picture Book",
    "backPortrait": "‹ The Four Right Efforts Guide",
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
    "docTitle": "四正勤｜SutraZen 絵本リーダー",
    "h1": "四正勤 絵本リーダー",
    "backPortrait": "‹ 四正勤ガイド",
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
    "bookTitle": "四正勤",
    "totalPages": 81,
    "pages": [
      {
        "scene": "S01",
        "title": "精进之帆",
        "paragraphId": "S01-P01",
        "paragraphNumber": 1,
        "lines": [
          "在四念处的微光中，我们学会了观察自己的身心。"
        ],
        "quotes": [
          {
            "quoteId": "Q01",
            "source": "相应部 SN49.1",
            "text": "犹如恒河是倾向东的、斜向东的、坡斜向东的。同样的，比丘们！修习四正勤、多作四正勤的比丘是倾向涅槃的、斜向涅槃的、坡斜向涅槃的。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/6FEE22D5-C7AA-476E-810C-DDE063530A82.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S01",
        "title": "精进之帆",
        "paragraphId": "S01-P02",
        "paragraphNumber": 2,
        "lines": [
          "然而，若没有前行的力量，修行可能会陷入停滞、昏沉或盲目的躁动。"
        ],
        "quotes": [
          {
            "quoteId": "Q01",
            "source": "相应部 SN49.1",
            "text": "犹如恒河是倾向东的、斜向东的、坡斜向东的。同样的，比丘们！修习四正勤、多作四正勤的比丘是倾向涅槃的、斜向涅槃的、坡斜向涅槃的。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/6FEE22D5-C7AA-476E-810C-DDE063530A82.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S01",
        "title": "精进之帆",
        "paragraphId": "S01-P03",
        "paragraphNumber": 3,
        "lines": [
          "这时，我们需要启动内心的动力引擎：「四正勤」。"
        ],
        "quotes": [
          {
            "quoteId": "Q01",
            "source": "相应部 SN49.1",
            "text": "犹如恒河是倾向东的、斜向东的、坡斜向东的。同样的，比丘们！修习四正勤、多作四正勤的比丘是倾向涅槃的、斜向涅槃的、坡斜向涅槃的。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/6FEE22D5-C7AA-476E-810C-DDE063530A82.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S01",
        "title": "精进之帆",
        "paragraphId": "S01-P04",
        "paragraphNumber": 4,
        "lines": [
          "就像伟大的恒河，顺著大地的起伏，由高向低，向东倾斜，一路奔向大海；"
        ],
        "quotes": [
          {
            "quoteId": "Q01",
            "source": "相应部 SN49.1",
            "text": "犹如恒河是倾向东的、斜向东的、坡斜向东的。同样的，比丘们！修习四正勤、多作四正勤的比丘是倾向涅槃的、斜向涅槃的、坡斜向涅槃的。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/6FEE22D5-C7AA-476E-810C-DDE063530A82.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S01",
        "title": "精进之帆",
        "paragraphId": "S01-P05",
        "paragraphNumber": 5,
        "lines": [
          "当我们扬起「四正勤」的精进之帆，"
        ],
        "quotes": [
          {
            "quoteId": "Q01",
            "source": "相应部 SN49.1",
            "text": "犹如恒河是倾向东的、斜向东的、坡斜向东的。同样的，比丘们！修习四正勤、多作四正勤的比丘是倾向涅槃的、斜向涅槃的、坡斜向涅槃的。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/6FEE22D5-C7AA-476E-810C-DDE063530A82.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S01",
        "title": "精进之帆",
        "paragraphId": "S01-P06",
        "paragraphNumber": 6,
        "lines": [
          "我们的心，也会自然流向那片无比宁静、解脱的涅槃彼岸。"
        ],
        "quotes": [
          {
            "quoteId": "Q01",
            "source": "相应部 SN49.1",
            "text": "犹如恒河是倾向东的、斜向东的、坡斜向东的。同样的，比丘们！修习四正勤、多作四正勤的比丘是倾向涅槃的、斜向涅槃的、坡斜向涅槃的。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/6FEE22D5-C7AA-476E-810C-DDE063530A82.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S02",
        "title": "依戒为地・已生恶令灭",
        "paragraphId": "S02-P01",
        "paragraphNumber": 1,
        "lines": [
          "佛陀曾说：就像世间所有需要力量的工作，都必须依止于雄厚的大地一样；"
        ],
        "quotes": [
          {
            "quoteId": "Q02",
            "source": "相应部 SN49.23–24",
            "text": "犹如凡任何应该被力量作的工作被作，它们全部依止土地后，住立于土地后，这样，这些应该被力量作的工作被作。同样的，比丘们！比丘依止戒后，住立于戒后，修习四正勤、多作四正勤。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/AA4E59DD-52E0-47FC-9AEF-5A0CBB85A8FE.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S02",
        "title": "依戒为地・已生恶令灭",
        "paragraphId": "S02-P02",
        "paragraphNumber": 2,
        "lines": [
          "想要整理好我们的心灵花园，同样必须「依止于戒」。"
        ],
        "quotes": [
          {
            "quoteId": "Q02",
            "source": "相应部 SN49.23–24",
            "text": "犹如凡任何应该被力量作的工作被作，它们全部依止土地后，住立于土地后，这样，这些应该被力量作的工作被作。同样的，比丘们！比丘依止戒后，住立于戒后，修习四正勤、多作四正勤。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/AA4E59DD-52E0-47FC-9AEF-5A0CBB85A8FE.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S02",
        "title": "依戒为地・已生恶令灭",
        "paragraphId": "S02-P03",
        "paragraphNumber": 3,
        "lines": [
          "持戒，就是为内心铺上最稳固、最清净的土壤。"
        ],
        "quotes": [
          {
            "quoteId": "Q02",
            "source": "相应部 SN49.23–24",
            "text": "犹如凡任何应该被力量作的工作被作，它们全部依止土地后，住立于土地后，这样，这些应该被力量作的工作被作。同样的，比丘们！比丘依止戒后，住立于戒后，修习四正勤、多作四正勤。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/AA4E59DD-52E0-47FC-9AEF-5A0CBB85A8FE.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S02",
        "title": "依戒为地・已生恶令灭",
        "paragraphId": "S02-P04",
        "paragraphNumber": 4,
        "lines": [
          "有了这片土地，我们就能开始实践四正勤的第一步。"
        ],
        "quotes": [
          {
            "quoteId": "Q02",
            "source": "相应部 SN49.23–24",
            "text": "犹如凡任何应该被力量作的工作被作，它们全部依止土地后，住立于土地后，这样，这些应该被力量作的工作被作。同样的，比丘们！比丘依止戒后，住立于戒后，修习四正勤、多作四正勤。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/AA4E59DD-52E0-47FC-9AEF-5A0CBB85A8FE.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S02",
        "title": "依戒为地・已生恶令灭",
        "paragraphId": "S02-P05",
        "paragraphNumber": 5,
        "lines": [
          "也就是把「已经生起的恶」，从土里彻底断除。"
        ],
        "quotes": [
          {
            "quoteId": "Q03",
            "source": "杂阿含经第877经",
            "text": "云何为断断？谓比丘已起恶不善法断，生欲、方便、精勤、心摄受，是为断断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/AA4E59DD-52E0-47FC-9AEF-5A0CBB85A8FE.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S02",
        "title": "依戒为地・已生恶令灭",
        "paragraphId": "S02-P06",
        "paragraphNumber": 6,
        "lines": [
          "看！花园里不知何时，已经长出了一株黑色带刺的杂草，"
        ],
        "quotes": [
          {
            "quoteId": "Q03",
            "source": "杂阿含经第877经",
            "text": "云何为断断？谓比丘已起恶不善法断，生欲、方便、精勤、心摄受，是为断断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/AA4E59DD-52E0-47FC-9AEF-5A0CBB85A8FE.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S02",
        "title": "依戒为地・已生恶令灭",
        "paragraphId": "S02-P07",
        "paragraphNumber": 7,
        "lines": [
          "旁边还飘浮著生气、嫉妒、想骂人与想放弃的情绪泡泡。"
        ],
        "quotes": [
          {
            "quoteId": "Q03",
            "source": "杂阿含经第877经",
            "text": "云何为断断？谓比丘已起恶不善法断，生欲、方便、精勤、心摄受，是为断断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/AA4E59DD-52E0-47FC-9AEF-5A0CBB85A8FE.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S03",
        "title": "生欲・方便・精勤・心摄受",
        "paragraphId": "S03-P01",
        "paragraphNumber": 1,
        "lines": [
          "这是一场全方位的清理。把「断恶、防恶、生善、增善」都列入精进的范围。"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "source": "杂阿含经第879经",
            "text": "云何断断？若比丘已起恶不善法断，生欲、方便、精勤、摄受；未起恶不善法不起，生欲、方便、精勤、摄受；未生善法令起，生欲、方便、精勤、摄受；已生善法增益修习，生欲、方便、精勤、摄受，是名断断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/0507CC6D-38A3-4516-90D4-B85D90098B32.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S03",
        "title": "生欲・方便・精勤・心摄受",
        "paragraphId": "S03-P02",
        "paragraphNumber": 2,
        "lines": [
          "小猫拿起了发光的小锄头，启动了内心的四种力量："
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "source": "杂阿含经第879经",
            "text": "云何断断？若比丘已起恶不善法断，生欲、方便、精勤、摄受；未起恶不善法不起，生欲、方便、精勤、摄受；未生善法令起，生欲、方便、精勤、摄受；已生善法增益修习，生欲、方便、精勤、摄受，是名断断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/0507CC6D-38A3-4516-90D4-B85D90098B32.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S03",
        "title": "生欲・方便・精勤・心摄受",
        "paragraphId": "S03-P03",
        "paragraphNumber": 3,
        "lines": [
          "第一是「生欲」：在心中升起一股「我想要改变、想要清净」的强烈渴望；"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "source": "杂阿含经第879经",
            "text": "云何断断？若比丘已起恶不善法断，生欲、方便、精勤、摄受；未起恶不善法不起，生欲、方便、精勤、摄受；未生善法令起，生欲、方便、精勤、摄受；已生善法增益修习，生欲、方便、精勤、摄受，是名断断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/0507CC6D-38A3-4516-90D4-B85D90098B32.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S03",
        "title": "生欲・方便・精勤・心摄受",
        "paragraphId": "S03-P04",
        "paragraphNumber": 4,
        "lines": [
          "第二是「方便」：找到合适的心灵工具与禅修方法；"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "source": "杂阿含经第879经",
            "text": "云何断断？若比丘已起恶不善法断，生欲、方便、精勤、摄受；未起恶不善法不起，生欲、方便、精勤、摄受；未生善法令起，生欲、方便、精勤、摄受；已生善法增益修习，生欲、方便、精勤、摄受，是名断断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/0507CC6D-38A3-4516-90D4-B85D90098B32.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S03",
        "title": "生欲・方便・精勤・心摄受",
        "paragraphId": "S03-P05",
        "paragraphNumber": 5,
        "lines": [
          "第三是「精勤」：断除懈怠，付出持续的热情与行动；"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "source": "杂阿含经第879经",
            "text": "云何断断？若比丘已起恶不善法断，生欲、方便、精勤、摄受；未起恶不善法不起，生欲、方便、精勤、摄受；未生善法令起，生欲、方便、精勤、摄受；已生善法增益修习，生欲、方便、精勤、摄受，是名断断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/0507CC6D-38A3-4516-90D4-B85D90098B32.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S03",
        "title": "生欲・方便・精勤・心摄受",
        "paragraphId": "S03-P06",
        "paragraphNumber": 6,
        "lines": [
          "第四是「心摄受」：收摄起那些胡思乱想的散乱，让意志高度聚焦。"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "source": "杂阿含经第879经",
            "text": "云何断断？若比丘已起恶不善法断，生欲、方便、精勤、摄受；未起恶不善法不起，生欲、方便、精勤、摄受；未生善法令起，生欲、方便、精勤、摄受；已生善法增益修习，生欲、方便、精勤、摄受，是名断断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/0507CC6D-38A3-4516-90D4-B85D90098B32.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S03",
        "title": "生欲・方便・精勤・心摄受",
        "paragraphId": "S03-P07",
        "paragraphNumber": 7,
        "lines": [
          "只要每天持之以恒，带著最大的决心，"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "source": "杂阿含经第879经",
            "text": "云何断断？若比丘已起恶不善法断，生欲、方便、精勤、摄受；未起恶不善法不起，生欲、方便、精勤、摄受；未生善法令起，生欲、方便、精勤、摄受；已生善法增益修习，生欲、方便、精勤、摄受，是名断断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/0507CC6D-38A3-4516-90D4-B85D90098B32.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S03",
        "title": "生欲・方便・精勤・心摄受",
        "paragraphId": "S03-P08",
        "paragraphNumber": 8,
        "lines": [
          "再顽固的恶习，都能在智慧的锄头下，转化为滋养大地的春泥。"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "source": "杂阿含经第879经",
            "text": "云何断断？若比丘已起恶不善法断，生欲、方便、精勤、摄受；未起恶不善法不起，生欲、方便、精勤、摄受；未生善法令起，生欲、方便、精勤、摄受；已生善法增益修习，生欲、方便、精勤、摄受，是名断断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/0507CC6D-38A3-4516-90D4-B85D90098B32.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "未生恶令不起・善护六根",
        "paragraphId": "S04-P01",
        "paragraphNumber": 1,
        "lines": [
          "四正勤的第二步：未生恶令不起。"
        ],
        "quotes": [
          {
            "quoteId": "Q05",
            "source": "杂阿含经第877经",
            "text": "云何律仪断？未起恶不善法不起，生欲、方便、精勤、摄受，是名律仪断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "未生恶令不起・善护六根",
        "paragraphId": "S04-P02",
        "paragraphNumber": 2,
        "lines": [
          "也就是在那些「还没有生起的烦恼与坏习惯」潜入内心之前，防患于未然。"
        ],
        "quotes": [
          {
            "quoteId": "Q05",
            "source": "杂阿含经第877经",
            "text": "云何律仪断？未起恶不善法不起，生欲、方便、精勤、摄受，是名律仪断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "未生恶令不起・善护六根",
        "paragraphId": "S04-P03",
        "paragraphNumber": 3,
        "lines": [
          "这份防线的核心，就是「善护六根」，"
        ],
        "quotes": [
          {
            "quoteId": "Q06",
            "source": "杂阿含经第879经",
            "text": "云何律仪断？若比丘善护眼根，隐密、调伏、进向；如是耳、鼻、舌、身、意根善护、隐密、调伏、进向，是名律仪断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "未生恶令不起・善护六根",
        "paragraphId": "S04-P04",
        "paragraphNumber": 4,
        "lines": [
          "照看好我们的眼、耳、鼻、舌、身、意这六扇对外的小门窗。"
        ],
        "quotes": [
          {
            "quoteId": "Q06",
            "source": "杂阿含经第879经",
            "text": "云何律仪断？若比丘善护眼根，隐密、调伏、进向；如是耳、鼻、舌、身、意根善护、隐密、调伏、进向，是名律仪断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "未生恶令不起・善护六根",
        "paragraphId": "S04-P05",
        "paragraphNumber": 5,
        "lines": [
          "就像在日常生活中：眼睛看见美丽的东西，不一定要生起贪著。"
        ],
        "quotes": [
          {
            "quoteId": "Q06",
            "source": "杂阿含经第879经",
            "text": "云何律仪断？若比丘善护眼根，隐密、调伏、进向；如是耳、鼻、舌、身、意根善护、隐密、调伏、进向，是名律仪断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "未生恶令不起・善护六根",
        "paragraphId": "S04-P06",
        "paragraphNumber": 6,
        "lines": [
          "耳朵听见不喜欢的话，不一定要立刻生气。"
        ],
        "quotes": [
          {
            "quoteId": "Q06",
            "source": "杂阿含经第879经",
            "text": "云何律仪断？若比丘善护眼根，隐密、调伏、进向；如是耳、鼻、舌、身、意根善护、隐密、调伏、进向，是名律仪断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "未生恶令不起・善护六根",
        "paragraphId": "S04-P07",
        "paragraphNumber": 7,
        "lines": [
          "心里出现一个回忆，不一定要被它牵著跑。"
        ],
        "quotes": [
          {
            "quoteId": "Q06",
            "source": "杂阿含经第879经",
            "text": "云何律仪断？若比丘善护眼根，隐密、调伏、进向；如是耳、鼻、舌、身、意根善护、隐密、调伏、进向，是名律仪断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "未生恶令不起・善护六根",
        "paragraphId": "S04-P08",
        "paragraphNumber": 8,
        "lines": [
          "当六根被正念守护，许多还没有生起的不善法，就不容易生起。"
        ],
        "quotes": [
          {
            "quoteId": "Q06",
            "source": "杂阿含经第879经",
            "text": "云何律仪断？若比丘善护眼根，隐密、调伏、进向；如是耳、鼻、舌、身、意根善护、隐密、调伏、进向，是名律仪断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "未生恶令不起・善护六根",
        "paragraphId": "S04-P09",
        "paragraphNumber": 9,
        "lines": [
          "小猫站在心灵的小屋里，不是紧张地防卫，而是清醒、柔和地观察。"
        ],
        "quotes": [
          {
            "quoteId": "Q06",
            "source": "杂阿含经第879经",
            "text": "云何律仪断？若比丘善护眼根，隐密、调伏、进向；如是耳、鼻、舌、身、意根善护、隐密、调伏、进向，是名律仪断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "未生恶令不起・善护六根",
        "paragraphId": "S04-P10",
        "paragraphNumber": 10,
        "lines": [
          "外面的花花世界依然流动，但烦恼的黑色种子，再也找不到缝隙钻进心田。"
        ],
        "quotes": [
          {
            "quoteId": "Q06",
            "source": "杂阿含经第879经",
            "text": "云何律仪断？若比丘善护眼根，隐密、调伏、进向；如是耳、鼻、舌、身、意根善护、隐密、调伏、进向，是名律仪断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "未生恶令不起・善护六根",
        "paragraphId": "S04-P11",
        "paragraphNumber": 11,
        "lines": [
          "这时，我们同样带著渴望清净的「生欲」，运用善护六根的「方便」，"
        ],
        "quotes": [
          {
            "quoteId": "Q05",
            "source": "杂阿含经第877经",
            "text": "云何律仪断？未起恶不善法不起，生欲、方便、精勤、摄受，是名律仪断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "未生恶令不起・善护六根",
        "paragraphId": "S04-P12",
        "paragraphNumber": 12,
        "lines": [
          "付出随时保持觉察的「精勤」，并以「心摄受」让意志维持高度的清明。"
        ],
        "quotes": [
          {
            "quoteId": "Q05",
            "source": "杂阿含经第877经",
            "text": "云何律仪断？未起恶不善法不起，生欲、方便、精勤、摄受，是名律仪断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "未生恶令不起・善护六根",
        "paragraphId": "S04-P13",
        "paragraphNumber": 13,
        "lines": [
          "这就是未生恶令不起的实践。"
        ],
        "quotes": [
          {
            "quoteId": "Q05",
            "source": "杂阿含经第877经",
            "text": "云何律仪断？未起恶不善法不起，生欲、方便、精勤、摄受，是名律仪断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "未生善令起・播种与随护",
        "paragraphId": "S05-P01",
        "paragraphNumber": 1,
        "lines": [
          "四正勤的第三步，是「未生善令生起」。"
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "source": "杂阿含经第877经",
            "text": "云何随护断？未起善法令起，生欲、方便、精勤、摄受，是名随护断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/A747D953-3295-4245-87FE-6FDB70136E39.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "未生善令起・播种与随护",
        "paragraphId": "S05-P02",
        "paragraphNumber": 2,
        "lines": [
          "有些善心，现在也许还不明显。也许我们还不够有耐心、还不太会安住呼吸。"
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "source": "杂阿含经第877经",
            "text": "云何随护断？未起善法令起，生欲、方便、精勤、摄受，是名随护断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/A747D953-3295-4245-87FE-6FDB70136E39.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "未生善令起・播种与随护",
        "paragraphId": "S05-P03",
        "paragraphNumber": 3,
        "lines": [
          "可是没有关系，善法就像种子，只要愿意播下，就有机会发芽。"
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "source": "杂阿含经第877经",
            "text": "云何随护断？未起善法令起，生欲、方便、精勤、摄受，是名随护断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/A747D953-3295-4245-87FE-6FDB70136E39.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "未生善令起・播种与随护",
        "paragraphId": "S05-P04",
        "paragraphNumber": 4,
        "lines": [
          "佛陀提醒："
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "source": "杂阿含经第879经",
            "text": "云何随护断？若比丘于彼彼真实三昧相善守护持，所谓青瘀相、脓相、烂相、坏相、食不尽相，修习守护，不令退没，是名随护断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/A747D953-3295-4245-87FE-6FDB70136E39.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "未生善令起・播种与随护",
        "paragraphId": "S05-P05",
        "paragraphNumber": 5,
        "lines": [
          "我们要善加守护心中那份好不容易得到的平静与定境，绝不让它退失。"
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "source": "杂阿含经第879经",
            "text": "云何随护断？若比丘于彼彼真实三昧相善守护持，所谓青瘀相、脓相、烂相、坏相、食不尽相，修习守护，不令退没，是名随护断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/A747D953-3295-4245-87FE-6FDB70136E39.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "未生善令起・播种与随护",
        "paragraphId": "S05-P06",
        "paragraphNumber": 6,
        "lines": [
          "当小猫把种子放进土里，他启动了四种内在力量："
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "source": "杂阿含经第877经",
            "text": "云何随护断？未起善法令起，生欲、方便、精勤、摄受，是名随护断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/A747D953-3295-4245-87FE-6FDB70136E39.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "未生善令起・播种与随护",
        "paragraphId": "S05-P07",
        "paragraphNumber": 7,
        "lines": [
          "「生欲」，是渴望美好的热情；「方便」，是善护心灵的智慧；"
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "source": "杂阿含经第877经",
            "text": "云何随护断？未起善法令起，生欲、方便、精勤、摄受，是名随护断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/A747D953-3295-4245-87FE-6FDB70136E39.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "未生善令起・播种与随护",
        "paragraphId": "S05-P08",
        "paragraphNumber": 8,
        "lines": [
          "「精勤」，是日复一日的坚持；"
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "source": "杂阿含经第877经",
            "text": "云何随护断？未起善法令起，生欲、方便、精勤、摄受，是名随护断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/A747D953-3295-4245-87FE-6FDB70136E39.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "未生善令起・播种与随护",
        "paragraphId": "S05-P09",
        "paragraphNumber": 9,
        "lines": [
          "而最关键的「心摄受」，就是全然安住当下，"
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "source": "杂阿含经第877经",
            "text": "云何随护断？未起善法令起，生欲、方便、精勤、摄受，是名随护断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/A747D953-3295-4245-87FE-6FDB70136E39.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "未生善令起・播种与随护",
        "paragraphId": "S05-P10",
        "paragraphNumber": 10,
        "lines": [
          "小心翼翼地「随护」著这份得来不易的宁静。"
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "source": "杂阿含经第877经",
            "text": "云何随护断？未起善法令起，生欲、方便、精勤、摄受，是名随护断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/A747D953-3295-4245-87FE-6FDB70136E39.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "未生善令起・播种与随护",
        "paragraphId": "S05-P11",
        "paragraphNumber": 11,
        "lines": [
          "只要用心守护，微小的善良，终将破土而出。"
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "source": "杂阿含经第877经",
            "text": "云何随护断？未起善法令起，生欲、方便、精勤、摄受，是名随护断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/A747D953-3295-4245-87FE-6FDB70136E39.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "已生善令增长・浇花",
        "paragraphId": "S06-P01",
        "paragraphNumber": 1,
        "lines": [
          "四正勤的最后一步，「已生善令增长」。"
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "source": "杂阿含经第877经",
            "text": "云何修断？已起善法增益修习，生欲、方便、精勤、摄受，是为修断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/ABB524ED-47E1-4E5F-9F67-C308209E0B8B.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "已生善令增长・浇花",
        "paragraphId": "S06-P02",
        "paragraphNumber": 2,
        "lines": [
          "我们可以透过持续练习「四念处」，来当作滋养善法的养分。"
        ],
        "quotes": [
          {
            "quoteId": "Q10",
            "source": "杂阿含经第879经",
            "text": "云何修断？若比丘修四念处等，是名修断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/ABB524ED-47E1-4E5F-9F67-C308209E0B8B.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "已生善令增长・浇花",
        "paragraphId": "S06-P03",
        "paragraphNumber": 3,
        "lines": [
          "在这个照顾的过程中，小猫再次投入了强大的内在动能："
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "source": "杂阿含经第877经",
            "text": "云何修断？已起善法增益修习，生欲、方便、精勤、摄受，是为修断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/ABB524ED-47E1-4E5F-9F67-C308209E0B8B.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "已生善令增长・浇花",
        "paragraphId": "S06-P04",
        "paragraphNumber": 4,
        "lines": [
          "渴望花园繁茂的「生欲」、细心照料的「方便」、"
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "source": "杂阿含经第877经",
            "text": "云何修断？已起善法增益修习，生欲、方便、精勤、摄受，是为修断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/ABB524ED-47E1-4E5F-9F67-C308209E0B8B.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "已生善令增长・浇花",
        "paragraphId": "S06-P05",
        "paragraphNumber": 5,
        "lines": [
          "每天不懈的「精勤」，以及全神贯注的「心摄受」。"
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "source": "杂阿含经第877经",
            "text": "云何修断？已起善法增益修习，生欲、方便、精勤、摄受，是为修断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/ABB524ED-47E1-4E5F-9F67-C308209E0B8B.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "已生善令增长・浇花",
        "paragraphId": "S06-P06",
        "paragraphNumber": 6,
        "lines": [
          "但我们在日常生活中，偶然生起的一念慈悲心，"
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "source": "杂阿含经第877经",
            "text": "云何修断？已起善法增益修习，生欲、方便、精勤、摄受，是为修断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/ABB524ED-47E1-4E5F-9F67-C308209E0B8B.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "已生善令增长・浇花",
        "paragraphId": "S06-P07",
        "paragraphNumber": 7,
        "lines": [
          "或是禅坐中一瞬间的平静专注，"
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "source": "杂阿含经第877经",
            "text": "云何修断？已起善法增益修习，生欲、方便、精勤、摄受，是为修断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/ABB524ED-47E1-4E5F-9F67-C308209E0B8B.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "已生善令增长・浇花",
        "paragraphId": "S06-P08",
        "paragraphNumber": 8,
        "lines": [
          "其实都像温室里的幼苗一样，极其脆弱，非常容易退失。"
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "source": "杂阿含经第877经",
            "text": "云何修断？已起善法增益修习，生欲、方便、精勤、摄受，是为修断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/ABB524ED-47E1-4E5F-9F67-C308209E0B8B.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "已生善令增长・浇花",
        "paragraphId": "S06-P09",
        "paragraphNumber": 9,
        "lines": [
          "光是让种子发芽是不够的，接下来更需要精进地去守护它成长。"
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "source": "杂阿含经第877经",
            "text": "云何修断？已起善法增益修习，生欲、方便、精勤、摄受，是为修断。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/ABB524ED-47E1-4E5F-9F67-C308209E0B8B.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "善法成长六阶段",
        "paragraphId": "S07-P01",
        "paragraphNumber": 1,
        "lines": [
          "在小猫悉心照顾下，小花经历了六个阶段的奇妙变化："
        ],
        "quotes": [
          {
            "quoteId": "Q11",
            "source": "相应部 SN49.1",
            "text": "为了已生起的诸善法之存续、不忘失、增大、成满、修习圆满使意欲生起、努力、发动活力、策心、勤奋，比丘们！这是四正勤。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/ChatGPT Image 2026年7月12日 下午06_07_37.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "善法成长六阶段",
        "paragraphId": "S07-P02",
        "paragraphNumber": 2,
        "lines": [
          "第一步，安住在土壤里。让这份微小的平静与善良，安稳地留在内心。"
        ],
        "quotes": [
          {
            "quoteId": "Q11",
            "source": "相应部 SN49.1",
            "text": "为了已生起的诸善法之存续、不忘失、增大、成满、修习圆满使意欲生起、努力、发动活力、策心、勤奋，比丘们！这是四正勤。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/ChatGPT Image 2026年7月12日 下午06_07_37.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "善法成长六阶段",
        "paragraphId": "S07-P03",
        "paragraphNumber": 3,
        "lines": [
          "第二步，挺过风雨不消失。"
        ],
        "quotes": [
          {
            "quoteId": "Q11",
            "source": "相应部 SN49.1",
            "text": "为了已生起的诸善法之存续、不忘失、增大、成满、修习圆满使意欲生起、努力、发动活力、策心、勤奋，比丘们！这是四正勤。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/ChatGPT Image 2026年7月12日 下午06_07_37.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "善法成长六阶段",
        "paragraphId": "S07-P04",
        "paragraphNumber": 4,
        "lines": [
          "时时保持觉察，像保护幼苗一样，不让世俗的杂念把它轻易吹熄。"
        ],
        "quotes": [
          {
            "quoteId": "Q11",
            "source": "相应部 SN49.1",
            "text": "为了已生起的诸善法之存续、不忘失、增大、成满、修习圆满使意欲生起、努力、发动活力、策心、勤奋，比丘们！这是四正勤。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/ChatGPT Image 2026年7月12日 下午06_07_37.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "善法成长六阶段",
        "paragraphId": "S07-P05",
        "paragraphNumber": 5,
        "lines": [
          "第三步，体积渐渐增加。让这份美好的状态在心中累积，变得越来越深厚。"
        ],
        "quotes": [
          {
            "quoteId": "Q11",
            "source": "相应部 SN49.1",
            "text": "为了已生起的诸善法之存续、不忘失、增大、成满、修习圆满使意欲生起、努力、发动活力、策心、勤奋，比丘们！这是四正勤。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/ChatGPT Image 2026年7月12日 下午06_07_37.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "善法成长六阶段",
        "paragraphId": "S07-P06",
        "paragraphNumber": 6,
        "lines": [
          "第四步，叶片向外扩大。"
        ],
        "quotes": [
          {
            "quoteId": "Q11",
            "source": "相应部 SN49.1",
            "text": "为了已生起的诸善法之存续、不忘失、增大、成满、修习圆满使意欲生起、努力、发动活力、策心、勤奋，比丘们！这是四正勤。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/ChatGPT Image 2026年7月12日 下午06_07_37.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "善法成长六阶段",
        "paragraphId": "S07-P07",
        "paragraphNumber": 7,
        "lines": [
          "将这份慈悲与专注扩展到日常的每一个角落，影响身边的人。"
        ],
        "quotes": [
          {
            "quoteId": "Q11",
            "source": "相应部 SN49.1",
            "text": "为了已生起的诸善法之存续、不忘失、增大、成满、修习圆满使意欲生起、努力、发动活力、策心、勤奋，比丘们！这是四正勤。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/ChatGPT Image 2026年7月12日 下午06_07_37.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "善法成长六阶段",
        "paragraphId": "S07-P08",
        "paragraphNumber": 8,
        "lines": [
          "第五步，经过持续的修习，让它从偶然的体验变成一种稳定的生命状态。"
        ],
        "quotes": [
          {
            "quoteId": "Q11",
            "source": "相应部 SN49.1",
            "text": "为了已生起的诸善法之存续、不忘失、增大、成满、修习圆满使意欲生起、努力、发动活力、策心、勤奋，比丘们！这是四正勤。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/ChatGPT Image 2026年7月12日 下午06_07_37.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "善法成长六阶段",
        "paragraphId": "S07-P09",
        "paragraphNumber": 9,
        "lines": [
          "第六步，这份善法将开出最丰硕的解脱果实，彻底转化我们的生命。"
        ],
        "quotes": [
          {
            "quoteId": "Q11",
            "source": "相应部 SN49.1",
            "text": "为了已生起的诸善法之存续、不忘失、增大、成满、修习圆满使意欲生起、努力、发动活力、策心、勤奋，比丘们！这是四正勤。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/ChatGPT Image 2026年7月12日 下午06_07_37.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "自知之明・照镜",
        "paragraphId": "S08-P01",
        "paragraphNumber": 1,
        "lines": [
          "经典给我们的，是一幅指南，而不是唯一的标准。"
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "source": "中阿含经 秽品住法经",
            "text": "若比丘观时，则知我多行增伺、瞋恚心、睡眠缠、掉贡高、疑惑、身诤、秽污心、不信、懈怠、无念、无定，多行恶慧者，彼比丘欲灭此恶不善法故，便以速求方便，学极精勤，正念正智，忍不令退。犹人为火烧头、烧衣，急求方便救头、救衣。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/E7010D9C-D875-4097-AC79-826166BD098A.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "自知之明・照镜",
        "paragraphId": "S08-P02",
        "paragraphNumber": 2,
        "lines": [
          "另一种四正勤的实践方式，那就是在修行中保持「自知之明」。"
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "source": "中阿含经 秽品住法经",
            "text": "若比丘观时，则知我多行增伺、瞋恚心、睡眠缠、掉贡高、疑惑、身诤、秽污心、不信、懈怠、无念、无定，多行恶慧者，彼比丘欲灭此恶不善法故，便以速求方便，学极精勤，正念正智，忍不令退。犹人为火烧头、烧衣，急求方便救头、救衣。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/E7010D9C-D875-4097-AC79-826166BD098A.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "自知之明・照镜",
        "paragraphId": "S08-P03",
        "paragraphNumber": 3,
        "lines": [
          "小猫在花园里放了一面清澈的镜子。"
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "source": "中阿含经 秽品住法经",
            "text": "若比丘观时，则知我多行增伺、瞋恚心、睡眠缠、掉贡高、疑惑、身诤、秽污心、不信、懈怠、无念、无定，多行恶慧者，彼比丘欲灭此恶不善法故，便以速求方便，学极精勤，正念正智，忍不令退。犹人为火烧头、烧衣，急求方便救头、救衣。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/E7010D9C-D875-4097-AC79-826166BD098A.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "自知之明・照镜",
        "paragraphId": "S08-P04",
        "paragraphNumber": 4,
        "lines": [
          "他清楚看见自己现在有哪些五盖烦恼的黑云，"
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "source": "中阿含经 秽品住法经",
            "text": "若比丘观时，则知我多行增伺、瞋恚心、睡眠缠、掉贡高、疑惑、身诤、秽污心、不信、懈怠、无念、无定，多行恶慧者，彼比丘欲灭此恶不善法故，便以速求方便，学极精勤，正念正智，忍不令退。犹人为火烧头、烧衣，急求方便救头、救衣。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/E7010D9C-D875-4097-AC79-826166BD098A.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "自知之明・照镜",
        "paragraphId": "S08-P05",
        "paragraphNumber": 5,
        "lines": [
          "也清楚看见自己正拥有著哪些善法的小花。"
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "source": "中阿含经 秽品住法经",
            "text": "若比丘观时，则知我多行增伺、瞋恚心、睡眠缠、掉贡高、疑惑、身诤、秽污心、不信、懈怠、无念、无定，多行恶慧者，彼比丘欲灭此恶不善法故，便以速求方便，学极精勤，正念正智，忍不令退。犹人为火烧头、烧衣，急求方便救头、救衣。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/E7010D9C-D875-4097-AC79-826166BD098A.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "自知之明・照镜",
        "paragraphId": "S08-P06",
        "paragraphNumber": 6,
        "lines": [
          "当看清了五盖烦恼的模样，就运用正念与正智，挑选合适的方法灭去；"
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "source": "中阿含经 秽品住法经",
            "text": "若比丘观时，则知我多行增伺、瞋恚心、睡眠缠、掉贡高、疑惑、身诤、秽污心、不信、懈怠、无念、无定，多行恶慧者，彼比丘欲灭此恶不善法故，便以速求方便，学极精勤，正念正智，忍不令退。犹人为火烧头、烧衣，急求方便救头、救衣。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/E7010D9C-D875-4097-AC79-826166BD098A.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "自知之明・照镜",
        "paragraphId": "S08-P07",
        "paragraphNumber": 7,
        "lines": [
          "当看到善法的萌芽，就继续精进地让它不退转。"
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "source": "中阿含经 秽品住法经",
            "text": "若比丘观时，则知我多行增伺、瞋恚心、睡眠缠、掉贡高、疑惑、身诤、秽污心、不信、懈怠、无念、无定，多行恶慧者，彼比丘欲灭此恶不善法故，便以速求方便，学极精勤，正念正智，忍不令退。犹人为火烧头、烧衣，急求方便救头、救衣。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/E7010D9C-D875-4097-AC79-826166BD098A.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "自知之明・照镜",
        "paragraphId": "S08-P08",
        "paragraphNumber": 8,
        "lines": [
          "无论是哪一种实践方法，核心都在于「精勤不退、正念与正智」。"
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "source": "中阿含经 秽品住法经",
            "text": "若比丘观时，则知我多行增伺、瞋恚心、睡眠缠、掉贡高、疑惑、身诤、秽污心、不信、懈怠、无念、无定，多行恶慧者，彼比丘欲灭此恶不善法故，便以速求方便，学极精勤，正念正智，忍不令退。犹人为火烧头、烧衣，急求方便救头、救衣。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/E7010D9C-D875-4097-AC79-826166BD098A.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S09",
        "title": "调琴・中道精进",
        "paragraphId": "S09-P01",
        "paragraphNumber": 1,
        "lines": [
          "既然要精进，是不是代表每天都要拼命，一刻都不能休息？"
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "source": "杂阿含经第254经",
            "text": "精进太急，增其掉悔，精进太缓，令人懈怠，是故汝当平等修习摄受，莫著、莫放逸、莫取相。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/7BE74676-33B3-4D55-9E80-FABA537C37E9.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S09",
        "title": "调琴・中道精进",
        "paragraphId": "S09-P02",
        "paragraphNumber": 2,
        "lines": [
          "佛陀曾用「弹琴」的比喻提醒我们："
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "source": "杂阿含经第254经",
            "text": "精进太急，增其掉悔，精进太缓，令人懈怠，是故汝当平等修习摄受，莫著、莫放逸、莫取相。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/7BE74676-33B3-4D55-9E80-FABA537C37E9.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S09",
        "title": "调琴・中道精进",
        "paragraphId": "S09-P03",
        "paragraphNumber": 3,
        "lines": [
          "琴弦绷得太紧，弦会断掉；调得太松，又弹不出声音。"
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "source": "杂阿含经第254经",
            "text": "精进太急，增其掉悔，精进太缓，令人懈怠，是故汝当平等修习摄受，莫著、莫放逸、莫取相。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/7BE74676-33B3-4D55-9E80-FABA537C37E9.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S09",
        "title": "调琴・中道精进",
        "paragraphId": "S09-P04",
        "paragraphNumber": 4,
        "lines": [
          "唯有不紧不松，才能奏出最美妙的乐章。"
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "source": "杂阿含经第254经",
            "text": "精进太急，增其掉悔，精进太缓，令人懈怠，是故汝当平等修习摄受，莫著、莫放逸、莫取相。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/7BE74676-33B3-4D55-9E80-FABA537C37E9.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S09",
        "title": "调琴・中道精进",
        "paragraphId": "S09-P05",
        "paragraphNumber": 5,
        "lines": [
          "修行也是一样的。"
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "source": "杂阿含经第254经",
            "text": "精进太急，增其掉悔，精进太缓，令人懈怠，是故汝当平等修习摄受，莫著、莫放逸、莫取相。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/7BE74676-33B3-4D55-9E80-FABA537C37E9.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S09",
        "title": "调琴・中道精进",
        "paragraphId": "S09-P06",
        "paragraphNumber": 6,
        "lines": [
          "用力过猛，心会变得焦虑浮躁；太过懈怠，心又会陷入昏沉退步。"
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "source": "杂阿含经第254经",
            "text": "精进太急，增其掉悔，精进太缓，令人懈怠，是故汝当平等修习摄受，莫著、莫放逸、莫取相。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/7BE74676-33B3-4D55-9E80-FABA537C37E9.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S09",
        "title": "调琴・中道精进",
        "paragraphId": "S09-P07",
        "paragraphNumber": 7,
        "lines": [
          "这就是四正勤的核心智慧：「中道精进」。"
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "source": "杂阿含经第254经",
            "text": "精进太急，增其掉悔，精进太缓，令人懈怠，是故汝当平等修习摄受，莫著、莫放逸、莫取相。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/7BE74676-33B3-4D55-9E80-FABA537C37E9.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S09",
        "title": "调琴・中道精进",
        "paragraphId": "S09-P08",
        "paragraphNumber": 8,
        "lines": [
          "我们的修行可以顺著心灵的节奏，找到最舒服的平衡点。"
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "source": "杂阿含经第254经",
            "text": "精进太急，增其掉悔，精进太缓，令人懈怠，是故汝当平等修习摄受，莫著、莫放逸、莫取相。",
            "relation": "原片下方引文",
            "originalRelation": "原片下方引文"
          }
        ],
        "image": "../../docs/right-effort/assets/7BE74676-33B3-4D55-9E80-FABA537C37E9.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "四正勤总结",
        "paragraphId": "S10-P01",
        "paragraphNumber": 1,
        "lines": [
          "心弦调好了，于是小船就能顺著恒河的势头，自然流向涅槃的平静大海。"
        ],
        "quotes": [],
        "image": "../../docs/right-effort/assets/6FEE22D5-C7AA-476E-810C-DDE063530A82.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S11",
        "title": "片尾阅读说明",
        "lines": [
          "本绘本所呈现的内容，系根据《阿含经》所制作。",
          "为了让读者更亲近佛法，我们以图文并茂的方式，用白话语言说明经意。",
          "然而，绘本的诠释难免简略，无法完全涵盖原经的深义。",
          "本篇亦参照《相应部》四正勤相应；解读仍请以原经文为准。",
          "我们诚挚地鼓励读者参阅原经文，细细品味佛陀的智慧与慈悲，",
          "也希望这本绘本能成为您走入经藏的起点。"
        ],
        "quotes": [],
        "image": null,
        "dimensions": null,
        "afterword": true
      }
    ],
    "stringMap": {
      "① 存續／安住": "① 存续／安住",
      "① 生欲\n點燃內心的火花": "① 生欲\n点燃内心的火花",
      "② 不消失／不忘失": "② 不消失／不忘失",
      "② 方便\n尋找智慧的工具": "② 方便\n寻找智慧的工具",
      "③ 增加": "③ 增加",
      "③ 精勤\n滴下汗水的\n主動投入": "③ 精勤\n滴下汗水的\n主动投入",
      "④ 心攝受\n收攝身心的\n全然安住": "④ 心摄受\n收摄身心的\n全然安住",
      "④ 擴大／廣大": "④ 扩大／广大",
      "⑤ 修習": "⑤ 修习",
      "⑥ 圓滿": "⑥ 圆满",
      "不消失／不忘失": "不消失／不忘失",
      "不淨觀": "不净观",
      "修習": "修习",
      "八正道": "八正道",
      "啊！\n原來可以\n這樣做！": "啊！\n原来可以\n这样做！",
      "四念處": "四念处",
      "圓滿": "圆满",
      "增加": "增加",
      "存續／安住": "存续／安住",
      "已生善令增長": "已生善令增长",
      "已生惡令滅": "已生恶令灭",
      "已生惡法，願它止息。\n未生惡法，願它不生。\n未生善法，願它生起。\n已生善法，願它增長。": "已生恶法，愿它止息。\n未生恶法，愿它不生。\n未生善法，愿它生起。\n已生善法，愿它增长。",
      "心攝受": "心摄受",
      "意": "意",
      "我一定要\n讓這裡\n變得清淨！": "我一定要\n让这里\n变得清净！",
      "擴大／廣大": "扩大／广大",
      "方便": "方便",
      "方便實修": "方便实修",
      "未生善令起": "未生善令起",
      "未生惡令不起": "未生恶令不起",
      "生欲": "生欲",
      "眼": "眼",
      "精勤": "精勤",
      "耳": "耳",
      "舌": "舌",
      "觀息觀": "观息观",
      "身": "身",
      "鼻": "鼻"
    },
    "sceneTitles": {
      "S01": "精进之帆",
      "S02": "依戒为地・已生恶令灭",
      "S03": "生欲・方便・精勤・心摄受",
      "S04": "未生恶令不起・善护六根",
      "S05": "未生善令起・播种与随护",
      "S06": "已生善令增长・浇花",
      "S07": "善法成长六阶段",
      "S08": "自知之明・照镜",
      "S09": "调琴・中道精进",
      "S10": "四正勤总结",
      "S11": "片尾阅读说明"
    },
    "artworkDescriptions": {
      "S01": "精进之帆",
      "S02": "依戒为地・已生恶令灭",
      "S03": "生欲・方便・精勤・心摄受",
      "S04": "未生恶令不起・善护六根",
      "S05": "未生善令起・播种与随护",
      "S06": "已生善令增长・浇花",
      "S07": "善法成长六阶段",
      "S08": "自知之明・照镜",
      "S09": "调琴・中道精进",
      "S10": "四正勤总结",
      "S11": "片尾阅读说明"
    }
  },
  "en": {
    "title": "四正勤",
    "layout": "caption-art-scripture",
    "scenes": [
      {
        "id": "S01",
        "title": "精進之帆",
        "image": "assets/6FEE22D5-C7AA-476E-810C-DDE063530A82.png",
        "alt": "精進之帆",
        "dimensions": [
          1672,
          941
        ],
        "start": 0,
        "artOverlay": [],
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S02",
        "title": "依戒為地・已生惡令滅",
        "image": "assets/AA4E59DD-52E0-47FC-9AEF-5A0CBB85A8FE.png",
        "alt": "依戒為地・已生惡令滅",
        "dimensions": [
          1672,
          941
        ],
        "start": 6,
        "artOverlay": [
          {
            "text": "已生惡令滅",
            "leftPct": 65.0,
            "topPct": 15.0,
            "widthPct": 30.0,
            "color": "black",
            "fontSizeCqw": 5.0,
            "anchor": "top-left",
            "align": "center",
            "lineHeight": 1.2
          }
        ],
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S03",
        "title": "生欲・方便・精勤・心攝受",
        "image": "assets/0507CC6D-38A3-4516-90D4-B85D90098B32.png",
        "alt": "生欲・方便・精勤・心攝受",
        "dimensions": [
          1672,
          941
        ],
        "start": 13,
        "artOverlay": [],
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S04",
        "title": "未生惡令不起・善護六根",
        "image": "assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "alt": "未生惡令不起・善護六根",
        "dimensions": [
          1672,
          941
        ],
        "start": 21,
        "artOverlay": [
          {
            "text": "未生惡令不起",
            "leftPct": 32.0,
            "topPct": 72.0,
            "widthPct": 36.0,
            "color": "black",
            "fontSizeCqw": 5.0,
            "anchor": "top-left",
            "align": "center",
            "lineHeight": 1.2
          }
        ],
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S05",
        "title": "未生善令起・播種與隨護",
        "image": "assets/A747D953-3295-4245-87FE-6FDB70136E39.png",
        "alt": "未生善令起・播種與隨護",
        "dimensions": [
          1672,
          941
        ],
        "start": 34,
        "artOverlay": [
          {
            "text": "未生善令起",
            "leftPct": 39.0,
            "topPct": 60.0,
            "widthPct": 30.0,
            "color": "black",
            "fontSizeCqw": 5.0,
            "anchor": "top-left",
            "align": "center",
            "lineHeight": 1.2
          }
        ],
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S06",
        "title": "已生善令增長・澆花",
        "image": "assets/ABB524ED-47E1-4E5F-9F67-C308209E0B8B.png",
        "alt": "已生善令增長・澆花",
        "dimensions": [
          1672,
          941
        ],
        "start": 45,
        "artOverlay": [
          {
            "text": "已生善令增長",
            "leftPct": 43.0,
            "topPct": 47.0,
            "widthPct": 36.0,
            "color": "black",
            "fontSizeCqw": 5.0,
            "anchor": "top-left",
            "align": "center",
            "lineHeight": 1.2
          }
        ],
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S07",
        "title": "善法成長六階段",
        "image": "assets/ChatGPT Image 2026年7月12日 下午06_07_37.png",
        "alt": "善法成長六階段",
        "dimensions": [
          1672,
          941
        ],
        "start": 54,
        "artOverlay": [],
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S08",
        "title": "自知之明・照鏡",
        "image": "assets/E7010D9C-D875-4097-AC79-826166BD098A.png",
        "alt": "自知之明・照鏡",
        "dimensions": [
          1672,
          941
        ],
        "start": 63,
        "artOverlay": [],
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S09",
        "title": "調琴・中道精進",
        "image": "assets/7BE74676-33B3-4D55-9E80-FABA537C37E9.png",
        "alt": "調琴・中道精進",
        "dimensions": [
          1672,
          941
        ],
        "start": 71,
        "artOverlay": [],
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S10",
        "title": "四正勤總結",
        "image": "assets/6FEE22D5-C7AA-476E-810C-DDE063530A82.png",
        "alt": "四正勤總結",
        "dimensions": [
          1672,
          941
        ],
        "start": 79,
        "artOverlay": [
          {
            "text": "已生惡法，願它止息。\n未生惡法，願它不生。\n未生善法，願它生起。\n已生善法，願它增長。",
            "leftPct": 24.0,
            "topPct": 29.0,
            "widthPct": 56.0,
            "color": "white",
            "fontSizeCqw": 5.0,
            "anchor": "top-left",
            "align": "center",
            "lineHeight": 1.5
          }
        ],
        "darkOverlayOpacity": 0.6,
        "summaryRows": []
      },
      {
        "id": "S11",
        "title": "片尾閱讀說明",
        "image": null,
        "alt": "片尾閱讀說明",
        "dimensions": null,
        "start": 80,
        "artOverlay": [],
        "darkOverlayOpacity": 0,
        "summaryRows": []
      }
    ],
    "pages": [
      {
        "scene": "S01",
        "title": "The Sail of Effort",
        "paragraphId": "S01-P01",
        "paragraphNumber": 1,
        "lines": [
          "In the gentle light of the four kinds of mindfulness meditation, we learned to observe our own body and mind."
        ],
        "quotes": [
          {
            "quoteId": "Q01",
            "source": "SN 49.1–12 · Sloping East, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "text": "The Ganges River slants, slopes, and inclines to the east. In the same way, a mendicant who develops and cultivates the four right efforts slants, slopes, and inclines to extinguishment.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "相應部 SN49.1",
            "originalRelation": "原片下方引文",
            "originalText": "猶如恆河是傾向東的、斜向東的、坡斜向東的。同樣的，比丘們！修習四正勤、多作四正勤的比丘是傾向涅槃的、斜向涅槃的、坡斜向涅槃的。",
            "originalChineseText": "猶如恆河是傾向東的、斜向東的、坡斜向東的。同樣的，比丘們！修習四正勤、多作四正勤的比丘是傾向涅槃的、斜向涅槃的、坡斜向涅槃的。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "相應部 SN49.1",
            "originalSourceHref": "../#Q01",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "SN 49.1–12 · Sloping East, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "sourceHref": "https://suttacentral.net/sn49.1-12/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/6FEE22D5-C7AA-476E-810C-DDE063530A82.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 0
      },
      {
        "scene": "S01",
        "title": "The Sail of Effort",
        "paragraphId": "S01-P02",
        "paragraphNumber": 2,
        "lines": [
          "Yet without the strength to move forward, our practice may become stagnant, drowsy, or blindly restless."
        ],
        "quotes": [
          {
            "quoteId": "Q01",
            "source": "SN 49.1–12 · Sloping East, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "text": "The Ganges River slants, slopes, and inclines to the east. In the same way, a mendicant who develops and cultivates the four right efforts slants, slopes, and inclines to extinguishment.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "相應部 SN49.1",
            "originalRelation": "原片下方引文",
            "originalText": "猶如恆河是傾向東的、斜向東的、坡斜向東的。同樣的，比丘們！修習四正勤、多作四正勤的比丘是傾向涅槃的、斜向涅槃的、坡斜向涅槃的。",
            "originalChineseText": "猶如恆河是傾向東的、斜向東的、坡斜向東的。同樣的，比丘們！修習四正勤、多作四正勤的比丘是傾向涅槃的、斜向涅槃的、坡斜向涅槃的。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "相應部 SN49.1",
            "originalSourceHref": "../#Q01",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "SN 49.1–12 · Sloping East, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "sourceHref": "https://suttacentral.net/sn49.1-12/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/6FEE22D5-C7AA-476E-810C-DDE063530A82.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 1
      },
      {
        "scene": "S01",
        "title": "The Sail of Effort",
        "paragraphId": "S01-P03",
        "paragraphNumber": 3,
        "lines": [
          "At such times, we need to start the engine within us: the four right efforts."
        ],
        "quotes": [
          {
            "quoteId": "Q01",
            "source": "SN 49.1–12 · Sloping East, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "text": "The Ganges River slants, slopes, and inclines to the east. In the same way, a mendicant who develops and cultivates the four right efforts slants, slopes, and inclines to extinguishment.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "相應部 SN49.1",
            "originalRelation": "原片下方引文",
            "originalText": "猶如恆河是傾向東的、斜向東的、坡斜向東的。同樣的，比丘們！修習四正勤、多作四正勤的比丘是傾向涅槃的、斜向涅槃的、坡斜向涅槃的。",
            "originalChineseText": "猶如恆河是傾向東的、斜向東的、坡斜向東的。同樣的，比丘們！修習四正勤、多作四正勤的比丘是傾向涅槃的、斜向涅槃的、坡斜向涅槃的。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "相應部 SN49.1",
            "originalSourceHref": "../#Q01",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "SN 49.1–12 · Sloping East, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "sourceHref": "https://suttacentral.net/sn49.1-12/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/6FEE22D5-C7AA-476E-810C-DDE063530A82.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 2
      },
      {
        "scene": "S01",
        "title": "The Sail of Effort",
        "paragraphId": "S01-P04",
        "paragraphNumber": 4,
        "lines": [
          "Like the mighty Ganges, following the contours of the earth from high ground to low, sloping eastward all the way to the sea,"
        ],
        "quotes": [
          {
            "quoteId": "Q01",
            "source": "SN 49.1–12 · Sloping East, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "text": "The Ganges River slants, slopes, and inclines to the east. In the same way, a mendicant who develops and cultivates the four right efforts slants, slopes, and inclines to extinguishment.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "相應部 SN49.1",
            "originalRelation": "原片下方引文",
            "originalText": "猶如恆河是傾向東的、斜向東的、坡斜向東的。同樣的，比丘們！修習四正勤、多作四正勤的比丘是傾向涅槃的、斜向涅槃的、坡斜向涅槃的。",
            "originalChineseText": "猶如恆河是傾向東的、斜向東的、坡斜向東的。同樣的，比丘們！修習四正勤、多作四正勤的比丘是傾向涅槃的、斜向涅槃的、坡斜向涅槃的。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "相應部 SN49.1",
            "originalSourceHref": "../#Q01",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "SN 49.1–12 · Sloping East, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "sourceHref": "https://suttacentral.net/sn49.1-12/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/6FEE22D5-C7AA-476E-810C-DDE063530A82.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 3
      },
      {
        "scene": "S01",
        "title": "The Sail of Effort",
        "paragraphId": "S01-P05",
        "paragraphNumber": 5,
        "lines": [
          "when we raise the sail of the four right efforts,"
        ],
        "quotes": [
          {
            "quoteId": "Q01",
            "source": "SN 49.1–12 · Sloping East, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "text": "The Ganges River slants, slopes, and inclines to the east. In the same way, a mendicant who develops and cultivates the four right efforts slants, slopes, and inclines to extinguishment.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "相應部 SN49.1",
            "originalRelation": "原片下方引文",
            "originalText": "猶如恆河是傾向東的、斜向東的、坡斜向東的。同樣的，比丘們！修習四正勤、多作四正勤的比丘是傾向涅槃的、斜向涅槃的、坡斜向涅槃的。",
            "originalChineseText": "猶如恆河是傾向東的、斜向東的、坡斜向東的。同樣的，比丘們！修習四正勤、多作四正勤的比丘是傾向涅槃的、斜向涅槃的、坡斜向涅槃的。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "相應部 SN49.1",
            "originalSourceHref": "../#Q01",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "SN 49.1–12 · Sloping East, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "sourceHref": "https://suttacentral.net/sn49.1-12/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/6FEE22D5-C7AA-476E-810C-DDE063530A82.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 4
      },
      {
        "scene": "S01",
        "title": "The Sail of Effort",
        "paragraphId": "S01-P06",
        "paragraphNumber": 6,
        "lines": [
          "our minds, too, will naturally flow toward the far shore of extinguishment: profound peace and freedom."
        ],
        "quotes": [
          {
            "quoteId": "Q01",
            "source": "SN 49.1–12 · Sloping East, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "text": "The Ganges River slants, slopes, and inclines to the east. In the same way, a mendicant who develops and cultivates the four right efforts slants, slopes, and inclines to extinguishment.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "相應部 SN49.1",
            "originalRelation": "原片下方引文",
            "originalText": "猶如恆河是傾向東的、斜向東的、坡斜向東的。同樣的，比丘們！修習四正勤、多作四正勤的比丘是傾向涅槃的、斜向涅槃的、坡斜向涅槃的。",
            "originalChineseText": "猶如恆河是傾向東的、斜向東的、坡斜向東的。同樣的，比丘們！修習四正勤、多作四正勤的比丘是傾向涅槃的、斜向涅槃的、坡斜向涅槃的。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "相應部 SN49.1",
            "originalSourceHref": "../#Q01",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "SN 49.1–12 · Sloping East, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "sourceHref": "https://suttacentral.net/sn49.1-12/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/6FEE22D5-C7AA-476E-810C-DDE063530A82.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 5
      },
      {
        "scene": "S02",
        "title": "Ethics as the Ground: Giving Up What Has Arisen",
        "paragraphId": "S02-P01",
        "paragraphNumber": 1,
        "lines": [
          "The Buddha taught that all the work in the world that requires strength must depend on the solid earth."
        ],
        "quotes": [
          {
            "quoteId": "Q02",
            "source": "SN 49.23–34 · Hard Work, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "text": "“Mendicants, all the hard work that gets done depends on the earth and is grounded on the earth. In the same way, a mendicant develops and cultivates the four right efforts depending on and grounded on ethics.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "相應部 SN49.23–24",
            "originalRelation": "原片下方引文",
            "originalText": "猶如凡任何應該被力量作的工作被作，它們全部依止土地後，住立於土地後，這樣，這些應該被力量作的工作被作。同樣的，比丘們！比丘依止戒後，住立於戒後，修習四正勤、多作四正勤。",
            "originalChineseText": "猶如凡任何應該被力量作的工作被作，它們全部依止土地後，住立於土地後，這樣，這些應該被力量作的工作被作。同樣的，比丘們！比丘依止戒後，住立於戒後，修習四正勤、多作四正勤。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "相應部 SN49.23–24",
            "originalSourceHref": "../#Q02",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "SN 49.23–34 · Hard Work, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "sourceHref": "https://suttacentral.net/sn49.23-34/en/sujato",
            "comparisonNote": "SuttaCentral publishes SN49.23–34 as a grouped text; the earth-and-ethics passage appears in that group.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/AA4E59DD-52E0-47FC-9AEF-5A0CBB85A8FE.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 6
      },
      {
        "scene": "S02",
        "title": "Ethics as the Ground: Giving Up What Has Arisen",
        "paragraphId": "S02-P02",
        "paragraphNumber": 2,
        "lines": [
          "In the same way, tending the garden of our minds requires a foundation in ethical conduct."
        ],
        "quotes": [
          {
            "quoteId": "Q02",
            "source": "SN 49.23–34 · Hard Work, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "text": "“Mendicants, all the hard work that gets done depends on the earth and is grounded on the earth. In the same way, a mendicant develops and cultivates the four right efforts depending on and grounded on ethics.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "相應部 SN49.23–24",
            "originalRelation": "原片下方引文",
            "originalText": "猶如凡任何應該被力量作的工作被作，它們全部依止土地後，住立於土地後，這樣，這些應該被力量作的工作被作。同樣的，比丘們！比丘依止戒後，住立於戒後，修習四正勤、多作四正勤。",
            "originalChineseText": "猶如凡任何應該被力量作的工作被作，它們全部依止土地後，住立於土地後，這樣，這些應該被力量作的工作被作。同樣的，比丘們！比丘依止戒後，住立於戒後，修習四正勤、多作四正勤。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "相應部 SN49.23–24",
            "originalSourceHref": "../#Q02",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "SN 49.23–34 · Hard Work, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "sourceHref": "https://suttacentral.net/sn49.23-34/en/sujato",
            "comparisonNote": "SuttaCentral publishes SN49.23–34 as a grouped text; the earth-and-ethics passage appears in that group.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/AA4E59DD-52E0-47FC-9AEF-5A0CBB85A8FE.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 7
      },
      {
        "scene": "S02",
        "title": "Ethics as the Ground: Giving Up What Has Arisen",
        "paragraphId": "S02-P03",
        "paragraphNumber": 3,
        "lines": [
          "Keeping the precepts prepares the firmest, purest soil within us."
        ],
        "quotes": [
          {
            "quoteId": "Q02",
            "source": "SN 49.23–34 · Hard Work, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "text": "“Mendicants, all the hard work that gets done depends on the earth and is grounded on the earth. In the same way, a mendicant develops and cultivates the four right efforts depending on and grounded on ethics.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "相應部 SN49.23–24",
            "originalRelation": "原片下方引文",
            "originalText": "猶如凡任何應該被力量作的工作被作，它們全部依止土地後，住立於土地後，這樣，這些應該被力量作的工作被作。同樣的，比丘們！比丘依止戒後，住立於戒後，修習四正勤、多作四正勤。",
            "originalChineseText": "猶如凡任何應該被力量作的工作被作，它們全部依止土地後，住立於土地後，這樣，這些應該被力量作的工作被作。同樣的，比丘們！比丘依止戒後，住立於戒後，修習四正勤、多作四正勤。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "相應部 SN49.23–24",
            "originalSourceHref": "../#Q02",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "SN 49.23–34 · Hard Work, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "sourceHref": "https://suttacentral.net/sn49.23-34/en/sujato",
            "comparisonNote": "SuttaCentral publishes SN49.23–34 as a grouped text; the earth-and-ethics passage appears in that group.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/AA4E59DD-52E0-47FC-9AEF-5A0CBB85A8FE.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 8
      },
      {
        "scene": "S02",
        "title": "Ethics as the Ground: Giving Up What Has Arisen",
        "paragraphId": "S02-P04",
        "paragraphNumber": 4,
        "lines": [
          "With this ground beneath us, we can begin the first of the four right efforts."
        ],
        "quotes": [
          {
            "quoteId": "Q02",
            "source": "SN 49.23–34 · Hard Work, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "text": "“Mendicants, all the hard work that gets done depends on the earth and is grounded on the earth. In the same way, a mendicant develops and cultivates the four right efforts depending on and grounded on ethics.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "相應部 SN49.23–24",
            "originalRelation": "原片下方引文",
            "originalText": "猶如凡任何應該被力量作的工作被作，它們全部依止土地後，住立於土地後，這樣，這些應該被力量作的工作被作。同樣的，比丘們！比丘依止戒後，住立於戒後，修習四正勤、多作四正勤。",
            "originalChineseText": "猶如凡任何應該被力量作的工作被作，它們全部依止土地後，住立於土地後，這樣，這些應該被力量作的工作被作。同樣的，比丘們！比丘依止戒後，住立於戒後，修習四正勤、多作四正勤。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "相應部 SN49.23–24",
            "originalSourceHref": "../#Q02",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "SN 49.23–34 · Hard Work, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "sourceHref": "https://suttacentral.net/sn49.23-34/en/sujato",
            "comparisonNote": "SuttaCentral publishes SN49.23–34 as a grouped text; the earth-and-ethics passage appears in that group.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/AA4E59DD-52E0-47FC-9AEF-5A0CBB85A8FE.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 9
      },
      {
        "scene": "S02",
        "title": "Ethics as the Ground: Giving Up What Has Arisen",
        "paragraphId": "S02-P05",
        "paragraphNumber": 5,
        "lines": [
          "We thoroughly uproot the unskillful qualities that have already arisen."
        ],
        "quotes": [
          {
            "quoteId": "Q03",
            "source": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that bad, unskillful qualities that have arisen are given up.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第877經",
            "originalRelation": "原片下方引文",
            "originalText": "云何為斷斷？謂比丘已起惡不善法斷，生欲、方便、精勤、心攝受，是為斷斷。",
            "originalChineseText": "云何為斷斷？謂比丘已起惡不善法斷，生欲、方便、精勤、心攝受，是為斷斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第877經",
            "originalSourceHref": "../#Q03",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "sourceHref": "https://suttacentral.net/an4.13/en/sujato",
            "comparisonNote": "The Chinese SA877 classification and the Pāli formula are presented as distinct witnesses; this is the corresponding effort to give up arisen unskillful qualities.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/AA4E59DD-52E0-47FC-9AEF-5A0CBB85A8FE.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 10
      },
      {
        "scene": "S02",
        "title": "Ethics as the Ground: Giving Up What Has Arisen",
        "paragraphId": "S02-P06",
        "paragraphNumber": 6,
        "lines": [
          "Look! A dark, thorny weed has sprung up in the garden without our noticing."
        ],
        "quotes": [
          {
            "quoteId": "Q03",
            "source": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that bad, unskillful qualities that have arisen are given up.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第877經",
            "originalRelation": "原片下方引文",
            "originalText": "云何為斷斷？謂比丘已起惡不善法斷，生欲、方便、精勤、心攝受，是為斷斷。",
            "originalChineseText": "云何為斷斷？謂比丘已起惡不善法斷，生欲、方便、精勤、心攝受，是為斷斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第877經",
            "originalSourceHref": "../#Q03",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "sourceHref": "https://suttacentral.net/an4.13/en/sujato",
            "comparisonNote": "The Chinese SA877 classification and the Pāli formula are presented as distinct witnesses; this is the corresponding effort to give up arisen unskillful qualities.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/AA4E59DD-52E0-47FC-9AEF-5A0CBB85A8FE.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 11
      },
      {
        "scene": "S02",
        "title": "Ethics as the Ground: Giving Up What Has Arisen",
        "paragraphId": "S02-P07",
        "paragraphNumber": 7,
        "lines": [
          "Beside it float bubbles of anger, jealousy, wanting to lash out, and wanting to give up."
        ],
        "quotes": [
          {
            "quoteId": "Q03",
            "source": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that bad, unskillful qualities that have arisen are given up.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第877經",
            "originalRelation": "原片下方引文",
            "originalText": "云何為斷斷？謂比丘已起惡不善法斷，生欲、方便、精勤、心攝受，是為斷斷。",
            "originalChineseText": "云何為斷斷？謂比丘已起惡不善法斷，生欲、方便、精勤、心攝受，是為斷斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第877經",
            "originalSourceHref": "../#Q03",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "sourceHref": "https://suttacentral.net/an4.13/en/sujato",
            "comparisonNote": "The Chinese SA877 classification and the Pāli formula are presented as distinct witnesses; this is the corresponding effort to give up arisen unskillful qualities.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/AA4E59DD-52E0-47FC-9AEF-5A0CBB85A8FE.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 12
      },
      {
        "scene": "S03",
        "title": "Enthusiasm, Skillful Means, Effort, and Gathering the Mind",
        "paragraphId": "S03-P01",
        "paragraphNumber": 1,
        "lines": [
          "This is a thorough clearing. Our efforts include giving up and preventing what is unskillful, and bringing forth and nurturing what is skillful."
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "source": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "text": "A mendicant generates enthusiasm, tries, makes an effort, exerts the mind, and strives so that bad, unskillful qualities don’t arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that bad, unskillful qualities that have arisen are given up. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed. These are the four right efforts.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第879經",
            "originalRelation": "原片下方引文",
            "originalText": "云何斷斷？若比丘已起惡不善法斷，生欲、方便、精勤、攝受；未起惡不善法不起，生欲、方便、精勤、攝受；未生善法令起，生欲、方便、精勤、攝受；已生善法增益修習，生欲、方便、精勤、攝受，是名斷斷。",
            "originalChineseText": "云何斷斷？若比丘已起惡不善法斷，生欲、方便、精勤、攝受；未起惡不善法不起，生欲、方便、精勤、攝受；未生善法令起，生欲、方便、精勤、攝受；已生善法增益修習，生欲、方便、精勤、攝受，是名斷斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第879經",
            "originalSourceHref": "../#Q04",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "sourceHref": "https://suttacentral.net/an4.13/en/sujato",
            "comparisonNote": "SA879 calls the broader fourfold formula “the effort to give up”; AN4.13 presents the four right efforts together. Their classification headings are not identical.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/0507CC6D-38A3-4516-90D4-B85D90098B32.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 13
      },
      {
        "scene": "S03",
        "title": "Enthusiasm, Skillful Means, Effort, and Gathering the Mind",
        "paragraphId": "S03-P02",
        "paragraphNumber": 2,
        "lines": [
          "The kitten picks up his glowing little hoe and awakens four inner strengths."
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "source": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "text": "A mendicant generates enthusiasm, tries, makes an effort, exerts the mind, and strives so that bad, unskillful qualities don’t arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that bad, unskillful qualities that have arisen are given up. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed. These are the four right efforts.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第879經",
            "originalRelation": "原片下方引文",
            "originalText": "云何斷斷？若比丘已起惡不善法斷，生欲、方便、精勤、攝受；未起惡不善法不起，生欲、方便、精勤、攝受；未生善法令起，生欲、方便、精勤、攝受；已生善法增益修習，生欲、方便、精勤、攝受，是名斷斷。",
            "originalChineseText": "云何斷斷？若比丘已起惡不善法斷，生欲、方便、精勤、攝受；未起惡不善法不起，生欲、方便、精勤、攝受；未生善法令起，生欲、方便、精勤、攝受；已生善法增益修習，生欲、方便、精勤、攝受，是名斷斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第879經",
            "originalSourceHref": "../#Q04",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "sourceHref": "https://suttacentral.net/an4.13/en/sujato",
            "comparisonNote": "SA879 calls the broader fourfold formula “the effort to give up”; AN4.13 presents the four right efforts together. Their classification headings are not identical.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/0507CC6D-38A3-4516-90D4-B85D90098B32.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 14
      },
      {
        "scene": "S03",
        "title": "Enthusiasm, Skillful Means, Effort, and Gathering the Mind",
        "paragraphId": "S03-P03",
        "paragraphNumber": 3,
        "lines": [
          "The first is generating enthusiasm: a strong wish arises within us, “I want to change. I want a clearer, purer mind.”"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "source": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "text": "A mendicant generates enthusiasm, tries, makes an effort, exerts the mind, and strives so that bad, unskillful qualities don’t arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that bad, unskillful qualities that have arisen are given up. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed. These are the four right efforts.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第879經",
            "originalRelation": "原片下方引文",
            "originalText": "云何斷斷？若比丘已起惡不善法斷，生欲、方便、精勤、攝受；未起惡不善法不起，生欲、方便、精勤、攝受；未生善法令起，生欲、方便、精勤、攝受；已生善法增益修習，生欲、方便、精勤、攝受，是名斷斷。",
            "originalChineseText": "云何斷斷？若比丘已起惡不善法斷，生欲、方便、精勤、攝受；未起惡不善法不起，生欲、方便、精勤、攝受；未生善法令起，生欲、方便、精勤、攝受；已生善法增益修習，生欲、方便、精勤、攝受，是名斷斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第879經",
            "originalSourceHref": "../#Q04",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "sourceHref": "https://suttacentral.net/an4.13/en/sujato",
            "comparisonNote": "SA879 calls the broader fourfold formula “the effort to give up”; AN4.13 presents the four right efforts together. Their classification headings are not identical.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/0507CC6D-38A3-4516-90D4-B85D90098B32.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 15
      },
      {
        "scene": "S03",
        "title": "Enthusiasm, Skillful Means, Effort, and Gathering the Mind",
        "paragraphId": "S03-P04",
        "paragraphNumber": 4,
        "lines": [
          "The second is trying skillful means: finding the right tools for the mind and the right ways to meditate."
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "source": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "text": "A mendicant generates enthusiasm, tries, makes an effort, exerts the mind, and strives so that bad, unskillful qualities don’t arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that bad, unskillful qualities that have arisen are given up. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed. These are the four right efforts.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第879經",
            "originalRelation": "原片下方引文",
            "originalText": "云何斷斷？若比丘已起惡不善法斷，生欲、方便、精勤、攝受；未起惡不善法不起，生欲、方便、精勤、攝受；未生善法令起，生欲、方便、精勤、攝受；已生善法增益修習，生欲、方便、精勤、攝受，是名斷斷。",
            "originalChineseText": "云何斷斷？若比丘已起惡不善法斷，生欲、方便、精勤、攝受；未起惡不善法不起，生欲、方便、精勤、攝受；未生善法令起，生欲、方便、精勤、攝受；已生善法增益修習，生欲、方便、精勤、攝受，是名斷斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第879經",
            "originalSourceHref": "../#Q04",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "sourceHref": "https://suttacentral.net/an4.13/en/sujato",
            "comparisonNote": "SA879 calls the broader fourfold formula “the effort to give up”; AN4.13 presents the four right efforts together. Their classification headings are not identical.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/0507CC6D-38A3-4516-90D4-B85D90098B32.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 16
      },
      {
        "scene": "S03",
        "title": "Enthusiasm, Skillful Means, Effort, and Gathering the Mind",
        "paragraphId": "S03-P05",
        "paragraphNumber": 5,
        "lines": [
          "The third is making a diligent effort: leaving laziness behind and putting sustained enthusiasm into action."
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "source": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "text": "A mendicant generates enthusiasm, tries, makes an effort, exerts the mind, and strives so that bad, unskillful qualities don’t arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that bad, unskillful qualities that have arisen are given up. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed. These are the four right efforts.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第879經",
            "originalRelation": "原片下方引文",
            "originalText": "云何斷斷？若比丘已起惡不善法斷，生欲、方便、精勤、攝受；未起惡不善法不起，生欲、方便、精勤、攝受；未生善法令起，生欲、方便、精勤、攝受；已生善法增益修習，生欲、方便、精勤、攝受，是名斷斷。",
            "originalChineseText": "云何斷斷？若比丘已起惡不善法斷，生欲、方便、精勤、攝受；未起惡不善法不起，生欲、方便、精勤、攝受；未生善法令起，生欲、方便、精勤、攝受；已生善法增益修習，生欲、方便、精勤、攝受，是名斷斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第879經",
            "originalSourceHref": "../#Q04",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "sourceHref": "https://suttacentral.net/an4.13/en/sujato",
            "comparisonNote": "SA879 calls the broader fourfold formula “the effort to give up”; AN4.13 presents the four right efforts together. Their classification headings are not identical.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/0507CC6D-38A3-4516-90D4-B85D90098B32.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 17
      },
      {
        "scene": "S03",
        "title": "Enthusiasm, Skillful Means, Effort, and Gathering the Mind",
        "paragraphId": "S03-P06",
        "paragraphNumber": 6,
        "lines": [
          "The fourth is exerting and gathering the mind: drawing back scattered thoughts and bringing our intention into clear focus."
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "source": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "text": "A mendicant generates enthusiasm, tries, makes an effort, exerts the mind, and strives so that bad, unskillful qualities don’t arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that bad, unskillful qualities that have arisen are given up. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed. These are the four right efforts.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第879經",
            "originalRelation": "原片下方引文",
            "originalText": "云何斷斷？若比丘已起惡不善法斷，生欲、方便、精勤、攝受；未起惡不善法不起，生欲、方便、精勤、攝受；未生善法令起，生欲、方便、精勤、攝受；已生善法增益修習，生欲、方便、精勤、攝受，是名斷斷。",
            "originalChineseText": "云何斷斷？若比丘已起惡不善法斷，生欲、方便、精勤、攝受；未起惡不善法不起，生欲、方便、精勤、攝受；未生善法令起，生欲、方便、精勤、攝受；已生善法增益修習，生欲、方便、精勤、攝受，是名斷斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第879經",
            "originalSourceHref": "../#Q04",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "sourceHref": "https://suttacentral.net/an4.13/en/sujato",
            "comparisonNote": "SA879 calls the broader fourfold formula “the effort to give up”; AN4.13 presents the four right efforts together. Their classification headings are not identical.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/0507CC6D-38A3-4516-90D4-B85D90098B32.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 18
      },
      {
        "scene": "S03",
        "title": "Enthusiasm, Skillful Means, Effort, and Gathering the Mind",
        "paragraphId": "S03-P07",
        "paragraphNumber": 7,
        "lines": [
          "If we persevere each day with wholehearted determination,"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "source": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "text": "A mendicant generates enthusiasm, tries, makes an effort, exerts the mind, and strives so that bad, unskillful qualities don’t arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that bad, unskillful qualities that have arisen are given up. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed. These are the four right efforts.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第879經",
            "originalRelation": "原片下方引文",
            "originalText": "云何斷斷？若比丘已起惡不善法斷，生欲、方便、精勤、攝受；未起惡不善法不起，生欲、方便、精勤、攝受；未生善法令起，生欲、方便、精勤、攝受；已生善法增益修習，生欲、方便、精勤、攝受，是名斷斷。",
            "originalChineseText": "云何斷斷？若比丘已起惡不善法斷，生欲、方便、精勤、攝受；未起惡不善法不起，生欲、方便、精勤、攝受；未生善法令起，生欲、方便、精勤、攝受；已生善法增益修習，生欲、方便、精勤、攝受，是名斷斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第879經",
            "originalSourceHref": "../#Q04",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "sourceHref": "https://suttacentral.net/an4.13/en/sujato",
            "comparisonNote": "SA879 calls the broader fourfold formula “the effort to give up”; AN4.13 presents the four right efforts together. Their classification headings are not identical.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/0507CC6D-38A3-4516-90D4-B85D90098B32.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 19
      },
      {
        "scene": "S03",
        "title": "Enthusiasm, Skillful Means, Effort, and Gathering the Mind",
        "paragraphId": "S03-P08",
        "paragraphNumber": 8,
        "lines": [
          "even our most stubborn habits can become nourishing spring soil beneath the hoe of wisdom."
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "source": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "text": "A mendicant generates enthusiasm, tries, makes an effort, exerts the mind, and strives so that bad, unskillful qualities don’t arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that bad, unskillful qualities that have arisen are given up. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed. These are the four right efforts.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第879經",
            "originalRelation": "原片下方引文",
            "originalText": "云何斷斷？若比丘已起惡不善法斷，生欲、方便、精勤、攝受；未起惡不善法不起，生欲、方便、精勤、攝受；未生善法令起，生欲、方便、精勤、攝受；已生善法增益修習，生欲、方便、精勤、攝受，是名斷斷。",
            "originalChineseText": "云何斷斷？若比丘已起惡不善法斷，生欲、方便、精勤、攝受；未起惡不善法不起，生欲、方便、精勤、攝受；未生善法令起，生欲、方便、精勤、攝受；已生善法增益修習，生欲、方便、精勤、攝受，是名斷斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第879經",
            "originalSourceHref": "../#Q04",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "sourceHref": "https://suttacentral.net/an4.13/en/sujato",
            "comparisonNote": "SA879 calls the broader fourfold formula “the effort to give up”; AN4.13 presents the four right efforts together. Their classification headings are not identical.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/0507CC6D-38A3-4516-90D4-B85D90098B32.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 20
      },
      {
        "scene": "S04",
        "title": "Preventing What Has Not Arisen: Guarding the Six Faculties",
        "paragraphId": "S04-P01",
        "paragraphNumber": 1,
        "lines": [
          "The second right effort is preventing unskillful qualities from arising."
        ],
        "quotes": [
          {
            "quoteId": "Q05",
            "source": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "text": "A mendicant generates enthusiasm, tries, makes an effort, exerts the mind, and strives so that bad, unskillful qualities don’t arise.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第877經",
            "originalRelation": "原片下方引文",
            "originalText": "云何律儀斷？未起惡不善法不起，生欲、方便、精勤、攝受，是名律儀斷。",
            "originalChineseText": "云何律儀斷？未起惡不善法不起，生欲、方便、精勤、攝受，是名律儀斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第877經",
            "originalSourceHref": "../#Q05",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "sourceHref": "https://suttacentral.net/an4.13/en/sujato",
            "comparisonNote": "A corresponding Pāli right-effort formula, not an English translation of the Chinese wording in SA877.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 21
      },
      {
        "scene": "S04",
        "title": "Preventing What Has Not Arisen: Guarding the Six Faculties",
        "paragraphId": "S04-P02",
        "paragraphNumber": 2,
        "lines": [
          "We take care before troubles and harmful habits that have not yet arisen can slip into our minds."
        ],
        "quotes": [
          {
            "quoteId": "Q05",
            "source": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "text": "A mendicant generates enthusiasm, tries, makes an effort, exerts the mind, and strives so that bad, unskillful qualities don’t arise.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第877經",
            "originalRelation": "原片下方引文",
            "originalText": "云何律儀斷？未起惡不善法不起，生欲、方便、精勤、攝受，是名律儀斷。",
            "originalChineseText": "云何律儀斷？未起惡不善法不起，生欲、方便、精勤、攝受，是名律儀斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第877經",
            "originalSourceHref": "../#Q05",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "sourceHref": "https://suttacentral.net/an4.13/en/sujato",
            "comparisonNote": "A corresponding Pāli right-effort formula, not an English translation of the Chinese wording in SA877.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 22
      },
      {
        "scene": "S04",
        "title": "Preventing What Has Not Arisen: Guarding the Six Faculties",
        "paragraphId": "S04-P03",
        "paragraphNumber": 3,
        "lines": [
          "At the heart of this protection is guarding the six sense faculties."
        ],
        "quotes": [
          {
            "quoteId": "Q06",
            "source": "AN 4.14 · Restraint — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA879",
            "text": "And what, mendicants, is the effort to restrain? When a mendicant sees a sight with their eyes, they don’t get caught up in the features and details. If the faculty of sight were left unrestrained, bad unskillful qualities of covetousness and displeasure would become overwhelming. For this reason, they practice restraint, protecting the faculty of sight, and achieving its restraint. When they hear a sound with their ears … When they smell an odor with their nose … When they taste a flavor with their tongue … When they feel a touch with their body … When they know an idea with their mind, they don’t get caught up in the features and details. If the faculty of mind were left unrestrained, bad unskillful qualities of covetousness and displeasure would become overwhelming. For this reason, they practice restraint, protecting the faculty of mind, and achieving its restraint. This is called the effort to restrain.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第879經",
            "originalRelation": "原片下方引文",
            "originalText": "云何律儀斷？若比丘善護眼根，隱密、調伏、進向；如是耳、鼻、舌、身、意根善護、隱密、調伏、進向，是名律儀斷。",
            "originalChineseText": "云何律儀斷？若比丘善護眼根，隱密、調伏、進向；如是耳、鼻、舌、身、意根善護、隱密、調伏、進向，是名律儀斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第879經",
            "originalSourceHref": "../#Q06",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.14 · Restraint — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA879",
            "sourceHref": "https://suttacentral.net/an4.14/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 23
      },
      {
        "scene": "S04",
        "title": "Preventing What Has Not Arisen: Guarding the Six Faculties",
        "paragraphId": "S04-P04",
        "paragraphNumber": 4,
        "lines": [
          "We look after the six little doors and windows to the world: the eye, ear, nose, tongue, body, and mind."
        ],
        "quotes": [
          {
            "quoteId": "Q06",
            "source": "AN 4.14 · Restraint — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA879",
            "text": "And what, mendicants, is the effort to restrain? When a mendicant sees a sight with their eyes, they don’t get caught up in the features and details. If the faculty of sight were left unrestrained, bad unskillful qualities of covetousness and displeasure would become overwhelming. For this reason, they practice restraint, protecting the faculty of sight, and achieving its restraint. When they hear a sound with their ears … When they smell an odor with their nose … When they taste a flavor with their tongue … When they feel a touch with their body … When they know an idea with their mind, they don’t get caught up in the features and details. If the faculty of mind were left unrestrained, bad unskillful qualities of covetousness and displeasure would become overwhelming. For this reason, they practice restraint, protecting the faculty of mind, and achieving its restraint. This is called the effort to restrain.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第879經",
            "originalRelation": "原片下方引文",
            "originalText": "云何律儀斷？若比丘善護眼根，隱密、調伏、進向；如是耳、鼻、舌、身、意根善護、隱密、調伏、進向，是名律儀斷。",
            "originalChineseText": "云何律儀斷？若比丘善護眼根，隱密、調伏、進向；如是耳、鼻、舌、身、意根善護、隱密、調伏、進向，是名律儀斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第879經",
            "originalSourceHref": "../#Q06",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.14 · Restraint — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA879",
            "sourceHref": "https://suttacentral.net/an4.14/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 24
      },
      {
        "scene": "S04",
        "title": "Preventing What Has Not Arisen: Guarding the Six Faculties",
        "paragraphId": "S04-P05",
        "paragraphNumber": 5,
        "lines": [
          "In daily life, for example, seeing something beautiful need not lead to grasping."
        ],
        "quotes": [
          {
            "quoteId": "Q06",
            "source": "AN 4.14 · Restraint — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA879",
            "text": "And what, mendicants, is the effort to restrain? When a mendicant sees a sight with their eyes, they don’t get caught up in the features and details. If the faculty of sight were left unrestrained, bad unskillful qualities of covetousness and displeasure would become overwhelming. For this reason, they practice restraint, protecting the faculty of sight, and achieving its restraint. When they hear a sound with their ears … When they smell an odor with their nose … When they taste a flavor with their tongue … When they feel a touch with their body … When they know an idea with their mind, they don’t get caught up in the features and details. If the faculty of mind were left unrestrained, bad unskillful qualities of covetousness and displeasure would become overwhelming. For this reason, they practice restraint, protecting the faculty of mind, and achieving its restraint. This is called the effort to restrain.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第879經",
            "originalRelation": "原片下方引文",
            "originalText": "云何律儀斷？若比丘善護眼根，隱密、調伏、進向；如是耳、鼻、舌、身、意根善護、隱密、調伏、進向，是名律儀斷。",
            "originalChineseText": "云何律儀斷？若比丘善護眼根，隱密、調伏、進向；如是耳、鼻、舌、身、意根善護、隱密、調伏、進向，是名律儀斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第879經",
            "originalSourceHref": "../#Q06",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.14 · Restraint — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA879",
            "sourceHref": "https://suttacentral.net/an4.14/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 25
      },
      {
        "scene": "S04",
        "title": "Preventing What Has Not Arisen: Guarding the Six Faculties",
        "paragraphId": "S04-P06",
        "paragraphNumber": 6,
        "lines": [
          "Hearing words we dislike need not make us angry at once."
        ],
        "quotes": [
          {
            "quoteId": "Q06",
            "source": "AN 4.14 · Restraint — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA879",
            "text": "And what, mendicants, is the effort to restrain? When a mendicant sees a sight with their eyes, they don’t get caught up in the features and details. If the faculty of sight were left unrestrained, bad unskillful qualities of covetousness and displeasure would become overwhelming. For this reason, they practice restraint, protecting the faculty of sight, and achieving its restraint. When they hear a sound with their ears … When they smell an odor with their nose … When they taste a flavor with their tongue … When they feel a touch with their body … When they know an idea with their mind, they don’t get caught up in the features and details. If the faculty of mind were left unrestrained, bad unskillful qualities of covetousness and displeasure would become overwhelming. For this reason, they practice restraint, protecting the faculty of mind, and achieving its restraint. This is called the effort to restrain.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第879經",
            "originalRelation": "原片下方引文",
            "originalText": "云何律儀斷？若比丘善護眼根，隱密、調伏、進向；如是耳、鼻、舌、身、意根善護、隱密、調伏、進向，是名律儀斷。",
            "originalChineseText": "云何律儀斷？若比丘善護眼根，隱密、調伏、進向；如是耳、鼻、舌、身、意根善護、隱密、調伏、進向，是名律儀斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第879經",
            "originalSourceHref": "../#Q06",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.14 · Restraint — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA879",
            "sourceHref": "https://suttacentral.net/an4.14/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 26
      },
      {
        "scene": "S04",
        "title": "Preventing What Has Not Arisen: Guarding the Six Faculties",
        "paragraphId": "S04-P07",
        "paragraphNumber": 7,
        "lines": [
          "When a memory appears, we need not let it pull us along."
        ],
        "quotes": [
          {
            "quoteId": "Q06",
            "source": "AN 4.14 · Restraint — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA879",
            "text": "And what, mendicants, is the effort to restrain? When a mendicant sees a sight with their eyes, they don’t get caught up in the features and details. If the faculty of sight were left unrestrained, bad unskillful qualities of covetousness and displeasure would become overwhelming. For this reason, they practice restraint, protecting the faculty of sight, and achieving its restraint. When they hear a sound with their ears … When they smell an odor with their nose … When they taste a flavor with their tongue … When they feel a touch with their body … When they know an idea with their mind, they don’t get caught up in the features and details. If the faculty of mind were left unrestrained, bad unskillful qualities of covetousness and displeasure would become overwhelming. For this reason, they practice restraint, protecting the faculty of mind, and achieving its restraint. This is called the effort to restrain.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第879經",
            "originalRelation": "原片下方引文",
            "originalText": "云何律儀斷？若比丘善護眼根，隱密、調伏、進向；如是耳、鼻、舌、身、意根善護、隱密、調伏、進向，是名律儀斷。",
            "originalChineseText": "云何律儀斷？若比丘善護眼根，隱密、調伏、進向；如是耳、鼻、舌、身、意根善護、隱密、調伏、進向，是名律儀斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第879經",
            "originalSourceHref": "../#Q06",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.14 · Restraint — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA879",
            "sourceHref": "https://suttacentral.net/an4.14/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 27
      },
      {
        "scene": "S04",
        "title": "Preventing What Has Not Arisen: Guarding the Six Faculties",
        "paragraphId": "S04-P08",
        "paragraphNumber": 8,
        "lines": [
          "When mindfulness guards the six faculties, many unskillful qualities that have not yet arisen are less likely to arise."
        ],
        "quotes": [
          {
            "quoteId": "Q06",
            "source": "AN 4.14 · Restraint — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA879",
            "text": "And what, mendicants, is the effort to restrain? When a mendicant sees a sight with their eyes, they don’t get caught up in the features and details. If the faculty of sight were left unrestrained, bad unskillful qualities of covetousness and displeasure would become overwhelming. For this reason, they practice restraint, protecting the faculty of sight, and achieving its restraint. When they hear a sound with their ears … When they smell an odor with their nose … When they taste a flavor with their tongue … When they feel a touch with their body … When they know an idea with their mind, they don’t get caught up in the features and details. If the faculty of mind were left unrestrained, bad unskillful qualities of covetousness and displeasure would become overwhelming. For this reason, they practice restraint, protecting the faculty of mind, and achieving its restraint. This is called the effort to restrain.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第879經",
            "originalRelation": "原片下方引文",
            "originalText": "云何律儀斷？若比丘善護眼根，隱密、調伏、進向；如是耳、鼻、舌、身、意根善護、隱密、調伏、進向，是名律儀斷。",
            "originalChineseText": "云何律儀斷？若比丘善護眼根，隱密、調伏、進向；如是耳、鼻、舌、身、意根善護、隱密、調伏、進向，是名律儀斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第879經",
            "originalSourceHref": "../#Q06",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.14 · Restraint — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA879",
            "sourceHref": "https://suttacentral.net/an4.14/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 28
      },
      {
        "scene": "S04",
        "title": "Preventing What Has Not Arisen: Guarding the Six Faculties",
        "paragraphId": "S04-P09",
        "paragraphNumber": 9,
        "lines": [
          "Inside the little house of the mind, the kitten watches with clarity and gentleness, rather than tense defensiveness."
        ],
        "quotes": [
          {
            "quoteId": "Q06",
            "source": "AN 4.14 · Restraint — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA879",
            "text": "And what, mendicants, is the effort to restrain? When a mendicant sees a sight with their eyes, they don’t get caught up in the features and details. If the faculty of sight were left unrestrained, bad unskillful qualities of covetousness and displeasure would become overwhelming. For this reason, they practice restraint, protecting the faculty of sight, and achieving its restraint. When they hear a sound with their ears … When they smell an odor with their nose … When they taste a flavor with their tongue … When they feel a touch with their body … When they know an idea with their mind, they don’t get caught up in the features and details. If the faculty of mind were left unrestrained, bad unskillful qualities of covetousness and displeasure would become overwhelming. For this reason, they practice restraint, protecting the faculty of mind, and achieving its restraint. This is called the effort to restrain.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第879經",
            "originalRelation": "原片下方引文",
            "originalText": "云何律儀斷？若比丘善護眼根，隱密、調伏、進向；如是耳、鼻、舌、身、意根善護、隱密、調伏、進向，是名律儀斷。",
            "originalChineseText": "云何律儀斷？若比丘善護眼根，隱密、調伏、進向；如是耳、鼻、舌、身、意根善護、隱密、調伏、進向，是名律儀斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第879經",
            "originalSourceHref": "../#Q06",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.14 · Restraint — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA879",
            "sourceHref": "https://suttacentral.net/an4.14/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 29
      },
      {
        "scene": "S04",
        "title": "Preventing What Has Not Arisen: Guarding the Six Faculties",
        "paragraphId": "S04-P10",
        "paragraphNumber": 10,
        "lines": [
          "The colorful world outside keeps moving, but the dark seeds of trouble find no gap through which to enter the heart’s field."
        ],
        "quotes": [
          {
            "quoteId": "Q06",
            "source": "AN 4.14 · Restraint — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA879",
            "text": "And what, mendicants, is the effort to restrain? When a mendicant sees a sight with their eyes, they don’t get caught up in the features and details. If the faculty of sight were left unrestrained, bad unskillful qualities of covetousness and displeasure would become overwhelming. For this reason, they practice restraint, protecting the faculty of sight, and achieving its restraint. When they hear a sound with their ears … When they smell an odor with their nose … When they taste a flavor with their tongue … When they feel a touch with their body … When they know an idea with their mind, they don’t get caught up in the features and details. If the faculty of mind were left unrestrained, bad unskillful qualities of covetousness and displeasure would become overwhelming. For this reason, they practice restraint, protecting the faculty of mind, and achieving its restraint. This is called the effort to restrain.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第879經",
            "originalRelation": "原片下方引文",
            "originalText": "云何律儀斷？若比丘善護眼根，隱密、調伏、進向；如是耳、鼻、舌、身、意根善護、隱密、調伏、進向，是名律儀斷。",
            "originalChineseText": "云何律儀斷？若比丘善護眼根，隱密、調伏、進向；如是耳、鼻、舌、身、意根善護、隱密、調伏、進向，是名律儀斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第879經",
            "originalSourceHref": "../#Q06",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.14 · Restraint — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA879",
            "sourceHref": "https://suttacentral.net/an4.14/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 30
      },
      {
        "scene": "S04",
        "title": "Preventing What Has Not Arisen: Guarding the Six Faculties",
        "paragraphId": "S04-P11",
        "paragraphNumber": 11,
        "lines": [
          "Here, too, we generate enthusiasm for a clear mind and try the skillful means of guarding the six faculties."
        ],
        "quotes": [
          {
            "quoteId": "Q05",
            "source": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "text": "A mendicant generates enthusiasm, tries, makes an effort, exerts the mind, and strives so that bad, unskillful qualities don’t arise.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第877經",
            "originalRelation": "原片下方引文",
            "originalText": "云何律儀斷？未起惡不善法不起，生欲、方便、精勤、攝受，是名律儀斷。",
            "originalChineseText": "云何律儀斷？未起惡不善法不起，生欲、方便、精勤、攝受，是名律儀斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第877經",
            "originalSourceHref": "../#Q05",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "sourceHref": "https://suttacentral.net/an4.13/en/sujato",
            "comparisonNote": "A corresponding Pāli right-effort formula, not an English translation of the Chinese wording in SA877.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 31
      },
      {
        "scene": "S04",
        "title": "Preventing What Has Not Arisen: Guarding the Six Faculties",
        "paragraphId": "S04-P12",
        "paragraphNumber": 12,
        "lines": [
          "We make the diligent effort to remain aware and gather the mind to keep our intention bright and clear."
        ],
        "quotes": [
          {
            "quoteId": "Q05",
            "source": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "text": "A mendicant generates enthusiasm, tries, makes an effort, exerts the mind, and strives so that bad, unskillful qualities don’t arise.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第877經",
            "originalRelation": "原片下方引文",
            "originalText": "云何律儀斷？未起惡不善法不起，生欲、方便、精勤、攝受，是名律儀斷。",
            "originalChineseText": "云何律儀斷？未起惡不善法不起，生欲、方便、精勤、攝受，是名律儀斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第877經",
            "originalSourceHref": "../#Q05",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "sourceHref": "https://suttacentral.net/an4.13/en/sujato",
            "comparisonNote": "A corresponding Pāli right-effort formula, not an English translation of the Chinese wording in SA877.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 32
      },
      {
        "scene": "S04",
        "title": "Preventing What Has Not Arisen: Guarding the Six Faculties",
        "paragraphId": "S04-P13",
        "paragraphNumber": 13,
        "lines": [
          "This is how we practice preventing unskillful qualities from arising."
        ],
        "quotes": [
          {
            "quoteId": "Q05",
            "source": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "text": "A mendicant generates enthusiasm, tries, makes an effort, exerts the mind, and strives so that bad, unskillful qualities don’t arise.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第877經",
            "originalRelation": "原片下方引文",
            "originalText": "云何律儀斷？未起惡不善法不起，生欲、方便、精勤、攝受，是名律儀斷。",
            "originalChineseText": "云何律儀斷？未起惡不善法不起，生欲、方便、精勤、攝受，是名律儀斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第877經",
            "originalSourceHref": "../#Q05",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "sourceHref": "https://suttacentral.net/an4.13/en/sujato",
            "comparisonNote": "A corresponding Pāli right-effort formula, not an English translation of the Chinese wording in SA877.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 33
      },
      {
        "scene": "S05",
        "title": "Sowing and Protecting Skillful Qualities",
        "paragraphId": "S05-P01",
        "paragraphNumber": 1,
        "lines": [
          "The third right effort is bringing forth skillful qualities that have not yet arisen."
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "source": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities arise.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第877經",
            "originalRelation": "原片下方引文",
            "originalText": "云何隨護斷？未起善法令起，生欲、方便、精勤、攝受，是名隨護斷。",
            "originalChineseText": "云何隨護斷？未起善法令起，生欲、方便、精勤、攝受，是名隨護斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第877經",
            "originalSourceHref": "../#Q07",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "sourceHref": "https://suttacentral.net/an4.13/en/sujato",
            "comparisonNote": "A corresponding Pāli right-effort formula, not an English translation of the Chinese wording in SA877.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/A747D953-3295-4245-87FE-6FDB70136E39.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 34
      },
      {
        "scene": "S05",
        "title": "Sowing and Protecting Skillful Qualities",
        "paragraphId": "S05-P02",
        "paragraphNumber": 2,
        "lines": [
          "Some good qualities may still be hard to notice. Perhaps we are not yet very patient or cannot easily settle with the breath."
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "source": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities arise.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第877經",
            "originalRelation": "原片下方引文",
            "originalText": "云何隨護斷？未起善法令起，生欲、方便、精勤、攝受，是名隨護斷。",
            "originalChineseText": "云何隨護斷？未起善法令起，生欲、方便、精勤、攝受，是名隨護斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第877經",
            "originalSourceHref": "../#Q07",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "sourceHref": "https://suttacentral.net/an4.13/en/sujato",
            "comparisonNote": "A corresponding Pāli right-effort formula, not an English translation of the Chinese wording in SA877.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/A747D953-3295-4245-87FE-6FDB70136E39.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 35
      },
      {
        "scene": "S05",
        "title": "Sowing and Protecting Skillful Qualities",
        "paragraphId": "S05-P03",
        "paragraphNumber": 3,
        "lines": [
          "That is all right. Skillful qualities are like seeds: if we are willing to sow them, they have a chance to sprout."
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "source": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities arise.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第877經",
            "originalRelation": "原片下方引文",
            "originalText": "云何隨護斷？未起善法令起，生欲、方便、精勤、攝受，是名隨護斷。",
            "originalChineseText": "云何隨護斷？未起善法令起，生欲、方便、精勤、攝受，是名隨護斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第877經",
            "originalSourceHref": "../#Q07",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "sourceHref": "https://suttacentral.net/an4.13/en/sujato",
            "comparisonNote": "A corresponding Pāli right-effort formula, not an English translation of the Chinese wording in SA877.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/A747D953-3295-4245-87FE-6FDB70136E39.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 36
      },
      {
        "scene": "S05",
        "title": "Sowing and Protecting Skillful Qualities",
        "paragraphId": "S05-P04",
        "paragraphNumber": 4,
        "lines": [
          "The Buddha reminds us:"
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "source": "AN 4.14 · Restraint — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA879",
            "text": "And what, mendicants, is the effort to preserve? It’s when a mendicant preserves a meditation subject that’s a fine basis of immersion: the perception of a skeleton, a worm-infested corpse, a livid corpse, a split open corpse, or a bloated corpse. This is called the effort to preserve.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第879經",
            "originalRelation": "原片下方引文",
            "originalText": "云何隨護斷？若比丘於彼彼真實三昧相善守護持，所謂青瘀相、膿相、爛相、壞相、食不盡相，修習守護，不令退沒，是名隨護斷。",
            "originalChineseText": "云何隨護斷？若比丘於彼彼真實三昧相善守護持，所謂青瘀相、膿相、爛相、壞相、食不盡相，修習守護，不令退沒，是名隨護斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第879經",
            "originalSourceHref": "../#Q08",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.14 · Restraint — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA879",
            "sourceHref": "https://suttacentral.net/an4.14/en/sujato",
            "comparisonNote": "The Chinese and Pāli lists of corpse perceptions differ; the Pāli list is quoted without substituting the Chinese items.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/A747D953-3295-4245-87FE-6FDB70136E39.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 37
      },
      {
        "scene": "S05",
        "title": "Sowing and Protecting Skillful Qualities",
        "paragraphId": "S05-P05",
        "paragraphNumber": 5,
        "lines": [
          "we should carefully protect the hard-won peace and steadiness of our minds, never letting them fall away."
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "source": "AN 4.14 · Restraint — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA879",
            "text": "And what, mendicants, is the effort to preserve? It’s when a mendicant preserves a meditation subject that’s a fine basis of immersion: the perception of a skeleton, a worm-infested corpse, a livid corpse, a split open corpse, or a bloated corpse. This is called the effort to preserve.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第879經",
            "originalRelation": "原片下方引文",
            "originalText": "云何隨護斷？若比丘於彼彼真實三昧相善守護持，所謂青瘀相、膿相、爛相、壞相、食不盡相，修習守護，不令退沒，是名隨護斷。",
            "originalChineseText": "云何隨護斷？若比丘於彼彼真實三昧相善守護持，所謂青瘀相、膿相、爛相、壞相、食不盡相，修習守護，不令退沒，是名隨護斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第879經",
            "originalSourceHref": "../#Q08",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.14 · Restraint — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA879",
            "sourceHref": "https://suttacentral.net/an4.14/en/sujato",
            "comparisonNote": "The Chinese and Pāli lists of corpse perceptions differ; the Pāli list is quoted without substituting the Chinese items.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/A747D953-3295-4245-87FE-6FDB70136E39.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 38
      },
      {
        "scene": "S05",
        "title": "Sowing and Protecting Skillful Qualities",
        "paragraphId": "S05-P06",
        "paragraphNumber": 6,
        "lines": [
          "As the kitten places a seed in the soil, he awakens four inner strengths."
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "source": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities arise.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第877經",
            "originalRelation": "原片下方引文",
            "originalText": "云何隨護斷？未起善法令起，生欲、方便、精勤、攝受，是名隨護斷。",
            "originalChineseText": "云何隨護斷？未起善法令起，生欲、方便、精勤、攝受，是名隨護斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第877經",
            "originalSourceHref": "../#Q07",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "sourceHref": "https://suttacentral.net/an4.13/en/sujato",
            "comparisonNote": "A corresponding Pāli right-effort formula, not an English translation of the Chinese wording in SA877.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/A747D953-3295-4245-87FE-6FDB70136E39.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 39
      },
      {
        "scene": "S05",
        "title": "Sowing and Protecting Skillful Qualities",
        "paragraphId": "S05-P07",
        "paragraphNumber": 7,
        "lines": [
          "Generating enthusiasm is the eager wish for goodness; trying skillful means is the wisdom to protect the mind."
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "source": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities arise.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第877經",
            "originalRelation": "原片下方引文",
            "originalText": "云何隨護斷？未起善法令起，生欲、方便、精勤、攝受，是名隨護斷。",
            "originalChineseText": "云何隨護斷？未起善法令起，生欲、方便、精勤、攝受，是名隨護斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第877經",
            "originalSourceHref": "../#Q07",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "sourceHref": "https://suttacentral.net/an4.13/en/sujato",
            "comparisonNote": "A corresponding Pāli right-effort formula, not an English translation of the Chinese wording in SA877.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/A747D953-3295-4245-87FE-6FDB70136E39.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 40
      },
      {
        "scene": "S05",
        "title": "Sowing and Protecting Skillful Qualities",
        "paragraphId": "S05-P08",
        "paragraphNumber": 8,
        "lines": [
          "Making a diligent effort means persevering day after day."
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "source": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities arise.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第877經",
            "originalRelation": "原片下方引文",
            "originalText": "云何隨護斷？未起善法令起，生欲、方便、精勤、攝受，是名隨護斷。",
            "originalChineseText": "云何隨護斷？未起善法令起，生欲、方便、精勤、攝受，是名隨護斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第877經",
            "originalSourceHref": "../#Q07",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "sourceHref": "https://suttacentral.net/an4.13/en/sujato",
            "comparisonNote": "A corresponding Pāli right-effort formula, not an English translation of the Chinese wording in SA877.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/A747D953-3295-4245-87FE-6FDB70136E39.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 41
      },
      {
        "scene": "S05",
        "title": "Sowing and Protecting Skillful Qualities",
        "paragraphId": "S05-P09",
        "paragraphNumber": 9,
        "lines": [
          "And the crucial work of gathering the mind means settling wholly in the present,"
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "source": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities arise.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第877經",
            "originalRelation": "原片下方引文",
            "originalText": "云何隨護斷？未起善法令起，生欲、方便、精勤、攝受，是名隨護斷。",
            "originalChineseText": "云何隨護斷？未起善法令起，生欲、方便、精勤、攝受，是名隨護斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第877經",
            "originalSourceHref": "../#Q07",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "sourceHref": "https://suttacentral.net/an4.13/en/sujato",
            "comparisonNote": "A corresponding Pāli right-effort formula, not an English translation of the Chinese wording in SA877.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/A747D953-3295-4245-87FE-6FDB70136E39.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 42
      },
      {
        "scene": "S05",
        "title": "Sowing and Protecting Skillful Qualities",
        "paragraphId": "S05-P10",
        "paragraphNumber": 10,
        "lines": [
          "carefully preserving this hard-won stillness."
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "source": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities arise.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第877經",
            "originalRelation": "原片下方引文",
            "originalText": "云何隨護斷？未起善法令起，生欲、方便、精勤、攝受，是名隨護斷。",
            "originalChineseText": "云何隨護斷？未起善法令起，生欲、方便、精勤、攝受，是名隨護斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第877經",
            "originalSourceHref": "../#Q07",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "sourceHref": "https://suttacentral.net/an4.13/en/sujato",
            "comparisonNote": "A corresponding Pāli right-effort formula, not an English translation of the Chinese wording in SA877.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/A747D953-3295-4245-87FE-6FDB70136E39.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 43
      },
      {
        "scene": "S05",
        "title": "Sowing and Protecting Skillful Qualities",
        "paragraphId": "S05-P11",
        "paragraphNumber": 11,
        "lines": [
          "With attentive care, even a tiny seed of kindness will one day break through the soil."
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "source": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities arise.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第877經",
            "originalRelation": "原片下方引文",
            "originalText": "云何隨護斷？未起善法令起，生欲、方便、精勤、攝受，是名隨護斷。",
            "originalChineseText": "云何隨護斷？未起善法令起，生欲、方便、精勤、攝受，是名隨護斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第877經",
            "originalSourceHref": "../#Q07",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "sourceHref": "https://suttacentral.net/an4.13/en/sujato",
            "comparisonNote": "A corresponding Pāli right-effort formula, not an English translation of the Chinese wording in SA877.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/A747D953-3295-4245-87FE-6FDB70136E39.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 44
      },
      {
        "scene": "S06",
        "title": "Nurturing Skillful Qualities: Watering the Flowers",
        "paragraphId": "S06-P01",
        "paragraphNumber": 1,
        "lines": [
          "The final right effort is nurturing skillful qualities that have already arisen."
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "source": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第877經",
            "originalRelation": "原片下方引文",
            "originalText": "云何修斷？已起善法增益修習，生欲、方便、精勤、攝受，是為修斷。",
            "originalChineseText": "云何修斷？已起善法增益修習，生欲、方便、精勤、攝受，是為修斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第877經",
            "originalSourceHref": "../#Q09",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "sourceHref": "https://suttacentral.net/an4.13/en/sujato",
            "comparisonNote": "A corresponding Pāli right-effort formula, not an English translation of the Chinese wording in SA877.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/ABB524ED-47E1-4E5F-9F67-C308209E0B8B.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 45
      },
      {
        "scene": "S06",
        "title": "Nurturing Skillful Qualities: Watering the Flowers",
        "paragraphId": "S06-P02",
        "paragraphNumber": 2,
        "lines": [
          "We can nourish them by continually practicing the four kinds of mindfulness meditation."
        ],
        "quotes": [
          {
            "quoteId": "Q10",
            "source": "AN 4.14 · Restraint — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA879, differing passage",
            "text": "And what, mendicants, is the effort to develop? It’s when a mendicant develops the awakening factors of mindfulness, investigation of principles, energy, rapture, tranquility, immersion, and equanimity, which rely on seclusion, fading away, and cessation, and ripen as letting go. This is called the effort to develop.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第879經",
            "originalRelation": "原片下方引文",
            "originalText": "云何修斷？若比丘修四念處等，是名修斷。",
            "originalChineseText": "云何修斷？若比丘修四念處等，是名修斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第879經",
            "originalSourceHref": "../#Q10",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.14 · Restraint — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA879, differing passage",
            "sourceHref": "https://suttacentral.net/an4.14/en/sujato",
            "comparisonNote": "The Chinese SA879 excerpt says to develop the four kinds of mindfulness meditation and so forth; AN4.14 lists the seven awakening factors here. Both readings are retained as distinct witnesses.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/ABB524ED-47E1-4E5F-9F67-C308209E0B8B.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 46
      },
      {
        "scene": "S06",
        "title": "Nurturing Skillful Qualities: Watering the Flowers",
        "paragraphId": "S06-P03",
        "paragraphNumber": 3,
        "lines": [
          "As he tends them, the kitten once again puts his strong inner energies to work:"
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "source": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第877經",
            "originalRelation": "原片下方引文",
            "originalText": "云何修斷？已起善法增益修習，生欲、方便、精勤、攝受，是為修斷。",
            "originalChineseText": "云何修斷？已起善法增益修習，生欲、方便、精勤、攝受，是為修斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第877經",
            "originalSourceHref": "../#Q09",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "sourceHref": "https://suttacentral.net/an4.13/en/sujato",
            "comparisonNote": "A corresponding Pāli right-effort formula, not an English translation of the Chinese wording in SA877.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/ABB524ED-47E1-4E5F-9F67-C308209E0B8B.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 47
      },
      {
        "scene": "S06",
        "title": "Nurturing Skillful Qualities: Watering the Flowers",
        "paragraphId": "S06-P04",
        "paragraphNumber": 4,
        "lines": [
          "enthusiasm for a flourishing garden and skillful means for giving it careful attention,"
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "source": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第877經",
            "originalRelation": "原片下方引文",
            "originalText": "云何修斷？已起善法增益修習，生欲、方便、精勤、攝受，是為修斷。",
            "originalChineseText": "云何修斷？已起善法增益修習，生欲、方便、精勤、攝受，是為修斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第877經",
            "originalSourceHref": "../#Q09",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "sourceHref": "https://suttacentral.net/an4.13/en/sujato",
            "comparisonNote": "A corresponding Pāli right-effort formula, not an English translation of the Chinese wording in SA877.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/ABB524ED-47E1-4E5F-9F67-C308209E0B8B.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 48
      },
      {
        "scene": "S06",
        "title": "Nurturing Skillful Qualities: Watering the Flowers",
        "paragraphId": "S06-P05",
        "paragraphNumber": 5,
        "lines": [
          "daily, tireless effort and a fully gathered, attentive mind."
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "source": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第877經",
            "originalRelation": "原片下方引文",
            "originalText": "云何修斷？已起善法增益修習，生欲、方便、精勤、攝受，是為修斷。",
            "originalChineseText": "云何修斷？已起善法增益修習，生欲、方便、精勤、攝受，是為修斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第877經",
            "originalSourceHref": "../#Q09",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "sourceHref": "https://suttacentral.net/an4.13/en/sujato",
            "comparisonNote": "A corresponding Pāli right-effort formula, not an English translation of the Chinese wording in SA877.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/ABB524ED-47E1-4E5F-9F67-C308209E0B8B.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 49
      },
      {
        "scene": "S06",
        "title": "Nurturing Skillful Qualities: Watering the Flowers",
        "paragraphId": "S06-P06",
        "paragraphNumber": 6,
        "lines": [
          "Yet a passing moment of compassion in daily life,"
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "source": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第877經",
            "originalRelation": "原片下方引文",
            "originalText": "云何修斷？已起善法增益修習，生欲、方便、精勤、攝受，是為修斷。",
            "originalChineseText": "云何修斷？已起善法增益修習，生欲、方便、精勤、攝受，是為修斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第877經",
            "originalSourceHref": "../#Q09",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "sourceHref": "https://suttacentral.net/an4.13/en/sujato",
            "comparisonNote": "A corresponding Pāli right-effort formula, not an English translation of the Chinese wording in SA877.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/ABB524ED-47E1-4E5F-9F67-C308209E0B8B.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 50
      },
      {
        "scene": "S06",
        "title": "Nurturing Skillful Qualities: Watering the Flowers",
        "paragraphId": "S06-P07",
        "paragraphNumber": 7,
        "lines": [
          "or a brief moment of calm concentration in meditation,"
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "source": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第877經",
            "originalRelation": "原片下方引文",
            "originalText": "云何修斷？已起善法增益修習，生欲、方便、精勤、攝受，是為修斷。",
            "originalChineseText": "云何修斷？已起善法增益修習，生欲、方便、精勤、攝受，是為修斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第877經",
            "originalSourceHref": "../#Q09",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "sourceHref": "https://suttacentral.net/an4.13/en/sujato",
            "comparisonNote": "A corresponding Pāli right-effort formula, not an English translation of the Chinese wording in SA877.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/ABB524ED-47E1-4E5F-9F67-C308209E0B8B.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 51
      },
      {
        "scene": "S06",
        "title": "Nurturing Skillful Qualities: Watering the Flowers",
        "paragraphId": "S06-P08",
        "paragraphNumber": 8,
        "lines": [
          "is like a seedling in a greenhouse: delicate and easily lost."
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "source": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第877經",
            "originalRelation": "原片下方引文",
            "originalText": "云何修斷？已起善法增益修習，生欲、方便、精勤、攝受，是為修斷。",
            "originalChineseText": "云何修斷？已起善法增益修習，生欲、方便、精勤、攝受，是為修斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第877經",
            "originalSourceHref": "../#Q09",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "sourceHref": "https://suttacentral.net/an4.13/en/sujato",
            "comparisonNote": "A corresponding Pāli right-effort formula, not an English translation of the Chinese wording in SA877.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/ABB524ED-47E1-4E5F-9F67-C308209E0B8B.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 52
      },
      {
        "scene": "S06",
        "title": "Nurturing Skillful Qualities: Watering the Flowers",
        "paragraphId": "S06-P09",
        "paragraphNumber": 9,
        "lines": [
          "Simply helping a seed sprout is not enough. We must keep making an effort to protect its growth."
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "source": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第877經",
            "originalRelation": "原片下方引文",
            "originalText": "云何修斷？已起善法增益修習，生欲、方便、精勤、攝受，是為修斷。",
            "originalChineseText": "云何修斷？已起善法增益修習，生欲、方便、精勤、攝受，是為修斷。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第877經",
            "originalSourceHref": "../#Q09",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
            "sourceHref": "https://suttacentral.net/an4.13/en/sujato",
            "comparisonNote": "A corresponding Pāli right-effort formula, not an English translation of the Chinese wording in SA877.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/ABB524ED-47E1-4E5F-9F67-C308209E0B8B.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 53
      },
      {
        "scene": "S07",
        "title": "Six Stages of Growth",
        "paragraphId": "S07-P01",
        "paragraphNumber": 1,
        "lines": [
          "Under the kitten’s attentive care, the little flower passes through six wonderful stages."
        ],
        "quotes": [
          {
            "quoteId": "Q11",
            "source": "SN 49.1–12 · Sloping East, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed. These are the four right efforts.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "相應部 SN49.1",
            "originalRelation": "原片下方引文",
            "originalText": "為了已生起的諸善法之存續、不忘失、增大、成滿、修習圓滿使意欲生起、努力、發動活力、策心、勤奮，比丘們！這是四正勤。",
            "originalChineseText": "為了已生起的諸善法之存續、不忘失、增大、成滿、修習圓滿使意欲生起、努力、發動活力、策心、勤奮，比丘們！這是四正勤。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "相應部 SN49.1",
            "originalSourceHref": "../#Q11",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "SN 49.1–12 · Sloping East, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "sourceHref": "https://suttacentral.net/sn49.1-12/en/sujato",
            "comparisonNote": "The original illustration teaches six stages; Sujato’s English groups the growth formula as “remain, are not lost, but increase, mature, and are fully developed.”",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/ChatGPT Image 2026年7月12日 下午06_07_37.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 54
      },
      {
        "scene": "S07",
        "title": "Six Stages of Growth",
        "paragraphId": "S07-P02",
        "paragraphNumber": 2,
        "lines": [
          "First, it stays rooted in the soil. We let this small measure of peace and kindness remain safely in our minds."
        ],
        "quotes": [
          {
            "quoteId": "Q11",
            "source": "SN 49.1–12 · Sloping East, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed. These are the four right efforts.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "相應部 SN49.1",
            "originalRelation": "原片下方引文",
            "originalText": "為了已生起的諸善法之存續、不忘失、增大、成滿、修習圓滿使意欲生起、努力、發動活力、策心、勤奮，比丘們！這是四正勤。",
            "originalChineseText": "為了已生起的諸善法之存續、不忘失、增大、成滿、修習圓滿使意欲生起、努力、發動活力、策心、勤奮，比丘們！這是四正勤。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "相應部 SN49.1",
            "originalSourceHref": "../#Q11",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "SN 49.1–12 · Sloping East, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "sourceHref": "https://suttacentral.net/sn49.1-12/en/sujato",
            "comparisonNote": "The original illustration teaches six stages; Sujato’s English groups the growth formula as “remain, are not lost, but increase, mature, and are fully developed.”",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/ChatGPT Image 2026年7月12日 下午06_07_37.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 55
      },
      {
        "scene": "S07",
        "title": "Six Stages of Growth",
        "paragraphId": "S07-P03",
        "paragraphNumber": 3,
        "lines": [
          "Second, it survives the wind and rain without disappearing."
        ],
        "quotes": [
          {
            "quoteId": "Q11",
            "source": "SN 49.1–12 · Sloping East, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed. These are the four right efforts.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "相應部 SN49.1",
            "originalRelation": "原片下方引文",
            "originalText": "為了已生起的諸善法之存續、不忘失、增大、成滿、修習圓滿使意欲生起、努力、發動活力、策心、勤奮，比丘們！這是四正勤。",
            "originalChineseText": "為了已生起的諸善法之存續、不忘失、增大、成滿、修習圓滿使意欲生起、努力、發動活力、策心、勤奮，比丘們！這是四正勤。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "相應部 SN49.1",
            "originalSourceHref": "../#Q11",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "SN 49.1–12 · Sloping East, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "sourceHref": "https://suttacentral.net/sn49.1-12/en/sujato",
            "comparisonNote": "The original illustration teaches six stages; Sujato’s English groups the growth formula as “remain, are not lost, but increase, mature, and are fully developed.”",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/ChatGPT Image 2026年7月12日 下午06_07_37.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 56
      },
      {
        "scene": "S07",
        "title": "Six Stages of Growth",
        "paragraphId": "S07-P04",
        "paragraphNumber": 4,
        "lines": [
          "We stay aware and protect it like a seedling, so worldly distractions do not easily snuff it out."
        ],
        "quotes": [
          {
            "quoteId": "Q11",
            "source": "SN 49.1–12 · Sloping East, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed. These are the four right efforts.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "相應部 SN49.1",
            "originalRelation": "原片下方引文",
            "originalText": "為了已生起的諸善法之存續、不忘失、增大、成滿、修習圓滿使意欲生起、努力、發動活力、策心、勤奮，比丘們！這是四正勤。",
            "originalChineseText": "為了已生起的諸善法之存續、不忘失、增大、成滿、修習圓滿使意欲生起、努力、發動活力、策心、勤奮，比丘們！這是四正勤。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "相應部 SN49.1",
            "originalSourceHref": "../#Q11",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "SN 49.1–12 · Sloping East, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "sourceHref": "https://suttacentral.net/sn49.1-12/en/sujato",
            "comparisonNote": "The original illustration teaches six stages; Sujato’s English groups the growth formula as “remain, are not lost, but increase, mature, and are fully developed.”",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/ChatGPT Image 2026年7月12日 下午06_07_37.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 57
      },
      {
        "scene": "S07",
        "title": "Six Stages of Growth",
        "paragraphId": "S07-P05",
        "paragraphNumber": 5,
        "lines": [
          "Third, it grows in size. We let this good state build within the mind and become steadily deeper."
        ],
        "quotes": [
          {
            "quoteId": "Q11",
            "source": "SN 49.1–12 · Sloping East, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed. These are the four right efforts.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "相應部 SN49.1",
            "originalRelation": "原片下方引文",
            "originalText": "為了已生起的諸善法之存續、不忘失、增大、成滿、修習圓滿使意欲生起、努力、發動活力、策心、勤奮，比丘們！這是四正勤。",
            "originalChineseText": "為了已生起的諸善法之存續、不忘失、增大、成滿、修習圓滿使意欲生起、努力、發動活力、策心、勤奮，比丘們！這是四正勤。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "相應部 SN49.1",
            "originalSourceHref": "../#Q11",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "SN 49.1–12 · Sloping East, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "sourceHref": "https://suttacentral.net/sn49.1-12/en/sujato",
            "comparisonNote": "The original illustration teaches six stages; Sujato’s English groups the growth formula as “remain, are not lost, but increase, mature, and are fully developed.”",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/ChatGPT Image 2026年7月12日 下午06_07_37.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 58
      },
      {
        "scene": "S07",
        "title": "Six Stages of Growth",
        "paragraphId": "S07-P06",
        "paragraphNumber": 6,
        "lines": [
          "Fourth, its leaves spread outward."
        ],
        "quotes": [
          {
            "quoteId": "Q11",
            "source": "SN 49.1–12 · Sloping East, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed. These are the four right efforts.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "相應部 SN49.1",
            "originalRelation": "原片下方引文",
            "originalText": "為了已生起的諸善法之存續、不忘失、增大、成滿、修習圓滿使意欲生起、努力、發動活力、策心、勤奮，比丘們！這是四正勤。",
            "originalChineseText": "為了已生起的諸善法之存續、不忘失、增大、成滿、修習圓滿使意欲生起、努力、發動活力、策心、勤奮，比丘們！這是四正勤。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "相應部 SN49.1",
            "originalSourceHref": "../#Q11",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "SN 49.1–12 · Sloping East, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "sourceHref": "https://suttacentral.net/sn49.1-12/en/sujato",
            "comparisonNote": "The original illustration teaches six stages; Sujato’s English groups the growth formula as “remain, are not lost, but increase, mature, and are fully developed.”",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/ChatGPT Image 2026年7月12日 下午06_07_37.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 59
      },
      {
        "scene": "S07",
        "title": "Six Stages of Growth",
        "paragraphId": "S07-P07",
        "paragraphNumber": 7,
        "lines": [
          "We extend compassion and attention into every corner of daily life, touching those around us."
        ],
        "quotes": [
          {
            "quoteId": "Q11",
            "source": "SN 49.1–12 · Sloping East, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed. These are the four right efforts.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "相應部 SN49.1",
            "originalRelation": "原片下方引文",
            "originalText": "為了已生起的諸善法之存續、不忘失、增大、成滿、修習圓滿使意欲生起、努力、發動活力、策心、勤奮，比丘們！這是四正勤。",
            "originalChineseText": "為了已生起的諸善法之存續、不忘失、增大、成滿、修習圓滿使意欲生起、努力、發動活力、策心、勤奮，比丘們！這是四正勤。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "相應部 SN49.1",
            "originalSourceHref": "../#Q11",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "SN 49.1–12 · Sloping East, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "sourceHref": "https://suttacentral.net/sn49.1-12/en/sujato",
            "comparisonNote": "The original illustration teaches six stages; Sujato’s English groups the growth formula as “remain, are not lost, but increase, mature, and are fully developed.”",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/ChatGPT Image 2026年7月12日 下午06_07_37.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 60
      },
      {
        "scene": "S07",
        "title": "Six Stages of Growth",
        "paragraphId": "S07-P08",
        "paragraphNumber": 8,
        "lines": [
          "Fifth, through continued practice, an occasional experience becomes a steady way of living."
        ],
        "quotes": [
          {
            "quoteId": "Q11",
            "source": "SN 49.1–12 · Sloping East, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed. These are the four right efforts.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "相應部 SN49.1",
            "originalRelation": "原片下方引文",
            "originalText": "為了已生起的諸善法之存續、不忘失、增大、成滿、修習圓滿使意欲生起、努力、發動活力、策心、勤奮，比丘們！這是四正勤。",
            "originalChineseText": "為了已生起的諸善法之存續、不忘失、增大、成滿、修習圓滿使意欲生起、努力、發動活力、策心、勤奮，比丘們！這是四正勤。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "相應部 SN49.1",
            "originalSourceHref": "../#Q11",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "SN 49.1–12 · Sloping East, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "sourceHref": "https://suttacentral.net/sn49.1-12/en/sujato",
            "comparisonNote": "The original illustration teaches six stages; Sujato’s English groups the growth formula as “remain, are not lost, but increase, mature, and are fully developed.”",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/ChatGPT Image 2026年7月12日 下午06_07_37.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 61
      },
      {
        "scene": "S07",
        "title": "Six Stages of Growth",
        "paragraphId": "S07-P09",
        "paragraphNumber": 9,
        "lines": [
          "Sixth, this skillful quality bears the richest fruit of freedom, transforming our lives completely."
        ],
        "quotes": [
          {
            "quoteId": "Q11",
            "source": "SN 49.1–12 · Sloping East, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed. These are the four right efforts.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "相應部 SN49.1",
            "originalRelation": "原片下方引文",
            "originalText": "為了已生起的諸善法之存續、不忘失、增大、成滿、修習圓滿使意欲生起、努力、發動活力、策心、勤奮，比丘們！這是四正勤。",
            "originalChineseText": "為了已生起的諸善法之存續、不忘失、增大、成滿、修習圓滿使意欲生起、努力、發動活力、策心、勤奮，比丘們！這是四正勤。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "相應部 SN49.1",
            "originalSourceHref": "../#Q11",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "SN 49.1–12 · Sloping East, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
            "sourceHref": "https://suttacentral.net/sn49.1-12/en/sujato",
            "comparisonNote": "The original illustration teaches six stages; Sujato’s English groups the growth formula as “remain, are not lost, but increase, mature, and are fully developed.”",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/ChatGPT Image 2026年7月12日 下午06_07_37.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 62
      },
      {
        "scene": "S08",
        "title": "Knowing Ourselves: Looking in the Mirror",
        "paragraphId": "S08-P01",
        "paragraphNumber": 1,
        "lines": [
          "The scriptures give us a guide, rather than just one way that everyone must follow."
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "source": "AN 10.53 · Stagnation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA95",
            "text": "Suppose that, upon checking, a mendicant knows this: ‘I am often covetous, malicious, overcome with dullness and drowsiness, restless, doubtful, irritable, corrupted in mind, disturbed in body, lazy, and not immersed in samādhi.’ In order to give up those bad, unskillful qualities, they should apply extraordinary enthusiasm, effort, zeal, vigor, perseverance, mindfulness, and situational awareness. Suppose your clothes or head were on fire. In order to extinguish it, you’d apply extraordinary enthusiasm, effort, zeal, vigor, perseverance, mindfulness, and situational awareness.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "中阿含經 穢品住法經",
            "originalRelation": "原片下方引文",
            "originalText": "若比丘觀時，則知我多行增伺、瞋恚心、睡眠纏、掉貢高、疑惑、身諍、穢污心、不信、懈怠、無念、無定，多行惡慧者，彼比丘欲滅此惡不善法故，便以速求方便，學極精勤，正念正智，忍不令退。猶人為火燒頭、燒衣，急求方便救頭、救衣。",
            "originalChineseText": "若比丘觀時，則知我多行增伺、瞋恚心、睡眠纏、掉貢高、疑惑、身諍、穢污心、不信、懈怠、無念、無定，多行惡慧者，彼比丘欲滅此惡不善法故，便以速求方便，學極精勤，正念正智，忍不令退。猶人為火燒頭、燒衣，急求方便救頭、救衣。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "中阿含經 穢品住法經",
            "originalSourceHref": "../#Q12",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 10.53 · Stagnation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA95",
            "sourceHref": "https://suttacentral.net/an10.53/en/sujato",
            "comparisonNote": "The Pāli and Chinese lists of qualities differ; this is the unaltered Pāli list.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/E7010D9C-D875-4097-AC79-826166BD098A.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 63
      },
      {
        "scene": "S08",
        "title": "Knowing Ourselves: Looking in the Mirror",
        "paragraphId": "S08-P02",
        "paragraphNumber": 2,
        "lines": [
          "Another way to practice the four right efforts is to keep a clear understanding of ourselves."
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "source": "AN 10.53 · Stagnation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA95",
            "text": "Suppose that, upon checking, a mendicant knows this: ‘I am often covetous, malicious, overcome with dullness and drowsiness, restless, doubtful, irritable, corrupted in mind, disturbed in body, lazy, and not immersed in samādhi.’ In order to give up those bad, unskillful qualities, they should apply extraordinary enthusiasm, effort, zeal, vigor, perseverance, mindfulness, and situational awareness. Suppose your clothes or head were on fire. In order to extinguish it, you’d apply extraordinary enthusiasm, effort, zeal, vigor, perseverance, mindfulness, and situational awareness.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "中阿含經 穢品住法經",
            "originalRelation": "原片下方引文",
            "originalText": "若比丘觀時，則知我多行增伺、瞋恚心、睡眠纏、掉貢高、疑惑、身諍、穢污心、不信、懈怠、無念、無定，多行惡慧者，彼比丘欲滅此惡不善法故，便以速求方便，學極精勤，正念正智，忍不令退。猶人為火燒頭、燒衣，急求方便救頭、救衣。",
            "originalChineseText": "若比丘觀時，則知我多行增伺、瞋恚心、睡眠纏、掉貢高、疑惑、身諍、穢污心、不信、懈怠、無念、無定，多行惡慧者，彼比丘欲滅此惡不善法故，便以速求方便，學極精勤，正念正智，忍不令退。猶人為火燒頭、燒衣，急求方便救頭、救衣。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "中阿含經 穢品住法經",
            "originalSourceHref": "../#Q12",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 10.53 · Stagnation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA95",
            "sourceHref": "https://suttacentral.net/an10.53/en/sujato",
            "comparisonNote": "The Pāli and Chinese lists of qualities differ; this is the unaltered Pāli list.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/E7010D9C-D875-4097-AC79-826166BD098A.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 64
      },
      {
        "scene": "S08",
        "title": "Knowing Ourselves: Looking in the Mirror",
        "paragraphId": "S08-P03",
        "paragraphNumber": 3,
        "lines": [
          "The kitten places a clear mirror in the garden."
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "source": "AN 10.53 · Stagnation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA95",
            "text": "Suppose that, upon checking, a mendicant knows this: ‘I am often covetous, malicious, overcome with dullness and drowsiness, restless, doubtful, irritable, corrupted in mind, disturbed in body, lazy, and not immersed in samādhi.’ In order to give up those bad, unskillful qualities, they should apply extraordinary enthusiasm, effort, zeal, vigor, perseverance, mindfulness, and situational awareness. Suppose your clothes or head were on fire. In order to extinguish it, you’d apply extraordinary enthusiasm, effort, zeal, vigor, perseverance, mindfulness, and situational awareness.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "中阿含經 穢品住法經",
            "originalRelation": "原片下方引文",
            "originalText": "若比丘觀時，則知我多行增伺、瞋恚心、睡眠纏、掉貢高、疑惑、身諍、穢污心、不信、懈怠、無念、無定，多行惡慧者，彼比丘欲滅此惡不善法故，便以速求方便，學極精勤，正念正智，忍不令退。猶人為火燒頭、燒衣，急求方便救頭、救衣。",
            "originalChineseText": "若比丘觀時，則知我多行增伺、瞋恚心、睡眠纏、掉貢高、疑惑、身諍、穢污心、不信、懈怠、無念、無定，多行惡慧者，彼比丘欲滅此惡不善法故，便以速求方便，學極精勤，正念正智，忍不令退。猶人為火燒頭、燒衣，急求方便救頭、救衣。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "中阿含經 穢品住法經",
            "originalSourceHref": "../#Q12",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 10.53 · Stagnation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA95",
            "sourceHref": "https://suttacentral.net/an10.53/en/sujato",
            "comparisonNote": "The Pāli and Chinese lists of qualities differ; this is the unaltered Pāli list.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/E7010D9C-D875-4097-AC79-826166BD098A.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 65
      },
      {
        "scene": "S08",
        "title": "Knowing Ourselves: Looking in the Mirror",
        "paragraphId": "S08-P04",
        "paragraphNumber": 4,
        "lines": [
          "He can see which dark clouds of the five hindrances are present in him,"
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "source": "AN 10.53 · Stagnation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA95",
            "text": "Suppose that, upon checking, a mendicant knows this: ‘I am often covetous, malicious, overcome with dullness and drowsiness, restless, doubtful, irritable, corrupted in mind, disturbed in body, lazy, and not immersed in samādhi.’ In order to give up those bad, unskillful qualities, they should apply extraordinary enthusiasm, effort, zeal, vigor, perseverance, mindfulness, and situational awareness. Suppose your clothes or head were on fire. In order to extinguish it, you’d apply extraordinary enthusiasm, effort, zeal, vigor, perseverance, mindfulness, and situational awareness.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "中阿含經 穢品住法經",
            "originalRelation": "原片下方引文",
            "originalText": "若比丘觀時，則知我多行增伺、瞋恚心、睡眠纏、掉貢高、疑惑、身諍、穢污心、不信、懈怠、無念、無定，多行惡慧者，彼比丘欲滅此惡不善法故，便以速求方便，學極精勤，正念正智，忍不令退。猶人為火燒頭、燒衣，急求方便救頭、救衣。",
            "originalChineseText": "若比丘觀時，則知我多行增伺、瞋恚心、睡眠纏、掉貢高、疑惑、身諍、穢污心、不信、懈怠、無念、無定，多行惡慧者，彼比丘欲滅此惡不善法故，便以速求方便，學極精勤，正念正智，忍不令退。猶人為火燒頭、燒衣，急求方便救頭、救衣。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "中阿含經 穢品住法經",
            "originalSourceHref": "../#Q12",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 10.53 · Stagnation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA95",
            "sourceHref": "https://suttacentral.net/an10.53/en/sujato",
            "comparisonNote": "The Pāli and Chinese lists of qualities differ; this is the unaltered Pāli list.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/E7010D9C-D875-4097-AC79-826166BD098A.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 66
      },
      {
        "scene": "S08",
        "title": "Knowing Ourselves: Looking in the Mirror",
        "paragraphId": "S08-P05",
        "paragraphNumber": 5,
        "lines": [
          "and which little flowers of skillful qualities are already growing."
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "source": "AN 10.53 · Stagnation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA95",
            "text": "Suppose that, upon checking, a mendicant knows this: ‘I am often covetous, malicious, overcome with dullness and drowsiness, restless, doubtful, irritable, corrupted in mind, disturbed in body, lazy, and not immersed in samādhi.’ In order to give up those bad, unskillful qualities, they should apply extraordinary enthusiasm, effort, zeal, vigor, perseverance, mindfulness, and situational awareness. Suppose your clothes or head were on fire. In order to extinguish it, you’d apply extraordinary enthusiasm, effort, zeal, vigor, perseverance, mindfulness, and situational awareness.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "中阿含經 穢品住法經",
            "originalRelation": "原片下方引文",
            "originalText": "若比丘觀時，則知我多行增伺、瞋恚心、睡眠纏、掉貢高、疑惑、身諍、穢污心、不信、懈怠、無念、無定，多行惡慧者，彼比丘欲滅此惡不善法故，便以速求方便，學極精勤，正念正智，忍不令退。猶人為火燒頭、燒衣，急求方便救頭、救衣。",
            "originalChineseText": "若比丘觀時，則知我多行增伺、瞋恚心、睡眠纏、掉貢高、疑惑、身諍、穢污心、不信、懈怠、無念、無定，多行惡慧者，彼比丘欲滅此惡不善法故，便以速求方便，學極精勤，正念正智，忍不令退。猶人為火燒頭、燒衣，急求方便救頭、救衣。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "中阿含經 穢品住法經",
            "originalSourceHref": "../#Q12",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 10.53 · Stagnation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA95",
            "sourceHref": "https://suttacentral.net/an10.53/en/sujato",
            "comparisonNote": "The Pāli and Chinese lists of qualities differ; this is the unaltered Pāli list.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/E7010D9C-D875-4097-AC79-826166BD098A.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 67
      },
      {
        "scene": "S08",
        "title": "Knowing Ourselves: Looking in the Mirror",
        "paragraphId": "S08-P06",
        "paragraphNumber": 6,
        "lines": [
          "When we see the hindrances clearly, we use mindfulness and awareness to choose a suitable way to give them up."
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "source": "AN 10.53 · Stagnation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA95",
            "text": "Suppose that, upon checking, a mendicant knows this: ‘I am often covetous, malicious, overcome with dullness and drowsiness, restless, doubtful, irritable, corrupted in mind, disturbed in body, lazy, and not immersed in samādhi.’ In order to give up those bad, unskillful qualities, they should apply extraordinary enthusiasm, effort, zeal, vigor, perseverance, mindfulness, and situational awareness. Suppose your clothes or head were on fire. In order to extinguish it, you’d apply extraordinary enthusiasm, effort, zeal, vigor, perseverance, mindfulness, and situational awareness.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "中阿含經 穢品住法經",
            "originalRelation": "原片下方引文",
            "originalText": "若比丘觀時，則知我多行增伺、瞋恚心、睡眠纏、掉貢高、疑惑、身諍、穢污心、不信、懈怠、無念、無定，多行惡慧者，彼比丘欲滅此惡不善法故，便以速求方便，學極精勤，正念正智，忍不令退。猶人為火燒頭、燒衣，急求方便救頭、救衣。",
            "originalChineseText": "若比丘觀時，則知我多行增伺、瞋恚心、睡眠纏、掉貢高、疑惑、身諍、穢污心、不信、懈怠、無念、無定，多行惡慧者，彼比丘欲滅此惡不善法故，便以速求方便，學極精勤，正念正智，忍不令退。猶人為火燒頭、燒衣，急求方便救頭、救衣。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "中阿含經 穢品住法經",
            "originalSourceHref": "../#Q12",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 10.53 · Stagnation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA95",
            "sourceHref": "https://suttacentral.net/an10.53/en/sujato",
            "comparisonNote": "The Pāli and Chinese lists of qualities differ; this is the unaltered Pāli list.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/E7010D9C-D875-4097-AC79-826166BD098A.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 68
      },
      {
        "scene": "S08",
        "title": "Knowing Ourselves: Looking in the Mirror",
        "paragraphId": "S08-P07",
        "paragraphNumber": 7,
        "lines": [
          "When we see skillful qualities beginning to sprout, we keep making an effort so that they do not decline."
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "source": "AN 10.53 · Stagnation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA95",
            "text": "Suppose that, upon checking, a mendicant knows this: ‘I am often covetous, malicious, overcome with dullness and drowsiness, restless, doubtful, irritable, corrupted in mind, disturbed in body, lazy, and not immersed in samādhi.’ In order to give up those bad, unskillful qualities, they should apply extraordinary enthusiasm, effort, zeal, vigor, perseverance, mindfulness, and situational awareness. Suppose your clothes or head were on fire. In order to extinguish it, you’d apply extraordinary enthusiasm, effort, zeal, vigor, perseverance, mindfulness, and situational awareness.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "中阿含經 穢品住法經",
            "originalRelation": "原片下方引文",
            "originalText": "若比丘觀時，則知我多行增伺、瞋恚心、睡眠纏、掉貢高、疑惑、身諍、穢污心、不信、懈怠、無念、無定，多行惡慧者，彼比丘欲滅此惡不善法故，便以速求方便，學極精勤，正念正智，忍不令退。猶人為火燒頭、燒衣，急求方便救頭、救衣。",
            "originalChineseText": "若比丘觀時，則知我多行增伺、瞋恚心、睡眠纏、掉貢高、疑惑、身諍、穢污心、不信、懈怠、無念、無定，多行惡慧者，彼比丘欲滅此惡不善法故，便以速求方便，學極精勤，正念正智，忍不令退。猶人為火燒頭、燒衣，急求方便救頭、救衣。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "中阿含經 穢品住法經",
            "originalSourceHref": "../#Q12",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 10.53 · Stagnation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA95",
            "sourceHref": "https://suttacentral.net/an10.53/en/sujato",
            "comparisonNote": "The Pāli and Chinese lists of qualities differ; this is the unaltered Pāli list.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/E7010D9C-D875-4097-AC79-826166BD098A.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 69
      },
      {
        "scene": "S08",
        "title": "Knowing Ourselves: Looking in the Mirror",
        "paragraphId": "S08-P08",
        "paragraphNumber": 8,
        "lines": [
          "Whichever way we practice, the heart of it is unflagging effort, mindfulness, and awareness."
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "source": "AN 10.53 · Stagnation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA95",
            "text": "Suppose that, upon checking, a mendicant knows this: ‘I am often covetous, malicious, overcome with dullness and drowsiness, restless, doubtful, irritable, corrupted in mind, disturbed in body, lazy, and not immersed in samādhi.’ In order to give up those bad, unskillful qualities, they should apply extraordinary enthusiasm, effort, zeal, vigor, perseverance, mindfulness, and situational awareness. Suppose your clothes or head were on fire. In order to extinguish it, you’d apply extraordinary enthusiasm, effort, zeal, vigor, perseverance, mindfulness, and situational awareness.",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "中阿含經 穢品住法經",
            "originalRelation": "原片下方引文",
            "originalText": "若比丘觀時，則知我多行增伺、瞋恚心、睡眠纏、掉貢高、疑惑、身諍、穢污心、不信、懈怠、無念、無定，多行惡慧者，彼比丘欲滅此惡不善法故，便以速求方便，學極精勤，正念正智，忍不令退。猶人為火燒頭、燒衣，急求方便救頭、救衣。",
            "originalChineseText": "若比丘觀時，則知我多行增伺、瞋恚心、睡眠纏、掉貢高、疑惑、身諍、穢污心、不信、懈怠、無念、無定，多行惡慧者，彼比丘欲滅此惡不善法故，便以速求方便，學極精勤，正念正智，忍不令退。猶人為火燒頭、燒衣，急求方便救頭、救衣。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "中阿含經 穢品住法經",
            "originalSourceHref": "../#Q12",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 10.53 · Stagnation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA95",
            "sourceHref": "https://suttacentral.net/an10.53/en/sujato",
            "comparisonNote": "The Pāli and Chinese lists of qualities differ; this is the unaltered Pāli list.",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/E7010D9C-D875-4097-AC79-826166BD098A.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 70
      },
      {
        "scene": "S09",
        "title": "Tuning the Strings: Balanced Effort",
        "paragraphId": "S09-P01",
        "paragraphNumber": 1,
        "lines": [
          "Does making an effort mean driving ourselves hard every day, without a moment’s rest?"
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "source": "AN 6.55 · With Soṇa — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA254",
            "text": "“In the same way, Soṇa, when energy is too forceful it leads to restlessness. When energy is too slack it leads to laziness. So, Soṇa, you should focus on energy and serenity, find a balance of the faculties, and learn the character of this situation.”",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第254經",
            "originalRelation": "原片下方引文",
            "originalText": "精進太急，增其掉悔，精進太緩，令人懈怠，是故汝當平等修習攝受，莫著、莫放逸、莫取相。",
            "originalChineseText": "精進太急，增其掉悔，精進太緩，令人懈怠，是故汝當平等修習攝受，莫著、莫放逸、莫取相。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第254經",
            "originalSourceHref": "../#Q13",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 6.55 · With Soṇa — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA254",
            "sourceHref": "https://suttacentral.net/an6.55/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/7BE74676-33B3-4D55-9E80-FABA537C37E9.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 71
      },
      {
        "scene": "S09",
        "title": "Tuning the Strings: Balanced Effort",
        "paragraphId": "S09-P02",
        "paragraphNumber": 2,
        "lines": [
          "The Buddha reminded us through the example of playing a stringed instrument."
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "source": "AN 6.55 · With Soṇa — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA254",
            "text": "“In the same way, Soṇa, when energy is too forceful it leads to restlessness. When energy is too slack it leads to laziness. So, Soṇa, you should focus on energy and serenity, find a balance of the faculties, and learn the character of this situation.”",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第254經",
            "originalRelation": "原片下方引文",
            "originalText": "精進太急，增其掉悔，精進太緩，令人懈怠，是故汝當平等修習攝受，莫著、莫放逸、莫取相。",
            "originalChineseText": "精進太急，增其掉悔，精進太緩，令人懈怠，是故汝當平等修習攝受，莫著、莫放逸、莫取相。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第254經",
            "originalSourceHref": "../#Q13",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 6.55 · With Soṇa — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA254",
            "sourceHref": "https://suttacentral.net/an6.55/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/7BE74676-33B3-4D55-9E80-FABA537C37E9.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 72
      },
      {
        "scene": "S09",
        "title": "Tuning the Strings: Balanced Effort",
        "paragraphId": "S09-P03",
        "paragraphNumber": 3,
        "lines": [
          "If a string is pulled too tight, it snaps. If it is too loose, it will not make a sound."
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "source": "AN 6.55 · With Soṇa — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA254",
            "text": "“In the same way, Soṇa, when energy is too forceful it leads to restlessness. When energy is too slack it leads to laziness. So, Soṇa, you should focus on energy and serenity, find a balance of the faculties, and learn the character of this situation.”",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第254經",
            "originalRelation": "原片下方引文",
            "originalText": "精進太急，增其掉悔，精進太緩，令人懈怠，是故汝當平等修習攝受，莫著、莫放逸、莫取相。",
            "originalChineseText": "精進太急，增其掉悔，精進太緩，令人懈怠，是故汝當平等修習攝受，莫著、莫放逸、莫取相。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第254經",
            "originalSourceHref": "../#Q13",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 6.55 · With Soṇa — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA254",
            "sourceHref": "https://suttacentral.net/an6.55/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/7BE74676-33B3-4D55-9E80-FABA537C37E9.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 73
      },
      {
        "scene": "S09",
        "title": "Tuning the Strings: Balanced Effort",
        "paragraphId": "S09-P04",
        "paragraphNumber": 4,
        "lines": [
          "Only when it is neither too tight nor too loose can we play a beautiful melody."
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "source": "AN 6.55 · With Soṇa — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA254",
            "text": "“In the same way, Soṇa, when energy is too forceful it leads to restlessness. When energy is too slack it leads to laziness. So, Soṇa, you should focus on energy and serenity, find a balance of the faculties, and learn the character of this situation.”",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第254經",
            "originalRelation": "原片下方引文",
            "originalText": "精進太急，增其掉悔，精進太緩，令人懈怠，是故汝當平等修習攝受，莫著、莫放逸、莫取相。",
            "originalChineseText": "精進太急，增其掉悔，精進太緩，令人懈怠，是故汝當平等修習攝受，莫著、莫放逸、莫取相。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第254經",
            "originalSourceHref": "../#Q13",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 6.55 · With Soṇa — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA254",
            "sourceHref": "https://suttacentral.net/an6.55/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/7BE74676-33B3-4D55-9E80-FABA537C37E9.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 74
      },
      {
        "scene": "S09",
        "title": "Tuning the Strings: Balanced Effort",
        "paragraphId": "S09-P05",
        "paragraphNumber": 5,
        "lines": [
          "Practice is the same."
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "source": "AN 6.55 · With Soṇa — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA254",
            "text": "“In the same way, Soṇa, when energy is too forceful it leads to restlessness. When energy is too slack it leads to laziness. So, Soṇa, you should focus on energy and serenity, find a balance of the faculties, and learn the character of this situation.”",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第254經",
            "originalRelation": "原片下方引文",
            "originalText": "精進太急，增其掉悔，精進太緩，令人懈怠，是故汝當平等修習攝受，莫著、莫放逸、莫取相。",
            "originalChineseText": "精進太急，增其掉悔，精進太緩，令人懈怠，是故汝當平等修習攝受，莫著、莫放逸、莫取相。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第254經",
            "originalSourceHref": "../#Q13",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 6.55 · With Soṇa — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA254",
            "sourceHref": "https://suttacentral.net/an6.55/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/7BE74676-33B3-4D55-9E80-FABA537C37E9.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 75
      },
      {
        "scene": "S09",
        "title": "Tuning the Strings: Balanced Effort",
        "paragraphId": "S09-P06",
        "paragraphNumber": 6,
        "lines": [
          "Pushing too hard makes the mind anxious and restless. Being too lax lets it sink into drowsiness and decline."
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "source": "AN 6.55 · With Soṇa — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA254",
            "text": "“In the same way, Soṇa, when energy is too forceful it leads to restlessness. When energy is too slack it leads to laziness. So, Soṇa, you should focus on energy and serenity, find a balance of the faculties, and learn the character of this situation.”",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第254經",
            "originalRelation": "原片下方引文",
            "originalText": "精進太急，增其掉悔，精進太緩，令人懈怠，是故汝當平等修習攝受，莫著、莫放逸、莫取相。",
            "originalChineseText": "精進太急，增其掉悔，精進太緩，令人懈怠，是故汝當平等修習攝受，莫著、莫放逸、莫取相。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第254經",
            "originalSourceHref": "../#Q13",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 6.55 · With Soṇa — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA254",
            "sourceHref": "https://suttacentral.net/an6.55/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/7BE74676-33B3-4D55-9E80-FABA537C37E9.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 76
      },
      {
        "scene": "S09",
        "title": "Tuning the Strings: Balanced Effort",
        "paragraphId": "S09-P07",
        "paragraphNumber": 7,
        "lines": [
          "This is the central wisdom of the four right efforts: balanced effort along the middle way."
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "source": "AN 6.55 · With Soṇa — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA254",
            "text": "“In the same way, Soṇa, when energy is too forceful it leads to restlessness. When energy is too slack it leads to laziness. So, Soṇa, you should focus on energy and serenity, find a balance of the faculties, and learn the character of this situation.”",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第254經",
            "originalRelation": "原片下方引文",
            "originalText": "精進太急，增其掉悔，精進太緩，令人懈怠，是故汝當平等修習攝受，莫著、莫放逸、莫取相。",
            "originalChineseText": "精進太急，增其掉悔，精進太緩，令人懈怠，是故汝當平等修習攝受，莫著、莫放逸、莫取相。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第254經",
            "originalSourceHref": "../#Q13",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 6.55 · With Soṇa — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA254",
            "sourceHref": "https://suttacentral.net/an6.55/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/7BE74676-33B3-4D55-9E80-FABA537C37E9.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 77
      },
      {
        "scene": "S09",
        "title": "Tuning the Strings: Balanced Effort",
        "paragraphId": "S09-P08",
        "paragraphNumber": 8,
        "lines": [
          "Our practice can follow the rhythms of the mind and find a comfortable point of balance."
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "source": "AN 6.55 · With Soṇa — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA254",
            "text": "“In the same way, Soṇa, when energy is too forceful it leads to restlessness. When energy is too slack it leads to laziness. So, Soṇa, you should focus on energy and serenity, find a balance of the faculties, and learn the character of this situation.”",
            "relation": "Verbatim Pāli comparison",
            "originalSource": "雜阿含經第254經",
            "originalRelation": "原片下方引文",
            "originalText": "精進太急，增其掉悔，精進太緩，令人懈怠，是故汝當平等修習攝受，莫著、莫放逸、莫取相。",
            "originalChineseText": "精進太急，增其掉悔，精進太緩，令人懈怠，是故汝當平等修習攝受，莫著、莫放逸、莫取相。",
            "originalChineseLabel": "Original Chinese quotation (source used by this picture book)",
            "originalSourceLabel": "雜阿含經第254經",
            "originalSourceHref": "../#Q13",
            "verification": "official_verbatim_excerpt",
            "sourceLabel": "AN 6.55 · With Soṇa — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA254",
            "sourceHref": "https://suttacentral.net/an6.55/en/sujato",
            "comparisonNote": "",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/7BE74676-33B3-4D55-9E80-FABA537C37E9.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 78
      },
      {
        "scene": "S10",
        "title": "The Four Right Efforts at a Glance",
        "paragraphId": "S10-P01",
        "paragraphNumber": 1,
        "lines": [
          "With the strings of the heart in tune, the little boat can follow the Ganges’ current and flow naturally toward the peaceful sea of extinguishment."
        ],
        "quotes": [],
        "image": "../../docs/right-effort/assets/6FEE22D5-C7AA-476E-810C-DDE063530A82.png",
        "dimensions": [
          1672,
          941
        ],
        "index": 79
      },
      {
        "scene": "S11",
        "title": "A Note on Reading",
        "lines": [
          "This picture book is based on the Āgama discourses.",
          "To bring readers closer to the Dharma, we use illustrations and everyday language to explain the teachings.",
          "A picture book’s interpretation is necessarily brief and cannot convey every depth of the original discourses.",
          "This book also draws on the Connected Discourses on the four right efforts. Please let the original scriptures guide your understanding.",
          "We warmly encourage you to read the original texts and reflect carefully on the Buddha’s wisdom and compassion.",
          "We hope this picture book can be a starting point for your journey into the discourses."
        ],
        "quotes": [],
        "image": null,
        "dimensions": null,
        "afterword": true,
        "index": 80
      }
    ],
    "lang": "en",
    "bookTitle": "The Four Right Efforts",
    "totalPages": 81,
    "stringMap": {
      "已生惡令滅": "Give up unskillful qualities that have arisen",
      "未生惡令不起": "Prevent unskillful qualities from arising",
      "未生善令起": "Bring forth skillful qualities",
      "已生善令增長": "Nurture skillful qualities",
      "生欲": "Generate enthusiasm",
      "方便": "Try skillful means",
      "精勤": "Make a diligent effort",
      "心攝受": "Gather the mind",
      "存續／安住": "Remain / stay rooted",
      "不消失／不忘失": "Not lost / not forgotten",
      "增加": "Increase",
      "擴大／廣大": "Expand / spread",
      "修習": "Develop",
      "圓滿": "Fulfill",
      "已生惡法，願它止息。\n未生惡法，願它不生。\n未生善法，願它生起。\n已生善法，願它增長。": "May arisen unskillful qualities cease.\nMay unarisen unskillful qualities not arise.\nMay unarisen skillful qualities arise.\nMay arisen skillful qualities grow.",
      "眼": "Eye",
      "耳": "Ear",
      "鼻": "Nose",
      "舌": "Tongue",
      "身": "Body",
      "意": "Mind",
      "① 生欲\n點燃內心的火花": "① Generate enthusiasm\nLight the spark within",
      "② 方便\n尋找智慧的工具": "② Try skillful means\nFind the tools of wisdom",
      "③ 精勤\n滴下汗水的\n主動投入": "③ Make a diligent effort\nPut your energy\ninto action",
      "④ 心攝受\n收攝身心的\n全然安住": "④ Gather the mind\nGather body and mind\nand settle completely",
      "我一定要\n讓這裡\n變得清淨！": "I will make\nthis place\nclean and clear!",
      "啊！\n原來可以\n這樣做！": "Ah!\nNow I see\na way to do it!",
      "方便實修": "Practice Methods",
      "四念處": "Four Mindfulness\nMeditations",
      "不淨觀": "Contemplating\nUgliness",
      "觀息觀": "Breath\nContemplation",
      "八正道": "The Noble\nEightfold Path",
      "① 存續／安住": "① Remain / stay rooted",
      "② 不消失／不忘失": "② Not lost / not forgotten",
      "③ 增加": "③ Increase",
      "④ 擴大／廣大": "④ Expand / spread",
      "⑤ 修習": "⑤ Develop",
      "⑥ 圓滿": "⑥ Fulfill"
    },
    "labels": {
      "已生惡令滅": "Give up unskillful qualities that have arisen",
      "未生惡令不起": "Prevent unskillful qualities from arising",
      "未生善令起": "Bring forth skillful qualities",
      "已生善令增長": "Nurture skillful qualities",
      "生欲": "Generate enthusiasm",
      "方便": "Try skillful means",
      "精勤": "Make a diligent effort",
      "心攝受": "Gather the mind",
      "存續／安住": "Remain / stay rooted",
      "不消失／不忘失": "Not lost / not forgotten",
      "增加": "Increase",
      "擴大／廣大": "Expand / spread",
      "修習": "Develop",
      "圓滿": "Fulfill",
      "已生惡法，願它止息。\n未生惡法，願它不生。\n未生善法，願它生起。\n已生善法，願它增長。": "May arisen unskillful qualities cease.\nMay unarisen unskillful qualities not arise.\nMay unarisen skillful qualities arise.\nMay arisen skillful qualities grow.",
      "眼": "Eye",
      "耳": "Ear",
      "鼻": "Nose",
      "舌": "Tongue",
      "身": "Body",
      "意": "Mind"
    },
    "sceneTitles": {
      "S01": "The Sail of Effort",
      "S02": "Ethics as the Ground: Giving Up What Has Arisen",
      "S03": "Enthusiasm, Skillful Means, Effort, and Gathering the Mind",
      "S04": "Preventing What Has Not Arisen: Guarding the Six Faculties",
      "S05": "Sowing and Protecting Skillful Qualities",
      "S06": "Nurturing Skillful Qualities: Watering the Flowers",
      "S07": "Six Stages of Growth",
      "S08": "Knowing Ourselves: Looking in the Mirror",
      "S09": "Tuning the Strings: Balanced Effort",
      "S10": "The Four Right Efforts at a Glance",
      "S11": "A Note on Reading"
    },
    "artworkDescriptions": {
      "S01": "The Sail of Effort",
      "S02": "Ethics as the Ground: Giving Up What Has Arisen",
      "S03": "Enthusiasm, Skillful Means, Effort, and Gathering the Mind",
      "S04": "Preventing What Has Not Arisen: Guarding the Six Faculties",
      "S05": "Sowing and Protecting Skillful Qualities",
      "S06": "Nurturing Skillful Qualities: Watering the Flowers",
      "S07": "Six Stages of Growth",
      "S08": "Knowing Ourselves: Looking in the Mirror",
      "S09": "Tuning the Strings: Balanced Effort",
      "S10": "The Four Right Efforts at a Glance",
      "S11": "A Note on Reading"
    },
    "ui": {},
    "canonicalCredits": "English Pāli excerpts: Bhikkhu Sujato / SuttaCentral / CC0. Chinese Āgama originals and later commentarial teaching are separately identified.",
    "sources": [
      {
        "id": "Q01",
        "uid": "sn49.1-12",
        "chineseSource": "相應部 SN49.1",
        "relation": "same Pāli source",
        "text": "The Ganges River slants, slopes, and inclines to the east. In the same way, a mendicant who develops and cultivates the four right efforts slants, slopes, and inclines to extinguishment.",
        "source": "https://suttacentral.net/sn49.1-12/en/sujato",
        "sourceLabel": "SN 49.1–12 · Sloping East, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "sn49.1-12:2.1",
          "sn49.1-12:2.2"
        ],
        "segmentGroups": [
          [
            "sn49.1-12:2.1",
            "sn49.1-12:2.2"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q02",
        "uid": "sn49.23-34",
        "chineseSource": "相應部 SN49.23–24",
        "relation": "same Pāli source",
        "text": "“Mendicants, all the hard work that gets done depends on the earth and is grounded on the earth. In the same way, a mendicant develops and cultivates the four right efforts depending on and grounded on ethics.",
        "source": "https://suttacentral.net/sn49.23-34/en/sujato",
        "sourceLabel": "SN 49.23–34 · Hard Work, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "sn49.23-34:1.1",
          "sn49.23-34:1.2"
        ],
        "segmentGroups": [
          [
            "sn49.23-34:1.1",
            "sn49.23-34:1.2"
          ]
        ],
        "comparisonNote": "SuttaCentral publishes SN49.23–34 as a grouped text; the earth-and-ethics passage appears in that group.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q03",
        "uid": "an4.13",
        "chineseSource": "雜阿含經第877經",
        "relation": "related formula",
        "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that bad, unskillful qualities that have arisen are given up.",
        "source": "https://suttacentral.net/an4.13/en/sujato",
        "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an4.13:1.4"
        ],
        "segmentGroups": [
          [
            "an4.13:1.4"
          ]
        ],
        "comparisonNote": "The Chinese SA877 classification and the Pāli formula are presented as distinct witnesses; this is the corresponding effort to give up arisen unskillful qualities.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q04",
        "uid": "an4.13",
        "chineseSource": "雜阿含經第879經",
        "relation": "related formula",
        "text": "A mendicant generates enthusiasm, tries, makes an effort, exerts the mind, and strives so that bad, unskillful qualities don’t arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that bad, unskillful qualities that have arisen are given up. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed. These are the four right efforts.",
        "source": "https://suttacentral.net/an4.13/en/sujato",
        "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an4.13:1.3",
          "an4.13:1.4",
          "an4.13:1.5",
          "an4.13:1.6",
          "an4.13:1.7"
        ],
        "segmentGroups": [
          [
            "an4.13:1.3",
            "an4.13:1.4",
            "an4.13:1.5",
            "an4.13:1.6",
            "an4.13:1.7"
          ]
        ],
        "comparisonNote": "SA879 calls the broader fourfold formula “the effort to give up”; AN4.13 presents the four right efforts together. Their classification headings are not identical.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q05",
        "uid": "an4.13",
        "chineseSource": "雜阿含經第877經",
        "relation": "related formula",
        "text": "A mendicant generates enthusiasm, tries, makes an effort, exerts the mind, and strives so that bad, unskillful qualities don’t arise.",
        "source": "https://suttacentral.net/an4.13/en/sujato",
        "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an4.13:1.3"
        ],
        "segmentGroups": [
          [
            "an4.13:1.3"
          ]
        ],
        "comparisonNote": "A corresponding Pāli right-effort formula, not an English translation of the Chinese wording in SA877.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q06",
        "uid": "an4.14",
        "chineseSource": "雜阿含經第879經",
        "relation": "parallel to SA879",
        "text": "And what, mendicants, is the effort to restrain? When a mendicant sees a sight with their eyes, they don’t get caught up in the features and details. If the faculty of sight were left unrestrained, bad unskillful qualities of covetousness and displeasure would become overwhelming. For this reason, they practice restraint, protecting the faculty of sight, and achieving its restraint. When they hear a sound with their ears … When they smell an odor with their nose … When they taste a flavor with their tongue … When they feel a touch with their body … When they know an idea with their mind, they don’t get caught up in the features and details. If the faculty of mind were left unrestrained, bad unskillful qualities of covetousness and displeasure would become overwhelming. For this reason, they practice restraint, protecting the faculty of mind, and achieving its restraint. This is called the effort to restrain.",
        "source": "https://suttacentral.net/an4.14/en/sujato",
        "sourceLabel": "AN 4.14 · Restraint — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA879",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an4.14:1.4",
          "an4.14:1.5",
          "an4.14:1.6",
          "an4.14:1.7",
          "an4.14:1.8",
          "an4.14:1.9",
          "an4.14:1.10",
          "an4.14:1.11",
          "an4.14:1.12",
          "an4.14:1.13"
        ],
        "segmentGroups": [
          [
            "an4.14:1.4",
            "an4.14:1.5",
            "an4.14:1.6",
            "an4.14:1.7",
            "an4.14:1.8",
            "an4.14:1.9",
            "an4.14:1.10",
            "an4.14:1.11",
            "an4.14:1.12",
            "an4.14:1.13"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q07",
        "uid": "an4.13",
        "chineseSource": "雜阿含經第877經",
        "relation": "related formula",
        "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities arise.",
        "source": "https://suttacentral.net/an4.13/en/sujato",
        "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an4.13:1.5"
        ],
        "segmentGroups": [
          [
            "an4.13:1.5"
          ]
        ],
        "comparisonNote": "A corresponding Pāli right-effort formula, not an English translation of the Chinese wording in SA877.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q08",
        "uid": "an4.14",
        "chineseSource": "雜阿含經第879經",
        "relation": "parallel to SA879",
        "text": "And what, mendicants, is the effort to preserve? It’s when a mendicant preserves a meditation subject that’s a fine basis of immersion: the perception of a skeleton, a worm-infested corpse, a livid corpse, a split open corpse, or a bloated corpse. This is called the effort to preserve.",
        "source": "https://suttacentral.net/an4.14/en/sujato",
        "sourceLabel": "AN 4.14 · Restraint — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA879",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an4.14:4.1",
          "an4.14:4.2",
          "an4.14:4.3"
        ],
        "segmentGroups": [
          [
            "an4.14:4.1",
            "an4.14:4.2",
            "an4.14:4.3"
          ]
        ],
        "comparisonNote": "The Chinese and Pāli lists of corpse perceptions differ; the Pāli list is quoted without substituting the Chinese items.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q09",
        "uid": "an4.13",
        "chineseSource": "雜阿含經第877經",
        "relation": "related formula",
        "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed.",
        "source": "https://suttacentral.net/an4.13/en/sujato",
        "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an4.13:1.6"
        ],
        "segmentGroups": [
          [
            "an4.13:1.6"
          ]
        ],
        "comparisonNote": "A corresponding Pāli right-effort formula, not an English translation of the Chinese wording in SA877.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q10",
        "uid": "an4.14",
        "chineseSource": "雜阿含經第879經",
        "relation": "parallel to SA879, differing passage",
        "text": "And what, mendicants, is the effort to develop? It’s when a mendicant develops the awakening factors of mindfulness, investigation of principles, energy, rapture, tranquility, immersion, and equanimity, which rely on seclusion, fading away, and cessation, and ripen as letting go. This is called the effort to develop.",
        "source": "https://suttacentral.net/an4.14/en/sujato",
        "sourceLabel": "AN 4.14 · Restraint — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA879, differing passage",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an4.14:3.1",
          "an4.14:3.2",
          "an4.14:3.3",
          "an4.14:3.4",
          "an4.14:3.5",
          "an4.14:3.6",
          "an4.14:3.7",
          "an4.14:3.8",
          "an4.14:3.9"
        ],
        "segmentGroups": [
          [
            "an4.14:3.1",
            "an4.14:3.2",
            "an4.14:3.3",
            "an4.14:3.4",
            "an4.14:3.5",
            "an4.14:3.6",
            "an4.14:3.7",
            "an4.14:3.8",
            "an4.14:3.9"
          ]
        ],
        "comparisonNote": "The Chinese SA879 excerpt says to develop the four kinds of mindfulness meditation and so forth; AN4.14 lists the seven awakening factors here. Both readings are retained as distinct witnesses.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q11",
        "uid": "sn49.1-12",
        "chineseSource": "相應部 SN49.1",
        "relation": "same Pāli source",
        "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed. These are the four right efforts.",
        "source": "https://suttacentral.net/sn49.1-12/en/sujato",
        "sourceLabel": "SN 49.1–12 · Sloping East, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "sn49.1-12:1.8",
          "sn49.1-12:1.9"
        ],
        "segmentGroups": [
          [
            "sn49.1-12:1.8",
            "sn49.1-12:1.9"
          ]
        ],
        "comparisonNote": "The original illustration teaches six stages; Sujato’s English groups the growth formula as “remain, are not lost, but increase, mature, and are fully developed.”",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q12",
        "uid": "an10.53",
        "chineseSource": "中阿含經 穢品住法經",
        "relation": "parallel to MA95",
        "text": "Suppose that, upon checking, a mendicant knows this: ‘I am often covetous, malicious, overcome with dullness and drowsiness, restless, doubtful, irritable, corrupted in mind, disturbed in body, lazy, and not immersed in samādhi.’ In order to give up those bad, unskillful qualities, they should apply extraordinary enthusiasm, effort, zeal, vigor, perseverance, mindfulness, and situational awareness. Suppose your clothes or head were on fire. In order to extinguish it, you’d apply extraordinary enthusiasm, effort, zeal, vigor, perseverance, mindfulness, and situational awareness.",
        "source": "https://suttacentral.net/an10.53/en/sujato",
        "sourceLabel": "AN 10.53 · Stagnation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA95",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an10.53:7.1",
          "an10.53:7.2",
          "an10.53:7.3"
        ],
        "segmentGroups": [
          [
            "an10.53:7.1",
            "an10.53:7.2",
            "an10.53:7.3"
          ]
        ],
        "comparisonNote": "The Pāli and Chinese lists of qualities differ; this is the unaltered Pāli list.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      {
        "id": "Q13",
        "uid": "an6.55",
        "chineseSource": "雜阿含經第254經",
        "relation": "parallel to SA254",
        "text": "“In the same way, Soṇa, when energy is too forceful it leads to restlessness. When energy is too slack it leads to laziness. So, Soṇa, you should focus on energy and serenity, find a balance of the faculties, and learn the character of this situation.”",
        "source": "https://suttacentral.net/an6.55/en/sujato",
        "sourceLabel": "AN 6.55 · With Soṇa — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA254",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an6.55:7.1",
          "an6.55:7.2"
        ],
        "segmentGroups": [
          [
            "an6.55:7.1",
            "an6.55:7.2"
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
        "uid": "sn49.1-12",
        "chineseSource": "相應部 SN49.1",
        "relation": "same Pāli source",
        "text": "The Ganges River slants, slopes, and inclines to the east. In the same way, a mendicant who develops and cultivates the four right efforts slants, slopes, and inclines to extinguishment.",
        "source": "https://suttacentral.net/sn49.1-12/en/sujato",
        "sourceLabel": "SN 49.1–12 · Sloping East, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "sn49.1-12:2.1",
          "sn49.1-12:2.2"
        ],
        "segmentGroups": [
          [
            "sn49.1-12:2.1",
            "sn49.1-12:2.2"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q02": {
        "id": "Q02",
        "uid": "sn49.23-34",
        "chineseSource": "相應部 SN49.23–24",
        "relation": "same Pāli source",
        "text": "“Mendicants, all the hard work that gets done depends on the earth and is grounded on the earth. In the same way, a mendicant develops and cultivates the four right efforts depending on and grounded on ethics.",
        "source": "https://suttacentral.net/sn49.23-34/en/sujato",
        "sourceLabel": "SN 49.23–34 · Hard Work, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "sn49.23-34:1.1",
          "sn49.23-34:1.2"
        ],
        "segmentGroups": [
          [
            "sn49.23-34:1.1",
            "sn49.23-34:1.2"
          ]
        ],
        "comparisonNote": "SuttaCentral publishes SN49.23–34 as a grouped text; the earth-and-ethics passage appears in that group.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q03": {
        "id": "Q03",
        "uid": "an4.13",
        "chineseSource": "雜阿含經第877經",
        "relation": "related formula",
        "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that bad, unskillful qualities that have arisen are given up.",
        "source": "https://suttacentral.net/an4.13/en/sujato",
        "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an4.13:1.4"
        ],
        "segmentGroups": [
          [
            "an4.13:1.4"
          ]
        ],
        "comparisonNote": "The Chinese SA877 classification and the Pāli formula are presented as distinct witnesses; this is the corresponding effort to give up arisen unskillful qualities.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q04": {
        "id": "Q04",
        "uid": "an4.13",
        "chineseSource": "雜阿含經第879經",
        "relation": "related formula",
        "text": "A mendicant generates enthusiasm, tries, makes an effort, exerts the mind, and strives so that bad, unskillful qualities don’t arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that bad, unskillful qualities that have arisen are given up. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities arise. They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed. These are the four right efforts.",
        "source": "https://suttacentral.net/an4.13/en/sujato",
        "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an4.13:1.3",
          "an4.13:1.4",
          "an4.13:1.5",
          "an4.13:1.6",
          "an4.13:1.7"
        ],
        "segmentGroups": [
          [
            "an4.13:1.3",
            "an4.13:1.4",
            "an4.13:1.5",
            "an4.13:1.6",
            "an4.13:1.7"
          ]
        ],
        "comparisonNote": "SA879 calls the broader fourfold formula “the effort to give up”; AN4.13 presents the four right efforts together. Their classification headings are not identical.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q05": {
        "id": "Q05",
        "uid": "an4.13",
        "chineseSource": "雜阿含經第877經",
        "relation": "related formula",
        "text": "A mendicant generates enthusiasm, tries, makes an effort, exerts the mind, and strives so that bad, unskillful qualities don’t arise.",
        "source": "https://suttacentral.net/an4.13/en/sujato",
        "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an4.13:1.3"
        ],
        "segmentGroups": [
          [
            "an4.13:1.3"
          ]
        ],
        "comparisonNote": "A corresponding Pāli right-effort formula, not an English translation of the Chinese wording in SA877.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q06": {
        "id": "Q06",
        "uid": "an4.14",
        "chineseSource": "雜阿含經第879經",
        "relation": "parallel to SA879",
        "text": "And what, mendicants, is the effort to restrain? When a mendicant sees a sight with their eyes, they don’t get caught up in the features and details. If the faculty of sight were left unrestrained, bad unskillful qualities of covetousness and displeasure would become overwhelming. For this reason, they practice restraint, protecting the faculty of sight, and achieving its restraint. When they hear a sound with their ears … When they smell an odor with their nose … When they taste a flavor with their tongue … When they feel a touch with their body … When they know an idea with their mind, they don’t get caught up in the features and details. If the faculty of mind were left unrestrained, bad unskillful qualities of covetousness and displeasure would become overwhelming. For this reason, they practice restraint, protecting the faculty of mind, and achieving its restraint. This is called the effort to restrain.",
        "source": "https://suttacentral.net/an4.14/en/sujato",
        "sourceLabel": "AN 4.14 · Restraint — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA879",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an4.14:1.4",
          "an4.14:1.5",
          "an4.14:1.6",
          "an4.14:1.7",
          "an4.14:1.8",
          "an4.14:1.9",
          "an4.14:1.10",
          "an4.14:1.11",
          "an4.14:1.12",
          "an4.14:1.13"
        ],
        "segmentGroups": [
          [
            "an4.14:1.4",
            "an4.14:1.5",
            "an4.14:1.6",
            "an4.14:1.7",
            "an4.14:1.8",
            "an4.14:1.9",
            "an4.14:1.10",
            "an4.14:1.11",
            "an4.14:1.12",
            "an4.14:1.13"
          ]
        ],
        "comparisonNote": "",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q07": {
        "id": "Q07",
        "uid": "an4.13",
        "chineseSource": "雜阿含經第877經",
        "relation": "related formula",
        "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities arise.",
        "source": "https://suttacentral.net/an4.13/en/sujato",
        "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an4.13:1.5"
        ],
        "segmentGroups": [
          [
            "an4.13:1.5"
          ]
        ],
        "comparisonNote": "A corresponding Pāli right-effort formula, not an English translation of the Chinese wording in SA877.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q08": {
        "id": "Q08",
        "uid": "an4.14",
        "chineseSource": "雜阿含經第879經",
        "relation": "parallel to SA879",
        "text": "And what, mendicants, is the effort to preserve? It’s when a mendicant preserves a meditation subject that’s a fine basis of immersion: the perception of a skeleton, a worm-infested corpse, a livid corpse, a split open corpse, or a bloated corpse. This is called the effort to preserve.",
        "source": "https://suttacentral.net/an4.14/en/sujato",
        "sourceLabel": "AN 4.14 · Restraint — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA879",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an4.14:4.1",
          "an4.14:4.2",
          "an4.14:4.3"
        ],
        "segmentGroups": [
          [
            "an4.14:4.1",
            "an4.14:4.2",
            "an4.14:4.3"
          ]
        ],
        "comparisonNote": "The Chinese and Pāli lists of corpse perceptions differ; the Pāli list is quoted without substituting the Chinese items.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q09": {
        "id": "Q09",
        "uid": "an4.13",
        "chineseSource": "雜阿含經第877經",
        "relation": "related formula",
        "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed.",
        "source": "https://suttacentral.net/an4.13/en/sujato",
        "sourceLabel": "AN 4.13 · Effort — Bhikkhu Sujato / SuttaCentral (CC0); related formula",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an4.13:1.6"
        ],
        "segmentGroups": [
          [
            "an4.13:1.6"
          ]
        ],
        "comparisonNote": "A corresponding Pāli right-effort formula, not an English translation of the Chinese wording in SA877.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q10": {
        "id": "Q10",
        "uid": "an4.14",
        "chineseSource": "雜阿含經第879經",
        "relation": "parallel to SA879, differing passage",
        "text": "And what, mendicants, is the effort to develop? It’s when a mendicant develops the awakening factors of mindfulness, investigation of principles, energy, rapture, tranquility, immersion, and equanimity, which rely on seclusion, fading away, and cessation, and ripen as letting go. This is called the effort to develop.",
        "source": "https://suttacentral.net/an4.14/en/sujato",
        "sourceLabel": "AN 4.14 · Restraint — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA879, differing passage",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an4.14:3.1",
          "an4.14:3.2",
          "an4.14:3.3",
          "an4.14:3.4",
          "an4.14:3.5",
          "an4.14:3.6",
          "an4.14:3.7",
          "an4.14:3.8",
          "an4.14:3.9"
        ],
        "segmentGroups": [
          [
            "an4.14:3.1",
            "an4.14:3.2",
            "an4.14:3.3",
            "an4.14:3.4",
            "an4.14:3.5",
            "an4.14:3.6",
            "an4.14:3.7",
            "an4.14:3.8",
            "an4.14:3.9"
          ]
        ],
        "comparisonNote": "The Chinese SA879 excerpt says to develop the four kinds of mindfulness meditation and so forth; AN4.14 lists the seven awakening factors here. Both readings are retained as distinct witnesses.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q11": {
        "id": "Q11",
        "uid": "sn49.1-12",
        "chineseSource": "相應部 SN49.1",
        "relation": "same Pāli source",
        "text": "They generate enthusiasm, try, make an effort, exert the mind, and strive so that skillful qualities that have arisen remain, are not lost, but increase, mature, and are fully developed. These are the four right efforts.",
        "source": "https://suttacentral.net/sn49.1-12/en/sujato",
        "sourceLabel": "SN 49.1–12 · Sloping East, Etc. — Bhikkhu Sujato / SuttaCentral (CC0); same Pāli source",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "sn49.1-12:1.8",
          "sn49.1-12:1.9"
        ],
        "segmentGroups": [
          [
            "sn49.1-12:1.8",
            "sn49.1-12:1.9"
          ]
        ],
        "comparisonNote": "The original illustration teaches six stages; Sujato’s English groups the growth formula as “remain, are not lost, but increase, mature, and are fully developed.”",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q12": {
        "id": "Q12",
        "uid": "an10.53",
        "chineseSource": "中阿含經 穢品住法經",
        "relation": "parallel to MA95",
        "text": "Suppose that, upon checking, a mendicant knows this: ‘I am often covetous, malicious, overcome with dullness and drowsiness, restless, doubtful, irritable, corrupted in mind, disturbed in body, lazy, and not immersed in samādhi.’ In order to give up those bad, unskillful qualities, they should apply extraordinary enthusiasm, effort, zeal, vigor, perseverance, mindfulness, and situational awareness. Suppose your clothes or head were on fire. In order to extinguish it, you’d apply extraordinary enthusiasm, effort, zeal, vigor, perseverance, mindfulness, and situational awareness.",
        "source": "https://suttacentral.net/an10.53/en/sujato",
        "sourceLabel": "AN 10.53 · Stagnation — Bhikkhu Sujato / SuttaCentral (CC0); parallel to MA95",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an10.53:7.1",
          "an10.53:7.2",
          "an10.53:7.3"
        ],
        "segmentGroups": [
          [
            "an10.53:7.1",
            "an10.53:7.2",
            "an10.53:7.3"
          ]
        ],
        "comparisonNote": "The Pāli and Chinese lists of qualities differ; this is the unaltered Pāli list.",
        "substring": null,
        "rendering": "Strip translator HTML markup, trim segment boundary whitespace, and join unchanged complete segments with one space within groups, with blank lines between separately selected excerpts. No wording replacement."
      },
      "Q13": {
        "id": "Q13",
        "uid": "an6.55",
        "chineseSource": "雜阿含經第254經",
        "relation": "parallel to SA254",
        "text": "“In the same way, Soṇa, when energy is too forceful it leads to restlessness. When energy is too slack it leads to laziness. So, Soṇa, you should focus on energy and serenity, find a balance of the faculties, and learn the character of this situation.”",
        "source": "https://suttacentral.net/an6.55/en/sujato",
        "sourceLabel": "AN 6.55 · With Soṇa — Bhikkhu Sujato / SuttaCentral (CC0); parallel to SA254",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli English excerpt",
        "segmentIds": [
          "an6.55:7.1",
          "an6.55:7.2"
        ],
        "segmentGroups": [
          [
            "an6.55:7.1",
            "an6.55:7.2"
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
    "bookTitle": "四正勤",
    "totalPages": 81,
    "sceneTitles": {
      "S01": "精進の帆",
      "S02": "戒を大地に、すでに生じた悪を断つ",
      "S03": "生欲・方便・精勤・心摂受",
      "S04": "悪を防ぎ、六根を守る",
      "S05": "まだない善を生み、守る",
      "S06": "生じた善を育て、水を注ぐ",
      "S07": "善が育つ六つの段階",
      "S08": "自分を知る鏡",
      "S09": "琴を調える、中道の精進",
      "S10": "四正勤のまとめ",
      "S11": "制作について｜経蔵への入り口"
    },
    "scenes": [
      {
        "id": "S01",
        "title": "精進の帆",
        "image": "assets/6FEE22D5-C7AA-476E-810C-DDE063530A82.png",
        "alt": "帆を揚げた小猫の舟が、ガンジス川を海へ進む",
        "dimensions": [
          1672,
          941
        ],
        "start": 0,
        "artOverlay": [],
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S02",
        "title": "戒を大地に、すでに生じた悪を断つ",
        "image": "assets/AA4E59DD-52E0-47FC-9AEF-5A0CBB85A8FE.png",
        "alt": "清らかな土に立つ小猫と、とげのある雑草、感情の泡",
        "dimensions": [
          1672,
          941
        ],
        "start": 6,
        "artOverlay": [
          {
            "text": "生じた悪を断つ",
            "leftPct": 65,
            "topPct": 15,
            "widthPct": 30,
            "color": "black",
            "fontSizeCqw": 5,
            "anchor": "top-left",
            "align": "center",
            "lineHeight": 1.2
          }
        ],
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S03",
        "title": "生欲・方便・精勤・心摂受",
        "image": "assets/0507CC6D-38A3-4516-90D4-B85D90098B32.png",
        "alt": "小猫が、意欲・方法・努力・心の集中を用いて庭を整える四コマ",
        "dimensions": [
          1672,
          941
        ],
        "start": 13,
        "artOverlay": [],
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S04",
        "title": "悪を防ぎ、六根を守る",
        "image": "assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "alt": "六根を表す六つの窓のある小屋で、心を見守る小猫",
        "dimensions": [
          1672,
          941
        ],
        "start": 21,
        "artOverlay": [
          {
            "text": "まだない悪を防ぐ",
            "leftPct": 32,
            "topPct": 72,
            "widthPct": 36,
            "color": "black",
            "fontSizeCqw": 5,
            "anchor": "top-left",
            "align": "center",
            "lineHeight": 1.2
          }
        ],
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S05",
        "title": "まだない善を生み、守る",
        "image": "assets/A747D953-3295-4245-87FE-6FDB70136E39.png",
        "alt": "小猫が善の種をまき、芽を守る",
        "dimensions": [
          1672,
          941
        ],
        "start": 34,
        "artOverlay": [
          {
            "text": "まだない善を生む",
            "leftPct": 39,
            "topPct": 60,
            "widthPct": 30,
            "color": "black",
            "fontSizeCqw": 5,
            "anchor": "top-left",
            "align": "center",
            "lineHeight": 1.2
          }
        ],
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S06",
        "title": "生じた善を育て、水を注ぐ",
        "image": "assets/ABB524ED-47E1-4E5F-9F67-C308209E0B8B.png",
        "alt": "小猫が花に水を注ぎ、生じた善を育てる",
        "dimensions": [
          1672,
          941
        ],
        "start": 45,
        "artOverlay": [
          {
            "text": "生じた善を育てる",
            "leftPct": 43,
            "topPct": 47,
            "widthPct": 36,
            "color": "black",
            "fontSizeCqw": 5,
            "anchor": "top-left",
            "align": "center",
            "lineHeight": 1.2
          }
        ],
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S07",
        "title": "善が育つ六つの段階",
        "image": "assets/ChatGPT Image 2026年7月12日 下午06_07_37.png",
        "alt": "小さな苗が、守られ、育ち、実を結ぶ六コマ",
        "dimensions": [
          1672,
          941
        ],
        "start": 54,
        "artOverlay": [],
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S08",
        "title": "自分を知る鏡",
        "image": "assets/E7010D9C-D875-4097-AC79-826166BD098A.png",
        "alt": "鏡を見つめ、自分の煩悩と善に気づく小猫",
        "dimensions": [
          1672,
          941
        ],
        "start": 63,
        "artOverlay": [],
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S09",
        "title": "琴を調える、中道の精進",
        "image": "assets/7BE74676-33B3-4D55-9E80-FABA537C37E9.png",
        "alt": "三つの琴を通して、弦の張り方の釣り合いを学ぶ小猫",
        "dimensions": [
          1672,
          941
        ],
        "start": 71,
        "artOverlay": [],
        "darkOverlayOpacity": 0,
        "summaryRows": []
      },
      {
        "id": "S10",
        "title": "四正勤のまとめ",
        "image": "assets/6FEE22D5-C7AA-476E-810C-DDE063530A82.png",
        "alt": "静かな海へ向かう舟と、四正勤のまとめ",
        "dimensions": [
          1672,
          941
        ],
        "start": 79,
        "artOverlay": [
          {
            "text": "生じた悪が、静まりますように。\nまだない悪が、生じませんように。\nまだない善が、生まれますように。\n生じた善が、育ちますように。",
            "leftPct": 24,
            "topPct": 29,
            "widthPct": 56,
            "color": "white",
            "fontSizeCqw": 5,
            "anchor": "top-left",
            "align": "center",
            "lineHeight": 1.5
          }
        ],
        "darkOverlayOpacity": 0.6,
        "summaryRows": []
      },
      {
        "id": "S11",
        "title": "制作について｜経蔵への入り口",
        "image": null,
        "alt": "阿含経と相応部をよりどころにした絵本の制作説明",
        "dimensions": null,
        "start": 80,
        "artOverlay": [],
        "darkOverlayOpacity": 0,
        "summaryRows": []
      }
    ],
    "pages": [
      {
        "scene": "S01",
        "title": "精進の帆",
        "paragraphId": "S01-P01",
        "paragraphNumber": 1,
        "lines": [
          "四念処のほのかな光の中で、私たちは自分の体と心を観察することを学びました。"
        ],
        "quotes": [
          {
            "quoteId": "Q01",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "「比丘たちよ、それは、たとえば、また、ガンガー川が、東に向かい行くものであり、東に傾倒するものであり、東に傾斜するものであるように、比丘たちよ、まさしく、このように、まさに、比丘は、四つの正しい精励を修めながら、四つの正しい精励を多く為しながら、涅槃に向かい行く者と成り、涅槃に傾倒する者と〔成り〕、涅槃に傾斜する者と〔成ります〕。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "SN49.1を含む、公式日本語版のまとめ番号SN49.1–12から、ガンジス川の譬えを抜粋しています。",
            "relationNote": "SN49.1を含む、公式日本語版のまとめ番号SN49.1–12から、ガンジス川の譬えを抜粋しています。",
            "originalSourceHref": "https://suttacentral.net/sn49.1",
            "originalSourceLabel": "パーリ原典 SN49.1｜SuttaCentral",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/6FEE22D5-C7AA-476E-810C-DDE063530A82.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S01",
        "title": "精進の帆",
        "paragraphId": "S01-P02",
        "paragraphNumber": 2,
        "lines": [
          "でも、前へ進む力がなければ、修行は行き詰まり、眠気や、あてのないそわそわに陥ることがあります。"
        ],
        "quotes": [
          {
            "quoteId": "Q01",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "「比丘たちよ、それは、たとえば、また、ガンガー川が、東に向かい行くものであり、東に傾倒するものであり、東に傾斜するものであるように、比丘たちよ、まさしく、このように、まさに、比丘は、四つの正しい精励を修めながら、四つの正しい精励を多く為しながら、涅槃に向かい行く者と成り、涅槃に傾倒する者と〔成り〕、涅槃に傾斜する者と〔成ります〕。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "SN49.1を含む、公式日本語版のまとめ番号SN49.1–12から、ガンジス川の譬えを抜粋しています。",
            "relationNote": "SN49.1を含む、公式日本語版のまとめ番号SN49.1–12から、ガンジス川の譬えを抜粋しています。",
            "originalSourceHref": "https://suttacentral.net/sn49.1",
            "originalSourceLabel": "パーリ原典 SN49.1｜SuttaCentral",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/6FEE22D5-C7AA-476E-810C-DDE063530A82.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S01",
        "title": "精進の帆",
        "paragraphId": "S01-P03",
        "paragraphNumber": 3,
        "lines": [
          "そんなとき、心の中の原動力、「四正勤」を動かすのです。"
        ],
        "quotes": [
          {
            "quoteId": "Q01",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "「比丘たちよ、それは、たとえば、また、ガンガー川が、東に向かい行くものであり、東に傾倒するものであり、東に傾斜するものであるように、比丘たちよ、まさしく、このように、まさに、比丘は、四つの正しい精励を修めながら、四つの正しい精励を多く為しながら、涅槃に向かい行く者と成り、涅槃に傾倒する者と〔成り〕、涅槃に傾斜する者と〔成ります〕。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "SN49.1を含む、公式日本語版のまとめ番号SN49.1–12から、ガンジス川の譬えを抜粋しています。",
            "relationNote": "SN49.1を含む、公式日本語版のまとめ番号SN49.1–12から、ガンジス川の譬えを抜粋しています。",
            "originalSourceHref": "https://suttacentral.net/sn49.1",
            "originalSourceLabel": "パーリ原典 SN49.1｜SuttaCentral",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/6FEE22D5-C7AA-476E-810C-DDE063530A82.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S01",
        "title": "精進の帆",
        "paragraphId": "S01-P04",
        "paragraphNumber": 4,
        "lines": [
          "大いなるガンジス川が、大地の起伏に沿って、高い所から低い所へ、東へ傾き、海へと流れていくように、"
        ],
        "quotes": [
          {
            "quoteId": "Q01",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "「比丘たちよ、それは、たとえば、また、ガンガー川が、東に向かい行くものであり、東に傾倒するものであり、東に傾斜するものであるように、比丘たちよ、まさしく、このように、まさに、比丘は、四つの正しい精励を修めながら、四つの正しい精励を多く為しながら、涅槃に向かい行く者と成り、涅槃に傾倒する者と〔成り〕、涅槃に傾斜する者と〔成ります〕。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "SN49.1を含む、公式日本語版のまとめ番号SN49.1–12から、ガンジス川の譬えを抜粋しています。",
            "relationNote": "SN49.1を含む、公式日本語版のまとめ番号SN49.1–12から、ガンジス川の譬えを抜粋しています。",
            "originalSourceHref": "https://suttacentral.net/sn49.1",
            "originalSourceLabel": "パーリ原典 SN49.1｜SuttaCentral",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/6FEE22D5-C7AA-476E-810C-DDE063530A82.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S01",
        "title": "精進の帆",
        "paragraphId": "S01-P05",
        "paragraphNumber": 5,
        "lines": [
          "私たちが「四正勤」という精進の帆を揚げると、"
        ],
        "quotes": [
          {
            "quoteId": "Q01",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "「比丘たちよ、それは、たとえば、また、ガンガー川が、東に向かい行くものであり、東に傾倒するものであり、東に傾斜するものであるように、比丘たちよ、まさしく、このように、まさに、比丘は、四つの正しい精励を修めながら、四つの正しい精励を多く為しながら、涅槃に向かい行く者と成り、涅槃に傾倒する者と〔成り〕、涅槃に傾斜する者と〔成ります〕。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "SN49.1を含む、公式日本語版のまとめ番号SN49.1–12から、ガンジス川の譬えを抜粋しています。",
            "relationNote": "SN49.1を含む、公式日本語版のまとめ番号SN49.1–12から、ガンジス川の譬えを抜粋しています。",
            "originalSourceHref": "https://suttacentral.net/sn49.1",
            "originalSourceLabel": "パーリ原典 SN49.1｜SuttaCentral",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/6FEE22D5-C7AA-476E-810C-DDE063530A82.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S01",
        "title": "精進の帆",
        "paragraphId": "S01-P06",
        "paragraphNumber": 6,
        "lines": [
          "心もまた、限りなく静かな、解脱と涅槃の彼岸へと自然に流れていきます。"
        ],
        "quotes": [
          {
            "quoteId": "Q01",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "「比丘たちよ、それは、たとえば、また、ガンガー川が、東に向かい行くものであり、東に傾倒するものであり、東に傾斜するものであるように、比丘たちよ、まさしく、このように、まさに、比丘は、四つの正しい精励を修めながら、四つの正しい精励を多く為しながら、涅槃に向かい行く者と成り、涅槃に傾倒する者と〔成り〕、涅槃に傾斜する者と〔成ります〕。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "SN49.1を含む、公式日本語版のまとめ番号SN49.1–12から、ガンジス川の譬えを抜粋しています。",
            "relationNote": "SN49.1を含む、公式日本語版のまとめ番号SN49.1–12から、ガンジス川の譬えを抜粋しています。",
            "originalSourceHref": "https://suttacentral.net/sn49.1",
            "originalSourceLabel": "パーリ原典 SN49.1｜SuttaCentral",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/6FEE22D5-C7AA-476E-810C-DDE063530A82.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S02",
        "title": "戒を大地に、すでに生じた悪を断つ",
        "paragraphId": "S02-P01",
        "paragraphNumber": 1,
        "lines": [
          "仏陀は、世の中の力を使う仕事はどれも、厚い大地をよりどころにしなければならない、と説かれました。"
        ],
        "quotes": [
          {
            "quoteId": "Q02",
            "source": "SN49.23-34〈力によって為されるべきこと等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "「比丘たちよ、それは、たとえば、また、それらが何であれ、力によって為されるべき生業が為されるなら、それらの全てが、地に依拠して、地において確立して、このように、これらの力によって為されるべき生業が為されるように、比丘たちよ、まさしく、このように、まさに、比丘は、戒に依拠して、戒において確立して、四つの正しい精励を修め、四つの正しい精励を多く為します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.23-34〈力によって為されるべきこと等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.23-34/jpn/kansai",
            "sourceNote": "公式日本語版ではSN49.23–34を一組に収録しています。戒を大地に譬える冒頭を抜粋しています。",
            "relationNote": "公式日本語版ではSN49.23–34を一組に収録しています。戒を大地に譬える冒頭を抜粋しています。",
            "originalSourceHref": "https://suttacentral.net/sn49.23-34",
            "originalSourceLabel": "パーリ原典 SN49.23-24｜SuttaCentral",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/AA4E59DD-52E0-47FC-9AEF-5A0CBB85A8FE.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S02",
        "title": "戒を大地に、すでに生じた悪を断つ",
        "paragraphId": "S02-P02",
        "paragraphNumber": 2,
        "lines": [
          "心の庭を整えるためにも、同じように「戒をよりどころにする」ことが必要です。"
        ],
        "quotes": [
          {
            "quoteId": "Q02",
            "source": "SN49.23-34〈力によって為されるべきこと等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "「比丘たちよ、それは、たとえば、また、それらが何であれ、力によって為されるべき生業が為されるなら、それらの全てが、地に依拠して、地において確立して、このように、これらの力によって為されるべき生業が為されるように、比丘たちよ、まさしく、このように、まさに、比丘は、戒に依拠して、戒において確立して、四つの正しい精励を修め、四つの正しい精励を多く為します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.23-34〈力によって為されるべきこと等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.23-34/jpn/kansai",
            "sourceNote": "公式日本語版ではSN49.23–34を一組に収録しています。戒を大地に譬える冒頭を抜粋しています。",
            "relationNote": "公式日本語版ではSN49.23–34を一組に収録しています。戒を大地に譬える冒頭を抜粋しています。",
            "originalSourceHref": "https://suttacentral.net/sn49.23-34",
            "originalSourceLabel": "パーリ原典 SN49.23-24｜SuttaCentral",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/AA4E59DD-52E0-47FC-9AEF-5A0CBB85A8FE.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S02",
        "title": "戒を大地に、すでに生じた悪を断つ",
        "paragraphId": "S02-P03",
        "paragraphNumber": 3,
        "lines": [
          "戒を守ることは、心に、いちばん確かで清らかな土を敷くことなのです。"
        ],
        "quotes": [
          {
            "quoteId": "Q02",
            "source": "SN49.23-34〈力によって為されるべきこと等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "「比丘たちよ、それは、たとえば、また、それらが何であれ、力によって為されるべき生業が為されるなら、それらの全てが、地に依拠して、地において確立して、このように、これらの力によって為されるべき生業が為されるように、比丘たちよ、まさしく、このように、まさに、比丘は、戒に依拠して、戒において確立して、四つの正しい精励を修め、四つの正しい精励を多く為します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.23-34〈力によって為されるべきこと等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.23-34/jpn/kansai",
            "sourceNote": "公式日本語版ではSN49.23–34を一組に収録しています。戒を大地に譬える冒頭を抜粋しています。",
            "relationNote": "公式日本語版ではSN49.23–34を一組に収録しています。戒を大地に譬える冒頭を抜粋しています。",
            "originalSourceHref": "https://suttacentral.net/sn49.23-34",
            "originalSourceLabel": "パーリ原典 SN49.23-24｜SuttaCentral",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/AA4E59DD-52E0-47FC-9AEF-5A0CBB85A8FE.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S02",
        "title": "戒を大地に、すでに生じた悪を断つ",
        "paragraphId": "S02-P04",
        "paragraphNumber": 4,
        "lines": [
          "その大地ができたら、四正勤の第一歩を始めましょう。"
        ],
        "quotes": [
          {
            "quoteId": "Q02",
            "source": "SN49.23-34〈力によって為されるべきこと等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "「比丘たちよ、それは、たとえば、また、それらが何であれ、力によって為されるべき生業が為されるなら、それらの全てが、地に依拠して、地において確立して、このように、これらの力によって為されるべき生業が為されるように、比丘たちよ、まさしく、このように、まさに、比丘は、戒に依拠して、戒において確立して、四つの正しい精励を修め、四つの正しい精励を多く為します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.23-34〈力によって為されるべきこと等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.23-34/jpn/kansai",
            "sourceNote": "公式日本語版ではSN49.23–34を一組に収録しています。戒を大地に譬える冒頭を抜粋しています。",
            "relationNote": "公式日本語版ではSN49.23–34を一組に収録しています。戒を大地に譬える冒頭を抜粋しています。",
            "originalSourceHref": "https://suttacentral.net/sn49.23-34",
            "originalSourceLabel": "パーリ原典 SN49.23-24｜SuttaCentral",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/AA4E59DD-52E0-47FC-9AEF-5A0CBB85A8FE.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S02",
        "title": "戒を大地に、すでに生じた悪を断つ",
        "paragraphId": "S02-P05",
        "paragraphNumber": 5,
        "lines": [
          "「すでに生じた悪」を、土からすっかり取り除くのです。"
        ],
        "quotes": [
          {
            "quoteId": "Q03",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔すでに〕生起した悪しき善ならざる法（性質）の捨棄のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "relationNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第877経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "云何為斷斷？謂比丘已起惡不善法斷，生欲、方便、精勤、心攝受，是為斷斷。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/AA4E59DD-52E0-47FC-9AEF-5A0CBB85A8FE.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S02",
        "title": "戒を大地に、すでに生じた悪を断つ",
        "paragraphId": "S02-P06",
        "paragraphNumber": 6,
        "lines": [
          "見てください。庭には、いつの間にか黒いとげのある雑草が生えています。"
        ],
        "quotes": [
          {
            "quoteId": "Q03",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔すでに〕生起した悪しき善ならざる法（性質）の捨棄のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "relationNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第877経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "云何為斷斷？謂比丘已起惡不善法斷，生欲、方便、精勤、心攝受，是為斷斷。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/AA4E59DD-52E0-47FC-9AEF-5A0CBB85A8FE.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S02",
        "title": "戒を大地に、すでに生じた悪を断つ",
        "paragraphId": "S02-P07",
        "paragraphNumber": 7,
        "lines": [
          "そばには、怒りや嫉妬、悪口を言いたい気持ち、あきらめたい気持ちの泡も浮かんでいます。"
        ],
        "quotes": [
          {
            "quoteId": "Q03",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔すでに〕生起した悪しき善ならざる法（性質）の捨棄のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "relationNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第877経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "云何為斷斷？謂比丘已起惡不善法斷，生欲、方便、精勤、心攝受，是為斷斷。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/AA4E59DD-52E0-47FC-9AEF-5A0CBB85A8FE.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S03",
        "title": "生欲・方便・精勤・心摂受",
        "paragraphId": "S03-P01",
        "paragraphNumber": 1,
        "lines": [
          "これは、心全体のお手入れです。「悪を断つ、悪を防ぐ、善を生む、善を育てる」、そのすべてに励みます。"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔いまだ〕生起していない悪しき善ならざる法（性質）の生起なきために、欲〔の思い〕（意欲）を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した悪しき善ならざる法（性質）の捨棄のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "漢訳SA879全体の平行経はAN4.14です。この頁の「四つの努力」の定型句には、関連するSN49.1–12の原文を引用します。順序は漢訳と異なり、未生の悪、已生の悪、未生の善、已生の善の順です。",
            "relationNote": "漢訳SA879全体の平行経はAN4.14です。この頁の「四つの努力」の定型句には、関連するSN49.1–12の原文を引用します。順序は漢訳と異なり、未生の悪、已生の悪、未生の善、已生の善の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第879経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "云何斷斷？若比丘已起惡不善法斷，生欲、方便、精勤、攝受；未起惡不善法不起，生欲、方便、精勤、攝受；未生善法令起，生欲、方便、精勤、攝受；已生善法增益修習，生欲、方便、精勤、攝受，是名斷斷。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/0507CC6D-38A3-4516-90D4-B85D90098B32.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S03",
        "title": "生欲・方便・精勤・心摂受",
        "paragraphId": "S03-P02",
        "paragraphNumber": 2,
        "lines": [
          "小猫は光る小さな鍬を手に取り、心の四つの力を動かしました。"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔いまだ〕生起していない悪しき善ならざる法（性質）の生起なきために、欲〔の思い〕（意欲）を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した悪しき善ならざる法（性質）の捨棄のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "漢訳SA879全体の平行経はAN4.14です。この頁の「四つの努力」の定型句には、関連するSN49.1–12の原文を引用します。順序は漢訳と異なり、未生の悪、已生の悪、未生の善、已生の善の順です。",
            "relationNote": "漢訳SA879全体の平行経はAN4.14です。この頁の「四つの努力」の定型句には、関連するSN49.1–12の原文を引用します。順序は漢訳と異なり、未生の悪、已生の悪、未生の善、已生の善の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第879経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "云何斷斷？若比丘已起惡不善法斷，生欲、方便、精勤、攝受；未起惡不善法不起，生欲、方便、精勤、攝受；未生善法令起，生欲、方便、精勤、攝受；已生善法增益修習，生欲、方便、精勤、攝受，是名斷斷。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/0507CC6D-38A3-4516-90D4-B85D90098B32.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S03",
        "title": "生欲・方便・精勤・心摂受",
        "paragraphId": "S03-P03",
        "paragraphNumber": 3,
        "lines": [
          "一つめは「生欲」。変わりたい、清らかになりたいという、強い意欲を心に起こすこと。"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔いまだ〕生起していない悪しき善ならざる法（性質）の生起なきために、欲〔の思い〕（意欲）を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した悪しき善ならざる法（性質）の捨棄のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "漢訳SA879全体の平行経はAN4.14です。この頁の「四つの努力」の定型句には、関連するSN49.1–12の原文を引用します。順序は漢訳と異なり、未生の悪、已生の悪、未生の善、已生の善の順です。",
            "relationNote": "漢訳SA879全体の平行経はAN4.14です。この頁の「四つの努力」の定型句には、関連するSN49.1–12の原文を引用します。順序は漢訳と異なり、未生の悪、已生の悪、未生の善、已生の善の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第879経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "云何斷斷？若比丘已起惡不善法斷，生欲、方便、精勤、攝受；未起惡不善法不起，生欲、方便、精勤、攝受；未生善法令起，生欲、方便、精勤、攝受；已生善法增益修習，生欲、方便、精勤、攝受，是名斷斷。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/0507CC6D-38A3-4516-90D4-B85D90098B32.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S03",
        "title": "生欲・方便・精勤・心摂受",
        "paragraphId": "S03-P04",
        "paragraphNumber": 4,
        "lines": [
          "二つめは「方便」。心に合う道具や瞑想の方法を見つけること。"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔いまだ〕生起していない悪しき善ならざる法（性質）の生起なきために、欲〔の思い〕（意欲）を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した悪しき善ならざる法（性質）の捨棄のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "漢訳SA879全体の平行経はAN4.14です。この頁の「四つの努力」の定型句には、関連するSN49.1–12の原文を引用します。順序は漢訳と異なり、未生の悪、已生の悪、未生の善、已生の善の順です。",
            "relationNote": "漢訳SA879全体の平行経はAN4.14です。この頁の「四つの努力」の定型句には、関連するSN49.1–12の原文を引用します。順序は漢訳と異なり、未生の悪、已生の悪、未生の善、已生の善の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第879経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "云何斷斷？若比丘已起惡不善法斷，生欲、方便、精勤、攝受；未起惡不善法不起，生欲、方便、精勤、攝受；未生善法令起，生欲、方便、精勤、攝受；已生善法增益修習，生欲、方便、精勤、攝受，是名斷斷。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/0507CC6D-38A3-4516-90D4-B85D90098B32.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S03",
        "title": "生欲・方便・精勤・心摂受",
        "paragraphId": "S03-P05",
        "paragraphNumber": 5,
        "lines": [
          "三つめは「精勤」。怠ける心を断ち、熱意と行動を絶やさずに続けること。"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔いまだ〕生起していない悪しき善ならざる法（性質）の生起なきために、欲〔の思い〕（意欲）を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した悪しき善ならざる法（性質）の捨棄のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "漢訳SA879全体の平行経はAN4.14です。この頁の「四つの努力」の定型句には、関連するSN49.1–12の原文を引用します。順序は漢訳と異なり、未生の悪、已生の悪、未生の善、已生の善の順です。",
            "relationNote": "漢訳SA879全体の平行経はAN4.14です。この頁の「四つの努力」の定型句には、関連するSN49.1–12の原文を引用します。順序は漢訳と異なり、未生の悪、已生の悪、未生の善、已生の善の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第879経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "云何斷斷？若比丘已起惡不善法斷，生欲、方便、精勤、攝受；未起惡不善法不起，生欲、方便、精勤、攝受；未生善法令起，生欲、方便、精勤、攝受；已生善法增益修習，生欲、方便、精勤、攝受，是名斷斷。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/0507CC6D-38A3-4516-90D4-B85D90098B32.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S03",
        "title": "生欲・方便・精勤・心摂受",
        "paragraphId": "S03-P06",
        "paragraphNumber": 6,
        "lines": [
          "四つめは「心摂受」。あれこれと散らばる思いを収め、意志をしっかりと一つに向けることです。"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔いまだ〕生起していない悪しき善ならざる法（性質）の生起なきために、欲〔の思い〕（意欲）を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した悪しき善ならざる法（性質）の捨棄のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "漢訳SA879全体の平行経はAN4.14です。この頁の「四つの努力」の定型句には、関連するSN49.1–12の原文を引用します。順序は漢訳と異なり、未生の悪、已生の悪、未生の善、已生の善の順です。",
            "relationNote": "漢訳SA879全体の平行経はAN4.14です。この頁の「四つの努力」の定型句には、関連するSN49.1–12の原文を引用します。順序は漢訳と異なり、未生の悪、已生の悪、未生の善、已生の善の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第879経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "云何斷斷？若比丘已起惡不善法斷，生欲、方便、精勤、攝受；未起惡不善法不起，生欲、方便、精勤、攝受；未生善法令起，生欲、方便、精勤、攝受；已生善法增益修習，生欲、方便、精勤、攝受，是名斷斷。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/0507CC6D-38A3-4516-90D4-B85D90098B32.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S03",
        "title": "生欲・方便・精勤・心摂受",
        "paragraphId": "S03-P07",
        "paragraphNumber": 7,
        "lines": [
          "日々あきらめず、大きな決意をもって続ければ、"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔いまだ〕生起していない悪しき善ならざる法（性質）の生起なきために、欲〔の思い〕（意欲）を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した悪しき善ならざる法（性質）の捨棄のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "漢訳SA879全体の平行経はAN4.14です。この頁の「四つの努力」の定型句には、関連するSN49.1–12の原文を引用します。順序は漢訳と異なり、未生の悪、已生の悪、未生の善、已生の善の順です。",
            "relationNote": "漢訳SA879全体の平行経はAN4.14です。この頁の「四つの努力」の定型句には、関連するSN49.1–12の原文を引用します。順序は漢訳と異なり、未生の悪、已生の悪、未生の善、已生の善の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第879経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "云何斷斷？若比丘已起惡不善法斷，生欲、方便、精勤、攝受；未起惡不善法不起，生欲、方便、精勤、攝受；未生善法令起，生欲、方便、精勤、攝受；已生善法增益修習，生欲、方便、精勤、攝受，是名斷斷。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/0507CC6D-38A3-4516-90D4-B85D90098B32.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S03",
        "title": "生欲・方便・精勤・心摂受",
        "paragraphId": "S03-P08",
        "paragraphNumber": 8,
        "lines": [
          "どんなにしぶとい悪い習慣も、智慧の鍬のもとで、大地を養う春の土へと変わっていきます。"
        ],
        "quotes": [
          {
            "quoteId": "Q04",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔いまだ〕生起していない悪しき善ならざる法（性質）の生起なきために、欲〔の思い〕（意欲）を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した悪しき善ならざる法（性質）の捨棄のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "漢訳SA879全体の平行経はAN4.14です。この頁の「四つの努力」の定型句には、関連するSN49.1–12の原文を引用します。順序は漢訳と異なり、未生の悪、已生の悪、未生の善、已生の善の順です。",
            "relationNote": "漢訳SA879全体の平行経はAN4.14です。この頁の「四つの努力」の定型句には、関連するSN49.1–12の原文を引用します。順序は漢訳と異なり、未生の悪、已生の悪、未生の善、已生の善の順です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第879経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "云何斷斷？若比丘已起惡不善法斷，生欲、方便、精勤、攝受；未起惡不善法不起，生欲、方便、精勤、攝受；未生善法令起，生欲、方便、精勤、攝受；已生善法增益修習，生欲、方便、精勤、攝受，是名斷斷。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/0507CC6D-38A3-4516-90D4-B85D90098B32.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "悪を防ぎ、六根を守る",
        "paragraphId": "S04-P01",
        "paragraphNumber": 1,
        "lines": [
          "四正勤の二つめは、「まだ生じていない悪を、生じさせない」こと。"
        ],
        "quotes": [
          {
            "quoteId": "Q05",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔いまだ〕生起していない悪しき善ならざる法（性質）の生起なきために、欲〔の思い〕（意欲）を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "relationNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第877経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "云何律儀斷？未起惡不善法不起，生欲、方便、精勤、攝受，是名律儀斷。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "悪を防ぎ、六根を守る",
        "paragraphId": "S04-P02",
        "paragraphNumber": 2,
        "lines": [
          "まだ生まれていない煩悩や悪い習慣が、心に忍び込む前に防ぐのです。"
        ],
        "quotes": [
          {
            "quoteId": "Q05",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔いまだ〕生起していない悪しき善ならざる法（性質）の生起なきために、欲〔の思い〕（意欲）を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "relationNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第877経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "云何律儀斷？未起惡不善法不起，生欲、方便、精勤、攝受，是名律儀斷。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "悪を防ぎ、六根を守る",
        "paragraphId": "S04-P03",
        "paragraphNumber": 3,
        "lines": [
          "その守りの中心となるのが、「六根をよく守る」こと。"
        ],
        "quotes": [
          {
            "quoteId": "Q06",
            "source": "AN4.14〈統御の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、では、どのようなものが、統御による精励なのですか。比丘たちよ、ここに、比丘が、眼によって、形態（色）を見て、形相を収め取る者と成らず、付随する特徴を収め取る者と〔成り〕ません。すなわち、眼の機能が統御されず、〔世に〕住んでいると、諸々の悪しき善ならざる法（性質）である強欲〔の思い〕や失意〔の思い〕が流れ込むことから、これを事因として、その〔眼〕の統御のために実践し、眼の機能を守護し、眼の機能における統御を惹起します。耳によって、音声（声）を聞いて……。鼻によって、臭気（香）を嗅いで……。舌によって、味感（味）を味わって……。身によって、感触（触・所触）と接触して……。意によって、法（法：意の対象）を識知して、形相を収め取る者と成らず、付随する特徴を収め取る者と〔成り〕ません。すなわち、意の機能が統御されず、〔世に〕住んでいると、諸々の悪しき善ならざる法（性質）である強欲〔の思い〕や失意〔の思い〕が流れ込むことから、これを事因として、その〔意〕の統御のために実践し、意の機能を守護し、意の機能における統御を惹起します。比丘たちよ、これは、統御による精励と説かれます。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN4.14〈統御の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an4.14/jpn/kansai",
            "sourceNote": "漢訳SA879全体の平行経。六根を守る箇所を、原文にある省略記号も含めて引用しています。",
            "relationNote": "漢訳SA879全体の平行経。六根を守る箇所を、原文にある省略記号も含めて引用しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第879経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "悪を防ぎ、六根を守る",
        "paragraphId": "S04-P04",
        "paragraphNumber": 4,
        "lines": [
          "眼・耳・鼻・舌・身・意という、外へ開いた六つの小さな扉や窓を見守ります。"
        ],
        "quotes": [
          {
            "quoteId": "Q06",
            "source": "AN4.14〈統御の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、では、どのようなものが、統御による精励なのですか。比丘たちよ、ここに、比丘が、眼によって、形態（色）を見て、形相を収め取る者と成らず、付随する特徴を収め取る者と〔成り〕ません。すなわち、眼の機能が統御されず、〔世に〕住んでいると、諸々の悪しき善ならざる法（性質）である強欲〔の思い〕や失意〔の思い〕が流れ込むことから、これを事因として、その〔眼〕の統御のために実践し、眼の機能を守護し、眼の機能における統御を惹起します。耳によって、音声（声）を聞いて……。鼻によって、臭気（香）を嗅いで……。舌によって、味感（味）を味わって……。身によって、感触（触・所触）と接触して……。意によって、法（法：意の対象）を識知して、形相を収め取る者と成らず、付随する特徴を収め取る者と〔成り〕ません。すなわち、意の機能が統御されず、〔世に〕住んでいると、諸々の悪しき善ならざる法（性質）である強欲〔の思い〕や失意〔の思い〕が流れ込むことから、これを事因として、その〔意〕の統御のために実践し、意の機能を守護し、意の機能における統御を惹起します。比丘たちよ、これは、統御による精励と説かれます。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN4.14〈統御の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an4.14/jpn/kansai",
            "sourceNote": "漢訳SA879全体の平行経。六根を守る箇所を、原文にある省略記号も含めて引用しています。",
            "relationNote": "漢訳SA879全体の平行経。六根を守る箇所を、原文にある省略記号も含めて引用しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第879経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "悪を防ぎ、六根を守る",
        "paragraphId": "S04-P05",
        "paragraphNumber": 5,
        "lines": [
          "たとえば、日々の暮らしの中で、目が美しいものを見ても、必ずしも貪り執着する必要はありません。"
        ],
        "quotes": [
          {
            "quoteId": "Q06",
            "source": "AN4.14〈統御の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、では、どのようなものが、統御による精励なのですか。比丘たちよ、ここに、比丘が、眼によって、形態（色）を見て、形相を収め取る者と成らず、付随する特徴を収め取る者と〔成り〕ません。すなわち、眼の機能が統御されず、〔世に〕住んでいると、諸々の悪しき善ならざる法（性質）である強欲〔の思い〕や失意〔の思い〕が流れ込むことから、これを事因として、その〔眼〕の統御のために実践し、眼の機能を守護し、眼の機能における統御を惹起します。耳によって、音声（声）を聞いて……。鼻によって、臭気（香）を嗅いで……。舌によって、味感（味）を味わって……。身によって、感触（触・所触）と接触して……。意によって、法（法：意の対象）を識知して、形相を収め取る者と成らず、付随する特徴を収め取る者と〔成り〕ません。すなわち、意の機能が統御されず、〔世に〕住んでいると、諸々の悪しき善ならざる法（性質）である強欲〔の思い〕や失意〔の思い〕が流れ込むことから、これを事因として、その〔意〕の統御のために実践し、意の機能を守護し、意の機能における統御を惹起します。比丘たちよ、これは、統御による精励と説かれます。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN4.14〈統御の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an4.14/jpn/kansai",
            "sourceNote": "漢訳SA879全体の平行経。六根を守る箇所を、原文にある省略記号も含めて引用しています。",
            "relationNote": "漢訳SA879全体の平行経。六根を守る箇所を、原文にある省略記号も含めて引用しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第879経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "悪を防ぎ、六根を守る",
        "paragraphId": "S04-P06",
        "paragraphNumber": 6,
        "lines": [
          "耳が好ましくない言葉を聞いても、すぐに怒らなくてよいのです。"
        ],
        "quotes": [
          {
            "quoteId": "Q06",
            "source": "AN4.14〈統御の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、では、どのようなものが、統御による精励なのですか。比丘たちよ、ここに、比丘が、眼によって、形態（色）を見て、形相を収め取る者と成らず、付随する特徴を収め取る者と〔成り〕ません。すなわち、眼の機能が統御されず、〔世に〕住んでいると、諸々の悪しき善ならざる法（性質）である強欲〔の思い〕や失意〔の思い〕が流れ込むことから、これを事因として、その〔眼〕の統御のために実践し、眼の機能を守護し、眼の機能における統御を惹起します。耳によって、音声（声）を聞いて……。鼻によって、臭気（香）を嗅いで……。舌によって、味感（味）を味わって……。身によって、感触（触・所触）と接触して……。意によって、法（法：意の対象）を識知して、形相を収め取る者と成らず、付随する特徴を収め取る者と〔成り〕ません。すなわち、意の機能が統御されず、〔世に〕住んでいると、諸々の悪しき善ならざる法（性質）である強欲〔の思い〕や失意〔の思い〕が流れ込むことから、これを事因として、その〔意〕の統御のために実践し、意の機能を守護し、意の機能における統御を惹起します。比丘たちよ、これは、統御による精励と説かれます。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN4.14〈統御の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an4.14/jpn/kansai",
            "sourceNote": "漢訳SA879全体の平行経。六根を守る箇所を、原文にある省略記号も含めて引用しています。",
            "relationNote": "漢訳SA879全体の平行経。六根を守る箇所を、原文にある省略記号も含めて引用しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第879経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "悪を防ぎ、六根を守る",
        "paragraphId": "S04-P07",
        "paragraphNumber": 7,
        "lines": [
          "心に思い出が現れても、それに引きずられて走らなくてよいのです。"
        ],
        "quotes": [
          {
            "quoteId": "Q06",
            "source": "AN4.14〈統御の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、では、どのようなものが、統御による精励なのですか。比丘たちよ、ここに、比丘が、眼によって、形態（色）を見て、形相を収め取る者と成らず、付随する特徴を収め取る者と〔成り〕ません。すなわち、眼の機能が統御されず、〔世に〕住んでいると、諸々の悪しき善ならざる法（性質）である強欲〔の思い〕や失意〔の思い〕が流れ込むことから、これを事因として、その〔眼〕の統御のために実践し、眼の機能を守護し、眼の機能における統御を惹起します。耳によって、音声（声）を聞いて……。鼻によって、臭気（香）を嗅いで……。舌によって、味感（味）を味わって……。身によって、感触（触・所触）と接触して……。意によって、法（法：意の対象）を識知して、形相を収め取る者と成らず、付随する特徴を収め取る者と〔成り〕ません。すなわち、意の機能が統御されず、〔世に〕住んでいると、諸々の悪しき善ならざる法（性質）である強欲〔の思い〕や失意〔の思い〕が流れ込むことから、これを事因として、その〔意〕の統御のために実践し、意の機能を守護し、意の機能における統御を惹起します。比丘たちよ、これは、統御による精励と説かれます。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN4.14〈統御の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an4.14/jpn/kansai",
            "sourceNote": "漢訳SA879全体の平行経。六根を守る箇所を、原文にある省略記号も含めて引用しています。",
            "relationNote": "漢訳SA879全体の平行経。六根を守る箇所を、原文にある省略記号も含めて引用しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第879経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "悪を防ぎ、六根を守る",
        "paragraphId": "S04-P08",
        "paragraphNumber": 8,
        "lines": [
          "六根が正念に守られていると、まだ生じていない不善の法は、容易には生じません。"
        ],
        "quotes": [
          {
            "quoteId": "Q06",
            "source": "AN4.14〈統御の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、では、どのようなものが、統御による精励なのですか。比丘たちよ、ここに、比丘が、眼によって、形態（色）を見て、形相を収め取る者と成らず、付随する特徴を収め取る者と〔成り〕ません。すなわち、眼の機能が統御されず、〔世に〕住んでいると、諸々の悪しき善ならざる法（性質）である強欲〔の思い〕や失意〔の思い〕が流れ込むことから、これを事因として、その〔眼〕の統御のために実践し、眼の機能を守護し、眼の機能における統御を惹起します。耳によって、音声（声）を聞いて……。鼻によって、臭気（香）を嗅いで……。舌によって、味感（味）を味わって……。身によって、感触（触・所触）と接触して……。意によって、法（法：意の対象）を識知して、形相を収め取る者と成らず、付随する特徴を収め取る者と〔成り〕ません。すなわち、意の機能が統御されず、〔世に〕住んでいると、諸々の悪しき善ならざる法（性質）である強欲〔の思い〕や失意〔の思い〕が流れ込むことから、これを事因として、その〔意〕の統御のために実践し、意の機能を守護し、意の機能における統御を惹起します。比丘たちよ、これは、統御による精励と説かれます。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN4.14〈統御の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an4.14/jpn/kansai",
            "sourceNote": "漢訳SA879全体の平行経。六根を守る箇所を、原文にある省略記号も含めて引用しています。",
            "relationNote": "漢訳SA879全体の平行経。六根を守る箇所を、原文にある省略記号も含めて引用しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第879経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "悪を防ぎ、六根を守る",
        "paragraphId": "S04-P09",
        "paragraphNumber": 9,
        "lines": [
          "心の小屋に立つ小猫は、緊張して身構えるのではなく、目を覚まし、やわらかく観察しています。"
        ],
        "quotes": [
          {
            "quoteId": "Q06",
            "source": "AN4.14〈統御の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、では、どのようなものが、統御による精励なのですか。比丘たちよ、ここに、比丘が、眼によって、形態（色）を見て、形相を収め取る者と成らず、付随する特徴を収め取る者と〔成り〕ません。すなわち、眼の機能が統御されず、〔世に〕住んでいると、諸々の悪しき善ならざる法（性質）である強欲〔の思い〕や失意〔の思い〕が流れ込むことから、これを事因として、その〔眼〕の統御のために実践し、眼の機能を守護し、眼の機能における統御を惹起します。耳によって、音声（声）を聞いて……。鼻によって、臭気（香）を嗅いで……。舌によって、味感（味）を味わって……。身によって、感触（触・所触）と接触して……。意によって、法（法：意の対象）を識知して、形相を収め取る者と成らず、付随する特徴を収め取る者と〔成り〕ません。すなわち、意の機能が統御されず、〔世に〕住んでいると、諸々の悪しき善ならざる法（性質）である強欲〔の思い〕や失意〔の思い〕が流れ込むことから、これを事因として、その〔意〕の統御のために実践し、意の機能を守護し、意の機能における統御を惹起します。比丘たちよ、これは、統御による精励と説かれます。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN4.14〈統御の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an4.14/jpn/kansai",
            "sourceNote": "漢訳SA879全体の平行経。六根を守る箇所を、原文にある省略記号も含めて引用しています。",
            "relationNote": "漢訳SA879全体の平行経。六根を守る箇所を、原文にある省略記号も含めて引用しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第879経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "悪を防ぎ、六根を守る",
        "paragraphId": "S04-P10",
        "paragraphNumber": 10,
        "lines": [
          "外の色とりどりの世界は流れ続けています。それでも、煩悩の黒い種は、心の畑に入り込むすき間を見つけられません。"
        ],
        "quotes": [
          {
            "quoteId": "Q06",
            "source": "AN4.14〈統御の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、では、どのようなものが、統御による精励なのですか。比丘たちよ、ここに、比丘が、眼によって、形態（色）を見て、形相を収め取る者と成らず、付随する特徴を収め取る者と〔成り〕ません。すなわち、眼の機能が統御されず、〔世に〕住んでいると、諸々の悪しき善ならざる法（性質）である強欲〔の思い〕や失意〔の思い〕が流れ込むことから、これを事因として、その〔眼〕の統御のために実践し、眼の機能を守護し、眼の機能における統御を惹起します。耳によって、音声（声）を聞いて……。鼻によって、臭気（香）を嗅いで……。舌によって、味感（味）を味わって……。身によって、感触（触・所触）と接触して……。意によって、法（法：意の対象）を識知して、形相を収め取る者と成らず、付随する特徴を収め取る者と〔成り〕ません。すなわち、意の機能が統御されず、〔世に〕住んでいると、諸々の悪しき善ならざる法（性質）である強欲〔の思い〕や失意〔の思い〕が流れ込むことから、これを事因として、その〔意〕の統御のために実践し、意の機能を守護し、意の機能における統御を惹起します。比丘たちよ、これは、統御による精励と説かれます。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN4.14〈統御の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an4.14/jpn/kansai",
            "sourceNote": "漢訳SA879全体の平行経。六根を守る箇所を、原文にある省略記号も含めて引用しています。",
            "relationNote": "漢訳SA879全体の平行経。六根を守る箇所を、原文にある省略記号も含めて引用しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第879経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "悪を防ぎ、六根を守る",
        "paragraphId": "S04-P11",
        "paragraphNumber": 11,
        "lines": [
          "ここでも、清らかになりたいという「生欲」をもち、六根をよく守る「方便」を用います。"
        ],
        "quotes": [
          {
            "quoteId": "Q05",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔いまだ〕生起していない悪しき善ならざる法（性質）の生起なきために、欲〔の思い〕（意欲）を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "relationNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第877経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "云何律儀斷？未起惡不善法不起，生欲、方便、精勤、攝受，是名律儀斷。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "悪を防ぎ、六根を守る",
        "paragraphId": "S04-P12",
        "paragraphNumber": 12,
        "lines": [
          "気づきを保ち続ける「精勤」を重ね、「心摂受」によって、意志を澄みきった状態に保つのです。"
        ],
        "quotes": [
          {
            "quoteId": "Q05",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔いまだ〕生起していない悪しき善ならざる法（性質）の生起なきために、欲〔の思い〕（意欲）を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "relationNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第877経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "云何律儀斷？未起惡不善法不起，生欲、方便、精勤、攝受，是名律儀斷。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S04",
        "title": "悪を防ぎ、六根を守る",
        "paragraphId": "S04-P13",
        "paragraphNumber": 13,
        "lines": [
          "これが、まだ生じていない悪を生じさせない実践です。"
        ],
        "quotes": [
          {
            "quoteId": "Q05",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔いまだ〕生起していない悪しき善ならざる法（性質）の生起なきために、欲〔の思い〕（意欲）を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "relationNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第877経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "云何律儀斷？未起惡不善法不起，生欲、方便、精勤、攝受，是名律儀斷。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "まだない善を生み、守る",
        "paragraphId": "S05-P01",
        "paragraphNumber": 1,
        "lines": [
          "四正勤の三つめは、「まだ生じていない善を生じさせる」こと。"
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "relationNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第877経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "云何隨護斷？未起善法令起，生欲、方便、精勤、攝受，是名隨護斷。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/A747D953-3295-4245-87FE-6FDB70136E39.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "まだない善を生み、守る",
        "paragraphId": "S05-P02",
        "paragraphNumber": 2,
        "lines": [
          "今はまだ、善い心がはっきり見えないかもしれません。十分な忍耐がなく、呼吸に落ち着くことも苦手かもしれません。"
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "relationNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第877経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "云何隨護斷？未起善法令起，生欲、方便、精勤、攝受，是名隨護斷。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/A747D953-3295-4245-87FE-6FDB70136E39.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "まだない善を生み、守る",
        "paragraphId": "S05-P03",
        "paragraphNumber": 3,
        "lines": [
          "でも、大丈夫。善の法は種のようなもの。まこうとする気持ちがあれば、芽を出す機会が生まれます。"
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "relationNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第877経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "云何隨護斷？未起善法令起，生欲、方便、精勤、攝受，是名隨護斷。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/A747D953-3295-4245-87FE-6FDB70136E39.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "まだない善を生み、守る",
        "paragraphId": "S05-P04",
        "paragraphNumber": 4,
        "lines": [
          "仏陀は、こう教えてくださいました。"
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "source": "AN4.14〈統御の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、では、どのようなものが、守護による精励なのですか。比丘たちよ、ここに、比丘が、〔すでに〕生起した幸いなる禅定の形相を⸺骨となったものの表象を、蛆虫まみれのものの表象を、青黒くなったものの表象を、切断されたものの表象を、膨張したものの表象を⸺守護します。比丘たちよ、これは、守護による精励と説かれます。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN4.14〈統御の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an4.14/jpn/kansai",
            "sourceNote": "漢訳SA879全体の平行経。保護する禅定の相の名称と列挙順は漢訳と異なるため、日本語原文のまま示します。",
            "relationNote": "漢訳SA879全体の平行経。保護する禅定の相の名称と列挙順は漢訳と異なるため、日本語原文のまま示します。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第879経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "云何隨護斷？若比丘於彼彼真實三昧相善守護持，所謂青瘀相、膿相、爛相、壞相、食不盡相，修習守護，不令退沒，是名隨護斷。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/A747D953-3295-4245-87FE-6FDB70136E39.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "まだない善を生み、守る",
        "paragraphId": "S05-P05",
        "paragraphNumber": 5,
        "lines": [
          "ようやく得られた心の静けさや定の境地を大切に守り、決して失わないようにするのです。"
        ],
        "quotes": [
          {
            "quoteId": "Q08",
            "source": "AN4.14〈統御の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、では、どのようなものが、守護による精励なのですか。比丘たちよ、ここに、比丘が、〔すでに〕生起した幸いなる禅定の形相を⸺骨となったものの表象を、蛆虫まみれのものの表象を、青黒くなったものの表象を、切断されたものの表象を、膨張したものの表象を⸺守護します。比丘たちよ、これは、守護による精励と説かれます。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN4.14〈統御の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an4.14/jpn/kansai",
            "sourceNote": "漢訳SA879全体の平行経。保護する禅定の相の名称と列挙順は漢訳と異なるため、日本語原文のまま示します。",
            "relationNote": "漢訳SA879全体の平行経。保護する禅定の相の名称と列挙順は漢訳と異なるため、日本語原文のまま示します。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第879経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "云何隨護斷？若比丘於彼彼真實三昧相善守護持，所謂青瘀相、膿相、爛相、壞相、食不盡相，修習守護，不令退沒，是名隨護斷。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/A747D953-3295-4245-87FE-6FDB70136E39.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "まだない善を生み、守る",
        "paragraphId": "S05-P06",
        "paragraphNumber": 6,
        "lines": [
          "小猫は種を土に置くとき、内にある四つの力を動かしました。"
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "relationNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第877経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "云何隨護斷？未起善法令起，生欲、方便、精勤、攝受，是名隨護斷。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/A747D953-3295-4245-87FE-6FDB70136E39.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "まだない善を生み、守る",
        "paragraphId": "S05-P07",
        "paragraphNumber": 7,
        "lines": [
          "「生欲」は、善いものを願う熱意。「方便」は、心をよく守る智慧。"
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "relationNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第877経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "云何隨護斷？未起善法令起，生欲、方便、精勤、攝受，是名隨護斷。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/A747D953-3295-4245-87FE-6FDB70136E39.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "まだない善を生み、守る",
        "paragraphId": "S05-P08",
        "paragraphNumber": 8,
        "lines": [
          "「精勤」は、来る日も来る日も続けること。"
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "relationNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第877経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "云何隨護斷？未起善法令起，生欲、方便、精勤、攝受，是名隨護斷。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/A747D953-3295-4245-87FE-6FDB70136E39.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "まだない善を生み、守る",
        "paragraphId": "S05-P09",
        "paragraphNumber": 9,
        "lines": [
          "そして、とくに大切な「心摂受」は、今ここにすっかり落ち着くこと。"
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "relationNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第877経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "云何隨護斷？未起善法令起，生欲、方便、精勤、攝受，是名隨護斷。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/A747D953-3295-4245-87FE-6FDB70136E39.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "まだない善を生み、守る",
        "paragraphId": "S05-P10",
        "paragraphNumber": 10,
        "lines": [
          "ようやく得られた静けさを、注意深く「随護」するのです。"
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "relationNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第877経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "云何隨護斷？未起善法令起，生欲、方便、精勤、攝受，是名隨護斷。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/A747D953-3295-4245-87FE-6FDB70136E39.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S05",
        "title": "まだない善を生み、守る",
        "paragraphId": "S05-P11",
        "paragraphNumber": 11,
        "lines": [
          "心を込めて守れば、小さな善も、やがて土を押し上げて芽を出します。"
        ],
        "quotes": [
          {
            "quoteId": "Q07",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "relationNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第877経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "云何隨護斷？未起善法令起，生欲、方便、精勤、攝受，是名隨護斷。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/A747D953-3295-4245-87FE-6FDB70136E39.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "生じた善を育て、水を注ぐ",
        "paragraphId": "S06-P01",
        "paragraphNumber": 1,
        "lines": [
          "四正勤の最後は、「すでに生じた善を、さらに育てる」こと。"
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "relationNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第877経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "云何修斷？已起善法增益修習，生欲、方便、精勤、攝受，是為修斷。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/ABB524ED-47E1-4E5F-9F67-C308209E0B8B.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "生じた善を育て、水を注ぐ",
        "paragraphId": "S06-P02",
        "paragraphNumber": 2,
        "lines": [
          "「四念処」の練習を続けることが、善の法を養う栄養になります。"
        ],
        "quotes": [
          {
            "quoteId": "Q10",
            "source": "AN4.14〈統御の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、では、どのようなものが、修行による精励なのですか。比丘たちよ、ここに、比丘が、遠離に依拠し、離貪に依拠し、止滅に依拠し、放棄に向かわせるものである、気づきという正覚の支分（念覚支）を修めます。……法（真理）の判別という正覚の支分（択法覚支）を修めます。……精進という正覚の支分（精進覚支）を修めます。……喜悦という正覚の支分（喜覚支）を修めます。……静息という正覚の支分（軽安覚支）を修めます。……禅定という正覚の支分（定覚支）を修めます。遠離に依拠し、離貪に依拠し、止滅に依拠し、放棄に向かわせるものである、放捨という正覚の支分（捨覚支）を修めます。比丘たちよ、これは、修行による精励と説かれます。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN4.14〈統御の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an4.14/jpn/kansai",
            "sourceNote": "漢訳SA879はこの箇所で四念処などを挙げます。平行経AN4.14は七覚支を挙げており、列挙は一致しません。以下は関西訳の七覚支の原文です。",
            "relationNote": "漢訳SA879はこの箇所で四念処などを挙げます。平行経AN4.14は七覚支を挙げており、列挙は一致しません。以下は関西訳の七覚支の原文です。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第879経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "云何修斷？若比丘修四念處等，是名修斷。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/ABB524ED-47E1-4E5F-9F67-C308209E0B8B.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "生じた善を育て、水を注ぐ",
        "paragraphId": "S06-P03",
        "paragraphNumber": 3,
        "lines": [
          "そのお手入れの中で、小猫は、もう一度、心の強い原動力を注ぎます。"
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "relationNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第877経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "云何修斷？已起善法增益修習，生欲、方便、精勤、攝受，是為修斷。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/ABB524ED-47E1-4E5F-9F67-C308209E0B8B.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "生じた善を育て、水を注ぐ",
        "paragraphId": "S06-P04",
        "paragraphNumber": 4,
        "lines": [
          "庭の繁りを願う「生欲」、丁寧に世話をする「方便」、"
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "relationNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第877経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "云何修斷？已起善法增益修習，生欲、方便、精勤、攝受，是為修斷。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/ABB524ED-47E1-4E5F-9F67-C308209E0B8B.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "生じた善を育て、水を注ぐ",
        "paragraphId": "S06-P05",
        "paragraphNumber": 5,
        "lines": [
          "毎日たゆまず励む「精勤」、そして、心を余すところなく向ける「心摂受」です。"
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "relationNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第877経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "云何修斷？已起善法增益修習，生欲、方便、精勤、攝受，是為修斷。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/ABB524ED-47E1-4E5F-9F67-C308209E0B8B.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "生じた善を育て、水を注ぐ",
        "paragraphId": "S06-P06",
        "paragraphNumber": 6,
        "lines": [
          "でも、日常でふと生まれた一念の慈悲も、"
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "relationNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第877経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "云何修斷？已起善法增益修習，生欲、方便、精勤、攝受，是為修斷。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/ABB524ED-47E1-4E5F-9F67-C308209E0B8B.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "生じた善を育て、水を注ぐ",
        "paragraphId": "S06-P07",
        "paragraphNumber": 7,
        "lines": [
          "瞑想の中で一瞬訪れた、静かに集中した心も、"
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "relationNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第877経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "云何修斷？已起善法增益修習，生欲、方便、精勤、攝受，是為修斷。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/ABB524ED-47E1-4E5F-9F67-C308209E0B8B.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "生じた善を育て、水を注ぐ",
        "paragraphId": "S06-P08",
        "paragraphNumber": 8,
        "lines": [
          "実は温室の苗のように、とてもか弱く、失われやすいものです。"
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "relationNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第877経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "云何修斷？已起善法增益修習，生欲、方便、精勤、攝受，是為修斷。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/ABB524ED-47E1-4E5F-9F67-C308209E0B8B.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S06",
        "title": "生じた善を育て、水を注ぐ",
        "paragraphId": "S06-P09",
        "paragraphNumber": 9,
        "lines": [
          "種を芽吹かせるだけでは十分ではありません。そのあとも、成長を守るために励む必要があります。"
        ],
        "quotes": [
          {
            "quoteId": "Q09",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "relationNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第877経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalChineseText": "云何修斷？已起善法增益修習，生欲、方便、精勤、攝受，是為修斷。",
            "originalChineseLabel": "絵本が参照する漢訳原文",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/ABB524ED-47E1-4E5F-9F67-C308209E0B8B.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "善が育つ六つの段階",
        "paragraphId": "S07-P01",
        "paragraphNumber": 1,
        "lines": [
          "小猫の行き届いた世話のもと、小さな花は六つの不思議な変化をたどります。"
        ],
        "quotes": [
          {
            "quoteId": "Q11",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "公式日本語版SN49.1–12の、すでに生じた善の法を保ち育てる句です。",
            "relationNote": "公式日本語版SN49.1–12の、すでに生じた善の法を保ち育てる句です。",
            "originalSourceHref": "https://suttacentral.net/sn49.1",
            "originalSourceLabel": "パーリ原典 SN49.1｜SuttaCentral",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/ChatGPT Image 2026年7月12日 下午06_07_37.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "善が育つ六つの段階",
        "paragraphId": "S07-P02",
        "paragraphNumber": 2,
        "lines": [
          "第一歩は、土の中に落ち着くこと。小さな静けさと善良さを、心の中にしっかり留めます。"
        ],
        "quotes": [
          {
            "quoteId": "Q11",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "公式日本語版SN49.1–12の、すでに生じた善の法を保ち育てる句です。",
            "relationNote": "公式日本語版SN49.1–12の、すでに生じた善の法を保ち育てる句です。",
            "originalSourceHref": "https://suttacentral.net/sn49.1",
            "originalSourceLabel": "パーリ原典 SN49.1｜SuttaCentral",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/ChatGPT Image 2026年7月12日 下午06_07_37.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "善が育つ六つの段階",
        "paragraphId": "S07-P03",
        "paragraphNumber": 3,
        "lines": [
          "第二歩は、風雨を越えても消えないこと。"
        ],
        "quotes": [
          {
            "quoteId": "Q11",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "公式日本語版SN49.1–12の、すでに生じた善の法を保ち育てる句です。",
            "relationNote": "公式日本語版SN49.1–12の、すでに生じた善の法を保ち育てる句です。",
            "originalSourceHref": "https://suttacentral.net/sn49.1",
            "originalSourceLabel": "パーリ原典 SN49.1｜SuttaCentral",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/ChatGPT Image 2026年7月12日 下午06_07_37.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "善が育つ六つの段階",
        "paragraphId": "S07-P04",
        "paragraphNumber": 4,
        "lines": [
          "いつも気づきを保ち、苗を守るように、世俗の雑念に簡単に吹き消されないようにします。"
        ],
        "quotes": [
          {
            "quoteId": "Q11",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "公式日本語版SN49.1–12の、すでに生じた善の法を保ち育てる句です。",
            "relationNote": "公式日本語版SN49.1–12の、すでに生じた善の法を保ち育てる句です。",
            "originalSourceHref": "https://suttacentral.net/sn49.1",
            "originalSourceLabel": "パーリ原典 SN49.1｜SuttaCentral",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/ChatGPT Image 2026年7月12日 下午06_07_37.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "善が育つ六つの段階",
        "paragraphId": "S07-P05",
        "paragraphNumber": 5,
        "lines": [
          "第三歩は、少しずつ大きくなること。善い状態を心に積み重ね、いっそう深く豊かにしていきます。"
        ],
        "quotes": [
          {
            "quoteId": "Q11",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "公式日本語版SN49.1–12の、すでに生じた善の法を保ち育てる句です。",
            "relationNote": "公式日本語版SN49.1–12の、すでに生じた善の法を保ち育てる句です。",
            "originalSourceHref": "https://suttacentral.net/sn49.1",
            "originalSourceLabel": "パーリ原典 SN49.1｜SuttaCentral",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/ChatGPT Image 2026年7月12日 下午06_07_37.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "善が育つ六つの段階",
        "paragraphId": "S07-P06",
        "paragraphNumber": 6,
        "lines": [
          "第四歩は、葉を外へ広げること。"
        ],
        "quotes": [
          {
            "quoteId": "Q11",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "公式日本語版SN49.1–12の、すでに生じた善の法を保ち育てる句です。",
            "relationNote": "公式日本語版SN49.1–12の、すでに生じた善の法を保ち育てる句です。",
            "originalSourceHref": "https://suttacentral.net/sn49.1",
            "originalSourceLabel": "パーリ原典 SN49.1｜SuttaCentral",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/ChatGPT Image 2026年7月12日 下午06_07_37.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "善が育つ六つの段階",
        "paragraphId": "S07-P07",
        "paragraphNumber": 7,
        "lines": [
          "慈悲と集中を日常の隅々へ広げ、まわりの人にも届かせます。"
        ],
        "quotes": [
          {
            "quoteId": "Q11",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "公式日本語版SN49.1–12の、すでに生じた善の法を保ち育てる句です。",
            "relationNote": "公式日本語版SN49.1–12の、すでに生じた善の法を保ち育てる句です。",
            "originalSourceHref": "https://suttacentral.net/sn49.1",
            "originalSourceLabel": "パーリ原典 SN49.1｜SuttaCentral",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/ChatGPT Image 2026年7月12日 下午06_07_37.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "善が育つ六つの段階",
        "paragraphId": "S07-P08",
        "paragraphNumber": 8,
        "lines": [
          "第五歩は、修習を続け、一度きりの体験を、暮らしの中の安定したあり方へ変えること。"
        ],
        "quotes": [
          {
            "quoteId": "Q11",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "公式日本語版SN49.1–12の、すでに生じた善の法を保ち育てる句です。",
            "relationNote": "公式日本語版SN49.1–12の、すでに生じた善の法を保ち育てる句です。",
            "originalSourceHref": "https://suttacentral.net/sn49.1",
            "originalSourceLabel": "パーリ原典 SN49.1｜SuttaCentral",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/ChatGPT Image 2026年7月12日 下午06_07_37.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S07",
        "title": "善が育つ六つの段階",
        "paragraphId": "S07-P09",
        "paragraphNumber": 9,
        "lines": [
          "第六歩では、その善の法が、もっとも豊かな解脱の実を結び、私たちの生き方を根底から変えます。"
        ],
        "quotes": [
          {
            "quoteId": "Q11",
            "source": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
            "sourceNote": "公式日本語版SN49.1–12の、すでに生じた善の法を保ち育てる句です。",
            "relationNote": "公式日本語版SN49.1–12の、すでに生じた善の法を保ち育てる句です。",
            "originalSourceHref": "https://suttacentral.net/sn49.1",
            "originalSourceLabel": "パーリ原典 SN49.1｜SuttaCentral",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim"
          }
        ],
        "image": "../../docs/right-effort/assets/ChatGPT Image 2026年7月12日 下午06_07_37.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "自分を知る鏡",
        "paragraphId": "S08-P01",
        "paragraphNumber": 1,
        "lines": [
          "経典が示してくれるのは、道を知るための見取り図。一つだけの型ではありません。"
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "source": "AN10.53〈止住の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、その比丘によって、まさしく、それらの悪しき善ならざる法（性質）の捨棄のために、旺盛なるものとして、かつまた、欲〔の思い〕が、かつまた、努力が、かつまた、邁進が、かつまた、勤勇が、かつまた、反転なき〔精励〕が、かつまた、気づきが、かつまた、正知が、為されるべきです。比丘たちよ、それは、たとえば、また、あるいは、衣が燃えている者が、あるいは、頭が燃えている者が、まさしく、その、あるいは、衣の、あるいは、頭の、鎮火のために、旺盛なるものとして、かつまた、欲〔の思い〕を、かつまた、努力を、かつまた、邁進を、かつまた、勤勇を、かつまた、反転なき〔精励〕を、かつまた、気づきを、かつまた、正知を、為すであろうように、比丘たちよ、まさしく、このように、まさに、その人によって、まさしく、それらの悪しき善ならざる法（性質）の捨棄のために、旺盛なるものとして、かつまた、欲〔の思い〕が、かつまた、努力が、かつまた、邁進が、かつまた、勤勇が、かつまた、反転なき〔精励〕が、かつまた、気づきが、かつまた、正知が、為されるべきです。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN10.53〈止住の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an10.53/jpn/kansai",
            "sourceNote": "漢訳『中阿含経』第95経〈住法経〉全体の平行経。自己点検後の精励と、頭や衣の火を消す譬えを抜粋しています。",
            "relationNote": "漢訳『中阿含経』第95経〈住法経〉全体の平行経。自己点検後の精励と、頭や衣の火を消す譬えを抜粋しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第95経（大正蔵 T01n0026）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/right-effort/assets/E7010D9C-D875-4097-AC79-826166BD098A.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "自分を知る鏡",
        "paragraphId": "S08-P02",
        "paragraphNumber": 2,
        "lines": [
          "四正勤には、修行の中で「自分をよく知る」という、もう一つの実践のしかたがあります。"
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "source": "AN10.53〈止住の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、その比丘によって、まさしく、それらの悪しき善ならざる法（性質）の捨棄のために、旺盛なるものとして、かつまた、欲〔の思い〕が、かつまた、努力が、かつまた、邁進が、かつまた、勤勇が、かつまた、反転なき〔精励〕が、かつまた、気づきが、かつまた、正知が、為されるべきです。比丘たちよ、それは、たとえば、また、あるいは、衣が燃えている者が、あるいは、頭が燃えている者が、まさしく、その、あるいは、衣の、あるいは、頭の、鎮火のために、旺盛なるものとして、かつまた、欲〔の思い〕を、かつまた、努力を、かつまた、邁進を、かつまた、勤勇を、かつまた、反転なき〔精励〕を、かつまた、気づきを、かつまた、正知を、為すであろうように、比丘たちよ、まさしく、このように、まさに、その人によって、まさしく、それらの悪しき善ならざる法（性質）の捨棄のために、旺盛なるものとして、かつまた、欲〔の思い〕が、かつまた、努力が、かつまた、邁進が、かつまた、勤勇が、かつまた、反転なき〔精励〕が、かつまた、気づきが、かつまた、正知が、為されるべきです。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN10.53〈止住の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an10.53/jpn/kansai",
            "sourceNote": "漢訳『中阿含経』第95経〈住法経〉全体の平行経。自己点検後の精励と、頭や衣の火を消す譬えを抜粋しています。",
            "relationNote": "漢訳『中阿含経』第95経〈住法経〉全体の平行経。自己点検後の精励と、頭や衣の火を消す譬えを抜粋しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第95経（大正蔵 T01n0026）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/right-effort/assets/E7010D9C-D875-4097-AC79-826166BD098A.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "自分を知る鏡",
        "paragraphId": "S08-P03",
        "paragraphNumber": 3,
        "lines": [
          "小猫は庭に、澄んだ鏡を置きました。"
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "source": "AN10.53〈止住の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、その比丘によって、まさしく、それらの悪しき善ならざる法（性質）の捨棄のために、旺盛なるものとして、かつまた、欲〔の思い〕が、かつまた、努力が、かつまた、邁進が、かつまた、勤勇が、かつまた、反転なき〔精励〕が、かつまた、気づきが、かつまた、正知が、為されるべきです。比丘たちよ、それは、たとえば、また、あるいは、衣が燃えている者が、あるいは、頭が燃えている者が、まさしく、その、あるいは、衣の、あるいは、頭の、鎮火のために、旺盛なるものとして、かつまた、欲〔の思い〕を、かつまた、努力を、かつまた、邁進を、かつまた、勤勇を、かつまた、反転なき〔精励〕を、かつまた、気づきを、かつまた、正知を、為すであろうように、比丘たちよ、まさしく、このように、まさに、その人によって、まさしく、それらの悪しき善ならざる法（性質）の捨棄のために、旺盛なるものとして、かつまた、欲〔の思い〕が、かつまた、努力が、かつまた、邁進が、かつまた、勤勇が、かつまた、反転なき〔精励〕が、かつまた、気づきが、かつまた、正知が、為されるべきです。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN10.53〈止住の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an10.53/jpn/kansai",
            "sourceNote": "漢訳『中阿含経』第95経〈住法経〉全体の平行経。自己点検後の精励と、頭や衣の火を消す譬えを抜粋しています。",
            "relationNote": "漢訳『中阿含経』第95経〈住法経〉全体の平行経。自己点検後の精励と、頭や衣の火を消す譬えを抜粋しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第95経（大正蔵 T01n0026）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/right-effort/assets/E7010D9C-D875-4097-AC79-826166BD098A.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "自分を知る鏡",
        "paragraphId": "S08-P04",
        "paragraphNumber": 4,
        "lines": [
          "今、自分にどんな五蓋の煩悩の黒雲があるのか、はっきり見えます。"
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "source": "AN10.53〈止住の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、その比丘によって、まさしく、それらの悪しき善ならざる法（性質）の捨棄のために、旺盛なるものとして、かつまた、欲〔の思い〕が、かつまた、努力が、かつまた、邁進が、かつまた、勤勇が、かつまた、反転なき〔精励〕が、かつまた、気づきが、かつまた、正知が、為されるべきです。比丘たちよ、それは、たとえば、また、あるいは、衣が燃えている者が、あるいは、頭が燃えている者が、まさしく、その、あるいは、衣の、あるいは、頭の、鎮火のために、旺盛なるものとして、かつまた、欲〔の思い〕を、かつまた、努力を、かつまた、邁進を、かつまた、勤勇を、かつまた、反転なき〔精励〕を、かつまた、気づきを、かつまた、正知を、為すであろうように、比丘たちよ、まさしく、このように、まさに、その人によって、まさしく、それらの悪しき善ならざる法（性質）の捨棄のために、旺盛なるものとして、かつまた、欲〔の思い〕が、かつまた、努力が、かつまた、邁進が、かつまた、勤勇が、かつまた、反転なき〔精励〕が、かつまた、気づきが、かつまた、正知が、為されるべきです。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN10.53〈止住の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an10.53/jpn/kansai",
            "sourceNote": "漢訳『中阿含経』第95経〈住法経〉全体の平行経。自己点検後の精励と、頭や衣の火を消す譬えを抜粋しています。",
            "relationNote": "漢訳『中阿含経』第95経〈住法経〉全体の平行経。自己点検後の精励と、頭や衣の火を消す譬えを抜粋しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第95経（大正蔵 T01n0026）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/right-effort/assets/E7010D9C-D875-4097-AC79-826166BD098A.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "自分を知る鏡",
        "paragraphId": "S08-P05",
        "paragraphNumber": 5,
        "lines": [
          "そして、どんな善の法の小さな花をもっているのかも、はっきり見えます。"
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "source": "AN10.53〈止住の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、その比丘によって、まさしく、それらの悪しき善ならざる法（性質）の捨棄のために、旺盛なるものとして、かつまた、欲〔の思い〕が、かつまた、努力が、かつまた、邁進が、かつまた、勤勇が、かつまた、反転なき〔精励〕が、かつまた、気づきが、かつまた、正知が、為されるべきです。比丘たちよ、それは、たとえば、また、あるいは、衣が燃えている者が、あるいは、頭が燃えている者が、まさしく、その、あるいは、衣の、あるいは、頭の、鎮火のために、旺盛なるものとして、かつまた、欲〔の思い〕を、かつまた、努力を、かつまた、邁進を、かつまた、勤勇を、かつまた、反転なき〔精励〕を、かつまた、気づきを、かつまた、正知を、為すであろうように、比丘たちよ、まさしく、このように、まさに、その人によって、まさしく、それらの悪しき善ならざる法（性質）の捨棄のために、旺盛なるものとして、かつまた、欲〔の思い〕が、かつまた、努力が、かつまた、邁進が、かつまた、勤勇が、かつまた、反転なき〔精励〕が、かつまた、気づきが、かつまた、正知が、為されるべきです。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN10.53〈止住の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an10.53/jpn/kansai",
            "sourceNote": "漢訳『中阿含経』第95経〈住法経〉全体の平行経。自己点検後の精励と、頭や衣の火を消す譬えを抜粋しています。",
            "relationNote": "漢訳『中阿含経』第95経〈住法経〉全体の平行経。自己点検後の精励と、頭や衣の火を消す譬えを抜粋しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第95経（大正蔵 T01n0026）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/right-effort/assets/E7010D9C-D875-4097-AC79-826166BD098A.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "自分を知る鏡",
        "paragraphId": "S08-P06",
        "paragraphNumber": 6,
        "lines": [
          "五蓋の煩悩の姿が見えたら、正念と正知を用い、合う方法を選んで取り除きます。"
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "source": "AN10.53〈止住の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、その比丘によって、まさしく、それらの悪しき善ならざる法（性質）の捨棄のために、旺盛なるものとして、かつまた、欲〔の思い〕が、かつまた、努力が、かつまた、邁進が、かつまた、勤勇が、かつまた、反転なき〔精励〕が、かつまた、気づきが、かつまた、正知が、為されるべきです。比丘たちよ、それは、たとえば、また、あるいは、衣が燃えている者が、あるいは、頭が燃えている者が、まさしく、その、あるいは、衣の、あるいは、頭の、鎮火のために、旺盛なるものとして、かつまた、欲〔の思い〕を、かつまた、努力を、かつまた、邁進を、かつまた、勤勇を、かつまた、反転なき〔精励〕を、かつまた、気づきを、かつまた、正知を、為すであろうように、比丘たちよ、まさしく、このように、まさに、その人によって、まさしく、それらの悪しき善ならざる法（性質）の捨棄のために、旺盛なるものとして、かつまた、欲〔の思い〕が、かつまた、努力が、かつまた、邁進が、かつまた、勤勇が、かつまた、反転なき〔精励〕が、かつまた、気づきが、かつまた、正知が、為されるべきです。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN10.53〈止住の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an10.53/jpn/kansai",
            "sourceNote": "漢訳『中阿含経』第95経〈住法経〉全体の平行経。自己点検後の精励と、頭や衣の火を消す譬えを抜粋しています。",
            "relationNote": "漢訳『中阿含経』第95経〈住法経〉全体の平行経。自己点検後の精励と、頭や衣の火を消す譬えを抜粋しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第95経（大正蔵 T01n0026）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/right-effort/assets/E7010D9C-D875-4097-AC79-826166BD098A.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "自分を知る鏡",
        "paragraphId": "S08-P07",
        "paragraphNumber": 7,
        "lines": [
          "善の芽が見えたら、退かないよう、さらに励んで育てます。"
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "source": "AN10.53〈止住の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、その比丘によって、まさしく、それらの悪しき善ならざる法（性質）の捨棄のために、旺盛なるものとして、かつまた、欲〔の思い〕が、かつまた、努力が、かつまた、邁進が、かつまた、勤勇が、かつまた、反転なき〔精励〕が、かつまた、気づきが、かつまた、正知が、為されるべきです。比丘たちよ、それは、たとえば、また、あるいは、衣が燃えている者が、あるいは、頭が燃えている者が、まさしく、その、あるいは、衣の、あるいは、頭の、鎮火のために、旺盛なるものとして、かつまた、欲〔の思い〕を、かつまた、努力を、かつまた、邁進を、かつまた、勤勇を、かつまた、反転なき〔精励〕を、かつまた、気づきを、かつまた、正知を、為すであろうように、比丘たちよ、まさしく、このように、まさに、その人によって、まさしく、それらの悪しき善ならざる法（性質）の捨棄のために、旺盛なるものとして、かつまた、欲〔の思い〕が、かつまた、努力が、かつまた、邁進が、かつまた、勤勇が、かつまた、反転なき〔精励〕が、かつまた、気づきが、かつまた、正知が、為されるべきです。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN10.53〈止住の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an10.53/jpn/kansai",
            "sourceNote": "漢訳『中阿含経』第95経〈住法経〉全体の平行経。自己点検後の精励と、頭や衣の火を消す譬えを抜粋しています。",
            "relationNote": "漢訳『中阿含経』第95経〈住法経〉全体の平行経。自己点検後の精励と、頭や衣の火を消す譬えを抜粋しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第95経（大正蔵 T01n0026）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/right-effort/assets/E7010D9C-D875-4097-AC79-826166BD098A.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S08",
        "title": "自分を知る鏡",
        "paragraphId": "S08-P08",
        "paragraphNumber": 8,
        "lines": [
          "どの方法で実践するときも、中心にあるのは「退かずに励むこと、正念、そして正知」です。"
        ],
        "quotes": [
          {
            "quoteId": "Q12",
            "source": "AN10.53〈止住の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "比丘たちよ、その比丘によって、まさしく、それらの悪しき善ならざる法（性質）の捨棄のために、旺盛なるものとして、かつまた、欲〔の思い〕が、かつまた、努力が、かつまた、邁進が、かつまた、勤勇が、かつまた、反転なき〔精励〕が、かつまた、気づきが、かつまた、正知が、為されるべきです。比丘たちよ、それは、たとえば、また、あるいは、衣が燃えている者が、あるいは、頭が燃えている者が、まさしく、その、あるいは、衣の、あるいは、頭の、鎮火のために、旺盛なるものとして、かつまた、欲〔の思い〕を、かつまた、努力を、かつまた、邁進を、かつまた、勤勇を、かつまた、反転なき〔精励〕を、かつまた、気づきを、かつまた、正知を、為すであろうように、比丘たちよ、まさしく、このように、まさに、その人によって、まさしく、それらの悪しき善ならざる法（性質）の捨棄のために、旺盛なるものとして、かつまた、欲〔の思い〕が、かつまた、努力が、かつまた、邁進が、かつまた、勤勇が、かつまた、反転なき〔精励〕が、かつまた、気づきが、かつまた、正知が、為されるべきです。",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN10.53〈止住の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an10.53/jpn/kansai",
            "sourceNote": "漢訳『中阿含経』第95経〈住法経〉全体の平行経。自己点検後の精励と、頭や衣の火を消す譬えを抜粋しています。",
            "relationNote": "漢訳『中阿含経』第95経〈住法経〉全体の平行経。自己点検後の精励と、頭や衣の火を消す譬えを抜粋しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『中阿含経』第95経（大正蔵 T01n0026）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T01n0026"
          }
        ],
        "image": "../../docs/right-effort/assets/E7010D9C-D875-4097-AC79-826166BD098A.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S09",
        "title": "琴を調える、中道の精進",
        "paragraphId": "S09-P01",
        "paragraphNumber": 1,
        "lines": [
          "励むということは、毎日がむしゃらに頑張り、一瞬も休んではいけないのでしょうか。"
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "source": "AN6.55〈ソーナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "「ソーナよ、まさしく、このように、まさに、励み過ぎの精進は、〔心の〕高揚のために等しく転起し、緩み過ぎの精進は、怠惰のために等しく転起します。ソーナよ、それゆえに、ここに、あなたは、精進と〔心の〕止寂を〔ともに〕確立しながら、そして、諸々の機能の平等なることを理解し、さらに、そこにおいて、形相を収め取りなさい」",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN6.55〈ソーナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an6.55/jpn/kansai",
            "sourceNote": "漢訳SA254全体の平行経。精進が過度でも不足でもなく、諸根の釣り合いを保つ教えを抜粋しています。",
            "relationNote": "漢訳SA254全体の平行経。精進が過度でも不足でもなく、諸根の釣り合いを保つ教えを抜粋しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第254経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/7BE74676-33B3-4D55-9E80-FABA537C37E9.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S09",
        "title": "琴を調える、中道の精進",
        "paragraphId": "S09-P02",
        "paragraphNumber": 2,
        "lines": [
          "仏陀は「琴を弾く」という譬えで、私たちに教えてくださいました。"
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "source": "AN6.55〈ソーナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "「ソーナよ、まさしく、このように、まさに、励み過ぎの精進は、〔心の〕高揚のために等しく転起し、緩み過ぎの精進は、怠惰のために等しく転起します。ソーナよ、それゆえに、ここに、あなたは、精進と〔心の〕止寂を〔ともに〕確立しながら、そして、諸々の機能の平等なることを理解し、さらに、そこにおいて、形相を収め取りなさい」",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN6.55〈ソーナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an6.55/jpn/kansai",
            "sourceNote": "漢訳SA254全体の平行経。精進が過度でも不足でもなく、諸根の釣り合いを保つ教えを抜粋しています。",
            "relationNote": "漢訳SA254全体の平行経。精進が過度でも不足でもなく、諸根の釣り合いを保つ教えを抜粋しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第254経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/7BE74676-33B3-4D55-9E80-FABA537C37E9.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S09",
        "title": "琴を調える、中道の精進",
        "paragraphId": "S09-P03",
        "paragraphNumber": 3,
        "lines": [
          "弦を張りすぎれば切れてしまい、緩めすぎれば音が出ません。"
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "source": "AN6.55〈ソーナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "「ソーナよ、まさしく、このように、まさに、励み過ぎの精進は、〔心の〕高揚のために等しく転起し、緩み過ぎの精進は、怠惰のために等しく転起します。ソーナよ、それゆえに、ここに、あなたは、精進と〔心の〕止寂を〔ともに〕確立しながら、そして、諸々の機能の平等なることを理解し、さらに、そこにおいて、形相を収め取りなさい」",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN6.55〈ソーナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an6.55/jpn/kansai",
            "sourceNote": "漢訳SA254全体の平行経。精進が過度でも不足でもなく、諸根の釣り合いを保つ教えを抜粋しています。",
            "relationNote": "漢訳SA254全体の平行経。精進が過度でも不足でもなく、諸根の釣り合いを保つ教えを抜粋しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第254経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/7BE74676-33B3-4D55-9E80-FABA537C37E9.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S09",
        "title": "琴を調える、中道の精進",
        "paragraphId": "S09-P04",
        "paragraphNumber": 4,
        "lines": [
          "きつすぎず、緩すぎないときにこそ、もっとも美しい調べを奏でられます。"
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "source": "AN6.55〈ソーナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "「ソーナよ、まさしく、このように、まさに、励み過ぎの精進は、〔心の〕高揚のために等しく転起し、緩み過ぎの精進は、怠惰のために等しく転起します。ソーナよ、それゆえに、ここに、あなたは、精進と〔心の〕止寂を〔ともに〕確立しながら、そして、諸々の機能の平等なることを理解し、さらに、そこにおいて、形相を収め取りなさい」",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN6.55〈ソーナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an6.55/jpn/kansai",
            "sourceNote": "漢訳SA254全体の平行経。精進が過度でも不足でもなく、諸根の釣り合いを保つ教えを抜粋しています。",
            "relationNote": "漢訳SA254全体の平行経。精進が過度でも不足でもなく、諸根の釣り合いを保つ教えを抜粋しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第254経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/7BE74676-33B3-4D55-9E80-FABA537C37E9.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S09",
        "title": "琴を調える、中道の精進",
        "paragraphId": "S09-P05",
        "paragraphNumber": 5,
        "lines": [
          "修行も同じです。"
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "source": "AN6.55〈ソーナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "「ソーナよ、まさしく、このように、まさに、励み過ぎの精進は、〔心の〕高揚のために等しく転起し、緩み過ぎの精進は、怠惰のために等しく転起します。ソーナよ、それゆえに、ここに、あなたは、精進と〔心の〕止寂を〔ともに〕確立しながら、そして、諸々の機能の平等なることを理解し、さらに、そこにおいて、形相を収め取りなさい」",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN6.55〈ソーナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an6.55/jpn/kansai",
            "sourceNote": "漢訳SA254全体の平行経。精進が過度でも不足でもなく、諸根の釣り合いを保つ教えを抜粋しています。",
            "relationNote": "漢訳SA254全体の平行経。精進が過度でも不足でもなく、諸根の釣り合いを保つ教えを抜粋しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第254経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/7BE74676-33B3-4D55-9E80-FABA537C37E9.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S09",
        "title": "琴を調える、中道の精進",
        "paragraphId": "S09-P06",
        "paragraphNumber": 6,
        "lines": [
          "力みすぎれば、心は不安で落ち着かなくなります。怠けすぎれば、昏沈に沈み、後退してしまいます。"
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "source": "AN6.55〈ソーナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "「ソーナよ、まさしく、このように、まさに、励み過ぎの精進は、〔心の〕高揚のために等しく転起し、緩み過ぎの精進は、怠惰のために等しく転起します。ソーナよ、それゆえに、ここに、あなたは、精進と〔心の〕止寂を〔ともに〕確立しながら、そして、諸々の機能の平等なることを理解し、さらに、そこにおいて、形相を収め取りなさい」",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN6.55〈ソーナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an6.55/jpn/kansai",
            "sourceNote": "漢訳SA254全体の平行経。精進が過度でも不足でもなく、諸根の釣り合いを保つ教えを抜粋しています。",
            "relationNote": "漢訳SA254全体の平行経。精進が過度でも不足でもなく、諸根の釣り合いを保つ教えを抜粋しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第254経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/7BE74676-33B3-4D55-9E80-FABA537C37E9.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S09",
        "title": "琴を調える、中道の精進",
        "paragraphId": "S09-P07",
        "paragraphNumber": 7,
        "lines": [
          "これが、四正勤の大切な智慧、「中道の精進」です。"
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "source": "AN6.55〈ソーナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "「ソーナよ、まさしく、このように、まさに、励み過ぎの精進は、〔心の〕高揚のために等しく転起し、緩み過ぎの精進は、怠惰のために等しく転起します。ソーナよ、それゆえに、ここに、あなたは、精進と〔心の〕止寂を〔ともに〕確立しながら、そして、諸々の機能の平等なることを理解し、さらに、そこにおいて、形相を収め取りなさい」",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN6.55〈ソーナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an6.55/jpn/kansai",
            "sourceNote": "漢訳SA254全体の平行経。精進が過度でも不足でもなく、諸根の釣り合いを保つ教えを抜粋しています。",
            "relationNote": "漢訳SA254全体の平行経。精進が過度でも不足でもなく、諸根の釣り合いを保つ教えを抜粋しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第254経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/7BE74676-33B3-4D55-9E80-FABA537C37E9.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S09",
        "title": "琴を調える、中道の精進",
        "paragraphId": "S09-P08",
        "paragraphNumber": 8,
        "lines": [
          "心のリズムに耳を澄ませながら、もっとも心地よい釣り合いを見つけていきましょう。"
        ],
        "quotes": [
          {
            "quoteId": "Q13",
            "source": "AN6.55〈ソーナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "text": "「ソーナよ、まさしく、このように、まさに、励み過ぎの精進は、〔心の〕高揚のために等しく転起し、緩み過ぎの精進は、怠惰のために等しく転起します。ソーナよ、それゆえに、ここに、あなたは、精進と〔心の〕止寂を〔ともに〕確立しながら、そして、諸々の機能の平等なることを理解し、さらに、そこにおいて、形相を収め取りなさい」",
            "relation": "元の映像の下部引用に対応",
            "sourceLabel": "AN6.55〈ソーナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
            "sourceHref": "https://suttacentral.net/an6.55/jpn/kansai",
            "sourceNote": "漢訳SA254全体の平行経。精進が過度でも不足でもなく、諸根の釣り合いを保つ教えを抜粋しています。",
            "relationNote": "漢訳SA254全体の平行経。精進が過度でも不足でもなく、諸根の釣り合いを保つ教えを抜粋しています。",
            "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
            "originalSourceLabel": "漢訳『雑阿含経』第254経（大正蔵 T02n0099）｜東京大学SAT",
            "originalRelation": "原片下方引文",
            "verification": "official_verbatim_excerpt",
            "translationKind": "canonical-verbatim",
            "originalTaishoId": "T02n0099"
          }
        ],
        "image": "../../docs/right-effort/assets/7BE74676-33B3-4D55-9E80-FABA537C37E9.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S10",
        "title": "四正勤のまとめ",
        "paragraphId": "S10-P01",
        "paragraphNumber": 1,
        "lines": [
          "心の弦が整うと、小舟はガンジス川の流れに乗り、涅槃という静かな海へ、自然に進んでいきます。"
        ],
        "quotes": [],
        "image": "../../docs/right-effort/assets/6FEE22D5-C7AA-476E-810C-DDE063530A82.png",
        "dimensions": [
          1672,
          941
        ]
      },
      {
        "scene": "S11",
        "title": "制作について｜経蔵への入り口",
        "lines": [
          "この絵本は、『阿含経』をもとに制作しています。",
          "仏法をより身近に感じていただけるよう、絵と文章を組み合わせ、日常の言葉で教えの意味を紹介しました。",
          "ただし、絵本の説明はどうしても簡略になり、原典の深い意味をすべて伝えることはできません。",
          "本篇は『相応部』の四正勤相応も参照しています。解釈にあたっては、原典をよりどころとしてください。日本語対照はSuttaCentralの関西パーリ語実習会訳、漢訳原典は東京大学SAT大正新脩大蔵経をご参照ください。",
          "原典を開き、仏陀の智慧と慈悲を、ゆっくり味わっていただければ幸いです。",
          "この絵本が、あなたが経蔵へ歩み入るための出発点となることを願っています。"
        ],
        "quotes": [],
        "image": null,
        "dimensions": null,
        "afterword": true
      }
    ],
    "labels": {
      "四正勤": "四正勤",
      "精進之帆": "帆を揚げた小猫の舟が、ガンジス川を海へ進む",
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
      "在四念處的微光中，我們學會了觀察自己的身心。": "四念処のほのかな光の中で、私たちは自分の体と心を観察することを学びました。",
      "然而，若沒有前行的力量，修行可能會陷入停滯、昏沉或盲目的躁動。": "でも、前へ進む力がなければ、修行は行き詰まり、眠気や、あてのないそわそわに陥ることがあります。",
      "這時，我們需要啟動內心的動力引擎：「四正勤」。": "そんなとき、心の中の原動力、「四正勤」を動かすのです。",
      "就像偉大的恆河，順著大地的起伏，由高向低，向東傾斜，一路奔向大海；": "大いなるガンジス川が、大地の起伏に沿って、高い所から低い所へ、東へ傾き、海へと流れていくように、",
      "當我們揚起「四正勤」的精進之帆，": "私たちが「四正勤」という精進の帆を揚げると、",
      "我們的心，也會自然流向那片無比寧靜、解脫的涅槃彼岸。": "心もまた、限りなく静かな、解脱と涅槃の彼岸へと自然に流れていきます。",
      "依戒為地・已生惡令滅": "清らかな土に立つ小猫と、とげのある雑草、感情の泡",
      "佛陀曾說：就像世間所有需要力量的工作，都必須依止於雄厚的大地一樣；": "仏陀は、世の中の力を使う仕事はどれも、厚い大地をよりどころにしなければならない、と説かれました。",
      "想要整理好我們的心靈花園，同樣必須「依止於戒」。": "心の庭を整えるためにも、同じように「戒をよりどころにする」ことが必要です。",
      "持戒，就是為內心鋪上最穩固、最清淨的土壤。": "戒を守ることは、心に、いちばん確かで清らかな土を敷くことなのです。",
      "有了這片土地，我們就能開始實踐四正勤的第一步。": "その大地ができたら、四正勤の第一歩を始めましょう。",
      "也就是把「已經生起的惡」，從土裡徹底斷除。": "「すでに生じた悪」を、土からすっかり取り除くのです。",
      "看！花園裡不知何時，已經長出了一株黑色帶刺的雜草，": "見てください。庭には、いつの間にか黒いとげのある雑草が生えています。",
      "旁邊還飄浮著生氣、嫉妒、想罵人與想放棄的情緒泡泡。": "そばには、怒りや嫉妬、悪口を言いたい気持ち、あきらめたい気持ちの泡も浮かんでいます。",
      "生欲・方便・精勤・心攝受": "小猫が、意欲・方法・努力・心の集中を用いて庭を整える四コマ",
      "這是一場全方位的清理。把「斷惡、防惡、生善、增善」都列入精進的範圍。": "これは、心全体のお手入れです。「悪を断つ、悪を防ぐ、善を生む、善を育てる」、そのすべてに励みます。",
      "小貓拿起了發光的小鋤頭，啟動了內心的四種力量：": "小猫は光る小さな鍬を手に取り、心の四つの力を動かしました。",
      "第一是「生欲」：在心中升起一股「我想要改變、想要清淨」的強烈渴望；": "一つめは「生欲」。変わりたい、清らかになりたいという、強い意欲を心に起こすこと。",
      "第二是「方便」：找到合適的心靈工具與禪修方法；": "二つめは「方便」。心に合う道具や瞑想の方法を見つけること。",
      "第三是「精勤」：斷除懈怠，付出持續的熱情與行動；": "三つめは「精勤」。怠ける心を断ち、熱意と行動を絶やさずに続けること。",
      "第四是「心攝受」：收攝起那些胡思亂想的散亂，讓意志高度聚焦。": "四つめは「心摂受」。あれこれと散らばる思いを収め、意志をしっかりと一つに向けることです。",
      "只要每天持之以恆，帶著最大的決心，": "日々あきらめず、大きな決意をもって続ければ、",
      "再頑固的惡習，都能在智慧的鋤頭下，轉化為滋養大地的春泥。": "どんなにしぶとい悪い習慣も、智慧の鍬のもとで、大地を養う春の土へと変わっていきます。",
      "未生惡令不起・善護六根": "六根を表す六つの窓のある小屋で、心を見守る小猫",
      "四正勤的第二步：未生惡令不起。": "四正勤の二つめは、「まだ生じていない悪を、生じさせない」こと。",
      "也就是在那些「還沒有生起的煩惱與壞習慣」潛入內心之前，防患於未然。": "まだ生まれていない煩悩や悪い習慣が、心に忍び込む前に防ぐのです。",
      "這份防線的核心，就是「善護六根」，": "その守りの中心となるのが、「六根をよく守る」こと。",
      "照看好我們的眼、耳、鼻、舌、身、意這六扇對外的小門窗。": "眼・耳・鼻・舌・身・意という、外へ開いた六つの小さな扉や窓を見守ります。",
      "就像在日常生活中：眼睛看見美麗的東西，不一定要生起貪著。": "たとえば、日々の暮らしの中で、目が美しいものを見ても、必ずしも貪り執着する必要はありません。",
      "耳朵聽見不喜歡的話，不一定要立刻生氣。": "耳が好ましくない言葉を聞いても、すぐに怒らなくてよいのです。",
      "心裡出現一個回憶，不一定要被它牽著跑。": "心に思い出が現れても、それに引きずられて走らなくてよいのです。",
      "當六根被正念守護，許多還沒有生起的不善法，就不容易生起。": "六根が正念に守られていると、まだ生じていない不善の法は、容易には生じません。",
      "小貓站在心靈的小屋裡，不是緊張地防衛，而是清醒、柔和地觀察。": "心の小屋に立つ小猫は、緊張して身構えるのではなく、目を覚まし、やわらかく観察しています。",
      "外面的花花世界依然流動，但煩惱的黑色種子，再也找不到縫隙鑽進心田。": "外の色とりどりの世界は流れ続けています。それでも、煩悩の黒い種は、心の畑に入り込むすき間を見つけられません。",
      "這時，我們同樣帶著渴望清淨的「生欲」，運用善護六根的「方便」，": "ここでも、清らかになりたいという「生欲」をもち、六根をよく守る「方便」を用います。",
      "付出隨時保持覺察的「精勤」，並以「心攝受」讓意志維持高度的清明。": "気づきを保ち続ける「精勤」を重ね、「心摂受」によって、意志を澄みきった状態に保つのです。",
      "這就是未生惡令不起的實踐。": "これが、まだ生じていない悪を生じさせない実践です。",
      "未生善令起・播種與隨護": "小猫が善の種をまき、芽を守る",
      "四正勤的第三步，是「未生善令生起」。": "四正勤の三つめは、「まだ生じていない善を生じさせる」こと。",
      "有些善心，現在也許還不明顯。也許我們還不夠有耐心、還不太會安住呼吸。": "今はまだ、善い心がはっきり見えないかもしれません。十分な忍耐がなく、呼吸に落ち着くことも苦手かもしれません。",
      "可是沒有關係，善法就像種子，只要願意播下，就有機會發芽。": "でも、大丈夫。善の法は種のようなもの。まこうとする気持ちがあれば、芽を出す機会が生まれます。",
      "佛陀提醒：": "仏陀は、こう教えてくださいました。",
      "我們要善加守護心中那份好不容易得到的平靜與定境，絕不讓它退失。": "ようやく得られた心の静けさや定の境地を大切に守り、決して失わないようにするのです。",
      "當小貓把種子放進土裡，他啟動了四種內在力量：": "小猫は種を土に置くとき、内にある四つの力を動かしました。",
      "「生欲」，是渴望美好的熱情；「方便」，是善護心靈的智慧；": "「生欲」は、善いものを願う熱意。「方便」は、心をよく守る智慧。",
      "「精勤」，是日復一日的堅持；": "「精勤」は、来る日も来る日も続けること。",
      "而最關鍵的「心攝受」，就是全然安住當下，": "そして、とくに大切な「心摂受」は、今ここにすっかり落ち着くこと。",
      "小心翼翼地「隨護」著這份得來不易的寧靜。": "ようやく得られた静けさを、注意深く「随護」するのです。",
      "只要用心守護，微小的善良，終將破土而出。": "心を込めて守れば、小さな善も、やがて土を押し上げて芽を出します。",
      "已生善令增長・澆花": "小猫が花に水を注ぎ、生じた善を育てる",
      "四正勤的最後一步，「已生善令增長」。": "四正勤の最後は、「すでに生じた善を、さらに育てる」こと。",
      "我們可以透過持續練習「四念處」，來當作滋養善法的養分。": "「四念処」の練習を続けることが、善の法を養う栄養になります。",
      "在這個照顧的過程中，小貓再次投入了強大的內在動能：": "そのお手入れの中で、小猫は、もう一度、心の強い原動力を注ぎます。",
      "渴望花園繁茂的「生欲」、細心照料的「方便」、": "庭の繁りを願う「生欲」、丁寧に世話をする「方便」、",
      "每天不懈的「精勤」，以及全神貫注的「心攝受」。": "毎日たゆまず励む「精勤」、そして、心を余すところなく向ける「心摂受」です。",
      "但我們在日常生活中，偶然生起的一念慈悲心，": "でも、日常でふと生まれた一念の慈悲も、",
      "或是禪坐中一瞬間的平靜專注，": "瞑想の中で一瞬訪れた、静かに集中した心も、",
      "其實都像溫室裡的幼苗一樣，極其脆弱，非常容易退失。": "実は温室の苗のように、とてもか弱く、失われやすいものです。",
      "光是讓種子發芽是不夠的，接下來更需要精進地去守護它成長。": "種を芽吹かせるだけでは十分ではありません。そのあとも、成長を守るために励む必要があります。",
      "善法成長六階段": "小さな苗が、守られ、育ち、実を結ぶ六コマ",
      "在小貓悉心照顧下，小花經歷了六個階段的奇妙變化：": "小猫の行き届いた世話のもと、小さな花は六つの不思議な変化をたどります。",
      "第一步，安住在土壤裡。讓這份微小的平靜與善良，安穩地留在內心。": "第一歩は、土の中に落ち着くこと。小さな静けさと善良さを、心の中にしっかり留めます。",
      "第二步，挺過風雨不消失。": "第二歩は、風雨を越えても消えないこと。",
      "時時保持覺察，像保護幼苗一樣，不讓世俗的雜念把它輕易吹熄。": "いつも気づきを保ち、苗を守るように、世俗の雑念に簡単に吹き消されないようにします。",
      "第三步，體積漸漸增加。讓這份美好的狀態在心中累積，變得越來越深厚。": "第三歩は、少しずつ大きくなること。善い状態を心に積み重ね、いっそう深く豊かにしていきます。",
      "第四步，葉片向外擴大。": "第四歩は、葉を外へ広げること。",
      "將這份慈悲與專注擴展到日常的每一個角落，影響身邊的人。": "慈悲と集中を日常の隅々へ広げ、まわりの人にも届かせます。",
      "第五步，經過持續的修習，讓它從偶然的體驗變成一種穩定的生命狀態。": "第五歩は、修習を続け、一度きりの体験を、暮らしの中の安定したあり方へ変えること。",
      "第六步，這份善法將開出最豐碩的解脫果實，徹底轉化我們的生命。": "第六歩では、その善の法が、もっとも豊かな解脱の実を結び、私たちの生き方を根底から変えます。",
      "自知之明・照鏡": "鏡を見つめ、自分の煩悩と善に気づく小猫",
      "經典給我們的，是一幅指南，而不是唯一的標準。": "経典が示してくれるのは、道を知るための見取り図。一つだけの型ではありません。",
      "另一種四正勤的實踐方式，那就是在修行中保持「自知之明」。": "四正勤には、修行の中で「自分をよく知る」という、もう一つの実践のしかたがあります。",
      "小貓在花園裡放了一面清澈的鏡子。": "小猫は庭に、澄んだ鏡を置きました。",
      "他清楚看見自己現在有哪些五蓋煩惱的黑雲，": "今、自分にどんな五蓋の煩悩の黒雲があるのか、はっきり見えます。",
      "也清楚看見自己正擁有著哪些善法的小花。": "そして、どんな善の法の小さな花をもっているのかも、はっきり見えます。",
      "當看清了五蓋煩惱的模樣，就運用正念與正智，挑選合適的方法滅去；": "五蓋の煩悩の姿が見えたら、正念と正知を用い、合う方法を選んで取り除きます。",
      "當看到善法的萌芽，就繼續精進地讓它不退轉。": "善の芽が見えたら、退かないよう、さらに励んで育てます。",
      "無論是哪一種實踐方法，核心都在於「精勤不退、正念與正智」。": "どの方法で実践するときも、中心にあるのは「退かずに励むこと、正念、そして正知」です。",
      "調琴・中道精進": "三つの琴を通して、弦の張り方の釣り合いを学ぶ小猫",
      "既然要精進，是不是代表每天都要拼命，一刻都不能休息？": "励むということは、毎日がむしゃらに頑張り、一瞬も休んではいけないのでしょうか。",
      "佛陀曾用「彈琴」的比喻提醒我們：": "仏陀は「琴を弾く」という譬えで、私たちに教えてくださいました。",
      "琴弦繃得太緊，弦會斷掉；調得太鬆，又彈不出聲音。": "弦を張りすぎれば切れてしまい、緩めすぎれば音が出ません。",
      "唯有不緊不鬆，才能奏出最美妙的樂章。": "きつすぎず、緩すぎないときにこそ、もっとも美しい調べを奏でられます。",
      "修行也是一樣的。": "修行も同じです。",
      "用力過猛，心會變得焦慮浮躁；太過懈怠，心又會陷入昏沉退步。": "力みすぎれば、心は不安で落ち着かなくなります。怠けすぎれば、昏沈に沈み、後退してしまいます。",
      "這就是四正勤的核心智慧：「中道精進」。": "これが、四正勤の大切な智慧、「中道の精進」です。",
      "我們的修行可以順著心靈的節奏，找到最舒服的平衡點。": "心のリズムに耳を澄ませながら、もっとも心地よい釣り合いを見つけていきましょう。",
      "四正勤總結": "静かな海へ向かう舟と、四正勤のまとめ",
      "心弦調好了，於是小船就能順著恆河的勢頭，自然流向涅槃的平靜大海。": "心の弦が整うと、小舟はガンジス川の流れに乗り、涅槃という静かな海へ、自然に進んでいきます。",
      "片尾閱讀說明": "阿含経と相応部をよりどころにした絵本の制作説明",
      "本繪本所呈現的內容，係根據《阿含經》所製作。": "この絵本は、『阿含経』をもとに制作しています。",
      "為了讓讀者更親近佛法，我們以圖文並茂的方式，用白話語言說明經意。": "仏法をより身近に感じていただけるよう、絵と文章を組み合わせ、日常の言葉で教えの意味を紹介しました。",
      "然而，繪本的詮釋難免簡略，無法完全涵蓋原經的深義。": "ただし、絵本の説明はどうしても簡略になり、原典の深い意味をすべて伝えることはできません。",
      "本篇亦參照《相應部》四正勤相應；解讀仍請以原經文為準。": "本篇は『相応部』の四正勤相応も参照しています。解釈にあたっては、原典をよりどころとしてください。日本語対照はSuttaCentralの関西パーリ語実習会訳、漢訳原典は東京大学SAT大正新脩大蔵経をご参照ください。",
      "我們誠摯地鼓勵讀者參閱原經文，細細品味佛陀的智慧與慈悲，": "原典を開き、仏陀の智慧と慈悲を、ゆっくり味わっていただければ幸いです。",
      "也希望這本繪本能成為您走入經藏的起點。": "この絵本が、あなたが経蔵へ歩み入るための出発点となることを願っています。"
    },
    "stringMap": {
      "四正勤": "四正勤",
      "精進之帆": "帆を揚げた小猫の舟が、ガンジス川を海へ進む",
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
      "在四念處的微光中，我們學會了觀察自己的身心。": "四念処のほのかな光の中で、私たちは自分の体と心を観察することを学びました。",
      "然而，若沒有前行的力量，修行可能會陷入停滯、昏沉或盲目的躁動。": "でも、前へ進む力がなければ、修行は行き詰まり、眠気や、あてのないそわそわに陥ることがあります。",
      "這時，我們需要啟動內心的動力引擎：「四正勤」。": "そんなとき、心の中の原動力、「四正勤」を動かすのです。",
      "就像偉大的恆河，順著大地的起伏，由高向低，向東傾斜，一路奔向大海；": "大いなるガンジス川が、大地の起伏に沿って、高い所から低い所へ、東へ傾き、海へと流れていくように、",
      "當我們揚起「四正勤」的精進之帆，": "私たちが「四正勤」という精進の帆を揚げると、",
      "我們的心，也會自然流向那片無比寧靜、解脫的涅槃彼岸。": "心もまた、限りなく静かな、解脱と涅槃の彼岸へと自然に流れていきます。",
      "依戒為地・已生惡令滅": "清らかな土に立つ小猫と、とげのある雑草、感情の泡",
      "佛陀曾說：就像世間所有需要力量的工作，都必須依止於雄厚的大地一樣；": "仏陀は、世の中の力を使う仕事はどれも、厚い大地をよりどころにしなければならない、と説かれました。",
      "想要整理好我們的心靈花園，同樣必須「依止於戒」。": "心の庭を整えるためにも、同じように「戒をよりどころにする」ことが必要です。",
      "持戒，就是為內心鋪上最穩固、最清淨的土壤。": "戒を守ることは、心に、いちばん確かで清らかな土を敷くことなのです。",
      "有了這片土地，我們就能開始實踐四正勤的第一步。": "その大地ができたら、四正勤の第一歩を始めましょう。",
      "也就是把「已經生起的惡」，從土裡徹底斷除。": "「すでに生じた悪」を、土からすっかり取り除くのです。",
      "看！花園裡不知何時，已經長出了一株黑色帶刺的雜草，": "見てください。庭には、いつの間にか黒いとげのある雑草が生えています。",
      "旁邊還飄浮著生氣、嫉妒、想罵人與想放棄的情緒泡泡。": "そばには、怒りや嫉妬、悪口を言いたい気持ち、あきらめたい気持ちの泡も浮かんでいます。",
      "生欲・方便・精勤・心攝受": "小猫が、意欲・方法・努力・心の集中を用いて庭を整える四コマ",
      "這是一場全方位的清理。把「斷惡、防惡、生善、增善」都列入精進的範圍。": "これは、心全体のお手入れです。「悪を断つ、悪を防ぐ、善を生む、善を育てる」、そのすべてに励みます。",
      "小貓拿起了發光的小鋤頭，啟動了內心的四種力量：": "小猫は光る小さな鍬を手に取り、心の四つの力を動かしました。",
      "第一是「生欲」：在心中升起一股「我想要改變、想要清淨」的強烈渴望；": "一つめは「生欲」。変わりたい、清らかになりたいという、強い意欲を心に起こすこと。",
      "第二是「方便」：找到合適的心靈工具與禪修方法；": "二つめは「方便」。心に合う道具や瞑想の方法を見つけること。",
      "第三是「精勤」：斷除懈怠，付出持續的熱情與行動；": "三つめは「精勤」。怠ける心を断ち、熱意と行動を絶やさずに続けること。",
      "第四是「心攝受」：收攝起那些胡思亂想的散亂，讓意志高度聚焦。": "四つめは「心摂受」。あれこれと散らばる思いを収め、意志をしっかりと一つに向けることです。",
      "只要每天持之以恆，帶著最大的決心，": "日々あきらめず、大きな決意をもって続ければ、",
      "再頑固的惡習，都能在智慧的鋤頭下，轉化為滋養大地的春泥。": "どんなにしぶとい悪い習慣も、智慧の鍬のもとで、大地を養う春の土へと変わっていきます。",
      "未生惡令不起・善護六根": "六根を表す六つの窓のある小屋で、心を見守る小猫",
      "四正勤的第二步：未生惡令不起。": "四正勤の二つめは、「まだ生じていない悪を、生じさせない」こと。",
      "也就是在那些「還沒有生起的煩惱與壞習慣」潛入內心之前，防患於未然。": "まだ生まれていない煩悩や悪い習慣が、心に忍び込む前に防ぐのです。",
      "這份防線的核心，就是「善護六根」，": "その守りの中心となるのが、「六根をよく守る」こと。",
      "照看好我們的眼、耳、鼻、舌、身、意這六扇對外的小門窗。": "眼・耳・鼻・舌・身・意という、外へ開いた六つの小さな扉や窓を見守ります。",
      "就像在日常生活中：眼睛看見美麗的東西，不一定要生起貪著。": "たとえば、日々の暮らしの中で、目が美しいものを見ても、必ずしも貪り執着する必要はありません。",
      "耳朵聽見不喜歡的話，不一定要立刻生氣。": "耳が好ましくない言葉を聞いても、すぐに怒らなくてよいのです。",
      "心裡出現一個回憶，不一定要被它牽著跑。": "心に思い出が現れても、それに引きずられて走らなくてよいのです。",
      "當六根被正念守護，許多還沒有生起的不善法，就不容易生起。": "六根が正念に守られていると、まだ生じていない不善の法は、容易には生じません。",
      "小貓站在心靈的小屋裡，不是緊張地防衛，而是清醒、柔和地觀察。": "心の小屋に立つ小猫は、緊張して身構えるのではなく、目を覚まし、やわらかく観察しています。",
      "外面的花花世界依然流動，但煩惱的黑色種子，再也找不到縫隙鑽進心田。": "外の色とりどりの世界は流れ続けています。それでも、煩悩の黒い種は、心の畑に入り込むすき間を見つけられません。",
      "這時，我們同樣帶著渴望清淨的「生欲」，運用善護六根的「方便」，": "ここでも、清らかになりたいという「生欲」をもち、六根をよく守る「方便」を用います。",
      "付出隨時保持覺察的「精勤」，並以「心攝受」讓意志維持高度的清明。": "気づきを保ち続ける「精勤」を重ね、「心摂受」によって、意志を澄みきった状態に保つのです。",
      "這就是未生惡令不起的實踐。": "これが、まだ生じていない悪を生じさせない実践です。",
      "未生善令起・播種與隨護": "小猫が善の種をまき、芽を守る",
      "四正勤的第三步，是「未生善令生起」。": "四正勤の三つめは、「まだ生じていない善を生じさせる」こと。",
      "有些善心，現在也許還不明顯。也許我們還不夠有耐心、還不太會安住呼吸。": "今はまだ、善い心がはっきり見えないかもしれません。十分な忍耐がなく、呼吸に落ち着くことも苦手かもしれません。",
      "可是沒有關係，善法就像種子，只要願意播下，就有機會發芽。": "でも、大丈夫。善の法は種のようなもの。まこうとする気持ちがあれば、芽を出す機会が生まれます。",
      "佛陀提醒：": "仏陀は、こう教えてくださいました。",
      "我們要善加守護心中那份好不容易得到的平靜與定境，絕不讓它退失。": "ようやく得られた心の静けさや定の境地を大切に守り、決して失わないようにするのです。",
      "當小貓把種子放進土裡，他啟動了四種內在力量：": "小猫は種を土に置くとき、内にある四つの力を動かしました。",
      "「生欲」，是渴望美好的熱情；「方便」，是善護心靈的智慧；": "「生欲」は、善いものを願う熱意。「方便」は、心をよく守る智慧。",
      "「精勤」，是日復一日的堅持；": "「精勤」は、来る日も来る日も続けること。",
      "而最關鍵的「心攝受」，就是全然安住當下，": "そして、とくに大切な「心摂受」は、今ここにすっかり落ち着くこと。",
      "小心翼翼地「隨護」著這份得來不易的寧靜。": "ようやく得られた静けさを、注意深く「随護」するのです。",
      "只要用心守護，微小的善良，終將破土而出。": "心を込めて守れば、小さな善も、やがて土を押し上げて芽を出します。",
      "已生善令增長・澆花": "小猫が花に水を注ぎ、生じた善を育てる",
      "四正勤的最後一步，「已生善令增長」。": "四正勤の最後は、「すでに生じた善を、さらに育てる」こと。",
      "我們可以透過持續練習「四念處」，來當作滋養善法的養分。": "「四念処」の練習を続けることが、善の法を養う栄養になります。",
      "在這個照顧的過程中，小貓再次投入了強大的內在動能：": "そのお手入れの中で、小猫は、もう一度、心の強い原動力を注ぎます。",
      "渴望花園繁茂的「生欲」、細心照料的「方便」、": "庭の繁りを願う「生欲」、丁寧に世話をする「方便」、",
      "每天不懈的「精勤」，以及全神貫注的「心攝受」。": "毎日たゆまず励む「精勤」、そして、心を余すところなく向ける「心摂受」です。",
      "但我們在日常生活中，偶然生起的一念慈悲心，": "でも、日常でふと生まれた一念の慈悲も、",
      "或是禪坐中一瞬間的平靜專注，": "瞑想の中で一瞬訪れた、静かに集中した心も、",
      "其實都像溫室裡的幼苗一樣，極其脆弱，非常容易退失。": "実は温室の苗のように、とてもか弱く、失われやすいものです。",
      "光是讓種子發芽是不夠的，接下來更需要精進地去守護它成長。": "種を芽吹かせるだけでは十分ではありません。そのあとも、成長を守るために励む必要があります。",
      "善法成長六階段": "小さな苗が、守られ、育ち、実を結ぶ六コマ",
      "在小貓悉心照顧下，小花經歷了六個階段的奇妙變化：": "小猫の行き届いた世話のもと、小さな花は六つの不思議な変化をたどります。",
      "第一步，安住在土壤裡。讓這份微小的平靜與善良，安穩地留在內心。": "第一歩は、土の中に落ち着くこと。小さな静けさと善良さを、心の中にしっかり留めます。",
      "第二步，挺過風雨不消失。": "第二歩は、風雨を越えても消えないこと。",
      "時時保持覺察，像保護幼苗一樣，不讓世俗的雜念把它輕易吹熄。": "いつも気づきを保ち、苗を守るように、世俗の雑念に簡単に吹き消されないようにします。",
      "第三步，體積漸漸增加。讓這份美好的狀態在心中累積，變得越來越深厚。": "第三歩は、少しずつ大きくなること。善い状態を心に積み重ね、いっそう深く豊かにしていきます。",
      "第四步，葉片向外擴大。": "第四歩は、葉を外へ広げること。",
      "將這份慈悲與專注擴展到日常的每一個角落，影響身邊的人。": "慈悲と集中を日常の隅々へ広げ、まわりの人にも届かせます。",
      "第五步，經過持續的修習，讓它從偶然的體驗變成一種穩定的生命狀態。": "第五歩は、修習を続け、一度きりの体験を、暮らしの中の安定したあり方へ変えること。",
      "第六步，這份善法將開出最豐碩的解脫果實，徹底轉化我們的生命。": "第六歩では、その善の法が、もっとも豊かな解脱の実を結び、私たちの生き方を根底から変えます。",
      "自知之明・照鏡": "鏡を見つめ、自分の煩悩と善に気づく小猫",
      "經典給我們的，是一幅指南，而不是唯一的標準。": "経典が示してくれるのは、道を知るための見取り図。一つだけの型ではありません。",
      "另一種四正勤的實踐方式，那就是在修行中保持「自知之明」。": "四正勤には、修行の中で「自分をよく知る」という、もう一つの実践のしかたがあります。",
      "小貓在花園裡放了一面清澈的鏡子。": "小猫は庭に、澄んだ鏡を置きました。",
      "他清楚看見自己現在有哪些五蓋煩惱的黑雲，": "今、自分にどんな五蓋の煩悩の黒雲があるのか、はっきり見えます。",
      "也清楚看見自己正擁有著哪些善法的小花。": "そして、どんな善の法の小さな花をもっているのかも、はっきり見えます。",
      "當看清了五蓋煩惱的模樣，就運用正念與正智，挑選合適的方法滅去；": "五蓋の煩悩の姿が見えたら、正念と正知を用い、合う方法を選んで取り除きます。",
      "當看到善法的萌芽，就繼續精進地讓它不退轉。": "善の芽が見えたら、退かないよう、さらに励んで育てます。",
      "無論是哪一種實踐方法，核心都在於「精勤不退、正念與正智」。": "どの方法で実践するときも、中心にあるのは「退かずに励むこと、正念、そして正知」です。",
      "調琴・中道精進": "三つの琴を通して、弦の張り方の釣り合いを学ぶ小猫",
      "既然要精進，是不是代表每天都要拼命，一刻都不能休息？": "励むということは、毎日がむしゃらに頑張り、一瞬も休んではいけないのでしょうか。",
      "佛陀曾用「彈琴」的比喻提醒我們：": "仏陀は「琴を弾く」という譬えで、私たちに教えてくださいました。",
      "琴弦繃得太緊，弦會斷掉；調得太鬆，又彈不出聲音。": "弦を張りすぎれば切れてしまい、緩めすぎれば音が出ません。",
      "唯有不緊不鬆，才能奏出最美妙的樂章。": "きつすぎず、緩すぎないときにこそ、もっとも美しい調べを奏でられます。",
      "修行也是一樣的。": "修行も同じです。",
      "用力過猛，心會變得焦慮浮躁；太過懈怠，心又會陷入昏沉退步。": "力みすぎれば、心は不安で落ち着かなくなります。怠けすぎれば、昏沈に沈み、後退してしまいます。",
      "這就是四正勤的核心智慧：「中道精進」。": "これが、四正勤の大切な智慧、「中道の精進」です。",
      "我們的修行可以順著心靈的節奏，找到最舒服的平衡點。": "心のリズムに耳を澄ませながら、もっとも心地よい釣り合いを見つけていきましょう。",
      "四正勤總結": "静かな海へ向かう舟と、四正勤のまとめ",
      "心弦調好了，於是小船就能順著恆河的勢頭，自然流向涅槃的平靜大海。": "心の弦が整うと、小舟はガンジス川の流れに乗り、涅槃という静かな海へ、自然に進んでいきます。",
      "片尾閱讀說明": "阿含経と相応部をよりどころにした絵本の制作説明",
      "本繪本所呈現的內容，係根據《阿含經》所製作。": "この絵本は、『阿含経』をもとに制作しています。",
      "為了讓讀者更親近佛法，我們以圖文並茂的方式，用白話語言說明經意。": "仏法をより身近に感じていただけるよう、絵と文章を組み合わせ、日常の言葉で教えの意味を紹介しました。",
      "然而，繪本的詮釋難免簡略，無法完全涵蓋原經的深義。": "ただし、絵本の説明はどうしても簡略になり、原典の深い意味をすべて伝えることはできません。",
      "本篇亦參照《相應部》四正勤相應；解讀仍請以原經文為準。": "本篇は『相応部』の四正勤相応も参照しています。解釈にあたっては、原典をよりどころとしてください。日本語対照はSuttaCentralの関西パーリ語実習会訳、漢訳原典は東京大学SAT大正新脩大蔵経をご参照ください。",
      "我們誠摯地鼓勵讀者參閱原經文，細細品味佛陀的智慧與慈悲，": "原典を開き、仏陀の智慧と慈悲を、ゆっくり味わっていただければ幸いです。",
      "也希望這本繪本能成為您走入經藏的起點。": "この絵本が、あなたが経蔵へ歩み入るための出発点となることを願っています。"
    },
    "rubyLabels": {
      "四正勤": "<ruby>四正勤<rt>ししょうごん</rt></ruby>",
      "精進之帆": "<ruby>帆<rt>ほ</rt></ruby>を揚げた小猫の舟が、ガンジス川を海へ進む",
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
      "S01": "帆を揚げた小猫の舟が、ガンジス川を海へ進む",
      "S02": "清らかな土に立つ小猫と、とげのある雑草、感情の泡",
      "S03": "小猫が、意欲・方法・努力・心の集中を用いて庭を整える四コマ",
      "S04": "六根を表す六つの窓のある小屋で、心を見守る小猫",
      "S05": "小猫が善の種をまき、芽を守る",
      "S06": "小猫が花に水を注ぎ、生じた善を育てる",
      "S07": "小さな苗が、守られ、育ち、実を結ぶ六コマ",
      "S08": "鏡を見つめ、自分の煩悩と善に気づく小猫",
      "S09": "三つの琴を通して、弦の張り方の釣り合いを学ぶ小猫",
      "S10": "静かな海へ向かう舟と、四正勤のまとめ",
      "S11": "阿含経と相応部をよりどころにした絵本の制作説明"
    },
    "sceneDescriptions": {
      "S01": "帆を揚げた小猫の舟が、ガンジス川を海へ進む",
      "S02": "清らかな土に立つ小猫と、とげのある雑草、感情の泡",
      "S03": "小猫が、意欲・方法・努力・心の集中を用いて庭を整える四コマ",
      "S04": "六根を表す六つの窓のある小屋で、心を見守る小猫",
      "S05": "小猫が善の種をまき、芽を守る",
      "S06": "小猫が花に水を注ぎ、生じた善を育てる",
      "S07": "小さな苗が、守られ、育ち、実を結ぶ六コマ",
      "S08": "鏡を見つめ、自分の煩悩と善に気づく小猫",
      "S09": "三つの琴を通して、弦の張り方の釣り合いを学ぶ小猫",
      "S10": "静かな海へ向かう舟と、四正勤のまとめ",
      "S11": "阿含経と相応部をよりどころにした絵本の制作説明"
    },
    "imageDescriptions": {
      "assets/6FEE22D5-C7AA-476E-810C-DDE063530A82.png": "静かな海へ向かう舟と、四正勤のまとめ",
      "assets/AA4E59DD-52E0-47FC-9AEF-5A0CBB85A8FE.png": "清らかな土に立つ小猫と、とげのある雑草、感情の泡",
      "assets/0507CC6D-38A3-4516-90D4-B85D90098B32.png": "小猫が、意欲・方法・努力・心の集中を用いて庭を整える四コマ",
      "assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png": "六根を表す六つの窓のある小屋で、心を見守る小猫",
      "assets/A747D953-3295-4245-87FE-6FDB70136E39.png": "小猫が善の種をまき、芽を守る",
      "assets/ABB524ED-47E1-4E5F-9F67-C308209E0B8B.png": "小猫が花に水を注ぎ、生じた善を育てる",
      "assets/ChatGPT Image 2026年7月12日 下午06_07_37.png": "小さな苗が、守られ、育ち、実を結ぶ六コマ",
      "assets/E7010D9C-D875-4097-AC79-826166BD098A.png": "鏡を見つめ、自分の煩悩と善に気づく小猫",
      "assets/7BE74676-33B3-4D55-9E80-FABA537C37E9.png": "三つの琴を通して、弦の張り方の釣り合いを学ぶ小猫"
    },
    "sources": {
      "Q01": {
        "id": "Q01",
        "uid": "sn49.1-12",
        "text": "「比丘たちよ、それは、たとえば、また、ガンガー川が、東に向かい行くものであり、東に傾倒するものであり、東に傾斜するものであるように、比丘たちよ、まさしく、このように、まさに、比丘は、四つの正しい精励を修めながら、四つの正しい精励を多く為しながら、涅槃に向かい行く者と成り、涅槃に傾倒する者と〔成り〕、涅槃に傾斜する者と〔成ります〕。",
        "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/sn49.1-12/jpn/kansai",
        "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
        "original": "sn49.1",
        "relation": "same-pali-group",
        "sourceNote": "SN49.1を含む、公式日本語版のまとめ番号SN49.1–12から、ガンジス川の譬えを抜粋しています。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "sn49.1-12",
            "paragraphIndex": 1,
            "start": 0,
            "end": 166,
            "text": "「比丘たちよ、それは、たとえば、また、ガンガー川が、東に向かい行くものであり、東に傾倒するものであり、東に傾斜するものであるように、比丘たちよ、まさしく、このように、まさに、比丘は、四つの正しい精励を修めながら、四つの正しい精励を多く為しながら、涅槃に向かい行く者と成り、涅槃に傾倒する者と〔成り〕、涅槃に傾斜する者と〔成ります〕。",
            "sha256": "018e6df5ad92b1fec438f472af621cf43d210304459d8929c77a9eaf1a38becb"
          }
        ],
        "textSHA256": "018e6df5ad92b1fec438f472af621cf43d210304459d8929c77a9eaf1a38becb",
        "sourceFile": {
          "uid": "sn49.1-12",
          "path": "html_text/jpn/pli/sutta/sn/sn49/sn49.1-12.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn49/sn49.1-12.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 5962,
          "sha256": "6c53e22c00f93ecbc8073b65e227ba446511dca801b1f2d2b5bd0134567bf2c8",
          "source": "https://suttacentral.net/sn49.1-12/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/sn49.1-12.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "49.1–12. 東等の経の十二なるもの",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "b5cf8ad63fa724e2bd1f9bb09be83e1733ba9b73"
        },
        "originalSourceHref": "https://suttacentral.net/sn49.1",
        "originalSourceLabel": "パーリ原典 SN49.1｜SuttaCentral"
      },
      "Q02": {
        "id": "Q02",
        "uid": "sn49.23-34",
        "text": "「比丘たちよ、それは、たとえば、また、それらが何であれ、力によって為されるべき生業が為されるなら、それらの全てが、地に依拠して、地において確立して、このように、これらの力によって為されるべき生業が為されるように、比丘たちよ、まさしく、このように、まさに、比丘は、戒に依拠して、戒において確立して、四つの正しい精励を修め、四つの正しい精励を多く為します。",
        "sourceLabel": "SN49.23-34〈力によって為されるべきこと等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/sn49.23-34/jpn/kansai",
        "sourceHref": "https://suttacentral.net/sn49.23-34/jpn/kansai",
        "original": "sn49.23-24",
        "relation": "same-pali-group",
        "sourceNote": "公式日本語版ではSN49.23–34を一組に収録しています。戒を大地に譬える冒頭を抜粋しています。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "sn49.23-34",
            "paragraphIndex": 0,
            "start": 0,
            "end": 176,
            "text": "「比丘たちよ、それは、たとえば、また、それらが何であれ、力によって為されるべき生業が為されるなら、それらの全てが、地に依拠して、地において確立して、このように、これらの力によって為されるべき生業が為されるように、比丘たちよ、まさしく、このように、まさに、比丘は、戒に依拠して、戒において確立して、四つの正しい精励を修め、四つの正しい精励を多く為します。",
            "sha256": "1166a01eefa0e278c2958cf2a1e2d270f3da5ce7f6f3fd718888c170d702f392"
          }
        ],
        "textSHA256": "1166a01eefa0e278c2958cf2a1e2d270f3da5ce7f6f3fd718888c170d702f392",
        "sourceFile": {
          "uid": "sn49.23-34",
          "path": "html_text/jpn/pli/sutta/sn/sn49/sn49.23-34.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn49/sn49.23-34.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 3263,
          "sha256": "72be5c811070a5dd6e96c19e634c0ace19a42ebab3adc1dd56fd92f601d5a2ce",
          "source": "https://suttacentral.net/sn49.23-34/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/sn49.23-34.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "49.23–34. 力によって為されるべきこと等の経の十二なるもの",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "093f74eb7079f3bbea28cbf680e51e28f5b9d278"
        },
        "originalSourceHref": "https://suttacentral.net/sn49.23-34",
        "originalSourceLabel": "パーリ原典 SN49.23-24｜SuttaCentral"
      },
      "Q03": {
        "id": "Q03",
        "uid": "sn49.1-12",
        "text": "諸々の〔すでに〕生起した悪しき善ならざる法（性質）の捨棄のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
        "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/sn49.1-12/jpn/kansai",
        "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
        "original": "sa877",
        "relation": "related-formula",
        "sourceNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "sn49.1-12",
            "paragraphIndex": 0,
            "start": 175,
            "end": 242,
            "text": "諸々の〔すでに〕生起した悪しき善ならざる法（性質）の捨棄のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "sha256": "eea2ebb675db3c69defa2435ddf20101d917b4b6d061646a9eade69bf5a18d7d"
          }
        ],
        "textSHA256": "eea2ebb675db3c69defa2435ddf20101d917b4b6d061646a9eade69bf5a18d7d",
        "sourceFile": {
          "uid": "sn49.1-12",
          "path": "html_text/jpn/pli/sutta/sn/sn49/sn49.1-12.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn49/sn49.1-12.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 5962,
          "sha256": "6c53e22c00f93ecbc8073b65e227ba446511dca801b1f2d2b5bd0134567bf2c8",
          "source": "https://suttacentral.net/sn49.1-12/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/sn49.1-12.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "49.1–12. 東等の経の十二なるもの",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "b5cf8ad63fa724e2bd1f9bb09be83e1733ba9b73"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第877経（大正蔵 T02n0099）｜東京大学SAT",
        "originalChineseText": "云何為斷斷？謂比丘已起惡不善法斷，生欲、方便、精勤、心攝受，是為斷斷。",
        "originalChineseLabel": "絵本が参照する漢訳原文",
        "originalChineseSHA256": "654ffdb6a708a3c1befdde84499cf6ed42f649b4c9f16734c72140affd437ded"
      },
      "Q05": {
        "id": "Q05",
        "uid": "sn49.1-12",
        "text": "諸々の〔いまだ〕生起していない悪しき善ならざる法（性質）の生起なきために、欲〔の思い〕（意欲）を生じさせ、努力し、精進に励み、心を励起し、精励します。",
        "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/sn49.1-12/jpn/kansai",
        "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
        "original": "sa877",
        "relation": "related-formula",
        "sourceNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "sn49.1-12",
            "paragraphIndex": 0,
            "start": 100,
            "end": 175,
            "text": "諸々の〔いまだ〕生起していない悪しき善ならざる法（性質）の生起なきために、欲〔の思い〕（意欲）を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "sha256": "f3b5a92874538a9e88fd82f0065ba2b834dd8d988125a7513980428a7543633d"
          }
        ],
        "textSHA256": "f3b5a92874538a9e88fd82f0065ba2b834dd8d988125a7513980428a7543633d",
        "sourceFile": {
          "uid": "sn49.1-12",
          "path": "html_text/jpn/pli/sutta/sn/sn49/sn49.1-12.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn49/sn49.1-12.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 5962,
          "sha256": "6c53e22c00f93ecbc8073b65e227ba446511dca801b1f2d2b5bd0134567bf2c8",
          "source": "https://suttacentral.net/sn49.1-12/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/sn49.1-12.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "49.1–12. 東等の経の十二なるもの",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "b5cf8ad63fa724e2bd1f9bb09be83e1733ba9b73"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第877経（大正蔵 T02n0099）｜東京大学SAT",
        "originalChineseText": "云何律儀斷？未起惡不善法不起，生欲、方便、精勤、攝受，是名律儀斷。",
        "originalChineseLabel": "絵本が参照する漢訳原文",
        "originalChineseSHA256": "296d14c68276ce6af13e15307d58e11d7c3ed8c687be9a40c2a81e1703ec50ca"
      },
      "Q07": {
        "id": "Q07",
        "uid": "sn49.1-12",
        "text": "諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
        "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/sn49.1-12/jpn/kansai",
        "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
        "original": "sa877",
        "relation": "related-formula",
        "sourceNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "sn49.1-12",
            "paragraphIndex": 0,
            "start": 242,
            "end": 307,
            "text": "諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "sha256": "4d67bc2ebdd335adbdd0aebb459fc4a71ccb11b3d4516604dd8d926de1087a93"
          }
        ],
        "textSHA256": "4d67bc2ebdd335adbdd0aebb459fc4a71ccb11b3d4516604dd8d926de1087a93",
        "sourceFile": {
          "uid": "sn49.1-12",
          "path": "html_text/jpn/pli/sutta/sn/sn49/sn49.1-12.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn49/sn49.1-12.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 5962,
          "sha256": "6c53e22c00f93ecbc8073b65e227ba446511dca801b1f2d2b5bd0134567bf2c8",
          "source": "https://suttacentral.net/sn49.1-12/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/sn49.1-12.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "49.1–12. 東等の経の十二なるもの",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "b5cf8ad63fa724e2bd1f9bb09be83e1733ba9b73"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第877経（大正蔵 T02n0099）｜東京大学SAT",
        "originalChineseText": "云何隨護斷？未起善法令起，生欲、方便、精勤、攝受，是名隨護斷。",
        "originalChineseLabel": "絵本が参照する漢訳原文",
        "originalChineseSHA256": "ea31f43db327c9022d729f96898b766ee710fb0f4b8f9f84d4334862a5e82b08"
      },
      "Q09": {
        "id": "Q09",
        "uid": "sn49.1-12",
        "text": "諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
        "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/sn49.1-12/jpn/kansai",
        "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
        "original": "sa877",
        "relation": "related-formula",
        "sourceNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "sn49.1-12",
            "paragraphIndex": 0,
            "start": 307,
            "end": 409,
            "text": "諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "sha256": "c842b709c032057bd65aa87a55011b63022239e77f7f1ce2a5ae75472eb1917a"
          }
        ],
        "textSHA256": "c842b709c032057bd65aa87a55011b63022239e77f7f1ce2a5ae75472eb1917a",
        "sourceFile": {
          "uid": "sn49.1-12",
          "path": "html_text/jpn/pli/sutta/sn/sn49/sn49.1-12.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn49/sn49.1-12.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 5962,
          "sha256": "6c53e22c00f93ecbc8073b65e227ba446511dca801b1f2d2b5bd0134567bf2c8",
          "source": "https://suttacentral.net/sn49.1-12/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/sn49.1-12.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "49.1–12. 東等の経の十二なるもの",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "b5cf8ad63fa724e2bd1f9bb09be83e1733ba9b73"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第877経（大正蔵 T02n0099）｜東京大学SAT",
        "originalChineseText": "云何修斷？已起善法增益修習，生欲、方便、精勤、攝受，是為修斷。",
        "originalChineseLabel": "絵本が参照する漢訳原文",
        "originalChineseSHA256": "d67c9609888a1cbe5f6d9e74b5d3e2d955180e754fbd155c67b7d8410501340b"
      },
      "Q11": {
        "id": "Q11",
        "uid": "sn49.1-12",
        "text": "諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
        "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/sn49.1-12/jpn/kansai",
        "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
        "original": "sn49.1",
        "relation": "same-pali-group",
        "sourceNote": "公式日本語版SN49.1–12の、すでに生じた善の法を保ち育てる句です。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "sn49.1-12",
            "paragraphIndex": 0,
            "start": 307,
            "end": 409,
            "text": "諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "sha256": "c842b709c032057bd65aa87a55011b63022239e77f7f1ce2a5ae75472eb1917a"
          }
        ],
        "textSHA256": "c842b709c032057bd65aa87a55011b63022239e77f7f1ce2a5ae75472eb1917a",
        "sourceFile": {
          "uid": "sn49.1-12",
          "path": "html_text/jpn/pli/sutta/sn/sn49/sn49.1-12.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn49/sn49.1-12.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 5962,
          "sha256": "6c53e22c00f93ecbc8073b65e227ba446511dca801b1f2d2b5bd0134567bf2c8",
          "source": "https://suttacentral.net/sn49.1-12/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/sn49.1-12.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "49.1–12. 東等の経の十二なるもの",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "b5cf8ad63fa724e2bd1f9bb09be83e1733ba9b73"
        },
        "originalSourceHref": "https://suttacentral.net/sn49.1",
        "originalSourceLabel": "パーリ原典 SN49.1｜SuttaCentral"
      },
      "Q04": {
        "id": "Q04",
        "uid": "sn49.1-12",
        "text": "諸々の〔いまだ〕生起していない悪しき善ならざる法（性質）の生起なきために、欲〔の思い〕（意欲）を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した悪しき善ならざる法（性質）の捨棄のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
        "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/sn49.1-12/jpn/kansai",
        "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
        "original": "sa879",
        "relation": "related-formula",
        "sourceNote": "漢訳SA879全体の平行経はAN4.14です。この頁の「四つの努力」の定型句には、関連するSN49.1–12の原文を引用します。順序は漢訳と異なり、未生の悪、已生の悪、未生の善、已生の善の順です。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "sn49.1-12",
            "paragraphIndex": 0,
            "start": 100,
            "end": 409,
            "text": "諸々の〔いまだ〕生起していない悪しき善ならざる法（性質）の生起なきために、欲〔の思い〕（意欲）を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した悪しき善ならざる法（性質）の捨棄のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "sha256": "90d43cd6db06ed58125054f4833dfb6e5c38183dbd425d24218a4af5c869851d"
          }
        ],
        "textSHA256": "90d43cd6db06ed58125054f4833dfb6e5c38183dbd425d24218a4af5c869851d",
        "sourceFile": {
          "uid": "sn49.1-12",
          "path": "html_text/jpn/pli/sutta/sn/sn49/sn49.1-12.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn49/sn49.1-12.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 5962,
          "sha256": "6c53e22c00f93ecbc8073b65e227ba446511dca801b1f2d2b5bd0134567bf2c8",
          "source": "https://suttacentral.net/sn49.1-12/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/sn49.1-12.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "49.1–12. 東等の経の十二なるもの",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "b5cf8ad63fa724e2bd1f9bb09be83e1733ba9b73"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第879経（大正蔵 T02n0099）｜東京大学SAT",
        "originalChineseText": "云何斷斷？若比丘已起惡不善法斷，生欲、方便、精勤、攝受；未起惡不善法不起，生欲、方便、精勤、攝受；未生善法令起，生欲、方便、精勤、攝受；已生善法增益修習，生欲、方便、精勤、攝受，是名斷斷。",
        "originalChineseLabel": "絵本が参照する漢訳原文",
        "originalChineseSHA256": "e262a3d20f8e2cc8e520426e5c7f9761bf23c12291471723cd3d75fa0c76dce3"
      },
      "Q06": {
        "id": "Q06",
        "uid": "an4.14",
        "text": "比丘たちよ、では、どのようなものが、統御による精励なのですか。比丘たちよ、ここに、比丘が、眼によって、形態（色）を見て、形相を収め取る者と成らず、付随する特徴を収め取る者と〔成り〕ません。すなわち、眼の機能が統御されず、〔世に〕住んでいると、諸々の悪しき善ならざる法（性質）である強欲〔の思い〕や失意〔の思い〕が流れ込むことから、これを事因として、その〔眼〕の統御のために実践し、眼の機能を守護し、眼の機能における統御を惹起します。耳によって、音声（声）を聞いて……。鼻によって、臭気（香）を嗅いで……。舌によって、味感（味）を味わって……。身によって、感触（触・所触）と接触して……。意によって、法（法：意の対象）を識知して、形相を収め取る者と成らず、付随する特徴を収め取る者と〔成り〕ません。すなわち、意の機能が統御されず、〔世に〕住んでいると、諸々の悪しき善ならざる法（性質）である強欲〔の思い〕や失意〔の思い〕が流れ込むことから、これを事因として、その〔意〕の統御のために実践し、意の機能を守護し、意の機能における統御を惹起します。比丘たちよ、これは、統御による精励と説かれます。",
        "sourceLabel": "AN4.14〈統御の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/an4.14/jpn/kansai",
        "sourceHref": "https://suttacentral.net/an4.14/jpn/kansai",
        "original": "sa879",
        "relation": "full-parallel",
        "sourceNote": "漢訳SA879全体の平行経。六根を守る箇所を、原文にある省略記号も含めて引用しています。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "an4.14",
            "paragraphIndex": 0,
            "start": 90,
            "end": 584,
            "text": "比丘たちよ、では、どのようなものが、統御による精励なのですか。比丘たちよ、ここに、比丘が、眼によって、形態（色）を見て、形相を収め取る者と成らず、付随する特徴を収め取る者と〔成り〕ません。すなわち、眼の機能が統御されず、〔世に〕住んでいると、諸々の悪しき善ならざる法（性質）である強欲〔の思い〕や失意〔の思い〕が流れ込むことから、これを事因として、その〔眼〕の統御のために実践し、眼の機能を守護し、眼の機能における統御を惹起します。耳によって、音声（声）を聞いて……。鼻によって、臭気（香）を嗅いで……。舌によって、味感（味）を味わって……。身によって、感触（触・所触）と接触して……。意によって、法（法：意の対象）を識知して、形相を収め取る者と成らず、付随する特徴を収め取る者と〔成り〕ません。すなわち、意の機能が統御されず、〔世に〕住んでいると、諸々の悪しき善ならざる法（性質）である強欲〔の思い〕や失意〔の思い〕が流れ込むことから、これを事因として、その〔意〕の統御のために実践し、意の機能を守護し、意の機能における統御を惹起します。比丘たちよ、これは、統御による精励と説かれます。",
            "sha256": "08bbd628fba3a3f19b41b4765f661632efdb37966fcfa35d2b7173cdbf71d7d0"
          }
        ],
        "textSHA256": "08bbd628fba3a3f19b41b4765f661632efdb37966fcfa35d2b7173cdbf71d7d0",
        "sourceFile": {
          "uid": "an4.14",
          "path": "html_text/jpn/pli/sutta/an/an4/an4.14.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an4/an4.14.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 6221,
          "sha256": "eb2a7296a6b02e0b7442b0af5d961268789b0d6bb303ce2b8eb1812e83b44175",
          "source": "https://suttacentral.net/an4.14/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/an4.14.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "4.14. 統御の経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "dd6f697e10d303d6212c773bfc8593fcfd186c10"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第879経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q08": {
        "id": "Q08",
        "uid": "an4.14",
        "text": "比丘たちよ、では、どのようなものが、守護による精励なのですか。比丘たちよ、ここに、比丘が、〔すでに〕生起した幸いなる禅定の形相を⸺骨となったものの表象を、蛆虫まみれのものの表象を、青黒くなったものの表象を、切断されたものの表象を、膨張したものの表象を⸺守護します。比丘たちよ、これは、守護による精励と説かれます。",
        "sourceLabel": "AN4.14〈統御の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/an4.14/jpn/kansai",
        "sourceHref": "https://suttacentral.net/an4.14/jpn/kansai",
        "original": "sa879",
        "relation": "full-parallel",
        "sourceNote": "漢訳SA879全体の平行経。保護する禅定の相の名称と列挙順は漢訳と異なるため、日本語原文のまま示します。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "an4.14",
            "paragraphIndex": 3,
            "start": 0,
            "end": 156,
            "text": "比丘たちよ、では、どのようなものが、守護による精励なのですか。比丘たちよ、ここに、比丘が、〔すでに〕生起した幸いなる禅定の形相を⸺骨となったものの表象を、蛆虫まみれのものの表象を、青黒くなったものの表象を、切断されたものの表象を、膨張したものの表象を⸺守護します。比丘たちよ、これは、守護による精励と説かれます。",
            "sha256": "a994ea2fe77ed6e5264cfa89940d23d3575573dbc92c9b3d8c1a216124eefce6"
          }
        ],
        "textSHA256": "a994ea2fe77ed6e5264cfa89940d23d3575573dbc92c9b3d8c1a216124eefce6",
        "sourceFile": {
          "uid": "an4.14",
          "path": "html_text/jpn/pli/sutta/an/an4/an4.14.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an4/an4.14.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 6221,
          "sha256": "eb2a7296a6b02e0b7442b0af5d961268789b0d6bb303ce2b8eb1812e83b44175",
          "source": "https://suttacentral.net/an4.14/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/an4.14.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "4.14. 統御の経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "dd6f697e10d303d6212c773bfc8593fcfd186c10"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第879経（大正蔵 T02n0099）｜東京大学SAT",
        "originalChineseText": "云何隨護斷？若比丘於彼彼真實三昧相善守護持，所謂青瘀相、膿相、爛相、壞相、食不盡相，修習守護，不令退沒，是名隨護斷。",
        "originalChineseLabel": "絵本が参照する漢訳原文",
        "originalChineseSHA256": "62bf7571c967c15a9ff6c9e49bdbfaaa8d5c5ac4723e4d26b12010fbdd2d78d1"
      },
      "Q10": {
        "id": "Q10",
        "uid": "an4.14",
        "text": "比丘たちよ、では、どのようなものが、修行による精励なのですか。比丘たちよ、ここに、比丘が、遠離に依拠し、離貪に依拠し、止滅に依拠し、放棄に向かわせるものである、気づきという正覚の支分（念覚支）を修めます。……法（真理）の判別という正覚の支分（択法覚支）を修めます。……精進という正覚の支分（精進覚支）を修めます。……喜悦という正覚の支分（喜覚支）を修めます。……静息という正覚の支分（軽安覚支）を修めます。……禅定という正覚の支分（定覚支）を修めます。遠離に依拠し、離貪に依拠し、止滅に依拠し、放棄に向かわせるものである、放捨という正覚の支分（捨覚支）を修めます。比丘たちよ、これは、修行による精励と説かれます。",
        "sourceLabel": "AN4.14〈統御の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/an4.14/jpn/kansai",
        "sourceHref": "https://suttacentral.net/an4.14/jpn/kansai",
        "original": "sa879",
        "relation": "full-parallel",
        "sourceNote": "漢訳SA879はこの箇所で四念処などを挙げます。平行経AN4.14は七覚支を挙げており、列挙は一致しません。以下は関西訳の七覚支の原文です。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "an4.14",
            "paragraphIndex": 2,
            "start": 0,
            "end": 306,
            "text": "比丘たちよ、では、どのようなものが、修行による精励なのですか。比丘たちよ、ここに、比丘が、遠離に依拠し、離貪に依拠し、止滅に依拠し、放棄に向かわせるものである、気づきという正覚の支分（念覚支）を修めます。……法（真理）の判別という正覚の支分（択法覚支）を修めます。……精進という正覚の支分（精進覚支）を修めます。……喜悦という正覚の支分（喜覚支）を修めます。……静息という正覚の支分（軽安覚支）を修めます。……禅定という正覚の支分（定覚支）を修めます。遠離に依拠し、離貪に依拠し、止滅に依拠し、放棄に向かわせるものである、放捨という正覚の支分（捨覚支）を修めます。比丘たちよ、これは、修行による精励と説かれます。",
            "sha256": "da38641019b5095d63c6acb98f94ec7d559bdfabc523f50bbb9dc1aa3646bea0"
          }
        ],
        "textSHA256": "da38641019b5095d63c6acb98f94ec7d559bdfabc523f50bbb9dc1aa3646bea0",
        "sourceFile": {
          "uid": "an4.14",
          "path": "html_text/jpn/pli/sutta/an/an4/an4.14.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an4/an4.14.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 6221,
          "sha256": "eb2a7296a6b02e0b7442b0af5d961268789b0d6bb303ce2b8eb1812e83b44175",
          "source": "https://suttacentral.net/an4.14/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/an4.14.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "4.14. 統御の経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "dd6f697e10d303d6212c773bfc8593fcfd186c10"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第879経（大正蔵 T02n0099）｜東京大学SAT",
        "originalChineseText": "云何修斷？若比丘修四念處等，是名修斷。",
        "originalChineseLabel": "絵本が参照する漢訳原文",
        "originalChineseSHA256": "2fd77a505e5ac9da8a4800b661ac8142225602f55a7df92f25497983eace258e"
      },
      "Q12": {
        "id": "Q12",
        "uid": "an10.53",
        "text": "比丘たちよ、その比丘によって、まさしく、それらの悪しき善ならざる法（性質）の捨棄のために、旺盛なるものとして、かつまた、欲〔の思い〕が、かつまた、努力が、かつまた、邁進が、かつまた、勤勇が、かつまた、反転なき〔精励〕が、かつまた、気づきが、かつまた、正知が、為されるべきです。比丘たちよ、それは、たとえば、また、あるいは、衣が燃えている者が、あるいは、頭が燃えている者が、まさしく、その、あるいは、衣の、あるいは、頭の、鎮火のために、旺盛なるものとして、かつまた、欲〔の思い〕を、かつまた、努力を、かつまた、邁進を、かつまた、勤勇を、かつまた、反転なき〔精励〕を、かつまた、気づきを、かつまた、正知を、為すであろうように、比丘たちよ、まさしく、このように、まさに、その人によって、まさしく、それらの悪しき善ならざる法（性質）の捨棄のために、旺盛なるものとして、かつまた、欲〔の思い〕が、かつまた、努力が、かつまた、邁進が、かつまた、勤勇が、かつまた、反転なき〔精励〕が、かつまた、気づきが、かつまた、正知が、為されるべきです。",
        "sourceLabel": "AN10.53〈止住の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/an10.53/jpn/kansai",
        "sourceHref": "https://suttacentral.net/an10.53/jpn/kansai",
        "original": "ma95",
        "relation": "full-parallel",
        "sourceNote": "漢訳『中阿含経』第95経〈住法経〉全体の平行経。自己点検後の精励と、頭や衣の火を消す譬えを抜粋しています。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "an10.53",
            "paragraphIndex": 6,
            "start": 314,
            "end": 777,
            "text": "比丘たちよ、その比丘によって、まさしく、それらの悪しき善ならざる法（性質）の捨棄のために、旺盛なるものとして、かつまた、欲〔の思い〕が、かつまた、努力が、かつまた、邁進が、かつまた、勤勇が、かつまた、反転なき〔精励〕が、かつまた、気づきが、かつまた、正知が、為されるべきです。比丘たちよ、それは、たとえば、また、あるいは、衣が燃えている者が、あるいは、頭が燃えている者が、まさしく、その、あるいは、衣の、あるいは、頭の、鎮火のために、旺盛なるものとして、かつまた、欲〔の思い〕を、かつまた、努力を、かつまた、邁進を、かつまた、勤勇を、かつまた、反転なき〔精励〕を、かつまた、気づきを、かつまた、正知を、為すであろうように、比丘たちよ、まさしく、このように、まさに、その人によって、まさしく、それらの悪しき善ならざる法（性質）の捨棄のために、旺盛なるものとして、かつまた、欲〔の思い〕が、かつまた、努力が、かつまた、邁進が、かつまた、勤勇が、かつまた、反転なき〔精励〕が、かつまた、気づきが、かつまた、正知が、為されるべきです。",
            "sha256": "2a9abc6a39a90ba28f9ef886d939e6fb6ef7db8fadfb8dc42aa491714600129a"
          }
        ],
        "textSHA256": "2a9abc6a39a90ba28f9ef886d939e6fb6ef7db8fadfb8dc42aa491714600129a",
        "sourceFile": {
          "uid": "an10.53",
          "path": "html_text/jpn/pli/sutta/an/an10/an10.53.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an10/an10.53.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 13174,
          "sha256": "a2a7b3b907ed65b062e535b4f36764c00c16bf2e4a7b337ac89d0e9349acf827",
          "source": "https://suttacentral.net/an10.53/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/an10.53.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "10.53. 止住の経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "f399749342da66bf987ffe92976398fc3eb068c0"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T01n0026",
        "originalSourceLabel": "漢訳『中阿含経』第95経（大正蔵 T01n0026）｜東京大学SAT"
      },
      "Q13": {
        "id": "Q13",
        "uid": "an6.55",
        "text": "「ソーナよ、まさしく、このように、まさに、励み過ぎの精進は、〔心の〕高揚のために等しく転起し、緩み過ぎの精進は、怠惰のために等しく転起します。ソーナよ、それゆえに、ここに、あなたは、精進と〔心の〕止寂を〔ともに〕確立しながら、そして、諸々の機能の平等なることを理解し、さらに、そこにおいて、形相を収め取りなさい」",
        "sourceLabel": "AN6.55〈ソーナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/an6.55/jpn/kansai",
        "sourceHref": "https://suttacentral.net/an6.55/jpn/kansai",
        "original": "sa254",
        "relation": "full-parallel",
        "sourceNote": "漢訳SA254全体の平行経。精進が過度でも不足でもなく、諸根の釣り合いを保つ教えを抜粋しています。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "an6.55",
            "paragraphIndex": 6,
            "start": 0,
            "end": 156,
            "text": "「ソーナよ、まさしく、このように、まさに、励み過ぎの精進は、〔心の〕高揚のために等しく転起し、緩み過ぎの精進は、怠惰のために等しく転起します。ソーナよ、それゆえに、ここに、あなたは、精進と〔心の〕止寂を〔ともに〕確立しながら、そして、諸々の機能の平等なることを理解し、さらに、そこにおいて、形相を収め取りなさい」",
            "sha256": "c1559cca3560f5c04b2df990303073c1b5550e0af98405e0696e6cca814bf2f8"
          }
        ],
        "textSHA256": "c1559cca3560f5c04b2df990303073c1b5550e0af98405e0696e6cca814bf2f8",
        "sourceFile": {
          "uid": "an6.55",
          "path": "html_text/jpn/pli/sutta/an/an6/an6.55.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an6/an6.55.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 20392,
          "sha256": "7778f184ee86b5d10b73e90f94e38131665d4372387a9543cb27b13a24f81818",
          "source": "https://suttacentral.net/an6.55/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/an6.55.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "6.55. ソーナの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "2e31e0f9e10d38393e2aa84f96226836967c470e"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第254経（大正蔵 T02n0099）｜東京大学SAT"
      }
    },
    "quotes": {
      "Q01": {
        "id": "Q01",
        "uid": "sn49.1-12",
        "text": "「比丘たちよ、それは、たとえば、また、ガンガー川が、東に向かい行くものであり、東に傾倒するものであり、東に傾斜するものであるように、比丘たちよ、まさしく、このように、まさに、比丘は、四つの正しい精励を修めながら、四つの正しい精励を多く為しながら、涅槃に向かい行く者と成り、涅槃に傾倒する者と〔成り〕、涅槃に傾斜する者と〔成ります〕。",
        "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/sn49.1-12/jpn/kansai",
        "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
        "original": "sn49.1",
        "relation": "same-pali-group",
        "sourceNote": "SN49.1を含む、公式日本語版のまとめ番号SN49.1–12から、ガンジス川の譬えを抜粋しています。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "sn49.1-12",
            "paragraphIndex": 1,
            "start": 0,
            "end": 166,
            "text": "「比丘たちよ、それは、たとえば、また、ガンガー川が、東に向かい行くものであり、東に傾倒するものであり、東に傾斜するものであるように、比丘たちよ、まさしく、このように、まさに、比丘は、四つの正しい精励を修めながら、四つの正しい精励を多く為しながら、涅槃に向かい行く者と成り、涅槃に傾倒する者と〔成り〕、涅槃に傾斜する者と〔成ります〕。",
            "sha256": "018e6df5ad92b1fec438f472af621cf43d210304459d8929c77a9eaf1a38becb"
          }
        ],
        "textSHA256": "018e6df5ad92b1fec438f472af621cf43d210304459d8929c77a9eaf1a38becb",
        "sourceFile": {
          "uid": "sn49.1-12",
          "path": "html_text/jpn/pli/sutta/sn/sn49/sn49.1-12.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn49/sn49.1-12.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 5962,
          "sha256": "6c53e22c00f93ecbc8073b65e227ba446511dca801b1f2d2b5bd0134567bf2c8",
          "source": "https://suttacentral.net/sn49.1-12/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/sn49.1-12.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "49.1–12. 東等の経の十二なるもの",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "b5cf8ad63fa724e2bd1f9bb09be83e1733ba9b73"
        },
        "originalSourceHref": "https://suttacentral.net/sn49.1",
        "originalSourceLabel": "パーリ原典 SN49.1｜SuttaCentral"
      },
      "Q02": {
        "id": "Q02",
        "uid": "sn49.23-34",
        "text": "「比丘たちよ、それは、たとえば、また、それらが何であれ、力によって為されるべき生業が為されるなら、それらの全てが、地に依拠して、地において確立して、このように、これらの力によって為されるべき生業が為されるように、比丘たちよ、まさしく、このように、まさに、比丘は、戒に依拠して、戒において確立して、四つの正しい精励を修め、四つの正しい精励を多く為します。",
        "sourceLabel": "SN49.23-34〈力によって為されるべきこと等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/sn49.23-34/jpn/kansai",
        "sourceHref": "https://suttacentral.net/sn49.23-34/jpn/kansai",
        "original": "sn49.23-24",
        "relation": "same-pali-group",
        "sourceNote": "公式日本語版ではSN49.23–34を一組に収録しています。戒を大地に譬える冒頭を抜粋しています。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "sn49.23-34",
            "paragraphIndex": 0,
            "start": 0,
            "end": 176,
            "text": "「比丘たちよ、それは、たとえば、また、それらが何であれ、力によって為されるべき生業が為されるなら、それらの全てが、地に依拠して、地において確立して、このように、これらの力によって為されるべき生業が為されるように、比丘たちよ、まさしく、このように、まさに、比丘は、戒に依拠して、戒において確立して、四つの正しい精励を修め、四つの正しい精励を多く為します。",
            "sha256": "1166a01eefa0e278c2958cf2a1e2d270f3da5ce7f6f3fd718888c170d702f392"
          }
        ],
        "textSHA256": "1166a01eefa0e278c2958cf2a1e2d270f3da5ce7f6f3fd718888c170d702f392",
        "sourceFile": {
          "uid": "sn49.23-34",
          "path": "html_text/jpn/pli/sutta/sn/sn49/sn49.23-34.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn49/sn49.23-34.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 3263,
          "sha256": "72be5c811070a5dd6e96c19e634c0ace19a42ebab3adc1dd56fd92f601d5a2ce",
          "source": "https://suttacentral.net/sn49.23-34/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/sn49.23-34.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "49.23–34. 力によって為されるべきこと等の経の十二なるもの",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "093f74eb7079f3bbea28cbf680e51e28f5b9d278"
        },
        "originalSourceHref": "https://suttacentral.net/sn49.23-34",
        "originalSourceLabel": "パーリ原典 SN49.23-24｜SuttaCentral"
      },
      "Q03": {
        "id": "Q03",
        "uid": "sn49.1-12",
        "text": "諸々の〔すでに〕生起した悪しき善ならざる法（性質）の捨棄のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
        "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/sn49.1-12/jpn/kansai",
        "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
        "original": "sa877",
        "relation": "related-formula",
        "sourceNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "sn49.1-12",
            "paragraphIndex": 0,
            "start": 175,
            "end": 242,
            "text": "諸々の〔すでに〕生起した悪しき善ならざる法（性質）の捨棄のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "sha256": "eea2ebb675db3c69defa2435ddf20101d917b4b6d061646a9eade69bf5a18d7d"
          }
        ],
        "textSHA256": "eea2ebb675db3c69defa2435ddf20101d917b4b6d061646a9eade69bf5a18d7d",
        "sourceFile": {
          "uid": "sn49.1-12",
          "path": "html_text/jpn/pli/sutta/sn/sn49/sn49.1-12.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn49/sn49.1-12.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 5962,
          "sha256": "6c53e22c00f93ecbc8073b65e227ba446511dca801b1f2d2b5bd0134567bf2c8",
          "source": "https://suttacentral.net/sn49.1-12/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/sn49.1-12.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "49.1–12. 東等の経の十二なるもの",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "b5cf8ad63fa724e2bd1f9bb09be83e1733ba9b73"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第877経（大正蔵 T02n0099）｜東京大学SAT",
        "originalChineseText": "云何為斷斷？謂比丘已起惡不善法斷，生欲、方便、精勤、心攝受，是為斷斷。",
        "originalChineseLabel": "絵本が参照する漢訳原文",
        "originalChineseSHA256": "654ffdb6a708a3c1befdde84499cf6ed42f649b4c9f16734c72140affd437ded"
      },
      "Q05": {
        "id": "Q05",
        "uid": "sn49.1-12",
        "text": "諸々の〔いまだ〕生起していない悪しき善ならざる法（性質）の生起なきために、欲〔の思い〕（意欲）を生じさせ、努力し、精進に励み、心を励起し、精励します。",
        "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/sn49.1-12/jpn/kansai",
        "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
        "original": "sa877",
        "relation": "related-formula",
        "sourceNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "sn49.1-12",
            "paragraphIndex": 0,
            "start": 100,
            "end": 175,
            "text": "諸々の〔いまだ〕生起していない悪しき善ならざる法（性質）の生起なきために、欲〔の思い〕（意欲）を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "sha256": "f3b5a92874538a9e88fd82f0065ba2b834dd8d988125a7513980428a7543633d"
          }
        ],
        "textSHA256": "f3b5a92874538a9e88fd82f0065ba2b834dd8d988125a7513980428a7543633d",
        "sourceFile": {
          "uid": "sn49.1-12",
          "path": "html_text/jpn/pli/sutta/sn/sn49/sn49.1-12.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn49/sn49.1-12.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 5962,
          "sha256": "6c53e22c00f93ecbc8073b65e227ba446511dca801b1f2d2b5bd0134567bf2c8",
          "source": "https://suttacentral.net/sn49.1-12/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/sn49.1-12.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "49.1–12. 東等の経の十二なるもの",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "b5cf8ad63fa724e2bd1f9bb09be83e1733ba9b73"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第877経（大正蔵 T02n0099）｜東京大学SAT",
        "originalChineseText": "云何律儀斷？未起惡不善法不起，生欲、方便、精勤、攝受，是名律儀斷。",
        "originalChineseLabel": "絵本が参照する漢訳原文",
        "originalChineseSHA256": "296d14c68276ce6af13e15307d58e11d7c3ed8c687be9a40c2a81e1703ec50ca"
      },
      "Q07": {
        "id": "Q07",
        "uid": "sn49.1-12",
        "text": "諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
        "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/sn49.1-12/jpn/kansai",
        "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
        "original": "sa877",
        "relation": "related-formula",
        "sourceNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "sn49.1-12",
            "paragraphIndex": 0,
            "start": 242,
            "end": 307,
            "text": "諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "sha256": "4d67bc2ebdd335adbdd0aebb459fc4a71ccb11b3d4516604dd8d926de1087a93"
          }
        ],
        "textSHA256": "4d67bc2ebdd335adbdd0aebb459fc4a71ccb11b3d4516604dd8d926de1087a93",
        "sourceFile": {
          "uid": "sn49.1-12",
          "path": "html_text/jpn/pli/sutta/sn/sn49/sn49.1-12.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn49/sn49.1-12.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 5962,
          "sha256": "6c53e22c00f93ecbc8073b65e227ba446511dca801b1f2d2b5bd0134567bf2c8",
          "source": "https://suttacentral.net/sn49.1-12/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/sn49.1-12.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "49.1–12. 東等の経の十二なるもの",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "b5cf8ad63fa724e2bd1f9bb09be83e1733ba9b73"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第877経（大正蔵 T02n0099）｜東京大学SAT",
        "originalChineseText": "云何隨護斷？未起善法令起，生欲、方便、精勤、攝受，是名隨護斷。",
        "originalChineseLabel": "絵本が参照する漢訳原文",
        "originalChineseSHA256": "ea31f43db327c9022d729f96898b766ee710fb0f4b8f9f84d4334862a5e82b08"
      },
      "Q09": {
        "id": "Q09",
        "uid": "sn49.1-12",
        "text": "諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
        "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/sn49.1-12/jpn/kansai",
        "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
        "original": "sa877",
        "relation": "related-formula",
        "sourceNote": "公式日本語版のSN49.1–12にある、四正勤の対応する定型句を引用しています。漢訳SA877全体の逐語訳ではありません。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "sn49.1-12",
            "paragraphIndex": 0,
            "start": 307,
            "end": 409,
            "text": "諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "sha256": "c842b709c032057bd65aa87a55011b63022239e77f7f1ce2a5ae75472eb1917a"
          }
        ],
        "textSHA256": "c842b709c032057bd65aa87a55011b63022239e77f7f1ce2a5ae75472eb1917a",
        "sourceFile": {
          "uid": "sn49.1-12",
          "path": "html_text/jpn/pli/sutta/sn/sn49/sn49.1-12.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn49/sn49.1-12.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 5962,
          "sha256": "6c53e22c00f93ecbc8073b65e227ba446511dca801b1f2d2b5bd0134567bf2c8",
          "source": "https://suttacentral.net/sn49.1-12/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/sn49.1-12.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "49.1–12. 東等の経の十二なるもの",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "b5cf8ad63fa724e2bd1f9bb09be83e1733ba9b73"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第877経（大正蔵 T02n0099）｜東京大学SAT",
        "originalChineseText": "云何修斷？已起善法增益修習，生欲、方便、精勤、攝受，是為修斷。",
        "originalChineseLabel": "絵本が参照する漢訳原文",
        "originalChineseSHA256": "d67c9609888a1cbe5f6d9e74b5d3e2d955180e754fbd155c67b7d8410501340b"
      },
      "Q11": {
        "id": "Q11",
        "uid": "sn49.1-12",
        "text": "諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
        "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/sn49.1-12/jpn/kansai",
        "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
        "original": "sn49.1",
        "relation": "same-pali-group",
        "sourceNote": "公式日本語版SN49.1–12の、すでに生じた善の法を保ち育てる句です。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "sn49.1-12",
            "paragraphIndex": 0,
            "start": 307,
            "end": 409,
            "text": "諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "sha256": "c842b709c032057bd65aa87a55011b63022239e77f7f1ce2a5ae75472eb1917a"
          }
        ],
        "textSHA256": "c842b709c032057bd65aa87a55011b63022239e77f7f1ce2a5ae75472eb1917a",
        "sourceFile": {
          "uid": "sn49.1-12",
          "path": "html_text/jpn/pli/sutta/sn/sn49/sn49.1-12.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn49/sn49.1-12.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 5962,
          "sha256": "6c53e22c00f93ecbc8073b65e227ba446511dca801b1f2d2b5bd0134567bf2c8",
          "source": "https://suttacentral.net/sn49.1-12/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/sn49.1-12.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "49.1–12. 東等の経の十二なるもの",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "b5cf8ad63fa724e2bd1f9bb09be83e1733ba9b73"
        },
        "originalSourceHref": "https://suttacentral.net/sn49.1",
        "originalSourceLabel": "パーリ原典 SN49.1｜SuttaCentral"
      },
      "Q04": {
        "id": "Q04",
        "uid": "sn49.1-12",
        "text": "諸々の〔いまだ〕生起していない悪しき善ならざる法（性質）の生起なきために、欲〔の思い〕（意欲）を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した悪しき善ならざる法（性質）の捨棄のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
        "sourceLabel": "SN49.1-12〈東等の経の十二なるもの〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/sn49.1-12/jpn/kansai",
        "sourceHref": "https://suttacentral.net/sn49.1-12/jpn/kansai",
        "original": "sa879",
        "relation": "related-formula",
        "sourceNote": "漢訳SA879全体の平行経はAN4.14です。この頁の「四つの努力」の定型句には、関連するSN49.1–12の原文を引用します。順序は漢訳と異なり、未生の悪、已生の悪、未生の善、已生の善の順です。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "sn49.1-12",
            "paragraphIndex": 0,
            "start": 100,
            "end": 409,
            "text": "諸々の〔いまだ〕生起していない悪しき善ならざる法（性質）の生起なきために、欲〔の思い〕（意欲）を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した悪しき善ならざる法（性質）の捨棄のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔いまだ〕生起していない善なる法（性質）の生起のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。諸々の〔すでに〕生起した善なる法（性質）の、止住のために、忘却なきために、より一層の状態のために、広大のために、修行の円満成就のために、欲〔の思い〕を生じさせ、努力し、精進に励み、心を励起し、精励します。",
            "sha256": "90d43cd6db06ed58125054f4833dfb6e5c38183dbd425d24218a4af5c869851d"
          }
        ],
        "textSHA256": "90d43cd6db06ed58125054f4833dfb6e5c38183dbd425d24218a4af5c869851d",
        "sourceFile": {
          "uid": "sn49.1-12",
          "path": "html_text/jpn/pli/sutta/sn/sn49/sn49.1-12.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn49/sn49.1-12.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 5962,
          "sha256": "6c53e22c00f93ecbc8073b65e227ba446511dca801b1f2d2b5bd0134567bf2c8",
          "source": "https://suttacentral.net/sn49.1-12/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/sn49.1-12.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "49.1–12. 東等の経の十二なるもの",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "b5cf8ad63fa724e2bd1f9bb09be83e1733ba9b73"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第879経（大正蔵 T02n0099）｜東京大学SAT",
        "originalChineseText": "云何斷斷？若比丘已起惡不善法斷，生欲、方便、精勤、攝受；未起惡不善法不起，生欲、方便、精勤、攝受；未生善法令起，生欲、方便、精勤、攝受；已生善法增益修習，生欲、方便、精勤、攝受，是名斷斷。",
        "originalChineseLabel": "絵本が参照する漢訳原文",
        "originalChineseSHA256": "e262a3d20f8e2cc8e520426e5c7f9761bf23c12291471723cd3d75fa0c76dce3"
      },
      "Q06": {
        "id": "Q06",
        "uid": "an4.14",
        "text": "比丘たちよ、では、どのようなものが、統御による精励なのですか。比丘たちよ、ここに、比丘が、眼によって、形態（色）を見て、形相を収め取る者と成らず、付随する特徴を収め取る者と〔成り〕ません。すなわち、眼の機能が統御されず、〔世に〕住んでいると、諸々の悪しき善ならざる法（性質）である強欲〔の思い〕や失意〔の思い〕が流れ込むことから、これを事因として、その〔眼〕の統御のために実践し、眼の機能を守護し、眼の機能における統御を惹起します。耳によって、音声（声）を聞いて……。鼻によって、臭気（香）を嗅いで……。舌によって、味感（味）を味わって……。身によって、感触（触・所触）と接触して……。意によって、法（法：意の対象）を識知して、形相を収め取る者と成らず、付随する特徴を収め取る者と〔成り〕ません。すなわち、意の機能が統御されず、〔世に〕住んでいると、諸々の悪しき善ならざる法（性質）である強欲〔の思い〕や失意〔の思い〕が流れ込むことから、これを事因として、その〔意〕の統御のために実践し、意の機能を守護し、意の機能における統御を惹起します。比丘たちよ、これは、統御による精励と説かれます。",
        "sourceLabel": "AN4.14〈統御の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/an4.14/jpn/kansai",
        "sourceHref": "https://suttacentral.net/an4.14/jpn/kansai",
        "original": "sa879",
        "relation": "full-parallel",
        "sourceNote": "漢訳SA879全体の平行経。六根を守る箇所を、原文にある省略記号も含めて引用しています。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "an4.14",
            "paragraphIndex": 0,
            "start": 90,
            "end": 584,
            "text": "比丘たちよ、では、どのようなものが、統御による精励なのですか。比丘たちよ、ここに、比丘が、眼によって、形態（色）を見て、形相を収め取る者と成らず、付随する特徴を収め取る者と〔成り〕ません。すなわち、眼の機能が統御されず、〔世に〕住んでいると、諸々の悪しき善ならざる法（性質）である強欲〔の思い〕や失意〔の思い〕が流れ込むことから、これを事因として、その〔眼〕の統御のために実践し、眼の機能を守護し、眼の機能における統御を惹起します。耳によって、音声（声）を聞いて……。鼻によって、臭気（香）を嗅いで……。舌によって、味感（味）を味わって……。身によって、感触（触・所触）と接触して……。意によって、法（法：意の対象）を識知して、形相を収め取る者と成らず、付随する特徴を収め取る者と〔成り〕ません。すなわち、意の機能が統御されず、〔世に〕住んでいると、諸々の悪しき善ならざる法（性質）である強欲〔の思い〕や失意〔の思い〕が流れ込むことから、これを事因として、その〔意〕の統御のために実践し、意の機能を守護し、意の機能における統御を惹起します。比丘たちよ、これは、統御による精励と説かれます。",
            "sha256": "08bbd628fba3a3f19b41b4765f661632efdb37966fcfa35d2b7173cdbf71d7d0"
          }
        ],
        "textSHA256": "08bbd628fba3a3f19b41b4765f661632efdb37966fcfa35d2b7173cdbf71d7d0",
        "sourceFile": {
          "uid": "an4.14",
          "path": "html_text/jpn/pli/sutta/an/an4/an4.14.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an4/an4.14.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 6221,
          "sha256": "eb2a7296a6b02e0b7442b0af5d961268789b0d6bb303ce2b8eb1812e83b44175",
          "source": "https://suttacentral.net/an4.14/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/an4.14.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "4.14. 統御の経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "dd6f697e10d303d6212c773bfc8593fcfd186c10"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第879経（大正蔵 T02n0099）｜東京大学SAT"
      },
      "Q08": {
        "id": "Q08",
        "uid": "an4.14",
        "text": "比丘たちよ、では、どのようなものが、守護による精励なのですか。比丘たちよ、ここに、比丘が、〔すでに〕生起した幸いなる禅定の形相を⸺骨となったものの表象を、蛆虫まみれのものの表象を、青黒くなったものの表象を、切断されたものの表象を、膨張したものの表象を⸺守護します。比丘たちよ、これは、守護による精励と説かれます。",
        "sourceLabel": "AN4.14〈統御の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/an4.14/jpn/kansai",
        "sourceHref": "https://suttacentral.net/an4.14/jpn/kansai",
        "original": "sa879",
        "relation": "full-parallel",
        "sourceNote": "漢訳SA879全体の平行経。保護する禅定の相の名称と列挙順は漢訳と異なるため、日本語原文のまま示します。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "an4.14",
            "paragraphIndex": 3,
            "start": 0,
            "end": 156,
            "text": "比丘たちよ、では、どのようなものが、守護による精励なのですか。比丘たちよ、ここに、比丘が、〔すでに〕生起した幸いなる禅定の形相を⸺骨となったものの表象を、蛆虫まみれのものの表象を、青黒くなったものの表象を、切断されたものの表象を、膨張したものの表象を⸺守護します。比丘たちよ、これは、守護による精励と説かれます。",
            "sha256": "a994ea2fe77ed6e5264cfa89940d23d3575573dbc92c9b3d8c1a216124eefce6"
          }
        ],
        "textSHA256": "a994ea2fe77ed6e5264cfa89940d23d3575573dbc92c9b3d8c1a216124eefce6",
        "sourceFile": {
          "uid": "an4.14",
          "path": "html_text/jpn/pli/sutta/an/an4/an4.14.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an4/an4.14.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 6221,
          "sha256": "eb2a7296a6b02e0b7442b0af5d961268789b0d6bb303ce2b8eb1812e83b44175",
          "source": "https://suttacentral.net/an4.14/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/an4.14.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "4.14. 統御の経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "dd6f697e10d303d6212c773bfc8593fcfd186c10"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第879経（大正蔵 T02n0099）｜東京大学SAT",
        "originalChineseText": "云何隨護斷？若比丘於彼彼真實三昧相善守護持，所謂青瘀相、膿相、爛相、壞相、食不盡相，修習守護，不令退沒，是名隨護斷。",
        "originalChineseLabel": "絵本が参照する漢訳原文",
        "originalChineseSHA256": "62bf7571c967c15a9ff6c9e49bdbfaaa8d5c5ac4723e4d26b12010fbdd2d78d1"
      },
      "Q10": {
        "id": "Q10",
        "uid": "an4.14",
        "text": "比丘たちよ、では、どのようなものが、修行による精励なのですか。比丘たちよ、ここに、比丘が、遠離に依拠し、離貪に依拠し、止滅に依拠し、放棄に向かわせるものである、気づきという正覚の支分（念覚支）を修めます。……法（真理）の判別という正覚の支分（択法覚支）を修めます。……精進という正覚の支分（精進覚支）を修めます。……喜悦という正覚の支分（喜覚支）を修めます。……静息という正覚の支分（軽安覚支）を修めます。……禅定という正覚の支分（定覚支）を修めます。遠離に依拠し、離貪に依拠し、止滅に依拠し、放棄に向かわせるものである、放捨という正覚の支分（捨覚支）を修めます。比丘たちよ、これは、修行による精励と説かれます。",
        "sourceLabel": "AN4.14〈統御の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/an4.14/jpn/kansai",
        "sourceHref": "https://suttacentral.net/an4.14/jpn/kansai",
        "original": "sa879",
        "relation": "full-parallel",
        "sourceNote": "漢訳SA879はこの箇所で四念処などを挙げます。平行経AN4.14は七覚支を挙げており、列挙は一致しません。以下は関西訳の七覚支の原文です。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "an4.14",
            "paragraphIndex": 2,
            "start": 0,
            "end": 306,
            "text": "比丘たちよ、では、どのようなものが、修行による精励なのですか。比丘たちよ、ここに、比丘が、遠離に依拠し、離貪に依拠し、止滅に依拠し、放棄に向かわせるものである、気づきという正覚の支分（念覚支）を修めます。……法（真理）の判別という正覚の支分（択法覚支）を修めます。……精進という正覚の支分（精進覚支）を修めます。……喜悦という正覚の支分（喜覚支）を修めます。……静息という正覚の支分（軽安覚支）を修めます。……禅定という正覚の支分（定覚支）を修めます。遠離に依拠し、離貪に依拠し、止滅に依拠し、放棄に向かわせるものである、放捨という正覚の支分（捨覚支）を修めます。比丘たちよ、これは、修行による精励と説かれます。",
            "sha256": "da38641019b5095d63c6acb98f94ec7d559bdfabc523f50bbb9dc1aa3646bea0"
          }
        ],
        "textSHA256": "da38641019b5095d63c6acb98f94ec7d559bdfabc523f50bbb9dc1aa3646bea0",
        "sourceFile": {
          "uid": "an4.14",
          "path": "html_text/jpn/pli/sutta/an/an4/an4.14.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an4/an4.14.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 6221,
          "sha256": "eb2a7296a6b02e0b7442b0af5d961268789b0d6bb303ce2b8eb1812e83b44175",
          "source": "https://suttacentral.net/an4.14/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/an4.14.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "4.14. 統御の経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "dd6f697e10d303d6212c773bfc8593fcfd186c10"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第879経（大正蔵 T02n0099）｜東京大学SAT",
        "originalChineseText": "云何修斷？若比丘修四念處等，是名修斷。",
        "originalChineseLabel": "絵本が参照する漢訳原文",
        "originalChineseSHA256": "2fd77a505e5ac9da8a4800b661ac8142225602f55a7df92f25497983eace258e"
      },
      "Q12": {
        "id": "Q12",
        "uid": "an10.53",
        "text": "比丘たちよ、その比丘によって、まさしく、それらの悪しき善ならざる法（性質）の捨棄のために、旺盛なるものとして、かつまた、欲〔の思い〕が、かつまた、努力が、かつまた、邁進が、かつまた、勤勇が、かつまた、反転なき〔精励〕が、かつまた、気づきが、かつまた、正知が、為されるべきです。比丘たちよ、それは、たとえば、また、あるいは、衣が燃えている者が、あるいは、頭が燃えている者が、まさしく、その、あるいは、衣の、あるいは、頭の、鎮火のために、旺盛なるものとして、かつまた、欲〔の思い〕を、かつまた、努力を、かつまた、邁進を、かつまた、勤勇を、かつまた、反転なき〔精励〕を、かつまた、気づきを、かつまた、正知を、為すであろうように、比丘たちよ、まさしく、このように、まさに、その人によって、まさしく、それらの悪しき善ならざる法（性質）の捨棄のために、旺盛なるものとして、かつまた、欲〔の思い〕が、かつまた、努力が、かつまた、邁進が、かつまた、勤勇が、かつまた、反転なき〔精励〕が、かつまた、気づきが、かつまた、正知が、為されるべきです。",
        "sourceLabel": "AN10.53〈止住の経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/an10.53/jpn/kansai",
        "sourceHref": "https://suttacentral.net/an10.53/jpn/kansai",
        "original": "ma95",
        "relation": "full-parallel",
        "sourceNote": "漢訳『中阿含経』第95経〈住法経〉全体の平行経。自己点検後の精励と、頭や衣の火を消す譬えを抜粋しています。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "an10.53",
            "paragraphIndex": 6,
            "start": 314,
            "end": 777,
            "text": "比丘たちよ、その比丘によって、まさしく、それらの悪しき善ならざる法（性質）の捨棄のために、旺盛なるものとして、かつまた、欲〔の思い〕が、かつまた、努力が、かつまた、邁進が、かつまた、勤勇が、かつまた、反転なき〔精励〕が、かつまた、気づきが、かつまた、正知が、為されるべきです。比丘たちよ、それは、たとえば、また、あるいは、衣が燃えている者が、あるいは、頭が燃えている者が、まさしく、その、あるいは、衣の、あるいは、頭の、鎮火のために、旺盛なるものとして、かつまた、欲〔の思い〕を、かつまた、努力を、かつまた、邁進を、かつまた、勤勇を、かつまた、反転なき〔精励〕を、かつまた、気づきを、かつまた、正知を、為すであろうように、比丘たちよ、まさしく、このように、まさに、その人によって、まさしく、それらの悪しき善ならざる法（性質）の捨棄のために、旺盛なるものとして、かつまた、欲〔の思い〕が、かつまた、努力が、かつまた、邁進が、かつまた、勤勇が、かつまた、反転なき〔精励〕が、かつまた、気づきが、かつまた、正知が、為されるべきです。",
            "sha256": "2a9abc6a39a90ba28f9ef886d939e6fb6ef7db8fadfb8dc42aa491714600129a"
          }
        ],
        "textSHA256": "2a9abc6a39a90ba28f9ef886d939e6fb6ef7db8fadfb8dc42aa491714600129a",
        "sourceFile": {
          "uid": "an10.53",
          "path": "html_text/jpn/pli/sutta/an/an10/an10.53.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an10/an10.53.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 13174,
          "sha256": "a2a7b3b907ed65b062e535b4f36764c00c16bf2e4a7b337ac89d0e9349acf827",
          "source": "https://suttacentral.net/an10.53/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/an10.53.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "10.53. 止住の経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "f399749342da66bf987ffe92976398fc3eb068c0"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T01n0026",
        "originalSourceLabel": "漢訳『中阿含経』第95経（大正蔵 T01n0026）｜東京大学SAT"
      },
      "Q13": {
        "id": "Q13",
        "uid": "an6.55",
        "text": "「ソーナよ、まさしく、このように、まさに、励み過ぎの精進は、〔心の〕高揚のために等しく転起し、緩み過ぎの精進は、怠惰のために等しく転起します。ソーナよ、それゆえに、ここに、あなたは、精進と〔心の〕止寂を〔ともに〕確立しながら、そして、諸々の機能の平等なることを理解し、さらに、そこにおいて、形相を収め取りなさい」",
        "sourceLabel": "AN6.55〈ソーナの経〉｜関西パーリ語実習会訳／SuttaCentral／CC BY-NC-ND 3.0",
        "source": "https://suttacentral.net/an6.55/jpn/kansai",
        "sourceHref": "https://suttacentral.net/an6.55/jpn/kansai",
        "original": "sa254",
        "relation": "full-parallel",
        "sourceNote": "漢訳SA254全体の平行経。精進が過度でも不足でもなく、諸根の釣り合いを保つ教えを抜粋しています。",
        "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "parts": [
          {
            "uid": "an6.55",
            "paragraphIndex": 6,
            "start": 0,
            "end": 156,
            "text": "「ソーナよ、まさしく、このように、まさに、励み過ぎの精進は、〔心の〕高揚のために等しく転起し、緩み過ぎの精進は、怠惰のために等しく転起します。ソーナよ、それゆえに、ここに、あなたは、精進と〔心の〕止寂を〔ともに〕確立しながら、そして、諸々の機能の平等なることを理解し、さらに、そこにおいて、形相を収め取りなさい」",
            "sha256": "c1559cca3560f5c04b2df990303073c1b5550e0af98405e0696e6cca814bf2f8"
          }
        ],
        "textSHA256": "c1559cca3560f5c04b2df990303073c1b5550e0af98405e0696e6cca814bf2f8",
        "sourceFile": {
          "uid": "an6.55",
          "path": "html_text/jpn/pli/sutta/an/an6/an6.55.html",
          "rawURL": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/an/an6/an6.55.html",
          "upstreamCommit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
          "bytes": 20392,
          "sha256": "7778f184ee86b5d10b73e90f94e38131665d4372387a9543cb27b13a24f81818",
          "source": "https://suttacentral.net/an6.55/jpn/kansai",
          "file": "/workspace/artifacts/right-effort-anapana-multilingual/canonical-ja/an6.55.html",
          "result": "pass",
          "footerVerbatimText": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023 This is licensed under a Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported License . Prepared for SuttaCentral by volunteers .",
          "copyright": "© 関西パーリ語実習会 ( Kansai Pāli Language Practice Group ), 2023",
          "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "title": "6.55. ソーナの経",
          "provider": "SuttaCentral",
          "translator": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
          "license": "CC BY-NC-ND 3.0",
          "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
          "footerVerified": true,
          "gitBlobSHA1": "2e31e0f9e10d38393e2aa84f96226836967c470e"
        },
        "originalSourceHref": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "originalTaishoId": "T02n0099",
        "originalSourceLabel": "漢訳『雑阿含経』第254経（大正蔵 T02n0099）｜東京大学SAT"
      }
    },
    "ui": {
      "docTitle": "四正勤｜SutraZen 絵本リーダー",
      "h1": "四正勤 絵本リーダー",
      "backPortrait": "‹ 四正勤ガイド",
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
    ]
  }
};
  const ART_LAYOUT = {
  "schema": 1,
  "bookId": "right-effort",
  "scenes": {
    "S01": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "artRevision": 1,
      "fullWideGuards": {
        "story-1": [
          42.02288350388928,
          41.563275434243174,
          11.798950444408133,
          40.94292803970223
        ],
        "story-2": [
          26.119950296208756,
          5.583126550868486,
          34.3708556424063,
          88.08933002481389
        ]
      }
    },
    "S02": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "artRevision": 3,
      "fullWideGuards": {
        "actual-metal-blade": [
          46.79322729604925,
          60.7940446650124,
          4.61775269368907,
          14.640198511166254
        ],
        "whole-hoe-handle": [
          35.710620831195484,
          52.605459057071954,
          13.391482811698303,
          13.771712158808938
        ],
        "left-gripping-paw": [
          35.40277065161621,
          50.86848635235732,
          2.257567983581332,
          5.831265508684858
        ],
        "right-gripping-paw": [
          41.867624422780914,
          54.46650124069479,
          1.9497178040020557,
          5.955334987593048
        ],
        "kitten-face": [
          32.17034376603387,
          22.332506203473944,
          10.005130836326316,
          23.449131513647647
        ],
        "emotion-cloud-top": [
          51.2570548999487,
          19.851116625310176,
          6.36223704463827,
          14.516129032258064
        ],
        "emotion-cloud-left": [
          48.6916367367881,
          38.58560794044665,
          4.104669061056946,
          10.545905707196027
        ],
        "emotion-cloud-right": [
          60.23601847101078,
          30.3970223325062,
          5.182144689584391,
          11.786600496277917
        ],
        "emotion-cloud-bottom": [
          64.1867624422781,
          48.26302729528536,
          5.695228322216522,
          12.655086848635236
        ]
      },
      "deliverySHA256": "d984e28cf9eb8cd38efd7603687ca8ebc79c45771c0ac8a636927ae5c4e5c065",
      "measurementStatus": "actual-current-core-contours"
    },
    "S05": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "artRevision": 2,
      "fullWideGuards": {
        "red-seed": [
          46.331452026680346,
          69.23076923076923,
          1.9497178040020557,
          5.334987593052119
        ],
        "green-seed": [
          51.308363263211895,
          68.98263027295285,
          2.0010261672652803,
          5.459057071960302
        ],
        "blue-seed": [
          56.08004104669061,
          69.10669975186104,
          2.001026167265266,
          5.210918114143922
        ],
        "yellow-seed": [
          60.64648537711646,
          68.61042183622828,
          2.154951257054904,
          5.583126550868485
        ],
        "left-planting-paw": [
          44.740892765520776,
          59.801488833746895,
          3.8994356080041044,
          9.305210918114149
        ],
        "right-planting-paw": [
          51.2570548999487,
          58.80893300248139,
          3.2837352488455522,
          8.188585607940446
        ]
      },
      "deliverySHA256": "51919cee9c1fd1c3e3e8d9ffafc6f7406fb16974568d411a3f24f657091cfe7f",
      "measurementStatus": "actual-current-core-contours"
    },
    "S04": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "artRevision": 2,
      "fullWideGuards": {
        "story-1": [
          43.97227531644367,
          39.950372208436725,
          11.02945367629456,
          50.86848635235732
        ]
      }
    },
    "S06": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "artRevision": 1,
      "fullWideGuards": {
        "story-1": [
          23.29846214645898,
          19.851116625310176,
          22.828404120702693,
          67.61786600496278
        ],
        "story-2": [
          51.00034579854764,
          61.41439205955335,
          11.285952598999085,
          30.3970223325062
        ]
      }
    },
    "S08": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "artRevision": 1,
      "fullWideGuards": {
        "story-1": [
          26.632948141617803,
          25.43424317617866,
          17.954924589316725,
          70.71960297766749
        ],
        "story-2": [
          46.383365189866204,
          1.8610421836228286,
          25.649892270452465,
          89.95037220843672
        ]
      }
    },
    "S09": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "nativeCenterPreserved": true,
      "artRevision": 1,
      "fullWideGuards": {
        "story-1": [
          25.606952450799703,
          14.888337468982629,
          28.727879342906764,
          72.58064516129032
        ],
        "story-2": [
          57.41281886616076,
          61.41439205955335,
          15.902933207680528,
          19.851116625310176
        ]
      }
    },
    "S03": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "artRevision": 30,
      "measurementStatus": "actual-current-core-contours",
      "deliverySHA256": "dad539d7861d6b58f685f51df08025079f3aff37a1ca921bd06f7734213f89be",
      "fullWideGuards": {
        "S03-critical-1": [
          24.19620837592482,
          15.508684863523573,
          6.976770697563071,
          15.136476426799009
        ],
        "S03-critical-2": [
          31.53207756527422,
          25.18610421836228,
          2.205890735258912,
          6.823821339950372
        ],
        "S03-critical-3": [
          70.26341489365745,
          15.632754342431761,
          6.155974144908591,
          13.895781637717123
        ],
        "lower-left-face": [
          28.615384615384613,
          56.575682382134,
          3.7435897435897445,
          8.808933002481389
        ],
        "hoe-left-paw": [
          28.000000000000004,
          65.136476426799,
          1.2820512820512775,
          3.101736972704714
        ],
        "hoe-right-paw": [
          31.538461538461537,
          67.3697270471464,
          1.179487179487186,
          3.225806451612897
        ],
        "whole-hoe-handle": [
          27.076923076923077,
          65.01240694789082,
          7.435897435897434,
          6.9478908188585535
        ],
        "actual-metal-blade": [
          33.48717948717949,
          70.09925558312655,
          2.0,
          6.203473945409442
        ],
        "settled-folded-hands": [
          71.28205128205128,
          74.56575682382135,
          2.666666666666657,
          2.481389578163771
        ],
        "settled-face": [
          70.35897435897436,
          62.903225806451616,
          4.051282051282044,
          7.816377171215876
        ]
      }
    },
    "S07": {
      "ready": true,
      "coordinateBasis": "native-percent",
      "artRevision": 12,
      "measurementStatus": "actual-current-core-contours",
      "deliverySHA256": "6e79d56ee523fedff69ecf6a6807bce9b92848c19e5f1d09079dacbfd46c1d17",
      "fullWideGuards": {
        "apical-leaf": [
          75.21806054386865,
          14.1439205955335,
          1.2057465366854814,
          5.2109181141439205
        ],
        "upper-right-leaf": [
          76.06464853771165,
          17.24565756823821,
          2.283222165212919,
          3.411910669975189
        ],
        "upper-left-leaf": [
          73.2683427398666,
          18.424317617866002,
          2.4114930733709627,
          3.225806451612904
        ],
        "middle-right-leaf": [
          76.14161108260646,
          21.40198511166253,
          3.001539250897906,
          3.4739454094292803
        ],
        "middle-left-leaf": [
          72.31913801949717,
          22.332506203473944,
          3.078501795792718,
          3.535980148883379
        ],
        "lower-right-leaf": [
          76.14161108260646,
          26.178660049627787,
          3.1811185223191387,
          3.8461538461538503
        ],
        "lower-left-leaf": [
          72.396100564392,
          27.667493796526056,
          2.92457670600308,
          3.9081885856079417
        ],
        "continuous-stem": [
          75.32067727039508,
          18.796526054590572,
          0.6926629040533641,
          18.36228287841191
        ],
        "watering-left-paw": [
          46.69061056952283,
          69.85111662531017,
          1.1800923550538727,
          2.233250620347391
        ],
        "watering-right-paw": [
          48.07593637762955,
          68.98263027295285,
          1.2827090815802933,
          2.233250620347391
        ],
        "whole-can-rim-spout": [
          47.614161108260646,
          69.23076923076923,
          3.027193432529508,
          5.210918114143922
        ],
        "whole-water-flow-and-landing": [
          50.02565418163161,
          70.71960297766749,
          3.1811185223191387,
          6.575682382134005
        ],
        "watering-bud-and-real-leaves": [
          52.077988712160085,
          67.61786600496278,
          3.7455105182144663,
          9.677419354838719
        ],
        "lower-six-golden-lotus-and-real-leaves": [
          72.49871729091842,
          63.52357320099256,
          6.567470497691119,
          13.399503722084376
        ],
        "lower-four-apical-left": [
          23.14007183170857,
          62.48966087675766,
          1.8471010774756245,
          3.7634408602150486
        ],
        "lower-four-apical-right": [
          25.141097998973834,
          62.406947890818856,
          1.9326150162476452,
          3.9288668320926377
        ],
        "lower-four-upper-middle-left": [
          22.4046519582692,
          65.71546732837055,
          2.206259620318111,
          3.556658395368075
        ],
        "lower-four-upper-middle-right": [
          25.568667692833934,
          65.55004135649297,
          2.411493073370959,
          3.846153846153854
        ],
        "lower-four-upper-outer-left": [
          19.685308705318967,
          66.25310173697271,
          3.044296220283904,
          4.0942928039702196
        ],
        "lower-four-upper-outer-right": [
          27.38156319480075,
          66.58395368072787,
          3.386351975371987,
          3.9702233250620367
        ],
        "lower-four-lower-outer-left": [
          19.462972464511715,
          71.05045492142266,
          2.9416794937574835,
          3.8461538461538396
        ],
        "lower-four-lower-outer-right": [
          28.30511373353857,
          71.17452440033085,
          2.9245767060030836,
          3.6393713813068587
        ],
        "lower-four-lower-near-left": [
          22.011287839917905,
          73.15963606286186,
          1.4708397468787453,
          2.6881720430107663
        ],
        "lower-four-lower-near-right": [
          26.765862835642206,
          73.03556658395367,
          1.7273815631948075,
          2.853598014888348
        ],
        "lower-four-small-left-outer": [
          22.507268684795623,
          70.30603804797353,
          0.6841115101761588,
          1.7369727047146313
        ],
        "lower-four-small-left-inner": [
          23.41371643577903,
          70.71960297766749,
          0.7354198734393727,
          1.9851116625310112
        ],
        "lower-four-small-right-inner": [
          25.893620660167606,
          70.30603804797353,
          0.8209338122113934,
          2.564102564102569
        ],
        "lower-four-small-right-outer": [
          27.039507439712672,
          70.18196856906533,
          0.8038310244569864,
          1.9023986765922274
        ],
        "lower-four-continuous-branches-stem": [
          22.900632803146912,
          65.96360628618693,
          3.1811185223191387,
          11.042183622828773
        ],
        "rain-seedling-left-leaf": [
          46.38276038994356,
          28.287841191067,
          3.1298101590559213,
          5.8312655086848615
        ],
        "rain-seedling-right-leaf": [
          49.409953822473064,
          27.419354838709676,
          3.078501795792711,
          6.327543424317621
        ],
        "rain-seedling-stem": [
          49.10210364289379,
          31.88585607940447,
          0.6670087224217625,
          5.955334987593048
        ],
        "S07-tall-teaching-plant": [
          72.31913801949717,
          14.1439205955335,
          7.003591585428424,
          23.01488833746898
        ]
      }
    }
  },
  "inscriptions": [
    {
      "id": "window-eye",
      "scene": "S04",
      "labelKey": "眼",
      "left": 15.051994906621394,
      "top": 18.610421836228287,
      "width": 7.261923136286463,
      "size": 3.3,
      "sizes": {
        "en": 2.0,
        "ja": 2.35
      },
      "safeBox": [
        11.421033338478162,
        15.632754342431761,
        18.682956474764627,
        21.712158808933
      ],
      "languages": {
        "ja": {
          "top": 19.110421836228287
        }
      }
    },
    {
      "id": "window-ear",
      "scene": "S04",
      "labelKey": "耳",
      "left": 29.855145915205338,
      "top": 18.610421836228287,
      "width": 7.261923136286463,
      "size": 3.3,
      "sizes": {
        "en": 2.0,
        "ja": 2.35
      },
      "safeBox": [
        26.224184347062106,
        15.632754342431761,
        33.48610748334857,
        21.712158808933
      ],
      "languages": {
        "ja": {
          "top": 19.110421836228287
        }
      }
    },
    {
      "id": "window-nose",
      "scene": "S04",
      "labelKey": "鼻",
      "left": 44.65829692378928,
      "top": 18.610421836228287,
      "width": 7.261923136286463,
      "size": 3.3,
      "sizes": {
        "en": 2.0,
        "ja": 2.35
      },
      "safeBox": [
        41.02733535564605,
        15.632754342431761,
        48.289258491932515,
        21.712158808933
      ],
      "languages": {
        "ja": {
          "top": 19.110421836228287
        },
        "zh-Hant": {
          "shortLandscape": {
            "top": 18.910421836228288
          }
        },
        "zh-Hans": {
          "shortLandscape": {
            "top": 18.910421836228288
          }
        }
      }
    },
    {
      "id": "window-tongue",
      "scene": "S04",
      "labelKey": "舌",
      "left": 59.39162174837047,
      "top": 18.610421836228287,
      "width": 7.261923136286463,
      "size": 3.3,
      "sizes": {
        "en": 2.0,
        "ja": 2.35
      },
      "safeBox": [
        55.76066018022724,
        15.632754342431761,
        63.0225833165137,
        21.712158808933
      ],
      "languages": {
        "ja": {
          "top": 19.110421836228287
        }
      }
    },
    {
      "id": "window-body",
      "scene": "S04",
      "labelKey": "身",
      "left": 74.12494657295167,
      "top": 18.610421836228287,
      "width": 7.261923136286463,
      "size": 3.3,
      "sizes": {
        "en": 2.0,
        "ja": 2.35
      },
      "safeBox": [
        70.49398500480844,
        15.632754342431761,
        77.7559081410949,
        21.712158808933
      ],
      "languages": {
        "ja": {
          "top": 19.110421836228287
        }
      }
    },
    {
      "id": "window-mind",
      "scene": "S04",
      "labelKey": "意",
      "left": 88.78844521353011,
      "top": 18.610421836228287,
      "width": 7.261923136286463,
      "size": 3.3,
      "sizes": {
        "en": 2.0,
        "ja": 2.35
      },
      "safeBox": [
        85.15748364538688,
        15.632754342431761,
        92.41940678167335,
        21.712158808933
      ],
      "languages": {
        "ja": {
          "top": 19.110421836228287
        },
        "zh-Hant": {
          "shortLandscape": {
            "top": 18.910421836228288
          }
        },
        "zh-Hans": {
          "shortLandscape": {
            "top": 18.910421836228288
          }
        }
      }
    },
    {
      "id": "grow-1",
      "scene": "S07",
      "labelKey": "① 存續／安住",
      "left": 15.226560366628279,
      "top": 43.11414392059553,
      "width": 24.78829532097783,
      "size": 2.35,
      "sizes": {
        "en": 1.95,
        "ja": 2.1
      },
      "safeBox": [
        2.8324127061393636,
        40.44665012406948,
        27.620708027117196,
        45.78163771712158
      ],
      "languages": {
        "ja": {
          "top": 43.51414392059553,
          "portraitNarrow": {
            "top": 43.78414392059553
          }
        }
      }
    },
    {
      "id": "grow-2",
      "scene": "S07",
      "labelKey": "② 不消失／不忘失",
      "left": 49.26682506797108,
      "top": 43.11414392059553,
      "width": 26.254645185035674,
      "size": 2.35,
      "sizes": {
        "en": 1.95,
        "ja": 2.1
      },
      "safeBox": [
        36.13950247545324,
        40.44665012406948,
        62.39414766048891,
        45.78163771712158
      ],
      "languages": {
        "ja": {
          "top": 43.51414392059553,
          "portraitNarrow": {
            "top": 43.78414392059553
          }
        }
      }
    },
    {
      "id": "grow-3",
      "scene": "S07",
      "labelKey": "③ 增加",
      "left": 83.83078614933453,
      "top": 43.11414392059553,
      "width": 25.137426240991605,
      "size": 2.35,
      "sizes": {
        "en": 1.95,
        "ja": 2.1
      },
      "safeBox": [
        71.26207302883873,
        40.44665012406948,
        96.39949926983033,
        45.78163771712158
      ],
      "languages": {
        "ja": {
          "top": 43.51414392059553,
          "portraitNarrow": {
            "top": 43.78414392059553
          }
        }
      }
    },
    {
      "id": "grow-4",
      "scene": "S07",
      "labelKey": "④ 擴大／廣大",
      "left": 14.947255630617263,
      "top": 56.63771712158809,
      "width": 25.48655716100538,
      "size": 2.35,
      "sizes": {
        "en": 1.95,
        "ja": 2.1
      },
      "safeBox": [
        2.2039770501145735,
        53.97022332506204,
        27.690534211119953,
        59.30521091811414
      ],
      "languages": {
        "ja": {
          "top": 57.03771712158809,
          "portraitNarrow": {
            "top": 57.30771712158809
          }
        }
      }
    },
    {
      "id": "grow-5",
      "scene": "S07",
      "labelKey": "⑤ 修習",
      "left": 49.19699888396833,
      "top": 56.63771712158809,
      "width": 27.930473601101784,
      "size": 2.35,
      "sizes": {
        "en": 1.95,
        "ja": 2.1
      },
      "safeBox": [
        35.231762083417436,
        53.97022332506204,
        63.16223568451922,
        59.30521091811414
      ],
      "languages": {
        "ja": {
          "top": 57.03771712158809,
          "portraitNarrow": {
            "top": 57.30771712158809
          }
        }
      }
    },
    {
      "id": "grow-6",
      "scene": "S07",
      "labelKey": "⑥ 圓滿",
      "left": 84.31956943735382,
      "top": 56.63771712158809,
      "width": 26.813254657057712,
      "size": 2.35,
      "sizes": {
        "en": 1.95,
        "ja": 2.1
      },
      "safeBox": [
        70.91294210882496,
        53.97022332506204,
        97.72619676588268,
        59.30521091811414
      ],
      "languages": {
        "ja": {
          "top": 57.03771712158809,
          "portraitNarrow": {
            "top": 57.30771712158809
          }
        }
      }
    },
    {
      "id": "effort-desire",
      "scene": "S03",
      "labelKey": "① 生欲\n點燃內心的火花",
      "left": 6.218982630272954,
      "top": 30.76923076923077,
      "width": 11.730798912462749,
      "size": 2.0,
      "sizes": {
        "en": 1.8,
        "ja": 1.9
      },
      "safeBox": [
        0.35358317404158,
        20.34739454094293,
        12.084382086504329,
        41.19106699751861
      ],
      "kind": "paper"
    },
    {
      "id": "effort-method",
      "scene": "S03",
      "labelKey": "② 方便\n尋找智慧的工具",
      "left": 59.07740392035808,
      "top": 26.98511166253102,
      "width": 14.663498640578437,
      "size": 2.0,
      "sizes": {
        "en": 1.8,
        "ja": 1.9
      },
      "safeBox": [
        51.74565460006886,
        19.230769230769234,
        66.4091532406473,
        34.73945409429281
      ],
      "kind": "paper",
      "text": {
        "ja": {
          "text": "② 方便\n智慧の道具を\n探す",
          "html": "② <ruby>方便<rt>ほうべん</rt></ruby><br><ruby>智慧<rt>ちえ</rt></ruby>の<ruby>道具<rt>どうぐ</rt></ruby>を<br>探す"
        }
      },
      "languages": {
        "ja": {
          "portraitNarrow": {
            "top": 27.435111662531018
          }
        }
      }
    },
    {
      "id": "effort-diligence",
      "scene": "S03",
      "labelKey": "③ 精勤\n滴下汗水的\n主動投入",
      "left": 6.1491564462702,
      "top": 68.42431761786601,
      "width": 13.266974960523347,
      "size": 2.0,
      "sizes": {
        "en": 1.8,
        "ja": 1.9
      },
      "safeBox": [
        -0.48433103399147354,
        60.297766749379655,
        12.782643926531874,
        76.55086848635236
      ],
      "kind": "paper",
      "text": {
        "en": "③ Make a diligent effort Put your energy into action"
      },
      "languages": {
        "en": {
          "lineHeight": 1.0,
          "shortLandscape": {
            "top": 68.724317617866
          },
          "portraitNarrow": {
            "top": 68.92431761786601
          },
          "portrait": {
            "top": 68.524317617866
          }
        },
        "ja": {
          "portraitNarrow": {
            "top": 68.57431761786601
          }
        }
      }
    },
    {
      "id": "effort-mind",
      "scene": "S03",
      "labelKey": "④ 心攝受\n收攝身心的\n全然安住",
      "left": 60.33427523240766,
      "top": 67.61786600496278,
      "width": 16.060022320633525,
      "size": 2.0,
      "sizes": {
        "en": 1.8,
        "ja": 1.8
      },
      "safeBox": [
        52.3042640720909,
        59.553349875930515,
        68.36428639272442,
        75.68238213399503
      ],
      "languages": {
        "en": {
          "lineHeight": 1.0
        }
      },
      "kind": "paper",
      "text": {
        "en": "④ Gather the mind Gather body and mind and settle completely"
      }
    },
    {
      "id": "speech-desire",
      "scene": "S03",
      "labelKey": "我一定要\n讓這裡\n變得清淨！",
      "left": 36.73302503947665,
      "top": 26.054590570719604,
      "width": 14.663498640578437,
      "size": 2.0,
      "sizes": {
        "en": 1.8,
        "ja": 1.8
      },
      "safeBox": [
        29.401275719187435,
        17.990074441687344,
        44.06477435976587,
        34.11910669975186
      ],
      "kind": "paper"
    },
    {
      "id": "speech-method",
      "scene": "S03",
      "labelKey": "啊！\n原來可以\n這樣做！",
      "left": 58.65844681634156,
      "top": 45.78163771712159,
      "width": 10.33427523240766,
      "size": 2.0,
      "sizes": {
        "en": 1.8,
        "ja": 2.0
      },
      "safeBox": [
        53.49130920013773,
        38.83374689826303,
        63.825584432545384,
        52.72952853598015
      ],
      "languages": {
        "en": {
          "lineHeight": 1.0
        }
      },
      "kind": "paper"
    },
    {
      "id": "book-method",
      "scene": "S03",
      "labelKey": "方便實修",
      "left": 83.16743740130838,
      "top": 31.699751861042184,
      "width": 23.740902560936515,
      "size": 1.8,
      "sizes": {
        "en": 1.6,
        "ja": 1.6
      },
      "safeBox": [
        71.29698612084012,
        29.528535980148884,
        95.03788868177664,
        33.87096774193549
      ],
      "languages": {
        "en": {
          "lineHeight": 1.0,
          "portrait": {
            "top": 31.299751861042186
          }
        },
        "ja": {
          "left": 83.34200286131527,
          "top": 31.88585607940447,
          "width": 9.426534840371852,
          "safeBox": [
            78.62873544112934,
            29.528535980148884,
            88.0552702815012,
            34.24317617866005
          ]
        },
        "zh-Hant": {
          "portraitNarrow": {
            "top": 31.949751861042184
          }
        },
        "zh-Hans": {
          "portraitNarrow": {
            "top": 31.949751861042184
          }
        }
      },
      "kind": "paper"
    },
    {
      "id": "book-mindfulness",
      "scene": "S03",
      "labelKey": "四念處",
      "left": 76.5339499210467,
      "top": 39.019851116625304,
      "width": 12.848017856506821,
      "size": 1.8,
      "sizes": {
        "en": 1.5,
        "ja": 1.8
      },
      "safeBox": [
        70.10994099279328,
        36.2,
        82.9579588493001,
        42.0
      ],
      "languages": {
        "en": {
          "lineHeight": 0.9,
          "top": 39.0698511166253,
          "portraitNarrow": {
            "top": 39.519851116625304
          }
        },
        "ja": {
          "top": 39.1698511166253,
          "portraitNarrow": {
            "top": 39.28421000041195,
            "left": 79.20570564623753
          }
        }
      },
      "kind": "paper",
      "text": {
        "en": "Four Mindfulness\nMeditations"
      }
    },
    {
      "id": "book-impurity",
      "scene": "S03",
      "labelKey": "不淨觀",
      "left": 76.11499281703017,
      "top": 48.511166253101734,
      "width": 13.266974960523347,
      "size": 1.8,
      "sizes": {
        "en": 1.5,
        "ja": 1.8
      },
      "safeBox": [
        69.69098388877676,
        45.90570719602978,
        82.8183064812946,
        51.42679900744417
      ],
      "languages": {
        "en": {
          "lineHeight": 0.9,
          "top": 48.78116625310174,
          "portraitNarrow": {
            "top": 49.03116625310174
          }
        },
        "ja": {
          "top": 48.761166253101734
        }
      },
      "kind": "paper"
    },
    {
      "id": "book-breath",
      "scene": "S03",
      "labelKey": "觀息觀",
      "left": 92.4892329656761,
      "top": 39.019851116625304,
      "width": 13.057496408515085,
      "size": 1.8,
      "sizes": {
        "en": 1.5,
        "ja": 1.8
      },
      "safeBox": [
        85.96048476141856,
        36.2,
        99.01798116993365,
        42.0
      ],
      "languages": {
        "en": {
          "lineHeight": 0.9,
          "top": 38.8198511166253,
          "left": 91.8142329656761,
          "portraitNarrow": {
            "top": 39.3198511166253
          }
        },
        "ja": {
          "top": 38.869851116625306,
          "left": 91.53923296567609,
          "portraitNarrow": {
            "top": 38.53207294636745,
            "left": 91.15755357636311,
            "safeBox": [
              86.5,
              35.56,
              97.0,
              41.5
            ]
          }
        }
      },
      "kind": "paper"
    },
    {
      "id": "book-path",
      "scene": "S03",
      "labelKey": "八正道",
      "left": 92.59397224168023,
      "top": 48.511166253101734,
      "width": 13.266974960523347,
      "size": 1.8,
      "sizes": {
        "en": 1.5,
        "ja": 1.8
      },
      "safeBox": [
        85.96048476141856,
        45.78163771712159,
        99.78606919396394,
        51.42679900744417
      ],
      "languages": {
        "en": {
          "lineHeight": 0.9,
          "top": 48.78116625310174
        },
        "ja": {
          "top": 48.761166253101734
        }
      },
      "kind": "paper",
      "text": {
        "en": "The Noble\nEightfold Path"
      }
    }
  ],
  "teaching": [
    {
      "scene": "S02",
      "overlayId": "S02-0",
      "x": 65,
      "y": 15,
      "width": 30,
      "languages": {
        "en": {
          "x": 62,
          "width": 36,
          "fontSizeCqw": 2.7
        },
        "ja": {
          "x": 62,
          "width": 36,
          "fontSizeCqw": 3.2
        }
      }
    },
    {
      "scene": "S05",
      "overlayId": "S05-0",
      "x": 62,
      "y": 21,
      "width": 35,
      "languages": {
        "en": {
          "fontSizeCqw": 2.7
        },
        "ja": {
          "fontSizeCqw": 3.2
        }
      }
    },
    {
      "scene": "S10",
      "overlayId": "S10-0",
      "x": 24,
      "y": 29,
      "width": 56,
      "languages": {
        "en": {
          "fontSizeCqw": 2.7,
          "x": 17.5,
          "width": 65
        },
        "ja": {
          "fontSizeCqw": 3.2,
          "x": 17.5,
          "width": 65
        }
      }
    },
    {
      "scene": "S04",
      "overlayId": "S04-0",
      "x": 3.5,
      "y": 65,
      "width": 37,
      "languages": {
        "en": {
          "fontSizeCqw": 2.7
        },
        "ja": {
          "fontSizeCqw": 3.2
        }
      }
    },
    {
      "scene": "S06",
      "overlayId": "S06-0",
      "x": 54.5,
      "y": 24,
      "width": 37,
      "languages": {
        "en": {
          "fontSizeCqw": 2.7
        },
        "ja": {
          "fontSizeCqw": 3.2
        }
      }
    }
  ],
  "panelPolygons": {
    "S03": {
      "coordinateBasis": "wide-percent",
      "panels": {
        "tl": [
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
            55.4
          ],
          [
            0,
            55.4
          ]
        ],
        "tr": [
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
            55.4
          ],
          [
            50,
            55.4
          ]
        ],
        "bl": [
          [
            0,
            55.4
          ],
          [
            50,
            55.4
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
        "br": [
          [
            50,
            55.4
          ],
          [
            100,
            55.4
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
    "S07": {
      "coordinateBasis": "wide-percent",
      "panels": {
        "tl": [
          [
            0,
            0
          ],
          [
            36.17239610056439,
            0
          ],
          [
            36.17239610056439,
            49.37965260545906
          ],
          [
            0,
            49.37965260545906
          ]
        ],
        "tm": [
          [
            36.17239610056439,
            0
          ],
          [
            62.596203181118526,
            0
          ],
          [
            62.596203181118526,
            49.37965260545906
          ],
          [
            36.17239610056439,
            49.37965260545906
          ]
        ],
        "tr": [
          [
            62.596203181118526,
            0
          ],
          [
            100,
            0
          ],
          [
            100,
            49.37965260545906
          ],
          [
            62.596203181118526,
            49.37965260545906
          ]
        ],
        "bl": [
          [
            0,
            49.37965260545906
          ],
          [
            36.17239610056439,
            49.37965260545906
          ],
          [
            36.17239610056439,
            100
          ],
          [
            0,
            100
          ]
        ],
        "bm": [
          [
            36.17239610056439,
            49.37965260545906
          ],
          [
            62.596203181118526,
            49.37965260545906
          ],
          [
            62.596203181118526,
            100
          ],
          [
            36.17239610056439,
            100
          ]
        ],
        "br": [
          [
            62.596203181118526,
            49.37965260545906
          ],
          [
            100,
            49.37965260545906
          ],
          [
            100,
            100
          ],
          [
            62.596203181118526,
            100
          ]
        ]
      }
    }
  }
};
  const ART = [
  {
    "image": "../../docs/right-effort/assets/6FEE22D5-C7AA-476E-810C-DDE063530A82.png",
    "key": "S01",
    "ratio": 1.7768331562167907,
    "wide": "images/wide/S01-wide.webp?v=right-effort-wide-20261208-1-4c1af02aad98"
  },
  {
    "image": "../../docs/right-effort/assets/AA4E59DD-52E0-47FC-9AEF-5A0CBB85A8FE.png",
    "key": "S02",
    "ratio": 1.7768331562167907,
    "wide": "images/wide/S02-wide.webp?v=right-effort-wide-20261208-1-d984e28cf9eb"
  },
  {
    "image": "../../docs/right-effort/assets/0507CC6D-38A3-4516-90D4-B85D90098B32.png",
    "key": "S03",
    "ratio": 1.7768331562167907,
    "wide": "images/wide/S03-upper-left-pose-v2.webp?v=reader-corrections-20261212-1"
  },
  {
    "image": "../../docs/right-effort/assets/513C06B8-9B79-42CD-B9AB-AA14483E665E.png",
    "key": "S04",
    "ratio": 1.7768331562167907,
    "wide": "images/wide/S04-wide.webp?v=right-effort-wide-20261208-1-84c93d93d850"
  },
  {
    "image": "../../docs/right-effort/assets/A747D953-3295-4245-87FE-6FDB70136E39.png",
    "key": "S05",
    "ratio": 1.7768331562167907,
    "wide": "images/wide/S05-wide.webp?v=right-effort-wide-20261208-1-51919cee9c1f"
  },
  {
    "image": "../../docs/right-effort/assets/ABB524ED-47E1-4E5F-9F67-C308209E0B8B.png",
    "key": "S06",
    "ratio": 1.7768331562167907,
    "wide": "images/wide/S06-wide.webp?v=right-effort-wide-20261208-1-74779dbec948"
  },
  {
    "image": "../../docs/right-effort/assets/ChatGPT Image 2026年7月12日 下午06_07_37.png",
    "key": "S07",
    "ratio": 1.7768331562167907,
    "wide": "images/wide/S07-wide.webp?v=right-effort-wide-20261208-1-6e79d56ee523"
  },
  {
    "image": "../../docs/right-effort/assets/E7010D9C-D875-4097-AC79-826166BD098A.png",
    "key": "S08",
    "ratio": 1.7768331562167907,
    "wide": "images/wide/S08-wide.webp?v=right-effort-wide-20261208-1-6b43c60c6c2b"
  },
  {
    "image": "../../docs/right-effort/assets/7BE74676-33B3-4D55-9E80-FABA537C37E9.png",
    "key": "S09",
    "ratio": 1.7768331562167907,
    "wide": "images/wide/S09-wide.webp?v=right-effort-wide-20261208-1-c93377571e6b"
  }
];
  const ARTWORK_DESCRIPTIONS = {
  "S01": "精進之帆",
  "S02": "依戒為地・已生惡令滅",
  "S03": "生欲・方便・精勤・心攝受",
  "S04": "未生惡令不起・善護六根",
  "S05": "未生善令起・播種與隨護",
  "S06": "已生善令增長・澆花",
  "S07": "善法成長六階段",
  "S08": "自知之明・照鏡",
  "S09": "調琴・中道精進",
  "S10": "四正勤總結",
  "S11": "片尾閱讀說明"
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
