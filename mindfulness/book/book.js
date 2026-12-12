// Use the same caption / uncropped artwork / scripture stage as books 06 and 07.
const $ = selector => document.querySelector(selector);
const i18n=window.MINDFULNESS_I18N;
const activeLang=i18n?i18n.resolveLang():'zh-Hant';
const uiText=i18n?i18n.getUI(activeLang):null;
const pages=i18n?i18n.getLocalizedPages(BOOK.pages,activeLang):BOOK.pages;
if(pages.length!==111)throw new Error('Authored page count changed.');
document.documentElement.lang=activeLang==='zh-Hant'?'zh-Hant-TW':activeLang;
const storageKey = 'sutrazen-mindfulness-caption-page';
const sceneStarts = new Map(BOOK.scenes.map(scene => [scene.id, scene.start]));
sceneStarts.set('afterword', pages.length - 1);
let current = 0;
let measuredScene = null;
function paragraph(text) {
  const p = document.createElement('p'); p.textContent = text; return p;
}
function overlays(container, plan) {
  container.replaceChildren(...(plan?.artOverlay || []).map((o,overlayIndex) => {
    const label = document.createElement('div');
    label.className='art-overlay';localizedElement(label,o.text);label.dataset.color=o.color;label.dataset.originalLabel=o.text;label.dataset.overlayId=plan.id+'-'+overlayIndex;
    for (const [key, value] of Object.entries({
      '--overlay-x': o.x + '%', '--overlay-y': o.y + '%', '--overlay-width': o.width + '%',
      '--overlay-font': o.fontSizeCqw + 'cqw', '--label-color': o.color === 'black' ? '#111' : '#fff', '--label-align': o.align,
    })) label.style.setProperty(key, value);
    nativeTeachingStyles.set(label,Object.fromEntries(['--overlay-x','--overlay-y','--overlay-width','--overlay-font'].map(property=>[property,label.style.getPropertyValue(property)])));
    return label;
  }));
}
function quoteHeading(q) {
  const relation=q.originalRelation||q.relation;
  return ['原片下方引文對應','承接上一幕引文（非本幕下方字幕）'].includes(relation)?q.source:q.relation+' · '+q.source;
}
function quoteSource(q){return q.sourceHref||'../#'+q.quoteId;}
function scriptureText(item) {
  return item.quotes.map(q=>[quoteHeading(q),q.text,...comparisonNotes(q),...(['en','ja'].includes(activeLang)&&q.originalSourceLabel?[q.originalSourceLabel]:[])].join('\n')).join('\n\n');
}
function prepareVerseDialog(){
  const item=pages[current],body=$('#dialog-verse');body.replaceChildren();
  item.quotes.forEach((quote,index)=>{
    if(index)body.append('\n\n');
    const header=document.createElement('a');header.className='quote-source-link';header.textContent=quoteHeading(quote);setFullSourceURL(header,quoteSource(quote));body.append(header,'\n'+quote.text);appendComparisonNotes(body,quote);
  });
  $('#dialog-source').hidden=!item.quotes.length;setSourceURL($('#dialog-source'),item.quotes.length?quoteSource(item.quotes[0]):null);
  document.querySelectorAll('.additional-source').forEach(element=>element.remove());
  for(const quote of item.quotes.slice(1)){const link=document.createElement('a');link.className='additional-source';link.textContent=uiText.additionalSource+quote.source;setSourceURL(link,quoteSource(quote));$('.verse-scroll').append(link);}
}

