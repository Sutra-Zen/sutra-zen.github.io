// Shared presentation for topic guides. Authored explanations and scripture
// witnesses remain the original Chinese; the approved book handles its own text.
const SUPPORTED = ['zh-Hant', 'zh-Hans', 'en', 'ja'];
const labels = {
  language: ['語言', '语言', 'Language', '言語'],
  return: ['回三十七道品修道地圖', '回三十七道品修道地图', 'Back to the practice map', '三十七道品の修行マップへ'],
  eyebrow: ['佛法繪本 · 主題導讀', '佛法绘本 · 主题导读', 'Buddhist picture books · Topic guide', '仏教絵本 · テーマガイド'],
  guide: ['{topic}', '{topic}', '{topic} · Topic guide', '{topic} · テーマガイド'],
  book: ['翻頁繪本 · {topic}', '翻页绘本 · {topic}', 'Picture book · {topic}', '絵本 · {topic}'],
  intro: ['跟著小貓一頁一頁讀，慢慢對照插圖、原字幕和經文。', '跟着小猫一页一页读，慢慢对照插图、原字幕和经文。', 'Read with the kitten, one page at a time, with illustrations, narration and scripture.', '小猫と一ページずつ、挿絵・語り・経文を読み進めます。'],
  read: ['開始翻閱', '开始翻阅', 'Open the picture book', '絵本を読む'],
  art: ['{topic}繪本寬版插畫', '{topic}绘本宽版插画', 'Panoramic picture-book illustration for {topic}', '{topic}の絵本のワイド挿絵'],
  video: ['療癒系佛法繪本 · {topic}', '疗愈系佛法绘本 · {topic}', 'Picture-book video · {topic}', '絵本の動画 · {topic}'],
  sources: ['閱讀原經｜經典出處與原文對讀', '阅读原经｜经典出处与原文对读', 'Read the scriptures · Sources and parallel texts', '経典を読む · 出典と原文の対照'],
  originalNote: ['此頁導讀與漢譯原典保留原文；繪本以所選語言開啟。', '此页导读与汉译原典保留原文；绘本以所选语言打开。', 'The guide explanations and Chinese scripture witnesses below retain their original Chinese. The picture book opens in your selected language.', 'このページの解説と漢訳経典は、中国語の原文を保持しています。絵本は選択した言語で開きます。'],
  original: ['漢譯經文', '汉译经文', 'Chinese canonical text', '漢訳経典'],
  annotation: ['註解導讀', '注解导读', 'Annotated guide', '注釈と解説'],
  bilingual: ['南傳中英對照', '南传中英对照', 'Pali text in Chinese and English', '南伝経典の中国語・英語訳'],
  bilingualSame: ['本經中英對照', '本经中英对照', 'This text in Chinese and English', 'この経典の中国語・英語訳'],
  chineseTranslation: ['中文譯文', '中文译文', 'Chinese translation', '中国語訳'],
  translatedScripture: ['中譯經文', '中译经文', 'Chinese scripture translation', '中国語訳の経典'],
  englishTranslation: ['英文譯文', '英文译文', 'English translation', '英語訳'],
  chinesePali: ['中文／巴利對照', '中文／巴利对照', 'Chinese–Pali comparison', '中国語・パーリ語の対照'],
  paliComparison: ['巴利對讀', '巴利对读', 'Pali comparison', 'パーリ語との対照'],
  corresponding: ['對應南傳中英對照', '对应南传中英对照', 'Parallel Pali text in Chinese and English', '対応する南伝経典の中国語・英語訳'],
  readOriginal: ['閱讀原文', '阅读原文', 'Read the original', '原文を読む'],
  edition: ['版本介紹', '版本介绍', 'Edition information', '版の紹介'],
  paper: ['閱讀論文 PDF', '阅读论文 PDF', 'Read the paper (PDF)', '論文を読む（PDF）'],
  kosha: ['漢譯論文 · 俱舍論', '汉译论文 · 俱舍论', 'Chinese treatise · Abhidharmakośa', '漢訳論書 · 倶舎論'],
  prakarana: ['漢譯論文 · 品類足論', '汉译论文 · 品类足论', 'Chinese treatise · Prakaraṇapāda', '漢訳論書 · 品類足論'],
  comparison: ['中英對照', '中英对照', 'Chinese–English comparison', '中国語・英語の対照'],
  showChinese: ['顯示中文', '显示中文', 'Show Chinese', '中国語を表示'],
  hideChinese: ['隱藏中文', '隐藏中文', 'Hide Chinese', '中国語を隠す'],
  modernChinese: ['現代中文譯文', '现代中文译文', 'Modern Chinese translation', '現代中国語訳'],
  pali: ['巴利原文', '巴利原文', 'Pali original', 'パーリ語原文'],
  continue: ['繼續閱讀', '继续阅读', 'Continue reading', '続きを読む'],
  preparation: ['禪定準備', '禅定准备', 'Preparing for meditation', '瞑想の準備'],
  sixteen: ['十六勝行', '十六胜行', 'Sixteen steps', '十六の実践'],
  calmInsight: ['止觀雙修', '止观双修', 'Calm and insight', '止と観の修習'],
  commentary: ['論師實修補充', '论师实修补充', 'Commentarial practice notes', '論書による実践の補足'],
};
const originalHTML = new WeakMap();
const originalTitle = document.title;
const topicId = document.body.dataset.guideTopic || location.pathname.split('/').filter(Boolean)[0];
let chosenLanguage = null, book = null;
function normalize(raw) {
  const value = String(raw || '').trim().toLowerCase();
  if (['zh-hans', 'zh-cn', 'zh-sg', 'hans'].includes(value) || value.startsWith('zh-hans-')) return 'zh-Hans';
  if (value === 'en' || value.startsWith('en-')) return 'en';
  if (['ja', 'jp', 'jpn'].includes(value) || value.startsWith('ja-')) return 'ja';
  return 'zh-Hant';
}
function rememberLanguage(value) {
  try { localStorage.setItem('sutrazen.guide.lang.v1', value); } catch {}
}
function explicitLanguage(raw) {
  const value = String(raw || '').trim().toLowerCase();
  const aliases = ['zh-Hant', 'zh-Hans', 'zh-TW', 'zh-HK', 'zh-MO', 'zh-CN', 'zh-SG', 'zh', 'hant', 'hans', 'en', 'ja', 'jp', 'jpn'];
  return aliases.some(alias => alias.toLowerCase() === value) || /^(?:(?:en|ja)-|zh-han[st]-)/.test(value) ? normalize(raw) : null;
}
function rememberQueryLanguage() {
  const value = explicitLanguage(new URLSearchParams(location.search).get('lang'));
  if (value) rememberLanguage(value);
}
function returningBookLanguage() {
  try {
    const referrer = new URL(document.referrer);
    if (referrer.origin !== location.origin || ![`/${topicId}/book/`, `/${topicId}/book/index.html`].includes(referrer.pathname)) return null;
    return explicitLanguage(referrer.searchParams.get('lang'));
  } catch { return null; }
}
function language() {
  if (chosenLanguage) return chosenLanguage;
  const query = new URLSearchParams(location.search).get('lang'); if (query) return normalize(query);
  const returning = returningBookLanguage(); if (returning) return returning;
  try { if (parent !== window && parent.location.origin === location.origin && parent.SutraZenAntigravityLocale) return normalize(parent.SutraZenAntigravityLocale.getLanguage()); } catch {}
  try { const saved = localStorage.getItem('sutrazen.guide.lang.v1'); if (saved) return normalize(saved); } catch {}
  try { return normalize(JSON.parse(localStorage.getItem('sutrazen.ag.prefs.v1') || 'null')?.lang); } catch { return 'zh-Hant'; }
}
function text(key, vars = {}) {
  const value = labels[key]?.[SUPPORTED.indexOf(language())] || key;
  return value.replace(/\{(\w+)\}/g, (all, name) => vars[name] ?? all);
}
function setText(node, value, restore = false) {
  if (!node) return;
  if (!originalHTML.has(node)) originalHTML.set(node, node.innerHTML);
  if (restore && language() === 'zh-Hant') node.innerHTML = originalHTML.get(node);
  else node.textContent = value;
  node.lang = language();
}
function bind(selector, key, vars, restore = false) { document.querySelectorAll(selector).forEach(node => setText(node, text(key, vars), restore)); }
function localizeComparisonControls() {
  for (const button of document.querySelectorAll('[data-bilingual-toggle]')) {
    const key = button.getAttribute('aria-pressed') === 'true' ? 'hideChinese' : 'showChinese';
    setText(button.querySelector('.bilingual-toggle-label'), text(key)); button.setAttribute('aria-label', text(key)); button.lang = language();
  }
}
function apply() {
  const lang = language(), topic = book?.title?.[lang] || book?.title?.['zh-Hant'] || document.querySelector('h1')?.textContent || '';
  document.documentElement.lang = lang; document.body.lang = 'zh-Hant';
  const header = document.querySelector('.guide-header'); if (header) header.lang = lang;
  // Explicit source language prevents an English UI from mislabelling Chinese
  // authored analysis or canonical quotations as English for assistive tools.
  document.querySelectorAll('main,.guide-content,#sources-view,footer').forEach(node => node.lang = 'zh-Hant');
  const select = document.getElementById('guide-language'); if (select) { select.value = lang; select.setAttribute('aria-label', text('language')); }
  bind('[data-guide-ui="language"]', 'language'); bind('.guide-return', 'return');
  bind('.guide-content > .eyebrow,.page-intro > .eyebrow', 'eyebrow', {}, true);
  if (book) {
    document.title = lang === 'zh-Hant' ? originalTitle : `${text('guide', { topic })}｜SutraZen`;
    bind('h1', 'guide', { topic }, true);
    bind('.book-preview h2', 'book', { topic }, true);
    bind('.guide-video h2', 'video', { topic }, true);
    for (const image of document.querySelectorAll('.book-cover img')) image.alt = text('art', { topic });
    document.querySelectorAll('.book-cover').forEach(link => link.setAttribute('aria-label', `${text('read')} · ${topic}`));
  }
  bind('.book-preview > .intro', 'intro', {}, true);
  bind('.book-cover-action > span', 'read');
  bind('#source-heading,#sources-heading,#sources > h2,#sources-view .source-intro h2', 'sources', {}, true);
  let note = document.getElementById('guide-original-language-note');
  if (!note) { const title = document.querySelector('h1'); if (title) { note = document.createElement('p'); note.id = 'guide-original-language-note'; note.className = 'guide-original-language-note'; title.after(note); } }
  if (note) { note.hidden = lang === 'zh-Hant'; setText(note, text('originalNote')); }
  const actionLabels = { '漢譯經文': 'original', '註解導讀': 'annotation', '南傳中英對照': 'bilingual', '現代中文譯文': 'modernChinese', '巴利原文': 'pali', '本經中英對照': 'bilingualSame', '中文譯文': 'chineseTranslation', '中譯經文': 'translatedScripture', '英文譯文': 'englishTranslation', '中文／巴利對照': 'chinesePali', '巴利對讀': 'paliComparison', '對應南傳中英對照': 'corresponding', '閱讀原文': 'readOriginal', '版本介紹': 'edition', '閱讀論文 PDF': 'paper', '漢譯論文 · 俱舍論': 'kosha', '漢譯論文 · 品類足論': 'prakarana' };
  for (const span of document.querySelectorAll('.source-actions .source-button > span')) {
    if (!span.dataset.guideAction) span.dataset.guideAction = actionLabels[span.textContent.trim()] || '';
    if (!span.dataset.guideAction) continue;
    setText(span, text(span.dataset.guideAction)); const link = span.closest('a');
    if (!link.dataset.originalAria) link.dataset.originalAria = link.getAttribute('aria-label') || '';
    const suffix = /[：:]/u.test(link.dataset.originalAria) ? link.dataset.originalAria.replace(/^[^：:]*[：:]/u, '') : '';
    link.setAttribute('aria-label', `${text(span.dataset.guideAction)}${suffix ? ' · ' + suffix : ''}`); link.lang = lang;
  }
  for (const summary of document.querySelectorAll('.bilingual-reading > summary')) {
    if (!summary.dataset.guideNumber) summary.dataset.guideNumber = summary.textContent.replace(/^中英對照\s*[·・]?\s*/u, '');
    setText(summary, `${text('comparison')} · ${summary.dataset.guideNumber}`);
  }
  const flow = document.querySelector('.flow-chapters');
  if (flow) { setText(flow.querySelector('span'), text('continue')); const keys = ['preparation', 'sixteen', 'calmInsight', 'commentary']; flow.querySelectorAll('a').forEach((link, i) => { if (keys[i]) setText(link, text(keys[i]), true); }); flow.lang = lang; }
  for (const link of document.querySelectorAll('a[href]')) {
    let url; try { url = new URL(link.getAttribute('href'), location.href); } catch { continue; }
    if (url.origin !== location.origin || !url.pathname.startsWith(`/${topicId}/book/`)) continue;
    url.searchParams.set('lang', lang); link.href = url.href;
  }
  localizeComparisonControls();
}
document.getElementById('guide-language')?.addEventListener('change', event => {
  chosenLanguage = normalize(event.target.value);
  rememberLanguage(chosenLanguage);
  const url = new URL(location.href); url.searchParams.set('lang', chosenLanguage); history.replaceState(history.state, '', url); apply();
});
document.addEventListener('click', event => { if (event.target.closest?.('[data-bilingual-toggle]')) queueMicrotask(localizeComparisonControls); });
window.addEventListener('popstate', () => { chosenLanguage = null; apply(); });
window.addEventListener('storage', event => { if (event.key === 'sutrazen.ag.prefs.v1' && !new URLSearchParams(location.search).has('lang')) { chosenLanguage = null; apply(); } });
// Native books return to the guide without its query. Remember a direct URL's
// explicit choice just as we remember a choice made with the dropdown.
rememberQueryLanguage();
apply();
fetch(new URL('./guide-book-assets.json', import.meta.url)).then(response => { if (!response.ok) throw Error('Cover map unavailable'); return response.json(); }).then(data => { book = data.books?.[topicId] || null; apply(); }).catch(() => {});
