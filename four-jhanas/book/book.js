// Match the other readers: caption above the complete artwork, scripture below.
const $ = selector => document.querySelector(selector);
const i18n=window.FOUR_JHANAS_I18N;
const activeLang=i18n.resolveLang(),uiText=i18n.getUI(activeLang);
const pages=i18n.getLocalizedPages(BOOK.pages,activeLang);
if(pages.length!==131)throw new Error('Authored page count changed.');
document.documentElement.lang=activeLang==='zh-Hant'?'zh-Hant-TW':activeLang;
const storageKey = 'sutrazen-four-jhanas-page';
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
      '--overlay-font': o.fontSizeCqw + 'cqw', '--label-color': o.color, '--label-align': o.textAlign || 'center', '--label-line-height': '1.15',
    })) label.style.setProperty(key, value);
    nativeTeachingStyles.set(label,Object.fromEntries(['--overlay-x','--overlay-y','--overlay-width','--overlay-font','--label-align'].map(property=>[property,label.style.getPropertyValue(property)])));
    return label;
  }));
}
function quoteSource(q){return q.href||q.sourceHref||q.sourceUrl||'../index.html#'+q.quoteId;}
function appendQuoteContent(host,quote){
  const body=document.createElement('blockquote');body.className='source-quotation';body.textContent=quote.text;host.append(body);
  appendComparisonNotes(host,quote);
}
function prepareVerseDialog(){
  const item=pages[current],body=$('#dialog-verse');body.replaceChildren();
  item.quotes.forEach((q,index)=>{if(index)body.append('\n\n');const source=document.createElement('a');source.className='quote-source-link';source.textContent=q.source;setFullSourceURL(source,quoteSource(q));body.append(source,'\n',q.text);appendComparisonNotes(body,q);});
  if(item.context)body.prepend(item.context+'\n\n');
  if(item.sourceNote)body.append('\n\n'+uiText.supplementPrefix+item.sourceNote);
  $('#dialog-source').hidden=!item.quotes.length;setSourceURL($('#dialog-source'),item.quotes.length?quoteSource(item.quotes[0]):null);
  document.querySelectorAll('.additional-source').forEach(element=>element.remove());
  for(const q of item.quotes.slice(1)){const link=document.createElement('a');link.className='additional-source';link.textContent=uiText.additionalSource+q.source;setSourceURL(link,quoteSource(q));$('.verse-scroll').append(link);}
}
function renderScripture(item){
  const verse=$('#verse');verse.replaceChildren();
  if(item.context){const context=paragraph(item.context);context.className='source-context';verse.append(context);}
  for(const quote of item.quotes){const card=document.createElement('article');card.className='scripture-card';card.dataset.quoteId=quote.quoteId;if(quote.sourceType)card.dataset.sourceType=quote.sourceType;const source=document.createElement('h3');source.textContent=quote.source;card.append(source,' ');appendQuoteContent(card,quote);verse.append(card);}
  if(item.sourceNote){const note=paragraph(uiText.supplementPrefix+item.sourceNote);note.className='source-note';verse.append(note);}
}
function renderSummary(item) {
  const summary = $('#summary-text'); summary.replaceChildren();
  for (const entry of item.textSummary || []) {
    const section = document.createElement('section'); const heading = document.createElement('h3'); heading.textContent = entry.title; section.append(heading);
    for (const text of entry.paragraphs) section.append(paragraph(text));
    if (entry.rows.length) {
      const table = document.createElement('table'); const caption = document.createElement('caption'); caption.textContent=uiText.tableCaption; table.append(caption);
      for (const [title, steps] of entry.rows) {
        const row = document.createElement('tr'), name = document.createElement('th'), content = document.createElement('td');
        name.scope = 'row'; name.textContent = title; content.textContent = steps; row.append(name, content); table.append(row);
      }
      section.append(table);
    }
    summary.append(section);
  }
  if (item.editorialNote) {
    const footer = document.createElement('section'); const heading = document.createElement('h3'); heading.textContent=uiText.editorialHeading; footer.append(heading, ...item.editorialNote.map(paragraph)); summary.append(footer);
  }
}

