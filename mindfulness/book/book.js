// Use the same caption / uncropped artwork / scripture stage as books 06 and 07.
const $ = selector => document.querySelector(selector);
const pages = BOOK.pages;
const storageKey = 'sutrazen-mindfulness-caption-page';
const sceneStarts = new Map(BOOK.scenes.map(scene => [scene.id, scene.start]));
sceneStarts.set('afterword', pages.length - 1);
let current = 0;
let measuredScene = null;
function paragraph(text) {
  const p = document.createElement('p'); p.textContent = text; return p;
}
function overlays(container, plan) {
  container.replaceChildren(...(plan?.artOverlay || []).map(o => {
    const label = document.createElement('div');
    label.className = 'art-overlay'; label.textContent = o.text; label.dataset.color = o.color;
    for (const [key, value] of Object.entries({
      '--overlay-x': o.x + '%', '--overlay-y': o.y + '%', '--overlay-width': o.width + '%',
      '--overlay-font': o.fontSizeCqw + 'cqw', '--label-color': o.color === 'black' ? '#111' : '#fff', '--label-align': o.align,
    })) label.style.setProperty(key, value);
    return label;
  }));
}
function scriptureText(item) {
  return item.quotes.map(q => [['原片下方引文對應', '承接上一幕引文（非本幕下方字幕）'].includes(q.relation) ? q.source : q.relation + ' · ' + q.source, q.text].join('\n')).join('\n\n');
}
function focusStep(item, plan) {
  return PANEL_FOCUS.scenes[item.scene]?.by === 'page' ? current - plan.start + 1 : item.paragraphNumber;
}
function stabilizeBodyLabel() {
  const item = pages[current];
  if (item.scene !== 'S10') return;
  const plan = BOOK.scenes.find(scene => scene.id === item.scene);
  const original = plan.artOverlay.find(overlay => overlay.text === '觀身不淨');
  const label = [...$('#art-overlays').children].find(node => node.textContent === original.text);
  if (!label) return;
  if (!matchMedia('(orientation:landscape)').matches) {
    label.style.setProperty('--overlay-x', original.x + '%');
    label.style.setProperty('--overlay-y', original.y + '%');
    return;
  }
  if (!$('.page').classList.contains('reader-immersive')) return;
  const caption = $('#caption'), captionBox = caption.getBoundingClientRect();
  const frame = $('#art-frame').getBoundingClientRect();
  if (!captionBox.width || !frame.width || !frame.height) return;
  // Measure this scene with the real caption typography/insets, but leave the
  // visible band at its natural one/two-line height.
  const css = getComputedStyle(caption), measure = document.createElement('div');
  measure.setAttribute('aria-hidden', 'true');
  Object.assign(measure.style, {position:'fixed', left:'-100000px', top:'0',
    visibility:'hidden', pointerEvents:'none', boxSizing:'border-box', width:captionBox.width + 'px'});
  for (const property of ['fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'lineHeight',
    'letterSpacing', 'wordSpacing', 'textIndent', 'textTransform', 'wordBreak', 'overflowWrap',
    'whiteSpace', 'textWrap', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft'])
    measure.style[property] = css[property];
  document.body.append(measure);
  let height = 0;
  for (const scenePage of pages.filter(page => page.scene === item.scene)) {
    measure.replaceChildren(...scenePage.lines.map(text => {
      const p = paragraph(text); p.style.margin = '0'; return p;
    }));
    height = Math.max(height, measure.getBoundingClientRect().height);
  }
  measure.remove();
  const maximum = parseFloat(css.maxHeight);
  if (Number.isFinite(maximum)) height = Math.min(height, maximum);
  const range = document.createRange(); range.selectNodeContents(label);
  const glyph = range.getBoundingClientRect(), box = label.getBoundingClientRect();
  const offsetX = glyph.left - box.left, offsetY = glyph.top - box.top;
  const top = Math.max(frame.top + frame.height * original.y / 100 + offsetY,
    captionBox.top + height + 6);
  let left = frame.left + frame.width * original.x / 100 + offsetX;
  // Keep the painted airflow label readable at the stable lower position.
  const wind = {left:frame.left + frame.width * .67, right:frame.left + frame.width * .79,
    top:frame.top + frame.height * .18, bottom:frame.top + frame.height * .26};
  if (left < wind.right && left + glyph.width > wind.left &&
      top < wind.bottom && top + glyph.height > wind.top)
    left = Math.min(left, wind.left - glyph.width - 6);
  label.style.setProperty('--overlay-x', left - frame.left - offsetX + 'px');
  label.style.setProperty('--overlay-y', top - frame.top - offsetY + 'px');
  label.style.removeProperty('--reader-label-shift-x');
  label.style.removeProperty('--reader-label-shift-y');
  delete label.dataset.readerLabelShift;
}
function showPage(index) {
  const item = pages[index]; if (!item) return;
  current = index;
  try { sessionStorage.setItem(storageKey, String(index)); } catch {}
  const url = new URL(location.href);
  url.searchParams.set('scene', item.scene); url.searchParams.set('page', String(index + 1));
  history.replaceState(null, '', url);
  const plan = BOOK.scenes.find(s => s.id === item.scene);
  const page = $('.page'); page.dataset.scene = item.scene; page.dataset.paragraph = item.paragraphId || '';
  page.classList.toggle('afterword-scene', Boolean(item.afterword));
  page.classList.toggle('summary-scene', Boolean(item.summary));
  $('#page-title').textContent = item.title;
  $('#narration').replaceChildren(...item.lines.map(paragraph));
  $('#caption').hidden = Boolean(item.summary);
  $('#caption-sizer').hidden = Boolean(item.afterword || item.summary);
  if (measuredScene !== item.scene) {
    measuredScene = item.scene;
    $('#caption-sizer').replaceChildren(...pages.filter(p => p.scene === item.scene).map(p => {
      const wrapper = document.createElement('div'); wrapper.append(...p.lines.map(paragraph)); return wrapper;
    }));
  }
  $('#art-frame').hidden = !item.image;
  if (item.image) {
    if ($('#art').getAttribute('src') !== item.image) $('#art').src = item.image;
    $('#art').alt = plan.alt;
    $('#art-frame').style.setProperty('--art-ratio', item.dimensions.join(' / '));
    $('#art-frame').style.setProperty('--art-ratio-number', String(item.dimensions[0] / item.dimensions[1]));
  }
  overlays($('#art-overlays'), plan);
  const focus = PANEL_FOCUS.scenes[item.scene];
  const step = focusStep(item, plan);
  SutraZenPanelFocus.update($('#art-frame'), $('#art'), focus, step);
  const activePanel = focus?.panels.find(panel => panel.id === focus.pages[step - 1]);
  if (activePanel) $('#art').alt += '，目前閱讀：' + activePanel.label;
  $('#summary-overlay').replaceChildren(...(plan?.summaryRows || []).map((text, i) => {
    const row = paragraph(text); row.className = 'summary-row'; row.style.top = (25 + 12 * i) + '%'; return row;
  }));
  $('#summary-text').replaceChildren(...(plan?.summaryRows || []).map(paragraph));
  $('#verse').textContent = scriptureText(item);
  $('.scripture').hidden = !item.quotes.length;
  $('.verse-body').scrollTop = 0;
  $('#source-link').hidden = !item.quotes.length;
  if (item.quotes.length) $('#source-link').href = '../#' + item.quotes[0].quoteId;
  else $('#source-link').removeAttribute('href');
  $('#open-verse').hidden = !item.quotes.length;
  $('#previous').disabled = index === 0; $('#next').disabled = index === pages.length - 1;
  $('#page-select').value = item.scene;
  $('#position-text').textContent = `${index + 1} / ${pages.length} 頁`;
  $('.scene').scrollTop = 0;
  if (window.scrollY) window.scrollTo(0, 0);
  const next = pages.slice(index + 1).find(p => p.image && p.image !== item.image);
  if (next) new Image().src = next.image;
  layoutArtwork();
}
function layoutArtwork() {
  const scene = $('.scene');
  const caption = $('#caption-sizer').getBoundingClientRect().height;
  const scripture = $('.scripture').hidden ? 0 : $('.scripture').getBoundingClientRect().height;
  scene.style.setProperty('--caption-space', caption + 'px');
  scene.style.setProperty('--scripture-space', scripture + 'px');
  scene.style.setProperty('--image-space-height', Math.max(1, scene.clientHeight - caption - scripture) + 'px');
  const summary = Boolean(pages[current].summary);
  const wide = $('#art-frame').getBoundingClientRect().width >= 900;
  $('#closing-shade').hidden = !summary || !wide; $('#summary-text').hidden = !summary || wide;
  stabilizeBodyLabel();
}
const observer = new ResizeObserver(layoutArtwork);
observer.observe($('#caption-sizer')); observer.observe($('#caption'));
observer.observe($('.scripture')); observer.observe($('#art-frame'));
$('#art').addEventListener('load', layoutArtwork);
window.addEventListener('resize', layoutArtwork); document.fonts.ready.then(layoutArtwork);
document.fonts.addEventListener('loadingdone', layoutArtwork);
for (const scene of BOOK.scenes) $('#page-select').add(new Option(`${scene.id.slice(1)} · ${scene.title}`, scene.id));
$('#page-select').add(new Option('製作說明｜走入經藏的起點', 'afterword'));
$('.controls').hidden = false; $('#hint').hidden = false;
$('#previous').onclick = () => showPage(current - 1); $('#next').onclick = () => showPage(current + 1);
$('#page-select').onchange = () => showPage(sceneStarts.get($('#page-select').value));
let saved = 0;
try {
  const stored = sessionStorage.getItem(storageKey);
  saved = stored === null ? (BOOK.scenes[Number(sessionStorage.getItem('sutrazen-mindfulness-page'))]?.start || 0) : Number(stored);
} catch {}
const requested = new URLSearchParams(location.search);
const requestedPage = Number(requested.get('page')) - 1, requestedScene = requested.get('scene');
const start = requestedScene && sceneStarts.has(requestedScene)
  ? (pages[requestedPage]?.scene === requestedScene ? requestedPage : sceneStarts.get(requestedScene))
  : (Number.isInteger(saved) && pages[saved] ? saved : 0);
showPage(start);
$('#open-verse').onclick = () => {
  const item = pages[current]; $('#dialog-verse').textContent = scriptureText(item);
  $('#dialog-source').hidden = !item.quotes.length;
  if (item.quotes.length) $('#dialog-source').href = '../#' + item.quotes[0].quoteId;
  document.querySelectorAll('.additional-source').forEach(el => el.remove());
  for (const quote of item.quotes.slice(1)) {
    const link = document.createElement('a'); link.className = 'additional-source';
    link.textContent = '查看經典出處 · ' + quote.source; link.href = '../#' + quote.quoteId; $('.verse-scroll').append(link);
  }
  $('#verse-dialog').showModal(); $('.verse-scroll').scrollTop = 0;
};
// Enlarge the complete image without introducing a separate persistent toolbar.
$('#art').tabIndex = 0; $('#art').setAttribute('role', 'button');
$('#art').setAttribute('aria-haspopup', 'dialog'); $('#art').title = '點選放大圖片';
let swiped = false;
function enlargeImage() {
  const item = pages[current]; if (!item.image || swiped) return;
  $('#zoom-art').src = item.image; $('#zoom-art').alt = $('#art').alt;
  const plan = BOOK.scenes.find(s => s.id === item.scene);
  overlays($('#zoom-overlays'), plan);
  $('#image-dialog').showModal(); $('.image-scroll').scrollTo(0, 0);
  SutraZenPanelFocus.update($('#zoom-frame'), $('#zoom-art'), PANEL_FOCUS.scenes[item.scene], focusStep(item, plan));
}
$('#art').onclick = enlargeImage;
$('#art').onkeydown = event => {
  if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); enlargeImage(); }
};
const readingText = 'select,input,textarea,.verse-body,.verse-scroll,#summary-text';
document.addEventListener('keydown', event => {
  if ($('#verse-dialog').open || $('#image-dialog').open || event.target.closest(readingText) ||
      event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault(); showPage(current + (event.key === 'ArrowRight' ? 1 : -1));
  }
});
let touchStart;
$('.page').addEventListener('touchstart', event => {
  swiped = false;
  touchStart = event.touches.length === 1 && !event.target.closest('a,' + readingText)
    ? {x: event.touches[0].clientX, y: event.touches[0].clientY} : null;
}, {passive:true});
$('.page').addEventListener('touchcancel', () => { touchStart = null; });
$('.page').addEventListener('touchend', event => {
  if (!touchStart) return;
  const dx = event.changedTouches[0].clientX - touchStart.x, dy = event.changedTouches[0].clientY - touchStart.y; touchStart = null;
  if (!window.getSelection()?.toString() && Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) {
    swiped = true; showPage(current + (dx < 0 ? 1 : -1));
  }
}, {passive:true});
matchMedia('(orientation:portrait)').addEventListener('change', event => {
  if (event.matches && $('#verse-dialog').open) $('#verse-dialog').close();
});
