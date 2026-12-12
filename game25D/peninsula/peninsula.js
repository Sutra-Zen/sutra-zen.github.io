import {earthRoadSource} from '../earth-roads/material.js?v=title-north-books-1';
import {startRegionScene} from '../region-scene.js?v=game-four-languages-20261212-1';
import {regionPortals,resolveRegionArrival,resolveRegionAutoDestination,rememberRegionVisit,REGION_WORLD_URL} from '../regions.js?v=title-north-books-1';
import {PENINSULA_LANDMARKS,selectPeninsulaEntry} from './routes.js?v=peninsula-journey-1';
import {PENINSULA_SCENE,createPeninsulaTerrain} from './terrain.js?v=peninsula-journey-1';
import {PENINSULA_OCCLUDERS,occluderClipPath} from './occlusion.js?v=peninsula-journey-1';

startRegionScene({
 regionId:'peninsula',title:'八正道半島',version:'peninsula-journey-1',apiName:'SutraZenPeninsula',stateAttribute:'peninsulaState',
 positionKey:'sutrazen.play.peninsula-position.v1',scene:PENINSULA_SCENE,landmarks:PENINSULA_LANDMARKS,
 selectEntry:selectPeninsulaEntry,createTerrain:createPeninsulaTerrain,occluders:PENINSULA_OCCLUDERS,occluderClipPath,
 artURL:earthRoadSource('peninsula'),worldURL:REGION_WORLD_URL,
 questPrompt:'沿著海岸大道，前往驛站與石橋。',explorePrompt:'半島行走較快；東接王都、中央接平原、西到海陸港。',
 portals:({terrain})=>regionPortals('peninsula',terrain),
 resolveArrival:ctx=>resolveRegionArrival('peninsula',ctx),
 resolveAutoDestination:ctx=>resolveRegionAutoDestination('peninsula',ctx),
 onRegionVisit:progress=>rememberRegionVisit('peninsula',progress),
});
