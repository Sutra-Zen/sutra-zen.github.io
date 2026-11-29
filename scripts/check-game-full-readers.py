#!/usr/bin/env python3
"""Disposable local-browser integration checks for the complete game journey."""
from pathlib import Path
import functools,http.server,threading,json,hashlib,time,re
from urllib.parse import urlparse,parse_qs
from playwright.sync_api import sync_playwright
R=Path(__file__).resolve().parents[1];O=Path('/tmp/all-fourteen-game-books');O.mkdir(exist_ok=True)
ORDER=['four-truths','five-aggregates','six-senses','twelve-links','eightfold-path','four-purities-six-recollections','mindfulness','right-effort','anapana','iddhipada','four-jhanas','five-roots-powers','seven-factors','four-fruits-ten-fetters']
s=(R/'play/collection/catalog.js').read_text();CAT=json.JSONDecoder().raw_decode(s[s.index('export const CATALOG = ')+len('export const CATALOG = '):])[0];C={b['id']:b for b in CAT};KEY='sutrazen.play.collection.v1';STORY='sutrazen.play.story.v1';OLD='sutrazen.play.v1'
EVENTS=json.loads((R/'play/story/dialogue.json').read_text());SEEN=[e['事件 ID'] for e in EVENTS]
QUERY=re.search(r"import\('./store\.js\?v=([^']+)'\)",(R/'play/collection/reader-bridge.js').read_text())[1]
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
 def copyfile(self,a,b):
  try:super().copyfile(a,b)
  except (BrokenPipeError,ConnectionResetError):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(R)));threading.Thread(target=server.serve_forever,daemon=True).start();BASE=f'http://127.0.0.1:{server.server_port}/'
r={'result':'running','scope':'Real14 reader bridges, explicit completion and review isolated from story/map UI by same-origin blank return transport. Disposable browser saves only.','bookCases':[],'reviewCases':[],'nativeStepTotal':sum(b['totalSteps'] for b in CAT),'errors':[],'httpErrors':[],'gate':None,'legacyMigration':None}
def save(): (O/'validation.json').write_text(json.dumps(r,ensure_ascii=False,indent=2)+'\n')
def state(page):return page.evaluate('(k)=>JSON.parse(localStorage.getItem(k))',KEY)
def seed(p,completed=[],positions={},seen=SEEN):
 p.goto(BASE+'__reader_fixture.html');p.evaluate('([k,s,sk,seen,old])=>{localStorage.setItem(k,JSON.stringify(s));localStorage.setItem(sk,JSON.stringify({version:1,seenSceneIds:seen}));localStorage.setItem(old,"preserve-old-game");localStorage.setItem("unrelated-audit","preserve");}',[KEY,{'version':1,'positionsRevision':2,'completed':completed,'positions':positions,'activeBook':next((id for id in ORDER if id not in completed),ORDER[-1])},STORY,seen,OLD])
def ready(p,id,i=None):
 p.wait_for_function('(id)=>window.SutraZenCollectionBridge?.bookId===id',arg=id)
 if i is not None:p.wait_for_function('(i)=>Number(document.body.dataset.collectionIndex)===i',arg=i)
 assert int(p.locator('body').get_attribute('data-collection-total'))==C[id]['totalSteps']
def showlast(p,id):
 last=C[id]['totalSteps']-1
 p.evaluate('([id,last])=>{if(id==="seven-factors"){const a=readingSteps[last];showPage(a.page,a.cue)}else showPage(last)}',[id,last]);ready(p,id,last)
def observe(p):
 p.on('pageerror',lambda e:r['errors'].append(str(e)))
 p.on('response',lambda v:r['httpErrors'].append({'url':v.url,'status':v.status}) if v.url.startswith(BASE) and v.status>=400 and not v.url.endswith('favicon.ico') else None)
