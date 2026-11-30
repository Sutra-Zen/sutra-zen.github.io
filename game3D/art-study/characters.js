/** Optional rounded-character sculpture study. It replaces geometry on these
 * runtime instances only; the default character modules and face paint remain
 * untouched. Apply before surface materials and animated shadow proxies. */
export function applyArtCharacters(THREE, { kitten, companionGroup }) {
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const replacements = [], originalFaces = [];
  const roundEar = new THREE.Shape();
  // A new broad felid ear with a continuous round crown, rather than an old
  // pointed ear compressed with scale. The lower arc disappears into the scalp.
  roundEar.moveTo(-.235, -.135);
  roundEar.bezierCurveTo(-.27, -.045, -.25, .095, -.16, .215);
  roundEar.bezierCurveTo(-.115, .285, -.055, .305, .012, .264);
  roundEar.bezierCurveTo(.105, .21, .205, .10, .235, -.005);
  roundEar.bezierCurveTo(.27, -.10, .185, -.17, .075, -.178);
  roundEar.bezierCurveTo(-.045, -.19, -.185, -.195, -.235, -.135);
  const earGeometry = new THREE.ExtrudeGeometry(roundEar, { depth: .11, bevelEnabled: true, bevelSize: .035, bevelThickness: .03, bevelSegments: 4, curveSegments: 14, steps: 1 });
  const tuftShape = new THREE.Shape();
  tuftShape.moveTo(-.10, -.035);
  tuftShape.bezierCurveTo(-.12, .012, -.07, .068, -.02, .084);
  tuftShape.bezierCurveTo(.014, .104, .08, .07, .102, .018);
  tuftShape.bezierCurveTo(.112, -.03, .044, -.061, -.025, -.057);
  tuftShape.bezierCurveTo(-.056, -.065, -.087, -.057, -.10, -.035);
  const tuftGeometry = new THREE.ExtrudeGeometry(tuftShape, { depth: .007, bevelEnabled: true, bevelSize: .005, bevelThickness: .004, bevelSegments: 3, curveSegments: 12, steps: 1 });
  function replace(node, geometry, reason) {
    if (!node?.isMesh) return;
    // Never dispose a source geometry: another unmodified comparison instance
    // may still own it. Every changed geometry is private to this study.
    node.geometry = geometry; geometry.computeBoundingBox(); geometry.computeBoundingSphere();
    replacements.push({ name: node.name, reason });
  }
  function finishNormals(g, rows, radial) {
    g.computeVertexNormals();
    const normal = g.attributes.normal;
    for (let i = 0; i <= rows; i++) {
      const a = i * (radial + 1), b = a + radial;
      const n = V(normal.getX(a) + normal.getX(b), normal.getY(a) + normal.getY(b), normal.getZ(a) + normal.getZ(b)).normalize();
      normal.setXYZ(a, n.x, n.y, n.z); normal.setXYZ(b, n.x, n.y, n.z);
    }
    normal.needsUpdate = true; return g;
  }
  function sweep(points, radii, rows = 30, radial = 20, flatten = 1) {
    const curve = new THREE.CatmullRomCurve3(points.map(p => V(...p))), frames = curve.computeFrenetFrames(rows, false), positions = [], uv = [], indices = [];
    for (let i = 0; i <= rows; i++) {
      const t = i / rows, point = curve.getPointAt(t), at = t * (radii.length - 1), k = Math.min(radii.length - 2, Math.floor(at)), f = at - k;
      const a = radii[Math.max(0, k - 1)], b = radii[k], c = radii[k + 1], d = radii[Math.min(radii.length - 1, k + 2)];
      const r = Math.max(.001, .5 * (2 * b + (-a + c) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (-a + 3 * b - 3 * c + d) * f * f * f));
      for (let j = 0; j <= radial; j++) {
        const angle = j / radial * Math.PI * 2;
        const p = point.clone().addScaledVector(frames.normals[i], Math.cos(angle) * r).addScaledVector(frames.binormals[i], Math.sin(angle) * r * flatten);
        positions.push(...p.toArray()); uv.push(j / radial, t);
        if (i < rows && j < radial) { const n = i * (radial + 1) + j, next = n + radial + 1; indices.push(n, n + 1, next, n + 1, next + 1, next); }
      }
    }
    const start = curve.getPointAt(0), end = curve.getPointAt(1), startIndex = positions.length / 3, endIndex = startIndex + 1, last = rows * (radial + 1);
    positions.push(...start.toArray(), ...end.toArray()); uv.push(.5, 0, .5, 1);
    for (let j = 0; j < radial; j++) indices.push(startIndex, j + 1, j, endIndex, last + j, last + j + 1);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(indices); return finishNormals(g, rows, radial);
  }
  function curveLine(points, radius = .0045) { return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p => V(...p))), 12, radius, 5, false); }
  function catTail(points, rootRadius, fullRadius, tipRadius) {
    const rows = 58, radial = 32, curve = new THREE.CatmullRomCurve3(points.map(p => V(...p))), frames = curve.computeFrenetFrames(rows, false);
    const positions = [], uv = [], indices = [], ease = x => x * x * (3 - 2 * x);
    for (let i = 0; i <= rows; i++) {
      const t = i / rows, center = curve.getPointAt(t);
      const radius = t < .20 ? THREE.MathUtils.lerp(rootRadius, fullRadius, ease(t / .20))
        : t < .79 ? THREE.MathUtils.lerp(fullRadius, tipRadius, ease((t - .20) / .59))
        : tipRadius * Math.sqrt(Math.max(0, 1 - Math.pow((t - .79) / .21, 2)));
      // Keep the short C-shaped core, with a full, softly uneven fur envelope.
      // Broad, shallow overlapping lobes give the silhouette a plush edge from
      // every side; there are no individual spikes, added cards or rigid rings.
      // Both the root and the rounded final cap stay smooth at the joins.
      const loft = Math.sin(Math.PI * t) ** .7;
      for (let j = 0; j <= radial; j++) {
        const a = j / radial * Math.PI * 2;
        const furLoft = 1 + loft * (.038 * Math.sin(4 * a + 1.4 * Math.sin(t * 7.3))
          + .020 * Math.sin(7 * a - t * 5.7) + .024 * Math.sin(t * 22.5 + a * 2));
        const r = radius * furLoft;
        const p = center.clone().addScaledVector(frames.normals[i], Math.cos(a) * r).addScaledVector(frames.binormals[i], Math.sin(a) * r);
        positions.push(...p.toArray()); uv.push(j / radial, t);
        if (i < rows && j < radial) { const n = i * (radial + 1) + j, next = n + radial + 1; indices.push(n, n + 1, next, n + 1, next + 1, next); }
      }
    }
    const start = curve.getPointAt(0), cap = positions.length / 3; positions.push(...start.toArray()); uv.push(.5, 0);
    for (let j = 0; j < radial; j++) indices.push(cap, j + 1, j);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(indices);
    return finishNormals(g, rows, radial);
  }
  function tailPaint() {
    if (typeof document === 'undefined') return null;
    const canvas = document.createElement('canvas'); canvas.width = 256; canvas.height = 512; const c = canvas.getContext('2d');
    const base = c.createLinearGradient(0, 0, 0, 512); base.addColorStop(0, '#f8c27d'); base.addColorStop(.32, '#efae5b'); base.addColorStop(1, '#e9a951'); c.fillStyle = base; c.fillRect(0, 0, 256, 512);
    const warmLoft = c.createLinearGradient(0, 0, 256, 0); warmLoft.addColorStop(0, 'rgba(255,224,170,.12)'); warmLoft.addColorStop(.38, 'rgba(255,239,197,.23)'); warmLoft.addColorStop(.72, 'rgba(228,147,57,.03)'); warmLoft.addColorStop(1, 'rgba(255,224,170,.12)'); c.fillStyle = warmLoft; c.fillRect(0, 0, 256, 512);
    // Broad broken tabby saddles, with staggered ends; no uniform closed rings.
    for (const [y, from, to, width, drift] of [[100, -25, 194, 49, 13], [258, 37, 284, 56, -16], [408, -32, 158, 46, 18]]) {
      c.fillStyle = 'rgba(164,95,37,.59)'; c.beginPath(); c.moveTo(from, y - width / 2);
      c.bezierCurveTo(from + 55, y - width / 2 - 15, to - 58, y + drift - width / 2 + 12, to, y + drift - width / 2);
      c.quadraticCurveTo(to + 20, y + drift, to - 2, y + drift + width / 2);
      c.bezierCurveTo(to - 65, y + drift + width / 2 + 8, from + 53, y + width / 2 - 10, from, y + width / 2); c.closePath(); c.fill();
    }
    let seed = 891211; const random = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
    c.lineWidth = .65; c.lineCap = 'round';
    for (let n = 0; n < 13500; n++) {
      const x = random() * 256, y = random() * 512, drift = Math.sin(y * .016 + x * .018) * 1.5;
      c.strokeStyle = n % 3 ? 'rgba(255,237,200,.18)' : 'rgba(133,79,32,.07)';
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + drift, y + 2, x + drift + (random() - .5) * 2, y + 3 + random() * 5); c.stroke();
    }
    // Longer light fibres soften the band edges instead of adding dark seams.
    c.lineWidth = .5;
    for (let n = 0; n < 2400; n++) {
      const x = random() * 256, y = random() * 512; c.strokeStyle = 'rgba(255,230,185,.13)';
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 2, y + 5, x + (random() - .5) * 4, y + 8 + random() * 6); c.stroke();
    }
    const map = new THREE.CanvasTexture(canvas); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4; return map;
  }
  const paintedTail = tailPaint();
  function replaceTail(node, geometry) {
    replace(node, geometry, 'short fluffy cat tail with a soft lofted silhouette and rounded end');
    node.material = node.material.clone(); node.material.name = 'soft irregular orange-tabby tail';
    node.material.color.set('#ffffff'); node.material.map = paintedTail; node.material.roughness = 1; node.material.metalness = 0; node.material.needsUpdate = true;
  }
  function compactRobe() {
    const profile = [[0, .17], [.30, .17], [.42, .20], [.485, .30], [.482, .49], [.45, .70], [.39, .91], [.31, 1.085], [.245, 1.18], [0, 1.215]];
    const curve = new THREE.CatmullRomCurve3(profile.map(([r, y]) => V(r, y, 0))), points = curve.getPoints(48).map(p => new THREE.Vector2(Math.max(0, p.x), p.y));
    const g = new THREE.LatheGeometry(points, 64), position = g.attributes.position;
    for (let n = 0; n < position.count; n++) {
      const x = position.getX(n), y = position.getY(n), z = position.getZ(n), angle = Math.atan2(z, x);
      const fold = 1 + .012 * Math.sin(angle * 7 + y * 2.5) * Math.max(0, Math.min(1, (1.16 - y) / .75));
      position.setXYZ(n, x * fold, y, z * .88 * fold);
    }
    g.computeVertexNormals(); return g;
  }
  function mapGeometry(node, transform, reason) {
    const g = node.geometry.clone(), position = g.attributes.position;
    for (let n = 0; n < position.count; n++) {
      const p = transform(position.getX(n), position.getY(n), position.getZ(n)); position.setXYZ(n, ...p);
    }
    position.needsUpdate = true; g.computeVertexNormals(); replace(node, g, reason);
  }
  function preserveFace(group) {
    group?.traverse(node => { if (node.isMesh && /cheek-and-chin head|painted-dot face/.test(node.name)) originalFaces.push({ mesh: node, geometry: node.geometry, map: node.material.map?.uuid || null }); });
  }
  preserveFace(kitten); preserveFace(companionGroup);
  for (const [group, names, scale] of [[kitten, ['kitten-ear-left', 'kitten-ear-right'], 1], [companionGroup, ['running-ear-left', 'running-ear-right'], .84]]) {
    for (const name of names) {
      const ear = group?.getObjectByName(name); if (!ear) continue;
      for (const node of ear.children) {
        if (!node.isMesh) continue;
        const isTuft = /tuft/.test(node.name), geometry = (isTuft ? tuftGeometry : earGeometry).clone();
        geometry.scale(scale, scale, scale); replace(node, geometry, isTuft ? 'soft rounded inner-ear fur' : 'new broad rounded-triangle ear');
        if (isTuft) { node.position.y = -.05; node.scale.y = .65; }
      }
    }
  }
  if (kitten) {
    const byName = name => { const found = []; kitten.traverse(n => { if (n.isMesh && n.name === name) found.push(n); }); return found; };
    const body = byName('continuous folded golden robe')[0]; if (body) replace(body, compactRobe(), 'compact continuous robe with a round hem');
    const compactY = y => .17 + (y - .205) * .90;
    for (const name of ['ivory inner V collar', 'overlapping diagonal robe lapel', 'underlapping robe collar', 'stitched lapel edge']) for (const node of byName(name)) mapGeometry(node, (x, y, z) => [x, compactY(y), z * 1.08], 'collar follows compact torso');
    for (const node of byName('curved tapering ringed tail')) replaceTail(node, catTail([[.22, .36, -.235], [.43, .37, -.35], [.63, .49, -.355], [.70, .69, -.31], [.65, .875, -.27], [.535, .94, -.245]], .135, .215, .168));
    for (const [i, sleeve] of byName('soft tapered robe sleeve').entries()) {
      const side = i ? 1 : -1;
      replace(sleeve, sweep([[side * .23, 1.18, .01], [side * .35, 1.08, .055], [side * .415, .955, .17], [side * .35, .875, .31], [side * .255, .88, .405]], [.035, .17, .18, .145, .102], 30, 20), 'short bent sleeve, shoulder to abdomen');
    }
    for (const [i, paw] of byName('gently folded paw').entries()) {
      const side = i ? 1 : -1;
      replace(paw, sweep([[side * .265, .88, .40], [side * .225, .85, .475], [side * .15, .845, .515], [side * .10, .85, .512]], [.10, .108, .098, .012], 24, 18, .83), 'short round paw held before the torso');
    }
    for (const [i, crease] of byName('fine paw crease').entries()) {
      const side = i < 2 ? -1 : 1, toe = i % 2, x = side * (.135 + toe * .052);
      replace(crease, curveLine([[x, .881, .568], [x + side * .003, .852, .579], [x + side * .009, .832, .564]], .0035), 'small crease follows raised paw');
    }
    for (const node of byName('small tapered bare foot')) mapGeometry(node, (x, y, z) => [x, y, .20 + (z - .20) * .88], 'short softly tapered foot');
    for (const node of byName('rounded toe crease')) mapGeometry(node, (x, y, z) => [x, y, .20 + (z - .20) * .88], 'toe detail follows short foot');
    const head = kitten.getObjectByName('kitten-head-pose'); if (head) {
      head.position.y -= .12;
      kitten.userData.headRig = { ...kitten.userData.headRig, pivot: head.position.toArray() };
    }
  }
  companionGroup?.traverse(node => {
    if (node.isMesh && node.name === 'curved tapered striped tail') replaceTail(node, catTail([[0, -.02, .03], [.05, .10, -.18], [.10, .29, -.30], [.085, .49, -.285], [.02, .615, -.18], [-.045, .635, -.06]], .12, .190, .145));
  });
  function stats(group) {
    if (!group) return null;
    group.updateWorldMatrix(true, true); const inverse = group.matrixWorld.clone().invert(), box = new THREE.Box3(), p = new THREE.Vector3(); let triangles = 0, vertices = 0, meshes = 0, finite = true;
    group.traverse(node => {
      if (!node.isMesh || /shadow/i.test(node.name)) return;
      const attr = node.geometry.attributes.position, matrix = new THREE.Matrix4().multiplyMatrices(inverse, node.matrixWorld); meshes++; vertices += attr.count; triangles += (node.geometry.index?.count || attr.count) / 3;
      for (let n = 0; n < attr.count; n++) {
        p.fromBufferAttribute(attr, n).applyMatrix4(matrix); finite &&= Number.isFinite(p.x) && Number.isFinite(p.y) && Number.isFinite(p.z); box.expandByPoint(p);
      }
    });
    return { meshes, vertices, triangles, finite, min: box.min.toArray(), max: box.max.toArray(), size: box.getSize(new THREE.Vector3()).toArray() };
  }
  const standing = stats(kitten), running = stats(companionGroup);
  if (kitten) { kitten.userData.triangles = standing.triangles; kitten.userData.nominalHeight = standing.size[1]; }
  if (companionGroup) companionGroup.userData.artStudyHeight = running.size[1];
  return { inspect: () => ({ style: 'round storybook toy-like kitten proportions', defaultSourcesUntouched: true, changedMeshCount: replacements.length,
    standing: stats(kitten), companion: stats(companionGroup), replacements,
    faces: originalFaces.map(({ mesh, geometry, map }) => ({ name: mesh.name, faceGeometryAndUVUnchanged: mesh.geometry === geometry, originalPaintTexture: map, eyeStyle: 'original solid painted coffee dots' })),
  }) };
}
