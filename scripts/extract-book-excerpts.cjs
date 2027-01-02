#!/usr/bin/env node
/**
 * Deterministically extract verified scripture quotations (never narration)
 * across zh-Hant, en, and ja from all 14 picture books + Mind City (city-simile).
 * Output: sutra-reader/book-excerpts.json (auditable build input for build-sutra-reader.py).
 */
'use strict';

const fs = require('fs');
const vm = require('vm');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

function makeCtx() {
  const ctx = {
    window: {},
    document: {
      documentElement: { lang: 'zh-Hant', dataset: {}, style: { setProperty: () => {} } },
      body: { dataset: {}, classList: { add: () => {}, remove: () => {}, toggle: () => {} } },
      querySelector: () => null, querySelectorAll: () => [], getElementById: () => null,
      addEventListener: () => {},
      createElement: () => ({ style: {}, classList: { add: () => {} }, setAttribute: () => {}, appendChild: () => {} }),
    },
    location: { search: '', href: 'https://sutra-zen.github.io/', hash: '' },
    localStorage: { getItem: () => null, setItem: () => {} },
    sessionStorage: { getItem: () => null, setItem: () => {} },
    navigator: { userAgent: '', language: 'zh-TW' },
    URLSearchParams, URL, console, setTimeout: () => {}, clearTimeout: () => {},
    requestAnimationFrame: () => {}, matchMedia: () => ({ matches: false, addEventListener: () => {} }),
  };
  ctx.globalThis = ctx;
  ctx.self = ctx;
  ctx.window.window = ctx.window;
  ctx.window.document = ctx.document;
  ctx.window.location = ctx.location;
  ctx.window.localStorage = ctx.localStorage;
  ctx.window.addEventListener = () => {};
  ctx.window.matchMedia = ctx.matchMedia;
  return ctx;
}

function extractInlineScenesFromHtml(htmlPath) {
  const html = fs.readFileSync(htmlPath, 'utf8');
  const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)].map(m => m[1]);
  for (const script of scripts) {
    if (!/\bconst\s+scenes\s*=/.test(script)) continue;
    const idx = script.indexOf('const scenes');
    const eqIdx = script.indexOf('=', idx);
    const startArr = script.indexOf('[', eqIdx);
    // Walk brackets cleanly, respecting strings
    let depth = 0, inStr = null, esc = false, endArr = -1;
    for (let i = startArr; i < script.length; i++) {
      const ch = script[i];
      if (inStr) {
        if (esc) { esc = false; continue; }
        if (ch === '\\') { esc = true; continue; }
        if (ch === inStr) inStr = null;
        continue;
      }
      if (ch === '"' || ch === "'" || ch === '`') { inStr = ch; continue; }
      if (ch === '[') depth++;
      else if (ch === ']') {
        depth--;
        if (depth === 0) { endArr = i + 1; break; }
      }
    }
    if (endArr > startArr) {
      const ctx = makeCtx();
      vm.runInNewContext('window.__SCENES = ' + script.slice(startArr, endArr) + ';', ctx);
      if (Array.isArray(ctx.window.__SCENES) && ctx.window.__SCENES.length) {
        return ctx.window.__SCENES;
      }
    }
  }
  throw new Error('Could not find inline scenes array in ' + htmlPath);
}

function getBaseItems(bookId) {
  const dir = path.join(ROOT, bookId, 'book');
  const bookDataPath = path.join(dir, 'book-data.js');
  if (fs.existsSync(bookDataPath)) {
    const ctx = makeCtx();
    vm.runInNewContext(fs.readFileSync(bookDataPath, 'utf8') + '\nwindow.__BOOK = typeof BOOK !== "undefined" ? BOOK : null;', ctx);
    const bk = ctx.window.__BOOK;
    return bk?.pages || bk?.scenes || [];
  }
  if (bookId === 'four-truths') {
    const ctx = makeCtx();
    vm.runInNewContext(fs.readFileSync(path.join(dir, 'scenes.js'), 'utf8') + '\nwindow.__BASE = scenes;', ctx);
    return ctx.window.__BASE;
  }
  if (bookId === 'five-aggregates' || bookId === 'six-senses') {
    return extractInlineScenesFromHtml(path.join(dir, 'index.html'));
  }
  return [];
}

/**
 * Strip leading source-header lines from combined "Header:\nQuote" verse strings
 * (common in Books 1–6 EN/JA verses like "SN 22.79 (Bitable · Bhikkhu Sujato ...):\n“Mendicants...").
 */
