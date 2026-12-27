// One media element per game document. Reading/story progress never enters here.
import {GAME_UI as T} from '../game-ui-text.js?v=painted-world-game-1';

export const MUSIC_SETTINGS_KEY='sutrazen.play.music.settings.v1';
export const MUSIC_POSITION_KEY='sutrazen.play.music.position.v1';
export const MUSIC_TRACKS=Object.freeze({
 story:new URL('./assets/story-65bpm.mp3?v=seamless-65bpm-phone-1',import.meta.url).href,
 explore:new URL('./assets/explore-80bpm.mp3?v=seamless-80bpm-2',import.meta.url).href,
});
const SEAMLESS_MODES=Object.freeze({story:59.08,explore:96.0});
const VOLUME=.35;
const read=(storage,key)=>{try{return JSON.parse(window[storage].getItem(key)||'null');}catch{return null;}};
const write=(storage,key,value)=>{try{window[storage].setItem(key,JSON.stringify(value));}catch{/* Music must remain optional when storage is full/unavailable. */}};
const validTime=value=>typeof value==='number'&&Number.isFinite(value)&&value>=0&&value<86400;
const AudioCtxCtor=typeof window!=='undefined'?(window.AudioContext||window.webkitAudioContext||null):null;

function detectSeamlessBounds(buffer,expectedSeconds){
 const sr=buffer.sampleRate;
 // When decodeAudioData already honored LAME/Xing gapless metadata (e.g. Chromium/Firefox),
 // use the exact authored [0, buffer.duration] zero-crossing boundaries without clipping head samples.
 if(Math.abs(buffer.duration-expectedSeconds)<=.002){
  return {buffer,loopStart:0,loopEnd:buffer.duration,loopDuration:Math.max(.1,buffer.duration)};
 }
 // Fallback for decoders that retain leading MP3 encoder delay + trailing padding:
 const ch0=buffer.getChannelData(0);
 const ch1=buffer.numberOfChannels>1?buffer.getChannelData(1):ch0;
 const scanLimit=Math.min(ch0.length,Math.floor(sr*.1));
 let firstIdx=0;
 for(let i=0;i<scanLimit;i++){
  if(Math.max(Math.abs(ch0[i]),Math.abs(ch1[i]))>.0005){firstIdx=i;break;}
 }
 const startIdx=Math.max(0,firstIdx-4);
 const loopStart=startIdx/sr;
 const loopEnd=Math.min(buffer.duration,loopStart+expectedSeconds);
 return {buffer,loopStart,loopEnd,loopDuration:Math.max(.1,loopEnd-loopStart)};
}

