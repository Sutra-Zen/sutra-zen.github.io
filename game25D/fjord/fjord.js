import {startRegionScene} from '../region-scene.js?v=edge-wayfinding-1';
import {regionPortals,resolveRegionArrival,resolveRegionAutoDestination,rememberRegionVisit,REGION_WORLD_URL} from '../regions.js?v=edge-wayfinding-1';
import {FJORD_LANDMARKS,selectFjordEntry} from './routes.js?v=edge-wayfinding-1';
import {FJORD_SCENE,createFjordTerrain} from './terrain.js?v=faith-fjord-1';
import {FJORD_OCCLUDERS,occluderClipPath} from './occlusion.js?v=faith-fjord-1';
import {resolveFjordTravel} from './travel.js?v=faith-fjord-1';

startRegionScene({
 regionId:'fjord',title:'淨信峽灣',version:'edge-wayfinding-1',apiName:'SutraZenFjord',stateAttribute:'fjordState',
 positionKey:'sutrazen.play.fjord-position.v1',scene:FJORD_SCENE,landmarks:FJORD_LANDMARKS,
 selectEntry:selectFjordEntry,createTerrain:createFjordTerrain,occluders:FJORD_OCCLUDERS,occluderClipPath,
 artURL:new URL('./assets/fjord-region.png',import.meta.url).href,worldURL:REGION_WORLD_URL,
 questPrompt:'沿著岸路，走近港口與燈塔。',explorePrompt:'沿岸散步，也可搭船到對岸海陸港。',
 ferryEnabled:true,boatURL:new URL('../../play/visual-v2/assets/kitten-rowboat-concept.png',import.meta.url).href,
 portals:({terrain})=>regionPortals('fjord',terrain),
 resolveArrival:ctx=>resolveRegionArrival('fjord',ctx),
 resolveAutoDestination:ctx=>resolveRegionAutoDestination('fjord',ctx),
 resolveLocalDestination:resolveFjordTravel,
 onRegionVisit:progress=>rememberRegionVisit('fjord',progress),
});
