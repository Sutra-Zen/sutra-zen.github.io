// Reader UI only. Scripture text and translator names are never translated here.
export const SUPPORTED_LANGS = Object.freeze(['zh-Hant', 'zh-Hans', 'en', 'ja']);

export function normalizeLang(raw) {
  const value = typeof raw === 'string' ? raw.trim().toLowerCase() : '';
  if (['zh-hans', 'zh-cn', 'zh-sg', 'hans'].includes(value)) return 'zh-Hans';
  if (value === 'en' || value.startsWith('en-')) return 'en';
  if (['ja', 'jp', 'jpn'].includes(value) || value.startsWith('ja-')) return 'ja';
  return 'zh-Hant';
}

const rows = {
  reader: ['純粹讀經', '纯粹读经', 'Sutra Reader', '経典を読む'],
  title: ['純粹讀經', '纯粹读经', 'Sutra Reader', '経典を読む'],
  topics: ['十四主題', '十四主题', 'Fourteen topics', '十四のテーマ'],
  subtitle: ['選一個主題，安靜地讀一篇經。', '选一个主题，安静地读一篇经。', 'Choose a topic. Read at your own pace.', 'テーマを選び、自分のペースで経典を読む。'],
  back: ['返回', '返回', 'Back', '戻る'],
  backBook: ['返回繪本', '返回绘本', 'Back to book', '絵本へ戻る'],
  backCity: ['返回城池', '返回城池', 'Back to city', '城へ戻る'],
  cover: ['回封面', '回封面', 'Back to cover', '表紙へ戻る'],
  toc: ['目錄', '目录', 'Contents', '目次'],
  appearance: ['閱讀設定', '阅读设置', 'Reading settings', '読書設定'],
  fontSize: ['字級', '字号', 'Text size', '文字サイズ'],
  sizeSmall: ['小', '小', 'Small', '小'],
  sizeMedium: ['中', '中', 'Medium', '中'],
  sizeLarge: ['大', '大', 'Large', '大'],
  sizeXL: ['特大', '特大', 'Extra large', '特大'],
  theme: ['紙色', '纸色', 'Page color', 'ページの色'],
  white: ['日間白', '日间白', 'White', '白'],
  warm: ['暖紙', '暖纸', 'Warm paper', '暖かい紙色'],
  night: ['夜間', '夜间', 'Night', '夜間'],
  showZh: ['顯示中文', '显示中文', 'Show Chinese', '中国語を表示'],
  showEn: ['顯示英文', '显示英文', 'Show English', '英語を表示'],
  ruby: ['顯示振假名', '显示振假名', 'Show furigana', '振り仮名を表示'],
  showJaEn: ['顯示英譯', '显示英译', 'Show English translation', '英訳を表示'],
  keepLanguage: ['請至少保留一種語言。', '请至少保留一种语言。', 'Keep at least one language visible.', '少なくとも一つの言語を表示してください。'],
  englishUnaligned: ['日英段落尚未核實對齊，可另開英文閱讀。', '日英段落尚未核实对齐，可另开英文阅读。', 'Japanese and English paragraphs have not been verified as aligned. You can read the English text separately.', '日英の段落対応は未確認です。英語の経典は別に読むことができます。'],
  loading: ['經文載入中…', '经文载入中…', 'Loading the text…', '経典を読み込み中…'],
  retry: ['重試', '重试', 'Try again', '再試行'],
  offline: ['目前離線。已下載的經文仍可閱讀。', '目前离线。已下载的经文仍可阅读。', 'You are offline. Downloaded texts remain available.', 'オフラインです。保存済みの経典は読むことができます。'],
  uncached: ['這篇經文尚未下載。連線後請再試一次。', '这篇经文尚未下载。联网后请再试一次。', 'This text has not been downloaded. Reconnect and try again.', 'この経典は未保存です。接続後に再試行してください。'],
  offlineUncached: ['這篇經文尚未下載。連線後請再試一次。', '这篇经文尚未下载。联网后请再试一次。', 'This text has not been downloaded. Reconnect and try again.', 'この経典は未保存です。接続後に再試行してください。'],
  error: ['經文暫時無法載入，請重試。', '经文暂时无法载入，请重试。', 'The text could not be loaded. Please try again.', '経典を読み込めませんでした。再試行してください。'],
  originalJapanesePending: ['漢譯原典的現代日譯準備中。目前顯示已核實的南傳經典日譯。', '汉译原典的现代日译准备中。目前显示已核实的南传经典日译。', 'The modern Japanese translation of the Chinese witness is in preparation. This is a verified Japanese translation of the Pali text.', '漢訳原典の現代日本語訳は準備中です。ここでは確認済みのパーリ経典訳を表示しています。'],
  annotation: ['註解導讀', '注解导读', 'Annotated guide', '注釈と解説'],
  source: ['來源', '来源', 'Source', '出典'],
  translator: ['譯者', '译者', 'Translator', '翻訳者'],
  license: ['授權', '授权', 'License', 'ライセンス'],
  excerpt: ['節錄', '节录', 'Excerpt', '抜粋'],
  full: ['全文', '全文', 'Full text', '全文'],
  external: ['查看來源', '查看来源', 'View source', '出典を見る'],
  preparing: ['譯文準備中', '译文准备中', 'Translation in preparation', '翻訳準備中'],
  readEnglish: ['改讀英文', '改读英文', 'Read in English', '英語で読む'],
  allTopics: ['全部主題', '全部主题', 'All topics', 'すべてのテーマ'],
  selected: ['已選取', '已选取', 'Selected', '選択中'],
  previous: ['上一頁', '上一页', 'Previous page', '前のページ'],
  next: ['下一頁', '下一页', 'Next page', '次のページ'],
  progress: ['本經進度 {percent}%', '本经进度 {percent}%', 'Text progress {percent}%', 'この経典の進捗 {percent}%'],
  resume: ['繼續閱讀', '继续阅读', 'Continue reading', '続きを読む'],
  sourceInfo: ['來源與譯者', '来源与译者', 'Sources and translators', '出典と翻訳者'],
  close: ['關閉', '关闭', 'Close', '閉じる'],
  select: ['開始閱讀', '开始阅读', 'Read', '読む'],
  empty: ['這個項目目前只有外部來源。', '这个项目目前只有外部来源。', 'This entry currently has external sources only.', 'この項目には現在、外部の出典のみがあります。'],
  agama: ['阿含經文', '阿含经文', 'Chinese Āgama', '漢訳阿含経'],
  bilingual: ['中英白話', '中英白话', 'Chinese and English', '中国語・英語訳'],
  parallel: ['南傳平行經', '南传平行经', 'Pali parallel', 'パーリ経典の並行経'],
  same: ['同一部經', '同一部经', 'Same text', '同一の経典'],
  partial: ['部分對應', '部分对应', 'Partial parallel', '部分的な対応'],
  related: ['相關經文', '相关经文', 'Related text', '関連する経典'],
  none: ['無核定對讀', '无核定对读', 'No verified parallel', '確認済みの対応なし'],
  extended: ['延伸資料', '延伸资料', 'Further reading', '参考資料'],
  language: ['語言', '语言', 'Language', '言語'],
  top: ['篇首', '篇首', 'Start of text', '経典の冒頭'],
  end: ['已到本經篇末', '已到本经篇末', 'End of this text', 'この経典の末尾です'],
  sourceOnly: ['僅來源', '仅来源', 'Source only', '出典のみ'],
  converted: ['簡體字形轉換版，原文可於來源查閱。', '简体字形转换版，原文可于来源查阅。', 'Simplified-character display; the original is available in the source.', '簡体字への字形変換版です。原文は出典で確認できます。'],
  originalGlyphs: ['查看原字版本', '查看原字版本', 'View original characters', '元の字体を見る'],
  englishText: ['英文經文', '英文经文', 'English text', '英語の経典'],
  EnglishText: ['英文經文', '英文经文', 'English text', '英語の経典'],
  jaText: ['日文經文', '日文经文', 'Japanese text', '日本語の経典'],
  chooseText: ['選擇經文', '选择经文', 'Choose a text', '経典を選ぶ'],
  missingLanguage: ['這篇尚無核定的{language}譯文。', '这篇尚无核定的{language}译文。', 'A verified {language} translation is not yet available for this text.', 'この経典の校訂済み{language}訳はまだありません。'],
  topicGuide: ['主題導讀', '主题导读', 'Topic guide', 'テーマの解説'],
  map: ['回修道地圖', '回修道地图', 'Practice map', '修行マップへ'],
  textVersions: ['可讀版本', '可读版本', 'Available texts', '読める版'],
  entries: ['{count} 篇選經', '{count} 篇选经', '{count} selected texts', '選経 {count} 件'],
  sourcesCount: ['{count} 項來源', '{count} 项来源', '{count} sources', '出典 {count} 件'],
  chinese: ['中文', '中文', 'Chinese', '中国語'],
  english: ['英文', '英文', 'English', '英語'],
  japanese: ['日文', '日文', 'Japanese', '日本語'],
  translationNote: ['譯文說明', '译文说明', 'Translation note', '翻訳について'],
  supplements: ['補讀', '补读', 'Supplement', '補足資料'],
  cached: ['已可離線閱讀', '已可离线阅读', 'Available offline', 'オフラインで読めます'],
  tapHint: ['輕點中央可收合工具列', '轻点中央可收合工具栏', 'Tap the center to hide the controls', '中央をタップすると操作バーを隠せます'],
  showControls: ['顯示工具列', '显示工具栏', 'Show controls', '操作バーを表示'],
  hideControls: ['收合工具列', '收合工具栏', 'Hide controls', '操作バーを隠す'],
  original: ['漢譯經文', '汉译经文', 'Chinese canonical text', '漢訳経典'],
  relation: ['對讀關係', '对读关系', 'Text relationship', '経典の対応関係'],
  unknownRoute: ['找不到這個閱讀位置，請重新選篇。', '找不到这个阅读位置，请重新选篇。', 'This reading location is unavailable. Please choose a text.', 'この読書位置が見つかりません。経典を選び直してください。'],
  catalogError: ['目錄暫時無法載入，請重試。', '目录暂时无法载入，请重试。', 'The contents could not be loaded. Please try again.', '目次を読み込めませんでした。再試行してください。'],
  excerptLegendMark: ['底線段落', '底线段落', 'Underlined passages', '下線部'],
  excerptLegendTail: ['為本主題繪本與遊戲所引用之經文節錄。', '为本主题绘本与游戏所引用之经文节录。', ' mark the scripture excerpts featured in this topic’s picture book and game.', 'は本テーマの絵本・ゲームで引用されている箇所です。'],
  wordLookup: ['點選英文查單字', '点选英文查单词', 'Tap Pāli terms for glossary', 'パーリ語用語のタップ解説'],
  glossaryTitle: ['詞彙釋義', '词汇释义', 'Glossary', '用語解説'],
  glossaryGeneral: ['一般釋義', '一般释义', 'Meaning', '意味'],
  glossaryDhamma: ['佛法脈絡', '佛法脉络', 'Buddhist context', '仏教・経典の文脈'],
  lookupLegendZh: ['輕點英文單字可查一般釋義與佛法脈絡。', '轻点英文单词可查一般释义与佛法脉络。', 'Tap English words for definitions.', '英単語をタップすると解説を表示します。'],
  lookupLegendPaliMark: ['虛線巴利專詞', '虚线巴利专词', 'Dotted Pāli terms', '点線のあるパーリ語'],
  lookupLegendPaliTail: ['可輕點查看佛法脈絡釋義。', '可轻点查看佛法脉络释义。', ' can be tapped for Pāli & Buddhist notes.', 'をタップすると解説を表示します。'],
  shelfKicker: ['SUTRAZEN · 經藏書架', 'SUTRAZEN · 经藏书架', 'SUTRAZEN · SUTRA SHELF', 'SUTRAZEN · 経典書架'],
  shelfLead: ['挑選一冊主題，安靜對讀阿含與尼柯耶原典。', '挑选一册主题，安静对读阿含与尼柯耶原典。', 'Pick a volume from the shelf to read the early discourses.', '書架から一冊を選び、初期経典を静かに読む。'],
  openVolume: ['進入選經 →', '进入选经 →', 'Open volume →', '経典を開く →'],
};

