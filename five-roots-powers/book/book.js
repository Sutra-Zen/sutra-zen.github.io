// Match the other readers: caption above the complete artwork, scripture below.
const $ = selector => document.querySelector(selector);
const i18n=window.FIVE_ROOTS_POWERS_I18N;
const activeLang=i18n.resolveLang(),uiText=i18n.getUI(activeLang);
const pages=i18n.getLocalizedPages(BOOK.pages,activeLang);
if(pages.length!==75)throw new Error('Authored page count changed.');
document.documentElement.lang=activeLang==='zh-Hant'?'zh-Hant-TW':activeLang;
const storageKey = 'sutrazen-five-roots-powers-page';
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
  queueArtworkGeometry();queueDocumentControlSpace();syncSharedUIText();scheduleBookLayout();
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

// This book alone owns the decoded plate and the observed wide-art geometry.
const scenePanel=$('.scene'),wideArt=$('#wide-art'),artSceneLabels=$('#art-scene-labels');
const nativeTeachingStyles=new WeakMap();
let artLayout={schema:1,coordinateBasis:'wide-percent',inscriptions:[],teaching:[],criticalRegions:[]};
let layoutReady=false,layoutRevision=0,currentWideKey='',currentWideImage='',wideRequest=0,wideLifecycleHidden=false,layoutQueued=false,fontRevision=0,labelSignature='';
const setStyle=(element,name,value,priority='')=>{if(element.style.getPropertyValue(name)!==value||element.style.getPropertyPriority(name)!==priority)element.style.setProperty(name,value,priority);};
function bookSceneRows(key){return(artLayout[key]||[]).filter(row=>row.scene===pages[current]?.scene);}
function scaleForCurrent(){return Number(wideArt.dataset.wideScale)||i18n.WIDE_SCALE||1.35;}
function widePointToNative(x){const scale=scaleForCurrent();return 50+(x-50)*scale;}
function applyTeachingArtLayout(visible){
 const rows=bookSceneRows('teaching'),scale=scaleForCurrent();
 for(const element of $('#art-overlays').children){
  const values={...nativeTeachingStyles.get(element)},row=rows.find(item=>item.id===element.dataset.overlayId),derived=visible&&Boolean(row?.box);
  if(derived){
   const[x,y,width]=row.box;values['--overlay-x']=widePointToNative(x)+'%';values['--overlay-y']=y+'%';values['--overlay-width']=(width*scale)+'%';if(row.align)values['--label-align']=row.align;
   // Preserve the native font; only the authored locale geometry changes.
   const local=row.languages?.[activeLang];if(local){for(const[key,property]of[['x','--overlay-x'],['y','--overlay-y'],['width','--overlay-width']])if(Number.isFinite(local[key]))values[property]=(key==='x'?widePointToNative(local[key]):key==='width'?local[key]*scale:local[key])+'%';if(Number.isFinite(local.fontSize))values['--overlay-font']=(local.fontSize*scale)+'cqw';}
  }
  for(const[name,value]of Object.entries(values))setStyle(element,name,value);
  if(derived){if(element.dataset.teachingArtLayout!=='derived')element.dataset.teachingArtLayout='derived';}else if(element.hasAttribute('data-teaching-art-layout'))element.removeAttribute('data-teaching-art-layout');
 }
}
function renderSceneArtLabels(visible){
 const signature=JSON.stringify([visible,currentWideImage,pages[current]?.scene,activeLang,layoutRevision]);
 applyTeachingArtLayout(visible);if(signature===labelSignature)return;labelSignature=signature;
 const words=visible?i18n.getSceneArtLabels(currentWideImage,activeLang,artLayout):[];
 const rows=bookSceneRows('inscriptions'),scale=scaleForCurrent();
 artSceneLabels.replaceChildren(...words.flatMap(word=>{
  const row=rows.find(item=>item.id===word.id);if(!row?.box)return[];
  const plan={...row,...row.languages?.[activeLang]},[left,top,width,height]=plan.box;
  const label=document.createElement('span');label.className='scene-art-label scene-art-label--'+(plan.kind||'pill');label.dataset.artLabel=word.id;label.dataset.artFit='authored';
  label.style.left=widePointToNative(left+width/2)+'%';label.style.top=(top+height/2)+'%';label.style.width=(width*scale)+'cqw';label.style.fontSize=((plan.fontSize||1.8)*scale)+'cqw';
  if(plan.rot)label.style.setProperty('--rot',plan.rot+'deg');if(plan.color)label.style.color=plan.color;if(plan.align)label.style.textAlign=plan.align;if(plan.lineHeight)label.style.lineHeight=String(plan.lineHeight);
  if(word.html)label.innerHTML=word.html;else label.textContent=word.text;return[label];
 }));artSceneLabels.hidden=!artSceneLabels.children.length;
}
function syncWideArtGeometry(){
 if(wideArt.hidden||$('#art-frame').hidden)return;
 const frame=$('#art-frame').getBoundingClientRect(),scene=scenePanel.getBoundingClientRect();if(frame.width<1||frame.height<1)return;
 for(const[name,value]of[['--wide-art-x',frame.left-scene.left+frame.width/2],['--wide-art-y',frame.top-scene.top+frame.height/2],['--wide-art-w',frame.width*scaleForCurrent()],['--wide-art-h',frame.height]])setStyle(wideArt,name,value.toFixed(4)+'px');
}
let ownedTeachingFrame=null,ownedTeachingParent=null,ownedTeachingNext=null;
const ownedTeachingShifts=new Map();
function restoreOwnedTeachingFrame(){
 if(!ownedTeachingFrame)return;const labels=$('#art-overlays');if(ownedTeachingParent?.isConnected)ownedTeachingParent.insertBefore(labels,ownedTeachingNext?.parentNode===ownedTeachingParent?ownedTeachingNext:null);
 for(const[label,saved]of ownedTeachingShifts){restoreStyleRecord(label,saved);if(saved.marker===undefined)delete label.dataset.readerLabelShift;else label.dataset.readerLabelShift=saved.marker;if(saved.nativeMarker===null)label.removeAttribute('data-book-native-label-clearance');else label.setAttribute('data-book-native-label-clearance',saved.nativeMarker);}
 ownedTeachingShifts.clear();ownedTeachingFrame.remove();ownedTeachingFrame=null;ownedTeachingParent=null;ownedTeachingNext=null;
}
function pureArt(){try{return(parent===window?document:parent.document).body.dataset.pure==='true';}catch{return false;}}
function derivedArtworkVisible(){return!wideLifecycleHidden&&!document.hidden&&!wideArt.hidden&&wideArt.complete&&wideArt.naturalWidth>0&&Boolean(pages[current]?.image)&&scenePanel.classList.contains('has-wide-art');}
function syncOwnedTeachingFrame(){
 const labels=$('#art-overlays');if(!derivedArtworkVisible()||pureArt()||innerWidth<=innerHeight||!labels.children.length){restoreOwnedTeachingFrame();return;}
 const frame=$('#art-frame').getBoundingClientRect(),scene=scenePanel.getBoundingClientRect();if(!frame.width||!frame.height)return;
 if(!ownedTeachingFrame){ownedTeachingParent=labels.parentNode;ownedTeachingNext=labels.nextSibling;ownedTeachingFrame=document.createElement('div');ownedTeachingFrame.id='book-owned-teaching-frame';ownedTeachingFrame.dataset.coordinateFrame='native-central-frame';scenePanel.append(ownedTeachingFrame);ownedTeachingFrame.append(labels);}
 for(const label of labels.children){if(!ownedTeachingShifts.has(label)){const saved=styleRecord(label,['translate','--reader-label-shift-x','--reader-label-shift-y']);saved.marker=label.dataset.readerLabelShift;saved.nativeMarker=label.getAttribute('data-book-native-label-clearance');ownedTeachingShifts.set(label,saved);label.style.removeProperty('translate');label.style.removeProperty('--reader-label-shift-x');label.style.removeProperty('--reader-label-shift-y');delete label.dataset.readerLabelShift;}}
 for(const[name,value]of Object.entries({left:'0px',top:'0px',transform:`translate(${frame.left-scene.left}px,${frame.top-scene.top}px)`,width:frame.width+'px',height:frame.height+'px'}))setStyle(ownedTeachingFrame,name,value);
 if(parent===window){const menu=$('.position').getBoundingClientRect(),plate=wideArt.getBoundingClientRect();for(const label of labels.children){
  let old=null;try{old=JSON.parse(label.getAttribute('data-book-native-label-clearance'));}catch{}const actual=label.getBoundingClientRect(),r={left:actual.left-(old?.dx||0),right:actual.right-(old?.dx||0),top:actual.top-(old?.dy||0),bottom:actual.bottom-(old?.dy||0)};let plan=null;
  if(r.left<menu.right+4&&r.right>menu.left-4&&r.top<menu.bottom+4&&r.bottom>menu.top-4)for(const p of[{dx:menu.left-4-r.right,dy:0},{dx:0,dy:menu.bottom+4-r.top}]){const moved={left:r.left+p.dx,right:r.right+p.dx,top:r.top+p.dy,bottom:r.bottom+p.dy};if(Math.hypot(p.dx,p.dy)>64||moved.left<frame.left||moved.right>frame.right||moved.top<frame.top||moved.bottom>frame.bottom)continue;const blocked=bookSceneRows('criticalRegions').some(row=>!row.allowedLabels?.includes(label.dataset.overlayId)&&arrowContact(moved,row.polygon.map(([x,y])=>[plate.left+x/100*plate.width,plate.top+y/100*plate.height]),0));if(!blocked){plan=p;break;}}
  if(plan){const s=getComputedStyle(label),marker=JSON.stringify({schema:1,scene:pages[current].scene,lang:activeLang,...plan,baselineRect:[r.left,r.top,r.right,r.bottom],baselineFont:{fontFamily:s.fontFamily,fontSize:s.fontSize,fontWeight:s.fontWeight,lineHeight:s.lineHeight,letterSpacing:s.letterSpacing},source:{x:label.style.getPropertyValue('--overlay-x'),y:label.style.getPropertyValue('--overlay-y'),font:label.style.getPropertyValue('--overlay-font')}});setStyle(label,'translate',plan.dx+'px '+plan.dy+'px','important');if(label.dataset.bookNativeLabelClearance!==marker)label.dataset.bookNativeLabelClearance=marker;}
  else if(old){label.style.removeProperty('translate');label.removeAttribute('data-book-native-label-clearance');}
 }}
}
function clearWideArt(){
 wideArt.hidden=true;scenePanel.classList.remove('has-wide-art');document.body.classList.remove('ag-has-wide-art');renderSceneArtLabels(false);restoreOwnedTeachingFrame();restoreArrowClearance();restorePortraitClearance();restoreReadingLanes();scheduleBookLayout();
}
async function revealWideArt(){
 const request=wideRequest,source=currentWideKey;if(!layoutReady||wideLifecycleHidden||document.hidden||!source||wideArt.getAttribute('src')!==source||!wideArt.complete||!wideArt.naturalWidth)return;
 try{await wideArt.decode();}catch{if(request===wideRequest)clearWideArt();return;}
 if(request!==wideRequest||source!==currentWideKey||wideArt.getAttribute('src')!==source||wideLifecycleHidden||document.hidden)return;
 wideArt.hidden=false;scenePanel.classList.add('has-wide-art');document.body.classList.add('ag-has-wide-art');renderSceneArtLabels(true);scheduleBookLayout();
}
function syncWideArtForCurrentImage(image){
 currentWideImage=image||'';currentWideKey=image?i18n.getWideSrc(image):'';wideRequest++;wideArt.dataset.wideScale=String(i18n.getWideScale(image));
 if(!currentWideKey){clearWideArt();return;}
 if(wideArt.getAttribute('src')!==currentWideKey){clearWideArt();wideArt.src=currentWideKey;}else if(wideArt.complete&&wideArt.naturalWidth>0)revealWideArt();else clearWideArt();
}
function queueArtworkGeometry(){scheduleBookLayout();}
function queueDocumentControlSpace(){scheduleBookLayout();}
function scheduleBookLayout(){if(layoutQueued||wideLifecycleHidden)return;layoutQueued=true;requestAnimationFrame(()=>{layoutQueued=false;if(wideLifecycleHidden)return;syncWideArtGeometry();renderSceneArtLabels(derivedArtworkVisible());syncOwnedTeachingFrame();syncArrowClearance();syncPortraitClearance();syncReadingLanes();syncSummaryReadingCard();});}
wideArt.addEventListener('load',revealWideArt);wideArt.addEventListener('error',clearWideArt);$('#art').addEventListener('load',scheduleBookLayout);
const geometryObserver=new ResizeObserver(scheduleBookLayout);for(const element of[$('#art-frame'),$('#caption-sizer'),$('.scripture'),$('#outside-labels')])geometryObserver.observe(element);
window.addEventListener('resize',()=>{layoutArtwork();scheduleBookLayout();});window.visualViewport?.addEventListener('resize',scheduleBookLayout);window.visualViewport?.addEventListener('scroll',scheduleBookLayout);
document.fonts.ready.then(()=>{fontRevision++;scheduleBookLayout();});document.fonts.addEventListener('loadingdone',()=>{fontRevision++;scheduleBookLayout();});
window.addEventListener('pagehide',()=>{wideLifecycleHidden=true;wideRequest++;clearWideArt();restoreArrowClearance();restoreSummaryReadingCard();disconnectParentControls();});
window.addEventListener('pageshow',()=>{wideLifecycleHidden=false;syncWideArtForCurrentImage(pages[current]?.image);watchParentControls();scheduleBookLayout();});
document.addEventListener('visibilitychange',()=>{if(document.hidden){restoreReadingLanes();restoreOwnedTeachingFrame();restoreArrowClearance();restorePortraitClearance();restoreSummaryReadingCard();}else{revealWideArt();scheduleBookLayout();}});
fetch('art-layout.json?v=five-roots-powers-wide-1').then(response=>{if(!response.ok)throw Error('Art layout '+response.status);return response.json();}).then(value=>{if(value.schema!==1||value.coordinateBasis!=='wide-percent')throw Error('Invalid artwork layout');artLayout=value;window.FIVE_ROOTS_POWERS_ART_LAYOUT=value;layoutReady=true;layoutRevision++;labelSignature='';revealWideArt();scheduleBookLayout();}).catch(error=>{document.documentElement.dataset.bookArtLayoutError=String(error);layoutReady=false;clearWideArt();});
// Save and restore only the declarations this book owns, including priorities.
function styleRecord(element,names){const expanded=names.flatMap(name=>name==='border-radius'?['border-top-left-radius','border-top-right-radius','border-bottom-right-radius','border-bottom-left-radius']:name);return{hadStyle:element.hasAttribute('style'),values:new Map(expanded.map(name=>[name,{value:element.style.getPropertyValue(name),priority:element.style.getPropertyPriority(name)}]))};}
function restoreStyleRecord(element,saved){for(const[name,value]of saved.values){if(value.value)element.style.setProperty(name,value.value,value.priority);else element.style.removeProperty(name);}if(!saved.hadStyle&&!element.style.length)element.removeAttribute('style');}
// Preserve the original side, font and hit area. A plate first moves locally;
// only an obstructed plate with no clear slot becomes original-font text paint.
const arrowOwners=new Map(),arrowBaselines=new Map();
function restoreArrowClearance(element){for(const[e,saved]of [...arrowOwners]){if(element&&e!==element)continue;if(saved.glyphStyles)restoreStyleRecord(saved.glyph,saved.glyphStyles);if(saved.titleStyles)restoreStyleRecord(saved.title,saved.titleStyles);restoreStyleRecord(e,saved.styles);if(saved.marker===null)e.removeAttribute(saved.markerAttribute);else e.setAttribute(saved.markerAttribute,saved.marker);arrowOwners.delete(e);}}
function arrowContact(box,polygon,gap=1){
 const b={left:box.left-gap,right:box.right+gap,top:box.top-gap,bottom:box.bottom+gap};
 const inside=(x,y)=>{let hit=false;for(let i=0,j=polygon.length-1;i<polygon.length;j=i++){const a=polygon[i],c=polygon[j];if((a[1]>y)!==(c[1]>y)&&x<(c[0]-a[0])*(y-a[1])/(c[1]-a[1])+a[0])hit=!hit;}return hit;};
 if(polygon.some(([x,y])=>x>=b.left&&x<=b.right&&y>=b.top&&y<=b.bottom))return true;
 const corners=[[b.left,b.top],[b.right,b.top],[b.right,b.bottom],[b.left,b.bottom]];if(corners.some(([x,y])=>inside(x,y)))return true;
 const cross=(a,c,d)=>(c[0]-a[0])*(d[1]-a[1])-(c[1]-a[1])*(d[0]-a[0]);
 for(let i=0;i<polygon.length;i++)for(let j=0;j<4;j++){const a=polygon[i],c=polygon[(i+1)%polygon.length],d=corners[j],e=corners[(j+1)%4];if(cross(a,c,d)*cross(a,c,e)<0&&cross(d,e,a)*cross(d,e,c)<0)return true;}return false;
}
function arrowGlyphPaint(element,doc,view){
 const result=[],walker=doc.createTreeWalker(element,NodeFilter.SHOW_TEXT),canvas=doc.createElement('canvas').getContext('2d');
 while(walker.nextNode()){
  const node=walker.currentNode;if(!node.data.trim())continue;let shown=true;for(let e=node.parentElement;e&&e!==element.parentElement;e=e.parentElement)if(!visible(e,view)){shown=false;break;}if(!shown)continue;
  const s=view.getComputedStyle(node.parentElement);canvas.font=[s.fontStyle,s.fontWeight,s.fontSize,s.fontFamily].join(' ');
  for(const part of new Intl.Segmenter(activeLang,{granularity:'grapheme'}).segment(node.data)){
   if(!part.segment.trim())continue;const range=doc.createRange();range.setStart(node,part.index);range.setEnd(node,part.index+part.segment.length);
   const key=[fontRevision,s.font,s.lineHeight,part.segment].join('|');let baseline=arrowBaselines.get(key);
   if(baseline===undefined){const probe=doc.createElement('span'),text=doc.createTextNode(part.segment),mark=doc.createElement('span');probe.style.cssText='position:fixed;left:-10000px;top:0;visibility:hidden;white-space:pre;padding:0;margin:0;border:0;display:inline-block';for(const k of['font-family','font-size','font-style','font-weight','font-stretch','font-variant','line-height','letter-spacing'])probe.style.setProperty(k,s.getPropertyValue(k));mark.style.cssText='display:inline-block;width:0;height:0;vertical-align:baseline;padding:0;margin:0;border:0';probe.append(text,mark);doc.body.append(probe);const q=doc.createRange();q.selectNodeContents(text);baseline=mark.getBoundingClientRect().top-q.getBoundingClientRect().top;probe.remove();arrowBaselines.set(key,baseline);}
   const m=canvas.measureText(part.segment);for(const r of range.getClientRects())if(r.width&&r.height)result.push({left:r.left-m.actualBoundingBoxLeft-1,right:r.left+m.actualBoundingBoxRight+1,top:r.top+baseline-m.actualBoundingBoxAscent-1,bottom:r.top+baseline+m.actualBoundingBoxDescent+1});
  }
 }
 return result;
}
function syncArrowClearance(){
 if(innerWidth>innerHeight)restorePortraitClearance();
 if(!derivedArtworkVisible()||pureArt()||innerWidth<=innerHeight){restoreArrowClearance();return;}
 let doc=document,view=window,off={left:0,top:0};const embedded=parent!==window;try{if(embedded){doc=parent.document;view=parent;off=window.frameElement.getBoundingClientRect();}}catch{return;}
 const plate=wideArt.getBoundingClientRect(),guards=bookSceneRows('criticalRegions').map(row=>row.polygon.map(([x,y])=>[off.left+plate.left+x/100*plate.width,off.top+plate.top+y/100*plate.height]));
 const boxPoly=r=>[[r.left,r.top],[r.right,r.top],[r.right,r.bottom],[r.left,r.bottom]];
 for(const label of [...artSceneLabels.children,...$('#art-overlays').children])if(visible(label)){const r=label.getBoundingClientRect();guards.push(boxPoly({left:r.left+off.left,right:r.right+off.left,top:r.top+off.top,bottom:r.bottom+off.top}));}
 const selectors=embedded?['#ag-reader-back','#ag-reader-toc-btn','#ag-prev','#ag-next','#ag-auto-toggle','#ag-pure-toggle','#ag-pure-exit','.ag-scripture-cue']:['.top > a','.position','#previous','#next','.reading-links a:first-child','.reading-links a:last-child','#open-verse','#toggle-subtitles'];
 const insetProbe=doc.createElement('div');insetProbe.style.cssText='position:fixed;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)';doc.body.append(insetProbe);const insetStyle=view.getComputedStyle(insetProbe),safe={left:parseFloat(insetStyle.paddingLeft)||0,right:parseFloat(insetStyle.paddingRight)||0,top:parseFloat(insetStyle.paddingTop)||0,bottom:parseFloat(insetStyle.paddingBottom)||0};insetProbe.remove();
 const targets=(embedded?['ag-prev','ag-next']:['previous','next']).map(id=>({selector:'#'+id,arrow:true}));if(embedded)targets.push({selector:'#ag-reader-toc-btn',arrow:false});else targets.push({selector:'.reading-links a:first-child',arrow:false},{selector:'#toggle-subtitles',arrow:false});
 for(const {selector,arrow}of targets){
  const e=doc.querySelector(selector),id=e?.id||'source';if(!visible(e,view)||e.classList.contains('is-finish')||e.classList.contains('collection-reader-finish')||e.classList.contains('reader-restart')){restoreArrowClearance(e);continue;}
  const shared=embedded&&arrow?'--ag-'+(id==='ag-prev'?'prev':'next')+'-shift-y':null,live=shared?parseFloat(view.getComputedStyle(e).getPropertyValue(shared))||0:0;
  const other=selectors.flatMap(selector=>{const control=doc.querySelector(selector);return control!==e&&visible(control,view)?[control.getBoundingClientRect()]:[];});
  const key=JSON.stringify([current,view.innerWidth,view.innerHeight,plate.left,plate.top,plate.width,plate.height,layoutRevision,fontRevision,live,safe,guards,other.map(r=>[r.left,r.top,r.right,r.bottom]),e.textContent,e.className]),owned=arrowOwners.get(e);if(owned?.key===key&&(!owned.title||owned.title===e.querySelector('#ag-reader-book-title'))&&(!owned.glyph||owned.glyph===e.querySelector('.native-arrow-glyph')))continue;
  restoreArrowClearance(e);const r=e.getBoundingClientRect(),base={left:r.left,right:r.right,top:r.top-live,bottom:r.bottom-live},s=view.getComputedStyle(e),previous=id==='ag-prev'||id==='previous'||id==='source',direction=previous?-1:1,fixedSource=!arrow&&id==='source',markerAttribute=arrow?'data-book-arrow-clearance':'data-book-control-clearance';
  const baselineFont={family:s.fontFamily,size:s.fontSize,weight:s.fontWeight,lineHeight:s.lineHeight,style:s.fontStyle,stretch:s.fontStretch,variant:s.fontVariant,features:s.fontFeatureSettings,kerning:s.fontKerning,spacing:s.letterSpacing},baselinePadding=[s.paddingTop,s.paddingRight,s.paddingBottom,s.paddingLeft];
  const displaced=(b,dx,dy)=>({...b,left:b.left+dx,right:b.right+dx,top:b.top+dy,bottom:b.bottom+dy}),inside=b=>b.left>=safe.left&&b.right<=view.innerWidth-safe.right&&b.top>=Math.max(4,safe.top)&&b.bottom<=view.innerHeight-Math.max(4,safe.bottom)&&(previous?b.right<=view.innerWidth/2:b.left>=view.innerWidth/2);
  const free=(boxes,p,gap=1)=>boxes.every(b=>!guards.some(poly=>arrowContact(displaced(b,p.dx,p.dy),poly,gap))),hitFree=p=>other.every(b=>!arrowContact(displaced(base,p.dx,p.dy),boxPoly(b),0));
  if(free([base],{dx:0,dy:0})&&hitFree({dx:0,dy:0}))continue;
  const xs=fixedSource?[0]:[...new Set([...Array.from({length:129},(_,i)=>i-64),...other.flatMap(b=>[b.left-base.right-.25,b.right-base.left+.25])])].filter(x=>Math.abs(x)<=64),candidates=[];for(const x of xs)for(let y=fixedSource?0:-64;y<=(fixedSource?0:64);y++)if(x*x+y*y<=4096){const p={dx:x,dy:y};if(inside(displaced(base,p.dx,p.dy)))candidates.push(p);}candidates.sort((a,b)=>Math.hypot(a.dx,a.dy)-Math.hypot(b.dx,b.dy)||Math.abs(a.dx)-Math.abs(b.dx)||direction*(b.dx-a.dx)||a.dy-b.dy);
  let mode='filled',alignment='original',glyphLayout='original',position=candidates.find(p=>hitFree(p)&&free([base],p)),glyphs=[],title=null,titleStyles=null,glyph=null,glyphStyles=null;
  const alignNames=['text-align','justify-content','justify-items','align-items','flex-direction','gap','white-space','height','padding-left','padding-right'],alignStyles=styleRecord(e,alignNames);
  if(!position){mode='text-only';glyphs=arrowGlyphPaint(e,doc,view).map(b=>displaced(b,0,-live));position=candidates.find(p=>hitFree(p)&&glyphs.length&&free(glyphs,p,0));}
  if(!position){
   // Move only the glyph within the original target. Preserve its font and the
   // original summed padding so the target retains exactly its original size.
   alignment='outer-edge';const padding=(parseFloat(s.paddingLeft)||0)+(parseFloat(s.paddingRight)||0);for(const[name,value]of Object.entries({'text-align':previous?'left':'right','justify-content':embedded?(previous?'start':'end'):'center','justify-items':previous?'start':'end',...(!embedded?{'align-items':previous?'start':'end'}:{}),'padding-left':previous?'0px':padding+'px','padding-right':previous?padding+'px':'0px'}))setStyle(e,name,value,'important');
   if(!embedded&&arrow&&(glyph=e.querySelector('.native-arrow-glyph'))){glyphStyles=styleRecord(glyph,['width','min-width','text-align']);for(const[name,value]of Object.entries({width:'14px','min-width':'0px','text-align':'center'}))setStyle(glyph,name,value,'important');}
   const aligned=e.getBoundingClientRect();if(Math.abs(aligned.width-r.width)<.1&&Math.abs(aligned.height-r.height)<.1){glyphs=arrowGlyphPaint(e,doc,view).map(b=>displaced(b,0,-live));position=candidates.find(p=>hitFree(p)&&glyphs.length&&free(glyphs,p,0));}
   if(!position){if(glyphStyles)restoreStyleRecord(glyph,glyphStyles);glyphStyles=null;restoreStyleRecord(e,alignStyles);alignment='original';}
  }
  const paint=mode==='text-only'?{'background-color':'transparent','background-image':'none','border-top-color':'transparent','border-right-color':'transparent','border-bottom-color':'transparent','border-left-color':'transparent','box-shadow':'none','filter':'none','backdrop-filter':'none','-webkit-backdrop-filter':'none','transition-property':'none','text-shadow':'-1px 0 0 rgba(0,0,0,.98),1px 0 0 rgba(0,0,0,.98),0 -1px 0 rgba(0,0,0,.98),0 1px 0 rgba(0,0,0,.98)'}:{};
  if(position&&mode==='text-only'&&id==='ag-reader-toc-btn'&&(title=e.querySelector('#ag-reader-book-title'))){titleStyles=styleRecord(title,['overflow-x','overflow-y']);setStyle(title,'overflow-x','visible','important');setStyle(title,'overflow-y','visible','important');}
  const styles=styleRecord(e,['translate',...Object.keys(paint)]);for(const[name,value]of alignStyles.values)styles.values.set(name,value);styles.hadStyle=alignStyles.hadStyle;const saved={styles,title,titleStyles,glyph,glyphStyles,markerAttribute,marker:e.getAttribute(markerAttribute),key};arrowOwners.set(e,saved);
  if(position){setStyle(e,'translate',shared?`${position.dx}px calc(${position.dy}px - var(${shared},0px))`:`${position.dx}px ${position.dy}px`);for(const[name,value]of Object.entries(paint))setStyle(e,name,value,'important');}
  e.setAttribute(markerAttribute,JSON.stringify({schema:1,mode,alignment,glyphLayout,scene:pages[current].scene,lang:activeLang,dx:position?.dx??0,dy:position?.dy??0,baselineRect:[base.left,base.top,base.right,base.bottom],baselineFont,baselinePadding,outlineCSS:mode==='text-only'?1:0,glyphs:glyphs.map(b=>displaced(b,position?.dx||0,position?.dy||0)),...(!position?{unresolved:true}:{})}));
 }
}
// Portrait has real empty document space below the complete picture. Keep the
// original arrow targets there instead of placing their plates over the image.
const portraitControls=new Map();
function restorePortraitClearance(){for(const[e,saved]of portraitControls){restoreStyleRecord(e,saved.styles);if(saved.marker===null)e.removeAttribute('data-book-portrait-clearance');else e.setAttribute('data-book-portrait-clearance',saved.marker);}portraitControls.clear();}
function syncPortraitClearance(){
 if(parent===window||innerWidth>innerHeight||!derivedArtworkVisible()||pureArt()){restorePortraitClearance();return;}
 let doc,view,off;try{doc=parent.document;view=parent;off=window.frameElement.getBoundingClientRect();}catch{return;}
 const art=wideArt.getBoundingClientRect(),image={left:art.left+off.left,right:art.right+off.left,top:art.top+off.top,bottom:art.bottom+off.top};
 const rect=e=>{const r=e.getBoundingClientRect();return{left:r.left,top:r.top,right:r.right,bottom:r.bottom};},overlap=(a,b)=>a.left<b.right+4&&a.right>b.left-4&&a.top<b.bottom+4&&a.bottom>b.top-4;
 const blockers=['#ag-reader-back','#ag-reader-toc-btn','#ag-auto-toggle','#ag-pure-toggle','.ag-scripture-cue','#ag-caption-content','#ag-scripture-preview'].flatMap(selector=>{const e=doc.querySelector(selector);return visible(e,view)?[rect(e)]:[];});
 const probe=doc.createElement('div');probe.style.cssText='position:fixed;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)';doc.body.append(probe);const ps=view.getComputedStyle(probe),safe={top:parseFloat(ps.paddingTop)||0,right:parseFloat(ps.paddingRight)||0,bottom:parseFloat(ps.paddingBottom)||0,left:parseFloat(ps.paddingLeft)||0};probe.remove();
 const key=JSON.stringify([current,view.innerWidth,view.innerHeight,image,blockers,safe,fontRevision]);if([...portraitControls.values()].length===2&&[...portraitControls.values()].every(s=>s.key===key))return;restorePortraitClearance();
 for(const id of['ag-prev','ag-next']){
  const e=doc.getElementById(id);if(!visible(e,view))continue;const r=rect(e),s=view.getComputedStyle(e),height=r.bottom-r.top,previous=id==='ag-prev';let plan=null;
  for(let y=Math.max(image.bottom+8,safe.top);y+height<=view.innerHeight-safe.bottom-4;y+=2){const b={...r,top:y,bottom:y+height};if(b.left>=safe.left&&b.right<=view.innerWidth-safe.right&&(previous?b.right<=view.innerWidth/2:b.left>=view.innerWidth/2)&&!blockers.some(q=>overlap(b,q))){plan=b;break;}}
  const saved={styles:styleRecord(e,['position','top','bottom','transform','translate']),marker:e.getAttribute('data-book-portrait-clearance'),key};portraitControls.set(e,saved);
  if(plan)for(const[name,value]of Object.entries({position:'fixed',top:plan.top+'px',bottom:'auto',transform:'none',translate:'none'}))setStyle(e,name,value,'important');
  e.dataset.bookPortraitClearance=JSON.stringify({schema:1,scene:pages[current].scene,lang:activeLang,baselineRect:[r.left,r.top,r.right,r.bottom],baselineFont:{family:s.fontFamily,size:s.fontSize,weight:s.fontWeight,lineHeight:s.lineHeight,style:s.fontStyle,stretch:s.fontStretch,variant:s.fontVariant,features:s.fontFeatureSettings,kerning:s.fontKerning,spacing:s.letterSpacing},baselinePadding:[s.paddingTop,s.paddingRight,s.paddingBottom,s.paddingLeft],rect:plan?[plan.left,plan.top,plan.right,plan.bottom]:[r.left,r.top,r.right,r.bottom],...(!plan?{unresolved:true}:{})});
 }
}
const ownedLanes=new Map(),unresolvedLaneHosts=new Set();
function restoreLane(role){const saved=ownedLanes.get(role);if(!saved)return;restoreStyleRecord(saved.host,saved.styles);if(saved.bandStyles)restoreStyleRecord(saved.band,saved.bandStyles);if(saved.tabindex===null)saved.host.removeAttribute('tabindex');else saved.host.setAttribute('tabindex',saved.tabindex);saved.host.removeEventListener('keydown',retainReadingKeys);delete saved.host.dataset.bookReadingLane;ownedLanes.delete(role);}
function restoreReadingLanes(){for(const role of [...ownedLanes.keys()])restoreLane(role);for(const host of unresolvedLaneHosts)delete host.dataset.bookReadingLane;unresolvedLaneHosts.clear();}
function retainReadingKeys(event){if(['PageUp','PageDown'].includes(event.key))event.stopPropagation();}
function spanAcrossBand(poly,top,bottom){const xs=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length];if(a[1]>=top&&a[1]<=bottom)xs.push(a[0]);for(const y of[top,bottom])if((a[1]<=y&&b[1]>=y||b[1]<=y&&a[1]>=y)&&a[1]!==b[1])xs.push(a[0]+(y-a[1])*(b[0]-a[0])/(b[1]-a[1]));}return xs.length?[Math.min(...xs),Math.max(...xs)]:null;}
function visible(element,view=window){return element&&!element.hidden&&element.getClientRects().length&&view.getComputedStyle(element).visibility!=='hidden'&&view.getComputedStyle(element).display!=='none';}
function syncReadingLanes(){
 let doc=document,view=window,offset={left:0,top:0};const embedded=parent!==window;
 try{if(embedded){doc=parent.document;view=parent;offset=window.frameElement.getBoundingClientRect();}}catch{return;}
 if(!derivedArtworkVisible()||pureArt()||innerWidth<=innerHeight||$('.page').classList.contains('reader-subtitles-hidden')){restoreReadingLanes();return;}
 const plate=wideArt.getBoundingClientRect(),polygons=bookSceneRows('criticalRegions').map(row=>row.polygon?.map(([x,y])=>[offset.left+plate.left+x/100*plate.width,offset.top+plate.top+y/100*plate.height])).filter(Boolean);
 const labels=[...$('#art-overlays').children,...artSceneLabels.children].filter(element=>visible(element)).map(element=>{const r=element.getBoundingClientRect();return{left:r.left+offset.left,right:r.right+offset.left,top:r.top+offset.top,bottom:r.bottom+offset.top};});
 const controlSelectors=embedded?['#ag-reader-back','#ag-reader-toc-btn','#ag-prev','#ag-next','#ag-auto-toggle','#ag-pure-toggle','#ag-pure-exit','.ag-scripture-cue']:['.top > a','.position','#previous','#next','.reading-links a:first-child','.reading-links a:last-child','#open-verse','#toggle-subtitles'];
 const controls=controlSelectors.flatMap(selector=>{const element=doc.querySelector(selector);return visible(element,view)&&selector!=='#ag-scripture-band'?[element.getBoundingClientRect()]:[];});
 for(const role of['caption','scripture']){
  const host=embedded?doc.getElementById(role==='caption'?'ag-caption-content':'ag-scripture-preview'):$(role==='caption'?'#caption':'#verse');
  const band=embedded?doc.getElementById(role==='caption'?'ag-caption-band':'ag-scripture-band'):host;
  if(!visible(host,view)){restoreLane(role);continue;}
  const key=JSON.stringify([current,role,host.textContent,innerWidth,innerHeight,plate.left,plate.top,plate.width,plate.height,layoutRevision,fontRevision,controls.map(r=>[r.left,r.top,r.right,r.bottom]),labels]);
  const previous=ownedLanes.get(role);if(previous?.host===host&&previous.key===key)continue;
  const scroll=previous?.host===host&&previous.page===current?host.scrollTop:0;restoreLane(role);if(unresolvedLaneHosts.has(host)){delete host.dataset.bookReadingLane;unresolvedLaneHosts.delete(host);}
  const style=view.getComputedStyle(host.querySelector(role==='caption'?'p':'.source-quotation')||host),hostStyle=view.getComputedStyle(host),line=parseFloat(style.lineHeight)||parseFloat(style.fontSize)*1.4;
  const blockExtras=['paddingTop','paddingBottom','borderTopWidth','borderBottomWidth'].reduce((sum,name)=>sum+(parseFloat(hostStyle[name])||0),0);
  const top=role==='caption'?Math.max(8,offset.top+plate.top):Math.max(8,offset.top+plate.top+plate.height*.55),bottom=role==='caption'?Math.min(view.innerHeight-8,offset.top+plate.top+plate.height*.38):view.innerHeight-8;
  const canvas=doc.createElement('canvas').getContext('2d');canvas.font=style.font;
  const words=host.textContent.match(/[\p{Script=Latin}\p{M}]+(?:[’'][\p{Script=Latin}\p{M}]+)*/gu)||[];
  const wrapsAnywhere=[style.overflowWrap,hostStyle.overflowWrap].includes('anywhere')||style.wordBreak==='break-all';const minimum=Math.max(88,...(wrapsAnywhere?[]:words.map(word=>canvas.measureText(word).width+12)));
  const maximumRows=3,candidates=[];
  for(let rows=1;rows<=maximumRows;rows++){
   const height=rows*line+blockExtras+4;
   for(let y=top;y+height<=bottom+.1;y+=Math.max(3,line/2)){
    let intervals=[[12,view.innerWidth-12]];
    const cuts=[...labels,...controls].filter(r=>r.top<y+height+3&&r.bottom>y-3).map(r=>[r.left-4,r.right+4]);
    for(const poly of polygons){const span=spanAcrossBand(poly,y-3,y+height+3);if(span)cuts.push([span[0]-4,span[1]+4]);}
    for(const[a,b]of cuts)intervals=intervals.flatMap(([l,r])=>b<=l||a>=r?[[l,r]]:[[l,Math.min(a,r)],[Math.max(b,l),r]].filter(([x,z])=>z>x));
    for(const[l,r]of intervals)if(r-l>=minimum)candidates.push({left:l,top:y,width:r-l,maxHeight:height,rows,score:(r-l)*rows-(role==='caption'?(y-top)*5*rows:(bottom-y-height)*2)});
   }
  }
  candidates.sort((a,b)=>b.score-a.score||b.width-a.width);const plan=candidates[0];if(!plan){host.dataset.bookReadingLane=JSON.stringify({role,unresolved:true,minimum});unresolvedLaneHosts.add(host);continue;}
  const names=['position','left','right','top','bottom','width','max-width','height','min-height','max-height','margin-top','margin-right','margin-bottom','margin-left','padding-inline-start','padding-inline-end','padding-top','padding-bottom','box-sizing','display','white-space','overflow-x','overflow-y','overscroll-behavior-x','overscroll-behavior-y','pointer-events','background-color','background-image','border-radius'];
  const saved={host,band,styles:styleRecord(host,names),bandStyles:band!==host?styleRecord(band,['background-color','background-image']):null,tabindex:host.getAttribute('tabindex'),key,page:current};ownedLanes.set(role,saved);
  const values={position:'fixed',left:plan.left.toFixed(3)+'px',right:'auto',top:plan.top.toFixed(3)+'px',bottom:'auto',width:plan.width.toFixed(3)+'px','max-width':'none',height:'auto','min-height':'0px','max-height':plan.maxHeight.toFixed(3)+'px','margin-top':'0px','margin-right':'0px','margin-bottom':'0px','margin-left':'0px','padding-inline-start':'2px','padding-inline-end':'2px','padding-top':((parseFloat(hostStyle.paddingTop)||0)+2)+'px','padding-bottom':((parseFloat(hostStyle.paddingBottom)||0)+2)+'px','box-sizing':'border-box',display:'block','white-space':'normal','overflow-x':'hidden','overflow-y':'auto','overscroll-behavior-x':'contain','overscroll-behavior-y':'contain','pointer-events':'auto','background-color':'rgba(8,13,18,.78)','background-image':'none','border-radius':'4px'};
  for(const[name,value]of Object.entries(values))setStyle(host,name,value);if(band!==host){setStyle(band,'background-image','none');setStyle(band,'background-color','transparent');}
  host.tabIndex=0;host.addEventListener('keydown',retainReadingKeys);host.scrollTop=scroll;host.dataset.bookReadingLane=JSON.stringify({role,...plan,fullText:true});
 }
}
let summaryCardOwner=null;
function restoreSummaryReadingCard(){if(!summaryCardOwner)return;const {styles,attributes}=summaryCardOwner;restoreStyleRecord(scenePanel,styles);for(const[name,value]of attributes){if(value===null)scenePanel.removeAttribute(name);else scenePanel.setAttribute(name,value);}scenePanel.removeAttribute('data-summary-reading-card');summaryCardOwner=null;}
function syncSummaryReadingCard(){
 if(!pages[current]?.textSummary||parent===window||wideLifecycleHidden||document.hidden){restoreSummaryReadingCard();return;}
 let doc;try{doc=parent.document;}catch{return;}
 const probe=doc.createElement('div');probe.style.cssText='position:fixed;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)';doc.body.append(probe);const safe=parent.getComputedStyle(probe);
 let top=Math.max(12,(parseFloat(safe.paddingTop)||0)+12),bottom=Math.max(12,(parseFloat(safe.paddingBottom)||0)+12),left=Math.max(16,(parseFloat(safe.paddingLeft)||0)+12),right=Math.max(16,(parseFloat(safe.paddingRight)||0)+12);probe.remove();
 for(const id of['ag-reader-back','ag-reader-toc-btn','ag-prev','ag-next','ag-auto-toggle','ag-pure-toggle','ag-pure-exit']){
  const element=doc.getElementById(id);if(!visible(element,parent))continue;const r=element.getBoundingClientRect();
  if(['ag-reader-back','ag-reader-toc-btn'].includes(id))top=Math.max(top,r.bottom+12);
  else if(['ag-auto-toggle','ag-pure-toggle','ag-pure-exit'].includes(id)||element.classList.contains('is-finish'))bottom=Math.max(bottom,innerHeight-r.top+12);
  else if(r.left<innerWidth/2)left=Math.max(left,r.right+12);else right=Math.max(right,innerWidth-r.left+12);
 }
 if(!summaryCardOwner)summaryCardOwner={styles:styleRecord(scenePanel,['--summary-card-top','--summary-card-left','--summary-card-width','--summary-card-height']),attributes:['tabindex','role','aria-label'].map(name=>[name,scenePanel.getAttribute(name)])};
 if(!scenePanel.hasAttribute('data-summary-reading-card'))scenePanel.dataset.summaryReadingCard='';for(const[name,value]of[['--summary-card-top',top],['--summary-card-left',left],['--summary-card-width',Math.max(80,innerWidth-left-right)],['--summary-card-height',Math.max(80,innerHeight-top-bottom)]])setStyle(scenePanel,name,value+'px');
 if(scenePanel.getAttribute('tabindex')!=='0')scenePanel.tabIndex=0;if(scenePanel.getAttribute('role')!=='region')scenePanel.setAttribute('role','region');if(scenePanel.getAttribute('aria-label')!==uiText.textAria)scenePanel.setAttribute('aria-label',uiText.textAria);
}
window.addEventListener('keydown',event=>{if(['PageUp','PageDown'].includes(event.key)&&pages[current]?.textSummary&&scenePanel.contains(event.target)&&scenePanel.contains(document.activeElement))event.stopImmediatePropagation();},true);
const parentControlObservers=[];
function disconnectParentControls(){for(const observer of parentControlObservers)observer.disconnect();parentControlObservers.length=0;}
function watchParentControls(){
 disconnectParentControls();if(parent===window)return;
 try{for(const id of['ag-caption-band','ag-caption-content','ag-scripture-band','ag-scripture-preview','ag-reader-back','ag-reader-toc-btn','ag-prev','ag-next','ag-auto-toggle','ag-pure-toggle','ag-pure-exit']){const element=parent.document.getElementById(id);if(!element)continue;const resize=new ResizeObserver(scheduleBookLayout);resize.observe(element);parentControlObservers.push(resize);const mutation=new MutationObserver(scheduleBookLayout);mutation.observe(element,{attributes:true,attributeFilter:['hidden','class','aria-pressed'],childList:true,subtree:true,characterData:true});parentControlObservers.push(mutation);}const pureObserver=new MutationObserver(scheduleBookLayout);pureObserver.observe(parent.document.body,{attributes:true,attributeFilter:['data-pure']});parentControlObservers.push(pureObserver);const onFont=()=>{fontRevision++;scheduleBookLayout();};parent.document.fonts.addEventListener('loadingdone',onFont);parentControlObservers.push({disconnect:()=>parent.document.fonts.removeEventListener('loadingdone',onFont)});}catch{}
}
watchParentControls();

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
    const text=paragraph.textContent,matches=[...text.matchAll(/関西パーリ語実習会|東京大学\s*SAT(?:\s*大正新脩大蔵経)?|University of Tokyo SAT Daizōkyō Text Database|SuttaCentral|Bhikkhu Sujato/g)];
    if(!matches.length)continue;paragraph.replaceChildren();let start=0;
    for(const match of matches){paragraph.append(text.slice(start,match.index));const link=document.createElement('a');link.className='editorial-source-link';link.textContent=match[0];setSourceURL(link,/東京大学|University of Tokyo SAT/.test(match[0])?'https://21dzk.l.u-tokyo.ac.jp/SAT/':source);paragraph.append(link);start=match.index+match[0].length;}
    paragraph.append(text.slice(start));
  }
}

/* BOOK_LANGUAGE_UI */
function syncSharedUIText(){
  const next=$('#next'),restart=next.classList.contains('reader-restart')||next.classList.contains('restart');
  const text=restart?uiText.restart:uiText.next;
  if(next.getAttribute('aria-label')!==text)next.setAttribute('aria-label',text);
  if(next.title!==text)next.title=text;
  const span=next.querySelector('.portrait-label');if(span&&span.textContent!==text+' ')span.textContent=text+' ';
  const toggle=$('#toggle-subtitles');if(toggle){const label=toggle.getAttribute('aria-expanded')==='false'?uiText.openSubtitles:uiText.closeSubtitles;if(toggle.textContent!==label)toggle.textContent=label;}
  for(const[element,key]of[[scenePanel,'textAria'],[$('#caption'),'captionAria'],[$('.verse-body'),'verseAria']])if(element?.hasAttribute('aria-label')&&element.getAttribute('aria-label')!==uiText[key])element.setAttribute('aria-label',uiText[key]);
}
function initializeLanguageUI(){
  document.title=uiText.docTitle;
  for(const[selector,key]of[['main.reader > h1','h1'],['.top .portrait-label','backPortrait'],['.top .landscape-only','backLandscape'],['.top > span','brand'],['.contents-label','contents'],['#open-verse','openVerse'],['#verse-title','openVerse'],['#verse-dialog button[type="submit"]','close'],['#image-title','imageTitle'],['#image-dialog button[type="submit"]','close'],['#source-link','sourceLink'],['#dialog-source','sourceLink'],['.reading-links a:first-child','readOriginal'],['.reading-links a:last-child','backMap'],['#hint','hint']])if($(selector))$(selector).textContent=uiText[key];
  $('#previous .portrait-label').textContent=' '+uiText.prev;$('#next .portrait-label').textContent=uiText.next+' ';
  $('#previous').setAttribute('aria-label',uiText.prev);$('#next').setAttribute('aria-label',uiText.next);
  $('#previous').title=uiText.prev;$('#next').title=uiText.next;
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
new MutationObserver(()=>{mountStableReaderNodes();syncSharedUIText();scheduleBookLayout();}).observe($('.controls'),{childList:true,subtree:true,attributes:true,attributeFilter:['aria-expanded','aria-label','class']});
new MutationObserver(syncSharedUIText).observe(scenePanel,{subtree:true,attributes:true,attributeFilter:['aria-label']});
document.addEventListener('DOMContentLoaded',syncSharedUIText);

/* BOOK_BOOTSTRAP */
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
