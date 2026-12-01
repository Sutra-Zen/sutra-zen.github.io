// Articulates the approved traveller instance. Geometry, UVs, face paint and
// materials are shared unchanged; extra compensated pivots are neutral at rest.
const TAU = Math.PI * 2;
const clamp = (n, low = 0, high = 1) => Math.max(low, Math.min(high, n));
const fraction = n => ((n % 1) + 1) % 1;
const ease = n => n * n * (3 - 2 * n);

/** One full stride is two alternating footsteps, measured in travelled units.
 * Stance moves backward at exactly one unit per travelled unit. Only swing
 * lifts the sole; there is always at least one planted foot (62% stance). */
export function sampleWalkingPose(distance, { strideLength = 1.65, lift = .22, weight = 1 } = {}) {
  const phase = fraction(distance / strideLength + .31), strength = clamp(weight);
  const stance = .62, reach = strideLength * stance / 2;
  const feet = [-1, 1].map((side, index) => {
    const at = fraction(phase + index * .5), contact = at < stance;
    let z, y = 0, pitch = 0, x = 0;
    if (contact) z = reach - strideLength * at;
    else {
      const t = (at - stance) / (1 - stance), arc = Math.sin(Math.PI * t);
      // Cubic Hermite endpoints retain the stance velocity at toe-off/landing.
      const tangent = -strideLength * (1 - stance), t2 = t * t, t3 = t2 * t;
      z = (2 * t3 - 3 * t2 + 1) * -reach + (t3 - 2 * t2 + t) * tangent
        + (-2 * t3 + 3 * t2) * reach + (t3 - t2) * tangent;
      y = lift * arc * arc;
      pitch = -.26 * Math.sin(TAU * t) * arc;
      x = side * .035 * arc * arc;
    }
    return { side, phase: at, contact, x: x * strength, y: y * strength, z: z * strength, pitch: pitch * strength };
  });
  const wave = Math.sin(phase * TAU), bounce = Math.sin(phase * TAU * 2);
  return { distance, phase, weight: strength, feet,
    bob: (.018 + .018 * bounce) * strength,
    lean: .032 * strength, sway: .023 * wave * strength,
    armSwing: .16 * wave * strength, robeTwist: .025 * wave * strength,
    headNod: .012 * bounce * strength, earTip: .018 * wave * strength,
    tailSwing: .075 * Math.sin(phase * TAU - .7) * strength };
}

/** Apply a sampled pose to this module's rig. Other owners may keep animating
 * kitten-head-pose.rotation and the original ear yaw independently. */
export function applyWalkingPose(rig, pose) {
  const { body, robe, arms, head, ears, tail, feet } = rig;
  body.position.y = body.userData.restY + pose.bob;
  body.rotation.set(pose.lean, 0, pose.sway);
  robe.rotation.set(-pose.lean * .30, pose.robeTwist, -pose.sway * .2);
  arms.forEach((arm, index) => {
    const sign = index ? 1 : -1;
    arm.rotation.set(sign * pose.armSwing, 0, sign * .012 * pose.weight);
  });
  if (head) head.rotation.set(-pose.lean * .6 + pose.headNod, -pose.robeTwist * .35, -pose.sway * .7);
  ears.forEach((ear, index) => ear.rotation.set((index ? 1 : -1) * pose.earTip, 0, pose.earTip * .35));
  if (tail) tail.rotation.set(pose.headNod * 2, pose.tailSwing, pose.sway * .75);
  feet.forEach((foot, index) => {
    const p = pose.feet[index];
    foot.pivot.position.copy(foot.rest).add(foot.offset.set(p.x, p.y, p.z));
    foot.pivot.rotation.set(p.pitch, 0, 0);
  });
}

/** Create once after applyArtCharacters, before animated-shadow proxies.
 * update receives actual successful travel distance, never attempted input.
 * dt is seconds. Call after animateHead and before shadow/main rendering.
 * lockFeet adds world-space stance locking for a physically moving 3D root;
 * leave it false for a fixed 3D model projected over a moving 2.5D background. */
