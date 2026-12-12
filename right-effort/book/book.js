// Match the other readers: caption above the complete artwork, scripture below.
const $ = selector => document.querySelector(selector);
const i18n=window.RIGHT_EFFORT_I18N;
const activeLang=i18n?i18n.resolveLang():'zh-Hant';
const uiText=i18n?i18n.getUI(activeLang):null;
const pages=i18n?i18n.getLocalizedPages(BOOK.pages,activeLang):BOOK.pages;
if(pages.length!==81)throw new Error('Authored page count changed.');
document.documentElement.lang=activeLang==='zh-Hant'?'zh-Hant-TW':activeLang;
const storageKey = 'sutrazen-right-effort-page';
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
    for (const [key, value] of Object.entries({
      '--overlay-x': o.leftPct + '%', '--overlay-y': o.topPct + '%', '--overlay-width': o.widthPct + '%',
      '--overlay-font': o.fontSizeCqw + 'cqw', '--label-color': o.color === 'black' ? '#111' : '#fff', '--label-align': o.align, '--label-line-height': String(o.lineHeight),
    })) label.style.setProperty(key, value);
    nativeTeachingStyles.set(label,Object.fromEntries(['--overlay-x','--overlay-y','--overlay-width','--overlay-font','--label-align'].map(property=>[property,label.style.getPropertyValue(property)])));
    return label;
  }));
}
function quoteSource(q){return q.sourceHref||'../#'+q.quoteId;}
function quoteHeading(q){return(q.originalRelation||q.relation)==='原片下方引文'?q.source:q.relation+' · '+q.source;}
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
  SutraZenPanelFocus.update($('#art-frame'), $('#art'), focus, item.paragraphNumber);
  const activePanel = focus?.panels.find(panel => panel.id === focus.pages[item.paragraphNumber - 1]);
  if(activePanel)$('#art').alt+=uiText.readingPanelPrefix+i18n.getLabel(activePanel.label,activeLang).text;
  syncWideArtForCurrentImage(item.image);
  $('#summary-overlay').replaceChildren(...(plan?.summaryRows || []).map((text, i) => {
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
  $('#position-text').textContent=uiText.pagePos(index+1,pages.length);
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
  const opacity = BOOK.scenes.find(s => s.id === pages[current].scene).darkOverlayOpacity;
  $('#closing-shade').hidden = !opacity; $('#closing-shade').style.opacity = String(opacity); $('#summary-text').hidden = true;
}
const observer = new ResizeObserver(layoutArtwork);
observer.observe($('#caption-sizer')); observer.observe($('.scripture')); observer.observe($('#art-frame'));
window.addEventListener('resize', layoutArtwork); document.fonts.ready.then(layoutArtwork);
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
function queueDocumentControlSpace(){if(documentSpaceQueued)return;documentSpaceQueued=true;requestAnimationFrame(()=>{documentSpaceQueued=false;syncDocumentControlSpace();if(typeof syncResponsiveHintFlow==='function')syncResponsiveHintFlow();if(typeof syncSummaryReadingCard==='function')syncSummaryReadingCard();if(typeof syncOwnedCaptionViewport==='function')syncOwnedCaptionViewport();if(typeof syncOwnedScriptureViewport==='function')syncOwnedScriptureViewport();});}
const parentControlObservers=[];
function disconnectParentControls(){for(const observer of parentControlObservers)observer.disconnect();parentControlObservers.length=0;}
function watchParentControls(){disconnectParentControls();try{if(window.parent!==window)for(const id of['ag-reader-back','ag-reader-toc-btn','ag-next','ag-prev','ag-auto-toggle','ag-pure-toggle','ag-scripture-band','ag-caption-band']){const control=window.parent.document.getElementById(id);if(!control)continue;const resize=new ResizeObserver(queueDocumentControlSpace);resize.observe(control);parentControlObservers.push(resize);const mutation=new MutationObserver(queueDocumentControlSpace);mutation.observe(control,{attributes:true,attributeFilter:['class','style','hidden'],childList:true,subtree:true});parentControlObservers.push(mutation);}}catch{}}
watchParentControls();window.addEventListener('pagehide',disconnectParentControls);window.addEventListener('pageshow',()=>{watchParentControls();queueDocumentControlSpace();});
window.addEventListener('resize',queueDocumentControlSpace);window.addEventListener('scroll',queueDocumentControlSpace,{passive:true,capture:true});
window.visualViewport?.addEventListener('scroll',queueDocumentControlSpace);window.visualViewport?.addEventListener('resize',queueDocumentControlSpace);document.fonts.ready.then(queueDocumentControlSpace);document.fonts.addEventListener('loadingdone',queueDocumentControlSpace);

// On genuinely short screens these illustrated effort scenes need the lower
// teaching detail clear of the source preview. Keep every word and the full
// source sheet; only the existing preview becomes a one-line scroll viewport.
let ownedSourceHost=null,ownedSourcePage=null,ownedSourceScroll=0,ownedSourceHadStyle=false;const ownedSourceStyles=new Map();
function restoreOwnedScriptureViewport(){if(ownedSourceHost){for(const[name,s]of ownedSourceStyles){if(s.value)ownedSourceHost.style.setProperty(name,s.value,s.priority);else ownedSourceHost.style.removeProperty(name);}ownedSourceHost.scrollTop=ownedSourceScroll;delete ownedSourceHost.dataset.bookSourceViewport;if(!ownedSourceHadStyle&&!ownedSourceHost.style.length)ownedSourceHost.removeAttribute('style');}ownedSourceStyles.clear();ownedSourceHost=null;ownedSourcePage=null;}
function syncOwnedScriptureViewport(){
 let host,parentDocument;try{if(parent===window)return;parentDocument=parent.document;host=parentDocument.getElementById('ag-scripture-preview');}catch{return;}
 const affected=scenePanel.classList.contains('has-wide-art')&&!wideArt.hidden&&innerWidth>innerHeight&&innerHeight<=380&&['S03','S06'].includes(pages[current]?.scene)&&Boolean(pages[current]?.image)&&parentDocument.body.dataset.pure!=='true';
 if(!affected||!host||!host.getClientRects().length||parentDocument.getElementById('ag-scripture-band')?.hidden){restoreOwnedScriptureViewport();return;}
 if(ownedSourceHost!==host){restoreOwnedScriptureViewport();ownedSourceHost=host;ownedSourceScroll=host.scrollTop;ownedSourceHadStyle=host.hasAttribute('style');for(const name of['display','max-height','overflow-y','overscroll-behavior','-webkit-line-clamp'])ownedSourceStyles.set(name,{value:host.style.getPropertyValue(name),priority:host.style.getPropertyPriority(name)});}
 const line=parseFloat(parent.getComputedStyle(host).lineHeight);if(!Number.isFinite(line)||line<=0)return;
 const values={'display':'block','max-height':line.toFixed(3)+'px','overflow-y':'auto','overscroll-behavior':'contain','-webkit-line-clamp':'unset'};
 for(const[name,value]of Object.entries(values))if(host.style.getPropertyValue(name)!==value)host.style.setProperty(name,value);
 if(ownedSourcePage!==current){host.scrollTop=0;ownedSourcePage=current;}host.dataset.bookSourceViewport='short-one-line-scroll';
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

// Preserve the native side rails. Restore each owned exception before measuring
// the current page, including a visible disabled Previous control.
(()=>{
 const records=new Map(),observers=[];let queued=false;
 function remember(e){if(!records.has(e))records.set(e,{value:e.style.getPropertyValue('translate'),priority:e.style.getPropertyPriority('translate'),hadStyle:e.hasAttribute('style')});}
 function restore(){for(const[e,s]of records){if(s.value)e.style.setProperty('translate',s.value,s.priority);else e.style.removeProperty('translate');if(!s.hadStyle&&!e.style.length)e.removeAttribute('style');delete e.dataset.bookResponsiveControl;}records.clear();}
 const overlaps=(a,b)=>Math.min(a.right,b.right)-Math.max(a.left,b.left)>.2&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>.2;
 function textParts(root,offset){const parts=[],walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);while(walker.nextNode()){if(!walker.currentNode.data.trim())continue;const range=document.createRange();range.selectNodeContents(walker.currentNode);for(const r of range.getClientRects())if(r.width&&r.height)parts.push({left:r.left+offset.left,right:r.right+offset.left,top:r.top+offset.top,bottom:r.bottom+offset.top});}return parts;}
 function move(e,dx,totalY,scene,reason){const r=e.getBoundingClientRect(),baseTotalY=(r.top+r.bottom)/2-parent.innerHeight/2,dy=totalY-baseTotalY;if(Math.hypot(dx,totalY)>64||r.left+dx<0||r.right+dx>parent.innerWidth||r.top+dy<0||r.bottom+dy>parent.innerHeight)return;remember(e);e.style.setProperty('translate',dx.toFixed(3)+'px '+dy.toFixed(3)+'px');e.dataset.bookResponsiveControl=JSON.stringify({scene,dx,dy,baseTotalY,totalDx:dx,totalDy:totalY,reason});}
 function apply(){
  restore();let host;try{if(window.parent===window||parent.location.origin!==location.origin||new URL(parent.location.href).searchParams.get('book')!=='right-effort')return;host=parent.document;}catch{return;}
  if(host.body.dataset.pure==='true')return;
  const scene=pages[current]?.scene,offset=window.frameElement.getBoundingClientRect();
  if(innerHeight>innerWidth){
   const image=!wideArt.hidden&&scenePanel.classList.contains('has-wide-art')?wideArt:$('#art');if(!pages[current]?.image||!image.complete||!image.naturalWidth)return;const art=image.getBoundingClientRect(),top=offset.top+art.bottom+8;
   for(const side of['prev','next']){const e=host.getElementById('ag-'+side);if(!e||e.hidden||e.classList.contains('is-finish')||!e.getClientRects().length)continue;const r=e.getBoundingClientRect(),dy=top-r.top;if(top<0||top+r.height>parent.innerHeight)continue;const baseTotalY=(r.top+r.bottom)/2-parent.innerHeight/2;remember(e);e.style.setProperty('translate','0px '+dy.toFixed(3)+'px');e.dataset.bookResponsiveControl=JSON.stringify({scene,profile:'portrait-native-flow',dx:0,dy,baseTotalY,totalDy:baseTotalY+dy,imageBottom:top-8,reason:'portrait-below-complete-image'});}return;
  }
  if(wideArt.hidden||!scenePanel.classList.contains('has-wide-art'))return;
  if(scene==='S07'){
   if(innerHeight<=380){const prev=host.getElementById('ag-prev');if(prev&&!prev.hidden&&prev.getClientRects().length){const r=prev.getBoundingClientRect(),hit=[...artSceneLabels.children].some(label=>label.getClientRects().length&&getComputedStyle(label).visibility!=='hidden'&&textParts(label,offset).some(a=>overlaps(a,r)));if(hit)move(prev,-5.2,-57.2,scene,'short-screen-printed-plant-captions');}}
   if(activeLang==='en'&&innerHeight<=520){const plant=i18n.getArtworkGuards?.(scene)?.['S07-tall-teaching-plant'],control=host.getElementById('ag-reader-toc-btn');if(plant&&control?.getClientRects().length){const plate=wideArt.getBoundingClientRect(),normal=control.getBoundingClientRect(),apex=offset.top+plate.top+plant[1]/100*plate.height,plantLeft=offset.left+plate.left+plant[0]/100*plate.width,plantRight=plantLeft+plant[2]/100*plate.width;if(normal.right>plantLeft&&normal.left<plantRight&&normal.bottom+.7>apex){const dy=apex-.7-normal.bottom;if(dy>=-6&&dy<0&&normal.top+dy>=0){remember(control);control.style.setProperty('translate','0px '+dy.toFixed(3)+'px');control.dataset.bookResponsiveControl=JSON.stringify({scene,dx:0,dy,reason:'actual-teaching-plant-apex'});}}}}
   return;
  }
  if(scene!=='S03')return;
  const control=host.getElementById('ag-next'),term=artSceneLabels.querySelector('[data-art-label="book-path"]');if(!control||control.hidden||control.classList.contains('is-finish')||!term?.getClientRects().length)return;const parts=textParts(term,offset),normal=control.getBoundingClientRect();if(!parts.some(r=>overlaps(r,normal)))return;
  const baseTotalY=(normal.top+normal.bottom)/2-parent.innerHeight/2,rightRoom=Math.min(innerHeight<=520?6:10,parent.innerWidth-normal.right),rightShift=Math.max(...parts.map(r=>r.right))+1.5-normal.left;let dx=0,dy=Math.max(...parts.map(r=>r.bottom))+8-normal.top;if(rightShift>0&&rightShift<=rightRoom){dx=rightShift;dy=0;}move(control,dx,baseTotalY+dy,scene,'actual-printed-book-term');
 }
 function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;apply();});}
 function cleanup(){for(const o of observers)o.disconnect();observers.length=0;restore();}
 function reconnect(){cleanup();const m=new MutationObserver(schedule);m.observe(document.querySelector('.page'),{attributes:true,attributeFilter:['data-scene','class'],childList:true,subtree:true});observers.push(m);const a=new MutationObserver(schedule);a.observe(wideArt,{attributes:true,attributeFilter:['src','hidden']});observers.push(a);try{if(parent!==window){const mode=new MutationObserver(()=>{schedule();queueDocumentControlSpace();});mode.observe(parent.document.body,{attributes:true,attributeFilter:['data-pure']});observers.push(mode);for(const id of['ag-prev','ag-next','ag-reader-toc-btn']){const e=parent.document.getElementById(id);if(!e)continue;const r=new ResizeObserver(schedule);r.observe(e);observers.push(r);const s=new MutationObserver(schedule);s.observe(e,{attributes:true,attributeFilter:['class','hidden','disabled'],childList:true,subtree:true});observers.push(s);}}}catch{}schedule();}
 window.SutraZenBookResponsiveControls=Object.freeze({schedule,cleanup,reconnect});wideArt.addEventListener('error',schedule);$('#art').addEventListener('load',schedule);window.addEventListener('resize',schedule);window.visualViewport?.addEventListener('resize',schedule);document.fonts.ready.then(schedule);document.fonts.addEventListener('loadingdone',schedule);window.addEventListener('pagehide',cleanup);window.addEventListener('pageshow',reconnect);reconnect();
})();
