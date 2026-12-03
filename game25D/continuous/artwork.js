import {mountBambooEarthRoad} from './earth-road-art.js?v=bamboo-earth-road-1';
import {mountSandseaMirrors} from '../sandsea/mirror-art.js?v=half-mirrors-1';
import {mountUnifiedEffortBridge,replacesBridgeForeground} from './unified-bridge-art.js?v=visible-bridge-2';
import {CONTINUOUS_LAYOUT as L,CONTINUOUS_SCENE as C,sourcePiece,sourceToAtlas} from './layout.js?v=continuous-world-1';
import {NORTHSEA_PEAK_COLUMNS} from '../northsea/layout.js?v=northern-sea-row-2';
import {mountNorthseaChart} from '../northsea/chart-art.js?v=northern-sea-row-2';
import {createWaterShimmer} from '../water-shimmer.js?v=continuous-world-1';
import {createAmbientDrift} from '../ambient-drift.js?v=peninsula-journey-1';
import {rememberRegionVisit} from '../regions.js?v=continuous-world-1';
import {WISDOM_SCENE} from '../wisdom/terrain.js?v=continuous-world-1';
import {BAMBOO_SCENE} from '../bamboo/terrain.js?v=peninsula-journey-1';
import {EFFORT_SCENE} from '../effort/terrain.js?v=peninsula-journey-1';
import {SANDSEA_SCENE} from '../sandsea/terrain.js?v=half-mirrors-1';
import {FJORD_SCENE} from '../fjord/terrain.js?v=northern-sea-row-2';
import {PENINSULA_SCENE} from '../peninsula/terrain.js?v=unified-effort-bridge-1';
import {NORTHSEA_SCENE} from '../northsea/terrain.js?v=northern-sea-row-2';
import {WISDOM_OCCLUDERS,occluderClipPath as wisdomClip} from '../wisdom/occlusion.js?v=continuous-world-1';
import {BAMBOO_OCCLUDERS,occluderClipPath as bambooClip} from '../bamboo/occlusion.js?v=peninsula-journey-1';
import {EFFORT_OCCLUDERS,occluderClipPath as effortClip} from '../effort/occlusion.js?v=peninsula-journey-1';
import {SANDSEA_OCCLUDERS,occluderClipPath as sandseaClip} from '../sandsea/occlusion.js?v=half-mirrors-1';
import {FJORD_OCCLUDERS,occluderClipPath as fjordClip} from '../fjord/occlusion.js?v=peninsula-journey-1';
import {PENINSULA_OCCLUDERS,occluderClipPath as peninsulaClip} from '../peninsula/occlusion.js?v=peninsula-journey-1';
import {NORTHSEA_OCCLUDERS,occluderClipPath as northseaClip} from '../northsea/occlusion.js?v=northern-sea-row-2';
const url=path=>new URL(path,import.meta.url).href;
const SPECS={
 wisdom:{scene:WISDOM_SCENE,art:url('../wisdom/assets/wisdom-capital-station-clear.png'),occluders:WISDOM_OCCLUDERS,clip:wisdomClip,title:'智慧王都'},
 bamboo:{scene:BAMBOO_SCENE,art:url('../bamboo/assets/bamboo-region-straight.png'),occluders:BAMBOO_OCCLUDERS,clip:bambooClip,title:'禪定竹林'},
 effort:{scene:EFFORT_SCENE,art:url('../effort/assets/effort-plains-straight.png'),occluders:EFFORT_OCCLUDERS,clip:effortClip,title:'精進平原'},
 sandsea:{scene:SANDSEA_SCENE,art:url('../sandsea/assets/sand-sea-region.png'),occluders:SANDSEA_OCCLUDERS,clip:sandseaClip,title:'正念沙海'},
 fjord:{scene:FJORD_SCENE,art:url('../fjord/assets/fjord-region-connected.png'),occluders:FJORD_OCCLUDERS,clip:fjordClip,title:'淨信峽灣'},
 peninsula:{scene:PENINSULA_SCENE,art:url('../peninsula/assets/peninsula-region.png'),occluders:PENINSULA_OCCLUDERS,clip:peninsulaClip,title:'八正道半島'},
 northsea:{scene:NORTHSEA_SCENE,art:url('../northsea/assets/northsea-region.png'),occluders:NORTHSEA_OCCLUDERS,clip:northseaClip,title:'北境之海'},
};
const EXTRA=['./assets/green-path-seam.png','./assets/dry-path-seam.png','./assets/coastal-road-seam.png','../northsea/assets/ocean-water-tile.png','../northsea/assets/northern-coast-tile.png','./assets/fjord-water-channel.png','./assets/grass-ground-tile.png','./assets/northern-ground-coast.png','./assets/sand-ground-tile.png','./assets/seam-fjord-sandsea.png','./assets/seam-sandsea-effort.png','./assets/seam-effort-bamboo.png','./assets/seam-bamboo-wisdom.png','./assets/stone-sea-link.png'];
const rect=(e,r)=>Object.assign(e.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});
const overlaps=(a,b)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;
const polylineLength=points=>points.slice(1).reduce((sum,p,i)=>sum+Math.hypot(p.x-points[i].x,p.y-points[i].y),0);

