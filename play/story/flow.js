// Pure presentation routing. It never grants book access or completion.
import {routeOrder} from '../route/data.js?v=completion-notice-1';
import {BOOK_FLOWS,ENDING_EVENTS,ENDING_TRIGGER_ID} from './handoff.js?v=completion-notice-1';
import {STORY_SCENES,canonicalStoryId} from './data.js?v=completion-notice-1';
export const ENDING_FINISHED_ID=ENDING_EVENTS.at(-1).id;
export function getRequiredStoryEvent(saved,seenIds=[],pending=null,{includeEntry=true}={}){
 const done=new Set(saved?.completed||[]),seen=new Set(seenIds.map(canonicalStoryId));
 const current=routeOrder.find(id=>!done.has(id)),index=current?routeOrder.indexOf(current):routeOrder.length;
 const checkpoint=STORY_SCENES[canonicalStoryId(pending?.sceneId)];
 if(checkpoint){
  if(checkpoint.phase==='ending'&&routeOrder.every(id=>done.has(id)))return checkpoint.id;
  if(['outro','reward'].includes(checkpoint.phase)&&done.has(checkpoint.bookId))return checkpoint.id;
  if(checkpoint.phase==='entry'&&checkpoint.bookId===current)return checkpoint.id;
 }
 const previous=routeOrder[index-1];
 // Historical in-progress books retain their bookmark. Do not replay a prior
 // chapter they have already left, but still require their current entry lines.
 if(previous&&done.has(previous)&&(!current||!Object.hasOwn(saved.positions||{},current))){
  const outro=BOOK_FLOWS[previous].outro;
  if(outro.length&&!seen.has(outro.at(-1)))return outro.find(id=>!seen.has(id))||outro[0];
 }
 if(!current){
  if(!seen.has(ENDING_FINISHED_ID))return seen.has(ENDING_TRIGGER_ID)?ENDING_EVENTS[0].id:ENDING_TRIGGER_ID;
  return null;
 }
 // New chapter entries wait for a deliberate reader action. The first arrival
 // remains automatic on a genuinely new journey; existing checkpoints above resume.
 const firstArrival=current===routeOrder[0]&&done.size===0&&!Object.hasOwn(saved.positions||{},current);
 return includeEntry||firstArrival?BOOK_FLOWS[current].entry.find(id=>!seen.has(id))||null:null;
}
export function entryComplete(bookId,seenIds=[]){const seen=new Set(seenIds.map(canonicalStoryId));return (BOOK_FLOWS[bookId]?.entry||[]).every(id=>seen.has(id));}
