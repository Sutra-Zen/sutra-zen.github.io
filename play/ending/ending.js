import {EVENT_BY_ID, ENDING_EVENTS} from '../story/handoff.js?v=completion-notice-1';

// Presentation only: the caller owns all durable checkpoints and achievements.
export const ENDING_CRAWL_IDS = Object.freeze([
 'four-fruits-ten-fetters.ending-mara.02',
 'four-fruits-ten-fetters.ending-path.01',
 'four-fruits-ten-fetters.ending-train.01',
]);
export const ENDING_VERSE_ID = 'four-fruits-ten-fetters.ending-verse.01';
const ART = Object.freeze([
 {file:'ending-mask.png',alt:'小貓在石階前看見揭下面具的波旬，面具後是與自己相同的臉，紫色身影正在淡去。'},
 {file:'ending-path.png',alt:'小貓走在開滿花的山路上，望向通往家的前方。'},
 {file:'ending-train.png',alt:'小貓回到電車，收起手機，微笑望著河面上的夕陽。'},
]);
const PARAGRAPH_RATE = 35;
const clamp = (n,min,max) => Math.max(min,Math.min(max,n));
const getEvent = id => EVENT_BY_ID instanceof Map ? EVENT_BY_ID.get(id) : EVENT_BY_ID[id];
const paragraphList = id => String(getEvent(id)?.text || '').split(/\n[ \t]*\n/).filter(Boolean);

