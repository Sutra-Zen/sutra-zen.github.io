// Upgraded Storybook 3D Kitten & Wooden Boat Models for game_antigravity (Three.js, zero external assets).
// Preserves exact +Z forward axis, ground y=0 foot origin, and canonical collision footprint.

function makeCanvasTexture(THREE, width, height, drawFn, { repeat = [1, 1], srgb = true } = {}) {
  const c = document.createElement('canvas');
  c.width = width;
  c.height = height;
  const ctx = c.getContext('2d');
  drawFn(ctx, width, height);
  const tex = new THREE.CanvasTexture(c);
  if (srgb && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat[0], repeat[1]);
  tex.needsUpdate = true;
  return tex;
}

function createKittenHeadTexture(THREE) {
  return makeCanvasTexture(THREE, 512, 512, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0.0, '#d97a2b');
    grad.addColorStop(0.35, '#ef973e');
    grad.addColorStop(0.72, '#f5ae55');
    grad.addColorStop(1.0, '#fae0b0');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 2000; i++) {
      const x = (((Math.sin(i * 12.9898) * 43758.5453) % 1) + 1) % 1 * w;
      const y = (((Math.sin(i * 78.233) * 24634.6345) % 1) + 1) % 1 * h;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,232,188,0.12)' : 'rgba(154,72,18,0.09)';
      ctx.fillRect(x, y, 2.2, 6.5);
    }

    const cx = w * 0.5;
    const muzzleGrad = ctx.createRadialGradient(cx, h * 0.63, 10, cx, h * 0.63, w * 0.22);
    muzzleGrad.addColorStop(0, 'rgba(255,247,228,0.98)');
    muzzleGrad.addColorStop(0.65, 'rgba(255,240,206,0.92)');
    muzzleGrad.addColorStop(1, 'rgba(245,174,85,0)');
    ctx.fillStyle = muzzleGrad;
    ctx.beginPath();
    ctx.ellipse(cx, h * 0.64, w * 0.21, h * 0.16, 0, 0, Math.PI * 2);
    ctx.fill();

    for (const dir of [-1, 1]) {
      const bx = cx + dir * w * 0.135;
      const by = h * 0.6;
      const bGrad = ctx.createRadialGradient(bx, by, 2, bx, by, w * 0.055);
      bGrad.addColorStop(0, 'rgba(242,126,112,0.52)');
      bGrad.addColorStop(1, 'rgba(242,126,112,0)');
      ctx.fillStyle = bGrad;
      ctx.beginPath();
      ctx.arc(bx, by, w * 0.055, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.lineCap = 'round';
    ctx.filter = 'blur(2.5px)';
    const drawStripe = (pts, width, color) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      pts.forEach(([px, py], idx) => (idx ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
      ctx.stroke();
    };
    drawStripe([[cx, h * 0.16], [cx, h * 0.27], [cx, h * 0.36]], 13, 'rgba(156,70,22,0.68)');
    for (const dir of [-1, 1]) {
      drawStripe(
        [[cx + dir * 24, h * 0.19], [cx + dir * 30, h * 0.28], [cx + dir * 21, h * 0.37]],
        10,
        'rgba(156,70,22,0.62)',
      );
      drawStripe(
        [[cx + dir * 48, h * 0.24], [cx + dir * 53, h * 0.32], [cx + dir * 43, h * 0.39]],
        8,
        'rgba(160,76,26,0.46)',
      );
      drawStripe([[cx + dir * 102, h * 0.54], [cx + dir * 134, h * 0.53]], 7, 'rgba(156,70,22,0.44)');
      drawStripe([[cx + dir * 100, h * 0.6], [cx + dir * 132, h * 0.62]], 6, 'rgba(156,70,22,0.38)');
    }
    ctx.filter = 'none';

    for (let i = 0; i < 3; i++) {
      ctx.strokeStyle = 'rgba(136,58,16,0.48)';
      ctx.lineWidth = 12 - i * 2;
      ctx.beginPath();
      ctx.moveTo(w * 0.02, h * (0.34 + i * 0.11));
      ctx.quadraticCurveTo(w * 0.12, h * (0.31 + i * 0.11), w * 0.24, h * (0.36 + i * 0.11));
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(w * 0.98, h * (0.34 + i * 0.11));
      ctx.quadraticCurveTo(w * 0.88, h * (0.31 + i * 0.11), w * 0.76, h * (0.36 + i * 0.11));
      ctx.stroke();
    }

    ctx.strokeStyle = '#6c3b20';
    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.arc(cx - 10, h * 0.635, 10, 0.15 * Math.PI, 0.88 * Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + 10, h * 0.635, 10, 0.12 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  });
}

function createCloakTexture(THREE) {
  return makeCanvasTexture(THREE, 256, 256, (ctx, w, h) => {
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#f7c954');
    grad.addColorStop(0.55, '#eaa82d');
    grad.addColorStop(1, '#d1881c');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 4) {
      ctx.fillStyle = y % 8 === 0 ? 'rgba(255,244,208,0.12)' : 'rgba(130,74,10,0.08)';
      ctx.fillRect(0, y, w, 2);
    }
    for (let x = 0; x < w; x += 6) {
      ctx.fillStyle = 'rgba(255,248,220,0.06)';
      ctx.fillRect(x, 0, 2, h);
    }
    ctx.fillStyle = '#fff3d4';
    ctx.fillRect(0, h - 22, w, 10);
    ctx.fillStyle = '#c85a32';
    ctx.fillRect(0, h - 10, w, 5);
  });
}

function createWoodPlankTexture(THREE, { baseA = '#b6743c', baseB = '#935526', seam = '#4f2a12' } = {}) {
  return makeCanvasTexture(THREE, 512, 512, (ctx, w, h) => {
    const planks = 7;
    const ph = h / planks;
    for (let i = 0; i < planks; i++) {
      const y0 = i * ph;
      const g = ctx.createLinearGradient(0, y0, 0, y0 + ph);
      const warm = i % 2 === 0 ? baseA : baseB;
      g.addColorStop(0, warm);
      g.addColorStop(0.5, i % 3 === 0 ? '#c78347' : baseA);
      g.addColorStop(1, baseB);
      ctx.fillStyle = g;
      ctx.fillRect(0, y0, w, ph);

      for (let s = 0; s < 36; s++) {
        const sy = y0 + 3 + ((s * 17.3 + i * 7) % (ph - 6));
        ctx.strokeStyle = s % 2 === 0 ? 'rgba(255,224,174,0.16)' : 'rgba(72,34,12,0.18)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(0, sy);
        ctx.bezierCurveTo(w * 0.33, sy + Math.sin(s + i) * 3, w * 0.66, sy - Math.cos(s) * 3, w, sy);
        ctx.stroke();
      }
      ctx.fillStyle = seam;
      ctx.fillRect(0, y0 + ph - 3, w, 3);
      ctx.fillStyle = 'rgba(255,232,190,0.22)';
      ctx.fillRect(0, y0, w, 1.5);
    }
  });
}

