// Six Senses: all four editions preserve the original 16 scenes / 115 pages.
// Narrative translations are distinct from the verbatim canonical excerpts.
// English: Bhikkhu Sujato / SuttaCentral, CC0. Japanese: 関西パーリ語実習会 /
// SuttaCentral, CC BY-NC-ND 3.0. Sources and parallel distinctions: sources.json.
// Author-approved complete redraws keep the story in the original center frame.
// Original embedded sources remain untouched. See artwork-provenance.json.
window.SIX_SENSES_I18N = (() => {
  const SUPPORTED = Object.freeze(['zh-Hant', 'zh-Hans', 'en', 'ja']);
  const WIDE_SCALE = 2612 / 1620;
  const ART_RATIOS = {
  "six": 1.5,
  "eye": 1.490538573508006,
  "ear": 1.490538573508006,
  "nose": 1.490538573508006,
  "tongue": 1.4906303236797274,
  "body": 1.490538573508006,
  "mind": 1.490538573508006,
  "happy": 1.7777777777777777,
  "collage": 1.7777777777777777,
  "fish_bind": 1.5,
  "fish_free": 1.5,
  "tree": 1.5,
  "station": 1.5
};
  const UI = {
  "zh-Hant": {
    "docTitle": "六處篇｜SutraZen 翻頁繪本",
    "h1": "六處篇翻頁繪本",
    "backPortrait": "‹ 六處篇導讀",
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
    "summaryAria": "星空總結",
    "heartAria": "心經直書，從右往左讀，可橫向捲動",
    "scenePrefix": "{n} 幕 · {title}",
    "pagePos": "{i} / {n} 頁",
    "overlayAria": "圖中標註",
    "navigationAria": "繪本翻頁",
    "selectAria": "選擇分鏡"
  },
  "zh-Hans": {
    "docTitle": "六处篇｜SutraZen 翻页绘本",
    "h1": "六处篇翻页绘本",
    "backPortrait": "‹ 六处篇导读",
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
    "summaryAria": "星空总结",
    "heartAria": "心经直书，从右往左读，可横向滚动",
    "scenePrefix": "{n} 幕 · {title}",
    "pagePos": "{i} / {n} 页",
    "overlayAria": "图中标注",
    "navigationAria": "绘本翻页",
    "selectAria": "选择分镜"
  },
  "en": {
    "docTitle": "The Six Sense Fields | SutraZen Picture Book",
    "h1": "The Six Sense Fields Picture Book",
    "backPortrait": "‹ Six Sense Fields Guide",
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
    "summaryAria": "Starry Sky Summary",
    "heartAria": "The Heart Sutra, horizontal English reading",
    "scenePrefix": "Scene {n} · {title}",
    "pagePos": "{i} / {n} pages",
    "overlayAria": "Labels in the illustration",
    "navigationAria": "Picture book pages",
    "selectAria": "Choose a scene"
  },
  "ja": {
    "docTitle": "六処篇｜SutraZen 絵本リーダー",
    "h1": "六処篇 絵本リーダー",
    "backPortrait": "‹ 六処篇ガイド",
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
    "summaryAria": "星空のまとめ",
    "heartAria": "般若心経の縦書き、右から左へ横スクロールして読めます",
    "scenePrefix": "第{n}幕 · {title}",
    "pagePos": "{i} / {n} 頁",
    "overlayAria": "絵の中のことば",
    "navigationAria": "絵本のページ送り",
    "selectAria": "場面を選ぶ"
  }
};
  const SCENES_I18N = {
  "zh-Hans": [
    {
      "title": "片头・我是谁？",
      "pages": [
        {
          "caption": "你是否也曾问过自己：\n「我是谁？」\n「为什么有时快乐、有时痛苦？」\n「为什么我的心总是那么复杂、难以掌握？」\n在这个世界上，我们经历无数情绪、变化与烦恼。\n忧伤、焦虑、失望等情绪，让我们想逃离。\n佛陀早就看见这一切，\n他教导我们，痛苦其实来自于对「我」的误解。\n这本小小的绘本，\n将用日常生活的故事、佛陀的经文，\n带你慢慢看清，\n这个「我」，是怎么组成的；\n又该如何放下，走向真正的自由。",
          "verse": "",
          "source": ""
        }
      ]
    },
    {
      "title": "六根、六境与六识",
      "alt": "六根、六境与六识",
      "pages": [
        {
          "caption": "我们的身心，就像一座房子，外面有六扇门，通往这个世界。",
          "verse": "《杂阿含经》第 892 经\n有内六入处。云何为六？谓眼内入处，耳、鼻、舌、身、意内入处。",
          "source": "../#sa892"
        },
        {
          "caption": "这六扇门，就是「六根」，也叫内六入处：",
          "verse": "《杂阿含经》第 892 经\n有内六入处。云何为六？谓眼内入处，耳、鼻、舌、身、意内入处。",
          "source": "../#sa892"
        },
        {
          "caption": "眼睛、耳朵、鼻子、舌头、身体，还有心理活动的「意」。",
          "verse": "《杂阿含经》第 892 经\n有内六入处。云何为六？谓眼内入处，耳、鼻、舌、身、意内入处。",
          "source": "../#sa892"
        },
        {
          "caption": "每一根门外，都对应一种外境，也就是「六尘」，也叫外六入处：",
          "verse": "《杂阿含经》第 198 经\n如是外入处，色、声、香、味、触、法。",
          "source": "../#sa198"
        },
        {
          "caption": "眼对应「色」，眼睛所见的形色景象。",
          "verse": "《杂阿含经》第 198 经\n如是外入处，色、声、香、味、触、法。",
          "source": "../#sa198"
        },
        {
          "caption": "耳对应「声」，各种声音。",
          "verse": "《杂阿含经》第 198 经\n如是外入处，色、声、香、味、触、法。",
          "source": "../#sa198"
        },
        {
          "caption": "鼻对应「香」，气味的香臭浓淡。",
          "verse": "《杂阿含经》第 198 经\n如是外入处，色、声、香、味、触、法。",
          "source": "../#sa198"
        },
        {
          "caption": "舌对应「味」，酸甜苦辣咸。",
          "verse": "《杂阿含经》第 198 经\n如是外入处，色、声、香、味、触、法。",
          "source": "../#sa198"
        },
        {
          "caption": "身对应「触」，冷热、软硬、轻重的感觉。",
          "verse": "《杂阿含经》第 198 经\n如是外入处，色、声、香、味、触、法。",
          "source": "../#sa198"
        },
        {
          "caption": "不属于前面十一种（眼耳鼻舌身意色声香味触）范围的都叫「法」。",
          "verse": "《杂阿含经》第 322 经\n法外入处者，十一入所不摄，不可见，无对，是名法外入处。",
          "source": "../#sa322"
        },
        {
          "caption": "例如记忆、念头、想象、梦境，或心里的感觉，都是「法」。",
          "verse": "《杂阿含经》第 322 经\n法外入处者，十一入所不摄，不可见，无对，是名法外入处。",
          "source": "../#sa322"
        },
        {
          "caption": "当六根接触到六尘，就会产生一种「识」，",
          "verse": "《杂阿含经》第 273 经\n譬如两手和合相对作声。如是缘眼、色，生眼识，三事和合触。",
          "source": "../#sa273"
        },
        {
          "caption": "像是脑海里的感知开关被打开了。",
          "verse": "《杂阿含经》第 273 经\n譬如两手和合相对作声。如是缘眼、色，生眼识，三事和合触。",
          "source": "../#sa273"
        },
        {
          "caption": "比如当眼睛接触色相，就生起「眼识」。",
          "verse": "《杂阿含经》第 273 经\n譬如两手和合相对作声。如是缘眼、色，生眼识，三事和合触。",
          "source": "../#sa273"
        },
        {
          "caption": "当耳朵接触声音，就生起「耳识」。",
          "verse": "《杂阿含经》第 273 经\n譬如两手和合相对作声。如是缘眼、色，生眼识，三事和合触。",
          "source": "../#sa273"
        },
        {
          "caption": "其余也是这样：鼻识、舌识、身识、意识。",
          "verse": "《杂阿含经》第 273 经\n譬如两手和合相对作声。如是缘眼、色，生眼识，三事和合触。",
          "source": "../#sa273"
        },
        {
          "caption": "这六种识，负责帮我们辨别：「我看到了什么？」",
          "verse": "《杂阿含经》第 273 经\n譬如两手和合相对作声。如是缘眼、色，生眼识，三事和合触。",
          "source": "../#sa273"
        },
        {
          "caption": "「我听见了什么？」「我心里生起了什么念头？」",
          "verse": "《杂阿含经》第 273 经\n譬如两手和合相对作声。如是缘眼、色，生眼识，三事和合触。",
          "source": "../#sa273"
        },
        {
          "caption": "佛陀说，把六根、六尘、六识合起来，就是「十八界」。",
          "verse": "《杂阿含经》第 455 经\n云何种种界？谓十八界，眼界，乃至法界。",
          "source": "../#sa455"
        }
      ]
    },
    {
      "title": "眼处・看手机",
      "alt": "眼处・看手机",
      "pages": [
        {
          "caption": "小猫的眼睛看见了手机屏幕的动画，画面好漂亮、好精彩。",
          "verse": "《杂阿含经》第 273 经\n譬如两手和合相对作声。如是缘眼、色，生眼识，三事和合触，触俱生受、想、思。",
          "source": "../#sa273"
        },
        {
          "caption": "当眼根遇到外境的形色，以此为缘，生起眼识。",
          "verse": "《杂阿含经》第 273 经\n譬如两手和合相对作声。如是缘眼、色，生眼识，三事和合触，触俱生受、想、思。",
          "source": "../#sa273"
        },
        {
          "caption": "眼、色、识合在一起，就像两手一拍出声，也就是「触」。",
          "verse": "《杂阿含经》第 273 经\n譬如两手和合相对作声。如是缘眼、色，生眼识，三事和合触，触俱生受、想、思。",
          "source": "../#sa273"
        },
        {
          "caption": "小猫觉得好开心，身体也放松了。这就是从接触生起的快乐「感受」。",
          "verse": "《杂阿含经》第 41 经\n云何受如实知？有六受身，眼触生受，耳、鼻、舌、身、意触生受，是名受，如是受如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "小猫认出来了：是我最喜欢的卡通英雄！",
          "verse": "《杂阿含经》第 41 经\n云何想如实知？谓六想身。云何为六？谓眼触生想，耳、鼻、舌、身、意触生想，是名想，如是想如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "这就是「想」的取相。",
          "verse": "《杂阿含经》第 41 经\n云何想如实知？谓六想身。云何为六？谓眼触生想，耳、鼻、舌、身、意触生想，是名想，如是想如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "小猫忍不住想再看下一集，手指不停点屏幕，心也开始黏住了。",
          "verse": "《杂阿含经》第 41 经\n云何行如实知？谓六思身，眼触生思，耳、鼻、舌、身、意触生思，是名为行，如是行如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "这就是「行」，也就是内心的推动与造作。",
          "verse": "《杂阿含经》第 41 经\n云何行如实知？谓六思身，眼触生思，耳、鼻、舌、身、意触生思，是名为行，如是行如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "但如果不能一直看下去，心就会开始烦躁，产生了「过患」。",
          "verse": "《杂阿含经》第 41 经\n云何色患如实知？若色无常、苦、变易法，是名色患，如是色患如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "因为五受阴的色、受、想、行、识，都是无常、苦、变易。",
          "verse": "《杂阿含经》第 41 经\n云何色患如实知？若色无常、苦、变易法，是名色患，如是色患如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "当我们执着就产生忧恼。",
          "verse": "《杂阿含经》第 41 经\n云何色患如实知？若色无常、苦、变易法，是名色患，如是色患如实知。",
          "source": "../#sa41"
        }
      ]
    },
    {
      "title": "耳处・老师的称赞",
      "alt": "耳处・老师的称赞",
      "pages": [
        {
          "caption": "小猫在课堂上勇敢举手回答问题，老师微笑着说：「你今天表现得真好！」",
          "verse": "《杂阿含经》第 273 经・依经意展开\n缘耳、声，生耳识，三事和合触，触俱生受、想、思。",
          "source": "../#sa273"
        },
        {
          "caption": "这一声赞美，让他眼睛发亮，心里暖洋洋的。",
          "verse": "《杂阿含经》第 273 经・依经意展开\n缘耳、声，生耳识，三事和合触，触俱生受、想、思。",
          "source": "../#sa273"
        },
        {
          "caption": "当耳根遇到外境的声音，以此为缘，生起耳识。",
          "verse": "《杂阿含经》第 273 经・依经意展开\n缘耳、声，生耳识，三事和合触，触俱生受、想、思。",
          "source": "../#sa273"
        },
        {
          "caption": "耳、声、识合在一起，就像两手一拍出声，也就是「触」。",
          "verse": "《杂阿含经》第 273 经・依经意展开\n缘耳、声，生耳识，三事和合触，触俱生受、想、思。",
          "source": "../#sa273"
        },
        {
          "caption": "小猫听到老师的称赞，觉得好开心。",
          "verse": "《杂阿含经》第 41 经\n云何受如实知？有六受身，眼触生受，耳、鼻、舌、身、意触生受，是名受，如是受如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "这就是从接触生起的快乐「感受」。",
          "verse": "《杂阿含经》第 41 经\n云何受如实知？有六受身，眼触生受，耳、鼻、舌、身、意触生受，是名受，如是受如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "小猫心里想着：「老师一定很喜欢我！」",
          "verse": "《杂阿含经》第 41 经\n云何想如实知？谓六想身。云何为六？谓眼触生想，耳、鼻、舌、身、意触生想，是名想，如是想如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "这就是「想」的取相。",
          "verse": "《杂阿含经》第 41 经\n云何想如实知？谓六想身。云何为六？谓眼触生想，耳、鼻、舌、身、意触生想，是名想，如是想如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "小猫开始期待老师每次都要赞美自己。",
          "verse": "《杂阿含经》第 41 经\n云何行如实知？谓六思身，眼触生思，耳、鼻、舌、身、意触生思，是名为行，如是行如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "这就是「行」，也就是内心的推动与造作。",
          "verse": "《杂阿含经》第 41 经\n云何行如实知？谓六思身，眼触生思，耳、鼻、舌、身、意触生思，是名为行，如是行如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "第二天因为分心被老师责备，小猫心里一沉，",
          "verse": "《杂阿含经》第 41 经\n云何色患如实知？若色无常、苦、变易法，是名色患，如是色患如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "「老师是不是不喜欢我了？」，产生了「过患」。",
          "verse": "《杂阿含经》第 41 经\n云何色患如实知？若色无常、苦、变易法，是名色患，如是色患如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "因为五受阴的色、受、想、行、识，都是无常、苦、变易。",
          "verse": "《杂阿含经》第 41 经\n云何色患如实知？若色无常、苦、变易法，是名色患，如是色患如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "当我们执着就产生忧恼。",
          "verse": "《杂阿含经》第 41 经\n云何色患如实知？若色无常、苦、变易法，是名色患，如是色患如实知。",
          "source": "../#sa41"
        }
      ]
    },
    {
      "title": "鼻处・花香",
      "alt": "鼻处・花香",
      "pages": [
        {
          "caption": "小猫走进花园，闻到花香。",
          "verse": "《杂阿含经》第 273 经・依经意展开\n缘鼻、香，生鼻识，三事和合触，触俱生受、想、思。",
          "source": "../#sa273"
        },
        {
          "caption": "当鼻根遇到外境的香，以此为缘，生起鼻识。",
          "verse": "《杂阿含经》第 273 经・依经意展开\n缘鼻、香，生鼻识，三事和合触，触俱生受、想、思。",
          "source": "../#sa273"
        },
        {
          "caption": "鼻、香、识合在一起，就像两手一拍出声，也就是「触」。",
          "verse": "《杂阿含经》第 273 经・依经意展开\n缘鼻、香，生鼻识，三事和合触，触俱生受、想、思。",
          "source": "../#sa273"
        },
        {
          "caption": "花香让他觉得好舒服，这是从接触生起的快乐「感受」。",
          "verse": "《杂阿含经》第 41 经\n云何受如实知？有六受身，眼触生受，耳、鼻、舌、身、意触生受，是名受，如是受如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "小猫想着：「这是我最喜欢的味道！」这就是「想」的取相。",
          "verse": "《杂阿含经》第 41 经\n云何想如实知？谓六想身。云何为六？谓眼触生想，耳、鼻、舌、身、意触生想，是名想，如是想如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "小猫期待着第二天能再到花园闻花的香气，",
          "verse": "《杂阿含经》第 41 经\n云何行如实知？谓六思身，眼触生思，耳、鼻、舌、身、意触生思，是名为行，如是行如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "这就是「行」，也就是内心的推动与造作。",
          "verse": "《杂阿含经》第 41 经\n云何行如实知？谓六思身，眼触生思，耳、鼻、舌、身、意触生思，是名为行，如是行如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "第二天再来，花已枯萎，香气不见了。",
          "verse": "《杂阿含经》第 41 经\n云何色患如实知？若色无常、苦、变易法，是名色患，如是色患如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "他内心难过，产生了「过患」。",
          "verse": "《杂阿含经》第 41 经\n云何色患如实知？若色无常、苦、变易法，是名色患，如是色患如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "因为五受阴的色、受、想、行、识，都是无常、苦、变易。",
          "verse": "《杂阿含经》第 41 经\n云何色患如实知？若色无常、苦、变易法，是名色患，如是色患如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "当我们执着就产生忧恼。",
          "verse": "《杂阿含经》第 41 经\n云何色患如实知？若色无常、苦、变易法，是名色患，如是色患如实知。",
          "source": "../#sa41"
        }
      ]
    },
    {
      "title": "舌处・草莓蛋糕",
      "alt": "舌处・草莓蛋糕",
      "pages": [
        {
          "caption": "小猫走进厨房，看到桌上的草莓蛋糕，开心地舔了一口。",
          "verse": "《杂阿含经》第 273 经・依经意展开\n缘舌、味，生舌识，三事和合触，触俱生受、想、思。",
          "source": "../#sa273"
        },
        {
          "caption": "当舌根遇到外境的味，以此为缘，生起舌识。",
          "verse": "《杂阿含经》第 273 经・依经意展开\n缘舌、味，生舌识，三事和合触，触俱生受、想、思。",
          "source": "../#sa273"
        },
        {
          "caption": "舌、味、识合在一起，就像两手一拍出声，也就是「触」。",
          "verse": "《杂阿含经》第 273 经・依经意展开\n缘舌、味，生舌识，三事和合触，触俱生受、想、思。",
          "source": "../#sa273"
        },
        {
          "caption": "味道甜美，小猫舒服地眯起眼睛，这是从接触生起的快乐「感受」。",
          "verse": "《杂阿含经》第 41 经\n云何受如实知？有六受身，眼触生受，耳、鼻、舌、身、意触生受，是名受，如是受如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "小猫心里浮现出草莓闪亮的形象：「这是我最喜欢的草莓口味！」这就是「想」的取相。",
          "verse": "《杂阿含经》第 41 经\n云何想如实知？谓六想身。云何为六？谓眼触生想，耳、鼻、舌、身、意触生想，是名想，如是想如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "小猫盼望着第二天能再尝一口草莓蛋糕，",
          "verse": "《杂阿含经》第 41 经\n云何行如实知？谓六思身，眼触生思，耳、鼻、舌、身、意触生思，是名为行，如是行如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "这就是「行」，也就是内心的推动与造作。",
          "verse": "《杂阿含经》第 41 经\n云何行如实知？谓六思身，眼触生思，耳、鼻、舌、身、意触生思，是名为行，如是行如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "第二天，蛋糕不见了，只剩下空盘。",
          "verse": "《杂阿含经》第 41 经\n云何色患如实知？若色无常、苦、变易法，是名色患，如是色患如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "小猫怒火中烧，毛都炸起来了：「为什么没人留一块给我？」，产生了「过患」。",
          "verse": "《杂阿含经》第 41 经\n云何色患如实知？若色无常、苦、变易法，是名色患，如是色患如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "因为五受阴的色、受、想、行、识，都是无常、苦、变易。",
          "verse": "《杂阿含经》第 41 经\n云何色患如实知？若色无常、苦、变易法，是名色患，如是色患如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "当我们执着就产生忧恼。",
          "verse": "《杂阿含经》第 41 经\n云何色患如实知？若色无常、苦、变易法，是名色患，如是色患如实知。",
          "source": "../#sa41"
        }
      ]
    },
    {
      "title": "身处・温暖的陪伴",
      "alt": "身处・温暖的陪伴",
      "pages": [
        {
          "caption": "老奶奶轻轻抚摸膝上的小灰猫，毛茸茸的触感温暖了她的手。",
          "verse": "《杂阿含经》第 273 经・依经意展开\n缘身、触，生身识，三事和合触，触俱生受、想、思。",
          "source": "../#sa273"
        },
        {
          "caption": "当身根遇到外界的可触境，以此为缘，生起身识。",
          "verse": "《杂阿含经》第 273 经・依经意展开\n缘身、触，生身识，三事和合触，触俱生受、想、思。",
          "source": "../#sa273"
        },
        {
          "caption": "身、触、识合在一起，就像两手一拍出声，也就是「触」（接触）。",
          "verse": "《杂阿含经》第 273 经・依经意展开\n缘身、触，生身识，三事和合触，触俱生受、想、思。",
          "source": "../#sa273"
        },
        {
          "caption": "抚摸的感觉让她内心满溢着平静与喜悦，",
          "verse": "《杂阿含经》第 41 经\n云何受如实知？有六受身，眼触生受，耳、鼻、舌、身、意触生受，是名受，如是受如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "这是从接触生起的快乐「感受」。",
          "verse": "《杂阿含经》第 41 经\n云何受如实知？有六受身，眼触生受，耳、鼻、舌、身、意触生受，是名受，如是受如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "她心里想着：「我最爱摸这孩子柔软的毛。」",
          "verse": "《杂阿含经》第 41 经\n云何想如实知？谓六想身。云何为六？谓眼触生想，耳、鼻、舌、身、意触生想，是名想，如是想如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "触觉成为记忆中的标记，这就是「想」的取相。",
          "verse": "《杂阿含经》第 41 经\n云何想如实知？谓六想身。云何为六？谓眼触生想，耳、鼻、舌、身、意触生想，是名想，如是想如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "她渐渐习惯每天都有小灰猫的温暖陪伴，",
          "verse": "《杂阿含经》第 41 经\n云何行如实知？谓六思身，眼触生思，耳、鼻、舌、身、意触生思，是名为行，如是行如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "这就是「行」，也就是内心的推动与造作。",
          "verse": "《杂阿含经》第 41 经\n云何行如实知？谓六思身，眼触生思，耳、鼻、舌、身、意触生思，是名为行，如是行如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "有一天，小灰猫不在了，她依旧坐在椅上，",
          "verse": "《杂阿含经》第 41 经\n云何色患如实知？若色无常、苦、变易法，是名色患，如是色患如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "手中抚摸着那条熟悉的毛毯，眼泪静静滑落，产生了「过患」。",
          "verse": "《杂阿含经》第 41 经\n云何色患如实知？若色无常、苦、变易法，是名色患，如是色患如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "因为五受阴的色、受、想、行、识，都是无常、苦、变易。",
          "verse": "《杂阿含经》第 41 经\n云何色患如实知？若色无常、苦、变易法，是名色患，如是色患如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "当我们执着就产生忧恼。",
          "verse": "《杂阿含经》第 41 经\n云何色患如实知？若色无常、苦、变易法，是名色患，如是色患如实知。",
          "source": "../#sa41"
        }
      ]
    },
    {
      "title": "意处・朋友的回忆",
      "alt": "意处・朋友的回忆",
      "pages": [
        {
          "caption": "小猫脑中浮起与朋友玩耍的回忆。",
          "verse": "《杂阿含经》第 273 经・依经意展开\n缘意、法，生意识，三事和合触，触俱生受、想、思。",
          "source": "../#sa273"
        },
        {
          "caption": "当意根遇到法境，以此为缘，生起意识。",
          "verse": "《杂阿含经》第 273 经・依经意展开\n缘意、法，生意识，三事和合触，触俱生受、想、思。",
          "source": "../#sa273"
        },
        {
          "caption": "意、法、识合在一起，就像两手一拍出声，也就是「触」。",
          "verse": "《杂阿含经》第 273 经・依经意展开\n缘意、法，生意识，三事和合触，触俱生受、想、思。",
          "source": "../#sa273"
        },
        {
          "caption": "心中的画面带来温暖与开心，这是从接触生起的快乐「感受」。",
          "verse": "《杂阿含经》第 41 经\n云何受如实知？有六受身，眼触生受，耳、鼻、舌、身、意触生受，是名受，如是受如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "小猫默默想着：「那是我最好的朋友。」，这就是「想」的取相。",
          "verse": "《杂阿含经》第 41 经\n云何想如实知？谓六想身。云何为六？谓眼触生想，耳、鼻、舌、身、意触生想，是名想，如是想如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "想到朋友已经搬走、再也见不到了，",
          "verse": "《杂阿含经》第 41 经\n云何行如实知？谓六思身，眼触生思，耳、鼻、舌、身、意触生思，是名为行，如是行如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "心中升起悲伤，想哭的念头跟着出现。",
          "verse": "《杂阿含经》第 41 经\n云何行如实知？谓六思身，眼触生思，耳、鼻、舌、身、意触生思，是名为行，如是行如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "这就是「行」，是内心的推动与造作。",
          "verse": "《杂阿含经》第 41 经\n云何行如实知？谓六思身，眼触生思，耳、鼻、舌、身、意触生思，是名为行，如是行如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "也产生了「过患」。",
          "verse": "《杂阿含经》第 41 经\n云何色患如实知？若色无常、苦、变易法，是名色患，如是色患如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "因为五受阴的色、受、想、行、识，都是无常、苦、变易。",
          "verse": "《杂阿含经》第 41 经\n云何色患如实知？若色无常、苦、变易法，是名色患，如是色患如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "当我们执着就产生忧恼。",
          "verse": "《杂阿含经》第 41 经\n云何色患如实知？若色无常、苦、变易法，是名色患，如是色患如实知。",
          "source": "../#sa41"
        }
      ]
    },
    {
      "title": "味・可爱之乐",
      "alt": "味・可爱之乐",
      "pages": [
        {
          "caption": "世界透过眼、耳、鼻、舌、身、意这六扇门来敲门。",
          "verse": "《杂阿含经》第 41 经\n云何色味如实知？谓色因缘生喜乐，是名色味，如是色味如实知。\n云何受味如实知？缘六受生喜乐，是名受味，如是受味如实知。\n云何想味如实知？想因缘生喜乐，是名想味，如是想味如实知。\n云何行味如实知？谓行因缘生喜乐，是名行味，如是行味如实知。\n云何识味如实知？识因缘生喜乐，是名识味，如是识味如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "当我们看见、听见、闻到、尝到、触到、想到时，",
          "verse": "《杂阿含经》第 41 经\n云何色味如实知？谓色因缘生喜乐，是名色味，如是色味如实知。\n云何受味如实知？缘六受生喜乐，是名受味，如是受味如实知。\n云何想味如实知？想因缘生喜乐，是名想味，如是想味如实知。\n云何行味如实知？谓行因缘生喜乐，是名行味，如是行味如实知。\n云何识味如实知？识因缘生喜乐，是名识味，如是识味如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "色、受、想、行、识各各因缘生起的可爱之乐，称为「味」，使我们贪爱执着。",
          "verse": "《杂阿含经》第 41 经\n云何色味如实知？谓色因缘生喜乐，是名色味，如是色味如实知。\n云何受味如实知？缘六受生喜乐，是名受味，如是受味如实知。\n云何想味如实知？想因缘生喜乐，是名想味，如是想味如实知。\n云何行味如实知？谓行因缘生喜乐，是名行味，如是行味如实知。\n云何识味如实知？识因缘生喜乐，是名识味，如是识味如实知。",
          "source": "../#sa41"
        }
      ]
    },
    {
      "title": "患・无常与执取",
      "alt": "患・无常与执取",
      "pages": [
        {
          "caption": "因为五受阴的色、受、想、行、识，都是无常、苦、变易，",
          "verse": "《杂阿含经》第 41 经\n云何色患如实知？若色无常、苦、变易法，是名色患，如是色患如实知。\n云何受患如实知？若受无常、苦、变易法，是名受患，如是受患如实知。\n云何想患如实知？谓想无常、苦、变易法，是名想患，如是想患如实知。\n云何行患如实知？若行无常、苦、变易法，是名行患，如是行患如实知。\n云何识患如实知？若识无常、苦、变易法，是名识患，如是识患如实知。",
          "source": "../#sa41"
        },
        {
          "caption": "所以称为「患」，当我们执着就产生忧恼。",
          "verse": "《杂阿含经》第 41 经\n云何色患如实知？若色无常、苦、变易法，是名色患，如是色患如实知。\n云何受患如实知？若受无常、苦、变易法，是名受患，如是受患如实知。\n云何想患如实知？谓想无常、苦、变易法，是名想患，如是想患如实知。\n云何行患如实知？若行无常、苦、变易法，是名行患，如是行患如实知。\n云何识患如实知？若识无常、苦、变易法，是名识患，如是识患如实知。",
          "source": "../#sa41"
        }
      ]
    },
    {
      "title": "欲贪・牵引的心",
      "alt": "欲贪・牵引的心",
      "pages": [
        {
          "caption": "修行中的小猫走在路上。",
          "verse": "《杂阿含经》第 250 经\n非眼系色，非色系眼，乃至非意系法，非法系意，尊者摩诃拘𫄨罗！于其中间，若彼欲贪，是其系也。",
          "source": "../#sa250"
        },
        {
          "caption": "街上有美丽的路人、鱼店的鱼干、地上的钞票。它们本身没有过错。",
          "verse": "《杂阿含经》第 250 经\n非眼系色，非色系眼，乃至非意系法，非法系意，尊者摩诃拘𫄨罗！于其中间，若彼欲贪，是其系也。",
          "source": "../#sa250"
        },
        {
          "caption": "我们自身的六根，与外界的六境，本不相黏；",
          "verse": "《杂阿含经》第 250 经\n非眼系色，非色系眼，乃至非意系法，非法系意，尊者摩诃拘𫄨罗！于其中间，若彼欲贪，是其系也。",
          "source": "../#sa250"
        },
        {
          "caption": "让它们黏住的，是心里的欲贪。",
          "verse": "《杂阿含经》第 250 经\n非眼系色，非色系眼，乃至非意系法，非法系意，尊者摩诃拘𫄨罗！于其中间，若彼欲贪，是其系也。",
          "source": "../#sa250"
        }
      ]
    },
    {
      "title": "离・自在前行",
      "alt": "离・自在前行",
      "pages": [
        {
          "caption": "没有欲贪时，路人只是路人，鱼干只是鱼干，钱只是钱。",
          "verse": "《杂阿含经》第 250 经\n非眼系色，非色系眼，乃至非意系法，非法系意，尊者摩诃拘𫄨罗！于其中间，若彼欲贪，是其系也。",
          "source": "../#sa250"
        },
        {
          "caption": "看见只是看见，听见只是听见，触到只是触到，心不住；",
          "verse": "《自说经》1.10〈巴希亚经〉・影片译句\n于所见，仅是见；于所闻，仅是闻；于所觉，仅是觉；于所知，仅是知。",
          "source": "../#ud1-10"
        },
        {
          "caption": "学会调伏、放下、越过欲贪，心就自由了。也就是「离」。",
          "verse": "《杂阿含经》第 41 经\n云何色离如实知？若于色调伏欲贪、断欲贪、越欲贪，是名色离，如是色离如实知。\n云何受离如实知？于受调伏欲贪、断欲贪、越欲贪，是名受离，如是受离如实知。\n云何想离如实知？若于想调伏欲贪、断欲贪、越欲贪，是名想离，如是想离如实知。\n云何行离如实知？若于行调伏欲贪、断欲贪、越欲贪，是名行离，如是行离如实知。\n云何识离如实知？调伏识欲贪、断欲贪、越欲贪，是名识离，如是识离如实知。",
          "source": "../#sa41"
        }
      ]
    },
    {
      "title": "不守护根门",
      "alt": "不守护根门",
      "pages": [
        {
          "caption": "如果不守护好我们的根门，",
          "verse": "《杂阿含经》第 245 经\n有眼识色可爱、可念、可乐、可著，比丘见已，欢喜、赞叹、乐著、坚住。\n有眼识色不可爱、不可念、不可乐著、苦厌。比丘见已，瞋恚、嫌薄。",
          "source": "../#sa245"
        },
        {
          "caption": "遇到可爱的六境，起贪。遇到不可爱的六境，起瞋。",
          "verse": "《杂阿含经》第 245 经\n有眼识色可爱、可念、可乐、可著，比丘见已，欢喜、赞叹、乐著、坚住。\n有眼识色不可爱、不可念、不可乐著、苦厌。比丘见已，瞋恚、嫌薄。",
          "source": "../#sa245"
        }
      ]
    },
    {
      "title": "守护根门・车站",
      "alt": "守护根门・车站",
      "pages": [
        {
          "caption": "如果守护好我们的根门，",
          "verse": "《杂阿含经》第 245 经\n有眼识色可爱、可念、可乐、可著，比丘见已，知喜不赞叹、不乐著坚实。\n有眼识色不可爱、念、乐著，比丘见已，不瞋恚、嫌薄。",
          "source": "../#sa245"
        },
        {
          "caption": "遇到可爱的六境，不贪。遇到不可爱的六境，不瞋。",
          "verse": "《杂阿含经》第 245 经\n有眼识色可爱、可念、可乐、可著，比丘见已，知喜不赞叹、不乐著坚实。\n有眼识色不可爱、念、乐著，比丘见已，不瞋恚、嫌薄。",
          "source": "../#sa245"
        },
        {
          "caption": "不加上我喜欢，或是我讨厌的标签。",
          "verse": "《杂阿含经》第 245 经\n有眼识色可爱、可念、可乐、可著，比丘见已，知喜不赞叹、不乐著坚实。\n有眼识色不可爱、念、乐著，比丘见已，不瞋恚、嫌薄。",
          "source": "../#sa245"
        },
        {
          "caption": "你就不会执着，也不会被困在其中；不被困，苦就止息。",
          "verse": "《杂阿含经》第 245 经\n有眼识色可爱、可念、可乐、可著，比丘见已，知喜不赞叹、不乐著坚实。\n有眼识色不可爱、念、乐著，比丘见已，不瞋恚、嫌薄。",
          "source": "../#sa245"
        },
        {
          "caption": "列车进站又离站，来了看见，走了不追，心不被列车带走。",
          "verse": "《杂阿含经》第 245 经\n有眼识色可爱、可念、可乐、可著，比丘见已，知喜不赞叹、不乐著坚实。\n有眼识色不可爱、念、乐著，比丘见已，不瞋恚、嫌薄。",
          "source": "../#sa245"
        }
      ]
    },
    {
      "title": "般若波罗蜜多心经",
      "heart": "观自在菩萨。行深般若波罗蜜多时。\n照见五蕴皆空。度一切苦厄。\n舍利子。色不异空。空不异色。色即是空。空即是色。受想行识。亦复如是。\n舍利子。是诸法空相。不生不灭。不垢不净。不增不减。\n是故空中无色。无受想行识。无眼耳鼻舌身意。无色声香味触法。无眼界。乃至无意识界。无无明。亦无无明尽。乃至无老死。亦无老死尽。无苦集灭道。无智亦无得。以无所得故。\n菩提萨埵。依般若波罗蜜多故。心无罣碍。无罣碍故。无有恐怖。远离颠倒梦想。究竟涅槃。\n三世诸佛。依般若波罗蜜多故。得阿耨多罗三藐三菩提。\n故知般若波罗蜜多。是大神咒。是大明咒。是无上咒。是无等等咒。能除一切苦。真实不虚。\n故说般若波罗蜜多咒。即说咒曰。揭谛揭谛。波罗揭谛。波罗僧揭谛。菩提萨婆诃。",
      "highlight": "无眼耳鼻舌身意。无色声香味触法。无眼界。乃至无意识界。",
      "pages": [
        {
          "caption": "《心经》说的「眼耳鼻舌身意、色声香味触法」，",
          "verse": "",
          "source": ""
        },
        {
          "caption": "就是我们学到的十二入处；",
          "verse": "",
          "source": ""
        },
        {
          "caption": "「眼界到意识界」，就是十八界。",
          "verse": "",
          "source": ""
        },
        {
          "caption": "如今再回头读《心经》，是否感受又多了一些呢？",
          "verse": "",
          "source": ""
        }
      ]
    },
    {
      "title": "片尾・制作说明",
      "pages": [
        {
          "caption": "本绘本所呈现的内容，是根据《杂阿含经》所制作。\n\n为了让读者更亲近佛法，我们以图文并茂的方式，用白话语言说明经意。\n\n然而，绘本的诠释难免简略，无法完全涵盖原经的深义。\n\n我们诚挚地鼓励读者参阅原经文，细细品味佛陀的智慧与慈悲，\n\n也希望这本绘本能成为您走入经藏的起点。",
          "verse": "",
          "source": ""
        }
      ]
    }
  ],
  "en": [
    {
      "title": "Opening · Who Am I?",
      "pages": [
        {
          "caption": "Have you ever wondered:\n“Who am I?”\n“Why am I happy sometimes, and hurting at other times?”\n“Why is my mind so complicated and hard to understand?”\nWe go through so many feelings, changes, and troubles in this world.\nSadness, worry, and disappointment can make us want to run away.\nThe Buddha saw all of this long ago.\nHe taught that suffering comes from misunderstanding this “I.”\nThrough everyday stories and passages from the Buddha’s teachings,\nthis little picture book will help you look more clearly\nat how this “I” is put together,\nand how letting go can lead toward real freedom.",
          "verse": "",
          "source": ""
        }
      ]
    },
    {
      "title": "Six Faculties, Six Objects, and Six Kinds of Consciousness",
      "alt": "Six Faculties, Six Objects, and Six Kinds of Consciousness",
      "pages": [
        {
          "caption": "Our body and mind are like a house with six doors opening onto the world.",
          "verse": "MN 148 · Six By Six — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 892):\nThere are the sense fields of the eye, ear, nose, tongue, body, and mind.",
          "source": "https://suttacentral.net/mn148/en/sujato"
        },
        {
          "caption": "These six doors are the six sense faculties, also called the six interior sense fields:",
          "verse": "MN 148 · Six By Six — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 892):\nThere are the sense fields of the eye, ear, nose, tongue, body, and mind.",
          "source": "https://suttacentral.net/mn148/en/sujato"
        },
        {
          "caption": "the eyes, ears, nose, tongue, body, and the mind with its mental activity.",
          "verse": "MN 148 · Six By Six — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 892):\nThere are the sense fields of the eye, ear, nose, tongue, body, and mind.",
          "source": "https://suttacentral.net/mn148/en/sujato"
        },
        {
          "caption": "Outside each door is a kind of object: the six sense objects, also called the six exterior sense fields.",
          "verse": "MN 148 · Six By Six — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 198):\nThere are the sense fields of sights, sounds, smells, tastes, touches, and ideas.",
          "source": "https://suttacentral.net/mn148/en/sujato"
        },
        {
          "caption": "The eye meets sights: the shapes and colors that we see.",
          "verse": "MN 148 · Six By Six — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 198):\nThere are the sense fields of sights, sounds, smells, tastes, touches, and ideas.",
          "source": "https://suttacentral.net/mn148/en/sujato"
        },
        {
          "caption": "The ear meets sounds of all kinds.",
          "verse": "MN 148 · Six By Six — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 198):\nThere are the sense fields of sights, sounds, smells, tastes, touches, and ideas.",
          "source": "https://suttacentral.net/mn148/en/sujato"
        },
        {
          "caption": "The nose meets smells, fragrant or unpleasant, strong or faint.",
          "verse": "MN 148 · Six By Six — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 198):\nThere are the sense fields of sights, sounds, smells, tastes, touches, and ideas.",
          "source": "https://suttacentral.net/mn148/en/sujato"
        },
        {
          "caption": "The tongue meets tastes: sour, sweet, bitter, spicy, and salty.",
          "verse": "MN 148 · Six By Six — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 198):\nThere are the sense fields of sights, sounds, smells, tastes, touches, and ideas.",
          "source": "https://suttacentral.net/mn148/en/sujato"
        },
        {
          "caption": "The body meets touches: cold and warm, soft and hard, light and heavy.",
          "verse": "MN 148 · Six By Six — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 198):\nThere are the sense fields of sights, sounds, smells, tastes, touches, and ideas.",
          "source": "https://suttacentral.net/mn148/en/sujato"
        },
        {
          "caption": "Whatever is not included in the other eleven fields—eye, ear, nose, tongue, body, mind, sights, sounds, smells, tastes, and touches—is called a mental object.",
          "verse": "SN 35.23 · All — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 322):\nAnd what is the all? It’s just the eye and sights, the ear and sounds, the nose and smells, the tongue and tastes, the body and touches, and the mind and ideas. This is called the all.",
          "source": "https://suttacentral.net/sn35.23/en/sujato"
        },
        {
          "caption": "Memories, thoughts, imagination, dreams, and feelings in the mind are all examples of mental objects.",
          "verse": "SN 35.23 · All — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 322):\nAnd what is the all? It’s just the eye and sights, the ear and sounds, the nose and smells, the tongue and tastes, the body and touches, and the mind and ideas. This is called the all.",
          "source": "https://suttacentral.net/sn35.23/en/sujato"
        },
        {
          "caption": "When a sense faculty meets its object, a kind of consciousness arises,",
          "verse": "MN 148 · Six By Six — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 273):\nEye consciousness arises dependent on the eye and sights. The meeting of the three is contact. Contact is a requirement for feeling.",
          "source": "https://suttacentral.net/mn148/en/sujato"
        },
        {
          "caption": "as though a switch of awareness has turned on.",
          "verse": "MN 148 · Six By Six — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 273):\nEye consciousness arises dependent on the eye and sights. The meeting of the three is contact. Contact is a requirement for feeling.",
          "source": "https://suttacentral.net/mn148/en/sujato"
        },
        {
          "caption": "For example, when the eye meets a sight, eye consciousness arises.",
          "verse": "MN 148 · Six By Six — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 273):\nEye consciousness arises dependent on the eye and sights. The meeting of the three is contact. Contact is a requirement for feeling.",
          "source": "https://suttacentral.net/mn148/en/sujato"
        },
        {
          "caption": "When the ear meets a sound, ear consciousness arises.",
          "verse": "MN 148 · Six By Six — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 273):\nEye consciousness arises dependent on the eye and sights. The meeting of the three is contact. Contact is a requirement for feeling.",
          "source": "https://suttacentral.net/mn148/en/sujato"
        },
        {
          "caption": "The same is true of nose, tongue, body, and mind consciousness.",
          "verse": "MN 148 · Six By Six — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 273):\nEye consciousness arises dependent on the eye and sights. The meeting of the three is contact. Contact is a requirement for feeling.",
          "source": "https://suttacentral.net/mn148/en/sujato"
        },
        {
          "caption": "These six kinds of consciousness help us recognize: “What am I seeing?”",
          "verse": "MN 148 · Six By Six — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 273):\nEye consciousness arises dependent on the eye and sights. The meeting of the three is contact. Contact is a requirement for feeling.",
          "source": "https://suttacentral.net/mn148/en/sujato"
        },
        {
          "caption": "“What am I hearing?” “What thought has arisen in my mind?”",
          "verse": "MN 148 · Six By Six — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 273):\nEye consciousness arises dependent on the eye and sights. The meeting of the three is contact. Contact is a requirement for feeling.",
          "source": "https://suttacentral.net/mn148/en/sujato"
        },
        {
          "caption": "The Buddha called the six faculties, six objects, and six kinds of consciousness together the eighteen elements.",
          "verse": "SN 14.1 · Diversity of Elements — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 455):\n“And what is the diversity of elements? The eye element, sight element, and eye consciousness element. The ear element, sound element, and ear consciousness element. The nose element, smell element, and nose consciousness element. The tongue element, taste element, and tongue consciousness element. The body element, touch element, and body consciousness element. The mind element, ideas element, and mind consciousness element. This is called the diversity of elements.”",
          "source": "https://suttacentral.net/sn14.1/en/sujato"
        }
      ]
    },
    {
      "title": "The Eye · Watching a Phone",
      "alt": "The Eye · Watching a Phone",
      "pages": [
        {
          "caption": "The kitten sees an animation on a phone. The pictures are so beautiful and exciting.",
          "verse": "MN 148 · Six By Six — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 273):\nEye consciousness arises dependent on the eye and sights. The meeting of the three is contact. Contact is a requirement for feeling.",
          "source": "https://suttacentral.net/mn148/en/sujato"
        },
        {
          "caption": "When the eye meets a sight, eye consciousness arises dependent on them.",
          "verse": "MN 148 · Six By Six — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 273):\nEye consciousness arises dependent on the eye and sights. The meeting of the three is contact. Contact is a requirement for feeling.",
          "source": "https://suttacentral.net/mn148/en/sujato"
        },
        {
          "caption": "Eye, sight, and consciousness meet, like two hands coming together with a clap. This is contact.",
          "verse": "MN 148 · Six By Six — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 273):\nEye consciousness arises dependent on the eye and sights. The meeting of the three is contact. Contact is a requirement for feeling.",
          "source": "https://suttacentral.net/mn148/en/sujato"
        },
        {
          "caption": "The kitten feels happy, and his body relaxes. This pleasant feeling has arisen from contact.",
          "verse": "SN 22.56 · Rounds of the Grasping Aggregates — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nAnd what is feeling? There are these six classes of feeling: feeling born of contact through the eye, ear, nose, tongue, body, and mind. This is called feeling.",
          "source": "https://suttacentral.net/sn22.56/en/sujato"
        },
        {
          "caption": "The kitten recognizes the character: “It’s my favorite cartoon hero!”",
          "verse": "SN 22.56 · Rounds of the Grasping Aggregates — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nAnd what is perception? There are these six classes of perception: perceptions of sights, sounds, smells, tastes, touches, and ideas. This is called perception.",
          "source": "https://suttacentral.net/sn22.56/en/sujato"
        },
        {
          "caption": "This recognizing and marking is perception.",
          "verse": "SN 22.56 · Rounds of the Grasping Aggregates — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nAnd what is perception? There are these six classes of perception: perceptions of sights, sounds, smells, tastes, touches, and ideas. This is called perception.",
          "source": "https://suttacentral.net/sn22.56/en/sujato"
        },
        {
          "caption": "He wants to watch another episode. His paw keeps tapping the screen, and his mind begins to cling.",
          "verse": "SN 22.56 · Rounds of the Grasping Aggregates — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nAnd what are choices? There are these six classes of intention: intention regarding sights, sounds, smells, tastes, touches, and ideas. These are called choices.",
          "source": "https://suttacentral.net/sn22.56/en/sujato"
        },
        {
          "caption": "These are choices: the impulses and activities that move the mind.",
          "verse": "SN 22.56 · Rounds of the Grasping Aggregates — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nAnd what are choices? There are these six classes of intention: intention regarding sights, sounds, smells, tastes, touches, and ideas. These are called choices.",
          "source": "https://suttacentral.net/sn22.56/en/sujato"
        },
        {
          "caption": "But when he cannot keep watching, he grows restless. This is the drawback.",
          "verse": "SN 22.57 · Seven Cases — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nThat form is impermanent, suffering, and perishable: this is its drawback.",
          "source": "https://suttacentral.net/sn22.57/en/sujato"
        },
        {
          "caption": "Form, feeling, perception, choices, and consciousness—the five grasping aggregates—are impermanent, suffering, and subject to change.",
          "verse": "SN 22.57 · Seven Cases — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nThat form is impermanent, suffering, and perishable: this is its drawback.",
          "source": "https://suttacentral.net/sn22.57/en/sujato"
        },
        {
          "caption": "When we cling, worry and distress arise.",
          "verse": "SN 22.57 · Seven Cases — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nThat form is impermanent, suffering, and perishable: this is its drawback.",
          "source": "https://suttacentral.net/sn22.57/en/sujato"
        }
      ]
    },
    {
      "title": "The Ear · A Teacher’s Praise",
      "alt": "The Ear · A Teacher’s Praise",
      "pages": [
        {
          "caption": "In class, the kitten bravely raises his paw to answer. His teacher smiles and says, “You did very well today!”",
          "verse": "MN 148 · Six By Six — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 273):\nEar consciousness arises dependent on the ear and sounds. The meeting of the three is contact. Contact is a requirement for feeling.",
          "source": "https://suttacentral.net/mn148/en/sujato"
        },
        {
          "caption": "The praise makes his eyes shine and warms his heart.",
          "verse": "MN 148 · Six By Six — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 273):\nEar consciousness arises dependent on the ear and sounds. The meeting of the three is contact. Contact is a requirement for feeling.",
          "source": "https://suttacentral.net/mn148/en/sujato"
        },
        {
          "caption": "When the ear meets a sound, ear consciousness arises dependent on them.",
          "verse": "MN 148 · Six By Six — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 273):\nEar consciousness arises dependent on the ear and sounds. The meeting of the three is contact. Contact is a requirement for feeling.",
          "source": "https://suttacentral.net/mn148/en/sujato"
        },
        {
          "caption": "Ear, sound, and consciousness meet, like two hands coming together with a clap. This is contact.",
          "verse": "MN 148 · Six By Six — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 273):\nEar consciousness arises dependent on the ear and sounds. The meeting of the three is contact. Contact is a requirement for feeling.",
          "source": "https://suttacentral.net/mn148/en/sujato"
        },
        {
          "caption": "The kitten feels so happy to hear his teacher’s praise.",
          "verse": "SN 22.56 · Rounds of the Grasping Aggregates — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nAnd what is feeling? There are these six classes of feeling: feeling born of contact through the eye, ear, nose, tongue, body, and mind. This is called feeling.",
          "source": "https://suttacentral.net/sn22.56/en/sujato"
        },
        {
          "caption": "This pleasant feeling has arisen from contact.",
          "verse": "SN 22.56 · Rounds of the Grasping Aggregates — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nAnd what is feeling? There are these six classes of feeling: feeling born of contact through the eye, ear, nose, tongue, body, and mind. This is called feeling.",
          "source": "https://suttacentral.net/sn22.56/en/sujato"
        },
        {
          "caption": "He thinks, “My teacher must really like me!”",
          "verse": "SN 22.56 · Rounds of the Grasping Aggregates — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nAnd what is perception? There are these six classes of perception: perceptions of sights, sounds, smells, tastes, touches, and ideas. This is called perception.",
          "source": "https://suttacentral.net/sn22.56/en/sujato"
        },
        {
          "caption": "This recognizing and marking is perception.",
          "verse": "SN 22.56 · Rounds of the Grasping Aggregates — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nAnd what is perception? There are these six classes of perception: perceptions of sights, sounds, smells, tastes, touches, and ideas. This is called perception.",
          "source": "https://suttacentral.net/sn22.56/en/sujato"
        },
        {
          "caption": "The kitten starts expecting praise from the teacher every time.",
          "verse": "SN 22.56 · Rounds of the Grasping Aggregates — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nAnd what are choices? There are these six classes of intention: intention regarding sights, sounds, smells, tastes, touches, and ideas. These are called choices.",
          "source": "https://suttacentral.net/sn22.56/en/sujato"
        },
        {
          "caption": "These are choices: the impulses and activities that move the mind.",
          "verse": "SN 22.56 · Rounds of the Grasping Aggregates — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nAnd what are choices? There are these six classes of intention: intention regarding sights, sounds, smells, tastes, touches, and ideas. These are called choices.",
          "source": "https://suttacentral.net/sn22.56/en/sujato"
        },
        {
          "caption": "The next day, the teacher scolds him for getting distracted, and his heart sinks.",
          "verse": "SN 22.57 · Seven Cases — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nThat form is impermanent, suffering, and perishable: this is its drawback.",
          "source": "https://suttacentral.net/sn22.57/en/sujato"
        },
        {
          "caption": "“Does my teacher dislike me now?” This is the drawback.",
          "verse": "SN 22.57 · Seven Cases — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nThat form is impermanent, suffering, and perishable: this is its drawback.",
          "source": "https://suttacentral.net/sn22.57/en/sujato"
        },
        {
          "caption": "Form, feeling, perception, choices, and consciousness—the five grasping aggregates—are impermanent, suffering, and subject to change.",
          "verse": "SN 22.57 · Seven Cases — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nThat form is impermanent, suffering, and perishable: this is its drawback.",
          "source": "https://suttacentral.net/sn22.57/en/sujato"
        },
        {
          "caption": "When we cling, worry and distress arise.",
          "verse": "SN 22.57 · Seven Cases — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nThat form is impermanent, suffering, and perishable: this is its drawback.",
          "source": "https://suttacentral.net/sn22.57/en/sujato"
        }
      ]
    },
    {
      "title": "The Nose · Flowers in Bloom",
      "alt": "The Nose · Flowers in Bloom",
      "pages": [
        {
          "caption": "The kitten enters the garden and smells the flowers.",
          "verse": "MN 148 · Six By Six — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 273):\nNose consciousness arises dependent on the nose and smells. The meeting of the three is contact. Contact is a requirement for feeling.",
          "source": "https://suttacentral.net/mn148/en/sujato"
        },
        {
          "caption": "When the nose meets a smell, nose consciousness arises dependent on them.",
          "verse": "MN 148 · Six By Six — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 273):\nNose consciousness arises dependent on the nose and smells. The meeting of the three is contact. Contact is a requirement for feeling.",
          "source": "https://suttacentral.net/mn148/en/sujato"
        },
        {
          "caption": "Nose, smell, and consciousness meet, like two hands coming together with a clap. This is contact.",
          "verse": "MN 148 · Six By Six — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 273):\nNose consciousness arises dependent on the nose and smells. The meeting of the three is contact. Contact is a requirement for feeling.",
          "source": "https://suttacentral.net/mn148/en/sujato"
        },
        {
          "caption": "The fragrance feels wonderful. This pleasant feeling has arisen from contact.",
          "verse": "SN 22.56 · Rounds of the Grasping Aggregates — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nAnd what is feeling? There are these six classes of feeling: feeling born of contact through the eye, ear, nose, tongue, body, and mind. This is called feeling.",
          "source": "https://suttacentral.net/sn22.56/en/sujato"
        },
        {
          "caption": "He thinks, “This is my favorite smell!” This recognizing and marking is perception.",
          "verse": "SN 22.56 · Rounds of the Grasping Aggregates — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nAnd what is perception? There are these six classes of perception: perceptions of sights, sounds, smells, tastes, touches, and ideas. This is called perception.",
          "source": "https://suttacentral.net/sn22.56/en/sujato"
        },
        {
          "caption": "The kitten looks forward to returning the next day to smell the flowers again.",
          "verse": "SN 22.56 · Rounds of the Grasping Aggregates — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nAnd what are choices? There are these six classes of intention: intention regarding sights, sounds, smells, tastes, touches, and ideas. These are called choices.",
          "source": "https://suttacentral.net/sn22.56/en/sujato"
        },
        {
          "caption": "These are choices: the impulses and activities that move the mind.",
          "verse": "SN 22.56 · Rounds of the Grasping Aggregates — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nAnd what are choices? There are these six classes of intention: intention regarding sights, sounds, smells, tastes, touches, and ideas. These are called choices.",
          "source": "https://suttacentral.net/sn22.56/en/sujato"
        },
        {
          "caption": "The next day, the flowers have withered, and their fragrance is gone.",
          "verse": "SN 22.57 · Seven Cases — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nThat form is impermanent, suffering, and perishable: this is its drawback.",
          "source": "https://suttacentral.net/sn22.57/en/sujato"
        },
        {
          "caption": "The kitten feels sad. This is the drawback.",
          "verse": "SN 22.57 · Seven Cases — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nThat form is impermanent, suffering, and perishable: this is its drawback.",
          "source": "https://suttacentral.net/sn22.57/en/sujato"
        },
        {
          "caption": "Form, feeling, perception, choices, and consciousness—the five grasping aggregates—are impermanent, suffering, and subject to change.",
          "verse": "SN 22.57 · Seven Cases — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nThat form is impermanent, suffering, and perishable: this is its drawback.",
          "source": "https://suttacentral.net/sn22.57/en/sujato"
        },
        {
          "caption": "When we cling, worry and distress arise.",
          "verse": "SN 22.57 · Seven Cases — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nThat form is impermanent, suffering, and perishable: this is its drawback.",
          "source": "https://suttacentral.net/sn22.57/en/sujato"
        }
      ]
    },
    {
      "title": "The Tongue · Strawberry Cake",
      "alt": "The Tongue · Strawberry Cake",
      "pages": [
        {
          "caption": "The kitten enters the kitchen, sees a strawberry cake on the table, and happily takes a lick.",
          "verse": "MN 148 · Six By Six — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 273):\nTongue consciousness arises dependent on the tongue and tastes. The meeting of the three is contact. Contact is a requirement for feeling.",
          "source": "https://suttacentral.net/mn148/en/sujato"
        },
        {
          "caption": "When the tongue meets a taste, tongue consciousness arises dependent on them.",
          "verse": "MN 148 · Six By Six — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 273):\nTongue consciousness arises dependent on the tongue and tastes. The meeting of the three is contact. Contact is a requirement for feeling.",
          "source": "https://suttacentral.net/mn148/en/sujato"
        },
        {
          "caption": "Tongue, taste, and consciousness meet, like two hands coming together with a clap. This is contact.",
          "verse": "MN 148 · Six By Six — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 273):\nTongue consciousness arises dependent on the tongue and tastes. The meeting of the three is contact. Contact is a requirement for feeling.",
          "source": "https://suttacentral.net/mn148/en/sujato"
        },
        {
          "caption": "The sweetness makes him close his eyes in delight. This pleasant feeling has arisen from contact.",
          "verse": "SN 22.56 · Rounds of the Grasping Aggregates — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nAnd what is feeling? There are these six classes of feeling: feeling born of contact through the eye, ear, nose, tongue, body, and mind. This is called feeling.",
          "source": "https://suttacentral.net/sn22.56/en/sujato"
        },
        {
          "caption": "A bright strawberry picture comes to mind: “It’s my favorite strawberry flavor!” This recognizing and marking is perception.",
          "verse": "SN 22.56 · Rounds of the Grasping Aggregates — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nAnd what is perception? There are these six classes of perception: perceptions of sights, sounds, smells, tastes, touches, and ideas. This is called perception.",
          "source": "https://suttacentral.net/sn22.56/en/sujato"
        },
        {
          "caption": "The kitten hopes to have another taste of strawberry cake tomorrow.",
          "verse": "SN 22.56 · Rounds of the Grasping Aggregates — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nAnd what are choices? There are these six classes of intention: intention regarding sights, sounds, smells, tastes, touches, and ideas. These are called choices.",
          "source": "https://suttacentral.net/sn22.56/en/sujato"
        },
        {
          "caption": "These are choices: the impulses and activities that move the mind.",
          "verse": "SN 22.56 · Rounds of the Grasping Aggregates — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nAnd what are choices? There are these six classes of intention: intention regarding sights, sounds, smells, tastes, touches, and ideas. These are called choices.",
          "source": "https://suttacentral.net/sn22.56/en/sujato"
        },
        {
          "caption": "The next day, the cake is gone. Only an empty plate remains.",
          "verse": "SN 22.57 · Seven Cases — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nThat form is impermanent, suffering, and perishable: this is its drawback.",
          "source": "https://suttacentral.net/sn22.57/en/sujato"
        },
        {
          "caption": "His fur bristles with anger. “Why didn’t anyone save a piece for me?” This is the drawback.",
          "verse": "SN 22.57 · Seven Cases — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nThat form is impermanent, suffering, and perishable: this is its drawback.",
          "source": "https://suttacentral.net/sn22.57/en/sujato"
        },
        {
          "caption": "Form, feeling, perception, choices, and consciousness—the five grasping aggregates—are impermanent, suffering, and subject to change.",
          "verse": "SN 22.57 · Seven Cases — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nThat form is impermanent, suffering, and perishable: this is its drawback.",
          "source": "https://suttacentral.net/sn22.57/en/sujato"
        },
        {
          "caption": "When we cling, worry and distress arise.",
          "verse": "SN 22.57 · Seven Cases — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nThat form is impermanent, suffering, and perishable: this is its drawback.",
          "source": "https://suttacentral.net/sn22.57/en/sujato"
        }
      ]
    },
    {
      "title": "The Body · A Warm Companion",
      "alt": "The Body · A Warm Companion",
      "pages": [
        {
          "caption": "An elderly woman gently strokes the little gray cat on her lap. His soft fur warms her hand.",
          "verse": "MN 148 · Six By Six — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 273):\nBody consciousness arises dependent on the body and touches. The meeting of the three is contact. Contact is a requirement for feeling.",
          "source": "https://suttacentral.net/mn148/en/sujato"
        },
        {
          "caption": "When the body meets a touch, body consciousness arises dependent on them.",
          "verse": "MN 148 · Six By Six — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 273):\nBody consciousness arises dependent on the body and touches. The meeting of the three is contact. Contact is a requirement for feeling.",
          "source": "https://suttacentral.net/mn148/en/sujato"
        },
        {
          "caption": "Body, touch, and consciousness meet, like two hands coming together with a clap. This is contact.",
          "verse": "MN 148 · Six By Six — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 273):\nBody consciousness arises dependent on the body and touches. The meeting of the three is contact. Contact is a requirement for feeling.",
          "source": "https://suttacentral.net/mn148/en/sujato"
        },
        {
          "caption": "Stroking the cat fills her heart with quiet joy.",
          "verse": "SN 22.56 · Rounds of the Grasping Aggregates — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nAnd what is feeling? There are these six classes of feeling: feeling born of contact through the eye, ear, nose, tongue, body, and mind. This is called feeling.",
          "source": "https://suttacentral.net/sn22.56/en/sujato"
        },
        {
          "caption": "This pleasant feeling has arisen from contact.",
          "verse": "SN 22.56 · Rounds of the Grasping Aggregates — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nAnd what is feeling? There are these six classes of feeling: feeling born of contact through the eye, ear, nose, tongue, body, and mind. This is called feeling.",
          "source": "https://suttacentral.net/sn22.56/en/sujato"
        },
        {
          "caption": "She thinks, “I love stroking this little one’s soft fur.”",
          "verse": "SN 22.56 · Rounds of the Grasping Aggregates — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nAnd what is perception? There are these six classes of perception: perceptions of sights, sounds, smells, tastes, touches, and ideas. This is called perception.",
          "source": "https://suttacentral.net/sn22.56/en/sujato"
        },
        {
          "caption": "The touch leaves a mark in memory. This recognizing and marking is perception.",
          "verse": "SN 22.56 · Rounds of the Grasping Aggregates — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nAnd what is perception? There are these six classes of perception: perceptions of sights, sounds, smells, tastes, touches, and ideas. This is called perception.",
          "source": "https://suttacentral.net/sn22.56/en/sujato"
        },
        {
          "caption": "Little by little, she grows used to the gray cat’s warm company every day.",
          "verse": "SN 22.56 · Rounds of the Grasping Aggregates — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nAnd what are choices? There are these six classes of intention: intention regarding sights, sounds, smells, tastes, touches, and ideas. These are called choices.",
          "source": "https://suttacentral.net/sn22.56/en/sujato"
        },
        {
          "caption": "These are choices: the impulses and activities that move the mind.",
          "verse": "SN 22.56 · Rounds of the Grasping Aggregates — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nAnd what are choices? There are these six classes of intention: intention regarding sights, sounds, smells, tastes, touches, and ideas. These are called choices.",
          "source": "https://suttacentral.net/sn22.56/en/sujato"
        },
        {
          "caption": "One day, the little gray cat is no longer there. She still sits in her chair.",
          "verse": "SN 22.57 · Seven Cases — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nThat form is impermanent, suffering, and perishable: this is its drawback.",
          "source": "https://suttacentral.net/sn22.57/en/sujato"
        },
        {
          "caption": "As she strokes the familiar blanket, tears quietly fall. This is the drawback.",
          "verse": "SN 22.57 · Seven Cases — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nThat form is impermanent, suffering, and perishable: this is its drawback.",
          "source": "https://suttacentral.net/sn22.57/en/sujato"
        },
        {
          "caption": "Form, feeling, perception, choices, and consciousness—the five grasping aggregates—are impermanent, suffering, and subject to change.",
          "verse": "SN 22.57 · Seven Cases — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nThat form is impermanent, suffering, and perishable: this is its drawback.",
          "source": "https://suttacentral.net/sn22.57/en/sujato"
        },
        {
          "caption": "When we cling, worry and distress arise.",
          "verse": "SN 22.57 · Seven Cases — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nThat form is impermanent, suffering, and perishable: this is its drawback.",
          "source": "https://suttacentral.net/sn22.57/en/sujato"
        }
      ]
    },
    {
      "title": "The Mind · Remembering a Friend",
      "alt": "The Mind · Remembering a Friend",
      "pages": [
        {
          "caption": "A memory of playing with a friend appears in the kitten’s mind.",
          "verse": "MN 148 · Six By Six — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 273):\nMind consciousness arises dependent on the mind and ideas. The meeting of the three is contact. Contact is a requirement for feeling.",
          "source": "https://suttacentral.net/mn148/en/sujato"
        },
        {
          "caption": "When the mind meets a mental object, mind consciousness arises dependent on them.",
          "verse": "MN 148 · Six By Six — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 273):\nMind consciousness arises dependent on the mind and ideas. The meeting of the three is contact. Contact is a requirement for feeling.",
          "source": "https://suttacentral.net/mn148/en/sujato"
        },
        {
          "caption": "Mind, object, and consciousness meet, like two hands coming together with a clap. This is contact.",
          "verse": "MN 148 · Six By Six — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 273):\nMind consciousness arises dependent on the mind and ideas. The meeting of the three is contact. Contact is a requirement for feeling.",
          "source": "https://suttacentral.net/mn148/en/sujato"
        },
        {
          "caption": "The picture in his mind brings warmth and happiness. This pleasant feeling has arisen from contact.",
          "verse": "SN 22.56 · Rounds of the Grasping Aggregates — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nAnd what is feeling? There are these six classes of feeling: feeling born of contact through the eye, ear, nose, tongue, body, and mind. This is called feeling.",
          "source": "https://suttacentral.net/sn22.56/en/sujato"
        },
        {
          "caption": "He quietly thinks, “That’s my best friend.” This recognizing and marking is perception.",
          "verse": "SN 22.56 · Rounds of the Grasping Aggregates — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nAnd what is perception? There are these six classes of perception: perceptions of sights, sounds, smells, tastes, touches, and ideas. This is called perception.",
          "source": "https://suttacentral.net/sn22.56/en/sujato"
        },
        {
          "caption": "Then he remembers that his friend has moved away, and that he cannot see the friend anymore.",
          "verse": "SN 22.56 · Rounds of the Grasping Aggregates — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nAnd what are choices? There are these six classes of intention: intention regarding sights, sounds, smells, tastes, touches, and ideas. These are called choices.",
          "source": "https://suttacentral.net/sn22.56/en/sujato"
        },
        {
          "caption": "Sadness rises in his heart, followed by the urge to cry.",
          "verse": "SN 22.56 · Rounds of the Grasping Aggregates — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nAnd what are choices? There are these six classes of intention: intention regarding sights, sounds, smells, tastes, touches, and ideas. These are called choices.",
          "source": "https://suttacentral.net/sn22.56/en/sujato"
        },
        {
          "caption": "These are choices: the impulses and activities that move the mind.",
          "verse": "SN 22.56 · Rounds of the Grasping Aggregates — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nAnd what are choices? There are these six classes of intention: intention regarding sights, sounds, smells, tastes, touches, and ideas. These are called choices.",
          "source": "https://suttacentral.net/sn22.56/en/sujato"
        },
        {
          "caption": "The drawback has arisen too.",
          "verse": "SN 22.57 · Seven Cases — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nThat form is impermanent, suffering, and perishable: this is its drawback.",
          "source": "https://suttacentral.net/sn22.57/en/sujato"
        },
        {
          "caption": "Form, feeling, perception, choices, and consciousness—the five grasping aggregates—are impermanent, suffering, and subject to change.",
          "verse": "SN 22.57 · Seven Cases — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nThat form is impermanent, suffering, and perishable: this is its drawback.",
          "source": "https://suttacentral.net/sn22.57/en/sujato"
        },
        {
          "caption": "When we cling, worry and distress arise.",
          "verse": "SN 22.57 · Seven Cases — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41):\nThat form is impermanent, suffering, and perishable: this is its drawback.",
          "source": "https://suttacentral.net/sn22.57/en/sujato"
        }
      ]
    },
    {
      "title": "Gratification · The Pleasure We Like",
      "alt": "Gratification · The Pleasure We Like",
      "pages": [
        {
          "caption": "The world comes knocking through six doors: eye, ear, nose, tongue, body, and mind.",
          "verse": "SN 22.57 · Seven Cases — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41; excerpt on form, repetitions abbreviated in this edition):\nThe pleasure and happiness that arise from form: this is its gratification.",
          "source": "https://suttacentral.net/sn22.57/en/sujato"
        },
        {
          "caption": "When we see, hear, smell, taste, touch, and think,",
          "verse": "SN 22.57 · Seven Cases — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41; excerpt on form, repetitions abbreviated in this edition):\nThe pleasure and happiness that arise from form: this is its gratification.",
          "source": "https://suttacentral.net/sn22.57/en/sujato"
        },
        {
          "caption": "the pleasure that arises dependent on form, feeling, perception, choices, and consciousness is called gratification. It draws us into craving and clinging.",
          "verse": "SN 22.57 · Seven Cases — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41; excerpt on form, repetitions abbreviated in this edition):\nThe pleasure and happiness that arise from form: this is its gratification.",
          "source": "https://suttacentral.net/sn22.57/en/sujato"
        }
      ]
    },
    {
      "title": "Drawback · Change and Clinging",
      "alt": "Drawback · Change and Clinging",
      "pages": [
        {
          "caption": "Form, feeling, perception, choices, and consciousness—the five grasping aggregates—are impermanent, suffering, and subject to change.",
          "verse": "SN 22.57 · Seven Cases — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41; excerpt on form, repetitions abbreviated in this edition):\nThat form is impermanent, suffering, and perishable: this is its drawback.",
          "source": "https://suttacentral.net/sn22.57/en/sujato"
        },
        {
          "caption": "This is their drawback. When we cling, worry and distress arise.",
          "verse": "SN 22.57 · Seven Cases — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41; excerpt on form, repetitions abbreviated in this edition):\nThat form is impermanent, suffering, and perishable: this is its drawback.",
          "source": "https://suttacentral.net/sn22.57/en/sujato"
        }
      ]
    },
    {
      "title": "Desire and Greed · What Binds the Heart",
      "alt": "Desire and Greed · What Binds the Heart",
      "pages": [
        {
          "caption": "The practicing kitten walks along the road.",
          "verse": "SN 35.232 · With Koṭṭhita — Bhikkhu Sujato, SuttaCentral (CC0; Pāli parallel to SA 250):\n“Reverend Koṭṭhita, the eye is not the fetter of sights, nor are sights the fetter of the eye. The fetter there is the desire and greed that arises from the pair of them.",
          "source": "https://suttacentral.net/sn35.232/en/sujato"
        },
        {
          "caption": "There are attractive passersby, dried fish in the fish shop, and banknotes on the ground. These things are not at fault.",
          "verse": "SN 35.232 · With Koṭṭhita — Bhikkhu Sujato, SuttaCentral (CC0; Pāli parallel to SA 250):\n“Reverend Koṭṭhita, the eye is not the fetter of sights, nor are sights the fetter of the eye. The fetter there is the desire and greed that arises from the pair of them.",
          "source": "https://suttacentral.net/sn35.232/en/sujato"
        },
        {
          "caption": "Our six sense faculties and the six objects outside do not bind each other by themselves.",
          "verse": "SN 35.232 · With Koṭṭhita — Bhikkhu Sujato, SuttaCentral (CC0; Pāli parallel to SA 250):\n“Reverend Koṭṭhita, the eye is not the fetter of sights, nor are sights the fetter of the eye. The fetter there is the desire and greed that arises from the pair of them.",
          "source": "https://suttacentral.net/sn35.232/en/sujato"
        },
        {
          "caption": "What binds them together is the desire and greed in the heart.",
          "verse": "SN 35.232 · With Koṭṭhita — Bhikkhu Sujato, SuttaCentral (CC0; Pāli parallel to SA 250):\n“Reverend Koṭṭhita, the eye is not the fetter of sights, nor are sights the fetter of the eye. The fetter there is the desire and greed that arises from the pair of them.",
          "source": "https://suttacentral.net/sn35.232/en/sujato"
        }
      ]
    },
    {
      "title": "Escape · Walking Freely",
      "alt": "Escape · Walking Freely",
      "pages": [
        {
          "caption": "Without desire and greed, a passerby is just a passerby, dried fish is just dried fish, and money is just money.",
          "verse": "SN 35.232 · With Koṭṭhita — Bhikkhu Sujato, SuttaCentral (CC0; Pāli parallel to SA 250):\n“Reverend Koṭṭhita, the eye is not the fetter of sights, nor are sights the fetter of the eye. The fetter there is the desire and greed that arises from the pair of them.",
          "source": "https://suttacentral.net/sn35.232/en/sujato"
        },
        {
          "caption": "Seeing is simply seeing; hearing is simply hearing; sensing is simply sensing. The mind does not cling.",
          "verse": "Ud 1.10 · With Bāhiya — Bhikkhu Sujato, SuttaCentral (CC0; excerpt):\n‘In the seen will be merely the seen; in the heard will be merely the heard; in the thought will be merely the thought; in the known will be merely the known.’",
          "source": "https://suttacentral.net/ud1.10/en/sujato"
        },
        {
          "caption": "As we learn to tame, let go of, and move beyond desire and greed, the heart becomes free. This is escape.",
          "verse": "SN 22.57 · Seven Cases — Bhikkhu Sujato, SuttaCentral (CC0; related Pāli teaching; cf. SA 41; excerpt on form, repetitions abbreviated in this edition):\nRemoving and giving up desire and greed for form: this is its escape.",
          "source": "https://suttacentral.net/sn22.57/en/sujato"
        }
      ]
    },
    {
      "title": "When the Sense Doors Are Unguarded",
      "alt": "When the Sense Doors Are Unguarded",
      "pages": [
        {
          "caption": "If we do not guard our sense doors,",
          "verse": "SN 35.230 · The Simile of the Angler — Bhikkhu Sujato, SuttaCentral (CC0; Pāli parallel to SA 245):\nThere are sights known by the eye, which are likable, desirable, agreeable, pleasant, sensual, and arousing. If a mendicant approves, welcomes, and keeps clinging to them, they’re called a mendicant who has swallowed Māra’s hook. They’ve met with tragedy and disaster, and the Wicked One can do with them what he wants.",
          "source": "https://suttacentral.net/sn35.230/en/sujato"
        },
        {
          "caption": "we become greedy for objects we like and angry at objects we dislike.",
          "verse": "SN 35.230 · The Simile of the Angler — Bhikkhu Sujato, SuttaCentral (CC0; Pāli parallel to SA 245):\nThere are sights known by the eye, which are likable, desirable, agreeable, pleasant, sensual, and arousing. If a mendicant approves, welcomes, and keeps clinging to them, they’re called a mendicant who has swallowed Māra’s hook. They’ve met with tragedy and disaster, and the Wicked One can do with them what he wants.",
          "source": "https://suttacentral.net/sn35.230/en/sujato"
        }
      ]
    },
    {
      "title": "Guarding the Sense Doors · The Station",
      "alt": "Guarding the Sense Doors · The Station",
      "pages": [
        {
          "caption": "If we guard our sense doors,",
          "verse": "SN 35.230 · The Simile of the Angler — Bhikkhu Sujato, SuttaCentral (CC0; Pāli parallel to SA 245):\nThere are sights known by the eye, which are likable, desirable, agreeable, pleasant, sensual, and arousing. If a mendicant doesn’t approve, welcome, and keep clinging to them, they’re called a mendicant who hasn’t swallowed Māra’s hook. They’ve broken the hook, destroyed it. They haven’t met with tragedy and disaster, and the Wicked One cannot do with them what he wants.",
          "source": "https://suttacentral.net/sn35.230/en/sujato"
        },
        {
          "caption": "we need not become greedy for objects we like, or angry at objects we dislike.",
          "verse": "SN 35.230 · The Simile of the Angler — Bhikkhu Sujato, SuttaCentral (CC0; Pāli parallel to SA 245):\nThere are sights known by the eye, which are likable, desirable, agreeable, pleasant, sensual, and arousing. If a mendicant doesn’t approve, welcome, and keep clinging to them, they’re called a mendicant who hasn’t swallowed Māra’s hook. They’ve broken the hook, destroyed it. They haven’t met with tragedy and disaster, and the Wicked One cannot do with them what he wants.",
          "source": "https://suttacentral.net/sn35.230/en/sujato"
        },
        {
          "caption": "We need not add the labels “I like this” and “I hate this.”",
          "verse": "SN 35.230 · The Simile of the Angler — Bhikkhu Sujato, SuttaCentral (CC0; Pāli parallel to SA 245):\nThere are sights known by the eye, which are likable, desirable, agreeable, pleasant, sensual, and arousing. If a mendicant doesn’t approve, welcome, and keep clinging to them, they’re called a mendicant who hasn’t swallowed Māra’s hook. They’ve broken the hook, destroyed it. They haven’t met with tragedy and disaster, and the Wicked One cannot do with them what he wants.",
          "source": "https://suttacentral.net/sn35.230/en/sujato"
        },
        {
          "caption": "Then we do not cling or become trapped. When we are not trapped, suffering comes to an end.",
          "verse": "SN 35.230 · The Simile of the Angler — Bhikkhu Sujato, SuttaCentral (CC0; Pāli parallel to SA 245):\nThere are sights known by the eye, which are likable, desirable, agreeable, pleasant, sensual, and arousing. If a mendicant doesn’t approve, welcome, and keep clinging to them, they’re called a mendicant who hasn’t swallowed Māra’s hook. They’ve broken the hook, destroyed it. They haven’t met with tragedy and disaster, and the Wicked One cannot do with them what he wants.",
          "source": "https://suttacentral.net/sn35.230/en/sujato"
        },
        {
          "caption": "A train arrives and leaves. We see it come without chasing it as it goes. The heart is not carried away.",
          "verse": "SN 35.230 · The Simile of the Angler — Bhikkhu Sujato, SuttaCentral (CC0; Pāli parallel to SA 245):\nThere are sights known by the eye, which are likable, desirable, agreeable, pleasant, sensual, and arousing. If a mendicant doesn’t approve, welcome, and keep clinging to them, they’re called a mendicant who hasn’t swallowed Māra’s hook. They’ve broken the hook, destroyed it. They haven’t met with tragedy and disaster, and the Wicked One cannot do with them what he wants.",
          "source": "https://suttacentral.net/sn35.230/en/sujato"
        }
      ]
    },
    {
      "title": "The Heart Sūtra",
      "heart": "When the Bodhisattva Avalokiteśvara was practicing the deep Perfection of Wisdom, he illuminated the five aggregates and saw that they are all empty, thus crossing beyond all suffering and distress.\nŚāriputra, form does not differ from emptiness; emptiness does not differ from form. Form is emptiness; emptiness is form. Feeling, perception, choices, and consciousness are also like this.\nŚāriputra, all phenomena have the mark of emptiness: not arising, not ceasing; not stained, not pure; not increasing, not decreasing. Therefore in emptiness there is no form, no feeling, perception, choices, or consciousness; no eye, ear, nose, tongue, body, or mind; no form, sound, smell, taste, touch, or mental object; no realm of the eye, up to no realm of mind-consciousness; no ignorance and no ending of ignorance, up to no aging and death and no ending of aging and death; no suffering, origin, cessation, or path; no knowledge and no attainment. With nothing to attain,\nthe Bodhisattva relies on the Perfection of Wisdom, and the mind has no hindrance. Without hindrance, there is no fear; far beyond upside-down dreams, reaching ultimate Nirvāṇa.\nAll Buddhas of the three times rely on the Perfection of Wisdom and attain unsurpassed, complete awakening.\nTherefore know that the Perfection of Wisdom is the great mantra, the radiant mantra, the unsurpassed mantra, the unequaled mantra, able to relieve all suffering—true and not false. So proclaim the mantra of the Perfection of Wisdom:\nGate, gate, pāragate, pārasaṃgate, bodhi svāhā.",
      "highlight": "no eye, ear, nose, tongue, body, or mind; no form, sound, smell, taste, touch, or mental object; no realm of the eye, up to no realm of mind-consciousness;",
      "pages": [
        {
          "caption": "In a poetic echo of these early Āgama and Pāli teachings—rather than overturning them—the later Mahāyāna Heart Sūtra speaks of “eye, ear, nose, tongue, body, and mind” and “form, sound, smell, taste, touch, and mental object.”",
          "verse": "",
          "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/"
        },
        {
          "caption": "These are the twelve sense fields we have learned about.",
          "verse": "",
          "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/"
        },
        {
          "caption": "“The realm of the eye, up to the realm of mind-consciousness” refers to the eighteen elements.",
          "verse": "",
          "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/"
        },
        {
          "caption": "Now that you return to the Heart Sūtra, does it speak to you in a new way?",
          "verse": "",
          "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/"
        }
      ]
    },
    {
      "title": "Closing · About This Picture Book",
      "pages": [
        {
          "caption": "This picture book is based on the Saṁyukta Āgama.\n\nThrough pictures and everyday language, we hope to bring the Buddha’s teachings closer to readers.\n\nA picture book must keep things brief, and cannot fully convey the depth of the original discourses.\n\nWe warmly encourage you to read the source texts and take time to discover the Buddha’s wisdom and compassion. For the Pāli parallels, see Bhikkhu Sujato’s translations on SuttaCentral; for the Chinese canon, see the original guide.\n\nMay this little book be a starting point on your journey into the scriptures.",
          "verse": "",
          "source": ""
        }
      ]
    }
  ],
  "ja": [
    {
      "title": "はじめに・私はだれ？",
      "pages": [
        {
          "caption": "あなたも、自分に問いかけたことはありませんか。\n「私はだれなのだろう？」\n「どうして楽しいときも、苦しいときもあるのだろう？」\n「どうして私の心はこんなに複雑で、つかまえにくいのだろう？」\nこの世界で、私たちはさまざまな感情や変化、悩みを経験します。\n悲しみや不安、失望から、逃げ出したくなることもあります。\nお釈迦さまは、このことをすでに見抜いていました。\nそして、苦しみは「私」についての思い違いから生まれると教えてくださいました。\nこの小さな絵本では、\n身近なお話と、お釈迦さまの経文を通して、\n少しずつ見つめていきます。\nこの「私」は、何から成り立っているのでしょう。\nどうすれば手放して、ほんとうの自由へと歩めるのでしょう。",
          "verse": "",
          "source": ""
        }
      ]
    },
    {
      "title": "六根・六境・六識",
      "alt": "六根・六境・六識",
      "pages": [
        {
          "caption": "私たちの体と心は、この世界へ通じる六つの扉がある家のようです。",
          "verse": "中部148『六つの六なるものの経』（漢訳『雑阿含経』第892経と同主題の六内処）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「眼の〔認識の〕場所であり、耳の〔認識の〕場所であり、鼻の〔認識の〕場所であり、舌の〔認識の〕場所であり、身の〔認識の〕場所であり、意の〔認識の〕場所です。」",
          "source": "https://suttacentral.net/mn148/jpn/kansai"
        },
        {
          "caption": "この六つの扉を「六根」、または「内六処」といいます。",
          "verse": "中部148『六つの六なるものの経』（漢訳『雑阿含経』第892経と同主題の六内処）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「眼の〔認識の〕場所であり、耳の〔認識の〕場所であり、鼻の〔認識の〕場所であり、舌の〔認識の〕場所であり、身の〔認識の〕場所であり、意の〔認識の〕場所です。」",
          "source": "https://suttacentral.net/mn148/jpn/kansai"
        },
        {
          "caption": "目、耳、鼻、舌、体、そして心のはたらきである「意」です。",
          "verse": "中部148『六つの六なるものの経』（漢訳『雑阿含経』第892経と同主題の六内処）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「眼の〔認識の〕場所であり、耳の〔認識の〕場所であり、鼻の〔認識の〕場所であり、舌の〔認識の〕場所であり、身の〔認識の〕場所であり、意の〔認識の〕場所です。」",
          "source": "https://suttacentral.net/mn148/jpn/kansai"
        },
        {
          "caption": "それぞれの扉の向こうには、対応する外の対象があります。「六境（六塵）」、または「外六処」です。",
          "verse": "中部148『六つの六なるものの経』（漢訳『雑阿含経』第198経の六外処に関連する教え）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「形態の〔認識の〕場所であり、音声の〔認識の〕場所であり、臭気の〔認識の〕場所であり、味感の〔認識の〕場所であり、感触の〔認識の〕場所であり、法（意の対象）の〔認識の〕場所です。」",
          "source": "https://suttacentral.net/mn148/jpn/kansai"
        },
        {
          "caption": "目に対応するのは「色」。目に見える形や色、景色です。",
          "verse": "中部148『六つの六なるものの経』（漢訳『雑阿含経』第198経の六外処に関連する教え）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「形態の〔認識の〕場所であり、音声の〔認識の〕場所であり、臭気の〔認識の〕場所であり、味感の〔認識の〕場所であり、感触の〔認識の〕場所であり、法（意の対象）の〔認識の〕場所です。」",
          "source": "https://suttacentral.net/mn148/jpn/kansai"
        },
        {
          "caption": "耳に対応するのは「声」。さまざまな音です。",
          "verse": "中部148『六つの六なるものの経』（漢訳『雑阿含経』第198経の六外処に関連する教え）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「形態の〔認識の〕場所であり、音声の〔認識の〕場所であり、臭気の〔認識の〕場所であり、味感の〔認識の〕場所であり、感触の〔認識の〕場所であり、法（意の対象）の〔認識の〕場所です。」",
          "source": "https://suttacentral.net/mn148/jpn/kansai"
        },
        {
          "caption": "鼻に対応するのは「香」。よいにおいや悪いにおい、その濃さや薄さです。",
          "verse": "中部148『六つの六なるものの経』（漢訳『雑阿含経』第198経の六外処に関連する教え）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「形態の〔認識の〕場所であり、音声の〔認識の〕場所であり、臭気の〔認識の〕場所であり、味感の〔認識の〕場所であり、感触の〔認識の〕場所であり、法（意の対象）の〔認識の〕場所です。」",
          "source": "https://suttacentral.net/mn148/jpn/kansai"
        },
        {
          "caption": "舌に対応するのは「味」。すっぱい、甘い、苦い、辛い、しょっぱいといった味です。",
          "verse": "中部148『六つの六なるものの経』（漢訳『雑阿含経』第198経の六外処に関連する教え）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「形態の〔認識の〕場所であり、音声の〔認識の〕場所であり、臭気の〔認識の〕場所であり、味感の〔認識の〕場所であり、感触の〔認識の〕場所であり、法（意の対象）の〔認識の〕場所です。」",
          "source": "https://suttacentral.net/mn148/jpn/kansai"
        },
        {
          "caption": "体に対応するのは「触」。冷たい、熱い、柔らかい、硬い、軽い、重いといった感触です。",
          "verse": "中部148『六つの六なるものの経』（漢訳『雑阿含経』第198経の六外処に関連する教え）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「形態の〔認識の〕場所であり、音声の〔認識の〕場所であり、臭気の〔認識の〕場所であり、味感の〔認識の〕場所であり、感触の〔認識の〕場所であり、法（意の対象）の〔認識の〕場所です。」",
          "source": "https://suttacentral.net/mn148/jpn/kansai"
        },
        {
          "caption": "ここまでの十一のもの、眼・耳・鼻・舌・身・意と色・声・香・味・触に含まれないものを「法」といいます。",
          "verse": "相応部35.23『一切の経』（漢訳『雑阿含経』第322経に関連する十二処の教え）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「まさしく、そして、眼であり、さらに、諸々の形態であり、そして、耳であり、さらに、諸々の音声であり、そして、鼻であり、さらに、諸々の臭気であり、そして舌であり、さらに、諸々の味感であり、そして、身であり、さらに、諸々の感触であり、そして、意であり、さらに、諸々の法（意の対象）です。比丘たちよ、これは、一切と説かれます。」",
          "source": "https://suttacentral.net/sn35.23/jpn/kansai"
        },
        {
          "caption": "たとえば記憶、思い、想像、夢、心の中の感覚なども「法」です。",
          "verse": "相応部35.23『一切の経』（漢訳『雑阿含経』第322経に関連する十二処の教え）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「まさしく、そして、眼であり、さらに、諸々の形態であり、そして、耳であり、さらに、諸々の音声であり、そして、鼻であり、さらに、諸々の臭気であり、そして舌であり、さらに、諸々の味感であり、そして、身であり、さらに、諸々の感触であり、そして、意であり、さらに、諸々の法（意の対象）です。比丘たちよ、これは、一切と説かれます。」",
          "source": "https://suttacentral.net/sn35.23/jpn/kansai"
        },
        {
          "caption": "六根が六境にふれることを縁として、「識」が生まれます。",
          "verse": "中部148『六つの六なるものの経』（漢訳『雑阿含経』第273経に関連する三事和合の教え）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「かつまた、眼を縁として、かつまた、諸々の形態を〔縁として〕、眼の識知〔作用〕が生起します。三つのものの接合は、接触です。」",
          "source": "https://suttacentral.net/mn148/jpn/kansai"
        },
        {
          "caption": "心の中の、気づいて知るスイッチが入るようなものです。",
          "verse": "中部148『六つの六なるものの経』（漢訳『雑阿含経』第273経に関連する三事和合の教え）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「かつまた、眼を縁として、かつまた、諸々の形態を〔縁として〕、眼の識知〔作用〕が生起します。三つのものの接合は、接触です。」",
          "source": "https://suttacentral.net/mn148/jpn/kansai"
        },
        {
          "caption": "たとえば、目と見えるものを縁として「眼識」が生まれます。",
          "verse": "中部148『六つの六なるものの経』（漢訳『雑阿含経』第273経に関連する三事和合の教え）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「かつまた、眼を縁として、かつまた、諸々の形態を〔縁として〕、眼の識知〔作用〕が生起します。三つのものの接合は、接触です。」",
          "source": "https://suttacentral.net/mn148/jpn/kansai"
        },
        {
          "caption": "耳と音を縁として「耳識」が生まれます。",
          "verse": "中部148『六つの六なるものの経』（漢訳『雑阿含経』第273経に関連する三事和合の教え）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「かつまた、眼を縁として、かつまた、諸々の形態を〔縁として〕、眼の識知〔作用〕が生起します。三つのものの接合は、接触です。」",
          "source": "https://suttacentral.net/mn148/jpn/kansai"
        },
        {
          "caption": "ほかも同じです。鼻識、舌識、身識、意識があります。",
          "verse": "中部148『六つの六なるものの経』（漢訳『雑阿含経』第273経に関連する三事和合の教え）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「かつまた、眼を縁として、かつまた、諸々の形態を〔縁として〕、眼の識知〔作用〕が生起します。三つのものの接合は、接触です。」",
          "source": "https://suttacentral.net/mn148/jpn/kansai"
        },
        {
          "caption": "この六つの識によって、私たちは「何が見えたのだろう？」と見分けます。",
          "verse": "中部148『六つの六なるものの経』（漢訳『雑阿含経』第273経に関連する三事和合の教え）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「かつまた、眼を縁として、かつまた、諸々の形態を〔縁として〕、眼の識知〔作用〕が生起します。三つのものの接合は、接触です。」",
          "source": "https://suttacentral.net/mn148/jpn/kansai"
        },
        {
          "caption": "「何が聞こえたのだろう？」「心にどんな思いが浮かんだのだろう？」と知るのです。",
          "verse": "中部148『六つの六なるものの経』（漢訳『雑阿含経』第273経に関連する三事和合の教え）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「かつまた、眼を縁として、かつまた、諸々の形態を〔縁として〕、眼の識知〔作用〕が生起します。三つのものの接合は、接触です。」",
          "source": "https://suttacentral.net/mn148/jpn/kansai"
        },
        {
          "caption": "お釈迦さまは、六根・六境・六識を合わせて「十八界」と説いています。",
          "verse": "相応部14.1『界域の種々なることの経』（漢訳『雑阿含経』第455経の十八界に関連する教え）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「眼の界域（眼界）であり、形態の界域（色界）であり、眼の識知〔作用〕の界域（眼識界）であり、耳の界域（耳界）であり、音声の界域（声界）であり、耳の識知〔作用〕の界域（耳識界）であり、鼻の界域（鼻界）であり、臭気の界域（香界）であり、鼻の識知〔作用〕の界域（鼻識界）であり、舌の界域（舌界）であり、味感の界域（味界）であり、舌の識知〔作用〕の界域（舌識界）であり、身の界域（身界）であり、感触（触・所触）の界域（触界）であり、身の識知〔作用〕の界域（身識界）であり、意の界域（意界）であり、法（意の対象）の界域（法界）であり、意の識知〔作用〕の界域（意識界）です。」",
          "source": "https://suttacentral.net/sn14.1/jpn/kansai"
        }
      ]
    },
    {
      "title": "眼処・スマートフォンを見る",
      "alt": "眼処・スマートフォンを見る",
      "pages": [
        {
          "caption": "子ねこの目に、スマートフォンのアニメが映りました。なんてきれいで、おもしろいのでしょう。",
          "verse": "中部148『六つの六なるものの経』（漢訳『雑阿含経』第273経に関連する触と受の教え）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「かつまた、眼を縁として、かつまた、諸々の形態を〔縁として〕、眼の識知〔作用〕が生起します。三つのものの接合は、接触です。接触という縁あることから、感受があります。」",
          "source": "https://suttacentral.net/mn148/jpn/kansai"
        },
        {
          "caption": "目が外の形や色に出会うことを縁として、眼識が生まれます。",
          "verse": "中部148『六つの六なるものの経』（漢訳『雑阿含経』第273経に関連する触と受の教え）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「かつまた、眼を縁として、かつまた、諸々の形態を〔縁として〕、眼の識知〔作用〕が生起します。三つのものの接合は、接触です。接触という縁あることから、感受があります。」",
          "source": "https://suttacentral.net/mn148/jpn/kansai"
        },
        {
          "caption": "目と見えるものと識が出会うことを「触」といいます。両手を合わせると音が出るようなものです。",
          "verse": "中部148『六つの六なるものの経』（漢訳『雑阿含経』第273経に関連する触と受の教え）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「かつまた、眼を縁として、かつまた、諸々の形態を〔縁として〕、眼の識知〔作用〕が生起します。三つのものの接合は、接触です。接触という縁あることから、感受があります。」",
          "source": "https://suttacentral.net/mn148/jpn/kansai"
        },
        {
          "caption": "子ねこはうれしくなり、体もほっとゆるみました。これが、ふれ合いから生まれる楽しい「受（感受）」です。",
          "verse": "相応部22.56『執取の遍き転起の経』（漢訳『雑阿含経』第41経に対応する感受の分類）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、では、どのようなものが、感受〔作用〕なのですか。比丘たちよ、これらの六つの感受の体系があります。眼の接触から生じる感受であり、耳の接触から生じる感受であり、鼻の接触から生じる感受であり、舌の接触から生じる感受であり、身の接触から生じる感受であり、意の接触から生じる感受です。比丘たちよ、これは、感受〔作用〕と説かれます。」",
          "source": "https://suttacentral.net/sn22.56/jpn/kansai"
        },
        {
          "caption": "子ねこにはわかりました。「大好きなアニメのヒーローだ！」",
          "verse": "相応部22.56『執取の遍き転起の経』（漢訳『雑阿含経』第41経に対応する想の分類）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、では、どのようなものが、表象〔作用〕なのですか。比丘たちよ、これらの六つの表象の体系があります。形態の表象であり、音声の表象であり、臭気の表象であり、味感の表象であり、感触の表象であり、法（意の対象）の表象です。比丘たちよ、これは、表象〔作用〕と説かれます。」",
          "source": "https://suttacentral.net/sn22.56/jpn/kansai"
        },
        {
          "caption": "このように特徴をとらえるはたらきが「想」です。",
          "verse": "相応部22.56『執取の遍き転起の経』（漢訳『雑阿含経』第41経に対応する想の分類）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、では、どのようなものが、表象〔作用〕なのですか。比丘たちよ、これらの六つの表象の体系があります。形態の表象であり、音声の表象であり、臭気の表象であり、味感の表象であり、感触の表象であり、法（意の対象）の表象です。比丘たちよ、これは、表象〔作用〕と説かれます。」",
          "source": "https://suttacentral.net/sn22.56/jpn/kansai"
        },
        {
          "caption": "子ねこは次のお話も見たくてたまりません。指で何度も画面を押し、心もくっつきはじめました。",
          "verse": "相応部22.56『執取の遍き転起の経』（漢訳『雑阿含経』第41経に対応する行の分類）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、では、どのようなものが、諸々の形成〔作用〕なのですか。比丘たちよ、これらの六つの思欲の体系があります。形態の思欲であり、音声の思欲であり、臭気の思欲であり、味感の思欲であり、感触の思欲であり、法（意の対象）の思欲です。比丘たちよ、これらは、諸々の形成〔作用〕と説かれます。」",
          "source": "https://suttacentral.net/sn22.56/jpn/kansai"
        },
        {
          "caption": "これが「行」、心の中で私たちを動かすはたらきです。",
          "verse": "相応部22.56『執取の遍き転起の経』（漢訳『雑阿含経』第41経に対応する行の分類）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、では、どのようなものが、諸々の形成〔作用〕なのですか。比丘たちよ、これらの六つの思欲の体系があります。形態の思欲であり、音声の思欲であり、臭気の思欲であり、味感の思欲であり、感触の思欲であり、法（意の対象）の思欲です。比丘たちよ、これらは、諸々の形成〔作用〕と説かれます。」",
          "source": "https://suttacentral.net/sn22.56/jpn/kansai"
        },
        {
          "caption": "でも、ずっと見つづけられないと、いらいらしてきます。そこに「過患」が現れました。",
          "verse": "相応部22.57『七つの状況の経』（漢訳『雑阿含経』第41経に関連する、色の過患）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「すなわち、形態が、無常であり、苦痛であり、変化の法（性質）であるのは、これは、形態の危険です。」",
          "source": "https://suttacentral.net/sn22.57/jpn/kansai"
        },
        {
          "caption": "五取蘊の色・受・想・行・識は、無常で、苦があり、変わっていくものだからです。",
          "verse": "相応部22.57『七つの状況の経』（漢訳『雑阿含経』第41経に関連する、色の過患）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「すなわち、形態が、無常であり、苦痛であり、変化の法（性質）であるのは、これは、形態の危険です。」",
          "source": "https://suttacentral.net/sn22.57/jpn/kansai"
        },
        {
          "caption": "執着すると、憂いや悩みが生まれます。",
          "verse": "相応部22.57『七つの状況の経』（漢訳『雑阿含経』第41経に関連する、色の過患）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「すなわち、形態が、無常であり、苦痛であり、変化の法（性質）であるのは、これは、形態の危険です。」",
          "source": "https://suttacentral.net/sn22.57/jpn/kansai"
        }
      ]
    },
    {
      "title": "耳処・先生のほめ言葉",
      "alt": "耳処・先生のほめ言葉",
      "pages": [
        {
          "caption": "子ねこは授業で勇気を出して手を挙げ、質問に答えました。先生は笑顔で「今日はよくできましたね！」と言いました。",
          "verse": "中部148『六つの六なるものの経』（漢訳『雑阿含経』第273経に関連する触と受の教え）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「かつまた、耳を縁として、かつまた、諸々の音声を〔縁として〕、耳の識知〔作用〕が生起します。三つのものの接合は、接触です。接触という縁あることから、感受があります。」",
          "source": "https://suttacentral.net/mn148/jpn/kansai"
        },
        {
          "caption": "そのほめ言葉に、子ねこの目は輝き、心もぽかぽかしました。",
          "verse": "中部148『六つの六なるものの経』（漢訳『雑阿含経』第273経に関連する触と受の教え）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「かつまた、耳を縁として、かつまた、諸々の音声を〔縁として〕、耳の識知〔作用〕が生起します。三つのものの接合は、接触です。接触という縁あることから、感受があります。」",
          "source": "https://suttacentral.net/mn148/jpn/kansai"
        },
        {
          "caption": "耳が外の音に出会うことを縁として、耳識が生まれます。",
          "verse": "中部148『六つの六なるものの経』（漢訳『雑阿含経』第273経に関連する触と受の教え）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「かつまた、耳を縁として、かつまた、諸々の音声を〔縁として〕、耳の識知〔作用〕が生起します。三つのものの接合は、接触です。接触という縁あることから、感受があります。」",
          "source": "https://suttacentral.net/mn148/jpn/kansai"
        },
        {
          "caption": "耳と音と識が出会うことを「触」といいます。両手を合わせると音が出るようなものです。",
          "verse": "中部148『六つの六なるものの経』（漢訳『雑阿含経』第273経に関連する触と受の教え）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「かつまた、耳を縁として、かつまた、諸々の音声を〔縁として〕、耳の識知〔作用〕が生起します。三つのものの接合は、接触です。接触という縁あることから、感受があります。」",
          "source": "https://suttacentral.net/mn148/jpn/kansai"
        },
        {
          "caption": "先生にほめられて、子ねこはとてもうれしくなりました。",
          "verse": "相応部22.56『執取の遍き転起の経』（漢訳『雑阿含経』第41経に対応する感受の分類）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、では、どのようなものが、感受〔作用〕なのですか。比丘たちよ、これらの六つの感受の体系があります。眼の接触から生じる感受であり、耳の接触から生じる感受であり、鼻の接触から生じる感受であり、舌の接触から生じる感受であり、身の接触から生じる感受であり、意の接触から生じる感受です。比丘たちよ、これは、感受〔作用〕と説かれます。」",
          "source": "https://suttacentral.net/sn22.56/jpn/kansai"
        },
        {
          "caption": "これが、ふれ合いから生まれる楽しい「受（感受）」です。",
          "verse": "相応部22.56『執取の遍き転起の経』（漢訳『雑阿含経』第41経に対応する感受の分類）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、では、どのようなものが、感受〔作用〕なのですか。比丘たちよ、これらの六つの感受の体系があります。眼の接触から生じる感受であり、耳の接触から生じる感受であり、鼻の接触から生じる感受であり、舌の接触から生じる感受であり、身の接触から生じる感受であり、意の接触から生じる感受です。比丘たちよ、これは、感受〔作用〕と説かれます。」",
          "source": "https://suttacentral.net/sn22.56/jpn/kansai"
        },
        {
          "caption": "子ねこは思いました。「先生は、きっと私のことが大好きなんだ！」",
          "verse": "相応部22.56『執取の遍き転起の経』（漢訳『雑阿含経』第41経に対応する想の分類）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、では、どのようなものが、表象〔作用〕なのですか。比丘たちよ、これらの六つの表象の体系があります。形態の表象であり、音声の表象であり、臭気の表象であり、味感の表象であり、感触の表象であり、法（意の対象）の表象です。比丘たちよ、これは、表象〔作用〕と説かれます。」",
          "source": "https://suttacentral.net/sn22.56/jpn/kansai"
        },
        {
          "caption": "このように特徴をとらえるはたらきが「想」です。",
          "verse": "相応部22.56『執取の遍き転起の経』（漢訳『雑阿含経』第41経に対応する想の分類）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、では、どのようなものが、表象〔作用〕なのですか。比丘たちよ、これらの六つの表象の体系があります。形態の表象であり、音声の表象であり、臭気の表象であり、味感の表象であり、感触の表象であり、法（意の対象）の表象です。比丘たちよ、これは、表象〔作用〕と説かれます。」",
          "source": "https://suttacentral.net/sn22.56/jpn/kansai"
        },
        {
          "caption": "子ねこは、先生がいつも自分をほめてくれることを期待しはじめました。",
          "verse": "相応部22.56『執取の遍き転起の経』（漢訳『雑阿含経』第41経に対応する行の分類）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、では、どのようなものが、諸々の形成〔作用〕なのですか。比丘たちよ、これらの六つの思欲の体系があります。形態の思欲であり、音声の思欲であり、臭気の思欲であり、味感の思欲であり、感触の思欲であり、法（意の対象）の思欲です。比丘たちよ、これらは、諸々の形成〔作用〕と説かれます。」",
          "source": "https://suttacentral.net/sn22.56/jpn/kansai"
        },
        {
          "caption": "これが「行」、心の中で私たちを動かすはたらきです。",
          "verse": "相応部22.56『執取の遍き転起の経』（漢訳『雑阿含経』第41経に対応する行の分類）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、では、どのようなものが、諸々の形成〔作用〕なのですか。比丘たちよ、これらの六つの思欲の体系があります。形態の思欲であり、音声の思欲であり、臭気の思欲であり、味感の思欲であり、感触の思欲であり、法（意の対象）の思欲です。比丘たちよ、これらは、諸々の形成〔作用〕と説かれます。」",
          "source": "https://suttacentral.net/sn22.56/jpn/kansai"
        },
        {
          "caption": "次の日、よそ見をして先生に注意されると、子ねこの心はしゅんとしました。",
          "verse": "相応部22.57『七つの状況の経』（漢訳『雑阿含経』第41経に関連する、色の過患）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「すなわち、形態が、無常であり、苦痛であり、変化の法（性質）であるのは、これは、形態の危険です。」",
          "source": "https://suttacentral.net/sn22.57/jpn/kansai"
        },
        {
          "caption": "「先生は、もう私のことが好きではないのかな？」。そこに「過患」が現れました。",
          "verse": "相応部22.57『七つの状況の経』（漢訳『雑阿含経』第41経に関連する、色の過患）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「すなわち、形態が、無常であり、苦痛であり、変化の法（性質）であるのは、これは、形態の危険です。」",
          "source": "https://suttacentral.net/sn22.57/jpn/kansai"
        },
        {
          "caption": "五取蘊の色・受・想・行・識は、無常で、苦があり、変わっていくものだからです。",
          "verse": "相応部22.57『七つの状況の経』（漢訳『雑阿含経』第41経に関連する、色の過患）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「すなわち、形態が、無常であり、苦痛であり、変化の法（性質）であるのは、これは、形態の危険です。」",
          "source": "https://suttacentral.net/sn22.57/jpn/kansai"
        },
        {
          "caption": "執着すると、憂いや悩みが生まれます。",
          "verse": "相応部22.57『七つの状況の経』（漢訳『雑阿含経』第41経に関連する、色の過患）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「すなわち、形態が、無常であり、苦痛であり、変化の法（性質）であるのは、これは、形態の危険です。」",
          "source": "https://suttacentral.net/sn22.57/jpn/kansai"
        }
      ]
    },
    {
      "title": "鼻処・花の香り",
      "alt": "鼻処・花の香り",
      "pages": [
        {
          "caption": "子ねこが庭に入ると、花の香りがしました。",
          "verse": "中部148『六つの六なるものの経』（漢訳『雑阿含経』第273経に関連する触と受の教え）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「かつまた、鼻を縁として、かつまた、諸々の臭気を〔縁として〕、鼻の識知〔作用〕が生起します。三つのものの接合は、接触です。接触という縁あることから、感受があります。」",
          "source": "https://suttacentral.net/mn148/jpn/kansai"
        },
        {
          "caption": "鼻が外のにおいに出会うことを縁として、鼻識が生まれます。",
          "verse": "中部148『六つの六なるものの経』（漢訳『雑阿含経』第273経に関連する触と受の教え）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「かつまた、鼻を縁として、かつまた、諸々の臭気を〔縁として〕、鼻の識知〔作用〕が生起します。三つのものの接合は、接触です。接触という縁あることから、感受があります。」",
          "source": "https://suttacentral.net/mn148/jpn/kansai"
        },
        {
          "caption": "鼻とにおいと識が出会うことを「触」といいます。両手を合わせると音が出るようなものです。",
          "verse": "中部148『六つの六なるものの経』（漢訳『雑阿含経』第273経に関連する触と受の教え）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「かつまた、鼻を縁として、かつまた、諸々の臭気を〔縁として〕、鼻の識知〔作用〕が生起します。三つのものの接合は、接触です。接触という縁あることから、感受があります。」",
          "source": "https://suttacentral.net/mn148/jpn/kansai"
        },
        {
          "caption": "花の香りに、子ねこは心地よくなりました。これが、ふれ合いから生まれる楽しい「受（感受）」です。",
          "verse": "相応部22.56『執取の遍き転起の経』（漢訳『雑阿含経』第41経に対応する感受の分類）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、では、どのようなものが、感受〔作用〕なのですか。比丘たちよ、これらの六つの感受の体系があります。眼の接触から生じる感受であり、耳の接触から生じる感受であり、鼻の接触から生じる感受であり、舌の接触から生じる感受であり、身の接触から生じる感受であり、意の接触から生じる感受です。比丘たちよ、これは、感受〔作用〕と説かれます。」",
          "source": "https://suttacentral.net/sn22.56/jpn/kansai"
        },
        {
          "caption": "子ねこは思いました。「大好きな香りだ！」。このように特徴をとらえるはたらきが「想」です。",
          "verse": "相応部22.56『執取の遍き転起の経』（漢訳『雑阿含経』第41経に対応する想の分類）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、では、どのようなものが、表象〔作用〕なのですか。比丘たちよ、これらの六つの表象の体系があります。形態の表象であり、音声の表象であり、臭気の表象であり、味感の表象であり、感触の表象であり、法（意の対象）の表象です。比丘たちよ、これは、表象〔作用〕と説かれます。」",
          "source": "https://suttacentral.net/sn22.56/jpn/kansai"
        },
        {
          "caption": "子ねこは、あしたも庭に来て、この香りをかぎたいと願いました。",
          "verse": "相応部22.56『執取の遍き転起の経』（漢訳『雑阿含経』第41経に対応する行の分類）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、では、どのようなものが、諸々の形成〔作用〕なのですか。比丘たちよ、これらの六つの思欲の体系があります。形態の思欲であり、音声の思欲であり、臭気の思欲であり、味感の思欲であり、感触の思欲であり、法（意の対象）の思欲です。比丘たちよ、これらは、諸々の形成〔作用〕と説かれます。」",
          "source": "https://suttacentral.net/sn22.56/jpn/kansai"
        },
        {
          "caption": "これが「行」、心の中で私たちを動かすはたらきです。",
          "verse": "相応部22.56『執取の遍き転起の経』（漢訳『雑阿含経』第41経に対応する行の分類）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、では、どのようなものが、諸々の形成〔作用〕なのですか。比丘たちよ、これらの六つの思欲の体系があります。形態の思欲であり、音声の思欲であり、臭気の思欲であり、味感の思欲であり、感触の思欲であり、法（意の対象）の思欲です。比丘たちよ、これらは、諸々の形成〔作用〕と説かれます。」",
          "source": "https://suttacentral.net/sn22.56/jpn/kansai"
        },
        {
          "caption": "次の日に来ると、花はしおれ、香りはなくなっていました。",
          "verse": "相応部22.57『七つの状況の経』（漢訳『雑阿含経』第41経に関連する、色の過患）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「すなわち、形態が、無常であり、苦痛であり、変化の法（性質）であるのは、これは、形態の危険です。」",
          "source": "https://suttacentral.net/sn22.57/jpn/kansai"
        },
        {
          "caption": "子ねこは悲しくなりました。そこに「過患」が現れました。",
          "verse": "相応部22.57『七つの状況の経』（漢訳『雑阿含経』第41経に関連する、色の過患）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「すなわち、形態が、無常であり、苦痛であり、変化の法（性質）であるのは、これは、形態の危険です。」",
          "source": "https://suttacentral.net/sn22.57/jpn/kansai"
        },
        {
          "caption": "五取蘊の色・受・想・行・識は、無常で、苦があり、変わっていくものだからです。",
          "verse": "相応部22.57『七つの状況の経』（漢訳『雑阿含経』第41経に関連する、色の過患）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「すなわち、形態が、無常であり、苦痛であり、変化の法（性質）であるのは、これは、形態の危険です。」",
          "source": "https://suttacentral.net/sn22.57/jpn/kansai"
        },
        {
          "caption": "執着すると、憂いや悩みが生まれます。",
          "verse": "相応部22.57『七つの状況の経』（漢訳『雑阿含経』第41経に関連する、色の過患）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「すなわち、形態が、無常であり、苦痛であり、変化の法（性質）であるのは、これは、形態の危険です。」",
          "source": "https://suttacentral.net/sn22.57/jpn/kansai"
        }
      ]
    },
    {
      "title": "舌処・いちごのケーキ",
      "alt": "舌処・いちごのケーキ",
      "pages": [
        {
          "caption": "台所に入った子ねこは、テーブルのいちごのケーキを見つけ、うれしくなってひと口なめました。",
          "verse": "中部148『六つの六なるものの経』（漢訳『雑阿含経』第273経に関連する触と受の教え）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「かつまた、舌を縁として、かつまた、諸々の味感を〔縁として〕、舌の識知〔作用〕が生起します。三つのものの接合は、接触です。接触という縁あることから、感受があります。」",
          "source": "https://suttacentral.net/mn148/jpn/kansai"
        },
        {
          "caption": "舌が外の味に出会うことを縁として、舌識が生まれます。",
          "verse": "中部148『六つの六なるものの経』（漢訳『雑阿含経』第273経に関連する触と受の教え）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「かつまた、舌を縁として、かつまた、諸々の味感を〔縁として〕、舌の識知〔作用〕が生起します。三つのものの接合は、接触です。接触という縁あることから、感受があります。」",
          "source": "https://suttacentral.net/mn148/jpn/kansai"
        },
        {
          "caption": "舌と味と識が出会うことを「触」といいます。両手を合わせると音が出るようなものです。",
          "verse": "中部148『六つの六なるものの経』（漢訳『雑阿含経』第273経に関連する触と受の教え）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「かつまた、舌を縁として、かつまた、諸々の味感を〔縁として〕、舌の識知〔作用〕が生起します。三つのものの接合は、接触です。接触という縁あることから、感受があります。」",
          "source": "https://suttacentral.net/mn148/jpn/kansai"
        },
        {
          "caption": "甘い味に、子ねこは気持ちよさそうに目を細めました。これが、ふれ合いから生まれる楽しい「受（感受）」です。",
          "verse": "相応部22.56『執取の遍き転起の経』（漢訳『雑阿含経』第41経に対応する感受の分類）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、では、どのようなものが、感受〔作用〕なのですか。比丘たちよ、これらの六つの感受の体系があります。眼の接触から生じる感受であり、耳の接触から生じる感受であり、鼻の接触から生じる感受であり、舌の接触から生じる感受であり、身の接触から生じる感受であり、意の接触から生じる感受です。比丘たちよ、これは、感受〔作用〕と説かれます。」",
          "source": "https://suttacentral.net/sn22.56/jpn/kansai"
        },
        {
          "caption": "心の中に、いちごの輝く姿が浮かびました。「大好きないちごの味だ！」。このように特徴をとらえるはたらきが「想」です。",
          "verse": "相応部22.56『執取の遍き転起の経』（漢訳『雑阿含経』第41経に対応する想の分類）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、では、どのようなものが、表象〔作用〕なのですか。比丘たちよ、これらの六つの表象の体系があります。形態の表象であり、音声の表象であり、臭気の表象であり、味感の表象であり、感触の表象であり、法（意の対象）の表象です。比丘たちよ、これは、表象〔作用〕と説かれます。」",
          "source": "https://suttacentral.net/sn22.56/jpn/kansai"
        },
        {
          "caption": "子ねこは、あしたもいちごのケーキをひと口食べたいと願いました。",
          "verse": "相応部22.56『執取の遍き転起の経』（漢訳『雑阿含経』第41経に対応する行の分類）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、では、どのようなものが、諸々の形成〔作用〕なのですか。比丘たちよ、これらの六つの思欲の体系があります。形態の思欲であり、音声の思欲であり、臭気の思欲であり、味感の思欲であり、感触の思欲であり、法（意の対象）の思欲です。比丘たちよ、これらは、諸々の形成〔作用〕と説かれます。」",
          "source": "https://suttacentral.net/sn22.56/jpn/kansai"
        },
        {
          "caption": "これが「行」、心の中で私たちを動かすはたらきです。",
          "verse": "相応部22.56『執取の遍き転起の経』（漢訳『雑阿含経』第41経に対応する行の分類）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、では、どのようなものが、諸々の形成〔作用〕なのですか。比丘たちよ、これらの六つの思欲の体系があります。形態の思欲であり、音声の思欲であり、臭気の思欲であり、味感の思欲であり、感触の思欲であり、法（意の対象）の思欲です。比丘たちよ、これらは、諸々の形成〔作用〕と説かれます。」",
          "source": "https://suttacentral.net/sn22.56/jpn/kansai"
        },
        {
          "caption": "次の日、ケーキはなくなり、お皿だけが残っていました。",
          "verse": "相応部22.57『七つの状況の経』（漢訳『雑阿含経』第41経に関連する、色の過患）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「すなわち、形態が、無常であり、苦痛であり、変化の法（性質）であるのは、これは、形態の危険です。」",
          "source": "https://suttacentral.net/sn22.57/jpn/kansai"
        },
        {
          "caption": "子ねこは怒って毛を逆立てました。「どうして私の分を残してくれなかったの？」。そこに「過患」が現れました。",
          "verse": "相応部22.57『七つの状況の経』（漢訳『雑阿含経』第41経に関連する、色の過患）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「すなわち、形態が、無常であり、苦痛であり、変化の法（性質）であるのは、これは、形態の危険です。」",
          "source": "https://suttacentral.net/sn22.57/jpn/kansai"
        },
        {
          "caption": "五取蘊の色・受・想・行・識は、無常で、苦があり、変わっていくものだからです。",
          "verse": "相応部22.57『七つの状況の経』（漢訳『雑阿含経』第41経に関連する、色の過患）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「すなわち、形態が、無常であり、苦痛であり、変化の法（性質）であるのは、これは、形態の危険です。」",
          "source": "https://suttacentral.net/sn22.57/jpn/kansai"
        },
        {
          "caption": "執着すると、憂いや悩みが生まれます。",
          "verse": "相応部22.57『七つの状況の経』（漢訳『雑阿含経』第41経に関連する、色の過患）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「すなわち、形態が、無常であり、苦痛であり、変化の法（性質）であるのは、これは、形態の危険です。」",
          "source": "https://suttacentral.net/sn22.57/jpn/kansai"
        }
      ]
    },
    {
      "title": "身処・温かなふれ合い",
      "alt": "身処・温かなふれ合い",
      "pages": [
        {
          "caption": "おばあさんは、ひざの上の小さな灰色のねこをそっとなでました。ふわふわの感触が手を温めます。",
          "verse": "中部148『六つの六なるものの経』（漢訳『雑阿含経』第273経に関連する触と受の教え）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「かつまた、身を縁として、かつまた、諸々の感触を〔縁として〕、身の識知〔作用〕が生起します。三つのものの接合は、接触です。接触という縁あることから、感受があります。」",
          "source": "https://suttacentral.net/mn148/jpn/kansai"
        },
        {
          "caption": "体が外のふれられるものに出会うことを縁として、身識が生まれます。",
          "verse": "中部148『六つの六なるものの経』（漢訳『雑阿含経』第273経に関連する触と受の教え）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「かつまた、身を縁として、かつまた、諸々の感触を〔縁として〕、身の識知〔作用〕が生起します。三つのものの接合は、接触です。接触という縁あることから、感受があります。」",
          "source": "https://suttacentral.net/mn148/jpn/kansai"
        },
        {
          "caption": "体とふれられるものと識が出会うことを「触（接触）」といいます。両手を合わせると音が出るようなものです。",
          "verse": "中部148『六つの六なるものの経』（漢訳『雑阿含経』第273経に関連する触と受の教え）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「かつまた、身を縁として、かつまた、諸々の感触を〔縁として〕、身の識知〔作用〕が生起します。三つのものの接合は、接触です。接触という縁あることから、感受があります。」",
          "source": "https://suttacentral.net/mn148/jpn/kansai"
        },
        {
          "caption": "なでていると、おばあさんの心に静けさと喜びが満ちてきました。",
          "verse": "相応部22.56『執取の遍き転起の経』（漢訳『雑阿含経』第41経に対応する感受の分類）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、では、どのようなものが、感受〔作用〕なのですか。比丘たちよ、これらの六つの感受の体系があります。眼の接触から生じる感受であり、耳の接触から生じる感受であり、鼻の接触から生じる感受であり、舌の接触から生じる感受であり、身の接触から生じる感受であり、意の接触から生じる感受です。比丘たちよ、これは、感受〔作用〕と説かれます。」",
          "source": "https://suttacentral.net/sn22.56/jpn/kansai"
        },
        {
          "caption": "これが、ふれ合いから生まれる楽しい「受（感受）」です。",
          "verse": "相応部22.56『執取の遍き転起の経』（漢訳『雑阿含経』第41経に対応する感受の分類）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、では、どのようなものが、感受〔作用〕なのですか。比丘たちよ、これらの六つの感受の体系があります。眼の接触から生じる感受であり、耳の接触から生じる感受であり、鼻の接触から生じる感受であり、舌の接触から生じる感受であり、身の接触から生じる感受であり、意の接触から生じる感受です。比丘たちよ、これは、感受〔作用〕と説かれます。」",
          "source": "https://suttacentral.net/sn22.56/jpn/kansai"
        },
        {
          "caption": "おばあさんは思いました。「この子の柔らかい毛をなでるのが、いちばん好き」",
          "verse": "相応部22.56『執取の遍き転起の経』（漢訳『雑阿含経』第41経に対応する想の分類）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、では、どのようなものが、表象〔作用〕なのですか。比丘たちよ、これらの六つの表象の体系があります。形態の表象であり、音声の表象であり、臭気の表象であり、味感の表象であり、感触の表象であり、法（意の対象）の表象です。比丘たちよ、これは、表象〔作用〕と説かれます。」",
          "source": "https://suttacentral.net/sn22.56/jpn/kansai"
        },
        {
          "caption": "手ざわりは、記憶の中の目印になりました。このように特徴をとらえるはたらきが「想」です。",
          "verse": "相応部22.56『執取の遍き転起の経』（漢訳『雑阿含経』第41経に対応する想の分類）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、では、どのようなものが、表象〔作用〕なのですか。比丘たちよ、これらの六つの表象の体系があります。形態の表象であり、音声の表象であり、臭気の表象であり、味感の表象であり、感触の表象であり、法（意の対象）の表象です。比丘たちよ、これは、表象〔作用〕と説かれます。」",
          "source": "https://suttacentral.net/sn22.56/jpn/kansai"
        },
        {
          "caption": "おばあさんは、毎日そばにいてくれる灰色のねこの温もりに、少しずつ慣れていきました。",
          "verse": "相応部22.56『執取の遍き転起の経』（漢訳『雑阿含経』第41経に対応する行の分類）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、では、どのようなものが、諸々の形成〔作用〕なのですか。比丘たちよ、これらの六つの思欲の体系があります。形態の思欲であり、音声の思欲であり、臭気の思欲であり、味感の思欲であり、感触の思欲であり、法（意の対象）の思欲です。比丘たちよ、これらは、諸々の形成〔作用〕と説かれます。」",
          "source": "https://suttacentral.net/sn22.56/jpn/kansai"
        },
        {
          "caption": "これが「行」、心の中で私たちを動かすはたらきです。",
          "verse": "相応部22.56『執取の遍き転起の経』（漢訳『雑阿含経』第41経に対応する行の分類）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、では、どのようなものが、諸々の形成〔作用〕なのですか。比丘たちよ、これらの六つの思欲の体系があります。形態の思欲であり、音声の思欲であり、臭気の思欲であり、味感の思欲であり、感触の思欲であり、法（意の対象）の思欲です。比丘たちよ、これらは、諸々の形成〔作用〕と説かれます。」",
          "source": "https://suttacentral.net/sn22.56/jpn/kansai"
        },
        {
          "caption": "ある日、灰色のねこはいなくなりました。それでも、おばあさんはいつもの椅子に座りました。",
          "verse": "相応部22.57『七つの状況の経』（漢訳『雑阿含経』第41経に関連する、色の過患）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「すなわち、形態が、無常であり、苦痛であり、変化の法（性質）であるのは、これは、形態の危険です。」",
          "source": "https://suttacentral.net/sn22.57/jpn/kansai"
        },
        {
          "caption": "なじんだ毛布を手でなでながら、涙がそっとこぼれます。そこに「過患」が現れました。",
          "verse": "相応部22.57『七つの状況の経』（漢訳『雑阿含経』第41経に関連する、色の過患）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「すなわち、形態が、無常であり、苦痛であり、変化の法（性質）であるのは、これは、形態の危険です。」",
          "source": "https://suttacentral.net/sn22.57/jpn/kansai"
        },
        {
          "caption": "五取蘊の色・受・想・行・識は、無常で、苦があり、変わっていくものだからです。",
          "verse": "相応部22.57『七つの状況の経』（漢訳『雑阿含経』第41経に関連する、色の過患）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「すなわち、形態が、無常であり、苦痛であり、変化の法（性質）であるのは、これは、形態の危険です。」",
          "source": "https://suttacentral.net/sn22.57/jpn/kansai"
        },
        {
          "caption": "執着すると、憂いや悩みが生まれます。",
          "verse": "相応部22.57『七つの状況の経』（漢訳『雑阿含経』第41経に関連する、色の過患）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「すなわち、形態が、無常であり、苦痛であり、変化の法（性質）であるのは、これは、形態の危険です。」",
          "source": "https://suttacentral.net/sn22.57/jpn/kansai"
        }
      ]
    },
    {
      "title": "意処・友だちの思い出",
      "alt": "意処・友だちの思い出",
      "pages": [
        {
          "caption": "子ねこの心に、友だちと遊んだ思い出が浮かびました。",
          "verse": "中部148『六つの六なるものの経』（漢訳『雑阿含経』第273経に関連する触と受の教え）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「かつまた、意を縁として、かつまた、諸々の法（意の対象）を〔縁として〕、意の識知〔作用〕が生起します。三つのものの接合は、接触です。接触という縁あることから、感受があります。」",
          "source": "https://suttacentral.net/mn148/jpn/kansai"
        },
        {
          "caption": "意が心の対象である法に出会うことを縁として、意識が生まれます。",
          "verse": "中部148『六つの六なるものの経』（漢訳『雑阿含経』第273経に関連する触と受の教え）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「かつまた、意を縁として、かつまた、諸々の法（意の対象）を〔縁として〕、意の識知〔作用〕が生起します。三つのものの接合は、接触です。接触という縁あることから、感受があります。」",
          "source": "https://suttacentral.net/mn148/jpn/kansai"
        },
        {
          "caption": "意と法と識が出会うことを「触」といいます。両手を合わせると音が出るようなものです。",
          "verse": "中部148『六つの六なるものの経』（漢訳『雑阿含経』第273経に関連する触と受の教え）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「かつまた、意を縁として、かつまた、諸々の法（意の対象）を〔縁として〕、意の識知〔作用〕が生起します。三つのものの接合は、接触です。接触という縁あることから、感受があります。」",
          "source": "https://suttacentral.net/mn148/jpn/kansai"
        },
        {
          "caption": "心に浮かぶ場面が、温かさとうれしさを運んできます。これが、ふれ合いから生まれる楽しい「受（感受）」です。",
          "verse": "相応部22.56『執取の遍き転起の経』（漢訳『雑阿含経』第41経に対応する感受の分類）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、では、どのようなものが、感受〔作用〕なのですか。比丘たちよ、これらの六つの感受の体系があります。眼の接触から生じる感受であり、耳の接触から生じる感受であり、鼻の接触から生じる感受であり、舌の接触から生じる感受であり、身の接触から生じる感受であり、意の接触から生じる感受です。比丘たちよ、これは、感受〔作用〕と説かれます。」",
          "source": "https://suttacentral.net/sn22.56/jpn/kansai"
        },
        {
          "caption": "子ねこは、そっと思いました。「いちばんの友だちなんだ」。このように特徴をとらえるはたらきが「想」です。",
          "verse": "相応部22.56『執取の遍き転起の経』（漢訳『雑阿含経』第41経に対応する想の分類）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、では、どのようなものが、表象〔作用〕なのですか。比丘たちよ、これらの六つの表象の体系があります。形態の表象であり、音声の表象であり、臭気の表象であり、味感の表象であり、感触の表象であり、法（意の対象）の表象です。比丘たちよ、これは、表象〔作用〕と説かれます。」",
          "source": "https://suttacentral.net/sn22.56/jpn/kansai"
        },
        {
          "caption": "でも、その友だちは引っ越してしまい、もう会えないのだと思うと、",
          "verse": "相応部22.56『執取の遍き転起の経』（漢訳『雑阿含経』第41経に対応する行の分類）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、では、どのようなものが、諸々の形成〔作用〕なのですか。比丘たちよ、これらの六つの思欲の体系があります。形態の思欲であり、音声の思欲であり、臭気の思欲であり、味感の思欲であり、感触の思欲であり、法（意の対象）の思欲です。比丘たちよ、これらは、諸々の形成〔作用〕と説かれます。」",
          "source": "https://suttacentral.net/sn22.56/jpn/kansai"
        },
        {
          "caption": "悲しみがこみ上げ、泣きたい気持ちも生まれました。",
          "verse": "相応部22.56『執取の遍き転起の経』（漢訳『雑阿含経』第41経に対応する行の分類）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、では、どのようなものが、諸々の形成〔作用〕なのですか。比丘たちよ、これらの六つの思欲の体系があります。形態の思欲であり、音声の思欲であり、臭気の思欲であり、味感の思欲であり、感触の思欲であり、法（意の対象）の思欲です。比丘たちよ、これらは、諸々の形成〔作用〕と説かれます。」",
          "source": "https://suttacentral.net/sn22.56/jpn/kansai"
        },
        {
          "caption": "これが「行」、心の中で私たちを動かすはたらきです。",
          "verse": "相応部22.56『執取の遍き転起の経』（漢訳『雑阿含経』第41経に対応する行の分類）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、では、どのようなものが、諸々の形成〔作用〕なのですか。比丘たちよ、これらの六つの思欲の体系があります。形態の思欲であり、音声の思欲であり、臭気の思欲であり、味感の思欲であり、感触の思欲であり、法（意の対象）の思欲です。比丘たちよ、これらは、諸々の形成〔作用〕と説かれます。」",
          "source": "https://suttacentral.net/sn22.56/jpn/kansai"
        },
        {
          "caption": "そこにも「過患」が現れました。",
          "verse": "相応部22.57『七つの状況の経』（漢訳『雑阿含経』第41経に関連する、色の過患）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「すなわち、形態が、無常であり、苦痛であり、変化の法（性質）であるのは、これは、形態の危険です。」",
          "source": "https://suttacentral.net/sn22.57/jpn/kansai"
        },
        {
          "caption": "五取蘊の色・受・想・行・識は、無常で、苦があり、変わっていくものだからです。",
          "verse": "相応部22.57『七つの状況の経』（漢訳『雑阿含経』第41経に関連する、色の過患）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「すなわち、形態が、無常であり、苦痛であり、変化の法（性質）であるのは、これは、形態の危険です。」",
          "source": "https://suttacentral.net/sn22.57/jpn/kansai"
        },
        {
          "caption": "執着すると、憂いや悩みが生まれます。",
          "verse": "相応部22.57『七つの状況の経』（漢訳『雑阿含経』第41経に関連する、色の過患）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「すなわち、形態が、無常であり、苦痛であり、変化の法（性質）であるのは、これは、形態の危険です。」",
          "source": "https://suttacentral.net/sn22.57/jpn/kansai"
        }
      ]
    },
    {
      "title": "味・心地よい喜び",
      "alt": "味・心地よい喜び",
      "pages": [
        {
          "caption": "世界は、眼・耳・鼻・舌・身・意という六つの扉を通して、私たちを訪れます。",
          "verse": "相応部22.57『七つの状況の経』（漢訳『雑阿含経』第41経に関連する抜粋・五蘊のうち色の味）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「それが、形態を縁として生起する、安楽であり、悦意であるなら、これは、形態の悦楽です。」",
          "source": "https://suttacentral.net/sn22.57/jpn/kansai"
        },
        {
          "caption": "私たちが、見たり、聞いたり、かいだり、味わったり、ふれたり、思ったりするとき、",
          "verse": "相応部22.57『七つの状況の経』（漢訳『雑阿含経』第41経に関連する抜粋・五蘊のうち色の味）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「それが、形態を縁として生起する、安楽であり、悦意であるなら、これは、形態の悦楽です。」",
          "source": "https://suttacentral.net/sn22.57/jpn/kansai"
        },
        {
          "caption": "色・受・想・行・識、それぞれを縁として生まれる心地よい喜びを「味」といい、私たちはそこに愛着し、執着します。",
          "verse": "相応部22.57『七つの状況の経』（漢訳『雑阿含経』第41経に関連する抜粋・五蘊のうち色の味）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「それが、形態を縁として生起する、安楽であり、悦意であるなら、これは、形態の悦楽です。」",
          "source": "https://suttacentral.net/sn22.57/jpn/kansai"
        }
      ]
    },
    {
      "title": "患・無常と執着",
      "alt": "患・無常と執着",
      "pages": [
        {
          "caption": "五取蘊の色・受・想・行・識は、無常で、苦があり、変わっていくものです。",
          "verse": "相応部22.57『七つの状況の経』（漢訳『雑阿含経』第41経に関連する抜粋・五蘊のうち色の患）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「すなわち、形態が、無常であり、苦痛であり、変化の法（性質）であるのは、これは、形態の危険です。」",
          "source": "https://suttacentral.net/sn22.57/jpn/kansai"
        },
        {
          "caption": "そのため「患」といいます。執着すると、憂いや悩みが生まれます。",
          "verse": "相応部22.57『七つの状況の経』（漢訳『雑阿含経』第41経に関連する抜粋・五蘊のうち色の患）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「すなわち、形態が、無常であり、苦痛であり、変化の法（性質）であるのは、これは、形態の危険です。」",
          "source": "https://suttacentral.net/sn22.57/jpn/kansai"
        }
      ]
    },
    {
      "title": "欲貪・心を結ぶもの",
      "alt": "欲貪・心を結ぶもの",
      "pages": [
        {
          "caption": "修行をつづける子ねこが、道を歩いていました。",
          "verse": "相応部35.232『コッティカの経』（漢訳『雑阿含経』第250経対応）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「友よ、コッティカよ、まさに、眼は、諸々の形態にとって束縛するものではなく、諸々の形態は、眼にとって束縛するものではありません。しかしながら、すなわち、そこにおいて、その両者を縁として、欲〔の思い〕と貪り〔の思い〕が生起するなら、それは、そこにおいて、束縛するものとなります。」",
          "source": "https://suttacentral.net/sn35.232/jpn/kansai"
        },
        {
          "caption": "すてきな通りすがりの人、魚屋の干し魚、道に落ちたお札。それら自体が悪いわけではありません。",
          "verse": "相応部35.232『コッティカの経』（漢訳『雑阿含経』第250経対応）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「友よ、コッティカよ、まさに、眼は、諸々の形態にとって束縛するものではなく、諸々の形態は、眼にとって束縛するものではありません。しかしながら、すなわち、そこにおいて、その両者を縁として、欲〔の思い〕と貪り〔の思い〕が生起するなら、それは、そこにおいて、束縛するものとなります。」",
          "source": "https://suttacentral.net/sn35.232/jpn/kansai"
        },
        {
          "caption": "私たちの六根と、外の六境は、もともとくっついているのではありません。",
          "verse": "相応部35.232『コッティカの経』（漢訳『雑阿含経』第250経対応）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「友よ、コッティカよ、まさに、眼は、諸々の形態にとって束縛するものではなく、諸々の形態は、眼にとって束縛するものではありません。しかしながら、すなわち、そこにおいて、その両者を縁として、欲〔の思い〕と貪り〔の思い〕が生起するなら、それは、そこにおいて、束縛するものとなります。」",
          "source": "https://suttacentral.net/sn35.232/jpn/kansai"
        },
        {
          "caption": "それらを結びつけるのは、心の中の欲と貪りです。",
          "verse": "相応部35.232『コッティカの経』（漢訳『雑阿含経』第250経対応）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「友よ、コッティカよ、まさに、眼は、諸々の形態にとって束縛するものではなく、諸々の形態は、眼にとって束縛するものではありません。しかしながら、すなわち、そこにおいて、その両者を縁として、欲〔の思い〕と貪り〔の思い〕が生起するなら、それは、そこにおいて、束縛するものとなります。」",
          "source": "https://suttacentral.net/sn35.232/jpn/kansai"
        }
      ]
    },
    {
      "title": "離・自由に歩む",
      "alt": "離・自由に歩む",
      "pages": [
        {
          "caption": "欲と貪りがなければ、通りすがりの人はただその人であり、干し魚はただ干し魚、お金はただお金です。",
          "verse": "相応部35.232『コッティカの経』（漢訳『雑阿含経』第250経対応）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「友よ、コッティカよ、まさに、眼は、諸々の形態にとって束縛するものではなく、諸々の形態は、眼にとって束縛するものではありません。しかしながら、すなわち、そこにおいて、その両者を縁として、欲〔の思い〕と貪り〔の思い〕が生起するなら、それは、そこにおいて、束縛するものとなります。」",
          "source": "https://suttacentral.net/sn35.232/jpn/kansai"
        },
        {
          "caption": "見るときはただ見て、聞くときはただ聞き、ふれるときはただふれる。心はそこにとどまりません。",
          "verse": "自説経1.10『バーヒヤの経』（バーヒヤへの教え）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「見られたものにおいては、見られたもののみが有るであろう。聞かれたものにおいては、聞かれたもののみが有るであろう。思われたものにおいては、思われたもののみが有るであろう。識られたものにおいては、識られたもののみが有るであろう」",
          "source": "https://suttacentral.net/ud1.10/jpn/kansai"
        },
        {
          "caption": "欲と貪りを調え、手放し、乗り越えることを学ぶと、心は自由になります。これが「離」です。",
          "verse": "相応部22.57『七つの状況の経』（漢訳『雑阿含経』第41経に関連する抜粋・五蘊のうち色の離）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「それが、形態において、欲〔の思い〕と貪り〔の思い〕の調伏であり、欲〔の思い〕と貪り〔の思い〕の捨棄であるなら、これは、形態の出離です。」",
          "source": "https://suttacentral.net/sn22.57/jpn/kansai"
        }
      ]
    },
    {
      "title": "感覚の扉を守らないと",
      "alt": "感覚の扉を守らないと",
      "pages": [
        {
          "caption": "感覚の扉を守らずにいると、",
          "verse": "相応部35.230『漁師の喩えの経』（漢訳『雑阿含経』第245経対応・好ましい対象への反応）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、眼によって識知されるべき諸々の形態で、好ましく愛らしく意に適い、愛しい形態にして欲望を伴った貪るべきものが存在します。もし、比丘が、それに、愉悦し、迎合し、固執して止住するなら、比丘たちよ、この者は、『比丘として、悪魔の釣針を飲み込み、不幸を惹起し、災厄を惹起し、パーピマントの欲するままに為される者となる』〔と〕説かれます。」",
          "source": "https://suttacentral.net/sn35.230/jpn/kansai"
        },
        {
          "caption": "好ましい六境に出会えば貪りが生まれ、好ましくない六境に出会えば怒りが生まれます。",
          "verse": "相応部35.230『漁師の喩えの経』（漢訳『雑阿含経』第245経対応・好ましい対象への反応）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、眼によって識知されるべき諸々の形態で、好ましく愛らしく意に適い、愛しい形態にして欲望を伴った貪るべきものが存在します。もし、比丘が、それに、愉悦し、迎合し、固執して止住するなら、比丘たちよ、この者は、『比丘として、悪魔の釣針を飲み込み、不幸を惹起し、災厄を惹起し、パーピマントの欲するままに為される者となる』〔と〕説かれます。」",
          "source": "https://suttacentral.net/sn35.230/jpn/kansai"
        }
      ]
    },
    {
      "title": "感覚の扉を守る・駅のお話",
      "alt": "感覚の扉を守る・駅のお話",
      "pages": [
        {
          "caption": "感覚の扉をよく守っていれば、",
          "verse": "相応部35.230『漁師の喩えの経』（漢訳『雑阿含経』第245経対応・好ましい対象への反応）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、そして、眼によって識知されるべき諸々の形態で、好ましく愛らしく意に適い、愛しい形態にして欲望を伴った貪るべきものが存在します。もし、比丘が、それに、愉悦せず、迎合せず、固執して止住しないなら、比丘たちよ、この者は、『比丘として、悪魔の釣針を飲み込まず、不幸を惹起せず、災厄を惹起せず、パーピマントの欲するままに為される者とならない』〔と〕説かれます。」",
          "source": "https://suttacentral.net/sn35.230/jpn/kansai"
        },
        {
          "caption": "好ましい六境に出会っても貪らず、好ましくない六境に出会っても怒りません。",
          "verse": "相応部35.230『漁師の喩えの経』（漢訳『雑阿含経』第245経対応・好ましい対象への反応）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、そして、眼によって識知されるべき諸々の形態で、好ましく愛らしく意に適い、愛しい形態にして欲望を伴った貪るべきものが存在します。もし、比丘が、それに、愉悦せず、迎合せず、固執して止住しないなら、比丘たちよ、この者は、『比丘として、悪魔の釣針を飲み込まず、不幸を惹起せず、災厄を惹起せず、パーピマントの欲するままに為される者とならない』〔と〕説かれます。」",
          "source": "https://suttacentral.net/sn35.230/jpn/kansai"
        },
        {
          "caption": "「私はこれが好き」「私はこれが嫌い」というラベルを付け加えないのです。",
          "verse": "相応部35.230『漁師の喩えの経』（漢訳『雑阿含経』第245経対応・好ましい対象への反応）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、そして、眼によって識知されるべき諸々の形態で、好ましく愛らしく意に適い、愛しい形態にして欲望を伴った貪るべきものが存在します。もし、比丘が、それに、愉悦せず、迎合せず、固執して止住しないなら、比丘たちよ、この者は、『比丘として、悪魔の釣針を飲み込まず、不幸を惹起せず、災厄を惹起せず、パーピマントの欲するままに為される者とならない』〔と〕説かれます。」",
          "source": "https://suttacentral.net/sn35.230/jpn/kansai"
        },
        {
          "caption": "そうすれば執着せず、そこに閉じ込められません。閉じ込められなければ、苦しみは静まります。",
          "verse": "相応部35.230『漁師の喩えの経』（漢訳『雑阿含経』第245経対応・好ましい対象への反応）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、そして、眼によって識知されるべき諸々の形態で、好ましく愛らしく意に適い、愛しい形態にして欲望を伴った貪るべきものが存在します。もし、比丘が、それに、愉悦せず、迎合せず、固執して止住しないなら、比丘たちよ、この者は、『比丘として、悪魔の釣針を飲み込まず、不幸を惹起せず、災厄を惹起せず、パーピマントの欲するままに為される者とならない』〔と〕説かれます。」",
          "source": "https://suttacentral.net/sn35.230/jpn/kansai"
        },
        {
          "caption": "列車は駅に着いて、また去っていきます。来たら見て、去ったら追わない。心は列車に連れ去られません。",
          "verse": "相応部35.230『漁師の喩えの経』（漢訳『雑阿含経』第245経対応・好ましい対象への反応）\n関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0\n「比丘たちよ、そして、眼によって識知されるべき諸々の形態で、好ましく愛らしく意に適い、愛しい形態にして欲望を伴った貪るべきものが存在します。もし、比丘が、それに、愉悦せず、迎合せず、固執して止住しないなら、比丘たちよ、この者は、『比丘として、悪魔の釣針を飲み込まず、不幸を惹起せず、災厄を惹起せず、パーピマントの欲するままに為される者とならない』〔と〕説かれます。」",
          "source": "https://suttacentral.net/sn35.230/jpn/kansai"
        }
      ]
    },
    {
      "title": "般若波羅蜜多心経",
      "heart": "観自在菩薩。行深般若波羅蜜多時。\n照見五蘊皆空。度一切苦厄。\n舎利子。色不異空。空不異色。色即是空。空即是色。受想行識。亦復如是。\n舎利子。是諸法空相。不生不滅。不垢不浄。不増不減。\n是故空中無色。無受想行識。無眼耳鼻舌身意。無色声香味触法。無眼界。乃至無意識界。無無明。亦無無明尽。乃至無老死。亦無老死尽。無苦集滅道。無智亦無得。以無所得故。\n菩提薩埵。依般若波羅蜜多故。心無罣礙。無罣礙故。無有恐怖。遠離顛倒夢想。究竟涅槃。\n三世諸仏。依般若波羅蜜多故。得阿耨多羅三藐三菩提。\n故知般若波羅蜜多。是大神咒。是大明咒。是無上咒。是無等等咒。能除一切苦。真実不虚。\n故説般若波羅蜜多咒。即説咒曰。掲諦掲諦。波羅掲諦。波羅僧掲諦。菩提薩婆訶。",
      "highlight": "無眼耳鼻舌身意。無色声香味触法。無眼界。乃至無意識界。",
      "pages": [
        {
          "caption": "『般若心経』に説かれる「眼耳鼻舌身意、色声香味触法」は、",
          "verse": "",
          "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/"
        },
        {
          "caption": "私たちが学んだ十二処のことです。",
          "verse": "",
          "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/"
        },
        {
          "caption": "「眼界から意識界まで」は、十八界のことです。",
          "verse": "",
          "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/"
        },
        {
          "caption": "今、もう一度『般若心経』を読んでみると、ちがった響きが感じられるでしょうか？",
          "verse": "",
          "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/"
        }
      ]
    },
    {
      "title": "あとがき・制作について",
      "pages": [
        {
          "caption": "本絵本の内容は、漢訳『雑阿含経』に基づいて制作しています。\n\n仏法をより身近に感じていただけるよう、イラストとやさしい言葉で教えの趣旨をお伝えしています。\n\n絵本の表現は簡潔であるため、原典の深い意味すべてを尽くすことはできません。\n\nぜひ SuttaCentral（関西パーリ語実習会訳／CC BY-NC-ND 3.0）や、東京大学 SAT 大正新脩大蔵経などの原典にも親しみ、ブッダの智慧と慈悲をゆっくり味わっていただければ幸いです。\n\nこの絵本が、経蔵へと歩み出すきっかけになりますように。",
          "verse": "",
          "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/"
        }
      ]
    }
  ]
};
  const OVERLAY_TEXT = {
  "zh-Hans": {
    "可觸界": {
      "text": "可触界"
    },
    "味界": {
      "text": "味界"
    },
    "意": {
      "text": "意"
    },
    "意界": {
      "text": "意界"
    },
    "意觸生受": {
      "text": "意触生受"
    },
    "意觸生想": {
      "text": "意触生想"
    },
    "意觸生行": {
      "text": "意触生行"
    },
    "意識": {
      "text": "意识"
    },
    "意識界": {
      "text": "意识界"
    },
    "法界": {
      "text": "法界"
    },
    "癡": {
      "text": "痴"
    },
    "眼": {
      "text": "眼"
    },
    "眼界": {
      "text": "眼界"
    },
    "眼站": {
      "text": "眼站"
    },
    "眼觸生受": {
      "text": "眼触生受"
    },
    "眼觸生想": {
      "text": "眼触生想"
    },
    "眼觸生行": {
      "text": "眼触生行"
    },
    "眼識": {
      "text": "眼识"
    },
    "眼識界": {
      "text": "眼识界"
    },
    "瞋": {
      "text": "瞋"
    },
    "耳": {
      "text": "耳"
    },
    "耳界": {
      "text": "耳界"
    },
    "耳站": {
      "text": "耳站"
    },
    "耳觸生受": {
      "text": "耳触生受"
    },
    "耳觸生想": {
      "text": "耳触生想"
    },
    "耳觸生行": {
      "text": "耳触生行"
    },
    "耳識": {
      "text": "耳识"
    },
    "耳識界": {
      "text": "耳识界"
    },
    "聲界": {
      "text": "声界"
    },
    "舌": {
      "text": "舌"
    },
    "舌界": {
      "text": "舌界"
    },
    "舌觸生受": {
      "text": "舌触生受"
    },
    "舌觸生想": {
      "text": "舌触生想"
    },
    "舌觸生行": {
      "text": "舌触生行"
    },
    "舌識": {
      "text": "舌识"
    },
    "舌識界": {
      "text": "舌识界"
    },
    "色界": {
      "text": "色界"
    },
    "色界（手機）": {
      "text": "色界（手机）"
    },
    "觸界": {
      "text": "触界"
    },
    "貪": {
      "text": "贪"
    },
    "身": {
      "text": "身"
    },
    "身界": {
      "text": "身界"
    },
    "身站": {
      "text": "身站"
    },
    "身觸生受": {
      "text": "身触生受"
    },
    "身觸生想": {
      "text": "身触生想"
    },
    "身觸生行": {
      "text": "身触生行"
    },
    "身識": {
      "text": "身识"
    },
    "身識界": {
      "text": "身识界"
    },
    "過患": {
      "text": "过患"
    },
    "香界": {
      "text": "香界"
    },
    "鼻": {
      "text": "鼻"
    },
    "鼻界": {
      "text": "鼻界"
    },
    "鼻站": {
      "text": "鼻站"
    },
    "鼻觸生受": {
      "text": "鼻触生受"
    },
    "鼻觸生想": {
      "text": "鼻触生想"
    },
    "鼻觸生行": {
      "text": "鼻触生行"
    },
    "鼻識": {
      "text": "鼻识"
    },
    "鼻識界": {
      "text": "鼻识界"
    }
  },
  "en": {
  "可觸界": {
    "text": "Touches"
  },
  "味界": {
    "text": "Tastes"
  },
  "意": {
    "text": "Mind"
  },
  "意界": {
    "text": "Mind"
  },
  "意觸生受": {
    "text": "Feeling from\nmind contact"
  },
  "意觸生想": {
    "text": "Perception from\nmind contact"
  },
  "意觸生行": {
    "text": "Choices from\nmind contact"
  },
  "意識": {
    "text": "Mind\nconsciousness",
    "html": "<span style=\"display: inline-block; position: static; transform: none; line-height: 0.9; vertical-align: top; white-space: pre-line;\">Mind\nconsciousness</span>"
  },
  "意識界": {
    "text": "Mind\nconsciousness"
  },
  "法界": {
    "text": "Ideas"
  },
  "癡": {
    "text": "Delusion"
  },
  "眼": {
    "text": "Eye"
  },
  "眼界": {
    "text": "Eye"
  },
  "眼站": {
    "text": "Eye station"
  },
  "眼觸生受": {
    "text": "Feeling from\neye contact"
  },
  "眼觸生想": {
    "text": "Perception from\neye contact"
  },
  "眼觸生行": {
    "text": "Choices from\neye contact"
  },
  "眼識": {
    "text": "Eye\nconsciousness"
  },
  "眼識界": {
    "text": "Eye\nconsciousness"
  },
  "瞋": {
    "text": "Aversion"
  },
  "耳": {
    "text": "Ear"
  },
  "耳界": {
    "text": "Ear"
  },
  "耳站": {
    "text": "Ear station"
  },
  "耳觸生受": {
    "text": "Feeling from\near contact"
  },
  "耳觸生想": {
    "text": "Perception from\near contact"
  },
  "耳觸生行": {
    "text": "Choices from\near contact"
  },
  "耳識": {
    "text": "Ear\nconsciousness"
  },
  "耳識界": {
    "text": "Ear\nconsciousness"
  },
  "聲界": {
    "text": "Sounds"
  },
  "舌": {
    "text": "Tongue"
  },
  "舌界": {
    "text": "Tongue"
  },
  "舌觸生受": {
    "text": "Feeling from\ntongue contact"
  },
  "舌觸生想": {
    "text": "Perception from\ntongue contact"
  },
  "舌觸生行": {
    "text": "Choices from\ntongue contact"
  },
  "舌識": {
    "text": "Tongue\nconsciousness"
  },
  "舌識界": {
    "text": "Tongue\nconsciousness"
  },
  "色界": {
    "text": "Sights"
  },
  "色界（手機）": {
    "text": "Sights\n(phone)"
  },
  "觸界": {
    "text": "Touches"
  },
  "貪": {
    "text": "Greed"
  },
  "身": {
    "text": "Body"
  },
  "身界": {
    "text": "Body"
  },
  "身站": {
    "text": "Body station"
  },
  "身觸生受": {
    "text": "Feeling from\nbody contact"
  },
  "身觸生想": {
    "text": "Perception from\nbody contact"
  },
  "身觸生行": {
    "text": "Choices from\nbody contact"
  },
  "身識": {
    "text": "Body\nconsciousness"
  },
  "身識界": {
    "text": "Body\nconsciousness"
  },
  "過患": {
    "text": "Drawback"
  },
  "香界": {
    "text": "Smells"
  },
  "鼻": {
    "text": "Nose"
  },
  "鼻界": {
    "text": "Nose"
  },
  "鼻站": {
    "text": "Nose station"
  },
  "鼻觸生受": {
    "text": "Feeling from\nnose contact"
  },
  "鼻觸生想": {
    "text": "Perception from\nnose contact"
  },
  "鼻觸生行": {
    "text": "Choices from\nnose contact"
  },
  "鼻識": {
    "text": "Nose\nconsciousness"
  },
  "鼻識界": {
    "text": "Nose\nconsciousness"
  }
},
  "ja": {
    "眼": {
      "text": "眼",
      "html": "<ruby>眼<rt>げん</rt></ruby>"
    },
    "耳": {
      "text": "耳",
      "html": "<ruby>耳<rt>に</rt></ruby>"
    },
    "鼻": {
      "text": "鼻",
      "html": "<ruby>鼻<rt>び</rt></ruby>"
    },
    "舌": {
      "text": "舌",
      "html": "<ruby>舌<rt>ぜつ</rt></ruby>"
    },
    "身": {
      "text": "身",
      "html": "<ruby>身<rt>しん</rt></ruby>"
    },
    "意": {
      "text": "意",
      "html": "<ruby>意<rt>い</rt></ruby>"
    },
    "眼界": {
      "text": "眼界",
      "html": "<ruby>眼界<rt>げんかい</rt></ruby>"
    },
    "耳界": {
      "text": "耳界",
      "html": "<ruby>耳界<rt>にかい</rt></ruby>"
    },
    "鼻界": {
      "text": "鼻界",
      "html": "<ruby>鼻界<rt>びかい</rt></ruby>"
    },
    "舌界": {
      "text": "舌界",
      "html": "<ruby>舌界<rt>ぜっかい</rt></ruby>"
    },
    "身界": {
      "text": "身界",
      "html": "<ruby>身界<rt>しんかい</rt></ruby>"
    },
    "意界": {
      "text": "意界",
      "html": "<ruby>意界<rt>いかい</rt></ruby>"
    },
    "色界": {
      "text": "色界",
      "html": "<ruby>色界<rt>しきかい</rt></ruby>"
    },
    "聲界": {
      "text": "声界",
      "html": "<ruby>声界<rt>しょうかい</rt></ruby>"
    },
    "香界": {
      "text": "香界",
      "html": "<ruby>香界<rt>こうかい</rt></ruby>"
    },
    "味界": {
      "text": "味界",
      "html": "<ruby>味界<rt>みかい</rt></ruby>"
    },
    "觸界": {
      "text": "所触界",
      "html": "<ruby>所触界<rt>しょそくかい</rt></ruby>"
    },
    "可觸界": {
      "text": "所触界",
      "html": "<ruby>所触界<rt>しょそくかい</rt></ruby>"
    },
    "法界": {
      "text": "法界",
      "html": "<ruby>法界<rt>ほっかい</rt></ruby>"
    },
    "眼識": {
      "text": "眼識",
      "html": "<ruby>眼識<rt>げんしき</rt></ruby>"
    },
    "耳識": {
      "text": "耳識",
      "html": "<ruby>耳識<rt>にしき</rt></ruby>"
    },
    "鼻識": {
      "text": "鼻識",
      "html": "<ruby>鼻識<rt>びしき</rt></ruby>"
    },
    "舌識": {
      "text": "舌識",
      "html": "<ruby>舌識<rt>ぜっしき</rt></ruby>"
    },
    "身識": {
      "text": "身識",
      "html": "<ruby>身識<rt>しんしき</rt></ruby>"
    },
    "意識": {
      "text": "意識",
      "html": "<ruby>意識<rt>いしき</rt></ruby>"
    },
    "眼識界": {
      "text": "眼識界",
      "html": "<ruby>眼識界<rt>げんしきかい</rt></ruby>"
    },
    "耳識界": {
      "text": "耳識界",
      "html": "<ruby>耳識界<rt>にしきかい</rt></ruby>"
    },
    "鼻識界": {
      "text": "鼻識界",
      "html": "<ruby>鼻識界<rt>びしきかい</rt></ruby>"
    },
    "舌識界": {
      "text": "舌識界",
      "html": "<ruby>舌識界<rt>ぜっしきかい</rt></ruby>"
    },
    "身識界": {
      "text": "身識界",
      "html": "<ruby>身識界<rt>しんしきかい</rt></ruby>"
    },
    "意識界": {
      "text": "意識界",
      "html": "<ruby>意識界<rt>いしきかい</rt></ruby>"
    },
    "過患": {
      "text": "過患",
      "html": "<ruby>過患<rt>かげん</rt></ruby>"
    },
    "貪": {
      "text": "貪",
      "html": "<ruby>貪<rt>とん</rt></ruby>"
    },
    "瞋": {
      "text": "瞋",
      "html": "<ruby>瞋<rt>じん</rt></ruby>"
    },
    "癡": {
      "text": "痴",
      "html": "<ruby>痴<rt>ち</rt></ruby>"
    },
    "色界（手機）": {
      "text": "色界（スマホ）",
      "html": "<ruby>色界<rt>しきかい</rt></ruby>（スマホ）"
    },
    "眼觸生受": {
      "text": "眼の触から生じる受",
      "html": "<ruby>眼<rt>げん</rt></ruby>の<ruby>触<rt>そく</rt></ruby>から<br>生じる<ruby>受<rt>じゅ</rt></ruby>"
    },
    "眼觸生想": {
      "text": "眼の触から生じる想",
      "html": "<ruby>眼<rt>げん</rt></ruby>の<ruby>触<rt>そく</rt></ruby>から<br>生じる<ruby>想<rt>そう</rt></ruby>"
    },
    "眼觸生行": {
      "text": "眼の触から生じる行",
      "html": "<ruby>眼<rt>げん</rt></ruby>の<ruby>触<rt>そく</rt></ruby>から<br>生じる<ruby>行<rt>ぎょう</rt></ruby>"
    },
    "耳觸生受": {
      "text": "耳の触から生じる受",
      "html": "<ruby>耳<rt>に</rt></ruby>の<ruby>触<rt>そく</rt></ruby>から<br>生じる<ruby>受<rt>じゅ</rt></ruby>"
    },
    "耳觸生想": {
      "text": "耳の触から生じる想",
      "html": "<ruby>耳<rt>に</rt></ruby>の<ruby>触<rt>そく</rt></ruby>から<br>生じる<ruby>想<rt>そう</rt></ruby>"
    },
    "耳觸生行": {
      "text": "耳の触から生じる行",
      "html": "<ruby>耳<rt>に</rt></ruby>の<ruby>触<rt>そく</rt></ruby>から<br>生じる<ruby>行<rt>ぎょう</rt></ruby>"
    },
    "鼻觸生受": {
      "text": "鼻の触から生じる受",
      "html": "<ruby>鼻<rt>び</rt></ruby>の<ruby>触<rt>そく</rt></ruby>から<br>生じる<ruby>受<rt>じゅ</rt></ruby>"
    },
    "鼻觸生想": {
      "text": "鼻の触から生じる想",
      "html": "<ruby>鼻<rt>び</rt></ruby>の<ruby>触<rt>そく</rt></ruby>から<br>生じる<ruby>想<rt>そう</rt></ruby>"
    },
    "鼻觸生行": {
      "text": "鼻の触から生じる行",
      "html": "<ruby>鼻<rt>び</rt></ruby>の<ruby>触<rt>そく</rt></ruby>から<br>生じる<ruby>行<rt>ぎょう</rt></ruby>"
    },
    "舌觸生受": {
      "text": "舌の触から生じる受",
      "html": "<ruby>舌<rt>ぜつ</rt></ruby>の<ruby>触<rt>そく</rt></ruby>から<br>生じる<ruby>受<rt>じゅ</rt></ruby>"
    },
    "舌觸生想": {
      "text": "舌の触から生じる想",
      "html": "<ruby>舌<rt>ぜつ</rt></ruby>の<ruby>触<rt>そく</rt></ruby>から<br>生じる<ruby>想<rt>そう</rt></ruby>"
    },
    "舌觸生行": {
      "text": "舌の触から生じる行",
      "html": "<ruby>舌<rt>ぜつ</rt></ruby>の<ruby>触<rt>そく</rt></ruby>から<br>生じる<ruby>行<rt>ぎょう</rt></ruby>"
    },
    "身觸生受": {
      "text": "身の触から生じる受",
      "html": "<ruby>身<rt>しん</rt></ruby>の<ruby>触<rt>そく</rt></ruby>から<br>生じる<ruby>受<rt>じゅ</rt></ruby>"
    },
    "身觸生想": {
      "text": "身の触から生じる想",
      "html": "<ruby>身<rt>しん</rt></ruby>の<ruby>触<rt>そく</rt></ruby>から<br>生じる<ruby>想<rt>そう</rt></ruby>"
    },
    "身觸生行": {
      "text": "身の触から生じる行",
      "html": "<ruby>身<rt>しん</rt></ruby>の<ruby>触<rt>そく</rt></ruby>から<br>生じる<ruby>行<rt>ぎょう</rt></ruby>"
    },
    "意觸生受": {
      "text": "意の触から生じる受",
      "html": "<ruby>意<rt>い</rt></ruby>の<ruby>触<rt>そく</rt></ruby>から<br>生じる<ruby>受<rt>じゅ</rt></ruby>"
    },
    "意觸生想": {
      "text": "意の触から生じる想",
      "html": "<ruby>意<rt>い</rt></ruby>の<ruby>触<rt>そく</rt></ruby>から<br>生じる<ruby>想<rt>そう</rt></ruby>"
    },
    "意觸生行": {
      "text": "意の触から生じる行",
      "html": "<ruby>意<rt>い</rt></ruby>の<ruby>触<rt>そく</rt></ruby>から<br>生じる<ruby>行<rt>ぎょう</rt></ruby>"
    },
    "眼站": {
      "text": "目の駅",
      "html": "<ruby>目<rt>め</rt></ruby>の<ruby>駅<rt>えき</rt></ruby>"
    },
    "耳站": {
      "text": "耳の駅",
      "html": "<ruby>耳<rt>みみ</rt></ruby>の<ruby>駅<rt>えき</rt></ruby>"
    },
    "鼻站": {
      "text": "鼻の駅",
      "html": "<ruby>鼻<rt>はな</rt></ruby>の<ruby>駅<rt>えき</rt></ruby>"
    },
    "身站": {
      "text": "体の駅",
      "html": "<ruby>体<rt>からだ</rt></ruby>の<ruby>駅<rt>えき</rt></ruby>"
    }
  }
};
  const ART_LABELS_LAYOUT = {
  "six": [],
  "eye": [
    {
      "id": "eye-love-cartoon",
      "left": 37.85487467447916,
      "top": 69.67685185185185,
      "width": 14.574026150173605,
      "panel": "bl",
      "kind": "sign",
      "safeBox": [
        30.568172200520838,
        64.75740740740741,
        45.14219835069444,
        74.59629629629629
      ],
      "sizes": {
        "zh-Hant": 3.1,
        "zh-Hans": 3.1,
        "en": 1.9,
        "ja": 2.05
      }
    },
    {
      "id": "eye-one-more",
      "left": 91.29317762586805,
      "top": 66.7398148148148,
      "width": 8.744042968749998,
      "panel": "br",
      "kind": "sign",
      "safeBox": [
        86.92115614149304,
        61.23333333333334,
        95.66519911024305,
        72.2462962962963
      ],
      "sizes": {
        "zh-Hant": 3.1,
        "zh-Hans": 3.1,
        "en": 1.9,
        "ja": 2.05
      }
    }
  ],
  "ear": [
    {
      "id": "ear-likes-me",
      "left": 37.61198459201388,
      "top": 70.65648148148148,
      "width": 18.946668836805546,
      "panel": "bl",
      "kind": "glow",
      "safeBox": [
        28.13865017361111,
        65.83981481481483,
        47.08531901041666,
        75.47407407407407
      ],
      "sizes": {
        "zh-Hant": 2.4,
        "zh-Hans": 2.4,
        "en": 1.9,
        "ja": 1.5
      }
    },
    {
      "id": "ear-dislikes-me",
      "left": 62.04759657118056,
      "top": 63.72222222222222,
      "width": 15.156713867187499,
      "panel": "br",
      "kind": "sign",
      "safeBox": [
        54.46955023871528,
        58.53981481481482,
        69.62626410590278,
        68.90555555555555
      ],
      "sizes": {
        "zh-Hant": 3.1,
        "zh-Hans": 3.1,
        "en": 1.9,
        "ja": 2.05
      }
    }
  ],
  "nose": [
    {
      "id": "nose-favourite-scent",
      "left": 36.786407,
      "top": 64.890741,
      "width": 15.934459,
      "panel": "bl",
      "kind": "sign",
      "safeBox": [
        28.818867,
        58.832407,
        44.753326,
        70.949074
      ],
      "sizes": {
        "zh-Hant": 3.1,
        "zh-Hans": 3.1,
        "en": 1.9,
        "ja": 2.05
      }
    },
    {
      "id": "nose-why-wither",
      "left": 65.302696,
      "top": 64.817593,
      "width": 16.225803,
      "panel": "br",
      "kind": "sign",
      "safeBox": [
        57.189795,
        58.832407,
        73.415598,
        70.802778
      ],
      "sizes": {
        "zh-Hant": 3.1,
        "zh-Hans": 3.1,
        "en": 1.9,
        "ja": 2.05
      }
    }
  ],
  "tongue": [
    {
      "id": "tongue-save-cake",
      "left": 62.0506,
      "top": 65.2778,
      "width": 14.8,
      "panel": "br",
      "kind": "sign",
      "safeBox": [
        54.5966,
        60.6481,
        69.5046,
        69.9074
      ],
      "sizes": {
        "zh-Hant": 2.4,
        "zh-Hans": 2.4,
        "en": 1.5,
        "ja": 1.3
      }
    }
  ],
  "body": [
    {
      "id": "body-remember-warmth",
      "left": 91.63297526041667,
      "top": 70.78055555555555,
      "width": 14.86599121093751,
      "panel": "br",
      "kind": "glow",
      "safeBox": [
        84.20029025607639,
        66.09907407407407,
        99.0662814670139,
        75.46111111111111
      ],
      "sizes": {
        "zh-Hant": 2.8,
        "zh-Hans": 2.8,
        "en": 1.7,
        "ja": 2.05
      }
    }
  ],
  "mind": [
  {
    "id": "mind-best-friend",
    "left": 35.21538628472222,
    "top": 73.7037037037037,
    "width": 13.542209201388886,
    "panel": "bl",
    "kind": "sign",
    "safeBox": [
      28.44428168402778,
      70.64814814814814,
      41.986490885416664,
      76.75925925925925
    ],
    "sizes": {
      "zh-Hant": 2,
      "zh-Hans": 2.2,
      "en": 2,
      "ja": 1.7
    }
  },
  {
    "id": "mind-why-separate",
    "left": 94.22960069444444,
    "top": 62.638888888888886,
    "width": 14.287651909722229,
    "panel": "br",
    "kind": "sign",
    "safeBox": [
      87.08577473958333,
      55.37037037037037,
      101.37342664930556,
      69.9074074074074
    ],
    "sizes": {
      "zh-Hant": 2.1,
      "zh-Hans": 2.1,
      "en": 1.55,
      "ja": 1.7
    }
  }
],
  "fish_bind": [],
  "fish_free": [],
  "tree": [],
  "station": [],
  "happy": [
    {
      "id": "happy-best-friend",
      "left": 20.795833333333334,
      "top": 24.598518518518517,
      "width": 10.182760416666667,
      "kind": "sign",
      "safeBox": [
        15.704479166666665,
        22.043796296296296,
        25.887239583333333,
        27.153240740740742
      ],
      "sizes": {
        "zh-Hant": 1.25,
        "zh-Hans": 1.4,
        "en": 1.25,
        "ja": 1.2
      }
    },
    {
      "id": "happy-cartoon",
      "left": 54.96916666666666,
      "top": 22.846759259259258,
      "width": 6.191093749999996,
      "kind": "sign",
      "safeBox": [
        51.87364583333333,
        17.226296296296297,
        58.06473958333333,
        28.46712962962963
      ],
      "sizes": {
        "zh-Hant": 1.8,
        "zh-Hans": 2.2,
        "en": 1.8,
        "ja": 1.6
      }
    }
  ],
  "collage": [
    {
      "id": "collage-remember",
      "left": 38.68354166666666,
      "top": 29.19703703703703,
      "width": 21.248854166666664,
      "kind": "glow",
      "safeBox": [
        28.059114583333333,
        26.569351851851852,
        49.30796875,
        31.824814814814818
      ],
      "sizes": {
        "zh-Hant": 1.95,
        "zh-Hans": 3.1,
        "en": 1.95,
        "ja": 2.1
      }
    },
    {
      "id": "collage-disappear",
      "left": 63.02614583333334,
      "top": 23.576666666666664,
      "width": 13.107552083333331,
      "kind": "sign",
      "safeBox": [
        56.47234375,
        17.956203703703704,
        69.57989583333332,
        29.19703703703703
      ],
      "sizes": {
        "zh-Hant": 1.9,
        "zh-Hans": 3.1,
        "en": 1.9,
        "ja": 2.05
      }
    },
    {
      "id": "collage-teacher",
      "left": 12.061406249999997,
      "top": 65.5474074074074,
      "width": 17.50385416666667,
      "kind": "sign",
      "safeBox": [
        3.309479166666665,
        57.81018518518519,
        20.813333333333333,
        73.28462962962963
      ],
      "sizes": {
        "zh-Hant": 1.9,
        "zh-Hans": 3.1,
        "en": 1.9,
        "ja": 2.05
      }
    },
    {
      "id": "collage-episode",
      "left": 62.74119791666667,
      "top": 47.591203703703705,
      "width": 11.56067708333333,
      "kind": "sign",
      "safeBox": [
        56.960833333333326,
        41.60583333333334,
        68.52151041666666,
        53.576666666666675
      ],
      "sizes": {
        "zh-Hant": 1.9,
        "zh-Hans": 3.1,
        "en": 1.9,
        "ja": 2.05
      }
    }
  ]
};
  const ART_LABEL_TEXT = {
  "eye-love-cartoon": {
    "zh-Hant": "是我<br>最喜歡的<br>卡通英雄！",
    "en": "It’s my<br>favorite<br>cartoon hero!",
    "ja": "ぼくの<ruby>大好<rt>だいす</rt></ruby>きな<br>アニメのヒーローだ！",
    "zh-Hans": "是我<br>最喜欢的<br>卡通英雄！"
  },
  "eye-one-more": {
    "zh-Hant": "再看一集<br>就好！",
    "en": "Just one more<br>episode!",
    "ja": "もう<ruby>一話<rt>いちわ</rt></ruby><br>だけ！",
    "zh-Hans": "再看一集<br>就好！"
  },
  "ear-likes-me": {
    "zh-Hant": "老師一定<br>很喜歡我",
    "en": "My teacher must<br>really like me.",
    "ja": "<ruby>先生<rt>せんせい</rt></ruby>はきっと<br>ぼくのことが<br><ruby>好<rt>す</rt></ruby>きなんだ。",
    "zh-Hans": "老师一定<br>很喜欢我"
  },
  "ear-dislikes-me": {
    "zh-Hant": "老師是不是<br>不喜歡我了？",
    "en": "Doesn’t my teacher<br>like me anymore?",
    "ja": "<ruby>先生<rt>せんせい</rt></ruby>はもう<br>ぼくが<ruby>好<rt>す</rt></ruby>きでは<br>ないのかな？",
    "zh-Hans": "老师是不是<br>不喜欢我了？"
  },
  "nose-favourite-scent": {
    "zh-Hant": "這是我<br>最喜歡的<br>花香",
    "en": "My favorite<br>flower scent",
    "ja": "<ruby>大好<rt>だいす</rt></ruby>きな<br><ruby>花<rt>はな</rt></ruby>の<ruby>香<rt>かお</rt></ruby>り",
    "zh-Hans": "这是我<br>最喜欢的<br>花香"
  },
  "nose-why-wither": {
    "zh-Hant": "為什麼<br>花一定會<br>枯萎呢？",
    "en": "Why must<br>flowers wither?",
    "ja": "どうして<br><ruby>花<rt>はな</rt></ruby>は<ruby>枯<rt>か</rt></ruby>れて<br>しまうの？",
    "zh-Hans": "为什么<br>花一定会<br>枯萎呢？"
  },
  "tongue-save-cake": {
    "zh-Hant": "為什麼沒人<br>留一塊給我？",
    "en": "Why didn’t anyone<br>save me a piece?",
    "ja": "どうして<br>ぼくのぶんを<br><ruby>残<rt>のこ</rt></ruby>してくれなかったの？",
    "zh-Hans": "为什么没人<br>留一块给我？"
  },
  "body-remember-warmth": {
    "zh-Hant": "我還記得<br>她的溫暖。",
    "en": "I still remember<br>her warmth.",
    "ja": "<ruby>今<rt>いま</rt></ruby>もあの<br>ぬくもりを<br><ruby>覚<rt>おぼ</rt></ruby>えている。",
    "zh-Hans": "我还记得<br>她的温暖。"
  },
  "mind-best-friend": {
    "zh-Hant": "Best friend",
    "en": "Best friend",
    "ja": "<ruby>親友<rt>しんゆう</rt></ruby>",
    "zh-Hans": "最好的朋友"
  },
  "mind-why-separate": {
    "zh-Hant": "為什麼一定<br>要分開呢？",
    "en": "Why do we<br>have to part?",
    "ja": "どうして<br><ruby>離<rt>はな</rt></ruby>ればなれに<br>ならなきゃ<br>いけないの？",
    "zh-Hans": "为什么一定<br>要分开呢？"
  },
  "happy-best-friend": {
    "zh-Hant": "Best friend",
    "en": "Best friend",
    "ja": "<ruby>親友<rt>しんゆう</rt></ruby>",
    "zh-Hans": "最好的朋友"
  },
  "happy-cartoon": {
    "zh-Hant": "It’s my<br>favorite<br>cartoon<br>hero!",
    "en": "It’s my<br>favorite<br>cartoon<br>hero!",
    "ja": "ぼくの<br><ruby>大好<rt>だいす</rt></ruby>きな<br>アニメの<br>ヒーロー！",
    "zh-Hans": "是我<br>最喜欢的<br>卡通英雄！"
  },
  "collage-remember": {
    "zh-Hant": "I still remember",
    "en": "I still remember",
    "ja": "<ruby>今<rt>いま</rt></ruby>も<ruby>覚<rt>おぼ</rt></ruby>えている",
    "zh-Hans": "我还记得"
  },
  "collage-disappear": {
    "zh-Hant": "Why did it<br>have to<br>disappear?",
    "en": "Why did it<br>have to<br>disappear?",
    "ja": "どうして<br><ruby>消<rt>き</rt></ruby>えて<br>しまったの？",
    "zh-Hans": "为什么<br>一定要<br>消失呢？"
  },
  "collage-teacher": {
    "zh-Hant": "Does teacher<br>not like me<br>anymore?",
    "en": "Does my teacher<br>not like me<br>anymore?",
    "ja": "<ruby>先生<rt>せんせい</rt></ruby>はもう<br>ぼくが<ruby>好<rt>す</rt></ruby>きでは<br>ないのかな？",
    "zh-Hans": "老师是不是<br>不喜欢我了？"
  },
  "collage-episode": {
    "zh-Hant": "Just<br>one more<br>episode!",
    "en": "Just<br>one more<br>episode!",
    "ja": "もう<ruby>一話<rt>いちわ</rt></ruby><br>だけ！",
    "zh-Hans": "再看一集<br>就好！"
  }
};
  const TEACHING_ART_LAYOUT = {
  "tree": {
    "癡": {
      "x": 51,
      "y": 57,
      "tone": "light",
      "reason": "The complete redraw places the universal question mark in the original label position; place the teaching term immediately above the thought cloud on the tree trunk."
    }
  },
  "six": {
    "眼界": {
      "x": 8.6377,
      "y": 13.5,
      "reason": "Align this teaching column with its corresponding frame in the complete clear hand-drawn redraw; preserve its authored row and word."
    },
    "色界": {
      "x": 8.6377,
      "y": 20.5,
      "reason": "Align this teaching column with its corresponding frame in the complete clear hand-drawn redraw; preserve its authored row and word."
    },
    "耳界": {
      "x": 24.5876,
      "y": 13.5,
      "reason": "Align this teaching column with its corresponding frame in the complete clear hand-drawn redraw; preserve its authored row and word."
    },
    "聲界": {
      "x": 24.5876,
      "y": 20.5,
      "reason": "Align this teaching column with its corresponding frame in the complete clear hand-drawn redraw; preserve its authored row and word."
    },
    "鼻界": {
      "x": 40.7854,
      "y": 13.5,
      "reason": "Align this teaching column with its corresponding frame in the complete clear hand-drawn redraw; preserve its authored row and word."
    },
    "香界": {
      "x": 40.7854,
      "y": 20.5,
      "reason": "Align this teaching column with its corresponding frame in the complete clear hand-drawn redraw; preserve its authored row and word."
    },
    "舌界": {
      "x": 56.8593,
      "y": 13.5,
      "reason": "Align this teaching column with its corresponding frame in the complete clear hand-drawn redraw; preserve its authored row and word."
    },
    "味界": {
      "x": 56.8593,
      "y": 20.5,
      "reason": "Align this teaching column with its corresponding frame in the complete clear hand-drawn redraw; preserve its authored row and word."
    },
    "身界": {
      "x": 72.6026,
      "y": 13.5,
      "reason": "Align this teaching column with its corresponding frame in the complete clear hand-drawn redraw; preserve its authored row and word."
    },
    "觸界": {
      "x": 72.6026,
      "y": 20.5,
      "reason": "Align this teaching column with its corresponding frame in the complete clear hand-drawn redraw; preserve its authored row and word."
    },
    "意界": {
      "x": 89.007,
      "y": 13.5,
      "reason": "Align this teaching column with its corresponding frame in the complete clear hand-drawn redraw; preserve its authored row and word."
    },
    "法界": {
      "x": 89.007,
      "y": 20.5,
      "reason": "Align this teaching column with its corresponding frame in the complete clear hand-drawn redraw; preserve its authored row and word."
    },
    "眼識界": {
      "x": 8.6377,
      "y": 39,
      "reason": "Align this teaching column with its corresponding frame in the complete clear hand-drawn redraw; preserve its authored row and word."
    },
    "耳識界": {
      "x": 24.5876,
      "y": 39,
      "reason": "Align this teaching column with its corresponding frame in the complete clear hand-drawn redraw; preserve its authored row and word."
    },
    "鼻識界": {
      "x": 40.7854,
      "y": 39,
      "reason": "Align this teaching column with its corresponding frame in the complete clear hand-drawn redraw; preserve its authored row and word."
    },
    "舌識界": {
      "x": 56.8593,
      "y": 39,
      "reason": "Align this teaching column with its corresponding frame in the complete clear hand-drawn redraw; preserve its authored row and word."
    },
    "身識界": {
      "x": 72.6026,
      "y": 39,
      "reason": "Align this teaching column with its corresponding frame in the complete clear hand-drawn redraw; preserve its authored row and word."
    },
    "意識界": {
      "x": 89.007,
      "y": 39,
      "reason": "Align this teaching column with its corresponding frame in the complete clear hand-drawn redraw; preserve its authored row and word."
    }
  },
  "station": {
    "眼站": {
      "x": 17.67589,
      "y": 16.64306,
      "safeBox": [
        10.00495,
        12.32295,
        25.34684,
        20.96318
      ],
      "reason": "Center the existing station name on its corresponding clean placard in the full redraw; the fourth original circle was removed at the author’s request."
    },
    "耳站": {
      "x": 39.14489,
      "y": 16.64306,
      "safeBox": [
        31.4257,
        12.32295,
        46.86408,
        20.96318
      ],
      "reason": "Center the existing station name on its corresponding clean placard in the full redraw; the fourth original circle was removed at the author’s request."
    },
    "鼻站": {
      "x": 60.75862,
      "y": 16.64306,
      "safeBox": [
        53.03943,
        12.32295,
        68.47781,
        20.96318
      ],
      "reason": "Center the existing station name on its corresponding clean placard in the full redraw; the fourth original circle was removed at the author’s request."
    },
    "身站": {
      "x": 82.22762,
      "y": 16.64306,
      "safeBox": [
        74.55667,
        12.32295,
        89.89856,
        20.96318
      ],
      "reason": "Center the existing station name on its corresponding clean placard in the full redraw; the fourth original circle was removed at the author’s request."
    }
  },
  "eye": {
    "眼": {
      "x": 6,
      "y": 27,
      "reason": "Place the eye term in the clear window beside the eye, leaving the pupil and nose visible."
    },
    "眼觸生受": {
      "x": 63,
      "y": 35.8,
      "reason": "Keep the feeling term below and left of the smile, above the gripping paw in its top-right panel."
    }
  },
  "ear": {
    "耳": {
      "x": 6,
      "y": 20,
      "reason": "Place the ear term beside the outer ear, clear of the face and raised student paw."
    },
    "耳觸生受": {
      "x": 63,
      "y": 35.8,
      "reason": "Keep the feeling term below and left of the open mouth and above the clenched fists."
    }
  },
  "tongue": {
  "舌": {
    "x": 24,
    "y": 45,
    "reason": "Place the tongue term on the table apron below the extended front paw, preserving the licking action."
  },
  "舌觸生受": {
    "x": 75,
    "y": 44,
    "reason": "Place the unchanged feeling term below the licking tongue in its own upper-right panel."
  },
  "舌觸生想": {
    "x": 37.1,
    "y": 53.7,
    "reason": "Use the actual blank header right of kitten ears and above the locally lowered thought strawberry; complete full-language phrase and font retained."
  }
},
  "mind": {
  "法界": {
    "x": 35.5,
    "y": 33,
    "reason": "Use the lower grass inside the remembered scene, leaving both friends’ faces and paws visible."
  },
  "意識": {
    "x": 12,
    "y": 17,
    "languages": {
      "ja": {
        "x": 19.5,
        "y": 17
      }
    },
    "reason": "Keep the complete consciousness term on or beside its brain/forehead, clear of eyes during longer captions. English owns fixed .90 two-row leading at unchanged font/fullword."
  },
  "意觸生想": {
    "x": 37.1,
    "y": 53.7,
    "reason": "Actual right portion of lower-left header: clear of main kitten ears and the locally corrected remembered friend head; complete words and native font retained."
  }
},
  "body": {
    "身識": {
      "x": 21,
      "y": 10.5,
      "languages": {
        "zh-Hant": { "x": 21, "y": 10.5 },
        "zh-Hans": { "x": 21, "y": 10.5 },
        "en": { "x": 31, "y": 14 },
        "ja": { "x": 29, "y": 14 }
      },
      "integratedLandscapeCaption": {
        "languages": ["zh-Hant", "zh-Hans"],
        "minWidth": 720,
        "minHeight": 521,
        "x": 30.5,
        "y": 14,
        "appliesWhen": "Decoded wide artwork, landscape integrated reader, caption visible; disabled in Pure mode and original-image fallback."
      },
      "reason": "Place the consciousness term beside the forehead and brain with authored locale anchors and unchanged fonts; retain shared caption avoidance."
    },
    "身": {
      "x": 23,
      "y": 46,
      "reason": "Keep the body term below the petting fingers on the golden lap, within the top-left panel."
    },
    "可觸界": {
      "x": 39,
      "y": 30,
      "reason": "Use the upper-back and background area beside the gray cat’s face, leaving its face and the petting contact visible."
    },
    "身觸生受": {
      "x": 65,
      "y": 45.5,
      "reason": "Use the lower sleeve area, clear of the gray cat’s face and stroking fingers in the top-right panel."
    }
  },
  "nose": {
  "鼻識": {
    "x": 23,
    "y": 17,
    "languages": {
      "ja": {
        "x": 14.8,
        "y": 17
      }
    },
    "reason": "Actual new nose forehead: same font and term; Japanese uses left side of the brain/forehead to clear eyes under longer captions."
  }
}
};
  const WIDE_IMAGES = new Set(Object.keys(ART_RATIOS));
  function normalizeLang(raw) {
    const value = typeof raw === 'string' ? raw.trim().toLowerCase() : '';
    if (['zh-hans', 'zh-cn', 'zh-sg', 'hans'].includes(value)) return 'zh-Hans';
    if (value === 'en' || value.startsWith('en-')) return 'en';
    if (['ja', 'jp', 'jpn'].includes(value) || value.startsWith('ja-')) return 'ja';
    return 'zh-Hant';
  }
  function resolveLang() {
    try { const query = new URLSearchParams(location.search).get('lang'); if (query) return normalizeLang(query); } catch {}
    // The existing outer reader omits its explicit zh-Hant when constructing
    // an iframe. Preserve query precedence locally, without changing that
    // shared reader or overriding a standalone book's own query.
    try {
      if (window.parent !== window) {
        const parentURL = new URL(window.parent.location.href);
        if (parentURL.origin === location.origin && parentURL.pathname.endsWith('/game_antigravity/reader.html') && parentURL.searchParams.get('book') === 'six-senses') {
          const query = parentURL.searchParams.get('lang'); if (query) return normalizeLang(query);
        }
      }
    } catch {}
    try { const prefs = JSON.parse(localStorage.getItem('sutrazen.ag.prefs.v1') || 'null'); if (prefs?.lang) return normalizeLang(prefs.lang); } catch {}
    return 'zh-Hant';
  }
  function artKey(name) { return String(name || '').split(/[?#]/)[0].split('/').pop().replace(/\.(?:webp|jpe?g|png)$/i, ''); }
  function getWideSrc(name) {
    const key = artKey(name);
    const revisions = {
      nose: 'nose-eye-style-brain-v4.webp',
      tongue: 'tongue-eye-style-berry-v3.webp',
      mind: 'mind-eye-style-header-v5.webp',
      tree: 'tree-wide.webp',
    };
    if (revisions[key]) return 'images/wide/' + revisions[key] + '?v=reader-corrections-20261212-1';
    return WIDE_IMAGES.has(key) ? 'images/wide/' + key + '-wide.jpg?v=six-wide-1' : '';
  }
  function getWideScale(name, ratio) { return 2612 / (1080 * (Number.isFinite(ratio) && ratio > 0 ? ratio : ART_RATIOS[artKey(name)] || 1.5)); }
  function getUI(lang) {
    const value = UI[normalizeLang(lang)];
    return { ...value, scenePrefix: (n, title) => value.scenePrefix.replace('{n}', String(n)).replace('{title}', title), pagePos: (i, n) => value.pagePos.replace('{i}', String(i)).replace('{n}', String(n)) };
  }
  function getLocalizedScenes(baseScenes, lang) {
    const normalized = normalizeLang(lang);
    if (normalized === 'zh-Hant') return baseScenes;
    const overrides = SCENES_I18N[normalized], terms = OVERLAY_TEXT[normalized];
    if (baseScenes.length !== overrides.length) throw new Error('Six Senses scene count mismatch.');
    return baseScenes.map((base, si) => {
      const localized = overrides[si];
      if (localized.pages.length !== base.pages.length) throw new Error('Six Senses page count mismatch.');
      return { ...base, ...localized, pages: base.pages.map((page, pi) => ({
        ...page, ...localized.pages[pi], ...(page.overlays ? { overlays: page.overlays.map(item => {
          const translation = terms[item.text];
          if (!translation) throw new Error('Missing Six Senses overlay translation.');
          return { ...item, ...translation };
        }) } : {}),
      })) };
    });
  }
  function getSceneArtLabels(name, lang) {
    const normalized = normalizeLang(lang);
    return (ART_LABELS_LAYOUT[artKey(name)] || []).map(item => ({ ...item, size: item.sizes[normalized], html: ART_LABEL_TEXT[item.id][normalized] }));
  }
  function getTeachingArtLayout(name, originalText, lang = 'zh-Hant') {
    const item = TEACHING_ART_LAYOUT[artKey(name)]?.[originalText];
    return item ? { ...item, ...item.languages?.[normalizeLang(lang)] } : null;
  }
  return Object.freeze({ SUPPORTED, WIDE_SCALE, WIDE_IMAGES, normalizeLang, resolveLang, getWideSrc, getWideScale, getUI, getLocalizedScenes, getSceneArtLabels, getTeachingArtLayout });
})();
