// Scenic Eightfold Path places keep their original landmark IDs and access.
// The chapter's primary entrance remains path_station in Wisdom Capital.
import {LANDMARKS} from '../../play/worldmap-v4/data.js?v=joy-walk-game-1';

const canonical=new Map(LANDMARKS.map(m=>[m.id,m]));
const records=[
  ['path_bridge_wisdom','正見・正志橋'],
  ['path_bridge_concentration','正定橋'],
  ['path_bridge_effort_ethics','正精進・正語・正業・正命廣場'],
  ['path_bridge_mindfulness','正念橋'],
];
export const PENINSULA_LANDMARKS=Object.freeze(records.map(([id,label])=>
  Object.freeze({id,label,bookId:canonical.get(id).bookId})));
// These four points add no book and never replace the original station quest.
export const PENINSULA_BOOK_IDS=Object.freeze([]);
export const PENINSULA_URL=new URL('./?v=peninsula-journey-1',import.meta.url).href;
export const isPeninsulaLandmark=id=>PENINSULA_LANDMARKS.some(m=>m.id===id);

export function selectPeninsulaEntry(progress,preferredId=null){
  for(const id of [preferredId,progress?.currentLandmarkId,...PENINSULA_LANDMARKS.map(m=>m.id)]){
    if(!isPeninsulaLandmark(id))continue;
    try{if(progress?.canEnter?.(id))return id;}catch{}
  }
  return null;
}

export function getPeninsulaEntryURL(id='path_bridge_wisdom'){
  if(!isPeninsulaLandmark(id))throw new TypeError('Unknown peninsula landmark.');
  const url=new URL(PENINSULA_URL);url.searchParams.set('landmark',id);return url.href;
}
