// Display preference only. Reading progress and journey backups keep their own schema.
export const MAP_MODE_KEY='sutrazen.play.map-mode.v1';
export const MAP_MODE_SESSION_KEY='sutrazen.play.map-mode.session.v1';
export const MAP_MODE_EVENT='sutrazen:map-mode';
const valid=mode=>mode==='2d'||mode==='25d'||mode==='3d';
let current='2d',temporary=false;

export function getMapMode(){
 if(!temporary){
  // A session-only choice takes precedence over an older, read-only local key.
  // It is removed as soon as an explicit choice can be saved permanently.
  let sessionMode=null;try{sessionMode=globalThis.sessionStorage?.getItem(MAP_MODE_SESSION_KEY);}catch{}
  if(valid(sessionMode))return current=sessionMode;
  try{const saved=globalThis.localStorage?.getItem(MAP_MODE_KEY);current=valid(saved)?saved:'2d';}catch{}
 }
 return current;
}

function notify(mode,persistent){
 if(typeof window!=='undefined')window.dispatchEvent(new CustomEvent(MAP_MODE_EVENT,{detail:{mode,persistent}}));
}

export function setMapMode(mode){
 if(!valid(mode))throw new TypeError('Unknown game map mode.');
 const before=getMapMode();current=mode;let persistent=false;
 try{globalThis.localStorage?.setItem(MAP_MODE_KEY,mode);persistent=globalThis.localStorage?.getItem(MAP_MODE_KEY)===mode;}catch{}
 if(persistent){try{globalThis.sessionStorage?.removeItem(MAP_MODE_SESSION_KEY);}catch{}}
 let sessionSaved=false;
 if(!persistent){try{globalThis.sessionStorage?.setItem(MAP_MODE_SESSION_KEY,mode);sessionSaved=globalThis.sessionStorage?.getItem(MAP_MODE_SESSION_KEY)===mode;}catch{}}
 temporary=!persistent&&!sessionSaved;
 if(before!==mode)notify(mode,persistent);
 return {mode,persistent};
}

export function getMapURL(mode=getMapMode()){
 if(!valid(mode))throw new TypeError('Unknown game map mode.');
 const path=mode==='25d'?'../game25D/world/?v=painted-world-1':mode==='3d'?'../game3D/?v=painted-world-game-1':'../game/?v=painted-world-game-1#map';
 return new URL(path,import.meta.url).href;
}

// An explicit choice in another tab also updates the current document's links.
if(typeof window!=='undefined')window.addEventListener('storage',event=>{
 if(event.key!==MAP_MODE_KEY&&event.key!==null)return;
 const before=current;try{globalThis.sessionStorage?.removeItem(MAP_MODE_SESSION_KEY);}catch{}temporary=false;const mode=getMapMode();
 if(mode!==before)notify(mode,true);
});