function focusStep(item, plan) {
  return PANEL_FOCUS.scenes[item.scene]?.by === 'page' ? current - plan.start + 1 : item.paragraphNumber;
}
function stabilizeBodyLabel() {
  const item = pages[current];
  if(item.scene!=='S10'||scenePanel.classList.contains('has-wide-art'))return;
  const plan = BOOK.scenes.find(scene => scene.id === item.scene);
  const original = plan.artOverlay.find(overlay => overlay.text === '觀身不淨');
  const label = [...$('#art-overlays').children].find(node => node.dataset.originalLabel === original.text);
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
  linkEditorialProviders();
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
    window.SutraZenWideArtwork.useGeometry($('#art'), item.image, item.dimensions);
    $('#art').alt=i18n.getArtworkDescription(item.scene,activeLang,plan.alt);
    $('#art-frame').style.setProperty('--art-ratio', item.dimensions.join(' / '));
    $('#art-frame').style.setProperty('--art-ratio-number', String(item.dimensions[0] / item.dimensions[1]));
  }
  overlays($('#art-overlays'), plan);
  const focus = PANEL_FOCUS.scenes[item.scene];
  const step = focusStep(item, plan);
  SutraZenPanelFocus.update($('#art-frame'),$('#art'),focus,step);
  syncWideArtForCurrentImage(item.image);
  const activePanel = focus?.panels.find(panel => panel.id === focus.pages[step - 1]);
  if(activePanel)$('#art').alt+=uiText.readingPanelPrefix+i18n.getLabel(activePanel.label,activeLang).text;
  $('#summary-overlay').replaceChildren(...(plan?.summaryRows||[]).map((text,i)=>{
    const row=paragraph(i18n.getLabel(text,activeLang).text); row.className = 'summary-row'; row.style.top = (25 + 12 * i) + '%'; return row;
  }));
  $('#summary-text').replaceChildren(...(plan?.summaryRows||[]).map(text=>paragraph(i18n.getLabel(text,activeLang).text)));
  $('#verse').textContent = scriptureText(item);
  $('.scripture').hidden = !item.quotes.length;
  $('.verse-body').scrollTop = 0;
  $('#source-link').hidden = !item.quotes.length;
  setSourceURL($('#source-link'),item.quotes.length?quoteSource(item.quotes[0]):null);
  prepareVerseDialog();
  $('#open-verse').hidden = !item.quotes.length;
  $('#previous').disabled = index === 0; $('#next').disabled = index === pages.length - 1;
  $('#page-select').value = item.scene;
  $('#position-text').textContent = uiText.pagePos(index+1,pages.length);
  $('.scene').scrollTop = 0;
  if (window.scrollY) window.scrollTo(0, 0);
  const next = pages.slice(index + 1).find(p => p.image && p.image !== item.image);
  if(next){const wide=i18n?.getWideSrc(next.image);if(wide)new Image().src=wide;}
  layoutArtwork();
  queueArtworkGeometry();queueDocumentControlSpace();syncSharedUIText();
}
function layoutArtwork() {
  const scene = $('.scene');
  const caption = $('#caption-sizer').getBoundingClientRect().height;
  const scripture = $('.scripture').hidden ? 0 : $('.scripture').getBoundingClientRect().height;
  scene.style.setProperty('--caption-space', caption + 'px');
  scene.style.setProperty('--scripture-space', scripture + 'px');
  scene.style.setProperty('--image-space-height', Math.max(1, scene.clientHeight - caption - scripture) + 'px');
  const summary = Boolean(pages[current].summary);
  const wide=true;
  $('#closing-shade').hidden=!summary;$('#closing-shade').setAttribute('aria-hidden',String(!summary));$('#summary-text').hidden=true;
  stabilizeBodyLabel();
}
const observer = new ResizeObserver(layoutArtwork);
observer.observe($('#caption-sizer')); observer.observe($('#caption'));
observer.observe($('.scripture')); observer.observe($('#art-frame'));
$('#art').addEventListener('load', layoutArtwork);
window.addEventListener('resize', layoutArtwork); document.fonts.ready.then(layoutArtwork);
document.fonts.addEventListener('loadingdone', layoutArtwork);
// This book's original image is the coordinate frame; the decoded wide plate
// extends its sides without changing the native BOOK or panel-focus records.
const scenePanel=$('.scene'),wideArt=$('#wide-art'),artSceneLabels=$('#art-scene-labels');
const nativeTeachingStyles=new WeakMap(),physicalLabelSpecs=new WeakMap();
let currentWideKey='',currentWideImage='',wideRequest=0,geometryQueued=false,documentSpaceQueued=false;
function setSourceURL(element,source){
  if(!source){element.removeAttribute('href');element.removeAttribute('target');element.removeAttribute('rel');return;}
  element.setAttribute('href',source);
  if(['en','ja'].includes(activeLang)&&/^https?:\/\//.test(source)){element.target='_blank';element.rel='noopener noreferrer';}
  else{element.removeAttribute('target');element.removeAttribute('rel');}
}
function setFullSourceURL(element,source){setSourceURL(element,source?new URL(source,location.href).href:null);if(source){element.target='_blank';element.rel='noopener noreferrer';}}
function localizedElement(element,text){
  const label=i18n?i18n.getLabel(text,activeLang):{text};
  if(label.html){element.innerHTML=label.html;element.classList.toggle('has-ruby',!!element.querySelector('ruby'));}
  else{element.textContent=label.text;element.classList.remove('has-ruby');}
}
function comparisonNotes(item){
  if(!['en','ja'].includes(activeLang))return[];
  return [...new Set(['comparisonNote','sourceNote','relationNote'].map(key=>item[key]).filter(value=>typeof value==='string'&&value.trim()))];
}
function appendComparisonNotes(element,item){
  for(const text of comparisonNotes(item)){element.append('\n\n');const note=document.createElement('span');note.className='canonical-note';note.textContent=text;element.append(note);}
  if(['en','ja'].includes(activeLang)&&item.originalChineseText&&item.originalChineseLabel){element.append('\n\n');const original=document.createElement('section');original.className='canonical-original';const heading=document.createElement('strong');heading.textContent=item.originalChineseLabel;const text=document.createElement('p');text.lang='zh-Hant';text.textContent=item.originalChineseText;original.append(heading,text);element.append(original);}
  if(['en','ja'].includes(activeLang)&&item.originalSourceHref&&item.originalSourceLabel){element.append('\n');const link=document.createElement('a');link.className='quote-source-link original-source-link';link.textContent=item.originalSourceLabel;setSourceURL(link,item.originalSourceHref);element.append(link);}
}
function linkEditorialProviders(){
  if(!['en','ja'].includes(activeLang)||!pages[current]?.afterword)return;
  const providerPath=activeLang==='ja'?'/jpn/kansai':'/en/sujato';
  const source=pages.flatMap(page=>page.quotes||[page]).map(item=>item.sourceHref||item.source).find(url=>typeof url==='string'&&url.startsWith('https://suttacentral.net/')&&url.includes(providerPath))||'https://suttacentral.net/';
  for(const paragraph of $('#narration').children){
    const text=paragraph.textContent,matches=[...text.matchAll(/関西パーリ語実習会|東京大学\s*SAT(?:\s*大正新脩大蔵経)?|SuttaCentral|Bhikkhu Sujato/g)];
    if(!matches.length)continue;paragraph.replaceChildren();let start=0;
    for(const match of matches){paragraph.append(text.slice(start,match.index));const link=document.createElement('a');link.className='editorial-source-link';link.textContent=match[0];setSourceURL(link,/東京大学/.test(match[0])?'https://21dzk.l.u-tokyo.ac.jp/SAT/':source);paragraph.append(link);start=match.index+match[0].length;}
    paragraph.append(text.slice(start));
  }
}
function applyTeachingArtLayout(visible){
  const decoded=visible&&!wideArt.hidden&&wideArt.complete&&wideArt.naturalWidth>0;
  const portrait=matchMedia('(orientation:portrait)').matches;
  const short=matchMedia('(orientation:landscape) and (max-height:380px)').matches;
  for(const element of $('#art-overlays').children){
    const native=nativeTeachingStyles.get(element);
    if(native)for(const[property,value]of Object.entries(native))element.style.setProperty(property,value);
    delete element.dataset.teachingArtLayout;
    const base=i18n?.getTeachingArtLayout(pages[current].scene,element.dataset.overlayId,activeLang);
    if(!base)continue;
    const plan={...base,...(portrait?base.portrait:short?base.shortLandscape:{})};
    if(['en','ja'].includes(activeLang)){
      if(Number.isFinite(plan.width))element.style.setProperty('--overlay-width',plan.width+'%');
      if(Number.isFinite(plan.fontSizeCqw))element.style.setProperty('--overlay-font',plan.fontSizeCqw+'cqw');
    }
    if(!decoded)continue;
    for(const[key,property]of[['x','--overlay-x'],['y','--overlay-y'],['width','--overlay-width']])if(Number.isFinite(plan[key]))element.style.setProperty(property,plan[key]+'%');
    element.dataset.teachingArtLayout='derived';
  }
  // The native S10 reader already owns a measured airflow-label clearance.
  // Restoring fallback coordinates must also restore that original behavior.
  if(!decoded&&typeof stabilizeBodyLabel==='function')stabilizeBodyLabel();
}
function renderSceneArtLabels(visible){
  applyTeachingArtLayout(visible);
  const items=visible&&i18n?i18n.getSceneArtLabels(currentWideImage,activeLang):[];
  artSceneLabels.replaceChildren(...items.map(item=>{
    const label=document.createElement('span');
    // Physical inscriptions stay with their reviewed paper/wood surface.
    // Generic free-floating teaching-label nudges must not move them off it.
    label.className='scene-art-label scene-art-label--'+(item.kind||'sign');
    label.dataset.artLabel=item.id;label.dataset.artFit='authored';
    physicalLabelSpecs.set(label,item);
    label.style.left=item.left+'%';label.style.top=item.top+'%';label.style.fontSize=item.size+'cqw';
    if(item.width){label.style.width=item.width+'cqw';label.style.maxWidth=item.width+'cqw';}
    if(item.rot)label.style.setProperty('--rot',item.rot+'deg');
    if(item.color)label.style.color=item.color;
    if(item.align)label.style.textAlign=item.align;
    if(item.letterSpacing)label.style.letterSpacing=item.letterSpacing;
    if(item.rubyOffset)label.style.setProperty('--art-ruby-offset',item.rubyOffset);
    if(item.html)label.innerHTML=item.html;else label.textContent=item.text;
    return label;
  }));
  artSceneLabels.hidden=!items.length;
  applyPhysicalLabelVariants();
}
function applyPhysicalLabelVariants(){
  const portrait=matchMedia('(orientation:portrait)').matches;
  const short=matchMedia('(orientation:landscape) and (max-height:380px)').matches;
  for(const label of artSceneLabels.children){
    const base=physicalLabelSpecs.get(label);if(!base)continue;
    const plan={...base,...(portrait?base.portrait:short?base.shortLandscape:{})};
    for(const property of['left','top']){
      const value=plan[property]+'%';if(label.style[property]!==value)label.style[property]=value;
    }
    if(plan.width){const value=plan.width+'cqw';if(label.style.width!==value)label.style.width=value;if(label.style.maxWidth!==value)label.style.maxWidth=value;}
  }
}
function syncWideArtGeometry(){
  const frame=$('#art-frame');if(wideArt.hidden||frame.hidden)return;
  const center=frame.getBoundingClientRect(),scene=scenePanel.getBoundingClientRect();
  if(center.width<1||center.height<1)return;
  const scale=Number(wideArt.dataset.wideScale)||1;
  for(const[name,value]of[['--wide-art-x',center.left-scene.left+center.width/2],['--wide-art-y',center.top-scene.top+center.height/2],['--wide-art-w',center.width*scale],['--wide-art-h',center.height]]){
    const next=value.toFixed(2)+'px';if(wideArt.style.getPropertyValue(name)!==next)wideArt.style.setProperty(name,next);
  }
  frame.style.setProperty('--wide-scale',String(scale));
  syncWidePanelFocus();
}
function syncWidePanelFocus(){
  const host=$('#wide-panel-focus');if(!host)return;
  const native=$('#art-frame .picture-panel-focus');
  if(wideArt.hidden||!native||native.hidden){host.hidden=true;host.replaceChildren();return;}
  const wide=wideArt.getBoundingClientRect(),scene=scenePanel.getBoundingClientRect();
  const scale=Number(wideArt.dataset.wideScale)||1,offset=(1-1/scale)*50;
  const custom=i18n?.getPanelPolygons(pages[current].scene);
  const nativeToWide=x=>x<=0?0:x>=100?100:offset+x/scale;
  host.hidden=false;host.dataset.activePanel=native.dataset.activePanel;
  Object.assign(host.style,{left:wide.left-scene.left+'px',top:wide.top-scene.top+'px',width:wide.width+'px',height:wide.height+'px'});
  host.replaceChildren(...[...native.children].map(cell=>{
    const result=document.createElement('span');result.dataset.panel=cell.dataset.panel;result.classList.toggle('active',cell.classList.contains('active'));
    let points=custom?.panels?.[cell.dataset.panel];
    if(points&&custom.coordinateBasis==='wide-percent'){}
    else if(points)points=points.map(([x,y])=>[nativeToWide(x),y]);
    else{
      const x=parseFloat(cell.style.left)||0,y=parseFloat(cell.style.top)||0,w=parseFloat(cell.style.width)||100,h=parseFloat(cell.style.height)||100;
      const clip=getComputedStyle(cell).clipPath;
      const values=clip.startsWith('polygon(')?[...clip.matchAll(/(-?[\d.]+)%\s+(-?[\d.]+)%/g)].map(match=>[Number(match[1]),Number(match[2])]):[[0,0],[100,0],[100,100],[0,100]];
      points=values.map(([px,py])=>[nativeToWide(x+w*px/100),y+h*py/100]);
    }
    result.style.clipPath='polygon('+points.map(point=>point.join('% ')+'%').join(',')+')';return result;
  }));
}
function queueArtworkGeometry(){
  if(geometryQueued)return;geometryQueued=true;
  requestAnimationFrame(()=>{geometryQueued=false;syncWideArtGeometry();applyTeachingArtLayout(scenePanel.classList.contains('has-wide-art')&&!wideArt.hidden);applyPhysicalLabelVariants();window.SutraZenMindfulnessResponsiveControls?.schedule();});
}
function clearWideArt(){
  wideArt.hidden=true;scenePanel.classList.remove('has-wide-art');document.body.classList.remove('ag-has-wide-art');
  renderSceneArtLabels(false);syncWidePanelFocus();
}
async function revealWideArt(){
  const request=wideRequest,source=currentWideKey;
  if(!source||wideArt.getAttribute('src')!==source||!wideArt.complete||!wideArt.naturalWidth)return;
  try{if(typeof wideArt.decode==='function')await wideArt.decode();}catch{if(request===wideRequest)clearWideArt();return;}
  if(request!==wideRequest||source!==currentWideKey||wideArt.getAttribute('src')!==source)return;
  wideArt.hidden=false;scenePanel.classList.add('has-wide-art');document.body.classList.add('ag-has-wide-art');
  renderSceneArtLabels(true);syncWideArtGeometry();queueArtworkGeometry();
}
function syncWideArtForCurrentImage(image){
  currentWideImage=image||'';const source=image&&i18n?i18n.getWideSrc(image):'';
  window.SutraZenWideArtwork.expect(wideArt,source,{scene:scenePanel,lang:activeLang,retry:()=>syncWideArtForCurrentImage(currentWideImage)});
  wideArt.dataset.wideScale=String(i18n?.getWideScale(image)||1);currentWideKey=source;wideRequest+=1;
  if(!source){clearWideArt();return;}
  if(wideArt.getAttribute('src')!==source){clearWideArt();wideArt.src=source;}
  else if(wideArt.complete&&wideArt.naturalWidth>0)revealWideArt();else clearWideArt();
}
wideArt.addEventListener('load',revealWideArt);wideArt.addEventListener('error',clearWideArt);
$('#art').addEventListener('load',queueArtworkGeometry);
new ResizeObserver(()=>{queueArtworkGeometry();queueDocumentControlSpace();}).observe($('#art-frame'));
window.addEventListener('resize',queueArtworkGeometry);window.visualViewport?.addEventListener('resize',queueArtworkGeometry);
document.fonts.ready.then(queueArtworkGeometry);document.fonts.addEventListener('loadingdone',queueArtworkGeometry);
function syncSharedUIText(){
  const next=$('#next'),restart=next.classList.contains('reader-restart')||next.classList.contains('restart');
  const text=restart?uiText.restart:uiText.next;
  if(next.getAttribute('aria-label')!==text)next.setAttribute('aria-label',text);
  const span=next.querySelector('.portrait-label');if(span&&span.textContent!==text+' ')span.textContent=text+' ';
  const toggle=$('#toggle-subtitles');if(toggle){const label=toggle.getAttribute('aria-expanded')==='false'?uiText.openSubtitles:uiText.closeSubtitles;if(toggle.textContent!==label)toggle.textContent=label;}
  for(const[element,key]of[[scenePanel,'textAria'],[$('#caption'),'captionAria'],[$('.verse-body'),'verseAria']])if(element?.hasAttribute('aria-label')&&element.getAttribute('aria-label')!==uiText[key])element.setAttribute('aria-label',uiText[key]);
}
function initializeLanguageUI(){
  document.title=uiText.docTitle;
  for(const[selector,key]of[['main.reader > h1','h1'],['.top .portrait-label','backPortrait'],['.top .landscape-only','backLandscape'],['.top > span','brand'],['.contents-label','contents'],['#open-verse','openVerse'],['#verse-title','openVerse'],['#verse-dialog button[type="submit"]','close'],['#source-link','sourceLink'],['#dialog-source','sourceLink'],['.reading-links a:first-child','readOriginal'],['.reading-links a:last-child','backMap'],['#hint','hint']])if($(selector))$(selector).textContent=uiText[key];
  $('#previous .portrait-label').textContent=' '+uiText.prev;$('#next .portrait-label').textContent=uiText.next+' ';
  $('#previous').setAttribute('aria-label',uiText.prev);$('#next').setAttribute('aria-label',uiText.next);
  $('.controls').setAttribute('aria-label',uiText.navigationAria);$('label[for="page-select"]').textContent=uiText.selectAria;
  $('.verse-body').setAttribute('aria-label',uiText.verseAria);$('#art-overlays').setAttribute('aria-label',uiText.overlayAria);artSceneLabels.setAttribute('aria-label',uiText.overlayAria);
}
initializeLanguageUI();
new MutationObserver(syncSharedUIText).observe($('.controls'),{childList:true,subtree:true,attributes:true,attributeFilter:['aria-expanded','aria-label','class']});
new MutationObserver(syncSharedUIText).observe(scenePanel,{subtree:true,attributes:true,attributeFilter:['aria-label']});
document.addEventListener('DOMContentLoaded',syncSharedUIText);
// Reserve real outer-control space for each book's complete editorial note.
function syncDocumentControlSpace(){
  let bottom=0,left=0,right=0;
  if(pages[current]?.afterword)try{if(window.parent!==window){
    const frame=window.frameElement.getBoundingClientRect(),content=scenePanel.getBoundingClientRect(),host=$('#narration').getBoundingClientRect();
    for(const id of['ag-next','ag-auto-toggle','ag-pure-toggle','ag-scripture-band']){
      const control=window.parent.document.getElementById(id);if(!control||control.hidden||!control.getClientRects().length||window.parent.getComputedStyle(control).visibility==='hidden')continue;
      const rect=control.getBoundingClientRect();if(host.left+frame.left>=rect.right||host.right+frame.left<=rect.left)continue;
      if(id==='ag-next'&&!control.classList.contains('is-finish'))continue;
      if((rect.left+rect.right)/2<frame.left+(host.left+host.right)/2)left=Math.max(left,rect.right-frame.left-host.left+12);else right=Math.max(right,host.right+frame.left-rect.left+12);
      if(rect.top>content.top+frame.top)bottom=Math.max(bottom,innerHeight+frame.top-rect.top+12);
    }
  }}catch{}
  for(const[name,value]of[['--document-control-bottom',bottom],['--document-control-start',left],['--afterword-finish-inset',right]]){const next=Math.max(0,value).toFixed(2)+'px';if($('.page').style.getPropertyValue(name)!==next)$('.page').style.setProperty(name,next);}
}
function queueDocumentControlSpace(){if(documentSpaceQueued)return;documentSpaceQueued=true;requestAnimationFrame(()=>{documentSpaceQueued=false;syncDocumentControlSpace();if(typeof syncSummaryReadingCard==='function')syncSummaryReadingCard();if(typeof syncOwnedCaptionViewport==='function')syncOwnedCaptionViewport();});}
const parentControlObservers=[];
function disconnectParentControls(){for(const observer of parentControlObservers)observer.disconnect();parentControlObservers.length=0;}
function watchParentControls(){disconnectParentControls();try{if(window.parent!==window)for(const id of['ag-next','ag-prev','ag-auto-toggle','ag-pure-toggle','ag-scripture-band','ag-caption-band']){const control=window.parent.document.getElementById(id);if(!control)continue;const resize=new ResizeObserver(queueDocumentControlSpace);resize.observe(control);parentControlObservers.push(resize);const mutation=new MutationObserver(queueDocumentControlSpace);mutation.observe(control,{attributes:true,attributeFilter:['class','style','hidden'],childList:true,subtree:true});parentControlObservers.push(mutation);}}catch{}}
watchParentControls();window.addEventListener('pagehide',disconnectParentControls);window.addEventListener('pageshow',()=>{watchParentControls();queueDocumentControlSpace();});
window.addEventListener('resize',queueDocumentControlSpace);window.addEventListener('scroll',queueDocumentControlSpace,{passive:true,capture:true});
window.visualViewport?.addEventListener('scroll',queueDocumentControlSpace);document.fonts.ready.then(queueDocumentControlSpace);

// Local reading viewports keep complete words at their authored sizes.
const ownedCaptionStyles=new Map();let ownedCaptionElement=null;
function restoreOwnedCaptionViewport(){
 if(ownedCaptionElement)for(const[name,saved]of ownedCaptionStyles){if(saved.value)ownedCaptionElement.style.setProperty(name,saved.value,saved.priority);else ownedCaptionElement.style.removeProperty(name);}
 ownedCaptionStyles.clear();ownedCaptionElement=null;
}
function syncOwnedCaptionViewport(){
 if(pages[current]?.scene==='S10'){restoreOwnedCaptionViewport();restoreS19CaptionViewport();syncS10ReadingViewports();return;}restoreS10ReadingViewports();
 if(pages[current]?.scene==='S19'){restoreOwnedCaptionViewport();syncS19CaptionViewport();return;}restoreS19CaptionViewport();
 let parentDocument;try{if(window.parent===window)return;parentDocument=window.parent.document;}catch{return;}
 const scene=pages[current]?.scene,landscape=innerWidth>innerHeight,short=landscape&&innerHeight<=380;
 const foreign=activeLang==='en'&&['S01','S11','S12','S18','S20'].includes(scene)||activeLang==='ja'&&['S15','S20'].includes(scene);
 const shortScene=short&&(['S11','S13','S14','S20'].includes(scene)||scene==='S12'&&activeLang==='ja'||scene==='S15'&&['en','ja'].includes(activeLang));
 const decoded=scenePanel.classList.contains('has-wide-art')&&!wideArt.hidden;
 const affected=(foreign&&landscape&&(innerHeight<=520||scene==='S20')||shortScene)&&decoded;
 const host=parentDocument.getElementById('ag-caption-content');
 if(!affected||!host||!host.getClientRects().length){restoreOwnedCaptionViewport();return;}
 if(ownedCaptionElement!==host){restoreOwnedCaptionViewport();ownedCaptionElement=host;for(const name of['max-height','overflow-y','overscroll-behavior'])ownedCaptionStyles.set(name,{value:host.style.getPropertyValue(name),priority:host.style.getPropertyPriority(name)});}
 const style=window.parent.getComputedStyle(host),bodyStyle=window.parent.getComputedStyle(host.querySelector('p')||host),line=parseFloat(bodyStyle.lineHeight)||parseFloat(bodyStyle.fontSize)*1.4,frame=window.frameElement.getBoundingClientRect(),caption=host.getBoundingClientRect();
 const padding=(parseFloat(style.paddingTop)||0)+(parseFloat(style.paddingBottom)||0),border=(parseFloat(style.borderTopWidth)||0)+(parseFloat(style.borderBottomWidth)||0);
 const labels=[...artSceneLabels.children].filter(e=>e.getClientRects().length);
 if(!labels.length)return;
 const first=Math.min(...labels.map(e=>e.getBoundingClientRect().top+frame.top));
 const maximumRows=shortScene||activeLang==='ja'&&['S15','S20'].includes(scene)||activeLang==='en'&&scene==='S01'?2:3;
 const rows=Math.max(2,Math.min(maximumRows,Math.floor((first-caption.top-padding-border-4)/line)));
 const height=rows*line+(style.boxSizing==='border-box'?padding+border:0),max=height.toFixed(3)+'px';
 if(!Number.isFinite(parseFloat(host.style.maxHeight))||Math.abs(parseFloat(host.style.maxHeight)-height)>.01)host.style.maxHeight=max;
 if(host.style.overflowY!=='auto')host.style.overflowY='auto';
 if(host.style.overscrollBehavior!=='contain')host.style.overscrollBehavior='contain';
}
function syncSummaryReadingCard(){
 if(!pages[current]?.summary)return;
 let top=58,bottom=58,left=60,right=60;
 try{if(window.parent!==window){
  const parentDocument=window.parent.document,frame=window.frameElement.getBoundingClientRect();
  const shown=id=>{const e=parentDocument.getElementById(id);return e&&!e.hidden&&e.getClientRects().length&&window.parent.getComputedStyle(e).visibility!=='hidden'?e.getBoundingClientRect():null;};
  for(const id of['ag-reader-back','ag-reader-toc-btn']){const r=shown(id);if(r)top=Math.max(top,r.bottom-frame.top+10);}
  for(const id of['ag-auto-toggle','ag-pure-toggle']){const r=shown(id);if(r)bottom=Math.max(bottom,innerHeight+frame.top-r.top+10);}
  const previous=shown('ag-prev'),next=shown('ag-next');if(previous)left=Math.max(left,previous.right-frame.left+12);if(next)right=Math.max(right,innerWidth+frame.left-next.left+12);
 }}catch{}
 const host=$('#summary-overlay'),parent=host.parentElement.getBoundingClientRect(),artFrame=$('#art-frame').getBoundingClientRect();
 const width=Math.max(80,innerWidth-left-right),height=Math.max(80,innerHeight-top-bottom);
 const wideNative=['zh-Hant','zh-Hans'].includes(activeLang)&&artFrame.width>=900;
 for(const[name,value]of[['--summary-card-top',top-parent.top],['--summary-card-left',left-parent.left],['--summary-card-width',width],['--summary-card-height',height],['--summary-authored-font',wideNative?artFrame.width*.022:18]]){const text=value.toFixed(3)+'px';if(host.style.getPropertyValue(name)!==text)host.style.setProperty(name,text);}
 for(const[name,value]of[['--summary-authored-weight',wideNative?'700':'400'],['--summary-authored-leading',wideNative?'1.45':'1.8']])if(host.style.getPropertyValue(name)!==value)host.style.setProperty(name,value);
 if(host.tabIndex!==0)host.tabIndex=0;if(host.getAttribute('role')!=='region')host.setAttribute('role','region');const summaryLabel={'zh-Hant':'本頁總結，可捲動閱讀','zh-Hans':'本页总结，可滚动阅读','en':'This page’s summary; scroll to read','ja':'本頁のまとめ。スクロールして読めます'}[activeLang];if(host.getAttribute('aria-label')!==summaryLabel)host.setAttribute('aria-label',summaryLabel);
}
new MutationObserver(()=>{queueDocumentControlSpace();}).observe(scenePanel,{childList:true,subtree:true,attributes:true,attributeFilter:['class','hidden']});
try{if(window.parent!==window){const caption=window.parent.document.getElementById('ag-caption-content');if(caption){const observer=new MutationObserver(()=>queueDocumentControlSpace());observer.observe(caption,{childList:true,subtree:true,attributes:true,attributeFilter:['style','class','hidden']});parentControlObservers.push(observer);}}}catch{}
window.addEventListener('pagehide',restoreOwnedCaptionViewport);
// Keep S19 narration beside the sleeping monster when needed, allowing every
// line of the current cue to remain visible at the original font size.
const s19CaptionStyles=new Map();let s19CaptionElement=null,s19CaptionHadStyle=false,s19CaptionMode='',s19ObservedCue='',s19CaptionCue='',s19CaptionScroll=0,s19CaptionLaneKey='',s19CaptionTabindex=null;
function s19CaptionKeydown(event){if(event.currentTarget===s19CaptionElement&&['PageUp','PageDown'].includes(event.key))event.stopPropagation();}
function restoreS19CaptionViewport(){
 if(s19CaptionElement)for(const[name,saved]of s19CaptionStyles){if(saved.value)s19CaptionElement.style.setProperty(name,saved.value,saved.priority);else s19CaptionElement.style.removeProperty(name);}
 if(s19CaptionElement){s19CaptionElement.removeEventListener('keydown',s19CaptionKeydown);if(s19CaptionTabindex?.present)s19CaptionElement.setAttribute('tabindex',s19CaptionTabindex.value);else s19CaptionElement.removeAttribute('tabindex');}
 if(s19CaptionElement)s19CaptionElement.scrollTop=s19CaptionCue===String(current)?s19CaptionScroll:0;
 if(s19CaptionElement&&!s19CaptionHadStyle&&!s19CaptionElement.style.length)s19CaptionElement.removeAttribute('style');s19CaptionStyles.clear();s19CaptionElement=null;s19CaptionMode='';s19CaptionCue='';s19CaptionLaneKey='';s19CaptionTabindex=null;
}
function ownS19CaptionViewport(host,mode){
 if(s19CaptionElement&&(s19CaptionElement!==host||s19CaptionMode!==mode))restoreS19CaptionViewport();
 if(!s19CaptionElement){s19CaptionElement=host;s19CaptionHadStyle=host.hasAttribute('style');s19CaptionCue=String(current);s19CaptionScroll=host.scrollTop;s19CaptionTabindex={present:host.hasAttribute('tabindex'),value:host.getAttribute('tabindex')};host.setAttribute('tabindex','0');host.addEventListener('keydown',s19CaptionKeydown);for(const name of['position','left','right','top','width','margin','max-height','overflow-y','overscroll-behavior'])s19CaptionStyles.set(name,{value:host.style.getPropertyValue(name),priority:host.style.getPropertyPriority(name)});}s19CaptionMode=mode;
}
function syncS19HindranceCaptionLane(parentDocument,host){
 const active=parentDocument.body.dataset.pure!=='true'&&innerWidth>innerHeight&&scenePanel.classList.contains('has-wide-art')&&!wideArt.hidden;
 if(!active||!host?.getClientRects().length){restoreS19CaptionViewport();return;}
 const laneKey=[current,innerWidth,innerHeight,activeLang,host.textContent].join('|');if(s19CaptionMode==='hindrance-quiet-upper-lane'&&s19CaptionLaneKey!==laneKey)restoreS19CaptionViewport();
 const band=parentDocument.getElementById('ag-caption-band'),back=parentDocument.getElementById('ag-reader-back'),sloth=[45.1,2.5,8.9,18.2];if(!band||!back?.getClientRects().length||!sloth){restoreS19CaptionViewport();return;}
 const frame=window.frameElement.getBoundingClientRect(),wide=wideArt.getBoundingClientRect(),bandStyle=parent.getComputedStyle(band),style=parent.getComputedStyle(host),bodyStyle=parent.getComputedStyle(host.querySelector('p')||host),line=parseFloat(bodyStyle.lineHeight)||parseFloat(bodyStyle.fontSize)*1.4;
 const left=back.getBoundingClientRect().right+8,right=frame.left+wide.left+sloth[0]/100*wide.width-8,top=band.getBoundingClientRect().top+(parseFloat(bandStyle.paddingTop)||0),padding=(parseFloat(style.paddingTop)||0)+(parseFloat(style.paddingBottom)||0),border=(parseFloat(style.borderTopWidth)||0)+(parseFloat(style.borderBottomWidth)||0),height=line+(style.boxSizing==='border-box'?padding+border:0);
 if(right<=left||!Number.isFinite(height)){restoreS19CaptionViewport();return;}
 if(innerHeight>520&&!(s19CaptionMode==='hindrance-quiet-upper-lane'&&s19CaptionLaneKey===laneKey)){
  const box=host.getBoundingClientRect(),sleepy={left:frame.left+wide.left+sloth[0]/100*wide.width,top:frame.top+wide.top+sloth[1]/100*wide.height};sleepy.right=sleepy.left+sloth[2]/100*wide.width;sleepy.bottom=sleepy.top+sloth[3]/100*wide.height;
  const pieces=[],walker=parentDocument.createTreeWalker(host,NodeFilter.SHOW_TEXT);while(walker.nextNode()){if(!walker.currentNode.data.trim())continue;const range=parentDocument.createRange();range.selectNodeContents(walker.currentNode);for(const r of range.getClientRects())if(r.width&&r.height&&r.bottom>box.top&&r.top<box.bottom)pieces.push(r);}
  const firstTop=Math.min(...pieces.map(r=>r.top)),touches=pieces.some(r=>r.top>firstTop+line*.5&&Math.min(r.right,sleepy.right)>Math.max(r.left,sleepy.left)&&Math.min(r.bottom,sleepy.bottom)>Math.max(r.top,sleepy.top));if(!touches){restoreS19CaptionViewport();return;}
 }
 ownS19CaptionViewport(host,'hindrance-quiet-upper-lane');s19CaptionLaneKey=laneKey;
 const values={'position':'fixed','left':left.toFixed(3)+'px','right':'auto','top':top.toFixed(3)+'px','width':(right-left).toFixed(3)+'px','margin':'0px','max-height':'none','overflow-y':'auto','overscroll-behavior':'contain'};for(const[name,value]of Object.entries(values))if(host.style.getPropertyValue(name)!==value)host.style.setProperty(name,value);
}
function syncS19CaptionViewport(){
 let parentDocument;try{if(parent===window){restoreS19CaptionViewport();return;}parentDocument=parent.document;}catch{restoreS19CaptionViewport();return;}
 const host=parentDocument.getElementById('ag-caption-content'),cue=String(current);
 if(s19ObservedCue!==cue){if(s19CaptionElement&&s19CaptionCue!==cue)restoreS19CaptionViewport();if(host&&pages[current]?.scene==='S19')host.scrollTop=0;s19ObservedCue=cue;}
 if(pages[current]?.scene!=='S19'){restoreS19CaptionViewport();return;}
 syncS19HindranceCaptionLane(parentDocument,host);
}
window.addEventListener('pagehide',restoreS19CaptionViewport);

// The decoded S10 illustration keeps narration and scripture in their
// original scroll hosts at the original font sizes. The narrow source lane
// uses only the real gap between the fixed scripture cue and Pure button.
const s10ReadingOwners=new Map();let s10ReadingCue='',s10ReadingProfile='',s10ReadingConnected=true;
function s10ReadingKeydown(event){if(s10ReadingOwners.has(event.currentTarget)&&['PageUp','PageDown'].includes(event.key))event.stopPropagation();}
function restoreS10ReadingViewports(){
 for(const[e,r]of s10ReadingOwners){
  for(const[name,saved]of r.styles){if(saved.value)e.style.setProperty(name,saved.value,saved.priority);else e.style.removeProperty(name);}
  if(r.tab.present)e.setAttribute('tabindex',r.tab.value);else e.removeAttribute('tabindex');
  e.removeEventListener('keydown',s10ReadingKeydown);e.scrollTop=r.cue===String(current)?r.scroll:0;
  if(!r.hadStyle&&!e.style.length)e.removeAttribute('style');
 }
 s10ReadingOwners.clear();s10ReadingCue='';s10ReadingProfile='';
}
function ownS10ReadingHost(e,values){
 let r=s10ReadingOwners.get(e);
 if(!r){r={styles:new Map(),tab:{present:e.hasAttribute('tabindex'),value:e.getAttribute('tabindex')},hadStyle:e.hasAttribute('style'),scroll:e.scrollTop,cue:String(current)};s10ReadingOwners.set(e,r);e.setAttribute('tabindex','0');e.addEventListener('keydown',s10ReadingKeydown);}
 for(const[name,value]of Object.entries(values)){if(!r.styles.has(name))r.styles.set(name,{value:e.style.getPropertyValue(name),priority:e.style.getPropertyPriority(name)});if(e.style.getPropertyValue(name)!==value)e.style.setProperty(name,value);}
}
function restoreS10SourceHosts(){
 for(const[e,r]of [...s10ReadingOwners])if(e.id==='ag-scripture-preview'||e.id==='ag-sheet-verse'||e.matches('.verse-body')){for(const[name,saved]of r.styles){if(saved.value)e.style.setProperty(name,saved.value,saved.priority);else e.style.removeProperty(name);}if(r.tab.present)e.setAttribute('tabindex',r.tab.value);else e.removeAttribute('tabindex');e.removeEventListener('keydown',s10ReadingKeydown);e.scrollTop=r.cue===String(current)?r.scroll:0;if(!r.hadStyle&&!e.style.length)e.removeAttribute('style');s10ReadingOwners.delete(e);}
}
function syncS10ReadingViewports(){
 let doc=document,embedded=false,pure=false;try{if(parent!==window){doc=parent.document;embedded=true;pure=doc.body.dataset.pure==='true';}}catch{restoreS10ReadingViewports();return;}
 const active=s10ReadingConnected&&pages[current]?.scene==='S10'&&innerWidth>innerHeight&&scenePanel.classList.contains('has-wide-art')&&!wideArt.hidden&&wideArt.complete&&wideArt.naturalWidth>0&&!pure&&!$('.page').classList.contains('reader-subtitles-hidden');
 if(!active){restoreS10ReadingViewports();return;}
 const profile=[embedded,innerWidth,innerHeight,activeLang].join('|');if(s10ReadingCue!==String(current)||s10ReadingProfile!==profile){restoreS10ReadingViewports();s10ReadingCue=String(current);s10ReadingProfile=profile;}
 const cap=doc.getElementById(embedded?'ag-caption-content':'caption');
 if(cap?.getClientRects().length){
  const view=doc.defaultView,style=view.getComputedStyle(cap),body=view.getComputedStyle(cap.querySelector('p')||cap),line=parseFloat(body.lineHeight)||parseFloat(body.fontSize)*1.4,padding=(parseFloat(style.paddingTop)||0)+(parseFloat(style.paddingBottom)||0),border=(parseFloat(style.borderTopWidth)||0)+(parseFloat(style.borderBottomWidth)||0);
  const rows=innerHeight<=380?1:innerHeight<=520?2:3;if(innerHeight<=520||cap.scrollHeight>line*rows+padding+border+.5)ownS10ReadingHost(cap,{'max-height':(line*rows+(style.boxSizing==='border-box'?padding+border:0)).toFixed(3)+'px','overflow-y':'auto','overscroll-behavior':'contain'});
 }
 if(innerHeight>520)return;
 const host=embedded?doc.getElementById('ag-scripture-preview'):doc.querySelector('.verse-body');
 if(!host?.getClientRects().length){restoreS10SourceHosts();return;}
 const style=doc.defaultView.getComputedStyle(embedded?host:host.querySelector('#verse')||host),line=parseFloat(style.lineHeight)||parseFloat(style.fontSize)*1.7;
 const values={'max-height':line.toFixed(3)+'px','overflow-y':'auto','overscroll-behavior':'contain'};
 if(embedded){
  const cue=doc.querySelector('.ag-scripture-cue'),pureButton=doc.getElementById('ag-pure-toggle');
  if(!cue?.getClientRects().length||!pureButton?.getClientRects().length){restoreS10SourceHosts();return;}
  const c=cue.getBoundingClientRect(),p=pureButton.getBoundingClientRect(),left=c.right+8,width=p.left-8-left;
  if(width<100){restoreS10SourceHosts();return;}
  Object.assign(values,{'display':'block','-webkit-line-clamp':'unset','position':'fixed','left':left.toFixed(3)+'px','right':'auto','top':c.top.toFixed(3)+'px','width':width.toFixed(3)+'px','max-width':'none','margin':'0px'});
  const modal=doc.getElementById('ag-sheet-verse');if(modal)ownS10ReadingHost(modal,{});
 }
 ownS10ReadingHost(host,values);
}
window.addEventListener('pagehide',()=>{s10ReadingConnected=false;restoreS10ReadingViewports();});
window.addEventListener('pageshow',()=>{s10ReadingConnected=true;queueDocumentControlSpace();});

// The decoded S19 plate owns its reviewed image-relative labels. Link the
// coordinator's translation to its live variables, then cancel only that shift.
// This also handles a reset that clears the variables after a numeric translate.
(() => {
 const linked=new Map(),observers=[],syntax=document.createElement('span').style;
 syntax.setProperty('translate','var(--reader-label-shift-x, 0px) var(--reader-label-shift-y, 0px)');
 const live=syntax.getPropertyValue('translate'),style=document.createElement('style');
 style.id='mindfulness-s19-derived-placement';style.disabled=true;
 style.textContent='.page:is([data-scene="S10"],[data-scene="S19"]) .scene.has-wide-art #art-overlays > .art-overlay{transform:translate(calc(0px - var(--reader-label-shift-x,0px)),calc(0px - var(--reader-label-shift-y,0px))) !important;}';
 document.head.append(style);
 let queued=false,frame=0,connected=false;
 function restore(){
  style.disabled=true;
  for(const[e,r]of linked){
   if(e.style.getPropertyValue('translate')===live&&e.style.getPropertyPriority('translate')==='important'){
    if(r.value)e.style.setProperty('translate',r.value,r.priority);else e.style.removeProperty('translate');
   }
   if(!r.hadStyle&&!e.style.length)e.removeAttribute('style');
  }
  linked.clear();
 }
 function sync(){
  if(pages[current]?.scene==='S10')syncS10ReadingViewports();
  let pure=pages[current]?.scene==='S10'&&$('.page').classList.contains('reader-subtitles-hidden');try{pure=pure||(parent!==window&&parent.location.origin===location.origin&&parent.document.body.dataset.pure==='true');}catch{}
  const active=['S10','S19'].includes(pages[current]?.scene)&&(pages[current]?.scene!=='S10'||innerWidth>innerHeight)&&scenePanel.classList.contains('has-wide-art')&&!wideArt.hidden&&wideArt.complete&&wideArt.naturalWidth>0&&!pure;
  if(!active){restore();return;}
  style.disabled=false;
  const layer=$('#art-overlays');
  for(const[e,r]of linked)if(!e.isConnected||!layer.contains(e)){
   if(e.style.getPropertyValue('translate')===live&&e.style.getPropertyPriority('translate')==='important'){
    if(r.value)e.style.setProperty('translate',r.value,r.priority);else e.style.removeProperty('translate');
   }
   linked.delete(e);
  }
  for(const e of layer.children){
   if(!e.classList.contains('art-overlay'))continue;
   if(!linked.has(e))linked.set(e,{value:e.style.getPropertyValue('translate'),priority:e.style.getPropertyPriority('translate'),hadStyle:e.hasAttribute('style')});
   if(e.style.getPropertyValue('translate')!==live||e.style.getPropertyPriority('translate')!=='important')e.style.setProperty('translate',live,'important');
  }
 }
 function schedule(){if(!connected||queued)return;queued=true;frame=requestAnimationFrame(()=>{frame=0;queued=false;if(connected)sync();});}
 function cleanup(){connected=false;if(frame)cancelAnimationFrame(frame);frame=0;queued=false;for(const o of observers)o.disconnect();observers.length=0;restore();}
 function reconnect(){
  cleanup();connected=true;
  const scene=new MutationObserver(schedule);scene.observe(document.querySelector('.page'),{attributes:true,attributeFilter:['data-scene','class'],childList:true,subtree:true});observers.push(scene);
  const image=new MutationObserver(schedule);image.observe(wideArt,{attributes:true,attributeFilter:['src','hidden']});observers.push(image);
  const labels=new MutationObserver(schedule);labels.observe($('#art-overlays'),{attributes:true,attributeFilter:['style'],childList:true,subtree:true});observers.push(labels);
  try{if(parent!==window&&parent.location.origin===location.origin){const mode=new MutationObserver(()=>{schedule();if(['S10','S19'].includes(pages[current]?.scene))queueDocumentControlSpace();});mode.observe(parent.document.body,{attributes:true,attributeFilter:['data-pure']});observers.push(mode);}}catch{}
  schedule();
 }
 wideArt.addEventListener('error',schedule);window.addEventListener('resize',schedule);window.visualViewport?.addEventListener('resize',schedule);
 window.addEventListener('pagehide',cleanup);window.addEventListener('pageshow',reconnect);document.fonts.ready.then(schedule);reconnect();
})();

// Book-owned, finite responsive control exceptions. No art, words, or fonts move.
(() => {
  const owned=new Map(),observers=[];
  let queued=false;
  const page=document.querySelector('.page'),wide=document.getElementById('wide-art');
  if(!page||!wide)return;
  function restore(){
    for(const[element,record]of owned){
      for(const[name,[value,priority]]of Object.entries(record.properties)){if(value)element.style.setProperty(name,value,priority);else element.style.removeProperty(name);}
      if(!record.hadStyle&&!element.style.length)element.removeAttribute('style');
      if(record.bookResponsive){if(record.bookResponsive.present)element.setAttribute('data-book-responsive-control',record.bookResponsive.value);else element.removeAttribute('data-book-responsive-control');}
      delete element.dataset.mindfulnessResponsiveControl;
    }
    owned.clear();
  }
  function write(element,properties,vector){
    if(!element||element.hidden||element.classList.contains('is-finish'))return;
    const[dx,dy]=vector;if(Math.hypot(dx,dy)>64.001)throw Error('Mindfulness responsive control exceeded64px.');
    owned.set(element,{hadStyle:element.hasAttribute('style'),properties:Object.fromEntries(Object.keys(properties).map(name=>[name,[element.style.getPropertyValue(name),element.style.getPropertyPriority(name)]]))});
    for(const[name,value]of Object.entries(properties))element.style.setProperty(name,value);
    element.dataset.mindfulnessResponsiveControl=JSON.stringify({scene:page.dataset.scene,dx,dy});
  }
  const S19_CONTROL_PLANS={"phone":{"prev":{"v":[-5.9,-7.2]},"next":{"v":[6,30.5]}},"ipad":{"prev":{"v":[0,0],"mode":"transparent-44"},"next":{"v":[12,50.2],"mode":"opaque-44"}},"short-landscape":{"prev":{"v":[0.7,55.9],"mode":"transparent-44"},"next":{"v":[4,34.6],"mode":"transparent-44"}}};
  function rememberS19(element,names){
    let record=owned.get(element);
    if(!record){record={hadStyle:element.hasAttribute('style'),properties:{},bookResponsive:{present:element.hasAttribute('data-book-responsive-control'),value:element.getAttribute('data-book-responsive-control')}};owned.set(element,record);}
    for(const name of names)if(!Object.hasOwn(record.properties,name))record.properties[name]=[element.style.getPropertyValue(name),element.style.getPropertyPriority(name)];
  }
  function applyS19Controls(host){
    if(innerHeight>innerWidth){
      const offset=window.frameElement.getBoundingClientRect(),art=wide.getBoundingClientRect(),top=offset.top+art.bottom+8;
      for(const side of['prev','next']){const e=host.getElementById('ag-'+side);if(!e||e.hidden||e.classList.contains('is-finish')||!e.getClientRects().length)continue;const r=e.getBoundingClientRect(),dy=top-r.top;if(top<0||top+r.height>parent.innerHeight)continue;const baseTotalY=(r.top+r.bottom)/2-parent.innerHeight/2;rememberS19(e,['translate']);e.style.setProperty('translate','0px '+dy.toFixed(3)+'px');e.dataset.bookResponsiveControl=JSON.stringify({scene:'S19',profile:'portrait-native-flow',dx:0,dy,baseTotalY,totalDy:baseTotalY+dy,imageBottom:top-8,reason:'portrait-below-complete-image'});}return;
    }
    const profile=innerHeight<=380?'short-landscape':innerHeight<=520?'phone':'ipad';
    const plans=S19_CONTROL_PLANS,plan=plans[profile];
    const offset=window.frameElement.getBoundingClientRect(),plate=wide.getBoundingClientRect(),guards={prev:[14.9,29.5,16.2,34.1],next:[68.8,30,15.3,32]};
    const intersects=(a,b)=>Math.min(a.right,b.right)-Math.max(a.left,b.left)>.2&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>.2;
    for(const[side,spec]of Object.entries(plan)){
      const e=host.getElementById('ag-'+side);if(!e||e.hidden||e.classList.contains('is-finish')||!e.getClientRects().length)continue;
      const r=e.getBoundingClientRect(),sharedName='--ag-'+side+'-shift-y',sharedY=parseFloat(e.style.getPropertyValue(sharedName))||0,b=guards[side],a={left:offset.left+plate.left+b[0]/100*plate.width,top:offset.top+plate.top+b[1]/100*plate.height};a.right=a.left+b[2]/100*plate.width;a.bottom=a.top+b[3]/100*plate.height;
      if(!intersects(a,r))continue;
      const[dx,dy]=spec.v,mode=spec.mode||'native',cs=parent.getComputedStyle(e),nativeRailX=cs.left!=='auto'?parseFloat(cs.left)+r.width/2:parent.innerWidth-parseFloat(cs.right)-r.width/2,nativeSize=[r.width,r.height],baseTotalY=(r.top+r.bottom)/2-parent.innerHeight/2;
      if(Math.hypot(dx,dy)>64)throw Error('Mindfulness S19 arrow exceeded landscape64px.');rememberS19(e,['translate']);
      if(mode!=='native'){
        const properties={'width':'44px','min-width':'44px','max-width':'44px','height':'44px','min-height':'44px','max-height':'44px','padding':'0px','box-sizing':'border-box','font-size':cs.fontSize,'line-height':cs.lineHeight,'font-weight':cs.fontWeight,'font-family':cs.fontFamily};
        if(mode==='transparent-44')Object.assign(properties,{'border':'0px none transparent','background':'transparent','box-shadow':'none','backdrop-filter':'none','-webkit-backdrop-filter':'none'});
        rememberS19(e,Object.keys(properties));for(const[name,value]of Object.entries(properties))e.style.setProperty(name,value,'important');
      }
      const sized=e.getBoundingClientRect(),resizeDx=(sized.left+sized.right-r.left-r.right)/2,ownX=dx-((sized.left+sized.right)/2-nativeRailX),ownY=dy-((sized.top+sized.bottom)/2-parent.innerHeight/2);
      const liveY='calc('+(dy-((sized.top+sized.bottom)/2-parent.innerHeight/2-sharedY))+'px - var('+sharedName+', 0px))';e.style.setProperty('translate',ownX+'px '+liveY);e.dataset.bookResponsiveControl=JSON.stringify({scene:'S19',profile,mode,nativeRailCenter:[nativeRailX,parent.innerHeight/2],nativeSize,dx:ownX,dy:ownY,baseTotalY,resizeDx,totalDx:dx,totalDy:dy,liveY,reason:'measured-complete-monsters-and-glyph-clearance'});
    }
  }

  function apply(){
    restore();let host=null;
    try{const url=new URL(parent.location.href);if(parent!==window&&url.origin===location.origin&&url.pathname.endsWith('/game_antigravity/reader.html')&&url.searchParams.get('book')==='mindfulness')host=parent.document;}catch{}
    if(!host||host.body.dataset.pure==='true'||wide.hidden||!wide.complete||!wide.naturalWidth)return;
    if(page.dataset.scene==='S19'){if(document.querySelector('.scene').classList.contains('has-wide-art'))applyS19Controls(host);return;}
    const scene=page.dataset.scene,portrait=innerHeight>innerWidth&&innerWidth<600,short=innerWidth>=720&&innerWidth>innerHeight&&innerHeight<=380;
    const lang=window.MINDFULNESS_I18N?.resolveLang?.()||document.documentElement.lang;
    const shift=(id,x,y,extra={})=>write(host.getElementById(id),{translate:x+'px '+y+'px',...extra},[x,y]);
    if(portrait){
      if(scene==='S01')shift('ag-prev',0,-24);
      if(scene==='S03')shift('ag-prev',-6,-63.7);
      if(scene==='S11'){shift('ag-prev',-10,-12);shift('ag-next',10,-12);}
      if(['S13','S14'].includes(scene)&&lang==='ja')shift('ag-next',0,-64,{'height':'44px','min-height':'44px','max-height':'44px'});
    }
    // Keep the complete autoplay label and icon at the bottom safe boundary;
    // only its redundant inline padding is compacted on this narrow scene.
    if(short&&scene==='S03')shift('ag-auto-toggle',-6,8,{'padding-left':'2px','padding-right':'2px'});
  }
  function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;apply();});}
  function cleanup(){for(const observer of observers)observer.disconnect();observers.length=0;restore();}
  function reconnect(){
    cleanup();
    const native=new MutationObserver(schedule);native.observe(page,{attributes:true,attributeFilter:['data-scene','class'],childList:true,subtree:true});observers.push(native);
    const picture=new MutationObserver(schedule);picture.observe(wide,{attributes:true,attributeFilter:['hidden','src']});observers.push(picture);
    try{if(parent!==window&&parent.location.origin===location.origin){
      const mode=new MutationObserver(schedule);mode.observe(parent.document.body,{attributes:true,attributeFilter:['data-pure']});observers.push(mode);
      for(const id of ['ag-prev','ag-next','ag-auto-toggle']){const control=parent.document.getElementById(id);if(!control)continue;const size=new ResizeObserver(schedule);size.observe(control);observers.push(size);const sharedName=id==='ag-prev'?'--ag-prev-shift-y':id==='ag-next'?'--ag-next-shift-y':null;let lastShared=sharedName?control.style.getPropertyValue(sharedName):'';const state=new MutationObserver(changes=>{const value=sharedName?control.style.getPropertyValue(sharedName):'',changed=value!==lastShared;lastShared=value;if(changes.some(change=>change.attributeName!=='style')||(changed&&page.dataset.scene==='S19'))schedule();});state.observe(control,{attributes:true,attributeFilter:['class','hidden','disabled','style'],childList:true,subtree:true});observers.push(state);}
      parent.document.fonts.ready.then(schedule);
    }}catch{}
    schedule();
  }
  window.SutraZenMindfulnessResponsiveControls=Object.freeze({schedule,cleanup,reconnect});
  wide.addEventListener('error',schedule);window.addEventListener('resize',schedule);window.visualViewport?.addEventListener('resize',schedule);window.addEventListener('pagehide',cleanup);window.addEventListener('pageshow',reconnect);document.fonts.ready.then(schedule);reconnect();
})();

