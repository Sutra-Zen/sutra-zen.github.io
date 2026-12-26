// Four-language page overlays for the unchanged 77-step Twelve Links book.
window.TWELVE_LINKS_I18N = (() => {
  const SUPPORTED = [
  "zh-Hant",
  "zh-Hans",
  "en",
  "ja"
];
  const UI = {
  "zh-Hant": {
    "docTitle": "十二因緣｜SutraZen 翻頁繪本",
    "h1": "十二因緣翻頁繪本",
    "backPortrait": "‹ 十二因緣導讀",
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
    "heartAria": "心經直書，從右往左讀，可橫向捲動",
    "heartTitle": "般若波羅蜜多心經",
    "pagePos": "{i} / {n} 頁",
    "overlayAria": "圖中的文字",
    "navigationAria": "繪本翻頁",
    "selectAria": "選擇分鏡",
    "altSuffix": "，使用者提供原圖。",
    "restart": "回到第一頁",
    "closeSubtitles": "關閉字幕",
    "openSubtitles": "打開字幕"
  },
  "zh-Hans": {
    "docTitle": "十二因缘｜SutraZen 翻页绘本",
    "h1": "十二因缘翻页绘本",
    "backPortrait": "‹ 十二因缘导读",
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
    "heartAria": "心经直书，从右往左读，可横向卷动",
    "heartTitle": "般若波罗蜜多心经",
    "pagePos": "{i} / {n} 页",
    "overlayAria": "图中的文字",
    "navigationAria": "绘本翻页",
    "selectAria": "选择分镜",
    "altSuffix": "，使用者提供原图。",
    "restart": "回到第一页",
    "closeSubtitles": "关闭字幕",
    "openSubtitles": "打开字幕"
  },
  "en": {
    "docTitle": "Dependent Origination | SutraZen Picture Book",
    "h1": "Dependent Origination Picture Book",
    "backPortrait": "‹ Dependent Origination Guide",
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
    "heartAria": "The Heart Sutra, horizontal English reading",
    "heartTitle": "The Heart Sutra",
    "pagePos": "{i} / {n} pages",
    "overlayAria": "Labels in the illustration",
    "navigationAria": "Picture book pages",
    "selectAria": "Choose a scene",
    "altSuffix": " — original illustration supplied by the author.",
    "restart": "Return to First Page",
    "closeSubtitles": "Hide Captions",
    "openSubtitles": "Show Captions"
  },
  "ja": {
    "docTitle": "十二縁起｜SutraZen 絵本リーダー",
    "h1": "十二縁起 絵本リーダー",
    "backPortrait": "‹ 十二縁起ガイド",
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
    "heartAria": "般若心経の縦書き、右から左へ横スクロールして読めます",
    "heartTitle": "般若波羅蜜多心経",
    "pagePos": "{i} / {n} 頁",
    "overlayAria": "絵の中のことば",
    "navigationAria": "絵本のページ送り",
    "selectAria": "場面を選ぶ",
    "altSuffix": "。著者提供の原画。",
    "restart": "最初のページへ",
    "closeSubtitles": "字幕を閉じる",
    "openSubtitles": "字幕を開く"
  }
};
  const EDITIONS = {
  "zh-Hans": {
    "lang": "zh-Hans",
    "bookTitle": "十二因缘",
    "pages": [
      {
        "title": "生老病死总览",
        "verse": "《杂阿含经》第285经\n世间难入，所谓若生，若老，若病，若死；若迁，若受生，然诸众生生、老、死，上及所依，不如实知。」",
        "lines": [
          "佛陀看著生命的流转，心里泛起一丝怜悯：「活著，好像真的不容易。」",
          "我们在生与死之间，不断地奔跑、疲累。"
        ],
        "source": "../#sa285"
      },
      {
        "title": "生老病死总览",
        "verse": "《杂阿含经》第285经\n世间难入，所谓若生，若老，若病，若死；若迁，若受生，然诸众生生、老、死，上及所依，不如实知。」",
        "lines": [
          "但，我们真的看清这场旅程背后的秘密了吗？",
          "所有的忧伤与疲惫，到底是从哪里开始的？"
        ],
        "source": "../#sa285"
      },
      {
        "title": "第12支-老死",
        "verse": "《杂阿含经》第298经\n云何为老？若发白露顶，皮缓根熟，支弱背偻，垂头呻吟，短气前输，拄杖而行，身体黧黑，四体斑驳，暗钝垂熟，造行艰难羸劣，是名为老。云何为死？彼彼众生，彼彼种类没、迁移、身坏、寿尽、火离、命灭，舍阴时到，是名为死。此死及前说老，是名老死。",
        "lines": [
          "什么是老与死呢？是原本的毛色变白了，是需要拄著拐杖才能前行的沉重。",
          "当身体衰老、呼吸止息，我们不得不放下这期生命的负担。"
        ],
        "source": "../#sa298"
      },
      {
        "title": "第12支-老死",
        "verse": "《杂阿含经》第287经\n「何法无故则老死无？何法灭故老死灭？」即正思惟，生如实无间等：「生无故老死无，生灭故老死灭。」",
        "lines": [
          "这份无法逃避的恐惧，让佛陀陷入了更深的思考。",
          "佛陀想著：「如果有一样东西从未开始，那它是不是就不会结束？」"
        ],
        "source": "../#sa287"
      },
      {
        "title": "第12支-老死",
        "verse": "《杂阿含经》第287经\n「何法无故则老死无？何法灭故老死灭？」即正思惟，生如实无间等：「生无故老死无，生灭故老死灭。」",
        "lines": [
          "原来，如果不曾「出生」，就不会有后来的「衰老」与「死亡」。",
          "所有的「老死」，都是因为有了「生」才跟著出现的。"
        ],
        "source": "../#sa287"
      },
      {
        "title": "第11支-生",
        "verse": "《杂阿含经》第298经\n云何为生？若彼彼众生，彼彼身种类生，超越和合出生，得阴、得界、得入处、得命根，是名为生。",
        "lines": [
          "看，一个新生命降临了，",
          "「生」让我们获得了身体、感官，还有那股持续跳动的生命力。"
        ],
        "source": "../#sa298"
      },
      {
        "title": "第11支-生",
        "verse": "《杂阿含经》第285经\n「何法有故生有？何法缘故生有？」即正思惟，起无间等，知：「有有故生有，有缘故生有。」",
        "lines": [
          "为什么会有「生」呢？",
          "原来，在出生之前，我们已经「怀」著一股强大的业力惯性，这就是「有」。"
        ],
        "source": "../#sa285"
      },
      {
        "title": "第11支-生",
        "verse": "《杂阿含经》第285经\n「何法有故生有？何法缘故生有？」即正思惟，起无间等，知：「有有故生有，有缘故生有。」",
        "lines": [
          "就像种子已经熟透，只要因缘成熟，它必然会破土而出，变成一个新的生命。"
        ],
        "source": "../#sa285"
      },
      {
        "title": "第10支-有",
        "verse": "《杂阿含经》第298经\n云何为有？三有－欲有、色有、无色有。",
        "lines": [
          "「有」是什么呢？它就像是一份已经写好的「生命预约单」。",
          "无论是想要满足欲望的世界、想要拥有形体的世界，还是纯粹心灵的世界，"
        ],
        "source": "../#sa298"
      },
      {
        "title": "第10支-有",
        "verse": "《杂阿含经》第298经\n云何为有？三有－欲有、色有、无色有。",
        "lines": [
          "这股存在的惯性已经熟透了，就像怀胎足月的母亲，新生命已呼之欲出。",
          "这是一股不可逆转的势能，预示著下一场旅程的开始。"
        ],
        "source": "../#sa298"
      },
      {
        "title": "第10支-有",
        "verse": "《杂阿含经》第285经\n「何法有故有有？何法缘故有有？」即正思惟，如实无间等起，知：「取有故有有，取缘故有有。」",
        "lines": [
          "佛陀继续思考：「有」到底是如何产生的？",
          "原来，是因为我们在心里「抓」得太紧了。"
        ],
        "source": "../#sa285"
      },
      {
        "title": "第10支-有",
        "verse": "《杂阿含经》第285经\n「何法有故有有？何法缘故有有？」即正思惟，如实无间等起，知：「取有故有有，取缘故有有。」",
        "lines": [
          "因为对喜欢的东西不肯放手、对自己的想法深信不疑，",
          "这种「抓取」的力道，最后就捏塑成了我们未来必须承受的命运。"
        ],
        "source": "../#sa285"
      },
      {
        "title": "第9支-取",
        "verse": "《杂阿含经》第298经\n云何为取？四取：欲取、见取、戒取、我取。",
        "lines": [
          "什么是「取」呢？那是内心的渴望变成了「一定要抓在手里」的行动。",
          "就像这只猴子，我们不停地抓取。抓取想要的东西、"
        ],
        "source": "../#sa298"
      },
      {
        "title": "第9支-取",
        "verse": "《杂阿含经》第298经\n云何为取？四取：欲取、见取、戒取、我取。",
        "lines": [
          "抓取「我是对的」那份固执、抓取僵化的习惯，",
          "还有「抓取」最难放下的那个「我」。"
        ],
        "source": "../#sa298"
      },
      {
        "title": "第9支-取",
        "verse": "《杂阿含经》第298经\n云何为取？四取：欲取、见取、戒取、我取。",
        "lines": [
          "我们以为抓得越多就越安全，却没发现双手早已累得不能动弹。"
        ],
        "source": "../#sa298"
      },
      {
        "title": "第9支-取",
        "verse": "《杂阿含经》第285经\n「取复何缘？何法有故取有？何法缘故取有？」即正思惟，如实无间等起，知：取法味著、顾念、心缚，爱欲增长，彼爱有故取有；",
        "lines": [
          "佛陀问：为什么这只手就是舍不得松开？",
          "原来，是因为我们太迷恋那种甜美的滋味，心被牵绊住了。"
        ],
        "source": "../#sa285"
      },
      {
        "title": "第9支-取",
        "verse": "《杂阿含经》第285经\n「取复何缘？何法有故取有？何法缘故取有？」即正思惟，如实无间等起，知：取法味著、顾念、心缚，爱欲增长，彼爱有故取有；",
        "lines": [
          "因为心里有著深深的「爱」与渴求，手才会不由自主地伸出去。",
          "所有的「抓取」，其实都源自于那一颗「放不下、渴求更多」的心。"
        ],
        "source": "../#sa285"
      },
      {
        "title": "第8支-爱",
        "verse": "《杂阿含经》第298经\n彼云何为爱？谓三爱。欲爱、色爱、无色爱。",
        "lines": [
          "「爱」，在佛法里的原意接近「渴爱」。",
          "它就像在喝一杯加了盐的酒，喝的时候很甜美，但越喝却越渴。"
        ],
        "source": "../#sa298"
      },
      {
        "title": "第8支-爱",
        "verse": "《杂阿含经》第298经\n彼云何为爱？谓三爱。欲爱、色爱、无色爱。",
        "lines": [
          "我们渴求感官的快乐、渴求完美的自我，甚至渴求永恒的存在。",
          "这种「想要更多」的冲动，让我们上瘾，不停地追逐下一杯。"
        ],
        "source": "../#sa298"
      },
      {
        "title": "第8支-爱",
        "verse": "《杂阿含经》第292经\n比丘思量观察正尽苦，究竟苦边。则思量彼爱何因、何集、何生、何触？知彼爱受因、受集、受生、受触。",
        "lines": [
          "佛陀停下脚步问：「这份永不满足的口渴，是从哪里来的呢？」。",
          "原来，是因为我们太在乎那些「感受」了。"
        ],
        "source": "../#sa292"
      },
      {
        "title": "第8支-爱",
        "verse": "《杂阿含经》第292经\n比丘思量观察正尽苦，究竟苦边。则思量彼爱何因、何集、何生、何触？知彼爱受因、受集、受生、受触。",
        "lines": [
          "当舒服的「感受」传来，我们就生起了想要留住它的「爱」。",
          "如果我们能看清「感受」只是一时的波浪，不再被它牵著走，"
        ],
        "source": "../#sa292"
      },
      {
        "title": "第8支-爱",
        "verse": "《杂阿含经》第292经\n比丘思量观察正尽苦，究竟苦边。则思量彼爱何因、何集、何生、何触？知彼爱受因、受集、受生、受触。",
        "lines": [
          "那份焦虑的渴求，就会在宁静中慢慢平息。"
        ],
        "source": "../#sa292"
      },
      {
        "title": "第7支-受",
        "verse": "《杂阿含经》第298经\n云何为受？谓三受。苦受、乐受、不苦不乐受。",
        "lines": [
          "「受」，是生命对世界最直接的反应。它有三种滋味：",
          "有时是甜美的快乐，有时是苦涩的疼痛，有时像白开水一样平淡。"
        ],
        "source": "../#sa298"
      },
      {
        "title": "第7支-受",
        "verse": "《杂阿含经》第298经\n云何为受？谓三受。苦受、乐受、不苦不乐受。",
        "lines": [
          "感受就像「射入眼睛的一只箭」，是如此直接且无法回避。",
          "无论是快乐还是痛苦，都会惊扰我们内心的平静。"
        ],
        "source": "../#sa298"
      },
      {
        "title": "第7支-受",
        "verse": "《杂阿含经》第292经\n思量彼受何因、何集、何生、何触？知彼受触因、触集、触生、触缘。",
        "lines": [
          "佛陀思考著：这只箭是从哪里射出来的呢？",
          "原来，是因为有了「触」，也就是感官与世界的「碰撞」。"
        ],
        "source": "../#sa292"
      },
      {
        "title": "第7支-受",
        "verse": "《杂阿含经》第292经\n思量彼受何因、何集、何生、何触？知彼受触因、触集、触生、触缘。",
        "lines": [
          "如果没有那场碰撞，这份强烈的感受就不会生起。",
          "看清这点，我们就找到了终结烦恼的关键路径。"
        ],
        "source": "../#sa292"
      },
      {
        "title": "第6支-触",
        "verse": "《杂阿含经》第298经\n云何为触？谓六触身。眼触身、耳触身、鼻触身、舌触身、身触身、意触身。",
        "lines": [
          "什么是「触」呢？它是生命与世界在握手。",
          "当眼睛对上色彩、耳朵对上声音、"
        ],
        "source": "../#sa298"
      },
      {
        "title": "第6支-触",
        "verse": "《杂阿含经》第298经\n云何为触？谓六触身。眼触身、耳触身、鼻触身、舌触身、身触身、意触身。",
        "lines": [
          "我们的手轻轻牵在一起，觉知的火花就在那一瞬间点燃了。",
          "我们透过六种方式触摸这个世界，就像两只手掌相击，"
        ],
        "source": "../#sa298"
      },
      {
        "title": "第6支-触",
        "verse": "《杂阿含经》第298经\n云何为触？谓六触身。眼触身、耳触身、鼻触身、舌触身、身触身、意触身。",
        "lines": [
          "清脆地拍出了一声「存在」的响声。"
        ],
        "source": "../#sa298"
      },
      {
        "title": "第6支-触",
        "verse": "《杂阿含经》第292经\n思量彼触何因、何集、何生、何触？当知彼触六入处因、六入处集、六入处生、六入处触。",
        "lines": [
          "佛陀思考：是什么让这份「接触」成为可能？",
          "原来，是因为我们早就盖好了那座「六扇窗户的房子」。"
        ],
        "source": "../#sa292"
      },
      {
        "title": "第6支-触",
        "verse": "《杂阿含经》第292经\n思量彼触何因、何集、何生、何触？当知彼触六入处因、六入处集、六入处生、六入处触。",
        "lines": [
          "因为有了眼、耳、鼻、舌、身、意这些感官门户，",
          "世界才能透过这些窗口，与我们正式相遇。"
        ],
        "source": "../#sa292"
      },
      {
        "title": "第6支-触",
        "verse": "《杂阿含经》第292经\n思量彼触何因、何集、何生、何触？当知彼触六入处因、六入处集、六入处生、六入处触。",
        "lines": [
          "看清了门户的运作，我们就掌握了不被外境牵著走的秘密。"
        ],
        "source": "../#sa292"
      },
      {
        "title": "第5支-六入处",
        "verse": "《杂阿含经》第298经\n云何为六入处？谓六内入处。眼入处、耳入处、鼻入处、舌入处、身入处、意入处。",
        "lines": [
          "身体，就像是一座奇妙的空房子。装设了六扇通往世界的窗户：",
          "眼睛看见色彩，耳朵听见声音，鼻子闻到气味，"
        ],
        "source": "../#sa298"
      },
      {
        "title": "第5支-六入处",
        "verse": "《杂阿含经》第298经\n云何为六入处？谓六内入处。眼入处、耳入处、鼻入处、舌入处、身入处、意入处。",
        "lines": [
          "舌头尝到酸甜，皮肤感觉冷热，心里涌现念头。",
          "这六扇窗，是我们感知这世界的唯一通道，我们称为「六入处」。"
        ],
        "source": "../#sa298"
      },
      {
        "title": "第5支-六入处",
        "verse": "《杂阿含经》第292经\n思量彼六入处何因、何集、何生、何触？知彼六入处名色因、名色集、名色生、名色触。",
        "lines": [
          "佛陀思考：「这六扇窗户，又是依靠什么才盖起来的呢？」",
          "原来，如果没有这座房子的身心框架，窗户就没有地方可以安置。"
        ],
        "source": "../#sa292"
      },
      {
        "title": "第5支-六入处",
        "verse": "《杂阿含经》第292经\n思量彼六入处何因、何集、何生、何触？知彼六入处名色因、名色集、名色生、名色触。",
        "lines": [
          "这六扇窗是依附在「名色」，也就是我们的身心结构之上。",
          "看清了这座房子的地基，我们就找到了不被感官囚禁的秘密。"
        ],
        "source": "../#sa292"
      },
      {
        "title": "第4支-名色",
        "verse": "《杂阿含经》第298经\n云何名？谓四无色阴。受阴、想阴、行阴、识阴。云何色？谓四大、四大所造色，是名为色。此色及前所说名，是为名色。",
        "lines": [
          "「名色」就是我们身心的全貌。",
          "色，就像是一只航行在生死大河里的「木船」，它是我们的身体。"
        ],
        "source": "../#sa298"
      },
      {
        "title": "第4支-名色",
        "verse": "《杂阿含经》第298经\n云何名？谓四无色阴。受阴、想阴、行阴、识阴。云何色？谓四大、四大所造色，是名为色。此色及前所说名，是为名色。",
        "lines": [
          "名，则是船上的「乘客」，包含你的感受、标签想法与造作的动力。",
          "船（也就是色）载著人，人（也就是名）引导船；"
        ],
        "source": "../#sa298"
      },
      {
        "title": "第4支-名色",
        "verse": "《杂阿含经》第298经\n云何名？谓四无色阴。受阴、想阴、行阴、识阴。云何色？谓四大、四大所造色，是名为色。此色及前所说名，是为名色。",
        "lines": [
          "没有船，人无法航行；没有人，船只是漂流的木头。"
        ],
        "source": "../#sa298"
      },
      {
        "title": "第4支-名色",
        "verse": "《杂阿含经》第292经\n思量名色何因、何集、何生、何触？知彼名色识因、识集、识生、识触。",
        "lines": [
          "佛陀思考：是谁让这场航行开始的？原来，是那股被称为「识」的觉知能量。"
        ],
        "source": "../#sa292"
      },
      {
        "title": "第4支-名色",
        "verse": "《杂阿含经》第292经\n思量名色何因、何集、何生、何触？知彼名色识因、识集、识生、识触。",
        "lines": [
          "「识」与「名色」辗转相依，就像「旋转动力」和「水流」形成的漩涡。",
          "当「识」不再执著这场航行，名色的沉重负担，也就能在宁静中放下了。"
        ],
        "source": "../#sa292"
      },
      {
        "title": "第3支-识",
        "verse": "《杂阿含经》第298经\n云何为识？谓六识身——眼识身、耳识身、鼻识身、舌识身、身识身、意识身。",
        "lines": [
          "什么是「识」呢？它是住在我们心里的观察者。",
          "透过眼睛、耳朵和身体，它让我们知道世界是什么样子。"
        ],
        "source": "../#sa298"
      },
      {
        "title": "第3支-识",
        "verse": "《杂阿含经》第289经\n彼心、意、识日夜时刻，须臾转变，异生、异灭。犹如猕猴游林树间，须臾处处，攀捉枝条，放一取一。彼心、意、识亦复如是，异生、异灭。",
        "lines": [
          "但佛陀发现，这个观察者像极了一只在林间跳跃的小猴子。",
          "你看，这只猴子刚放掉旧的树枝，下一秒又急著抓取新的。"
        ],
        "source": "../#sa289"
      },
      {
        "title": "第3支-识",
        "verse": "《杂阿含经》第289经\n彼心、意、识日夜时刻，须臾转变，异生、异灭。犹如猕猴游林树间，须臾处处，攀捉枝条，放一取一。彼心、意、识亦复如是，异生、异灭。",
        "lines": [
          "这就像你在滑手机：依著眼睛与画面，生起看见的识。",
          "看见有趣的内容，心里感到愉快，也生起继续看的念头。"
        ],
        "source": "../#sa289"
      },
      {
        "title": "第3支-识",
        "verse": "《杂阿含经》第289经\n彼心、意、识日夜时刻，须臾转变，异生、异灭。犹如猕猴游林树间，须臾处处，攀捉枝条，放一取一。彼心、意、识亦复如是，异生、异灭。",
        "lines": [
          "这个念头带动手指往下滑，又看见了下一则内容。",
          "就像小猴子换著抓树枝，我们的心也在不同的经验间不断转变。"
        ],
        "source": "../#sa289"
      },
      {
        "title": "第3支-识",
        "verse": "《杂阿含经》第289经\n彼心、意、识日夜时刻，须臾转变，异生、异灭。犹如猕猴游林树间，须臾处处，攀捉枝条，放一取一。彼心、意、识亦复如是，异生、异灭。",
        "lines": [
          "在不断的「放」与「取」之间，交织成了停不下来的人生。",
          "别被此刻的念头骗了，那只是猴子随手抓起的一根枝条。"
        ],
        "source": "../#sa289"
      },
      {
        "title": "第3支-识",
        "verse": "《杂阿含经》第292经\n思量彼识何因、何集、何生、何触？知彼识行因、行集、行生、行触。",
        "lines": [
          "而这只猴子之所以停不下来，是因为背后有一股过去养成的惯性。",
          "也就是「行」正在推著它前进。"
        ],
        "source": "../#sa292"
      },
      {
        "title": "第2支-行",
        "verse": "《杂阿含经》第298经\n行有三种。身行、口行、意行。",
        "lines": [
          "什么是「行」呢？我们就像是辛勤的陶艺师。",
          "每天，我们透过行为、说话和念头，不停地捏塑著生命的陶罐。"
        ],
        "source": "../#sa298"
      },
      {
        "title": "第2支-行",
        "verse": "《杂阿含经》第298经\n行有三种。身行、口行、意行。",
        "lines": [
          "这就是「行」，一股内在的推动力量，决定了我们未来的形状。"
        ],
        "source": "../#sa298"
      },
      {
        "title": "第2支-行",
        "verse": "《杂阿含经》第292经\n作诸福行，善识生；作诸不福不善行，不善识生；作无所有行，无所有识生",
        "lines": [
          "当我们心存善念，捏塑出精美的陶罐，我们的心也会随之变得明亮。",
          "就像是造作了良善的行为，就会生起良善的觉知。"
        ],
        "source": "../#sa292"
      },
      {
        "title": "第2支-行",
        "verse": "《杂阿含经》第292经\n作诸福行，善识生；作诸不福不善行，不善识生；作无所有行，无所有识生",
        "lines": [
          "当我们被愤怒驱动，捏塑出破损的陶罐，心灵也会变得混乱。",
          "就像是造作了邪恶的行为，就会生起不善的觉知。"
        ],
        "source": "../#sa292"
      },
      {
        "title": "第2支-行",
        "verse": "《杂阿含经》第292经\n作诸福行，善识生；作诸不福不善行，不善识生；作无所有行，无所有识生",
        "lines": [
          "甚至当我们追求平静，捏塑出空灵的陶罐，也会生起相应的觉知。"
        ],
        "source": "../#sa292"
      },
      {
        "title": "第2支-行",
        "verse": "《杂阿含经》第292经\n思量彼行何因、何集、何生、何触？知彼行无明因、无明集、无明生、无明触。彼福行无明缘，非福行亦无明缘，非福不福行亦无明缘。",
        "lines": [
          "但佛陀发现了一个秘密：为什么我们停不下这双捏塑的手？",
          "那是因为我们还看不清世界的真相，这就是「无明」。"
        ],
        "source": "../#sa292"
      },
      {
        "title": "第1支-无明",
        "verse": "《杂阿含经》第298经\n彼云何无明？若不知前际、不知后际、不知前后际、不知于内、不知于外、不知内外，不知业、不知报、不知业报，不知佛、不知法、不知僧，不知苦、不知集、不知灭、不知道，不知因、不知因所起法，不知善不善、有罪无罪、习不习、若劣若胜、染污清净，分别缘起，皆悉不知；于六触入处，不如实觉知，于彼彼不知、不见、无无间等、痴暗、无明、大冥，是名无明。",
        "lines": [
          "无明代表一种深层的迷失：我们看不清生命的来龙去脉，分不清真实与虚幻，",
          "甚至不知道自己的行为会带来什么结果。"
        ],
        "source": "../#sa298"
      },
      {
        "title": "第1支-无明",
        "verse": "《杂阿含经》第298经\n彼云何无明？若不知前际、不知后际、不知前后际、不知于内、不知于外、不知内外，不知业、不知报、不知业报，不知佛、不知法、不知僧，不知苦、不知集、不知灭、不知道，不知因、不知因所起法，不知善不善、有罪无罪、习不习、若劣若胜、染污清净，分别缘起，皆悉不知；于六触入处，不如实觉知，于彼彼不知、不见、无无间等、痴暗、无明、大冥，是名无明。",
        "lines": [
          "就像这只拿著手杖在黑暗中摸索的小猫。",
          "但是别担心！佛陀已经帮我们把复杂的问题简化了。所谓的「看不清真相」，"
        ],
        "source": "../#sa298"
      },
      {
        "title": "第1支-无明",
        "verse": "《杂阿含经》第298经\n彼云何无明？若不知前际、不知后际、不知前后际、不知于内、不知于外、不知内外，不知业、不知报、不知业报，不知佛、不知法、不知僧，不知苦、不知集、不知灭、不知道，不知因、不知因所起法，不知善不善、有罪无罪、习不习、若劣若胜、染污清净，分别缘起，皆悉不知；于六触入处，不如实觉知，于彼彼不知、不见、无无间等、痴暗、无明、大冥，是名无明。",
        "lines": [
          "其实就是不了解组合成我们的「五个零件」（五受阴），",
          "不了解我们感知世界的「六扇窗户」（六入处），"
        ],
        "source": "../#sa298"
      },
      {
        "title": "第1支-无明",
        "verse": "《杂阿含经》第298经\n彼云何无明？若不知前际、不知后际、不知前后际、不知于内、不知于外、不知内外，不知业、不知报、不知业报，不知佛、不知法、不知僧，不知苦、不知集、不知灭、不知道，不知因、不知因所起法，不知善不善、有罪无罪、习不习、若劣若胜、染污清净，分别缘起，皆悉不知；于六触入处，不如实觉知，于彼彼不知、不见、无无间等、痴暗、无明、大冥，是名无明。",
        "lines": [
          "以及不了解生命苦乐变化的「真相」（四圣谛）。"
        ],
        "source": "../#sa298"
      },
      {
        "title": "明",
        "verse": "《杂阿含经》第298经\n彼云何无明？若不知前际、不知后际、不知前后际、不知于内、不知于外、不知内外，不知业、不知报、不知业报，不知佛、不知法、不知僧，不知苦、不知集、不知灭、不知道，不知因、不知因所起法，不知善不善、有罪无罪、习不习、若劣若胜、染污清净，分别缘起，皆悉不知；于六触入处，不如实觉知，于彼彼不知、不见、无无间等、痴暗、无明、大冥，是名无明。",
        "lines": [
          "这就是为什么我们制作了这套「佛法绘本」。",
          "只要透过这些故事与画面，慢慢看清身心的运作机制，"
        ],
        "source": "../#sa298"
      },
      {
        "title": "明",
        "verse": "《杂阿含经》第298经\n彼云何无明？若不知前际、不知后际、不知前后际、不知于内、不知于外、不知内外，不知业、不知报、不知业报，不知佛、不知法、不知僧，不知苦、不知集、不知灭、不知道，不知因、不知因所起法，不知善不善、有罪无罪、习不习、若劣若胜、染污清净，分别缘起，皆悉不知；于六触入处，不如实觉知，于彼彼不知、不见、无无间等、痴暗、无明、大冥，是名无明。",
        "lines": [
          "你手中的导盲杖就会变成智慧的明灯，从「无明」跨进了充满希望的「明」。"
        ],
        "source": "../#sa298"
      },
      {
        "title": "断无明",
        "verse": "《杂阿含经》第360经\n若思量、若妄想者，则有使攀缘识住；有攀缘识住故，入于名色；入名色故，有未来世生、老、病、死、忧、悲、恼、苦，如是纯大苦聚集。",
        "lines": [
          "由无明进入到明，我们已经看清了，接下来该怎么做呢？",
          "佛陀教我们一个最简单也最难的秘诀：就是「别再加戏」了。"
        ],
        "source": "../#sa360"
      },
      {
        "title": "断无明",
        "verse": "《杂阿含经》第360经\n若思量、若妄想者，则有使攀缘识住；有攀缘识住故，入于名色；入名色故，有未来世生、老、病、死、忧、悲、恼、苦，如是纯大苦聚集。",
        "lines": [
          "我们的心很爱「加戏」，不停地回想过去、不停地幻想未来。",
          "这些念头就像是一个个黏人的钩子，让觉知紧紧地「住」在里面。"
        ],
        "source": "../#sa360"
      },
      {
        "title": "断无明",
        "verse": "《杂阿含经》第360经\n若思量、若妄想者，则有使攀缘识住；有攀缘识住故，入于名色；入名色故，有未来世生、老、病、死、忧、悲、恼、苦，如是纯大苦聚集。",
        "lines": [
          "当你的心被念头钩住，这台「名色」的苦难机器就又开始转动了。"
        ],
        "source": "../#sa360"
      },
      {
        "title": "断无明",
        "verse": "《杂阿含经》第360经\n若不思量、无妄想，无使、无攀缘识住；无攀缘识住故，不入名色，不入名色故，生、老、病、死、忧、悲、恼、苦灭，如是纯大苦聚灭。",
        "lines": [
          "所以，试著让心空出来吧！不去琢磨那些成见标签，不去编织那些故事。",
          "当你不思量、不妄想，那只爱攀缘的猴子就找不到地方落脚。"
        ],
        "source": "../#sa360"
      },
      {
        "title": "断无明",
        "verse": "《杂阿含经》第360经\n若不思量、无妄想，无使、无攀缘识住；无攀缘识住故，不入名色，不入名色故，生、老、病、死、忧、悲、恼、苦灭，如是纯大苦聚灭。",
        "lines": [
          "没有了落脚点，生老病死的沉重连锁，就会在宁静中一片片瓦解。"
        ],
        "source": "../#sa360"
      },
      {
        "title": "无明触／明触",
        "verse": "《杂阿含经》第468经\n有三受。苦受、乐受、不苦不乐受。观于乐受，为断乐受贪使故，于我所修梵行；断苦受瞋恚使故，于我所修梵行；断不苦不乐受痴使故，于我所修梵行。",
        "lines": [
          "过去，当快乐来时，我们像饥渴的人一样紧抓不放（贪）；",
          "当痛苦来时，我们像被火烫到一样愤怒推开（瞋）。"
        ],
        "source": "../#sa468"
      },
      {
        "title": "无明触／明触",
        "verse": "《杂阿含经》第45经\n多闻圣弟子于此六触入处，舍离无明而生明，不生有觉、无觉、有无觉、胜觉、等觉、卑觉、我知我见觉。如是知、如是见已，先所起无明触灭，后明触觉起。",
        "lines": [
          "这就是「无明触」，我们总是加上了「我喜欢」或「我讨厌」的滤镜，",
          "结果把单纯的感受，变成了心里的热恼与大火。"
        ],
        "source": "../#sa45"
      },
      {
        "title": "无明触／明触",
        "verse": "《杂阿含经》第45经\n多闻圣弟子于此六触入处，舍离无明而生明，不生有觉、无觉、有无觉、胜觉、等觉、卑觉、我知我见觉。如是知、如是见已，先所起无明触灭，后明触觉起。",
        "lines": [
          "现在，试著用「明触」来面对吧！就像右边这只清凉的手。",
          "当感受来临时，只是轻轻地知道，"
        ],
        "source": "../#sa45"
      },
      {
        "title": "无明触／明触",
        "verse": "《杂阿含经》第45经\n多闻圣弟子于此六触入处，舍离无明而生明，不生有觉、无觉、有无觉、胜觉、等觉、卑觉、我知我见觉。如是知、如是见已，先所起无明触灭，后明触觉起。",
        "lines": [
          "「这是一个快乐的感受。」，但不去抓它，因为知道它会消失。",
          "「这是一个不舒服的感受。」，但不去恨它，因为知道它只是因缘的产物。"
        ],
        "source": "../#sa45"
      },
      {
        "title": "无明触／明触",
        "verse": "《杂阿含经》第45经\n多闻圣弟子于此六触入处，舍离无明而生明，不生有觉、无觉、有无觉、胜觉、等觉、卑觉、我知我见觉。如是知、如是见已，先所起无明触灭，后明触觉起。",
        "lines": [
          "这就是断开轮回锁链的魔法，把「我感觉」，还原成单纯的「有一个感觉」。"
        ],
        "source": "../#sa45"
      },
      {
        "title": "渴爱之毒／断爱",
        "verse": "《杂阿含经》第291经\n若诸沙门、婆罗门于世间所念端正之色，作常想、恒想、安隐想、无病想、我想、我所想而见，则于此色爱增长；爱增长已，优波提增长，优波提增长已，苦增长；苦增长已，则不解脱生、老、病、死、忧、悲、恼、苦，我说彼不解脱苦。",
        "lines": [
          "为什么大家抢著喝有毒的水？因为他们想著：",
          "这份快乐是真实的，是我可以安全抓在手里、永远属于「我」的。"
        ],
        "source": "../#sa291"
      },
      {
        "title": "渴爱之毒／断爱",
        "verse": "《杂阿含经》第291经\n若诸沙门、婆罗门于世间所念端正之色，作常想、恒想、安隐想、无病想、我想、我所想而见，则于此色爱增长；爱增长已，优波提增长，优波提增长已，苦增长；苦增长已，则不解脱生、老、病、死、忧、悲、恼、苦，我说彼不解脱苦。",
        "lines": [
          "当我们这样想时，心里的渴爱就会疯狂增长，痛苦也跟著长大。",
          "这就是我们「喝下毒水」的过程。"
        ],
        "source": "../#sa291"
      },
      {
        "title": "渴爱之毒／断爱",
        "verse": "《杂阿含经》第291经\n若诸沙门、婆罗门于世间可念端正之色观察如病、如痈、如刺、如杀、无常、苦、空、非我，彼爱则离，爱离故优波提离，优波提离故则苦离，苦离故则生、老、病、死、忧、悲、恼、苦离。",
        "lines": [
          "但佛陀教我们换一副眼镜看世界：",
          "那些看似美好的事物，其实脆弱得像会传染的「病」；"
        ],
        "source": "../#sa291"
      },
      {
        "title": "渴爱之毒／断爱",
        "verse": "《杂阿含经》第291经\n若诸沙门、婆罗门于世间可念端正之色观察如病、如痈、如刺、如杀、无常、苦、空、非我，彼爱则离，爱离故优波提离，优波提离故则苦离，苦离故则生、老、病、死、忧、悲、恼、苦离。",
        "lines": [
          "那些紧抓不放的快乐，其实是刺在心上的「刺」。",
          "看清了这一点，毒水就失去了吸引力。虽然忍受口渴有点辛苦，"
        ],
        "source": "../#sa291"
      },
      {
        "title": "渴爱之毒／断爱",
        "verse": "《杂阿含经》第291经\n若诸沙门、婆罗门于世间可念端正之色观察如病、如痈、如刺、如杀、无常、苦、空、非我，彼爱则离，爱离故优波提离，优波提离故则苦离，苦离故则生、老、病、死、忧、悲、恼、苦离。",
        "lines": [
          "但小猫知道：拒绝这有毒的水，才是对自己最大的温柔。"
        ],
        "source": "../#sa291"
      },
      {
        "title": "心经收尾",
        "verse": "观自在菩萨。行深般若波罗蜜多时。照见五蕴皆空。度一切苦厄。\n舍利子。色不异空。空不异色。色即是空。空即是色。受想行识。亦复如是。\n舍利子。是诸法空相。不生不灭。不垢不净。不增不减。是故空中无色。无受想行识。无眼耳鼻舌身意。无色声香味触法。无眼界。乃至无意识界。无无明。亦无无明尽。乃至无老死。亦无老死尽。\n无苦集灭道。无智亦无得。以无所得故。\n菩提萨埵。依般若波罗蜜多故。心无罣碍。无罣碍故。无有恐怖。远离颠倒梦想。究竟涅槃。\n三世诸佛。依般若波罗蜜多故。得阿耨多罗三藐三菩提。\n故知般若波罗蜜多。是大神咒。是大明咒。是无上咒。是无等等咒。能除一切苦。真实不虚。故说般若波罗蜜多咒。即说咒曰。\n揭谛揭谛。波罗揭谛。波罗僧揭谛。菩提萨婆诃。",
        "lines": [
          "「无无明，亦无无明尽，乃至无老死，亦无老死尽。」",
          "《心经》谈到的这段就是十二因缘法，"
        ],
        "source": "https://cbetaonline.dila.edu.tw/zh/T0251"
      },
      {
        "title": "心经收尾",
        "verse": "观自在菩萨。行深般若波罗蜜多时。照见五蕴皆空。度一切苦厄。\n舍利子。色不异空。空不异色。色即是空。空即是色。受想行识。亦复如是。\n舍利子。是诸法空相。不生不灭。不垢不净。不增不减。是故空中无色。无受想行识。无眼耳鼻舌身意。无色声香味触法。无眼界。乃至无意识界。无无明。亦无无明尽。乃至无老死。亦无老死尽。\n无苦集灭道。无智亦无得。以无所得故。\n菩提萨埵。依般若波罗蜜多故。心无罣碍。无罣碍故。无有恐怖。远离颠倒梦想。究竟涅槃。\n三世诸佛。依般若波罗蜜多故。得阿耨多罗三藐三菩提。\n故知般若波罗蜜多。是大神咒。是大明咒。是无上咒。是无等等咒。能除一切苦。真实不虚。故说般若波罗蜜多咒。即说咒曰。\n揭谛揭谛。波罗揭谛。波罗僧揭谛。菩提萨婆诃。",
        "lines": [
          "当我们点亮了智慧的灯，「黑暗」就不曾真的存在过。",
          "既然黑暗本来就不是实体，当然也就没有所谓的「消灭黑暗」这回事。"
        ],
        "source": "https://cbetaonline.dila.edu.tw/zh/T0251"
      },
      {
        "title": "后记",
        "verse": "本绘本所呈现的内容，系根据《阿含经》所制作。\n为了让读者更亲近佛法，我们以图文并茂的方式，用白话语言说明经意。\n然而，绘本的诠释难免简略，无法完全涵盖原经的深义。\n我们诚挚地鼓励读者参阅原经文，细细品味佛陀的智慧与慈悲，\n也希望这本绘本能成为您走入经藏的起点。",
        "lines": [],
        "source": ""
      }
    ],
    "labels": {
      "第12支 · 老死": "第12支 · 老死",
      "第11支 · 生": "第11支 · 生",
      "第10支 · 有": "第10支 · 有",
      "第9支 · 取": "第9支 · 取",
      "第8支 · 愛": "第8支 · 爱",
      "第7支 · 受": "第7支 · 受",
      "第6支 · 觸": "第6支 · 触",
      "第5支 · 六入處": "第5支 · 六入处",
      "第4支 · 名色": "第4支 · 名色",
      "第3支 · 識": "第3支 · 识",
      "第2支 · 行": "第2支 · 行",
      "第1支 · 無明": "第1支 · 无明",
      "明": "明",
      "斷「無明」": "断「无明」",
      "無明觸": "无明触",
      "明觸": "明触",
      "渴愛之毒": "渴爱之毒",
      "斷「愛」": "断「爱」"
    },
    "sceneTitles": {
      "1": "生老病死总览",
      "2": "第12支-老死",
      "3": "第11支-生",
      "4": "第10支-有",
      "5": "第9支-取",
      "6": "第8支-爱",
      "7": "第7支-受",
      "8": "第6支-触",
      "9": "第5支-六入处",
      "10": "第4支-名色",
      "11": "第3支-识",
      "12": "第2支-行",
      "13": "第1支-无明",
      "14": "明",
      "15": "断无明",
      "16": "无明触／明触",
      "17": "渴爱之毒／断爱",
      "18": "心经收尾"
    },
    "heartHighlight": "无无明。亦无无明尽。乃至无老死。亦无老死尽。"
  },
  "en": {
    "lang": "en",
    "bookTitle": "Dependent Origination",
    "pages": [
      {
        "index": 0,
        "scene": 1,
        "title": "Birth, Aging, Illness, and Death",
        "lines": [
          "The Buddha looked upon the turning of life with compassion: ‘Being alive really isn’t easy.’",
          "Between birth and death, we keep running and growing tired."
        ],
        "verse": "SN 12.10 · Gotama — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 285\n‘Alas, this world has fallen into trouble. It’s born, grows old, dies, passes away, and is reborn, yet it doesn’t understand how to escape from this suffering, from old age and death. Oh, when will an escape be found from this suffering, from old age and death?’",
        "source": "https://suttacentral.net/sn12.10/en/sujato",
        "sourceLabel": "SN 12.10 · Gotama — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 285",
        "quoteId": "sa285-intro"
      },
      {
        "index": 1,
        "scene": 1,
        "title": "Birth, Aging, Illness, and Death",
        "lines": [
          "But have we truly seen the secret behind this journey?",
          "Where do all our sorrow and weariness begin?"
        ],
        "verse": "SN 12.10 · Gotama — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 285\n‘Alas, this world has fallen into trouble. It’s born, grows old, dies, passes away, and is reborn, yet it doesn’t understand how to escape from this suffering, from old age and death. Oh, when will an escape be found from this suffering, from old age and death?’",
        "source": "https://suttacentral.net/sn12.10/en/sujato",
        "sourceLabel": "SN 12.10 · Gotama — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 285",
        "quoteId": "sa285-intro"
      },
      {
        "index": 2,
        "scene": 2,
        "title": "Link 12 · Old Age and Death",
        "lines": [
          "What are old age and death? Fur turns white, and walking becomes so hard that a cane is needed.",
          "As the body grows old and breathing stops, we must lay down the burden of this life."
        ],
        "verse": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298\nAnd what is old age and death? The old age, decrepitude, broken teeth, grey hair, wrinkly skin, diminished vitality, and failing faculties of the various sentient beings in the various orders of sentient beings. This is called old age. The passing away, passing on, disintegration, demise, mortality, death, decease, breaking up of the aggregates, and laying to rest of the corpse of the various sentient beings in the various orders of sentient beings. This is called death. Such is old age, and such is death. This is called old age and death.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "quoteId": "sa298-aging-death"
      },
      {
        "index": 3,
        "scene": 2,
        "title": "Link 12 · Old Age and Death",
        "lines": [
          "This inescapable fear led the Buddha to look more deeply.",
          "He wondered: ‘If something had never begun, would it ever come to an end?’"
        ],
        "verse": "SN 12.65 · The City — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 287\nThen it occurred to me: ‘When what doesn’t exist is there no old age and death? When what ceases do old age and death cease?’\nThen, through rational application of mind, I penetrated with wisdom: ‘When rebirth doesn’t exist there is no old age and death. When rebirth ceases old age and death cease.’",
        "source": "https://suttacentral.net/sn12.65/en/sujato",
        "sourceLabel": "SN 12.65 · The City — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 287",
        "quoteId": "sa287-no-rebirth-no-aging"
      },
      {
        "index": 4,
        "scene": 2,
        "title": "Link 12 · Old Age and Death",
        "lines": [
          "Without being born, there would be no aging or death afterward.",
          "Old age and death follow because there has been rebirth."
        ],
        "verse": "SN 12.65 · The City — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 287\nThen it occurred to me: ‘When what doesn’t exist is there no old age and death? When what ceases do old age and death cease?’\nThen, through rational application of mind, I penetrated with wisdom: ‘When rebirth doesn’t exist there is no old age and death. When rebirth ceases old age and death cease.’",
        "source": "https://suttacentral.net/sn12.65/en/sujato",
        "sourceLabel": "SN 12.65 · The City — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 287",
        "quoteId": "sa287-no-rebirth-no-aging"
      },
      {
        "index": 5,
        "scene": 3,
        "title": "Link 11 · Rebirth",
        "lines": [
          "Look—a new life has arrived!",
          "Rebirth brings us a body, senses, and the steady pulse of life."
        ],
        "verse": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298\nAnd what is rebirth? The rebirth, inception, conception, regeneration, manifestation of the aggregates, and acquisition of the sense fields of the various sentient beings in the various orders of sentient beings. This is called rebirth.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "quoteId": "sa298-rebirth"
      },
      {
        "index": 6,
        "scene": 3,
        "title": "Link 11 · Rebirth",
        "lines": [
          "Why does rebirth happen?",
          "Even before birth, a strong momentum of past actions is already being carried. This is ‘continued existence’."
        ],
        "verse": "SN 12.53 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 285\nContinued existence is a requirement for rebirth.",
        "source": "https://suttacentral.net/sn12.53/en/sujato",
        "sourceLabel": "SN 12.53 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 285",
        "quoteId": "sa285-existence-rebirth"
      },
      {
        "index": 7,
        "scene": 3,
        "title": "Link 11 · Rebirth",
        "lines": [
          "Like a fully ripened seed, when its conditions come together, it breaks through the soil as new life."
        ],
        "verse": "SN 12.53 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 285\nContinued existence is a requirement for rebirth.",
        "source": "https://suttacentral.net/sn12.53/en/sujato",
        "sourceLabel": "SN 12.53 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 285",
        "quoteId": "sa285-existence-rebirth"
      },
      {
        "index": 8,
        "scene": 4,
        "title": "Link 10 · Continued Existence",
        "lines": [
          "What is ‘continued existence’? It is like a reservation already made for another life.",
          "It may be a world of sensual pleasures, a world of form, or a world of mind alone."
        ],
        "verse": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298\nAnd what is continued existence? There are these three states of existence. Existence in the sensual realm, the realm of luminous form, and the formless realm. This is called continued existence.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "quoteId": "sa298-existence"
      },
      {
        "index": 9,
        "scene": 4,
        "title": "Link 10 · Continued Existence",
        "lines": [
          "The momentum of existence has ripened, like a mother ready to give birth: a new life is about to emerge.",
          "This momentum cannot be reversed; it points toward the beginning of another journey."
        ],
        "verse": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298\nAnd what is continued existence? There are these three states of existence. Existence in the sensual realm, the realm of luminous form, and the formless realm. This is called continued existence.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "quoteId": "sa298-existence"
      },
      {
        "index": 10,
        "scene": 4,
        "title": "Link 10 · Continued Existence",
        "lines": [
          "The Buddha kept asking: ‘How does continued existence arise?’",
          "It is because, in our hearts, we hold on too tightly."
        ],
        "verse": "SN 12.53 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 285\nGrasping is a requirement for continued existence.",
        "source": "https://suttacentral.net/sn12.53/en/sujato",
        "sourceLabel": "SN 12.53 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 285",
        "quoteId": "sa285-grasping-existence"
      },
      {
        "index": 11,
        "scene": 4,
        "title": "Link 10 · Continued Existence",
        "lines": [
          "We refuse to let go of what we like, and cling firmly to our own ideas.",
          "This force of grasping shapes the future that we will have to experience."
        ],
        "verse": "SN 12.53 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 285\nGrasping is a requirement for continued existence.",
        "source": "https://suttacentral.net/sn12.53/en/sujato",
        "sourceLabel": "SN 12.53 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 285",
        "quoteId": "sa285-grasping-existence"
      },
      {
        "index": 12,
        "scene": 5,
        "title": "Link 9 · Grasping",
        "lines": [
          "What is ‘grasping’? It is when an inner longing becomes the act of ‘I must hold on to this!’",
          "Like this monkey, we keep grasping: grasping the things we want,"
        ],
        "verse": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298\nAnd what is grasping? There are these four kinds of grasping. Grasping at sensual pleasures, views, precepts and observances, and theories of a self. This is called grasping.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "quoteId": "sa298-grasping"
      },
      {
        "index": 13,
        "scene": 5,
        "title": "Link 9 · Grasping",
        "lines": [
          "grasping the stubborn feeling that ‘I am right’, grasping rigid habits,",
          "and grasping the hardest thing to release: the idea of ‘me’."
        ],
        "verse": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298\nAnd what is grasping? There are these four kinds of grasping. Grasping at sensual pleasures, views, precepts and observances, and theories of a self. This is called grasping.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "quoteId": "sa298-grasping"
      },
      {
        "index": 14,
        "scene": 5,
        "title": "Link 9 · Grasping",
        "lines": [
          "We think that holding more will keep us safe, without noticing that our hands are already too tired to move."
        ],
        "verse": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298\nAnd what is grasping? There are these four kinds of grasping. Grasping at sensual pleasures, views, precepts and observances, and theories of a self. This is called grasping.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "quoteId": "sa298-grasping"
      },
      {
        "index": 15,
        "scene": 5,
        "title": "Link 9 · Grasping",
        "lines": [
          "The Buddha asked: ‘Why is this hand so unwilling to let go?’",
          "It is because the heart is caught by that lovely taste and cannot leave it behind."
        ],
        "verse": "SN 12.53 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 285\n“There are things that tighten the fetters. When you concentrate on the gratification provided by these things, your craving grows. Craving is a requirement for grasping.",
        "source": "https://suttacentral.net/sn12.53/en/sujato",
        "sourceLabel": "SN 12.53 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 285",
        "quoteId": "sa285-craving-grasping"
      },
      {
        "index": 16,
        "scene": 5,
        "title": "Link 9 · Grasping",
        "lines": [
          "With craving and longing deep inside, the hand reaches out almost by itself.",
          "All grasping begins with a heart that cannot let go and keeps wanting more."
        ],
        "verse": "SN 12.53 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 285\n“There are things that tighten the fetters. When you concentrate on the gratification provided by these things, your craving grows. Craving is a requirement for grasping.",
        "source": "https://suttacentral.net/sn12.53/en/sujato",
        "sourceLabel": "SN 12.53 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 285",
        "quoteId": "sa285-craving-grasping"
      },
      {
        "index": 17,
        "scene": 6,
        "title": "Link 8 · Craving",
        "lines": [
          "Here, ‘craving’ means a deep, thirst-like longing.",
          "It is like drinking salted wine: sweet at first, yet the more we drink, the thirstier we become."
        ],
        "verse": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298\nAnd what is craving? There are these six classes of craving. Craving for sights, sounds, smells, tastes, touches, and ideas. This is called craving.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "quoteId": "sa298-craving"
      },
      {
        "index": 18,
        "scene": 6,
        "title": "Link 8 · Craving",
        "lines": [
          "We crave sensory pleasure, a perfect self, and even an everlasting existence.",
          "This urge to ‘have more’ draws us in, always chasing the next cup."
        ],
        "verse": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298\nAnd what is craving? There are these six classes of craving. Craving for sights, sounds, smells, tastes, touches, and ideas. This is called craving.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "quoteId": "sa298-craving"
      },
      {
        "index": 19,
        "scene": 6,
        "title": "Link 8 · Craving",
        "lines": [
          "The Buddha paused and asked: ‘Where does this thirst that is never satisfied come from?’",
          "It comes from how tightly we hold on to feelings."
        ],
        "verse": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292\n“And when there’s no feeling at all, would craving still be found?”\n“No, sir.”",
        "source": "https://suttacentral.net/sn12.51/en/sujato",
        "sourceLabel": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292",
        "quoteId": "sa292-feeling-craving"
      },
      {
        "index": 20,
        "scene": 6,
        "title": "Link 8 · Craving",
        "lines": [
          "When a pleasant feeling comes, craving arises: we want to keep it.",
          "If we see that a feeling is only a passing wave, and stop being pulled along by it,"
        ],
        "verse": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292\n“And when there’s no feeling at all, would craving still be found?”\n“No, sir.”",
        "source": "https://suttacentral.net/sn12.51/en/sujato",
        "sourceLabel": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292",
        "quoteId": "sa292-feeling-craving"
      },
      {
        "index": 21,
        "scene": 6,
        "title": "Link 8 · Craving",
        "lines": [
          "that anxious longing can slowly settle into stillness."
        ],
        "verse": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292\n“And when there’s no feeling at all, would craving still be found?”\n“No, sir.”",
        "source": "https://suttacentral.net/sn12.51/en/sujato",
        "sourceLabel": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292",
        "quoteId": "sa292-feeling-craving"
      },
      {
        "index": 22,
        "scene": 7,
        "title": "Link 7 · Feeling",
        "lines": [
          "‘Feeling’ is life’s most immediate response to the world. It has three flavors:",
          "sometimes the sweetness of pleasure, sometimes the bitterness of pain, and sometimes the plainness of water."
        ],
        "verse": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298\nAnd what is feeling? There are these six classes of feeling. Feeling born of contact through the eye, ear, nose, tongue, body, and mind. This is called feeling.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "quoteId": "sa298-feeling"
      },
      {
        "index": 23,
        "scene": 7,
        "title": "Link 7 · Feeling",
        "lines": [
          "A feeling is like an arrow striking the eye: direct and impossible to turn away from.",
          "Pleasure and pain can both disturb the quiet within us."
        ],
        "verse": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298\nAnd what is feeling? There are these six classes of feeling. Feeling born of contact through the eye, ear, nose, tongue, body, and mind. This is called feeling.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "quoteId": "sa298-feeling"
      },
      {
        "index": 24,
        "scene": 7,
        "title": "Link 7 · Feeling",
        "lines": [
          "The Buddha wondered: ‘Where was this arrow shot from?’",
          "It comes from ‘contact’: the meeting of our senses and the world."
        ],
        "verse": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292\n“And when there’s no contact at all, would feeling still be found?”\n“No, sir.”",
        "source": "https://suttacentral.net/sn12.51/en/sujato",
        "sourceLabel": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292",
        "quoteId": "sa292-contact-feeling"
      },
      {
        "index": 25,
        "scene": 7,
        "title": "Link 7 · Feeling",
        "lines": [
          "Without that meeting, this strong feeling would not arise.",
          "Seeing this, we find an essential path toward the end of distress."
        ],
        "verse": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292\n“And when there’s no contact at all, would feeling still be found?”\n“No, sir.”",
        "source": "https://suttacentral.net/sn12.51/en/sujato",
        "sourceLabel": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292",
        "quoteId": "sa292-contact-feeling"
      },
      {
        "index": 26,
        "scene": 8,
        "title": "Link 6 · Contact",
        "lines": [
          "What is ‘contact’? It is life shaking hands with the world.",
          "When the eye meets colors, when the ear meets sounds,"
        ],
        "verse": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298\nAnd what is contact? There are these six classes of contact. Contact through the eye, ear, nose, tongue, body, and mind. This is called contact.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "quoteId": "sa298-contact"
      },
      {
        "index": 27,
        "scene": 8,
        "title": "Link 6 · Contact",
        "lines": [
          "our hands gently meet, and in that moment a spark of awareness lights up.",
          "We touch the world in six ways, like two palms coming together"
        ],
        "verse": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298\nAnd what is contact? There are these six classes of contact. Contact through the eye, ear, nose, tongue, body, and mind. This is called contact.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "quoteId": "sa298-contact"
      },
      {
        "index": 28,
        "scene": 8,
        "title": "Link 6 · Contact",
        "lines": [
          "with a clear clap that rings out: ‘Existence!’"
        ],
        "verse": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298\nAnd what is contact? There are these six classes of contact. Contact through the eye, ear, nose, tongue, body, and mind. This is called contact.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "quoteId": "sa298-contact"
      },
      {
        "index": 29,
        "scene": 8,
        "title": "Link 6 · Contact",
        "lines": [
          "The Buddha asked: ‘What makes this contact possible?’",
          "It is because the ‘house with six windows’ has already been built."
        ],
        "verse": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292\n“And when there are no six sense fields at all, would contact still be found?”\n“No, sir.”",
        "source": "https://suttacentral.net/sn12.51/en/sujato",
        "sourceLabel": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292",
        "quoteId": "sa292-six-fields-contact"
      },
      {
        "index": 30,
        "scene": 8,
        "title": "Link 6 · Contact",
        "lines": [
          "With the eye, ear, nose, tongue, body, and mind as our gateways,",
          "the world can meet us through these windows."
        ],
        "verse": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292\n“And when there are no six sense fields at all, would contact still be found?”\n“No, sir.”",
        "source": "https://suttacentral.net/sn12.51/en/sujato",
        "sourceLabel": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292",
        "quoteId": "sa292-six-fields-contact"
      },
      {
        "index": 31,
        "scene": 8,
        "title": "Link 6 · Contact",
        "lines": [
          "Seeing how these gateways work, we learn how not to be pulled along by what meets them."
        ],
        "verse": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292\n“And when there are no six sense fields at all, would contact still be found?”\n“No, sir.”",
        "source": "https://suttacentral.net/sn12.51/en/sujato",
        "sourceLabel": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292",
        "quoteId": "sa292-six-fields-contact"
      },
      {
        "index": 32,
        "scene": 9,
        "title": "Link 5 · The Six Sense Fields",
        "lines": [
          "The body is like a curious empty house, fitted with six windows onto the world:",
          "the eyes see colors, the ears hear sounds, the nose smells scents,"
        ],
        "verse": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298\nAnd what are the six sense fields? The sense fields of the eye, ear, nose, tongue, body, and mind. These are called the six sense fields.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "quoteId": "sa298-six-fields"
      },
      {
        "index": 33,
        "scene": 9,
        "title": "Link 5 · The Six Sense Fields",
        "lines": [
          "the tongue tastes sour and sweet, the skin feels heat and cold, and thoughts arise in the mind.",
          "These six windows are how we experience the world. We call them the ‘six sense fields’."
        ],
        "verse": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298\nAnd what are the six sense fields? The sense fields of the eye, ear, nose, tongue, body, and mind. These are called the six sense fields.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "quoteId": "sa298-six-fields"
      },
      {
        "index": 34,
        "scene": 9,
        "title": "Link 5 · The Six Sense Fields",
        "lines": [
          "The Buddha wondered: ‘What supports these six windows?’",
          "Without the framework of body and mind, there would be nowhere to put them."
        ],
        "verse": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292\n“And when there are no name and form at all, would the six sense fields still be found?”\n“No, sir.”",
        "source": "https://suttacentral.net/sn12.51/en/sujato",
        "sourceLabel": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292",
        "quoteId": "sa292-name-form-six-fields"
      },
      {
        "index": 35,
        "scene": 9,
        "title": "Link 5 · The Six Sense Fields",
        "lines": [
          "The six windows depend on ‘name and form’—our mental and bodily structure.",
          "Seeing the foundations of this house, we learn how not to be imprisoned by the senses."
        ],
        "verse": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292\n“And when there are no name and form at all, would the six sense fields still be found?”\n“No, sir.”",
        "source": "https://suttacentral.net/sn12.51/en/sujato",
        "sourceLabel": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292",
        "quoteId": "sa292-name-form-six-fields"
      },
      {
        "index": 36,
        "scene": 10,
        "title": "Link 4 · Name and Form",
        "lines": [
          "‘Name and form’ describes the whole of our body and mind.",
          "Form is like a wooden boat traveling along the great river of birth and death: it is our body."
        ],
        "verse": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298\nAnd what are name and form? Feeling, perception, intention, contact, and application of mind. This is called name. The four principal states, and form derived from the four principal states. This is called form. Such is name and such is form. These are called name and form.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "quoteId": "sa298-name-form"
      },
      {
        "index": 37,
        "scene": 10,
        "title": "Link 4 · Name and Form",
        "lines": [
          "Name is like the passengers: our feelings, perceptions, and the impulses that shape what we do.",
          "The boat—form—carries the passengers, while the passengers—name—guide the boat."
        ],
        "verse": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298\nAnd what are name and form? Feeling, perception, intention, contact, and application of mind. This is called name. The four principal states, and form derived from the four principal states. This is called form. Such is name and such is form. These are called name and form.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "quoteId": "sa298-name-form"
      },
      {
        "index": 38,
        "scene": 10,
        "title": "Link 4 · Name and Form",
        "lines": [
          "Without the boat, the passengers cannot sail; without the passengers, the boat is only drifting wood."
        ],
        "verse": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298\nAnd what are name and form? Feeling, perception, intention, contact, and application of mind. This is called name. The four principal states, and form derived from the four principal states. This is called form. Such is name and such is form. These are called name and form.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "quoteId": "sa298-name-form"
      },
      {
        "index": 39,
        "scene": 10,
        "title": "Link 4 · Name and Form",
        "lines": [
          "The Buddha wondered: ‘What starts this voyage?’ It is the awareness we call ‘consciousness’."
        ],
        "verse": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292\n“And when there’s no consciousness at all, would name and form still be found?”\n“No, sir.”",
        "source": "https://suttacentral.net/sn12.51/en/sujato",
        "sourceLabel": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292",
        "quoteId": "sa292-consciousness-name-form"
      },
      {
        "index": 40,
        "scene": 10,
        "title": "Link 4 · Name and Form",
        "lines": [
          "Consciousness and ‘name and form’ support each other, like the turning force and flowing water of a whirlpool.",
          "When consciousness no longer clings to this voyage, the heavy burden of name and form can quietly be laid down."
        ],
        "verse": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292\n“And when there’s no consciousness at all, would name and form still be found?”\n“No, sir.”",
        "source": "https://suttacentral.net/sn12.51/en/sujato",
        "sourceLabel": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292",
        "quoteId": "sa292-consciousness-name-form"
      },
      {
        "index": 41,
        "scene": 11,
        "title": "Link 3 · Consciousness",
        "lines": [
          "What is ‘consciousness’? It is like an observer within the mind.",
          "Through the eyes, ears, and body, it lets us know what the world is like."
        ],
        "verse": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298\nAnd what is consciousness? There are these six classes of consciousness. Eye, ear, nose, tongue, body, and mind consciousness. This is called consciousness.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "quoteId": "sa298-consciousness"
      },
      {
        "index": 42,
        "scene": 11,
        "title": "Link 3 · Consciousness",
        "lines": [
          "But the Buddha noticed that this observer is much like a little monkey leaping through the trees.",
          "Look: the monkey lets go of one branch, then hurries to grab another."
        ],
        "verse": "SN 12.61 · Unlearned — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 289\nIt’s like a monkey moving through the forest. It grabs hold of one branch, lets it go, and grabs another; then it lets that go and grabs yet another. In the same way, that which is called ‘mind’ and also ‘sentience’ and also ‘consciousness’ arises as one thing and ceases as another all day and all night.",
        "source": "https://suttacentral.net/sn12.61/en/sujato",
        "sourceLabel": "SN 12.61 · Unlearned — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 289",
        "quoteId": "sa289-monkey"
      },
      {
        "index": 43,
        "scene": 11,
        "title": "Link 3 · Consciousness",
        "lines": [
          "It is like scrolling on your phone: depending on the eye and the screen, eye consciousness arises.",
          "You see something interesting, feel pleased, and think of continuing to watch."
        ],
        "verse": "SN 12.61 · Unlearned — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 289\nIt’s like a monkey moving through the forest. It grabs hold of one branch, lets it go, and grabs another; then it lets that go and grabs yet another. In the same way, that which is called ‘mind’ and also ‘sentience’ and also ‘consciousness’ arises as one thing and ceases as another all day and all night.",
        "source": "https://suttacentral.net/sn12.61/en/sujato",
        "sourceLabel": "SN 12.61 · Unlearned — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 289",
        "quoteId": "sa289-monkey"
      },
      {
        "index": 44,
        "scene": 11,
        "title": "Link 3 · Consciousness",
        "lines": [
          "That thought moves your finger to scroll, and another post comes into view.",
          "Like a monkey changing branches, our minds keep changing from one experience to another."
        ],
        "verse": "SN 12.61 · Unlearned — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 289\nIt’s like a monkey moving through the forest. It grabs hold of one branch, lets it go, and grabs another; then it lets that go and grabs yet another. In the same way, that which is called ‘mind’ and also ‘sentience’ and also ‘consciousness’ arises as one thing and ceases as another all day and all night.",
        "source": "https://suttacentral.net/sn12.61/en/sujato",
        "sourceLabel": "SN 12.61 · Unlearned — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 289",
        "quoteId": "sa289-monkey"
      },
      {
        "index": 45,
        "scene": 11,
        "title": "Link 3 · Consciousness",
        "lines": [
          "This endless letting go and taking hold weaves a life that never seems to stop.",
          "Do not be fooled by the thought of this moment: it is only a branch the monkey has grabbed."
        ],
        "verse": "SN 12.61 · Unlearned — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 289\nIt’s like a monkey moving through the forest. It grabs hold of one branch, lets it go, and grabs another; then it lets that go and grabs yet another. In the same way, that which is called ‘mind’ and also ‘sentience’ and also ‘consciousness’ arises as one thing and ceases as another all day and all night.",
        "source": "https://suttacentral.net/sn12.61/en/sujato",
        "sourceLabel": "SN 12.61 · Unlearned — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 289",
        "quoteId": "sa289-monkey"
      },
      {
        "index": 46,
        "scene": 11,
        "title": "Link 3 · Consciousness",
        "lines": [
          "The monkey keeps moving because the momentum of old habits is pushing it from behind.",
          "These are ‘choices’ at work, carrying it onward."
        ],
        "verse": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292\n“And when there are no choices at all, with the cessation of choices, would consciousness still be found?”\n“No, sir.”",
        "source": "https://suttacentral.net/sn12.51/en/sujato",
        "sourceLabel": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292",
        "quoteId": "sa292-choices-consciousness"
      },
      {
        "index": 47,
        "scene": 12,
        "title": "Link 2 · Choices",
        "lines": [
          "What are ‘choices’? We are like hardworking potters.",
          "Each day, through actions, speech, and thoughts, we keep shaping the clay pot of our lives."
        ],
        "verse": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298\nAnd what are choices? There are three kinds of choices. Choices by way of body, speech, and mind. These are called choices.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "quoteId": "sa298-choices"
      },
      {
        "index": 48,
        "scene": 12,
        "title": "Link 2 · Choices",
        "lines": [
          "These are choices: an inner force that shapes what we become."
        ],
        "verse": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298\nAnd what are choices? There are three kinds of choices. Choices by way of body, speech, and mind. These are called choices.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "quoteId": "sa298-choices"
      },
      {
        "index": 49,
        "scene": 12,
        "title": "Link 2 · Choices",
        "lines": [
          "With kind intentions, we shape a fine pot, and our hearts grow brighter too.",
          "In the same way, good actions give rise to a corresponding wholesome awareness."
        ],
        "verse": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292\nIf an ignoramus makes a good choice, consciousness passes on by means of goodness. If they make a bad choice, consciousness passes on by means of badness. If they make an imperturbable choice, consciousness passes on by means of imperturbability.",
        "source": "https://suttacentral.net/sn12.51/en/sujato",
        "sourceLabel": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292",
        "quoteId": "sa292-qualities-of-choices"
      },
      {
        "index": 50,
        "scene": 12,
        "title": "Link 2 · Choices",
        "lines": [
          "Driven by anger, we shape a damaged pot, and the mind becomes confused.",
          "In the same way, harmful actions give rise to an unwholesome awareness."
        ],
        "verse": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292\nIf an ignoramus makes a good choice, consciousness passes on by means of goodness. If they make a bad choice, consciousness passes on by means of badness. If they make an imperturbable choice, consciousness passes on by means of imperturbability.",
        "source": "https://suttacentral.net/sn12.51/en/sujato",
        "sourceLabel": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292",
        "quoteId": "sa292-qualities-of-choices"
      },
      {
        "index": 51,
        "scene": 12,
        "title": "Link 2 · Choices",
        "lines": [
          "Even when we seek stillness and shape a serene pot, a corresponding awareness arises."
        ],
        "verse": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292\nIf an ignoramus makes a good choice, consciousness passes on by means of goodness. If they make a bad choice, consciousness passes on by means of badness. If they make an imperturbable choice, consciousness passes on by means of imperturbability.",
        "source": "https://suttacentral.net/sn12.51/en/sujato",
        "sourceLabel": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292",
        "quoteId": "sa292-qualities-of-choices"
      },
      {
        "index": 52,
        "scene": 12,
        "title": "Link 2 · Choices",
        "lines": [
          "But the Buddha found a secret: why can we not stop these shaping hands?",
          "Because we still do not clearly see the world as it is. This is ‘ignorance’."
        ],
        "verse": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292\nWhile making an inquiry they understand: ‘Ignorance is the source of choices. When ignorance exists, choices come to be. When ignorance does not exist, choices don’t come to be.’ They understand choices, their origin, their cessation, and the fitting practice for their cessation. And they practice in line with that path. This is called a mendicant who is practicing for the complete ending of suffering, for the cessation of choices.",
        "source": "https://suttacentral.net/sn12.51/en/sujato",
        "sourceLabel": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292",
        "quoteId": "sa292-ignorance-choices"
      },
      {
        "index": 53,
        "scene": 13,
        "title": "Link 1 · Ignorance",
        "lines": [
          "Ignorance is a deep confusion: we cannot see how life unfolds or tell what is real from what is imagined.",
          "We may not even know what results our own actions will bring."
        ],
        "verse": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298\nAnd what is ignorance? Not knowing about suffering, the origin of suffering, the cessation of suffering, and the practice that leads to the cessation of suffering. This is called ignorance.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "quoteId": "sa298-ignorance"
      },
      {
        "index": 54,
        "scene": 13,
        "title": "Link 1 · Ignorance",
        "lines": [
          "Like this little cat, we feel our way through the darkness with a cane.",
          "But do not worry! The Buddha has made this complex question clearer. ‘Not seeing things as they are’"
        ],
        "verse": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298\nAnd what is ignorance? Not knowing about suffering, the origin of suffering, the cessation of suffering, and the practice that leads to the cessation of suffering. This is called ignorance.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "quoteId": "sa298-ignorance"
      },
      {
        "index": 55,
        "scene": 13,
        "title": "Link 1 · Ignorance",
        "lines": [
          "means not understanding the ‘five parts’ that make us up—the five grasping aggregates;",
          "not understanding the ‘six windows’ through which we experience the world—the six sense fields;"
        ],
        "verse": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298\nAnd what is ignorance? Not knowing about suffering, the origin of suffering, the cessation of suffering, and the practice that leads to the cessation of suffering. This is called ignorance.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "quoteId": "sa298-ignorance"
      },
      {
        "index": 56,
        "scene": 13,
        "title": "Link 1 · Ignorance",
        "lines": [
          "and not understanding the truth about life’s changing suffering and happiness—the four noble truths."
        ],
        "verse": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298\nAnd what is ignorance? Not knowing about suffering, the origin of suffering, the cessation of suffering, and the practice that leads to the cessation of suffering. This is called ignorance.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "quoteId": "sa298-ignorance"
      },
      {
        "index": 57,
        "scene": 14,
        "title": "Knowledge",
        "lines": [
          "That is why we made this series of Dharma picture books.",
          "Through these stories and pictures, we can gradually see how body and mind work."
        ],
        "verse": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298\nAnd what is ignorance? Not knowing about suffering, the origin of suffering, the cessation of suffering, and the practice that leads to the cessation of suffering. This is called ignorance.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "quoteId": "sa298-ignorance"
      },
      {
        "index": 58,
        "scene": 14,
        "title": "Knowledge",
        "lines": [
          "The cane in your hand can become a lamp of wisdom, taking you from ignorance into the hopeful light of knowledge."
        ],
        "verse": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298\nAnd what is ignorance? Not knowing about suffering, the origin of suffering, the cessation of suffering, and the practice that leads to the cessation of suffering. This is called ignorance.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "quoteId": "sa298-ignorance"
      },
      {
        "index": 59,
        "scene": 15,
        "title": "Ending Ignorance",
        "lines": [
          "From ignorance to knowledge, we can now see more clearly. What should we do next?",
          "The Buddha teaches a secret that is both simple and difficult: stop adding more stories."
        ],
        "verse": "SN 12.39 · Intention (2nd) — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 360\n“Mendicants, what you intend or plan, and what you have underlying tendencies for become a support for the continuation of consciousness. When this support exists, consciousness becomes established. When consciousness is established and grows, name and form are conceived. Name and form are requirements for the six sense fields. The six sense fields are requirements for contact. Contact is a requirement for feeling. … craving … grasping … continued existence … rebirth … old age and death, sorrow, lamentation, pain, sadness, and distress come to be. That is how this entire mass of suffering originates.",
        "source": "https://suttacentral.net/sn12.39/en/sujato",
        "sourceLabel": "SN 12.39 · Intention (2nd) — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 360",
        "quoteId": "sa360-established-consciousness"
      },
      {
        "index": 60,
        "scene": 15,
        "title": "Ending Ignorance",
        "lines": [
          "The mind loves adding stories, going over the past and imagining the future again and again.",
          "These thoughts are like sticky hooks, holding awareness tightly in place."
        ],
        "verse": "SN 12.39 · Intention (2nd) — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 360\n“Mendicants, what you intend or plan, and what you have underlying tendencies for become a support for the continuation of consciousness. When this support exists, consciousness becomes established. When consciousness is established and grows, name and form are conceived. Name and form are requirements for the six sense fields. The six sense fields are requirements for contact. Contact is a requirement for feeling. … craving … grasping … continued existence … rebirth … old age and death, sorrow, lamentation, pain, sadness, and distress come to be. That is how this entire mass of suffering originates.",
        "source": "https://suttacentral.net/sn12.39/en/sujato",
        "sourceLabel": "SN 12.39 · Intention (2nd) — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 360",
        "quoteId": "sa360-established-consciousness"
      },
      {
        "index": 61,
        "scene": 15,
        "title": "Ending Ignorance",
        "lines": [
          "When a thought hooks the mind, this machine of suffering—name and form—starts turning once more."
        ],
        "verse": "SN 12.39 · Intention (2nd) — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 360\n“Mendicants, what you intend or plan, and what you have underlying tendencies for become a support for the continuation of consciousness. When this support exists, consciousness becomes established. When consciousness is established and grows, name and form are conceived. Name and form are requirements for the six sense fields. The six sense fields are requirements for contact. Contact is a requirement for feeling. … craving … grasping … continued existence … rebirth … old age and death, sorrow, lamentation, pain, sadness, and distress come to be. That is how this entire mass of suffering originates.",
        "source": "https://suttacentral.net/sn12.39/en/sujato",
        "sourceLabel": "SN 12.39 · Intention (2nd) — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 360",
        "quoteId": "sa360-established-consciousness"
      },
      {
        "index": 62,
        "scene": 15,
        "title": "Ending Ignorance",
        "lines": [
          "So try giving the mind some space: stop dwelling on fixed labels and weaving more stories.",
          "When you do not keep intending and imagining, the grasping monkey has nowhere to land."
        ],
        "verse": "SN 12.39 · Intention (2nd) — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 360\nIf you don’t intend or plan or have underlying tendencies, this doesn’t become a support for the continuation of consciousness. With no support, consciousness is not established. When consciousness is not established and doesn’t grow, name and form are not conceived. When name and form cease, the six sense fields cease. … That is how this entire mass of suffering ceases.”",
        "source": "https://suttacentral.net/sn12.39/en/sujato",
        "sourceLabel": "SN 12.39 · Intention (2nd) — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 360",
        "quoteId": "sa360-not-established"
      },
      {
        "index": 63,
        "scene": 15,
        "title": "Ending Ignorance",
        "lines": [
          "Without a place to land, the heavy chain of birth, aging, illness, and death can quietly fall apart."
        ],
        "verse": "SN 12.39 · Intention (2nd) — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 360\nIf you don’t intend or plan or have underlying tendencies, this doesn’t become a support for the continuation of consciousness. With no support, consciousness is not established. When consciousness is not established and doesn’t grow, name and form are not conceived. When name and form cease, the six sense fields cease. … That is how this entire mass of suffering ceases.”",
        "source": "https://suttacentral.net/sn12.39/en/sujato",
        "sourceLabel": "SN 12.39 · Intention (2nd) — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 360",
        "quoteId": "sa360-not-established"
      },
      {
        "index": 64,
        "scene": 16,
        "title": "Contact with Ignorance / Contact with Knowledge",
        "lines": [
          "Before, when pleasure came, we held on like someone desperately thirsty: this is greed.",
          "When pain came, we angrily pushed it away as though burned by fire: this is aversion."
        ],
        "verse": "SN 36.3 · Giving Up — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 468\n“Mendicants, there are these three feelings. What three? Pleasant, painful, and neutral feeling.\nThe underlying tendency to greed should be given up when it comes to pleasant feeling. The underlying tendency to aversion should be given up when it comes to painful feeling. The underlying tendency to ignorance should be given up when it comes to neutral feeling.",
        "source": "https://suttacentral.net/sn36.3/en/sujato",
        "sourceLabel": "SN 36.3 · Giving Up — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 468",
        "quoteId": "sa468-underlying-tendencies"
      },
      {
        "index": 65,
        "scene": 16,
        "title": "Contact with Ignorance / Contact with Knowledge",
        "lines": [
          "This is ‘contact with ignorance’: we add a filter of ‘I like this’ or ‘I hate this’,",
          "turning a simple feeling into heat and fire within the mind."
        ],
        "verse": "SN 22.47 · Ways of Regarding — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 45\nBut a learned noble disciple gives up ignorance about them and gives rise to knowledge. With the fading away of ignorance and the arising of knowledge, they don’t think ‘I am’, ‘I am this’, ‘I will be’, ‘I will not be’, ‘I will have form’, ‘I will be formless’, ‘I will be percipient’, ‘I will be non-percipient’, ‘I will be neither percipient nor non-percipient’.”",
        "source": "https://suttacentral.net/sn22.47/en/sujato",
        "sourceLabel": "SN 22.47 · Ways of Regarding — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 45",
        "quoteId": "sa45-contact-knowledge"
      },
      {
        "index": 66,
        "scene": 16,
        "title": "Contact with Ignorance / Contact with Knowledge",
        "lines": [
          "Now try meeting experience with ‘contact with knowledge’, like the cool, open hand on the right.",
          "When a feeling arrives, simply know it gently:"
        ],
        "verse": "SN 22.47 · Ways of Regarding — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 45\nBut a learned noble disciple gives up ignorance about them and gives rise to knowledge. With the fading away of ignorance and the arising of knowledge, they don’t think ‘I am’, ‘I am this’, ‘I will be’, ‘I will not be’, ‘I will have form’, ‘I will be formless’, ‘I will be percipient’, ‘I will be non-percipient’, ‘I will be neither percipient nor non-percipient’.”",
        "source": "https://suttacentral.net/sn22.47/en/sujato",
        "sourceLabel": "SN 22.47 · Ways of Regarding — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 45",
        "quoteId": "sa45-contact-knowledge"
      },
      {
        "index": 67,
        "scene": 16,
        "title": "Contact with Ignorance / Contact with Knowledge",
        "lines": [
          "‘Here is a pleasant feeling.’ Do not grasp it, knowing that it will pass.",
          "‘Here is an unpleasant feeling.’ Do not hate it, knowing that it has arisen from conditions."
        ],
        "verse": "SN 22.47 · Ways of Regarding — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 45\nBut a learned noble disciple gives up ignorance about them and gives rise to knowledge. With the fading away of ignorance and the arising of knowledge, they don’t think ‘I am’, ‘I am this’, ‘I will be’, ‘I will not be’, ‘I will have form’, ‘I will be formless’, ‘I will be percipient’, ‘I will be non-percipient’, ‘I will be neither percipient nor non-percipient’.”",
        "source": "https://suttacentral.net/sn22.47/en/sujato",
        "sourceLabel": "SN 22.47 · Ways of Regarding — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 45",
        "quoteId": "sa45-contact-knowledge"
      },
      {
        "index": 68,
        "scene": 16,
        "title": "Contact with Ignorance / Contact with Knowledge",
        "lines": [
          "This is how the chain of rebirth is broken: turning ‘I feel’ back into simply ‘There is a feeling’."
        ],
        "verse": "SN 22.47 · Ways of Regarding — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 45\nBut a learned noble disciple gives up ignorance about them and gives rise to knowledge. With the fading away of ignorance and the arising of knowledge, they don’t think ‘I am’, ‘I am this’, ‘I will be’, ‘I will not be’, ‘I will have form’, ‘I will be formless’, ‘I will be percipient’, ‘I will be non-percipient’, ‘I will be neither percipient nor non-percipient’.”",
        "source": "https://suttacentral.net/sn22.47/en/sujato",
        "sourceLabel": "SN 22.47 · Ways of Regarding — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 45",
        "quoteId": "sa45-contact-knowledge"
      },
      {
        "index": 69,
        "scene": 17,
        "title": "The Poison of Craving / Ending Craving",
        "lines": [
          "Why does everyone hurry to drink the poisoned water? Because they think:",
          "‘This pleasure is real. I can safely hold on to it, and it will belong to me forever.’"
        ],
        "verse": "SN 12.66 · Probing Within — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 291\nThere are ascetics and brahmins in the present who see the things that seem nice and pleasant in the world as permanent, as pleasurable, as self, as healthy, and as safe. Their craving grows. As their craving grows, their attachments grow. As their attachments grow, their suffering grows. And as their suffering grows, they are not freed from rebirth, old age, and death, from sorrow, lamentation, pain, sadness, and distress. They are not freed from suffering, I say.",
        "source": "https://suttacentral.net/sn12.66/en/sujato",
        "sourceLabel": "SN 12.66 · Probing Within — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 291",
        "quoteId": "sa291-craving-grows"
      },
      {
        "index": 70,
        "scene": 17,
        "title": "The Poison of Craving / Ending Craving",
        "lines": [
          "When we think this way, craving grows wildly in the heart, and suffering grows with it.",
          "This is how we ‘drink the poisoned water’."
        ],
        "verse": "SN 12.66 · Probing Within — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 291\nThere are ascetics and brahmins in the present who see the things that seem nice and pleasant in the world as permanent, as pleasurable, as self, as healthy, and as safe. Their craving grows. As their craving grows, their attachments grow. As their attachments grow, their suffering grows. And as their suffering grows, they are not freed from rebirth, old age, and death, from sorrow, lamentation, pain, sadness, and distress. They are not freed from suffering, I say.",
        "source": "https://suttacentral.net/sn12.66/en/sujato",
        "sourceLabel": "SN 12.66 · Probing Within — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 291",
        "quoteId": "sa291-craving-grows"
      },
      {
        "index": 71,
        "scene": 17,
        "title": "The Poison of Craving / Ending Craving",
        "lines": [
          "But the Buddha teaches us to see the world through a different lens:",
          "things that look so lovely are fragile, like a spreading illness;"
        ],
        "verse": "SN 12.66 · Probing Within — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 291\nThere are ascetics and brahmins in the present who see the things that seem nice and pleasant in the world as impermanent, as suffering, as not-self, as diseased, and as dangerous. They give up craving. Giving up craving, they give up attachments. Giving up attachments, they give up suffering. Giving up suffering, they are freed from rebirth, old age, and death, from sorrow, lamentation, pain, sadness, and distress. They are freed from suffering, I say.",
        "source": "https://suttacentral.net/sn12.66/en/sujato",
        "sourceLabel": "SN 12.66 · Probing Within — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 291",
        "quoteId": "sa291-craving-ceases"
      },
      {
        "index": 72,
        "scene": 17,
        "title": "The Poison of Craving / Ending Craving",
        "lines": [
          "the pleasures we hold so tightly are like thorns piercing the heart.",
          "When we see this clearly, the poisoned water loses its appeal. Thirst may be uncomfortable,"
        ],
        "verse": "SN 12.66 · Probing Within — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 291\nThere are ascetics and brahmins in the present who see the things that seem nice and pleasant in the world as impermanent, as suffering, as not-self, as diseased, and as dangerous. They give up craving. Giving up craving, they give up attachments. Giving up attachments, they give up suffering. Giving up suffering, they are freed from rebirth, old age, and death, from sorrow, lamentation, pain, sadness, and distress. They are freed from suffering, I say.",
        "source": "https://suttacentral.net/sn12.66/en/sujato",
        "sourceLabel": "SN 12.66 · Probing Within — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 291",
        "quoteId": "sa291-craving-ceases"
      },
      {
        "index": 73,
        "scene": 17,
        "title": "The Poison of Craving / Ending Craving",
        "lines": [
          "but the little cat knows: refusing this poisoned water is the kindest thing he can do for himself."
        ],
        "verse": "SN 12.66 · Probing Within — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 291\nThere are ascetics and brahmins in the present who see the things that seem nice and pleasant in the world as impermanent, as suffering, as not-self, as diseased, and as dangerous. They give up craving. Giving up craving, they give up attachments. Giving up attachments, they give up suffering. Giving up suffering, they are freed from rebirth, old age, and death, from sorrow, lamentation, pain, sadness, and distress. They are freed from suffering, I say.",
        "source": "https://suttacentral.net/sn12.66/en/sujato",
        "sourceLabel": "SN 12.66 · Probing Within — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 291",
        "quoteId": "sa291-craving-ceases"
      },
      {
        "index": 74,
        "scene": 18,
        "title": "The Heart Sutra",
        "lines": [
          "‘No ignorance and no ending of ignorance, up to no aging and death and no ending of aging and death.’",
          "Rather than denying dependent origination, this passage in the later Mahāyāna Heart Sutra is a poetic echo of the very same early Āgama and Pāli teaching."
        ],
        "verse": "When the Bodhisattva Avalokiteśvara was practicing the deep Perfection of Wisdom, he illuminated the five aggregates and saw that they are all empty, thus crossing beyond all suffering and distress.\nŚāriputra, form does not differ from emptiness; emptiness does not differ from form. Form is emptiness; emptiness is form. Feeling, perception, choices, and consciousness are also like this.\nŚāriputra, all phenomena have the mark of emptiness: not arising, not ceasing; not stained, not pure; not increasing, not decreasing. Therefore in emptiness there is no form, no feeling, perception, choices, or consciousness; no eye, ear, nose, tongue, body, or mind; no form, sound, smell, taste, touch, or mental object; no realm of the eye, up to no realm of mind-consciousness; no ignorance and no ending of ignorance, up to no aging and death and no ending of aging and death; no suffering, origin, cessation, or path; no knowledge and no attainment. With nothing to attain,\nthe Bodhisattva relies on the Perfection of Wisdom, and the mind has no hindrance. Without hindrance, there is no fear; far beyond upside-down dreams, reaching ultimate Nirvāṇa.\nAll Buddhas of the three times rely on the Perfection of Wisdom and attain unsurpassed, complete awakening.\nTherefore know that the Perfection of Wisdom is the great mantra, the radiant mantra, the unsurpassed mantra, the unequaled mantra, able to relieve all suffering—true and not false. So proclaim the mantra of the Perfection of Wisdom:\nGate, gate, pāragate, pārasaṃgate, bodhi svāhā.",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "sourceLabel": "Heart Sutra · approved SutraZen English reference; Chinese text: SAT, T08n0251",
        "quoteId": "heart-approved-reference"
      },
      {
        "index": 75,
        "scene": 18,
        "title": "The Heart Sutra",
        "lines": [
          "When the lamp of wisdom is lit, ‘darkness’ is seen never to have been a thing in itself.",
          "Since darkness has no substance of its own, there is no separate thing called ‘destroying darkness’."
        ],
        "verse": "When the Bodhisattva Avalokiteśvara was practicing the deep Perfection of Wisdom, he illuminated the five aggregates and saw that they are all empty, thus crossing beyond all suffering and distress.\nŚāriputra, form does not differ from emptiness; emptiness does not differ from form. Form is emptiness; emptiness is form. Feeling, perception, choices, and consciousness are also like this.\nŚāriputra, all phenomena have the mark of emptiness: not arising, not ceasing; not stained, not pure; not increasing, not decreasing. Therefore in emptiness there is no form, no feeling, perception, choices, or consciousness; no eye, ear, nose, tongue, body, or mind; no form, sound, smell, taste, touch, or mental object; no realm of the eye, up to no realm of mind-consciousness; no ignorance and no ending of ignorance, up to no aging and death and no ending of aging and death; no suffering, origin, cessation, or path; no knowledge and no attainment. With nothing to attain,\nthe Bodhisattva relies on the Perfection of Wisdom, and the mind has no hindrance. Without hindrance, there is no fear; far beyond upside-down dreams, reaching ultimate Nirvāṇa.\nAll Buddhas of the three times rely on the Perfection of Wisdom and attain unsurpassed, complete awakening.\nTherefore know that the Perfection of Wisdom is the great mantra, the radiant mantra, the unsurpassed mantra, the unequaled mantra, able to relieve all suffering—true and not false. So proclaim the mantra of the Perfection of Wisdom:\nGate, gate, pāragate, pārasaṃgate, bodhi svāhā.",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "sourceLabel": "Heart Sutra · approved SutraZen English reference; Chinese text: SAT, T08n0251",
        "quoteId": "heart-approved-reference"
      },
      {
        "index": 76,
        "scene": 19,
        "title": "Editorial Note",
        "lines": [],
        "verse": "This picture book is based on the Āgama discourses.\nTo help readers become more familiar with the Dharma, we use pictures and everyday language to explain their meaning.\nA picture book’s interpretation is necessarily brief and cannot convey all the depth of the original discourses.\nWe sincerely encourage readers to turn to the original texts and explore the Buddha’s wisdom and compassion for themselves.\nWe hope this picture book can be a starting point for your journey into the scriptures.",
        "source": "../#sources",
        "sourceLabel": "Editorial note",
        "quoteId": null
      }
    ],
    "labels": {
      "第12支 · 老死": "12 · Old Age and Death",
      "第11支 · 生": "11 · Rebirth",
      "第10支 · 有": "10 · Continued Existence",
      "第9支 · 取": "9 · Grasping",
      "第8支 · 愛": "8 · Craving",
      "第7支 · 受": "7 · Feeling",
      "第6支 · 觸": "6 · Contact",
      "第5支 · 六入處": "5 · Six Sense Fields",
      "第4支 · 名色": "4 · Name and Form",
      "第3支 · 識": "3 · Consciousness",
      "第2支 · 行": "2 · Choices",
      "第1支 · 無明": "1 · Ignorance",
      "明": "Knowledge",
      "斷「無明」": "Ending Ignorance",
      "無明觸": "Contact with Ignorance",
      "明觸": "Contact with Knowledge",
      "渴愛之毒": "The Poison of Craving",
      "斷「愛」": "Ending Craving",
      "生老病死": "Birth · Aging · Illness · Death",
      "酒": "Wine",
      "行\n(意志與推動力)": "Choices\n(Intention and Impetus)",
      "受想\n(感受與認知)": "Feeling and Perception\n(Feeling and Cognition)",
      "色身\n(身體載具)": "Bodily Form\n(The Body as a Vessel)",
      "生死之流": "Stream of Birth and Death",
      "名色1": "Name and Form 1",
      "識1": "Consciousness 1",
      "識2": "Consciousness 2",
      "名色2": "Name and Form 2",
      "行": "Choices",
      "意志與推動力": "Intention and Impetus",
      "受想": "Feeling and Perception",
      "感受與認知": "Feeling and Cognition",
      "色身": "Bodily Form",
      "身體載具": "The Body as a Vessel",
      "名色": "Name and Form",
      "識": "Consciousness",
      "行（意志與推動力）": "Choices\n(Intention and Impetus)",
      "行\n（意志與推動力）": "Choices\n(Intention and Impetus)",
      "行(意志與推動力)": "Choices\n(Intention and Impetus)",
      "受想（感受與認知）": "Feeling and Perception\n(Feeling and Cognition)",
      "受想\n（感受與認知）": "Feeling and Perception\n(Feeling and Cognition)",
      "受想(感受與認知)": "Feeling and Perception\n(Feeling and Cognition)",
      "色身（身體載具）": "Bodily Form\n(The Body as a Vessel)",
      "色身\n（身體載具）": "Bodily Form\n(The Body as a Vessel)",
      "色身(身體載具)": "Bodily Form\n(The Body as a Vessel)"
    },
    "stringMap": {
      "第12支 · 老死": "12 · Old Age and Death",
      "第11支 · 生": "11 · Rebirth",
      "第10支 · 有": "10 · Continued Existence",
      "第9支 · 取": "9 · Grasping",
      "第8支 · 愛": "8 · Craving",
      "第7支 · 受": "7 · Feeling",
      "第6支 · 觸": "6 · Contact",
      "第5支 · 六入處": "5 · Six Sense Fields",
      "第4支 · 名色": "4 · Name and Form",
      "第3支 · 識": "3 · Consciousness",
      "第2支 · 行": "2 · Choices",
      "第1支 · 無明": "1 · Ignorance",
      "明": "Knowledge",
      "斷「無明」": "Ending Ignorance",
      "無明觸": "Contact with Ignorance",
      "明觸": "Contact with Knowledge",
      "渴愛之毒": "The Poison of Craving",
      "斷「愛」": "Ending Craving",
      "生老病死": "Birth · Aging · Illness · Death",
      "酒": "Wine",
      "行\n(意志與推動力)": "Choices\n(Intention and Impetus)",
      "受想\n(感受與認知)": "Feeling and Perception\n(Feeling and Cognition)",
      "色身\n(身體載具)": "Bodily Form\n(The Body as a Vessel)",
      "生死之流": "Stream of Birth and Death",
      "名色1": "Name and Form 1",
      "識1": "Consciousness 1",
      "識2": "Consciousness 2",
      "名色2": "Name and Form 2",
      "行": "Choices",
      "意志與推動力": "Intention and Impetus",
      "受想": "Feeling and Perception",
      "感受與認知": "Feeling and Cognition",
      "色身": "Bodily Form",
      "身體載具": "The Body as a Vessel",
      "名色": "Name and Form",
      "識": "Consciousness",
      "行（意志與推動力）": "Choices\n(Intention and Impetus)",
      "行\n（意志與推動力）": "Choices\n(Intention and Impetus)",
      "行(意志與推動力)": "Choices\n(Intention and Impetus)",
      "受想（感受與認知）": "Feeling and Perception\n(Feeling and Cognition)",
      "受想\n（感受與認知）": "Feeling and Perception\n(Feeling and Cognition)",
      "受想(感受與認知)": "Feeling and Perception\n(Feeling and Cognition)",
      "色身（身體載具）": "Bodily Form\n(The Body as a Vessel)",
      "色身\n（身體載具）": "Bodily Form\n(The Body as a Vessel)",
      "色身(身體載具)": "Bodily Form\n(The Body as a Vessel)"
    },
    "sceneTitles": {
      "1": "Birth, Aging, Illness, and Death",
      "2": "Link 12 · Old Age and Death",
      "3": "Link 11 · Rebirth",
      "4": "Link 10 · Continued Existence",
      "5": "Link 9 · Grasping",
      "6": "Link 8 · Craving",
      "7": "Link 7 · Feeling",
      "8": "Link 6 · Contact",
      "9": "Link 5 · The Six Sense Fields",
      "10": "Link 4 · Name and Form",
      "11": "Link 3 · Consciousness",
      "12": "Link 2 · Choices",
      "13": "Link 1 · Ignorance",
      "14": "Knowledge",
      "15": "Ending Ignorance",
      "16": "Contact with Ignorance / Contact with Knowledge",
      "17": "The Poison of Craving / Ending Craving",
      "18": "The Heart Sutra",
      "19": "Editorial Note"
    },
    "heartText": "When the Bodhisattva Avalokiteśvara was practicing the deep Perfection of Wisdom, he illuminated the five aggregates and saw that they are all empty, thus crossing beyond all suffering and distress.\nŚāriputra, form does not differ from emptiness; emptiness does not differ from form. Form is emptiness; emptiness is form. Feeling, perception, choices, and consciousness are also like this.\nŚāriputra, all phenomena have the mark of emptiness: not arising, not ceasing; not stained, not pure; not increasing, not decreasing. Therefore in emptiness there is no form, no feeling, perception, choices, or consciousness; no eye, ear, nose, tongue, body, or mind; no form, sound, smell, taste, touch, or mental object; no realm of the eye, up to no realm of mind-consciousness; no ignorance and no ending of ignorance, up to no aging and death and no ending of aging and death; no suffering, origin, cessation, or path; no knowledge and no attainment. With nothing to attain,\nthe Bodhisattva relies on the Perfection of Wisdom, and the mind has no hindrance. Without hindrance, there is no fear; far beyond upside-down dreams, reaching ultimate Nirvāṇa.\nAll Buddhas of the three times rely on the Perfection of Wisdom and attain unsurpassed, complete awakening.\nTherefore know that the Perfection of Wisdom is the great mantra, the radiant mantra, the unsurpassed mantra, the unequaled mantra, able to relieve all suffering—true and not false. So proclaim the mantra of the Perfection of Wisdom:\nGate, gate, pāragate, pārasaṃgate, bodhi svāhā.",
    "heartHighlight": "no ignorance and no ending of ignorance, up to no aging and death and no ending of aging and death;",
    "ui": {
      "docTitle": "Dependent Origination | SutraZen Picture Book",
      "h1": "Dependent Origination Picture Book",
      "backPortrait": "‹ Dependent Origination Guide",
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
      "summaryAria": "Dependent Origination Summary",
      "heartAria": "The Heart Sutra, horizontal English reading",
      "scenePrefix": "Scene {n} · {title}",
      "pagePos": "{i} / {n} pages",
      "overlayAria": "Labels in the illustration",
      "navigationAria": "Picture book pages",
      "selectAria": "Choose a scene"
    },
    "editorialNote": "This picture book is based on the Āgama discourses.\nTo help readers become more familiar with the Dharma, we use pictures and everyday language to explain their meaning.\nA picture book’s interpretation is necessarily brief and cannot convey all the depth of the original discourses.\nWe sincerely encourage readers to turn to the original texts and explore the Buddha’s wisdom and compassion for themselves.\nWe hope this picture book can be a starting point for your journey into the scriptures.",
    "canonicalCredits": "English Pāli-parallel scripture excerpts: Bhikkhu Sujato / SuttaCentral, CC0 1.0. Pāli parallels may differ from the Chinese Āgama wording. Heart Sutra: approved SutraZen English reference, with Chinese canonical reference to SAT (T08n0251).",
    "sources": [
      {
        "uid": "sn12.10",
        "url": "https://suttacentral.net/sn12.10/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/sn/sn12/sn12.10_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/sn/sn12/sn12.10_translation-en-sujato.json",
        "rawSHA256": "1fdbb0035b805e1401719022f1e09393770954a21547b9816995bbc1268abbdc",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      },
      {
        "uid": "sn12.2",
        "url": "https://suttacentral.net/sn12.2/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/sn/sn12/sn12.2_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/sn/sn12/sn12.2_translation-en-sujato.json",
        "rawSHA256": "dabc193317e21be622b274104242778112cd6818b1cb6a6fad6b9f29080ab470",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      },
      {
        "uid": "sn12.39",
        "url": "https://suttacentral.net/sn12.39/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/sn/sn12/sn12.39_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/sn/sn12/sn12.39_translation-en-sujato.json",
        "rawSHA256": "6cb36b7368522be0fde28c8883bc8bc41c7e97ce7e79c665ae7821a9ac3b18db",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      },
      {
        "uid": "sn12.51",
        "url": "https://suttacentral.net/sn12.51/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/sn/sn12/sn12.51_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/sn/sn12/sn12.51_translation-en-sujato.json",
        "rawSHA256": "9054a3371da5c400f9abcace4ab306ef5758a84368fae16c24a162947e43aa01",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      },
      {
        "uid": "sn12.53",
        "url": "https://suttacentral.net/sn12.53/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/sn/sn12/sn12.53_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/sn/sn12/sn12.53_translation-en-sujato.json",
        "rawSHA256": "1556a69916ba44d97d51b5da517132c7d9031c8ce4fb0549b840885dcd5d148d",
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
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      },
      {
        "uid": "sn12.65",
        "url": "https://suttacentral.net/sn12.65/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/sn/sn12/sn12.65_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/sn/sn12/sn12.65_translation-en-sujato.json",
        "rawSHA256": "147d6427a8f4cb14d88f68ed0819f345040ed5cc59b06ae4fd90abb9823885b9",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      },
      {
        "uid": "sn12.66",
        "url": "https://suttacentral.net/sn12.66/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/sn/sn12/sn12.66_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/sn/sn12/sn12.66_translation-en-sujato.json",
        "rawSHA256": "f5389d0c6783247ec71fac45b779d16da2663538318545c445821ad496e2c4a4",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      },
      {
        "uid": "sn22.47",
        "url": "https://suttacentral.net/sn22.47/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/sn/sn22/sn22.47_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/sn/sn22/sn22.47_translation-en-sujato.json",
        "rawSHA256": "13863776b92611bb82c2d80b8002ae1c423bda44de32acaaf329f28ad9df1d49",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      },
      {
        "uid": "sn36.3",
        "url": "https://suttacentral.net/sn36.3/en/sujato",
        "rawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/published/translation/en/sujato/sutta/sn/sn36/sn36.3_translation-en-sujato.json",
        "upstreamCommit": "7a22a3a7a610be631b2e4fed1caf08867138c74d",
        "pinnedRawURL": "https://raw.githubusercontent.com/suttacentral/bilara-data/7a22a3a7a610be631b2e4fed1caf08867138c74d/translation/en/sujato/sutta/sn/sn36/sn36.3_translation-en-sujato.json",
        "rawSHA256": "7af69bcd6a2ddfc62e010db4a8f604272f62bcee1d6e93f8966925849d8becb1",
        "translator": "Bhikkhu Sujato",
        "provider": "SuttaCentral",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/"
      }
    ],
    "quotes": [
      {
        "id": "sa285-intro",
        "uid": "sn12.10",
        "sa": 285,
        "text": "‘Alas, this world has fallen into trouble. It’s born, grows old, dies, passes away, and is reborn, yet it doesn’t understand how to escape from this suffering, from old age and death. Oh, when will an escape be found from this suffering, from old age and death?’",
        "source": "https://suttacentral.net/sn12.10/en/sujato",
        "sourceLabel": "SN 12.10 · Gotama — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 285",
        "translator": "Bhikkhu Sujato",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli-parallel English excerpt",
        "comparisonNote": "An excerpt from the Pāli parallel, not a new English translation of the Chinese Āgama wording.",
        "segmentIds": [
          "sn12.10:1.2",
          "sn12.10:1.3",
          "sn12.10:1.4"
        ]
      },
      {
        "id": "sa298-aging-death",
        "uid": "sn12.2",
        "sa": 298,
        "text": "And what is old age and death? The old age, decrepitude, broken teeth, grey hair, wrinkly skin, diminished vitality, and failing faculties of the various sentient beings in the various orders of sentient beings. This is called old age. The passing away, passing on, disintegration, demise, mortality, death, decease, breaking up of the aggregates, and laying to rest of the corpse of the various sentient beings in the various orders of sentient beings. This is called death. Such is old age, and such is death. This is called old age and death.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "translator": "Bhikkhu Sujato",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli-parallel English excerpt",
        "comparisonNote": "An excerpt from the Pāli parallel, not a new English translation of the Chinese Āgama wording.",
        "guideParagraphIndices": [
          5
        ],
        "guidePath": "twelve-links/index.html"
      },
      {
        "id": "sa287-no-rebirth-no-aging",
        "uid": "sn12.65",
        "sa": 287,
        "text": "Then it occurred to me: ‘When what doesn’t exist is there no old age and death? When what ceases do old age and death cease?’\nThen, through rational application of mind, I penetrated with wisdom: ‘When rebirth doesn’t exist there is no old age and death. When rebirth ceases old age and death cease.’",
        "source": "https://suttacentral.net/sn12.65/en/sujato",
        "sourceLabel": "SN 12.65 · The City — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 287",
        "translator": "Bhikkhu Sujato",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli-parallel English excerpt",
        "comparisonNote": "An excerpt from the Pāli parallel, not a new English translation of the Chinese Āgama wording.",
        "guideParagraphIndices": [
          10,
          11
        ],
        "guidePath": "twelve-links/index.html"
      },
      {
        "id": "sa298-rebirth",
        "uid": "sn12.2",
        "sa": 298,
        "text": "And what is rebirth? The rebirth, inception, conception, regeneration, manifestation of the aggregates, and acquisition of the sense fields of the various sentient beings in the various orders of sentient beings. This is called rebirth.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "translator": "Bhikkhu Sujato",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli-parallel English excerpt",
        "comparisonNote": "An excerpt from the Pāli parallel, not a new English translation of the Chinese Āgama wording.",
        "guideParagraphIndices": [
          6
        ],
        "guidePath": "twelve-links/index.html"
      },
      {
        "id": "sa285-existence-rebirth",
        "uid": "sn12.53",
        "sa": 285,
        "text": "Continued existence is a requirement for rebirth.",
        "source": "https://suttacentral.net/sn12.53/en/sujato",
        "sourceLabel": "SN 12.53 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 285",
        "translator": "Bhikkhu Sujato",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli-parallel English excerpt",
        "comparisonNote": "An excerpt from the Pāli parallel, not a new English translation of the Chinese Āgama wording.",
        "segmentIds": [
          "sn12.53:1.5"
        ]
      },
      {
        "id": "sa298-existence",
        "uid": "sn12.2",
        "sa": 298,
        "text": "And what is continued existence? There are these three states of existence. Existence in the sensual realm, the realm of luminous form, and the formless realm. This is called continued existence.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "translator": "Bhikkhu Sujato",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli-parallel English excerpt",
        "comparisonNote": "An excerpt from the Pāli parallel, not a new English translation of the Chinese Āgama wording.",
        "guideParagraphIndices": [
          7
        ],
        "guidePath": "twelve-links/index.html"
      },
      {
        "id": "sa285-grasping-existence",
        "uid": "sn12.53",
        "sa": 285,
        "text": "Grasping is a requirement for continued existence.",
        "source": "https://suttacentral.net/sn12.53/en/sujato",
        "sourceLabel": "SN 12.53 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 285",
        "translator": "Bhikkhu Sujato",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli-parallel English excerpt",
        "comparisonNote": "An excerpt from the Pāli parallel, not a new English translation of the Chinese Āgama wording.",
        "segmentIds": [
          "sn12.53:1.4"
        ]
      },
      {
        "id": "sa298-grasping",
        "uid": "sn12.2",
        "sa": 298,
        "text": "And what is grasping? There are these four kinds of grasping. Grasping at sensual pleasures, views, precepts and observances, and theories of a self. This is called grasping.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "translator": "Bhikkhu Sujato",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli-parallel English excerpt",
        "comparisonNote": "An excerpt from the Pāli parallel, not a new English translation of the Chinese Āgama wording.",
        "guideParagraphIndices": [
          8
        ],
        "guidePath": "twelve-links/index.html"
      },
      {
        "id": "sa285-craving-grasping",
        "uid": "sn12.53",
        "sa": 285,
        "text": "“There are things that tighten the fetters. When you concentrate on the gratification provided by these things, your craving grows. Craving is a requirement for grasping.",
        "source": "https://suttacentral.net/sn12.53/en/sujato",
        "sourceLabel": "SN 12.53 · Fetters — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 285",
        "translator": "Bhikkhu Sujato",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli-parallel English excerpt",
        "comparisonNote": "An excerpt from the Pāli parallel, not a new English translation of the Chinese Āgama wording.",
        "segmentIds": [
          "sn12.53:1.2",
          "sn12.53:1.3"
        ]
      },
      {
        "id": "sa298-craving",
        "uid": "sn12.2",
        "sa": 298,
        "text": "And what is craving? There are these six classes of craving. Craving for sights, sounds, smells, tastes, touches, and ideas. This is called craving.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "translator": "Bhikkhu Sujato",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli-parallel English excerpt",
        "comparisonNote": "The Chinese passage lists three kinds of craving; the Pāli parallel classifies craving by six sense objects. Preserve each tradition’s wording without substituting one for the other.",
        "guideParagraphIndices": [
          9
        ],
        "guidePath": "twelve-links/index.html"
      },
      {
        "id": "sa292-feeling-craving",
        "uid": "sn12.51",
        "sa": 292,
        "text": "“And when there’s no feeling at all, would craving still be found?”\n“No, sir.”",
        "source": "https://suttacentral.net/sn12.51/en/sujato",
        "sourceLabel": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292",
        "translator": "Bhikkhu Sujato",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli-parallel English excerpt",
        "comparisonNote": "The Pāli parallel expresses this conditional pair as a cessation question and answer, rather than the Chinese passage’s origination inquiry.",
        "guideParagraphIndices": [
          33,
          34
        ],
        "guidePath": "twelve-links/index.html"
      },
      {
        "id": "sa298-feeling",
        "uid": "sn12.2",
        "sa": 298,
        "text": "And what is feeling? There are these six classes of feeling. Feeling born of contact through the eye, ear, nose, tongue, body, and mind. This is called feeling.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "translator": "Bhikkhu Sujato",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli-parallel English excerpt",
        "comparisonNote": "The Chinese passage lists pleasant, painful, and neutral feeling; the Pāli parallel lists six classes by the sense contact from which feeling is born. Both are preserved as different classifications.",
        "guideParagraphIndices": [
          10
        ],
        "guidePath": "twelve-links/index.html"
      },
      {
        "id": "sa292-contact-feeling",
        "uid": "sn12.51",
        "sa": 292,
        "text": "“And when there’s no contact at all, would feeling still be found?”\n“No, sir.”",
        "source": "https://suttacentral.net/sn12.51/en/sujato",
        "sourceLabel": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292",
        "translator": "Bhikkhu Sujato",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli-parallel English excerpt",
        "comparisonNote": "The Pāli parallel expresses this conditional pair as a cessation question and answer, rather than the Chinese passage’s origination inquiry.",
        "guideParagraphIndices": [
          31,
          32
        ],
        "guidePath": "twelve-links/index.html"
      },
      {
        "id": "sa298-contact",
        "uid": "sn12.2",
        "sa": 298,
        "text": "And what is contact? There are these six classes of contact. Contact through the eye, ear, nose, tongue, body, and mind. This is called contact.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "translator": "Bhikkhu Sujato",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli-parallel English excerpt",
        "comparisonNote": "An excerpt from the Pāli parallel, not a new English translation of the Chinese Āgama wording.",
        "guideParagraphIndices": [
          11
        ],
        "guidePath": "twelve-links/index.html"
      },
      {
        "id": "sa292-six-fields-contact",
        "uid": "sn12.51",
        "sa": 292,
        "text": "“And when there are no six sense fields at all, would contact still be found?”\n“No, sir.”",
        "source": "https://suttacentral.net/sn12.51/en/sujato",
        "sourceLabel": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292",
        "translator": "Bhikkhu Sujato",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli-parallel English excerpt",
        "comparisonNote": "The Pāli parallel expresses this conditional pair as a cessation question and answer, rather than the Chinese passage’s origination inquiry.",
        "guideParagraphIndices": [
          29,
          30
        ],
        "guidePath": "twelve-links/index.html"
      },
      {
        "id": "sa298-six-fields",
        "uid": "sn12.2",
        "sa": 298,
        "text": "And what are the six sense fields? The sense fields of the eye, ear, nose, tongue, body, and mind. These are called the six sense fields.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "translator": "Bhikkhu Sujato",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli-parallel English excerpt",
        "comparisonNote": "An excerpt from the Pāli parallel, not a new English translation of the Chinese Āgama wording.",
        "guideParagraphIndices": [
          12
        ],
        "guidePath": "twelve-links/index.html"
      },
      {
        "id": "sa292-name-form-six-fields",
        "uid": "sn12.51",
        "sa": 292,
        "text": "“And when there are no name and form at all, would the six sense fields still be found?”\n“No, sir.”",
        "source": "https://suttacentral.net/sn12.51/en/sujato",
        "sourceLabel": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292",
        "translator": "Bhikkhu Sujato",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli-parallel English excerpt",
        "comparisonNote": "The Pāli parallel expresses this conditional pair as a cessation question and answer, rather than the Chinese passage’s origination inquiry.",
        "guideParagraphIndices": [
          27,
          28
        ],
        "guidePath": "twelve-links/index.html"
      },
      {
        "id": "sa298-name-form",
        "uid": "sn12.2",
        "sa": 298,
        "text": "And what are name and form? Feeling, perception, intention, contact, and application of mind. This is called name. The four principal states, and form derived from the four principal states. This is called form. Such is name and such is form. These are called name and form.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "translator": "Bhikkhu Sujato",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli-parallel English excerpt",
        "comparisonNote": "The Chinese passage defines name as the four nonmaterial aggregates; the Pāli parallel defines it as feeling, perception, intention, contact, and application of mind. This is a Pāli comparison, not a literal translation of the Chinese definition.",
        "guideParagraphIndices": [
          13
        ],
        "guidePath": "twelve-links/index.html"
      },
      {
        "id": "sa292-consciousness-name-form",
        "uid": "sn12.51",
        "sa": 292,
        "text": "“And when there’s no consciousness at all, would name and form still be found?”\n“No, sir.”",
        "source": "https://suttacentral.net/sn12.51/en/sujato",
        "sourceLabel": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292",
        "translator": "Bhikkhu Sujato",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli-parallel English excerpt",
        "comparisonNote": "The Pāli parallel expresses this conditional pair as a cessation question and answer, rather than the Chinese passage’s origination inquiry.",
        "guideParagraphIndices": [
          25,
          26
        ],
        "guidePath": "twelve-links/index.html"
      },
      {
        "id": "sa298-consciousness",
        "uid": "sn12.2",
        "sa": 298,
        "text": "And what is consciousness? There are these six classes of consciousness. Eye, ear, nose, tongue, body, and mind consciousness. This is called consciousness.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "translator": "Bhikkhu Sujato",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli-parallel English excerpt",
        "comparisonNote": "An excerpt from the Pāli parallel, not a new English translation of the Chinese Āgama wording.",
        "guideParagraphIndices": [
          14
        ],
        "guidePath": "twelve-links/index.html"
      },
      {
        "id": "sa289-monkey",
        "uid": "sn12.61",
        "sa": 289,
        "text": "It’s like a monkey moving through the forest. It grabs hold of one branch, lets it go, and grabs another; then it lets that go and grabs yet another. In the same way, that which is called ‘mind’ and also ‘sentience’ and also ‘consciousness’ arises as one thing and ceases as another all day and all night.",
        "source": "https://suttacentral.net/sn12.61/en/sujato",
        "sourceLabel": "SN 12.61 · Unlearned — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 289",
        "translator": "Bhikkhu Sujato",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli-parallel English excerpt",
        "comparisonNote": "An excerpt from the Pāli parallel, not a new English translation of the Chinese Āgama wording.",
        "guideParagraphIndices": [
          5
        ],
        "guidePath": "twelve-links/index.html"
      },
      {
        "id": "sa292-choices-consciousness",
        "uid": "sn12.51",
        "sa": 292,
        "text": "“And when there are no choices at all, with the cessation of choices, would consciousness still be found?”\n“No, sir.”",
        "source": "https://suttacentral.net/sn12.51/en/sujato",
        "sourceLabel": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292",
        "translator": "Bhikkhu Sujato",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli-parallel English excerpt",
        "comparisonNote": "The Pāli parallel expresses this conditional pair as a cessation question and answer, rather than the Chinese passage’s origination inquiry.",
        "guideParagraphIndices": [
          23,
          24
        ],
        "guidePath": "twelve-links/index.html"
      },
      {
        "id": "sa298-choices",
        "uid": "sn12.2",
        "sa": 298,
        "text": "And what are choices? There are three kinds of choices. Choices by way of body, speech, and mind. These are called choices.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "translator": "Bhikkhu Sujato",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli-parallel English excerpt",
        "comparisonNote": "An excerpt from the Pāli parallel, not a new English translation of the Chinese Āgama wording.",
        "guideParagraphIndices": [
          15
        ],
        "guidePath": "twelve-links/index.html"
      },
      {
        "id": "sa292-qualities-of-choices",
        "uid": "sn12.51",
        "sa": 292,
        "text": "If an ignoramus makes a good choice, consciousness passes on by means of goodness. If they make a bad choice, consciousness passes on by means of badness. If they make an imperturbable choice, consciousness passes on by means of imperturbability.",
        "source": "https://suttacentral.net/sn12.51/en/sujato",
        "sourceLabel": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292",
        "translator": "Bhikkhu Sujato",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli-parallel English excerpt",
        "comparisonNote": "An excerpt from the Pāli parallel, not a new English translation of the Chinese Āgama wording.",
        "guideParagraphIndices": [
          13
        ],
        "guidePath": "twelve-links/index.html"
      },
      {
        "id": "sa292-ignorance-choices",
        "uid": "sn12.51",
        "sa": 292,
        "text": "While making an inquiry they understand: ‘Ignorance is the source of choices. When ignorance exists, choices come to be. When ignorance does not exist, choices don’t come to be.’ They understand choices, their origin, their cessation, and the fitting practice for their cessation. And they practice in line with that path. This is called a mendicant who is practicing for the complete ending of suffering, for the cessation of choices.",
        "source": "https://suttacentral.net/sn12.51/en/sujato",
        "sourceLabel": "SN 12.51 · An Inquiry — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 292",
        "translator": "Bhikkhu Sujato",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli-parallel English excerpt",
        "guidePath": "twelve-links/index.html",
        "guideParagraphIndices": [
          12
        ],
        "substringStart": 565,
        "comparisonNote": "Uses the fully stated concluding ignorance–choices inquiry; no expansion of abbreviated intervening questions."
      },
      {
        "id": "sa298-ignorance",
        "uid": "sn12.2",
        "sa": 298,
        "text": "And what is ignorance? Not knowing about suffering, the origin of suffering, the cessation of suffering, and the practice that leads to the cessation of suffering. This is called ignorance.",
        "source": "https://suttacentral.net/sn12.2/en/sujato",
        "sourceLabel": "SN 12.2 · Analysis — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 298",
        "translator": "Bhikkhu Sujato",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli-parallel English excerpt",
        "comparisonNote": "The Chinese definition is more extensive. This is the Pāli parallel’s concise definition, preserved verbatim, not a literal translation of every item in the Chinese text.",
        "guideParagraphIndices": [
          16
        ],
        "guidePath": "twelve-links/index.html"
      },
      {
        "id": "sa360-established-consciousness",
        "uid": "sn12.39",
        "sa": 360,
        "text": "“Mendicants, what you intend or plan, and what you have underlying tendencies for become a support for the continuation of consciousness. When this support exists, consciousness becomes established. When consciousness is established and grows, name and form are conceived. Name and form are requirements for the six sense fields. The six sense fields are requirements for contact. Contact is a requirement for feeling. … craving … grasping … continued existence … rebirth … old age and death, sorrow, lamentation, pain, sadness, and distress come to be. That is how this entire mass of suffering originates.",
        "source": "https://suttacentral.net/sn12.39/en/sujato",
        "sourceLabel": "SN 12.39 · Intention (2nd) — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 360",
        "translator": "Bhikkhu Sujato",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli-parallel English excerpt",
        "comparisonNote": "An excerpt from the Pāli parallel, not a new English translation of the Chinese Āgama wording.",
        "guideParagraphIndices": [
          1
        ],
        "guidePath": "twelve-links/index.html"
      },
      {
        "id": "sa360-not-established",
        "uid": "sn12.39",
        "sa": 360,
        "text": "If you don’t intend or plan or have underlying tendencies, this doesn’t become a support for the continuation of consciousness. With no support, consciousness is not established. When consciousness is not established and doesn’t grow, name and form are not conceived. When name and form cease, the six sense fields cease. … That is how this entire mass of suffering ceases.”",
        "source": "https://suttacentral.net/sn12.39/en/sujato",
        "sourceLabel": "SN 12.39 · Intention (2nd) — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 360",
        "translator": "Bhikkhu Sujato",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli-parallel English excerpt",
        "comparisonNote": "An excerpt from the Pāli parallel, not a new English translation of the Chinese Āgama wording.",
        "guideParagraphIndices": [
          3
        ],
        "guidePath": "twelve-links/index.html"
      },
      {
        "id": "sa468-underlying-tendencies",
        "uid": "sn36.3",
        "sa": 468,
        "text": "“Mendicants, there are these three feelings. What three? Pleasant, painful, and neutral feeling.\nThe underlying tendency to greed should be given up when it comes to pleasant feeling. The underlying tendency to aversion should be given up when it comes to painful feeling. The underlying tendency to ignorance should be given up when it comes to neutral feeling.",
        "source": "https://suttacentral.net/sn36.3/en/sujato",
        "sourceLabel": "SN 36.3 · Giving Up — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 468",
        "translator": "Bhikkhu Sujato",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli-parallel English excerpt",
        "comparisonNote": "An excerpt from the Pāli parallel, not a new English translation of the Chinese Āgama wording.",
        "guideParagraphIndices": [
          0,
          1
        ],
        "guidePath": "twelve-links/index.html"
      },
      {
        "id": "sa45-contact-knowledge",
        "uid": "sn22.47",
        "sa": 45,
        "text": "But a learned noble disciple gives up ignorance about them and gives rise to knowledge. With the fading away of ignorance and the arising of knowledge, they don’t think ‘I am’, ‘I am this’, ‘I will be’, ‘I will not be’, ‘I will have form’, ‘I will be formless’, ‘I will be percipient’, ‘I will be non-percipient’, ‘I will be neither percipient nor non-percipient’.”",
        "source": "https://suttacentral.net/sn22.47/en/sujato",
        "sourceLabel": "SN 22.47 · Ways of Regarding — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 45",
        "translator": "Bhikkhu Sujato",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli-parallel English excerpt",
        "comparisonNote": "An excerpt from the Pāli parallel, not a new English translation of the Chinese Āgama wording.",
        "guideParagraphIndices": [
          6
        ],
        "guidePath": "twelve-links/index.html"
      },
      {
        "id": "sa291-craving-grows",
        "uid": "sn12.66",
        "sa": 291,
        "text": "There are ascetics and brahmins in the present who see the things that seem nice and pleasant in the world as permanent, as pleasurable, as self, as healthy, and as safe. Their craving grows. As their craving grows, their attachments grow. As their attachments grow, their suffering grows. And as their suffering grows, they are not freed from rebirth, old age, and death, from sorrow, lamentation, pain, sadness, and distress. They are not freed from suffering, I say.",
        "source": "https://suttacentral.net/sn12.66/en/sujato",
        "sourceLabel": "SN 12.66 · Probing Within — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 291",
        "translator": "Bhikkhu Sujato",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli-parallel English excerpt",
        "comparisonNote": "An excerpt from the Pāli parallel, not a new English translation of the Chinese Āgama wording.",
        "guideParagraphIndices": [
          29
        ],
        "guidePath": "twelve-links/index.html"
      },
      {
        "id": "sa291-craving-ceases",
        "uid": "sn12.66",
        "sa": 291,
        "text": "There are ascetics and brahmins in the present who see the things that seem nice and pleasant in the world as impermanent, as suffering, as not-self, as diseased, and as dangerous. They give up craving. Giving up craving, they give up attachments. Giving up attachments, they give up suffering. Giving up suffering, they are freed from rebirth, old age, and death, from sorrow, lamentation, pain, sadness, and distress. They are freed from suffering, I say.",
        "source": "https://suttacentral.net/sn12.66/en/sujato",
        "sourceLabel": "SN 12.66 · Probing Within — Bhikkhu Sujato / SuttaCentral (CC0); Pāli parallel to SA 291",
        "translator": "Bhikkhu Sujato",
        "license": "CC0 1.0",
        "licenseURL": "https://creativecommons.org/publicdomain/zero/1.0/",
        "kind": "verbatim Pāli-parallel English excerpt",
        "comparisonNote": "An excerpt from the Pāli parallel, not a new English translation of the Chinese Āgama wording.",
        "guideParagraphIndices": [
          33
        ],
        "guidePath": "twelve-links/index.html"
      }
    ],
    "heartReference": {
      "path": "six-senses/book/i18n.js",
      "sha256": "199983b7e1b55abecc5c66e2b885218570d5b7991aefa70dfc1e8128ba34fa1d",
      "attribution": "Approved project English Heart Sutra reference; not attributed to Sujato or the Pāli canon."
    }
  },
  "ja": {
    "lang": "ja",
    "bookTitle": "十二縁起",
    "totalPages": 77,
    "sceneTitles": {
      "1": "生老病死を見つめる",
      "2": "第12支・老死",
      "3": "第11支・生",
      "4": "第10支・有",
      "5": "第9支・取",
      "6": "第8支・愛",
      "7": "第7支・受",
      "8": "第6支・触",
      "9": "第5支・六入処",
      "10": "第4支・名色",
      "11": "第3支・識",
      "12": "第2支・行",
      "13": "第1支・無明",
      "14": "明",
      "15": "無明を断つ",
      "16": "無明の触れ方／明知の触れ方",
      "17": "渇愛の毒／愛を断つ",
      "18": "般若心経へ",
      "19": "あとがき"
    },
    "pages": [
      {
        "index": 0,
        "scene": 1,
        "title": "生老病死を見つめる",
        "lines": [
          "ブッダは命の移り変わりを見つめ、あわれみを感じました。「生きることは、なかなか大変だね。」",
          "私たちは生と死のあいだを、走り続けては疲れてしまいます。"
        ],
        "heart": false,
        "verse": "相応部12.10（ゴータマの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第285経対応）\nまさに、この世〔の人々〕は、苦難を惹起している。そして、生まれ、そして、老い、そして、死に、そして、死滅し、そして、再生する。そこで、また、さらに、この苦しみの、老と死の、出離を覚知しない。",
        "source": "https://suttacentral.net/sn12.10/jpn/kansai",
        "sourceLabel": "相応部12.10（ゴータマの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第285経対応）",
        "quoteId": "intro"
      },
      {
        "index": 1,
        "scene": 1,
        "title": "生老病死を見つめる",
        "lines": [
          "でも、この旅の奥にある秘密を、本当に見抜いているでしょうか。",
          "悲しみや疲れは、いったいどこから始まるのでしょう。"
        ],
        "heart": false,
        "verse": "相応部12.10（ゴータマの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第285経対応）\nまさに、この世〔の人々〕は、苦難を惹起している。そして、生まれ、そして、老い、そして、死に、そして、死滅し、そして、再生する。そこで、また、さらに、この苦しみの、老と死の、出離を覚知しない。",
        "source": "https://suttacentral.net/sn12.10/jpn/kansai",
        "sourceLabel": "相応部12.10（ゴータマの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第285経対応）",
        "quoteId": "intro"
      },
      {
        "index": 2,
        "scene": 2,
        "title": "第12支・老死",
        "lines": [
          "老いと死とは何でしょう。毛が白くなり、杖に頼らなければ歩けなくなる、その重さです。",
          "身体が衰え、息が止まると、この一生の荷を下ろさなければなりません。"
        ],
        "heart": false,
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n比丘たちよ、では、どのようなものが、老と死なのですか。すなわち、それぞれの有情たちの、それぞれの有情の部類における、老、老いること、〔歯が〕破断すること、白髪になること、皺が寄ること、寿命の退失、諸々の機能（根）の完熟は、これは、老と説かれます。すなわち、それぞれの有情たちの、それぞれの有情の部類からの、死滅、死滅すること、〔身体の〕破壊、消没すること、死魔〔との遭遇〕、死、命終、諸々の〔心身を構成する〕範疇（蘊）の破壊、死体の捨置は、これは、死と説かれます。かくのごとく、そして、この老は、さらに、この死は、比丘たちよ、これは、老と死と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）",
        "quoteId": "old-death"
      },
      {
        "index": 3,
        "scene": 2,
        "title": "第12支・老死",
        "lines": [
          "避けられないこの恐れを前に、ブッダはさらに深く考えました。",
          "「もし、何かが初めから始まらなかったら、それは終わることもないのでは？」"
        ],
        "heart": false,
        "verse": "相応部12.65（城市の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第287経対応）\n比丘たちよ、〔まさに〕その、わたしに、この〔思い〕が有りました。『いったい、まさに、何が存していないとき、老と死が有ることはないのか。何の止滅あることから、老と死の止滅があるのか』と。比丘たちよ、〔まさに〕その、わたしに、根源のままに意を為すことから、智慧による知悉が有りました。『まさに、生が存していないとき、老と死が有ることはない。生の止滅あることから、老と死の止滅がある』と。",
        "source": "https://suttacentral.net/sn12.65/jpn/kansai",
        "sourceLabel": "相応部12.65（城市の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第287経対応）",
        "quoteId": "birth-ceases-old-death"
      },
      {
        "index": 4,
        "scene": 2,
        "title": "第12支・老死",
        "lines": [
          "「生まれる」ことがなければ、後の「老い」と「死」もありません。",
          "「老死」はどれも、「生」があるからこそ、続いて現れるのです。"
        ],
        "heart": false,
        "verse": "相応部12.65（城市の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第287経対応）\n比丘たちよ、〔まさに〕その、わたしに、この〔思い〕が有りました。『いったい、まさに、何が存していないとき、老と死が有ることはないのか。何の止滅あることから、老と死の止滅があるのか』と。比丘たちよ、〔まさに〕その、わたしに、根源のままに意を為すことから、智慧による知悉が有りました。『まさに、生が存していないとき、老と死が有ることはない。生の止滅あることから、老と死の止滅がある』と。",
        "source": "https://suttacentral.net/sn12.65/jpn/kansai",
        "sourceLabel": "相応部12.65（城市の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第287経対応）",
        "quoteId": "birth-ceases-old-death"
      },
      {
        "index": 5,
        "scene": 3,
        "title": "第11支・生",
        "lines": [
          "ほら、新しい命が生まれました。",
          "「生」によって、身体や感覚、そして脈打ち続ける命の力を得ます。"
        ],
        "heart": false,
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n比丘たちよ、では、どのようなものが、生なのですか。すなわち、それぞれの有情たちの、それぞれの有情の部類における、生、産出、入胎、発現、諸々の〔心身を構成する〕範疇の出現、諸々の〔認識の〕場所（処）の獲得は、比丘たちよ、これは、生と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）",
        "quoteId": "birth"
      },
      {
        "index": 6,
        "scene": 3,
        "title": "第11支・生",
        "lines": [
          "なぜ、「生」があるのでしょう。",
          "生まれる前から、私たちは業による強い勢いを「宿して」います。それが「有」です。"
        ],
        "heart": false,
        "verse": "相応部12.53（束縛の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第285経対応）\n生存という縁あることから、生があります。",
        "source": "https://suttacentral.net/sn12.53/jpn/kansai",
        "sourceLabel": "相応部12.53（束縛の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第285経対応）",
        "quoteId": "existence-birth"
      },
      {
        "index": 7,
        "scene": 3,
        "title": "第11支・生",
        "lines": [
          "熟した種が、条件が整うと土を破って芽を出すように、新たな命となるのです。"
        ],
        "heart": false,
        "verse": "相応部12.53（束縛の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第285経対応）\n生存という縁あることから、生があります。",
        "source": "https://suttacentral.net/sn12.53/jpn/kansai",
        "sourceLabel": "相応部12.53（束縛の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第285経対応）",
        "quoteId": "existence-birth"
      },
      {
        "index": 8,
        "scene": 4,
        "title": "第10支・有",
        "lines": [
          "「有」とは何でしょう。もう書き込まれた「次の命の予約票」のようなものです。",
          "欲望を満たしたい世界、形ある存在を望む世界、あるいは形を離れた心の世界。"
        ],
        "heart": false,
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n比丘たちよ、では、どのようなものが、生存なのですか。比丘たちよ、これらの三つの生存があります。欲望の生存（欲有）であり、形態の生存（色有）であり、形態なき生存（無色有）です。比丘たちよ、これは、生存と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）",
        "quoteId": "existence"
      },
      {
        "index": 9,
        "scene": 4,
        "title": "第10支・有",
        "lines": [
          "存在へと向かう勢いは熟し、月満ちた母親のように、新しい命が今にも現れようとしています。",
          "後戻りしないこの力が、次の旅の始まりを告げています。"
        ],
        "heart": false,
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n比丘たちよ、では、どのようなものが、生存なのですか。比丘たちよ、これらの三つの生存があります。欲望の生存（欲有）であり、形態の生存（色有）であり、形態なき生存（無色有）です。比丘たちよ、これは、生存と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）",
        "quoteId": "existence"
      },
      {
        "index": 10,
        "scene": 4,
        "title": "第10支・有",
        "lines": [
          "ブッダは考え続けました。「有」は、どうして生まれるのだろう。",
          "それは、心の中で強く「つかみ過ぎて」いるからでした。"
        ],
        "heart": false,
        "verse": "相応部12.53（束縛の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第285経対応）\n執取という縁あることから、生存があります。",
        "source": "https://suttacentral.net/sn12.53/jpn/kansai",
        "sourceLabel": "相応部12.53（束縛の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第285経対応）",
        "quoteId": "grasping-existence"
      },
      {
        "index": 11,
        "scene": 4,
        "title": "第10支・有",
        "lines": [
          "好きなものを手放さず、自分の考えを疑わない。",
          "その「つかむ」力が、未来に引き受ける生き方を形づくっていくのです。"
        ],
        "heart": false,
        "verse": "相応部12.53（束縛の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第285経対応）\n執取という縁あることから、生存があります。",
        "source": "https://suttacentral.net/sn12.53/jpn/kansai",
        "sourceLabel": "相応部12.53（束縛の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第285経対応）",
        "quoteId": "grasping-existence"
      },
      {
        "index": 12,
        "scene": 5,
        "title": "第9支・取",
        "lines": [
          "「取」とは何でしょう。心の欲しさが、「必ず手に入れたい」という行動になったものです。",
          "この猿のように、私たちはつかみ続けます。欲しいものをつかみ、"
        ],
        "heart": false,
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n比丘たちよ、では、どのようなものが、執取なのですか。比丘たちよ、これらの四つの執取があります。欲望〔の対象〕への執取であり、見解への執取であり、戒と掟への執取であり、自己の論への執取です。比丘たちよ、これは、執取と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）",
        "quoteId": "grasping"
      },
      {
        "index": 13,
        "scene": 5,
        "title": "第9支・取",
        "lines": [
          "「自分が正しい」という頑なさや、固まった習慣をつかみ、",
          "何より手放しにくい「私」をつかむのです。"
        ],
        "heart": false,
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n比丘たちよ、では、どのようなものが、執取なのですか。比丘たちよ、これらの四つの執取があります。欲望〔の対象〕への執取であり、見解への執取であり、戒と掟への執取であり、自己の論への執取です。比丘たちよ、これは、執取と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）",
        "quoteId": "grasping"
      },
      {
        "index": 14,
        "scene": 5,
        "title": "第9支・取",
        "lines": [
          "たくさんつかむほど安心だと思い、両手が疲れ切っていることに気づきません。"
        ],
        "heart": false,
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n比丘たちよ、では、どのようなものが、執取なのですか。比丘たちよ、これらの四つの執取があります。欲望〔の対象〕への執取であり、見解への執取であり、戒と掟への執取であり、自己の論への執取です。比丘たちよ、これは、執取と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）",
        "quoteId": "grasping"
      },
      {
        "index": 15,
        "scene": 5,
        "title": "第9支・取",
        "lines": [
          "ブッダは問いかけます。なぜ、この手はどうしても離したくないのだろう。",
          "それは、甘い味わいに夢中になり、心が縛られているからでした。"
        ],
        "heart": false,
        "verse": "相応部12.53（束縛の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第285経対応）\n諸々の束縛されるべき法（性質）において、悦楽を随観する者として〔世に〕住んでいると、渇愛〔の思い〕が増大します。渇愛という縁あることから、執取があります。",
        "source": "https://suttacentral.net/sn12.53/jpn/kansai",
        "sourceLabel": "相応部12.53（束縛の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第285経対応）",
        "quoteId": "craving-grasping"
      },
      {
        "index": 16,
        "scene": 5,
        "title": "第9支・取",
        "lines": [
          "心の深い「愛」と渇きに押されて、手は思わず伸びてしまいます。",
          "「つかむ」ことの根には、「手放せない、もっと欲しい」という心があるのです。"
        ],
        "heart": false,
        "verse": "相応部12.53（束縛の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第285経対応）\n諸々の束縛されるべき法（性質）において、悦楽を随観する者として〔世に〕住んでいると、渇愛〔の思い〕が増大します。渇愛という縁あることから、執取があります。",
        "source": "https://suttacentral.net/sn12.53/jpn/kansai",
        "sourceLabel": "相応部12.53（束縛の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第285経対応）",
        "quoteId": "craving-grasping"
      },
      {
        "index": 17,
        "scene": 6,
        "title": "第8支・愛",
        "lines": [
          "仏教でいう「愛」は、「渇愛」という意味に近いことばです。",
          "塩の入った酒を飲むように、口当たりは甘くても、飲むほど喉が渇きます。"
        ],
        "heart": false,
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n対応するパーリ経文では渇愛を六つに分類します。\n比丘たちよ、では、どのようなものが、渇愛なのですか。比丘たちよ、これらの六つの渇愛の体系があります。形態（色）の渇愛であり、音声（声）の渇愛であり、臭気（香）の渇愛であり、味感（味）の渇愛であり、感触（触・所触）の渇愛であり、法（法：意の対象）の渇愛です。比丘たちよ、これは、渇愛と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n対応するパーリ経文では渇愛を六つに分類します。",
        "quoteId": "craving"
      },
      {
        "index": 18,
        "scene": 6,
        "title": "第8支・愛",
        "lines": [
          "感覚の楽しみを求め、完璧な自分を求め、永遠の存在さえ求めます。",
          "「もっと欲しい」という衝動にとらわれ、次の一杯を追い続けてしまいます。"
        ],
        "heart": false,
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n対応するパーリ経文では渇愛を六つに分類します。\n比丘たちよ、では、どのようなものが、渇愛なのですか。比丘たちよ、これらの六つの渇愛の体系があります。形態（色）の渇愛であり、音声（声）の渇愛であり、臭気（香）の渇愛であり、味感（味）の渇愛であり、感触（触・所触）の渇愛であり、法（法：意の対象）の渇愛です。比丘たちよ、これは、渇愛と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n対応するパーリ経文では渇愛を六つに分類します。",
        "quoteId": "craving"
      },
      {
        "index": 19,
        "scene": 6,
        "title": "第8支・愛",
        "lines": [
          "ブッダは立ち止まって問いました。「この満たされない渇きは、どこから来るのだろう。」",
          "それは、「感受」に心を奪われ過ぎているからでした。"
        ],
        "heart": false,
        "verse": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）\n「また、あるいは、全てにわたり、感受が存していないとき、感受の止滅あることから、さて、いったい、まさに、渇愛は覚知されるでしょうか」と。「尊き方よ、まさに、このことは、さにあらず」〔と〕。",
        "source": "https://suttacentral.net/sn12.51/jpn/kansai",
        "sourceLabel": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）",
        "quoteId": "no-feeling-no-craving"
      },
      {
        "index": 20,
        "scene": 6,
        "title": "第8支・愛",
        "lines": [
          "心地よい「感受」が訪れると、それを留めたいという「愛」が生まれます。",
          "感受は束の間の波だと見抜き、引きずられなくなれば、"
        ],
        "heart": false,
        "verse": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）\n「また、あるいは、全てにわたり、感受が存していないとき、感受の止滅あることから、さて、いったい、まさに、渇愛は覚知されるでしょうか」と。「尊き方よ、まさに、このことは、さにあらず」〔と〕。",
        "source": "https://suttacentral.net/sn12.51/jpn/kansai",
        "sourceLabel": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）",
        "quoteId": "no-feeling-no-craving"
      },
      {
        "index": 21,
        "scene": 6,
        "title": "第8支・愛",
        "lines": [
          "落ち着かない渇きも、静けさの中で少しずつ鎮まります。"
        ],
        "heart": false,
        "verse": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）\n「また、あるいは、全てにわたり、感受が存していないとき、感受の止滅あることから、さて、いったい、まさに、渇愛は覚知されるでしょうか」と。「尊き方よ、まさに、このことは、さにあらず」〔と〕。",
        "source": "https://suttacentral.net/sn12.51/jpn/kansai",
        "sourceLabel": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）",
        "quoteId": "no-feeling-no-craving"
      },
      {
        "index": 22,
        "scene": 7,
        "title": "第7支・受",
        "lines": [
          "「受」は、世界に対する命の最も直接的な反応です。三つの味わいがあります。",
          "甘い喜び、苦い痛み、そして白湯のように淡々とした感覚です。"
        ],
        "heart": false,
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n対応するパーリ経文では、接触から生じる六つの感受を挙げます。\n比丘たちよ、では、どのようなものが、感受なのですか。比丘たちよ、これらの六つの感受の体系があります。眼の接触から生じる感受であり、耳の接触から生じる感受であり、鼻の接触から生じる感受であり、舌の接触から生じる感受であり、身の接触から生じる感受であり、意の接触から生じる感受です。比丘たちよ、これは、感受と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n対応するパーリ経文では、接触から生じる六つの感受を挙げます。",
        "quoteId": "feeling"
      },
      {
        "index": 23,
        "scene": 7,
        "title": "第7支・受",
        "lines": [
          "感受は「目に射込まれた矢」のように、直接的で避けられません。",
          "快くても苦しくても、心の静けさを揺さぶります。"
        ],
        "heart": false,
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n対応するパーリ経文では、接触から生じる六つの感受を挙げます。\n比丘たちよ、では、どのようなものが、感受なのですか。比丘たちよ、これらの六つの感受の体系があります。眼の接触から生じる感受であり、耳の接触から生じる感受であり、鼻の接触から生じる感受であり、舌の接触から生じる感受であり、身の接触から生じる感受であり、意の接触から生じる感受です。比丘たちよ、これは、感受と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n対応するパーリ経文では、接触から生じる六つの感受を挙げます。",
        "quoteId": "feeling"
      },
      {
        "index": 24,
        "scene": 7,
        "title": "第7支・受",
        "lines": [
          "ブッダは考えました。この矢は、どこから放たれたのだろう。",
          "そこには「触」、つまり感覚と世界との「出会い」がありました。"
        ],
        "heart": false,
        "verse": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）\n「また、あるいは、全てにわたり、接触が存していないとき、接触の止滅あることから、さて、いったい、まさに、感受は覚知されるでしょうか」と。「尊き方よ、まさに、このことは、さにあらず」〔と〕。",
        "source": "https://suttacentral.net/sn12.51/jpn/kansai",
        "sourceLabel": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）",
        "quoteId": "no-contact-no-feeling"
      },
      {
        "index": 25,
        "scene": 7,
        "title": "第7支・受",
        "lines": [
          "その出会いがなければ、この強い感受も生まれません。",
          "それを見抜くと、悩みを終える大切な道筋が見えてきます。"
        ],
        "heart": false,
        "verse": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）\n「また、あるいは、全てにわたり、接触が存していないとき、接触の止滅あることから、さて、いったい、まさに、感受は覚知されるでしょうか」と。「尊き方よ、まさに、このことは、さにあらず」〔と〕。",
        "source": "https://suttacentral.net/sn12.51/jpn/kansai",
        "sourceLabel": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）",
        "quoteId": "no-contact-no-feeling"
      },
      {
        "index": 26,
        "scene": 8,
        "title": "第6支・触",
        "lines": [
          "「触」とは何でしょう。命と世界が握手することです。",
          "目が色に、耳が音に出会うとき、"
        ],
        "heart": false,
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n比丘たちよ、では、どのようなものが、接触なのですか。比丘たちよ、これらの六つの接触の体系があります。眼の接触であり、耳の接触であり、鼻の接触であり、舌の接触であり、身の接触であり、意の接触です。比丘たちよ、これは、接触と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）",
        "quoteId": "contact"
      },
      {
        "index": 27,
        "scene": 8,
        "title": "第6支・触",
        "lines": [
          "そっと手をつなぐように、その一瞬、気づきの火花が灯ります。",
          "六つの仕方で世界に触れるのは、両の手を打ち合わせて、"
        ],
        "heart": false,
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n比丘たちよ、では、どのようなものが、接触なのですか。比丘たちよ、これらの六つの接触の体系があります。眼の接触であり、耳の接触であり、鼻の接触であり、舌の接触であり、身の接触であり、意の接触です。比丘たちよ、これは、接触と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）",
        "quoteId": "contact"
      },
      {
        "index": 28,
        "scene": 8,
        "title": "第6支・触",
        "lines": [
          "「ここにある」という、澄んだ音を鳴らすようなものです。"
        ],
        "heart": false,
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n比丘たちよ、では、どのようなものが、接触なのですか。比丘たちよ、これらの六つの接触の体系があります。眼の接触であり、耳の接触であり、鼻の接触であり、舌の接触であり、身の接触であり、意の接触です。比丘たちよ、これは、接触と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）",
        "quoteId": "contact"
      },
      {
        "index": 29,
        "scene": 8,
        "title": "第6支・触",
        "lines": [
          "ブッダは考えました。この「接触」を可能にしているのは何だろう。",
          "そこには、すでに建てられた「六つの窓のある家」がありました。"
        ],
        "heart": false,
        "verse": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）\n「また、あるいは、全てにわたり、六つの〔認識の〕場所が存していないとき、六つの〔認識の〕場所の止滅あることから、さて、いったい、まさに、接触は覚知されるでしょうか」と。「尊き方よ、まさに、このことは、さにあらず」〔と〕。",
        "source": "https://suttacentral.net/sn12.51/jpn/kansai",
        "sourceLabel": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）",
        "quoteId": "no-sixfields-no-contact"
      },
      {
        "index": 30,
        "scene": 8,
        "title": "第6支・触",
        "lines": [
          "眼・耳・鼻・舌・身・意という感覚の入り口があるからこそ、",
          "世界はその窓を通って、私たちと出会うのです。"
        ],
        "heart": false,
        "verse": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）\n「また、あるいは、全てにわたり、六つの〔認識の〕場所が存していないとき、六つの〔認識の〕場所の止滅あることから、さて、いったい、まさに、接触は覚知されるでしょうか」と。「尊き方よ、まさに、このことは、さにあらず」〔と〕。",
        "source": "https://suttacentral.net/sn12.51/jpn/kansai",
        "sourceLabel": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）",
        "quoteId": "no-sixfields-no-contact"
      },
      {
        "index": 31,
        "scene": 8,
        "title": "第6支・触",
        "lines": [
          "入り口の働きを見抜くことが、外の世界に振り回されないための秘密です。"
        ],
        "heart": false,
        "verse": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）\n「また、あるいは、全てにわたり、六つの〔認識の〕場所が存していないとき、六つの〔認識の〕場所の止滅あることから、さて、いったい、まさに、接触は覚知されるでしょうか」と。「尊き方よ、まさに、このことは、さにあらず」〔と〕。",
        "source": "https://suttacentral.net/sn12.51/jpn/kansai",
        "sourceLabel": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）",
        "quoteId": "no-sixfields-no-contact"
      },
      {
        "index": 32,
        "scene": 9,
        "title": "第5支・六入処",
        "lines": [
          "身体は、不思議な空き家のようです。世界につながる六つの窓があります。",
          "目は色を見て、耳は音を聞き、鼻は香りを嗅ぎます。"
        ],
        "heart": false,
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n比丘たちよ、では、どのようなものが、六つの〔認識の〕場所なのですか。眼の〔認識の〕場所であり、耳の〔認識の〕場所であり、鼻の〔認識の〕場所であり、舌の〔認識の〕場所であり、身の〔認識の〕場所であり、意の〔認識の〕場所です。比丘たちよ、これは、六つの〔認識の〕場所と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）",
        "quoteId": "six-fields"
      },
      {
        "index": 33,
        "scene": 9,
        "title": "第5支・六入処",
        "lines": [
          "舌は酸っぱさや甘さを味わい、肌は冷たさや熱さを感じ、心には考えが浮かびます。",
          "この六つの窓が世界を感じる通り道です。それを「六入処」と呼びます。"
        ],
        "heart": false,
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n比丘たちよ、では、どのようなものが、六つの〔認識の〕場所なのですか。眼の〔認識の〕場所であり、耳の〔認識の〕場所であり、鼻の〔認識の〕場所であり、舌の〔認識の〕場所であり、身の〔認識の〕場所であり、意の〔認識の〕場所です。比丘たちよ、これは、六つの〔認識の〕場所と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）",
        "quoteId": "six-fields"
      },
      {
        "index": 34,
        "scene": 9,
        "title": "第5支・六入処",
        "lines": [
          "ブッダは考えました。「この六つの窓は、何を支えに取り付けられたのだろう。」",
          "心と身体という家の枠組みがなければ、窓を置く場所もありません。"
        ],
        "heart": false,
        "verse": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）\n「また、あるいは、全てにわたり、名前と形態が存していないとき、名前と形態の止滅あることから、さて、いったい、まさに、六つの〔認識の〕場所は覚知されるでしょうか」と。「尊き方よ、まさに、このことは、さにあらず」〔と〕。",
        "source": "https://suttacentral.net/sn12.51/jpn/kansai",
        "sourceLabel": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）",
        "quoteId": "no-nameform-no-sixfields"
      },
      {
        "index": 35,
        "scene": 9,
        "title": "第5支・六入処",
        "lines": [
          "六つの窓は、「名色」という心身のつくりに支えられています。",
          "家の土台を見抜くと、感覚に閉じ込められないための秘密が見えてきます。"
        ],
        "heart": false,
        "verse": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）\n「また、あるいは、全てにわたり、名前と形態が存していないとき、名前と形態の止滅あることから、さて、いったい、まさに、六つの〔認識の〕場所は覚知されるでしょうか」と。「尊き方よ、まさに、このことは、さにあらず」〔と〕。",
        "source": "https://suttacentral.net/sn12.51/jpn/kansai",
        "sourceLabel": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）",
        "quoteId": "no-nameform-no-sixfields"
      },
      {
        "index": 36,
        "scene": 10,
        "title": "第4支・名色",
        "lines": [
          "「名色」は、私たちの心と身体の全体です。",
          "色は、生と死の大河を進む「木の舟」のようなもの。私たちの身体です。"
        ],
        "heart": false,
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n名の内訳は漢訳とパーリ経文で異なります。\n比丘たちよ、では、どのようなものが、名前と形態なのですか。感受（受）、表象（想）、思欲（思）、接触（触）、意を為すこと（作意）は、これは、名前と説かれます。そして、四つの大いなる元素（四大種：地・水・火・風）は、さらに、四つの大いなる元素に執取して〔形成された〕形態（四大所造色）は、これは、形態と説かれます。かくのごとく、そして、この名前は、さらに、この形態は、比丘たちよ、これは、名前と形態と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n名の内訳は漢訳とパーリ経文で異なります。",
        "quoteId": "nameform"
      },
      {
        "index": 37,
        "scene": 10,
        "title": "第4支・名色",
        "lines": [
          "名は舟の「乗客」です。感受、名前をつける認知、そして作り出そうとする力を含みます。",
          "舟、つまり色は人を運び、人、つまり名は舟を導きます。"
        ],
        "heart": false,
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n名の内訳は漢訳とパーリ経文で異なります。\n比丘たちよ、では、どのようなものが、名前と形態なのですか。感受（受）、表象（想）、思欲（思）、接触（触）、意を為すこと（作意）は、これは、名前と説かれます。そして、四つの大いなる元素（四大種：地・水・火・風）は、さらに、四つの大いなる元素に執取して〔形成された〕形態（四大所造色）は、これは、形態と説かれます。かくのごとく、そして、この名前は、さらに、この形態は、比丘たちよ、これは、名前と形態と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n名の内訳は漢訳とパーリ経文で異なります。",
        "quoteId": "nameform"
      },
      {
        "index": 38,
        "scene": 10,
        "title": "第4支・名色",
        "lines": [
          "舟がなければ人は渡れず、人がいなければ舟はただ漂う木になります。"
        ],
        "heart": false,
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n名の内訳は漢訳とパーリ経文で異なります。\n比丘たちよ、では、どのようなものが、名前と形態なのですか。感受（受）、表象（想）、思欲（思）、接触（触）、意を為すこと（作意）は、これは、名前と説かれます。そして、四つの大いなる元素（四大種：地・水・火・風）は、さらに、四つの大いなる元素に執取して〔形成された〕形態（四大所造色）は、これは、形態と説かれます。かくのごとく、そして、この名前は、さらに、この形態は、比丘たちよ、これは、名前と形態と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n名の内訳は漢訳とパーリ経文で異なります。",
        "quoteId": "nameform"
      },
      {
        "index": 39,
        "scene": 10,
        "title": "第4支・名色",
        "lines": [
          "ブッダは考えました。この旅を始めさせるのは誰だろう。それは「識」と呼ばれる、気づく働きでした。"
        ],
        "heart": false,
        "verse": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）\n「また、あるいは、全てにわたり、識知〔作用〕が存していないとき、識知〔作用〕の止滅あることから、さて、いったい、まさに、名前と形態は覚知されるでしょうか」と。「尊き方よ、まさに、このことは、さにあらず」〔と〕。",
        "source": "https://suttacentral.net/sn12.51/jpn/kansai",
        "sourceLabel": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）",
        "quoteId": "no-consciousness-no-nameform"
      },
      {
        "index": 40,
        "scene": 10,
        "title": "第4支・名色",
        "lines": [
          "「識」と「名色」は、「回る力」と「水の流れ」が渦をつくるように、互いに支え合います。",
          "「識」がこの航行に執着しなくなれば、名色という重い荷も、静かに下ろせるのです。"
        ],
        "heart": false,
        "verse": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）\n「また、あるいは、全てにわたり、識知〔作用〕が存していないとき、識知〔作用〕の止滅あることから、さて、いったい、まさに、名前と形態は覚知されるでしょうか」と。「尊き方よ、まさに、このことは、さにあらず」〔と〕。",
        "source": "https://suttacentral.net/sn12.51/jpn/kansai",
        "sourceLabel": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）",
        "quoteId": "no-consciousness-no-nameform"
      },
      {
        "index": 41,
        "scene": 11,
        "title": "第3支・識",
        "lines": [
          "「識」とは何でしょう。心の中にいる観察者のようなものです。",
          "目や耳や身体を通して、世界がどのようなものかを知らせます。"
        ],
        "heart": false,
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n比丘たちよ、では、どのようなものが、識知〔作用〕なのですか。比丘たちよ、これらの六つの識知〔作用〕の体系があります。眼の識知〔作用〕（眼識）であり、耳の識知〔作用〕（耳識）であり、鼻の識知〔作用〕（鼻識）であり、舌の識知〔作用〕（舌識）であり、身の識知〔作用〕（身識）であり、意の識知〔作用〕（意識）です。比丘たちよ、これは、識知〔作用〕と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）",
        "quoteId": "consciousness"
      },
      {
        "index": 42,
        "scene": 11,
        "title": "第3支・識",
        "lines": [
          "でも、その観察者は、森を跳び回る小猿にそっくりだとブッダは見抜きました。",
          "ほら、今の枝を離したかと思うと、次の瞬間には新しい枝をつかもうとしています。"
        ],
        "heart": false,
        "verse": "相応部12.61（無聞の者の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第289経対応）\n比丘たちよ、しかしながら、すなわち、まさに、この、『心』ともまた〔説かれ〕、『意』ともまた〔説かれ〕、『識知〔作用〕』ともまた説かれるものがあり、それは、そして、夜には、さらに、昼には、まさしく、他なるものとして生起し、他なるものとして止滅します。比丘たちよ、それは、たとえば、また、猿が、林のなかや森のなかを歩みつつ、枝を掴み、それを解き放っては、他のものを掴み、それを解き放っては、他のものを掴むように、比丘たちよ、まさしく、このように、まさに、すなわち、まさに、この、『心』ともまた〔説かれ〕、『意』ともまた〔説かれ〕、『識知〔作用〕』ともまた説かれるものがあり、それは、そして、夜には、さらに、昼には、まさしく、他なるものとして生起し、他なるものとして止滅します。",
        "source": "https://suttacentral.net/sn12.61/jpn/kansai",
        "sourceLabel": "相応部12.61（無聞の者の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第289経対応）",
        "quoteId": "monkey"
      },
      {
        "index": 43,
        "scene": 11,
        "title": "第3支・識",
        "lines": [
          "スマートフォンを見るときも同じです。目と画面に依って、見る意識が生まれます。",
          "面白いものを見ると、うれしくなり、見続けたいという思いも生まれます。"
        ],
        "heart": false,
        "verse": "相応部12.61（無聞の者の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第289経対応）\n比丘たちよ、しかしながら、すなわち、まさに、この、『心』ともまた〔説かれ〕、『意』ともまた〔説かれ〕、『識知〔作用〕』ともまた説かれるものがあり、それは、そして、夜には、さらに、昼には、まさしく、他なるものとして生起し、他なるものとして止滅します。比丘たちよ、それは、たとえば、また、猿が、林のなかや森のなかを歩みつつ、枝を掴み、それを解き放っては、他のものを掴み、それを解き放っては、他のものを掴むように、比丘たちよ、まさしく、このように、まさに、すなわち、まさに、この、『心』ともまた〔説かれ〕、『意』ともまた〔説かれ〕、『識知〔作用〕』ともまた説かれるものがあり、それは、そして、夜には、さらに、昼には、まさしく、他なるものとして生起し、他なるものとして止滅します。",
        "source": "https://suttacentral.net/sn12.61/jpn/kansai",
        "sourceLabel": "相応部12.61（無聞の者の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第289経対応）",
        "quoteId": "monkey"
      },
      {
        "index": 44,
        "scene": 11,
        "title": "第3支・識",
        "lines": [
          "その思いが指を動かし、画面を送ると、次の内容が目に入ります。",
          "小猿が枝をつかみ替えるように、心もさまざまな経験のあいだで変わり続けます。"
        ],
        "heart": false,
        "verse": "相応部12.61（無聞の者の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第289経対応）\n比丘たちよ、しかしながら、すなわち、まさに、この、『心』ともまた〔説かれ〕、『意』ともまた〔説かれ〕、『識知〔作用〕』ともまた説かれるものがあり、それは、そして、夜には、さらに、昼には、まさしく、他なるものとして生起し、他なるものとして止滅します。比丘たちよ、それは、たとえば、また、猿が、林のなかや森のなかを歩みつつ、枝を掴み、それを解き放っては、他のものを掴み、それを解き放っては、他のものを掴むように、比丘たちよ、まさしく、このように、まさに、すなわち、まさに、この、『心』ともまた〔説かれ〕、『意』ともまた〔説かれ〕、『識知〔作用〕』ともまた説かれるものがあり、それは、そして、夜には、さらに、昼には、まさしく、他なるものとして生起し、他なるものとして止滅します。",
        "source": "https://suttacentral.net/sn12.61/jpn/kansai",
        "sourceLabel": "相応部12.61（無聞の者の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第289経対応）",
        "quoteId": "monkey"
      },
      {
        "index": 45,
        "scene": 11,
        "title": "第3支・識",
        "lines": [
          "「離す」と「つかむ」を繰り返しながら、止まらない人生が織り上がります。",
          "今の考えにだまされないで。それは、猿がふとつかんだ一本の枝に過ぎません。"
        ],
        "heart": false,
        "verse": "相応部12.61（無聞の者の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第289経対応）\n比丘たちよ、しかしながら、すなわち、まさに、この、『心』ともまた〔説かれ〕、『意』ともまた〔説かれ〕、『識知〔作用〕』ともまた説かれるものがあり、それは、そして、夜には、さらに、昼には、まさしく、他なるものとして生起し、他なるものとして止滅します。比丘たちよ、それは、たとえば、また、猿が、林のなかや森のなかを歩みつつ、枝を掴み、それを解き放っては、他のものを掴み、それを解き放っては、他のものを掴むように、比丘たちよ、まさしく、このように、まさに、すなわち、まさに、この、『心』ともまた〔説かれ〕、『意』ともまた〔説かれ〕、『識知〔作用〕』ともまた説かれるものがあり、それは、そして、夜には、さらに、昼には、まさしく、他なるものとして生起し、他なるものとして止滅します。",
        "source": "https://suttacentral.net/sn12.61/jpn/kansai",
        "sourceLabel": "相応部12.61（無聞の者の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第289経対応）",
        "quoteId": "monkey"
      },
      {
        "index": 46,
        "scene": 11,
        "title": "第3支・識",
        "lines": [
          "この猿が止まれないのは、過去に育った習慣の勢いが、後ろから押しているからです。",
          "つまり、「行」が前へと動かしているのです。"
        ],
        "heart": false,
        "verse": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）\n「また、あるいは、全てにわたり、諸々の形成〔作用〕が存していないとき、諸々の形成〔作用〕の止滅あることから、さて、いったい、まさに、識知〔作用〕は覚知されるでしょうか」と。「尊き方よ、まさに、このことは、さにあらず」〔と〕。",
        "source": "https://suttacentral.net/sn12.51/jpn/kansai",
        "sourceLabel": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）",
        "quoteId": "no-choices-no-consciousness"
      },
      {
        "index": 47,
        "scene": 12,
        "title": "第2支・行",
        "lines": [
          "「行」とは何でしょう。私たちは、働き者の陶工に似ています。",
          "毎日、行動・ことば・思いを通して、命の器を形づくっています。"
        ],
        "heart": false,
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n比丘たちよ、では、どのようなものが、諸々の形成〔作用〕なのですか。比丘たちよ、これらの三つの形成〔作用〕があります。身体の形成〔作用〕（身行）であり、言葉の形成〔作用〕（口行）であり、心の形成〔作用〕（心行）です。比丘たちよ、これらは、諸々の形成〔作用〕と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）",
        "quoteId": "choices"
      },
      {
        "index": 48,
        "scene": 12,
        "title": "第2支・行",
        "lines": [
          "それが「行」です。内側から動かすこの力が、未来の姿を形づくります。"
        ],
        "heart": false,
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n比丘たちよ、では、どのようなものが、諸々の形成〔作用〕なのですか。比丘たちよ、これらの三つの形成〔作用〕があります。身体の形成〔作用〕（身行）であり、言葉の形成〔作用〕（口行）であり、心の形成〔作用〕（心行）です。比丘たちよ、これらは、諸々の形成〔作用〕と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）",
        "quoteId": "choices"
      },
      {
        "index": 49,
        "scene": 12,
        "title": "第2支・行",
        "lines": [
          "善い思いで美しい器をつくれば、心も明るくなります。",
          "善い行いを作り出すと、それに応じた善い意識が生まれるように。"
        ],
        "heart": false,
        "verse": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）\n比丘たちよ、すなわち、無明を具した人士たる人が、もし、功徳ある形成〔作用〕（善果を形成する働き）を行作するなら、識知〔作用〕は、功徳に近しく赴くものと成り、もし、功徳なき形成〔作用〕（悪果を形成する働き）を行作するなら、識知〔作用〕は、功徳に近しく赴かないものと成り、もし、不動の形成〔作用〕（無色界の禅定を形成する働き）を行作するなら、識知〔作用〕は、不動に近しく赴くものと成ります。",
        "source": "https://suttacentral.net/sn12.51/jpn/kansai",
        "sourceLabel": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）",
        "quoteId": "choices-consciousness"
      },
      {
        "index": 50,
        "scene": 12,
        "title": "第2支・行",
        "lines": [
          "怒りに押されて壊れた器をつくれば、心も乱れます。",
          "善くない行いを作り出すと、それに応じた善くない意識が生まれるように。"
        ],
        "heart": false,
        "verse": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）\n比丘たちよ、すなわち、無明を具した人士たる人が、もし、功徳ある形成〔作用〕（善果を形成する働き）を行作するなら、識知〔作用〕は、功徳に近しく赴くものと成り、もし、功徳なき形成〔作用〕（悪果を形成する働き）を行作するなら、識知〔作用〕は、功徳に近しく赴かないものと成り、もし、不動の形成〔作用〕（無色界の禅定を形成する働き）を行作するなら、識知〔作用〕は、不動に近しく赴くものと成ります。",
        "source": "https://suttacentral.net/sn12.51/jpn/kansai",
        "sourceLabel": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）",
        "quoteId": "choices-consciousness"
      },
      {
        "index": 51,
        "scene": 12,
        "title": "第2支・行",
        "lines": [
          "静けさを求めて、形を離れた澄んだ器をつくるときにも、それに応じた意識が生まれます。"
        ],
        "heart": false,
        "verse": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）\n比丘たちよ、すなわち、無明を具した人士たる人が、もし、功徳ある形成〔作用〕（善果を形成する働き）を行作するなら、識知〔作用〕は、功徳に近しく赴くものと成り、もし、功徳なき形成〔作用〕（悪果を形成する働き）を行作するなら、識知〔作用〕は、功徳に近しく赴かないものと成り、もし、不動の形成〔作用〕（無色界の禅定を形成する働き）を行作するなら、識知〔作用〕は、不動に近しく赴くものと成ります。",
        "source": "https://suttacentral.net/sn12.51/jpn/kansai",
        "sourceLabel": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）",
        "quoteId": "choices-consciousness"
      },
      {
        "index": 52,
        "scene": 12,
        "title": "第2支・行",
        "lines": [
          "でも、なぜ器をつくる手を止められないのでしょう。ブッダは秘密を見つけました。",
          "まだ世界の本当の姿を見抜いていないからです。それが「無明」です。"
        ],
        "heart": false,
        "verse": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）\n諸々の形成〔作用〕は、まさに、無明を因縁とし、無明を集起とし、無明を出生とし、無明を起源とする。無明が存しているとき、諸々の形成〔作用〕が有る。",
        "source": "https://suttacentral.net/sn12.51/jpn/kansai",
        "sourceLabel": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）",
        "quoteId": "ignorance-choices"
      },
      {
        "index": 53,
        "scene": 13,
        "title": "第1支・無明",
        "lines": [
          "無明とは、深い迷いです。命の来し方や行く先を見通せず、本当と見せかけを区別できず、",
          "自分の行動がどんな結果をもたらすかさえ、分かりません。"
        ],
        "heart": false,
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n比丘たちよ、では、どのようなものが、無明なのですか。比丘たちよ、すなわち、まさに、苦しみについての無知、苦しみの集起についての無知、苦しみの止滅についての無知、苦しみの止滅に至る〔実践の〕道についての無知は、比丘たちよ、これは、無明と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）",
        "quoteId": "ignorance"
      },
      {
        "index": 54,
        "scene": 13,
        "title": "第1支・無明",
        "lines": [
          "暗がりで杖を頼りに探る、この子猫のようです。",
          "でも、大丈夫。ブッダは複雑な問題を分かりやすく示してくれました。「真実が見えない」とは、"
        ],
        "heart": false,
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n比丘たちよ、では、どのようなものが、無明なのですか。比丘たちよ、すなわち、まさに、苦しみについての無知、苦しみの集起についての無知、苦しみの止滅についての無知、苦しみの止滅に至る〔実践の〕道についての無知は、比丘たちよ、これは、無明と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）",
        "quoteId": "ignorance"
      },
      {
        "index": 55,
        "scene": 13,
        "title": "第1支・無明",
        "lines": [
          "私たちを形づくる「五つの部品」（五取蘊）を理解せず、",
          "世界を感じる「六つの窓」（六入処）を理解せず、"
        ],
        "heart": false,
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n比丘たちよ、では、どのようなものが、無明なのですか。比丘たちよ、すなわち、まさに、苦しみについての無知、苦しみの集起についての無知、苦しみの止滅についての無知、苦しみの止滅に至る〔実践の〕道についての無知は、比丘たちよ、これは、無明と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）",
        "quoteId": "ignorance"
      },
      {
        "index": 56,
        "scene": 13,
        "title": "第1支・無明",
        "lines": [
          "そして、命の苦楽が変わる「真実」（四聖諦）を理解していないことなのです。"
        ],
        "heart": false,
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n比丘たちよ、では、どのようなものが、無明なのですか。比丘たちよ、すなわち、まさに、苦しみについての無知、苦しみの集起についての無知、苦しみの止滅についての無知、苦しみの止滅に至る〔実践の〕道についての無知は、比丘たちよ、これは、無明と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）",
        "quoteId": "ignorance"
      },
      {
        "index": 57,
        "scene": 14,
        "title": "明",
        "lines": [
          "だから、私たちはこの「仏法絵本」を作っています。",
          "物語と絵を通して、心と身体の働きを少しずつ見抜いていけば、"
        ],
        "heart": false,
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n比丘たちよ、では、どのようなものが、無明なのですか。比丘たちよ、すなわち、まさに、苦しみについての無知、苦しみの集起についての無知、苦しみの止滅についての無知、苦しみの止滅に至る〔実践の〕道についての無知は、比丘たちよ、これは、無明と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）",
        "quoteId": "ignorance"
      },
      {
        "index": 58,
        "scene": 14,
        "title": "明",
        "lines": [
          "手元の杖は智慧の灯りに変わり、「無明」から、希望のある「明」へと踏み出せます。"
        ],
        "heart": false,
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n比丘たちよ、では、どのようなものが、無明なのですか。比丘たちよ、すなわち、まさに、苦しみについての無知、苦しみの集起についての無知、苦しみの止滅についての無知、苦しみの止滅に至る〔実践の〕道についての無知は、比丘たちよ、これは、無明と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）",
        "quoteId": "ignorance"
      },
      {
        "index": 59,
        "scene": 15,
        "title": "無明を断つ",
        "lines": [
          "無明から明へ進み、見えてきた私たち。次はどうすればよいのでしょう。",
          "ブッダが教える、一番簡単で一番難しい秘訣は、「これ以上、物語を足さない」ことです。"
        ],
        "heart": false,
        "verse": "相応部12.39（第二の思欲の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第360経対応）\n比丘たちよ、そして、すなわち、思欲し、かつまた、すなわち、妄想し、さらに、すなわち、悪習となるなら、これは、識知〔作用〕の止住のための対象と成ります。対象が存しているとき、識知〔作用〕の確立が有ります。その識知〔作用〕が確立し成長したものとなるとき、名前と形態の顕現が有ります。名前と形態という縁あることから、六つの〔認識の〕場所があり、六つの〔認識の〕場所という縁あることから、接触があり、接触という縁あることから、感受があります。……略……渇愛があります。……執取があります。……生存があります。……生があります。……老と死が〔発生し〕、諸々の憂いと嘆きと苦痛と失意と葛藤が発生します。このように、この全部の苦しみの範疇の集起が有ります。",
        "source": "https://suttacentral.net/sn12.39/jpn/kansai",
        "sourceLabel": "相応部12.39（第二の思欲の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第360経対応）",
        "quoteId": "thought-establishes"
      },
      {
        "index": 60,
        "scene": 15,
        "title": "無明を断つ",
        "lines": [
          "心は「物語を足す」のが大好きです。過去を思い返し、未来を思い描き続けます。",
          "そうした考えは絡みつく鉤のように、気づく働きをそこに「住まわせ」ます。"
        ],
        "heart": false,
        "verse": "相応部12.39（第二の思欲の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第360経対応）\n比丘たちよ、そして、すなわち、思欲し、かつまた、すなわち、妄想し、さらに、すなわち、悪習となるなら、これは、識知〔作用〕の止住のための対象と成ります。対象が存しているとき、識知〔作用〕の確立が有ります。その識知〔作用〕が確立し成長したものとなるとき、名前と形態の顕現が有ります。名前と形態という縁あることから、六つの〔認識の〕場所があり、六つの〔認識の〕場所という縁あることから、接触があり、接触という縁あることから、感受があります。……略……渇愛があります。……執取があります。……生存があります。……生があります。……老と死が〔発生し〕、諸々の憂いと嘆きと苦痛と失意と葛藤が発生します。このように、この全部の苦しみの範疇の集起が有ります。",
        "source": "https://suttacentral.net/sn12.39/jpn/kansai",
        "sourceLabel": "相応部12.39（第二の思欲の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第360経対応）",
        "quoteId": "thought-establishes"
      },
      {
        "index": 61,
        "scene": 15,
        "title": "無明を断つ",
        "lines": [
          "心が考えの鉤にとらわれると、「名色」という苦しみの機械が、また動き始めます。"
        ],
        "heart": false,
        "verse": "相応部12.39（第二の思欲の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第360経対応）\n比丘たちよ、そして、すなわち、思欲し、かつまた、すなわち、妄想し、さらに、すなわち、悪習となるなら、これは、識知〔作用〕の止住のための対象と成ります。対象が存しているとき、識知〔作用〕の確立が有ります。その識知〔作用〕が確立し成長したものとなるとき、名前と形態の顕現が有ります。名前と形態という縁あることから、六つの〔認識の〕場所があり、六つの〔認識の〕場所という縁あることから、接触があり、接触という縁あることから、感受があります。……略……渇愛があります。……執取があります。……生存があります。……生があります。……老と死が〔発生し〕、諸々の憂いと嘆きと苦痛と失意と葛藤が発生します。このように、この全部の苦しみの範疇の集起が有ります。",
        "source": "https://suttacentral.net/sn12.39/jpn/kansai",
        "sourceLabel": "相応部12.39（第二の思欲の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第360経対応）",
        "quoteId": "thought-establishes"
      },
      {
        "index": 62,
        "scene": 15,
        "title": "無明を断つ",
        "lines": [
          "だから、心に余白をつくってみましょう。決めつけた名前を練り直さず、物語を織り足さずに。",
          "あれこれ思い巡らせず、空想を膨らませなければ、枝を求める猿にも足場が見つかりません。"
        ],
        "heart": false,
        "verse": "相応部12.39（第二の思欲の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第360経対応）\n比丘たちよ、しかしながら、すなわち、まさに、まさしく、そして、思欲せず、かつまた、妄想せず、さらに、悪習とならないなら、これは、識知〔作用〕の止住のための対象と成りません。対象が存していないとき、識知〔作用〕の確立は有りません。その識知〔作用〕が、確立せず、成長しなかったとき、名前と形態の顕現は有りません。名前と形態の止滅あることから、六つの〔認識の〕場所の止滅があります。……略……。このように、この全部の苦しみの範疇の止滅が有ります",
        "source": "https://suttacentral.net/sn12.39/jpn/kansai",
        "sourceLabel": "相応部12.39（第二の思欲の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第360経対応）",
        "quoteId": "no-thought-no-establishing"
      },
      {
        "index": 63,
        "scene": 15,
        "title": "無明を断つ",
        "lines": [
          "足場がなくなると、生老病死の重い連鎖も、静かに一つずつほどけていきます。"
        ],
        "heart": false,
        "verse": "相応部12.39（第二の思欲の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第360経対応）\n比丘たちよ、しかしながら、すなわち、まさに、まさしく、そして、思欲せず、かつまた、妄想せず、さらに、悪習とならないなら、これは、識知〔作用〕の止住のための対象と成りません。対象が存していないとき、識知〔作用〕の確立は有りません。その識知〔作用〕が、確立せず、成長しなかったとき、名前と形態の顕現は有りません。名前と形態の止滅あることから、六つの〔認識の〕場所の止滅があります。……略……。このように、この全部の苦しみの範疇の止滅が有ります",
        "source": "https://suttacentral.net/sn12.39/jpn/kansai",
        "sourceLabel": "相応部12.39（第二の思欲の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第360経対応）",
        "quoteId": "no-thought-no-establishing"
      },
      {
        "index": 64,
        "scene": 16,
        "title": "無明の触れ方／明知の触れ方",
        "lines": [
          "以前の私たちは、喜びが来ると、飢え渇く人のようにつかみ（貪）、",
          "苦しみが来ると、火傷したように怒って押しのけていました（瞋）。"
        ],
        "heart": false,
        "verse": "相応部36.3（捨棄の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第468経対応）\n「比丘たちよ、三つのものがあります。これらの感受です。どのようなものが、三つのものなのですか。安楽の感受であり、苦痛の感受であり、苦でもなく楽でもない感受です。比丘たちよ、安楽の感受による貪り〔の思い〕の悪習（随眠：潜在煩悩）は、捨棄されるべきであり、苦痛の感受による敵対〔の思い〕の悪習は、捨棄されるべきであり、苦でもなく楽でもない感受による無明の悪習は、捨棄されるべきです。",
        "source": "https://suttacentral.net/sn36.3/jpn/kansai",
        "sourceLabel": "相応部36.3（捨棄の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第468経対応）",
        "quoteId": "feelings-tendencies"
      },
      {
        "index": 65,
        "scene": 16,
        "title": "無明の触れ方／明知の触れ方",
        "lines": [
          "それが「無明の触れ方」です。「好き」「嫌い」という色眼鏡を、いつも掛けてしまいます。",
          "その結果、ただの感受が、心の熱と大きな炎に変わってしまうのです。"
        ],
        "heart": false,
        "verse": "相応部22.47（等しき随観の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第45経対応）\n比丘たちよ、まさに、まさしく、そこにおいて、五つの〔感官の〕機能は、まさしく、止住します。そこで、ここにおいて、有聞の聖なる弟子には、無明が捨棄され、明知が生起します。",
        "source": "https://suttacentral.net/sn22.47/jpn/kansai",
        "sourceLabel": "相応部22.47（等しき随観の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第45経対応）",
        "quoteId": "knowledge-contact"
      },
      {
        "index": 66,
        "scene": 16,
        "title": "無明の触れ方／明知の触れ方",
        "lines": [
          "今度は「明知の触れ方」で向き合ってみましょう。右の、涼やかな手のように。",
          "感受が訪れたら、ただ、そっと気づきます。"
        ],
        "heart": false,
        "verse": "相応部22.47（等しき随観の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第45経対応）\n比丘たちよ、まさに、まさしく、そこにおいて、五つの〔感官の〕機能は、まさしく、止住します。そこで、ここにおいて、有聞の聖なる弟子には、無明が捨棄され、明知が生起します。",
        "source": "https://suttacentral.net/sn22.47/jpn/kansai",
        "sourceLabel": "相応部22.47（等しき随観の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第45経対応）",
        "quoteId": "knowledge-contact"
      },
      {
        "index": 67,
        "scene": 16,
        "title": "無明の触れ方／明知の触れ方",
        "lines": [
          "「これは快い感受だ。」でも、消えると知っているから、つかみません。",
          "「これは不快な感受だ。」でも、条件から生まれたものと知っているから、憎みません。"
        ],
        "heart": false,
        "verse": "相応部22.47（等しき随観の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第45経対応）\n比丘たちよ、まさに、まさしく、そこにおいて、五つの〔感官の〕機能は、まさしく、止住します。そこで、ここにおいて、有聞の聖なる弟子には、無明が捨棄され、明知が生起します。",
        "source": "https://suttacentral.net/sn22.47/jpn/kansai",
        "sourceLabel": "相応部22.47（等しき随観の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第45経対応）",
        "quoteId": "knowledge-contact"
      },
      {
        "index": 68,
        "scene": 16,
        "title": "無明の触れ方／明知の触れ方",
        "lines": [
          "「私が感じる」を、ただ「一つの感受がある」に戻す。それが、輪廻の鎖をほどく魔法です。"
        ],
        "heart": false,
        "verse": "相応部22.47（等しき随観の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第45経対応）\n比丘たちよ、まさに、まさしく、そこにおいて、五つの〔感官の〕機能は、まさしく、止住します。そこで、ここにおいて、有聞の聖なる弟子には、無明が捨棄され、明知が生起します。",
        "source": "https://suttacentral.net/sn22.47/jpn/kansai",
        "sourceLabel": "相応部22.47（等しき随観の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第45経対応）",
        "quoteId": "knowledge-contact"
      },
      {
        "index": 69,
        "scene": 17,
        "title": "渇愛の毒／愛を断つ",
        "lines": [
          "なぜ、みんな毒のある水を争って飲もうとするのでしょう。こんなふうに思うからです。",
          "この喜びは本物で、安心して手の中につかみ、永遠に「私のもの」にできる、と。"
        ],
        "heart": false,
        "verse": "相応部12.66（触知の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第291経対応）\n比丘たちよ、まさに、また、彼らが誰であれ、今現在、あるいは、沙門たちが、あるいは、婆羅門たちが、それが、世において、愛しい形態であり、快なる形態であるとして、それを、常住〔の観点〕から見るなら、安楽〔の観点〕から見るなら、自己〔の観点〕から見るなら、無病〔の観点〕から見るなら、平安〔の観点〕から見るなら、彼らは、渇愛〔の思い〕を増大させます。彼らが、渇愛〔の思い〕を増大させるなら、彼らは、〔生存の〕依り所を増大させます。彼らが、〔生存の〕依り所を増大させるなら、彼らは、苦しみを増大させます。彼らが、苦しみを増大させるなら、彼らは、生から、老から、死から、諸々の憂いから、諸々の嘆きから、諸々の苦痛から、諸々の失意から、諸々の葛藤から、完全に解き放たれません。『〔彼らは〕苦しみから完全に解き放たれない』と、〔わたしは〕説きます。",
        "source": "https://suttacentral.net/sn12.66/jpn/kansai",
        "sourceLabel": "相応部12.66（触知の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第291経対応）",
        "quoteId": "poison-craving"
      },
      {
        "index": 70,
        "scene": 17,
        "title": "渇愛の毒／愛を断つ",
        "lines": [
          "そう思うと、心の渇愛は勢いよく膨らみ、苦しみも大きくなります。",
          "それが、私たちが「毒の水を飲む」過程なのです。"
        ],
        "heart": false,
        "verse": "相応部12.66（触知の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第291経対応）\n比丘たちよ、まさに、また、彼らが誰であれ、今現在、あるいは、沙門たちが、あるいは、婆羅門たちが、それが、世において、愛しい形態であり、快なる形態であるとして、それを、常住〔の観点〕から見るなら、安楽〔の観点〕から見るなら、自己〔の観点〕から見るなら、無病〔の観点〕から見るなら、平安〔の観点〕から見るなら、彼らは、渇愛〔の思い〕を増大させます。彼らが、渇愛〔の思い〕を増大させるなら、彼らは、〔生存の〕依り所を増大させます。彼らが、〔生存の〕依り所を増大させるなら、彼らは、苦しみを増大させます。彼らが、苦しみを増大させるなら、彼らは、生から、老から、死から、諸々の憂いから、諸々の嘆きから、諸々の苦痛から、諸々の失意から、諸々の葛藤から、完全に解き放たれません。『〔彼らは〕苦しみから完全に解き放たれない』と、〔わたしは〕説きます。",
        "source": "https://suttacentral.net/sn12.66/jpn/kansai",
        "sourceLabel": "相応部12.66（触知の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第291経対応）",
        "quoteId": "poison-craving"
      },
      {
        "index": 71,
        "scene": 17,
        "title": "渇愛の毒／愛を断つ",
        "lines": [
          "でも、ブッダは世界を見る眼鏡を替えるよう、教えてくれました。",
          "美しく見えるものも、実は、うつる「病」のように脆く、"
        ],
        "heart": false,
        "verse": "相応部12.66（触知の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第291経対応）\n比丘たちよ、まさに、また、彼らが誰であれ、今現在、あるいは、沙門たちが、あるいは、婆羅門たちが、それが、世において、愛しい形態であり、快なる形態であるとして、それを、無常〔の観点〕から見るなら、苦痛〔の観点〕から見るなら、無我〔の観点〕から見るなら、病〔の観点〕から見るなら、恐怖〔の観点〕から見るなら、彼らは、渇愛〔の思い〕を捨棄します。彼らが、渇愛〔の思い〕を捨棄するなら、彼らは、〔生存の〕依り所を捨棄します。彼らが、〔生存の〕依り所を捨棄するなら、彼らは、苦しみを捨棄します。彼らが、苦しみを捨棄するなら、彼らは、生から、老から、死から、諸々の憂いから、諸々の嘆きから、諸々の苦痛から、諸々の失意から、諸々の葛藤から、完全に解き放たれます。『〔彼らは〕苦しみから完全に解き放たれる』と、〔わたしは〕説きます。",
        "source": "https://suttacentral.net/sn12.66/jpn/kansai",
        "sourceLabel": "相応部12.66（触知の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第291経対応）",
        "quoteId": "poison-cessation"
      },
      {
        "index": 72,
        "scene": 17,
        "title": "渇愛の毒／愛を断つ",
        "lines": [
          "つかみ続ける楽しみも、実は心に刺さる「棘」なのです。",
          "それを見抜くと、毒の水は魅力を失います。渇きをこらえるのは少しつらくても、"
        ],
        "heart": false,
        "verse": "相応部12.66（触知の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第291経対応）\n比丘たちよ、まさに、また、彼らが誰であれ、今現在、あるいは、沙門たちが、あるいは、婆羅門たちが、それが、世において、愛しい形態であり、快なる形態であるとして、それを、無常〔の観点〕から見るなら、苦痛〔の観点〕から見るなら、無我〔の観点〕から見るなら、病〔の観点〕から見るなら、恐怖〔の観点〕から見るなら、彼らは、渇愛〔の思い〕を捨棄します。彼らが、渇愛〔の思い〕を捨棄するなら、彼らは、〔生存の〕依り所を捨棄します。彼らが、〔生存の〕依り所を捨棄するなら、彼らは、苦しみを捨棄します。彼らが、苦しみを捨棄するなら、彼らは、生から、老から、死から、諸々の憂いから、諸々の嘆きから、諸々の苦痛から、諸々の失意から、諸々の葛藤から、完全に解き放たれます。『〔彼らは〕苦しみから完全に解き放たれる』と、〔わたしは〕説きます。",
        "source": "https://suttacentral.net/sn12.66/jpn/kansai",
        "sourceLabel": "相応部12.66（触知の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第291経対応）",
        "quoteId": "poison-cessation"
      },
      {
        "index": 73,
        "scene": 17,
        "title": "渇愛の毒／愛を断つ",
        "lines": [
          "子猫は知っています。この毒の水を断ることこそ、自分への一番のいたわりなのです。"
        ],
        "heart": false,
        "verse": "相応部12.66（触知の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第291経対応）\n比丘たちよ、まさに、また、彼らが誰であれ、今現在、あるいは、沙門たちが、あるいは、婆羅門たちが、それが、世において、愛しい形態であり、快なる形態であるとして、それを、無常〔の観点〕から見るなら、苦痛〔の観点〕から見るなら、無我〔の観点〕から見るなら、病〔の観点〕から見るなら、恐怖〔の観点〕から見るなら、彼らは、渇愛〔の思い〕を捨棄します。彼らが、渇愛〔の思い〕を捨棄するなら、彼らは、〔生存の〕依り所を捨棄します。彼らが、〔生存の〕依り所を捨棄するなら、彼らは、苦しみを捨棄します。彼らが、苦しみを捨棄するなら、彼らは、生から、老から、死から、諸々の憂いから、諸々の嘆きから、諸々の苦痛から、諸々の失意から、諸々の葛藤から、完全に解き放たれます。『〔彼らは〕苦しみから完全に解き放たれる』と、〔わたしは〕説きます。",
        "source": "https://suttacentral.net/sn12.66/jpn/kansai",
        "sourceLabel": "相応部12.66（触知の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第291経対応）",
        "quoteId": "poison-cessation"
      },
      {
        "index": 74,
        "scene": 18,
        "title": "般若心経へ",
        "lines": [
          "「無無明、亦無無明尽、乃至無老死、亦無老死尽。」",
          "『般若心経』のこの一節が説くのは、十二縁起の教えです。"
        ],
        "heart": true,
        "verse": "観自在菩薩。行深般若波羅蜜多時。\n照見五蘊皆空。度一切苦厄。\n舎利子。色不異空。空不異色。色即是空。空即是色。受想行識。亦復如是。\n舎利子。是諸法空相。不生不滅。不垢不浄。不増不減。\n是故空中無色。無受想行識。無眼耳鼻舌身意。無色声香味触法。無眼界。乃至無意識界。無無明。亦無無明尽。乃至無老死。亦無老死尽。無苦集滅道。無智亦無得。以無所得故。\n菩提薩埵。依般若波羅蜜多故。心無罣礙。無罣礙故。無有恐怖。遠離顛倒夢想。究竟涅槃。\n三世諸仏。依般若波羅蜜多故。得阿耨多羅三藐三菩提。\n故知般若波羅蜜多。是大神咒。是大明咒。是無上咒。是無等等咒。能除一切苦。真実不虚。\n故説般若波羅蜜多咒。即説咒曰。掲諦掲諦。波羅掲諦。波羅僧掲諦。菩提薩婆訶。",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "sourceLabel": "般若波羅蜜多心経（漢字通行本・東京大学 SAT 大正新脩大蔵経）",
        "quoteId": "approved-heart"
      },
      {
        "index": 75,
        "scene": 18,
        "title": "般若心経へ",
        "lines": [
          "智慧の灯りをともすと、「暗闇」はもともと実体として存在していたのではないと分かります。",
          "初めから実体のない暗闇なら、それを「消し去る」ということも、もはやないのです。"
        ],
        "heart": true,
        "verse": "観自在菩薩。行深般若波羅蜜多時。\n照見五蘊皆空。度一切苦厄。\n舎利子。色不異空。空不異色。色即是空。空即是色。受想行識。亦復如是。\n舎利子。是諸法空相。不生不滅。不垢不浄。不増不減。\n是故空中無色。無受想行識。無眼耳鼻舌身意。無色声香味触法。無眼界。乃至無意識界。無無明。亦無無明尽。乃至無老死。亦無老死尽。無苦集滅道。無智亦無得。以無所得故。\n菩提薩埵。依般若波羅蜜多故。心無罣礙。無罣礙故。無有恐怖。遠離顛倒夢想。究竟涅槃。\n三世諸仏。依般若波羅蜜多故。得阿耨多羅三藐三菩提。\n故知般若波羅蜜多。是大神咒。是大明咒。是無上咒。是無等等咒。能除一切苦。真実不虚。\n故説般若波羅蜜多咒。即説咒曰。掲諦掲諦。波羅掲諦。波羅僧掲諦。菩提薩婆訶。",
        "source": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "sourceLabel": "般若波羅蜜多心経（漢字通行本・東京大学 SAT 大正新脩大蔵経）",
        "quoteId": "approved-heart"
      },
      {
        "index": 76,
        "scene": 19,
        "title": "あとがき",
        "lines": [],
        "heart": false,
        "verse": "この絵本は、主に『雑阿含経』の教えに基づいて制作しました。\n物語と絵、日常のことばを通して、仏法に親しんでいただくための作品です。\n絵本による説明は簡略なものであり、原典の深い意味をすべて伝えるものではありません。\nどうぞ原典を読み、ブッダの智慧と慈悲を、じっくり味わってください。\nこの絵本が、あなたが経蔵へ歩み入る出発点となることを願っています。\n\nパーリ平行経の引用：関西パーリ語実習会訳／SuttaCentral（CC BY-NC-ND 3.0）。\n『般若心経』・漢訳原典：東京大学 SAT 大正新脩大蔵経。\n日本語のパーリ平行経は漢訳の逐語訳ではなく、各伝承の表現や分類が異なる場合があります。",
        "source": "",
        "sourceLabel": "",
        "quoteId": "editorial-note"
      }
    ],
    "labels": {
      "第12支 · 老死": {
        "text": "第12支・老死",
        "html": "第12支・<ruby>老死<rt>ろうし</rt></ruby>"
      },
      "第11支 · 生": {
        "text": "第11支・生",
        "html": "第11支・<ruby>生<rt>しょう</rt></ruby>"
      },
      "第10支 · 有": {
        "text": "第10支・有",
        "html": "第10支・<ruby>有<rt>う</rt></ruby>"
      },
      "第9支 · 取": {
        "text": "第9支・取",
        "html": "第9支・<ruby>取<rt>しゅ</rt></ruby>"
      },
      "第8支 · 愛": {
        "text": "第8支・愛",
        "html": "第8支・<ruby>愛<rt>あい</rt></ruby>"
      },
      "第7支 · 受": {
        "text": "第7支・受",
        "html": "第7支・<ruby>受<rt>じゅ</rt></ruby>"
      },
      "第6支 · 觸": {
        "text": "第6支・触",
        "html": "第6支・<ruby>触<rt>そく</rt></ruby>"
      },
      "第5支 · 六入處": {
        "text": "第5支・六入処",
        "html": "第5支・<ruby>六入処<rt>ろくにゅうしょ</rt></ruby>"
      },
      "第4支 · 名色": {
        "text": "第4支・名色",
        "html": "第4支・<ruby>名色<rt>みょうしき</rt></ruby>"
      },
      "第3支 · 識": {
        "text": "第3支・識",
        "html": "第3支・<ruby>識<rt>しき</rt></ruby>"
      },
      "第2支 · 行": {
        "text": "第2支・行",
        "html": "第2支・<ruby>行<rt>ぎょう</rt></ruby>"
      },
      "第1支 · 無明": {
        "text": "第1支・無明",
        "html": "第1支・<ruby>無明<rt>むみょう</rt></ruby>"
      },
      "明": {
        "text": "明",
        "html": "<ruby>明<rt>みょう</rt></ruby>"
      },
      "斷「無明」": {
        "text": "無明を断つ",
        "html": "<ruby>無明<rt>むみょう</rt></ruby>を<ruby>断<rt>た</rt></ruby>つ"
      },
      "無明觸": {
        "text": "無明触",
        "html": "<ruby>無明触<rt>むみょうそく</rt></ruby>"
      },
      "明觸": {
        "text": "明触",
        "html": "<ruby>明触<rt>みょうそく</rt></ruby>"
      },
      "渴愛之毒": {
        "text": "渇愛の毒",
        "html": "<ruby>渇愛<rt>かつあい</rt></ruby>の<ruby>毒<rt>どく</rt></ruby>"
      },
      "斷「愛」": {
        "text": "愛を断つ",
        "html": "<ruby>愛<rt>あい</rt></ruby>を<ruby>断<rt>た</rt></ruby>つ"
      },
      "生老病死": {
        "text": "生老病死",
        "html": "<ruby>生老病死<rt>しょうろうびょうし</rt></ruby>"
      },
      "酒": {
        "text": "酒",
        "html": "<ruby>酒<rt>さけ</rt></ruby>"
      },
      "行\n(意志與推動力)": {
        "text": "行\n（意志と推進力）",
        "html": "<ruby>行<rt>ぎょう</rt></ruby><br>（意志と推進力）"
      },
      "受想\n(感受與認知)": {
        "text": "受・想\n（感受と認知）",
        "html": "<ruby>受<rt>じゅ</rt></ruby>・<ruby>想<rt>そう</rt></ruby><br>（感受と認知）"
      },
      "色身\n(身體載具)": {
        "text": "色身\n（身体の乗り物）",
        "html": "<ruby>色身<rt>しきしん</rt></ruby><br>（身体の乗り物）"
      },
      "生死之流": {
        "text": "生死の流れ",
        "html": "<ruby>生死<rt>しょうじ</rt></ruby>の流れ"
      },
      "名色1": {
        "text": "名色1",
        "html": "<ruby>名色<rt>みょうしき</rt></ruby>1"
      },
      "識1": {
        "text": "識1",
        "html": "<ruby>識<rt>しき</rt></ruby>1"
      },
      "名色2": {
        "text": "名色2",
        "html": "<ruby>名色<rt>みょうしき</rt></ruby>2"
      },
      "識2": {
        "text": "識2",
        "html": "<ruby>識<rt>しき</rt></ruby>2"
      },
      "行（意志與推動力）": {
        "text": "行\n（意志と推進力）",
        "html": "<ruby>行<rt>ぎょう</rt></ruby><br>（意志と推進力）"
      },
      "受想（感受與認知）": {
        "text": "受・想\n（感受と認知）",
        "html": "<ruby>受<rt>じゅ</rt></ruby>・<ruby>想<rt>そう</rt></ruby><br>（感受と認知）"
      },
      "色身（身體載具）": {
        "text": "色身\n（身体の乗り物）",
        "html": "<ruby>色身<rt>しきしん</rt></ruby><br>（身体の乗り物）"
      },
      "行": {
        "text": "行",
        "html": "<ruby>行<rt>ぎょう</rt></ruby>"
      },
      "受想": {
        "text": "受・想",
        "html": "<ruby>受<rt>じゅ</rt></ruby>・<ruby>想<rt>そう</rt></ruby>"
      },
      "色身": {
        "text": "色身",
        "html": "<ruby>色身<rt>しきしん</rt></ruby>"
      },
      "名色": {
        "text": "名色",
        "html": "<ruby>名色<rt>みょうしき</rt></ruby>"
      },
      "識": {
        "text": "識",
        "html": "<ruby>識<rt>しき</rt></ruby>"
      },
      "無明": {
        "text": "無明",
        "html": "<ruby>無明<rt>むみょう</rt></ruby>"
      },
      "老死": {
        "text": "老死",
        "html": "<ruby>老死<rt>ろうし</rt></ruby>"
      },
      "生": {
        "text": "生",
        "html": "<ruby>生<rt>しょう</rt></ruby>"
      },
      "有": {
        "text": "有",
        "html": "<ruby>有<rt>う</rt></ruby>"
      },
      "取": {
        "text": "取",
        "html": "<ruby>取<rt>しゅ</rt></ruby>"
      },
      "愛": {
        "text": "愛",
        "html": "<ruby>愛<rt>あい</rt></ruby>"
      },
      "受": {
        "text": "受",
        "html": "<ruby>受<rt>じゅ</rt></ruby>"
      },
      "觸": {
        "text": "触",
        "html": "<ruby>触<rt>そく</rt></ruby>"
      },
      "六入處": {
        "text": "六入処",
        "html": "<ruby>六入処<rt>ろくにゅうしょ</rt></ruby>"
      },
      "意志與推動力": {
        "text": "意志と推進力",
        "html": "意志と推進力"
      },
      "感受與認知": {
        "text": "感受と認知",
        "html": "感受と認知"
      },
      "身體載具": {
        "text": "身体の乗り物",
        "html": "身体の乗り物"
      }
    },
    "stringMap": {
      "第12支 · 老死": "第12支・老死",
      "第11支 · 生": "第11支・生",
      "第10支 · 有": "第10支・有",
      "第9支 · 取": "第9支・取",
      "第8支 · 愛": "第8支・愛",
      "第7支 · 受": "第7支・受",
      "第6支 · 觸": "第6支・触",
      "第5支 · 六入處": "第5支・六入処",
      "第4支 · 名色": "第4支・名色",
      "第3支 · 識": "第3支・識",
      "第2支 · 行": "第2支・行",
      "第1支 · 無明": "第1支・無明",
      "明": "明",
      "斷「無明」": "無明を断つ",
      "無明觸": "無明触",
      "明觸": "明触",
      "渴愛之毒": "渇愛の毒",
      "斷「愛」": "愛を断つ",
      "生老病死": "生老病死",
      "酒": "酒",
      "行\n(意志與推動力)": "行\n（意志と推進力）",
      "受想\n(感受與認知)": "受・想\n（感受と認知）",
      "色身\n(身體載具)": "色身\n（身体の乗り物）",
      "生死之流": "生死の流れ",
      "名色1": "名色1",
      "識1": "識1",
      "名色2": "名色2",
      "識2": "識2",
      "行（意志與推動力）": "行\n（意志と推進力）",
      "受想（感受與認知）": "受・想\n（感受と認知）",
      "色身（身體載具）": "色身\n（身体の乗り物）",
      "行": "行",
      "受想": "受・想",
      "色身": "色身",
      "名色": "名色",
      "識": "識",
      "無明": "無明",
      "老死": "老死",
      "生": "生",
      "有": "有",
      "取": "取",
      "愛": "愛",
      "受": "受",
      "觸": "触",
      "六入處": "六入処",
      "意志與推動力": "意志と推進力",
      "感受與認知": "感受と認知",
      "身體載具": "身体の乗り物"
    },
    "rubyLabels": {
      "第12支 · 老死": "第12支・<ruby>老死<rt>ろうし</rt></ruby>",
      "第11支 · 生": "第11支・<ruby>生<rt>しょう</rt></ruby>",
      "第10支 · 有": "第10支・<ruby>有<rt>う</rt></ruby>",
      "第9支 · 取": "第9支・<ruby>取<rt>しゅ</rt></ruby>",
      "第8支 · 愛": "第8支・<ruby>愛<rt>あい</rt></ruby>",
      "第7支 · 受": "第7支・<ruby>受<rt>じゅ</rt></ruby>",
      "第6支 · 觸": "第6支・<ruby>触<rt>そく</rt></ruby>",
      "第5支 · 六入處": "第5支・<ruby>六入処<rt>ろくにゅうしょ</rt></ruby>",
      "第4支 · 名色": "第4支・<ruby>名色<rt>みょうしき</rt></ruby>",
      "第3支 · 識": "第3支・<ruby>識<rt>しき</rt></ruby>",
      "第2支 · 行": "第2支・<ruby>行<rt>ぎょう</rt></ruby>",
      "第1支 · 無明": "第1支・<ruby>無明<rt>むみょう</rt></ruby>",
      "明": "<ruby>明<rt>みょう</rt></ruby>",
      "斷「無明」": "<ruby>無明<rt>むみょう</rt></ruby>を<ruby>断<rt>た</rt></ruby>つ",
      "無明觸": "<ruby>無明触<rt>むみょうそく</rt></ruby>",
      "明觸": "<ruby>明触<rt>みょうそく</rt></ruby>",
      "渴愛之毒": "<ruby>渇愛<rt>かつあい</rt></ruby>の<ruby>毒<rt>どく</rt></ruby>",
      "斷「愛」": "<ruby>愛<rt>あい</rt></ruby>を<ruby>断<rt>た</rt></ruby>つ",
      "生老病死": "<ruby>生老病死<rt>しょうろうびょうし</rt></ruby>",
      "酒": "<ruby>酒<rt>さけ</rt></ruby>",
      "行\n(意志與推動力)": "<ruby>行<rt>ぎょう</rt></ruby><br>（意志と推進力）",
      "受想\n(感受與認知)": "<ruby>受<rt>じゅ</rt></ruby>・<ruby>想<rt>そう</rt></ruby><br>（感受と認知）",
      "色身\n(身體載具)": "<ruby>色身<rt>しきしん</rt></ruby><br>（身体の乗り物）",
      "生死之流": "<ruby>生死<rt>しょうじ</rt></ruby>の流れ",
      "名色1": "<ruby>名色<rt>みょうしき</rt></ruby>1",
      "識1": "<ruby>識<rt>しき</rt></ruby>1",
      "名色2": "<ruby>名色<rt>みょうしき</rt></ruby>2",
      "識2": "<ruby>識<rt>しき</rt></ruby>2",
      "行（意志與推動力）": "<ruby>行<rt>ぎょう</rt></ruby><br>（意志と推進力）",
      "受想（感受與認知）": "<ruby>受<rt>じゅ</rt></ruby>・<ruby>想<rt>そう</rt></ruby><br>（感受と認知）",
      "色身（身體載具）": "<ruby>色身<rt>しきしん</rt></ruby><br>（身体の乗り物）",
      "行": "<ruby>行<rt>ぎょう</rt></ruby>",
      "受想": "<ruby>受<rt>じゅ</rt></ruby>・<ruby>想<rt>そう</rt></ruby>",
      "色身": "<ruby>色身<rt>しきしん</rt></ruby>",
      "名色": "<ruby>名色<rt>みょうしき</rt></ruby>",
      "識": "<ruby>識<rt>しき</rt></ruby>",
      "無明": "<ruby>無明<rt>むみょう</rt></ruby>",
      "老死": "<ruby>老死<rt>ろうし</rt></ruby>",
      "生": "<ruby>生<rt>しょう</rt></ruby>",
      "有": "<ruby>有<rt>う</rt></ruby>",
      "取": "<ruby>取<rt>しゅ</rt></ruby>",
      "愛": "<ruby>愛<rt>あい</rt></ruby>",
      "受": "<ruby>受<rt>じゅ</rt></ruby>",
      "觸": "<ruby>触<rt>そく</rt></ruby>",
      "六入處": "<ruby>六入処<rt>ろくにゅうしょ</rt></ruby>",
      "意志與推動力": "意志と推進力",
      "感受與認知": "感受と認知",
      "身體載具": "身体の乗り物"
    },
    "heartText": "観自在菩薩。行深般若波羅蜜多時。\n照見五蘊皆空。度一切苦厄。\n舎利子。色不異空。空不異色。色即是空。空即是色。受想行識。亦復如是。\n舎利子。是諸法空相。不生不滅。不垢不浄。不増不減。\n是故空中無色。無受想行識。無眼耳鼻舌身意。無色声香味触法。無眼界。乃至無意識界。無無明。亦無無明尽。乃至無老死。亦無老死尽。無苦集滅道。無智亦無得。以無所得故。\n菩提薩埵。依般若波羅蜜多故。心無罣礙。無罣礙故。無有恐怖。遠離顛倒夢想。究竟涅槃。\n三世諸仏。依般若波羅蜜多故。得阿耨多羅三藐三菩提。\n故知般若波羅蜜多。是大神咒。是大明咒。是無上咒。是無等等咒。能除一切苦。真実不虚。\n故説般若波羅蜜多咒。即説咒曰。掲諦掲諦。波羅掲諦。波羅僧掲諦。菩提薩婆訶。",
    "heartHighlight": "無無明。亦無無明尽。乃至無老死。亦無老死尽。",
    "ui": {
      "docTitle": "十二縁起｜SutraZen 絵本リーダー",
      "h1": "十二縁起 絵本リーダー",
      "backPortrait": "‹ 十二縁起ガイド",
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
      "summaryAria": "星空のまとめ",
      "heartAria": "般若心経の縦書き、右から左へ横スクロールして読めます",
      "overlayAria": "絵の中のことば",
      "navigationAria": "絵本のページ送り",
      "selectAria": "場面を選ぶ",
      "imageAlt": "{title}：原画に基づく絵本イラスト。",
      "heartTitle": "般若波羅蜜多心経"
    },
    "editorialNote": "この絵本は、主に『雑阿含経』の教えに基づいて制作しました。\n物語と絵、日常のことばを通して、仏法に親しんでいただくための作品です。\n絵本による説明は簡略なものであり、原典の深い意味をすべて伝えるものではありません。\nどうぞ原典を読み、ブッダの智慧と慈悲を、じっくり味わってください。\nこの絵本が、あなたが経蔵へ歩み入る出発点となることを願っています。\n\nパーリ平行経の引用：関西パーリ語実習会訳／SuttaCentral（CC BY-NC-ND 3.0）。\n『般若心経』・漢訳原典：東京大学 SAT 大正新脩大蔵経。\n日本語のパーリ平行経は漢訳の逐語訳ではなく、各伝承の表現や分類が異なる場合があります。",
    "sources": [
      {
        "uid": "sn12.2",
        "path": "html_text/jpn/pli/sutta/sn/sn12/sn12.2.html",
        "url": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn12/sn12.2.html",
        "commit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "7100849705db39ff8332a44f0cb48def4965110f4e7628f1e948622d8d5f2c4e",
        "bytes": 11154,
        "retrievedAtUTC": "2026-12-08T06:00:37.830373+00:00",
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "displayURL": "https://suttacentral.net/sn12.2/jpn/kansai",
        "quoteIds": [
          "old-death",
          "birth",
          "existence",
          "grasping",
          "craving",
          "feeling",
          "contact",
          "six-fields",
          "nameform",
          "consciousness",
          "choices",
          "ignorance"
        ],
        "quotePolicy": "Exact unchanged contiguous excerpts from official source paragraphs, with complete attribution. No translation or paraphrase of the licensed Japanese text."
      },
      {
        "uid": "sn22.47",
        "path": "html_text/jpn/pli/sutta/sn/sn22/sn22.47.html",
        "url": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn22/sn22.47.html",
        "commit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "ecb43985b81f02e77b6d839c55272b33a9c3a6707a3c283c134b72031f4695e5",
        "bytes": 6745,
        "retrievedAtUTC": "2026-12-08T06:00:37.882884+00:00",
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "displayURL": "https://suttacentral.net/sn22.47/jpn/kansai",
        "quoteIds": [
          "knowledge-contact"
        ],
        "quotePolicy": "Exact unchanged contiguous excerpts from official source paragraphs, with complete attribution. No translation or paraphrase of the licensed Japanese text."
      },
      {
        "uid": "sn12.65",
        "path": "html_text/jpn/pli/sutta/sn/sn12/sn12.65.html",
        "url": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn12/sn12.65.html",
        "commit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "704b0b443f1ece610535cfec4962aa065f3a2fab50184a3a8e998f498afa4473",
        "bytes": 15193,
        "retrievedAtUTC": "2026-12-08T06:00:37.828789+00:00",
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "displayURL": "https://suttacentral.net/sn12.65/jpn/kansai",
        "quoteIds": [
          "birth-ceases-old-death"
        ],
        "quotePolicy": "Exact unchanged contiguous excerpts from official source paragraphs, with complete attribution. No translation or paraphrase of the licensed Japanese text."
      },
      {
        "uid": "sn12.61",
        "path": "html_text/jpn/pli/sutta/sn/sn12/sn12.61.html",
        "url": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn12/sn12.61.html",
        "commit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "0d93dc9bc7aac9227ec786cb97222472a954338360cd2992009f1f88b9d1a5da",
        "bytes": 7838,
        "retrievedAtUTC": "2026-12-08T06:00:37.834175+00:00",
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "displayURL": "https://suttacentral.net/sn12.61/jpn/kansai",
        "quoteIds": [
          "monkey"
        ],
        "quotePolicy": "Exact unchanged contiguous excerpts from official source paragraphs, with complete attribution. No translation or paraphrase of the licensed Japanese text."
      },
      {
        "uid": "sn12.66",
        "path": "html_text/jpn/pli/sutta/sn/sn12/sn12.66.html",
        "url": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn12/sn12.66.html",
        "commit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "67fc240fece1fb7e78f52c914e24e9fd1545394a8c5004532273043b5fab29c9",
        "bytes": 24464,
        "retrievedAtUTC": "2026-12-08T06:00:37.987123+00:00",
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "displayURL": "https://suttacentral.net/sn12.66/jpn/kansai",
        "quoteIds": [
          "poison-craving",
          "poison-cessation"
        ],
        "quotePolicy": "Exact unchanged contiguous excerpts from official source paragraphs, with complete attribution. No translation or paraphrase of the licensed Japanese text."
      },
      {
        "uid": "sn12.51",
        "path": "html_text/jpn/pli/sutta/sn/sn12/sn12.51.html",
        "url": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn12/sn12.51.html",
        "commit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "9be5ec705809d4043dc0816099a18649344d615024c0c97d76449925bac3b610",
        "bytes": 17532,
        "retrievedAtUTC": "2026-12-08T06:00:38.049465+00:00",
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "displayURL": "https://suttacentral.net/sn12.51/jpn/kansai",
        "quoteIds": [
          "no-feeling-no-craving",
          "no-contact-no-feeling",
          "no-sixfields-no-contact",
          "no-nameform-no-sixfields",
          "no-consciousness-no-nameform",
          "no-choices-no-consciousness",
          "choices-consciousness",
          "ignorance-choices"
        ],
        "quotePolicy": "Exact unchanged contiguous excerpts from official source paragraphs, with complete attribution. No translation or paraphrase of the licensed Japanese text."
      },
      {
        "uid": "sn12.39",
        "path": "html_text/jpn/pli/sutta/sn/sn12/sn12.39.html",
        "url": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn12/sn12.39.html",
        "commit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "d3ded89bf53c33f9a5f7ed3a1b049759bce85d534268b9f4337b85fd2b2120e5",
        "bytes": 3518,
        "retrievedAtUTC": "2026-12-08T06:00:38.029561+00:00",
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "displayURL": "https://suttacentral.net/sn12.39/jpn/kansai",
        "quoteIds": [
          "thought-establishes",
          "no-thought-no-establishing"
        ],
        "quotePolicy": "Exact unchanged contiguous excerpts from official source paragraphs, with complete attribution. No translation or paraphrase of the licensed Japanese text."
      },
      {
        "uid": "sn36.3",
        "path": "html_text/jpn/pli/sutta/sn/sn36/sn36.3.html",
        "url": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn36/sn36.3.html",
        "commit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "b87044e43e870dc73a2a39688081644fa4ab8f35ba594c325d7be04f1e5fdad2",
        "bytes": 3661,
        "retrievedAtUTC": "2026-12-08T06:00:38.074707+00:00",
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "displayURL": "https://suttacentral.net/sn36.3/jpn/kansai",
        "quoteIds": [
          "feelings-tendencies"
        ],
        "quotePolicy": "Exact unchanged contiguous excerpts from official source paragraphs, with complete attribution. No translation or paraphrase of the licensed Japanese text."
      },
      {
        "uid": "sn12.10",
        "path": "html_text/jpn/pli/sutta/sn/sn12/sn12.10.html",
        "url": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn12/sn12.10.html",
        "commit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "e874f18b0b5d9fcaab43d4d7e29b1ad26d8992033ed4264b0da306318922db65",
        "bytes": 6993,
        "retrievedAtUTC": "2026-12-08T06:00:38.140353+00:00",
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "displayURL": "https://suttacentral.net/sn12.10/jpn/kansai",
        "quoteIds": [
          "intro"
        ],
        "quotePolicy": "Exact unchanged contiguous excerpts from official source paragraphs, with complete attribution. No translation or paraphrase of the licensed Japanese text."
      },
      {
        "uid": "sn12.53",
        "path": "html_text/jpn/pli/sutta/sn/sn12/sn12.53.html",
        "url": "https://raw.githubusercontent.com/suttacentral/sc-data/9c78121ef603b1fbfcb03edf350f7668557ac6eb/html_text/jpn/pli/sutta/sn/sn12/sn12.53.html",
        "commit": "9c78121ef603b1fbfcb03edf350f7668557ac6eb",
        "sha256": "519c80d06bca45fb12f9eb833a409e81d5468ca9ea5e871f16a9818661a6eed9",
        "bytes": 4460,
        "retrievedAtUTC": "2026-12-08T06:00:38.175847+00:00",
        "author": "関西パーリ語実習会 (Kansai Pāli Language Practice Group)",
        "copyright": "© 関西パーリ語実習会 (Kansai Pāli Language Practice Group), 2023",
        "license": "CC BY-NC-ND 3.0",
        "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/3.0/",
        "displayURL": "https://suttacentral.net/sn12.53/jpn/kansai",
        "quoteIds": [
          "existence-birth",
          "grasping-existence",
          "craving-grasping"
        ],
        "quotePolicy": "Exact unchanged contiguous excerpts from official source paragraphs, with complete attribution. No translation or paraphrase of the licensed Japanese text."
      },
      {
        "id": "approved-heart",
        "title": "般若波羅蜜多心経",
        "tradition": "漢字通行本",
        "provider": "東京大学 SAT 大正新脩大蔵経",
        "displayURL": "https://21dzk.l.u-tokyo.ac.jp/SAT/",
        "referenceFile": "six-senses/book/i18n.js",
        "referenceArtifact": "/workspace/artifacts/six-senses-multilingual/japanese/scenes-ja.json",
        "heartTextSHA256": "9a22dfaec035ba83e06f3ee7c01e729330bdc37d49b0f3626581a8ec7cadf965",
        "note": "Approved existing Heart Sutra Japanese common text, not Kansai/SuttaCentral translation."
      }
    ],
    "quotes": {
      "intro": {
        "id": "intro",
        "uid": "sn12.10",
        "paragraphIndex": 0,
        "body": "まさに、この世〔の人々〕は、苦難を惹起している。そして、生まれ、そして、老い、そして、死に、そして、死滅し、そして、再生する。そこで、また、さらに、この苦しみの、老と死の、出離を覚知しない。",
        "sourceLabel": "相応部12.10（ゴータマの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第285経対応）",
        "verse": "相応部12.10（ゴータマの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第285経対応）\nまさに、この世〔の人々〕は、苦難を惹起している。そして、生まれ、そして、老い、そして、死に、そして、死滅し、そして、再生する。そこで、また、さらに、この苦しみの、老と死の、出離を覚知しない。",
        "source": "https://suttacentral.net/sn12.10/jpn/kansai",
        "originalSANumber": 285,
        "relation": "parallel",
        "sha256": "af613dd073adb66b5ab7349857638dcbad12c201dc98652c730c6a5977c5dbab",
        "verbatim": true
      },
      "old-death": {
        "id": "old-death",
        "uid": "sn12.2",
        "paragraphIndex": 2,
        "body": "比丘たちよ、では、どのようなものが、老と死なのですか。すなわち、それぞれの有情たちの、それぞれの有情の部類における、老、老いること、〔歯が〕破断すること、白髪になること、皺が寄ること、寿命の退失、諸々の機能（根）の完熟は、これは、老と説かれます。すなわち、それぞれの有情たちの、それぞれの有情の部類からの、死滅、死滅すること、〔身体の〕破壊、消没すること、死魔〔との遭遇〕、死、命終、諸々の〔心身を構成する〕範疇（蘊）の破壊、死体の捨置は、これは、死と説かれます。かくのごとく、そして、この老は、さらに、この死は、比丘たちよ、これは、老と死と説かれます。",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）",
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n比丘たちよ、では、どのようなものが、老と死なのですか。すなわち、それぞれの有情たちの、それぞれの有情の部類における、老、老いること、〔歯が〕破断すること、白髪になること、皺が寄ること、寿命の退失、諸々の機能（根）の完熟は、これは、老と説かれます。すなわち、それぞれの有情たちの、それぞれの有情の部類からの、死滅、死滅すること、〔身体の〕破壊、消没すること、死魔〔との遭遇〕、死、命終、諸々の〔心身を構成する〕範疇（蘊）の破壊、死体の捨置は、これは、死と説かれます。かくのごとく、そして、この老は、さらに、この死は、比丘たちよ、これは、老と死と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "originalSANumber": 298,
        "relation": "parallel",
        "sha256": "80cba1671948c7c0d593778e7ac6409c60a0df19810d30314073a74d4df0cb69",
        "verbatim": true
      },
      "birth-ceases-old-death": {
        "id": "birth-ceases-old-death",
        "uid": "sn12.65",
        "paragraphIndex": 3,
        "body": "比丘たちよ、〔まさに〕その、わたしに、この〔思い〕が有りました。『いったい、まさに、何が存していないとき、老と死が有ることはないのか。何の止滅あることから、老と死の止滅があるのか』と。比丘たちよ、〔まさに〕その、わたしに、根源のままに意を為すことから、智慧による知悉が有りました。『まさに、生が存していないとき、老と死が有ることはない。生の止滅あることから、老と死の止滅がある』と。",
        "sourceLabel": "相応部12.65（城市の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第287経対応）",
        "verse": "相応部12.65（城市の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第287経対応）\n比丘たちよ、〔まさに〕その、わたしに、この〔思い〕が有りました。『いったい、まさに、何が存していないとき、老と死が有ることはないのか。何の止滅あることから、老と死の止滅があるのか』と。比丘たちよ、〔まさに〕その、わたしに、根源のままに意を為すことから、智慧による知悉が有りました。『まさに、生が存していないとき、老と死が有ることはない。生の止滅あることから、老と死の止滅がある』と。",
        "source": "https://suttacentral.net/sn12.65/jpn/kansai",
        "originalSANumber": 287,
        "relation": "parallel",
        "sha256": "3e294d229e2ae8d9ab4869b5f15700fe82c3c3f6408d69aae674d6a83bad218f",
        "verbatim": true
      },
      "birth": {
        "id": "birth",
        "uid": "sn12.2",
        "paragraphIndex": 3,
        "body": "比丘たちよ、では、どのようなものが、生なのですか。すなわち、それぞれの有情たちの、それぞれの有情の部類における、生、産出、入胎、発現、諸々の〔心身を構成する〕範疇の出現、諸々の〔認識の〕場所（処）の獲得は、比丘たちよ、これは、生と説かれます。",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）",
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n比丘たちよ、では、どのようなものが、生なのですか。すなわち、それぞれの有情たちの、それぞれの有情の部類における、生、産出、入胎、発現、諸々の〔心身を構成する〕範疇の出現、諸々の〔認識の〕場所（処）の獲得は、比丘たちよ、これは、生と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "originalSANumber": 298,
        "relation": "parallel",
        "sha256": "112a722836c2817cec5fa97ba15f86dd70d2f5cb64fba696e7f92fee6fe942d5",
        "verbatim": true
      },
      "existence-birth": {
        "id": "existence-birth",
        "uid": "sn12.53",
        "paragraphIndex": 0,
        "body": "生存という縁あることから、生があります。",
        "sourceLabel": "相応部12.53（束縛の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第285経対応）",
        "verse": "相応部12.53（束縛の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第285経対応）\n生存という縁あることから、生があります。",
        "source": "https://suttacentral.net/sn12.53/jpn/kansai",
        "originalSANumber": 285,
        "relation": "parallel",
        "sha256": "2b76be02a23f165ba8c0f9bab3c4af73d25447d1bafc2c016372611cc50f3a9c",
        "verbatim": true
      },
      "existence": {
        "id": "existence",
        "uid": "sn12.2",
        "paragraphIndex": 4,
        "body": "比丘たちよ、では、どのようなものが、生存なのですか。比丘たちよ、これらの三つの生存があります。欲望の生存（欲有）であり、形態の生存（色有）であり、形態なき生存（無色有）です。比丘たちよ、これは、生存と説かれます。",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）",
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n比丘たちよ、では、どのようなものが、生存なのですか。比丘たちよ、これらの三つの生存があります。欲望の生存（欲有）であり、形態の生存（色有）であり、形態なき生存（無色有）です。比丘たちよ、これは、生存と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "originalSANumber": 298,
        "relation": "parallel",
        "sha256": "a463cedadd2550800e2f4fca385149a3a8acbf5e9de3ea5fc65f6019b63b5e20",
        "verbatim": true
      },
      "grasping-existence": {
        "id": "grasping-existence",
        "uid": "sn12.53",
        "paragraphIndex": 0,
        "body": "執取という縁あることから、生存があります。",
        "sourceLabel": "相応部12.53（束縛の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第285経対応）",
        "verse": "相応部12.53（束縛の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第285経対応）\n執取という縁あることから、生存があります。",
        "source": "https://suttacentral.net/sn12.53/jpn/kansai",
        "originalSANumber": 285,
        "relation": "parallel",
        "sha256": "4b564c56ebe7055c090da56c73fc9ff564bb9c074140f39447b43bb19077eb82",
        "verbatim": true
      },
      "grasping": {
        "id": "grasping",
        "uid": "sn12.2",
        "paragraphIndex": 5,
        "body": "比丘たちよ、では、どのようなものが、執取なのですか。比丘たちよ、これらの四つの執取があります。欲望〔の対象〕への執取であり、見解への執取であり、戒と掟への執取であり、自己の論への執取です。比丘たちよ、これは、執取と説かれます。",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）",
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n比丘たちよ、では、どのようなものが、執取なのですか。比丘たちよ、これらの四つの執取があります。欲望〔の対象〕への執取であり、見解への執取であり、戒と掟への執取であり、自己の論への執取です。比丘たちよ、これは、執取と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "originalSANumber": 298,
        "relation": "parallel",
        "sha256": "0494c951f9e530d6e6d7602d2c931083288f3f94b94e2b4ae140357011ab32dc",
        "verbatim": true
      },
      "craving-grasping": {
        "id": "craving-grasping",
        "uid": "sn12.53",
        "paragraphIndex": 0,
        "body": "諸々の束縛されるべき法（性質）において、悦楽を随観する者として〔世に〕住んでいると、渇愛〔の思い〕が増大します。渇愛という縁あることから、執取があります。",
        "sourceLabel": "相応部12.53（束縛の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第285経対応）",
        "verse": "相応部12.53（束縛の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第285経対応）\n諸々の束縛されるべき法（性質）において、悦楽を随観する者として〔世に〕住んでいると、渇愛〔の思い〕が増大します。渇愛という縁あることから、執取があります。",
        "source": "https://suttacentral.net/sn12.53/jpn/kansai",
        "originalSANumber": 285,
        "relation": "parallel",
        "sha256": "6f9f98e19995e7fad739f58ceba64f13a706fdcdbaaa4e20201b930aa524d29e",
        "verbatim": true
      },
      "craving": {
        "id": "craving",
        "uid": "sn12.2",
        "paragraphIndex": 6,
        "body": "比丘たちよ、では、どのようなものが、渇愛なのですか。比丘たちよ、これらの六つの渇愛の体系があります。形態（色）の渇愛であり、音声（声）の渇愛であり、臭気（香）の渇愛であり、味感（味）の渇愛であり、感触（触・所触）の渇愛であり、法（法：意の対象）の渇愛です。比丘たちよ、これは、渇愛と説かれます。",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n対応するパーリ経文では渇愛を六つに分類します。",
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n対応するパーリ経文では渇愛を六つに分類します。\n比丘たちよ、では、どのようなものが、渇愛なのですか。比丘たちよ、これらの六つの渇愛の体系があります。形態（色）の渇愛であり、音声（声）の渇愛であり、臭気（香）の渇愛であり、味感（味）の渇愛であり、感触（触・所触）の渇愛であり、法（法：意の対象）の渇愛です。比丘たちよ、これは、渇愛と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "originalSANumber": 298,
        "relation": "parallel",
        "sha256": "4ea18fd87175d0b6b6ba4e4d48df9f420a073b46e6f46abf9e43e5837b676c45",
        "verbatim": true
      },
      "no-feeling-no-craving": {
        "id": "no-feeling-no-craving",
        "uid": "sn12.51",
        "paragraphIndex": 12,
        "body": "「また、あるいは、全てにわたり、感受が存していないとき、感受の止滅あることから、さて、いったい、まさに、渇愛は覚知されるでしょうか」と。「尊き方よ、まさに、このことは、さにあらず」〔と〕。",
        "sourceLabel": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）",
        "verse": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）\n「また、あるいは、全てにわたり、感受が存していないとき、感受の止滅あることから、さて、いったい、まさに、渇愛は覚知されるでしょうか」と。「尊き方よ、まさに、このことは、さにあらず」〔と〕。",
        "source": "https://suttacentral.net/sn12.51/jpn/kansai",
        "originalSANumber": 292,
        "relation": "parallel",
        "sha256": "af2adb69a56fe4dd58634714513d8a8a6eae4ca80d0e8ea502f51ccebdb16a22",
        "verbatim": true
      },
      "feeling": {
        "id": "feeling",
        "uid": "sn12.2",
        "paragraphIndex": 7,
        "body": "比丘たちよ、では、どのようなものが、感受なのですか。比丘たちよ、これらの六つの感受の体系があります。眼の接触から生じる感受であり、耳の接触から生じる感受であり、鼻の接触から生じる感受であり、舌の接触から生じる感受であり、身の接触から生じる感受であり、意の接触から生じる感受です。比丘たちよ、これは、感受と説かれます。",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n対応するパーリ経文では、接触から生じる六つの感受を挙げます。",
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n対応するパーリ経文では、接触から生じる六つの感受を挙げます。\n比丘たちよ、では、どのようなものが、感受なのですか。比丘たちよ、これらの六つの感受の体系があります。眼の接触から生じる感受であり、耳の接触から生じる感受であり、鼻の接触から生じる感受であり、舌の接触から生じる感受であり、身の接触から生じる感受であり、意の接触から生じる感受です。比丘たちよ、これは、感受と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "originalSANumber": 298,
        "relation": "parallel",
        "sha256": "27517bfed20484a6863d0df6c2c9346eb8ce28304070e8fbf1ba3dc980471fde",
        "verbatim": true
      },
      "no-contact-no-feeling": {
        "id": "no-contact-no-feeling",
        "uid": "sn12.51",
        "paragraphIndex": 12,
        "body": "「また、あるいは、全てにわたり、接触が存していないとき、接触の止滅あることから、さて、いったい、まさに、感受は覚知されるでしょうか」と。「尊き方よ、まさに、このことは、さにあらず」〔と〕。",
        "sourceLabel": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）",
        "verse": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）\n「また、あるいは、全てにわたり、接触が存していないとき、接触の止滅あることから、さて、いったい、まさに、感受は覚知されるでしょうか」と。「尊き方よ、まさに、このことは、さにあらず」〔と〕。",
        "source": "https://suttacentral.net/sn12.51/jpn/kansai",
        "originalSANumber": 292,
        "relation": "parallel",
        "sha256": "24889fa801f9049d42e256c993b9f9623dacaff9cd308bfd55cd35b9fdecbda3",
        "verbatim": true
      },
      "contact": {
        "id": "contact",
        "uid": "sn12.2",
        "paragraphIndex": 8,
        "body": "比丘たちよ、では、どのようなものが、接触なのですか。比丘たちよ、これらの六つの接触の体系があります。眼の接触であり、耳の接触であり、鼻の接触であり、舌の接触であり、身の接触であり、意の接触です。比丘たちよ、これは、接触と説かれます。",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）",
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n比丘たちよ、では、どのようなものが、接触なのですか。比丘たちよ、これらの六つの接触の体系があります。眼の接触であり、耳の接触であり、鼻の接触であり、舌の接触であり、身の接触であり、意の接触です。比丘たちよ、これは、接触と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "originalSANumber": 298,
        "relation": "parallel",
        "sha256": "122b696e71bf90774ae1a067052db8d66ae3be30a147a4c90b9373d887ad55ca",
        "verbatim": true
      },
      "no-sixfields-no-contact": {
        "id": "no-sixfields-no-contact",
        "uid": "sn12.51",
        "paragraphIndex": 12,
        "body": "「また、あるいは、全てにわたり、六つの〔認識の〕場所が存していないとき、六つの〔認識の〕場所の止滅あることから、さて、いったい、まさに、接触は覚知されるでしょうか」と。「尊き方よ、まさに、このことは、さにあらず」〔と〕。",
        "sourceLabel": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）",
        "verse": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）\n「また、あるいは、全てにわたり、六つの〔認識の〕場所が存していないとき、六つの〔認識の〕場所の止滅あることから、さて、いったい、まさに、接触は覚知されるでしょうか」と。「尊き方よ、まさに、このことは、さにあらず」〔と〕。",
        "source": "https://suttacentral.net/sn12.51/jpn/kansai",
        "originalSANumber": 292,
        "relation": "parallel",
        "sha256": "156f1cb00c62757c6a99dc34ae803c4216e4b9118fdc014f0340c4711f370c31",
        "verbatim": true
      },
      "six-fields": {
        "id": "six-fields",
        "uid": "sn12.2",
        "paragraphIndex": 9,
        "body": "比丘たちよ、では、どのようなものが、六つの〔認識の〕場所なのですか。眼の〔認識の〕場所であり、耳の〔認識の〕場所であり、鼻の〔認識の〕場所であり、舌の〔認識の〕場所であり、身の〔認識の〕場所であり、意の〔認識の〕場所です。比丘たちよ、これは、六つの〔認識の〕場所と説かれます。",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）",
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n比丘たちよ、では、どのようなものが、六つの〔認識の〕場所なのですか。眼の〔認識の〕場所であり、耳の〔認識の〕場所であり、鼻の〔認識の〕場所であり、舌の〔認識の〕場所であり、身の〔認識の〕場所であり、意の〔認識の〕場所です。比丘たちよ、これは、六つの〔認識の〕場所と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "originalSANumber": 298,
        "relation": "parallel",
        "sha256": "f33954e321dcbb23fd071c37cf214eb4a5bbcd428b85f5c931bafa314151de60",
        "verbatim": true
      },
      "no-nameform-no-sixfields": {
        "id": "no-nameform-no-sixfields",
        "uid": "sn12.51",
        "paragraphIndex": 12,
        "body": "「また、あるいは、全てにわたり、名前と形態が存していないとき、名前と形態の止滅あることから、さて、いったい、まさに、六つの〔認識の〕場所は覚知されるでしょうか」と。「尊き方よ、まさに、このことは、さにあらず」〔と〕。",
        "sourceLabel": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）",
        "verse": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）\n「また、あるいは、全てにわたり、名前と形態が存していないとき、名前と形態の止滅あることから、さて、いったい、まさに、六つの〔認識の〕場所は覚知されるでしょうか」と。「尊き方よ、まさに、このことは、さにあらず」〔と〕。",
        "source": "https://suttacentral.net/sn12.51/jpn/kansai",
        "originalSANumber": 292,
        "relation": "parallel",
        "sha256": "6f3f85792edafef5d1f2d63ce79ecc5367e6d1d0cf816e9e7a45e385d3909a05",
        "verbatim": true
      },
      "nameform": {
        "id": "nameform",
        "uid": "sn12.2",
        "paragraphIndex": 10,
        "body": "比丘たちよ、では、どのようなものが、名前と形態なのですか。感受（受）、表象（想）、思欲（思）、接触（触）、意を為すこと（作意）は、これは、名前と説かれます。そして、四つの大いなる元素（四大種：地・水・火・風）は、さらに、四つの大いなる元素に執取して〔形成された〕形態（四大所造色）は、これは、形態と説かれます。かくのごとく、そして、この名前は、さらに、この形態は、比丘たちよ、これは、名前と形態と説かれます。",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n名の内訳は漢訳とパーリ経文で異なります。",
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n名の内訳は漢訳とパーリ経文で異なります。\n比丘たちよ、では、どのようなものが、名前と形態なのですか。感受（受）、表象（想）、思欲（思）、接触（触）、意を為すこと（作意）は、これは、名前と説かれます。そして、四つの大いなる元素（四大種：地・水・火・風）は、さらに、四つの大いなる元素に執取して〔形成された〕形態（四大所造色）は、これは、形態と説かれます。かくのごとく、そして、この名前は、さらに、この形態は、比丘たちよ、これは、名前と形態と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "originalSANumber": 298,
        "relation": "parallel",
        "sha256": "c5d63e3314b406a864e1780b788d5d118d432c982760d7dd0b884a92b8897271",
        "verbatim": true
      },
      "no-consciousness-no-nameform": {
        "id": "no-consciousness-no-nameform",
        "uid": "sn12.51",
        "paragraphIndex": 12,
        "body": "「また、あるいは、全てにわたり、識知〔作用〕が存していないとき、識知〔作用〕の止滅あることから、さて、いったい、まさに、名前と形態は覚知されるでしょうか」と。「尊き方よ、まさに、このことは、さにあらず」〔と〕。",
        "sourceLabel": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）",
        "verse": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）\n「また、あるいは、全てにわたり、識知〔作用〕が存していないとき、識知〔作用〕の止滅あることから、さて、いったい、まさに、名前と形態は覚知されるでしょうか」と。「尊き方よ、まさに、このことは、さにあらず」〔と〕。",
        "source": "https://suttacentral.net/sn12.51/jpn/kansai",
        "originalSANumber": 292,
        "relation": "parallel",
        "sha256": "3d61d82bf635cb23f74c7502f5f44afb13e1e5bb1737d1f3c0af76342bf69870",
        "verbatim": true
      },
      "consciousness": {
        "id": "consciousness",
        "uid": "sn12.2",
        "paragraphIndex": 11,
        "body": "比丘たちよ、では、どのようなものが、識知〔作用〕なのですか。比丘たちよ、これらの六つの識知〔作用〕の体系があります。眼の識知〔作用〕（眼識）であり、耳の識知〔作用〕（耳識）であり、鼻の識知〔作用〕（鼻識）であり、舌の識知〔作用〕（舌識）であり、身の識知〔作用〕（身識）であり、意の識知〔作用〕（意識）です。比丘たちよ、これは、識知〔作用〕と説かれます。",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）",
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n比丘たちよ、では、どのようなものが、識知〔作用〕なのですか。比丘たちよ、これらの六つの識知〔作用〕の体系があります。眼の識知〔作用〕（眼識）であり、耳の識知〔作用〕（耳識）であり、鼻の識知〔作用〕（鼻識）であり、舌の識知〔作用〕（舌識）であり、身の識知〔作用〕（身識）であり、意の識知〔作用〕（意識）です。比丘たちよ、これは、識知〔作用〕と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "originalSANumber": 298,
        "relation": "parallel",
        "sha256": "2b52bbc9663cd29504cbd94a494b3d71ec6b349e9dd74a0e0c4f0503b6a92cba",
        "verbatim": true
      },
      "monkey": {
        "id": "monkey",
        "uid": "sn12.61",
        "paragraphIndex": 3,
        "body": "比丘たちよ、しかしながら、すなわち、まさに、この、『心』ともまた〔説かれ〕、『意』ともまた〔説かれ〕、『識知〔作用〕』ともまた説かれるものがあり、それは、そして、夜には、さらに、昼には、まさしく、他なるものとして生起し、他なるものとして止滅します。比丘たちよ、それは、たとえば、また、猿が、林のなかや森のなかを歩みつつ、枝を掴み、それを解き放っては、他のものを掴み、それを解き放っては、他のものを掴むように、比丘たちよ、まさしく、このように、まさに、すなわち、まさに、この、『心』ともまた〔説かれ〕、『意』ともまた〔説かれ〕、『識知〔作用〕』ともまた説かれるものがあり、それは、そして、夜には、さらに、昼には、まさしく、他なるものとして生起し、他なるものとして止滅します。",
        "sourceLabel": "相応部12.61（無聞の者の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第289経対応）",
        "verse": "相応部12.61（無聞の者の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第289経対応）\n比丘たちよ、しかしながら、すなわち、まさに、この、『心』ともまた〔説かれ〕、『意』ともまた〔説かれ〕、『識知〔作用〕』ともまた説かれるものがあり、それは、そして、夜には、さらに、昼には、まさしく、他なるものとして生起し、他なるものとして止滅します。比丘たちよ、それは、たとえば、また、猿が、林のなかや森のなかを歩みつつ、枝を掴み、それを解き放っては、他のものを掴み、それを解き放っては、他のものを掴むように、比丘たちよ、まさしく、このように、まさに、すなわち、まさに、この、『心』ともまた〔説かれ〕、『意』ともまた〔説かれ〕、『識知〔作用〕』ともまた説かれるものがあり、それは、そして、夜には、さらに、昼には、まさしく、他なるものとして生起し、他なるものとして止滅します。",
        "source": "https://suttacentral.net/sn12.61/jpn/kansai",
        "originalSANumber": 289,
        "relation": "parallel",
        "sha256": "26cc95471651540e2f90d7dcf9900824fef79c43b542998cacd58d3dd44f4888",
        "verbatim": true
      },
      "no-choices-no-consciousness": {
        "id": "no-choices-no-consciousness",
        "uid": "sn12.51",
        "paragraphIndex": 12,
        "body": "「また、あるいは、全てにわたり、諸々の形成〔作用〕が存していないとき、諸々の形成〔作用〕の止滅あることから、さて、いったい、まさに、識知〔作用〕は覚知されるでしょうか」と。「尊き方よ、まさに、このことは、さにあらず」〔と〕。",
        "sourceLabel": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）",
        "verse": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）\n「また、あるいは、全てにわたり、諸々の形成〔作用〕が存していないとき、諸々の形成〔作用〕の止滅あることから、さて、いったい、まさに、識知〔作用〕は覚知されるでしょうか」と。「尊き方よ、まさに、このことは、さにあらず」〔と〕。",
        "source": "https://suttacentral.net/sn12.51/jpn/kansai",
        "originalSANumber": 292,
        "relation": "parallel",
        "sha256": "9bede65dbc6554af27cd7b41affb16da121c60e108fed431c4adf28131d10139",
        "verbatim": true
      },
      "choices": {
        "id": "choices",
        "uid": "sn12.2",
        "paragraphIndex": 12,
        "body": "比丘たちよ、では、どのようなものが、諸々の形成〔作用〕なのですか。比丘たちよ、これらの三つの形成〔作用〕があります。身体の形成〔作用〕（身行）であり、言葉の形成〔作用〕（口行）であり、心の形成〔作用〕（心行）です。比丘たちよ、これらは、諸々の形成〔作用〕と説かれます。",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）",
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n比丘たちよ、では、どのようなものが、諸々の形成〔作用〕なのですか。比丘たちよ、これらの三つの形成〔作用〕があります。身体の形成〔作用〕（身行）であり、言葉の形成〔作用〕（口行）であり、心の形成〔作用〕（心行）です。比丘たちよ、これらは、諸々の形成〔作用〕と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "originalSANumber": 298,
        "relation": "parallel",
        "sha256": "21e6ad460ab5339f40b445230d0db668632c2a23d435e9d627d2629bf2a8123d",
        "verbatim": true
      },
      "choices-consciousness": {
        "id": "choices-consciousness",
        "uid": "sn12.51",
        "paragraphIndex": 8,
        "body": "比丘たちよ、すなわち、無明を具した人士たる人が、もし、功徳ある形成〔作用〕（善果を形成する働き）を行作するなら、識知〔作用〕は、功徳に近しく赴くものと成り、もし、功徳なき形成〔作用〕（悪果を形成する働き）を行作するなら、識知〔作用〕は、功徳に近しく赴かないものと成り、もし、不動の形成〔作用〕（無色界の禅定を形成する働き）を行作するなら、識知〔作用〕は、不動に近しく赴くものと成ります。",
        "sourceLabel": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）",
        "verse": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）\n比丘たちよ、すなわち、無明を具した人士たる人が、もし、功徳ある形成〔作用〕（善果を形成する働き）を行作するなら、識知〔作用〕は、功徳に近しく赴くものと成り、もし、功徳なき形成〔作用〕（悪果を形成する働き）を行作するなら、識知〔作用〕は、功徳に近しく赴かないものと成り、もし、不動の形成〔作用〕（無色界の禅定を形成する働き）を行作するなら、識知〔作用〕は、不動に近しく赴くものと成ります。",
        "source": "https://suttacentral.net/sn12.51/jpn/kansai",
        "originalSANumber": 292,
        "relation": "parallel",
        "sha256": "05a117ea2ff408f61b735d055a2c67bb487c70132331263c21b6542f94294548",
        "verbatim": true
      },
      "ignorance-choices": {
        "id": "ignorance-choices",
        "uid": "sn12.51",
        "paragraphIndex": 6,
        "body": "諸々の形成〔作用〕は、まさに、無明を因縁とし、無明を集起とし、無明を出生とし、無明を起源とする。無明が存しているとき、諸々の形成〔作用〕が有る。",
        "sourceLabel": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）",
        "verse": "相応部12.51（遍き考察の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第292経対応）\n諸々の形成〔作用〕は、まさに、無明を因縁とし、無明を集起とし、無明を出生とし、無明を起源とする。無明が存しているとき、諸々の形成〔作用〕が有る。",
        "source": "https://suttacentral.net/sn12.51/jpn/kansai",
        "originalSANumber": 292,
        "relation": "parallel",
        "sha256": "462d23e28e867f484e766d396f1e6704daea239c336d090c79cb6e23cc1c1b21",
        "verbatim": true
      },
      "ignorance": {
        "id": "ignorance",
        "uid": "sn12.2",
        "paragraphIndex": 13,
        "body": "比丘たちよ、では、どのようなものが、無明なのですか。比丘たちよ、すなわち、まさに、苦しみについての無知、苦しみの集起についての無知、苦しみの止滅についての無知、苦しみの止滅に至る〔実践の〕道についての無知は、比丘たちよ、これは、無明と説かれます。",
        "sourceLabel": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）",
        "verse": "相応部12.2（区分の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第298経対応）\n比丘たちよ、では、どのようなものが、無明なのですか。比丘たちよ、すなわち、まさに、苦しみについての無知、苦しみの集起についての無知、苦しみの止滅についての無知、苦しみの止滅に至る〔実践の〕道についての無知は、比丘たちよ、これは、無明と説かれます。",
        "source": "https://suttacentral.net/sn12.2/jpn/kansai",
        "originalSANumber": 298,
        "relation": "parallel",
        "sha256": "b1509292dddb91363517e35cd525672e7759752454527998762362e03df26c85",
        "verbatim": true
      },
      "thought-establishes": {
        "id": "thought-establishes",
        "uid": "sn12.39",
        "paragraphIndex": 0,
        "body": "比丘たちよ、そして、すなわち、思欲し、かつまた、すなわち、妄想し、さらに、すなわち、悪習となるなら、これは、識知〔作用〕の止住のための対象と成ります。対象が存しているとき、識知〔作用〕の確立が有ります。その識知〔作用〕が確立し成長したものとなるとき、名前と形態の顕現が有ります。名前と形態という縁あることから、六つの〔認識の〕場所があり、六つの〔認識の〕場所という縁あることから、接触があり、接触という縁あることから、感受があります。……略……渇愛があります。……執取があります。……生存があります。……生があります。……老と死が〔発生し〕、諸々の憂いと嘆きと苦痛と失意と葛藤が発生します。このように、この全部の苦しみの範疇の集起が有ります。",
        "sourceLabel": "相応部12.39（第二の思欲の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第360経対応）",
        "verse": "相応部12.39（第二の思欲の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第360経対応）\n比丘たちよ、そして、すなわち、思欲し、かつまた、すなわち、妄想し、さらに、すなわち、悪習となるなら、これは、識知〔作用〕の止住のための対象と成ります。対象が存しているとき、識知〔作用〕の確立が有ります。その識知〔作用〕が確立し成長したものとなるとき、名前と形態の顕現が有ります。名前と形態という縁あることから、六つの〔認識の〕場所があり、六つの〔認識の〕場所という縁あることから、接触があり、接触という縁あることから、感受があります。……略……渇愛があります。……執取があります。……生存があります。……生があります。……老と死が〔発生し〕、諸々の憂いと嘆きと苦痛と失意と葛藤が発生します。このように、この全部の苦しみの範疇の集起が有ります。",
        "source": "https://suttacentral.net/sn12.39/jpn/kansai",
        "originalSANumber": 360,
        "relation": "parallel",
        "sha256": "308667ad9cf3529adf79071a39d886fedc913514a343fe18d8eac0ef75304f35",
        "verbatim": true
      },
      "no-thought-no-establishing": {
        "id": "no-thought-no-establishing",
        "uid": "sn12.39",
        "paragraphIndex": 2,
        "body": "比丘たちよ、しかしながら、すなわち、まさに、まさしく、そして、思欲せず、かつまた、妄想せず、さらに、悪習とならないなら、これは、識知〔作用〕の止住のための対象と成りません。対象が存していないとき、識知〔作用〕の確立は有りません。その識知〔作用〕が、確立せず、成長しなかったとき、名前と形態の顕現は有りません。名前と形態の止滅あることから、六つの〔認識の〕場所の止滅があります。……略……。このように、この全部の苦しみの範疇の止滅が有ります",
        "sourceLabel": "相応部12.39（第二の思欲の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第360経対応）",
        "verse": "相応部12.39（第二の思欲の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第360経対応）\n比丘たちよ、しかしながら、すなわち、まさに、まさしく、そして、思欲せず、かつまた、妄想せず、さらに、悪習とならないなら、これは、識知〔作用〕の止住のための対象と成りません。対象が存していないとき、識知〔作用〕の確立は有りません。その識知〔作用〕が、確立せず、成長しなかったとき、名前と形態の顕現は有りません。名前と形態の止滅あることから、六つの〔認識の〕場所の止滅があります。……略……。このように、この全部の苦しみの範疇の止滅が有ります",
        "source": "https://suttacentral.net/sn12.39/jpn/kansai",
        "originalSANumber": 360,
        "relation": "parallel",
        "sha256": "aceb99c173ea542bca49a8cf5110cce4ac54bbb196c6e7abc1c5cc95f105f003",
        "verbatim": true
      },
      "feelings-tendencies": {
        "id": "feelings-tendencies",
        "uid": "sn36.3",
        "paragraphIndex": 0,
        "body": "「比丘たちよ、三つのものがあります。これらの感受です。どのようなものが、三つのものなのですか。安楽の感受であり、苦痛の感受であり、苦でもなく楽でもない感受です。比丘たちよ、安楽の感受による貪り〔の思い〕の悪習（随眠：潜在煩悩）は、捨棄されるべきであり、苦痛の感受による敵対〔の思い〕の悪習は、捨棄されるべきであり、苦でもなく楽でもない感受による無明の悪習は、捨棄されるべきです。",
        "sourceLabel": "相応部36.3（捨棄の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第468経対応）",
        "verse": "相応部36.3（捨棄の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第468経対応）\n「比丘たちよ、三つのものがあります。これらの感受です。どのようなものが、三つのものなのですか。安楽の感受であり、苦痛の感受であり、苦でもなく楽でもない感受です。比丘たちよ、安楽の感受による貪り〔の思い〕の悪習（随眠：潜在煩悩）は、捨棄されるべきであり、苦痛の感受による敵対〔の思い〕の悪習は、捨棄されるべきであり、苦でもなく楽でもない感受による無明の悪習は、捨棄されるべきです。",
        "source": "https://suttacentral.net/sn36.3/jpn/kansai",
        "originalSANumber": 468,
        "relation": "parallel",
        "sha256": "706d61127e72aa6953cdd2bdaafda1b6f374aaa3a81d1c1017b30453813eed2f",
        "verbatim": true
      },
      "knowledge-contact": {
        "id": "knowledge-contact",
        "uid": "sn22.47",
        "paragraphIndex": 2,
        "body": "比丘たちよ、まさに、まさしく、そこにおいて、五つの〔感官の〕機能は、まさしく、止住します。そこで、ここにおいて、有聞の聖なる弟子には、無明が捨棄され、明知が生起します。",
        "sourceLabel": "相応部22.47（等しき随観の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第45経対応）",
        "verse": "相応部22.47（等しき随観の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第45経対応）\n比丘たちよ、まさに、まさしく、そこにおいて、五つの〔感官の〕機能は、まさしく、止住します。そこで、ここにおいて、有聞の聖なる弟子には、無明が捨棄され、明知が生起します。",
        "source": "https://suttacentral.net/sn22.47/jpn/kansai",
        "originalSANumber": 45,
        "relation": "parallel",
        "sha256": "64a33d54c85154280ab443db9157051b289630c5daaab90ae64c51af13a8964f",
        "verbatim": true
      },
      "poison-craving": {
        "id": "poison-craving",
        "uid": "sn12.66",
        "paragraphIndex": 7,
        "body": "比丘たちよ、まさに、また、彼らが誰であれ、今現在、あるいは、沙門たちが、あるいは、婆羅門たちが、それが、世において、愛しい形態であり、快なる形態であるとして、それを、常住〔の観点〕から見るなら、安楽〔の観点〕から見るなら、自己〔の観点〕から見るなら、無病〔の観点〕から見るなら、平安〔の観点〕から見るなら、彼らは、渇愛〔の思い〕を増大させます。彼らが、渇愛〔の思い〕を増大させるなら、彼らは、〔生存の〕依り所を増大させます。彼らが、〔生存の〕依り所を増大させるなら、彼らは、苦しみを増大させます。彼らが、苦しみを増大させるなら、彼らは、生から、老から、死から、諸々の憂いから、諸々の嘆きから、諸々の苦痛から、諸々の失意から、諸々の葛藤から、完全に解き放たれません。『〔彼らは〕苦しみから完全に解き放たれない』と、〔わたしは〕説きます。",
        "sourceLabel": "相応部12.66（触知の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第291経対応）",
        "verse": "相応部12.66（触知の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第291経対応）\n比丘たちよ、まさに、また、彼らが誰であれ、今現在、あるいは、沙門たちが、あるいは、婆羅門たちが、それが、世において、愛しい形態であり、快なる形態であるとして、それを、常住〔の観点〕から見るなら、安楽〔の観点〕から見るなら、自己〔の観点〕から見るなら、無病〔の観点〕から見るなら、平安〔の観点〕から見るなら、彼らは、渇愛〔の思い〕を増大させます。彼らが、渇愛〔の思い〕を増大させるなら、彼らは、〔生存の〕依り所を増大させます。彼らが、〔生存の〕依り所を増大させるなら、彼らは、苦しみを増大させます。彼らが、苦しみを増大させるなら、彼らは、生から、老から、死から、諸々の憂いから、諸々の嘆きから、諸々の苦痛から、諸々の失意から、諸々の葛藤から、完全に解き放たれません。『〔彼らは〕苦しみから完全に解き放たれない』と、〔わたしは〕説きます。",
        "source": "https://suttacentral.net/sn12.66/jpn/kansai",
        "originalSANumber": 291,
        "relation": "parallel",
        "sha256": "80dd2f082203c5e865ef3f1804bccf27460e75563be4e475ae04b1651ba1101a",
        "verbatim": true
      },
      "poison-cessation": {
        "id": "poison-cessation",
        "uid": "sn12.66",
        "paragraphIndex": 11,
        "body": "比丘たちよ、まさに、また、彼らが誰であれ、今現在、あるいは、沙門たちが、あるいは、婆羅門たちが、それが、世において、愛しい形態であり、快なる形態であるとして、それを、無常〔の観点〕から見るなら、苦痛〔の観点〕から見るなら、無我〔の観点〕から見るなら、病〔の観点〕から見るなら、恐怖〔の観点〕から見るなら、彼らは、渇愛〔の思い〕を捨棄します。彼らが、渇愛〔の思い〕を捨棄するなら、彼らは、〔生存の〕依り所を捨棄します。彼らが、〔生存の〕依り所を捨棄するなら、彼らは、苦しみを捨棄します。彼らが、苦しみを捨棄するなら、彼らは、生から、老から、死から、諸々の憂いから、諸々の嘆きから、諸々の苦痛から、諸々の失意から、諸々の葛藤から、完全に解き放たれます。『〔彼らは〕苦しみから完全に解き放たれる』と、〔わたしは〕説きます。",
        "sourceLabel": "相応部12.66（触知の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第291経対応）",
        "verse": "相応部12.66（触知の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第291経対応）\n比丘たちよ、まさに、また、彼らが誰であれ、今現在、あるいは、沙門たちが、あるいは、婆羅門たちが、それが、世において、愛しい形態であり、快なる形態であるとして、それを、無常〔の観点〕から見るなら、苦痛〔の観点〕から見るなら、無我〔の観点〕から見るなら、病〔の観点〕から見るなら、恐怖〔の観点〕から見るなら、彼らは、渇愛〔の思い〕を捨棄します。彼らが、渇愛〔の思い〕を捨棄するなら、彼らは、〔生存の〕依り所を捨棄します。彼らが、〔生存の〕依り所を捨棄するなら、彼らは、苦しみを捨棄します。彼らが、苦しみを捨棄するなら、彼らは、生から、老から、死から、諸々の憂いから、諸々の嘆きから、諸々の苦痛から、諸々の失意から、諸々の葛藤から、完全に解き放たれます。『〔彼らは〕苦しみから完全に解き放たれる』と、〔わたしは〕説きます。",
        "source": "https://suttacentral.net/sn12.66/jpn/kansai",
        "originalSANumber": 291,
        "relation": "parallel",
        "sha256": "b49f639d64a2048d9370fab25efd506a0e81c69af6ee58986b714c72e3c55b60",
        "verbatim": true
      }
    },
    "notes": [
      "白話旁白是本繪本的日文翻譯；經文引用則為関西パーリ語実習会的原文，兩者不得混同。",
      "SN12.2與漢譯SA298有分類差異：渴愛／受各列六類，名的內涵也不同；本版不改寫任一原典。",
      "SA292的中段因緣問題在SN12.51以省略式呈現，選用同經完整的止滅問答，未自行補寫省略號。"
    ]
  }
};
  const ART_LAYOUT = {
  "schema": 1,
  "bookId": "twelve-links",
  "teaching": [
    {
      "scene": 4,
      "sourceLabel": "第10支 · 有",
      "x": 18,
      "y": 33,
      "reason": "The clear redraw places the original label beside the tea cup; use the open wall on wide plates only."
    },
    {
      "scene": 8,
      "sourceLabel": "第6支 · 觸",
      "x": 14,
      "y": 48,
      "reason": "Keep the original label clear of the two cats heads and their contact gesture in the wide redraw."
    },
    {
      "scene": 9,
      "sourceLabel": "第5支 · 六入處",
      "x": 22,
      "y": 69,
      "reason": "The gap between six windows and the seated cat is too narrow; use blank wall left of the central cat on wide plates only."
    },
    {
      "scene": 11,
      "sourceLabel": "第3支 · 識",
      "x": 47,
      "y": 50,
      "reason": "Use the gap below the actual tail tip (ends44.1%) and above the reaching hand (starts55.74%); preserve the native font and English wrap."
    },
    {
      "scene": 2,
      "sourceLabel": "第12支 · 老死",
      "x": 16,
      "y": 29,
      "reason": "Use open wall above the left bed headboard, away from all relatives faces and paws."
    },
    {
      "scene": 3,
      "sourceLabel": "第11支 · 生",
      "x": 79.5,
      "y": 70,
      "reason": "Use the nurse gown below the supporting paws and left of the complete tail; keep the birth scene and all hands readable."
    },
    {
      "scene": 12,
      "sourceLabel": "第2支 · 行",
      "x": 20,
      "y": 36,
      "reason": "Use the finished-pottery background at left, away from the working clay vessel, hands and striped tail."
    },
    {
      "scene": 16,
      "sourceLabel": "無明觸",
      "x": 37,
      "y": 72,
      "reason": "Use the dark fire/body background right of the left feeling ball and below the active clawed paw."
    },
    {
      "scene": 16,
      "sourceLabel": "明觸",
      "x": 87,
      "y": 73,
      "reason": "Use the calm lower-right background, away from the touching paw and feeling ball."
    },
    {
      "scene": 17,
      "sourceLabel": "渴愛之毒",
      "x": 12,
      "y": 31,
      "reason": "Use left foliage above the drinkers, away from their mouths, the water action and poison warning sign."
    }
  ],
  "inscriptions": [
    {
      "scene": "scene-01",
      "left": 12.5,
      "top": 26.5,
      "width": 23,
      "safeBox": [
        1,
        21,
        24,
        32
      ],
      "id": "life-heading",
      "sourceText": "生老病死",
      "kind": "stone",
      "sizes": {
        "zh-Hant": 4.0,
        "zh-Hans": 4.0,
        "en": 2.2,
        "ja": 3.2
      },
      "text": {
        "zh-Hant": {
          "text": "生老病死",
          "html": "生老病死"
        },
        "zh-Hans": {
          "text": "生老病死",
          "html": "生老病死"
        },
        "en": {
          "text": "Birth · Aging · Illness · Death",
          "html": "Birth · Aging · Illness · Death"
        },
        "ja": {
          "text": "生老病死",
          "html": "<ruby>生老病死<rt>しょうろうびょうし</rt></ruby>"
        }
      },
      "placementReason": "Use the open pale sky above the first tree, left of the tall canopy; the original central sky slot is occupied by a three-line translated caption."
    },
    {
      "scene": "scene-06",
      "left": 26.977,
      "top": 71.1,
      "width": 11.208,
      "safeBox": [
        21.373,
        63.2,
        32.581,
        79.0
      ],
      "id": "alcohol-bottle",
      "sourceText": "酒",
      "kind": "sign",
      "sizes": {
        "zh-Hant": 6,
        "zh-Hans": 6,
        "en": 3.1,
        "ja": 3.8
      },
      "text": {
        "zh-Hant": {
          "text": "酒",
          "html": "酒"
        },
        "zh-Hans": {
          "text": "酒",
          "html": "酒"
        },
        "en": {
          "text": "Wine",
          "html": "Wine"
        },
        "ja": {
          "text": "酒",
          "html": "<ruby>酒<rt>さけ</rt></ruby>"
        }
      }
    },
    {
      "scene": "scene-10",
      "left": 50.5,
      "top": 30.5,
      "width": 13,
      "safeBox": [
        44,
        22,
        57,
        39
      ],
      "id": "boat-choices",
      "sourceText": "行\n(意志與推動力)",
      "kind": "stone",
      "sizes": {
        "zh-Hant": 2.8,
        "zh-Hans": 2.8,
        "en": 2.2,
        "ja": 2.8
      },
      "text": {
        "zh-Hant": {
          "text": "行\n(意志與推動力)",
          "html": "<span class=\"art-inscription-head\">行</span>\n<span class=\"art-inscription-detail\">(意志與推動力)</span>"
        },
        "zh-Hans": {
          "text": "行\n(意志与推动力)",
          "html": "<span class=\"art-inscription-head\">行</span>\n<span class=\"art-inscription-detail\">(意志与推动力)</span>"
        },
        "en": {
          "text": "Choices\n(Intention and Impetus)",
          "html": "<span class=\"art-inscription-head\">Choices</span>\n<span class=\"art-inscription-detail\">(Intention and Impetus)</span>"
        },
        "ja": {
          "text": "行\n（意志と推進力）",
          "html": "<span class=\"art-inscription-head\"><ruby>行<rt>ぎょう</rt></ruby></span>\n<span class=\"art-inscription-detail\">（意志と推進力）</span>"
        }
      },
      "placementReason": "Use the real open river gap between the two faces, below the caption and above the upper oar grip; keep all explanatory text."
    },
    {
      "scene": "scene-10",
      "left": 10.5,
      "top": 42.5,
      "width": 19,
      "safeBox": [
        1,
        31,
        20,
        54
      ],
      "id": "boat-feeling-perception",
      "sourceText": "受想\n(感受與認知)",
      "kind": "stone",
      "sizes": {
        "zh-Hant": 3.5,
        "zh-Hans": 3.5,
        "en": 2.35,
        "ja": 3.0
      },
      "text": {
        "zh-Hant": {
          "text": "受想\n(感受與認知)",
          "html": "<span class=\"art-inscription-head\">受想</span>\n<span class=\"art-inscription-detail\">(感受與認知)</span>"
        },
        "zh-Hans": {
          "text": "受想\n(感受与认知)",
          "html": "<span class=\"art-inscription-head\">受想</span>\n<span class=\"art-inscription-detail\">(感受与认知)</span>"
        },
        "en": {
          "text": "Feeling and Perception\n(Feeling and Cognition)",
          "html": "<span class=\"art-inscription-head\">Feeling and Perception</span>\n<span class=\"art-inscription-detail\">(Feeling and Cognition)</span>"
        },
        "ja": {
          "text": "受・想\n（感受と認知）",
          "html": "<span class=\"art-inscription-head\"><ruby>受<rt>じゅ</rt></ruby>・<ruby>想<rt>そう</rt></ruby></span>\n<span class=\"art-inscription-detail\">（感受と認知）</span>"
        }
      }
    },
    {
      "scene": "scene-10",
      "left": 92.5,
      "top": 47.5,
      "width": 13,
      "safeBox": [
        86,
        31,
        99,
        64
      ],
      "id": "boat-body",
      "sourceText": "色身\n(身體載具)",
      "kind": "stone",
      "sizes": {
        "zh-Hant": 3.6,
        "zh-Hans": 3.6,
        "en": 2.3,
        "ja": 2.8
      },
      "text": {
        "zh-Hant": {
          "text": "色身\n(身體載具)",
          "html": "<span class=\"art-inscription-head\">色身</span>\n<span class=\"art-inscription-detail\">(身體載具)</span>"
        },
        "zh-Hans": {
          "text": "色身\n(身体载具)",
          "html": "<span class=\"art-inscription-head\">色身</span>\n<span class=\"art-inscription-detail\">(身体载具)</span>"
        },
        "en": {
          "text": "Bodily Form\n(The Body as a Vessel)",
          "html": "<span class=\"art-inscription-head\">Bodily Form</span>\n<span class=\"art-inscription-detail\">(The Body as a Vessel)</span>"
        },
        "ja": {
          "text": "色身\n（身体の乗り物）",
          "html": "<span class=\"art-inscription-head\"><ruby>色身<rt>しきしん</rt></ruby></span>\n<span class=\"art-inscription-detail\">（身体の乗り物）</span>"
        }
      }
    },
    {
      "scene": "scene-10",
      "left": 7.5,
      "top": 65.5,
      "width": 13,
      "safeBox": [
        1,
        56,
        14,
        75
      ],
      "id": "river-birth-death",
      "sourceText": "生死之流",
      "kind": "stone",
      "sizes": {
        "zh-Hant": 2.5,
        "zh-Hans": 2.5,
        "en": 2.35,
        "ja": 2.8
      },
      "text": {
        "zh-Hant": {
          "text": "生死之流",
          "html": "生死之流"
        },
        "zh-Hans": {
          "text": "生死之流",
          "html": "生死之流"
        },
        "en": {
          "text": "Stream of Birth and Death",
          "html": "Stream of Birth and Death"
        },
        "ja": {
          "text": "生死の流れ",
          "html": "<ruby>生死<rt>しょうじ</rt></ruby>の流れ"
        }
      }
    },
    {
      "scene": "scene-11",
      "left": 7.25,
      "top": 33,
      "width": 13.5,
      "safeBox": [
        0.5,
        28.5,
        14,
        37.5
      ],
      "id": "name-form-one",
      "sourceText": "名色1",
      "kind": "tag",
      "sizes": {
        "zh-Hant": 3.6,
        "zh-Hans": 3.6,
        "en": 1.8,
        "ja": 3.0
      },
      "text": {
        "zh-Hant": {
          "text": "名色1",
          "html": "名色1"
        },
        "zh-Hans": {
          "text": "名色1",
          "html": "名色1"
        },
        "en": {
          "text": "Name and Form 1",
          "html": "Name and Form 1"
        },
        "ja": {
          "text": "名色1",
          "html": "<ruby>名色<rt>みょうしき</rt></ruby>1"
        }
      }
    },
    {
      "scene": "scene-11",
      "left": 43.0,
      "top": 30.0,
      "width": 11.0,
      "safeBox": [
        37.5,
        23,
        48.5,
        37
      ],
      "id": "consciousness-one",
      "sourceText": "識1",
      "kind": "tag",
      "sizes": {
        "zh-Hant": 3.6,
        "zh-Hans": 3.6,
        "en": 1.8,
        "ja": 3.0
      },
      "text": {
        "zh-Hant": {
          "text": "識1",
          "html": "識1"
        },
        "zh-Hans": {
          "text": "识1",
          "html": "识1"
        },
        "en": {
          "text": "Consciousness 1",
          "html": "Consciousness 1"
        },
        "ja": {
          "text": "識1",
          "html": "<ruby>識<rt>しき</rt></ruby>1"
        }
      }
    },
    {
      "scene": "scene-11",
      "left": 60.5,
      "top": 27.0,
      "width": 13,
      "safeBox": [
        54,
        20,
        67,
        37
      ],
      "id": "consciousness-two",
      "sourceText": "識2",
      "kind": "tag",
      "sizes": {
        "zh-Hant": 3.6,
        "zh-Hans": 3.6,
        "en": 1.8,
        "ja": 3.0
      },
      "text": {
        "zh-Hant": {
          "text": "識2",
          "html": "識2"
        },
        "zh-Hans": {
          "text": "识2",
          "html": "识2"
        },
        "en": {
          "text": "Consciousness 2",
          "html": "Consciousness 2"
        },
        "ja": {
          "text": "識2",
          "html": "<ruby>識<rt>しき</rt></ruby>2"
        }
      },
      "placementReason": "The actual blue-sky slot remains empty to y37, before the independently measured tail begins at y39.4; allow the translated caption clearance without crossing the tail or right face."
    },
    {
      "scene": "scene-11",
      "left": 90.5,
      "top": 41.5,
      "width": 7,
      "safeBox": [
        87,
        35.5,
        94,
        47.5
      ],
      "id": "name-form-two",
      "sourceText": "名色2",
      "kind": "tag",
      "sizes": {
        "zh-Hant": 3.0,
        "zh-Hans": 3.0,
        "en": 1.5,
        "ja": 2.6
      },
      "text": {
        "zh-Hant": {
          "text": "名色2",
          "html": "名色2"
        },
        "zh-Hans": {
          "text": "名色2",
          "html": "名色2"
        },
        "en": {
          "text": "Name and Form 2",
          "html": "Name and Form 2"
        },
        "ja": {
          "text": "名色2",
          "html": "<ruby>名色<rt>みょうしき</rt></ruby>2"
        }
      },
      "placementReason": "Use the real blank sky between the raised arm and orange foliage, below the grip and above the outstretched hand, right of the face. The former above-grip slot was blocked by translated captions."
    }
  ],
  "coordinateSystem": "Percent of the original-source-aspect central frame. New inscriptions are rendered only after the clean wide plate successfully decodes; derived teaching anchors restore original source styles on fallback."
};
  const ART_RATIOS = {
  "scene-01": 1.791044776119403,
  "scene-02": 1.7916666666666667,
  "scene-03": 1.791044776119403,
  "scene-04": 1.791044776119403,
  "scene-05": 1.791044776119403,
  "scene-06": 1.791044776119403,
  "scene-07": 1.791044776119403,
  "scene-08": 1.791044776119403,
  "scene-09": 1.7922987164527422,
  "scene-10": 1.7916666666666667,
  "scene-11": 1.791044776119403,
  "scene-12": 1.791044776119403,
  "scene-13": 1.7916666666666667,
  "scene-14": 1.7916666666666667,
  "scene-15": 1.7916666666666667,
  "scene-16-corrected": 1.791889007470651,
  "scene-17": 1.791044776119403
};
  const AVAILABLE_WIDE = [
  "scene-01",
  "scene-02",
  "scene-03",
  "scene-04",
  "scene-05",
  "scene-06",
  "scene-07",
  "scene-08",
  "scene-09",
  "scene-10",
  "scene-11",
  "scene-12",
  "scene-13",
  "scene-14",
  "scene-15",
  "scene-16",
  "scene-17"
];
  const HANT_HEART_HIGHLIGHT = "無無明。亦無無明盡。乃至無老死。亦無老死盡。";
  const WIDE_SCALE = 2612 / (1080 * (1920 / 1072));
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
    // The shared outer reader deliberately omits its default zh-Hant from the
    // iframe URL. Keep an explicit parent's choice above saved preferences.
    try {
      if (window.parent !== window) {
        const parentURL = new URL(window.parent.location.href);
        if (parentURL.origin === location.origin && parentURL.pathname.endsWith('/game_antigravity/reader.html') && parentURL.searchParams.get('book') === 'twelve-links') {
          const query = parentURL.searchParams.get('lang'); if (query) return normalizeLang(query);
        }
      }
    } catch {}
    try { const prefs = JSON.parse(localStorage.getItem('sutrazen.ag.prefs.v1') || 'null'); if (prefs?.lang) return normalizeLang(prefs.lang); } catch {}
    return 'zh-Hant';
  }
  function artKey(name) {
    const value = String(name || '').split(/[?#]/)[0].split('/').pop().replace(/\.(?:webp|jpe?g|png)$/i, '').replace(/-right-dark$|-corrected$/g, '');
    return /^\d+$/.test(value) ? 'scene-' + value.padStart(2, '0') : value;
  }
  function getArtRatio(name) {
    const sourceKey = String(name || '').split(/[?#]/)[0].split('/').pop().replace(/\.(?:webp|jpe?g|png)$/i, '');
    return ART_RATIOS[sourceKey] || ART_RATIOS[artKey(name)] || 1920 / 1072;
  }
  const WIDE_WEBP = new Set(['scene-02', 'scene-05', 'scene-06', 'scene-08', 'scene-10', 'scene-11', 'scene-12', 'scene-13', 'scene-14', 'scene-16', 'scene-17']);
  function getWideSrc(name) { const key = artKey(name); return WIDE_IMAGES.has(key) ? 'images/wide/' + key + (WIDE_WEBP.has(key) ? '-wide.webp?v=twelve-wide-20261226-1' : '-wide.jpg?v=twelve-wide-20261226-1') : ''; }
  function getWideScale(name) { return 2612 / (1080 * getArtRatio(name)); }
  function getUI(lang) {
    const value = UI[normalizeLang(lang)];
    return { ...value, pagePos: (i, n) => value.pagePos.replace('{i}', String(i)).replace('{n}', String(n)) };
  }
  function getLocalizedPages(basePages, lang) {
    const normalized = normalizeLang(lang);
    if (normalized === 'zh-Hant') return basePages;
    const edition = EDITIONS[normalized];
    if (!edition || edition.pages.length !== basePages.length) throw new Error('Twelve Links requires a complete 77-page translation.');
    return basePages.map((base, index) => {
      const translated = edition.pages[index];
      if (!translated || !Array.isArray(translated.lines) || translated.lines.length !== base.lines.length) throw new Error('Twelve Links translation changed an authored page break.');
      // Image, timing, masks, original labels and progression indices always
      // come from the preserved source data, never from editorial overrides.
      return { ...base, title: translated.title, lines: translated.lines, verse: translated.verse,
        source: translated.source, sourceLabel: translated.sourceLabel, quoteId: translated.quoteId };
    });
  }
  function getSceneTitle(scene, lang, fallback) { return EDITIONS[normalizeLang(lang)]?.sceneTitles?.[String(scene)] || fallback; }
  function getLabel(text, lang) {
    const normalized = normalizeLang(lang);
    if (normalized === 'zh-Hant') return { text };
    const edition = EDITIONS[normalized];
    const value = edition?.labels?.[text] || edition?.stringMap?.[text];
    const ruby = edition?.rubyLabels?.[text];
    if (!value) throw new Error('Missing Twelve Links label translation: ' + text);
    return typeof value === 'string' ? { text: value, ...(ruby ? {html: ruby} : {}) } : { ...value };
  }
  function getHeartHighlight(lang) { return normalizeLang(lang) === 'zh-Hant' ? HANT_HEART_HIGHLIGHT : EDITIONS[normalizeLang(lang)]?.heartHighlight || ''; }
  function getSceneArtLabels(name, lang) {
    const normalized = normalizeLang(lang), key = artKey(name);
    return (ART_LAYOUT.inscriptions || []).filter(item => artKey(item.scene) === key).map(item => {
      const value = item.text?.[normalized];
      if (!value) throw new Error('Missing Twelve Links image inscription translation: ' + item.id);
      return { ...item, size: item.sizes?.[normalized] || item.size || 3,
        ...(typeof value === 'string' ? {text: value, html: value} : value) };
    });
  }
  function getTeachingArtLayout(scene, originalText) {
    return (ART_LAYOUT.teaching || []).find(item => String(item.scene) === String(scene) && item.sourceLabel === originalText) || null;
  }
  return Object.freeze({SUPPORTED, WIDE_SCALE, WIDE_IMAGES, normalizeLang, resolveLang, getUI,
    getLocalizedPages, getSceneTitle, getLabel, getHeartHighlight, getWideSrc, getWideScale,
    getArtRatio, getSceneArtLabels, getTeachingArtLayout});

})();
