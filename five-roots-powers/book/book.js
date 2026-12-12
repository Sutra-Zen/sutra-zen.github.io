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
    window.SutraZenWideArtwork.useGeometry($('#art'), item.image, item.dimensions);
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
  if(next){const wide=i18n.getWideSrc(next.image);if(wide)new Image().src=wide;}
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
 wideArt.hidden=true;scenePanel.classList.remove('has-wide-art');document.body.classList.remove('ag-has-wide-art');renderSceneArtLabels(false);restoreOwnedTeachingFrame();restorePortraitClearance();scheduleBookLayout();
}
async function revealWideArt(){
 const request=wideRequest,source=currentWideKey;if(!layoutReady||wideLifecycleHidden||document.hidden||!source||wideArt.getAttribute('src')!==source||!wideArt.complete||!wideArt.naturalWidth)return;
 try{await wideArt.decode();}catch{if(request===wideRequest)clearWideArt();return;}
 if(request!==wideRequest||source!==currentWideKey||wideArt.getAttribute('src')!==source||wideLifecycleHidden||document.hidden)return;
 wideArt.hidden=false;scenePanel.classList.add('has-wide-art');document.body.classList.add('ag-has-wide-art');renderSceneArtLabels(true);scheduleBookLayout();
}
function syncWideArtForCurrentImage(image){
 currentWideImage=image||'';currentWideKey=image?i18n.getWideSrc(image):'';wideRequest++;window.SutraZenWideArtwork.expect(wideArt,currentWideKey,{scene:scenePanel,lang:activeLang,retry:()=>syncWideArtForCurrentImage(currentWideImage)});wideArt.dataset.wideScale=String(i18n.getWideScale(image));
 if(!currentWideKey){clearWideArt();return;}
 if(wideArt.getAttribute('src')!==currentWideKey){clearWideArt();wideArt.src=currentWideKey;}else if(wideArt.complete&&wideArt.naturalWidth>0)revealWideArt();else clearWideArt();
}
function queueArtworkGeometry(){scheduleBookLayout();}
function queueDocumentControlSpace(){scheduleBookLayout();}
function scheduleBookLayout(){if(layoutQueued||wideLifecycleHidden)return;layoutQueued=true;requestAnimationFrame(()=>{layoutQueued=false;if(wideLifecycleHidden)return;syncWideArtGeometry();renderSceneArtLabels(derivedArtworkVisible());syncOwnedTeachingFrame();syncPortraitClearance();syncSummaryReadingCard();});}
wideArt.addEventListener('load',revealWideArt);wideArt.addEventListener('error',clearWideArt);$('#art').addEventListener('load',scheduleBookLayout);
const geometryObserver=new ResizeObserver(scheduleBookLayout);for(const element of[$('#art-frame'),$('#caption-sizer'),$('.scripture'),$('#outside-labels')])geometryObserver.observe(element);
window.addEventListener('resize',()=>{layoutArtwork();scheduleBookLayout();});window.visualViewport?.addEventListener('resize',scheduleBookLayout);window.visualViewport?.addEventListener('scroll',scheduleBookLayout);
document.fonts.ready.then(()=>{fontRevision++;scheduleBookLayout();});document.fonts.addEventListener('loadingdone',()=>{fontRevision++;scheduleBookLayout();});
window.addEventListener('pagehide',()=>{wideLifecycleHidden=true;wideRequest++;clearWideArt();restoreSummaryReadingCard();disconnectParentControls();});
window.addEventListener('pageshow',()=>{wideLifecycleHidden=false;syncWideArtForCurrentImage(pages[current]?.image);watchParentControls();scheduleBookLayout();});
document.addEventListener('visibilitychange',()=>{if(document.hidden){restoreOwnedTeachingFrame();restorePortraitClearance();restoreSummaryReadingCard();}else{revealWideArt();scheduleBookLayout();}});
fetch('art-layout.json?v=reader-corrections-20261212-1').then(response=>{if(!response.ok)throw Error('Art layout '+response.status);return response.json();}).then(value=>{if(value.schema!==1||value.coordinateBasis!=='wide-percent')throw Error('Invalid artwork layout');artLayout=value;window.FIVE_ROOTS_POWERS_ART_LAYOUT=value;layoutReady=true;layoutRevision++;labelSignature='';revealWideArt();scheduleBookLayout();}).catch(error=>{document.documentElement.dataset.bookArtLayoutError=String(error);layoutReady=false;clearWideArt();});
// Save and restore only the declarations this book owns, including priorities.
function styleRecord(element,names){const expanded=names.flatMap(name=>name==='border-radius'?['border-top-left-radius','border-top-right-radius','border-bottom-right-radius','border-bottom-left-radius']:name);return{hadStyle:element.hasAttribute('style'),values:new Map(expanded.map(name=>[name,{value:element.style.getPropertyValue(name),priority:element.style.getPropertyPriority(name)}]))};}
function restoreStyleRecord(element,saved){for(const[name,value]of saved.values){if(value.value)element.style.setProperty(name,value.value,value.priority);else element.style.removeProperty(name);}if(!saved.hadStyle&&!element.style.length)element.removeAttribute('style');}
function arrowContact(box,polygon,gap=1){
 const b={left:box.left-gap,right:box.right+gap,top:box.top-gap,bottom:box.bottom+gap};
 const inside=(x,y)=>{let hit=false;for(let i=0,j=polygon.length-1;i<polygon.length;j=i++){const a=polygon[i],c=polygon[j];if((a[1]>y)!==(c[1]>y)&&x<(c[0]-a[0])*(y-a[1])/(c[1]-a[1])+a[0])hit=!hit;}return hit;};
 if(polygon.some(([x,y])=>x>=b.left&&x<=b.right&&y>=b.top&&y<=b.bottom))return true;
 const corners=[[b.left,b.top],[b.right,b.top],[b.right,b.bottom],[b.left,b.bottom]];if(corners.some(([x,y])=>inside(x,y)))return true;
 const cross=(a,c,d)=>(c[0]-a[0])*(d[1]-a[1])-(c[1]-a[1])*(d[0]-a[0]);
 for(let i=0;i<polygon.length;i++)for(let j=0;j<4;j++){const a=polygon[i],c=polygon[(i+1)%polygon.length],d=corners[j],e=corners[(j+1)%4];if(cross(a,c,d)*cross(a,c,e)<0&&cross(d,e,a)*cross(d,e,c)<0)return true;}return false;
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
function visible(element,view=window){return element&&!element.hidden&&element.getClientRects().length&&view.getComputedStyle(element).visibility!=='hidden'&&view.getComputedStyle(element).display!=='none';}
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
initializeLanguageUI();
new MutationObserver(()=>{syncSharedUIText();scheduleBookLayout();}).observe($('.controls'),{childList:true,subtree:true,attributes:true,attributeFilter:['aria-expanded','aria-label','class']});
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
