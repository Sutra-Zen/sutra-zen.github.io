#!/usr/bin/env python3
"""Exercise the shared picture-caption switch without changing reading content.

Uses isolated, eligible historical-completion fixtures for game reviews. This is
representative UI coverage, not a claim to read every native step or test iOS.
"""
from pathlib import Path
import argparse, functools, hashlib, http.server, importlib.util, json, threading, traceback
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location('reader_fixture', ROOT / 'scripts/check-game-immersion.py')
q = importlib.util.module_from_spec(spec); spec.loader.exec_module(q)
SAMPLES = {
 'four-truths':(3,None), 'five-aggregates':(3,None), 'six-senses':(34,None),
 'twelve-links':(64,None), 'eightfold-path':(24,None), 'four-purities-six-recollections':(12,None),
 'mindfulness':(45,None), 'right-effort':(13,None), 'anapana':(17,None),
 'iddhipada':(0,None), 'four-jhanas':(20,None), 'five-roots-powers':(27,None),
 'seven-factors':(10,3), 'four-fruits-ten-fetters':(24,None),
}
SPECIAL = {'four-truths':[23], 'five-aggregates':[0,51], 'six-senses':[0,110],
           'twelve-links':[74], 'eightfold-path':[108]}
SIZES = [(1164,634),(844,390),(390,844)]
PROFILE = r'''()=>{
 const $=s=>document.querySelector(s), visible=n=>n&&!n.hidden&&n.checkVisibility()&&getComputedStyle(n).visibility==='visible', rect=n=>n.getBoundingClientRect().toJSON();
 const a=$('#art'),button=$('#toggle-subtitles'),page=$('.page');
 const controls=[...document.querySelectorAll('.top>a,.position,#previous,#next,.reading-links>a,#open-verse')].filter(visible).map(n=>({id:n.id||n.textContent.trim(),rect:rect(n)}));
 const bands=['#caption','#reader-summary-caption','.scripture'].map(s=>$(s)).filter(Boolean).map(n=>({id:n.id||n.className,visible:Boolean(visible(n)),rect:rect(n),text:n.textContent}));
 const labels=[...document.querySelectorAll('#art-label,#art-labels>span,#overlay-labels>span,#art-overlays>.art-overlay')].filter(visible).map(n=>{
  const r=document.createRange();r.selectNodeContents(n);const css=getComputedStyle(n),painted=css.backgroundImage!=='none'||!['transparent','rgba(0, 0, 0, 0)'].includes(css.backgroundColor);
  return{text:n.textContent,rect:painted?rect(n):r.getBoundingClientRect().toJSON(),limited:n.dataset.readerLabelShift==='limited'};
 });
 return {viewport:[innerWidth,innerHeight],position:$('#position-text').textContent,classes:page.className,
  button:{visible:Boolean(visible(button)),text:button.textContent,expanded:button.getAttribute('aria-expanded'),rect:rect(button),touch:getComputedStyle(button).touchAction},
  image:{src:a.currentSrc||a.src,natural:[a.naturalWidth,a.naturalHeight],rect:rect(a),visible:Boolean(visible(a)&&!a.closest('[hidden]')),cursor:getComputedStyle(a).cursor,role:a.getAttribute('role'),tabIndex:a.tabIndex,hasPopup:a.getAttribute('aria-haspopup'),title:a.title},
  bands,controls,labels,content:{caption:$('#caption').textContent,verse:$('#verse').textContent,summary:$('#summary')?.textContent||'',summaryText:$('#summary-text')?.textContent||'',extra:$('#reader-summary-caption')?.textContent||''},
  sceneVisibleText:$('.scene').innerText,imageDialogOpen:Boolean($('#image-dialog')?.open),stateClass:page.classList.contains('reader-subtitles-hidden'),
  storage:{local:localStorage.getItem('sutrazen.play.collection.v1'),session:Object.fromEntries(Object.keys(sessionStorage).filter(k=>k.includes('page')).map(k=>[k,sessionStorage.getItem(k)]))}};
}'''

def settle(page):
 page.wait_for_function('typeof showPage==="function"&&document.querySelector("#toggle-subtitles")')
 page.evaluate('''async()=>{await document.fonts.ready;const a=document.querySelector('#art');if(!document.querySelector('#art-frame').hidden&&a.src)await a.decode();for(let i=0;i<6;i++)await new Promise(requestAnimationFrame)}''')

def show(page,args):
 page.evaluate('(a)=>a[1]===null?showPage(a[0]):showPage(a[0],a[1])',list(args));settle(page)

