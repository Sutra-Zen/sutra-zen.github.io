// Visually-lossless WebP asset accelerator for game_antigravity.
// Transparently maps heavy PNG world/portrait textures to pre-compressed WebP
// copies under ./assets/webp/ without modifying game25D/ or play/.
const WEBP_MAP = Object.freeze({
  "/game25D/earth-roads/prepared/materials-world-ocean.c39d12ba863b4829.png": "prepared/materials-world-ocean.c39d12ba863b4829.webp",
  "/game25D/earth-roads/prepared/northern-northern-coast-1.5fb3c808b7bad463.png": "prepared/northern-northern-coast-1.5fb3c808b7bad463.webp",
  "/game25D/earth-roads/prepared/northern-northern-coast-2.ddd43a17603b6b45.png": "prepared/northern-northern-coast-2.ddd43a17603b6b45.webp",
  "/game25D/earth-roads/prepared/northern-northern-coast-3.1f9beb36496352b1.png": "prepared/northern-northern-coast-3.1f9beb36496352b1.webp",
  "/game25D/earth-roads/prepared/northern-northern-coast-4.9b68a1732beb7db2.png": "prepared/northern-northern-coast-4.9b68a1732beb7db2.webp",
  "/game25D/earth-roads/prepared/northern-northern-coast-5.7425de9371b2b533.png": "prepared/northern-northern-coast-5.7425de9371b2b533.webp",
  "/game25D/earth-roads/prepared/northern-northern-join-1.1f3b4c1f1714d885.png": "prepared/northern-northern-join-1.1f3b4c1f1714d885.webp",
  "/game25D/earth-roads/prepared/northern-northern-join-2.7521cc3ea09f8be8.png": "prepared/northern-northern-join-2.7521cc3ea09f8be8.webp",
  "/game25D/earth-roads/prepared/northern-northern-join-3.81939f30f4ac3e44.png": "prepared/northern-northern-join-3.81939f30f4ac3e44.webp",
  "/game25D/earth-roads/prepared/northern-northern-join-4.17faad3a7f1c13c4.png": "prepared/northern-northern-join-4.17faad3a7f1c13c4.webp",
  "/game25D/earth-roads/prepared/regions-bamboo.2ed33f9772dc4d0f.png": "prepared/regions-bamboo.2ed33f9772dc4d0f.webp",
  "/game25D/earth-roads/prepared/regions-effort.7b6aed7d0c4afccf.png": "prepared/regions-effort.7b6aed7d0c4afccf.webp",
  "/game25D/earth-roads/prepared/regions-fjord.70173cee5a6e8c9e.png": "prepared/regions-fjord.70173cee5a6e8c9e.webp",
  "/game25D/earth-roads/prepared/regions-northsea.409676265f1fce50.png": "prepared/regions-northsea.409676265f1fce50.webp",
  "/game25D/earth-roads/prepared/regions-peninsula.f48c12f8b8802976.png": "prepared/regions-peninsula.f48c12f8b8802976.webp",
  "/game25D/earth-roads/prepared/regions-sandsea.bc7d35ebfdc449ee.png": "prepared/regions-sandsea.bc7d35ebfdc449ee.webp",
  "/game25D/earth-roads/prepared/regions-wisdom.bacf70b8d711697e.png": "prepared/regions-wisdom.bacf70b8d711697e.webp",
  "/game25D/earth-roads/prepared/scenery-bamboo-wisdom.3e8b6676f36e5223.png": "prepared/scenery-bamboo-wisdom.3e8b6676f36e5223.webp",
  "/game25D/earth-roads/prepared/scenery-coast-bamboo-north.29af86cf6e78ea2f.png": "prepared/scenery-coast-bamboo-north.29af86cf6e78ea2f.webp",
  "/game25D/earth-roads/prepared/scenery-coast-bamboo-south.7e5f78c8af80eee9.png": "prepared/scenery-coast-bamboo-south.7e5f78c8af80eee9.webp",
  "/game25D/earth-roads/prepared/scenery-coast-effort-north.5c2cd969ac915351.png": "prepared/scenery-coast-effort-north.5c2cd969ac915351.webp",
  "/game25D/earth-roads/prepared/scenery-coast-effort-south.535a214ab7af07ec.png": "prepared/scenery-coast-effort-south.535a214ab7af07ec.webp",
  "/game25D/earth-roads/prepared/scenery-coast-fjord-north.c60bd7137236432f.png": "prepared/scenery-coast-fjord-north.c60bd7137236432f.webp",
  "/game25D/earth-roads/prepared/scenery-coast-fjord-south.9ad9047cc06aaa51.png": "prepared/scenery-coast-fjord-south.9ad9047cc06aaa51.webp",
  "/game25D/earth-roads/prepared/scenery-coast-join-bamboo-wisdom-north.3653f366915261e7.png": "prepared/scenery-coast-join-bamboo-wisdom-north.3653f366915261e7.webp",
  "/game25D/earth-roads/prepared/scenery-coast-join-bamboo-wisdom-south.9a39914932d60d3c.png": "prepared/scenery-coast-join-bamboo-wisdom-south.9a39914932d60d3c.webp",
  "/game25D/earth-roads/prepared/scenery-coast-join-effort-bamboo-north.b1bfb6d91604b7f0.png": "prepared/scenery-coast-join-effort-bamboo-north.b1bfb6d91604b7f0.webp",
  "/game25D/earth-roads/prepared/scenery-coast-join-effort-bamboo-south.556ede418e2cd852.png": "prepared/scenery-coast-join-effort-bamboo-south.556ede418e2cd852.webp",
  "/game25D/earth-roads/prepared/scenery-coast-join-fjord-sandsea-north.7c61284a85d7a11d.png": "prepared/scenery-coast-join-fjord-sandsea-north.7c61284a85d7a11d.webp",
  "/game25D/earth-roads/prepared/scenery-coast-join-fjord-sandsea-south.0dadd7be892f5a16.png": "prepared/scenery-coast-join-fjord-sandsea-south.0dadd7be892f5a16.webp",
  "/game25D/earth-roads/prepared/scenery-coast-join-sandsea-effort-north.b7d618d8e3b1a36c.png": "prepared/scenery-coast-join-sandsea-effort-north.b7d618d8e3b1a36c.webp",
  "/game25D/earth-roads/prepared/scenery-coast-join-sandsea-effort-south.f3a8d07fb59bea50.png": "prepared/scenery-coast-join-sandsea-effort-south.f3a8d07fb59bea50.webp",
  "/game25D/earth-roads/prepared/scenery-coast-sandsea-north.1795914c4b7c0941.png": "prepared/scenery-coast-sandsea-north.1795914c4b7c0941.webp",
  "/game25D/earth-roads/prepared/scenery-coast-sandsea-south.c1779d604d3dbb5b.png": "prepared/scenery-coast-sandsea-south.c1779d604d3dbb5b.webp",
  "/game25D/earth-roads/prepared/scenery-coast-wisdom-north.002830e330960822.png": "prepared/scenery-coast-wisdom-north.002830e330960822.webp",
  "/game25D/earth-roads/prepared/scenery-coast-wisdom-south.0bd38a94b2eb3c18.png": "prepared/scenery-coast-wisdom-south.0bd38a94b2eb3c18.webp",
  "/game25D/earth-roads/prepared/scenery-effort-bamboo.e9118f7b099eb279.png": "prepared/scenery-effort-bamboo.e9118f7b099eb279.webp",
  "/game25D/earth-roads/prepared/scenery-effort-bridge-cap.1e7b2ec3c8ff2b23.png": "prepared/scenery-effort-bridge-cap.1e7b2ec3c8ff2b23.webp",
  "/game25D/earth-roads/prepared/scenery-effort-timber-short-span.4d641c273943c85f.png": "prepared/scenery-effort-timber-short-span.4d641c273943c85f.webp",
  "/game25D/earth-roads/prepared/scenery-fjord-mouth-west-coast.65d011656e8ad610.png": "prepared/scenery-fjord-mouth-west-coast.65d011656e8ad610.webp",
  "/game25D/earth-roads/prepared/scenery-fjord-peninsula-continuous-entry.8505932ba3d9845f.png": "prepared/scenery-fjord-peninsula-continuous-entry.8505932ba3d9845f.webp",
  "/game25D/earth-roads/prepared/scenery-fjord-peninsula-upper-coast.ae3d506cc01df000.png": "prepared/scenery-fjord-peninsula-upper-coast.ae3d506cc01df000.webp",
  "/game25D/earth-roads/prepared/scenery-fjord-peninsula.2d1536980eec757f.png": "prepared/scenery-fjord-peninsula.2d1536980eec757f.webp",
  "/game25D/earth-roads/prepared/scenery-fjord-sandsea.8199f95987d32275.png": "prepared/scenery-fjord-sandsea.8199f95987d32275.webp",
  "/game25D/earth-roads/prepared/scenery-fjord-sea-mouth.db6daf0575218129.png": "prepared/scenery-fjord-sea-mouth.db6daf0575218129.webp",
  "/game25D/earth-roads/prepared/scenery-northern-peak-calm-east-junction.59146d9ae69d1d3a.png": "prepared/scenery-northern-peak-calm-east-junction.59146d9ae69d1d3a.webp",
  "/game25D/earth-roads/prepared/scenery-northern-peak-calm-four.17f473932b4d6dff.png": "prepared/scenery-northern-peak-calm-four.17f473932b4d6dff.webp",
  "/game25D/earth-roads/prepared/scenery-northern-peak-calm-west-junction.8c47151fe54998d8.png": "prepared/scenery-northern-peak-calm-west-junction.8c47151fe54998d8.webp",
  "/game25D/earth-roads/prepared/scenery-northern-peak-discrimination-east-junction.ad2ccb9716081049.png": "prepared/scenery-northern-peak-discrimination-east-junction.ad2ccb9716081049.webp",
  "/game25D/earth-roads/prepared/scenery-northern-peak-discrimination-west-junction.404a6cc53cb52afd.png": "prepared/scenery-northern-peak-discrimination-west-junction.404a6cc53cb52afd.webp",
  "/game25D/earth-roads/prepared/scenery-northern-peak-discrimination.002f3d9eba1d947d.png": "prepared/scenery-northern-peak-discrimination.002f3d9eba1d947d.webp",
  "/game25D/earth-roads/prepared/scenery-northern-peak-effort-west-junction.cc42e0d5b6e96b05.png": "prepared/scenery-northern-peak-effort-west-junction.cc42e0d5b6e96b05.webp",
  "/game25D/earth-roads/prepared/scenery-northern-peak-effort.142dd947dde3a7e5.png": "prepared/scenery-northern-peak-effort.142dd947dde3a7e5.webp",
  "/game25D/earth-roads/prepared/scenery-northern-peak-mindfulness.bf15ba0438946997.png": "prepared/scenery-northern-peak-mindfulness.bf15ba0438946997.webp",
  "/game25D/earth-roads/prepared/scenery-peninsula-concentration-wisdom.812b9c7a98f32648.png": "prepared/scenery-peninsula-concentration-wisdom.812b9c7a98f32648.webp",
  "/game25D/earth-roads/prepared/scenery-peninsula-ethics-concentration.89d1a1efd6a4e4a3.png": "prepared/scenery-peninsula-ethics-concentration.89d1a1efd6a4e4a3.webp",
  "/game25D/earth-roads/prepared/scenery-peninsula-harbor-mindfulness.b35b6afa8df79a00.png": "prepared/scenery-peninsula-harbor-mindfulness.b35b6afa8df79a00.webp",
  "/game25D/earth-roads/prepared/scenery-peninsula-head-concentration.1af5df5a4dc4e2d4.png": "prepared/scenery-peninsula-head-concentration.1af5df5a4dc4e2d4.webp",
  "/game25D/earth-roads/prepared/scenery-peninsula-head-ethics.eb86803dcbba6461.png": "prepared/scenery-peninsula-head-ethics.eb86803dcbba6461.webp",
  "/game25D/earth-roads/prepared/scenery-peninsula-head-harbor.4652613a2cc9ee19.png": "prepared/scenery-peninsula-head-harbor.4652613a2cc9ee19.webp",
  "/game25D/earth-roads/prepared/scenery-peninsula-head-mindfulness.a682c729dd8cec60.png": "prepared/scenery-peninsula-head-mindfulness.a682c729dd8cec60.webp",
  "/game25D/earth-roads/prepared/scenery-peninsula-head-wisdom.3e8bec2590eb563b.png": "prepared/scenery-peninsula-head-wisdom.3e8bec2590eb563b.webp",
  "/game25D/earth-roads/prepared/scenery-peninsula-mindfulness-ethics.906299f5085bae91.png": "prepared/scenery-peninsula-mindfulness-ethics.906299f5085bae91.webp",
  "/game25D/earth-roads/prepared/scenery-sandsea-effort-natural-west-bank.996d3422f2797ea2.png": "prepared/scenery-sandsea-effort-natural-west-bank.996d3422f2797ea2.webp",
  "/game25D/earth-roads/prepared/scenery-sandsea-effort.aa458bab4a5689f3.png": "prepared/scenery-sandsea-effort.aa458bab4a5689f3.webp",
  "/game25D/earth-roads/prepared/scenery-wisdom-complete-timber-context.668d426840b19e08.png": "prepared/scenery-wisdom-complete-timber-context.668d426840b19e08.webp",
  "/game25D/earth-roads/prepared/scenery-wisdom-peninsula.fd2b61bd2a94b37b.png": "prepared/scenery-wisdom-peninsula.fd2b61bd2a94b37b.webp",
  "/game25D/earth-roads/prepared/scenery-wisdom-wp-complete-frontage-junction.2230b1d883a31073.png": "prepared/scenery-wisdom-wp-complete-frontage-junction.2230b1d883a31073.webp",
  "/game25D/earth-roads/prepared/scenery-wisdom-wp-left-complete-shore.820bb1c07ea828cf.png": "prepared/scenery-wisdom-wp-left-complete-shore.820bb1c07ea828cf.webp",
  "/play/story/assets/doubt-creature-concept.png": "story/doubt-creature-concept.webp",
  "/play/story/assets/faith-grandmother-rabbit-portrait-concept.png": "story/faith-grandmother-rabbit-portrait-concept.webp",
  "/play/story/assets/kitten-traveler-portrait-concept.png": "story/kitten-traveler-portrait-concept.webp",
  "/play/story/assets/mara-masked-portrait.png": "story/mara-masked-portrait.webp",
  "/play/story/assets/mara-portrait-concept.png": "story/mara-portrait-concept.webp",
  "/play/story/assets/mara-unmasked-portrait.png": "story/mara-unmasked-portrait.webp",
  "/game25D/northsea/assets/northern-coast-tile.png": "northsea/northern-coast-tile.webp",
  "/game25D/northsea/assets/northern-peaks-cutout.png": "northsea/northern-peaks-cutout.webp",
  "/game25D/northsea/assets/northsea-region.png": "northsea/northsea-region.webp",
  "/game25D/northsea/assets/ocean-water-tile.png": "northsea/ocean-water-tile.webp",
  "/game_antigravity/assets/bamboo-lower-wood-bridge-patch.png": "local/bamboo-lower-wood-bridge-patch.webp",
  "/game_antigravity/assets/bamboo-railless-bridge-patch.png": "local/bamboo-railless-bridge-patch.webp",
  "/game_antigravity/assets/effort-bridge-seam-patch.png": "local/effort-bridge-seam-patch.webp",
  "/game_antigravity/assets/fjord-nw-quay-clean-patch.png": "local/fjord-nw-quay-clean-patch.webp",
  "/game_antigravity/assets/fjord-west-round-corner-patch.png": "local/fjord-west-round-corner-patch.webp",
  "/game_antigravity/assets/occ-bamboo-dock-posts.png": "local/occ-bamboo-dock-posts.webp",
  "/game_antigravity/assets/occ-fjord-quay-parapet.png": "local/occ-fjord-quay-parapet.webp",
  "/game_antigravity/assets/occ-wisdom-junction-bollard.png": "local/occ-wisdom-junction-bollard.webp",
  "/game_antigravity/assets/occ-wisdom-junction-tree.png": "local/occ-wisdom-junction-tree.webp",
  "/game_antigravity/assets/occ-wisdom-wheel-bollard.png": "local/occ-wisdom-wheel-bollard.webp",
  "/game_antigravity/assets/sandsea-seam-patch.png": "local/sandsea-seam-patch.webp",
  "/game_antigravity/assets/uniform-ocean-tile.png": "local/uniform-ocean-tile.webp",
  "/game_antigravity/assets/wisdom-narrow-bridge-patch.png": "local/wisdom-narrow-bridge-patch.webp",
  "/game_antigravity/assets/wisdom-stairs-seam-patch.png": "local/wisdom-stairs-seam-patch.webp",
  "/game25D/sandsea/assets/sand-sea-region.png": "sandsea/sand-sea-region.webp"
});

