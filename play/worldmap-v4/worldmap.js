import {store} from '../collection/store.js?v=seven-factors-polish-20261231-1';
import {routeStatus,routeBooks} from '../route/selectors.js?v=seven-factors-polish-20261231-1';
import {canStartGameBook,canReviewGameBook,getGameBookAccess} from '../route/eligibility.js?v=seven-factors-polish-20261231-1';
import {routeMetadata} from '../route/metadata.js?v=joy-walk-game-1';
import {initializeGameShell,GAME_URLS} from '../game-shell.js?v=game-four-languages-20261212-1';
import {initializeTitleScreen} from '../title-screen.js?v=game-four-languages-20261212-1';
import {initializeTrainOpening} from '../opening/opening.js?v=game-four-languages-20261212-1';
import {createMapCamera} from './camera.js?v=joy-walk-game-1';
import {initializeStoryDialogue} from '../story/dialogue.js?v=singleton-store-20261220-2';
import {storyStore} from '../story/store.js?v=joy-walk-game-1';
import {pendingStory} from '../story/pending.js?v=joy-walk-game-1';
import {consumeFirstCompletionReceipt} from '../story/completion-receipt.js?v=joy-walk-game-1';
import {getRequiredStoryEvent,ENDING_FINISHED_ID} from '../story/flow.js?v=singleton-store-20261220-2';
import {BOOK_FLOWS,ENDING_EVENTS} from '../story/handoff.js?v=joy-walk-game-1';
import {initializeJourneyEnding} from '../ending/ending.js?v=game-four-languages-20261212-1';
import {initializeDoubtStage} from '../story/doubt-stage.js?v=game-four-languages-20261212-1';
import {STORY_UI,STORY_SCENES} from '../story/data.js?v=joy-walk-game-1';
import {compactCompletionFeedback} from './completion-feedback.js?v=game-four-languages-20261212-1';
import {WORLD,LANDMARKS,MEMBERS,NODES,EDGES,GEOGRAPHIC_ROAD,MAP_CONNECTIONS,conceptAnchor,sourceGroupAnchor,PRIMARY_BOOK_LANDMARK} from './data.js?v=joy-walk-game-1';
import {T} from './text.js?v=joy-walk-game-1';
import {getMapMode,getMapURL,setMapMode} from '../map-mode.js?v=title-north-books-1';

