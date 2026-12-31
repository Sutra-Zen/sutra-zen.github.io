// Presentation-only handoff for the single painted game. No old map renderer,
// background atlas or alternative-mode selector is loaded by this document.
import {store} from '../collection/store.js?v=seven-factors-polish-20261231-1';
import {CATALOG} from '../collection/catalog.js?v=anapana-art-20261227-1';
import {routeStatus} from '../route/selectors.js?v=seven-factors-polish-20261231-1';
import {routeMetadata} from '../route/metadata.js?v=joy-walk-game-1';
import {getGameBookAccess} from '../route/eligibility.js?v=seven-factors-polish-20261231-1';
import {storyStore} from '../story/store.js?v=joy-walk-game-1';
import {pendingStory} from '../story/pending.js?v=joy-walk-game-1';
import {getRequiredStoryEvent,ENDING_FINISHED_ID} from '../story/flow.js?v=singleton-store-20261220-2';
import {BOOK_FLOWS,ENDING_EVENTS} from '../story/handoff.js?v=joy-walk-game-1';
import {STORY_SCENES} from '../story/data.js?v=joy-walk-game-1';
import {TRAIN_SCENE_IDS} from '../opening/data.js?v=joy-walk-game-1';
import {initializeStoryDialogue} from '../story/dialogue.js?v=singleton-store-20261220-2';
import {initializeTrainOpening} from '../opening/opening.js?v=game-four-languages-20261212-1';
import {initializePrologue} from '../prologue/prologue.js?v=game-four-languages-20261212-1';
import {initializeJourneyEnding} from '../ending/ending.js?v=game-four-languages-20261212-1';
import {initializeDoubtStage} from '../story/doubt-stage.js?v=game-four-languages-20261212-1';
import {consumeFirstCompletionReceipt} from '../story/completion-receipt.js?v=joy-walk-game-1';
import {compactCompletionFeedback} from '../worldmap-v4/completion-feedback.js?v=game-four-languages-20261212-1';
import {getMapURL,setMapMode} from '../map-mode.js?v=title-north-books-1';
import {GAME_URLS} from '../navigation.js?v=title-north-books-1';
import {initializeGameShell} from '../game-shell.js?v=game-four-languages-20261212-1';
import {initializeTitleScreen} from '../title-screen.js?v=sutra-reader-20261212-1';

