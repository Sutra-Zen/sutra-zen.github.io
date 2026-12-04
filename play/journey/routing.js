// URL routing only: these hints never grant reading or story completion.
export const ACTIVE_MAP_PATH='/game25D/continuous/';
export const JOURNEY_PATH='/play/journey/';
export const PUBLIC_ENTRY_PATH='/game/';
export const ENTRY_VERSION='title-north-books-1';
export function publicGameDestination(address){
 const input=new URL(address),query=new URLSearchParams(input.search);
 const alias=input.hash==='#city'?'city':input.hash==='#shelf'?'shelf':null;
 if(alias)return new URL(alias==='city'?'/play/city/?v='+ENTRY_VERSION+'#city':'/play/visual-v2/shelf.html?v='+ENTRY_VERSION+'#shelf',input.origin).href;
 const story=query.get('story')==='required'||query.has('completed')||query.has('enterBook')||input.hash==='#opening';
 // Ordinary launch opens the retained title. Explicit map/region bookmarks
 // and chapter handoffs keep their existing direct destination.
 const map=query.get('screen')!=='title'&&(input.hash==='#map'||query.has('region')||query.has('entry')||query.has('auto'));
 const target=new URL(story?JOURNEY_PATH:map?ACTIVE_MAP_PATH:PUBLIC_ENTRY_PATH,input.origin);
 query.delete('mapMode');if(target.pathname!==PUBLIC_ENTRY_PATH||query.get('screen')!=='title')query.delete('screen');query.set('v',ENTRY_VERSION);
 target.search=query.toString();if(story&&input.hash==='#opening')target.hash='opening';
 return target.href;
}