const WEBP_BASE = new URL('./assets/webp/', import.meta.url);
const QUERY_VERSION = 'v15-webp-1';

function supportsWebPAlpha() {
  try {
    const c = document.createElement('canvas');
    c.width = 2;
    c.height = 2;
    return c.toDataURL('image/webp').startsWith('data:image/webp');
  } catch {
    return false;
  }
}

function rewriteSingleUrl(raw) {
  if (typeof raw !== 'string' || !raw || raw.startsWith('data:') || raw.startsWith('blob:')) return raw;
  if (!raw.includes('.png')) return raw;
  try {
    const parsed = new URL(raw, location.href);
    const pathname = parsed.pathname;
    // Match by repo-relative suffix (works both at domain root and any subpath)
    for (const [suffix, webpRel] of Object.entries(WEBP_MAP)) {
      if (pathname.endsWith(suffix)) {
        const target = new URL(webpRel, WEBP_BASE);
        target.searchParams.set('v', parsed.searchParams.get('v') || QUERY_VERSION);
        return target.href;
      }
    }
  } catch {}
  return raw;
}

function rewriteCssUrlList(val) {
  if (typeof val !== 'string' || !val.includes('.png')) return val;
  return val.replace(/url\((['"]?)([^'")]+)\1\)/g, (full, quote, inner) => {
    const next = rewriteSingleUrl(inner);
    return next === inner ? full : `url("${next}")`;
  });
}

function rewriteNodeBackgrounds(node) {
  if (!node || node.nodeType !== 1) return;
  const bg = node.style?.backgroundImage;
  if (bg && bg.includes('.png')) {
    const next = rewriteCssUrlList(bg);
    if (next !== bg) node.style.backgroundImage = next;
  }
  if (node.children?.length) {
    for (const child of node.querySelectorAll('[style*=".png"]')) {
      const cbg = child.style?.backgroundImage;
      if (cbg && cbg.includes('.png')) {
        const next = rewriteCssUrlList(cbg);
        if (next !== cbg) child.style.backgroundImage = next;
      }
    }
  }
}

export function installWebpAccelerator() {
  if (typeof window === 'undefined' || window.__agWebpAccelInstalled) return false;
  if (!supportsWebPAlpha()) return false;
  window.__agWebpAccelInstalled = true;

  // 1. Intercept HTMLImageElement.prototype.src
  const imgSrcDesc = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src');
  if (imgSrcDesc?.set && imgSrcDesc?.get) {
    Object.defineProperty(HTMLImageElement.prototype, 'src', {
      configurable: true,
      enumerable: imgSrcDesc.enumerable,
      get() {
        return imgSrcDesc.get.call(this);
      },
      set(val) {
        imgSrcDesc.set.call(this, rewriteSingleUrl(val));
      },
    });
  }

  // 2. Intercept setAttribute('src', ...) on <img>
  const origSetAttr = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function setAttribute(name, val) {
    if (this instanceof HTMLImageElement && String(name).toLowerCase() === 'src') {
      return origSetAttr.call(this, name, rewriteSingleUrl(val));
    }
    return origSetAttr.call(this, name, val);
  };

  // 3. Synchronously rewrite backgroundImage on elements BEFORE DOM insertion
  // (browsers do not fetch CSS background-image on detached nodes until insertion;
  // works universally across Chromium, Safari, iOS Safari, and Firefox)
  const origAppend = Element.prototype.append;
  Element.prototype.append = function append(...nodes) {
    for (const n of nodes) rewriteNodeBackgrounds(n);
    return origAppend.apply(this, nodes);
  };
  const origPrepend = Element.prototype.prepend;
  Element.prototype.prepend = function prepend(...nodes) {
    for (const n of nodes) rewriteNodeBackgrounds(n);
    return origPrepend.apply(this, nodes);
  };
  const origAppendChild = Node.prototype.appendChild;
  Node.prototype.appendChild = function appendChild(node) {
    rewriteNodeBackgrounds(node);
    return origAppendChild.call(this, node);
  };
  const origInsertBefore = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function insertBefore(node, ref) {
    rewriteNodeBackgrounds(node);
    return origInsertBefore.call(this, node, ref);
  };

  const origSetProp = CSSStyleDeclaration.prototype.setProperty;
  CSSStyleDeclaration.prototype.setProperty = function setProperty(prop, val, priority) {
    if (String(prop).toLowerCase() === 'background-image') {
      return origSetProp.call(this, prop, rewriteCssUrlList(val), priority);
    }
    return origSetProp.call(this, prop, val, priority);
  };

  return true;
}

export function resolveAcceleratedUrl(url) {
  return window.__agWebpAccelInstalled ? rewriteSingleUrl(url) : url;
}

let preparedPrewarmState = null;

// Warm the browser HTTP + decoded MemoryCache for all prepared world WebP textures in parallel
// while terrain modules initialize, so mountContinuousArtwork's serial loops hit decoded cache.
export function prewarmPreparedWebpCache(onProgress) {
  if (typeof Image !== 'function') {
    return { done: Promise.resolve(), total: 0, loaded: 0 };
  }
  if (!preparedPrewarmState) {
    const useWebp = Boolean(window.__agWebpAccelInstalled);
    const urls = [];
    for (const [pngPath, webpRel] of Object.entries(WEBP_MAP)) {
      if (!webpRel.startsWith('prepared/')) continue;
      if (useWebp) {
        const target = new URL(webpRel, WEBP_BASE);
        target.searchParams.set('v', QUERY_VERSION);
        urls.push(target.href);
      } else {
        urls.push(new URL(`..${pngPath}`, import.meta.url).href);
      }
    }
    const listeners = new Set();
    const retained = [];
    const state = { total: urls.length, loaded: 0, listeners, done: null };
    let cursor = 0;
    const concurrency = Math.min(10, urls.length);
    const worker = async () => {
      while (cursor < urls.length) {
        const idx = cursor++;
        const img = new Image();
        img.decoding = 'async';
        img.src = urls[idx];
        retained.push(img);
        try {
          if (typeof img.decode === 'function') await img.decode();
          else {
            await new Promise(resolve => {
              if (img.complete) { resolve(); return; }
              img.onload = img.onerror = resolve;
            });
          }
        } catch {
          // Non-fatal: mountContinuousArtwork will load normally.
        }
        state.loaded += 1;
        for (const fn of state.listeners) {
          try { fn(state.loaded, state.total); } catch {}
        }
      }
    };
    state.done = Promise.all(Array.from({ length: concurrency }, worker)).then(() => {
      state.listeners.clear();
    });
    // Release temporary Image handles once the live world DOM owns the rendered textures.
    window.addEventListener('sutrazen:world-ready', () => {
      state.done.then(() => { retained.length = 0; }).catch(() => {});
    }, { once: true });
    preparedPrewarmState = state;
  }
  if (typeof onProgress === 'function') {
    if (preparedPrewarmState.loaded > 0) {
      onProgress(preparedPrewarmState.loaded, preparedPrewarmState.total);
    }
    if (preparedPrewarmState.loaded < preparedPrewarmState.total) {
      preparedPrewarmState.listeners.add(onProgress);
    }
  }
  return preparedPrewarmState;
}

installWebpAccelerator();
