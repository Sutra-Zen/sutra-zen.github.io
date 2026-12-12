import {earthRoadSource} from '../earth-roads/material.js?v=title-north-books-1';
import {startRegionScene} from '../region-scene.js?v=game-four-languages-20261212-1';
import {regionPortals,resolveRegionArrival,resolveRegionAutoDestination,rememberRegionVisit,REGION_WORLD_URL} from '../regions.js?v=title-north-books-1';
import {FJORD_LANDMARKS,selectFjordEntry} from './routes.js?v=peninsula-journey-1';
import {FJORD_SCENE,createFjordTerrain} from './terrain.js?v=northern-sea-row-2';
import {FJORD_OCCLUDERS,occluderClipPath} from './occlusion.js?v=peninsula-journey-1';
import {resolveFjordTravel} from './travel.js?v=peninsula-journey-1';
import {chooseFjordFerryDestination} from './ferry-destinations.js?v=northern-sea-row-2';

startRegionScene({
 regionId:'fjord',title:'淨信峽灣',version:'peninsula-journey-1',apiName:'SutraZenFjord',stateAttribute:'fjordState',
 positionKey:'sutrazen.play.fjord-position.v1',scene:FJORD_SCENE,landmarks:FJORD_LANDMARKS,
 selectEntry:selectFjordEntry,createTerrain:createFjordTerrain,occluders:FJORD_OCCLUDERS,occluderClipPath,
 artURL:earthRoadSource('fjord'),worldURL:REGION_WORLD_URL,
 questPrompt:'沿著岸路，走近港口與燈塔。',explorePrompt:'沿岸散步，也可搭船到對岸海陸港。',
 ferryEnabled:true,boatURL:new URL('./assets/ferry-landscape.png',import.meta.url).href,
 ferryAppearance:{widthNative:125,aspectRatio:'natural',anchorY:974/1024},
 portals:({terrain})=>regionPortals('fjord',terrain),
 resolveArrival:ctx=>resolveRegionArrival('fjord',ctx),
 resolveAutoDestination:ctx=>resolveRegionAutoDestination('fjord',ctx),
 resolveLocalDestination:resolveFjordTravel,
 chooseFerryDestination:chooseFjordFerryDestination,
 onRegionVisit:progress=>rememberRegionVisit('fjord',progress),
});
