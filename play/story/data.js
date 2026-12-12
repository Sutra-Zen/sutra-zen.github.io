// Author-approved handoff narration; original JSON and provenance stay separate.
import {DIALOGUE_EVENTS,BOOK_FLOWS,LEGACY_EVENT_IDS,ENDING_TRIGGER_ID} from './handoff.js?v=reader-corrections-20261212-1';
export const STORY_LOCALE='zh-Hant';
export const STORY_FUTURE_LOCALES=Object.freeze(['zh-Hans','en','ja']);
const portrait=name=>new URL('./assets/'+name,import.meta.url).href;
export const STORY_ACTORS=Object.freeze({
 traveler:{name:'小貓',portrait:portrait('kitten-traveler-portrait-concept.png')},
 rabbit:{name:'奶奶兔',portrait:portrait('faith-grandmother-rabbit-portrait-concept.png')},
 mara:{name:'波旬',portrait:portrait('mara-masked-portrait.png')},
 doubt:{name:'五蓋眾・疑',portrait:portrait('doubt-creature-concept.png')},
 desire:{name:'五蓋眾・貪欲',spriteKey:'hindrance_desire'},
 anger:{name:'五蓋眾・瞋恚',spriteKey:'hindrance_anger'},
 sloth:{name:'五蓋眾・昏沉',spriteKey:'hindrance_sloth'},
 restlessness:{name:'五蓋眾・掉悔',spriteKey:'hindrance_restlessness'},
});
const scenes=Object.fromEntries(DIALOGUE_EVENTS.map(event=>[event.id,{...event,group:event.phase==='entry'?'chapter-entry':event.phase==='outro'?'chapter-outro':event.phase==='train'?'train-opening':event.phase,nextLabel:event.button}]));
for(const [bookId,flow] of Object.entries(BOOK_FLOWS))for(const phase of ['entry','outro']){
 const ids=flow[phase];ids.forEach((id,index)=>{
  const scene=scenes[id];scene.nextSceneId=ids[index+1]||null;
  scene.action=scene.nextSceneId?'continue':id===ENDING_TRIGGER_ID?'start-ending':phase==='entry'?'enter-book':'advance-route';
  scene.allowMapReturn=!scene.nextSceneId&&id!==ENDING_TRIGGER_ID;
 });
}
// Module notifications are derived UI states, separate from the 78 authored events.
// Their pending checkpoint survives refresh; acknowledging them never awards a book.
export const completionNoticeId=bookId=>'reward.'+bookId;
for(const [bookId,flow] of Object.entries(BOOK_FLOWS)){
 const last=scenes[flow.outro.at(-1)];
 if(!last||last.id===ENDING_TRIGGER_ID)continue;
 const id=completionNoticeId(bookId);
 scenes[id]={id,bookId,phase:'reward',group:'completion-reward',text:'',actorId:null,action:'return-map',allowMapReturn:false,nextSceneId:null};
 last.nextSceneId=id;last.button='接著看';last.nextLabel='接著看';last.allowMapReturn=false;last.action='continue';
}
for(const id of ['four-truths.doubt-at-gate.01','four-truths.doubt-at-gate.02','four-truths.doubt-at-gate.03'])scenes[id].doubtState='waiting';
scenes['four-truths.return-wisdom.01'].doubtState='thinning';
for(const id of ['four-truths.doubt-retreat.02','four-truths.doubt-retreat.01'])scenes[id].doubtState='receding';
export const STORY_SCENES=Object.freeze(Object.fromEntries(Object.entries(scenes).map(([id,scene])=>[id,Object.freeze(scene)])));
export const canonicalStoryId=id=>LEGACY_EVENT_IDS[id]||id;
export const STORY_UI=Object.freeze({dialogue:'旅程對話',enter:'閱讀下一關',next:'接著看',returnToMap:'回到地圖',readNext:'閱讀下一關',questionMark:'？',replay:'重看開場對話',replayCompletion:'重看最近過場',replayTrain:'重看電車過場',completionTransitionNext:'接著看',completionNext:'前往下一站',completionCity:'前往城池看看',doubtStageLabel:'滿身問號的疑，停在法輪遺跡入口',storageUnavailable:'這次仍可閱讀；裝置無法保存對話紀錄，下次可能再次顯示。',storageCorrupt:'對話紀錄無法讀取，閱讀進度不受影響。'});
