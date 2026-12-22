// Display-only antique chart for the existing panoramic overview.
// All destinations, eligibility, click handlers and traveller coordinates remain
// owned by world.js. This module never reads/writes saves or plans a route.
import { CONTINUOUS_SCENE, sourceToAtlas } from '../game25D/continuous/layout.js?v=continuous-world-1';
import { NORTHSEA_ISLAND_LAYOUT } from '../game25D/northsea/layout.js?v=northern-sea-row-2';
import { t, onLocaleChange } from './i18n.js?v=portrait-refactor-20261222-1';

export const SCROLL_OVERVIEW_VERSION = 'parchment-overview-20261215-1';
export const SCROLL_OVERVIEW_SIZE = Object.freeze({ width: CONTINUOUS_SCENE.width, height: CONTINUOUS_SCENE.height });
const PAPER_URL = new URL('./assets/scroll-overview-paper-transparent-v2.webp', import.meta.url);
const STYLE_URL = new URL('./scroll-overview.css?v=webp-sutra-20261216-1', import.meta.url);
const SVG_NS = 'http://www.w3.org/2000/svg';
const mounted = new WeakMap();
let sequence = 0;

// A simplified chart coastline registered in the original 11920 x 5100 atlas.
// It is a pictorial outline, not a new walkable/collision surface.
const MAINLAND = 'M480 1870 C820 1700 1450 1620 2050 1870 C2380 1970 2620 1960 2920 1915 C3300 1870 3820 1920 4280 2080 C4600 2180 4760 2320 5100 2260 C5630 2160 6100 2190 6610 2320 C6950 2400 7340 2280 7800 2340 C8420 2380 8810 2270 9330 2140 C10000 2020 11000 2010 11650 2180 C11910 2350 11950 3000 11590 3170 C11320 3300 10930 3270 10710 3330 C10460 3400 10060 3320 9840 3280 C9570 3250 9400 3440 9120 3500 C8840 3600 8450 3560 8110 3570 C7760 3580 7370 3510 7110 3580 C6790 3630 6480 3470 6160 3500 C5800 3570 5540 3470 5210 3490 C4900 3510 4680 3370 4470 3290 C4140 3190 3750 3180 3410 3160 C3070 3140 2740 3190 2490 3050 C2290 2900 2240 2630 2030 2540 C1800 2430 1630 2690 1320 2670 C940 2640 520 2590 420 2310 C330 2100 360 1970 480 1870 Z';
const PENINSULA = 'M480 2620 C310 2960 410 3340 280 3660 C170 3980 150 4370 400 4540 C680 4730 1200 4800 1680 4820 C2160 4900 2660 4730 3140 4770 C3650 4820 4080 4890 4580 4830 C5050 4760 5400 4870 5860 4860 C6350 4850 6780 4720 7250 4780 C7770 4860 8310 4850 8820 4880 C9280 4920 9700 4860 10180 4860 C10800 5010 11360 4780 11480 4500 C11620 4120 11280 3620 11250 3200 L10870 3250 C10960 3550 11030 3940 10970 4160 C10890 4370 10680 4330 10440 4310 C9940 4240 9580 4340 9140 4310 C8700 4280 8280 4190 7840 4240 C7380 4320 6910 4240 6450 4240 C5960 4150 5520 4210 5050 4270 C4580 4320 4140 4240 3700 4240 C3200 4350 2750 4220 2290 4290 C1850 4360 1310 4320 1050 4220 C790 4110 810 3810 830 3550 C850 3250 1010 2970 1120 2810 Z';
const SNOWLAND = 'M2940 380 L3160 210 L3410 245 L3625 65 L3880 210 L4110 140 L4380 340 L4760 355 L5130 200 L5460 260 L5680 100 L5900 30 L6180 245 L6440 170 L6760 370 L7140 355 L7450 220 L7740 280 L8000 55 L8170 20 L8410 205 L8650 100 L8940 320 L9320 340 L9670 210 L9920 260 L10250 80 L10625 30 L10860 240 L11100 130 L11490 380 L11370 520 L10830 470 L10250 520 L9690 465 L9130 520 L8570 475 L8000 520 L7440 470 L6860 530 L6260 470 L5680 520 L5120 460 L4520 520 L3940 470 L3390 520 L2990 470 Z';

