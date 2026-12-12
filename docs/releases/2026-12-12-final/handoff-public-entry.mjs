import {chromium} from '/opt/codex/cua_node/lib/node_modules/playwright/index.mjs';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
const merge=process.argv[2];assert(/^[0-9a-f]{40}$/.test(merge||''));
const base='https://sutra-zen.github.io',out='/workspace/artifacts/sutra-reader-20261212/final-metadata';
const report={merge,normalTLS:true,ignoreHTTPSErrors:false,responseReplacement:false,scope:'One actual public phone-size cover-to-Reader-to-scripture entry after documentation-only deployment. Four-language and large-type matrices remain their fixed-source C evidence.',pageErrors:[],httpErrors:[],requestFailures:[]};
const profile=await fs.mkdtemp(path.join(os.tmpdir(),'sutrazen-final-entry-'));await fs.mkdir(path.join(profile,'Default'));await fs.copyFile('/workspace/artifacts/mindfulness-fruits-multilingual/tls-probe/single-root-profile/Default/ServerCertificate',path.join(profile,'Default','ServerCertificate'));
let context;
try{
 context=await chromium.launchPersistentContext(profile,{executablePath:'/usr/bin/chromium',headless:true,ignoreHTTPSErrors:false,viewport:{width:393,height:852},args:['--no-sandbox','--disable-dev-shm-usage','--disk-cache-size=1']});const p=context.pages()[0];
 p.on('pageerror',e=>report.pageErrors.push(e.message));p.on('response',r=>{if(r.status()>=400)report.httpErrors.push({url:r.url(),status:r.status()});});p.on('requestfailed',r=>report.requestFailures.push({url:r.url(),error:r.failure()?.errorText}));
 const gameStores=()=>Object.fromEntries(Object.keys(localStorage).filter(k=>k.startsWith('sutrazen.')&&k!=='sutrazen.reader.v1').sort().map(k=>[k,localStorage.getItem(k)]));
 await p.goto(base+'/game_antigravity/?screen=title&release='+merge,{waitUntil:'networkidle'});await p.locator('#ag-title-reader').waitFor({state:'visible'});const before=await p.evaluate(gameStores);
 await p.locator('#ag-title-reader').click();await p.waitForURL('**/sutra-reader/**');await p.waitForFunction(()=>document.querySelectorAll('.topic-card').length===14);assert.equal(await p.locator('.topic-card').count(),14);await p.waitForFunction(()=>{const n=document.querySelector('.topic-image');return n?.complete&&n.naturalWidth>0;});
 await p.locator('.topic-card').first().click();await p.locator('.entry-button').first().click();await p.locator('.scripture').waitFor({state:'visible'});assert(await p.locator('.scripture-unit').count()>0);assert((await p.locator('.scripture').innerText()).length>100);
 report.actualReaderEntry=true;report.topicCards=14;report.actualTopicAndScriptureClicks=true;report.route=p.url();report.bodyReadable=await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1);assert(report.bodyReadable);assert.deepEqual(await p.evaluate(gameStores),before);report.gameStoresUnchanged=true;
 await p.waitForLoadState('networkidle');assert.deepEqual(report.pageErrors,[]);assert.deepEqual(report.httpErrors,[]);report.result='pass';
}catch(e){report.result='fail';report.error=e.stack;process.exitCode=1;}
finally{await context?.close();const known=base+'/play/audio/assets/explore-80bpm.mp3?v=seamless-80bpm-2';report.knownExploreCancellations=report.requestFailures.filter(r=>r.url===known&&r.error==='net::ERR_ABORTED');report.unexpectedRequestFailures=report.requestFailures.filter(r=>!(r.url===known&&r.error==='net::ERR_ABORTED'));if(report.result==='pass'&&report.unexpectedRequestFailures.length){report.result='fail';process.exitCode=1;}await fs.rm(profile,{recursive:true,force:true});await fs.writeFile(out+'/public-entry.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify({result:report.result,scope:report.scope}));}