export function initializeGameMusic({scene='explore',settingsHost=null,translate=null}={}){
 if(window.SutraZenGameMusic){
  const existing=window.SutraZenGameMusic;
  existing.refreshLanguage?.(translate);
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
 let audioCtx=null,gainNode=null,sourceNode=null,waPlaying=false,waStartCtxTime=0,waStartOffset=0,waStartWallMs=0,waSaveTimer=0,waWatchdogTimer=0,needsCtxRecreate=false;
 const rawBuffers=Object.create(null),decodedBuffers=Object.create(null),decodingPromises=Object.create(null);
 let translateText=typeof translate==='function'?translate:value=>value;
 const localized=value=>{try{return String(translateText(value));}catch{return value;}};
 const toggles=new Set(),headings=new Set(),listeners=[];
 const listen=(target,type,handler,options)=>{target.addEventListener(type,handler,options);listeners.push(()=>target.removeEventListener(type,handler,options));};
 const awaitingStart=()=>Boolean(document.querySelector('[data-prologue-awaiting-start]'));
 const canPlay=()=>enabled&&!document.hidden&&!leaving&&!destroyed&&!awaitingStart();
 const canUseWebAudio=()=>Boolean(AudioCtxCtor&&typeof fetch==='function'&&location.protocol!=='file:');

 function setAudioSessionPlayback(){
  try{
   if(navigator.audioSession&&navigator.audioSession.type!=='playback')navigator.audioSession.type='playback';
  }catch{}
 }

 function bindAudioContextEvents(ctx){
  ctx.addEventListener('statechange',()=>{
   if(destroyed||ctx!==audioCtx)return;
   if(ctx.state==='running'){
    needsCtxRecreate=false;
    if(SEAMLESS_MODES[mode]&&canPlay()&&!waPlaying&&decodedBuffers[mode]){
     const at=!media.paused&&validTime(media.currentTime)?media.currentTime:(positions[mode]||0);
     startWebAudio(decodedBuffers[mode],at,{fadeMs:!media.paused?60:200});
    }
   }else if(ctx.state==='interrupted'||ctx.state==='closed'){
    if(waPlaying){save();stopWebAudio();}
    needsCtxRecreate=true;
   }
  });
 }

 function ensureAudioContext({recreate=false}={}){
  if(!canUseWebAudio()||destroyed)return null;
  if(recreate&&audioCtx){
   stopWebAudio();
   const old=audioCtx;
   audioCtx=null;gainNode=null;
   for(const k of Object.keys(decodedBuffers))delete decodedBuffers[k];
   for(const k of Object.keys(decodingPromises))delete decodingPromises[k];
   try{old.close();}catch{}
   needsCtxRecreate=false;
  }
  if(!audioCtx){
   setAudioSessionPlayback();
   try{
    audioCtx=new AudioCtxCtor();
    gainNode=audioCtx.createGain();
    gainNode.gain.value=0;
    gainNode.connect(audioCtx.destination);
    bindAudioContextEvents(audioCtx);
   }catch{
    audioCtx=null;gainNode=null;return null;
   }
  }
  return audioCtx;
 }

 function isAudioClockFrozen(){
  return Boolean(waPlaying&&audioCtx&&waStartWallMs>0&&(Date.now()-waStartWallMs)>450&&(audioCtx.currentTime-waStartCtxTime)<.05);
 }

 function unlockAudioContext(){
  setAudioSessionPlayback();
  const shouldRecreate=Boolean(audioCtx&&(needsCtxRecreate||audioCtx.state==='interrupted'||audioCtx.state==='closed'||isAudioClockFrozen()));
  const ctx=ensureAudioContext({recreate:shouldRecreate});
  if(ctx&&ctx.state!=='running'){
   try{ctx.resume().catch(()=>{});}catch{}
  }
  if(shouldRecreate&&SEAMLESS_MODES[mode]&&enabled)loadSeamlessBuffer(mode);
  return ctx;
 }

 function waCurrentTime(){
  const entry=mode?decodedBuffers[mode]:null;
  if(!waPlaying||!audioCtx||!entry)return positions[mode]||0;
  const elapsed=Math.max(0,audioCtx.currentTime-waStartCtxTime);
  const d=entry.loopDuration;
  return (((waStartOffset+elapsed)%d)+d)%d;
 }

 function stopWebAudio(){
  clearInterval(waSaveTimer);waSaveTimer=0;
  clearTimeout(waWatchdogTimer);waWatchdogTimer=0;
  if(sourceNode){
   try{sourceNode.stop();sourceNode.disconnect();}catch{}
   sourceNode=null;
  }
  waPlaying=false;waStartWallMs=0;
 }

 function startWebAudio(entry,offsetSec,{fadeMs=250}={}){
  if(!audioCtx||!gainNode||audioCtx.state!=='running'||!canPlay())return false;
  stopWebAudio();
  stopFade();
  if(!media.paused)media.pause();
  pendingSeek=null;
  const src=audioCtx.createBufferSource();
  src.buffer=entry.buffer;
  src.loop=true;
  src.loopStart=entry.loopStart;
  src.loopEnd=entry.loopEnd;
  src.connect(gainNode);
  const d=entry.loopDuration;
  const normOffset=(((offsetSec%d)+d)%d);
  const now=audioCtx.currentTime;
  const activeCtx=audioCtx;
  gainNode.gain.cancelScheduledValues(now);
  if(fadeMs>0){
   gainNode.gain.setValueAtTime(0,now);
   gainNode.gain.linearRampToValueAtTime(VOLUME,now+fadeMs/1000);
  }else{
   gainNode.gain.setValueAtTime(VOLUME,now);
  }
  src.start(now,entry.loopStart+normOffset);
  sourceNode=src;waPlaying=true;waStartCtxTime=now;waStartOffset=normOffset;waStartWallMs=Date.now();
  blocked=false;failed=false;
  clearInterval(waSaveTimer);
  waSaveTimer=setInterval(()=>{if(waPlaying&&Date.now()-lastSaved>2000)save();},2200);
  // iOS Standalone PWA can report AudioContext.state === 'running' with a frozen hardware clock
  // after backgrounding. Detect a stalled clock within 500ms and fall back cleanly to <audio>.
  clearTimeout(waWatchdogTimer);
  waWatchdogTimer=window.setTimeout(()=>{
   waWatchdogTimer=0;
   if(destroyed||!waPlaying||audioCtx!==activeCtx||!canPlay())return;
   if(audioCtx.currentTime-now<.05){
    save();stopWebAudio();needsCtxRecreate=true;
    playMedia();
   }
  },500);
  updateControls();
  return true;
 }

 function loadSeamlessBuffer(targetMode){
  const expected=SEAMLESS_MODES[targetMode];
  if(!expected||!canUseWebAudio()||destroyed)return Promise.resolve(null);
  if(decodedBuffers[targetMode])return Promise.resolve(decodedBuffers[targetMode]);
  if(decodingPromises[targetMode])return decodingPromises[targetMode];
  const ctx=ensureAudioContext();
  if(!ctx)return Promise.resolve(null);
  const getRaw=rawBuffers[targetMode]
   ?Promise.resolve(rawBuffers[targetMode].slice(0))
   :fetch(MUSIC_TRACKS[targetMode])
     .then(res=>{if(!res.ok)throw new Error('HTTP '+res.status);return res.arrayBuffer();})
     .then(ab=>{rawBuffers[targetMode]=ab;return ab.slice(0);});
  decodingPromises[targetMode]=getRaw
   .then(ab=>ctx.decodeAudioData(ab))
   .then(buf=>{
    if(destroyed||ctx!==audioCtx)return null;
    const entry=detectSeamlessBounds(buf,expected);
    decodedBuffers[targetMode]=entry;
    if(mode===targetMode&&canPlay()&&!waPlaying&&audioCtx?.state==='running'){
     const at=!media.paused&&validTime(media.currentTime)?media.currentTime:(positions[targetMode]||0);
     startWebAudio(entry,at,{fadeMs:!media.paused?60:250});
    }
    return entry;
   })
   .catch(()=>{decodingPromises[targetMode]=null;return null;});
  return decodingPromises[targetMode];
 }

 function snapshot(){
  const playing=(waPlaying&&audioCtx?.state==='running')||(!media.paused&&!media.ended);
  return {
   enabled,mode,reason,blocked,failed,playing,
   currentTime:waPlaying?waCurrentTime():media.currentTime,
   src:waPlaying?(MUSIC_TRACKS[mode]||''):(media.currentSrc||media.src),
   loop:waPlaying?true:media.loop,
   muted:waPlaying?false:media.muted,
   volume:waPlaying?VOLUME:media.volume,
   readyState:waPlaying?4:media.readyState,
   awaitingStart:awaitingStart(),
   engine:waPlaying?'webaudio':'media',
  };
 }
 function updateControls(){
  const text=localized(enabled?T.musicOff:T.musicOn);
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
  if(mode){
   const at=waPlaying?waCurrentTime():(pendingSeek?.mode===mode?pendingSeek.time:media.currentTime);
   if(validTime(at))positions[mode]=at;
  }
  write('sessionStorage',MUSIC_POSITION_KEY,{version:1,...positions});lastSaved=Date.now();
 }
 function pause(){requestId++;pendingPlay=false;pendingGesture=false;playPromise=null;stopFade();stopWebAudio();media.pause();updateControls();}
 function restoreTime(){
  if(!pendingSeek||pendingSeek.mode!==mode||media.readyState<1)return;
  const target=pendingSeek.time;
  try{media.currentTime=Number.isFinite(media.duration)?Math.min(target,Math.max(0,media.duration-.05)):target;pendingSeek=null;}catch{/* A later loadedmetadata/canplay will retry. */}
 }
 function play({gesture=false}={}){
  if(!canPlay())return Promise.resolve(false);
  if(SEAMLESS_MODES[mode]&&canUseWebAudio()){
   if(waPlaying&&audioCtx&&audioCtx.state!=='running'){
    save();stopWebAudio();
   }
   const ctx=gesture?unlockAudioContext():ensureAudioContext();
   loadSeamlessBuffer(mode);
   const entry=decodedBuffers[mode];
   if(waPlaying&&ctx?.state==='running'){
    updateControls();
    return Promise.resolve(true);
   }
   if(entry&&ctx){
    if(ctx.state==='running'){
     const at=!media.paused&&validTime(media.currentTime)?media.currentTime:(positions[mode]||0);
     return Promise.resolve(startWebAudio(entry,at,{fadeMs:!media.paused?60:250}));
    }
    if(gesture){
     // On iOS PWA after app switching, start <audio> immediately inside the trusted gesture
     // if resume doesn't resolve right away, then hand off smoothly once AudioContext runs.
     const id=++requestId;pendingPlay=true;pendingGesture=true;
     playPromise=ctx.resume().then(()=>{
      if(id!==requestId||destroyed)return false;
      pendingPlay=false;pendingGesture=false;playPromise=null;
      if(!canPlay())return false;
      if(ctx.state==='running'){
       const at=!media.paused&&validTime(media.currentTime)?media.currentTime:(positions[mode]||0);
       return startWebAudio(entry,at,{fadeMs:!media.paused?60:250});
      }
      needsCtxRecreate=true;
      return playMedia({gesture:true});
     }).catch(()=>{
      if(id!==requestId||destroyed)return false;
      pendingPlay=false;pendingGesture=false;playPromise=null;
      needsCtxRecreate=true;
      return playMedia({gesture:true});
     });
     return playPromise;
    }
   }
  }
  return playMedia({gesture});
 }
 function playMedia({gesture=false}={}){
  if(!canPlay())return Promise.resolve(false);
  if(waPlaying&&audioCtx?.state==='running'){updateControls();return Promise.resolve(true);}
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
  const hosted=document.getElementById('ag-hosted-view');
  const hostedKind=document.body.dataset.gameView;
  if(hosted&&!hosted.hidden&&hostedKind){
   if(hostedKind==='reader'||hostedKind==='shelf')return {mode:'story',reason:hostedKind};
   if(hostedKind==='city')return {mode:'explore',reason:'city'};
  }
  if(scene==='reader')return {mode:'story',reason:'reader'};
  if(document.querySelector('[data-journey-ending]:not([hidden])'))return {mode:'story',reason:'ending'};
  if(document.querySelector('[data-train-opening]'))return {mode:'story',reason:'train'};
  if(document.querySelector('[data-prologue]'))return {mode:'story',reason:'prologue'};
  if(document.querySelector('#game-title-screen:not([hidden])'))return {mode:'story',reason:'title'};
  return {mode:scene==='shelf'?'story':'explore',reason:scene};
 }
 function sync({gesture=false}={}){
  syncQueued=false;if(destroyed||leaving)return;
  const next=sceneNow();reason=next.reason;
  if(gesture&&canUseWebAudio())unlockAudioContext();
  if(mode!==next.mode){
   if(mode)save();pause();mode=next.mode;blocked=false;failed=false;
   pendingSeek={mode,time:positions[mode]};
   if(SEAMLESS_MODES[mode]&&enabled&&canUseWebAudio())loadSeamlessBuffer(mode);
   media.preload=enabled?'auto':'none';media.src=MUSIC_TRACKS[mode];media.load();
  }
  updateControls();
  if(!canPlay()){if(waPlaying||!media.paused||pendingPlay)pause();return Promise.resolve(false);}
  return play({gesture});
 }
 function recoverForeground(){
  if(destroyed||document.hidden)return;
  // iOS Standalone PWA often fires pagehide when switching apps, then returns via
  // visibilitychange/focus WITHOUT firing pageshow. Clear stale leaving state whenever visible.
  leaving=false;
  if(!canPlay())return;
  setAudioSessionPlayback();
  if(mode&&media.readyState<2&&media.src){
   pendingSeek={mode,time:positions[mode]};
   try{media.preload=enabled?'auto':'none';media.load();}catch{}
  }
  if(SEAMLESS_MODES[mode]&&canUseWebAudio()){
   if(waPlaying&&audioCtx&&(audioCtx.state!=='running'||isAudioClockFrozen())){save();stopWebAudio();}
   const shouldRecreate=Boolean(audioCtx&&(needsCtxRecreate||audioCtx.state==='interrupted'||audioCtx.state==='closed'||isAudioClockFrozen()));
   const ctx=ensureAudioContext({recreate:shouldRecreate});
   if(shouldRecreate&&enabled)loadSeamlessBuffer(mode);
   if(ctx&&ctx.state!=='running'){
    ctx.resume().then(()=>{
     if(!destroyed&&canPlay()&&ctx===audioCtx&&ctx.state==='running')sync();
    }).catch(()=>{});
    // Also attempt <audio> resume so iOS PWA restores sound right away if allowed before next tap.
    window.setTimeout(()=>{
     if(!destroyed&&canPlay()&&!waPlaying&&media.paused)playMedia();
    },120);
    return;
   }
  }
  sync();
 }
 function startFromGesture({retry=false}={}){
  if(!document.hidden)leaving=false;
  if(canUseWebAudio())unlockAudioContext();
  if(enabled&&(retry||failed)){
   save();pause();failed=false;blocked=false;pendingSeek={mode,time:positions[mode]};media.preload='auto';media.load();
  }
  // play() runs synchronously inside the native Start click. The promise only
  // controls when the history becomes visible; it is not an autoplay workaround.
  return Promise.resolve(sync({gesture:true})).then(started=>{
   if(!enabled)return {ready:true,enabled:false};
   if(waPlaying&&audioCtx?.state==='running')return {ready:true,enabled:true};
   if(!started||media.paused||media.ended||media.readyState<2)return {ready:false,enabled:true};
   stopFade();try{media.volume=VOLUME;}catch{}updateControls();
   return {ready:!media.muted&&media.volume>0,enabled:true};
  });
 }
 function schedule(){if(syncQueued||destroyed)return;syncQueued=true;queueMicrotask(sync);}
 function setEnabled(value){
  enabled=Boolean(value);write('localStorage',MUSIC_SETTINGS_KEY,{version:1,enabled});
  if(enabled){
   if(!document.hidden)leaving=false;
   blocked=false;
   if(failed){failed=false;media.preload='auto';media.load();}
   play({gesture:true});
  }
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
  if(!section){section=document.createElement('section');section.dataset.gameMusicSettings='';const heading=document.createElement('h3');section.append(heading);container.append(section);}
  const heading=section.querySelector('h3');if(heading){headings.add(heading);heading.textContent=localized(T.music);}
  attachToggle(section);
 }
 function refreshLanguage(nextTranslate){
  if(typeof nextTranslate==='function')translateText=nextTranslate;
  updateControls();
  for(const heading of headings){if(!heading.isConnected)headings.delete(heading);else heading.textContent=localized(T.music);}
 }
 listen(media,'loadedmetadata',restoreTime);listen(media,'canplay',restoreTime);
 listen(media,'timeupdate',()=>{if(!waPlaying&&Date.now()-lastSaved>2000)save();});
 listen(media,'error',()=>{if(!destroyed&&!waPlaying&&media.error){pendingPlay=false;failed=true;blocked=false;updateControls();}});
 // Calling play within the trusted interaction also unlocks iPad/iOS PWA Safari audio after app switching.
 const gesture=event=>{
  if(!event.isTrusted||event.target.closest?.('[data-game-music-toggle]'))return;
  if(!document.hidden)leaving=false;
  sync({gesture:true});
 };
 listen(document,'pointerdown',gesture,true);listen(document,'touchend',gesture,true);listen(document,'click',gesture,true);listen(document,'keydown',gesture,true);
 listen(document,'visibilitychange',()=>{
  if(document.hidden){needsCtxRecreate=true;save();pause();}
  else{leaving=false;recoverForeground();}
 });
 listen(window,'focus',()=>{if(!document.hidden)leaving=false;recoverForeground();});
 listen(window,'pagehide',()=>{leaving=true;needsCtxRecreate=true;save();pause();});
 listen(window,'pageshow',event=>{
  leaving=false;
  if(event.persisted){
   needsCtxRecreate=true;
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
  recoverForeground();
 });
 listen(window,'storage',event=>{if(event.key!==MUSIC_SETTINGS_KEY)return;const value=read('localStorage',MUSIC_SETTINGS_KEY);if(typeof value?.enabled==='boolean'){enabled=value.enabled;if(enabled)play();else{save();pause();}updateControls();}});
 const observer=new MutationObserver(schedule);observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden']});
 const api={getState:snapshot,setEnabled,toggle:()=>setEnabled(!enabled),attachSettings,refreshLanguage,syncScene:sync,startFromGesture,prepareNavigation(){leaving=true;save();pause();},destroy(){if(destroyed)return;save();pause();destroyed=true;observer.disconnect();for(const off of listeners)off();for(const button of toggles)button.remove();media.remove();style.remove();if(audioCtx){try{audioCtx.close();}catch{}audioCtx=null;gainNode=null;}delete document.body.dataset.gameMusic;delete window.SutraZenGameMusic;}};
 window.SutraZenGameMusic=api;
 if(settingsHost)attachSettings(settingsHost);
 sync();return api;
}
