// Navigation and layout follow the current Twelve Links reader.
const i18n=window.FOUR_FRUITS_I18N;
const activeLang=i18n?i18n.resolveLang():'zh-Hant';
const uiText=i18n?i18n.getUI(activeLang):null;
const pages=i18n?i18n.getLocalizedPages(BOOK.pages,activeLang):BOOK.pages;
if(pages.length!==75)throw new Error('Authored page count changed.');
document.documentElement.lang=activeLang==='zh-Hant'?'zh-Hant-TW':activeLang;
const $ = selector => document.querySelector(selector);
const page = $('.page'), title = $('#page-title'), art = $('#art'), artFrame = $('#art-frame');
const verse = $('#verse'), sourceLink = $('#source-link'), select = $('#page-select');
const previous = $('#previous'), next = $('#next'), verseDialog = $('#verse-dialog');
const storageKey = 'sutrazen-four-fruits-ten-fetters-page';
const sceneStarts = new Map(BOOK.scenes.map(scene => [scene.id, scene.start]));
const artworkDescriptions = {
  S01: '小貓想像飛天超人與雲上城堡，思索彼岸的意義。',
  S02: '小貓安坐於鎖鏈之間。左側：身見、戒取、疑、貪欲、瞋恚；右側：色愛、無色愛、慢、掉舉、無明。',
  S03: '四隻小貓分別穿白袍持羽、戴王冠持劍、背錢袋和持工具，表示不同社會出身。',
  S04: '四隻穿著相同衣服的小貓走在金光下的同一條階梯上。',
  S05: '小狗繞著木柱奔跑，柱上直排五受陰，皮帶上寫貪愛。',
  S06: '智慧之劍斬斷皮帶，小狗離開木柱，象徵初果斷三結。',
  S07: '欲望雲將彩色染料注入水鍋，底下烈火使水沸騰。',
  S08: '撤去底火的水鍋，水面轉為清澈平靜。',
  S09: '木門的門閂斷裂，左側貪、右側瞋二字完整可見，門縫透出光芒。',
  S10: '閃電截斷棕櫚樹的樹冠，保留樹幹、斷裂處與墜落的樹冠。',
  S11: '繁忙辦公室中，小貓安坐在光罩內，周圍人們仍為各種事情煩心。',
};
let current = 0;

function showPage(index) {
  const item = pages[index];
  if (!item) return;
  current = index;
  try { sessionStorage.setItem(storageKey, String(index)); } catch {}
  title.textContent = item.title;
  $('#narration').replaceChildren(...item.lines.map(text => {
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    return paragraph;
  }));
  linkEditorialProviders();
  applySceneLayout(item);
  page.classList.toggle('afterword-scene', Boolean(item.afterword));
  artFrame.hidden = !item.image;
  if (item.image) {
    window.SutraZenWideArtwork.useGeometry(art, item.image, item.dimensions);
    art.alt=i18n.getArtworkDescription(item.scene,activeLang,artworkDescriptions[item.scene]);
    artFrame.style.setProperty('--art-ratio', item.dimensions.join(' / '));
    artFrame.style.setProperty('--art-ratio-number', String(item.dimensions[0] / item.dimensions[1]));
  }
  syncWideArtForCurrentImage(item.image);
  verse.textContent=item.verse?[item.verseLabel,item.verse,...comparisonNotes(item),...(['en','ja'].includes(activeLang)&&item.originalSourceLabel?[item.originalSourceLabel]:[])].filter(Boolean).join('\n'):'';
  $('.scripture').hidden = !item.verse;
  $('.verse-body').scrollTop = 0;
  sourceLink.hidden = !item.source;
  setSourceURL(sourceLink,item.source);
  prepareVerseDialog();
  $('#open-verse').hidden = !item.image || !item.verse;
  previous.disabled = index === 0;
  const lastPage = index === pages.length - 1;
  next.disabled = false;
  next.setAttribute('aria-label',lastPage?uiText.restart:uiText.next);
  next.replaceChildren();const nextLabel=document.createElement('span');nextLabel.className='portrait-label';nextLabel.textContent=(lastPage?uiText.restart:uiText.next)+' ';const arrow=document.createElement('span');arrow.setAttribute('aria-hidden','true');arrow.textContent=lastPage?'↺':'→';next.append(nextLabel,arrow);
  next.classList.toggle('restart', lastPage);
  select.value = String(item.scene);
  $('#position-text').textContent = uiText.pagePos(index+1,pages.length);
  // A long text chapter must start at its top on both orientations.
  $('.scene').scrollTop = 0;
  if (window.scrollY) window.scrollTo(0, 0);
  const upcoming = pages.slice(index + 1).find(p => p.image && p.image !== item.image);
  if(upcoming){const wide=i18n?.getWideSrc(upcoming.image);if(wide)new Image().src=wide;}
  layoutArtwork();
  queueArtworkGeometry();queueDocumentControlSpace();syncSharedUIText();
}

