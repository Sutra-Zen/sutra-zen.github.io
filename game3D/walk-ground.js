import {createWorldGeography} from './art-study/world-environment.js?v=integrated-world-1';

// Walking uses existing shore holes and the actual discrete bridge planks.
// A separate sampler keeps decoration/roof triangles out of the walking floor.
export function createWalkableGround(THREE,{world,landmarks,scenicTerrain}){
 const geography=createWorldGeography(THREE,world,{landmarks});
 const bridges=(world.terrainChannels?.channels||[]).map(b=>{const m=landmarks.find(m=>m.id===b.id);return {...b,base:geography.heightAt((m.x-800)/10,(m.y-450)/10)??1.045};});
 const solid=landmarks.filter(m=>['truth_wheel_ruin','mindfulness_pavilion','recollection_lighthouse','path_station','harbor'].includes(m.id)).map(m=>({id:m.id,x:(m.x-800)/10,z:(m.y-450)/10}));
 function obstruction(x,z){
  return solid.some(o=>{
   const dx=x-o.x,dz=z-o.z;
   if(o.id==='path_station')return (Math.abs(dx)<2.85&&dz> -3.65&&dz<-.7)||(Math.abs(Math.abs(dx)-4.24)<1.05&&dz> -3.5&&dz<-.8);
   if(o.id==='harbor')return Math.abs(dx)<6.0&&dz> -2.9&&dz<-.25;
   const r=o.id==='truth_wheel_ruin'?1.9:o.id==='recollection_lighthouse'?1.05:1.65;
   return Math.hypot(dx,dz)<r;
  });
 }
 function heightAt(x,z){
  if(!Number.isFinite(x)||!Number.isFinite(z)||obstruction(x,z))return null;
  for(const b of bridges){
   const dx=x-b.x,dz=z-b.z,c=Math.cos(b.heading),s=Math.sin(b.heading),u=dx*c-dz*s,v=dx*s+dz*c;
   if(Math.abs(u)<=3.664&&Math.abs(v)<=1.03){
    if(Math.abs(u)>3.2+(6.4/27-.018)/2+1e-8)return b.base+.105;
    const j=Math.max(0,Math.min(27,Math.round((u/6.4+.5)*27)));
    return b.base+.13+Math.sin(j/27*Math.PI)*.65;
   }
  }
  const base=geography.heightAt(x,z);if(base===null)return null;
  const hill=scenicTerrain?.heightAt(x,z);return Number.isFinite(hill)?Math.max(base,hill):base;
 }
 function safeAt(x,z){const h=heightAt(x,z);return h!==null&&[[.32,0],[-.32,0],[0,.32],[0,-.32]].every(([dx,dz])=>{const q=heightAt(x+dx,z+dz);return q!==null&&Math.abs(q-h)<.35;});}
 function nearest(x,z){
  for(let radius=0;radius<=11;radius+=.4)for(let i=0;i<(radius?32:1);i++){
   const a=i/32*Math.PI*2,px=x+Math.sin(a)*radius,pz=z+Math.cos(a)*radius;
   if(safeAt(px,pz))return {x:px,y:heightAt(px,pz),z:pz};
  }
  return null;
 }
 return {heightAt,nearest,inspect:()=>({kind:'existing land/hill and supported bridge planks',bridges:bridges.length,waterBlocked:true,buildingInteriorsBlocked:true})};
}
