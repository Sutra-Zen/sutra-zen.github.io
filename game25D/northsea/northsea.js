import {startRegionScene} from '../region-scene.js?v=northern-sea-1';
import {regionPortals,resolveRegionArrival,resolveRegionAutoDestination,rememberRegionVisit,REGION_WORLD_URL} from '../regions.js?v=northern-sea-1';
import {NORTHSEA_LANDMARKS,selectNorthseaEntry} from './routes.js?v=northern-sea-1';
import {NORTHSEA_SCENE,createNorthseaTerrain} from './terrain.js?v=northern-sea-1';
import {createNorthseaNavigation} from './navigation.js?v=northern-sea-1';
import {createNorthseaTraveller,prepareNorthseaBoat} from './traveller.js?v=northern-sea-1';
import {NORTHSEA_OCCLUDERS,occluderClipPath} from './occlusion.js?v=northern-sea-1';

const config={
 regionId:'northsea',title:'北境之海',version:'northern-sea-1',apiName:'SutraZenNorthsea',stateAttribute:'northseaState',
 positionKey:'sutrazen.play.northsea-position.v1',scene:NORTHSEA_SCENE,landmarks:NORTHSEA_LANDMARKS,
 selectEntry:selectNorthseaEntry,createTerrain:createNorthseaTerrain,createNavigation:createNorthseaNavigation,
 createTraveller:createNorthseaTraveller,
 movementSpeed:({terrain,position})=>terrain.speedAt(position),
 actorFootprint:({terrain,position})=>terrain.isSailing(position)?{halfWidth:2.8,above:3.3,below:.35}:{halfWidth:1.1,above:2.5,below:.2},
 occluders:NORTHSEA_OCCLUDERS,occluderClipPath,
 artURL:new URL('./assets/northsea-region.png',import.meta.url).href,worldURL:REGION_WORLD_URL,
 questPrompt:'海上乘船較快；靠碼頭登岸，再循寬路走近。',explorePrompt:'五島隔海相望；可從北岸碼頭走到念峰營火。',
 portals:({terrain})=>regionPortals('northsea',terrain),
 resolveArrival:ctx=>resolveRegionArrival('northsea',ctx),
 resolveAutoDestination:ctx=>resolveRegionAutoDestination('northsea',ctx),
 onRegionVisit:progress=>rememberRegionVisit('northsea',progress),
};
prepareNorthseaBoat().then(()=>startRegionScene(config)).catch(error=>{
 console.error(error);const loading=document.querySelector('#wisdom-loading');loading.replaceChildren();
 const title=document.createElement('h2');title.textContent='渡船暫時無法載入，請重新整理。';
 const back=document.createElement('a');back.href='/game/?mapMode=2d#map';back.textContent='開啟2D地圖';loading.append(title,back);document.body.dataset.northseaState='unavailable';
});
