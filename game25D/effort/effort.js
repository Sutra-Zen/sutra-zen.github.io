import {earthRoadSource} from '../earth-roads/material.js?v=title-north-books-1';
import {startRegionScene} from '../region-scene.js?v=game-four-languages-20261212-1';
import {regionPortals,resolveRegionArrival,resolveRegionAutoDestination,rememberRegionVisit,REGION_WORLD_URL} from '../regions.js?v=title-north-books-1';
import {EFFORT_LANDMARKS,selectEffortEntry} from './routes.js?v=peninsula-journey-1';
import {EFFORT_SCENE,createEffortTerrain} from './terrain.js?v=peninsula-journey-1';
import {EFFORT_OCCLUDERS,occluderClipPath} from './occlusion.js?v=peninsula-journey-1';

startRegionScene({
 regionId:'effort',
 title:'精進平原',version:'peninsula-journey-1',apiName:'SutraZenEffort',stateAttribute:'effortState',
 positionKey:'sutrazen.play.effort-position.v1',scene:EFFORT_SCENE,landmarks:EFFORT_LANDMARKS,
 selectEntry:selectEffortEntry,createTerrain:createEffortTerrain,
 occluders:EFFORT_OCCLUDERS,occluderClipPath,
 artURL:earthRoadSource('effort'),
 worldURL:REGION_WORLD_URL,questPrompt:'沿著寬路，走向農田與花田。',explorePrompt:'沿田邊寬路與木橋街，看看平原的生活。',
 portals:({terrain})=>regionPortals('effort',terrain),
 resolveArrival:ctx=>resolveRegionArrival('effort',ctx),
 resolveAutoDestination:ctx=>resolveRegionAutoDestination('effort',ctx),
 onRegionVisit:progress=>rememberRegionVisit('effort',progress),
});
