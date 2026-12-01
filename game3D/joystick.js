// Reusable pointer joystick. Screen-up is positive Y; hosts can map the vector
// onto their own camera or ground plane and keep their existing keyboard input.
export function joystickVector(offsetX,offsetY,radius,deadzone=.13){
  const x=Number.isFinite(offsetX)?offsetX:0,y=Number.isFinite(offsetY)?offsetY:0;
  const r=Number.isFinite(radius)&&radius>0?radius:1,d=Math.max(0,Math.min(.8,Number.isFinite(deadzone)?deadzone:.13));
  const length=Math.hypot(x,y),rawMagnitude=Math.min(1,length/r),magnitude=rawMagnitude<=d+1e-10?0:(rawMagnitude-d)/(1-d),unit=length?1/length:0,reach=Math.min(length,r);
  return {x:x*unit*magnitude,y:-y*unit*magnitude,magnitude,offsetX:x*unit*reach,offsetY:y*unit*reach};
}

export function createJoystick({host,onChange,onStart,enabled=()=>true,label='拖曳圓盤移動，也可使用方向鍵或 W A S D。',deadzone=.13}={}){
  if(!host?.append)throw Error('A joystick host is required.');
  const doc=host.ownerDocument||document,win=doc.defaultView||window;
  const styleURL=new URL('./joystick.css?v=joy-walk-world-1',import.meta.url).href;
  if(![...doc.querySelectorAll('link[rel="stylesheet"]')].some(link=>link.href===styleURL)){
    const link=doc.createElement('link');link.rel='stylesheet';link.href=styleURL;doc.head.append(link);
  }
  const element=doc.createElement('div');element.className='sz-joystick';element.tabIndex=0;element.setAttribute('role','group');element.setAttribute('aria-roledescription','移動搖桿');element.setAttribute('aria-label',label);element.setAttribute('aria-keyshortcuts','ArrowUp ArrowDown ArrowLeft ArrowRight W A S D');
  const thumb=doc.createElement('span');thumb.className='sz-joystick__thumb';thumb.setAttribute('aria-hidden','true');element.append(thumb);host.append(element);
  const listeners=[];let pointerId=null,disposed=false,vector={x:0,y:0,magnitude:0,offsetX:0,offsetY:0},centerX=0,centerY=0,radius=1;
  const externalEnabled=typeof enabled==='function'?enabled:()=>enabled!==false;
  const listen=(node,type,callback,options)=>{node.addEventListener(type,callback,options);listeners.push(()=>node.removeEventListener(type,callback,options));};
  const available=()=>!disposed&&!doc.hidden&&externalEnabled()&&!element.closest('[hidden],[inert],[aria-hidden="true"]')&&!doc.querySelector('dialog[open]');
  function value(){return {x:vector.x,y:vector.y,magnitude:vector.magnitude,active:pointerId!==null};}
  function publish(previous){
    element.style.setProperty('--joystick-x',vector.offsetX.toFixed(3)+'px');element.style.setProperty('--joystick-y',vector.offsetY.toFixed(3)+'px');element.classList.toggle('is-active',pointerId!==null);
    const next=value();if(!previous||next.x!==previous.x||next.y!==previous.y||next.active!==previous.active)onChange?.(next);
  }
  function measure(){
    const box=element.getBoundingClientRect(),knob=thumb.getBoundingClientRect();centerX=box.left+box.width/2;centerY=box.top+box.height/2;
    radius=Math.max(1,(Math.min(box.width,box.height)-(Math.min(knob.width,knob.height)||Math.min(box.width,box.height)*.46))/2-4);
  }
  function track(event){
    if(event.pointerId!==pointerId)return;if(!available()){stop();return;}
    event.preventDefault();event.stopPropagation();const previous=value();vector=joystickVector(event.clientX-centerX,event.clientY-centerY,radius,deadzone);publish(previous);
  }
  function start(event){
    if(pointerId!==null||event.isPrimary===false||(event.pointerType==='mouse'&&event.button!==0)||!available())return;
    event.preventDefault();event.stopPropagation();const previous=value();pointerId=event.pointerId;measure();
    try{element.setPointerCapture(pointerId);}catch{ /* Window listeners also handle release outside the base. */ }
    element.focus({preventScroll:true});onStart?.(event);vector=joystickVector(event.clientX-centerX,event.clientY-centerY,radius,deadzone);publish(previous);
  }
  function stop(){
    const previous=value(),id=pointerId;pointerId=null;vector={x:0,y:0,magnitude:0,offsetX:0,offsetY:0};publish(previous);
    if(id!==null)try{if(element.hasPointerCapture?.(id))element.releasePointerCapture(id);}catch{}
  }
  function finish(event){if(event.pointerId!==pointerId)return;event.preventDefault();event.stopPropagation();stop();}
  listen(element,'pointerdown',start);listen(element,'pointermove',track);listen(element,'pointerup',finish);listen(element,'pointercancel',finish);listen(element,'lostpointercapture',event=>{if(event.pointerId===pointerId)stop();});
  listen(win,'pointermove',track,{passive:false});listen(win,'pointerup',finish);listen(win,'pointercancel',finish);listen(win,'blur',stop);listen(win,'resize',stop);
  if(win.visualViewport){listen(win.visualViewport,'resize',stop);listen(win.visualViewport,'scroll',stop);}
  listen(doc,'visibilitychange',stop);
  listen(element,'click',event=>{event.preventDefault();event.stopPropagation();});
  const observer=new MutationObserver(()=>{if(pointerId!==null&&!available())stop();});observer.observe(doc.body,{subtree:true,attributes:true,attributeFilter:['hidden','inert','open','aria-hidden']});
  return {element,getVector:()=>{if(pointerId!==null&&!available())stop();return value();},stop,dispose(){if(disposed)return;stop();disposed=true;observer.disconnect();listeners.forEach(remove=>remove());element.remove();}};
}
