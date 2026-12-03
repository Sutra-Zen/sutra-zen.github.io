import {LANDMARKS} from '../../play/worldmap-v4/data.js?v=joy-walk-game-1';
import {NORTHSEA_GEOGRAPHY} from './geography.js?v=northern-sea-row-2';
const canonical=new Map(LANDMARKS.map(m=>[m.id,m]));
export const NORTHSEA_BOOK_IDS=Object.freeze(['five-roots-powers','seven-factors']);
export const NORTHSEA_LANDMARKS=Object.freeze(NORTHSEA_GEOGRAPHY.landmarks.map(m=>{
 const original=canonical.get(m.id);if(!original||original.bookId!==m.bookId)throw Error('Unknown North Sea canonical landmark');
 return Object.freeze({id:m.id,label:m.label,bookId:original.bookId,accessLandmarkId:m.aliasOf||m.id});
}));
export const NORTHSEA_URL=new URL('./?v=northern-sea-row-2',import.meta.url).href;
export function selectNorthseaEntry(progress,preferredId=null){
 for(const id of [preferredId,progress?.currentLandmarkId,...NORTHSEA_LANDMARKS.map(m=>m.id)]){
  const m=NORTHSEA_LANDMARKS.find(m=>m.id===id);if(!m)continue;
  try{if(progress?.canEnter?.(m.accessLandmarkId))return id;}catch{}
 }
 return null;
}

export const isNorthseaLandmark=id=>NORTHSEA_LANDMARKS.some(m=>m.id===id);
export function getNorthseaEntryURL(id='faculties_overview'){
 if(!isNorthseaLandmark(id))throw new TypeError('Unknown North Sea landmark.');
 const url=new URL(NORTHSEA_URL);url.searchParams.set('landmark',id);return url.href;
}
