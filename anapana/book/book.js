// Match the other readers: caption above the complete artwork, scripture below.
const $ = selector => document.querySelector(selector);
const i18n=window.ANAPANA_I18N;
const activeLang=i18n?i18n.resolveLang():'zh-Hant';
const uiText=i18n?i18n.getUI(activeLang):null;
const pages=i18n?i18n.getLocalizedPages(BOOK.pages,activeLang):BOOK.pages;
if(pages.length!==119)throw new Error('Authored page count changed.');
document.documentElement.lang=activeLang==='zh-Hant'?'zh-Hant-TW':activeLang;
const storageKey = 'sutrazen-anapana-page';
const sceneStarts = new Map(BOOK.scenes.map(scene => [scene.id, scene.start]));

let current = 0;
let measuredScene = null;
function paragraph(text) {
  const p = document.createElement('p'); p.textContent = text; return p;
}
function overlays(container, plan) {
  container.replaceChildren(...(plan?.artOverlay || []).map((o,overlayIndex) => {
    const label = document.createElement('div');
    label.className='art-overlay';localizedElement(label,o.text);label.dataset.color=o.color;label.dataset.originalLabel=o.text;label.dataset.overlayId=plan.id+'-'+overlayIndex;
    if (o.mobileMode === 'outside_image_when_width_below_600px') label.dataset.smallHint = 'true';
    for (const [key, value] of Object.entries({
      '--overlay-x': o.x + '%', '--overlay-y': o.y + '%', '--overlay-width': o.width + '%',
      '--overlay-font': o.fontSizeCqw + 'cqw', '--label-color': o.color, '--label-align': o.textAlign, '--label-line-height': '1.15',
    })) label.style.setProperty(key, value);
    nativeTeachingStyles.set(label,Object.fromEntries(['--overlay-x','--overlay-y','--overlay-width','--overlay-font','--label-align'].map(property=>[property,label.style.getPropertyValue(property)])));
    return label;
  }));
}
function quoteSource(q){return q.sourceHref||'../index.html#'+q.quoteId;}
function quoteHeading(q){return(q.originalRelation||q.relation)==='影片下緣引文'?q.source:q.relation+' · '+q.source;}
function scriptureText(item){
  return item.quotes.map(q=>[quoteHeading(q),q.text,...comparisonNotes(q),...(['en','ja'].includes(activeLang)&&q.originalSourceLabel?[q.originalSourceLabel]:[])].join('\n')).join('\n\n');
}
function prepareVerseDialog(){
  const item=pages[current],body=$('#dialog-verse');body.replaceChildren();
  if(item.context){const context=paragraph(item.context);context.className='source-context';body.append(context);}
  item.quotes.forEach((quote,index)=>{
    if(index)body.append('\n\n');const header=document.createElement('a');header.className='quote-source-link';header.textContent=quoteHeading(quote);setFullSourceURL(header,quoteSource(quote));body.append(header,'\n'+quote.text);appendComparisonNotes(body,quote);
  });
  if(item.sourceNote){const note=paragraph(item.sourceNote);note.className='source-note';body.append(note);}
  $('#dialog-source').hidden=!item.quotes.length;setSourceURL($('#dialog-source'),item.quotes.length?quoteSource(item.quotes[0]):null);
  document.querySelectorAll('.additional-source').forEach(element=>element.remove());
  for(const quote of item.quotes.slice(1)){const link=document.createElement('a');link.className='additional-source';link.textContent=uiText.additionalSource+quote.source;setSourceURL(link,quoteSource(quote));$('.verse-scroll').append(link);}
}

