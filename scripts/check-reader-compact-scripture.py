#!/usr/bin/env python3
"""Compare compact picture-page scripture to the original shared presentation.

All references use the current, unchanged author data/renderers. Only the two
shared layout resources are routed to the earlier revision, so raw scripture,
dialog text, font metrics and picture dimensions have an independent baseline.
"""
from pathlib import Path
import json,hashlib,functools,http.server,threading,subprocess,importlib.util,traceback,argparse,re
from playwright.sync_api import sync_playwright
R=Path(__file__).resolve().parents[1];O=Path('/tmp/compact-scripture-qa');B='2565a51c490ee75155f5154ce77698774103c4fe'
sp=importlib.util.spec_from_file_location('q',R/'scripts/check-game-immersion.py');q=importlib.util.module_from_spec(sp);sp.loader.exec_module(q)
SAMPLES={'four-truths': (21, None),
 'five-aggregates': (20, None),
 'six-senses': (102, None),
 'twelve-links': (53, None),
 'eightfold-path': (21, None),
 'four-purities-six-recollections': (0, None),
 'mindfulness': (73, None),
 'right-effort': (63, None),
 'anapana': (106, None),
 'iddhipada': (40, None),
 'four-jhanas': (123, None),
 'five-roots-powers': (65, None),
 'seven-factors': (10, 0),
 'four-fruits-ten-fetters': (6, None)}
TEXT={'four-truths': (28, None),
 'five-aggregates': (53, None),
 'six-senses': (114, None),
 'twelve-links': (76, None),
 'eightfold-path': (109, None),
 'four-purities-six-recollections': (94, None),
 'mindfulness': (110, None),
 'right-effort': (80, None),
 'anapana': (118, None),
 'iddhipada': (81, None),
 'four-jhanas': (130, None),
 'five-roots-powers': (74, None),
 'seven-factors': (11, 6),
 'four-fruits-ten-fetters': (74, None)}
HEARTS={'four-truths': [23, 27], 'five-aggregates': [51, 52], 'six-senses': [110, 113], 'twelve-links': [74, 75]}
SIZES=[(1164,634),(844,390),(390,844)]
BASE={p:subprocess.check_output(['git','show',B+':'+p],cwd=R) for p in ['reader-layout.js','reader-controls.css']}
PROFILE=r'''()=>{const q=s=>document.querySelector(s),visible=n=>!!(n&&!n.hidden&&n.checkVisibility()),r=n=>n.getBoundingClientRect().toJSON(),v=q('#verse'),host=q('.verse-body'),body=v.querySelector('.chinese-paraphrase,.scripture-card blockquote')||v;const walk=document.createTreeWalker(v,NodeFilter.SHOW_TEXT),chunks=[];let n;while(n=walk.nextNode())if(!n.parentElement.closest('.reader-scripture-gap'))chunks.push(n.data);const css=getComputedStyle(body),nodes=[...v.querySelectorAll('p,h2,h3,h4,blockquote,article,section,ul,ol,li')];return{position:q('#position-text').textContent,classes:q('.page').className,raw:v.textContent,visibleText:chunks.join(''),caption:q('#caption').textContent,summary:q('#summary')?.textContent||'',summaryText:q('#summary-text')?.textContent||'',gaps:[...v.querySelectorAll('.reader-scripture-gap')].map(n=>({text:n.textContent,hidden:getComputedStyle(n).display==='none',nested:!!n.parentElement.closest('.reader-scripture-gap')})),blockSpacing:nodes.map(n=>{const s=getComputedStyle(n);return{tag:n.tagName,margin:[s.marginBlockStart,s.marginBlockEnd],padding:[s.paddingBlockStart,s.paddingBlockEnd]}}),font:{size:css.fontSize,lineHeight:css.lineHeight,family:css.fontFamily,weight:css.fontWeight},body:r(body),host:{rect:r(host),scrollHeight:host.scrollHeight,clientHeight:host.clientHeight,scrollTop:host.scrollTop},scripture:r(q('.scripture')),image:r(q('#art')),imageVisible:visible(q('#art'))&&!q('#art-frame').hidden,source:q('#source-link').getAttribute('href'),toggle:{visible:visible(q('#toggle-subtitles')),text:q('#toggle-subtitles').textContent},local:localStorage.getItem('sutrazen.play.collection.v1'),poem:[...document.querySelectorAll('.verse-overlay-lines p')].map(n=>n.textContent)}}'''
def settle(p):
 p.wait_for_function('typeof showPage==="function"&&document.querySelector("#toggle-subtitles")');p.evaluate('''async()=>{await document.fonts.ready;const a=document.querySelector('#art');if(a.src&&!document.querySelector('#art-frame').hidden)await a.decode();for(let i=0;i<6;i++)await new Promise(requestAnimationFrame)}''')
