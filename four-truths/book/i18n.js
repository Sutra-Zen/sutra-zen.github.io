// Four-language localization & center-locked 16:9 artwork overlay map for Four Noble Truths.
// Original 16:9 artwork remains untouched in four-truths/book/images/*.jpg.
// Wide 2.42:1 clean plates live in four-truths/book/images/wide/*.jpg (scale = 1.35x original 16:9 width).
// English sutta quotations: Bhikkhu Sujato via SuttaCentral (CC0 1.0 Public Domain).
// Japanese sutta quotations: 関西パーリ語実習会 via SuttaCentral (CC BY-NC-ND 3.0, verbatim).
window.FOUR_TRUTHS_I18N = (() => {
  const SUPPORTED = ['zh-Hant', 'zh-Hans', 'en', 'ja'];
  const WIDE_SCALE = 1.35;
  const WIDE_IMAGES = new Set([
    'footprints.jpg',
    'rain.jpg',
    'burden.jpg',
    'chase.jpg',
    'chains.jpg',
    'insight.jpg',
    'peace.jpg',
    'path.jpg',
  ]);

  function normalizeLang(raw) {
    if (!raw || typeof raw !== 'string') return 'zh-Hant';
    const v = raw.trim().toLowerCase();
    if (v === 'zh-hans' || v === 'zh-cn' || v === 'zh-sg' || v === 'hans') return 'zh-Hans';
    if (v === 'en' || v.startsWith('en-')) return 'en';
    if (v === 'ja' || v === 'jp' || v === 'jpn' || v.startsWith('ja-')) return 'ja';
    return 'zh-Hant';
  }

  function resolveLang() {
    try {
      const q = new URLSearchParams(location.search).get('lang');
      if (q) return normalizeLang(q);
    } catch {}
    try {
      const prefs = JSON.parse(localStorage.getItem('sutrazen.ag.prefs.v1') || 'null');
      if (prefs?.lang) return normalizeLang(prefs.lang);
    } catch {}
    return 'zh-Hant';
  }

  // Exact center-locked 16:9 artwork-object labels for the 4 text-free clean plates.
  const STONES_LAYOUT = [
    { id: 'death',   left: 41.7, top: 35.0, rot: -12, size: { 'zh-Hant': 5.5, 'zh-Hans': 5.5, en: 2.75, ja: 4.5 } },
    { id: 'illness', left: 46.5, top: 18.8, rot: -7,  size: { 'zh-Hant': 5.2, 'zh-Hans': 5.2, en: 2.65, ja: 4.3 } },
    { id: 'aging',   left: 58.6, top: 22.5, rot: 6,   size: { 'zh-Hant': 5.4, 'zh-Hans': 5.4, en: 2.5,  ja: 4.4 } },
    { id: 'birth',   left: 70.8, top: 27.3, rot: 14,  size: { 'zh-Hant': 5.2, 'zh-Hans': 5.2, en: 2.65, ja: 4.3 } },
    { id: 'parting', left: 53.3, top: 37.2, rot: -2,  size: { 'zh-Hant': 3.05, 'zh-Hans': 3.05, en: 1.85, ja: 2.6 } },
    { id: 'unmet',   left: 66.7, top: 41.1, rot: 3,   size: { 'zh-Hant': 3.45, 'zh-Hans': 3.45, en: 2.1,  ja: 2.9 } },
  ];

  const STONE_TEXT = {
    'zh-Hant': { death: '死', illness: '病', aging: '老', birth: '生', parting: '愛別離', unmet: '求不得' },
    'zh-Hans': { death: '死', illness: '病', aging: '老', birth: '生', parting: '爱别离', unmet: '求不得' },
    en: {
      death: 'Death',
      illness: 'Illness',
      aging: 'Old Age',
      birth: 'Birth',
      parting: 'Separation<br>from the Liked',
      unmet: 'Unmet<br>Wishes',
    },
    ja: {
      death: '<ruby>死<rt>し</rt></ruby>',
      illness: '<ruby>病<rt>びょう</rt></ruby>',
      aging: '<ruby>老<rt>ろう</rt></ruby>',
      birth: '<ruby>生<rt>しょう</rt></ruby>',
      parting: '<ruby>愛別離<rt>あいべつり</rt></ruby>',
      unmet: '<ruby>求不得<rt>ぐふとく</rt></ruby>',
    },
  };

  const BURDEN_CHAINS_LAYOUT = [
    { id: 'volition',      left: 35.6, top: 44.8, rot: -22, size: { 'zh-Hant': 4.1, 'zh-Hans': 4.1, en: 1.8,  ja: 3.4 } },
    { id: 'form',          left: 44.8, top: 27.6, rot: -14, size: { 'zh-Hant': 4.1, 'zh-Hans': 4.1, en: 1.9,  ja: 3.4 } },
    { id: 'feeling',       left: 53.5, top: 28.4, rot: -2,  size: { 'zh-Hant': 4.1, 'zh-Hans': 4.1, en: 1.8,  ja: 3.4 } },
    { id: 'perception',    left: 62.0, top: 30.8, rot: 10,  size: { 'zh-Hant': 4.1, 'zh-Hans': 4.1, en: 1.6,  ja: 3.4 } },
    { id: 'consciousness', left: 73.2, top: 51.2, rot: 20,  size: { 'zh-Hant': 4.1, 'zh-Hans': 4.1, en: 1.58, ja: 3.4 } },
  ];

  const CHAINS_WHEEL_LAYOUT = [
    { id: 'form',          left: 30.3, top: 21.0, rot: 0, size: { 'zh-Hant': 5.8, 'zh-Hans': 5.8, en: 2.65, ja: 4.8 } },
    { id: 'feeling',       left: 16.0, top: 30.3, rot: 0, size: { 'zh-Hant': 5.8, 'zh-Hans': 5.8, en: 2.65, ja: 4.8 } },
    { id: 'perception',    left: 13.7, top: 56.5, rot: 0, size: { 'zh-Hant': 5.8, 'zh-Hans': 5.8, en: 2.35, ja: 4.8 } },
    { id: 'volition',      left: 16.5, top: 77.5, rot: 0, size: { 'zh-Hant': 5.8, 'zh-Hans': 5.8, en: 2.45, ja: 4.8 } },
    { id: 'consciousness', left: 60.5, top: 78.2, rot: 0, size: { 'zh-Hant': 5.8, 'zh-Hans': 5.8, en: 2.15, ja: 4.8 } },
  ];

  const AGGREGATE_TEXT = {
    'zh-Hant': { form: '色', feeling: '受', perception: '想', volition: '行', consciousness: '識' },
    'zh-Hans': { form: '色', feeling: '受', perception: '想', volition: '行', consciousness: '识' },
    en: {
      form: 'Form',
      feeling: 'Feeling',
      perception: 'Perception',
      volition: 'Choices',
      consciousness: 'Consciousness',
    },
    ja: {
      form: '<ruby>色<rt>しき</rt></ruby>',
      feeling: '<ruby>受<rt>じゅ</rt></ruby>',
      perception: '<ruby>想<rt>そう</rt></ruby>',
      volition: '<ruby>行<rt>ぎょう</rt></ruby>',
      consciousness: '<ruby>識<rt>しき</rt></ruby>',
    },
  };

  // For English, place the 8 longer phrases neatly to the right of the lotus blossoms so they never overlap the kitten or main label.
  // For CJK/Japanese, keep all 8 lotus steps clearly to the right of 道諦 (centered at 50.5%).
  const PATH_STEPS_LAYOUT = [
    { id: 'immersion',   left: 67.2, enLeft: 72.8, top: 20.5, size: { 'zh-Hant': 2.0,  'zh-Hans': 2.0,  en: 1.55, ja: 1.75 } },
    { id: 'mindfulness', left: 67.6, enLeft: 73.8, top: 26.2, size: { 'zh-Hant': 2.1,  'zh-Hans': 2.1,  en: 1.58, ja: 1.8 } },
    { id: 'effort',      left: 67.8, enLeft: 74.8, top: 32.0, size: { 'zh-Hant': 2.05, 'zh-Hans': 2.05, en: 1.64, ja: 1.82 } },
    { id: 'livelihood',  left: 68.0, enLeft: 76.2, top: 39.6, size: { 'zh-Hant': 2.35, 'zh-Hans': 2.35, en: 1.68, ja: 2.05 } },
    { id: 'action',      left: 69.2, enLeft: 78.2, top: 46.6, size: { 'zh-Hant': 2.45, 'zh-Hans': 2.45, en: 1.75, ja: 2.15 } },
    { id: 'speech',      left: 70.6, enLeft: 79.8, top: 54.0, size: { 'zh-Hant': 2.55, 'zh-Hans': 2.55, en: 1.82, ja: 2.25 } },
    { id: 'purpose',     left: 71.2, enLeft: 81.2, top: 63.2, size: { 'zh-Hant': 2.65, 'zh-Hans': 2.65, en: 1.88, ja: 2.3 } },
    { id: 'view',        left: 71.8, enLeft: 82.0, top: 74.2, size: { 'zh-Hant': 2.75, 'zh-Hans': 2.75, en: 1.95, ja: 2.4 } },
  ];

  const PATH_STEP_TEXT = {
    'zh-Hant': {
      immersion: '正定',
      mindfulness: '正念',
      effort: '正方便',
      livelihood: '正命',
      action: '正業',
      speech: '正語',
      purpose: '正志',
      view: '正見',
    },
    'zh-Hans': {
      immersion: '正定',
      mindfulness: '正念',
      effort: '正方便',
      livelihood: '正命',
      action: '正业',
      speech: '正语',
      purpose: '正志',
      view: '正见',
    },
    en: {
      immersion: 'Right Immersion',
      mindfulness: 'Right Mindfulness',
      effort: 'Right Effort',
      livelihood: 'Right Livelihood',
      action: 'Right Action',
      speech: 'Right Speech',
      purpose: 'Right Purpose',
      view: 'Right View',
    },
    ja: {
      immersion: '<ruby>正定<rt>しょうじょう</rt></ruby>',
      mindfulness: '<ruby>正念<rt>しょうねん</rt></ruby>',
      effort: '<ruby>正精進<rt>しょうしょうじん</rt></ruby>',
      livelihood: '<ruby>正命<rt>しょうみょう</rt></ruby>',
      action: '<ruby>正業<rt>しょうごう</rt></ruby>',
      speech: '<ruby>正語<rt>しょうご</rt></ruby>',
      purpose: '<ruby>正思惟<rt>しょうしゆい</rt></ruby>',
      view: '<ruby>正見<rt>しょうけん</rt></ruby>',
    },
  };

  function getSceneArtLabels(sceneKey, lang) {
    const l = normalizeLang(lang);
    const items = [];
    if (sceneKey === 'rain' || sceneKey === 'burden') {
      for (const s of STONES_LAYOUT) {
        items.push({
          kind: 'stone',
          left: s.left,
          top: s.top,
          rot: s.rot,
          size: s.size[l],
          html: STONE_TEXT[l][s.id],
        });
      }
    }
    if (sceneKey === 'burden') {
      for (const c of BURDEN_CHAINS_LAYOUT) {
        items.push({
          kind: 'chain',
          left: c.left,
          top: c.top,
          rot: c.rot,
          size: c.size[l],
          html: AGGREGATE_TEXT[l][c.id],
        });
      }
    }
    if (sceneKey === 'chains') {
      for (const c of CHAINS_WHEEL_LAYOUT) {
        items.push({
          kind: 'chain',
          left: c.left,
          top: c.top,
          rot: c.rot,
          size: c.size[l],
          html: AGGREGATE_TEXT[l][c.id],
        });
      }
    }
    if (sceneKey === 'path') {
      for (const p of PATH_STEPS_LAYOUT) {
        items.push({
          kind: 'step',
          left: l === 'en' && p.enLeft ? p.enLeft : p.left,
          top: p.top,
          rot: 0,
          size: p.size[l],
          html: PATH_STEP_TEXT[l][p.id],
        });
      }
    }
    return items;
  }

  const UI = {
    'zh-Hant': {
      docTitle: '四聖諦｜SutraZen 翻頁繪本',
      backPortrait: '‹ 四聖諦導讀',
      backLandscape: '‹ 回簡介',
      brand: 'SutraZen · 佛法繪本',
      prev: '上一頁',
      next: '下一頁',
      contents: '目錄 ▾',
      scenePrefix: (n, t) => `${n} 幕 · ${t}`,
      pagePos: (i, n) => `${i} / ${n} 頁`,
      openVerse: '本頁經文',
      close: '關閉',
      sourceLink: '查看經典出處',
      readOriginal: '閱讀原經',
      backMap: '回修道地圖',
      hint: '在畫面上左右滑動，也可以使用方向鍵翻頁。',
    },
    'zh-Hans': {
      docTitle: '四圣谛｜SutraZen 翻页绘本',
      backPortrait: '‹ 四圣谛导读',
      backLandscape: '‹ 回简介',
      brand: 'SutraZen · 佛法绘本',
      prev: '上一页',
      next: '下一页',
      contents: '目录 ▾',
      scenePrefix: (n, t) => `${n} 幕 · ${t}`,
      pagePos: (i, n) => `${i} / ${n} 页`,
      openVerse: '本页经文',
      close: '关闭',
      sourceLink: '查看经典出处',
      readOriginal: '阅读原经',
      backMap: '回修道地图',
      hint: '在画面上左右滑动，也可以使用方向键翻页。',
    },
    en: {
      docTitle: 'The Four Noble Truths | SutraZen Picture Book',
      backPortrait: '‹ Guide',
      backLandscape: '‹ Guide',
      brand: 'SutraZen · Dharma Picture Book',
      prev: 'Prev',
      next: 'Next',
      contents: 'Scenes ▾',
      scenePrefix: (n, t) => `Scene ${n} · ${t}`,
      pagePos: (i, n) => `${i} / ${n}`,
      openVerse: 'Scripture',
      close: 'Close',
      sourceLink: 'Read Original Sutta on SuttaCentral',
      readOriginal: 'Sources',
      backMap: 'Practice Map',
      hint: 'Swipe left or right, or use the arrow keys to turn pages.',
    },
    ja: {
      docTitle: '四聖諦｜SutraZen 絵本',
      backPortrait: '‹ 四聖諦ガイド',
      backLandscape: '‹ ガイドへ',
      brand: 'SutraZen · 仏法絵本',
      prev: '前へ',
      next: '次へ',
      contents: '目次 ▾',
      scenePrefix: (n, t) => `第${n}幕・${t}`,
      pagePos: (i, n) => `${i} / ${n} 頁`,
      openVerse: '本頁の経文',
      close: '閉じる',
      sourceLink: 'SuttaCentralで原典を読む',
      readOriginal: '原典を見る',
      backMap: '修行マップへ',
      hint: '画面を左右にスワイプするか、矢印キーでページをめくれます。',
    },
  };

  // Translations for scenes 0..10 (zh-Hant uses scenes.js untouched!)
  const SCENES_I18N = {
    'zh-Hans': [
      {
        title: '森林与象足印',
        subtitles: [
          '佛陀的弟子舍利弗曾说：就像所有动物的足迹，都能被容纳在大象宽广的脚印里；',
          '世间所有关于幸福与智慧的秘密，',
          '其实都包含在一张名为「四圣谛」的古老地图之中。它包含四个真理的指引：',
          '苦的真理、集的真理、灭的真理，以及道的真理。',
          '你准备好打开这张地图了吗？',
          '让我们跟着佛陀医师的指引，一起踏上这趟疗愈身心的旅程。',
        ],
        verse: '中阿含经第30经：\n若有无量善法，彼一切法皆四圣谛所摄，来入四圣谛中，谓：四圣谛于一切法最为第一，所以者何？\n摄受一切众善法故。诸贤！犹如诸畜之迹，象迹为第一，所以者何？彼象迹者最广大故。',
      },
      {
        title: '苦谛 · 雨中背石',
        artLabel: '苦谛',
        subtitles: [
          '什么是苦的真理呢？佛陀这位生命医师告诉我们：',
          '出生时的无助、身体变老的无奈、生病的虚弱、死亡的告别，',
          '还有那些「求不得」的失落、「爱别离」的伤心，这些重担，我们称之为苦。',
        ],
        verse: '增壹阿含经四谛品第二十五：所谓苦谛者，生苦、老苦、病苦、死苦、忧悲恼苦、怨憎会苦、\n恩爱别离苦、所欲不得苦，取要言之，五盛阴苦，是谓名为苦谛。',
      },
      {
        title: '苦谛 · 五条锁链',
        artLabel: '苦谛',
        subtitles: [
          '佛陀医师用他的「智慧之眼」看见了更深的真相：',
          '这些重量不只来自外在的遭遇，更来自我们把背包紧紧绑在身上。',
          '你看，有色，受，想，行，识，五条火红的锁链锁着你。',
          '佛陀称之为「五盛阴」。我们的身心就像一团炽盛燃烧的火。',
          '正因为我们把这团火当作是「我」，紧抓不放，',
          '生命才会感到如此灼热与沉重。这就是苦的真理。',
        ],
        verse: '增壹阿含经四谛品第二十五：所谓苦谛者，生苦、老苦、病苦、死苦、忧悲恼苦、怨憎会苦、\n恩爱别离苦、所欲不得苦，取要言之，五盛阴苦，是谓名为苦谛。',
      },
      {
        title: '集谛 · 滚轮与蝴蝶',
        artLabel: '集谛',
        subtitles: [
          '什么是「集」的真理呢？佛陀医师接着问：',
          '孩子，是什么力量推着你，在滚轮上停不下来？',
          '你看见前方那只飞舞的蝴蝶了吗？',
          '它代表着我们拼命追逐的梦想与幻影：例如世间的名利与感官享受；',
        ],
        verse: '增壹阿含经四谛品第二十五：\n彼云何名为苦习谛？所谓习谛者，爱与欲相应，心恒染著，是谓名为苦习谛。',
      },
      {
        title: '集谛 · 锁链与彩色光带',
        artLabel: '集谛',
        subtitles: [
          '其实，蝴蝶飞舞本身没有错。',
          '佛陀诊断出的真正病因是：「爱与欲相应，心恒染著。」',
          '问题出在我们的心。',
          '我们内在总有一种填不满的「渴爱」，加上想要抓住它的「欲望」。',
          '这两者结合起来，就像强力的黏胶，紧紧地黏在永远抓不住的蝴蝶上。',
          '正因为我们的心「恒常染著」、不肯放手，',
          '这份执着就成了燃料，推动了生命中庞大的齿轮。',
          '这就是集的真理：我们自己，转动了这个让人疲惫的轮回跑道。',
        ],
        verse: '增壹阿含经四谛品第二十五：\n彼云何名为苦习谛？所谓习谛者，爱与欲相应，心恒染著，是谓名为苦习谛。',
      },
      {
        title: '滚轮中亮起灯泡',
        subtitles: [
          '小猫突然明白了一个逻辑：「凡有集法者，皆有灭法。」',
          '既然痛苦是由因缘的黏胶生起的，',
          '那么只要拿掉因缘，痛苦就一定会消失！他安心地笑了。',
        ],
        verse: '相应部56.11经：具寿憍陈如生远尘离垢之法眼：「有集法者，悉皆有此灭法。」',
      },
      {
        title: '灭谛 · 草地与彩虹',
        artLabel: '灭谛',
        subtitles: [
          '灭的真理是什么呢？',
          '当我们不再盲目追逐、放下了那份「渴爱」，',
          '内心的焦虑与燥热就会止息。我们就不会再制造新的重担。',
          '这不是生命的消失，而是像大病初愈一样，',
          '恢复了生命原本清净、健康的状态，也就是「涅槃」。',
        ],
        verse: '增壹阿含经四谛品第二十五：\n彼云何名为苦尽谛？所谓尽谛者，欲爱永尽无余，不复更造，是谓名为苦尽谛。',
      },
      {
        title: '道谛 · 大象医生与八个阶梯',
        artLabel: '道谛',
        subtitles: [
          '要怎么抵达那个健康的境界呢？',
          '医生开了一张处方，叫做「八正道」。这是一条由八个阶梯组成的道路。',
          '从正确的「正见」导航开始，透过善语、正念的练习，一步步走向光亮。',
          '这是一条通往彻底疗愈的道路。也就是「道」的真理。',
        ],
        verse: '增壹阿含经四谛品第二十五：彼云何名为苦出要谛？所谓苦出要谛者，谓贤圣八品道，\n所谓正见、正志、正语、正行、正命、正方便、正念、正三昧，是谓名为苦出要谛。',
      },
      {
        title: '系列绘本影片画面',
        subtitles: [
          '四圣谛不仅仅是知识，更是要亲自去走的旅程。',
          '认出苦、断除渴爱、证得平静、练习八正道。',
          '我们也制作了一系列的绘本，帮助大家了解更多关于：',
          '「五阴」、「六处」、「十二因缘」与「八正道」等佛法。',
        ],
        verse: '杂阿含经第379经：此苦圣谛已知，知已出，所未闻法，当正思惟。时，生眼、智、明、觉；\n复次，此苦集圣谛已知，已断出，所未闻法，当正思惟。时，生眼、智、明、觉。\n「复次，苦灭圣谛已知、已作证出，所未闻法，当正思惟。时，生眼、智、明、觉；\n复次，苦灭道迹圣谛已知、已修出，所未曾闻法，当正思惟。时，生眼、智、明、觉。',
      },
      {
        title: '般若波罗蜜多心经',
        highlight: '无苦集灭道。无智亦无得。以无所得故。',
        subtitles: [
          '当这趟疗愈的旅程走到最后，当你完成了「知、断、证、修」的功课，',
          '佛陀医师会微笑着，将这张名为四圣谛的地图轻轻收起。',
          '因为真正健康的生命，不需要再依赖任何处方。',
          '就像《心经》所唱诵的：「无苦集灭道。无智亦无得。以无所得故。」',
          '没有需要背负的苦，没有需要断除的渴爱，',
          '没有需要抵达的涅槃，也没有需要执着的道路。',
          '原来，这张地图最大的意义，就是教我们最终「连地图也放下」。',
          '因为生命本来就无所抓取、无所得。',
          '正因为无所得，我们才终于不再害怕失去，找回了心底最彻底的自由。',
        ],
        verse: '观自在菩萨。行深般若波罗蜜多时。照见五蕴皆空。度一切苦厄。\n舍利子。色不异空。空不异色。色即是空。空即是色。受想行识。亦复如是。\n舍利子。是诸法空相。不生不灭。不垢不净。不增不减。是故空中无色。无受想行识。无眼耳鼻舌身意。无色声香味触法。无眼界。乃至无意识界。无无明。亦无无明尽。乃至无老死。亦无老死尽。\n无苦集灭道。无智亦无得。以无所得故。\n菩提萨埵。依般若波罗蜜多故。心无罣碍。无罣碍故。无有恐怖。远离颠倒梦想。究竟涅槃。\n三世诸佛。依般若波罗蜜多故。得阿耨多罗三藐三菩提。\n故知般若波罗蜜多。是大神咒。是大明咒。是无上咒。是无等等咒。能除一切苦。真实不虚。故说般若波罗蜜多咒。即说咒曰。\n揭谛揭谛。波罗揭谛。波罗僧揭谛。菩提萨婆诃。',
      },
      {
        title: '片尾 · 制作说明',
        subtitles: [],
        verse: '本绘本所呈现的内容，系根据《阿含经》所制作。\n为了让读者更亲近佛法，我们以图文并茂的方式，用白话语言说明经意。\n然而，绘本的诠释难免简略，无法完全涵盖原经的深义。\n我们诚挚地鼓励读者参阅原经文，细细品味佛陀的智慧与慈悲，\n也希望这本绘本能成为您走入经藏的起点。',
      },
    ],
    en: [
      {
        title: 'The Forest & the Elephant’s Footprint',
        subtitles: [
          'The Buddha’s disciple Sāriputta once said: just as the footprints of every creature can fit inside an elephant’s broad footprint,',
          'all the secrets of true happiness and wisdom in this world',
          'are gathered within an ancient map called the Four Noble Truths—four guiding insights:',
          'the truth of suffering, its origin, its cessation, and the path that leads to peace.',
          'Are you ready to unfold this map?',
          'Let us follow the Buddha, the great healer, on a gentle journey to heal body and mind.',
        ],
        verse: 'MN 28 (tr. Bhikkhu Sujato, SuttaCentral, CC0; parallel to MA 30):\n“The footprints of all creatures that walk can fit inside an elephant’s footprint, so an elephant’s footprint is said to be the biggest of them all. In the same way, all skillful qualities are included in the four noble truths. What four? The noble truths of suffering, the origin of suffering, the cessation of suffering, and the practice that leads to the cessation of suffering.”',
        source: 'https://suttacentral.net/mn28/en/sujato',
      },
      {
        title: 'Truth of Suffering · Stones in the Rain',
        artLabel: 'Truth of<br>Suffering',
        subtitles: [
          'What is the truth of suffering? The Buddha, our physician of life, gently explains:',
          'the helplessness of birth, the weariness of aging, the frailty of illness, the farewell of death,',
          'the ache of not getting what we wish for, and parting from those we love—these heavy burdens we call suffering.',
        ],
        verse: 'SN 56.11 (tr. Bhikkhu Sujato, SuttaCentral, CC0; related Pāli discourse for EA 25.1):\n“Now this is the noble truth of suffering. Rebirth is suffering; old age is suffering; illness is suffering; death is suffering; being coupled with the disliked is suffering; separation from the liked is suffering; not getting what you wish for is suffering. In brief, the five grasping aggregates are suffering.”',
        source: 'https://suttacentral.net/sn56.11/en/sujato',
      },
      {
        title: 'Truth of Suffering · Five Fiery Chains',
        artLabel: 'Truth of<br>Suffering',
        subtitles: [
          'With his eyes of wisdom, the Buddha saw an even deeper truth:',
          'this weight does not come only from outside events, but from tightly strapping the bundle onto ourselves.',
          'Look—five blazing chains bind you: form, feeling, perception, choices, and consciousness.',
          'The Buddha called them the “five grasping aggregates.” Our body and mind burn like a fierce fire.',
          'Because we cling to this blaze and insist “this is me,”',
          'life feels so scorching and heavy. This is the truth of suffering.',
        ],
        verse: 'SN 56.11 (tr. Bhikkhu Sujato, SuttaCentral, CC0; related Pāli discourse for EA 25.1):\n“Now this is the noble truth of suffering. Rebirth is suffering; old age is suffering; illness is suffering; death is suffering; being coupled with the disliked is suffering; separation from the liked is suffering; not getting what you wish for is suffering. In brief, the five grasping aggregates are suffering.”',
        source: 'https://suttacentral.net/sn56.11/en/sujato',
      },
      {
        title: 'Truth of Origin · Wheel & Butterfly',
        artLabel: 'Truth of<br>Origin',
        subtitles: [
          'What is the truth of origin? The Buddha gently asks:',
          'Dear child, what force keeps pushing you forward so you can never step off this spinning wheel?',
          'Do you see that fluttering butterfly just ahead?',
          'It represents the dreams and mirages we chase with all our might—worldly fame, fortune, and passing sensory thrills.',
        ],
        verse: 'SN 56.11 (tr. Bhikkhu Sujato, SuttaCentral, CC0; related Pāli discourse for EA 25.1):\n“Now this is the noble truth of the origin of suffering. It’s the craving that leads to future lives, mixed up with relishing and greed, taking pleasure there wherever it alights. That is, craving for sensual pleasures, craving for continued existence, and craving for nonexistence.”',
        source: 'https://suttacentral.net/sn56.11/en/sujato',
      },
      {
        title: 'Truth of Origin · Chains & Rainbow Ribbons',
        artLabel: 'Truth of<br>Origin',
        subtitles: [
          'In truth, there is nothing wrong with the butterfly dancing in the air.',
          'The real root cause the Buddha diagnosed is craving bound up with greed and clinging.',
          'The trouble lies in our own heart.',
          'Inside us burns an unquenchable thirst—craving—joined with the urge to grasp and possess.',
          'Together they act like powerful glue, sticking tightly to a butterfly that can never truly be held.',
          'Because the heart keeps clinging and refuses to let go,',
          'that attachment becomes the fuel turning the giant gears of existence.',
          'This is the truth of origin: we ourselves keep spinning this exhausting wheel.',
        ],
        verse: 'SN 56.11 (tr. Bhikkhu Sujato, SuttaCentral, CC0; related Pāli discourse for EA 25.1):\n“Now this is the noble truth of the origin of suffering. It’s the craving that leads to future lives, mixed up with relishing and greed, taking pleasure there wherever it alights. That is, craving for sensual pleasures, craving for continued existence, and craving for nonexistence.”',
        source: 'https://suttacentral.net/sn56.11/en/sujato',
      },
      {
        title: 'A Lightbulb Moment in the Wheel',
        subtitles: [
          'Suddenly a clear insight lit up in the little kitten’s mind: “Everything that is liable to arise is liable to cease.”',
          'If suffering arises from the glue of causes and conditions,',
          'then once those causes are released, suffering must surely end! He smiled with deep relief.',
        ],
        verse: 'SN 56.11 (tr. Bhikkhu Sujato, SuttaCentral, CC0):\nAnd while this discourse was being spoken, the stainless, immaculate vision of the Dhamma arose in Venerable Koṇḍañña:\n“Everything that is liable to arise is liable to cease.”',
        source: 'https://suttacentral.net/sn56.11/en/sujato',
      },
      {
        title: 'Truth of Cessation · Meadow & Rainbow',
        artLabel: 'Truth of<br>Cessation',
        subtitles: [
          'What is the truth of cessation?',
          'When we stop chasing blindly and gently lay down that burning craving,',
          'the inner restlessness and fever subside—we stop creating new burdens.',
          'This is not the disappearance of life; rather, like recovering completely from a long illness,',
          'it is the return to life’s natural clarity, ease, and health—known as Nirvāṇa.',
        ],
        verse: 'SN 56.11 (tr. Bhikkhu Sujato, SuttaCentral, CC0; related Pāli discourse for EA 25.1):\n“Now this is the noble truth of the cessation of suffering. It’s the fading away and cessation of that very same craving no residue left behind; giving it away, letting it go, releasing it, and not clinging to it.”',
        source: 'https://suttacentral.net/sn56.11/en/sujato',
      },
      {
        title: 'Truth of the Path · Elephant Doctor & Eight Steps',
        artLabel: 'Truth of<br>the Path',
        subtitles: [
          'How do we arrive at that healthy, peaceful state?',
          'The doctor writes a prescription called the Noble Eightfold Path—a stairway of eight luminous lotus steps.',
          'Beginning with Right View as our compass, through kind speech and mindful practice, we walk step by step toward the light.',
          'This is the path to complete healing: the truth of the path.',
        ],
        verse: 'SN 56.11 (tr. Bhikkhu Sujato, SuttaCentral, CC0; related Pāli discourse for EA 25.1):\n“Now this is the noble truth of the practice that leads to the cessation of suffering. It is simply this noble eightfold path, that is: right view, right purpose, right speech, right action, right livelihood, right effort, right mindfulness, and right immersion.”',
        source: 'https://suttacentral.net/sn56.11/en/sujato',
      },
      {
        title: 'Walking the Journey',
        subtitles: [
          'The Four Noble Truths are not merely ideas to memorize—they are a journey to walk in person.',
          'Understand suffering, let go of craving, realize peace, and cultivate the Noble Eightfold Path.',
          'We have also created a full series of picture books to explore further:',
          'the Five Aggregates, the Six Sense Bases, Dependent Origination, and the Noble Eightfold Path.',
        ],
        verse: 'SN 56.11 (tr. Bhikkhu Sujato, SuttaCentral, CC0; parallel to SA 379):\n“This noble truth of suffering has been completely understood… This noble truth of the origin of suffering has been given up… This noble truth of the cessation of suffering has been realized… This noble truth of the practice that leads to the cessation of suffering has been developed. Such was the vision, knowledge, wisdom, realization, and light that arose in me regarding teachings not learned before from another.”',
        source: 'https://suttacentral.net/sn56.11/en/sujato',
      },
      {
        title: 'Heart Sutra (Prajñāpāramitā Hṛdaya)',
        highlight: 'no suffering, origin, cessation, or path; no knowledge and no attainment. With nothing to attain,',
        subtitles: [
          'When this healing journey reaches its end—when understanding, letting go, realizing, and cultivating are complete—',
          'the Buddha smiles gently and folds away the map called the Four Noble Truths.',
          'For a truly healthy life no longer needs to lean on any prescription.',
          'In a poetic echo of these early Āgama and Pāli teachings—not a denial of them—the later Mahāyāna Heart Sutra chants: “No suffering, origin, cessation, or path; no knowledge and no attainment. With nothing to attain…”',
          'No suffering left to carry, no craving left to cut away,',
          'no Nirvāṇa left to chase, and no path left to cling to.',
          'At last we discover the deepest gift of the map: teaching us finally to let go even of the map itself.',
          'Because life at its root grasps nothing and lacks nothing.',
          'And precisely because there is nothing to grasp, we no longer fear losing—finding the deepest freedom of the heart.',
        ],
        verse: 'When the Bodhisattva Avalokiteśvara was practicing the deep Perfection of Wisdom, he illuminated the five aggregates and saw that they are all empty, thus crossing beyond all suffering and distress.\nŚāriputra, form does not differ from emptiness; emptiness does not differ from form. Form is emptiness; emptiness is form. Feeling, perception, choices, and consciousness are also like this.\nŚāriputra, all phenomena have the mark of emptiness: not arising, not ceasing; not stained, not pure; not increasing, not decreasing. Therefore in emptiness there is no form, no feeling, perception, choices, or consciousness; no eye, ear, nose, tongue, body, or mind; no form, sound, smell, taste, touch, or mental object; no realm of the eye, up to no realm of mind-consciousness; no ignorance and no ending of ignorance, up to no aging and death and no ending of aging and death;\nno suffering, origin, cessation, or path; no knowledge and no attainment. With nothing to attain,\nthe Bodhisattva relies on the Perfection of Wisdom, and the mind has no hindrance. Without hindrance, there is no fear; far beyond upside-down dreams, reaching ultimate Nirvāṇa.\nAll Buddhas of the three times rely on the Perfection of Wisdom and attain unsurpassed, complete awakening.\nTherefore know that the Perfection of Wisdom is the great mantra, the radiant mantra, the unsurpassed mantra, the unequaled mantra, able to relieve all suffering—true and not false. So proclaim the mantra of the Perfection of Wisdom:\nGate, gate, pāragate, pārasaṃgate, bodhi svāhā.',
        source: 'https://cbetaonline.dila.edu.tw/zh/T0251',
      },
      {
        title: 'Afterword · Editorial Note',
        subtitles: [],
        verse: 'This picture book is based on the early Buddhist Āgama and Nikāya scriptures.\nTo bring the Dharma closer to everyday readers, we use illustrations and plain language to share the spirit of the teachings.\nBecause picture-book narration is naturally concise, it cannot capture every nuance of the original suttas.\nWe warmly encourage readers to explore the original scriptures directly—such as SuttaCentral—and savor the Buddha’s wisdom and compassion.\nMay this picture book be a doorway into the canon for you.',
        source: null,
      },
    ],
    ja: [
      {
        title: '森と象の足跡',
        subtitles: [
          'お釈迦さまの弟子サーリプッタはかつて言いました。地上のあらゆる動物の足跡が、大きな象の足跡の中にすっぽり収まるように、',
          'この世の幸福と智慧にまつわるすべての秘密もまた、',
          '「四聖諦（ししょうたい）」という古い地図の中に収まっているのです。そこには四つの真理が示されています。',
          '苦の真理、集（原因）の真理、滅（安らぎ）の真理、そして道（歩み方）の真理です。',
          'さあ、この地図をひらく準備はできましたか？',
          'いのちの医師であるブッダの案内とともに、心と体を癒やす旅へ出かけましょう。',
        ],
        verse: '中部第28経（大いなる象の足跡の喩えの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『中阿含経』第30経対応）：\n「友よ、それは、たとえば、また、それらが何であれ、陸の命あるものたちの足跡の類であるなら、それらの全てが、象の足跡において結集に赴き、すなわち、この、大きさとしては、象の足跡が、それらのなかの至高のものと告げ知らされるように、友よ、まさしく、このように、まさに、それらが何であれ、諸々の善なる法（性質）は、それらの全てが、四つの聖なる真理（四聖諦）において結集に赴きます。」',
        source: 'https://suttacentral.net/mn28/jpn/kansai',
      },
      {
        title: '苦諦・雨の中で石を背負う',
        artLabel: '<ruby>苦<rt>く</rt>諦<rt>たい</rt></ruby>',
        subtitles: [
          '「苦」の真理とは何でしょう？いのちの医師であるブッダはこう教えてくれます。',
          '生まれるときの心細さ、老いていく切なさ、病のつらさ、死という別れ、',
          'さらに「求不得（望みが叶わない）」の落胆や「愛別離（大切な人との別れ）」の悲しみ——こうした重荷を「苦」と呼びます。',
        ],
        verse: '相応部56.11（法の輪の転起の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『増一阿含経』25.1の関連パーリ経文）：\n「比丘たちよ、また、まさに、これは、苦しみという聖なる真理です。生もまた、苦しみです。老もまた、苦しみです。病もまた、苦しみです。死もまた、苦しみです。諸々の愛しくないものとの結合（怨憎会）は、苦しみです。諸々の愛しいものとの別離（愛別離）は、苦しみです。すなわち、また、求めるものを得ないなら（求不得）、それもまた、苦しみです。簡略〔の観点〕によって〔説くなら〕、五つの〔心身を構成する〕執取の範疇（五取蘊）は、苦しみです。」',
        source: 'https://suttacentral.net/sn56.11/jpn/kansai',
      },
      {
        title: '苦諦・五本の鎖',
        artLabel: '<ruby>苦<rt>く</rt>諦<rt>たい</rt></ruby>',
        subtitles: [
          'ブッダ医師は「智慧の眼」でさらに深い真実を見抜きました。',
          'その重みは外の出来事だけでなく、自分で荷物をきつく体に縛りつけていることからも生まれるのです。',
          'ごらん、色・受・想・行・識という五本の真っ赤な鎖が、あなたを縛っています。',
          'ブッダはこれを「五取蘊（ごしゅうん）」と呼びました。私たちの心身は燃えさかる炎のようなもの。',
          'この炎を「わたし」だと握りしめて手放さないからこそ、',
          '人生はこれほど熱く重たく感じられるのです。これが苦の真理です。',
        ],
        verse: '相応部56.11（法の輪の転起の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『増一阿含経』25.1の関連パーリ経文）：\n「比丘たちよ、また、まさに、これは、苦しみという聖なる真理です。生もまた、苦しみです。老もまた、苦しみです。病もまた、苦しみです。死もまた、苦しみです。諸々の愛しくないものとの結合（怨憎会）は、苦しみです。諸々の愛しいものとの別離（愛別離）は、苦しみです。すなわち、また、求めるものを得ないなら（求不得）、それもまた、苦しみです。簡略〔の観点〕によって〔説くなら〕、五つの〔心身を構成する〕執取の範疇（五取蘊）は、苦しみです。」',
        source: 'https://suttacentral.net/sn56.11/jpn/kansai',
      },
      {
        title: '集諦・回し車と蝶',
        artLabel: '<ruby>集<rt>じゅ</rt>諦<rt>たい</rt></ruby>',
        subtitles: [
          '「集（原因）」の真理とは何でしょう？ブッダ医師は続けて問いかけます。',
          '子猫よ、どんな力があなたを押し続け、回し車の上で止まれなくしているのかな？',
          '目の前でひらひら舞う、あの蝶が見えるかい？',
          'あれは私たちが必死に追いかける夢や幻——世間の名声や快楽を映しているのです。',
        ],
        verse: '相応部56.11（法の輪の転起の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『増一阿含経』25.1の関連パーリ経文）：\n「比丘たちよ、また、まさに、これは、苦しみの集起という聖なる真理です。すなわち、この、さらなる生存あるものであり、愉悦と貪欲を共具したものであり、そこかしこに愉悦〔の思い〕ある、渇愛です。それは、すなわち、この、欲望の渇愛（欲愛）であり、生存の渇愛（有愛）であり、非生存の渇愛（非有愛）です。」',
        source: 'https://suttacentral.net/sn56.11/jpn/kansai',
      },
      {
        title: '集諦・鎖と虹色の光',
        artLabel: '<ruby>集<rt>じゅ</rt>諦<rt>たい</rt></ruby>',
        subtitles: [
          'ほんとうは、蝶が舞うこと自体に罪はありません。',
          'ブッダが診断した本当の原因は、満たされることのない「渇愛」と執着です。',
          '問題は、私たちの心の側にあります。',
          '心の奥にある乾いた「渇愛」と、つかみ取りたい「欲望」。',
          'この二つが合わさると強い接着剤のようになり、決してつかめない蝶に貼りついてしまいます。',
          '心がいつまでも執着し、手放そうとしないからこそ、',
          'その執着が燃料となって、人生の巨大な歯車を回し続けるのです。',
          'これが集の真理。疲れる輪廻の回し車を回しているのは、ほかならぬ私たち自身なのです。',
        ],
        verse: '相応部56.11（法の輪の転起の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『増一阿含経』25.1の関連パーリ経文）：\n「比丘たちよ、また、まさに、これは、苦しみの集起という聖なる真理です。すなわち、この、さらなる生存あるものであり、愉悦と貪欲を共具したものであり、そこかしこに愉悦〔の思い〕ある、渇愛です。それは、すなわち、この、欲望の渇愛（欲愛）であり、生存の渇愛（有愛）であり、非生存の渇愛（非有愛）です。」',
        source: 'https://suttacentral.net/sn56.11/jpn/kansai',
      },
      {
        title: '回し車の中でひらめく光',
        subtitles: [
          '子猫はハッと気づきました。「およそ生じる性質のものは、すべて滅びる性質のものなのだ！」',
          '苦しみが原因という接着剤から生まれているのなら、',
          'その原因を取り除けば、苦しみはきっと消えていく！子猫はほっとして笑顔になりました。',
        ],
        verse: '相応部56.11（法の輪の転起の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0）：\nまた、そして、この説き明かしが話されているとき、尊者コンダンニャに、〔世俗の〕塵を離れ、〔世俗の〕垢を離れた、法（真理）の眼が生起しました。「それが何であれ、集起の法（性質）であるなら、その全てが、止滅の法（性質）である」と。',
        source: 'https://suttacentral.net/sn56.11/jpn/kansai',
      },
      {
        title: '滅諦・草原と虹',
        artLabel: '<ruby>滅<rt>めつ</rt>諦<rt>たい</rt></ruby>',
        subtitles: [
          '「滅」の真理とは何でしょう？',
          'むやみに追いかけるのをやめ、あの「渇愛」をそっと手放したとき、',
          '心の焦りやほてりは静まり、新しい重荷をつくることもなくなります。',
          'それはいのちが消えることではなく、重い病がすっかり癒えたように、',
          'いのち本来の清らかで健やかな姿へ戻ること——それが「涅槃（ねはん）」なのです。',
        ],
        verse: '相応部56.11（法の輪の転起の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『増一阿含経』25.1の関連パーリ経文）：\n「比丘たちよ、また、まさに、これは、苦しみの止滅という聖なる真理です。すなわち、まさしく、その渇愛の、残りなき離貪と止滅であり、施捨であり、放棄であり、解放であり、〔生存の〕基底なき〔状態〕です。」',
        source: 'https://suttacentral.net/sn56.11/jpn/kansai',
      },
      {
        title: '道諦・象の医師と八つの階段',
        artLabel: '<ruby>道<rt>どう</rt>諦<rt>たい</rt></ruby>',
        subtitles: [
          'どうすれば、その健やかな境地へたどり着けるのでしょう？',
          '象の医師は「八正道（はっしょうどう）」という処方箋をくれました。八つの蓮の階段からなる道です。',
          '正しい見方「正見」を道しるべに、やさしい言葉や正念の練習を重ね、一歩ずつ光へ向かって歩みます。',
          'これこそが、心身を根底から癒やす道——「道」の真理なのです。',
        ],
        verse: '相応部56.11（法の輪の転起の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『増一阿含経』25.1の関連パーリ経文）：\n「比丘たちよ、また、まさに、これは、苦しみの止滅に至る〔実践の〕道という聖なる真理です。まさしく、この、聖なる八つの支分ある道です。それは、すなわち、この、正しい見解であり、正しい思惟であり、正しい言葉であり、正しい行業であり、正しい生き方であり、正しい努力であり、正しい気づきであり、正しい禅定です。」',
        source: 'https://suttacentral.net/sn56.11/jpn/kansai',
      },
      {
        title: '自ら歩む修行の旅',
        subtitles: [
          '四聖諦は知識だけではなく、自分の足で歩んで確かめる旅路です。',
          '苦を知り、渇愛を手放し、安らぎを証し、八正道を育てること。',
          'その歩みをさらに深めるためのシリーズ絵本もご用意しています。',
          '「五蘊」「六処」「十二因縁」「八正道」など、ブッダの教えを一緒にたどってみましょう。',
        ],
        verse: '相応部56.11（法の輪の転起の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第379経対応）：\n「比丘たちよ、わたしに、『これは、苦しみという聖なる真理である』と、過去に聞かれたことなき諸々の法（教え）について、眼が生起し、知恵が生起し、智慧が生起し、明知が生起し、光明が生起しました。」（苦は遍知され、集は捨棄され、滅は実証され、道は修行された）',
        source: 'https://suttacentral.net/sn56.11/jpn/kansai',
      },
      {
        title: '般若波羅蜜多心経',
        highlight: '無苦集滅道。無智亦無得。以無所得故。',
        subtitles: [
          'この癒やしの旅が終わり、「知る・手放す・証す・歩む」の稽古をすべて終えたとき、',
          'ブッダ医師はほほえみながら、「四聖諦」という地図をそっとしまいます。',
          'ほんとうに健やかになったいのちには、もう処方箋はいらないからです。',
          '『般若心経』が唱えるように——「無苦集滅道、無智亦無得、以無所得故」。',
          '背負うべき苦もなく、断ち切るべき渇愛もなく、',
          '追い求める涅槃も、しがみつくべき道もありません。',
          'この地図の一番深い意味は、最後に「地図そのものさえ手放す」ことだったのです。',
          'いのちはもともと何も握りしめず、得るべきものも失うものもないから。',
          'だからこそ失う恐れから解き放たれ、心の底からの自由へ還っていけるのです。',
        ],
        verse: '観自在菩薩。行深般若波羅蜜多時。照見五蘊皆空。度一切苦厄。\n舎利子。色不異空。空不異色。色即是空。空即是色。受想行識。亦復如是。\n舎利子。是諸法空相。不生不滅。不垢不浄。不增不減。是故空中無色。無受想行識。無眼耳鼻舌身意。無色声香味触法。無眼界。乃至無意識界。無無明。亦無無明尽。乃至無老死。亦無老死尽。\n無苦集滅道。無智亦無得。以無所得故。\n菩提薩埵。依般若波羅蜜多故。心無罣礙。無罣礙故。無有恐怖。遠離顛倒夢想。究竟涅槃。\n三世諸仏。依般若波羅蜜多故。得阿耨多羅三藐三菩提。\n故知般若波羅蜜多。是大神咒。是大明咒。是無上咒。是無等等咒。能除一切苦。真実不虚。故説般若波羅蜜多咒。即説咒曰。\n掲諦掲諦。波羅掲諦。波羅僧掲諦。菩提薩婆訶。',
        source: 'https://21dzk.l.u-tokyo.ac.jp/SAT/',
      },
      {
        title: 'あとがき・制作について',
        subtitles: [],
        verse: '本絵本の内容は、初期仏教の『阿含経』およびパーリ経典に基づいて制作しています。\n仏法をより身近に感じていただけるよう、イラストとやさしい言葉で教えの趣旨をお伝えしています。\n絵本の表現は簡潔であるため、原典の深い意味すべてを尽くすことはできません。\nぜひ SuttaCentral（関西パーリ語実習会訳）や東京大学 SAT 大正新脩大蔵経などの原典にも親しみ、ブッダの智慧と慈悲をゆっくり味わっていただければ幸いです。\nこの絵本が、経蔵へと歩み出すきっかけになりますように。',
        source: null,
      },
    ],
  };

  function getLocalizedScenes(baseScenes, lang) {
    const l = normalizeLang(lang);
    const overrides = SCENES_I18N[l];
    if (!overrides) return baseScenes;
    return baseScenes.map((base, idx) => {
      const ov = overrides[idx];
      if (!ov) return base;
      return {
        ...base,
        ...ov,
      };
    });
  }

  return Object.freeze({
    SUPPORTED,
    WIDE_SCALE,
    WIDE_IMAGES,
    normalizeLang,
    resolveLang,
    getSceneArtLabels,
    getUI: lang => UI[normalizeLang(lang)] || UI['zh-Hant'],
    getLocalizedScenes,
  });
})();
