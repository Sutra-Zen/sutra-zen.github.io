// A small sculpted storybook traveller. Geometry and paint are generated locally;
// this module never reads or changes the 2D game's progress or artwork.
export function createKitten(THREE) {
  const cat = new THREE.Group();
  cat.name = 'SutraZen · 金袍小橘貓';
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  // Eyes are pigment in the same UV paint as the fur, never separate objects.
  const headY = 1.86, headRY = .595, headRX = .735, headRZ = .505;
  const eyePaint = { color: '#4b2a12', radius: .082, centers: [[-.265, 1.89], [.265, 1.89]] };
  function frontUV(x, y) {
    const phi = Math.acos(clamp((y - headY) / headRY, -.999, .999));
    const sy = Math.cos(phi), width = headRX * Math.sin(phi) * (1 + .095 * Math.exp(-Math.pow((sy + .22) / .5, 2)));
    return [.5 + Math.asin(clamp(x / width, -.999, .999)) / (Math.PI * 2), phi / Math.PI];
  }
  let seed = 73513;
  const random = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
  const canvas = (w, h) => {
    if (typeof document === 'undefined') return null;
    const element = document.createElement('canvas'); element.width = w; element.height = h; return element;
  };
  const texture = (element) => {
    if (!element) return null;
    const map = new THREE.CanvasTexture(element);
    map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
    return map;
  };
  const paintGrain = (context, width, height, count, light = true) => {
    for (let n = 0; n < count; n++) {
      context.fillStyle = light && random() > .44 ? 'rgba(255,248,218,.055)' : 'rgba(108,59,18,.025)';
      const x = random() * width, y = random() * height;
      context.fillRect(x, y, .5 + random() * 1.8, .5 + random() * 3.2);
    }
  };
  function furPaint() {
    const c = canvas(1024, 512); if (!c) return null;
    const context = c.getContext('2d'), pixels = context.createImageData(c.width, c.height);
    for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) {
      const u = x / c.width, v = y / c.height;
      const front = Math.max(0, Math.cos((u - .5) * Math.PI * 2));
      const cheek = Math.pow((u - .5) / .185, 2) + Math.pow((v - .705) / .275, 2);
      const cream = (1 - smooth(.72, 1.12, cheek)) * smooth(.1, .65, front);
      const bridge = Math.exp(-Math.pow((u - .5) / .042, 2) - Math.pow((v - .455) / .15, 2)) * .42;
      const white = Math.max(cream, bridge);
      const noise = (random() - .5) * 7 + Math.sin(x * .53 + Math.sin(y * .37)) * 1.3;
      const warm = [246 + v * 2, 166 + v * 18, 61 + v * 31], ivory = [255, 237, 199];
      const i = (y * c.width + x) * 4;
      for (let k = 0; k < 3; k++) pixels.data[i + k] = warm[k] * (1 - white) + ivory[k] * white + noise;
      pixels.data[i + 3] = 255;
    }
    context.putImageData(pixels, 0, 0);
    // Tapered, irregular brush marks wrap around the scalp rather than sitting
    // on a flat face decal; the back and profile have the same tabby colouring.
    const stripe = (points, width, alpha = .88) => {
      const p = points.map(([x, y]) => [x * c.width, y * c.height]);
      context.save(); context.globalAlpha = alpha; context.fillStyle = '#a85b1a';
      context.beginPath();
      const sides = [];
      p.forEach(([x, y], i) => {
        const prev = p[Math.max(0, i - 1)], next = p[Math.min(p.length - 1, i + 1)];
        const dx = next[0] - prev[0], dy = next[1] - prev[1], length = Math.hypot(dx, dy) || 1;
        const radius = width * c.width * (.95 - i / p.length * .83) * (1 + Math.sin(i * 2.2) * .09);
        sides.push([[x - dy / length * radius, y + dx / length * radius], [x + dy / length * radius, y - dx / length * radius]]);
      });
      const outline = sides.map(s => s[0]).concat(sides.slice().reverse().map(s => s[1]));
      const last = outline[outline.length - 1], first = outline[0];
      context.moveTo((last[0] + first[0]) / 2, (last[1] + first[1]) / 2);
      outline.forEach((p, i) => { const next = outline[(i + 1) % outline.length]; context.quadraticCurveTo(p[0], p[1], (p[0] + next[0]) / 2, (p[1] + next[1]) / 2); });
      context.closePath(); context.fill(); context.restore();
    };
    stripe([[.488, .11], [.491, .20], [.494, .30], [.5, .405]], .012);
    stripe([[.447, .13], [.451, .22], [.461, .31], [.47, .385]], .0105);
    stripe([[.535, .13], [.538, .23], [.533, .32], [.529, .385]], .0105);
    for (const side of [-1, 1]) for (let n = 0; n < 3; n++) {
      const v = .48 + n * .115;
      stripe([[.5 + side * .235, v - .035], [.5 + side * .205, v - .005], [.5 + side * .172, v + .015], [.5 + side * .13, v + .025]], .0125 - n * .0015, .86);
    }
    for (const u of [.018, .11, .21, .295, .715, .81, .905, .985])
      stripe([[u, .17], [u + .015, .31], [u - .01, .48], [u + .008, .66], [u - .007, .79]], .017, .68);
    paintGrain(context, c.width, c.height, 27000);
    // Invert the sculpted face's UVs for each point of a physical XY circle.
    // Drawing an ellipse directly in UV space would stretch these dots on the head.
    // Paint last, so the interiors are solid dark coffee pigment with no gleam/grain.
    context.fillStyle = eyePaint.color;
    for (const [cx, cy] of eyePaint.centers) {
      context.beginPath();
      for (let n = 0; n <= 80; n++) {
        const angle = n / 80 * Math.PI * 2;
        const [u, v] = frontUV(cx + Math.cos(angle) * eyePaint.radius, cy + Math.sin(angle) * eyePaint.radius);
        if (n === 0) context.moveTo(u * c.width, v * c.height);
        else context.lineTo(u * c.width, v * c.height);
      }
      context.closePath(); context.fill();
    }
    return texture(c);
  }
  function clothPaint() {
    const c = canvas(512, 512); if (!c) return null;
    const context = c.getContext('2d');
    const base = context.createLinearGradient(0, 0, 0, 512); base.addColorStop(0, '#f8ba39'); base.addColorStop(.5, '#eaa026'); base.addColorStop(1, '#d58a20');
    context.fillStyle = base; context.fillRect(0, 0, 512, 512);
    for (let n = 0; n < 90; n++) {
      const x = random() * 512; context.strokeStyle = 'rgba(255,231,160,.055)'; context.lineWidth = .4 + random() * 2;
      context.beginPath(); context.moveTo(x, 0); context.bezierCurveTo(x + 9, 180, x - 12, 340, x + 3, 512); context.stroke();
    }
    paintGrain(context, 512, 512, 19000);
    return texture(c);
  }
  function tailPaint() {
    const c = canvas(128, 512); if (!c) return null;
    const context = c.getContext('2d'); context.fillStyle = '#f1a13b'; context.fillRect(0, 0, 128, 512);
    for (let n = 0; n < 6; n++) {
      context.fillStyle = n === 0 ? '#f7e4bc' : '#a85f24';
      context.beginPath();
      const y = n * 78 + 9;
      context.moveTo(0, y); context.bezierCurveTo(40, y - 9, 80, y + 10, 128, y);
      context.lineTo(128, y + 22); context.bezierCurveTo(80, y + 32, 40, y + 14, 0, y + 22); context.closePath(); context.fill();
    }
    paintGrain(context, 128, 512, 5000);
    return texture(c);
  }
  const material = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: .83, ...extra });
  const fur = material('#ffffff', { map: furPaint(), roughness: 1, metalness: 0 });
  const orange = material('#f5b24e');
  const cream = material('#fff0d4');
  const robe = material('#ffffff', { map: clothPaint(), roughness: .94 });
  const lapel = material('#f5b431', { roughness: .92 });
  const seam = material('#c78426', { roughness: .95 });
  const ink = material('#66381f', { roughness: .7 });
  const pink = material('#dc9681', { roughness: .82 });
  const meshes = [];
  function mesh(geometry, mat, name, parent = cat) {
    const item = new THREE.Mesh(geometry, mat); item.name = name;
    item.castShadow = true; item.receiveShadow = true; parent.add(item); meshes.push(item); return item;
  }
  function tube(points, radius, mat, name, parent = cat, segments = 24, radial = 6) {
    return mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p => V(...p))), segments, radius, radial, false), mat, name, parent);
  }
  function surface(rows, columns, point) {
    const positions = [], uvs = [], indices = [];
    for (let row = 0; row <= rows; row++) for (let col = 0; col <= columns; col++) {
      const u = col / columns, v = row / rows, p = point(u, v);
      positions.push(...p); uvs.push(u, 1 - v);
      if (row < rows && col < columns) {
        const a = row * (columns + 1) + col, b = a + columns + 1;
        indices.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
    const geometry = new THREE.BufferGeometry(); geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3)); geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2)); geometry.setIndex(indices); geometry.computeVertexNormals(); return geometry;
  }
  function headShape(theta, phi) {
    const sy = Math.cos(phi), ring = Math.sin(phi), cheek = 1 + .095 * Math.exp(-Math.pow((sy + .22) / .5, 2));
    const front = Math.max(0, Math.cos(theta));
    const muzzle = .085 * Math.exp(-Math.pow((sy + .34) / .34, 2)) * Math.pow(front, 5);
    const x = Math.sin(theta) * headRX * ring * cheek;
    const y = headY + sy * headRY;
    const z = Math.cos(theta) * headRZ * ring + muzzle;
    return [x, y, z];
  }
  const headGeometry = surface(64, 96, (u, v) => headShape((u - .5) * Math.PI * 2, v * Math.PI));
  const headParts = [mesh(headGeometry, fur, 'sculpted continuous cheek-and-chin head')];
  function frontZ(x, y) {
    const phi = Math.acos(clamp((y - headY) / headRY, -.999, .999));
    const ring = Math.sin(phi), sy = Math.cos(phi), width = headRX * ring * (1 + .095 * Math.exp(-Math.pow((sy + .22) / .5, 2)));
    return headShape(Math.asin(clamp(x / width, -.999, .999)), phi)[2];
  }
  // Rounded, bevelled ear shells have front/back walls and a real pink inset.
  const earShape = new THREE.Shape();
  earShape.moveTo(-.19, -.16); earShape.quadraticCurveTo(-.23, -.015, -.155, .315); earShape.quadraticCurveTo(-.13, .445, -.067, .418); earShape.quadraticCurveTo(.055, .365, .205, .095); earShape.quadraticCurveTo(.26, -.025, .18, -.17); earShape.quadraticCurveTo(0, -.23, -.19, -.16);
  const earGeometry = new THREE.ExtrudeGeometry(earShape, { depth: .105, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: .03, bevelThickness: .025, curveSegments: 15 });
  const tuftShape = new THREE.Shape();
  tuftShape.moveTo(-.10, -.07); tuftShape.quadraticCurveTo(-.12, -.01, -.115, .035); tuftShape.quadraticCurveTo(-.07, .014, -.082, .138); tuftShape.quadraticCurveTo(-.04, .10, -.026, .082); tuftShape.quadraticCurveTo(.004, .13, .003, .20); tuftShape.quadraticCurveTo(.035, .16, .025, .105); tuftShape.quadraticCurveTo(.056, .128, .067, .175); tuftShape.quadraticCurveTo(.084, .12, .062, .06); tuftShape.quadraticCurveTo(.095, .075, .112, .098); tuftShape.quadraticCurveTo(.113, -.025, .064, -.075); tuftShape.closePath();
  const tuftGeometry = new THREE.ExtrudeGeometry(tuftShape, { depth: .007, bevelEnabled: true, bevelSegments: 2, bevelSize: .004, bevelThickness: .003, curveSegments: 8 });
  for (const side of [-1, 1]) {
    const ear = new THREE.Group(); ear.name = side < 0 ? 'kitten-ear-left' : 'kitten-ear-right'; ear.position.set(side * .49, 2.275, -.005); ear.rotation.z = -side * .17; cat.add(ear); headParts.push(ear);
    const outer = mesh(earGeometry, orange, side < 0 ? 'left rounded ear shell' : 'right rounded ear shell', ear); outer.scale.x = side;
    const inner = mesh(earGeometry, pink, 'recessed rose ear', ear); inner.scale.set(side * .70, .74, .28); inner.position.set(-side * .008, .025, .112);
    const tuft = mesh(tuftGeometry, cream, 'soft ivory inner-ear tuft', ear); tuft.scale.x = side; tuft.position.z = .153;
  }
  // The robe is one continuous gently folded surface, rather than stacked balls.
  const robeProfile = [[0, .205], [.30, .205], [.405, .245], [.44, .36], [.438, .56], [.415, .78], [.358, 1.025], [.30, 1.16], [.245, 1.30], [0, 1.345]].map(([x, y]) => new THREE.Vector2(x, y));
  const robeGeometry = new THREE.LatheGeometry(robeProfile, 56);
  const rp = robeGeometry.attributes.position;
  for (let n = 0; n < rp.count; n++) {
    const x = rp.getX(n), y = rp.getY(n), z = rp.getZ(n), angle = Math.atan2(z, x), fold = 1 + .025 * Math.sin(angle * 7 + y * 3) * smooth(1.15, .3, y);
    rp.setXYZ(n, x * fold, y, z * .84 * fold);
  }
  robeGeometry.computeVertexNormals(); mesh(robeGeometry, robe, 'continuous folded golden robe');
  const collar = new THREE.Shape(); collar.moveTo(-.195, 1.30); collar.quadraticCurveTo(0, 1.36, .195, 1.30); collar.lineTo(0, 1.025); collar.closePath();
  const collarMesh = mesh(new THREE.ExtrudeGeometry(collar, { depth: .027, bevelEnabled: true, bevelSize: .012, bevelThickness: .012, bevelSegments: 2, curveSegments: 16 }), cream, 'ivory inner V collar'); collarMesh.position.z = .185;
  function clothRibbon(points, width, mat, name) {
    const curve = new THREE.CatmullRomCurve3(points.map(p => V(...p))), n = 28, pos = [], idx = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, p = curve.getPoint(t), tangent = curve.getTangent(t), length = Math.hypot(tangent.x, tangent.y) || 1;
      const nx = -tangent.y / length * width / 2, ny = tangent.x / length * width / 2;
      pos.push(p.x + nx, p.y + ny, p.z, p.x - nx, p.y - ny, p.z);
      if (i < n) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    const m = mat.clone(); m.side = THREE.DoubleSide;
    return mesh(g, m, name);
  }
  clothRibbon([[-.235, 1.225, .242], [-.12, 1.10, .315], [.045, .92, .369], [.225, .70, .36]], .14, lapel, 'overlapping diagonal robe lapel');
  clothRibbon([[.225, 1.225, .239], [.11, 1.10, .304], [-.025, .95, .352]], .095, lapel, 'underlapping robe collar');
  tube([[-.279, 1.212, .254], [-.165, 1.075, .332], [.002, .89, .378], [.18, .67, .366]], .006, seam, 'stitched lapel edge', cat, 28, 4);
  // General tapered curved limb: transported frames keep the cross-section round
  // through bends, and a rounded cap makes the hands/feet narrow naturally.
  function sweep(points, radii, mat, name, segments = 30, radial = 12, flatten = 1) {
    const curve = new THREE.CatmullRomCurve3(points.map(p => V(...p))), frames = curve.computeFrenetFrames(segments, false), pos = [], uv = [], indices = [];
    for (let i = 0; i <= segments; i++) {
      const t = i / segments, at = curve.getPointAt(t), f = t * (radii.length - 1), k = Math.min(radii.length - 2, Math.floor(f)), rr = THREE.MathUtils.lerp(radii[k], radii[k + 1], f - k);
      for (let j = 0; j <= radial; j++) {
        const a = j / radial * Math.PI * 2, p = at.clone().addScaledVector(frames.normals[i], Math.cos(a) * rr).addScaledVector(frames.binormals[i], Math.sin(a) * rr * flatten);
        pos.push(p.x, p.y, p.z); uv.push(j / radial, t);
        if (i < segments && j < radial) { const b = i * (radial + 1) + j, next = b + radial + 1; indices.push(b, b + 1, next, b + 1, next + 1, next); }
      }
    }
    const start = curve.getPointAt(0), end = curve.getPointAt(1), startIndex = pos.length / 3, endIndex = startIndex + 1;
    pos.push(start.x, start.y, start.z, end.x, end.y, end.z); uv.push(.5, 0, .5, 1);
    const lastRing = segments * (radial + 1);
    for (let j = 0; j < radial; j++) indices.push(startIndex, j + 1, j, endIndex, lastRing + j, lastRing + j + 1);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(indices); g.computeVertexNormals(); return mesh(g, mat, name);
  }
  for (const side of [-1, 1]) {
    sweep([[side * .205, 1.27, .008], [side * .30, 1.14, .01], [side * .40, .975, .06], [side * .398, .755, .17], [side * .285, .615, .355]], [.015, .19, .21, .17, .13], robe, 'soft tapered robe sleeve', 28, 12);
    sweep([[side * .30, .635, .335], [side * .245, .611, .425], [side * .177, .606, .464], [side * .125, .61, .462]], [.125, .132, .11, .018], cream, 'gently folded paw', 20, 12, .86);
    for (let toe = 0; toe < 2; toe++) tube([[side * (.145 + toe * .057), .64, .518], [side * (.15 + toe * .057), .602, .531], [side * (.168 + toe * .052), .577, .512]], .0045, seam, 'fine paw crease', cat, 9, 4);
    const footGeometry = surface(12, 28, (u, v) => {
      const t = v * Math.PI, a = u * Math.PI * 2;
      return [side * .225 + Math.sin(a) * Math.sin(t) * .165, .095 + Math.cos(t) * .09, .20 + Math.cos(a) * Math.sin(t) * .245];
    });
    mesh(footGeometry, orange, 'small tapered bare foot');
    for (let toe = 0; toe < 2; toe++) tube([[side * .225 + (toe - .5) * .075, .145, .34], [side * .225 + (toe - .5) * .075, .115, .404], [side * .225 + (toe - .5) * .075, .087, .425]], .0045, seam, 'rounded toe crease', cat, 9, 4);
  }
  const stripedTail = material('#ffffff', { map: tailPaint(), roughness: .9 });
  sweep([[.245, .385, -.255], [.53, .33, -.37], [.79, .45, -.39], [.90, .78, -.32], [.86, 1.02, -.22], [.95, 1.16, -.15], [1.025, 1.13, -.14]], [.105, .11, .10, .09, .076, .052, .007], stripedTail, 'curved tapering ringed tail', 50, 12);
  const noseShape = new THREE.Shape(); noseShape.moveTo(-.078, .026); noseShape.bezierCurveTo(-.10, .075, .10, .075, .078, .026); noseShape.quadraticCurveTo(.045, -.018, 0, -.033); noseShape.quadraticCurveTo(-.045, -.018, -.078, .026);
  const nose = mesh(new THREE.ExtrudeGeometry(noseShape, { depth: .018, bevelEnabled: true, bevelSegments: 3, bevelSize: .012, bevelThickness: .012, steps: 1, curveSegments: 16 }), material('#e99c88', { roughness: .5 }), 'rounded triangular rose nose'); nose.position.set(0, 1.656, frontZ(0, 1.656) + .014); headParts.push(nose);
  const faceLine = (points, name, radius = .008) => { const line = tube(points.map(([x, y]) => [x, y, frontZ(x, y) + .027]), radius, ink, name, cat, 20, 5); headParts.push(line); return line; };
  faceLine([[0, 1.627], [.003, 1.585], [0, 1.553]], 'short nose-to-mouth curve');
  faceLine([[0, 1.553], [-.038, 1.51], [-.102, 1.515], [-.139, 1.551]], 'left smiling mouth');
  faceLine([[0, 1.553], [.038, 1.51], [.102, 1.515], [.139, 1.551]], 'right smiling mouth');
  const whiskerMat = material('#fff2d2', { roughness: .72 });
  for (const side of [-1, 1]) for (let n = 0; n < 3; n++) {
    const y = 1.60 + (1 - n) * .055;
    headParts.push(tube([[side * .44, y, frontZ(side * .44, y) + .016], [side * .62, y + (1 - n) * .025, .43], [side * .82, y + (1 - n) * .045, .37], [side * .92, y + (1 - n) * .036, .31]], .0042, whiskerMat, 'fine curved ivory whisker', cat, 24, 4));
  }
  // One neck pivot moves paint, ears, nose, smile and whiskers together. Reparent
  // with a compensating translation so a neutral pose preserves the original model.
  const headRig = new THREE.Group(); headRig.name = 'kitten-head-pose'; headRig.position.y = 1.32;
  cat.add(headRig);
  for (const part of headParts) { headRig.add(part); part.position.y -= headRig.position.y; }
  cat.userData = {
    kind: 'sculpted-kitten', facing: '+z', nominalHeight: 2.76,
    reference: 'play/story/assets/kitten-traveler-portrait-concept.png',
    eyes: { style: 'painted-dot', color: eyePaint.color, radius: eyePaint.radius,
      centers: eyePaint.centers.map(([x, y]) => [x, y, frontZ(x, y)]),
      material: 'same-head-fur', textureSize: [1024, 512], physicalFrontalShape: 'circle',
      roughness: fur.roughness, metalness: fur.metalness },
    headRig: { name: headRig.name, pivot: [0, headRig.position.y, 0], ears: ['kitten-ear-left', 'kitten-ear-right'] },
  };
  let triangles = 0;
  for (const item of meshes) triangles += item.geometry.index ? item.geometry.index.count / 3 : item.geometry.attributes.position.count / 3;
  cat.userData.triangles = triangles;
  return cat;
}
