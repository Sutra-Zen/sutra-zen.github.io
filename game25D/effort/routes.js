// Scenic teaching points retain their original book IDs and qualifications.
import {LANDMARKS} from '../../play/worldmap-v4/data.js?v=joy-walk-game-1';

const canonical=new Map(LANDMARKS.map(m=>[m.id,m]));
export const EFFORT_LANDMARKS=Object.freeze([
  ['effort_garden','四正勤花田'],
  ['wholesome_lake','十善業道街'],
].map(([id,label])=>Object.freeze({id,label,bookId:canonical.get(id).bookId})));
// The street reviews Eightfold Path; its primary arrival remains the station
// in Wisdom Capital, so it does not move that chapter's mainline entrance.
export const EFFORT_BOOK_IDS=Object.freeze(['right-effort']);
export const EFFORT_URL=new URL('./?v=region-continuity-1',import.meta.url).href;
export const isEffortLandmark=id=>EFFORT_LANDMARKS.some(m=>m.id===id);
export function selectEffortEntry(progress,preferredId=null){
  for(const id of [preferredId,progress?.currentLandmarkId,...EFFORT_LANDMARKS.map(m=>m.id)]){
    if(!isEffortLandmark(id))continue;
    try{if(progress?.canEnter?.(id))return id;}catch{}
  }
  return null;
}
export function getEffortEntryURL(id='effort_garden'){
  if(!isEffortLandmark(id))throw new TypeError('Unknown effort landmark.');
  const url=new URL(EFFORT_URL);url.searchParams.set('landmark',id);return url.href;
}
