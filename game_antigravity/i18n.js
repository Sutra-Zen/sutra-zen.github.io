// Four-language presentation of the current AG game. IDs and saved data stay
// language-independent. A hosted view reads the living parent's preference,
// including its memory fallback when localStorage is unavailable.
import { loadPrefs, normalizeLang } from './prefs.js?v=game-four-languages-20261212-1';
import { UI_TRANSLATIONS } from './ui-translations.js?v=game-four-languages-20261212-1';
import { STORY_UI_TRANSLATIONS } from './story-ui-data.js?v=game-four-languages-20261212-1';

const dictionaries = [UI_TRANSLATIONS, STORY_UI_TRANSLATIONS];
const listeners = new Set();
const staticBindings = new Set();
const owned = new WeakMap();
const missing = new Set();
let activeLanguage = normalizeLang(loadPrefs().lang);
function parentLocale() {
  try { return window.parent !== window && window.parent.location.origin === location.origin ? window.parent.SutraZenAntigravityLocale : null; }
  catch { return null; }
}
export function getLanguage() { return normalizeLang(parentLocale()?.getLanguage() || activeLanguage); }
export function registerTranslations(values) { if (values && !dictionaries.includes(values)) dictionaries.push(values); }
function lookup(source, lang) {
  for (let i = dictionaries.length - 1; i >= 0; i--) if (dictionaries[i][source]?.[lang] !== undefined) return dictionaries[i][source][lang];
  return null;
}
export function t(source, vars = {}, lang = getLanguage()) {
  source = String(source ?? '');
  const translated = lang === 'zh-Hant' ? source : lookup(source, lang);
  if (translated === null && /[\u3400-\u9fff]/u.test(source)) missing.add(source);
  return (translated ?? source).replace(/\{([A-Za-z][A-Za-z0-9_]*)\}/g, (all, key) => Object.hasOwn(vars, key) ? String(vars[key]) : all);
}
export function onLocaleChange(callback) { listeners.add(callback); return () => listeners.delete(callback); }
function refreshStatic() {
  for (const entry of staticBindings) {
    const { node, attribute, original, prefix, suffix } = entry;
    if (!node.isConnected) { staticBindings.delete(entry); continue; }
    const value = attribute ? node.getAttribute(attribute) : node.data;
    // Dynamic writers own their own labels and refresh; do not put stale
    // initial HTML back over a progress/status/dialogue update.
    if (value !== entry.written && value !== original) { staticBindings.delete(entry); continue; }
    const next = prefix + t(original.trim()) + suffix;
    if (attribute) node.setAttribute(attribute, next); else node.data = next;
    entry.written = next;
  }
}
function bind(node, attribute, original) {
  const key = attribute || '#text';
  let keys = owned.get(node);
  if (!keys) owned.set(node, keys = new Set());
  if (keys.has(key) || !original?.trim() || !dictionaries.some(d => d[original.trim()])) return;
  keys.add(key);
  staticBindings.add({ node, attribute, original, prefix: original.match(/^\s*/)[0], suffix: original.match(/\s*$/)[0], written: original });
}
// Explicitly called for static HTML or a newly-created static subtree. No
// document-wide mutation observer and no automatic translation of scripture.
export function translateStatic(root = document) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  for (let node; (node = walker.nextNode());) {
    if (!node.parentElement?.closest('script,style,[data-i18n-skip]')) bind(node, null, node.data);
  }
  const elements = root.querySelectorAll?.('*') || [];
  for (const element of elements) {
    if (element.closest('[data-i18n-skip],script,style')) continue;
    for (const attribute of ['title', 'aria-label', 'alt', 'placeholder']) bind(element, attribute, element.getAttribute(attribute));
    if (element.matches('meta[name="apple-mobile-web-app-title"]')) bind(element, 'content', element.getAttribute('content'));
  }
  refreshStatic();
}
function syncDocumentLanguage() {
  const language = getLanguage();
  document.documentElement.lang = language;
  const manifest = document.querySelector('link[rel="manifest"]');
  if (manifest) manifest.href = new URL(language === 'zh-Hant' ? './manifest.webmanifest' : './manifest.' + language + '.webmanifest', import.meta.url).href;
}
function notify() {
  syncDocumentLanguage();
  refreshStatic();
  for (const callback of [...listeners]) callback(getLanguage());
  window.dispatchEvent(new CustomEvent('sutrazen:ag-locale', { detail: { lang: getLanguage() } }));
}
window.addEventListener('sutrazen:ag-prefs', event => {
  const next = normalizeLang(event.detail?.lang || loadPrefs().lang);
  if (next !== activeLanguage) { activeLanguage = next; notify(); }
});
window.addEventListener('storage', event => {
  if (event.key !== 'sutrazen.ag.prefs.v1') return;
  const next = normalizeLang(loadPrefs().lang);
  if (next !== activeLanguage) { activeLanguage = next; notify(); }
});
let parentSubscription = null;
function connectParentLocale() {
  if (!parentSubscription) parentSubscription = parentLocale()?.onLocaleChange(() => notify()) || null;
}
connectParentLocale();
window.addEventListener('pagehide', () => { parentSubscription?.(); parentSubscription = null; });
window.addEventListener('pageshow', event => { connectParentLocale(); if (event.persisted) notify(); });
window.SutraZenAntigravityLocale = Object.freeze({ getLanguage, onLocaleChange, missingMessages: () => [...missing] });
syncDocumentLanguage();
