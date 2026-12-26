#!/usr/bin/env node
// Select the first illustrated reading scene using each current book's own
// panorama resolver. Source images are referenced in place and never rewritten.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const ROOT = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(ROOT, file), 'utf8');
const sha = data => crypto.createHash('sha256').update(data).digest('hex');
function declaration(source, variable) {
  const match = new RegExp('(?:const|let|var)\\s+' + variable + '\\s*=\\s*([\\[{])').exec(source);
  if (!match) throw Error('Missing data declaration ' + variable);
  const start = match.index + match[0].length - 1;
  let depth = 0, quote = '', escaped = false;
  for (let i = start; i < source.length; i++) {
    const c = source[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (c === '\\') escaped = true;
      else if (c === quote) quote = '';
      continue;
    }
    if (c === '"' || c === "'") { quote = c; continue; }
    if (c === '[' || c === '{') depth++;
    if (c === ']' || c === '}') depth--;
    if (!depth) return vm.runInNewContext('(' + source.slice(start, i + 1) + ')');
  }
  throw Error('Incomplete data declaration ' + variable);
}
function dimensions(file) {
  const b = fs.readFileSync(file);
  if (b.subarray(1, 4).toString() === 'PNG') return [b.readUInt32BE(16), b.readUInt32BE(20)];
  if (b.subarray(0, 4).toString() === 'RIFF' && b.subarray(8, 12).toString() === 'WEBP') {
    const chunk = b.subarray(12, 16).toString();
    if (chunk === 'VP8X') return [1 + (b[24] | (b[25] << 8) | (b[26] << 16)), 1 + (b[27] | (b[28] << 8) | (b[29] << 16))];
    if (chunk === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
    if (chunk === 'VP8L') {
      const bits = b.readUInt32LE(21);
      return [(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1];
    }
  }
  if (b[0] === 0xff && b[1] === 0xd8) {
    let offset = 2;
    while (offset < b.length) {
      if (b[offset++] !== 0xff) continue;
      let marker = b[offset++];
      while (marker === 0xff) marker = b[offset++];
      if (marker === 0xd9 || marker === 0xda) break;
      const size = b.readUInt16BE(offset);
      if ([0xc0,0xc1,0xc2,0xc3,0xc5,0xc6,0xc7,0xc9,0xca,0xcb,0xcd,0xce,0xcf].includes(marker)) return [b.readUInt16BE(offset + 5), b.readUInt16BE(offset + 3)];
      offset += size;
    }
  }
  throw Error('Unsupported image dimensions: ' + file);
}
const catalogPath = 'play/collection/catalog.js';
const translationPath = 'game_antigravity/ui-translations.js';
const catalog = declaration(read(catalogPath), 'CATALOG');
const translations = declaration(read(translationPath), 'UI_TRANSLATIONS');
const books = {};
const inputs = { [catalogPath]: sha(read(catalogPath)), [translationPath]: sha(read(translationPath)) };
for (const book of catalog) {
  const id = book.id;
  const bookPath = fs.existsSync(path.join(ROOT, id, 'book/book-data.js')) ? id + '/book/book-data.js' : id === 'four-truths' ? id + '/book/scenes.js' : id + '/book/index.html';
  const source = read(bookPath);
  const data = declaration(source, bookPath.endsWith('book-data.js') ? 'BOOK' : 'scenes');
  const scenes = Array.isArray(data) ? data : data.scenes;
  const page = (data.pages || []).find(p => p.image) || scenes.find(s => s.image);
  if (!page) throw Error('No illustrated scene: ' + id);
  const scene = page.scene === undefined || page.scene === null ? page :
    scenes.find(s => String(s.id || s.scene) === String(page.scene)) || page;
  const i18nPath = id + '/book/i18n.js';
  const context = { window: {}, URLSearchParams, location: { search: '' }, localStorage: { getItem: () => null } };
  vm.runInNewContext(read(i18nPath), context, { filename: i18nPath });
  const i18nGlobal = Object.keys(context.window).find(key => key.endsWith('_I18N'));
  const i18n = context.window[i18nGlobal];
  let resolved;
  if (id === 'four-truths') {
    const wideName = page.image.replace(/\.webp$/i, '.jpg');
    if (!i18n.WIDE_IMAGES.has(wideName)) throw Error('Four Truths renderer has no panorama for ' + wideName);
    resolved = 'images/wide/' + wideName; // Exact current book.js resolver.
  } else {
    resolved = i18n.getWideSrc(page.image);
  }
  if (!resolved) throw Error('No current panorama: ' + id + ' ' + page.image);
  const image = new URL(resolved, 'https://sutra-zen.github.io/' + id + '/book/').pathname + new URL(resolved, 'https://sutra-zen.github.io/' + id + '/book/').search;
  const imagePath = image.split('?')[0].slice(1);
  if (!imagePath.includes('/book/images/wide/')) throw Error('Not a current book panorama: ' + image);
  const [width, height] = dimensions(path.join(ROOT, imagePath));
  inputs[bookPath] = sha(source);
  inputs[i18nPath] = sha(read(i18nPath));
  const rendererPath = id + '/book/' + (fs.existsSync(path.join(ROOT, id, 'book/book.js')) ? 'book.js' : 'index.html');
  inputs[rendererPath] = sha(read(rendererPath));
  books[id] = { topicId: id, title: { 'zh-Hant': book.title, ...translations[book.title] },
    image, width, height, reader: '/' + id + '/book/', guide: '/' + id + '/',
    sceneId: String(scene.id || scene.scene || scenes.indexOf(page) + 1),
    sceneTitle: scene.title || page.title || '', originalImage: page.image,
    i18nGlobal, provenance: { selection: 'first illustrated reading scene', bookPath, i18nPath, rendererPath,
      resolver: id === 'four-truths' ? 'book.js WIDE_IMAGES + images/wide/<image>' : 'current i18n.getWideSrc(originalImage)',
      imagePath, imageSha256: sha(fs.readFileSync(path.join(ROOT, imagePath))) } };
}
if (Object.keys(books).length !== 14) throw Error('Expected fourteen books');
const result = { schemaVersion: 1, version: 'book-covers-' + sha(JSON.stringify({ books, inputs })).slice(0,16), books, sourceManifest: inputs };
const target = path.join(ROOT, 'guide-book-assets.json');
const output = JSON.stringify(result, null, 2) + '\n';
if (process.argv.includes('--check')) {
  if (!fs.existsSync(target) || fs.readFileSync(target, 'utf8') !== output) throw Error('guide-book-assets.json is out of date');
} else fs.writeFileSync(target, output);
console.log(JSON.stringify({ status: 'pass', check: process.argv.includes('--check'), version: result.version, books: Object.keys(books).length, images: Object.fromEntries(Object.entries(books).map(([k,v]) => [k,v.image])) }, null, 2));