let measuredScene = null;
function applySceneLayout(item) {
  const plan = BOOK.scenes.find(scene => scene.id === item.scene);
  page.dataset.scene = item.scene;
  page.dataset.captionColor = plan.topSubtitleLayout.color;
  // artOverlay is intentionally empty in every author-approved scene.
  $('#art-overlays').replaceChildren();
  if (measuredScene !== item.scene) {
    measuredScene = item.scene;
    $('#caption-sizer').replaceChildren(...pages.filter(p => p.scene === item.scene).map(p => {
      const wrapper = document.createElement('div');
      wrapper.append(...p.lines.map(text => {const paragraph = document.createElement('p'); paragraph.textContent = text; return paragraph;}));
      return wrapper;
    }));
  }
}
function layoutArtwork() {
  const scene = $('.scene');
  const captionHeight = $('#caption-sizer').getBoundingClientRect().height;
  const scriptureHeight = $('.scripture').hidden ? 0 : $('.scripture').getBoundingClientRect().height;
  scene.style.setProperty('--caption-space', captionHeight + 'px');
  scene.style.setProperty('--scripture-space', scriptureHeight + 'px');
  scene.style.setProperty('--image-space-height', Math.max(1, scene.clientHeight - captionHeight - scriptureHeight) + 'px');
}
const layoutObserver = new ResizeObserver(layoutArtwork);
layoutObserver.observe($('#caption-sizer'));
layoutObserver.observe($('.scripture'));
window.addEventListener('resize', layoutArtwork);
document.fonts.ready.then(layoutArtwork);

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
    const responsive=portrait&&innerWidth>=600?(base.largePortrait||base.portrait):portrait?base.portrait:short?base.shortLandscape:innerHeight<=520?base.phoneLandscape:{};
    const plan={...base,...responsive};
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
  requestAnimationFrame(()=>{geometryQueued=false;syncWideArtGeometry();applyTeachingArtLayout(scenePanel.classList.contains('has-wide-art')&&!wideArt.hidden);applyPhysicalLabelVariants();queueFruitsResponsiveControls();});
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
new ResizeObserver(queueArtworkGeometry).observe($('#art-frame'));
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
// Only S02's responsive gold-label layout needs an exception to the usual rails.
// Measured gold fields and every authored font remain fixed to the artwork.
const fruitsArrowStyles=new Map(),fruitsCaptionStyles=new Map(),fruitsSourceStyles=new Map(),fruitsParentObservers=[];
let fruitsResponsiveQueued=false,fruitsCaptionCapped=false,fruitsSourceCapped=false,fruitsSourceScroll=0,fruitsCaptionCue=null;
function fruitsRememberStyles(map,element,properties){
  if(map.has(element))return;
  map.set(element,{hadStyle:element.hasAttribute('style'),bookControl:element.getAttribute('data-book-responsive-control'),properties:Object.fromEntries(properties.map(name=>[name,[element.style.getPropertyValue(name),element.style.getPropertyPriority(name)]]))});
}
function fruitsRestoreStyles(map){
  for(const[element,record]of map){
    for(const[name,[value,priority]]of Object.entries(record.properties)){if(value)element.style.setProperty(name,value,priority);else element.style.removeProperty(name);}
    if(!record.hadStyle&&!element.style.length)element.removeAttribute('style');
    if(element.dataset.fruitsTransparent44==='true'){if(record.bookControl===null)element.removeAttribute('data-book-responsive-control');else element.setAttribute('data-book-responsive-control',record.bookControl);delete element.dataset.fruitsTransparent44;}
    delete element.dataset.fruitsResponsiveShift;delete element.dataset.fruitsResponsiveRows;delete element.dataset.fruitsResponsiveSourceRows;
  }
  map.clear();
}
function syncFruitsResponsiveControls(){
  fruitsRestoreStyles(fruitsArrowStyles);
  let host=null;
  try{if(parent!==window&&parent.location.origin===location.origin&&new URL(parent.location.href).pathname.endsWith('/game_antigravity/reader.html')&&new URL(parent.location.href).searchParams.get('book')==='four-fruits-ten-fetters')host=parent.document;}catch{}
  const pure=host?.body.dataset.pure==='true',portrait=innerHeight>innerWidth,short=!portrait&&innerHeight<=380;
  const decodedScene=!!host&&pages[current]?.scene==='S02'&&!wideArt.hidden&&wideArt.complete&&wideArt.naturalWidth>0&&!pure;
  const active=decodedScene&&(portrait||short);
  if(active){
    const shifts=portrait?(innerWidth<600?[[64,0],[-64,0]]:activeLang==='en'?[[-10,0],[10,0]]:[[0,0],[0,0]]):[[0,0],[0,0]];
    if(short&&activeLang==='ja'){const menu=host.getElementById('ag-reader-toc-btn');if(menu){fruitsRememberStyles(fruitsArrowStyles,menu,['translate']);menu.style.translate='0px -5px';}}
    ['ag-prev','ag-next'].forEach((id,i)=>{
      const control=host.getElementById(id);if(!control||control.hidden||control.disabled||control.classList.contains('is-finish'))return;
      const[dx,dy]=shifts[i];if(!dx&&!dy)return;if(Math.hypot(dx,dy)>64.001)throw new Error('Responsive arrow exceeded its local 64px bound.');
      fruitsRememberStyles(fruitsArrowStyles,control,['translate']);control.style.setProperty('translate',dx+'px '+dy+'px');control.dataset.fruitsResponsiveShift=dx+','+dy;
    });
  }
  if(active&&short){
    const control=host.getElementById('ag-next');
    if(control&&!control.hidden&&!control.disabled){
      const rect=control.getBoundingClientRect(),style=host.defaultView.getComputedStyle(control);
      const values={'width':'44px','min-width':'44px','max-width':'44px','height':'44px','min-height':'44px','max-height':'44px','padding':'0px','box-sizing':'border-box','font-size':style.fontSize,'line-height':style.lineHeight,'font-weight':style.fontWeight,'font-family':style.fontFamily,'border':'0px none transparent','background':'transparent','box-shadow':'none','backdrop-filter':'none','-webkit-backdrop-filter':'none'};
      fruitsRememberStyles(fruitsArrowStyles,control,['translate',...Object.keys(values)]);
      for(const[name,value]of Object.entries(values))control.style.setProperty(name,value,'important');
      const resized=control.getBoundingClientRect(),dx=(rect.left+rect.right-resized.left-resized.right)/2,dy=(rect.top+rect.bottom-resized.top-resized.bottom)/2;
      control.style.translate=dx+'px '+dy+'px';control.dataset.fruitsTransparent44='true';
      control.dataset.bookResponsiveControl=JSON.stringify({scene:'S02',profile:'short-landscape',mode:'transparent-44',nativeSize:[rect.width,rect.height],nativeRailCenter:[(rect.left+rect.right)/2,parent.innerHeight/2],dx,dy,totalDx:0,totalDy:(rect.top+rect.bottom)/2-parent.innerHeight/2,reason:'actual-ten-fetter-glyph-clearance'});
    }
  }
  // One original long English caption cannot share the first physical gold bay
  // in phone landscape. Cap its visible viewport at two measured lines, preserving
  // the complete original paragraph and its existing native scroll behavior.
  const caption=host?.getElementById('ag-caption-content');
  const cap=!!host&&pages[current]?.scene==='S02'&&!wideArt.hidden&&!pure&&!portrait&&innerHeight<=520&&caption;
  if(cap){
    fruitsRememberStyles(fruitsCaptionStyles,caption,['max-height','overflow-y','pointer-events','touch-action']);
    const rows=activeLang==='ja'?1:2,style=host.defaultView.getComputedStyle(caption),line=host.defaultView.getComputedStyle(caption.querySelector('p')||caption),height=(parseFloat(line.lineHeight)||parseFloat(line.fontSize)*1.4)*rows+(parseFloat(style.paddingTop)||0)+(parseFloat(style.paddingBottom)||0);
    const value=height.toFixed(3)+'px';if(caption.style.maxHeight!==value)caption.style.maxHeight=value;
    caption.style.overflowY='auto';caption.style.pointerEvents='auto';caption.style.touchAction='pan-y';caption.dataset.fruitsResponsiveRows=String(rows);
    if(!fruitsCaptionCapped||fruitsCaptionCue!==current)caption.scrollTop=0;fruitsCaptionCue=current;fruitsCaptionCapped=true;
  }else{
    fruitsRestoreStyles(fruitsCaptionStyles);if(fruitsCaptionCapped&&caption)caption.scrollTop=0;fruitsCaptionCapped=false;fruitsCaptionCue=null;
  }
  const source=host?.getElementById('ag-scripture-preview');
  const sourceCap=decodedScene&&!portrait&&!short&&innerHeight<=520&&activeLang==='ja'&&source;
  if(sourceCap){
    fruitsRememberStyles(fruitsSourceStyles,source,['display','max-height','overflow-y','overscroll-behavior','-webkit-line-clamp']);
    const style=host.defaultView.getComputedStyle(source),line=parseFloat(style.lineHeight)||parseFloat(style.fontSize)*1.4;
    const values={'display':'block','max-height':line.toFixed(3)+'px','overflow-y':'auto','overscroll-behavior':'contain','-webkit-line-clamp':'unset'};
    for(const[name,value]of Object.entries(values))if(source.style.getPropertyValue(name)!==value)source.style.setProperty(name,value);
    source.dataset.fruitsResponsiveSourceRows='1';if(!fruitsSourceCapped){fruitsSourceScroll=source.scrollTop;source.scrollTop=0;}fruitsSourceCapped=true;
  }else restoreFruitsSourceViewport();
}
function restoreFruitsSourceViewport(){for(const source of fruitsSourceStyles.keys())if(fruitsSourceCapped)source.scrollTop=fruitsSourceScroll;fruitsRestoreStyles(fruitsSourceStyles);fruitsSourceCapped=false;}

