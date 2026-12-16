// Four-language localization & center-locked 3:2 artwork overlay map for Five Aggregates.
// Original 3:2 artwork remains untouched in five-aggregates/book/images/a01.webp..a13.webp.
// Wide 2.42:1 clean plates live in five-aggregates/book/images/wide/a01.jpg..a13.jpg
// (2612x1080 = 1620x1080 exact 3:2 center + 496px seamless left/right wings; scale = 2612 / 1620).
// English sutta quotations: Bhikkhu Sujato via SuttaCentral (CC0 1.0 Public Domain).
// Japanese sutta quotations: 関西パーリ語実習会 via SuttaCentral (CC BY-NC-ND 3.0, verbatim).
window.FIVE_AGGREGATES_I18N = (() => {
  const SUPPORTED = ['zh-Hant', 'zh-Hans', 'en', 'ja'];
  const WIDE_SCALE = 2612 / 1620;
  const WIDE_IMAGES = new Set([
    'a01.webp',
    'a02.webp',
    'a03.webp',
    'a04.webp',
    'a05.webp',
    'a06.webp',
    'a07.webp',
    'a08.webp',
    'a09.webp',
    'a10.webp',
    'a11.webp',
    'a12.webp',
    'a13.webp',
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

  function getWideSrc(imageName) {
    if (!WIDE_IMAGES.has(imageName)) return '';
    if (imageName === 'a05.webp') return 'images/wide/a05-v2.jpg?v=aggregates-seam-2';
    if (imageName === 'a10.webp') return 'images/wide/a10-tone-v2.webp?v=aggregates-labels-tone-1';
    return 'images/wide/' + imageName.replace(/\.webp$/i, '.jpg');
  }

  // Keep original "ICE CREAM" wooden signboard in a02 untouched across all languages (author decision).
  // Positions use the original central 3:2 frame, so the terms stay beside
  // their story objects on iPad as well as the panoramic phone view.
  const AGGREGATE_LABELS = {
    a11: { term: 'form', left: 86, top: 48 },
    a05: { term: 'form', left: 11, top: 44 },
    a02: { term: 'form', left: 10, top: 55 },
    a01: { term: 'feeling', left: 85, top: 34 },
    a12: { term: 'perception', left: 88, top: 44, enLeft: 91, enSize: 3.2 },
    a04: { term: 'choices', left: 82, top: 27, size: 5, enSize: 2.6 },
    a13: { term: 'consciousness', left: 48, top: 29, enSize: 2 },
  };
  const AGGREGATE_TERMS = {
    'zh-Hant': { form: '色', feeling: '受', perception: '想', choices: '行', consciousness: '識' },
    'zh-Hans': { form: '色', feeling: '受', perception: '想', choices: '行', consciousness: '识' },
    en: { form: 'Form', feeling: 'Feeling', perception: 'Perception', choices: 'Choices', consciousness: 'Consciousness' },
    ja: {
      form: '<ruby>色<rt>しき</rt></ruby>',
      feeling: '<ruby>受<rt>じゅ</rt></ruby>',
      perception: '<ruby>想<rt>そう</rt></ruby>',
      choices: '<ruby>行<rt>ぎょう</rt></ruby>',
      consciousness: '<ruby>識<rt>しき</rt></ruby>',
    },
  };
  function getSceneArtLabels(sceneKey, lang) {
    const label = AGGREGATE_LABELS[sceneKey];
    if (!label) return [];
    const l = normalizeLang(lang);
    return [{
      kind: 'aggregate',
      term: label.term,
      left: l === 'en' ? (label.enLeft || label.left) : label.left,
      top: label.top,
      size: l === 'en' ? (label.enSize || 4) : (label.size || 6),
      html: AGGREGATE_TERMS[l][label.term],
    }];
  }

  const UI = {
    'zh-Hant': {
      docTitle: '五陰篇｜SutraZen 翻頁繪本',
      h1: '五陰篇翻頁繪本',
      backPortrait: '‹ 五陰篇導讀',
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
      summaryAria: '星空總結',
      heartAria: '心經直書，從右往左讀，可橫向捲動',
    },
    'zh-Hans': {
      docTitle: '五阴篇｜SutraZen 翻页绘本',
      h1: '五阴篇翻页绘本',
      backPortrait: '‹ 五阴篇导读',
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
      summaryAria: '星空总结',
      heartAria: '心经直书，从右往左读，可横向滚动',
    },
    en: {
      docTitle: 'The Five Aggregates | SutraZen Picture Book',
      h1: 'The Five Aggregates Picture Book',
      backPortrait: '‹ Five Aggregates Guide',
      backLandscape: '‹ Guide',
      brand: 'SutraZen · Dharma Picture Book',
      prev: 'Prev',
      next: 'Next',
      contents: 'Scenes ▾',
      scenePrefix: (n, t) => `Scene ${n} · ${t}`,
      pagePos: (i, n) => `${i} / ${n}`,
      openVerse: 'Scripture',
      close: 'Close',
      sourceLink: 'Read Canonical Source',
      readOriginal: 'Original Sutta',
      backMap: 'Practice Map',
      hint: 'Swipe left or right, or use arrow keys to turn pages.',
      summaryAria: 'Starry Sky Summary',
      heartAria: 'Heart Sutra text, scrollable',
    },
    ja: {
      docTitle: '五蘊篇｜SutraZen 絵本リーダー',
      h1: '五蘊篇 絵本リーダー',
      backPortrait: '‹ 五蘊篇ガイド',
      backLandscape: '‹ 解説へ',
      brand: 'SutraZen · 仏法絵本',
      prev: '前へ',
      next: '次へ',
      contents: '目次 ▾',
      scenePrefix: (n, t) => `第${n}幕 · ${t}`,
      pagePos: (i, n) => `${i} / ${n} 頁`,
      openVerse: '本頁の経文',
      close: '閉じる',
      sourceLink: '原典・出典を見る',
      readOriginal: '原典を読む',
      backMap: '修行マップへ',
      hint: '左右にスワイプするか、矢印キーでページをめくれます。',
      summaryAria: '星空のまとめ',
      heartAria: '般若心経の縦書き、右から左へ横スクロールして読めます',
    },
  };

  const SN22_79_EN = 'https://suttacentral.net/sn22.79/en/sujato';
  const SN22_56_EN = 'https://suttacentral.net/sn22.56/en/sujato';
  const SN22_79_JA = 'https://suttacentral.net/sn22.79/jpn/kansai';
  const SN22_56_JA = 'https://suttacentral.net/sn22.56/jpn/kansai';
  const SAT_JA = 'https://21dzk.l.u-tokyo.ac.jp/SAT/';

  const HEART_EN =
    'When the Bodhisattva Avalokiteśvara was practicing the deep Perfection of Wisdom, he illuminated the five aggregates and saw that they are all empty, thus crossing beyond all suffering and distress.\n' +
    'Śāriputra, form does not differ from emptiness; emptiness does not differ from form. Form is emptiness; emptiness is form. Feeling, perception, choices, and consciousness are also like this.\n' +
    'Śāriputra, all phenomena have the mark of emptiness: not arising, not ceasing; not stained, not pure; not increasing, not decreasing. Therefore in emptiness there is no form, no feeling, perception, choices, or consciousness; no eye, ear, nose, tongue, body, or mind; no form, sound, smell, taste, touch, or mental object; no realm of the eye, up to no realm of mind-consciousness; no ignorance and no ending of ignorance, up to no aging and death and no ending of aging and death; no suffering, origin, cessation, or path; no knowledge and no attainment. With nothing to attain,\n' +
    'the Bodhisattva relies on the Perfection of Wisdom, and the mind has no hindrance. Without hindrance, there is no fear; far beyond upside-down dreams, reaching ultimate Nirvāṇa.\n' +
    'All Buddhas of the three times rely on the Perfection of Wisdom and attain unsurpassed, complete awakening.\n' +
    'Therefore know that the Perfection of Wisdom is the great mantra, the radiant mantra, the unsurpassed mantra, the unequaled mantra, able to relieve all suffering—true and not false. So proclaim the mantra of the Perfection of Wisdom:\n' +
    'Gate, gate, pāragate, pārasaṃgate, bodhi svāhā.';

  const HEART_EN_HIGHLIGHT =
    'he illuminated the five aggregates and saw that they are all empty, thus crossing beyond all suffering and distress.\n' +
    'Śāriputra, form does not differ from emptiness; emptiness does not differ from form. Form is emptiness; emptiness is form. Feeling, perception, choices, and consciousness are also like this.';

  const HEART_ZH_HANS =
    '观自在菩萨。行深般若波罗蜜多时。\n' +
    '照见五蕴皆空。度一切苦厄。\n' +
    '舍利子。色不异空。空不异色。色即是空。空即是色。受想行识。亦复如是。\n' +
    '舍利子。是诸法空相。不生不灭。不垢不净。不增不减。\n' +
    '是故空中无色。无受想行识。无眼耳鼻舌身意。无色声香味触法。无眼界。乃至无意识界。无无明。亦无无明尽。乃至无老死。亦无老死尽。无苦集灭道。无智亦无得。以无所得故。\n' +
    '菩提萨埵。依般若波罗蜜多故。心无挂碍。无挂碍故。无有恐怖。远离颠倒梦想。究竟涅槃。\n' +
    '三世诸佛。依般若波罗蜜多故。得阿耨多罗三藐三菩提。\n' +
    '故知般若波罗蜜多。是大神咒。是大明咒。是无上咒。是无等等咒。能除一切苦。真实不虚。\n' +
    '故说般若波罗蜜多咒。即说咒曰。揭谛揭谛。波罗揭谛。波罗僧揭谛。菩提萨婆诃。';

  const HEART_ZH_HANS_HIGHLIGHT =
    '照见五蕴皆空。度一切苦厄。\n' +
    '舍利子。色不异空。空不异色。色即是空。空即是色。受想行识。亦复如是。';

  const HEART_JA =
    '観自在菩薩。行深般若波羅蜜多時。\n' +
    '照見五蘊皆空。度一切苦厄。\n' +
    '舎利子。色不異空。空不異色。色即是空。空即是色。受想行識。亦復如是。\n' +
    '舎利子。是諸法空相。不生不滅。不垢不浄。不増不減。\n' +
    '是故空中無色。無受想行識。無眼耳鼻舌身意。無色声香味触法。無眼界。乃至無意識界。無無明。亦無無明尽。乃至無老死。亦無老死尽。無苦集滅道。無智亦無得。以無所得故。\n' +
    '菩提薩埵。依般若波羅蜜多故。心無罣礙。無罣礙故。無有恐怖。遠離顛倒夢想。究竟涅槃。\n' +
    '三世諸仏。依般若波羅蜜多故。得阿耨多羅三藐三菩提。\n' +
    '故知般若波羅蜜多。是大神咒。是大明咒。是無上咒。是無等等咒。能除一切苦。真実不虚。\n' +
    '故説般若波羅蜜多咒。即説咒曰。掲諦掲諦。波羅掲諦。波羅僧掲諦。菩提薩婆訶。';

  const HEART_JA_HIGHLIGHT =
    '照見五蘊皆空。度一切苦厄。\n' +
    '舎利子。色不異空。空不異色。色即是空。空即是色。受想行識。亦復如是。';

  // Exact 16-scene / 54-page localized script matching the canonical zh-Hant structure 1:1.
  const SCENES_I18N = {
    'zh-Hans': [
      {
        title: '片头・我是谁？',
        pages: [
          {
            caption:
              '你是否也曾问过自己：\n「我是谁？」\n「为什么有时快乐、有时痛苦？」\n「为什么我的心总是那么复杂、难以掌握？」\n在这个世界上，我们经历无数情绪、变化与烦恼。\n忧伤、焦虑、失望等情绪，让我们想逃离。\n佛陀早就看见这一切，\n他教导我们，痛苦其实来自于对「我」的误解。\n这本小小的绘本，\n将用日常生活的故事、佛陀的经文，\n带你慢慢看清，\n这个「我」，是怎么组成的；\n又该如何放下，走向真正的自由。',
            verse: '',
            source: '',
          },
        ],
      },
      {
        title: '树下说法・五受阴',
        alt: '穿袈裟的小猫在月夜树下说法',
        pages: [
          {
            caption: '佛陀对比丘们说：「有五种受阴，哪五种呢？',
            verse: '尔时，世尊告诸比丘：有五受阴。云何为五？',
            source: '../#sa46',
          },
          {
            caption: '色受阴、受受阴、想受阴、行受阴和识受阴。',
            verse: '色受阴，受、想、行、识受阴。',
            source: '../#sa46',
          },
        ],
      },
      {
        title: '宿命神通・三格小猫',
        alt: '三格小猫分别合掌、穿日常衣服和太空装',
        pages: [
          {
            caption: '如果拥有宿命神通的修行人，了解自己过去的种种生命，',
            verse: '若沙门、婆罗门以宿命智自识种种宿命，',
            source: '../#sa46',
          },
          {
            caption: '那么他们所知道的过去、现在和未来的生命经历，\n都是在这五受阴中经历的。',
            verse: '已识、当识、今识，皆于此五受阴已识、当识、今识。',
            source: '../#sa46',
          },
          {
            caption: '过去的色、受、想、行、识、就是这样的。',
            verse: '我过去所经如是色、如是受、如是想、如是行、如是识。',
            source: '../#sa46',
          },
        ],
      },
      {
        title: '色・小猫与四大',
        alt: '小猫坐在地球上，周围有石头、水波、火焰与风云',
        pages: [
          {
            caption: '什么是「色」？',
            verse: '云何色如实知？',
            source: '../#sa41',
          },
          {
            caption: '就是由地、水、火、风，四大与四大所组成的，',
            verse: '诸所有色，一切四大及四大造色，是名色，如是色如实知。',
            source: '../#sa41',
          },
          {
            caption: '可看到，可听到，可闻到，可尝到，可触到的一切。',
            verse: '诸所有色，一切四大及四大造色，是名色，如是色如实知。',
            source: '../#sa41',
          },
        ],
      },
      {
        title: '色受阴・雨中撑伞',
        alt: '小猫撑伞走过暴雨',
        pages: [
          {
            caption: '凡是能被阻碍、能被分割的，称为「色受阴」。',
            verse: '若可阂、可分，是名色受阴。',
            source: '../#sa46',
          },
          {
            caption: '例如被手、石头、棍棒、刀子、冷热、饥渴、\n蚊虫叮咬、风雨等所触，这些都是色受阴的特性。',
            verse: '指所阂，若手、若石、若杖、若刀、若冷、若暖、若渴、若饥、\n若蚊虻诸毒虫、风雨触，是名触阂，是故，阂是色受阴；',
            source: '../#sa46',
          },
          {
            caption: '因此，「色受阴」是无常、痛苦、会变化的。',
            verse: '复以此色受阴是无常、苦、变易法。',
            source: '../#sa46',
          },
        ],
      },
      {
        title: '色受阴・冰淇淋掉落',
        alt: '小猫的冰淇淋掉在地上',
        pages: [
          { caption: '我们的身体，会被蚊子咬、被雨淋湿，会冷、会热，也会生病。', verse: '', source: '' },
          { caption: '甚至连你喜欢的东西，也会被风吹走、摔坏、融化...', verse: '', source: '' },
          { caption: '佛陀说：这些会改变、会坏掉的东西，就叫做「色受阴」。', verse: '', source: '' },
          { caption: '这些东西从来不稳固，无常，也常常带来苦。', verse: '', source: '' },
        ],
      },
      {
        title: '受受阴・草地上的猫群',
        alt: '草地上的五只猫',
        pages: [
          {
            caption: '各种感觉是「受受阴」，感觉痛苦、快乐、\n既不苦也不乐，这些都是「受受阴」的表现。',
            verse: '诸觉相是受受阴，何所觉？觉苦、觉乐、觉不苦不乐，是故，名觉相是受受阴；',
            source: '../#sa46',
          },
          {
            caption: '痛苦和快乐的感受都不会永久不变，\n因此，「受受阴」也是无常、痛苦、会变化的。',
            verse: '复以此受受阴是无常、苦、变易法。',
            source: '../#sa46',
          },
        ],
      },
      {
        title: '想受阴・同一片云的两种看法',
        alt: '树下两只小猫看见白云与乌云',
        pages: [
          {
            caption: '各种想法是「想受阴」，无论是少量、多量、无量的想法，\n或是认为一切皆无，这些都是「想受阴」的表现。',
            verse: '诸想是想受阴，何所想？少想、多想、无量想，都无所有，作无所有想，是故，名想受阴；',
            source: '../#sa46',
          },
          {
            caption: '因此，「想受阴」也是无常、痛苦、会变化的。',
            verse: '复以此想受阴是无常、苦、变易法。',
            source: '../#sa46',
          },
          {
            caption: '「想」就是取相。像是心里在帮我们贴标签。',
            verse: '阿毘达磨俱舍论卷第四：想谓于境取差别相。\n阿毘达磨品类足论卷第一：想云何？谓取像性。此有三种，谓小想、大想、无量想。',
            source: '../#treatises',
          },
          {
            caption: '我们依照过去的经验、记忆，把东西分类，就是取相。\n这是树，那朵花是红色的，听到的声音是妈妈在叫我。',
            verse: '',
            source: '',
          },
          {
            caption: '小猫咪看到天空飘来一片云。他说：「这像棉花糖！」\n但朋友说：「才不是，那是暴风雨要来了！」',
            verse: '',
            source: '',
          },
          {
            caption: '原来，我们的心习惯给东西贴标签，就是「想受阴」。\n感受到，就说「这是什么」、「那是好」、「那是坏」。',
            verse: '',
            source: '',
          },
          {
            caption: '想受阴是无常，想法会变，今天喜欢的，明天可能不喜欢。\n想受阴是苦，想太多会烦恼，想错了会后悔。',
            verse: '',
            source: '',
          },
          {
            caption: '「想受阴」会变异，想法常常不由自主。会被外界影响。\n例如云不断改变形状，我们也会被其他人的想法影响。',
            verse: '',
            source: '',
          },
        ],
      },
      {
        title: '行受阴・控制台',
        alt: '小猫坐在有四面屏幕的控制台前',
        pages: [
          {
            caption: '各种造作是「行受阴」，对色、受、想、行、识的造作，\n都是「行受阴」的表现。',
            verse: '为作相是行受阴，何所为作？于色为作；于受、想、行、识为作，是故，为作相是行受阴；',
            source: '../#sa46',
          },
          {
            caption: '因此，「行受阴」也是无常、痛苦、会变化的。',
            verse: '复以此行受阴是无常、苦、变易法。',
            source: '../#sa46',
          },
          {
            caption: '我们的内心就像是一个控制台，生气时按下「吵架」的按钮。\n想逃避按下「躲起来」的开关、想掌控就转动「计划」的旋钮。',
            verse: '',
            source: '',
          },
          {
            caption: '行受阴，是心的造作，推动着我们去做、去说、去烦恼。',
            verse: '',
            source: '',
          },
          {
            caption: '但原本勇敢的心，突然退缩；或坚定的决定，忽然动摇。\n所以「行受阴」，也是无常，痛苦，会变易的。',
            verse: '',
            source: '',
          },
        ],
      },
      {
        title: '识受阴・厨房做蛋糕',
        alt: '小猫和妈妈在厨房做蛋糕',
        pages: [
          {
            caption: '各种识别是「识受阴」，识别色、声、香、味、触、法，\n这些都是「识受阴」的表现。',
            verse: '别知相是识受阴，何所识？识色，识声、香、味、触、法，是故，名识受阴；',
            source: '../#sa46',
          },
          {
            caption: '因此，「识受阴」也是无常、痛苦、会变化的。',
            verse: '复以此识受阴，是无常、苦、变易法。',
            source: '../#sa46',
          },
          {
            caption: '小猫问：「我怎么知道那是蛋糕？」\n妈妈说：「你眼睛看见，鼻子闻到，心就说：我知道！」',
            verse: '',
            source: '',
          },
          {
            caption: '小猫问：「那我怎么知道什么是好？什么是坏？」\n妈妈说：「那是你的『识』在判断。」',
            verse: '',
            source: '',
          },
          {
            caption: '有了「识受阴」在识别，「想受阴」才能取相贴标签。\n我们根据这些感官资讯下判断，再延伸出喜欢或讨厌。',
            verse: '',
            source: '',
          },
          {
            caption: '但我们对看到的色，听到的声，闻到的香，尝到的味，摸到的触，\n意识到的法，所知道的不一定准确，也可能一直在改变。',
            verse: '',
            source: '',
          },
          {
            caption: '什么都不懂的孩子转变为知道很多的成人，\n有时带来的是烦恼。',
            verse: '',
            source: '',
          },
        ],
      },
      {
        title: '观五受阴・拉纸箱',
        alt: '小猫拉着三个纸箱',
        pages: [
          {
            caption: '我们对色受阴这样学习：「我现在被色所束缚，\n过去也曾被色所束缚，就像现在一样。」',
            verse: '诸比丘！彼多闻圣弟子于此色受阴作如是学：『我今为现在彼色所食，\n过去世已曾为色所食，如今现在。』',
            source: '../#sa46',
          },
          {
            caption: '进一步思考：「如果我继续贪爱未来的色，\n将来也会被色所束缚，就像现在一样。」',
            verse: '复作是念：「我今为现在色所食，我若复乐著未来色者，当复为彼色所食，如今现在。」',
            source: '../#sa46',
          },
          {
            caption: '了解这些后，不再执著过去的色，不再贪爱未来的色，\n对现在的色生起厌离、舍离欲望、灭除烦恼，走向解脱。',
            verse: '作如是知已，不愿过去色，不乐著未来色，于现在色生厌、离欲、灭患，向灭。',
            source: '../#sa46',
          },
          {
            caption: '对受、想、行、识受阴也这样学习：我现在被识所束缚，\n过去也曾被识所束缚，就像现在一样；',
            verse: '多闻圣弟子于此受……想……行……识受阴作如是学：\n我今现在为现在识所食，于过去世已曾为识所食，如今现在；',
            source: '../#sa46',
          },
          {
            caption: '我现在被识所束缚，如果我继续贪爱未来的识，\n将来也会被识所束缚，就像现在一样。',
            verse: '我今已为现在识所食，若复乐著未来识者，亦当复为彼识所食，如今现在。',
            source: '../#sa46',
          },
        ],
      },
      {
        title: '放下束缚・晴天散步',
        alt: '小猫在阳光下散步',
        pages: [
          {
            caption: '了解这些后，不再执著过去的识，不再贪爱未来的识，\n对现在的识生起厌离、舍离欲望、灭除烦恼，走向解脱，\n使其灭而不增，退而不进，灭而不起，舍而不取。',
            verse: '如是知已，不愿过去识，不乐未来识，于现在识生厌、离欲、灭患，向灭，\n灭而不增，退而不进，灭而不起，舍而不取。',
            source: '../#sa46',
          },
          {
            caption: '什么是灭而不增？色的灭而不增；受、想、行、识的灭而不增。\n什么是退而不进？色的退而不进；受、想、行、识的退而不进。',
            verse: '于何灭而不增？色灭而不增；受、想、行、识灭而不增。\n于何退而不进？色退而不进；受、想、行、识退而不进。',
            source: '../#sa46',
          },
          {
            caption: '什么是灭而不起？色的灭而不起；受、想、行、识的灭而不起。\n什么是舍而不取？色的舍而不取；受、想、行、识的舍而不取。',
            verse: '于何灭而不起？色灭而不起；受、想、行、识灭而不起。\n于何舍而不取？色舍而不取；受、想、行、识舍而不取。',
            source: '../#sa46',
          },
        ],
      },
      {
        title: '证得涅槃・日照下盘坐',
        alt: '小猫在阳光下闭眼盘坐',
        pages: [
          {
            caption: '灭而不再增长，安住在寂静的解脱中；\n退去不再前进，安住在止息之中；',
            verse: '灭而不增，寂灭而住；退而不进，寂退而住；',
            source: '../#sa46',
          },
          {
            caption: '灭尽不再生起，安住于究竟的灭尽中；\n舍弃不再执取，不再产生任何执著；',
            verse: '灭而不起，寂灭而住；舍而不取，不生系著；',
            source: '../#sa46',
          },
          {
            caption: '没有任何执著时，便亲身体证涅槃，内心明白：',
            verse: '不系著已，自觉涅槃：',
            source: '../#sa46',
          },
          {
            caption: '我的生死轮回已经结束，清净的修行已圆满，\n该做的都已完成，我已经确知：不会再有来生了。',
            verse: '我生已尽，梵行已立，所作已作，自知不受后有。',
            source: '../#sa46',
          },
        ],
      },
      {
        title: '星空总结・五受阴与放下',
        alt: '有星星、月亮和行星的夜空',
        pages: [{ caption: '', verse: '', source: '' }],
        summary: [
          '色受阴：是我们的身体，以及与我们互动的物质世界。\n受受阴：是我们对外在世界产生的感受。\n想受阴：是取相，类似我们给事物贴上标签。\n行受阴：是推动我们说话、行动与情绪反应的内在动力。\n识受阴：是我们对世界的认知与判断。',
          '佛陀不是要我们逃避五阴，\n而是带我们看清楚，\n苦，不是因为世界不好，\n而是我们紧紧抓住那些本来就会变的东西。\n当我们学会放下，\n就会发现，真正的自由与安稳。',
        ],
      },
      {
        title: '般若波罗蜜多心经',
        pages: [
          { caption: '《心经》里所说的「五蕴」，就是本经提到的「五阴」。', verse: '', source: '' },
          { caption: '如今读完这部经文，再回头读《心经》，是否感受又多了一些呢？', verse: '', source: '' },
        ],
        heart: HEART_ZH_HANS,
        highlight: HEART_ZH_HANS_HIGHLIGHT,
      },
      {
        title: '片尾・制作说明',
        pages: [
          {
            caption:
              '本绘本所呈现的内容，系根据《杂阿含经》第46经所制作。\n\n为了让读者更亲近佛法，我们以图文并茂的方式，用白话语言说明经意。\n\n然而，绘本的诠释难免简略，无法完全涵盖原经的深义。\n\n我们诚挚地鼓励读者参阅原经文，细细品味佛陀的智慧与慈悲，\n\n也希望这本绘本能成为您走入经藏的起点。',
            verse: '',
            source: '../#sa46',
          },
        ],
      },
    ],
    en: [
      {
        title: 'Prologue · Who Am I?',
        pages: [
          {
            caption:
              'Have you ever asked yourself:\n“Who am I?”\n“Why am I sometimes happy, and sometimes in pain?”\n“Why is my mind so tangled and hard to hold steady?”\nIn this world we ride endless waves of emotion, change, and worry.\nSorrow, anxiety, and disappointment often make us want to run away.\nThe Buddha saw all of this long ago.\nHe taught that suffering actually springs from misunderstanding what “I” is.\nThrough everyday stories and the Buddha’s own words,\nthis little picture book will gently help you see\nhow this “I” is put together—\nand how letting go opens the way to true freedom.',
            verse: '',
            source: '',
          },
        ],
      },
      {
        title: 'Under the Moonlit Tree · The Five Grasping Aggregates',
        alt: 'A monk kitten in robes teaching four kittens beneath a moonlit tree.',
        pages: [
          {
            caption: 'The Buddha spoke to the mendicants: “There are five grasping aggregates. What five?',
            verse: 'SN 22.56 (SuttaCentral · Bhikkhu Sujato, CC0 · related Pāli text; Chinese source SA 46):\n“Mendicants, there are these five grasping aggregates. What five?”',
            source: SN22_56_EN,
          },
          {
            caption: 'Form, feeling, perception, choices, and consciousness.”',
            verse: 'SN 22.56 (SuttaCentral · Bhikkhu Sujato, CC0 · related Pāli text; Chinese source SA 46):\n“The grasping aggregates of form, feeling, perception, choices, and consciousness.”',
            source: SN22_56_EN,
          },
        ],
      },
      {
        title: 'Recollecting Past Lives · Three Panels',
        alt: 'Three panels showing a praying monk kitten, a kitten in everyday clothes, and a grey cat in a spacesuit.',
        pages: [
          {
            caption: 'When a spiritual practitioner remembers many kinds of past lives,',
            verse: 'SN 22.79 (Bitable · Bhikkhu Sujato, SuttaCentral CC0 · parallel to SA 46):\n“Mendicants, whatever ascetics and brahmins recollect many kinds of past lives,”',
            source: SN22_79_EN,
          },
          {
            caption: 'all the past, present, and future lives they know\nare experienced right within these five grasping aggregates.',
            verse: 'SN 22.79 (Bhikkhu Sujato, SuttaCentral CC0 · parallel to SA 46):\n“all recollect the five grasping aggregates, or one of them. What five?”',
            source: SN22_79_EN,
          },
          {
            caption: '“I had such form, such feeling, such perception, such choices, and such consciousness.”',
            verse: 'SN 22.79 (Bhikkhu Sujato, SuttaCentral CC0 · parallel to SA 46):\n“‘I had such form in the past.’ Recollecting thus, it’s only form that they recollect. ‘I had such feeling … perception … choices … consciousness in the past.’ Recollecting thus, it’s only consciousness that they recollect.”',
            source: SN22_79_EN,
          },
        ],
      },
      {
        title: 'Form · The Kitten and the Four Elements',
        alt: 'A kitten sitting on Earth surrounded by rocks, water waves, wind clouds, and fire.',
        pages: [
          {
            caption: 'What is “form”?',
            verse: 'SN 22.56 (Rounds of the Grasping Aggregates · Bhikkhu Sujato, SuttaCentral CC0 · parallel to SA 41):\n“And what is form?”',
            source: SN22_56_EN,
          },
          {
            caption: 'It is the four great elements—earth, water, fire, and wind—and everything made from them,',
            verse: 'SN 22.56 (Bhikkhu Sujato, SuttaCentral CC0 · parallel to SA 41):\n“The four principal states, and form derived from the four principal states. This is called form.”',
            source: SN22_56_EN,
          },
          {
            caption: 'everything we can see, hear, smell, taste, and touch.',
            verse: 'SN 22.56 (Bhikkhu Sujato, SuttaCentral CC0 · parallel to SA 41):\n“The four principal states, and form derived from the four principal states. This is called form.”',
            source: SN22_56_EN,
          },
        ],
      },
      {
        title: 'Form Aggregate · Walking Through the Storm',
        alt: 'A monk kitten holding a yellow umbrella while walking through rain, stones, sticks, and mosquitoes.',
        pages: [
          {
            caption: 'Whatever can be struck, obstructed, and worn down is called the grasping aggregate of “form.”',
            verse: 'SN 22.79 (Bhikkhu Sujato, SuttaCentral CC0 · parallel to SA 46):\n“And why do you call it form? It’s deformed; that’s why it’s called ‘form’.”',
            source: SN22_79_EN,
          },
          {
            caption: 'Hands, stones, sticks, knives, cold and heat, hunger and thirst,\nmosquito bites, wind and rain—all these show how fragile form is.',
            verse: 'SN 22.79 (Bhikkhu Sujato, SuttaCentral CC0 · parallel to SA 46):\n“Deformed by what? Deformed by cold, heat, hunger, and thirst, and deformed by the touch of flies, mosquitoes, wind, sun, and reptiles. It’s deformed; that’s why it’s called ‘form’.”',
            source: SN22_79_EN,
          },
          {
            caption: 'That is why form is impermanent, bound up with suffering, and always subject to change.',
            verse: 'SN 22.79 (Bhikkhu Sujato, SuttaCentral CC0 · parallel to SA 46):\n“Is form permanent or impermanent?” “Impermanent, sir.” “But if it’s impermanent, is it suffering or happiness?” “Suffering, sir.” “It’s impermanent, suffering, and perishable.”',
            source: SN22_79_EN,
          },
        ],
      },
      {
        title: 'Form Aggregate · The Dropped Ice Cream',
        alt: 'A crying kitten standing beside a dropped ice cream cone in front of an ice cream cart.',
        pages: [
          { caption: 'Our bodies get bitten by mosquitoes, soaked by rain, too cold or too hot, and sometimes fall ill.', verse: '', source: '' },
          { caption: 'Even our favorite things get blown away by the wind, dropped, broken, or melted…', verse: '', source: '' },
          { caption: 'The Buddha says: everything that changes and falls apart belongs to the grasping aggregate of form.', verse: '', source: '' },
          { caption: 'None of it stays solid forever—it is impermanent, and clinging to it often brings pain.', verse: '', source: '' },
        ],
      },
      {
        title: 'Feeling Aggregate · Five Cats in the Meadow',
        alt: 'Five cats with different moods sitting on a grassy hill under twilight stars.',
        pages: [
          {
            caption: 'Every sensation we experience is “feeling”—painful, pleasant,\nor neither painful nor pleasant.',
            verse: 'SN 22.79 (Bhikkhu Sujato, SuttaCentral CC0 · parallel to SA 46):\n“And why do you call it feeling? It feels; that’s why it’s called ‘feeling’. And what does it feel? It feels pleasure, pain, and neutral. It feels; that’s why it’s called ‘feeling’.”',
            source: SN22_79_EN,
          },
          {
            caption: 'Neither pleasant nor painful feelings last forever.\nSo feeling, too, is impermanent, unsatisfactory, and always changing.',
            verse: 'SN 22.79 (Bhikkhu Sujato, SuttaCentral CC0 · parallel to SA 46):\n“Feeling is impermanent, suffering, and perishable.”',
            source: SN22_79_EN,
          },
        ],
      },
      {
        title: 'Perception Aggregate · Two Ways of Seeing One Cloud',
        alt: 'Two kittens under a tree looking up at a fluffy white cloud and a dark storm cloud.',
        pages: [
          {
            caption: 'Recognizing and naming things is “perception”—whether narrow, wide, boundless,\nor perceiving nothing at all.',
            verse: 'SN 22.79 (Bhikkhu Sujato, SuttaCentral CC0 · parallel to SA 46):\n“And why do you call it perception? It perceives; that’s why it’s called ‘perception’. And what does it perceive? It perceives blue, yellow, red, and white. It perceives; that’s why it’s called ‘perception’.”',
            source: SN22_79_EN,
          },
          {
            caption: 'So perception, too, is impermanent, bound up with suffering, and subject to change.',
            verse: 'SN 22.79 (Bhikkhu Sujato, SuttaCentral CC0 · parallel to SA 46):\n“Perception is impermanent, suffering, and perishable.”',
            source: SN22_79_EN,
          },
          {
            caption: '“Perception” means grasping distinguishing marks—like the mind sticking labels on everything.',
            verse: 'Abhidharmakośa (Ch. 4): Perception is grasping the distinguishing features of an object.\nPrakaraṇapāda (Ch. 1): What is perception? The capacity to grasp signs—limited, expansive, or immeasurable.',
            source: '../#treatises',
          },
          {
            caption: 'Drawing on past experience and memory, we sort everything we meet:\n“That’s a tree,” “That flower is red,” “That voice is Mom calling me.”',
            verse: '',
            source: '',
          },
          {
            caption: 'A kitten spotted a cloud drifting overhead. “It looks like cotton candy!” he smiled.\n“No way,” said his friend, “a thunderstorm is coming!”',
            verse: '',
            source: '',
          },
          {
            caption: 'That habit of sticking labels on experience is “perception.”\nThe moment we sense something, the mind says, “That’s this,” “That’s good,” or “That’s bad.”',
            verse: '',
            source: '',
          },
          {
            caption: 'Perception is impermanent—what we love today may feel different tomorrow.\nIt brings suffering—overthinking brings worry, and misjudging brings regret.',
            verse: '',
            source: '',
          },
          {
            caption: 'Perception shifts on its own and is easily swayed from outside—\njust as clouds reshape in the wind, our views change with the opinions around us.',
            verse: '',
            source: '',
          },
        ],
      },
      {
        title: 'Choices Aggregate · The Control Console',
        alt: 'A kitten wearing headphones meditating in front of a four-screen control console.',
        pages: [
          {
            caption: 'Intentional shaping is “choices”—the active impulses that shape\nform, feeling, perception, choices, and consciousness.',
            verse: 'SN 22.79 (Bhikkhu Sujato, SuttaCentral CC0 · parallel to SA 46):\n“And why do you call them choices? Choices produce conditioned phenomena; that’s why they’re called ‘choices’. Form is a conditioned phenomenon; choices are what make it into form. Feeling … perception … choices … consciousness is a conditioned phenomenon; choices are what make it into consciousness.”',
            source: SN22_79_EN,
          },
          {
            caption: 'So choices, too, are impermanent, bound up with suffering, and subject to change.',
            verse: 'SN 22.79 (Bhikkhu Sujato, SuttaCentral CC0 · parallel to SA 46):\n“Choices are impermanent, suffering, and perishable.”',
            source: SN22_79_EN,
          },
          {
            caption: 'Our mind is like a control console: when angry, we smash the “Argue” button;\nwhen afraid, we flip the “Hide” switch; when anxious, we twist the “Control” dial.',
            verse: '',
            source: '',
          },
          {
            caption: 'Choices are the mind’s inner drives—pushing us to act, speak, and stir up worry.',
            verse: '',
            source: '',
          },
          {
            caption: 'Yet a brave heart suddenly hesitates, and a firm resolve begins to waver.\nSo choices, too, are impermanent, unsatisfactory, and ever-changing.',
            verse: '',
            source: '',
          },
        ],
      },
      {
        title: 'Consciousness Aggregate · Baking in the Kitchen',
        alt: 'A kitten with a bow and mom baking a cake together in a sunlit kitchen.',
        pages: [
          {
            caption: 'Knowing and discerning is “consciousness”—becoming aware of\nsights, sounds, smells, tastes, touches, and thoughts.',
            verse: 'SN 22.79 (Bhikkhu Sujato, SuttaCentral CC0 · parallel to SA 46):\n“And why do you call it consciousness? It cognizes; that’s why it’s called ‘consciousness’. And what does it cognize? It cognizes sour, bitter, pungent, sweet, hot, mild, salty, and bland. It cognizes; that’s why it’s called ‘consciousness’.”',
            source: SN22_79_EN,
          },
          {
            caption: 'So consciousness, too, is impermanent, bound up with suffering, and subject to change.',
            verse: 'SN 22.79 (Bhikkhu Sujato, SuttaCentral CC0 · parallel to SA 46):\n“Consciousness is impermanent, suffering, and perishable.”',
            source: SN22_79_EN,
          },
          {
            caption: 'The kitten asked, “How do I know that’s a cake?”\nMom smiled: “Your eyes see it, your nose smells it, and your mind says: I know!”',
            verse: '',
            source: '',
          },
          {
            caption: 'The kitten asked, “Then how do I know what’s good and what’s bad?”\nMom answered, “That’s your consciousness discerning and weighing things.”',
            verse: '',
            source: '',
          },
          {
            caption: 'With consciousness registering experience, perception can attach labels.\nFrom sensory impressions we form judgments—and soon likes and dislikes follow.',
            verse: '',
            source: '',
          },
          {
            caption: 'Yet what we know through sights, sounds, smells, tastes, touches, and thoughts\nis not always accurate, and it keeps shifting from moment to moment.',
            verse: '',
            source: '',
          },
          {
            caption: 'Growing from a carefree child into an adult who knows so much\nsometimes only brings more worries.',
            verse: '',
            source: '',
          },
        ],
      },
      {
        title: 'Seeing Through the Five Aggregates · Pulling Heavy Boxes',
        alt: 'A weary kitten pulling a wagon loaded with three heavy cardboard boxes.',
        pages: [
          {
            caption: 'So we train ourselves regarding form: “Right now I am chewed up by form,\nand in the past I was chewed up by form just like this.”',
            verse: 'SN 22.79 (Bhikkhu Sujato, SuttaCentral CC0 · parallel to SA 46):\n“A learned noble disciple reflects on this: ‘Currently I’m bitten by form. In the past I was also bitten by form just like now.’”',
            source: SN22_79_EN,
          },
          {
            caption: 'Reflecting further: “If I keep craving future form,\nI will be chewed up by form in the future just as I am today.”',
            verse: 'SN 22.79 (Bhikkhu Sujato, SuttaCentral CC0 · parallel to SA 46):\n“‘If I were to look forward to enjoying form in the future, I’d be bitten by form in the future just as I am today.’”',
            source: SN22_79_EN,
          },
          {
            caption: 'Seeing this clearly, we stop clinging to past form and stop craving future form,\npracticing disillusionment, letting go of desire, and peace regarding present form.',
            verse: 'SN 22.79 (Bhikkhu Sujato, SuttaCentral CC0 · parallel to SA 46):\n“Reflecting like this they are not concerned with past form, they don’t look forward to enjoying future form, and they practice for disillusionment, dispassion, and cessation regarding present form.”',
            source: SN22_79_EN,
          },
          {
            caption: 'We reflect the same way on feeling, perception, choices, and consciousness:\n“Right now I am bound by consciousness, just as I was in the past;',
            verse: 'SN 22.79 (Bhikkhu Sujato, SuttaCentral CC0 · parallel to SA 46):\n“‘Currently I’m bitten by feeling … perception … choices … consciousness. In the past I was also bitten by consciousness just like now.’”',
            source: SN22_79_EN,
          },
          {
            caption: 'and if I keep chasing future consciousness,\nI will be bound by it in the future just as I am today.”',
            verse: 'SN 22.79 (Bhikkhu Sujato, SuttaCentral CC0 · parallel to SA 46):\n“‘If I were to look forward to enjoying consciousness in the future, I’d be bitten by consciousness in the future just as I am today.’”',
            source: SN22_79_EN,
          },
        ],
      },
      {
        title: 'Letting Go · Walking in the Sunlight',
        alt: 'A happy kitten strolling cheerfully under a warm smiling sun.',
        pages: [
          {
            caption: 'Seeing this, we stop clinging to past or future consciousness and let go of the present—\ndismantling instead of piling up, giving up instead of grasping, clearing instead of tangling.',
            verse: 'SN 22.79 (Bhikkhu Sujato, SuttaCentral CC0 · parallel to SA 46):\n“This is called a noble disciple who gets rid of and doesn’t accumulate; who gives up and doesn’t grasp; who unmeshes and doesn’t enmesh; who dissipates and doesn’t get clouded.”',
            source: SN22_79_EN,
          },
          {
            caption: 'What do they dismantle and not pile up? Form, feeling, perception, choices, and consciousness.\nWhat do they give up and not grasp? Form, feeling, perception, choices, and consciousness.',
            verse: 'SN 22.79 (Bhikkhu Sujato, SuttaCentral CC0 · parallel to SA 46):\n“They get rid of form and don’t accumulate it. They get rid of feeling … perception … choices … consciousness and don’t accumulate it. They give up form … consciousness and don’t grasp it.”',
            source: SN22_79_EN,
          },
          {
            caption: 'What do they unmesh and clear away? Form, feeling, perception, choices, and consciousness—\nreleasing every knot without gathering it back.',
            verse: 'SN 22.79 (Bhikkhu Sujato, SuttaCentral CC0 · parallel to SA 46):\n“They unmesh form … consciousness and don’t enmesh it. They dissipate form … consciousness and don’t get clouded by it.”',
            source: SN22_79_EN,
          },
        ],
      },
      {
        title: 'Realizing Nirvāṇa · Sitting in Sunlight',
        alt: 'A peaceful smiling kitten meditating cross-legged on a sunlit golden hill.',
        pages: [
          {
            caption: 'Having dismantled everything, they dwell in stillness—no longer piling up or tearing down;\nhaving let go, they rest in calm ease.',
            verse: 'SN 22.79 (Bhikkhu Sujato, SuttaCentral CC0 · parallel to SA 46):\n“This is called a mendicant who neither gets rid of nor accumulates, but remains after getting rid. They neither give up nor grasp, but remain after giving up.”',
            source: SN22_79_EN,
          },
          {
            caption: 'Having cleared every cloud and released every tie,\nnot a single trace of clinging remains in the heart.',
            verse: 'SN 22.79 (Bhikkhu Sujato, SuttaCentral CC0 · parallel to SA 46):\n“They neither unmesh nor enmesh, but remain after unmeshing. They neither dissipate nor get clouded, but remain after dissipating.”',
            source: SN22_79_EN,
          },
          {
            caption: 'Free from all clinging, they realize Nirvāṇa for themselves and clearly know:',
            verse: 'SN 22.79 (Bhikkhu Sujato, SuttaCentral CC0 · parallel to SA 46):\n“Being disillusioned, desire fades away. When desire fades away they’re freed. When they’re freed, they know they’re freed.”',
            source: SN22_79_EN,
          },
          {
            caption: '“Rebirth is ended, the spiritual journey is complete,\nwhat had to be done is done—there is nothing further for this place.”',
            verse: 'SN 22.79 (Bhikkhu Sujato, SuttaCentral CC0 · parallel to SA 46):\n“They understand: ‘Rebirth is ended, the spiritual journey has been completed, what had to be done has been done, there is nothing further for this place.’”',
            source: SN22_79_EN,
          },
        ],
      },
      {
        title: 'Starry Summary · The Five Aggregates and Letting Go',
        alt: 'A starry midnight sky with a smiling crescent moon, spiral galaxy, and planets.',
        pages: [{ caption: '', verse: '', source: '' }],
        summary: [
          'Form: our body and the material world we interact with.\nFeeling: the pleasant, painful, or neutral sensations we experience.\nPerception: recognizing signs—like sticking labels on everything.\nChoices: the inner impulses that drive our speech, actions, and emotions.\nConsciousness: our awareness and discernment of the world.',
          'The Buddha is not asking us to run away from the five aggregates,\nbut helping us see them clearly.\nSuffering does not come because the world is bad,\nbut because we cling tightly to things whose very nature is to change.\nWhen we learn to let go,\nwe discover true freedom and quiet peace.',
        ],
      },
      {
        title: 'Heart Sutra (Prajñāpāramitā Hṛdaya)',
        pages: [
          { caption: 'In a poetic echo of the early Āgama and Pāli teachings—rather than rejecting them—the later Mahāyāna Heart Sutra speaks of these very same five aggregates (pañca-skandha) taught in this sutta.', verse: '', source: '' },
          { caption: 'Now that you have read the Buddha’s teaching, try reading the Heart Sutra again—does it feel deeper and clearer?', verse: '', source: '' },
        ],
        heart: HEART_EN,
        highlight: HEART_EN_HIGHLIGHT,
      },
      {
        title: 'Afterword · Editorial Note',
        pages: [
          {
            caption:
              'This picture book is based on Saṃyuktāgama 46 (SA 46) and its Pāli parallel Saṃyutta Nikāya 22.79 (Khajjanīya Sutta).\n\nTo bring the Dharma closer to everyday readers, we use illustrations and plain language to share the spirit of the teachings.\n\nBecause picture-book narration is naturally concise, it cannot capture every nuance of the original suttas.\n\nWe warmly encourage readers to explore the original scriptures directly—such as SuttaCentral—and savor the Buddha’s wisdom and compassion.\n\nMay this picture book be a doorway into the canon for you.',
            verse: '',
            source: SN22_79_EN,
          },
        ],
      },
    ],
    ja: [
      {
        title: 'はじめに・わたしは誰？',
        pages: [
          {
            caption:
              'あなたはこんな問いを心に浮かべたことがありますか？\n「わたしはいったい誰なのだろう？」\n「どうして楽しいときもあれば、苦しいときもあるのだろう？」\n「なぜ自分の心なのに、こんなに複雑で思いどおりにならないのだろう？」\nこの世界で私たちは、たくさんの感情や変化、悩みに揺れ動きます。\n悲しみや不安、がっかりする気持ちから逃げ出したくなることもあります。\nお釈迦さまは、ずっと昔からそのすべてを見抜いておられました。\n苦しみは、じつは「わたし」というものへの誤解から生まれるのだと教えてくれたのです。\nこの小さな絵本は、\n日常の物語とお釈迦さまの経典のことばを通して、\n「わたし」がどう成り立っているのか、\nそしてどう手放せばほんとうの自由へ歩めるのかを、ゆっくりたどっていきます。',
            verse: '',
            source: '',
          },
        ],
      },
      {
        title: '月夜の樹下・五取蘊の教え',
        alt: '月夜の大きな木の下で、袈裟を着た子猫が四匹の子猫に法を説いている',
        pages: [
          {
            caption: 'お釈迦さまは比丘たちに語られました。「五つの執取の範疇（五取蘊）があります。どのような五つでしょう？',
            verse: '相応部22.56（執取の遍き転起の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／『雑阿含経』46に関連するパーリ経典）：\n「比丘たちよ、五つのものがあります。これらの〔心身を構成する〕執取の範疇です。どのようなものが、五つのものなのですか。」',
            source: SN22_56_JA,
          },
          {
            caption: '色（形態）、受（感受）、想（表象）、行（形成）、そして識（識知）の五つです。」',
            verse: '相応部22.56（関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／『雑阿含経』46に関連するパーリ経典）：\n「形態という〔心身を構成する〕執取の範疇であり、感受〔作用〕という〔心身を構成する〕執取の範疇であり、表象〔作用〕という〔心身を構成する〕執取の範疇であり、諸々の形成〔作用〕という〔心身を構成する〕執取の範疇であり、識知〔作用〕という〔心身を構成する〕執取の範疇です。」',
            source: SN22_56_JA,
          },
        ],
      },
      {
        title: '過去世の記憶・三コマの子猫',
        alt: '合掌する修行猫、日常服の子猫、宇宙服の猫の三コマ漫画',
        pages: [
          {
            caption: '過去世を思い出す力（宿命智）をもつ修行者が、これまでのさまざまな生を振り返るとき、',
            verse: '相応部22.79（喰われるべきものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第46経対応）：\n「比丘たちよ、まさに、彼らが誰であれ、あるいは、沙門たちが、あるいは、婆羅門たちが、無数〔の流儀〕に関した過去における居住を随念しつつ随念するなら、」',
            source: SN22_79_JA,
          },
          {
            caption: '過去・現在・未来のどのような人生の記憶も、\nすべてこの「五取蘊」の中で経験されたものなのです。',
            verse: '相応部22.79（関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第46経対応）：\n「彼らの全てが、五つの〔心身を構成する〕執取の範疇（五取蘊）を随念します⸺あるいは、これらのなかのどれか一つを。」',
            source: SN22_79_JA,
          },
          {
            caption: '「過去のわたしは、このような色・受・想・行・識だった」と思い出すだけなのです。',
            verse: '相応部22.79（関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第46経対応）：\n「『過去の時に、〔わたしは〕このような形態の者として〔世に〕有った』と、比丘たちよ、あるいは、まさに、かくのごとく随念している者は、まさしく、形態を随念します。……感受〔作用〕……表象〔作用〕……諸々の形成〔作用〕……識知〔作用〕を随念します。」',
            source: SN22_79_JA,
          },
        ],
      },
      {
        title: '色・子猫と四大元素',
        alt: '地球の上に座る子猫と、周囲の岩・水・炎・風と雲',
        pages: [
          {
            caption: 'では、「色（しき）」とは何でしょう？',
            verse: '相応部22.56（執取の遍き転起の経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第41経対応）：\n「比丘たちよ、では、どのようなものが、形態なのですか。」',
            source: SN22_56_JA,
          },
          {
            caption: '地・水・火・風の「四大」と、その四大から成り立つすべてのもの、',
            verse: '相応部22.56（関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第41経対応）：\n「そして、四つの大いなる元素（四大種）であり、さらに、四つの大いなる元素に執取して〔形成された〕形態（四大所造色）です。比丘たちよ、これは、形態と説かれます。」',
            source: SN22_56_JA,
          },
          {
            caption: '目で見え、耳で聞こえ、香りや味、触れられるものすべてが「色」なのです。',
            verse: '相応部22.56（関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第41経対応）：\n「四つの大いなる元素（四大種）であり、さらに、四つの大いなる元素に執取して〔形成された〕形態（四大所造色）です。比丘たちよ、これは、形態と説かれます。」',
            source: SN22_56_JA,
          },
        ],
      },
      {
        title: '色取蘊・嵐の中で傘をさす',
        alt: '激しい雨や石、蚊の中で黄色い傘をさして歩く修行猫',
        pages: [
          {
            caption: 'ぶつかって傷つき、壊れ崩れていく性質のもの——それを「色取蘊」と呼びます。',
            verse: '相応部22.79（喰われるべきものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第46経対応）：\n「比丘たちよ、では、何を、形態と説くべきですか。比丘たちよ、壊れ崩れる（ルッパティ）、ということで、まさに、それゆえに、『形態（ルーパ）』と説かれます。」',
            source: SN22_79_JA,
          },
          {
            caption: 'たとえば手や石や杖や刃物、寒さや暑さ、飢えや渇き、\n蚊や虫刺され、風雨に触れて傷つくこと——それが色の性質です。',
            verse: '相応部22.79（関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第46経対応）：\n「何によって壊れ崩れるのですか。寒さによってもまた壊れ崩れ、暑さによってもまた壊れ崩れ、飢えによってもまた壊れ崩れ、渇きによってもまた壊れ崩れ、諸々の虻や蚊や風や熱や蛇類の接触によってもまた壊れ崩れます。」',
            source: SN22_79_JA,
          },
          {
            caption: 'だからこそ「色取蘊」は、無常で、苦を伴い、変わりゆくものなのです。',
            verse: '相応部22.79（関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第46経対応）：\n「形態は、無常であり、苦痛であり、変化の法（性質）である」',
            source: SN22_79_JA,
          },
        ],
      },
      {
        title: '色取蘊・落としたアイスクリーム',
        alt: 'アイスクリームを地面に落として泣いている子猫と屋台',
        pages: [
          { caption: '私たちの体は、蚊に刺されたり雨に濡れたり、寒さや暑さを感じたり、病気になることもあります。', verse: '', source: '' },
          { caption: '大好きなものだって、風に飛ばされたり、壊れたり、溶けてしまったりします……', verse: '', source: '' },
          { caption: 'お釈迦さまは言います。こうして変わり、壊れていくものが「色取蘊」なのだと。', verse: '', source: '' },
          { caption: '永遠に変わらないものはなく、無常だからこそ、握りしめると苦しみが生まれるのです。', verse: '', source: '' },
        ],
      },
      {
        title: '受取蘊・草原の猫たち',
        alt: '夕暮れの星空の下、草原に集まる五匹の猫',
        pages: [
          {
            caption: 'さまざまな感覚が「受取蘊」です。苦しい感じ、楽しい感じ、\n苦しくも楽しくもない感じ——これらすべてが「受」のはたらきです。',
            verse: '相応部22.79（喰われるべきものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第46経対応）：\n「比丘たちよ、感受する（ヴェーダヤティ）、ということで、まさに、それゆえに、『感受〔作用〕（ヴェーダナー）』と説かれます。では、何を感受するのですか。安楽をもまた感受し、苦痛をもまた感受し、苦でもなく楽でもないものをもまた感受します。」',
            source: SN22_79_JA,
          },
          {
            caption: '苦しみも喜びも、ずっと同じままではいられません。\nですから「受取蘊」もまた、無常で、苦を伴い、変わりゆくものです。',
            verse: '相応部22.79（関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第46経対応）：\n「感受〔作用〕は、無常であり、苦痛であり、変化の法（性質）である」',
            source: SN22_79_JA,
          },
        ],
      },
      {
        title: '想取蘊・同じ雲の二つの見え方',
        alt: '木の下で白い雲と嵐の雲を見上げる二匹の子猫',
        pages: [
          {
            caption: 'ものごとを思い浮かべ、とらえるのが「想取蘊」です。\n小さな想から大きな想、無量の想まで、すべて「想」のはたらきです。',
            verse: '相応部22.79（喰われるべきものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第46経対応）：\n「比丘たちよ、表象する（サンジャーナーティ）、ということで、まさに、それゆえに、『表象〔作用〕（サンニャー）』と説かれます。では、何を表象するのですか。青をもまた表象し、黄をもまた表象し、赤をもまた表象し、白をもまた表象します。」',
            source: SN22_79_JA,
          },
          {
            caption: 'ですから「想取蘊」もまた、無常で、苦を伴い、変わりゆくものです。',
            verse: '相応部22.79（関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第46経対応）：\n「表象〔作用〕は、無常であり、苦痛であり、変化の法（性質）である」',
            source: SN22_79_JA,
          },
          {
            caption: '「想」とは「相を取る」こと——心の中でラベルを貼るようなはたらきです。',
            verse: '『阿毘達磨倶舎論』巻第四（大正蔵 T1558）：想とは境において差別相を取ること。\n『阿毘達磨品類足論』巻第一（大正蔵 T1542）：想とは何か。像を取る性質であり、小想・大想・無量想の三種がある。',
            source: SAT_JA,
          },
          {
            caption: '過去の経験や記憶をもとに分類するのが「取相」。\n「これは木」「あの花は赤い」「この声はお母さんが呼んでいる」と名づけます。',
            verse: '',
            source: '',
          },
          {
            caption: '空に浮かぶ雲を見て、子猫は言いました。「わたあめみたい！」\nでも友だちは言います。「ちがうよ、嵐が来る雲だよ！」',
            verse: '',
            source: '',
          },
          {
            caption: 'こうして心にラベルを貼るクセが「想取蘊」。\n感じた瞬間に「これは何」「あれは良い」「これは悪い」と決めつけてしまうのです。',
            verse: '',
            source: '',
          },
          {
            caption: '想取蘊は無常。今日好きなものも、明日には変わるかもしれません。\n考えすぎれば悩みになり、思い違いをすれば後悔が生まれます。',
            verse: '',
            source: '',
          },
          {
            caption: '「想取蘊」は思いどおりにならず、外の景色や周りの意見にも揺らぎます。\n雲が次々と形を変えるように、私たちの考えも移ろい続けるのです。',
            verse: '',
            source: '',
          },
        ],
      },
      {
        title: '行取蘊・心のコントロール室',
        alt: 'ヘッドホンをして四つの画面がある操作盤の前で瞑想する子猫',
        pages: [
          {
            caption: '心身を動かし形づくるはたらきが「行取蘊」です。\n色・受・想・行・識をつくり動かす衝動すべてが「行」のあらわれです。',
            verse: '相応部22.79（喰われるべきものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第46経対応）：\n「比丘たちよ、形成されたもの（有為：サンカタ）として行作する（アビサンカローティ）、ということで、まさに、それゆえに、『諸々の形成〔作用〕（サンカーラー）』と説かれます。形態を、形態たることによって、形成されたものとして行作します。感受〔作用〕を……表象〔作用〕を……諸々の形成〔作用〕を……識知〔作用〕を、識知〔作用〕たることによって、形成されたものとして行作します。」',
            source: SN22_79_JA,
          },
          {
            caption: 'ですから「行取蘊」もまた、無常で、苦を伴い、変わりゆくものです。',
            verse: '相応部22.79（関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第46経対応）：\n「諸々の形成〔作用〕は、無常であり、苦痛であり、変化の法（性質）である」',
            source: SN22_79_JA,
          },
          {
            caption: '私たちの心はコントロール室のよう。腹が立てば「けんか」のボタンを押し、\n逃げたいときは「隠れる」スイッチ、思いどおりにしたいときは「計画」のダイヤルを回します。',
            verse: '',
            source: '',
          },
          {
            caption: '行取蘊は、私たちを動かし、語らせ、悩ませる心の原動力なのです。',
            verse: '',
            source: '',
          },
          {
            caption: 'けれど勇敢だった心が急にすくんだり、固い決意がふらついたりします。\nだからこそ「行取蘊」もまた、無常で、苦を伴い、変わりゆくものなのです。',
            verse: '',
            source: '',
          },
        ],
      },
      {
        title: '識取蘊・キッチンでケーキ作り',
        alt: 'キッチンでお母さんとケーキを作る子猫',
        pages: [
          {
            caption: '見分け、知るはたらきが「識取蘊」です。\n色・声・香・味・触・法を識り分けることすべてが「識」のあらわれです。',
            verse: '相応部22.79（喰われるべきものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第46経対応）：\n「比丘たちよ、識知する（ヴィジャーナーティ）、ということで、まさに、それゆえに、『識知〔作用〕（ヴィンニャーナ）』と説かれます。では、何を識知するのですか。酸っぱみをもまた識知し、苦みをもまた識知し、辛みをもまた識知し、甘みをもまた識知し、刺激あるものをもまた識知し、刺激なきものをもまた識知し、塩気あるものをもまた識知し、塩気なきものをもまた識知します。」',
            source: SN22_79_JA,
          },
          {
            caption: 'ですから「識取蘊」もまた、無常で、苦を伴い、変わりゆくものです。',
            verse: '相応部22.79（関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第46経対応）：\n「識知〔作用〕は、無常であり、苦痛であり、変化の法（性質）である」',
            source: SN22_79_JA,
          },
          {
            caption: '子猫がたずねました。「どうしてあれがケーキってわかるの？」\nお母さんは笑います。「目で見て、鼻で香って、心が『わかった！』と知るからよ。」',
            verse: '',
            source: '',
          },
          {
            caption: '「じゃあ、良いか悪いかはどうしてわかるの？」\nお母さんは答えました。「それはあなたの『識』が見分けているのよ。」',
            verse: '',
            source: '',
          },
          {
            caption: '「識取蘊」が知覚するからこそ、「想取蘊」がラベルを貼ることができます。\n感覚の情報から判断が生まれ、そこから好き・嫌いが広がっていくのです。',
            verse: '',
            source: '',
          },
          {
            caption: 'けれど目・耳・鼻・舌・身・意で知ったことは、\nいつも確かとは限らず、刻々と変わっていきます。',
            verse: '',
            source: '',
          },
          {
            caption: '何も知らなかった子どもが、多くのことを知る大人になると、\nかえって悩みが増えることもあります。',
            verse: '',
            source: '',
          },
        ],
      },
      {
        title: '五取蘊を観察する・重い段ボールを引く',
        alt: '三つの重い段ボールを荷車で引くしょんぼりした子猫',
        pages: [
          {
            caption: '聖なる弟子は「色取蘊」についてこう学びます。「わたしは今、色に喰われ縛られている。\n過去にも今と同じように、色に喰われていた。」',
            verse: '相応部22.79（喰われるべきものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第46経対応）：\n「比丘たちよ、そこで、有聞の聖なる弟子は、かくのごとく深慮します。『わたしは、まさに、今現在、形態によって喰われている。過去の時にもまた、わたしは、まさしく、このように、形態によって喰われた。それは、たとえば、また、今現在、現在の形態によって喰われているように。』」',
            source: SN22_79_JA,
          },
          {
            caption: 'さらにこう思いめぐらします。「もし未来の色にも執着し喜ぶなら、\n未来にもまた今と同じように、色に喰われてしまうだろう。」',
            verse: '相応部22.79（関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第46経対応）：\n「『また、まさに、まさしく、もし、わたしが、未来の形態に愉悦するなら、未来の時にもまた、わたしは、まさしく、このように、形態によって喰われるであろう。それは、たとえば、また、今現在、現在の形態によって喰われているように』と。」',
            source: SN22_79_JA,
          },
          {
            caption: 'こう見抜いた人は、過去の色にとらわれず、未来の色を貪らず、\n現在の色に対して厭離し、貪りを離れ、静まりへと歩みます。',
            verse: '相応部22.79（関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第46経対応）：\n「彼は、かくのごとく審慮して、過去の形態について期待なき者と成り、未来の形態に愉悦せず、現在の形態の、厭離のために、離貪のために、止滅のために、実践する者と成ります。」',
            source: SN22_79_JA,
          },
          {
            caption: '受・想・行・識についても同じように学びます。「わたしは今、識に喰われている。\n過去にも今と同じように、識に喰われていた；',
            verse: '相応部22.79（関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第46経対応）：\n「『わたしは、まさに、今現在、識知〔作用〕によって喰われている。過去の時にもまた、わたしは、まさしく、このように、識知〔作用〕によって喰われた。それは、たとえば、また、今現在、現在の識知〔作用〕によって喰われているように。』」',
            source: SN22_79_JA,
          },
          {
            caption: 'もし未来の識にも執着し続けるなら、\n未来にもまた今と同じように、識に喰われてしまうだろう。」',
            verse: '相応部22.79（関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第46経対応）：\n「『また、まさに、まさしく、もし、わたしが、未来の識知〔作用〕に愉悦するなら、未来の時にもまた、わたしは、まさしく、このように、識知〔作用〕によって喰われるであろう。』」',
            source: SN22_79_JA,
          },
        ],
      },
      {
        title: '束縛を手放す・晴れた日の散歩',
        alt: '笑顔の太陽の下、緑のシャツを着て楽しく散歩する子猫',
        pages: [
          {
            caption: 'こう見抜いた聖なる弟子は、過去も未来も追わず、今の執着を手放していきます——\n積み上げずに解きほどき、つかまずに手放し、もつれを静かに散らしていくのです。',
            verse: '相応部22.79（喰われるべきものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第46経対応）：\n「比丘たちよ、この者は、『聖なる弟子として、摘出し、蓄積せず、捨棄し、執取せず、離嫌し、近接せず、離煙し、喫煙しない』〔と〕説かれます。」',
            source: SN22_79_JA,
          },
          {
            caption: '何を積み上げずに解きほどき、何をつかまずに手放すのでしょう？\n色・受・想・行・識の五つすべてを解きほどき、手放すのです。',
            verse: '相応部22.79（関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第46経対応）：\n「では、何を、摘出し、蓄積しないのですか。形態を、摘出し、蓄積しません。感受〔作用〕を……。表象〔作用〕を……。諸々の形成〔作用〕を……。識知〔作用〕を、摘出し、蓄積しません。では、何を、捨棄し、執取しないのですか。形態を……識知〔作用〕を、捨棄し、執取しません。」',
            source: SN22_79_JA,
          },
          {
            caption: '何を遠ざけ、何の煙を静めるのでしょう？\n色・受・想・行・識の五つすべてへの執着を静め、二度と燃え上がらせないのです。',
            verse: '相応部22.79（関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第46経対応）：\n「では、何を、離嫌し、近接しないのですか。形態を……識知〔作用〕を、離嫌し、近接しません。では、何を、離煙し、喫煙しないのですか。形態を……識知〔作用〕を、離煙し、喫煙しません。」',
            source: SN22_79_JA,
          },
        ],
      },
      {
        title: '涅槃を証す・陽だまりの瞑想',
        alt: '太陽の光に包まれた丘の上で、穏やかに微笑みながら坐禅する子猫',
        pages: [
          {
            caption: 'もう積み上げることも解きほどくこともなく、解きほどいた安らぎにとどまり、\nつかむことも捨てることもなく、手放した静けさにとどまります。',
            verse: '相応部22.79（喰われるべきものの経・関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第46経対応）：\n「比丘たちよ、この者は、『比丘として、まさしく、蓄積もせず、摘出もせず、摘出して〔世に〕止住し、まさしく、執取もせず、捨棄もせず、捨棄して〔世に〕止住し、』」',
            source: SN22_79_JA,
          },
          {
            caption: 'もつれを離れ、煩悩の煙をすっかり鎮めたまま、\n心にひとかけらの執着も生じなくなります。',
            verse: '相応部22.79（関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第46経対応）：\n「『まさしく、近接もせず、離嫌もせず、離嫌して〔世に〕止住し、まさしく、喫煙もせず、離煙もせず、離煙して〔世に〕止住している』〔と〕説かれます。」',
            source: SN22_79_JA,
          },
          {
            caption: 'すべての執着から解き放たれたとき、自ら涅槃を悟り、はっきりと知ります——',
            verse: '相応部22.79（関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第46経対応）：\n「厭離している者は、離貪します。離貪あることから、解脱します。解脱したとき、『解脱したのだ』と、知恵が有ります。」',
            source: SN22_79_JA,
          },
          {
            caption: '「生は尽き、清らかな修行は完成した。\nなすべきことはすべて終え、もうこの輪廻へ戻ることはない。」',
            verse: '相応部22.79（関西パーリ語実習会訳／SuttaCentral・CC BY-NC-ND 3.0／漢訳『雑阿含経』第46経対応）：\n「『生は滅尽し、梵行は完成された。為すべきことは為された。〔もはや〕他に、この場へと〔赴くことは〕ない』と覚知します。」',
            source: SN22_79_JA,
          },
        ],
      },
      {
        title: '星空のまとめ・五取蘊と手放し',
        alt: '微笑む三日月と銀河、星々がきらめく夜空',
        pages: [{ caption: '', verse: '', source: '' }],
        summary: [
          '色取蘊：私たちの体と、ふれ合う物質の世界。\n受取蘊：外の世界に対して生まれる苦・楽・不苦不楽の感覚。\n想取蘊：ものごとにラベルを貼るようにとらえるはたらき。\n行取蘊：ことばや行動、感情の反応を動かす内なる衝動。\n識取蘊：世界を見分け、認識し判断するはたらき。',
          'お釈迦さまは五蘊から逃げるように言っているのではなく、\nありのままに見つめるよう導いてくださっています。\n苦しみは世界が悪いからではなく、\nもともと変わりゆくものをぎゅっと握りしめてしまうことから生まれます。\n手放すことを学ぶとき、\nほんとうの自由と静かな安らぎが見えてくるのです。',
        ],
      },
      {
        title: '般若波羅蜜多心経',
        pages: [
          { caption: '『般若心経』に説かれる「五蘊」は、まさにこの経典の「五陰（五取蘊）」のことです。', verse: '', source: '' },
          { caption: 'この経典を読み終えた今、もう一度『般若心経』を読んでみると、ちがった響きが感じられるでしょうか？', verse: '', source: '' },
        ],
        heart: HEART_JA,
        highlight: HEART_JA_HIGHLIGHT,
      },
      {
        title: 'あとがき・制作について',
        pages: [
          {
            caption:
              '本絵本の内容は、『雑阿含経』第46経（およびパーリ『相応部』22.79「喰われるべきものの経」）に基づいて制作しています。\n\n仏法をより身近に感じていただけるよう、イラストとやさしい言葉で教えの趣旨をお伝えしています。\n\n絵本の表現は簡潔であるため、原典の深い意味すべてを尽くすことはできません。\n\nぜひ SuttaCentral（関西パーリ語実習会訳）や東京大学 SAT 大正新脩大蔵経などの原典にも親しみ、ブッダの智慧と慈悲をゆっくり味わっていただければ幸いです。\n\nこの絵本が、経蔵へと歩み出すきっかけになりますように。',
            verse: '',
            source: SN22_79_JA,
          },
        ],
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
      const merged = { ...base, ...ov };
      if (ov.pages && base.pages) {
        merged.pages = base.pages.map((bp, pIdx) => ({
          ...bp,
          ...(ov.pages[pIdx] || {}),
        }));
      }
      return merged;
    });
  }

  return Object.freeze({
    SUPPORTED,
    WIDE_SCALE,
    WIDE_IMAGES,
    normalizeLang,
    resolveLang,
    getWideSrc,
    getSceneArtLabels,
    getUI: lang => UI[normalizeLang(lang)] || UI['zh-Hant'],
    getLocalizedScenes,
  });
})();
