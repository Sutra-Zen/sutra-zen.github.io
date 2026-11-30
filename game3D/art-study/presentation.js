// The study owns its art direction; the normal 3D preview keeps its original light.
export function createArtPresentation(THREE,{scene,renderer,sun,fill}){
  const sky=document.createElement('canvas');sky.width=1024;sky.height=512;
  const c=sky.getContext('2d'),wash=c.createLinearGradient(0,0,0,512);
  for(const [at,color]of [[0,'#398ed8'],[.32,'#80c7f0'],[.48,'#d2edfa'],[.58,'#a6ddf4'],[1,'#57b8e3']])wash.addColorStop(at,color);
  c.fillStyle=wash;c.fillRect(0,0,1024,512);
  // Small broad cloud washes leave the sky and the painted world full of colour.
  for(let i=0;i<13;i++){
    const x=(i*233)%1024,y=164+(i%4)*14,wide=60+(i%3)*30;
    const cloud=c.createRadialGradient(x,y,0,x,y,wide);
    cloud.addColorStop(0,'rgba(255,255,248,.27)');cloud.addColorStop(1,'rgba(255,255,248,0)');
    c.save();c.translate(0,y);c.scale(1,.16);c.translate(0,-y);c.fillStyle=cloud;c.fillRect(x-wide,y-wide,wide*2,wide*2);c.restore();
  }
  const background=new THREE.CanvasTexture(sky);background.colorSpace=THREE.SRGBColorSpace;background.mapping=THREE.EquirectangularReflectionMapping;
  scene.background=background;scene.fog=new THREE.Fog('#c1e8fa',90,750);
  const hemisphere=scene.children.find(item=>item.isHemisphereLight);
  hemisphere.color.set('#f2f9ff');hemisphere.groundColor.set('#a6b982');hemisphere.intensity=1.1;
  sun.color.set('#fff8e9');sun.intensity=2.5;sun.shadow.normalBias=.025;sun.shadow.bias=-.0001;
  fill.color.set('#dcefff');fill.intensity=.42;
  // Neutral mapping retains clean green, red and blue pigments at this light
  // level. Raising exposure instead would turn the saturated textures pastel.
  renderer.toneMapping=THREE.NeutralToneMapping;renderer.toneMappingExposure=.95;
  let overviewBlend=0,targetDistance=0;
  return {
    tick(camera,target){
      targetDistance=camera.position.distanceTo(target);
      overviewBlend=THREE.MathUtils.clamp((targetDistance-65)/180,0,1);
      // The map remains readable when the entire world is far from the camera.
      // Haze starts near the focus distance, rather than treating the overview
      // itself as distant scenery and washing every island in a grey veil.
      scene.fog.near=Math.max(90,targetDistance+24);
      scene.fog.far=Math.max(600,targetDistance+750);
    },
    inspect:()=>({direction:'clear sunny miniature world',toneMapping:'NeutralToneMapping',exposure:renderer.toneMappingExposure,hemisphere:hemisphere.intensity,sun:sun.intensity,fill:fill.intensity,fog:{near:scene.fog.near,far:scene.fog.far,focusDistance:targetDistance,mode:'focus-relative clear blue atmosphere'},sky:'procedural azure sky/cloud wash; all land and characters remain geometry',overviewBlend}),
  };
}