function showPage(index) {
  const item = pages[index]; if (!item) return;
  restoreOwnedTeachingFrame();
  current = index;
  try { sessionStorage.setItem(storageKey, String(index)); } catch {}
  const url = new URL(location.href);
  url.searchParams.set('scene', item.scene); url.searchParams.set('page', String(index + 1));
  history.replaceState(null, '', url);
  const plan = BOOK.scenes.find(s => s.id === item.scene);
  const page = $('.page'); page.dataset.scene = item.scene; page.dataset.paragraph = item.paragraphId || ''; page.dataset.startSeconds = item.startSeconds ?? ''; page.dataset.endSeconds = item.endSeconds ?? '';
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
    if ($('#art').getAttribute('src') !== item.image) $('#art').src = item.image;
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
  $('#source-link').hidden = !item.quotes.length && !item.sourceAnchor;
  setSourceURL($('#source-link'),item.quotes.length?quoteSource(item.quotes[0]):item.sourceAnchor?'../index.html#'+item.sourceAnchor:null);
  $('.reading-links a').href='../index.html#'+(item.quotes[0]?.quoteId||item.sourceAnchor||'sources');
  prepareVerseDialog();
  $('#open-verse').hidden = !item.quotes.length;
  $('#previous').disabled = index === 0; $('#next').disabled = index === pages.length - 1;
  $('#page-select').value = item.scene;
  $('#position-text').textContent=uiText.pagePos(index+1,pages.length);
  $('.scene').scrollTop = 0;
  if (window.scrollY) window.scrollTo(0, 0);
  const next = pages.slice(index + 1).find(p => p.image && p.image !== item.image);
  if(next){new Image().src=next.image;const wide=i18n.getWideSrc(next.image);if(wide)new Image().src=wide;}
  layoutArtwork();
  queueArtworkGeometry();queueDocumentControlSpace();syncSharedUIText();window.SutraZenBookResponsiveControls?.schedule();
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
  $('#art-frame').classList.toggle('small-art', narrow);
  const hints = BOOK.scenes.find(s => s.id === pages[current].scene).artOverlay.filter(o => o.mobileMode === 'outside_image_when_width_below_600px');
  $('#outside-labels').hidden = !narrow || !hints.length || !pages[current].image;
  $('#outside-labels').textContent=hints.length?uiText.outsidePrefix+hints.map(o=>i18n.getLabel(o.text,activeLang).text).join('／'):'';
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
const nativeTeachingStyles=new WeakMap(),physicalLabelSpecs=new WeakMap(),shortPhysicalStates=new WeakMap();
let currentWideKey='',currentWideImage='',wideRequest=0,wideLifecycleHidden=false,geometryQueued=false,documentSpaceQueued=false;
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
  return [...new Set(['comparisonNote','sourceNote','relationNote','relation'].map(key=>item[key]).filter(value=>typeof value==='string'&&value.trim()))];
}
function appendComparisonNotes(element,item){
  for(const text of comparisonNotes(item)){element.append('\n\n');const note=document.createElement('span');note.className='canonical-note';note.textContent=text;element.append(note);}
  if(['en','ja'].includes(activeLang)&&item.originalChineseText&&(item.originalChineseLabel||uiText.originalChinese)){element.append('\n\n');const original=document.createElement('section');original.className='canonical-original';const heading=document.createElement('strong');heading.textContent=item.originalChineseLabel||uiText.originalChinese;const text=document.createElement('p');text.lang='zh-Hant';text.textContent=item.originalChineseText;original.append(heading,text);element.append(original);}
  if(['en','ja'].includes(activeLang)&&item.originalSourceHref&&item.originalSourceLabel){element.append('\n');const link=document.createElement('a');link.className='quote-source-link original-source-link';link.textContent=item.originalSourceLabel;setSourceURL(link,item.originalSourceHref);element.append(link);}
}
function linkEditorialProviders(){
  if(!['en','ja'].includes(activeLang)||!pages[current]?.afterword)return;
  const providerPath=activeLang==='ja'?'/jpn/kansai':'/en/sujato';
  const source=pages.flatMap(page=>page.quotes||[page]).map(item=>item.href||item.sourceUrl||item.sourceHref||item.source).find(url=>typeof url==='string'&&url.startsWith('https://suttacentral.net/')&&url.includes(providerPath))||'https://suttacentral.net/';
  for(const paragraph of document.querySelectorAll('#narration > p,#summary-text section:last-child > p')){
    const text=paragraph.textContent,matches=[...text.matchAll(/関西パーリ語実習会|東京大学\s*SAT(?:\s*大正新脩大蔵経)?|SuttaCentral|Bhikkhu Sujato/g)];
    if(!matches.length)continue;paragraph.replaceChildren();let start=0;
    for(const match of matches){paragraph.append(text.slice(start,match.index));const link=document.createElement('a');link.className='editorial-source-link';link.textContent=match[0];setSourceURL(link,/東京大学/.test(match[0])?'https://21dzk.l.u-tokyo.ac.jp/SAT/':source);paragraph.append(link);start=match.index+match[0].length;}
    paragraph.append(text.slice(start));
  }
}
function applyTeachingArtLayout(visible){
  let pure=false;try{pure=(parent===window?document:parent.document).body.dataset.pure==='true';}catch{}
  const decoded=visible&&!pure&&!wideArt.hidden&&wideArt.complete&&wideArt.naturalWidth>0;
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
    for(const[key,property]of[['x','--overlay-x'],['y','--overlay-y'],['width','--overlay-width']])if(Number.isFinite(plan[key])){
      const offset=key==='y'&&Number.isFinite(plan.offsetYpx)?plan.offsetYpx:0;
      element.style.setProperty(property,offset?'calc('+plan[key]+'% + '+offset+'px)':plan[key]+'%');
    }
    if(plan.align)element.style.setProperty('--label-align',plan.align);
    element.dataset.teachingArtLayout='derived';
  }
}
function renderSceneArtLabels(visible){
  if(!visible)restoreShortPhysicalLayouts();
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
    if(item.writingMode)label.style.writingMode=item.writingMode;
    if(item.textOrientation)label.style.textOrientation=item.textOrientation;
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
  if(parent===window)window.SutraZenBookResponsiveControls?.schedule();
}
function restoreShortPhysicalLayouts(){for(const label of artSceneLabels.children){if(label.dataset.bookShortLayout!=='true')continue;const saved=shortPhysicalStates.get(label);if(saved){if(saved.signature!==null)label.innerHTML=saved.html;for(const[property,value]of[['text-align',saved.align],['white-space',saved.whiteSpace]]){if(value.value)label.style.setProperty(property,value.value,value.priority);else label.style.removeProperty(property);}shortPhysicalStates.delete(label);}delete label.dataset.bookShortLayout;}}
function applyPhysicalLabelVariants(){
  const portrait=matchMedia('(orientation:portrait)').matches;
  const short=matchMedia('(orientation:landscape) and (max-height:500px)').matches;
  let pure=false;try{pure=parent!==window&&parent.document.body.dataset.pure==='true';}catch{}
  const short380=matchMedia('(orientation:landscape) and (max-height:380px)').matches&&!wideLifecycleHidden&&!wideArt.hidden&&!pure;
  for(const label of artSceneLabels.children){
    const base=physicalLabelSpecs.get(label);if(!base)continue;
    const plan={...base,...(portrait?base.portrait:short?base.shortLandscape:{}),...(portrait&&innerWidth<=600?base.portraitNarrow:{}),...(short380?base.short380:{})};
    const conditional=short380?base.short380:portrait&&innerWidth<=600&&!pure&&!wideLifecycleHidden&&!wideArt.hidden?base.portraitNarrow:null;
    if(conditional){
      let saved=shortPhysicalStates.get(label);if(!saved){saved={html:label.innerHTML,signature:null,align:{value:label.style.getPropertyValue('text-align'),priority:label.style.getPropertyPriority('text-align')},whiteSpace:{value:label.style.getPropertyValue('white-space'),priority:label.style.getPropertyPriority('white-space')}};shortPhysicalStates.set(label,saved);label.dataset.bookShortLayout='true';}
      if(typeof conditional.html==='string'&&saved.signature!==conditional.html){label.innerHTML=conditional.html;saved.signature=conditional.html;}else if(typeof conditional.html!=='string'&&saved.signature!==null){label.innerHTML=saved.html;saved.signature=null;}
      for(const[key,property,original]of[['align','text-align',saved.align],['whiteSpace','white-space',saved.whiteSpace]]){const value=plan[key]??original.value;if(value){if(label.style.getPropertyValue(property)!==value)label.style.setProperty(property,value);}else if(label.style.getPropertyValue(property))label.style.removeProperty(property);}
    }else if(label.dataset.bookShortLayout==='true'){
      const saved=shortPhysicalStates.get(label);if(saved){if(saved.signature!==null)label.innerHTML=saved.html;for(const[property,value]of[['text-align',saved.align],['white-space',saved.whiteSpace]]){if(value.value)label.style.setProperty(property,value.value,value.priority);else label.style.removeProperty(property);}shortPhysicalStates.delete(label);}delete label.dataset.bookShortLayout;
    }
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
  if(frame.style.getPropertyValue('--wide-scale')!==String(scale))frame.style.setProperty('--wide-scale',String(scale));
  syncWidePanelFocus();
}
let wideFocusSignature='';
function syncWidePanelFocus(){
  const host=$('#wide-panel-focus');if(!host)return;
  const native=$('#art-frame .picture-panel-focus');
  if(wideArt.hidden||!native||native.hidden){if(!host.hidden)host.hidden=true;if(host.children.length)host.replaceChildren();if(host.dataset.activePanel)delete host.dataset.activePanel;wideFocusSignature='';return;}
  const wide=wideArt.getBoundingClientRect(),scene=scenePanel.getBoundingClientRect();
  const scale=Number(wideArt.dataset.wideScale)||1,offset=(1-1/scale)*50,custom=i18n?.getPanelPolygons(pages[current].scene);
  const nativeToWide=x=>x<=0?0:x>=100?100:offset+x/scale;
  const panels=[...native.children].map(cell=>{
    let points=custom?.panels?.[cell.dataset.panel];
    if(points&&custom.coordinateBasis==='wide-percent'){}
    else if(points)points=points.map(([x,y])=>[nativeToWide(x),y]);
    else{const x=parseFloat(cell.style.left)||0,y=parseFloat(cell.style.top)||0,w=parseFloat(cell.style.width)||100,h=parseFloat(cell.style.height)||100,clip=getComputedStyle(cell).clipPath;
      const values=clip.startsWith('polygon(')?[...clip.matchAll(/(-?[\d.]+)%\s+(-?[\d.]+)%/g)].map(match=>[Number(match[1]),Number(match[2])]):[[0,0],[100,0],[100,100],[0,100]];
      points=values.map(([px,py])=>[nativeToWide(x+w*px/100),y+h*py/100]);}
    return{id:cell.dataset.panel,active:cell.classList.contains('active'),clip:'polygon('+points.map(point=>point.join('% ')+'%').join(',')+')'};
  });
  const geometry={left:wide.left-scene.left+'px',top:wide.top-scene.top+'px',width:wide.width+'px',height:wide.height+'px'},signature=JSON.stringify([pages[current].scene,native.dataset.activePanel,geometry,panels]);
  if(signature===wideFocusSignature)return;wideFocusSignature=signature;
  if(host.hidden)host.hidden=false;if(host.dataset.activePanel!==native.dataset.activePanel)host.dataset.activePanel=native.dataset.activePanel;
  for(const[property,value]of Object.entries(geometry))if(host.style[property]!==value)host.style[property]=value;
  if(host.children.length!==panels.length||panels.some((panel,i)=>host.children[i]?.dataset.panel!==panel.id))host.replaceChildren(...panels.map(panel=>{const element=document.createElement('span');element.dataset.panel=panel.id;return element;}));
  panels.forEach((panel,i)=>{const element=host.children[i];if(element.classList.contains('active')!==panel.active)element.classList.toggle('active',panel.active);if(element.style.clipPath!==panel.clip)element.style.clipPath=panel.clip;});
}
function queueArtworkGeometry(){
  if(geometryQueued||wideLifecycleHidden)return;geometryQueued=true;
  requestAnimationFrame(()=>{geometryQueued=false;if(wideLifecycleHidden)return;syncWideArtGeometry();syncOwnedTeachingFrame();applyTeachingArtLayout(scenePanel.classList.contains('has-wide-art')&&!wideArt.hidden);applyPhysicalLabelVariants();});
}
function clearWideArt(){
  wideArt.hidden=true;scenePanel.classList.remove('has-wide-art');document.body.classList.remove('ag-has-wide-art');
  renderSceneArtLabels(false);syncWidePanelFocus();restoreOwnedTeachingFrame();restoreOwnedCaptionViewport();restoreOwnedScriptureViewport();restoreOwnedFixedFooterPaint();window.SutraZenBookResponsiveControls?.restore();queueDocumentControlSpace();
}
async function revealWideArt(){
  const request=wideRequest,source=currentWideKey;
  if(document.hidden||wideLifecycleHidden)return;
  if(!source||wideArt.getAttribute('src')!==source||!wideArt.complete||!wideArt.naturalWidth)return;
  try{if(typeof wideArt.decode==='function')await wideArt.decode();}catch{if(request===wideRequest)clearWideArt();return;}
  if(request!==wideRequest||source!==currentWideKey||wideArt.getAttribute('src')!==source||wideLifecycleHidden||document.hidden)return;
  wideArt.hidden=false;scenePanel.classList.add('has-wide-art');document.body.classList.add('ag-has-wide-art');
  renderSceneArtLabels(true);syncWideArtGeometry();queueArtworkGeometry();queueDocumentControlSpace();
}
function syncWideArtForCurrentImage(image){
  currentWideImage=image||'';const source=image&&i18n?i18n.getWideSrc(image):'';
  wideArt.dataset.wideScale=String(i18n?.getWideScale(image)||1);currentWideKey=source;wideRequest+=1;
  if(!source){clearWideArt();return;}
  if(wideArt.getAttribute('src')!==source){clearWideArt();wideArt.src=source;}
  else if(wideArt.complete&&wideArt.naturalWidth>0)revealWideArt();else clearWideArt();
}
wideArt.addEventListener('load',revealWideArt);wideArt.addEventListener('error',clearWideArt);
$('#art').addEventListener('load',queueArtworkGeometry);
new ResizeObserver(()=>{queueArtworkGeometry();queueDocumentControlSpace();}).observe($('#art-frame'));
window.addEventListener('pageshow',()=>{wideLifecycleHidden=false;syncWideArtForCurrentImage(pages[current]?.image);queueArtworkGeometry();});
window.addEventListener('pagehide',()=>{wideLifecycleHidden=true;wideRequest+=1;clearWideArt();});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!wideLifecycleHidden)revealWideArt();});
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
  for(const[selector,key]of[['main.reader > h1','h1'],['.top .portrait-label','backPortrait'],['.top .landscape-only','backLandscape'],['.top > span','brand'],['.contents-label','contents'],['#open-verse','openVerse'],['#verse-title','openVerse'],['#verse-dialog button[type="submit"]','close'],['#image-title','imageTitle'],['#image-dialog button[type="submit"]','close'],['#source-link','sourceLink'],['#dialog-source','sourceLink'],['.reading-links a:first-child','readOriginal'],['.reading-links a:last-child','backMap'],['#hint','hint']])if($(selector))$(selector).textContent=uiText[key];
  $('#previous .portrait-label').textContent=' '+uiText.prev;$('#next .portrait-label').textContent=uiText.next+' ';
  $('#previous').setAttribute('aria-label',uiText.prev);$('#next').setAttribute('aria-label',uiText.next);
  $('.controls').setAttribute('aria-label',uiText.navigationAria);$('label[for="page-select"]').textContent=uiText.selectAria;
  $('.verse-body').setAttribute('aria-label',uiText.verseAria);$('#art-overlays').setAttribute('aria-label',uiText.overlayAria);artSceneLabels.setAttribute('aria-label',uiText.overlayAria);
}
// This book never has an illustrated text summary. The shared helper's empty
// generated summary band need not sit in the observed artwork subtree; a
// redundant hidden write there otherwise schedules both readers every frame.
const textOnlySummaryInvariant=BOOK.pages.every(page=>!page.textSummary||Boolean(page.afterword&&!page.image))&&BOOK.scenes.every(scene=>!scene.summaryRows?.length);
let stableSummaryNode=null,stableSummaryParent=null,stableSummaryNext=null,stableSubtitleNode=null,stableSubtitleDescriptor=null,stableReaderNodesSuspended=false;
const nativeTextContent=Object.getOwnPropertyDescriptor(Node.prototype,'textContent');
function mountStableReaderNodes(){
 if(stableReaderNodesSuspended)return;
 const band=$('#reader-summary-caption');
 if(textOnlySummaryInvariant&&band&&!band.childNodes.length){stableSummaryNode=band;stableSummaryParent=band.parentNode;stableSummaryNext=band.nextSibling;band.remove();}
 const button=$('#toggle-subtitles');
 if(button&&stableSubtitleNode!==button){
  const original=Object.getOwnPropertyDescriptor(button,'textContent');
  if(original&&!original.configurable)return;
  stableSubtitleNode=button;stableSubtitleDescriptor=original;
  Object.defineProperty(button,'textContent',{configurable:true,enumerable:original?.enumerable??nativeTextContent.enumerable,get(){return nativeTextContent.get.call(this);},set(value){
   const localized=value==='關閉字幕'?uiText.closeSubtitles:value==='打開字幕'?uiText.openSubtitles:null;
   if(localized!==null){if(nativeTextContent.get.call(this)!==localized)nativeTextContent.set.call(this,localized);}
   else nativeTextContent.set.call(this,value);
  }});
 }
}
const stableReaderNodeObserver=new MutationObserver(mountStableReaderNodes);
function watchStableReaderNodes(){stableReaderNodesSuspended=false;stableReaderNodeObserver.observe($('.reader'),{childList:true,subtree:true});mountStableReaderNodes();syncSharedUIText();}
function restoreStableReaderNodes(){
 stableReaderNodesSuspended=true;stableReaderNodeObserver.disconnect();
 if(stableSubtitleNode){if(stableSubtitleDescriptor)Object.defineProperty(stableSubtitleNode,'textContent',stableSubtitleDescriptor);else delete stableSubtitleNode.textContent;stableSubtitleNode=null;stableSubtitleDescriptor=null;}
 if(stableSummaryNode&&stableSummaryParent?.isConnected)stableSummaryParent.insertBefore(stableSummaryNode,stableSummaryNext?.parentNode===stableSummaryParent?stableSummaryNext:null);
 stableSummaryNode=null;stableSummaryParent=null;stableSummaryNext=null;
}
window.addEventListener('pagehide',restoreStableReaderNodes);window.addEventListener('pageshow',watchStableReaderNodes);
initializeLanguageUI();watchStableReaderNodes();
new MutationObserver(()=>{mountStableReaderNodes();syncSharedUIText();}).observe($('.controls'),{childList:true,subtree:true,attributes:true,attributeFilter:['aria-expanded','aria-label','class']});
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
function queueDocumentControlSpace(){if(documentSpaceQueued||wideLifecycleHidden)return;documentSpaceQueued=true;requestAnimationFrame(()=>{documentSpaceQueued=false;if(wideLifecycleHidden)return;syncDocumentControlSpace();syncOwnedTeachingFrame();if(typeof syncSummaryReadingCard==='function')syncSummaryReadingCard();if(typeof syncOwnedCaptionViewport==='function')syncOwnedCaptionViewport();if(typeof syncOwnedScriptureViewport==='function')syncOwnedScriptureViewport();syncOwnedFixedFooterPaint();});}
const parentControlObservers=[];
function disconnectParentControls(){for(const observer of parentControlObservers)observer.disconnect();parentControlObservers.length=0;}
function watchParentControls(){disconnectParentControls();try{if(window.parent!==window){for(const id of['ag-reader-back','ag-reader-toc-btn','ag-next','ag-prev','ag-auto-toggle','ag-pure-toggle','ag-scripture-band','ag-caption-band']){const control=window.parent.document.getElementById(id);if(!control)continue;const resize=new ResizeObserver(queueDocumentControlSpace);resize.observe(control);parentControlObservers.push(resize);const mutation=new MutationObserver(queueDocumentControlSpace);mutation.observe(control,{attributes:true,attributeFilter:['class','style','hidden'],childList:true,subtree:true});parentControlObservers.push(mutation);}
 const fonts=window.parent.document.fonts,onFont=()=>{if(wideLifecycleHidden)return;captionFontRevision++;queueArtworkGeometry();queueDocumentControlSpace();window.SutraZenBookResponsiveControls?.schedule();};fonts.addEventListener('loadingdone',onFont);fonts.ready.then(onFont);parentControlObservers.push({disconnect:()=>fonts.removeEventListener('loadingdone',onFont)});
}}catch{}}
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

