// Upgraded traveller controller for game_antigravity.
// Wraps createPaintedTraveller so camera projection, yaw smoothing, and terrain
// foot tracking stay 100% identical while rendering the upgraded Storybook 3D
// Kitten & Wooden Boat models (with instant fallback toggle to Classic 3D).
import { createPaintedTraveller } from '../game25D/painted-traveller.js?v=title-north-books-1';
import { createNorthseaBoatModel } from '../game25D/northsea/boat-model.js?v=title-north-books-1';
import { createStorybookKittenV2, createStorybookBoatV2 } from './storybook-models.js';

export function createStorybookTraveller(THREE, options, { terrain, modelStyle = 'storybook' } = {}) {
  if (!terrain) throw new TypeError('Storybook traveller requires terrain');
  const doc = options.host.ownerDocument;
  const media = doc.defaultView?.matchMedia?.('(prefers-reduced-motion: reduce)');
  let reduced = Boolean(media?.matches);
  let sailing = terrain.isSailing(options.initialPosition);
  let last = { ...options.initialPosition };
  let styleMode = modelStyle === 'classic' ? 'classic' : 'storybook';
  let classicBoat = null;
  let storybookKitten = null;
  let storybookBoat = null;
  let classicKittenRef = null;
  let lastMode = null;
  let lastStyle = null;
  let disposed = false;

  const onMotion = e => {
    reduced = e.matches;
  };
  media?.addEventListener?.('change', onMotion);

  const base = createPaintedTraveller(THREE, {
    ...options,
    createAttachment: ({ scene, kitten, receiver }) => {
      classicKittenRef = kitten;
      classicBoat = createNorthseaBoatModel(THREE, { kitten });
      storybookKitten = createStorybookKittenV2(THREE, { seated: false });
      storybookBoat = createStorybookBoatV2(THREE);

      scene.add(classicBoat.root);
      scene.add(storybookKitten.root);
      scene.add(storybookBoat.root);

      return {
        update: state => {
          const changedMode = lastMode !== sailing || lastStyle !== styleMode;
          lastMode = sailing;
          lastStyle = styleMode;
          const useStorybook = styleMode === 'storybook';

          if (classicKittenRef) classicKittenRef.visible = !sailing && !useStorybook;
          classicBoat.root.visible = sailing && !useStorybook;
          storybookKitten.root.visible = !sailing && useStorybook;
          storybookBoat.root.visible = sailing && useStorybook;

          if (sailing) receiver.visible = false;
          options.host.dataset.transport = sailing ? 'boat' : 'walk';

          const paused = doc.hidden || Boolean(doc.querySelector('dialog[open]')) || state.dt <= 0;
          let changed = changedMode;

          if (useStorybook) {
            if (sailing) {
              changed =
                storybookBoat.update({
                  position: state.position,
                  yaw: state.yaw,
                  moving: !state.teleport && state.actualDistance > 1e-8,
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
          } else if (sailing) {
            changed =
              classicBoat.update({
                position: state.position,
                yaw: state.yaw,
                moving: !state.teleport && state.actualDistance > 1e-8,
                dt: state.dt,
                reducedMotion: reduced,
                paused,
              }) || changed;
          }

          return changed;
        },
        usesGroundShadow: () => !sailing,
        inspect: () => ({
          kind: 'Storybook 3D traveller with classic toggle',
          modelStyle: styleMode,
          transport: sailing ? 'boat' : 'walk',
        }),
        dispose: () => media?.removeEventListener?.('change', onMotion),
      };
    },
  });

  function update(state = {}) {
    if (disposed) return false;
    const point = state.position || last;
    sailing = terrain.isSailing(point);
    const changed = base.update({
      ...state,
      position: point,
      ...(sailing ? { moving: false, distance: 0 } : {}),
    });
    last = { ...point };
    return changed;
  }

  function setModelStyle(nextStyle) {
    styleMode = nextStyle === 'classic' ? 'classic' : 'storybook';
    update({ position: last, dt: 0 });
    base.render(performance.now());
  }

  function inspect() {
    const state = base.inspect();
    return {
      ...state,
      modelStyle: styleMode,
      transport: sailing ? 'boat' : 'walk',
      sailing,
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
    setModelStyle,
    getModelStyle: () => styleMode,
    inspect,
    reset,
    dispose,
  };
}
