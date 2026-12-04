import {enterContinuousRegion} from './entry.js?v=continuous-world-1';
const regions=new Set(['wisdom','bamboo','effort','sandsea','fjord','peninsula','northsea']);
const parts=location.pathname.split('/').filter(Boolean);
if(parts.at(-1)==='index.html')parts.pop();
const region=parts.at(-1);
if(!regions.has(region))throw Error('未知的山海區域。');
if(!enterContinuousRegion(region))await import('../'+region+'/'+region+'.js?v=world-earth-roads-1');