// The existing caption remains the reading host. Its measured room above the
// first teaching label is a scroll viewport when a translation is longer.
const ownedCaptionStyles=new Map();let ownedCaptionElement=null,ownedCaptionHadStyle=false,ownedCaptionTabindex=null,ownedCaptionCue=-1,observedCaptionCue=-1,ownedCaptionGeometryKey='',captionFontRevision=0,ownedCaptionParent=null,ownedCaptionParentHadStyle=false,ownedUnresolvedCaptionHost=null;
const ownedCaptionParentStyles=new Map();
function ownedCaptionKeydown(event){if(event.currentTarget===ownedCaptionElement&&['PageUp','PageDown'].includes(event.key))event.stopPropagation();}
// Shorthand getters can be empty when an original side has a different
// priority. Save the affected longhands, never discard that authored CSSOM.
function ownedLonghands(name){
 const expand={'overscroll-behavior':['overscroll-behavior-x','overscroll-behavior-y'],'overflow':['overflow-x','overflow-y'],'border-radius':['border-top-left-radius','border-top-right-radius','border-bottom-right-radius','border-bottom-left-radius'],'padding':['padding-top','padding-right','padding-bottom','padding-left'],'background':['background-image','background-position-x','background-position-y','background-size','background-repeat','background-origin','background-clip','background-attachment','background-color'],'border':[...['top','right','bottom','left'].flatMap(side=>['width','style','color'].map(part=>'border-'+side+'-'+part)),...['source','slice','width','outset','repeat'].map(part=>'border-image-'+part)]};return expand[name]||[name];
}
function restoreProperties(element,saved){for(const[name,value]of saved){if(value.value)element.style.setProperty(name,value.value,value.priority);else element.style.removeProperty(name);}}
function restoreOwnedCaptionViewport(){
 if(ownedUnresolvedCaptionHost){delete ownedUnresolvedCaptionHost.dataset.bookCaptionLane;ownedUnresolvedCaptionHost=null;}
 if(ownedCaptionElement){restoreProperties(ownedCaptionElement,ownedCaptionStyles);ownedCaptionElement.removeEventListener('keydown',ownedCaptionKeydown);
  if(ownedCaptionTabindex?.present)ownedCaptionElement.setAttribute('tabindex',ownedCaptionTabindex.value);else ownedCaptionElement.removeAttribute('tabindex');
  delete ownedCaptionElement.dataset.bookCaptionViewport;delete ownedCaptionElement.dataset.bookCaptionLane;
  if(!ownedCaptionHadStyle&&!ownedCaptionElement.style.length)ownedCaptionElement.removeAttribute('style');}
 if(ownedCaptionParent){restoreProperties(ownedCaptionParent,ownedCaptionParentStyles);if(!ownedCaptionParentHadStyle&&!ownedCaptionParent.style.length)ownedCaptionParent.removeAttribute('style');}
 ownedCaptionStyles.clear();ownedCaptionParentStyles.clear();ownedCaptionElement=null;ownedCaptionTabindex=null;ownedCaptionParent=null;ownedCaptionCue=-1;ownedCaptionGeometryKey='';
}
function syncOwnedCaptionViewport(){
 let host,doc,view=window,embedded=false,offset={top:0,left:0};try{if(parent===window){doc=document;host=$('#caption');}else{embedded=true;view=parent;doc=parent.document;host=doc.getElementById('ag-caption-content');offset=window.frameElement.getBoundingClientRect();}}catch{return;}
 if(host&&observedCaptionCue!==current){host.scrollTop=0;observedCaptionCue=current;}
 const active=!wideLifecycleHidden&&!document.hidden&&doc.body.dataset.pure!=='true'&&innerWidth>innerHeight&&scenePanel.classList.contains('has-wide-art')&&!wideArt.hidden&&Boolean(pages[current]?.image);
 if(!active||!host?.getClientRects().length||view.getComputedStyle(host).visibility==='hidden'||$('.page').classList.contains('reader-subtitles-hidden')){restoreOwnedCaptionViewport();return;}
 const band=embedded?doc.getElementById('ag-caption-band'):host.parentElement,bandRect=band.getBoundingClientRect(),bandStyle=view.getComputedStyle(band),plate=wideArt.getBoundingClientRect(),textStyle=view.getComputedStyle(host.querySelector('p')||host),viewport=view.visualViewport;
 const controls=(embedded?['#ag-reader-back','#ag-reader-toc-btn']:['.top > a','.controls .position']).map(selector=>doc.querySelector(selector)).filter(element=>element&&!element.hidden&&element.getClientRects().length&&view.getComputedStyle(element).visibility!=='hidden').map(element=>element.getBoundingClientRect());
 const key=JSON.stringify([current,host.textContent,innerWidth,innerHeight,offset.left,offset.top,plate.left,plate.top,plate.width,plate.height,bandRect.left,bandRect.top,bandRect.width,bandStyle.paddingLeft,bandStyle.paddingRight,bandStyle.paddingTop,bandStyle.paddingBottom,textStyle.font,textStyle.lineHeight,textStyle.letterSpacing,captionFontRevision,viewport?[viewport.width,viewport.height,viewport.offsetLeft,viewport.offsetTop,viewport.scale]:null,controls.map(r=>[r.left,r.top,r.right,r.bottom])]);
 if(ownedCaptionElement===host&&key===ownedCaptionGeometryKey)return;
 const savedScroll=ownedCaptionElement===host&&ownedCaptionCue===current?host.scrollTop:0;
 // Re-measure the intrinsic original host only when an external geometry key
 // changes. Its own position/scroll and parent height never enter that key.
 if(ownedCaptionElement===host)restoreProperties(host,ownedCaptionStyles);
 const base=host.getBoundingClientRect(),style=view.getComputedStyle(host),line=parseFloat(textStyle.lineHeight)||parseFloat(textStyle.fontSize)*1.4;
 const paddingTop=parseFloat(style.paddingTop)||0,paddingBottom=parseFloat(style.paddingBottom)||0,paddingLeft=parseFloat(style.paddingLeft)||0,paddingRight=parseFloat(style.paddingRight)||0,border=(parseFloat(style.borderTopWidth)||0)+(parseFloat(style.borderBottomWidth)||0);
 const polys=Object.values(i18n.getArtworkCriticalPolygons(pages[current].scene)).map(poly=>poly.map(([x,y])=>[offset.left+plate.left+x/100*plate.width,offset.top+plate.top+y/100*plate.height]));
 const labels=[...$('#art-overlays').children,...artSceneLabels.children].filter(element=>element.getClientRects().length&&getComputedStyle(element).visibility!=='hidden');
 const labelBoxes=labels.map(element=>{const r=element.getBoundingClientRect();return{left:r.left+offset.left,right:r.right+offset.left,top:r.top+offset.top,bottom:r.bottom+offset.top};});
 const overlap=(a,b)=>a.left<b.right+3&&a.right>b.left-3&&a.top<b.bottom+3&&a.bottom>b.top-3;
 const visibleBottom=Math.min(base.bottom,base.top+paddingTop+paddingBottom+border+3*line),visibleText=[];
 const walker=doc.createTreeWalker(host,NodeFilter.SHOW_TEXT);while(walker.nextNode()){if(!walker.currentNode.data.trim())continue;const range=doc.createRange();range.selectNodeContents(walker.currentNode);for(const r of range.getClientRects()){const clipped={left:Math.max(base.left,r.left),right:Math.min(base.right,r.right),top:Math.max(base.top,r.top),bottom:Math.min(visibleBottom,r.bottom)};if(clipped.right>clipped.left&&clipped.bottom>clipped.top)visibleText.push(clipped);}}
 const obstructed=visibleText.some(r=>controls.some(c=>overlap(r,c))||labelBoxes.some(c=>overlap(r,c))||polys.some(poly=>{const span=sourceBandSpan(poly,r.top-3,r.bottom+3);return span&&span[0]<r.right+3&&span[1]>r.left-3;}));
 const needsCap=host.scrollHeight>3*line+paddingTop+paddingBottom+border+1;
 if(!obstructed&&!needsCap){restoreOwnedCaptionViewport();return;}
 const canvas=doc.createElement('canvas').getContext('2d');canvas.font=textStyle.font;const words=host.textContent.match(/[\p{Script=Latin}\p{M}]+(?:[’'][\p{Script=Latin}\p{M}]+)*/gu)||[],minimum=Math.max(60,...words.map(word=>canvas.measureText(word).width+8));
 const leftBound=Math.max(base.left+paddingLeft,viewport&&Math.abs(viewport.scale-1)<.01?viewport.offsetLeft:0),rightBound=Math.min(base.right-paddingRight,viewport&&Math.abs(viewport.scale-1)<.01?viewport.offsetLeft+viewport.width:view.innerWidth),candidates=[];
 for(const rows of[3,2,1]){
  const top=base.top,bottom=top+paddingTop+paddingBottom+border+rows*line,cuts=[];
  for(const poly of polys){const span=sourceBandSpan(poly,top-4,bottom+4);if(span)cuts.push([span[0]-6,span[1]+6]);}
  for(const r of [...controls,...labelBoxes])if(r.top<bottom+4&&r.bottom>top-4)cuts.push([r.left-6,r.right+6]);
  let intervals=[[leftBound,rightBound]];for(const[a,b]of cuts){const next=[];for(const[l,r]of intervals){if(b<=l||a>=r)next.push([l,r]);else{if(a>l)next.push([l,a]);if(b<r)next.push([b,r]);}}intervals=next;}
  for(const[left,right]of intervals)if(right-left>=minimum)candidates.push({left,top,width:right-left,rows,line,maxHeight:paddingTop+paddingBottom+border+rows*line,score:(right-left)*rows});
 }
 candidates.sort((a,b)=>b.score-a.score||b.width-a.width||a.left-b.left);const plan=candidates[0];
 if(!plan){restoreOwnedCaptionViewport();host.dataset.bookCaptionLane=JSON.stringify({unresolved:true,reason:'no-clear-upper-text-lane',minimum});ownedUnresolvedCaptionHost=host;return;}
 if(ownedCaptionElement!==host){restoreOwnedCaptionViewport();ownedCaptionElement=host;ownedCaptionHadStyle=host.hasAttribute('style');ownedCaptionTabindex={present:host.hasAttribute('tabindex'),value:host.getAttribute('tabindex')};host.tabIndex=0;host.addEventListener('keydown',ownedCaptionKeydown);for(const name of['position','left','right','top','width','max-width','height','min-height','max-height','margin-top','margin-bottom','margin-left','margin-right','padding-left','padding-right','box-sizing','overflow-y','overscroll-behavior','background-image','background-color','border-radius'].flatMap(ownedLonghands))ownedCaptionStyles.set(name,{value:host.style.getPropertyValue(name),priority:host.style.getPropertyPriority(name)});
  if(embedded){ownedCaptionParent=band;ownedCaptionParentHadStyle=band.hasAttribute('style');for(const name of['background-image','background-color'])ownedCaptionParentStyles.set(name,{value:band.style.getPropertyValue(name),priority:band.style.getPropertyPriority(name)});}}
 const values={'position':'fixed','left':plan.left.toFixed(3)+'px','right':'auto','top':plan.top.toFixed(3)+'px','width':plan.width.toFixed(3)+'px','max-width':'none','height':'auto','min-height':'0px','max-height':plan.maxHeight.toFixed(3)+'px','margin-top':'0px','margin-bottom':'0px','margin-left':'0px','margin-right':'0px','padding-left':'0px','padding-right':'0px','box-sizing':'border-box','overflow-y':'auto','overscroll-behavior':'contain','background-image':'none','background-color':'rgba(8, 13, 18, 0.78)','border-radius':'4px'};
 for(const[name,value]of Object.entries(values))if(host.style.getPropertyValue(name)!==value)host.style.setProperty(name,value);
 if(ownedCaptionParent){ownedCaptionParent.style.setProperty('background-image','none');ownedCaptionParent.style.setProperty('background-color','transparent');}
 host.scrollTop=savedScroll;ownedCaptionCue=current;ownedCaptionGeometryKey=key;host.dataset.bookCaptionViewport='measured-upper-clear-lane';host.dataset.bookCaptionLane=JSON.stringify({...plan,reason:'actual-subject-and-teaching-clearance; original font and complete scroll text'});
}
document.fonts.ready.then(()=>{captionFontRevision++;queueDocumentControlSpace();});document.fonts.addEventListener('loadingdone',()=>{captionFontRevision++;queueDocumentControlSpace();});
window.addEventListener('pagehide',restoreOwnedCaptionViewport);

// Decoded reviewed labels retain the exact native central cqw frame. Restore
// the native DOM/styles whenever that derived presentation is unavailable.
let ownedTeachingFrame=null,ownedTeachingParent=null,ownedTeachingNext=null;
const ownedTeachingShifts=new Map();
function restoreOwnedTeachingFrame(){
 if(!ownedTeachingFrame)return;
 const labels=$('#art-overlays');if(ownedTeachingParent?.isConnected)ownedTeachingParent.insertBefore(labels,ownedTeachingNext?.parentNode===ownedTeachingParent?ownedTeachingNext:null);
 for(const[label,saved]of ownedTeachingShifts){if(!label.isConnected)continue;for(const[name,value]of saved.values){if(value.value)label.style.setProperty(name,value.value,value.priority);else label.style.removeProperty(name);}if(saved.shift===undefined)delete label.dataset.readerLabelShift;else label.dataset.readerLabelShift=saved.shift;if(!saved.hadStyle&&!label.style.length)label.removeAttribute('style');}
 ownedTeachingShifts.clear();ownedTeachingFrame.remove();ownedTeachingFrame=null;ownedTeachingParent=null;ownedTeachingNext=null;
}
function syncOwnedTeachingFrame(){
 let pure=false;try{pure=(parent===window?document:parent.document).body.dataset.pure==='true';}catch{}
 const active=!pure&&!wideLifecycleHidden&&!document.hidden&&innerWidth>innerHeight&&!wideArt.hidden&&scenePanel.classList.contains('has-wide-art')&&$('#art-overlays').children.length;
 if(!active){restoreOwnedTeachingFrame();return;}
 const labels=$('#art-overlays'),frame=$('#art-frame').getBoundingClientRect(),scene=scenePanel.getBoundingClientRect();if(frame.width<1||frame.height<1){restoreOwnedTeachingFrame();return;}
 if(!ownedTeachingFrame){ownedTeachingParent=labels.parentNode;ownedTeachingNext=labels.nextSibling;ownedTeachingFrame=document.createElement('div');ownedTeachingFrame.id='book-owned-teaching-frame';ownedTeachingFrame.dataset.coordinateFrame='unchanged-native-central-frame';scenePanel.append(ownedTeachingFrame);ownedTeachingFrame.append(labels);}
 ownedTeachingFrame.classList.toggle('small-art',$('#art-frame').classList.contains('small-art'));
 for(const label of labels.children){if(ownedTeachingShifts.has(label))continue;const saved={hadStyle:label.hasAttribute('style'),shift:label.dataset.readerLabelShift,values:new Map()};for(const name of['translate','--reader-label-shift-x','--reader-label-shift-y']){saved.values.set(name,{value:label.style.getPropertyValue(name),priority:label.style.getPropertyPriority(name)});label.style.removeProperty(name);}delete label.dataset.readerLabelShift;ownedTeachingShifts.set(label,saved);}
 for(const[name,value]of Object.entries({left:'0px',top:'0px',transform:'translate('+(frame.left-scene.left).toFixed(8)+'px,'+(frame.top-scene.top).toFixed(8)+'px)',width:frame.width.toFixed(8)+'px',height:frame.height.toFixed(8)+'px'}))if(ownedTeachingFrame.style.getPropertyValue(name)!==value)ownedTeachingFrame.style.setProperty(name,value);
}
window.addEventListener('pagehide',restoreOwnedTeachingFrame);
document.addEventListener('visibilitychange',()=>{if(document.hidden)restoreOwnedTeachingFrame();else queueDocumentControlSpace();});

// Each arrow stays on its original side. Search only the actual obstruction,
// within 64px of the original center, using a live shared-Y subtraction.
(()=>{
 const owned=new Map(),observers=[];let queued=false,suspended=false;
 function remember(e,names){let saved=owned.get(e);if(!saved){saved={hadStyle:e.hasAttribute('style'),values:new Map()};owned.set(e,saved);}for(const name of names.flatMap(ownedLonghands))if(!saved.values.has(name))saved.values.set(name,{value:e.style.getPropertyValue(name),priority:e.style.getPropertyPriority(name)});}
 function restore(){for(const[e,saved]of owned){for(const[name,value]of saved.values){if(value.value)e.style.setProperty(name,value.value,value.priority);else e.style.removeProperty(name);}if(!saved.hadStyle&&!e.style.length)e.removeAttribute('style');if(saved.nativeMarkers){for(const[name,m]of saved.nativeMarkers){if(m.present)e.setAttribute(name,m.value);else e.removeAttribute(name);}}else if(saved.topMarker){if(saved.topMarker.present)e.setAttribute('data-book-top-control',saved.topMarker.value);else delete e.dataset.bookTopControl;}else delete e.dataset.bookResponsiveControl;}owned.clear();}
 const visible=(e,view=window)=>e&&!e.hidden&&e.getClientRects().length&&view.getComputedStyle(e).visibility!=='hidden';
 const intersects=(a,b,gap=1)=>a.left<b.right+gap&&a.right>b.left-gap&&a.top<b.bottom+gap&&a.bottom>b.top-gap;
 const inside=(poly,x,y)=>{let hit=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])hit=!hit;}return hit;};
 function contact(box,obstacle){if(!intersects(box,obstacle))return false;if(!obstacle.polygon)return true;const b={left:box.left-1,right:box.right+1,top:box.top-1,bottom:box.bottom+1},poly=obstacle.polygon;if(poly.some(([x,y])=>x>=b.left&&x<=b.right&&y>=b.top&&y<=b.bottom))return true;const corners=[[b.left,b.top],[b.right,b.top],[b.right,b.bottom],[b.left,b.bottom]];if(corners.some(([x,y])=>inside(poly,x,y)))return true;const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);for(let i=0;i<poly.length;i++)for(let j=0;j<4;j++){const a=poly[i],c=poly[(i+1)%poly.length],d=corners[j],e=corners[(j+1)%4];if(cross(a,c,d)*cross(a,c,e)<0&&cross(d,e,a)*cross(d,e,c)<0)return true;}return false;}

function rememberNative(e,names,marker){
 remember(e,names);const saved=owned.get(e);
 if(!saved.nativeMarkers)saved.nativeMarkers=new Map();
 for(const name of[marker,'data-book-responsive-control'])if(!saved.nativeMarkers.has(name))saved.nativeMarkers.set(name,{present:e.hasAttribute(name),value:e.getAttribute(name)});
 return saved;
}
function nativeFontText(e,view){
 const shown=e=>{if(!e)return false;for(let n=e;n;n=n.parentElement){const s=view.getComputedStyle(n);if(n.hidden||s.display==='none'||s.visibility==='hidden'||Number(s.opacity)===0||s.clipPath==='inset(50%)'&&n.getBoundingClientRect().width<=1&&n.getBoundingClientRect().height<=1)return false;}return e.getClientRects().length>0;};
 const keys=['font-family','font-size','font-weight','font-style','line-height','letter-spacing'],runs=[],walker=e.ownerDocument.createTreeWalker(e,NodeFilter.SHOW_TEXT);while(walker.nextNode()){const node=walker.currentNode;if(!node.data.trim()||!shown(node.parentElement))continue;const s=view.getComputedStyle(node.parentElement);runs.push({text:node.data,font:Object.fromEntries(keys.map(k=>[k,s.getPropertyValue(k)]))});}return runs;
}
function nativeTextOnly(e,role,{leftAlign=false,down=0,up=0,dx=0}={}){
 if(!visible(e))return;const r=e.getBoundingClientRect(),s=getComputedStyle(e),runs=nativeFontText(e,window),padding=Object.fromEntries(['top','right','bottom','left'].map(k=>[k,parseFloat(s.getPropertyValue('padding-'+k))||0]));
 const paint={'background-color':'transparent','background-image':'none','border-top-color':'transparent','border-right-color':'transparent','border-bottom-color':'transparent','border-left-color':'transparent','box-shadow':'none','filter':'none','backdrop-filter':'none','-webkit-backdrop-filter':'none','text-shadow':'-1px 0px 0px rgba(0, 0, 0, 0.98), 1px 0px 0px rgba(0, 0, 0, 0.98), 0px -1px 0px rgba(0, 0, 0, 0.98), 0px 1px 0px rgba(0, 0, 0, 0.98)'};
 // Keep all four 1px border widths and the original padding totals. No width,
 // height, font, line-height, markup, source text or touch property is changed.
 if(leftAlign){paint['padding-left']='0px';paint['padding-right']=(padding.left+padding.right)+'px';paint['text-align']='left';}
 if(down){paint['padding-top']=(padding.top+down)+'px';paint['padding-bottom']=(padding.bottom-down)+'px';paint['padding-left']='0px';paint['padding-right']=(padding.left+padding.right)+'px';}
 if(up||dx){const old=s.translate==='none'?[0,0]:s.translate.split(/\s+/).map(parseFloat);paint.translate=((Number.isFinite(old[0])?old[0]:0)+dx)+'px '+((Number.isFinite(old[1])?old[1]:0)-up)+'px';}
 rememberNative(e,[...Object.keys(paint),'padding-top','padding-right','padding-bottom','padding-left'],'data-book-native-paint');
 for(const[k,v]of Object.entries(paint))e.style.setProperty(k,v,'important');
 e.dataset.bookNativePaint=JSON.stringify({schema:1,mode:'native-text-only',role,scene:pages[current].scene,lang:activeLang,outlineCSS:1,nativeRect:[r.left,r.top,r.right,r.bottom],nativeRuns:runs,nativePadding:padding,paddingTotals:[padding.top+padding.bottom,padding.left+padding.right],leftAlign,contentShiftY:down,controlShiftX:dx,controlShiftY:-up,reason:'native-only-actual-art-and-letter-clearance'});
}
function applyNativeOnlyPaint(doc,view,plate){
 // Caller is the existing owner after decoded wide geometry, in landscape.
 if(parent!==window||doc!==document||view!==window||document.hidden||wideLifecycleHidden||wideArt.hidden||!wideArt.complete||!wideArt.naturalWidth||plate.width<=1||plate.height<=1)return;
 for(const[id,marker]of[['verse','data-book-native-source-inset'],['narration','data-book-native-caption-inset']]){
  const content=doc.getElementById(id);
  if(content){const style=getComputedStyle(content),start=parseFloat(style.paddingInlineStart)||0,end=parseFloat(style.paddingInlineEnd)||0;rememberNative(content,['padding-inline-start','padding-inline-end'],marker);content.style.setProperty('padding-inline-start',(start+2)+'px','important');content.style.setProperty('padding-inline-end',(end+2)+'px','important');content.setAttribute(marker,'2');}
 }
 if(innerHeight>500)return;
 const scene=pages[current].scene;
 if(scene==='S02'){
  nativeTextOnly(doc.querySelector('.reading-links a:first-child'),'source');
  nativeTextOnly(doc.querySelector('.reading-links a:last-child'),'map');
  nativeTextOnly(doc.querySelector('#toggle-subtitles'),'subtitles');
 }
 if(['S03','S07'].includes(scene)&&activeLang==='en')nativeTextOnly(doc.querySelector('.reading-links a:first-child'),'source');
 if(scene==='S06')nativeTextOnly(doc.querySelector('.reading-links a:first-child'),'source',{down:activeLang==='en'?4:0});
 if(scene==='S10'&&['zh-Hant','zh-Hans','ja'].includes(activeLang))nativeTextOnly(doc.querySelector('.reading-links a:first-child'),'source',{leftAlign:true});
 if(scene==='S10'&&activeLang==='en')nativeTextOnly(doc.querySelector('#toggle-subtitles'),'subtitles',{dx:4});
 if(['S08','S09'].includes(scene))nativeTextOnly(doc.querySelector('#toggle-subtitles'),'subtitles');
 if(scene==='S09')nativeTextOnly(doc.querySelector('.position'),'toc',{up:activeLang==='en'?4:0});
 // The actual ordinary-phone quote ink remains in the observed open sky.
 if(scene==='S04'&&['en','ja'].includes(activeLang)){
  const label=[...artSceneLabels.children].find(e=>e.dataset.artLabel==='S04-bird-quote');if(visible(label)){
   const s=getComputedStyle(label),old=s.translate==='none'?[0,0]:s.translate.split(/\s+/).map(parseFloat),dx=Number.isFinite(old[0])?old[0]:0,dy=(Number.isFinite(old[1])?old[1]:0)+15;
   rememberNative(label,['translate'],'data-book-native-label-y');label.style.setProperty('translate',dx+'px '+dy+'px');label.dataset.bookNativeLabelY='15';
  }
 }
}

function nativeArrowPaintParts(e,doc,view,touch){
 const parts=[],walker=doc.createTreeWalker(e,NodeFilter.SHOW_TEXT),canvas=doc.createElement('canvas').getContext('2d'),center=[(touch.left+touch.right)/2,(touch.top+touch.bottom)/2];
 while(walker.nextNode()){
  const node=walker.currentNode;if(!node.data.trim()||!visible(node.parentElement,view))continue;
  const s=view.getComputedStyle(node.parentElement);canvas.font=s.fontStyle+' '+s.fontWeight+' '+s.fontSize+' '+s.fontFamily;
  for(const g of new Intl.Segmenter(document.documentElement.lang,{granularity:'grapheme'}).segment(node.data)){
   if(!g.segment.trim())continue;const range=doc.createRange();range.setStart(node,g.index);range.setEnd(node,g.index+g.segment.length);
   for(const box of range.getClientRects()){
    if(!box.width||!box.height)continue;let ink={left:box.left,right:box.right,top:box.top,bottom:box.bottom};
    const m=canvas.measureText(g.segment),height=m.fontBoundingBoxAscent+m.fontBoundingBoxDescent;
    if(m.width>0&&height>0&&[m.actualBoundingBoxLeft,m.actualBoundingBoxRight,m.actualBoundingBoxAscent,m.actualBoundingBoxDescent].every(Number.isFinite)){
     const sx=box.width/m.width,sy=box.height/height,baseline=box.top+m.fontBoundingBoxAscent*sy;
     ink={left:box.left-m.actualBoundingBoxLeft*sx,right:box.left+m.actualBoundingBoxRight*sx,top:baseline-m.actualBoundingBoxAscent*sy,bottom:baseline+m.actualBoundingBoxDescent*sy};
    }
    parts.push({left:ink.left-center[0]-1,right:ink.right-center[0]+1,top:ink.top-center[1]-1,bottom:ink.bottom-center[1]+1});
   }
  }
 }
 return parts.length?{left:Math.min(...parts.map(p=>p.left)),right:Math.max(...parts.map(p=>p.right)),top:Math.min(...parts.map(p=>p.top)),bottom:Math.max(...parts.map(p=>p.bottom)),parts}:null;
}

 function apply(){
  if(suspended)return;
  restore();syncOwnedTeachingFrame();let doc=document,view=window,embedded=false;try{if(parent!==window){if(parent.location.origin!==location.origin||new URL(parent.location.href).searchParams.get('book')!=='four-jhanas')return;doc=parent.document;view=parent;embedded=true;}}catch{return;}
  if(doc.body.dataset.pure==='true'||!embedded&&(document.hidden||wideLifecycleHidden))return;
  const offset=embedded?window.frameElement.getBoundingClientRect():{left:0,top:0},image=!wideArt.hidden&&scenePanel.classList.contains('has-wide-art')?wideArt:$('#art');
  if(!pages[current]?.image||!image.complete||!image.naturalWidth)return;
  const plate=image.getBoundingClientRect();
  if(innerHeight>innerWidth){
   if(!embedded||image!==wideArt)return;
   const top=offset.top+plate.bottom+8,probe=doc.createElement('span');probe.setAttribute('aria-hidden','true');probe.style.cssText='position:fixed;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)';let safe;
   try{doc.body.append(probe);const p=view.getComputedStyle(probe);safe={top:parseFloat(p.paddingTop)||0,right:parseFloat(p.paddingRight)||0,bottom:parseFloat(p.paddingBottom)||0,left:parseFloat(p.paddingLeft)||0};}finally{probe.remove();}
   for(const side of['prev','next']){const e=doc.getElementById('ag-'+side);if(!visible(e,view)||e.classList.contains('is-finish'))continue;const r=e.getBoundingClientRect();if(top<safe.top||top+r.height>view.innerHeight-safe.bottom||r.left<safe.left||r.right>view.innerWidth-safe.right)continue;const dy=top-r.top;remember(e,['translate']);e.style.setProperty('translate','0px '+dy.toFixed(3)+'px');e.dataset.bookResponsiveControl=JSON.stringify({scene:pages[current].scene,profile:'portrait-native-flow',dx:0,dy,imageBottom:top-8,actualSafe:safe,reason:'portrait-below-complete-artwork'});}
   return;
  }
  if(image!==wideArt)return;
  const polygons=i18n.getArtworkGuardPolygons(pages[current].scene,innerHeight<=380?innerHeight:0),guards=Object.entries(i18n.getArtworkGuards(pages[current].scene,innerHeight<=380?innerHeight:0)||{}).map(([id,b])=>({id,polygon:polygons[id]?.map(([x,y])=>[offset.left+plate.left+x/100*plate.width,offset.top+plate.top+y/100*plate.height]),left:offset.left+plate.left+b[0]/100*plate.width,top:offset.top+plate.top+b[1]/100*plate.height,right:offset.left+plate.left+(b[0]+b[2])/100*plate.width,bottom:offset.top+plate.top+(b[1]+b[3])/100*plate.height}));
  if(!embedded)applyNativeOnlyPaint(doc,view,plate);
  // The embedding reader may independently translate teaching text. Test the
  // authored glyph positions, so a successful own move cannot erase its own
  // trigger on the next frame. The shared reader then places its text around
  // these stable controls; liveY cancels every shared rail reset immediately.
  const glyphs=[];for(const label of[...artSceneLabels.children,...$('#art-overlays').children]){if(!visible(label))continue;const translated=getComputedStyle(label).translate.split(/\s+/).map(parseFloat),shiftX=Number.isFinite(translated[0])?translated[0]-(Number(label.dataset.bookHeaderShiftX)||0):0,shiftY=Number.isFinite(translated[1])?translated[1]-(!embedded?(Number(label.dataset.bookNativeLabelY)||0):0):0;const walker=document.createTreeWalker(label,NodeFilter.SHOW_TEXT);while(walker.nextNode()){if(!walker.currentNode.data.trim())continue;const range=document.createRange();range.selectNodeContents(walker.currentNode);for(const r of range.getClientRects())if(r.width&&r.height)glyphs.push({left:r.left+offset.left-shiftX,right:r.right+offset.left-shiftX,top:r.top+offset.top-shiftY,bottom:r.bottom+offset.top-shiftY});}}
  // These two thought illustrations reach the native Back button's lower
  // painted edge. Keep its original font and hit area; first try a small safe
  // upward move before considering a transparent, same-font painted fallback.
  if(embedded){
   const topIds=['S07','S09'].includes(pages[current].scene)?['ag-reader-back']:[];if(innerHeight<=380){if(['S06','S08'].includes(pages[current].scene))topIds.push('ag-reader-back');if(pages[current].scene==='S06')topIds.push('ag-reader-toc-btn');}
   for(const topId of topIds){const back=doc.getElementById(topId),rightSide=topId==='ag-reader-toc-btn';
   if(visible(back,view)){
    const r=back.getBoundingClientRect(),obstacles=[...guards,...glyphs];
    if(obstacles.some(b=>contact(r,b))){
     const probe=doc.createElement('span');probe.style.cssText='position:fixed;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)';probe.setAttribute('aria-hidden','true');let safe;
     try{doc.body.append(probe);const p=view.getComputedStyle(probe);safe={top:parseFloat(p.paddingTop)||0,right:parseFloat(p.paddingRight)||0,bottom:parseFloat(p.paddingBottom)||0,left:parseFloat(p.paddingLeft)||0};}finally{probe.remove();}
     let choice=null;
     for(let dy=-1;dy>=-10;dy--){const box={left:r.left,right:r.right,top:r.top+dy,bottom:r.bottom+dy};if(box.top<safe.top)break;if(!obstacles.some(b=>contact(box,b))){choice={dx:0,dy,mode:'native-filled-up'};break;}}
     remember(back,[]);const saved=owned.get(back);saved.topMarker={present:back.hasAttribute('data-book-top-control'),value:back.getAttribute('data-book-top-control')};
     if(!choice){
      const paint={'background-color':'transparent','background-image':'none','border-top-color':'transparent','border-right-color':'transparent','border-bottom-color':'transparent','border-left-color':'transparent','box-shadow':'none','filter':'none','backdrop-filter':'none','-webkit-backdrop-filter':'none','text-shadow':'-1px 0px 0px rgba(0, 0, 0, 0.98), 1px 0px 0px rgba(0, 0, 0, 0.98), 0px -1px 0px rgba(0, 0, 0, 0.98), 0px 1px 0px rgba(0, 0, 0, 0.98)'};
      remember(back,Object.keys(paint));for(const[name,value]of Object.entries(paint))back.style.setProperty(name,value,'important');
      const parts=[],walker=doc.createTreeWalker(back,NodeFilter.SHOW_TEXT),canvas=doc.createElement('canvas').getContext('2d');
      while(walker.nextNode()){const node=walker.currentNode,style=view.getComputedStyle(node.parentElement);if(!visible(node.parentElement,view))continue;canvas.font=style.fontStyle+' '+style.fontWeight+' '+style.fontSize+' '+style.fontFamily;for(let at=0;at<node.data.length;){const char=String.fromCodePoint(node.data.codePointAt(at)),range=doc.createRange();range.setStart(node,at);range.setEnd(node,at+char.length);at+=char.length;if(!char.trim())continue;for(const box of range.getClientRects()){if(!box.width||!box.height)continue;let ink={left:box.left,right:box.right,top:box.top,bottom:box.bottom};const m=canvas.measureText(char),height=m.fontBoundingBoxAscent+m.fontBoundingBoxDescent;if(m.width>0&&height>0&&[m.actualBoundingBoxLeft,m.actualBoundingBoxRight,m.actualBoundingBoxAscent,m.actualBoundingBoxDescent].every(Number.isFinite)){const sx=box.width/m.width,sy=box.height/height,baseline=box.top+m.fontBoundingBoxAscent*sy;ink={left:box.left-m.actualBoundingBoxLeft*sx,right:box.left+m.actualBoundingBoxRight*sx,top:baseline-m.actualBoundingBoxAscent*sy,bottom:baseline+m.actualBoundingBoxDescent*sy};}parts.push({left:ink.left-1,right:ink.right+1,top:ink.top-1,bottom:ink.bottom+1});}}}
      const candidates=[];if(parts.length)for(let dy=-64;dy<=64;dy+=2)for(let dx=-64;dx<=64;dx+=2){const cost=Math.hypot(dx,dy);if(cost>64||r.left+dx<safe.left||r.right+dx>view.innerWidth-safe.right||r.top+dy<safe.top||r.bottom+dy>view.innerHeight-safe.bottom||(rightSide?(r.left+r.right)/2+dx<view.innerWidth/2:(r.left+r.right)/2+dx>view.innerWidth/2))continue;if(parts.some(part=>obstacles.some(b=>contact({left:part.left+dx,right:part.right+dx,top:part.top+dy,bottom:part.bottom+dy},b))))continue;candidates.push({dx,dy,cost,mode:'transparent-same-hit-area'});}
      candidates.sort((a,b)=>a.cost-b.cost||Math.abs(a.dx)-Math.abs(b.dx)||a.dy-b.dy);choice=candidates[0]||null;
      if(!choice){restoreProperties(back,saved.values);saved.values.clear();if(!saved.hadStyle&&!back.style.length)back.removeAttribute('style');}
     }
     if(choice){remember(back,['translate']);back.style.setProperty('translate',choice.dx+'px '+choice.dy+'px');}
     back.dataset.bookTopControl=JSON.stringify({scene:pages[current].scene,profile:'landscape',mode:choice?.mode||'unresolved',unresolved:!choice,nativeRect:[r.left,r.top,r.right,r.bottom],totalDx:choice?.dx||0,totalDy:choice?.dy||0,actualSafe:safe,reason:'actual-thought-art-clearance'});
    }
   }
   }
  }
  for(const side of['prev','next']){
   const e=doc.getElementById(embedded?'ag-'+side:side==='prev'?'previous':'next');if(!visible(e,view)||e.classList.contains('is-finish')||e.classList.contains('reader-restart'))continue;
   const r=e.getBoundingClientRect(),cs=view.getComputedStyle(e),shared='--ag-'+side+'-shift-y',sharedY=parseFloat(e.style.getPropertyValue(shared))||0;
   const rail=embedded?{left:0,right:view.innerWidth}:$('.controls').getBoundingClientRect();
   const nativeX=side==='prev'?rail.left+parseFloat(cs.left)+r.width/2:rail.right-parseFloat(cs.right)-r.width/2,nativeY=view.innerHeight/2;
   const native={left:nativeX-r.width/2,right:nativeX+r.width/2,top:nativeY-r.height/2,bottom:nativeY+r.height/2};
   let actualSafeLeft=0,actualSafeRight=0;
   const probe=doc.createElement('span');probe.setAttribute('aria-hidden','true');probe.style.cssText='position:fixed;visibility:hidden;pointer-events:none;padding-left:env(safe-area-inset-left,0px);padding-right:env(safe-area-inset-right,0px)';
   try{doc.body.append(probe);const inset=view.getComputedStyle(probe);actualSafeLeft=parseFloat(inset.paddingLeft)||0;actualSafeRight=parseFloat(inset.paddingRight)||0;}finally{probe.remove();}

   const obstacles=[...guards,...glyphs];if(!obstacles.some(b=>contact(native,b)))continue;
   let chosen=null;
   const search=(mode,width,height,paint)=>{
    const candidates=[];for(let dy=-64;dy<=64;dy+=2)for(let dx=-64;dx<=64;dx+=2){if(Math.hypot(dx,dy)>64)continue;
     const centerX=nativeX+dx,centerY=nativeY+dy,hit={left:centerX-width/2,right:centerX+width/2,top:centerY-height/2,bottom:centerY+height/2};
     if(hit.left<actualSafeLeft||hit.right>view.innerWidth-actualSafeRight||hit.top<0||hit.bottom>view.innerHeight||(side==='prev'?centerX>view.innerWidth/2:centerX<view.innerWidth/2))continue;
     const box=paint?{left:centerX+paint.left,right:centerX+paint.right,top:centerY+paint.top,bottom:centerY+paint.bottom}:hit;
     const parts=paint?.parts?.map(p=>({left:centerX+p.left,right:centerX+p.right,top:centerY+p.top,bottom:centerY+p.bottom}));
     if(parts?parts.some(part=>obstacles.some(obstacle=>contact(part,obstacle))):obstacles.some(obstacle=>contact(box,obstacle)))continue;candidates.push({dx,dy,box,mode,cost:Math.hypot(dx,dy),paint});}
    candidates.sort((a,b)=>a.cost-b.cost||Math.abs(a.dx)-Math.abs(b.dx)||a.dy-b.dy);return candidates[0]||null;
   };
   chosen=search('native',r.width,r.height,null);
   if(!chosen){
    // Only after the complete original painted button has no legal placement,
    // retain a44px native hit target with its exact original chevron font.
    const values={'width':'44px','min-width':'44px','max-width':'44px','height':'44px','min-height':'44px','max-height':'44px','padding':'0px','box-sizing':'border-box','font-size':cs.fontSize,'line-height':cs.lineHeight,'font-weight':cs.fontWeight,'font-family':cs.fontFamily,'border':'0px none transparent','background':'transparent','box-shadow':'none','text-shadow':'none','filter':'none','backdrop-filter':'none','-webkit-backdrop-filter':'none'};
    if(!embedded){delete values['line-height'];values['text-align']=side==='prev'?'left':'right';values['align-items']=side==='prev'?'flex-start':'flex-end';values['text-shadow']='-1px 0px 0px rgba(0, 0, 0, 0.98), 1px 0px 0px rgba(0, 0, 0, 0.98), 0px -1px 0px rgba(0, 0, 0, 0.98), 0px 1px 0px rgba(0, 0, 0, 0.98)';}
    remember(e,Object.keys(values));for(const[name,value]of Object.entries(values))e.style.setProperty(name,value,'important');
    const touch=e.getBoundingClientRect(),char=embedded?(side==='prev'?'‹':'›'):null,walker=doc.createTreeWalker(e,NodeFilter.SHOW_TEXT);let painted=null;
    while(walker.nextNode()){const node=walker.currentNode,at=char?node.data.indexOf(char):0;if(at<0||!node.data.trim()||!node.parentElement.getClientRects().length||view.getComputedStyle(node.parentElement).visibility==='hidden')continue;const range=doc.createRange();if(char){range.setStart(node,at);range.setEnd(node,at+1);}else range.selectNodeContents(node);for(const box of range.getClientRects())if(box.width&&box.height){let ink={left:box.left,right:box.right,top:box.top,bottom:box.bottom};if(char){const glyphStyle=view.getComputedStyle(node.parentElement),canvas=doc.createElement('canvas').getContext('2d');canvas.font=glyphStyle.fontStyle+' '+glyphStyle.fontWeight+' '+glyphStyle.fontSize+' '+glyphStyle.fontFamily;const m=canvas.measureText(char),height=m.fontBoundingBoxAscent+m.fontBoundingBoxDescent;if(m.width>0&&height>0&&[m.actualBoundingBoxLeft,m.actualBoundingBoxRight,m.actualBoundingBoxAscent,m.actualBoundingBoxDescent].every(Number.isFinite)){const sx=box.width/m.width,sy=box.height/height,baseline=box.top+m.fontBoundingBoxAscent*sy;ink={left:box.left-m.actualBoundingBoxLeft*sx,right:box.left+m.actualBoundingBoxRight*sx,top:baseline-m.actualBoundingBoxAscent*sy,bottom:baseline+m.actualBoundingBoxDescent*sy};}}
    const part={left:ink.left-(touch.left+touch.right)/2,right:ink.right-(touch.left+touch.right)/2,top:ink.top-(touch.top+touch.bottom)/2,bottom:ink.bottom-(touch.top+touch.bottom)/2};painted=painted?{left:Math.min(painted.left,part.left),right:Math.max(painted.right,part.right),top:Math.min(painted.top,part.top),bottom:Math.max(painted.bottom,part.bottom)}:part;}if(char&&painted)break;}
    if(!embedded)painted=nativeArrowPaintParts(e,doc,view,touch);
    if(painted)chosen=search('transparent-44',44,44,painted);
    if(!chosen){const saved=owned.get(e);restoreProperties(e,saved.values);if(!saved.hadStyle&&!e.style.length)e.removeAttribute('style');owned.delete(e);}
   }
   if(!chosen){remember(e,[]);e.dataset.bookResponsiveControl=JSON.stringify({scene:pages[current].scene,profile:'landscape',unresolved:true});continue;}
   remember(e,['translate']);
   const sized=e.getBoundingClientRect(),ownX=chosen.dx-((sized.left+sized.right)/2-nativeX),baseY=(sized.top+sized.bottom)/2-nativeY-sharedY;
   const liveY=embedded?'calc('+(chosen.dy-baseY).toFixed(3)+'px - var('+shared+', 0px))':'calc('+chosen.dy.toFixed(3)+'px + 50dvh - var(--reader-'+(side==='prev'?'previous':'next')+'-top, 50dvh))';
   e.style.setProperty('translate',ownX.toFixed(3)+'px '+liveY);
   e.dataset.bookResponsiveControl=JSON.stringify({scene:pages[current].scene,profile:'landscape',mode:chosen.mode,nativeRailCenter:[nativeX,nativeY],nativeSize:[r.width,r.height],nativeFontSize:cs.fontSize,actualSafeLeft,actualSafeRight,totalDx:chosen.dx,totalDy:chosen.dy,liveY,paintBounds:chosen.paint||null,...(!embedded&&chosen.mode==='transparent-44'?{nativeOutlineCSS:1}:{}),paintMeasurement:chosen.paint?'fresh same-font Canvas glyph ink registered to actual native Range; font unchanged':'complete original painted button',reason:'actual-actor-and-glyph-clearance'});
  }
 }
 function schedule(){if(queued||suspended)return;queued=true;requestAnimationFrame(()=>{queued=false;apply();});}
 function cleanup(){suspended=true;for(const observer of observers)observer.disconnect();observers.length=0;restore();restoreOwnedCaptionViewport();}
 function reconnect(){cleanup();suspended=false;const page=new MutationObserver(()=>{schedule();queueDocumentControlSpace();});page.observe($('.page'),{attributes:true,attributeFilter:['data-scene','class']});observers.push(page);const image=new MutationObserver(schedule);image.observe(wideArt,{attributes:true,attributeFilter:['src','hidden']});observers.push(image);try{if(parent!==window){const mode=new MutationObserver(()=>{applyTeachingArtLayout(scenePanel.classList.contains('has-wide-art')&&!wideArt.hidden);applyPhysicalLabelVariants();schedule();queueDocumentControlSpace();});mode.observe(parent.document.body,{attributes:true,attributeFilter:['data-pure']});observers.push(mode);for(const id of['ag-prev','ag-next']){const e=parent.document.getElementById(id);if(!e)continue;const size=new ResizeObserver(schedule);size.observe(e);observers.push(size);const shared='--ag-'+(id==='ag-prev'?'prev':'next')+'-shift-y';let last=e.style.getPropertyValue(shared);const state=new MutationObserver(records=>{const value=e.style.getPropertyValue(shared),changed=value!==last;last=value;if(changed||records.some(record=>record.attributeName!=='style'))schedule();});state.observe(e,{attributes:true,attributeFilter:['style','class','hidden','disabled']});observers.push(state);}}}catch{}schedule();queueDocumentControlSpace();}
 window.SutraZenBookResponsiveControls=Object.freeze({schedule,cleanup,reconnect,restore});
 for(const image of[wideArt,$('#art')]){image.addEventListener('load',schedule);image.addEventListener('error',schedule);}
 document.addEventListener('visibilitychange',()=>{if(parent===window){if(document.hidden)restore();else schedule();}});
 window.addEventListener('resize',schedule);window.visualViewport?.addEventListener('resize',schedule);document.fonts.ready.then(schedule);document.fonts.addEventListener('loadingdone',schedule);window.addEventListener('pagehide',cleanup);window.addEventListener('pageshow',reconnect);reconnect();
})();

