import {STORY_ACTORS,STORY_SCENES,STORY_UI as T,canonicalStoryId} from './data.js?v=reader-corrections-20261212-1';
import {storyStore} from './store.js?v=joy-walk-game-1';
import {pendingStory} from './pending.js?v=joy-walk-game-1';
import {renderSprite} from '../city/modules/scene.js?v=game-four-languages-20261212-1';

export function initializeStoryDialogue({host,onAction,onClose,onDismiss,onScene,getCompletionFeedback,preparePortrait=null,t=source=>source,eventText=(id,source)=>source,actorName=(id,source)=>source}={}){
 if(!host)throw Error('Missing story dialogue host.');
 const panel=document.createElement('section');panel.className='story-dialogue';panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');panel.setAttribute('aria-label',T.dialogue);
 panel.innerHTML='<div class="story-dialogue__portrait"><img alt="" width="1254" height="1254"><span class="story-dialogue__sprite"></span>'+Array.from({length:6},()=>'<span class="story-doubt-mark" data-doubt-portrait-mark aria-hidden="true">？</span>').join('')+'</div><div class="story-dialogue__body"><h2 id="story-speaker"></h2><p id="story-line" class="story-dialogue__line"></p><section class="story-dialogue__completion" hidden><h3 id="story-completion-title"></h3><div id="story-completion-content"></div></section><p class="story-dialogue__notice" role="status" hidden></p></div><div class="story-dialogue__actions"><button class="story-dialogue__skip">回到地圖</button><button class="story-dialogue__next" aria-describedby="story-line"></button><button class="story-dialogue__city" hidden></button></div>';
 host.append(panel);
 const image=panel.querySelector('img'),sprite=panel.querySelector('.story-dialogue__sprite'),portrait=panel.querySelector('.story-dialogue__portrait'),line=panel.querySelector('#story-line'),completion=panel.querySelector('.story-dialogue__completion'),secondary=panel.querySelector('.story-dialogue__skip'),primary=panel.querySelector('.story-dialogue__next'),cityBtn=panel.querySelector('.story-dialogue__city');
 let current=null,currentId=null,replay=false,context=null,previousFocus=null,locked=[],showSeq=0,pendingGate=false;
 function setPending(next){
  pendingGate=next;
  primary.disabled=next;secondary.disabled=next;cityBtn.disabled=next;
  panel.classList.toggle('story-dialogue--loading-portrait',next);
 }
 function refresh(){
  if(!current||panel.hidden)return false;
  const scene=current,reward=scene.phase==='reward',actor=STORY_ACTORS[scene.actorId];
  const beforeReward=STORY_SCENES[scene.nextSceneId]?.phase==='reward';
  const terminal=!scene.nextSceneId||(replay&&beforeReward);
  panel.setAttribute('aria-label',t(reward?'新增模組通知':T.dialogue));
  panel.querySelector('h2').textContent=actorName(scene.actorId,actor?.name||'');
  line.textContent=eventText(scene.id,scene.text);
  secondary.textContent=t(T.returnToMap);
  primary.textContent=t(reward?T.returnToMap:!terminal?(scene.button||T.next):replay?T.returnToMap:scene.nextLabel||T.readNext);
  const feedback=reward?getCompletionFeedback?.(scene,{context}):null;
  completion.hidden=!feedback;panel.classList.remove('has-inline-completion');panel.querySelector('#story-completion-title').textContent=feedback?.title||'';panel.querySelector('#story-completion-content').innerHTML=feedback?.html||'';
  const cityLabel=reward&&feedback?.cityAction?.label?String(feedback.cityAction.label):'';
  cityBtn.hidden=!cityLabel;cityBtn.textContent=cityLabel;
  panel.classList.toggle('story-dialogue--has-city-cta',Boolean(cityLabel));
  const notice=panel.querySelector('.story-dialogue__notice');notice.textContent=storyStore.issue||pendingStory.issue?t(T.storageUnavailable):'';notice.hidden=!notice.textContent;
  return true;
 }
 function lock(){if(locked.length)return;locked=[...document.querySelectorAll('.wm-viewport,.game-dock')].map(n=>({n,inert:n.inert}));for(const {n} of locked)n.inert=true;}
 function unlock(){for(const {n,inert} of locked)n.inert=inert;locked=[];}
 function close({restoreFocus=true}={}){showSeq++;setPending(false);panel.hidden=true;panel.classList.remove('story-dialogue--has-city-cta');cityBtn.hidden=true;current=null;currentId=null;context=null;host.classList.remove('has-story-dialogue');unlock();onScene?.(null);if(restoreFocus){if(previousFocus?.isConnected&&!previousFocus.inert)previousFocus.focus({preventScroll:true});else onClose?.();}}
 function acknowledge(){if(!replay&&currentId&&current.phase!=='reward')storyStore.markSeen(currentId);}
 function dismiss(){if(pendingGate||!current||!current.allowMapReturn||current.nextSceneId)return;const scene=current,reviewing=replay,flow=context;acknowledge();if(!replay)pendingStory.clear();close();onDismiss?.(scene,{replay:reviewing,context:flow});}
 function commitShow(id,scene,{replay:reviewing=false,focus=true,context:flow=null}={},resolvedPortraitUrl){
  const reward=scene.phase==='reward',actor=STORY_ACTORS[scene.actorId];
  if(panel.hidden)previousFocus=document.activeElement;
  current=scene;currentId=id;replay=reviewing;context=flow||scene.group;panel.dataset.scene=id;panel.dataset.actor=reward?'':scene.actorId;panel.dataset.context=context;panel.dataset.doubtState=scene.doubtState||'';portrait.dataset.storyActor=reward?'':scene.actorId;
  panel.classList.toggle('story-dialogue--reward',reward);panel.toggleAttribute('data-completion-notice',reward);primary.toggleAttribute('data-completion-notice-map',reward);
  portrait.hidden=reward;panel.querySelector('h2').hidden=reward;line.hidden=reward;
  const beforeReward=STORY_SCENES[scene.nextSceneId]?.phase==='reward';
  const terminal=!scene.nextSceneId||(reviewing&&beforeReward);
  secondary.hidden=!terminal||scene.allowMapReturn===false||reviewing||reward;
  const finalPortrait=!reward&&resolvedPortraitUrl?resolvedPortraitUrl:null;
  image.hidden=reward||!finalPortrait;sprite.hidden=reward||!actor?.spriteKey;sprite.innerHTML=!reward&&actor?.spriteKey?renderSprite(actor.spriteKey):'';
  if(finalPortrait){if(image.src!==finalPortrait)image.src=finalPortrait;}else image.removeAttribute('src');
  image.onerror=()=>{image.hidden=true;image.removeAttribute('src');};
  if(!reviewing)pendingStory.set(id,context);
  panel.hidden=false;refresh();host.classList.add('has-story-dialogue');lock();panel.scrollTop=0;onScene?.(scene,{replay,context});
  if(focus)(cityBtn.hidden?primary:cityBtn).focus({preventScroll:true});
  return true;
 }
 function show(id,opts={}){
  const {replay:reviewing=false,focus=true,context:flow=null}=opts;
  id=canonicalStoryId(id);const scene=STORY_SCENES[id];if(!scene)return false;
  if(scene.silent){if(!reviewing)storyStore.markSeen(id);if(scene.nextSceneId)return show(scene.nextSceneId,{replay:reviewing,focus,context:flow});if(!reviewing)pendingStory.clear();onAction?.(scene,{replay:reviewing,context:flow});return true;}
  const reward=scene.phase==='reward',actor=STORY_ACTORS[scene.actorId];if(!reward&&!actor)return false;
  const seq=++showSeq;
  if(!reward&&actor.portrait&&typeof preparePortrait==='function'){
   const prepared=preparePortrait(scene.actorId,actor.portrait,scene);
   if(prepared&&typeof prepared.then==='function'){
    setPending(true);
    prepared.then(url=>{
     if(seq!==showSeq)return;
     setPending(false);
     commitShow(id,scene,opts,typeof url==='string'&&url?url:null);
    },()=>{
     if(seq!==showSeq)return;
     setPending(false);
     commitShow(id,scene,opts,null);
    });
    return true;
   }
   setPending(false);
   return commitShow(id,scene,opts,typeof prepared==='string'&&prepared?prepared:null);
  }
  setPending(false);
  return commitShow(id,scene,opts,reward?null:actor?.portrait||null);
 }
 secondary.addEventListener('click',dismiss);
 primary.addEventListener('click',()=>{
  if(pendingGate||!current)return;const scene=current,reviewing=replay,flow=context,next=STORY_SCENES[scene.nextSceneId];
  // Persist the notification before acknowledging the final spoken line, so a
  // refresh cannot leave a completed outro with its notification lost.
  if(!reviewing&&next?.phase==='reward')pendingStory.set(next.id,'completion-reward');
  acknowledge();
  if(scene.nextSceneId&&!(reviewing&&next?.phase==='reward')){show(scene.nextSceneId,{replay:reviewing,context:next?.group||flow});return;}
  if(!reviewing)pendingStory.clear();close({restoreFocus:false});onAction?.(scene,{replay:reviewing,context:flow,destination:'map'});
 });
 cityBtn.addEventListener('click',()=>{
  if(pendingGate||!current||cityBtn.hidden)return;
  const scene=current,reviewing=replay,flow=context;
  if(!reviewing)pendingStory.clear();
  close({restoreFocus:false});
  onAction?.(scene,{replay:reviewing,context:flow,destination:'city'});
 });
 panel.addEventListener('keydown',event=>{
  if(event.key==='Escape'){event.preventDefault();event.stopPropagation();dismiss();return;}
  if(event.key==='Tab'){const items=[...panel.querySelectorAll('button,a[href]')].filter(n=>!n.hidden&&!n.disabled&&n.getClientRects().length),at=items.indexOf(document.activeElement);if(event.shiftKey&&at<=0){event.preventDefault();items.at(-1)?.focus();}else if(!event.shiftKey&&(at<0||at===items.length-1)){event.preventDefault();items[0]?.focus();}}
 });
 return {show,close,refresh,get isOpen(){return pendingGate||!panel.hidden;},get currentSceneId(){return currentId;}};
}
