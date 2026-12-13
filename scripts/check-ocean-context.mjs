import {fileURLToPath} from 'node:url';
let playwright;
try { playwright = await import(process.env.PLAYWRIGHT_MODULE || 'playwright'); }
catch (error) { if (process.env.PLAYWRIGHT_MODULE) throw error; playwright = await import('/opt/codex/cua_node/lib/node_modules/playwright/index.mjs'); }
const {chromium} = playwright;
import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import {OCEAN_CONTEXT_RECORDS} from '../game_antigravity/ocean-context-data.js';
import {PREPARED_ART} from '../game25D/earth-roads/prepared/manifest.js?v=title-north-books-1';
// Run against a local static server rooted at this repository. Native image
// pixels are only measured; no original image or product file is changed.
// Optional: OCEAN_CONTEXT_QA_BASE, OCEAN_CONTEXT_QA_OUTPUT, PLAYWRIGHT_MODULE,
// CHROMIUM_EXECUTABLE. Reports are timestamped and failures are retained.
const ROOT=fileURLToPath(new URL('../',import.meta.url));
const OUT=process.env.OCEAN_CONTEXT_QA_OUTPUT || '/tmp/sutrazen-ocean-context-qa';
const BASE=new URL(process.env.OCEAN_CONTEXT_QA_BASE || 'http://127.0.0.1:3074').origin;
assert(new URL(BASE).protocol==='http:' && ['127.0.0.1','localhost'].includes(new URL(BASE).hostname),'A loopback HTTP static server is required');
await fs.mkdir(OUT,{recursive:true});
const sha=async path=>crypto.createHash('sha256').update(await fs.readFile(path)).digest('hex');
assert.equal(OCEAN_CONTEXT_RECORDS.length,22,'The accepted contexts cover all northern peaks, northern joins, and coasts excluding the mouth occlusion owner');
assert(!OCEAN_CONTEXT_RECORDS.some(r=>r.id==='fjord-sea-mouth'),'Do not expose legacy cliffs/sky beneath the mouth painting');
const mouth=PREPARED_ART.assets.scenery['fjord-sea-mouth'];
const sourceFiles=['game_antigravity/ocean-context.js','game_antigravity/ocean-context-data.js','game_antigravity/northern-water-gates.js','game_antigravity/world.js',...OCEAN_CONTEXT_RECORDS.map(r=>'game25D/earth-roads/prepared/'+r.source),'game25D/earth-roads/prepared/'+mouth.file];
const hashes=async()=>Object.fromEntries(await Promise.all(sourceFiles.map(async name=>[name,await sha(ROOT+'/'+name)])));
const report={runnerSHA256:await sha(fileURLToPath(import.meta.url)),startedAt:new Date().toISOString(),scope:'Native SVG alpha-mask evaluation and immutable source-file hashing; no source image edits.',before:await hashes(),cases:[],errors:[]};
for(const record of OCEAN_CONTEXT_RECORDS)assert.equal(report.before['game25D/earth-roads/prepared/'+record.source],record.sourceSHA256,'original prepared PNG integrity: '+record.id);
assert.equal(report.before['game25D/earth-roads/prepared/'+mouth.file],mouth.pngSHA256,'complete mouth occlusion painting stays immutable');
report.preservedOcclusionOwners=[{id:'fjord-sea-mouth',source:mouth.file,sha256:mouth.pngSHA256,maskApplied:false}];
const b=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE || '/usr/bin/chromium',headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});const c=await b.newContext({serviceWorkers:'block'}),p=await c.newPage();
try{
 await p.goto(BASE+'/googlee0c995331ec518ae.html');
 const results=await p.evaluate(async()=>{
  const{OCEAN_CONTEXT_RECORDS}=await import('/game_antigravity/ocean-context-data.js');
  const{oceanContextMaskSVG}=await import('/game_antigravity/ocean-context.js');
  const results=[];
  // Scanline rasterization samples native pixel centres and handles crop-edge
  // sentinels beyond the current prepared image height without rescaling them.
  function raster(polygons,w,h){const out=new Uint8Array(w*h);for(const polygon of polygons)for(let y=0;y<h;y++){const py=y+.5,cuts=[];for(let i=0,j=polygon.length-1;i<polygon.length;j=i++){const a=polygon[i],b=polygon[j];if((a[1]>py)!==(b[1]>py))cuts.push((b[0]-a[0])*(py-a[1])/(b[1]-a[1])+a[0]);}cuts.sort((a,b)=>a-b);for(let n=0;n+1<cuts.length;n+=2){const left=Math.max(0,Math.ceil(cuts[n]-.5)),right=Math.min(w,Math.ceil(cuts[n+1]-.5));out.fill(1,y*w+left,y*w+right);}}return out;}
  for(const record of OCEAN_CONTEXT_RECORDS){
   const[w,h]=record.nativeSize,canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;const ctx=canvas.getContext('2d',{willReadFrequently:true});
   const mask=new Image();mask.src='data:image/svg+xml,'+encodeURIComponent(oceanContextMaskSVG(record));await mask.decode();ctx.drawImage(mask,0,0);const alpha=ctx.getImageData(0,0,w,h).data;
   const source=new Image();source.src='/game25D/earth-roads/prepared/'+record.source;await source.decode();if(source.naturalWidth!==w||source.naturalHeight!==h)throw Error('source registration mismatch '+record.id);ctx.clearRect(0,0,w,h);ctx.drawImage(source,0,0);const original=ctx.getImageData(0,0,w,h).data;
   const safe=raster(record.sourcePolygons,w,h),guard=raster(record.protectedLandPolygons,w,h);let protectedPixels=0,protectedChanged=0,outsideSafePixels=0,outsideSafeChanged=0,retiredPixels=0,fullyRetiredPixels=0,partialPixels=0,minGuardAlpha=255;const samples=[];
   for(let i=0;i<w*h;i++){
    const at=i*4+3;if(!original[at])continue;
    if(guard[i]){protectedPixels++;minGuardAlpha=Math.min(minGuardAlpha,alpha[at]);if(alpha[at]!==255){protectedChanged++;if(samples.length<8)samples.push({kind:'guard',x:i%w,y:Math.floor(i/w),maskAlpha:alpha[at]});}}
    if(!safe[i]){outsideSafePixels++;if(alpha[at]!==255){outsideSafeChanged++;if(samples.length<8)samples.push({kind:'outsideSea',x:i%w,y:Math.floor(i/w),maskAlpha:alpha[at]});}}
    if(alpha[at]<255){retiredPixels++;if(!alpha[at])fullyRetiredPixels++;else partialPixels++;}
   }
   results.push({id:record.id,nativeSize:record.nativeSize,crop:record.crop,source:record.source,basis:record.basis,protectedPixels,protectedChanged,outsideSafePixels,outsideSafeChanged,retiredPixels,fullyRetiredPixels,partialPixels,minGuardAlpha,samples});canvas.width=canvas.height=1;
  }
  return results;
 });
 report.cases=results;
 for(const row of results){assert.equal(row.protectedChanged,0,'protected native alpha: '+row.id);assert.equal(row.outsideSafeChanged,0,'outside sea alpha: '+row.id);assert(row.fullyRetiredPixels>0,'sea interior retires: '+row.id);}
 report.result='PASS';console.log(JSON.stringify({result:report.result,images:results.length,protectedPixels:results.reduce((s,r)=>s+r.protectedPixels,0),fullyRetiredPixels:results.reduce((s,r)=>s+r.fullyRetiredPixels,0)}));
}catch(error){report.result='FAIL';report.error=error.stack;console.log(error.stack);process.exitCode=1;}
finally{await b.close();report.after=await hashes();report.sourceChangedDuringRun=JSON.stringify(report.before)!==JSON.stringify(report.after);report.completedAt=new Date().toISOString();await fs.writeFile(OUT+'/native-mask-check-'+Date.now()+'.json',JSON.stringify(report,null,2));}
