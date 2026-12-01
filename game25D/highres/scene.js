import {buildHeightGrid,createRuinTerrain} from '../terrain-path.js?v=hires-ruin-1';

// All artwork coordinates below are native logical pixels, never atlas crops.
// X/Z and elevation share one 45-degree orthographic projection with the actor.
export const SCENE=Object.freeze({width:1536,height:1024,footRadius:.32,speed:3.8,
  assets:{terrain:'./assets/ruin-terrain.png',wheel:'./assets/dharma-wheel.png',pillar:'./assets/broken-pillar.png'},
  nativeSizes:{terrain:[1536,1024],wheel:[1254,1254],pillar:[1254,1254]},
  projection:{origin:{u:768,v:512},pixelsPerUnit:64,angleDegrees:45},
});
const clamp=n=>Math.max(0,Math.min(1,n));
const start={x:(680-768)/64,z:(480-512)/(64*Math.SQRT1_2)};
const top={x:(775-768)/64,z:(400-512)/(64*Math.SQRT1_2)+.7};
const dx=top.x-start.x,dz=top.z-start.z,length2=dx*dx+dz*dz;
const heightGrid=buildHeightGrid({minX:-13,maxX:13,minZ:-11,maxZ:12,cellSize:.07,
  heightAt:(x,z)=>Math.min(.7*clamp(((x-start.x)*dx+(z-start.z)*dz)/length2),.7*clamp((-.5-z)/.3)),
});
// This temporary geometry is used only for the height-aware pixel -> world
// calibration. It is never exposed as the player's collision map.
const calibration=createRuinTerrain({projection:SCENE.projection,heightGrid,
  walkablePolygons:[{polygon:[[-13,-11],[13,-11],[13,12],[-13,12]]}]});
const at=([u,v])=>{const p=calibration.unprojectGround(u,v);if(!p.converged)throw Error('Artwork calibration did not converge.');return [p.x,p.z];};
const polygon=(id,pixels)=>({id,polygon:pixels.map(at)});
export const terrain=createRuinTerrain({projection:SCENE.projection,heightGrid,footRadius:SCENE.footRadius,maxSlope:.42,maxStep:.35,
  walkablePolygons:[
    polygon('lower-clearing',[[125,945],[420,940],[750,914],[1060,865],[1260,770],[1280,640],[1150,570],[870,550],[700,520],[600,508],[430,555],[300,635],[205,750]]),
    polygon('stone-stair-ramp',[[598,507],[712,529],[894,416],[775,370],[710,408]]),
    polygon('raised-stone-terrace',[[795,420],[935,443],[1175,441],[1335,358],[1385,280],[1290,238],[1100,214],[930,221],[800,270],[740,330]]),
  ],
  blockedPolygons:[
    polygon('pillar-foot',[[415,690],[452,672],[512,687],[524,708],[487,729],[435,717]]),
    polygon('wheel-plinth',[[1014,354],[1057,339],[1184,353],[1197,381],[1145,397],[1035,386]]),
  ],
});
const point=(id,pixel)=>{const p=terrain.unprojectGround(...pixel);return {id,x:p.x,z:p.z,y:p.height,pixel:{x:pixel[0],y:pixel[1]}};};
export const entry=point('entry',[245,865]);
export const interaction=point('wheel-front',[1105,420]);
export const routeWaypoints=[entry,
  point('trail-bend',[325,805]),point('pillar-front',[470,770]),point('pillar-right',[595,715]),
  point('pillar-behind',[490,635]),point('pillar-left',[360,660]),point('pillar-front-again',[440,770]),point('pillar-right-again',[595,715]),
  point('clearing',[580,620]),point('stairs-bottom',[645,515]),point('stairs-middle',[718,452]),
  point('stairs-top',[810,400]),point('terrace',[942,415]),interaction,
];
export const sprites=[
  {id:'pillar',asset:'pillar',width:220,anchor:{x:.5,y:.935},foot:point('pillar-anchor',[470,722])},
  {id:'wheel',asset:'wheel',width:335,anchor:{x:.5,y:.95},foot:point('wheel-anchor',[1105,395])},
];
