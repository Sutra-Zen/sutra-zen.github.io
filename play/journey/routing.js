// URL routing only: these hints never grant reading or story completion.
export const ACTIVE_MAP_PATH='/game25D/continuous/';
export const JOURNEY_PATH='/play/journey/';
export const ENTRY_VERSION='single-painted-world-1';
export function publicGameDestination(address){
 const input=new URL(address),query=new URLSearchParams(input.search);
 const alias=input.hash==='#city'?'city':input.hash==='#shelf'?'shelf':null;
 if(alias)return new URL(alias==='city'?'/play/city/?v='+ENTRY_VERSION+'#city':'/play/visual-v2/shelf.html?v='+ENTRY_VERSION+'#shelf',input.origin).href;
 const story=query.get('story')==='required'||query.has('completed')||query.has('enterBook')||input.hash==='#opening';
 const target=new URL(story?JOURNEY_PATH:ACTIVE_MAP_PATH,input.origin);
 query.delete('mapMode');query.delete('screen');query.set('v',ENTRY_VERSION);
 target.search=query.toString();if(story&&input.hash==='#opening')target.hash='opening';
 return target.href;
}