function createCanopyTexture(THREE) {
  return makeCanvasTexture(THREE, 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#f5e7c4';
    ctx.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 32) {
      ctx.fillStyle = x % 64 === 0 ? 'rgba(47,122,114,0.22)' : 'rgba(210,148,54,0.16)';
      ctx.fillRect(x, 0, 14, h);
    }
    for (let y = 0; y < h; y += 8) {
      ctx.fillStyle = 'rgba(130,96,52,0.08)';
      ctx.fillRect(0, y, w, 2);
    }
    ctx.fillStyle = '#2d766d';
    ctx.fillRect(0, 0, w, 12);
    ctx.fillRect(0, h - 12, w, 12);
    ctx.fillStyle = '#e2a93b';
    ctx.fillRect(0, 12, w, 5);
    ctx.fillRect(0, h - 17, w, 5);
  });
}

export function createStorybookKittenV2(THREE, { seated = false } = {}) {
  const root = new THREE.Group();
  root.name = 'storybook-kitten-v2';

  const headTex = createKittenHeadTexture(THREE);
  const cloakTex = createCloakTexture(THREE);

  const furHeadMat = new THREE.MeshStandardMaterial({
    map: headTex,
    roughness: 0.78,
    metalness: 0.0,
    emissive: new THREE.Color('#3a1c06'),
    emissiveIntensity: 0.14,
  });
  const furOrangeMat = new THREE.MeshStandardMaterial({
    color: '#ee953c',
    roughness: 0.82,
    metalness: 0.0,
    emissive: new THREE.Color('#3a1c06'),
    emissiveIntensity: 0.12,
  });
  const furStripeMat = new THREE.MeshStandardMaterial({ color: '#9e4718', roughness: 0.84, metalness: 0.0 });
  const furCreamMat = new THREE.MeshStandardMaterial({ color: '#fff3da', roughness: 0.84, metalness: 0.0 });
  const earPinkMat = new THREE.MeshStandardMaterial({ color: '#f5a59e', roughness: 0.76, metalness: 0.0 });
  const cloakMat = new THREE.MeshStandardMaterial({
    map: cloakTex,
    roughness: 0.74,
    metalness: 0.0,
    emissive: new THREE.Color('#472a04'),
    emissiveIntensity: 0.14,
  });
  const scarfMat = new THREE.MeshStandardMaterial({ color: '#c95334', roughness: 0.76, metalness: 0.0 });
  const leatherMat = new THREE.MeshStandardMaterial({ color: '#7c4825', roughness: 0.68, metalness: 0.06 });
  const brassMat = new THREE.MeshStandardMaterial({ color: '#f4c553', roughness: 0.32, metalness: 0.65 });
  const eyeDarkMat = new THREE.MeshStandardMaterial({ color: '#23140b', roughness: 0.12, metalness: 0.1 });
  const eyeAmberMat = new THREE.MeshStandardMaterial({
    color: '#c97822',
    roughness: 0.2,
    metalness: 0.05,
    emissive: new THREE.Color('#80420a'),
    emissiveIntensity: 0.32,
  });
  const eyeCatchMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });

  const bodyRig = new THREE.Group();
  root.add(bodyRig);

  const cloakPts = [
    new THREE.Vector2(0.47, 0.24),
    new THREE.Vector2(0.45, 0.44),
    new THREE.Vector2(0.39, 0.68),
    new THREE.Vector2(0.33, 0.9),
    new THREE.Vector2(0.24, 1.02),
  ];
  const cloak = new THREE.Mesh(new THREE.LatheGeometry(cloakPts, 28), cloakMat);
  cloak.scale.set(1.02, 1, 0.96);
  bodyRig.add(cloak);

  const chest = new THREE.Mesh(new THREE.SphereGeometry(0.27, 20, 16), furCreamMat);
  chest.position.set(0, 0.76, 0.16);
  chest.scale.set(0.95, 1.05, 0.75);
  bodyRig.add(chest);

  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.075, 14, 28), scarfMat);
  scarf.rotation.x = Math.PI / 2;
  scarf.position.set(0, 0.98, 0.02);
  scarf.scale.set(1.04, 1.0, 0.85);
  bodyRig.add(scarf);

  const scarfTail = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.26, 0.05), scarfMat);
  scarfTail.position.set(0.14, 0.84, 0.26);
  scarfTail.rotation.set(-0.22, 0.12, -0.25);
  bodyRig.add(scarfTail);

  const hood = new THREE.Mesh(new THREE.SphereGeometry(0.27, 18, 14), cloakMat);
  hood.position.set(0, 0.94, -0.22);
  hood.scale.set(1.18, 0.58, 0.86);
  bodyRig.add(hood);

  for (const by of [0.76, 0.58]) {
    const btn = new THREE.Mesh(new THREE.CapsuleGeometry(0.024, 0.055, 6, 10), leatherMat);
    btn.rotation.z = Math.PI / 2;
    btn.position.set(0, by, 0.39 - (0.76 - by) * -0.2);
    bodyRig.add(btn);
  }

  const packGroup = new THREE.Group();
  packGroup.position.set(0, 0.66, -0.37);
  bodyRig.add(packGroup);
  const packBody = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.4, 0.2), leatherMat);
  packBody.position.set(0, 0, -0.02);
  packGroup.add(packBody);
  const packTop = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.42, 14), leatherMat);
  packTop.rotation.z = Math.PI / 2;
  packTop.position.set(0, 0.18, -0.02);
  packGroup.add(packTop);
  const packFlap = new THREE.Mesh(
    new THREE.BoxGeometry(0.44, 0.18, 0.05),
    new THREE.MeshStandardMaterial({ color: '#94582d', roughness: 0.7 }),
  );
  packFlap.position.set(0, 0.11, -0.115);
  packFlap.rotation.x = 0.14;
  packGroup.add(packFlap);
  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.075, 0.03), brassMat);
  buckle.position.set(0, 0.03, -0.135);
  packGroup.add(buckle);

  const scrollMat = new THREE.MeshStandardMaterial({ color: '#f7ead0', roughness: 0.85 });
  const scroll = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.46, 14), scrollMat);
  scroll.rotation.z = Math.PI / 2;
  scroll.position.set(0, 0.27, -0.02);
  packGroup.add(scroll);
  for (const sx of [-0.24, 0.24]) {
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.04, 10), brassMat);
    cap.rotation.z = Math.PI / 2;
    cap.position.set(sx, 0.27, -0.02);
    packGroup.add(cap);
  }

  const arms = [];
  for (const dir of [-1, 1]) {
    const arm = new THREE.Group();
    arm.position.set(dir * 0.34, 0.82, 0.04);
    const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.105, 0.22, 8, 14), cloakMat);
    sleeve.position.set(dir * 0.06, -0.13, 0.05);
    sleeve.rotation.z = dir * 0.42;
    sleeve.rotation.x = seated ? -0.55 : -0.18;
    arm.add(sleeve);

    const paw = new THREE.Mesh(new THREE.SphereGeometry(0.095, 14, 12), furCreamMat);
    paw.position.set(dir * 0.14, seated ? -0.22 : -0.27, seated ? 0.19 : 0.11);
    paw.scale.set(1.0, 0.85, 1.08);
    arm.add(paw);
    bodyRig.add(arm);
    arms.push(arm);
  }

  const legs = [];
  for (const dir of [-1, 1]) {
    const leg = new THREE.Group();
    leg.position.set(dir * 0.17, 0.28, seated ? 0.18 : 0.02);
    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.15, 8, 12), furOrangeMat);
    thigh.position.set(0, seated ? -0.05 : -0.12, seated ? 0.08 : 0);
    if (seated) thigh.rotation.x = Math.PI / 2.2;
    leg.add(thigh);

    const foot = new THREE.Mesh(new THREE.SphereGeometry(0.115, 14, 12), furCreamMat);
    foot.position.set(0, seated ? -0.06 : -0.2, seated ? 0.24 : 0.05);
    foot.scale.set(0.95, 0.72, 1.28);
    leg.add(foot);
    bodyRig.add(leg);
    legs.push(leg);
  }

  const headRig = new THREE.Group();
  headRig.position.set(0, 1.38, 0.04);
  bodyRig.add(headRig);

  const headGeo = new THREE.SphereGeometry(0.49, 40, 32);
  headGeo.rotateY(-Math.PI / 2);
  const headMesh = new THREE.Mesh(headGeo, furHeadMat);
  headMesh.scale.set(1.1, 0.94, 0.98);
  headRig.add(headMesh);

  for (const dir of [-1, 1]) {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.105, 16, 12), furCreamMat);
    puff.position.set(dir * 0.085, -0.115, 0.415);
    puff.scale.set(1.15, 0.82, 0.75);
    headRig.add(puff);
  }

  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.052, 14, 12), earPinkMat);
  nose.position.set(0, -0.065, 0.485);
  nose.scale.set(1.25, 0.85, 0.75);
  headRig.add(nose);

  for (const dir of [-1, 1]) {
    const eyeGroup = new THREE.Group();
    eyeGroup.position.set(dir * 0.195, 0.025, 0.425);
    eyeGroup.rotation.y = dir * 0.24;
    eyeGroup.rotation.x = -0.04;

    const eyeball = new THREE.Mesh(new THREE.SphereGeometry(0.098, 20, 16), eyeDarkMat);
    eyeball.scale.set(0.92, 1.08, 0.62);
    eyeGroup.add(eyeball);

    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.086, 16, 12), eyeAmberMat);
    iris.position.set(0, -0.022, 0.022);
    iris.scale.set(0.84, 0.72, 0.48);
    eyeGroup.add(iris);

    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.056, 14, 12), eyeDarkMat);
    pupil.position.set(0, 0.004, 0.044);
    pupil.scale.set(0.88, 1.0, 0.42);
    eyeGroup.add(pupil);

    const spark1 = new THREE.Mesh(new THREE.SphereGeometry(0.027, 10, 8), eyeCatchMat);
    spark1.position.set(-0.025 * dir + 0.02, 0.036, 0.058);
    eyeGroup.add(spark1);

    const spark2 = new THREE.Mesh(new THREE.SphereGeometry(0.013, 8, 8), eyeCatchMat);
    spark2.position.set(0.022 * dir - 0.015, -0.032, 0.056);
    eyeGroup.add(spark2);

    headRig.add(eyeGroup);
  }

  const makeEarGeo = (w, h, depth, bevel) => {
    const s = new THREE.Shape();
    s.moveTo(-w * 0.52, -h * 0.15);
    s.quadraticCurveTo(-w * 0.44, h * 0.52, -w * 0.08, h * 0.88);
    s.quadraticCurveTo(0, h * 0.98, w * 0.08, h * 0.88);
    s.quadraticCurveTo(w * 0.44, h * 0.52, w * 0.52, -h * 0.15);
    s.quadraticCurveTo(0, -h * 0.25, -w * 0.52, -h * 0.15);
    const geo = new THREE.ExtrudeGeometry(s, {
      depth,
      bevelEnabled: true,
      bevelThickness: bevel,
      bevelSize: bevel,
      bevelSegments: 5,
      curveSegments: 16,
    });
    geo.translate(0, 0, -depth / 2);
    return geo;
  };
  const outerEarGeo = makeEarGeo(0.34, 0.34, 0.06, 0.045);
  const innerEarGeo = makeEarGeo(0.21, 0.22, 0.03, 0.02);

  for (const dir of [-1, 1]) {
    const earGroup = new THREE.Group();
    earGroup.position.set(dir * 0.32, 0.34, 0.02);
    earGroup.rotation.z = -dir * 0.34;
    earGroup.rotation.x = 0.08;
    earGroup.rotation.y = dir * 0.18;
    earGroup.add(new THREE.Mesh(outerEarGeo, furOrangeMat));
    const innerEar = new THREE.Mesh(innerEarGeo, earPinkMat);
    innerEar.position.set(0, 0.02, 0.056);
    earGroup.add(innerEar);
    headRig.add(earGroup);
  }

  const whiskerMat = new THREE.MeshBasicMaterial({ color: '#fff8ea' });
  for (const dir of [-1, 1]) {
    for (const [dy, tilt] of [
      [0.01, 0.06],
      [-0.045, -0.08],
    ]) {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(dir * 0.26, -0.07 + dy, 0.36),
        new THREE.Vector3(dir * 0.44, -0.06 + dy + tilt * 0.5, 0.34),
        new THREE.Vector3(dir * 0.58, -0.07 + dy + tilt, 0.26),
      ]);
      headRig.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 10, 0.008, 6, false), whiskerMat));
    }
  }

  const tailGroup = new THREE.Group();
  tailGroup.position.set(0, 0.34, -0.34);
  bodyRig.add(tailGroup);

  const tailCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0.06, 0.06, -0.26),
    new THREE.Vector3(0.16, 0.26, -0.44),
    new THREE.Vector3(0.12, 0.48, -0.46),
  ]);
  tailGroup.add(new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 22, 0.082, 12, false), furOrangeMat));
  const tailTip = new THREE.Mesh(new THREE.SphereGeometry(0.088, 12, 10), furCreamMat);
  tailTip.position.set(0.12, 0.48, -0.46);
  tailGroup.add(tailTip);
  for (const t of [0.35, 0.65]) {
    const pt = tailCurve.getPoint(t);
    const tan = tailCurve.getTangent(t);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.078, 0.018, 8, 16), furStripeMat);
    ring.position.copy(pt);
    ring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), tan);
    tailGroup.add(ring);
  }

  // Scale slightly so total height matches the original walking kitten (~1.72 units) nicely on the 45° map
  if (!seated) {
    root.scale.setScalar(0.92);
  }

  root.traverse(n => {
    if (n.isMesh) {
      n.castShadow = false;
      n.receiveShadow = false;
    }
  });

  let walkPhase = 0;
  let idleTime = 0;
  function animate({ moving = false, distance = 0, dt = 0, reducedMotion = false } = {}) {
    if (reducedMotion || seated) {
      bodyRig.position.y = 0;
      bodyRig.rotation.z = 0;
      headRig.rotation.z = 0;
      tailGroup.rotation.y = 0;
      arms[0].rotation.x = 0;
      arms[1].rotation.x = 0;
      legs[0].rotation.x = 0;
      legs[1].rotation.x = 0;
      return false;
    }
    const safeDt = Math.max(0, Math.min(0.1, dt));
    idleTime += safeDt;
    if (moving && distance > 1e-6) {
      walkPhase += Math.max(safeDt * 9.5, distance * 3.4);
      const s = Math.sin(walkPhase);
      const bounce = Math.abs(Math.sin(walkPhase)) * 0.085;
      bodyRig.position.y = bounce;
      bodyRig.rotation.z = s * 0.055;
      headRig.rotation.z = -s * 0.04;
      headRig.rotation.x = 0.04 + Math.abs(s) * 0.03;
      arms[0].rotation.x = s * 0.42;
      arms[1].rotation.x = -s * 0.42;
      legs[0].rotation.x = -s * 0.55;
      legs[1].rotation.x = s * 0.55;
      tailGroup.rotation.y = Math.sin(walkPhase * 1.1) * 0.34;
      return true;
    }
    // Gentle idle breathing & tail sway
    const ease = Math.min(1, safeDt * 10);
    bodyRig.position.y += (Math.sin(idleTime * 2.2) * 0.015 - bodyRig.position.y) * ease;
    bodyRig.rotation.z *= 1 - ease;
    headRig.rotation.z += (Math.sin(idleTime * 1.3) * 0.025 - headRig.rotation.z) * ease;
    headRig.rotation.x *= 1 - ease;
    arms[0].rotation.x *= 1 - ease;
    arms[1].rotation.x *= 1 - ease;
    legs[0].rotation.x *= 1 - ease;
    legs[1].rotation.x *= 1 - ease;
    tailGroup.rotation.y = Math.sin(idleTime * 2.4) * 0.18;
    return true;
  }

  return { root, bodyRig, headRig, tailGroup, arms, legs, animate };
}

