import {earthRoadSource} from '../earth-roads/material.js?v=title-north-books-1';
import {startRegionScene} from '../region-scene.js?v=game-four-languages-20261212-1';
import {regionPortals,resolveRegionArrival,resolveRegionAutoDestination,rememberRegionVisit,REGION_WORLD_URL} from '../regions.js?v=title-north-books-1';
import {SANDSEA_LANDMARKS,selectSandseaEntry} from './routes.js?v=peninsula-journey-1';
import {SANDSEA_SCENE,createSandseaTerrain} from './terrain.js?v=half-mirrors-1';
import {SANDSEA_OCCLUDERS,occluderClipPath} from './occlusion.js?v=half-mirrors-1';

import {mountSandseaMirrors} from './mirror-art.js?v=title-north-books-1';
import {sandseaHeightAtNativeY} from './geography.js?v=half-mirrors-1';
import {renderSprite} from '../../play/city/modules/scene.js?v=game-four-languages-20261212-1';
import {storyStore} from '../../play/story/store.js?v=joy-walk-game-1';
const S=SANDSEA_SCENE.sourceScale;
const companions=[['sloth','hindrance_sloth',758,520,72,70.5],['restlessness','hindrance_restlessness',930,546,65,63.6]].map(([id,key,x,y,width,height])=>({
 id,markup:renderSprite(key),foot:{x:x*S,y:y*S},baseHeight:sandseaHeightAtNativeY(y),width:width*S,height:height*S,
 visible:progress=>progress.currentBookId==='mindfulness'&&!storyStore.hasSeen('mindfulness.enter.01'),
}));

startRegionScene({
 regionId:'sandsea',
 title:'正念沙海',version:'half-mirrors-1',apiName:'SutraZenSandsea',stateAttribute:'sandseaState',
 positionKey:'sutrazen.play.sandsea-position.v1',scene:SANDSEA_SCENE,landmarks:SANDSEA_LANDMARKS,
 selectEntry:selectSandseaEntry,createTerrain:createSandseaTerrain,
 occluders:SANDSEA_OCCLUDERS,occluderClipPath,decorations:companions,
 prepareArtwork:ctx=>mountSandseaMirrors({...ctx,scene:SANDSEA_SCENE}),
 artURL:earthRoadSource('sandsea'),
 worldURL:REGION_WORLD_URL,questPrompt:'循著泉水與古鏡旁的寬路前進。',explorePrompt:'走出樹蔭，看看古鏡與沙海。',
 portals:({terrain})=>regionPortals('sandsea',terrain),
 resolveArrival:ctx=>resolveRegionArrival('sandsea',ctx),
 resolveAutoDestination:ctx=>resolveRegionAutoDestination('sandsea',ctx),
 onRegionVisit:progress=>rememberRegionVisit('sandsea',progress),
});