function stripHeaderLine(raw, lang) {
  if (typeof raw !== 'string') return '';
  let text = raw.replace(/\r\n/g, '\n').trim();
  if (!text) return '';
  const lines = text.split('\n');
  if (lines.length >= 2) {
    const first = lines[0].trim();
    if (
      lang === 'en' &&
      (/^(?:SN|MN|DN|AN|UD|SA|MA|EA|DA|T\s*251)\b/i.test(first) || /SuttaCentral|Bhikkhu Sujato|CC0|parallel to/i.test(first)) &&
      /[:：]$/.test(first)
    ) {
      text = lines.slice(1).join('\n').trim();
    } else if (
      lang === 'ja' &&
      (/^(?:相応部|中部|長部|増支部|自説経|雑阿含|中阿含|増壱阿含|長阿含|心経|般若心経|SN|MN|DN|AN|UD)/i.test(first) || /関西パーリ|SuttaCentral|CC BY/.test(first)) &&
      /[:：]$/.test(first)
    ) {
      text = lines.slice(1).join('\n').trim();
    } else if (
      lang === 'zh-Hant' &&
      (/^(?:《|【)?(?:雜阿含|中阿含|增壹阿含|長阿含|相應部|中部|長部|增支部|自說經|心經|般若|SN|MN|DN|AN|UD|SA|MA|EA|DA)/.test(first)) &&
      /[:：]$/.test(first)
    ) {
      text = lines.slice(1).join('\n').trim();
    }
  }
  return text.trim();
}

/**
 * Extract possible canonical sutta UIDs mentioned in source / sourceUrl / sourceLabel / verse header.
 */
function inferUids(metaStrings) {
  const joined = metaStrings.filter(Boolean).join(' ');
  const found = new Set();
  // Match suttacentral URLs or canonical references like sn56.11, SN 49.1–12, SA 46, EA 25.1, T 251, mn10, dn2, an3.65, ud1.10
  for (const m of joined.matchAll(/\b(sn|mn|dn|an|ud|sa|ma|ea|da)\s*([0-9]+(?:\.[0-9]+)?(?:[-–][0-9]+)?)\b/gi)) {
    const prefix = m[1].toLowerCase();
    const num = m[2].replace('–', '-');
    found.add(prefix + num);
  }
  for (const m of joined.matchAll(/(?:雜阿含經?|杂阿含经?)\s*第?\s*([0-9]+)\s*經?/g)) found.add('sa' + m[1]);
  for (const m of joined.matchAll(/(?:中阿含經?|中阿含经?)\s*第?\s*([0-9]+)\s*經?/g)) found.add('ma' + m[1]);
  for (const m of joined.matchAll(/(?:增壹阿含經?|增一阿含经?)\s*(?:第?\s*)?([0-9]+(?:\.[0-9]+)?)/g)) found.add('ea' + m[1]);
  for (const m of joined.matchAll(/(?:長阿含經?|长阿含经?)\s*第?\s*([0-9]+)\s*經?/g)) found.add('da' + m[1]);
  for (const m of joined.matchAll(/(?:相應部|相応部|相应部)\s*([0-9]+(?:\.[0-9]+)?(?:[-–][0-9]+)?)/g)) found.add('sn' + m[1].replace('–', '-'));
  for (const m of joined.matchAll(/(?:中部)\s*第?\s*([0-9]+)\s*[經経]?/g)) found.add('mn' + m[1]);
  for (const m of joined.matchAll(/(?:長部|長部|长部)\s*第?\s*([0-9]+)\s*[經経]?/g)) found.add('dn' + m[1]);
  for (const m of joined.matchAll(/(?:增支部|増支部|增支部)\s*([0-9]+(?:\.[0-9]+)?)/g)) found.add('an' + m[1]);
  for (const m of joined.matchAll(/(?:自說經|自説経)\s*([0-9]+(?:\.[0-9]+)?)/g)) found.add('ud' + m[1]);
  if (/心經|心経|Heart Sutra|T\s*251|t251/i.test(joined)) found.add('t251');
  return [...found];
}

function collectQuotesFromItem(item, lang, out) {
  if (!item || typeof item !== 'object') return;
  // Nested pages inside scenes (Books 2 & 3)
  if (Array.isArray(item.pages)) {
    for (const p of item.pages) collectQuotesFromItem(p, lang, out);
  }
  // Quotes array (Books 8–14)
  if (Array.isArray(item.quotes)) {
    for (const q of item.quotes) {
      if (!q || typeof q !== 'object') continue;
      // Exclude editorial translations from Pāli-comparison matching on non-existent EN/JA canons
      const meta = [q.source, q.sourceLabel, q.sourceUrl, q.sourceHref, q.sourceId, q.id, q.quoteId, item.source, item.sourceLabel];
      const text = stripHeaderLine(q.text || q.originalText || q.verse || q.quote || '', lang);
      if (text && text.length >= 6) {
        out.push({ text, uids: inferUids(meta) });
      }
      // Also preserve originalChineseText when extracting zh-Hant if distinct
      if (lang === 'zh-Hant' && typeof q.originalChineseText === 'string' && q.originalChineseText.trim().length >= 6) {
        out.push({ text: q.originalChineseText.trim(), uids: inferUids(meta) });
      }
    }
  }
  // Single verse string (Books 1–7)
  if (typeof item.verse === 'string' && item.verse.trim().length >= 6) {
    const meta = [item.verse.split('\n')[0], item.source, item.sourceLabel, item.verseLabel, item.sourceHref, item.sourceUrl];
    const text = stripHeaderLine(item.verse, lang);
    if (text && text.length >= 6) {
      out.push({ text, uids: inferUids(meta) });
    }
  }
  // Book 14 cues array
  if (Array.isArray(item.cues)) {
    for (const c of item.cues) {
      if (c && typeof c === 'object' && (c.quotes || c.verse)) collectQuotesFromItem(c, lang, out);
    }
  }
}