export function createStorybookBoatV2(THREE) {
  const root = new THREE.Group();
  root.name = 'storybook-wooden-boat-v2';

  const body = new THREE.Group();
  root.add(body);

  const outerWoodTex = createWoodPlankTexture(THREE, { baseA: '#b87239', baseB: '#8f4f22', seam: '#49250e' });
  const deckWoodTex = createWoodPlankTexture(THREE, { baseA: '#deb074', baseB: '#c59052', seam: '#6f421d' });
  const canopyTex = createCanopyTexture(THREE);

  const outerHullMat = new THREE.MeshStandardMaterial({ map: outerWoodTex, roughness: 0.72, metalness: 0.04, side: THREE.DoubleSide });
  const innerHullMat = new THREE.MeshStandardMaterial({ map: deckWoodTex, roughness: 0.8, metalness: 0.02, side: THREE.DoubleSide });
  const darkTimberMat = new THREE.MeshStandardMaterial({ color: '#6e3c1b', roughness: 0.78, metalness: 0.05 });
  const tealTrimMat = new THREE.MeshStandardMaterial({ color: '#2c7a71', roughness: 0.56, metalness: 0.08 });
  const goldTrimMat = new THREE.MeshStandardMaterial({ color: '#e8b648', roughness: 0.36, metalness: 0.55 });
  const canopyMat = new THREE.MeshStandardMaterial({ map: canopyTex, roughness: 0.86, metalness: 0.0, side: THREE.DoubleSide });
  const cushionMat = new THREE.MeshStandardMaterial({ color: '#d45838', roughness: 0.84, metalness: 0.0 });
  const ropeMat = new THREE.MeshStandardMaterial({ color: '#d9bf8c', roughness: 0.92, metalness: 0.0 });
  const lanternGlowMat = new THREE.MeshStandardMaterial({
    color: '#ffefc2',
    emissive: new THREE.Color('#ffae34'),
    emissiveIntensity: 1.9,
    roughness: 0.18,
  });

  const sections = [
    [-1.78, 0.5, 0.14],
    [-1.56, 0.72, 0.09],
    [-1.08, 0.86, 0.03],
    [-0.36, 0.92, 0.0],
    [0.42, 0.85, 0.02],
    [1.1, 0.64, 0.09],
    [1.62, 0.32, 0.2],
    [2.02, 0.03, 0.34],
  ];
  const ringProfile = (w, lift) => [
    [-w * 0.22, 0.04],
    [w * 0.22, 0.04],
    [w * 0.84, 0.26 + lift * 0.25],
    [w * 1.02, 0.68 + lift],
    [w * 0.92, 0.74 + lift],
    [w * 0.78, 0.56 + lift * 0.75],
    [w * 0.48, 0.3 + lift * 0.15],
    [-w * 0.48, 0.3 + lift * 0.15],
    [-w * 0.78, 0.56 + lift * 0.75],
    [-w * 0.92, 0.74 + lift],
    [-w * 1.02, 0.68 + lift],
    [-w * 0.84, 0.26 + lift * 0.25],
  ];

  const verts = [];
  const uvs = [];
  const idxOuter = [];
  const idxInner = [];
  const rLen = 12;
  sections.forEach(([z, w, lift], sIdx) => {
    const u = sIdx / (sections.length - 1);
    ringProfile(w, lift).forEach(([x, y], i) => {
      verts.push(x, y, z);
      uvs.push(u * 2.2, i / rLen);
    });
  });

  for (let s = 1; s < sections.length; s++) {
    for (let i = 0; i < rLen; i++) {
      const j = (i + 1) % rLen;
      const a = (s - 1) * rLen + i;
      const b = (s - 1) * rLen + j;
      const c = s * rLen + j;
      const d = s * rLen + i;
      const target = i >= 4 && i <= 8 ? idxInner : idxOuter;
      target.push(a, b, d, b, c, d);
    }
  }
  for (const side of [0, sections.length - 1]) {
    for (let i = 1; i < rLen - 1; i++) {
      const a = side * rLen;
      const b = a + i;
      const c = b + 1;
      idxOuter.push(...(side === 0 ? [a, c, b] : [a, b, c]));
    }
  }

  const hullGeo = new THREE.BufferGeometry();
  hullGeo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  hullGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  hullGeo.setIndex([...idxOuter, ...idxInner]);
  hullGeo.computeVertexNormals();
  hullGeo.addGroup(0, idxOuter.length, 0);
  hullGeo.addGroup(idxOuter.length, idxInner.length, 1);
  body.add(new THREE.Mesh(hullGeo, [outerHullMat, innerHullMat]));

  const addRail = (points, radius, mat) => {
    const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
    body.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 32, radius, 8, false), mat));
  };
  for (const sign of [-1, 1]) {
    addRail(sections.map(([z, w, lift]) => [sign * w * 0.98, 0.72 + lift, z]), 0.058, tealTrimMat);
    addRail(sections.map(([z, w, lift]) => [sign * w * 1.03, 0.57 + lift * 0.8, z]), 0.024, goldTrimMat);
  }

  const bowCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.42, 1.85),
    new THREE.Vector3(0, 0.96, 2.04),
    new THREE.Vector3(0, 1.32, 2.18),
    new THREE.Vector3(0, 1.38, 2.34),
  ]);
  body.add(new THREE.Mesh(new THREE.TubeGeometry(bowCurve, 18, 0.052, 10, false), darkTimberMat));
  const bowFinial = new THREE.Mesh(new THREE.SphereGeometry(0.085, 14, 12), goldTrimMat);
  bowFinial.position.set(0, 1.38, 2.36);
  body.add(bowFinial);

  const lanternGroup = new THREE.Group();
  lanternGroup.position.set(0, 1.15, 2.28);
  body.add(lanternGroup);
  const lanternHook = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.2, 8), goldTrimMat);
  lanternHook.position.y = 0.14;
  lanternGroup.add(lanternHook);
  const lanternRoof = new THREE.Mesh(new THREE.ConeGeometry(0.145, 0.11, 6), darkTimberMat);
  lanternRoof.position.y = 0.09;
  lanternGroup.add(lanternRoof);
  const lanternGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.092, 0.082, 0.17, 6), lanternGlowMat);
  lanternGlass.position.y = -0.02;
  lanternGroup.add(lanternGlass);
  const lanternBase = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.095, 0.045, 6), goldTrimMat);
  lanternBase.position.y = -0.12;
  lanternGroup.add(lanternBase);
  const lanternLight = new THREE.PointLight('#ffbb55', 2.2, 5.2, 1.8);
  lanternLight.position.set(0, -0.02, 0);
  lanternGroup.add(lanternLight);

  for (const rz of [-1.25, -0.7, -0.15, 0.4, 0.95]) {
    const w = rz < 0 ? 0.78 : rz < 0.6 ? 0.74 : 0.56;
    const ribCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-w, 0.64, rz),
      new THREE.Vector3(-w * 0.75, 0.34, rz),
      new THREE.Vector3(0, 0.31, rz),
      new THREE.Vector3(w * 0.75, 0.34, rz),
      new THREE.Vector3(w, 0.64, rz),
    ]);
    body.add(new THREE.Mesh(new THREE.TubeGeometry(ribCurve, 14, 0.028, 6, false), darkTimberMat));
  }

  for (const dx of [-0.28, -0.14, 0, 0.14, 0.28]) {
    const board = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.024, 2.45), innerHullMat);
    board.position.set(dx, 0.32, -0.12);
    body.add(board);
  }

  const midBench = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.085, 0.36), innerHullMat);
  midBench.position.set(0, 0.56, 0.08);
  body.add(midBench);

  const seatCushion = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.09, 0.32), cushionMat);
  seatCushion.position.set(0, 0.63, 0.08);
  body.add(seatCushion);

  const sternBench = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.085, 0.34), innerHullMat);
  sternBench.position.set(0, 0.6, -1.24);
  body.add(sternBench);

  const bowDeck = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.08, 0.56), innerHullMat);
  bowDeck.position.set(0, 0.64, 1.3);
  body.add(bowDeck);

  for (let r = 0; r < 3; r++) {
    const coil = new THREE.Mesh(new THREE.TorusGeometry(0.11 + r * 0.036, 0.022, 8, 18), ropeMat);
    coil.rotation.x = Math.PI / 2;
    coil.position.set(-0.18, 0.7, 1.24);
    body.add(coil);
  }

  const canopyGroup = new THREE.Group();
  canopyGroup.position.set(0, 0, -0.92);
  body.add(canopyGroup);

  for (const sx of [-0.74, 0.74]) {
    for (const sz of [-0.46, 0.44]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.03, 0.76, 8), darkTimberMat);
      post.position.set(sx, 1.04, sz);
      canopyGroup.add(post);
    }
  }

  const archGeo = new THREE.CylinderGeometry(0.86, 0.86, 1.08, 24, 1, true, Math.PI - Math.PI * 0.36, Math.PI * 0.72);
  archGeo.rotateX(Math.PI / 2);
  const archRoof = new THREE.Mesh(archGeo, canopyMat);
  archRoof.position.set(0, 0.96, -0.01);
  archRoof.scale.set(1.03, 0.85, 1.0);
  canopyGroup.add(archRoof);

  for (const sz of [-0.52, 0, 0.52]) {
    const pts = [];
    for (let i = 0; i <= 12; i++) {
      const a = -Math.PI * 0.36 + (Math.PI * 0.72 * i) / 12;
      pts.push(new THREE.Vector3(Math.sin(a) * 0.87, 0.96 + Math.cos(a) * 0.725, sz));
    }
    canopyGroup.add(
      new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.022, 6, false), darkTimberMat),
    );
  }

  const oarShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 1.55, 8), darkTimberMat);
  oarShaft.position.set(0.42, 0.76, -1.65);
  oarShaft.rotation.x = 0.85;
  oarShaft.rotation.z = -0.18;
  body.add(oarShaft);
  const oarBlade = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.028, 0.46), tealTrimMat);
  oarBlade.position.set(0.51, 0.24, -2.26);
  oarBlade.rotation.x = 0.72;
  body.add(oarBlade);

  const passenger = createStorybookKittenV2(THREE, { seated: true });
  passenger.root.scale.setScalar(0.68);
  passenger.root.position.set(0, 0.58, 0.08);
  body.add(passenger.root);

  root.traverse(n => {
    if (n.isMesh) {
      n.castShadow = false;
      n.receiveShadow = false;
    }
  });

  let elapsed = 0;
  let lastYaw = 0;
  function update({ position, yaw = lastYaw, dt = 0, reducedMotion = false, paused = false } = {}) {
    if (position) root.position.set(position.x, position.y ?? 0, position.z);
    if (Number.isFinite(yaw)) {
      root.rotation.y = yaw;
      lastYaw = yaw;
    }
    if (!paused && !reducedMotion) elapsed += Math.max(0, Math.min(0.1, dt));
    body.position.y = reducedMotion ? 0 : Math.sin(elapsed * 2.05) * 0.022;
    body.rotation.z = reducedMotion ? 0 : Math.sin(elapsed * 1.55) * 0.012;
    body.rotation.x = reducedMotion ? 0 : Math.sin(elapsed * 1.81) * 0.009;
    lanternGroup.rotation.z = reducedMotion ? 0 : Math.sin(elapsed * 2.7) * 0.06;
    return true;
  }

  return { root, body, passenger, update };
}