def overlap(a,b):
 return min(a['right'],b['right'])-max(a['left'],b['left'])>.75 and min(a['bottom'],b['bottom'])-max(a['top'],b['top'])>.75

def check_picture(value,hidden):
 button=value['button'];assert button['visible'] and button['text']==('打開字幕' if hidden else '關閉字幕'),value
 assert button['expanded']==str(not hidden).lower() and value['stateClass']==hidden,value
 assert button['rect']['width']>=43.5 and button['rect']['height']>=43.5 and button['touch']=='manipulation',button
 assert button['rect']['left']>=-.75 and button['rect']['right']<=value['viewport'][0]+.75 and button['rect']['top']>=-.75 and button['rect']['bottom']<=value['viewport'][1]+.75,button
 for control in value['controls']:
  assert not overlap(button['rect'],control['rect']),('toggle/control collision',control,button)
 image=value['image'];assert image['visible'] and image['natural'][0]>0 and image['cursor']!='zoom-in' and image['role']!='button' and image['tabIndex']<0 and not image['hasPopup'] and '放大' not in image['title'],image
 assert not value['imageDialogOpen'],value
 if hidden:assert all(not b['visible'] for b in value['bands']),value['bands']
 # In landscape only labels genuinely covered by bands/controls are relevant.
 if value['viewport'][0]>value['viewport'][1]:
  for label in value['labels']:
   assert not label['limited'],('limited label',label)
   assert not overlap(label['rect'],button['rect']),('toggle/label collision',label,button)
   for band in value['bands']:
    if band['visible']:assert not overlap(label['rect'],band['rect']),('label/band collision',label,band)

def check_image_summary(page,book):
 target={'five-aggregates':50,'mindfulness':109}.get(book)
 if target is None:return None
 show(page,(target,None));v=page.evaluate(PROFILE)
 if v['stateClass']:page.locator('#toggle-subtitles').click();settle(page);v=page.evaluate(PROFILE)
 check_picture(v,False)
 original=page.evaluate("()=>{const n=document.querySelector('#art-summary');return n?{text:n.textContent,visible:n.checkVisibility()}:null}")
 page.locator('#toggle-subtitles').click();settle(page);off=page.evaluate(PROFILE);check_picture(off,True)
 retained=page.evaluate("()=>{const n=document.querySelector('#art-summary');return n?{text:n.textContent,visible:n.checkVisibility()}:null}");assert retained==original,('image summary lost',book)
 page.locator('#toggle-subtitles').click();settle(page);on=page.evaluate(PROFILE);check_picture(on,False);assert on['content']==v['content']
 return {'page':target+1,'offBandsHidden':True,'formalImageSummaryPreserved':True,'restoreExact':True}

def completed(value):
 return json.loads(value['storage']['local'])['completed'] if value['storage']['local'] else None

def exercise(page,book,mode,size,out):
 sample=SAMPLES[book];show(page,sample);before=page.evaluate(PROFILE);check_picture(before,False)
 # Real image click plus programmatic keyboard events exercise any old handler.
 page.locator('#art').click(force=True);page.locator('#art').dispatch_event('keydown',{'key':'Enter'});page.locator('#art').dispatch_event('keydown',{'key':' '});settle(page)
 assert not page.evaluate(PROFILE)['imageDialogOpen']
 stable=page.evaluate(PROFILE);page.locator('#toggle-subtitles').click();settle(page);off=page.evaluate(PROFILE);check_picture(off,True)
 assert stable['position']==off['position'] and stable['content']==off['content'] and stable['storage']==off['storage'],('toggle altered content/progress',book)
 for key in ['width','height']:assert abs(stable['image']['rect'][key]-off['image']['rect'][key])<1,('art resized',book,size,key)
 assert stable['image']['src']==off['image']['src'] and stable['image']['natural']==off['image']['natural']
 page.locator('#next').click();settle(page);forward=page.evaluate(PROFILE);check_picture(forward,True);assert forward['position']!=off['position']
 page.locator('#previous').click();settle(page);back=page.evaluate(PROFILE);check_picture(back,True);assert back['position']==off['position'] and completed(back)==completed(before)
 page.locator('#toggle-subtitles').click();settle(page);restored=page.evaluate(PROFILE);check_picture(restored,False)
 assert restored['content']==before['content'] and [(b['id'],b['visible']) for b in restored['bands']]==[(b['id'],b['visible']) for b in before['bands']],('restore failed',book)
 # Capture text-only baselines while visible, then revisit with image view off.
 specials=[(11,6)] if book=='seven-factors' else [(page.evaluate('pages.length-1'),None)]
 specials += [(target,None) for target in SPECIAL.get(book,[])]
 expected=[]
 for target in specials:
  show(page,target);v=page.evaluate(PROFILE);assert not v['button']['visible'] and not v['stateClass'],(book,target,'text switch exposed');expected.append((target,v['content']))
 show(page,sample);page.locator('#toggle-subtitles').click();settle(page)
 for target,content in expected:
  show(page,target);v=page.evaluate(PROFILE);assert not v['button']['visible'] and not v['stateClass'] and v['content']==content,(book,target,'text page hidden')
  assert len(v['sceneVisibleText'].strip())>5,(book,target,'blank text page')
 show(page,sample);hidden_again=page.evaluate(PROFILE);check_picture(hidden_again,True)
 # Representative rotation preserves the active cue and the caption choice.
 if size==(1164,634):
  for rotated in [(390,844),(1164,634)]:
   page.set_viewport_size({'width':rotated[0],'height':rotated[1]});settle(page);v=page.evaluate(PROFILE);check_picture(v,True);assert v['position']==hidden_again['position']
 page.reload();settle(page);reloaded=page.evaluate(PROFILE);check_picture(reloaded,False);assert completed(reloaded)==completed(before)
 image_summary=check_image_summary(page,book)
 if book in ['six-senses','mindfulness'] and mode=='public' and size in [(1164,634),(390,844)]:
  show(page,sample);page.locator('#toggle-subtitles').click();settle(page);page.screenshot(path=str(out/f'{book}-hidden-{size[0]}x{size[1]}.png'))
 return {'book':book,'mode':mode,'viewport':size,'on':before,'off':off,'restored':restored,'textPages':specials,'imageSummary':image_summary,'nativeNextPrevious':True,'reloadDefaultsOpen':True,'completedUnchanged':True}

