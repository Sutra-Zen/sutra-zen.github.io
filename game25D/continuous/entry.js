// Old bookmarked regional URLs enter the same continuous world once. Walking
// between regions inside that world never navigates or recreates the traveller.
export function enterContinuousRegion(regionId){
 const params=new URLSearchParams(location.search);if(params.get('standalone')==='1')return false;
 const url=new URL('./?v=continuous-world-1',import.meta.url);url.searchParams.set('region',regionId);url.searchParams.set('jump','1');
 for(const key of ['landmark','entry','auto'])if(params.has(key))url.searchParams.set(key,params.get(key));
 window.SutraZenGameMusic?.prepareNavigation?.();location.replace(url.href);return true;
}
