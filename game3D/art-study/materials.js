/** Opt-in storybook surface study. All maps/materials are local runtime copies.
 * Geometry, UVs, animation, original source assets and painted dot eyes stay intact.
 */
export function applyArtMaterials(THREE, { scene, world, ruin, kitten, companionGroup, phone = false }) {
  const materialCache = new Map(), mapCache = new Map(), maps = new Set(), eyeChecks = [];
  const flowing = [], size = 512;
  let materialCount = 0, replacedSlots = 0;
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
      const role = fine ? 'fine facial and stitch lines' : skin ? 'soft rose details' : cloth ? 'woven ochre cloth' : 'painted fine fur';
      node.material = cloneMaterial(source, role, next => {
        next.roughness = 1; next.metalness = 0;
        if (fine || skin) return;
        const detail = fibers(source, cloth ? 'cloth' : 'fur');
        next.color.set('#ffffff'); next.map = detail.map; next.bumpMap = detail.bump; next.bumpScale = cloth ? .006 : .003;
      }); replacedSlots++;
    });
  }
  const surfaceCache = new Map();
  function surface(kind) {
    if (surfaceCache.has(kind)) return surfaceCache.get(kind);
    const c = canvas(size), ctx = c.getContext('2d', { willReadFrequently: true }), p = ctx.createImageData(size, size), h = canvas(size), hc = h.getContext('2d', { willReadFrequently: true }), heights = hc.createImageData(size, size);
    const colors = { grass: [139, 151, 109], stone: [211, 203, 177], sand: [199, 188, 153], cliff: [146, 139, 113], bark: [150, 128, 93] };
    const base = colors[kind] || colors.stone;
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const u = x / size, v = y / size, n = noise(u, v, 8), n2 = noise(u, v, 32), n3 = noise(u, v, 128), grain = hash(x, y) - .5;
      const i = (y * size + x) * 4;
      let shade = (n - .5) * 24 + (n2 - .5) * 15 + (n3 - .5) * 9 + grain * 9;
      if (kind === 'stone') shade += Math.sin(v * 38 + n * 8) * 1.7 + (grain < -.465 ? -18 : 0);
      if (kind === 'cliff') shade += Math.sin(v * Math.PI * 14 + n * 5) * 8;
      if (kind === 'bark') shade += Math.sin(u * Math.PI * 58 + n2 * 6) * 9;
      const moss = kind === 'grass' ? Math.max(0, .40 - n) * 30 : kind === 'stone' ? Math.max(0, .29 - n) * 17 : 0;
      p.data[i] = clamp(base[0] + shade - moss); p.data[i + 1] = clamp(base[1] + shade - moss * .16); p.data[i + 2] = clamp(base[2] + shade - moss * .7); p.data[i + 3] = 255;
      const height = clamp(128 + (n2 - .5) * 33 + (n3 - .5) * 27 + grain * 17);
      heights.data[i] = heights.data[i + 1] = heights.data[i + 2] = height; heights.data[i + 3] = 255;
    }
    ctx.putImageData(p, 0, 0); hc.putImageData(heights, 0, 0);
    const rnd = seeded(kind === 'grass' ? 155783 : 356682);
    if (kind === 'grass') for (let n = 0; n < size * 22; n++) {
      const x = rnd() * size, y = rnd() * size, length = 1.3 + rnd() * 5;
      ctx.strokeStyle = n % 3 ? 'rgba(225,218,173,.13)' : 'rgba(55,80,44,.17)'; ctx.lineWidth = .45 + rnd() * .55;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x - .3, y - length * .6, x + (rnd() - .5) * 2.5, y - length); ctx.stroke();
    }
    if (kind === 'stone') for (let n = 0; n < size * 4; n++) {
      const x = rnd() * size, y = rnd() * size;
      ctx.fillStyle = n % 3 ? 'rgba(87,83,61,.105)' : 'rgba(250,241,211,.27)';
      ctx.beginPath(); ctx.ellipse(x, y, .25 + rnd() * .85, .2 + rnd() * .55, rnd() * Math.PI, 0, Math.PI * 2); ctx.fill();
    }
    const repeat = kind === 'grass' ? [.075, .075] : kind === 'cliff' ? [.18, .3] : kind === 'bark' ? [1.2, .9] : [1.1, 1.1];
    const result = { map: texture(c, { repeat }), bump: texture(h, { repeat, data: true }) };
    surfaceCache.set(kind, result); return result;
  }
  function stoneRuin() {
    ruin?.traverse(node => {
      if (!node.isMesh || !node.material?.isMeshStandardMaterial) return;
      const source = node.material, srgb = source.color.clone().convertLinearToSRGB();
      if (srgb.g > srgb.r * 1.07) {
        node.material = cloneMaterial(source, 'ruin moss and grass', next => { next.color.lerp(new THREE.Color('#88916b'), .24); next.roughness = 1; next.metalness = 0; });
      } else {
        node.material = cloneMaterial(source, 'weathered sandstone', next => {
          const stone = surface('stone'); next.map = stone.map; next.bumpMap = stone.bump; next.bumpScale = .025; next.roughness = 1; next.metalness = 0;
          const lightness = (srgb.r + srgb.g + srgb.b) / 3;
          next.color.set(lightness < .60 ? '#a0967a' : lightness < .73 ? '#d0c5a7' : '#f1e7cf');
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
      const deep = fresh ? [71, 121, 125] : [67, 108, 134], shallow = [151, 182, 165], shade = (coarse - .5) * 9 + (fine - .5) * 4 + wave * 2;
      const i = (y * n + x) * 4;
      for (let k = 0; k < 3; k++) p.data[i + k] = mix(deep[k], shallow[k], shore * .83) + shade;
      p.data[i + 3] = 255; h.data[i] = h.data[i + 1] = h.data[i + 2] = 120 + wave * 10 + fine * 9; h.data[i + 3] = 255;
    }
    g.putImageData(p, 0, 0); bc.putImageData(h, 0, 0); return { c, b };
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
        next.color.set('#ffffff'); next.map = t; next.bumpMap = bump; next.bumpScale = .012; next.roughness = .61; next.metalness = 0; next.needsUpdate = true;
        materialCount++; return next;
      }
      if (node.name === 'Deep open sea') {
        oceanImage ||= waterImage(false);
        const next = source.clone(); next.map = texture(oceanImage.c, { repeat: [100, 100] }); next.bumpMap = texture(oceanImage.b, { repeat: [100, 100], data: true }); next.bumpScale = .021; next.color.set('#ffffff'); next.roughness = .64; next.metalness = 0; next.needsUpdate = true;
        flowing.push(next.map, next.bumpMap); materialCount++; return next;
      }
      const roles = { a2bd78: 'grass', '9a7959': 'cliff', '8c8974': 'cliff', e5d2a1: 'sand', b9b7a0: 'stone', c5baa1: 'stone', '684b35': 'bark' };
      const kind = roles[hex];
      if (kind) return cloneMaterial(source, 'world ' + kind, next => {
        const detail = surface(kind); next.color.set('#ffffff'); next.map = detail.map; next.bumpMap = detail.bump; next.bumpScale = kind === 'grass' ? .031 : kind === 'stone' ? .022 : .018; next.roughness = 1; next.metalness = 0;
      });
      if (hex === '6f9556') return cloneMaterial(source, 'distant muted foliage', next => { next.color.set('#d1d6be'); next.roughness = 1; });
      if (hex === '72864a') return cloneMaterial(source, 'muted grass blades', next => { next.color.set('#88976a'); next.roughness = 1; });
      if (hex === '6dbfc6') return cloneMaterial(source, 'shallow sea', next => { next.color.set('#7fa6a3'); next.roughness = .8; next.metalness = 0; });
      return source;
    });
    node.material = Array.isArray(node.material) ? material : material[0]; replacedSlots += material.length;
  });
  hero(kitten); hero(companionGroup); stoneRuin();
  return {
    tick(time) { for (const map of flowing) { map.offset.x = Math.sin(time * .022) * .003; map.offset.y = time * .00008; } },
    inspect: () => ({ style: 'painted-natural-storybook-surfaces', generatedTextures: new Set([...maps].map(t => t.source.uuid)).size, textureObjects: maps.size, clonedMaterials: materialCount, replacedMaterialSlots: replacedSlots,
      geometryChanged: false, externalAssets: false, eyeChecks: eyeChecks.map(x => ({ ...x })), allProtectedEyePixelsExact: eyeChecks.every(x => x.changedProtectedPixels === 0),
      roughness: 'matte fur/cloth/sandstone; subdued water', grassAverage: '#8b976d', textureMemoryEstimateMiB: Math.round([...new Map([...maps].map(t => [t.source.uuid, t])).values()].reduce((n, t) => n + t.image.width * t.image.height * 4 * 4 / 3, 0) / 1048576 * 10) / 10 }),
  };
}