function createDharmaWheelMesh(THREE, radius, thickness, mats) {
  const wheel = new THREE.Group();
  const rim = new THREE.Mesh(new THREE.TorusGeometry(radius, thickness * 0.9, 12, 36), mats.darkWood);
  rim.rotation.y = Math.PI / 2;
  wheel.add(rim);

  const tire = new THREE.Mesh(new THREE.TorusGeometry(radius + thickness * 0.45, thickness * 0.36, 10, 36), mats.gold);
  tire.rotation.y = Math.PI / 2;
  wheel.add(tire);

  const innerRing = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.74, thickness * 0.24, 8, 28), mats.gold);
  innerRing.rotation.y = Math.PI / 2;
  wheel.add(innerRing);

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const spoke = new THREE.Mesh(new THREE.CylinderGeometry(thickness * 0.28, thickness * 0.38, radius * 1.88, 8), mats.warmWood);
    spoke.rotation.x = a;
    wheel.add(spoke);

    const finial = new THREE.Mesh(new THREE.SphereGeometry(thickness * 0.52, 10, 8), mats.gold);
    finial.position.set(0, Math.cos(a) * (radius + thickness * 0.95), Math.sin(a) * (radius + thickness * 0.95));
    wheel.add(finial);
  }

  const hub = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.24, radius * 0.26, thickness * 2.5, 16), mats.teal);
  hub.rotation.z = Math.PI / 2;
  wheel.add(hub);

  const capOuter = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.16, 12, 10), mats.gold);
  capOuter.scale.set(0.6, 1, 1);
  capOuter.position.x = thickness * 1.15;
  wheel.add(capOuter);

  const capInner = capOuter.clone();
  capInner.position.x = -thickness * 1.15;
  wheel.add(capInner);

  return wheel;
}

