#!/usr/bin/env python3
"""Disposable local-browser integration checks for the complete game journey."""
from pathlib import Path
import functools,http.server,threading,json,subprocess,re,time,hashlib
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
R=Path(__file__).resolve().parents[1];O=Path('/tmp/game-chapter-dialogue');O.mkdir(exist_ok=True)
D=json.loads(subprocess.check_output(['node','--input-type=module','-e','import {DIALOGUE_EVENTS,BOOK_FLOWS} from "./play/story/handoff.js";console.log(JSON.stringify({events:DIALOGUE_EVENTS,flows:BOOK_FLOWS}));'],cwd=R,text=True));EVENT={e['id']:e for e in D['events']};FLOWS=D['flows'];ORDER=list(FLOWS)
s=(R/'play/collection/catalog.js').read_text();CAT=json.JSONDecoder().raw_decode(s[s.index('export const CATALOG = ')+len('export const CATALOG = '):])[0];COUNT={x['id']:x['totalSteps'] for x in CAT}
QUERY=re.search(r"import \{store\} from '../collection/store\.js\?v=([^']+)'",(R/'play/worldmap-v4/worldmap.js').read_text())[1]
KEY='sutrazen.play.collection.v1';STORY='sutrazen.play.story.v1';PENDING='sutrazen.play.story-pending.v1'
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
 def copyfile(self,a,b):
  try:super().copyfile(a,b)
  except (BrokenPipeError,ConnectionResetError):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(R)));threading.Thread(target=srv.serve_forever,daemon=True).start();BASE=f'http://127.0.0.1:{srv.server_port}/'
r={'result':'running','scope':'Actual game chapter entry/outro controls and reloads. Book reading simulated only by native last-page navigation plus authoritative store.complete, after independent1191-step reader traversal. Disposable saves.','events':[],'silentEvents':[],'readerCompletions':[],'prologueTrain':[],'errors':[],'httpErrors':[],'dimensions':[]}
def save():(O/'validation.json').write_text(json.dumps(r,ensure_ascii=False,indent=2)+'\n')
def observe(p):
 p.on('pageerror',lambda e:r['errors'].append(str(e)))
 p.on('response',lambda x:r['httpErrors'].append({'url':x.url,'status':x.status}) if x.url.startswith(BASE) and x.status>=400 and not x.url.endswith('favicon.ico') else None)
def snap(p):return p.evaluate('([k,s,p])=>({collection:JSON.parse(localStorage.getItem(k)||"null"),story:JSON.parse(localStorage.getItem(s)||"null"),pending:JSON.parse(localStorage.getItem(p)||"null")})',[KEY,STORY,PENDING])
def waitscene(p,id):p.wait_for_selector('.story-dialogue[data-scene="'+id+'"]:not([hidden])')
def normalize(x):return re.sub(r'\s+','',x)
def checkscene(p,e,phase,book,index,total,refresh=True):
 id=e['id'];waitscene(p,id);before=snap(p)
 assert normalize(p.locator('#story-line').text_content())==normalize(e['text']),(id,'copy changed')
 assert before['pending']['sceneId']==id and id not in before['story']['seenSceneIds'],(id,'marked seen before ack')
 if refresh:
  p.reload(wait_until='domcontentloaded');waitscene(p,id);assert snap(p)==before,(id,'reload checkpoint/save changed')
 assert not p.locator('.journey-ending').count(),(id,'premature ending')
 terminal=index==total-1;secondary=p.locator('.story-dialogue__skip');primary=p.locator('.story-dialogue__next')
 assert secondary.is_visible()==(terminal and phase=='entry'),(id,'wrong map-return availability')
 expected_button='接著看' if phase=='outro' and terminal and book!=ORDER[-1] else e['button']
 assert primary.inner_text()==expected_button,(id,'button',primary.inner_text(),expected_button)
 assert p.locator('.game-dock').evaluate('n=>n.inert')
 assert p.locator('.wm-viewport').evaluate('n=>n.inert')
 if phase=='outro' or not terminal:
  p.keyboard.press('Escape');waitscene(p,id);assert snap(p)==before
  p.evaluate('document.querySelector("[data-game-nav=city]").click()');waitscene(p,id);assert '/game/' in p.url
 if e['actorId']=='rabbit':
  img=p.locator('.story-dialogue__portrait > img');assert img.get_attribute('src').endswith('/faith-grandmother-rabbit-portrait-concept.png');p.wait_for_function('document.querySelector(".story-dialogue__portrait > img").naturalWidth>0');r['rabbitPortrait']='grandmother PNG loaded'
 if e['actorId']=='mara':assert p.locator('.story-dialogue__portrait > img').get_attribute('src').endswith('/mara-masked-portrait.png')
 # Confirm long dialogue is scrollable/readable within current viewport.
 dims=p.locator('.story-dialogue').evaluate('n=>{const a=n.getBoundingClientRect();return {x:a.x,y:a.y,width:a.width,height:a.height,client:n.clientHeight,scroll:n.scrollHeight,viewport:[innerWidth,innerHeight]}}')
 assert dims['x']>=-1 and dims['y']>=-1 and dims['x']+dims['width']<=dims['viewport'][0]+1 and dims['y']+dims['height']<=dims['viewport'][1]+1,(id,dims)
 r['events'].append({'id':id,'phase':phase,'book':book,'textExact':True,'sourceButton':e['button'],'button':expected_button,'refreshPendingExact':refresh,'mapReturnOnlyAtEntryTerminal':True,'underlayInert':True});save()