const params=new URLSearchParams(location.search),host=document.querySelector('#game-content');
const publicEntry=/^\/game(?:\/|$)/.test(location.pathname);
const books=new Map(CATALOG.map(b=>[b.id,b])),catalogURL=new URL('../collection/catalog.js',import.meta.url);
let navigating=false,endingEventId=null,prologue=null,doubt=null;
const state=()=>{const s=store.get();return routeStatus(s.completed,s.positions,routeMetadata.get());};
const currentBook=()=>books.get(state().nextBookId)||null;
function navigate(href,{replace=true}={}){if(navigating)return;navigating=true;window.SutraZenGameMusic?.prepareNavigation?.();location[replace?'replace':'assign'](href);}
const opening=initializeTrainOpening();
const ending=initializeJourneyEnding({
 onCheckpoint:({eventId,paragraphIndex})=>{if(endingEventId&&endingEventId!==eventId)storyStore.markSeen(endingEventId);endingEventId=eventId;pendingStory.set(eventId,'ending',paragraphIndex);},
 onComplete:()=>finishEnding('map'),onShelf:()=>finishEnding('shelf'),
});
function completionDetails(id){const s=state(),b=books.get(id);return b&&s.completedBookIds.includes(id)?{bookId:id,title:'讀完《'+b.title+'》了',html:compactCompletionFeedback(id,s)}:null;}
const story=initializeStoryDialogue({
 host,getCompletionFeedback:scene=>completionDetails(scene.bookId),
 onScene:scene=>{if(scene?.doubtState&&!doubt)doubt=initializeDoubtStage({world:document.querySelector('#journey-scenery'),anchor:{x:0,y:0}});doubt?.update({state:scene?.doubtState||'hidden'});document.body.dataset.journeyScene=scene?.id||'';},
 onDismiss:()=>returnToMap(),
 onAction:(scene,{replay})=>{
  if(replay){returnToMap();return;}
  if(scene.action==='start-ending'){startEnding();return;}
  if(scene.action==='enter-book'){openReader(scene.bookId,{bypassStory:true});return;}
  if(scene.action==='advance-route'){const book=currentBook();if(book)openReader(book.id);else startEnding();return;}
  returnToMap();
 },
});
function startEnding(checkpoint=null){
 if(!state().endingAvailable||ending.isPlaying)return false;
 story.close({restoreFocus:false});endingEventId=null;
 return ending.start({eventId:checkpoint?.sceneId||ENDING_EVENTS[0].id,paragraphIndex:checkpoint?.paragraphIndex||0});
}
function finishEnding(destination){storyStore.markSeen(ENDING_FINISHED_ID);pendingStory.clear();endingEventId=null;navigate(destination==='shelf'?GAME_URLS.shelf:getMapURL());}
function resumeRequired({includeEntry=false}={}){
 if(story.isOpen||ending.isPlaying||opening.isPlaying||prologue?.isPlaying)return true;
 const id=getRequiredStoryEvent(store.get(),storyStore.get().seenSceneIds,pendingStory.get(),{includeEntry});
 if(!id)return false;const scene=STORY_SCENES[id];
 return scene.phase==='ending'?startEnding({...pendingStory.get(),sceneId:id}):story.show(id,{context:scene.group});
}
function returnToMap(){if(!resumeRequired({includeEntry:false}))navigate(getMapURL());}
function openReader(id,{bypassStory=false}={}){
 if(navigating||ending.isPlaying||story.isOpen)return;
 const saved=store.get(),b=books.get(id),a=getGameBookAccess(id,saved.completed,saved.positions);
 if(!b||!a.canRead){returnToMap();return;}
 if(!a.canReview&&!bypassStory&&resumeRequired({includeEntry:true}))return;
 if(a.canStart)routeMetadata.markOpened(id);
 const url=new URL(b.reader,catalogURL);url.searchParams.set('collection','1');url.searchParams.set('collectionReturn','game');url.searchParams.set('collectionMapVersion','title-north-books-1');url.searchParams.set('collectionStory','joy-walk-game-1');
 if(a.canReview)url.searchParams.set('collectionReview','1');
 url.searchParams.set('collectionPage',String(a.canReview&&a.resumePosition===b.totalSteps-1?0:(a.resumePosition??0)));
 // Browser Back returns through a neutral handoff, rather than re-opening the
 // same reader from an old enterBook query or a stale bfcache store instance.
 const back=new URL(location.href);back.searchParams.delete('enterBook');back.searchParams.delete('story');back.hash='';history.replaceState(history.state,'',back.href);
 navigate(url.href,{replace:false});
}
function beginStory(){
 setMapMode('25d');
 host.hidden=false;
 consumeFirstCompletionReceipt();
 const completed=params.get('completed'),outro=BOOK_FLOWS[completed]?.outro||[];
 if(completed&&store.get().completed.includes(completed)&&outro.length&&!storyStore.hasSeen(outro.at(-1))&&!pendingStory.get())story.show(outro[0],{context:'chapter-outro'});
 // The checkpoint is written by show() before removing the transient receipt.
 if(params.has('completed')){const clean=new URL(location.href);clean.searchParams.delete('completed');history.replaceState(history.state,'',clean.href);}
 if(story.isOpen||resumeRequired({includeEntry:params.get('story')==='required'||params.has('enterBook')}))return;
 if(params.get('enterBook')===currentBook()?.id){openReader(currentBook().id,{bypassStory:true});return;}
 navigate(getMapURL());
}
function begin(){
 const saved=store.get(),fresh=!saved.completed.length&&!Number.isInteger(saved.positions?.['four-truths']);
 if(fresh&&!TRAIN_SCENE_IDS.every(id=>storyStore.hasSeen(id))){
  host.hidden=true;
  const startTrain=()=>{if(!opening.start({resume:TRAIN_SCENE_IDS.some(id=>storyStore.hasSeen(id)),onComplete:beginStory}))beginStory();};
  if(location.hash==='#opening'||TRAIN_SCENE_IDS.some(id=>storyStore.hasSeen(id)))startTrain();
  else{prologue=initializePrologue({host:document.querySelector('#game-title-screen'),onComplete:startTrain});prologue.start();const skip=document.querySelector('[data-prologue-skip]');if(skip)skip.textContent='接續旅程';document.querySelector('[data-prologue-viewport]')?.setAttribute('aria-label','可上下捲動閱讀，讀完後接續旅程');}
 }else beginStory();
}
window.addEventListener('sutrazen:journey-state',()=>{
 // Title settings own restore/reset, including temporary in-memory recovery.
 // Reloading here would discard that fallback before the shell shows it.
 if(publicEntry)return;
 opening.cancel();prologue?.destroy();ending.cancel();story.close({restoreFocus:false});navigate('/game/?v=title-north-books-1');
});
window.addEventListener('pageshow',event=>{if(event.persisted)location.reload();});
window.SutraZenJourney={getState:()=>({scene:story.currentSceneId,opening:opening.isPlaying,prologue:Boolean(prologue?.isPlaying),ending:ending.isPlaying,navigating,required:getRequiredStoryEvent(store.get(),storyStore.get().seenSceneIds,pendingStory.get(),{includeEntry:false}),completed:store.get().completed}),resumeRequired};
if(publicEntry){
 const shell=initializeGameShell({active:'map'});shell.setVisible(false);
 initializeTitleScreen({shell,opening,singlePainted:true,enabled:true,onEnterMap:()=>{shell.setVisible(false);beginStory();}});
}else begin();