const REGIONS = Object.freeze([
  { id: 'fjord', name: '淨信峽灣', x: 1800, y: 1860, icon: 'harbor', ix: 1100, iy: 2130 },
  { id: 'sandsea', name: '正念沙海', x: 3650, y: 1960, icon: 'oasis', ix: 3370, iy: 2260 },
  { id: 'effort', name: '精進平原', x: 5900, y: 2120, icon: 'field', ix: 5330, iy: 2460 },
  { id: 'bamboo', name: '禪定竹林', x: 8180, y: 2140, icon: 'bamboo', ix: 8130, iy: 2520 },
  { id: 'wisdom', name: '智慧王都', x: 10620, y: 1930, icon: 'castle', ix: 10840, iy: 2400 },
]);

function svgElement(doc, name, attributes = {}) {
  const node = doc.createElementNS(SVG_NS, name);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, String(value));
  return node;
}

function addText(doc, parent, text, x, y, className) {
  const node = svgElement(doc, 'text', { x, y, class: className, 'text-anchor': 'middle' });
  node.dataset.sourceLabel = text;
  node.textContent = t(text);
  parent.append(node);
  return node;
}

function addUse(doc, parent, symbol, x, y, width, height, prefix) {
  parent.append(svgElement(doc, 'use', { href: `#${prefix}-${symbol}`, x, y, width, height }));
}

function createDefinitions(doc, prefix) {
  const defs = svgElement(doc, 'defs');
  const patterns = svgElement(doc, 'pattern', { id: `${prefix}-sea`, width: 820, height: 500, patternUnits: 'userSpaceOnUse' });
  patterns.append(svgElement(doc, 'path', { d: 'M80 160q50-35 100 0t100 0 M420 350q45-28 90 0t90 0', class: 'ag-scroll-chart__wave' }));
  defs.append(patterns);
  const landClip = svgElement(doc, 'clipPath', { id: `${prefix}-mainland-clip` });
  landClip.append(svgElement(doc, 'path', { d: MAINLAND }));
  defs.append(landClip);
  const symbols = {
    pine: ['0 0 100 140', '<path d="M50 5 16 58h19L8 96h32v34h20V96h32L65 58h19Z"/>'],
    tree: ['0 0 110 130', '<path d="M48 123V79C5 90 0 51 23 44 13 15 47 4 60 23 86 1 111 28 96 47c29 28 3 49-34 34v42Z"/>'],
    mountain: ['0 0 160 140', '<path d="M5 133 77 8l78 125Z"/><path d="m53 50 24-42 31 51-24-13-13 14-10-17Z" class="ag-scroll-chart__snowcap"/><path d="m77 69-10 41m35-22 17 26" class="ag-scroll-chart__detail"/>'],
    castle: ['0 0 220 170', '<path d="M25 155V68H8V18h26v22h25V18h26v50H68v35h84V68h-17V18h26v22h25V18h26v50h-17v87Z"/><path d="M95 155v-38q15-21 30 0v38M48 79v20m125-20v20" class="ag-scroll-chart__detail"/>'],
    harbor: ['0 0 220 160', '<path d="M25 132h170M55 132V64h110v68M37 64l73-48 73 48ZM88 132V92h44v40"/><path d="M7 151q25-14 50 0t50 0 50 0 50 0" class="ag-scroll-chart__detail"/>'],
    oasis: ['0 0 220 170', '<ellipse cx="107" cy="137" rx="80" ry="23"/><path d="M118 137q5-48-14-87M106 59Q70 2 31 48q40-11 75 11ZM106 59q9-61 63-43-39 9-63 43ZM106 59q59-33 91 8-42-7-91-8Z"/>'],
    field: ['0 0 220 160', '<path d="M10 145 45 35h165l-33 110ZM45 35 10 145m76-110L51 145m78-110L94 145m77-110-34 110M30 88h165"/><path d="M79 57v20m0-10-9-6m9 11 10-7m36-8v20m0-10-9-6m9 11 10-7m35-8v20m0-10-9-6m9 11 10-7" class="ag-scroll-chart__detail"/>'],
    bamboo: ['0 0 200 180', '<path d="M56 167 65 19m40 148L99 5m43 162 12-139M60 93l-35-25m37-6 29-22m14 79 29-28m-32-24L75 43m73 49 30-33m-31 61-27-15"/><path d="m60 51 12 1m-14 45 12 1m-16 45 12 1m31-106 13-1m-12 50 13-1m-11 48 13-1m33-63 12 1m-16 47 12 1" class="ag-scroll-chart__detail"/>'],
    bridge: ['0 0 160 180', '<path d="M45 5v170m70-170v170M28 25h104M28 60h104M28 95h104M28 130h104M28 165h104"/>'],
  };
  for (const [key, [viewBox, markup]] of Object.entries(symbols)) {
    const symbol = svgElement(doc, 'symbol', { id: `${prefix}-${key}`, viewBox });
    // Authored constant SVG only. No labels or caller data are inserted as HTML.
    symbol.innerHTML = markup;
    defs.append(symbol);
  }
  return defs;
}

