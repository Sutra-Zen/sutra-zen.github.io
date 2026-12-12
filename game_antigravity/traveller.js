// Upgraded traveller controller for game_antigravity.
// Wraps createPaintedTraveller so camera projection, yaw smoothing, and terrain
// foot tracking stay 100% identical while rendering the Storybook 3D v2
// Kitten & Painted Wooden Boat models.
import { createPaintedTraveller } from '../game25D/painted-traveller.js?v=title-north-books-1';
import { createStorybookKittenV2, createStorybookBoatV2, createStorybookChariotV2 } from './storybook-models.js?v=game-four-languages-20261212-1';

export function createStorybookTraveller(THREE, options, { terrain } = {}) {
  if (!terrain) throw new TypeError('Storybook traveller requires terrain');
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

  const base = createPaintedTraveller(THREE, {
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
    update,
    getModelStyle: () => 'storybook',
    inspect,
    reset,
    dispose,
  };
}