def silent_seen(p,id):
 assert id in snap(p)['story']['seenSceneIds'],(id,'silent not acknowledged')
 assert not p.locator('.story-dialogue[data-scene="'+id+'"]:not([hidden])').count();r['silentEvents'].append({'id':id,'noExtraDialogueOrClick':True});save()
try:
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
  # Opening and train have full author text present in their actual crawl DOM.
  c=b.new_context(viewport={'width':1164,'height':634},reduced_motion='reduce');p=c.new_page();observe(p);p.goto(BASE+'game/');p.wait_for_selector('[data-prologue]')
  paras=p.locator('[data-prologue-paragraph]').all_inner_texts();expected=[e for e in D['events'] if e['phase']=='prologue'];assert len(paras)==3
  assert [normalize(t) for t in paras]==[normalize(e['text']) for e in expected];r['prologueTrain'] += [{'id':e['id'],'authorTextInActualCrawl':True} for e in expected]
  p.locator('[data-prologue-skip]').click();p.wait_for_selector('[data-prologue]',state='detached');p.wait_for_timeout(400);p.locator('[data-title-start]').click();p.wait_for_selector('[data-train-opening]')
  t=[e for e in D['events'] if e['phase']=='train'];assert [normalize(x) for x in p.locator('[data-train-copy] p').all_text_contents()]==[normalize(e['text']) for e in t];r['prologueTrain'] += [{'id':e['id'],'authorTextInActualCrawl':True} for e in t]
  assert p.locator('.train-opening__art').get_attribute('src').endswith('/intro-train.jpeg');p.locator('[data-train-skip]').click();waitscene(p,FLOWS[ORDER[0]]['entry'][0]);assert not snap(p)['collection'] or not snap(p)['collection']['completed'];c.close();save()
  c=b.new_context(viewport={'width':1164,'height':634},reduced_motion='reduce');c.route('**/__dialogue_fixture.html',lambda x:x.fulfill(status=200,content_type='text/html',body='<title>Disposable game dialogue fixture</title>'));p=c.new_page();observe(p);p.goto(BASE+'__dialogue_fixture.html')
  p.evaluate('([k,s,seen])=>{localStorage.setItem(k,JSON.stringify({version:1,positionsRevision:2,positions:{},completed:[],activeBook:"four-truths"}));localStorage.setItem(s,JSON.stringify({version:1,seenSceneIds:seen}));localStorage.setItem("unrelated-dialogue-test","preserve");}',[KEY,STORY,[e['id'] for e in D['events'] if e['phase'] in ['prologue','train']]])
  p.goto(BASE+'game/#map')
  for n,book in enumerate(ORDER):
   flow=FLOWS[book]
   for i,id in enumerate(flow['entry']):
    e=EVENT[id]
    if e['silent']:
     p.wait_for_function('(id)=>JSON.parse(localStorage.getItem("sutrazen.play.story.v1")).seenSceneIds.includes(id)',arg=id);silent_seen(p,id);continue
    checkscene(p,e,'entry',book,i,len(flow['entry']))
    if book=='four-purities-six-recollections' and i==len(flow['entry'])-1:
     # One terminal return-to-map path must preserve the acknowledged entry.
     p.locator('.story-dialogue__skip').click();assert not p.locator('.story-dialogue:not([hidden])').count();assert not p.locator('.game-dock').evaluate('n=>n.inert');p.locator('[data-wm-next]').click();r['terminalEntryMapReturnThenRead']=True
    else:p.locator('.story-dialogue__next').click()
   p.wait_for_function('(book)=>window.SutraZenCollectionBridge?.bookId===book',arg=book);assert snap(p)['collection']['completed']==ORDER[:n]
   # No manuscript/caption is rewritten; use the original final navigation target.
   p.evaluate('([book,last])=>{if(book==="seven-factors"){const s=readingSteps[last];showPage(s.page,s.cue)}else showPage(last)}',[book,COUNT[book]-1]);p.wait_for_function('(i)=>SutraZenCollectionBridge.index===i',arg=COUNT[book]-1)
   assert snap(p)['collection']['positions'][book]==COUNT[book]-1 and snap(p)['collection']['completed']==ORDER[:n]
   completed=p.evaluate('async ([book,q])=>{const {store}=await import("/play/collection/store.js?v="+q);return store.complete(book)}',[book,QUERY]);assert completed is True;assert snap(p)['collection']['completed']==ORDER[:n+1]
   r['readerCompletions'].append({'book':book,'nativeFinalIndex':COUNT[book]-1,'authoritativeCompleteTrue':True,'completedOnlyOnce':True});save();p.goto(BASE+'game/?completed='+book+'#map')
   for i,id in enumerate(flow['outro']):
    e=EVENT[id]
    if e['silent']:silent_seen(p,id);continue
    checkscene(p,e,'outro',book,i,len(flow['outro']))
    if id=='four-fruits-ten-fetters.ending-mara.01':
     assert p.locator('#story-line').text_content()=='快一點呀。新鞋還沒買，海也還沒去看。你不怕錯過嗎？';assert p.locator('.story-dialogue__actions button:visible').all_inner_texts()==['觀看結局'];p.screenshot(path=str(O/'final-masked-before-button.png'));r['endingTrigger']={'maskedOnMap':True,'onlyButton':'觀看結局','questionExact':True,'noEndingBeforeClick':True}
    p.locator('.story-dialogue__next').click()
   if book!=ORDER[-1]:
    notice=p.locator('[data-completion-notice]');notice.wait_for(state='visible')
    assert not notice.locator('.story-dialogue__portrait').is_visible()
    assert notice.locator('button:visible').all_inner_texts()==['回到地圖']
    raw=p.evaluate('(k)=>localStorage.getItem(k)',KEY);p.reload();notice.wait_for(state='visible')
    p.locator('[data-completion-notice-map]').click();assert not p.locator('.story-dialogue:not([hidden])').count()
    p.reload();p.wait_for_function('!!window.SutraZenWorldmap?.getState().camera');assert not p.locator('.story-dialogue:not([hidden])').count();assert p.evaluate('(k)=>localStorage.getItem(k)',KEY)==raw
    r.setdefault('completionNotices',[]).append({'book':book,'separateFromSpeech':True,'onlyReturnToMap':True,'refreshRestored':True,'freeMapBeforeNextEntry':True})
    p.locator('[data-wm-next]').click()
   print('CHAPTER',book,'pass',flush=True)
  p.wait_for_selector('.journey-ending[data-scene="four-fruits-ten-fetters.ending-mara.02"]');p.wait_for_function('document.querySelector(".journey-ending").dataset.artState==="loaded"');assert p.locator('.journey-ending__art').get_attribute('src').endswith('/ending-mask.png');assert snap(p)['pending']['sceneId']=='four-fruits-ten-fetters.ending-mara.02';r['endingTrigger']['maskRevealOnlyAfterClick']=True;p.screenshot(path=str(O/'final-mask-reveal-after-button.png'))
  p.reload(wait_until='domcontentloaded');p.wait_for_selector('.journey-ending[data-scene="four-fruits-ten-fetters.ending-mara.02"]');r['endingTrigger']['reloadResumesReveal']=True
  # Record structural reachability across the complete source event inventory.
  covered=set(x['id'] for x in r['events']+r['silentEvents']+r['prologueTrain']);endingIds=[e['id'] for e in D['events'] if e['phase']=='ending'];assert len(covered)==74 and len(endingIds)==4 and len(covered|set(endingIds))==78
  r['coverage']={'actualChapterVisibleEvents':len(r['events']),'actualSilentFlowNodes':len(r['silentEvents']),'actualOpeningCrawlEvents':len(r['prologueTrain']),'reachedFirstEndingEvent':endingIds[0],'remainingEndingEventsDelegatedToEndingModuleQA':endingIds[1:],'allAuthoredIdsClassified':78}
  c.close();b.close()
 assert not r['errors'] and not r['httpErrors'],(r['errors'],r['httpErrors'])
 r['result']='pass';save();print('FINAL PASS',len(r['events']),len(r['silentEvents']))
except Exception as e:
 r.update(result='fail',failure=repr(e));save();raise
finally:srv.shutdown()
