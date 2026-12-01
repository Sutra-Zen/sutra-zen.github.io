import {PROLOGUE_VERSION,PROLOGUE_PARAGRAPHS,PROLOGUE_UI as T,PROLOGUE_TIMING as C} from './data.js?v=joy-walk-game-1';
import {initializeGameMusic} from '../audio/music.js?v=painted-world-game-1';
export {PROLOGUE_VERSION};
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
// No story/reading state, route selectors or completion records are used here.
export function initializePrologue({host,onComplete}={}){
 if(!host?.append||!host.querySelector)throw Error('A title host is required for the prologue.');
 const href=new URL('./prologue.css?v=joy-walk-game-1',import.meta.url).href;
 if(![...document.querySelectorAll('link[rel="stylesheet"]')].some(link=>link.href===href)){const link=document.createElement('link');link.rel='stylesheet';link.href=href;document.head.append(link);}
 const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)');
 let phase='idle',run=0,overlay=null,viewport=null,copy=null,action=null,animation=null,duration=0,staticMode=false,resizeFrame=0,observer=null,savedPaper=null,guardTimer=0,guard=null;
 let gate=null,startButton=null,startNotice=null,readButton=null,music=null,startTimer=0,startAttempt=0,retryAudio=false;
 let listeners=[];
 const listen=(target,type,handler,options)=>{target.addEventListener(type,handler,options);listeners.push(()=>target.removeEventListener(type,handler,options));};
 const progress=()=>animation&&duration?clamp(Number(animation.currentTime||0)/duration,0,1):0;
 function stopAnimation(){if(animation){animation.onfinish=null;animation.cancel();animation=null;}}
 function clearGuard(){if(guard){host.removeEventListener('click',guard,true);guard=null;}clearTimeout(guardTimer);guardTimer=0;}
 function guardFollowthrough(){clearGuard();guard=event=>{event.preventDefault();event.stopImmediatePropagation();};host.addEventListener('click',guard,true);guardTimer=setTimeout(clearGuard,C.followthroughMs);}
 function restorePaper(){if(!savedPaper)return;const {paper,hidden,inert,ariaHidden}=savedPaper;paper.hidden=hidden;if(inert===null)paper.removeAttribute('inert');else paper.setAttribute('inert',inert);if(ariaHidden===null)paper.removeAttribute('aria-hidden');else paper.setAttribute('aria-hidden',ariaHidden);savedPaper=null;}
 function cleanup(){stopAnimation();clearTimeout(startTimer);startTimer=0;startAttempt++;cancelAnimationFrame(resizeFrame);resizeFrame=0;observer?.disconnect();observer=null;for(const remove of listeners)remove();listeners=[];overlay?.remove();overlay=null;gate=null;startButton=null;startNotice=null;readButton=null;host.classList.remove('is-prologue-active');host.removeAttribute('data-prologue-state');restorePaper();}
 function finish(reason='skip'){
  if(phase!=='playing')return false;
  phase='finished';cleanup();if(reason==='skip')guardFollowthrough();onComplete?.({reason,version:PROLOGUE_VERSION,mode:staticMode?'static':'crawl'});return true;
 }
 function staticReading(fraction=0){
  if(phase!=='playing')return;stopAnimation();staticMode=true;overlay.classList.add('is-static');overlay.dataset.prologueMode='static';host.dataset.prologueState='static';viewport.tabIndex=0;viewport.setAttribute('aria-label',T.readingHint);
  if(fraction)requestAnimationFrame(()=>{if(phase==='playing'&&viewport)viewport.scrollTop=fraction*Math.max(0,viewport.scrollHeight-viewport.clientHeight);});
 }
 function layoutCrawl(){
  resizeFrame=0;if(phase!=='playing'||staticMode||!copy)return;
  const fraction=progress(),thisRun=run;stopAnimation();const from=viewport.clientHeight+C.edgeGapPx,to=-copy.offsetHeight-C.edgeGapPx;
  duration=clamp((from-to)/C.pixelsPerSecond*1000,C.minDurationMs,C.maxDurationMs);
  animation=copy.animate([{transform:`translateY(${from}px)`},{transform:`translateY(${to}px)`}],{duration,easing:'linear',fill:'both'});animation.currentTime=fraction*duration;
  animation.onfinish=()=>{if(run===thisRun)finish('ended');};if(document.hidden)animation.pause();
 }
 function scheduleLayout(){if(!resizeFrame&&phase==='playing'&&!staticMode)resizeFrame=requestAnimationFrame(layoutCrawl);}
 function eat(event){event.preventDefault();event.stopImmediatePropagation();}
 function beginReading(){
  if(!['waiting','starting'].includes(phase)||!overlay)return false;
  clearTimeout(startTimer);startTimer=0;startAttempt++;phase='playing';overlay.removeAttribute('data-prologue-awaiting-start');
  gate?.remove();gate=null;viewport.hidden=false;action.hidden=false;host.dataset.prologueState=staticMode?'static':'crawl';
  if(staticMode)staticReading();else scheduleLayout();action.focus({preventScroll:true});return true;
 }
 function audioNotReady(){
  clearTimeout(startTimer);startTimer=0;phase='waiting';retryAudio=true;overlay.dataset.prologueAwaitingStart='';host.dataset.prologueState='waiting';
  startButton.disabled=false;startButton.textContent='再試一次';startNotice.textContent='配樂尚未準備好。可以再試一次，或先閱讀序章。';startNotice.hidden=false;readButton.hidden=false;
  music?.syncScene();startButton.focus({preventScroll:true});
 }
 function startWithGesture(event){
  if(!event.isTrusted||phase!=='waiting')return;eat(event);
  phase='starting';overlay.removeAttribute('data-prologue-awaiting-start');host.dataset.prologueState='starting';startButton.disabled=true;
  startNotice.textContent='正在開始旅程…';startNotice.hidden=false;const thisRun=run,attempt=++startAttempt;
  const current=()=>run===thisRun&&attempt===startAttempt&&phase==='starting'&&overlay;
  startTimer=setTimeout(()=>{if(current())audioNotReady();},8000);
  // Invoke media.play() before leaving this native click's user activation.
  music.startFromGesture({retry:retryAudio}).then(result=>{
   if(!current())return;
   if(result.ready)beginReading();else audioNotReady();
  }).catch(()=>{if(current())audioNotReady();});
 }
 function start(){
  if(!['idle','finished'].includes(phase))return false;
  clearGuard();phase='waiting';run++;retryAudio=false;staticMode=Boolean(reduced?.matches)||typeof Element.prototype.animate!=='function';
  const paper=host.querySelector('.game-title-paper');if(paper){savedPaper={paper,hidden:paper.hidden,inert:paper.getAttribute('inert'),ariaHidden:paper.getAttribute('aria-hidden')};paper.hidden=true;paper.setAttribute('inert','');paper.setAttribute('aria-hidden','true');}
  host.classList.add('is-prologue-active');host.dataset.prologueState='waiting';
  overlay=document.createElement('section');overlay.className='game-prologue';overlay.dataset.prologue='';overlay.dataset.prologueVersion=PROLOGUE_VERSION;overlay.dataset.prologueMode=staticMode?'static':'crawl';overlay.setAttribute('aria-label',T.label);overlay.tabIndex=-1;
  overlay.dataset.prologueAwaitingStart='';
  viewport=document.createElement('div');viewport.className='prologue-viewport';viewport.dataset.prologueViewport='';copy=document.createElement('div');copy.className='prologue-copy';copy.dataset.prologueCopy='';copy.setAttribute('aria-live','off');
  PROLOGUE_PARAGRAPHS.forEach((paragraph,index)=>{const p=document.createElement('p');p.dataset.prologueParagraph=String(index+1);paragraph.split('\n').forEach((line,lineIndex)=>{if(lineIndex)p.append(document.createElement('br'));const span=document.createElement('span');span.dataset.prologueLine=`${index+1}-${lineIndex+1}`;span.textContent=line;p.append(span);});copy.append(p);});viewport.append(copy);
  action=document.createElement('button');action.type='button';action.className='prologue-hint';action.dataset.prologueSkip='';action.textContent=T.enterMenu;viewport.hidden=true;action.hidden=true;
  gate=document.createElement('div');gate.className='prologue-start-gate';gate.dataset.prologueStartGate='';
  const heading=document.createElement('h2');heading.className='prologue-start-title';heading.textContent=host.querySelector('[data-title-heading]')?.textContent||'佛陀的解憂之旅';
  startButton=document.createElement('button');startButton.type='button';startButton.className='prologue-start';startButton.dataset.prologueStart='';startButton.textContent='開始旅程';
  startNotice=document.createElement('p');startNotice.className='prologue-start-notice';startNotice.setAttribute('role','status');startNotice.hidden=true;
  readButton=document.createElement('button');readButton.type='button';readButton.className='prologue-read';readButton.dataset.prologueRead='';readButton.textContent='先閱讀序章';readButton.hidden=true;
  gate.append(heading,startButton,startNotice,readButton);overlay.append(viewport,action,gate);host.append(overlay);
  // Preload once; the marker defers playback until the ordinary Start click.
  music=initializeGameMusic();
  listen(startButton,'click',startWithGesture);
  listen(readButton,'click',event=>{if(event.isTrusted&&phase==='waiting'){eat(event);beginReading();}});
  listen(overlay,'click',event=>{if(phase!=='playing')return;const explicit=Boolean(event.target.closest('[data-prologue-skip]'));if(staticMode&&!explicit)return;if(!explicit&&window.getSelection?.()?.toString())return;eat(event);finish('skip');});
  listen(overlay,'keydown',event=>{if(phase==='playing'&&(event.key==='Escape'||(event.target.closest('[data-prologue-skip]')&&['Enter',' ','Spacebar'].includes(event.key)))){eat(event);finish('skip');}});
  listen(window,'resize',scheduleLayout);listen(document,'visibilitychange',()=>{if(!animation||phase!=='playing')return;if(document.hidden)animation.pause();else animation.play();});
  if(reduced?.addEventListener)listen(reduced,'change',event=>{if(event.matches)staticReading(progress());});
  if(typeof ResizeObserver==='function'){observer=new ResizeObserver(scheduleLayout);observer.observe(viewport);observer.observe(copy);}
  startButton.focus({preventScroll:true});return true;
 }
 return {start,finish,destroy(){if(phase==='destroyed')return;phase='destroyed';run++;cleanup();clearGuard();},get isPlaying(){return ['waiting','starting','playing'].includes(phase);}};
}