const $=s=>document.querySelector(s);
const books=new Map(routeBooks.map(b=>[b.id,b]));
const nodes=new Map(NODES.map(n=>[n.id,n]));
const params=new URLSearchParams(location.search);
// The explicit 2D fallback must not send a failed WebGL browser back into 3D.
if(params.get('mapMode')==='2d')setMapMode('2d');
const gameEntry=/^\/(?:game|game2D)(?:\/|$)/.test(location.pathname);
const catalogURL=new URL('../collection/catalog.js',import.meta.url);
const asset=p=>new URL(p,import.meta.url).href;
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let camera=null,active=false,links='none',labels=true,selected=null,lastFocus=null,completed=params.get('completed');
const dialog=$('#wm-dialog'),content=$('#wm-dialog-content');
const shell=initializeGameShell({active:'map',onMap:()=>activateMap()});
shell.mountMapControls({primary:$('.wm-main-action'),tools:$('.wm-tools'),menu:$('.wm-menu-action')});
const opening=initializeTrainOpening();
const toolsDialog=$('#wm-tools-dialog');let toolsFocus=null;
let doubtStage=null,activeStoryScene=null,activeStoryContext=null,activeStoryReplay=false;
let endingEventId=null;
const ending=initializeJourneyEnding({
 onCheckpoint:({eventId,paragraphIndex})=>{if(endingEventId&&endingEventId!==eventId)storyStore.markSeen(endingEventId);endingEventId=eventId;pendingStory.set(eventId,'ending',paragraphIndex);},
 onComplete:()=>finishEnding('map'),onShelf:()=>finishEnding('shelf'),
});
const story=initializeStoryDialogue({
 host:$('#game-content'),onClose:()=>$('[data-wm-next]').focus({preventScroll:true}),
 getCompletionFeedback:scene=>completionDetails(scene.bookId),
 onScene:(scene,{context=null,replay=false}={})=>{
  activeStoryScene=scene;activeStoryContext=context;activeStoryReplay=replay;syncDoubtStage();camera?.refresh();
  if(scene?.bookId&&landmarkFor(scene.bookId)){const l=landmarkFor(scene.bookId);selected=l.id;camera?.focus({x:l.x,y:l.y});}
 },
 onDismiss:()=>returnToFreeMap(),
 onAction:(scene,{replay})=>{
  if(replay){returnToFreeMap();return;}
  if(scene.action==='start-ending'){startEnding();return;}
  if(scene.action==='enter-book'){openReader(scene.bookId,{bypassStory:true});return;}
  if(scene.action==='advance-route'){const book=currentBook();if(book)openReader(book.id);else showEnding();return;}
  returnToFreeMap();
 }
});
$('[data-wm-story-replay]').textContent=STORY_UI.replay;
$('[data-wm-train-replay]').textContent=STORY_UI.replayTrain;
$('[data-wm-completion-replay]').textContent=STORY_UI.replayCompletion;
function syncDoubtStage(){
 const done=store.get().completed.includes('four-truths');
 const state=activeStoryScene?.doubtState||(!done&&storyStore.hasSeen('four-truths.doubt-at-gate.01')?'waiting':'hidden');
 doubtStage?.update({state});
}
function returnToFreeMap(){
 clearCompletionNotice();render();
 if(resumeEntryStory({includeEntry:false})||returnToPreferredMap())return;
 const book=currentBook();if(book){const l=landmarkFor(book.id);selected=l.id;camera?.focus({x:l.x,y:l.y});}
 $('[data-wm-next]').focus({preventScroll:true});
}
function startEnding(checkpoint=null){
 if(!status().endingAvailable||ending.isPlaying)return false;
 story.close({restoreFocus:false});dialog.close();toolsDialog.close();endingEventId=null;
 return ending.start({eventId:checkpoint?.sceneId||ENDING_EVENTS[0].id,paragraphIndex:checkpoint?.paragraphIndex||0});
}
function finishEnding(destination){
 storyStore.markSeen(ENDING_FINISHED_ID);pendingStory.clear();endingEventId=null;clearCompletionNotice();
 if(destination==='shelf'){window.SutraZenGameMusic?.prepareNavigation?.();location.assign(GAME_URLS.shelf);return;}
 returnToFreeMap();
 const notice=$('#wm-storage-notice');notice.textContent='旅程已完成。你可以查看城池，或到書架自由複習繪本。';notice.hidden=false;
}
function mainlineStoryOpen(){return story.isOpen&&!activeStoryReplay;}
function focusMainlineStory(){$('.story-dialogue__next').focus({preventScroll:true});}
document.addEventListener('click',event=>{
 if(!mainlineStoryOpen()||event.target.closest('.story-dialogue'))return;
 const entry=event.target.closest('[data-game-nav],[data-wm-next],[data-wm-current],[data-wm-next-station],[data-wm-landmark],[data-wm-book],[data-wm-read],[data-wm-tools-open]');
 if(entry){event.preventDefault();event.stopImmediatePropagation();focusMainlineStory();}
},true);
toolsDialog.addEventListener('close',()=>!story.isOpen&&toolsFocus?.isConnected&&toolsFocus.focus({preventScroll:true}));
const status=()=>{const s=store.get();return routeStatus(s.completed,s.positions,routeMetadata.get());};
const currentBook=()=>books.get(status().nextBookId)||null;
function recoverMapExploration(){
 if(!camera)return;
 if(camera.getState().canReturn)camera.returnFromOverview();
 if(camera.getState().overview){const l=landmarkFor(currentBook()?.id||'four-truths');selected=l.id;camera.focus({x:l.x,y:l.y});render();}
}
function mapInsets(){
 const bottom=parseFloat(getComputedStyle(document.body).getPropertyValue('--game-dock-height'))||0;
 const panel=$('.story-dialogue'),top=activeStoryScene?.doubtState&&panel&&!panel.hidden?Math.max(0,panel.getBoundingClientRect().bottom+8):0;
 return {top:Math.min(top,Math.max(0,innerHeight-bottom-100)),left:0,right:0,bottom};
}
const landmarkFor=id=>LANDMARKS.find(l=>l.id===PRIMARY_BOOK_LANDMARK[id]);
const revealed=(l,s)=>l.bookId!=='four-fruits-ten-fetters'||s.finalChapterRevealed;
const name=(l,s)=>revealed(l,s)?T.names[l.id]:T.unknown;
const access=(l,s)=>getGameBookAccess(l.bookId,s.completedBookIds,store.get().positions);
function sourceLines(){
 const chosen=LANDMARKS.find(l=>l.id===selected);
 const paths=EDGES.map(e=>{
  const p=sourceGroupAnchor(e.fromGroup)||conceptAnchor(e.from),q=sourceGroupAnchor(e.toGroup)||conceptAnchor(e.to);
  const direct=chosen&&(e.from===chosen.conceptId||e.to===chosen.conceptId);
  const coast=e.kind==='return'||e.id==='overview-branch-road-overview-eightfold-overview';
  const d=coast?GEOGRAPHIC_ROAD:'M'+p.x+' '+p.y+'L'+q.x+' '+q.y;
  return '<path class="wm-relation '+(direct?'is-direct ':'')+((links==='none'||(links==='direct'&&!direct))?'is-hidden':'')+'" data-source-edge="'+e.id+'" data-from="'+e.from+'" data-to="'+e.to+'" d="'+d+'"/>';
 }).join('');
 const extra=MAP_CONNECTIONS.map(c=>'<path class="wm-display-connector '+((links==='all'||(links==='direct'&&c.landmarkIds.includes(chosen?.id)))?'':'is-hidden')+'" data-display-route="'+c.id+'" data-is-source-relation="false" d="'+c.d+'"/>').join('');
 return paths+extra;
}
function mountWorld(){
 const marks=LANDMARKS.map(l=>'<button class="wm-landmark '+(l.type==='scroll'?'is-scroll':'')+'" data-wm-landmark="'+l.id+'" data-landmark="'+l.id+'" data-book="'+(l.bookId||'')+'" data-concept="'+l.conceptId+'" style="--x:'+l.x+'px;--y:'+l.y+'px"><span class="wm-pin" aria-hidden="true"></span><span class="wm-label"></span><span class="wm-status-chip"></span></button>').join('');
 $('#wm-host').innerHTML='<div class="wm-viewport" tabindex="0" aria-label="'+T.cameraLabel+'"><div class="wm-world" data-world-size="1600x900"><img class="wm-background" src="'+asset('assets/worldmap-master-concept.png')+'" width="1600" height="900" alt="'+T.worldAlt+'"><svg class="wm-geography" viewBox="0 0 1600 900" aria-hidden="true"></svg><div class="wm-fog-layer"></div><svg class="wm-lines" viewBox="0 0 1600 900" aria-hidden="true"></svg>'+marks+'<img class="wm-traveler" src="'+new URL('../visual-v2/assets/kitten-rowboat-concept.png',import.meta.url).href+'" alt="'+T.travelerAlt+'"></div><div class="wm-load-state" role="status">'+T.loadingMap+'</div></div>';
 doubtStage=initializeDoubtStage({world:$('.wm-world'),anchor:{x:1248,y:566}});
 const image=$('.wm-background'),loading=$('.wm-load-state');
 const loaded=()=>{loading.hidden=true;};
 image.addEventListener('load',loaded);
 image.addEventListener('error',()=>{loading.hidden=false;loading.innerHTML='<span>'+T.mapLoadFailed+'</span><button data-wm-retry>'+T.retry+'</button>';});
 if(image.complete&&image.naturalWidth)loaded();
}
function render(){
 const s=status(),book=books.get(s.nextBookId),saved=store.get();
 $('#wm-title').textContent=T.title;$('#wm-eyebrow').textContent=T.eyebrow;$('#wm-description').textContent=T.description;
 $('#wm-count').textContent=T.collection(s.count);shell.setProgress(s.count,14);
 const next=$('[data-wm-next]'),at=book?getGameBookAccess(book.id,s.completedBookIds,saved.positions):null;
 next.textContent=book?(at.status==='reading'?T.resumeBook(book.title,at.resumePosition+1,book.totalSteps):T.startBook(book.title)):T.viewEnding;
 next.dataset.nextBook=book?.id||'';
 $('[data-wm-lines]').textContent=links==='none'?T.linesOn:T.linesOff;
 $('[data-wm-lines]').setAttribute('aria-pressed',String(links!=='none'));
 $('[data-wm-labels]').textContent=T.labels;$('[data-wm-labels]').setAttribute('aria-pressed',String(labels));
 $('[data-wm-locate]').textContent=T.currentLevel;
 $('[data-wm-tools-open]').textContent=T.moreTools;$('#wm-tools-title').textContent=T.mapToolsTitle;
 $('#wm-host').querySelectorAll('[data-wm-landmark]').forEach(el=>{
  const l=LANDMARKS.find(l=>l.id===el.dataset.landmark),a=access(l,s),primary=PRIMARY_BOOK_LANDMARK[l.bookId]===l.id;
  const state=!l.bookId?'harbor':a.status;
  const flag=a.canStart&&primary?(a.status==='reading'?T.readingAt(a.resumePosition+1,a.totalSteps):T.newLevel):a.canReview?T.readDone:'';
  el.classList.toggle('is-earned',a.canReview);el.classList.toggle('is-locked',Boolean(l.bookId&&!a.canRead));
  el.classList.toggle('is-next',a.canStart&&primary);el.classList.toggle('is-selected',l.id===selected);
  el.dataset.levelState=state;el.dataset.unlocked=String(!l.bookId||a.canRead);el.dataset.completed=String(a.canReview);
  el.setAttribute('aria-label',name(l,s)+(flag?'，'+flag:''));el.querySelector('.wm-label').textContent=name(l,s);
  el.querySelector('.wm-status-chip').textContent=flag;
 });
 $('.wm-world').classList.toggle('wm-labels-hidden',!labels);
 const place=landmarkFor(s.nextBookId||'four-truths'),traveler=$('.wm-traveler');traveler.style.left=(place.x-110)+'px';traveler.style.top=(place.y+53)+'px';
 $('.wm-fog-layer').innerHTML=LANDMARKS.filter(l=>l.bookId&&!l.alwaysClear&&!access(l,s).canRead).map(l=>'<div class="wm-fog" data-fog-for="'+l.id+'" style="left:'+l.x+'px;top:'+l.y+'px" aria-hidden="true"></div>').join('');
 $('.wm-lines').innerHTML=sourceLines();
 $('.wm-geography').innerHTML=(s.world.pathActive?'<path class="wm-road-active" d="'+GEOGRAPHIC_ROAD+'"/>':'')+(s.world.irrigationActive?'<path class="wm-irrigation" d="M912 630Q958 582 912 515"/>':'');
 const routeKey=JSON.stringify(s.books.map(b=>[b.id,b.completed,b.canRead,b.inProgress,b.mainlineTitle]));
 if($('#wm-route-strip').dataset.signature!==routeKey){$('#wm-route-strip').dataset.signature=routeKey;$('#wm-route-strip').innerHTML='<details class="wm-route-details"><summary>'+T.routeList+'</summary><ol class="wm-route-list">'+s.books.map(b=>'<li><button data-wm-book="'+b.id+'" data-level-state="'+getGameBookAccess(b.id,s.completedBookIds,saved.positions).status+'" aria-current="'+(b.id===s.nextBookId)+'">'+String(b.order).padStart(2,'0')+' · '+escape(b.mainlineTitle)+(b.completed?' ✓':'')+'</button></li>').join('')+'</ol></details>';}
 $('[data-wm-completion-replay]').hidden=!s.completedBookIds.includes('four-truths');
 syncDoubtStage();
 const notice=$('#wm-storage-notice');notice.hidden=true;notice.textContent='';
}
function open(title,html){
 lastFocus=document.activeElement;
 content.innerHTML='<h2 id="wm-dialog-title">'+escape(title)+'</h2>'+html;
 if(!dialog.open)dialog.showModal();
}
function lockPanel(){
 open(T.lockedTitle,'<p>'+T.lockedCopy+'</p><button class="primary" data-wm-current>'+T.goCurrent+'</button>');
}
function inspect(l){
 selected=l.id;render();const s=status(),a=access(l,s);
 if(!l.bookId){open(T.names.harbor,'<p>'+T.harborCopy+'</p><div class="wm-dialog-actions"><button class="primary" data-wm-current>'+T.goCurrent+'</button><a href="'+GAME_URLS.city+'">'+T.enterCity+'</a></div>');return;}
 if(!a.canRead){lockPanel();return;}
 const b=books.get(l.bookId),members=MEMBERS.filter(m=>m.sourceParentId===l.conceptId),node=nodes.get(l.conceptId);
 const memberMarkup=members.length?'<ul>'+members.map(m=>'<li>'+escape((m.key==='root'||m.key==='power'?T.familyNames[node.family]:'')+T.members[m.key])+'</li>').join('')+'</ul>':'';
 open(name(l,s),'<p class="wm-book-caption">'+escape(b.title)+'</p>'+memberMarkup+'<div class="wm-dialog-actions"><button class="primary" data-wm-read="'+b.id+'">'+(a.canReview?T.reviewBook:a.status==='reading'?T.continue:T.startReading)+'</button><a href="'+new URL(b.guide,catalogURL).href+'">'+T.guide+'</a></div><p class="wm-source-note">'+T.routeNote+'</p>');
}
function resumeEntryStory({includeEntry=false}={}){
 if(story.isOpen||ending.isPlaying)return true;
 const id=getRequiredStoryEvent(store.get(),storyStore.get().seenSceneIds,pendingStory.get(),{includeEntry});
 if(!id)return false;
 const scene=STORY_SCENES[id];
 if(scene.phase==='ending')return startEnding({...pendingStory.get(),sceneId:id});
 dialog.close();return story.show(id,{context:scene.group});
}
function openReader(id,{bypassStory=false}={}){
 if(ending.isPlaying)return;
 if(mainlineStoryOpen()){focusMainlineStory();return;}
 const s=store.get(),b=books.get(id),a=getGameBookAccess(id,s.completed,s.positions);
 if(!b||!a.canRead){lockPanel();return;}
 if(!a.canReview&&!bypassStory&&resumeEntryStory({includeEntry:true}))return;
 if(a.canStart)routeMetadata.markOpened(id);
 const u=new URL(b.reader,catalogURL);
 u.searchParams.set('collection','1');u.searchParams.set('collectionReturn','game');u.searchParams.set('collectionMapVersion','title-north-books-1');u.searchParams.set('collectionStory','joy-walk-game-1');
 if(a.canReview)u.searchParams.set('collectionReview','1');
 u.searchParams.set('collectionPage',String(a.canReview&&a.resumePosition===b.totalSteps-1?0:(a.resumePosition??0)));
 location.assign(u.href);
}
function locateNext(){
 const book=currentBook();if(!book){render();return;}
 const l=landmarkFor(book.id);selected=l.id;render();camera?.focus({x:l.x,y:l.y});
}
function showEnding(){
 if(!status().endingAvailable)return;
 if(!resumeEntryStory())startEnding();
}
function completionDetails(id){
 const s=status(),b=books.get(id);if(!b||!s.completedBookIds.includes(id))return null;
 return {bookId:id,title:T.completeTitle(b.title),html:compactCompletionFeedback(id,s)};
}
function completedFeedback(id){
 if(!store.get().completed.includes(id))return false;
 const ids=BOOK_FLOWS[id]?.outro||[];
 if(!ids.length||storyStore.hasSeen(ids.at(-1)))return false;
 dialog.close();return story.show(ids[0],{context:'chapter-outro'});
}
function clearCompletionNotice(){history.replaceState(null,'',GAME_URLS.map2D);}
function returnToPreferredMap(){
 const mode=getMapMode();
 if(mode==='2d'||story.isOpen||ending.isPlaying||opening.isPlaying||document.querySelector('dialog[open]'))return false;
 // The original presentation engine owns pending dialogue, rewards and ending.
 if(getRequiredStoryEvent(store.get(),storyStore.get().seenSceneIds,pendingStory.get(),{includeEntry:false}))return false;
 window.SutraZenGameMusic?.prepareNavigation?.();location.replace(getMapURL(mode));return true;
}
function activateMap(){
 $('#game-content').hidden=false;shell.setVisible(true);
 if(active){camera?.refresh();recoverMapExploration();if(!story.isOpen&&!resumeEntryStory())returnToPreferredMap();return;}
 active=true;mountWorld();render();
 const book=currentBook(),l=book?landmarkFor(book.id):landmarkFor('four-truths');
 camera=createMapCamera($('.wm-viewport'),$('.wm-world'),{width:WORLD.width,height:WORLD.height,initialCenter:{x:l.x,y:l.y},getInsets:mapInsets});
 // Old full-image snapshots must not strand the player now that overview and
 // its return controls are gone. The camera persists the restored exploration.
 recoverMapExploration();
 $('.wm-viewport').addEventListener('keydown',event=>{
  if(event.target.closest('input,textarea,select,[contenteditable="true"]'))return;
  const keys=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','=','-','_','0','Home'];
  if(!keys.includes(event.key))return;
  if(event.ctrlKey||event.metaKey||event.altKey){event.stopImmediatePropagation();return;}
  if(event.key==='0'||event.key==='Home'){event.preventDefault();event.stopImmediatePropagation();}
 },true);
 const dockObserver=new ResizeObserver(()=>camera.refresh());dockObserver.observe($('.game-dock'));
 $('.wm-viewport').addEventListener('focusin',event=>{
  const target=event.target.closest('.wm-landmark');
  if(!target||!target.matches(':focus-visible'))return; // Pointer taps must not move their target before click.
  const clipped=()=>{const r=target.getBoundingClientRect(),view=$('.wm-viewport').getBoundingClientRect(),dock=$('.game-dock').getBoundingClientRect();return r.left<view.left+3||r.right>view.right-3||r.top<view.top+3||r.bottom>dock.top-3;};
  if(!clipped())return;
  const point=LANDMARKS.find(item=>item.id===target.dataset.wmLandmark);
  if(!point)return;
  const scale=camera.getState().scale;camera.focus(point,scale);
  if(clipped())camera.focus(point,Math.max(scale,1.5));
 });
 if(params.get('focus')==='current')locateNext();
 consumeFirstCompletionReceipt();
 if(completed){const id=completed;completed=null;history.replaceState(null,'',GAME_URLS.map2D);if(!pendingStory.get())completedFeedback(id);}
 const requestedStory=params.get('story')==='required';
 if(requestedStory){params.delete('story');const clean=new URL(location.href);clean.searchParams.delete('story');history.replaceState(null,'',clean);}
 if(!story.isOpen)resumeEntryStory({includeEntry:requestedStory});
 if(!story.isOpen&&params.get('enterBook')===currentBook()?.id){openReader(currentBook().id,{bypassStory:true});return;}
 if(returnToPreferredMap())return;
 let taught=false;try{taught=sessionStorage.getItem('sutrazen.play.map-tip.v1')==='1';}catch{}
 if(!taught){
  const tip=document.createElement('p');tip.className='wm-once-tip';tip.textContent=T.cameraTip;$('#wm-host').append(tip);
  try{sessionStorage.setItem('sutrazen.play.map-tip.v1','1');}catch{}
  setTimeout(()=>tip.remove(),6500);
 }
}
dialog.addEventListener('close',()=>!story.isOpen&&lastFocus?.isConnected&&lastFocus.focus({preventScroll:true}));
const zoomControls=$('.wm-zoom-controls');
for(const type of ['pointerdown','pointermove','pointerup','pointercancel','dblclick'])zoomControls.addEventListener(type,event=>event.stopPropagation());
zoomControls.addEventListener('click',event=>{
 event.stopPropagation();
 const button=event.target.closest('button');if(!button)return;
 if(button.hasAttribute('data-wm-zoom-in'))camera?.zoomBy(1.3);
 if(button.hasAttribute('data-wm-zoom-out'))camera?.zoomBy(1/1.3);
});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.hasAttribute('data-wm-close'))dialog.close();
 if(b.hasAttribute('data-wm-tools-open')){toolsFocus=b;toolsDialog.showModal();}
 if(b.hasAttribute('data-wm-tools-close'))toolsDialog.close();
 if(b.hasAttribute('data-wm-next')){const book=currentBook();if(book)openReader(book.id);else showEnding();}
 if(b.hasAttribute('data-wm-current')){dialog.close();locateNext();}
 if(b.hasAttribute('data-wm-locate'))locateNext();
 if(b.hasAttribute('data-wm-lines')){links=links==='none'?'all':'none';render();}
 if(b.hasAttribute('data-wm-labels')){labels=!labels;render();}
 if(b.hasAttribute('data-wm-story-replay')){toolsDialog.close();dialog.close();story.show(BOOK_FLOWS['four-truths'].entry[0],{replay:true});}
 if(b.hasAttribute('data-wm-train-replay')){toolsDialog.close();dialog.close();opening.start({replay:true,onComplete:()=>{locateNext();$('[data-wm-next]').focus({preventScroll:true});}});}
 if(b.hasAttribute('data-wm-completion-replay')&&store.get().completed.includes('four-truths')){toolsDialog.close();dialog.close();const latest=[...routeBooks].reverse().find(book=>store.get().completed.includes(book.id));if(latest){const l=landmarkFor(latest.id);camera?.focus({x:l.x,y:l.y});story.show(BOOK_FLOWS[latest.id].outro[0],{replay:true});}}
 if(b.dataset.wmLandmark){const l=LANDMARKS.find(l=>l.id===b.dataset.wmLandmark);if(l)inspect(l);}
 if(b.dataset.wmBook){toolsDialog.close();const l=landmarkFor(b.dataset.wmBook);if(l)inspect(l);}
 if(b.dataset.wmRead)openReader(b.dataset.wmRead);
 if(b.hasAttribute('data-wm-retry')){const img=$('.wm-background');img.src=asset('assets/worldmap-master-concept.png')+'?retry='+Date.now();}
});
for(const event of ['sutrazen:collection-progress','sutrazen:route-metadata'])window.addEventListener(event,()=>{if(active)render();});
// Reset restarts at the title: do not consume the arrival before its train scene.
window.addEventListener('sutrazen:journey-state',event=>{ending.cancel();story.close();dialog.close();toolsDialog.close();completed=null;if(new URL(location.href).searchParams.has('completed'))clearCompletionNotice();if(active){render();locateNext();const saved=store.get();if(event.detail?.reason!=='reset')resumeEntryStory();}});
window.addEventListener('pageshow',()=>{if(active){render();camera?.refresh();recoverMapExploration();if(!story.isOpen&&!resumeEntryStory())returnToPreferredMap();}});
const alias=location.hash==='#city'?'city':location.hash==='#shelf'?'shelf':null;
if(alias)location.replace(GAME_URLS[alias]);
else initializeTitleScreen({shell,opening,enabled:gameEntry,onEnterMap:activateMap});
window.SutraZenWorldmap={getState:()=>({mode:'route',links,selected,status:status(),camera:camera?.getState()||null}),locateNext,activateMap};