/** One world with individually retained native paintings. No bitmap atlas or
 * giant WebGL texture is built. Only nearby chunks animate; both views share
 * the browser's decoded source images and the North Sea's prepared alpha. */
export async function mountContinuousArtwork({worldHost,overviewHost,terrain,bridgePatch}={}){
 const doc=worldHost.ownerDocument,images=new Map();let loaded=0;
 await Promise.all([...new Set([...Object.values(SPECS).map(s=>s.art),...EXTRA.map(url)])].map(async src=>{
  const image=new Image();image.src=src;await image.decode();if(!image.naturalWidth)throw Error('山海地景尚未準備好。');images.set(src,image);
  const copy=doc.querySelector('#wisdom-loading p');if(copy)copy.textContent='地景準備中 '+(++loaded)+' / '+new Set([...Object.values(SPECS).map(s=>s.art),...EXTRA.map(url)]).size;
 }));
 const templates=[doc.createElement('div'),doc.createElement('div')];for(const host of templates)Object.assign(host.style,{width:NORTHSEA_SCENE.width+'px',height:NORTHSEA_SCENE.height+'px'});
 const north=await mountNorthseaChart({worldHost:templates[0],overviewHost:templates[1],scene:NORTHSEA_SCENE});
 const pieces=[],foreground=[],patches=[],seams=[],waters=[],copies=[];let ambient=null,regionId=null,disposed=false,lastView=null,lastProgress=null;
 const makeCopy=async(parent,map)=>{
  const root=doc.createElement('div');root.className='continuous-art'+(map?' map-copy':'');root.style.width=C.width+'px';root.style.height=C.height+'px';parent.append(root);copies.push(root);
  // A connected, irregular land underpainting joins the modular artwork.
  // It has no walkability of its own: only authored floors grant support.
  const land=doc.createElement('div');land.className='continuous-mainland-ground';
  Object.assign(land.style,{position:'absolute',left:'90px',top:'1600px',width:(C.width-160)+'px',height:'2140px',backgroundImage:'url("'+url('./assets/grass-ground-tile.png')+'")',backgroundSize:'278px auto',clipPath:'polygon(2% 12%,7% 8%,13% 9%,20% 10%,26% 14%,34% 17%,38% 25%,44% 28%,52% 29%,60% 31%,69% 29%,76% 26%,83% 28%,91% 25%,98% 29%,100% 46%,99% 69%,96% 80%,88% 82%,80% 83%,72% 89%,64% 94%,55% 94%,48% 90%,42% 87%,35% 75%,28% 74%,22% 73%,15% 69%,8% 67%,2% 65%,0 48%)'});root.append(land);
  const sand=L.pieces.find(p=>p.regionId==='sandsea'),desert=doc.createElement('div');Object.assign(desert.style,{position:'absolute',left:(sand.offset.x-90-240)+'px',top:(sand.offset.y-1600-120)+'px',width:(sand.sourceRect.width+480)+'px',height:(sand.sourceRect.height+360)+'px',backgroundImage:'url("'+url('./assets/sand-ground-tile.png')+'")',backgroundSize:'600px auto',maskImage:'radial-gradient(ellipse closest-side,#000 70%,transparent 100%)',webkitMaskImage:'radial-gradient(ellipse closest-side,#000 70%,transparent 100%)'});land.append(desert);
  // Native painted rocks, surf and low flowers soften the outer shoreline.
  // Their strips follow the same organic outline instead of a flat green cut.
  const contour=[[2,12],[7,8],[13,9],[20,10],[26,14],[34,17],[38,25],[44,28],[52,29],[60,31],[69,29],[76,26],[83,28],[91,25],[98,29],[100,46],[99,69],[96,80],[88,82],[80,83],[72,89],[64,94],[55,94],[48,90],[42,87],[35,75],[28,74],[22,73],[15,69],[8,67],[2,65],[0,48]].map(([x,y])=>({x:90+x/100*(C.width-160),y:1600+y/100*2140}));
  for(let i=0;i<contour.length;i++){
   const a=contour[i],b=contour[(i+1)%contour.length],dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy),edge=doc.createElement('div');
   const bottom=i>=16&&i<=29,angle=Math.atan2(dy,dx),scale=.6,w=1672*scale,h=941*scale;
   // Source bottom shore has land above and sea below. On the upper coastline
   // a half-turn places the sea outside; low objects stay small in these joins.
   Object.assign(edge.style,{position:'absolute',left:(a.x-25)+'px',top:(a.y-78)+'px',width:(len+50)+'px',height:'195px',backgroundImage:'url("'+url('./assets/coastal-road-seam.png')+'")',backgroundSize:w+'px '+h+'px',backgroundPosition:'0 -360px',backgroundRepeat:'repeat-x',transformOrigin:'25px 78px',transform:'rotate('+angle+'rad)',maskImage:'linear-gradient(to right,transparent,#000 35px,#000 calc(100% - 35px),transparent),linear-gradient(to bottom,transparent,#000 20px,#000 155px,transparent)',webkitMaskImage:'linear-gradient(to right,transparent,#000 35px,#000 calc(100% - 35px),transparent),linear-gradient(to bottom,transparent,#000 20px,#000 155px,transparent)',maskComposite:'intersect',webkitMaskComposite:'source-in'});
   // For the clockwise polygon the exterior is to the segment's left. Flip
   // the shallow shore band only; original module artwork never rotates.
   edge.style.transform+=' scaleY(-1)';root.append(edge);
  }

  // The peninsula remains a broad coast beneath the original bridge modules.
  // Native coastal ground fills the newly opened road gaps, without stretching
  // bridges or projecting a thin road ribbon directly on empty ocean.
  const coastRoad=doc.createElement('div');coastRoad.className='continuous-peninsula-ground';
  Object.assign(coastRoad.style,{position:'absolute',left:'500px',top:'4161.875px',width:(C.width-620)+'px',height:'705.75px',overflow:'hidden'});
  for(let x=-60,i=0;x<C.width-620;x+=1154,i++){
   const tile=doc.createElement('div');Object.assign(tile.style,{position:'absolute',left:x+'px',top:'0',width:'1254px',height:'705.75px',backgroundImage:'url("'+url('./assets/coastal-road-seam.png')+'")',backgroundSize:'100% 100%',transform:i%2?'scaleX(-1)':'none',maskImage:'linear-gradient(to right,transparent,#000 65px,#000 calc(100% - 65px),transparent),linear-gradient(to bottom,transparent,#000 60px,#000 calc(100% - 60px),transparent)',webkitMaskImage:'linear-gradient(to right,transparent,#000 65px,#000 calc(100% - 65px),transparent),linear-gradient(to bottom,transparent,#000 60px,#000 calc(100% - 60px),transparent)',maskComposite:'intersect',webkitMaskComposite:'source-in'});coastRoad.append(tile);
  }
  root.append(coastRoad);
  const coast=doc.createElement('div');coast.className='continuous-snow-coast';coast.style.backgroundImage='url("'+url('./assets/northern-ground-coast.png')+'")';root.append(coast);
  for(const p of L.pieces){
   const spec=SPECS[p.regionId],outer=doc.createElement('div'),content=doc.createElement('div');outer.className='continuous-piece'+(p.regionId!=='northsea'&&p.regionId!=='peninsula'?' mainland-piece':'');if(p.regionId!=='northsea'){const side={fjord:35,sandsea:100,effort:90,bamboo:100,wisdom:60,peninsula:40}[p.regionId],top={fjord:45,sandsea:140,effort:50,bamboo:45,wisdom:25,peninsula:20}[p.regionId],mask='linear-gradient(to right,transparent,#000 '+side+'px,#000 calc(100% - '+side+'px),transparent),linear-gradient(to bottom,transparent,#000 '+top+'px,#000 calc(100% - 80px),transparent)';Object.assign(outer.style,{maskImage:mask,webkitMaskImage:mask,maskComposite:'intersect',webkitMaskComposite:'source-in'});}outer.dataset.region=p.regionId;outer.dataset.piece=p.id;rect(outer,p.atlasRect);
   content.className='continuous-piece-content';rect(content,{left:-p.sourceRect.left,top:-p.sourceRect.top,width:spec.scene.width,height:spec.scene.height});
   if(p.regionId==='northsea'){
    const chart=templates[map?1:0].querySelector('.northsea-chart').cloneNode(true);
    for(const node of chart.querySelectorAll('.northsea-chart-water,.northsea-chart-northern-fill,.northsea-chart-coast'))node.remove();chart.style.background='transparent';content.append(chart);
   }else content.style.backgroundImage='url("'+spec.art+'")';
   outer.append(content);root.append(outer);pieces.push({outer,p,map,content});
   if(p.regionId==='wisdom'&&bridgePatch){const result=await bridgePatch({worldHost:content,overviewHost:null,scene:spec.scene});if(result)patches.push(result);}
   if(p.regionId==='sandsea'){const result=await mountSandseaMirrors({worldHost:content,scene:spec.scene});if(result)patches.push(result);}
   if(!map){
    const water=createWaterShimmer({host:content,scene:spec.scene,region:p.regionId});waters.push({water,outer,p});
    const layer=doc.createElement('div');layer.className='continuous-piece';rect(layer,p.atlasRect);layer.style.zIndex='3';worldHost.append(layer);
    for(const o of spec.occluders.filter(o=>o.enabled!==false&&!(p.regionId==='bamboo'&&o.id==='west-exit-front-bamboo-cane')&&!replacesBridgeForeground(p.regionId,p.id,o)&&sourcePiece(p.regionId,o.foot)?.id===p.id)){
     const e=doc.createElement('div');e.className='continuous-occluder';e.dataset.occluder=p.regionId+':'+o.id;
     rect(e,{left:-p.sourceRect.left,top:-p.sourceRect.top,width:spec.scene.width,height:spec.scene.height});
     Object.assign(e.style,{backgroundImage:'url("'+spec.art+'")',backgroundSize:(o.artSize?.width||spec.scene.width)+'px '+(o.artSize?.height||spec.scene.height)+'px',backgroundPosition:(o.artOffset?.x||0)+'px '+(o.artOffset?.y||0)+'px',clipPath:spec.clip(o)});
     if(o.opacity!==undefined)e.style.opacity=String(o.opacity);layer.append(e);
     const fp=sourceToAtlas(p.regionId,o.foot),height=o.height??0,z=(fp.y/24+height*Math.cos(Math.PI/4))/Math.sin(Math.PI/4);foreground.push({e,layer,p,depth:z*Math.cos(Math.PI/4)+height*Math.sin(Math.PI/4)});
    }
   }
  }
  // Authored connector floors and paintings use the very same centreline.
  for(const c of terrain.connections||[]){
   if(c.kind==='sea'||c.kind==='coastal-road')continue;
   const points=c.pixels||c.points;if(!points?.length)continue;
   if(c.id==='effort-peninsula'){const result=await mountUnifiedEffortBridge({host:root});if(result)patches.push(result);continue;}
   if(c.toRegion==='peninsula'&&c.fromRegion!=='peninsula'){
    for(let i=1;i<points.length;i++){
     const a=points[i-1],b=points[i],dx=b.x-a.x,dy=b.y-a.y,length=Math.hypot(dx,dy),angle=Math.atan2(dy,dx),horizontal=Math.abs(dx)>Math.abs(dy);
     const scale=horizontal?.30:.28;
     const w=(horizontal?1672:1024)*scale,h=(horizontal?941:1536)*scale,src=horizontal?'./assets/coastal-road-seam.png':'./assets/stone-sea-link.png',strip=doc.createElement('div');strip.className='continuous-south-link';strip.dataset.connection=c.id;
     if(horizontal){
      const centre=467.5*scale;Object.assign(strip.style,{position:'absolute',left:(a.x-30)+'px',top:(a.y-centre)+'px',width:(length+60)+'px',height:h+'px',overflow:'hidden',transformOrigin:'30px '+centre+'px',transform:'rotate('+angle+'rad)'});
      for(let x=-20;x<length+60;x+=w-60){const tile=doc.createElement('div');Object.assign(tile.style,{position:'absolute',left:x+'px',top:'0',width:w+'px',height:h+'px',backgroundImage:'url("'+url(src)+'")',backgroundSize:'100% 100%',maskImage:'linear-gradient(to right,transparent,#000 25px,#000 calc(100% - 25px),transparent),linear-gradient(to bottom,transparent,#000 22px,#000 calc(100% - 22px),transparent)',webkitMaskImage:'linear-gradient(to right,transparent,#000 25px,#000 calc(100% - 25px),transparent),linear-gradient(to bottom,transparent,#000 22px,#000 calc(100% - 22px),transparent)',maskComposite:'intersect',webkitMaskComposite:'source-in'});strip.append(tile);}
     }else{
      const centre=512*scale;Object.assign(strip.style,{position:'absolute',left:(a.x-centre)+'px',top:(a.y-30)+'px',width:w+'px',height:(length+60)+'px',overflow:'hidden',transformOrigin:centre+'px 30px',transform:'rotate('+(angle-Math.PI/2)+'rad)'});
      for(let y=-20;y<length+60;y+=h-100){const tile=doc.createElement('div');Object.assign(tile.style,{position:'absolute',left:'0',top:y+'px',width:w+'px',height:h+'px',backgroundImage:'url("'+url(src)+'")',backgroundSize:'100% 100%',maskImage:'linear-gradient(to bottom,transparent,#000 40px,#000 calc(100% - 40px),transparent),linear-gradient(to right,transparent,#000 22px,#000 calc(100% - 22px),transparent)',webkitMaskImage:'linear-gradient(to bottom,transparent,#000 40px,#000 calc(100% - 40px),transparent),linear-gradient(to right,transparent,#000 22px,#000 calc(100% - 22px),transparent)',maskComposite:'intersect',webkitMaskComposite:'source-in'});strip.append(tile);}
     }
     root.append(strip);seams.push({e:strip,map,c});
    }
    if(c.id==='fjord-peninsula'){
     // A scenic strip includes water outside its own road. At the L junction
     // that water must not cover the neighbouring arm's physical paving.
     // Repaint only the clear native stone cores above all three contexts.
     for(let i=1;i<points.length;i++){
      const a=points[i-1],b=points[i],horizontal=Math.abs(b.x-a.x)>Math.abs(b.y-a.y),core=doc.createElement('div');core.className='continuous-causeway-paving';core.dataset.connection=c.id;
      const w=c.pixelWidth+4,h=c.pixelWidth*Math.SQRT1_2+4;
      if(horizontal){const scale=.35;Object.assign(core.style,{position:'absolute',left:(Math.min(a.x,b.x)-w/2)+'px',top:(a.y-h/2)+'px',width:(Math.abs(b.x-a.x)+w)+'px',height:h+'px',backgroundImage:'url("'+url('./assets/coastal-road-seam.png')+'")',backgroundSize:(1672*scale)+'px '+(941*scale)+'px',backgroundPosition:'0 '+(h/2-467.5*scale)+'px',backgroundRepeat:'repeat-x',borderRadius:(w/2)+'px / '+(h/2)+'px'});}
      else{const scale=.28;Object.assign(core.style,{position:'absolute',left:(a.x-w/2)+'px',top:(Math.min(a.y,b.y)-h/2)+'px',width:w+'px',height:(Math.abs(b.y-a.y)+h)+'px',backgroundImage:'url("'+url('./assets/stone-sea-link.png')+'")',backgroundSize:(1024*scale)+'px '+(1536*scale)+'px',backgroundPosition:(w/2-512*scale)+'px 0',backgroundRepeat:'repeat-y',borderRadius:(w/2)+'px / '+(h/2)+'px'});}
      root.append(core);
     }
    }
    continue;
   }
   if(['fjord-sandsea','sandsea-effort','effort-bamboo','bamboo-wisdom'].includes(c.id)){
    const a=points[0],b=points.at(-1),patch=doc.createElement('div');patch.className='continuous-painted-join';patch.dataset.connection=c.id;
    Object.assign(patch.style,{position:'absolute',left:((a.x+b.x)/2-332.8)+'px',top:((a.y+b.y)/2-494)+'px',width:'665.6px',height:'998.4px',backgroundImage:'url("'+url('./assets/seam-'+c.id+'.png')+'")',backgroundSize:'100% 100%',maskImage:'linear-gradient(to right,transparent,#000 100px,#000 calc(100% - 100px),transparent),linear-gradient(to bottom,transparent,#000 110px,#000 calc(100% - 110px),transparent)',webkitMaskImage:'linear-gradient(to right,transparent,#000 100px,#000 calc(100% - 100px),transparent),linear-gradient(to bottom,transparent,#000 110px,#000 calc(100% - 110px),transparent)',maskComposite:'intersect',webkitMaskComposite:'source-in'});root.append(patch);seams.push({e:patch,map,c});
    // Keep the existing painted vegetation beneath the local road sample.
    if(c.id==='bamboo-wisdom'){const result=await mountBambooEarthRoad({host:root});if(result)patches.push(result);}
    continue;
   }
   const roadWidth=c.pixelWidth||100,asset=c.kind==='coastal-road'?EXTRA[2]:(c.fromRegion==='sandsea'||c.toRegion==='sandsea'||c.fromRegion==='fjord'||c.toRegion==='fjord')?EXTRA[1]:EXTRA[0];
   const nominalBand=asset===EXTRA[2]?225:195,scale=Math.max(.25,roadWidth/nominalBand),fullHeight=941*scale,h=roadWidth+80,tileW=1672*scale,roadCenter=(asset===EXTRA[2]?467.5:472.5)*scale,anchorY=h/2;
   for(let i=1;i<points.length;i++){
    const a=points[i-1],b=points[i],length=Math.hypot(b.x-a.x,b.y-a.y);if(length<.1)continue;
    const strip=doc.createElement('div');strip.className='continuous-seam';Object.assign(strip.style,{maskImage:'linear-gradient(to right,transparent,#000 25px,#000 calc(100% - 25px),transparent),linear-gradient(to bottom,transparent,#000 16px,#000 calc(100% - 16px),transparent)',webkitMaskImage:'linear-gradient(to right,transparent,#000 25px,#000 calc(100% - 25px),transparent),linear-gradient(to bottom,transparent,#000 16px,#000 calc(100% - 16px),transparent)',maskComposite:'intersect',webkitMaskComposite:'source-in'});strip.dataset.connection=c.id;strip.dataset.length=String(polylineLength(points));
    Object.assign(strip.style,{left:(a.x-35)+'px',top:(a.y-anchorY)+'px',width:(length+70)+'px',height:h+'px',backgroundImage:'url("'+url(asset)+'")',backgroundSize:tileW+'px '+fullHeight+'px',backgroundPosition:'0 '+(anchorY-roadCenter)+'px',transformOrigin:'35px '+anchorY+'px',transform:'rotate('+Math.atan2(b.y-a.y,b.x-a.x)+'rad)'});
    root.append(strip);seams.push({e:strip,map,c});
   }
  }
  // The fjord's painted horizon opens into the same sea. A native north-south
  // channel patch supplies water beneath the real route; no sky is navigable.
  const approach=(terrain.connections||[]).find(c=>c.id==='fjord-northsea');
  if(approach){const bottom=approach.points[0],top=approach.points[1],channel=doc.createElement('div'),scale=.7,w=1024*scale,h=1536*scale;channel.className='continuous-channel';Object.assign(channel.style,{position:'absolute',left:(bottom.x-505*scale)+'px',top:(bottom.y-h+100)+'px',width:w+'px',height:h+'px',backgroundImage:'url("'+url('./assets/fjord-water-channel.png')+'")',backgroundSize:'100% 100%',maskImage:'linear-gradient(to bottom,transparent,#000 120px,#000 calc(100% - 80px),transparent),linear-gradient(to right,transparent,#000 95px,#000 calc(100% - 95px),transparent)',webkitMaskImage:'linear-gradient(to bottom,transparent,#000 120px,#000 calc(100% - 80px),transparent),linear-gradient(to right,transparent,#000 95px,#000 calc(100% - 95px),transparent)',maskComposite:'intersect',webkitMaskComposite:'source-in'});root.append(channel);}
  for(const peak of NORTHSEA_PEAK_COLUMNS){const p=sourceToAtlas('northsea',{x:peak.x*1.25,y:peak.y*1.25}),label=doc.createElement('span');label.className='continuous-peak-name';label.textContent=peak.label;label.dataset.sourceLandmark=peak.id;Object.assign(label.style,{position:'absolute',left:p.x+'px',top:p.y+'px',fontSize:map?'86px':'15px',transform:'translate(-50%,-50%)',color:'#284459',textShadow:'0 1px 3px #fff',whiteSpace:'nowrap',fontWeight:'700'});root.append(label);}
  if(map){
   for(const id of ['fjord','sandsea','effort','bamboo','wisdom','peninsula','northsea']){
    const own=L.pieces.filter(p=>p.regionId===id),x=own.reduce((s,p)=>s+p.atlasRect.left+p.atlasRect.width/2,0)/own.length,y=id==='northsea'?320:id==='peninsula'?4300:Math.min(...own.map(p=>p.atlasRect.top))+80;
    const label=doc.createElement('span');label.className='continuous-region-name';label.textContent=SPECS[id].title;label.style.left=x+'px';label.style.top=y+'px';root.append(label);
   }
  }
  return root;
 };
 const world=await makeCopy(worldHost,false),map=await makeCopy(overviewHost,true);
 const fitMap=()=>{map.style.transform='scale('+(overviewHost.clientWidth/C.width)+')';};
 const observer=new ResizeObserver(fitMap);observer.observe(overviewHost);fitMap();
 function update({position,view,modal=false,progress}={}){
  if(disposed||!position||!view)return;lastView={...view};lastProgress=progress;
  const margin=300,bounds={left:-view.x/view.scale-margin,top:-view.y/view.scale-margin,right:(view.width-view.x)/view.scale+margin,bottom:(view.height-view.y)/view.scale+margin};
  for(const item of pieces)if(!item.map)item.outer.style.visibility=overlaps(item.p.atlasRect,bounds)?'visible':'hidden';
  for(const item of waters)item.water.setPaused(modal||!overlaps(item.p.atlasRect,bounds));
  const depth=position.z*Math.cos(Math.PI/4)+position.y*Math.sin(Math.PI/4);
  for(const o of foreground)o.e.hidden=depth>=o.depth||!overlaps(o.p.atlasRect,bounds);
  const next=terrain.locate?.(position)?.regionId||terrain.sample(position.x,position.z,{radius:0}).regionId;
  if(next&&next!==regionId){regionId=next;ambient?.destroy();ambient=createAmbientDrift({host:doc.querySelector('#wisdom-stage'),region:regionId});rememberRegionVisit(regionId,progress);const title=doc.querySelector('.wisdom-task>p:first-child');if(title)title.textContent='繪本山海・'+(SPECS[regionId]?.title||'山海之路');}
  ambient?.setPaused(modal);for(const p of patches)p.update?.({position,view,modal,progress});
 }
 return{update,inspect:()=>({version:C.version,kind:'single continuous world, rigid native artwork chunks',size:{width:C.width,height:C.height},copies:2,loadedImages:images.size,currentRegion:regionId,visibleChunks:pieces.filter(p=>!p.map&&p.outer.style.visibility!=='hidden').map(p=>p.p.regionId+':'+p.p.id),chunks:L.pieces.length,connections:terrain.connections?.length,sourceScale:L.sourceScale,northsea:north.inspect(),water:waters.map(w=>w.water.inspect()),ambient:ambient?.inspect()??null,bridgePatches:patches.map(p=>p.inspect?.()),rendererOwner:'original single traveller',view:lastView,disposed}),dispose(){if(disposed)return;disposed=true;observer.disconnect();ambient?.destroy();waters.forEach(w=>w.water.destroy());patches.forEach(p=>p.dispose?.());north.dispose();copies.forEach(c=>c.remove());new Set(foreground.map(f=>f.layer)).forEach(e=>e.remove());images.clear();}};
}
