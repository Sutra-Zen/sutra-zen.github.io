// A separate unclothed quadruped companion. The approved standing traveller is
// never constructed, altered or used as an invisible skeleton for this model.
export function createRunningKitten(THREE) {
  const group = new THREE.Group(); group.name = 'SutraZen · 四腳小跑伴貓';
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  const cycleSeconds = .72, stanceFraction = .6, strideLength = .36;
  const recommendedSpeed = strideLength / (cycleSeconds * stanceFraction);
  const hx = .535, hy = 1.225, hz = .635, hry = .415, hrz = .405;
  const eyes = { color: '#4b2a12', radius: .059, centers: [[-.185, 1.245], [.185, 1.245]] };
  let seed = 642283;
  const random = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
  const canvas = (w, h) => {
    if (typeof document === 'undefined') return null;
    const c = document.createElement('canvas'); c.width = w; c.height = h; return c;
  };
  function map(c) {
    if (!c) return null;
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
  }
  function grain(c, w, h, count) {
    for (let n = 0; n < count; n++) {
      c.fillStyle = random() > .5 ? 'rgba(255,246,214,.07)' : 'rgba(125,66,17,.035)';
      c.fillRect(random() * w, random() * h, .5 + random() * 1.4, .7 + random() * 2.7);
    }
  }
  function brush(c, points, width, alpha = .86) {
    c.save(); c.strokeStyle = '#b76b26'; c.globalAlpha = alpha; c.lineCap = 'round'; c.lineJoin = 'round';
    for (let i = 1; i < points.length; i++) {
      c.lineWidth = width * (1 - (i - 1) / points.length * .72);
      c.beginPath(); c.moveTo(...points[i - 1]); c.lineTo(...points[i]); c.stroke();
    }
    c.restore();
  }
  function headShape(theta, phi) {
    const sy = Math.cos(phi), ring = Math.sin(phi), cheek = 1 + .10 * Math.exp(-Math.pow((sy + .2) / .52, 2));
    const front = Math.max(0, Math.cos(theta));
    return [Math.sin(theta) * hx * ring * cheek, hy + sy * hry,
      hz + Math.cos(theta) * hrz * ring + .065 * Math.exp(-Math.pow((sy + .32) / .37, 2)) * Math.pow(front, 5)];
  }
  function frontUV(x, y) {
    const phi = Math.acos(clamp((y - hy) / hry, -.999, .999)), sy = Math.cos(phi);
    const width = hx * Math.sin(phi) * (1 + .10 * Math.exp(-Math.pow((sy + .2) / .52, 2)));
    const theta = Math.asin(clamp(x / width, -.999, .999));
    return [.5 + theta / (Math.PI * 2), phi / Math.PI];
  }
  function frontZ(x, y) { const [u, v] = frontUV(x, y); return headShape((u - .5) * Math.PI * 2, v * Math.PI)[2]; }
  function headPaint() {
    const c = canvas(1024, 512); if (!c) return null; const g = c.getContext('2d'), pixels = g.createImageData(c.width, c.height);
    for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) {
      const u = x / c.width, v = y / c.height;
      const cream = 1 - smooth(.72, 1.15, Math.pow((u - .5) / .19, 2) + Math.pow((v - .73) / .25, 2));
      const amount = cream * Math.pow(Math.max(0, Math.cos((u - .5) * Math.PI * 2)), 2);
      const warm = [249, 166 + v * 9, 62 + v * 26], white = [255, 239, 204], n = (random() - .5) * 5, at = (y * c.width + x) * 4;
      for (let k = 0; k < 3; k++) pixels.data[at + k] = warm[k] * (1 - amount) + white[k] * amount + n;
      pixels.data[at + 3] = 255;
    }
    g.putImageData(pixels, 0, 0);
    brush(g, [[496, 62], [498, 105], [504, 151], [512, 193]], 18);
    brush(g, [[455, 76], [460, 120], [474, 173]], 16);
    brush(g, [[550, 76], [551, 126], [540, 173]], 16);
    for (const side of [-1, 1]) for (let n = 0; n < 3; n++) {
      const y = 243 + n * 56;
      brush(g, [[512 + side * 244, y - 20], [512 + side * 210, y], [512 + side * 158, y + 15], [512 + side * 133, y + 18]], 20 - n * 2, .83);
    }
    for (const x of [24, 122, 224, 307, 724, 820, 918, 1003]) brush(g, [[x, 85], [x + 8, 165], [x - 8, 252], [x + 3, 371]], 24, .63);
    grain(g, c.width, c.height, 23000);
    // The only eye representation: opaque pigment in the face's own UV paint.
    g.fillStyle = eyes.color;
    for (const [cx, cy] of eyes.centers) {
      g.beginPath();
      for (let n = 0; n <= 72; n++) {
        const a = n / 72 * Math.PI * 2, [u, v] = frontUV(cx + Math.cos(a) * eyes.radius, cy + Math.sin(a) * eyes.radius);
        if (n) g.lineTo(u * c.width, v * c.height); else g.moveTo(u * c.width, v * c.height);
      }
      g.closePath(); g.fill();
    }
    return map(c);
  }
  function bodyPaint() {
    const c = canvas(512, 512); if (!c) return null; const g = c.getContext('2d'), pixels = g.createImageData(512, 512);
    for (let y = 0; y < 512; y++) for (let x = 0; x < 512; x++) {
      const u = x / 512, v = y / 512, below = -Math.cos((u - .5) * Math.PI * 2);
      const bib = smooth(.45, .85, v) * smooth(-.05, .72, below), belly = smooth(.45, .94, below) * .40;
      const white = Math.max(bib, belly), warm = [244, 157, 52], cream = [255, 236, 196], n = (random() - .5) * 6, at = (y * 512 + x) * 4;
      for (let k = 0; k < 3; k++) pixels.data[at + k] = warm[k] * (1 - white) + cream[k] * white + n;
      pixels.data[at + 3] = 255;
    }
    g.putImageData(pixels, 0, 0);
    for (let n = 0; n < 5; n++) {
      const y = 63 + n * 79;
      brush(g, [[240, y - 5], [196, y + 12], [151, y - 8], [113, y + 3]], 26 - n, .72);
      brush(g, [[269, y - 5], [313, y + 11], [359, y - 8], [399, y + 3]], 26 - n, .72);
    }
    grain(g, 512, 512, 13000); return map(c);
  }
  function limbPaint() {
    const c = canvas(128, 256); if (!c) return null; const g = c.getContext('2d');
    const gradient = g.createLinearGradient(0, 0, 0, 256); gradient.addColorStop(0, '#f3a346'); gradient.addColorStop(.35, '#f7b25b'); gradient.addColorStop(.67, '#ffe6bc'); gradient.addColorStop(.86, '#fff0d4'); gradient.addColorStop(1, '#fff0d4'); g.fillStyle = gradient; g.fillRect(0, 0, 128, 256);
    // A few broken fur marks, rather than rings around the little legs.
    brush(g, [[4, 52], [27, 61], [42, 60]], 9, .25);
    brush(g, [[122, 89], [103, 96], [92, 94]], 7, .23);
    grain(g, 128, 256, 2800); return map(c);
  }
  function tailPaint() {
    const c = canvas(128, 512); if (!c) return null; const g = c.getContext('2d'); g.fillStyle = '#f1a044'; g.fillRect(0, 0, 128, 512);
    for (let n = 0; n < 6; n++) {
      const y = n * 81 + 16; g.fillStyle = n === 5 ? '#ffe2b1' : '#b86e2b';
      g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(40, y - 8, 83, y + 7, 128, y); g.lineTo(128, y + 25); g.bezierCurveTo(80, y + 32, 42, y + 18, 0, y + 25); g.closePath(); g.fill();
    }
    grain(g, 128, 512, 3600); return map(c);
  }
  const mat = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 1, metalness: 0, ...extra });
  const headMat = mat('#ffffff', { map: headPaint() }), torsoMat = mat('#ffffff', { map: bodyPaint() }), legMat = mat('#ffffff', { map: limbPaint() });
  const orange = mat('#f6ad4c'), cream = mat('#fff0d4'), pink = mat('#e29a88'), mouthMat = mat('#6b391e');
  const bodyRig = new THREE.Group(); bodyRig.name = 'running-kitten-body'; group.add(bodyRig);
  const meshes = [];
  function mesh(geometry, material, name, parent = bodyRig) {
    const m = new THREE.Mesh(geometry, material); m.name = name; m.castShadow = true; m.receiveShadow = true; parent.add(m); meshes.push(m); return m;
  }
  function surface(rows, columns, point) {
    const p = [], uv = [], ix = [];
    for (let i = 0; i <= rows; i++) for (let j = 0; j <= columns; j++) {
      const u = j / columns, v = i / rows; p.push(...point(u, v)); uv.push(u, 1 - v);
      if (i < rows && j < columns) { const a = i * (columns + 1) + j, b = a + columns + 1; ix.push(a, b, a + 1, b, b + 1, a + 1); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g;
  }
  const profile = [[-.79, .75, 0, 0], [-.68, .76, .25, .27], [-.49, .78, .36, .35], [-.19, .80, .385, .355], [.10, .81, .36, .34], [.31, .84, .32, .33], [.46, .91, .25, .30], [.55, .97, .09, .21], [.58, .99, 0, 0]];
  function bodySection(t) {
    const at = t * (profile.length - 1), k = Math.min(profile.length - 2, Math.floor(at)), f = at - k;
    const a = profile[Math.max(0, k - 1)], b = profile[k], c = profile[k + 1], d = profile[Math.min(profile.length - 1, k + 2)];
    return b.map((_, n) => .5 * (2 * b[n] + (-a[n] + c[n]) * f + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * f * f + (-a[n] + 3 * b[n] - 3 * c[n] + d[n]) * f * f * f));
  }
  mesh(surface(32, 44, (u, v) => { const [z, y, rx, ry] = bodySection(v), a = (u - .5) * Math.PI * 2; return [Math.sin(a) * Math.max(0, rx), y + Math.cos(a) * Math.max(0, ry), z]; }), torsoMat, 'continuous horizontal fur torso and neck');
  const headRig = new THREE.Group(); headRig.name = 'running-kitten-head'; headRig.position.set(0, 1.10, .48); bodyRig.add(headRig);
  const head = mesh(surface(40, 64, (u, v) => headShape((u - .5) * Math.PI * 2, v * Math.PI)), headMat, 'round continuous painted-dot face', headRig); head.position.copy(headRig.position).negate();
  const earShape = new THREE.Shape(); earShape.moveTo(-.155, -.11); earShape.quadraticCurveTo(-.18, .04, -.11, .275); earShape.quadraticCurveTo(-.085, .35, -.035, .315); earShape.quadraticCurveTo(.09, .25, .165, .035); earShape.quadraticCurveTo(.20, -.09, .11, -.13); earShape.quadraticCurveTo(0, -.17, -.155, -.11);
  const earGeo = new THREE.ExtrudeGeometry(earShape, { depth: .10, bevelEnabled: true, bevelSize: .025, bevelThickness: .025, bevelSegments: 3, curveSegments: 12, steps: 1 });
  const ears = [];
  for (const side of [-1, 1]) {
    const ear = new THREE.Group(); ear.name = side < 0 ? 'running-ear-left' : 'running-ear-right'; ear.position.set(side * .335, 1.553 - headRig.position.y, .55 - headRig.position.z); ear.rotation.z = -side * .15; headRig.add(ear); ears.push(ear);
    const shell = mesh(earGeo, orange, 'rounded volumetric ear', ear); shell.scale.x = side;
    const inset = mesh(earGeo, pink, 'matte pink ear inset', ear); inset.scale.set(side * .70, .73, .25); inset.position.set(0, .018, .111);
  }
  function faceCurve(points, radius, material, name) {
    const curve = new THREE.CatmullRomCurve3(points.map(([x, y]) => V(x, y, frontZ(x, y) + .018)));
    const m = mesh(new THREE.TubeGeometry(curve, 18, radius, 5, false), material, name, headRig); m.position.copy(headRig.position).negate(); return m;
  }
  const noseShape = new THREE.Shape(); noseShape.moveTo(-.052, .022); noseShape.bezierCurveTo(-.073, .061, .073, .061, .052, .022); noseShape.quadraticCurveTo(.027, -.014, 0, -.026); noseShape.quadraticCurveTo(-.027, -.014, -.052, .022);
  const nose = mesh(new THREE.ExtrudeGeometry(noseShape, { depth: .014, bevelEnabled: true, bevelSize: .009, bevelThickness: .009, bevelSegments: 2, curveSegments: 12 }), pink, 'small pink nose', headRig); nose.position.set(0, 1.085 - headRig.position.y, frontZ(0, 1.085) + .012 - headRig.position.z);
  faceCurve([[0, 1.064], [0, 1.027], [0, 1.013]], .0065, mouthMat, 'short muzzle line');
  faceCurve([[0, 1.013], [-.025, .986], [-.068, .989], [-.092, 1.016]], .0065, mouthMat, 'left small smile');
  faceCurve([[0, 1.013], [.025, .986], [.068, .989], [.092, 1.016]], .0065, mouthMat, 'right small smile');
  for (const side of [-1, 1]) for (let i = 0; i < 2; i++) {
    const yy = 1.045 + i * .055, points = [[side * .31, yy, frontZ(side * .31, yy) + .014], [side * .47, yy + (i ? .012 : -.015), .99], [side * .63, yy + (i ? .028 : -.025), .92]];
    const w = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p => V(...p))), 17, .0033, 4, false), cream, 'fine ivory whisker', headRig); w.position.copy(headRig.position).negate();
  }
  // Large round kitten head over a low, compact quadruped body. Scale the
  // complete face together, so the painted eyes stay flush with the cheeks.
  headRig.scale.setScalar(1.075); headRig.position.y -= .135; headRig.position.z -= .04;
  // A tube is skinned directly through transported YZ bends: no ball joints,
  // hanging human arms or isolated cylinders at the shoulder.
  function curvedTube(rows, sides, verticalRings = false) {
    const positions = new Float32Array((rows + 1) * (sides + 1) * 3), uv = [], ix = [];
    for (let i = 0; i <= rows; i++) for (let j = 0; j <= sides; j++) {
      uv.push(j / sides, 1 - i / rows);
      if (i < rows && j < sides) { const a = i * (sides + 1) + j, b = a + sides + 1; ix.push(a, a + 1, b, a + 1, b + 1, b); }
    }
    const geometry = new THREE.BufferGeometry(); geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3)); geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geometry.setIndex(ix);
    return { geometry, update(points, radii, floorY = null) {
      const curve = new THREE.CatmullRomCurve3(points.map(p => p.isVector3 ? p : V(...p))), out = geometry.attributes.position;
      for (let i = 0; i <= rows; i++) {
        const t = i / rows, p = curve.getPoint(t), tangent = curve.getTangent(t).normalize();
        const nx = new THREE.Vector3(1, 0, 0);
        if (!verticalRings) nx.addScaledVector(tangent, -nx.dot(tangent)).normalize();
        // Leg sections remain parallel to the ground as the hock bends. A
        // fully rotating tube folds through itself at this short kitten knee.
        const b = verticalRings ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3().crossVectors(tangent, nx).normalize();
        const at = t * (radii.length - 1), k = Math.min(radii.length - 2, Math.floor(at)), f = at - k;
        const r0 = radii[Math.max(0, k - 1)], r1 = radii[k], r2 = radii[k + 1], r3 = radii[Math.min(radii.length - 1, k + 2)];
        const r = k === radii.length - 2 && r2 === 0 ? r1 * Math.sqrt(Math.max(0, 1 - f * f)) : Math.max(0, .5 * (2 * r1 + (-r0 + r2) * f + (2 * r0 - 5 * r1 + 4 * r2 - r3) * f * f + (-r0 + 3 * r1 - 3 * r2 + r3) * f * f * f));
        for (let j = 0; j <= sides; j++) {
          const a = j / sides * Math.PI * 2, at = i * (sides + 1) + j;
          const y = p.y + r * (nx.y * Math.cos(a) + b.y * Math.sin(a));
          out.setXYZ(at, p.x + r * (nx.x * Math.cos(a) + b.x * Math.sin(a)), floorY === null ? y : Math.max(floorY, y), p.z + r * (nx.z * Math.cos(a) + b.z * Math.sin(a)));
        }
      }
      out.needsUpdate = true; geometry.computeVertexNormals();
      // UV seam vertices share position but must also share their normal.
      const normals = geometry.attributes.normal;
      for (let i = 0; i <= rows; i++) {
        const a = i * (sides + 1), b = a + sides;
        const normal = V(normals.getX(a) + normals.getX(b), normals.getY(a) + normals.getY(b), normals.getZ(a) + normals.getZ(b)).normalize();
        normals.setXYZ(a, normal.x, normal.y, normal.z); normals.setXYZ(b, normal.x, normal.y, normal.z);
      }
      normals.needsUpdate = true; geometry.computeBoundingBox(); geometry.computeBoundingSphere();
    }};
  }
  const tailRig = new THREE.Group(); tailRig.name = 'running-kitten-curved-tail'; tailRig.position.set(0, .79, -.69); bodyRig.add(tailRig);
  const tailTube = curvedTube(42, 12); tailTube.update([[0, 0, 0], [.10, .18, -.25], [.17, .48, -.39], [.15, .74, -.35], [.055, .87, -.20], [-.035, .86, -.12]], [.105, .10, .082, .062, .035, .003]); mesh(tailTube.geometry, mat('#ffffff', { map: tailPaint() }), 'curved tapered striped tail', tailRig);
  const limbs = [];
  for (const fore of [true, false]) for (const side of [-1, 1]) {
    const id = (fore ? 'fore' : 'hind') + (side < 0 ? '-left' : '-right');
    const hip = V(side * (fore ? .19 : .20), fore ? .90 : .86, fore ? .29 : -.49);
    const tube = curvedTube(32, 20, true), limb = mesh(tube.geometry, legMat, id + ' continuous leg and white paw', group);
    // Contact marker only: the paw itself is the smooth end of this leg's
    // surface, never a separate white shoe or a ball attached at the ankle.
    const paw = new THREE.Object3D(); paw.name = id + ' paw contact'; group.add(paw);
    limbs.push({ id, fore, side, hip, tube, limb, paw, baseZ: fore ? .33 : -.52, phaseOffset: (fore === (side < 0)) ? 0 : .5, contact: true, phase: 0, plant: null });
  }
  const inverse = new THREE.Matrix4(), rootPosition = new THREE.Vector3(), previousRoot = new THREE.Vector3();
  let previousTime = null, previousMoving = null, initialized = false, footLockUsed = false;
  function tick(time, moving = true) {
    const t = Number.isFinite(time) ? Math.max(0, time) : 0;
    if (initialized && previousMoving === false && !moving) return;
    const dt = previousTime === null ? 0 : t - previousTime, phase = t / cycleSeconds * Math.PI * 2;
    bodyRig.position.y = moving ? .014 * Math.cos(phase * 2) : 0;
    bodyRig.rotation.x = moving ? .022 * Math.sin(phase * 2) : 0; bodyRig.rotation.z = moving ? .012 * Math.sin(phase) : 0;
    headRig.rotation.x = moving ? -.025 + .016 * Math.sin(phase * 2 + .3) : -.015; headRig.rotation.y = moving ? .035 * Math.sin(phase * .5) : .02; headRig.rotation.z = moving ? .025 * Math.sin(phase + .5) : -.025;
    ears.forEach((ear, i) => { ear.rotation.y = moving ? .035 * Math.sin(phase * .7 + i * .8) : (i ? -.025 : .025); });
    tailRig.rotation.x = moving ? .055 * Math.sin(phase + .8) : .015; tailRig.rotation.z = moving ? .045 * Math.sin(phase * .5) : .02;
    bodyRig.updateMatrix(); group.updateWorldMatrix(true, false); rootPosition.setFromMatrixPosition(group.matrixWorld);
    const delta = initialized ? rootPosition.distanceTo(previousRoot) : 0;
    footLockUsed = Boolean(moving && initialized && dt > 0 && dt < 1 && delta > 1e-7 && delta < 1.5);
    inverse.copy(group.matrixWorld).invert();
    for (const leg of limbs) {
      const raw = t / cycleSeconds + leg.phaseOffset, cycle = Math.floor(raw), p = raw - cycle;
      const contact = !moving || p < stanceFraction, swing = clamp((p - stanceFraction) / (1 - stanceFraction));
      const travel = !moving ? 0 : contact ? .5 - p / stanceFraction : -.5 + smooth(0, 1, swing);
      const lift = moving && !contact ? .16 * Math.pow(Math.sin(Math.PI * swing), 1.4) : 0;
      const foot = V(leg.side * (leg.fore ? .255 : .27), lift, leg.baseZ + travel * strideLength);
      if (contact && moving) {
        if (footLockUsed && leg.plant?.cycle === cycle) {
          const planted = leg.plant.world.clone().applyMatrix4(inverse);
          foot.copy(planted);
        } else leg.plant = { cycle, world: foot.clone().applyMatrix4(group.matrixWorld) };
      } else leg.plant = null;
      // Root stays fixed; the body can bob while the planted paws retain y≈0.
      foot.y = Math.max(0, foot.y); leg.paw.position.copy(foot); leg.paw.rotation.x = contact ? 0 : -.15 * Math.sin(Math.PI * swing);
      const hip = leg.hip.clone().applyMatrix4(bodyRig.matrix), ankle = foot.clone().add(V(0, .22, -.012));
      const toe = foot.clone().add(V(0, .105, .025)), toeEnd = foot.clone().add(V(0, -.035, .045));
      if (leg.fore) {
        const knee = V(hip.x * .55 + ankle.x * .45, .40 + lift * .18, (hip.z + ankle.z) * .5 - .075);
        leg.tube.update([hip, hip.clone().add(V(0, -.105, -.028)), knee, ankle, toe, toeEnd], [.105, .166, .143, .120, .105, 0], foot.y + .003);
      } else {
        const knee = V(hip.x * .65 + ankle.x * .35, .48 + lift * .10, -.43 + travel * strideLength * .30);
        const hock = V(hip.x * .3 + ankle.x * .7, .26 + lift * .38, -.57 + travel * strideLength * .75);
        leg.tube.update([hip, knee, hock, ankle, toe, toeEnd], [.105, .177, .135, .120, .105, 0], foot.y + .003);
      }
      leg.contact = contact; leg.phase = moving ? p : 0;
    }
    previousRoot.copy(rootPosition); previousTime = t; previousMoving = moving; initialized = true;
  }
  function inspect() {
    group.updateWorldMatrix(true, true);
    return { kind: 'unclothed-quadruped-kitten', facing: '+z', nominalHeight: 1.85,
      eyes: { style: 'painted-dot', color: eyes.color, radius: eyes.radius * headRig.scale.x, material: 'same-head-fur', roughness: headMat.roughness, metalness: headMat.metalness },
      clothing: false, accessories: false, gaitCycleSeconds: cycleSeconds, stanceFraction, strideLength, recommendedSpeed,
      footLockUsed, meshCount: meshes.length, triangles: meshes.reduce((n, m) => n + (m.geometry.index ? m.geometry.index.count / 3 : m.geometry.attributes.position.count / 3), 0),
      paws: limbs.map(leg => ({ id: leg.id, phase: leg.phase, contact: leg.contact, local: leg.paw.position.toArray(), world: leg.paw.getWorldPosition(new THREE.Vector3()).toArray() })),
    };
  }
  group.userData = { kind: 'unclothed-quadruped-kitten', clothing: false, nominalHeight: 1.85, recommendedSpeed, gaitCycleSeconds: cycleSeconds, strideLength, eyeStyle: 'painted-dot' };
  tick(0, false);
  return { group, tick, inspect };
}
