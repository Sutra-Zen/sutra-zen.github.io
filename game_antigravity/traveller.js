// Upgraded traveller controller for game_antigravity.
// Wraps createPaintedTraveller so camera projection, yaw smoothing, and terrain
// foot tracking stay 100% identical while rendering the Storybook 3D v2
// Kitten & Painted Wooden Boat models — with an automatic Canvas 2D storybook
// fallback whenever WebGL is unavailable or disabled.
import { createPaintedTraveller } from '../game25D/painted-traveller.js?v=title-north-books-1';
import { createStorybookKittenV2, createStorybookBoatV2, createStorybookChariotV2 } from './storybook-models.js?v=game-four-languages-20261212-1';

const clamp = (n, a = 0, b = 1) => Math.max(a, Math.min(b, n));
const finite = (n, fallback = 0) => (Number.isFinite(n) ? n : fallback);
const wrapAngle = rad => {
  const twoPi = Math.PI * 2;
  return ((((rad + Math.PI) % twoPi) + twoPi) % twoPi) - Math.PI;
};

function createCanvas2DStorybookTraveller(options, { terrain }) {
  const {
    host,
    projection,
    heightAt = () => 0,
    canvasSize = { width: 320, height: 320 },
    pixelRatio = globalThis.devicePixelRatio || 1,
    maxPixelRatio = 2,
    initialPosition = { x: 0, z: 0 },
    initialYaw = 0.22,
  } = options;
  const doc = host.ownerDocument;
  const media = doc.defaultView?.matchMedia?.('(prefers-reduced-motion: reduce)');
  let reduced = Boolean(media?.matches);
  const onMotion = e => {
    reduced = e.matches;
  };
  media?.addEventListener?.('change', onMotion);

  const width = Math.max(128, Math.round(finite(canvasSize.width, 320)));
  const height = Math.max(128, Math.round(finite(canvasSize.height, 320)));
  const ppu = projection.pixelsPerWorldUnit;
  const footX = width / 2;
  const footY = height / 2 + 1.05 * projection.cos * ppu;
  const dpr = clamp(pixelRatio, 1, maxPixelRatio);

  const element = doc.createElement('canvas');
  element.width = Math.round(width * dpr);
  element.height = Math.round(height * dpr);
  element.dataset.renderer = 'canvas2d';
  Object.assign(element.style, {
    width: `${width}px`,
    height: `${height}px`,
    position: 'absolute',
    left: `${-footX}px`,
    top: `${-footY}px`,
    pointerEvents: 'none',
  });
  element.setAttribute('aria-hidden', 'true');
  host.append(element);

  const ctx = element.getContext('2d');
  const pos = {
    x: finite(initialPosition.x, 0),
    y: finite(initialPosition.y, heightAt(finite(initialPosition.x, 0), finite(initialPosition.z, 0)) ?? 0),
    z: finite(initialPosition.z, 0),
  };
  let currentYaw = finite(initialYaw, 0.22);
  let sailing = terrain.isSailing(pos);
  let charioting = !sailing && Boolean(terrain.isChariot?.(pos));
  let walkPhase = 0;
  let idleTime = 0;
  let active = false;
  let dirty = true;
  let disposed = false;
  let frames = 0;

  const transportMode = () => (sailing ? 'boat' : charioting ? 'chariot' : 'walk');

  function getProjectedFoot() {
    return projection.project(pos);
  }
  function getYaw() {
    return currentYaw;
  }
  function getProposedYaw(heading, dt = 1 / 60) {
    if (!Number.isFinite(heading)) return currentYaw;
    const seconds = clamp(finite(dt, 1 / 60), 0, 0.1);
    const turn = wrapAngle(heading - currentYaw);
    return currentYaw + turn * Math.min(1, seconds * 14);
  }
  function setDisplayScale() {
    // Scaled cleanly via #ag-actor-scale CSS transform
  }

  function update(state = {}) {
    if (disposed) return false;
    const prevX = pos.x;
    const prevZ = pos.z;
    const prevYaw = currentYaw;
    const prevMode = transportMode();

    const next = state.position || pos;
    pos.x = finite(next.x, pos.x);
    pos.z = finite(next.z, pos.z);
    const sampledY = heightAt(pos.x, pos.z);
    pos.y = finite(next.y, Number.isFinite(sampledY) ? sampledY : pos.y);

    sailing = terrain.isSailing(pos);
    charioting = !sailing && Boolean(terrain.isChariot?.(pos));
    host.dataset.transport = transportMode();

    const actualXZ = Math.hypot(pos.x - prevX, pos.z - prevZ);
    const dt = clamp(finite(state.dt, 1 / 60), 0, 0.1);
    const teleport = Boolean(state.teleport);
    let desiredYaw = Number.isFinite(state.yaw) ? state.yaw : Number.isFinite(state.heading) ? state.heading : null;
    if (desiredYaw === null && state.heading && Number.isFinite(state.heading.x) && Number.isFinite(state.heading.z) && Math.hypot(state.heading.x, state.heading.z) > 1e-8) {
      desiredYaw = Math.atan2(state.heading.x, state.heading.z);
    }
    if (desiredYaw === null && teleport) desiredYaw = initialYaw;
    if (desiredYaw === null && !teleport && actualXZ > 1e-8) {
      desiredYaw = Math.atan2(pos.x - prevX, pos.z - prevZ);
    }
    if (desiredYaw !== null) {
      const turn = wrapAngle(desiredYaw - currentYaw);
      currentYaw += turn * (teleport ? 1 : Math.min(1, dt * 14));
    }

    const dist = teleport ? 0 : Math.max(0, finite(state.distance, actualXZ));
    active = Boolean(!teleport && (state.moving === undefined ? dist > 1e-8 : state.moving) && dist > 1e-8);
    if (active) walkPhase += dist * 3.1;
    else if (teleport) walkPhase = 0;
    if (!reduced) idleTime += dt;

    const changed =
      prevMode !== transportMode() ||
      actualXZ > 1e-7 ||
      Math.abs(currentYaw - prevYaw) > 1e-5 ||
      active ||
      teleport ||
      !reduced;
    dirty = dirty || changed;
    return dirty;
  }

  function drawKitten(g, { scale = 1, seated = false, facingX = 1, away = false, stride = 0, bob = 0 } = {}) {
    g.save();
    g.scale(scale, scale);
    g.translate(0, -bob);

    // Tail (curved orange tabby tail swaying behind)
    g.save();
    g.scale(facingX, 1);
    const tailWag = Math.sin(walkPhase * 1.4 + idleTime * 2.2) * 0.16;
    g.translate(-10, seated ? -12 : -14);
    g.rotate(tailWag);
    g.beginPath();
    g.moveTo(0, 0);
    g.quadraticCurveTo(-13, -6, -11, -18);
    g.strokeStyle = '#d97b29';
    g.lineWidth = 4.6;
    g.lineCap = 'round';
    g.stroke();
    g.beginPath();
    g.moveTo(-9, -11);
    g.lineTo(-11, -18);
    g.strokeStyle = '#9c4e15';
    g.lineWidth = 2.6;
    g.stroke();
    g.restore();

    // Feet / paws (when walking)
    if (!seated) {
      const leftStep = Math.sin(stride) * 3.6;
      const rightStep = -leftStep;
      g.fillStyle = '#f6dfba';
      g.strokeStyle = '#7c4318';
      g.lineWidth = 1.3;
      for (const [px, py] of [[-5.5, -2.5 + Math.max(0, leftStep * 0.45)], [5.5, -2.5 + Math.max(0, rightStep * 0.45)]]) {
        g.beginPath();
        g.ellipse(px, py, 4.2, 3.0, 0, 0, Math.PI * 2);
        g.fill();
        g.stroke();
      }
    }

    // Body + saffron monastic robe
    g.beginPath();
    g.ellipse(0, seated ? -12 : -15, 11.5, seated ? 10 : 12.5, 0, 0, Math.PI * 2);
    g.fillStyle = '#e7923a';
    g.fill();
    g.strokeStyle = '#7c4318';
    g.lineWidth = 1.4;
    g.stroke();

    // Cream chest patch
    if (!away) {
      g.beginPath();
      g.ellipse(facingX * 1.8, seated ? -12 : -15, 6.2, 7.6, 0, 0, Math.PI * 2);
      g.fillStyle = '#fff2d4';
      g.fill();
    }

    // Saffron shawl wrap
    g.beginPath();
    g.moveTo(-10.5, seated ? -16 : -20);
    g.quadraticCurveTo(0, seated ? -9 : -12, 10.5, seated ? -17 : -21);
    g.quadraticCurveTo(10, seated ? -6 : -7, 0, seated ? -4 : -6);
    g.quadraticCurveTo(-10, seated ? -6 : -7, -10.5, seated ? -16 : -20);
    g.closePath();
    g.fillStyle = '#d3681e';
    g.fill();
    g.strokeStyle = '#8b3b0d';
    g.lineWidth = 1.2;
    g.stroke();

    // Head
    const headY = seated ? -26 : -31;
    // Ears
    for (const dir of [-1, 1]) {
      g.beginPath();
      g.moveTo(dir * 5, headY - 7);
      g.lineTo(dir * 11.5, headY - 16.5);
      g.lineTo(dir * 12.5, headY - 4);
      g.closePath();
      g.fillStyle = '#e9963f';
      g.fill();
      g.strokeStyle = '#7c4318';
      g.lineWidth = 1.3;
      g.stroke();
      if (!away) {
        g.beginPath();
        g.moveTo(dir * 6.8, headY - 7.5);
        g.lineTo(dir * 10.6, headY - 13.6);
        g.lineTo(dir * 11, headY - 6);
        g.closePath();
        g.fillStyle = '#f8c3b4';
        g.fill();
      }
    }

    // Head circle
    g.beginPath();
    g.ellipse(0, headY, 13.5, 11.8, 0, 0, Math.PI * 2);
    g.fillStyle = '#f2a84e';
    g.fill();
    g.strokeStyle = '#7c4318';
    g.lineWidth = 1.4;
    g.stroke();

    // Forehead tabby stripes
    g.strokeStyle = '#a35116';
    g.lineWidth = 1.7;
    g.lineCap = 'round';
    for (const sx of [-3.5, 0, 3.5]) {
      g.beginPath();
      g.moveTo(sx, headY - 10.8);
      g.lineTo(sx * 0.75, headY - 6.8);
      g.stroke();
    }

    if (!away) {
      const fx = facingX * 2.2;
      // Soft cream cheeks
      g.fillStyle = '#fff3d8';
      g.beginPath();
      g.ellipse(fx - 3.6, headY + 3.4, 4.2, 3.1, 0, 0, Math.PI * 2);
      g.ellipse(fx + 3.6, headY + 3.4, 4.2, 3.1, 0, 0, Math.PI * 2);
      g.fill();

      // Warm dot eyes
      g.fillStyle = '#2d1c10';
      g.beginPath();
      g.arc(fx - 4.4, headY - 0.6, 1.85, 0, Math.PI * 2);
      g.arc(fx + 4.4, headY - 0.6, 1.85, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#ffffff';
      g.beginPath();
      g.arc(fx - 4.9, headY - 1.2, 0.65, 0, Math.PI * 2);
      g.arc(fx + 3.9, headY - 1.2, 0.65, 0, Math.PI * 2);
      g.fill();

      // Pink nose
      g.fillStyle = '#e57c73';
      g.beginPath();
      g.arc(fx, headY + 2.2, 1.5, 0, Math.PI * 2);
      g.fill();
    }

    g.restore();
  }

  function render() {
    if (disposed || !ctx || !dirty) return;
    dirty = false;
    frames += 1;

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.translate(footX, footY);

    const scale = Math.max(0.75, ppu / 24);
    const sinY = Math.sin(currentYaw);
    const cosY = Math.cos(currentYaw);
    const facingX = sinY < -0.12 ? -1 : 1;
    const away = cosY < -0.35;
    const mode = transportMode();

    if (mode === 'boat') {
      const wave = reduced ? 0 : Math.sin(idleTime * 2.6 + walkPhase * 0.4) * 1.8;
      ctx.save();
      ctx.scale(scale, scale);
      ctx.translate(0, wave);

      // Soft water ripple oval beneath hull
      ctx.beginPath();
      ctx.ellipse(0, 3, 30, 8.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(215, 245, 255, 0.28)';
      ctx.fill();

      // Kitten seated inside boat
      ctx.save();
      ctx.translate(-facingX * 2, -6);
      drawKitten(ctx, { scale: 0.88, seated: true, facingX, away, bob: 0 });
      ctx.restore();

      // Painted wooden sampan hull
      ctx.beginPath();
      ctx.moveTo(-27, -7);
      ctx.quadraticCurveTo(-19, 6, 0, 6.5);
      ctx.quadraticCurveTo(19, 6, 28, -8);
      ctx.quadraticCurveTo(14, -3, 0, -3);
      ctx.quadraticCurveTo(-14, -3, -27, -7);
      ctx.closePath();
      ctx.fillStyle = '#9c5c2d';
      ctx.fill();
      ctx.strokeStyle = '#572f14';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Warm golden trim stripe & prow lantern
      ctx.beginPath();
      ctx.moveTo(-23, -3.5);
      ctx.quadraticCurveTo(0, 1.2, 24, -4);
      ctx.strokeStyle = '#f2c777';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      const prowX = facingX * 22;
      ctx.beginPath();
      ctx.arc(prowX, -11, 3.6, 0, Math.PI * 2);
      ctx.fillStyle = '#ffe58f';
      ctx.fill();
      ctx.strokeStyle = '#9a641b';
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.restore();
    } else if (mode === 'chariot') {
      const bounce = active ? Math.abs(Math.sin(walkPhase)) * 1.4 : 0;
      ctx.save();
      ctx.scale(scale, scale);

      // Contact shadow
      ctx.beginPath();
      ctx.ellipse(0, 2, 26, 7.5, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(34, 28, 16, 0.28)';
      ctx.fill();

      ctx.translate(0, -bounce);
      // Chariot body behind kitten
      ctx.fillStyle = '#b46d34';
      ctx.strokeStyle = '#5e3214';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect?.(-20, -24, 40, 17, 5);
      if (!ctx.roundRect) ctx.rect(-20, -24, 40, 17);
      ctx.fill();
      ctx.stroke();

      // Kitten riding
      ctx.save();
      ctx.translate(0, -14);
      drawKitten(ctx, { scale: 0.9, seated: true, facingX, away, bob: 0 });
      ctx.restore();

      // Dharma spoked wheels
      for (const wx of [-12, 12]) {
        ctx.save();
        ctx.translate(wx, -6);
        ctx.rotate(walkPhase * 0.9 * facingX);
        ctx.beginPath();
        ctx.arc(0, 0, 8.5, 0, Math.PI * 2);
        ctx.fillStyle = '#e7b96b';
        ctx.fill();
        ctx.strokeStyle = '#6b3e18';
        ctx.lineWidth = 2;
        ctx.stroke();
        for (let i = 0; i < 4; i++) {
          const a = (i * Math.PI) / 4;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * -7, Math.sin(a) * -7);
          ctx.lineTo(Math.cos(a) * 7, Math.sin(a) * 7);
          ctx.strokeStyle = '#7e4a1f';
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
        ctx.restore();
      }
      ctx.restore();
    } else {
      const bob = active ? Math.abs(Math.sin(walkPhase)) * 3.0 : reduced ? 0 : Math.sin(idleTime * 2.4) * 0.7;
      // Soft contact shadow
      ctx.beginPath();
      ctx.ellipse(0, 1.5, 13.5 * scale, 5.2 * scale, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(36, 30, 18, 0.28)';
      ctx.fill();

      drawKitten(ctx, { scale, seated: false, facingX, away, stride: walkPhase, bob });
    }

    ctx.restore();
  }

  function inspect() {
    return {
      kind: 'Storybook Canvas 2D fallback traveller',
      renderer: 'canvas2d',
      modelStyle: 'storybook-2d',
      transport: transportMode(),
      sailing,
      charioting,
      yaw: currentYaw,
      frames,
      disposed,
    };
  }

  function reset(point = initialPosition) {
    return update({ position: point, teleport: true, dt: 0, yaw: currentYaw });
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    media?.removeEventListener?.('change', onMotion);
    element.remove();
  }

  return {
    element,
    isWebGL: false,
    update,
    render,
    getProjectedFoot,
    getYaw,
    getProposedYaw,
    setDisplayScale,
    getModelStyle: () => 'storybook-2d',
    inspect,
    reset,
    dispose,
  };
}

export function createStorybookTraveller(THREE, options, { terrain, force2D = false } = {}) {
  if (!terrain) throw new TypeError('Storybook traveller requires terrain');
  if (force2D) {
    return createCanvas2DStorybookTraveller(options, { terrain });
  }
  const doc = options.host.ownerDocument;
  const media = doc.defaultView?.matchMedia?.('(prefers-reduced-motion: reduce)');
  let reduced = Boolean(media?.matches);
  let sailing = terrain.isSailing(options.initialPosition);
  let charioting = !sailing && Boolean(terrain.isChariot?.(options.initialPosition));
  let last = { ...options.initialPosition };
  let storybookKitten = null;
  let storybookChariot = null;
  let storybookBoat = null;
  let lastMode = null;
  let disposed = false;

  const transportMode = () => (sailing ? 'boat' : charioting ? 'chariot' : 'walk');

  const onMotion = e => {
    reduced = e.matches;
  };
  media?.addEventListener?.('change', onMotion);

  let base;
  try {
    base = createPaintedTraveller(THREE, {
      ...options,
      createAttachment: ({ scene, kitten, receiver }) => {
        if (kitten) kitten.visible = false;
        storybookKitten = createStorybookKittenV2(THREE, { seated: false });
        storybookChariot = createStorybookChariotV2(THREE);
        storybookBoat = createStorybookBoatV2(THREE);

        scene.add(storybookKitten.root);
        scene.add(storybookChariot.root);
        scene.add(storybookBoat.root);

        return {
          update: state => {
            const mode = transportMode();
            const changedMode = lastMode !== mode;
            lastMode = mode;

            if (kitten) kitten.visible = false;
            storybookKitten.root.visible = mode === 'walk';
            storybookChariot.root.visible = mode === 'chariot';
            storybookBoat.root.visible = mode === 'boat';

            if (sailing) receiver.visible = false;
            options.host.dataset.transport = mode;

            const paused = doc.hidden || Boolean(doc.querySelector('dialog[open]')) || state.dt <= 0;
            let changed = changedMode;

            if (mode === 'boat') {
              changed =
                storybookBoat.update({
                  position: state.position,
                  yaw: state.yaw,
                  moving: !state.teleport && state.actualDistance > 1e-8,
                  dt: state.dt,
                  reducedMotion: reduced,
                  paused,
                }) || changed;
            } else if (mode === 'chariot') {
              changed =
                storybookChariot.update({
                  position: state.position,
                  yaw: state.yaw,
                  moving: state.moving && !state.teleport && state.actualDistance > 1e-8,
                  distance: state.actualDistance,
                  dt: state.dt,
                  reducedMotion: reduced,
                  paused,
                }) || changed;
            } else {
              storybookKitten.root.position.copy(state.position);
              storybookKitten.root.rotation.y = state.yaw;
              changed =
                storybookKitten.animate({
                  moving: state.moving && !state.teleport && state.actualDistance > 1e-8,
                  distance: state.actualDistance,
                  dt: paused ? 0 : state.dt,
                  reducedMotion: reduced,
                }) || changed;
            }

            return changed;
          },
          usesGroundShadow: () => !sailing,
          inspect: () => ({
            kind: 'Storybook 3D v2 traveller',
            modelStyle: 'storybook',
            transport: transportMode(),
          }),
          dispose: () => media?.removeEventListener?.('change', onMotion),
        };
      },
    });
  } catch (err) {
    media?.removeEventListener?.('change', onMotion);
    options.host?.querySelectorAll?.('canvas')?.forEach(c => c.remove());
    console.warn('[SutraZen] WebGL unavailable for 3D traveller; switching cleanly to Canvas 2D storybook fallback.', err);
    return createCanvas2DStorybookTraveller(options, { terrain });
  }

  function update(state = {}) {
    if (disposed) return false;
    const point = state.position || last;
    sailing = terrain.isSailing(point);
    charioting = !sailing && Boolean(terrain.isChariot?.(point));
    const changed = base.update({
      ...state,
      position: point,
      ...(sailing ? { moving: false, distance: 0 } : {}),
    });
    last = { ...point };
    return changed;
  }

  function inspect() {
    const state = base.inspect();
    return {
      ...state,
      modelStyle: 'storybook',
      transport: transportMode(),
      sailing,
      charioting,
      yaw: state.yaw,
      renderer: 'webgl',
    };
  }

  function reset(point = options.initialPosition) {
    return update({ position: point, teleport: true, dt: 0, yaw: base.inspect().yaw });
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    base.dispose();
  }

  return {
    ...base,
    isWebGL: true,
    update,
    getModelStyle: () => 'storybook',
    inspect,
    reset,
    dispose,
  };
}
