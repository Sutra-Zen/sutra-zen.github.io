// The public journey has one painted 2.5D map. Old display preferences never
// redirect an active reader/city back into an archived renderer.
export const MAP_MODE_KEY='sutrazen.play.map-mode.v1';
export const MAP_MODE_SESSION_KEY='sutrazen.play.map-mode.session.v1';
export const MAP_MODE_EVENT='sutrazen:map-mode';
const valid=mode=>mode==='2d'||mode==='25d'||mode==='3d';
const pathname=()=>globalThis.location?.pathname||'';
const archiveMode=()=>/^\/game2D(?:\/|$)/.test(pathname())?'2d':/^\/game3D(?:\/|$)/.test(pathname())?'3d':null;
const archiveChoices=new Map();

export function getMapMode(){
 const archive=archiveMode();return archive?(archiveChoices.get(archive)||archive):'25d';
}

function notify(mode,persistent){
 if(typeof window!=='undefined')window.dispatchEvent(new CustomEvent(MAP_MODE_EVENT,{detail:{mode,persistent}}));
}

export function setMapMode(mode){
 if(!valid(mode))throw new TypeError('Unknown game map mode.');
 const archive=archiveMode(),before=getMapMode(),selected=archive?mode:'25d';let persistent=false;
 if(archive)archiveChoices.set(archive,selected);
 // Keep the established key/schema. Reading, story and position data stay put.
 try{globalThis.localStorage?.setItem(MAP_MODE_KEY,selected);persistent=globalThis.localStorage?.getItem(MAP_MODE_KEY)===selected;}catch{}
 try{globalThis.sessionStorage?.removeItem(MAP_MODE_SESSION_KEY);}catch{}
 if(before!==selected)notify(selected,persistent);
 return {mode:selected,persistent};
}

export function getMapURL(mode=getMapMode()){
 if(!valid(mode))throw new TypeError('Unknown game map mode.');
 const archive=archiveMode();
 const path=archive&&mode==='2d'?'../game2D/#map':archive&&mode==='3d'?'../game3D/':'../game25D/continuous/?v=single-painted-world-1';
 return new URL(path,import.meta.url).href;
}

// An explicit choice in another tab also updates the current document's links.
if(typeof window!=='undefined')window.addEventListener('storage',event=>{
 if(event.key!==MAP_MODE_KEY&&event.key!==null)return;
 notify(getMapMode(),true);
});
