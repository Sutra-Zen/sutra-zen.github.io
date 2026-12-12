// Match the other readers: caption above the complete artwork, scripture below.
const $ = selector => document.querySelector(selector);
const i18n=window.SEVEN_FACTORS_I18N;
const activeLang=i18n.resolveLang(),uiText=i18n.getUI(activeLang);
const pages=i18n.getLocalizedPages(BOOK.pages,activeLang);
if(pages.length!==12||pages.reduce((n,p)=>n+p.cues.length,0)!==36)throw new Error('Authored page/cue count changed.');
document.documentElement.lang=activeLang==='zh-Hant'?'zh-Hant-TW':activeLang;
const storageKey = 'sutrazen-seven-factors-page';
const sceneStarts = new Map(BOOK.scenes.map(scene => [scene.id, scene.start]));

let current = 0;
let cueIndex = 0;
function currentItem() {
  if (current === pages.length - 1 && cueIndex === pages[current].cues.length) return {...pages[current],id:'afterword',...i18n.getAfterword(activeLang)};
  return {...pages[current], ...pages[current].cues[cueIndex]};
}
const readingSteps = pages.flatMap((page, p) => page.cues.map((cue, c) => ({page:p, cue:c}))).concat({page:pages.length-1, cue:pages.at(-1).cues.length});
// Existing AG bookmark loader expects the flattened inverse map on the window.
// Keep the native 12-page/cue model, original storage keys and 37-step meaning.
window.readingSteps=readingSteps;
function readingPosition() { return readingSteps.findIndex(step => step.page === current && step.cue === cueIndex); }
function stepReading(delta) {
  const step = readingSteps[readingPosition() + delta];
  if (step) showPage(step.page, step.cue);
}
let measuredScene = null;
function paragraph(text) {
  const p = document.createElement('p'); p.textContent = text; return p;
}
function overlays(container, plan) {
  const localized=i18n.getLocalizedOverlays(plan.id,activeLang);
  container.replaceChildren(...(plan?.artOverlay || []).map((original,overlayIndex) => {
    const o={...original,...localized[overlayIndex]};
    const label = document.createElement('div');
    label.className='art-overlay';localizedElement(label,original.text);label.dataset.color=o.color;label.dataset.originalLabel=original.text;label.dataset.overlayId=plan.id+'-'+overlayIndex;
    if (o.mobileMode === 'outside_image_when_width_below_600px') label.dataset.smallHint = 'true';
    for (const [key, value] of Object.entries({
      '--overlay-x': o.x + '%', '--overlay-y': o.y + '%', '--overlay-width': o.width + '%',
      '--overlay-font': o.fontSizeCqw + 'cqw', '--label-color': o.color, '--label-align': o.textAlign, '--label-line-height': '1.15',
    })) label.style.setProperty(key, value);
    nativeTeachingStyles.set(label,Object.fromEntries(['--overlay-x','--overlay-y','--overlay-width','--overlay-font','--label-align'].map(name=>[name,label.style.getPropertyValue(name)])));
    return label;
  }));
}
function quoteSource(q){return q.href||q.sourceHref||q.sourceUrl||'../index.html#'+q.quoteId;}
function appendQuoteContent(host,quote){
  const body=document.createElement('blockquote');body.className='source-quotation';body.textContent=quote.text;host.append(body);
  appendComparisonNotes(host,quote);
}
function prepareVerseDialog(){
  const item=currentItem(),body=$('#dialog-verse');body.replaceChildren();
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

function showPage(index, wantedCue = 0) {
  if (!pages[index]) return;
  current = index;
  cueIndex = Math.max(0, Math.min(Number.isInteger(wantedCue) ? wantedCue : 0, pages[index].cues.length - (index === pages.length - 1 ? 0 : 1)));
  const item = currentItem();
  try { sessionStorage.setItem(storageKey + '-cue', JSON.stringify({page:current, cue:cueIndex})); } catch {}
  try { sessionStorage.setItem(storageKey, String(index)); } catch {}
  const url = new URL(location.href);
  url.searchParams.set('cue', String(cueIndex + 1));
  url.searchParams.set('scene', item.scene); url.searchParams.set('page', String(index + 1));
  history.replaceState(null, '', url);
  const plan = BOOK.scenes.find(s => s.id === item.scene);
  const page = $('.page'); page.dataset.scene = item.scene; page.dataset.paragraph = item.id; page.dataset.startSeconds = item.startSeconds; page.dataset.endSeconds = item.endSeconds;
  page.classList.toggle('afterword-scene', Boolean(item.afterword));
  page.classList.toggle('text-summary-scene', Boolean(item.textSummary));
  $('#page-title').textContent = item.title;
  $('#narration').replaceChildren(...item.lines.map(paragraph));
  $('#reader-note').hidden = true;
  $('#caption').hidden = Boolean(item.textSummary);
  $('#caption-sizer').hidden = Boolean(item.afterword || item.summary);
  if (measuredScene !== item.scene) {
    measuredScene = item.scene;
    $('#caption-sizer').replaceChildren(...pages[current].cues.map(p => {
      const wrapper = document.createElement('div'); wrapper.append(...p.lines.map(paragraph)); return wrapper;
    }));
  }
  $('#art-frame').hidden = !item.image;
  if (item.image) {
    window.SutraZenWideArtwork.useGeometry($('#art'), item.image, item.dimensions);
    $('#art').alt=i18n.getArtworkDescription(item.scene,activeLang,item.alt||plan.alt);
    $('#art-frame').style.setProperty('--art-ratio', item.dimensions.join(' / '));
    $('#art-frame').style.setProperty('--art-ratio-number', String(item.dimensions[0] / item.dimensions[1]));
  }
  overlays($('#art-overlays'), plan);
  syncWideArtForCurrentImage(item.image);
  SutraZenPanelFocus.update($('#art-frame'), $('#art'), PANEL_FOCUS.scenes[item.scene], cueIndex + 1);
  $('#summary-overlay').replaceChildren(...(plan?.summaryRows || []).map((text, i) => {
    const row = paragraph(text); row.className = 'summary-row'; row.style.top = (25 + 12 * i) + '%'; return row;
  }));
  $('#summary-text').replaceChildren(...(plan?.summaryRows || []).map(paragraph));
  renderScripture(item);
  renderSummary(item);
  if(item.afterword)appendAfterwordSources();
  $('.scripture').hidden = !item.quotes.length && !item.sourceNote && !item.context;
  $('.verse-body').scrollTop = 0;
  $('#source-link').hidden = !item.quotes.length;
  setSourceURL($('#source-link'),item.quotes.length?quoteSource(item.quotes[0]):null);
  $('.reading-links a').href='../index.html#'+(item.quotes[0]?.quoteId||'sources');
  prepareVerseDialog();
  $('#open-verse').hidden = !item.quotes.length;
  $('#previous').disabled = readingPosition() === 0; $('#next').disabled = readingPosition() === readingSteps.length - 1;
  $('#page-select').value = item.scene;
  $('#position-text').textContent=uiText.pagePos(readingPosition()+1,readingSteps.length)+(uiText.pageContext?' · '+uiText.pageContext(index+1,pages.length):'');
  $('.scene').scrollTop = 0;
  if (window.scrollY) window.scrollTo(0, 0);
  layoutArtwork();syncSharedUIText();scheduleBookLayout();
}
function layoutArtwork() {
  const scene = $('.scene');
  const caption = $('#caption-sizer').getBoundingClientRect().height;
  const scripture = $('.scripture').hidden ? 0 : $('.scripture').getBoundingClientRect().height;
  scene.style.setProperty('--caption-space', caption + 'px');
  scene.style.setProperty('--scripture-space', scripture + 'px');
  scene.style.setProperty('--image-space-height', Math.max(1, scene.clientHeight - caption - scripture) + 'px');
  $('#closing-shade').hidden = true; $('#summary-text').hidden = !currentItem().textSummary;
  const narrow = $('#art-frame').getBoundingClientRect().width < 600;
  $('#art-frame').classList.toggle('small-art', narrow);
  const hints = BOOK.scenes.find(s => s.id === pages[current].scene).artOverlay.filter(o => o.mobileMode === 'outside_image_when_width_below_600px');
  $('#outside-labels').hidden = !narrow || !hints.length || !pages[current].image;
  $('#outside-labels').textContent = hints.length ? uiText.outsidePrefix+hints.map(o=>i18n.getLabel(o.text,activeLang).text).join('／') : '';
  $('.page').classList.toggle('has-outside-labels', !$('#outside-labels').hidden);
  scene.style.setProperty('--hint-space', $('#outside-labels').getBoundingClientRect().height + 'px');
}
// New decoded plate, labels and focus panes stay in this book's coordinate frame.
const scenePanel=$('.scene'),wideArt=$('#wide-art'),artSceneLabels=$('#art-scene-labels'),wideFocus=$('#wide-panel-focus');
const nativeTeachingStyles=new WeakMap();
let artLayout={schema:1,coordinateBasis:'wide-percent',inscriptions:[],teaching:[]};
let layoutReady=false,layoutRevision=0,currentWideKey='',currentWideImage='',wideRequest=0,wideLifecycleHidden=false,layoutQueued=false,labelSignature='',focusSignature='',fontRevision=0;
const setStyle=(element,name,value,priority='')=>{if(element.style.getPropertyValue(name)!==value||element.style.getPropertyPriority(name)!==priority)element.style.setProperty(name,value,priority);};
const setHidden=(element,value)=>{if(element.hidden!==value)element.hidden=value;};
function bookSceneRows(key){return(artLayout[key]||[]).filter(row=>row.scene===pages[current]?.scene);}
function scaleForCurrent(){return Number(wideArt.dataset.wideScale)||i18n.getWideScale(currentWideImage);}
function widePointToNative(x){return 50+(x-50)*scaleForCurrent();}
function derivedArtworkVisible(){return!wideLifecycleHidden&&!document.hidden&&!wideArt.hidden&&wideArt.complete&&wideArt.naturalWidth>0&&Boolean(currentItem().image)&&scenePanel.classList.contains('has-wide-art');}
function applyTeachingArtLayout(shown){
 const rows=bookSceneRows('teaching'),scale=scaleForCurrent();
 for(const element of $('#art-overlays').children){
  const values={...nativeTeachingStyles.get(element)},row=rows.find(item=>item.id===element.dataset.overlayId),derived=shown&&Boolean(row?.box);
  if(derived){const plan={...row,...row.languages?.[activeLang]},[x,y,width]=plan.box;values['--overlay-x']=widePointToNative(x+width/2)+'%';values['--overlay-y']=(y+plan.box[3]/2)+'%';values['--overlay-width']=width*scale+'%';if(plan.align)values['--label-align']=plan.align;if(activeLang!=='zh-Hant'&&Number.isFinite(plan.fontSizeCqw))values['--overlay-font']=plan.fontSizeCqw+'cqw';}
  for(const[name,value]of Object.entries(values))setStyle(element,name,value);
  if(derived){if(element.dataset.teachingArtLayout!=='derived')element.dataset.teachingArtLayout='derived';}else if(element.hasAttribute('data-teaching-art-layout'))element.removeAttribute('data-teaching-art-layout');
 }
}
function renderSceneArtLabels(shown){
 applyTeachingArtLayout(shown);const signature=JSON.stringify([shown,currentWideImage,pages[current]?.scene,activeLang,layoutRevision]);if(signature===labelSignature)return;labelSignature=signature;
 const words=shown?i18n.getSceneArtLabels(currentWideImage,activeLang,artLayout):[],rows=bookSceneRows('inscriptions'),scale=scaleForCurrent();
 artSceneLabels.replaceChildren(...words.flatMap(word=>{const row=rows.find(item=>item.id===word.id);if(!row?.box)return[];const plan={...row,...row.languages?.[activeLang]},[x,y,width,height]=plan.box,label=document.createElement('span');label.className='scene-art-label scene-art-label--'+(plan.kind||'plain');label.dataset.artLabel=word.id;
  label.style.left=widePointToNative(x+width/2)+'%';label.style.top=(y+height/2)+'%';label.style.width=width*scale+'cqw';label.style.fontSize=(plan.fontSize||1.8)*scale+'cqw';if(plan.rot)label.style.setProperty('--rot',plan.rot+'deg');if(plan.color)label.style.color=plan.color;if(plan.align)label.style.textAlign=plan.align;if(plan.lineHeight)label.style.lineHeight=String(plan.lineHeight);if(word.html)label.innerHTML=word.html;else label.textContent=word.text;return[label];}));setHidden(artSceneLabels,!artSceneLabels.children.length);
}
function syncWideFocus(){
 const definition=PANEL_FOCUS.scenes[currentItem().scene],active=definition?.pages[cueIndex],shown=derivedArtworkVisible()&&Boolean(active);const signature=JSON.stringify([shown,active,currentItem().scene,layoutRevision]);if(signature===focusSignature)return;focusSignature=signature;setHidden(wideFocus,!shown);if(!shown){wideFocus.replaceChildren();delete wideFocus.dataset.activePanel;return;}
 wideFocus.dataset.activePanel=active;const authored=artLayout.panelFocus?.[currentItem().scene],scale=scaleForCurrent();
 const panels=definition.panels.map(panel=>{const custom=authored?.panels?.find?.(p=>p.id===panel.id);let box=custom?.box||authored?.[panel.id];if(!box){const left=(panel.x-50)/scale+50,right=(panel.x+panel.width-50)/scale+50;box=[panel.id==='left'?0:left,panel.y,panel.id==='left'?right:100-left,panel.height];}return{id:panel.id,box};});
 wideFocus.replaceChildren(...panels.map(({id,box})=>{const e=document.createElement('span');e.dataset.panel=id;e.className=id===active?'active':'';for(const[k,v]of Object.entries({left:box[0]+'%',top:box[1]+'%',width:box[2]+'%',height:box[3]+'%'}))e.style[k]=v;return e;}));
}
function syncWideArtGeometry(){
 if(!derivedArtworkVisible()||$('#art-frame').hidden)return;const frame=$('#art-frame').getBoundingClientRect(),scene=scenePanel.getBoundingClientRect();if(frame.width<1||frame.height<1)return;
 const values={'--wide-art-x':frame.left-scene.left+frame.width/2,'--wide-art-y':frame.top-scene.top+frame.height/2,'--wide-art-w':frame.width*scaleForCurrent(),'--wide-art-h':frame.height};for(const[name,value]of Object.entries(values)){setStyle(wideArt,name,value.toFixed(4)+'px');setStyle(wideFocus,name,value.toFixed(4)+'px');}
}
// S11/S12 are complete teaching diagrams. Their decoded plate, native central
// frame and relative labels move as one image; shared text bands and controls
// keep their ordinary layout. Reserves cover every cue in the scene.
let diagramArtOwner=null;
const diagramArtProperties=['--book-diagram-core-width','--book-diagram-wide-width','--book-diagram-height','--book-diagram-center-y'];
const diagramReserveCache=new Map();
const diagramTypography=['font-family','font-size','font-style','font-weight','font-stretch','font-variant','line-height','letter-spacing','word-spacing','white-space','word-break','overflow-wrap','text-wrap','hyphens','direction'];
function restoreDiagramArtPlacement(){
 if(!diagramArtOwner)return;
 restoreStyleRecord(scenePanel,diagramArtOwner.styles);
 if(diagramArtOwner.marker===null)scenePanel.removeAttribute('data-book-diagram-fit');else scenePanel.setAttribute('data-book-diagram-fit',diagramArtOwner.marker);
 diagramArtOwner=null;
}
function measureSceneCaption(doc,view,host,cues){
 const style=view.getComputedStyle(host),width=host.getBoundingClientRect().width,probe=doc.createElement('div');
 probe.className=host.className;probe.lang=doc.documentElement.lang;
 for(const name of diagramTypography)probe.style.setProperty(name,style.getPropertyValue(name));
 for(const name of['padding-top','padding-right','padding-bottom','padding-left','box-sizing'])probe.style.setProperty(name,style.getPropertyValue(name),'important');
 for(const[name,value]of Object.entries({position:'fixed',left:'-10000px',top:'0px',width:width+'px','max-width':'none',height:'auto','min-height':'0px','max-height':'none',overflow:'visible',visibility:'hidden','pointer-events':'none',margin:'0px',border:'0px'}))probe.style.setProperty(name,value,'important');
 host.parentElement.append(probe);let maximum=0;
 try{for(const cue of cues){probe.replaceChildren(...cue.lines.map(text=>{const p=doc.createElement('p');p.textContent=text;return p;}));const origin=probe.getBoundingClientRect().top,walker=doc.createTreeWalker(probe,NodeFilter.SHOW_TEXT);while(walker.nextNode()){if(!walker.currentNode.textContent.trim())continue;const range=doc.createRange();range.selectNodeContents(walker.currentNode);for(const r of range.getClientRects())maximum=Math.max(maximum,r.bottom-origin);}}}
 finally{probe.remove();}
 const cap=parseFloat(style.maxHeight);return Number.isFinite(cap)?Math.min(cap,maximum):maximum;
}
function firstSourceTextOffset(host){
 const doc=host.ownerDocument,walker=doc.createTreeWalker(host,NodeFilter.SHOW_TEXT),origin=host.getBoundingClientRect().top;let first=Infinity;
 while(walker.nextNode()){const node=walker.currentNode;if(!node.textContent.trim())continue;const style=doc.defaultView.getComputedStyle(node.parentElement);if(style.visibility==='hidden'||style.display==='none')continue;const range=doc.createRange();range.selectNodeContents(node);for(const r of range.getClientRects())first=Math.min(first,r.top);}
 return Number.isFinite(first)?Math.max(0,first-origin+host.scrollTop):0;
}
function diagramContentExtent(){
 const ys=bookSceneRows('criticalRegions').flatMap(row=>(row.polygon||[]).map(point=>point[1]/100));
 for(const row of bookSceneRows('inscriptions')){const plan={...row,...row.languages?.[activeLang]};for(const box of[row.paperBox,plan.box])if(box)ys.push(box[1]/100,(box[1]+box[3])/100);}
 const plate=wideArt.getBoundingClientRect(),nativeGlyphBounds=[];
 for(const label of $('#art-overlays').children){if(getComputedStyle(label).display==='none'||getComputedStyle(label).visibility==='hidden')continue;const shift=currentItem().scene==='S03'?(parseFloat(getComputedStyle(label).translate.split(' ')[1])||0):0,walker=document.createTreeWalker(label,NodeFilter.SHOW_TEXT);while(walker.nextNode()){if(!walker.currentNode.textContent.trim())continue;const range=document.createRange();range.selectNodeContents(walker.currentNode);for(const r of range.getClientRects()){const top=(r.top-shift-plate.top)/plate.height,bottom=(r.bottom-shift-plate.top)/plate.height;ys.push(top,bottom);nativeGlyphBounds.push([label.dataset.overlayId,top,bottom]);}}}
 return{top:Math.min(...ys),bottom:Math.max(...ys),nativeGlyphBounds};
}

function syncDiagramArtPlacement(){
 let doc=document,view=window,embedded=false;try{if(parent!==window){doc=parent.document;view=parent;embedded=true;}}catch{return;}
 const sceneId=currentItem().scene;
 // The complete Japanese candy term and ruby also need room below S03's
 // creature on short native screens; contain the same plate and labels together.
 const nativeHindrances=sceneId==='S03'&&!embedded&&activeLang==='ja'&&innerHeight<=520;
 const active=derivedArtworkVisible()&&(['S11','S12'].includes(sceneId)||nativeHindrances)&&innerWidth>innerHeight&&!pureArt()&&!$('.page').classList.contains('reader-subtitles-hidden');
 if(!active){restoreDiagramArtPlacement();return;}
 const caption=embedded?doc.getElementById('ag-caption-content'):$('#caption'),capBand=embedded?doc.getElementById('ag-caption-band'):caption;
 const band=embedded?doc.getElementById('ag-scripture-band'):$('.scripture'),preview=embedded?doc.getElementById('ag-scripture-preview'):$('#verse .source-quotation')||$('#verse');
 if(!caption||!capBand||!band||!preview||!caption.getBoundingClientRect().width){restoreDiagramArtPlacement();return;}
 const capStyle=view.getComputedStyle(caption),capBandStyle=view.getComputedStyle(capBand),footer=view.getComputedStyle(band),bodyStyle=view.getComputedStyle(preview),line=parseFloat(bodyStyle.lineHeight);
 if(!Number.isFinite(line)||line<=0){restoreDiagramArtPlacement();return;}
 const cue=embedded?doc.querySelector('.ag-scripture-cue'):null,cueHeight=cue?.getClientRects().length?cue.getBoundingClientRect().height:0;
 const rows=embedded?Math.min(3,Number.parseInt(bodyStyle.webkitLineClamp,10)||3):3;
 const footPadding=(parseFloat(footer.paddingTop)||0)+(parseFloat(footer.paddingBottom)||0),gap=embedded?(parseFloat(footer.rowGap)||0):0;
 const viewport=view.visualViewport,visible=viewport&&Math.abs(viewport.scale-1)<.01?{top:viewport.offsetTop,bottom:Math.min(view.innerHeight,viewport.offsetTop+viewport.height)}:{top:0,bottom:view.innerHeight};
 const key=JSON.stringify([sceneId,activeLang,layoutRevision,view.innerWidth,view.innerHeight,caption.getBoundingClientRect().width,fontRevision,visible,diagramTypography.map(name=>capStyle.getPropertyValue(name)),['paddingTop','paddingRight','paddingBottom','paddingLeft','maxHeight'].map(name=>capStyle[name]),['paddingTop','paddingBottom'].map(name=>capBandStyle[name]),capBand.getBoundingClientRect().top,line,rows,footPadding,cueHeight,gap,footer.maxHeight,...(nativeHindrances?[band.getBoundingClientRect().top]:[])]);
 let reserve=diagramReserveCache.get(key);
 if(!reserve){
  const captionInk=measureSceneCaption(doc,view,caption,pages[current].cues);
  const captionBottom=capBand.getBoundingClientRect().top+captionInk+(embedded?(parseFloat(capBandStyle.paddingTop)||0):0);
  const sourceHost=embedded?preview:$('.verse-body'),sourceStyle=view.getComputedStyle(sourceHost),hostCap=parseFloat(sourceStyle.maxHeight);
  const sourceHeight=Math.min(rows*line,Number.isFinite(hostCap)?hostCap:Infinity,embedded?Infinity:Math.max(0,view.innerHeight*.4-footPadding));
  // All six cues in each diagram use the same source heading. Preserve a
  // conservative zero offset if a future scene ever mixes heading formats.
  const headings=new Set(pages[current].cues.flatMap(cue=>cue.quotes.map(q=>q.source))),firstOffset=headings.size===1?firstSourceTextOffset(sourceHost):0;
  // Native teaching-label avoidance reserves the whole scripture band. S03
  // containment respects that same boundary, so ruby is not lifted onto candy.
  const sourceTop=nativeHindrances?band.getBoundingClientRect().top:view.innerHeight-(parseFloat(footer.paddingBottom)||0)-cueHeight-gap-sourceHeight+firstOffset;
  reserve={captionBottom,sourceTop,firstOffset,sourceHeight,content:diagramContentExtent()};diagramReserveCache.set(key,reserve);
 }
 const top=Math.max(visible.top,reserve.captionBottom)+6,bottom=Math.min(visible.bottom,reserve.sourceTop)-6,ratio=wideArt.naturalWidth/wideArt.naturalHeight;
 const a=reserve.content.top,b=reserve.content.bottom,start=visible.top,end=visible.bottom;
 if(!Number.isFinite(ratio)||ratio<=0||bottom<=top||!Number.isFinite(a)||!Number.isFinite(b)||b<=a){restoreDiagramArtPlacement();return;}
 // Maximize one coherent image subject to real text/important-object bounds.
 // Scenery may sit under the ordinary translucent bands; no critical polygon,
 // paper, native teaching glyph or part of the full plate leaves the viewport.
 const height=Math.min(view.innerWidth/ratio,end-start,(bottom-top)/(b-a),b>0?(bottom-start)/b:Infinity,a<1?(end-top)/(1-a):Infinity);
 const lower=Math.max(start,top-a*height),upper=Math.min(end-height,bottom-b*height);
 if(!Number.isFinite(height)||height<=0||lower>upper+.05){restoreDiagramArtPlacement();return;}
 const imageTop=Math.max(lower,Math.min((start+end-height)/2,upper)),wideWidth=height*ratio,coreWidth=wideWidth/scaleForCurrent(),center=imageTop+height/2;
 if(!diagramArtOwner)diagramArtOwner={styles:styleRecord(scenePanel,diagramArtProperties),marker:scenePanel.getAttribute('data-book-diagram-fit')};
 for(const[name,value]of[['--book-diagram-core-width',coreWidth],['--book-diagram-wide-width',wideWidth],['--book-diagram-height',height],['--book-diagram-center-y',center]])setStyle(scenePanel,name,value.toFixed(3)+'px');
 if(scenePanel.dataset.bookDiagramFit!==sceneId)scenePanel.dataset.bookDiagramFit=sceneId;
}

function clearWideArt(){restoreDiagramArtPlacement();setHidden(wideArt,true);scenePanel.classList.remove('has-wide-art');document.body.classList.remove('ag-has-wide-art');renderSceneArtLabels(false);syncWideFocus();restorePortraitClearance();scheduleBookLayout();}
async function revealWideArt(){const request=wideRequest,source=currentWideKey;if(!layoutReady||wideLifecycleHidden||document.hidden||!source||wideArt.getAttribute('src')!==source||!wideArt.complete||!wideArt.naturalWidth)return;try{await wideArt.decode();}catch{if(request===wideRequest)clearWideArt();return;}if(request!==wideRequest||source!==currentWideKey||wideArt.getAttribute('src')!==source||wideLifecycleHidden||document.hidden)return;setHidden(wideArt,false);scenePanel.classList.add('has-wide-art');document.body.classList.add('ag-has-wide-art');renderSceneArtLabels(true);syncWideFocus();scheduleBookLayout();}
function syncWideArtForCurrentImage(image){currentWideImage=image||'';currentWideKey=image?i18n.getWideSrc(image):'';wideRequest++;window.SutraZenWideArtwork.expect(wideArt,currentWideKey,{scene:scenePanel,lang:activeLang,retry:()=>syncWideArtForCurrentImage(currentWideImage)});wideArt.dataset.wideScale=String(image?i18n.getWideScale(image):1);if(!currentWideKey){clearWideArt();return;}if(wideArt.getAttribute('src')!==currentWideKey){clearWideArt();wideArt.src=currentWideKey;}else if(wideArt.complete&&wideArt.naturalWidth>0)revealWideArt();else clearWideArt();}
function scheduleBookLayout(){if(layoutQueued||wideLifecycleHidden)return;layoutQueued=true;requestAnimationFrame(()=>{layoutQueued=false;if(wideLifecycleHidden)return;syncDiagramArtPlacement();syncWideArtGeometry();renderSceneArtLabels(derivedArtworkVisible());syncWideFocus();syncPortraitClearance();syncSummaryReadingCard();});}
wideArt.addEventListener('load',revealWideArt);wideArt.addEventListener('error',clearWideArt);$('#art').addEventListener('load',scheduleBookLayout);
window.addEventListener('resize',scheduleBookLayout);window.visualViewport?.addEventListener('resize',scheduleBookLayout);window.visualViewport?.addEventListener('scroll',scheduleBookLayout);document.fonts.ready.then(scheduleBookLayout);document.fonts.addEventListener('loadingdone',()=>{fontRevision++;diagramReserveCache.clear();scheduleBookLayout();});
window.addEventListener('pagehide',()=>{wideLifecycleHidden=true;wideRequest++;clearWideArt();restoreSummaryReadingCard();disconnectParentControls();});
window.addEventListener('pageshow',()=>{wideLifecycleHidden=false;syncWideArtForCurrentImage(currentItem().image);watchParentControls();scheduleBookLayout();});
document.addEventListener('visibilitychange',()=>{if(document.hidden){clearWideArt();restoreSummaryReadingCard();}else{revealWideArt();scheduleBookLayout();}});
fetch('art-layout.json?v=reader-corrections-20261212-1').then(r=>{if(!r.ok)throw Error('Art layout '+r.status);return r.json();}).then(value=>{if(value.schema!==1||value.coordinateBasis!=='wide-percent')throw Error('Invalid artwork layout');artLayout=value;window.SEVEN_FACTORS_ART_LAYOUT=value;layoutReady=true;layoutRevision++;labelSignature='';focusSignature='';revealWideArt();scheduleBookLayout();}).catch(error=>{document.documentElement.dataset.bookArtLayoutError=String(error);layoutReady=false;clearWideArt();});
function appendAfterwordSources(){const sources=i18n.getAfterwordSources(activeLang);if(!sources.length)return;const section=document.createElement('section');section.className='editorial-sources';for(const row of sources){const p=document.createElement('p'),a=document.createElement('a');a.className='editorial-source-link';a.textContent=row.label;setSourceURL(a,row.href);p.append(a);section.append(p);}$('#summary-text').append(section);}

function pureArt(){try{return(parent===window?document:parent.document).body.dataset.pure==='true';}catch{return false;}}
function styleRecord(element,names){const expanded=names.flatMap(name=>name==='border-radius'?['border-top-left-radius','border-top-right-radius','border-bottom-right-radius','border-bottom-left-radius']:name);return{hadStyle:element.hasAttribute('style'),values:new Map(expanded.map(name=>[name,{value:element.style.getPropertyValue(name),priority:element.style.getPropertyPriority(name)}]))};}
function restoreStyleRecord(element,saved){for(const[name,value]of saved.values){if(value.value)element.style.setProperty(name,value.value,value.priority);else element.style.removeProperty(name);}if(!saved.hadStyle&&!element.style.length)element.removeAttribute('style');}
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
  e.dataset.bookPortraitClearance=JSON.stringify({schema:1,scene:currentItem().scene,lang:activeLang,baselineRect:[r.left,r.top,r.right,r.bottom],baselineFont:{family:s.fontFamily,size:s.fontSize,weight:s.fontWeight,lineHeight:s.lineHeight,style:s.fontStyle,stretch:s.fontStretch,variant:s.fontVariant,features:s.fontFeatureSettings,kerning:s.fontKerning,spacing:s.letterSpacing},baselinePadding:[s.paddingTop,s.paddingRight,s.paddingBottom,s.paddingLeft],rect:plan?[plan.left,plan.top,plan.right,plan.bottom]:[r.left,r.top,r.right,r.bottom],...(!plan?{unresolved:true}:{})});
 }
}
function visible(element,view=window){return element&&!element.hidden&&element.getClientRects().length&&view.getComputedStyle(element).visibility!=='hidden'&&view.getComputedStyle(element).display!=='none';}
let summaryCardOwner=null;
function restoreSummaryReadingCard(){if(!summaryCardOwner)return;const {styles,attributes}=summaryCardOwner;restoreStyleRecord(scenePanel,styles);for(const[name,value]of attributes){if(value===null)scenePanel.removeAttribute(name);else scenePanel.setAttribute(name,value);}scenePanel.removeAttribute('data-summary-reading-card');summaryCardOwner=null;}
function syncSummaryReadingCard(){
 if(!currentItem().textSummary||parent===window||wideLifecycleHidden||document.hidden){restoreSummaryReadingCard();return;}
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
window.addEventListener('keydown',event=>{if(['PageUp','PageDown'].includes(event.key)&&currentItem().textSummary&&scenePanel.contains(event.target)&&scenePanel.contains(document.activeElement))event.stopImmediatePropagation();},true);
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
  if(!['en','ja'].includes(activeLang))return;
  // Quote records can carry the original Chinese witness using either the
  // series' legacy field names or this book's explicit source fields.
  const originalText=item.originalChineseText||item.originalText;
  const originalHref=item.originalSourceHref||item.originalHref;
  const originalLabel=item.originalChineseLabel||[uiText.originalChinese,item.originalSource].filter(Boolean).join(' · ');
  if(originalText){element.append('\n\n');const original=document.createElement('section');original.className='canonical-original';const heading=document.createElement('strong');heading.textContent=originalLabel;const text=document.createElement('p');text.lang='zh-Hant';text.textContent=originalText;original.append(heading,text);element.append(original);}
  if(originalHref){element.append('\n');const link=document.createElement('a');link.className='quote-source-link original-source-link';link.textContent=item.originalSourceLabel||item.originalSource||uiText.originalChinese;setFullSourceURL(link,originalHref);element.append(link);}
  if(item.satHref){element.append('\n');const link=document.createElement('a');link.className='quote-source-link original-source-link sat-source-link';link.textContent=activeLang==='ja'?'東京大学 SAT 大正新脩大蔵経':'University of Tokyo SAT Daizōkyō Text Database';setFullSourceURL(link,item.satHref);element.append(link);}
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


const observer = new ResizeObserver(()=>{layoutArtwork();scheduleBookLayout();});
observer.observe($('#caption'));observer.observe($('#caption-sizer')); observer.observe($('.scripture')); observer.observe($('#art-frame'));
observer.observe($('#outside-labels'));
window.addEventListener('resize', layoutArtwork); document.fonts.ready.then(layoutArtwork);
for(const scene of BOOK.scenes)$('#page-select').add(new Option(`${scene.id.slice(1)} · ${i18n.getSceneTitle(scene.id,activeLang,scene.title)}`,scene.id));

$('.controls').hidden = false; $('#hint').hidden = false;
$('#previous').onclick = () => stepReading(-1); $('#next').onclick = () => stepReading(1);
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
let cueSaved = {};
try { cueSaved = JSON.parse(sessionStorage.getItem(storageKey + '-cue') || '{}'); } catch {}
showPage(start, requested.has('cue') ? Number(requested.get('cue')) - 1 : (cueSaved.page === start ? cueSaved.cue : 0));
$('#open-verse').onclick=()=>{prepareVerseDialog();$('#verse-dialog').showModal();$('.verse-scroll').scrollTop=0;};
const readingText = 'select,input,textarea,.verse-body,.verse-scroll,#summary-text';
document.addEventListener('keydown', event => {
  if ($('#verse-dialog').open || $('#image-dialog').open || event.target.closest(readingText) ||
      event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault(); stepReading(event.key === 'ArrowRight' ? 1 : -1);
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
    stepReading(dx < 0 ? 1 : -1);
  }
}, {passive:true});
matchMedia('(orientation:portrait)').addEventListener('change', event => {
  if (event.matches && $('#verse-dialog').open) $('#verse-dialog').close();
});