function addIsland(doc, parent, component) {
  const points = component.sourcePolygon.map(([x, y]) => {
    const atlas = sourceToAtlas('northsea', { x: (x + component.offset.x) * 1.25, y: (y + component.offset.y) * 1.25 });
    return `${atlas.x.toFixed(2)},${atlas.y.toFixed(2)}`;
  }).join(' ');
  parent.append(svgElement(doc, 'polygon', { points, class: 'ag-scroll-chart__island', 'data-scroll-island': component.id }));
}

function makeChart(doc, prefix, showRegionNames) {
  const svg = svgElement(doc, 'svg', {
    viewBox: `0 0 ${CONTINUOUS_SCENE.width} ${CONTINUOUS_SCENE.height}`,
    preserveAspectRatio: 'xMidYMid meet', class: 'ag-scroll-chart', 'aria-hidden': 'true', focusable: 'false',
  });
  svg.append(createDefinitions(doc, prefix));
  svg.append(svgElement(doc, 'rect', { x: 260, y: 100, width: 11400, height: 4870, fill: `url(#${prefix}-sea)` }));
  const land = svgElement(doc, 'g', { class: 'ag-scroll-chart__land' });
  land.append(svgElement(doc, 'path', { d: MAINLAND, class: 'ag-scroll-chart__coast ag-scroll-chart__mainland', 'data-scroll-land': 'mainland' }));
  land.append(svgElement(doc, 'path', { d: PENINSULA, class: 'ag-scroll-chart__coast ag-scroll-chart__peninsula', 'data-scroll-land': 'peninsula' }));
  land.append(svgElement(doc, 'path', { d: SNOWLAND, class: 'ag-scroll-chart__coast ag-scroll-chart__snowland', 'data-scroll-land': 'snowpeaks' }));
  for (const component of NORTHSEA_ISLAND_LAYOUT) addIsland(doc, land, component);
  svg.append(land);
  const tint = svgElement(doc, 'g', { 'clip-path': `url(#${prefix}-mainland-clip)`, class: 'ag-scroll-chart__tints' });
  for (const [x, width, tone] of [[300, 2250, 'fjord'], [2550, 2250, 'sandsea'], [4800, 2250, 'effort'], [7050, 2250, 'bamboo'], [9300, 2600, 'wisdom']]) {
    tint.append(svgElement(doc, 'rect', { x, y: 1600, width, height: 2100, class: `ag-scroll-chart__tint ag-scroll-chart__tint--${tone}` }));
  }
  svg.append(tint);
  const paths = svgElement(doc, 'g', { class: 'ag-scroll-chart__roads' });
  paths.append(svgElement(doc, 'path', { d: 'M1840 2420C2600 2350 2830 2680 3640 2640S5110 2620 5920 2720S7460 2960 8460 2860S10110 2890 10940 3040', class: 'ag-scroll-chart__road' }));
  paths.append(svgElement(doc, 'path', { d: 'M650 2770C470 3440 470 4030 760 4470C2140 4570 2840 4490 3616 4512S4970 4490 5900 4510S7350 4510 8164 4507S9780 4540 10625 4517C11220 4390 11090 3710 11000 3300', class: 'ag-scroll-chart__road' }));
  paths.append(svgElement(doc, 'path', { d: 'M5900 3480V4250', class: 'ag-scroll-chart__crossing' }));
  paths.append(svgElement(doc, 'path', { d: 'M1710 2390C1390 2020 1420 1500 1900 920', class: 'ag-scroll-chart__sea-route' }));
  svg.append(paths);
  const icons = svgElement(doc, 'g', { class: 'ag-scroll-chart__icons' });
  for (const region of REGIONS) addUse(doc, icons, region.icon, region.ix - 220, region.iy - 180, 440, 340, prefix);
  for (const x of [3633.75, 5903.125, 8172.5, 10625]) {
    addUse(doc, icons, 'mountain', x - 280, 35, 560, 450, prefix);
    addUse(doc, icons, 'mountain', x + 135, 120, 300, 320, prefix);
  }
  const clusters = [[3000, 2010, 'pine'], [4450, 2220, 'tree'], [6600, 2350, 'tree'], [7250, 2390, 'bamboo'], [9220, 2290, 'pine'], [4150, 4600, 'tree'], [7420, 4580, 'pine'], [9660, 4620, 'tree']];
  for (const [x, y, symbol] of clusters) {
    addUse(doc, icons, symbol, x, y, 190, 230, prefix);
    addUse(doc, icons, symbol, x + 145, y + 35, 145, 190, prefix);
  }
  for (const [index, component] of NORTHSEA_ISLAND_LAYOUT.entries()) {
    const point = sourceToAtlas('northsea', { x: component.center.x * 1.25, y: component.center.y * 1.25 });
    addUse(doc, icons, index === 2 ? 'field' : index === 4 ? 'mountain' : 'tree', point.x - 120, point.y - 160, 240, 230, prefix);
  }
  addUse(doc, icons, 'bridge', 5805, 3460, 190, 800, prefix);
  svg.append(icons);
  const compass = svgElement(doc, 'g', { class: 'ag-scroll-chart__compass', transform: 'translate(950 1040)' });
  compass.append(svgElement(doc, 'circle', { r: 235 }));
  compass.append(svgElement(doc, 'path', { d: 'M0-290 65-65 290 0 65 65 0 290-65 65-290 0-65-65Z' }));
  compass.append(svgElement(doc, 'path', { d: 'M0-290V290M-290 0H290', class: 'ag-scroll-chart__detail' }));
  addText(doc, compass, '北', 0, -335, 'ag-scroll-chart__north');
  svg.append(compass);
  if (showRegionNames) {
    const names = svgElement(doc, 'g', { class: 'ag-scroll-chart__names' });
    for (const region of REGIONS) addText(doc, names, region.name, region.x, region.y, 'ag-scroll-chart__region-name');
    addText(doc, names, '北境之海', 6550, 1410, 'ag-scroll-chart__sea-name');
    addText(doc, names, '八正道半島', 6500, 4980, 'ag-scroll-chart__region-name ag-scroll-chart__region-name--south');
    svg.append(names);
  }
  return svg;
}

