import {startRegionScene} from '../region-scene.js?v=continuous-world-1';
import {regionPortals,resolveRegionArrival,resolveRegionAutoDestination,rememberRegionVisit,REGION_WORLD_URL} from '../regions.js?v=continuous-world-1';
import {WISDOM_LANDMARKS,selectWisdomEntry} from './routes.js?v=peninsula-journey-1';
import {WISDOM_SCENE,createWisdomTerrain} from './terrain.js?v=continuous-world-1';
import {mountWisdomBridgePatch} from './bridge-art.js?v=continuous-painted-1';
import {WISDOM_OCCLUDERS,occluderClipPath} from './occlusion.js?v=continuous-world-1';

startRegionScene({
 regionId:'wisdom',
 title:'智慧王都',version:'peninsula-journey-1',apiName:'SutraZenWisdom',stateAttribute:'wisdomState',
 positionKey:'sutrazen.play.wisdom-position.v1',scene:WISDOM_SCENE,landmarks:WISDOM_LANDMARKS,
 selectEntry:selectWisdomEntry,createTerrain:createWisdomTerrain,
 occluders:WISDOM_OCCLUDERS,occluderClipPath,
 prepareArtwork:context=>mountWisdomBridgePatch({...context,scene:WISDOM_SCENE}),
 artURL:new URL('./assets/wisdom-capital-station-clear.png',import.meta.url).href,
 worldURL:REGION_WORLD_URL,questPrompt:'循著湖岸小徑前進。',explorePrompt:'沿兩側湖岸，可走到瀑布前。',
 portals:({terrain})=>regionPortals('wisdom',terrain),
 resolveArrival:ctx=>resolveRegionArrival('wisdom',ctx),
 resolveAutoDestination:ctx=>resolveRegionAutoDestination('wisdom',ctx),
 onRegionVisit:progress=>rememberRegionVisit('wisdom',progress),
});