def blank(rt):rt.fulfill(status=200,content_type='text/html',body='<!doctype html><title>Reader audit return transport</title>')
try:
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
  c=b.new_context(viewport={'width':1164,'height':634},reduced_motion='reduce');c.route('**/game/**',blank);c.route('**/__reader_fixture.html',blank);p=c.new_page();observe(p)
  # Public readers remain opt-in and have no story/completion side effects.
  for id in ORDER:
   p.goto(BASE+id+'/book/');p.wait_for_function('typeof showPage==="function"');p.locator('#next').click();assert not p.locator('.collection-reader-return').count();assert p.evaluate('(k)=>localStorage.getItem(k)',KEY) is None
  r['publicReaders']={'count':14,'noCollectionWrites':True}
  seed(p,seen=[]);before=p.evaluate('(k)=>localStorage.getItem(k)',KEY);p.goto(BASE+'four-truths/book/?collection=1');p.wait_for_url('**/game/**');assert p.evaluate('(k)=>localStorage.getItem(k)',KEY)==before;r['gate']={'unreadEntryDirectURL':'redirects map before reading position/completion write'}
  seed(p)
  for n,id in enumerate(ORDER):
   q='?collection=1&collectionPageVersion=2';p.goto(BASE+id+'/book/'+q);ready(p,id,0);assert state(p)['completed']==ORDER[:n];total=C[id]['totalSteps'];assert not p.locator('.game-dock').count()
   # A partial book cannot be completed. The full traversal uses original Next.
   denied=p.evaluate('async ([id,q])=>{const {store}=await import("/play/collection/store.js?v="+q);return store.complete(id)}',[id,QUERY]);assert denied is False
   for i in range(1,total):
    p.locator('#next').click();ready(p,id,i)
   assert state(p)['completed']==ORDER[:n];assert p.locator('#next').inner_text()=='完成這本';assert p.locator('#next').evaluate('n=>getComputedStyle(n).touchAction')=='manipulation'
   p.reload(wait_until='domcontentloaded');ready(p,id,total-1);assert state(p)['completed']==ORDER[:n]
   p.locator('#next').click();p.wait_for_url('**/game/**');assert parse_qs(urlparse(p.url).query).get('completed')==[id];assert state(p)['completed']==ORDER[:n+1]
   assert p.evaluate('(k)=>localStorage.getItem(k)',OLD)=='preserve-old-game';assert p.evaluate('localStorage.getItem("unrelated-audit")')=='preserve'
   r['bookCases'].append({'book':id,'total':total,'nativeNextClicks':total-1,'partialCompletionRejected':True,'endArrivalAndReloadNotComplete':True,'explicitFinishOnce':True});save();print('MAINLINE',id,total,'pass',flush=True)
  all_done=state(p)['completed'];active=state(p)['activeBook']
  for id in ORDER:
   p.goto(BASE+id+'/book/?collection=1&collectionReview=1&collectionPageVersion=2');ready(p,id,0);assert p.locator('body').get_attribute('data-collection-mode')=='review';assert p.locator('.collection-reader-return').get_attribute('href').endswith('/game/#shelf')
   p.locator('#next').click();ready(p,id,1);p.reload(wait_until='domcontentloaded');ready(p,id,1)
   showlast(p,id);p.locator('#next').click();p.wait_for_url(lambda u:urlparse(str(u)).path=='/game/' and urlparse(str(u)).fragment=='shelf');assert state(p)['completed']==all_done and state(p)['activeBook']==active;assert 'completed' not in parse_qs(urlparse(p.url).query)
   r['reviewCases'].append({'book':id,'resumeAfterReload':True,'finishReturnsShelfNoReward':True,'completedAndMainlineActiveUnchanged':True});save();print('REVIEW',id,'pass',flush=True)
  # Old stored revision migrates only Eightfold's deleted duplicate summary.
  p.goto(BASE+'__reader_fixture.html')
  raw={'version':1,'completed':['four-truths','four-jhanas'],'positions':{'four-truths':28,'eightfold-path':109,'four-jhanas':73,'seven-factors':22},'activeBook':'five-aggregates'}
  migrated=p.evaluate('async ([x,q])=>{const m=await import("/play/collection/migrations.js?v="+q);const p=await import("/play/route/eligibility.js?v="+q);const v=m.validateCollectionState(x);return{state:v,current:p.currentGameBookId(v.completed),future:p.canReadGameBook("seven-factors",v.completed),review:p.canReviewGameBook("four-jhanas",v.completed)}}',[raw,QUERY]);assert migrated['state']['positions']['eightfold-path']==108;assert migrated['state']['positions']['four-jhanas']==73;assert migrated['state']['positions']['seven-factors']==22;assert migrated['state']['completed']==raw['completed'];assert migrated['current']=='five-aggregates' and not migrated['future'] and migrated['review'];r['legacyMigration']={'completedIdsPreserved':True,'onlyLegacyEightfold109To108':True,'futureBookmarkPreservedButLocked':True,'historicalOutOfOrderCompletionReviewable':True}
  c.close();b.close()
 assert not r['errors'] and not r['httpErrors'],r
 r['result']='pass';save();print('FINAL PASS',len(r['bookCases']),len(r['reviewCases']),r['nativeStepTotal'])
except Exception as e:
 r.update(result='fail',failure=repr(e));save();raise
finally:server.shutdown()