class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
 def copyfile(self,a,b):
  try:super().copyfile(a,b)
  except (BrokenPipeError,ConnectionResetError):pass

def source_hashes():
 paths=[ROOT/'reader-layout.js',ROOT/'reader-controls.css']
 for name in SAMPLES:
  paths.extend(p for p in (ROOT/name/'book').iterdir() if p.is_file() and p.suffix in ['.html','.css','.js'])
 return {str(p.relative_to(ROOT)):hashlib.sha256(p.read_bytes()).hexdigest() for p in sorted(paths)}

def main():
 parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('--out',type=Path,default=Path('/tmp/subtitle-toggle-qa'));parser.add_argument('--books',nargs='*',choices=list(SAMPLES));parser.add_argument('--smoke',action='store_true');args=parser.parse_args();args.out.mkdir(parents=True,exist_ok=True)
 report={'sourceHashesBefore':source_hashes(),'result':'running','states':[],'failures':[],'javascriptErrors':[],'httpErrors':[],'physicalSafari':'Not tested; Chromium viewport and input simulation'}
 srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)));threading.Thread(target=srv.serve_forever,daemon=True).start();base=f'http://127.0.0.1:{srv.server_port}/';path=args.out/'chromium-validation.json'
 def save():path.write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n')
 try:
  with sync_playwright() as pw:
   browser=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
   for book in args.books or list(SAMPLES):
    for mode in (['public'] if args.smoke else ['public','review']):
     for size in (SIZES[:1] if args.smoke else SIZES):
      c=q.context_for(browser,base,q.fixture(q.ORDER,{book:0},book) if mode=='review' else None,viewport={'width':size[0],'height':size[1]},has_touch=True);p=c.new_page();q.observe(p,base,report)
      suffix='?collection=1&collectionReturn=game&collectionReview=1&collectionPage=0' if mode=='review' else ''
      p.goto(base+book+'/book/'+suffix);settle(p)
      if mode=='review':p.wait_for_function('(id)=>window.SutraZenCollectionBridge?.bookId===id',arg=book)
      try:report['states'].append(exercise(p,book,mode,size,args.out))
      except Exception as e:
       report['failures'].append({'book':book,'mode':mode,'viewport':size,'error':repr(e),'profile':p.evaluate(PROFILE)});save();p.screenshot(path=str(args.out/'failure.png'));raise
      c.close();save()
    print('PASS',book,flush=True)
   browser.close()
  report['sourceHashesAfter']=source_hashes();assert report['sourceHashesBefore']==report['sourceHashesAfter'],'Product files changed during run'
  assert not report['javascriptErrors'] and not report['httpErrors'],report
  report['result']='pass';save();print('FINAL pass',len(report['states']),'picture cases',flush=True)
 except Exception as e:report.update(result='fail',error=repr(e),traceback=traceback.format_exc());save();raise
 finally:srv.shutdown()
if __name__=='__main__':main()