export const TRANSLATIONS = Object.freeze(Object.fromEntries(Object.entries(rows).map(([key, values]) => [key, Object.freeze(Object.fromEntries(SUPPORTED_LANGS.map((lang, i) => [lang, values[i]])))])));
export const translations = TRANSLATIONS;

const listeners = new Set();
let chosenLanguage = null;
function queryLanguage() {
  try { return new URLSearchParams(globalThis.location?.search || '').get('lang'); } catch { return null; }
}
function parentLocale() {
  try {
    if (globalThis.window?.parent !== globalThis.window && window.parent.location.origin === location.origin) return window.parent.SutraZenAntigravityLocale;
  } catch {}
  return null;
}
function storedLanguage() {
  try { return JSON.parse(localStorage.getItem('sutrazen.ag.prefs.v1') || 'null')?.lang; } catch { return null; }
}
export function getLanguage() {
  return normalizeLang(chosenLanguage || queryLanguage() || parentLocale()?.getLanguage?.() || storedLanguage());
}
export function t(key, vars = {}, language = getLanguage()) {
  const text = TRANSLATIONS[key]?.[normalizeLang(language)] ?? String(key ?? '');
  return text.replace(/\{([A-Za-z][A-Za-z0-9_]*)\}/g, (all, name) => Object.hasOwn(vars, name) ? String(vars[name]) : all);
}
export function localized(value, language = getLanguage()) {
  if (typeof value === 'string') return value;
  if (!value || typeof value !== 'object') return '';
  return value[normalizeLang(language)] || value.en || value['zh-Hant'] || value['zh-Hans'] || value.ja || '';
}
let previousLanguage = getLanguage();
function notify() {
  const next = getLanguage();
  if (next === previousLanguage) return;
  previousLanguage = next;
  for (const callback of [...listeners]) callback(next);
}
export function setLanguage(language) { chosenLanguage = normalizeLang(language); notify(); return chosenLanguage; }
export function onLanguageChange(callback) { listeners.add(callback); return () => listeners.delete(callback); }
globalThis.window?.addEventListener('storage', event => { if (event.key === 'sutrazen.ag.prefs.v1') notify(); });
globalThis.window?.addEventListener('sutrazen:ag-prefs', notify);
globalThis.window?.addEventListener('pageshow', notify);
parentLocale()?.onLocaleChange?.(notify);
