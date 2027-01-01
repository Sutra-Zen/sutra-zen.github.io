import {EVENT_BY_ID, ENDING_EVENTS} from '../story/handoff.js?v=ux-polish-20261215-2';

// Presentation only: the caller owns all durable checkpoints and achievements.
export const ENDING_CRAWL_IDS = Object.freeze([
 'four-fruits-ten-fetters.ending-mara.02',
 'four-fruits-ten-fetters.ending-path.01',
 'four-fruits-ten-fetters.ending-train.01',
]);
export const ENDING_VERSE_ID = 'four-fruits-ten-fetters.ending-verse.01';
const ART = Object.freeze([
 {file:'ending-mask.webp',alt:'小貓在石階前看見揭下面具的波旬，面具後是與自己相同的臉，紫色身影正在淡去。'},
 {file:'ending-path.webp?v=ending-robe-20261227-1',alt:'小貓走在開滿花的山路上，望向通往家的前方。'},
 {file:'ending-train.webp',alt:'小貓回到電車，收起手機，微笑望著河面上的夕陽。'},
]);
const PARAGRAPH_RATE = 35;
const SPEEDS = Object.freeze([1, 1.5, 2]);
const clamp = (n,min,max) => Math.max(min,Math.min(max,n));
const getEvent = id => EVENT_BY_ID instanceof Map ? EVENT_BY_ID.get(id) : EVENT_BY_ID[id];
export function initializeJourneyEnding({host=document.body,onCheckpoint,onComplete,onShelf,onOpenSource,t,eventText,eventSource,onLocaleChange}={}) {
 const styleURL=new URL('./ending.css?v=ipad-landscape-20261224-1',import.meta.url).href;
 if(![...document.querySelectorAll('link[rel=stylesheet]')].some(n=>n.href===styleURL)) {
  const link=document.createElement('link');link.rel='stylesheet';link.href=styleURL;document.head.append(link);
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const isIosCompositor=()=>{
  const ua=navigator.userAgent||'';
  if(/iPhone|iPad|iPod/i.test(ua)||(/Macintosh/i.test(ua)&&(navigator.maxTouchPoints||0)>1))return true;
  return Boolean(matchMedia('(orientation: portrait) and (max-width: 760px)').matches);
 };
 let overlay=null,art=null,artCanvas=null,viewport=null,copy=null,footer=null,controls=null,pauseButton=null,speedButton=null,nextStepButton=null,jumpVerseButton=null,pageButton=null,versePanel=null,notice=null,retryButton=null,homeSign=null;
 let sceneIndex=0,paragraphIndex=0,paragraphs=[],phase='crawl',animation=null,duration=0,paused=false,layoutFrame=0,imageReady=false,imageToken=0,previousFocus=null;
 let elapsed=0,clockStartedAt=0,clockTimer=0,clockRevision=0,playbackToken=0,paintFrame=0,decodedImageToken=0,suspended=false;
 let staticNeedsEndExposure=false,bottomElapsed=0,bottomStartedAt=0;
 let speedIndex=0,holdBoost=false,rewatchUnlocked=false,holdTimer=0;
 let listeners=[],underlay=[],observer=null,settleTimers=[];
 const staticMode=()=>reduced.matches||typeof Element.prototype.animate!=='function';
 const effectiveSpeed=()=>holdBoost?Math.max(2,SPEEDS[speedIndex]):SPEEDS[speedIndex];
 const text=(source,vars={})=>typeof t==='function'?t(source,vars):source;
 const storyText=id=>{
  const original=String(getEvent(id)?.text||'');
  return typeof eventText==='function'?String(eventText(id,original)??original):original;
 };
 const paragraphList=id=>{
  const original=String(getEvent(id)?.text||'').split(/\n[ \t]*\n/).filter(Boolean);
  const localized=storyText(id).split(/\n[ \t]*\n/).filter(Boolean);
  // Durable checkpoints use the authored paragraph index in every language.
  return localized.length===original.length?localized:original;
 };
 const listen=(target,type,handler,options)=>{target.addEventListener(type,handler,options);listeners.push(()=>target.removeEventListener(type,handler,options));};
 const checkpoint=()=>onCheckpoint?.({eventId:phase==='verse'?ENDING_VERSE_ID:ENDING_CRAWL_IDS[sceneIndex],paragraphIndex});
 const eat=event=>{event.preventDefault();event.stopImmediatePropagation();};
 function setHomeSignVisible(show){
  if(!homeSign)return;
  homeSign.classList.toggle('is-visible',Boolean(show));
  homeSign.setAttribute('aria-hidden',String(!show));
 }
 function lockUnderlay(){
  underlay=[...host.children].filter(n=>n!==overlay&&!['SCRIPT','STYLE','LINK'].includes(n.tagName)&&!n.classList?.contains('ag-sutra-overlay')).map(node=>({node,inert:node.getAttribute('inert'),aria:node.getAttribute('aria-hidden')}));
  // Hide opaque underlay siblings on all devices while the full-screen ending plays so the 2.5D map frees GPU VRAM.
  for(const {node} of underlay){node.setAttribute('inert','');node.setAttribute('aria-hidden','true');node.dataset.endingPrevVisibility=node.style.visibility;node.style.visibility='hidden';}
 }
 function restoreUnderlay(){
  for(const {node,inert,aria} of underlay){if(inert===null)node.removeAttribute('inert');else node.setAttribute('inert',inert);if(aria===null)node.removeAttribute('aria-hidden');else node.setAttribute('aria-hidden',aria);if(node.dataset.endingPrevVisibility!==undefined){node.style.visibility=node.dataset.endingPrevVisibility;delete node.dataset.endingPrevVisibility;}}
  underlay=[];
 }
 function currentElapsed(){return animation?Number(animation.currentTime||0):elapsed+(clockStartedAt?(performance.now()-clockStartedAt)*effectiveSpeed():0);}
 function currentBottomElapsed(){return bottomElapsed+(bottomStartedAt?(performance.now()-bottomStartedAt)*effectiveSpeed():0);}
 function fraction(){return duration?clamp(currentElapsed()/duration,0,1):0;}
 function captureClock(){
  elapsed=clamp(currentElapsed(),0,duration||0);bottomElapsed=currentBottomElapsed();
  clockStartedAt=0;bottomStartedAt=0;clearTimeout(clockTimer);clockTimer=0;++clockRevision;
 }
 function stopAnimation(){
  captureClock();++playbackToken;
  if(animation){animation.onfinish=null;animation.cancel();animation=null;}
 }
 function applyPlaybackSpeed(){
  const rate=effectiveSpeed();
  if(animation){
   animation.playbackRate=rate;
  }else if(staticMode()&&canPlay()){
   runStaticClock();
  }
  setSpeedLabel();
 }
 function atStaticEnd(){return viewport.scrollTop+viewport.clientHeight>=viewport.scrollHeight-1;}
 function canPlay(){return Boolean(overlay&&imageReady&&duration>0&&phase==='crawl'&&!paused&&!document.hidden&&!suspended);}
 function completeParagraph(){
  if(!canPlay())return;
  if(staticMode()&&staticNeedsEndExposure&&(!atStaticEnd()||currentBottomElapsed()<endExposureDuration()-1))return;
  if(currentElapsed()<duration-1)return;
  advanceParagraph(false);
 }
 // A stationary paragraph has the same reading time as its original crawl.
 // Overflow additionally keeps the last screenful visible at the same reading
 // rate, rather than replacing it the instant a reader scrolls to the bottom.
 function endExposureDuration(){return clamp(viewport.clientHeight/PARAGRAPH_RATE*1000,2000,10000);}
 function runStaticClock(){
  captureClock();if(!canPlay())return;
  if(staticNeedsEndExposure&&!atStaticEnd())bottomElapsed=0;
  const now=performance.now();clockStartedAt=now;
  if(staticNeedsEndExposure&&atStaticEnd())bottomStartedAt=now;
  const speed=effectiveSpeed();
  const readingLeft=Math.max(0,duration-elapsed)/speed;
  const endLeft=staticNeedsEndExposure?(atStaticEnd()?Math.max(0,endExposureDuration()-bottomElapsed)/speed:Infinity):0;
  const remaining=Number.isFinite(endLeft)?Math.max(readingLeft,endLeft):readingLeft;
  if(!remaining&&!Number.isFinite(endLeft)){clockStartedAt=0;return;}
  const ticket=playbackToken,clockTicket=++clockRevision;
  clockTimer=setTimeout(()=>{
   if(ticket!==playbackToken||clockTicket!==clockRevision)return;
   clockTimer=0;if(!canPlay()||!staticMode())return;
   captureClock();completeParagraph();
   if(ticket===playbackToken&&canPlay()&&staticMode())runStaticClock();
  },Math.max(1,remaining));
 }
 function pausePlayback(){captureClock();animation?.pause();}
 function resumePlayback(){
  if(!canPlay())return;
  if(animation){
   animation.playbackRate=effectiveSpeed();
   if(currentElapsed()>=duration-1)completeParagraph();else animation.play();
  }
  else if(staticMode())runStaticClock();
 }
 function setArtGeometry(){
  if(!overlay||!art?.naturalWidth)return;
  const b=overlay.getBoundingClientRect(),ratio=art.naturalWidth/art.naturalHeight;
  const width=Math.min(b.width,b.height*ratio),height=width/ratio;
  overlay.style.setProperty('--ending-art-left',(b.width-width)/2+'px');
  overlay.style.setProperty('--ending-art-top',(b.height-height)/2+'px');
  overlay.style.setProperty('--ending-art-width',width+'px');overlay.style.setProperty('--ending-art-height',height+'px');
 }
 function setPauseLabel(){pauseButton.textContent=text(paused?'繼續字幕':'暫停字幕');pauseButton.setAttribute('aria-pressed',String(paused));}
 function setSpeedLabel(){
  if(!speedButton)return;
  const rate=effectiveSpeed();
  speedButton.textContent=`${rate}x`;
  speedButton.setAttribute('aria-label',text('字幕速度 {rate}x',{rate}));
  speedButton.classList.toggle('is-boosted',rate>1);
 }
 function syncRewatchControls(){
  const showRewatch=Boolean(rewatchUnlocked&&phase==='crawl');
  if(nextStepButton)nextStepButton.hidden=!showRewatch;
  if(jumpVerseButton)jumpVerseButton.hidden=!showRewatch;
 }
 function layoutCrawl(){
  layoutFrame=0;if(!overlay)return;setArtGeometry();paintArtCanvas();
  if(phase!=='crawl'||!imageReady)return;
  let progress=fraction();
  const replayUnreadEnd=overlay.classList.contains('is-static')&&!staticMode()&&staticNeedsEndExposure&&(!atStaticEnd()||currentBottomElapsed()<endExposureDuration()-1);
  stopAnimation();
  if(replayUnreadEnd){progress=0;bottomElapsed=0;staticNeedsEndExposure=false;}
  overlay.classList.toggle('is-static',staticMode());pauseButton.hidden=false;
  if(staticMode()){copy.style.transform='none';viewport.tabIndex=0;}
  else{viewport.removeAttribute('tabindex');viewport.scrollTop=0;copy.style.transform='';}
  const from=viewport.clientHeight+20,to=-copy.offsetHeight-20;
  duration=clamp((from-to)/PARAGRAPH_RATE*1000,8000,60000);
  elapsed=progress*duration;
  if(staticMode()){
   staticNeedsEndExposure=staticNeedsEndExposure||viewport.scrollHeight>viewport.clientHeight+1;
   runStaticClock();return;
  }
  const ticket=playbackToken;
  animation=copy.animate([{transform:`translateY(${from}px)`},{transform:`translateY(${to}px)`}],{duration,easing:'linear',fill:'both'});
  animation.playbackRate=effectiveSpeed();
  animation.currentTime=elapsed;
  animation.onfinish=()=>{if(ticket===playbackToken)completeParagraph();};
  if(!canPlay())animation.pause();
 }
 function clearSettleTimers(){for(const id of settleTimers)clearTimeout(id);settleTimers=[];}
 function scheduleLayout(){if(!layoutFrame&&overlay)layoutFrame=requestAnimationFrame(layoutCrawl);}
 function scheduleViewportSync(){
  scheduleLayout();
  clearSettleTimers();
  for(const delay of [120,360]){
   settleTimers.push(setTimeout(()=>{if(overlay&&!document.hidden)scheduleLayout();},delay));
  }
 }
 function finishPage({focus=false}={}){
  const moveFocus=focus||controls.contains(document.activeElement)||viewport.contains(document.activeElement);
  stopAnimation();phase='page-complete';paragraphIndex=paragraphs.length;overlay.dataset.phase=phase;overlay.dataset.paragraph=String(paragraphIndex);
  copy.textContent='';viewport.hidden=true;controls.hidden=true;pageButton.hidden=false;
  pageButton.textContent=text(sceneIndex===2?'點一下看片尾經文':'點一下看下一頁');
  setHomeSignVisible(sceneIndex===1);syncRewatchControls();paintArtCanvas();checkpoint();if(moveFocus)pageButton.focus({preventScroll:true});
 }
 function showParagraph(index,{focus=false}={}){
  if(index>=paragraphs.length){finishPage({focus});return;}
  stopAnimation();phase='crawl';paragraphIndex=index;overlay.dataset.phase=phase;overlay.dataset.paragraph=String(index);
  viewport.hidden=false;controls.hidden=false;pageButton.hidden=true;versePanel.hidden=true;
  elapsed=0;duration=0;staticNeedsEndExposure=false;bottomElapsed=0;
  copy.textContent=paragraphs[index];copy.hidden=false;viewport.scrollTop=0;paused=false;setPauseLabel();setSpeedLabel();syncRewatchControls();
  setHomeSignVisible(sceneIndex===1&&index===paragraphs.length-1);
  paintArtCanvas();checkpoint();scheduleLayout();
  if(focus)pauseButton.focus({preventScroll:true});
 }
 function advanceParagraph(focus=true){if(phase!=='crawl')return;showParagraph(paragraphIndex+1,{focus});}
 function showNotice(msg){notice.textContent=msg;notice.hidden=!msg;}
 function currentImage(token,source){return Boolean(overlay&&token===imageToken&&art.getAttribute('src')===source);}
 function paintArtCanvas(){
  if(!overlay||!artCanvas)return;
  const useCanvas=isIosCompositor();
  overlay.classList.toggle('is-ios-compositor',useCanvas);
  const shade=overlay.querySelector('.journey-ending__shade');
  if(!useCanvas){
   artCanvas.hidden=true;
   art.style.display='';
   if(shade)shade.style.display='';
   return;
  }
  artCanvas.hidden=false;
  if(!art.naturalWidth)return;
  const rect=overlay.getBoundingClientRect();
  const w=Math.round(rect.width)||overlay.clientWidth||innerWidth,h=Math.round(rect.height)||overlay.clientHeight||innerHeight;
  if(w<=0||h<=0)return;
  const rawDpr=Math.min(window.devicePixelRatio||1,2);
  const dpr=Math.max(1,Math.min(rawDpr,Math.sqrt(2400000/Math.max(1,w*h))));
  const cw=Math.round(w*dpr),ch=Math.round(h*dpr);
  if(artCanvas.width!==cw)artCanvas.width=cw;
  if(artCanvas.height!==ch)artCanvas.height=ch;
  const ctx=artCanvas.getContext('2d');if(!ctx)return;
  ctx.setTransform(dpr,0,0,dpr,0,0);
  ctx.fillStyle='#111c24';ctx.fillRect(0,0,w,h);
  const wideLandscape=w>h&&(w/h)>=17/9;
  const scale=wideLandscape?Math.max(w/art.naturalWidth,h/art.naturalHeight):Math.min(w/art.naturalWidth,h/art.naturalHeight);
  const dw=art.naturalWidth*scale,dh=art.naturalHeight*scale;
  const dx=(w-dw)/2;
  const dy=wideLandscape?(h-dh)*(sceneIndex===2?1:0.72):(h-dh)/2;
  ctx.drawImage(art,dx,dy,dw,dh);
  const grad=ctx.createLinearGradient(0,0,0,h);
  if(phase==='page-complete'){
   grad.addColorStop(0,'rgba(17,28,36,0)');grad.addColorStop(0.68,'rgba(17,28,36,0)');grad.addColorStop(1,'rgba(17,28,36,0.53)');
  }else if(phase==='verse'){
   grad.addColorStop(0,'rgba(17,28,36,0.13)');grad.addColorStop(0.65,'rgba(17,28,36,0)');grad.addColorStop(1,'rgba(17,28,36,0.47)');
  }else{
   grad.addColorStop(0,'rgba(16,24,33,0.33)');grad.addColorStop(0.42,'rgba(16,24,33,0.55)');
   grad.addColorStop(0.72,'rgba(16,24,33,0.60)');grad.addColorStop(1,'rgba(16,24,33,0.65)');
  }
  ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
  art.style.display='none';
  if(shade)shade.style.display='none';
 }
 function paintDecodedArt(token,source){
  if(!currentImage(token,source)||decodedImageToken!==token||document.hidden||suspended||imageReady)return;
  cancelAnimationFrame(paintFrame);art.style.visibility='visible';art.style.display='';setArtGeometry();paintArtCanvas();requestAnimationFrame(paintArtCanvas);setTimeout(paintArtCanvas,350);overlay.dataset.artState='painting';
  paintFrame=requestAnimationFrame(()=>{
   paintFrame=0;if(!currentImage(token,source)||document.hidden||suspended)return;
   paintFrame=requestAnimationFrame(()=>{
    paintFrame=0;if(!currentImage(token,source)||document.hidden||suspended||!art.complete||!art.naturalWidth)return;
    imageReady=true;overlay.dataset.artState='loaded';showNotice('');
    if(phase==='verse')revealVerse();else showParagraph(paragraphIndex,{focus:true});
   });
  });
 }
 function loadArt(){
  const token=++imageToken,source=new URL('./assets/'+ART[sceneIndex].file,import.meta.url).href;
  stopAnimation();cancelAnimationFrame(layoutFrame);layoutFrame=0;cancelAnimationFrame(paintFrame);paintFrame=0;
  imageReady=false;decodedImageToken=0;overlay.dataset.phase='loading';overlay.dataset.artState='loading';
  art.style.visibility='hidden';copy.hidden=true;copy.textContent='';viewport.hidden=true;controls.hidden=true;pageButton.hidden=true;versePanel.hidden=true;setHomeSignVisible(false);
  showNotice(text('正在載入插畫……'));retryButton.hidden=true;
  const failed=()=>{
   if(!currentImage(token,source))return;
   imageReady=false;overlay.dataset.artState='unavailable';art.style.visibility='hidden';showNotice(text('插畫暫時無法載入，請重試。'));retryButton.hidden=false;retryButton.focus({preventScroll:true});
  };
  art.onload=async()=>{
   if(!currentImage(token,source)||!art.complete||!art.naturalWidth)return;
   try{await art.decode();}catch{failed();return;}
   if(!currentImage(token,source)||imageReady)return;
   decodedImageToken=token;overlay.dataset.artState='decoded';paintDecodedArt(token,source);
  };
  art.onerror=failed;art.src=source;art.alt=text(ART[sceneIndex].alt);
  if(art.complete&&art.naturalWidth)queueMicrotask(()=>art.onload?.());
 }
 function showScene(index,startParagraph=0){
  sceneIndex=index;paragraphs=paragraphList(ENDING_CRAWL_IDS[index]);overlay.dataset.scene=ENDING_CRAWL_IDS[index];overlay.dataset.picture=String(index+1);
  const at=Number.isInteger(startParagraph)?clamp(startParagraph,0,paragraphs.length):0;
  phase='crawl';paragraphIndex=at;loadArt();
 }
 function renderVerse(){
  // Keep each clause in its original order and punctuation, as four horizontal lines.
  const source=storyText(ENDING_VERSE_ID);
  const clauses=source.match(/[^，；。]+[，；。]?/g)||[source];
  const verseCopy=versePanel.querySelector('.journey-ending__verse-copy');verseCopy.replaceChildren(...clauses.map(line=>{const p=document.createElement('p');p.textContent=line;return p;}));
  const sourceCopy=versePanel.querySelector('.journey-ending__source');
  const details=typeof eventSource==='function'?eventSource(ENDING_VERSE_ID):null;
  const link=document.createElement('a');
  link.href=details?.href||new URL('../../sutra-reader/?topic=mindfulness&entry=sn22.90&text=sa262-original',import.meta.url).href;link.target='_blank';link.rel='noopener';
  link.textContent=details?.label||text('《雜阿含經》卷十・第262經');sourceCopy.replaceChildren(link);
  overlay.classList.toggle('has-localized-source',Boolean(details?.credits||details?.originalHref));
  if(details?.credits){const credits=document.createElement('span');credits.className='journey-ending__credits';credits.textContent=Array.isArray(details.credits)?details.credits.join('\n'):String(details.credits);sourceCopy.append(credits);}
  if(details?.originalHref){const original=document.createElement('a');original.className='journey-ending__original-source';original.href=details.originalHref;original.target='_blank';original.rel='noopener';original.textContent=details.originalLabel||text('《雜阿含經》卷十・第262經');sourceCopy.append(original);}
 }
 function revealVerse(){
  if(!imageReady||phase!=='verse')return;
  overlay.dataset.phase=phase;
  viewport.hidden=true;controls.hidden=true;pageButton.hidden=true;setHomeSignVisible(false);versePanel.hidden=false;
  paintArtCanvas();
  renderVerse();
  checkpoint();versePanel.querySelector('[data-ending-map]').focus({preventScroll:true});
 }
 function refreshLanguage(){
  if(!overlay)return;
  overlay.setAttribute('aria-label',text('旅程結尾'));viewport.setAttribute('aria-label',text('旅程結尾字幕'));
  art.alt=text(ART[sceneIndex].alt);homeSign.textContent=text('回家 →');retryButton.textContent=text('重新載入插畫');
  setPauseLabel();setSpeedLabel();
  if(nextStepButton)nextStepButton.textContent=text('下一段');
  if(jumpVerseButton)jumpVerseButton.textContent=text('直接看片尾經文');
  pageButton.textContent=text(sceneIndex===2?'點一下看片尾經文':'點一下看下一頁');
  versePanel.setAttribute('aria-label',text('片尾經文'));
  versePanel.querySelector('[data-ending-map]').textContent=text('回到地圖');versePanel.querySelector('[data-ending-shelf]').textContent=text('到書架複習');
  if(overlay.dataset.artState==='unavailable')notice.textContent=text('插畫暫時無法載入，請重試。');
  else if(!imageReady)notice.textContent=text('正在載入插畫……');
  if(phase==='verse'){renderVerse();return;}
  paragraphs=paragraphList(ENDING_CRAWL_IDS[sceneIndex]);
  if(phase==='crawl'&&imageReady){
   const scrollRange=viewport.scrollHeight-viewport.clientHeight;
   const scrollFraction=scrollRange>0?viewport.scrollTop/scrollRange:0;
   copy.textContent=paragraphs[paragraphIndex]||'';
   if(staticMode())viewport.scrollTop=scrollFraction*Math.max(0,viewport.scrollHeight-viewport.clientHeight);
   scheduleLayout();
  }
 }
 function showVerse(){
  stopAnimation();phase='verse';paragraphIndex=0;sceneIndex=2;overlay.dataset.scene=ENDING_VERSE_ID;overlay.dataset.picture='3';overlay.dataset.paragraph='0';
  if(imageReady&&art.complete&&art.naturalWidth&&art.getAttribute('src')===new URL('./assets/'+ART[2].file,import.meta.url).href)revealVerse();
  else loadArt();
 }
 function remove({focus=false}={}){
  ++imageToken;clearTimeout(holdTimer);holdTimer=0;holdBoost=false;clearSettleTimers();stopAnimation();cancelAnimationFrame(layoutFrame);layoutFrame=0;cancelAnimationFrame(paintFrame);paintFrame=0;observer?.disconnect();observer=null;
  for(const off of listeners)off();listeners=[];restoreUnderlay();overlay?.remove();overlay=null;
  if(focus&&previousFocus?.isConnected)previousFocus.focus({preventScroll:true});
 }
 function finish(destination){if(phase!=='verse'||!imageReady)return;remove();(destination==='shelf'?onShelf:onComplete)?.();}
 function start({eventId=ENDING_CRAWL_IDS[0],paragraphIndex:startParagraph=0,rewatch=false}={}){
  if(overlay)return false;
  const known=[...ENDING_CRAWL_IDS,ENDING_VERSE_ID];
  // Never accept a map dialogue as a shortcut into the final verse.
  if(!known.includes(eventId)||known.some(id=>!getEvent(id)?.text))return false;
  const declared=(ENDING_EVENTS||[]).map(x=>typeof x==='string'?x:x.id);
  if(declared.length&&known.some(id=>!declared.includes(id)))return false;
  suspended=false;elapsed=0;duration=0;speedIndex=0;holdBoost=false;rewatchUnlocked=Boolean(rewatch);
  previousFocus=document.activeElement;
  overlay=document.createElement('section');overlay.className='journey-ending';overlay.dataset.journeyEnding='';overlay.dataset.rewatch=String(rewatchUnlocked);overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label','旅程結尾');
  overlay.innerHTML='<img class="journey-ending__art" alt="" draggable="false"><canvas class="journey-ending__art-canvas" aria-hidden="true"></canvas><div class="journey-ending__shade" aria-hidden="true"></div><div class="journey-ending__viewport" aria-label="旅程結尾字幕"><p class="journey-ending__copy" id="journey-ending-copy"></p></div><span class="journey-ending__home" aria-hidden="true">回家 →</span><div class="journey-ending__footer"><p class="journey-ending__notice" role="status" hidden></p><button type="button" class="journey-ending__retry" hidden>重新載入插畫</button><div class="journey-ending__controls"><button type="button" data-ending-pause>暫停字幕</button><button type="button" class="journey-ending__speed" data-ending-speed>1x</button><button type="button" class="journey-ending__rewatch-btn" data-ending-next hidden>下一段</button><button type="button" class="journey-ending__rewatch-btn" data-ending-verse hidden>直接看片尾經文</button></div><button type="button" class="journey-ending__page" hidden>點一下看下一頁</button></div><section class="journey-ending__verse" aria-label="片尾經文" hidden><div class="journey-ending__verse-card"><div class="journey-ending__verse-copy"></div><p class="journey-ending__source"><a href="../../sutra-reader/?topic=mindfulness&entry=sn22.90&text=sa262-original" target="_blank" rel="noopener">《雜阿含經》卷十・第262經</a></p></div><div class="journey-ending__return"><button type="button" data-ending-map>回到地圖</button><button type="button" data-ending-shelf>到書架複習</button></div></section>';
  art=overlay.querySelector('.journey-ending__art');artCanvas=overlay.querySelector('.journey-ending__art-canvas');viewport=overlay.querySelector('.journey-ending__viewport');copy=overlay.querySelector('.journey-ending__copy');footer=overlay.querySelector('.journey-ending__footer');controls=overlay.querySelector('.journey-ending__controls');pauseButton=overlay.querySelector('[data-ending-pause]');speedButton=overlay.querySelector('[data-ending-speed]');nextStepButton=overlay.querySelector('[data-ending-next]');jumpVerseButton=overlay.querySelector('[data-ending-verse]');pageButton=overlay.querySelector('.journey-ending__page');versePanel=overlay.querySelector('.journey-ending__verse');notice=overlay.querySelector('.journey-ending__notice');retryButton=overlay.querySelector('.journey-ending__retry');homeSign=overlay.querySelector('.journey-ending__home');
  const useCanvasInit=isIosCompositor();
  overlay.classList.toggle('is-ios-compositor',useCanvasInit);
  artCanvas.hidden=!useCanvasInit;
  host.append(overlay);lockUnderlay();
  // Localization is opt-in for the 2.5D host. Other callers keep the original
  // Traditional Chinese controls, sources, narration and playback lifecycle.
  refreshLanguage();
  if(typeof onLocaleChange==='function'){const off=onLocaleChange(refreshLanguage);if(typeof off==='function')listeners.push(off);}
  listen(pauseButton,'click',event=>{eat(event);if(phase!=='crawl'||!imageReady)return;paused=!paused;setPauseLabel();if(paused)pausePlayback();else resumePlayback();});
  listen(speedButton,'click',event=>{eat(event);if(phase!=='crawl'||!imageReady)return;speedIndex=(speedIndex+1)%SPEEDS.length;applyPlaybackSpeed();});
  listen(nextStepButton,'click',event=>{
   eat(event);if(!rewatchUnlocked||phase!=='crawl'||!imageReady)return;
   if(paragraphIndex+1<paragraphs.length)showParagraph(paragraphIndex+1,{focus:false});
   else if(sceneIndex<2)showScene(sceneIndex+1);
   else showVerse();
  });
  listen(jumpVerseButton,'click',event=>{eat(event);if(!rewatchUnlocked||!imageReady)return;showVerse();});
  const endHold=()=>{clearTimeout(holdTimer);holdTimer=0;if(holdBoost){holdBoost=false;applyPlaybackSpeed();}};
  listen(viewport,'pointerdown',event=>{
   if(phase!=='crawl'||!imageReady||paused||event.button>0)return;
   clearTimeout(holdTimer);
   holdTimer=setTimeout(()=>{holdBoost=true;applyPlaybackSpeed();},220);
  });
  listen(viewport,'pointerup',endHold);
  listen(viewport,'pointercancel',endHold);
  listen(viewport,'pointerleave',endHold);
  listen(pageButton,'click',event=>{eat(event);if(phase!=='page-complete'||!imageReady)return;if(sceneIndex<2)showScene(sceneIndex+1);else showVerse();});
  listen(retryButton,'click',event=>{eat(event);loadArt();});
  listen(overlay.querySelector('[data-ending-map]'),'click',event=>{eat(event);finish('map');});
  listen(overlay.querySelector('[data-ending-shelf]'),'click',event=>{eat(event);finish('shelf');});
  listen(versePanel,'click',event=>{
   if(typeof onOpenSource!=='function'||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
   const link=event.target?.closest?.('.journey-ending__source a[href]');
   if(!link)return;
   const handled=onOpenSource({
    href:link.href,
    label:(link.textContent||'').replace(/\s+/g,' ').trim(),
    isOriginal:link.classList.contains('journey-ending__original-source'),
    event,
    onClose:scheduleViewportSync,
   });
   if(handled)event.preventDefault();
  });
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
  listen(window,'resize',scheduleViewportSync);
  listen(window,'orientationchange',scheduleViewportSync);
  listen(window,'focus',scheduleViewportSync);
  if(window.visualViewport){listen(window.visualViewport,'resize',scheduleViewportSync);listen(window.visualViewport,'scroll',scheduleViewportSync);}
  const recover=()=>{
   if(!overlay||document.hidden||suspended)return;
   scheduleViewportSync();
   if(!imageReady&&decodedImageToken===imageToken)paintDecodedArt(imageToken,art.getAttribute('src'));
   else resumePlayback();
  };
  listen(document,'visibilitychange',()=>{if(document.hidden){endHold();pausePlayback();cancelAnimationFrame(paintFrame);paintFrame=0;clearSettleTimers();}else recover();});
  listen(window,'pagehide',()=>{suspended=true;endHold();pausePlayback();cancelAnimationFrame(paintFrame);paintFrame=0;clearSettleTimers();});
  listen(window,'pageshow',()=>{suspended=false;recover();});
  listen(viewport,'scroll',()=>{if(phase==='crawl'&&imageReady&&staticMode())runStaticClock();},{passive:true});
  listen(reduced,'change',scheduleLayout);
  if(typeof ResizeObserver==='function'){observer=new ResizeObserver(scheduleViewportSync);observer.observe(overlay);observer.observe(viewport);observer.observe(copy);}
  if(eventId===ENDING_VERSE_ID)showVerse();else showScene(ENDING_CRAWL_IDS.indexOf(eventId),startParagraph);
  return true;
 }
 return {start,cancel(){remove({focus:true});},syncLayout:scheduleViewportSync,get isPlaying(){return Boolean(overlay);}};
}
