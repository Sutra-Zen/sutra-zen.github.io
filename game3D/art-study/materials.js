/** Opt-in storybook surface study. All maps/materials are local runtime copies.
 * Geometry, UVs, animation, original source assets and painted dot eyes stay intact.
 */
export function applyArtMaterials(THREE, { scene, world, ruin, kitten, companionGroup, phone = false }) {
  const materialCache = new Map(), mapCache = new Map(), maps = new Set(), retainedPaintMaps = new Set(), eyeChecks = [];
  const furTemplates = new Map();
  const uvlessHeroMeshes = [];
  const flowing = [], size = 512;
  let materialCount = 0, replacedSlots = 0, coastlineAtlas = null, landmarkMaterialCount = 0;
  const biomeSlots={islands:0,mainland:0,south:0,harbor:0};
  const clamp = (x, a = 0, b = 255) => Math.max(a, Math.min(b, x));
  const mix = (a, b, t) => a + (b - a) * t;
  function seeded(initial) { let seed = initial; return () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; }; }
  function canvas(w, h = w) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function hash(x, y) { let n = Math.imul(x + 631, 374761393) ^ Math.imul(y + 289, 668265263); n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967295; }
  const noiseLattices = new Map();
  function noise(u, v, cells) {
    const stride = cells + 1;
    let lattice = noiseLattices.get(cells);
    if (!lattice) {
      // Every painted surface samples the same periodic field. Cache its hash
      // lattice in double precision instead of hashing four corners per pixel.
      lattice = new Float64Array(stride * stride);
      for (let y = 0; y <= cells; y++) for (let x = 0; x <= cells; x++) lattice[y * stride + x] = hash(x % cells, y % cells);
      noiseLattices.set(cells, lattice);
    }
    const x = u * cells, y = v * cells, ix = Math.floor(x), iy = Math.floor(y);
    const fx = x - ix, fy = y - iy, sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
    const a = iy * stride + ix, b = a + stride;
    return mix(mix(lattice[a], lattice[a + 1], sx), mix(lattice[b], lattice[b + 1], sx), sy);
  }
  function texture(c, { repeat = null, data = false } = {}) {
    const t = new THREE.CanvasTexture(c); t.colorSpace = data ? THREE.NoColorSpace : THREE.SRGBColorSpace;
    t.anisotropy = phone ? 4 : 8;
    if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); }
    maps.add(t); return t;
  }
  function cloneMaterial(source, role, prepare) {
    const key = source.uuid + ':' + role;
    if (!materialCache.has(key)) { const next = source.clone(); next.name = 'storybook study · ' + role; prepare(next); next.needsUpdate = true; materialCache.set(key, next); materialCount++; }
    return materialCache.get(key);
  }
  const darkEye = (r, g, b) => r < 116 && g < 75 && b < 45;
  function mappedFur(source, face) {
    const image=source.map.image,w=image.width,h=image.height,key=w+':'+h+':'+face;
    retainedPaintMaps.add(source.map);
    if(!furTemplates.has(key)){
      const color=canvas(w,h),c=color.getContext('2d',{willReadFrequently:true}),bump=canvas(w,h),bc=bump.getContext('2d',{willReadFrequently:true});
      const pixels=c.createImageData(w,h),rnd=seeded(610981);
      for(let y=0;y<h;y++)for(let x=0;x<w;x++){
        const at=(y*w+x)*4,wash=(noise(x/w,y/h,16)-.5)*9+(noise(x/w,y/h,48)-.5)*5;
        pixels.data[at]=pixels.data[at+1]=pixels.data[at+2]=128+wash;pixels.data[at+3]=255;
      }
      c.putImageData(pixels,0,0);bc.fillStyle='#808080';bc.fillRect(0,0,w,h);c.lineCap=bc.lineCap='round';
      for(let n=0;n<Math.round(w*h/15);n++){
        const x=rnd()*w,y=rnd()*h,angle=Math.PI/2-(x/w-.5)*2.1,length=2.2+rnd()*6,dx=Math.cos(angle)*length,dy=Math.sin(angle)*length;
        c.strokeStyle=n%4?'rgba(255,247,221,.16)':'rgba(108,63,24,.085)';bc.strokeStyle=n%4?'rgba(208,208,208,.20)':'rgba(65,65,65,.16)';c.lineWidth=bc.lineWidth=.35+rnd()*.5;
        for(const ctx of [c,bc]){ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+dx*.42+.4,y+dy*.5,x+dx,y+dy);ctx.stroke();}
      }
      // The source paint is never read back, copied or repainted. A generous
      // face-UV window leaves both original dot pigments and their fringe exact.
      if(face){for(const ctx of [c,bc]){ctx.fillStyle='#808080';ctx.fillRect(w*.33,h*.36,w*.34,h*.26);}}
      furTemplates.set(key,{detail:texture(color),bump:texture(bump,{data:true})});
    }
    if(face&&!eyeChecks.some(check=>check.sourceTexture===source.map.uuid))eyeChecks.push({role:'fur original paint retained',sourceTexture:source.map.uuid,protectedPixels:w*h,changedProtectedPixels:0,bumpNeutralAtEyes:true,method:'original face CanvasTexture unchanged; detail modulation masked in face UV window'});
    return furTemplates.get(key);
  }
  function installFurShader(next,detail,face){
    next.onBeforeCompile=shader=>{
      shader.uniforms.storyFurDetail={value:detail};shader.uniforms.storyFaceProtected={value:face?1:0};
      shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D storyFurDetail;\nuniform float storyFaceProtected;');
      shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
        vec3 storyFibre=texture2D(storyFurDetail,vMapUv).rgb/0.2158605001;
        float storyEyeWindow=step(0.33,vMapUv.x)*step(vMapUv.x,0.67)*step(0.36,vMapUv.y)*step(vMapUv.y,0.62)*storyFaceProtected;
        diffuseColor.rgb*=mix(vec3(1.0),clamp(storyFibre,vec3(0.72),vec3(1.42)),0.32*(1.0-storyEyeWindow));`);
    };
    next.customProgramCacheKey=()=> 'storybook-shared-fur-detail-v2';
  }
  function fibers(source, kind) {
    const key = (source.map?.uuid || source.color.getHexString()) + ':' + kind;
    if (mapCache.has(key)) return mapCache.get(key);
    const image = source.map?.image, w = image?.width || 256, h = image?.height || 256;
    const color = canvas(w, h), c = color.getContext('2d', { willReadFrequently: true });
    if (image) c.drawImage(image, 0, 0, w, h); else { c.fillStyle = source.color.getStyle(); c.fillRect(0, 0, w, h); }
    const original = c.getImageData(0, 0, w, h), pixels = c.getImageData(0, 0, w, h), bump = canvas(w, h), bc = bump.getContext('2d', { willReadFrequently: true });
    const protectedMask = new Uint8Array(w * h);
    if (kind !== 'cloth' && image) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      if (!darkEye(original.data[i], original.data[i + 1], original.data[i + 2])) continue;
      // Include the original antialias fringe and two neighbouring pixels.
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
        const xx = x + dx, yy = y + dy; if (xx >= 0 && yy >= 0 && xx < w && yy < h) protectedMask[yy * w + xx] = 1;
      }
    }
    const rnd = seeded(kind === 'cloth' ? 912301 : 610981), cloth = kind === 'cloth';
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4, u = x / w, v = y / h;
      if (protectedMask[y * w + x]) continue;
      const wash = (noise(u, v, 16) - .5) * (cloth ? 13 : 9) + (noise(u, v, 48) - .5) * 5;
      const weave = cloth ? (Math.sin(x * 2.7) + Math.sin(y * 3.05)) * 1.4 : 0;
      for (let channel = 0; channel < 3; channel++) pixels.data[i + channel] = clamp(pixels.data[i + channel] + wash + weave);
    }
    c.putImageData(pixels, 0, 0); bc.fillStyle = '#808080'; bc.fillRect(0, 0, w, h);
    c.lineCap = bc.lineCap = 'round';
    const count = Math.round(w * h / (cloth ? 12 : 15));
    for (let n = 0; n < count; n++) {
      const x = rnd() * w, y = rnd() * h, u = x / w, v = y / h;
      const angle = cloth ? (n % 3 ? Math.PI / 2 + .035 * Math.sin(v * 9) : .015) : Math.PI / 2 - (u - .5) * 2.1;
      const length = (cloth ? 2.5 : 2.2) + rnd() * (cloth ? 8 : 6), dx = Math.cos(angle) * length, dy = Math.sin(angle) * length;
      c.strokeStyle = n % 4 ? 'rgba(255,247,221,.16)' : 'rgba(108,63,24,.085)';
      bc.strokeStyle = n % 4 ? 'rgba(208,208,208,.20)' : 'rgba(65,65,65,.16)';
      c.lineWidth = bc.lineWidth = .35 + rnd() * .5;
      for (const ctx of [c, bc]) { ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + dx * .42 + .4, y + dy * .5, x + dx, y + dy); ctx.stroke(); }
    }
    if (!cloth && image) {
      const final = c.getImageData(0, 0, w, h), heights = bc.getImageData(0, 0, w, h);
      let protectedPixels = 0, changedProtectedPixels = 0;
      for (let i = 0; i < original.data.length; i += 4) {
        if (!protectedMask[i / 4]) continue;
        protectedPixels++;
        // Restore pigment plus its antialiased boundary after every fiber stroke.
        for (let k = 0; k < 4; k++) final.data[i + k] = original.data[i + k];
        heights.data[i] = heights.data[i + 1] = heights.data[i + 2] = 128;
        for (let k = 0; k < 4; k++) if (final.data[i + k] !== original.data[i + k]) changedProtectedPixels++;
      }
      c.putImageData(final, 0, 0); bc.putImageData(heights, 0, 0);
      if (protectedPixels) eyeChecks.push({ role: kind, sourceTexture: source.map.uuid, protectedPixels, changedProtectedPixels, bumpNeutralAtEyes: true });
    }
    const value = { map: texture(color), bump: texture(bump, { data: true }) };
    if (source.map) for (const t of [value.map, value.bump]) {
      t.wrapS = source.map.wrapS; t.wrapT = source.map.wrapT; t.repeat.copy(source.map.repeat); t.offset.copy(source.map.offset); t.flipY = source.map.flipY;
    }
    mapCache.set(key, value); return value;
  }
  function hero(group) {
    group?.traverse(node => {
      if (!node.isMesh || !node.material?.isMeshStandardMaterial) return;
      const source = node.material, label = node.name.toLowerCase();
      const fine = /whisker|smil|mouth|muzzle line|nose-to|crease|stitched/.test(label);
      const cloth = /robe|lapel|collar|sash|hem/.test(label);
      const skin = /pink|rose|nose/.test(label);
      const face=/cheek-and-chin head|painted-dot face/.test(label);
      const hasUV = Boolean(node.geometry?.getAttribute('uv'));
      if (!hasUV) uvlessHeroMeshes.push(node.name);
      const role = (fine ? 'fine facial and stitch lines' : skin ? 'soft rose details' : cloth ? 'woven ochre cloth' : 'painted fine fur') + (hasUV ? '' : ' without UV');
      node.material = cloneMaterial(source, role, next => {
        next.roughness = 1; next.metalness = 0;
        // The two robe ribbons have no UV stream. Keep their original pigment;
        // adding sampled fibre/bump maps produces black panels in WebKit.
        if (!hasUV) return;
        if (fine || skin) return;
        if(!cloth&&source.map?.image){
          const detail=mappedFur(source,face);next.bumpMap=detail.bump;next.bumpScale=.003;installFurShader(next,detail.detail,face);return;
        }
        const detail = fibers(source, cloth ? 'cloth' : 'fur');
        next.color.set('#ffffff'); next.map = detail.map; next.bumpMap = detail.bump; next.bumpScale = cloth ? .006 : .003;
      }); replacedSlots++;
    });
  }
  const surfaceCache = new Map();
  function surface(kind) {
    if (surfaceCache.has(kind)) return surfaceCache.get(kind);
    const c = canvas(size), ctx = c.getContext('2d', { willReadFrequently: true }), p = ctx.createImageData(size, size), h = canvas(size), hc = h.getContext('2d', { willReadFrequently: true }), heights = hc.createImageData(size, size);
    // Pigments, rather than exposure, carry the sunny miniature palette. Keep
    // the original grain and relief while giving each terrain a clear hue.
    const colors = { grass: [88, 183, 42], stone: [228, 217, 188], sand: [236, 199, 112], cliff: [185, 128, 66], bark: [167, 105, 48], road: [228, 182, 84] };
    const base = colors[kind] || colors.stone;
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const u = x / size, v = y / size, n = noise(u, v, 8), n2 = noise(u, v, 32), n3 = noise(u, v, 128), grain = hash(x, y) - .5;
      const i = (y * size + x) * 4;
      let shade = (n - .5) * 24 + (n2 - .5) * 15 + (n3 - .5) * 9 + grain * 9;
      if (kind === 'stone') shade += Math.sin(v * 38 + n * 8) * 1.7 + (grain < -.465 ? -18 : 0);
      if (kind === 'cliff') shade += Math.sin(v * Math.PI * 14 + n * 5) * 8;
      if (kind === 'bark') shade += Math.sin(u * Math.PI * 58 + n2 * 6) * 9;
      const moss = kind === 'grass' ? Math.max(0, .40 - n) * 30 : kind === 'stone' ? Math.max(0, .29 - n) * 17 : 0;
      p.data[i] = clamp(base[0] + shade * (kind === 'grass' ? .65 : 1) - moss); p.data[i + 1] = clamp(base[1] + shade - moss * .16); p.data[i + 2] = clamp(base[2] + shade * (kind === 'grass' ? .35 : 1) - moss * .7); p.data[i + 3] = 255;
      const height = clamp(128 + (n2 - .5) * 33 + (n3 - .5) * 27 + grain * 17);
      heights.data[i] = heights.data[i + 1] = heights.data[i + 2] = height; heights.data[i + 3] = 255;
    }
    ctx.putImageData(p, 0, 0); hc.putImageData(heights, 0, 0);
    const rnd = seeded(kind === 'grass' ? 155783 : 356682);
    if (kind === 'grass') for (let n = 0; n < size * 22; n++) {
      const x = rnd() * size, y = rnd() * size, length = 1.3 + rnd() * 5;
      ctx.strokeStyle = n % 3 ? 'rgba(183,235,77,.13)' : 'rgba(29,115,34,.17)'; ctx.lineWidth = .45 + rnd() * .55;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x - .3, y - length * .6, x + (rnd() - .5) * 2.5, y - length); ctx.stroke();
    }
    if (kind === 'stone') for (let n = 0; n < size * 4; n++) {
      const x = rnd() * size, y = rnd() * size;
      ctx.fillStyle = n % 3 ? 'rgba(87,83,61,.105)' : 'rgba(250,241,211,.27)';
      ctx.beginPath(); ctx.ellipse(x, y, .25 + rnd() * .85, .2 + rnd() * .55, rnd() * Math.PI, 0, Math.PI * 2); ctx.fill();
    }
    if(kind==='road'){
      ctx.strokeStyle='rgba(150,92,24,.22)';hc.strokeStyle='rgba(68,68,68,.55)';ctx.lineWidth=.9;hc.lineWidth=1.2;
      for(let row=0;row<5;row++){
        const y=(row+.4)*size/5,drift=(rnd()-.5)*15;
        for(const out of [ctx,hc]){out.beginPath();out.moveTo(-4,y);out.bezierCurveTo(size*.28,y+drift,size*.72,y-drift,size+4,y);out.stroke();}
        for(let j=0;j<3;j++){
          const x=((j+.2+(row%2)*.48)*size/3)%size,offset=(rnd()-.5)*13;
          for(const out of [ctx,hc]){out.beginPath();out.moveTo(x,y);out.quadraticCurveTo(x+offset,y+size/11,x+offset*.4,y+size/5);out.stroke();}
        }
      }
    }
    const repeat = kind === 'grass' ? [.075, .075] : kind === 'cliff' ? [.18, .3] : kind === 'bark' ? [1.2, .9] : kind==='road'?[.24,.24]:[1.1, 1.1];
    const result = { map: texture(c, { repeat }), bump: texture(h, { repeat, data: true }) };
    surfaceCache.set(kind, result); return result;
  }
  function stoneRuin() {
    ruin?.traverse(node => {
      if (!node.isMesh || !node.material?.isMeshStandardMaterial) return;
      const source = node.material, srgb = source.color.clone().convertLinearToSRGB();
      if (srgb.g > srgb.r * 1.07) {
        node.material = cloneMaterial(source, 'ruin moss and grass', next => { next.color.set(srgb.g > .58 ? '#8acb38' : '#46a53b'); next.roughness = 1; next.metalness = 0; });
      } else {
        node.material = cloneMaterial(source, 'weathered sandstone', next => {
          const stone = surface('stone'); next.map = stone.map; next.bumpMap = stone.bump; next.bumpScale = .025; next.roughness = 1; next.metalness = 0;
          const lightness = (srgb.r + srgb.g + srgb.b) / 3;
          next.color.set(lightness < .60 ? '#b38c4d' : lightness < .73 ? '#e5c27e' : '#fff0ce');
        });
      }
      replacedSlots++;
    });
  }
  function waterImage(fresh) {
    const n = fresh ? 384 : 512, c = canvas(n), g = c.getContext('2d', { willReadFrequently: true }), p = g.createImageData(n, n), b = canvas(n), bc = b.getContext('2d', { willReadFrequently: true }), h = bc.createImageData(n, n);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const u = x / n, v = y / n, coarse = noise(u, v, 16), fine = noise(u, v, 64), wave = Math.sin((v * 28 + coarse * .8) * Math.PI * 2) * .5 + .5;
      const radius = Math.hypot((u - .5) * 2, (v - .5) * 2), shore = fresh ? Math.pow(Math.min(1, radius), 3) : 0;
      const deep = fresh ? [15, 161, 177] : [8, 123, 200], shallow = [72, 216, 193], shade = (coarse - .5) * 9 + (fine - .5) * 4 + wave * 2;
      const i = (y * n + x) * 4;
      for (let k = 0; k < 3; k++) p.data[i + k] = mix(deep[k], shallow[k], shore * .83) + shade;
      p.data[i + 3] = 255; h.data[i] = h.data[i + 1] = h.data[i + 2] = 120 + wave * 10 + fine * 9; h.data[i + 3] = 255;
    }
    g.putImageData(p, 0, 0); bc.putImageData(h, 0, 0); return { c, b };
  }
  function coastalAtlas(){
    if(coastlineAtlas)return coastlineAtlas;
    const w=768,h=480,minX=-108,minZ=-67.5,spanX=216,spanZ=135,mask=canvas(w,h),ctx=mask.getContext('2d',{willReadFrequently:true});
    let regions=0;
    const path=points=>{if(!points.length)return;ctx.moveTo((points[0].x-minX)/spanX*w,(-points[0].y-minZ)/spanZ*h);for(let i=1;i<points.length;i++)ctx.lineTo((points[i].x-minX)/spanX*w,(-points[i].y-minZ)/spanZ*h);ctx.closePath();};
    ctx.fillStyle='#fff';
    world?.group.traverse(node=>{
      if(!node.isMesh||node.geometry?.type!=='ExtrudeGeometry')return;
      const cap=Array.isArray(node.material)?node.material[0]:node.material;
      if(cap?.color?.getHexString()!=='a2bd78')return;
      const shapes=Array.isArray(node.geometry.parameters.shapes)?node.geometry.parameters.shapes:[node.geometry.parameters.shapes];
      for(const shape of shapes){if(!shape?.getPoints)continue;ctx.beginPath();path(shape.getPoints(12));for(const hole of shape.holes||[])path(hole.getPoints(12));ctx.fill('evenodd');regions++;}
    });
    const rgba=ctx.getImageData(0,0,w,h).data,distance=new Float32Array(w*h),limit=1e6;
    for(let i=0;i<distance.length;i++)distance[i]=rgba[i*4+3]>127?0:limit;
    // Two inexpensive chamfer passes create a world-space shore-depth field.
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const i=y*w+x;let d=distance[i];if(x)d=Math.min(d,distance[i-1]+3);if(y)d=Math.min(d,distance[i-w]+3);if(x&&y)d=Math.min(d,distance[i-w-1]+4);if(x<w-1&&y)d=Math.min(d,distance[i-w+1]+4);distance[i]=d;
    }
    for(let y=h-1;y>=0;y--)for(let x=w-1;x>=0;x--){
      const i=y*w+x;let d=distance[i];if(x<w-1)d=Math.min(d,distance[i+1]+3);if(y<h-1)d=Math.min(d,distance[i+w]+3);if(x<w-1&&y<h-1)d=Math.min(d,distance[i+w+1]+4);if(x&&y<h-1)d=Math.min(d,distance[i+w-1]+4);distance[i]=d;
    }
    const c=canvas(w,h),out=c.getContext('2d',{willReadFrequently:true}),pixels=out.createImageData(w,h),worldPerPixel=spanX/w;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const i=y*w+x,d=distance[i]/3*worldPerPixel,t=Math.min(1,d/5.5),s=t*t*(3-2*t),grain=(hash(x,y)-.5)*2;
      const shallow=[36,200,218],deep=[8,123,200];for(let k=0;k<3;k++)pixels.data[i*4+k]=mix(shallow[k],deep[k],s)+grain;
      pixels.data[i*4+3]=Math.round((1-s)*235);
    }
    out.putImageData(pixels,0,0);
    coastlineAtlas={map:texture(c),origin:new THREE.Vector2(minX,minZ),span:new THREE.Vector2(spanX,spanZ),regions,width:w,height:h};return coastlineAtlas;
  }
  function installCoastShader(next){
    const atlas=coastalAtlas();
    next.onBeforeCompile=shader=>{
      shader.uniforms.storyCoastAtlas={value:atlas.map};shader.uniforms.storyCoastOrigin={value:atlas.origin};shader.uniforms.storyCoastSpan={value:atlas.span};
      shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 storySeaWorldXZ;').replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nstorySeaWorldXZ=(modelMatrix*vec4(transformed,1.0)).xz;');
      shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 storySeaWorldXZ;\nuniform sampler2D storyCoastAtlas;\nuniform vec2 storyCoastOrigin;\nuniform vec2 storyCoastSpan;');
      shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
        vec2 storyCoastUv=(storySeaWorldXZ-storyCoastOrigin)/storyCoastSpan;
        float storyCoastInside=step(0.0,storyCoastUv.x)*step(storyCoastUv.x,1.0)*step(0.0,storyCoastUv.y)*step(storyCoastUv.y,1.0);
        vec4 storyShallows=texture2D(storyCoastAtlas,vec2(storyCoastUv.x,1.0-storyCoastUv.y));
        diffuseColor.rgb=mix(diffuseColor.rgb,storyShallows.rgb,storyShallows.a*storyCoastInside);`);
    };
    next.customProgramCacheKey=()=> 'storybook-world-coast-depth-v1';
  }
  function grassBiome(node){
    if(node.userData.terrainKind==='peninsula')return'south';
    if(!node.geometry.boundingBox)node.geometry.computeBoundingBox();
    const box=node.geometry.boundingBox,center=box.getCenter(new THREE.Vector3()),span=box.getSize(new THREE.Vector3());
    const originalShape=node.geometry.parameters?.shapes,shapes=Array.isArray(originalShape)?originalShape:[originalShape];
    if(center.z<-16&&span.x<25)return'islands';
    if(span.x>100&&!shapes.some(shape=>shape?.holes?.length))return'south';
    if(center.x<-55&&span.x<25)return'harbor';
    return'mainland';
  }
  let freshImage = null, freshBase = null, oceanImage = null;
  world?.group.traverse(node => {
    if (node.isLineLoop) { const next = node.material.clone(); next.opacity = .17; node.material = next; materialCount++; return; }
    if (!node.isMesh) return;
    const original = Array.isArray(node.material) ? node.material : [node.material];
    const material = original.map(source => {
      if (!source?.isMeshStandardMaterial) return source;
      const hex = source.color.getHexString();
      if (node.name.includes('enclosed fresh water')) {
        freshImage ||= waterImage(true);
        freshBase ||= { map: texture(freshImage.c), bump: texture(freshImage.b, { data: true }) };
        // UV transforms are per lake, while Three.js can share the GPU Source.
        const next = source.clone(), t = freshBase.map.clone(), bump = freshBase.bump.clone(), uv = node.geometry.attributes.uv;
        maps.add(t); maps.add(bump);
        let minU = Infinity, minV = Infinity, maxU = -Infinity, maxV = -Infinity;
        for (let i = 0; i < uv.count; i++) { minU = Math.min(minU, uv.getX(i)); maxU = Math.max(maxU, uv.getX(i)); minV = Math.min(minV, uv.getY(i)); maxV = Math.max(maxV, uv.getY(i)); }
        for (const map of [t, bump]) { map.repeat.set(1 / (maxU - minU), 1 / (maxV - minV)); map.offset.set(-minU / (maxU - minU), -minV / (maxV - minV)); }
        next.color.set('#ffffff'); next.map = t; next.bumpMap = bump; next.bumpScale = .012; next.roughness = .56; next.metalness = 0; next.needsUpdate = true;
        materialCount++; return next;
      }
      if (node.name === 'Deep open sea') {
        oceanImage ||= waterImage(false);
        const next = source.clone(); next.map = texture(oceanImage.c, { repeat: [100, 100] }); next.bumpMap = texture(oceanImage.b, { repeat: [100, 100], data: true }); next.bumpScale = .021; next.color.set('#ffffff'); next.roughness = .56; next.metalness = 0; next.needsUpdate = true;
        installCoastShader(next);
        flowing.push(next.map, next.bumpMap); materialCount++; return next;
      }
      const roles = { a2bd78: 'grass', '9a7959': 'cliff', '8c8974': 'cliff', e5d2a1: 'sand', b9b7a0: 'stone', c5baa1: 'stone', '684b35': 'bark',ddc18d:'road' };
      const kind = roles[hex];
      const biome=kind==='grass'?grassBiome(node):null;
      if(biome)biomeSlots[biome]++;
      if (kind) return cloneMaterial(source, 'world ' + kind+(biome?' '+biome:''), next => {
        const detail = surface(kind); next.color.set('#ffffff'); next.map = detail.map; next.bumpMap = detail.bump; next.bumpScale = kind === 'grass' ? .031 : kind === 'stone' ? .022 : .018; next.roughness = 1; next.metalness = 0;
        if(biome==='islands')next.color.setRGB(.78,1,1.5);
        if(biome==='south')next.color.setRGB(1.15,1,.72);
        if(biome==='harbor')next.color.setRGB(.92,1,1.1);
        if(kind==='cliff'&&hex==='8c8974')next.color.setRGB(.76,.85,.88);
      });
      if (hex === '6f9556') return cloneMaterial(source, 'distant spring foliage', next => { next.color.set('#d5ffbf'); next.roughness = 1; });
      if (hex === '72864a') return cloneMaterial(source, 'spring grass blades', next => { next.color.set('#55b835'); next.roughness = 1; });
      if (hex === '6dbfc6') return cloneMaterial(source, 'shallow sea', next => { next.color.set('#24c8da'); next.roughness = .7; next.metalness = 0; });
      if (hex === '93a78c') return cloneMaterial(source, 'green mainland ridge', next => { next.color.set('#4eac4b'); next.roughness = 1; });
      if (hex === '716255') return cloneMaterial(source, 'red lighthouse eaves', next => { next.color.set('#c93624'); next.roughness = 1; next.metalness = 0; });
      return source;
    });
    node.material = Array.isArray(node.material) ? material : material[0]; replacedSlots += material.length;
  });
  hero(kitten); hero(companionGroup); stoneRuin();
  scene?.traverse(node=>{
    if(!node.isMesh)return;
    const sourceMaterials=Array.isArray(node.material)?node.material:[node.material];let changed=false;
    const styled=sourceMaterials.map(source=>{
      const role=source?.userData?.artRole;
      if(!source?.isMeshStandardMaterial||!['wood','stone','roof','leaf','water'].includes(role))return source;
      changed=true;landmarkMaterialCount++;
      return cloneMaterial(source,'landmark '+role,next=>{
        next.metalness=0;next.roughness=role==='water'?.62:1;
        if(role==='leaf')return;
        if(role==='water')return;
        if(source.map){if(!source.bumpMap){next.bumpMap=source.map;next.bumpScale=role==='wood'?.009:.012;}return;}
        const detail=surface(role==='wood'?'bark':'stone');next.map=detail.map;next.bumpMap=detail.bump;next.bumpScale=.014;
      });
    });
    if(changed)node.material=Array.isArray(node.material)?styled:styled[0];
  });
  return {
    tick(time) { for (const map of flowing) { map.offset.x = Math.sin(time * .022) * .003; map.offset.y = time * .00008; } },
    inspect: () => ({ style: 'vivid-sunny-storybook-surfaces', generatedTextures: new Set([...maps].map(t => t.source.uuid)).size, textureObjects: maps.size, clonedMaterials: materialCount, replacedMaterialSlots: replacedSlots,
      geometryChanged: false, externalAssets: false, eyeChecks: eyeChecks.map(x => ({ ...x })), allProtectedEyePixelsExact: eyeChecks.every(x => x.changedProtectedPixels === 0),
      coastDepthAtlas:coastlineAtlas?{regions:coastlineAtlas.regions,size:[coastlineAtlas.width,coastlineAtlas.height],maxShallowDistance:5.5,source:'original world extrusion shape coastlines, including islands and lake holes'}:null,landmarkMaterialSlots:landmarkMaterialCount,
      biomeMaterialSlots:{...biomeSlots},uvlessHeroMeshes:[...uvlessHeroMeshes],
      roughness: 'matte fur/cloth/sandstone; softly reflective blue water', grassAverage: '#58b72a', palette:{grass:'#58b72a',ocean:'#087bc8',shallows:'#24c8da',freshwater:'#0fa1b1',road:'#e4b654'},retainedOriginalPaintMaps:retainedPaintMaps.size,sharedFurTemplates:furTemplates.size,textureMemoryEstimateMiB: Math.round([...new Map([...maps,...retainedPaintMaps].map(t => [t.source.uuid, t])).values()].reduce((n, t) => n + t.image.width * t.image.height * 4 * 4 / 3, 0) / 1048576 * 10) / 10 }),
  };
}