function queueFruitsResponsiveControls(){if(fruitsResponsiveQueued)return;fruitsResponsiveQueued=true;requestAnimationFrame(()=>{fruitsResponsiveQueued=false;syncFruitsResponsiveControls();});}
function stopFruitsResponsiveControls(){for(const observer of fruitsParentObservers)observer.disconnect();fruitsParentObservers.length=0;fruitsRestoreStyles(fruitsArrowStyles);fruitsRestoreStyles(fruitsCaptionStyles);restoreFruitsSourceViewport();fruitsCaptionCapped=false;fruitsCaptionCue=null;}
function watchFruitsResponsiveControls(){
  stopFruitsResponsiveControls();
  try{if(parent!==window&&parent.location.origin===location.origin){
    const body=new MutationObserver(queueFruitsResponsiveControls);body.observe(parent.document.body,{attributes:true,attributeFilter:['data-pure']});fruitsParentObservers.push(body);
    for(const id of ['ag-prev','ag-next','ag-caption-content','ag-scripture-preview']){const e=parent.document.getElementById(id);if(!e)continue;const size=new ResizeObserver(queueFruitsResponsiveControls);size.observe(e);fruitsParentObservers.push(size);const content=new MutationObserver(queueFruitsResponsiveControls);content.observe(e,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','class']});fruitsParentObservers.push(content);}
    parent.document.fonts.ready.then(queueFruitsResponsiveControls);
  }}catch{}
  queueFruitsResponsiveControls();
}
wideArt.addEventListener('error',queueFruitsResponsiveControls);
watchFruitsResponsiveControls();window.addEventListener('resize',queueFruitsResponsiveControls);window.visualViewport?.addEventListener('resize',queueFruitsResponsiveControls);window.addEventListener('pagehide',stopFruitsResponsiveControls);window.addEventListener('pageshow',watchFruitsResponsiveControls);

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
function queueDocumentControlSpace(){if(documentSpaceQueued)return;documentSpaceQueued=true;requestAnimationFrame(()=>{documentSpaceQueued=false;syncDocumentControlSpace();});}
const parentControlObservers=[];
function disconnectParentControls(){for(const observer of parentControlObservers)observer.disconnect();parentControlObservers.length=0;}
function watchParentControls(){disconnectParentControls();try{if(window.parent!==window)for(const id of['ag-next','ag-prev','ag-auto-toggle','ag-pure-toggle','ag-scripture-band','ag-caption-band']){const control=window.parent.document.getElementById(id);if(!control)continue;const resize=new ResizeObserver(queueDocumentControlSpace);resize.observe(control);parentControlObservers.push(resize);const mutation=new MutationObserver(queueDocumentControlSpace);mutation.observe(control,{attributes:true,attributeFilter:['class','style','hidden'],childList:true,subtree:true});parentControlObservers.push(mutation);}}catch{}}
watchParentControls();window.addEventListener('pagehide',disconnectParentControls);window.addEventListener('pageshow',()=>{watchParentControls();queueDocumentControlSpace();});
window.addEventListener('resize',queueDocumentControlSpace);window.addEventListener('scroll',queueDocumentControlSpace,{passive:true,capture:true});
window.visualViewport?.addEventListener('scroll',queueDocumentControlSpace);document.fonts.ready.then(queueDocumentControlSpace);

for (const scene of BOOK.scenes) {
  const translated=i18n.getSceneTitle(scene.id,activeLang,scene.title);select.add(new Option(scene.id==='afterword'?translated:`${scene.id.slice(1)} · ${translated}`,scene.id));
}
$('.controls').hidden = false;
$('#hint').hidden = false;
let saved = 0;
try { saved = Number(sessionStorage.getItem(storageKey) || 0); } catch {}
showPage(Number.isInteger(saved) && pages[saved] ? saved : 0);

previous.onclick = () => showPage(current - 1);
next.onclick = () => showPage(current === pages.length - 1 ? 0 : current + 1);
select.onchange = () => showPage(sceneStarts.get(select.value));
function prepareVerseDialog(){
  const item=pages[current],body=$('#dialog-verse');body.replaceChildren();
  if(item.verse){const header=document.createElement('a');header.className='quote-source-link';header.textContent=item.verseLabel;setFullSourceURL(header,item.source);body.append(header,'\n'+item.verse);appendComparisonNotes(body,item);}
  $('#dialog-source').hidden=sourceLink.hidden;setSourceURL($('#dialog-source'),sourceLink.hidden?null:sourceLink.getAttribute('href'));
}
$('#open-verse').onclick=()=>{prepareVerseDialog();verseDialog.showModal();$('.verse-scroll').scrollTop=0;};

const readingText = 'select,input,textarea,.verse-body,.verse-scroll';
document.addEventListener('keydown', event => {
  if (verseDialog.open || event.target.closest(readingText) ||
      event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault();
    showPage(current + (event.key === 'ArrowRight' ? 1 : -1));
  }
});
let touchStart;
page.addEventListener('touchstart', event => {
  // Selecting text and scrolling scripture must never turn the page.
  if (event.touches.length !== 1 || event.target.closest('a,' + readingText)) {
    touchStart = null; return;
  }
  touchStart = { x: event.touches[0].clientX, y: event.touches[0].clientY };
}, { passive: true });
page.addEventListener('touchcancel', () => { touchStart = null; });
page.addEventListener('touchend', event => {
  if (!touchStart) return;
  const dx = event.changedTouches[0].clientX - touchStart.x;
  const dy = event.changedTouches[0].clientY - touchStart.y;
  touchStart = null;
  if (window.getSelection()?.toString()) return;
  if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) {
    showPage(current + (dx < 0 ? 1 : -1));
  }
}, { passive: true });
matchMedia('(orientation:portrait)').addEventListener('change', event => {
  if (event.matches && verseDialog.open) verseDialog.close();
});