function dedupeQuotes(items) {
  const seen = new Map();
  for (const it of items) {
    const key = it.text.replace(/\s+/g, ' ').trim();
    if (!key) continue;
    if (!seen.has(key)) {
      seen.set(key, { text: it.text.trim(), uids: new Set(it.uids) });
    } else {
      for (const u of it.uids) seen.get(key).uids.add(u);
    }
  }
  return [...seen.values()].map(v => ({ text: v.text, uids: [...v.uids].sort() }));
}

const BOOKS = [
  'four-truths', 'five-aggregates', 'six-senses', 'twelve-links', 'eightfold-path',
  'four-fruits-ten-fetters', 'four-purities-six-recollections', 'mindfulness',
  'right-effort', 'anapana', 'iddhipada', 'four-jhanas', 'five-roots-powers', 'seven-factors',
];

const result = { schemaVersion: 1, topics: {} };

for (const bookId of BOOKS) {
  const base = getBaseItems(bookId);
  const ctx = makeCtx();
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, bookId, 'book', 'i18n.js'), 'utf8'), ctx);
  const gkey = Object.keys(ctx.window).find(k => k.endsWith('_I18N'));
  const api = ctx.window[gkey];
  const fn = api.getLocalizedPages || api.getLocalizedScenes;

  const topicOut = { 'zh-Hant': [], en: [], ja: [] };
  for (const lang of ['zh-Hant', 'en', 'ja']) {
    const localized = fn(base, lang) || [];
    const collected = [];
    for (const item of localized) collectQuotesFromItem(item, lang, collected);
    topicOut[lang] = dedupeQuotes(collected);
  }
  result.topics[bookId] = topicOut;
  console.log(
    bookId.padEnd(34),
    `zh=${String(topicOut['zh-Hant'].length).padStart(3)}`,
    `en=${String(topicOut.en.length).padStart(3)}`,
    `ja=${String(topicOut.ja.length).padStart(3)}`
  );
}

// Topic 15: city-simile (from game_antigravity/city-source-i18n.js + play/city/explanations.js + SA 1175 canonical city simile)
const citySrc = fs.readFileSync(path.join(ROOT, 'game_antigravity/city-source-i18n.js'), 'utf8');
const edMatch = citySrc.match(/const\s+EDITIONS\s*=\s*(\[[\s\S]*?\n\]);/);
const cityEditions = JSON.parse(edMatch[1]);
const cityZh = [];
const cityEn = [];
const cityJa = [];
for (const ed of cityEditions) {
  if (ed.hant) {
    // Also map author-supplied variant 在中央四衢街道 -> 在中央廣場 so sn35.245 canonical matches!
    const canonicalHant = ed.hant.replace('『在中央四衢街道』，這是四大的同義語，即：地界的、水界的、火界的、風界的。', '『在中央廣場』，這是對於四大的同義語，即：對於地界、對於水界、對於火界、對於風界；');
    cityZh.push({ text: canonicalHant, uids: ['sn35.245'] });
  }
  if (ed.en?.text) cityEn.push({ text: ed.en.text, uids: ['sn35.245'] });
  if (ed.ja?.text) cityJa.push({ text: ed.ja.text, uids: ['sn35.245'] });
}
// Add SA 1175's corresponding border-city simile interpretation passage (matching the 8 city modules: 城=色身, 六門=六內入處, 守門人=正念, 二使者=止觀, 城主=識, 廣場/四衢=四大, 如實言=涅槃, 本道=八聖道)
const sa1175Text = JSON.parse(fs.readFileSync(path.join(ROOT, 'sutra-reader/extra-sources/sa1175-original.json'), 'utf8'));
for (const p of sa1175Text.paragraphs) {
  if (p.zhHant && (p.zhHant.includes('如國王邊城') || p.zhHant.includes('所謂城者') || p.zhHant.includes('六門者') || p.zhHant.includes('守門者') || p.zhHant.includes('二使者'))) {
    cityZh.push({ text: p.zhHant, uids: ['sa1175'] });
  }
}
result.topics['city-simile'] = {
  'zh-Hant': dedupeQuotes(cityZh),
  en: dedupeQuotes(cityEn),
  ja: dedupeQuotes(cityJa),
};
console.log(
  'city-simile'.padEnd(34),
  `zh=${String(result.topics['city-simile']['zh-Hant'].length).padStart(3)}`,
  `en=${String(result.topics['city-simile'].en.length).padStart(3)}`,
  `ja=${String(result.topics['city-simile'].ja.length).padStart(3)}`
);

const outPath = path.join(ROOT, 'sutra-reader/book-excerpts.json');
fs.writeFileSync(outPath, JSON.stringify(result, null, 2) + '\n', 'utf8');
console.log('Wrote', path.relative(ROOT, outPath));
