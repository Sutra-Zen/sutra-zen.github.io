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
  if(next){const wide=i18n.getWideSrc(next.image);if(wide)new Image().src=wide;}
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
  renderSceneArtLabels(false);syncWidePanelFocus();restoreOwnedTeachingFrame();restoreOverviewArtPlacement();window.SutraZenBookResponsiveControls?.restore();queueDocumentControlSpace();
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
  window.SutraZenWideArtwork.expect(wideArt,source,{scene:scenePanel,lang:activeLang,retry:()=>syncWideArtForCurrentImage(currentWideImage)});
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
initializeLanguageUI();
new MutationObserver(syncSharedUIText).observe($('.controls'),{childList:true,subtree:true,attributes:true,attributeFilter:['aria-expanded','aria-label','class']});
new MutationObserver(syncSharedUIText).observe(scenePanel,{subtree:true,attributes:true,attributeFilter:['aria-label']});
document.addEventListener('DOMContentLoaded',syncSharedUIText);
// The overview is a single diagram. On short landscape screens,
// contain its complete plate and matching cqw labels above the standard
// footer instead of moving the scripture or navigation around the diagram.
let overviewArtOwner=null;
const overviewArtProperties=['--overview-core-width','--overview-plate-height','--overview-wide-width','--overview-center-y'];
const lapBoardCaptionCache=new Map();
const lapBoardTypography=['font-family','font-size','font-style','font-weight','font-stretch','font-variant','line-height','letter-spacing','word-spacing','white-space','word-break','overflow-wrap','text-wrap','hyphens'];
let lapBoardFontRevision=0;
document.fonts.addEventListener('loadingdone',()=>{lapBoardFontRevision++;lapBoardCaptionCache.clear();queueDocumentControlSpace();});
function maximumLapBoardCaptionBottom(){
 const host=$('#caption'),style=getComputedStyle(host),textStyle=getComputedStyle(host.querySelector('p')||host),width=host.getBoundingClientRect().width;
 const key=JSON.stringify([pages[current].scene,activeLang,innerWidth,innerHeight,width,lapBoardFontRevision,lapBoardTypography.map(name=>style.getPropertyValue(name)),lapBoardTypography.map(name=>textStyle.getPropertyValue(name))]);
 if(lapBoardCaptionCache.has(key))return lapBoardCaptionCache.get(key);
 const probe=document.createElement('div');probe.className=host.className;probe.lang=document.documentElement.lang;
 for(const name of lapBoardTypography)probe.style.setProperty(name,style.getPropertyValue(name));
 for(const name of['padding-top','padding-right','padding-bottom','padding-left','box-sizing'])probe.style.setProperty(name,style.getPropertyValue(name),'important');
 for(const[name,value]of Object.entries({position:'fixed',left:'-10000px',top:'0px',width:width+'px','max-width':'none',height:'auto','min-height':'0px','max-height':'none',overflow:'visible',visibility:'hidden','pointer-events':'none',margin:'0px',border:'0px'}))probe.style.setProperty(name,value,'important');
 host.parentElement.append(probe);let maximum=0;
 try{for(const item of pages.filter(item=>item.scene===pages[current].scene)){probe.replaceChildren(...item.lines.map(text=>{const node=paragraph(text);for(const name of lapBoardTypography)node.style.setProperty(name,textStyle.getPropertyValue(name));return node;}));const origin=probe.getBoundingClientRect().top,walker=document.createTreeWalker(probe,NodeFilter.SHOW_TEXT);while(walker.nextNode()){if(!walker.currentNode.textContent.trim())continue;const range=document.createRange();range.selectNodeContents(walker.currentNode);for(const rect of range.getClientRects())maximum=Math.max(maximum,rect.bottom-origin);}}}finally{probe.remove();}
 const cap=parseFloat(style.maxHeight),bottom=host.getBoundingClientRect().top+(Number.isFinite(cap)?Math.min(cap,maximum):maximum);lapBoardCaptionCache.set(key,bottom);return bottom;
}
function syncNativeLapBoardArtPlacement(embedded){
 const scene=pages[current]?.scene;
 if(embedded||!['S06','S07','S08','S09'].includes(scene)||innerWidth<=innerHeight||innerHeight>520||wideLifecycleHidden||document.hidden||wideArt.hidden||!wideArt.complete||!wideArt.naturalWidth||$('.page').classList.contains('reader-subtitles-hidden'))return false;
 const band=$('.scripture'),host=$('.verse-body'),style=getComputedStyle(host),footer=getComputedStyle(band),body=getComputedStyle($('#verse .source-quotation')||host),line=parseFloat(body.lineHeight);
 if(!Number.isFinite(line)||line<=0)return false;
 const cap=parseFloat(style.maxHeight),footPadding=(parseFloat(footer.paddingTop)||0)+(parseFloat(footer.paddingBottom)||0),sourceHeight=Math.min(3*line,Number.isFinite(cap)?cap:Infinity,Math.max(0,innerHeight*.4-footPadding));
 const sourceTop=innerHeight-(parseFloat(footer.paddingBottom)||0)-sourceHeight;
 const papers=i18n.getSceneArtLabels(currentWideImage,activeLang).flatMap(item=>item.observedWidePaperPolygon||[]),lastPaper=Math.max(...papers.map(point=>point[1]/100))+.008;
 const stage=scenePanel.getBoundingClientRect(),ratio=wideArt.naturalWidth/wideArt.naturalHeight,originalRatio=pages[current].dimensions[0]/pages[current].dimensions[1],naturalHeight=Math.min(stage.height,stage.width/originalRatio),naturalTop=stage.top+(stage.height-naturalHeight)/2;
 // Ordinary AG/iPad art is unchanged. Native phone art only needs this
 // coherent containment when a raised physical board still meets scripture.
 if(!Number.isFinite(lastPaper)||naturalTop+naturalHeight*lastPaper<=sourceTop-2)return false;
 const critical=Object.values(i18n.getArtworkCriticalPolygons(scene)).flat(),firstCritical=Math.min(...critical.map(point=>point[1]/100)),captionBottom=maximumLapBoardCaptionBottom(),top=captionBottom+6,bottom=sourceTop-6;
 const height=Math.min(innerWidth/ratio,innerHeight,(bottom-top)/(lastPaper-firstCritical),bottom/lastPaper,(innerHeight-top)/(1-firstCritical));
 const lower=Math.max(0,top-firstCritical*height),upper=Math.min(innerHeight-height,bottom-lastPaper*height);
 if(!Number.isFinite(height)||height<=0||lower>upper+.05)return false;
 const imageTop=Math.max(lower,Math.min((innerHeight-height)/2,upper)),wideWidth=height*ratio,scale=Number(wideArt.dataset.wideScale)||1;
 if(!overviewArtOwner)overviewArtOwner={hadStyle:scenePanel.hasAttribute('style'),marker:scenePanel.getAttribute('data-overview-art-fit'),values:new Map(overviewArtProperties.map(name=>[name,{value:scenePanel.style.getPropertyValue(name),priority:scenePanel.style.getPropertyPriority(name)}]))};
 for(const[name,value]of[['--overview-core-width',wideWidth/scale],['--overview-plate-height',height],['--overview-wide-width',wideWidth],['--overview-center-y',imageTop+height/2]]){const px=value.toFixed(3)+'px';if(scenePanel.style.getPropertyValue(name)!==px)scenePanel.style.setProperty(name,px);}
 if(scenePanel.dataset.overviewArtFit!=='lap-boards')scenePanel.dataset.overviewArtFit='lap-boards';return true;
}
function restoreOverviewArtPlacement(){
 if(!overviewArtOwner)return;
 for(const[name,saved]of overviewArtOwner.values){if(saved.value)scenePanel.style.setProperty(name,saved.value,saved.priority);else scenePanel.style.removeProperty(name);}
 if(overviewArtOwner.marker===null)scenePanel.removeAttribute('data-overview-art-fit');else scenePanel.setAttribute('data-overview-art-fit',overviewArtOwner.marker);
 if(!overviewArtOwner.hadStyle&&!scenePanel.style.length)scenePanel.removeAttribute('style');overviewArtOwner=null;
}
function syncOverviewArtPlacement(){
 let doc=document,view=window,embedded=false;try{if(parent!==window){doc=parent.document;view=parent;embedded=true;}}catch{return;}
 if(syncNativeLapBoardArtPlacement(embedded))return;
 const active=!wideLifecycleHidden&&!document.hidden&&pages[current]?.scene==='S10'&&pages[current]?.image&&innerWidth>innerHeight&&innerHeight<=520&&!wideArt.hidden&&wideArt.complete&&wideArt.naturalWidth&&doc.body.dataset.pure!=='true'&&!$('.page').classList.contains('reader-subtitles-hidden');
 const band=embedded?doc.getElementById('ag-scripture-band'):$('.scripture'),preview=embedded?doc.getElementById('ag-scripture-preview'):$('.verse-body'),cue=embedded?doc.querySelector('.ag-scripture-cue'):null;
 if(!active||!band||!preview){restoreOverviewArtPlacement();return;}
 const style=view.getComputedStyle(preview),footer=view.getComputedStyle(band),line=parseFloat(embedded?style.lineHeight:view.getComputedStyle($('#verse .source-quotation')||preview).lineHeight),rows=Number.parseInt(style.webkitLineClamp,10)||3;
 if(!Number.isFinite(line)||line<=0){restoreOverviewArtPlacement();return;}
 const cueHeight=cue?.getClientRects().length?cue.getBoundingClientRect().height:0,footerPadding=parseFloat(footer.paddingBottom)||0,gap=parseFloat(footer.rowGap)||0;
 const nativeMaximum=parseFloat(footer.maxHeight);
 const sourceTop=embedded?view.innerHeight-footerPadding-cueHeight-gap-Math.min(3,rows)*line:view.innerHeight-(Number.isFinite(nativeMaximum)?nativeMaximum:Math.min(view.innerHeight*.4,(parseFloat(getComputedStyle($('#verse .source-quotation')||$('#verse')).lineHeight)||line)*3+(parseFloat(footer.paddingTop)||0)+footerPadding));
 const papers=i18n.getSceneArtLabels(currentWideImage,activeLang).flatMap(item=>item.observedWidePaperPolygon||[]),lastPaper=Math.max(...papers.map(point=>point[1]/100));
 if(!Number.isFinite(lastPaper)||lastPaper<=0){restoreOverviewArtPlacement();return;}
 const artTop=embedded?20:36,wideRatio=2612/1080,height=Math.max(1,Math.min(view.innerHeight-artTop,view.innerWidth/wideRatio,(sourceTop-artTop-6)/lastPaper)),scale=Number(wideArt.dataset.wideScale)||1;
 const wideWidth=height*wideRatio,coreWidth=wideWidth/scale;
 if(!overviewArtOwner)overviewArtOwner={hadStyle:scenePanel.hasAttribute('style'),marker:scenePanel.getAttribute('data-overview-art-fit'),values:new Map(overviewArtProperties.map(name=>[name,{value:scenePanel.style.getPropertyValue(name),priority:scenePanel.style.getPropertyPriority(name)}]))};
 for(const[name,value]of[['--overview-core-width',coreWidth],['--overview-plate-height',height],['--overview-wide-width',wideWidth],['--overview-center-y',artTop+height/2]]){const px=value.toFixed(3)+'px';if(scenePanel.style.getPropertyValue(name)!==px)scenePanel.style.setProperty(name,px);}
 if(scenePanel.getAttribute('data-overview-art-fit')!=='true')scenePanel.setAttribute('data-overview-art-fit','true');
}
window.addEventListener('pagehide',restoreOverviewArtPlacement);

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
function queueDocumentControlSpace(){if(documentSpaceQueued||wideLifecycleHidden)return;documentSpaceQueued=true;requestAnimationFrame(()=>{documentSpaceQueued=false;if(wideLifecycleHidden)return;syncDocumentControlSpace();syncOverviewArtPlacement();syncOwnedTeachingFrame();if(typeof syncSummaryReadingCard==='function')syncSummaryReadingCard();});}
const parentControlObservers=[];
function disconnectParentControls(){for(const observer of parentControlObservers)observer.disconnect();parentControlObservers.length=0;}
function watchParentControls(){disconnectParentControls();try{if(window.parent!==window){for(const id of['ag-reader-back','ag-reader-toc-btn','ag-next','ag-prev','ag-auto-toggle','ag-pure-toggle','ag-scripture-band','ag-caption-band']){const control=window.parent.document.getElementById(id);if(!control)continue;const resize=new ResizeObserver(queueDocumentControlSpace);resize.observe(control);parentControlObservers.push(resize);const mutation=new MutationObserver(queueDocumentControlSpace);mutation.observe(control,{attributes:true,attributeFilter:['class','style','hidden'],childList:true,subtree:true});parentControlObservers.push(mutation);}
 const fonts=window.parent.document.fonts,onFont=()=>{if(wideLifecycleHidden)return;queueArtworkGeometry();queueDocumentControlSpace();window.SutraZenBookResponsiveControls?.schedule();};fonts.addEventListener('loadingdone',onFont);fonts.ready.then(onFont);parentControlObservers.push({disconnect:()=>fonts.removeEventListener('loadingdone',onFont)});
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

// Landscape navigation and the narration/scripture bands use the shared
// reader presentation. Only preserve the existing portrait image-free flow.
(()=>{
 const owned=new Map(),observers=[];let queued=false,suspended=false;
 function restore(){
  for(const[element,saved]of owned){
   if(saved.translate)element.style.setProperty('translate',saved.translate,saved.priority);else element.style.removeProperty('translate');
   if(saved.marker===null)element.removeAttribute('data-book-responsive-control');else element.setAttribute('data-book-responsive-control',saved.marker);
   if(!saved.hadStyle&&!element.style.length)element.removeAttribute('style');
  }
  owned.clear();
 }
 function apply(){
  if(suspended)return;
  let doc,view;try{if(parent===window||parent.location.origin!==location.origin)return;doc=parent.document;view=parent;}catch{return;}
  const active=!wideLifecycleHidden&&!document.hidden&&innerHeight>innerWidth&&pages[current]?.image&&!wideArt.hidden&&wideArt.complete&&wideArt.naturalWidth&&doc.body.dataset.pure!=='true';
  if(!active){restore();return;}
  const offset=window.frameElement.getBoundingClientRect(),plate=wideArt.getBoundingClientRect(),top=offset.top+plate.bottom+8;
  const probe=doc.createElement('span');probe.setAttribute('aria-hidden','true');probe.style.cssText='position:fixed;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)';let safe;
  try{doc.body.append(probe);const style=view.getComputedStyle(probe);safe={top:parseFloat(style.paddingTop)||0,right:parseFloat(style.paddingRight)||0,bottom:parseFloat(style.paddingBottom)||0,left:parseFloat(style.paddingLeft)||0};}finally{probe.remove();}
  for(const side of['prev','next']){
   const element=doc.getElementById('ag-'+side);
   if(!element||element.hidden||!element.getClientRects().length||view.getComputedStyle(element).visibility==='hidden'||element.classList.contains('is-finish'))continue;
   const rect=element.getBoundingClientRect();
   if(top<safe.top||top+rect.height>view.innerHeight-safe.bottom||rect.left<safe.left||rect.right>view.innerWidth-safe.right)continue;
   if(!owned.has(element))owned.set(element,{hadStyle:element.hasAttribute('style'),translate:element.style.getPropertyValue('translate'),priority:element.style.getPropertyPriority('translate'),marker:element.getAttribute('data-book-responsive-control')});
   const currentTranslate=view.getComputedStyle(element).translate,parts=currentTranslate==='none'?[0,0]:currentTranslate.split(/\s+/).map(parseFloat),oldY=Number.isFinite(parts[1])?parts[1]:0;
   const dy=top-rect.top+oldY,value='0px '+dy.toFixed(3)+'px';
   if(element.style.getPropertyValue('translate')!==value)element.style.setProperty('translate',value);
   const marker=JSON.stringify({scene:pages[current].scene,profile:'portrait-native-flow',dx:0,dy,imageBottom:top-8,actualSafe:safe,reason:'portrait-below-complete-artwork'});
   if(element.getAttribute('data-book-responsive-control')!==marker)element.setAttribute('data-book-responsive-control',marker);
  }
 }
 function schedule(){if(queued||suspended)return;queued=true;requestAnimationFrame(()=>{queued=false;apply();});}
 function cleanup(){suspended=true;for(const observer of observers)observer.disconnect();observers.length=0;restore();}
 function reconnect(){cleanup();suspended=false;const page=new MutationObserver(()=>{schedule();queueDocumentControlSpace();});page.observe($('.page'),{attributes:true,attributeFilter:['data-scene','class']});observers.push(page);const image=new MutationObserver(schedule);image.observe(wideArt,{attributes:true,attributeFilter:['src','hidden']});observers.push(image);try{const mode=new MutationObserver(()=>{schedule();queueDocumentControlSpace();});mode.observe(parent.document.body,{attributes:true,attributeFilter:['data-pure']});observers.push(mode);}catch{}schedule();}
 window.SutraZenBookResponsiveControls=Object.freeze({schedule,cleanup,reconnect,restore});
 for(const image of[wideArt,$('#art')]){image.addEventListener('load',schedule);image.addEventListener('error',schedule);}
 document.addEventListener('visibilitychange',()=>{if(document.hidden)restore();else schedule();});
 window.addEventListener('resize',schedule);window.visualViewport?.addEventListener('resize',schedule);document.fonts.ready.then(schedule);window.addEventListener('pagehide',cleanup);window.addEventListener('pageshow',reconnect);reconnect();
})();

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
