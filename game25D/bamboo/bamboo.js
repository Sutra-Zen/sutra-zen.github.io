import {earthRoadSource} from '../earth-roads/material.js?v=title-north-books-1';
import {startRegionScene} from '../region-scene.js?v=game-four-languages-20261212-1';
import {regionPortals,resolveRegionArrival,resolveRegionAutoDestination,rememberRegionVisit,REGION_WORLD_URL} from '../regions.js?v=title-north-books-1';
import {BAMBOO_LANDMARKS,selectBambooEntry} from './routes.js?v=peninsula-journey-1';
import {BAMBOO_SCENE,createBambooTerrain} from './terrain.js?v=peninsula-journey-1';
import {BAMBOO_OCCLUDERS,occluderClipPath} from './occlusion.js?v=peninsula-journey-1';

startRegionScene({
 regionId:'bamboo',
 title:'禪定竹林',version:'peninsula-journey-1',apiName:'SutraZenBamboo',stateAttribute:'bambooState',
 positionKey:'sutrazen.play.bamboo-position.v1',scene:BAMBOO_SCENE,landmarks:BAMBOO_LANDMARKS,
 selectEntry:selectBambooEntry,createTerrain:createBambooTerrain,
 occluders:BAMBOO_OCCLUDERS,occluderClipPath,
 artURL:earthRoadSource('bamboo'),
 worldURL:REGION_WORLD_URL,questPrompt:'沿著竹徑與溪岸前進。',explorePrompt:'沿著竹林小徑，探索雙溪、船塢與石窟。',
 portals:({terrain})=>regionPortals('bamboo',terrain),
 resolveArrival:ctx=>resolveRegionArrival('bamboo',ctx),
 resolveAutoDestination:ctx=>resolveRegionAutoDestination('bamboo',ctx),
 onRegionVisit:progress=>rememberRegionVisit('bamboo',progress),
});
