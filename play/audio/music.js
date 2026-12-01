// One media element per game document. Reading/story progress never enters here.
import {GAME_UI as T} from '../game-ui-text.js?v=painted-world-game-1';

export const MUSIC_SETTINGS_KEY='sutrazen.play.music.settings.v1';
export const MUSIC_POSITION_KEY='sutrazen.play.music.position.v1';
export const MUSIC_TRACKS=Object.freeze({
 story:new URL('./assets/story-65bpm.mp3',import.meta.url).href,
 explore:new URL('./assets/explore-80bpm.mp3',import.meta.url).href,
});
const VOLUME=.35;
const read=(storage,key)=>{try{return JSON.parse(window[storage].getItem(key)||'null');}catch{return null;}};
const write=(storage,key,value)=>{try{window[storage].setItem(key,JSON.stringify(value));}catch{/* Music must remain optional when storage is full/unavailable. */}};
const validTime=value=>typeof value==='number'&&Number.isFinite(value)&&value>=0&&value<86400;

export function initializeGameMusic({scene='explore',settingsHost=null}={}){
 if(window.SutraZenGameMusic){
  const existing=window.SutraZenGameMusic;
  if(settingsHost)existing.attachSettings(settingsHost);
  existing.syncScene?.();
  return existing;
 }
 const style=document.createElement('link');style.rel='stylesheet';style.href=new URL('./music.css?v=joy-walk-game-1',import.meta.url).href;
 document.head.append(style);
 const preference=read('localStorage',MUSIC_SETTINGS_KEY),saved=read('sessionStorage',MUSIC_POSITION_KEY);
 let enabled=typeof preference?.enabled==='boolean'?preference.enabled:true;
 const positions={story:validTime(saved?.story)?saved.story:0,explore:validTime(saved?.explore)?saved.explore:0};
 const media=document.createElement('audio');media.id='game-background-music';media.hidden=true;media.loop=true;media.preload='auto';try{media.volume=VOLUME;}catch{}media.setAttribute('playsinline','');
 document.body.append(media);
 let mode=null,reason=null,blocked=false,failed=false,leaving=false,destroyed=false;
 let pendingSeek=null,requestId=0,pendingPlay=false,pendingGesture=false,playPromise=null,fadeFrame=0,lastSaved=0,syncQueued=false;
 const toggles=new Set(),listeners=[];
 const listen=(target,type,handler,options)=>{target.addEventListener(type,handler,options);listeners.push(()=>target.removeEventListener(type,handler,options));};
 const awaitingStart=()=>Boolean(document.querySelector('[data-prologue-awaiting-start]'));
 const canPlay=()=>enabled&&!document.hidden&&!leaving&&!destroyed&&!awaitingStart();
 function snapshot(){return {enabled,mode,reason,blocked,failed,playing:!media.paused&&!media.ended,currentTime:media.currentTime,src:media.currentSrc||media.src,loop:media.loop,muted:media.muted,volume:media.volume,readyState:media.readyState,awaitingStart:awaitingStart()};}
 function updateControls(){
  const text=enabled?T.musicOff:T.musicOn;
  for(const button of toggles){
   if(!button.isConnected){toggles.delete(button);continue;}
   if(button.textContent!==text)button.textContent=text;
   const pressed=String(enabled);
   if(button.getAttribute('aria-pressed')!==pressed)button.setAttribute('aria-pressed',pressed);
   if(button.getAttribute('aria-label')!==text)button.setAttribute('aria-label',text);
  }
  document.body.dataset.gameMusic=mode||'';
 }
 function stopFade(){cancelAnimationFrame(fadeFrame);fadeFrame=0;}
 function fadeIn(){
  stopFade();const start=performance.now();try{media.volume=0;}catch{}
  const frame=now=>{if(!canPlay()||media.paused)return;try{media.volume=VOLUME*Math.min(1,(now-start)/250);}catch{}if(now-start<250)fadeFrame=requestAnimationFrame(frame);else fadeFrame=0;};
  fadeFrame=requestAnimationFrame(frame);
 }
 function save(){
  if(mode){const at=pendingSeek?.mode===mode?pendingSeek.time:media.currentTime;if(validTime(at))positions[mode]=at;}
  write('sessionStorage',MUSIC_POSITION_KEY,{version:1,...positions});lastSaved=Date.now();
 }
 function pause(){requestId++;pendingPlay=false;pendingGesture=false;playPromise=null;stopFade();media.pause();updateControls();}
 function restoreTime(){
  if(!pendingSeek||pendingSeek.mode!==mode||media.readyState<1)return;
  const target=pendingSeek.time;
  try{media.currentTime=Number.isFinite(media.duration)?Math.min(target,Math.max(0,media.duration-.05)):target;pendingSeek=null;}catch{/* A later loadedmetadata/canplay will retry. */}
 }
 function play({gesture=false}={}){
  if(!canPlay())return Promise.resolve(false);
  if(!media.paused){updateControls();return Promise.resolve(true);}
  if(pendingPlay&&(!gesture||pendingGesture))return playPromise;
  const id=++requestId;pendingPlay=true;pendingGesture=gesture;restoreTime();
  let attempt;
  try{attempt=media.play();}catch(error){attempt=Promise.reject(error);}
  playPromise=Promise.resolve(attempt).then(()=>{
   if(id!==requestId||destroyed)return false;pendingPlay=false;pendingGesture=false;playPromise=null;blocked=false;failed=false;
   if(!canPlay()){pause();return false;}fadeIn();updateControls();return !media.paused&&!media.ended;
  }).catch(error=>{
   if(id!==requestId||destroyed)return false;pendingPlay=false;pendingGesture=false;playPromise=null;
   if(error?.name==='AbortError')return false;
   blocked=error?.name==='NotAllowedError';failed=!blocked;updateControls();return false;
  });
  return playPromise;
 }
 function sceneNow(){
  if(scene==='reader')return {mode:'story',reason:'reader'};
  if(document.querySelector('[data-journey-ending]'))return {mode:'story',reason:'ending'};
  if(document.querySelector('[data-train-opening]'))return {mode:'story',reason:'train'};
  if(document.querySelector('[data-prologue]'))return {mode:'story',reason:'prologue'};
  if(document.querySelector('#game-title-screen:not([hidden])'))return {mode:'story',reason:'title'};
  return {mode:scene==='shelf'?'story':'explore',reason:scene};
 }
 function sync({gesture=false}={}){
  syncQueued=false;if(destroyed||leaving)return;
  const next=sceneNow();reason=next.reason;
  if(mode!==next.mode){
   if(mode)save();pause();mode=next.mode;blocked=false;failed=false;
   pendingSeek={mode,time:positions[mode]};media.preload=enabled?'auto':'none';media.src=MUSIC_TRACKS[mode];media.load();
  }
  updateControls();
  if(!canPlay()){if(!media.paused||pendingPlay)pause();return Promise.resolve(false);}
  return play({gesture});
 }
 function startFromGesture({retry=false}={}){
  if(enabled&&(retry||failed)){
   save();pause();failed=false;blocked=false;pendingSeek={mode,time:positions[mode]};media.preload='auto';media.load();
  }
  // play() runs synchronously inside the native Start click. The promise only
  // controls when the history becomes visible; it is not an autoplay workaround.
  return Promise.resolve(sync({gesture:true})).then(started=>{
   if(!enabled)return {ready:true,enabled:false};
   if(!started||media.paused||media.ended||media.readyState<2)return {ready:false,enabled:true};
   stopFade();try{media.volume=VOLUME;}catch{}updateControls();
   return {ready:!media.muted&&media.volume>0,enabled:true};
  });
 }
 function schedule(){if(syncQueued||destroyed)return;syncQueued=true;queueMicrotask(sync);}
 function setEnabled(value){
  enabled=Boolean(value);write('localStorage',MUSIC_SETTINGS_KEY,{version:1,enabled});
  if(enabled){blocked=false;if(failed){failed=false;media.preload='auto';media.load();}play({gesture:true});}
  else{save();pause();}
  updateControls();
 }
 function attachToggle(container){
  if(!container)return null;
  let button=container.querySelector(':scope > [data-game-music-toggle]');
  if(button){toggles.add(button);return button;}
  button=document.createElement('button');button.type='button';button.dataset.gameMusicToggle='';button.className='game-music-toggle';
  button.addEventListener('click',event=>{event.preventDefault();event.stopImmediatePropagation();setEnabled(!enabled);});
  button.addEventListener('keydown',event=>{if(['Enter',' ','Spacebar'].includes(event.key))event.stopPropagation();});
  container.append(button);toggles.add(button);updateControls();return button;
 }
 function attachSettings(container){
  if(!container)return;
  let section=container.querySelector('[data-game-music-settings]');
  if(!section){section=document.createElement('section');section.dataset.gameMusicSettings='';const heading=document.createElement('h3');heading.textContent=T.music;section.append(heading);container.append(section);}
  attachToggle(section);
 }
 listen(media,'loadedmetadata',restoreTime);listen(media,'canplay',restoreTime);
 listen(media,'timeupdate',()=>{if(Date.now()-lastSaved>2000)save();});
 listen(media,'error',()=>{if(!destroyed&&media.error){pendingPlay=false;failed=true;blocked=false;updateControls();}});
 // Calling play within the trusted interaction also unlocks iPad/Safari audio.
 const gesture=event=>{if(!event.isTrusted||event.target.closest?.('[data-game-music-toggle]'))return;sync({gesture:true});};
 listen(document,'pointerdown',gesture,true);listen(document,'keydown',gesture,true);
 listen(document,'visibilitychange',()=>{if(document.hidden){save();pause();}else sync();});
 listen(window,'pagehide',()=>{leaving=true;save();pause();});
 listen(window,'pageshow',event=>{
  leaving=false;
  if(event.persisted){
   // A restored document can retain its JS owner while resetting media time.
   // Other journey pages may also have advanced the song or changed mute.
   const saved=read('sessionStorage',MUSIC_POSITION_KEY),preference=read('localStorage',MUSIC_SETTINGS_KEY);
   for(const key of ['story','explore'])if(validTime(saved?.[key]))positions[key]=saved[key];
   if(typeof preference?.enabled==='boolean')enabled=preference.enabled;
   pause();
   if(mode){
    pendingSeek={mode,time:positions[mode]};media.preload=enabled?'auto':'none';
    // Some engines reset their decoder after pageshow. A deliberate reload
    // makes the next metadata event, rather than the stale decoder, seek.
    media.load();
   }
  }
  sync();
 });
 listen(window,'storage',event=>{if(event.key!==MUSIC_SETTINGS_KEY)return;const value=read('localStorage',MUSIC_SETTINGS_KEY);if(typeof value?.enabled==='boolean'){enabled=value.enabled;if(enabled)play();else{save();pause();}updateControls();}});
 const observer=new MutationObserver(schedule);observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden']});
 const api={getState:snapshot,setEnabled,toggle:()=>setEnabled(!enabled),attachSettings,syncScene:sync,startFromGesture,prepareNavigation(){leaving=true;save();pause();},destroy(){if(destroyed)return;save();pause();destroyed=true;observer.disconnect();for(const off of listeners)off();for(const button of toggles)button.remove();media.remove();style.remove();delete document.body.dataset.gameMusic;delete window.SutraZenGameMusic;}};
 window.SutraZenGameMusic=api;
 if(settingsHost)attachSettings(settingsHost);
 sync();return api;
}