function ensureStyles(doc) {
  if (doc.querySelector('link[data-scroll-overview-style]') || [...doc.querySelectorAll('link[rel="stylesheet"]')].some(link => link.href === STYLE_URL.href)) return;
  const link = doc.createElement('link');
  link.rel = 'stylesheet';
  link.href = STYLE_URL.href;
  link.dataset.scrollOverviewStyle = SCROLL_OVERVIEW_VERSION;
  doc.head.append(link);
}

/**
 * Call after the canonical overview artwork is mounted:
 *   const scrollOverview = createScrollOverview({ host: overviewArtHost });
 *   // controller dispose(): scrollOverview.destroy();
 * The returned refresh() only restores the decorative layer after a host reset.
 */
export function createScrollOverview({ host = globalThis.document?.querySelector('#wisdom-map-image'), paperURL = PAPER_URL, showRegionNames = true, showAllLabels = false, loadStyles = true } = {}) {
  if (!host?.ownerDocument) throw new TypeError('An existing overview canvas element is required.');
  if (mounted.has(host)) return mounted.get(host);
  const doc = host.ownerDocument;
  if (loadStyles) ensureStyles(doc);
  const wrap = host.parentElement;
  const original = { hostClass: host.classList.contains('ag-scroll-overview'), wrapClass: wrap?.classList.contains('ag-scroll-overview-wrap'), paper: wrap?.style.getPropertyValue('--ag-scroll-paper') || '', allLabels: host.classList.contains('ag-scroll-overview--all-labels') };
  const prefix = `ag-scroll-chart-${++sequence}`;
  const art = doc.createElement('div');
  art.className = 'ag-scroll-overview__art';
  art.setAttribute('aria-hidden', 'true');
  art.append(makeChart(doc, prefix, showRegionNames));
  host.classList.add('ag-scroll-overview');
  if (showAllLabels) host.classList.add('ag-scroll-overview--all-labels');
  if (wrap) {
    wrap.classList.add('ag-scroll-overview-wrap');
    const url = new URL(String(paperURL), doc.baseURI).href.replaceAll('"', '%22');
    wrap.style.setProperty('--ag-scroll-paper', `url("${url}")`);
  }
  let disposed = false;
  const stopLocale = onLocaleChange(() => {
    if (!disposed) for (const node of art.querySelectorAll('[data-source-label]')) node.textContent = t(node.dataset.sourceLabel);
  });
  const pinPresentation = new WeakMap();
  const PIN_CAPTION_OVERRIDES = {
    inversion_grove: { side: 'below', align: 'center' },
    aggregates_lake: { side: 'below', align: 'center' },
    dependent_origination_court: { side: 'below', align: 'center' },
    fruition_valley: { side: 'above', align: 'center' },
    senses_lake: { side: 'above', align: 'center' },
    truth_wheel_ruin: { side: 'above', align: 'center' },
    path_station: { side: 'below', align: 'right' },
  };
  const refresh = () => {
    if (disposed) return;
    if (art.parentElement !== host) host.prepend(art);
    for (const pin of host.querySelectorAll('#map-marks .ag-map-pin')) {
      if (!pinPresentation.has(pin)) pinPresentation.set(pin, { side: pin.getAttribute('data-scroll-caption-side'), align: pin.getAttribute('data-scroll-caption-align') });
      const x = Number.parseFloat(pin.style.left), y = Number.parseFloat(pin.style.top);
      const override = PIN_CAPTION_OVERRIDES[pin.dataset.destination];
      pin.dataset.scrollCaptionSide = override?.side || (y < 12 ? 'below' : 'above');
      pin.dataset.scrollCaptionAlign = override?.align || (x > 88 ? 'right' : x < 12 ? 'left' : 'center');
    }
  };
  refresh();
  // world.js may rebuild its decorative copy; existing marker nodes/handlers
  // and their inline left/top values are never moved, cloned or replaced here.
  const observer = new MutationObserver(refresh);
  observer.observe(host, { childList: true, subtree: true });
  const api = Object.freeze({
    version: SCROLL_OVERVIEW_VERSION,
    host,
    refresh,
    destroy() {
      if (disposed) return;
      disposed = true;
      stopLocale();
      observer.disconnect();
      art.remove();
      for (const pin of host.querySelectorAll('#map-marks .ag-map-pin')) {
        const prior = pinPresentation.get(pin);
        if (!prior) continue;
        if (prior.side === null) pin.removeAttribute('data-scroll-caption-side');
        else pin.setAttribute('data-scroll-caption-side', prior.side);
        if (prior.align === null) pin.removeAttribute('data-scroll-caption-align');
        else pin.setAttribute('data-scroll-caption-align', prior.align);
      }
      if (!original.hostClass) host.classList.remove('ag-scroll-overview');
      if (!original.allLabels) host.classList.remove('ag-scroll-overview--all-labels');
      if (wrap) {
        if (!original.wrapClass) wrap.classList.remove('ag-scroll-overview-wrap');
        if (original.paper) wrap.style.setProperty('--ag-scroll-paper', original.paper);
        else wrap.style.removeProperty('--ag-scroll-paper');
      }
      mounted.delete(host);
    },
  });
  mounted.set(host, api);
  return api;
}

export default createScrollOverview;
