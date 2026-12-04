import {createPaintedTraveller} from '../painted-traveller.js?v=single-painted-world-1';
import {createNorthseaBoatModel} from './boat-model.js?v=single-painted-world-1';

// Kept as the region controller's preparation contract. The boat is now local
// geometry and shares the traveller renderer; there is no sprite to fetch.
export function prepareNorthseaBoat(){return Promise.resolve();}

export function createNorthseaTraveller(THREE,options,{terrain}={}){
 if(!terrain)throw new TypeError('North Sea transport needs its physical terrain');
 const doc=options.host.ownerDocument,media=doc.defaultView?.matchMedia?.('(prefers-reduced-motion: reduce)');
 let reduced=Boolean(media?.matches),sailing=terrain.isSailing(options.initialPosition),last={...options.initialPosition},boat=null,lastMode=null,disposed=false;
 let targetYaw=Number.isFinite(options.initialYaw)?options.initialYaw:0;
 const motion=e=>{reduced=e.matches;};media?.addEventListener?.('change',motion);
 const base=createPaintedTraveller(THREE,{
  ...options,
  createAttachment:({scene,kitten,receiver})=>{
   boat=createNorthseaBoatModel(THREE,{kitten});scene.add(boat.root);
   return{
    update:state=>{
     const changedMode=lastMode!==sailing;lastMode=sailing;
     kitten.visible=!sailing;boat.root.visible=sailing;
     if(sailing)receiver.visible=false;
     options.host.dataset.transport=sailing?'boat':'walk';
     if(state.teleport)targetYaw=state.yaw;
     else if(state.actualDistance>1e-8)targetYaw=state.targetYaw??state.yaw;
     const paused=doc.hidden||Boolean(doc.querySelector('dialog[open]'))||state.dt<=0;
     const changed=boat.update({position:state.position,yaw:state.yaw,moving:sailing&&!state.teleport&&state.actualDistance>1e-8,dt:sailing?state.dt:0,reducedMotion:reduced,paused});
     return changedMode||(sailing&&changed);
    },
    usesGroundShadow:()=>!sailing,
    inspect:()=>({kind:'North Sea boat in the original traveller scene',transport:sailing?'boat':'walk',groundShadow:!sailing,renderers:1,canvasCount:1,boat:boat.inspect()}),
    dispose:()=>media?.removeEventListener?.('change',motion),
   };
  },
 });
 function update(state={}){
  if(disposed)return false;
  const point=state.position||last;sailing=terrain.isSailing(point);
  const changed=base.update({...state,position:point,...(sailing?{moving:false,distance:0}:{})});last={...point};return changed;
 }
 function inspect(){
  const state=base.inspect();return{...state,transport:sailing?'boat':'walk',sailing,boat:{...boat.inspect(),targetYaw,reducedMotion:reduced,bodyAtSea:sailing},yaw:state.yaw};
 }
 function reset(point=options.initialPosition){return update({position:point,teleport:true,dt:0,yaw:base.inspect().yaw});}
 function dispose(){if(disposed)return;disposed=true;base.dispose();}
 return{...base,update,inspect,reset,dispose};
}