def show(p,args):p.evaluate('(a)=>a[1]===null?showPage(a[0]):showPage(a[0],a[1])',list(args));settle(p)
def profile(p):return p.evaluate(PROFILE)
def completed(v):return json.loads(v['local'])['completed'] if v['local'] else None

def modal(p):
 if not p.locator('#open-verse').is_visible():return None
 p.locator('#open-verse').click();p.locator('#verse-dialog[open]').wait_for();x=p.locator('#dialog-verse').text_content();p.locator('#verse-dialog form button').click();settle(p);return x
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
 def copyfile(self,a,b):
  try:super().copyfile(a,b)
  except (BrokenPipeError,ConnectionResetError):pass

def context(b,base,book,baseline=False,mode='public',size=(1164,634)):
 c=q.context_for(b,base,q.fixture(q.ORDER,{book:0},book) if mode=='review' else None,viewport={'width':size[0],'height':size[1]},has_touch=True)
 if baseline:
  def route(rt):
   key=rt.request.url.split('?',1)[0].rsplit('/',1)[-1]
   if key in BASE:rt.fulfill(status=200,body=BASE[key],content_type='application/javascript' if key.endswith('.js') else 'text/css')
   else:rt.continue_()
  c.route('**/reader-layout.js*',route);c.route('**/reader-controls.css*',route)
 return c

def hashes():return {p:hashlib.sha256((R/p).read_bytes()).hexdigest() for p in ['reader-layout.js','reader-controls.css']}
def norm(x):return re.sub(r'\s+','',x)
def check(p,before,expected_modal,size):
 a=profile(p);assert a['raw']==before['raw'] and a['caption']==before['caption'] and a['source']==before['source'],'content changed';assert norm(a['visibleText'])==norm(a['raw']),'visible words lost';assert a['font']==before['font'],'font changed';assert a['poem']==before['poem'],'poem changed';assert all(x['hidden'] and not x['nested'] and not norm(x['text']) for x in a['gaps']),'bad gap';assert all(float(z)==0 for x in a['blockSpacing'] for z in [y.removesuffix('px') for y in x['margin']+x['padding']]),('spacing',a['blockSpacing']);assert all(abs(a['image'][k]-before['image'][k])<1 for k in ['width','height']),'image resized'
 # Visible text must retain all authored single breaks while eliminating only repeated empty lines.
 assert not re.search(r'\n[ \t\r\u00a0]*\n',a['visibleText']),('remaining blank line',a['visibleText'])
 p.evaluate('async()=>{for(let i=0;i<25;i++)await new Promise(requestAnimationFrame)}');stable=profile(p);assert stable['raw']==a['raw'] and stable['gaps']==a['gaps'],'repeated/nested wrapping'
 if size[0]>size[1]:
  line=float(a['font']['lineHeight'].removesuffix('px'));assert a['host']['clientHeight']<=line*3+1.5,('three line cap',a['host'],line)
 p.locator('.verse-body').evaluate('(n)=>n.scrollTop=n.scrollHeight');p.evaluate('async()=>{await new Promise(requestAnimationFrame)}');end=profile(p);assert end['host']['scrollTop']+end['host']['clientHeight']>=end['host']['scrollHeight']-1.5,'cannot scroll to end'
 got=modal(p);assert got==expected_modal,'dialog formatting changed'
 c=completed(a);p.locator('#toggle-subtitles').click();settle(p);assert not p.locator('.scripture').is_visible();p.locator('#toggle-subtitles').click();settle(p);restored=profile(p);assert restored['raw']==a['raw'] and completed(restored)==c and restored['gaps']==a['gaps'],'toggle changed content/state'
 return {'rawSha256':hashlib.sha256(a['raw'].encode()).hexdigest(),'rawChars':len(a['raw']),'gaps':len(a['gaps']),'font':a['font'],'beforeBodyHeight':before['body']['height'],'afterBodyHeight':a['body']['height'],'beforeHost':before['host'],'afterHost':a['host'],'dialogPreserved':True,'scrollEndReachable':True,'contentPreserved':True,'stableGapCount':True,'completedUnchanged':True}