export function createWalkCycle(THREE, { kitten, strideLength = 1.65, lift = .22, lockFeet = false } = {}) {
  if (!THREE || !kitten?.isObject3D) throw Error('Walking requires the existing robed kitten.');
  if (!Number.isFinite(strideLength) || !(strideLength > 0) || !Number.isFinite(lift) || !(lift >= 0)) throw Error('Walking stride and lift must be finite positive dimensions.');
  if (kitten.userData.walkCycleRig) throw Error('This traveller already has a walk-cycle rig.');
  const nodes = [];
  kitten.traverse(node => { if (node.isMesh) nodes.push(node); });
  const named = name => nodes.filter(node => node.name === name);
  const soleMeshes = named('small tapered bare foot');
  if (soleMeshes.length !== 2) throw Error('The approved traveller must have exactly two bare feet.');
  kitten.updateWorldMatrix(true, true);
  const inverse = kitten.matrixWorld.clone().invert(), point = new THREE.Vector3();
  function center(node) {
    node.geometry.computeBoundingBox();
    return node.geometry.boundingBox.getCenter(new THREE.Vector3()).applyMatrix4(node.matrixWorld).applyMatrix4(inverse);
  }
  const sideOf = node => center(node).x < 0 ? -1 : 1;
  function pivot(parent, name, position, parts) {
    const group = new THREE.Group(); group.name = name; group.position.copy(position); parent.add(group);
    for (const part of parts) {
      if (part.parent !== parent) throw Error('Walk pivot expected siblings: ' + part.name);
      parent.remove(part); group.add(part); part.position.sub(position);
    }
    return group;
  }
  const footParts = new Set([...soleMeshes, ...named('rounded toe crease')]);
  const body = pivot(kitten, 'walking-body-pivot', new THREE.Vector3(0, .72, 0), kitten.children.filter(node => !footParts.has(node)));
  body.userData.restY = body.position.y;
  const feet = [-1, 1].map(side => {
    const mesh = soleMeshes.find(node => sideOf(node) === side), at = center(mesh);
    const parts = [...footParts].filter(node => sideOf(node) === side);
    const group = pivot(kitten, side < 0 ? 'walking-left-foot' : 'walking-right-foot', at, parts);
    return { side, pivot: group, rest: at.clone(), offset: new THREE.Vector3(),
      anchor: new THREE.Vector3(), hasAnchor: false, wasContact: false, worldYaw: 0 };
  });
  const bodyLocal = (x, y, z) => new THREE.Vector3(x, y - body.userData.restY, z);
  const arms = [-1, 1].map(side => pivot(body, side < 0 ? 'walking-left-arm' : 'walking-right-arm', bodyLocal(side * .23, 1.18, .01),
    [...named('soft tapered robe sleeve'), ...named('gently folded paw'), ...named('fine paw crease')].filter(node => sideOf(node) === side)));
  const robeNames = ['continuous folded golden robe', 'ivory inner V collar', 'overlapping diagonal robe lapel', 'underlapping robe collar', 'stitched lapel edge'];
  const robe = pivot(body, 'walking-robe-pivot', bodyLocal(0, .65, 0), robeNames.flatMap(named));
  const originalHead = kitten.getObjectByName('kitten-head-pose');
  const head = originalHead ? pivot(body, 'walking-head-counterbalance', originalHead.position.clone(), [originalHead]) : null;
  const ears = ['kitten-ear-left', 'kitten-ear-right'].map(name => {
    const ear = kitten.getObjectByName(name);
    return ear ? pivot(ear.parent, 'walking-' + name, ear.position.clone(), [ear]) : null;
  }).filter(Boolean);
  const originalTail = named('curved tapering ringed tail')[0];
  const tail = originalTail ? pivot(body, 'walking-tail-pivot', bodyLocal(.22, .36, -.235), [originalTail]) : null;
  const rig = { body, robe, arms, head, ears, tail, feet };
  let totalDistance = 0, weight = 0, frames = 0, moving = false, lastPose = sampleWalkingPose(0, { strideLength, lift, weight: 0 });
  const previousRoot = kitten.position.clone(), localAnchor = new THREE.Vector3();
  kitten.userData.walkCycleRig = { version: 1, strideLength, lift, footNames: feet.map(foot => foot.pivot.name), lockFeet };

  function unlock() { for (const foot of feet) foot.hasAnchor = foot.wasContact = false; }
  function plantFeet(pose) {
    if (!lockFeet || pose.weight < .999) { unlock(); return; }
    kitten.updateWorldMatrix(true, true);
    const yaw = kitten.rotation.y;
    feet.forEach((foot, index) => {
      const p = pose.feet[index];
      if (p.contact) {
        if (!foot.hasAnchor || !foot.wasContact) {
          foot.anchor.copy(foot.pivot.position); kitten.localToWorld(foot.anchor);
          foot.hasAnchor = true; foot.worldYaw = yaw;
        }
        localAnchor.copy(foot.anchor); kitten.worldToLocal(localAnchor);
        // A deliberate teleport/turn beyond leg reach starts a fresh contact;
        // it does not drag an ankle across the map or advance a fake stride.
        if (Math.hypot(localAnchor.x - foot.rest.x, localAnchor.z - foot.rest.z) <= strideLength * .8) {
          foot.pivot.position.copy(localAnchor); foot.pivot.rotation.y = foot.worldYaw - yaw;
        } else foot.hasAnchor = false;
      } else foot.hasAnchor = false;
      foot.wasContact = p.contact;
    });
  }
  function drawPose() {
    lastPose = sampleWalkingPose(totalDistance, { strideLength, lift, weight });
    applyWalkingPose(rig, lastPose); plantFeet(lastPose); frames++;
  }
  function update({ distance = 0, moving: requested = distance > 0, dt = 1 / 60 } = {}) {
    const travelled = Number.isFinite(distance) ? Math.max(0, distance) : 0;
    const seconds = clamp(Number.isFinite(dt) ? dt : 1 / 60, 0, .1);
    moving = Boolean(requested && travelled > 1e-8);
    const wasWeight = weight;
    if (moving) {
      totalDistance += travelled;
      weight = Math.min(1, weight + seconds / .09);
    } else weight = Math.max(0, weight - seconds / .14);
    if (!moving && weight === 0) {
      // Exact assignment, rather than repeated lerp, prevents neutral drift.
      if (wasWeight !== 0) { unlock(); drawPose(); }
      previousRoot.copy(kitten.position);
      return wasWeight !== 0;
    }
    // Root relocation while stopped is a map placement, not a walking stride.
    if (previousRoot.distanceToSquared(kitten.position) > strideLength * strideLength * 4) unlock();
    previousRoot.copy(kitten.position); drawPose(); return true;
  }
  function reset() {
    totalDistance = 0; weight = 0; moving = false; unlock(); previousRoot.copy(kitten.position); drawPose();
  }
  function poseAt(distance, strength = 1) {
    totalDistance = Number.isFinite(distance) ? Math.max(0, distance) : 0; weight = clamp(strength); moving = weight > 0;
    unlock(); lastPose = sampleWalkingPose(totalDistance, { strideLength, lift, weight }); applyWalkingPose(rig, lastPose); frames++;
    return lastPose;
  }
  function inspect() {
    kitten.updateWorldMatrix(true, true);
    return { distance: totalDistance, phase: lastPose.phase, weight, moving, frames, strideLength, lift, lockFeet,
      feet: feet.map((foot, index) => ({ side: foot.side, contact: lastPose.feet[index].contact,
        lift: lastPose.feet[index].y, swing: lastPose.feet[index].z, pitch: lastPose.feet[index].pitch,
        local: foot.pivot.position.toArray(), world: foot.pivot.getWorldPosition(point).toArray() })),
      body: { bob: lastPose.bob, sway: lastPose.sway, lean: lastPose.lean },
      rig: { body: body.name, head: head?.name, robe: robe.name, arms: arms.map(arm => arm.name), tail: tail?.name },
      geometryAndPaintChanged: false };
  }
  reset();
  return { update, reset, poseAt, inspect };
}