export function createStorybookChariotV2(THREE) {
  const root = new THREE.Group();
  root.name = 'storybook-dharma-chariot-v2';

  const body = new THREE.Group();
  root.add(body);

  const outerWoodTex = createWoodPlankTexture(THREE, { baseA: '#c27a3f', baseB: '#975424', seam: '#4d270e' });
  const deckWoodTex = createWoodPlankTexture(THREE, { baseA: '#e2b67a', baseB: '#ca9658', seam: '#73451f' });
  const canopyTex = createCanopyTexture(THREE);

  const mats = {
    outerWood: new THREE.MeshStandardMaterial({ map: outerWoodTex, roughness: 0.72, metalness: 0.04 }),
    deckWood: new THREE.MeshStandardMaterial({ map: deckWoodTex, roughness: 0.8, metalness: 0.02 }),
    warmWood: new THREE.MeshStandardMaterial({ color: '#b46b32', roughness: 0.74, metalness: 0.05 }),
    darkWood: new THREE.MeshStandardMaterial({ color: '#6b3919', roughness: 0.76, metalness: 0.05 }),
    teal: new THREE.MeshStandardMaterial({ color: '#2b7d73', roughness: 0.54, metalness: 0.08 }),
    gold: new THREE.MeshStandardMaterial({ color: '#ecba49', roughness: 0.34, metalness: 0.56 }),
    cushion: new THREE.MeshStandardMaterial({ color: '#d85c3a', roughness: 0.84, metalness: 0.0 }),
    canopy: new THREE.MeshStandardMaterial({ map: canopyTex, roughness: 0.86, metalness: 0.0, side: THREE.DoubleSide }),
    lanternGlow: new THREE.MeshStandardMaterial({
      color: '#fff1c8',
      emissive: new THREE.Color('#ffad32'),
      emissiveIntensity: 1.9,
      roughness: 0.18,
    }),
    pennant: new THREE.MeshStandardMaterial({ color: '#f4c855', roughness: 0.7, side: THREE.DoubleSide }),
  };

  // --- Chassis, Axle & Rolling Eight-Spoke Dharma Wheels (ground contact y = 0) ---
  const wheelR = 0.56;
  const axle = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 1.66, 12), mats.darkWood);
  axle.rotation.z = Math.PI / 2;
  axle.position.set(0, wheelR, -0.06);
  root.add(axle);

  const wheelL = createDharmaWheelMesh(THREE, wheelR, 0.052, mats);
  wheelL.position.set(-0.79, wheelR, -0.06);
  root.add(wheelL);

  const wheelRMesh = createDharmaWheelMesh(THREE, wheelR, 0.052, mats);
  wheelRMesh.position.set(0.79, wheelR, -0.06);
  wheelRMesh.rotation.y = Math.PI;
  root.add(wheelRMesh);

  const frontR = 0.25;
  const frontWheel = createDharmaWheelMesh(THREE, frontR, 0.032, mats);
  frontWheel.position.set(0, frontR, 0.96);
  root.add(frontWheel);

  for (const s of [-1, 1]) {
    const fork = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.024, 0.38, 8), mats.darkWood);
    fork.position.set(s * 0.09, 0.4, 0.94);
    fork.rotation.x = -0.14;
    body.add(fork);
  }

  // --- Carriage Floor & Storybook Timber Tub ---
  const floor = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.1, 1.88), mats.deckWood);
  floor.position.set(0, 0.56, 0.02);
  body.add(floor);

  for (const bz of [-0.62, 0.0, 0.64]) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.075, 0.1), mats.darkWood);
    beam.position.set(0, 0.49, bz);
    body.add(beam);
  }

  for (const s of [-1, 1]) {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.42, 1.56), mats.outerWood);
    wall.position.set(s * 0.56, 0.8, -0.06);
    wall.rotation.z = s * -0.08;
    body.add(wall);

    const railCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(s * 0.6, 1.04, -0.84),
      new THREE.Vector3(s * 0.6, 1.0, -0.2),
      new THREE.Vector3(s * 0.58, 0.96, 0.46),
      new THREE.Vector3(s * 0.48, 1.08, 0.88),
    ]);
    body.add(new THREE.Mesh(new THREE.TubeGeometry(railCurve, 22, 0.044, 8, false), mats.teal));

    const goldCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(s * 0.62, 0.88, -0.82),
      new THREE.Vector3(s * 0.61, 0.85, 0.0),
      new THREE.Vector3(s * 0.55, 0.88, 0.8),
    ]);
    body.add(new THREE.Mesh(new THREE.TubeGeometry(goldCurve, 18, 0.018, 6, false), mats.gold));

    const fenderPts = [];
    for (let i = 0; i <= 14; i++) {
      const a = -Math.PI * 0.34 + (Math.PI * 0.68 * i) / 14;
      fenderPts.push(new THREE.Vector3(s * 0.78, wheelR + Math.cos(a) * (wheelR + 0.13), -0.06 + Math.sin(a) * (wheelR + 0.13)));
    }
    body.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(fenderPts), 18, 0.042, 8, false), mats.darkWood));
  }

  const frontDash = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.52, 0.1), mats.outerWood);
  frontDash.position.set(0, 0.86, 0.84);
  frontDash.rotation.x = 0.24;
  body.add(frontDash);

  const dashTopBar = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 1.04, 10), mats.teal);
  dashTopBar.rotation.z = Math.PI / 2;
  dashTopBar.position.set(0, 1.11, 0.9);
  body.add(dashTopBar);

  const handleCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.28, 1.1, 0.82),
    new THREE.Vector3(-0.22, 1.18, 0.62),
    new THREE.Vector3(0.0, 1.21, 0.56),
    new THREE.Vector3(0.22, 1.18, 0.62),
    new THREE.Vector3(0.28, 1.1, 0.82),
  ]);
  body.add(new THREE.Mesh(new THREE.TubeGeometry(handleCurve, 18, 0.022, 8, false), mats.gold));

  const backWall = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.58, 0.1), mats.outerWood);
  backWall.position.set(0, 0.9, -0.82);
  backWall.rotation.x = -0.14;
  body.add(backWall);

  const backTrim = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 1.22, 10), mats.teal);
  backTrim.rotation.z = Math.PI / 2;
  backTrim.position.set(0, 1.18, -0.86);
  body.add(backTrim);

  const crest = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.022, 8, 18), mats.gold);
  crest.position.set(0, 0.88, 0.92);
  crest.rotation.x = 0.24;
  body.add(crest);
  const crestDot = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 8), mats.gold);
  crestDot.position.set(0, 0.88, 0.93);
  body.add(crestDot);

  const bench = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.11, 0.54), mats.deckWood);
  bench.position.set(0, 0.72, -0.24);
  body.add(bench);

  const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.11, 0.48), mats.cushion);
  cushion.position.set(0, 0.82, -0.24);
  body.add(cushion);

  const backCushion = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.34, 0.11), mats.cushion);
  backCushion.position.set(0, 1.02, -0.56);
  backCushion.rotation.x = -0.16;
  body.add(backCushion);

  // --- Front Warm Glowing Lantern ---
  const armCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.96, 0.88),
    new THREE.Vector3(0, 1.38, 1.06),
    new THREE.Vector3(0, 1.62, 1.22),
    new THREE.Vector3(0, 1.6, 1.38),
  ]);
  body.add(new THREE.Mesh(new THREE.TubeGeometry(armCurve, 18, 0.036, 10, false), mats.darkWood));
  const armFinial = new THREE.Mesh(new THREE.SphereGeometry(0.062, 12, 10), mats.gold);
  armFinial.position.set(0, 1.6, 1.4);
  body.add(armFinial);

  const lanternGroup = new THREE.Group();
  lanternGroup.position.set(0, 1.38, 1.34);
  body.add(lanternGroup);
  const hook = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.22, 8), mats.gold);
  hook.position.y = 0.14;
  lanternGroup.add(hook);
  const lRoof = new THREE.Mesh(new THREE.ConeGeometry(0.145, 0.11, 6), mats.darkWood);
  lRoof.position.y = 0.09;
  lanternGroup.add(lRoof);
  const lGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.092, 0.082, 0.18, 6), mats.lanternGlow);
  lGlass.position.y = -0.02;
  lanternGroup.add(lGlass);
  const lBase = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.09, 0.042, 6), mats.gold);
  lBase.position.y = -0.125;
  lanternGroup.add(lBase);
  const lLight = new THREE.PointLight('#ffbb55', 2.4, 5.2, 1.8);
  lLight.position.set(0, -0.02, 0);
  lanternGroup.add(lLight);

  // --- Rear Open Canopy & Fluttering Golden Pennant ---
  const canopyGroup = new THREE.Group();
  canopyGroup.position.set(0, 0.36, -0.58);
  body.add(canopyGroup);
  for (const sx of [-0.54, 0.54]) {
    for (const sz of [-0.26, 0.24]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 1.12, 8), mats.darkWood);
      post.position.set(sx, 1.28, sz);
      canopyGroup.add(post);
    }
  }
  const archGeo = new THREE.CylinderGeometry(0.64, 0.64, 0.66, 22, 1, true, Math.PI - Math.PI * 0.36, Math.PI * 0.72);
  archGeo.rotateX(Math.PI / 2);
  const archRoof = new THREE.Mesh(archGeo, mats.canopy);
  archRoof.position.set(0, 1.44, -0.01);
  archRoof.scale.set(1.04, 0.72, 1.0);
  canopyGroup.add(archRoof);

  for (const sz of [-0.32, 0.3]) {
    const pts = [];
    for (let i = 0; i <= 12; i++) {
      const a = -Math.PI * 0.36 + (Math.PI * 0.72 * i) / 12;
      pts.push(new THREE.Vector3(Math.sin(a) * 0.66, 1.44 + Math.cos(a) * 0.47, sz));
    }
    canopyGroup.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.022, 6, false), mats.darkWood));
  }

  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.018, 0.36, 8), mats.gold);
  pole.position.set(0, 2.04, -0.26);
  canopyGroup.add(pole);
  const poleTop = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 8), mats.gold);
  poleTop.position.set(0, 2.22, -0.26);
  canopyGroup.add(poleTop);

  const flagShape = new THREE.Shape();
  flagShape.moveTo(0, 0.09);
  flagShape.quadraticCurveTo(-0.22, 0.07, -0.44, 0.02);
  flagShape.lineTo(-0.36, -0.02);
  flagShape.lineTo(-0.44, -0.08);
  flagShape.quadraticCurveTo(-0.22, -0.05, 0, -0.09);
  flagShape.closePath();
  const flagGeo = new THREE.ShapeGeometry(flagShape);
  flagGeo.rotateY(Math.PI / 2);
  const flagMesh = new THREE.Mesh(flagGeo, mats.pennant);
  flagMesh.position.set(0, 2.13, -0.27);
  canopyGroup.add(flagMesh);

  // --- Seated Storybook Kitten Driver ---
  const passenger = createStorybookKittenV2(THREE, { seated: true });
  passenger.root.scale.setScalar(0.68);
  passenger.root.position.set(0, 0.74, -0.14);
  body.add(passenger.root);

  root.traverse(n => {
    if (n.isMesh) {
      n.castShadow = false;
      n.receiveShadow = false;
    }
  });

  let elapsed = 0;
  let wheelAngle = 0;
  let frontAngle = 0;
  let rollPhase = 0;
  let lastYaw = 0;

  function update({ position, yaw = lastYaw, moving = false, distance = 0, dt = 0, reducedMotion = false, paused = false } = {}) {
    if (position) root.position.set(position.x, position.y ?? 0, position.z);
    if (Number.isFinite(yaw)) {
      root.rotation.y = yaw;
      lastYaw = yaw;
    }
    const safeDt = paused ? 0 : Math.max(0, Math.min(0.1, dt));
    if (!reducedMotion) elapsed += safeDt;

    if (moving && distance > 1e-6 && !reducedMotion) {
      // Exact rolling rotation: forward +Z rolls wheels around +X (right wheel has rotation.y = PI so -X)
      const stepDist = distance * 1.15;
      wheelAngle += stepDist / wheelR;
      frontAngle += stepDist / frontR;
      rollPhase += Math.max(safeDt * 12, distance * 4.2);

      wheelL.rotation.x = wheelAngle;
      wheelRMesh.rotation.x = -wheelAngle;
      frontWheel.rotation.x = frontAngle;

      body.position.y = Math.abs(Math.sin(rollPhase)) * 0.042;
      body.rotation.z = Math.sin(rollPhase * 0.5) * 0.02;
      body.rotation.x = -0.025 + Math.sin(rollPhase) * 0.012;
      lanternGroup.rotation.x = -0.14 + Math.sin(rollPhase * 1.1) * 0.09;
      lanternGroup.rotation.z = Math.sin(rollPhase * 0.7) * 0.08;
      flagMesh.rotation.y = Math.sin(elapsed * 11.5) * 0.24;
    } else if (reducedMotion) {
      body.position.y = 0;
      body.rotation.z = 0;
      body.rotation.x = 0;
      lanternGroup.rotation.x = 0;
      lanternGroup.rotation.z = 0;
      flagMesh.rotation.y = 0;
    } else {
      const ease = Math.min(1, safeDt * 10);
      body.position.y += (Math.sin(elapsed * 2.1) * 0.008 - body.position.y) * ease;
      body.rotation.z *= 1 - ease;
      body.rotation.x *= 1 - ease;
      lanternGroup.rotation.x *= 1 - ease;
      lanternGroup.rotation.z = Math.sin(elapsed * 2.4) * 0.05;
      flagMesh.rotation.y = Math.sin(elapsed * 3.8) * 0.08;
    }

    return true;
  }

  return { root, body, passenger, wheelL, wheelRMesh, frontWheel, lanternGroup, flagMesh, update };
}

