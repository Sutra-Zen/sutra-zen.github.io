#!/usr/bin/env node
/** Bake the existing native artwork preparation, without changing its pixels.
 * Serve the repository root, then run this tool after artwork/layout freeze.
 * --check verifies every build input and published PNG without a browser.
 * Original artist PNGs, prompts and provenance are never rewritten. */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import {inflateSync,deflateSync} from 'node:zlib';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {PREPARED_ART_DESCRIPTOR_POLICY,PREPARED_ART_DESCRIPTOR_TOLERANCE} from '../game25D/earth-roads/prepared-art.js?v=single-painted-world-1';

const ROOT=fileURLToPath(new URL('../',import.meta.url));
const OUTPUT=path.join(ROOT,'game25D/earth-roads/prepared');
const MANIFEST=path.join(OUTPUT,'manifest.js');
const VERSION='world-earth-roads-1';
const argv=process.argv.slice(2),flags=new Set(),options={};
for(let i=0;i<argv.length;i++){
 const argument=argv[i];
 if(['--check','--plan','--help'].includes(argument))flags.add(argument);
 else if(['--base','--report','--chromium'].includes(argument)){assert(argv[i+1],argument+' needs a value');options[argument.slice(2)]=argv[++i];}
 else throw Error('Unknown argument '+argument);
}
if(flags.has('--help')){
 console.log('node scripts/build-game25d-prepared-art.mjs [--base http://127.0.0.1:3042] [--report DIRECTORY] [--chromium PATH]\nnode scripts/build-game25d-prepared-art.mjs --check [--report DIRECTORY]\nnode scripts/build-game25d-prepared-art.mjs --plan');process.exit(0);
}
const BASE=(options.base||process.env.NATIVE_ART_BASE||'http://127.0.0.1:3042').replace(/\/+$/,'');
const REPORT=path.resolve(options.report||process.env.NATIVE_ART_REPORT_DIR||path.join(os.tmpdir(),'sutrazen-prepared-art-build'));
fs.mkdirSync(REPORT,{recursive:true});
const sha=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
const json=value=>JSON.stringify(value,null,2)+'\n';
const isOutput=relative=>relative==='game25D/earth-roads/prepared'||relative.startsWith('game25D/earth-roads/prepared/');
function inputSnapshot(){
 const files=[];
 const visit=relative=>{
  if(isOutput(relative))return;
  for(const name of fs.readdirSync(path.join(ROOT,relative)).sort()){
   const child=relative+'/'+name,stat=fs.statSync(path.join(ROOT,child));
   if(stat.isDirectory())visit(child);else if(stat.isFile())files.push(child);
  }
 };
 visit('game25D');files.push('scripts/build-game25d-prepared-art.mjs');
 return Object.fromEntries(files.sort().map(relative=>[relative,sha(fs.readFileSync(path.join(ROOT,relative)))]));
}
function pngSize(buffer){
 assert(buffer.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])),'Prepared output must be an original PNG blob');
 return[buffer.readUInt32BE(16),buffer.readUInt32BE(20)];
}
const crcTable=Uint32Array.from({length:256},(_,index)=>{let n=index;for(let bit=0;bit<8;bit++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0;});
function crc32(bytes){let crc=0xffffffff;for(const byte of bytes)crc=crcTable[(crc^byte)&255]^(crc>>>8);return(crc^0xffffffff)>>>0;}
function pngChunk(type,payload){const name=Buffer.from(type),buffer=Buffer.alloc(payload.length+12);buffer.writeUInt32BE(payload.length,0);name.copy(buffer,4);payload.copy(buffer,8);buffer.writeUInt32BE(crc32(Buffer.concat([name,payload])),payload.length+8);return buffer;}
/** Recompress only PNG IDAT DEFLATE. Keep every filtered scanline byte, pixel,
 * native size and all non-IDAT chunks intact; no decode, resize or re-filter. */
function compressNativePNG(original){
 pngSize(original);const chunks=[];let offset=8;
 while(offset<original.length){
  const length=original.readUInt32BE(offset),end=offset+length+12;assert(end<=original.length,'Invalid PNG chunk length');
  const type=original.toString('ascii',offset+4,offset+8),payload=original.subarray(offset+8,offset+8+length);assert.equal(original.readUInt32BE(end-4),crc32(original.subarray(offset+4,end-4)),'PNG chunk CRC');
  chunks.push({type,payload,encoded:original.subarray(offset,end)});offset=end;
 }
 assert.equal(offset,original.length);assert.equal(chunks.at(-1)?.type,'IEND');
 const compressed=Buffer.concat(chunks.filter(chunk=>chunk.type==='IDAT').map(chunk=>chunk.payload));assert(compressed.length,'PNG IDAT is missing');
 const scanlines=inflateSync(compressed),scanlineSHA256=sha(scanlines),level9=deflateSync(scanlines,{level:9});assert.equal(sha(inflateSync(level9)),scanlineSHA256,'PNG filtered scanlines must remain exact');
 const encoded=[original.subarray(0,8)];let written=false;
 for(const chunk of chunks){if(chunk.type==='IDAT'){if(!written){encoded.push(pngChunk('IDAT',level9));written=true;}}else encoded.push(chunk.encoded);}
 const optimized=Buffer.concat(encoded),buffer=optimized.length<original.length?optimized:original;
 assert.deepEqual(pngSize(buffer),pngSize(original));
 return{buffer,compression:{kind:'IDAT-only DEFLATE level9; native filtered scanlines and non-IDAT chunks unchanged',rawBlobBytes:original.length,publishedPNGBytes:buffer.length,rawIDATBytes:compressed.length,level9IDATBytes:level9.length,scanlineSHA256,scanlinesEqual:true,IDATRecompressed:buffer!==original}};
}
const report={schema:1,version:VERSION,startedUTC:new Date().toISOString(),result:'running',kind:flags.has('--check')?'native prepared artwork input/encoded-file audit':'offline native RGBA preparation',assets:[],errors:[],http:[],requestFailures:[],limits:['This tool does not change geography, progression or the artist source files.','Native browser pixel equality is checked separately from the full-world visual and input QA.','Linux Chromium preparation is not a physical iPad/Safari performance claim.']};
const save=()=>fs.writeFileSync(path.join(REPORT,'report.json'),json(report));
let browser,context,page,northernMounted=false,manifestWritten=false;
const previousManifest=fs.existsSync(MANIFEST)?fs.readFileSync(MANIFEST):null;
const newlyWritten=[];

// Also used without the private flag to verify the published no-canvas path.
const collectBrowserArtwork=async({version,requireRaw})=>{
   const start=performance.now(),prefix='/game25D/earth-roads/';
   const [{preparedEarthSource},{REGION_EARTH_ROADS},{prepareScenery},{mountNorthernScenery,NORTHERN_SCENERY_FRAMES},{preparedArtDescriptor},{prepareWorldOcean,WORLD_OCEAN_DESCRIPTOR}]=await Promise.all([
    import(prefix+'paint.js?v='+version),import(prefix+'layout.js?v='+version),import(prefix+'scenery.js?v='+version),import(prefix+'northern-scenery.js?v='+version),import(prefix+'prepared-art.js?v='+version),import(prefix+'ocean-material.js?v='+version),
   ]);
   const output=[];
   const push=(section,id,descriptor,raw,native)=>{
    if(requireRaw?!raw.url?.startsWith('blob:'):raw.precompiled!==true)throw Error('Unexpected native preparation backend: '+section+'/'+id);
    const metadata=preparedArtDescriptor(Object.fromEntries(Object.entries(raw).filter(([key])=>!['url','spec','precompiled'].includes(key))));
    output.push({section,id,descriptor:preparedArtDescriptor(descriptor),metadata,native,url:raw.url,precompiled:raw.precompiled===true});
   };
   for(const id of Object.keys(REGION_EARTH_ROADS)){const raw=await preparedEarthSource(document,id);push('regions',id,REGION_EARTH_ROADS[id],raw,[raw.native.width,raw.native.height]);}
   for(const raw of await prepareScenery(document))push('scenery',raw.spec.id,raw.spec,raw,raw.crop.slice(2));
   const host=document.createElement('div');Object.assign(host.style,{display:'none',position:'absolute',width:'11920px',height:'5100px'});document.body.append(host);
   window.__preparedNativeNorthern=await mountNorthernScenery({host,space:'atlas'});const northern=window.__preparedNativeNorthern.inspect();
   for(const frame of NORTHERN_SCENERY_FRAMES){
    const image=host.querySelector('[data-northern-coast="'+frame.id+'"]'),meta=northern.frames.find(item=>item.id===frame.id);
    if(!image||!meta)throw Error('Missing prepared north shore '+frame.id);
    const raw={url:image.src,native:meta.native,ownership:meta.ownership,outgoingOwnership:meta.outgoingOwnership,waterEdge:meta.waterEdge,edgeNative:meta.edgeNative,...(meta.reviewedSnowEdge?{reviewedSnowEdge:meta.reviewedSnowEdge}:{}),...(meta.reviewedOwnership?{reviewedOwnership:meta.reviewedOwnership}:{}),precompiled:northern.precompiled===true};
    push('northern',frame.id,frame,raw,[meta.native.width,meta.native.height]);
   }
   const ocean=await prepareWorldOcean(document);push('materials','world-ocean',WORLD_OCEAN_DESCRIPTOR??ocean.descriptor,ocean,[ocean.native.width,ocean.native.height]);
   for(const entry of output){const image=new Image();image.src=entry.url;await image.decode();if(image.naturalWidth!==entry.native[0]||image.naturalHeight!==entry.native[1])throw Error('Prepared image dimensions differ: '+entry.id);}
   window.__preparedNativeBuildMS=performance.now()-start;return output;
};

try{
 if(flags.has('--plan')){
  const [{REGION_EARTH_ROADS},{SCENERY_PLATES},{NORTHERN_SCENERY_FRAMES}]=await Promise.all([
   import(new URL('../game25D/earth-roads/layout.js',import.meta.url)),
   import(new URL('../game25D/earth-roads/scenery-layout.js',import.meta.url)),
   import(new URL('../game25D/earth-roads/northern-scenery.js',import.meta.url)),
  ]);
  report.result='plan';report.plan={regions:Object.keys(REGION_EARTH_ROADS),scenery:SCENERY_PLATES.map(item=>item.id),northern:NORTHERN_SCENERY_FRAMES.map(item=>item.id),materials:['world-ocean']};save();console.log(JSON.stringify({result:report.result,counts:Object.fromEntries(Object.entries(report.plan).map(([key,value])=>[key,value.length])),report:path.join(REPORT,'report.json')}));process.exit(0);
 }
 if(flags.has('--check')){
  const {PREPARED_ART:manifest}=await import(pathToFileURL(MANIFEST).href+'?audit='+Date.now());
  assert(manifest&&manifest.schema===1&&manifest.version===VERSION,'Prepared artwork has not been built');
  assert.equal(manifest.descriptorPolicy,PREPARED_ART_DESCRIPTOR_POLICY,'Prepared descriptor policy');assert.equal(manifest.descriptorNumericTolerance,PREPARED_ART_DESCRIPTOR_TOLERANCE,'Prepared descriptor numeric tolerance');
  const actual=inputSnapshot();assert.deepEqual(actual,manifest.inputs,'Native artwork inputs changed; rebuild the prepared PNGs');
  for(const[section,rows]of Object.entries(manifest.assets))for(const[id,record]of Object.entries(rows)){
   assert(/^[-a-z0-9]+\.[a-f0-9]{16}\.png$/.test(record.file),'Unexpected prepared filename');
   const buffer=fs.readFileSync(path.join(OUTPUT,record.file));assert.equal(sha(buffer),record.pngSHA256,record.file+' encoded bytes');assert.deepEqual(pngSize(buffer),record.native,record.file+' native size');assert(/^[a-f0-9]{64}$/.test(record.rgbaSHA256),record.file+' missing decoded RGBA proof');
   report.assets.push({section,id,file:record.file,native:record.native,bytes:buffer.length,pngSHA256:record.pngSHA256,rgbaSHA256:record.rgbaSHA256});
  }
  report.inputSHA256=sha(JSON.stringify(actual));report.sourceStable=true;report.result='pass';
 }else{
  report.inputs=inputSnapshot();report.inputSHA256=sha(JSON.stringify(report.inputs));
  let playwright;
  if(process.env.PLAYWRIGHT_MODULE)playwright=await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE).href);
  else try{playwright=await import('playwright');}catch(error){if(error.code!=='ERR_MODULE_NOT_FOUND')throw error;playwright=await import('/opt/codex/cua_node/lib/node_modules/playwright/index.mjs');}
  // All preparation is intrinsic-size 2D canvas. No game, WebGL, storage fixture
  // or giant bitmap atlas is started by this tool.
  browser=await playwright.chromium.launch({executablePath:options.chromium||process.env.NATIVE_ART_CHROMIUM||'/usr/bin/chromium',headless:true,args:['--no-sandbox','--disable-gpu']});
  context=await browser.newContext({viewport:{width:640,height:640},deviceScaleFactor:1,acceptDownloads:true});
  await context.addInitScript(()=>{window.__SUTRAZEN_BUILD_NATIVE_ART__=true;});
  page=await context.newPage();page.on('pageerror',error=>report.errors.push(String(error)));page.on('response',response=>{if(response.status()>=400&&!response.url().includes('favicon'))report.http.push({status:response.status(),url:response.url()});});page.on('requestfailed',request=>report.requestFailures.push({type:request.resourceType(),url:request.url(),failure:request.failure()?.errorText}));
  await page.goto(BASE+'/googlee0c995331ec518ae.html');
  const entries=await page.evaluate(collectBrowserArtwork,{version:'single-painted-world-1',requireRaw:true});
  northernMounted=true;report.nativePreparationMS=await page.evaluate(()=>window.__preparedNativeBuildMS);report.browser=await page.evaluate(()=>navigator.userAgent);
  assert(entries.length>0,'No native artwork prepared');
  const assets={regions:{},scenery:{},northern:{},materials:{}};
  const temporary=fs.mkdtempSync(path.join(os.tmpdir(),'sutrazen-native-png-'));
  fs.mkdirSync(OUTPUT,{recursive:true});
  try{
   for(const entry of entries){
    const rawHash=await page.evaluate(async({url,native})=>{
     const image=new Image();image.src=url;await image.decode();if(image.naturalWidth!==native[0]||image.naturalHeight!==native[1])throw Error('Native PNG blob dimensions differ');
     const canvas=document.createElement('canvas');canvas.width=native[0];canvas.height=native[1];try{const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(image,0,0);const pixels=ctx.getImageData(0,0,...native).data;return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',pixels)),value=>value.toString(16).padStart(2,'0')).join('');}finally{canvas.width=canvas.height=1;}
    },entry);
    const pending=page.waitForEvent('download');await page.evaluate(({url,id})=>{const anchor=document.createElement('a');anchor.href=url;anchor.download=id+'.png';document.body.append(anchor);anchor.click();anchor.remove();},entry);
    const download=await pending,tmp=path.join(temporary,entry.section+'-'+entry.id+'.png');await download.saveAs(tmp);
    const originalBytes=fs.readFileSync(tmp),{buffer:bytes,compression}=compressNativePNG(originalBytes),pngSHA256=sha(bytes),file=entry.section+'-'+entry.id+'.'+pngSHA256.slice(0,16)+'.png';assert.deepEqual(pngSize(bytes),entry.native,entry.id+' copied PNG dimensions');
    const target=path.join(OUTPUT,file);if(fs.existsSync(target))assert.equal(sha(fs.readFileSync(target)),pngSHA256,'Content-hashed filename collision');else{fs.writeFileSync(target,bytes);newlyWritten.push(target);}
    const savedHash=await page.evaluate(async({url,native})=>{
     const image=new Image();image.src=url;await image.decode();if(image.naturalWidth!==native[0]||image.naturalHeight!==native[1])throw Error('Published native PNG dimensions differ');const canvas=document.createElement('canvas');canvas.width=native[0];canvas.height=native[1];try{const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(image,0,0);const pixels=ctx.getImageData(0,0,...native).data;return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',pixels)),value=>value.toString(16).padStart(2,'0')).join('');}finally{canvas.width=canvas.height=1;}
    },{url:BASE+'/game25D/earth-roads/prepared/'+file,native:entry.native});
    assert.equal(savedHash,rawHash,entry.id+' full decoded RGBA equality');
    assets[entry.section][entry.id]={file,native:entry.native,bytes:bytes.length,pngSHA256,rawBlobSHA256:sha(originalBytes),rgbaSHA256:rawHash,compression,descriptor:entry.descriptor,metadata:entry.metadata};
    report.assets.push({section:entry.section,id:entry.id,file,native:entry.native,bytes:bytes.length,pngSHA256,rawBlobSHA256:sha(originalBytes),rgbaSHA256:rawHash,compression,pixelCount:entry.native[0]*entry.native[1],RGBAEqual:true});save();console.log('PREPARED',entry.section,entry.id,bytes.length);
   }
  }finally{fs.rmSync(temporary,{recursive:true,force:true});}
  const after=inputSnapshot();report.sourceStable=JSON.stringify(after)===JSON.stringify(report.inputs);assert(report.sourceStable,'Source changed while baking native artwork; no manifest was published');
  assert.deepEqual(report.errors,[]);assert.deepEqual(report.http,[]);assert.deepEqual(report.requestFailures.filter(item=>item.type!=='other'&&item.failure!=='net::ERR_ABORTED'),[]);
  const manifest={schema:1,version:VERSION,descriptorPolicy:PREPARED_ART_DESCRIPTOR_POLICY,descriptorNumericTolerance:PREPARED_ART_DESCRIPTOR_TOLERANCE,builtUTC:new Date().toISOString(),builder:'scripts/build-game25d-prepared-art.mjs',sourceSnapshotSHA256:report.inputSHA256,inputs:report.inputs,assets};
  const serialized=json(manifest);assert(!serialized.includes('blob:')&&!serialized.includes('http://127.0.0.1')&&!serialized.includes('http://localhost'),'A generated manifest must not contain local/blob URLs');
  const temporaryManifest=path.join(OUTPUT,'manifest.next.js');fs.writeFileSync(temporaryManifest,'// Generated native PNGs; rebuild after changing artwork preparation inputs.\nexport const PREPARED_ART='+serialized.trim()+';\n');fs.renameSync(temporaryManifest,MANIFEST);manifestWritten=true;
  // A fresh document must load the same native images through the manifest,
  // without creating any preparation canvases or requesting artist originals.
  const compiledContext=await browser.newContext({viewport:{width:640,height:640},deviceScaleFactor:1,extraHTTPHeaders:{'Cache-Control':'no-cache'}});
  try{
   await compiledContext.addInitScript(()=>{window.__preparedCanvasCount=0;const create=Document.prototype.createElement;Document.prototype.createElement=function(name,...args){if(String(name).toLowerCase()==='canvas')window.__preparedCanvasCount++;return Reflect.apply(create,this,[name,...args]);};});
   const compiledPage=await compiledContext.newPage(),requests=[],errors=[],http=[];compiledPage.on('request',request=>requests.push({type:request.resourceType(),url:request.url()}));compiledPage.on('pageerror',error=>errors.push(String(error)));compiledPage.on('response',response=>{if(response.status()>=400&&!response.url().includes('favicon'))http.push({status:response.status(),url:response.url()});});
   await compiledPage.goto(BASE+'/googlee0c995331ec518ae.html');const compiled=await compiledPage.evaluate(collectBrowserArtwork,{version:'single-painted-world-1',requireRaw:false});
   assert.equal(compiled.length,entries.length,'Every native prepared asset must use the compiled path');assert(compiled.every(entry=>entry.precompiled&&!entry.url.startsWith('blob:')),'Compiled assets must be ordinary file URLs');
   const canvasCount=await compiledPage.evaluate(()=>window.__preparedCanvasCount);assert.equal(canvasCount,0,'The compiled native preparation must not create canvases');
   const originals=requests.filter(request=>request.type==='image'&&!request.url.includes('/earth-roads/prepared/'));assert.deepEqual(originals,[],'Compiled preparation requested an unprepared original');assert.deepEqual(errors,[]);assert.deepEqual(http,[]);
   report.compiledPreparation={assets:compiled.length,milliseconds:await compiledPage.evaluate(()=>window.__preparedNativeBuildMS),canvasCount,originalImageRequests:originals,errors,http,kind:'Same intrinsic PNG decode through file URLs; no game/WebGL startup or device performance claim'};
   await compiledPage.evaluate(()=>window.__preparedNativeNorthern?.dispose());
  }finally{await compiledContext.close();}
  report.sourceStable=JSON.stringify(inputSnapshot())===JSON.stringify(report.inputs);assert(report.sourceStable,'Source changed while verifying the compiled artwork');
  report.result='pass';report.manifest=path.relative(ROOT,MANIFEST);report.manifestSHA256=sha(fs.readFileSync(MANIFEST));report.totalPreparedBytes=report.assets.reduce((sum,item)=>sum+item.bytes,0);report.totalRawBlobBytes=report.assets.reduce((sum,item)=>sum+item.compression.rawBlobBytes,0);
 }
}catch(error){
 report.result='fail';report.error=error.stack;process.exitCode=1;
 if(manifestWritten){if(previousManifest)fs.writeFileSync(MANIFEST,previousManifest);else try{fs.unlinkSync(MANIFEST);}catch{}}
 // An incomplete build never replaces the last working manifest. New files
 // from this failed attempt are unreferenced, and can be removed safely.
 for(const file of newlyWritten)try{fs.unlinkSync(file);}catch{}
 console.error(error.stack);
}finally{
 if(page&&northernMounted)try{await page.evaluate(()=>window.__preparedNativeNorthern?.dispose());}catch{}
 await context?.close();await browser?.close();report.completedUTC=new Date().toISOString();save();console.log(JSON.stringify({result:report.result,assets:report.assets.length,nativePreparationMS:report.nativePreparationMS??null,totalPreparedBytes:report.totalPreparedBytes??null,sourceStable:report.sourceStable??null,report:path.join(REPORT,'report.json')}));
}
