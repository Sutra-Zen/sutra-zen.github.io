import {earthRoadSource} from '../earth-roads/material.js?v=single-painted-world-1';
import {startRegionScene} from '../region-scene.js?v=single-painted-world-1';
import {regionPortals,resolveRegionArrival,resolveRegionAutoDestination,rememberRegionVisit,REGION_WORLD_URL} from '../regions.js?v=single-painted-world-1';
import {NORTHSEA_LANDMARKS,selectNorthseaEntry} from './routes.js?v=northern-sea-row-2';
import {NORTHSEA_SCENE,createNorthseaTerrain} from './terrain.js?v=single-painted-world-1';
import {createNorthseaNavigation} from './navigation.js?v=northern-sea-row-2';
import {createNorthseaTraveller,prepareNorthseaBoat} from './traveller.js?v=single-painted-world-1';
import {mountNorthseaChart} from './chart-art.js?v=single-painted-world-1';
import {migrateNorthseaPosition} from './position-migration.js?v=northern-sea-row-2';
import {NORTHSEA_CHART,NORTHSEA_PEAK_COLUMNS} from './layout.js?v=northern-sea-row-2';
import {NORTHSEA_OCCLUDERS,occluderClipPath} from './occlusion.js?v=northern-sea-row-2';

const config={
 regionId:'northsea',title:'北境之海',version:'northern-sea-row-2',apiName:'SutraZenNorthsea',stateAttribute:'northseaState',
 positionKey:'sutrazen.play.northsea-position.v1',positionLayout:NORTHSEA_CHART.version,migratePosition:migrateNorthseaPosition,scene:NORTHSEA_SCENE,landmarks:NORTHSEA_LANDMARKS,
 selectEntry:selectNorthseaEntry,createTerrain:createNorthseaTerrain,createNavigation:createNorthseaNavigation,
 createTraveller:createNorthseaTraveller,
 movementSpeed:({terrain,position})=>terrain.speedAt(position),
 actorFootprint:({terrain,position})=>terrain.isSailing(position)?{halfWidth:3,above:3.3,below:2.1}:{halfWidth:1.1,above:2.5,below:.2},
 occluders:NORTHSEA_OCCLUDERS,occluderClipPath,
 assetNativeSize:{width:NORTHSEA_CHART.sourceArtworkWidth,height:NORTHSEA_CHART.sourceArtworkHeight},
 prepareArtwork:context=>mountNorthseaChart({...context,scene:NORTHSEA_SCENE}),
 artURL:earthRoadSource('northsea'),worldURL:REGION_WORLD_URL,
 questPrompt:'海上乘船較快；靠碼頭登岸，再循寬路走近。',explorePrompt:'五島隔海相望；可從北岸碼頭走到念峰營火。',
 portals:({terrain})=>regionPortals('northsea',terrain),
 resolveArrival:ctx=>resolveRegionArrival('northsea',ctx),
 resolveAutoDestination:ctx=>resolveRegionAutoDestination('northsea',ctx),
 onRegionVisit:progress=>rememberRegionVisit('northsea',progress),
};
for(const peak of NORTHSEA_PEAK_COLUMNS){const node=document.querySelector('[data-source-landmark="'+peak.id+'"]');if(node){node.style.left=peak.x/NORTHSEA_CHART.width*100+'%';node.style.top=peak.y/NORTHSEA_CHART.height*100+'%';}}
prepareNorthseaBoat().then(()=>startRegionScene(config)).catch(error=>{
 console.error(error);const loading=document.querySelector('#wisdom-loading');loading.replaceChildren();
 const title=document.createElement('h2');title.textContent='渡船暫時無法載入，請重新整理。';
 const back=document.createElement('a');back.href='/game/?mapMode=2d#map';back.textContent='開啟2D地圖';loading.append(title,back);document.body.dataset.northseaState='unavailable';
});
