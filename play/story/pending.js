import {STORY_SCENES,canonicalStoryId} from './data.js?v=completion-notice-1';
// A presentation checkpoint only, never reading or completion rights.
export const STORY_PENDING_KEY='sutrazen.play.story-pending.v1';
export const STORY_PENDING_SESSION_KEY='sutrazen.play.story-pending.session.v1';
export function validatePendingStory(value){
 if(value===null)return null;
 const sceneId=canonicalStoryId(value?.sceneId),scene=STORY_SCENES[sceneId];
 if(![1,2].includes(value?.version)||!scene||!['entry','outro','ending','reward'].includes(scene.phase))throw Error('checkpoint');
 const context=scene.phase==='entry'?'chapter-entry':scene.phase==='outro'?'chapter-outro':scene.phase==='reward'?'completion-reward':'ending';
 const paragraphIndex=value.version===1?0:(value.paragraphIndex??0);
 const limit=scene.phase==='ending'&&scene.text?scene.text.split(/\n\s*\n/).length:0;
 if(!Number.isInteger(paragraphIndex)||paragraphIndex<0||paragraphIndex>limit)throw Error('paragraph');
 return {version:2,sceneId,context,paragraphIndex};
}
export function createPendingStoryStore(storage,session){
 let state=null,localRaw=null,readable=true,issue=null;
 if(storage===undefined){try{storage=globalThis.localStorage;}catch{storage=null;}}
 if(session===undefined){try{session=globalThis.sessionStorage;}catch{session=null;}}
 try{if(!storage)throw Error('unavailable');localRaw=storage.getItem(STORY_PENDING_KEY);if(localRaw)state=validatePendingStory(JSON.parse(localRaw));}catch{readable=false;issue='unavailable';}
 try{const raw=session?.getItem(STORY_PENDING_SESSION_KEY),recovery=raw&&JSON.parse(raw);if(recovery?.version===1&&(recovery.baseRaw===null||typeof recovery.baseRaw==='string')){if(!readable||recovery.baseRaw===localRaw){state=validatePendingStory(recovery.state);issue='unavailable';if(!readable)localRaw=recovery.baseRaw;}else session?.removeItem(STORY_PENDING_SESSION_KEY);}}catch{}
 function write(value){state=value;try{if(!storage)throw Error('unavailable');const raw=state?JSON.stringify(state):null;if(raw)storage.setItem(STORY_PENDING_KEY,raw);else storage.removeItem(STORY_PENDING_KEY);localRaw=raw;issue=null;session?.removeItem(STORY_PENDING_SESSION_KEY);}catch{issue='unavailable';try{session?.setItem(STORY_PENDING_SESSION_KEY,JSON.stringify({version:1,baseRaw:localRaw,state}));}catch{}}}
 return {get:()=>state?{...state}:null,get issue(){return issue;},set(sceneId,context=null,paragraphIndex=0){let value;try{value=validatePendingStory({version:2,sceneId,context,paragraphIndex});}catch{return false;}write(value);return true;},restoreBackup(raw){try{write(validatePendingStory(raw));return true;}catch{return false;}},clear(){write(null);}};
}
export const pendingStory=createPendingStoryStore();