for(const scene of BOOK.scenes)$('#page-select').add(new Option(`${scene.id.slice(1)} · ${i18n.getSceneTitle(scene.id,activeLang,scene.title)}`,scene.id));
$('#page-select').add(new Option(i18n.getSceneTitle('afterword',activeLang,'製作說明｜走入經藏的起點'),'afterword'));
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
$('#open-verse').onclick=()=>{prepareVerseDialog();$('#verse-dialog').showModal();$('.verse-scroll').scrollTop=0;};
const readingText = 'select,input,textarea,.verse-body,.verse-scroll,#summary-text,#summary-overlay,#reader-summary-caption';
document.addEventListener('keydown', event => {
  if ($('#verse-dialog').open || $('#image-dialog').open || event.target.closest(readingText) ||
      event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault(); showPage(current + (event.key === 'ArrowRight' ? 1 : -1));
  }
});
let touchStart;
$('.page').addEventListener('touchstart', event => {
  touchStart = event.touches.length === 1 && !event.target.closest('a,' + readingText)
    ? {x: event.touches[0].clientX, y: event.touches[0].clientY} : null;
}, {passive:true});
$('.page').addEventListener('touchcancel', () => { touchStart = null; });
$('.page').addEventListener('touchend', event => {
  if (!touchStart) return;
  const dx = event.changedTouches[0].clientX - touchStart.x, dy = event.changedTouches[0].clientY - touchStart.y; touchStart = null;
  if (!window.getSelection()?.toString() && Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) {
    showPage(current + (dx < 0 ? 1 : -1));
  }
}, {passive:true});
matchMedia('(orientation:portrait)').addEventListener('change', event => {
  if (event.matches && $('#verse-dialog').open) $('#verse-dialog').close();
});