function renderScripture(item) {
  const verse = $('#verse'); verse.replaceChildren();
  if (item.context) {
    const context = paragraph(item.context);
    context.className = 'source-context'; verse.append(context);
  }
  for (const quote of item.quotes) {
    const card = document.createElement('article'); card.className = 'scripture-card'; card.dataset.quoteId = quote.quoteId;
    const source = document.createElement('h3'); source.textContent = quote.source;
    const body=document.createElement('blockquote');body.textContent=quote.text;appendComparisonNotes(body,quote);
    card.append(source,body);verse.append(card);
  }
  if (item.sourceNote) {
    const note = paragraph((activeLang==='zh-Hant'?'補充說明：':activeLang==='zh-Hans'?'补充说明：':activeLang==='ja'?'補足：':'Note: ')+item.sourceNote); note.className = 'source-note'; verse.append(note);
  }
}
function renderSummary(item) {
  const summary = $('#summary-text'); summary.replaceChildren();
  for (const entry of item.textSummary || []) {
    const section = document.createElement('section'); const heading = document.createElement('h3'); heading.textContent = entry.title; section.append(heading);
    for (const text of entry.paragraphs) section.append(paragraph(text));
    if (entry.rows.length) {
      const table = document.createElement('table'); const caption = document.createElement('caption'); caption.textContent=i18n.getLabel('十六勝行對照',activeLang).text; table.append(caption);
      for (const [title, steps] of entry.rows) {
        const row = document.createElement('tr'), name = document.createElement('th'), content = document.createElement('td');
        name.scope = 'row'; name.textContent = title; content.textContent = steps; row.append(name, content); table.append(row);
      }
      section.append(table);
    }
    summary.append(section);
  }
  if (item.editorialNote) {
    const footer = document.createElement('section'); const heading = document.createElement('h3'); heading.textContent=i18n.getLabel('閱讀說明',activeLang).text; footer.append(heading, ...item.editorialNote.map(paragraph)); summary.append(footer);
  }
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
  page.classList.toggle('text-summary-scene', Boolean(item.textSummary));
  $('#page-title').textContent = item.title;
  $('#narration').replaceChildren(...item.lines.map(paragraph));
  linkEditorialProviders();
  $('#caption').hidden = Boolean(item.textSummary);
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
  SutraZenPanelFocus.update($('#art-frame'), $('#art'), PANEL_FOCUS.scenes[item.scene], item.paragraphNumber);
  syncWideArtForCurrentImage(item.image);
  $('#summary-overlay').replaceChildren(...(plan?.summaryRows || []).map((text, i) => {
    const row=paragraph(i18n.getLabel(text,activeLang).text); row.className = 'summary-row'; row.style.top = (25 + 12 * i) + '%'; return row;
  }));
  $('#summary-text').replaceChildren(...(plan?.summaryRows||[]).map(text=>paragraph(i18n.getLabel(text,activeLang).text)));
  renderScripture(item);
  renderSummary(item);linkEditorialProviders();
  $('.scripture').hidden = !item.quotes.length && !item.sourceNote && !item.context;
  $('.verse-body').scrollTop = 0;
  $('#source-link').hidden = !item.quotes.length;
  setSourceURL($('#source-link'),item.quotes.length?quoteSource(item.quotes[0]):null);
  prepareVerseDialog();
  $('#open-verse').hidden = !item.quotes.length;
  $('#previous').disabled = index === 0; $('#next').disabled = index === pages.length - 1;
  $('#page-select').value = item.scene;
  $('#position-text').textContent=uiText.pagePos(index+1,pages.length);
  $('.scene').scrollTop = 0;
  if (window.scrollY) window.scrollTo(0, 0);
  const next = pages.slice(index + 1).find(p => p.image && p.image !== item.image);
  if(next){const wide=i18n?.getWideSrc(next.image);if(wide)new Image().src=wide;}
  layoutArtwork();
  queueArtworkGeometry();queueDocumentControlSpace();syncSharedUIText();
}
function renderOutsideHintText(hints){
  const outside=$('#outside-labels'),key=activeLang+'|'+hints.map(o=>o.text).join('|');
  if(outside.dataset.hintText===key)return;outside.dataset.hintText=key;outside.replaceChildren();if(!hints.length)return;
  outside.append(i18n.getLabel('由左到右：',activeLang).text);
  hints.forEach((item,index)=>{if(index)outside.append('／');const term=document.createElement('span');localizedElement(term,item.text);outside.append(term);});
}
function layoutArtwork() {
  const scene = $('.scene');
  const caption = $('#caption-sizer').getBoundingClientRect().height;
  const scripture = $('.scripture').hidden ? 0 : $('.scripture').getBoundingClientRect().height;
  scene.style.setProperty('--caption-space', caption + 'px');
  scene.style.setProperty('--scripture-space', scripture + 'px');
  scene.style.setProperty('--image-space-height', Math.max(1, scene.clientHeight - caption - scripture) + 'px');
  $('#closing-shade').hidden = true; $('#summary-text').hidden = !pages[current].textSummary;
  const narrow = $('#art-frame').getBoundingClientRect().width < 600;

  const activePanel = PANEL_FOCUS.scenes[pages[current].scene]?.pages[pages[current].paragraphNumber - 1];
  const hints = BOOK.scenes.find(s => s.id === pages[current].scene).artOverlay.filter(o =>
    o.mobileMode === 'outside_image_when_width_below_600px' && (!activePanel || activePanel === 'p3'));
  const allSmallHints=BOOK.scenes.find(s=>s.id===pages[current].scene).artOverlay.filter(o=>o.mobileMode==='outside_image_when_width_below_600px');
  const outsideMode=narrow||needsOutsideArtworkHints(allSmallHints);
  $('#art-frame').classList.toggle('small-art',outsideMode);
  const outsideHidden=!outsideMode||!hints.length||!pages[current].image;
  if($('#outside-labels').hidden!==outsideHidden)$('#outside-labels').hidden=outsideHidden;
  renderOutsideHintText(hints);
  $('.page').classList.toggle('has-outside-labels', !$('#outside-labels').hidden);
  scene.style.setProperty('--hint-space', $('#outside-labels').getBoundingClientRect().height + 'px');
}
const observer = new ResizeObserver(layoutArtwork);
observer.observe($('#caption-sizer')); observer.observe($('.scripture')); observer.observe($('#art-frame'));
observer.observe($('#outside-labels'));
window.addEventListener('resize', layoutArtwork); document.fonts.ready.then(layoutArtwork);
// This book's original image is the coordinate frame; the decoded wide plate
// extends its sides without changing the native BOOK or panel-focus records.
const scenePanel=$('.scene'),wideArt=$('#wide-art'),artSceneLabels=$('#art-scene-labels');
const nativeTeachingStyles=new WeakMap(),physicalLabelSpecs=new WeakMap();
let currentWideKey='',currentWideImage='',wideRequest=0,geometryQueued=false,documentSpaceQueued=false,documentSpaceFrame=0,documentSpaceConnected=true;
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
  for(const paragraph of document.querySelectorAll('#narration > p,#summary-text section:last-child > p')){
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
    const plan={...base,...(portrait?base.portrait:short?base.shortLandscape:{}),...(portrait&&innerWidth<=600?base.portraitNarrow:{})};
    if(['en','ja'].includes(activeLang)){
      if(Number.isFinite(plan.width))element.style.setProperty('--overlay-width',plan.width+'%');
      if(Number.isFinite(plan.fontSizeCqw))element.style.setProperty('--overlay-font',plan.fontSizeCqw+'cqw');
    }
    if(!decoded)continue;
    for(const[key,property]of[['x','--overlay-x'],['y','--overlay-y'],['width','--overlay-width']])if(Number.isFinite(plan[key]))element.style.setProperty(property,plan[key]+'%');
    if(plan.align)element.style.setProperty('--label-align',plan.align);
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
    if(item.fontFeatures)label.style.fontFeatureSettings=item.fontFeatures;
    if(item.lineHeight)label.style.lineHeight=String(item.lineHeight);
    if(item.rubyOffset)label.style.setProperty('--art-ruby-offset',item.rubyOffset);
    if(item.html)label.innerHTML=item.html;else label.textContent=item.text;
    // Keep authored circled numerals even on platforms whose Latin default
    // lacks those glyphs; only the numeral receives the symbol fallback.
    const walker=document.createTreeWalker(label,NodeFilter.SHOW_TEXT),nodes=[];
    while(walker.nextNode())if(/[①-⑳]/u.test(walker.currentNode.data))nodes.push(walker.currentNode);
    for(const node of nodes){const fragment=document.createDocumentFragment();for(const part of node.data.split(/([①-⑳])/u)){if(!part)continue;if(/^[①-⑳]$/u.test(part)){const symbol=document.createElement('span');symbol.className='art-circled-number';symbol.textContent=part;fragment.append(symbol);}else fragment.append(part);}node.replaceWith(fragment);}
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
    const plan={...base,...(portrait?base.portrait:short?base.shortLandscape:{}),...(portrait&&innerWidth<=600?base.portraitNarrow:{})};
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
  requestAnimationFrame(()=>{geometryQueued=false;syncWideArtGeometry();applyTeachingArtLayout(scenePanel.classList.contains('has-wide-art')&&!wideArt.hidden);applyPhysicalLabelVariants();});
}
function clearWideArt(){
  wideArt.hidden=true;scenePanel.classList.remove('has-wide-art');document.body.classList.remove('ag-has-wide-art');
  renderSceneArtLabels(false);syncWidePanelFocus();queueDocumentControlSpace();
}
async function revealWideArt(){
  const request=wideRequest,source=currentWideKey;
  if(!source||wideArt.getAttribute('src')!==source||!wideArt.complete||!wideArt.naturalWidth)return;
  try{if(typeof wideArt.decode==='function')await wideArt.decode();}catch{if(request===wideRequest)clearWideArt();return;}
  if(request!==wideRequest||source!==currentWideKey||wideArt.getAttribute('src')!==source)return;
  wideArt.hidden=false;scenePanel.classList.add('has-wide-art');document.body.classList.add('ag-has-wide-art');
  renderSceneArtLabels(true);syncWideArtGeometry();queueArtworkGeometry();queueDocumentControlSpace();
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
    const frame=window.frameElement.getBoundingClientRect(),content=scenePanel.getBoundingClientRect(),host=(pages[current]?.textSummary?$('#summary-text'):$('#narration')).getBoundingClientRect();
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
function queueDocumentControlSpace(){if(!documentSpaceConnected||documentSpaceQueued)return;documentSpaceQueued=true;documentSpaceFrame=requestAnimationFrame(()=>{documentSpaceFrame=0;documentSpaceQueued=false;if(!documentSpaceConnected)return;syncDocumentControlSpace();if(typeof syncResponsiveHintFlow==='function')syncResponsiveHintFlow();if(typeof syncSummaryReadingCard==='function')syncSummaryReadingCard();if(typeof syncOwnedCaptionViewport==='function')syncOwnedCaptionViewport();if(typeof syncOwnedScriptureViewport==='function')syncOwnedScriptureViewport();});}
window.addEventListener('pagehide',()=>{documentSpaceConnected=false;if(documentSpaceFrame)cancelAnimationFrame(documentSpaceFrame);documentSpaceFrame=0;documentSpaceQueued=false;});
window.addEventListener('pageshow',()=>{documentSpaceConnected=true;});
const parentControlObservers=[];
function disconnectParentControls(){for(const observer of parentControlObservers)observer.disconnect();parentControlObservers.length=0;}
function watchParentControls(){disconnectParentControls();try{if(window.parent!==window)for(const id of['ag-reader-back','ag-reader-toc-btn','ag-next','ag-prev','ag-auto-toggle','ag-pure-toggle','ag-scripture-band','ag-caption-band']){const control=window.parent.document.getElementById(id);if(!control)continue;const resize=new ResizeObserver(queueDocumentControlSpace);resize.observe(control);parentControlObservers.push(resize);const mutation=new MutationObserver(queueDocumentControlSpace);mutation.observe(control,{attributes:true,attributeFilter:['class','style','hidden'],childList:true,subtree:true});parentControlObservers.push(mutation);}}catch{}}
watchParentControls();window.addEventListener('pagehide',disconnectParentControls);window.addEventListener('pageshow',()=>{watchParentControls();queueDocumentControlSpace();});
window.addEventListener('resize',queueDocumentControlSpace);window.addEventListener('scroll',queueDocumentControlSpace,{passive:true,capture:true});
window.visualViewport?.addEventListener('scroll',queueDocumentControlSpace);window.visualViewport?.addEventListener('resize',queueDocumentControlSpace);document.fonts.ready.then(queueDocumentControlSpace);document.fonts.addEventListener('loadingdone',queueDocumentControlSpace);

// The authored final overview is one naturally flowing reading card. Its
// viewport is measured against the real outer controls; no text is resized.
function syncSummaryReadingCard(){
 const active=Boolean(pages[current]?.textSummary);
 if(!active){
  if(scenePanel.hasAttribute('data-summary-reading-card')){
   scenePanel.removeAttribute('data-summary-reading-card');scenePanel.removeAttribute('tabindex');scenePanel.removeAttribute('role');scenePanel.removeAttribute('aria-label');
   for(const name of['--summary-card-top','--summary-card-left','--summary-card-width','--summary-card-height'])scenePanel.style.removeProperty(name);
  }
  return;
 }
 let parentDocument,frame;
 try{if(window.parent===window)return;parentDocument=window.parent.document;frame=window.frameElement.getBoundingClientRect();}catch{return;}
 const shown=id=>{const e=parentDocument.getElementById(id);return e&&!e.hidden&&e.getClientRects().length&&window.parent.getComputedStyle(e).visibility!=='hidden'?e.getBoundingClientRect():null;};
 let top=12,bottom=12,left=16,right=16;
 for(const id of['ag-reader-back','ag-reader-toc-btn']){const r=shown(id);if(r)top=Math.max(top,r.bottom-frame.top+12);}
 for(const id of['ag-auto-toggle','ag-pure-toggle','ag-pure-exit']){const r=shown(id);if(r)bottom=Math.max(bottom,innerHeight+frame.top-r.top+12);}
 for(const id of['ag-prev','ag-next']){
  const r=shown(id);if(!r)continue;
  const element=parentDocument.getElementById(id);
  if(id==='ag-next')right=Math.max(right,(parseFloat(window.parent.getComputedStyle(element).right)||0)+12);
  if(element.classList.contains('is-finish')||r.top-frame.top>=innerHeight*.7){bottom=Math.max(bottom,innerHeight+frame.top-r.top+12);continue;}
  if((r.left+r.right)/2<frame.left+innerWidth/2)left=Math.max(left,r.right-frame.left+12);else right=Math.max(right,frame.left+innerWidth-r.left+12);
 }
 const width=Math.max(80,innerWidth-left-right),height=Math.max(80,innerHeight-top-bottom);
 scenePanel.setAttribute('data-summary-reading-card','');
 for(const[name,value]of[['--summary-card-top',top],['--summary-card-left',left],['--summary-card-width',width],['--summary-card-height',height]]){
  const valuePx=value.toFixed(3)+'px';if(scenePanel.style.getPropertyValue(name)!==valuePx)scenePanel.style.setProperty(name,valuePx);
 }
 if(scenePanel.tabIndex!==0)scenePanel.tabIndex=0;
 if(scenePanel.getAttribute('role')!=='region')scenePanel.setAttribute('role','region');
 if(scenePanel.getAttribute('aria-label')!==uiText.textAria)scenePanel.setAttribute('aria-label',uiText.textAria);
}

// This early own-window capture guard precedes the embedding reader's final
// PageDown navigation guard. Leave native scrolling default available only
// while keyboard focus and the event target are inside the owned reading card.
function retainSummaryScrollKeys(event){
 if(!['PageUp','PageDown'].includes(event.key)||!pages[current]?.textSummary||!scenePanel.hasAttribute('data-summary-reading-card'))return;
 const target=event.target,focus=document.activeElement;if(!(target instanceof Node)||!(focus instanceof Node)||!scenePanel.contains(target)||!scenePanel.contains(focus))return;
 event.stopImmediatePropagation();
}
window.addEventListener('keydown',retainSummaryScrollKeys,true);

// Reuse this book's original outside-hint narration when the full-sized
// facial terms cannot fit below the actual tiles and above the source band.
const hintHeightMeasurements=new Map();
function needsOutsideArtworkHints(hints){
 if(!hints.length||pages[current]?.scene!=='S10'||!scenePanel.classList.contains('has-wide-art')||wideArt.hidden)return false;
 let preview,frameOffset=0;try{if(window.parent!==window){preview=window.parent.document.getElementById('ag-scripture-preview');frameOffset=window.frameElement.getBoundingClientRect().top;}}catch{}
 const plate=wideArt.getBoundingClientRect(),bottom=preview&&preview.getClientRects().length&&window.parent.getComputedStyle(preview).visibility!=='hidden'?preview.getBoundingClientRect().top-frameOffset:innerHeight;
 // The delivered S10 tile panels end at 80.5% of the reviewed plate.
 const floor=plate.top+plate.height*.805;
 if(bottom-floor<8)return true;
 const labels=[...$('#art-overlays').querySelectorAll('[data-small-hint]')];let required=0;
 for(const element of labels){
  const style=getComputedStyle(element),width=parseFloat(style.width),key=[activeLang,element.dataset.overlayId,width,style.fontSize,style.fontFamily,style.lineHeight,element.innerHTML].join('|');
  let height=hintHeightMeasurements.get(key);
  if(!Number.isFinite(height)){
   const metric=element.cloneNode(true);metric.removeAttribute('data-small-hint');metric.removeAttribute('data-overlay-id');metric.classList.add('hint-metric');
   for(const[name,value]of Object.entries({display:'block',visibility:'hidden',position:'absolute',left:'0px',top:'0px',width:width+'px',translate:'none',transform:'none','pointer-events':'none'}))metric.style.setProperty(name,value,'important');
   $('#art-frame').append(metric);height=metric.getBoundingClientRect().height;metric.remove();hintHeightMeasurements.set(key,height);
  }
  required=Math.max(required,height);
 }
 return required+8>bottom-floor;
}
function syncResponsiveHintFlow(){layoutArtwork();}

// When a translated narration is physically taller than the room above the
// upper teaching labels, use the existing scrollable caption at full size.
const ownedCaptionStyles=new Map();let ownedCaptionElement=null,ownedCaptionHadStyle=false,ownedCaptionMode='',observedCaptionCue='',ownedCaptionCue='',ownedCaptionScroll=0,ownedCaptionLaneKey='',ownedCaptionTabindex=null;
function ownedCaptionKeydown(event){if(event.currentTarget===ownedCaptionElement&&['PageUp','PageDown'].includes(event.key))event.stopPropagation();}
function restoreOwnedCaptionViewport(){
 if(ownedCaptionElement)for(const[name,saved]of ownedCaptionStyles){if(saved.value)ownedCaptionElement.style.setProperty(name,saved.value,saved.priority);else ownedCaptionElement.style.removeProperty(name);}
 if(ownedCaptionElement){ownedCaptionElement.removeEventListener('keydown',ownedCaptionKeydown);if(ownedCaptionTabindex?.present)ownedCaptionElement.setAttribute('tabindex',ownedCaptionTabindex.value);else ownedCaptionElement.removeAttribute('tabindex');}
 if(ownedCaptionElement)ownedCaptionElement.scrollTop=ownedCaptionCue===String(current)?ownedCaptionScroll:0;
 if(ownedCaptionElement&&!ownedCaptionHadStyle&&!ownedCaptionElement.style.length)ownedCaptionElement.removeAttribute('style');ownedCaptionStyles.clear();ownedCaptionElement=null;ownedCaptionMode='';ownedCaptionCue='';ownedCaptionLaneKey='';ownedCaptionTabindex=null;
}
function ownCaptionViewport(host,mode){
 if(ownedCaptionElement&&(ownedCaptionElement!==host||ownedCaptionMode!==mode))restoreOwnedCaptionViewport();
 if(!ownedCaptionElement){ownedCaptionElement=host;ownedCaptionHadStyle=host.hasAttribute('style');ownedCaptionCue=String(current);ownedCaptionScroll=host.scrollTop;ownedCaptionTabindex={present:host.hasAttribute('tabindex'),value:host.getAttribute('tabindex')};host.setAttribute('tabindex','0');host.addEventListener('keydown',ownedCaptionKeydown);for(const name of['position','left','right','top','width','margin','max-height','overflow-y','overscroll-behavior'])ownedCaptionStyles.set(name,{value:host.style.getPropertyValue(name),priority:host.style.getPropertyPriority(name)});}ownedCaptionMode=mode;
}
function syncHindranceCaptionLane(parentDocument,host){
 const active=parentDocument.body.dataset.pure!=='true'&&innerWidth>innerHeight&&scenePanel.classList.contains('has-wide-art')&&!wideArt.hidden;
 if(!active||!host?.getClientRects().length){restoreOwnedCaptionViewport();return;}
 const laneKey=[current,innerWidth,innerHeight,activeLang,host.textContent].join('|');if(ownedCaptionMode==='hindrance-quiet-upper-lane'&&ownedCaptionLaneKey!==laneKey)restoreOwnedCaptionViewport();
 const band=parentDocument.getElementById('ag-caption-band'),back=parentDocument.getElementById('ag-reader-back'),sloth=i18n.getArtworkGuards?.('S03')?.sleepySloth;if(!band||!back?.getClientRects().length||!sloth){restoreOwnedCaptionViewport();return;}
 const frame=window.frameElement.getBoundingClientRect(),wide=wideArt.getBoundingClientRect(),bandStyle=parent.getComputedStyle(band),style=parent.getComputedStyle(host),bodyStyle=parent.getComputedStyle(host.querySelector('p')||host),line=parseFloat(bodyStyle.lineHeight)||parseFloat(bodyStyle.fontSize)*1.4;
 const left=back.getBoundingClientRect().right+8,right=frame.left+wide.left+sloth[0]/100*wide.width-8,top=band.getBoundingClientRect().top+(parseFloat(bandStyle.paddingTop)||0),padding=(parseFloat(style.paddingTop)||0)+(parseFloat(style.paddingBottom)||0),border=(parseFloat(style.borderTopWidth)||0)+(parseFloat(style.borderBottomWidth)||0),height=line+(style.boxSizing==='border-box'?padding+border:0);
 if(right<=left||!Number.isFinite(height)){restoreOwnedCaptionViewport();return;}
 if(innerHeight>520&&!(ownedCaptionMode==='hindrance-quiet-upper-lane'&&ownedCaptionLaneKey===laneKey)){
  const box=host.getBoundingClientRect(),sleepy={left:frame.left+wide.left+sloth[0]/100*wide.width,top:frame.top+wide.top+sloth[1]/100*wide.height};sleepy.right=sleepy.left+sloth[2]/100*wide.width;sleepy.bottom=sleepy.top+sloth[3]/100*wide.height;
  const pieces=[],walker=parentDocument.createTreeWalker(host,NodeFilter.SHOW_TEXT);while(walker.nextNode()){if(!walker.currentNode.data.trim())continue;const range=parentDocument.createRange();range.selectNodeContents(walker.currentNode);for(const r of range.getClientRects())if(r.width&&r.height&&r.bottom>box.top&&r.top<box.bottom)pieces.push(r);}
  const firstTop=Math.min(...pieces.map(r=>r.top)),touches=pieces.some(r=>r.top>firstTop+line*.5&&Math.min(r.right,sleepy.right)>Math.max(r.left,sleepy.left)&&Math.min(r.bottom,sleepy.bottom)>Math.max(r.top,sleepy.top));if(!touches){restoreOwnedCaptionViewport();return;}
 }
 ownCaptionViewport(host,'hindrance-quiet-upper-lane');ownedCaptionLaneKey=laneKey;
 // The complete current cue keeps its natural height; a one-line viewport
 // made the remaining narration look missing in landscape.
 const values={'position':'fixed','left':left.toFixed(3)+'px','right':'auto','top':top.toFixed(3)+'px','width':(right-left).toFixed(3)+'px','margin':'0px','max-height':'none','overflow-y':'auto','overscroll-behavior':'contain'};for(const[name,value]of Object.entries(values))if(host.style.getPropertyValue(name)!==value)host.style.setProperty(name,value);
}
function syncOwnedCaptionViewport(){
 let parentDocument;try{if(window.parent===window)return;parentDocument=window.parent.document;}catch{return;}
 const host=parentDocument.getElementById('ag-caption-content'),cue=String(current),canOwn=['S03','S08'].includes(pages[current]?.scene)||(['en','ja'].includes(activeLang)&&['S04','S05','S06','S07','S10'].includes(pages[current]?.scene));if(observedCaptionCue!==cue){if(ownedCaptionElement&&ownedCaptionCue!==cue)restoreOwnedCaptionViewport();if(host&&canOwn)host.scrollTop=0;observedCaptionCue=cue;}if(pages[current]?.scene==='S03'){syncHindranceCaptionLane(parentDocument,host);return;}if(ownedCaptionMode==='hindrance-quiet-upper-lane')restoreOwnedCaptionViewport();
 const affected=parentDocument.body.dataset.pure!=='true'&&(pages[current]?.scene==='S08'||['en','ja'].includes(activeLang))&&innerWidth>innerHeight&&['S04','S05','S06','S07','S08','S10'].includes(pages[current]?.scene)&&scenePanel.classList.contains('has-wide-art')&&!wideArt.hidden;
 if(!affected||!host||!host.getClientRects().length){restoreOwnedCaptionViewport();return;}
 const labels=[...artSceneLabels.children].filter(e=>e.getClientRects().length);if(!labels.length){restoreOwnedCaptionViewport();return;}
 const frame=window.frameElement.getBoundingClientRect(),caption=host.getBoundingClientRect(),newHeadingScene=['S08','S10'].includes(pages[current]?.scene),tops=labels.flatMap(e=>[e.getBoundingClientRect().top,...(newHeadingScene?[...e.querySelectorAll('rt')].filter(rt=>rt.getClientRects().length).map(rt=>rt.getBoundingClientRect().top):[])]),first=Math.min(...tops)+frame.top;
 const style=window.parent.getComputedStyle(host),bodyStyle=window.parent.getComputedStyle(host.querySelector('p')||host),line=parseFloat(bodyStyle.lineHeight)||parseFloat(bodyStyle.fontSize)*1.4;
 const padding=(parseFloat(style.paddingTop)||0)+(parseFloat(style.paddingBottom)||0),border=(parseFloat(style.borderTopWidth)||0)+(parseFloat(style.borderBottomWidth)||0);
 if(caption.top+host.scrollHeight+8<=first){restoreOwnedCaptionViewport();return;}
 ownCaptionViewport(host,'measured-upper-label-room');
 const minimumRows=['S08','S10'].includes(pages[current]?.scene)||(activeLang==='ja'&&pages[current]?.scene==='S04'&&innerHeight<=380)?1:2,rows=Math.max(minimumRows,Math.min(3,Math.floor((first-caption.top-padding-border-8)/line))),height=rows*line+(style.boxSizing==='border-box'?padding+border:0);
 const value=height.toFixed(3)+'px';if(host.style.maxHeight!==value)host.style.maxHeight=value;if(host.style.overflowY!=='auto')host.style.overflowY='auto';if(host.style.overscrollBehavior!=='contain')host.style.overscrollBehavior='contain';
}
try{if(window.parent!==window){const caption=window.parent.document.getElementById('ag-caption-content');if(caption){const observer=new MutationObserver(()=>queueDocumentControlSpace());observer.observe(caption,{childList:true,subtree:true,attributes:true,attributeFilter:['style','class','hidden']});parentControlObservers.push(observer);}}}catch{}
window.addEventListener('pagehide',restoreOwnedCaptionViewport);

// On genuinely short screens these three illustrated scenes need the lower
// teaching detail clear of the source preview. Keep every word and the full
// source sheet; only the existing preview becomes a one-line scroll viewport.
let ownedSourceHost=null,ownedSourcePage=null,ownedSourceScroll=0,ownedSourceHadStyle=false,ownedSourceMode=null,ownedSourceTabindex=null,ownedModalTabindex=null;const ownedSourceStyles=new Map();
function ownedSourceKeydown(event){if(event.currentTarget===ownedSourceHost&&['PageUp','PageDown'].includes(event.key))event.stopPropagation();}
function restoreOwnedScriptureViewport(){if(ownedSourceHost){for(const[name,s]of ownedSourceStyles){if(s.value)ownedSourceHost.style.setProperty(name,s.value,s.priority);else ownedSourceHost.style.removeProperty(name);}ownedSourceHost.scrollTop=ownedSourceScroll;ownedSourceHost.removeEventListener('keydown',ownedSourceKeydown);if(ownedSourceTabindex){if(ownedSourceTabindex.present)ownedSourceHost.setAttribute('tabindex',ownedSourceTabindex.value);else ownedSourceHost.removeAttribute('tabindex');}delete ownedSourceHost.dataset.bookSourceViewport;if(!ownedSourceHadStyle&&!ownedSourceHost.style.length)ownedSourceHost.removeAttribute('style');}if(ownedModalTabindex){const{element,present,value}=ownedModalTabindex;if(element.getAttribute('tabindex')==='0'){if(present)element.setAttribute('tabindex',value);else element.removeAttribute('tabindex');}}ownedModalTabindex=null;ownedSourceStyles.clear();ownedSourceHost=null;ownedSourcePage=null;ownedSourceMode=null;ownedSourceTabindex=null;}
function syncOwnedScriptureViewport(){
 let host,parentDocument;try{if(parent===window)return;parentDocument=parent.document;host=parentDocument.getElementById('ag-scripture-preview');}catch{return;}
 const affected=scenePanel.classList.contains('has-wide-art')&&!wideArt.hidden&&innerWidth>innerHeight&&((innerHeight<=380&&(['S04','S10'].includes(pages[current]?.scene)||(pages[current]?.scene==='S07'&&[66,67].includes(current))))||(innerHeight<=520&&pages[current]?.scene==='S08'))&&Boolean(pages[current]?.image)&&parentDocument.body.dataset.pure!=='true';
 if(!affected||!host||!host.getClientRects().length||parentDocument.getElementById('ag-scripture-band')?.hidden){restoreOwnedScriptureViewport();return;}
 const mode=pages[current]?.scene==='S08'?'S08-lower-clear-lane':'short-one-line-scroll';
 if(ownedSourceHost!==host||ownedSourceMode!==mode){restoreOwnedScriptureViewport();ownedSourceHost=host;ownedSourceMode=mode;ownedSourceScroll=host.scrollTop;ownedSourceHadStyle=host.hasAttribute('style');if(['S07','S08'].includes(pages[current]?.scene)){ownedSourceTabindex={present:host.hasAttribute('tabindex'),value:host.getAttribute('tabindex')};host.setAttribute('tabindex','0');host.addEventListener('keydown',ownedSourceKeydown);const modal=parentDocument.getElementById('ag-sheet-verse');if(modal){ownedModalTabindex={element:modal,present:modal.hasAttribute('tabindex'),value:modal.getAttribute('tabindex')};modal.setAttribute('tabindex','0');}}for(const name of['display','max-height','overflow-y','overscroll-behavior','-webkit-line-clamp','position','left','right','top','width','max-width','margin'])ownedSourceStyles.set(name,{value:host.style.getPropertyValue(name),priority:host.style.getPropertyPriority(name)});}
 const line=parseFloat(parent.getComputedStyle(host).lineHeight);if(!Number.isFinite(line)||line<=0)return;
 const values={'display':'block','max-height':line.toFixed(3)+'px','overflow-y':'auto','overscroll-behavior':'contain','-webkit-line-clamp':'unset'};
 if(mode==='S08-lower-clear-lane'){
  const auto=parentDocument.getElementById('ag-auto-toggle'),cue=parentDocument.querySelector('.ag-scripture-cue');
  if(auto?.getClientRects().length&&cue?.getClientRects().length){
   const left=auto.getBoundingClientRect().right+8,right=cue.getBoundingClientRect().left-8,width=right-left;
   if(width>=100)Object.assign(values,{'position':'fixed','left':left.toFixed(3)+'px','right':'auto','top':cue.getBoundingClientRect().top.toFixed(3)+'px','width':width.toFixed(3)+'px','max-width':'none','margin':'0px'});
  }
 }

 for(const[name,value]of Object.entries(values))if(host.style.getPropertyValue(name)!==value)host.style.setProperty(name,value);
 if(ownedSourcePage!==current){host.scrollTop=0;ownedSourcePage=current;}host.dataset.bookSourceViewport=mode;
}
window.addEventListener('pagehide',restoreOwnedScriptureViewport);

for(const scene of BOOK.scenes)$('#page-select').add(new Option(`${scene.id.slice(1)} · ${i18n.getSceneTitle(scene.id,activeLang,scene.title)}`,scene.id));

$('.controls').hidden = false; $('#hint').hidden = false;
$('#previous').onclick = () => showPage(current - 1); $('#next').onclick = () => showPage(current + 1);
$('#page-select').onchange = () => showPage(sceneStarts.get($('#page-select').value));
let saved = 0;
try {
  const stored = sessionStorage.getItem(storageKey);
  saved = stored === null ? 0 : Number(stored);
} catch {}
const requested = new URLSearchParams(location.search);
const requestedPage = Number(requested.get('page')) - 1, requestedScene = requested.get('scene');
const start = requestedScene && sceneStarts.has(requestedScene)
  ? (pages[requestedPage]?.scene === requestedScene ? requestedPage : sceneStarts.get(requestedScene))
  : (Number.isInteger(saved) && pages[saved] ? saved : 0);
showPage(start);
$('#open-verse').onclick=()=>{prepareVerseDialog();$('#verse-dialog').showModal();$('.verse-scroll').scrollTop=0;};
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

// These small side-rail exceptions were measured against the final complete
// actor/prop contours in all four languages. Original fonts and footer groups
// stay intact; every page, viewport and lifecycle change restores normal first.
(()=>{
 const owned=new Map(),observers=[];let queued=false,frame=0,connected=false;
 const linkedTranslations=new Map(),translationSyntax=document.createElement('span').style;translationSyntax.setProperty('translate','var(--reader-label-shift-x, 0px) var(--reader-label-shift-y, 0px)');const liveTranslation=translationSyntax.getPropertyValue('translate');
 const placementStyle=document.createElement('style');placementStyle.id='anapana-s03-derived-placement';placementStyle.textContent='.page[data-scene="S03"] .scene.has-wide-art #art-overlays > .art-overlay{transform:translate(calc(0px - var(--reader-label-shift-x,0px)),calc(0px - var(--reader-label-shift-y,0px))) !important;}';document.head.append(placementStyle);
 function restoreS03TranslationLinks(){for(const[e,value]of linkedTranslations){if(e.style.getPropertyValue('translate')===liveTranslation&&e.style.getPropertyPriority('translate')==='important'){if(value.value)e.style.setProperty('translate',value.value,value.priority);else e.style.removeProperty('translate');}if(!value.hadStyle&&!e.style.length)e.removeAttribute('style');}linkedTranslations.clear();}
 function syncS03TranslationLinks(host){
  const active=pages[current]?.scene==='S03'&&!wideArt.hidden&&scenePanel.classList.contains('has-wide-art')&&host?.body.dataset.pure!=='true';if(!active){restoreS03TranslationLinks();return;}
  const layer=$('#art-overlays');for(const[e,value]of linkedTranslations)if(!e.isConnected||!layer.contains(e)){if(value.value)e.style.setProperty('translate',value.value,value.priority);else e.style.removeProperty('translate');linkedTranslations.delete(e);}
  for(const e of layer.children){if(!e.classList.contains('art-overlay'))continue;if(!linkedTranslations.has(e))linkedTranslations.set(e,{value:e.style.getPropertyValue('translate'),priority:e.style.getPropertyPriority('translate'),hadStyle:e.hasAttribute('style')});if(e.style.getPropertyValue('translate')!==liveTranslation||e.style.getPropertyPriority('translate')!=='important')e.style.setProperty('translate',liveTranslation,'important');}
 }

 const vectors={phone:{S03:{prev:[-5.9,-7.2],next:[6,30.5]},S04:{next:[6,-19.7]},S06:{next:[0,-1.2]},S08:{prev:[-6,-25],next:[6,-35]},S10:{next:[.7,0]}},ipad:{S03:{prev:{v:[0,0],mode:'transparent-44'},next:{v:[12,50.2],mode:'opaque-44'}},S04:{next:[10,-55.7]},S06:{next:[4.6,0]},S08:{prev:[-10,-60],next:{v:[10,-35],mode:'transparent-44'}},S10:{prev:[-2.8,1.9],next:[10,6]},S11:{next:[6.8,0]}}};
 const shortVectors={S03:{prev:{v:[.7,55.9],compact:true},next:{v:[4,34.6],compact:true}},S01:{prev:{v:[-4,-12.8],compact:true}},S04:{prev:{v:[0,-58.5]},next:{v:[4,-33.6],compact:true}},S05:{prev:{v:[-2.9,0],compact:true},next:{v:[4,8],compact:true}},S06:{prev:{v:[0,0],compact:true},next:{v:[4,14.4],compact:true}},S07:{prev:{v:[-2,0],compact:true},next:{v:[4,-13.3],compact:true}},S08:{prev:{v:[0,0],compact:true},next:{v:[0,0],compact:true}},S10:{prev:{v:[0,0],compact:true},next:{v:[3,4.6],compact:true}},S11:{prev:{v:[-4,5.5],compact:true},next:{v:[-.5,-.3],compact:true}}};
 const shortGuards={S03:{prev:['pinkDesire'],next:['blueDoubt']},S01:{prev:['left_head_ears_back_face','left_complete_robe_crossed_arms_and_folded_lap']},S04:{prev:['kitten-1'],next:['kitten-4']},S05:{prev:['kitten-1'],next:['kitten-4']},S06:{prev:['kitten-1'],next:['kitten-4','open-birdcage-lower']},S07:{prev:['kitten-1'],next:['kitten-4','small-oil-lamp-left-of-fourth-kitten']},S08:{prev:['serenity-first-cat','magnifying-glass-leaf'],next:['together-cat']},S10:{prev:['posture-cat'],next:['breathing-cat']},S11:{prev:['counting-cat'],next:['stilling-cat','third_actual_halo_ring_quarter_1','third_actual_halo_ring_quarter_4']}};
 const guarded={S03:{prev:['pinkDesire'],next:['blueDoubt']},S04:{next:['kitten-4']},S06:{next:['kitten-4','open-birdcage-lower']},S08:{prev:['serenity-first-cat','magnifying-glass-leaf'],next:['together-cat']},S10:{prev:['posture-cat'],next:['breathing-cat']},S11:{prev:['counting-cat'],next:['stilling-cat','third_actual_halo_ring_quarter_1','third_actual_halo_ring_quarter_4']}};
 function remember(e,names=['translate']){let record=owned.get(e);if(!record){record={hadStyle:e.hasAttribute('style'),properties:new Map()};owned.set(e,record);}for(const name of names)if(!record.properties.has(name))record.properties.set(name,{value:e.style.getPropertyValue(name),priority:e.style.getPropertyPriority(name)});}
 function restore(){for(const[e,s]of owned){for(const[name,value]of s.properties){if(value.value)e.style.setProperty(name,value.value,value.priority);else e.style.removeProperty(name);}if(!s.hadStyle&&!e.style.length)e.removeAttribute('style');delete e.dataset.bookResponsiveControl;}owned.clear();}
 const intersects=(a,b)=>Math.min(a.right,b.right)-Math.max(a.left,b.left)>.2&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>.2;
 function apply(){
  restore();let host=null;try{if(window.parent!==window&&parent.location.origin===location.origin&&new URL(parent.location.href).searchParams.get('book')==='anapana')host=parent.document;}catch{}syncS03TranslationLinks(host);if(!host)return;
  if(host.body.dataset.pure==='true')return;
  if(innerHeight>innerWidth){
   const image=!wideArt.hidden&&scenePanel.classList.contains('has-wide-art')?wideArt:$('#art');if(!pages[current]?.image||!image.complete||!image.naturalWidth)return;
   const offset=window.frameElement.getBoundingClientRect(),art=image.getBoundingClientRect(),top=offset.top+art.bottom+8;
   for(const side of['prev','next']){const e=host.getElementById('ag-'+side);if(!e||e.hidden||e.classList.contains('is-finish')||!e.getClientRects().length)continue;const r=e.getBoundingClientRect(),dy=top-r.top;if(top<0||top+r.height>parent.innerHeight)continue;const baseTotalY=(r.top+r.bottom)/2-parent.innerHeight/2;remember(e);e.style.setProperty('translate','0px '+dy.toFixed(3)+'px');e.dataset.bookResponsiveControl=JSON.stringify({scene:pages[current].scene,profile:'portrait-native-flow',dx:0,dy,baseTotalY,totalDy:baseTotalY+dy,imageBottom:top-8,reason:'portrait-below-complete-image'});}return;
  }
  if(wideArt.hidden||!scenePanel.classList.contains('has-wide-art'))return;
  const scene=pages[current]?.scene,short=innerHeight<=380,profile=short?'short-landscape':innerHeight<=520?'phone':'ipad',plan=short?shortVectors[scene]:vectors[profile][scene];if(!plan)return;
  const offset=window.frameElement.getBoundingClientRect(),plate=wideArt.getBoundingClientRect(),guards=i18n.getArtworkGuards?.(scene)||{};
  if(scene==='S08'&&short&&['en','ja'].includes(activeLang)){const back=host.getElementById('ag-reader-back');if(back?.getClientRects().length){const r=back.getBoundingClientRect(),dy=-Math.min(6,r.top);if(dy){remember(back);back.style.translate='0px '+dy+'px';back.dataset.bookResponsiveControl=JSON.stringify({scene,profile,mode:'native',dx:0,dy,reason:'actual-first-title-paper-clearance'});}}}
  if(scene==='S08'&&innerHeight<=520){const toc=host.getElementById('ag-reader-toc-btn');if(toc?.getClientRects().length){const r=toc.getBoundingClientRect(),dy=-Math.min(6,r.top);if(dy){remember(toc);toc.style.translate='0px '+dy+'px';toc.dataset.bookResponsiveControl=JSON.stringify({scene,profile,mode:'native',dx:0,dy,reason:'actual-fourth-title-paper-clearance'});}}}
  if(scene==='S06'&&short){
   const cage=guards['upper-cage-full-outline'],toc=host.getElementById('ag-reader-toc-btn');if(cage&&toc?.getClientRects().length){const r=toc.getBoundingClientRect(),left=offset.left+plate.left+cage[0]/100*plate.width,right=left+cage[2]/100*plate.width,top=offset.top+plate.top+cage[1]/100*plate.height;if(r.right>left&&r.left<right&&r.bottom+1>top){const dy=top-1-r.bottom;if(dy<0&&dy>=-6&&r.top+dy>=0){remember(toc);toc.style.setProperty('translate','0px '+dy.toFixed(3)+'px');toc.dataset.bookResponsiveControl=JSON.stringify({scene,profile,mode:'native',dx:0,dy,reason:'actual-upper-cage-ring-clearance'});}}}
  }
  for(const[side,entry]of Object.entries(plan)){
   const spec=Array.isArray(entry)?{v:entry}:entry,[dx,dy]=spec.v,mode=spec.mode||(spec.compact?'transparent-44':'native'),compact=mode!=='native';
   const e=host.getElementById('ag-'+side);if(!e||e.hidden||e.classList.contains('is-finish')||!e.getClientRects().length)continue;
   const r=e.getBoundingClientRect(),sharedName='--ag-'+side+'-shift-y',sharedY=parseFloat(e.style.getPropertyValue(sharedName))||0,hits=((short?shortGuards:guarded)[scene]?.[side]||[]).some(id=>{const b=guards[id];if(!b)return false;const a={left:offset.left+plate.left+b[0]/100*plate.width,top:offset.top+plate.top+b[1]/100*plate.height};a.right=a.left+b[2]/100*plate.width;a.bottom=a.top+b[3]/100*plate.height;return intersects(a,r);});
   const textHit=[...artSceneLabels.children,...$('#art-overlays').children].some(label=>{if(!label.getClientRects().length||getComputedStyle(label).visibility==='hidden')return false;const walker=document.createTreeWalker(label,NodeFilter.SHOW_TEXT);while(walker.nextNode()){if(!walker.currentNode.data.trim())continue;const range=document.createRange();range.selectNodeContents(walker.currentNode);for(const a of range.getClientRects())if(intersects({left:a.left+offset.left,right:a.right+offset.left,top:a.top+offset.top,bottom:a.bottom+offset.top},r))return true;}return false;});
   if(!hits&&!textHit)continue;
   const cs=parent.getComputedStyle(e),nativeRailX=cs.left!=='auto'?parseFloat(cs.left)+r.width/2:parent.innerWidth-parseFloat(cs.right)-r.width/2,nativeSize=[r.width,r.height],baseTotalY=(r.top+r.bottom)/2-parent.innerHeight/2;
   if(Math.hypot(dx,dy)>64)continue;remember(e);
   if(compact){const styles={'width':'44px','min-width':'44px','max-width':'44px','height':'44px','min-height':'44px','max-height':'44px','padding':'0px','box-sizing':'border-box','font-size':cs.fontSize,'line-height':cs.lineHeight,'font-weight':cs.fontWeight,'font-family':cs.fontFamily};if(mode==='transparent-44')Object.assign(styles,{'border':'0px none transparent','background':'transparent','box-shadow':'none','backdrop-filter':'none','-webkit-backdrop-filter':'none'});remember(e,Object.keys(styles));for(const[name,value]of Object.entries(styles))e.style.setProperty(name,value,'important');}
   const sized=e.getBoundingClientRect(),resizeDx=(sized.left+sized.right-r.left-r.right)/2,ownX=dx-((sized.left+sized.right)/2-nativeRailX),ownY=dy-((sized.top+sized.bottom)/2-parent.innerHeight/2);
   const liveY=['S03','S08'].includes(scene)?'calc('+(dy-((sized.top+sized.bottom)/2-parent.innerHeight/2-sharedY))+'px - var('+sharedName+', 0px))':ownY+'px';e.style.setProperty('translate',ownX+'px '+liveY);e.dataset.bookResponsiveControl=JSON.stringify({scene,profile,mode,nativeRailCenter:[nativeRailX,parent.innerHeight/2],nativeSize,dx:ownX,dy:ownY,baseTotalY,resizeDx,totalDx:dx,totalDy:dy,...(['S03','S08'].includes(scene)?{liveY}:{}),reason:'measured-complete-actor-and-glyph-clearance'});
  }
 }
 function schedule(){if(!connected||queued)return;queued=true;frame=requestAnimationFrame(()=>{frame=0;queued=false;if(connected)apply();});}
 function cleanup(){connected=false;if(frame)cancelAnimationFrame(frame);frame=0;queued=false;for(const o of observers)o.disconnect();observers.length=0;restore();restoreS03TranslationLinks();}
 function reconnect(){cleanup();connected=true;const scene=new MutationObserver(schedule);scene.observe(document.querySelector('.page'),{attributes:true,attributeFilter:['data-scene','class'],childList:true,subtree:true});observers.push(scene);const image=new MutationObserver(schedule);image.observe(wideArt,{attributes:true,attributeFilter:['src','hidden']});observers.push(image);const links=new MutationObserver(()=>{let host=null;try{if(parent!==window&&parent.location.origin===location.origin)host=parent.document;}catch{}syncS03TranslationLinks(host);});links.observe($('#art-overlays'),{attributes:true,attributeFilter:['style'],subtree:true,childList:true});observers.push(links);try{if(parent!==window){const mode=new MutationObserver(()=>{schedule();queueDocumentControlSpace();});mode.observe(parent.document.body,{attributes:true,attributeFilter:['data-pure']});observers.push(mode);for(const id of['ag-prev','ag-next','ag-reader-toc-btn']){const e=parent.document.getElementById(id);if(!e)continue;const size=new ResizeObserver(schedule);size.observe(e);observers.push(size);const sharedName=id==='ag-prev'?'--ag-prev-shift-y':id==='ag-next'?'--ag-next-shift-y':null;let lastShared=sharedName?e.style.getPropertyValue(sharedName):'';const state=new MutationObserver(changes=>{const shared=sharedName?e.style.getPropertyValue(sharedName):'',changed=shared!==lastShared;lastShared=shared;if(changes.some(change=>change.attributeName!=='style')||(changed&&['S03','S08'].includes(pages[current]?.scene)))schedule();});state.observe(e,{attributes:true,attributeFilter:['class','hidden','disabled','style'],childList:true,subtree:true});observers.push(state);}}}catch{}schedule();}
 window.SutraZenBookResponsiveControls=Object.freeze({schedule,cleanup,reconnect});wideArt.addEventListener('error',schedule);$('#art').addEventListener('load',schedule);window.addEventListener('resize',schedule);window.visualViewport?.addEventListener('resize',schedule);document.fonts.ready.then(schedule);document.fonts.addEventListener('loadingdone',schedule);window.addEventListener('pagehide',cleanup);window.addEventListener('pageshow',reconnect);reconnect();
})();