export function initializeJourneyEnding({host=document.body,onCheckpoint,onComplete,onShelf}={}) {
 const styleURL=new URL('./ending.css?v=completion-notice-1',import.meta.url).href;
 if(![...document.querySelectorAll('link[rel=stylesheet]')].some(n=>n.href===styleURL)) {
  const link=document.createElement('link');link.rel='stylesheet';link.href=styleURL;document.head.append(link);
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let overlay=null,art=null,viewport=null,copy=null,footer=null,controls=null,pauseButton=null,nextButton=null,pageButton=null,versePanel=null,notice=null,retryButton=null,homeSign=null;
 let sceneIndex=0,paragraphIndex=0,paragraphs=[],phase='crawl',animation=null,duration=0,paused=false,layoutFrame=0,imageReady=false,imageToken=0,previousFocus=null;
 let listeners=[],underlay=[],observer=null;
 const staticMode=()=>reduced.matches||typeof Element.prototype.animate!=='function';
 const listen=(target,type,handler,options)=>{target.addEventListener(type,handler,options);listeners.push(()=>target.removeEventListener(type,handler,options));};
 const checkpoint=()=>onCheckpoint?.({eventId:phase==='verse'?ENDING_VERSE_ID:ENDING_CRAWL_IDS[sceneIndex],paragraphIndex});
 const eat=event=>{event.preventDefault();event.stopImmediatePropagation();};
 function lockUnderlay(){
  underlay=[...host.children].filter(n=>n!==overlay&&!['SCRIPT','STYLE','LINK'].includes(n.tagName)).map(node=>({node,inert:node.getAttribute('inert'),aria:node.getAttribute('aria-hidden')}));
  for(const {node} of underlay){node.setAttribute('inert','');node.setAttribute('aria-hidden','true');}
 }
 function restoreUnderlay(){
  for(const {node,inert,aria} of underlay){if(inert===null)node.removeAttribute('inert');else node.setAttribute('inert',inert);if(aria===null)node.removeAttribute('aria-hidden');else node.setAttribute('aria-hidden',aria);}
  underlay=[];
 }
 function fraction(){return animation&&duration?clamp(Number(animation.currentTime||0)/duration,0,1):0;}
 function stopAnimation(){if(animation){animation.onfinish=null;animation.cancel();animation=null;}}
 function setArtGeometry(){
  if(!overlay||!art?.naturalWidth)return;
  const b=overlay.getBoundingClientRect(),ratio=art.naturalWidth/art.naturalHeight;
  const width=Math.min(b.width,b.height*ratio),height=width/ratio;
  overlay.style.setProperty('--ending-art-left',(b.width-width)/2+'px');
  overlay.style.setProperty('--ending-art-top',(b.height-height)/2+'px');
  overlay.style.setProperty('--ending-art-width',width+'px');overlay.style.setProperty('--ending-art-height',height+'px');
 }
 function setPauseLabel(){pauseButton.textContent=paused?'繼續字幕':'暫停字幕';pauseButton.setAttribute('aria-pressed',String(paused));}
 function layoutCrawl(){
  layoutFrame=0;if(!overlay)return;setArtGeometry();
  if(phase!=='crawl'||!imageReady)return;
  const progress=fraction();stopAnimation();
  overlay.classList.toggle('is-static',staticMode());pauseButton.hidden=staticMode();
  if(staticMode()){copy.style.transform='none';viewport.tabIndex=0;return;}
  viewport.removeAttribute('tabindex');copy.style.transform='';
  const from=viewport.clientHeight+20,to=-copy.offsetHeight-20;
  duration=clamp((from-to)/PARAGRAPH_RATE*1000,14000,60000);
  animation=copy.animate([{transform:`translateY(${from}px)`},{transform:`translateY(${to}px)`}],{duration,easing:'linear',fill:'both'});
  animation.currentTime=progress*duration;
  animation.onfinish=()=>advanceParagraph(false);
  if(paused||document.hidden)animation.pause();
 }
 function scheduleLayout(){if(!layoutFrame&&overlay)layoutFrame=requestAnimationFrame(layoutCrawl);}
 function finishPage({focus=false}={}){
  stopAnimation();phase='page-complete';paragraphIndex=paragraphs.length;overlay.dataset.phase=phase;overlay.dataset.paragraph=String(paragraphIndex);
  copy.textContent='';viewport.hidden=true;controls.hidden=true;pageButton.hidden=false;
  pageButton.textContent=sceneIndex===2?'點一下看片尾經文':'點一下看下一頁';
  homeSign.hidden=sceneIndex!==1;checkpoint();if(focus)pageButton.focus({preventScroll:true});
 }
 function showParagraph(index,{focus=false}={}){
  if(index>=paragraphs.length){finishPage({focus});return;}
  stopAnimation();phase='crawl';paragraphIndex=index;overlay.dataset.phase=phase;overlay.dataset.paragraph=String(index);
  viewport.hidden=false;controls.hidden=false;pageButton.hidden=true;versePanel.hidden=true;
  copy.textContent=paragraphs[index];viewport.scrollTop=0;paused=false;setPauseLabel();
  homeSign.hidden=sceneIndex!==1||index!==paragraphs.length-1;
  nextButton.textContent=index===paragraphs.length-1?'看完這一段':'看下一段';
  nextButton.setAttribute('aria-describedby','journey-ending-copy');checkpoint();scheduleLayout();
  if(focus)nextButton.focus({preventScroll:true});
 }
 function advanceParagraph(focus=true){if(phase!=='crawl')return;showParagraph(paragraphIndex+1,{focus});}
 function showNotice(text){notice.textContent=text;notice.hidden=!text;}
 function loadArt(){
  const token=++imageToken;imageReady=false;overlay.dataset.artState='loading';showNotice('正在載入插畫……');retryButton.hidden=true;
  art.onload=()=>{if(!overlay||token!==imageToken)return;imageReady=true;overlay.dataset.artState='loaded';showNotice('');setArtGeometry();scheduleLayout();};
  art.onerror=()=>{if(!overlay||token!==imageToken)return;imageReady=true;overlay.dataset.artState='unavailable';showNotice('插畫暫時無法顯示，仍可閱讀字幕。');retryButton.hidden=false;scheduleLayout();};
  art.src=new URL('./assets/'+ART[sceneIndex].file,import.meta.url).href;art.alt=ART[sceneIndex].alt;
 }
 function showScene(index,startParagraph=0){
  sceneIndex=index;paragraphs=paragraphList(ENDING_CRAWL_IDS[index]);overlay.dataset.scene=ENDING_CRAWL_IDS[index];overlay.dataset.picture=String(index+1);
  const at=Number.isInteger(startParagraph)?clamp(startParagraph,0,paragraphs.length):0;
  showParagraph(at,{focus:true});loadArt();
 }
 function showVerse(){
  stopAnimation();phase='verse';paragraphIndex=0;sceneIndex=2;overlay.dataset.scene=ENDING_VERSE_ID;overlay.dataset.phase=phase;overlay.dataset.picture='3';overlay.dataset.paragraph='0';
  viewport.hidden=true;controls.hidden=true;pageButton.hidden=true;homeSign.hidden=true;versePanel.hidden=false;
  // Keep each clause in its original order and punctuation, as four horizontal lines.
  const source=String(getEvent(ENDING_VERSE_ID)?.text||'');
  const clauses=source.match(/[^，；。]+[，；。]?/g)||[source];
  const verseCopy=versePanel.querySelector('.journey-ending__verse-copy');verseCopy.replaceChildren(...clauses.map(text=>{const p=document.createElement('p');p.textContent=text;return p;}));
  checkpoint();loadArt();versePanel.querySelector('[data-ending-map]').focus({preventScroll:true});
 }
 function remove({focus=false}={}){
  ++imageToken;stopAnimation();cancelAnimationFrame(layoutFrame);layoutFrame=0;observer?.disconnect();observer=null;
  for(const off of listeners)off();listeners=[];restoreUnderlay();overlay?.remove();overlay=null;
  if(focus&&previousFocus?.isConnected)previousFocus.focus({preventScroll:true});
 }
 function finish(destination){if(phase!=='verse')return;remove();(destination==='shelf'?onShelf:onComplete)?.();}
 function start({eventId=ENDING_CRAWL_IDS[0],paragraphIndex:startParagraph=0}={}){
  if(overlay)return false;
  const known=[...ENDING_CRAWL_IDS,ENDING_VERSE_ID];
  // Never accept a map dialogue as a shortcut into the final verse.
  if(!known.includes(eventId)||known.some(id=>!getEvent(id)?.text))return false;
  const declared=(ENDING_EVENTS||[]).map(x=>typeof x==='string'?x:x.id);
  if(declared.length&&known.some(id=>!declared.includes(id)))return false;
  previousFocus=document.activeElement;
  overlay=document.createElement('section');overlay.className='journey-ending';overlay.dataset.journeyEnding='';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label','旅程結尾');
  overlay.innerHTML='<img class="journey-ending__art" alt="" draggable="false"><div class="journey-ending__shade" aria-hidden="true"></div><div class="journey-ending__viewport" aria-label="旅程結尾字幕"><p class="journey-ending__copy" id="journey-ending-copy"></p></div><span class="journey-ending__home" hidden>回家 →</span><div class="journey-ending__footer"><p class="journey-ending__notice" role="status" hidden></p><button type="button" class="journey-ending__retry" hidden>重新載入插畫</button><div class="journey-ending__controls"><button type="button" data-ending-pause>暫停字幕</button><button type="button" data-ending-next>看下一段</button></div><button type="button" class="journey-ending__page" hidden>點一下看下一頁</button></div><section class="journey-ending__verse" aria-label="片尾經文" hidden><div class="journey-ending__verse-card"><div class="journey-ending__verse-copy"></div><p class="journey-ending__source"><a href="https://agama.buddhason.org/SA/SA0262.htm" target="_blank" rel="noopener">《雜阿含經》卷十・第262經</a></p></div><div class="journey-ending__return"><button type="button" data-ending-map>回到地圖</button><button type="button" data-ending-shelf>到書架複習</button></div></section>';
  art=overlay.querySelector('.journey-ending__art');viewport=overlay.querySelector('.journey-ending__viewport');copy=overlay.querySelector('.journey-ending__copy');footer=overlay.querySelector('.journey-ending__footer');controls=overlay.querySelector('.journey-ending__controls');pauseButton=overlay.querySelector('[data-ending-pause]');nextButton=overlay.querySelector('[data-ending-next]');pageButton=overlay.querySelector('.journey-ending__page');versePanel=overlay.querySelector('.journey-ending__verse');notice=overlay.querySelector('.journey-ending__notice');retryButton=overlay.querySelector('.journey-ending__retry');homeSign=overlay.querySelector('.journey-ending__home');
  host.append(overlay);lockUnderlay();
  listen(pauseButton,'click',event=>{eat(event);if(phase!=='crawl'||staticMode())return;paused=!paused;setPauseLabel();if(paused)animation?.pause();else if(!document.hidden)animation?.play();});
  listen(nextButton,'click',event=>{eat(event);advanceParagraph();});
  listen(pageButton,'click',event=>{eat(event);if(phase!=='page-complete')return;if(sceneIndex<2)showScene(sceneIndex+1);else showVerse();});
  listen(retryButton,'click',event=>{eat(event);loadArt();});
  listen(overlay.querySelector('[data-ending-map]'),'click',event=>{eat(event);finish('map');});
  listen(overlay.querySelector('[data-ending-shelf]'),'click',event=>{eat(event);finish('shelf');});
  listen(overlay,'keydown',event=>{
   event.stopPropagation();
   if(event.key==='Escape'){eat(event);return;}
   if(event.key==='Tab'){
    const nodes=[...overlay.querySelectorAll('button,a,[tabindex="0"]')].filter(n=>n.getClientRects().length&&!n.hidden&&!n.disabled);
    const at=nodes.indexOf(document.activeElement);
    if(event.shiftKey&&at<=0){eat(event);nodes.at(-1)?.focus({preventScroll:true});}
    else if(!event.shiftKey&&(at<0||at===nodes.length-1)){eat(event);nodes[0]?.focus({preventScroll:true});}
   }
  });
  listen(window,'resize',scheduleLayout);if(window.visualViewport){listen(window.visualViewport,'resize',scheduleLayout);listen(window.visualViewport,'scroll',scheduleLayout);}
  listen(document,'visibilitychange',()=>{if(document.hidden)animation?.pause();else if(!paused)animation?.play();});
  listen(reduced,'change',scheduleLayout);
  if(typeof ResizeObserver==='function'){observer=new ResizeObserver(scheduleLayout);observer.observe(viewport);observer.observe(copy);}
  if(eventId===ENDING_VERSE_ID)showVerse();else showScene(ENDING_CRAWL_IDS.indexOf(eventId),startParagraph);
  return true;
 }
 return {start,cancel(){remove({focus:true});},get isPlaying(){return Boolean(overlay);}};
}