def main():
 global O
 pa=argparse.ArgumentParser();pa.add_argument('--smoke',action='store_true');pa.add_argument('--books',nargs='*',choices=list(SAMPLES));pa.add_argument('--out',type=Path,default=O);ar=pa.parse_args();O=ar.out;O.mkdir(parents=True,exist_ok=True);books=ar.books or (['four-jhanas','iddhipada'] if ar.smoke else list(SAMPLES));sizes=SIZES[:1] if ar.smoke else SIZES;r={'result':'running','sourceHashesBefore':hashes(),'states':[],'textStates':[],'errors':[],'httpErrors':[]};path=O/('smoke-validation.json' if ar.smoke else 'chromium-validation.json');srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(R)));threading.Thread(target=srv.serve_forever,daemon=True).start();base=f'http://127.0.0.1:{srv.server_port}/'
 def save():path.write_text(json.dumps(r,ensure_ascii=False,indent=2)+'\n')
 try:
  with sync_playwright() as pw:
   b=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
   for book in books:
    for size in sizes:
     bc=context(b,base,book,True,size=size);bp=bc.new_page();bp.goto(base+book+'/book/');settle(bp);show(bp,SAMPLES[book]);old=profile(bp);old_modal=modal(bp)
     for mode in (['public'] if ar.smoke or size!=(1164,634) else ['public','review']):
      c=context(b,base,book,mode=mode,size=size);p=c.new_page();p.on('pageerror',lambda e:r['errors'].append(str(e)));p.on('response',lambda f:r['httpErrors'].append(f.url) if f.url.startswith(base) and f.status>=400 else None);suffix='?collection=1&collectionReturn=game&collectionReview=1&collectionPage=0' if mode=='review' else '';p.goto(base+book+'/book/'+suffix);settle(p)
      if mode=='review':p.wait_for_function('(id)=>window.SutraZenCollectionBridge?.bookId===id',arg=book)
      show(p,SAMPLES[book]);rec=check(p,old,old_modal,size);r['states'].append({'book':book,'mode':mode,'viewport':size,**rec})
      if book=='four-jhanas' and mode=='public':p.screenshot(path=str(O/f'four-jhanas124-{size[0]}x{size[1]}.png'))
      if size==(1164,634) and mode=='public':
       targets=[TEXT[book]]+[(i,None) for i in HEARTS.get(book,[])]+([(108,None)] if book=='eightfold-path' else [])
       for target in targets:
        show(bp,target);ob=profile(bp);show(p,target);an=profile(p);assert an['raw']==ob['raw'] and an['summary']==ob['summary'] and an['summaryText']==ob['summaryText'] and not an['gaps'],'text/heart changed';assert not an['toggle']['visible'];r['textStates'].append({'book':book,'target':target,'rawExact':True,'noCompactWrapper':True})
      c.close();save()
     bc.close()
    print('PASS',book,flush=True)
   b.close()
  r['sourceHashesAfter']=hashes();assert r['sourceHashesBefore']==r['sourceHashesAfter'],'source changed';assert not r['errors'] and not r['httpErrors'];r['result']='pass';save();print('FINAL pass',len(r['states']),'picture states',len(r['textStates']),'text states')
 except Exception as e:r.update(result='fail',failure=repr(e),traceback=traceback.format_exc());save();raise
 finally:srv.shutdown()
if __name__=='__main__':main()
