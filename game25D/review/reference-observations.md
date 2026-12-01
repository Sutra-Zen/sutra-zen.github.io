# AFK Journey visual research — 2026-12-01

Read-only reference research for SutraZen independent 2.5D map prototype. No source game code or game assets are imported into SutraZen. Two public gameplay/environment captures were downloaded only under /tmp and visually inspected using view_image. No browser/GPU session was started.

## Observed exploration composition

- A portrait exploration capture places a small standing player around the middle/lower-middle of the world view. The feet meet the stone paving and a dark contact/cast shadow helps ground the character.
- The camera view is inclined from above: paving recedes diagonally, with top surfaces and vertical stone wall/column faces both visible.
- Foreground trees, grass and masonry overlap portions of the ground. Far ruins are lighter and lower contrast; near silhouettes are darker. This creates depth without needing a wide camera rotation.
- Stone paving varies in shape, value and brush-like surface marks. Walls, worn columns and planting have larger irregular silhouettes and quieter internal detail rather than uniform dense speckle.
- A minimap and quest block occupy the top right; shortcuts form a right vertical column; the bottom has a fixed feature toolbar. A directional circle is visible below the player, separate from the world surface.

## Observed town environment

- Elevated circular fountain plaza, stairs, walls and building eaves establish distinct height levels and front/back overlap.
- Cool blue ambient light is broken by warm orange pools near lamps.
- Larger light/dark painted patches on paving and roofs carry material identity at small screen size; details are not only tiny noise.
- Characters occupy a much smaller scale than the architecture, with open paving reserved for their walking area.

## Limits

These are still images. They cannot establish whether the original camera is locked, how the character actually walks, input behavior, rendering technology or engine. Use them as visual-composition references, not evidence of an implementation. The first image is a public third-party test fixture and the second is a public environment/background capture; neither is represented as official publisher documentation. Google/Bing/the official site were unavailable under the managed proxy according to parent research; GitHub attachment requests also returned 403. No blocked-source workaround was attempted.

## Suggested independent adaptation

Keep SutraZen's own 2D art and geography. A constrained inclined camera, grounded small cat, layered foreground occluders and three-value painted material groupings are the concrete reusable observations. Keep SutraZen's map/city/bookshelf toolbar and elder-friendly clear controls rather than importing AFK Journey's dense shortcuts.

## Reproducible sources

- Source: https://github.com/AdbAutoPlayer/AdbAutoPlayer/blob/832fa24c8daa6aab62ca425fce1b9569b212eff2/src-tauri/src-python/tests/games/afk_journey/data/world_overview_night.png
  - Direct: https://raw.githubusercontent.com/AdbAutoPlayer/AdbAutoPlayer/832fa24c8daa6aab62ca425fce1b9569b212eff2/src-tauri/src-python/tests/games/afk_journey/data/world_overview_night.png
  - Local: `/tmp/afkj-reference/world-overview-night.png`
  - SHA256: `531ad325fd66c3e8aa0d55f804c465cb164c30a7e22e1ed48c9eca11e033484b`

- Source: https://github.com/yangyh02/afk-journey-merlin-auto/blob/6c7bbb845364295db175347ffa12de5d25d38af4/templates/beijing.png
  - Direct: https://raw.githubusercontent.com/yangyh02/afk-journey-merlin-auto/6c7bbb845364295db175347ffa12de5d25d38af4/templates/beijing.png
  - Local: `/tmp/afkj-reference/merlin-game-background.png`
  - SHA256: `3375312980228006c78f06411a447f2fa717a86376a57596e1ca4c2077eb31bc`
