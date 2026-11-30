/** Opt-in moving-character shadow, projected from the actual animated meshes.
 * The private 256/512px render target contains only the kitten silhouette. It
 * neither redraws the world nor changes the existing sun's cached shadow map.
 */
export function createActorShadow(THREE,{scene,renderer,sun,companionGroup,phone=false}){
  const resolution=phone?256:512,interval=1000/(phone?15:20);
  const target=new THREE.WebGLRenderTarget(resolution,resolution,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:true,stencilBuffer:false});
  target.texture.name='animated kitten projected silhouette';target.texture.generateMipmaps=false;
  const silhouetteScene=new THREE.Scene();
  const silhouetteMaterial=new THREE.MeshBasicMaterial({color:'#000000',toneMapped:false,fog:false,side:THREE.DoubleSide});
  const pairs=[];
  companionGroup.traverse(source=>{
    if(!source.isMesh||source.name==='running-kitten-contact-shadow')return;
    const copy=new THREE.Mesh(source.geometry,silhouetteMaterial);
    copy.name='shadow only · '+source.name;copy.matrixAutoUpdate=false;copy.frustumCulled=false;
    silhouetteScene.add(copy);pairs.push({source,copy});
  });
  const camera=new THREE.OrthographicCamera(-2.5,2.5,2.5,-2.5,.1,30);
  const lightMatrix=new THREE.Matrix4(),bias=new THREE.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);
  const material=new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,depthTest:true,toneMapped:false,
    uniforms:{silhouette:{value:target.texture},lightMatrix:{value:lightMatrix},texel:{value:new THREE.Vector2(1/resolution,1/resolution)},opacity:{value:.40}},
    vertexShader:`uniform mat4 lightMatrix; varying vec4 vLight;
      void main(){vec4 world=modelMatrix*vec4(position,1.0);vLight=lightMatrix*world;gl_Position=projectionMatrix*viewMatrix*world;}`,
    fragmentShader:`uniform sampler2D silhouette; uniform vec2 texel; uniform float opacity; varying vec4 vLight;
      void main(){vec2 uv=vLight.xy/vLight.w;if(uv.x<0.0||uv.x>1.0||uv.y<0.0||uv.y>1.0)discard;
        float a=texture2D(silhouette,uv).a*.25;
        a+=(texture2D(silhouette,uv+vec2(texel.x,0.0)).a+texture2D(silhouette,uv-vec2(texel.x,0.0)).a+texture2D(silhouette,uv+vec2(0.0,texel.y)).a+texture2D(silhouette,uv-vec2(0.0,texel.y)).a)*.125;
        a+=(texture2D(silhouette,uv+texel).a+texture2D(silhouette,uv-texel).a+texture2D(silhouette,uv+vec2(texel.x,-texel.y)).a+texture2D(silhouette,uv+vec2(-texel.x,texel.y)).a)*.0625;
        if(a<.002)discard;gl_FragColor=vec4(.17,.18,.11,a*opacity);}`,
  });
  const receiver=new THREE.Mesh(new THREE.PlaneGeometry(6,6),material);
  receiver.name='actual moving-kitten ground shadow';receiver.rotation.x=-Math.PI/2;receiver.renderOrder=3;receiver.visible=false;scene.add(receiver);
  const blob=companionGroup.getObjectByName('running-kitten-contact-shadow');if(blob)blob.visible=false;
  const position=new THREE.Vector3(),direction=new THREE.Vector3(),aim=new THREE.Vector3(),savedColor=new THREE.Color();
  const savedViewport=new THREE.Vector4(),savedScissor=new THREE.Vector4();
  let lastAt=-Infinity,lastRunning=null,updates=0,lastDrawCalls=0,lastTriangles=0;
  function tick(now,running=true){
    companionGroup.updateWorldMatrix(true,true);companionGroup.getWorldPosition(position);
    receiver.position.set(position.x,position.y-.006,position.z);
    if(updates&&running===lastRunning&&(!running||now-lastAt<interval))return;
    lastAt=now;lastRunning=running;
    for(const{source,copy}of pairs){copy.matrix.copy(source.matrixWorld);copy.visible=source.visible;}
    direction.copy(sun.position).sub(sun.target.position);
    if(direction.lengthSq()<.001)direction.set(-.48,.78,.51);
    direction.normalize();aim.copy(position);aim.y+=.6;
    camera.position.copy(aim).addScaledVector(direction,12);camera.lookAt(aim);camera.updateMatrixWorld();
    lightMatrix.copy(bias).multiply(camera.projectionMatrix).multiply(camera.matrixWorldInverse);
    const previousTarget=renderer.getRenderTarget(),alpha=renderer.getClearAlpha(),autoClear=renderer.autoClear,shadowEnabled=renderer.shadowMap.enabled,shadowAutoUpdate=renderer.shadowMap.autoUpdate,shadowNeedsUpdate=renderer.shadowMap.needsUpdate,scissorTest=renderer.getScissorTest();
    renderer.getClearColor(savedColor);renderer.getViewport(savedViewport);renderer.getScissor(savedScissor);
    try{
      // No light or shadow-map pass is permitted in this private render.
      renderer.shadowMap.enabled=false;renderer.autoClear=true;renderer.setRenderTarget(target);renderer.setScissorTest(false);renderer.setClearColor(0x000000,0);renderer.clear();renderer.render(silhouetteScene,camera);
      lastDrawCalls=renderer.info.render.calls;lastTriangles=renderer.info.render.triangles;updates++;receiver.visible=true;
    }finally{
      renderer.setRenderTarget(previousTarget);renderer.setViewport(savedViewport);renderer.setScissor(savedScissor);renderer.setScissorTest(scissorTest);renderer.setClearColor(savedColor,alpha);renderer.autoClear=autoClear;renderer.shadowMap.enabled=shadowEnabled;renderer.shadowMap.autoUpdate=shadowAutoUpdate;renderer.shadowMap.needsUpdate=shadowNeedsUpdate;
    }
  }
  return {tick,inspect:()=>({kind:'actual animated-mesh directional projection',resolution,maximumUpdatesPerSecond:1000/interval,actorMeshes:pairs.length,updates,lastDrawCalls,lastTriangles,worldShadowSettingsUnchanged:true,usesBlob:false,receiverY:receiver.position.y})};
}
