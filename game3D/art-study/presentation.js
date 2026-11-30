// The study owns its art direction; the normal 3D preview keeps its original light.
export function createArtPresentation(THREE,{scene,renderer,sun,fill}){
  const sky=document.createElement('canvas');sky.width=1024;sky.height=512;
  const c=sky.getContext('2d'),wash=c.createLinearGradient(0,0,0,512);
  for(const [at,color]of [[0,'#91b5c5'],[.32,'#bfd5d5'],[.48,'#e1e2d2'],[.58,'#cbd8ce'],[1,'#93b5af']])wash.addColorStop(at,color);
  c.fillStyle=wash;c.fillRect(0,0,1024,512);
  // Quiet broad cloud washes sit behind real terrain, never in place of it.
  for(let i=0;i<13;i++){
    const x=(i*233)%1024,y=164+(i%4)*14,wide=60+(i%3)*30;
    const cloud=c.createRadialGradient(x,y,0,x,y,wide);
    cloud.addColorStop(0,'rgba(255,250,231,.17)');cloud.addColorStop(1,'rgba(255,250,231,0)');
    c.save();c.translate(0,y);c.scale(1,.16);c.translate(0,-y);c.fillStyle=cloud;c.fillRect(x-wide,y-wide,wide*2,wide*2);c.restore();
  }
  const background=new THREE.CanvasTexture(sky);background.colorSpace=THREE.SRGBColorSpace;background.mapping=THREE.EquirectangularReflectionMapping;
  scene.background=background;scene.fog=new THREE.Fog('#d4dfd5',30,130);
  const hemisphere=scene.children.find(item=>item.isHemisphereLight);
  hemisphere.color.set('#d9e7e9');hemisphere.groundColor.set('#989078');hemisphere.intensity=1.15;
  sun.color.set('#ffefd5');sun.intensity=2.6;sun.shadow.normalBias=.025;sun.shadow.bias=-.0001;
  fill.color.set('#c9dde1');fill.intensity=.5;renderer.toneMappingExposure=1.0;
  let overviewBlend=0;
  return {
    tick(camera,target){
      overviewBlend=THREE.MathUtils.clamp((camera.position.distanceTo(target)-65)/180,0,1);
      scene.fog.near=THREE.MathUtils.lerp(30,340,overviewBlend);
      scene.fog.far=THREE.MathUtils.lerp(130,1000,overviewBlend);
    },
    inspect:()=>({direction:'warm painted storybook morning',exposure:renderer.toneMappingExposure,hemisphere:hemisphere.intensity,sun:sun.intensity,fill:fill.intensity,fog:{near:scene.fog.near,far:scene.fog.far},sky:'procedural sky/cloud wash; all land and characters remain geometry',overviewBlend}),
  };
}