// Keep the existing source preview in measured empty footer space. All
// original Auto/source-action/Pure controls retain their positions and fonts.
const ownedSourceStyles=new Map(),ownedSourceCueStyles=new Map();let ownedUnresolvedSourceHost=null,ownedSourceHost=null,ownedSourceHadStyle=false,ownedSourceCue=-1,ownedSourceScroll=0,ownedSourceTabindex=null,ownedSourceParent=null,ownedSourceParentStyle=null,ownedSourceModal=null,ownedSourceModalTab=null,ownedSourceCueHost=null,ownedSourceCueHadStyle=false,ownedSourceCueMarker=null;
function ownedSourceKeydown(event){if(event.currentTarget===ownedSourceHost&&['PageUp','PageDown'].includes(event.key))event.stopPropagation();}
function restoreOwnedScriptureViewport(){
 if(ownedSourceCueHost){restoreProperties(ownedSourceCueHost,ownedSourceCueStyles);if(ownedSourceCueMarker?.present)ownedSourceCueHost.setAttribute('data-book-cue-paint',ownedSourceCueMarker.value);else delete ownedSourceCueHost.dataset.bookCuePaint;if(!ownedSourceCueHadStyle&&!ownedSourceCueHost.style.length)ownedSourceCueHost.removeAttribute('style');ownedSourceCueHost=null;ownedSourceCueMarker=null;ownedSourceCueStyles.clear();}
 if(ownedUnresolvedSourceHost){delete ownedUnresolvedSourceHost.dataset.bookSourceLane;ownedUnresolvedSourceHost=null;}
 if(!ownedSourceHost)return;
 for(const[name,saved]of ownedSourceStyles){if(saved.value)ownedSourceHost.style.setProperty(name,saved.value,saved.priority);else ownedSourceHost.style.removeProperty(name);}
 ownedSourceHost.scrollTop=ownedSourceCue===current?ownedSourceScroll:0;ownedSourceHost.removeEventListener('keydown',ownedSourceKeydown);
 if(ownedSourceTabindex?.present)ownedSourceHost.setAttribute('tabindex',ownedSourceTabindex.value);else ownedSourceHost.removeAttribute('tabindex');
 delete ownedSourceHost.dataset.bookSourceViewport;delete ownedSourceHost.dataset.bookSourceLane;
 if(!ownedSourceHadStyle&&!ownedSourceHost.style.length)ownedSourceHost.removeAttribute('style');
 if(ownedSourceParent&&ownedSourceParentStyle){restoreProperties(ownedSourceParent,ownedSourceParentStyle.properties);if(!ownedSourceParentStyle.hadStyle&&!ownedSourceParent.style.length)ownedSourceParent.removeAttribute('style');}
 if(ownedSourceModal){if(ownedSourceModalTab.present)ownedSourceModal.setAttribute('tabindex',ownedSourceModalTab.value);else ownedSourceModal.removeAttribute('tabindex');}ownedSourceModal=null;ownedSourceModalTab=null;
 ownedSourceStyles.clear();ownedSourceHost=null;ownedSourceCue=-1;ownedSourceTabindex=null;ownedSourceParent=null;ownedSourceParentStyle=null;
}
function sourceBandSpan(poly,top,bottom){
 let points=poly;for(const[edge,sign]of[[top,1],[bottom,-1]]){const input=points;points=[];if(!input.length)return null;const inside=p=>sign*(p[1]-edge)>=0;for(let i=0;i<input.length;i++){const a=input[i],b=input[(i+1)%input.length],ai=inside(a),bi=inside(b);if(ai)points.push(a);if(ai!==bi){const t=(edge-a[1])/(b[1]-a[1]);points.push([a[0]+t*(b[0]-a[0]),edge]);}}}
 if(!points.length)return null;const xs=points.map(p=>p[0]);return[Math.min(...xs),Math.max(...xs)];
}
function sourceClearLane(view,doc,host,line,embedded){
 const shown=e=>e&&!e.hidden&&e.getClientRects().length&&view.getComputedStyle(e).visibility!=='hidden';
 const controls=(embedded?['#ag-auto-toggle','.ag-scripture-cue','#ag-pure-toggle']:['.reading-links','#open-verse','#toggle-subtitles']).map(s=>doc.querySelector(s)).filter(shown).map(e=>({id:e.id||e.className,rect:e.getBoundingClientRect()}));
 if(!controls.length)return null;
 const cue=embedded?doc.querySelector('.ag-scripture-cue'):null,reference=shown(cue)?cue.getBoundingClientRect():controls.reduce((a,b)=>a.rect.bottom>b.rect.bottom?a:b).rect;
 const offset=embedded?window.frameElement.getBoundingClientRect():{left:0,top:0},plate=wideArt.getBoundingClientRect(),polygons=Object.entries(i18n.getSourceClearancePolygons(pages[current].scene)).map(([id,poly])=>({id,poly:poly.map(([x,y])=>[offset.left+plate.left+x/100*plate.width,offset.top+plate.top+y/100*plate.height])}));
 const labelInk=[];for(const label of [...$('#art-overlays').children,...artSceneLabels.children]){if(!label.getClientRects().length||getComputedStyle(label).visibility==='hidden')continue;const walker=document.createTreeWalker(label,NodeFilter.SHOW_TEXT);while(walker.nextNode()){if(!walker.currentNode.data.trim())continue;const range=document.createRange();range.selectNodeContents(walker.currentNode);for(const box of range.getClientRects())if(box.width&&box.height)labelInk.push({left:offset.left+box.left,right:offset.left+box.right,top:offset.top+box.top,bottom:offset.top+box.bottom});}}
 const probe=doc.createElement('span');probe.style.cssText='position:fixed;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)';probe.setAttribute('aria-hidden','true');let safe={left:0,right:0,top:0,bottom:0};
 try{doc.body.append(probe);const inset=view.getComputedStyle(probe);safe={left:parseFloat(inset.paddingLeft)||0,right:parseFloat(inset.paddingRight)||0,top:parseFloat(inset.paddingTop)||0,bottom:parseFloat(inset.paddingBottom)||0};}finally{probe.remove();}
 const viewport=view.visualViewport,visible=viewport&&Math.abs(viewport.scale-1)<.01?{left:Math.max(0,viewport.offsetLeft),right:Math.min(view.innerWidth,viewport.offsetLeft+viewport.width),top:Math.max(0,viewport.offsetTop),bottom:Math.min(view.innerHeight,viewport.offsetTop+viewport.height)}:{left:0,right:view.innerWidth,top:0,bottom:view.innerHeight};
 const leftBound=Math.max(visible.left+safe.left+4,8,Math.min(...controls.map(x=>x.rect.left))),rightBound=Math.min(visible.right-safe.right-4,view.innerWidth-8,Math.max(...controls.map(x=>x.rect.right))),floor=Math.max(...controls.map(x=>x.rect.bottom))+8;
 const desired=embedded?reference.top:floor-line-4,low=Math.max(visible.top+safe.top+4,Math.min(...controls.map(x=>x.rect.top))-Math.min(plate.height*.22,line*5)),high=Math.min(visible.bottom-safe.bottom-line-4,floor-line-2);
 if(high<low)return{unresolved:true,reason:'no-safe-footer-height',safe,low,high};
 const cs=view.getComputedStyle(host),canvas=doc.createElement('canvas').getContext('2d');canvas.font=cs.fontStyle+' '+cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily;
 const words=host.textContent.match(/[\p{Script=Latin}\p{M}]+(?:[’'][\p{Script=Latin}\p{M}]+)*/gu)||[];const longest=Math.max(0,...words.map(word=>canvas.measureText(word).width)),minimum=Math.max(80,longest+8);
 const rawYs=[desired,desired+2,desired+4,high,low];for(const p of polygons){const ys=p.poly.map(v=>v[1]);rawYs.push(Math.max(...ys)+3);}for(const ink of labelInk)rawYs.push(ink.top-line-4,ink.bottom+4);
 const candidates=[];
 for(const raw of rawYs){const y=Math.max(low,Math.min(high,raw));if(y<0||y+line>view.innerHeight)continue;const cuts=[];
  for(const c of controls)if(c.rect.top<y+line+2&&c.rect.bottom>y-2)cuts.push([c.rect.left-6,c.rect.right+6]);
  for(const p of polygons){const span=sourceBandSpan(p.poly,y-3,y+line+3);if(span)cuts.push([span[0]-4,span[1]+4]);}
  for(const ink of labelInk)if(ink.top<y+line+3&&ink.bottom>y-3)cuts.push([ink.left-4,ink.right+4]);
  let intervals=[[leftBound,rightBound]];for(const[a,b]of cuts){const next=[];for(const[l,r]of intervals){if(b<=l||a>=r)next.push([l,r]);else{if(a>l)next.push([l,a]);if(b<r)next.push([b,r]);}}intervals=next;}
  for(const[left,right]of intervals){const width=right-left;if(width>=minimum)candidates.push({left,top:y,width,line,longest,minimum,score:width-Math.abs(y-desired)*2,referenceTop:reference.top,footerFloor:floor});}
 }
 candidates.sort((a,b)=>b.score-a.score||Math.abs(a.top-desired)-Math.abs(b.top-desired)||a.left-b.left);return candidates[0]||{unresolved:true,longest,minimum,leftBound,rightBound,low,high};
}
function syncOwnedScriptureViewport(){
 let host,doc,view=window,embedded=false;try{if(parent===window){doc=document;host=$('.verse-body');}else{embedded=true;view=parent;doc=parent.document;host=doc.getElementById('ag-scripture-preview');}}catch{return;}
 const active=!wideLifecycleHidden&&!document.hidden&&Boolean(host?.isConnected)&&innerWidth>innerHeight&&!wideArt.hidden&&scenePanel.classList.contains('has-wide-art')&&doc.body.dataset.pure!=='true'&&!$('.page').classList.contains('reader-subtitles-hidden');
 if(!active||!host?.getClientRects().length||view.getComputedStyle(host).visibility==='hidden'){restoreOwnedScriptureViewport();return;}
 const line=parseFloat(view.getComputedStyle(embedded?host:$('#verse')).lineHeight);if(!Number.isFinite(line)||line<=0)return;
 if(ownedSourceHost!==host){restoreOwnedScriptureViewport();ownedSourceHost=host;ownedSourceHadStyle=host.hasAttribute('style');ownedSourceScroll=host.scrollTop;ownedSourceTabindex={present:host.hasAttribute('tabindex'),value:host.getAttribute('tabindex')};if(embedded){ownedSourceModal=doc.getElementById('ag-sheet-verse');if(ownedSourceModal){ownedSourceModalTab={present:ownedSourceModal.hasAttribute('tabindex'),value:ownedSourceModal.getAttribute('tabindex')};ownedSourceModal.tabIndex=0;}}host.tabIndex=0;host.addEventListener('keydown',ownedSourceKeydown);for(const name of['display','max-height','overflow-y','overscroll-behavior','-webkit-line-clamp','position','left','right','top','width','max-width','margin-top','margin-right','margin-bottom','margin-left','background-image','background-color','border-radius'].flatMap(ownedLonghands))ownedSourceStyles.set(name,{value:host.style.getPropertyValue(name),priority:host.style.getPropertyPriority(name)});ownedSourceParent=embedded?doc.getElementById('ag-scripture-band'):$('.scripture');if(ownedSourceParent){ownedSourceParentStyle={hadStyle:ownedSourceParent.hasAttribute('style'),properties:new Map(['overflow','background-image','background-color'].flatMap(ownedLonghands).map(name=>[name,{value:ownedSourceParent.style.getPropertyValue(name),priority:ownedSourceParent.style.getPropertyPriority(name)}]))};if(!embedded)ownedSourceParent.style.overflow='visible';}}
 const lane=sourceClearLane(view,doc,host,line,embedded);if(!lane||lane.unresolved){restoreOwnedScriptureViewport();host.dataset.bookSourceLane=JSON.stringify(lane||{unresolved:true,reason:'no-visible-footer-controls'});ownedUnresolvedSourceHost=host;return;}
 const values={'display':'block','max-height':line.toFixed(3)+'px','overflow-y':'auto','overscroll-behavior':'contain','-webkit-line-clamp':'unset','position':'fixed','left':lane.left.toFixed(3)+'px','right':'auto','top':lane.top.toFixed(3)+'px','width':lane.width.toFixed(3)+'px','max-width':'none','margin-top':'0px','margin-right':'0px','margin-bottom':'0px','margin-left':'0px','background-image':'none','background-color':'rgba(8, 13, 18, 0.78)','border-radius':'4px'};
 for(const[name,value]of Object.entries(values))if(host.style.getPropertyValue(name)!==value)host.style.setProperty(name,value);
 if(ownedSourceParent)for(const[name,value]of [['background-image','none'],['background-color','transparent']])if(ownedSourceParent.style.getPropertyValue(name)!==value)ownedSourceParent.style.setProperty(name,value);
 const cueStroke=innerWidth>innerHeight&&innerHeight<=380?'0.5':'1',cueShadow='-'+cueStroke+'px 0px 0px rgba(0, 0, 0, 0.98), '+cueStroke+'px 0px 0px rgba(0, 0, 0, 0.98), 0px -'+cueStroke+'px 0px rgba(0, 0, 0, 0.98), 0px '+cueStroke+'px 0px rgba(0, 0, 0, 0.98)';
 if(embedded){const cue=doc.querySelector('.ag-scripture-cue');if(cue){if(ownedSourceCueHost!==cue){ownedSourceCueHost=cue;ownedSourceCueHadStyle=cue.hasAttribute('style');ownedSourceCueMarker={present:cue.hasAttribute('data-book-cue-paint'),value:cue.getAttribute('data-book-cue-paint')};for(const name of ['background-color','border-top-color','border-right-color','border-bottom-color','border-left-color','text-shadow','filter','backdrop-filter','-webkit-backdrop-filter'])ownedSourceCueStyles.set(name,{value:cue.style.getPropertyValue(name),priority:cue.style.getPropertyPriority(name)});}for(const[name,value]of [['background-color','transparent'],['border-top-color','transparent'],['border-right-color','transparent'],['border-bottom-color','transparent'],['border-left-color','transparent'],['text-shadow',cueShadow],['filter','none'],['backdrop-filter','none'],['-webkit-backdrop-filter','none']])if(cue.style.getPropertyValue(name)!==value)cue.style.setProperty(name,value);cue.dataset.bookCuePaint='text-only';}}
 if(ownedSourceCue!==current){host.scrollTop=0;ownedSourceCue=current;}host.dataset.bookSourceViewport='measured-clear-footer-lane';host.dataset.bookSourceLane=JSON.stringify(lane);
}
window.addEventListener('pagehide',restoreOwnedScriptureViewport);
document.addEventListener('visibilitychange',()=>{if(document.hidden)restoreOwnedScriptureViewport();else queueDocumentControlSpace();});


// S10's narrow row-label column shares the fixed Auto hit rectangle. Keep
// its complete content paint below the top-aligned teaching word, without
// changing the button's dimensions, location, text, font or touch surface.
let ownedFixedFooter=null,ownedFixedFooterHadStyle=false,ownedFixedFooterMarker=null;
const ownedFixedFooterStyles=new Map();
let ownedShortPure=null,ownedFixedFooterBar=null;
function restoreOwnedFooterBarPaint(){const saved=ownedFixedFooterBar;if(!saved)return;if(saved.value)saved.bar.style.setProperty('opacity',saved.value,saved.priority);else saved.bar.style.removeProperty('opacity');if(!saved.hadStyle&&!saved.bar.style.length)saved.bar.removeAttribute('style');ownedFixedFooterBar=null;}
function restoreOwnedShortPurePaint(){const saved=ownedShortPure;if(!saved)return;restoreProperties(saved.button,saved.styles);if(saved.marker.present)saved.button.setAttribute('data-book-control-paint',saved.marker.value);else delete saved.button.dataset.bookControlPaint;if(!saved.hadStyle&&!saved.button.style.length)saved.button.removeAttribute('style');ownedShortPure=null;}
function restoreOwnedFixedFooterPaint(){
 restoreOwnedShortPurePaint();
 restoreOwnedFooterBarPaint();
 if(!ownedFixedFooter)return;restoreProperties(ownedFixedFooter,ownedFixedFooterStyles);
 if(ownedFixedFooterMarker?.present)ownedFixedFooter.setAttribute('data-book-control-paint',ownedFixedFooterMarker.value);else delete ownedFixedFooter.dataset.bookControlPaint;
 if(!ownedFixedFooterHadStyle&&!ownedFixedFooter.style.length)ownedFixedFooter.removeAttribute('style');ownedFixedFooterStyles.clear();ownedFixedFooter=null;ownedFixedFooterMarker=null;
}
const shortBaselineCaches=new WeakMap();
function measuredShortBaseline(doc,style,text){
 let cache=shortBaselineCaches.get(doc);if(!cache){cache=new Map();shortBaselineCaches.set(doc,cache);}const properties=['fontFamily','fontSize','fontWeight','fontStyle','fontStretch','fontVariant','fontFeatureSettings','fontVariationSettings','fontKerning','fontOpticalSizing','lineHeight','letterSpacing'],key=JSON.stringify([captionFontRevision,...properties.map(p=>style[p]),text]);if(cache.has(key))return cache.get(key);
 const probe=doc.createElement('span'),node=doc.createTextNode(text),ruler=doc.createElement('span');probe.setAttribute('aria-hidden','true');probe.style.cssText='position:fixed;left:-10000px;top:-10000px;visibility:hidden;pointer-events:none;display:inline-block;white-space:pre;padding:0;margin:0;border:0';for(const property of properties)if(style[property])probe.style[property]=style[property];ruler.style.cssText='display:inline-block;vertical-align:baseline;width:0;height:0;padding:0;margin:0;border:0;line-height:0;font-size:0';probe.append(node,ruler);let result=null;
 try{doc.body.append(probe);const range=doc.createRange();range.selectNodeContents(node);const rect=range.getBoundingClientRect(),baseline=ruler.getBoundingClientRect().top;if(rect.height>0&&Number.isFinite(baseline-rect.top))result={offset:baseline-rect.top,height:rect.height};}finally{probe.remove();}
 if(result){if(cache.size>=512)cache.clear();cache.set(key,result);}return result;
}
function shortPaintGlyphs(element,view,offset={left:0,top:0}){
 const result=[],doc=element.ownerDocument,canvas=doc.createElement('canvas').getContext('2d'),walker=doc.createTreeWalker(element,NodeFilter.SHOW_TEXT),segmenter=new Intl.Segmenter(doc.documentElement.lang,{granularity:'grapheme'});
 while(walker.nextNode()){const node=walker.currentNode,style=view.getComputedStyle(node.parentElement);if(!node.data.trim()||!node.parentElement.getClientRects().length||style.visibility==='hidden'||style.display==='none')continue;canvas.font=style.fontStyle+' '+style.fontWeight+' '+style.fontSize+' '+style.fontFamily;
  for(const part of segmenter.segment(node.data)){if(!part.segment.trim())continue;const range=doc.createRange();range.setStart(node,part.index);range.setEnd(node,part.index+part.segment.length);for(const r of range.getClientRects()){if(!r.width||!r.height)continue;let ink=r;const m=canvas.measureText(part.segment),measured=measuredShortBaseline(doc,style,part.segment);if(m.width>0&&measured&&[m.actualBoundingBoxLeft,m.actualBoundingBoxRight,m.actualBoundingBoxAscent,m.actualBoundingBoxDescent].every(Number.isFinite)){const sx=r.width/m.width,baseline=r.top+measured.offset;ink={left:r.left-m.actualBoundingBoxLeft*sx,right:r.left+m.actualBoundingBoxRight*sx,top:baseline-m.actualBoundingBoxAscent,bottom:baseline+m.actualBoundingBoxDescent};}result.push({left:ink.left+offset.left,right:ink.right+offset.left,top:ink.top+offset.top,bottom:ink.bottom+offset.top});}}
 }
 return result;
}
function syncOwnedShortFooterPaint(doc){
 const scene=pages[current]?.scene,modes=scene==='S01'?{auto:'content-box'}:scene==='S02'?{pure:'content-box'}:['S06','S07','S08','S09','S10'].includes(scene)?{auto:'text-only',pure:'text-only'}:{};
 const active=!wideLifecycleHidden&&!document.hidden&&pages[current]?.image&&!wideArt.hidden&&scenePanel.classList.contains('has-wide-art')&&doc.body.dataset.pure!=='true';if(!active){restoreOwnedFixedFooterPaint();return;}
 const view=parent,offset=window.frameElement.getBoundingClientRect(),plate=wideArt.getBoundingClientRect(),policies=i18n.getArtworkControlPolicies(scene),polygons=Object.entries(i18n.getArtworkGuardPolygons(scene,innerHeight)).map(([id,poly])=>({id,poly:poly.map(([x,y])=>[offset.left+plate.left+x/100*plate.width,offset.top+plate.top+y/100*plate.height])}));
 const labels=[...artSceneLabels.children,...$('#art-overlays').children].filter(e=>!e.hidden&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden').flatMap(e=>shortPaintGlyphs(e,window,offset));
 const overlap=(a,b)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;
 function actorContact(rect,control){for(const item of polygons){const bands=policies[item.id]?.allowedFixedUIBands?.filter(b=>b.control===control)||[],allowed=policies[item.id]?.allowedFixedUI||[];if(allowed.includes(control))continue;let intervals=[[rect.top,rect.bottom]];for(const band of bands){const lo=offset.top+plate.top+band.widePercentY[0]/100*plate.height,hi=offset.top+plate.top+band.widePercentY[1]/100*plate.height;intervals=intervals.flatMap(([a,b])=>[[a,Math.min(b,lo-.01)],[Math.max(a,hi+.01),b]]).filter(([a,b])=>b>a);}for(const[a,b]of intervals){const span=sourceBandSpan(item.poly,a,b);if(span&&span[1]-span[0]>.01&&span[0]<rect.right&&span[1]>rect.left)return true;}}return false;}
 for(const side of['auto','pure']){
  const button=doc.getElementById('ag-'+side+'-toggle'),mode=modes[side];if(!button||!mode){if(side==='auto'&&ownedFixedFooter){restoreOwnedFixedFooterPaint();}else if(side==='pure')restoreOwnedShortPurePaint();continue;}
  const hit=button.getBoundingClientRect(),id='#'+button.id,needed=labels.some(r=>overlap(r,hit))||actorContact(hit,id);if(!needed){if(side==='auto'&&ownedFixedFooter)restoreOwnedFixedFooterPaint();else if(side==='pure')restoreOwnedShortPurePaint();continue;}
  const glyphs=shortPaintGlyphs(button,view),shadow=mode==='text-only'?1:0,paint=glyphs.map(r=>({left:r.left-shadow,right:r.right+shadow,top:r.top-shadow,bottom:r.bottom+shadow}));
  if(mode==='content-box'){const s=view.getComputedStyle(button);paint.push({left:hit.left+(parseFloat(s.borderLeftWidth)||0)+(parseFloat(s.paddingLeft)||0),right:hit.right-(parseFloat(s.borderRightWidth)||0)-(parseFloat(s.paddingRight)||0),top:hit.top+(parseFloat(s.borderTopWidth)||0)+(parseFloat(s.paddingTop)||0),bottom:hit.bottom-(parseFloat(s.borderBottomWidth)||0)-(parseFloat(s.paddingBottom)||0)});}
  if(!glyphs.length||paint.some(r=>labels.some(l=>overlap(r,l))||actorContact(r,id))){if(side==='auto'&&ownedFixedFooter)restoreOwnedFixedFooterPaint();else if(side==='pure')restoreOwnedShortPurePaint();continue;}
  const values={'transition-property':'opacity','border-top-color':'transparent','border-right-color':'transparent','border-bottom-color':'transparent','border-left-color':'transparent','box-shadow':'none','filter':'none','backdrop-filter':'none','-webkit-backdrop-filter':'none',...(mode==='content-box'?{'background-clip':'content-box'}:{'background-color':'transparent','background-image':'none','text-shadow':'-1px 0px 0px rgba(0, 0, 0, 0.98), 1px 0px 0px rgba(0, 0, 0, 0.98), 0px -1px 0px rgba(0, 0, 0, 0.98), 0px 1px 0px rgba(0, 0, 0, 0.98)'})};let saved;
  if(side==='auto'){if(ownedFixedFooter!==button){restoreOwnedFixedFooterPaint();ownedFixedFooter=button;ownedFixedFooterHadStyle=button.hasAttribute('style');ownedFixedFooterMarker={present:button.hasAttribute('data-book-control-paint'),value:button.getAttribute('data-book-control-paint')};}saved=ownedFixedFooterStyles;}
  else{if(ownedShortPure?.button!==button){restoreOwnedShortPurePaint();ownedShortPure={button,hadStyle:button.hasAttribute('style'),marker:{present:button.hasAttribute('data-book-control-paint'),value:button.getAttribute('data-book-control-paint')},styles:new Map()};}saved=ownedShortPure.styles;}
  for(const[name,value]of Object.entries(values)){if(!saved.has(name))saved.set(name,{value:button.style.getPropertyValue(name),priority:button.style.getPropertyPriority(name)});if(button.style.getPropertyValue(name)!==value)button.style.setProperty(name,value);}if(button.dataset.bookControlPaint!==mode)button.dataset.bookControlPaint=mode;
  if(side==='auto'){const bar=button.querySelector('.ag-auto-toggle__bar');if(bar){if(ownedFixedFooterBar?.bar!==bar){restoreOwnedFooterBarPaint();ownedFixedFooterBar={bar,hadStyle:bar.hasAttribute('style'),value:bar.style.getPropertyValue('opacity'),priority:bar.style.getPropertyPriority('opacity')};}if(bar.style.getPropertyValue('opacity')!=='0'||bar.style.getPropertyPriority('opacity')!=='important')bar.style.setProperty('opacity','0','important');}}
 }
}
function syncOwnedFixedFooterPaint(){
 let doc;try{if(parent===window){restoreOwnedFixedFooterPaint();return;}doc=parent.document;}catch{return;}
 if(innerWidth>innerHeight&&innerHeight<=380){syncOwnedShortFooterPaint(doc);return;}
 if(ownedFixedFooterBar||ownedShortPure||ownedFixedFooter?.dataset.bookControlPaint==='text-only')restoreOwnedFixedFooterPaint();
 const active=!wideLifecycleHidden&&!document.hidden&&pages[current]?.scene==='S10'&&Boolean(pages[current]?.image)&&innerWidth>innerHeight&&!wideArt.hidden&&scenePanel.classList.contains('has-wide-art')&&doc.body.dataset.pure!=='true';
 const button=doc.getElementById('ag-auto-toggle');if(!active||!button||button.hidden||!button.getClientRects().length){restoreOwnedFixedFooterPaint();return;}
 const label=artSceneLabels.querySelector('[data-art-label="S10-row-3-col-0"]'),hit=button.getBoundingClientRect(),frameOffset=window.frameElement.getBoundingClientRect();let contact=false;
 if(label){const style=getComputedStyle(label),ctx=document.createElement('canvas').getContext('2d');ctx.font=style.fontStyle+' '+style.fontWeight+' '+style.fontSize+' '+style.fontFamily;const walker=document.createTreeWalker(label,NodeFilter.SHOW_TEXT);while(walker.nextNode()){if(!walker.currentNode.data.trim())continue;const range=document.createRange();range.selectNodeContents(walker.currentNode);const r=range.getBoundingClientRect(),m=ctx.measureText(walker.currentNode.data),height=m.fontBoundingBoxAscent+m.fontBoundingBoxDescent;let ink=r;if(m.width>0&&height>0){const sx=r.width/m.width,sy=r.height/height,baseline=r.top+m.fontBoundingBoxAscent*sy;ink={left:r.left-m.actualBoundingBoxLeft*sx,right:r.left+m.actualBoundingBoxRight*sx,top:baseline-m.actualBoundingBoxAscent*sy,bottom:baseline+m.actualBoundingBoxDescent*sy};}if(ink.left+frameOffset.left<hit.right&&ink.right+frameOffset.left>hit.left&&ink.top+frameOffset.top<hit.bottom&&ink.bottom+frameOffset.top>hit.top)contact=true;}}
 if(!contact){restoreOwnedFixedFooterPaint();return;}

 if(ownedFixedFooter!==button){restoreOwnedFixedFooterPaint();ownedFixedFooter=button;ownedFixedFooterHadStyle=button.hasAttribute('style');ownedFixedFooterMarker={present:button.hasAttribute('data-book-control-paint'),value:button.getAttribute('data-book-control-paint')};for(const name of ['background-clip','border-top-color','border-right-color','border-bottom-color','border-left-color','box-shadow','filter','backdrop-filter','-webkit-backdrop-filter'])ownedFixedFooterStyles.set(name,{value:button.style.getPropertyValue(name),priority:button.style.getPropertyPriority(name)});}
 for(const[name,value]of [['background-clip','content-box'],['border-top-color','transparent'],['border-right-color','transparent'],['border-bottom-color','transparent'],['border-left-color','transparent'],['box-shadow','none'],['filter','none'],['backdrop-filter','none'],['-webkit-backdrop-filter','none']])if(button.style.getPropertyValue(name)!==value)button.style.setProperty(name,value);
 button.dataset.bookControlPaint='content-box';
}
window.addEventListener('pagehide',restoreOwnedFixedFooterPaint);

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
const requestedPage = Math.min(Number(requested.get('page')) - 1, pages.length - 1), requestedScene = requested.get('scene');
const start = requestedScene && sceneStarts.has(requestedScene)
  ? (pages[requestedPage]?.scene === requestedScene ? requestedPage : sceneStarts.get(requestedScene))
  : (Number.isInteger(saved) && saved >= 0 ? Math.min(saved, pages.length - 1) : 0);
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
